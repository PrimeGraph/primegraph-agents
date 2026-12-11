---
name: knowledge-every-part-of-an-entity-ff284275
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
##### entity.data-connect (Projects with Members, Tasks, TaskLabels (dsl-database-entity-data-connect))
DSL:
```
Projects:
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
        - title
        - ownerId
        - createdAt
      properties:
        id:
          type: string
          format: uuid
        slug:
          type: string
        title:
          type: string
        ownerId:
          type: string
        archivedAt:
          type: string
          format: date-time
          nullable: true
        createdAt:
          type: string
          format: date-time
  relations: {}
  defaults:
    id: ${text.uuid()}
    createdAt: ${time.now()}
  fieldAccess: {}
  access:
    create: authenticated
    read:
      expression: '${exists("#/Members", { "projectId": doc.id, "userId": auth.uid })}'
    update:
      owner: ownerId
    delete:
      owner: ownerId
  indexes:
    - name: bySlug
      kind: btree
      fields:
        - field: slug
          dir: asc
      unique: true
      driver:
        store: data-connect
    - name: byOwnerCreated
      kind: btree
      fields:
        - field: ownerId
          dir: asc
        - field: createdAt
          dir: desc
      unique: false
      driver:
        store: data-connect
  driver:
    store: data-connect
    columnTypes:
      slug: text
      title: text
Members:
  kind: entity
  key:
    - id
  schema:
    kind: internal
    schema:
      type: object
      required:
        - id
        - projectId
        - userId
        - role
      properties:
        id:
          type: string
          format: uuid
        projectId:
          type: string
          format: uuid
        userId:
          type: string
        role:
          type: string
          enum:
            - viewer
            - editor
            - owner
  relations:
    projectId:
      kind: ref
      target: '#/Projects'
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
    read: authenticated
    update:
      claim: role
      in:
        - admin
    delete:
      claim: role
      in:
        - admin
  indexes:
    - name: byProjectUser
      kind: btree
      fields:
        - field: projectId
          dir: asc
        - field: userId
          dir: asc
      unique: true
      driver:
        store: data-connect
  driver:
    store: data-connect
    columnTypes:
      role: text
Tasks:
  kind: entity
  key:
    - id
  schema:
    kind: internal
    schema:
      type: object
      required:
        - id
        - projectId
        - title
        - done
        - priority
        - tags
        - createdAt
      properties:
        id:
          type: string
          format: uuid
        projectId:
          type: string
          format: uuid
        assigneeId:
          type: string
          format: uuid
          nullable: true
        title:
          type: string
        done:
          type: boolean
        priority:
          type: integer
        tags:
          type: array
          items:
            type: string
        createdAt:
          type: string
          format: date-time
  relations:
    projectId:
      kind: parent
      target: '#/Projects'
      onDelete: cascade
    assigneeId:
      kind: ref
      target: '#/Members'
      onDelete: setNull
  defaults:
    id: ${text.uuid()}
    done: 'false'
    priority: '0'
    tags: '[]'
    createdAt: ${time.now()}
  fieldAccess: {}
  access:
    create: authenticated
    read: authenticated
    update: authenticated
    delete:
      claim: role
      in:
        - admin
  indexes:
    - name: byProjectDonePriority
      kind: btree
      fields:
        - field: projectId
          dir: asc
        - field: done
          dir: asc
        - field: priority
          dir: desc
      unique: false
      driver:
        store: data-connect
  driver:
    store: data-connect
    columnTypes:
      title: text
      priority: integer
TaskLabels:
  kind: entity
  key:
    - taskId
    - labelId
  schema:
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
  relations:
    taskId:
      kind: ref
      target: '#/Tasks'
      onDelete: cascade
    labelId:
      kind: ref
      target: '#/Labels'
      onDelete: cascade
  defaults: {}
  fieldAccess: {}
  access:
    create: authenticated
    read: authenticated
    update: nobody
    delete: authenticated
  indexes:
    - name: byLabelTask
      kind: btree
      fields:
        - field: labelId
          dir: asc
        - field: taskId
          dir: asc
      unique: true
      driver:
        store: data-connect
  driver:
    store: data-connect
    columnTypes: {}
```
TypeScript:
```
--- artifacts/dataconnect/schema.gql
type MembersV1x0x0XJTzXVQi @table(
  name: "members_v1x0x0_xjtzxvqi"
  singular: "membersV1x0x0XJTzXVQi"
  plural: "membersV1x0x0XJTzXVQis"
  key: ["id"]
)
  @unique(fields: ["projectId", "userId"]) {
  id: UUID! @default(expr: "uuidV4()")
  projectId: UUID!
  userId: String!
  role: String! @col(dataType: "text") @default(value: "viewer")
  project: ProjectsV1x0x0XJTzXVQi! @ref(fields: "projectId")
}

type ProjectsV1x0x0XJTzXVQi @table(
  name: "projects_v1x0x0_xjtzxvqi"
  singular: "projectsV1x0x0XJTzXVQi"
  plural: "projectsV1x0x0XJTzXVQis"
  key: ["id"]
)
  @index(fields: ["ownerId", "createdAt"], order: [ASC, DESC]) {
  id: UUID! @default(expr: "uuidV4()")
  slug: String! @col(dataType: "text") @unique
  title: String! @col(dataType: "text")
  ownerId: String!
  archivedAt: Timestamp
  createdAt: Timestamp! @default(expr: "request.time")
}

type TaskLabelsV1x0x0XJTzXVQi @table(
  name: "task_labels_v1x0x0_xjtzxvqi"
  singular: "taskLabelsV1x0x0XJTzXVQi"
  plural: "taskLabelsV1x0x0XJTzXVQis"
  key: ["taskId", "labelId"]
)
  @unique(fields: ["labelId", "taskId"]) {
  taskId: UUID!
  labelId: UUID!
  task: TasksV1x0x0XJTzXVQi! @ref(fields: "taskId")
  label: LabelsV1x0x0XJTzXVQi! @ref(fields: "labelId")
}

type TasksV1x0x0XJTzXVQi @table(
  name: "tasks_v1x0x0_xjtzxvqi"
  singular: "tasksV1x0x0XJTzXVQi"
  plural: "tasksV1x0x0XJTzXVQis"
  key: ["id"]
)
  @index(fields: ["projectId", "done", "priority"], order: [ASC, ASC, DESC]) {
  id: UUID! @default(expr: "uuidV4()")
  projectId: UUID!
  assigneeId: UUID
  title: String! @col(dataType: "text")
  done: Boolean! @default(value: false)
  priority: Int! @col(dataType: "integer") @default(value: 0)
  tags: [String!]!
  createdAt: Timestamp! @default(expr: "request.time")
  project: ProjectsV1x0x0XJTzXVQi! @ref(fields: "projectId")
  assignee: MembersV1x0x0XJTzXVQi @ref(fields: "assigneeId")
}
--- src/database/DslDatabaseEntityDataConnectDatabase/Members.ts
import { z } from 'zod';

/**
 * @export
 * @interface Members
 */
export interface Members {
  /**
   * @type {string}
   * @memberof Members
   */
  id: string;
  /**
   * @type {string}
   * @memberof Members
   */
  projectId: string;
  /**
   * @type {string}
   * @memberof Members
   */
  userId: string;
  /**
   * @type {MembersRoleEnum}
   * @memberof Members
   */
  role: MembersRoleEnum;
}

export function MembersFromJSON(json: any): Members {
  return MembersFromJSONTyped(json, false);
}

export function MembersFromJSONTyped(json: any, ignoreDiscriminator: boolean): Members {
  if (json == null) {
    return json;
  }
  return {
    'id': ((json['id']).toLowerCase()),
    'projectId': ((json['projectId']).toLowerCase()),
    'userId': json['userId'],
    'role': MembersRoleEnumFromJSON(json['role']),
  };
}

export function MembersToJSON(value?: Members | null): any {
  return MembersToJSONTyped(value, false);
}

export function MembersToJSONTyped(value?: Members | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'id': ((value['id']).toLowerCase()),
    'projectId': ((value['projectId']).toLowerCase()),
    'userId': value['userId'],
    'role': MembersRoleEnumToJSON(value['role']),
  };
}

export const schemaOfMembers: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    projectId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    userId: z.string(),
    role: z.enum(["viewer", "editor", "owner"]),
  }).strict(),
);

/**
 * Validate a JSON payload against the Members schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function MembersValidate(json: any): Members {
  schemaOfMembers.parse(json);
  return MembersFromJSON(json);
}

/**
 * Check whether a value satisfies the Members schema.
 */
export function instanceOfMembers(value: any): value is Members {
  return schemaOfMembers.safeParse(value).success;
}

/**
 * @export
 */
export const MembersRoleEnum = {
  Viewer: 'viewer',
  Editor: 'editor',
  Owner: 'owner'
} as const;
export type MembersRoleEnum = typeof MembersRoleEnum[keyof typeof MembersRoleEnum];


export function MembersRoleEnumFromJSON(json: any): MembersRoleEnum {
  return MembersRoleEnumFromJSONTyped(json, false);
}

export function MembersRoleEnumFromJSONTyped(json: any, ignoreDiscriminator: boolean): MembersRoleEnum {
  return json as MembersRoleEnum;
}


export function MembersRoleEnumToJSON(value?: MembersRoleEnum | null): any {
  return value as any;
}

export function MembersRoleEnumToJSONTyped(value: any, ignoreDiscriminator: boolean): MembersRoleEnum {
  return value as MembersRoleEnum;
}


export const schemaOfMembersRoleEnum: import('zod').ZodType = z.lazy(() =>
  z.enum(["viewer", "editor", "owner"]),
);

/**
 * Validate a JSON payload against the MembersRoleEnum schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function MembersRoleEnumValidate(json: any): MembersRoleEnum {
  schemaOfMembersRoleEnum.parse(json);
  return MembersRoleEnumFromJSON(json);
}

/**
 * Check whether a value satisfies the MembersRoleEnum schema.
 */
export function instanceOfMembersRoleEnum(value: any): value is MembersRoleEnum {
  return schemaOfMembersRoleEnum.safeParse(value).success;
}

/**
 * The zero value of Members: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfMembers(): Members {
  return {
    id: "00000000-0000-0000-0000-000000000000",
    projectId: "00000000-0000-0000-0000-000000000000",
    userId: "",
    role: "viewer",
  };
}
--- src/database/DslDatabaseEntityDataConnectDatabase/Projects.ts
import { z } from 'zod';

/**
 * @export
 * @interface Projects
 */
export interface Projects {
  /**
   * @type {string}
   * @memberof Projects
   */
  id: string;
  /**
   * @type {string}
   * @memberof Projects
   */
  slug: string;
  /**
   * @type {string}
   * @memberof Projects
   */
  title: string;
  /**
   * @type {string}
   * @memberof Projects
   */
  ownerId: string;
  /**
   * @type {Date}
   * @memberof Projects
   */
  archivedAt?: Date | null;
  /**
   * @type {Date}
   * @memberof Projects
   */
  createdAt: Date;
}

export function ProjectsFromJSON(json: any): Projects {
  return ProjectsFromJSONTyped(json, false);
}

export function ProjectsFromJSONTyped(json: any, ignoreDiscriminator: boolean): Projects {
  if (json == null) {
    return json;
  }
  return {
    'id': ((json['id']).toLowerCase()),
    'slug': json['slug'],
    'title': json['title'],
    'ownerId': json['ownerId'],
    'archivedAt': json['archivedAt'] == null ? json['archivedAt'] : (new Date(json['archivedAt'])),
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function ProjectsToJSON(value?: Projects | null): any {
  return ProjectsToJSONTyped(value, false);
}

export function ProjectsToJSONTyped(value?: Projects | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'id': ((value['id']).toLowerCase()),
    'slug': value['slug'],
    'title': value['title'],
    'ownerId': value['ownerId'],
    ...(value['archivedAt'] === undefined
      ? {}
      : { 'archivedAt': value['archivedAt'] == null ? null : ((value['archivedAt']).toISOString()) }),
    'createdAt': ((value['createdAt']).toISOString()),
  };
}

export const schemaOfProjects: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    slug: z.string(),
    title: z.string(),
    ownerId: z.string(),
    archivedAt: z.string().datetime({ offset: true }).nullable().optional(),
    createdAt: z.string().datetime({ offset: true }),
  }).strict(),
);

/**
 * Validate a JSON payload against the Projects schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function ProjectsValidate(json: any): Projects {
  schemaOfProjects.parse(json);
  return ProjectsFromJSON(json);
}

/**
 * Check whether a value satisfies the Projects schema.
 */
export function instanceOfProjects(value: any): value is Projects {
  return schemaOfProjects.safeParse(value).success;
}

/**
 * The zero value of Projects: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfProjects(): Projects {
  return {
    id: "00000000-0000-0000-0000-000000000000",
    slug: "",
    title: "",
    ownerId: "",
    createdAt: new Date(0),
  };
}
--- src/database/DslDatabaseEntityDataConnectDatabase/TaskLabels.ts
import { z } from 'zod';

/**
 * @export
 * @interface TaskLabels
 */
export interface TaskLabels {
  /**
   * @type {string}
   * @memberof TaskLabels
   */
  taskId: string;
  /**
   * @type {string}
   * @memberof TaskLabels
   */
  labelId: string;
}

export function TaskLabelsFromJSON(json: any): TaskLabels {
  return TaskLabelsFromJSONTyped(json, false);
}

export function TaskLabelsFromJSONTyped(json: any, ignoreDiscriminator: boolean): TaskLabels {
  if (json == null) {
    return json;
  }
  return {
    'taskId': ((json['taskId']).toLowerCase()),
    'labelId': ((json['labelId']).toLowerCase()),
  };
}

export function TaskLabelsToJSON(value?: TaskLabels | null): any {
  return TaskLabelsToJSONTyped(value, false);
}

export function TaskLabelsToJSONTyped(value?: TaskLabels | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'taskId': ((value['taskId']).toLowerCase()),
    'labelId': ((value['labelId']).toLowerCase()),
  };
}

export const schemaOfTaskLabels: import('zod').ZodType = z.lazy(() =>
  z.object({
    taskId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    labelId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
  }).strict(),
);

/**
 * Validate a JSON payload against the TaskLabels schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function TaskLabelsValidate(json: any): TaskLabels {
  schemaOfTaskLabels.parse(json);
  return TaskLabelsFromJSON(json);
}

/**
 * Check whether a value satisfies the TaskLabels schema.
 */
export function instanceOfTaskLabels(value: any): value is TaskLabels {
  return schemaOfTaskLabels.safeParse(value).success;
}

/**
 * The zero value of TaskLabels: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfTaskLabels(): TaskLabels {
  return {
    taskId: "00000000-0000-0000-0000-000000000000",
    labelId: "00000000-0000-0000-0000-000000000000",
  };
}
--- src/database/DslDatabaseEntityDataConnectDatabase/Tasks.ts
import { z } from 'zod';

/**
 * @export
 * @interface Tasks
 */
export interface Tasks {
  /**
   * @type {string}
   * @memberof Tasks
   */
  id: string;
  /**
   * @type {string}
   * @memberof Tasks
   */
  projectId: string;
  /**
   * @type {string}
   * @memberof Tasks
   */
  assigneeId?: string | null;
  /**
   * @type {string}
   * @memberof Tasks
   */
  title: string;
  /**
   * @type {boolean}
   * @memberof Tasks
   */
  done: boolean;
  /**
   * @type {number}
   * @memberof Tasks
   */
  priority: number;
  /**
   * @type {Array<string>}
   * @memberof Tasks
   */
  tags: Array<string>;
  /**
   * @type {Date}
   * @memberof Tasks
   */
  createdAt: Date;
}

export function TasksFromJSON(json: any): Tasks {
  return TasksFromJSONTyped(json, false);
}

export function TasksFromJSONTyped(json: any, ignoreDiscriminator: boolean): Tasks {
  if (json == null) {
    return json;
  }
  return {
    'id': ((json['id']).toLowerCase()),
    'projectId': ((json['projectId']).toLowerCase()),
    'assigneeId': json['assigneeId'] == null ? json['assigneeId'] : ((json['assigneeId']).toLowerCase()),
    'title': json['title'],
    'done': json['done'],
    'priority': json['priority'],
    'tags': json['tags'],
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function TasksToJSON(value?: Tasks | null): any {
  return TasksToJSONTyped(value, false);
}

export function TasksToJSONTyped(value?: Tasks | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'id': ((value['id']).toLowerCase()),
    'projectId': ((value['projectId']).toLowerCase()),
    ...(value['assigneeId'] === undefined
      ? {}
      : { 'assigneeId': value['assigneeId'] == null ? null : ((value['assigneeId']).toLowerCase()) }),
    'title': value['title'],
    'done': value['done'],
    'priority': value['priority'],
    'tags': value['tags'],
    'createdAt': ((value['createdAt']).toISOString()),
  };
}

export const schemaOfTasks: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    projectId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    assigneeId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u).nullable().optional(),
    title: z.string(),
    done: z.boolean(),
    priority: z.number().int(),
    tags: z.array(z.string()),
    createdAt: z.string().datetime({ offset: true }),
  }).strict(),
);

/**
 * Validate a JSON payload against the Tasks schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function TasksValidate(json: any): Tasks {
  schemaOfTasks.parse(json);
  return TasksFromJSON(json);
}

/**
 * Check whether a value satisfies the Tasks schema.
 */
export function instanceOfTasks(value: any): value is Tasks {
  return schemaOfTasks.safeParse(value).success;
}

/**
 * The zero value of Tasks: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfTasks(): Tasks {
  return {
    id: "00000000-0000-0000-0000-000000000000",
    projectId: "00000000-0000-0000-0000-000000000000",
    title: "",
    done: false,
    priority: 0,
    tags: [],
    createdAt: new Date(0),
  };
}
--- src/database/DslDatabaseEntityDataConnectDatabase/index.ts
export * from './Members.ts';
export * from './Projects.ts';
export * from './TaskLabels.ts';
export * from './Tasks.ts';
```
Imports: import { z } from 'zod';
##### entity.data-connect (Members with Projects, Tasks, TaskLabels (dsl-database-entity-data-connect))
DSL:
```
Projects:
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
        - title
        - ownerId
        - createdAt
      properties:
        id:
          type: string
          format: uuid
        slug:
          type: string
        title:
          type: string
        ownerId:
          type: string
        archivedAt:
          type: string
          format: date-time
          nullable: true
        createdAt:
          type: string
          format: date-time
  relations: {}
  defaults:
    id: ${text.uuid()}
    createdAt: ${time.now()}
  fieldAccess: {}
  access:
    create: authenticated
    read:
      expression: '${exists("#/Members", { "projectId": doc.id, "userId": auth.uid })}'
    update:
      owner: ownerId
    delete:
      owner: ownerId
  indexes:
    - name: bySlug
      kind: btree
      fields:
        - field: slug
          dir: asc
      unique: true
      driver:
        store: data-connect
    - name: byOwnerCreated
      kind: btree
      fields:
        - field: ownerId
          dir: asc
        - field: createdAt
          dir: desc
      unique: false
      driver:
        store: data-connect
  driver:
    store: data-connect
    columnTypes:
      slug: text
      title: text
Members:
  kind: entity
  key:
    - id
  schema:
    kind: internal
    schema:
      type: object
      required:
        - id
        - projectId
        - userId
        - role
      properties:
        id:
          type: string
          format: uuid
        projectId:
          type: string
          format: uuid
        userId:
          type: string
        role:
          type: string
          enum:
            - viewer
            - editor
            - owner
  relations:
    projectId:
      kind: ref
      target: '#/Projects'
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
    read: authenticated
    update:
      claim: role
      in:
        - admin
    delete:
      claim: role
      in:
        - admin
  indexes:
    - name: byProjectUser
      kind: btree
      fields:
        - field: projectId
          dir: asc
        - field: userId
          dir: asc
      unique: true
      driver:
        store: data-connect
  driver:
    store: data-connect
    columnTypes:
      role: text
Tasks:
  kind: entity
  key:
    - id
  schema:
    kind: internal
    schema:
      type: object
      required:
        - id
        - projectId
        - title
        - done
        - priority
        - tags
        - createdAt
      properties:
        id:
          type: string
          format: uuid
        projectId:
          type: string
          format: uuid
        assigneeId:
          type: string
          format: uuid
          nullable: true
        title:
          type: string
        done:
          type: boolean
        priority:
          type: integer
        tags:
          type: array
          items:
            type: string
        createdAt:
          type: string
          format: date-time
  relations:
    projectId:
      kind: parent
      target: '#/Projects'
      onDelete: cascade
    assigneeId:
      kind: ref
      target: '#/Members'
      onDelete: setNull
  defaults:
    id: ${text.uuid()}
    done: 'false'
    priority: '0'
    tags: '[]'
    createdAt: ${time.now()}
  fieldAccess: {}
  access:
    create: authenticated
    read: authenticated
    update: authenticated
    delete:
      claim: role
      in:
        - admin
  indexes:
    - name: byProjectDonePriority
      kind: btree
      fields:
        - field: projectId
          dir: asc
        - field: done
          dir: asc
        - field: priority
          dir: desc
      unique: false
      driver:
        store: data-connect
  driver:
    store: data-connect
    columnTypes:
      title: text
      priority: integer
TaskLabels:
  kind: entity
  key:
    - taskId
    - labelId
  schema:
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
  relations:
    taskId:
      kind: ref
      target: '#/Tasks'
      onDelete: cascade
    labelId:
      kind: ref
      target: '#/Labels'
      onDelete: cascade
  defaults: {}
  fieldAccess: {}
  access:
    create: authenticated
    read: authenticated
    update: nobody
    delete: authenticated
  indexes:
    - name: byLabelTask
      kind: btree
      fields:
        - field: labelId
          dir: asc
        - field: taskId
          dir: asc
      unique: true
      driver:
        store: data-connect
  driver:
    store: data-connect
    columnTypes: {}
```
TypeScript:
```
--- artifacts/dataconnect/schema.gql
type MembersV1x0x0XJTzXVQi @table(
  name: "members_v1x0x0_xjtzxvqi"
  singular: "membersV1x0x0XJTzXVQi"
  plural: "membersV1x0x0XJTzXVQis"
  key: ["id"]
)
  @unique(fields: ["projectId", "userId"]) {
  id: UUID! @default(expr: "uuidV4()")
  projectId: UUID!
  userId: String!
  role: String! @col(dataType: "text") @default(value: "viewer")
  project: ProjectsV1x0x0XJTzXVQi! @ref(fields: "projectId")
}

type ProjectsV1x0x0XJTzXVQi @table(
  name: "projects_v1x0x0_xjtzxvqi"
  singular: "projectsV1x0x0XJTzXVQi"
  plural: "projectsV1x0x0XJTzXVQis"
  key: ["id"]
)
  @index(fields: ["ownerId", "createdAt"], order: [ASC, DESC]) {
  id: UUID! @default(expr: "uuidV4()")
  slug: String! @col(dataType: "text") @unique
  title: String! @col(dataType: "text")
  ownerId: String!
  archivedAt: Timestamp
  createdAt: Timestamp! @default(expr: "request.time")
}

type TaskLabelsV1x0x0XJTzXVQi @table(
  name: "task_labels_v1x0x0_xjtzxvqi"
  singular: "taskLabelsV1x0x0XJTzXVQi"
  plural: "taskLabelsV1x0x0XJTzXVQis"
  key: ["taskId", "labelId"]
)
  @unique(fields: ["labelId", "taskId"]) {
  taskId: UUID!
  labelId: UUID!
  task: TasksV1x0x0XJTzXVQi! @ref(fields: "taskId")
  label: LabelsV1x0x0XJTzXVQi! @ref(fields: "labelId")
}

type TasksV1x0x0XJTzXVQi @table(
  name: "tasks_v1x0x0_xjtzxvqi"
  singular: "tasksV1x0x0XJTzXVQi"
  plural: "tasksV1x0x0XJTzXVQis"
  key: ["id"]
)
  @index(fields: ["projectId", "done", "priority"], order: [ASC, ASC, DESC]) {
  id: UUID! @default(expr: "uuidV4()")
  projectId: UUID!
  assigneeId: UUID
  title: String! @col(dataType: "text")
  done: Boolean! @default(value: false)
  priority: Int! @col(dataType: "integer") @default(value: 0)
  tags: [String!]!
  createdAt: Timestamp! @default(expr: "request.time")
  project: ProjectsV1x0x0XJTzXVQi! @ref(fields: "projectId")
  assignee: MembersV1x0x0XJTzXVQi @ref(fields: "assigneeId")
}
--- src/database/DslDatabaseEntityDataConnectDatabase/Members.ts
import { z } from 'zod';

/**
 * @export
 * @interface Members
 */
export interface Members {
  /**
   * @type {string}
   * @memberof Members
   */
  id: string;
  /**
   * @type {string}
   * @memberof Members
   */
  projectId: string;
  /**
   * @type {string}
   * @memberof Members
   */
  userId: string;
  /**
   * @type {MembersRoleEnum}
   * @memberof Members
   */
  role: MembersRoleEnum;
}

export function MembersFromJSON(json: any): Members {
  return MembersFromJSONTyped(json, false);
}

export function MembersFromJSONTyped(json: any, ignoreDiscriminator: boolean): Members {
  if (json == null) {
    return json;
  }
  return {
    'id': ((json['id']).toLowerCase()),
    'projectId': ((json['projectId']).toLowerCase()),
    'userId': json['userId'],
    'role': MembersRoleEnumFromJSON(json['role']),
  };
}

export function MembersToJSON(value?: Members | null): any {
  return MembersToJSONTyped(value, false);
}

export function MembersToJSONTyped(value?: Members | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'id': ((value['id']).toLowerCase()),
    'projectId': ((value['projectId']).toLowerCase()),
    'userId': value['userId'],
    'role': MembersRoleEnumToJSON(value['role']),
  };
}

export const schemaOfMembers: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    projectId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    userId: z.string(),
    role: z.enum(["viewer", "editor", "owner"]),
  }).strict(),
);

/**
 * Validate a JSON payload against the Members schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function MembersValidate(json: any): Members {
  schemaOfMembers.parse(json);
  return MembersFromJSON(json);
}

/**
 * Check whether a value satisfies the Members schema.
 */
export function instanceOfMembers(value: any): value is Members {
  return schemaOfMembers.safeParse(value).success;
}

/**
 * @export
 */
export const MembersRoleEnum = {
  Viewer: 'viewer',
  Editor: 'editor',
  Owner: 'owner'
} as const;
export type MembersRoleEnum = typeof MembersRoleEnum[keyof typeof MembersRoleEnum];


export function MembersRoleEnumFromJSON(json: any): MembersRoleEnum {
  return MembersRoleEnumFromJSONTyped(json, false);
}

export function MembersRoleEnumFromJSONTyped(json: any, ignoreDiscriminator: boolean): MembersRoleEnum {
  return json as MembersRoleEnum;
}


export function MembersRoleEnumToJSON(value?: MembersRoleEnum | null): any {
  return value as any;
}

export function MembersRoleEnumToJSONTyped(value: any, ignoreDiscriminator: boolean): MembersRoleEnum {
  return value as MembersRoleEnum;
}


export const schemaOfMembersRoleEnum: import('zod').ZodType = z.lazy(() =>
  z.enum(["viewer", "editor", "owner"]),
);

/**
 * Validate a JSON payload against the MembersRoleEnum schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function MembersRoleEnumValidate(json: any): MembersRoleEnum {
  schemaOfMembersRoleEnum.parse(json);
  return MembersRoleEnumFromJSON(json);
}

/**
 * Check whether a value satisfies the MembersRoleEnum schema.
 */
export function instanceOfMembersRoleEnum(value: any): value is MembersRoleEnum {
  return schemaOfMembersRoleEnum.safeParse(value).success;
}

/**
 * The zero value of Members: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfMembers(): Members {
  return {
    id: "00000000-0000-0000-0000-000000000000",
    projectId: "00000000-0000-0000-0000-000000000000",
    userId: "",
    role: "viewer",
  };
}
--- src/database/DslDatabaseEntityDataConnectDatabase/Projects.ts
import { z } from 'zod';

/**
 * @export
 * @interface Projects
 */
export interface Projects {
  /**
   * @type {string}
   * @memberof Projects
   */
  id: string;
  /**
   * @type {string}
   * @memberof Projects
   */
  slug: string;
  /**
   * @type {string}
   * @memberof Projects
   */
  title: string;
  /**
   * @type {string}
   * @memberof Projects
   */
  ownerId: string;
  /**
   * @type {Date}
   * @memberof Projects
   */
  archivedAt?: Date | null;
  /**
   * @type {Date}
   * @memberof Projects
   */
  createdAt: Date;
}

export function ProjectsFromJSON(json: any): Projects {
  return ProjectsFromJSONTyped(json, false);
}

export function ProjectsFromJSONTyped(json: any, ignoreDiscriminator: boolean): Projects {
  if (json == null) {
    return json;
  }
  return {
    'id': ((json['id']).toLowerCase()),
    'slug': json['slug'],
    'title': json['title'],
    'ownerId': json['ownerId'],
    'archivedAt': json['archivedAt'] == null ? json['archivedAt'] : (new Date(json['archivedAt'])),
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function ProjectsToJSON(value?: Projects | null): any {
  return ProjectsToJSONTyped(value, false);
}

export function ProjectsToJSONTyped(value?: Projects | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'id': ((value['id']).toLowerCase()),
    'slug': value['slug'],
    'title': value['title'],
    'ownerId': value['ownerId'],
    ...(value['archivedAt'] === undefined
      ? {}
      : { 'archivedAt': value['archivedAt'] == null ? null : ((value['archivedAt']).toISOString()) }),
    'createdAt': ((value['createdAt']).toISOString()),
  };
}

export const schemaOfProjects: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    slug: z.string(),
    title: z.string(),
    ownerId: z.string(),
    archivedAt: z.string().datetime({ offset: true }).nullable().optional(),
    createdAt: z.string().datetime({ offset: true }),
  }).strict(),
);

/**
 * Validate a JSON payload against the Projects schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function ProjectsValidate(json: any): Projects {
  schemaOfProjects.parse(json);
  return ProjectsFromJSON(json);
}

/**
 * Check whether a value satisfies the Projects schema.
 */
export function instanceOfProjects(value: any): value is Projects {
  return schemaOfProjects.safeParse(value).success;
}

/**
 * The zero value of Projects: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfProjects(): Projects {
  return {
    id: "00000000-0000-0000-0000-000000000000",
    slug: "",
    title: "",
    ownerId: "",
    createdAt: new Date(0),
  };
}
--- src/database/DslDatabaseEntityDataConnectDatabase/TaskLabels.ts
import { z } from 'zod';

/**
 * @export
 * @interface TaskLabels
 */
export interface TaskLabels {
  /**
   * @type {string}
   * @memberof TaskLabels
   */
  taskId: string;
  /**
   * @type {string}
   * @memberof TaskLabels
   */
  labelId: string;
}

export function TaskLabelsFromJSON(json: any): TaskLabels {
  return TaskLabelsFromJSONTyped(json, false);
}

export function TaskLabelsFromJSONTyped(json: any, ignoreDiscriminator: boolean): TaskLabels {
  if (json == null) {
    return json;
  }
  return {
    'taskId': ((json['taskId']).toLowerCase()),
    'labelId': ((json['labelId']).toLowerCase()),
  };
}

export function TaskLabelsToJSON(value?: TaskLabels | null): any {
  return TaskLabelsToJSONTyped(value, false);
}

export function TaskLabelsToJSONTyped(value?: TaskLabels | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'taskId': ((value['taskId']).toLowerCase()),
    'labelId': ((value['labelId']).toLowerCase()),
  };
}

export const schemaOfTaskLabels: import('zod').ZodType = z.lazy(() =>
  z.object({
    taskId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    labelId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
  }).strict(),
);

/**
 * Validate a JSON payload against the TaskLabels schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function TaskLabelsValidate(json: any): TaskLabels {
  schemaOfTaskLabels.parse(json);
  return TaskLabelsFromJSON(json);
}

/**
 * Check whether a value satisfies the TaskLabels schema.
 */
export function instanceOfTaskLabels(value: any): value is TaskLabels {
  return schemaOfTaskLabels.safeParse(value).success;
}

/**
 * The zero value of TaskLabels: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfTaskLabels(): TaskLabels {
  return {
    taskId: "00000000-0000-0000-0000-000000000000",
    labelId: "00000000-0000-0000-0000-000000000000",
  };
}
--- src/database/DslDatabaseEntityDataConnectDatabase/Tasks.ts
import { z } from 'zod';

/**
 * @export
 * @interface Tasks
 */
export interface Tasks {
  /**
   * @type {string}
   * @memberof Tasks
   */
  id: string;
  /**
   * @type {string}
   * @memberof Tasks
   */
  projectId: string;
  /**
   * @type {string}
   * @memberof Tasks
   */
  assigneeId?: string | null;
  /**
   * @type {string}
   * @memberof Tasks
   */
  title: string;
  /**
   * @type {boolean}
   * @memberof Tasks
   */
  done: boolean;
  /**
   * @type {number}
   * @memberof Tasks
   */
  priority: number;
  /**
   * @type {Array<string>}
   * @memberof Tasks
   */
  tags: Array<string>;
  /**
   * @type {Date}
   * @memberof Tasks
   */
  createdAt: Date;
}

export function TasksFromJSON(json: any): Tasks {
  return TasksFromJSONTyped(json, false);
}

export function TasksFromJSONTyped(json: any, ignoreDiscriminator: boolean): Tasks {
  if (json == null) {
    return json;
  }
  return {
    'id': ((json['id']).toLowerCase()),
    'projectId': ((json['projectId']).toLowerCase()),
    'assigneeId': json['assigneeId'] == null ? json['assigneeId'] : ((json['assigneeId']).toLowerCase()),
    'title': json['title'],
    'done': json['done'],
    'priority': json['priority'],
    'tags': json['tags'],
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function TasksToJSON(value?: Tasks | null): any {
  return TasksToJSONTyped(value, false);
}

export function TasksToJSONTyped(value?: Tasks | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'id': ((value['id']).toLowerCase()),
    'projectId': ((value['projectId']).toLowerCase()),
    ...(value['assigneeId'] === undefined
      ? {}
      : { 'assigneeId': value['assigneeId'] == null ? null : ((value['assigneeId']).toLowerCase()) }),
    'title': value['title'],
    'done': value['done'],
    'priority': value['priority'],
    'tags': value['tags'],
    'createdAt': ((value['createdAt']).toISOString()),
  };
}

export const schemaOfTasks: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    projectId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    assigneeId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u).nullable().optional(),
    title: z.string(),
    done: z.boolean(),
    priority: z.number().int(),
    tags: z.array(z.string()),
    createdAt: z.string().datetime({ offset: true }),
  }).strict(),
);

/**
 * Validate a JSON payload against the Tasks schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function TasksValidate(json: any): Tasks {
  schemaOfTasks.parse(json);
  return TasksFromJSON(json);
}

/**
 * Check whether a value satisfies the Tasks schema.
 */
export function instanceOfTasks(value: any): value is Tasks {
  return schemaOfTasks.safeParse(value).success;
}

/**
 * The zero value of Tasks: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfTasks(): Tasks {
  return {
    id: "00000000-0000-0000-0000-000000000000",
    projectId: "00000000-0000-0000-0000-000000000000",
    title: "",
    done: false,
    priority: 0,
    tags: [],
    createdAt: new Date(0),
  };
}
--- src/database/DslDatabaseEntityDataConnectDatabase/index.ts
export * from './Members.ts';
export * from './Projects.ts';
export * from './TaskLabels.ts';
export * from './Tasks.ts';
```
Imports: import { z } from 'zod';
##### entity.data-connect (Tasks (dsl-database-entity-data-connect))
DSL:
```
Tasks:
  kind: entity
  key:
    - id
  schema:
    kind: internal
    schema:
      type: object
      required:
        - id
        - projectId
        - title
        - done
        - priority
        - tags
        - createdAt
      properties:
        id:
          type: string
          format: uuid
        projectId:
          type: string
          format: uuid
        assigneeId:
          type: string
          format: uuid
          nullable: true
        title:
          type: string
        done:
          type: boolean
        priority:
          type: integer
        tags:
          type: array
          items:
            type: string
        createdAt:
          type: string
          format: date-time
  relations:
    projectId:
      kind: parent
      target: '#/Projects'
      onDelete: cascade
    assigneeId:
      kind: ref
      target: '#/Members'
      onDelete: setNull
  defaults:
    id: ${text.uuid()}
    done: 'false'
    priority: '0'
    tags: '[]'
    createdAt: ${time.now()}
  fieldAccess: {}
  access:
    create: authenticated
    read: authenticated
    update: authenticated
    delete:
      claim: role
      in:
        - admin
  indexes:
    - name: byProjectDonePriority
      kind: btree
      fields:
        - field: projectId
          dir: asc
        - field: done
          dir: asc
        - field: priority
          dir: desc
      unique: false
      driver:
        store: data-connect
  driver:
    store: data-connect
    columnTypes:
      title: text
      priority: integer
```
TypeScript:
```
--- artifacts/dataconnect/schema.gql
type TasksV1x0x0XJTzXVQi @table(
  name: "tasks_v1x0x0_xjtzxvqi"
  singular: "tasksV1x0x0XJTzXVQi"
  plural: "tasksV1x0x0XJTzXVQis"
  key: ["id"]
)
  @index(fields: ["projectId", "done", "priority"], order: [ASC, ASC, DESC]) {
  id: UUID! @default(expr: "uuidV4()")
  projectId: UUID!
  assigneeId: UUID
  title: String! @col(dataType: "text")
  done: Boolean! @default(value: false)
  priority: Int! @col(dataType: "integer") @default(value: 0)
  tags: [String!]!
  createdAt: Timestamp! @default(expr: "request.time")
  project: ProjectsV1x0x0XJTzXVQi! @ref(fields: "projectId")
  assignee: MembersV1x0x0XJTzXVQi @ref(fields: "assigneeId")
}
--- src/database/DslDatabaseEntityDataConnectDatabase/Tasks.ts
import { z } from 'zod';

/**
 * @export
 * @interface Tasks
 */
export interface Tasks {
  /**
   * @type {string}
   * @memberof Tasks
   */
  id: string;
  /**
   * @type {string}
   * @memberof Tasks
   */
  projectId: string;
  /**
   * @type {string}
   * @memberof Tasks
   */
  assigneeId?: string | null;
  /**
   * @type {string}
   * @memberof Tasks
   */
  title: string;
  /**
   * @type {boolean}
   * @memberof Tasks
   */
  done: boolean;
  /**
   * @type {number}
   * @memberof Tasks
   */
  priority: number;
  /**
   * @type {Array<string>}
   * @memberof Tasks
   */
  tags: Array<string>;
  /**
   * @type {Date}
   * @memberof Tasks
   */
  createdAt: Date;
}

export function TasksFromJSON(json: any): Tasks {
  return TasksFromJSONTyped(json, false);
}

export function TasksFromJSONTyped(json: any, ignoreDiscriminator: boolean): Tasks {
  if (json == null) {
    return json;
  }
  return {
    'id': ((json['id']).toLowerCase()),
    'projectId': ((json['projectId']).toLowerCase()),
    'assigneeId': json['assigneeId'] == null ? json['assigneeId'] : ((json['assigneeId']).toLowerCase()),
    'title': json['title'],
    'done': json['done'],
    'priority': json['priority'],
    'tags': json['tags'],
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function TasksToJSON(value?: Tasks | null): any {
  return TasksToJSONTyped(value, false);
}

export function TasksToJSONTyped(value?: Tasks | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'id': ((value['id']).toLowerCase()),
    'projectId': ((value['projectId']).toLowerCase()),
    ...(value['assigneeId'] === undefined
      ? {}
      : { 'assigneeId': value['assigneeId'] == null ? null : ((value['assigneeId']).toLowerCase()) }),
    'title': value['title'],
    'done': value['done'],
    'priority': value['priority'],
    'tags': value['tags'],
    'createdAt': ((value['createdAt']).toISOString()),
  };
}

export const schemaOfTasks: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    projectId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    assigneeId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u).nullable().optional(),
    title: z.string(),
    done: z.boolean(),
    priority: z.number().int(),
    tags: z.array(z.string()),
    createdAt: z.string().datetime({ offset: true }),
  }).strict(),
);

/**
 * Validate a JSON payload against the Tasks schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function TasksValidate(json: any): Tasks {
  schemaOfTasks.parse(json);
  return TasksFromJSON(json);
}

/**
 * Check whether a value satisfies the Tasks schema.
 */
export function instanceOfTasks(value: any): value is Tasks {
  return schemaOfTasks.safeParse(value).success;
}

/**
 * The zero value of Tasks: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfTasks(): Tasks {
  return {
    id: "00000000-0000-0000-0000-000000000000",
    projectId: "00000000-0000-0000-0000-000000000000",
    title: "",
    done: false,
    priority: 0,
    tags: [],
    createdAt: new Date(0),
  };
}
--- src/database/DslDatabaseEntityDataConnectDatabase/index.ts
export * from './Tasks.ts';
```
Imports: import { z } from 'zod';
##### entity.data-connect (Labels (dsl-database-entity-data-connect))
DSL:
```
Labels:
  kind: entity
  key:
    - id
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
  relations: {}
  defaults:
    id: ${text.uuid()}
  fieldAccess: {}
  access:
    create:
      claim: role
      in:
        - admin
    read: everyone
    update:
      claim: role
      in:
        - admin
    delete: nobody
  indexes:
    - name: byName
      kind: btree
      fields:
        - field: name
          dir: asc
      unique: true
      driver:
        store: data-connect
  driver:
    store: data-connect
    columnTypes:
      name: text
```
TypeScript:
```
--- artifacts/dataconnect/schema.gql
type LabelsV1x0x0XJTzXVQi @table(
  name: "labels_v1x0x0_xjtzxvqi"
  singular: "labelsV1x0x0XJTzXVQi"
  plural: "labelsV1x0x0XJTzXVQis"
  key: ["id"]
) {
  id: UUID! @default(expr: "uuidV4()")
  name: String! @col(dataType: "text") @unique
}
--- src/database/DslDatabaseEntityDataConnectDatabase/Labels.ts
import { z } from 'zod';

/**
 * @export
 * @interface Labels
 */
export interface Labels {
  /**
   * @type {string}
   * @memberof Labels
   */
  id: string;
  /**
   * @type {string}
   * @memberof Labels
   */
  name: string;
}

export function LabelsFromJSON(json: any): Labels {
  return LabelsFromJSONTyped(json, false);
}

export function LabelsFromJSONTyped(json: any, ignoreDiscriminator: boolean): Labels {
  if (json == null) {
    return json;
  }
  return {
    'id': ((json['id']).toLowerCase()),
    'name': json['name'],
  };
}

export function LabelsToJSON(value?: Labels | null): any {
  return LabelsToJSONTyped(value, false);
}

export function LabelsToJSONTyped(value?: Labels | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'id': ((value['id']).toLowerCase()),
    'name': value['name'],
  };
}

export const schemaOfLabels: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    name: z.string(),
  }).strict(),
);

/**
 * Validate a JSON payload against the Labels schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function LabelsValidate(json: any): Labels {
  schemaOfLabels.parse(json);
  return LabelsFromJSON(json);
}

/**
 * Check whether a value satisfies the Labels schema.
 */
export function instanceOfLabels(value: any): value is Labels {
  return schemaOfLabels.safeParse(value).success;
}

/**
 * The zero value of Labels: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfLabels(): Labels {
  return {
    id: "00000000-0000-0000-0000-000000000000",
    name: "",
  };
}
--- src/database/DslDatabaseEntityDataConnectDatabase/index.ts
export * from './Labels.ts';
```
Imports: import { z } from 'zod';
##### entity.data-connect (TaskLabels (dsl-database-entity-data-connect))
DSL:
```
TaskLabels:
  kind: entity
  key:
    - taskId
    - labelId
  schema:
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
  relations:
    taskId:
      kind: ref
      target: '#/Tasks'
      onDelete: cascade
    labelId:
      kind: ref
      target: '#/Labels'
      onDelete: cascade
  defaults: {}
  fieldAccess: {}
  access:
    create: authenticated
    read: authenticated
    update: nobody
    delete: authenticated
  indexes:
    - name: byLabelTask
      kind: btree
      fields:
        - field: labelId
          dir: asc
        - field: taskId
          dir: asc
      unique: true
      driver:
        store: data-connect
  driver:
    store: data-connect
    columnTypes: {}
```
TypeScript:
```
--- artifacts/dataconnect/schema.gql
type TaskLabelsV1x0x0XJTzXVQi @table(
  name: "task_labels_v1x0x0_xjtzxvqi"
  singular: "taskLabelsV1x0x0XJTzXVQi"
  plural: "taskLabelsV1x0x0XJTzXVQis"
  key: ["taskId", "labelId"]
)
  @unique(fields: ["labelId", "taskId"]) {
  taskId: UUID!
  labelId: UUID!
  task: TasksV1x0x0XJTzXVQi! @ref(fields: "taskId")
  label: LabelsV1x0x0XJTzXVQi! @ref(fields: "labelId")
}
--- src/database/DslDatabaseEntityDataConnectDatabase/TaskLabels.ts
import { z } from 'zod';

/**
 * @export
 * @interface TaskLabels
 */
export interface TaskLabels {
  /**
   * @type {string}
   * @memberof TaskLabels
   */
  taskId: string;
  /**
   * @type {string}
   * @memberof TaskLabels
   */
  labelId: string;
}

export function TaskLabelsFromJSON(json: any): TaskLabels {
  return TaskLabelsFromJSONTyped(json, false);
}

export function TaskLabelsFromJSONTyped(json: any, ignoreDiscriminator: boolean): TaskLabels {
  if (json == null) {
    return json;
  }
  return {
    'taskId': ((json['taskId']).toLowerCase()),
    'labelId': ((json['labelId']).toLowerCase()),
  };
}

export function TaskLabelsToJSON(value?: TaskLabels | null): any {
  return TaskLabelsToJSONTyped(value, false);
}

export function TaskLabelsToJSONTyped(value?: TaskLabels | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'taskId': ((value['taskId']).toLowerCase()),
    'labelId': ((value['labelId']).toLowerCase()),
  };
}

export const schemaOfTaskLabels: import('zod').ZodType = z.lazy(() =>
  z.object({
    taskId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    labelId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
  }).strict(),
);

/**
 * Validate a JSON payload against the TaskLabels schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function TaskLabelsValidate(json: any): TaskLabels {
  schemaOfTaskLabels.parse(json);
  return TaskLabelsFromJSON(json);
}

/**
 * Check whether a value satisfies the TaskLabels schema.
 */
export function instanceOfTaskLabels(value: any): value is TaskLabels {
  return schemaOfTaskLabels.safeParse(value).success;
}

/**
 * The zero value of TaskLabels: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfTaskLabels(): TaskLabels {
  return {
    taskId: "00000000-0000-0000-0000-000000000000",
    labelId: "00000000-0000-0000-0000-000000000000",
  };
}
--- src/database/DslDatabaseEntityDataConnectDatabase/index.ts
export * from './TaskLabels.ts';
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
##### entity.data-connect (Projects with Members, Tasks, TaskLabels (dsl-database-entity-data-connect))
The same, word for word, as under "entity key" above.

##### entity.data-connect (Members with Projects, Tasks, TaskLabels (dsl-database-entity-data-connect))
The same, word for word, as under "entity key" above.

##### entity.data-connect (Tasks (dsl-database-entity-data-connect))
The same, word for word, as under "entity key" above.

##### entity.data-connect (Labels (dsl-database-entity-data-connect))
The same, word for word, as under "entity key" above.

##### entity.data-connect (TaskLabels (dsl-database-entity-data-connect))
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
##### entity.data-connect (Projects with Members, Tasks, TaskLabels (dsl-database-entity-data-connect))
The same, word for word, as under "entity key" above.

##### entity.data-connect (Members with Projects, Tasks, TaskLabels (dsl-database-entity-data-connect))
The same, word for word, as under "entity key" above.

##### entity.data-connect (Tasks (dsl-database-entity-data-connect))
The same, word for word, as under "entity key" above.

##### entity.data-connect (Labels (dsl-database-entity-data-connect))
The same, word for word, as under "entity key" above.

##### entity.data-connect (TaskLabels (dsl-database-entity-data-connect))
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
##### entity.data-connect (Projects with Members, Tasks, TaskLabels (dsl-database-entity-data-connect))
The same, word for word, as under "entity key" above.

##### entity.data-connect (Members with Projects, Tasks, TaskLabels (dsl-database-entity-data-connect))
The same, word for word, as under "entity key" above.

##### entity.data-connect (Tasks (dsl-database-entity-data-connect))
The same, word for word, as under "entity key" above.

##### entity.data-connect (Labels (dsl-database-entity-data-connect))
The same, word for word, as under "entity key" above.

##### entity.data-connect (TaskLabels (dsl-database-entity-data-connect))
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
##### entity.data-connect (Projects with Members, Tasks, TaskLabels (dsl-database-entity-data-connect))
The same, word for word, as under "entity key" above.

##### entity.data-connect (Members with Projects, Tasks, TaskLabels (dsl-database-entity-data-connect))
The same, word for word, as under "entity key" above.

##### entity.data-connect (Tasks (dsl-database-entity-data-connect))
The same, word for word, as under "entity key" above.

##### entity.data-connect (Labels (dsl-database-entity-data-connect))
The same, word for word, as under "entity key" above.

##### entity.data-connect (TaskLabels (dsl-database-entity-data-connect))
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
##### entity.data-connect (Projects with Members, Tasks, TaskLabels (dsl-database-entity-data-connect))
The same, word for word, as under "entity key" above.

##### entity.data-connect (Members with Projects, Tasks, TaskLabels (dsl-database-entity-data-connect))
The same, word for word, as under "entity key" above.

##### entity.data-connect (Tasks (dsl-database-entity-data-connect))
The same, word for word, as under "entity key" above.

##### entity.data-connect (Labels (dsl-database-entity-data-connect))
The same, word for word, as under "entity key" above.

##### entity.data-connect (TaskLabels (dsl-database-entity-data-connect))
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
##### entity.data-connect (Projects with Members, Tasks, TaskLabels (dsl-database-entity-data-connect))
The same, word for word, as under "entity key" above.

##### entity.data-connect (Members with Projects, Tasks, TaskLabels (dsl-database-entity-data-connect))
The same, word for word, as under "entity key" above.

##### entity.data-connect (Tasks (dsl-database-entity-data-connect))
The same, word for word, as under "entity key" above.

##### entity.data-connect (Labels (dsl-database-entity-data-connect))
The same, word for word, as under "entity key" above.

##### entity.data-connect (TaskLabels (dsl-database-entity-data-connect))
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
##### entity.data-connect (Projects with Members, Tasks, TaskLabels (dsl-database-entity-data-connect))
The same, word for word, as under "entity key" above.

##### entity.data-connect (Members with Projects, Tasks, TaskLabels (dsl-database-entity-data-connect))
The same, word for word, as under "entity key" above.

##### entity.data-connect (Tasks (dsl-database-entity-data-connect))
The same, word for word, as under "entity key" above.

##### entity.data-connect (Labels (dsl-database-entity-data-connect))
The same, word for word, as under "entity key" above.

##### entity.data-connect (TaskLabels (dsl-database-entity-data-connect))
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
