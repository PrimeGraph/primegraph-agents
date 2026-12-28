---
name: knowledge-every-method-of-the-supabase-server-sdk-e1f28ae0
description: "Reference text the PrimeGraph agents load at their start; it is never invoked by hand."
user-invocable: false
---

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
