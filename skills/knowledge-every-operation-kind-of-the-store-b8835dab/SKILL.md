---
name: knowledge-every-operation-kind-of-the-store-b8835dab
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
##### operation.rtdb.get (GetPresence (dsl-database-connector-rtdb))
DSL:
```
GetPresence:
  kind: get
  target: dsl-database-entity-rtdb.yaml#/Presence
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
TypeScript:
```
--- src/connector/DslDatabaseConnectorRtdbConnector/client/GetPresence.ts
import {
  get,
  ref,
  type Database,
} from 'firebase/database';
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
  uid: string;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'uid': json['uid'],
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
    'uid': value['uid'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() => z.object({ uid: z.string() }).strict());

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
    uid: "",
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

export async function GetPresence(db: Database, auth: Auth, input: Input): Promise<Output | null> {
  const x1 = await get(ref(db, '/presenceV1x0x0XYp2LDwr/' + String(input.uid)));
  const x2 = x1.val();

  if (x2 === null) {
    return null;
  }

  return OutputValidate(x2);
}
--- src/connector/DslDatabaseConnectorRtdbConnector/client/index.ts
export * from './GetPresence.ts';
--- src/connector/DslDatabaseConnectorRtdbConnector/server/GetPresence.ts
import type { Database } from 'firebase-admin/database';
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
  uid: string;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'uid': json['uid'],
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
    'uid': value['uid'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() => z.object({ uid: z.string() }).strict());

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
    uid: "",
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

export async function GetPresence(db: Database, input: Input): Promise<Output | null> {
  const x1 = await db.ref('/presenceV1x0x0XYp2LDwr/' + String(input.uid)).get();
  const x2 = x1.val();

  if (x2 === null) {
    return null;
  }

  return OutputValidate(x2);
}
--- src/connector/DslDatabaseConnectorRtdbConnector/server/index.ts
export * from './GetPresence.ts';
```
Imports: import { get, ref, type Database } from 'firebase/database';; import type { Auth } from 'firebase/auth';; import { z } from 'zod';; import type { Database } from 'firebase-admin/database';
Kotlin:
```
--- src/main/kotlin/connector/DslDatabaseConnectorRtdbConnector/GetPresence.kt
package com.github.primegraph.dsldatabaseconnectorrtdbconnector.DslDatabaseConnectorRtdbConnector.connector

import com.github.primegraph.core.runtime.*

import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.database.FirebaseDatabase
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
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.longOrNull

object GetPresence {
    /**
     * 
     *
     * @param uid
     */
    @Serializable

    data class Input (

        @SerialName(value = "uid")
        val uid: kotlin.String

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
    internal fun zeroInput(): Input = Input(uid = "")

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

    private fun nodeOf(value: Any?): Map<String, Any?>? =
        (value as? Map<*, *>)?.entries?.associate { (x1, x2) -> x1.toString() to x2 }

    private fun outputOf(value: Any?): Map<String, Any?>? =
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

    private fun outputOfJson(value: JsonElement): Map<String, Any?>? {
        if (value is JsonNull) {
            return null
        }
        validateOutput(value)
        return rowOf(value)
    }

    suspend operator fun invoke(
        db: FirebaseDatabase,
        auth: FirebaseAuth,
        input: Input,
    ): Map<String, Any?>? {
        val x1 = db.getReference("/presenceV1x0x0XYp2LDwr/" + input.uid.toString()).get().await()
        val x2 = nodeOf(x1.getValue())

        if (x2 == null) {
            return outputOf(null)
        }

        return outputOf(x2)
    }
}
```
Imports: import com.github.primegraph.core.runtime.*; import com.google.firebase.auth.FirebaseAuth; import com.google.firebase.database.FirebaseDatabase; import kotlinx.coroutines.tasks.await; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.longOrNull
Swift:
```
--- Sources/Connector/DslDatabaseConnectorRtdbConnector/GetPresence.swift
import FirebaseAuth
import FirebaseDatabase
import Foundation
import PrimeGraphCore
import Runtime

public enum GetPresence {
    public struct Input: Codable, Hashable, Sendable {

        public var uid: String

        public init(uid: String) {
            self.uid = uid
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case uid
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(uid, forKey: .uid)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            uid: ""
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

    private static func rowOf(_ value: Any?) -> [String: Any]? {
        return value as? [String: Any]
    }

    private static func rowsOf(_ value: Any?) -> [[String: Any]] {
        guard let x1 = value as? [String: Any] else {
            return []
        }

        return x1.keys.sorted().compactMap { x2 in x1[x2] as? [String: Any] }
    }

    private static func outputOf(_ value: Any?) throws -> Output? {
        if value == nil || value is NSNull {
            return nil
        }

        try OutputValidate(value, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: value as Any,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(
        db: Database,
        auth: Auth,
        input: Input
    ) async throws -> Output? {
        let x1 = try await db.reference(withPath: "/presenceV1x0x0XYp2LDwr/" + keyOf(input.uid))
            .getData()

        guard let x2 = rowOf(x1.value) else {
            return try outputOf(nil)
        }

        return try outputOf(x2)
    }
}
```
Imports: import FirebaseAuth; import FirebaseDatabase; import Foundation; import PrimeGraphCore; import Runtime
Runtime helpers: jsonDecoder, jsonTypeName, validationError
##### operation.rtdb.get (GetPresence (dsl-database-connector-rtdb-go-python))
DSL:
```
GetPresence:
  kind: get
  target: dsl-database-entity-rtdb.yaml#/Presence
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
Go:
```
--- connector/DslDatabaseConnectorRtdbGoPythonConnector/server/getpresence.go
package server

import (
	"context"
	"encoding/json"
	"firebase.google.com/go/v4/db"
	"fmt"
)

func GetPresence(
	ctx context.Context,
	db *db.Client,
	input struct {
		Uid string `json:"uid" firestore:"uid"`
	},
) (
	output map[string]any,
	err error,
) {
	x1p := "/presenceV1x0x0XYp2LDwr/" + fmt.Sprint(input.Uid)

	var x2 map[string]any
	err = db.NewRef(x1p).Get(ctx, &x2)
	if err != nil {
		return
	}

	if x2 == nil {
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
Imports: import "context"; import "encoding/json"; import "firebase.google.com/go/v4/db"; import "fmt"
Python:
```
--- src/connector/DslDatabaseConnectorRtdbGoPythonConnector/server/__init__.py
from .get_presence import GetPresence
...
    'GetPresence',
--- src/connector/DslDatabaseConnectorRtdbGoPythonConnector/server/get_presence.py
# mypy: disable-error-code="import-untyped"

from __future__ import annotations

import json

from typing import Any, ClassVar, Dict, List, Optional, Set

from pydantic import BaseModel, ConfigDict, StrictStr, TypeAdapter

from firebase_admin.db import Reference
from typing_extensions import Self
import pprint

__all__ = ['GetPresence']


class Input(BaseModel):
    """
    Input
    """
    uid: StrictStr
    __properties: ClassVar[List[str]] = ["uid"]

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
            "uid": obj.get("uid")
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
        uid="",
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


async def GetPresence(db: Reference, input: Input) -> Output | None:
    x1p = "presenceV1x0x0XYp2LDwr/" + str(input.uid)
    x2 = db.child(x1p).get()

    if x2 is None:
        return None

    return _validate_output(x2)
```
Imports: from .get_presence import GetPresence; from __future__ import annotations; import json; from typing import Any, ClassVar, Dict, List, Optional, Set; from pydantic import BaseModel, ConfigDict, StrictStr, TypeAdapter; from firebase_admin.db import Reference; from typing_extensions import Self; import pprint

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
##### operation.rtdb.select (ListRoomsByTitle (dsl-database-connector-rtdb))
DSL:
```
ListRoomsByTitle:
  kind: select
  target: dsl-database-entity-rtdb.yaml#/Rooms
  input:
    kind: internal
    schema:
      type: object
      required:
        - prefix
        - pageSize
      properties:
        prefix:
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
    field: title
    op: startsWith
    value: ${input.prefix}
  order:
    - field: title
      dir: asc
  limit: ${input.pageSize}
  cursor: ${input.cursor}
  select:
    - id
    - title
    - createdAt
  include: {}
```
TypeScript:
```
--- src/connector/DslDatabaseConnectorRtdbConnector/client/ListRoomsByTitle.ts
import {
  endAt,
  get,
  limitToFirst,
  orderByChild,
  query,
  ref,
  startAfter,
  startAt,
  type Database,
} from 'firebase/database';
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
  prefix: string;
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
    'prefix': json['prefix'],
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
    'prefix': value['prefix'],
    'pageSize': value['pageSize'],
    ...(value['cursor'] === undefined ? {} : { 'cursor': value['cursor'] }),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    prefix: z.string(),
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
    prefix: "",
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

export async function ListRoomsByTitle(db: Database, auth: Auth, input: Input): Promise<Output> {
  let x0 = query(
    ref(db, '/roomsV1x0x0XYp2LDwr'),
    orderByChild('title'),
    startAt(input.prefix),
    endAt(input.prefix + '\uf8ff'),
    limitToFirst(Number(input.pageSize)),
  );

  if (input.cursor !== null && input.cursor !== undefined) {
    const x5 = JSON.parse(input.cursor) as unknown[];

    x0 = query(x0, startAfter(String(x5[0]), String(x5[1])));
  }

  const x1 = await get(x0);
  const x2 = Object.values<any>(x1.val() ?? {});

  const x4 = x2[x2.length - 1] ?? null;

  return OutputValidate({
    items: x2.map((x9) => ({
      id: x9.id,
      title: x9.title,
      createdAt: x9.createdAt,
    })),
    nextCursor:
      x4 === null
      ? null
      : JSON.stringify([
        x4['title'],
        x4['id'],
      ]),
  });
}
--- src/connector/DslDatabaseConnectorRtdbConnector/client/index.ts
export * from './ListRoomsByTitle.ts';
--- src/connector/DslDatabaseConnectorRtdbConnector/server/ListRoomsByTitle.ts
import type { Database } from 'firebase-admin/database';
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
  prefix: string;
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
    'prefix': json['prefix'],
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
    'prefix': value['prefix'],
    'pageSize': value['pageSize'],
    ...(value['cursor'] === undefined ? {} : { 'cursor': value['cursor'] }),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    prefix: z.string(),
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
    prefix: "",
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

export async function ListRoomsByTitle(db: Database, input: Input): Promise<Output> {
  let x0 = db.ref('/roomsV1x0x0XYp2LDwr')
    .orderByChild('title')
    .startAt(input.prefix)
    .endAt(input.prefix + '\uf8ff')
    .limitToFirst(Number(input.pageSize));

  if (input.cursor !== null && input.cursor !== undefined) {
    const x5 = JSON.parse(input.cursor) as unknown[];

    x0 = x0.startAfter(String(x5[0]), String(x5[1]));
  }

  const x1 = await x0.get();
  const x2 = Object.values<any>(x1.val() ?? {});

  const x4 = x2[x2.length - 1] ?? null;

  return OutputValidate({
    items: x2.map((x9) => ({
      id: x9.id,
      title: x9.title,
      createdAt: x9.createdAt,
    })),
    nextCursor:
      x4 === null
      ? null
      : JSON.stringify([
        x4['title'],
        x4['id'],
      ]),
  });
}
--- src/connector/DslDatabaseConnectorRtdbConnector/server/index.ts
export * from './ListRoomsByTitle.ts';
```
Imports: import { endAt, get, limitToFirst, orderByChild, query, ref, startAfter, startAt, type Database } from 'firebase/database';; import type { Auth } from 'firebase/auth';; import { z } from 'zod';; import type { Database } from 'firebase-admin/database';
Kotlin:
```
--- src/main/kotlin/connector/DslDatabaseConnectorRtdbConnector/ListRoomsByTitle.kt
package com.github.primegraph.dsldatabaseconnectorrtdbconnector.DslDatabaseConnectorRtdbConnector.connector

import com.github.primegraph.core.runtime.*

import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.database.FirebaseDatabase
import com.google.firebase.database.Query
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

object ListRoomsByTitle {
    /**
     * 
     *
     * @param prefix
     * @param pageSize
     * @param cursor
     */
    @Serializable

    data class Input (

        @SerialName(value = "prefix")
        val prefix: kotlin.String,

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
    internal fun zeroInput(): Input = Input(prefix = "", pageSize = 0L)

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

    private fun nodeOf(value: Any?): Map<String, Any?>? =
        (value as? Map<*, *>)?.entries?.associate { (x1, x2) -> x1.toString() to x2 }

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
        db: FirebaseDatabase,
        auth: FirebaseAuth,
        input: Input,
    ): Map<String, Any?> {
        var x0: Query = db.getReference("/roomsV1x0x0XYp2LDwr")
            .orderByChild("title")
            .startAt(input.prefix)
            .endAt(input.prefix + "\uf8ff")
            .limitToFirst(input.pageSize.toInt())

        if (input.cursor != null) {
            val x5 = cursorValues(input.cursor)

            x0 = x0.startAfter(x5[0].toString(), x5[1].toString())
        }

        val x1 = x0.get().await()
        val x2 = x1.getChildren().mapNotNull { x9 -> nodeOf(x9.getValue()) }

        val x4 = x2.lastOrNull()

        return outputOf(mapOf(
            "items" to x2.map { x9 -> mapOf(
                "id" to x9["id"],
                "title" to x9["title"],
                "createdAt" to x9["createdAt"],
            ) },
            "nextCursor" to if (x4 == null) null else cursorText(listOf(
                x4["title"], x4["id"],
            )),
        ))
    }
}
```
Imports: import com.github.primegraph.core.runtime.*; import com.google.firebase.auth.FirebaseAuth; import com.google.firebase.database.FirebaseDatabase; import com.google.firebase.database.Query; import kotlinx.coroutines.tasks.await; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.jsonArray; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.jsonPrimitive; import kotlinx.serialization.json.longOrNull
Swift:
```
--- Sources/Connector/DslDatabaseConnectorRtdbConnector/ListRoomsByTitle.swift
import FirebaseAuth
import FirebaseDatabase
import Foundation
import PrimeGraphCore
import Runtime

public enum ListRoomsByTitle {
    public struct Input: Codable, Hashable, Sendable {

        public var `prefix`: String
        public var pageSize: Int64
        public var cursor: String?

        public init(`prefix`: String, pageSize: Int64, cursor: String? = nil) {
            self.`prefix` = `prefix`
            self.pageSize = pageSize
            self.cursor = cursor
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case `prefix` = "prefix"
            case pageSize
            case cursor
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(`prefix`, forKey: .`prefix`)
            try container.encode(pageSize, forKey: .pageSize)
            try container.encodeIfPresent(cursor, forKey: .cursor)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            prefix: "",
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

    private static func rowOf(_ value: Any?) -> [String: Any]? {
        return value as? [String: Any]
    }

    private static func rowsOf(_ value: Any?) -> [[String: Any]] {
        guard let x1 = value as? [String: Any] else {
            return []
        }

        return x1.keys.sorted().compactMap { x2 in x1[x2] as? [String: Any] }
    }

    private static func outputOf(_ value: Any?) throws -> Output {
        try OutputValidate(value, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: value as Any,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(
        db: Database,
        auth: Auth,
        input: Input
    ) async throws -> Output {
        var x0: DatabaseQuery = db.reference(withPath: "/roomsV1x0x0XYp2LDwr")
            .queryOrdered(byChild: "title")
            .queryStarting(atValue: input.prefix)
            .queryEnding(atValue: input.prefix + "\u{f8ff}")
            .queryLimited(toFirst: UInt(input.pageSize))

        if let x8 = input.cursor {
            let x5 = cursorValues(x8)

            x0 = x0.queryStarting(
                afterValue: (x5[0] as? String) ?? "",
                childKey: (x5[1] as? String) ?? ""
            )
        }

        let x1 = try await x0.getData()
        let x2 = rowsOf(x1.value)

        var x6: Any = NSNull()

        if let x4 = x2.last {
            x6 = cursorText([
                x4["title"] as Any,
                x4["id"] as Any,
            ]) ?? NSNull()
        }

        return try outputOf([
            "items": x2.map { x9 in [
                "id": x9["id"] ?? NSNull(),
                "title": x9["title"] ?? NSNull(),
                "createdAt": x9["createdAt"] ?? NSNull(),
            ] },
            "nextCursor": x6,
        ])
    }
}
```
Imports: import FirebaseAuth; import FirebaseDatabase; import Foundation; import PrimeGraphCore; import Runtime
Runtime helpers: jsonDecoder, jsonTypeName, validationError
##### operation.rtdb.select (ListRoomMessages (dsl-database-connector-rtdb))
DSL:
```
ListRoomMessages:
  kind: select
  target: dsl-database-entity-rtdb.yaml#/RoomMessages
  input:
    kind: internal
    schema:
      type: object
      required:
        - roomId
        - pageSize
      properties:
        roomId:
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
    field: roomId
    op: eq
    value: ${input.roomId}
  order:
    - field: sentAt
      dir: asc
  limit: ${input.pageSize}
  cursor: ${input.cursor}
  select: []
  include: {}
```
TypeScript:
```
--- src/connector/DslDatabaseConnectorRtdbConnector/client/ListRoomMessages.ts
import {
  get,
  limitToFirst,
  orderByChild,
  query,
  ref,
  startAfter,
  type Database,
} from 'firebase/database';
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
  roomId: string;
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
    'roomId': json['roomId'],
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
    'roomId': value['roomId'],
    'pageSize': value['pageSize'],
    ...(value['cursor'] === undefined ? {} : { 'cursor': value['cursor'] }),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    roomId: z.string(),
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
    roomId: "",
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

export async function ListRoomMessages(db: Database, auth: Auth, input: Input): Promise<Output> {
  let x0 = query(
    ref(db, '/roomsV1x0x0XYp2LDwr/' + String(input.roomId) + '/roomMessages'),
    orderByChild('sentAt'),
    limitToFirst(Number(input.pageSize)),
  );

  if (input.cursor !== null && input.cursor !== undefined) {
    const x5 = JSON.parse(input.cursor) as unknown[];

    x0 = query(x0, startAfter(String(x5[0]), String(x5[1])));
  }

  const x1 = await get(x0);
  const x2 = Object.values<any>(x1.val() ?? {});

  const x4 = x2[x2.length - 1] ?? null;

  return OutputValidate({
    items: x2,
    nextCursor:
      x4 === null
      ? null
      : JSON.stringify([
        x4['sentAt'],
        x4['id'],
      ]),
  });
}
--- src/connector/DslDatabaseConnectorRtdbConnector/client/index.ts
export * from './ListRoomMessages.ts';
--- src/connector/DslDatabaseConnectorRtdbConnector/server/ListRoomMessages.ts
import type { Database } from 'firebase-admin/database';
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
  roomId: string;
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
    'roomId': json['roomId'],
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
    'roomId': value['roomId'],
    'pageSize': value['pageSize'],
    ...(value['cursor'] === undefined ? {} : { 'cursor': value['cursor'] }),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    roomId: z.string(),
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
    roomId: "",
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

export async function ListRoomMessages(db: Database, input: Input): Promise<Output> {
  let x0 = db.ref('/roomsV1x0x0XYp2LDwr/' + String(input.roomId) + '/roomMessages')
    .orderByChild('sentAt')
    .limitToFirst(Number(input.pageSize));

  if (input.cursor !== null && input.cursor !== undefined) {
    const x5 = JSON.parse(input.cursor) as unknown[];

    x0 = x0.startAfter(String(x5[0]), String(x5[1]));
  }

  const x1 = await x0.get();
  const x2 = Object.values<any>(x1.val() ?? {});

  const x4 = x2[x2.length - 1] ?? null;

  return OutputValidate({
    items: x2,
    nextCursor:
      x4 === null
      ? null
      : JSON.stringify([
        x4['sentAt'],
        x4['id'],
      ]),
  });
}
--- src/connector/DslDatabaseConnectorRtdbConnector/server/index.ts
export * from './ListRoomMessages.ts';
```
Imports: import { get, limitToFirst, orderByChild, query, ref, startAfter, type Database } from 'firebase/database';; import type { Auth } from 'firebase/auth';; import { z } from 'zod';; import type { Database } from 'firebase-admin/database';
Kotlin:
```
--- src/main/kotlin/connector/DslDatabaseConnectorRtdbConnector/ListRoomMessages.kt
package com.github.primegraph.dsldatabaseconnectorrtdbconnector.DslDatabaseConnectorRtdbConnector.connector

import com.github.primegraph.core.runtime.*

import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.database.FirebaseDatabase
import com.google.firebase.database.Query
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

object ListRoomMessages {
    /**
     * 
     *
     * @param roomId
     * @param pageSize
     * @param cursor
     */
    @Serializable

    data class Input (

        @SerialName(value = "roomId")
        val roomId: kotlin.String,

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
    internal fun zeroInput(): Input = Input(roomId = "", pageSize = 0L)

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

    private fun nodeOf(value: Any?): Map<String, Any?>? =
        (value as? Map<*, *>)?.entries?.associate { (x1, x2) -> x1.toString() to x2 }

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
        db: FirebaseDatabase,
        auth: FirebaseAuth,
        input: Input,
    ): Map<String, Any?> {
        var x0: Query =
            db.getReference("/roomsV1x0x0XYp2LDwr/" + input.roomId.toString() + "/roomMessages")
            .orderByChild("sentAt")
            .limitToFirst(input.pageSize.toInt())

        if (input.cursor != null) {
            val x5 = cursorValues(input.cursor)

            x0 = x0.startAfter(x5[0].toString(), x5[1].toString())
        }

        val x1 = x0.get().await()
        val x2 = x1.getChildren().mapNotNull { x9 -> nodeOf(x9.getValue()) }

        val x4 = x2.lastOrNull()

        return outputOf(mapOf(
            "items" to x2,
            "nextCursor" to if (x4 == null) null else cursorText(listOf(
                x4["sentAt"], x4["id"],
            )),
        ))
    }
}
```
Imports: import com.github.primegraph.core.runtime.*; import com.google.firebase.auth.FirebaseAuth; import com.google.firebase.database.FirebaseDatabase; import com.google.firebase.database.Query; import kotlinx.coroutines.tasks.await; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.jsonArray; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.jsonPrimitive; import kotlinx.serialization.json.longOrNull
Swift:
```
--- Sources/Connector/DslDatabaseConnectorRtdbConnector/ListRoomMessages.swift
import FirebaseAuth
import FirebaseDatabase
import Foundation
import PrimeGraphCore
import Runtime

public enum ListRoomMessages {
    public struct Input: Codable, Hashable, Sendable {

        public var roomId: String
        public var pageSize: Int64
        public var cursor: String?

        public init(roomId: String, pageSize: Int64, cursor: String? = nil) {
            self.roomId = roomId
            self.pageSize = pageSize
            self.cursor = cursor
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case roomId
            case pageSize
            case cursor
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(roomId, forKey: .roomId)
            try container.encode(pageSize, forKey: .pageSize)
            try container.encodeIfPresent(cursor, forKey: .cursor)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            roomId: "",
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

    private static func keyOf(_ value: Any?) -> String {
        if let x1 = value as? UUID {
            return x1.uuidString.lowercased()
        }

        if let x2 = value as? Date {
            return ISO8601DateFormatter().string(from: x2)
        }

        return String(describing: value ?? "")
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

    private static func rowOf(_ value: Any?) -> [String: Any]? {
        return value as? [String: Any]
    }

    private static func rowsOf(_ value: Any?) -> [[String: Any]] {
        guard let x1 = value as? [String: Any] else {
            return []
        }

        return x1.keys.sorted().compactMap { x2 in x1[x2] as? [String: Any] }
    }

    private static func outputOf(_ value: Any?) throws -> Output {
        try OutputValidate(value, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: value as Any,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(
        db: Database,
        auth: Auth,
        input: Input
    ) async throws -> Output {
        var x0: DatabaseQuery =
            db.reference(withPath: "/roomsV1x0x0XYp2LDwr/" + keyOf(input.roomId) + "/roomMessages")
            .queryOrdered(byChild: "sentAt")
            .queryLimited(toFirst: UInt(input.pageSize))

        if let x8 = input.cursor {
            let x5 = cursorValues(x8)

            x0 = x0.queryStarting(
                afterValue: (x5[0] as? String) ?? "",
                childKey: (x5[1] as? String) ?? ""
            )
        }

        let x1 = try await x0.getData()
        let x2 = rowsOf(x1.value)

        var x6: Any = NSNull()

        if let x4 = x2.last {
            x6 = cursorText([
                x4["sentAt"] as Any,
                x4["id"] as Any,
            ]) ?? NSNull()
        }

        return try outputOf([
            "items": x2,
            "nextCursor": x6,
        ])
    }
}
```
Imports: import FirebaseAuth; import FirebaseDatabase; import Foundation; import PrimeGraphCore; import Runtime
Runtime helpers: jsonDecoder, jsonTypeName, validationError
##### operation.rtdb.select (ListRoomsByTitle (dsl-database-connector-rtdb-go-python))
DSL:
```
ListRoomsByTitle:
  kind: select
  target: dsl-database-entity-rtdb.yaml#/Rooms
  input:
    kind: internal
    schema:
      type: object
      required:
        - prefix
        - pageSize
      properties:
        prefix:
          type: string
        pageSize:
          type: integer
  output:
    kind: internal
    schema:
      type: object
  access: null
  where:
    field: title
    op: startsWith
    value: ${input.prefix}
  order:
    - field: title
      dir: asc
  limit: ${input.pageSize}
  cursor: null
  select:
    - id
    - title
    - createdAt
  include: {}
```
Go:
```
--- connector/DslDatabaseConnectorRtdbGoPythonConnector/server/listroomsbytitle.go
package server

import (
	"context"
	"encoding/json"
	"firebase.google.com/go/v4/db"
)

func ListRoomsByTitle(
	ctx context.Context,
	db *db.Client,
	input struct {
		Prefix   string `json:"prefix" firestore:"prefix"`
		PageSize int64  `json:"pageSize" firestore:"pageSize"`
	},
) (
	output map[string]any,
	err error,
) {
	x1p := "/roomsV1x0x0XYp2LDwr"

	x1q := db.NewRef(x1p).OrderByChild("title")
	x1q = x1q.StartAt(input.Prefix)
	x1q = x1q.EndAt(input.Prefix + "\uf8ff")
	x1q = x1q.LimitToFirst(int(input.PageSize))

	x1n, err := x1q.GetOrdered(ctx)
	if err != nil {
		return
	}

	x1 := make([]any, 0, len(x1n))

	for _, x9 := range x1n {
		var x1r any
		err = x9.Unmarshal(&x1r)
		if err != nil {
			return
		}

		x1 = append(x1, x1r)
	}

	x2 := make([]any, 0, len(x1))

	for _, x9 := range x1 {
		x2 = append(x2, map[string]any{
			"id":        x9.(map[string]any)["id"],
			"title":     x9.(map[string]any)["title"],
			"createdAt": x9.(map[string]any)["createdAt"],
		})
	}

	x8 := map[string]any{
		"items":      x2,
		"nextCursor": nil,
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
Imports: import "context"; import "encoding/json"; import "firebase.google.com/go/v4/db"
Python:
```
--- src/connector/DslDatabaseConnectorRtdbGoPythonConnector/server/__init__.py
from .list_rooms_by_title import ListRoomsByTitle
...
    'ListRoomsByTitle',
--- src/connector/DslDatabaseConnectorRtdbGoPythonConnector/server/list_rooms_by_title.py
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

from firebase_admin.db import Reference
from primegraph_core import whole_int
from typing_extensions import Self
import pprint

__all__ = ['ListRoomsByTitle']


class Input(BaseModel):
    """
    Input
    """
    prefix: StrictStr
    page_size: Annotated[StrictInt, BeforeValidator(whole_int)] = Field(
        ...,
        validation_alias="pageSize",
        serialization_alias="pageSize",
    )
    __properties: ClassVar[List[str]] = ["prefix", "pageSize"]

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
            "prefix": obj.get("prefix"),
            "pageSize": obj.get("pageSize")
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
        prefix="",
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


async def ListRoomsByTitle(db: Reference, input: Input) -> Output:
    x1q = db.child("roomsV1x0x0XYp2LDwr").order_by_child("title")
    x1q = x1q.start_at(input.prefix)
    x1q = x1q.end_at(input.prefix + '\uf8ff')
    x1q = x1q.limit_to_first(int(input.page_size))

    x1 = list((x1q.get() or {}).values())

    x2 = [
        {
            "id": x9["id"],
            "title": x9["title"],
            "createdAt": x9["createdAt"],
        }
        for x9 in x1
    ]

    return _validate_output({
        "items": x2,
        "nextCursor": None,
    })
```
Imports: from .list_rooms_by_title import ListRoomsByTitle; from __future__ import annotations; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional, Set; from pydantic import (; from firebase_admin.db import Reference; from primegraph_core import whole_int; from typing_extensions import Self; import pprint
##### operation.rtdb.select (ListRoomMessages (dsl-database-connector-rtdb-go-python))
DSL:
```
ListRoomMessages:
  kind: select
  target: dsl-database-entity-rtdb.yaml#/RoomMessages
  input:
    kind: internal
    schema:
      type: object
      required:
        - roomId
        - pageSize
      properties:
        roomId:
          type: string
        pageSize:
          type: integer
  output:
    kind: internal
    schema:
      type: object
  access: null
  where:
    field: roomId
    op: eq
    value: ${input.roomId}
  order:
    - field: sentAt
      dir: asc
  limit: ${input.pageSize}
  cursor: null
  select: []
  include: {}
```
Go:
```
--- connector/DslDatabaseConnectorRtdbGoPythonConnector/server/listroommessages.go
package server

import (
	"context"
	"encoding/json"
	"firebase.google.com/go/v4/db"
	"fmt"
)

func ListRoomMessages(
	ctx context.Context,
	db *db.Client,
	input struct {
		RoomId   string `json:"roomId" firestore:"roomId"`
		PageSize int64  `json:"pageSize" firestore:"pageSize"`
	},
) (
	output map[string]any,
	err error,
) {
	x1p := "/roomsV1x0x0XYp2LDwr/" + fmt.Sprint(input.RoomId) + "/roomMessages"

	x1q := db.NewRef(x1p).OrderByChild("sentAt")
	x1q = x1q.LimitToFirst(int(input.PageSize))

	x1n, err := x1q.GetOrdered(ctx)
	if err != nil {
		return
	}

	x1 := make([]any, 0, len(x1n))

	for _, x9 := range x1n {
		var x1r any
		err = x9.Unmarshal(&x1r)
		if err != nil {
			return
		}

		x1 = append(x1, x1r)
	}

	x2 := make([]any, 0, len(x1))

	for _, x9 := range x1 {
		x2 = append(x2, x9)
	}

	x8 := map[string]any{
		"items":      x2,
		"nextCursor": nil,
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
Imports: import "context"; import "encoding/json"; import "firebase.google.com/go/v4/db"; import "fmt"
Python:
```
--- src/connector/DslDatabaseConnectorRtdbGoPythonConnector/server/__init__.py
from .list_room_messages import ListRoomMessages
...
    'ListRoomMessages',
--- src/connector/DslDatabaseConnectorRtdbGoPythonConnector/server/list_room_messages.py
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

from firebase_admin.db import Reference
from primegraph_core import whole_int
from typing_extensions import Self
import pprint

__all__ = ['ListRoomMessages']


class Input(BaseModel):
    """
    Input
    """
    room_id: StrictStr = Field(..., validation_alias="roomId", serialization_alias="roomId")
    page_size: Annotated[StrictInt, BeforeValidator(whole_int)] = Field(
        ...,
        validation_alias="pageSize",
        serialization_alias="pageSize",
    )
    __properties: ClassVar[List[str]] = ["roomId", "pageSize"]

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
            "roomId": obj.get("roomId"),
            "pageSize": obj.get("pageSize")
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
        room_id="",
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


async def ListRoomMessages(db: Reference, input: Input) -> Output:
    x1q = db.child("roomsV1x0x0XYp2LDwr/" + str(input.room_id) + "/roomMessages").order_by_child(
        "sentAt"
    )
    x1q = x1q.limit_to_first(int(input.page_size))

    x1 = list((x1q.get() or {}).values())

    x2 = x1

    return _validate_output({
        "items": x2,
        "nextCursor": None,
    })
```
Imports: from .list_room_messages import ListRoomMessages; from __future__ import annotations; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional, Set; from pydantic import (; from firebase_admin.db import Reference; from primegraph_core import whole_int; from typing_extensions import Self; import pprint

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
##### operation.rtdb.insert (PostMessage (dsl-database-connector-rtdb))
DSL:
```
PostMessage:
  kind: insert
  target: dsl-database-entity-rtdb.yaml#/RoomMessages
  input:
    kind: internal
    schema:
      type: object
      required:
        - roomId
        - body
      properties:
        roomId:
          type: string
        body:
          type: string
  output:
    kind: internal
    schema:
      type: object
  access: null
  values: '${{ "roomId": input.roomId, "authorId": auth.uid, "body": input.body }}'
  children: {}
```
TypeScript:
```
--- src/connector/DslDatabaseConnectorRtdbConnector/client/PostMessage.ts
import {
  ref,
  set,
  type Database,
} from 'firebase/database';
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
  roomId: string;
  /**
   * @type {string}
   * @memberof Input
   */
  body: string;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'roomId': json['roomId'],
    'body': json['body'],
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
    'roomId': value['roomId'],
    'body': value['body'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({ roomId: z.string(), body: z.string() }).strict(),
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
    roomId: "",
    body: "",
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

export async function PostMessage(db: Database, auth: Auth, input: Input): Promise<Output> {
  const x10 = auth.currentUser;

  if (x10 === null) {
    throw new Error('no signed-in user');
  }

  const x1 = wireOf({
    id: crypto.randomUUID(),
    roomId: input.roomId,
    authorId: x10.uid,
    body: input.body,
    sentAt: new Date().toISOString(),
  }) as Record<string, unknown>;

  await set(ref(db, '/roomsV1x0x0XYp2LDwr/' + String(input.roomId) + '/roomMessages/' + String(x1.id)), x1);

  return OutputValidate(x1);
}
--- src/connector/DslDatabaseConnectorRtdbConnector/client/index.ts
export * from './PostMessage.ts';
```
Imports: import { ref, set, type Database } from 'firebase/database';; import type { Auth } from 'firebase/auth';; import { z } from 'zod';
Kotlin:
```
--- src/main/kotlin/connector/DslDatabaseConnectorRtdbConnector/PostMessage.kt
package com.github.primegraph.dsldatabaseconnectorrtdbconnector.DslDatabaseConnectorRtdbConnector.connector

import com.github.primegraph.core.runtime.*

import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.database.FirebaseDatabase
import java.math.BigDecimal
import java.time.LocalDate
import java.time.OffsetDateTime
import java.time.ZoneOffset
import java.util.UUID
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
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.longOrNull

object PostMessage {
    /**
     * 
     *
     * @param roomId
     * @param body
     */
    @Serializable

    data class Input (

        @SerialName(value = "roomId")
        val roomId: kotlin.String,

        @SerialName(value = "body")
        val body: kotlin.String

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
    internal fun zeroInput(): Input = Input(roomId = "", body = "")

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
            is OffsetDateTime -> wireInstant(value, x1)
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

    private fun wireInstant(value: java.time.OffsetDateTime, format: String?): String =
        if (format == "date") {
            value.withOffsetSameInstant(java.time.ZoneOffset.UTC).toLocalDate().toString()
        } else {
            value.withOffsetSameInstant(
                java.time.ZoneOffset.UTC,
            ).format(java.time.format.DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'"))
        }

    private fun nodeOf(value: Any?): Map<String, Any?>? =
        (value as? Map<*, *>)?.entries?.associate { (x1, x2) -> x1.toString() to x2 }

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
        db: FirebaseDatabase,
        auth: FirebaseAuth,
        input: Input,
    ): Map<String, Any?> {
        val x10 = auth.currentUser

        if (x10 == null) {
            throw DslThrow(DslError("NO_SIGNED_IN_USER", "no signed-in user"))
        }

        val x1: Map<String, Any?> = valuesOf(mapOf(
            "id" to UUID.randomUUID().toString(),
            "roomId" to input.roomId,
            "authorId" to x10.uid,
            "body" to input.body,
            "sentAt" to
                OffsetDateTime.now(ZoneOffset.UTC)
                    .withOffsetSameInstant(java.time.ZoneOffset.UTC)
                    .format(
                        java.time.format.DateTimeFormatter.ofPattern(
                            "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'",
                        ),
                    ),
        ), mapOf(listOf("sentAt") to "date-time"))

        db.getReference(
            "/roomsV1x0x0XYp2LDwr/" +
                input.roomId.toString() +
                "/roomMessages/" +
                x1["id"].toString(),
        )
            .setValue(x1)
            .await()

        return outputOf(x1)
    }
}
```
Imports: import com.github.primegraph.core.runtime.*; import com.google.firebase.auth.FirebaseAuth; import com.google.firebase.database.FirebaseDatabase; import java.math.BigDecimal; import java.time.LocalDate; import java.time.OffsetDateTime; import java.time.ZoneOffset; import java.util.UUID; import kotlinx.coroutines.tasks.await; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.longOrNull
Swift:
```
--- Sources/Connector/DslDatabaseConnectorRtdbConnector/PostMessage.swift
import FirebaseAuth
import FirebaseDatabase
import Foundation
import PrimeGraphCore
import Runtime

public enum PostMessage {
    public struct Input: Codable, Hashable, Sendable {

        public var roomId: String
        public var body: String

        public init(roomId: String, body: String) {
            self.roomId = roomId
            self.body = body
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case roomId
            case body
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(roomId, forKey: .roomId)
            try container.encode(body, forKey: .body)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            roomId: "",
            body: ""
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
            return wireInstant(x2, formatAt(formats, path))
        }

        if let x3 = value as? String, let x4 = formatAt(formats, path) {
            return wireInstant(instantOf(x3, x4), x4)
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

    private static func wireInstant(_ value: Date, _ format: String?) -> String {
        if format == "date" {
            return Runtime.formatTime(value, "ISO_DATE")
        }

        return Runtime.formatTime(value, "ISO")
    }

    private static func rowOf(_ value: Any?) -> [String: Any]? {
        return value as? [String: Any]
    }

    private static func rowsOf(_ value: Any?) -> [[String: Any]] {
        guard let x1 = value as? [String: Any] else {
            return []
        }

        return x1.keys.sorted().compactMap { x2 in x1[x2] as? [String: Any] }
    }

    private static func outputOf(_ value: Any?) throws -> Output {
        try OutputValidate(value, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: value as Any,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(
        db: Database,
        auth: Auth,
        input: Input
    ) async throws -> Output {
        guard let x10 = auth.currentUser else {
            throw DslError(code: "NO_SIGNED_IN_USER", payload: "no signed-in user")
        }

        let x1: [String: Any] = valuesOf([
            "id": UUID().uuidString.lowercased(),
            "roomId": input.roomId,
            "authorId": x10.uid,
            "body": input.body,
            "sentAt": Runtime.formatTime(Date(), "ISO"),
        ], [["sentAt"]: "date-time"])

        try await db.reference(
            withPath: "/roomsV1x0x0XYp2LDwr/" +
                keyOf(input.roomId) +
                "/roomMessages/" +
                keyOf(x1["id"])
        )
            .setValue(x1)

        return try outputOf(x1)
    }
}
```
Imports: import FirebaseAuth; import FirebaseDatabase; import Foundation; import PrimeGraphCore; import Runtime
Runtime helpers: formatTime, jsonDecoder, jsonEncoder, jsonTypeName, parseTime, validationError
##### operation.rtdb.insert (PostMessage (dsl-database-connector-rtdb-go-python))
DSL:
```
PostMessage:
  kind: insert
  target: dsl-database-entity-rtdb.yaml#/RoomMessages
  input:
    kind: internal
    schema:
      type: object
      required:
        - roomId
        - authorId
        - body
      properties:
        roomId:
          type: string
        authorId:
          type: string
        body:
          type: string
  output:
    kind: internal
    schema:
      type: object
  access: null
  values: '${{ "roomId": input.roomId, "authorId": input.authorId, "body": input.body }}'
  children: {}
```
Go:
```
--- connector/DslDatabaseConnectorRtdbGoPythonConnector/server/postmessage.go
package server

import (
	"context"
	"encoding/json"
	"firebase.google.com/go/v4/db"
	"fmt"
)

func PostMessage(
	ctx context.Context,
	db *db.Client,
	input struct {
		RoomId   string `json:"roomId" firestore:"roomId"`
		AuthorId string `json:"authorId" firestore:"authorId"`
		Body     string `json:"body" firestore:"body"`
	},
) (
	output map[string]any,
	err error,
) {
	x1 := map[string]any{
		"id":       TextUuid(),
		"roomId":   input.RoomId,
		"authorId": input.AuthorId,
		"body":     input.Body,
		"sentAt":   TimeNow(),
	}

	x1p := "/roomsV1x0x0XYp2LDwr/" + fmt.Sprint(input.RoomId) + "/roomMessages/" + fmt.Sprint(x1["id"])

	err = db.NewRef(x1p).Set(ctx, x1)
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
--- connector/DslDatabaseConnectorRtdbGoPythonConnector/server/utils.go
	cryptorand "crypto/rand"
...
	"time"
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
}

func TimeNow() string {
	return time.Now().UTC().Format(translateTimePattern("YYYY-MM-DDTHH:mm:ss.SSSZ"))
}

func translateTimePattern(p string) string {
	switch p {
	case "ISO", "ISO_DATE_TIME":
		return "2006-01-02T15:04:05.000Z07:00"
	case "ISO_DATE":
		return "2006-01-02"
	}
	var b []byte
	n := len(p)
	for i := 0; i < n; {
		if i+4 <= n && p[i:i+4] == "YYYY" {
			b = append(b, '2', '0', '0', '6')
			i += 4
			continue
		}
		if i+3 <= n && p[i:i+3] == "SSS" {
			b = append(b, '0', '0', '0')
			i += 3
			continue
		}
		if i+2 <= n {
			tok := p[i : i+2]
			if tok == "MM" {
				b = append(b, '0', '1')
				i += 2
				continue
			}
			if tok == "DD" {
				b = append(b, '0', '2')
				i += 2
				continue
			}
			if tok == "HH" {
				b = append(b, '1', '5')
				i += 2
				continue
			}
			if tok == "mm" {
				b = append(b, '0', '4')
				i += 2
				continue
			}
			if tok == "ss" {
				b = append(b, '0', '5')
				i += 2
				continue
			}
		}
		if p[i] == 'Z' {
			b = append(b, 'Z', '0', '7', ':', '0', '0')
			if i+6 <= n && p[i:i+6] == "Z07:00" {
				i += 6
			} else {
				i++
			}
			continue
		}
		b = append(b, p[i])
		i++
	}
	return string(b)
```
Imports: import "context"; import "encoding/json"; import "firebase.google.com/go/v4/db"; import "fmt"; import cryptorand "crypto/rand"; import "time"
Python:
```
--- src/connector/DslDatabaseConnectorRtdbGoPythonConnector/server/__init__.py
from .post_message import PostMessage
...
    'PostMessage',
--- src/connector/DslDatabaseConnectorRtdbGoPythonConnector/server/post_message.py
# mypy: disable-error-code="import-untyped"

from __future__ import annotations

from datetime import datetime, timezone
import json
import uuid

from typing import Any, ClassVar, Dict, List, Optional, Set

from pydantic import BaseModel, ConfigDict, Field, StrictStr, TypeAdapter

from firebase_admin.db import Reference
from typing_extensions import Self
import pprint

__all__ = ['PostMessage']


class Input(BaseModel):
    """
    Input
    """
    room_id: StrictStr = Field(..., validation_alias="roomId", serialization_alias="roomId")
    author_id: StrictStr = Field(..., validation_alias="authorId", serialization_alias="authorId")
    body: StrictStr
    __properties: ClassVar[List[str]] = ["roomId", "authorId", "body"]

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
            "roomId": obj.get("roomId"),
            "authorId": obj.get("authorId"),
            "body": obj.get("body")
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
        room_id="",
        author_id="",
        body="",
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


async def PostMessage(db: Reference, input: Input) -> Output:
    x1 = {
        "id": str(uuid.uuid4()),
        "roomId": input.room_id,
        "authorId": input.author_id,
        "body": input.body,
        "sentAt": datetime.now(timezone.utc).isoformat(),
    }

    db.child("roomsV1x0x0XYp2LDwr/" + str(input.room_id) + "/roomMessages/" + str(x1["id"])).set(x1)

    return _validate_output(x1)
```
Imports: from .post_message import PostMessage; from __future__ import annotations; from datetime import datetime, timezone; import json; import uuid; from typing import Any, ClassVar, Dict, List, Optional, Set; from pydantic import BaseModel, ConfigDict, Field, StrictStr, TypeAdapter; from firebase_admin.db import Reference; from typing_extensions import Self; import pprint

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
##### operation.rtdb.upsert (UpsertPresence (dsl-database-connector-rtdb))
DSL:
```
UpsertPresence:
  kind: upsert
  target: dsl-database-entity-rtdb.yaml#/Presence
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
TypeScript:
```
--- src/connector/DslDatabaseConnectorRtdbConnector/client/UpsertPresence.ts
import {
  ref,
  set,
  type Database,
} from 'firebase/database';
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
  uid: string;
  /**
   * @type {Date}
   * @memberof Input
   */
  lastSeen: Date;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'uid': json['uid'],
    'lastSeen': (new Date(json['lastSeen'])),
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
    'uid': value['uid'],
    'lastSeen': ((value['lastSeen']).toISOString()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({ uid: z.string(), lastSeen: z.string().datetime({ offset: true }) }).strict(),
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
    uid: "",
    lastSeen: new Date(0),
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

export async function UpsertPresence(db: Database, auth: Auth, input: Input): Promise<Output> {
  const x1 = wireOf({
    uid: input.uid,
    online: true,
    sessions: 0,
    lastSeen: input.lastSeen,
  }) as Record<string, unknown>;

  await set(ref(db, '/presenceV1x0x0XYp2LDwr/' + String(input.uid)), x1);

  return OutputValidate(x1);
}
--- src/connector/DslDatabaseConnectorRtdbConnector/client/index.ts
export * from './UpsertPresence.ts';
--- src/connector/DslDatabaseConnectorRtdbConnector/server/UpsertPresence.ts
import type { Database } from 'firebase-admin/database';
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
  uid: string;
  /**
   * @type {Date}
   * @memberof Input
   */
  lastSeen: Date;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'uid': json['uid'],
    'lastSeen': (new Date(json['lastSeen'])),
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
    'uid': value['uid'],
    'lastSeen': ((value['lastSeen']).toISOString()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({ uid: z.string(), lastSeen: z.string().datetime({ offset: true }) }).strict(),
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
    uid: "",
    lastSeen: new Date(0),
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

export async function UpsertPresence(db: Database, input: Input): Promise<Output> {
  const x1 = wireOf({
    uid: input.uid,
    online: true,
    sessions: 0,
    lastSeen: input.lastSeen,
  }) as Record<string, unknown>;

  await db.ref('/presenceV1x0x0XYp2LDwr/' + String(input.uid)).set(x1);

  return OutputValidate(x1);
}
--- src/connector/DslDatabaseConnectorRtdbConnector/server/index.ts
export * from './UpsertPresence.ts';
```
Imports: import { ref, set, type Database } from 'firebase/database';; import type { Auth } from 'firebase/auth';; import { z } from 'zod';; import type { Database } from 'firebase-admin/database';
Kotlin:
```
--- src/main/kotlin/connector/DslDatabaseConnectorRtdbConnector/UpsertPresence.kt
package com.github.primegraph.dsldatabaseconnectorrtdbconnector.DslDatabaseConnectorRtdbConnector.connector

import com.github.primegraph.core.runtime.*

import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.database.FirebaseDatabase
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

object UpsertPresence {
    /**
     * 
     *
     * @param uid
     * @param lastSeen
     */
    @Serializable

    data class Input (

        @SerialName(value = "uid")
        val uid: kotlin.String,

        @Contextual @SerialName(value = "lastSeen")
        val lastSeen: java.time.OffsetDateTime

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
        uid = "",
        lastSeen = java.time.Instant.EPOCH.atOffset(java.time.ZoneOffset.UTC),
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
            is OffsetDateTime -> wireInstant(value, x1)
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

    private fun wireInstant(value: java.time.OffsetDateTime, format: String?): String =
        if (format == "date") {
            value.withOffsetSameInstant(java.time.ZoneOffset.UTC).toLocalDate().toString()
        } else {
            value.withOffsetSameInstant(
                java.time.ZoneOffset.UTC,
            ).format(java.time.format.DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'"))
        }

    private fun nodeOf(value: Any?): Map<String, Any?>? =
        (value as? Map<*, *>)?.entries?.associate { (x1, x2) -> x1.toString() to x2 }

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
        db: FirebaseDatabase,
        auth: FirebaseAuth,
        input: Input,
    ): Map<String, Any?> {
        val x1: Map<String, Any?> = valuesOf(mapOf(
            "uid" to input.uid,
            "online" to true,
            "sessions" to 0L,
            "lastSeen" to input.lastSeen,
        ), mapOf(listOf("lastSeen") to "date-time"))

        db.getReference("/presenceV1x0x0XYp2LDwr/" + input.uid.toString()).setValue(x1).await()

        return outputOf(x1)
    }
}
```
Imports: import com.github.primegraph.core.runtime.*; import com.google.firebase.auth.FirebaseAuth; import com.google.firebase.database.FirebaseDatabase; import java.math.BigDecimal; import java.time.LocalDate; import java.time.OffsetDateTime; import java.util.UUID; import kotlinx.coroutines.tasks.await; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.longOrNull
Swift:
```
--- Sources/Connector/DslDatabaseConnectorRtdbConnector/UpsertPresence.swift
import FirebaseAuth
import FirebaseDatabase
import Foundation
import PrimeGraphCore
import Runtime

public enum UpsertPresence {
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

        public var uid: String
        public var lastSeen: Date

        public init(uid: String, lastSeen: Date) {
            self.uid = uid
            self.lastSeen = lastSeen
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case uid
            case lastSeen
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(uid, forKey: .uid)
            try container.encode(InstantWire(lastSeen), forKey: .lastSeen)
        }

        // Decodable protocol methods

        public init(from decoder: Decoder) throws {
            let container = try decoder.container(keyedBy: CodingKeys.self)
            uid = try container.decode(String.self, forKey: .uid)
            lastSeen = try container.decode(InstantWire.self, forKey: .lastSeen).value
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            uid: "",
            lastSeen: Date(timeIntervalSince1970: 0)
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
            return wireInstant(x2, formatAt(formats, path))
        }

        if let x3 = value as? String, let x4 = formatAt(formats, path) {
            return wireInstant(instantOf(x3, x4), x4)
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

    private static func wireInstant(_ value: Date, _ format: String?) -> String {
        if format == "date" {
            return Runtime.formatTime(value, "ISO_DATE")
        }

        return Runtime.formatTime(value, "ISO")
    }

    private static func rowOf(_ value: Any?) -> [String: Any]? {
        return value as? [String: Any]
    }

    private static func rowsOf(_ value: Any?) -> [[String: Any]] {
        guard let x1 = value as? [String: Any] else {
            return []
        }

        return x1.keys.sorted().compactMap { x2 in x1[x2] as? [String: Any] }
    }

    private static func outputOf(_ value: Any?) throws -> Output {
        try OutputValidate(value, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: value as Any,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(
        db: Database,
        auth: Auth,
        input: Input
    ) async throws -> Output {
        let x1: [String: Any] = valuesOf([
            "uid": input.uid,
            "online": true,
            "sessions": 0,
            "lastSeen": input.lastSeen,
        ], [["lastSeen"]: "date-time"])

        try await db.reference(withPath: "/presenceV1x0x0XYp2LDwr/" + keyOf(input.uid)).setValue(x1)

        return try outputOf(x1)
    }
}
```
Imports: import FirebaseAuth; import FirebaseDatabase; import Foundation; import PrimeGraphCore; import Runtime
Runtime helpers: formatTime, jsonDecoder, jsonEncoder, jsonTypeName, parseInstant, parseTime, validationError
##### operation.rtdb.upsert (UpsertPresence (dsl-database-connector-rtdb-go-python))
DSL:
```
UpsertPresence:
  kind: upsert
  target: dsl-database-entity-rtdb.yaml#/Presence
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
Go:
```
--- connector/DslDatabaseConnectorRtdbGoPythonConnector/server/upsertpresence.go
package server

import (
	"context"
	"encoding/json"
	"firebase.google.com/go/v4/db"
	"fmt"
	"time"
)

func UpsertPresence(
	ctx context.Context,
	db *db.Client,
	input struct {
		Uid      string    `json:"uid" firestore:"uid"`
		LastSeen time.Time `json:"lastSeen" firestore:"lastSeen"`
	},
) (
	output map[string]any,
	err error,
) {
	x1 := map[string]any{
		"uid":      input.Uid,
		"online":   true,
		"sessions": 0,
		"lastSeen": input.LastSeen,
	}

	x1p := "/presenceV1x0x0XYp2LDwr/" + fmt.Sprint(input.Uid)

	err = db.NewRef(x1p).Set(ctx, x1)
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
Imports: import "context"; import "encoding/json"; import "firebase.google.com/go/v4/db"; import "fmt"; import "time"
Python:
```
--- src/connector/DslDatabaseConnectorRtdbGoPythonConnector/server/__init__.py
from .upsert_presence import UpsertPresence
...
    'UpsertPresence',
--- src/connector/DslDatabaseConnectorRtdbGoPythonConnector/server/upsert_presence.py
# mypy: disable-error-code="import-untyped"

from __future__ import annotations

from datetime import datetime, timezone
import json

from typing import Any, ClassVar, Dict, List, Optional, Set

from pydantic import BaseModel, ConfigDict, Field, StrictStr, TypeAdapter

from firebase_admin.db import Reference
from typing_extensions import Self
import pprint

__all__ = ['UpsertPresence']


class Input(BaseModel):
    """
    Input
    """
    uid: StrictStr
    last_seen: datetime = Field(..., validation_alias="lastSeen", serialization_alias="lastSeen")
    __properties: ClassVar[List[str]] = ["uid", "lastSeen"]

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
            "uid": obj.get("uid"),
            "lastSeen": obj.get("lastSeen")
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
        uid="",
        last_seen=datetime(1970, 1, 1, tzinfo=timezone.utc),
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


async def UpsertPresence(db: Reference, input: Input) -> Output:
    x1 = {
        "uid": input.uid,
        "online": True,
        "sessions": 0,
        "lastSeen": input.last_seen.isoformat(),
    }

    db.child("presenceV1x0x0XYp2LDwr/" + str(input.uid)).set(x1)

    return _validate_output(x1)
```
Imports: from .upsert_presence import UpsertPresence; from __future__ import annotations; from datetime import datetime, timezone; import json; from typing import Any, ClassVar, Dict, List, Optional, Set; from pydantic import BaseModel, ConfigDict, Field, StrictStr, TypeAdapter; from firebase_admin.db import Reference; from typing_extensions import Self; import pprint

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
##### operation.rtdb.update (TouchPresence (dsl-database-connector-rtdb))
DSL:
```
TouchPresence:
  kind: update
  target: dsl-database-entity-rtdb.yaml#/Presence
  input:
    kind: internal
    schema:
      type: object
      required:
        - uid
        - seenAt
      properties:
        uid:
          type: string
        seenAt:
          type: string
          format: date-time
  output:
    kind: internal
    schema:
      type: object
  access: null
  key: ${input.uid}
  where: null
  limit: null
  patch:
    - op: set
      field: lastSeen
      value: ${input.seenAt}
    - op: increment
      field: sessions
      value: '1'
```
TypeScript:
```
--- src/connector/DslDatabaseConnectorRtdbConnector/client/TouchPresence.ts
import {
  get,
  ref,
  update,
  type Database,
} from 'firebase/database';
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
  uid: string;
  /**
   * @type {Date}
   * @memberof Input
   */
  seenAt: Date;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'uid': json['uid'],
    'seenAt': (new Date(json['seenAt'])),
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
    'uid': value['uid'],
    'seenAt': ((value['seenAt']).toISOString()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({ uid: z.string(), seenAt: z.string().datetime({ offset: true }) }).strict(),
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
    uid: "",
    seenAt: new Date(0),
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

export async function TouchPresence(db: Database, auth: Auth, input: Input): Promise<Output> {
  const x0 = ref(db, '/presenceV1x0x0XYp2LDwr/' + String(input.uid));
  const x1 = await get(x0);
  const x2 = x1.val();

  if (x2 === null) {
    throw new Error('no row matched');
  }

  const x3 = wireOf({
    lastSeen: input.seenAt,
    sessions: (x2.sessions ?? 0) + 1,
  }) as Record<string, unknown>;

  await update(x0, x3);

  return OutputValidate({ ...x2, ...x3 });
}
--- src/connector/DslDatabaseConnectorRtdbConnector/client/index.ts
export * from './TouchPresence.ts';
--- src/connector/DslDatabaseConnectorRtdbConnector/server/TouchPresence.ts
import type { Database } from 'firebase-admin/database';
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
  uid: string;
  /**
   * @type {Date}
   * @memberof Input
   */
  seenAt: Date;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'uid': json['uid'],
    'seenAt': (new Date(json['seenAt'])),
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
    'uid': value['uid'],
    'seenAt': ((value['seenAt']).toISOString()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({ uid: z.string(), seenAt: z.string().datetime({ offset: true }) }).strict(),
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
    uid: "",
    seenAt: new Date(0),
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

export async function TouchPresence(db: Database, input: Input): Promise<Output> {
  const x0 = db.ref('/presenceV1x0x0XYp2LDwr/' + String(input.uid));
  const x1 = await x0.get();
  const x2 = x1.val();

  if (x2 === null) {
    throw new Error('no row matched');
  }

  const x3 = wireOf({
    lastSeen: input.seenAt,
    sessions: (x2.sessions ?? 0) + 1,
  }) as Record<string, unknown>;

  await x0.update(x3);

  return OutputValidate({ ...x2, ...x3 });
}
--- src/connector/DslDatabaseConnectorRtdbConnector/server/index.ts
export * from './TouchPresence.ts';
```
Imports: import { get, ref, update, type Database } from 'firebase/database';; import type { Auth } from 'firebase/auth';; import { z } from 'zod';; import type { Database } from 'firebase-admin/database';
Kotlin:
```
--- src/main/kotlin/connector/DslDatabaseConnectorRtdbConnector/TouchPresence.kt
package com.github.primegraph.dsldatabaseconnectorrtdbconnector.DslDatabaseConnectorRtdbConnector.connector

import com.github.primegraph.core.runtime.*

import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.database.FirebaseDatabase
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

object TouchPresence {
    /**
     * 
     *
     * @param uid
     * @param seenAt
     */
    @Serializable

    data class Input (

        @SerialName(value = "uid")
        val uid: kotlin.String,

        @Contextual @SerialName(value = "seenAt")
        val seenAt: java.time.OffsetDateTime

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
        uid = "",
        seenAt = java.time.Instant.EPOCH.atOffset(java.time.ZoneOffset.UTC),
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
            is OffsetDateTime -> wireInstant(value, x1)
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

    private fun wireInstant(value: java.time.OffsetDateTime, format: String?): String =
        if (format == "date") {
            value.withOffsetSameInstant(java.time.ZoneOffset.UTC).toLocalDate().toString()
        } else {
            value.withOffsetSameInstant(
                java.time.ZoneOffset.UTC,
            ).format(java.time.format.DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'"))
        }

    private fun nodeOf(value: Any?): Map<String, Any?>? =
        (value as? Map<*, *>)?.entries?.associate { (x1, x2) -> x1.toString() to x2 }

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
        db: FirebaseDatabase,
        auth: FirebaseAuth,
        input: Input,
    ): Map<String, Any?> {
        val x0 = db.getReference("/presenceV1x0x0XYp2LDwr/" + input.uid.toString())
        val x1 = x0.get().await()
        val x2 = nodeOf(x1.getValue())

        if (x2 == null) {
            throw DslThrow(DslError("NO_ROW_MATCHED", "no row matched"))
        }

        val x3: Map<String, Any?> = valuesOf(mapOf(
            "lastSeen" to input.seenAt,
            "sessions" to (((x2["sessions"] as? Long) ?: 0L) + 1L),
        ), mapOf(listOf("lastSeen") to "date-time"))

        x0.updateChildren(x3).await()

        return outputOf(x2 + x3)
    }
}
```
Imports: import com.github.primegraph.core.runtime.*; import com.google.firebase.auth.FirebaseAuth; import com.google.firebase.database.FirebaseDatabase; import java.math.BigDecimal; import java.time.LocalDate; import java.time.OffsetDateTime; import java.util.UUID; import kotlinx.coroutines.tasks.await; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.longOrNull
Swift:
```
--- Sources/Connector/DslDatabaseConnectorRtdbConnector/TouchPresence.swift
import FirebaseAuth
import FirebaseDatabase
import Foundation
import PrimeGraphCore
import Runtime

public enum TouchPresence {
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

        public var uid: String
        public var seenAt: Date

        public init(uid: String, seenAt: Date) {
            self.uid = uid
            self.seenAt = seenAt
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case uid
            case seenAt
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(uid, forKey: .uid)
            try container.encode(InstantWire(seenAt), forKey: .seenAt)
        }

        // Decodable protocol methods

        public init(from decoder: Decoder) throws {
            let container = try decoder.container(keyedBy: CodingKeys.self)
            uid = try container.decode(String.self, forKey: .uid)
            seenAt = try container.decode(InstantWire.self, forKey: .seenAt).value
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            uid: "",
            seenAt: Date(timeIntervalSince1970: 0)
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
            return wireInstant(x2, formatAt(formats, path))
        }

        if let x3 = value as? String, let x4 = formatAt(formats, path) {
            return wireInstant(instantOf(x3, x4), x4)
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

    private static func wireInstant(_ value: Date, _ format: String?) -> String {
        if format == "date" {
            return Runtime.formatTime(value, "ISO_DATE")
        }

        return Runtime.formatTime(value, "ISO")
    }

    private static func rowOf(_ value: Any?) -> [String: Any]? {
        return value as? [String: Any]
    }

    private static func rowsOf(_ value: Any?) -> [[String: Any]] {
        guard let x1 = value as? [String: Any] else {
            return []
        }

        return x1.keys.sorted().compactMap { x2 in x1[x2] as? [String: Any] }
    }

    private static func outputOf(_ value: Any?) throws -> Output {
        try OutputValidate(value, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: value as Any,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(
        db: Database,
        auth: Auth,
        input: Input
    ) async throws -> Output {
        let x0 = db.reference(withPath: "/presenceV1x0x0XYp2LDwr/" + keyOf(input.uid))
        let x1 = try await x0.getData()

        guard let x2 = rowOf(x1.value) else {
            throw DslError(code: "NO_ROW_MATCHED", payload: "no row matched")
        }

        let x3: [String: Any] = valuesOf([
            "lastSeen": input.seenAt,
            "sessions": ((x2["sessions"] as? Int64) ?? 0) + 1,
        ], [["lastSeen"]: "date-time"])

        try await x0.updateChildValues(x3)

        let x5 = x2.merging(x3) { _, x9 in x9 }

        return try outputOf(x5)
    }
}
```
Imports: import FirebaseAuth; import FirebaseDatabase; import Foundation; import PrimeGraphCore; import Runtime
Runtime helpers: formatTime, jsonDecoder, jsonEncoder, jsonTypeName, parseInstant, parseTime, validationError
##### operation.rtdb.update (TouchPresence (dsl-database-connector-rtdb-go-python))
DSL:
```
TouchPresence:
  kind: update
  target: dsl-database-entity-rtdb.yaml#/Presence
  input:
    kind: internal
    schema:
      type: object
      required:
        - uid
        - seenAt
      properties:
        uid:
          type: string
        seenAt:
          type: string
          format: date-time
  output:
    kind: internal
    schema:
      type: object
  access: null
  key: ${input.uid}
  where: null
  limit: null
  patch:
    - op: set
      field: lastSeen
      value: ${input.seenAt}
    - op: increment
      field: sessions
      value: '1'
```
Go:
```
--- connector/DslDatabaseConnectorRtdbGoPythonConnector/server/touchpresence.go
package server

import (
	"context"
	"encoding/json"
	"errors"
	"firebase.google.com/go/v4/db"
	"fmt"
	"maps"
	"time"
)

func TouchPresence(
	ctx context.Context,
	db *db.Client,
	input struct {
		Uid    string    `json:"uid" firestore:"uid"`
		SeenAt time.Time `json:"seenAt" firestore:"seenAt"`
	},
) (
	output map[string]any,
	err error,
) {
	x0p := "/presenceV1x0x0XYp2LDwr/" + fmt.Sprint(input.Uid)

	x0 := db.NewRef(x0p)

	var x2 map[string]any
	err = x0.Get(ctx, &x2)
	if err != nil {
		return
	}

	if x2 == nil {
		err = errors.New("no row matched")
		return
	}

	x42 := AsInt64(x2["sessions"])

	x3 := map[string]any{
		"lastSeen": input.SeenAt,
		"sessions": x42 + 1,
	}

	err = x0.Update(ctx, x3)
	if err != nil {
		return
	}

	x7 := maps.Clone(x2)
	x7["lastSeen"] = x3["lastSeen"]
	x7["sessions"] = x3["sessions"]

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
--- connector/DslDatabaseConnectorRtdbGoPythonConnector/server/utils.go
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
```
Imports: import "context"; import "encoding/json"; import "errors"; import "firebase.google.com/go/v4/db"; import "fmt"; import "maps"; import "time"; import "math"; import "reflect"
Python:
```
--- src/connector/DslDatabaseConnectorRtdbGoPythonConnector/server/__init__.py
from .touch_presence import TouchPresence
...
    'TouchPresence',
--- src/connector/DslDatabaseConnectorRtdbGoPythonConnector/server/touch_presence.py
# mypy: disable-error-code="import-untyped"

from __future__ import annotations

from datetime import datetime, timezone
import json

from typing import Any, ClassVar, Dict, List, Optional, Set

from pydantic import BaseModel, ConfigDict, Field, StrictStr, TypeAdapter

from firebase_admin.db import Reference
from typing_extensions import Self
import pprint

__all__ = ['TouchPresence']


class Input(BaseModel):
    """
    Input
    """
    uid: StrictStr
    seen_at: datetime = Field(..., validation_alias="seenAt", serialization_alias="seenAt")
    __properties: ClassVar[List[str]] = ["uid", "seenAt"]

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
            "uid": obj.get("uid"),
            "seenAt": obj.get("seenAt")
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
        uid="",
        seen_at=datetime(1970, 1, 1, tzinfo=timezone.utc),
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


async def TouchPresence(db: Reference, input: Input) -> Output:
    x0 = db.child("presenceV1x0x0XYp2LDwr/" + str(input.uid))
    x2 = x0.get()

    if x2 is None:
        raise ValueError("no row matched")

    x3 = {
        "lastSeen": input.seen_at.isoformat(),
        "sessions": (x2.get("sessions", 0) + 1),
    }

    x0.update(x3)

    return _validate_output({**x2, **x3})
```
Imports: from .touch_presence import TouchPresence; from __future__ import annotations; from datetime import datetime, timezone; import json; from typing import Any, ClassVar, Dict, List, Optional, Set; from pydantic import BaseModel, ConfigDict, Field, StrictStr, TypeAdapter; from firebase_admin.db import Reference; from typing_extensions import Self; import pprint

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
##### operation.rtdb.delete (DeleteMessage (dsl-database-connector-rtdb))
DSL:
```
DeleteMessage:
  kind: delete
  target: dsl-database-entity-rtdb.yaml#/RoomMessages
  input:
    kind: internal
    schema:
      type: object
      required:
        - roomId
        - messageId
      properties:
        roomId:
          type: string
        messageId:
          type: string
  output:
    kind: internal
    schema:
      type: object
  access: null
  key: ${input.messageId}
  where: null
  limit: null
```
TypeScript:
```
--- src/connector/DslDatabaseConnectorRtdbConnector/client/DeleteMessage.ts
import {
  get,
  ref,
  remove,
  type Database,
} from 'firebase/database';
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
  roomId: string;
  /**
   * @type {string}
   * @memberof Input
   */
  messageId: string;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'roomId': json['roomId'],
    'messageId': json['messageId'],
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
    'roomId': value['roomId'],
    'messageId': value['messageId'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({ roomId: z.string(), messageId: z.string() }).strict(),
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
    roomId: "",
    messageId: "",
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

export async function DeleteMessage(db: Database, auth: Auth, input: Input): Promise<Output | null> {
  const x0 = ref(db, '/roomsV1x0x0XYp2LDwr/' + String(input.roomId) + '/roomMessages/' + String(input.messageId));
  const x1 = await get(x0);
  const x2 = x1.val();

  if (x2 === null) {
    return null;
  }

  await remove(x0);

  return OutputValidate(x2);
}
--- src/connector/DslDatabaseConnectorRtdbConnector/client/index.ts
export * from './DeleteMessage.ts';
--- src/connector/DslDatabaseConnectorRtdbConnector/server/DeleteMessage.ts
import type { Database } from 'firebase-admin/database';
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
  roomId: string;
  /**
   * @type {string}
   * @memberof Input
   */
  messageId: string;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'roomId': json['roomId'],
    'messageId': json['messageId'],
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
    'roomId': value['roomId'],
    'messageId': value['messageId'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({ roomId: z.string(), messageId: z.string() }).strict(),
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
    roomId: "",
    messageId: "",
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

export async function DeleteMessage(db: Database, input: Input): Promise<Output | null> {
  const x0 = db.ref('/roomsV1x0x0XYp2LDwr/' + String(input.roomId) + '/roomMessages/' + String(input.messageId));
  const x1 = await x0.get();
  const x2 = x1.val();

  if (x2 === null) {
    return null;
  }

  await x0.remove();

  return OutputValidate(x2);
}
--- src/connector/DslDatabaseConnectorRtdbConnector/server/index.ts
export * from './DeleteMessage.ts';
```
Imports: import { get, ref, remove, type Database } from 'firebase/database';; import type { Auth } from 'firebase/auth';; import { z } from 'zod';; import type { Database } from 'firebase-admin/database';
Kotlin:
```
--- src/main/kotlin/connector/DslDatabaseConnectorRtdbConnector/DeleteMessage.kt
package com.github.primegraph.dsldatabaseconnectorrtdbconnector.DslDatabaseConnectorRtdbConnector.connector

import com.github.primegraph.core.runtime.*

import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.database.FirebaseDatabase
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
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.longOrNull

object DeleteMessage {
    /**
     * 
     *
     * @param roomId
     * @param messageId
     */
    @Serializable

    data class Input (

        @SerialName(value = "roomId")
        val roomId: kotlin.String,

        @SerialName(value = "messageId")
        val messageId: kotlin.String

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
    internal fun zeroInput(): Input = Input(roomId = "", messageId = "")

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

    private fun nodeOf(value: Any?): Map<String, Any?>? =
        (value as? Map<*, *>)?.entries?.associate { (x1, x2) -> x1.toString() to x2 }

    private fun outputOf(value: Any?): Map<String, Any?>? =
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

    private fun outputOfJson(value: JsonElement): Map<String, Any?>? {
        if (value is JsonNull) {
            return null
        }
        validateOutput(value)
        return rowOf(value)
    }

    suspend operator fun invoke(
        db: FirebaseDatabase,
        auth: FirebaseAuth,
        input: Input,
    ): Map<String, Any?>? {
        val x0 = db.getReference(
            "/roomsV1x0x0XYp2LDwr/" +
                input.roomId.toString() +
                "/roomMessages/" +
                input.messageId.toString(),
        )
        val x1 = x0.get().await()
        val x2 = nodeOf(x1.getValue())

        if (x2 == null) {
            return outputOf(null)
        }

        x0.removeValue().await()

        return outputOf(x2)
    }
}
```
Imports: import com.github.primegraph.core.runtime.*; import com.google.firebase.auth.FirebaseAuth; import com.google.firebase.database.FirebaseDatabase; import kotlinx.coroutines.tasks.await; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.longOrNull
Swift:
```
--- Sources/Connector/DslDatabaseConnectorRtdbConnector/DeleteMessage.swift
import FirebaseAuth
import FirebaseDatabase
import Foundation
import PrimeGraphCore
import Runtime

public enum DeleteMessage {
    public struct Input: Codable, Hashable, Sendable {

        public var roomId: String
        public var messageId: String

        public init(roomId: String, messageId: String) {
            self.roomId = roomId
            self.messageId = messageId
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case roomId
            case messageId
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(roomId, forKey: .roomId)
            try container.encode(messageId, forKey: .messageId)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            roomId: "",
            messageId: ""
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

    private static func rowOf(_ value: Any?) -> [String: Any]? {
        return value as? [String: Any]
    }

    private static func rowsOf(_ value: Any?) -> [[String: Any]] {
        guard let x1 = value as? [String: Any] else {
            return []
        }

        return x1.keys.sorted().compactMap { x2 in x1[x2] as? [String: Any] }
    }

    private static func outputOf(_ value: Any?) throws -> Output? {
        if value == nil || value is NSNull {
            return nil
        }

        try OutputValidate(value, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: value as Any,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(
        db: Database,
        auth: Auth,
        input: Input
    ) async throws -> Output? {
        let x0 = db.reference(
            withPath: "/roomsV1x0x0XYp2LDwr/" +
                keyOf(input.roomId) +
                "/roomMessages/" +
                keyOf(input.messageId)
        )
        let x1 = try await x0.getData()

        guard let x2 = rowOf(x1.value) else {
            return try outputOf(nil)
        }

        try await x0.removeValue()

        return try outputOf(x2)
    }
}
```
Imports: import FirebaseAuth; import FirebaseDatabase; import Foundation; import PrimeGraphCore; import Runtime
Runtime helpers: jsonDecoder, jsonTypeName, validationError
##### operation.rtdb.delete (PurgeRoomMessages (dsl-database-connector-rtdb))
DSL:
```
PurgeRoomMessages:
  kind: delete
  target: dsl-database-entity-rtdb.yaml#/RoomMessages
  input:
    kind: internal
    schema:
      type: object
      required:
        - roomId
      properties:
        roomId:
          type: string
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
    field: roomId
    op: eq
    value: ${input.roomId}
  limit: '100'
```
TypeScript:
```
--- src/connector/DslDatabaseConnectorRtdbConnector/client/PurgeRoomMessages.ts
import {
  get,
  limitToFirst,
  query,
  ref,
  update,
  type Database,
} from 'firebase/database';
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
  roomId: string;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'roomId': json['roomId'],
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
    'roomId': value['roomId'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({ roomId: z.string() }).strict(),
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
    roomId: "",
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

export async function PurgeRoomMessages(db: Database, auth: Auth, input: Input): Promise<Output> {
  const x1 = await get(query(
    ref(db, '/roomsV1x0x0XYp2LDwr/' + String(input.roomId) + '/roomMessages'),
    limitToFirst(Number(100)),
  ));
  const x2 = Object.values<any>(x1.val() ?? {});

  const x3: Record<string, unknown> = {};

  for (const x4 of x2) {
    x3['/roomsV1x0x0XYp2LDwr/' + String(input.roomId) + '/roomMessages/' + String(x4.id)] = null;
  }

  await update(ref(db, '/'), x3);

  return OutputValidate({ count: x2.length });
}
--- src/connector/DslDatabaseConnectorRtdbConnector/client/index.ts
export * from './PurgeRoomMessages.ts';
--- src/connector/DslDatabaseConnectorRtdbConnector/server/PurgeRoomMessages.ts
import type { Database } from 'firebase-admin/database';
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
  roomId: string;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'roomId': json['roomId'],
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
    'roomId': value['roomId'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({ roomId: z.string() }).strict(),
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
    roomId: "",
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

export async function PurgeRoomMessages(db: Database, input: Input): Promise<Output> {
  const x1 = await db.ref('/roomsV1x0x0XYp2LDwr/' + String(input.roomId) + '/roomMessages')
    .limitToFirst(Number(100)).get();
  const x2 = Object.values<any>(x1.val() ?? {});

  const x3: Record<string, unknown> = {};

  for (const x4 of x2) {
    x3['/roomsV1x0x0XYp2LDwr/' + String(input.roomId) + '/roomMessages/' + String(x4.id)] = null;
  }

  await db.ref('/').update(x3);

  return OutputValidate({ count: x2.length });
}
--- src/connector/DslDatabaseConnectorRtdbConnector/server/index.ts
export * from './PurgeRoomMessages.ts';
```
Imports: import { get, limitToFirst, query, ref, update, type Database } from 'firebase/database';; import type { Auth } from 'firebase/auth';; import { z } from 'zod';; import type { Database } from 'firebase-admin/database';
Kotlin:
```
--- src/main/kotlin/connector/DslDatabaseConnectorRtdbConnector/PurgeRoomMessages.kt
package com.github.primegraph.dsldatabaseconnectorrtdbconnector.DslDatabaseConnectorRtdbConnector.connector

import com.github.primegraph.core.runtime.*

import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.database.FirebaseDatabase
import kotlinx.coroutines.tasks.await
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

object PurgeRoomMessages {
    /**
     * 
     *
     * @param roomId
     */
    @Serializable

    data class Input (

        @SerialName(value = "roomId")
        val roomId: kotlin.String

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
    internal fun zeroInput(): Input = Input(roomId = "")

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

    private fun nodeOf(value: Any?): Map<String, Any?>? =
        (value as? Map<*, *>)?.entries?.associate { (x1, x2) -> x1.toString() to x2 }

    private fun outputOf(value: Any?): Output =
        outputOfJson(jsonElementOfAny(value))

    private fun outputOfJson(value: JsonElement): Output {
        validateOutput(value)
        return ktJson.decodeFromJsonElement(integralJson(value))
    }

    suspend operator fun invoke(db: FirebaseDatabase, auth: FirebaseAuth, input: Input): Output {
        val x1 =
            db.getReference("/roomsV1x0x0XYp2LDwr/" + input.roomId.toString() + "/roomMessages")
            .limitToFirst(100L.toInt())
            .get()
            .await()
        val x2 = x1.getChildren().mapNotNull { x9 -> nodeOf(x9.getValue()) }

        val x3: MutableMap<String, Any?> = mutableMapOf()

        for (x4 in x2) {
            x3["/roomsV1x0x0XYp2LDwr/" + input.roomId.toString() + "/roomMessages/" + x4["id"].toString()] = null
        }

        db.getReference("/").updateChildren(x3).await()

        return outputOf(mapOf(
            "count" to x2.size.toLong(),
        ))
    }
}
```
Imports: import com.github.primegraph.core.runtime.*; import com.google.firebase.auth.FirebaseAuth; import com.google.firebase.database.FirebaseDatabase; import kotlinx.coroutines.tasks.await; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.longOrNull
Swift:
```
--- Sources/Connector/DslDatabaseConnectorRtdbConnector/PurgeRoomMessages.swift
import FirebaseAuth
import FirebaseDatabase
import Foundation
import PrimeGraphCore
import Runtime

public enum PurgeRoomMessages {
    public struct Input: Codable, Hashable, Sendable {

        public var roomId: String

        public init(roomId: String) {
            self.roomId = roomId
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case roomId
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(roomId, forKey: .roomId)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            roomId: ""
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

    private static func keyOf(_ value: Any?) -> String {
        if let x1 = value as? UUID {
            return x1.uuidString.lowercased()
        }

        if let x2 = value as? Date {
            return ISO8601DateFormatter().string(from: x2)
        }

        return String(describing: value ?? "")
    }

    private static func rowOf(_ value: Any?) -> [String: Any]? {
        return value as? [String: Any]
    }

    private static func rowsOf(_ value: Any?) -> [[String: Any]] {
        guard let x1 = value as? [String: Any] else {
            return []
        }

        return x1.keys.sorted().compactMap { x2 in x1[x2] as? [String: Any] }
    }

    private static func outputOf(_ value: Any?) throws -> Output {
        try OutputValidate(value, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: value as Any,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(
        db: Database,
        auth: Auth,
        input: Input
    ) async throws -> Output {
        let x1 = try await db.reference(
            withPath: "/roomsV1x0x0XYp2LDwr/" + keyOf(input.roomId) + "/roomMessages"
        )
            .queryLimited(toFirst: UInt(100))
            .getData()
        let x2 = rowsOf(x1.value)

        var x3: [String: Any] = [:]

        for x4 in x2 {
            x3["/roomsV1x0x0XYp2LDwr/" + keyOf(input.roomId) + "/roomMessages/" + keyOf(x4["id"])] = NSNull()
        }

        try await db.reference(withPath: "/").updateChildValues(x3)

        return try outputOf([
            "count": x2.count,
        ])
    }
}
```
Imports: import FirebaseAuth; import FirebaseDatabase; import Foundation; import PrimeGraphCore; import Runtime
Runtime helpers: isJsonInteger, jsonDecoder, jsonTypeName, validationError
##### operation.rtdb.delete (DeleteMessage (dsl-database-connector-rtdb-go-python))
DSL:
```
DeleteMessage:
  kind: delete
  target: dsl-database-entity-rtdb.yaml#/RoomMessages
  input:
    kind: internal
    schema:
      type: object
      required:
        - roomId
        - messageId
      properties:
        roomId:
          type: string
        messageId:
          type: string
  output:
    kind: internal
    schema:
      type: object
  access: null
  key: ${input.messageId}
  where: null
  limit: null
```
Go:
```
--- connector/DslDatabaseConnectorRtdbGoPythonConnector/server/deletemessage.go
package server

import (
	"context"
	"encoding/json"
	"firebase.google.com/go/v4/db"
	"fmt"
)

func DeleteMessage(
	ctx context.Context,
	db *db.Client,
	input struct {
		RoomId    string `json:"roomId" firestore:"roomId"`
		MessageId string `json:"messageId" firestore:"messageId"`
	},
) (
	output map[string]any,
	err error,
) {
	x0p := "/roomsV1x0x0XYp2LDwr/" + fmt.Sprint(input.RoomId) + "/roomMessages/" + fmt.Sprint(input.MessageId)

	x0 := db.NewRef(x0p)

	var x2 map[string]any
	err = x0.Get(ctx, &x2)
	if err != nil {
		return
	}

	if x2 == nil {
		return
	}

	err = x0.Delete(ctx)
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
Imports: import "context"; import "encoding/json"; import "firebase.google.com/go/v4/db"; import "fmt"
Python:
```
--- src/connector/DslDatabaseConnectorRtdbGoPythonConnector/server/__init__.py
from .delete_message import DeleteMessage
...
    'DeleteMessage',
--- src/connector/DslDatabaseConnectorRtdbGoPythonConnector/server/delete_message.py
# mypy: disable-error-code="import-untyped"

from __future__ import annotations

import json

from typing import Any, ClassVar, Dict, List, Optional, Set

from pydantic import BaseModel, ConfigDict, Field, StrictStr, TypeAdapter

from firebase_admin.db import Reference
from typing_extensions import Self
import pprint

__all__ = ['DeleteMessage']


class Input(BaseModel):
    """
    Input
    """
    room_id: StrictStr = Field(..., validation_alias="roomId", serialization_alias="roomId")
    message_id: StrictStr = Field(
        ...,
        validation_alias="messageId",
        serialization_alias="messageId",
    )
    __properties: ClassVar[List[str]] = ["roomId", "messageId"]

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
            "roomId": obj.get("roomId"),
            "messageId": obj.get("messageId")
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
        room_id="",
        message_id="",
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


async def DeleteMessage(db: Reference, input: Input) -> Output | None:
    x0 = db.child(
        "roomsV1x0x0XYp2LDwr/" + str(input.room_id) + "/roomMessages/" + str(input.message_id)
    )
    x2 = x0.get()

    if x2 is None:
        return None

    x0.delete()

    return _validate_output(x2)
```
Imports: from .delete_message import DeleteMessage; from __future__ import annotations; import json; from typing import Any, ClassVar, Dict, List, Optional, Set; from pydantic import BaseModel, ConfigDict, Field, StrictStr, TypeAdapter; from firebase_admin.db import Reference; from typing_extensions import Self; import pprint
##### operation.rtdb.delete (PurgeRoomMessages (dsl-database-connector-rtdb-go-python))
DSL:
```
PurgeRoomMessages:
  kind: delete
  target: dsl-database-entity-rtdb.yaml#/RoomMessages
  input:
    kind: internal
    schema:
      type: object
      required:
        - roomId
      properties:
        roomId:
          type: string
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
    field: roomId
    op: eq
    value: ${input.roomId}
  limit: '100'
```
Go:
```
--- connector/DslDatabaseConnectorRtdbGoPythonConnector/server/purgeroommessages.go
package server

import (
	"context"
	"encoding/json"
	"firebase.google.com/go/v4/db"
	"fmt"
)

func PurgeRoomMessages(
	ctx context.Context,
	db *db.Client,
	input struct {
		RoomId string `json:"roomId" firestore:"roomId"`
	},
) (
	output struct {
		Count int64 `json:"count" firestore:"count"`
	},
	err error,
) {
	x1p := "/roomsV1x0x0XYp2LDwr/" + fmt.Sprint(input.RoomId) + "/roomMessages"

	x1q := db.NewRef(x1p).OrderByKey()
	x1q = x1q.LimitToFirst(int(100))

	x1n, err := x1q.GetOrdered(ctx)
	if err != nil {
		return
	}

	x1 := make([]any, 0, len(x1n))

	for _, x9 := range x1n {
		var x1r any
		err = x9.Unmarshal(&x1r)
		if err != nil {
			return
		}

		x1 = append(x1, x1r)
	}

	x3 := map[string]any{}

	for _, x9 := range x1 {
		x4 := x9.(map[string]any)

		x5 := "/roomsV1x0x0XYp2LDwr/" + fmt.Sprint(input.RoomId) + "/roomMessages/" + fmt.Sprint(x4["id"])

		x3[x5] = nil
	}

	err = db.NewRef("/").Update(ctx, x3)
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
Imports: import "context"; import "encoding/json"; import "firebase.google.com/go/v4/db"; import "fmt"
Python:
```
--- src/connector/DslDatabaseConnectorRtdbGoPythonConnector/server/__init__.py
from .purge_room_messages import PurgeRoomMessages
...
    'PurgeRoomMessages',
--- src/connector/DslDatabaseConnectorRtdbGoPythonConnector/server/purge_room_messages.py
# mypy: disable-error-code="import-untyped"

from __future__ import annotations

import json

from typing import Annotated, Any, ClassVar, Dict, List, Optional, Set

from pydantic import BaseModel, BeforeValidator, ConfigDict, Field, StrictInt, StrictStr

from firebase_admin.db import Reference
from primegraph_core import whole_int
from typing_extensions import Self
import pprint

__all__ = ['PurgeRoomMessages']


class Input(BaseModel):
    """
    Input
    """
    room_id: StrictStr = Field(..., validation_alias="roomId", serialization_alias="roomId")
    __properties: ClassVar[List[str]] = ["roomId"]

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
            "roomId": obj.get("roomId")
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
        room_id="",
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


async def PurgeRoomMessages(db: Reference, input: Input) -> Output:
    x1q = db.child("roomsV1x0x0XYp2LDwr/" + str(input.room_id) + "/roomMessages").order_by_key()
    x1q = x1q.limit_to_first(int(100))

    x1 = list((x1q.get() or {}).values())

    x3: Dict[str, Any] = {}

    for x4 in x1:
        x3["roomsV1x0x0XYp2LDwr/" + str(input.room_id) + "/roomMessages/" + str(x4["id"])] = None

    db.update(x3)

    return Output.validate_value({"count": len(x1)})
```
Imports: from .purge_room_messages import PurgeRoomMessages; from __future__ import annotations; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional, Set; from pydantic import BaseModel, BeforeValidator, ConfigDict, Field, StrictInt, StrictStr; from firebase_admin.db import Reference; from primegraph_core import whole_int; from typing_extensions import Self; import pprint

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

Realtime Database does not run `sql`, `search`: a connector on it never holds them.
