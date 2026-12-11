---
name: knowledge-every-method-of-the-convex-server-sdk-in-612af421
description: "Reference text the PrimeGraph agents load at their start; it is never invoked by hand."
user-invocable: false
---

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
