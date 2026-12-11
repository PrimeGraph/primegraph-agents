import { chmod, mkdir, mkdtemp, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';

import { checkPlugin, readTomlKeys } from './check-plugin';

const dirs: string[] = [];

async function tempDir(): Promise<string> {
  const dir = await mkdtemp(join(tmpdir(), 'check plugin ä-'));
  dirs.push(dir);
  return dir;
}

afterEach(async () => {
  for (const dir of dirs.splice(0)) {
    await rm(dir, { recursive: true, force: true });
  }
});

async function put(root: string, file: string, content: string): Promise<void> {
  const path = join(root, file);
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, content);
}

function markdownAgent(fields: Record<string, string>): string {
  const lines = Object.entries(fields).map(([key, value]) => `${key}: ${value}`);
  return `---\n${lines.join('\n')}\n---\n\nInstructions.\n`;
}

function codexAgent(name: string): string {
  return [
    `name = "${name}"`,
    `description = "The agent ${name}."`,
    'developer_instructions = """',
    'Work through the PrimeGraph tools.',
    '[not a table]',
    'name = "not a key"',
    '"""',
    '',
  ].join('\n');
}

async function writeSoundPlugin(root: string): Promise<void> {
  for (const name of ['gauss', 'euler']) {
    await put(
      root,
      `claude/agents/${name}.md`,
      markdownAgent({ name, description: `The agent ${name}.`, model: 'inherit' }),
    );
    await put(
      root,
      `grok/agents/${name}.md`,
      markdownAgent({ name, description: `The agent ${name}.` }),
    );
    await put(
      root,
      `copilot/agents/${name}.agent.md`,
      markdownAgent({ description: `The agent ${name}.` }),
    );
    await put(root, `codex/agents/${name}.toml`, codexAgent(name));
  }
  await put(root, 'skills/start/SKILL.md', markdownAgent({ name: 'start', description: 'Start.' }));
  const agents = ['./claude/agents/gauss.md', './claude/agents/'];
  await put(root, '.claude-plugin/plugin.json', JSON.stringify({ name: 'primegraph', agents }));
  await put(
    root,
    '.claude-plugin/marketplace.json',
    JSON.stringify({ name: 'primegraph', plugins: [{ name: 'primegraph', source: './' }] }),
  );
  await put(root, '.mcp.json', JSON.stringify({ mcpServers: {} }));
}

describe('checkPlugin', () => {
  it('accepts an empty checkout', async () => {
    expect(await checkPlugin(await tempDir())).toEqual([]);
  });

  it('accepts a sound plugin', async () => {
    const root = await tempDir();
    await writeSoundPlugin(root);

    expect(await checkPlugin(root)).toEqual([]);
  });

  it('reports a JSON file that does not parse', async () => {
    const root = await tempDir();
    await writeSoundPlugin(root);
    await put(root, 'mcp.json', '{"mcpServers":');

    const problems = await checkPlugin(root);

    expect(problems).toHaveLength(1);
    expect(problems[0]).toMatch(/^mcp\.json: invalid JSON/);
  });

  it('reports an agent a manifest or a marketplace names that does not exist', async () => {
    const root = await tempDir();
    await writeSoundPlugin(root);
    await put(
      root,
      '.cursor-plugin/plugin.json',
      JSON.stringify({ name: 'primegraph', agents: './grok/agents/riemann.md' }),
    );
    await put(
      root,
      '.github/plugin/marketplace.json',
      JSON.stringify({
        plugins: [{ name: 'primegraph', source: './copilot', agents: ['agents/noether.agent.md'] }],
      }),
    );

    expect(await checkPlugin(root)).toEqual([
      '.cursor-plugin/plugin.json: names agent ./grok/agents/riemann.md, which does not exist',
      '.github/plugin/marketplace.json (plugin primegraph): names agent ' +
        'agents/noether.agent.md, which does not exist',
    ]);
  });

  it('reports missing frontmatter fields per harness', async () => {
    const root = await tempDir();
    await writeSoundPlugin(root);
    await put(root, 'claude/agents/gauss.md', markdownAgent({ name: 'gauss', description: 'G.' }));
    await put(root, 'grok/agents/gauss.md', markdownAgent({ name: 'gauss' }));
    await put(root, 'copilot/agents/gauss.agent.md', 'No frontmatter.\n');

    expect(await checkPlugin(root)).toEqual([
      'claude/agents/gauss.md: frontmatter has no model',
      'grok/agents/gauss.md: frontmatter has no description',
      'copilot/agents/gauss.agent.md: no YAML frontmatter',
      'copilot/agents: agent gauss is missing',
    ]);
  });

  it('reports a Codex agent without a required key', async () => {
    const root = await tempDir();
    await writeSoundPlugin(root);
    await put(root, 'codex/agents/gauss.toml', 'name = "gauss"\ndescription = ""\n');

    expect(await checkPlugin(root)).toEqual([
      'codex/agents/gauss.toml: no description',
      'codex/agents/gauss.toml: no developer_instructions',
    ]);
  });

  it('reports agent folders that hold different names', async () => {
    const root = await tempDir();
    await writeSoundPlugin(root);
    await put(
      root,
      'grok/agents/riemann.md',
      markdownAgent({ name: 'riemann', description: 'R.' }),
    );
    await rm(join(root, 'codex/agents/euler.toml'));

    expect(await checkPlugin(root)).toEqual([
      'claude/agents: agent riemann is missing',
      'copilot/agents: agent riemann is missing',
      'codex/agents: agent euler is missing',
      'codex/agents: agent riemann is missing',
    ]);
  });

  it('reports scripts, executables and links under the generated folders', async () => {
    const root = await tempDir();
    await writeSoundPlugin(root);
    await put(root, 'skills/start/run.sh', 'echo\n');
    await chmod(join(root, 'skills/start/SKILL.md'), 0o755);
    await symlink(join(root, 'README.md'), join(root, 'claude/link.md'));

    const problems = await checkPlugin(root);

    expect(problems).toContain('skills/start/run.sh: only .md, .json and .toml files are allowed');
    expect(problems).toContain('claude/link.md: not a regular file');
    if (process.platform !== 'win32') {
      expect(problems).toContain('skills/start/SKILL.md: is executable');
    }
  });
});

describe('readTomlKeys', () => {
  it('reads basic, literal and multi-line strings of top-level keys only', () => {
    const content = [
      '# An agent',
      'name = "ga\\"uss" # trailing comment',
      "description = 'C:\\path'",
      "developer_instructions = '''",
      'line one',
      "'''",
      'model_reasoning_effort = 3',
      '[mcp_servers.primegraph]',
      'name = "inside a table"',
      '',
    ].join('\n');

    const values = readTomlKeys(content, ['name', 'description', 'developer_instructions']);

    expect(Object.fromEntries(values)).toEqual({
      name: 'ga"uss',
      description: 'C:\\path',
      developer_instructions: 'line one\n',
    });
  });

  it('never takes the body of a multi-line string for a key or a table', () => {
    const values = readTomlKeys(codexAgent('euler'), ['name', 'developer_instructions']);

    expect(values.get('name')).toBe('euler');
    expect(values.get('developer_instructions')).toContain('[not a table]');
  });
});
