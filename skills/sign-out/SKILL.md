---
name: sign-out
description: Sign out of PrimeGraph. Use when the person asks to sign out or log out of PrimeGraph, or to sign in as another PrimeGraph account.
---

# Sign out of PrimeGraph

Signing out removes the token the harness keeps for the MCP server `mcp` of this plugin; the tools of
PrimeGraph then refuse until the person signs in again (the `sign-in` skill). Tell the person
the steps of the harness they are in.

## Claude Code

1. Run `/mcp`.
2. Select the server `plugin:primegraph:mcp` and choose "Clear authentication".

## Grok Build

Open Customize, then the MCP servers of the `primegraph` plugin, and log out on the row of the
`primegraph` server.

## GitHub Copilot CLI

Run `/mcp auth mcp` and sign in as the other account in the browser page that opens; it
replaces the token the CLI keeps.

## OpenAI Codex

Run `codex mcp logout mcp` in a terminal.
