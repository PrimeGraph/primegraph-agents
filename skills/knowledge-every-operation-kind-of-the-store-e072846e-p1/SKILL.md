---
name: knowledge-every-operation-kind-of-the-store-e072846e-p1
description: "Reference text the PrimeGraph agents load at their start; it is never invoked by hand."
user-invocable: false
---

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
##### operation.firestore.delete (DeleteOrder (dsl-database-connector-firestore))
DSL:
```
DeleteOrder:
  kind: delete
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
  where: null
  limit: null
```
TypeScript:
```
--- src/connector/DslDatabaseConnectorFirestoreConnector/client/DeleteOrder.ts
import {
  DocumentReference,
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDoc,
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

async function unit(db: Firestore, auth: Auth, input: Input): Promise<Output | null> {
  const x0 = doc(collection(db, 'ordersV1x0x0XGDBEIyG'), String(input.orderId.toLowerCase()));
  const x1 = await getDoc(x0);
  const x2 = readRow(x1.data());

  if (x2 === undefined) {
    return null;
  }

  await deleteDoc(x0);

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x2, '$'));
}

export { unit as DeleteOrder };
--- src/connector/DslDatabaseConnectorFirestoreConnector/client/index.ts
export * from './DeleteOrder.ts';
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/DeleteOrder.ts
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

async function unit(db: Firestore, input: Input): Promise<Output | null> {
  const x0 = db.collection('ordersV1x0x0XGDBEIyG').doc(String(input.orderId.toLowerCase()));
  const x1 = await x0.get();
  const x2 = readRow(x1.data());

  if (x2 === undefined) {
    return null;
  }

  await x0.delete();

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x2, '$'));
}

export { unit as DeleteOrder };
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/index.ts
export * from './DeleteOrder.ts';
```
Imports: import { DocumentReference, Timestamp, collection, deleteDoc, doc, getDoc, type Firestore } from 'firebase/firestore';; import type { Auth } from 'firebase/auth';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import { DocumentReference, Timestamp, type Firestore } from 'firebase-admin/firestore';
Runtime helpers: validateSchema
Kotlin:
```
--- src/main/kotlin/connector/DslDatabaseConnectorFirestoreConnector/DeleteOrder.kt
package com.github.primegraph.dsldatabaseconnectorfirestoreconnector.DslDatabaseConnectorFirestoreConnector.connector

import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.jsonElementOfAny
import com.github.primegraph.core.runtime.ktJson

import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.firestore.FirebaseFirestore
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

object DeleteOrder {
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
        val x0 = db.collection("ordersV1x0x0XGDBEIyG").document(input.orderId.toString())
        val x1 = x0.get().await()

        if (!x1.exists()) {
            return outputOf(null)
        }

        val x2 = readRow(x1.data.orEmpty())

        x0.delete().await()

        return outputOf(x2)
    }
}
```
Imports: import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import com.google.firebase.auth.FirebaseAuth; import com.google.firebase.firestore.FirebaseFirestore; import kotlinx.coroutines.tasks.await; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.longOrNull
Runtime helpers: DslError, DslThrow, integralJson, jsonElementOfAny, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorFirestoreConnector/DeleteOrder.swift
import FirebaseAuth
import FirebaseFirestore
import Foundation
import PrimeGraphCore
import Runtime

public enum DeleteOrder {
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
        let x0 = db.collection("ordersV1x0x0XGDBEIyG").document(keyOf(input.orderId))
        let x1 = try await x0.getDocument()

        if !x1.exists {
            return try outputOf(nil)
        }

        let x2 = Self.readRow(x1.data() ?? [:])

        try await x0.delete()

        return try outputOf(x2)
    }
}
```
Imports: import FirebaseAuth; import FirebaseFirestore; import Foundation; import PrimeGraphCore; import Runtime
Runtime helpers: formatTime, jsonDecoder, jsonTypeName, validationError
Go:
```
--- connector/DslDatabaseConnectorFirestoreConnector/server/deleteorder.go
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

func DeleteOrder(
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

	_, err = x0.Delete(ctx)
	if err != nil {
		return
	}

	err = runtime.ValidateValue(x2, &runtime.SchemaSet{
		Root: &runtime.Schema{Type: "object"},
	})
	if err != nil {
		return
	}

	{
		r1 := x2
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
from .units.delete_order import DeleteOrder
...
    'DeleteOrder',
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/units/delete_order.py
# mypy: disable-error-code="import-untyped"

from __future__ import annotations

import json

from typing import Annotated, Any, ClassVar, Dict, List, Optional

from pydantic import BaseModel, ConfigDict, Field, StrictStr, StringConstraints, TypeAdapter

from firebase_admin import firestore
from primegraph_dsldatabaseconnectorfirestoreconnector import runtime
from typing_extensions import Self
import pprint

__all__ = ['DeleteOrder']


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


async def DeleteOrder(db: firestore.Client, input: Input) -> Optional[Output]:
    x0 = db.collection("ordersV1x0x0XGDBEIyG").document(str(input.order_id))
    x1 = x0.get()

    if not x1.exists:
        return None

    x2 = _firestore_read1(x1.to_dict())

    x0.delete()

    return _validate_output(runtime.validate_schema(Dict[str, Any], x2))
```
Imports: from .units.delete_order import DeleteOrder; from __future__ import annotations; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional; from pydantic import BaseModel, ConfigDict, Field, StrictStr, StringConstraints, TypeAdapter; from firebase_admin import firestore; from primegraph_dsldatabaseconnectorfirestoreconnector import runtime; from typing_extensions import Self; import pprint
Runtime helpers: firestore_read_reference, validate_schema
##### operation.firestore.delete (RemoveOrderTag (dsl-database-connector-firestore))
DSL:
```
RemoveOrderTag:
  kind: delete
  target: dsl-database-entity-firestore.yaml#/OrderTags
  input:
    kind: internal
    schema:
      type: object
      required:
        - orderId
        - tagId
      properties:
        orderId:
          type: string
          format: uuid
        tagId:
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
      - field: orderId
        op: eq
        value: ${input.orderId}
      - field: tagId
        op: eq
        value: ${input.tagId}
  limit: '1'
```
TypeScript:
```
--- src/connector/DslDatabaseConnectorFirestoreConnector/client/RemoveOrderTag.ts
import {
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
   * @type {string}
   * @memberof Input
   */
  orderId: string;
  /**
   * @type {string}
   * @memberof Input
   */
  tagId: string;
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
    'tagId': ((json['tagId']).toLowerCase()),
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
    'tagId': ((value['tagId']).toLowerCase()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    orderId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    tagId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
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
    tagId: "00000000-0000-0000-0000-000000000000",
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

async function unit(db: Firestore, auth: Auth, input: Input): Promise<Output> {
  const x1 = await getDocs(
    query(
      collection(db, 'orderTagsV1x0x0XGDBEIyG'),
      where('orderId', '==', input.orderId.toLowerCase()),
      where('tagId', '==', input.tagId.toLowerCase()),
      limit(Number(1)),
    ),
  );

  const x2 = writeBatch(db);

  for (const x3 of x1.docs) {
    x2.delete(x3.ref);
  }

  await x2.commit();

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, { count: x1.docs.length }, '$'));
}

export { unit as RemoveOrderTag };
--- src/connector/DslDatabaseConnectorFirestoreConnector/client/index.ts
export * from './RemoveOrderTag.ts';
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/RemoveOrderTag.ts
import { Filter, type Firestore } from 'firebase-admin/firestore';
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
  /**
   * @type {string}
   * @memberof Input
   */
  tagId: string;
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
    'tagId': ((json['tagId']).toLowerCase()),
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
    'tagId': ((value['tagId']).toLowerCase()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    orderId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    tagId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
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
    tagId: "00000000-0000-0000-0000-000000000000",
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

async function unit(db: Firestore, input: Input): Promise<Output> {
  const x1 = await db.collection('orderTagsV1x0x0XGDBEIyG')
    .where(Filter.where('orderId', '==', input.orderId.toLowerCase()))
    .where(Filter.where('tagId', '==', input.tagId.toLowerCase()))
    .limit(Number(1))
    .get();

  const x2 = db.batch();

  for (const x3 of x1.docs) {
    x2.delete(x3.ref);
  }

  await x2.commit();

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, { count: x1.docs.length }, '$'));
}

export { unit as RemoveOrderTag };
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/index.ts
export * from './RemoveOrderTag.ts';
```
Imports: import { collection, getDocs, limit, query, where, writeBatch, type Firestore } from 'firebase/firestore';; import type { Auth } from 'firebase/auth';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import { Filter, type Firestore } from 'firebase-admin/firestore';
Runtime helpers: validateSchema
Kotlin:
```
--- src/main/kotlin/connector/DslDatabaseConnectorFirestoreConnector/RemoveOrderTag.kt
package com.github.primegraph.dsldatabaseconnectorfirestoreconnector.DslDatabaseConnectorFirestoreConnector.connector

import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.jsonElementOfAny
import com.github.primegraph.core.runtime.ktJson

import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.firestore.FirebaseFirestore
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
import kotlinx.serialization.json.decodeFromJsonElement
import kotlinx.serialization.json.longOrNull

object RemoveOrderTag {
    /**
     * 
     *
     * @param orderId
     * @param tagId
     */
    @Serializable

    data class Input (

        @Contextual @SerialName(value = "orderId")
        val orderId: java.util.UUID,

        @Contextual @SerialName(value = "tagId")
        val tagId: java.util.UUID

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
        orderId = java.util.UUID(0L, 0L),
        tagId = java.util.UUID(0L, 0L),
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

    private fun outputOf(value: Any?): Output =
        outputOfJson(jsonElementOfAny(value))

    private fun outputOfJson(value: JsonElement): Output {
        validateOutput(value)
        return ktJson.decodeFromJsonElement(integralJson(value))
    }

    suspend operator fun invoke(db: FirebaseFirestore, auth: FirebaseAuth, input: Input): Output {
        val x1 = db.collection("orderTagsV1x0x0XGDBEIyG")
            .whereEqualTo("orderId", input.orderId.toString())
            .whereEqualTo("tagId", input.tagId.toString())
            .limit(1L)
            .get()
            .await()

        val x2 = db.batch()

        for (x3 in x1.documents) {
            x2.delete(x3.reference)
        }

        x2.commit().await()

        return outputOf(mapOf(
            "count" to x1.documents.size.toLong(),
        ))
    }
}
```
Imports: import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import com.google.firebase.auth.FirebaseAuth; import com.google.firebase.firestore.FirebaseFirestore; import kotlinx.coroutines.tasks.await; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.longOrNull
Runtime helpers: DslError, DslThrow, integralJson, jsonElementOfAny, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorFirestoreConnector/RemoveOrderTag.swift
import FirebaseAuth
import FirebaseFirestore
import Foundation
import PrimeGraphCore
import Runtime

public enum RemoveOrderTag {
    public struct Input: Codable, Hashable, Sendable {

        public var orderId: UUID
        public var tagId: UUID

        public init(orderId: UUID, tagId: UUID) {
            self.orderId = orderId
            self.tagId = tagId
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case orderId
            case tagId
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(orderId.uuidString.lowercased(), forKey: .orderId)
            try container.encode(tagId.uuidString.lowercased(), forKey: .tagId)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            orderId: UUID(uuid: (0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0)),
            tagId: UUID(uuid: (0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0))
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
        let x1 = try await db.collection("orderTagsV1x0x0XGDBEIyG")
            .whereField("orderId", isEqualTo: input.orderId.uuidString.lowercased())
            .whereField("tagId", isEqualTo: input.tagId.uuidString.lowercased())
            .limit(to: Int(1))
            .getDocuments()

        let x2 = db.batch()

        for x3 in x1.documents {
            x2.deleteDocument(x3.reference)
        }

        try await x2.commit()

        return try outputOf([
            "count": x1.documents.count,
        ])
    }
}
```
Imports: import FirebaseAuth; import FirebaseFirestore; import Foundation; import PrimeGraphCore; import Runtime
Runtime helpers: isJsonInteger, jsonDecoder, jsonTypeName, refuseNonFinite, validationError
Go:
```
--- connector/DslDatabaseConnectorFirestoreConnector/server/removeordertag.go
package server

import (
	"cloud.google.com/go/firestore"
	"context"
	"encoding/json"
	"github.com/primegraph/dsldatabaseconnectorfirestoreconnector/runtime"
	"strings"
)

func RemoveOrderTag(
	ctx context.Context,
	db *firestore.Client,
	input struct {
		OrderId string `json:"orderId" firestore:"orderId"`
		TagId   string `json:"tagId" firestore:"tagId"`
	},
) (
	output struct {
		Count int64 `json:"count" firestore:"count"`
	},
	err error,
) {
	x1q := db.Collection("orderTagsV1x0x0XGDBEIyG").Query
	x1q = x1q.Where("orderId", "==", strings.ToLower(input.OrderId))
	x1q = x1q.Where("tagId", "==", strings.ToLower(input.TagId))
	x1q = x1q.Limit(int(1))

	var x1 []*firestore.DocumentSnapshot
	x1, err = x1q.Documents(ctx).GetAll()
	if err != nil {
		return
	}

	err = db.RunTransaction(ctx, func(ctx context.Context, x2 *firestore.Transaction) error {
		for _, x3 := range x1 {
			x4 := x2.Delete(x3.Ref)

			if x4 != nil {
				return x4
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
Imports: import "cloud.google.com/go/firestore"; import "context"; import "encoding/json"; import "github.com/primegraph/dsldatabaseconnectorfirestoreconnector/runtime"; import "strings"
Runtime helpers: Schema, SchemaSet, ValidateValue
Python:
```
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/__init__.py
from .units.remove_order_tag import RemoveOrderTag
...
    'RemoveOrderTag',
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/units/remove_order_tag.py
# mypy: disable-error-code="import-untyped"

from __future__ import annotations

import json

from typing import Annotated, Any, ClassVar, Dict, List, Optional

from pydantic import (
    BaseModel,
    BeforeValidator,
    ConfigDict,
    Field,
    StrictInt,
    StrictStr,
    StringConstraints,
)

from firebase_admin import firestore
from primegraph_core import whole_int
from primegraph_dsldatabaseconnectorfirestoreconnector import runtime
from typing_extensions import Self
import pprint

__all__ = ['RemoveOrderTag']


class Validators:
    class Check1(BaseModel):
        model_config = ConfigDict(extra='forbid')
        count: Annotated[StrictInt, BeforeValidator(whole_int)]


class Input(BaseModel):
    """
    Input
    """
    order_id: Annotated[StrictStr, StringConstraints(to_lower=True)] = Field(
        ...,
        validation_alias="orderId",
        serialization_alias="orderId",
    )
    tag_id: Annotated[StrictStr, StringConstraints(to_lower=True)] = Field(
        ...,
        validation_alias="tagId",
        serialization_alias="tagId",
    )
    __properties: ClassVar[List[str]] = ["orderId", "tagId"]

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
            "orderId": obj.get("orderId"),
            "tagId": obj.get("tagId")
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
        tag_id="00000000-0000-0000-0000-000000000000",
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


async def RemoveOrderTag(db: firestore.Client, input: Input) -> Output:
    x1q = db.collection("orderTagsV1x0x0XGDBEIyG")
    x1q = x1q.where("orderId", "==", input.order_id)
    x1q = x1q.where("tagId", "==", input.tag_id)
    x1q = x1q.limit(int(1))

    x1 = list(x1q.stream())

    x2 = db.batch()

    for x3 in x1:
        x2.delete(x3.reference)

    x2.commit()

    return Output.validate_value(runtime.validate_schema(Validators.Check1, {"count": len(x1)}))
```
Imports: from .units.remove_order_tag import RemoveOrderTag; from __future__ import annotations; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional; from pydantic import (; from firebase_admin import firestore; from primegraph_core import whole_int; from primegraph_dsldatabaseconnectorfirestoreconnector import runtime; from typing_extensions import Self; import pprint
Runtime helpers: validate_schema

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

Firestore does not run `sql`, `search`: a connector on it never holds them.
