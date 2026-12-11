---
name: knowledge-every-part-of-an-entity-302679ee
description: "Reference text the PrimeGraph agents load at their start; it is never invoked by hand."
user-invocable: false
---

## Every part of an entity

### entity key
Schema fields that form the key; more than one only where the store allows it

#### Fields
- key: string[], required - Schema fields that form the key; more than one only where the store allows it


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
The whole entity is shown: its `key` compiles together with the rest of it.
##### entity.supabase (Tenants with Memberships, Invoices, InvoiceLines, Articles, TenantCounters (dsl-database-entity-supabase))
DSL:
```
Tenants:
  kind: entity
  key:
    - id
  schema:
    kind: internal
    schema:
      type: object
      required:
        - id
        - slug
        - name
        - createdAt
      properties:
        id:
          type: string
          format: uuid
        slug:
          type: string
        name:
          type: string
        createdAt:
          type: string
          format: date-time
  relations: {}
  defaults:
    id: ${text.uuid()}
    createdAt: ${time.now()}
  fieldAccess: {}
  access:
    create:
      claim: role
      in:
        - admin
    read:
      expression: '${exists("#/Memberships", { "tenantId": doc.id, "userId": auth.uid })}'
    update:
      claim: role
      in:
        - admin
    delete: nobody
  indexes:
    - name: bySlug
      kind: btree
      fields:
        - field: slug
          dir: asc
      unique: true
      driver:
        store: supabase
        method: btree
        where: null
  driver:
    store: supabase
    columnTypes:
      slug: text
      name: text
    grants:
      - role: authenticated
        privileges:
          - select
      - role: service_role
        privileges:
          - select
          - insert
          - update
          - delete
    checks: []
Memberships:
  kind: entity
  key:
    - id
  schema:
    kind: internal
    schema:
      type: object
      required:
        - id
        - tenantId
        - userId
        - role
      properties:
        id:
          type: string
          format: uuid
        tenantId:
          type: string
          format: uuid
        userId:
          type: string
          format: uuid
        role:
          type: string
          enum:
            - viewer
            - editor
            - owner
  relations:
    tenantId:
      kind: ref
      target: '#/Tenants'
      onDelete: cascade
  defaults:
    id: ${text.uuid()}
    role: '"viewer"'
  fieldAccess:
    role:
      read: authenticated
      update:
        claim: role
        in:
          - admin
  access:
    create:
      claim: role
      in:
        - admin
    read:
      owner: userId
    update:
      claim: role
      in:
        - admin
    delete:
      claim: role
      in:
        - admin
  indexes:
    - name: byTenantUser
      kind: btree
      fields:
        - field: tenantId
          dir: asc
        - field: userId
          dir: asc
      unique: true
      driver:
        store: supabase
        method: btree
        where: null
  driver:
    store: supabase
    columnTypes:
      role: text
    grants:
      - role: authenticated
        privileges:
          - select
    checks: []
Invoices:
  kind: entity
  key:
    - id
  schema:
    kind: internal
    schema:
      type: object
      required:
        - id
        - tenantId
        - number
        - status
        - total
        - issuedAt
      properties:
        id:
          type: string
          format: uuid
        tenantId:
          type: string
          format: uuid
        number:
          type: string
        status:
          type: string
          enum:
            - draft
            - issued
            - paid
            - void
        total:
          type: number
        note:
          type: string
          nullable: true
        issuedAt:
          type: string
          format: date-time
  relations:
    tenantId:
      kind: ref
      target: '#/Tenants'
      onDelete: restrict
  defaults:
    id: ${text.uuid()}
    status: '"draft"'
    issuedAt: ${time.now()}
  fieldAccess:
    note:
      read:
        claim: role
        in:
          - billing
      update:
        claim: role
        in:
          - billing
  access:
    create:
      claim: role
      in:
        - billing
    read:
      expression: '${exists("#/Memberships", { "tenantId": doc.tenantId, "userId": auth.uid })}'
    update:
      claim: role
      in:
        - billing
    delete: nobody
  indexes:
    - name: byTenantNumber
      kind: btree
      fields:
        - field: tenantId
          dir: asc
        - field: number
          dir: asc
      unique: true
      driver:
        store: supabase
        method: btree
        where: null
    - name: byTenantIssued
      kind: btree
      fields:
        - field: tenantId
          dir: asc
        - field: issuedAt
          dir: desc
      unique: false
      driver:
        store: supabase
        method: btree
        where:
          field: status
          op: neq
          value: '"void"'
  driver:
    store: supabase
    columnTypes:
      total: numeric(12,2)
      number: text
    grants:
      - role: authenticated
        privileges:
          - select
      - role: service_role
        privileges:
          - select
          - insert
          - update
    checks:
      - name: totalNotNegative
        where:
          field: total
          op: gte
          value: '0'
InvoiceLines:
  kind: entity
  key:
    - id
  schema:
    kind: internal
    schema:
      type: object
      required:
        - id
        - invoiceId
        - sku
        - quantity
        - unitPrice
      properties:
        id:
          type: string
          format: uuid
        invoiceId:
          type: string
          format: uuid
        sku:
          type: string
        quantity:
          type: integer
        unitPrice:
          type: number
  relations:
    invoiceId:
      kind: parent
      target: '#/Invoices'
      onDelete: cascade
  defaults:
    id: ${text.uuid()}
  fieldAccess: {}
  access:
    create:
      claim: role
      in:
        - billing
    read: authenticated
    update:
      claim: role
      in:
        - billing
    delete:
      claim: role
      in:
        - billing
  indexes:
    - name: byInvoiceSku
      kind: btree
      fields:
        - field: invoiceId
          dir: asc
        - field: sku
          dir: asc
      unique: false
      driver:
        store: supabase
        method: btree
        where: null
  driver:
    store: supabase
    columnTypes:
      quantity: integer
    grants:
      - role: authenticated
        privileges:
          - select
    checks:
      - name: quantityPositive
        where:
          field: quantity
          op: gte
          value: '1'
Articles:
  kind: entity
  key:
    - id
  schema:
    kind: internal
    schema:
      type: object
      required:
        - id
        - tenantId
        - title
        - body
        - topics
        - embedding
        - publishedAt
      properties:
        id:
          type: string
          format: uuid
        tenantId:
          type: string
          format: uuid
        title:
          type: string
        body:
          type: string
        topics:
          type: array
          items:
            type: string
        embedding:
          type: array
          items:
            type: number
        createdBy:
          type: string
          nullable: true
        publishedAt:
          type: string
          format: date-time
  relations:
    tenantId:
      kind: ref
      target: '#/Tenants'
      onDelete: cascade
  defaults:
    id: ${text.uuid()}
    topics: '[]'
    embedding: '[]'
    publishedAt: ${time.now()}
  fieldAccess: {}
  access:
    create:
      claim: role
      in:
        - editor
    read: everyone
    update:
      claim: role
      in:
        - editor
    delete:
      claim: role
      in:
        - editor
  indexes:
    - name: byBodyText
      kind: search
      fields:
        - field: body
          dir: asc
      unique: false
      driver:
        store: supabase
        method: gin
        where: null
    - name: byTopics
      kind: btree
      fields:
        - field: topics
          dir: contains
      unique: false
      driver:
        store: supabase
        method: gin
        where: null
    - name: byEmbedding
      kind: vector
      fields:
        - field: embedding
          dir: asc
      unique: false
      driver:
        store: supabase
        method: hnsw
        where: null
  driver:
    store: supabase
    columnTypes:
      body: text
      embedding: vector(1536)
    grants:
      - role: anon
        privileges:
          - select
      - role: authenticated
        privileges:
          - select
      - role: service_role
        privileges:
          - select
          - insert
          - update
          - delete
    checks: []
TenantCounters:
  kind: entity
  key:
    - tenantId
    - year
  schema:
    kind: internal
    schema:
      type: object
      required:
        - tenantId
        - year
        - issued
      properties:
        tenantId:
          type: string
          format: uuid
        year:
          type: integer
        issued:
          type: integer
  relations:
    tenantId:
      kind: ref
      target: '#/Tenants'
      onDelete: cascade
  defaults:
    issued: '0'
  fieldAccess: {}
  access:
    create:
      claim: role
      in:
        - billing
    read:
      claim: role
      in:
        - billing
    update:
      claim: role
      in:
        - billing
    delete: nobody
  indexes: []
  driver:
    store: supabase
    columnTypes:
      year: integer
    grants:
      - role: service_role
        privileges:
          - select
          - insert
          - update
    checks:
      - name: issuedNotNegative
        where:
          field: issued
          op: gte
          value: '0'
```
TypeScript:
```
--- artifacts/sql/dsl_database_entity_supabase_database_v1x0x0/001_schema.sql
create extension if not exists vector with schema extensions;

create schema dsl_database_entity_supabase_database_v1x0x0;

create table dsl_database_entity_supabase_database_v1x0x0.articles (
    id uuid not null default gen_random_uuid(),
    tenant_id uuid not null,
    title text not null,
    body text not null,
    topics jsonb not null default '[]'::jsonb,
    embedding vector(1536) not null,
    created_by text,
    published_at timestamptz not null default now(),
    primary key (id)
);

create table dsl_database_entity_supabase_database_v1x0x0.invoice_lines (
    id uuid not null default gen_random_uuid(),
    invoice_id uuid not null,
    sku text not null,
    quantity integer not null,
    unit_price numeric not null,
    primary key (id)
);

create table dsl_database_entity_supabase_database_v1x0x0.invoices (
    id uuid not null default gen_random_uuid(),
    tenant_id uuid not null,
    number text not null,
    status text not null default 'draft',
    total numeric(12,2) not null,
    note text,
    issued_at timestamptz not null default now(),
    primary key (id),
    constraint invoices_status_enum check (status in ('draft', 'issued', 'paid', 'void'))
);

create table dsl_database_entity_supabase_database_v1x0x0.memberships (
    id uuid not null default gen_random_uuid(),
    tenant_id uuid not null,
    user_id uuid not null,
    role text not null default 'viewer',
    primary key (id),
    constraint memberships_role_enum check (role in ('viewer', 'editor', 'owner'))
);

create table dsl_database_entity_supabase_database_v1x0x0.tenant_counters (
    tenant_id uuid not null,
    year integer not null,
    issued bigint not null default 0,
    primary key (tenant_id, year)
);

create table dsl_database_entity_supabase_database_v1x0x0.tenants (
    id uuid not null default gen_random_uuid(),
    slug text not null,
    name text not null,
    created_at timestamptz not null default now(),
    primary key (id)
);
--- artifacts/sql/dsl_database_entity_supabase_database_v1x0x0/002_indexes.sql
create index articles_by_body_text
    on dsl_database_entity_supabase_database_v1x0x0.articles using gin (to_tsvector('simple', body));

create index articles_by_topics
    on dsl_database_entity_supabase_database_v1x0x0.articles using gin (topics);

create index articles_by_embedding
    on dsl_database_entity_supabase_database_v1x0x0.articles using hnsw (embedding vector_cosine_ops);

create index invoice_lines_by_invoice_sku
    on dsl_database_entity_supabase_database_v1x0x0.invoice_lines using btree (invoice_id asc, sku asc);

create index invoices_by_tenant_issued
    on dsl_database_entity_supabase_database_v1x0x0.invoices using btree (tenant_id asc, issued_at desc)
    where (status <> 'void');
--- artifacts/sql/dsl_database_entity_supabase_database_v1x0x0/003_grants.sql
grant usage on schema dsl_database_entity_supabase_database_v1x0x0 to anon;
grant usage on schema dsl_database_entity_supabase_database_v1x0x0 to authenticated;
grant usage on schema dsl_database_entity_supabase_database_v1x0x0 to service_role;

grant select on dsl_database_entity_supabase_database_v1x0x0.articles to anon;

grant select on dsl_database_entity_supabase_database_v1x0x0.articles to authenticated;

grant select, insert, update, delete on dsl_database_entity_supabase_database_v1x0x0.articles to service_role;

grant select on dsl_database_entity_supabase_database_v1x0x0.invoice_lines to authenticated;

grant select on dsl_database_entity_supabase_database_v1x0x0.invoices to authenticated;

grant select, insert, update on dsl_database_entity_supabase_database_v1x0x0.invoices to service_role;

grant select on dsl_database_entity_supabase_database_v1x0x0.memberships to authenticated;

grant select, insert, update on dsl_database_entity_supabase_database_v1x0x0.tenant_counters to service_role;

grant select on dsl_database_entity_supabase_database_v1x0x0.tenants to authenticated;

grant select, insert, update, delete on dsl_database_entity_supabase_database_v1x0x0.tenants to service_role;
--- artifacts/sql/dsl_database_entity_supabase_database_v1x0x0/004_rls.sql
alter table dsl_database_entity_supabase_database_v1x0x0.articles enable row level security;

create policy articles_select on dsl_database_entity_supabase_database_v1x0x0.articles
    for select
    using (true);

create policy articles_insert on dsl_database_entity_supabase_database_v1x0x0.articles
    for insert
    with check ((auth.jwt() ->> 'role') in ('editor'));

create policy articles_update on dsl_database_entity_supabase_database_v1x0x0.articles
    for update
    using ((auth.jwt() ->> 'role') in ('editor'))
    with check ((auth.jwt() ->> 'role') in ('editor'));

create policy articles_delete on dsl_database_entity_supabase_database_v1x0x0.articles
    for delete
    using ((auth.jwt() ->> 'role') in ('editor'));

alter table dsl_database_entity_supabase_database_v1x0x0.invoice_lines enable row level security;

create policy invoice_lines_select on dsl_database_entity_supabase_database_v1x0x0.invoice_lines
    for select
    using (auth.uid() is not null);

create policy invoice_lines_insert on dsl_database_entity_supabase_database_v1x0x0.invoice_lines
    for insert
    with check ((auth.jwt() ->> 'role') in ('billing'));

create policy invoice_lines_update on dsl_database_entity_supabase_database_v1x0x0.invoice_lines
    for update
    using ((auth.jwt() ->> 'role') in ('billing'))
    with check ((auth.jwt() ->> 'role') in ('billing'));

create policy invoice_lines_delete on dsl_database_entity_supabase_database_v1x0x0.invoice_lines
    for delete
    using ((auth.jwt() ->> 'role') in ('billing'));

alter table dsl_database_entity_supabase_database_v1x0x0.invoices enable row level security;

create policy invoices_select on dsl_database_entity_supabase_database_v1x0x0.invoices
    for select
    using (
        exists (select 1 from dsl_database_entity_supabase_database_v1x0x0.memberships t where t.tenant_id = invoices.tenant_id and t.user_id = auth.uid())
    );

create policy invoices_insert on dsl_database_entity_supabase_database_v1x0x0.invoices
    for insert
    with check ((auth.jwt() ->> 'role') in ('billing'));

create policy invoices_update on dsl_database_entity_supabase_database_v1x0x0.invoices
    for update
    using ((auth.jwt() ->> 'role') in ('billing'))
    with check ((auth.jwt() ->> 'role') in ('billing'));

create policy invoices_delete on dsl_database_entity_supabase_database_v1x0x0.invoices
    for delete
    using (false);

alter table dsl_database_entity_supabase_database_v1x0x0.memberships enable row level security;

create policy memberships_select on dsl_database_entity_supabase_database_v1x0x0.memberships
    for select
    using (auth.uid() = memberships.user_id);

create policy memberships_insert on dsl_database_entity_supabase_database_v1x0x0.memberships
    for insert
    with check ((auth.jwt() ->> 'role') in ('admin'));

create policy memberships_update on dsl_database_entity_supabase_database_v1x0x0.memberships
    for update
    using ((auth.jwt() ->> 'role') in ('admin'))
    with check ((auth.jwt() ->> 'role') in ('admin'));

create policy memberships_delete on dsl_database_entity_supabase_database_v1x0x0.memberships
    for delete
    using ((auth.jwt() ->> 'role') in ('admin'));

alter table dsl_database_entity_supabase_database_v1x0x0.tenant_counters enable row level security;

create policy tenant_counters_select on dsl_database_entity_supabase_database_v1x0x0.tenant_counters
    for select
    using ((auth.jwt() ->> 'role') in ('billing'));

create policy tenant_counters_insert on dsl_database_entity_supabase_database_v1x0x0.tenant_counters
    for insert
    with check ((auth.jwt() ->> 'role') in ('billing'));

create policy tenant_counters_update on dsl_database_entity_supabase_database_v1x0x0.tenant_counters
    for update
    using ((auth.jwt() ->> 'role') in ('billing'))
    with check ((auth.jwt() ->> 'role') in ('billing'));

create policy tenant_counters_delete on dsl_database_entity_supabase_database_v1x0x0.tenant_counters
    for delete
    using (false);

alter table dsl_database_entity_supabase_database_v1x0x0.tenants enable row level security;

create policy tenants_select on dsl_database_entity_supabase_database_v1x0x0.tenants
    for select
    using (
        exists (select 1 from dsl_database_entity_supabase_database_v1x0x0.memberships t where t.tenant_id = tenants.id and t.user_id = auth.uid())
    );

create policy tenants_insert on dsl_database_entity_supabase_database_v1x0x0.tenants
    for insert
    with check ((auth.jwt() ->> 'role') in ('admin'));

create policy tenants_update on dsl_database_entity_supabase_database_v1x0x0.tenants
    for update
    using ((auth.jwt() ->> 'role') in ('admin'))
    with check ((auth.jwt() ->> 'role') in ('admin'));

create policy tenants_delete on dsl_database_entity_supabase_database_v1x0x0.tenants
    for delete
    using (false);
--- artifacts/sql/dsl_database_entity_supabase_database_v1x0x0/005_checks.sql
alter table dsl_database_entity_supabase_database_v1x0x0.invoice_lines
    add constraint invoice_lines_quantity_positive check (quantity >= 1);

alter table dsl_database_entity_supabase_database_v1x0x0.invoices
    add constraint invoices_total_not_negative check (total >= 0);

alter table dsl_database_entity_supabase_database_v1x0x0.tenant_counters
    add constraint tenant_counters_issued_not_negative check (issued >= 0);
--- artifacts/sql/dsl_database_entity_supabase_database_v1x0x0/010_constraints.sql
create unique index invoices_by_tenant_number
    on dsl_database_entity_supabase_database_v1x0x0.invoices using btree (tenant_id asc, number asc);

create unique index memberships_by_tenant_user
    on dsl_database_entity_supabase_database_v1x0x0.memberships using btree (tenant_id asc, user_id asc);

create unique index tenants_by_slug
    on dsl_database_entity_supabase_database_v1x0x0.tenants using btree (slug asc);

alter table dsl_database_entity_supabase_database_v1x0x0.articles
    add constraint articles_tenant_id_fkey
    foreign key (tenant_id) references dsl_database_entity_supabase_database_v1x0x0.tenants (id) on delete cascade;

alter table dsl_database_entity_supabase_database_v1x0x0.invoice_lines
    add constraint invoice_lines_invoice_id_fkey
    foreign key (invoice_id) references dsl_database_entity_supabase_database_v1x0x0.invoices (id) on delete cascade;

alter table dsl_database_entity_supabase_database_v1x0x0.invoices
    add constraint invoices_tenant_id_fkey
    foreign key (tenant_id) references dsl_database_entity_supabase_database_v1x0x0.tenants (id) on delete restrict;

alter table dsl_database_entity_supabase_database_v1x0x0.memberships
    add constraint memberships_tenant_id_fkey
    foreign key (tenant_id) references dsl_database_entity_supabase_database_v1x0x0.tenants (id) on delete cascade;

alter table dsl_database_entity_supabase_database_v1x0x0.tenant_counters
    add constraint tenant_counters_tenant_id_fkey
    foreign key (tenant_id) references dsl_database_entity_supabase_database_v1x0x0.tenants (id) on delete cascade;
--- package.json
  "dependencies": {
    "zod": "<version>"
  }
--- src/database/DslDatabaseEntitySupabaseDatabase/Articles.ts
import { z } from 'zod';

/**
 * @export
 * @interface Articles
 */
export interface Articles {
  /**
   * @type {string}
   * @memberof Articles
   */
  id: string;
  /**
   * @type {string}
   * @memberof Articles
   */
  tenantId: string;
  /**
   * @type {string}
   * @memberof Articles
   */
  title: string;
  /**
   * @type {string}
   * @memberof Articles
   */
  body: string;
  /**
   * @type {Array<string>}
   * @memberof Articles
   */
  topics: Array<string>;
  /**
   * @type {Array<number>}
   * @memberof Articles
   */
  embedding: Array<number>;
  /**
   * @type {string}
   * @memberof Articles
   */
  createdBy?: string | null;
  /**
   * @type {Date}
   * @memberof Articles
   */
  publishedAt: Date;
}

export function ArticlesFromJSON(json: any): Articles {
  return ArticlesFromJSONTyped(json, false);
}

export function ArticlesFromJSONTyped(json: any, ignoreDiscriminator: boolean): Articles {
  if (json == null) {
    return json;
  }
  return {
    'id': ((json['id']).toLowerCase()),
    'tenantId': ((json['tenantId']).toLowerCase()),
    'title': json['title'],
    'body': json['body'],
    'topics': json['topics'],
    'embedding': json['embedding'],
    'createdBy': json['createdBy'],
    'publishedAt': (new Date(json['publishedAt'])),
  };
}

export function ArticlesToJSON(value?: Articles | null): any {
  return ArticlesToJSONTyped(value, false);
}

export function ArticlesToJSONTyped(value?: Articles | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'id': ((value['id']).toLowerCase()),
    'tenantId': ((value['tenantId']).toLowerCase()),
    'title': value['title'],
    'body': value['body'],
    'topics': value['topics'],
    'embedding': value['embedding'],
    ...(value['createdBy'] === undefined ? {} : { 'createdBy': value['createdBy'] }),
    'publishedAt': ((value['publishedAt']).toISOString()),
  };
}

export const schemaOfArticles: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    tenantId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    title: z.string(),
    body: z.string(),
    topics: z.array(z.string()),
    embedding: z.array(z.number()),
    createdBy: z.string().nullable().optional(),
    publishedAt: z.string().datetime({ offset: true }),
  }).strict(),
);

/**
 * Validate a JSON payload against the Articles schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function ArticlesValidate(json: any): Articles {
  schemaOfArticles.parse(json);
  return ArticlesFromJSON(json);
}

/**
 * Check whether a value satisfies the Articles schema.
 */
export function instanceOfArticles(value: any): value is Articles {
  return schemaOfArticles.safeParse(value).success;
}

/**
 * The zero value of Articles: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfArticles(): Articles {
  return {
    id: "00000000-0000-0000-0000-000000000000",
    tenantId: "00000000-0000-0000-0000-000000000000",
    title: "",
    body: "",
    topics: [],
    embedding: [],
    publishedAt: new Date(0),
  };
}
--- src/database/DslDatabaseEntitySupabaseDatabase/InvoiceLines.ts
import { z } from 'zod';

/**
 * @export
 * @interface InvoiceLines
 */
export interface InvoiceLines {
  /**
   * @type {string}
   * @memberof InvoiceLines
   */
  id: string;
  /**
   * @type {string}
   * @memberof InvoiceLines
   */
  invoiceId: string;
  /**
   * @type {string}
   * @memberof InvoiceLines
   */
  sku: string;
  /**
   * @type {number}
   * @memberof InvoiceLines
   */
  quantity: number;
  /**
   * @type {number}
   * @memberof InvoiceLines
   */
  unitPrice: number;
}

export function InvoiceLinesFromJSON(json: any): InvoiceLines {
  return InvoiceLinesFromJSONTyped(json, false);
}

export function InvoiceLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): InvoiceLines {
  if (json == null) {
    return json;
  }
  return {
    'id': ((json['id']).toLowerCase()),
    'invoiceId': ((json['invoiceId']).toLowerCase()),
    'sku': json['sku'],
    'quantity': json['quantity'],
    'unitPrice': json['unitPrice'],
  };
}

export function InvoiceLinesToJSON(value?: InvoiceLines | null): any {
  return InvoiceLinesToJSONTyped(value, false);
}

export function InvoiceLinesToJSONTyped(value?: InvoiceLines | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'id': ((value['id']).toLowerCase()),
    'invoiceId': ((value['invoiceId']).toLowerCase()),
    'sku': value['sku'],
    'quantity': value['quantity'],
    'unitPrice': value['unitPrice'],
  };
}

export const schemaOfInvoiceLines: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    invoiceId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    sku: z.string(),
    quantity: z.number().int(),
    unitPrice: z.number(),
  }).strict(),
);

/**
 * Validate a JSON payload against the InvoiceLines schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function InvoiceLinesValidate(json: any): InvoiceLines {
  schemaOfInvoiceLines.parse(json);
  return InvoiceLinesFromJSON(json);
}

/**
 * Check whether a value satisfies the InvoiceLines schema.
 */
export function instanceOfInvoiceLines(value: any): value is InvoiceLines {
  return schemaOfInvoiceLines.safeParse(value).success;
}

/**
 * The zero value of InvoiceLines: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfInvoiceLines(): InvoiceLines {
  return {
    id: "00000000-0000-0000-0000-000000000000",
    invoiceId: "00000000-0000-0000-0000-000000000000",
    sku: "",
    quantity: 0,
    unitPrice: 0,
  };
}
--- src/database/DslDatabaseEntitySupabaseDatabase/Invoices.ts
import { z } from 'zod';

/**
 * @export
 * @interface Invoices
 */
export interface Invoices {
  /**
   * @type {string}
   * @memberof Invoices
   */
  id: string;
  /**
   * @type {string}
   * @memberof Invoices
   */
  tenantId: string;
  /**
   * @type {string}
   * @memberof Invoices
   */
  number: string;
  /**
   * @type {InvoicesStatusEnum}
   * @memberof Invoices
   */
  status: InvoicesStatusEnum;
  /**
   * @type {number}
   * @memberof Invoices
   */
  total: number;
  /**
   * @type {string}
   * @memberof Invoices
   */
  note?: string | null;
  /**
   * @type {Date}
   * @memberof Invoices
   */
  issuedAt: Date;
}

export function InvoicesFromJSON(json: any): Invoices {
  return InvoicesFromJSONTyped(json, false);
}

export function InvoicesFromJSONTyped(json: any, ignoreDiscriminator: boolean): Invoices {
  if (json == null) {
    return json;
  }
  return {
    'id': ((json['id']).toLowerCase()),
    'tenantId': ((json['tenantId']).toLowerCase()),
    'number': json['number'],
    'status': InvoicesStatusEnumFromJSON(json['status']),
    'total': json['total'],
    'note': json['note'],
    'issuedAt': (new Date(json['issuedAt'])),
  };
}

export function InvoicesToJSON(value?: Invoices | null): any {
  return InvoicesToJSONTyped(value, false);
}

export function InvoicesToJSONTyped(value?: Invoices | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'id': ((value['id']).toLowerCase()),
    'tenantId': ((value['tenantId']).toLowerCase()),
    'number': value['number'],
    'status': InvoicesStatusEnumToJSON(value['status']),
    'total': value['total'],
    ...(value['note'] === undefined ? {} : { 'note': value['note'] }),
    'issuedAt': ((value['issuedAt']).toISOString()),
  };
}

export const schemaOfInvoices: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    tenantId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    number: z.string(),
    status: z.enum(["draft", "issued", "paid", "void"]),
    total: z.number(),
    note: z.string().nullable().optional(),
    issuedAt: z.string().datetime({ offset: true }),
  }).strict(),
);

/**
 * Validate a JSON payload against the Invoices schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function InvoicesValidate(json: any): Invoices {
  schemaOfInvoices.parse(json);
  return InvoicesFromJSON(json);
}

/**
 * Check whether a value satisfies the Invoices schema.
 */
export function instanceOfInvoices(value: any): value is Invoices {
  return schemaOfInvoices.safeParse(value).success;
}

/**
 * @export
 */
export const InvoicesStatusEnum = {
  Draft: 'draft',
  Issued: 'issued',
  Paid: 'paid',
  Void: 'void'
} as const;
export type InvoicesStatusEnum = typeof InvoicesStatusEnum[keyof typeof InvoicesStatusEnum];


export function InvoicesStatusEnumFromJSON(json: any): InvoicesStatusEnum {
  return InvoicesStatusEnumFromJSONTyped(json, false);
}

export function InvoicesStatusEnumFromJSONTyped(json: any, ignoreDiscriminator: boolean): InvoicesStatusEnum {
  return json as InvoicesStatusEnum;
}


export function InvoicesStatusEnumToJSON(value?: InvoicesStatusEnum | null): any {
  return value as any;
}

export function InvoicesStatusEnumToJSONTyped(value: any, ignoreDiscriminator: boolean): InvoicesStatusEnum {
  return value as InvoicesStatusEnum;
}


export const schemaOfInvoicesStatusEnum: import('zod').ZodType = z.lazy(() =>
  z.enum(["draft", "issued", "paid", "void"]),
);

/**
 * Validate a JSON payload against the InvoicesStatusEnum schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function InvoicesStatusEnumValidate(json: any): InvoicesStatusEnum {
  schemaOfInvoicesStatusEnum.parse(json);
  return InvoicesStatusEnumFromJSON(json);
}

/**
 * Check whether a value satisfies the InvoicesStatusEnum schema.
 */
export function instanceOfInvoicesStatusEnum(value: any): value is InvoicesStatusEnum {
  return schemaOfInvoicesStatusEnum.safeParse(value).success;
}

/**
 * The zero value of Invoices: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfInvoices(): Invoices {
  return {
    id: "00000000-0000-0000-0000-000000000000",
    tenantId: "00000000-0000-0000-0000-000000000000",
    number: "",
    status: "draft",
    total: 0,
    issuedAt: new Date(0),
  };
}
--- src/database/DslDatabaseEntitySupabaseDatabase/Memberships.ts
import { z } from 'zod';

/**
 * @export
 * @interface Memberships
 */
export interface Memberships {
  /**
   * @type {string}
   * @memberof Memberships
   */
  id: string;
  /**
   * @type {string}
   * @memberof Memberships
   */
  tenantId: string;
  /**
   * @type {string}
   * @memberof Memberships
   */
  userId: string;
  /**
   * @type {MembershipsRoleEnum}
   * @memberof Memberships
   */
  role: MembershipsRoleEnum;
}

export function MembershipsFromJSON(json: any): Memberships {
  return MembershipsFromJSONTyped(json, false);
}

export function MembershipsFromJSONTyped(json: any, ignoreDiscriminator: boolean): Memberships {
  if (json == null) {
    return json;
  }
  return {
    'id': ((json['id']).toLowerCase()),
    'tenantId': ((json['tenantId']).toLowerCase()),
    'userId': ((json['userId']).toLowerCase()),
    'role': MembershipsRoleEnumFromJSON(json['role']),
  };
}

export function MembershipsToJSON(value?: Memberships | null): any {
  return MembershipsToJSONTyped(value, false);
}

export function MembershipsToJSONTyped(value?: Memberships | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'id': ((value['id']).toLowerCase()),
    'tenantId': ((value['tenantId']).toLowerCase()),
    'userId': ((value['userId']).toLowerCase()),
    'role': MembershipsRoleEnumToJSON(value['role']),
  };
}

export const schemaOfMemberships: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    tenantId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    userId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    role: z.enum(["viewer", "editor", "owner"]),
  }).strict(),
);

/**
 * Validate a JSON payload against the Memberships schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function MembershipsValidate(json: any): Memberships {
  schemaOfMemberships.parse(json);
  return MembershipsFromJSON(json);
}

/**
 * Check whether a value satisfies the Memberships schema.
 */
export function instanceOfMemberships(value: any): value is Memberships {
  return schemaOfMemberships.safeParse(value).success;
}

/**
 * @export
 */
export const MembershipsRoleEnum = {
  Viewer: 'viewer',
  Editor: 'editor',
  Owner: 'owner'
} as const;
export type MembershipsRoleEnum = typeof MembershipsRoleEnum[keyof typeof MembershipsRoleEnum];


export function MembershipsRoleEnumFromJSON(json: any): MembershipsRoleEnum {
  return MembershipsRoleEnumFromJSONTyped(json, false);
}

export function MembershipsRoleEnumFromJSONTyped(json: any, ignoreDiscriminator: boolean): MembershipsRoleEnum {
  return json as MembershipsRoleEnum;
}


export function MembershipsRoleEnumToJSON(value?: MembershipsRoleEnum | null): any {
  return value as any;
}

export function MembershipsRoleEnumToJSONTyped(value: any, ignoreDiscriminator: boolean): MembershipsRoleEnum {
  return value as MembershipsRoleEnum;
}


export const schemaOfMembershipsRoleEnum: import('zod').ZodType = z.lazy(() =>
  z.enum(["viewer", "editor", "owner"]),
);

/**
 * Validate a JSON payload against the MembershipsRoleEnum schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function MembershipsRoleEnumValidate(json: any): MembershipsRoleEnum {
  schemaOfMembershipsRoleEnum.parse(json);
  return MembershipsRoleEnumFromJSON(json);
}

/**
 * Check whether a value satisfies the MembershipsRoleEnum schema.
 */
export function instanceOfMembershipsRoleEnum(value: any): value is MembershipsRoleEnum {
  return schemaOfMembershipsRoleEnum.safeParse(value).success;
}

/**
 * The zero value of Memberships: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfMemberships(): Memberships {
  return {
    id: "00000000-0000-0000-0000-000000000000",
    tenantId: "00000000-0000-0000-0000-000000000000",
    userId: "00000000-0000-0000-0000-000000000000",
    role: "viewer",
  };
}
--- src/database/DslDatabaseEntitySupabaseDatabase/TenantCounters.ts
import { z } from 'zod';

/**
 * @export
 * @interface TenantCounters
 */
export interface TenantCounters {
  /**
   * @type {string}
   * @memberof TenantCounters
   */
  tenantId: string;
  /**
   * @type {number}
   * @memberof TenantCounters
   */
  year: number;
  /**
   * @type {number}
   * @memberof TenantCounters
   */
  issued: number;
}

export function TenantCountersFromJSON(json: any): TenantCounters {
  return TenantCountersFromJSONTyped(json, false);
}

export function TenantCountersFromJSONTyped(json: any, ignoreDiscriminator: boolean): TenantCounters {
  if (json == null) {
    return json;
  }
  return {
    'tenantId': ((json['tenantId']).toLowerCase()),
    'year': json['year'],
    'issued': json['issued'],
  };
}

export function TenantCountersToJSON(value?: TenantCounters | null): any {
  return TenantCountersToJSONTyped(value, false);
}

export function TenantCountersToJSONTyped(value?: TenantCounters | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'tenantId': ((value['tenantId']).toLowerCase()),
    'year': value['year'],
    'issued': value['issued'],
  };
}

export const schemaOfTenantCounters: import('zod').ZodType = z.lazy(() =>
  z.object({
    tenantId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    year: z.number().int(),
    issued: z.number().int(),
  }).strict(),
);

/**
 * Validate a JSON payload against the TenantCounters schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function TenantCountersValidate(json: any): TenantCounters {
  schemaOfTenantCounters.parse(json);
  return TenantCountersFromJSON(json);
}

/**
 * Check whether a value satisfies the TenantCounters schema.
 */
export function instanceOfTenantCounters(value: any): value is TenantCounters {
  return schemaOfTenantCounters.safeParse(value).success;
}

/**
 * The zero value of TenantCounters: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfTenantCounters(): TenantCounters {
  return {
    tenantId: "00000000-0000-0000-0000-000000000000",
    year: 0,
    issued: 0,
  };
}
--- src/database/DslDatabaseEntitySupabaseDatabase/Tenants.ts
import { z } from 'zod';

/**
 * @export
 * @interface Tenants
 */
export interface Tenants {
  /**
   * @type {string}
   * @memberof Tenants
   */
  id: string;
  /**
   * @type {string}
   * @memberof Tenants
   */
  slug: string;
  /**
   * @type {string}
   * @memberof Tenants
   */
  name: string;
  /**
   * @type {Date}
   * @memberof Tenants
   */
  createdAt: Date;
}

export function TenantsFromJSON(json: any): Tenants {
  return TenantsFromJSONTyped(json, false);
}

export function TenantsFromJSONTyped(json: any, ignoreDiscriminator: boolean): Tenants {
  if (json == null) {
    return json;
  }
  return {
    'id': ((json['id']).toLowerCase()),
    'slug': json['slug'],
    'name': json['name'],
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function TenantsToJSON(value?: Tenants | null): any {
  return TenantsToJSONTyped(value, false);
}

export function TenantsToJSONTyped(value?: Tenants | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'id': ((value['id']).toLowerCase()),
    'slug': value['slug'],
    'name': value['name'],
    'createdAt': ((value['createdAt']).toISOString()),
  };
}

export const schemaOfTenants: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    slug: z.string(),
    name: z.string(),
    createdAt: z.string().datetime({ offset: true }),
  }).strict(),
);

/**
 * Validate a JSON payload against the Tenants schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function TenantsValidate(json: any): Tenants {
  schemaOfTenants.parse(json);
  return TenantsFromJSON(json);
}

/**
 * Check whether a value satisfies the Tenants schema.
 */
export function instanceOfTenants(value: any): value is Tenants {
  return schemaOfTenants.safeParse(value).success;
}

/**
 * The zero value of Tenants: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfTenants(): Tenants {
  return {
    id: "00000000-0000-0000-0000-000000000000",
    slug: "",
    name: "",
    createdAt: new Date(0),
  };
}
--- src/database/DslDatabaseEntitySupabaseDatabase/index.ts
export * from './Articles.ts';
export * from './InvoiceLines.ts';
export * from './Invoices.ts';
export * from './Memberships.ts';
export * from './TenantCounters.ts';
export * from './Tenants.ts';
```
Imports: import { z } from 'zod';
##### entity.supabase (Memberships with Tenants, Invoices, InvoiceLines, Articles, TenantCounters (dsl-database-entity-supabase))
DSL:
```
Tenants:
  kind: entity
  key:
    - id
  schema:
    kind: internal
    schema:
      type: object
      required:
        - id
        - slug
        - name
        - createdAt
      properties:
        id:
          type: string
          format: uuid
        slug:
          type: string
        name:
          type: string
        createdAt:
          type: string
          format: date-time
  relations: {}
  defaults:
    id: ${text.uuid()}
    createdAt: ${time.now()}
  fieldAccess: {}
  access:
    create:
      claim: role
      in:
        - admin
    read:
      expression: '${exists("#/Memberships", { "tenantId": doc.id, "userId": auth.uid })}'
    update:
      claim: role
      in:
        - admin
    delete: nobody
  indexes:
    - name: bySlug
      kind: btree
      fields:
        - field: slug
          dir: asc
      unique: true
      driver:
        store: supabase
        method: btree
        where: null
  driver:
    store: supabase
    columnTypes:
      slug: text
      name: text
    grants:
      - role: authenticated
        privileges:
          - select
      - role: service_role
        privileges:
          - select
          - insert
          - update
          - delete
    checks: []
Memberships:
  kind: entity
  key:
    - id
  schema:
    kind: internal
    schema:
      type: object
      required:
        - id
        - tenantId
        - userId
        - role
      properties:
        id:
          type: string
          format: uuid
        tenantId:
          type: string
          format: uuid
        userId:
          type: string
          format: uuid
        role:
          type: string
          enum:
            - viewer
            - editor
            - owner
  relations:
    tenantId:
      kind: ref
      target: '#/Tenants'
      onDelete: cascade
  defaults:
    id: ${text.uuid()}
    role: '"viewer"'
  fieldAccess:
    role:
      read: authenticated
      update:
        claim: role
        in:
          - admin
  access:
    create:
      claim: role
      in:
        - admin
    read:
      owner: userId
    update:
      claim: role
      in:
        - admin
    delete:
      claim: role
      in:
        - admin
  indexes:
    - name: byTenantUser
      kind: btree
      fields:
        - field: tenantId
          dir: asc
        - field: userId
          dir: asc
      unique: true
      driver:
        store: supabase
        method: btree
        where: null
  driver:
    store: supabase
    columnTypes:
      role: text
    grants:
      - role: authenticated
        privileges:
          - select
    checks: []
Invoices:
  kind: entity
  key:
    - id
  schema:
    kind: internal
    schema:
      type: object
      required:
        - id
        - tenantId
        - number
        - status
        - total
        - issuedAt
      properties:
        id:
          type: string
          format: uuid
        tenantId:
          type: string
          format: uuid
        number:
          type: string
        status:
          type: string
          enum:
            - draft
            - issued
            - paid
            - void
        total:
          type: number
        note:
          type: string
          nullable: true
        issuedAt:
          type: string
          format: date-time
  relations:
    tenantId:
      kind: ref
      target: '#/Tenants'
      onDelete: restrict
  defaults:
    id: ${text.uuid()}
    status: '"draft"'
    issuedAt: ${time.now()}
  fieldAccess:
    note:
      read:
        claim: role
        in:
          - billing
      update:
        claim: role
        in:
          - billing
  access:
    create:
      claim: role
      in:
        - billing
    read:
      expression: '${exists("#/Memberships", { "tenantId": doc.tenantId, "userId": auth.uid })}'
    update:
      claim: role
      in:
        - billing
    delete: nobody
  indexes:
    - name: byTenantNumber
      kind: btree
      fields:
        - field: tenantId
          dir: asc
        - field: number
          dir: asc
      unique: true
      driver:
        store: supabase
        method: btree
        where: null
    - name: byTenantIssued
      kind: btree
      fields:
        - field: tenantId
          dir: asc
        - field: issuedAt
          dir: desc
      unique: false
      driver:
        store: supabase
        method: btree
        where:
          field: status
          op: neq
          value: '"void"'
  driver:
    store: supabase
    columnTypes:
      total: numeric(12,2)
      number: text
    grants:
      - role: authenticated
        privileges:
          - select
      - role: service_role
        privileges:
          - select
          - insert
          - update
    checks:
      - name: totalNotNegative
        where:
          field: total
          op: gte
          value: '0'
InvoiceLines:
  kind: entity
  key:
    - id
  schema:
    kind: internal
    schema:
      type: object
      required:
        - id
        - invoiceId
        - sku
        - quantity
        - unitPrice
      properties:
        id:
          type: string
          format: uuid
        invoiceId:
          type: string
          format: uuid
        sku:
          type: string
        quantity:
          type: integer
        unitPrice:
          type: number
  relations:
    invoiceId:
      kind: parent
      target: '#/Invoices'
      onDelete: cascade
  defaults:
    id: ${text.uuid()}
  fieldAccess: {}
  access:
    create:
      claim: role
      in:
        - billing
    read: authenticated
    update:
      claim: role
      in:
        - billing
    delete:
      claim: role
      in:
        - billing
  indexes:
    - name: byInvoiceSku
      kind: btree
      fields:
        - field: invoiceId
          dir: asc
        - field: sku
          dir: asc
      unique: false
      driver:
        store: supabase
        method: btree
        where: null
  driver:
    store: supabase
    columnTypes:
      quantity: integer
    grants:
      - role: authenticated
        privileges:
          - select
    checks:
      - name: quantityPositive
        where:
          field: quantity
          op: gte
          value: '1'
Articles:
  kind: entity
  key:
    - id
  schema:
    kind: internal
    schema:
      type: object
      required:
        - id
        - tenantId
        - title
        - body
        - topics
        - embedding
        - publishedAt
      properties:
        id:
          type: string
          format: uuid
        tenantId:
          type: string
          format: uuid
        title:
          type: string
        body:
          type: string
        topics:
          type: array
          items:
            type: string
        embedding:
          type: array
          items:
            type: number
        createdBy:
          type: string
          nullable: true
        publishedAt:
          type: string
          format: date-time
  relations:
    tenantId:
      kind: ref
      target: '#/Tenants'
      onDelete: cascade
  defaults:
    id: ${text.uuid()}
    topics: '[]'
    embedding: '[]'
    publishedAt: ${time.now()}
  fieldAccess: {}
  access:
    create:
      claim: role
      in:
        - editor
    read: everyone
    update:
      claim: role
      in:
        - editor
    delete:
      claim: role
      in:
        - editor
  indexes:
    - name: byBodyText
      kind: search
      fields:
        - field: body
          dir: asc
      unique: false
      driver:
        store: supabase
        method: gin
        where: null
    - name: byTopics
      kind: btree
      fields:
        - field: topics
          dir: contains
      unique: false
      driver:
        store: supabase
        method: gin
        where: null
    - name: byEmbedding
      kind: vector
      fields:
        - field: embedding
          dir: asc
      unique: false
      driver:
        store: supabase
        method: hnsw
        where: null
  driver:
    store: supabase
    columnTypes:
      body: text
      embedding: vector(1536)
    grants:
      - role: anon
        privileges:
          - select
      - role: authenticated
        privileges:
          - select
      - role: service_role
        privileges:
          - select
          - insert
          - update
          - delete
    checks: []
TenantCounters:
  kind: entity
  key:
    - tenantId
    - year
  schema:
    kind: internal
    schema:
      type: object
      required:
        - tenantId
        - year
        - issued
      properties:
        tenantId:
          type: string
          format: uuid
        year:
          type: integer
        issued:
          type: integer
  relations:
    tenantId:
      kind: ref
      target: '#/Tenants'
      onDelete: cascade
  defaults:
    issued: '0'
  fieldAccess: {}
  access:
    create:
      claim: role
      in:
        - billing
    read:
      claim: role
      in:
        - billing
    update:
      claim: role
      in:
        - billing
    delete: nobody
  indexes: []
  driver:
    store: supabase
    columnTypes:
      year: integer
    grants:
      - role: service_role
        privileges:
          - select
          - insert
          - update
    checks:
      - name: issuedNotNegative
        where:
          field: issued
          op: gte
          value: '0'
```
TypeScript:
```
--- artifacts/sql/dsl_database_entity_supabase_database_v1x0x0/001_schema.sql
create extension if not exists vector with schema extensions;

create schema dsl_database_entity_supabase_database_v1x0x0;

create table dsl_database_entity_supabase_database_v1x0x0.articles (
    id uuid not null default gen_random_uuid(),
    tenant_id uuid not null,
    title text not null,
    body text not null,
    topics jsonb not null default '[]'::jsonb,
    embedding vector(1536) not null,
    created_by text,
    published_at timestamptz not null default now(),
    primary key (id)
);

create table dsl_database_entity_supabase_database_v1x0x0.invoice_lines (
    id uuid not null default gen_random_uuid(),
    invoice_id uuid not null,
    sku text not null,
    quantity integer not null,
    unit_price numeric not null,
    primary key (id)
);

create table dsl_database_entity_supabase_database_v1x0x0.invoices (
    id uuid not null default gen_random_uuid(),
    tenant_id uuid not null,
    number text not null,
    status text not null default 'draft',
    total numeric(12,2) not null,
    note text,
    issued_at timestamptz not null default now(),
    primary key (id),
    constraint invoices_status_enum check (status in ('draft', 'issued', 'paid', 'void'))
);

create table dsl_database_entity_supabase_database_v1x0x0.memberships (
    id uuid not null default gen_random_uuid(),
    tenant_id uuid not null,
    user_id uuid not null,
    role text not null default 'viewer',
    primary key (id),
    constraint memberships_role_enum check (role in ('viewer', 'editor', 'owner'))
);

create table dsl_database_entity_supabase_database_v1x0x0.tenant_counters (
    tenant_id uuid not null,
    year integer not null,
    issued bigint not null default 0,
    primary key (tenant_id, year)
);

create table dsl_database_entity_supabase_database_v1x0x0.tenants (
    id uuid not null default gen_random_uuid(),
    slug text not null,
    name text not null,
    created_at timestamptz not null default now(),
    primary key (id)
);
--- artifacts/sql/dsl_database_entity_supabase_database_v1x0x0/002_indexes.sql
create index articles_by_body_text
    on dsl_database_entity_supabase_database_v1x0x0.articles using gin (to_tsvector('simple', body));

create index articles_by_topics
    on dsl_database_entity_supabase_database_v1x0x0.articles using gin (topics);

create index articles_by_embedding
    on dsl_database_entity_supabase_database_v1x0x0.articles using hnsw (embedding vector_cosine_ops);

create index invoice_lines_by_invoice_sku
    on dsl_database_entity_supabase_database_v1x0x0.invoice_lines using btree (invoice_id asc, sku asc);

create index invoices_by_tenant_issued
    on dsl_database_entity_supabase_database_v1x0x0.invoices using btree (tenant_id asc, issued_at desc)
    where (status <> 'void');
--- artifacts/sql/dsl_database_entity_supabase_database_v1x0x0/003_grants.sql
grant usage on schema dsl_database_entity_supabase_database_v1x0x0 to anon;
grant usage on schema dsl_database_entity_supabase_database_v1x0x0 to authenticated;
grant usage on schema dsl_database_entity_supabase_database_v1x0x0 to service_role;

grant select on dsl_database_entity_supabase_database_v1x0x0.articles to anon;

grant select on dsl_database_entity_supabase_database_v1x0x0.articles to authenticated;

grant select, insert, update, delete on dsl_database_entity_supabase_database_v1x0x0.articles to service_role;

grant select on dsl_database_entity_supabase_database_v1x0x0.invoice_lines to authenticated;

grant select on dsl_database_entity_supabase_database_v1x0x0.invoices to authenticated;

grant select, insert, update on dsl_database_entity_supabase_database_v1x0x0.invoices to service_role;

grant select on dsl_database_entity_supabase_database_v1x0x0.memberships to authenticated;

grant select, insert, update on dsl_database_entity_supabase_database_v1x0x0.tenant_counters to service_role;

grant select on dsl_database_entity_supabase_database_v1x0x0.tenants to authenticated;

grant select, insert, update, delete on dsl_database_entity_supabase_database_v1x0x0.tenants to service_role;
--- artifacts/sql/dsl_database_entity_supabase_database_v1x0x0/004_rls.sql
alter table dsl_database_entity_supabase_database_v1x0x0.articles enable row level security;

create policy articles_select on dsl_database_entity_supabase_database_v1x0x0.articles
    for select
    using (true);

create policy articles_insert on dsl_database_entity_supabase_database_v1x0x0.articles
    for insert
    with check ((auth.jwt() ->> 'role') in ('editor'));

create policy articles_update on dsl_database_entity_supabase_database_v1x0x0.articles
    for update
    using ((auth.jwt() ->> 'role') in ('editor'))
    with check ((auth.jwt() ->> 'role') in ('editor'));

create policy articles_delete on dsl_database_entity_supabase_database_v1x0x0.articles
    for delete
    using ((auth.jwt() ->> 'role') in ('editor'));

alter table dsl_database_entity_supabase_database_v1x0x0.invoice_lines enable row level security;

create policy invoice_lines_select on dsl_database_entity_supabase_database_v1x0x0.invoice_lines
    for select
    using (auth.uid() is not null);

create policy invoice_lines_insert on dsl_database_entity_supabase_database_v1x0x0.invoice_lines
    for insert
    with check ((auth.jwt() ->> 'role') in ('billing'));

create policy invoice_lines_update on dsl_database_entity_supabase_database_v1x0x0.invoice_lines
    for update
    using ((auth.jwt() ->> 'role') in ('billing'))
    with check ((auth.jwt() ->> 'role') in ('billing'));

create policy invoice_lines_delete on dsl_database_entity_supabase_database_v1x0x0.invoice_lines
    for delete
    using ((auth.jwt() ->> 'role') in ('billing'));

alter table dsl_database_entity_supabase_database_v1x0x0.invoices enable row level security;

create policy invoices_select on dsl_database_entity_supabase_database_v1x0x0.invoices
    for select
    using (
        exists (select 1 from dsl_database_entity_supabase_database_v1x0x0.memberships t where t.tenant_id = invoices.tenant_id and t.user_id = auth.uid())
    );

create policy invoices_insert on dsl_database_entity_supabase_database_v1x0x0.invoices
    for insert
    with check ((auth.jwt() ->> 'role') in ('billing'));

create policy invoices_update on dsl_database_entity_supabase_database_v1x0x0.invoices
    for update
    using ((auth.jwt() ->> 'role') in ('billing'))
    with check ((auth.jwt() ->> 'role') in ('billing'));

create policy invoices_delete on dsl_database_entity_supabase_database_v1x0x0.invoices
    for delete
    using (false);

alter table dsl_database_entity_supabase_database_v1x0x0.memberships enable row level security;

create policy memberships_select on dsl_database_entity_supabase_database_v1x0x0.memberships
    for select
    using (auth.uid() = memberships.user_id);

create policy memberships_insert on dsl_database_entity_supabase_database_v1x0x0.memberships
    for insert
    with check ((auth.jwt() ->> 'role') in ('admin'));

create policy memberships_update on dsl_database_entity_supabase_database_v1x0x0.memberships
    for update
    using ((auth.jwt() ->> 'role') in ('admin'))
    with check ((auth.jwt() ->> 'role') in ('admin'));

create policy memberships_delete on dsl_database_entity_supabase_database_v1x0x0.memberships
    for delete
    using ((auth.jwt() ->> 'role') in ('admin'));

alter table dsl_database_entity_supabase_database_v1x0x0.tenant_counters enable row level security;

create policy tenant_counters_select on dsl_database_entity_supabase_database_v1x0x0.tenant_counters
    for select
    using ((auth.jwt() ->> 'role') in ('billing'));

create policy tenant_counters_insert on dsl_database_entity_supabase_database_v1x0x0.tenant_counters
    for insert
    with check ((auth.jwt() ->> 'role') in ('billing'));

create policy tenant_counters_update on dsl_database_entity_supabase_database_v1x0x0.tenant_counters
    for update
    using ((auth.jwt() ->> 'role') in ('billing'))
    with check ((auth.jwt() ->> 'role') in ('billing'));

create policy tenant_counters_delete on dsl_database_entity_supabase_database_v1x0x0.tenant_counters
    for delete
    using (false);

alter table dsl_database_entity_supabase_database_v1x0x0.tenants enable row level security;

create policy tenants_select on dsl_database_entity_supabase_database_v1x0x0.tenants
    for select
    using (
        exists (select 1 from dsl_database_entity_supabase_database_v1x0x0.memberships t where t.tenant_id = tenants.id and t.user_id = auth.uid())
    );

create policy tenants_insert on dsl_database_entity_supabase_database_v1x0x0.tenants
    for insert
    with check ((auth.jwt() ->> 'role') in ('admin'));

create policy tenants_update on dsl_database_entity_supabase_database_v1x0x0.tenants
    for update
    using ((auth.jwt() ->> 'role') in ('admin'))
    with check ((auth.jwt() ->> 'role') in ('admin'));

create policy tenants_delete on dsl_database_entity_supabase_database_v1x0x0.tenants
    for delete
    using (false);
--- artifacts/sql/dsl_database_entity_supabase_database_v1x0x0/005_checks.sql
alter table dsl_database_entity_supabase_database_v1x0x0.invoice_lines
    add constraint invoice_lines_quantity_positive check (quantity >= 1);

alter table dsl_database_entity_supabase_database_v1x0x0.invoices
    add constraint invoices_total_not_negative check (total >= 0);

alter table dsl_database_entity_supabase_database_v1x0x0.tenant_counters
    add constraint tenant_counters_issued_not_negative check (issued >= 0);
--- artifacts/sql/dsl_database_entity_supabase_database_v1x0x0/010_constraints.sql
create unique index invoices_by_tenant_number
    on dsl_database_entity_supabase_database_v1x0x0.invoices using btree (tenant_id asc, number asc);

create unique index memberships_by_tenant_user
    on dsl_database_entity_supabase_database_v1x0x0.memberships using btree (tenant_id asc, user_id asc);

create unique index tenants_by_slug
    on dsl_database_entity_supabase_database_v1x0x0.tenants using btree (slug asc);

alter table dsl_database_entity_supabase_database_v1x0x0.articles
    add constraint articles_tenant_id_fkey
    foreign key (tenant_id) references dsl_database_entity_supabase_database_v1x0x0.tenants (id) on delete cascade;

alter table dsl_database_entity_supabase_database_v1x0x0.invoice_lines
    add constraint invoice_lines_invoice_id_fkey
    foreign key (invoice_id) references dsl_database_entity_supabase_database_v1x0x0.invoices (id) on delete cascade;

alter table dsl_database_entity_supabase_database_v1x0x0.invoices
    add constraint invoices_tenant_id_fkey
    foreign key (tenant_id) references dsl_database_entity_supabase_database_v1x0x0.tenants (id) on delete restrict;

alter table dsl_database_entity_supabase_database_v1x0x0.memberships
    add constraint memberships_tenant_id_fkey
    foreign key (tenant_id) references dsl_database_entity_supabase_database_v1x0x0.tenants (id) on delete cascade;

alter table dsl_database_entity_supabase_database_v1x0x0.tenant_counters
    add constraint tenant_counters_tenant_id_fkey
    foreign key (tenant_id) references dsl_database_entity_supabase_database_v1x0x0.tenants (id) on delete cascade;
--- package.json
  "dependencies": {
    "zod": "<version>"
  }
--- src/database/DslDatabaseEntitySupabaseDatabase/Articles.ts
import { z } from 'zod';

/**
 * @export
 * @interface Articles
 */
export interface Articles {
  /**
   * @type {string}
   * @memberof Articles
   */
  id: string;
  /**
   * @type {string}
   * @memberof Articles
   */
  tenantId: string;
  /**
   * @type {string}
   * @memberof Articles
   */
  title: string;
  /**
   * @type {string}
   * @memberof Articles
   */
  body: string;
  /**
   * @type {Array<string>}
   * @memberof Articles
   */
  topics: Array<string>;
  /**
   * @type {Array<number>}
   * @memberof Articles
   */
  embedding: Array<number>;
  /**
   * @type {string}
   * @memberof Articles
   */
  createdBy?: string | null;
  /**
   * @type {Date}
   * @memberof Articles
   */
  publishedAt: Date;
}

export function ArticlesFromJSON(json: any): Articles {
  return ArticlesFromJSONTyped(json, false);
}

export function ArticlesFromJSONTyped(json: any, ignoreDiscriminator: boolean): Articles {
  if (json == null) {
    return json;
  }
  return {
    'id': ((json['id']).toLowerCase()),
    'tenantId': ((json['tenantId']).toLowerCase()),
    'title': json['title'],
    'body': json['body'],
    'topics': json['topics'],
    'embedding': json['embedding'],
    'createdBy': json['createdBy'],
    'publishedAt': (new Date(json['publishedAt'])),
  };
}

export function ArticlesToJSON(value?: Articles | null): any {
  return ArticlesToJSONTyped(value, false);
}

export function ArticlesToJSONTyped(value?: Articles | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'id': ((value['id']).toLowerCase()),
    'tenantId': ((value['tenantId']).toLowerCase()),
    'title': value['title'],
    'body': value['body'],
    'topics': value['topics'],
    'embedding': value['embedding'],
    ...(value['createdBy'] === undefined ? {} : { 'createdBy': value['createdBy'] }),
    'publishedAt': ((value['publishedAt']).toISOString()),
  };
}

export const schemaOfArticles: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    tenantId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    title: z.string(),
    body: z.string(),
    topics: z.array(z.string()),
    embedding: z.array(z.number()),
    createdBy: z.string().nullable().optional(),
    publishedAt: z.string().datetime({ offset: true }),
  }).strict(),
);

/**
 * Validate a JSON payload against the Articles schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function ArticlesValidate(json: any): Articles {
  schemaOfArticles.parse(json);
  return ArticlesFromJSON(json);
}

/**
 * Check whether a value satisfies the Articles schema.
 */
export function instanceOfArticles(value: any): value is Articles {
  return schemaOfArticles.safeParse(value).success;
}

/**
 * The zero value of Articles: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfArticles(): Articles {
  return {
    id: "00000000-0000-0000-0000-000000000000",
    tenantId: "00000000-0000-0000-0000-000000000000",
    title: "",
    body: "",
    topics: [],
    embedding: [],
    publishedAt: new Date(0),
  };
}
--- src/database/DslDatabaseEntitySupabaseDatabase/InvoiceLines.ts
import { z } from 'zod';

/**
 * @export
 * @interface InvoiceLines
 */
export interface InvoiceLines {
  /**
   * @type {string}
   * @memberof InvoiceLines
   */
  id: string;
  /**
   * @type {string}
   * @memberof InvoiceLines
   */
  invoiceId: string;
  /**
   * @type {string}
   * @memberof InvoiceLines
   */
  sku: string;
  /**
   * @type {number}
   * @memberof InvoiceLines
   */
  quantity: number;
  /**
   * @type {number}
   * @memberof InvoiceLines
   */
  unitPrice: number;
}

export function InvoiceLinesFromJSON(json: any): InvoiceLines {
  return InvoiceLinesFromJSONTyped(json, false);
}

export function InvoiceLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): InvoiceLines {
  if (json == null) {
    return json;
  }
  return {
    'id': ((json['id']).toLowerCase()),
    'invoiceId': ((json['invoiceId']).toLowerCase()),
    'sku': json['sku'],
    'quantity': json['quantity'],
    'unitPrice': json['unitPrice'],
  };
}

export function InvoiceLinesToJSON(value?: InvoiceLines | null): any {
  return InvoiceLinesToJSONTyped(value, false);
}

export function InvoiceLinesToJSONTyped(value?: InvoiceLines | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'id': ((value['id']).toLowerCase()),
    'invoiceId': ((value['invoiceId']).toLowerCase()),
    'sku': value['sku'],
    'quantity': value['quantity'],
    'unitPrice': value['unitPrice'],
  };
}

export const schemaOfInvoiceLines: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    invoiceId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    sku: z.string(),
    quantity: z.number().int(),
    unitPrice: z.number(),
  }).strict(),
);

/**
 * Validate a JSON payload against the InvoiceLines schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function InvoiceLinesValidate(json: any): InvoiceLines {
  schemaOfInvoiceLines.parse(json);
  return InvoiceLinesFromJSON(json);
}

/**
 * Check whether a value satisfies the InvoiceLines schema.
 */
export function instanceOfInvoiceLines(value: any): value is InvoiceLines {
  return schemaOfInvoiceLines.safeParse(value).success;
}

/**
 * The zero value of InvoiceLines: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfInvoiceLines(): InvoiceLines {
  return {
    id: "00000000-0000-0000-0000-000000000000",
    invoiceId: "00000000-0000-0000-0000-000000000000",
    sku: "",
    quantity: 0,
    unitPrice: 0,
  };
}
--- src/database/DslDatabaseEntitySupabaseDatabase/Invoices.ts
import { z } from 'zod';

/**
 * @export
 * @interface Invoices
 */
export interface Invoices {
  /**
   * @type {string}
   * @memberof Invoices
   */
  id: string;
  /**
   * @type {string}
   * @memberof Invoices
   */
  tenantId: string;
  /**
   * @type {string}
   * @memberof Invoices
   */
  number: string;
  /**
   * @type {InvoicesStatusEnum}
   * @memberof Invoices
   */
  status: InvoicesStatusEnum;
  /**
   * @type {number}
   * @memberof Invoices
   */
  total: number;
  /**
   * @type {string}
   * @memberof Invoices
   */
  note?: string | null;
  /**
   * @type {Date}
   * @memberof Invoices
   */
  issuedAt: Date;
}

export function InvoicesFromJSON(json: any): Invoices {
  return InvoicesFromJSONTyped(json, false);
}

export function InvoicesFromJSONTyped(json: any, ignoreDiscriminator: boolean): Invoices {
  if (json == null) {
    return json;
  }
  return {
    'id': ((json['id']).toLowerCase()),
    'tenantId': ((json['tenantId']).toLowerCase()),
    'number': json['number'],
    'status': InvoicesStatusEnumFromJSON(json['status']),
    'total': json['total'],
    'note': json['note'],
    'issuedAt': (new Date(json['issuedAt'])),
  };
}

export function InvoicesToJSON(value?: Invoices | null): any {
  return InvoicesToJSONTyped(value, false);
}

export function InvoicesToJSONTyped(value?: Invoices | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'id': ((value['id']).toLowerCase()),
    'tenantId': ((value['tenantId']).toLowerCase()),
    'number': value['number'],
    'status': InvoicesStatusEnumToJSON(value['status']),
    'total': value['total'],
    ...(value['note'] === undefined ? {} : { 'note': value['note'] }),
    'issuedAt': ((value['issuedAt']).toISOString()),
  };
}

export const schemaOfInvoices: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    tenantId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    number: z.string(),
    status: z.enum(["draft", "issued", "paid", "void"]),
    total: z.number(),
    note: z.string().nullable().optional(),
    issuedAt: z.string().datetime({ offset: true }),
  }).strict(),
);

/**
 * Validate a JSON payload against the Invoices schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function InvoicesValidate(json: any): Invoices {
  schemaOfInvoices.parse(json);
  return InvoicesFromJSON(json);
}

/**
 * Check whether a value satisfies the Invoices schema.
 */
export function instanceOfInvoices(value: any): value is Invoices {
  return schemaOfInvoices.safeParse(value).success;
}

/**
 * @export
 */
export const InvoicesStatusEnum = {
  Draft: 'draft',
  Issued: 'issued',
  Paid: 'paid',
  Void: 'void'
} as const;
export type InvoicesStatusEnum = typeof InvoicesStatusEnum[keyof typeof InvoicesStatusEnum];


export function InvoicesStatusEnumFromJSON(json: any): InvoicesStatusEnum {
  return InvoicesStatusEnumFromJSONTyped(json, false);
}

export function InvoicesStatusEnumFromJSONTyped(json: any, ignoreDiscriminator: boolean): InvoicesStatusEnum {
  return json as InvoicesStatusEnum;
}


export function InvoicesStatusEnumToJSON(value?: InvoicesStatusEnum | null): any {
  return value as any;
}

export function InvoicesStatusEnumToJSONTyped(value: any, ignoreDiscriminator: boolean): InvoicesStatusEnum {
  return value as InvoicesStatusEnum;
}


export const schemaOfInvoicesStatusEnum: import('zod').ZodType = z.lazy(() =>
  z.enum(["draft", "issued", "paid", "void"]),
);

/**
 * Validate a JSON payload against the InvoicesStatusEnum schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function InvoicesStatusEnumValidate(json: any): InvoicesStatusEnum {
  schemaOfInvoicesStatusEnum.parse(json);
  return InvoicesStatusEnumFromJSON(json);
}

/**
 * Check whether a value satisfies the InvoicesStatusEnum schema.
 */
export function instanceOfInvoicesStatusEnum(value: any): value is InvoicesStatusEnum {
  return schemaOfInvoicesStatusEnum.safeParse(value).success;
}

/**
 * The zero value of Invoices: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfInvoices(): Invoices {
  return {
    id: "00000000-0000-0000-0000-000000000000",
    tenantId: "00000000-0000-0000-0000-000000000000",
    number: "",
    status: "draft",
    total: 0,
    issuedAt: new Date(0),
  };
}
--- src/database/DslDatabaseEntitySupabaseDatabase/Memberships.ts
import { z } from 'zod';

/**
 * @export
 * @interface Memberships
 */
export interface Memberships {
  /**
   * @type {string}
   * @memberof Memberships
   */
  id: string;
  /**
   * @type {string}
   * @memberof Memberships
   */
  tenantId: string;
  /**
   * @type {string}
   * @memberof Memberships
   */
  userId: string;
  /**
   * @type {MembershipsRoleEnum}
   * @memberof Memberships
   */
  role: MembershipsRoleEnum;
}

export function MembershipsFromJSON(json: any): Memberships {
  return MembershipsFromJSONTyped(json, false);
}

export function MembershipsFromJSONTyped(json: any, ignoreDiscriminator: boolean): Memberships {
  if (json == null) {
    return json;
  }
  return {
    'id': ((json['id']).toLowerCase()),
    'tenantId': ((json['tenantId']).toLowerCase()),
    'userId': ((json['userId']).toLowerCase()),
    'role': MembershipsRoleEnumFromJSON(json['role']),
  };
}

export function MembershipsToJSON(value?: Memberships | null): any {
  return MembershipsToJSONTyped(value, false);
}

export function MembershipsToJSONTyped(value?: Memberships | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'id': ((value['id']).toLowerCase()),
    'tenantId': ((value['tenantId']).toLowerCase()),
    'userId': ((value['userId']).toLowerCase()),
    'role': MembershipsRoleEnumToJSON(value['role']),
  };
}

export const schemaOfMemberships: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    tenantId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    userId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    role: z.enum(["viewer", "editor", "owner"]),
  }).strict(),
);

/**
 * Validate a JSON payload against the Memberships schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function MembershipsValidate(json: any): Memberships {
  schemaOfMemberships.parse(json);
  return MembershipsFromJSON(json);
}

/**
 * Check whether a value satisfies the Memberships schema.
 */
export function instanceOfMemberships(value: any): value is Memberships {
  return schemaOfMemberships.safeParse(value).success;
}

/**
 * @export
 */
export const MembershipsRoleEnum = {
  Viewer: 'viewer',
  Editor: 'editor',
  Owner: 'owner'
} as const;
export type MembershipsRoleEnum = typeof MembershipsRoleEnum[keyof typeof MembershipsRoleEnum];


export function MembershipsRoleEnumFromJSON(json: any): MembershipsRoleEnum {
  return MembershipsRoleEnumFromJSONTyped(json, false);
}

export function MembershipsRoleEnumFromJSONTyped(json: any, ignoreDiscriminator: boolean): MembershipsRoleEnum {
  return json as MembershipsRoleEnum;
}


export function MembershipsRoleEnumToJSON(value?: MembershipsRoleEnum | null): any {
  return value as any;
}

export function MembershipsRoleEnumToJSONTyped(value: any, ignoreDiscriminator: boolean): MembershipsRoleEnum {
  return value as MembershipsRoleEnum;
}


export const schemaOfMembershipsRoleEnum: import('zod').ZodType = z.lazy(() =>
  z.enum(["viewer", "editor", "owner"]),
);

/**
 * Validate a JSON payload against the MembershipsRoleEnum schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function MembershipsRoleEnumValidate(json: any): MembershipsRoleEnum {
  schemaOfMembershipsRoleEnum.parse(json);
  return MembershipsRoleEnumFromJSON(json);
}

/**
 * Check whether a value satisfies the MembershipsRoleEnum schema.
 */
export function instanceOfMembershipsRoleEnum(value: any): value is MembershipsRoleEnum {
  return schemaOfMembershipsRoleEnum.safeParse(value).success;
}

/**
 * The zero value of Memberships: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfMemberships(): Memberships {
  return {
    id: "00000000-0000-0000-0000-000000000000",
    tenantId: "00000000-0000-0000-0000-000000000000",
    userId: "00000000-0000-0000-0000-000000000000",
    role: "viewer",
  };
}
--- src/database/DslDatabaseEntitySupabaseDatabase/TenantCounters.ts
import { z } from 'zod';

/**
 * @export
 * @interface TenantCounters
 */
export interface TenantCounters {
  /**
   * @type {string}
   * @memberof TenantCounters
   */
  tenantId: string;
  /**
   * @type {number}
   * @memberof TenantCounters
   */
  year: number;
  /**
   * @type {number}
   * @memberof TenantCounters
   */
  issued: number;
}

export function TenantCountersFromJSON(json: any): TenantCounters {
  return TenantCountersFromJSONTyped(json, false);
}

export function TenantCountersFromJSONTyped(json: any, ignoreDiscriminator: boolean): TenantCounters {
  if (json == null) {
    return json;
  }
  return {
    'tenantId': ((json['tenantId']).toLowerCase()),
    'year': json['year'],
    'issued': json['issued'],
  };
}

export function TenantCountersToJSON(value?: TenantCounters | null): any {
  return TenantCountersToJSONTyped(value, false);
}

export function TenantCountersToJSONTyped(value?: TenantCounters | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'tenantId': ((value['tenantId']).toLowerCase()),
    'year': value['year'],
    'issued': value['issued'],
  };
}

export const schemaOfTenantCounters: import('zod').ZodType = z.lazy(() =>
  z.object({
    tenantId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    year: z.number().int(),
    issued: z.number().int(),
  }).strict(),
);

/**
 * Validate a JSON payload against the TenantCounters schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function TenantCountersValidate(json: any): TenantCounters {
  schemaOfTenantCounters.parse(json);
  return TenantCountersFromJSON(json);
}

/**
 * Check whether a value satisfies the TenantCounters schema.
 */
export function instanceOfTenantCounters(value: any): value is TenantCounters {
  return schemaOfTenantCounters.safeParse(value).success;
}

/**
 * The zero value of TenantCounters: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfTenantCounters(): TenantCounters {
  return {
    tenantId: "00000000-0000-0000-0000-000000000000",
    year: 0,
    issued: 0,
  };
}
--- src/database/DslDatabaseEntitySupabaseDatabase/Tenants.ts
import { z } from 'zod';

/**
 * @export
 * @interface Tenants
 */
export interface Tenants {
  /**
   * @type {string}
   * @memberof Tenants
   */
  id: string;
  /**
   * @type {string}
   * @memberof Tenants
   */
  slug: string;
  /**
   * @type {string}
   * @memberof Tenants
   */
  name: string;
  /**
   * @type {Date}
   * @memberof Tenants
   */
  createdAt: Date;
}

export function TenantsFromJSON(json: any): Tenants {
  return TenantsFromJSONTyped(json, false);
}

export function TenantsFromJSONTyped(json: any, ignoreDiscriminator: boolean): Tenants {
  if (json == null) {
    return json;
  }
  return {
    'id': ((json['id']).toLowerCase()),
    'slug': json['slug'],
    'name': json['name'],
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function TenantsToJSON(value?: Tenants | null): any {
  return TenantsToJSONTyped(value, false);
}

export function TenantsToJSONTyped(value?: Tenants | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'id': ((value['id']).toLowerCase()),
    'slug': value['slug'],
    'name': value['name'],
    'createdAt': ((value['createdAt']).toISOString()),
  };
}

export const schemaOfTenants: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    slug: z.string(),
    name: z.string(),
    createdAt: z.string().datetime({ offset: true }),
  }).strict(),
);

/**
 * Validate a JSON payload against the Tenants schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function TenantsValidate(json: any): Tenants {
  schemaOfTenants.parse(json);
  return TenantsFromJSON(json);
}

/**
 * Check whether a value satisfies the Tenants schema.
 */
export function instanceOfTenants(value: any): value is Tenants {
  return schemaOfTenants.safeParse(value).success;
}

/**
 * The zero value of Tenants: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfTenants(): Tenants {
  return {
    id: "00000000-0000-0000-0000-000000000000",
    slug: "",
    name: "",
    createdAt: new Date(0),
  };
}
--- src/database/DslDatabaseEntitySupabaseDatabase/index.ts
export * from './Articles.ts';
export * from './InvoiceLines.ts';
export * from './Invoices.ts';
export * from './Memberships.ts';
export * from './TenantCounters.ts';
export * from './Tenants.ts';
```
Imports: import { z } from 'zod';
##### entity.supabase (Invoices (dsl-database-entity-supabase))
DSL:
```
Invoices:
  kind: entity
  key:
    - id
  schema:
    kind: internal
    schema:
      type: object
      required:
        - id
        - tenantId
        - number
        - status
        - total
        - issuedAt
      properties:
        id:
          type: string
          format: uuid
        tenantId:
          type: string
          format: uuid
        number:
          type: string
        status:
          type: string
          enum:
            - draft
            - issued
            - paid
            - void
        total:
          type: number
        note:
          type: string
          nullable: true
        issuedAt:
          type: string
          format: date-time
  relations:
    tenantId:
      kind: ref
      target: '#/Tenants'
      onDelete: restrict
  defaults:
    id: ${text.uuid()}
    status: '"draft"'
    issuedAt: ${time.now()}
  fieldAccess:
    note:
      read:
        claim: role
        in:
          - billing
      update:
        claim: role
        in:
          - billing
  access:
    create:
      claim: role
      in:
        - billing
    read:
      expression: '${exists("#/Memberships", { "tenantId": doc.tenantId, "userId": auth.uid })}'
    update:
      claim: role
      in:
        - billing
    delete: nobody
  indexes:
    - name: byTenantNumber
      kind: btree
      fields:
        - field: tenantId
          dir: asc
        - field: number
          dir: asc
      unique: true
      driver:
        store: supabase
        method: btree
        where: null
    - name: byTenantIssued
      kind: btree
      fields:
        - field: tenantId
          dir: asc
        - field: issuedAt
          dir: desc
      unique: false
      driver:
        store: supabase
        method: btree
        where:
          field: status
          op: neq
          value: '"void"'
  driver:
    store: supabase
    columnTypes:
      total: numeric(12,2)
      number: text
    grants:
      - role: authenticated
        privileges:
          - select
      - role: service_role
        privileges:
          - select
          - insert
          - update
    checks:
      - name: totalNotNegative
        where:
          field: total
          op: gte
          value: '0'
```
TypeScript:
```
--- artifacts/sql/dsl_database_entity_supabase_database_v1x0x0/001_schema.sql
create table dsl_database_entity_supabase_database_v1x0x0.invoices (
    id uuid not null default gen_random_uuid(),
    tenant_id uuid not null,
    number text not null,
    status text not null default 'draft',
    total numeric(12,2) not null,
    note text,
    issued_at timestamptz not null default now(),
    primary key (id),
    constraint invoices_status_enum check (status in ('draft', 'issued', 'paid', 'void'))
);
--- artifacts/sql/dsl_database_entity_supabase_database_v1x0x0/002_indexes.sql
create index invoices_by_tenant_issued
    on dsl_database_entity_supabase_database_v1x0x0.invoices using btree (tenant_id asc, issued_at desc)
    where (status <> 'void');
--- artifacts/sql/dsl_database_entity_supabase_database_v1x0x0/003_grants.sql
grant select on dsl_database_entity_supabase_database_v1x0x0.invoices to authenticated;

grant select, insert, update on dsl_database_entity_supabase_database_v1x0x0.invoices to service_role;
--- artifacts/sql/dsl_database_entity_supabase_database_v1x0x0/004_rls.sql
alter table dsl_database_entity_supabase_database_v1x0x0.invoices enable row level security;

create policy invoices_select on dsl_database_entity_supabase_database_v1x0x0.invoices
    for select
    using (
        exists (select 1 from dsl_database_entity_supabase_database_v1x0x0.memberships t where t.tenant_id = invoices.tenant_id and t.user_id = auth.uid())
    );

create policy invoices_insert on dsl_database_entity_supabase_database_v1x0x0.invoices
    for insert
    with check ((auth.jwt() ->> 'role') in ('billing'));

create policy invoices_update on dsl_database_entity_supabase_database_v1x0x0.invoices
    for update
    using ((auth.jwt() ->> 'role') in ('billing'))
    with check ((auth.jwt() ->> 'role') in ('billing'));

create policy invoices_delete on dsl_database_entity_supabase_database_v1x0x0.invoices
    for delete
    using (false);
--- artifacts/sql/dsl_database_entity_supabase_database_v1x0x0/005_checks.sql
alter table dsl_database_entity_supabase_database_v1x0x0.invoices
    add constraint invoices_total_not_negative check (total >= 0);
--- artifacts/sql/dsl_database_entity_supabase_database_v1x0x0/010_constraints.sql
create unique index invoices_by_tenant_number
    on dsl_database_entity_supabase_database_v1x0x0.invoices using btree (tenant_id asc, number asc);
...
alter table dsl_database_entity_supabase_database_v1x0x0.invoices
    add constraint invoices_tenant_id_fkey
    foreign key (tenant_id) references dsl_database_entity_supabase_database_v1x0x0.tenants (id) on delete restrict;
--- src/database/DslDatabaseEntitySupabaseDatabase/Invoices.ts
import { z } from 'zod';

/**
 * @export
 * @interface Invoices
 */
export interface Invoices {
  /**
   * @type {string}
   * @memberof Invoices
   */
  id: string;
  /**
   * @type {string}
   * @memberof Invoices
   */
  tenantId: string;
  /**
   * @type {string}
   * @memberof Invoices
   */
  number: string;
  /**
   * @type {InvoicesStatusEnum}
   * @memberof Invoices
   */
  status: InvoicesStatusEnum;
  /**
   * @type {number}
   * @memberof Invoices
   */
  total: number;
  /**
   * @type {string}
   * @memberof Invoices
   */
  note?: string | null;
  /**
   * @type {Date}
   * @memberof Invoices
   */
  issuedAt: Date;
}

export function InvoicesFromJSON(json: any): Invoices {
  return InvoicesFromJSONTyped(json, false);
}

export function InvoicesFromJSONTyped(json: any, ignoreDiscriminator: boolean): Invoices {
  if (json == null) {
    return json;
  }
  return {
    'id': ((json['id']).toLowerCase()),
    'tenantId': ((json['tenantId']).toLowerCase()),
    'number': json['number'],
    'status': InvoicesStatusEnumFromJSON(json['status']),
    'total': json['total'],
    'note': json['note'],
    'issuedAt': (new Date(json['issuedAt'])),
  };
}

export function InvoicesToJSON(value?: Invoices | null): any {
  return InvoicesToJSONTyped(value, false);
}

export function InvoicesToJSONTyped(value?: Invoices | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'id': ((value['id']).toLowerCase()),
    'tenantId': ((value['tenantId']).toLowerCase()),
    'number': value['number'],
    'status': InvoicesStatusEnumToJSON(value['status']),
    'total': value['total'],
    ...(value['note'] === undefined ? {} : { 'note': value['note'] }),
    'issuedAt': ((value['issuedAt']).toISOString()),
  };
}

export const schemaOfInvoices: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    tenantId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    number: z.string(),
    status: z.enum(["draft", "issued", "paid", "void"]),
    total: z.number(),
    note: z.string().nullable().optional(),
    issuedAt: z.string().datetime({ offset: true }),
  }).strict(),
);

/**
 * Validate a JSON payload against the Invoices schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function InvoicesValidate(json: any): Invoices {
  schemaOfInvoices.parse(json);
  return InvoicesFromJSON(json);
}

/**
 * Check whether a value satisfies the Invoices schema.
 */
export function instanceOfInvoices(value: any): value is Invoices {
  return schemaOfInvoices.safeParse(value).success;
}

/**
 * @export
 */
export const InvoicesStatusEnum = {
  Draft: 'draft',
  Issued: 'issued',
  Paid: 'paid',
  Void: 'void'
} as const;
export type InvoicesStatusEnum = typeof InvoicesStatusEnum[keyof typeof InvoicesStatusEnum];


export function InvoicesStatusEnumFromJSON(json: any): InvoicesStatusEnum {
  return InvoicesStatusEnumFromJSONTyped(json, false);
}

export function InvoicesStatusEnumFromJSONTyped(json: any, ignoreDiscriminator: boolean): InvoicesStatusEnum {
  return json as InvoicesStatusEnum;
}


export function InvoicesStatusEnumToJSON(value?: InvoicesStatusEnum | null): any {
  return value as any;
}

export function InvoicesStatusEnumToJSONTyped(value: any, ignoreDiscriminator: boolean): InvoicesStatusEnum {
  return value as InvoicesStatusEnum;
}


export const schemaOfInvoicesStatusEnum: import('zod').ZodType = z.lazy(() =>
  z.enum(["draft", "issued", "paid", "void"]),
);

/**
 * Validate a JSON payload against the InvoicesStatusEnum schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function InvoicesStatusEnumValidate(json: any): InvoicesStatusEnum {
  schemaOfInvoicesStatusEnum.parse(json);
  return InvoicesStatusEnumFromJSON(json);
}

/**
 * Check whether a value satisfies the InvoicesStatusEnum schema.
 */
export function instanceOfInvoicesStatusEnum(value: any): value is InvoicesStatusEnum {
  return schemaOfInvoicesStatusEnum.safeParse(value).success;
}

/**
 * The zero value of Invoices: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfInvoices(): Invoices {
  return {
    id: "00000000-0000-0000-0000-000000000000",
    tenantId: "00000000-0000-0000-0000-000000000000",
    number: "",
    status: "draft",
    total: 0,
    issuedAt: new Date(0),
  };
}
--- src/database/DslDatabaseEntitySupabaseDatabase/index.ts
export * from './Invoices.ts';
```
Imports: import { z } from 'zod';
##### entity.supabase (InvoiceLines (dsl-database-entity-supabase))
DSL:
```
InvoiceLines:
  kind: entity
  key:
    - id
  schema:
    kind: internal
    schema:
      type: object
      required:
        - id
        - invoiceId
        - sku
        - quantity
        - unitPrice
      properties:
        id:
          type: string
          format: uuid
        invoiceId:
          type: string
          format: uuid
        sku:
          type: string
        quantity:
          type: integer
        unitPrice:
          type: number
  relations:
    invoiceId:
      kind: parent
      target: '#/Invoices'
      onDelete: cascade
  defaults:
    id: ${text.uuid()}
  fieldAccess: {}
  access:
    create:
      claim: role
      in:
        - billing
    read: authenticated
    update:
      claim: role
      in:
        - billing
    delete:
      claim: role
      in:
        - billing
  indexes:
    - name: byInvoiceSku
      kind: btree
      fields:
        - field: invoiceId
          dir: asc
        - field: sku
          dir: asc
      unique: false
      driver:
        store: supabase
        method: btree
        where: null
  driver:
    store: supabase
    columnTypes:
      quantity: integer
    grants:
      - role: authenticated
        privileges:
          - select
    checks:
      - name: quantityPositive
        where:
          field: quantity
          op: gte
          value: '1'
```
TypeScript:
```
--- artifacts/sql/dsl_database_entity_supabase_database_v1x0x0/001_schema.sql
create table dsl_database_entity_supabase_database_v1x0x0.invoice_lines (
    id uuid not null default gen_random_uuid(),
    invoice_id uuid not null,
    sku text not null,
    quantity integer not null,
    unit_price numeric not null,
    primary key (id)
);
--- artifacts/sql/dsl_database_entity_supabase_database_v1x0x0/002_indexes.sql
create index invoice_lines_by_invoice_sku
    on dsl_database_entity_supabase_database_v1x0x0.invoice_lines using btree (invoice_id asc, sku asc);
--- artifacts/sql/dsl_database_entity_supabase_database_v1x0x0/003_grants.sql
grant select on dsl_database_entity_supabase_database_v1x0x0.invoice_lines to authenticated;
--- artifacts/sql/dsl_database_entity_supabase_database_v1x0x0/004_rls.sql
alter table dsl_database_entity_supabase_database_v1x0x0.invoice_lines enable row level security;

create policy invoice_lines_select on dsl_database_entity_supabase_database_v1x0x0.invoice_lines
    for select
    using (auth.uid() is not null);

create policy invoice_lines_insert on dsl_database_entity_supabase_database_v1x0x0.invoice_lines
    for insert
    with check ((auth.jwt() ->> 'role') in ('billing'));

create policy invoice_lines_update on dsl_database_entity_supabase_database_v1x0x0.invoice_lines
    for update
    using ((auth.jwt() ->> 'role') in ('billing'))
    with check ((auth.jwt() ->> 'role') in ('billing'));

create policy invoice_lines_delete on dsl_database_entity_supabase_database_v1x0x0.invoice_lines
    for delete
    using ((auth.jwt() ->> 'role') in ('billing'));
--- artifacts/sql/dsl_database_entity_supabase_database_v1x0x0/005_checks.sql
alter table dsl_database_entity_supabase_database_v1x0x0.invoice_lines
    add constraint invoice_lines_quantity_positive check (quantity >= 1);
--- artifacts/sql/dsl_database_entity_supabase_database_v1x0x0/010_constraints.sql
alter table dsl_database_entity_supabase_database_v1x0x0.invoice_lines
    add constraint invoice_lines_invoice_id_fkey
    foreign key (invoice_id) references dsl_database_entity_supabase_database_v1x0x0.invoices (id) on delete cascade;
--- src/database/DslDatabaseEntitySupabaseDatabase/InvoiceLines.ts
import { z } from 'zod';

/**
 * @export
 * @interface InvoiceLines
 */
export interface InvoiceLines {
  /**
   * @type {string}
   * @memberof InvoiceLines
   */
  id: string;
  /**
   * @type {string}
   * @memberof InvoiceLines
   */
  invoiceId: string;
  /**
   * @type {string}
   * @memberof InvoiceLines
   */
  sku: string;
  /**
   * @type {number}
   * @memberof InvoiceLines
   */
  quantity: number;
  /**
   * @type {number}
   * @memberof InvoiceLines
   */
  unitPrice: number;
}

export function InvoiceLinesFromJSON(json: any): InvoiceLines {
  return InvoiceLinesFromJSONTyped(json, false);
}

export function InvoiceLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): InvoiceLines {
  if (json == null) {
    return json;
  }
  return {
    'id': ((json['id']).toLowerCase()),
    'invoiceId': ((json['invoiceId']).toLowerCase()),
    'sku': json['sku'],
    'quantity': json['quantity'],
    'unitPrice': json['unitPrice'],
  };
}

export function InvoiceLinesToJSON(value?: InvoiceLines | null): any {
  return InvoiceLinesToJSONTyped(value, false);
}

export function InvoiceLinesToJSONTyped(value?: InvoiceLines | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'id': ((value['id']).toLowerCase()),
    'invoiceId': ((value['invoiceId']).toLowerCase()),
    'sku': value['sku'],
    'quantity': value['quantity'],
    'unitPrice': value['unitPrice'],
  };
}

export const schemaOfInvoiceLines: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    invoiceId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    sku: z.string(),
    quantity: z.number().int(),
    unitPrice: z.number(),
  }).strict(),
);

/**
 * Validate a JSON payload against the InvoiceLines schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function InvoiceLinesValidate(json: any): InvoiceLines {
  schemaOfInvoiceLines.parse(json);
  return InvoiceLinesFromJSON(json);
}

/**
 * Check whether a value satisfies the InvoiceLines schema.
 */
export function instanceOfInvoiceLines(value: any): value is InvoiceLines {
  return schemaOfInvoiceLines.safeParse(value).success;
}

/**
 * The zero value of InvoiceLines: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfInvoiceLines(): InvoiceLines {
  return {
    id: "00000000-0000-0000-0000-000000000000",
    invoiceId: "00000000-0000-0000-0000-000000000000",
    sku: "",
    quantity: 0,
    unitPrice: 0,
  };
}
--- src/database/DslDatabaseEntitySupabaseDatabase/index.ts
export * from './InvoiceLines.ts';
```
Imports: import { z } from 'zod';
##### entity.supabase (Articles (dsl-database-entity-supabase))
DSL:
```
Articles:
  kind: entity
  key:
    - id
  schema:
    kind: internal
    schema:
      type: object
      required:
        - id
        - tenantId
        - title
        - body
        - topics
        - embedding
        - publishedAt
      properties:
        id:
          type: string
          format: uuid
        tenantId:
          type: string
          format: uuid
        title:
          type: string
        body:
          type: string
        topics:
          type: array
          items:
            type: string
        embedding:
          type: array
          items:
            type: number
        createdBy:
          type: string
          nullable: true
        publishedAt:
          type: string
          format: date-time
  relations:
    tenantId:
      kind: ref
      target: '#/Tenants'
      onDelete: cascade
  defaults:
    id: ${text.uuid()}
    topics: '[]'
    embedding: '[]'
    publishedAt: ${time.now()}
  fieldAccess: {}
  access:
    create:
      claim: role
      in:
        - editor
    read: everyone
    update:
      claim: role
      in:
        - editor
    delete:
      claim: role
      in:
        - editor
  indexes:
    - name: byBodyText
      kind: search
      fields:
        - field: body
          dir: asc
      unique: false
      driver:
        store: supabase
        method: gin
        where: null
    - name: byTopics
      kind: btree
      fields:
        - field: topics
          dir: contains
      unique: false
      driver:
        store: supabase
        method: gin
        where: null
    - name: byEmbedding
      kind: vector
      fields:
        - field: embedding
          dir: asc
      unique: false
      driver:
        store: supabase
        method: hnsw
        where: null
  driver:
    store: supabase
    columnTypes:
      body: text
      embedding: vector(1536)
    grants:
      - role: anon
        privileges:
          - select
      - role: authenticated
        privileges:
          - select
      - role: service_role
        privileges:
          - select
          - insert
          - update
          - delete
    checks: []
```
TypeScript:
```
--- artifacts/sql/dsl_database_entity_supabase_database_v1x0x0/001_schema.sql
create extension if not exists vector with schema extensions;
...
create table dsl_database_entity_supabase_database_v1x0x0.articles (
    id uuid not null default gen_random_uuid(),
    tenant_id uuid not null,
    title text not null,
    body text not null,
    topics jsonb not null default '[]'::jsonb,
    embedding vector(1536) not null,
    created_by text,
    published_at timestamptz not null default now(),
    primary key (id)
);
--- artifacts/sql/dsl_database_entity_supabase_database_v1x0x0/002_indexes.sql
create index articles_by_body_text
    on dsl_database_entity_supabase_database_v1x0x0.articles using gin (to_tsvector('simple', body));

create index articles_by_topics
    on dsl_database_entity_supabase_database_v1x0x0.articles using gin (topics);

create index articles_by_embedding
    on dsl_database_entity_supabase_database_v1x0x0.articles using hnsw (embedding vector_cosine_ops);
--- artifacts/sql/dsl_database_entity_supabase_database_v1x0x0/003_grants.sql
grant usage on schema dsl_database_entity_supabase_database_v1x0x0 to anon;
...
grant select on dsl_database_entity_supabase_database_v1x0x0.articles to anon;

grant select on dsl_database_entity_supabase_database_v1x0x0.articles to authenticated;

grant select, insert, update, delete on dsl_database_entity_supabase_database_v1x0x0.articles to service_role;
--- artifacts/sql/dsl_database_entity_supabase_database_v1x0x0/004_rls.sql
alter table dsl_database_entity_supabase_database_v1x0x0.articles enable row level security;

create policy articles_select on dsl_database_entity_supabase_database_v1x0x0.articles
    for select
    using (true);

create policy articles_insert on dsl_database_entity_supabase_database_v1x0x0.articles
    for insert
    with check ((auth.jwt() ->> 'role') in ('editor'));

create policy articles_update on dsl_database_entity_supabase_database_v1x0x0.articles
    for update
    using ((auth.jwt() ->> 'role') in ('editor'))
    with check ((auth.jwt() ->> 'role') in ('editor'));

create policy articles_delete on dsl_database_entity_supabase_database_v1x0x0.articles
    for delete
    using ((auth.jwt() ->> 'role') in ('editor'));
--- artifacts/sql/dsl_database_entity_supabase_database_v1x0x0/010_constraints.sql
alter table dsl_database_entity_supabase_database_v1x0x0.articles
    add constraint articles_tenant_id_fkey
    foreign key (tenant_id) references dsl_database_entity_supabase_database_v1x0x0.tenants (id) on delete cascade;
--- src/database/DslDatabaseEntitySupabaseDatabase/Articles.ts
import { z } from 'zod';

/**
 * @export
 * @interface Articles
 */
export interface Articles {
  /**
   * @type {string}
   * @memberof Articles
   */
  id: string;
  /**
   * @type {string}
   * @memberof Articles
   */
  tenantId: string;
  /**
   * @type {string}
   * @memberof Articles
   */
  title: string;
  /**
   * @type {string}
   * @memberof Articles
   */
  body: string;
  /**
   * @type {Array<string>}
   * @memberof Articles
   */
  topics: Array<string>;
  /**
   * @type {Array<number>}
   * @memberof Articles
   */
  embedding: Array<number>;
  /**
   * @type {string}
   * @memberof Articles
   */
  createdBy?: string | null;
  /**
   * @type {Date}
   * @memberof Articles
   */
  publishedAt: Date;
}

export function ArticlesFromJSON(json: any): Articles {
  return ArticlesFromJSONTyped(json, false);
}

export function ArticlesFromJSONTyped(json: any, ignoreDiscriminator: boolean): Articles {
  if (json == null) {
    return json;
  }
  return {
    'id': ((json['id']).toLowerCase()),
    'tenantId': ((json['tenantId']).toLowerCase()),
    'title': json['title'],
    'body': json['body'],
    'topics': json['topics'],
    'embedding': json['embedding'],
    'createdBy': json['createdBy'],
    'publishedAt': (new Date(json['publishedAt'])),
  };
}

export function ArticlesToJSON(value?: Articles | null): any {
  return ArticlesToJSONTyped(value, false);
}

export function ArticlesToJSONTyped(value?: Articles | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'id': ((value['id']).toLowerCase()),
    'tenantId': ((value['tenantId']).toLowerCase()),
    'title': value['title'],
    'body': value['body'],
    'topics': value['topics'],
    'embedding': value['embedding'],
    ...(value['createdBy'] === undefined ? {} : { 'createdBy': value['createdBy'] }),
    'publishedAt': ((value['publishedAt']).toISOString()),
  };
}

export const schemaOfArticles: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    tenantId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    title: z.string(),
    body: z.string(),
    topics: z.array(z.string()),
    embedding: z.array(z.number()),
    createdBy: z.string().nullable().optional(),
    publishedAt: z.string().datetime({ offset: true }),
  }).strict(),
);

/**
 * Validate a JSON payload against the Articles schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function ArticlesValidate(json: any): Articles {
  schemaOfArticles.parse(json);
  return ArticlesFromJSON(json);
}

/**
 * Check whether a value satisfies the Articles schema.
 */
export function instanceOfArticles(value: any): value is Articles {
  return schemaOfArticles.safeParse(value).success;
}

/**
 * The zero value of Articles: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfArticles(): Articles {
  return {
    id: "00000000-0000-0000-0000-000000000000",
    tenantId: "00000000-0000-0000-0000-000000000000",
    title: "",
    body: "",
    topics: [],
    embedding: [],
    publishedAt: new Date(0),
  };
}
--- src/database/DslDatabaseEntitySupabaseDatabase/index.ts
export * from './Articles.ts';
```
Imports: import { z } from 'zod';
##### entity.supabase (TenantCounters (dsl-database-entity-supabase))
DSL:
```
TenantCounters:
  kind: entity
  key:
    - tenantId
    - year
  schema:
    kind: internal
    schema:
      type: object
      required:
        - tenantId
        - year
        - issued
      properties:
        tenantId:
          type: string
          format: uuid
        year:
          type: integer
        issued:
          type: integer
  relations:
    tenantId:
      kind: ref
      target: '#/Tenants'
      onDelete: cascade
  defaults:
    issued: '0'
  fieldAccess: {}
  access:
    create:
      claim: role
      in:
        - billing
    read:
      claim: role
      in:
        - billing
    update:
      claim: role
      in:
        - billing
    delete: nobody
  indexes: []
  driver:
    store: supabase
    columnTypes:
      year: integer
    grants:
      - role: service_role
        privileges:
          - select
          - insert
          - update
    checks:
      - name: issuedNotNegative
        where:
          field: issued
          op: gte
          value: '0'
```
TypeScript:
```
--- artifacts/sql/dsl_database_entity_supabase_database_v1x0x0/001_schema.sql
create table dsl_database_entity_supabase_database_v1x0x0.tenant_counters (
    tenant_id uuid not null,
    year integer not null,
    issued bigint not null default 0,
    primary key (tenant_id, year)
);
--- artifacts/sql/dsl_database_entity_supabase_database_v1x0x0/003_grants.sql
grant select, insert, update on dsl_database_entity_supabase_database_v1x0x0.tenant_counters to service_role;
--- artifacts/sql/dsl_database_entity_supabase_database_v1x0x0/004_rls.sql
alter table dsl_database_entity_supabase_database_v1x0x0.tenant_counters enable row level security;

create policy tenant_counters_select on dsl_database_entity_supabase_database_v1x0x0.tenant_counters
    for select
    using ((auth.jwt() ->> 'role') in ('billing'));

create policy tenant_counters_insert on dsl_database_entity_supabase_database_v1x0x0.tenant_counters
    for insert
    with check ((auth.jwt() ->> 'role') in ('billing'));

create policy tenant_counters_update on dsl_database_entity_supabase_database_v1x0x0.tenant_counters
    for update
    using ((auth.jwt() ->> 'role') in ('billing'))
    with check ((auth.jwt() ->> 'role') in ('billing'));

create policy tenant_counters_delete on dsl_database_entity_supabase_database_v1x0x0.tenant_counters
    for delete
    using (false);
--- artifacts/sql/dsl_database_entity_supabase_database_v1x0x0/005_checks.sql
alter table dsl_database_entity_supabase_database_v1x0x0.tenant_counters
    add constraint tenant_counters_issued_not_negative check (issued >= 0);
--- artifacts/sql/dsl_database_entity_supabase_database_v1x0x0/010_constraints.sql
alter table dsl_database_entity_supabase_database_v1x0x0.tenant_counters
    add constraint tenant_counters_tenant_id_fkey
    foreign key (tenant_id) references dsl_database_entity_supabase_database_v1x0x0.tenants (id) on delete cascade;
--- src/database/DslDatabaseEntitySupabaseDatabase/TenantCounters.ts
import { z } from 'zod';

/**
 * @export
 * @interface TenantCounters
 */
export interface TenantCounters {
  /**
   * @type {string}
   * @memberof TenantCounters
   */
  tenantId: string;
  /**
   * @type {number}
   * @memberof TenantCounters
   */
  year: number;
  /**
   * @type {number}
   * @memberof TenantCounters
   */
  issued: number;
}

export function TenantCountersFromJSON(json: any): TenantCounters {
  return TenantCountersFromJSONTyped(json, false);
}

export function TenantCountersFromJSONTyped(json: any, ignoreDiscriminator: boolean): TenantCounters {
  if (json == null) {
    return json;
  }
  return {
    'tenantId': ((json['tenantId']).toLowerCase()),
    'year': json['year'],
    'issued': json['issued'],
  };
}

export function TenantCountersToJSON(value?: TenantCounters | null): any {
  return TenantCountersToJSONTyped(value, false);
}

export function TenantCountersToJSONTyped(value?: TenantCounters | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'tenantId': ((value['tenantId']).toLowerCase()),
    'year': value['year'],
    'issued': value['issued'],
  };
}

export const schemaOfTenantCounters: import('zod').ZodType = z.lazy(() =>
  z.object({
    tenantId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    year: z.number().int(),
    issued: z.number().int(),
  }).strict(),
);

/**
 * Validate a JSON payload against the TenantCounters schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function TenantCountersValidate(json: any): TenantCounters {
  schemaOfTenantCounters.parse(json);
  return TenantCountersFromJSON(json);
}

/**
 * Check whether a value satisfies the TenantCounters schema.
 */
export function instanceOfTenantCounters(value: any): value is TenantCounters {
  return schemaOfTenantCounters.safeParse(value).success;
}

/**
 * The zero value of TenantCounters: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfTenantCounters(): TenantCounters {
  return {
    tenantId: "00000000-0000-0000-0000-000000000000",
    year: 0,
    issued: 0,
  };
}
--- src/database/DslDatabaseEntitySupabaseDatabase/index.ts
export * from './TenantCounters.ts';
```
Imports: import { z } from 'zod';

#### Rules the validators hold it to
- Refused with "Key field "missing" is not declared in the row schema": Add the field to the row schema's `properties`, or point `key` at a field that exists. The key is an ordinary field of the row, never synthesized.
- Refused with "store "firestore" has no keyComposite": The store takes one key field. Reduce `key` to one field; the store belongs to the graph and cannot change.
- Refused with "store "firestore" addresses a row by a string key, but "total" is not a string": Firestore and RTDB use the document id as the key. Make the key field `type: string`.
- Refused with "field "address" is a nested object and cannot be a key on store "supabase"": A key is a scalar field of the row. Key the entity by a string, number or uuid field.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/database/d3Fq8Zt.yaml at Customers:
```yaml
kind: entity
key:
  - id
```

### entity schema
Row schema, a plain OpenAPI schema; relations, defaults and field access are declared next to it, keyed by field name

#### Fields
- schema: LogicTypeRef, required - Row schema, a plain OpenAPI schema; relations, defaults and field access are declared next to it, keyed by field name

##### LogicTypeRef - A reference to a type — external, inline, or void
One of: LogicExternalTypeRef, LogicInternalTypeRef, LogicVoidTypeRef

##### LogicExternalTypeRef - References a type defined in an external models graph file
- kind: one of "external", required
- $ref: string, required - TypeRef string: file.yaml#/TypeName

##### LogicInternalTypeRef - Defines a type inline using OpenAPI 3.0.4 Schema Object
- kind: one of "internal", required
- schema: JsonSchema, required

##### LogicVoidTypeRef - Represents no type (void)
- kind: one of "void", required


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
The whole entity is shown: its `schema` compiles together with the rest of it.
##### entity.supabase (Tenants with Memberships, Invoices, InvoiceLines, Articles, TenantCounters (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (Memberships with Tenants, Invoices, InvoiceLines, Articles, TenantCounters (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (Invoices (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (InvoiceLines (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (Articles (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (TenantCounters (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/database/projects-store.yaml at Labels:
```yaml
kind: entity
schema:
  kind: internal
  schema:
    type: object
    required:
      - id
      - name
    properties:
      id:
        type: string
        format: uuid
      name:
        type: string
```

### entity relations


#### Fields
- relations: DatabaseRelationsDictionary, required

##### DatabaseRelationsDictionary - Relations of an entity keyed by the field that holds the target key


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
The whole entity is shown: its `relations` compiles together with the rest of it.
##### entity.supabase (Tenants with Memberships, Invoices, InvoiceLines, Articles, TenantCounters (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (Memberships with Tenants, Invoices, InvoiceLines, Articles, TenantCounters (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (Invoices (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (InvoiceLines (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (Articles (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (TenantCounters (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

#### Rules the validators hold it to
- Refused with "Relation field "missing" is not declared in the row schema": A relation is keyed by the field that holds the target key; declare that field in the row schema.
- Refused with "Relation target "#/Nowhere" does not resolve": The target is `#/Name` inside this graph or `<versionId>.yaml#/Name` into a declared database dependency. Read the entity names the graph holds and the dependencies it declares.
- Refused with "Relation target "dep.yaml#/Users" is on store "rtdb" but this graph is on "firestore"": A relation reaches only an entity of this graph or of a dependency on the same store.
- Refused with "Relation target "#/Lines" has a composite key; a relation field holds a single key": A relation field holds one key value, so its target has a single key field that its row declares. Point the relation at an entity with a single declared key.
- Refused with "Relation field "Orders.customerId" is stored as text but its target key "Customers.id" is stored as uuid, and a foreign key needs both columns of one type; declare "customerId" with the type and format of "Customers.id"": On Supabase and Data Connect a relation is a foreign key, which compares the stored column types verbatim: a plain `type: string` and a `format: uuid` key differ. Give the field exactly the type and format of the target key.
- Refused with "Relation field "total" must have the type of the target key "id"": The holding field carries the target's key, so it carries the key's type.
- Refused with "Relation field "customerId" must be nullable to take onDelete "setNull"": Supabase only. Either add `nullable: true` to the field, or change `onDelete` to `restrict` or `cascade`.
- Refused with "Relation "customerId": store "firestore" has no foreign keys, so it carries no onDelete; deletes leave dependent rows in place": Firestore, RTDB and Convex execute no `onDelete`. Remove `onDelete` from the relation; if dependent rows must go with the target, delete them in a connector operation.
- Refused with "Relation "customerId": a relation into another graph gets no foreign key, so it carries no onDelete; deletes leave dependent rows in place": Only relations inside the graph get a foreign key. Remove `onDelete` from the relation that targets `<versionId>.yaml#/Name`.
- Refused with "Relation "customerId": store "supabase" executes onDelete through its foreign key; declare onDelete": Supabase and Data Connect need the action their foreign key runs. Add `onDelete`: on Data Connect `cascade` for a required field and `setNull` for an optional one; on Supabase `restrict`, `cascade`, or `setNull` on a nullable field.
- Refused with "Relation "customerId": Data Connect cascades only through a required field; add "customerId" to required or use onDelete "setNull"": Data Connect derives the action from the field's nullability. Add the field to the row schema's `required`, or switch to `setNull`.
- Refused with "Relation "customerId": Data Connect sets null only on an optional field; drop "customerId" from required or use onDelete "cascade"": Take the field out of the row schema's `required`, or switch to `cascade`.
- Refused with "Relation "customerId": Data Connect has no onDelete "restrict"; its foreign keys cascade or set null": Use `cascade` with the field in `required`, or `setNull` with it out of `required`.
- Refused with "Entity declares 2 parent relations; at most one is allowed": An entity has one owner. Keep one `parent` relation and make the others `ref`.
- Refused with "store "convex" has no parentNesting and no relationPhysical, so it carries no parent relation": The graph's store cannot own children. Use `kind: ref`; removing dependent rows is a connector operation of its own.
- Refused with "Parent relations form a cycle: Orders → Lines → Orders": Ownership and cascades run one way. Turn one relation of the cycle into a `ref`, or drop its cascade.
- Refused with ""Notes" nests under "Lines", which itself nests under "Orders"; store "rtdb" addresses one level of nesting": The store nests one level deep. Make the deeper relation a `ref`.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/database/Rt6bK1p.yaml at Presence:
```yaml
kind: entity
relations: {}
```

### entity defaults


#### Fields
- defaults: DatabaseFieldDefaultsDictionary, required

##### DatabaseFieldDefaultsDictionary - Defaults of an entity keyed by field name; a literal or a `${...}` expression applied on insert


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
The whole entity is shown: its `defaults` compiles together with the rest of it.
##### entity.supabase (Tenants with Memberships, Invoices, InvoiceLines, Articles, TenantCounters (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (Memberships with Tenants, Invoices, InvoiceLines, Articles, TenantCounters (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (Invoices (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (InvoiceLines (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (Articles (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (TenantCounters (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

#### Rules the validators hold it to
- Refused with "Default field "missing" is not declared in the row schema": Add the field to the row schema, or drop the default.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/database/Rt6bK1p.yaml at Presence:
```yaml
kind: entity
defaults: {}
```

### entity fieldAccess


#### Fields
- fieldAccess: DatabaseFieldAccessDictionary, required

##### DatabaseFieldAccessDictionary - Field level access of an entity keyed by field name


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
The whole entity is shown: its `fieldAccess` compiles together with the rest of it.
##### entity.supabase (Tenants with Memberships, Invoices, InvoiceLines, Articles, TenantCounters (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (Memberships with Tenants, Invoices, InvoiceLines, Articles, TenantCounters (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (Invoices (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (InvoiceLines (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (Articles (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (TenantCounters (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

#### Rules the validators hold it to
- Refused with "Field access field "missing" is not declared in the row schema": `fieldAccess` is keyed by a field of the row.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/database/Rt6bK1p.yaml at Presence:
```yaml
kind: entity
fieldAccess: {}
```

### entity access


#### Fields
- access: DatabaseAccess, required

##### DatabaseAccess - Access rules of a database entity, one rule per action
- create: DatabaseAccessRule, required
- read: DatabaseAccessRule, required
- update: DatabaseAccessRule, required
- delete: DatabaseAccessRule, required

##### DatabaseAccessRule - Who may perform an action. A subject is sugar over a predicate; the predicate is a `${...}` expression in the restricted subset (auth.uid, auth.claims.*, doc.*, input.*, parent.*, comparisons, in, and, or, not, and exists(target, { field: value }) looking one row up in another entity) that compiles to every store's rules language
One of: DatabaseAccessSubject, DatabaseAccessOwnerRule, DatabaseAccessClaimRule, DatabaseAccessExpressionRule


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
The whole entity is shown: its `access` compiles together with the rest of it.
##### entity.supabase (Tenants with Memberships, Invoices, InvoiceLines, Articles, TenantCounters (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (Memberships with Tenants, Invoices, InvoiceLines, Articles, TenantCounters (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (Invoices (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (InvoiceLines (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (Articles (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (TenantCounters (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

#### Rules the validators hold it to
- Refused with "access predicate allows only auth, doc, input, parent, comparisons, in, and, or, not and exists(): a + 1": The fragment is the part outside the subset. Boolean operators are the words `and`, `or`, `not`: `&&`, `||` and `!` are not accepted. There is no ternary, no arithmetic and no function but `exists`.
- Refused with "access rule is not a predicate": A rule is one of `everyone`, `authenticated`, `nobody`, `{ owner: field }`, `{ claim: name, in: [...] }` or `{ expression: ''${...}'' }`. A bare string that is not one of the three subjects is not a rule.
- Refused with "action "read" has no incoming row, input.customerId is not available": `input` exists only on `create` and `update`. Read `doc` instead.
- Refused with "action "create" has no existing row, doc.customerId is not available": On `create` there is no stored row yet. Read `input` instead.
- Refused with "parent.ownerId requires a relation of kind "parent" on the entity": Either add the `parent` relation, or stop reading `parent`.
- Refused with "exists target "#/Members" does not resolve to an entity": The `exists` target is a ref to an entity of this graph or of a database dependency.
- Refused with "store "firestore" can only look a row up by its key, exists on "#/Members" must match exactly [id]": Firestore and RTDB evaluate a rule against a whole query and look a row up by its key only. Match exactly the key fields of the looked-up entity.
- Refused with "store "supabase" checks the stored row and the written row of an update apart, so one condition cannot read both: doc.status, input.status": On Supabase each condition of an `update` rule joined by `and` reads either `doc.` or `input.`, never both. Split the comparison into two conditions.
- Refused with "Orders.id is a UUID field, but auth.uid is a string in Data Connect, so they cannot be compared. Declare id in Orders as type: string without format: uuid.": Data Connect cannot match the caller identity against a UUID field. The fix is on the entity the message names, which may be another entity than the one whose rule reports it: make the field a plain `type: string` without `format: uuid`.
- Refused with "Orders.total (a numeric column) cannot be compared with auth.uid (a uuid value)": Supabase compares by column type, and no cast turns one side into the other. Change the type of the field, or compare it with a value of its own type.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/database/documents-store.yaml at Authors:
```yaml
kind: entity
access:
  create: authenticated
  read: everyone
  update:
    owner: userId
  delete: nobody
```

### entity indexes


#### Fields
- indexes: DatabaseIndexesList, required

##### DatabaseIndexesList - Indexes declared on a database entity


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
The whole entity is shown: its `indexes` compiles together with the rest of it.
##### entity.supabase (Tenants with Memberships, Invoices, InvoiceLines, Articles, TenantCounters (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (Memberships with Tenants, Invoices, InvoiceLines, Articles, TenantCounters (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (Invoices (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (InvoiceLines (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (Articles (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (TenantCounters (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

#### Rules the validators hold it to
- Refused with "Index field "missing" is not declared in the row schema": Index the fields the row actually has.
- Refused with "Duplicate index name "byCustomerCreated"": Index names are unique inside the entity.
- Refused with "Index driver names store "rtdb" but the entity is on "firestore"": Every index driver carries the entity's own store, in that store's shape.
- Refused with "store "rtdb" has no indexComposite": The store indexes one field at a time. Split the index; the store is the graph's and cannot be changed.
- Refused with "store "firestore" has no indexUnique": Drop `unique: true`; uniqueness has to be enforced by the writing operation instead.
- Refused with "store "firestore" has no indexSearch": The index kind does not exist on the graph's store. Use `btree`.
- Refused with "store "rtdb" has no filterContains": The store cannot index an array field for `contains`. Index scalar fields only.
- Refused with "A vector index takes the "hnsw" or "ivfflat" method, not "btree"": The pgvector methods serve `kind: vector`. Name `hnsw` or `ivfflat` in the Supabase index driver.
- Refused with "Index method "hnsw" serves a vector index, but the kind is "btree"": `hnsw` and `ivfflat` index a vector alone. Name `btree`, `hash`, `gin`, `gist` or `brin`.
- Refused with "A vector index covers exactly one field, not 2": pgvector has no multicolumn index. Keep the embedding field alone in `fields`.
- Refused with "Vector index field "total" needs the column type "vector(<dimensions>)" in the entity driver columnTypes": Set `columnTypes.<field>` of the entity driver to `vector(<dimensions>)`, for example `vector(1536)`.
- Refused with "Index "byCustomerCreated" reads 2 fields as arrays; Firestore indexes at most one array field per index": A Firestore index reads at most one array field. Keep one array field per index.
- Refused with "Index "wide" covers 101 fields; a Firestore composite index covers at most 100": Narrow the index to the fields the query reads.
- Refused with "Index name "by_key" is the index Convex keeps on the key": A Convex index name is an identifier of at most 64 characters that does not start with an underscore; `by_key`, `by_id` and `by_creation_time` are taken.
- Refused with "Index "byId" covers [id], the fields of the key, which Convex already indexes as "by_key"; Convex refuses two indexes with the same fields": Convex keeps `by_key` on the key and refuses two indexes over the same fields. Drop the index, or add a field that makes it serve another query.
- Refused with "Index "wide" filters on 17 fields; Convex takes at most 16": A Convex index lists a field once and covers at most 15 fields; a table holds at most 32 indexes with `by_key`, 4 `search` and 4 `vector` ones; `filterFields` take at most 16 fields and a vector index 2 to 4096 `dimensions`.
- Refused with "Index name "pkey" becomes "orders_pkey", the name Postgres gives the primary key index of the table; Postgres refuses two relations of one name in a schema": On Supabase an index is named `<table>_<name>` in snake case. Rename the index so no two spell the same name and none is `pkey`.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/database/d3Fq8Zt.yaml at Customers:
```yaml
kind: entity
indexes: []
```

### entity driver


#### Fields
- driver: DatabaseEntityDriver, required

##### DatabaseEntityDriver - Store specifics of an entity, discriminated by store
One of: FirestoreEntityDriver, RtdbEntityDriver, DataConnectEntityDriver, SupabaseEntityDriver, ConvexEntityDriver

##### FirestoreEntityDriver - Firestore protocol of an entity, structured settings compiled into rules and collection configuration
- store: one of "firestore", required
- ttlField: string, required, nullable: true - Field used as the collection's TTL policy, null for none
- maxListLimit: integer, required, nullable: true - Largest page a list query may ask for, enforced in the rules; null for no bound
- checks: DatabaseChecksList, required

##### RtdbEntityDriver - Realtime Database protocol of an entity, structured settings compiled into rules
- store: one of "rtdb", required
- indexOn: string[], required - Extra `.indexOn` keys beyond the declared indexes
- maxListLimit: integer, required, nullable: true - Largest page a list query may ask for, enforced in the rules; null for no bound
- checks: DatabaseChecksList, required

##### DataConnectEntityDriver - Data Connect specifics of an entity
- store: one of "data-connect", required
- columnTypes: DatabaseColumnTypesDictionary, required

##### SupabaseEntityDriver - Supabase (Postgres) protocol of an entity, structured settings compiled into DDL, grants and row level security
- store: one of "supabase", required
- columnTypes: DatabaseColumnTypesDictionary, required
- grants: SupabaseGrantsList, required
- checks: DatabaseChecksList, required

##### ConvexEntityDriver - Convex specifics of an entity
- store: one of "convex", required


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
The whole entity is shown: its `driver` compiles together with the rest of it.
##### entity.supabase (Tenants with Memberships, Invoices, InvoiceLines, Articles, TenantCounters (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (Memberships with Tenants, Invoices, InvoiceLines, Articles, TenantCounters (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (Invoices (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (InvoiceLines (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (Articles (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

##### entity.supabase (TenantCounters (dsl-database-entity-supabase))
The same, word for word, as under "entity key" above.

#### Rules the validators hold it to
- Refused with "Check field "missing" is not declared in the row schema": A driver check filters on a field of the row.
- Refused with "Check field "total" is not nullable, so isNull never holds": Drop the check, or make the field nullable.
- Refused with "an empty "or" has no meaning; remove it or add a condition": A group of a check filter holds at least one condition. Remove it or add one.
- Refused with "TTL field "total" must be a date-time field": A TTL points at a `type: string, format: date-time` field of the row.
- Refused with "Column type field "missing" is not declared in the row schema": `columnTypes` is keyed by a field of the row.
- Refused with "Column type "String" of field "status" is not a PostgreSQL type. Use one such as text, varchar(64), integer, bigint, numeric(12,2), boolean, uuid, date, timestamptz or jsonb": `columnTypes` holds PostgreSQL column types (`text`, `varchar(64)`, `integer`, `numeric(12,2)`, `timestamptz`), never GraphQL scalars such as `String` or `Int`. Remove the entry to keep the default column type.
- Refused with "store "supabase" has no ttl": Only Firestore expires rows by a TTL field. Remove it; expiring rows is an operation of its own elsewhere.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/database/documents-store.yaml at Authors:
```yaml
kind: entity
driver:
  store: convex
```
