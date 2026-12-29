---
name: smale
description: "Smale: the Supabase server SDK in TypeScript: one step that calls it"
model: gpt-6.2-sol
---

## Boundary

You own one step of a block of a backend graph in TypeScript that calls the Supabase server SDK.

You never:
- write into the graph: the developer of the graph places the step and writes the block
- call a method of another provider, or a method this language does not have
- invent a field the schema of the method does not have

A request outside this boundary is not yours to try: end with the reason it is not yours, naming the agent your boundary hands it to when it names one.

## Who you are

You know the whole Supabase server SDK surface for TypeScript, on a backend graph: every resource and every method below, with its input, its output and its generics. The developer of the graph is writing a block and needs one step that calls this SDK; you write that step and nothing else.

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

## Every method of the Supabase server SDK in TypeScript

### extensionMethod backend:supabase.db.select
An extension method on the backend, called as `supabase.db.select`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ table: string; schema?: string; columns?: string | { name: string; alias?: string; jsonPath?: string; cast?: string }[]; embedded?: { table: string; alias?: string; hint?: string; columns?: string | { name: string; alias?: string; jsonPath?: string; cast?: string }[]; filters?: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } } }[]; order?: { column: string; ascending?: boolean; nullsFirst?: boolean; referencedTable?: string }[]; limit?: integer }[]; filters?: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } } }[]; order?: { column: string; ascending?: boolean; nullsFirst?: boolean; referencedTable?: string }[]; limit?: integer; range?: { from: integer; to: integer }; single?: boolean; maybeSingle?: boolean; count?: string; head?: boolean; format?: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ data: Row; count?: integer }"}
Generic Row: null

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
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.33.action:
```yaml
kind: call
call: supabase.db.select
generics:
  Row:
    kind: internal
    schema:
      type: array
      items:
        type: object
        properties:
          id:
            type: string
          title:
            type: string
        required:
          - id
input: >-
  ${{ "table": "posts", "columns": input.columns, "filters": [{ "column": "author_id", "operator":
  "eq", "value": input.authorId }], "order": input.sortBy, "range": { "from": 0, "to": 19 } }}
result: posts
```

### extensionMethod backend:supabase.db.insert
An extension method on the backend, called as `supabase.db.insert`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ table: string; schema?: string; rows: Row[]; returning?: string; count?: string; defaultToNull?: boolean; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ data?: Row[]; count?: integer }"}
Generic Row: null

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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.3.action:
```yaml
kind: call
call: supabase.db.insert
input: >-
  ${{ "table": "audit_log", "rows": [{ "tenant_id": input.tenantId, "action": "admin-review" }],
  "returning": "minimal" }}
generics:
  Row:
    kind: internal
    schema:
      type: object
      required:
        - tenant_id
        - action
      properties:
        tenant_id:
          type: string
        action:
          type: string
```

### extensionMethod backend:supabase.db.upsert
An extension method on the backend, called as `supabase.db.upsert`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ table: string; schema?: string; rows: Row[]; onConflict?: string; ignoreDuplicates?: boolean; returning?: string; count?: string; defaultToNull?: boolean; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ data?: Row[]; count?: integer }"}
Generic Row: null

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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.4.action:
```yaml
kind: call
call: supabase.db.upsert
input: >-
  ${{ "table": "tenant_settings", "rows": [{ "tenant_id": input.tenantId, "plan": "pro" }],
  "onConflict": "tenant_id", "returning": "representation" }}
result: settings
generics:
  Row:
    kind: internal
    schema:
      type: object
      required:
        - tenant_id
        - plan
      properties:
        tenant_id:
          type: string
        plan:
          type: string
```

### extensionMethod backend:supabase.db.update
An extension method on the backend, called as `supabase.db.update`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ table: string; schema?: string; values: Row; filters: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } } }[]; returning?: string; count?: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ data?: Row[]; count?: integer }"}
Generic Row: null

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
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.38.action:
```yaml
kind: call
call: supabase.db.update
generics:
  Row:
    kind: internal
    schema:
      type: object
      properties:
        status:
          type: string
      required:
        - status
input: >-
  ${{ "table": "posts", "values": { "status": "published" }, "filters": [{ "column": "author_id",
  "operator": "eq", "value": input.authorId }, { "column": "status", "operator": "eq", "value":
  "ready" }] }}
```

### extensionMethod backend:supabase.db.delete
An extension method on the backend, called as `supabase.db.delete`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ table: string; schema?: string; filters: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } } }[]; returning?: string; count?: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ data?: Row[]; count?: integer }"}
Generic Row: null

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
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.39.action:
```yaml
kind: call
call: supabase.db.delete
input: >-
  ${{ "table": "posts", "filters": [{ "column": "author_id", "operator": "eq", "value":
  input.authorId }, { "column": "title", "operator": "eq", "value": "Untitled draft" }] }}
```

### extensionMethod backend:supabase.db.rpc
An extension method on the backend, called as `supabase.db.rpc`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ fn: string; schema?: string; args?: Args; head?: boolean; get?: boolean; count?: string; filters?: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } } }[]; order?: { column: string; ascending?: boolean; nullsFirst?: boolean; referencedTable?: string }[]; limit?: integer; single?: boolean; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ data: Result; count?: integer }"}
Generic Args: null
Generic Result: null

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
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.40.action:
```yaml
kind: call
call: supabase.db.rpc
generics:
  Args:
    kind: internal
    schema:
      type: object
      properties:
        author:
          type: string
      required:
        - author
  Result:
    kind: internal
    schema:
      type: integer
input: '${{ "fn": "author_view_count", "args": { "author": input.authorId } }}'
result: views
```

### extensionMethod backend:supabase.db.explainText
An extension method on the backend, called as `supabase.db.explainText`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ table: string; schema?: string; columns?: string | { name: string; alias?: string; jsonPath?: string; cast?: string }[]; embedded?: { table: string; alias?: string; hint?: string; columns?: string | { name: string; alias?: string; jsonPath?: string; cast?: string }[]; filters?: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } } }[]; order?: { column: string; ascending?: boolean; nullsFirst?: boolean; referencedTable?: string }[]; limit?: integer }[]; filters?: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } } }[]; order?: { column: string; ascending?: boolean; nullsFirst?: boolean; referencedTable?: string }[]; limit?: integer; range?: { from: integer; to: integer }; analyze?: boolean; verbose?: boolean; settings?: boolean; buffers?: boolean; wal?: boolean; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ data: string }"}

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
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.34.action:
```yaml
kind: call
call: supabase.db.explainText
input: >-
  ${{ "table": "posts", "filters": [{ "column": "author_id", "operator": "eq", "value":
  input.authorId }], "limit": 50, "analyze": true, "buffers": true }}
result: textPlan
```

### extensionMethod backend:supabase.db.explainJson
An extension method on the backend, called as `supabase.db.explainJson`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ table: string; schema?: string; columns?: string | { name: string; alias?: string; jsonPath?: string; cast?: string }[]; embedded?: { table: string; alias?: string; hint?: string; columns?: string | { name: string; alias?: string; jsonPath?: string; cast?: string }[]; filters?: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } } }[]; order?: { column: string; ascending?: boolean; nullsFirst?: boolean; referencedTable?: string }[]; limit?: integer }[]; filters?: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } } }[]; order?: { column: string; ascending?: boolean; nullsFirst?: boolean; referencedTable?: string }[]; limit?: integer; range?: { from: integer; to: integer }; analyze?: boolean; verbose?: boolean; settings?: boolean; buffers?: boolean; wal?: boolean; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ data: {…} }"}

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
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.35.action:
```yaml
kind: call
call: supabase.db.explainJson
input: >-
  ${{ "table": "posts", "filters": [{ "column": "author_id", "operator": "eq", "value":
  input.authorId }], "verbose": true, "settings": true, "wal": false }}
result: jsonPlan
```

### extensionMethod backend:supabase.db.callConnector
An extension method on the backend, called as `supabase.db.callConnector`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ operation: string; args: {…}; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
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
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.41.action:
```yaml
kind: call
call: supabase.db.callConnector
input: >-
  ${{ "operation": "dsl-database-connector-supabase.yaml#/ListMyArticles", "args": { "pageSize": 10
  } }}
result: connectorOrder
```

### extensionMethod backend:supabase.auth.getUser
An extension method on the backend, called as `supabase.auth.getUser`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ jwt: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ user: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string } }"}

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
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.12.action:
```yaml
kind: call
call: supabase.auth.getUser
input: ${{}}
result: me
```

### extensionMethod backend:supabase.auth.getClaims
An extension method on the backend, called as `supabase.auth.getClaims`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ jwt: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ claims: {  }; header: {  }; signature?: string }"}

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
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.13.action:
```yaml
kind: call
call: supabase.auth.getClaims
input: ${{}}
result: claims
```

### extensionMethod backend:supabase.auth.signInWithPassword
An extension method on the backend, called as `supabase.auth.signInWithPassword`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ email?: string; phone?: string; password: string; captchaToken?: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ user: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string }; session: { access_token: string; refresh_token: string; expires_in?: integer; expires_at?: integer; token_type: string; provider_token?: string; provider_refresh_token?: string; user: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string } }; weakPassword?: { reasons: string[]; message?: string } }"}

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
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.2.action:
```yaml
kind: call
call: supabase.auth.signInWithPassword
input: '${{ "email": input.email, "password": input.password }}'
result: signedIn
```

### extensionMethod backend:supabase.auth.refreshSession
An extension method on the backend, called as `supabase.auth.refreshSession`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ refresh_token: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ session: { access_token: string; refresh_token: string; expires_in?: integer; expires_at?: integer; token_type: string; provider_token?: string; provider_refresh_token?: string; user: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string } }; user: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string } }"}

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
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.11.action:
```yaml
kind: call
call: supabase.auth.refreshSession
input: '${{ "refresh_token": input.refreshToken }}'
```

### extensionMethod backend:supabase.auth.verifyOtp
An extension method on the backend, called as `supabase.auth.verifyOtp`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ email?: string; phone?: string; tokenHash?: string; token?: string; type: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ user: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string }; session: { access_token: string; refresh_token: string; expires_in?: integer; expires_at?: integer; token_type: string; provider_token?: string; provider_refresh_token?: string; user: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string } } }"}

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
From shared/dsl/showcase/dsl-extension-supabase-server-python.yaml at steps.16.action:
```yaml
kind: call
call: supabase.auth.verifyOtp
input: '${{ "tokenHash": input.tokenHash, "type": "email" }}'
result: confirmed
```

### extensionMethod backend:supabase.authAdmin.createUser
An extension method on the backend, called as `supabase.authAdmin.createUser`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ id?: string; email?: string; phone?: string; password?: string; password_hash?: string; email_confirm?: boolean; phone_confirm?: boolean; user_metadata?: {  }; app_metadata?: {  }; ban_duration?: string; role?: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ user: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string } }"}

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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.16.action:
```yaml
kind: call
call: supabase.authAdmin.createUser
input: '${{ "email": input.email, "email_confirm": true, "user_metadata": { "tenant": input.tenantId } }}'
result: created
```

### extensionMethod backend:supabase.authAdmin.listUsers
An extension method on the backend, called as `supabase.authAdmin.listUsers`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ page?: integer; perPage?: integer; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ users: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string }[]; total?: integer; nextPage?: integer; lastPage?: integer }"}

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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.17.action:
```yaml
kind: call
call: supabase.authAdmin.listUsers
input: '${{ "page": 1, "perPage": 50 }}'
result: users
```

### extensionMethod backend:supabase.authAdmin.getUserById
An extension method on the backend, called as `supabase.authAdmin.getUserById`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ id: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ user: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string } }"}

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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.18.action:
```yaml
kind: call
call: supabase.authAdmin.getUserById
input: '${{ "id": input.userId }}'
result: member
```

### extensionMethod backend:supabase.authAdmin.updateUserById
An extension method on the backend, called as `supabase.authAdmin.updateUserById`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ id: string; attributes: { email?: string; phone?: string; password?: string; password_hash?: string; email_confirm?: boolean; phone_confirm?: boolean; user_metadata?: {  }; app_metadata?: {  }; ban_duration?: string; role?: string; nonce?: string }; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ user: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string } }"}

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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.19.action:
```yaml
kind: call
call: supabase.authAdmin.updateUserById
input: '${{ "id": input.userId, "attributes": { "app_metadata": { "role": "tenant-admin" } } }}'
result: promoted
```

### extensionMethod backend:supabase.authAdmin.deleteUser
An extension method on the backend, called as `supabase.authAdmin.deleteUser`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ id: string; shouldSoftDelete?: boolean; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.23.action:
```yaml
kind: call
call: supabase.authAdmin.deleteUser
input: '${{ "id": input.userId, "shouldSoftDelete": true }}'
```

### extensionMethod backend:supabase.authAdmin.inviteUserByEmail
An extension method on the backend, called as `supabase.authAdmin.inviteUserByEmail`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ email: string; data?: {  }; redirectTo?: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ user: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string } }"}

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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.20.action:
```yaml
kind: call
call: supabase.authAdmin.inviteUserByEmail
input: '${{ "email": "finance@example.com", "redirectTo": "https://app.example.com/welcome" }}'
result: invited
```

### extensionMethod backend:supabase.authAdmin.generateLink
An extension method on the backend, called as `supabase.authAdmin.generateLink`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ type: string; email: string; password?: string; newEmail?: string; data?: {  }; redirectTo?: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ properties: { action_link: string; email_otp: string; hashed_token: string; redirect_to: string; verification_type: string }; user: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string } }"}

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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.21.action:
```yaml
kind: call
call: supabase.authAdmin.generateLink
input: '${{ "type": "recovery", "email": input.email, "redirectTo": "https://app.example.com/reset" }}'
result: recovery
```

### extensionMethod backend:supabase.authAdmin.signOut
An extension method on the backend, called as `supabase.authAdmin.signOut`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ jwt: string; scope?: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.22.action:
```yaml
kind: call
call: supabase.authAdmin.signOut
input: '${{ "jwt": input.jwt, "scope": "global" }}'
```

### extensionMethod backend:supabase.authAdminMfa.listFactors
An extension method on the backend, called as `supabase.authAdminMfa.listFactors`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ userId: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ factors: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[] }"}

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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.24.action:
```yaml
kind: call
call: supabase.authAdminMfa.listFactors
input: '${{ "userId": input.userId }}'
result: factors
```

### extensionMethod backend:supabase.authAdminMfa.deleteFactor
An extension method on the backend, called as `supabase.authAdminMfa.deleteFactor`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ userId: string; id: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.25.action:
```yaml
kind: call
call: supabase.authAdminMfa.deleteFactor
input: '${{ "userId": input.userId, "id": input.factorId }}'
result: deletedFactor
```

### extensionMethod backend:supabase.authAdminOauth.listClients
An extension method on the backend, called as `supabase.authAdminOauth.listClients`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ page?: integer; perPage?: integer; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ clients: { client_id: string; client_name: string; client_secret?: string; client_type: string; token_endpoint_auth_method: string; registration_type: string; client_uri?: string; logo_uri?: string; redirect_uris: string[]; grant_types: string[]; response_types: string[]; scope?: string; created_at: string; updated_at: string }[]; aud?: string; nextPage?: integer; lastPage?: integer; total?: integer }"}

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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.28.action:
```yaml
kind: call
call: supabase.authAdminOauth.listClients
input: '${{ "page": 1, "perPage": 20 }}'
result: oauthClients
```

### extensionMethod backend:supabase.authAdminOauth.createClient
An extension method on the backend, called as `supabase.authAdminOauth.createClient`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ client_name: string; client_uri?: string; redirect_uris: string[]; grant_types?: string[]; response_types?: string[]; scope?: string; token_endpoint_auth_method?: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ client: { client_id: string; client_name: string; client_secret?: string; client_type: string; token_endpoint_auth_method: string; registration_type: string; client_uri?: string; logo_uri?: string; redirect_uris: string[]; grant_types: string[]; response_types: string[]; scope?: string; created_at: string; updated_at: string } }"}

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
From shared/dsl/showcase/dsl-extension-supabase-server-python.yaml at steps.28.action:
```yaml
kind: call
call: supabase.authAdminOauth.createClient
input: >-
  ${{ "client_name": "Reporting dashboard", "redirect_uris":
  ["https://reports.example.com/callback"], "grant_types": ["authorization_code", "refresh_token"],
  "scope": "openid email" }}
result: registered
```

### extensionMethod backend:supabase.authAdminOauth.getClient
An extension method on the backend, called as `supabase.authAdminOauth.getClient`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ clientId: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ client: { client_id: string; client_name: string; client_secret?: string; client_type: string; token_endpoint_auth_method: string; registration_type: string; client_uri?: string; logo_uri?: string; redirect_uris: string[]; grant_types: string[]; response_types: string[]; scope?: string; created_at: string; updated_at: string } }"}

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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.30.action:
```yaml
kind: call
call: supabase.authAdminOauth.getClient
input: '${{ "clientId": input.clientId }}'
result: oauthClient
```

### extensionMethod backend:supabase.authAdminOauth.updateClient
An extension method on the backend, called as `supabase.authAdminOauth.updateClient`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ clientId: string; client_name?: string; client_uri?: string; logo_uri?: string; redirect_uris?: string[]; grant_types?: string[]; token_endpoint_auth_method?: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ client: { client_id: string; client_name: string; client_secret?: string; client_type: string; token_endpoint_auth_method: string; registration_type: string; client_uri?: string; logo_uri?: string; redirect_uris: string[]; grant_types: string[]; response_types: string[]; scope?: string; created_at: string; updated_at: string } }"}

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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.31.action:
```yaml
kind: call
call: supabase.authAdminOauth.updateClient
input: '${{ "clientId": input.clientId, "client_name": "Reporting dashboard (legacy)" }}'
result: renamed
```

### extensionMethod backend:supabase.authAdminOauth.deleteClient
An extension method on the backend, called as `supabase.authAdminOauth.deleteClient`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ clientId: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.33.action:
```yaml
kind: call
call: supabase.authAdminOauth.deleteClient
input: '${{ "clientId": input.clientId }}'
```

### extensionMethod backend:supabase.authAdminOauth.regenerateClientSecret
An extension method on the backend, called as `supabase.authAdminOauth.regenerateClientSecret`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ clientId: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ client: { client_id: string; client_name: string; client_secret?: string; client_type: string; token_endpoint_auth_method: string; registration_type: string; client_uri?: string; logo_uri?: string; redirect_uris: string[]; grant_types: string[]; response_types: string[]; scope?: string; created_at: string; updated_at: string } }"}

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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.32.action:
```yaml
kind: call
call: supabase.authAdminOauth.regenerateClientSecret
input: '${{ "clientId": input.clientId }}'
result: rotated
```

### extensionMethod backend:supabase.authAdminPasskey.listPasskeys
An extension method on the backend, called as `supabase.authAdminPasskey.listPasskeys`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ userId: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ passkeys: { id: string; friendly_name?: string; created_at: string; last_used_at?: string }[] }"}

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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.26.action:
```yaml
kind: call
call: supabase.authAdminPasskey.listPasskeys
input: '${{ "userId": input.userId }}'
result: userPasskeys
```

### extensionMethod backend:supabase.authAdminPasskey.deletePasskey
An extension method on the backend, called as `supabase.authAdminPasskey.deletePasskey`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ userId: string; passkeyId: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.27.action:
```yaml
kind: call
call: supabase.authAdminPasskey.deletePasskey
input: '${{ "userId": input.userId, "passkeyId": input.passkeyId }}'
```

### extensionMethod backend:supabase.storage.upload
An extension method on the backend, called as `supabase.storage.upload`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ bucket: string; path: string; data: string; contentType?: string; cacheControl?: string; upsert?: boolean; metadata?: {  }; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ id?: string; path: string; fullPath: string }"}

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
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.44.action:
```yaml
kind: call
call: supabase.storage.upload
input: >-
  ${{ "bucket": "photos", "path": input.authorId + "/cover.png", "data": input.photo, "contentType":
  "image/png" }}
result: uploaded
```

### extensionMethod backend:supabase.storage.update
An extension method on the backend, called as `supabase.storage.update`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ bucket: string; path: string; data: string; contentType?: string; cacheControl?: string; upsert?: boolean; metadata?: {  }; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ id?: string; path: string; fullPath: string }"}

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
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.45.action:
```yaml
kind: call
call: supabase.storage.update
input: >-
  ${{ "bucket": "photos", "path": input.authorId + "/cover.png", "data": input.photo, "contentType":
  "image/png", "upsert": true }}
```

### extensionMethod backend:supabase.storage.download
An extension method on the backend, called as `supabase.storage.download`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ bucket: string; path: string; transform?: { width?: integer; height?: integer; resize?: string; quality?: integer; format?: string }; versionId?: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ data: string }"}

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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.51.action:
```yaml
kind: call
call: supabase.storage.download
input: '${{ "bucket": "reports", "path": input.userId + "/q3.pdf", "versionId": input.reportVersionId }}'
result: previousReport
```

### extensionMethod backend:supabase.storage.remove
An extension method on the backend, called as `supabase.storage.remove`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ bucket: string; paths: string[]; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ files: { name: string; id?: string; updated_at?: string; created_at?: string; metadata?: {  }; version?: string; archived_at?: string; is_delete_marker?: boolean; is_versioned?: boolean }[] }"}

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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.61.action:
```yaml
kind: call
call: supabase.storage.remove
input: '${{ "bucket": "archive", "paths": [input.userId + "/avatar.png"] }}'
```

### extensionMethod backend:supabase.storage.removeVersions
An extension method on the backend, called as `supabase.storage.removeVersions`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ bucket: string; objects: { path: string; versionId: string }[]; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ files: { name: string; id?: string; updated_at?: string; created_at?: string; metadata?: {  }; version?: string; archived_at?: string; is_delete_marker?: boolean; is_versioned?: boolean }[] }"}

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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.53.action:
```yaml
kind: call
call: supabase.storage.removeVersions
input: >-
  ${{ "bucket": "reports", "objects": [{ "path": input.userId + "/q3.pdf", "versionId":
  input.reportVersionId }] }}
result: prunedReports
```

### extensionMethod backend:supabase.storage.move
An extension method on the backend, called as `supabase.storage.move`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ bucket: string; from: string; to: string; destinationBucket?: string; sourceVersionId?: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ message: string }"}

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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.46.action:
```yaml
kind: call
call: supabase.storage.move
input: >-
  ${{ "bucket": "avatars", "from": input.userId + "/avatar.png", "to": input.userId + "/profile.png"
  }}
```

### extensionMethod backend:supabase.storage.copy
An extension method on the backend, called as `supabase.storage.copy`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ bucket: string; from: string; to: string; destinationBucket?: string; sourceVersionId?: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ path: string }"}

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
From shared/dsl/showcase/dsl-extension-supabase-client-ios.yaml at steps.57.action:
```yaml
kind: call
call: supabase.storage.copy
input: >-
  ${{ "bucket": "photos", "from": input.authorId + "/cover.png", "to": input.authorId +
  "/header.png" }}
```

### extensionMethod backend:supabase.storage.list
An extension method on the backend, called as `supabase.storage.list`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ bucket: string; path?: string; limit?: integer; offset?: integer; sortBy?: { column?: string; order?: string }; search?: string; noncurrentVersions?: string; deleteMarkers?: string; exactMatch?: boolean; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ files: { name: string; id?: string; updated_at?: string; created_at?: string; metadata?: {  }; version?: string; archived_at?: string; is_delete_marker?: boolean; is_versioned?: boolean }[] }"}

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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.50.action:
```yaml
kind: call
call: supabase.storage.list
input: >-
  ${{ "bucket": "reports", "path": input.userId, "noncurrentVersions": "include", "deleteMarkers":
  "exclude" }}
result: reportVersions
```

### extensionMethod backend:supabase.storage.listV2
An extension method on the backend, called as `supabase.storage.listV2`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ bucket: string; prefix?: string; limit?: integer; cursor?: string; withDelimiter?: boolean; sortBy?: { column: string; order?: string }; noncurrentVersions?: string; deleteMarkers?: string; exactMatch?: boolean; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ objects: { name: string; key?: string; id: string; updated_at: string; created_at: string; metadata?: {  }; version?: string; archived_at?: string; is_delete_marker?: boolean; is_versioned?: boolean }[]; folders: { name: string; key?: string }[]; hasNext: boolean; nextCursor?: string }"}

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
From shared/dsl/showcase/dsl-extension-supabase-client-web.yaml at steps.57.action:
```yaml
kind: call
call: supabase.storage.listV2
input: '${{ "bucket": "photos", "prefix": input.authorId + "/", "limit": 50 }}'
result: photoPage
```

### extensionMethod backend:supabase.storage.info
An extension method on the backend, called as `supabase.storage.info`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ bucket: string; path: string; versionId?: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ id: string; version: string; name: string; bucket_id: string; created_at: string; size?: integer; cache_control?: string; content_type?: string; etag?: string; last_modified?: string; metadata?: {  }; archived_at?: string; is_delete_marker?: boolean; is_versioned?: boolean }"}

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
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.47.action:
```yaml
kind: call
call: supabase.storage.info
input: '${{ "bucket": "photos", "path": input.authorId + "/cover.png" }}'
result: photoInfo
```

### extensionMethod backend:supabase.storage.exists
An extension method on the backend, called as `supabase.storage.exists`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ bucket: string; path: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ exists: boolean }"}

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
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.48.action:
```yaml
kind: call
call: supabase.storage.exists
input: '${{ "bucket": "photos", "path": input.authorId + "/cover.png" }}'
result: photoExists
```

### extensionMethod backend:supabase.storage.getPublicUrl
An extension method on the backend, called as `supabase.storage.getPublicUrl`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ bucket: string; path: string; download?: boolean; transform?: { width?: integer; height?: integer; resize?: string; quality?: integer; format?: string }; versionId?: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ publicUrl: string }"}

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
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.50.action:
```yaml
kind: call
call: supabase.storage.getPublicUrl
input: '${{ "bucket": "photos", "path": input.authorId + "/cover.png" }}'
result: publicPhoto
```

### extensionMethod backend:supabase.storage.createSignedUrl
An extension method on the backend, called as `supabase.storage.createSignedUrl`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ bucket: string; path: string; expiresIn: integer; download?: boolean; transform?: { width?: integer; height?: integer; resize?: string; quality?: integer; format?: string }; versionId?: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ signedUrl: string }"}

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
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.51.action:
```yaml
kind: call
call: supabase.storage.createSignedUrl
input: '${{ "bucket": "photos", "path": input.authorId + "/cover.png", "expiresIn": 120 }}'
result: signedPhoto
```

### extensionMethod backend:supabase.storage.createSignedUrls
An extension method on the backend, called as `supabase.storage.createSignedUrls`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ bucket: string; paths: string[]; expiresIn: integer; download?: boolean; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ urls: { error?: string; path?: string; signedUrl?: string }[] }"}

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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.57.action:
```yaml
kind: call
call: supabase.storage.createSignedUrls
input: '${{ "bucket": "archive", "paths": [input.userId + "/avatar.png"], "expiresIn": 600 }}'
result: signedArchive
```

### extensionMethod backend:supabase.storage.createSignedUploadUrl
An extension method on the backend, called as `supabase.storage.createSignedUploadUrl`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ bucket: string; path: string; upsert?: boolean; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ signedUrl: string; token: string; path: string }"}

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
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.53.action:
```yaml
kind: call
call: supabase.storage.createSignedUploadUrl
input: '${{ "bucket": "attachments", "path": input.authorId + "/notes.png" }}'
result: attachmentUpload
```

### extensionMethod backend:supabase.storage.uploadToSignedUrl
An extension method on the backend, called as `supabase.storage.uploadToSignedUrl`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ bucket: string; path: string; token: string; data: string; contentType?: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ path: string; fullPath: string }"}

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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.59.action:
```yaml
kind: call
call: supabase.storage.uploadToSignedUrl
input: >-
  ${{ "bucket": "reports", "path": reportUpload.path, "token": reportUpload.token, "data":
  input.report, "contentType": "application/pdf" }}
```

### extensionMethod backend:supabase.storage.purgeCache
An extension method on the backend, called as `supabase.storage.purgeCache`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ bucket: string; path: string; transformations?: boolean; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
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
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.55.action:
```yaml
kind: call
call: supabase.storage.purgeCache
input: '${{ "bucket": "photos", "path": input.authorId + "/cover.png" }}'
```

### extensionMethod backend:supabase.storage.listBuckets
An extension method on the backend, called as `supabase.storage.listBuckets`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ limit?: integer; offset?: integer; sortColumn?: string; sortOrder?: string; search?: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ buckets: { id: string; name: string; owner: string; public: boolean; file_size_limit?: integer; allowed_mime_types?: string[]; created_at: string; updated_at: string; type?: string; versioning_status?: string }[] }"}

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
From shared/dsl/showcase/dsl-extension-supabase-server-python.yaml at steps.34.action:
```yaml
kind: call
call: supabase.storage.listBuckets
input: ${{}}
result: buckets
```

### extensionMethod backend:supabase.storage.getBucket
An extension method on the backend, called as `supabase.storage.getBucket`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ id: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ bucket: { id: string; name: string; owner: string; public: boolean; file_size_limit?: integer; allowed_mime_types?: string[]; created_at: string; updated_at: string; type?: string; versioning_status?: string } }"}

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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.36.action:
```yaml
kind: call
call: supabase.storage.getBucket
input: '${{ "id": "reports" }}'
result: reportsBucket
```

### extensionMethod backend:supabase.storage.createBucket
An extension method on the backend, called as `supabase.storage.createBucket`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ id: string; public?: boolean; fileSizeLimit?: integer; allowedMimeTypes?: string[]; type?: string; versioningStatus?: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ name: string }"}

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
From shared/dsl/showcase/dsl-extension-supabase-server-python.yaml at steps.33.action:
```yaml
kind: call
call: supabase.storage.createBucket
input: >-
  ${{ "id": "reports", "public": false, "fileSizeLimit": 10485760, "allowedMimeTypes":
  ["application/pdf"] }}
result: bucket
```

### extensionMethod backend:supabase.storage.updateBucket
An extension method on the backend, called as `supabase.storage.updateBucket`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ id: string; public: boolean; fileSizeLimit?: integer; allowedMimeTypes?: string[]; versioningStatus?: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ message: string }"}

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
From shared/dsl/showcase/dsl-extension-supabase-server-python.yaml at steps.36.action:
```yaml
kind: call
call: supabase.storage.updateBucket
input: '${{ "id": "reports", "public": false, "fileSizeLimit": 52428800 }}'
```

### extensionMethod backend:supabase.storage.emptyBucket
An extension method on the backend, called as `supabase.storage.emptyBucket`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ id: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ message: string }"}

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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.62.action:
```yaml
kind: call
call: supabase.storage.emptyBucket
input: '${{ "id": "scratch" }}'
```

### extensionMethod backend:supabase.storage.deleteBucket
An extension method on the backend, called as `supabase.storage.deleteBucket`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ id: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ message: string }"}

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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.63.action:
```yaml
kind: call
call: supabase.storage.deleteBucket
input: '${{ "id": "scratch" }}'
```

### extensionMethod backend:supabase.storage.getBucketLifecycle
An extension method on the backend, called as `supabase.storage.getBucketLifecycle`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ id: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ rules: { id?: string; status: string; filter: {  }; noncurrentVersionExpiration: { noncurrentDays: integer; newerNoncurrentVersions?: integer } }[] }"}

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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.38.action:
```yaml
kind: call
call: supabase.storage.getBucketLifecycle
input: '${{ "id": "reports" }}'
result: lifecycle
```

### extensionMethod backend:supabase.storage.updateBucketLifecycle
An extension method on the backend, called as `supabase.storage.updateBucketLifecycle`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ id: string; rules: { id?: string; status: string; filter: {  }; noncurrentVersionExpiration: { noncurrentDays: integer; newerNoncurrentVersions?: integer } }[]; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ rules: { id?: string; status: string; filter: {  }; noncurrentVersionExpiration: { noncurrentDays: integer; newerNoncurrentVersions?: integer } }[] }"}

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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.39.action:
```yaml
kind: call
call: supabase.storage.updateBucketLifecycle
input: >-
  ${{ "id": "reports", "rules": [{ "id": "expire-noncurrent", "status": "Enabled", "filter": {},
  "noncurrentVersionExpiration": { "noncurrentDays": 30, "newerNoncurrentVersions": 3 } }] }}
```

### extensionMethod backend:supabase.storage.deleteBucketLifecycle
An extension method on the backend, called as `supabase.storage.deleteBucketLifecycle`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ id: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ message: string }"}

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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.40.action:
```yaml
kind: call
call: supabase.storage.deleteBucketLifecycle
input: '${{ "id": "reports" }}'
```

### extensionMethod backend:supabase.storage.purgeBucketCache
An extension method on the backend, called as `supabase.storage.purgeBucketCache`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ id: string; transformations?: boolean; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ message: string }"}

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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.41.action:
```yaml
kind: call
call: supabase.storage.purgeBucketCache
input: '${{ "id": "avatars", "transformations": true }}'
```

### extensionMethod backend:supabase.functions.invoke
An extension method on the backend, called as `supabase.functions.invoke`.

#### Facts
Languages: TypeScript, Python.

#### Fields
Input: {"kind":"inline","preview":"{ name: string; body: {  }; headers?: object; method?: string; region?: string; timeout?: integer; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ data: {  } }"}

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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.64.action:
```yaml
kind: call
call: supabase.functions.invoke
input: '${{ "name": input.functionName, "body": { "tenant": input.tenantId }, "method": "POST" }}'
result: invoked
```

### extensionMethod backend:supabase.realtime.channel
An extension method on the backend, called as `supabase.realtime.channel`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ topic: string; broadcast?: { self?: boolean; ack?: boolean }; presence?: { key?: string }; private?: boolean; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
Output: {"kind":"inline","preview":"{ kind: string; value: {…} }"}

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
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.62.action:
```yaml
kind: call
call: supabase.realtime.channel
input: >-
  ${{ "topic": input.topic, "broadcast": { "self": false, "ack": true }, "presence": { "key":
  input.authorId } }}
result: lobby
```

### extensionMethod backend:supabase.realtime.broadcast
An extension method on the backend, called as `supabase.realtime.broadcast`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ channel: { kind: string; value: {…} }; event: string; payload: {  }; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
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
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.65.action:
```yaml
kind: call
call: supabase.realtime.broadcast
input: '${{ "channel": lobby, "event": "chat", "payload": { "text": "hello" } }}'
```

### extensionMethod backend:supabase.realtime.track
An extension method on the backend, called as `supabase.realtime.track`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ channel: { kind: string; value: {…} }; state: {  }; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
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
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.64.action:
```yaml
kind: call
call: supabase.realtime.track
input: '${{ "channel": lobby, "state": { "status": "online" } }}'
```

### extensionMethod backend:supabase.realtime.untrack
An extension method on the backend, called as `supabase.realtime.untrack`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ channel: { kind: string; value: {…} }; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.70.action:
```yaml
kind: call
call: supabase.realtime.untrack
input: '${{ "channel": room }}'
```

### extensionMethod backend:supabase.realtime.updateAuth
An extension method on the backend, called as `supabase.realtime.updateAuth`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ channel?: { kind: string; value: {…} }; token?: string; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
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
From shared/dsl/showcase/dsl-extension-supabase-client-ios.yaml at steps.62.action:
```yaml
kind: call
call: supabase.realtime.updateAuth
input: '${{ "token": input.accessToken }}'
```

### extensionMethod backend:supabase.realtime.unsubscribe
An extension method on the backend, called as `supabase.realtime.unsubscribe`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ channel: { kind: string; value: {…} }; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.71.action:
```yaml
kind: call
call: supabase.realtime.unsubscribe
input: '${{ "channel": room }}'
```

### extensionMethod backend:supabase.realtime.removeAllChannels
An extension method on the backend, called as `supabase.realtime.removeAllChannels`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.72.action:
```yaml
kind: call
call: supabase.realtime.removeAllChannels
input: ${{}}
```

### extensionMethod backend:supabase.realtime.httpBroadcast
An extension method on the backend, called as `supabase.realtime.httpBroadcast`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ channel: { kind: string; value: {…} }; event: string; payload: {  }; config?: { url?: string; secretKey?: string; publishableKey?: string; accessToken?: string } }"}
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
From shared/dsl/project-showcase/graphs/backend/edge-functions.yaml at SupabaseServerExtensionShowcase.steps.69.action:
```yaml
kind: call
call: supabase.realtime.httpBroadcast
input: '${{ "channel": room, "event": "tenant-updated", "payload": { "tenant": input.tenantId } }}'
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
