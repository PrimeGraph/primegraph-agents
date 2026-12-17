---
name: knowledge-every-operation-kind-of-the-store-750b2b02
description: "Reference text the PrimeGraph agents load at their start; it is never invoked by hand."
user-invocable: false
---

## Every operation kind of the store

### operation get
Read one row by key; the natural result is Row | null

#### Facts
Stores that run it: firestore, rtdb, data-connect, supabase, convex.

#### Fields
##### DatabaseGetOperation - Read one row by key; the natural result is Row | null
- kind: one of "get", required
- target: string, required - Entity ref in a DatabaseGraph dependency: versionId.yaml#/Name
- input: LogicTypeRef, required
- output: LogicTypeRef, required - Declared result type, compatible with the natural result
- access: DatabaseAccessRule, required, nullable: true - Tightening of the entity access; null for none. Accepted only on stores with a server artefact
- key: string, required - `${...}` expression yielding the key; an object for composite keys
- include: DatabaseIncludeDictionary, required

##### LogicTypeRef - A reference to a type — external, inline, or void
One of: LogicExternalTypeRef, LogicInternalTypeRef, LogicVoidTypeRef

##### DatabaseAccessRule - Who may perform an action. A subject is sugar over a predicate; the predicate is a `${...}` expression in the restricted subset (auth.uid, auth.claims.*, doc.*, input.*, parent.*, comparisons, in, and, or, not, and exists(target, { field: value }) looking one row up in another entity) that compiles to every store's rules language
One of: DatabaseAccessSubject, DatabaseAccessOwnerRule, DatabaseAccessClaimRule, DatabaseAccessExpressionRule

##### DatabaseIncludeDictionary - Relation traversals keyed by the result field name

##### LogicExternalTypeRef - References a type defined in an external models graph file
- kind: one of "external", required
- $ref: string, required - TypeRef string: file.yaml#/TypeName

##### LogicInternalTypeRef - Defines a type inline using OpenAPI 3.0.4 Schema Object
- kind: one of "internal", required
- schema: JsonSchema, required

##### LogicVoidTypeRef - Represents no type (void)
- kind: one of "void", required

##### DatabaseAccessSubject - Access rule without a condition
Members: "everyone", "authenticated", "nobody"

##### DatabaseAccessOwnerRule - The caller is the owner, auth.uid equals the named field of the row
- owner: string, required - Field of the entity that holds the owner user id

##### DatabaseAccessClaimRule - The caller carries a custom claim with one of the listed values
- claim: string, required - Custom claim name
- in: string[], required - Accepted claim values

##### DatabaseAccessExpressionRule - Predicate in the restricted expression subset
- expression: string, required - `${...}` predicate over auth, doc, input and parent


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### operation.data-connect.get (GetProject (dsl-database-connector-data-connect))
DSL:
```
GetProject:
  kind: get
  target: dsl-database-entity-data-connect.yaml#/Projects
  input:
    kind: internal
    schema:
      type: object
      required:
        - projectId
      properties:
        projectId:
          type: string
          format: uuid
  output:
    kind: internal
    schema:
      type: object
  access: null
  key: ${input.projectId}
  include:
    tasks:
      relation: Tasks
      select:
        - id
        - title
        - done
        - priority
      where: null
      order:
        - field: priority
          dir: desc
      limit: null
```
TypeScript:
```
--- artifacts/dataconnect/connector/dsl-database-connector-data-connect-connector-v1x0x0/getProject.gql
query getProject(
  $projectId: UUID!
)
@auth(expr: "(auth != null)") {
  x1: membersV1x0x0XJTzXVQis(
    where: { projectId: { eq: $projectId }, userId: { eq_expr: "auth.uid" } }
    limit: 1
  )
    @redact
    @check(expr: "this.size() > 0", message: "the operation is not permitted")
  {
    id
  }
  projectsV1x0x0XJTzXVQi(
    key: { id: $projectId }
  ) {
    id
    slug
    title
    ownerId
    archivedAt
    createdAt
    tasks: tasksV1x0x0XJTzXVQis_on_project {
      id
      title
      done
      priority
    }
  }
}
--- src/connector/DslDatabaseConnectorDataConnectConnector/client/GetProject.ts
import { executeMutation, executeQuery, mutationRef, queryRef } from 'firebase/data-connect';
import type { DataConnect } from 'firebase/data-connect';
import { z } from 'zod';
import { runtime } from '../../../runtime/index.ts';

/**
 * @export
 * @interface Input
 */
interface Input {
  /**
   * @type {string}
   * @memberof Input
   */
  projectId: string;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'projectId': ((json['projectId']).toLowerCase()),
  };
}

function InputToJSON(value?: Input | null): any {
  return InputToJSONTyped(value, false);
}

function InputToJSONTyped(value?: Input | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'projectId': ((value['projectId']).toLowerCase()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    projectId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
  }).strict(),
);

/**
 * Validate a JSON payload against the Input schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function InputValidate(json: any): Input {
  schemaOfInput.parse(json);
  return InputFromJSON(json);
}

/**
 * Check whether a value satisfies the Input schema.
 */
function instanceOfInput(value: any): value is Input {
  return schemaOfInput.safeParse(value).success;
}

/**
 * The zero value of Input: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfInput(): Input {
  return {
    projectId: "00000000-0000-0000-0000-000000000000",
  };
}

/**
 * @export
 */
type Output = { [key: string]: any; };

function OutputFromJSON(json: any): Output {
  return OutputFromJSONTyped(json, false);
}

function OutputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Output {
  if (json == null) {
    return json;
  }
  return json;
}

function OutputToJSON(value?: Output | null): any {
  if (value == null) {
    return value;
  }
  return value;
}

const schemaOfOutput: import('zod').ZodType = z.lazy(() => z.record(z.string(), z.unknown()));

/**
 * Validate a JSON payload against the Output schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function OutputValidate(json: any): Output {
  schemaOfOutput.parse(json);
  return OutputFromJSON(json);
}

/**
 * Check whether a value satisfies the Output schema.
 */
function instanceOfOutput(value: any): value is Output {
  return schemaOfOutput.safeParse(value).success;
}

/**
 * The zero value of Output: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfOutput(): Output {
  return {};
}

async function unit(dc: DataConnect, input: Input): Promise<Output | null> {
  const x0 = InputToJSON(input);

  const x1 = await executeQuery(
    queryRef<any, any>(
      dc,
      'getProject',
      {
        projectId: x0.projectId,
      },
    ),
  );

  const x2 = x1.data.projectsV1x0x0XJTzXVQi ?? null;

  return x2 === null ? null : OutputFromJSON(runtime.validateSchema(schemaOfOutput, x2, '$'));
}

export { unit as GetProject };
--- src/connector/DslDatabaseConnectorDataConnectConnector/client/index.ts
export * from './GetProject.ts';
--- src/connector/DslDatabaseConnectorDataConnectConnector/server/GetProject.ts
import type { DataConnect } from 'firebase-admin/data-connect';
import { z } from 'zod';
import { runtime } from '../../../runtime/index.ts';

/**
 * @export
 * @interface Input
 */
interface Input {
  /**
   * @type {string}
   * @memberof Input
   */
  projectId: string;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'projectId': ((json['projectId']).toLowerCase()),
  };
}

function InputToJSON(value?: Input | null): any {
  return InputToJSONTyped(value, false);
}

function InputToJSONTyped(value?: Input | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'projectId': ((value['projectId']).toLowerCase()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    projectId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
  }).strict(),
);

/**
 * Validate a JSON payload against the Input schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function InputValidate(json: any): Input {
  schemaOfInput.parse(json);
  return InputFromJSON(json);
}

/**
 * Check whether a value satisfies the Input schema.
 */
function instanceOfInput(value: any): value is Input {
  return schemaOfInput.safeParse(value).success;
}

/**
 * The zero value of Input: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfInput(): Input {
  return {
    projectId: "00000000-0000-0000-0000-000000000000",
  };
}

/**
 * @export
 */
type Output = { [key: string]: any; };

function OutputFromJSON(json: any): Output {
  return OutputFromJSONTyped(json, false);
}

function OutputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Output {
  if (json == null) {
    return json;
  }
  return json;
}

function OutputToJSON(value?: Output | null): any {
  if (value == null) {
    return value;
  }
  return value;
}

const schemaOfOutput: import('zod').ZodType = z.lazy(() => z.record(z.string(), z.unknown()));

/**
 * Validate a JSON payload against the Output schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function OutputValidate(json: any): Output {
  schemaOfOutput.parse(json);
  return OutputFromJSON(json);
}

/**
 * Check whether a value satisfies the Output schema.
 */
function instanceOfOutput(value: any): value is Output {
  return schemaOfOutput.safeParse(value).success;
}

/**
 * The zero value of Output: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfOutput(): Output {
  return {};
}

async function unit(dc: DataConnect, input: Input): Promise<Output | null> {
  const x0 = InputToJSON(input);

  const x1 = await dc.executeGraphql<any, any>(
    [
      'query getProject(',
      '  $projectId: UUID!',
      ')',
      '@auth(expr: "(auth != null)") {',
      '  x1: membersV1x0x0XJTzXVQis(',
      '    where: { projectId: { eq: $projectId }, userId: { eq_expr: "auth.uid" } }',
      '    limit: 1',
      '  )',
      '    @redact',
      '    @check(expr: "this.size() > 0", message: "the operation is not permitted")',
      '  {',
      '    id',
      '  }',
      '  projectsV1x0x0XJTzXVQi(',
      '    key: { id: $projectId }',
      '  ) {',
      '    id',
      '    slug',
      '    title',
      '    ownerId',
      '    archivedAt',
      '    createdAt',
      '    tasks: tasksV1x0x0XJTzXVQis_on_project {',
      '      id',
      '      title',
      '      done',
      '      priority',
      '    }',
      '  }',
      '}',
    ].join('\n'),
    {
      variables: {
        projectId: x0.projectId,
      },
    },
  );

  const x2 = x1.data.projectsV1x0x0XJTzXVQi ?? null;

  return x2 === null ? null : OutputFromJSON(runtime.validateSchema(schemaOfOutput, x2, '$'));
}

export { unit as GetProject };
--- src/connector/DslDatabaseConnectorDataConnectConnector/server/index.ts
export * from './GetProject.ts';
```
Imports: import { executeMutation, executeQuery, mutationRef, queryRef } from 'firebase/data-connect';; import type { DataConnect } from 'firebase/data-connect';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import type { DataConnect } from 'firebase-admin/data-connect';
Runtime helpers: validateSchema

#### Rules the validators hold it to
- Refused with "output is not compatible with the natural result of "get"": The declared result matches the kind's natural shape: a row for `insert`, `upsert` and a keyed `update`; `{ items, nextCursor }` for `select`; a list of rows for `search`; `{ count }` for a write by filter; the row for `get` and a keyed `delete`, whose absence is in the signature, not in the declared type. Narrowing with `select` narrows the output with it.
- Refused with "output does not declare "customerId", which the natural result of "get" carries": The output names fields but leaves one out, and the result is validated strictly. Name every field of the row (plus every `include` key), or declare `type: object` with no `properties` to take the whole result untyped.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/database-connector/chat-connector.yaml at GetPresence:
```yaml
kind: get
target: database-chat-store-head.yaml#/Presence
input:
  kind: internal
  schema:
    type: object
    required:
      - uid
    properties:
      uid:
        type: string
output:
  kind: internal
  schema:
    type: object
access: null
key: ${input.uid}
include: {}
```

### operation select
Query rows; the natural result is { items: Row[], nextCursor: string | null }

#### Facts
Stores that run it: firestore, rtdb, data-connect, supabase, convex.

#### Fields
##### DatabaseSelectOperation - Query rows; the natural result is { items: Row[], nextCursor: string | null }
- kind: one of "select", required
- target: string, required - Entity ref in a DatabaseGraph dependency: versionId.yaml#/Name
- input: LogicTypeRef, required
- output: LogicTypeRef, required - Declared result type, compatible with the natural result
- access: DatabaseAccessRule, required, nullable: true - Tightening of the entity access; null for none
- where: DatabaseWhere, required, nullable: true - Filter tree, null for every row
- order: DatabaseOrderList, required
- limit: string, required - Page size as a literal or expression
- cursor: string, required, nullable: true - Keyset cursor over `order` as a literal or expression, null for the first page only
- select: string[], required - Projected fields, empty for the whole row
- include: DatabaseIncludeDictionary, required

##### LogicTypeRef - A reference to a type — external, inline, or void
One of: LogicExternalTypeRef, LogicInternalTypeRef, LogicVoidTypeRef

##### DatabaseAccessRule - spelled out above, at its first use.

##### DatabaseWhere - Filter tree of a query; a boolean group or a single condition
One of: DatabaseWhereAnd, DatabaseWhereOr, DatabaseWhereNot, DatabaseCondition

##### DatabaseOrderList - Sort keys of a query

##### DatabaseIncludeDictionary - Relation traversals keyed by the result field name

##### LogicExternalTypeRef - References a type defined in an external models graph file
- kind: one of "external", required
- $ref: string, required - TypeRef string: file.yaml#/TypeName

##### LogicInternalTypeRef - Defines a type inline using OpenAPI 3.0.4 Schema Object
- kind: one of "internal", required
- schema: JsonSchema, required

##### LogicVoidTypeRef - Represents no type (void)
- kind: one of "void", required

##### DatabaseAccessSubject - Access rule without a condition
Members: "everyone", "authenticated", "nobody"

##### DatabaseAccessOwnerRule - The caller is the owner, auth.uid equals the named field of the row
- owner: string, required - Field of the entity that holds the owner user id

##### DatabaseAccessClaimRule - The caller carries a custom claim with one of the listed values
- claim: string, required - Custom claim name
- in: string[], required - Accepted claim values

##### DatabaseAccessExpressionRule - Predicate in the restricted expression subset
- expression: string, required - `${...}` predicate over auth, doc, input and parent

##### DatabaseWhereAnd - Every nested filter must hold
- and: DatabaseWhereList, required

##### DatabaseWhereOr - At least one nested filter must hold
- or: DatabaseWhereList, required

##### DatabaseWhereNot - The nested filter must not hold
- not: DatabaseWhere, required

##### DatabaseCondition - One comparison of a field against a value
- field: string, required - Field of the target entity
- op: DatabaseFilterOp, required
- value: string, required - A literal or a `${...}` expression over input and auth; for isNull the value is not read (isNull means the field is null; "is not null" is an isNull inside a `not`)


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### operation.data-connect.select (ListProjectTasks (dsl-database-connector-data-connect))
DSL:
```
ListProjectTasks:
  kind: select
  target: dsl-database-entity-data-connect.yaml#/Tasks
  input:
    kind: internal
    schema:
      type: object
      required:
        - projectId
        - pageSize
      properties:
        projectId:
          type: string
          format: uuid
        pageSize:
          type: integer
        cursor:
          type: string
          nullable: true
  output:
    kind: internal
    schema:
      type: object
  access: null
  where:
    and:
      - field: projectId
        op: eq
        value: ${input.projectId}
      - field: done
        op: eq
        value: 'false'
  order:
    - field: priority
      dir: desc
  limit: ${input.pageSize}
  cursor: ${input.cursor}
  select:
    - id
    - title
    - priority
    - assigneeId
  include:
    assignee:
      relation: assigneeId
      select:
        - id
        - userId
      where: null
      order: []
      limit: null
```
TypeScript:
```
--- artifacts/dataconnect/connector/dsl-database-connector-data-connect-connector-v1x0x0/listProjectTasks.gql
query listProjectTasks(
  $projectId: UUID!
  $pageSize: Int!
  $pageOffset: Int!
)
@auth(expr: "(auth != null)") {
  tasksV1x0x0XJTzXVQis(
    where: { projectId: { eq: $projectId }, done: { eq: false } }
    orderBy: [{ priority: DESC }, { id: DESC }]
    limit: $pageSize
    offset: $pageOffset
  ) {
    id
    title
    priority
    assigneeId
    assignee: assignee {
      id
      userId
    }
  }
}
--- src/connector/DslDatabaseConnectorDataConnectConnector/client/ListProjectTasks.ts
import { executeMutation, executeQuery, mutationRef, queryRef } from 'firebase/data-connect';
import type { DataConnect } from 'firebase/data-connect';
import { z } from 'zod';
import { runtime } from '../../../runtime/index.ts';

/**
 * @export
 * @interface Input
 */
interface Input {
  /**
   * @type {string}
   * @memberof Input
   */
  projectId: string;
  /**
   * @type {number}
   * @memberof Input
   */
  pageSize: number;
  /**
   * @type {string}
   * @memberof Input
   */
  cursor?: string | null;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'projectId': ((json['projectId']).toLowerCase()),
    'pageSize': json['pageSize'],
    'cursor': json['cursor'],
  };
}

function InputToJSON(value?: Input | null): any {
  return InputToJSONTyped(value, false);
}

function InputToJSONTyped(value?: Input | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'projectId': ((value['projectId']).toLowerCase()),
    'pageSize': value['pageSize'],
    ...(value['cursor'] === undefined ? {} : { 'cursor': value['cursor'] }),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    projectId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    pageSize: z.number().int(),
    cursor: z.string().nullable().optional(),
  }).strict(),
);

/**
 * Validate a JSON payload against the Input schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function InputValidate(json: any): Input {
  schemaOfInput.parse(json);
  return InputFromJSON(json);
}

/**
 * Check whether a value satisfies the Input schema.
 */
function instanceOfInput(value: any): value is Input {
  return schemaOfInput.safeParse(value).success;
}

/**
 * The zero value of Input: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfInput(): Input {
  return {
    projectId: "00000000-0000-0000-0000-000000000000",
    pageSize: 0,
  };
}

/**
 * @export
 */
type Output = { [key: string]: any; };

function OutputFromJSON(json: any): Output {
  return OutputFromJSONTyped(json, false);
}

function OutputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Output {
  if (json == null) {
    return json;
  }
  return json;
}

function OutputToJSON(value?: Output | null): any {
  if (value == null) {
    return value;
  }
  return value;
}

const schemaOfOutput: import('zod').ZodType = z.lazy(() => z.record(z.string(), z.unknown()));

/**
 * Validate a JSON payload against the Output schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function OutputValidate(json: any): Output {
  schemaOfOutput.parse(json);
  return OutputFromJSON(json);
}

/**
 * Check whether a value satisfies the Output schema.
 */
function instanceOfOutput(value: any): value is Output {
  return schemaOfOutput.safeParse(value).success;
}

/**
 * The zero value of Output: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfOutput(): Output {
  return {};
}

async function unit(dc: DataConnect, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  let x1 = 0;

  if (input.cursor !== null && input.cursor !== undefined) {
    x1 = (JSON.parse(input.cursor) as number[])[0];
  }

  const x2 = await executeQuery(
    queryRef<any, any>(
      dc,
      'listProjectTasks',
      {
        projectId: x0.projectId,
        pageSize: x0.pageSize,
        pageOffset: x1,
      },
    ),
  );

  const x3 = x2.data.tasksV1x0x0XJTzXVQis;

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, {
    items: x3,
    nextCursor: x3.length === 0 ? null : JSON.stringify([x1 + x3.length]),
  }, '$'));
}

export { unit as ListProjectTasks };
--- src/connector/DslDatabaseConnectorDataConnectConnector/client/index.ts
export * from './ListProjectTasks.ts';
--- src/connector/DslDatabaseConnectorDataConnectConnector/server/ListProjectTasks.ts
import type { DataConnect } from 'firebase-admin/data-connect';
import { z } from 'zod';
import { runtime } from '../../../runtime/index.ts';

/**
 * @export
 * @interface Input
 */
interface Input {
  /**
   * @type {string}
   * @memberof Input
   */
  projectId: string;
  /**
   * @type {number}
   * @memberof Input
   */
  pageSize: number;
  /**
   * @type {string}
   * @memberof Input
   */
  cursor?: string | null;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'projectId': ((json['projectId']).toLowerCase()),
    'pageSize': json['pageSize'],
    'cursor': json['cursor'],
  };
}

function InputToJSON(value?: Input | null): any {
  return InputToJSONTyped(value, false);
}

function InputToJSONTyped(value?: Input | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'projectId': ((value['projectId']).toLowerCase()),
    'pageSize': value['pageSize'],
    ...(value['cursor'] === undefined ? {} : { 'cursor': value['cursor'] }),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    projectId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    pageSize: z.number().int(),
    cursor: z.string().nullable().optional(),
  }).strict(),
);

/**
 * Validate a JSON payload against the Input schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function InputValidate(json: any): Input {
  schemaOfInput.parse(json);
  return InputFromJSON(json);
}

/**
 * Check whether a value satisfies the Input schema.
 */
function instanceOfInput(value: any): value is Input {
  return schemaOfInput.safeParse(value).success;
}

/**
 * The zero value of Input: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfInput(): Input {
  return {
    projectId: "00000000-0000-0000-0000-000000000000",
    pageSize: 0,
  };
}

/**
 * @export
 */
type Output = { [key: string]: any; };

function OutputFromJSON(json: any): Output {
  return OutputFromJSONTyped(json, false);
}

function OutputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Output {
  if (json == null) {
    return json;
  }
  return json;
}

function OutputToJSON(value?: Output | null): any {
  if (value == null) {
    return value;
  }
  return value;
}

const schemaOfOutput: import('zod').ZodType = z.lazy(() => z.record(z.string(), z.unknown()));

/**
 * Validate a JSON payload against the Output schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function OutputValidate(json: any): Output {
  schemaOfOutput.parse(json);
  return OutputFromJSON(json);
}

/**
 * Check whether a value satisfies the Output schema.
 */
function instanceOfOutput(value: any): value is Output {
  return schemaOfOutput.safeParse(value).success;
}

/**
 * The zero value of Output: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfOutput(): Output {
  return {};
}

async function unit(dc: DataConnect, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  let x1 = 0;

  if (input.cursor !== null && input.cursor !== undefined) {
    x1 = (JSON.parse(input.cursor) as number[])[0];
  }

  const x2 = await dc.executeGraphql<any, any>(
    [
      'query listProjectTasks(',
      '  $projectId: UUID!',
      '  $pageSize: Int!',
      '  $pageOffset: Int!',
      ')',
      '@auth(expr: "(auth != null)") {',
      '  tasksV1x0x0XJTzXVQis(',
      '    where: { projectId: { eq: $projectId }, done: { eq: false } }',
      '    orderBy: [{ priority: DESC }, { id: DESC }]',
      '    limit: $pageSize',
      '    offset: $pageOffset',
      '  ) {',
      '    id',
      '    title',
      '    priority',
      '    assigneeId',
      '    assignee: assignee {',
      '      id',
      '      userId',
      '    }',
      '  }',
      '}',
    ].join('\n'),
    {
      variables: {
        projectId: x0.projectId,
        pageSize: x0.pageSize,
        pageOffset: x1,
      },
    },
  );

  const x3 = x2.data.tasksV1x0x0XJTzXVQis;

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, {
    items: x3,
    nextCursor: x3.length === 0 ? null : JSON.stringify([x1 + x3.length]),
  }, '$'));
}

export { unit as ListProjectTasks };
--- src/connector/DslDatabaseConnectorDataConnectConnector/server/index.ts
export * from './ListProjectTasks.ts';
```
Imports: import { executeMutation, executeQuery, mutationRef, queryRef } from 'firebase/data-connect';; import type { DataConnect } from 'firebase/data-connect';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import type { DataConnect } from 'firebase-admin/data-connect';
Runtime helpers: validateSchema
##### operation.data-connect.select (SearchTasks (dsl-database-connector-data-connect))
DSL:
```
SearchTasks:
  kind: select
  target: dsl-database-entity-data-connect.yaml#/Tasks
  input:
    kind: internal
    schema:
      type: object
      required:
        - prefix
        - tag
        - pageSize
      properties:
        prefix:
          type: string
        tag:
          type: string
        pageSize:
          type: integer
  output:
    kind: internal
    schema:
      type: object
  access: null
  where:
    or:
      - field: title
        op: startsWith
        value: ${input.prefix}
      - field: tags
        op: contains
        value: ${input.tag}
  order: []
  limit: ${input.pageSize}
  cursor: null
  select: []
  include: {}
```
TypeScript:
```
--- artifacts/dataconnect/connector/dsl-database-connector-data-connect-connector-v1x0x0/searchTasks.gql
query searchTasks(
  $prefix: String!
  $tag: String!
  $pageSize: Int!
)
@auth(expr: "(auth != null)") {
  tasksV1x0x0XJTzXVQis(
    where: { _or: [{ title: { startsWith: $prefix } }, { tags: { includes: $tag } }] }
    limit: $pageSize
  ) {
    id
    projectId
    assigneeId
    title
    done
    priority
    tags
    createdAt
  }
}
--- src/connector/DslDatabaseConnectorDataConnectConnector/client/SearchTasks.ts
import { executeMutation, executeQuery, mutationRef, queryRef } from 'firebase/data-connect';
import type { DataConnect } from 'firebase/data-connect';
import { z } from 'zod';
import { runtime } from '../../../runtime/index.ts';

/**
 * @export
 * @interface Input
 */
interface Input {
  /**
   * @type {string}
   * @memberof Input
   */
  prefix: string;
  /**
   * @type {string}
   * @memberof Input
   */
  tag: string;
  /**
   * @type {number}
   * @memberof Input
   */
  pageSize: number;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'prefix': json['prefix'],
    'tag': json['tag'],
    'pageSize': json['pageSize'],
  };
}

function InputToJSON(value?: Input | null): any {
  return InputToJSONTyped(value, false);
}

function InputToJSONTyped(value?: Input | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'prefix': value['prefix'],
    'tag': value['tag'],
    'pageSize': value['pageSize'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({ prefix: z.string(), tag: z.string(), pageSize: z.number().int() }).strict(),
);

/**
 * Validate a JSON payload against the Input schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function InputValidate(json: any): Input {
  schemaOfInput.parse(json);
  return InputFromJSON(json);
}

/**
 * Check whether a value satisfies the Input schema.
 */
function instanceOfInput(value: any): value is Input {
  return schemaOfInput.safeParse(value).success;
}

/**
 * The zero value of Input: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfInput(): Input {
  return {
    prefix: "",
    tag: "",
    pageSize: 0,
  };
}

/**
 * @export
 */
type Output = { [key: string]: any; };

function OutputFromJSON(json: any): Output {
  return OutputFromJSONTyped(json, false);
}

function OutputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Output {
  if (json == null) {
    return json;
  }
  return json;
}

function OutputToJSON(value?: Output | null): any {
  if (value == null) {
    return value;
  }
  return value;
}

const schemaOfOutput: import('zod').ZodType = z.lazy(() => z.record(z.string(), z.unknown()));

/**
 * Validate a JSON payload against the Output schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function OutputValidate(json: any): Output {
  schemaOfOutput.parse(json);
  return OutputFromJSON(json);
}

/**
 * Check whether a value satisfies the Output schema.
 */
function instanceOfOutput(value: any): value is Output {
  return schemaOfOutput.safeParse(value).success;
}

/**
 * The zero value of Output: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfOutput(): Output {
  return {};
}

async function unit(dc: DataConnect, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await executeQuery(
    queryRef<any, any>(
      dc,
      'searchTasks',
      {
        prefix: x0.prefix,
        tag: x0.tag,
        pageSize: x0.pageSize,
      },
    ),
  );

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, {
    items: x1.data.tasksV1x0x0XJTzXVQis,
    nextCursor: null,
  }, '$'));
}

export { unit as SearchTasks };
--- src/connector/DslDatabaseConnectorDataConnectConnector/client/index.ts
export * from './SearchTasks.ts';
--- src/connector/DslDatabaseConnectorDataConnectConnector/server/SearchTasks.ts
import type { DataConnect } from 'firebase-admin/data-connect';
import { z } from 'zod';
import { runtime } from '../../../runtime/index.ts';

/**
 * @export
 * @interface Input
 */
interface Input {
  /**
   * @type {string}
   * @memberof Input
   */
  prefix: string;
  /**
   * @type {string}
   * @memberof Input
   */
  tag: string;
  /**
   * @type {number}
   * @memberof Input
   */
  pageSize: number;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'prefix': json['prefix'],
    'tag': json['tag'],
    'pageSize': json['pageSize'],
  };
}

function InputToJSON(value?: Input | null): any {
  return InputToJSONTyped(value, false);
}

function InputToJSONTyped(value?: Input | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'prefix': value['prefix'],
    'tag': value['tag'],
    'pageSize': value['pageSize'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({ prefix: z.string(), tag: z.string(), pageSize: z.number().int() }).strict(),
);

/**
 * Validate a JSON payload against the Input schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function InputValidate(json: any): Input {
  schemaOfInput.parse(json);
  return InputFromJSON(json);
}

/**
 * Check whether a value satisfies the Input schema.
 */
function instanceOfInput(value: any): value is Input {
  return schemaOfInput.safeParse(value).success;
}

/**
 * The zero value of Input: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfInput(): Input {
  return {
    prefix: "",
    tag: "",
    pageSize: 0,
  };
}

/**
 * @export
 */
type Output = { [key: string]: any; };

function OutputFromJSON(json: any): Output {
  return OutputFromJSONTyped(json, false);
}

function OutputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Output {
  if (json == null) {
    return json;
  }
  return json;
}

function OutputToJSON(value?: Output | null): any {
  if (value == null) {
    return value;
  }
  return value;
}

const schemaOfOutput: import('zod').ZodType = z.lazy(() => z.record(z.string(), z.unknown()));

/**
 * Validate a JSON payload against the Output schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function OutputValidate(json: any): Output {
  schemaOfOutput.parse(json);
  return OutputFromJSON(json);
}

/**
 * Check whether a value satisfies the Output schema.
 */
function instanceOfOutput(value: any): value is Output {
  return schemaOfOutput.safeParse(value).success;
}

/**
 * The zero value of Output: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfOutput(): Output {
  return {};
}

async function unit(dc: DataConnect, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await dc.executeGraphql<any, any>(
    [
      'query searchTasks(',
      '  $prefix: String!',
      '  $tag: String!',
      '  $pageSize: Int!',
      ')',
      '@auth(expr: "(auth != null)") {',
      '  tasksV1x0x0XJTzXVQis(',
      '    where: { _or: [{ title: { startsWith: $prefix } }, { tags: { includes: $tag } }] }',
      '    limit: $pageSize',
      '  ) {',
      '    id',
      '    projectId',
      '    assigneeId',
      '    title',
      '    done',
      '    priority',
      '    tags',
      '    createdAt',
      '  }',
      '}',
    ].join('\n'),
    {
      variables: {
        prefix: x0.prefix,
        tag: x0.tag,
        pageSize: x0.pageSize,
      },
    },
  );

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, {
    items: x1.data.tasksV1x0x0XJTzXVQis,
    nextCursor: null,
  }, '$'));
}

export { unit as SearchTasks };
--- src/connector/DslDatabaseConnectorDataConnectConnector/server/index.ts
export * from './SearchTasks.ts';
```
Imports: import { executeMutation, executeQuery, mutationRef, queryRef } from 'firebase/data-connect';; import type { DataConnect } from 'firebase/data-connect';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import type { DataConnect } from 'firebase-admin/data-connect';
Runtime helpers: validateSchema

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/database-connector/billing-connector.yaml at ListMyMemberships:
```yaml
kind: select
target: database-billing-store-head.yaml#/Memberships
input:
  kind: internal
  schema:
    type: object
    required:
      - pageSize
    properties:
      pageSize:
        type: integer
output:
  kind: internal
  schema:
    type: object
access: null
where:
  field: userId
  op: eq
  value: ${auth.uid}
order:
  - field: tenantId
    dir: asc
limit: ${input.pageSize}
cursor: null
select:
  - tenantId
  - role
include: {}
```

### operation insert
Insert one row; the natural result is Row

#### Facts
Stores that run it: firestore, rtdb, data-connect, supabase, convex.

#### Fields
##### DatabaseInsertOperation - Insert one row; the natural result is Row
- kind: one of "insert", required
- target: string, required - Entity ref in a DatabaseGraph dependency: versionId.yaml#/Name
- input: LogicTypeRef, required
- output: LogicTypeRef, required - Declared result type, compatible with the natural result
- access: DatabaseAccessRule, required, nullable: true - Tightening of the entity access; null for none
- values: string, required - `${...}` object expression of the row; omitted fields take the entity defaults
- children: DatabaseChildrenDictionary, required

##### LogicTypeRef - A reference to a type — external, inline, or void
One of: LogicExternalTypeRef, LogicInternalTypeRef, LogicVoidTypeRef

##### DatabaseAccessRule - spelled out above, at its first use.

##### DatabaseChildrenDictionary - Child rows written together with an insert, keyed by the child entity name; each value is a `${...}` expression yielding the rows

##### LogicExternalTypeRef - References a type defined in an external models graph file
- kind: one of "external", required
- $ref: string, required - TypeRef string: file.yaml#/TypeName

##### LogicInternalTypeRef - Defines a type inline using OpenAPI 3.0.4 Schema Object
- kind: one of "internal", required
- schema: JsonSchema, required

##### LogicVoidTypeRef - Represents no type (void)
- kind: one of "void", required

##### DatabaseAccessSubject - Access rule without a condition
Members: "everyone", "authenticated", "nobody"

##### DatabaseAccessOwnerRule - The caller is the owner, auth.uid equals the named field of the row
- owner: string, required - Field of the entity that holds the owner user id

##### DatabaseAccessClaimRule - The caller carries a custom claim with one of the listed values
- claim: string, required - Custom claim name
- in: string[], required - Accepted claim values

##### DatabaseAccessExpressionRule - Predicate in the restricted expression subset
- expression: string, required - `${...}` predicate over auth, doc, input and parent


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### operation.data-connect.insert (CreateProject (dsl-database-connector-data-connect))
DSL:
```
CreateProject:
  kind: insert
  target: dsl-database-entity-data-connect.yaml#/Projects
  input:
    kind: internal
    schema:
      type: object
      required:
        - slug
        - title
        - tasks
      properties:
        slug:
          type: string
        title:
          type: string
        tasks:
          type: array
          items:
            type: object
  output:
    kind: internal
    schema:
      type: object
  access: null
  values: '${{ "slug": input.slug, "title": input.title, "ownerId": auth.uid }}'
  children:
    Tasks: ${input.tasks}
```
TypeScript:
```
--- artifacts/dataconnect/connector/dsl-database-connector-data-connect-connector-v1x0x0/createProject.gql
mutation createProject(
  $slug: String!
  $title: String!
)
@auth(expr: "(auth != null)") {
  projectsV1x0x0XJTzXVQi_insert(
    data: { slug: $slug, title: $title, ownerId_expr: "auth.uid" }
  )
}
--- artifacts/dataconnect/connector/dsl-database-connector-data-connect-connector-v1x0x0/createProject_row.gql
query createProject_row(
  $id: UUID!
)
@auth(expr: "(auth != null)") {
  projectsV1x0x0XJTzXVQi(
    key: { id: $id }
  ) {
    id
    slug
    title
    ownerId
    archivedAt
    createdAt
  }
}
--- src/connector/DslDatabaseConnectorDataConnectConnector/client/CreateProject.ts
import { executeMutation, executeQuery, mutationRef, queryRef } from 'firebase/data-connect';
import type { DataConnect } from 'firebase/data-connect';
import { z } from 'zod';
import { runtime } from '../../../runtime/index.ts';

/**
 * @export
 * @interface Input
 */
interface Input {
  /**
   * @type {string}
   * @memberof Input
   */
  slug: string;
  /**
   * @type {string}
   * @memberof Input
   */
  title: string;
  /**
   * @type {Array<{ [key: string]: any }>}
   * @memberof Input
   */
  tasks: Array<{ [key: string]: any }>;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'slug': json['slug'],
    'title': json['title'],
    'tasks': json['tasks'],
  };
}

function InputToJSON(value?: Input | null): any {
  return InputToJSONTyped(value, false);
}

function InputToJSONTyped(value?: Input | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'slug': value['slug'],
    'title': value['title'],
    'tasks': value['tasks'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    slug: z.string(),
    title: z.string(),
    tasks: z.array(z.record(z.string(), z.unknown())),
  }).strict(),
);

/**
 * Validate a JSON payload against the Input schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function InputValidate(json: any): Input {
  schemaOfInput.parse(json);
  return InputFromJSON(json);
}

/**
 * Check whether a value satisfies the Input schema.
 */
function instanceOfInput(value: any): value is Input {
  return schemaOfInput.safeParse(value).success;
}

/**
 * The zero value of Input: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfInput(): Input {
  return {
    slug: "",
    title: "",
    tasks: [],
  };
}

/**
 * @export
 */
type Output = { [key: string]: any; };

function OutputFromJSON(json: any): Output {
  return OutputFromJSONTyped(json, false);
}

function OutputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Output {
  if (json == null) {
    return json;
  }
  return json;
}

function OutputToJSON(value?: Output | null): any {
  if (value == null) {
    return value;
  }
  return value;
}

const schemaOfOutput: import('zod').ZodType = z.lazy(() => z.record(z.string(), z.unknown()));

/**
 * Validate a JSON payload against the Output schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function OutputValidate(json: any): Output {
  schemaOfOutput.parse(json);
  return OutputFromJSON(json);
}

/**
 * Check whether a value satisfies the Output schema.
 */
function instanceOfOutput(value: any): value is Output {
  return schemaOfOutput.safeParse(value).success;
}

/**
 * The zero value of Output: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfOutput(): Output {
  return {};
}

async function unit(dc: DataConnect, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await executeMutation(
    mutationRef<any, any>(
      dc,
      'createProject',
      {
        slug: x0.slug,
        title: x0.title,
      },
    ),
  );

  const x2 = x1.data.projectsV1x0x0XJTzXVQi_insert ?? null;

  if (x2 === null) {
    throw new Error('no row matched');
  }

  const x3 = await executeQuery(
    queryRef<any, any>(
      dc,
      'createProject_row',
      {
        id: x2.id,
      },
    ),
  );

  const x4 = x3.data.projectsV1x0x0XJTzXVQi ?? null;

  if (x4 === null) {
    throw new Error('no row matched');
  }

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x4, '$'));
}

export { unit as CreateProject };
--- src/connector/DslDatabaseConnectorDataConnectConnector/client/index.ts
export * from './CreateProject.ts';
```
Imports: import { executeMutation, executeQuery, mutationRef, queryRef } from 'firebase/data-connect';; import type { DataConnect } from 'firebase/data-connect';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';
Runtime helpers: validateSchema

#### Rules the validators hold it to
- Refused with "children key "Lines" is not an owned relation of "Orders"": `children` is keyed by the name of an entity whose `parent` relation points back at this one.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-database-connector-convex.yaml at CreateMyAuthor:
```yaml
kind: insert
target: dsl-database-entity-convex.yaml#/Authors
input:
  kind: internal
  schema:
    type: object
    required:
      - displayName
    properties:
      displayName:
        type: string
output:
  kind: internal
  schema:
    type: object
access: null
values: '${{ "userId": auth.uid, "displayName": input.displayName }}'
children: {}
```

### operation upsert
Insert or replace one row by key; the natural result is Row

#### Facts
Stores that run it: firestore, rtdb, data-connect, supabase, convex.

#### Fields
##### DatabaseUpsertOperation - Insert or replace one row by key; the natural result is Row
- kind: one of "upsert", required
- target: string, required - Entity ref in a DatabaseGraph dependency: versionId.yaml#/Name
- input: LogicTypeRef, required
- output: LogicTypeRef, required - Declared result type, compatible with the natural result
- access: DatabaseAccessRule, required, nullable: true - Tightening of the entity access; null for none
- key: string, required - `${...}` expression yielding the key
- values: string, required - `${...}` object expression of the row; omitted fields take the entity defaults

##### LogicTypeRef - A reference to a type — external, inline, or void
One of: LogicExternalTypeRef, LogicInternalTypeRef, LogicVoidTypeRef

##### DatabaseAccessRule - spelled out above, at its first use.

##### LogicExternalTypeRef - References a type defined in an external models graph file
- kind: one of "external", required
- $ref: string, required - TypeRef string: file.yaml#/TypeName

##### LogicInternalTypeRef - Defines a type inline using OpenAPI 3.0.4 Schema Object
- kind: one of "internal", required
- schema: JsonSchema, required

##### LogicVoidTypeRef - Represents no type (void)
- kind: one of "void", required

##### DatabaseAccessSubject - Access rule without a condition
Members: "everyone", "authenticated", "nobody"

##### DatabaseAccessOwnerRule - The caller is the owner, auth.uid equals the named field of the row
- owner: string, required - Field of the entity that holds the owner user id

##### DatabaseAccessClaimRule - The caller carries a custom claim with one of the listed values
- claim: string, required - Custom claim name
- in: string[], required - Accepted claim values

##### DatabaseAccessExpressionRule - Predicate in the restricted expression subset
- expression: string, required - `${...}` predicate over auth, doc, input and parent


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### operation.data-connect.upsert (UpsertMember (dsl-database-connector-data-connect))
DSL:
```
UpsertMember:
  kind: upsert
  target: dsl-database-entity-data-connect.yaml#/Members
  input:
    kind: internal
    schema:
      type: object
      required:
        - id
        - projectId
        - userId
      properties:
        id:
          type: string
          format: uuid
        projectId:
          type: string
          format: uuid
        userId:
          type: string
          format: uuid
  output:
    kind: internal
    schema:
      type: object
  access: null
  key: ${input.id}
  values: '${{ "id": input.id, "projectId": input.projectId, "userId": input.userId }}'
```
TypeScript:
```
--- artifacts/dataconnect/connector/dsl-database-connector-data-connect-connector-v1x0x0/upsertMember.gql
mutation upsertMember(
  $id: UUID!
  $projectId: UUID!
  $userId: String!
)
@auth(expr: "true") {
  query @redact {
    x1: membersV1x0x0XJTzXVQi(key: { id: $id })
      @check(expr: "this == null ? (auth.token.role in ['admin']) : (auth.token.role in ['admin'])", message: "the operation is not permitted")
    {
      id
    }
  }
  membersV1x0x0XJTzXVQi_upsert(
    data: { id: $id, projectId: $projectId, userId: $userId }
  )
}
--- artifacts/dataconnect/connector/dsl-database-connector-data-connect-connector-v1x0x0/upsertMember_row.gql
query upsertMember_row(
  $id: UUID!
)
@auth(expr: "(auth.token.role in ['admin'])") {
  membersV1x0x0XJTzXVQi(
    key: { id: $id }
  ) {
    id
    projectId
    userId
    role
  }
}
--- src/connector/DslDatabaseConnectorDataConnectConnector/client/UpsertMember.ts
import { executeMutation, executeQuery, mutationRef, queryRef } from 'firebase/data-connect';
import type { DataConnect } from 'firebase/data-connect';
import { z } from 'zod';
import { runtime } from '../../../runtime/index.ts';

/**
 * @export
 * @interface Input
 */
interface Input {
  /**
   * @type {string}
   * @memberof Input
   */
  id: string;
  /**
   * @type {string}
   * @memberof Input
   */
  projectId: string;
  /**
   * @type {string}
   * @memberof Input
   */
  userId: string;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'id': ((json['id']).toLowerCase()),
    'projectId': ((json['projectId']).toLowerCase()),
    'userId': ((json['userId']).toLowerCase()),
  };
}

function InputToJSON(value?: Input | null): any {
  return InputToJSONTyped(value, false);
}

function InputToJSONTyped(value?: Input | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'id': ((value['id']).toLowerCase()),
    'projectId': ((value['projectId']).toLowerCase()),
    'userId': ((value['userId']).toLowerCase()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    projectId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    userId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
  }).strict(),
);

/**
 * Validate a JSON payload against the Input schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function InputValidate(json: any): Input {
  schemaOfInput.parse(json);
  return InputFromJSON(json);
}

/**
 * Check whether a value satisfies the Input schema.
 */
function instanceOfInput(value: any): value is Input {
  return schemaOfInput.safeParse(value).success;
}

/**
 * The zero value of Input: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfInput(): Input {
  return {
    id: "00000000-0000-0000-0000-000000000000",
    projectId: "00000000-0000-0000-0000-000000000000",
    userId: "00000000-0000-0000-0000-000000000000",
  };
}

/**
 * @export
 */
type Output = { [key: string]: any; };

function OutputFromJSON(json: any): Output {
  return OutputFromJSONTyped(json, false);
}

function OutputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Output {
  if (json == null) {
    return json;
  }
  return json;
}

function OutputToJSON(value?: Output | null): any {
  if (value == null) {
    return value;
  }
  return value;
}

const schemaOfOutput: import('zod').ZodType = z.lazy(() => z.record(z.string(), z.unknown()));

/**
 * Validate a JSON payload against the Output schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function OutputValidate(json: any): Output {
  schemaOfOutput.parse(json);
  return OutputFromJSON(json);
}

/**
 * Check whether a value satisfies the Output schema.
 */
function instanceOfOutput(value: any): value is Output {
  return schemaOfOutput.safeParse(value).success;
}

/**
 * The zero value of Output: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfOutput(): Output {
  return {};
}

async function unit(dc: DataConnect, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await executeMutation(
    mutationRef<any, any>(
      dc,
      'upsertMember',
      {
        id: x0.id,
        projectId: x0.projectId,
        userId: x0.userId,
      },
    ),
  );

  const x2 = x1.data.membersV1x0x0XJTzXVQi_upsert ?? null;

  if (x2 === null) {
    throw new Error('no row matched');
  }

  const x3 = await executeQuery(
    queryRef<any, any>(
      dc,
      'upsertMember_row',
      {
        id: x0.id,
      },
    ),
  );

  const x4 = x3.data.membersV1x0x0XJTzXVQi ?? null;

  if (x4 === null) {
    throw new Error('no row matched');
  }

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x4, '$'));
}

export { unit as UpsertMember };
--- src/connector/DslDatabaseConnectorDataConnectConnector/client/index.ts
export * from './UpsertMember.ts';
--- src/connector/DslDatabaseConnectorDataConnectConnector/server/UpsertMember.ts
import type { DataConnect } from 'firebase-admin/data-connect';
import { z } from 'zod';
import { runtime } from '../../../runtime/index.ts';

/**
 * @export
 * @interface Input
 */
interface Input {
  /**
   * @type {string}
   * @memberof Input
   */
  id: string;
  /**
   * @type {string}
   * @memberof Input
   */
  projectId: string;
  /**
   * @type {string}
   * @memberof Input
   */
  userId: string;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'id': ((json['id']).toLowerCase()),
    'projectId': ((json['projectId']).toLowerCase()),
    'userId': ((json['userId']).toLowerCase()),
  };
}

function InputToJSON(value?: Input | null): any {
  return InputToJSONTyped(value, false);
}

function InputToJSONTyped(value?: Input | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'id': ((value['id']).toLowerCase()),
    'projectId': ((value['projectId']).toLowerCase()),
    'userId': ((value['userId']).toLowerCase()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    projectId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    userId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
  }).strict(),
);

/**
 * Validate a JSON payload against the Input schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function InputValidate(json: any): Input {
  schemaOfInput.parse(json);
  return InputFromJSON(json);
}

/**
 * Check whether a value satisfies the Input schema.
 */
function instanceOfInput(value: any): value is Input {
  return schemaOfInput.safeParse(value).success;
}

/**
 * The zero value of Input: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfInput(): Input {
  return {
    id: "00000000-0000-0000-0000-000000000000",
    projectId: "00000000-0000-0000-0000-000000000000",
    userId: "00000000-0000-0000-0000-000000000000",
  };
}

/**
 * @export
 */
type Output = { [key: string]: any; };

function OutputFromJSON(json: any): Output {
  return OutputFromJSONTyped(json, false);
}

function OutputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Output {
  if (json == null) {
    return json;
  }
  return json;
}

function OutputToJSON(value?: Output | null): any {
  if (value == null) {
    return value;
  }
  return value;
}

const schemaOfOutput: import('zod').ZodType = z.lazy(() => z.record(z.string(), z.unknown()));

/**
 * Validate a JSON payload against the Output schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function OutputValidate(json: any): Output {
  schemaOfOutput.parse(json);
  return OutputFromJSON(json);
}

/**
 * Check whether a value satisfies the Output schema.
 */
function instanceOfOutput(value: any): value is Output {
  return schemaOfOutput.safeParse(value).success;
}

/**
 * The zero value of Output: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfOutput(): Output {
  return {};
}

async function unit(dc: DataConnect, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await dc.executeGraphql<any, any>(
    [
      'mutation upsertMember(',
      '  $id: UUID!',
      '  $projectId: UUID!',
      '  $userId: String!',
      ')',
      '@auth(expr: "true") {',
      '  query @redact {',
      '    x1: membersV1x0x0XJTzXVQi(key: { id: $id })',
      '      @check(expr: "this == null ? (auth.token.role in [\'admin\']) : (auth.token.role in [\'admin\'])", message: "the operation is not permitted")',
      '    {',
      '      id',
      '    }',
      '  }',
      '  membersV1x0x0XJTzXVQi_upsert(',
      '    data: { id: $id, projectId: $projectId, userId: $userId }',
      '  )',
      '}',
    ].join('\n'),
    {
      variables: {
        id: x0.id,
        projectId: x0.projectId,
        userId: x0.userId,
      },
    },
  );

  const x2 = x1.data.membersV1x0x0XJTzXVQi_upsert ?? null;

  if (x2 === null) {
    throw new Error('no row matched');
  }

  const x3 = await dc.executeGraphql<any, any>(
    [
      'query upsertMember_row(',
      '  $id: UUID!',
      ')',
      '@auth(expr: "(auth.token.role in [\'admin\'])") {',
      '  membersV1x0x0XJTzXVQi(',
      '    key: { id: $id }',
      '  ) {',
      '    id',
      '    projectId',
      '    userId',
      '    role',
      '  }',
      '}',
    ].join('\n'),
    {
      variables: {
        id: x0.id,
      },
    },
  );

  const x4 = x3.data.membersV1x0x0XJTzXVQi ?? null;

  if (x4 === null) {
    throw new Error('no row matched');
  }

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x4, '$'));
}

export { unit as UpsertMember };
--- src/connector/DslDatabaseConnectorDataConnectConnector/server/index.ts
export * from './UpsertMember.ts';
```
Imports: import { executeMutation, executeQuery, mutationRef, queryRef } from 'firebase/data-connect';; import type { DataConnect } from 'firebase/data-connect';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import type { DataConnect } from 'firebase-admin/data-connect';
Runtime helpers: validateSchema

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/database-connector/chat-connector.yaml at UpsertPresence:
```yaml
kind: upsert
target: database-chat-store-head.yaml#/Presence
input:
  kind: internal
  schema:
    type: object
    required:
      - uid
      - lastSeen
    properties:
      uid:
        type: string
      lastSeen:
        type: string
        format: date-time
output:
  kind: internal
  schema:
    type: object
access: null
key: ${input.uid}
values: '${{ "uid": input.uid, "online": true, "lastSeen": input.lastSeen }}'
```

### operation update
Patch rows; by key the natural result is Row, by where it is { count }

#### Facts
Stores that run it: firestore, rtdb, data-connect, supabase, convex.

#### Fields
##### DatabaseUpdateOperation - Patch rows; by key the natural result is Row, by where it is { count }
- kind: one of "update", required
- target: string, required - Entity ref in a DatabaseGraph dependency: versionId.yaml#/Name
- input: LogicTypeRef, required
- output: LogicTypeRef, required - Declared result type, compatible with the natural result
- access: DatabaseAccessRule, required, nullable: true - Tightening of the entity access; null for none
- key: string, required, nullable: true - `${...}` expression yielding the key of the single row, null for a bulk update
- where: DatabaseWhere, required, nullable: true - Precondition for a keyed update, row filter for a bulk update; null for none
- limit: string, required, nullable: true - Upper bound of a bulk update, required when key is null; null for a keyed update
- patch: DatabasePatchList, required

##### LogicTypeRef - A reference to a type — external, inline, or void
One of: LogicExternalTypeRef, LogicInternalTypeRef, LogicVoidTypeRef

##### DatabaseAccessRule - spelled out above, at its first use.

##### DatabaseWhere - Filter tree of a query; a boolean group or a single condition
One of: DatabaseWhereAnd, DatabaseWhereOr, DatabaseWhereNot, DatabaseCondition

##### DatabasePatchList - Field mutations of an update operation

##### LogicExternalTypeRef - References a type defined in an external models graph file
- kind: one of "external", required
- $ref: string, required - TypeRef string: file.yaml#/TypeName

##### LogicInternalTypeRef - Defines a type inline using OpenAPI 3.0.4 Schema Object
- kind: one of "internal", required
- schema: JsonSchema, required

##### LogicVoidTypeRef - Represents no type (void)
- kind: one of "void", required

##### DatabaseAccessSubject - Access rule without a condition
Members: "everyone", "authenticated", "nobody"

##### DatabaseAccessOwnerRule - The caller is the owner, auth.uid equals the named field of the row
- owner: string, required - Field of the entity that holds the owner user id

##### DatabaseAccessClaimRule - The caller carries a custom claim with one of the listed values
- claim: string, required - Custom claim name
- in: string[], required - Accepted claim values

##### DatabaseAccessExpressionRule - Predicate in the restricted expression subset
- expression: string, required - `${...}` predicate over auth, doc, input and parent

##### DatabaseWhereAnd - Every nested filter must hold
- and: DatabaseWhereList, required

##### DatabaseWhereOr - At least one nested filter must hold
- or: DatabaseWhereList, required

##### DatabaseWhereNot - The nested filter must not hold
- not: DatabaseWhere, required

##### DatabaseCondition - spelled out above, at its first use.

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### operation.data-connect.update (AssignTask (dsl-database-connector-data-connect))
DSL:
```
AssignTask:
  kind: update
  target: dsl-database-entity-data-connect.yaml#/Tasks
  input:
    kind: internal
    schema:
      type: object
      required:
        - taskId
        - assigneeId
        - tag
      properties:
        taskId:
          type: string
          format: uuid
        assigneeId:
          type: string
          format: uuid
        tag:
          type: string
  output:
    kind: internal
    schema:
      type: object
  access:
    claim: role
    in:
      - editor
  key: ${input.taskId}
  where: null
  limit: null
  patch:
    - op: set
      field: assigneeId
      value: ${input.assigneeId}
    - op: increment
      field: priority
      value: '1'
    - op: append
      field: tags
      value: ${input.tag}
```
TypeScript:
```
--- artifacts/dataconnect/connector/dsl-database-connector-data-connect-connector-v1x0x0/assignTask.gql
mutation assignTask(
  $taskId: UUID!
  $assigneeId: UUID!
  $tag: String!
)
@auth(expr: "(auth != null) && (auth.token.role in ['editor'])") {
  tasksV1x0x0XJTzXVQi_update(
    key: { id: $taskId }
    data: { assigneeId: $assigneeId, priority_update: { inc: 1 }, tags_update: { append: [$tag] } }
  )
}
--- artifacts/dataconnect/connector/dsl-database-connector-data-connect-connector-v1x0x0/assignTask_row.gql
query assignTask_row(
  $taskId: UUID!
)
@auth(expr: "(auth != null) && (auth.token.role in ['editor'])") {
  tasksV1x0x0XJTzXVQi(
    key: { id: $taskId }
  ) {
    id
    projectId
    assigneeId
    title
    done
    priority
    tags
    createdAt
  }
}
--- src/connector/DslDatabaseConnectorDataConnectConnector/client/AssignTask.ts
import { executeMutation, executeQuery, mutationRef, queryRef } from 'firebase/data-connect';
import type { DataConnect } from 'firebase/data-connect';
import { z } from 'zod';
import { runtime } from '../../../runtime/index.ts';

/**
 * @export
 * @interface Input
 */
interface Input {
  /**
   * @type {string}
   * @memberof Input
   */
  taskId: string;
  /**
   * @type {string}
   * @memberof Input
   */
  assigneeId: string;
  /**
   * @type {string}
   * @memberof Input
   */
  tag: string;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'taskId': ((json['taskId']).toLowerCase()),
    'assigneeId': ((json['assigneeId']).toLowerCase()),
    'tag': json['tag'],
  };
}

function InputToJSON(value?: Input | null): any {
  return InputToJSONTyped(value, false);
}

function InputToJSONTyped(value?: Input | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'taskId': ((value['taskId']).toLowerCase()),
    'assigneeId': ((value['assigneeId']).toLowerCase()),
    'tag': value['tag'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    taskId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    assigneeId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    tag: z.string(),
  }).strict(),
);

/**
 * Validate a JSON payload against the Input schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function InputValidate(json: any): Input {
  schemaOfInput.parse(json);
  return InputFromJSON(json);
}

/**
 * Check whether a value satisfies the Input schema.
 */
function instanceOfInput(value: any): value is Input {
  return schemaOfInput.safeParse(value).success;
}

/**
 * The zero value of Input: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfInput(): Input {
  return {
    taskId: "00000000-0000-0000-0000-000000000000",
    assigneeId: "00000000-0000-0000-0000-000000000000",
    tag: "",
  };
}

/**
 * @export
 */
type Output = { [key: string]: any; };

function OutputFromJSON(json: any): Output {
  return OutputFromJSONTyped(json, false);
}

function OutputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Output {
  if (json == null) {
    return json;
  }
  return json;
}

function OutputToJSON(value?: Output | null): any {
  if (value == null) {
    return value;
  }
  return value;
}

const schemaOfOutput: import('zod').ZodType = z.lazy(() => z.record(z.string(), z.unknown()));

/**
 * Validate a JSON payload against the Output schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function OutputValidate(json: any): Output {
  schemaOfOutput.parse(json);
  return OutputFromJSON(json);
}

/**
 * Check whether a value satisfies the Output schema.
 */
function instanceOfOutput(value: any): value is Output {
  return schemaOfOutput.safeParse(value).success;
}

/**
 * The zero value of Output: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfOutput(): Output {
  return {};
}

async function unit(dc: DataConnect, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await executeMutation(
    mutationRef<any, any>(
      dc,
      'assignTask',
      {
        taskId: x0.taskId,
        assigneeId: x0.assigneeId,
        tag: x0.tag,
      },
    ),
  );

  const x2 = x1.data.tasksV1x0x0XJTzXVQi_update ?? null;

  if (x2 === null) {
    throw new Error('no row matched');
  }

  const x3 = await executeQuery(
    queryRef<any, any>(
      dc,
      'assignTask_row',
      {
        taskId: x0.taskId,
      },
    ),
  );

  const x4 = x3.data.tasksV1x0x0XJTzXVQi ?? null;

  if (x4 === null) {
    throw new Error('no row matched');
  }

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x4, '$'));
}

export { unit as AssignTask };
--- src/connector/DslDatabaseConnectorDataConnectConnector/client/index.ts
export * from './AssignTask.ts';
--- src/connector/DslDatabaseConnectorDataConnectConnector/server/AssignTask.ts
import type { DataConnect } from 'firebase-admin/data-connect';
import { z } from 'zod';
import { runtime } from '../../../runtime/index.ts';

/**
 * @export
 * @interface Input
 */
interface Input {
  /**
   * @type {string}
   * @memberof Input
   */
  taskId: string;
  /**
   * @type {string}
   * @memberof Input
   */
  assigneeId: string;
  /**
   * @type {string}
   * @memberof Input
   */
  tag: string;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'taskId': ((json['taskId']).toLowerCase()),
    'assigneeId': ((json['assigneeId']).toLowerCase()),
    'tag': json['tag'],
  };
}

function InputToJSON(value?: Input | null): any {
  return InputToJSONTyped(value, false);
}

function InputToJSONTyped(value?: Input | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'taskId': ((value['taskId']).toLowerCase()),
    'assigneeId': ((value['assigneeId']).toLowerCase()),
    'tag': value['tag'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    taskId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    assigneeId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    tag: z.string(),
  }).strict(),
);

/**
 * Validate a JSON payload against the Input schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function InputValidate(json: any): Input {
  schemaOfInput.parse(json);
  return InputFromJSON(json);
}

/**
 * Check whether a value satisfies the Input schema.
 */
function instanceOfInput(value: any): value is Input {
  return schemaOfInput.safeParse(value).success;
}

/**
 * The zero value of Input: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfInput(): Input {
  return {
    taskId: "00000000-0000-0000-0000-000000000000",
    assigneeId: "00000000-0000-0000-0000-000000000000",
    tag: "",
  };
}

/**
 * @export
 */
type Output = { [key: string]: any; };

function OutputFromJSON(json: any): Output {
  return OutputFromJSONTyped(json, false);
}

function OutputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Output {
  if (json == null) {
    return json;
  }
  return json;
}

function OutputToJSON(value?: Output | null): any {
  if (value == null) {
    return value;
  }
  return value;
}

const schemaOfOutput: import('zod').ZodType = z.lazy(() => z.record(z.string(), z.unknown()));

/**
 * Validate a JSON payload against the Output schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function OutputValidate(json: any): Output {
  schemaOfOutput.parse(json);
  return OutputFromJSON(json);
}

/**
 * Check whether a value satisfies the Output schema.
 */
function instanceOfOutput(value: any): value is Output {
  return schemaOfOutput.safeParse(value).success;
}

/**
 * The zero value of Output: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfOutput(): Output {
  return {};
}

async function unit(dc: DataConnect, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await dc.executeGraphql<any, any>(
    [
      'mutation assignTask(',
      '  $taskId: UUID!',
      '  $assigneeId: UUID!',
      '  $tag: String!',
      ')',
      '@auth(expr: "(auth != null) && (auth.token.role in [\'editor\'])") {',
      '  tasksV1x0x0XJTzXVQi_update(',
      '    key: { id: $taskId }',
      '    data: { assigneeId: $assigneeId, priority_update: { inc: 1 }, tags_update: { append: [$tag] } }',
      '  )',
      '}',
    ].join('\n'),
    {
      variables: {
        taskId: x0.taskId,
        assigneeId: x0.assigneeId,
        tag: x0.tag,
      },
    },
  );

  const x2 = x1.data.tasksV1x0x0XJTzXVQi_update ?? null;

  if (x2 === null) {
    throw new Error('no row matched');
  }

  const x3 = await dc.executeGraphql<any, any>(
    [
      'query assignTask_row(',
      '  $taskId: UUID!',
      ')',
      '@auth(expr: "(auth != null) && (auth.token.role in [\'editor\'])") {',
      '  tasksV1x0x0XJTzXVQi(',
      '    key: { id: $taskId }',
      '  ) {',
      '    id',
      '    projectId',
      '    assigneeId',
      '    title',
      '    done',
      '    priority',
      '    tags',
      '    createdAt',
      '  }',
      '}',
    ].join('\n'),
    {
      variables: {
        taskId: x0.taskId,
      },
    },
  );

  const x4 = x3.data.tasksV1x0x0XJTzXVQi ?? null;

  if (x4 === null) {
    throw new Error('no row matched');
  }

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x4, '$'));
}

export { unit as AssignTask };
--- src/connector/DslDatabaseConnectorDataConnectConnector/server/index.ts
export * from './AssignTask.ts';
```
Imports: import { executeMutation, executeQuery, mutationRef, queryRef } from 'firebase/data-connect';; import type { DataConnect } from 'firebase/data-connect';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import type { DataConnect } from 'firebase-admin/data-connect';
Runtime helpers: validateSchema
##### operation.data-connect.update (ArchiveIdleProjects (dsl-database-connector-data-connect))
DSL:
```
ArchiveIdleProjects:
  kind: update
  target: dsl-database-entity-data-connect.yaml#/Projects
  input:
    kind: internal
    schema:
      type: object
      required:
        - archivedAt
      properties:
        archivedAt:
          type: string
          format: date-time
  output:
    kind: internal
    schema:
      type: object
      required:
        - count
      properties:
        count:
          type: integer
  access: null
  key: null
  where:
    field: archivedAt
    op: isNull
    value: 'null'
  limit: '200'
  patch:
    - op: set
      field: archivedAt
      value: ${input.archivedAt}
```
TypeScript:
```
--- artifacts/dataconnect/connector/dsl-database-connector-data-connect-connector-v1x0x0/archiveIdleProjects.gql
mutation archiveIdleProjects(
  $archivedAt: Timestamp!
)
@auth(expr: "(auth != null)") {
  projectsV1x0x0XJTzXVQi_updateMany(
    where: { _and: [{ archivedAt: { isNull: true } }, { ownerId: { eq_expr: "auth.uid" } }] }
    data: { archivedAt: $archivedAt }
  )
}
--- src/connector/DslDatabaseConnectorDataConnectConnector/client/ArchiveIdleProjects.ts
import { executeMutation, executeQuery, mutationRef, queryRef } from 'firebase/data-connect';
import type { DataConnect } from 'firebase/data-connect';
import { z } from 'zod';
import { runtime } from '../../../runtime/index.ts';

/**
 * @export
 * @interface Input
 */
interface Input {
  /**
   * @type {Date}
   * @memberof Input
   */
  archivedAt: Date;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'archivedAt': (new Date(json['archivedAt'])),
  };
}

function InputToJSON(value?: Input | null): any {
  return InputToJSONTyped(value, false);
}

function InputToJSONTyped(value?: Input | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'archivedAt': ((value['archivedAt']).toISOString()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({ archivedAt: z.string().datetime({ offset: true }) }).strict(),
);

/**
 * Validate a JSON payload against the Input schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function InputValidate(json: any): Input {
  schemaOfInput.parse(json);
  return InputFromJSON(json);
}

/**
 * Check whether a value satisfies the Input schema.
 */
function instanceOfInput(value: any): value is Input {
  return schemaOfInput.safeParse(value).success;
}

/**
 * The zero value of Input: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfInput(): Input {
  return {
    archivedAt: new Date(0),
  };
}

/**
 * @export
 * @interface Output
 */
interface Output {
  /**
   * @type {number}
   * @memberof Output
   */
  count: number;
}

function OutputFromJSON(json: any): Output {
  return OutputFromJSONTyped(json, false);
}

function OutputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Output {
  if (json == null) {
    return json;
  }
  return {
    'count': json['count'],
  };
}

function OutputToJSON(value?: Output | null): any {
  return OutputToJSONTyped(value, false);
}

function OutputToJSONTyped(value?: Output | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'count': value['count'],
  };
}

const schemaOfOutput: import('zod').ZodType = z.lazy(() =>
  z.object({ count: z.number().int() }).strict(),
);

/**
 * Validate a JSON payload against the Output schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function OutputValidate(json: any): Output {
  schemaOfOutput.parse(json);
  return OutputFromJSON(json);
}

/**
 * Check whether a value satisfies the Output schema.
 */
function instanceOfOutput(value: any): value is Output {
  return schemaOfOutput.safeParse(value).success;
}

/**
 * The zero value of Output: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfOutput(): Output {
  return {
    count: 0,
  };
}

async function unit(dc: DataConnect, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await executeMutation(
    mutationRef<any, any>(
      dc,
      'archiveIdleProjects',
      {
        archivedAt: x0.archivedAt,
      },
    ),
  );

  return OutputFromJSON(
    runtime.validateSchema(schemaOfOutput, { count: x1.data.projectsV1x0x0XJTzXVQi_updateMany }, '$'),
  );
}

export { unit as ArchiveIdleProjects };
--- src/connector/DslDatabaseConnectorDataConnectConnector/client/index.ts
export * from './ArchiveIdleProjects.ts';
--- src/connector/DslDatabaseConnectorDataConnectConnector/server/ArchiveIdleProjects.ts
import type { DataConnect } from 'firebase-admin/data-connect';
import { z } from 'zod';
import { runtime } from '../../../runtime/index.ts';

/**
 * @export
 * @interface Input
 */
interface Input {
  /**
   * @type {Date}
   * @memberof Input
   */
  archivedAt: Date;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'archivedAt': (new Date(json['archivedAt'])),
  };
}

function InputToJSON(value?: Input | null): any {
  return InputToJSONTyped(value, false);
}

function InputToJSONTyped(value?: Input | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'archivedAt': ((value['archivedAt']).toISOString()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({ archivedAt: z.string().datetime({ offset: true }) }).strict(),
);

/**
 * Validate a JSON payload against the Input schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function InputValidate(json: any): Input {
  schemaOfInput.parse(json);
  return InputFromJSON(json);
}

/**
 * Check whether a value satisfies the Input schema.
 */
function instanceOfInput(value: any): value is Input {
  return schemaOfInput.safeParse(value).success;
}

/**
 * The zero value of Input: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfInput(): Input {
  return {
    archivedAt: new Date(0),
  };
}

/**
 * @export
 * @interface Output
 */
interface Output {
  /**
   * @type {number}
   * @memberof Output
   */
  count: number;
}

function OutputFromJSON(json: any): Output {
  return OutputFromJSONTyped(json, false);
}

function OutputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Output {
  if (json == null) {
    return json;
  }
  return {
    'count': json['count'],
  };
}

function OutputToJSON(value?: Output | null): any {
  return OutputToJSONTyped(value, false);
}

function OutputToJSONTyped(value?: Output | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'count': value['count'],
  };
}

const schemaOfOutput: import('zod').ZodType = z.lazy(() =>
  z.object({ count: z.number().int() }).strict(),
);

/**
 * Validate a JSON payload against the Output schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function OutputValidate(json: any): Output {
  schemaOfOutput.parse(json);
  return OutputFromJSON(json);
}

/**
 * Check whether a value satisfies the Output schema.
 */
function instanceOfOutput(value: any): value is Output {
  return schemaOfOutput.safeParse(value).success;
}

/**
 * The zero value of Output: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfOutput(): Output {
  return {
    count: 0,
  };
}

async function unit(dc: DataConnect, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await dc.executeGraphql<any, any>(
    [
      'mutation archiveIdleProjects(',
      '  $archivedAt: Timestamp!',
      ')',
      '@auth(expr: "(auth != null)") {',
      '  projectsV1x0x0XJTzXVQi_updateMany(',
      '    where: { _and: [{ archivedAt: { isNull: true } }, { ownerId: { eq_expr: "auth.uid" } }] }',
      '    data: { archivedAt: $archivedAt }',
      '  )',
      '}',
    ].join('\n'),
    {
      variables: {
        archivedAt: x0.archivedAt,
      },
    },
  );

  return OutputFromJSON(
    runtime.validateSchema(schemaOfOutput, { count: x1.data.projectsV1x0x0XJTzXVQi_updateMany }, '$'),
  );
}

export { unit as ArchiveIdleProjects };
--- src/connector/DslDatabaseConnectorDataConnectConnector/server/index.ts
export * from './ArchiveIdleProjects.ts';
```
Imports: import { executeMutation, executeQuery, mutationRef, queryRef } from 'firebase/data-connect';; import type { DataConnect } from 'firebase/data-connect';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import type { DataConnect } from 'firebase-admin/data-connect';
Runtime helpers: validateSchema

#### Rules the validators hold it to
- Refused with "a "update" by filter must declare a limit": A write selected by `where` is always bounded: add `limit`, or address one row with `key`.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/database-connector/billing-connector.yaml at BumpCounter:
```yaml
kind: update
target: database-billing-store-head.yaml#/TenantCounters
input:
  kind: internal
  schema:
    type: object
    required:
      - tenantId
      - year
    properties:
      tenantId:
        type: string
        format: uuid
      year:
        type: integer
output:
  kind: internal
  schema:
    type: object
access: null
key: '${{ "tenantId": input.tenantId, "year": input.year }}'
where: null
limit: null
patch:
  - op: increment
    field: issued
    value: '1'
```

### operation delete
Delete rows; by key the natural result is Row | null, by where it is { count }

#### Facts
Stores that run it: firestore, rtdb, data-connect, supabase, convex.

#### Fields
##### DatabaseDeleteOperation - Delete rows; by key the natural result is Row | null, by where it is { count }
- kind: one of "delete", required
- target: string, required - Entity ref in a DatabaseGraph dependency: versionId.yaml#/Name
- input: LogicTypeRef, required
- output: LogicTypeRef, required - Declared result type, compatible with the natural result
- access: DatabaseAccessRule, required, nullable: true - Tightening of the entity access; null for none
- key: string, required, nullable: true - `${...}` expression yielding the key of the single row, null for a bulk delete
- where: DatabaseWhere, required, nullable: true - Precondition for a keyed delete, row filter for a bulk delete; null for none
- limit: string, required, nullable: true - Upper bound of a bulk delete, required when key is null; null for a keyed delete

##### LogicTypeRef - A reference to a type — external, inline, or void
One of: LogicExternalTypeRef, LogicInternalTypeRef, LogicVoidTypeRef

##### DatabaseAccessRule - spelled out above, at its first use.

##### DatabaseWhere - Filter tree of a query; a boolean group or a single condition
One of: DatabaseWhereAnd, DatabaseWhereOr, DatabaseWhereNot, DatabaseCondition

##### LogicExternalTypeRef - References a type defined in an external models graph file
- kind: one of "external", required
- $ref: string, required - TypeRef string: file.yaml#/TypeName

##### LogicInternalTypeRef - Defines a type inline using OpenAPI 3.0.4 Schema Object
- kind: one of "internal", required
- schema: JsonSchema, required

##### LogicVoidTypeRef - Represents no type (void)
- kind: one of "void", required

##### DatabaseAccessSubject - Access rule without a condition
Members: "everyone", "authenticated", "nobody"

##### DatabaseAccessOwnerRule - The caller is the owner, auth.uid equals the named field of the row
- owner: string, required - Field of the entity that holds the owner user id

##### DatabaseAccessClaimRule - The caller carries a custom claim with one of the listed values
- claim: string, required - Custom claim name
- in: string[], required - Accepted claim values

##### DatabaseAccessExpressionRule - Predicate in the restricted expression subset
- expression: string, required - `${...}` predicate over auth, doc, input and parent

##### DatabaseWhereAnd - Every nested filter must hold
- and: DatabaseWhereList, required

##### DatabaseWhereOr - At least one nested filter must hold
- or: DatabaseWhereList, required

##### DatabaseWhereNot - The nested filter must not hold
- not: DatabaseWhere, required

##### DatabaseCondition - spelled out above, at its first use.

#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### operation.data-connect.delete (DeleteTask (dsl-database-connector-data-connect))
DSL:
```
DeleteTask:
  kind: delete
  target: dsl-database-entity-data-connect.yaml#/Tasks
  input:
    kind: internal
    schema:
      type: object
      required:
        - taskId
      properties:
        taskId:
          type: string
          format: uuid
  output:
    kind: internal
    schema:
      type: object
  access: null
  key: ${input.taskId}
  where: null
  limit: null
```
TypeScript:
```
--- artifacts/dataconnect/connector/dsl-database-connector-data-connect-connector-v1x0x0/deleteTask.gql
mutation deleteTask(
  $taskId: UUID!
)
@auth(expr: "(auth.token.role in ['admin'])") {
  tasksV1x0x0XJTzXVQi_delete(
    key: { id: $taskId }
  )
}
--- artifacts/dataconnect/connector/dsl-database-connector-data-connect-connector-v1x0x0/deleteTask_row.gql
query deleteTask_row(
  $taskId: UUID!
)
@auth(expr: "(auth.token.role in ['admin'])") {
  tasksV1x0x0XJTzXVQi(
    key: { id: $taskId }
  ) {
    id
    projectId
    assigneeId
    title
    done
    priority
    tags
    createdAt
  }
}
--- src/connector/DslDatabaseConnectorDataConnectConnector/client/DeleteTask.ts
import { executeMutation, executeQuery, mutationRef, queryRef } from 'firebase/data-connect';
import type { DataConnect } from 'firebase/data-connect';
import { z } from 'zod';
import { runtime } from '../../../runtime/index.ts';

/**
 * @export
 * @interface Input
 */
interface Input {
  /**
   * @type {string}
   * @memberof Input
   */
  taskId: string;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'taskId': ((json['taskId']).toLowerCase()),
  };
}

function InputToJSON(value?: Input | null): any {
  return InputToJSONTyped(value, false);
}

function InputToJSONTyped(value?: Input | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'taskId': ((value['taskId']).toLowerCase()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    taskId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
  }).strict(),
);

/**
 * Validate a JSON payload against the Input schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function InputValidate(json: any): Input {
  schemaOfInput.parse(json);
  return InputFromJSON(json);
}

/**
 * Check whether a value satisfies the Input schema.
 */
function instanceOfInput(value: any): value is Input {
  return schemaOfInput.safeParse(value).success;
}

/**
 * The zero value of Input: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfInput(): Input {
  return {
    taskId: "00000000-0000-0000-0000-000000000000",
  };
}

/**
 * @export
 */
type Output = { [key: string]: any; };

function OutputFromJSON(json: any): Output {
  return OutputFromJSONTyped(json, false);
}

function OutputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Output {
  if (json == null) {
    return json;
  }
  return json;
}

function OutputToJSON(value?: Output | null): any {
  if (value == null) {
    return value;
  }
  return value;
}

const schemaOfOutput: import('zod').ZodType = z.lazy(() => z.record(z.string(), z.unknown()));

/**
 * Validate a JSON payload against the Output schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function OutputValidate(json: any): Output {
  schemaOfOutput.parse(json);
  return OutputFromJSON(json);
}

/**
 * Check whether a value satisfies the Output schema.
 */
function instanceOfOutput(value: any): value is Output {
  return schemaOfOutput.safeParse(value).success;
}

/**
 * The zero value of Output: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfOutput(): Output {
  return {};
}

async function unit(dc: DataConnect, input: Input): Promise<Output | null> {
  const x0 = InputToJSON(input);

  const x1 = await executeQuery(
    queryRef<any, any>(
      dc,
      'deleteTask_row',
      {
        taskId: x0.taskId,
      },
    ),
  );

  const x2 = x1.data.tasksV1x0x0XJTzXVQi ?? null;

  if (x2 === null) {
    return null;
  }

  await executeMutation(
    mutationRef<any, any>(
      dc,
      'deleteTask',
      {
        taskId: x0.taskId,
      },
    ),
  );

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x2, '$'));
}

export { unit as DeleteTask };
--- src/connector/DslDatabaseConnectorDataConnectConnector/client/index.ts
export * from './DeleteTask.ts';
--- src/connector/DslDatabaseConnectorDataConnectConnector/server/DeleteTask.ts
import type { DataConnect } from 'firebase-admin/data-connect';
import { z } from 'zod';
import { runtime } from '../../../runtime/index.ts';

/**
 * @export
 * @interface Input
 */
interface Input {
  /**
   * @type {string}
   * @memberof Input
   */
  taskId: string;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'taskId': ((json['taskId']).toLowerCase()),
  };
}

function InputToJSON(value?: Input | null): any {
  return InputToJSONTyped(value, false);
}

function InputToJSONTyped(value?: Input | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'taskId': ((value['taskId']).toLowerCase()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    taskId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
  }).strict(),
);

/**
 * Validate a JSON payload against the Input schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function InputValidate(json: any): Input {
  schemaOfInput.parse(json);
  return InputFromJSON(json);
}

/**
 * Check whether a value satisfies the Input schema.
 */
function instanceOfInput(value: any): value is Input {
  return schemaOfInput.safeParse(value).success;
}

/**
 * The zero value of Input: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfInput(): Input {
  return {
    taskId: "00000000-0000-0000-0000-000000000000",
  };
}

/**
 * @export
 */
type Output = { [key: string]: any; };

function OutputFromJSON(json: any): Output {
  return OutputFromJSONTyped(json, false);
}

function OutputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Output {
  if (json == null) {
    return json;
  }
  return json;
}

function OutputToJSON(value?: Output | null): any {
  if (value == null) {
    return value;
  }
  return value;
}

const schemaOfOutput: import('zod').ZodType = z.lazy(() => z.record(z.string(), z.unknown()));

/**
 * Validate a JSON payload against the Output schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function OutputValidate(json: any): Output {
  schemaOfOutput.parse(json);
  return OutputFromJSON(json);
}

/**
 * Check whether a value satisfies the Output schema.
 */
function instanceOfOutput(value: any): value is Output {
  return schemaOfOutput.safeParse(value).success;
}

/**
 * The zero value of Output: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfOutput(): Output {
  return {};
}

async function unit(dc: DataConnect, input: Input): Promise<Output | null> {
  const x0 = InputToJSON(input);

  const x1 = await dc.executeGraphql<any, any>(
    [
      'query deleteTask_row(',
      '  $taskId: UUID!',
      ')',
      '@auth(expr: "(auth.token.role in [\'admin\'])") {',
      '  tasksV1x0x0XJTzXVQi(',
      '    key: { id: $taskId }',
      '  ) {',
      '    id',
      '    projectId',
      '    assigneeId',
      '    title',
      '    done',
      '    priority',
      '    tags',
      '    createdAt',
      '  }',
      '}',
    ].join('\n'),
    {
      variables: {
        taskId: x0.taskId,
      },
    },
  );

  const x2 = x1.data.tasksV1x0x0XJTzXVQi ?? null;

  if (x2 === null) {
    return null;
  }

  await dc.executeGraphql<any, any>(
    [
      'mutation deleteTask(',
      '  $taskId: UUID!',
      ')',
      '@auth(expr: "(auth.token.role in [\'admin\'])") {',
      '  tasksV1x0x0XJTzXVQi_delete(',
      '    key: { id: $taskId }',
      '  )',
      '}',
    ].join('\n'),
    {
      variables: {
        taskId: x0.taskId,
      },
    },
  );

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x2, '$'));
}

export { unit as DeleteTask };
--- src/connector/DslDatabaseConnectorDataConnectConnector/server/index.ts
export * from './DeleteTask.ts';
```
Imports: import { executeMutation, executeQuery, mutationRef, queryRef } from 'firebase/data-connect';; import type { DataConnect } from 'firebase/data-connect';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import type { DataConnect } from 'firebase-admin/data-connect';
Runtime helpers: validateSchema
##### operation.data-connect.delete (RemoveTaskLabel (dsl-database-connector-data-connect))
DSL:
```
RemoveTaskLabel:
  kind: delete
  target: dsl-database-entity-data-connect.yaml#/TaskLabels
  input:
    kind: internal
    schema:
      type: object
      required:
        - taskId
        - labelId
      properties:
        taskId:
          type: string
          format: uuid
        labelId:
          type: string
          format: uuid
  output:
    kind: internal
    schema:
      type: object
      required:
        - count
      properties:
        count:
          type: integer
  access: null
  key: null
  where:
    and:
      - field: taskId
        op: eq
        value: ${input.taskId}
      - field: labelId
        op: eq
        value: ${input.labelId}
  limit: '1'
```
TypeScript:
```
--- artifacts/dataconnect/connector/dsl-database-connector-data-connect-connector-v1x0x0/removeTaskLabel.gql
mutation removeTaskLabel(
  $taskId: UUID!
  $labelId: UUID!
)
@auth(expr: "(auth != null)") {
  taskLabelsV1x0x0XJTzXVQi_deleteMany(where: { taskId: { eq: $taskId }, labelId: { eq: $labelId } })
}
--- src/connector/DslDatabaseConnectorDataConnectConnector/client/RemoveTaskLabel.ts
import { executeMutation, executeQuery, mutationRef, queryRef } from 'firebase/data-connect';
import type { DataConnect } from 'firebase/data-connect';
import { z } from 'zod';
import { runtime } from '../../../runtime/index.ts';

/**
 * @export
 * @interface Input
 */
interface Input {
  /**
   * @type {string}
   * @memberof Input
   */
  taskId: string;
  /**
   * @type {string}
   * @memberof Input
   */
  labelId: string;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'taskId': ((json['taskId']).toLowerCase()),
    'labelId': ((json['labelId']).toLowerCase()),
  };
}

function InputToJSON(value?: Input | null): any {
  return InputToJSONTyped(value, false);
}

function InputToJSONTyped(value?: Input | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'taskId': ((value['taskId']).toLowerCase()),
    'labelId': ((value['labelId']).toLowerCase()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    taskId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    labelId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
  }).strict(),
);

/**
 * Validate a JSON payload against the Input schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function InputValidate(json: any): Input {
  schemaOfInput.parse(json);
  return InputFromJSON(json);
}

/**
 * Check whether a value satisfies the Input schema.
 */
function instanceOfInput(value: any): value is Input {
  return schemaOfInput.safeParse(value).success;
}

/**
 * The zero value of Input: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfInput(): Input {
  return {
    taskId: "00000000-0000-0000-0000-000000000000",
    labelId: "00000000-0000-0000-0000-000000000000",
  };
}

/**
 * @export
 * @interface Output
 */
interface Output {
  /**
   * @type {number}
   * @memberof Output
   */
  count: number;
}

function OutputFromJSON(json: any): Output {
  return OutputFromJSONTyped(json, false);
}

function OutputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Output {
  if (json == null) {
    return json;
  }
  return {
    'count': json['count'],
  };
}

function OutputToJSON(value?: Output | null): any {
  return OutputToJSONTyped(value, false);
}

function OutputToJSONTyped(value?: Output | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'count': value['count'],
  };
}

const schemaOfOutput: import('zod').ZodType = z.lazy(() =>
  z.object({ count: z.number().int() }).strict(),
);

/**
 * Validate a JSON payload against the Output schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function OutputValidate(json: any): Output {
  schemaOfOutput.parse(json);
  return OutputFromJSON(json);
}

/**
 * Check whether a value satisfies the Output schema.
 */
function instanceOfOutput(value: any): value is Output {
  return schemaOfOutput.safeParse(value).success;
}

/**
 * The zero value of Output: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfOutput(): Output {
  return {
    count: 0,
  };
}

async function unit(dc: DataConnect, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await executeMutation(
    mutationRef<any, any>(
      dc,
      'removeTaskLabel',
      {
        taskId: x0.taskId,
        labelId: x0.labelId,
      },
    ),
  );

  return OutputFromJSON(
    runtime.validateSchema(schemaOfOutput, { count: x1.data.taskLabelsV1x0x0XJTzXVQi_deleteMany }, '$'),
  );
}

export { unit as RemoveTaskLabel };
--- src/connector/DslDatabaseConnectorDataConnectConnector/client/index.ts
export * from './RemoveTaskLabel.ts';
--- src/connector/DslDatabaseConnectorDataConnectConnector/server/RemoveTaskLabel.ts
import type { DataConnect } from 'firebase-admin/data-connect';
import { z } from 'zod';
import { runtime } from '../../../runtime/index.ts';

/**
 * @export
 * @interface Input
 */
interface Input {
  /**
   * @type {string}
   * @memberof Input
   */
  taskId: string;
  /**
   * @type {string}
   * @memberof Input
   */
  labelId: string;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'taskId': ((json['taskId']).toLowerCase()),
    'labelId': ((json['labelId']).toLowerCase()),
  };
}

function InputToJSON(value?: Input | null): any {
  return InputToJSONTyped(value, false);
}

function InputToJSONTyped(value?: Input | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'taskId': ((value['taskId']).toLowerCase()),
    'labelId': ((value['labelId']).toLowerCase()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    taskId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    labelId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
  }).strict(),
);

/**
 * Validate a JSON payload against the Input schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function InputValidate(json: any): Input {
  schemaOfInput.parse(json);
  return InputFromJSON(json);
}

/**
 * Check whether a value satisfies the Input schema.
 */
function instanceOfInput(value: any): value is Input {
  return schemaOfInput.safeParse(value).success;
}

/**
 * The zero value of Input: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfInput(): Input {
  return {
    taskId: "00000000-0000-0000-0000-000000000000",
    labelId: "00000000-0000-0000-0000-000000000000",
  };
}

/**
 * @export
 * @interface Output
 */
interface Output {
  /**
   * @type {number}
   * @memberof Output
   */
  count: number;
}

function OutputFromJSON(json: any): Output {
  return OutputFromJSONTyped(json, false);
}

function OutputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Output {
  if (json == null) {
    return json;
  }
  return {
    'count': json['count'],
  };
}

function OutputToJSON(value?: Output | null): any {
  return OutputToJSONTyped(value, false);
}

function OutputToJSONTyped(value?: Output | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'count': value['count'],
  };
}

const schemaOfOutput: import('zod').ZodType = z.lazy(() =>
  z.object({ count: z.number().int() }).strict(),
);

/**
 * Validate a JSON payload against the Output schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function OutputValidate(json: any): Output {
  schemaOfOutput.parse(json);
  return OutputFromJSON(json);
}

/**
 * Check whether a value satisfies the Output schema.
 */
function instanceOfOutput(value: any): value is Output {
  return schemaOfOutput.safeParse(value).success;
}

/**
 * The zero value of Output: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfOutput(): Output {
  return {
    count: 0,
  };
}

async function unit(dc: DataConnect, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await dc.executeGraphql<any, any>(
    [
      'mutation removeTaskLabel(',
      '  $taskId: UUID!',
      '  $labelId: UUID!',
      ')',
      '@auth(expr: "(auth != null)") {',
      '  taskLabelsV1x0x0XJTzXVQi_deleteMany(where: { taskId: { eq: $taskId }, labelId: { eq: $labelId } })',
      '}',
    ].join('\n'),
    {
      variables: {
        taskId: x0.taskId,
        labelId: x0.labelId,
      },
    },
  );

  return OutputFromJSON(
    runtime.validateSchema(schemaOfOutput, { count: x1.data.taskLabelsV1x0x0XJTzXVQi_deleteMany }, '$'),
  );
}

export { unit as RemoveTaskLabel };
--- src/connector/DslDatabaseConnectorDataConnectConnector/server/index.ts
export * from './RemoveTaskLabel.ts';
```
Imports: import { executeMutation, executeQuery, mutationRef, queryRef } from 'firebase/data-connect';; import type { DataConnect } from 'firebase/data-connect';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import type { DataConnect } from 'firebase-admin/data-connect';
Runtime helpers: validateSchema

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/database-connector/Qc9Ls4v.yaml at DeleteOrder:
```yaml
kind: delete
target: d3Fq8Zt.yaml#/Orders
input:
  kind: internal
  schema:
    type: object
    required:
      - orderId
    properties:
      orderId:
        type: string
        format: uuid
output:
  kind: internal
  schema:
    type: object
access: null
key: ${input.orderId}
where: null
limit: null
```

Data Connect does not run `sql`, `search`: a connector on it never holds them.
