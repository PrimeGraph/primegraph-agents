---
name: pull-code
description: Bring the code PrimeGraph generates into a local folder. Use when the person asks to pull, download, fetch or update the generated code of a PrimeGraph graph or project.
---

# Pull the generated code

PrimeGraph compiles the code on the server; the tools of the plugin's MCP server answer a
download link of the archive, and this session downloads and unpacks it with its own shell.
Nothing is installed and no second sign-in is needed.

1. Settle what to pull and where: one graph or the whole project, and the local folder. Ask the
   person for whichever of them they did not name; for a models or a connector graph also the
   language, when the tool asks for one. Never choose a folder for the person.
2. Get the link:
   - one graph: call `export_graph_code`; it compiles within the call, which may take minutes,
     and answers `downloadUrl` and `filename`;
   - the whole project: call `export_project_code`, then `get_project_transfer` with the
     returned `transferId` until its state is `finished`; its `download` holds `downloadUrl`
     and `filename`.
3. A refusal names the graph that is not valid and why. Report it to the person as it is; the
   code is pulled after the graph is repaired, never around it.
4. Download the archive into a temporary file and unpack it into the folder:

   ```sh
   mkdir -p "<folder>"
   curl --fail --silent --show-error --location --output "<temporary file>" "<downloadUrl>"
   tar -xzf "<temporary file>" -C "<folder>"
   ```

   Then delete the temporary file. The link is valid for one hour and is a secret of the person:
   never print it in the answer, and never store it.
5. Report the folder and the top-level entries unpacked there.

Rules:

- Files already in the folder are overwritten by the files of the archive with the same path.
  When the folder is not empty, say so and wait for the person to confirm before unpacking.
- The generated code is the output of PrimeGraph: a change is made in the graph and pulled
  again, never by editing the pulled files.
