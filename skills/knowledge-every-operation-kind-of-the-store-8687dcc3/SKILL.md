---
name: knowledge-every-operation-kind-of-the-store-8687dcc3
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

function wireOf(
  value: unknown,
  dates: readonly (readonly string[])[] = [],
  path: readonly string[] = [],
): unknown {
  if (value instanceof Timestamp) {
    return wireInstant(value.toDate(), dates, path);
  }
  if (value instanceof Date) {
    return wireInstant(value, dates, path);
  }
  if (Array.isArray(value)) {
    return value.map((item) => wireOf(item, dates, [...path, '[]']));
  }
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, wireOf(item, dates, [...path, key])]),
    );
  }
  return value;
}

function wireInstant(
  value: Date,
  dates: readonly (readonly string[])[],
  path: readonly string[],
): string {
  const day = dates.some(
    (date) =>
      date.length === path.length &&
      date.every((segment, at) => segment === '*' || segment === path[at]),
  );
  return day ? value.toISOString().substring(0, 10) : value.toISOString();
}

export async function GetOrder(db: Firestore, auth: Auth, input: Input): Promise<Output | null> {
  const x1 = await getDoc(doc(collection(db, 'ordersV1x0x0XGDBEIyG'), String(input.orderId.toLowerCase())));
  const x2 = x1.data();

  if (x2 === undefined) {
    return null;
  }

  const x20 = await getDoc(doc(collection(db, 'customersV1x0x0XGDBEIyG'), String(x2.customerId)));
  const x21 = x20.data() ?? null;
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
  const x24 = x23.docs.map((x9) => x9.data());

  return OutputValidate(wireOf({
    ...x2,
    customer: x22,
    lines: x24,
  }));
}
--- src/connector/DslDatabaseConnectorFirestoreConnector/client/index.ts
export * from './GetOrder.ts';
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/GetOrder.ts
import { Timestamp, type Firestore } from 'firebase-admin/firestore';
import { z } from 'zod';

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

function wireOf(
  value: unknown,
  dates: readonly (readonly string[])[] = [],
  path: readonly string[] = [],
): unknown {
  if (value instanceof Timestamp) {
    return wireInstant(value.toDate(), dates, path);
  }
  if (value instanceof Date) {
    return wireInstant(value, dates, path);
  }
  if (Array.isArray(value)) {
    return value.map((item) => wireOf(item, dates, [...path, '[]']));
  }
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, wireOf(item, dates, [...path, key])]),
    );
  }
  return value;
}

function wireInstant(
  value: Date,
  dates: readonly (readonly string[])[],
  path: readonly string[],
): string {
  const day = dates.some(
    (date) =>
      date.length === path.length &&
      date.every((segment, at) => segment === '*' || segment === path[at]),
  );
  return day ? value.toISOString().substring(0, 10) : value.toISOString();
}

export async function GetOrder(db: Firestore, input: Input): Promise<Output | null> {
  const x1 = await db.collection('ordersV1x0x0XGDBEIyG').doc(String(input.orderId.toLowerCase())).get();
  const x2 = x1.data();

  if (x2 === undefined) {
    return null;
  }

  const x20 = await db.collection('customersV1x0x0XGDBEIyG').doc(String(x2.customerId)).get();
  const x21 = x20.data() ?? null;
  const x22 =
    x21 === null ? null : {
      displayName: x21.displayName,
      email: x21.email,
    };

  const x23 = await x1.ref.collection('orderLinesV1x0x0XGDBEIyG')
    .orderBy('sku', 'asc')
    .get();
  const x24 = x23.docs.map((x9) => x9.data());

  return OutputValidate(wireOf({
    ...x2,
    customer: x22,
    lines: x24,
  }));
}
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/index.ts
export * from './GetOrder.ts';
```
Imports: import { Timestamp, collection, doc, getDoc, getDocs, orderBy, query, type Firestore } from 'firebase/firestore';; import type { Auth } from 'firebase/auth';; import { z } from 'zod';; import { Timestamp, type Firestore } from 'firebase-admin/firestore';
Kotlin:
```
--- src/main/kotlin/connector/DslDatabaseConnectorFirestoreConnector/GetOrder.kt
package com.github.primegraph.dsldatabaseconnectorfirestoreconnector.DslDatabaseConnectorFirestoreConnector.connector

import com.github.primegraph.core.runtime.*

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

    private fun formatAt(formats: Map<List<String>, String>, path: List<String>): String? =
        formats.entries.firstOrNull { (x1, _) ->
            x1.size == path.size && x1.indices.all { x2 -> x1[x2] == "*" || x1[x2] == path[x2] }
        }?.value

    private fun wireOf(
        value: Any?,
        formats: Map<List<String>, String>,
        path: List<String> = emptyList(),
    ): Any? = when (value) {
        is com.google.firebase.Timestamp -> wireInstant(
            value.toDate().toInstant().atOffset(java.time.ZoneOffset.UTC),
            formatAt(formats, path),
        )
        is List<*> -> value.map { x1 -> wireOf(x1, formats, path + "[]") }
        is Map<*, *> -> value.entries.associate { (x1, x2) ->
            x1.toString() to wireOf(x2, formats, path + x1.toString())
        }
        else -> value
    }

    private fun wireInstant(value: java.time.OffsetDateTime, format: String?): String =
        if (format == "date") {
            value.withOffsetSameInstant(java.time.ZoneOffset.UTC).toLocalDate().toString()
        } else {
            value.withOffsetSameInstant(
                java.time.ZoneOffset.UTC,
            ).format(java.time.format.DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'"))
        }

    private fun outputOf(value: Any?): Map<String, Any?>? =
        outputOfJson(jsonElementOfAny(wireOf(value, emptyMap())))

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

        val x2 = x1.data.orEmpty()

        val x20 =
            db.collection("customersV1x0x0XGDBEIyG")
                .document(x2["customerId"].toString())
                .get()
                .await()
        val x21 = if (x20.exists()) x20.data.orEmpty() else null
        val x22 =
            if (x21 == null) null else mapOf(
                "displayName" to x21["displayName"],
                "email" to x21["email"],
            )

        val x23 = x1.reference.collection("orderLinesV1x0x0XGDBEIyG")
            .orderBy("sku", Query.Direction.ASCENDING)
            .get()
            .await()
        val x24 = x23.documents.map { x9 -> x9.data.orEmpty() }

        return outputOf(x2 + mapOf(
            "customer" to x22,
            "lines" to x24,
        ))
    }
}
```
Imports: import com.github.primegraph.core.runtime.*; import com.google.firebase.auth.FirebaseAuth; import com.google.firebase.firestore.FirebaseFirestore; import com.google.firebase.firestore.Query; import kotlinx.coroutines.tasks.await; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.longOrNull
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

    private static func OutputValidate(_ value: Any?, _ path: String) throws {
        guard (value as? [String: Any]) != nil else {
            throw Runtime.validationError(
                path: path,
                expected: "object",
                actual: Runtime.jsonTypeName(value)
            )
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

    private static func formatAt(_ formats: [[String]: String], _ path: [String]) -> String? {
        let x1 = formats.first { x2 in
            x2.key.count == path.count
                && zip(x2.key, path).allSatisfy { x3 in x3.0 == "*" || x3.0 == x3.1 }
        }

        return x1?.value
    }

    private static func wireOf(
        _ value: Any?,
        _ formats: [[String]: String],
        _ path: [String] = []
    ) -> Any {
        if let x1 = value as? Timestamp {
            return wireInstant(x1.dateValue(), formatAt(formats, path))
        }

        if let x2 = value as? [Any] {
            return x2.map { x3 in wireOf(x3, formats, path + ["[]"]) }
        }

        if let x4 = value as? [String: Any] {
            return Dictionary(
                uniqueKeysWithValues: x4.map { x5 in
                    (x5.key, wireOf(x5.value, formats, path + [x5.key]))
                }
            )
        }

        return value ?? NSNull()
    }

    private static func wireInstant(_ value: Date, _ format: String?) -> String {
        if format == "date" {
            return Runtime.formatTime(value, "ISO_DATE")
        }

        return Runtime.formatTime(value, "ISO")
    }

    private static func outputOf(_ value: Any?) throws -> Output? {
        if value == nil || value is NSNull {
            return nil
        }

        let x0 = wireOf(value, [:])

        try OutputValidate(x0, "$")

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

        let x2 = x1.data() ?? [:]

        let x20 =
            try await db.collection("customersV1x0x0XGDBEIyG")
                .document(keyOf(x2["customerId"]))
                .getDocument()
        let x21 = x20.exists ? x20.data() : nil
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
        let x24 = x23.documents.map { x9 in x9.data() }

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
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
	"maps"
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

	x2 := x1.Data()

	var x20 *firestore.DocumentSnapshot
	x20, err = db.Collection("customersV1x0x0XGDBEIyG").Doc(fmt.Sprint(x2["customerId"])).Get(ctx)
	if err != nil && (status.Code(err) != codes.NotFound || x20 == nil) {
		return
	}
	err = nil

	var x21 map[string]any

	if x20.Exists() {
		x21 = x20.Data()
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
		x24 = append(x24, x9.Data())
	}

	x7 := maps.Clone(x2)
	x7["customer"] = x22
	x7["lines"] = x24

	err = ValidateValue(x7, &SchemaSet{
		Root: &Schema{Type: "object"},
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
Imports: import "cloud.google.com/go/firestore"; import "context"; import "encoding/json"; import "fmt"; import "google.golang.org/grpc/codes"; import "google.golang.org/grpc/status"; import "maps"; import "strings"
Python:
```
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/__init__.py
from .get_order import GetOrder
...
    'GetOrder',
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/get_order.py
# mypy: disable-error-code="import-untyped"

from __future__ import annotations

import json

from typing import Any, ClassVar, Dict, List, Optional, Set

from pydantic import BaseModel, ConfigDict, Field, StrictStr, TypeAdapter, field_validator

from firebase_admin import firestore
from typing_extensions import Self
import pprint

__all__ = ['GetOrder']


class Input(BaseModel):
    """
    Input
    """
    order_id: StrictStr = Field(
        ...,
        validation_alias="orderId",
        serialization_alias="orderId",
        pattern=r'^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$',
    )
    __properties: ClassVar[List[str]] = ["orderId"]

    model_config = ConfigDict(
        populate_by_name=True,
        validate_assignment=True,
        protected_namespaces=(),
        allow_inf_nan=False,
        extra='forbid',
    )

    @field_validator("order_id", mode="before")
    @classmethod
    def _normalize_uuid(cls, value: Any) -> Any:
        """Read a uuid in either case; hold it in the canonical lowercase form"""
        return value.lower() if isinstance(value, str) else value


    def to_str(self) -> str:
        """Returns the string representation of the model using alias"""
        return pprint.pformat(self.model_dump(by_alias=True))

    def to_json(self) -> str:
        """Returns the JSON representation of the model using alias"""
        return json.dumps(self.to_dict())

    @classmethod
    def from_json(cls, json_str: str) -> Optional[Self]:
        """Create an instance of Input from a JSON string"""
        def _reject_json_constant(name: str) -> Any:
            raise ValueError("JSON does not state " + name)
        return cls.from_dict(json.loads(json_str, parse_constant=_reject_json_constant))

    def to_dict(self) -> Dict[str, Any]:
        """Return the dictionary representation of the model using alias.

        This has the following differences from calling pydantic's
        `self.model_dump(by_alias=True)`:

        * `None` is only added to the output dict for nullable fields that
          were set at model initialization. Other fields with value `None`
          are ignored.
        """
        excluded_fields: Set[str] = set([
        ])

        _dict = self.model_dump(
            by_alias=True,
            exclude=excluded_fields,
            exclude_none=True,
        )
        return _dict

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


async def GetOrder(db: firestore.Client, input: Input) -> Output | None:
    x1 = db.collection("ordersV1x0x0XGDBEIyG").document(str(input.order_id)).get()

    if not x1.exists:
        return None

    x2 = x1.to_dict()

    x20 = db.collection("customersV1x0x0XGDBEIyG").document(str(x2["customerId"])).get()
    x21 = x20.to_dict() if x20.exists else None
    x22 = None if x21 is None else {
        "displayName": x21["displayName"],
        "email": x21["email"],
    }

    x23q = x1.reference.collection("orderLinesV1x0x0XGDBEIyG")
    x23q = x23q.order_by("sku", direction="ASCENDING")

    x23 = list(x23q.stream())
    x24 = [x9.to_dict() for x9 in x23]

    return _validate_output({
        **x2,
        "customer": x22,
        "lines": x24,
    })
```
Imports: from .get_order import GetOrder; from __future__ import annotations; import json; from typing import Any, ClassVar, Dict, List, Optional, Set; from pydantic import BaseModel, ConfigDict, Field, StrictStr, TypeAdapter, field_validator; from firebase_admin import firestore; from typing_extensions import Self; import pprint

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

function wireOf(
  value: unknown,
  dates: readonly (readonly string[])[] = [],
  path: readonly string[] = [],
): unknown {
  if (value instanceof Timestamp) {
    return wireInstant(value.toDate(), dates, path);
  }
  if (value instanceof Date) {
    return wireInstant(value, dates, path);
  }
  if (Array.isArray(value)) {
    return value.map((item) => wireOf(item, dates, [...path, '[]']));
  }
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, wireOf(item, dates, [...path, key])]),
    );
  }
  return value;
}

function wireInstant(
  value: Date,
  dates: readonly (readonly string[])[],
  path: readonly string[],
): string {
  const day = dates.some(
    (date) =>
      date.length === path.length &&
      date.every((segment, at) => segment === '*' || segment === path[at]),
  );
  return day ? value.toISOString().substring(0, 10) : value.toISOString();
}

export async function ListCustomerOrders(db: Firestore, auth: Auth, input: Input): Promise<Output> {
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

  return OutputValidate(wireOf({
    items: x1.docs.map((x9) => {
      const x3 = x9.data();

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
  }));
}
--- src/connector/DslDatabaseConnectorFirestoreConnector/client/index.ts
export * from './ListCustomerOrders.ts';
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/ListCustomerOrders.ts
import { Filter, Timestamp, type Firestore } from 'firebase-admin/firestore';
import { z } from 'zod';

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

function wireOf(
  value: unknown,
  dates: readonly (readonly string[])[] = [],
  path: readonly string[] = [],
): unknown {
  if (value instanceof Timestamp) {
    return wireInstant(value.toDate(), dates, path);
  }
  if (value instanceof Date) {
    return wireInstant(value, dates, path);
  }
  if (Array.isArray(value)) {
    return value.map((item) => wireOf(item, dates, [...path, '[]']));
  }
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, wireOf(item, dates, [...path, key])]),
    );
  }
  return value;
}

function wireInstant(
  value: Date,
  dates: readonly (readonly string[])[],
  path: readonly string[],
): string {
  const day = dates.some(
    (date) =>
      date.length === path.length &&
      date.every((segment, at) => segment === '*' || segment === path[at]),
  );
  return day ? value.toISOString().substring(0, 10) : value.toISOString();
}

export async function ListCustomerOrders(db: Firestore, input: Input): Promise<Output> {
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

  return OutputValidate(wireOf({
    items: x1.docs.map((x9) => {
      const x3 = x9.data();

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
  }));
}
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/index.ts
export * from './ListCustomerOrders.ts';
```
Imports: import { Timestamp, collection, getDocs, limit, orderBy, query, startAfter, where, type Firestore, type QueryConstraint } from 'firebase/firestore';; import type { Auth } from 'firebase/auth';; import { z } from 'zod';; import { Filter, Timestamp, type Firestore } from 'firebase-admin/firestore';
Kotlin:
```
--- src/main/kotlin/connector/DslDatabaseConnectorFirestoreConnector/ListCustomerOrders.kt
package com.github.primegraph.dsldatabaseconnectorfirestoreconnector.DslDatabaseConnectorFirestoreConnector.connector

import com.github.primegraph.core.runtime.*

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

    private fun formatAt(formats: Map<List<String>, String>, path: List<String>): String? =
        formats.entries.firstOrNull { (x1, _) ->
            x1.size == path.size && x1.indices.all { x2 -> x1[x2] == "*" || x1[x2] == path[x2] }
        }?.value

    private fun wireOf(
        value: Any?,
        formats: Map<List<String>, String>,
        path: List<String> = emptyList(),
    ): Any? = when (value) {
        is com.google.firebase.Timestamp -> wireInstant(
            value.toDate().toInstant().atOffset(java.time.ZoneOffset.UTC),
            formatAt(formats, path),
        )
        is List<*> -> value.map { x1 -> wireOf(x1, formats, path + "[]") }
        is Map<*, *> -> value.entries.associate { (x1, x2) ->
            x1.toString() to wireOf(x2, formats, path + x1.toString())
        }
        else -> value
    }

    private fun wireInstant(value: java.time.OffsetDateTime, format: String?): String =
        if (format == "date") {
            value.withOffsetSameInstant(java.time.ZoneOffset.UTC).toLocalDate().toString()
        } else {
            value.withOffsetSameInstant(
                java.time.ZoneOffset.UTC,
            ).format(java.time.format.DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'"))
        }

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
        outputOfJson(jsonElementOfAny(wireOf(value, emptyMap())))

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
                val x3 = x9.data.orEmpty()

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
Imports: import com.github.primegraph.core.runtime.*; import com.google.firebase.auth.FirebaseAuth; import com.google.firebase.firestore.FirebaseFirestore; import com.google.firebase.firestore.Query; import kotlinx.coroutines.tasks.await; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.jsonArray; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.jsonPrimitive; import kotlinx.serialization.json.longOrNull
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

    private static func OutputValidate(_ value: Any?, _ path: String) throws {
        guard (value as? [String: Any]) != nil else {
            throw Runtime.validationError(
                path: path,
                expected: "object",
                actual: Runtime.jsonTypeName(value)
            )
        }
    }

    private static func formatAt(_ formats: [[String]: String], _ path: [String]) -> String? {
        let x1 = formats.first { x2 in
            x2.key.count == path.count
                && zip(x2.key, path).allSatisfy { x3 in x3.0 == "*" || x3.0 == x3.1 }
        }

        return x1?.value
    }

    private static func wireOf(
        _ value: Any?,
        _ formats: [[String]: String],
        _ path: [String] = []
    ) -> Any {
        if let x1 = value as? Timestamp {
            return wireInstant(x1.dateValue(), formatAt(formats, path))
        }

        if let x2 = value as? [Any] {
            return x2.map { x3 in wireOf(x3, formats, path + ["[]"]) }
        }

        if let x4 = value as? [String: Any] {
            return Dictionary(
                uniqueKeysWithValues: x4.map { x5 in
                    (x5.key, wireOf(x5.value, formats, path + [x5.key]))
                }
            )
        }

        return value ?? NSNull()
    }

    private static func wireInstant(_ value: Date, _ format: String?) -> String {
        if format == "date" {
            return Runtime.formatTime(value, "ISO_DATE")
        }

        return Runtime.formatTime(value, "ISO")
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
        let x0 = wireOf(value, [:])

        try OutputValidate(x0, "$")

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
                let x3 = x9.data()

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

		x1c[0] = ParseDateTime(fmt.Sprint(x1c[0]))

		x1q = x1q.StartAfter(x1c...)
	}

	var x1 []*firestore.DocumentSnapshot
	x1, err = x1q.Documents(ctx).GetAll()
	if err != nil {
		return
	}

	x2 := make([]any, 0, len(x1))

	for _, x9 := range x1 {
		x3 := x9.Data()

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
		x6, err = json.Marshal([]any{FormatDateTime(x50), x5["id"]})
		if err != nil {
			return
		}

		x4 = string(x6)
	}

	x8 := map[string]any{
		"items":      x2,
		"nextCursor": x4,
	}

	err = ValidateValue(x8, &SchemaSet{
		Root: &Schema{Type: "object"},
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
--- connector/DslDatabaseConnectorFirestoreConnector/server/utils.go
func FormatDateTime(t time.Time) string {
	return t.UTC().Format("2006-01-02T15:04:05.000Z")
}
...
}

func ParseDateTime(s string) time.Time {
	t, err := time.Parse(time.RFC3339, s)
	if err != nil {
		return time.Time{}
	}
	return t
```
Imports: import "cloud.google.com/go/firestore"; import "context"; import "encoding/json"; import "fmt"; import "strings"; import "time"
Python:
```
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/__init__.py
from .list_customer_orders import ListCustomerOrders
...
    'ListCustomerOrders',
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/list_customer_orders.py
# mypy: disable-error-code="import-untyped"

from __future__ import annotations

from datetime import datetime, timezone
import json

from typing import Annotated, Any, ClassVar, Dict, List, Optional, Set

from pydantic import (
    BaseModel,
    BeforeValidator,
    ConfigDict,
    Field,
    StrictInt,
    StrictStr,
    TypeAdapter,
    field_validator,
)

from firebase_admin import firestore
from primegraph_core import whole_int
from typing_extensions import Self
import pprint

__all__ = ['ListCustomerOrders']


class Input(BaseModel):
    """
    Input
    """
    customer_id: StrictStr = Field(
        ...,
        validation_alias="customerId",
        serialization_alias="customerId",
        pattern=r'^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$',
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

    @field_validator("customer_id", mode="before")
    @classmethod
    def _normalize_uuid(cls, value: Any) -> Any:
        """Read a uuid in either case; hold it in the canonical lowercase form"""
        return value.lower() if isinstance(value, str) else value


    def to_str(self) -> str:
        """Returns the string representation of the model using alias"""
        return pprint.pformat(self.model_dump(by_alias=True))

    def to_json(self) -> str:
        """Returns the JSON representation of the model using alias"""
        return json.dumps(self.to_dict())

    @classmethod
    def from_json(cls, json_str: str) -> Optional[Self]:
        """Create an instance of Input from a JSON string"""
        def _reject_json_constant(name: str) -> Any:
            raise ValueError("JSON does not state " + name)
        return cls.from_dict(json.loads(json_str, parse_constant=_reject_json_constant))

    def to_dict(self) -> Dict[str, Any]:
        """Return the dictionary representation of the model using alias.

        This has the following differences from calling pydantic's
        `self.model_dump(by_alias=True)`:

        * `None` is only added to the output dict for nullable fields that
          were set at model initialization. Other fields with value `None`
          are ignored.
        """
        excluded_fields: Set[str] = set([
        ])

        _dict = self.model_dump(
            by_alias=True,
            exclude=excluded_fields,
            exclude_none=True,
        )
        if self.cursor is None and "cursor" in self.model_fields_set:
            _dict['cursor'] = None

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
        x3 = x9.to_dict()

        x2.append({
            "id": x3["id"],
            "status": x3["status"],
            "total": x3["total"],
            "createdAt": x3["createdAt"],
        })

    x4 = x1[-1] if x1 else None

    return _validate_output({
        "items": x2,
        "nextCursor": None if x4 is None else json.dumps([
            x4.get("createdAt").isoformat(),
            x4.get("id"),
        ]),
    })
```
Imports: from .list_customer_orders import ListCustomerOrders; from __future__ import annotations; from datetime import datetime, timezone; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional, Set; from pydantic import (; from firebase_admin import firestore; from primegraph_core import whole_int; from typing_extensions import Self; import pprint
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

function wireOf(
  value: unknown,
  dates: readonly (readonly string[])[] = [],
  path: readonly string[] = [],
): unknown {
  if (value instanceof Timestamp) {
    return wireInstant(value.toDate(), dates, path);
  }
  if (value instanceof Date) {
    return wireInstant(value, dates, path);
  }
  if (Array.isArray(value)) {
    return value.map((item) => wireOf(item, dates, [...path, '[]']));
  }
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, wireOf(item, dates, [...path, key])]),
    );
  }
  return value;
}

function wireInstant(
  value: Date,
  dates: readonly (readonly string[])[],
  path: readonly string[],
): string {
  const day = dates.some(
    (date) =>
      date.length === path.length &&
      date.every((segment, at) => segment === '*' || segment === path[at]),
  );
  return day ? value.toISOString().substring(0, 10) : value.toISOString();
}

export async function ListMyOrders(db: Firestore, auth: Auth, input: Input): Promise<Output> {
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

  return OutputValidate(wireOf({
    items: x1.docs.map((x9) => {
      const x3 = x9.data();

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
  }));
}
--- src/connector/DslDatabaseConnectorFirestoreConnector/client/index.ts
export * from './ListMyOrders.ts';
```
Imports: import { Timestamp, collection, getDocs, limit, orderBy, query, startAfter, where, type Firestore, type QueryConstraint } from 'firebase/firestore';; import type { Auth } from 'firebase/auth';; import { z } from 'zod';
Kotlin:
```
--- src/main/kotlin/connector/DslDatabaseConnectorFirestoreConnector/ListMyOrders.kt
package com.github.primegraph.dsldatabaseconnectorfirestoreconnector.DslDatabaseConnectorFirestoreConnector.connector

import com.github.primegraph.core.runtime.*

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

    private fun formatAt(formats: Map<List<String>, String>, path: List<String>): String? =
        formats.entries.firstOrNull { (x1, _) ->
            x1.size == path.size && x1.indices.all { x2 -> x1[x2] == "*" || x1[x2] == path[x2] }
        }?.value

    private fun wireOf(
        value: Any?,
        formats: Map<List<String>, String>,
        path: List<String> = emptyList(),
    ): Any? = when (value) {
        is com.google.firebase.Timestamp -> wireInstant(
            value.toDate().toInstant().atOffset(java.time.ZoneOffset.UTC),
            formatAt(formats, path),
        )
        is List<*> -> value.map { x1 -> wireOf(x1, formats, path + "[]") }
        is Map<*, *> -> value.entries.associate { (x1, x2) ->
            x1.toString() to wireOf(x2, formats, path + x1.toString())
        }
        else -> value
    }

    private fun wireInstant(value: java.time.OffsetDateTime, format: String?): String =
        if (format == "date") {
            value.withOffsetSameInstant(java.time.ZoneOffset.UTC).toLocalDate().toString()
        } else {
            value.withOffsetSameInstant(
                java.time.ZoneOffset.UTC,
            ).format(java.time.format.DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'"))
        }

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
        outputOfJson(jsonElementOfAny(wireOf(value, emptyMap())))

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
                val x3 = x9.data.orEmpty()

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
Imports: import com.github.primegraph.core.runtime.*; import com.google.firebase.auth.FirebaseAuth; import com.google.firebase.firestore.FirebaseFirestore; import com.google.firebase.firestore.Query; import kotlinx.coroutines.tasks.await; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.jsonArray; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.jsonPrimitive; import kotlinx.serialization.json.longOrNull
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

    private static func OutputValidate(_ value: Any?, _ path: String) throws {
        guard (value as? [String: Any]) != nil else {
            throw Runtime.validationError(
                path: path,
                expected: "object",
                actual: Runtime.jsonTypeName(value)
            )
        }
    }

    private static func formatAt(_ formats: [[String]: String], _ path: [String]) -> String? {
        let x1 = formats.first { x2 in
            x2.key.count == path.count
                && zip(x2.key, path).allSatisfy { x3 in x3.0 == "*" || x3.0 == x3.1 }
        }

        return x1?.value
    }

    private static func wireOf(
        _ value: Any?,
        _ formats: [[String]: String],
        _ path: [String] = []
    ) -> Any {
        if let x1 = value as? Timestamp {
            return wireInstant(x1.dateValue(), formatAt(formats, path))
        }

        if let x2 = value as? [Any] {
            return x2.map { x3 in wireOf(x3, formats, path + ["[]"]) }
        }

        if let x4 = value as? [String: Any] {
            return Dictionary(
                uniqueKeysWithValues: x4.map { x5 in
                    (x5.key, wireOf(x5.value, formats, path + [x5.key]))
                }
            )
        }

        return value ?? NSNull()
    }

    private static func wireInstant(_ value: Date, _ format: String?) -> String {
        if format == "date" {
            return Runtime.formatTime(value, "ISO_DATE")
        }

        return Runtime.formatTime(value, "ISO")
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
        let x0 = wireOf(value, [:])

        try OutputValidate(x0, "$")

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
                let x3 = x9.data()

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
  Timestamp,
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

function wireOf(
  value: unknown,
  dates: readonly (readonly string[])[] = [],
  path: readonly string[] = [],
): unknown {
  if (value instanceof Timestamp) {
    return wireInstant(value.toDate(), dates, path);
  }
  if (value instanceof Date) {
    return wireInstant(value, dates, path);
  }
  if (Array.isArray(value)) {
    return value.map((item) => wireOf(item, dates, [...path, '[]']));
  }
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, wireOf(item, dates, [...path, key])]),
    );
  }
  return value;
}

function wireInstant(
  value: Date,
  dates: readonly (readonly string[])[],
  path: readonly string[],
): string {
  const day = dates.some(
    (date) =>
      date.length === path.length &&
      date.every((segment, at) => segment === '*' || segment === path[at]),
  );
  return day ? value.toISOString().substring(0, 10) : value.toISOString();
}

export async function ListLinesBySku(db: Firestore, auth: Auth, input: Input): Promise<Output> {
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

  return OutputValidate(wireOf({
    items: x1.docs.map((x9) => x9.data()),
    nextCursor:
      x4 === null
      ? null
      : JSON.stringify([
        x4.get('quantity'),
        x4.get('id'),
      ]),
  }));
}
--- src/connector/DslDatabaseConnectorFirestoreConnector/client/index.ts
export * from './ListLinesBySku.ts';
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/ListLinesBySku.ts
import { Filter, Timestamp, type Firestore } from 'firebase-admin/firestore';
import { z } from 'zod';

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

function wireOf(
  value: unknown,
  dates: readonly (readonly string[])[] = [],
  path: readonly string[] = [],
): unknown {
  if (value instanceof Timestamp) {
    return wireInstant(value.toDate(), dates, path);
  }
  if (value instanceof Date) {
    return wireInstant(value, dates, path);
  }
  if (Array.isArray(value)) {
    return value.map((item) => wireOf(item, dates, [...path, '[]']));
  }
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, wireOf(item, dates, [...path, key])]),
    );
  }
  return value;
}

function wireInstant(
  value: Date,
  dates: readonly (readonly string[])[],
  path: readonly string[],
): string {
  const day = dates.some(
    (date) =>
      date.length === path.length &&
      date.every((segment, at) => segment === '*' || segment === path[at]),
  );
  return day ? value.toISOString().substring(0, 10) : value.toISOString();
}

export async function ListLinesBySku(db: Firestore, input: Input): Promise<Output> {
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

  return OutputValidate(wireOf({
    items: x1.docs.map((x9) => x9.data()),
    nextCursor:
      x4 === null
      ? null
      : JSON.stringify([
        x4.get('quantity'),
        x4.get('id'),
      ]),
  }));
}
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/index.ts
export * from './ListLinesBySku.ts';
```
Imports: import { Timestamp, collectionGroup, getDocs, limit, orderBy, query, startAfter, where, type Firestore, type QueryConstraint } from 'firebase/firestore';; import type { Auth } from 'firebase/auth';; import { z } from 'zod';; import { Filter, Timestamp, type Firestore } from 'firebase-admin/firestore';
Kotlin:
```
--- src/main/kotlin/connector/DslDatabaseConnectorFirestoreConnector/ListLinesBySku.kt
package com.github.primegraph.dsldatabaseconnectorfirestoreconnector.DslDatabaseConnectorFirestoreConnector.connector

import com.github.primegraph.core.runtime.*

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

    private fun formatAt(formats: Map<List<String>, String>, path: List<String>): String? =
        formats.entries.firstOrNull { (x1, _) ->
            x1.size == path.size && x1.indices.all { x2 -> x1[x2] == "*" || x1[x2] == path[x2] }
        }?.value

    private fun wireOf(
        value: Any?,
        formats: Map<List<String>, String>,
        path: List<String> = emptyList(),
    ): Any? = when (value) {
        is com.google.firebase.Timestamp -> wireInstant(
            value.toDate().toInstant().atOffset(java.time.ZoneOffset.UTC),
            formatAt(formats, path),
        )
        is List<*> -> value.map { x1 -> wireOf(x1, formats, path + "[]") }
        is Map<*, *> -> value.entries.associate { (x1, x2) ->
            x1.toString() to wireOf(x2, formats, path + x1.toString())
        }
        else -> value
    }

    private fun wireInstant(value: java.time.OffsetDateTime, format: String?): String =
        if (format == "date") {
            value.withOffsetSameInstant(java.time.ZoneOffset.UTC).toLocalDate().toString()
        } else {
            value.withOffsetSameInstant(
                java.time.ZoneOffset.UTC,
            ).format(java.time.format.DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'"))
        }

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
        outputOfJson(jsonElementOfAny(wireOf(value, emptyMap())))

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
            "items" to x1.documents.map { x9 -> x9.data.orEmpty() },
            "nextCursor" to if (x4 == null) null else cursorText(listOf(
                x4.get("quantity"), x4.get("id"),
            )),
        ))
    }
}
```
Imports: import com.github.primegraph.core.runtime.*; import com.google.firebase.auth.FirebaseAuth; import com.google.firebase.firestore.FirebaseFirestore; import com.google.firebase.firestore.Query; import kotlinx.coroutines.tasks.await; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.jsonArray; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.jsonPrimitive; import kotlinx.serialization.json.longOrNull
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

    private static func OutputValidate(_ value: Any?, _ path: String) throws {
        guard (value as? [String: Any]) != nil else {
            throw Runtime.validationError(
                path: path,
                expected: "object",
                actual: Runtime.jsonTypeName(value)
            )
        }
    }

    private static func formatAt(_ formats: [[String]: String], _ path: [String]) -> String? {
        let x1 = formats.first { x2 in
            x2.key.count == path.count
                && zip(x2.key, path).allSatisfy { x3 in x3.0 == "*" || x3.0 == x3.1 }
        }

        return x1?.value
    }

    private static func wireOf(
        _ value: Any?,
        _ formats: [[String]: String],
        _ path: [String] = []
    ) -> Any {
        if let x1 = value as? Timestamp {
            return wireInstant(x1.dateValue(), formatAt(formats, path))
        }

        if let x2 = value as? [Any] {
            return x2.map { x3 in wireOf(x3, formats, path + ["[]"]) }
        }

        if let x4 = value as? [String: Any] {
            return Dictionary(
                uniqueKeysWithValues: x4.map { x5 in
                    (x5.key, wireOf(x5.value, formats, path + [x5.key]))
                }
            )
        }

        return value ?? NSNull()
    }

    private static func wireInstant(_ value: Date, _ format: String?) -> String {
        if format == "date" {
            return Runtime.formatTime(value, "ISO_DATE")
        }

        return Runtime.formatTime(value, "ISO")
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
        let x0 = wireOf(value, [:])

        try OutputValidate(x0, "$")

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
            "items": x1.documents.map { x9 in x9.data() },
            "nextCursor": x6,
        ])
    }
}
```
Imports: import FirebaseAuth; import FirebaseFirestore; import Foundation; import PrimeGraphCore; import Runtime
Runtime helpers: formatTime, jsonDecoder, jsonTypeName, validationError
Go:
```
--- connector/DslDatabaseConnectorFirestoreConnector/server/listlinesbysku.go
package server

import (
	"cloud.google.com/go/firestore"
	"context"
	"encoding/json"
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
		x2 = append(x2, x9.Data())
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

	err = ValidateValue(x8, &SchemaSet{
		Root: &Schema{Type: "object"},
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
Imports: import "cloud.google.com/go/firestore"; import "context"; import "encoding/json"
Python:
```
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/__init__.py
from .list_lines_by_sku import ListLinesBySku
...
    'ListLinesBySku',
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/list_lines_by_sku.py
# mypy: disable-error-code="import-untyped"

from __future__ import annotations

import json

from typing import Annotated, Any, ClassVar, Dict, List, Optional, Set

from pydantic import (
    BaseModel,
    BeforeValidator,
    ConfigDict,
    Field,
    StrictInt,
    StrictStr,
    TypeAdapter,
)

from firebase_admin import firestore
from primegraph_core import whole_int
from typing_extensions import Self
import pprint

__all__ = ['ListLinesBySku']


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
        return json.dumps(self.to_dict())

    @classmethod
    def from_json(cls, json_str: str) -> Optional[Self]:
        """Create an instance of Input from a JSON string"""
        def _reject_json_constant(name: str) -> Any:
            raise ValueError("JSON does not state " + name)
        return cls.from_dict(json.loads(json_str, parse_constant=_reject_json_constant))

    def to_dict(self) -> Dict[str, Any]:
        """Return the dictionary representation of the model using alias.

        This has the following differences from calling pydantic's
        `self.model_dump(by_alias=True)`:

        * `None` is only added to the output dict for nullable fields that
          were set at model initialization. Other fields with value `None`
          are ignored.
        """
        excluded_fields: Set[str] = set([
        ])

        _dict = self.model_dump(
            by_alias=True,
            exclude=excluded_fields,
            exclude_none=True,
        )
        if self.cursor is None and "cursor" in self.model_fields_set:
            _dict['cursor'] = None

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

    x2 = [x9.to_dict() for x9 in x1]

    x4 = x1[-1] if x1 else None

    return _validate_output({
        "items": x2,
        "nextCursor": None if x4 is None else json.dumps([
            x4.get("quantity"),
            x4.get("id"),
        ]),
    })
```
Imports: from .list_lines_by_sku import ListLinesBySku; from __future__ import annotations; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional, Set; from pydantic import (; from firebase_admin import firestore; from primegraph_core import whole_int; from typing_extensions import Self; import pprint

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
  Timestamp,
  collection,
  doc,
  writeBatch,
  type Firestore,
} from 'firebase/firestore';
import type { Auth } from 'firebase/auth';
import { z } from 'zod';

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

function wireOf(
  value: unknown,
  dates: readonly (readonly string[])[] = [],
  path: readonly string[] = [],
): unknown {
  if (value instanceof Timestamp) {
    return wireInstant(value.toDate(), dates, path);
  }
  if (value instanceof Date) {
    return wireInstant(value, dates, path);
  }
  if (Array.isArray(value)) {
    return value.map((item) => wireOf(item, dates, [...path, '[]']));
  }
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, wireOf(item, dates, [...path, key])]),
    );
  }
  return value;
}

function wireInstant(
  value: Date,
  dates: readonly (readonly string[])[],
  path: readonly string[],
): string {
  const day = dates.some(
    (date) =>
      date.length === path.length &&
      date.every((segment, at) => segment === '*' || segment === path[at]),
  );
  return day ? value.toISOString().substring(0, 10) : value.toISOString();
}

export async function CreateOrder(db: Firestore, auth: Auth, input: Input): Promise<Output> {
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

  x2.set(x0, x1);

  for (const x30 of input.lines) {
    x2.set(doc(collection(x0, 'orderLinesV1x0x0XGDBEIyG'), String(x30.id)), {
      ...x30,
      orderId: x1.id,
    });
  }

  await x2.commit();

  return OutputValidate(wireOf(x1));
}
--- src/connector/DslDatabaseConnectorFirestoreConnector/client/index.ts
export * from './CreateOrder.ts';
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/CreateOrder.ts
import { Timestamp, type Firestore } from 'firebase-admin/firestore';
import { z } from 'zod';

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

function wireOf(
  value: unknown,
  dates: readonly (readonly string[])[] = [],
  path: readonly string[] = [],
): unknown {
  if (value instanceof Timestamp) {
    return wireInstant(value.toDate(), dates, path);
  }
  if (value instanceof Date) {
    return wireInstant(value, dates, path);
  }
  if (Array.isArray(value)) {
    return value.map((item) => wireOf(item, dates, [...path, '[]']));
  }
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, wireOf(item, dates, [...path, key])]),
    );
  }
  return value;
}

function wireInstant(
  value: Date,
  dates: readonly (readonly string[])[],
  path: readonly string[],
): string {
  const day = dates.some(
    (date) =>
      date.length === path.length &&
      date.every((segment, at) => segment === '*' || segment === path[at]),
  );
  return day ? value.toISOString().substring(0, 10) : value.toISOString();
}

export async function CreateOrder(db: Firestore, input: Input): Promise<Output> {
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

  x2.set(x0, x1);

  for (const x30 of input.lines) {
    x2.set(x0.collection('orderLinesV1x0x0XGDBEIyG').doc(String(x30.id)), {
      ...x30,
      orderId: x1.id,
    });
  }

  await x2.commit();

  return OutputValidate(wireOf(x1));
}
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/index.ts
export * from './CreateOrder.ts';
```
Imports: import { Timestamp, collection, doc, writeBatch, type Firestore } from 'firebase/firestore';; import type { Auth } from 'firebase/auth';; import { z } from 'zod';; import { Timestamp, type Firestore } from 'firebase-admin/firestore';
Kotlin:
```
--- src/main/kotlin/connector/DslDatabaseConnectorFirestoreConnector/CreateOrder.kt
package com.github.primegraph.dsldatabaseconnectorfirestoreconnector.DslDatabaseConnectorFirestoreConnector.connector

import com.github.primegraph.core.runtime.*

import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.firestore.FirebaseFirestore
import java.math.BigDecimal
import java.time.LocalDate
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

    private fun formatAt(formats: Map<List<String>, String>, path: List<String>): String? =
        formats.entries.firstOrNull { (x1, _) ->
            x1.size == path.size && x1.indices.all { x2 -> x1[x2] == "*" || x1[x2] == path[x2] }
        }?.value

    private fun instantOf(text: String, format: String): java.time.OffsetDateTime =
        if (format == "date") {
            java.time.LocalDate.parse(text.substringBefore('T'))
                .atStartOfDay(java.time.ZoneOffset.UTC)
                .toOffsetDateTime()
        } else {
            java.time.OffsetDateTime.parse(text)
        }

    private fun valueOf(value: Any?, formats: Map<List<String>, String>, path: List<String>): Any? {
        val x1 = formatAt(formats, path)

        return when (value) {
            is UUID -> value.toString()
            is OffsetDateTime ->
                com.google.firebase.Timestamp(java.util.Date.from(value.toInstant()))
            is String -> if (x1 == null) value else valueOf(instantOf(value, x1), formats, path)
            is LocalDate -> value.toString()
            is BigDecimal -> value.toString()
            is List<*> -> value.map { x2 -> valueOf(x2, formats, path + "[]") }
            is Map<*, *> -> value.entries.associate { (x2, x3) ->
                x2.toString() to valueOf(x3, formats, path + x2.toString())
            }
            is Boolean, is Number -> value
            else -> value?.let { x4 -> jsonElementOfSerializable(x4) }
                ?.let { x5 -> valueOf(plainOf(x5), formats, path) }
                ?: value
        }
    }

    private fun valuesOf(
        row: Map<String, Any?>,
        formats: Map<List<String>, String>,
    ): Map<String, Any?> = row.mapValues { (x1, x2) -> valueOf(x2, formats, listOf(x1)) }

    private fun wireOf(
        value: Any?,
        formats: Map<List<String>, String>,
        path: List<String> = emptyList(),
    ): Any? = when (value) {
        is com.google.firebase.Timestamp -> wireInstant(
            value.toDate().toInstant().atOffset(java.time.ZoneOffset.UTC),
            formatAt(formats, path),
        )
        is List<*> -> value.map { x1 -> wireOf(x1, formats, path + "[]") }
        is Map<*, *> -> value.entries.associate { (x1, x2) ->
            x1.toString() to wireOf(x2, formats, path + x1.toString())
        }
        else -> value
    }

    private fun wireInstant(value: java.time.OffsetDateTime, format: String?): String =
        if (format == "date") {
            value.withOffsetSameInstant(java.time.ZoneOffset.UTC).toLocalDate().toString()
        } else {
            value.withOffsetSameInstant(
                java.time.ZoneOffset.UTC,
            ).format(java.time.format.DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'"))
        }

    private fun outputOf(value: Any?): Map<String, Any?> =
        outputOfJson(jsonElementOfAny(wireOf(value, emptyMap())))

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
        val x1: Map<String, Any?> = valuesOf(mapOf(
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
        ), mapOf(listOf("expiresAt") to "date-time", listOf("createdAt") to "date-time"))

        val x0 = db.collection("ordersV1x0x0XGDBEIyG").document(x1["id"].toString())

        val x2 = db.batch()

        x2.set(x0, x1)

        for (x30 in input.lines) {
            x2.set(
                x0.collection("orderLinesV1x0x0XGDBEIyG").document(x30["id"].toString()),
                valuesOf(x30 + mapOf(
                    "orderId" to x1["id"],
                ), emptyMap()),
            )
        }

        x2.commit().await()

        return outputOf(x1)
    }
}
```
Imports: import com.github.primegraph.core.runtime.*; import com.google.firebase.auth.FirebaseAuth; import com.google.firebase.firestore.FirebaseFirestore; import java.math.BigDecimal; import java.time.LocalDate; import java.time.OffsetDateTime; import java.time.ZoneOffset; import java.util.UUID; import kotlinx.coroutines.tasks.await; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.longOrNull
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

    private static func OutputValidate(_ value: Any?, _ path: String) throws {
        guard (value as? [String: Any]) != nil else {
            throw Runtime.validationError(
                path: path,
                expected: "object",
                actual: Runtime.jsonTypeName(value)
            )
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

    private static func formatAt(_ formats: [[String]: String], _ path: [String]) -> String? {
        let x1 = formats.first { x2 in
            x2.key.count == path.count
                && zip(x2.key, path).allSatisfy { x3 in x3.0 == "*" || x3.0 == x3.1 }
        }

        return x1?.value
    }

    private static func instantOf(_ text: String, _ format: String) -> Date {
        if format == "date" {
            return Date(
                timeIntervalSince1970: Double(
                    (try? Runtime.parseTime(text, "ISO_DATE")) ?? 0
                ) / 1000.0
            )
        }

        return (Date(
            timeIntervalSince1970: Double((try? Runtime.parseTime(text, "ISO")) ?? 0) / 1000.0
        ))
    }

    private static func valueOf(
        _ value: Any?,
        _ formats: [[String]: String],
        _ path: [String]
    ) -> Any {
        if let x1 = value as? UUID {
            return x1.uuidString.lowercased()
        }

        if let x2 = value as? Date {
            return Timestamp(date: x2)
        }

        if let x3 = value as? String, let x4 = formatAt(formats, path) {
            return Timestamp(date: instantOf(x3, x4))
        }

        if let x5 = value as? [Any] {
            return x5.map { x6 in valueOf(x6, formats, path + ["[]"]) }
        }

        if let x7 = value as? [String: Any] {
            return Dictionary(
                uniqueKeysWithValues: x7.map { x8 in
                    (x8.key, valueOf(x8.value, formats, path + [x8.key]))
                }
            )
        }

        if value is String || value is NSNumber || value is NSNull {
            return value ?? NSNull()
        }

        if let x9 = value as? Encodable,
            let x10 = try? Runtime.jsonEncoder().encode(x9),
            let x11 = try? JSONSerialization.jsonObject(with: x10, options: [.fragmentsAllowed]) {
            return valueOf(x11, formats, path)
        }

        return value ?? NSNull()
    }

    private static func valuesOf(
        _ row: [String: Any],
        _ formats: [[String]: String]
    ) -> [String: Any] {
        return Dictionary(
            uniqueKeysWithValues: row.map { x1 in (x1.key, valueOf(x1.value, formats, [x1.key])) }
        )
    }

    private static func wireOf(
        _ value: Any?,
        _ formats: [[String]: String],
        _ path: [String] = []
    ) -> Any {
        if let x1 = value as? Timestamp {
            return wireInstant(x1.dateValue(), formatAt(formats, path))
        }

        if let x2 = value as? [Any] {
            return x2.map { x3 in wireOf(x3, formats, path + ["[]"]) }
        }

        if let x4 = value as? [String: Any] {
            return Dictionary(
                uniqueKeysWithValues: x4.map { x5 in
                    (x5.key, wireOf(x5.value, formats, path + [x5.key]))
                }
            )
        }

        return value ?? NSNull()
    }

    private static func wireInstant(_ value: Date, _ format: String?) -> String {
        if format == "date" {
            return Runtime.formatTime(value, "ISO_DATE")
        }

        return Runtime.formatTime(value, "ISO")
    }

    private static func outputOf(_ value: Any?) throws -> Output {
        let x0 = wireOf(value, [:])

        try OutputValidate(x0, "$")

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
        let x1: [String: Any] = valuesOf([
            "id": UUID().uuidString.lowercased(),
            "customerId": input.customerId,
            "status": "new",
            "total": input.total,
            "version": 0,
            "events": [],
            "createdAt": Runtime.formatTime(Date(), "ISO"),
        ], [["expiresAt"]: "date-time", ["createdAt"]: "date-time"])

        let x0 = db.collection("ordersV1x0x0XGDBEIyG").document(keyOf(x1["id"]))

        let x2 = db.batch()

        x2.setData(x1, forDocument: x0)

        for x30 in input.lines {
            var x8: [String: Any] = x30
            x8["orderId"] = x1["id"] ?? NSNull()
            x2.setData(
                valuesOf(x8, [:]),
                forDocument: x0.collection("orderLinesV1x0x0XGDBEIyG").document(keyOf(x30["id"]))
            )
        }

        try await x2.commit()

        return try outputOf(x1)
    }
}
```
Imports: import FirebaseAuth; import FirebaseFirestore; import Foundation; import PrimeGraphCore; import Runtime
Runtime helpers: formatTime, jsonDecoder, jsonEncoder, jsonTypeName, parseTime, validationError
Go:
```
--- connector/DslDatabaseConnectorFirestoreConnector/server/createorder.go
package server

import (
	"cloud.google.com/go/firestore"
	"context"
	"encoding/json"
	"fmt"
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
		"id":         TextUuid(),
		"customerId": strings.ToLower(input.CustomerId),
		"status":     "new",
		"total":      input.Total,
		"version":    0,
		"events":     []any{},
		"createdAt":  TimeNow(),
	}

	x0 := db.Collection("ordersV1x0x0XGDBEIyG").Doc(fmt.Sprint(x1["id"]))

	err = db.RunTransaction(ctx, func(ctx context.Context, x2 *firestore.Transaction) error {
		x3 := x2.Set(x0, x1)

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

	err = ValidateValue(x1, &SchemaSet{
		Root: &Schema{Type: "object"},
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
--- connector/DslDatabaseConnectorFirestoreConnector/server/utils.go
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
Imports: import "cloud.google.com/go/firestore"; import "context"; import "encoding/json"; import "fmt"; import "maps"; import "strings"; import cryptorand "crypto/rand"
Python:
```
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/__init__.py
from .create_order import CreateOrder
...
    'CreateOrder',
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/create_order.py
# mypy: disable-error-code="import-untyped"

from __future__ import annotations

from datetime import datetime, timezone
import json
import uuid

from typing import Any, ClassVar, Dict, List, Optional, Set

from pydantic import (
    BaseModel,
    ConfigDict,
    Field,
    StrictFloat,
    StrictStr,
    TypeAdapter,
    field_validator,
)

from firebase_admin import firestore
from typing_extensions import Self
import pprint

__all__ = ['CreateOrder']


class Input(BaseModel):
    """
    Input
    """
    customer_id: StrictStr = Field(
        ...,
        validation_alias="customerId",
        serialization_alias="customerId",
        pattern=r'^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$',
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

    @field_validator("customer_id", mode="before")
    @classmethod
    def _normalize_uuid(cls, value: Any) -> Any:
        """Read a uuid in either case; hold it in the canonical lowercase form"""
        return value.lower() if isinstance(value, str) else value


    def to_str(self) -> str:
        """Returns the string representation of the model using alias"""
        return pprint.pformat(self.model_dump(by_alias=True))

    def to_json(self) -> str:
        """Returns the JSON representation of the model using alias"""
        return json.dumps(self.to_dict())

    @classmethod
    def from_json(cls, json_str: str) -> Optional[Self]:
        """Create an instance of Input from a JSON string"""
        def _reject_json_constant(name: str) -> Any:
            raise ValueError("JSON does not state " + name)
        return cls.from_dict(json.loads(json_str, parse_constant=_reject_json_constant))

    def to_dict(self) -> Dict[str, Any]:
        """Return the dictionary representation of the model using alias.

        This has the following differences from calling pydantic's
        `self.model_dump(by_alias=True)`:

        * `None` is only added to the output dict for nullable fields that
          were set at model initialization. Other fields with value `None`
          are ignored.
        """
        excluded_fields: Set[str] = set([
        ])

        _dict = self.model_dump(
            by_alias=True,
            exclude=excluded_fields,
            exclude_none=True,
        )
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
        "createdAt": datetime.now(timezone.utc).isoformat(),
    }

    x0 = db.collection("ordersV1x0x0XGDBEIyG").document(str(x1["id"]))

    x2 = db.batch()

    x2.set(x0, x1)

    for x30 in input.lines:
        x2.set(x0.collection("orderLinesV1x0x0XGDBEIyG").document(str(x30["id"])), {
            **x30,
            "orderId": x1["id"],
        })

    x2.commit()

    return _validate_output(x1)
```
Imports: from .create_order import CreateOrder; from __future__ import annotations; from datetime import datetime, timezone; import json; import uuid; from typing import Any, ClassVar, Dict, List, Optional, Set; from pydantic import (; from firebase_admin import firestore; from typing_extensions import Self; import pprint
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
  Timestamp,
  collection,
  doc,
  setDoc,
  type Firestore,
} from 'firebase/firestore';
import type { Auth } from 'firebase/auth';
import { z } from 'zod';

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

function wireOf(
  value: unknown,
  dates: readonly (readonly string[])[] = [],
  path: readonly string[] = [],
): unknown {
  if (value instanceof Timestamp) {
    return wireInstant(value.toDate(), dates, path);
  }
  if (value instanceof Date) {
    return wireInstant(value, dates, path);
  }
  if (Array.isArray(value)) {
    return value.map((item) => wireOf(item, dates, [...path, '[]']));
  }
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, wireOf(item, dates, [...path, key])]),
    );
  }
  return value;
}

function wireInstant(
  value: Date,
  dates: readonly (readonly string[])[],
  path: readonly string[],
): string {
  const day = dates.some(
    (date) =>
      date.length === path.length &&
      date.every((segment, at) => segment === '*' || segment === path[at]),
  );
  return day ? value.toISOString().substring(0, 10) : value.toISOString();
}

export async function CreateMyOrder(db: Firestore, auth: Auth, input: Input): Promise<Output> {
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

  await setDoc(doc(collection(db, 'ordersV1x0x0XGDBEIyG'), String(x1.id)), x1);

  return OutputValidate(wireOf(x1));
}
--- src/connector/DslDatabaseConnectorFirestoreConnector/client/index.ts
export * from './CreateMyOrder.ts';
```
Imports: import { Timestamp, collection, doc, setDoc, type Firestore } from 'firebase/firestore';; import type { Auth } from 'firebase/auth';; import { z } from 'zod';
Kotlin:
```
--- src/main/kotlin/connector/DslDatabaseConnectorFirestoreConnector/CreateMyOrder.kt
package com.github.primegraph.dsldatabaseconnectorfirestoreconnector.DslDatabaseConnectorFirestoreConnector.connector

import com.github.primegraph.core.runtime.*

import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.firestore.FirebaseFirestore
import java.math.BigDecimal
import java.time.LocalDate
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

    private fun formatAt(formats: Map<List<String>, String>, path: List<String>): String? =
        formats.entries.firstOrNull { (x1, _) ->
            x1.size == path.size && x1.indices.all { x2 -> x1[x2] == "*" || x1[x2] == path[x2] }
        }?.value

    private fun instantOf(text: String, format: String): java.time.OffsetDateTime =
        if (format == "date") {
            java.time.LocalDate.parse(text.substringBefore('T'))
                .atStartOfDay(java.time.ZoneOffset.UTC)
                .toOffsetDateTime()
        } else {
            java.time.OffsetDateTime.parse(text)
        }

    private fun valueOf(value: Any?, formats: Map<List<String>, String>, path: List<String>): Any? {
        val x1 = formatAt(formats, path)

        return when (value) {
            is UUID -> value.toString()
            is OffsetDateTime ->
                com.google.firebase.Timestamp(java.util.Date.from(value.toInstant()))
            is String -> if (x1 == null) value else valueOf(instantOf(value, x1), formats, path)
            is LocalDate -> value.toString()
            is BigDecimal -> value.toString()
            is List<*> -> value.map { x2 -> valueOf(x2, formats, path + "[]") }
            is Map<*, *> -> value.entries.associate { (x2, x3) ->
                x2.toString() to valueOf(x3, formats, path + x2.toString())
            }
            is Boolean, is Number -> value
            else -> value?.let { x4 -> jsonElementOfSerializable(x4) }
                ?.let { x5 -> valueOf(plainOf(x5), formats, path) }
                ?: value
        }
    }

    private fun valuesOf(
        row: Map<String, Any?>,
        formats: Map<List<String>, String>,
    ): Map<String, Any?> = row.mapValues { (x1, x2) -> valueOf(x2, formats, listOf(x1)) }

    private fun wireOf(
        value: Any?,
        formats: Map<List<String>, String>,
        path: List<String> = emptyList(),
    ): Any? = when (value) {
        is com.google.firebase.Timestamp -> wireInstant(
            value.toDate().toInstant().atOffset(java.time.ZoneOffset.UTC),
            formatAt(formats, path),
        )
        is List<*> -> value.map { x1 -> wireOf(x1, formats, path + "[]") }
        is Map<*, *> -> value.entries.associate { (x1, x2) ->
            x1.toString() to wireOf(x2, formats, path + x1.toString())
        }
        else -> value
    }

    private fun wireInstant(value: java.time.OffsetDateTime, format: String?): String =
        if (format == "date") {
            value.withOffsetSameInstant(java.time.ZoneOffset.UTC).toLocalDate().toString()
        } else {
            value.withOffsetSameInstant(
                java.time.ZoneOffset.UTC,
            ).format(java.time.format.DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'"))
        }

    private fun outputOf(value: Any?): Map<String, Any?> =
        outputOfJson(jsonElementOfAny(wireOf(value, emptyMap())))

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

        val x1: Map<String, Any?> = valuesOf(mapOf(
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
        ), mapOf(listOf("expiresAt") to "date-time", listOf("createdAt") to "date-time"))

        db.collection("ordersV1x0x0XGDBEIyG").document(x1["id"].toString()).set(x1).await()

        return outputOf(x1)
    }
}
```
Imports: import com.github.primegraph.core.runtime.*; import com.google.firebase.auth.FirebaseAuth; import com.google.firebase.firestore.FirebaseFirestore; import java.math.BigDecimal; import java.time.LocalDate; import java.time.OffsetDateTime; import java.time.ZoneOffset; import java.util.UUID; import kotlinx.coroutines.tasks.await; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.longOrNull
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

    private static func OutputValidate(_ value: Any?, _ path: String) throws {
        guard (value as? [String: Any]) != nil else {
            throw Runtime.validationError(
                path: path,
                expected: "object",
                actual: Runtime.jsonTypeName(value)
            )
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

    private static func formatAt(_ formats: [[String]: String], _ path: [String]) -> String? {
        let x1 = formats.first { x2 in
            x2.key.count == path.count
                && zip(x2.key, path).allSatisfy { x3 in x3.0 == "*" || x3.0 == x3.1 }
        }

        return x1?.value
    }

    private static func instantOf(_ text: String, _ format: String) -> Date {
        if format == "date" {
            return Date(
                timeIntervalSince1970: Double(
                    (try? Runtime.parseTime(text, "ISO_DATE")) ?? 0
                ) / 1000.0
            )
        }

        return (Date(
            timeIntervalSince1970: Double((try? Runtime.parseTime(text, "ISO")) ?? 0) / 1000.0
        ))
    }

    private static func valueOf(
        _ value: Any?,
        _ formats: [[String]: String],
        _ path: [String]
    ) -> Any {
        if let x1 = value as? UUID {
            return x1.uuidString.lowercased()
        }

        if let x2 = value as? Date {
            return Timestamp(date: x2)
        }

        if let x3 = value as? String, let x4 = formatAt(formats, path) {
            return Timestamp(date: instantOf(x3, x4))
        }

        if let x5 = value as? [Any] {
            return x5.map { x6 in valueOf(x6, formats, path + ["[]"]) }
        }

        if let x7 = value as? [String: Any] {
            return Dictionary(
                uniqueKeysWithValues: x7.map { x8 in
                    (x8.key, valueOf(x8.value, formats, path + [x8.key]))
                }
            )
        }

        if value is String || value is NSNumber || value is NSNull {
            return value ?? NSNull()
        }

        if let x9 = value as? Encodable,
            let x10 = try? Runtime.jsonEncoder().encode(x9),
            let x11 = try? JSONSerialization.jsonObject(with: x10, options: [.fragmentsAllowed]) {
            return valueOf(x11, formats, path)
        }

        return value ?? NSNull()
    }

    private static func valuesOf(
        _ row: [String: Any],
        _ formats: [[String]: String]
    ) -> [String: Any] {
        return Dictionary(
            uniqueKeysWithValues: row.map { x1 in (x1.key, valueOf(x1.value, formats, [x1.key])) }
        )
    }

    private static func wireOf(
        _ value: Any?,
        _ formats: [[String]: String],
        _ path: [String] = []
    ) -> Any {
        if let x1 = value as? Timestamp {
            return wireInstant(x1.dateValue(), formatAt(formats, path))
        }

        if let x2 = value as? [Any] {
            return x2.map { x3 in wireOf(x3, formats, path + ["[]"]) }
        }

        if let x4 = value as? [String: Any] {
            return Dictionary(
                uniqueKeysWithValues: x4.map { x5 in
                    (x5.key, wireOf(x5.value, formats, path + [x5.key]))
                }
            )
        }

        return value ?? NSNull()
    }

    private static func wireInstant(_ value: Date, _ format: String?) -> String {
        if format == "date" {
            return Runtime.formatTime(value, "ISO_DATE")
        }

        return Runtime.formatTime(value, "ISO")
    }

    private static func outputOf(_ value: Any?) throws -> Output {
        let x0 = wireOf(value, [:])

        try OutputValidate(x0, "$")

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

        let x1: [String: Any] = valuesOf([
            "id": UUID().uuidString.lowercased(),
            "customerId": input.customerId,
            "status": "new",
            "total": input.total,
            "version": 0,
            "events": [],
            "placedBy": x10.uid,
            "createdAt": Runtime.formatTime(Date(), "ISO"),
        ], [["expiresAt"]: "date-time", ["createdAt"]: "date-time"])

        try await db.collection("ordersV1x0x0XGDBEIyG").document(keyOf(x1["id"])).setData(x1)

        return try outputOf(x1)
    }
}
```
Imports: import FirebaseAuth; import FirebaseFirestore; import Foundation; import PrimeGraphCore; import Runtime
Runtime helpers: formatTime, jsonDecoder, jsonEncoder, jsonTypeName, parseTime, validationError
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
  Timestamp,
  collection,
  doc,
  setDoc,
  type Firestore,
} from 'firebase/firestore';
import type { Auth } from 'firebase/auth';
import { z } from 'zod';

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

function wireOf(
  value: unknown,
  dates: readonly (readonly string[])[] = [],
  path: readonly string[] = [],
): unknown {
  if (value instanceof Timestamp) {
    return wireInstant(value.toDate(), dates, path);
  }
  if (value instanceof Date) {
    return wireInstant(value, dates, path);
  }
  if (Array.isArray(value)) {
    return value.map((item) => wireOf(item, dates, [...path, '[]']));
  }
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, wireOf(item, dates, [...path, key])]),
    );
  }
  return value;
}

function wireInstant(
  value: Date,
  dates: readonly (readonly string[])[],
  path: readonly string[],
): string {
  const day = dates.some(
    (date) =>
      date.length === path.length &&
      date.every((segment, at) => segment === '*' || segment === path[at]),
  );
  return day ? value.toISOString().substring(0, 10) : value.toISOString();
}

export async function UpsertCustomer(db: Firestore, auth: Auth, input: Input): Promise<Output> {
  const x1 = {
    id: input.id.toLowerCase(),
    email: input.email,
    displayName: input.displayName,
    createdAt: new Date(new Date().toISOString()),
  };

  await setDoc(doc(collection(db, 'customersV1x0x0XGDBEIyG'), String(input.id.toLowerCase())), x1);

  return OutputValidate(wireOf(x1));
}
--- src/connector/DslDatabaseConnectorFirestoreConnector/client/index.ts
export * from './UpsertCustomer.ts';
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/UpsertCustomer.ts
import { Timestamp, type Firestore } from 'firebase-admin/firestore';
import { z } from 'zod';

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

function wireOf(
  value: unknown,
  dates: readonly (readonly string[])[] = [],
  path: readonly string[] = [],
): unknown {
  if (value instanceof Timestamp) {
    return wireInstant(value.toDate(), dates, path);
  }
  if (value instanceof Date) {
    return wireInstant(value, dates, path);
  }
  if (Array.isArray(value)) {
    return value.map((item) => wireOf(item, dates, [...path, '[]']));
  }
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, wireOf(item, dates, [...path, key])]),
    );
  }
  return value;
}

function wireInstant(
  value: Date,
  dates: readonly (readonly string[])[],
  path: readonly string[],
): string {
  const day = dates.some(
    (date) =>
      date.length === path.length &&
      date.every((segment, at) => segment === '*' || segment === path[at]),
  );
  return day ? value.toISOString().substring(0, 10) : value.toISOString();
}

export async function UpsertCustomer(db: Firestore, input: Input): Promise<Output> {
  const x1 = {
    id: input.id.toLowerCase(),
    email: input.email,
    displayName: input.displayName,
    createdAt: new Date(new Date().toISOString()),
  };

  await db.collection('customersV1x0x0XGDBEIyG').doc(String(input.id.toLowerCase())).set(x1);

  return OutputValidate(wireOf(x1));
}
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/index.ts
export * from './UpsertCustomer.ts';
```
Imports: import { Timestamp, collection, doc, setDoc, type Firestore } from 'firebase/firestore';; import type { Auth } from 'firebase/auth';; import { z } from 'zod';; import { Timestamp, type Firestore } from 'firebase-admin/firestore';
Kotlin:
```
--- src/main/kotlin/connector/DslDatabaseConnectorFirestoreConnector/UpsertCustomer.kt
package com.github.primegraph.dsldatabaseconnectorfirestoreconnector.DslDatabaseConnectorFirestoreConnector.connector

import com.github.primegraph.core.runtime.*

import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.firestore.FirebaseFirestore
import java.math.BigDecimal
import java.time.LocalDate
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

    private fun formatAt(formats: Map<List<String>, String>, path: List<String>): String? =
        formats.entries.firstOrNull { (x1, _) ->
            x1.size == path.size && x1.indices.all { x2 -> x1[x2] == "*" || x1[x2] == path[x2] }
        }?.value

    private fun instantOf(text: String, format: String): java.time.OffsetDateTime =
        if (format == "date") {
            java.time.LocalDate.parse(text.substringBefore('T'))
                .atStartOfDay(java.time.ZoneOffset.UTC)
                .toOffsetDateTime()
        } else {
            java.time.OffsetDateTime.parse(text)
        }

    private fun valueOf(value: Any?, formats: Map<List<String>, String>, path: List<String>): Any? {
        val x1 = formatAt(formats, path)

        return when (value) {
            is UUID -> value.toString()
            is OffsetDateTime ->
                com.google.firebase.Timestamp(java.util.Date.from(value.toInstant()))
            is String -> if (x1 == null) value else valueOf(instantOf(value, x1), formats, path)
            is LocalDate -> value.toString()
            is BigDecimal -> value.toString()
            is List<*> -> value.map { x2 -> valueOf(x2, formats, path + "[]") }
            is Map<*, *> -> value.entries.associate { (x2, x3) ->
                x2.toString() to valueOf(x3, formats, path + x2.toString())
            }
            is Boolean, is Number -> value
            else -> value?.let { x4 -> jsonElementOfSerializable(x4) }
                ?.let { x5 -> valueOf(plainOf(x5), formats, path) }
                ?: value
        }
    }

    private fun valuesOf(
        row: Map<String, Any?>,
        formats: Map<List<String>, String>,
    ): Map<String, Any?> = row.mapValues { (x1, x2) -> valueOf(x2, formats, listOf(x1)) }

    private fun wireOf(
        value: Any?,
        formats: Map<List<String>, String>,
        path: List<String> = emptyList(),
    ): Any? = when (value) {
        is com.google.firebase.Timestamp -> wireInstant(
            value.toDate().toInstant().atOffset(java.time.ZoneOffset.UTC),
            formatAt(formats, path),
        )
        is List<*> -> value.map { x1 -> wireOf(x1, formats, path + "[]") }
        is Map<*, *> -> value.entries.associate { (x1, x2) ->
            x1.toString() to wireOf(x2, formats, path + x1.toString())
        }
        else -> value
    }

    private fun wireInstant(value: java.time.OffsetDateTime, format: String?): String =
        if (format == "date") {
            value.withOffsetSameInstant(java.time.ZoneOffset.UTC).toLocalDate().toString()
        } else {
            value.withOffsetSameInstant(
                java.time.ZoneOffset.UTC,
            ).format(java.time.format.DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'"))
        }

    private fun outputOf(value: Any?): Map<String, Any?> =
        outputOfJson(jsonElementOfAny(wireOf(value, emptyMap())))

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
        val x1: Map<String, Any?> = valuesOf(mapOf(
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
        ), mapOf(listOf("createdAt") to "date-time"))

        db.collection("customersV1x0x0XGDBEIyG").document(input.id.toString()).set(x1).await()

        return outputOf(x1)
    }
}
```
Imports: import com.github.primegraph.core.runtime.*; import com.google.firebase.auth.FirebaseAuth; import com.google.firebase.firestore.FirebaseFirestore; import java.math.BigDecimal; import java.time.LocalDate; import java.time.OffsetDateTime; import java.time.ZoneOffset; import java.util.UUID; import kotlinx.coroutines.tasks.await; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.longOrNull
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

    private static func OutputValidate(_ value: Any?, _ path: String) throws {
        guard (value as? [String: Any]) != nil else {
            throw Runtime.validationError(
                path: path,
                expected: "object",
                actual: Runtime.jsonTypeName(value)
            )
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

    private static func formatAt(_ formats: [[String]: String], _ path: [String]) -> String? {
        let x1 = formats.first { x2 in
            x2.key.count == path.count
                && zip(x2.key, path).allSatisfy { x3 in x3.0 == "*" || x3.0 == x3.1 }
        }

        return x1?.value
    }

    private static func instantOf(_ text: String, _ format: String) -> Date {
        if format == "date" {
            return Date(
                timeIntervalSince1970: Double(
                    (try? Runtime.parseTime(text, "ISO_DATE")) ?? 0
                ) / 1000.0
            )
        }

        return (Date(
            timeIntervalSince1970: Double((try? Runtime.parseTime(text, "ISO")) ?? 0) / 1000.0
        ))
    }

    private static func valueOf(
        _ value: Any?,
        _ formats: [[String]: String],
        _ path: [String]
    ) -> Any {
        if let x1 = value as? UUID {
            return x1.uuidString.lowercased()
        }

        if let x2 = value as? Date {
            return Timestamp(date: x2)
        }

        if let x3 = value as? String, let x4 = formatAt(formats, path) {
            return Timestamp(date: instantOf(x3, x4))
        }

        if let x5 = value as? [Any] {
            return x5.map { x6 in valueOf(x6, formats, path + ["[]"]) }
        }

        if let x7 = value as? [String: Any] {
            return Dictionary(
                uniqueKeysWithValues: x7.map { x8 in
                    (x8.key, valueOf(x8.value, formats, path + [x8.key]))
                }
            )
        }

        if value is String || value is NSNumber || value is NSNull {
            return value ?? NSNull()
        }

        if let x9 = value as? Encodable,
            let x10 = try? Runtime.jsonEncoder().encode(x9),
            let x11 = try? JSONSerialization.jsonObject(with: x10, options: [.fragmentsAllowed]) {
            return valueOf(x11, formats, path)
        }

        return value ?? NSNull()
    }

    private static func valuesOf(
        _ row: [String: Any],
        _ formats: [[String]: String]
    ) -> [String: Any] {
        return Dictionary(
            uniqueKeysWithValues: row.map { x1 in (x1.key, valueOf(x1.value, formats, [x1.key])) }
        )
    }

    private static func wireOf(
        _ value: Any?,
        _ formats: [[String]: String],
        _ path: [String] = []
    ) -> Any {
        if let x1 = value as? Timestamp {
            return wireInstant(x1.dateValue(), formatAt(formats, path))
        }

        if let x2 = value as? [Any] {
            return x2.map { x3 in wireOf(x3, formats, path + ["[]"]) }
        }

        if let x4 = value as? [String: Any] {
            return Dictionary(
                uniqueKeysWithValues: x4.map { x5 in
                    (x5.key, wireOf(x5.value, formats, path + [x5.key]))
                }
            )
        }

        return value ?? NSNull()
    }

    private static func wireInstant(_ value: Date, _ format: String?) -> String {
        if format == "date" {
            return Runtime.formatTime(value, "ISO_DATE")
        }

        return Runtime.formatTime(value, "ISO")
    }

    private static func outputOf(_ value: Any?) throws -> Output {
        let x0 = wireOf(value, [:])

        try OutputValidate(x0, "$")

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
        let x1: [String: Any] = valuesOf([
            "id": input.id,
            "email": input.email,
            "displayName": input.displayName,
            "createdAt": Runtime.formatTime(Date(), "ISO"),
        ], [["createdAt"]: "date-time"])

        try await db.collection("customersV1x0x0XGDBEIyG").document(keyOf(input.id)).setData(x1)

        return try outputOf(x1)
    }
}
```
Imports: import FirebaseAuth; import FirebaseFirestore; import Foundation; import PrimeGraphCore; import Runtime
Runtime helpers: formatTime, jsonDecoder, jsonEncoder, jsonTypeName, parseTime, validationError
Go:
```
--- connector/DslDatabaseConnectorFirestoreConnector/server/upsertcustomer.go
package server

import (
	"cloud.google.com/go/firestore"
	"context"
	"encoding/json"
	"fmt"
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
		"createdAt":   TimeNow(),
	}

	_, err = db.Collection("customersV1x0x0XGDBEIyG").Doc(fmt.Sprint(strings.ToLower(input.Id))).Set(ctx, x1)
	if err != nil {
		return
	}

	err = ValidateValue(x1, &SchemaSet{
		Root: &Schema{Type: "object"},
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
Imports: import "cloud.google.com/go/firestore"; import "context"; import "encoding/json"; import "fmt"; import "strings"
Python:
```
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/__init__.py
from .upsert_customer import UpsertCustomer
...
    'UpsertCustomer',
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/upsert_customer.py
# mypy: disable-error-code="import-untyped"

from __future__ import annotations

from datetime import datetime, timezone
import json

from typing import Any, ClassVar, Dict, List, Optional, Set

from pydantic import BaseModel, ConfigDict, Field, StrictStr, TypeAdapter, field_validator

from firebase_admin import firestore
from typing_extensions import Self
import pprint

__all__ = ['UpsertCustomer']


class Input(BaseModel):
    """
    Input
    """
    id: StrictStr = Field(..., pattern=r'^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$')
    email: StrictStr = Field(..., pattern=r'^[^@\s]+@[^@\s.]+(?:\.[^@\s.]+)*\.[A-Za-z]{2,}$')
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

    @field_validator("id", mode="before")
    @classmethod
    def _normalize_uuid(cls, value: Any) -> Any:
        """Read a uuid in either case; hold it in the canonical lowercase form"""
        return value.lower() if isinstance(value, str) else value


    def to_str(self) -> str:
        """Returns the string representation of the model using alias"""
        return pprint.pformat(self.model_dump(by_alias=True))

    def to_json(self) -> str:
        """Returns the JSON representation of the model using alias"""
        return json.dumps(self.to_dict())

    @classmethod
    def from_json(cls, json_str: str) -> Optional[Self]:
        """Create an instance of Input from a JSON string"""
        def _reject_json_constant(name: str) -> Any:
            raise ValueError("JSON does not state " + name)
        return cls.from_dict(json.loads(json_str, parse_constant=_reject_json_constant))

    def to_dict(self) -> Dict[str, Any]:
        """Return the dictionary representation of the model using alias.

        This has the following differences from calling pydantic's
        `self.model_dump(by_alias=True)`:

        * `None` is only added to the output dict for nullable fields that
          were set at model initialization. Other fields with value `None`
          are ignored.
        """
        excluded_fields: Set[str] = set([
        ])

        _dict = self.model_dump(
            by_alias=True,
            exclude=excluded_fields,
            exclude_none=True,
        )
        return _dict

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
        "createdAt": datetime.now(timezone.utc).isoformat(),
    }

    db.collection("customersV1x0x0XGDBEIyG").document(str(input.id)).set(x1)

    return _validate_output(x1)
```
Imports: from .upsert_customer import UpsertCustomer; from __future__ import annotations; from datetime import datetime, timezone; import json; from typing import Any, ClassVar, Dict, List, Optional, Set; from pydantic import BaseModel, ConfigDict, Field, StrictStr, TypeAdapter, field_validator; from firebase_admin import firestore; from typing_extensions import Self; import pprint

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
  Timestamp,
  collection,
  doc,
  getDoc,
  updateDoc,
  type Firestore,
} from 'firebase/firestore';
import type { Auth } from 'firebase/auth';
import { z } from 'zod';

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

function wireOf(
  value: unknown,
  dates: readonly (readonly string[])[] = [],
  path: readonly string[] = [],
): unknown {
  if (value instanceof Timestamp) {
    return wireInstant(value.toDate(), dates, path);
  }
  if (value instanceof Date) {
    return wireInstant(value, dates, path);
  }
  if (Array.isArray(value)) {
    return value.map((item) => wireOf(item, dates, [...path, '[]']));
  }
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, wireOf(item, dates, [...path, key])]),
    );
  }
  return value;
}

function wireInstant(
  value: Date,
  dates: readonly (readonly string[])[],
  path: readonly string[],
): string {
  const day = dates.some(
    (date) =>
      date.length === path.length &&
      date.every((segment, at) => segment === '*' || segment === path[at]),
  );
  return day ? value.toISOString().substring(0, 10) : value.toISOString();
}

export async function MarkOrderPaid(db: Firestore, auth: Auth, input: Input): Promise<Output> {
  const x0 = doc(collection(db, 'ordersV1x0x0XGDBEIyG'), String(input.orderId.toLowerCase()));
  const x1 = await getDoc(x0);
  const x2 = x1.data();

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

  await updateDoc(x0, x3);

  return OutputValidate(wireOf({ ...x2, ...x3 }));
}
--- src/connector/DslDatabaseConnectorFirestoreConnector/client/index.ts
export * from './MarkOrderPaid.ts';
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/MarkOrderPaid.ts
import { Timestamp, type Firestore } from 'firebase-admin/firestore';
import { z } from 'zod';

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

function wireOf(
  value: unknown,
  dates: readonly (readonly string[])[] = [],
  path: readonly string[] = [],
): unknown {
  if (value instanceof Timestamp) {
    return wireInstant(value.toDate(), dates, path);
  }
  if (value instanceof Date) {
    return wireInstant(value, dates, path);
  }
  if (Array.isArray(value)) {
    return value.map((item) => wireOf(item, dates, [...path, '[]']));
  }
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, wireOf(item, dates, [...path, key])]),
    );
  }
  return value;
}

function wireInstant(
  value: Date,
  dates: readonly (readonly string[])[],
  path: readonly string[],
): string {
  const day = dates.some(
    (date) =>
      date.length === path.length &&
      date.every((segment, at) => segment === '*' || segment === path[at]),
  );
  return day ? value.toISOString().substring(0, 10) : value.toISOString();
}

export async function MarkOrderPaid(db: Firestore, input: Input): Promise<Output> {
  const x0 = db.collection('ordersV1x0x0XGDBEIyG').doc(String(input.orderId.toLowerCase()));
  const x1 = await x0.get();
  const x2 = x1.data();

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

  await x0.update(x3);

  return OutputValidate(wireOf({ ...x2, ...x3 }));
}
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/index.ts
export * from './MarkOrderPaid.ts';
```
Imports: import { Timestamp, collection, doc, getDoc, updateDoc, type Firestore } from 'firebase/firestore';; import type { Auth } from 'firebase/auth';; import { z } from 'zod';; import { Timestamp, type Firestore } from 'firebase-admin/firestore';
Kotlin:
```
--- src/main/kotlin/connector/DslDatabaseConnectorFirestoreConnector/MarkOrderPaid.kt
package com.github.primegraph.dsldatabaseconnectorfirestoreconnector.DslDatabaseConnectorFirestoreConnector.connector

import com.github.primegraph.core.runtime.*

import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.firestore.FirebaseFirestore
import java.math.BigDecimal
import java.time.LocalDate
import java.time.OffsetDateTime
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

    private fun formatAt(formats: Map<List<String>, String>, path: List<String>): String? =
        formats.entries.firstOrNull { (x1, _) ->
            x1.size == path.size && x1.indices.all { x2 -> x1[x2] == "*" || x1[x2] == path[x2] }
        }?.value

    private fun instantOf(text: String, format: String): java.time.OffsetDateTime =
        if (format == "date") {
            java.time.LocalDate.parse(text.substringBefore('T'))
                .atStartOfDay(java.time.ZoneOffset.UTC)
                .toOffsetDateTime()
        } else {
            java.time.OffsetDateTime.parse(text)
        }

    private fun valueOf(value: Any?, formats: Map<List<String>, String>, path: List<String>): Any? {
        val x1 = formatAt(formats, path)

        return when (value) {
            is UUID -> value.toString()
            is OffsetDateTime ->
                com.google.firebase.Timestamp(java.util.Date.from(value.toInstant()))
            is String -> if (x1 == null) value else valueOf(instantOf(value, x1), formats, path)
            is LocalDate -> value.toString()
            is BigDecimal -> value.toString()
            is List<*> -> value.map { x2 -> valueOf(x2, formats, path + "[]") }
            is Map<*, *> -> value.entries.associate { (x2, x3) ->
                x2.toString() to valueOf(x3, formats, path + x2.toString())
            }
            is Boolean, is Number -> value
            else -> value?.let { x4 -> jsonElementOfSerializable(x4) }
                ?.let { x5 -> valueOf(plainOf(x5), formats, path) }
                ?: value
        }
    }

    private fun valuesOf(
        row: Map<String, Any?>,
        formats: Map<List<String>, String>,
    ): Map<String, Any?> = row.mapValues { (x1, x2) -> valueOf(x2, formats, listOf(x1)) }

    private fun wireOf(
        value: Any?,
        formats: Map<List<String>, String>,
        path: List<String> = emptyList(),
    ): Any? = when (value) {
        is com.google.firebase.Timestamp -> wireInstant(
            value.toDate().toInstant().atOffset(java.time.ZoneOffset.UTC),
            formatAt(formats, path),
        )
        is List<*> -> value.map { x1 -> wireOf(x1, formats, path + "[]") }
        is Map<*, *> -> value.entries.associate { (x1, x2) ->
            x1.toString() to wireOf(x2, formats, path + x1.toString())
        }
        else -> value
    }

    private fun wireInstant(value: java.time.OffsetDateTime, format: String?): String =
        if (format == "date") {
            value.withOffsetSameInstant(java.time.ZoneOffset.UTC).toLocalDate().toString()
        } else {
            value.withOffsetSameInstant(
                java.time.ZoneOffset.UTC,
            ).format(java.time.format.DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'"))
        }

    private fun outputOf(value: Any?): Map<String, Any?> =
        outputOfJson(jsonElementOfAny(wireOf(value, emptyMap())))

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

        val x2 = x1.data.orEmpty()

        if (!((x2["status"] == "new"))) {
            throw DslThrow(DslError("PRECONDITION_FAILED", "precondition failed"))
        }

        val x3: Map<String, Any?> = valuesOf(mapOf(
            "status" to "paid",
            "version" to (((x2["version"] as? Long) ?: 0L) + 1L),
            "events" to (((x2["events"] as? List<*>) ?: emptyList<Any?>()) + "paid"),
            "secretNote" to null,
        ), mapOf(listOf("expiresAt") to "date-time", listOf("createdAt") to "date-time"))

        x0.update(x3).await()

        return outputOf(x2 + x3)
    }
}
```
Imports: import com.github.primegraph.core.runtime.*; import com.google.firebase.auth.FirebaseAuth; import com.google.firebase.firestore.FirebaseFirestore; import java.math.BigDecimal; import java.time.LocalDate; import java.time.OffsetDateTime; import java.util.UUID; import kotlinx.coroutines.tasks.await; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.longOrNull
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

    private static func OutputValidate(_ value: Any?, _ path: String) throws {
        guard (value as? [String: Any]) != nil else {
            throw Runtime.validationError(
                path: path,
                expected: "object",
                actual: Runtime.jsonTypeName(value)
            )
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

    private static func formatAt(_ formats: [[String]: String], _ path: [String]) -> String? {
        let x1 = formats.first { x2 in
            x2.key.count == path.count
                && zip(x2.key, path).allSatisfy { x3 in x3.0 == "*" || x3.0 == x3.1 }
        }

        return x1?.value
    }

    private static func instantOf(_ text: String, _ format: String) -> Date {
        if format == "date" {
            return Date(
                timeIntervalSince1970: Double(
                    (try? Runtime.parseTime(text, "ISO_DATE")) ?? 0
                ) / 1000.0
            )
        }

        return (Date(
            timeIntervalSince1970: Double((try? Runtime.parseTime(text, "ISO")) ?? 0) / 1000.0
        ))
    }

    private static func valueOf(
        _ value: Any?,
        _ formats: [[String]: String],
        _ path: [String]
    ) -> Any {
        if let x1 = value as? UUID {
            return x1.uuidString.lowercased()
        }

        if let x2 = value as? Date {
            return Timestamp(date: x2)
        }

        if let x3 = value as? String, let x4 = formatAt(formats, path) {
            return Timestamp(date: instantOf(x3, x4))
        }

        if let x5 = value as? [Any] {
            return x5.map { x6 in valueOf(x6, formats, path + ["[]"]) }
        }

        if let x7 = value as? [String: Any] {
            return Dictionary(
                uniqueKeysWithValues: x7.map { x8 in
                    (x8.key, valueOf(x8.value, formats, path + [x8.key]))
                }
            )
        }

        if value is String || value is NSNumber || value is NSNull {
            return value ?? NSNull()
        }

        if let x9 = value as? Encodable,
            let x10 = try? Runtime.jsonEncoder().encode(x9),
            let x11 = try? JSONSerialization.jsonObject(with: x10, options: [.fragmentsAllowed]) {
            return valueOf(x11, formats, path)
        }

        return value ?? NSNull()
    }

    private static func valuesOf(
        _ row: [String: Any],
        _ formats: [[String]: String]
    ) -> [String: Any] {
        return Dictionary(
            uniqueKeysWithValues: row.map { x1 in (x1.key, valueOf(x1.value, formats, [x1.key])) }
        )
    }

    private static func wireOf(
        _ value: Any?,
        _ formats: [[String]: String],
        _ path: [String] = []
    ) -> Any {
        if let x1 = value as? Timestamp {
            return wireInstant(x1.dateValue(), formatAt(formats, path))
        }

        if let x2 = value as? [Any] {
            return x2.map { x3 in wireOf(x3, formats, path + ["[]"]) }
        }

        if let x4 = value as? [String: Any] {
            return Dictionary(
                uniqueKeysWithValues: x4.map { x5 in
                    (x5.key, wireOf(x5.value, formats, path + [x5.key]))
                }
            )
        }

        return value ?? NSNull()
    }

    private static func wireInstant(_ value: Date, _ format: String?) -> String {
        if format == "date" {
            return Runtime.formatTime(value, "ISO_DATE")
        }

        return Runtime.formatTime(value, "ISO")
    }

    private static func outputOf(_ value: Any?) throws -> Output {
        let x0 = wireOf(value, [:])

        try OutputValidate(x0, "$")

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

        let x2 = x1.data() ?? [:]

        if !(((x2["status"] as? String) == "new")) {
            throw DslError(code: "PRECONDITION_FAILED", payload: "precondition failed")
        }

        let x3: [String: Any] = valuesOf([
            "status": "paid",
            "version": ((x2["version"] as? Int64) ?? 0) + 1,
            "events": ((x2["events"] as? [String]) ?? []) + ["paid"],
            "secretNote": NSNull(),
        ], [["expiresAt"]: "date-time", ["createdAt"]: "date-time"])

        try await x0.updateData(x3)

        let x5 = x2.merging(x3) { _, x9 in x9 }

        return try outputOf(x5)
    }
}
```
Imports: import FirebaseAuth; import FirebaseFirestore; import Foundation; import PrimeGraphCore; import Runtime
Runtime helpers: formatTime, jsonDecoder, jsonEncoder, jsonTypeName, parseTime, validationError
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
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
	"maps"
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

	x2 := x1.Data()

	x60 := OptString(x2["status"])

	if !(x60 != nil && *x60 == "new") {
		err = errors.New("precondition failed")
		return
	}

	x42 := AsInt64(x2["version"])

	x44, _ := x2["events"].([]any)

	x3 := map[string]any{
		"status":     "paid",
		"version":    x42 + 1,
		"events":     append(x44, "paid"),
		"secretNote": nil,
	}

	_, err = x0.Set(ctx, x3, firestore.MergeAll)
	if err != nil {
		return
	}

	x7 := maps.Clone(x2)
	x7["status"] = x3["status"]
	x7["version"] = x3["version"]
	x7["events"] = x3["events"]
	x7["secretNote"] = x3["secretNote"]

	err = ValidateValue(x7, &SchemaSet{
		Root: &Schema{Type: "object"},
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
--- connector/DslDatabaseConnectorFirestoreConnector/server/utils.go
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
Imports: import "cloud.google.com/go/firestore"; import "context"; import "encoding/json"; import "errors"; import "fmt"; import "google.golang.org/grpc/codes"; import "google.golang.org/grpc/status"; import "maps"; import "strings"; import "math"; import "reflect"; import "strconv"
Python:
```
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/__init__.py
from .mark_order_paid import MarkOrderPaid
...
    'MarkOrderPaid',
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/mark_order_paid.py
# mypy: disable-error-code="import-untyped"

from __future__ import annotations

import json

from typing import Any, ClassVar, Dict, List, Optional, Set

from pydantic import BaseModel, ConfigDict, Field, StrictStr, TypeAdapter, field_validator

from firebase_admin import firestore
from typing_extensions import Self
import pprint

__all__ = ['MarkOrderPaid']


class Input(BaseModel):
    """
    Input
    """
    order_id: StrictStr = Field(
        ...,
        validation_alias="orderId",
        serialization_alias="orderId",
        pattern=r'^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$',
    )
    __properties: ClassVar[List[str]] = ["orderId"]

    model_config = ConfigDict(
        populate_by_name=True,
        validate_assignment=True,
        protected_namespaces=(),
        allow_inf_nan=False,
        extra='forbid',
    )

    @field_validator("order_id", mode="before")
    @classmethod
    def _normalize_uuid(cls, value: Any) -> Any:
        """Read a uuid in either case; hold it in the canonical lowercase form"""
        return value.lower() if isinstance(value, str) else value


    def to_str(self) -> str:
        """Returns the string representation of the model using alias"""
        return pprint.pformat(self.model_dump(by_alias=True))

    def to_json(self) -> str:
        """Returns the JSON representation of the model using alias"""
        return json.dumps(self.to_dict())

    @classmethod
    def from_json(cls, json_str: str) -> Optional[Self]:
        """Create an instance of Input from a JSON string"""
        def _reject_json_constant(name: str) -> Any:
            raise ValueError("JSON does not state " + name)
        return cls.from_dict(json.loads(json_str, parse_constant=_reject_json_constant))

    def to_dict(self) -> Dict[str, Any]:
        """Return the dictionary representation of the model using alias.

        This has the following differences from calling pydantic's
        `self.model_dump(by_alias=True)`:

        * `None` is only added to the output dict for nullable fields that
          were set at model initialization. Other fields with value `None`
          are ignored.
        """
        excluded_fields: Set[str] = set([
        ])

        _dict = self.model_dump(
            by_alias=True,
            exclude=excluded_fields,
            exclude_none=True,
        )
        return _dict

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

    x2 = x1.to_dict()

    if not (x2.get("status") == "new"):
        raise ValueError("precondition failed")

    x3 = {
        "status": "paid",
        "version": (x2.get("version", 0) + 1),
        "events": [*x2.get("events", []), "paid"],
        "secretNote": None,
    }

    x0.update(x3)

    return _validate_output({**x2, **x3})
```
Imports: from .mark_order_paid import MarkOrderPaid; from __future__ import annotations; import json; from typing import Any, ClassVar, Dict, List, Optional, Set; from pydantic import BaseModel, ConfigDict, Field, StrictStr, TypeAdapter, field_validator; from firebase_admin import firestore; from typing_extensions import Self; import pprint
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

export async function CancelStaleOrders(db: Firestore, auth: Auth, input: Input): Promise<Output> {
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
    const x4 = x3.data();

    x2.update(x3.ref, {
      status: 'cancelled',
      events: (x4.events ?? []).filter((x9: any) => x9 !== 'paid'),
    });
  }

  await x2.commit();

  return OutputValidate({ count: x1.docs.length });
}
--- src/connector/DslDatabaseConnectorFirestoreConnector/client/index.ts
export * from './CancelStaleOrders.ts';
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/CancelStaleOrders.ts
import { Filter, type Firestore } from 'firebase-admin/firestore';
import { z } from 'zod';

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

export async function CancelStaleOrders(db: Firestore, input: Input): Promise<Output> {
  const x1 = await db.collection('ordersV1x0x0XGDBEIyG')
    .where(Filter.where('status', '==', 'new'))
    .where(Filter.where('createdAt', '<', input.before))
    .limit(Number(500))
    .get();

  const x2 = db.batch();

  for (const x3 of x1.docs) {
    const x4 = x3.data();

    x2.update(x3.ref, {
      status: 'cancelled',
      events: (x4.events ?? []).filter((x9: any) => x9 !== 'paid'),
    });
  }

  await x2.commit();

  return OutputValidate({ count: x1.docs.length });
}
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/index.ts
export * from './CancelStaleOrders.ts';
```
Imports: import { collection, getDocs, limit, query, where, writeBatch, type Firestore } from 'firebase/firestore';; import type { Auth } from 'firebase/auth';; import { z } from 'zod';; import { Filter, type Firestore } from 'firebase-admin/firestore';
Kotlin:
```
--- src/main/kotlin/connector/DslDatabaseConnectorFirestoreConnector/CancelStaleOrders.kt
package com.github.primegraph.dsldatabaseconnectorfirestoreconnector.DslDatabaseConnectorFirestoreConnector.connector

import com.github.primegraph.core.runtime.*

import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.firestore.FirebaseFirestore
import java.math.BigDecimal
import java.time.LocalDate
import java.time.OffsetDateTime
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
            val number = longOf(value) ?: fail(path, "integer", kindOf(value))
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

    private fun formatAt(formats: Map<List<String>, String>, path: List<String>): String? =
        formats.entries.firstOrNull { (x1, _) ->
            x1.size == path.size && x1.indices.all { x2 -> x1[x2] == "*" || x1[x2] == path[x2] }
        }?.value

    private fun instantOf(text: String, format: String): java.time.OffsetDateTime =
        if (format == "date") {
            java.time.LocalDate.parse(text.substringBefore('T'))
                .atStartOfDay(java.time.ZoneOffset.UTC)
                .toOffsetDateTime()
        } else {
            java.time.OffsetDateTime.parse(text)
        }

    private fun valueOf(value: Any?, formats: Map<List<String>, String>, path: List<String>): Any? {
        val x1 = formatAt(formats, path)

        return when (value) {
            is UUID -> value.toString()
            is OffsetDateTime ->
                com.google.firebase.Timestamp(java.util.Date.from(value.toInstant()))
            is String -> if (x1 == null) value else valueOf(instantOf(value, x1), formats, path)
            is LocalDate -> value.toString()
            is BigDecimal -> value.toString()
            is List<*> -> value.map { x2 -> valueOf(x2, formats, path + "[]") }
            is Map<*, *> -> value.entries.associate { (x2, x3) ->
                x2.toString() to valueOf(x3, formats, path + x2.toString())
            }
            is Boolean, is Number -> value
            else -> value?.let { x4 -> jsonElementOfSerializable(x4) }
                ?.let { x5 -> valueOf(plainOf(x5), formats, path) }
                ?: value
        }
    }

    private fun valuesOf(
        row: Map<String, Any?>,
        formats: Map<List<String>, String>,
    ): Map<String, Any?> = row.mapValues { (x1, x2) -> valueOf(x2, formats, listOf(x1)) }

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

    private fun boundOf(value: Any, formats: Map<List<String>, String>, path: List<String>): Any =
        valueOf(value, formats, path) ?: value

    private fun wireOf(
        value: Any?,
        formats: Map<List<String>, String>,
        path: List<String> = emptyList(),
    ): Any? = when (value) {
        is com.google.firebase.Timestamp -> wireInstant(
            value.toDate().toInstant().atOffset(java.time.ZoneOffset.UTC),
            formatAt(formats, path),
        )
        is List<*> -> value.map { x1 -> wireOf(x1, formats, path + "[]") }
        is Map<*, *> -> value.entries.associate { (x1, x2) ->
            x1.toString() to wireOf(x2, formats, path + x1.toString())
        }
        else -> value
    }

    private fun wireInstant(value: java.time.OffsetDateTime, format: String?): String =
        if (format == "date") {
            value.withOffsetSameInstant(java.time.ZoneOffset.UTC).toLocalDate().toString()
        } else {
            value.withOffsetSameInstant(
                java.time.ZoneOffset.UTC,
            ).format(java.time.format.DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'"))
        }

    private fun outputOf(value: Any?): Output =
        outputOfJson(jsonElementOfAny(wireOf(value, emptyMap())))

    private fun outputOfJson(value: JsonElement): Output {
        validateOutput(value)
        return ktJson.decodeFromJsonElement(integralJson(value))
    }

    suspend operator fun invoke(db: FirebaseFirestore, auth: FirebaseAuth, input: Input): Output {
        val x1 = db.collection("ordersV1x0x0XGDBEIyG")
            .whereEqualTo("status", "new")
            .whereLessThan(
                "createdAt",
                boundOf(
                    input.before,
                    mapOf(listOf("expiresAt") to "date-time", listOf("createdAt") to "date-time"),
                    listOf("createdAt"),
                ),
            )
            .limit(500L)
            .get()
            .await()

        val x2 = db.batch()

        for (x3 in x1.documents) {
            val x4 = x3.data.orEmpty()

            x2.update(x3.reference, valuesOf(mapOf(
                "status" to "cancelled",
                "events" to
                    ((x4["events"] as? List<*>) ?: emptyList<Any?>()).filter { x9 -> x9 != "paid" },
            ), mapOf(listOf("expiresAt") to "date-time", listOf("createdAt") to "date-time")))
        }

        x2.commit().await()

        return outputOf(mapOf(
            "count" to x1.documents.size.toLong(),
        ))
    }
}
```
Imports: import com.github.primegraph.core.runtime.*; import com.google.firebase.auth.FirebaseAuth; import com.google.firebase.firestore.FirebaseFirestore; import java.math.BigDecimal; import java.time.LocalDate; import java.time.OffsetDateTime; import java.util.UUID; import kotlinx.coroutines.tasks.await; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.longOrNull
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

    private static func OutputValidate(_ value: Any?, _ path: String) throws {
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
            try OutputValidate1(x3, path + "/count")
        }
    }

    private static func OutputValidate1(_ value: Any?, _ path: String) throws {
        guard Runtime.isJsonInteger(value) else {
            throw Runtime.validationError(
                path: path,
                expected: "integer",
                actual: Runtime.jsonTypeName(value)
            )
        }
    }

    private static func formatAt(_ formats: [[String]: String], _ path: [String]) -> String? {
        let x1 = formats.first { x2 in
            x2.key.count == path.count
                && zip(x2.key, path).allSatisfy { x3 in x3.0 == "*" || x3.0 == x3.1 }
        }

        return x1?.value
    }

    private static func instantOf(_ text: String, _ format: String) -> Date {
        if format == "date" {
            return Date(
                timeIntervalSince1970: Double(
                    (try? Runtime.parseTime(text, "ISO_DATE")) ?? 0
                ) / 1000.0
            )
        }

        return (Date(
            timeIntervalSince1970: Double((try? Runtime.parseTime(text, "ISO")) ?? 0) / 1000.0
        ))
    }

    private static func valueOf(
        _ value: Any?,
        _ formats: [[String]: String],
        _ path: [String]
    ) -> Any {
        if let x1 = value as? UUID {
            return x1.uuidString.lowercased()
        }

        if let x2 = value as? Date {
            return Timestamp(date: x2)
        }

        if let x3 = value as? String, let x4 = formatAt(formats, path) {
            return Timestamp(date: instantOf(x3, x4))
        }

        if let x5 = value as? [Any] {
            return x5.map { x6 in valueOf(x6, formats, path + ["[]"]) }
        }

        if let x7 = value as? [String: Any] {
            return Dictionary(
                uniqueKeysWithValues: x7.map { x8 in
                    (x8.key, valueOf(x8.value, formats, path + [x8.key]))
                }
            )
        }

        if value is String || value is NSNumber || value is NSNull {
            return value ?? NSNull()
        }

        if let x9 = value as? Encodable,
            let x10 = try? Runtime.jsonEncoder().encode(x9),
            let x11 = try? JSONSerialization.jsonObject(with: x10, options: [.fragmentsAllowed]) {
            return valueOf(x11, formats, path)
        }

        return value ?? NSNull()
    }

    private static func valuesOf(
        _ row: [String: Any],
        _ formats: [[String]: String]
    ) -> [String: Any] {
        return Dictionary(
            uniqueKeysWithValues: row.map { x1 in (x1.key, valueOf(x1.value, formats, [x1.key])) }
        )
    }

    private static func wireOf(
        _ value: Any?,
        _ formats: [[String]: String],
        _ path: [String] = []
    ) -> Any {
        if let x1 = value as? Timestamp {
            return wireInstant(x1.dateValue(), formatAt(formats, path))
        }

        if let x2 = value as? [Any] {
            return x2.map { x3 in wireOf(x3, formats, path + ["[]"]) }
        }

        if let x4 = value as? [String: Any] {
            return Dictionary(
                uniqueKeysWithValues: x4.map { x5 in
                    (x5.key, wireOf(x5.value, formats, path + [x5.key]))
                }
            )
        }

        return value ?? NSNull()
    }

    private static func wireInstant(_ value: Date, _ format: String?) -> String {
        if format == "date" {
            return Runtime.formatTime(value, "ISO_DATE")
        }

        return Runtime.formatTime(value, "ISO")
    }

    private static func outputOf(_ value: Any?) throws -> Output {
        let x0 = wireOf(value, [:])

        try OutputValidate(x0, "$")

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
            .whereField(
                "createdAt",
                isLessThan: valueOf(
                    input.before,
                    [["expiresAt"]: "date-time", ["createdAt"]: "date-time"],
                    ["createdAt"]
                )
            )
            .limit(to: Int(500))
            .getDocuments()

        let x2 = db.batch()

        for x3 in x1.documents {
            let x4 = x3.data()

            x2.updateData(valuesOf([
                "status": "cancelled",
                "events": ((x4["events"] as? [String]) ?? []).filter { x9 in x9 != "paid" },
            ], [["expiresAt"]: "date-time", ["createdAt"]: "date-time"]), forDocument: x3.reference)
        }

        try await x2.commit()

        return try outputOf([
            "count": x1.documents.count,
        ])
    }
}
```
Imports: import FirebaseAuth; import FirebaseFirestore; import Foundation; import PrimeGraphCore; import Runtime
Runtime helpers: formatTime, isJsonInteger, jsonDecoder, jsonEncoder, jsonTypeName, parseInstant, parseTime, validationError
Go:
```
--- connector/DslDatabaseConnectorFirestoreConnector/server/cancelstaleorders.go
package server

import (
	"cloud.google.com/go/firestore"
	"context"
	"encoding/json"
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
			x4 := x3.Data()

			x42, _ := x4["events"].([]any)
			x43 := make([]any, 0, len(x42))

			for _, x9 := range x42 {
				if x9 != "paid" {
					x43 = append(x43, x9)
				}
			}

			x5 := x2.Set(x3.Ref, map[string]any{
				"status": "cancelled",
				"events": x43,
			}, firestore.MergeAll)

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

	err = ValidateValue(x8, &SchemaSet{
		Root: &Schema{
			Type:     "object",
			Closed:   true,
			Required: []string{"count"},
			Properties: map[string]*Schema{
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
Imports: import "cloud.google.com/go/firestore"; import "context"; import "encoding/json"; import "time"
Python:
```
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/__init__.py
from .cancel_stale_orders import CancelStaleOrders
...
    'CancelStaleOrders',
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/cancel_stale_orders.py
# mypy: disable-error-code="import-untyped"

from __future__ import annotations

from datetime import datetime, timezone
import json

from typing import Annotated, Any, ClassVar, Dict, List, Optional, Set

from pydantic import BaseModel, BeforeValidator, ConfigDict, StrictInt

from firebase_admin import firestore
from primegraph_core import whole_int
from typing_extensions import Self
import pprint

__all__ = ['CancelStaleOrders']


class Input(BaseModel):
    """
    Input
    """
    before: datetime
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
        return json.dumps(self.to_dict())

    @classmethod
    def from_json(cls, json_str: str) -> Optional[Self]:
        """Create an instance of Input from a JSON string"""
        def _reject_json_constant(name: str) -> Any:
            raise ValueError("JSON does not state " + name)
        return cls.from_dict(json.loads(json_str, parse_constant=_reject_json_constant))

    def to_dict(self) -> Dict[str, Any]:
        """Return the dictionary representation of the model using alias.

        This has the following differences from calling pydantic's
        `self.model_dump(by_alias=True)`:

        * `None` is only added to the output dict for nullable fields that
          were set at model initialization. Other fields with value `None`
          are ignored.
        """
        excluded_fields: Set[str] = set([
        ])

        _dict = self.model_dump(
            by_alias=True,
            exclude=excluded_fields,
            exclude_none=True,
        )
        return _dict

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
        return json.dumps(self.to_dict())

    @classmethod
    def from_json(cls, json_str: str) -> Optional[Self]:
        """Create an instance of Output from a JSON string"""
        def _reject_json_constant(name: str) -> Any:
            raise ValueError("JSON does not state " + name)
        return cls.from_dict(json.loads(json_str, parse_constant=_reject_json_constant))

    def to_dict(self) -> Dict[str, Any]:
        """Return the dictionary representation of the model using alias.

        This has the following differences from calling pydantic's
        `self.model_dump(by_alias=True)`:

        * `None` is only added to the output dict for nullable fields that
          were set at model initialization. Other fields with value `None`
          are ignored.
        """
        excluded_fields: Set[str] = set([
        ])

        _dict = self.model_dump(
            by_alias=True,
            exclude=excluded_fields,
            exclude_none=True,
        )
        return _dict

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
        x4 = x3.to_dict()

        x2.update(x3.reference, {
            "status": "cancelled",
            "events": [x9 for x9 in x4.get("events", []) if x9 != "paid"],
        })

    x2.commit()

    return Output.validate_value({"count": len(x1)})
```
Imports: from .cancel_stale_orders import CancelStaleOrders; from __future__ import annotations; from datetime import datetime, timezone; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional, Set; from pydantic import BaseModel, BeforeValidator, ConfigDict, StrictInt; from firebase_admin import firestore; from primegraph_core import whole_int; from typing_extensions import Self; import pprint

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
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDoc,
  type Firestore,
} from 'firebase/firestore';
import type { Auth } from 'firebase/auth';
import { z } from 'zod';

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

function wireOf(
  value: unknown,
  dates: readonly (readonly string[])[] = [],
  path: readonly string[] = [],
): unknown {
  if (value instanceof Timestamp) {
    return wireInstant(value.toDate(), dates, path);
  }
  if (value instanceof Date) {
    return wireInstant(value, dates, path);
  }
  if (Array.isArray(value)) {
    return value.map((item) => wireOf(item, dates, [...path, '[]']));
  }
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, wireOf(item, dates, [...path, key])]),
    );
  }
  return value;
}

function wireInstant(
  value: Date,
  dates: readonly (readonly string[])[],
  path: readonly string[],
): string {
  const day = dates.some(
    (date) =>
      date.length === path.length &&
      date.every((segment, at) => segment === '*' || segment === path[at]),
  );
  return day ? value.toISOString().substring(0, 10) : value.toISOString();
}

export async function DeleteOrder(db: Firestore, auth: Auth, input: Input): Promise<Output | null> {
  const x0 = doc(collection(db, 'ordersV1x0x0XGDBEIyG'), String(input.orderId.toLowerCase()));
  const x1 = await getDoc(x0);
  const x2 = x1.data();

  if (x2 === undefined) {
    return null;
  }

  await deleteDoc(x0);

  return OutputValidate(wireOf(x2));
}
--- src/connector/DslDatabaseConnectorFirestoreConnector/client/index.ts
export * from './DeleteOrder.ts';
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/DeleteOrder.ts
import { Timestamp, type Firestore } from 'firebase-admin/firestore';
import { z } from 'zod';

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

function wireOf(
  value: unknown,
  dates: readonly (readonly string[])[] = [],
  path: readonly string[] = [],
): unknown {
  if (value instanceof Timestamp) {
    return wireInstant(value.toDate(), dates, path);
  }
  if (value instanceof Date) {
    return wireInstant(value, dates, path);
  }
  if (Array.isArray(value)) {
    return value.map((item) => wireOf(item, dates, [...path, '[]']));
  }
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, wireOf(item, dates, [...path, key])]),
    );
  }
  return value;
}

function wireInstant(
  value: Date,
  dates: readonly (readonly string[])[],
  path: readonly string[],
): string {
  const day = dates.some(
    (date) =>
      date.length === path.length &&
      date.every((segment, at) => segment === '*' || segment === path[at]),
  );
  return day ? value.toISOString().substring(0, 10) : value.toISOString();
}

export async function DeleteOrder(db: Firestore, input: Input): Promise<Output | null> {
  const x0 = db.collection('ordersV1x0x0XGDBEIyG').doc(String(input.orderId.toLowerCase()));
  const x1 = await x0.get();
  const x2 = x1.data();

  if (x2 === undefined) {
    return null;
  }

  await x0.delete();

  return OutputValidate(wireOf(x2));
}
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/index.ts
export * from './DeleteOrder.ts';
```
Imports: import { Timestamp, collection, deleteDoc, doc, getDoc, type Firestore } from 'firebase/firestore';; import type { Auth } from 'firebase/auth';; import { z } from 'zod';; import { Timestamp, type Firestore } from 'firebase-admin/firestore';
Kotlin:
```
--- src/main/kotlin/connector/DslDatabaseConnectorFirestoreConnector/DeleteOrder.kt
package com.github.primegraph.dsldatabaseconnectorfirestoreconnector.DslDatabaseConnectorFirestoreConnector.connector

import com.github.primegraph.core.runtime.*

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

    private fun formatAt(formats: Map<List<String>, String>, path: List<String>): String? =
        formats.entries.firstOrNull { (x1, _) ->
            x1.size == path.size && x1.indices.all { x2 -> x1[x2] == "*" || x1[x2] == path[x2] }
        }?.value

    private fun wireOf(
        value: Any?,
        formats: Map<List<String>, String>,
        path: List<String> = emptyList(),
    ): Any? = when (value) {
        is com.google.firebase.Timestamp -> wireInstant(
            value.toDate().toInstant().atOffset(java.time.ZoneOffset.UTC),
            formatAt(formats, path),
        )
        is List<*> -> value.map { x1 -> wireOf(x1, formats, path + "[]") }
        is Map<*, *> -> value.entries.associate { (x1, x2) ->
            x1.toString() to wireOf(x2, formats, path + x1.toString())
        }
        else -> value
    }

    private fun wireInstant(value: java.time.OffsetDateTime, format: String?): String =
        if (format == "date") {
            value.withOffsetSameInstant(java.time.ZoneOffset.UTC).toLocalDate().toString()
        } else {
            value.withOffsetSameInstant(
                java.time.ZoneOffset.UTC,
            ).format(java.time.format.DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'"))
        }

    private fun outputOf(value: Any?): Map<String, Any?>? =
        outputOfJson(jsonElementOfAny(wireOf(value, emptyMap())))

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

        val x2 = x1.data.orEmpty()

        x0.delete().await()

        return outputOf(x2)
    }
}
```
Imports: import com.github.primegraph.core.runtime.*; import com.google.firebase.auth.FirebaseAuth; import com.google.firebase.firestore.FirebaseFirestore; import kotlinx.coroutines.tasks.await; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.longOrNull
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

    private static func OutputValidate(_ value: Any?, _ path: String) throws {
        guard (value as? [String: Any]) != nil else {
            throw Runtime.validationError(
                path: path,
                expected: "object",
                actual: Runtime.jsonTypeName(value)
            )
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

    private static func formatAt(_ formats: [[String]: String], _ path: [String]) -> String? {
        let x1 = formats.first { x2 in
            x2.key.count == path.count
                && zip(x2.key, path).allSatisfy { x3 in x3.0 == "*" || x3.0 == x3.1 }
        }

        return x1?.value
    }

    private static func wireOf(
        _ value: Any?,
        _ formats: [[String]: String],
        _ path: [String] = []
    ) -> Any {
        if let x1 = value as? Timestamp {
            return wireInstant(x1.dateValue(), formatAt(formats, path))
        }

        if let x2 = value as? [Any] {
            return x2.map { x3 in wireOf(x3, formats, path + ["[]"]) }
        }

        if let x4 = value as? [String: Any] {
            return Dictionary(
                uniqueKeysWithValues: x4.map { x5 in
                    (x5.key, wireOf(x5.value, formats, path + [x5.key]))
                }
            )
        }

        return value ?? NSNull()
    }

    private static func wireInstant(_ value: Date, _ format: String?) -> String {
        if format == "date" {
            return Runtime.formatTime(value, "ISO_DATE")
        }

        return Runtime.formatTime(value, "ISO")
    }

    private static func outputOf(_ value: Any?) throws -> Output? {
        if value == nil || value is NSNull {
            return nil
        }

        let x0 = wireOf(value, [:])

        try OutputValidate(x0, "$")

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

        let x2 = x1.data() ?? [:]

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
	"google.golang.org/grpc/codes"
	"google.golang.org/grpc/status"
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

	x2 := x1.Data()

	_, err = x0.Delete(ctx)
	if err != nil {
		return
	}

	err = ValidateValue(x2, &SchemaSet{
		Root: &Schema{Type: "object"},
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
Imports: import "cloud.google.com/go/firestore"; import "context"; import "encoding/json"; import "fmt"; import "google.golang.org/grpc/codes"; import "google.golang.org/grpc/status"; import "strings"
Python:
```
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/__init__.py
from .delete_order import DeleteOrder
...
    'DeleteOrder',
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/delete_order.py
# mypy: disable-error-code="import-untyped"

from __future__ import annotations

import json

from typing import Any, ClassVar, Dict, List, Optional, Set

from pydantic import BaseModel, ConfigDict, Field, StrictStr, TypeAdapter, field_validator

from firebase_admin import firestore
from typing_extensions import Self
import pprint

__all__ = ['DeleteOrder']


class Input(BaseModel):
    """
    Input
    """
    order_id: StrictStr = Field(
        ...,
        validation_alias="orderId",
        serialization_alias="orderId",
        pattern=r'^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$',
    )
    __properties: ClassVar[List[str]] = ["orderId"]

    model_config = ConfigDict(
        populate_by_name=True,
        validate_assignment=True,
        protected_namespaces=(),
        allow_inf_nan=False,
        extra='forbid',
    )

    @field_validator("order_id", mode="before")
    @classmethod
    def _normalize_uuid(cls, value: Any) -> Any:
        """Read a uuid in either case; hold it in the canonical lowercase form"""
        return value.lower() if isinstance(value, str) else value


    def to_str(self) -> str:
        """Returns the string representation of the model using alias"""
        return pprint.pformat(self.model_dump(by_alias=True))

    def to_json(self) -> str:
        """Returns the JSON representation of the model using alias"""
        return json.dumps(self.to_dict())

    @classmethod
    def from_json(cls, json_str: str) -> Optional[Self]:
        """Create an instance of Input from a JSON string"""
        def _reject_json_constant(name: str) -> Any:
            raise ValueError("JSON does not state " + name)
        return cls.from_dict(json.loads(json_str, parse_constant=_reject_json_constant))

    def to_dict(self) -> Dict[str, Any]:
        """Return the dictionary representation of the model using alias.

        This has the following differences from calling pydantic's
        `self.model_dump(by_alias=True)`:

        * `None` is only added to the output dict for nullable fields that
          were set at model initialization. Other fields with value `None`
          are ignored.
        """
        excluded_fields: Set[str] = set([
        ])

        _dict = self.model_dump(
            by_alias=True,
            exclude=excluded_fields,
            exclude_none=True,
        )
        return _dict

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


async def DeleteOrder(db: firestore.Client, input: Input) -> Output | None:
    x0 = db.collection("ordersV1x0x0XGDBEIyG").document(str(input.order_id))
    x1 = x0.get()

    if not x1.exists:
        return None

    x2 = x1.to_dict()

    x0.delete()

    return _validate_output(x2)
```
Imports: from .delete_order import DeleteOrder; from __future__ import annotations; import json; from typing import Any, ClassVar, Dict, List, Optional, Set; from pydantic import BaseModel, ConfigDict, Field, StrictStr, TypeAdapter, field_validator; from firebase_admin import firestore; from typing_extensions import Self; import pprint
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

export async function RemoveOrderTag(db: Firestore, auth: Auth, input: Input): Promise<Output> {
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

  return OutputValidate({ count: x1.docs.length });
}
--- src/connector/DslDatabaseConnectorFirestoreConnector/client/index.ts
export * from './RemoveOrderTag.ts';
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/RemoveOrderTag.ts
import { Filter, type Firestore } from 'firebase-admin/firestore';
import { z } from 'zod';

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

export async function RemoveOrderTag(db: Firestore, input: Input): Promise<Output> {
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

  return OutputValidate({ count: x1.docs.length });
}
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/index.ts
export * from './RemoveOrderTag.ts';
```
Imports: import { collection, getDocs, limit, query, where, writeBatch, type Firestore } from 'firebase/firestore';; import type { Auth } from 'firebase/auth';; import { z } from 'zod';; import { Filter, type Firestore } from 'firebase-admin/firestore';
Kotlin:
```
--- src/main/kotlin/connector/DslDatabaseConnectorFirestoreConnector/RemoveOrderTag.kt
package com.github.primegraph.dsldatabaseconnectorfirestoreconnector.DslDatabaseConnectorFirestoreConnector.connector

import com.github.primegraph.core.runtime.*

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
            val number = longOf(value) ?: fail(path, "integer", kindOf(value))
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

    private fun formatAt(formats: Map<List<String>, String>, path: List<String>): String? =
        formats.entries.firstOrNull { (x1, _) ->
            x1.size == path.size && x1.indices.all { x2 -> x1[x2] == "*" || x1[x2] == path[x2] }
        }?.value

    private fun wireOf(
        value: Any?,
        formats: Map<List<String>, String>,
        path: List<String> = emptyList(),
    ): Any? = when (value) {
        is com.google.firebase.Timestamp -> wireInstant(
            value.toDate().toInstant().atOffset(java.time.ZoneOffset.UTC),
            formatAt(formats, path),
        )
        is List<*> -> value.map { x1 -> wireOf(x1, formats, path + "[]") }
        is Map<*, *> -> value.entries.associate { (x1, x2) ->
            x1.toString() to wireOf(x2, formats, path + x1.toString())
        }
        else -> value
    }

    private fun wireInstant(value: java.time.OffsetDateTime, format: String?): String =
        if (format == "date") {
            value.withOffsetSameInstant(java.time.ZoneOffset.UTC).toLocalDate().toString()
        } else {
            value.withOffsetSameInstant(
                java.time.ZoneOffset.UTC,
            ).format(java.time.format.DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'"))
        }

    private fun outputOf(value: Any?): Output =
        outputOfJson(jsonElementOfAny(wireOf(value, emptyMap())))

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
Imports: import com.github.primegraph.core.runtime.*; import com.google.firebase.auth.FirebaseAuth; import com.google.firebase.firestore.FirebaseFirestore; import kotlinx.coroutines.tasks.await; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.longOrNull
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

    private static func OutputValidate(_ value: Any?, _ path: String) throws {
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
            try OutputValidate1(x3, path + "/count")
        }
    }

    private static func OutputValidate1(_ value: Any?, _ path: String) throws {
        guard Runtime.isJsonInteger(value) else {
            throw Runtime.validationError(
                path: path,
                expected: "integer",
                actual: Runtime.jsonTypeName(value)
            )
        }
    }

    private static func formatAt(_ formats: [[String]: String], _ path: [String]) -> String? {
        let x1 = formats.first { x2 in
            x2.key.count == path.count
                && zip(x2.key, path).allSatisfy { x3 in x3.0 == "*" || x3.0 == x3.1 }
        }

        return x1?.value
    }

    private static func wireOf(
        _ value: Any?,
        _ formats: [[String]: String],
        _ path: [String] = []
    ) -> Any {
        if let x1 = value as? Timestamp {
            return wireInstant(x1.dateValue(), formatAt(formats, path))
        }

        if let x2 = value as? [Any] {
            return x2.map { x3 in wireOf(x3, formats, path + ["[]"]) }
        }

        if let x4 = value as? [String: Any] {
            return Dictionary(
                uniqueKeysWithValues: x4.map { x5 in
                    (x5.key, wireOf(x5.value, formats, path + [x5.key]))
                }
            )
        }

        return value ?? NSNull()
    }

    private static func wireInstant(_ value: Date, _ format: String?) -> String {
        if format == "date" {
            return Runtime.formatTime(value, "ISO_DATE")
        }

        return Runtime.formatTime(value, "ISO")
    }

    private static func outputOf(_ value: Any?) throws -> Output {
        let x0 = wireOf(value, [:])

        try OutputValidate(x0, "$")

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
Runtime helpers: formatTime, isJsonInteger, jsonDecoder, jsonTypeName, validationError
Go:
```
--- connector/DslDatabaseConnectorFirestoreConnector/server/removeordertag.go
package server

import (
	"cloud.google.com/go/firestore"
	"context"
	"encoding/json"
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

	err = ValidateValue(x8, &SchemaSet{
		Root: &Schema{
			Type:     "object",
			Closed:   true,
			Required: []string{"count"},
			Properties: map[string]*Schema{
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
Imports: import "cloud.google.com/go/firestore"; import "context"; import "encoding/json"; import "strings"
Python:
```
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/__init__.py
from .remove_order_tag import RemoveOrderTag
...
    'RemoveOrderTag',
--- src/connector/DslDatabaseConnectorFirestoreConnector/server/remove_order_tag.py
# mypy: disable-error-code="import-untyped"

from __future__ import annotations

import json

from typing import Annotated, Any, ClassVar, Dict, List, Optional, Set

from pydantic import (
    BaseModel,
    BeforeValidator,
    ConfigDict,
    Field,
    StrictInt,
    StrictStr,
    field_validator,
)

from firebase_admin import firestore
from primegraph_core import whole_int
from typing_extensions import Self
import pprint

__all__ = ['RemoveOrderTag']


class Input(BaseModel):
    """
    Input
    """
    order_id: StrictStr = Field(
        ...,
        validation_alias="orderId",
        serialization_alias="orderId",
        pattern=r'^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$',
    )
    tag_id: StrictStr = Field(
        ...,
        validation_alias="tagId",
        serialization_alias="tagId",
        pattern=r'^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$',
    )
    __properties: ClassVar[List[str]] = ["orderId", "tagId"]

    model_config = ConfigDict(
        populate_by_name=True,
        validate_assignment=True,
        protected_namespaces=(),
        allow_inf_nan=False,
        extra='forbid',
    )

    @field_validator("order_id", "tag_id", mode="before")
    @classmethod
    def _normalize_uuid(cls, value: Any) -> Any:
        """Read a uuid in either case; hold it in the canonical lowercase form"""
        return value.lower() if isinstance(value, str) else value


    def to_str(self) -> str:
        """Returns the string representation of the model using alias"""
        return pprint.pformat(self.model_dump(by_alias=True))

    def to_json(self) -> str:
        """Returns the JSON representation of the model using alias"""
        return json.dumps(self.to_dict())

    @classmethod
    def from_json(cls, json_str: str) -> Optional[Self]:
        """Create an instance of Input from a JSON string"""
        def _reject_json_constant(name: str) -> Any:
            raise ValueError("JSON does not state " + name)
        return cls.from_dict(json.loads(json_str, parse_constant=_reject_json_constant))

    def to_dict(self) -> Dict[str, Any]:
        """Return the dictionary representation of the model using alias.

        This has the following differences from calling pydantic's
        `self.model_dump(by_alias=True)`:

        * `None` is only added to the output dict for nullable fields that
          were set at model initialization. Other fields with value `None`
          are ignored.
        """
        excluded_fields: Set[str] = set([
        ])

        _dict = self.model_dump(
            by_alias=True,
            exclude=excluded_fields,
            exclude_none=True,
        )
        return _dict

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
        return json.dumps(self.to_dict())

    @classmethod
    def from_json(cls, json_str: str) -> Optional[Self]:
        """Create an instance of Output from a JSON string"""
        def _reject_json_constant(name: str) -> Any:
            raise ValueError("JSON does not state " + name)
        return cls.from_dict(json.loads(json_str, parse_constant=_reject_json_constant))

    def to_dict(self) -> Dict[str, Any]:
        """Return the dictionary representation of the model using alias.

        This has the following differences from calling pydantic's
        `self.model_dump(by_alias=True)`:

        * `None` is only added to the output dict for nullable fields that
          were set at model initialization. Other fields with value `None`
          are ignored.
        """
        excluded_fields: Set[str] = set([
        ])

        _dict = self.model_dump(
            by_alias=True,
            exclude=excluded_fields,
            exclude_none=True,
        )
        return _dict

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

    return Output.validate_value({"count": len(x1)})
```
Imports: from .remove_order_tag import RemoveOrderTag; from __future__ import annotations; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional, Set; from pydantic import (; from firebase_admin import firestore; from primegraph_core import whole_int; from typing_extensions import Self; import pprint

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
