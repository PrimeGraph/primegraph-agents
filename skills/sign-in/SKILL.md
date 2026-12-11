---
name: sign-in
description: Sign in to PrimeGraph. Use when the person asks to sign in or log in to PrimeGraph, or when a primegraph MCP tool answers that the server is not authenticated.
---

# Sign in to PrimeGraph

PrimeGraph is reached through the MCP server `mcp` of this plugin, at
`https://mcp.primegraph.ai/mcp`. It signs the person in with OAuth in the browser: the harness
registers itself with the server, opens the PrimeGraph sign-in page, and keeps the token. No key
or password is typed into the session.

Tell the person the steps of the harness they are in, then wait until they say they are signed
in and check it by calling a reading tool of the `primegraph` server (the list of their
projects).

## Claude Code

1. Run `/mcp`.
2. Select the server `plugin:primegraph:mcp` and choose to authenticate.
3. Sign in to PrimeGraph in the browser page that opens.

## Grok Build

1. Open Customize, then the MCP servers of the `primegraph` plugin.
2. Sign in on the row of the `primegraph` server; the PrimeGraph sign-in page opens in the
   browser.

In the Grok Build terminal app: run `/mcps`, select `mcp` of the `primegraph` plugin and press `i`.

## GitHub Copilot CLI

1. Run `/mcp auth mcp`.
2. Sign in to PrimeGraph in the browser page that opens.

## OpenAI Codex

1. Run `codex mcp login mcp` in a terminal.
2. Sign in to PrimeGraph in the browser page that opens.

## Another PrimeGraph host

The address can be replaced for testing: in Claude Code, set `PRIMEGRAPH_MCP_URL` to the address
of the other host before starting the session. The other harnesses connect to
`https://mcp.primegraph.ai/mcp` as written in the plugin.
