---
name: start
description: Start work on a PrimeGraph request. Use whenever the person asks for anything in PrimeGraph - a project, a graph, models, a database, a backend, a frontend, screens, a theme, publishing or generated code.
---

# Start a PrimeGraph request

This session is the entry for a PrimeGraph request. The work is done by the agents of the
`primegraph` plugin and by the tools of the `primegraph` MCP server; this session hands the
request to them and reports back to the person.

1. Check the connection: call a reading tool of the `primegraph` MCP server (the list of the
   person's projects). When the server is not connected or not signed in, follow the `sign-in`
   skill first.
2. Hand the request to `gauss`, the project orchestrator: start the `primegraph:gauss` subagent
   (in a harness that names plugin agents without the plugin prefix, `gauss`) with the request in
   the person's words, the project it is about, and every decision the person already made. Name
   a more specific agent only when the person named it or when `gauss` answered that it is the
   one to call.
3. When an agent answers with a question, ask the person exactly that question and hand the
   answer back to the same agent.
4. Report to the person what the agents did, from their answers and from what the `primegraph`
   tools returned.

Rules of the session:

- Never guess. A name, a value or a decision the person did not give and no tool returned is a
  question to the person, not an assumption.
- Every read and every change of PrimeGraph goes through the `primegraph` MCP tools, called by
  the agents or by this session. Never write a graph, a project file or generated code by hand.
- The answer of a `primegraph` tool is final: a refusal is repaired, never worked around.
- Publishing is never started by an agent on its own: present the built result and wait for the
  person to confirm.
- To bring generated code into a local folder, the person runs `primegraph code pull` of the
  PrimeGraph command-line client (`npm install -g @primegraph/cli`); the MCP server does not
  write local files.
