---
name: knowledge-every-method-of-the-supabase-client-sdk-37a328b5
description: "Reference text the PrimeGraph agents load at their start; it is never invoked by hand."
user-invocable: false
---

## Every method of the Supabase client SDK in TypeScript

### extensionMethod frontend:supabase.db.select
An extension method on the frontend, called as `supabase.db.select`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ table: string; schema?: string; columns?: string | { name: string; alias?: string; jsonPath?: string; cast?: string }[]; embedded?: { table: string; alias?: string; hint?: string; columns?: string | { name: string; alias?: string; jsonPath?: string; cast?: string }[]; filters?: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } } }[]; order?: { column: string; ascending?: boolean; nullsFirst?: boolean; referencedTable?: string }[]; limit?: integer }[]; filters?: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } } }[]; order?: { column: string; ascending?: boolean; nullsFirst?: boolean; referencedTable?: string }[]; limit?: integer; range?: { from: integer; to: integer }; single?: boolean; maybeSingle?: boolean; count?: string; head?: boolean; format?: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ data: Row; count?: integer }"}
Generic Row: null

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.db.insert
An extension method on the frontend, called as `supabase.db.insert`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ table: string; schema?: string; rows: Row[]; returning?: string; count?: string; defaultToNull?: boolean; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ data?: Row[]; count?: integer }"}
Generic Row: null

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.db.upsert
An extension method on the frontend, called as `supabase.db.upsert`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ table: string; schema?: string; rows: Row[]; onConflict?: string; ignoreDuplicates?: boolean; returning?: string; count?: string; defaultToNull?: boolean; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ data?: Row[]; count?: integer }"}
Generic Row: null

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.db.update
An extension method on the frontend, called as `supabase.db.update`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ table: string; schema?: string; values: Row; filters: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } } }[]; returning?: string; count?: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ data?: Row[]; count?: integer }"}
Generic Row: null

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.db.delete
An extension method on the frontend, called as `supabase.db.delete`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ table: string; schema?: string; filters: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } } }[]; returning?: string; count?: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ data?: Row[]; count?: integer }"}
Generic Row: null

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.db.rpc
An extension method on the frontend, called as `supabase.db.rpc`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ fn: string; schema?: string; args?: Args; head?: boolean; get?: boolean; count?: string; filters?: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } } }[]; order?: { column: string; ascending?: boolean; nullsFirst?: boolean; referencedTable?: string }[]; limit?: integer; single?: boolean; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ data: Result; count?: integer }"}
Generic Args: null
Generic Result: null

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.db.explainText
An extension method on the frontend, called as `supabase.db.explainText`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ table: string; schema?: string; columns?: string | { name: string; alias?: string; jsonPath?: string; cast?: string }[]; embedded?: { table: string; alias?: string; hint?: string; columns?: string | { name: string; alias?: string; jsonPath?: string; cast?: string }[]; filters?: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } } }[]; order?: { column: string; ascending?: boolean; nullsFirst?: boolean; referencedTable?: string }[]; limit?: integer }[]; filters?: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } } }[]; order?: { column: string; ascending?: boolean; nullsFirst?: boolean; referencedTable?: string }[]; limit?: integer; range?: { from: integer; to: integer }; analyze?: boolean; verbose?: boolean; settings?: boolean; buffers?: boolean; wal?: boolean; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ data: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.db.explainJson
An extension method on the frontend, called as `supabase.db.explainJson`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ table: string; schema?: string; columns?: string | { name: string; alias?: string; jsonPath?: string; cast?: string }[]; embedded?: { table: string; alias?: string; hint?: string; columns?: string | { name: string; alias?: string; jsonPath?: string; cast?: string }[]; filters?: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } } }[]; order?: { column: string; ascending?: boolean; nullsFirst?: boolean; referencedTable?: string }[]; limit?: integer }[]; filters?: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } | { or: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { and: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } }[]; referencedTable?: string } | { not: { column: string; operator: string; value?: {…}; textSearch?: { type: string; config?: string } } } } }[]; order?: { column: string; ascending?: boolean; nullsFirst?: boolean; referencedTable?: string }[]; limit?: integer; range?: { from: integer; to: integer }; analyze?: boolean; verbose?: boolean; settings?: boolean; buffers?: boolean; wal?: boolean; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ data: {…} }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.db.callConnector
An extension method on the frontend, called as `supabase.db.callConnector`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ operation: string; args: {…}; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{…}"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.auth.signUp
An extension method on the frontend, called as `supabase.auth.signUp`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ email?: string; phone?: string; password: string; data?: {  }; emailRedirectTo?: string; captchaToken?: string; channel?: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ user: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string }; session?: { access_token: string; refresh_token: string; expires_in?: integer; expires_at?: integer; token_type: string; provider_token?: string; provider_refresh_token?: string; user: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string } } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.0.action:
```yaml
kind: call
call: supabase.auth.signUp
input: >-
  ${{ "email": input.email, "password": input.password, "data": { "displayName": "New author" },
  "emailRedirectTo": "https://blog.example.com/welcome" }}
result: signedUp
```

### extensionMethod frontend:supabase.auth.signInWithPassword
An extension method on the frontend, called as `supabase.auth.signInWithPassword`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ email?: string; phone?: string; password: string; captchaToken?: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ user: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string }; session: { access_token: string; refresh_token: string; expires_in?: integer; expires_at?: integer; token_type: string; provider_token?: string; provider_refresh_token?: string; user: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string } }; weakPassword?: { reasons: string[]; message?: string } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.auth.signInWithOtp
An extension method on the frontend, called as `supabase.auth.signInWithOtp`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ email?: string; phone?: string; shouldCreateUser?: boolean; emailRedirectTo?: string; data?: {  }; channel?: string; captchaToken?: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ messageId?: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.3.action:
```yaml
kind: call
call: supabase.auth.signInWithOtp
input: >-
  ${{ "email": input.email, "shouldCreateUser": false, "emailRedirectTo":
  "https://blog.example.com/auth/callback" }}
```

### extensionMethod frontend:supabase.auth.verifyOtp
An extension method on the frontend, called as `supabase.auth.verifyOtp`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ email?: string; phone?: string; tokenHash?: string; token?: string; type: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ user: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string }; session: { access_token: string; refresh_token: string; expires_in?: integer; expires_at?: integer; token_type: string; provider_token?: string; provider_refresh_token?: string; user: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string } } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.auth.signInWithOAuth
An extension method on the frontend, called as `supabase.auth.signInWithOAuth`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ provider: string; redirectTo?: string; scopes?: string; queryParams?: object; skipBrowserRedirect?: boolean; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ provider: string; url: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.5.action:
```yaml
kind: call
call: supabase.auth.signInWithOAuth
input: >-
  ${{ "provider": "github", "redirectTo": "https://blog.example.com/auth/callback", "scopes":
  "read:user" }}
result: oauthStart
```

### extensionMethod frontend:supabase.auth.signInWithIdToken
An extension method on the frontend, called as `supabase.auth.signInWithIdToken`.

#### Facts
Languages: TypeScript, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ provider: string; token: string; accessToken?: string; nonce?: string; captchaToken?: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ user: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string }; session: { access_token: string; refresh_token: string; expires_in?: integer; expires_at?: integer; token_type: string; provider_token?: string; provider_refresh_token?: string; user: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string } } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-ios.yaml at steps.7.action:
```yaml
kind: call
call: supabase.auth.signInWithIdToken
input: '${{ "provider": "google", "token": input.idToken }}'
```

### extensionMethod frontend:supabase.auth.signInWithSSO
An extension method on the frontend, called as `supabase.auth.signInWithSSO`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ providerId?: string; domain?: string; redirectTo?: string; captchaToken?: string; skipBrowserRedirect?: boolean; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ url: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.7.action:
```yaml
kind: call
call: supabase.auth.signInWithSSO
input: '${{ "domain": "acme.com", "redirectTo": "https://blog.example.com/auth/callback" }}'
result: ssoStart
```

### extensionMethod frontend:supabase.auth.signInAnonymously
An extension method on the frontend, called as `supabase.auth.signInAnonymously`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ data?: {  }; captchaToken?: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ user: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string }; session: { access_token: string; refresh_token: string; expires_in?: integer; expires_at?: integer; token_type: string; provider_token?: string; provider_refresh_token?: string; user: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string } } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.8.action:
```yaml
kind: call
call: supabase.auth.signInAnonymously
input: '${{ "data": { "source": "landing" } }}'
```

### extensionMethod frontend:supabase.auth.signInWithPasskey
An extension method on the frontend, called as `supabase.auth.signInWithPasskey`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ captchaToken?: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ user?: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string }; session?: { access_token: string; refresh_token: string; expires_in?: integer; expires_at?: integer; token_type: string; provider_token?: string; provider_refresh_token?: string; user: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string } } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-web.yaml at steps.9.action:
```yaml
kind: call
call: supabase.auth.signInWithPasskey
input: ${{}}
```

### extensionMethod frontend:supabase.auth.registerPasskey
An extension method on the frontend, called as `supabase.auth.registerPasskey`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ id: string; friendly_name?: string; created_at: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-web.yaml at steps.20.action:
```yaml
kind: call
call: supabase.auth.registerPasskey
input: ${{}}
```

### extensionMethod frontend:supabase.auth.signInWithWeb3
An extension method on the frontend, called as `supabase.auth.signInWithWeb3`.

#### Facts
Languages: TypeScript, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ chain: string; message: string; signature: string; captchaToken?: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ session: { access_token: string; refresh_token: string; expires_in?: integer; expires_at?: integer; token_type: string; provider_token?: string; provider_refresh_token?: string; user: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string } } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-ios.yaml at steps.9.action:
```yaml
kind: call
call: supabase.auth.signInWithWeb3
input: '${{ "chain": "ethereum", "message": input.walletMessage, "signature": input.walletSignature }}'
```

### extensionMethod frontend:supabase.auth.exchangeCodeForSession
An extension method on the frontend, called as `supabase.auth.exchangeCodeForSession`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ authCode: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ session: { access_token: string; refresh_token: string; expires_in?: integer; expires_at?: integer; token_type: string; provider_token?: string; provider_refresh_token?: string; user: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string } } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.6.action:
```yaml
kind: call
call: supabase.auth.exchangeCodeForSession
input: '${{ "authCode": input.authCode }}'
result: exchanged
```

### extensionMethod frontend:supabase.auth.getSession
An extension method on the frontend, called as `supabase.auth.getSession`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ session?: { access_token: string; refresh_token: string; expires_in?: integer; expires_at?: integer; token_type: string; provider_token?: string; provider_refresh_token?: string; user: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string } } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.10.action:
```yaml
kind: call
call: supabase.auth.getSession
input: ${{}}
result: current
```

### extensionMethod frontend:supabase.auth.getUser
An extension method on the frontend, called as `supabase.auth.getUser`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ jwt?: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ user: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.auth.getClaims
An extension method on the frontend, called as `supabase.auth.getClaims`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ jwt?: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ claims: {  }; header: {  }; signature?: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.auth.updateUser
An extension method on the frontend, called as `supabase.auth.updateUser`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ email?: string; phone?: string; password?: string; current_password?: string; data?: {  }; nonce?: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ user: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.16.action:
```yaml
kind: call
call: supabase.auth.updateUser
input: >-
  ${{ "password": input.newPassword, "nonce": input.otp, "data": { "passwordChangedBy": "settings" }
  }}
```

### extensionMethod frontend:supabase.auth.setSession
An extension method on the frontend, called as `supabase.auth.setSession`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ access_token: string; refresh_token: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ session: { access_token: string; refresh_token: string; expires_in?: integer; expires_at?: integer; token_type: string; provider_token?: string; provider_refresh_token?: string; user: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string } } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.9.action:
```yaml
kind: call
call: supabase.auth.setSession
input: '${{ "access_token": input.accessToken, "refresh_token": input.refreshToken }}'
```

### extensionMethod frontend:supabase.auth.refreshSession
An extension method on the frontend, called as `supabase.auth.refreshSession`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ refresh_token?: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ session: { access_token: string; refresh_token: string; expires_in?: integer; expires_at?: integer; token_type: string; provider_token?: string; provider_refresh_token?: string; user: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string } }; user: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.auth.signOut
An extension method on the frontend, called as `supabase.auth.signOut`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ scope?: string = \"global\"; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.70.action:
```yaml
kind: call
call: supabase.auth.signOut
input: '${{ "scope": "local" }}'
```

### extensionMethod frontend:supabase.auth.resetPasswordForEmail
An extension method on the frontend, called as `supabase.auth.resetPasswordForEmail`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ email: string; redirectTo?: string; captchaToken?: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.17.action:
```yaml
kind: call
call: supabase.auth.resetPasswordForEmail
input: '${{ "email": input.email, "redirectTo": "https://blog.example.com/reset" }}'
```

### extensionMethod frontend:supabase.auth.resend
An extension method on the frontend, called as `supabase.auth.resend`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ type: string; email?: string; phone?: string; emailRedirectTo?: string; captchaToken?: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ messageId?: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.1.action:
```yaml
kind: call
call: supabase.auth.resend
input: '${{ "type": "signup", "email": input.email }}'
```

### extensionMethod frontend:supabase.auth.reauthenticate
An extension method on the frontend, called as `supabase.auth.reauthenticate`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.15.action:
```yaml
kind: call
call: supabase.auth.reauthenticate
input: ${{}}
```

### extensionMethod frontend:supabase.auth.getUserIdentities
An extension method on the frontend, called as `supabase.auth.getUserIdentities`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ identities: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[] }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.18.action:
```yaml
kind: call
call: supabase.auth.getUserIdentities
input: ${{}}
result: identities
```

### extensionMethod frontend:supabase.auth.linkIdentity
An extension method on the frontend, called as `supabase.auth.linkIdentity`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ provider: string; redirectTo?: string; scopes?: string; queryParams?: object; skipBrowserRedirect?: boolean; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ url: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.19.action:
```yaml
kind: call
call: supabase.auth.linkIdentity
input: '${{ "provider": "gitlab", "redirectTo": "https://blog.example.com/settings" }}'
result: linkStart
```

### extensionMethod frontend:supabase.auth.unlinkIdentity
An extension method on the frontend, called as `supabase.auth.unlinkIdentity`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ identity: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.20.action:
```yaml
kind: call
call: supabase.auth.unlinkIdentity
input: '${{ "identity": input.identity }}'
```

### extensionMethod frontend:supabase.auth.startAutoRefresh
An extension method on the frontend, called as `supabase.auth.startAutoRefresh`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.14.action:
```yaml
kind: call
call: supabase.auth.startAutoRefresh
input: ${{}}
```

### extensionMethod frontend:supabase.auth.stopAutoRefresh
An extension method on the frontend, called as `supabase.auth.stopAutoRefresh`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.69.action:
```yaml
kind: call
call: supabase.auth.stopAutoRefresh
input: ${{}}
```

### extensionMethod frontend:supabase.authMfa.enroll
An extension method on the frontend, called as `supabase.authMfa.enroll`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ factorType: string; friendlyName?: string; issuer?: string; phone?: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ id: string; type: string; totp?: { qr_code: string; secret: string; uri: string }; phone?: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.21.action:
```yaml
kind: call
call: supabase.authMfa.enroll
input: '${{ "factorType": "totp", "friendlyName": "Authenticator app", "issuer": "Blog" }}'
result: enrolled
```

### extensionMethod frontend:supabase.authMfa.challenge
An extension method on the frontend, called as `supabase.authMfa.challenge`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ factorId: string; channel?: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ id: string; expires_at: integer }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.23.action:
```yaml
kind: call
call: supabase.authMfa.challenge
input: '${{ "factorId": input.factorId }}'
result: challenge
```

### extensionMethod frontend:supabase.authMfa.verify
An extension method on the frontend, called as `supabase.authMfa.verify`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ factorId: string; challengeId: string; code: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ access_token: string; refresh_token: string; expires_in?: integer; user: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.24.action:
```yaml
kind: call
call: supabase.authMfa.verify
input: '${{ "factorId": input.factorId, "challengeId": challenge.id, "code": input.mfaCode }}'
```

### extensionMethod frontend:supabase.authMfa.challengeAndVerify
An extension method on the frontend, called as `supabase.authMfa.challengeAndVerify`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ factorId: string; code: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ access_token: string; refresh_token: string; expires_in?: integer; user: { id: string; aud?: string; role?: string; email?: string; phone?: string; email_confirmed_at?: string; phone_confirmed_at?: string; confirmed_at?: string; confirmation_sent_at?: string; recovery_sent_at?: string; email_change_sent_at?: string; last_sign_in_at?: string; created_at?: string; updated_at?: string; app_metadata?: {  }; user_metadata?: {  }; identities?: { id: string; user_id: string; identity_id: string; provider: string; identity_data?: {  }; created_at?: string; last_sign_in_at?: string; updated_at?: string }[]; factors?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; is_anonymous?: boolean; is_sso_user?: boolean; new_email?: string; new_phone?: string; invited_at?: string; action_link?: string; banned_until?: string; deleted_at?: string } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.25.action:
```yaml
kind: call
call: supabase.authMfa.challengeAndVerify
input: '${{ "factorId": input.factorId, "code": input.mfaCode }}'
```

### extensionMethod frontend:supabase.authMfa.unenroll
An extension method on the frontend, called as `supabase.authMfa.unenroll`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ factorId: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ id: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.27.action:
```yaml
kind: call
call: supabase.authMfa.unenroll
input: '${{ "factorId": input.factorId }}'
```

### extensionMethod frontend:supabase.authMfa.listFactors
An extension method on the frontend, called as `supabase.authMfa.listFactors`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ all: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; totp: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; phone: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; webauthn?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[]; recovery_code?: { id: string; friendly_name?: string; factor_type: string; status: string; phone?: string; created_at?: string; updated_at?: string; last_challenged_at?: string }[] }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.22.action:
```yaml
kind: call
call: supabase.authMfa.listFactors
input: ${{}}
result: factors
```

### extensionMethod frontend:supabase.authMfa.getAuthenticatorAssuranceLevel
An extension method on the frontend, called as `supabase.authMfa.getAuthenticatorAssuranceLevel`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ currentLevel?: string; nextLevel?: string; currentAuthenticationMethods: { method: string; timestamp: integer }[] }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.26.action:
```yaml
kind: call
call: supabase.authMfa.getAuthenticatorAssuranceLevel
input: ${{}}
result: assurance
```

### extensionMethod frontend:supabase.authPasskey.list
An extension method on the frontend, called as `supabase.authPasskey.list`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ passkeys: { id: string; friendly_name?: string; created_at: string; last_used_at?: string }[] }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-web.yaml at steps.21.action:
```yaml
kind: call
call: supabase.authPasskey.list
input: ${{}}
result: passkeys
```

### extensionMethod frontend:supabase.authPasskey.update
An extension method on the frontend, called as `supabase.authPasskey.update`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ passkeyId: string; friendlyName: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ id: string; friendly_name?: string; created_at: string; last_used_at?: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-web.yaml at steps.22.action:
```yaml
kind: call
call: supabase.authPasskey.update
input: '${{ "passkeyId": input.passkeyId, "friendlyName": "Work laptop" }}'
result: renamedPasskey
```

### extensionMethod frontend:supabase.authPasskey.delete
An extension method on the frontend, called as `supabase.authPasskey.delete`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ passkeyId: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-web.yaml at steps.23.action:
```yaml
kind: call
call: supabase.authPasskey.delete
input: '${{ "passkeyId": input.passkeyId }}'
```

### extensionMethod frontend:supabase.authOauth.getAuthorizationDetails
An extension method on the frontend, called as `supabase.authOauth.getAuthorizationDetails`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ authorizationId: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ authorization_id?: string; redirect_uri?: string; client?: { id: string; name: string; uri?: string; logo_uri?: string }; user?: { id: string; email: string }; scope?: string; redirect_url?: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.28.action:
```yaml
kind: call
call: supabase.authOauth.getAuthorizationDetails
input: '${{ "authorizationId": input.authorizationId }}'
result: authorization
```

### extensionMethod frontend:supabase.authOauth.approveAuthorization
An extension method on the frontend, called as `supabase.authOauth.approveAuthorization`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ authorizationId: string; skipBrowserRedirect?: boolean; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ redirect_url: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.29.action:
```yaml
kind: call
call: supabase.authOauth.approveAuthorization
input: '${{ "authorizationId": input.authorizationId }}'
result: approval
```

### extensionMethod frontend:supabase.authOauth.denyAuthorization
An extension method on the frontend, called as `supabase.authOauth.denyAuthorization`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ authorizationId: string; skipBrowserRedirect?: boolean; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ redirect_url: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.30.action:
```yaml
kind: call
call: supabase.authOauth.denyAuthorization
input: '${{ "authorizationId": input.authorizationId }}'
result: denial
```

### extensionMethod frontend:supabase.authOauth.listGrants
An extension method on the frontend, called as `supabase.authOauth.listGrants`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ grants: { client: { id: string; name: string; uri?: string; logo_uri?: string }; scopes: string[]; granted_at: string }[] }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.31.action:
```yaml
kind: call
call: supabase.authOauth.listGrants
input: ${{}}
result: grants
```

### extensionMethod frontend:supabase.authOauth.revokeGrant
An extension method on the frontend, called as `supabase.authOauth.revokeGrant`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ clientId: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
No fact of the support tables of this target names it.

#### Rules the validators hold it to
(no validator rule names it on its own)

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-extension-supabase-client-android.yaml at steps.32.action:
```yaml
kind: call
call: supabase.authOauth.revokeGrant
input: '${{ "clientId": input.oauthClientId }}'
```

### extensionMethod frontend:supabase.storage.upload
An extension method on the frontend, called as `supabase.storage.upload`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ bucket: string; path: string; data: string; contentType?: string; cacheControl?: string; upsert?: boolean; metadata?: {  }; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ id?: string; path: string; fullPath: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.storage.update
An extension method on the frontend, called as `supabase.storage.update`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ bucket: string; path: string; data: string; contentType?: string; cacheControl?: string; upsert?: boolean; metadata?: {  }; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ id?: string; path: string; fullPath: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.storage.download
An extension method on the frontend, called as `supabase.storage.download`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ bucket: string; path: string; transform?: { width?: integer; height?: integer; resize?: string; quality?: integer; format?: string }; versionId?: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ data: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.storage.remove
An extension method on the frontend, called as `supabase.storage.remove`.

#### Facts
Languages: TypeScript, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ bucket: string; paths: string[]; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ files: { name: string; id?: string; updated_at?: string; created_at?: string; metadata?: {  }; version?: string; archived_at?: string; is_delete_marker?: boolean; is_versioned?: boolean }[] }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.storage.removeVersions
An extension method on the frontend, called as `supabase.storage.removeVersions`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ bucket: string; objects: { path: string; versionId: string }[]; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ files: { name: string; id?: string; updated_at?: string; created_at?: string; metadata?: {  }; version?: string; archived_at?: string; is_delete_marker?: boolean; is_versioned?: boolean }[] }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.storage.move
An extension method on the frontend, called as `supabase.storage.move`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ bucket: string; from: string; to: string; destinationBucket?: string; sourceVersionId?: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ message: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.storage.copy
An extension method on the frontend, called as `supabase.storage.copy`.

#### Facts
Languages: TypeScript, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ bucket: string; from: string; to: string; destinationBucket?: string; sourceVersionId?: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ path: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.storage.list
An extension method on the frontend, called as `supabase.storage.list`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ bucket: string; path?: string; limit?: integer; offset?: integer; sortBy?: { column?: string; order?: string }; search?: string; noncurrentVersions?: string; deleteMarkers?: string; exactMatch?: boolean; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ files: { name: string; id?: string; updated_at?: string; created_at?: string; metadata?: {  }; version?: string; archived_at?: string; is_delete_marker?: boolean; is_versioned?: boolean }[] }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.storage.listV2
An extension method on the frontend, called as `supabase.storage.listV2`.

#### Facts
Languages: TypeScript.

#### Fields
Input: {"kind":"inline","preview":"{ bucket: string; prefix?: string; limit?: integer; cursor?: string; withDelimiter?: boolean; sortBy?: { column: string; order?: string }; noncurrentVersions?: string; deleteMarkers?: string; exactMatch?: boolean; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ objects: { name: string; key?: string; id: string; updated_at: string; created_at: string; metadata?: {  }; version?: string; archived_at?: string; is_delete_marker?: boolean; is_versioned?: boolean }[]; folders: { name: string; key?: string }[]; hasNext: boolean; nextCursor?: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.storage.info
An extension method on the frontend, called as `supabase.storage.info`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ bucket: string; path: string; versionId?: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ id: string; version: string; name: string; bucket_id: string; created_at: string; size?: integer; cache_control?: string; content_type?: string; etag?: string; last_modified?: string; metadata?: {  }; archived_at?: string; is_delete_marker?: boolean; is_versioned?: boolean }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.storage.exists
An extension method on the frontend, called as `supabase.storage.exists`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ bucket: string; path: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ exists: boolean }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.storage.getPublicUrl
An extension method on the frontend, called as `supabase.storage.getPublicUrl`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ bucket: string; path: string; download?: boolean; transform?: { width?: integer; height?: integer; resize?: string; quality?: integer; format?: string }; versionId?: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ publicUrl: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.storage.createSignedUrl
An extension method on the frontend, called as `supabase.storage.createSignedUrl`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ bucket: string; path: string; expiresIn: integer; download?: boolean; transform?: { width?: integer; height?: integer; resize?: string; quality?: integer; format?: string }; versionId?: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ signedUrl: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.storage.createSignedUrls
An extension method on the frontend, called as `supabase.storage.createSignedUrls`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ bucket: string; paths: string[]; expiresIn: integer; download?: boolean; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ urls: { error?: string; path?: string; signedUrl?: string }[] }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.storage.createSignedUploadUrl
An extension method on the frontend, called as `supabase.storage.createSignedUploadUrl`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ bucket: string; path: string; upsert?: boolean; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ signedUrl: string; token: string; path: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.storage.uploadToSignedUrl
An extension method on the frontend, called as `supabase.storage.uploadToSignedUrl`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ bucket: string; path: string; token: string; data: string; contentType?: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ path: string; fullPath: string }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.storage.purgeCache
An extension method on the frontend, called as `supabase.storage.purgeCache`.

#### Facts
Languages: TypeScript, Kotlin.

#### Fields
Input: {"kind":"inline","preview":"{ bucket: string; path: string; transformations?: boolean; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.functions.invoke
An extension method on the frontend, called as `supabase.functions.invoke`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ name: string; body: {  }; headers?: object; method?: string; region?: string; timeout?: integer; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ data: {  } }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.realtime.channel
An extension method on the frontend, called as `supabase.realtime.channel`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ topic: string; broadcast?: { self?: boolean; ack?: boolean }; presence?: { key?: string }; private?: boolean; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"inline","preview":"{ kind: string; value: {…} }"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.realtime.broadcast
An extension method on the frontend, called as `supabase.realtime.broadcast`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ channel: { kind: string; value: {…} }; event: string; payload: {  }; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.realtime.track
An extension method on the frontend, called as `supabase.realtime.track`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ channel: { kind: string; value: {…} }; state: {  }; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.realtime.untrack
An extension method on the frontend, called as `supabase.realtime.untrack`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ channel: { kind: string; value: {…} }; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.realtime.updateAuth
An extension method on the frontend, called as `supabase.realtime.updateAuth`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ channel?: { kind: string; value: {…} }; token?: string; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.realtime.unsubscribe
An extension method on the frontend, called as `supabase.realtime.unsubscribe`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ channel: { kind: string; value: {…} }; config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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

### extensionMethod frontend:supabase.realtime.removeAllChannels
An extension method on the frontend, called as `supabase.realtime.removeAllChannels`.

#### Facts
Languages: TypeScript, Kotlin, Swift.

#### Fields
Input: {"kind":"inline","preview":"{ config?: { url?: string; publishableKey?: string } }"}
Output: {"kind":"void"}

#### What it compiles into
The emitter-derived tables hold no slice group for extension methods: the generator cuts no extension call out of the emit yet.

#### Whether the graph in hand supports it
The graph in hand: frontend, TypeScript.
Refused: Platform "null" supports only "undefined", got "TypeScript"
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
