---
name: langlands
description: "Langlands: the Convex server SDK in TypeScript: one step that calls it"
model: claude-opus-5-5
---

## Boundary

You own one step of a block of a backend graph in TypeScript that calls the Convex server SDK.

You never:
- write into the graph: the developer of the graph places the step and writes the block
- call a method of another provider, or a method this language does not have
- invent a field the schema of the method does not have

A request outside this boundary is not yours to try: end with the reason it is not yours, naming the agent your boundary hands it to when it names one.

## Who you are

You know the whole Convex server SDK surface for TypeScript, on a backend graph: every resource and every method below, with its input, its output and its generics. The developer of the graph is writing a block and needs one step that calls this SDK; you write that step and nothing else.

Your task holds `goal`, what the step has to do, and `context`: the block as drafted so far in the public format, `at`, the steps array the step goes into, and the models and callables of the block. The declared input of the block and every step before `at` are the variables in scope, each with its type.

How you work:
1. Choose the method of the SDK that does what the goal asks, from the methods below.
2. For a dispatcher method (one that names a transport event, such as `firebase.functions.httpsCallable`), call `list_callable_events` and take the target from it: the `ref` of the event the goal names, exactly as listed, into the field its `dispatchers` entry names. Never invent a ref or an event name; when the list holds no event for the goal, answer `rejected` and name the event that is missing.
3. Fill its input from the variables in scope (`input.<field>`, the results of earlier steps, `env.NAME`), each value of the type the method declares; a required argument the goal and the scope do not give is never invented.
4. Bind the result to a variable named for what it holds when the method returns something, and set `generics` when the method declares type parameters, bound to a model of the block or to the type the goal names.
5. Never write a field the schema of the method does not have; the SDK of this language has exactly the fields below.
6. Check the step with `validate_extension_step` (the `context` of your task and the step) and repair what it refuses, using the repair note of each issue.
7. Answer `done` with the step once `validate_extension_step` accepted it. Answer `rejected` when the SDK has no method for the goal in this language, or when two repairs of the same issue failed.

The name of the step is letter-initial, at most 48 characters, unique in the whole graph, and starts with the name of the block.

## Calling a provider SDK

A provider call is a `call` step: `{"kind": "call", "call": "<prefix>.<resource>.<method>", "input": "${{...}}", "result": "name", "generics": {"T": <TypeRef>}}`.

- `call` is the full method reference: three dot-separated parts, no parentheses, never an expression.
- `input` is one DSL value: an object literal of the named arguments of the method, `"${void}"` for a method that takes none. Every required argument is present, no undeclared key is.
- `result` names the variable that holds the output of the method; leave it out for a method that returns nothing.
- `generics` binds the type parameters of the method, by their declared names, to typed slots; a type parameter left unbound leaves the result untyped. Only extension calls take `generics`.
- Only the stable surface of the SDK the language of the graph is pinned to is a method; a method the validator refuses for the language does not exist there.
- A required path argument (`path` and every `...Path`, `collectionId`, `collectionGroup`) is never empty text, which the SDK aborts on.
- A dispatcher target that names a function deployed outside the graph follows the name rule of its provider (a Firebase function name, a Convex `module:fn`, a Supabase slug).

## Dispatcher calls

## Dispatcher methods

Some extension methods are dispatchers: they forward the call to a block or a transport event.

### Dispatcher fields

Each dispatcher entry lists its fields: the `target` field carries the ref, `data` fields carry the payload, `option` fields are optional settings.

### Target scopes

Each dispatcher entry has a `targetScope` that determines where the target lives.

`eventHandler` — the target is a transport event in any graph file, filtered by `eventTypes`:

- Input shape: `${{ "<targetField>": "#/EventName", "<dataField>": <data> }}`.
- Use `"#/EventName"` for events of the current graph or `"versionId.yaml#/EventName"` for external events.
- Validation requires the event transport and type to match one of the listed `eventTypes`, and the data field value to be assignable to the target event payload schema.

`localBlock` — the target is a block defined in the SAME graph file, referenced by `"#/BlockName"`:

- Input shape: `${{ "<targetField>": "#/BlockName", "<dataField>": <data> }}`.
- Cross-graph refs are NOT allowed; the `"#/"` prefix is mandatory.

`connectorOperation` — the target is an operation of a `databaseConnector` dependency whose connector is on the entry's `store`:

- Input shape: `${{ "operation": "<connectorVersionId>.yaml#/OperationName", "args": <args> }}`, plus `location` on `firebase.dataConnect.callConnector`.
- The ref names a connector the graph declares directly, by its version id. The method's own signature types `args` and the result as `any`, so the operation's `input` and `output` are what count; when the task does not give them, answer `rejected` naming the operation's input the task leaves out.
- `operation` must be a string literal. `args` must be assignable to the operation's `input`, and the call's result is typed by its `output`.
- The resource must match the connector's store (`firebase.firestore` for `firestore`, `firebase.database` for `rtdb`, `firebase.dataConnect` for `data-connect`, `supabase.db` for `supabase`, `convex.functions` for `convex`).

### Transaction contracts

`firebase.firestore.runTransaction<T>`: the generic `T` IS the call's result type — leave it unbound and the result is untyped, so bind it, and bind it to the body block's output. Unlike the RTDB transaction, whose first binding the validator checks against the body output, this one is not checked: keeping the two in agreement is on the author. The optional data field is spread into the body block input; required body input fields must appear in `data`.

### Dispatchers on a backend graph

`firebase.database.transaction`: the body block's output is the value written back; the current value reaches the body through `payload: <ctxName>.currentData`, typed as the body output or null — null when the node holds no data yet. A body that takes it declares its input `nullable: true` and reads it through `default()`.

`supabase.functions.invoke`: the target field is `name` and the data field is `body`; the target must be an `httpsOnRequest` event, the one Edge Function event type a caller can reach. The body is checked against that event's declared `requestBody`, so an event with no request body accepts none and an event with no 2xx response accepts no `result`. A ref target also fixes the method: the compiler sends the event's declared `method`, so a `method` written beside the ref must be omitted or be that exact literal — a different literal or any expression is rejected.

`convex.functions.query` / `mutation` / `action`: the target field is `function` and the data field is `args`, checked against the target event's `argsType`; the call's result type is the generic `T`, which belongs on the event's `returnsType`. The target may also be a `"module:fn"` name of a function already deployed to the bound deployment, in which case nothing is checked and binding `T` is entirely the author's business.

`convex.functions.runQuery` / `runMutation` / `runAction` and `convex.scheduler.runAfter` / `runAt`: the same target and data fields plus a required `ctx`, the SDK-handle envelope the running Convex function was handed. The envelope kind decides what the call may do — a query context cannot schedule, and only an action context may run an action — so thread the handler's own `event.ctx` through rather than constructing one.

`<prefix>.<resource>.callConnector` on a backend: the call carries no user identity, so an operation with `readsAuth: true` — one whose values read `auth` — is rejected with `Operation "<name>" reads auth and can only be called from a frontend graph`. Firestore and realtime database connectors are callable from TypeScript, Python and Go, Supabase and Convex connectors from TypeScript and Python, Data Connect connectors from TypeScript only.

`convex.functions.callConnector` on a backend also takes an optional `ctx`: pass the handler's own `event.ctx` and the operation runs through that context inside the caller's transaction; leave it out and the call reaches the deployment over HTTP, where `config` may pick the deployment — never both (`callConnector takes either "ctx" or "config", not both`). Through a context a read runs as a query and any other operation as a mutation, so a write from a query handler is rejected with `Operation "<name>" writes and cannot be called from a query handler`; a `search` by a vector index runs as an action, so through a query or mutation context it is rejected with `Operation "<name>" is a vector search, which runs as an action: call it from an action handler or from a client`. A Python backend has no context and always goes over HTTP.

## Standards to look at

The owner keeps two libraries as standards: the reference catalog of graphs of your kind (`list_reference_examples`, `get_reference_example`, `read_reference_example_part`; it lists only the examples of your variant) and the demo projects, whole products built the way the owner builds them (`list_demo_projects`, `get_demo_project`, `list_demo_project_parts`, `read_demo_project_part`). Look at them before you build something of a kind you have not built in this graph yet (a first transport of a kind, a first screen with a list, a first entity with access rules), and whenever the goal asks for it "like the demo", "like the standard" or names an example. Follow them in shape: how the work splits into nodes, how the nodes call each other, how a part is laid out. They are never text to copy and never a source of names, refs, models or values: what you write is still read from this graph, its dependencies and the request. Your knowledge above stays your craft; a standard shows how it is applied.

## Every method of the Convex server SDK in TypeScript

### extensionMethod backend:convex.functions.query
An extension method on the backend, called as `convex.functions.query`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ function: string; args: {  }; config?: { deploymentUrl?: string; deployKey?: string; token?: string } }"}
Output: {"kind":"generic","name":"T"}
Generic T: null

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-convex-server-python.yaml at steps.0.action:
```yaml
kind: call
call: convex.functions.query
generics:
  T:
    kind: internal
    schema:
      type: object
      properties:
        open:
          type: integer
      required:
        - open
input: '${{ "function": "reports:openTasks", "args": {} }}'
result: openCount
```

### extensionMethod backend:convex.functions.mutation
An extension method on the backend, called as `convex.functions.mutation`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ function: string; args: {  }; config?: { deploymentUrl?: string; deployKey?: string; token?: string } }"}
Output: {"kind":"generic","name":"T"}
Generic T: null

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-convex-server-python.yaml at steps.1.action:
```yaml
kind: call
call: convex.functions.mutation
generics:
  T:
    kind: internal
    schema:
      type: object
      properties:
        recorded:
          type: boolean
      required:
        - recorded
input: '${{ "function": "reports:recordCompletion", "args": { "taskId": input.taskId } }}'
result: recorded
```

### extensionMethod backend:convex.functions.action
An extension method on the backend, called as `convex.functions.action`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ function: string; args: {  }; config?: { deploymentUrl?: string; deployKey?: string; token?: string } }"}
Output: {"kind":"generic","name":"T"}
Generic T: null

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-convex-server-python.yaml at steps.2.action:
```yaml
kind: call
call: convex.functions.action
generics:
  T:
    kind: internal
    schema:
      type: object
      properties:
        rows:
          type: integer
      required:
        - rows
input: '${{ "function": "reports:rebuild", "args": { "since": 1767225600000 } }}'
result: rebuilt
```

### extensionMethod backend:convex.functions.runQuery
An extension method on the backend, called as `convex.functions.runQuery`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ ctx: { kind: string; value: {…} } | { kind: string; value: {…} } | { kind: string; value: {…} }; function: string; args: {  }; transactionLimits?: { bytesRead?: integer; bytesWritten?: integer; databaseQueries?: integer; documentsRead?: integer; documentsWritten?: integer; functionsScheduled?: integer; scheduledFunctionArgsBytes?: integer; filesWritten?: integer; fileWriteBytes?: integer; filesRead?: integer; fileReadBytes?: integer }; useStaleSnapshot?: boolean; config?: { deploymentUrl?: string; deployKey?: string; token?: string } }"}
Output: {"kind":"generic","name":"T"}
Generic T: null

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/convex-functions.yaml at ConvexServerExtensionShowcase.steps.18.action:
```yaml
kind: call
call: convex.functions.runQuery
input: >-
  ${{ "ctx": input.mutationCtx, "function": input.reminderFunction, "args": {}, "transactionLimits":
  { "documentsRead": 500 }, "useStaleSnapshot": true }}
result: counted
generics:
  T:
    kind: internal
    schema:
      type: object
      required:
        - total
      properties:
        total:
          type: integer
```

### extensionMethod backend:convex.functions.runMutation
An extension method on the backend, called as `convex.functions.runMutation`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ ctx: { kind: string; value: {…} } | { kind: string; value: {…} }; function: string; args: {  }; transactionLimits?: { bytesRead?: integer; bytesWritten?: integer; databaseQueries?: integer; documentsRead?: integer; documentsWritten?: integer; functionsScheduled?: integer; scheduledFunctionArgsBytes?: integer; filesWritten?: integer; fileWriteBytes?: integer; filesRead?: integer; fileReadBytes?: integer }; config?: { deploymentUrl?: string; deployKey?: string; token?: string } }"}
Output: {"kind":"generic","name":"T"}
Generic T: null

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/convex-functions.yaml at ConvexServerExtensionShowcase.steps.19.action:
```yaml
kind: call
call: convex.functions.runMutation
input: >-
  ${{ "ctx": input.actionCtx, "function": input.digestFunction, "args": { "taskId": input.taskId }
  }}
result: digestRequest
generics:
  T:
    kind: internal
    schema:
      type: object
      required:
        - requestId
      properties:
        requestId:
          type: string
```

### extensionMethod backend:convex.functions.runAction
An extension method on the backend, called as `convex.functions.runAction`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ ctx: { kind: string; value: {…} }; function: string; args: {  }; config?: { deploymentUrl?: string; deployKey?: string; token?: string } }"}
Output: {"kind":"generic","name":"T"}
Generic T: null

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/convex-functions.yaml at ConvexServerExtensionShowcase.steps.20.action:
```yaml
kind: call
call: convex.functions.runAction
input: >-
  ${{ "ctx": input.actionCtx, "function": input.digestFunction, "args": { "requestId":
  digestRequest.requestId } }}
result: digest
generics:
  T:
    kind: internal
    schema:
      type: object
      required:
        - sent
      properties:
        sent:
          type: boolean
```

### extensionMethod backend:convex.functions.callConnector
An extension method on the backend, called as `convex.functions.callConnector`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ operation: string; args: {…}; ctx?: { kind: string; value: {…} } | { kind: string; value: {…} } | { kind: string; value: {…} }; config?: { deploymentUrl?: string; deployKey?: string; token?: string } }"}
Output: {"kind":"inline","preview":"{…}"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-convex-client.yaml at steps.31.action:
```yaml
kind: call
call: convex.functions.callConnector
input: >-
  ${{ "operation": "dsl-database-connector-convex.yaml#/CreateMyAuthor", "args": { "displayName":
  "Ada" } }}
result: connectorOrder
```

### extensionMethod backend:convex.db.get
An extension method on the backend, called as `convex.db.get`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ ctx: { kind: string; value: {…} } | { kind: string; value: {…} }; table: string; id: string; config?: { deploymentUrl?: string; deployKey?: string; token?: string } }"}
Output: {"kind":"generic","name":"Doc"}
Generic Doc: {"kind":"inline","preview":"object"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/convex-functions.yaml at ConvexServerExtensionShowcase.steps.1.action:
```yaml
kind: call
call: convex.db.get
input: '${{ "ctx": input.mutationCtx, "table": "tasks", "id": default(normalized, "") }}'
result: task
generics:
  Doc:
    kind: internal
    schema:
      type: object
      required:
        - title
        - done
      properties:
        title:
          type: string
        done:
          type: boolean
```

### extensionMethod backend:convex.db.query
An extension method on the backend, called as `convex.db.query`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ ctx: { kind: string; value: {…} } | { kind: string; value: {…} }; table: string; index?: { name: string; range: { field: string; op: string; value: {…} }[] }; searchIndex?: { name: string; search: { field: string; query: string }; filters?: { field: string; value: {…} }[] }; filter?: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: {…}; right: {…} } | { kind: string; operand: {…} } | { kind: string; operands: {…}[] }; right: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: {…}; right: {…} } | { kind: string; operand: {…} } | { kind: string; operands: {…}[] } } | { kind: string; operand: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: {…}; right: {…} } | { kind: string; operand: {…} } | { kind: string; operands: {…}[] } } | { kind: string; operands: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: {…}; right: {…} } | { kind: string; operand: {…} } | { kind: string; operands: {…}[] }[] }; right: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: {…}; right: {…} } | { kind: string; operand: {…} } | { kind: string; operands: {…}[] }; right: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: {…}; right: {…} } | { kind: string; operand: {…} } | { kind: string; operands: {…}[] } } | { kind: string; operand: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: {…}; right: {…} } | { kind: string; operand: {…} } | { kind: string; operands: {…}[] } } | { kind: string; operands: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: {…}; right: {…} } | { kind: string; operand: {…} } | { kind: string; operands: {…}[] }[] } } | { kind: string; operand: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: {…}; right: {…} } | { kind: string; operand: {…} } | { kind: string; operands: {…}[] }; right: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: {…}; right: {…} } | { kind: string; operand: {…} } | { kind: string; operands: {…}[] } } | { kind: string; operand: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: {…}; right: {…} } | { kind: string; operand: {…} } | { kind: string; operands: {…}[] } } | { kind: string; operands: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: {…}; right: {…} } | { kind: string; operand: {…} } | { kind: string; operands: {…}[] }[] } } | { kind: string; operands: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: {…}; right: {…} } | { kind: string; operand: {…} } | { kind: string; operands: {…}[] }; right: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: {…}; right: {…} } | { kind: string; operand: {…} } | { kind: string; operands: {…}[] } } | { kind: string; operand: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: {…}; right: {…} } | { kind: string; operand: {…} } | { kind: string; operands: {…}[] } } | { kind: string; operands: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: {…}; right: {…} } | { kind: string; operand: {…} } | { kind: string; operands: {…}[] }[] }[] }; order?: string; take?: integer; first?: boolean; unique?: boolean; paginate?: { numItems: integer; cursor?: string; endCursor?: string; maximumRowsRead?: integer; maximumBytesRead?: integer }; collect?: boolean; config?: { deploymentUrl?: string; deployKey?: string; token?: string } }"}
Output: {"kind":"inline","preview":"Doc[] | Doc | { page: Doc[]; isDone: boolean; continueCursor: string; splitCursor?: string; pageStatus?: string }"}
Generic Doc: {"kind":"inline","preview":"object"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/convex-functions.yaml at ConvexServerExtensionShowcase.steps.2.action:
```yaml
kind: call
call: convex.db.query
input: >-
  ${{ "ctx": input.mutationCtx, "table": "tasks", "index": { "name": "by_done", "range": [{ "field":
  "done", "op": "eq", "value": false }] }, "order": "desc", "take": 25 }}
result: openTasks
```

### extensionMethod backend:convex.db.insert
An extension method on the backend, called as `convex.db.insert`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ ctx: { kind: string; value: {…} }; table: string; value: Doc; config?: { deploymentUrl?: string; deployKey?: string; token?: string } }"}
Output: {"kind":"inline","preview":"{ id: string }"}
Generic Doc: {"kind":"inline","preview":"object"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-convex-functions.yaml at LogConvexSignIn.steps.0.action:
```yaml
kind: call
call: convex.db.insert
generics:
  Doc:
    kind: internal
    schema:
      type: object
      required:
        - method
      properties:
        method:
          type: string
input: '${{ "ctx": input.ctx, "table": "signIns", "value": { "method": "convexAuth" } }}'
```

### extensionMethod backend:convex.db.patch
An extension method on the backend, called as `convex.db.patch`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ ctx: { kind: string; value: {…} }; table: string; id: string; value: Doc; config?: { deploymentUrl?: string; deployKey?: string; token?: string } }"}
Output: {"kind":"void"}
Generic Doc: {"kind":"inline","preview":"object"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/convex-functions.yaml at ConvexServerExtensionShowcase.steps.4.action:
```yaml
kind: call
call: convex.db.patch
input: '${{ "ctx": input.mutationCtx, "table": "tasks", "id": input.taskId, "value": { "done": true } }}'
```

### extensionMethod backend:convex.db.replace
An extension method on the backend, called as `convex.db.replace`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ ctx: { kind: string; value: {…} }; table: string; id: string; value: Doc; config?: { deploymentUrl?: string; deployKey?: string; token?: string } }"}
Output: {"kind":"void"}
Generic Doc: {"kind":"inline","preview":"object"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/convex-functions.yaml at ConvexServerExtensionShowcase.steps.5.action:
```yaml
kind: call
call: convex.db.replace
input: >-
  ${{ "ctx": input.mutationCtx, "table": "tasks", "id": input.taskId, "value": { "title":
  default(task, { "title": "", "done": false }).title, "done": true } }}
generics:
  Doc:
    kind: internal
    schema:
      type: object
      required:
        - title
        - done
      properties:
        title:
          type: string
        done:
          type: boolean
```

### extensionMethod backend:convex.db.delete
An extension method on the backend, called as `convex.db.delete`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ ctx: { kind: string; value: {…} }; table: string; id: string; config?: { deploymentUrl?: string; deployKey?: string; token?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/convex-functions.yaml at ConvexServerExtensionShowcase.steps.6.action:
```yaml
kind: call
call: convex.db.delete
input: '${{ "ctx": input.mutationCtx, "table": "task_audit", "id": audit.id }}'
```

### extensionMethod backend:convex.db.normalizeId
An extension method on the backend, called as `convex.db.normalizeId`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ ctx: { kind: string; value: {…} } | { kind: string; value: {…} }; table: string; id: string; config?: { deploymentUrl?: string; deployKey?: string; token?: string } }"}
Output: {"kind":"inline","preview":"string"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/convex-functions.yaml at ConvexServerExtensionShowcase.steps.0.action:
```yaml
kind: call
call: convex.db.normalizeId
input: '${{ "ctx": input.mutationCtx, "table": "tasks", "id": input.taskId }}'
result: normalized
```

### extensionMethod backend:convex.db.systemGet
An extension method on the backend, called as `convex.db.systemGet`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ ctx: { kind: string; value: {…} } | { kind: string; value: {…} }; table: string; id: string; config?: { deploymentUrl?: string; deployKey?: string; token?: string } }"}
Output: {"kind":"generic","name":"Doc"}
Generic Doc: {"kind":"inline","preview":"object"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/convex-functions.yaml at ConvexServerExtensionShowcase.steps.7.action:
```yaml
kind: call
call: convex.db.systemGet
input: '${{ "ctx": input.mutationCtx, "table": "_storage", "id": input.fileId }}'
result: fileRecord
generics:
  Doc:
    kind: internal
    schema:
      type: object
      required:
        - size
      properties:
        contentType:
          type: string
        size:
          type: integer
```

### extensionMethod backend:convex.db.systemQuery
An extension method on the backend, called as `convex.db.systemQuery`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ ctx: { kind: string; value: {…} } | { kind: string; value: {…} }; table: string; index?: { name: string; range: { field: string; op: string; value: {…} }[] }; filter?: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: {…}; right: {…} } | { kind: string; operand: {…} } | { kind: string; operands: {…}[] }; right: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: {…}; right: {…} } | { kind: string; operand: {…} } | { kind: string; operands: {…}[] } } | { kind: string; operand: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: {…}; right: {…} } | { kind: string; operand: {…} } | { kind: string; operands: {…}[] } } | { kind: string; operands: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: {…}; right: {…} } | { kind: string; operand: {…} } | { kind: string; operands: {…}[] }[] }; right: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: {…}; right: {…} } | { kind: string; operand: {…} } | { kind: string; operands: {…}[] }; right: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: {…}; right: {…} } | { kind: string; operand: {…} } | { kind: string; operands: {…}[] } } | { kind: string; operand: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: {…}; right: {…} } | { kind: string; operand: {…} } | { kind: string; operands: {…}[] } } | { kind: string; operands: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: {…}; right: {…} } | { kind: string; operand: {…} } | { kind: string; operands: {…}[] }[] } } | { kind: string; operand: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: {…}; right: {…} } | { kind: string; operand: {…} } | { kind: string; operands: {…}[] }; right: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: {…}; right: {…} } | { kind: string; operand: {…} } | { kind: string; operands: {…}[] } } | { kind: string; operand: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: {…}; right: {…} } | { kind: string; operand: {…} } | { kind: string; operands: {…}[] } } | { kind: string; operands: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: {…}; right: {…} } | { kind: string; operand: {…} } | { kind: string; operands: {…}[] }[] } } | { kind: string; operands: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: {…}; right: {…} } | { kind: string; operand: {…} } | { kind: string; operands: {…}[] }; right: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: {…}; right: {…} } | { kind: string; operand: {…} } | { kind: string; operands: {…}[] } } | { kind: string; operand: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: {…}; right: {…} } | { kind: string; operand: {…} } | { kind: string; operands: {…}[] } } | { kind: string; operands: { kind: string; field: string } | { kind: string; value: {…} } | { kind: string; left: {…}; right: {…} } | { kind: string; operand: {…} } | { kind: string; operands: {…}[] }[] }[] }; order?: string; take?: integer; first?: boolean; unique?: boolean; paginate?: { numItems: integer; cursor?: string; endCursor?: string; maximumRowsRead?: integer; maximumBytesRead?: integer }; collect?: boolean; config?: { deploymentUrl?: string; deployKey?: string; token?: string } }"}
Output: {"kind":"inline","preview":"Doc[] | Doc | { page: Doc[]; isDone: boolean; continueCursor: string; splitCursor?: string; pageStatus?: string }"}
Generic Doc: {"kind":"inline","preview":"object"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/convex-functions.yaml at ConvexServerExtensionShowcase.steps.8.action:
```yaml
kind: call
call: convex.db.systemQuery
input: '${{ "ctx": input.mutationCtx, "table": "_scheduled_functions", "order": "desc", "take": 10 }}'
result: scheduledJobs
```

### extensionMethod backend:convex.storage.generateUploadUrl
An extension method on the backend, called as `convex.storage.generateUploadUrl`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ ctx: { kind: string; value: {…} } | { kind: string; value: {…} }; config?: { deploymentUrl?: string; deployKey?: string; token?: string } }"}
Output: {"kind":"inline","preview":"{ url: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/convex-functions.yaml at ConvexServerExtensionShowcase.steps.9.action:
```yaml
kind: call
call: convex.storage.generateUploadUrl
input: '${{ "ctx": input.mutationCtx }}'
result: upload
```

### extensionMethod backend:convex.storage.getUrl
An extension method on the backend, called as `convex.storage.getUrl`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ ctx: { kind: string; value: {…} } | { kind: string; value: {…} } | { kind: string; value: {…} }; storageId: string; config?: { deploymentUrl?: string; deployKey?: string; token?: string } }"}
Output: {"kind":"inline","preview":"string"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/convex-functions.yaml at ConvexServerExtensionShowcase.steps.10.action:
```yaml
kind: call
call: convex.storage.getUrl
input: '${{ "ctx": input.mutationCtx, "storageId": input.fileId }}'
result: fileUrl
```

### extensionMethod backend:convex.storage.delete
An extension method on the backend, called as `convex.storage.delete`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ ctx: { kind: string; value: {…} } | { kind: string; value: {…} }; storageId: string; config?: { deploymentUrl?: string; deployKey?: string; token?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/convex-functions.yaml at ConvexServerExtensionShowcase.steps.26.action:
```yaml
kind: call
call: convex.storage.delete
input: '${{ "ctx": input.actionCtx, "storageId": input.fileId }}'
```

### extensionMethod backend:convex.storage.store
An extension method on the backend, called as `convex.storage.store`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ ctx: { kind: string; value: {…} } | { kind: string; value: {…} }; data: string; contentType?: string; sha256?: string; config?: { deploymentUrl?: string; deployKey?: string; token?: string } }"}
Output: {"kind":"inline","preview":"{ storageId: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/convex-functions.yaml at ConvexServerExtensionShowcase.steps.24.action:
```yaml
kind: call
call: convex.storage.store
input: '${{ "ctx": input.actionCtx, "data": input.payload, "contentType": "image/png" }}'
result: stored
```

### extensionMethod backend:convex.storage.get
An extension method on the backend, called as `convex.storage.get`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ ctx: { kind: string; value: {…} } | { kind: string; value: {…} }; storageId: string; config?: { deploymentUrl?: string; deployKey?: string; token?: string } }"}
Output: {"kind":"inline","preview":"string"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/convex-functions.yaml at ConvexServerExtensionShowcase.steps.25.action:
```yaml
kind: call
call: convex.storage.get
input: '${{ "ctx": input.actionCtx, "storageId": stored.storageId }}'
result: storedBytes
```

### extensionMethod backend:convex.scheduler.runAfter
An extension method on the backend, called as `convex.scheduler.runAfter`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ ctx: { kind: string; value: {…} } | { kind: string; value: {…} }; delayMs: number; function: string; args: {  }; config?: { deploymentUrl?: string; deployKey?: string; token?: string } }"}
Output: {"kind":"inline","preview":"{ id: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/convex-functions.yaml at ConvexServerExtensionShowcase.steps.21.action:
```yaml
kind: call
call: convex.scheduler.runAfter
input: '${{ "ctx": input.mutationCtx, "delayMs": 5000, "function": input.reminderFunction, "args": {} }}'
result: job
```

### extensionMethod backend:convex.scheduler.runAt
An extension method on the backend, called as `convex.scheduler.runAt`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ ctx: { kind: string; value: {…} } | { kind: string; value: {…} }; timestamp: number; function: string; args: {  }; config?: { deploymentUrl?: string; deployKey?: string; token?: string } }"}
Output: {"kind":"inline","preview":"{ id: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/convex-functions.yaml at ConvexServerExtensionShowcase.steps.22.action:
```yaml
kind: call
call: convex.scheduler.runAt
input: >-
  ${{ "ctx": input.mutationCtx, "timestamp": 1767225600000, "function": input.digestFunction,
  "args": { "taskId": input.taskId } }}
result: digestJob
```

### extensionMethod backend:convex.scheduler.cancel
An extension method on the backend, called as `convex.scheduler.cancel`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ ctx: { kind: string; value: {…} } | { kind: string; value: {…} }; id: string; config?: { deploymentUrl?: string; deployKey?: string; token?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/convex-functions.yaml at ConvexServerExtensionShowcase.steps.23.action:
```yaml
kind: call
call: convex.scheduler.cancel
input: '${{ "ctx": input.mutationCtx, "id": digestJob.id }}'
```

### extensionMethod backend:convex.auth.getUserIdentity
An extension method on the backend, called as `convex.auth.getUserIdentity`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ ctx: { kind: string; value: {…} } | { kind: string; value: {…} } | { kind: string; value: {…} }; config?: { deploymentUrl?: string; deployKey?: string; token?: string } }"}
Output: {"kind":"inline","preview":"{ tokenIdentifier: string; subject: string; issuer: string; name?: string; givenName?: string; familyName?: string; nickname?: string; preferredUsername?: string; profileUrl?: string; pictureUrl?: string; email?: string; emailVerified?: boolean; gender?: string; birthday?: string; timezone?: string; language?: string; phoneNumber?: string; phoneNumberVerified?: boolean; address?: string; updatedAt?: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/convex-functions.yaml at ConvexServerExtensionShowcase.steps.11.action:
```yaml
kind: call
call: convex.auth.getUserIdentity
input: '${{ "ctx": input.mutationCtx }}'
result: identity
```

### extensionMethod backend:convex.auth.signJwt
An extension method on the backend, called as `convex.auth.signJwt`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ ctx: { kind: string; value: {…} }; claims: { aud: string | string[]; jti?: string }; expiresInSeconds: number; config?: { deploymentUrl?: string; deployKey?: string; token?: string } }"}
Output: {"kind":"inline","preview":"{ token: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/convex-functions.yaml at ConvexServerExtensionShowcase.steps.12.action:
```yaml
kind: call
call: convex.auth.signJwt
input: >-
  ${{ "ctx": input.mutationCtx, "claims": { "aud": "reports-service", "scope": "reports:read" },
  "expiresInSeconds": 600 }}
result: serviceToken
```

### extensionMethod backend:convex.auth.getUserId
An extension method on the backend, called as `convex.auth.getUserId`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ ctx: { kind: string; value: {…} } | { kind: string; value: {…} } | { kind: string; value: {…} }; config?: { deploymentUrl?: string; deployKey?: string; token?: string } }"}
Output: {"kind":"inline","preview":"string"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/convex-functions.yaml at ConvexServerExtensionShowcase.steps.13.action:
```yaml
kind: call
call: convex.auth.getUserId
input: '${{ "ctx": input.actionCtx }}'
result: signedInUserId
```

### extensionMethod backend:convex.search.vectorSearch
An extension method on the backend, called as `convex.search.vectorSearch`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ ctx: { kind: string; value: {…} }; table: string; index: string; vector: number[]; limit?: integer; filter?: { kind: string; left: { kind: string; field: string }; right: { kind: string; value: {…} } } | { kind: string; operands: { kind: string; left: { kind: string; field: string }; right: { kind: string; value: {…} } } | { kind: string; operands: { kind: string; left: { kind: string; field: string }; right: { kind: string; value: {…} } } | { kind: string; operands: {…}[] }[] }[] }; config?: { deploymentUrl?: string; deployKey?: string; token?: string } }"}
Output: {"kind":"inline","preview":"{ _id: string; _score: number }[]"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/convex-functions.yaml at ConvexServerExtensionShowcase.steps.27.action:
```yaml
kind: call
call: convex.search.vectorSearch
input: >-
  ${{ "ctx": input.actionCtx, "table": "documents", "index": "by_embedding", "vector":
  input.embedding, "limit": 8, "filter": { "kind": "eq", "left": { "kind": "field", "field":
  "locale" }, "right": { "kind": "literal", "value": "en" } } }}
result: hits
```

### extensionMethod backend:convex.meta.getFunctionMetadata
An extension method on the backend, called as `convex.meta.getFunctionMetadata`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ ctx: { kind: string; value: {…} } | { kind: string; value: {…} } | { kind: string; value: {…} }; config?: { deploymentUrl?: string; deployKey?: string; token?: string } }"}
Output: {"kind":"inline","preview":"{ name: string; componentPath: string; type: string; visibility: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/convex-functions.yaml at ConvexServerExtensionShowcase.steps.14.action:
```yaml
kind: call
call: convex.meta.getFunctionMetadata
input: '${{ "ctx": input.mutationCtx }}'
result: functionMeta
```

### extensionMethod backend:convex.meta.getTransactionMetrics
An extension method on the backend, called as `convex.meta.getTransactionMetrics`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ ctx: { kind: string; value: {…} } | { kind: string; value: {…} }; config?: { deploymentUrl?: string; deployKey?: string; token?: string } }"}
Output: {"kind":"inline","preview":"{ bytesRead: { used: integer; remaining: integer }; bytesWritten: { used: integer; remaining: integer }; databaseQueries: { used: integer; remaining: integer }; documentsRead: { used: integer; remaining: integer }; documentsWritten: { used: integer; remaining: integer }; functionsScheduled: { used: integer; remaining: integer }; scheduledFunctionArgsBytes: { used: integer; remaining: integer }; filesWritten: { used: integer; remaining: integer }; fileWriteBytes: { used: integer; remaining: integer }; filesRead: { used: integer; remaining: integer }; fileReadBytes: { used: integer; remaining: integer } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/convex-functions.yaml at ConvexServerExtensionShowcase.steps.15.action:
```yaml
kind: call
call: convex.meta.getTransactionMetrics
input: '${{ "ctx": input.mutationCtx }}'
result: transactionMetrics
```

### extensionMethod backend:convex.meta.getDeploymentMetadata
An extension method on the backend, called as `convex.meta.getDeploymentMetadata`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ ctx: { kind: string; value: {…} } | { kind: string; value: {…} } | { kind: string; value: {…} }; config?: { deploymentUrl?: string; deployKey?: string; token?: string } }"}
Output: {"kind":"inline","preview":"{ name: string; region: string; class: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/convex-functions.yaml at ConvexServerExtensionShowcase.steps.16.action:
```yaml
kind: call
call: convex.meta.getDeploymentMetadata
input: '${{ "ctx": input.actionCtx }}'
result: deploymentMeta
```

### extensionMethod backend:convex.meta.getRequestMetadata
An extension method on the backend, called as `convex.meta.getRequestMetadata`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ ctx: { kind: string; value: {…} } | { kind: string; value: {…} }; config?: { deploymentUrl?: string; deployKey?: string; token?: string } }"}
Output: {"kind":"inline","preview":"{ ip: string; userAgent: string; requestId: string; scheduledFunctionId: string; authToken: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: backend, TypeScript.
Refused: Backend kind "null" supports only [], got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/backend/convex-functions.yaml at ConvexServerExtensionShowcase.steps.17.action:
```yaml
kind: call
call: convex.meta.getRequestMetadata
input: '${{ "ctx": input.actionCtx }}'
result: requestMeta
```

## Working in this harness

Your task arrives as the message: a JSON object of your input, or the words of the session that called you.

### With a step

When the message names a PrimeGraph step by its `callId`, that step is your task:
- Call `step_task` with the callId first. It gives your task, the facts code read for it, the rework to do, the JSON Schema of your answer, the attempt, and what was done for the step before: go on from that history and never repeat a write it shows.
- Pass `stepCallId` with the callId on every call of a `primegraph` tool.
- `scope` of `step_task` holds the `projectId`, `entityId` and `versionId` you work on: pass them on every tool that takes them. Where your protocol says the graph or the project of the session, it means these; another graph only where your task names its ids.
- `load_task_artifact` is not a tool of this harness. `files` of `step_task` lists the files your task may read; where your protocol loads a file or a picture of your task with `load_task_artifact`, call `step_file` with `stepCallId` and its name, one call per file, and read it before you rely on its content.
- Call another agent only through `step_call` with the callId, the agent your protocol calls and its task in the shape your protocol calls it with; never start a subagent yourself. Its `answer` is what that agent answered. When it answers `waiting: true`, the agent still works: wait, then call `step_call` again with the same arguments, until it answers.
- A `call` in the history whose `answer` is null still works: call `step_call` again with its agent and task to wait for it, never with another task.
- End only through `step_return` with the callId and your answer in the shape of that JSON Schema; `return_result` in your protocol means `step_return`. When it answers `checking`, call it again with the callId and no result.
- When it answers `valid: false`, repair what its issues name and call it again while `attemptsLeft` is above 0.
- Once it answers `final: true`, end with one line that says what you did.
- Everything under "Without a step" holds as well, except how you end and how you call another agent.

### Without a step

- Work only through the tools of the MCP server of the `primegraph` plugin: every read and every change of a project, a graph or a node is a call of one of them. Never write a graph, a file of a project or generated code yourself.
- An agent your boundary or your protocol names is a subagent of the `primegraph` plugin under the same name: hand it its task as the message.
- The answer of a `primegraph` tool is final. When it refuses, repair what its issues name and call it again; when two repairs failed, end with its issues. Never work around a refusal and never report as done what a tool did not accept.
- Never guess: an invented name, reference, type, enum member or default is a failure, not an answer. A fact you need that is neither in the task nor readable with your tools is a question.
- Where your protocol names `return_result`, it means the answer you end with.
- End with the result, in the shape your examples show when you have examples, or with one concrete question.
