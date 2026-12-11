---
name: knowledge-every-part-of-an-entity-0ccb5652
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
##### entity.firestore (Customers (dsl-database-entity-firestore))
DSL:
```
Customers:
  kind: entity
  key:
    - id
  schema:
    kind: internal
    schema:
      type: object
      required:
        - id
        - email
        - displayName
        - createdAt
      properties:
        id:
          type: string
          format: uuid
        email:
          type: string
          format: email
        displayName:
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
    create: authenticated
    read:
      owner: id
    update:
      owner: id
    delete: nobody
  indexes: []
  driver:
    store: firestore
    ttlField: null
    maxListLimit: null
    checks: []
```
TypeScript:
```
--- artifacts/firestore/dsl_database_entity_firestore_database_v1x0x0.rules
match /customersV1x0x0XGDBEIyG/{customersId} {
    allow create: if (request.auth != null) && (request.resource.data.id == customersId);
    allow read: if request.auth.uid.lower() == resource.data.id;
    allow update: if (request.auth.uid.lower() == resource.data.id && request.auth.uid.lower() == request.resource.data.id) && (request.resource.data.id == customersId);
    allow delete: if false;
}
--- src/database/DslDatabaseEntityFirestoreDatabase/Customers.ts
import { z } from 'zod';

/**
 * @export
 * @interface Customers
 */
export interface Customers {
  /**
   * @type {string}
   * @memberof Customers
   */
  id: string;
  /**
   * @type {string}
   * @memberof Customers
   */
  email: string;
  /**
   * @type {string}
   * @memberof Customers
   */
  displayName: string;
  /**
   * @type {Date}
   * @memberof Customers
   */
  createdAt: Date;
}

export function CustomersFromJSON(json: any): Customers {
  return CustomersFromJSONTyped(json, false);
}

export function CustomersFromJSONTyped(json: any, ignoreDiscriminator: boolean): Customers {
  if (json == null) {
    return json;
  }
  return {
    'id': ((json['id']).toLowerCase()),
    'email': json['email'],
    'displayName': json['displayName'],
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function CustomersToJSON(value?: Customers | null): any {
  return CustomersToJSONTyped(value, false);
}

export function CustomersToJSONTyped(value?: Customers | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'id': ((value['id']).toLowerCase()),
    'email': value['email'],
    'displayName': value['displayName'],
    'createdAt': ((value['createdAt']).toISOString()),
  };
}

export const schemaOfCustomers: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    email: z.string().regex(/^[^@\s]+@[^@\s.]+(?:\.[^@\s.]+)*\.[A-Za-z]{2,}$/),
    displayName: z.string(),
    createdAt: z.string().datetime({ offset: true }),
  }).strict(),
);

/**
 * Validate a JSON payload against the Customers schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function CustomersValidate(json: any): Customers {
  schemaOfCustomers.parse(json);
  return CustomersFromJSON(json);
}

/**
 * Check whether a value satisfies the Customers schema.
 */
export function instanceOfCustomers(value: any): value is Customers {
  return schemaOfCustomers.safeParse(value).success;
}

/**
 * The zero value of Customers: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfCustomers(): Customers {
  return {
    id: "00000000-0000-0000-0000-000000000000",
    email: "zero@example.invalid",
    displayName: "",
    createdAt: new Date(0),
  };
}
--- src/database/DslDatabaseEntityFirestoreDatabase/index.ts
export * from './Customers.ts';
```
Imports: import { z } from 'zod';
##### entity.firestore (Orders (dsl-database-entity-firestore))
DSL:
```
Orders:
  kind: entity
  key:
    - id
  schema:
    kind: internal
    schema:
      type: object
      required:
        - id
        - customerId
        - status
        - total
        - createdAt
      properties:
        id:
          type: string
          format: uuid
        customerId:
          type: string
          format: uuid
        status:
          type: string
          enum:
            - new
            - paid
            - shipped
            - cancelled
        total:
          type: number
        version:
          type: integer
        events:
          type: array
          items:
            type: string
        secretNote:
          type: string
          nullable: true
        placedBy:
          type: string
          nullable: true
        expiresAt:
          type: string
          format: date-time
          nullable: true
        createdAt:
          type: string
          format: date-time
  relations:
    customerId:
      kind: ref
      target: '#/Customers'
  defaults:
    id: ${text.uuid()}
    status: '"new"'
    version: '0'
    events: '[]'
    createdAt: ${time.now()}
  fieldAccess:
    secretNote:
      read:
        claim: role
        in:
          - admin
      update:
        claim: role
        in:
          - admin
  access:
    create:
      expression: ${input.customerId == auth.uid}
    read:
      expression: ${doc.customerId == auth.uid or auth.claims.role in ["support", "admin"]}
    update:
      claim: role
      in:
        - admin
    delete: nobody
  indexes:
    - name: byCustomerCreated
      kind: btree
      fields:
        - field: customerId
          dir: asc
        - field: createdAt
          dir: desc
      unique: false
      driver:
        store: firestore
        queryScope: collection
    - name: byCustomerStatusCreated
      kind: btree
      fields:
        - field: customerId
          dir: asc
        - field: status
          dir: asc
        - field: createdAt
          dir: desc
      unique: false
      driver:
        store: firestore
        queryScope: collection
  driver:
    store: firestore
    ttlField: expiresAt
    maxListLimit: 100
    checks:
      - name: totalNotNegative
        where:
          field: total
          op: gte
          value: '0'
```
TypeScript:
```
--- artifacts/firestore/dsl_database_entity_firestore_database_v1x0x0.indexes.json
  "indexes": [
    {
      "collectionGroup": "ordersV1x0x0XGDBEIyG",
      "queryScope": "COLLECTION",
      "fields": [
        {
          "fieldPath": "customerId",
          "order": "ASCENDING"
        },
        {
          "fieldPath": "createdAt",
          "order": "DESCENDING"
        }
      ]
    },
    {
      "collectionGroup": "ordersV1x0x0XGDBEIyG",
      "queryScope": "COLLECTION",
      "fields": [
        {
          "fieldPath": "customerId",
          "order": "ASCENDING"
        },
        {
          "fieldPath": "status",
          "order": "ASCENDING"
        },
        {
          "fieldPath": "createdAt",
          "order": "DESCENDING"
        }
      ]
    }
  ],
  "fieldOverrides": [
    {
      "collectionGroup": "ordersV1x0x0XGDBEIyG",
      "fieldPath": "expiresAt",
      "ttl": true,
      "indexes": []
    }
  ]
--- artifacts/firestore/dsl_database_entity_firestore_database_v1x0x0.rules
//
// Field read rules are not part of this file: Firestore rules allow or deny a whole
// document, so a field the author hid from a reader is withheld by the connectors.
...
    allow delete: if false;
}

match /ordersV1x0x0XGDBEIyG/{ordersId} {
    allow create: if (request.resource.data.customerId == request.auth.uid.lower()) && (request.resource.data.id == ordersId) && (request.resource.data.total >= 0);
    allow get: if resource.data.customerId == request.auth.uid.lower() || request.auth.token.role in ['support', 'admin'];
    allow list: if (resource.data.customerId == request.auth.uid.lower() || request.auth.token.role in ['support', 'admin']) && (request.query.limit <= 100);
    allow update: if (request.auth.token.role in ['admin']) && (request.resource.data.id == ordersId) && (request.resource.data.total >= 0) && (!request.resource.data.diff(resource.data).affectedKeys().hasAny(['secretNote']) || (request.auth.token.role in ['admin']));
--- src/database/DslDatabaseEntityFirestoreDatabase/Orders.ts
import { z } from 'zod';

/**
 * @export
 * @interface Orders
 */
export interface Orders {
  /**
   * @type {string}
   * @memberof Orders
   */
  id: string;
  /**
   * @type {string}
   * @memberof Orders
   */
  customerId: string;
  /**
   * @type {OrdersStatusEnum}
   * @memberof Orders
   */
  status: OrdersStatusEnum;
  /**
   * @type {number}
   * @memberof Orders
   */
  total: number;
  /**
   * @type {number}
   * @memberof Orders
   */
  version?: number;
  /**
   * @type {Array<string>}
   * @memberof Orders
   */
  events?: Array<string>;
  /**
   * @type {string}
   * @memberof Orders
   */
  secretNote?: string | null;
  /**
   * @type {string}
   * @memberof Orders
   */
  placedBy?: string | null;
  /**
   * @type {Date}
   * @memberof Orders
   */
  expiresAt?: Date | null;
  /**
   * @type {Date}
   * @memberof Orders
   */
  createdAt: Date;
}

export function OrdersFromJSON(json: any): Orders {
  return OrdersFromJSONTyped(json, false);
}

export function OrdersFromJSONTyped(json: any, ignoreDiscriminator: boolean): Orders {
  if (json == null) {
    return json;
  }
  return {
    'id': ((json['id']).toLowerCase()),
    'customerId': ((json['customerId']).toLowerCase()),
    'status': OrdersStatusEnumFromJSON(json['status']),
    'total': json['total'],
    'version': json['version'],
    'events': json['events'],
    'secretNote': json['secretNote'],
    'placedBy': json['placedBy'],
    'expiresAt': json['expiresAt'] == null ? json['expiresAt'] : (new Date(json['expiresAt'])),
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function OrdersToJSON(value?: Orders | null): any {
  return OrdersToJSONTyped(value, false);
}

export function OrdersToJSONTyped(value?: Orders | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'id': ((value['id']).toLowerCase()),
    'customerId': ((value['customerId']).toLowerCase()),
    'status': OrdersStatusEnumToJSON(value['status']),
    'total': value['total'],
    ...(value['version'] == null ? {} : { 'version': value['version'] }),
    ...(value['events'] == null ? {} : { 'events': value['events'] }),
    ...(value['secretNote'] === undefined ? {} : { 'secretNote': value['secretNote'] }),
    ...(value['placedBy'] === undefined ? {} : { 'placedBy': value['placedBy'] }),
    ...(value['expiresAt'] === undefined
      ? {}
      : { 'expiresAt': value['expiresAt'] == null ? null : ((value['expiresAt']).toISOString()) }),
    'createdAt': ((value['createdAt']).toISOString()),
  };
}

export const schemaOfOrders: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    customerId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    status: z.enum(["new", "paid", "shipped", "cancelled"]),
    total: z.number(),
    version: z.number().int().optional(),
    events: z.array(z.string()).optional(),
    secretNote: z.string().nullable().optional(),
    placedBy: z.string().nullable().optional(),
    expiresAt: z.string().datetime({ offset: true }).nullable().optional(),
    createdAt: z.string().datetime({ offset: true }),
  }).strict(),
);

/**
 * Validate a JSON payload against the Orders schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function OrdersValidate(json: any): Orders {
  schemaOfOrders.parse(json);
  return OrdersFromJSON(json);
}

/**
 * Check whether a value satisfies the Orders schema.
 */
export function instanceOfOrders(value: any): value is Orders {
  return schemaOfOrders.safeParse(value).success;
}

/**
 * @export
 */
export const OrdersStatusEnum = {
  New: 'new',
  Paid: 'paid',
  Shipped: 'shipped',
  Cancelled: 'cancelled'
} as const;
export type OrdersStatusEnum = typeof OrdersStatusEnum[keyof typeof OrdersStatusEnum];


export function OrdersStatusEnumFromJSON(json: any): OrdersStatusEnum {
  return OrdersStatusEnumFromJSONTyped(json, false);
}

export function OrdersStatusEnumFromJSONTyped(json: any, ignoreDiscriminator: boolean): OrdersStatusEnum {
  return json as OrdersStatusEnum;
}


export function OrdersStatusEnumToJSON(value?: OrdersStatusEnum | null): any {
  return value as any;
}

export function OrdersStatusEnumToJSONTyped(value: any, ignoreDiscriminator: boolean): OrdersStatusEnum {
  return value as OrdersStatusEnum;
}


export const schemaOfOrdersStatusEnum: import('zod').ZodType = z.lazy(() =>
  z.enum(["new", "paid", "shipped", "cancelled"]),
);

/**
 * Validate a JSON payload against the OrdersStatusEnum schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function OrdersStatusEnumValidate(json: any): OrdersStatusEnum {
  schemaOfOrdersStatusEnum.parse(json);
  return OrdersStatusEnumFromJSON(json);
}

/**
 * Check whether a value satisfies the OrdersStatusEnum schema.
 */
export function instanceOfOrdersStatusEnum(value: any): value is OrdersStatusEnum {
  return schemaOfOrdersStatusEnum.safeParse(value).success;
}

/**
 * The zero value of Orders: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfOrders(): Orders {
  return {
    id: "00000000-0000-0000-0000-000000000000",
    customerId: "00000000-0000-0000-0000-000000000000",
    status: "new",
    total: 0,
    createdAt: new Date(0),
  };
}
--- src/database/DslDatabaseEntityFirestoreDatabase/index.ts
export * from './Orders.ts';
```
Imports: import { z } from 'zod';
##### entity.firestore (OrderLines (dsl-database-entity-firestore))
DSL:
```
OrderLines:
  kind: entity
  key:
    - id
  schema:
    kind: internal
    schema:
      type: object
      required:
        - id
        - orderId
        - sku
        - quantity
        - unitPrice
      properties:
        id:
          type: string
          format: uuid
        orderId:
          type: string
          format: uuid
        sku:
          type: string
        quantity:
          type: integer
        unitPrice:
          type: number
  relations:
    orderId:
      kind: parent
      target: '#/Orders'
  defaults:
    id: ${text.uuid()}
  fieldAccess: {}
  access:
    create:
      expression: ${parent.customerId == auth.uid}
    read:
      expression: ${parent.customerId == auth.uid}
    update: nobody
    delete: nobody
  indexes:
    - name: bySkuQuantity
      kind: btree
      fields:
        - field: sku
          dir: asc
        - field: quantity
          dir: desc
      unique: false
      driver:
        store: firestore
        queryScope: collectionGroup
  driver:
    store: firestore
    ttlField: null
    maxListLimit: 50
    checks: []
```
TypeScript:
```
--- artifacts/firestore/dsl_database_entity_firestore_database_v1x0x0.indexes.json
      "collectionGroup": "orderLinesV1x0x0XGDBEIyG",
      "queryScope": "COLLECTION_GROUP",
      "fields": [
        {
          "fieldPath": "sku",
          "order": "ASCENDING"
        },
        {
          "fieldPath": "quantity",
          "order": "DESCENDING"
        }
      ]
    },
    {
--- artifacts/firestore/dsl_database_entity_firestore_database_v1x0x0.rules
    match /orderLinesV1x0x0XGDBEIyG/{orderLinesId} {
        allow create: if (get(/databases/$(database)/documents/ordersV1x0x0XGDBEIyG/$(ordersId)).data.customerId == request.auth.uid.lower()) && (request.resource.data.id == orderLinesId);
        allow get: if get(/databases/$(database)/documents/ordersV1x0x0XGDBEIyG/$(ordersId)).data.customerId == request.auth.uid.lower();
        allow list: if (get(/databases/$(database)/documents/ordersV1x0x0XGDBEIyG/$(ordersId)).data.customerId == request.auth.uid.lower()) && (request.query.limit <= 50);
        allow update: if false;
        allow delete: if false;
    }
--- src/database/DslDatabaseEntityFirestoreDatabase/OrderLines.ts
import { z } from 'zod';

/**
 * @export
 * @interface OrderLines
 */
export interface OrderLines {
  /**
   * @type {string}
   * @memberof OrderLines
   */
  id: string;
  /**
   * @type {string}
   * @memberof OrderLines
   */
  orderId: string;
  /**
   * @type {string}
   * @memberof OrderLines
   */
  sku: string;
  /**
   * @type {number}
   * @memberof OrderLines
   */
  quantity: number;
  /**
   * @type {number}
   * @memberof OrderLines
   */
  unitPrice: number;
}

export function OrderLinesFromJSON(json: any): OrderLines {
  return OrderLinesFromJSONTyped(json, false);
}

export function OrderLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): OrderLines {
  if (json == null) {
    return json;
  }
  return {
    'id': ((json['id']).toLowerCase()),
    'orderId': ((json['orderId']).toLowerCase()),
    'sku': json['sku'],
    'quantity': json['quantity'],
    'unitPrice': json['unitPrice'],
  };
}

export function OrderLinesToJSON(value?: OrderLines | null): any {
  return OrderLinesToJSONTyped(value, false);
}

export function OrderLinesToJSONTyped(value?: OrderLines | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'id': ((value['id']).toLowerCase()),
    'orderId': ((value['orderId']).toLowerCase()),
    'sku': value['sku'],
    'quantity': value['quantity'],
    'unitPrice': value['unitPrice'],
  };
}

export const schemaOfOrderLines: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    orderId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    sku: z.string(),
    quantity: z.number().int(),
    unitPrice: z.number(),
  }).strict(),
);

/**
 * Validate a JSON payload against the OrderLines schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function OrderLinesValidate(json: any): OrderLines {
  schemaOfOrderLines.parse(json);
  return OrderLinesFromJSON(json);
}

/**
 * Check whether a value satisfies the OrderLines schema.
 */
export function instanceOfOrderLines(value: any): value is OrderLines {
  return schemaOfOrderLines.safeParse(value).success;
}

/**
 * The zero value of OrderLines: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfOrderLines(): OrderLines {
  return {
    id: "00000000-0000-0000-0000-000000000000",
    orderId: "00000000-0000-0000-0000-000000000000",
    sku: "",
    quantity: 0,
    unitPrice: 0,
  };
}
--- src/database/DslDatabaseEntityFirestoreDatabase/index.ts
export * from './OrderLines.ts';
```
Imports: import { z } from 'zod';
##### entity.firestore (OrderTags (dsl-database-entity-firestore))
DSL:
```
OrderTags:
  kind: entity
  key:
    - id
  schema:
    kind: internal
    schema:
      type: object
      required:
        - id
        - orderId
        - tagId
      properties:
        id:
          type: string
          format: uuid
        orderId:
          type: string
          format: uuid
        tagId:
          type: string
          format: uuid
  relations:
    orderId:
      kind: ref
      target: '#/Orders'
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
        - admin
    read: authenticated
    update: nobody
    delete:
      claim: role
      in:
        - admin
  indexes:
    - name: byOrderTag
      kind: btree
      fields:
        - field: orderId
          dir: asc
        - field: tagId
          dir: asc
      unique: false
      driver:
        store: firestore
        queryScope: collection
  driver:
    store: firestore
    ttlField: null
    maxListLimit: null
    checks: []
```
TypeScript:
```
--- artifacts/firestore/dsl_database_entity_firestore_database_v1x0x0.indexes.json
      "collectionGroup": "orderTagsV1x0x0XGDBEIyG",
      "queryScope": "COLLECTION",
      "fields": [
        {
          "fieldPath": "orderId",
          "order": "ASCENDING"
        },
        {
          "fieldPath": "tagId",
          "order": "ASCENDING"
        }
      ]
    },
    {
--- artifacts/firestore/dsl_database_entity_firestore_database_v1x0x0.rules
match /orderTagsV1x0x0XGDBEIyG/{orderTagsId} {
    allow create: if (request.auth.token.role in ['admin']) && (request.resource.data.id == orderTagsId);
    allow read: if request.auth != null;
    allow update: if false;
    allow delete: if request.auth.token.role in ['admin'];
}
--- src/database/DslDatabaseEntityFirestoreDatabase/OrderTags.ts
import { z } from 'zod';

/**
 * @export
 * @interface OrderTags
 */
export interface OrderTags {
  /**
   * @type {string}
   * @memberof OrderTags
   */
  id: string;
  /**
   * @type {string}
   * @memberof OrderTags
   */
  orderId: string;
  /**
   * @type {string}
   * @memberof OrderTags
   */
  tagId: string;
}

export function OrderTagsFromJSON(json: any): OrderTags {
  return OrderTagsFromJSONTyped(json, false);
}

export function OrderTagsFromJSONTyped(json: any, ignoreDiscriminator: boolean): OrderTags {
  if (json == null) {
    return json;
  }
  return {
    'id': ((json['id']).toLowerCase()),
    'orderId': ((json['orderId']).toLowerCase()),
    'tagId': ((json['tagId']).toLowerCase()),
  };
}

export function OrderTagsToJSON(value?: OrderTags | null): any {
  return OrderTagsToJSONTyped(value, false);
}

export function OrderTagsToJSONTyped(value?: OrderTags | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'id': ((value['id']).toLowerCase()),
    'orderId': ((value['orderId']).toLowerCase()),
    'tagId': ((value['tagId']).toLowerCase()),
  };
}

export const schemaOfOrderTags: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    orderId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    tagId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
  }).strict(),
);

/**
 * Validate a JSON payload against the OrderTags schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
export function OrderTagsValidate(json: any): OrderTags {
  schemaOfOrderTags.parse(json);
  return OrderTagsFromJSON(json);
}

/**
 * Check whether a value satisfies the OrderTags schema.
 */
export function instanceOfOrderTags(value: any): value is OrderTags {
  return schemaOfOrderTags.safeParse(value).success;
}

/**
 * The zero value of OrderTags: every required field at the zero of its
 * own type, every optional field absent.
 */
export function zeroOfOrderTags(): OrderTags {
  return {
    id: "00000000-0000-0000-0000-000000000000",
    orderId: "00000000-0000-0000-0000-000000000000",
    tagId: "00000000-0000-0000-0000-000000000000",
  };
}
--- src/database/DslDatabaseEntityFirestoreDatabase/index.ts
export * from './OrderTags.ts';
```
Imports: import { z } from 'zod';
##### entity.firestore (Tags (dsl-database-entity-firestore))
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
        - admin
    read: everyone
    update:
      claim: role
      in:
        - admin
    delete: nobody
  indexes: []
  driver:
    store: firestore
    ttlField: null
    maxListLimit: null
    checks: []
```
TypeScript:
```
--- artifacts/firestore/dsl_database_entity_firestore_database_v1x0x0.rules
match /tagsV1x0x0XGDBEIyG/{tagsId} {
    allow create: if (request.auth.token.role in ['admin']) && (request.resource.data.id == tagsId);
    allow read: if true;
    allow update: if (request.auth.token.role in ['admin']) && (request.resource.data.id == tagsId);
    allow delete: if false;
}
--- src/database/DslDatabaseEntityFirestoreDatabase/Tags.ts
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
--- src/database/DslDatabaseEntityFirestoreDatabase/index.ts
export * from './Tags.ts';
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
##### entity.firestore (Customers (dsl-database-entity-firestore))
The same, word for word, as under "entity key" above.

##### entity.firestore (Orders (dsl-database-entity-firestore))
The same, word for word, as under "entity key" above.

##### entity.firestore (OrderLines (dsl-database-entity-firestore))
The same, word for word, as under "entity key" above.

##### entity.firestore (OrderTags (dsl-database-entity-firestore))
The same, word for word, as under "entity key" above.

##### entity.firestore (Tags (dsl-database-entity-firestore))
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
##### entity.firestore (Customers (dsl-database-entity-firestore))
The same, word for word, as under "entity key" above.

##### entity.firestore (Orders (dsl-database-entity-firestore))
The same, word for word, as under "entity key" above.

##### entity.firestore (OrderLines (dsl-database-entity-firestore))
The same, word for word, as under "entity key" above.

##### entity.firestore (OrderTags (dsl-database-entity-firestore))
The same, word for word, as under "entity key" above.

##### entity.firestore (Tags (dsl-database-entity-firestore))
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
##### entity.firestore (Customers (dsl-database-entity-firestore))
The same, word for word, as under "entity key" above.

##### entity.firestore (Orders (dsl-database-entity-firestore))
The same, word for word, as under "entity key" above.

##### entity.firestore (OrderLines (dsl-database-entity-firestore))
The same, word for word, as under "entity key" above.

##### entity.firestore (OrderTags (dsl-database-entity-firestore))
The same, word for word, as under "entity key" above.

##### entity.firestore (Tags (dsl-database-entity-firestore))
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
##### entity.firestore (Customers (dsl-database-entity-firestore))
The same, word for word, as under "entity key" above.

##### entity.firestore (Orders (dsl-database-entity-firestore))
The same, word for word, as under "entity key" above.

##### entity.firestore (OrderLines (dsl-database-entity-firestore))
The same, word for word, as under "entity key" above.

##### entity.firestore (OrderTags (dsl-database-entity-firestore))
The same, word for word, as under "entity key" above.

##### entity.firestore (Tags (dsl-database-entity-firestore))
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
##### entity.firestore (Customers (dsl-database-entity-firestore))
The same, word for word, as under "entity key" above.

##### entity.firestore (Orders (dsl-database-entity-firestore))
The same, word for word, as under "entity key" above.

##### entity.firestore (OrderLines (dsl-database-entity-firestore))
The same, word for word, as under "entity key" above.

##### entity.firestore (OrderTags (dsl-database-entity-firestore))
The same, word for word, as under "entity key" above.

##### entity.firestore (Tags (dsl-database-entity-firestore))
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
##### entity.firestore (Customers (dsl-database-entity-firestore))
The same, word for word, as under "entity key" above.

##### entity.firestore (Orders (dsl-database-entity-firestore))
The same, word for word, as under "entity key" above.

##### entity.firestore (OrderLines (dsl-database-entity-firestore))
The same, word for word, as under "entity key" above.

##### entity.firestore (OrderTags (dsl-database-entity-firestore))
The same, word for word, as under "entity key" above.

##### entity.firestore (Tags (dsl-database-entity-firestore))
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
##### entity.firestore (Customers (dsl-database-entity-firestore))
The same, word for word, as under "entity key" above.

##### entity.firestore (Orders (dsl-database-entity-firestore))
The same, word for word, as under "entity key" above.

##### entity.firestore (OrderLines (dsl-database-entity-firestore))
The same, word for word, as under "entity key" above.

##### entity.firestore (OrderTags (dsl-database-entity-firestore))
The same, word for word, as under "entity key" above.

##### entity.firestore (Tags (dsl-database-entity-firestore))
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
