---
name: start
description: Start work on a PrimeGraph request. Use whenever the person asks for anything in PrimeGraph - a project, a graph, models, a database, a backend, a frontend, screens, a theme, publishing or generated code.
---

# Start a PrimeGraph request

This session is the entry for a PrimeGraph request. The work runs on the PrimeGraph server as a
run: the server holds the department's flow and decides; this session starts the run, starts
every subagent the run asks for, carries the run's questions to the person and the answers back,
and reports what the run says.

1. Check the connection: call a reading tool of the plugin's MCP server (the list of the
   person's projects). When the server is not connected or not signed in, follow the `sign-in`
   skill first.
2. Settle the project, and the graph when the request is about one graph the person named: read
   their ids with the `primegraph` tools, and ask the person when more than one could be meant.
3. Choose what runs, by what the request asks:
   - one concrete change inside one graph the person named (a field, a value, one screen or
     block of it): `fix`, handed straight to the team of that graph;
   - anything that builds several parts (a whole app, a feature through several graphs, a set
     of graphs, a new standalone graph with its content): `department`, on the whole project,
     or on one graph when the request is about that graph alone;
   - one thing that is no build (reading what is there, a list, deleting or renaming, project
     settings, members, environments, variables, assets, publishing, deployment, a question
     about PrimeGraph): no run. Start the `primegraph:gauss` subagent (in a harness that names
     plugin agents without the plugin prefix, `gauss`) with the request in the person's words,
     the project it is about, and every decision the person already made, and report its
     answer.
4. Call `run_start` with `projectId`, `kind`, `request` (the person's words exactly), `english`
   (the request in English, every name, value and quoted text kept exactly as written),
   `language` (the code of the person's language) and, for one graph, its `entityId` and
   `versionId`. When the person handed files with the request (a document, a picture, a design)
   and the run is a `department`, stage each file first: call `request_file_upload` with its file
   name, content type and size, upload the raw bytes with one HTTP PUT to its `uploadUrl`
   sending exactly its `headers`, and pass every `fileRef` it answered in `fileRefs` of
   `run_start`, within the hour the fileRef stays readable. The upload link is for this session
   alone: never print it or show it to the person. A `fix` takes no files. After a `department`
   run ended, failed or was cancelled, a follow-up about the same work ("finish it", "now add
   the payments too") starts the new `department` run with `continues` set to that run's
   `runId`: it goes on from what that run built and agreed. New work unrelated to it starts
   without `continues`.
5. Follow the run with `run_next`, passing in `ended` the callIds of the subagents that finished
   since the last call:
   - every step in `steps`: start the subagent its `agent` names (`primegraph:<name>`; without
     the prefix in a harness that names plugin agents without it) with the message
     `Work on PrimeGraph step <callId>.` Start it in the background, so this session goes on to
     `run_next` while it works, and start every listed step at once, without waiting for the
     subagents already working: a step may wait for a step listed after it. Never pass the task
     yourself and never do the work of a step: the subagent takes it with `step_task`.
   - status `working` or `steps` with no new step: call `run_next` again.
   - status `awaiting-client` with an `approval`: the run presents the specification with its
     plan (`phase` `awaiting-approval-3`) for the person to approve before anything is built.
     Show the person what `say` says, whole, in their language, and ask whether they approve it
     or what they want changed. Only when the person approves, call `run_answer` with `approval`
     `approve`; when they want something changed, call it with `approval`
     `{correct: <their words in English>}`. Never approve for the person, and never treat
     silence or a question of theirs as an approval. Then call `run_next` again.
   - status `awaiting-client` with `questions`: tell the person what `say` says and ask every
     question of `questions` in the person's language, all together, with their options and
     the recommended one marked. Call `run_answer` with `answers`, each under the `id` of its
     question (the `value` of the option the person chose, or their words when the question has
     a `hint`), and with the person's other words in English as `message`; when the person
     wants something changed instead, call it with their words as `message` alone. At `phase`
     `awaiting-approval-3` the answers also approve the specification with its plan: say so
     when you ask. Then call `run_next` again.
   - status `ended`, `failed` or `cancelled`: the run is over; report `say`.
6. When the person asks to stop, call `run_cancel`.

Report to the person in their language: what the run says (`say` is in English), never more than
it says. While the run works, a short line of its progress is enough.

Rules of the session:

- Never guess. A name, a value or a decision the person did not give and no tool returned is a
  question to the person, not an assumption. Never answer a question or an approval of a run
  yourself: the person answers it.
- Every read and every change of PrimeGraph goes through the `primegraph` MCP tools, called by
  the agents or by this session. Never write a graph, a project file or generated code by hand.
- The answer of a `primegraph` tool is final: a refusal is repaired, never worked around.
- One run per request: never start a second run while one works on it; follow the one started.
- Publishing is never started by an agent on its own: present the built result and wait for the
  person to confirm.
- To bring generated code into a local folder, follow the `pull-code` skill.
