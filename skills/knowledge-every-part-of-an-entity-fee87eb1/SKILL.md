---
name: knowledge-every-part-of-an-entity-fee87eb1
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
##### entity.convex (Authors (dsl-database-entity-convex))
DSL:
```
Authors:
  kind: entity
  key:
    - id
  schema:
    kind: internal
    schema:
      type: object
      required:
        - id
        - userId
        - displayName
        - joinedAt
      properties:
        id:
          type: string
          format: uuid
        userId:
          type: string
        displayName:
          type: string
        bio:
          type: string
          nullable: true
        joinedAt:
          type: string
          format: date-time
  relations: {}
  defaults:
    id: ${text.uuid()}
    joinedAt: ${time.now()}
  fieldAccess:
    bio:
      read: everyone
      update:
        owner: userId
  access:
    create: authenticated
    read: everyone
    update:
      owner: userId
    delete: nobody
  indexes:
    - name: byUser
      kind: btree
      fields:
        - field: userId
          dir: asc
      unique: false
      driver:
        store: convex
        searchField: null
        vectorField: null
        dimensions: null
        filterFields: []
  driver:
    store: convex
```
TypeScript:
```
--- artifacts/convex/schema.authorsV1x0x0Xbd7Ce2B.ts
import { defineTable } from 'convex/server';
import { v } from 'convex/values';

export const authorsV1x0x0Xbd7Ce2B = defineTable({
  id: v.string(),
  userId: v.string(),
  displayName: v.string(),
  bio: v.optional(v.union(v.string(), v.null())),
  joinedAt: v.string(),
})
  .index('by_key', ['id'])
  .index('byUser', ['userId']);
--- artifacts/convex/schema.ts
  authorsV1x0x0Xbd7Ce2B: defineTable({
    id: v.string(),
    userId: v.string(),
    displayName: v.string(),
    bio: v.optional(v.union(v.string(), v.null())),
    joinedAt: v.string(),
  })
    .index('by_key', ['id'])
    .index('byUser', ['userId']),
--- src/database/DslDatabaseEntityConvexDatabase/Authors.ts
import { z } from 'zod';

/**
 * @export
 * @interface Authors
 */
export interface Authors {
  /**
   * @type {string}
   * @memberof Authors
   */
  id: string;
  /**
   * @type {string}
   * @memberof Authors
   */
  userId: string;
  /**
   * @type {string}
   * @memberof Authors
   */
  displayName: string;
  /**
   * @type {string}
   * @memberof Authors
   */
  bio?: string | null;
  /**
   * @type {Date}
   * @memberof Authors
   */
  joinedAt: Date;
}

export function AuthorsFromJSON(json: any): Authors {
  return AuthorsFromJSONTyped(json, false);
}

export function AuthorsFromJSONTyped(json: any, ignoreDiscriminator: boolean): Authors {
  if (json == null) {
    return json;
  }
  return {
    'id': ((json['id']).toLowerCase()),
    'userId': json['userId'],
    'displayName': json['displayName'],
    'bio': json['bio'],
    'joinedAt': (new Date(json['joinedAt'])),
  };
}

export function AuthorsToJSON(value?: Authors | null): any {
  return AuthorsToJSONTyped(value, false);
}

export function AuthorsToJSONTyped(value?: Authors | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'id': ((value['id']).toLowerCase()),
    'userId': value['userId'],
    'displayName': value['displayName'],
    ...(value['bio'] === undefined ? {} : { 'bio': value['bio'] }),
    'joinedAt': ((value['joinedAt']).toISOString()),
  };
}

export const schemaOfAuthors: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    userId: z.string(),
    displayName: z.string(),
    bio: z.string().nullable().optional(),
    joinedAt: z.string().datetime({ offset: true }),
  }).strict(),
);

/**
 * Validate a JSON payload against the Authors schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function AuthorsValidate(json: any): Authors {
  schemaOfAuthors.parse(json);
  return AuthorsFromJSON(json);
}

/**
 * Check whether a value satisfies the Authors schema.
 */
export function instanceOfAuthors(value: any): value is Authors {
  return schemaOfAuthors.safeParse(value).success;
}

/**
 * The zero value of Authors: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfAuthors(): Authors {
  return {
    id: "00000000-0000-0000-0000-000000000000",
    userId: "",
    displayName: "",
    joinedAt: new Date(0),
  };
}
--- src/database/DslDatabaseEntityConvexDatabase/index.ts
export * from './Authors.ts';
```
Imports: import { defineTable } from 'convex/server';; import { v } from 'convex/values';; import { defineSchema, defineTable } from 'convex/server';; import { z } from 'zod';
##### entity.convex (Documents (dsl-database-entity-convex))
DSL:
```
Documents:
  kind: entity
  key:
    - id
  schema:
    kind: internal
    schema:
      type: object
      required:
        - id
        - authorId
        - title
        - body
        - status
        - revision
        - collaborators
        - embedding
        - updatedAt
      properties:
        id:
          type: string
          format: uuid
        authorId:
          type: string
          format: uuid
        title:
          type: string
        body:
          type: string
        status:
          type: string
          enum:
            - draft
            - review
            - published
        revision:
          type: integer
        collaborators:
          type: array
          items:
            type: string
        embedding:
          type: array
          items:
            type: number
        archivedAt:
          type: string
          format: date-time
          nullable: true
        updatedAt:
          type: string
          format: date-time
  relations:
    authorId:
      kind: ref
      target: '#/Authors'
  defaults:
    id: ${text.uuid()}
    status: '"draft"'
    revision: '0'
    collaborators: '[]'
    embedding: '[]'
    updatedAt: ${time.now()}
  fieldAccess: {}
  access:
    create: authenticated
    read:
      expression: >-
        ${doc.status == "published" or exists("#/Authors", { "id": doc.authorId, "userId": auth.uid
        })}
    update:
      claim: role
      in:
        - editor
    delete:
      claim: role
      in:
        - editor
  indexes:
    - name: byAuthorStatusUpdated
      kind: btree
      fields:
        - field: authorId
          dir: asc
        - field: status
          dir: asc
        - field: updatedAt
          dir: desc
      unique: false
      driver:
        store: convex
        searchField: null
        vectorField: null
        dimensions: null
        filterFields: []
    - name: byBodyText
      kind: search
      fields:
        - field: body
          dir: asc
      unique: false
      driver:
        store: convex
        searchField: body
        vectorField: null
        dimensions: null
        filterFields:
          - status
    - name: byEmbedding
      kind: vector
      fields:
        - field: embedding
          dir: asc
      unique: false
      driver:
        store: convex
        searchField: null
        vectorField: embedding
        dimensions: 1536
        filterFields:
          - status
  driver:
    store: convex
```
TypeScript:
```
--- artifacts/convex/schema.documentsV1x0x0Xbd7Ce2B.ts
import { defineTable } from 'convex/server';
import { v } from 'convex/values';

export const documentsV1x0x0Xbd7Ce2B = defineTable({
  id: v.string(),
  authorId: v.string(),
  title: v.string(),
  body: v.string(),
  status: v.union(v.literal("draft"), v.literal("review"), v.literal("published")),
  revision: v.int64(),
  collaborators: v.array(v.string()),
  embedding: v.array(v.float64()),
  archivedAt: v.optional(v.union(v.string(), v.null())),
  updatedAt: v.string(),
})
  .index('by_key', ['id'])
  .index('byAuthorStatusUpdated', ['authorId', 'status', 'updatedAt'])
  .searchIndex('byBodyText', { searchField: 'body', filterFields: ['status'] })
  .vectorIndex('byEmbedding', { vectorField: 'embedding', dimensions: 1536, filterFields: ['status'] });
--- artifacts/convex/schema.ts
  documentsV1x0x0Xbd7Ce2B: defineTable({
    id: v.string(),
    authorId: v.string(),
    title: v.string(),
    body: v.string(),
    status: v.union(v.literal("draft"), v.literal("review"), v.literal("published")),
    revision: v.int64(),
    collaborators: v.array(v.string()),
    embedding: v.array(v.float64()),
    archivedAt: v.optional(v.union(v.string(), v.null())),
    updatedAt: v.string(),
  })
    .index('by_key', ['id'])
    .index('byAuthorStatusUpdated', ['authorId', 'status', 'updatedAt'])
    .searchIndex('byBodyText', { searchField: 'body', filterFields: ['status'] })
    .vectorIndex('byEmbedding', { vectorField: 'embedding', dimensions: 1536, filterFields: ['status'] }),
--- src/database/DslDatabaseEntityConvexDatabase/Documents.ts
import { z } from 'zod';

/**
 * @export
 * @interface Documents
 */
export interface Documents {
  /**
   * @type {string}
   * @memberof Documents
   */
  id: string;
  /**
   * @type {string}
   * @memberof Documents
   */
  authorId: string;
  /**
   * @type {string}
   * @memberof Documents
   */
  title: string;
  /**
   * @type {string}
   * @memberof Documents
   */
  body: string;
  /**
   * @type {DocumentsStatusEnum}
   * @memberof Documents
   */
  status: DocumentsStatusEnum;
  /**
   * @type {number}
   * @memberof Documents
   */
  revision: number;
  /**
   * @type {Array<string>}
   * @memberof Documents
   */
  collaborators: Array<string>;
  /**
   * @type {Array<number>}
   * @memberof Documents
   */
  embedding: Array<number>;
  /**
   * @type {Date}
   * @memberof Documents
   */
  archivedAt?: Date | null;
  /**
   * @type {Date}
   * @memberof Documents
   */
  updatedAt: Date;
}

export function DocumentsFromJSON(json: any): Documents {
  return DocumentsFromJSONTyped(json, false);
}

export function DocumentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): Documents {
  if (json == null) {
    return json;
  }
  return {
    'id': ((json['id']).toLowerCase()),
    'authorId': ((json['authorId']).toLowerCase()),
    'title': json['title'],
    'body': json['body'],
    'status': DocumentsStatusEnumFromJSON(json['status']),
    'revision': json['revision'],
    'collaborators': json['collaborators'],
    'embedding': json['embedding'],
    'archivedAt': json['archivedAt'] == null ? json['archivedAt'] : (new Date(json['archivedAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
  };
}

export function DocumentsToJSON(value?: Documents | null): any {
  return DocumentsToJSONTyped(value, false);
}

export function DocumentsToJSONTyped(value?: Documents | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'id': ((value['id']).toLowerCase()),
    'authorId': ((value['authorId']).toLowerCase()),
    'title': value['title'],
    'body': value['body'],
    'status': DocumentsStatusEnumToJSON(value['status']),
    'revision': value['revision'],
    'collaborators': value['collaborators'],
    'embedding': value['embedding'],
    ...(value['archivedAt'] === undefined
      ? {}
      : { 'archivedAt': value['archivedAt'] == null ? null : ((value['archivedAt']).toISOString()) }),
    'updatedAt': ((value['updatedAt']).toISOString()),
  };
}

export const schemaOfDocuments: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    authorId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    title: z.string(),
    body: z.string(),
    status: z.enum(["draft", "review", "published"]),
    revision: z.number().int(),
    collaborators: z.array(z.string()),
    embedding: z.array(z.number()),
    archivedAt: z.string().datetime({ offset: true }).nullable().optional(),
    updatedAt: z.string().datetime({ offset: true }),
  }).strict(),
);

/**
 * Validate a JSON payload against the Documents schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function DocumentsValidate(json: any): Documents {
  schemaOfDocuments.parse(json);
  return DocumentsFromJSON(json);
}

/**
 * Check whether a value satisfies the Documents schema.
 */
export function instanceOfDocuments(value: any): value is Documents {
  return schemaOfDocuments.safeParse(value).success;
}

/**
 * @export
 */
export const DocumentsStatusEnum = {
  Draft: 'draft',
  Review: 'review',
  Published: 'published'
} as const;
export type DocumentsStatusEnum = typeof DocumentsStatusEnum[keyof typeof DocumentsStatusEnum];


export function DocumentsStatusEnumFromJSON(json: any): DocumentsStatusEnum {
  return DocumentsStatusEnumFromJSONTyped(json, false);
}

export function DocumentsStatusEnumFromJSONTyped(json: any, ignoreDiscriminator: boolean): DocumentsStatusEnum {
  return json as DocumentsStatusEnum;
}


export function DocumentsStatusEnumToJSON(value?: DocumentsStatusEnum | null): any {
  return value as any;
}

export function DocumentsStatusEnumToJSONTyped(value: any, ignoreDiscriminator: boolean): DocumentsStatusEnum {
  return value as DocumentsStatusEnum;
}


export const schemaOfDocumentsStatusEnum: import('zod').ZodType = z.lazy(() =>
  z.enum(["draft", "review", "published"]),
);

/**
 * Validate a JSON payload against the DocumentsStatusEnum schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function DocumentsStatusEnumValidate(json: any): DocumentsStatusEnum {
  schemaOfDocumentsStatusEnum.parse(json);
  return DocumentsStatusEnumFromJSON(json);
}

/**
 * Check whether a value satisfies the DocumentsStatusEnum schema.
 */
export function instanceOfDocumentsStatusEnum(value: any): value is DocumentsStatusEnum {
  return schemaOfDocumentsStatusEnum.safeParse(value).success;
}

/**
 * The zero value of Documents: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfDocuments(): Documents {
  return {
    id: "00000000-0000-0000-0000-000000000000",
    authorId: "00000000-0000-0000-0000-000000000000",
    title: "",
    body: "",
    status: "draft",
    revision: 0,
    collaborators: [],
    embedding: [],
    updatedAt: new Date(0),
  };
}
--- src/database/DslDatabaseEntityConvexDatabase/index.ts
export * from './Documents.ts';
```
Imports: import { defineTable } from 'convex/server';; import { v } from 'convex/values';; import { defineSchema, defineTable } from 'convex/server';; import { z } from 'zod';
##### entity.convex (Comments (dsl-database-entity-convex))
DSL:
```
Comments:
  kind: entity
  key:
    - id
  schema:
    kind: internal
    schema:
      type: object
      required:
        - id
        - documentId
        - authorId
        - body
        - postedAt
      properties:
        id:
          type: string
          format: uuid
        documentId:
          type: string
          format: uuid
        authorId:
          type: string
          format: uuid
        body:
          type: string
        postedAt:
          type: string
          format: date-time
  relations:
    documentId:
      kind: ref
      target: '#/Documents'
    authorId:
      kind: ref
      target: '#/Authors'
  defaults:
    id: ${text.uuid()}
    postedAt: ${time.now()}
  fieldAccess: {}
  access:
    create: authenticated
    read: authenticated
    update: nobody
    delete:
      claim: role
      in:
        - moderator
  indexes:
    - name: byDocumentPosted
      kind: btree
      fields:
        - field: documentId
          dir: asc
        - field: postedAt
          dir: desc
      unique: false
      driver:
        store: convex
        searchField: null
        vectorField: null
        dimensions: null
        filterFields: []
  driver:
    store: convex
```
TypeScript:
```
--- artifacts/convex/schema.commentsV1x0x0Xbd7Ce2B.ts
import { defineTable } from 'convex/server';
import { v } from 'convex/values';

export const commentsV1x0x0Xbd7Ce2B = defineTable({
  id: v.string(),
  documentId: v.string(),
  authorId: v.string(),
  body: v.string(),
  postedAt: v.string(),
})
  .index('by_key', ['id'])
  .index('byDocumentPosted', ['documentId', 'postedAt']);
--- artifacts/convex/schema.ts
  commentsV1x0x0Xbd7Ce2B: defineTable({
    id: v.string(),
    documentId: v.string(),
    authorId: v.string(),
    body: v.string(),
    postedAt: v.string(),
  })
    .index('by_key', ['id'])
    .index('byDocumentPosted', ['documentId', 'postedAt']),
--- src/database/DslDatabaseEntityConvexDatabase/Comments.ts
import { z } from 'zod';

/**
 * @export
 * @interface Comments
 */
export interface Comments {
  /**
   * @type {string}
   * @memberof Comments
   */
  id: string;
  /**
   * @type {string}
   * @memberof Comments
   */
  documentId: string;
  /**
   * @type {string}
   * @memberof Comments
   */
  authorId: string;
  /**
   * @type {string}
   * @memberof Comments
   */
  body: string;
  /**
   * @type {Date}
   * @memberof Comments
   */
  postedAt: Date;
}

export function CommentsFromJSON(json: any): Comments {
  return CommentsFromJSONTyped(json, false);
}

export function CommentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): Comments {
  if (json == null) {
    return json;
  }
  return {
    'id': ((json['id']).toLowerCase()),
    'documentId': ((json['documentId']).toLowerCase()),
    'authorId': ((json['authorId']).toLowerCase()),
    'body': json['body'],
    'postedAt': (new Date(json['postedAt'])),
  };
}

export function CommentsToJSON(value?: Comments | null): any {
  return CommentsToJSONTyped(value, false);
}

export function CommentsToJSONTyped(value?: Comments | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'id': ((value['id']).toLowerCase()),
    'documentId': ((value['documentId']).toLowerCase()),
    'authorId': ((value['authorId']).toLowerCase()),
    'body': value['body'],
    'postedAt': ((value['postedAt']).toISOString()),
  };
}

export const schemaOfComments: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    documentId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    authorId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    body: z.string(),
    postedAt: z.string().datetime({ offset: true }),
  }).strict(),
);

/**
 * Validate a JSON payload against the Comments schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function CommentsValidate(json: any): Comments {
  schemaOfComments.parse(json);
  return CommentsFromJSON(json);
}

/**
 * Check whether a value satisfies the Comments schema.
 */
export function instanceOfComments(value: any): value is Comments {
  return schemaOfComments.safeParse(value).success;
}

/**
 * The zero value of Comments: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfComments(): Comments {
  return {
    id: "00000000-0000-0000-0000-000000000000",
    documentId: "00000000-0000-0000-0000-000000000000",
    authorId: "00000000-0000-0000-0000-000000000000",
    body: "",
    postedAt: new Date(0),
  };
}
--- src/database/DslDatabaseEntityConvexDatabase/index.ts
export * from './Comments.ts';
```
Imports: import { defineTable } from 'convex/server';; import { v } from 'convex/values';; import { defineSchema, defineTable } from 'convex/server';; import { z } from 'zod';
##### entity.convex (DocumentTags (dsl-database-entity-convex))
DSL:
```
DocumentTags:
  kind: entity
  key:
    - id
  schema:
    kind: internal
    schema:
      type: object
      required:
        - id
        - documentId
        - tagId
      properties:
        id:
          type: string
          format: uuid
        documentId:
          type: string
          format: uuid
        tagId:
          type: string
          format: uuid
  relations:
    documentId:
      kind: ref
      target: '#/Documents'
    tagId:
      kind: ref
      target: '#/Tags'
  defaults:
    id: ${text.uuid()}
  fieldAccess: {}
  access:
    create:
      claim: role
      in:
        - editor
    read: authenticated
    update: nobody
    delete:
      claim: role
      in:
        - editor
  indexes:
    - name: byTagDocument
      kind: btree
      fields:
        - field: tagId
          dir: asc
        - field: documentId
          dir: asc
      unique: false
      driver:
        store: convex
        searchField: null
        vectorField: null
        dimensions: null
        filterFields: []
  driver:
    store: convex
```
TypeScript:
```
--- artifacts/convex/schema.documentTagsV1x0x0Xbd7Ce2B.ts
import { defineTable } from 'convex/server';
import { v } from 'convex/values';

export const documentTagsV1x0x0Xbd7Ce2B = defineTable({
  id: v.string(),
  documentId: v.string(),
  tagId: v.string(),
})
  .index('by_key', ['id'])
  .index('byTagDocument', ['tagId', 'documentId']);
--- artifacts/convex/schema.ts
  documentTagsV1x0x0Xbd7Ce2B: defineTable({
    id: v.string(),
    documentId: v.string(),
    tagId: v.string(),
  })
    .index('by_key', ['id'])
    .index('byTagDocument', ['tagId', 'documentId']),
--- src/database/DslDatabaseEntityConvexDatabase/DocumentTags.ts
import { z } from 'zod';

/**
 * @export
 * @interface DocumentTags
 */
export interface DocumentTags {
  /**
   * @type {string}
   * @memberof DocumentTags
   */
  id: string;
  /**
   * @type {string}
   * @memberof DocumentTags
   */
  documentId: string;
  /**
   * @type {string}
   * @memberof DocumentTags
   */
  tagId: string;
}

export function DocumentTagsFromJSON(json: any): DocumentTags {
  return DocumentTagsFromJSONTyped(json, false);
}

export function DocumentTagsFromJSONTyped(json: any, ignoreDiscriminator: boolean): DocumentTags {
  if (json == null) {
    return json;
  }
  return {
    'id': ((json['id']).toLowerCase()),
    'documentId': ((json['documentId']).toLowerCase()),
    'tagId': ((json['tagId']).toLowerCase()),
  };
}

export function DocumentTagsToJSON(value?: DocumentTags | null): any {
  return DocumentTagsToJSONTyped(value, false);
}

export function DocumentTagsToJSONTyped(value?: DocumentTags | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'id': ((value['id']).toLowerCase()),
    'documentId': ((value['documentId']).toLowerCase()),
    'tagId': ((value['tagId']).toLowerCase()),
  };
}

export const schemaOfDocumentTags: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    documentId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    tagId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
  }).strict(),
);

/**
 * Validate a JSON payload against the DocumentTags schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function DocumentTagsValidate(json: any): DocumentTags {
  schemaOfDocumentTags.parse(json);
  return DocumentTagsFromJSON(json);
}

/**
 * Check whether a value satisfies the DocumentTags schema.
 */
export function instanceOfDocumentTags(value: any): value is DocumentTags {
  return schemaOfDocumentTags.safeParse(value).success;
}

/**
 * The zero value of DocumentTags: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfDocumentTags(): DocumentTags {
  return {
    id: "00000000-0000-0000-0000-000000000000",
    documentId: "00000000-0000-0000-0000-000000000000",
    tagId: "00000000-0000-0000-0000-000000000000",
  };
}
--- src/database/DslDatabaseEntityConvexDatabase/index.ts
export * from './DocumentTags.ts';
```
Imports: import { defineTable } from 'convex/server';; import { v } from 'convex/values';; import { defineSchema, defineTable } from 'convex/server';; import { z } from 'zod';
##### entity.convex (Tags (dsl-database-entity-convex))
DSL:
```
Tags:
  kind: entity
  key:
    - id
  schema:
    kind: internal
    schema:
      type: object
      required:
        - id
        - label
      properties:
        id:
          type: string
          format: uuid
        label:
          type: string
  relations: {}
  defaults:
    id: ${text.uuid()}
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
    delete: nobody
  indexes: []
  driver:
    store: convex
```
TypeScript:
```
--- artifacts/convex/schema.tagsV1x0x0Xbd7Ce2B.ts
import { defineTable } from 'convex/server';
import { v } from 'convex/values';

export const tagsV1x0x0Xbd7Ce2B = defineTable({
  id: v.string(),
  label: v.string(),
})
  .index('by_key', ['id']);
--- artifacts/convex/schema.ts
  tagsV1x0x0Xbd7Ce2B: defineTable({
    id: v.string(),
    label: v.string(),
  })
    .index('by_key', ['id']),
--- src/database/DslDatabaseEntityConvexDatabase/Tags.ts
import { z } from 'zod';

/**
 * @export
 * @interface Tags
 */
export interface Tags {
  /**
   * @type {string}
   * @memberof Tags
   */
  id: string;
  /**
   * @type {string}
   * @memberof Tags
   */
  label: string;
}

export function TagsFromJSON(json: any): Tags {
  return TagsFromJSONTyped(json, false);
}

export function TagsFromJSONTyped(json: any, ignoreDiscriminator: boolean): Tags {
  if (json == null) {
    return json;
  }
  return {
    'id': ((json['id']).toLowerCase()),
    'label': json['label'],
  };
}

export function TagsToJSON(value?: Tags | null): any {
  return TagsToJSONTyped(value, false);
}

export function TagsToJSONTyped(value?: Tags | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'id': ((value['id']).toLowerCase()),
    'label': value['label'],
  };
}

export const schemaOfTags: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    label: z.string(),
  }).strict(),
);

/**
 * Validate a JSON payload against the Tags schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function TagsValidate(json: any): Tags {
  schemaOfTags.parse(json);
  return TagsFromJSON(json);
}

/**
 * Check whether a value satisfies the Tags schema.
 */
export function instanceOfTags(value: any): value is Tags {
  return schemaOfTags.safeParse(value).success;
}

/**
 * The zero value of Tags: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfTags(): Tags {
  return {
    id: "00000000-0000-0000-0000-000000000000",
    label: "",
  };
}
--- src/database/DslDatabaseEntityConvexDatabase/index.ts
export * from './Tags.ts';
```
Imports: import { defineTable } from 'convex/server';; import { v } from 'convex/values';; import { defineSchema, defineTable } from 'convex/server';; import { z } from 'zod';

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
##### entity.convex (Authors (dsl-database-entity-convex))
The same, word for word, as under "entity key" above.

##### entity.convex (Documents (dsl-database-entity-convex))
The same, word for word, as under "entity key" above.

##### entity.convex (Comments (dsl-database-entity-convex))
The same, word for word, as under "entity key" above.

##### entity.convex (DocumentTags (dsl-database-entity-convex))
The same, word for word, as under "entity key" above.

##### entity.convex (Tags (dsl-database-entity-convex))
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
##### entity.convex (Authors (dsl-database-entity-convex))
The same, word for word, as under "entity key" above.

##### entity.convex (Documents (dsl-database-entity-convex))
The same, word for word, as under "entity key" above.

##### entity.convex (Comments (dsl-database-entity-convex))
The same, word for word, as under "entity key" above.

##### entity.convex (DocumentTags (dsl-database-entity-convex))
The same, word for word, as under "entity key" above.

##### entity.convex (Tags (dsl-database-entity-convex))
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
##### entity.convex (Authors (dsl-database-entity-convex))
The same, word for word, as under "entity key" above.

##### entity.convex (Documents (dsl-database-entity-convex))
The same, word for word, as under "entity key" above.

##### entity.convex (Comments (dsl-database-entity-convex))
The same, word for word, as under "entity key" above.

##### entity.convex (DocumentTags (dsl-database-entity-convex))
The same, word for word, as under "entity key" above.

##### entity.convex (Tags (dsl-database-entity-convex))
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
##### entity.convex (Authors (dsl-database-entity-convex))
The same, word for word, as under "entity key" above.

##### entity.convex (Documents (dsl-database-entity-convex))
The same, word for word, as under "entity key" above.

##### entity.convex (Comments (dsl-database-entity-convex))
The same, word for word, as under "entity key" above.

##### entity.convex (DocumentTags (dsl-database-entity-convex))
The same, word for word, as under "entity key" above.

##### entity.convex (Tags (dsl-database-entity-convex))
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
##### entity.convex (Authors (dsl-database-entity-convex))
The same, word for word, as under "entity key" above.

##### entity.convex (Documents (dsl-database-entity-convex))
The same, word for word, as under "entity key" above.

##### entity.convex (Comments (dsl-database-entity-convex))
The same, word for word, as under "entity key" above.

##### entity.convex (DocumentTags (dsl-database-entity-convex))
The same, word for word, as under "entity key" above.

##### entity.convex (Tags (dsl-database-entity-convex))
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
##### entity.convex (Authors (dsl-database-entity-convex))
The same, word for word, as under "entity key" above.

##### entity.convex (Documents (dsl-database-entity-convex))
The same, word for word, as under "entity key" above.

##### entity.convex (Comments (dsl-database-entity-convex))
The same, word for word, as under "entity key" above.

##### entity.convex (DocumentTags (dsl-database-entity-convex))
The same, word for word, as under "entity key" above.

##### entity.convex (Tags (dsl-database-entity-convex))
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
##### entity.convex (Authors (dsl-database-entity-convex))
The same, word for word, as under "entity key" above.

##### entity.convex (Documents (dsl-database-entity-convex))
The same, word for word, as under "entity key" above.

##### entity.convex (Comments (dsl-database-entity-convex))
The same, word for word, as under "entity key" above.

##### entity.convex (DocumentTags (dsl-database-entity-convex))
The same, word for word, as under "entity key" above.

##### entity.convex (Tags (dsl-database-entity-convex))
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
