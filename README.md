# PrimeGraph agents

The PrimeGraph agent network as a plugin named `primegraph` for four agent harnesses: Claude Code,
Grok Build, GitHub Copilot CLI and OpenAI Codex.

The agent network is a development department carried out by agents named after mathematicians.
They work through the PrimeGraph MCP server: they read and build your projects and graphs there,
and the server validates, compiles and publishes. Your harness's own models do the thinking; the
plugin brings the agents' instructions, a few skills and the connection to the server.

The plugin holds no code: only markdown, JSON and TOML.

## Requirements

- A PrimeGraph account.
- One of the harnesses: Claude Code, Grok Build, GitHub Copilot CLI or OpenAI Codex.

## Install and update

The repository is a plugin marketplace named `primegraph-agents` that lists one plugin, `primegraph`.

### Claude Code

```sh
claude plugin marketplace add PrimeGraph/primegraph-agents
claude plugin install primegraph@primegraph-agents
```

Update:

```sh
claude plugin marketplace update primegraph-agents
claude plugin update primegraph@primegraph-agents
```

Inside a session the same commands start with `/plugin`, for example
`/plugin install primegraph@primegraph-agents`. Start a new session, or run `/reload-plugins`, to load
the plugin after installing or updating it.

### Grok Build

Grok Build reads Claude Code marketplaces and plugins, so a plugin installed for Claude Code on the same
machine is picked up by Grok Build as well. Within Grok Build, `/plugins` opens the extensions modal, whose
Marketplace tab browses and installs plugins from the configured marketplace sources. From the
shell, `grok plugin marketplace add` manages the marketplace sources and `grok plugin install` and
`grok plugin update` manage the plugins (see the
[Grok Build CLI reference](https://docs.grok.com/build/cli/reference)).

### GitHub Copilot CLI

```sh
copilot plugin marketplace add PrimeGraph/primegraph-agents
copilot plugin install primegraph@primegraph-agents
```

Update:

```sh
copilot plugin marketplace update primegraph-agents
copilot plugin update primegraph
```

### OpenAI Codex

Add the marketplace:

```sh
codex plugin marketplace add PrimeGraph/primegraph-agents
```

Then enter `/plugins` in Codex CLI, install `primegraph` from the `primegraph-agents` marketplace and
start a new session. To refresh the marketplace later:

```sh
codex plugin marketplace upgrade primegraph-agents
```

Codex plugins carry skills and MCP servers; Codex loads custom agents from TOML files under
`~/.codex/agents/` (for you) or `.codex/agents/` (for one project). Copy the agents of this repository there, for example from a
clone:

```sh
git clone https://github.com/PrimeGraph/primegraph-agents.git
mkdir -p ~/.codex/agents
cp primegraph-agents/codex/agents/*.toml ~/.codex/agents/
```

Repeat the copy after an update. Codex identifies each agent by the `name` field of its file.

## Signing in and out

The plugin connects to the PrimeGraph MCP server, and you sign in to it through your harness's
own MCP sign-in, which opens the browser on first use:

- Claude Code: run `/mcp`, select the PrimeGraph server and sign in from its menu. "Clear
  authentication" in the same menu signs you out.
- Grok Build: `/mcps` opens the MCP tab, where `i` authenticates a server that needs OAuth.
- GitHub Copilot CLI and OpenAI Codex: the harness runs its MCP sign-in when the server asks for
  one.

The `sign-in` and `sign-out` skills of the plugin walk you through the same steps in any harness.

## Start

Run the `start` skill of the plugin to begin (in Claude Code, `/primegraph:start`).

In Claude Code the agents appear as `primegraph:<name>`, for example `primegraph:gauss`, and you
can address one directly with `@agent-primegraph:gauss`.

## Another host

The plugin talks to `https://mcp.primegraph.ai/mcp` by default. To point it at another host, set
`PRIMEGRAPH_MCP_URL` in the environment the harness starts from:

```sh
export PRIMEGRAPH_MCP_URL=https://mcp.example.com/mcp
```

## Pulling the generated code

The agents build your project in PrimeGraph; to fetch the code it generates into a folder, use the
separate command-line client [`@primegraph/cli`](https://www.npmjs.com/package/@primegraph/cli):

```sh
npm i -g @primegraph/cli
primegraph auth sign-in
primegraph code pull --graph <graphId> --out ./code
```

## Generated content

Every file under `claude/`, `grok/`, `copilot/`, `codex/` and `skills/`, the plugin manifests and
marketplaces of each harness and the MCP connection files (`.mcp.json`, `mcp.json`) are generated
by PrimeGraph and never edited by hand. A change to an agent is made at its source and the plugin
is generated again.

The hand-written part of the repository is its tooling. `npm run check` verifies the generated
content: every manifest parses, every agent it names exists, every agent carries the fields its
harness requires, the four agent folders hold the same agents, and nothing under the generated
folders is a script or an executable.

```sh
npm ci
npm run lint
npm run typecheck
npm test
npm run check
```

## License

MIT, see [LICENSE](LICENSE).
