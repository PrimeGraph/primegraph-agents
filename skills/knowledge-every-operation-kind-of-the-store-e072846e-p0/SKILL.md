---
name: knowledge-every-operation-kind-of-the-store-e072846e-p0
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
##### operation.firestore.get (GetOrder (dsl-database-connector-firestore))
DSL:
```
GetOrder:
  kind: get
  target: dsl-database-entity-firestore.yaml#/Orders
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
  include:
    customer:
      relation: customerId
      select:
        - displayName
        - email
      where: null
      order: []
      limit: null
    lines:
      relation: OrderLines
      select: []
      where: null
      order:
        - field: sku
          dir: asc
      limit: null
```
TypeScript:
```
--- src/connector/DslDatabaseConnectorFirestoreConnector/client/GetOrder.ts
import {
  DocumentReference,
  Timestamp,
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  type Firestore,
} from 'firebase/firestore';
import type { Auth } from 'firebase/auth';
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
  orderId: string;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'orderId': ((json['orderId']).toLowerCase()),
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
    'orderId': ((value['orderId']).toLowerCase()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    orderId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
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
    orderId: "00000000-0000-0000-0000-000000000000",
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

const readRow = (
  (x0: any): any => {
    function x1(x2: any): any {
      if (x2 == null || typeof x2 !== 'object') {
        return x2;
      }
      const x3 = { ...x2 };
      const x4 = x3.status;
      if (x4 != null) {
        x3.status = firestoreReadReference(x4);
      }
      if (Array.isArray(x3.events)) {
        const x5 = [...x3.events];
        for (let x6 = 0; x6 < x5.length; x6++) {
          const x7 = x5[x6];
          if (x7 != null) {
            x5[x6] = firestoreReadReference(x7);
          }
        }
        x3.events = x5;
      }
      const x8 = x3.secretNote;
      if (x8 != null) {
        x3.secretNote = firestoreReadReference(x8);
      }
      const x9 = x3.placedBy;
      if (x9 != null) {
        x3.placedBy = firestoreReadReference(x9);
      }
      const x10 = x3.expiresAt;
      if (x10 != null) {
        x3.expiresAt = firestoreReadInstant(x10);
      }
      const x11 = x3.createdAt;
      if (x11 != null) {
        x3.createdAt = firestoreReadInstant(x11);
      }
      return x3;
    }
    return x1(x0);
  }
);

const readRow2 = (
  (x0: any): any => {
    function x1(x2: any): any {
      if (x2 == null || typeof x2 !== 'object') {
        return x2;
      }
      const x3 = { ...x2 };
      const x4 = x3.displayName;
      if (x4 != null) {
        x3.displayName = firestoreReadReference(x4);
      }
      const x5 = x3.createdAt;
      if (x5 != null) {
        x3.createdAt = firestoreReadInstant(x5);
      }
      return x3;
    }
    return x1(x0);
  }
);

const readRow3 = (
  (x0: any): any => {
    function x1(x2: any): any {
      if (x2 == null || typeof x2 !== 'object') {
        return x2;
      }
      const x3 = { ...x2 };
      const x4 = x3.sku;
      if (x4 != null) {
        x3.sku = firestoreReadReference(x4);
      }
      return x3;
    }
    return x1(x0);
  }
);

function firestoreReadInstant(value: unknown): unknown {
  return value instanceof Timestamp ? value.toDate() : value;
}

function firestoreReadReference(value: unknown): unknown {
  return value instanceof DocumentReference ? value.path : value;
}

async function unit(db: Firestore, auth: Auth, input: Input): Promise<Output | null> {
  const x1 = await getDoc(doc(collection(db, 'ordersV1x0x0XGDBEIyG'), String(input.orderId.toLowerCase())));
  const x2 = readRow(x1.data());

  if (x2 === undefined) {
    return null;
  }

  const x20 = await getDoc(doc(collection(db, 'customersV1x0x0XGDBEIyG'), String(x2.customerId)));
  const x21 = readRow2(x20.data()) ?? null;
  const x22 =
    x21 === null ? null : {
      displayName: x21.displayName,
      email: x21.email,
    };

  const x23 = await getDocs(
    query(
      collection(x1.ref, 'orderLinesV1x0x0XGDBEIyG'),
      orderBy('sku', 'asc'),
    ),
  );
  const x24 = x23.docs.map((x9) => readRow3(x9.data()));

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, {
    ...x2,
    customer: x22,
    lines: x24,
  }, '$'));
}

export { unit as GetOrder };
--- src/connector/DslDatabaseConnectorFirestoreConnector/client/index.ts
export * from './GetOrder.ts';
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/GetOrder.ts
import { DocumentReference, Timestamp, type Firestore } from 'firebase-admin/firestore';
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
  orderId: string;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'orderId': ((json['orderId']).toLowerCase()),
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
    'orderId': ((value['orderId']).toLowerCase()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    orderId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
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
    orderId: "00000000-0000-0000-0000-000000000000",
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

const readRow = (
  (x0: any): any => {
    function x1(x2: any): any {
      if (x2 == null || typeof x2 !== 'object') {
        return x2;
      }
      const x3 = { ...x2 };
      const x4 = x3.status;
      if (x4 != null) {
        x3.status = firestoreReadReference(x4);
      }
      if (Array.isArray(x3.events)) {
        const x5 = [...x3.events];
        for (let x6 = 0; x6 < x5.length; x6++) {
          const x7 = x5[x6];
          if (x7 != null) {
            x5[x6] = firestoreReadReference(x7);
          }
        }
        x3.events = x5;
      }
      const x8 = x3.secretNote;
      if (x8 != null) {
        x3.secretNote = firestoreReadReference(x8);
      }
      const x9 = x3.placedBy;
      if (x9 != null) {
        x3.placedBy = firestoreReadReference(x9);
      }
      const x10 = x3.expiresAt;
      if (x10 != null) {
        x3.expiresAt = firestoreReadInstant(x10);
      }
      const x11 = x3.createdAt;
      if (x11 != null) {
        x3.createdAt = firestoreReadInstant(x11);
      }
      return x3;
    }
    return x1(x0);
  }
);

const readRow2 = (
  (x0: any): any => {
    function x1(x2: any): any {
      if (x2 == null || typeof x2 !== 'object') {
        return x2;
      }
      const x3 = { ...x2 };
      const x4 = x3.displayName;
      if (x4 != null) {
        x3.displayName = firestoreReadReference(x4);
      }
      const x5 = x3.createdAt;
      if (x5 != null) {
        x3.createdAt = firestoreReadInstant(x5);
      }
      return x3;
    }
    return x1(x0);
  }
);

const readRow3 = (
  (x0: any): any => {
    function x1(x2: any): any {
      if (x2 == null || typeof x2 !== 'object') {
        return x2;
      }
      const x3 = { ...x2 };
      const x4 = x3.sku;
      if (x4 != null) {
        x3.sku = firestoreReadReference(x4);
      }
      return x3;
    }
    return x1(x0);
  }
);

function firestoreReadInstant(value: unknown): unknown {
  return value instanceof Timestamp ? value.toDate() : value;
}

function firestoreReadReference(value: unknown): unknown {
  return value instanceof DocumentReference ? value.path : value;
}

async function unit(db: Firestore, input: Input): Promise<Output | null> {
  const x1 = await db.collection('ordersV1x0x0XGDBEIyG').doc(String(input.orderId.toLowerCase())).get();
  const x2 = readRow(x1.data());

  if (x2 === undefined) {
    return null;
  }

  const x20 = await db.collection('customersV1x0x0XGDBEIyG').doc(String(x2.customerId)).get();
  const x21 = readRow2(x20.data()) ?? null;
  const x22 =
    x21 === null ? null : {
      displayName: x21.displayName,
      email: x21.email,
    };

  const x23 = await x1.ref.collection('orderLinesV1x0x0XGDBEIyG')
    .orderBy('sku', 'asc')
    .get();
  const x24 = x23.docs.map((x9) => readRow3(x9.data()));

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, {
    ...x2,
    customer: x22,
    lines: x24,
  }, '$'));
}

export { unit as GetOrder };
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/index.ts
export * from './GetOrder.ts';
```
Imports: import { DocumentReference, Timestamp, collection, doc, getDoc, getDocs, orderBy, query, type Firestore } from 'firebase/firestore';; import type { Auth } from 'firebase/auth';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import { DocumentReference, Timestamp, type Firestore } from 'firebase-admin/firestore';
Runtime helpers: validateSchema
Kotlin:
```
--- src/main/kotlin/connector/DslDatabaseConnectorFirestoreConnector/GetOrder.kt
package com.github.primegraph.dsldatabaseconnectorfirestoreconnector.DslDatabaseConnectorFirestoreConnector.connector

import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.jsonElementOfAny
import com.github.primegraph.core.runtime.ktJson

import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.firestore.FirebaseFirestore
import com.google.firebase.firestore.Query
import kotlinx.coroutines.tasks.await
import kotlinx.serialization.Contextual
import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.booleanOrNull
import kotlinx.serialization.json.decodeFromJsonElement
import kotlinx.serialization.json.doubleOrNull
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.longOrNull

object GetOrder {
    /**
     * 
     *
     * @param orderId
     */
    @Serializable

    data class Input (

        @Contextual @SerialName(value = "orderId")
        val orderId: java.util.UUID

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): Input =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of Input: every required field at the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroInput(): Input = Input(orderId = java.util.UUID(0L, 0L))

    /**
     * Asserts the JSON wire form of Output against its declared schema. Raises a VALIDATION_FAILED
     * DslError carrying the offending path on the first mismatch.
     */
    internal fun validateOutput(value: JsonElement, path: String = "#") {
        Validators.check1(value, path)
    }

    /**
     * Reports whether the JSON wire form of Output satisfies its declared schema. Asserts exactly
     * what [validateOutput] asserts, by calling it.
     */
    internal fun instanceOfOutput(value: JsonElement): Boolean =
        try {
            validateOutput(value)
            true
        } catch (e: DslThrow) {
            false
        }

    internal object Validators {
        fun check1(value: JsonElement, path: String) {
            if (value !is JsonObject) {
                fail(path, "object", kindOf(value))
            }
        }

        private fun kindOf(value: JsonElement): String = when {
            value is JsonNull -> "null"
            value is JsonObject -> "object"
            value is JsonArray -> "array"
            value is JsonPrimitive && value.isString -> "string"
            else -> "primitive"
        }

        private fun fail(path: String, expected: String, actual: String): Nothing =
            throw DslThrow(
                DslError(
                    code = "VALIDATION_FAILED",
                    payload = mapOf("path" to path, "expected" to expected, "actual" to actual),
                ),
            )

        /**
         * The enum failure, its expectation composed from the allowed member set so
         * the emitted check carries the members as a list rather than one string.
         */
        private fun failEnum(
            path: String,
            allowed: kotlin.collections.Set<String>,
            actual: String,
        ): Nothing =
            fail(path, "enum: " + allowed.joinToString("|"), actual)
    }

    private fun readRow(x0: Map<String, Any?>): Map<String, Any?> =
        firestoreReadData(object {
            fun x1(x2: Any?): Any? {
                val x3 = (x2 as? Map<*, *>)?.toMutableMap() ?: return x2
                val x4 = x3["status"]
                if (x4 != null) {
                    x3["status"] = firestoreReadReference(x4)
                }
                val x5 = (x3["events"] as? List<*>)?.toMutableList()
                if (x5 != null) {
                    for (x6 in x5.indices) {
                        val x7 = x5[x6]
                        if (x7 != null) {
                            x5[x6] = firestoreReadReference(x7)
                        }
                    }
                    x3["events"] = x5
                }
                val x8 = x3["secretNote"]
                if (x8 != null) {
                    x3["secretNote"] = firestoreReadReference(x8)
                }
                val x9 = x3["placedBy"]
                if (x9 != null) {
                    x3["placedBy"] = firestoreReadReference(x9)
                }
                val x10 = x3["expiresAt"]
                if (x10 != null) {
                    x3["expiresAt"] = firestoreReadInstant(x10)
                }
                val x11 = x3["createdAt"]
                if (x11 != null) {
                    x3["createdAt"] = firestoreReadInstant(x11)
                }
                return x3
            }
        }.x1(x0)).orEmpty()

    private fun readRow2(x0: Map<String, Any?>): Map<String, Any?> =
        firestoreReadData(object {
            fun x1(x2: Any?): Any? {
                val x3 = (x2 as? Map<*, *>)?.toMutableMap() ?: return x2
                val x4 = x3["displayName"]
                if (x4 != null) {
                    x3["displayName"] = firestoreReadReference(x4)
                }
                val x5 = x3["createdAt"]
                if (x5 != null) {
                    x3["createdAt"] = firestoreReadInstant(x5)
                }
                return x3
            }
        }.x1(x0)).orEmpty()

    private fun readRow3(x0: Map<String, Any?>): Map<String, Any?> =
        firestoreReadData(object {
            fun x1(x2: Any?): Any? {
                val x3 = (x2 as? Map<*, *>)?.toMutableMap() ?: return x2
                val x4 = x3["sku"]
                if (x4 != null) {
                    x3["sku"] = firestoreReadReference(x4)
                }
                return x3
            }
        }.x1(x0)).orEmpty()

    fun firestoreReadData(value: Any?): Map<String, Any?>? =
        (value as? Map<*, *>)?.entries?.associate { (k, v) -> k.toString() to v }

    private fun wireDateTime(value: Any): Any =
        if (value is java.time.OffsetDateTime) value.withOffsetSameInstant(java.time.ZoneOffset.UTC).format(java.time.format.DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'")) else value

    fun firestoreReadInstant(value: Any): Any =
        if (value is com.google.firebase.Timestamp) {
            java.time.Instant.ofEpochSecond(value.seconds, value.nanoseconds.toLong())
                .atOffset(java.time.ZoneOffset.UTC)
        } else {
            value
        }

    fun firestoreReadReference(value: Any): Any =
        if (value is com.google.firebase.firestore.DocumentReference) value.path else value

    private fun outputOf(value: Any?): Map<String, Any?>? =
        outputOfJson(jsonElementOfAny(object {
            fun x1(x2: Any?): Any? {
                val x3 = (x2 as? Map<*, *>)?.toMutableMap() ?: return x2
                val x4 = x3["expiresAt"]
                if (x4 != null) {
                    x3["expiresAt"] = wireDateTime(x4)
                }
                val x5 = x3["createdAt"]
                if (x5 != null) {
                    x3["createdAt"] = wireDateTime(x5)
                }
                val x6 = (x3["customer"] as? Map<*, *>)?.toMutableMap()
                if (x6 != null) {
                    val x7 = x6["createdAt"]
                    if (x7 != null) {
                        x6["createdAt"] = wireDateTime(x7)
                    }
                    x3["customer"] = x6
                }
                return x3
            }
        }.x1(value)))

    private fun plainOf(value: JsonElement): Any? = when (value) {
        is JsonObject -> value.mapValues { (_, x1) -> plainOf(x1) }
        is JsonArray -> value.map { x1 -> plainOf(x1) }
        is JsonNull -> null
        is JsonPrimitive ->
            if (value.isString) {
                value.content
            } else {
                value.longOrNull ?: value.doubleOrNull ?: value.booleanOrNull
            }
    }

    private fun rowOf(value: JsonElement): Map<String, Any?> =
        value.jsonObject.mapValues { (_, x1) -> plainOf(x1) }

    private fun outputOfJson(value: JsonElement): Map<String, Any?>? {
        if (value is JsonNull) {
            return null
        }
        validateOutput(value)
        return rowOf(value)
    }

    suspend operator fun invoke(
        db: FirebaseFirestore,
        auth: FirebaseAuth,
        input: Input,
    ): Map<String, Any?>? {
        val x1 =
            db.collection("ordersV1x0x0XGDBEIyG").document(input.orderId.toString()).get().await()

        if (!x1.exists()) {
            return outputOf(null)
        }

        val x2 = readRow(x1.data.orEmpty())

        val x20 =
            db.collection("customersV1x0x0XGDBEIyG")
                .document(x2["customerId"].toString())
                .get()
                .await()
        val x21 = if (x20.exists()) readRow2(x20.data.orEmpty()) else null
        val x22 =
            if (x21 == null) null else mapOf(
                "displayName" to x21["displayName"],
                "email" to x21["email"],
            )

        val x23 = x1.reference.collection("orderLinesV1x0x0XGDBEIyG")
            .orderBy("sku", Query.Direction.ASCENDING)
            .get()
            .await()
        val x24 = x23.documents.map { x9 -> readRow3(x9.data.orEmpty()) }

        return outputOf(x2 + mapOf(
            "customer" to x22,
            "lines" to x24,
        ))
    }
}
```
Imports: import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import com.google.firebase.auth.FirebaseAuth; import com.google.firebase.firestore.FirebaseFirestore; import com.google.firebase.firestore.Query; import kotlinx.coroutines.tasks.await; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.longOrNull
Runtime helpers: DslError, DslThrow, integralJson, jsonElementOfAny, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorFirestoreConnector/GetOrder.swift
import FirebaseAuth
import FirebaseFirestore
import Foundation
import PrimeGraphCore
import Runtime

public enum GetOrder {
    public struct Input: Codable, Hashable, Sendable {

        public var orderId: UUID

        public init(orderId: UUID) {
            self.orderId = orderId
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case orderId
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(orderId.uuidString.lowercased(), forKey: .orderId)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            orderId: UUID(uuid: (0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0))
        )
    }

    public typealias Output = [String: AnyCodable]

    private enum Validators {
        static func check1(_ value: Any?, _ path: String) throws {
            guard (value as? [String: Any]) != nil else {
                throw Runtime.validationError(
                    path: path,
                    expected: "object",
                    actual: Runtime.jsonTypeName(value)
                )
            }
        }
    }

    private static func keyOf(_ value: Any?) -> String {
        if let x1 = value as? UUID {
            return x1.uuidString.lowercased()
        }

        if let x2 = value as? Date {
            return ISO8601DateFormatter().string(from: x2)
        }

        return String(describing: value ?? "")
    }

    private static func readRow(_ x0: [String: Any]) -> [String: Any] {
        return firestoreReadData({ (x0: Any) -> Any in
            func x1(_ x2: Any) -> Any {
                guard var x3 = x2 as? [String: Any] else {
                    return x2
                }
                if let x4 = x3["status"], !(x4 is NSNull) {
                    x3["status"] = firestoreReadReference(x4)
                }
                if var x5 = x3["events"] as? [Any] {
                    for x6 in x5.indices {
                        let x7 = x5[x6]
                        if !(x7 is NSNull) {
                            x5[x6] = firestoreReadReference(x7)
                        }
                    }
                    x3["events"] = x5
                }
                if let x8 = x3["secretNote"], !(x8 is NSNull) {
                    x3["secretNote"] = firestoreReadReference(x8)
                }
                if let x9 = x3["placedBy"], !(x9 is NSNull) {
                    x3["placedBy"] = firestoreReadReference(x9)
                }
                if let x10 = x3["expiresAt"], !(x10 is NSNull) {
                    x3["expiresAt"] = firestoreReadInstant(x10)
                }
                if let x11 = x3["createdAt"], !(x11 is NSNull) {
                    x3["createdAt"] = firestoreReadInstant(x11)
                }
                return x3
            }
            return x1(x0)
        }(x0))
    }

    private static func readRow2(_ x0: [String: Any]) -> [String: Any] {
        return firestoreReadData({ (x0: Any) -> Any in
            func x1(_ x2: Any) -> Any {
                guard var x3 = x2 as? [String: Any] else {
                    return x2
                }
                if let x4 = x3["displayName"], !(x4 is NSNull) {
                    x3["displayName"] = firestoreReadReference(x4)
                }
                if let x5 = x3["createdAt"], !(x5 is NSNull) {
                    x3["createdAt"] = firestoreReadInstant(x5)
                }
                return x3
            }
            return x1(x0)
        }(x0))
    }

    private static func readRow3(_ x0: [String: Any]) -> [String: Any] {
        return firestoreReadData({ (x0: Any) -> Any in
            func x1(_ x2: Any) -> Any {
                guard var x3 = x2 as? [String: Any] else {
                    return x2
                }
                if let x4 = x3["sku"], !(x4 is NSNull) {
                    x3["sku"] = firestoreReadReference(x4)
                }
                return x3
            }
            return x1(x0)
        }(x0))
    }

    private static func wireDateTime(_ value: Any) -> Any {
        if let x1 = value as? Date {
            return Runtime.formatTime(x1, "ISO")
        }

        return value
    }

    private static func outputOf(_ value: Any?) throws -> Output? {
        if value == nil || value is NSNull {
            return nil
        }

        let x0 = { (x0: Any) -> Any in
            func x1(_ x2: Any) -> Any {
                guard var x3 = x2 as? [String: Any] else {
                    return x2
                }
                if let x4 = x3["expiresAt"], !(x4 is NSNull) {
                    x3["expiresAt"] = Self.wireDateTime(x4)
                }
                if let x5 = x3["createdAt"], !(x5 is NSNull) {
                    x3["createdAt"] = Self.wireDateTime(x5)
                }
                if var x6 = x3["customer"] as? [String: Any] {
                    if let x7 = x6["createdAt"], !(x7 is NSNull) {
                        x6["createdAt"] = Self.wireDateTime(x7)
                    }
                    x3["customer"] = x6
                }
                return x3
            }
            return x1(x0)
        }(value ?? NSNull())

        try Validators.check1(x0, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: x0,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(
        db: Firestore,
        auth: Auth,
        input: Input
    ) async throws -> Output? {
        let x1 = try await db.collection("ordersV1x0x0XGDBEIyG")
            .document(keyOf(input.orderId))
            .getDocument()

        if !x1.exists {
            return try outputOf(nil)
        }

        let x2 = Self.readRow(x1.data() ?? [:])

        let x20 =
            try await db.collection("customersV1x0x0XGDBEIyG")
                .document(keyOf(x2["customerId"]))
                .getDocument()
        let x21 = x20.exists ? x20.data().map { Self.readRow2($0) } : nil
        var x22: Any = NSNull()

        if let x8 = x21 {
            x22 = [
                "displayName": x8["displayName"] ?? NSNull(),
                "email": x8["email"] ?? NSNull(),
            ]
        }

        let x23 = try await x1.reference.collection("orderLinesV1x0x0XGDBEIyG")
            .order(by: "sku", descending: false)
            .getDocuments()
        let x24 = x23.documents.map { x9 in Self.readRow3(x9.data()) }

        var x5 = x2
        x5["customer"] = x22
        x5["lines"] = x24

        return try outputOf(x5)
    }
}
```
Imports: import FirebaseAuth; import FirebaseFirestore; import Foundation; import PrimeGraphCore; import Runtime
Runtime helpers: formatTime, jsonDecoder, jsonTypeName, validationError
Go:
```
--- connector/DslDatabaseConnectorFirestoreConnector/server/getorder.go
package server

import (
	"cloud.google.com/go/firestore"
	"context"
	"encoding/json"
	"fmt"
	"github.com/primegraph/dsldatabaseconnectorfirestoreconnector/runtime"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
	"maps"
	"slices"
	"strings"
)

func GetOrder(
	ctx context.Context,
	db *firestore.Client,
	input struct {
		OrderId string `json:"orderId" firestore:"orderId"`
	},
) (
	output map[string]any,
	err error,
) {
	var x1 *firestore.DocumentSnapshot
	x1, err = db.Collection("ordersV1x0x0XGDBEIyG").Doc(fmt.Sprint(strings.ToLower(input.OrderId))).Get(ctx)
	if err != nil && (status.Code(err) != codes.NotFound || x1 == nil) {
		return
	}
	err = nil

	if !x1.Exists() {
		return
	}

	x2 := func(x0 any) any {
		var x1 func(any) any
		x1 = func(x2 any) any {
			x3, ok := x2.(map[string]any)
			if !ok {
				return x2
			}
			x3 = maps.Clone(x3)
			if x4 := x3["status"]; x4 != nil {
				x3["status"] = runtime.FirestoreReadReference(x4)
			}
			if x5, ok := x3["events"].([]any); ok {
				x5 = slices.Clone(x5)
				for x6 := range x5 {
					if x7 := x5[x6]; x7 != nil {
						x5[x6] = runtime.FirestoreReadReference(x7)
					}
				}
				x3["events"] = x5
			}
			if x8 := x3["secretNote"]; x8 != nil {
				x3["secretNote"] = runtime.FirestoreReadReference(x8)
			}
			if x9 := x3["placedBy"]; x9 != nil {
				x3["placedBy"] = runtime.FirestoreReadReference(x9)
			}
			return x3
		}
		return x1(x0)
	}(x1.Data()).(map[string]any)

	var x20 *firestore.DocumentSnapshot
	x20, err = db.Collection("customersV1x0x0XGDBEIyG").Doc(fmt.Sprint(x2["customerId"])).Get(ctx)
	if err != nil && (status.Code(err) != codes.NotFound || x20 == nil) {
		return
	}
	err = nil

	var x21 map[string]any

	if x20.Exists() {
		x21 = func(x0 any) any {
			var x1 func(any) any
			x1 = func(x2 any) any {
				x3, ok := x2.(map[string]any)
				if !ok {
					return x2
				}
				x3 = maps.Clone(x3)
				if x4 := x3["displayName"]; x4 != nil {
					x3["displayName"] = runtime.FirestoreReadReference(x4)
				}
				return x3
			}
			return x1(x0)
		}(x20.Data()).(map[string]any)
	}

	var x22 map[string]any

	if x21 != nil {
		x22 = map[string]any{
			"displayName": x21["displayName"],
			"email":       x21["email"],
		}
	}

	x23q := x1.Ref.Collection("orderLinesV1x0x0XGDBEIyG").Query
	x23q = x23q.OrderBy("sku", firestore.Asc)

	var x23 []*firestore.DocumentSnapshot
	x23, err = x23q.Documents(ctx).GetAll()
	if err != nil {
		return
	}

	x24 := make([]any, 0, len(x23))

	for _, x9 := range x23 {
		x24 = append(x24, func(x0 any) any {
			var x1 func(any) any
			x1 = func(x2 any) any {
				x3, ok := x2.(map[string]any)
				if !ok {
					return x2
				}
				x3 = maps.Clone(x3)
				if x4 := x3["sku"]; x4 != nil {
					x3["sku"] = runtime.FirestoreReadReference(x4)
				}
				return x3
			}
			return x1(x0)
		}(x9.Data()).(map[string]any))
	}

	x7 := maps.Clone(x2)
	x7["customer"] = x22
	x7["lines"] = x24

	err = runtime.ValidateValue(x7, &runtime.SchemaSet{
		Root: &runtime.Schema{Type: "object"},
	})
	if err != nil {
		return
	}

	{
		r1 := x7
		var r2 []byte
		r2, err = json.Marshal(r1)
		if err != nil {
			return
		}
		err = json.Unmarshal(r2, &output)
		if err != nil {
			return
		}
	}

	return
}
```
Imports: import "cloud.google.com/go/firestore"; import "context"; import "encoding/json"; import "fmt"; import "github.com/primegraph/dsldatabaseconnectorfirestoreconnector/runtime"; import "google.golang.org/grpc/codes"; import "google.golang.org/grpc/status"; import "maps"; import "slices"; import "strings"
Runtime helpers: FirestoreReadReference, Schema, SchemaSet, ValidateValue
Python:
```
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/__init__.py
from .units.get_order import GetOrder
...
    'GetOrder',
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/units/get_order.py
# mypy: disable-error-code="import-untyped"

from __future__ import annotations

import json

from typing import Annotated, Any, ClassVar, Dict, List, Optional

from pydantic import BaseModel, ConfigDict, Field, StrictStr, StringConstraints, TypeAdapter

from firebase_admin import firestore
from primegraph_dsldatabaseconnectorfirestoreconnector import runtime
from typing_extensions import Self
import pprint

__all__ = ['GetOrder']


def _firestore_read1(x1: Any) -> Any:
    if not isinstance(x1, dict):
        return x1
    x2 = dict(x1)
    x3 = x2.get("displayName")
    if x3 is not None:
        x2["displayName"] = runtime.firestore_read_reference(x3)
    return x2


def _firestore_read2(x1: Any) -> Any:
    if not isinstance(x1, dict):
        return x1
    x2 = dict(x1)
    x3 = x2.get("sku")
    if x3 is not None:
        x2["sku"] = runtime.firestore_read_reference(x3)
    return x2


def _firestore_read3(x1: Any) -> Any:
    if not isinstance(x1, dict):
        return x1
    x2 = dict(x1)
    x3 = x2.get("status")
    if x3 is not None:
        x2["status"] = runtime.firestore_read_reference(x3)
    x4 = x2.get("events")
    if isinstance(x4, list):
        x4 = list(x4)
        for x5 in range(len(x4)):
            x6 = x4[x5]
            if x6 is not None:
                x4[x5] = runtime.firestore_read_reference(x6)
        x2["events"] = x4
    x7 = x2.get("secretNote")
    if x7 is not None:
        x2["secretNote"] = runtime.firestore_read_reference(x7)
    x8 = x2.get("placedBy")
    if x8 is not None:
        x2["placedBy"] = runtime.firestore_read_reference(x8)
    return x2


class Input(BaseModel):
    """
    Input
    """
    order_id: Annotated[StrictStr, StringConstraints(to_lower=True)] = Field(
        ...,
        validation_alias="orderId",
        serialization_alias="orderId",
    )
    __properties: ClassVar[List[str]] = ["orderId"]

    model_config = ConfigDict(
        populate_by_name=True,
        validate_assignment=True,
        protected_namespaces=(),
        allow_inf_nan=False,
        extra='forbid',
    )


    def to_str(self) -> str:
        """Returns the string representation of the model using alias"""
        return pprint.pformat(self.model_dump(by_alias=True))

    def to_json(self) -> str:
        """Returns the JSON representation of the model using alias"""
        return json.dumps(self.model_dump(mode="json", by_alias=True))

    @classmethod
    def from_json(cls, json_str: str) -> Optional[Self]:
        """Create an instance of Input from a JSON string"""
        def _reject_json_constant(name: str) -> Any:
            raise ValueError("JSON does not state " + name)
        return cls.from_dict(json.loads(json_str, parse_constant=_reject_json_constant))

    def to_dict(self, mode: str = "python") -> Dict[str, Any]:
        """Return the dictionary representation of the model using alias."""
        return self.model_dump(by_alias=True, mode=mode)

    @classmethod
    def from_dict(cls, obj: Optional[Dict[str, Any]]) -> Optional[Self]:
        """Create an instance of Input from a dict"""
        if obj is None:
            return None

        if not isinstance(obj, dict):
            return cls.model_validate(obj)

        _obj = cls.model_validate({
            "orderId": obj.get("orderId")
        })
        return _obj

    @classmethod
    def validate_value(cls, obj: Any) -> Self:
        """Validate a raw value against the Input schema"""
        return cls.model_validate(obj)

    @classmethod
    def is_valid(cls, obj: Any) -> bool:
        """Check whether a raw value satisfies the Input schema"""
        try:
            cls.validate_value(obj)
        except (ValueError, TypeError):
            return False
        return True


def _zero_input() -> Input:
    """The zero value of Input.

    Every required field at the zero of its own type, every optional field
    absent.
    """
    return Input(
        order_id="00000000-0000-0000-0000-000000000000",
    )


Output = Dict[str, Any]


_OutputAdapter: TypeAdapter[Output] = TypeAdapter(Output)


def _validate_output(obj: Any) -> Output:
    """Validate a raw value against the Output schema"""
    return _OutputAdapter.validate_python(obj)


def _is_valid_output(obj: Any) -> bool:
    """Check whether a raw value satisfies the Output schema"""
    try:
        _validate_output(obj)
    except (ValueError, TypeError):
        return False
    return True


def _zero_output() -> Output:
    """The zero value of Output.

    Every required field at the zero of its own type, every optional field
    absent.
    """
    return {}


async def GetOrder(db: firestore.Client, input: Input) -> Optional[Output]:
    x1 = db.collection("ordersV1x0x0XGDBEIyG").document(str(input.order_id)).get()

    if not x1.exists:
        return None

    x2 = _firestore_read3(x1.to_dict())

    x20 = db.collection("customersV1x0x0XGDBEIyG").document(str(x2["customerId"])).get()
    x21 = _firestore_read1(x20.to_dict()) if x20.exists else None
    x22 = None if x21 is None else {
        "displayName": x21["displayName"],
        "email": x21["email"],
    }

    x23q = x1.reference.collection("orderLinesV1x0x0XGDBEIyG")
    x23q = x23q.order_by("sku", direction="ASCENDING")

    x23 = list(x23q.stream())
    x24 = [_firestore_read2(x9.to_dict()) for x9 in x23]

    return _validate_output(runtime.validate_schema(Dict[str, Any], {
        **x2,
        "customer": x22,
        "lines": x24,
    }))
```
Imports: from .units.get_order import GetOrder; from __future__ import annotations; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional; from pydantic import BaseModel, ConfigDict, Field, StrictStr, StringConstraints, TypeAdapter; from firebase_admin import firestore; from primegraph_dsldatabaseconnectorfirestoreconnector import runtime; from typing_extensions import Self; import pprint
Runtime helpers: firestore_read_reference, validate_schema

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
##### operation.firestore.select (ListCustomerOrders (dsl-database-connector-firestore))
DSL:
```
ListCustomerOrders:
  kind: select
  target: dsl-database-entity-firestore.yaml#/Orders
  input:
    kind: internal
    schema:
      type: object
      required:
        - customerId
        - pageSize
      properties:
        customerId:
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
      - field: customerId
        op: eq
        value: ${input.customerId}
      - field: status
        op: eq
        value: '"new"'
  order:
    - field: createdAt
      dir: desc
  limit: ${input.pageSize}
  cursor: ${input.cursor}
  select:
    - id
    - status
    - total
    - createdAt
  include: {}
```
TypeScript:
```
--- src/connector/DslDatabaseConnectorFirestoreConnector/client/ListCustomerOrders.ts
import {
  DocumentReference,
  Timestamp,
  collection,
  getDocs,
  limit,
  orderBy,
  query,
  startAfter,
  where,
  type Firestore,
  type QueryConstraint,
} from 'firebase/firestore';
import type { Auth } from 'firebase/auth';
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
  customerId: string;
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
    'customerId': ((json['customerId']).toLowerCase()),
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
    'customerId': ((value['customerId']).toLowerCase()),
    'pageSize': value['pageSize'],
    ...(value['cursor'] === undefined ? {} : { 'cursor': value['cursor'] }),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    customerId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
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
    customerId: "00000000-0000-0000-0000-000000000000",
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

const readRow = (
  (x0: any): any => {
    function x1(x2: any): any {
      if (x2 == null || typeof x2 !== 'object') {
        return x2;
      }
      const x3 = { ...x2 };
      const x4 = x3.status;
      if (x4 != null) {
        x3.status = firestoreReadReference(x4);
      }
      if (Array.isArray(x3.events)) {
        const x5 = [...x3.events];
        for (let x6 = 0; x6 < x5.length; x6++) {
          const x7 = x5[x6];
          if (x7 != null) {
            x5[x6] = firestoreReadReference(x7);
          }
        }
        x3.events = x5;
      }
      const x8 = x3.secretNote;
      if (x8 != null) {
        x3.secretNote = firestoreReadReference(x8);
      }
      const x9 = x3.placedBy;
      if (x9 != null) {
        x3.placedBy = firestoreReadReference(x9);
      }
      const x10 = x3.expiresAt;
      if (x10 != null) {
        x3.expiresAt = firestoreReadInstant(x10);
      }
      const x11 = x3.createdAt;
      if (x11 != null) {
        x3.createdAt = firestoreReadInstant(x11);
      }
      return x3;
    }
    return x1(x0);
  }
);

function firestoreReadInstant(value: unknown): unknown {
  return value instanceof Timestamp ? value.toDate() : value;
}

function firestoreReadReference(value: unknown): unknown {
  return value instanceof DocumentReference ? value.path : value;
}

async function unit(db: Firestore, auth: Auth, input: Input): Promise<Output> {
  const x1c: QueryConstraint[] = [
    where('customerId', '==', input.customerId.toLowerCase()),
    where('status', '==', 'new'),
    orderBy('createdAt', 'desc'),
    limit(Number(input.pageSize)),
  ];

  if (input.cursor !== null && input.cursor !== undefined) {
    const x5 = JSON.parse(input.cursor) as unknown[];

    x1c.push(startAfter(Timestamp.fromDate((new Date(String(x5[0])))), x5[1]));
  }

  const x1 = await getDocs(query(collection(db, 'ordersV1x0x0XGDBEIyG'), ...x1c));

  const x4 = x1.docs[x1.docs.length - 1] ?? null;

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, {
    items: x1.docs.map((x9) => {
      const x3 = readRow(x9.data());

      return {
        id: x3.id,
        status: x3.status,
        total: x3.total,
        createdAt: x3.createdAt,
      };
    }),
    nextCursor:
      x4 === null
      ? null
      : JSON.stringify([
        ((x4.get('createdAt').toDate()).toISOString()),
        x4.get('id'),
      ]),
  }, '$'));
}

export { unit as ListCustomerOrders };
--- src/connector/DslDatabaseConnectorFirestoreConnector/client/index.ts
export * from './ListCustomerOrders.ts';
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/ListCustomerOrders.ts
import { DocumentReference, Filter, Timestamp, type Firestore } from 'firebase-admin/firestore';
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
  customerId: string;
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
    'customerId': ((json['customerId']).toLowerCase()),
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
    'customerId': ((value['customerId']).toLowerCase()),
    'pageSize': value['pageSize'],
    ...(value['cursor'] === undefined ? {} : { 'cursor': value['cursor'] }),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    customerId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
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
    customerId: "00000000-0000-0000-0000-000000000000",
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

const readRow = (
  (x0: any): any => {
    function x1(x2: any): any {
      if (x2 == null || typeof x2 !== 'object') {
        return x2;
      }
      const x3 = { ...x2 };
      const x4 = x3.status;
      if (x4 != null) {
        x3.status = firestoreReadReference(x4);
      }
      if (Array.isArray(x3.events)) {
        const x5 = [...x3.events];
        for (let x6 = 0; x6 < x5.length; x6++) {
          const x7 = x5[x6];
          if (x7 != null) {
            x5[x6] = firestoreReadReference(x7);
          }
        }
        x3.events = x5;
      }
      const x8 = x3.secretNote;
      if (x8 != null) {
        x3.secretNote = firestoreReadReference(x8);
      }
      const x9 = x3.placedBy;
      if (x9 != null) {
        x3.placedBy = firestoreReadReference(x9);
      }
      const x10 = x3.expiresAt;
      if (x10 != null) {
        x3.expiresAt = firestoreReadInstant(x10);
      }
      const x11 = x3.createdAt;
      if (x11 != null) {
        x3.createdAt = firestoreReadInstant(x11);
      }
      return x3;
    }
    return x1(x0);
  }
);

function firestoreReadInstant(value: unknown): unknown {
  return value instanceof Timestamp ? value.toDate() : value;
}

function firestoreReadReference(value: unknown): unknown {
  return value instanceof DocumentReference ? value.path : value;
}

async function unit(db: Firestore, input: Input): Promise<Output> {
  let x1c = db.collection('ordersV1x0x0XGDBEIyG')
    .where(Filter.where('customerId', '==', input.customerId.toLowerCase()))
    .where(Filter.where('status', '==', 'new'))
    .orderBy('createdAt', 'desc')
    .limit(Number(input.pageSize))
    ;

  if (input.cursor !== null && input.cursor !== undefined) {
    const x5 = JSON.parse(input.cursor) as unknown[];

    x1c = x1c.startAfter(Timestamp.fromDate((new Date(String(x5[0])))), x5[1]);
  }

  const x1 = await x1c.get();

  const x4 = x1.docs[x1.docs.length - 1] ?? null;

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, {
    items: x1.docs.map((x9) => {
      const x3 = readRow(x9.data());

      return {
        id: x3.id,
        status: x3.status,
        total: x3.total,
        createdAt: x3.createdAt,
      };
    }),
    nextCursor:
      x4 === null
      ? null
      : JSON.stringify([
        ((x4.get('createdAt').toDate()).toISOString()),
        x4.get('id'),
      ]),
  }, '$'));
}

export { unit as ListCustomerOrders };
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/index.ts
export * from './ListCustomerOrders.ts';
```
Imports: import { DocumentReference, Timestamp, collection, getDocs, limit, orderBy, query, startAfter, where, type Firestore, type QueryConstraint } from 'firebase/firestore';; import type { Auth } from 'firebase/auth';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import { DocumentReference, Filter, Timestamp, type Firestore } from 'firebase-admin/firestore';
Runtime helpers: validateSchema
Kotlin:
```
--- src/main/kotlin/connector/DslDatabaseConnectorFirestoreConnector/ListCustomerOrders.kt
package com.github.primegraph.dsldatabaseconnectorfirestoreconnector.DslDatabaseConnectorFirestoreConnector.connector

import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.jsonElementOfAny
import com.github.primegraph.core.runtime.ktJson

import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.firestore.FirebaseFirestore
import com.google.firebase.firestore.Query
import kotlinx.coroutines.tasks.await
import kotlinx.serialization.Contextual
import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.booleanOrNull
import kotlinx.serialization.json.decodeFromJsonElement
import kotlinx.serialization.json.doubleOrNull
import kotlinx.serialization.json.jsonArray
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.jsonPrimitive
import kotlinx.serialization.json.longOrNull

object ListCustomerOrders {
    /**
     * 
     *
     * @param customerId
     * @param pageSize
     * @param cursor
     */
    @Serializable

    data class Input (

        @Contextual @SerialName(value = "customerId")
        val customerId: java.util.UUID,

        @SerialName(value = "pageSize")
        val pageSize: kotlin.Long,

        @SerialName(value = "cursor")
        val cursor: kotlin.String? = null

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): Input =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of Input: every required field at the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroInput(): Input = Input(customerId = java.util.UUID(0L, 0L), pageSize = 0L)

    /**
     * Asserts the JSON wire form of Output against its declared schema. Raises a VALIDATION_FAILED
     * DslError carrying the offending path on the first mismatch.
     */
    internal fun validateOutput(value: JsonElement, path: String = "#") {
        Validators.check1(value, path)
    }

    /**
     * Reports whether the JSON wire form of Output satisfies its declared schema. Asserts exactly
     * what [validateOutput] asserts, by calling it.
     */
    internal fun instanceOfOutput(value: JsonElement): Boolean =
        try {
            validateOutput(value)
            true
        } catch (e: DslThrow) {
            false
        }

    internal object Validators {
        fun check1(value: JsonElement, path: String) {
            if (value !is JsonObject) {
                fail(path, "object", kindOf(value))
            }
        }

        private fun kindOf(value: JsonElement): String = when {
            value is JsonNull -> "null"
            value is JsonObject -> "object"
            value is JsonArray -> "array"
            value is JsonPrimitive && value.isString -> "string"
            else -> "primitive"
        }

        private fun fail(path: String, expected: String, actual: String): Nothing =
            throw DslThrow(
                DslError(
                    code = "VALIDATION_FAILED",
                    payload = mapOf("path" to path, "expected" to expected, "actual" to actual),
                ),
            )

        /**
         * The enum failure, its expectation composed from the allowed member set so
         * the emitted check carries the members as a list rather than one string.
         */
        private fun failEnum(
            path: String,
            allowed: kotlin.collections.Set<String>,
            actual: String,
        ): Nothing =
            fail(path, "enum: " + allowed.joinToString("|"), actual)
    }

    private fun readRow(x0: Map<String, Any?>): Map<String, Any?> =
        firestoreReadData(object {
            fun x1(x2: Any?): Any? {
                val x3 = (x2 as? Map<*, *>)?.toMutableMap() ?: return x2
                val x4 = x3["status"]
                if (x4 != null) {
                    x3["status"] = firestoreReadReference(x4)
                }
                val x5 = (x3["events"] as? List<*>)?.toMutableList()
                if (x5 != null) {
                    for (x6 in x5.indices) {
                        val x7 = x5[x6]
                        if (x7 != null) {
                            x5[x6] = firestoreReadReference(x7)
                        }
                    }
                    x3["events"] = x5
                }
                val x8 = x3["secretNote"]
                if (x8 != null) {
                    x3["secretNote"] = firestoreReadReference(x8)
                }
                val x9 = x3["placedBy"]
                if (x9 != null) {
                    x3["placedBy"] = firestoreReadReference(x9)
                }
                val x10 = x3["expiresAt"]
                if (x10 != null) {
                    x3["expiresAt"] = firestoreReadInstant(x10)
                }
                val x11 = x3["createdAt"]
                if (x11 != null) {
                    x3["createdAt"] = firestoreReadInstant(x11)
                }
                return x3
            }
        }.x1(x0)).orEmpty()

    fun firestoreReadData(value: Any?): Map<String, Any?>? =
        (value as? Map<*, *>)?.entries?.associate { (k, v) -> k.toString() to v }

    private fun wireDateTime(value: Any): Any =
        if (value is java.time.OffsetDateTime) value.withOffsetSameInstant(java.time.ZoneOffset.UTC).format(java.time.format.DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'")) else value

    fun firestoreReadInstant(value: Any): Any =
        if (value is com.google.firebase.Timestamp) {
            java.time.Instant.ofEpochSecond(value.seconds, value.nanoseconds.toLong())
                .atOffset(java.time.ZoneOffset.UTC)
        } else {
            value
        }

    fun firestoreReadReference(value: Any): Any =
        if (value is com.google.firebase.firestore.DocumentReference) value.path else value

    private fun cursorValues(text: String): List<Any> =
        ktJson.parseToJsonElement(text).jsonArray.map { x1 ->
            val x2 = x1.jsonPrimitive
            if (x2.isString) {
                x2.content
            } else {
                x2.booleanOrNull ?: x2.longOrNull ?: x2.doubleOrNull ?: x2.content
            }
        }

    private fun cursorText(values: List<Any?>): String =
        JsonArray(values.map { x1 -> jsonElementOfAny(x1) }).toString()

    private fun cursorInstant(value: Any?): String? {
        val x1 = (value as? com.google.firebase.Timestamp) ?: return null
        val x2 = x1.toDate().toInstant().atOffset(java.time.ZoneOffset.UTC)

        return x2.withOffsetSameInstant(
            java.time.ZoneOffset.UTC,
        ).format(java.time.format.DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'"))
    }

    private fun cursorTimestamp(value: Any?): com.google.firebase.Timestamp {
        val x1 = java.time.OffsetDateTime.parse(value.toString())

        return com.google.firebase.Timestamp(java.util.Date.from(x1.toInstant()))
    }

    private fun outputOf(value: Any?): Map<String, Any?> =
        outputOfJson(jsonElementOfAny(object {
            fun x1(x2: Any?): Any? {
                val x3 = (x2 as? Map<*, *>)?.toMutableMap() ?: return x2
                val x4 = (x3["items"] as? List<*>)?.toMutableList()
                if (x4 != null) {
                    for (x5 in x4.indices) {
                        val x6 = (x4[x5] as? Map<*, *>)?.toMutableMap()
                        if (x6 != null) {
                            val x7 = x6["createdAt"]
                            if (x7 != null) {
                                x6["createdAt"] = wireDateTime(x7)
                            }
                            x4[x5] = x6
                        }
                    }
                    x3["items"] = x4
                }
                return x3
            }
        }.x1(value)))

    private fun plainOf(value: JsonElement): Any? = when (value) {
        is JsonObject -> value.mapValues { (_, x1) -> plainOf(x1) }
        is JsonArray -> value.map { x1 -> plainOf(x1) }
        is JsonNull -> null
        is JsonPrimitive ->
            if (value.isString) {
                value.content
            } else {
                value.longOrNull ?: value.doubleOrNull ?: value.booleanOrNull
            }
    }

    private fun rowOf(value: JsonElement): Map<String, Any?> =
        value.jsonObject.mapValues { (_, x1) -> plainOf(x1) }

    private fun outputOfJson(value: JsonElement): Map<String, Any?> {
        validateOutput(value)
        return rowOf(value)
    }

    suspend operator fun invoke(
        db: FirebaseFirestore,
        auth: FirebaseAuth,
        input: Input,
    ): Map<String, Any?> {
        var x1q: Query = db.collection("ordersV1x0x0XGDBEIyG")
            .whereEqualTo("customerId", input.customerId.toString())
            .whereEqualTo("status", "new")
            .orderBy("createdAt", Query.Direction.DESCENDING)
            .limit(input.pageSize)

        if (input.cursor != null) {
            val x5 = cursorValues(input.cursor)

            x1q = x1q.startAfter(cursorTimestamp(x5[0]), x5[1])
        }

        val x1 = x1q.get().await()

        val x4 = x1.documents.lastOrNull()

        return outputOf(mapOf(
            "items" to x1.documents.map { x9 ->
                val x3 = readRow(x9.data.orEmpty())

                mapOf(
                    "id" to x3["id"],
                    "status" to x3["status"],
                    "total" to x3["total"],
                    "createdAt" to x3["createdAt"],
                )
            },
            "nextCursor" to if (x4 == null) null else cursorText(listOf(
                cursorInstant(x4.get("createdAt")), x4.get("id"),
            )),
        ))
    }
}
```
Imports: import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import com.google.firebase.auth.FirebaseAuth; import com.google.firebase.firestore.FirebaseFirestore; import com.google.firebase.firestore.Query; import kotlinx.coroutines.tasks.await; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.jsonArray; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.jsonPrimitive; import kotlinx.serialization.json.longOrNull
Runtime helpers: DslError, DslThrow, integralJson, jsonElementOfAny, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorFirestoreConnector/ListCustomerOrders.swift
import FirebaseAuth
import FirebaseFirestore
import Foundation
import PrimeGraphCore
import Runtime

public enum ListCustomerOrders {
    public struct Input: Codable, Hashable, Sendable {

        public var customerId: UUID
        public var pageSize: Int64
        public var cursor: String?

        public init(customerId: UUID, pageSize: Int64, cursor: String? = nil) {
            self.customerId = customerId
            self.pageSize = pageSize
            self.cursor = cursor
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case customerId
            case pageSize
            case cursor
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(customerId.uuidString.lowercased(), forKey: .customerId)
            try container.encode(pageSize, forKey: .pageSize)
            try container.encodeIfPresent(cursor, forKey: .cursor)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            customerId: UUID(uuid: (0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0)),
            pageSize: 0
        )
    }

    public typealias Output = [String: AnyCodable]

    private enum Validators {
        static func check1(_ value: Any?, _ path: String) throws {
            guard (value as? [String: Any]) != nil else {
                throw Runtime.validationError(
                    path: path,
                    expected: "object",
                    actual: Runtime.jsonTypeName(value)
                )
            }
        }
    }

    private static func readRow(_ x0: [String: Any]) -> [String: Any] {
        return firestoreReadData({ (x0: Any) -> Any in
            func x1(_ x2: Any) -> Any {
                guard var x3 = x2 as? [String: Any] else {
                    return x2
                }
                if let x4 = x3["status"], !(x4 is NSNull) {
                    x3["status"] = firestoreReadReference(x4)
                }
                if var x5 = x3["events"] as? [Any] {
                    for x6 in x5.indices {
                        let x7 = x5[x6]
                        if !(x7 is NSNull) {
                            x5[x6] = firestoreReadReference(x7)
                        }
                    }
                    x3["events"] = x5
                }
                if let x8 = x3["secretNote"], !(x8 is NSNull) {
                    x3["secretNote"] = firestoreReadReference(x8)
                }
                if let x9 = x3["placedBy"], !(x9 is NSNull) {
                    x3["placedBy"] = firestoreReadReference(x9)
                }
                if let x10 = x3["expiresAt"], !(x10 is NSNull) {
                    x3["expiresAt"] = firestoreReadInstant(x10)
                }
                if let x11 = x3["createdAt"], !(x11 is NSNull) {
                    x3["createdAt"] = firestoreReadInstant(x11)
                }
                return x3
            }
            return x1(x0)
        }(x0))
    }

    private static func wireDateTime(_ value: Any) -> Any {
        if let x1 = value as? Date {
            return Runtime.formatTime(x1, "ISO")
        }

        return value
    }

    private static func cursorValues(_ text: String) -> [Any] {
        let x1 = try? JSONSerialization.jsonObject(with: Data(text.utf8))

        return (x1 as? [Any]) ?? []
    }

    private static func cursorText(_ values: [Any]) -> String? {
        guard let x1 = try? JSONSerialization.data(withJSONObject: values) else {
            return nil
        }

        return String(data: x1, encoding: .utf8)
    }

    private static func cursorInstant(_ value: Any?) -> Any {
        guard let x1 = value as? Timestamp else {
            return NSNull()
        }

        return Runtime.formatTime(x1.dateValue(), "ISO")
    }

    private static func cursorTimestamp(_ value: Any) -> Timestamp {
        return Timestamp(
            date: (Date(
                timeIntervalSince1970: Double(
                    (try? Runtime.parseTime(String(describing: value), "ISO")) ?? 0
                ) / 1000.0
            ))
        )
    }

    private static func outputOf(_ value: Any?) throws -> Output {
        let x0 = { (x0: Any) -> Any in
            func x1(_ x2: Any) -> Any {
                guard var x3 = x2 as? [String: Any] else {
                    return x2
                }
                if var x4 = x3["items"] as? [Any] {
                    for x5 in x4.indices {
                        if var x6 = x4[x5] as? [String: Any] {
                            if let x7 = x6["createdAt"], !(x7 is NSNull) {
                                x6["createdAt"] = Self.wireDateTime(x7)
                            }
                            x4[x5] = x6
                        }
                    }
                    x3["items"] = x4
                }
                return x3
            }
            return x1(x0)
        }(value ?? NSNull())

        try Validators.check1(x0, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: x0,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(
        db: Firestore,
        auth: Auth,
        input: Input
    ) async throws -> Output {
        var x1q: Query = db.collection("ordersV1x0x0XGDBEIyG")
            .whereField("customerId", isEqualTo: input.customerId.uuidString.lowercased())
            .whereField("status", isEqualTo: "new")
            .order(by: "createdAt", descending: true)
            .limit(to: Int(input.pageSize))

        if let x8 = input.cursor {
            let x5 = cursorValues(x8)

            x1q = x1q.start(after: [
                cursorTimestamp(x5[0]),
                x5[1],
            ])
        }

        let x1 = try await x1q.getDocuments()

        var x6: Any = NSNull()

        if let x4 = x1.documents.last {
            x6 = cursorText([
                cursorInstant(x4.get("createdAt")),
                x4.get("id") as Any,
            ]) ?? NSNull()
        }

        return try outputOf([
            "items": x1.documents.map { x9 -> [String: Any] in
                let x3 = Self.readRow(x9.data())

                return [
                    "id": x3["id"] ?? NSNull(),
                    "status": x3["status"] ?? NSNull(),
                    "total": x3["total"] ?? NSNull(),
                    "createdAt": x3["createdAt"] ?? NSNull(),
                ]
            },
            "nextCursor": x6,
        ])
    }
}
```
Imports: import FirebaseAuth; import FirebaseFirestore; import Foundation; import PrimeGraphCore; import Runtime
Runtime helpers: formatTime, jsonDecoder, jsonTypeName, parseTime, validationError
Go:
```
--- connector/DslDatabaseConnectorFirestoreConnector/server/listcustomerorders.go
package server

import (
	"cloud.google.com/go/firestore"
	"context"
	"encoding/json"
	"fmt"
	"github.com/primegraph/dsldatabaseconnectorfirestoreconnector/runtime"
	"maps"
	"slices"
	"strings"
	"time"
)

func ListCustomerOrders(
	ctx context.Context,
	db *firestore.Client,
	input struct {
		CustomerId string  `json:"customerId" firestore:"customerId"`
		PageSize   int64   `json:"pageSize" firestore:"pageSize"`
		Cursor     *string `json:"cursor,omitempty" firestore:"cursor,omitempty"`
	},
) (
	output map[string]any,
	err error,
) {
	x1q := db.Collection("ordersV1x0x0XGDBEIyG").Query
	x1q = x1q.Where("customerId", "==", strings.ToLower(input.CustomerId))
	x1q = x1q.Where("status", "==", "new")
	x1q = x1q.OrderBy("createdAt", firestore.Desc)
	x1q = x1q.Limit(int(input.PageSize))

	if input.Cursor != nil {
		var x1c []any
		err = json.Unmarshal([]byte(*input.Cursor), &x1c)
		if err != nil {
			return
		}

		x1c[0] = runtime.ParseDateTime(fmt.Sprint(x1c[0]))

		x1q = x1q.StartAfter(x1c...)
	}

	var x1 []*firestore.DocumentSnapshot
	x1, err = x1q.Documents(ctx).GetAll()
	if err != nil {
		return
	}

	x2 := make([]any, 0, len(x1))

	for _, x9 := range x1 {
		x3 := func(x0 any) any {
			var x1 func(any) any
			x1 = func(x2 any) any {
				x3, ok := x2.(map[string]any)
				if !ok {
					return x2
				}
				x3 = maps.Clone(x3)
				if x4 := x3["status"]; x4 != nil {
					x3["status"] = runtime.FirestoreReadReference(x4)
				}
				if x5, ok := x3["events"].([]any); ok {
					x5 = slices.Clone(x5)
					for x6 := range x5 {
						if x7 := x5[x6]; x7 != nil {
							x5[x6] = runtime.FirestoreReadReference(x7)
						}
					}
					x3["events"] = x5
				}
				if x8 := x3["secretNote"]; x8 != nil {
					x3["secretNote"] = runtime.FirestoreReadReference(x8)
				}
				if x9 := x3["placedBy"]; x9 != nil {
					x3["placedBy"] = runtime.FirestoreReadReference(x9)
				}
				return x3
			}
			return x1(x0)
		}(x9.Data()).(map[string]any)

		x2 = append(x2, map[string]any{
			"id":        x3["id"],
			"status":    x3["status"],
			"total":     x3["total"],
			"createdAt": x3["createdAt"],
		})
	}

	var x4 any

	if len(x1) > 0 {
		x5 := x1[len(x1)-1].Data()

		x50, _ := x5["createdAt"].(time.Time)

		var x6 []byte
		x6, err = json.Marshal([]any{runtime.FormatDateTime(x50), x5["id"]})
		if err != nil {
			return
		}

		x4 = string(x6)
	}

	x8 := map[string]any{
		"items":      x2,
		"nextCursor": x4,
	}

	err = runtime.ValidateValue(x8, &runtime.SchemaSet{
		Root: &runtime.Schema{Type: "object"},
	})
	if err != nil {
		return
	}

	{
		r1 := x8
		var r2 []byte
		r2, err = json.Marshal(r1)
		if err != nil {
			return
		}
		err = json.Unmarshal(r2, &output)
		if err != nil {
			return
		}
	}

	return
}
--- runtime/runtime.go
func FormatDateTime(t time.Time) string {
	return t.UTC().Format("2006-01-02T15:04:05.000Z")
}
...
}

func ParseDateTime(s string) time.Time {
	if t, err := time.Parse(time.RFC3339, s); err == nil {
		return t
	}
	t, err := time.Parse(time.DateOnly, s)
	if err != nil {
		return time.Time{}
	}
	return t
```
Imports: import "cloud.google.com/go/firestore"; import "context"; import "encoding/json"; import "fmt"; import "github.com/primegraph/dsldatabaseconnectorfirestoreconnector/runtime"; import "maps"; import "slices"; import "strings"; import "time"
Runtime helpers: FirestoreReadReference, FormatDateTime, ParseDateTime, Schema, SchemaSet, ValidateValue, go
Python:
```
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/__init__.py
from .units.list_customer_orders import ListCustomerOrders
...
    'ListCustomerOrders',
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/units/list_customer_orders.py
# mypy: disable-error-code="import-untyped"

from __future__ import annotations

from datetime import datetime, timezone
import json

from typing import Annotated, Any, ClassVar, Dict, List, Optional

from pydantic import (
    BaseModel,
    BeforeValidator,
    ConfigDict,
    Field,
    SerializerFunctionWrapHandler,
    StrictInt,
    StrictStr,
    StringConstraints,
    TypeAdapter,
    model_serializer,
)

from firebase_admin import firestore
from primegraph_core import instant_text, whole_int
from primegraph_dsldatabaseconnectorfirestoreconnector import runtime
from typing_extensions import Self
import pprint

__all__ = ['ListCustomerOrders']


def _firestore_read1(x1: Any) -> Any:
    if not isinstance(x1, dict):
        return x1
    x2 = dict(x1)
    x3 = x2.get("status")
    if x3 is not None:
        x2["status"] = runtime.firestore_read_reference(x3)
    x4 = x2.get("events")
    if isinstance(x4, list):
        x4 = list(x4)
        for x5 in range(len(x4)):
            x6 = x4[x5]
            if x6 is not None:
                x4[x5] = runtime.firestore_read_reference(x6)
        x2["events"] = x4
    x7 = x2.get("secretNote")
    if x7 is not None:
        x2["secretNote"] = runtime.firestore_read_reference(x7)
    x8 = x2.get("placedBy")
    if x8 is not None:
        x2["placedBy"] = runtime.firestore_read_reference(x8)
    return x2


class Input(BaseModel):
    """
    Input
    """
    customer_id: Annotated[StrictStr, StringConstraints(to_lower=True)] = Field(
        ...,
        validation_alias="customerId",
        serialization_alias="customerId",
    )
    page_size: Annotated[StrictInt, BeforeValidator(whole_int)] = Field(
        ...,
        validation_alias="pageSize",
        serialization_alias="pageSize",
    )
    cursor: Optional[StrictStr] = None
    __properties: ClassVar[List[str]] = ["customerId", "pageSize", "cursor"]

    model_config = ConfigDict(
        populate_by_name=True,
        validate_assignment=True,
        protected_namespaces=(),
        allow_inf_nan=False,
        extra='forbid',
    )


    def to_str(self) -> str:
        """Returns the string representation of the model using alias"""
        return pprint.pformat(self.model_dump(by_alias=True))

    def to_json(self) -> str:
        """Returns the JSON representation of the model using alias"""
        return json.dumps(self.model_dump(mode="json", by_alias=True))

    @classmethod
    def from_json(cls, json_str: str) -> Optional[Self]:
        """Create an instance of Input from a JSON string"""
        def _reject_json_constant(name: str) -> Any:
            raise ValueError("JSON does not state " + name)
        return cls.from_dict(json.loads(json_str, parse_constant=_reject_json_constant))

    def to_dict(self, mode: str = "python") -> Dict[str, Any]:
        """Return the dictionary representation of the model using alias."""
        return self.model_dump(by_alias=True, mode=mode)

    @model_serializer(mode="wrap")
    def _serialize_wire(
        self,
        handler: SerializerFunctionWrapHandler,
    ) -> Dict[str, Any]:
        """The fields the model states: an absent one left out, a set null kept."""
        _dict: Dict[str, Any] = handler(self)
        if self.cursor is None and "cursor" not in self.model_fields_set:
            _dict.pop("cursor", None)
        return _dict

    @classmethod
    def from_dict(cls, obj: Optional[Dict[str, Any]]) -> Optional[Self]:
        """Create an instance of Input from a dict"""
        if obj is None:
            return None

        if not isinstance(obj, dict):
            return cls.model_validate(obj)

        _obj = cls.model_validate({
            "customerId": obj.get("customerId"),
            "pageSize": obj.get("pageSize"),
            "cursor": obj.get("cursor")
        })
        return _obj

    @classmethod
    def validate_value(cls, obj: Any) -> Self:
        """Validate a raw value against the Input schema"""
        return cls.model_validate(obj)

    @classmethod
    def is_valid(cls, obj: Any) -> bool:
        """Check whether a raw value satisfies the Input schema"""
        try:
            cls.validate_value(obj)
        except (ValueError, TypeError):
            return False
        return True


def _zero_input() -> Input:
    """The zero value of Input.

    Every required field at the zero of its own type, every optional field
    absent.
    """
    return Input(
        customer_id="00000000-0000-0000-0000-000000000000",
        page_size=0,
    )


Output = Dict[str, Any]


_OutputAdapter: TypeAdapter[Output] = TypeAdapter(Output)


def _validate_output(obj: Any) -> Output:
    """Validate a raw value against the Output schema"""
    return _OutputAdapter.validate_python(obj)


def _is_valid_output(obj: Any) -> bool:
    """Check whether a raw value satisfies the Output schema"""
    try:
        _validate_output(obj)
    except (ValueError, TypeError):
        return False
    return True


def _zero_output() -> Output:
    """The zero value of Output.

    Every required field at the zero of its own type, every optional field
    absent.
    """
    return {}


async def ListCustomerOrders(db: firestore.Client, input: Input) -> Output:
    x1q = db.collection("ordersV1x0x0XGDBEIyG")
    x1q = x1q.where("customerId", "==", input.customer_id)
    x1q = x1q.where("status", "==", "new")
    x1q = x1q.order_by("createdAt", direction="DESCENDING")
    x1q = x1q.limit(int(input.page_size))

    if input.cursor is not None:
        x1c = json.loads(input.cursor)
        x1q = x1q.start_after({
            "createdAt": datetime.fromisoformat(x1c[0]),
            "id": x1c[1],
        })

    x1 = list(x1q.stream())

    x2 = []

    for x9 in x1:
        x3 = _firestore_read1(x9.to_dict())

        x2.append({
            "id": x3["id"],
            "status": x3["status"],
            "total": x3["total"],
            "createdAt": x3["createdAt"],
        })

    x4 = x1[-1] if x1 else None

    return _validate_output(runtime.validate_schema(Dict[str, Any], {
        "items": x2,
        "nextCursor": None if x4 is None else json.dumps([
            instant_text(x4.get("createdAt")),
            x4.get("id"),
        ]),
    }))
```
Imports: from .units.list_customer_orders import ListCustomerOrders; from __future__ import annotations; from datetime import datetime, timezone; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional; from pydantic import (; from firebase_admin import firestore; from primegraph_core import instant_text, whole_int; from primegraph_dsldatabaseconnectorfirestoreconnector import runtime; from typing_extensions import Self; import pprint
Runtime helpers: firestore_read_reference, validate_schema
##### operation.firestore.select (ListMyOrders (dsl-database-connector-firestore))
DSL:
```
ListMyOrders:
  kind: select
  target: dsl-database-entity-firestore.yaml#/Orders
  input:
    kind: internal
    schema:
      type: object
      required:
        - pageSize
      properties:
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
    field: customerId
    op: eq
    value: ${auth.uid}
  order:
    - field: createdAt
      dir: desc
  limit: ${input.pageSize}
  cursor: ${input.cursor}
  select:
    - id
    - status
    - total
    - createdAt
  include: {}
```
TypeScript:
```
--- src/connector/DslDatabaseConnectorFirestoreConnector/client/ListMyOrders.ts
import {
  DocumentReference,
  Timestamp,
  collection,
  getDocs,
  limit,
  orderBy,
  query,
  startAfter,
  where,
  type Firestore,
  type QueryConstraint,
} from 'firebase/firestore';
import type { Auth } from 'firebase/auth';
import { z } from 'zod';
import { runtime } from '../../../runtime/index.ts';

/**
 * @export
 * @interface Input
 */
interface Input {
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
    'pageSize': value['pageSize'],
    ...(value['cursor'] === undefined ? {} : { 'cursor': value['cursor'] }),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({ pageSize: z.number().int(), cursor: z.string().nullable().optional() }).strict(),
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

const readRow = (
  (x0: any): any => {
    function x1(x2: any): any {
      if (x2 == null || typeof x2 !== 'object') {
        return x2;
      }
      const x3 = { ...x2 };
      const x4 = x3.status;
      if (x4 != null) {
        x3.status = firestoreReadReference(x4);
      }
      if (Array.isArray(x3.events)) {
        const x5 = [...x3.events];
        for (let x6 = 0; x6 < x5.length; x6++) {
          const x7 = x5[x6];
          if (x7 != null) {
            x5[x6] = firestoreReadReference(x7);
          }
        }
        x3.events = x5;
      }
      const x8 = x3.secretNote;
      if (x8 != null) {
        x3.secretNote = firestoreReadReference(x8);
      }
      const x9 = x3.placedBy;
      if (x9 != null) {
        x3.placedBy = firestoreReadReference(x9);
      }
      const x10 = x3.expiresAt;
      if (x10 != null) {
        x3.expiresAt = firestoreReadInstant(x10);
      }
      const x11 = x3.createdAt;
      if (x11 != null) {
        x3.createdAt = firestoreReadInstant(x11);
      }
      return x3;
    }
    return x1(x0);
  }
);

function firestoreReadInstant(value: unknown): unknown {
  return value instanceof Timestamp ? value.toDate() : value;
}

function firestoreReadReference(value: unknown): unknown {
  return value instanceof DocumentReference ? value.path : value;
}

async function unit(db: Firestore, auth: Auth, input: Input): Promise<Output> {
  const x10 = auth.currentUser;

  if (x10 === null) {
    throw new Error('no signed-in user');
  }

  const x1c: QueryConstraint[] = [
    where('customerId', '==', x10.uid.toLowerCase()),
    orderBy('createdAt', 'desc'),
    limit(Number(input.pageSize)),
  ];

  if (input.cursor !== null && input.cursor !== undefined) {
    const x5 = JSON.parse(input.cursor) as unknown[];

    x1c.push(startAfter(Timestamp.fromDate((new Date(String(x5[0])))), x5[1]));
  }

  const x1 = await getDocs(query(collection(db, 'ordersV1x0x0XGDBEIyG'), ...x1c));

  const x4 = x1.docs[x1.docs.length - 1] ?? null;

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, {
    items: x1.docs.map((x9) => {
      const x3 = readRow(x9.data());

      return {
        id: x3.id,
        status: x3.status,
        total: x3.total,
        createdAt: x3.createdAt,
      };
    }),
    nextCursor:
      x4 === null
      ? null
      : JSON.stringify([
        ((x4.get('createdAt').toDate()).toISOString()),
        x4.get('id'),
      ]),
  }, '$'));
}

export { unit as ListMyOrders };
--- src/connector/DslDatabaseConnectorFirestoreConnector/client/index.ts
export * from './ListMyOrders.ts';
```
Imports: import { DocumentReference, Timestamp, collection, getDocs, limit, orderBy, query, startAfter, where, type Firestore, type QueryConstraint } from 'firebase/firestore';; import type { Auth } from 'firebase/auth';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';
Runtime helpers: validateSchema
Kotlin:
```
--- src/main/kotlin/connector/DslDatabaseConnectorFirestoreConnector/ListMyOrders.kt
package com.github.primegraph.dsldatabaseconnectorfirestoreconnector.DslDatabaseConnectorFirestoreConnector.connector

import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.jsonElementOfAny
import com.github.primegraph.core.runtime.ktJson

import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.firestore.FirebaseFirestore
import com.google.firebase.firestore.Query
import kotlinx.coroutines.tasks.await
import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.booleanOrNull
import kotlinx.serialization.json.decodeFromJsonElement
import kotlinx.serialization.json.doubleOrNull
import kotlinx.serialization.json.jsonArray
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.jsonPrimitive
import kotlinx.serialization.json.longOrNull

object ListMyOrders {
    /**
     * 
     *
     * @param pageSize
     * @param cursor
     */
    @Serializable

    data class Input (

        @SerialName(value = "pageSize")
        val pageSize: kotlin.Long,

        @SerialName(value = "cursor")
        val cursor: kotlin.String? = null

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): Input =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of Input: every required field at the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroInput(): Input = Input(pageSize = 0L)

    /**
     * Asserts the JSON wire form of Output against its declared schema. Raises a VALIDATION_FAILED
     * DslError carrying the offending path on the first mismatch.
     */
    internal fun validateOutput(value: JsonElement, path: String = "#") {
        Validators.check1(value, path)
    }

    /**
     * Reports whether the JSON wire form of Output satisfies its declared schema. Asserts exactly
     * what [validateOutput] asserts, by calling it.
     */
    internal fun instanceOfOutput(value: JsonElement): Boolean =
        try {
            validateOutput(value)
            true
        } catch (e: DslThrow) {
            false
        }

    internal object Validators {
        fun check1(value: JsonElement, path: String) {
            if (value !is JsonObject) {
                fail(path, "object", kindOf(value))
            }
        }

        private fun kindOf(value: JsonElement): String = when {
            value is JsonNull -> "null"
            value is JsonObject -> "object"
            value is JsonArray -> "array"
            value is JsonPrimitive && value.isString -> "string"
            else -> "primitive"
        }

        private fun fail(path: String, expected: String, actual: String): Nothing =
            throw DslThrow(
                DslError(
                    code = "VALIDATION_FAILED",
                    payload = mapOf("path" to path, "expected" to expected, "actual" to actual),
                ),
            )

        /**
         * The enum failure, its expectation composed from the allowed member set so
         * the emitted check carries the members as a list rather than one string.
         */
        private fun failEnum(
            path: String,
            allowed: kotlin.collections.Set<String>,
            actual: String,
        ): Nothing =
            fail(path, "enum: " + allowed.joinToString("|"), actual)
    }

    private fun readRow(x0: Map<String, Any?>): Map<String, Any?> =
        firestoreReadData(object {
            fun x1(x2: Any?): Any? {
                val x3 = (x2 as? Map<*, *>)?.toMutableMap() ?: return x2
                val x4 = x3["status"]
                if (x4 != null) {
                    x3["status"] = firestoreReadReference(x4)
                }
                val x5 = (x3["events"] as? List<*>)?.toMutableList()
                if (x5 != null) {
                    for (x6 in x5.indices) {
                        val x7 = x5[x6]
                        if (x7 != null) {
                            x5[x6] = firestoreReadReference(x7)
                        }
                    }
                    x3["events"] = x5
                }
                val x8 = x3["secretNote"]
                if (x8 != null) {
                    x3["secretNote"] = firestoreReadReference(x8)
                }
                val x9 = x3["placedBy"]
                if (x9 != null) {
                    x3["placedBy"] = firestoreReadReference(x9)
                }
                val x10 = x3["expiresAt"]
                if (x10 != null) {
                    x3["expiresAt"] = firestoreReadInstant(x10)
                }
                val x11 = x3["createdAt"]
                if (x11 != null) {
                    x3["createdAt"] = firestoreReadInstant(x11)
                }
                return x3
            }
        }.x1(x0)).orEmpty()

    fun firestoreReadData(value: Any?): Map<String, Any?>? =
        (value as? Map<*, *>)?.entries?.associate { (k, v) -> k.toString() to v }

    private fun wireDateTime(value: Any): Any =
        if (value is java.time.OffsetDateTime) value.withOffsetSameInstant(java.time.ZoneOffset.UTC).format(java.time.format.DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'")) else value

    fun firestoreReadInstant(value: Any): Any =
        if (value is com.google.firebase.Timestamp) {
            java.time.Instant.ofEpochSecond(value.seconds, value.nanoseconds.toLong())
                .atOffset(java.time.ZoneOffset.UTC)
        } else {
            value
        }

    fun firestoreReadReference(value: Any): Any =
        if (value is com.google.firebase.firestore.DocumentReference) value.path else value

    private fun cursorValues(text: String): List<Any> =
        ktJson.parseToJsonElement(text).jsonArray.map { x1 ->
            val x2 = x1.jsonPrimitive
            if (x2.isString) {
                x2.content
            } else {
                x2.booleanOrNull ?: x2.longOrNull ?: x2.doubleOrNull ?: x2.content
            }
        }

    private fun cursorText(values: List<Any?>): String =
        JsonArray(values.map { x1 -> jsonElementOfAny(x1) }).toString()

    private fun cursorInstant(value: Any?): String? {
        val x1 = (value as? com.google.firebase.Timestamp) ?: return null
        val x2 = x1.toDate().toInstant().atOffset(java.time.ZoneOffset.UTC)

        return x2.withOffsetSameInstant(
            java.time.ZoneOffset.UTC,
        ).format(java.time.format.DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'"))
    }

    private fun cursorTimestamp(value: Any?): com.google.firebase.Timestamp {
        val x1 = java.time.OffsetDateTime.parse(value.toString())

        return com.google.firebase.Timestamp(java.util.Date.from(x1.toInstant()))
    }

    private fun outputOf(value: Any?): Map<String, Any?> =
        outputOfJson(jsonElementOfAny(object {
            fun x1(x2: Any?): Any? {
                val x3 = (x2 as? Map<*, *>)?.toMutableMap() ?: return x2
                val x4 = (x3["items"] as? List<*>)?.toMutableList()
                if (x4 != null) {
                    for (x5 in x4.indices) {
                        val x6 = (x4[x5] as? Map<*, *>)?.toMutableMap()
                        if (x6 != null) {
                            val x7 = x6["createdAt"]
                            if (x7 != null) {
                                x6["createdAt"] = wireDateTime(x7)
                            }
                            x4[x5] = x6
                        }
                    }
                    x3["items"] = x4
                }
                return x3
            }
        }.x1(value)))

    private fun plainOf(value: JsonElement): Any? = when (value) {
        is JsonObject -> value.mapValues { (_, x1) -> plainOf(x1) }
        is JsonArray -> value.map { x1 -> plainOf(x1) }
        is JsonNull -> null
        is JsonPrimitive ->
            if (value.isString) {
                value.content
            } else {
                value.longOrNull ?: value.doubleOrNull ?: value.booleanOrNull
            }
    }

    private fun rowOf(value: JsonElement): Map<String, Any?> =
        value.jsonObject.mapValues { (_, x1) -> plainOf(x1) }

    private fun outputOfJson(value: JsonElement): Map<String, Any?> {
        validateOutput(value)
        return rowOf(value)
    }

    suspend operator fun invoke(
        db: FirebaseFirestore,
        auth: FirebaseAuth,
        input: Input,
    ): Map<String, Any?> {
        val x10 = auth.currentUser

        if (x10 == null) {
            throw DslThrow(DslError("NO_SIGNED_IN_USER", "no signed-in user"))
        }

        var x1q: Query = db.collection("ordersV1x0x0XGDBEIyG")
            .whereEqualTo("customerId", x10.uid.lowercase())
            .orderBy("createdAt", Query.Direction.DESCENDING)
            .limit(input.pageSize)

        if (input.cursor != null) {
            val x5 = cursorValues(input.cursor)

            x1q = x1q.startAfter(cursorTimestamp(x5[0]), x5[1])
        }

        val x1 = x1q.get().await()

        val x4 = x1.documents.lastOrNull()

        return outputOf(mapOf(
            "items" to x1.documents.map { x9 ->
                val x3 = readRow(x9.data.orEmpty())

                mapOf(
                    "id" to x3["id"],
                    "status" to x3["status"],
                    "total" to x3["total"],
                    "createdAt" to x3["createdAt"],
                )
            },
            "nextCursor" to if (x4 == null) null else cursorText(listOf(
                cursorInstant(x4.get("createdAt")), x4.get("id"),
            )),
        ))
    }
}
```
Imports: import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import com.google.firebase.auth.FirebaseAuth; import com.google.firebase.firestore.FirebaseFirestore; import com.google.firebase.firestore.Query; import kotlinx.coroutines.tasks.await; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.jsonArray; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.jsonPrimitive; import kotlinx.serialization.json.longOrNull
Runtime helpers: DslError, DslThrow, integralJson, jsonElementOfAny, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorFirestoreConnector/ListMyOrders.swift
import FirebaseAuth
import FirebaseFirestore
import Foundation
import PrimeGraphCore
import Runtime

public enum ListMyOrders {
    public struct Input: Codable, Hashable, Sendable {

        public var pageSize: Int64
        public var cursor: String?

        public init(pageSize: Int64, cursor: String? = nil) {
            self.pageSize = pageSize
            self.cursor = cursor
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case pageSize
            case cursor
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(pageSize, forKey: .pageSize)
            try container.encodeIfPresent(cursor, forKey: .cursor)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            pageSize: 0
        )
    }

    public typealias Output = [String: AnyCodable]

    private enum Validators {
        static func check1(_ value: Any?, _ path: String) throws {
            guard (value as? [String: Any]) != nil else {
                throw Runtime.validationError(
                    path: path,
                    expected: "object",
                    actual: Runtime.jsonTypeName(value)
                )
            }
        }
    }

    private static func readRow(_ x0: [String: Any]) -> [String: Any] {
        return firestoreReadData({ (x0: Any) -> Any in
            func x1(_ x2: Any) -> Any {
                guard var x3 = x2 as? [String: Any] else {
                    return x2
                }
                if let x4 = x3["status"], !(x4 is NSNull) {
                    x3["status"] = firestoreReadReference(x4)
                }
                if var x5 = x3["events"] as? [Any] {
                    for x6 in x5.indices {
                        let x7 = x5[x6]
                        if !(x7 is NSNull) {
                            x5[x6] = firestoreReadReference(x7)
                        }
                    }
                    x3["events"] = x5
                }
                if let x8 = x3["secretNote"], !(x8 is NSNull) {
                    x3["secretNote"] = firestoreReadReference(x8)
                }
                if let x9 = x3["placedBy"], !(x9 is NSNull) {
                    x3["placedBy"] = firestoreReadReference(x9)
                }
                if let x10 = x3["expiresAt"], !(x10 is NSNull) {
                    x3["expiresAt"] = firestoreReadInstant(x10)
                }
                if let x11 = x3["createdAt"], !(x11 is NSNull) {
                    x3["createdAt"] = firestoreReadInstant(x11)
                }
                return x3
            }
            return x1(x0)
        }(x0))
    }

    private static func wireDateTime(_ value: Any) -> Any {
        if let x1 = value as? Date {
            return Runtime.formatTime(x1, "ISO")
        }

        return value
    }

    private static func cursorValues(_ text: String) -> [Any] {
        let x1 = try? JSONSerialization.jsonObject(with: Data(text.utf8))

        return (x1 as? [Any]) ?? []
    }

    private static func cursorText(_ values: [Any]) -> String? {
        guard let x1 = try? JSONSerialization.data(withJSONObject: values) else {
            return nil
        }

        return String(data: x1, encoding: .utf8)
    }

    private static func cursorInstant(_ value: Any?) -> Any {
        guard let x1 = value as? Timestamp else {
            return NSNull()
        }

        return Runtime.formatTime(x1.dateValue(), "ISO")
    }

    private static func cursorTimestamp(_ value: Any) -> Timestamp {
        return Timestamp(
            date: (Date(
                timeIntervalSince1970: Double(
                    (try? Runtime.parseTime(String(describing: value), "ISO")) ?? 0
                ) / 1000.0
            ))
        )
    }

    private static func outputOf(_ value: Any?) throws -> Output {
        let x0 = { (x0: Any) -> Any in
            func x1(_ x2: Any) -> Any {
                guard var x3 = x2 as? [String: Any] else {
                    return x2
                }
                if var x4 = x3["items"] as? [Any] {
                    for x5 in x4.indices {
                        if var x6 = x4[x5] as? [String: Any] {
                            if let x7 = x6["createdAt"], !(x7 is NSNull) {
                                x6["createdAt"] = Self.wireDateTime(x7)
                            }
                            x4[x5] = x6
                        }
                    }
                    x3["items"] = x4
                }
                return x3
            }
            return x1(x0)
        }(value ?? NSNull())

        try Validators.check1(x0, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: x0,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(
        db: Firestore,
        auth: Auth,
        input: Input
    ) async throws -> Output {
        guard let x10 = auth.currentUser else {
            throw DslError(code: "NO_SIGNED_IN_USER", payload: "no signed-in user")
        }

        var x1q: Query = db.collection("ordersV1x0x0XGDBEIyG")
            .whereField("customerId", isEqualTo: x10.uid.lowercased())
            .order(by: "createdAt", descending: true)
            .limit(to: Int(input.pageSize))

        if let x8 = input.cursor {
            let x5 = cursorValues(x8)

            x1q = x1q.start(after: [
                cursorTimestamp(x5[0]),
                x5[1],
            ])
        }

        let x1 = try await x1q.getDocuments()

        var x6: Any = NSNull()

        if let x4 = x1.documents.last {
            x6 = cursorText([
                cursorInstant(x4.get("createdAt")),
                x4.get("id") as Any,
            ]) ?? NSNull()
        }

        return try outputOf([
            "items": x1.documents.map { x9 -> [String: Any] in
                let x3 = Self.readRow(x9.data())

                return [
                    "id": x3["id"] ?? NSNull(),
                    "status": x3["status"] ?? NSNull(),
                    "total": x3["total"] ?? NSNull(),
                    "createdAt": x3["createdAt"] ?? NSNull(),
                ]
            },
            "nextCursor": x6,
        ])
    }
}
```
Imports: import FirebaseAuth; import FirebaseFirestore; import Foundation; import PrimeGraphCore; import Runtime
Runtime helpers: formatTime, jsonDecoder, jsonTypeName, parseTime, validationError
Not emitted in Go: The operation reads the caller identity (auth), so it exists in the client flavour of a connector package only; a server package acts for no signed-in user and leaves it out.
Not emitted in Python: The operation reads the caller identity (auth), so it exists in the client flavour of a connector package only; a server package acts for no signed-in user and leaves it out.
##### operation.firestore.select (ListLinesBySku (dsl-database-connector-firestore))
DSL:
```
ListLinesBySku:
  kind: select
  target: dsl-database-entity-firestore.yaml#/OrderLines
  input:
    kind: internal
    schema:
      type: object
      required:
        - sku
        - pageSize
      properties:
        sku:
          type: string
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
    field: sku
    op: eq
    value: ${input.sku}
  order:
    - field: quantity
      dir: desc
  limit: ${input.pageSize}
  cursor: ${input.cursor}
  select: []
  include: {}
```
TypeScript:
```
--- src/connector/DslDatabaseConnectorFirestoreConnector/client/ListLinesBySku.ts
import {
  DocumentReference,
  collectionGroup,
  getDocs,
  limit,
  orderBy,
  query,
  startAfter,
  where,
  type Firestore,
  type QueryConstraint,
} from 'firebase/firestore';
import type { Auth } from 'firebase/auth';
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
  sku: string;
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
    'sku': json['sku'],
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
    'sku': value['sku'],
    'pageSize': value['pageSize'],
    ...(value['cursor'] === undefined ? {} : { 'cursor': value['cursor'] }),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    sku: z.string(),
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
    sku: "",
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

const readRow = (
  (x0: any): any => {
    function x1(x2: any): any {
      if (x2 == null || typeof x2 !== 'object') {
        return x2;
      }
      const x3 = { ...x2 };
      const x4 = x3.sku;
      if (x4 != null) {
        x3.sku = firestoreReadReference(x4);
      }
      return x3;
    }
    return x1(x0);
  }
);

function firestoreReadReference(value: unknown): unknown {
  return value instanceof DocumentReference ? value.path : value;
}

async function unit(db: Firestore, auth: Auth, input: Input): Promise<Output> {
  const x1c: QueryConstraint[] = [
    where('sku', '==', input.sku),
    orderBy('quantity', 'desc'),
    limit(Number(input.pageSize)),
  ];

  if (input.cursor !== null && input.cursor !== undefined) {
    const x5 = JSON.parse(input.cursor) as unknown[];

    x1c.push(startAfter(x5[0], x5[1]));
  }

  const x1 = await getDocs(query(collectionGroup(db, 'orderLinesV1x0x0XGDBEIyG'), ...x1c));

  const x4 = x1.docs[x1.docs.length - 1] ?? null;

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, {
    items: x1.docs.map((x9) => readRow(x9.data())),
    nextCursor:
      x4 === null
      ? null
      : JSON.stringify([
        x4.get('quantity'),
        x4.get('id'),
      ]),
  }, '$'));
}

export { unit as ListLinesBySku };
--- src/connector/DslDatabaseConnectorFirestoreConnector/client/index.ts
export * from './ListLinesBySku.ts';
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/ListLinesBySku.ts
import { DocumentReference, Filter, type Firestore } from 'firebase-admin/firestore';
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
  sku: string;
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
    'sku': json['sku'],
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
    'sku': value['sku'],
    'pageSize': value['pageSize'],
    ...(value['cursor'] === undefined ? {} : { 'cursor': value['cursor'] }),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    sku: z.string(),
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
    sku: "",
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

const readRow = (
  (x0: any): any => {
    function x1(x2: any): any {
      if (x2 == null || typeof x2 !== 'object') {
        return x2;
      }
      const x3 = { ...x2 };
      const x4 = x3.sku;
      if (x4 != null) {
        x3.sku = firestoreReadReference(x4);
      }
      return x3;
    }
    return x1(x0);
  }
);

function firestoreReadReference(value: unknown): unknown {
  return value instanceof DocumentReference ? value.path : value;
}

async function unit(db: Firestore, input: Input): Promise<Output> {
  let x1c = db.collectionGroup('orderLinesV1x0x0XGDBEIyG')
    .where(Filter.where('sku', '==', input.sku))
    .orderBy('quantity', 'desc')
    .limit(Number(input.pageSize))
    ;

  if (input.cursor !== null && input.cursor !== undefined) {
    const x5 = JSON.parse(input.cursor) as unknown[];

    x1c = x1c.startAfter(x5[0], x5[1]);
  }

  const x1 = await x1c.get();

  const x4 = x1.docs[x1.docs.length - 1] ?? null;

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, {
    items: x1.docs.map((x9) => readRow(x9.data())),
    nextCursor:
      x4 === null
      ? null
      : JSON.stringify([
        x4.get('quantity'),
        x4.get('id'),
      ]),
  }, '$'));
}

export { unit as ListLinesBySku };
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/index.ts
export * from './ListLinesBySku.ts';
```
Imports: import { DocumentReference, collectionGroup, getDocs, limit, orderBy, query, startAfter, where, type Firestore, type QueryConstraint } from 'firebase/firestore';; import type { Auth } from 'firebase/auth';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import { DocumentReference, Filter, type Firestore } from 'firebase-admin/firestore';
Runtime helpers: validateSchema
Kotlin:
```
--- src/main/kotlin/connector/DslDatabaseConnectorFirestoreConnector/ListLinesBySku.kt
package com.github.primegraph.dsldatabaseconnectorfirestoreconnector.DslDatabaseConnectorFirestoreConnector.connector

import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.jsonElementOfAny
import com.github.primegraph.core.runtime.ktJson

import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.firestore.FirebaseFirestore
import com.google.firebase.firestore.Query
import kotlinx.coroutines.tasks.await
import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.booleanOrNull
import kotlinx.serialization.json.decodeFromJsonElement
import kotlinx.serialization.json.doubleOrNull
import kotlinx.serialization.json.jsonArray
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.jsonPrimitive
import kotlinx.serialization.json.longOrNull

object ListLinesBySku {
    /**
     * 
     *
     * @param sku
     * @param pageSize
     * @param cursor
     */
    @Serializable

    data class Input (

        @SerialName(value = "sku")
        val sku: kotlin.String,

        @SerialName(value = "pageSize")
        val pageSize: kotlin.Long,

        @SerialName(value = "cursor")
        val cursor: kotlin.String? = null

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): Input =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of Input: every required field at the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroInput(): Input = Input(sku = "", pageSize = 0L)

    /**
     * Asserts the JSON wire form of Output against its declared schema. Raises a VALIDATION_FAILED
     * DslError carrying the offending path on the first mismatch.
     */
    internal fun validateOutput(value: JsonElement, path: String = "#") {
        Validators.check1(value, path)
    }

    /**
     * Reports whether the JSON wire form of Output satisfies its declared schema. Asserts exactly
     * what [validateOutput] asserts, by calling it.
     */
    internal fun instanceOfOutput(value: JsonElement): Boolean =
        try {
            validateOutput(value)
            true
        } catch (e: DslThrow) {
            false
        }

    internal object Validators {
        fun check1(value: JsonElement, path: String) {
            if (value !is JsonObject) {
                fail(path, "object", kindOf(value))
            }
        }

        private fun kindOf(value: JsonElement): String = when {
            value is JsonNull -> "null"
            value is JsonObject -> "object"
            value is JsonArray -> "array"
            value is JsonPrimitive && value.isString -> "string"
            else -> "primitive"
        }

        private fun fail(path: String, expected: String, actual: String): Nothing =
            throw DslThrow(
                DslError(
                    code = "VALIDATION_FAILED",
                    payload = mapOf("path" to path, "expected" to expected, "actual" to actual),
                ),
            )

        /**
         * The enum failure, its expectation composed from the allowed member set so
         * the emitted check carries the members as a list rather than one string.
         */
        private fun failEnum(
            path: String,
            allowed: kotlin.collections.Set<String>,
            actual: String,
        ): Nothing =
            fail(path, "enum: " + allowed.joinToString("|"), actual)
    }

    private fun readRow(x0: Map<String, Any?>): Map<String, Any?> =
        firestoreReadData(object {
            fun x1(x2: Any?): Any? {
                val x3 = (x2 as? Map<*, *>)?.toMutableMap() ?: return x2
                val x4 = x3["sku"]
                if (x4 != null) {
                    x3["sku"] = firestoreReadReference(x4)
                }
                return x3
            }
        }.x1(x0)).orEmpty()

    fun firestoreReadData(value: Any?): Map<String, Any?>? =
        (value as? Map<*, *>)?.entries?.associate { (k, v) -> k.toString() to v }

    fun firestoreReadReference(value: Any): Any =
        if (value is com.google.firebase.firestore.DocumentReference) value.path else value

    private fun cursorValues(text: String): List<Any> =
        ktJson.parseToJsonElement(text).jsonArray.map { x1 ->
            val x2 = x1.jsonPrimitive
            if (x2.isString) {
                x2.content
            } else {
                x2.booleanOrNull ?: x2.longOrNull ?: x2.doubleOrNull ?: x2.content
            }
        }

    private fun cursorText(values: List<Any?>): String =
        JsonArray(values.map { x1 -> jsonElementOfAny(x1) }).toString()

    private fun outputOf(value: Any?): Map<String, Any?> =
        outputOfJson(jsonElementOfAny(value))

    private fun plainOf(value: JsonElement): Any? = when (value) {
        is JsonObject -> value.mapValues { (_, x1) -> plainOf(x1) }
        is JsonArray -> value.map { x1 -> plainOf(x1) }
        is JsonNull -> null
        is JsonPrimitive ->
            if (value.isString) {
                value.content
            } else {
                value.longOrNull ?: value.doubleOrNull ?: value.booleanOrNull
            }
    }

    private fun rowOf(value: JsonElement): Map<String, Any?> =
        value.jsonObject.mapValues { (_, x1) -> plainOf(x1) }

    private fun outputOfJson(value: JsonElement): Map<String, Any?> {
        validateOutput(value)
        return rowOf(value)
    }

    suspend operator fun invoke(
        db: FirebaseFirestore,
        auth: FirebaseAuth,
        input: Input,
    ): Map<String, Any?> {
        var x1q: Query = db.collectionGroup("orderLinesV1x0x0XGDBEIyG")
            .whereEqualTo("sku", input.sku)
            .orderBy("quantity", Query.Direction.DESCENDING)
            .limit(input.pageSize)

        if (input.cursor != null) {
            val x5 = cursorValues(input.cursor)

            x1q = x1q.startAfter(x5[0], x5[1])
        }

        val x1 = x1q.get().await()

        val x4 = x1.documents.lastOrNull()

        return outputOf(mapOf(
            "items" to x1.documents.map { x9 -> readRow(x9.data.orEmpty()) },
            "nextCursor" to if (x4 == null) null else cursorText(listOf(
                x4.get("quantity"), x4.get("id"),
            )),
        ))
    }
}
```
Imports: import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import com.google.firebase.auth.FirebaseAuth; import com.google.firebase.firestore.FirebaseFirestore; import com.google.firebase.firestore.Query; import kotlinx.coroutines.tasks.await; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.jsonArray; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.jsonPrimitive; import kotlinx.serialization.json.longOrNull
Runtime helpers: DslError, DslThrow, integralJson, jsonElementOfAny, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorFirestoreConnector/ListLinesBySku.swift
import FirebaseAuth
import FirebaseFirestore
import Foundation
import PrimeGraphCore
import Runtime

public enum ListLinesBySku {
    public struct Input: Codable, Hashable, Sendable {

        public var sku: String
        public var pageSize: Int64
        public var cursor: String?

        public init(sku: String, pageSize: Int64, cursor: String? = nil) {
            self.sku = sku
            self.pageSize = pageSize
            self.cursor = cursor
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case sku
            case pageSize
            case cursor
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(sku, forKey: .sku)
            try container.encode(pageSize, forKey: .pageSize)
            try container.encodeIfPresent(cursor, forKey: .cursor)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            sku: "",
            pageSize: 0
        )
    }

    public typealias Output = [String: AnyCodable]

    private enum Validators {
        static func check1(_ value: Any?, _ path: String) throws {
            guard (value as? [String: Any]) != nil else {
                throw Runtime.validationError(
                    path: path,
                    expected: "object",
                    actual: Runtime.jsonTypeName(value)
                )
            }
        }
    }

    private static func readRow(_ x0: [String: Any]) -> [String: Any] {
        return firestoreReadData({ (x0: Any) -> Any in
            func x1(_ x2: Any) -> Any {
                guard var x3 = x2 as? [String: Any] else {
                    return x2
                }
                if let x4 = x3["sku"], !(x4 is NSNull) {
                    x3["sku"] = firestoreReadReference(x4)
                }
                return x3
            }
            return x1(x0)
        }(x0))
    }

    private static func cursorValues(_ text: String) -> [Any] {
        let x1 = try? JSONSerialization.jsonObject(with: Data(text.utf8))

        return (x1 as? [Any]) ?? []
    }

    private static func cursorText(_ values: [Any]) -> String? {
        guard let x1 = try? JSONSerialization.data(withJSONObject: values) else {
            return nil
        }

        return String(data: x1, encoding: .utf8)
    }

    private static func outputOf(_ value: Any?) throws -> Output {
        let x0 = value ?? NSNull()

        try Validators.check1(x0, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: x0,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(
        db: Firestore,
        auth: Auth,
        input: Input
    ) async throws -> Output {
        var x1q: Query = db.collectionGroup("orderLinesV1x0x0XGDBEIyG")
            .whereField("sku", isEqualTo: input.sku)
            .order(by: "quantity", descending: true)
            .limit(to: Int(input.pageSize))

        if let x8 = input.cursor {
            let x5 = cursorValues(x8)

            x1q = x1q.start(after: [
                x5[0],
                x5[1],
            ])
        }

        let x1 = try await x1q.getDocuments()

        var x6: Any = NSNull()

        if let x4 = x1.documents.last {
            x6 = cursorText([
                x4.get("quantity") as Any,
                x4.get("id") as Any,
            ]) ?? NSNull()
        }

        return try outputOf([
            "items": x1.documents.map { x9 in Self.readRow(x9.data()) },
            "nextCursor": x6,
        ])
    }
}
```
Imports: import FirebaseAuth; import FirebaseFirestore; import Foundation; import PrimeGraphCore; import Runtime
Runtime helpers: jsonDecoder, jsonTypeName, validationError
Go:
```
--- connector/DslDatabaseConnectorFirestoreConnector/server/listlinesbysku.go
package server

import (
	"cloud.google.com/go/firestore"
	"context"
	"encoding/json"
	"github.com/primegraph/dsldatabaseconnectorfirestoreconnector/runtime"
	"maps"
)

func ListLinesBySku(
	ctx context.Context,
	db *firestore.Client,
	input struct {
		Sku      string  `json:"sku" firestore:"sku"`
		PageSize int64   `json:"pageSize" firestore:"pageSize"`
		Cursor   *string `json:"cursor,omitempty" firestore:"cursor,omitempty"`
	},
) (
	output map[string]any,
	err error,
) {
	x1q := db.CollectionGroup("orderLinesV1x0x0XGDBEIyG").Query
	x1q = x1q.Where("sku", "==", input.Sku)
	x1q = x1q.OrderBy("quantity", firestore.Desc)
	x1q = x1q.Limit(int(input.PageSize))

	if input.Cursor != nil {
		var x1c []any
		err = json.Unmarshal([]byte(*input.Cursor), &x1c)
		if err != nil {
			return
		}

		x1q = x1q.StartAfter(x1c...)
	}

	var x1 []*firestore.DocumentSnapshot
	x1, err = x1q.Documents(ctx).GetAll()
	if err != nil {
		return
	}

	x2 := make([]any, 0, len(x1))

	for _, x9 := range x1 {
		x2 = append(x2, func(x0 any) any {
			var x1 func(any) any
			x1 = func(x2 any) any {
				x3, ok := x2.(map[string]any)
				if !ok {
					return x2
				}
				x3 = maps.Clone(x3)
				if x4 := x3["sku"]; x4 != nil {
					x3["sku"] = runtime.FirestoreReadReference(x4)
				}
				return x3
			}
			return x1(x0)
		}(x9.Data()).(map[string]any))
	}

	var x4 any

	if len(x1) > 0 {
		x5 := x1[len(x1)-1].Data()

		var x6 []byte
		x6, err = json.Marshal([]any{x5["quantity"], x5["id"]})
		if err != nil {
			return
		}

		x4 = string(x6)
	}

	x8 := map[string]any{
		"items":      x2,
		"nextCursor": x4,
	}

	err = runtime.ValidateValue(x8, &runtime.SchemaSet{
		Root: &runtime.Schema{Type: "object"},
	})
	if err != nil {
		return
	}

	{
		r1 := x8
		var r2 []byte
		r2, err = json.Marshal(r1)
		if err != nil {
			return
		}
		err = json.Unmarshal(r2, &output)
		if err != nil {
			return
		}
	}

	return
}
```
Imports: import "cloud.google.com/go/firestore"; import "context"; import "encoding/json"; import "github.com/primegraph/dsldatabaseconnectorfirestoreconnector/runtime"; import "maps"
Runtime helpers: FirestoreReadReference, Schema, SchemaSet, ValidateValue
Python:
```
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/__init__.py
from .units.list_lines_by_sku import ListLinesBySku
...
    'ListLinesBySku',
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/units/list_lines_by_sku.py
# mypy: disable-error-code="import-untyped"

from __future__ import annotations

import json

from typing import Annotated, Any, ClassVar, Dict, List, Optional

from pydantic import (
    BaseModel,
    BeforeValidator,
    ConfigDict,
    Field,
    SerializerFunctionWrapHandler,
    StrictInt,
    StrictStr,
    TypeAdapter,
    model_serializer,
)

from firebase_admin import firestore
from primegraph_core import whole_int
from primegraph_dsldatabaseconnectorfirestoreconnector import runtime
from typing_extensions import Self
import pprint

__all__ = ['ListLinesBySku']


def _firestore_read1(x1: Any) -> Any:
    if not isinstance(x1, dict):
        return x1
    x2 = dict(x1)
    x3 = x2.get("sku")
    if x3 is not None:
        x2["sku"] = runtime.firestore_read_reference(x3)
    return x2


class Input(BaseModel):
    """
    Input
    """
    sku: StrictStr
    page_size: Annotated[StrictInt, BeforeValidator(whole_int)] = Field(
        ...,
        validation_alias="pageSize",
        serialization_alias="pageSize",
    )
    cursor: Optional[StrictStr] = None
    __properties: ClassVar[List[str]] = ["sku", "pageSize", "cursor"]

    model_config = ConfigDict(
        populate_by_name=True,
        validate_assignment=True,
        protected_namespaces=(),
        allow_inf_nan=False,
        extra='forbid',
    )


    def to_str(self) -> str:
        """Returns the string representation of the model using alias"""
        return pprint.pformat(self.model_dump(by_alias=True))

    def to_json(self) -> str:
        """Returns the JSON representation of the model using alias"""
        return json.dumps(self.model_dump(mode="json", by_alias=True))

    @classmethod
    def from_json(cls, json_str: str) -> Optional[Self]:
        """Create an instance of Input from a JSON string"""
        def _reject_json_constant(name: str) -> Any:
            raise ValueError("JSON does not state " + name)
        return cls.from_dict(json.loads(json_str, parse_constant=_reject_json_constant))

    def to_dict(self, mode: str = "python") -> Dict[str, Any]:
        """Return the dictionary representation of the model using alias."""
        return self.model_dump(by_alias=True, mode=mode)

    @model_serializer(mode="wrap")
    def _serialize_wire(
        self,
        handler: SerializerFunctionWrapHandler,
    ) -> Dict[str, Any]:
        """The fields the model states: an absent one left out, a set null kept."""
        _dict: Dict[str, Any] = handler(self)
        if self.cursor is None and "cursor" not in self.model_fields_set:
            _dict.pop("cursor", None)
        return _dict

    @classmethod
    def from_dict(cls, obj: Optional[Dict[str, Any]]) -> Optional[Self]:
        """Create an instance of Input from a dict"""
        if obj is None:
            return None

        if not isinstance(obj, dict):
            return cls.model_validate(obj)

        _obj = cls.model_validate({
            "sku": obj.get("sku"),
            "pageSize": obj.get("pageSize"),
            "cursor": obj.get("cursor")
        })
        return _obj

    @classmethod
    def validate_value(cls, obj: Any) -> Self:
        """Validate a raw value against the Input schema"""
        return cls.model_validate(obj)

    @classmethod
    def is_valid(cls, obj: Any) -> bool:
        """Check whether a raw value satisfies the Input schema"""
        try:
            cls.validate_value(obj)
        except (ValueError, TypeError):
            return False
        return True


def _zero_input() -> Input:
    """The zero value of Input.

    Every required field at the zero of its own type, every optional field
    absent.
    """
    return Input(
        sku="",
        page_size=0,
    )


Output = Dict[str, Any]


_OutputAdapter: TypeAdapter[Output] = TypeAdapter(Output)


def _validate_output(obj: Any) -> Output:
    """Validate a raw value against the Output schema"""
    return _OutputAdapter.validate_python(obj)


def _is_valid_output(obj: Any) -> bool:
    """Check whether a raw value satisfies the Output schema"""
    try:
        _validate_output(obj)
    except (ValueError, TypeError):
        return False
    return True


def _zero_output() -> Output:
    """The zero value of Output.

    Every required field at the zero of its own type, every optional field
    absent.
    """
    return {}


async def ListLinesBySku(db: firestore.Client, input: Input) -> Output:
    x1q = db.collection_group("orderLinesV1x0x0XGDBEIyG")
    x1q = x1q.where("sku", "==", input.sku)
    x1q = x1q.order_by("quantity", direction="DESCENDING")
    x1q = x1q.limit(int(input.page_size))

    if input.cursor is not None:
        x1c = json.loads(input.cursor)
        x1q = x1q.start_after({
            "quantity": x1c[0],
            "id": x1c[1],
        })

    x1 = list(x1q.stream())

    x2 = [_firestore_read1(x9.to_dict()) for x9 in x1]

    x4 = x1[-1] if x1 else None

    return _validate_output(runtime.validate_schema(Dict[str, Any], {
        "items": x2,
        "nextCursor": None if x4 is None else json.dumps([
            x4.get("quantity"),
            x4.get("id"),
        ]),
    }))
```
Imports: from .units.list_lines_by_sku import ListLinesBySku; from __future__ import annotations; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional; from pydantic import (; from firebase_admin import firestore; from primegraph_core import whole_int; from primegraph_dsldatabaseconnectorfirestoreconnector import runtime; from typing_extensions import Self; import pprint
Runtime helpers: firestore_read_reference, validate_schema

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
##### operation.firestore.insert (CreateOrder (dsl-database-connector-firestore))
DSL:
```
CreateOrder:
  kind: insert
  target: dsl-database-entity-firestore.yaml#/Orders
  input:
    kind: internal
    schema:
      type: object
      required:
        - customerId
        - total
        - lines
      properties:
        customerId:
          type: string
          format: uuid
        total:
          type: number
        lines:
          type: array
          items:
            type: object
  output:
    kind: internal
    schema:
      type: object
  access: null
  values: '${{ "customerId": input.customerId, "total": input.total }}'
  children:
    OrderLines: ${input.lines}
```
TypeScript:
```
--- src/connector/DslDatabaseConnectorFirestoreConnector/client/CreateOrder.ts
import {
  collection,
  doc,
  writeBatch,
  type Firestore,
} from 'firebase/firestore';
import type { Auth } from 'firebase/auth';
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
  customerId: string;
  /**
   * @type {number}
   * @memberof Input
   */
  total: number;
  /**
   * @type {Array<{ [key: string]: any }>}
   * @memberof Input
   */
  lines: Array<{ [key: string]: any }>;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'customerId': ((json['customerId']).toLowerCase()),
    'total': json['total'],
    'lines': json['lines'],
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
    'customerId': ((value['customerId']).toLowerCase()),
    'total': value['total'],
    'lines': value['lines'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    customerId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    total: z.number(),
    lines: z.array(z.record(z.string(), z.unknown())),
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
    customerId: "00000000-0000-0000-0000-000000000000",
    total: 0,
    lines: [],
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

async function unit(db: Firestore, auth: Auth, input: Input): Promise<Output> {
  const x1 = {
    id: crypto.randomUUID(),
    customerId: input.customerId.toLowerCase(),
    status: 'new',
    total: input.total,
    version: 0,
    events: [],
    createdAt: new Date(new Date().toISOString()),
  };

  const x0 = doc(collection(db, 'ordersV1x0x0XGDBEIyG'), String(x1.id));

  const x2 = writeBatch(db);

  x2.set(x0, (
    (x0: any): any => {
      function x1(x2: any): any {
        if (x2 == null || typeof x2 !== 'object') {
          return x2;
        }
        const x3 = { ...x2 };
        if (x3.version === undefined) {
          delete x3.version;
        }
        if (x3.events === undefined) {
          delete x3.events;
        }
        if (x3.secretNote === undefined) {
          delete x3.secretNote;
        }
        if (x3.placedBy === undefined) {
          delete x3.placedBy;
        }
        if (x3.expiresAt === undefined) {
          delete x3.expiresAt;
        }
        return x3;
      }
      return x1(x0);
    }
  )(x1));

  for (const x30 of input.lines) {
    x2.set(doc(collection(x0, 'orderLinesV1x0x0XGDBEIyG'), String(x30.id)), {
      ...x30,
      orderId: x1.id,
    });
  }

  await x2.commit();

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1, '$'));
}

export { unit as CreateOrder };
--- src/connector/DslDatabaseConnectorFirestoreConnector/client/index.ts
export * from './CreateOrder.ts';
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/CreateOrder.ts
import type { Firestore } from 'firebase-admin/firestore';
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
  customerId: string;
  /**
   * @type {number}
   * @memberof Input
   */
  total: number;
  /**
   * @type {Array<{ [key: string]: any }>}
   * @memberof Input
   */
  lines: Array<{ [key: string]: any }>;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'customerId': ((json['customerId']).toLowerCase()),
    'total': json['total'],
    'lines': json['lines'],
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
    'customerId': ((value['customerId']).toLowerCase()),
    'total': value['total'],
    'lines': value['lines'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    customerId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    total: z.number(),
    lines: z.array(z.record(z.string(), z.unknown())),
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
    customerId: "00000000-0000-0000-0000-000000000000",
    total: 0,
    lines: [],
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

async function unit(db: Firestore, input: Input): Promise<Output> {
  const x1 = {
    id: crypto.randomUUID(),
    customerId: input.customerId.toLowerCase(),
    status: 'new',
    total: input.total,
    version: 0,
    events: [],
    createdAt: new Date(new Date().toISOString()),
  };

  const x0 = db.collection('ordersV1x0x0XGDBEIyG').doc(String(x1.id));

  const x2 = db.batch();

  x2.set(x0, (
    (x0: any): any => {
      function x1(x2: any): any {
        if (x2 == null || typeof x2 !== 'object') {
          return x2;
        }
        const x3 = { ...x2 };
        if (x3.version === undefined) {
          delete x3.version;
        }
        if (x3.events === undefined) {
          delete x3.events;
        }
        if (x3.secretNote === undefined) {
          delete x3.secretNote;
        }
        if (x3.placedBy === undefined) {
          delete x3.placedBy;
        }
        if (x3.expiresAt === undefined) {
          delete x3.expiresAt;
        }
        return x3;
      }
      return x1(x0);
    }
  )(x1));

  for (const x30 of input.lines) {
    x2.set(x0.collection('orderLinesV1x0x0XGDBEIyG').doc(String(x30.id)), {
      ...x30,
      orderId: x1.id,
    });
  }

  await x2.commit();

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1, '$'));
}

export { unit as CreateOrder };
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/index.ts
export * from './CreateOrder.ts';
```
Imports: import { collection, doc, writeBatch, type Firestore } from 'firebase/firestore';; import type { Auth } from 'firebase/auth';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import type { Firestore } from 'firebase-admin/firestore';
Runtime helpers: validateSchema
Kotlin:
```
--- src/main/kotlin/connector/DslDatabaseConnectorFirestoreConnector/CreateOrder.kt
package com.github.primegraph.dsldatabaseconnectorfirestoreconnector.DslDatabaseConnectorFirestoreConnector.connector

import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.jsonElementOfAny
import com.github.primegraph.core.runtime.ktJson

import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.firestore.FirebaseFirestore
import com.google.firebase.firestore.GeoPoint
import java.time.OffsetDateTime
import java.time.ZoneOffset
import java.util.UUID
import kotlinx.coroutines.tasks.await
import kotlinx.serialization.Contextual
import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.booleanOrNull
import kotlinx.serialization.json.decodeFromJsonElement
import kotlinx.serialization.json.doubleOrNull
import kotlinx.serialization.json.encodeToJsonElement
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.longOrNull

object CreateOrder {
    /**
     * 
     *
     * @param customerId
     * @param total
     * @param lines
     */
    @Serializable

    data class Input (

        @Contextual @SerialName(value = "customerId")
        val customerId: java.util.UUID,

        @SerialName(value = "total")
        val total: kotlin.Double,

        @SerialName(value = "lines")
        val lines: kotlin.collections.List<
            kotlin.collections.Map<kotlin.String, @Contextual kotlin.Any?>,
        >

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): Input =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of Input: every required field at the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroInput(): Input = Input(
        customerId = java.util.UUID(0L, 0L),
        total = 0.0,
        lines = emptyList(),
    )

    /**
     * Asserts the JSON wire form of Output against its declared schema. Raises a VALIDATION_FAILED
     * DslError carrying the offending path on the first mismatch.
     */
    internal fun validateOutput(value: JsonElement, path: String = "#") {
        Validators.check1(value, path)
    }

    /**
     * Reports whether the JSON wire form of Output satisfies its declared schema. Asserts exactly
     * what [validateOutput] asserts, by calling it.
     */
    internal fun instanceOfOutput(value: JsonElement): Boolean =
        try {
            validateOutput(value)
            true
        } catch (e: DslThrow) {
            false
        }

    internal object Validators {
        fun check1(value: JsonElement, path: String) {
            if (value !is JsonObject) {
                fail(path, "object", kindOf(value))
            }
        }

        private fun kindOf(value: JsonElement): String = when {
            value is JsonNull -> "null"
            value is JsonObject -> "object"
            value is JsonArray -> "array"
            value is JsonPrimitive && value.isString -> "string"
            else -> "primitive"
        }

        private fun fail(path: String, expected: String, actual: String): Nothing =
            throw DslThrow(
                DslError(
                    code = "VALIDATION_FAILED",
                    payload = mapOf("path" to path, "expected" to expected, "actual" to actual),
                ),
            )

        /**
         * The enum failure, its expectation composed from the allowed member set so
         * the emitted check carries the members as a list rather than one string.
         */
        private fun failEnum(
            path: String,
            allowed: kotlin.collections.Set<String>,
            actual: String,
        ): Nothing =
            fail(path, "enum: " + allowed.joinToString("|"), actual)
    }

    private fun storedRow(x0: Map<String, Any?>): Map<String, Any?> =
        firestoreWriteData(object {
            fun x1(x2: Any?): Any? {
                val x3 = (x2 as? Map<*, *>)?.toMutableMap() ?: return x2
                val x4 = x3["id"]
                if (x4 != null) {
                    x3["id"] = firestoreWriteUuid(x4)
                }
                val x5 = x3["customerId"]
                if (x5 != null) {
                    x3["customerId"] = firestoreWriteUuid(x5)
                }
                if (x3["version"] == null) {
                    x3.remove("version")
                }
                if (x3["events"] == null) {
                    x3.remove("events")
                }
                val x6 = x3["expiresAt"]
                if (x6 != null) {
                    x3["expiresAt"] = firestoreWriteInstant(x6)
                }
                val x7 = x3["createdAt"]
                if (x7 != null) {
                    x3["createdAt"] = firestoreWriteInstant(x7)
                }
                return x3
            }
        }.x1(writtenRow(object {
            fun x1(x2: Any?): Any? {
                val x3 = (x2 as? Map<*, *>)?.toMutableMap() ?: return x2
                val x4 = x3["expiresAt"]
                if (x4 != null) {
                    x3["expiresAt"] = instantOfMoment(x4)
                }
                val x5 = x3["createdAt"]
                if (x5 != null) {
                    x3["createdAt"] = instantOfMoment(x5)
                }
                return x3
            }
        }.x1(x0))))

    private fun storedChildRow0(x0: Map<String, Any?>): Map<String, Any?> =
        firestoreWriteData(object {
            fun x1(x2: Any?): Any? {
                val x3 = (x2 as? Map<*, *>)?.toMutableMap() ?: return x2
                val x4 = x3["id"]
                if (x4 != null) {
                    x3["id"] = firestoreWriteUuid(x4)
                }
                val x5 = x3["orderId"]
                if (x5 != null) {
                    x3["orderId"] = firestoreWriteUuid(x5)
                }
                return x3
            }
        }.x1(writtenRow(x0)))

    private fun writtenRow(value: Any?): Map<String, Any?> =
        (value as? Map<*, *>)?.entries?.associate { (x1, x2) -> x1.toString() to x2 } ?: emptyMap()

    private fun readRow(x0: Map<String, Any?>): Map<String, Any?> =
        firestoreReadData(object {
            fun x1(x2: Any?): Any? {
                val x3 = (x2 as? Map<*, *>)?.toMutableMap() ?: return x2
                val x4 = x3["status"]
                if (x4 != null) {
                    x3["status"] = firestoreReadReference(x4)
                }
                val x5 = (x3["events"] as? List<*>)?.toMutableList()
                if (x5 != null) {
                    for (x6 in x5.indices) {
                        val x7 = x5[x6]
                        if (x7 != null) {
                            x5[x6] = firestoreReadReference(x7)
                        }
                    }
                    x3["events"] = x5
                }
                val x8 = x3["secretNote"]
                if (x8 != null) {
                    x3["secretNote"] = firestoreReadReference(x8)
                }
                val x9 = x3["placedBy"]
                if (x9 != null) {
                    x3["placedBy"] = firestoreReadReference(x9)
                }
                val x10 = x3["expiresAt"]
                if (x10 != null) {
                    x3["expiresAt"] = firestoreReadInstant(x10)
                }
                val x11 = x3["createdAt"]
                if (x11 != null) {
                    x3["createdAt"] = firestoreReadInstant(x11)
                }
                return x3
            }
        }.x1(x0)).orEmpty()

    fun firestoreReadData(value: Any?): Map<String, Any?>? =
        (value as? Map<*, *>)?.entries?.associate { (k, v) -> k.toString() to v }

    private fun instantOfMoment(value: Any): Any =
        if (value is String) java.time.OffsetDateTime.parse(value) else value

    fun firestoreWriteData(value: Any?): kotlin.collections.Map<kotlin.String, Any?> =
        (value as? kotlin.collections.Map<*, *>)
            ?.entries
            ?.associate { (k, v) -> k.toString() to v }
            ?: kotlin.collections.emptyMap()

    fun firestoreGeoPoint(value: Any?): GeoPoint {
        val fields = jsonElementOfAny(value) as? JsonObject
        fun coordinate(key: kotlin.String): kotlin.Double =
            (fields?.get(key) as? JsonPrimitive)?.takeIf { !it.isString }?.doubleOrNull
                ?: throw DslThrow(DslError("VALIDATION_FAILED", "geoPoint latitude and longitude"))
        return GeoPoint(coordinate("latitude"), coordinate("longitude"))
    }


    private fun wireDateTime(value: Any): Any =
        if (value is java.time.OffsetDateTime) value.withOffsetSameInstant(java.time.ZoneOffset.UTC).format(java.time.format.DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'")) else value

    fun firestoreReadInstant(value: Any): Any =
        if (value is com.google.firebase.Timestamp) {
            java.time.Instant.ofEpochSecond(value.seconds, value.nanoseconds.toLong())
                .atOffset(java.time.ZoneOffset.UTC)
        } else {
            value
        }

    fun firestoreReadReference(value: Any): Any =
        if (value is com.google.firebase.firestore.DocumentReference) value.path else value

    fun firestoreWriteInstant(value: Any?): Any? =
        if (value is java.time.OffsetDateTime) {
            value.toInstant().truncatedTo(java.time.temporal.ChronoUnit.MILLIS)
                .let { com.google.firebase.Timestamp(it.epochSecond, it.nano) }
        } else {
            value
        }

    fun firestoreWriteUuid(value: Any?): Any? =
        if (value is java.util.UUID) value.toString() else value

    private fun outputOf(value: Any?): Map<String, Any?> =
        outputOfJson(jsonElementOfAny(object {
            fun x1(x2: Any?): Any? {
                val x3 = (x2 as? Map<*, *>)?.toMutableMap() ?: return x2
                val x4 = x3["expiresAt"]
                if (x4 != null) {
                    x3["expiresAt"] = wireDateTime(x4)
                }
                val x5 = x3["createdAt"]
                if (x5 != null) {
                    x3["createdAt"] = wireDateTime(x5)
                }
                return x3
            }
        }.x1(value)))

    private fun plainOf(value: JsonElement): Any? = when (value) {
        is JsonObject -> value.mapValues { (_, x1) -> plainOf(x1) }
        is JsonArray -> value.map { x1 -> plainOf(x1) }
        is JsonNull -> null
        is JsonPrimitive ->
            if (value.isString) {
                value.content
            } else {
                value.longOrNull ?: value.doubleOrNull ?: value.booleanOrNull
            }
    }

    private fun rowOf(value: JsonElement): Map<String, Any?> =
        value.jsonObject.mapValues { (_, x1) -> plainOf(x1) }

    private fun outputOfJson(value: JsonElement): Map<String, Any?> {
        validateOutput(value)
        return rowOf(value)
    }

    suspend operator fun invoke(
        db: FirebaseFirestore,
        auth: FirebaseAuth,
        input: Input,
    ): Map<String, Any?> {
        val x1: Map<String, Any?> = storedRow(mapOf(
            "id" to UUID.randomUUID().toString(),
            "customerId" to input.customerId,
            "status" to "new",
            "total" to input.total,
            "version" to 0L,
            "events" to emptyList<Any?>(),
            "createdAt" to
                OffsetDateTime.now(ZoneOffset.UTC)
                    .withOffsetSameInstant(java.time.ZoneOffset.UTC)
                    .format(
                        java.time.format.DateTimeFormatter.ofPattern(
                            "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'",
                        ),
                    ),
        ))

        val x0 = db.collection("ordersV1x0x0XGDBEIyG").document(x1["id"].toString())

        val x2 = db.batch()

        x2.set(x0, x1)

        for (x30 in input.lines) {
            x2.set(
                x0.collection("orderLinesV1x0x0XGDBEIyG").document(x30["id"].toString()),
                storedChildRow0(x30 + mapOf(
                    "orderId" to x1["id"],
                )),
            )
        }

        x2.commit().await()

        return outputOf(readRow(x1))
    }
}
```
Imports: import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import com.google.firebase.auth.FirebaseAuth; import com.google.firebase.firestore.FirebaseFirestore; import com.google.firebase.firestore.GeoPoint; import java.time.OffsetDateTime; import java.time.ZoneOffset; import java.util.UUID; import kotlinx.coroutines.tasks.await; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.encodeToJsonElement; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.longOrNull
Runtime helpers: DslError, DslThrow, integralJson, jsonElementOfAny, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorFirestoreConnector/CreateOrder.swift
import FirebaseAuth
import FirebaseFirestore
import Foundation
import PrimeGraphCore
import Runtime

public enum CreateOrder {
    public struct Input: Codable, Hashable, Sendable {

        public var customerId: UUID
        public var total: Double
        public var lines: [[String: AnyCodable]]

        public init(customerId: UUID, total: Double, lines: [[String: AnyCodable]]) {
            self.customerId = customerId
            self.total = total
            self.lines = lines
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case customerId
            case total
            case lines
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(customerId.uuidString.lowercased(), forKey: .customerId)
            try container.encode(total, forKey: .total)
            try container.encode(lines, forKey: .lines)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            customerId: UUID(uuid: (0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0)),
            total: 0.0,
            lines: []
        )
    }

    public typealias Output = [String: AnyCodable]

    private enum Validators {
        static func check1(_ value: Any?, _ path: String) throws {
            guard (value as? [String: Any]) != nil else {
                throw Runtime.validationError(
                    path: path,
                    expected: "object",
                    actual: Runtime.jsonTypeName(value)
                )
            }
        }
    }

    private static func keyOf(_ value: Any?) -> String {
        if let x1 = value as? UUID {
            return x1.uuidString.lowercased()
        }

        if let x2 = value as? Date {
            return ISO8601DateFormatter().string(from: x2)
        }

        return String(describing: value ?? "")
    }

    private static func storedRow(_ x0: [String: Any]) -> [String: Any] {
        return firestoreWriteData({ (x0: Any) -> Any in
            func x1(_ x2: Any) -> Any {
                guard var x3 = x2 as? [String: Any] else {
                    return x2
                }
                if let x4 = x3["id"], !(x4 is NSNull) {
                    x3["id"] = firestoreWriteUuid(x4)
                }
                if let x5 = x3["customerId"], !(x5 is NSNull) {
                    x3["customerId"] = firestoreWriteUuid(x5)
                }
                if x3["version"] is NSNull {
                    x3.removeValue(forKey: "version")
                }
                if x3["events"] is NSNull {
                    x3.removeValue(forKey: "events")
                }
                return x3
            }
            return x1(x0)
        }(firestoreData(({ (x0: Any) -> Any in
            func x1(_ x2: Any) -> Any {
                guard var x3 = x2 as? [String: Any] else {
                    return x2
                }
                if let x4 = x3["expiresAt"], !(x4 is NSNull) {
                    x3["expiresAt"] = Self.instantOfMoment(x4)
                }
                if let x5 = x3["createdAt"], !(x5 is NSNull) {
                    x3["createdAt"] = Self.instantOfMoment(x5)
                }
                return x3
            }
            return x1(x0)
        }(x0)) as? [String: Any] ?? x0)))
    }

    private static func storedChildRow0(_ x0: [String: Any]) -> [String: Any] {
        return firestoreWriteData({ (x0: Any) -> Any in
            func x1(_ x2: Any) -> Any {
                guard var x3 = x2 as? [String: Any] else {
                    return x2
                }
                if let x4 = x3["id"], !(x4 is NSNull) {
                    x3["id"] = firestoreWriteUuid(x4)
                }
                if let x5 = x3["orderId"], !(x5 is NSNull) {
                    x3["orderId"] = firestoreWriteUuid(x5)
                }
                return x3
            }
            return x1(x0)
        }(firestoreData(x0)))
    }

    private static func readRow(_ x0: [String: Any]) -> [String: Any] {
        return firestoreReadData({ (x0: Any) -> Any in
            func x1(_ x2: Any) -> Any {
                guard var x3 = x2 as? [String: Any] else {
                    return x2
                }
                if let x4 = x3["status"], !(x4 is NSNull) {
                    x3["status"] = firestoreReadReference(x4)
                }
                if var x5 = x3["events"] as? [Any] {
                    for x6 in x5.indices {
                        let x7 = x5[x6]
                        if !(x7 is NSNull) {
                            x5[x6] = firestoreReadReference(x7)
                        }
                    }
                    x3["events"] = x5
                }
                if let x8 = x3["secretNote"], !(x8 is NSNull) {
                    x3["secretNote"] = firestoreReadReference(x8)
                }
                if let x9 = x3["placedBy"], !(x9 is NSNull) {
                    x3["placedBy"] = firestoreReadReference(x9)
                }
                if let x10 = x3["expiresAt"], !(x10 is NSNull) {
                    x3["expiresAt"] = firestoreReadInstant(x10)
                }
                if let x11 = x3["createdAt"], !(x11 is NSNull) {
                    x3["createdAt"] = firestoreReadInstant(x11)
                }
                return x3
            }
            return x1(x0)
        }(x0))
    }

    private static func instantOfMoment(_ value: Any) -> Any {
        if let x1 = value as? String {
            return (Date(
                timeIntervalSince1970: Double((try? Runtime.parseTime(x1, "ISO")) ?? 0) / 1000.0
            ))
        }

        return value
    }

    private static func wireDateTime(_ value: Any) -> Any {
        if let x1 = value as? Date {
            return Runtime.formatTime(x1, "ISO")
        }

        return value
    }

    private static func outputOf(_ value: Any?) throws -> Output {
        let x0 = { (x0: Any) -> Any in
            func x1(_ x2: Any) -> Any {
                guard var x3 = x2 as? [String: Any] else {
                    return x2
                }
                if let x4 = x3["expiresAt"], !(x4 is NSNull) {
                    x3["expiresAt"] = Self.wireDateTime(x4)
                }
                if let x5 = x3["createdAt"], !(x5 is NSNull) {
                    x3["createdAt"] = Self.wireDateTime(x5)
                }
                return x3
            }
            return x1(x0)
        }(value ?? NSNull())

        try Validators.check1(x0, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: x0,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(
        db: Firestore,
        auth: Auth,
        input: Input
    ) async throws -> Output {
        let x1: [String: Any] = storedRow(
            ([
                "id": UUID().uuidString.lowercased(),
                "customerId": input.customerId,
                "status": "new",
                "total": input.total,
                "version": 0,
                "events": [],
                "createdAt": Runtime.formatTime(Date(), "ISO"),
            ] as [String: Any?]).compactMapValues { $0 }
        )

        let x0 = db.collection("ordersV1x0x0XGDBEIyG").document(keyOf(x1["id"]))

        let x2 = db.batch()

        x2.setData(x1, forDocument: x0)

        for x30 in input.lines {
            var x8: [String: Any] = x30
            x8["orderId"] = x1["id"] ?? NSNull()
            x2.setData(
                storedChildRow0(x8),
                forDocument: x0.collection("orderLinesV1x0x0XGDBEIyG").document(keyOf(x30["id"]))
            )
        }

        try await x2.commit()

        return try outputOf(Self.readRow(x1))
    }
}
```
Imports: import FirebaseAuth; import FirebaseFirestore; import Foundation; import PrimeGraphCore; import Runtime
Runtime helpers: formatTime, jsonDecoder, jsonTypeName, parseTime, validationError
Go:
```
--- connector/DslDatabaseConnectorFirestoreConnector/server/createorder.go
package server

import (
	"cloud.google.com/go/firestore"
	"context"
	"encoding/json"
	"fmt"
	"github.com/primegraph/dsldatabaseconnectorfirestoreconnector/runtime"
	"maps"
	"strings"
)

func CreateOrder(
	ctx context.Context,
	db *firestore.Client,
	input struct {
		CustomerId string           `json:"customerId" firestore:"customerId"`
		Total      float64          `json:"total" firestore:"total"`
		Lines      []map[string]any `json:"lines" firestore:"lines"`
	},
) (
	output map[string]any,
	err error,
) {
	x1 := map[string]any{
		"id":         runtime.TextUuid(),
		"customerId": strings.ToLower(input.CustomerId),
		"status":     "new",
		"total":      input.Total,
		"version":    0,
		"events":     []any{},
		"createdAt":  runtime.TimeNow(),
	}

	x0 := db.Collection("ordersV1x0x0XGDBEIyG").Doc(fmt.Sprint(x1["id"]))

	err = db.RunTransaction(ctx, func(ctx context.Context, x2 *firestore.Transaction) error {
		x3 := x2.Set(x0, func(x0 any) any {
			var x1 func(any) any
			x1 = func(x2 any) any {
				var x3 map[string]any
				switch x3v := x2.(type) {
				case map[string]any:
					x3 = maps.Clone(x3v)
				default:
					return x2
				}
				if x3["version"] == nil {
					delete(x3, "version")
				}
				if x3["events"] == nil {
					delete(x3, "events")
				}
				return x3
			}
			return x1(x0)
		}(x1))

		if x3 != nil {
			return x3
		}

		for _, x30 := range input.Lines {
			x30r := maps.Clone(x30)
			x30r["orderId"] = x1["id"]

			x30re := x2.Set(x0.Collection("orderLinesV1x0x0XGDBEIyG").Doc(fmt.Sprint(x30["id"])), x30r)

			if x30re != nil {
				return x30re
			}
		}

		return nil
	})
	if err != nil {
		return
	}

	err = runtime.ValidateValue(x1, &runtime.SchemaSet{
		Root: &runtime.Schema{Type: "object"},
	})
	if err != nil {
		return
	}

	{
		r1 := x1
		var r2 []byte
		r2, err = json.Marshal(r1)
		if err != nil {
			return
		}
		err = json.Unmarshal(r2, &output)
		if err != nil {
			return
		}
	}

	return
}
--- runtime/runtime.go
	cryptorand "crypto/rand"
...
}

func TextUuid() string {
	b := make([]byte, 16)
	if _, err := cryptorand.Read(b); err != nil {
		panic("text.uuid: entropy source unavailable: " + err.Error())
	}
	b[6] = (b[6] & 0x0f) | 0x40
	b[8] = (b[8] & 0x3f) | 0x80
	return fmt.Sprintf("%x-%x-%x-%x-%x", b[0:4], b[4:6], b[6:8], b[8:10], b[10:])
```
Imports: import "cloud.google.com/go/firestore"; import "context"; import "encoding/json"; import "fmt"; import "github.com/primegraph/dsldatabaseconnectorfirestoreconnector/runtime"; import "maps"; import "strings"; import cryptorand "crypto/rand"
Runtime helpers: Schema, SchemaSet, TextUuid, TimeNow, ValidateValue, go
Python:
```
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/__init__.py
from .units.create_order import CreateOrder
...
    'CreateOrder',
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/units/create_order.py
# mypy: disable-error-code="import-untyped"

from __future__ import annotations

from datetime import datetime, timezone
import json
import uuid

from typing import Annotated, Any, ClassVar, Dict, List, Optional

from pydantic import (
    BaseModel,
    ConfigDict,
    Field,
    StrictFloat,
    StrictStr,
    StringConstraints,
    TypeAdapter,
)

from firebase_admin import firestore
from primegraph_core import instant_text
from primegraph_dsldatabaseconnectorfirestoreconnector import runtime
from typing_extensions import Self
import pprint

__all__ = ['CreateOrder']


def _firestore_write1(x1: Any) -> Any:
    if not isinstance(x1, dict):
        return x1
    x2 = dict(x1)
    if x2.get("version") is None:
        x2.pop("version", None)
    if x2.get("events") is None:
        x2.pop("events", None)
    return x2


class Input(BaseModel):
    """
    Input
    """
    customer_id: Annotated[StrictStr, StringConstraints(to_lower=True)] = Field(
        ...,
        validation_alias="customerId",
        serialization_alias="customerId",
    )
    total: StrictFloat
    lines: List[Dict[str, Any]]
    __properties: ClassVar[List[str]] = ["customerId", "total", "lines"]

    model_config = ConfigDict(
        populate_by_name=True,
        validate_assignment=True,
        protected_namespaces=(),
        allow_inf_nan=False,
        extra='forbid',
    )


    def to_str(self) -> str:
        """Returns the string representation of the model using alias"""
        return pprint.pformat(self.model_dump(by_alias=True))

    def to_json(self) -> str:
        """Returns the JSON representation of the model using alias"""
        return json.dumps(self.model_dump(mode="json", by_alias=True))

    @classmethod
    def from_json(cls, json_str: str) -> Optional[Self]:
        """Create an instance of Input from a JSON string"""
        def _reject_json_constant(name: str) -> Any:
            raise ValueError("JSON does not state " + name)
        return cls.from_dict(json.loads(json_str, parse_constant=_reject_json_constant))

    def to_dict(self, mode: str = "python") -> Dict[str, Any]:
        """Return the dictionary representation of the model using alias."""
        return self.model_dump(by_alias=True, mode=mode)

    @classmethod
    def from_dict(cls, obj: Optional[Dict[str, Any]]) -> Optional[Self]:
        """Create an instance of Input from a dict"""
        if obj is None:
            return None

        if not isinstance(obj, dict):
            return cls.model_validate(obj)

        _obj = cls.model_validate({
            "customerId": obj.get("customerId"),
            "total": obj.get("total"),
            "lines": obj.get("lines")
        })
        return _obj

    @classmethod
    def validate_value(cls, obj: Any) -> Self:
        """Validate a raw value against the Input schema"""
        return cls.model_validate(obj)

    @classmethod
    def is_valid(cls, obj: Any) -> bool:
        """Check whether a raw value satisfies the Input schema"""
        try:
            cls.validate_value(obj)
        except (ValueError, TypeError):
            return False
        return True


def _zero_input() -> Input:
    """The zero value of Input.

    Every required field at the zero of its own type, every optional field
    absent.
    """
    return Input(
        customer_id="00000000-0000-0000-0000-000000000000",
        total=0.0,
        lines=[],
    )


Output = Dict[str, Any]


_OutputAdapter: TypeAdapter[Output] = TypeAdapter(Output)


def _validate_output(obj: Any) -> Output:
    """Validate a raw value against the Output schema"""
    return _OutputAdapter.validate_python(obj)


def _is_valid_output(obj: Any) -> bool:
    """Check whether a raw value satisfies the Output schema"""
    try:
        _validate_output(obj)
    except (ValueError, TypeError):
        return False
    return True


def _zero_output() -> Output:
    """The zero value of Output.

    Every required field at the zero of its own type, every optional field
    absent.
    """
    return {}


async def CreateOrder(db: firestore.Client, input: Input) -> Output:
    x1 = {
        "id": str(uuid.uuid4()),
        "customerId": input.customer_id,
        "status": "new",
        "total": input.total,
        "version": 0,
        "events": [],
        "createdAt": instant_text(datetime.now(timezone.utc)),
    }
    x1 = _firestore_write1(x1)

    x0 = db.collection("ordersV1x0x0XGDBEIyG").document(str(x1["id"]))

    x2 = db.batch()

    x2.set(x0, x1)

    for x30 in input.lines:
        x2.set(x0.collection("orderLinesV1x0x0XGDBEIyG").document(str(x30["id"])), {
            **x30,
            "orderId": x1["id"],
        })

    x2.commit()

    return _validate_output(runtime.validate_schema(Dict[str, Any], x1))
```
Imports: from .units.create_order import CreateOrder; from __future__ import annotations; from datetime import datetime, timezone; import json; import uuid; from typing import Annotated, Any, ClassVar, Dict, List, Optional; from pydantic import (; from firebase_admin import firestore; from primegraph_core import instant_text; from primegraph_dsldatabaseconnectorfirestoreconnector import runtime; from typing_extensions import Self; import pprint
Runtime helpers: validate_schema
##### operation.firestore.insert (CreateMyOrder (dsl-database-connector-firestore))
DSL:
```
CreateMyOrder:
  kind: insert
  target: dsl-database-entity-firestore.yaml#/Orders
  input:
    kind: internal
    schema:
      type: object
      required:
        - customerId
        - total
      properties:
        customerId:
          type: string
          format: uuid
        total:
          type: number
  output:
    kind: internal
    schema:
      type: object
  access: null
  values: '${{ "customerId": input.customerId, "placedBy": auth.uid, "total": input.total }}'
  children: {}
```
TypeScript:
```
--- src/connector/DslDatabaseConnectorFirestoreConnector/client/CreateMyOrder.ts
import {
  collection,
  doc,
  setDoc,
  type Firestore,
} from 'firebase/firestore';
import type { Auth } from 'firebase/auth';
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
  customerId: string;
  /**
   * @type {number}
   * @memberof Input
   */
  total: number;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'customerId': ((json['customerId']).toLowerCase()),
    'total': json['total'],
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
    'customerId': ((value['customerId']).toLowerCase()),
    'total': value['total'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    customerId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    total: z.number(),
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
    customerId: "00000000-0000-0000-0000-000000000000",
    total: 0,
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

async function unit(db: Firestore, auth: Auth, input: Input): Promise<Output> {
  const x10 = auth.currentUser;

  if (x10 === null) {
    throw new Error('no signed-in user');
  }

  const x1 = {
    id: crypto.randomUUID(),
    customerId: input.customerId.toLowerCase(),
    status: 'new',
    total: input.total,
    version: 0,
    events: [],
    placedBy: x10.uid,
    createdAt: new Date(new Date().toISOString()),
  };

  await setDoc(doc(collection(db, 'ordersV1x0x0XGDBEIyG'), String(x1.id)), (
    (x0: any): any => {
      function x1(x2: any): any {
        if (x2 == null || typeof x2 !== 'object') {
          return x2;
        }
        const x3 = { ...x2 };
        if (x3.version === undefined) {
          delete x3.version;
        }
        if (x3.events === undefined) {
          delete x3.events;
        }
        if (x3.secretNote === undefined) {
          delete x3.secretNote;
        }
        if (x3.placedBy === undefined) {
          delete x3.placedBy;
        }
        if (x3.expiresAt === undefined) {
          delete x3.expiresAt;
        }
        return x3;
      }
      return x1(x0);
    }
  )(x1));

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1, '$'));
}

export { unit as CreateMyOrder };
--- src/connector/DslDatabaseConnectorFirestoreConnector/client/index.ts
export * from './CreateMyOrder.ts';
```
Imports: import { collection, doc, setDoc, type Firestore } from 'firebase/firestore';; import type { Auth } from 'firebase/auth';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';
Runtime helpers: validateSchema
Kotlin:
```
--- src/main/kotlin/connector/DslDatabaseConnectorFirestoreConnector/CreateMyOrder.kt
package com.github.primegraph.dsldatabaseconnectorfirestoreconnector.DslDatabaseConnectorFirestoreConnector.connector

import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.jsonElementOfAny
import com.github.primegraph.core.runtime.ktJson

import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.firestore.FirebaseFirestore
import com.google.firebase.firestore.GeoPoint
import java.time.OffsetDateTime
import java.time.ZoneOffset
import java.util.UUID
import kotlinx.coroutines.tasks.await
import kotlinx.serialization.Contextual
import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.booleanOrNull
import kotlinx.serialization.json.decodeFromJsonElement
import kotlinx.serialization.json.doubleOrNull
import kotlinx.serialization.json.encodeToJsonElement
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.longOrNull

object CreateMyOrder {
    /**
     * 
     *
     * @param customerId
     * @param total
     */
    @Serializable

    data class Input (

        @Contextual @SerialName(value = "customerId")
        val customerId: java.util.UUID,

        @SerialName(value = "total")
        val total: kotlin.Double

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): Input =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of Input: every required field at the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroInput(): Input = Input(customerId = java.util.UUID(0L, 0L), total = 0.0)

    /**
     * Asserts the JSON wire form of Output against its declared schema. Raises a VALIDATION_FAILED
     * DslError carrying the offending path on the first mismatch.
     */
    internal fun validateOutput(value: JsonElement, path: String = "#") {
        Validators.check1(value, path)
    }

    /**
     * Reports whether the JSON wire form of Output satisfies its declared schema. Asserts exactly
     * what [validateOutput] asserts, by calling it.
     */
    internal fun instanceOfOutput(value: JsonElement): Boolean =
        try {
            validateOutput(value)
            true
        } catch (e: DslThrow) {
            false
        }

    internal object Validators {
        fun check1(value: JsonElement, path: String) {
            if (value !is JsonObject) {
                fail(path, "object", kindOf(value))
            }
        }

        private fun kindOf(value: JsonElement): String = when {
            value is JsonNull -> "null"
            value is JsonObject -> "object"
            value is JsonArray -> "array"
            value is JsonPrimitive && value.isString -> "string"
            else -> "primitive"
        }

        private fun fail(path: String, expected: String, actual: String): Nothing =
            throw DslThrow(
                DslError(
                    code = "VALIDATION_FAILED",
                    payload = mapOf("path" to path, "expected" to expected, "actual" to actual),
                ),
            )

        /**
         * The enum failure, its expectation composed from the allowed member set so
         * the emitted check carries the members as a list rather than one string.
         */
        private fun failEnum(
            path: String,
            allowed: kotlin.collections.Set<String>,
            actual: String,
        ): Nothing =
            fail(path, "enum: " + allowed.joinToString("|"), actual)
    }

    private fun storedRow(x0: Map<String, Any?>): Map<String, Any?> =
        firestoreWriteData(object {
            fun x1(x2: Any?): Any? {
                val x3 = (x2 as? Map<*, *>)?.toMutableMap() ?: return x2
                val x4 = x3["id"]
                if (x4 != null) {
                    x3["id"] = firestoreWriteUuid(x4)
                }
                val x5 = x3["customerId"]
                if (x5 != null) {
                    x3["customerId"] = firestoreWriteUuid(x5)
                }
                if (x3["version"] == null) {
                    x3.remove("version")
                }
                if (x3["events"] == null) {
                    x3.remove("events")
                }
                val x6 = x3["expiresAt"]
                if (x6 != null) {
                    x3["expiresAt"] = firestoreWriteInstant(x6)
                }
                val x7 = x3["createdAt"]
                if (x7 != null) {
                    x3["createdAt"] = firestoreWriteInstant(x7)
                }
                return x3
            }
        }.x1(writtenRow(object {
            fun x1(x2: Any?): Any? {
                val x3 = (x2 as? Map<*, *>)?.toMutableMap() ?: return x2
                val x4 = x3["expiresAt"]
                if (x4 != null) {
                    x3["expiresAt"] = instantOfMoment(x4)
                }
                val x5 = x3["createdAt"]
                if (x5 != null) {
                    x3["createdAt"] = instantOfMoment(x5)
                }
                return x3
            }
        }.x1(x0))))

    private fun writtenRow(value: Any?): Map<String, Any?> =
        (value as? Map<*, *>)?.entries?.associate { (x1, x2) -> x1.toString() to x2 } ?: emptyMap()

    private fun readRow(x0: Map<String, Any?>): Map<String, Any?> =
        firestoreReadData(object {
            fun x1(x2: Any?): Any? {
                val x3 = (x2 as? Map<*, *>)?.toMutableMap() ?: return x2
                val x4 = x3["status"]
                if (x4 != null) {
                    x3["status"] = firestoreReadReference(x4)
                }
                val x5 = (x3["events"] as? List<*>)?.toMutableList()
                if (x5 != null) {
                    for (x6 in x5.indices) {
                        val x7 = x5[x6]
                        if (x7 != null) {
                            x5[x6] = firestoreReadReference(x7)
                        }
                    }
                    x3["events"] = x5
                }
                val x8 = x3["secretNote"]
                if (x8 != null) {
                    x3["secretNote"] = firestoreReadReference(x8)
                }
                val x9 = x3["placedBy"]
                if (x9 != null) {
                    x3["placedBy"] = firestoreReadReference(x9)
                }
                val x10 = x3["expiresAt"]
                if (x10 != null) {
                    x3["expiresAt"] = firestoreReadInstant(x10)
                }
                val x11 = x3["createdAt"]
                if (x11 != null) {
                    x3["createdAt"] = firestoreReadInstant(x11)
                }
                return x3
            }
        }.x1(x0)).orEmpty()

    fun firestoreReadData(value: Any?): Map<String, Any?>? =
        (value as? Map<*, *>)?.entries?.associate { (k, v) -> k.toString() to v }

    private fun instantOfMoment(value: Any): Any =
        if (value is String) java.time.OffsetDateTime.parse(value) else value

    fun firestoreWriteData(value: Any?): kotlin.collections.Map<kotlin.String, Any?> =
        (value as? kotlin.collections.Map<*, *>)
            ?.entries
            ?.associate { (k, v) -> k.toString() to v }
            ?: kotlin.collections.emptyMap()

    fun firestoreGeoPoint(value: Any?): GeoPoint {
        val fields = jsonElementOfAny(value) as? JsonObject
        fun coordinate(key: kotlin.String): kotlin.Double =
            (fields?.get(key) as? JsonPrimitive)?.takeIf { !it.isString }?.doubleOrNull
                ?: throw DslThrow(DslError("VALIDATION_FAILED", "geoPoint latitude and longitude"))
        return GeoPoint(coordinate("latitude"), coordinate("longitude"))
    }


    private fun wireDateTime(value: Any): Any =
        if (value is java.time.OffsetDateTime) value.withOffsetSameInstant(java.time.ZoneOffset.UTC).format(java.time.format.DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'")) else value

    fun firestoreReadInstant(value: Any): Any =
        if (value is com.google.firebase.Timestamp) {
            java.time.Instant.ofEpochSecond(value.seconds, value.nanoseconds.toLong())
                .atOffset(java.time.ZoneOffset.UTC)
        } else {
            value
        }

    fun firestoreReadReference(value: Any): Any =
        if (value is com.google.firebase.firestore.DocumentReference) value.path else value

    fun firestoreWriteInstant(value: Any?): Any? =
        if (value is java.time.OffsetDateTime) {
            value.toInstant().truncatedTo(java.time.temporal.ChronoUnit.MILLIS)
                .let { com.google.firebase.Timestamp(it.epochSecond, it.nano) }
        } else {
            value
        }

    fun firestoreWriteUuid(value: Any?): Any? =
        if (value is java.util.UUID) value.toString() else value

    private fun outputOf(value: Any?): Map<String, Any?> =
        outputOfJson(jsonElementOfAny(object {
            fun x1(x2: Any?): Any? {
                val x3 = (x2 as? Map<*, *>)?.toMutableMap() ?: return x2
                val x4 = x3["expiresAt"]
                if (x4 != null) {
                    x3["expiresAt"] = wireDateTime(x4)
                }
                val x5 = x3["createdAt"]
                if (x5 != null) {
                    x3["createdAt"] = wireDateTime(x5)
                }
                return x3
            }
        }.x1(value)))

    private fun plainOf(value: JsonElement): Any? = when (value) {
        is JsonObject -> value.mapValues { (_, x1) -> plainOf(x1) }
        is JsonArray -> value.map { x1 -> plainOf(x1) }
        is JsonNull -> null
        is JsonPrimitive ->
            if (value.isString) {
                value.content
            } else {
                value.longOrNull ?: value.doubleOrNull ?: value.booleanOrNull
            }
    }

    private fun rowOf(value: JsonElement): Map<String, Any?> =
        value.jsonObject.mapValues { (_, x1) -> plainOf(x1) }

    private fun outputOfJson(value: JsonElement): Map<String, Any?> {
        validateOutput(value)
        return rowOf(value)
    }

    suspend operator fun invoke(
        db: FirebaseFirestore,
        auth: FirebaseAuth,
        input: Input,
    ): Map<String, Any?> {
        val x10 = auth.currentUser

        if (x10 == null) {
            throw DslThrow(DslError("NO_SIGNED_IN_USER", "no signed-in user"))
        }

        val x1: Map<String, Any?> = storedRow(mapOf(
            "id" to UUID.randomUUID().toString(),
            "customerId" to input.customerId,
            "status" to "new",
            "total" to input.total,
            "version" to 0L,
            "events" to emptyList<Any?>(),
            "placedBy" to x10.uid,
            "createdAt" to
                OffsetDateTime.now(ZoneOffset.UTC)
                    .withOffsetSameInstant(java.time.ZoneOffset.UTC)
                    .format(
                        java.time.format.DateTimeFormatter.ofPattern(
                            "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'",
                        ),
                    ),
        ))

        db.collection("ordersV1x0x0XGDBEIyG").document(x1["id"].toString()).set(x1).await()

        return outputOf(readRow(x1))
    }
}
```
Imports: import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import com.google.firebase.auth.FirebaseAuth; import com.google.firebase.firestore.FirebaseFirestore; import com.google.firebase.firestore.GeoPoint; import java.time.OffsetDateTime; import java.time.ZoneOffset; import java.util.UUID; import kotlinx.coroutines.tasks.await; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.encodeToJsonElement; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.longOrNull
Runtime helpers: DslError, DslThrow, integralJson, jsonElementOfAny, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorFirestoreConnector/CreateMyOrder.swift
import FirebaseAuth
import FirebaseFirestore
import Foundation
import PrimeGraphCore
import Runtime

public enum CreateMyOrder {
    public struct Input: Codable, Hashable, Sendable {

        public var customerId: UUID
        public var total: Double

        public init(customerId: UUID, total: Double) {
            self.customerId = customerId
            self.total = total
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case customerId
            case total
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(customerId.uuidString.lowercased(), forKey: .customerId)
            try container.encode(total, forKey: .total)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            customerId: UUID(uuid: (0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0)),
            total: 0.0
        )
    }

    public typealias Output = [String: AnyCodable]

    private enum Validators {
        static func check1(_ value: Any?, _ path: String) throws {
            guard (value as? [String: Any]) != nil else {
                throw Runtime.validationError(
                    path: path,
                    expected: "object",
                    actual: Runtime.jsonTypeName(value)
                )
            }
        }
    }

    private static func keyOf(_ value: Any?) -> String {
        if let x1 = value as? UUID {
            return x1.uuidString.lowercased()
        }

        if let x2 = value as? Date {
            return ISO8601DateFormatter().string(from: x2)
        }

        return String(describing: value ?? "")
    }

    private static func storedRow(_ x0: [String: Any]) -> [String: Any] {
        return firestoreWriteData({ (x0: Any) -> Any in
            func x1(_ x2: Any) -> Any {
                guard var x3 = x2 as? [String: Any] else {
                    return x2
                }
                if let x4 = x3["id"], !(x4 is NSNull) {
                    x3["id"] = firestoreWriteUuid(x4)
                }
                if let x5 = x3["customerId"], !(x5 is NSNull) {
                    x3["customerId"] = firestoreWriteUuid(x5)
                }
                if x3["version"] is NSNull {
                    x3.removeValue(forKey: "version")
                }
                if x3["events"] is NSNull {
                    x3.removeValue(forKey: "events")
                }
                return x3
            }
            return x1(x0)
        }(firestoreData(({ (x0: Any) -> Any in
            func x1(_ x2: Any) -> Any {
                guard var x3 = x2 as? [String: Any] else {
                    return x2
                }
                if let x4 = x3["expiresAt"], !(x4 is NSNull) {
                    x3["expiresAt"] = Self.instantOfMoment(x4)
                }
                if let x5 = x3["createdAt"], !(x5 is NSNull) {
                    x3["createdAt"] = Self.instantOfMoment(x5)
                }
                return x3
            }
            return x1(x0)
        }(x0)) as? [String: Any] ?? x0)))
    }

    private static func readRow(_ x0: [String: Any]) -> [String: Any] {
        return firestoreReadData({ (x0: Any) -> Any in
            func x1(_ x2: Any) -> Any {
                guard var x3 = x2 as? [String: Any] else {
                    return x2
                }
                if let x4 = x3["status"], !(x4 is NSNull) {
                    x3["status"] = firestoreReadReference(x4)
                }
                if var x5 = x3["events"] as? [Any] {
                    for x6 in x5.indices {
                        let x7 = x5[x6]
                        if !(x7 is NSNull) {
                            x5[x6] = firestoreReadReference(x7)
                        }
                    }
                    x3["events"] = x5
                }
                if let x8 = x3["secretNote"], !(x8 is NSNull) {
                    x3["secretNote"] = firestoreReadReference(x8)
                }
                if let x9 = x3["placedBy"], !(x9 is NSNull) {
                    x3["placedBy"] = firestoreReadReference(x9)
                }
                if let x10 = x3["expiresAt"], !(x10 is NSNull) {
                    x3["expiresAt"] = firestoreReadInstant(x10)
                }
                if let x11 = x3["createdAt"], !(x11 is NSNull) {
                    x3["createdAt"] = firestoreReadInstant(x11)
                }
                return x3
            }
            return x1(x0)
        }(x0))
    }

    private static func instantOfMoment(_ value: Any) -> Any {
        if let x1 = value as? String {
            return (Date(
                timeIntervalSince1970: Double((try? Runtime.parseTime(x1, "ISO")) ?? 0) / 1000.0
            ))
        }

        return value
    }

    private static func wireDateTime(_ value: Any) -> Any {
        if let x1 = value as? Date {
            return Runtime.formatTime(x1, "ISO")
        }

        return value
    }

    private static func outputOf(_ value: Any?) throws -> Output {
        let x0 = { (x0: Any) -> Any in
            func x1(_ x2: Any) -> Any {
                guard var x3 = x2 as? [String: Any] else {
                    return x2
                }
                if let x4 = x3["expiresAt"], !(x4 is NSNull) {
                    x3["expiresAt"] = Self.wireDateTime(x4)
                }
                if let x5 = x3["createdAt"], !(x5 is NSNull) {
                    x3["createdAt"] = Self.wireDateTime(x5)
                }
                return x3
            }
            return x1(x0)
        }(value ?? NSNull())

        try Validators.check1(x0, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: x0,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(
        db: Firestore,
        auth: Auth,
        input: Input
    ) async throws -> Output {
        guard let x10 = auth.currentUser else {
            throw DslError(code: "NO_SIGNED_IN_USER", payload: "no signed-in user")
        }

        let x1: [String: Any] = storedRow(
            ([
                "id": UUID().uuidString.lowercased(),
                "customerId": input.customerId,
                "status": "new",
                "total": input.total,
                "version": 0,
                "events": [],
                "placedBy": x10.uid,
                "createdAt": Runtime.formatTime(Date(), "ISO"),
            ] as [String: Any?]).compactMapValues { $0 }
        )

        try await db.collection("ordersV1x0x0XGDBEIyG").document(keyOf(x1["id"])).setData(x1)

        return try outputOf(Self.readRow(x1))
    }
}
```
Imports: import FirebaseAuth; import FirebaseFirestore; import Foundation; import PrimeGraphCore; import Runtime
Runtime helpers: formatTime, jsonDecoder, jsonTypeName, parseTime, validationError
Not emitted in Go: The operation reads the caller identity (auth), so it exists in the client flavour of a connector package only; a server package acts for no signed-in user and leaves it out.
Not emitted in Python: The operation reads the caller identity (auth), so it exists in the client flavour of a connector package only; a server package acts for no signed-in user and leaves it out.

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
##### operation.firestore.upsert (UpsertCustomer (dsl-database-connector-firestore))
DSL:
```
UpsertCustomer:
  kind: upsert
  target: dsl-database-entity-firestore.yaml#/Customers
  input:
    kind: internal
    schema:
      type: object
      required:
        - id
        - email
        - displayName
      properties:
        id:
          type: string
          format: uuid
        email:
          type: string
          format: email
        displayName:
          type: string
  output:
    kind: internal
    schema:
      type: object
  access: null
  key: ${input.id}
  values: '${{ "id": input.id, "email": input.email, "displayName": input.displayName }}'
```
TypeScript:
```
--- src/connector/DslDatabaseConnectorFirestoreConnector/client/UpsertCustomer.ts
import {
  collection,
  doc,
  setDoc,
  type Firestore,
} from 'firebase/firestore';
import type { Auth } from 'firebase/auth';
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
  email: string;
  /**
   * @type {string}
   * @memberof Input
   */
  displayName: string;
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
    'email': json['email'],
    'displayName': json['displayName'],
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
    'email': value['email'],
    'displayName': value['displayName'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    email: z.string().regex(/^[^@\s]+@[^@\s.]+(?:\.[^@\s.]+)*\.[A-Za-z]{2,}$/),
    displayName: z.string(),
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
    email: "zero@example.invalid",
    displayName: "",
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

async function unit(db: Firestore, auth: Auth, input: Input): Promise<Output> {
  const x1 = {
    id: input.id.toLowerCase(),
    email: input.email,
    displayName: input.displayName,
    createdAt: new Date(new Date().toISOString()),
  };

  await setDoc(doc(collection(db, 'customersV1x0x0XGDBEIyG'), String(input.id.toLowerCase())), x1);

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1, '$'));
}

export { unit as UpsertCustomer };
--- src/connector/DslDatabaseConnectorFirestoreConnector/client/index.ts
export * from './UpsertCustomer.ts';
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/UpsertCustomer.ts
import type { Firestore } from 'firebase-admin/firestore';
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
  email: string;
  /**
   * @type {string}
   * @memberof Input
   */
  displayName: string;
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
    'email': json['email'],
    'displayName': json['displayName'],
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
    'email': value['email'],
    'displayName': value['displayName'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    email: z.string().regex(/^[^@\s]+@[^@\s.]+(?:\.[^@\s.]+)*\.[A-Za-z]{2,}$/),
    displayName: z.string(),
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
    email: "zero@example.invalid",
    displayName: "",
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

async function unit(db: Firestore, input: Input): Promise<Output> {
  const x1 = {
    id: input.id.toLowerCase(),
    email: input.email,
    displayName: input.displayName,
    createdAt: new Date(new Date().toISOString()),
  };

  await db.collection('customersV1x0x0XGDBEIyG').doc(String(input.id.toLowerCase())).set(x1);

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1, '$'));
}

export { unit as UpsertCustomer };
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/index.ts
export * from './UpsertCustomer.ts';
```
Imports: import { collection, doc, setDoc, type Firestore } from 'firebase/firestore';; import type { Auth } from 'firebase/auth';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import type { Firestore } from 'firebase-admin/firestore';
Runtime helpers: validateSchema
Kotlin:
```
--- src/main/kotlin/connector/DslDatabaseConnectorFirestoreConnector/UpsertCustomer.kt
package com.github.primegraph.dsldatabaseconnectorfirestoreconnector.DslDatabaseConnectorFirestoreConnector.connector

import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.jsonElementOfAny
import com.github.primegraph.core.runtime.ktJson

import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.firestore.FirebaseFirestore
import com.google.firebase.firestore.GeoPoint
import java.time.OffsetDateTime
import java.time.ZoneOffset
import kotlinx.coroutines.tasks.await
import kotlinx.serialization.Contextual
import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.booleanOrNull
import kotlinx.serialization.json.decodeFromJsonElement
import kotlinx.serialization.json.doubleOrNull
import kotlinx.serialization.json.encodeToJsonElement
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.longOrNull

object UpsertCustomer {
    /**
     * 
     *
     * @param id
     * @param email
     * @param displayName
     */
    @Serializable

    data class Input (

        @Contextual @SerialName(value = "id")
        val id: java.util.UUID,

        @SerialName(value = "email")
        val email: kotlin.String,

        @SerialName(value = "displayName")
        val displayName: kotlin.String

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): Input =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of Input: every required field at the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroInput(): Input = Input(
        id = java.util.UUID(0L, 0L),
        email = "zero@example.invalid",
        displayName = "",
    )

    /**
     * Asserts the JSON wire form of Output against its declared schema. Raises a VALIDATION_FAILED
     * DslError carrying the offending path on the first mismatch.
     */
    internal fun validateOutput(value: JsonElement, path: String = "#") {
        Validators.check1(value, path)
    }

    /**
     * Reports whether the JSON wire form of Output satisfies its declared schema. Asserts exactly
     * what [validateOutput] asserts, by calling it.
     */
    internal fun instanceOfOutput(value: JsonElement): Boolean =
        try {
            validateOutput(value)
            true
        } catch (e: DslThrow) {
            false
        }

    internal object Validators {
        fun check1(value: JsonElement, path: String) {
            if (value !is JsonObject) {
                fail(path, "object", kindOf(value))
            }
        }

        private fun kindOf(value: JsonElement): String = when {
            value is JsonNull -> "null"
            value is JsonObject -> "object"
            value is JsonArray -> "array"
            value is JsonPrimitive && value.isString -> "string"
            else -> "primitive"
        }

        private fun fail(path: String, expected: String, actual: String): Nothing =
            throw DslThrow(
                DslError(
                    code = "VALIDATION_FAILED",
                    payload = mapOf("path" to path, "expected" to expected, "actual" to actual),
                ),
            )

        /**
         * The enum failure, its expectation composed from the allowed member set so
         * the emitted check carries the members as a list rather than one string.
         */
        private fun failEnum(
            path: String,
            allowed: kotlin.collections.Set<String>,
            actual: String,
        ): Nothing =
            fail(path, "enum: " + allowed.joinToString("|"), actual)
    }

    private fun storedRow(x0: Map<String, Any?>): Map<String, Any?> =
        firestoreWriteData(object {
            fun x1(x2: Any?): Any? {
                val x3 = (x2 as? Map<*, *>)?.toMutableMap() ?: return x2
                val x4 = x3["id"]
                if (x4 != null) {
                    x3["id"] = firestoreWriteUuid(x4)
                }
                val x5 = x3["createdAt"]
                if (x5 != null) {
                    x3["createdAt"] = firestoreWriteInstant(x5)
                }
                return x3
            }
        }.x1(writtenRow(object {
            fun x1(x2: Any?): Any? {
                val x3 = (x2 as? Map<*, *>)?.toMutableMap() ?: return x2
                val x4 = x3["createdAt"]
                if (x4 != null) {
                    x3["createdAt"] = instantOfMoment(x4)
                }
                return x3
            }
        }.x1(x0))))

    private fun writtenRow(value: Any?): Map<String, Any?> =
        (value as? Map<*, *>)?.entries?.associate { (x1, x2) -> x1.toString() to x2 } ?: emptyMap()

    private fun readRow(x0: Map<String, Any?>): Map<String, Any?> =
        firestoreReadData(object {
            fun x1(x2: Any?): Any? {
                val x3 = (x2 as? Map<*, *>)?.toMutableMap() ?: return x2
                val x4 = x3["displayName"]
                if (x4 != null) {
                    x3["displayName"] = firestoreReadReference(x4)
                }
                val x5 = x3["createdAt"]
                if (x5 != null) {
                    x3["createdAt"] = firestoreReadInstant(x5)
                }
                return x3
            }
        }.x1(x0)).orEmpty()

    fun firestoreReadData(value: Any?): Map<String, Any?>? =
        (value as? Map<*, *>)?.entries?.associate { (k, v) -> k.toString() to v }

    private fun instantOfMoment(value: Any): Any =
        if (value is String) java.time.OffsetDateTime.parse(value) else value

    fun firestoreWriteData(value: Any?): kotlin.collections.Map<kotlin.String, Any?> =
        (value as? kotlin.collections.Map<*, *>)
            ?.entries
            ?.associate { (k, v) -> k.toString() to v }
            ?: kotlin.collections.emptyMap()

    fun firestoreGeoPoint(value: Any?): GeoPoint {
        val fields = jsonElementOfAny(value) as? JsonObject
        fun coordinate(key: kotlin.String): kotlin.Double =
            (fields?.get(key) as? JsonPrimitive)?.takeIf { !it.isString }?.doubleOrNull
                ?: throw DslThrow(DslError("VALIDATION_FAILED", "geoPoint latitude and longitude"))
        return GeoPoint(coordinate("latitude"), coordinate("longitude"))
    }


    private fun wireDateTime(value: Any): Any =
        if (value is java.time.OffsetDateTime) value.withOffsetSameInstant(java.time.ZoneOffset.UTC).format(java.time.format.DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'")) else value

    fun firestoreReadInstant(value: Any): Any =
        if (value is com.google.firebase.Timestamp) {
            java.time.Instant.ofEpochSecond(value.seconds, value.nanoseconds.toLong())
                .atOffset(java.time.ZoneOffset.UTC)
        } else {
            value
        }

    fun firestoreReadReference(value: Any): Any =
        if (value is com.google.firebase.firestore.DocumentReference) value.path else value

    fun firestoreWriteInstant(value: Any?): Any? =
        if (value is java.time.OffsetDateTime) {
            value.toInstant().truncatedTo(java.time.temporal.ChronoUnit.MILLIS)
                .let { com.google.firebase.Timestamp(it.epochSecond, it.nano) }
        } else {
            value
        }

    fun firestoreWriteUuid(value: Any?): Any? =
        if (value is java.util.UUID) value.toString() else value

    private fun outputOf(value: Any?): Map<String, Any?> =
        outputOfJson(jsonElementOfAny(object {
            fun x1(x2: Any?): Any? {
                val x3 = (x2 as? Map<*, *>)?.toMutableMap() ?: return x2
                val x4 = x3["createdAt"]
                if (x4 != null) {
                    x3["createdAt"] = wireDateTime(x4)
                }
                return x3
            }
        }.x1(value)))

    private fun plainOf(value: JsonElement): Any? = when (value) {
        is JsonObject -> value.mapValues { (_, x1) -> plainOf(x1) }
        is JsonArray -> value.map { x1 -> plainOf(x1) }
        is JsonNull -> null
        is JsonPrimitive ->
            if (value.isString) {
                value.content
            } else {
                value.longOrNull ?: value.doubleOrNull ?: value.booleanOrNull
            }
    }

    private fun rowOf(value: JsonElement): Map<String, Any?> =
        value.jsonObject.mapValues { (_, x1) -> plainOf(x1) }

    private fun outputOfJson(value: JsonElement): Map<String, Any?> {
        validateOutput(value)
        return rowOf(value)
    }

    suspend operator fun invoke(
        db: FirebaseFirestore,
        auth: FirebaseAuth,
        input: Input,
    ): Map<String, Any?> {
        val x1: Map<String, Any?> = storedRow(mapOf(
            "id" to input.id,
            "email" to input.email,
            "displayName" to input.displayName,
            "createdAt" to
                OffsetDateTime.now(ZoneOffset.UTC)
                    .withOffsetSameInstant(java.time.ZoneOffset.UTC)
                    .format(
                        java.time.format.DateTimeFormatter.ofPattern(
                            "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'",
                        ),
                    ),
        ))

        db.collection("customersV1x0x0XGDBEIyG").document(input.id.toString()).set(x1).await()

        return outputOf(readRow(x1))
    }
}
```
Imports: import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import com.google.firebase.auth.FirebaseAuth; import com.google.firebase.firestore.FirebaseFirestore; import com.google.firebase.firestore.GeoPoint; import java.time.OffsetDateTime; import java.time.ZoneOffset; import kotlinx.coroutines.tasks.await; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.encodeToJsonElement; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.longOrNull
Runtime helpers: DslError, DslThrow, integralJson, jsonElementOfAny, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorFirestoreConnector/UpsertCustomer.swift
import FirebaseAuth
import FirebaseFirestore
import Foundation
import PrimeGraphCore
import Runtime

public enum UpsertCustomer {
    public struct Input: Codable, Hashable, Sendable {

        public var id: UUID
        public var email: String
        public var displayName: String

        public init(id: UUID, email: String, displayName: String) {
            self.id = id
            self.email = email
            self.displayName = displayName
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case id
            case email
            case displayName
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(id.uuidString.lowercased(), forKey: .id)
            try container.encode(email, forKey: .email)
            try container.encode(displayName, forKey: .displayName)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            id: UUID(uuid: (0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0)),
            email: "zero@example.invalid",
            displayName: ""
        )
    }

    public typealias Output = [String: AnyCodable]

    private enum Validators {
        static func check1(_ value: Any?, _ path: String) throws {
            guard (value as? [String: Any]) != nil else {
                throw Runtime.validationError(
                    path: path,
                    expected: "object",
                    actual: Runtime.jsonTypeName(value)
                )
            }
        }
    }

    private static func keyOf(_ value: Any?) -> String {
        if let x1 = value as? UUID {
            return x1.uuidString.lowercased()
        }

        if let x2 = value as? Date {
            return ISO8601DateFormatter().string(from: x2)
        }

        return String(describing: value ?? "")
    }

    private static func storedRow(_ x0: [String: Any]) -> [String: Any] {
        return firestoreWriteData({ (x0: Any) -> Any in
            func x1(_ x2: Any) -> Any {
                guard var x3 = x2 as? [String: Any] else {
                    return x2
                }
                if let x4 = x3["id"], !(x4 is NSNull) {
                    x3["id"] = firestoreWriteUuid(x4)
                }
                return x3
            }
            return x1(x0)
        }(firestoreData(({ (x0: Any) -> Any in
            func x1(_ x2: Any) -> Any {
                guard var x3 = x2 as? [String: Any] else {
                    return x2
                }
                if let x4 = x3["createdAt"], !(x4 is NSNull) {
                    x3["createdAt"] = Self.instantOfMoment(x4)
                }
                return x3
            }
            return x1(x0)
        }(x0)) as? [String: Any] ?? x0)))
    }

    private static func readRow(_ x0: [String: Any]) -> [String: Any] {
        return firestoreReadData({ (x0: Any) -> Any in
            func x1(_ x2: Any) -> Any {
                guard var x3 = x2 as? [String: Any] else {
                    return x2
                }
                if let x4 = x3["displayName"], !(x4 is NSNull) {
                    x3["displayName"] = firestoreReadReference(x4)
                }
                if let x5 = x3["createdAt"], !(x5 is NSNull) {
                    x3["createdAt"] = firestoreReadInstant(x5)
                }
                return x3
            }
            return x1(x0)
        }(x0))
    }

    private static func instantOfMoment(_ value: Any) -> Any {
        if let x1 = value as? String {
            return (Date(
                timeIntervalSince1970: Double((try? Runtime.parseTime(x1, "ISO")) ?? 0) / 1000.0
            ))
        }

        return value
    }

    private static func wireDateTime(_ value: Any) -> Any {
        if let x1 = value as? Date {
            return Runtime.formatTime(x1, "ISO")
        }

        return value
    }

    private static func outputOf(_ value: Any?) throws -> Output {
        let x0 = { (x0: Any) -> Any in
            func x1(_ x2: Any) -> Any {
                guard var x3 = x2 as? [String: Any] else {
                    return x2
                }
                if let x4 = x3["createdAt"], !(x4 is NSNull) {
                    x3["createdAt"] = Self.wireDateTime(x4)
                }
                return x3
            }
            return x1(x0)
        }(value ?? NSNull())

        try Validators.check1(x0, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: x0,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(
        db: Firestore,
        auth: Auth,
        input: Input
    ) async throws -> Output {
        let x1: [String: Any] = storedRow(
            ([
                "id": input.id,
                "email": input.email,
                "displayName": input.displayName,
                "createdAt": Runtime.formatTime(Date(), "ISO"),
            ] as [String: Any?]).compactMapValues { $0 }
        )

        try await db.collection("customersV1x0x0XGDBEIyG").document(keyOf(input.id)).setData(x1)

        return try outputOf(Self.readRow(x1))
    }
}
```
Imports: import FirebaseAuth; import FirebaseFirestore; import Foundation; import PrimeGraphCore; import Runtime
Runtime helpers: formatTime, jsonDecoder, jsonTypeName, parseTime, validationError
Go:
```
--- connector/DslDatabaseConnectorFirestoreConnector/server/upsertcustomer.go
package server

import (
	"cloud.google.com/go/firestore"
	"context"
	"encoding/json"
	"fmt"
	"github.com/primegraph/dsldatabaseconnectorfirestoreconnector/runtime"
	"strings"
)

func UpsertCustomer(
	ctx context.Context,
	db *firestore.Client,
	input struct {
		Id          string `json:"id" firestore:"id"`
		Email       string `json:"email" firestore:"email"`
		DisplayName string `json:"displayName" firestore:"displayName"`
	},
) (
	output map[string]any,
	err error,
) {
	x1 := map[string]any{
		"id":          strings.ToLower(input.Id),
		"email":       input.Email,
		"displayName": input.DisplayName,
		"createdAt":   runtime.TimeNow(),
	}

	_, err = db.Collection("customersV1x0x0XGDBEIyG").Doc(fmt.Sprint(strings.ToLower(input.Id))).Set(ctx, x1)
	if err != nil {
		return
	}

	err = runtime.ValidateValue(x1, &runtime.SchemaSet{
		Root: &runtime.Schema{Type: "object"},
	})
	if err != nil {
		return
	}

	{
		r1 := x1
		var r2 []byte
		r2, err = json.Marshal(r1)
		if err != nil {
			return
		}
		err = json.Unmarshal(r2, &output)
		if err != nil {
			return
		}
	}

	return
}
```
Imports: import "cloud.google.com/go/firestore"; import "context"; import "encoding/json"; import "fmt"; import "github.com/primegraph/dsldatabaseconnectorfirestoreconnector/runtime"; import "strings"
Runtime helpers: Schema, SchemaSet, TimeNow, ValidateValue
Python:
```
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/__init__.py
from .units.upsert_customer import UpsertCustomer
...
    'UpsertCustomer',
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/units/upsert_customer.py
# mypy: disable-error-code="import-untyped"

from __future__ import annotations

from datetime import datetime, timezone
import json

from typing import Annotated, Any, ClassVar, Dict, List, Optional

from pydantic import BaseModel, ConfigDict, Field, StrictStr, StringConstraints, TypeAdapter

from firebase_admin import firestore
from primegraph_core import instant_text
from primegraph_dsldatabaseconnectorfirestoreconnector import runtime
from typing_extensions import Self
import pprint

__all__ = ['UpsertCustomer']


class Input(BaseModel):
    """
    Input
    """
    id: Annotated[StrictStr, StringConstraints(to_lower=True)]
    email: StrictStr
    display_name: StrictStr = Field(
        ...,
        validation_alias="displayName",
        serialization_alias="displayName",
    )
    __properties: ClassVar[List[str]] = ["id", "email", "displayName"]

    model_config = ConfigDict(
        populate_by_name=True,
        validate_assignment=True,
        protected_namespaces=(),
        allow_inf_nan=False,
        extra='forbid',
    )


    def to_str(self) -> str:
        """Returns the string representation of the model using alias"""
        return pprint.pformat(self.model_dump(by_alias=True))

    def to_json(self) -> str:
        """Returns the JSON representation of the model using alias"""
        return json.dumps(self.model_dump(mode="json", by_alias=True))

    @classmethod
    def from_json(cls, json_str: str) -> Optional[Self]:
        """Create an instance of Input from a JSON string"""
        def _reject_json_constant(name: str) -> Any:
            raise ValueError("JSON does not state " + name)
        return cls.from_dict(json.loads(json_str, parse_constant=_reject_json_constant))

    def to_dict(self, mode: str = "python") -> Dict[str, Any]:
        """Return the dictionary representation of the model using alias."""
        return self.model_dump(by_alias=True, mode=mode)

    @classmethod
    def from_dict(cls, obj: Optional[Dict[str, Any]]) -> Optional[Self]:
        """Create an instance of Input from a dict"""
        if obj is None:
            return None

        if not isinstance(obj, dict):
            return cls.model_validate(obj)

        _obj = cls.model_validate({
            "id": obj.get("id"),
            "email": obj.get("email"),
            "displayName": obj.get("displayName")
        })
        return _obj

    @classmethod
    def validate_value(cls, obj: Any) -> Self:
        """Validate a raw value against the Input schema"""
        return cls.model_validate(obj)

    @classmethod
    def is_valid(cls, obj: Any) -> bool:
        """Check whether a raw value satisfies the Input schema"""
        try:
            cls.validate_value(obj)
        except (ValueError, TypeError):
            return False
        return True


def _zero_input() -> Input:
    """The zero value of Input.

    Every required field at the zero of its own type, every optional field
    absent.
    """
    return Input(
        id="00000000-0000-0000-0000-000000000000",
        email="zero@example.invalid",
        display_name="",
    )


Output = Dict[str, Any]


_OutputAdapter: TypeAdapter[Output] = TypeAdapter(Output)


def _validate_output(obj: Any) -> Output:
    """Validate a raw value against the Output schema"""
    return _OutputAdapter.validate_python(obj)


def _is_valid_output(obj: Any) -> bool:
    """Check whether a raw value satisfies the Output schema"""
    try:
        _validate_output(obj)
    except (ValueError, TypeError):
        return False
    return True


def _zero_output() -> Output:
    """The zero value of Output.

    Every required field at the zero of its own type, every optional field
    absent.
    """
    return {}


async def UpsertCustomer(db: firestore.Client, input: Input) -> Output:
    x1 = {
        "id": input.id,
        "email": input.email,
        "displayName": input.display_name,
        "createdAt": instant_text(datetime.now(timezone.utc)),
    }

    db.collection("customersV1x0x0XGDBEIyG").document(str(input.id)).set(x1)

    return _validate_output(runtime.validate_schema(Dict[str, Any], x1))
```
Imports: from .units.upsert_customer import UpsertCustomer; from __future__ import annotations; from datetime import datetime, timezone; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional; from pydantic import BaseModel, ConfigDict, Field, StrictStr, StringConstraints, TypeAdapter; from firebase_admin import firestore; from primegraph_core import instant_text; from primegraph_dsldatabaseconnectorfirestoreconnector import runtime; from typing_extensions import Self; import pprint
Runtime helpers: validate_schema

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
##### operation.firestore.update (MarkOrderPaid (dsl-database-connector-firestore))
DSL:
```
MarkOrderPaid:
  kind: update
  target: dsl-database-entity-firestore.yaml#/Orders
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
  where:
    field: status
    op: eq
    value: '"new"'
  limit: null
  patch:
    - op: set
      field: status
      value: '"paid"'
    - op: increment
      field: version
      value: '1'
    - op: append
      field: events
      value: '"paid"'
    - op: unset
      field: secretNote
```
TypeScript:
```
--- src/connector/DslDatabaseConnectorFirestoreConnector/client/MarkOrderPaid.ts
import {
  DocumentReference,
  Timestamp,
  collection,
  doc,
  getDoc,
  updateDoc,
  type Firestore,
} from 'firebase/firestore';
import type { Auth } from 'firebase/auth';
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
  orderId: string;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'orderId': ((json['orderId']).toLowerCase()),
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
    'orderId': ((value['orderId']).toLowerCase()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    orderId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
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
    orderId: "00000000-0000-0000-0000-000000000000",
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

const readRow = (
  (x0: any): any => {
    function x1(x2: any): any {
      if (x2 == null || typeof x2 !== 'object') {
        return x2;
      }
      const x3 = { ...x2 };
      const x4 = x3.status;
      if (x4 != null) {
        x3.status = firestoreReadReference(x4);
      }
      if (Array.isArray(x3.events)) {
        const x5 = [...x3.events];
        for (let x6 = 0; x6 < x5.length; x6++) {
          const x7 = x5[x6];
          if (x7 != null) {
            x5[x6] = firestoreReadReference(x7);
          }
        }
        x3.events = x5;
      }
      const x8 = x3.secretNote;
      if (x8 != null) {
        x3.secretNote = firestoreReadReference(x8);
      }
      const x9 = x3.placedBy;
      if (x9 != null) {
        x3.placedBy = firestoreReadReference(x9);
      }
      const x10 = x3.expiresAt;
      if (x10 != null) {
        x3.expiresAt = firestoreReadInstant(x10);
      }
      const x11 = x3.createdAt;
      if (x11 != null) {
        x3.createdAt = firestoreReadInstant(x11);
      }
      return x3;
    }
    return x1(x0);
  }
);

function firestoreReadInstant(value: unknown): unknown {
  return value instanceof Timestamp ? value.toDate() : value;
}

function firestoreReadReference(value: unknown): unknown {
  return value instanceof DocumentReference ? value.path : value;
}

async function unit(db: Firestore, auth: Auth, input: Input): Promise<Output> {
  const x0 = doc(collection(db, 'ordersV1x0x0XGDBEIyG'), String(input.orderId.toLowerCase()));
  const x1 = await getDoc(x0);
  const x2 = readRow(x1.data());

  if (x2 === undefined) {
    throw new Error('no row matched');
  }

  if (!((x2.status === 'new'))) {
    throw new Error('precondition failed');
  }

  const x3 = {
    status: 'paid',
    version: (x2.version ?? 0) + 1,
    events: [...(x2.events ?? []), 'paid'],
    secretNote: null,
  };

  await updateDoc(x0, (
    (x0: any): any => {
      function x1(x2: any): any {
        if (x2 == null || typeof x2 !== 'object') {
          return x2;
        }
        const x3 = { ...x2 };
        if (x3.id === undefined) {
          delete x3.id;
        }
        if (x3.customerId === undefined) {
          delete x3.customerId;
        }
        if (x3.status === undefined) {
          delete x3.status;
        }
        if (x3.total === undefined) {
          delete x3.total;
        }
        if (x3.version === undefined) {
          delete x3.version;
        }
        if (x3.events === undefined) {
          delete x3.events;
        }
        if (x3.secretNote === undefined) {
          delete x3.secretNote;
        }
        if (x3.placedBy === undefined) {
          delete x3.placedBy;
        }
        if (x3.expiresAt === undefined) {
          delete x3.expiresAt;
        }
        if (x3.createdAt === undefined) {
          delete x3.createdAt;
        }
        return x3;
      }
      return x1(x0);
    }
  )(x3));

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, { ...x2, ...x3 }, '$'));
}

export { unit as MarkOrderPaid };
--- src/connector/DslDatabaseConnectorFirestoreConnector/client/index.ts
export * from './MarkOrderPaid.ts';
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/MarkOrderPaid.ts
import { DocumentReference, Timestamp, type Firestore } from 'firebase-admin/firestore';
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
  orderId: string;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'orderId': ((json['orderId']).toLowerCase()),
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
    'orderId': ((value['orderId']).toLowerCase()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    orderId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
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
    orderId: "00000000-0000-0000-0000-000000000000",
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

const readRow = (
  (x0: any): any => {
    function x1(x2: any): any {
      if (x2 == null || typeof x2 !== 'object') {
        return x2;
      }
      const x3 = { ...x2 };
      const x4 = x3.status;
      if (x4 != null) {
        x3.status = firestoreReadReference(x4);
      }
      if (Array.isArray(x3.events)) {
        const x5 = [...x3.events];
        for (let x6 = 0; x6 < x5.length; x6++) {
          const x7 = x5[x6];
          if (x7 != null) {
            x5[x6] = firestoreReadReference(x7);
          }
        }
        x3.events = x5;
      }
      const x8 = x3.secretNote;
      if (x8 != null) {
        x3.secretNote = firestoreReadReference(x8);
      }
      const x9 = x3.placedBy;
      if (x9 != null) {
        x3.placedBy = firestoreReadReference(x9);
      }
      const x10 = x3.expiresAt;
      if (x10 != null) {
        x3.expiresAt = firestoreReadInstant(x10);
      }
      const x11 = x3.createdAt;
      if (x11 != null) {
        x3.createdAt = firestoreReadInstant(x11);
      }
      return x3;
    }
    return x1(x0);
  }
);

function firestoreReadInstant(value: unknown): unknown {
  return value instanceof Timestamp ? value.toDate() : value;
}

function firestoreReadReference(value: unknown): unknown {
  return value instanceof DocumentReference ? value.path : value;
}

async function unit(db: Firestore, input: Input): Promise<Output> {
  const x0 = db.collection('ordersV1x0x0XGDBEIyG').doc(String(input.orderId.toLowerCase()));
  const x1 = await x0.get();
  const x2 = readRow(x1.data());

  if (x2 === undefined) {
    throw new Error('no row matched');
  }

  if (!((x2.status === 'new'))) {
    throw new Error('precondition failed');
  }

  const x3 = {
    status: 'paid',
    version: (x2.version ?? 0) + 1,
    events: [...(x2.events ?? []), 'paid'],
    secretNote: null,
  };

  await x0.update((
    (x0: any): any => {
      function x1(x2: any): any {
        if (x2 == null || typeof x2 !== 'object') {
          return x2;
        }
        const x3 = { ...x2 };
        if (x3.id === undefined) {
          delete x3.id;
        }
        if (x3.customerId === undefined) {
          delete x3.customerId;
        }
        if (x3.status === undefined) {
          delete x3.status;
        }
        if (x3.total === undefined) {
          delete x3.total;
        }
        if (x3.version === undefined) {
          delete x3.version;
        }
        if (x3.events === undefined) {
          delete x3.events;
        }
        if (x3.secretNote === undefined) {
          delete x3.secretNote;
        }
        if (x3.placedBy === undefined) {
          delete x3.placedBy;
        }
        if (x3.expiresAt === undefined) {
          delete x3.expiresAt;
        }
        if (x3.createdAt === undefined) {
          delete x3.createdAt;
        }
        return x3;
      }
      return x1(x0);
    }
  )(x3));

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, { ...x2, ...x3 }, '$'));
}

export { unit as MarkOrderPaid };
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/index.ts
export * from './MarkOrderPaid.ts';
```
Imports: import { DocumentReference, Timestamp, collection, doc, getDoc, updateDoc, type Firestore } from 'firebase/firestore';; import type { Auth } from 'firebase/auth';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import { DocumentReference, Timestamp, type Firestore } from 'firebase-admin/firestore';
Runtime helpers: validateSchema
Kotlin:
```
--- src/main/kotlin/connector/DslDatabaseConnectorFirestoreConnector/MarkOrderPaid.kt
package com.github.primegraph.dsldatabaseconnectorfirestoreconnector.DslDatabaseConnectorFirestoreConnector.connector

import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.jsonElementOfAny
import com.github.primegraph.core.runtime.ktJson

import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.firestore.FirebaseFirestore
import com.google.firebase.firestore.GeoPoint
import kotlinx.coroutines.tasks.await
import kotlinx.serialization.Contextual
import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.booleanOrNull
import kotlinx.serialization.json.decodeFromJsonElement
import kotlinx.serialization.json.doubleOrNull
import kotlinx.serialization.json.encodeToJsonElement
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.longOrNull

object MarkOrderPaid {
    /**
     * 
     *
     * @param orderId
     */
    @Serializable

    data class Input (

        @Contextual @SerialName(value = "orderId")
        val orderId: java.util.UUID

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): Input =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of Input: every required field at the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroInput(): Input = Input(orderId = java.util.UUID(0L, 0L))

    /**
     * Asserts the JSON wire form of Output against its declared schema. Raises a VALIDATION_FAILED
     * DslError carrying the offending path on the first mismatch.
     */
    internal fun validateOutput(value: JsonElement, path: String = "#") {
        Validators.check1(value, path)
    }

    /**
     * Reports whether the JSON wire form of Output satisfies its declared schema. Asserts exactly
     * what [validateOutput] asserts, by calling it.
     */
    internal fun instanceOfOutput(value: JsonElement): Boolean =
        try {
            validateOutput(value)
            true
        } catch (e: DslThrow) {
            false
        }

    internal object Validators {
        fun check1(value: JsonElement, path: String) {
            if (value !is JsonObject) {
                fail(path, "object", kindOf(value))
            }
        }

        private fun kindOf(value: JsonElement): String = when {
            value is JsonNull -> "null"
            value is JsonObject -> "object"
            value is JsonArray -> "array"
            value is JsonPrimitive && value.isString -> "string"
            else -> "primitive"
        }

        private fun fail(path: String, expected: String, actual: String): Nothing =
            throw DslThrow(
                DslError(
                    code = "VALIDATION_FAILED",
                    payload = mapOf("path" to path, "expected" to expected, "actual" to actual),
                ),
            )

        /**
         * The enum failure, its expectation composed from the allowed member set so
         * the emitted check carries the members as a list rather than one string.
         */
        private fun failEnum(
            path: String,
            allowed: kotlin.collections.Set<String>,
            actual: String,
        ): Nothing =
            fail(path, "enum: " + allowed.joinToString("|"), actual)
    }

    private fun storedPatch(x0: Map<String, Any?>): Map<String, Any?> =
        firestoreWriteData(object {
            fun x1(x2: Any?): Any? {
                val x3 = (x2 as? Map<*, *>)?.toMutableMap() ?: return x2
                if (x3["id"] == null) {
                    x3.remove("id")
                }
                val x4 = x3["id"]
                if (x4 != null) {
                    x3["id"] = firestoreWriteUuid(x4)
                }
                if (x3["customerId"] == null) {
                    x3.remove("customerId")
                }
                val x5 = x3["customerId"]
                if (x5 != null) {
                    x3["customerId"] = firestoreWriteUuid(x5)
                }
                if (x3["status"] == null) {
                    x3.remove("status")
                }
                if (x3["total"] == null) {
                    x3.remove("total")
                }
                if (x3["version"] == null) {
                    x3.remove("version")
                }
                if (x3["events"] == null) {
                    x3.remove("events")
                }
                val x6 = x3["expiresAt"]
                if (x6 != null) {
                    x3["expiresAt"] = firestoreWriteInstant(x6)
                }
                if (x3["createdAt"] == null) {
                    x3.remove("createdAt")
                }
                val x7 = x3["createdAt"]
                if (x7 != null) {
                    x3["createdAt"] = firestoreWriteInstant(x7)
                }
                return x3
            }
        }.x1(writtenRow(object {
            fun x1(x2: Any?): Any? {
                val x3 = (x2 as? Map<*, *>)?.toMutableMap() ?: return x2
                val x4 = x3["expiresAt"]
                if (x4 != null) {
                    x3["expiresAt"] = instantOfMoment(x4)
                }
                val x5 = x3["createdAt"]
                if (x5 != null) {
                    x3["createdAt"] = instantOfMoment(x5)
                }
                return x3
            }
        }.x1(x0))))

    private fun writtenRow(value: Any?): Map<String, Any?> =
        (value as? Map<*, *>)?.entries?.associate { (x1, x2) -> x1.toString() to x2 } ?: emptyMap()

    private fun readRow(x0: Map<String, Any?>): Map<String, Any?> =
        firestoreReadData(object {
            fun x1(x2: Any?): Any? {
                val x3 = (x2 as? Map<*, *>)?.toMutableMap() ?: return x2
                val x4 = x3["status"]
                if (x4 != null) {
                    x3["status"] = firestoreReadReference(x4)
                }
                val x5 = (x3["events"] as? List<*>)?.toMutableList()
                if (x5 != null) {
                    for (x6 in x5.indices) {
                        val x7 = x5[x6]
                        if (x7 != null) {
                            x5[x6] = firestoreReadReference(x7)
                        }
                    }
                    x3["events"] = x5
                }
                val x8 = x3["secretNote"]
                if (x8 != null) {
                    x3["secretNote"] = firestoreReadReference(x8)
                }
                val x9 = x3["placedBy"]
                if (x9 != null) {
                    x3["placedBy"] = firestoreReadReference(x9)
                }
                val x10 = x3["expiresAt"]
                if (x10 != null) {
                    x3["expiresAt"] = firestoreReadInstant(x10)
                }
                val x11 = x3["createdAt"]
                if (x11 != null) {
                    x3["createdAt"] = firestoreReadInstant(x11)
                }
                return x3
            }
        }.x1(x0)).orEmpty()

    fun firestoreReadData(value: Any?): Map<String, Any?>? =
        (value as? Map<*, *>)?.entries?.associate { (k, v) -> k.toString() to v }

    private fun instantOfMoment(value: Any): Any =
        if (value is String) java.time.OffsetDateTime.parse(value) else value

    fun firestoreWriteData(value: Any?): kotlin.collections.Map<kotlin.String, Any?> =
        (value as? kotlin.collections.Map<*, *>)
            ?.entries
            ?.associate { (k, v) -> k.toString() to v }
            ?: kotlin.collections.emptyMap()

    fun firestoreGeoPoint(value: Any?): GeoPoint {
        val fields = jsonElementOfAny(value) as? JsonObject
        fun coordinate(key: kotlin.String): kotlin.Double =
            (fields?.get(key) as? JsonPrimitive)?.takeIf { !it.isString }?.doubleOrNull
                ?: throw DslThrow(DslError("VALIDATION_FAILED", "geoPoint latitude and longitude"))
        return GeoPoint(coordinate("latitude"), coordinate("longitude"))
    }


    private fun wireDateTime(value: Any): Any =
        if (value is java.time.OffsetDateTime) value.withOffsetSameInstant(java.time.ZoneOffset.UTC).format(java.time.format.DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'")) else value

    fun firestoreReadInstant(value: Any): Any =
        if (value is com.google.firebase.Timestamp) {
            java.time.Instant.ofEpochSecond(value.seconds, value.nanoseconds.toLong())
                .atOffset(java.time.ZoneOffset.UTC)
        } else {
            value
        }

    fun firestoreReadReference(value: Any): Any =
        if (value is com.google.firebase.firestore.DocumentReference) value.path else value

    fun firestoreWriteInstant(value: Any?): Any? =
        if (value is java.time.OffsetDateTime) {
            value.toInstant().truncatedTo(java.time.temporal.ChronoUnit.MILLIS)
                .let { com.google.firebase.Timestamp(it.epochSecond, it.nano) }
        } else {
            value
        }

    fun firestoreWriteUuid(value: Any?): Any? =
        if (value is java.util.UUID) value.toString() else value

    private fun outputOf(value: Any?): Map<String, Any?> =
        outputOfJson(jsonElementOfAny(object {
            fun x1(x2: Any?): Any? {
                val x3 = (x2 as? Map<*, *>)?.toMutableMap() ?: return x2
                val x4 = x3["expiresAt"]
                if (x4 != null) {
                    x3["expiresAt"] = wireDateTime(x4)
                }
                val x5 = x3["createdAt"]
                if (x5 != null) {
                    x3["createdAt"] = wireDateTime(x5)
                }
                return x3
            }
        }.x1(value)))

    private fun plainOf(value: JsonElement): Any? = when (value) {
        is JsonObject -> value.mapValues { (_, x1) -> plainOf(x1) }
        is JsonArray -> value.map { x1 -> plainOf(x1) }
        is JsonNull -> null
        is JsonPrimitive ->
            if (value.isString) {
                value.content
            } else {
                value.longOrNull ?: value.doubleOrNull ?: value.booleanOrNull
            }
    }

    private fun rowOf(value: JsonElement): Map<String, Any?> =
        value.jsonObject.mapValues { (_, x1) -> plainOf(x1) }

    private fun outputOfJson(value: JsonElement): Map<String, Any?> {
        validateOutput(value)
        return rowOf(value)
    }

    suspend operator fun invoke(
        db: FirebaseFirestore,
        auth: FirebaseAuth,
        input: Input,
    ): Map<String, Any?> {
        val x0 = db.collection("ordersV1x0x0XGDBEIyG").document(input.orderId.toString())
        val x1 = x0.get().await()

        if (!x1.exists()) {
            throw DslThrow(DslError("NO_ROW_MATCHED", "no row matched"))
        }

        val x2 = readRow(x1.data.orEmpty())

        if (!((x2["status"] == "new"))) {
            throw DslThrow(DslError("PRECONDITION_FAILED", "precondition failed"))
        }

        val x3: Map<String, Any?> = storedPatch(mapOf(
            "status" to "paid",
            "version" to (((x2["version"] as? Long) ?: 0L) + 1L),
            "events" to (((x2["events"] as? List<*>) ?: emptyList<Any?>()) + "paid"),
            "secretNote" to null,
        ))

        x0.update(x3).await()

        return outputOf(x2 + readRow(x3))
    }
}
```
Imports: import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import com.google.firebase.auth.FirebaseAuth; import com.google.firebase.firestore.FirebaseFirestore; import com.google.firebase.firestore.GeoPoint; import kotlinx.coroutines.tasks.await; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.encodeToJsonElement; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.longOrNull
Runtime helpers: DslError, DslThrow, integralJson, jsonElementOfAny, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorFirestoreConnector/MarkOrderPaid.swift
import FirebaseAuth
import FirebaseFirestore
import Foundation
import PrimeGraphCore
import Runtime

public enum MarkOrderPaid {
    public struct Input: Codable, Hashable, Sendable {

        public var orderId: UUID

        public init(orderId: UUID) {
            self.orderId = orderId
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case orderId
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(orderId.uuidString.lowercased(), forKey: .orderId)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            orderId: UUID(uuid: (0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0))
        )
    }

    public typealias Output = [String: AnyCodable]

    private enum Validators {
        static func check1(_ value: Any?, _ path: String) throws {
            guard (value as? [String: Any]) != nil else {
                throw Runtime.validationError(
                    path: path,
                    expected: "object",
                    actual: Runtime.jsonTypeName(value)
                )
            }
        }
    }

    private static func keyOf(_ value: Any?) -> String {
        if let x1 = value as? UUID {
            return x1.uuidString.lowercased()
        }

        if let x2 = value as? Date {
            return ISO8601DateFormatter().string(from: x2)
        }

        return String(describing: value ?? "")
    }

    private static func storedRow(_ x0: [String: Any]) -> [String: Any] {
        return firestoreWriteData({ (x0: Any) -> Any in
            func x1(_ x2: Any) -> Any {
                guard var x3 = x2 as? [String: Any] else {
                    return x2
                }
                if let x4 = x3["id"], !(x4 is NSNull) {
                    x3["id"] = firestoreWriteUuid(x4)
                }
                if let x5 = x3["customerId"], !(x5 is NSNull) {
                    x3["customerId"] = firestoreWriteUuid(x5)
                }
                if x3["version"] is NSNull {
                    x3.removeValue(forKey: "version")
                }
                if x3["events"] is NSNull {
                    x3.removeValue(forKey: "events")
                }
                return x3
            }
            return x1(x0)
        }(firestoreData(({ (x0: Any) -> Any in
            func x1(_ x2: Any) -> Any {
                guard var x3 = x2 as? [String: Any] else {
                    return x2
                }
                if let x4 = x3["expiresAt"], !(x4 is NSNull) {
                    x3["expiresAt"] = Self.instantOfMoment(x4)
                }
                if let x5 = x3["createdAt"], !(x5 is NSNull) {
                    x3["createdAt"] = Self.instantOfMoment(x5)
                }
                return x3
            }
            return x1(x0)
        }(x0)) as? [String: Any] ?? x0)))
    }

    private static func readRow(_ x0: [String: Any]) -> [String: Any] {
        return firestoreReadData({ (x0: Any) -> Any in
            func x1(_ x2: Any) -> Any {
                guard var x3 = x2 as? [String: Any] else {
                    return x2
                }
                if let x4 = x3["status"], !(x4 is NSNull) {
                    x3["status"] = firestoreReadReference(x4)
                }
                if var x5 = x3["events"] as? [Any] {
                    for x6 in x5.indices {
                        let x7 = x5[x6]
                        if !(x7 is NSNull) {
                            x5[x6] = firestoreReadReference(x7)
                        }
                    }
                    x3["events"] = x5
                }
                if let x8 = x3["secretNote"], !(x8 is NSNull) {
                    x3["secretNote"] = firestoreReadReference(x8)
                }
                if let x9 = x3["placedBy"], !(x9 is NSNull) {
                    x3["placedBy"] = firestoreReadReference(x9)
                }
                if let x10 = x3["expiresAt"], !(x10 is NSNull) {
                    x3["expiresAt"] = firestoreReadInstant(x10)
                }
                if let x11 = x3["createdAt"], !(x11 is NSNull) {
                    x3["createdAt"] = firestoreReadInstant(x11)
                }
                return x3
            }
            return x1(x0)
        }(x0))
    }

    private static func instantOfMoment(_ value: Any) -> Any {
        if let x1 = value as? String {
            return (Date(
                timeIntervalSince1970: Double((try? Runtime.parseTime(x1, "ISO")) ?? 0) / 1000.0
            ))
        }

        return value
    }

    private static func wireDateTime(_ value: Any) -> Any {
        if let x1 = value as? Date {
            return Runtime.formatTime(x1, "ISO")
        }

        return value
    }

    private static func outputOf(_ value: Any?) throws -> Output {
        let x0 = { (x0: Any) -> Any in
            func x1(_ x2: Any) -> Any {
                guard var x3 = x2 as? [String: Any] else {
                    return x2
                }
                if let x4 = x3["expiresAt"], !(x4 is NSNull) {
                    x3["expiresAt"] = Self.wireDateTime(x4)
                }
                if let x5 = x3["createdAt"], !(x5 is NSNull) {
                    x3["createdAt"] = Self.wireDateTime(x5)
                }
                return x3
            }
            return x1(x0)
        }(value ?? NSNull())

        try Validators.check1(x0, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: x0,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(
        db: Firestore,
        auth: Auth,
        input: Input
    ) async throws -> Output {
        let x0 = db.collection("ordersV1x0x0XGDBEIyG").document(keyOf(input.orderId))
        let x1 = try await x0.getDocument()

        if !x1.exists {
            throw DslError(code: "NO_ROW_MATCHED", payload: "no row matched")
        }

        let x2 = Self.readRow(x1.data() ?? [:])

        if !(((x2["status"] as? String) == "new")) {
            throw DslError(code: "PRECONDITION_FAILED", payload: "precondition failed")
        }

        let x3: [String: Any] = storedRow(
            ([
                "status": "paid",
                "version": ((x2["version"] as? Int64) ?? 0) + 1,
                "events": ((x2["events"] as? [String]) ?? []) + ["paid"],
                "secretNote": NSNull(),
            ] as [String: Any?]).compactMapValues { $0 }
        )

        try await x0.updateData(x3)

        let x5 = x2.merging(Self.readRow(x3)) { _, x9 in x9 }

        return try outputOf(x5)
    }
}
```
Imports: import FirebaseAuth; import FirebaseFirestore; import Foundation; import PrimeGraphCore; import Runtime
Runtime helpers: formatTime, jsonDecoder, jsonTypeName, parseTime, validationError
Go:
```
--- connector/DslDatabaseConnectorFirestoreConnector/server/markorderpaid.go
package server

import (
	"cloud.google.com/go/firestore"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"github.com/primegraph/dsldatabaseconnectorfirestoreconnector/runtime"
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
	"maps"
	"slices"
	"strings"
)

func MarkOrderPaid(
	ctx context.Context,
	db *firestore.Client,
	input struct {
		OrderId string `json:"orderId" firestore:"orderId"`
	},
) (
	output map[string]any,
	err error,
) {
	x0 := db.Collection("ordersV1x0x0XGDBEIyG").Doc(fmt.Sprint(strings.ToLower(input.OrderId)))

	var x1 *firestore.DocumentSnapshot
	x1, err = x0.Get(ctx)
	if err != nil && (status.Code(err) != codes.NotFound || x1 == nil) {
		return
	}
	err = nil

	if !x1.Exists() {
		err = errors.New("no row matched")
		return
	}

	x2 := func(x0 any) any {
		var x1 func(any) any
		x1 = func(x2 any) any {
			x3, ok := x2.(map[string]any)
			if !ok {
				return x2
			}
			x3 = maps.Clone(x3)
			if x4 := x3["status"]; x4 != nil {
				x3["status"] = runtime.FirestoreReadReference(x4)
			}
			if x5, ok := x3["events"].([]any); ok {
				x5 = slices.Clone(x5)
				for x6 := range x5 {
					if x7 := x5[x6]; x7 != nil {
						x5[x6] = runtime.FirestoreReadReference(x7)
					}
				}
				x3["events"] = x5
			}
			if x8 := x3["secretNote"]; x8 != nil {
				x3["secretNote"] = runtime.FirestoreReadReference(x8)
			}
			if x9 := x3["placedBy"]; x9 != nil {
				x3["placedBy"] = runtime.FirestoreReadReference(x9)
			}
			return x3
		}
		return x1(x0)
	}(x1.Data()).(map[string]any)

	x60 := runtime.OptString(x2["status"])

	if !(x60 != nil && *x60 == "new") {
		err = errors.New("precondition failed")
		return
	}

	x42 := runtime.AsInt64(x2["version"])

	x44, _ := x2["events"].([]any)

	x3 := map[string]any{
		"status":     "paid",
		"version":    x42 + 1,
		"events":     append(x44, "paid"),
		"secretNote": nil,
	}

	_, err = x0.Set(ctx, func(x0 any) any {
		var x1 func(any) any
		x1 = func(x2 any) any {
			var x3 map[string]any
			switch x3v := x2.(type) {
			case map[string]any:
				x3 = maps.Clone(x3v)
			default:
				return x2
			}
			if x3["id"] == nil {
				delete(x3, "id")
			}
			if x3["customerId"] == nil {
				delete(x3, "customerId")
			}
			if x3["status"] == nil {
				delete(x3, "status")
			}
			if x3["total"] == nil {
				delete(x3, "total")
			}
			if x3["version"] == nil {
				delete(x3, "version")
			}
			if x3["events"] == nil {
				delete(x3, "events")
			}
			if x3["createdAt"] == nil {
				delete(x3, "createdAt")
			}
			return x3
		}
		return x1(x0)
	}(x3), firestore.MergeAll)
	if err != nil {
		return
	}

	x7 := maps.Clone(x2)
	x7["status"] = x3["status"]
	x7["version"] = x3["version"]
	x7["events"] = x3["events"]
	x7["secretNote"] = x3["secretNote"]

	err = runtime.ValidateValue(x7, &runtime.SchemaSet{
		Root: &runtime.Schema{Type: "object"},
	})
	if err != nil {
		return
	}

	{
		r1 := x7
		var r2 []byte
		r2, err = json.Marshal(r1)
		if err != nil {
			return
		}
		err = json.Unmarshal(r2, &output)
		if err != nil {
			return
		}
	}

	return
}
--- runtime/runtime.go
func AsInt64(v any) int64 {
	switch x := v.(type) {
	case int64:
		return x
	case int:
		return int64(x)
	case int32:
		return int64(x)
	case float64:
		if math.IsNaN(x) || math.IsInf(x, 0) {
			return 0
		}
		return int64(x)
	case float32:
		if math.IsNaN(float64(x)) || math.IsInf(float64(x), 0) {
			return 0
		}
		return int64(x)
	}
	rv := reflect.ValueOf(v)
	switch rv.Kind() {
	case reflect.Int, reflect.Int8, reflect.Int16, reflect.Int32, reflect.Int64:
		return rv.Int()
	case reflect.Uint, reflect.Uint8, reflect.Uint16, reflect.Uint32, reflect.Uint64:
		return int64(rv.Uint())
	case reflect.Float32, reflect.Float64:
		f := rv.Float()
		if math.IsNaN(f) || math.IsInf(f, 0) {
			return 0
		}
		return int64(f)
	}
	return 0
}

func AsString(v any) string {
	if s, ok := v.(string); ok {
		return s
	}
	rv := reflect.ValueOf(v)
	switch rv.Kind() {
	case reflect.String:
		return rv.String()
	case reflect.Bool:
		return strconv.FormatBool(rv.Bool())
	case reflect.Int, reflect.Int8, reflect.Int16, reflect.Int32, reflect.Int64:
		return strconv.FormatInt(rv.Int(), 10)
	case reflect.Uint, reflect.Uint8, reflect.Uint16, reflect.Uint32, reflect.Uint64:
		return strconv.FormatUint(rv.Uint(), 10)
	case reflect.Float32:
		return formatFloatDigits(rv.Float(), 32)
	case reflect.Float64:
		return formatFloatDigits(rv.Float(), 64)
	}
	return ""
}

func formatFloatDigits(f float64, bits int) string {
	// Every JSON number decodes into float64, so a value that is whole is
	// written as digits: 'g' switches to exponent form past ~1e6, and these
	// strings become document keys and ids.
	if f == math.Trunc(f) && math.Abs(f) < (1<<53) {
		return strconv.FormatInt(int64(f), 10)
	}
	return strconv.FormatFloat(f, 'f', -1, bits)
}
...
}

func OptString(v any) *string {
	if v == nil {
		return nil
	}
	s := AsString(v)
	return &s
```
Imports: import "cloud.google.com/go/firestore"; import "context"; import "encoding/json"; import "errors"; import "fmt"; import "github.com/primegraph/dsldatabaseconnectorfirestoreconnector/runtime"; import "google.golang.org/grpc/codes"; import "google.golang.org/grpc/status"; import "maps"; import "slices"; import "strings"; import "math"; import "reflect"; import "strconv"
Runtime helpers: AsInt64, FirestoreReadReference, OptString, Schema, SchemaSet, ValidateValue, go
Python:
```
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/__init__.py
from .units.mark_order_paid import MarkOrderPaid
...
    'MarkOrderPaid',
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/units/mark_order_paid.py
# mypy: disable-error-code="import-untyped"

from __future__ import annotations

import json

from typing import Annotated, Any, ClassVar, Dict, List, Optional

from pydantic import BaseModel, ConfigDict, Field, StrictStr, StringConstraints, TypeAdapter

from firebase_admin import firestore
from primegraph_dsldatabaseconnectorfirestoreconnector import runtime
from typing_extensions import Self
import pprint

__all__ = ['MarkOrderPaid']


def _firestore_read1(x1: Any) -> Any:
    if not isinstance(x1, dict):
        return x1
    x2 = dict(x1)
    x3 = x2.get("status")
    if x3 is not None:
        x2["status"] = runtime.firestore_read_reference(x3)
    x4 = x2.get("events")
    if isinstance(x4, list):
        x4 = list(x4)
        for x5 in range(len(x4)):
            x6 = x4[x5]
            if x6 is not None:
                x4[x5] = runtime.firestore_read_reference(x6)
        x2["events"] = x4
    x7 = x2.get("secretNote")
    if x7 is not None:
        x2["secretNote"] = runtime.firestore_read_reference(x7)
    x8 = x2.get("placedBy")
    if x8 is not None:
        x2["placedBy"] = runtime.firestore_read_reference(x8)
    return x2


def _firestore_write2(x1: Any) -> Any:
    if not isinstance(x1, dict):
        return x1
    x2 = dict(x1)
    if x2.get("id") is None:
        x2.pop("id", None)
    if x2.get("customerId") is None:
        x2.pop("customerId", None)
    if x2.get("status") is None:
        x2.pop("status", None)
    if x2.get("total") is None:
        x2.pop("total", None)
    if x2.get("version") is None:
        x2.pop("version", None)
    if x2.get("events") is None:
        x2.pop("events", None)
    if x2.get("createdAt") is None:
        x2.pop("createdAt", None)
    return x2


class Input(BaseModel):
    """
    Input
    """
    order_id: Annotated[StrictStr, StringConstraints(to_lower=True)] = Field(
        ...,
        validation_alias="orderId",
        serialization_alias="orderId",
    )
    __properties: ClassVar[List[str]] = ["orderId"]

    model_config = ConfigDict(
        populate_by_name=True,
        validate_assignment=True,
        protected_namespaces=(),
        allow_inf_nan=False,
        extra='forbid',
    )


    def to_str(self) -> str:
        """Returns the string representation of the model using alias"""
        return pprint.pformat(self.model_dump(by_alias=True))

    def to_json(self) -> str:
        """Returns the JSON representation of the model using alias"""
        return json.dumps(self.model_dump(mode="json", by_alias=True))

    @classmethod
    def from_json(cls, json_str: str) -> Optional[Self]:
        """Create an instance of Input from a JSON string"""
        def _reject_json_constant(name: str) -> Any:
            raise ValueError("JSON does not state " + name)
        return cls.from_dict(json.loads(json_str, parse_constant=_reject_json_constant))

    def to_dict(self, mode: str = "python") -> Dict[str, Any]:
        """Return the dictionary representation of the model using alias."""
        return self.model_dump(by_alias=True, mode=mode)

    @classmethod
    def from_dict(cls, obj: Optional[Dict[str, Any]]) -> Optional[Self]:
        """Create an instance of Input from a dict"""
        if obj is None:
            return None

        if not isinstance(obj, dict):
            return cls.model_validate(obj)

        _obj = cls.model_validate({
            "orderId": obj.get("orderId")
        })
        return _obj

    @classmethod
    def validate_value(cls, obj: Any) -> Self:
        """Validate a raw value against the Input schema"""
        return cls.model_validate(obj)

    @classmethod
    def is_valid(cls, obj: Any) -> bool:
        """Check whether a raw value satisfies the Input schema"""
        try:
            cls.validate_value(obj)
        except (ValueError, TypeError):
            return False
        return True


def _zero_input() -> Input:
    """The zero value of Input.

    Every required field at the zero of its own type, every optional field
    absent.
    """
    return Input(
        order_id="00000000-0000-0000-0000-000000000000",
    )


Output = Dict[str, Any]


_OutputAdapter: TypeAdapter[Output] = TypeAdapter(Output)


def _validate_output(obj: Any) -> Output:
    """Validate a raw value against the Output schema"""
    return _OutputAdapter.validate_python(obj)


def _is_valid_output(obj: Any) -> bool:
    """Check whether a raw value satisfies the Output schema"""
    try:
        _validate_output(obj)
    except (ValueError, TypeError):
        return False
    return True


def _zero_output() -> Output:
    """The zero value of Output.

    Every required field at the zero of its own type, every optional field
    absent.
    """
    return {}


async def MarkOrderPaid(db: firestore.Client, input: Input) -> Output:
    x0 = db.collection("ordersV1x0x0XGDBEIyG").document(str(input.order_id))
    x1 = x0.get()

    if not x1.exists:
        raise ValueError("no row matched")

    x2 = _firestore_read1(x1.to_dict())

    if not (x2.get("status") == "new"):
        raise ValueError("precondition failed")

    x3 = {
        "status": "paid",
        "version": (x2.get("version", 0) + 1),
        "events": [*x2.get("events", []), "paid"],
        "secretNote": None,
    }
    x3 = _firestore_write2(x3)

    x0.update(x3)

    return _validate_output(runtime.validate_schema(Dict[str, Any], {**x2, **x3}))
```
Imports: from .units.mark_order_paid import MarkOrderPaid; from __future__ import annotations; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional; from pydantic import BaseModel, ConfigDict, Field, StrictStr, StringConstraints, TypeAdapter; from firebase_admin import firestore; from primegraph_dsldatabaseconnectorfirestoreconnector import runtime; from typing_extensions import Self; import pprint
Runtime helpers: firestore_read_reference, validate_schema
##### operation.firestore.update (CancelStaleOrders (dsl-database-connector-firestore))
DSL:
```
CancelStaleOrders:
  kind: update
  target: dsl-database-entity-firestore.yaml#/Orders
  input:
    kind: internal
    schema:
      type: object
      required:
        - before
      properties:
        before:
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
    and:
      - field: status
        op: eq
        value: '"new"'
      - field: createdAt
        op: lt
        value: ${input.before}
  limit: '500'
  patch:
    - op: set
      field: status
      value: '"cancelled"'
    - op: remove
      field: events
      value: '"paid"'
```
TypeScript:
```
--- src/connector/DslDatabaseConnectorFirestoreConnector/client/CancelStaleOrders.ts
import {
  DocumentReference,
  Timestamp,
  collection,
  getDocs,
  limit,
  query,
  where,
  writeBatch,
  type Firestore,
} from 'firebase/firestore';
import type { Auth } from 'firebase/auth';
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
  before: Date;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'before': (new Date(json['before'])),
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
    'before': ((value['before']).toISOString()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({ before: z.string().datetime({ offset: true }) }).strict(),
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
    before: new Date(0),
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

const readRow = (
  (x0: any): any => {
    function x1(x2: any): any {
      if (x2 == null || typeof x2 !== 'object') {
        return x2;
      }
      const x3 = { ...x2 };
      const x4 = x3.status;
      if (x4 != null) {
        x3.status = firestoreReadReference(x4);
      }
      if (Array.isArray(x3.events)) {
        const x5 = [...x3.events];
        for (let x6 = 0; x6 < x5.length; x6++) {
          const x7 = x5[x6];
          if (x7 != null) {
            x5[x6] = firestoreReadReference(x7);
          }
        }
        x3.events = x5;
      }
      const x8 = x3.secretNote;
      if (x8 != null) {
        x3.secretNote = firestoreReadReference(x8);
      }
      const x9 = x3.placedBy;
      if (x9 != null) {
        x3.placedBy = firestoreReadReference(x9);
      }
      const x10 = x3.expiresAt;
      if (x10 != null) {
        x3.expiresAt = firestoreReadInstant(x10);
      }
      const x11 = x3.createdAt;
      if (x11 != null) {
        x3.createdAt = firestoreReadInstant(x11);
      }
      return x3;
    }
    return x1(x0);
  }
);

function firestoreReadInstant(value: unknown): unknown {
  return value instanceof Timestamp ? value.toDate() : value;
}

function firestoreReadReference(value: unknown): unknown {
  return value instanceof DocumentReference ? value.path : value;
}

async function unit(db: Firestore, auth: Auth, input: Input): Promise<Output> {
  const x1 = await getDocs(
    query(
      collection(db, 'ordersV1x0x0XGDBEIyG'),
      where('status', '==', 'new'),
      where('createdAt', '<', input.before),
      limit(Number(500)),
    ),
  );

  const x2 = writeBatch(db);

  for (const x3 of x1.docs) {
    const x4 = readRow(x3.data());

    x2.update(x3.ref, (
      (x0: any): any => {
        function x1(x2: any): any {
          if (x2 == null || typeof x2 !== 'object') {
            return x2;
          }
          const x3 = { ...x2 };
          if (x3.id === undefined) {
            delete x3.id;
          }
          if (x3.customerId === undefined) {
            delete x3.customerId;
          }
          if (x3.status === undefined) {
            delete x3.status;
          }
          if (x3.total === undefined) {
            delete x3.total;
          }
          if (x3.version === undefined) {
            delete x3.version;
          }
          if (x3.events === undefined) {
            delete x3.events;
          }
          if (x3.secretNote === undefined) {
            delete x3.secretNote;
          }
          if (x3.placedBy === undefined) {
            delete x3.placedBy;
          }
          if (x3.expiresAt === undefined) {
            delete x3.expiresAt;
          }
          if (x3.createdAt === undefined) {
            delete x3.createdAt;
          }
          return x3;
        }
        return x1(x0);
      }
    )({
      status: 'cancelled',
      events: (x4.events ?? []).filter((x9: any) => x9 !== 'paid'),
    }));
  }

  await x2.commit();

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, { count: x1.docs.length }, '$'));
}

export { unit as CancelStaleOrders };
--- src/connector/DslDatabaseConnectorFirestoreConnector/client/index.ts
export * from './CancelStaleOrders.ts';
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/CancelStaleOrders.ts
import { DocumentReference, Filter, Timestamp, type Firestore } from 'firebase-admin/firestore';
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
  before: Date;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'before': (new Date(json['before'])),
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
    'before': ((value['before']).toISOString()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({ before: z.string().datetime({ offset: true }) }).strict(),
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
    before: new Date(0),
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

const readRow = (
  (x0: any): any => {
    function x1(x2: any): any {
      if (x2 == null || typeof x2 !== 'object') {
        return x2;
      }
      const x3 = { ...x2 };
      const x4 = x3.status;
      if (x4 != null) {
        x3.status = firestoreReadReference(x4);
      }
      if (Array.isArray(x3.events)) {
        const x5 = [...x3.events];
        for (let x6 = 0; x6 < x5.length; x6++) {
          const x7 = x5[x6];
          if (x7 != null) {
            x5[x6] = firestoreReadReference(x7);
          }
        }
        x3.events = x5;
      }
      const x8 = x3.secretNote;
      if (x8 != null) {
        x3.secretNote = firestoreReadReference(x8);
      }
      const x9 = x3.placedBy;
      if (x9 != null) {
        x3.placedBy = firestoreReadReference(x9);
      }
      const x10 = x3.expiresAt;
      if (x10 != null) {
        x3.expiresAt = firestoreReadInstant(x10);
      }
      const x11 = x3.createdAt;
      if (x11 != null) {
        x3.createdAt = firestoreReadInstant(x11);
      }
      return x3;
    }
    return x1(x0);
  }
);

function firestoreReadInstant(value: unknown): unknown {
  return value instanceof Timestamp ? value.toDate() : value;
}

function firestoreReadReference(value: unknown): unknown {
  return value instanceof DocumentReference ? value.path : value;
}

async function unit(db: Firestore, input: Input): Promise<Output> {
  const x1 = await db.collection('ordersV1x0x0XGDBEIyG')
    .where(Filter.where('status', '==', 'new'))
    .where(Filter.where('createdAt', '<', input.before))
    .limit(Number(500))
    .get();

  const x2 = db.batch();

  for (const x3 of x1.docs) {
    const x4 = readRow(x3.data());

    x2.update(x3.ref, (
      (x0: any): any => {
        function x1(x2: any): any {
          if (x2 == null || typeof x2 !== 'object') {
            return x2;
          }
          const x3 = { ...x2 };
          if (x3.id === undefined) {
            delete x3.id;
          }
          if (x3.customerId === undefined) {
            delete x3.customerId;
          }
          if (x3.status === undefined) {
            delete x3.status;
          }
          if (x3.total === undefined) {
            delete x3.total;
          }
          if (x3.version === undefined) {
            delete x3.version;
          }
          if (x3.events === undefined) {
            delete x3.events;
          }
          if (x3.secretNote === undefined) {
            delete x3.secretNote;
          }
          if (x3.placedBy === undefined) {
            delete x3.placedBy;
          }
          if (x3.expiresAt === undefined) {
            delete x3.expiresAt;
          }
          if (x3.createdAt === undefined) {
            delete x3.createdAt;
          }
          return x3;
        }
        return x1(x0);
      }
    )({
      status: 'cancelled',
      events: (x4.events ?? []).filter((x9: any) => x9 !== 'paid'),
    }));
  }

  await x2.commit();

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, { count: x1.docs.length }, '$'));
}

export { unit as CancelStaleOrders };
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/index.ts
export * from './CancelStaleOrders.ts';
```
Imports: import { DocumentReference, Timestamp, collection, getDocs, limit, query, where, writeBatch, type Firestore } from 'firebase/firestore';; import type { Auth } from 'firebase/auth';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import { DocumentReference, Filter, Timestamp, type Firestore } from 'firebase-admin/firestore';
Runtime helpers: validateSchema
Kotlin:
```
--- src/main/kotlin/connector/DslDatabaseConnectorFirestoreConnector/CancelStaleOrders.kt
package com.github.primegraph.dsldatabaseconnectorfirestoreconnector.DslDatabaseConnectorFirestoreConnector.connector

import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.jsonElementOfAny
import com.github.primegraph.core.runtime.ktJson

import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.firestore.FirebaseFirestore
import com.google.firebase.firestore.GeoPoint
import kotlinx.coroutines.tasks.await
import kotlinx.serialization.Contextual
import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.booleanOrNull
import kotlinx.serialization.json.decodeFromJsonElement
import kotlinx.serialization.json.doubleOrNull
import kotlinx.serialization.json.encodeToJsonElement
import kotlinx.serialization.json.longOrNull

object CancelStaleOrders {
    /**
     * 
     *
     * @param before
     */
    @Serializable

    data class Input (

        @Contextual @SerialName(value = "before")
        val before: java.time.OffsetDateTime

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): Input =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of Input: every required field at the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroInput(): Input = Input(
        before = java.time.Instant.EPOCH.atOffset(java.time.ZoneOffset.UTC),
    )

    /**
     * 
     *
     * @param count
     */
    @Serializable

    data class Output (

        @SerialName(value = "count")
        val count: kotlin.Long

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): Output =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of Output: every required field at the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroOutput(): Output = Output(count = 0L)

    /**
     * Asserts the JSON wire form of Output against its declared schema. Raises a VALIDATION_FAILED
     * DslError carrying the offending path on the first mismatch.
     */
    internal fun validateOutput(value: JsonElement, path: String = "#") {
        Validators.check1(value, path)
    }

    /**
     * Reports whether the JSON wire form of Output satisfies its declared schema. Asserts exactly
     * what [validateOutput] asserts, by calling it.
     */
    internal fun instanceOfOutput(value: JsonElement): Boolean =
        try {
            validateOutput(value)
            true
        } catch (e: DslThrow) {
            false
        }

    internal object Validators {
        fun check1(value: JsonElement, path: String) {
            if (value !is JsonObject) {
                fail(path, "object", kindOf(value))
            }
            if (!value.containsKey("count")) {
                fail("$path/count", "required", "absent")
            }
            value["count"]?.let { check2(it, "$path/count") }
            for (key in value.keys) {
                if (key !in setOf("count")) {
                    fail("$path/$key", "no additional property", "present")
                }
            }
        }

        fun check2(value: JsonElement, path: String) {
            refuseNonFinite(value, path)
            val number = longOf(value) ?: fail(path, "integer", kindOf(value))
        }

        private fun refuseNonFinite(value: JsonElement, path: String) {
            if (
                value is JsonPrimitive &&
                value !is JsonNull &&
                !value.isString &&
                value.content in setOf("NaN", "Infinity", "-Infinity")
            ) {
                throw DslThrow(
                    DslError(
                        code = "NON_FINITE_NUMBER",
                        payload = path + ": " + value.content + " has no decimal representation",
                    ),
                )
            }
        }

        private fun longOf(value: JsonElement): Long? =
            if (value is JsonPrimitive && value !is JsonNull && !value.isString) {
                value.longOrNull ?: wholeLongOf(value.content)
            } else {
                null
            }

        private fun wholeLongOf(text: String): Long? {
            val number = text.toBigDecimalOrNull()?.stripTrailingZeros() ?: return null
            if (number.scale() > 0) {
                return null
            }
            return kotlin.runCatching { number.longValueExact() }.getOrNull()
        }

        private fun kindOf(value: JsonElement): String = when {
            value is JsonNull -> "null"
            value is JsonObject -> "object"
            value is JsonArray -> "array"
            value is JsonPrimitive && value.isString -> "string"
            else -> "primitive"
        }

        private fun fail(path: String, expected: String, actual: String): Nothing =
            throw DslThrow(
                DslError(
                    code = "VALIDATION_FAILED",
                    payload = mapOf("path" to path, "expected" to expected, "actual" to actual),
                ),
            )

        /**
         * The enum failure, its expectation composed from the allowed member set so
         * the emitted check carries the members as a list rather than one string.
         */
        private fun failEnum(
            path: String,
            allowed: kotlin.collections.Set<String>,
            actual: String,
        ): Nothing =
            fail(path, "enum: " + allowed.joinToString("|"), actual)
    }

    private fun storedPatch(x0: Map<String, Any?>): Map<String, Any?> =
        firestoreWriteData(object {
            fun x1(x2: Any?): Any? {
                val x3 = (x2 as? Map<*, *>)?.toMutableMap() ?: return x2
                if (x3["id"] == null) {
                    x3.remove("id")
                }
                val x4 = x3["id"]
                if (x4 != null) {
                    x3["id"] = firestoreWriteUuid(x4)
                }
                if (x3["customerId"] == null) {
                    x3.remove("customerId")
                }
                val x5 = x3["customerId"]
                if (x5 != null) {
                    x3["customerId"] = firestoreWriteUuid(x5)
                }
                if (x3["status"] == null) {
                    x3.remove("status")
                }
                if (x3["total"] == null) {
                    x3.remove("total")
                }
                if (x3["version"] == null) {
                    x3.remove("version")
                }
                if (x3["events"] == null) {
                    x3.remove("events")
                }
                val x6 = x3["expiresAt"]
                if (x6 != null) {
                    x3["expiresAt"] = firestoreWriteInstant(x6)
                }
                if (x3["createdAt"] == null) {
                    x3.remove("createdAt")
                }
                val x7 = x3["createdAt"]
                if (x7 != null) {
                    x3["createdAt"] = firestoreWriteInstant(x7)
                }
                return x3
            }
        }.x1(writtenRow(object {
            fun x1(x2: Any?): Any? {
                val x3 = (x2 as? Map<*, *>)?.toMutableMap() ?: return x2
                val x4 = x3["expiresAt"]
                if (x4 != null) {
                    x3["expiresAt"] = instantOfMoment(x4)
                }
                val x5 = x3["createdAt"]
                if (x5 != null) {
                    x3["createdAt"] = instantOfMoment(x5)
                }
                return x3
            }
        }.x1(x0))))

    private fun writtenRow(value: Any?): Map<String, Any?> =
        (value as? Map<*, *>)?.entries?.associate { (x1, x2) -> x1.toString() to x2 } ?: emptyMap()

    private fun readRow(x0: Map<String, Any?>): Map<String, Any?> =
        firestoreReadData(object {
            fun x1(x2: Any?): Any? {
                val x3 = (x2 as? Map<*, *>)?.toMutableMap() ?: return x2
                val x4 = x3["status"]
                if (x4 != null) {
                    x3["status"] = firestoreReadReference(x4)
                }
                val x5 = (x3["events"] as? List<*>)?.toMutableList()
                if (x5 != null) {
                    for (x6 in x5.indices) {
                        val x7 = x5[x6]
                        if (x7 != null) {
                            x5[x6] = firestoreReadReference(x7)
                        }
                    }
                    x3["events"] = x5
                }
                val x8 = x3["secretNote"]
                if (x8 != null) {
                    x3["secretNote"] = firestoreReadReference(x8)
                }
                val x9 = x3["placedBy"]
                if (x9 != null) {
                    x3["placedBy"] = firestoreReadReference(x9)
                }
                val x10 = x3["expiresAt"]
                if (x10 != null) {
                    x3["expiresAt"] = firestoreReadInstant(x10)
                }
                val x11 = x3["createdAt"]
                if (x11 != null) {
                    x3["createdAt"] = firestoreReadInstant(x11)
                }
                return x3
            }
        }.x1(x0)).orEmpty()

    fun firestoreReadData(value: Any?): Map<String, Any?>? =
        (value as? Map<*, *>)?.entries?.associate { (k, v) -> k.toString() to v }

    private fun instantOfMoment(value: Any): Any =
        if (value is String) java.time.OffsetDateTime.parse(value) else value

    fun firestoreWriteData(value: Any?): kotlin.collections.Map<kotlin.String, Any?> =
        (value as? kotlin.collections.Map<*, *>)
            ?.entries
            ?.associate { (k, v) -> k.toString() to v }
            ?: kotlin.collections.emptyMap()

    fun firestoreGeoPoint(value: Any?): GeoPoint {
        val fields = jsonElementOfAny(value) as? JsonObject
        fun coordinate(key: kotlin.String): kotlin.Double =
            (fields?.get(key) as? JsonPrimitive)?.takeIf { !it.isString }?.doubleOrNull
                ?: throw DslThrow(DslError("VALIDATION_FAILED", "geoPoint latitude and longitude"))
        return GeoPoint(coordinate("latitude"), coordinate("longitude"))
    }


    private fun boundOf(stored: Any?, value: Any): Any = stored ?: value

    fun firestoreReadInstant(value: Any): Any =
        if (value is com.google.firebase.Timestamp) {
            java.time.Instant.ofEpochSecond(value.seconds, value.nanoseconds.toLong())
                .atOffset(java.time.ZoneOffset.UTC)
        } else {
            value
        }

    fun firestoreReadReference(value: Any): Any =
        if (value is com.google.firebase.firestore.DocumentReference) value.path else value

    fun firestoreWriteInstant(value: Any?): Any? =
        if (value is java.time.OffsetDateTime) {
            value.toInstant().truncatedTo(java.time.temporal.ChronoUnit.MILLIS)
                .let { com.google.firebase.Timestamp(it.epochSecond, it.nano) }
        } else {
            value
        }

    fun firestoreWriteUuid(value: Any?): Any? =
        if (value is java.util.UUID) value.toString() else value

    private fun outputOf(value: Any?): Output =
        outputOfJson(jsonElementOfAny(value))

    private fun outputOfJson(value: JsonElement): Output {
        validateOutput(value)
        return ktJson.decodeFromJsonElement(integralJson(value))
    }

    suspend operator fun invoke(db: FirebaseFirestore, auth: FirebaseAuth, input: Input): Output {
        val x1 = db.collection("ordersV1x0x0XGDBEIyG")
            .whereEqualTo("status", "new")
            .whereLessThan("createdAt", input.before.let { x8 -> boundOf(object {
                fun x1(x2: Any?): Any? {
                    return if (x2 == null) null else firestoreWriteInstant(x2)
                }
            }.x1(object {
                fun x1(x2: Any?): Any? {
                    return if (x2 == null) null else instantOfMoment(x2)
                }
            }.x1(x8)), x8) })
            .limit(500L)
            .get()
            .await()

        val x2 = db.batch()

        for (x3 in x1.documents) {
            val x4 = readRow(x3.data.orEmpty())

            x2.update(x3.reference, storedPatch(mapOf(
                "status" to "cancelled",
                "events" to
                    ((x4["events"] as? List<*>) ?: emptyList<Any?>()).filter { x9 -> x9 != "paid" },
            )))
        }

        x2.commit().await()

        return outputOf(mapOf(
            "count" to x1.documents.size.toLong(),
        ))
    }
}
```
Imports: import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import com.google.firebase.auth.FirebaseAuth; import com.google.firebase.firestore.FirebaseFirestore; import com.google.firebase.firestore.GeoPoint; import kotlinx.coroutines.tasks.await; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.encodeToJsonElement; import kotlinx.serialization.json.longOrNull
Runtime helpers: DslError, DslThrow, integralJson, jsonElementOfAny, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorFirestoreConnector/CancelStaleOrders.swift
import FirebaseAuth
import FirebaseFirestore
import Foundation
import PrimeGraphCore
import Runtime

public enum CancelStaleOrders {
    public struct Input: Codable, Hashable, Sendable {

        // One reading of a moment, wherever the declared shape puts it: a moment
        // arrives in its own type from a store that keeps instants natively, and as
        // RFC 3339 text from a producer that wrote the same instant as text.
        // Neither is a mismatch; anything else raises.
        private struct InstantWire: Codable, Hashable {
            let value: Date

            init(_ value: Date) {
                self.value = value
            }

            init(from decoder: Decoder) throws {
                let container = try decoder.singleValueContainer()
                if let instant = try? container.decode(Date.self) {
                    self.value = instant
                    return
                }
                let text = try container.decode(String.self)
                guard let instant = Runtime.parseInstant(text) else {
                    throw DecodingError.dataCorruptedError(
                        in: container,
                        debugDescription: "expected format date-time"
                    )
                }
                self.value = instant
            }

            func encode(to encoder: Encoder) throws {
                var container = encoder.singleValueContainer()
                try container.encode(value)
            }
        }

        public var before: Date

        public init(before: Date) {
            self.before = before
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case before
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(InstantWire(before), forKey: .before)
        }

        // Decodable protocol methods

        public init(from decoder: Decoder) throws {
            let container = try decoder.container(keyedBy: CodingKeys.self)
            before = try container.decode(InstantWire.self, forKey: .before).value
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            before: Date(timeIntervalSince1970: 0)
        )
    }

    public struct Output: Codable, Hashable, Sendable {

        public var count: Int64

        public init(count: Int64) {
            self.count = count
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case count
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(count, forKey: .count)
        }
    }

    /// The zero value of Output: every required field at the zero of its own type, every
    /// optional field absent.
    public static func OutputZero() -> Output {
        return Output(
            count: 0
        )
    }

    private enum Validators {
        static func check1(_ value: Any?, _ path: String) throws {
            guard let x1 = value as? [String: Any] else {
                throw Runtime.validationError(
                    path: path,
                    expected: "object",
                    actual: Runtime.jsonTypeName(value)
                )
            }
            if x1["count"] == nil {
                throw Runtime.validationError(
                    path: path + "/count",
                    expected: "required property",
                    actual: "missing"
                )
            }
            for (x2, _) in x1 where !["count"].contains(x2) {
                throw Runtime.validationError(
                    path: path + "/" + x2,
                    expected: "no additional properties",
                    actual: "unexpected property"
                )
            }
            if let x3 = x1["count"] {
                try check2(x3, path + "/count")
            }
        }

        static func check2(_ value: Any?, _ path: String) throws {
            try Runtime.refuseNonFinite(value, path)
            guard Runtime.isJsonInteger(value) else {
                throw Runtime.validationError(
                    path: path,
                    expected: "integer",
                    actual: Runtime.jsonTypeName(value)
                )
            }
        }
    }

    private static func storedRow(_ x0: [String: Any]) -> [String: Any] {
        return firestoreWriteData({ (x0: Any) -> Any in
            func x1(_ x2: Any) -> Any {
                guard var x3 = x2 as? [String: Any] else {
                    return x2
                }
                if let x4 = x3["id"], !(x4 is NSNull) {
                    x3["id"] = firestoreWriteUuid(x4)
                }
                if let x5 = x3["customerId"], !(x5 is NSNull) {
                    x3["customerId"] = firestoreWriteUuid(x5)
                }
                if x3["version"] is NSNull {
                    x3.removeValue(forKey: "version")
                }
                if x3["events"] is NSNull {
                    x3.removeValue(forKey: "events")
                }
                return x3
            }
            return x1(x0)
        }(firestoreData(({ (x0: Any) -> Any in
            func x1(_ x2: Any) -> Any {
                guard var x3 = x2 as? [String: Any] else {
                    return x2
                }
                if let x4 = x3["expiresAt"], !(x4 is NSNull) {
                    x3["expiresAt"] = Self.instantOfMoment(x4)
                }
                if let x5 = x3["createdAt"], !(x5 is NSNull) {
                    x3["createdAt"] = Self.instantOfMoment(x5)
                }
                return x3
            }
            return x1(x0)
        }(x0)) as? [String: Any] ?? x0)))
    }

    private static func readRow(_ x0: [String: Any]) -> [String: Any] {
        return firestoreReadData({ (x0: Any) -> Any in
            func x1(_ x2: Any) -> Any {
                guard var x3 = x2 as? [String: Any] else {
                    return x2
                }
                if let x4 = x3["status"], !(x4 is NSNull) {
                    x3["status"] = firestoreReadReference(x4)
                }
                if var x5 = x3["events"] as? [Any] {
                    for x6 in x5.indices {
                        let x7 = x5[x6]
                        if !(x7 is NSNull) {
                            x5[x6] = firestoreReadReference(x7)
                        }
                    }
                    x3["events"] = x5
                }
                if let x8 = x3["secretNote"], !(x8 is NSNull) {
                    x3["secretNote"] = firestoreReadReference(x8)
                }
                if let x9 = x3["placedBy"], !(x9 is NSNull) {
                    x3["placedBy"] = firestoreReadReference(x9)
                }
                if let x10 = x3["expiresAt"], !(x10 is NSNull) {
                    x3["expiresAt"] = firestoreReadInstant(x10)
                }
                if let x11 = x3["createdAt"], !(x11 is NSNull) {
                    x3["createdAt"] = firestoreReadInstant(x11)
                }
                return x3
            }
            return x1(x0)
        }(x0))
    }

    private static func instantOfMoment(_ value: Any) -> Any {
        if let x1 = value as? String {
            return (Date(
                timeIntervalSince1970: Double((try? Runtime.parseTime(x1, "ISO")) ?? 0) / 1000.0
            ))
        }

        return value
    }

    private static func outputOf(_ value: Any?) throws -> Output {
        let x0 = value ?? NSNull()

        try Validators.check1(x0, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: x0,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(
        db: Firestore,
        auth: Auth,
        input: Input
    ) async throws -> Output {
        let x1 = try await db.collection("ordersV1x0x0XGDBEIyG")
            .whereField("status", isEqualTo: "new")
            .whereField("createdAt", isLessThan: firestoreQueryValue({ (x0: Any) -> Any in
                func x1(_ x2: Any) -> Any {
                    return x2 is NSNull ? x2 : Self.instantOfMoment(x2)
                }
                return x1(x0)
            }(input.before)))
            .limit(to: Int(500))
            .getDocuments()

        let x2 = db.batch()

        for x3 in x1.documents {
            let x4 = Self.readRow(x3.data())

            x2.updateData(storedRow(
                ([
                    "status": "cancelled",
                    "events": ((x4["events"] as? [String]) ?? []).filter { x9 in x9 != "paid" },
                ] as [String: Any?]).compactMapValues { $0 }
            ), forDocument: x3.reference)
        }

        try await x2.commit()

        return try outputOf([
            "count": x1.documents.count,
        ])
    }
}
```
Imports: import FirebaseAuth; import FirebaseFirestore; import Foundation; import PrimeGraphCore; import Runtime
Runtime helpers: isJsonInteger, jsonDecoder, jsonTypeName, parseInstant, parseTime, refuseNonFinite, validationError
Go:
```
--- connector/DslDatabaseConnectorFirestoreConnector/server/cancelstaleorders.go
package server

import (
	"cloud.google.com/go/firestore"
	"context"
	"encoding/json"
	"github.com/primegraph/dsldatabaseconnectorfirestoreconnector/runtime"
	"maps"
	"slices"
	"time"
)

func CancelStaleOrders(
	ctx context.Context,
	db *firestore.Client,
	input struct {
		Before time.Time `json:"before" firestore:"before"`
	},
) (
	output struct {
		Count int64 `json:"count" firestore:"count"`
	},
	err error,
) {
	x1q := db.Collection("ordersV1x0x0XGDBEIyG").Query
	x1q = x1q.Where("status", "==", "new")
	x1q = x1q.Where("createdAt", "<", input.Before)
	x1q = x1q.Limit(int(500))

	var x1 []*firestore.DocumentSnapshot
	x1, err = x1q.Documents(ctx).GetAll()
	if err != nil {
		return
	}

	err = db.RunTransaction(ctx, func(ctx context.Context, x2 *firestore.Transaction) error {
		for _, x3 := range x1 {
			x4 := func(x0 any) any {
				var x1 func(any) any
				x1 = func(x2 any) any {
					x3, ok := x2.(map[string]any)
					if !ok {
						return x2
					}
					x3 = maps.Clone(x3)
					if x4 := x3["status"]; x4 != nil {
						x3["status"] = runtime.FirestoreReadReference(x4)
					}
					if x5, ok := x3["events"].([]any); ok {
						x5 = slices.Clone(x5)
						for x6 := range x5 {
							if x7 := x5[x6]; x7 != nil {
								x5[x6] = runtime.FirestoreReadReference(x7)
							}
						}
						x3["events"] = x5
					}
					if x8 := x3["secretNote"]; x8 != nil {
						x3["secretNote"] = runtime.FirestoreReadReference(x8)
					}
					if x9 := x3["placedBy"]; x9 != nil {
						x3["placedBy"] = runtime.FirestoreReadReference(x9)
					}
					return x3
				}
				return x1(x0)
			}(x3.Data()).(map[string]any)

			x42, _ := x4["events"].([]any)
			x43 := make([]any, 0, len(x42))

			for _, x9 := range x42 {
				if x9 != "paid" {
					x43 = append(x43, x9)
				}
			}

			x5 := x2.Set(x3.Ref, func(x0 any) any {
				var x1 func(any) any
				x1 = func(x2 any) any {
					var x3 map[string]any
					switch x3v := x2.(type) {
					case map[string]any:
						x3 = maps.Clone(x3v)
					default:
						return x2
					}
					if x3["id"] == nil {
						delete(x3, "id")
					}
					if x3["customerId"] == nil {
						delete(x3, "customerId")
					}
					if x3["status"] == nil {
						delete(x3, "status")
					}
					if x3["total"] == nil {
						delete(x3, "total")
					}
					if x3["version"] == nil {
						delete(x3, "version")
					}
					if x3["events"] == nil {
						delete(x3, "events")
					}
					if x3["createdAt"] == nil {
						delete(x3, "createdAt")
					}
					return x3
				}
				return x1(x0)
			}(map[string]any{
				"status": "cancelled",
				"events": x43,
			}), firestore.MergeAll)

			if x5 != nil {
				return x5
			}
		}

		return nil
	})
	if err != nil {
		return
	}

	x8 := map[string]any{
		"count": len(x1),
	}

	err = runtime.ValidateValue(x8, &runtime.SchemaSet{
		Root: &runtime.Schema{
			Type:     "object",
			Closed:   true,
			Required: []string{"count"},
			Properties: map[string]*runtime.Schema{
				"count": {Type: "integer"},
			},
		},
	})
	if err != nil {
		return
	}

	{
		r1 := x8
		var r2 []byte
		r2, err = json.Marshal(r1)
		if err != nil {
			return
		}
		err = json.Unmarshal(r2, &output)
		if err != nil {
			return
		}
	}

	return
}
```
Imports: import "cloud.google.com/go/firestore"; import "context"; import "encoding/json"; import "github.com/primegraph/dsldatabaseconnectorfirestoreconnector/runtime"; import "maps"; import "slices"; import "time"
Runtime helpers: FirestoreReadReference, Schema, SchemaSet, ValidateValue
Python:
```
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/__init__.py
from .units.cancel_stale_orders import CancelStaleOrders
...
    'CancelStaleOrders',
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/units/cancel_stale_orders.py
# mypy: disable-error-code="import-untyped"

from __future__ import annotations

from datetime import datetime, timezone
import json

from typing import Annotated, Any, ClassVar, Dict, List, Optional

from pydantic import BaseModel, BeforeValidator, ConfigDict, PlainSerializer, StrictInt

from firebase_admin import firestore
from primegraph_core import instant_text, instant_value, whole_int
from primegraph_dsldatabaseconnectorfirestoreconnector import runtime
from typing_extensions import Self
import pprint

__all__ = ['CancelStaleOrders']


class Validators:
    class Check1(BaseModel):
        model_config = ConfigDict(extra='forbid')
        count: Annotated[StrictInt, BeforeValidator(whole_int)]


def _firestore_read1(x1: Any) -> Any:
    if not isinstance(x1, dict):
        return x1
    x2 = dict(x1)
    x3 = x2.get("status")
    if x3 is not None:
        x2["status"] = runtime.firestore_read_reference(x3)
    x4 = x2.get("events")
    if isinstance(x4, list):
        x4 = list(x4)
        for x5 in range(len(x4)):
            x6 = x4[x5]
            if x6 is not None:
                x4[x5] = runtime.firestore_read_reference(x6)
        x2["events"] = x4
    x7 = x2.get("secretNote")
    if x7 is not None:
        x2["secretNote"] = runtime.firestore_read_reference(x7)
    x8 = x2.get("placedBy")
    if x8 is not None:
        x2["placedBy"] = runtime.firestore_read_reference(x8)
    return x2


def _firestore_write2(x1: Any) -> Any:
    if not isinstance(x1, dict):
        return x1
    x2 = dict(x1)
    if x2.get("id") is None:
        x2.pop("id", None)
    if x2.get("customerId") is None:
        x2.pop("customerId", None)
    if x2.get("status") is None:
        x2.pop("status", None)
    if x2.get("total") is None:
        x2.pop("total", None)
    if x2.get("version") is None:
        x2.pop("version", None)
    if x2.get("events") is None:
        x2.pop("events", None)
    if x2.get("createdAt") is None:
        x2.pop("createdAt", None)
    return x2


class Input(BaseModel):
    """
    Input
    """
    before: Annotated[
        datetime,
        BeforeValidator(instant_value),
        PlainSerializer(instant_text, return_type=str, when_used="json"),
    ]
    __properties: ClassVar[List[str]] = ["before"]

    model_config = ConfigDict(
        populate_by_name=True,
        validate_assignment=True,
        protected_namespaces=(),
        allow_inf_nan=False,
        extra='forbid',
    )


    def to_str(self) -> str:
        """Returns the string representation of the model using alias"""
        return pprint.pformat(self.model_dump(by_alias=True))

    def to_json(self) -> str:
        """Returns the JSON representation of the model using alias"""
        return json.dumps(self.model_dump(mode="json", by_alias=True))

    @classmethod
    def from_json(cls, json_str: str) -> Optional[Self]:
        """Create an instance of Input from a JSON string"""
        def _reject_json_constant(name: str) -> Any:
            raise ValueError("JSON does not state " + name)
        return cls.from_dict(json.loads(json_str, parse_constant=_reject_json_constant))

    def to_dict(self, mode: str = "python") -> Dict[str, Any]:
        """Return the dictionary representation of the model using alias."""
        return self.model_dump(by_alias=True, mode=mode)

    @classmethod
    def from_dict(cls, obj: Optional[Dict[str, Any]]) -> Optional[Self]:
        """Create an instance of Input from a dict"""
        if obj is None:
            return None

        if not isinstance(obj, dict):
            return cls.model_validate(obj)

        _obj = cls.model_validate({
            "before": obj.get("before")
        })
        return _obj

    @classmethod
    def validate_value(cls, obj: Any) -> Self:
        """Validate a raw value against the Input schema"""
        return cls.model_validate(obj)

    @classmethod
    def is_valid(cls, obj: Any) -> bool:
        """Check whether a raw value satisfies the Input schema"""
        try:
            cls.validate_value(obj)
        except (ValueError, TypeError):
            return False
        return True


def _zero_input() -> Input:
    """The zero value of Input.

    Every required field at the zero of its own type, every optional field
    absent.
    """
    return Input(
        before=datetime(1970, 1, 1, tzinfo=timezone.utc),
    )


class Output(BaseModel):
    """
    Output
    """
    count: Annotated[StrictInt, BeforeValidator(whole_int)]
    __properties: ClassVar[List[str]] = ["count"]

    model_config = ConfigDict(
        populate_by_name=True,
        validate_assignment=True,
        protected_namespaces=(),
        allow_inf_nan=False,
        extra='forbid',
    )


    def to_str(self) -> str:
        """Returns the string representation of the model using alias"""
        return pprint.pformat(self.model_dump(by_alias=True))

    def to_json(self) -> str:
        """Returns the JSON representation of the model using alias"""
        return json.dumps(self.model_dump(mode="json", by_alias=True))

    @classmethod
    def from_json(cls, json_str: str) -> Optional[Self]:
        """Create an instance of Output from a JSON string"""
        def _reject_json_constant(name: str) -> Any:
            raise ValueError("JSON does not state " + name)
        return cls.from_dict(json.loads(json_str, parse_constant=_reject_json_constant))

    def to_dict(self, mode: str = "python") -> Dict[str, Any]:
        """Return the dictionary representation of the model using alias."""
        return self.model_dump(by_alias=True, mode=mode)

    @classmethod
    def from_dict(cls, obj: Optional[Dict[str, Any]]) -> Optional[Self]:
        """Create an instance of Output from a dict"""
        if obj is None:
            return None

        if not isinstance(obj, dict):
            return cls.model_validate(obj)

        _obj = cls.model_validate({
            "count": obj.get("count")
        })
        return _obj

    @classmethod
    def validate_value(cls, obj: Any) -> Self:
        """Validate a raw value against the Output schema"""
        return cls.model_validate(obj)

    @classmethod
    def is_valid(cls, obj: Any) -> bool:
        """Check whether a raw value satisfies the Output schema"""
        try:
            cls.validate_value(obj)
        except (ValueError, TypeError):
            return False
        return True


def _zero_output() -> Output:
    """The zero value of Output.

    Every required field at the zero of its own type, every optional field
    absent.
    """
    return Output(
        count=0,
    )


async def CancelStaleOrders(db: firestore.Client, input: Input) -> Output:
    x1q = db.collection("ordersV1x0x0XGDBEIyG")
    x1q = x1q.where("status", "==", "new")
    x1q = x1q.where("createdAt", "<", input.before)
    x1q = x1q.limit(int(500))

    x1 = list(x1q.stream())

    x2 = db.batch()

    for x3 in x1:
        x4 = _firestore_read1(x3.to_dict())

        x2.update(x3.reference, _firestore_write2({
            "status": "cancelled",
            "events": [x9 for x9 in x4.get("events", []) if x9 != "paid"],
        }))

    x2.commit()

    return Output.validate_value(runtime.validate_schema(Validators.Check1, {"count": len(x1)}))
```
Imports: from .units.cancel_stale_orders import CancelStaleOrders; from __future__ import annotations; from datetime import datetime, timezone; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional; from pydantic import BaseModel, BeforeValidator, ConfigDict, PlainSerializer, StrictInt; from firebase_admin import firestore; from primegraph_core import instant_text, instant_value, whole_int; from primegraph_dsldatabaseconnectorfirestoreconnector import runtime; from typing_extensions import Self; import pprint
Runtime helpers: firestore_read_reference, validate_schema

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

