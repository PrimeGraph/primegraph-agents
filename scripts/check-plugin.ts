import { lstat, readdir, readFile } from 'node:fs/promises';
import { basename, extname, join, posix, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml } from 'yaml';

const PLUGIN_MANIFESTS = [
  'plugin.json',
  '.claude-plugin/plugin.json',
  '.cursor-plugin/plugin.json',
  '.github/plugin/plugin.json',
  '.codex-plugin/plugin.json',
];

const MARKETPLACES = [
  '.claude-plugin/marketplace.json',
  '.cursor-plugin/marketplace.json',
  '.github/plugin/marketplace.json',
  '.agents/plugins/marketplace.json',
];

const MCP_FILES = ['.mcp.json', 'mcp.json'];

const GENERATED_FOLDERS = [
  'claude',
  'grok',
  'copilot',
  'codex',
  'skills',
  '.claude-plugin',
  '.cursor-plugin',
  '.codex-plugin',
  '.github/plugin',
  '.agents',
];

const ALLOWED_EXTENSIONS = new Set(['.md', '.json', '.toml']);

const CODEX_REQUIRED_KEYS = ['name', 'description', 'developer_instructions'];

const EXECUTE_BITS = 0o111;

type AgentFolder = 'claude' | 'grok' | 'copilot' | 'codex';

interface AgentNames {
  folder: AgentFolder;
  names: Set<string>;
}

type JsonObject = Record<string, unknown>;

function isObject(value: unknown): value is JsonObject {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function toPosix(path: string): string {
  return path.split(sep).join(posix.sep);
}

async function exists(path: string): Promise<boolean> {
  try {
    await lstat(path);
    return true;
  } catch {
    return false;
  }
}

async function listFiles(dir: string): Promise<string[]> {
  if (!(await exists(dir))) {
    return [];
  }
  const entries = await readdir(dir, { withFileTypes: true, recursive: true });
  return entries
    .filter((entry) => !entry.isDirectory())
    .map((entry) => join(entry.parentPath, entry.name))
    .sort();
}

async function readJson(root: string, file: string, problems: string[]): Promise<unknown> {
  const path = join(root, file);
  if (!(await exists(path))) {
    return undefined;
  }
  try {
    return JSON.parse(await readFile(path, 'utf8'));
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    problems.push(`${file}: invalid JSON: ${reason}`);
    return undefined;
  }
}

function pathList(value: unknown): string[] {
  if (typeof value === 'string') {
    return [value];
  }
  if (Array.isArray(value)) {
    return value.filter((item): item is string => typeof item === 'string');
  }
  return [];
}

interface NamedAgentsParams {
  root: string;
  base: string;
  agents: unknown;
  owner: string;
}

async function checkNamedAgents({
  root,
  base,
  agents,
  owner,
}: NamedAgentsParams): Promise<string[]> {
  const problems: string[] = [];
  for (const agent of pathList(agents)) {
    if (!(await exists(resolve(root, base, agent)))) {
      problems.push(`${owner}: names agent ${agent}, which does not exist`);
    }
  }
  return problems;
}

async function checkPluginManifests(root: string): Promise<string[]> {
  const problems: string[] = [];
  for (const file of PLUGIN_MANIFESTS) {
    const manifest = await readJson(root, file, problems);
    if (isObject(manifest)) {
      problems.push(
        ...(await checkNamedAgents({ root, base: '.', agents: manifest['agents'], owner: file })),
      );
    }
  }
  return problems;
}

async function checkMarketplaces(root: string): Promise<string[]> {
  const problems: string[] = [];
  for (const file of MARKETPLACES) {
    const marketplace = await readJson(root, file, problems);
    if (!isObject(marketplace) || !Array.isArray(marketplace['plugins'])) {
      continue;
    }
    for (const entry of marketplace['plugins']) {
      if (isObject(entry) && typeof entry['source'] === 'string') {
        const owner = `${file} (plugin ${String(entry['name'])})`;
        const base = entry['source'];
        problems.push(...(await checkNamedAgents({ root, base, agents: entry['agents'], owner })));
      }
    }
  }
  return problems;
}

async function checkMcpFiles(root: string): Promise<string[]> {
  const problems: string[] = [];
  for (const file of MCP_FILES) {
    await readJson(root, file, problems);
  }
  return problems;
}

function frontmatterOf(content: string): JsonObject | undefined {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?(?:\n|$)/.exec(content);
  if (!match) {
    return undefined;
  }
  try {
    const data: unknown = parseYaml(match[1] ?? '');
    return isObject(data) ? data : undefined;
  } catch {
    return undefined;
  }
}

interface MarkdownAgentRules {
  folder: 'claude' | 'grok' | 'copilot';
  suffix: string;
  nameFromFile: boolean;
  requireModel: boolean;
}

const MARKDOWN_AGENT_RULES: MarkdownAgentRules[] = [
  { folder: 'claude', suffix: '.md', nameFromFile: false, requireModel: true },
  { folder: 'grok', suffix: '.md', nameFromFile: false, requireModel: false },
  { folder: 'copilot', suffix: '.agent.md', nameFromFile: true, requireModel: false },
];

function agentFilesOf(files: string[], suffix: string): string[] {
  return files.filter((file) => basename(file).endsWith(suffix));
}

interface MarkdownAgentResult {
  name: string | undefined;
  problems: string[];
}

function checkMarkdownAgent(
  file: string,
  content: string,
  rules: MarkdownAgentRules,
): MarkdownAgentResult {
  const frontmatter = frontmatterOf(content);
  if (!frontmatter) {
    return { name: undefined, problems: [`${file}: no YAML frontmatter`] };
  }
  const problems: string[] = [];
  const name = rules.nameFromFile
    ? basename(file).slice(0, -rules.suffix.length)
    : frontmatter['name'];
  if (!isNonEmptyString(name)) {
    problems.push(`${file}: frontmatter has no name`);
  }
  if (!isNonEmptyString(frontmatter['description'])) {
    problems.push(`${file}: frontmatter has no description`);
  }
  if (rules.requireModel && !isNonEmptyString(frontmatter['model'])) {
    problems.push(`${file}: frontmatter has no model`);
  }
  return { name: isNonEmptyString(name) ? name : undefined, problems };
}

async function checkMarkdownAgents(
  root: string,
  rules: MarkdownAgentRules,
): Promise<{ agents: AgentNames; problems: string[] }> {
  const files = agentFilesOf(await listFiles(join(root, rules.folder, 'agents')), rules.suffix);
  const names = new Set<string>();
  const problems: string[] = [];
  for (const path of files) {
    const file = toPosix(relative(root, path));
    const result = checkMarkdownAgent(file, await readFile(path, 'utf8'), rules);
    problems.push(...result.problems);
    if (result.name !== undefined) {
      names.add(result.name);
    }
  }
  return { agents: { folder: rules.folder, names }, problems };
}

function unescapeBasic(value: string): string {
  return value.replace(/\\(u[0-9a-fA-F]{4}|U[0-9a-fA-F]{8}|.)/g, (_, code: string) => {
    if (code.length > 1) {
      return String.fromCodePoint(Number.parseInt(code.slice(1), 16));
    }
    const escapes: Record<string, string> = { n: '\n', t: '\t', r: '\r', '"': '"', '\\': '\\' };
    return escapes[code] ?? code;
  });
}

const TOML_STRING_FORMS: { pattern: RegExp; basic: boolean }[] = [
  { pattern: /^"""\r?\n?([\s\S]*?)"""/, basic: true },
  { pattern: /^'''\r?\n?([\s\S]*?)'''/, basic: false },
  { pattern: /^"((?:[^"\\\n]|\\.)*)"/, basic: true },
  { pattern: /^'([^'\n]*)'/, basic: false },
];

interface TomlString {
  value: string;
  length: number;
}

function readTomlString(text: string): TomlString | undefined {
  for (const form of TOML_STRING_FORMS) {
    const match = form.pattern.exec(text);
    if (match) {
      const raw = match[1] ?? '';
      return { value: form.basic ? unescapeBasic(raw) : raw, length: match[0].length };
    }
  }
  return undefined;
}

const TOML_KEY = /^[ \t]*([A-Za-z0-9_-]+|"[^"\n]+")[ \t]*=[ \t]*/;

function nextLine(content: string, from: number): number {
  const end = content.indexOf('\n', from);
  return end === -1 ? content.length : end + 1;
}

/**
 * Reads the string values of the given top-level keys of a TOML document, scanning line by line
 * so that the body of a multi-line string is never taken for a key or a table header. Scanning
 * stops at the first table; values of other types are skipped to the end of their line.
 */
export function readTomlKeys(content: string, keys: string[]): Map<string, string> {
  const values = new Map<string, string>();
  let position = 0;
  while (position < content.length) {
    const rest = content.slice(position);
    if (/^[ \t]*\[/.test(rest)) {
      break;
    }
    const key = TOML_KEY.exec(rest);
    const valueStart = key ? position + key[0].length : position;
    const parsed = key ? readTomlString(content.slice(valueStart)) : undefined;
    const name = (key?.[1] ?? '').replace(/^"|"$/g, '');
    if (parsed && keys.includes(name) && !values.has(name)) {
      values.set(name, parsed.value);
    }
    position = nextLine(content, parsed ? valueStart + parsed.length : position);
  }
  return values;
}

async function checkCodexAgents(root: string): Promise<{ agents: AgentNames; problems: string[] }> {
  const files = agentFilesOf(await listFiles(join(root, 'codex', 'agents')), '.toml');
  const names = new Set<string>();
  const problems: string[] = [];
  for (const path of files) {
    const file = toPosix(relative(root, path));
    const values = readTomlKeys(await readFile(path, 'utf8'), CODEX_REQUIRED_KEYS);
    for (const key of CODEX_REQUIRED_KEYS) {
      if (!isNonEmptyString(values.get(key))) {
        problems.push(`${file}: no ${key}`);
      }
    }
    const name = values.get('name');
    if (isNonEmptyString(name)) {
      names.add(name);
    }
  }
  return { agents: { folder: 'codex', names }, problems };
}

function compareAgentNames(all: AgentNames[]): string[] {
  const union = new Set(all.flatMap((agents) => [...agents.names]));
  const problems: string[] = [];
  for (const agents of all) {
    for (const name of [...union].sort()) {
      if (!agents.names.has(name)) {
        problems.push(`${agents.folder}/agents: agent ${name} is missing`);
      }
    }
  }
  return problems;
}

async function checkFileKinds(root: string): Promise<string[]> {
  const problems: string[] = [];
  for (const folder of GENERATED_FOLDERS) {
    for (const path of await listFiles(join(root, folder))) {
      const file = toPosix(relative(root, path));
      const stats = await lstat(path);
      if (!stats.isFile()) {
        problems.push(`${file}: not a regular file`);
      } else if (!ALLOWED_EXTENSIONS.has(extname(path))) {
        problems.push(`${file}: only .md, .json and .toml files are allowed`);
      } else if (process.platform !== 'win32' && (stats.mode & EXECUTE_BITS) !== 0) {
        problems.push(`${file}: is executable`);
      }
    }
  }
  return problems;
}

/** Returns one line per problem of the plugin checked out at `root`; empty when it is sound. */
export async function checkPlugin(root: string): Promise<string[]> {
  const problems: string[] = [];
  problems.push(...(await checkPluginManifests(root)));
  problems.push(...(await checkMarketplaces(root)));
  problems.push(...(await checkMcpFiles(root)));

  const agentNames: AgentNames[] = [];
  for (const rules of MARKDOWN_AGENT_RULES) {
    const result = await checkMarkdownAgents(root, rules);
    problems.push(...result.problems);
    agentNames.push(result.agents);
  }
  const codex = await checkCodexAgents(root);
  problems.push(...codex.problems);
  agentNames.push(codex.agents);

  problems.push(...compareAgentNames(agentNames));
  problems.push(...(await checkFileKinds(root)));
  return problems;
}

async function main(): Promise<void> {
  const root = resolve(fileURLToPath(import.meta.url), '..', '..');
  const problems = await checkPlugin(root);
  for (const problem of problems) {
    process.stderr.write(`${problem}\n`);
  }
  if (problems.length > 0) {
    process.exit(1);
  }
  process.stdout.write('The plugin is sound.\n');
}

if (process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await main();
}
