import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { chmodSync, linkSync, mkdirSync, mkdtempSync, renameSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { formatDiagnostic, validate } from '../scripts/check-docs.mjs';

const packagePath = 'skills/laravel-rust-stack';
const skill = `${packagePath}/SKILL.md`;
const workedExample = `${packagePath}/references/worked-migration-assessment.md`;
const template = `${packagePath}/templates/migration-assessment.md`;
const validSkill = '---\nname: laravel-rust-stack\ndescription: Synthetic package fixture\n---\n# Example\n';

function fixture(t) {
  const temp = mkdtempSync(join(tmpdir(), 'docs-package-test-'));
  t.after(() => rmSync(temp, { recursive: true, force: true }));
  const root = join(temp, 'repo');
  mkdirSync(root);
  const git = (...args) => {
    const run = spawnSync('git', ['-C', root, ...args]);
    assert.equal(run.status, 0, 'fixture Git command failed');
  };
  git('init', '--quiet', '--template=');
  const put = (path, text) => {
    const absolute = join(root, path);
    mkdirSync(dirname(absolute), { recursive: true });
    writeFileSync(absolute, text);
  };
  put(skill, validSkill);
  put('README.md', '# Repo\n');
  for (const path of [
    'README.md',
    'references/acceptance.md', 'references/delivery.md', 'references/framework.md',
    'references/migration.md', 'references/migration-acceptance.md', 'references/migration-compatibility.md',
    'references/migration-cutover.md', 'references/migration-database-isolation.md', 'references/worked-migration-assessment.md',
    'templates/engineering-contract.md', 'templates/migration-assessment.md', 'templates/migration-compatibility-matrix.md',
    'templates/migration-cutover.md', 'templates/migration-evidence.md', 'templates/migration-issue.md', 'templates/migration-ownership.md',
  ]) {
    put(`${packagePath}/${path}`, '# Resource heading\n');
  }
  return { temp, root, put, git };
}

async function rejects(root, ...codes) {
  const result = await validate(root);
  const actual = result.diagnostics.map((issue) => issue.code);
  for (const code of codes) assert.ok(actual.includes(code), `expected ${code}; actual codes: ${actual.join(', ')}`);
  return result.diagnostics;
}

test('valid package, heading and reference links, literal resources, both diagram grammars and nested fences', async (t) => {
  const { root, put } = fixture(t);
  put(skill, `${validSkill}\n[Example][resource]\n\n[resource]: references/worked-migration-assessment.md#resource-heading\n\n`);
  put(workedExample, '# Resource heading\n\n`templates/migration-assessment.md` and `../templates/migration-assessment.md`.\n');
  put('README.md', [
    '# Repo', '', `[Cross-package link](${workedExample}#resource-heading)`, '',
    '| Resource |', '| --- |', `| [Template](${template}) |`, '',
    '> ~~~mermaid', '> flowchart TD', '>   A[Fixture] --> B[Example]', '> ~~~~', '',
    '```mermaid', 'sequenceDiagram', '  A->>B: Fixture', '```', '',
    '````markdown', '```mermaid', 'not a diagram, because this is literal Markdown', '```', '````', '',
  ].join('\n'));
  const result = await validate(root);
  assert.deepEqual(result.diagnostics, []);
  assert.equal(result.markdownCount, 19);
  assert.equal(result.mermaidCount, 2);
});

const badFrontmatter = {
  'missing delimiters': ['# Heading\n', 'frontmatter-delimiter'],
  'invalid YAML': [validSkill.replace('Synthetic package fixture', '[unclosed'), 'frontmatter-schema'],
  'wrong name': [validSkill.replace('laravel-rust-stack', 'different-skill'), 'frontmatter-schema'],
  'blank description': [validSkill.replace('Synthetic package fixture', '"  "'), 'frontmatter-schema'],
  'oversized description': [validSkill.replace('Synthetic package fixture', 'a'.repeat(1025)), 'frontmatter-schema'],
  'wrong value type': [validSkill.replace('Synthetic package fixture', 'true'), 'frontmatter-schema'],
  'extra key': [validSkill.replace('---\n#', 'tooling: unsupported\n---\n#'), 'frontmatter-schema'],
  'duplicate key': [validSkill.replace('---\n#', 'name: duplicate\n---\n#'), 'frontmatter-schema'],
};
for (const [label, [text, code]] of Object.entries(badFrontmatter)) {
  test(`rejects frontmatter with ${label}`, async (t) => {
    const { root, put } = fixture(t);
    put(skill, text);
    await rejects(root, code);
  });
}

test('requires worked reference, isolation reference and template inventory even without links', async (t) => {
  const { root } = fixture(t);
  for (const path of [workedExample, template, `${packagePath}/references/migration-database-isolation.md`]) {
    rmSync(join(root, path));
  }
  const issues = await rejects(root, 'package-required-file');
  assert.equal(issues.filter(({ code }) => code === 'package-required-file').length, 3);
});

test('rejects missing reference links and inline template resources in the package', async (t) => {
  const { root, put } = fixture(t);
  put(workedExample, '[Missing](missing.md)\n\n`templates/nonexistent.md`\n\n`references/nonexistent.md`\n');
  const issues = await rejects(root, 'link-missing');
  assert.equal(issues.filter(({ code }) => code === 'link-missing').length, 3);
});

test('rejects relative, percent-encoded and rooted package escapes, including templates', async (t) => {
  const { root, put } = fixture(t);
  put(template, '[Escape](../../../README.md)\n\n`../../%2e%2e/README.md`\n\n[Rooted](/README.md)\n');
  const issues = await rejects(root, 'package-link-escape');
  assert.equal(issues.filter(({ code }) => code === 'package-link-escape').length, 3);
});

test('rejects broken repo links, reference definitions and missing heading fragments', async (t) => {
  const { root, put } = fixture(t);
  put('README.md', `# Repo\n\n[File][missing]\n\n[missing]: design/missing.md\n\n[Heading](${template}#not-a-heading)\n\n[Escape](../README.md)\n`);
  await rejects(root, 'link-missing', 'link-anchor', 'repo-link-escape');
});

test('rejects a mismatched nested closing fence', async (t) => {
  const { root, put } = fixture(t);
  put('README.md', '> ~~~~text\n> Example\n> ~~~\n');
  await rejects(root, 'unclosed-fence');
});

test('rejects diagram syntax with a valid Mermaid type but invalid grammar', async (t) => {
  const { root, put } = fixture(t);
  put('README.md', '```mermaid\nflowchart TD\n  A[Missing bracket marker\n```\n');
  const issues = await rejects(root, 'mermaid-syntax');
  assert.ok(issues.every((issue) => !formatDiagnostic(issue).includes('Missing bracket marker')));
});

test('reports a synthetic credential signature without exposing the token or line contents', async (t) => {
  const { root, put } = fixture(t);
  const fake = 'ghp_' + '0'.repeat(36);
  put('README.md', `# Example\n\nSynthetic sensitive line: ${fake}\n`);
  const issues = await rejects(root, 'credential-pattern');
  const output = issues.map(formatDiagnostic).join('\n');
  assert.match(output, /README\.md":3: credential-pattern: github-token; match redacted/);
  assert.ok(!output.includes(fake) && !output.includes('Synthetic sensitive line'));
});

test('reports a tracked private path without reading its contents, even if ignored', async (t) => {
  const { root, put, git } = fixture(t);
  const privateName = '.env.example-local';
  put('.gitignore', `${privateName}\n.env.workspace-local\n`);
  put(privateName, `Incident-sized fixture marker ${'ghp_' + '0'.repeat(36)}\n`);
  put('.env.workspace-local', 'Ignored local fixture\n');
  git('add', '-f', '--', privateName);
  const issues = await rejects(root, 'private-file');
  assert.deepEqual(issues.map(({ code }) => code), ['private-file']);
  assert.ok(!formatDiagnostic(issues[0]).includes(privateName));
});

test('refuses symlinked SKILL.md, resource directories, and repo Markdown', async (t) => {
  const { root, temp, put } = fixture(t);
  const outside = join(temp, 'outside');
  mkdirSync(outside);
  const externalDoc = join(outside, 'external.md');
  writeFileSync(externalDoc, 'ghp_' + '0'.repeat(36));
  rmSync(join(root, skill));
  symlinkSync(externalDoc, join(root, skill));
  const resources = join(root, packagePath, 'references');
  const moved = join(outside, 'references');
  renameSync(resources, moved);
  symlinkSync(moved, resources, 'dir');
  symlinkSync(externalDoc, join(root, 'external.md'));
  put('README.md', '[Do not follow symlink](external.md)\n');
  const issues = await rejects(root, 'package-file-type', 'package-required-file', 'unsafe-file', 'link-missing');
  assert.ok(issues.every(({ code }) => code !== 'credential-pattern'));
});

test('refuses a symlink ancestor above the package', async (t) => {
  const { root, temp } = fixture(t);
  const skills = join(root, 'skills');
  const moved = join(temp, 'external-skills');
  renameSync(skills, moved);
  symlinkSync(moved, skills, 'dir');
  await rejects(root, 'package-file-type', 'package-required-file');
});

test('rejects non-Markdown, executable Markdown and hard-linked Markdown package files', async (t) => {
  const { root, temp, put } = fixture(t);
  put(`${packagePath}/unexpected.txt`, 'Not Markdown\n');
  put(`${packagePath}/unexpected.md`, '# Executable\n');
  chmodSync(join(root, packagePath, 'unexpected.md'), 0o755);
  const external = join(temp, 'external.md');
  writeFileSync(external, 'ghp_' + '0'.repeat(36));
  linkSync(external, join(root, packagePath, 'hard-link.md'));
  const issues = await rejects(root, 'package-file-type', 'unsafe-file');
  assert.ok(issues.every(({ code }) => code !== 'credential-pattern'));
});
