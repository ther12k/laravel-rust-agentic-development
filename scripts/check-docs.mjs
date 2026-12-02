import { spawnSync } from 'node:child_process';
import { constants, closeSync, fstatSync, lstatSync, openSync, readFileSync, readdirSync, realpathSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import GithubSlugger from 'github-slugger';
import { JSDOM, VirtualConsole } from 'jsdom';
import { fromMarkdown } from 'mdast-util-from-markdown';
import { parse, postprocess, preprocess } from 'micromark';
import { isMap, isScalar, parseDocument } from 'yaml';

const PACKAGE = 'skills/laravel-rust-stack';
const SKILL = `${PACKAGE}/SKILL.md`;
const REQUIRED = [
  'SKILL.md',
  'README.md',
  'references/acceptance.md',
  'references/delivery.md',
  'references/framework.md',
  'references/migration.md',
  'references/migration-acceptance.md',
  'references/migration-compatibility.md',
  'references/migration-cutover.md',
  'references/migration-database-isolation.md',
  'references/worked-migration-assessment.md',
  'templates/engineering-contract.md',
  'templates/migration-assessment.md',
  'templates/migration-compatibility-matrix.md',
  'templates/migration-cutover.md',
  'templates/migration-evidence.md',
  'templates/migration-issue.md',
  'templates/migration-ownership.md',
];
const MAX_TEXT_BYTES = 2 * 1024 * 1024;
const markdown = /\.md$/i;
const textFile = /(?:\.(?:md|txt|[cm]?js|json|ya?ml)|(?:^|\/)\.gitignore|(?:^|\/)\.env\.(?:example|template))$/i;
const inPackage = (path) => path === PACKAGE || path.startsWith(`${PACKAGE}/`);

// A narrow tripwire, not a secret scanner or a Git history check. Never report a match or source line.
const credentials = [
  ['private-key-header', /-----BEGIN (?:[A-Z0-9]+ )*PRIVATE KEY-----/u],
  ['aws-access-key', /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/u],
  ['github-token', /\b(?:gh[pousr]_[a-zA-Z0-9]{36,255}|github_pat_[a-zA-Z0-9_]{82})\b/u],
  ['gitlab-token', /\bglpat-[a-zA-Z0-9_-]{20,}\b/u],
  ['slack-token', /\bxox[baprs]-[a-zA-Z0-9-]{10,}\b/u],
];

function privatePath(path) {
  return path.split('/').some((segment) => {
    if (/^\.env\.(?:example|template)$/i.test(segment)) return false;
    return /^(?:\.env(?:[.-].*)?|\.git|\.ssh|\.aws|\.zcode|\.netrc|\.npmrc|\.pypirc|id_(?:rsa|dsa|ecdsa|ed25519)|credentials(?:\.json)?|secrets?(?:\.json|\.ya?ml)?)$/i.test(segment)
      || /\.(?:pem|key|p12|pfx|kdbx|jks|keystore|sql(?:\.(?:gz|zst))?|dump|sqlite3?)$/i.test(segment);
  });
}

export function formatDiagnostic({ path, line, code, reason }) {
  const label = privatePath(path) ? '[private path redacted]'
    : credentials.some(([, pattern]) => pattern.test(path)) ? '[credential-like path redacted]'
      : JSON.stringify(path);
  return `${label}${line ? `:${line}` : ''}: ${code}: ${reason}`;
}

function safeRelative(path) {
  return !/[\\\u0000-\u001F\u007F]/u.test(path)
    && path.split('/').every((part) => part && part !== '.' && part !== '..');
}

function inspect(root, path, entries) {
  let absolute = root;
  let relative = '';
  for (const segment of path.split('/')) {
    absolute = join(absolute, segment);
    relative = relative ? `${relative}/${segment}` : segment;
    const stat = lstatSync(absolute);
    if (!stat.isSymbolicLink() && stat.isDirectory()) entries.set(relative, 'dir');
    if (relative !== path && !stat.isDirectory()) return null;
    if (relative === path) return stat;
  }
}

function collect(root, report) {
  const entries = new Map([['', 'dir']]);
  const files = new Map();
  function register(path, stat) {
    if (stat.nlink !== 1) {
      report(path, 'unsafe-file', 'hard-linked files are not read');
      return;
    }
    entries.set(path, 'file');
    files.set(path, stat);
  }
  function allowedPath(path) {
    if (!safeRelative(path)) {
      report(path, 'unsafe-path', 'unsupported repository path');
      return false;
    }
    if (privatePath(path)) {
      report(path, 'private-file', 'private-file or dump-like path; contents not read');
      return false;
    }
    if (credentials.some(([, pattern]) => pattern.test(path))) {
      report(path, 'credential-pattern', 'credential-like filename; contents not read');
      return false;
    }
    return true;
  }
  function walkPackage(path, stat) {
    if (!allowedPath(path)) return;
    if (stat?.isDirectory()) {
      entries.set(path, 'dir');
      for (const name of readdirSync(join(root, path)).sort()) {
        const child = `${path}/${name}`;
        if (allowedPath(child)) walkPackage(child, lstatSync(join(root, child)));
      }
    } else if (stat?.isFile() && markdown.test(path) && !(stat.mode & 0o111)) {
      register(path, stat);
    } else {
      report(path, 'package-file-type', 'expected a directory or a non-executable regular Markdown file; no symlinks');
    }
  }
  try {
    const stat = inspect(root, PACKAGE, entries);
    if (!stat?.isDirectory()) {
      report(PACKAGE, 'package-file-type', 'expected a real skill directory; no symlink ancestors');
    } else {
      walkPackage(PACKAGE, stat);
    }
  } catch {
    report(PACKAGE, 'package-unreadable', 'could not inspect the skill directory');
  }
  for (const relative of REQUIRED) {
    if (entries.get(`${PACKAGE}/${relative}`) !== 'file') {
      report(`${PACKAGE}/${relative}`, 'package-required-file', 'required regular Markdown file is missing');
    }
  }

  const listing = spawnSync('git', ['-C', root, 'ls-files', '-z', '--cached', '--others', '--exclude-standard'], {
    encoding: 'utf8', maxBuffer: 16 * 1024 * 1024,
  });
  if (listing.status !== 0) {
    report('.', 'git-inventory', 'could not list tracked and unignored files');
    return { entries, files };
  }
  for (const path of new Set(listing.stdout.split('\0').filter(Boolean))) {
    if (inPackage(path) || !allowedPath(path)) continue;
    try {
      const stat = inspect(root, path, entries);
      if (stat?.isFile()) {
        if (textFile.test(path)) register(path, stat);
        else entries.set(path, 'file');
      } else if (markdown.test(path)) {
        report(path, 'unsafe-file', 'Markdown must be a regular file without symlink ancestors');
      }
    } catch {
      if (markdown.test(path)) report(path, 'unreadable-file', 'could not inspect Markdown file');
    }
  }
  return { entries, files };
}

function readText(root, path, original) {
  // No symlink ancestors in the inventory or at read time; O_NOFOLLOW also protects the leaf.
  const current = inspect(root, path, new Map());
  if (!current?.isFile() || current.dev !== original.dev || current.ino !== original.ino) throw new Error();
  const fd = openSync(join(root, path), constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
  try {
    const stat = fstatSync(fd);
    if (!stat.isFile() || stat.nlink !== 1 || stat.dev !== original.dev || stat.ino !== original.ino || stat.size > MAX_TEXT_BYTES) {
      throw new Error();
    }
    return new TextDecoder('utf-8', { fatal: true }).decode(readFileSync(fd));
  } finally {
    closeSync(fd);
  }
}

function stripFrontmatter(text, report) {
  const lines = text.split(/\r\n?|\n/u);
  const close = lines[0] === '---' ? lines.indexOf('---', 1) : -1;
  if (close < 0) {
    report(SKILL, 'frontmatter-delimiter', 'expected opening and closing YAML delimiters', 1);
    return text;
  }
  const bad = (reason) => report(SKILL, 'frontmatter-schema', reason, 1);
  try {
    const doc = parseDocument(lines.slice(1, close).join('\n'), { schema: 'core', strict: true, uniqueKeys: true });
    if (doc.errors.length || doc.warnings.length || !isMap(doc.contents)) {
      bad('expected a valid YAML mapping with unique keys');
    } else {
      const values = new Map();
      for (const { key, value } of doc.contents.items) {
        if (isScalar(key) && typeof key.value === 'string' && isScalar(value) && typeof value.value === 'string') {
          values.set(key.value, value.value);
        }
      }
      if (doc.contents.items.length !== 2 || values.size !== 2 || !values.has('name') || !values.has('description')) {
        bad('expected exactly two scalar string keys: name and description');
      } else {
        if (values.get('name') !== posix.basename(PACKAGE) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/u.test(values.get('name'))) {
          bad('name must be a lower-case hyphenated slug matching the skill directory');
        }
        const description = values.get('description');
        if (!description.trim()) bad('description must not be empty');
        if (description.length > 1024) bad('description must contain at most 1024 characters');
      }
    }
  } catch {
    bad('could not parse YAML');
  }
  // Keep issue line numbers aligned with the source document.
  return '\n'.repeat(close + 1) + lines.slice(close + 1).join('\n');
}

function* walk(node) {
  yield node;
  for (const child of node.children ?? []) yield* walk(child);
}

function headingText(node) {
  if (node.type === 'text' || node.type === 'inlineCode') return node.value;
  if (node.type === 'image' || node.type === 'imageReference') return node.alt ?? '';
  return (node.children ?? []).map(headingText).join('');
}

function parseMarkdown(text, path, report) {
  const slugger = new GithubSlugger();
  const anchors = new Set();
  const links = [];
  const diagrams = [];
  const events = postprocess(parse().document().write(preprocess()(text, undefined, true)));
  let fence;
  for (const [event, token] of events) {
    if (event === 'enter' && token.type === 'codeFenced') fence = { line: token.start.line, delimiters: 0 };
    if (event === 'enter' && token.type === 'codeFencedFence') fence.delimiters += 1;
    if (event === 'exit' && token.type === 'codeFenced' && fence.delimiters !== 2) {
      report(path, 'unclosed-fence', 'fenced code block must have an explicit closing fence', fence.line);
    }
  }
  for (const node of walk(fromMarkdown(text))) {
    const line = node.position.start.line;
    if (node.type === 'heading') anchors.add(slugger.slug(headingText(node)));
    if (node.type === 'html') {
      // Also recognize conventional explicit GitHub anchors; this is not an HTML link checker.
      for (const [, doubleQuoted, singleQuoted] of node.value.matchAll(/<a\s+[^>]*?\b(?:name|id)\s*=\s*(?:"([^"]+)"|'([^']+)')[^>]*>/giu)) {
        anchors.add(doubleQuoted ?? singleQuoted);
      }
    }
    if (['link', 'image', 'definition'].includes(node.type)) links.push({ url: node.url, line, packageRoot: false });
    if (node.type === 'inlineCode' && inPackage(path)) {
      const value = node.value;
      // Reserved namespaces denote package-root resources; slash-qualified .md paths are doc-relative.
      // A bare filename (e.g. an application's AGENTS.md) may refer to a generated or upstream file.
      const packageRoot = /^(?:references|templates)(?:\/|$)/u.test(value);
      const resourcePath = value.includes('/') && /^[\p{L}\d_./%-]+\.md(?:#[\p{L}\d_%-]+)?$/iu.test(value);
      if (packageRoot || resourcePath) links.push({ url: value, line, packageRoot });
    }
    if (node.type === 'code' && node.lang?.toLowerCase() === 'mermaid') diagrams.push({ value: node.value, line });
  }
  return { anchors, links, diagrams };
}

function checkLink(source, link, entries, documents, report) {
  const { url, line, packageRoot } = link;
  const issue = (code, reason) => report(source, code, reason, line);
  if (/^file:/iu.test(url) || url.includes('\\')) return issue('link-path', 'local link uses an unsupported filesystem path');
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/iu.test(url)) return;
  const hash = url.indexOf('#');
  try {
    const path = decodeURIComponent((hash < 0 ? url : url.slice(0, hash)).split('?')[0]);
    const anchor = hash < 0 ? '' : decodeURIComponent(url.slice(hash + 1));
    if (/[\\\u0000-\u001F\u007F]/u.test(path)) return issue('link-path', 'local link uses an unsupported filesystem path');
    const packaged = inPackage(source);
    if (packaged && path.startsWith('/')) return issue('package-link-escape', 'skill links must be relative and package-contained');
    const floor = packaged ? PACKAGE.split('/').length : 0;
    const stack = path.startsWith('/') ? [] : (packageRoot ? PACKAGE.split('/') : source.split('/').slice(0, -1));
    let target = source;
    if (path) {
      for (const segment of path.split('/')) {
        if (entries.get(stack.join('/')) !== 'dir') return issue('link-missing', 'a link path component is not a directory');
        if (segment === '..') {
          if (stack.length <= floor) return issue(packaged ? 'package-link-escape' : 'repo-link-escape', 'local link leaves its allowed directory');
          stack.pop();
        } else if (segment && segment !== '.') {
          stack.push(segment);
          if (!entries.has(stack.join('/'))) return issue('link-missing', 'local link target is not an available repository file or directory');
        }
      }
      target = stack.join('/');
    }
    if (anchor && documents.has(target) && !documents.get(target).anchors.has(anchor)) {
      issue('link-anchor', 'local Markdown heading or explicit anchor does not exist');
    }
  } catch {
    issue('link-path', 'local link contains malformed percent encoding');
  }
}

let grammar;
async function getGrammar() {
  if (!grammar) {
    // Mermaid sanitizes flowchart labels via DOMPurify even when not rendering. No scripts or resources are enabled.
    const { window } = new JSDOM('', { virtualConsole: new VirtualConsole() });
    globalThis.window = window;
    globalThis.document = window.document;
    const { default: mermaid } = await import('mermaid');
    mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', logLevel: 'fatal' });
    grammar = mermaid;
  }
  return grammar;
}

export async function validate(root) {
  root = realpathSync(root);
  const diagnostics = [];
  const report = (path, code, reason, line) => diagnostics.push({ path, code, line, reason });
  const { entries, files } = collect(root, report);
  const documents = new Map();
  let mermaidCount = 0;
  for (const [path, stat] of files) {
    let text;
    try {
      text = readText(root, path, stat);
    } catch {
      report(path, 'unreadable-file', 'expected a stable regular UTF-8 file no larger than 2 MiB');
      continue;
    }
    let flagged = false;
    for (const [rule, pattern] of credentials) {
      const match = pattern.exec(text);
      if (match) {
        flagged = true;
        report(path, 'credential-pattern', `${rule}; match redacted`, text.slice(0, match.index).split(/\r\n?|\n/u).length);
      }
    }
    if (!markdown.test(path) || flagged) continue;
    try {
      documents.set(path, parseMarkdown(path === SKILL ? stripFrontmatter(text, report) : text, path, report));
    } catch {
      report(path, 'markdown-parse', 'could not parse Markdown');
    }
  }
  // Check links once all anchors (including links to docs visited later) are available.
  for (const [path, { links, diagrams }] of documents) {
    for (const link of links) checkLink(path, link, entries, documents, report);
    for (const { value, line } of diagrams) {
      mermaidCount += 1;
      try {
        if (await (await getGrammar()).parse(value, { suppressErrors: true })) continue;
      } catch {
        // A library exception may include the original diagram; never print it.
      }
      report(path, 'mermaid-syntax', 'pinned Mermaid parser rejected the diagram', line);
    }
  }
  return { diagnostics, markdownCount: documents.size, mermaidCount };
}

const entry = fileURLToPath(import.meta.url);
if (process.argv[1] === entry) {
  try {
    const result = await validate(dirname(dirname(entry)));
    if (result.diagnostics.length) {
      for (const issue of result.diagnostics) console.error(formatDiagnostic(issue));
      process.exitCode = 1;
    } else {
      console.log(`Docs package validated: ${result.markdownCount} Markdown files, ${result.mermaidCount} Mermaid diagrams. Human semantic review is still required.`);
    }
  } catch {
    console.error('Docs package validation could not run. Check the Node version, dependencies, and Git checkout.');
    process.exitCode = 1;
  }
}
