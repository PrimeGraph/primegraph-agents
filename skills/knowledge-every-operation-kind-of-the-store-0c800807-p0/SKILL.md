---
name: knowledge-every-operation-kind-of-the-store-0c800807-p0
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
##### operation.supabase.get (GetInvoice (dsl-database-connector-supabase))
DSL:
```
GetInvoice:
  kind: get
  target: dsl-database-entity-supabase.yaml#/Invoices
  input:
    kind: internal
    schema:
      type: object
      required:
        - invoiceId
      properties:
        invoiceId:
          type: string
          format: uuid
  output:
    kind: internal
    schema:
      type: object
  access: null
  key: ${input.invoiceId}
  include:
    tenant:
      relation: tenantId
      select:
        - id
        - name
      where: null
      order: []
      limit: null
    lines:
      relation: InvoiceLines
      select: []
      where: null
      order:
        - field: sku
          dir: asc
      limit: null
```
TypeScript:
```
--- artifacts/sql/functions/get_invoice_v1x0x0_xv2n4m74.sql
create or replace function public.get_invoice_v1x0x0_xv2n4m74(
    "p_invoiceId" uuid
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb;
begin
    select jsonb_build_object(
        'id', t.id,
        'tenantId', t.tenant_id,
        'number', t.number,
        'status', t.status,
        'total', t.total,
        'note', t.note,
        'issuedAt', t.issued_at,
        'tenant', (
            select jsonb_build_object(
                'id', x2.id,
                'name', x2.name
            )
            from dsl_database_entity_supabase_database_v1x0x0.tenants as x2
            where x2.id = t.tenant_id
            limit 1
        ),
        'lines', coalesce((
            select jsonb_agg(jsonb_build_object(
                'id', x3.id,
                'invoiceId', x3.invoice_id,
                'sku', x3.sku,
                'quantity', x3.quantity,
                'unitPrice', x3.unit_price
            ) order by x3.sku asc)
            from dsl_database_entity_supabase_database_v1x0x0.invoice_lines as x3
            where x3.invoice_id = t.id
        ), '[]'::jsonb)
    ) into x1
    from dsl_database_entity_supabase_database_v1x0x0.invoices as t
    where t.id = "p_invoiceId"
    limit 1;

    return coalesce(x1, 'null'::jsonb);
end;
$$;
--- src/connector/DslDatabaseConnectorSupabaseConnector/client/GetInvoice.ts
import type { SupabaseClient } from '@supabase/supabase-js';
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
  invoiceId: string;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'invoiceId': ((json['invoiceId']).toLowerCase()),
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
    'invoiceId': ((value['invoiceId']).toLowerCase()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    invoiceId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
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
    invoiceId: "00000000-0000-0000-0000-000000000000",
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

async function unit(client: SupabaseClient<any, string>, input: Input): Promise<Output | null> {
  const x0 = InputToJSON(input);

  const x1 = await client.rpc('get_invoice_v1x0x0_xv2n4m74', {
    p_invoiceId: x0.invoiceId,
  });

  if (x1.error !== null) {
    throw x1.error;
  }

  return x1.data !== null && x1.data !== undefined
    ? OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1.data, '$'))
    : null;
}

export { unit as GetInvoice };
--- src/connector/DslDatabaseConnectorSupabaseConnector/client/index.ts
export * from './GetInvoice.ts';
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/GetInvoice.ts
import type { SupabaseClient } from '@supabase/supabase-js';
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
  invoiceId: string;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'invoiceId': ((json['invoiceId']).toLowerCase()),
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
    'invoiceId': ((value['invoiceId']).toLowerCase()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    invoiceId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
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
    invoiceId: "00000000-0000-0000-0000-000000000000",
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

async function unit(client: SupabaseClient<any, string>, input: Input): Promise<Output | null> {
  const x0 = InputToJSON(input);

  const x1 = await client.rpc('get_invoice_v1x0x0_xv2n4m74', {
    p_invoiceId: x0.invoiceId,
  });

  if (x1.error !== null) {
    throw x1.error;
  }

  return x1.data !== null && x1.data !== undefined
    ? OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1.data, '$'))
    : null;
}

export { unit as GetInvoice };
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/index.ts
export * from './GetInvoice.ts';
```
Imports: import type { SupabaseClient } from '@supabase/supabase-js';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';
Runtime helpers: validateSchema
Kotlin:
```
--- artifacts/sql/functions/get_invoice_v1x0x0_xv2n4m74.sql
create or replace function public.get_invoice_v1x0x0_xv2n4m74(
    "p_invoiceId" uuid
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb;
begin
    select jsonb_build_object(
        'id', t.id,
        'tenantId', t.tenant_id,
        'number', t.number,
        'status', t.status,
        'total', t.total,
        'note', t.note,
        'issuedAt', t.issued_at,
        'tenant', (
            select jsonb_build_object(
                'id', x2.id,
                'name', x2.name
            )
            from dsl_database_entity_supabase_database_v1x0x0.tenants as x2
            where x2.id = t.tenant_id
            limit 1
        ),
        'lines', coalesce((
            select jsonb_agg(jsonb_build_object(
                'id', x3.id,
                'invoiceId', x3.invoice_id,
                'sku', x3.sku,
                'quantity', x3.quantity,
                'unitPrice', x3.unit_price
            ) order by x3.sku asc)
            from dsl_database_entity_supabase_database_v1x0x0.invoice_lines as x3
            where x3.invoice_id = t.id
        ), '[]'::jsonb)
    ) into x1
    from dsl_database_entity_supabase_database_v1x0x0.invoices as t
    where t.id = "p_invoiceId"
    limit 1;

    return coalesce(x1, 'null'::jsonb);
end;
$$;
--- src/main/kotlin/connector/DslDatabaseConnectorSupabaseConnector/GetInvoice.kt
package com.github.primegraph.dsldatabaseconnectorsupabaseconnector.DslDatabaseConnectorSupabaseConnector.connector

import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.ktJson

import io.github.jan.supabase.SupabaseClient
import io.github.jan.supabase.postgrest.postgrest
import io.github.jan.supabase.postgrest.rpc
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

object GetInvoice {
    /**
     * 
     *
     * @param invoiceId
     */
    @Serializable

    data class Input (

        @Contextual @SerialName(value = "invoiceId")
        val invoiceId: java.util.UUID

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
    internal fun zeroInput(): Input = Input(invoiceId = java.util.UUID(0L, 0L))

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

    private fun outputOf(value: JsonElement): Map<String, Any?>? {
        if (value is JsonNull) {
            return null
        }
        validateOutput(value)
        return rowOf(value)
    }

    suspend operator fun invoke(client: SupabaseClient, input: Input): Map<String, Any?>? {
        val x1 = ktJson.encodeToJsonElement(input).jsonObject

        val x2 = client.postgrest.rpc(
            "get_invoice_v1x0x0_xv2n4m74",
            JsonObject(
                mapOf(
                    "p_invoiceId" to (x1["invoiceId"] ?: JsonNull),
                ),
            ),
        ).decodeAs<JsonElement>()

        return outputOf(x2)
    }
}
```
Imports: import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import io.github.jan.supabase.SupabaseClient; import io.github.jan.supabase.postgrest.postgrest; import io.github.jan.supabase.postgrest.rpc; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.encodeToJsonElement; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.longOrNull
Runtime helpers: DslError, DslThrow, integralJson, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorSupabaseConnector/GetInvoice.swift
import Foundation
import PrimeGraphCore
import Runtime
import Supabase

public enum GetInvoice {
    public struct Input: Codable, Hashable, Sendable {

        public var invoiceId: UUID

        public init(invoiceId: UUID) {
            self.invoiceId = invoiceId
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case invoiceId
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(invoiceId.uuidString.lowercased(), forKey: .invoiceId)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            invoiceId: UUID(uuid: (0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0))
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

    private static func outputOf(_ value: Any?) throws -> Output? {
        if value == nil || value is NSNull {
            return nil
        }

        try Validators.check1(value, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: value as Any,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(
        client: SupabaseClient,
        input: Input
    ) async throws -> Output? {
        let x0 = try Runtime.jsonEncoder().encode(input)
        let x1 = (try JSONSerialization.jsonObject(with: x0) as? [String: Any]) ?? [:]

        let x2: [String: Any] = [
            "p_invoiceId": x1["invoiceId"] ?? NSNull(),
        ]

        let x3 = try await client.rpc(
            "get_invoice_v1x0x0_xv2n4m74",
            params: AnyCodable(x2)
        ).execute().data

        let x4 = try JSONSerialization.jsonObject(with: x3, options: [.fragmentsAllowed])

        return try outputOf(x4)
    }
}
--- artifacts/sql/functions/get_invoice_v1x0x0_xv2n4m74.sql
create or replace function public.get_invoice_v1x0x0_xv2n4m74(
    "p_invoiceId" uuid
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb;
begin
    select jsonb_build_object(
        'id', t.id,
        'tenantId', t.tenant_id,
        'number', t.number,
        'status', t.status,
        'total', t.total,
        'note', t.note,
        'issuedAt', t.issued_at,
        'tenant', (
            select jsonb_build_object(
                'id', x2.id,
                'name', x2.name
            )
            from dsl_database_entity_supabase_database_v1x0x0.tenants as x2
            where x2.id = t.tenant_id
            limit 1
        ),
        'lines', coalesce((
            select jsonb_agg(jsonb_build_object(
                'id', x3.id,
                'invoiceId', x3.invoice_id,
                'sku', x3.sku,
                'quantity', x3.quantity,
                'unitPrice', x3.unit_price
            ) order by x3.sku asc)
            from dsl_database_entity_supabase_database_v1x0x0.invoice_lines as x3
            where x3.invoice_id = t.id
        ), '[]'::jsonb)
    ) into x1
    from dsl_database_entity_supabase_database_v1x0x0.invoices as t
    where t.id = "p_invoiceId"
    limit 1;

    return coalesce(x1, 'null'::jsonb);
end;
$$;
```
Imports: import Foundation; import PrimeGraphCore; import Runtime; import Supabase
Runtime helpers: jsonDecoder, jsonEncoder, jsonTypeName, validationError
Python:
```
--- artifacts/sql/functions/get_invoice_v1x0x0_xv2n4m74.sql
create or replace function public.get_invoice_v1x0x0_xv2n4m74(
    "p_invoiceId" uuid
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb;
begin
    select jsonb_build_object(
        'id', t.id,
        'tenantId', t.tenant_id,
        'number', t.number,
        'status', t.status,
        'total', t.total,
        'note', t.note,
        'issuedAt', t.issued_at,
        'tenant', (
            select jsonb_build_object(
                'id', x2.id,
                'name', x2.name
            )
            from dsl_database_entity_supabase_database_v1x0x0.tenants as x2
            where x2.id = t.tenant_id
            limit 1
        ),
        'lines', coalesce((
            select jsonb_agg(jsonb_build_object(
                'id', x3.id,
                'invoiceId', x3.invoice_id,
                'sku', x3.sku,
                'quantity', x3.quantity,
                'unitPrice', x3.unit_price
            ) order by x3.sku asc)
            from dsl_database_entity_supabase_database_v1x0x0.invoice_lines as x3
            where x3.invoice_id = t.id
        ), '[]'::jsonb)
    ) into x1
    from dsl_database_entity_supabase_database_v1x0x0.invoices as t
    where t.id = "p_invoiceId"
    limit 1;

    return coalesce(x1, 'null'::jsonb);
end;
$$;
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/__init__.py
from .units.get_invoice import GetInvoice
...
    'GetInvoice',
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/units/get_invoice.py
from __future__ import annotations

import json

from typing import Annotated, Any, ClassVar, Dict, List, Optional

from pydantic import BaseModel, ConfigDict, Field, StrictStr, StringConstraints, TypeAdapter

from primegraph_dsldatabaseconnectorsupabaseconnector import runtime
from supabase import Client
from typing_extensions import Self
import pprint

__all__ = ['GetInvoice']


class Input(BaseModel):
    """
    Input
    """
    invoice_id: Annotated[StrictStr, StringConstraints(to_lower=True)] = Field(
        ...,
        validation_alias="invoiceId",
        serialization_alias="invoiceId",
    )
    __properties: ClassVar[List[str]] = ["invoiceId"]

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
            "invoiceId": obj.get("invoiceId")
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
        invoice_id="00000000-0000-0000-0000-000000000000",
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


async def GetInvoice(client: Client, input: Input) -> Optional[Output]:
    x1 = client.rpc("get_invoice_v1x0x0_xv2n4m74", {
        "p_invoiceId": input.invoice_id,
    }).execute()

    return (
        None
        if x1.data is None
        else _validate_output(runtime.validate_schema(Dict[str, Any], x1.data))
    )
```
Imports: from .units.get_invoice import GetInvoice; from __future__ import annotations; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional; from pydantic import BaseModel, ConfigDict, Field, StrictStr, StringConstraints, TypeAdapter; from primegraph_dsldatabaseconnectorsupabaseconnector import runtime; from supabase import Client; from typing_extensions import Self; import pprint
Runtime helpers: validate_schema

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
##### operation.supabase.select (ListTenantInvoices (dsl-database-connector-supabase))
DSL:
```
ListTenantInvoices:
  kind: select
  target: dsl-database-entity-supabase.yaml#/Invoices
  input:
    kind: internal
    schema:
      type: object
      required:
        - tenantId
        - pageSize
      properties:
        tenantId:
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
  access:
    claim: role
    in:
      - billing
  where:
    and:
      - field: tenantId
        op: eq
        value: ${input.tenantId}
      - field: status
        op: in
        value: '["issued", "paid"]'
  order:
    - field: issuedAt
      dir: desc
    - field: number
      dir: desc
  limit: ${input.pageSize}
  cursor: ${input.cursor}
  select:
    - id
    - number
    - status
    - total
    - issuedAt
  include: {}
```
TypeScript:
```
--- artifacts/sql/functions/list_tenant_invoices_v1x0x0_xv2n4m74.sql
create or replace function public.list_tenant_invoices_v1x0x0_xv2n4m74(
    "p_tenantId" uuid,
    "p_pageSize" bigint,
    p_cursor text default null
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb := '[]'::jsonb;
    x2 jsonb;
begin
    if not (((auth.jwt() ->> 'role') in ('billing'))) then
        raise exception 'forbidden';
    end if;

    select
        coalesce(jsonb_agg(x3.x4), '[]'::jsonb),
        (array_agg(x3.x5))[count(*)::int]
    into x1, x2
    from (
        select
            jsonb_build_object(
                'id', t.id,
                'number', t.number,
                'status', t.status,
                'total', t.total,
                'issuedAt', t.issued_at
            ) as x4,
            jsonb_build_array(t.issued_at, t.number, t.id) as x5
        from dsl_database_entity_supabase_database_v1x0x0.invoices as t
        where ((t.tenant_id = "p_tenantId") and (t.status = any(array['issued', 'paid'])))
        and (p_cursor is null or (t.issued_at, t.number, t.id) < ((p_cursor::jsonb ->> 0)::timestamptz, (p_cursor::jsonb ->> 1)::text, (p_cursor::jsonb ->> 2)::uuid))
        order by t.issued_at desc, t.number desc, t.id desc
        limit "p_pageSize"
    ) as x3;

    return jsonb_build_object(
        'items', x1,
        'nextCursor', x2::text
    );
end;
$$;
--- src/connector/DslDatabaseConnectorSupabaseConnector/client/ListTenantInvoices.ts
import type { SupabaseClient } from '@supabase/supabase-js';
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
  tenantId: string;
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
    'tenantId': ((json['tenantId']).toLowerCase()),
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
    'tenantId': ((value['tenantId']).toLowerCase()),
    'pageSize': value['pageSize'],
    ...(value['cursor'] === undefined ? {} : { 'cursor': value['cursor'] }),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    tenantId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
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
    tenantId: "00000000-0000-0000-0000-000000000000",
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

async function unit(client: SupabaseClient<any, string>, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await client.rpc('list_tenant_invoices_v1x0x0_xv2n4m74', {
    p_tenantId: x0.tenantId,
    p_pageSize: x0.pageSize,
    p_cursor: x0.cursor,
  });

  if (x1.error !== null) {
    throw x1.error;
  }

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1.data, '$'));
}

export { unit as ListTenantInvoices };
--- src/connector/DslDatabaseConnectorSupabaseConnector/client/index.ts
export * from './ListTenantInvoices.ts';
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/ListTenantInvoices.ts
import type { SupabaseClient } from '@supabase/supabase-js';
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
  tenantId: string;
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
    'tenantId': ((json['tenantId']).toLowerCase()),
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
    'tenantId': ((value['tenantId']).toLowerCase()),
    'pageSize': value['pageSize'],
    ...(value['cursor'] === undefined ? {} : { 'cursor': value['cursor'] }),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    tenantId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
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
    tenantId: "00000000-0000-0000-0000-000000000000",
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

async function unit(client: SupabaseClient<any, string>, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await client.rpc('list_tenant_invoices_v1x0x0_xv2n4m74', {
    p_tenantId: x0.tenantId,
    p_pageSize: x0.pageSize,
    p_cursor: x0.cursor,
  });

  if (x1.error !== null) {
    throw x1.error;
  }

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1.data, '$'));
}

export { unit as ListTenantInvoices };
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/index.ts
export * from './ListTenantInvoices.ts';
```
Imports: import type { SupabaseClient } from '@supabase/supabase-js';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';
Runtime helpers: validateSchema
Kotlin:
```
--- artifacts/sql/functions/list_tenant_invoices_v1x0x0_xv2n4m74.sql
create or replace function public.list_tenant_invoices_v1x0x0_xv2n4m74(
    "p_tenantId" uuid,
    "p_pageSize" bigint,
    p_cursor text default null
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb := '[]'::jsonb;
    x2 jsonb;
begin
    if not (((auth.jwt() ->> 'role') in ('billing'))) then
        raise exception 'forbidden';
    end if;

    select
        coalesce(jsonb_agg(x3.x4), '[]'::jsonb),
        (array_agg(x3.x5))[count(*)::int]
    into x1, x2
    from (
        select
            jsonb_build_object(
                'id', t.id,
                'number', t.number,
                'status', t.status,
                'total', t.total,
                'issuedAt', t.issued_at
            ) as x4,
            jsonb_build_array(t.issued_at, t.number, t.id) as x5
        from dsl_database_entity_supabase_database_v1x0x0.invoices as t
        where ((t.tenant_id = "p_tenantId") and (t.status = any(array['issued', 'paid'])))
        and (p_cursor is null or (t.issued_at, t.number, t.id) < ((p_cursor::jsonb ->> 0)::timestamptz, (p_cursor::jsonb ->> 1)::text, (p_cursor::jsonb ->> 2)::uuid))
        order by t.issued_at desc, t.number desc, t.id desc
        limit "p_pageSize"
    ) as x3;

    return jsonb_build_object(
        'items', x1,
        'nextCursor', x2::text
    );
end;
$$;
--- src/main/kotlin/connector/DslDatabaseConnectorSupabaseConnector/ListTenantInvoices.kt
package com.github.primegraph.dsldatabaseconnectorsupabaseconnector.DslDatabaseConnectorSupabaseConnector.connector

import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.ktJson

import io.github.jan.supabase.SupabaseClient
import io.github.jan.supabase.postgrest.postgrest
import io.github.jan.supabase.postgrest.rpc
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

object ListTenantInvoices {
    /**
     * 
     *
     * @param tenantId
     * @param pageSize
     * @param cursor
     */
    @Serializable

    data class Input (

        @Contextual @SerialName(value = "tenantId")
        val tenantId: java.util.UUID,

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
    internal fun zeroInput(): Input = Input(tenantId = java.util.UUID(0L, 0L), pageSize = 0L)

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

    private fun outputOf(value: JsonElement): Map<String, Any?> {
        validateOutput(value)
        return rowOf(value)
    }

    suspend operator fun invoke(client: SupabaseClient, input: Input): Map<String, Any?> {
        val x1 = ktJson.encodeToJsonElement(input).jsonObject

        val x2 = client.postgrest.rpc(
            "list_tenant_invoices_v1x0x0_xv2n4m74",
            JsonObject(
                mapOf(
                    "p_tenantId" to (x1["tenantId"] ?: JsonNull),
                    "p_pageSize" to (x1["pageSize"] ?: JsonNull),
                    "p_cursor" to (x1["cursor"] ?: JsonNull),
                ),
            ),
        ).decodeAs<JsonElement>()

        return outputOf(x2)
    }
}
```
Imports: import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import io.github.jan.supabase.SupabaseClient; import io.github.jan.supabase.postgrest.postgrest; import io.github.jan.supabase.postgrest.rpc; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.encodeToJsonElement; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.longOrNull
Runtime helpers: DslError, DslThrow, integralJson, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorSupabaseConnector/ListTenantInvoices.swift
import Foundation
import PrimeGraphCore
import Runtime
import Supabase

public enum ListTenantInvoices {
    public struct Input: Codable, Hashable, Sendable {

        public var tenantId: UUID
        public var pageSize: Int64
        public var cursor: String?

        public init(tenantId: UUID, pageSize: Int64, cursor: String? = nil) {
            self.tenantId = tenantId
            self.pageSize = pageSize
            self.cursor = cursor
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case tenantId
            case pageSize
            case cursor
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(tenantId.uuidString.lowercased(), forKey: .tenantId)
            try container.encode(pageSize, forKey: .pageSize)
            try container.encodeIfPresent(cursor, forKey: .cursor)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            tenantId: UUID(uuid: (0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0)),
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

    private static func outputOf(_ value: Any?) throws -> Output {
        try Validators.check1(value, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: value as Any,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(client: SupabaseClient, input: Input) async throws -> Output {
        let x0 = try Runtime.jsonEncoder().encode(input)
        let x1 = (try JSONSerialization.jsonObject(with: x0) as? [String: Any]) ?? [:]

        let x2: [String: Any] = [
            "p_tenantId": x1["tenantId"] ?? NSNull(),
            "p_pageSize": x1["pageSize"] ?? NSNull(),
            "p_cursor": x1["cursor"] ?? NSNull(),
        ]

        let x3 = try await client.rpc(
            "list_tenant_invoices_v1x0x0_xv2n4m74",
            params: AnyCodable(x2)
        ).execute().data

        let x4 = try JSONSerialization.jsonObject(with: x3, options: [.fragmentsAllowed])

        return try outputOf(x4)
    }
}
--- artifacts/sql/functions/list_tenant_invoices_v1x0x0_xv2n4m74.sql
create or replace function public.list_tenant_invoices_v1x0x0_xv2n4m74(
    "p_tenantId" uuid,
    "p_pageSize" bigint,
    p_cursor text default null
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb := '[]'::jsonb;
    x2 jsonb;
begin
    if not (((auth.jwt() ->> 'role') in ('billing'))) then
        raise exception 'forbidden';
    end if;

    select
        coalesce(jsonb_agg(x3.x4), '[]'::jsonb),
        (array_agg(x3.x5))[count(*)::int]
    into x1, x2
    from (
        select
            jsonb_build_object(
                'id', t.id,
                'number', t.number,
                'status', t.status,
                'total', t.total,
                'issuedAt', t.issued_at
            ) as x4,
            jsonb_build_array(t.issued_at, t.number, t.id) as x5
        from dsl_database_entity_supabase_database_v1x0x0.invoices as t
        where ((t.tenant_id = "p_tenantId") and (t.status = any(array['issued', 'paid'])))
        and (p_cursor is null or (t.issued_at, t.number, t.id) < ((p_cursor::jsonb ->> 0)::timestamptz, (p_cursor::jsonb ->> 1)::text, (p_cursor::jsonb ->> 2)::uuid))
        order by t.issued_at desc, t.number desc, t.id desc
        limit "p_pageSize"
    ) as x3;

    return jsonb_build_object(
        'items', x1,
        'nextCursor', x2::text
    );
end;
$$;
```
Imports: import Foundation; import PrimeGraphCore; import Runtime; import Supabase
Runtime helpers: jsonDecoder, jsonEncoder, jsonTypeName, validationError
Python:
```
--- artifacts/sql/functions/list_tenant_invoices_v1x0x0_xv2n4m74.sql
create or replace function public.list_tenant_invoices_v1x0x0_xv2n4m74(
    "p_tenantId" uuid,
    "p_pageSize" bigint,
    p_cursor text default null
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb := '[]'::jsonb;
    x2 jsonb;
begin
    if not (((auth.jwt() ->> 'role') in ('billing'))) then
        raise exception 'forbidden';
    end if;

    select
        coalesce(jsonb_agg(x3.x4), '[]'::jsonb),
        (array_agg(x3.x5))[count(*)::int]
    into x1, x2
    from (
        select
            jsonb_build_object(
                'id', t.id,
                'number', t.number,
                'status', t.status,
                'total', t.total,
                'issuedAt', t.issued_at
            ) as x4,
            jsonb_build_array(t.issued_at, t.number, t.id) as x5
        from dsl_database_entity_supabase_database_v1x0x0.invoices as t
        where ((t.tenant_id = "p_tenantId") and (t.status = any(array['issued', 'paid'])))
        and (p_cursor is null or (t.issued_at, t.number, t.id) < ((p_cursor::jsonb ->> 0)::timestamptz, (p_cursor::jsonb ->> 1)::text, (p_cursor::jsonb ->> 2)::uuid))
        order by t.issued_at desc, t.number desc, t.id desc
        limit "p_pageSize"
    ) as x3;

    return jsonb_build_object(
        'items', x1,
        'nextCursor', x2::text
    );
end;
$$;
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/__init__.py
from .units.list_tenant_invoices import ListTenantInvoices
...
    'ListTenantInvoices',
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/units/list_tenant_invoices.py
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
    StringConstraints,
    TypeAdapter,
    model_serializer,
)

from primegraph_core import whole_int
from primegraph_dsldatabaseconnectorsupabaseconnector import runtime
from supabase import Client
from typing_extensions import Self
import pprint

__all__ = ['ListTenantInvoices']


class Input(BaseModel):
    """
    Input
    """
    tenant_id: Annotated[StrictStr, StringConstraints(to_lower=True)] = Field(
        ...,
        validation_alias="tenantId",
        serialization_alias="tenantId",
    )
    page_size: Annotated[StrictInt, BeforeValidator(whole_int)] = Field(
        ...,
        validation_alias="pageSize",
        serialization_alias="pageSize",
    )
    cursor: Optional[StrictStr] = None
    __properties: ClassVar[List[str]] = ["tenantId", "pageSize", "cursor"]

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
            "tenantId": obj.get("tenantId"),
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
        tenant_id="00000000-0000-0000-0000-000000000000",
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


async def ListTenantInvoices(client: Client, input: Input) -> Output:
    x1 = client.rpc("list_tenant_invoices_v1x0x0_xv2n4m74", {
        "p_tenantId": input.tenant_id,
        "p_pageSize": input.page_size,
        "p_cursor": input.cursor,
    }).execute()

    return _validate_output(runtime.validate_schema(Dict[str, Any], x1.data))
```
Imports: from .units.list_tenant_invoices import ListTenantInvoices; from __future__ import annotations; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional; from pydantic import (; from primegraph_core import whole_int; from primegraph_dsldatabaseconnectorsupabaseconnector import runtime; from supabase import Client; from typing_extensions import Self; import pprint
Runtime helpers: validate_schema
##### operation.supabase.select (ListMyArticles (dsl-database-connector-supabase))
DSL:
```
ListMyArticles:
  kind: select
  target: dsl-database-entity-supabase.yaml#/Articles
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
    field: createdBy
    op: eq
    value: ${auth.uid}
  order:
    - field: publishedAt
      dir: desc
  limit: ${input.pageSize}
  cursor: null
  select:
    - id
    - title
    - publishedAt
  include: {}
```
TypeScript:
```
--- artifacts/sql/functions/list_my_articles_v1x0x0_xv2n4m74.sql
create or replace function public.list_my_articles_v1x0x0_xv2n4m74(
    "p_pageSize" bigint
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb := '[]'::jsonb;
    x2 jsonb;
begin
    select
        coalesce(jsonb_agg(x3.x4), '[]'::jsonb),
        (array_agg(x3.x5))[count(*)::int]
    into x1, x2
    from (
        select
            jsonb_build_object(
                'id', t.id,
                'title', t.title,
                'publishedAt', t.published_at
            ) as x4,
            jsonb_build_array(t.published_at, t.id) as x5
        from dsl_database_entity_supabase_database_v1x0x0.articles as t
        where ((lower(t.created_by) = auth.uid()::text))
        order by t.published_at desc, t.id desc
        limit "p_pageSize"
    ) as x3;

    return jsonb_build_object(
        'items', x1,
        'nextCursor', x2::text
    );
end;
$$;
--- src/connector/DslDatabaseConnectorSupabaseConnector/client/ListMyArticles.ts
import type { SupabaseClient } from '@supabase/supabase-js';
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
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({ pageSize: z.number().int() }).strict(),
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

async function unit(client: SupabaseClient<any, string>, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await client.rpc('list_my_articles_v1x0x0_xv2n4m74', {
    p_pageSize: x0.pageSize,
  });

  if (x1.error !== null) {
    throw x1.error;
  }

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1.data, '$'));
}

export { unit as ListMyArticles };
--- src/connector/DslDatabaseConnectorSupabaseConnector/client/index.ts
export * from './ListMyArticles.ts';
```
Imports: import type { SupabaseClient } from '@supabase/supabase-js';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';
Runtime helpers: validateSchema
Kotlin:
```
--- artifacts/sql/functions/list_my_articles_v1x0x0_xv2n4m74.sql
create or replace function public.list_my_articles_v1x0x0_xv2n4m74(
    "p_pageSize" bigint
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb := '[]'::jsonb;
    x2 jsonb;
begin
    select
        coalesce(jsonb_agg(x3.x4), '[]'::jsonb),
        (array_agg(x3.x5))[count(*)::int]
    into x1, x2
    from (
        select
            jsonb_build_object(
                'id', t.id,
                'title', t.title,
                'publishedAt', t.published_at
            ) as x4,
            jsonb_build_array(t.published_at, t.id) as x5
        from dsl_database_entity_supabase_database_v1x0x0.articles as t
        where ((lower(t.created_by) = auth.uid()::text))
        order by t.published_at desc, t.id desc
        limit "p_pageSize"
    ) as x3;

    return jsonb_build_object(
        'items', x1,
        'nextCursor', x2::text
    );
end;
$$;
--- src/main/kotlin/connector/DslDatabaseConnectorSupabaseConnector/ListMyArticles.kt
package com.github.primegraph.dsldatabaseconnectorsupabaseconnector.DslDatabaseConnectorSupabaseConnector.connector

import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.ktJson

import io.github.jan.supabase.SupabaseClient
import io.github.jan.supabase.postgrest.postgrest
import io.github.jan.supabase.postgrest.rpc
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

object ListMyArticles {
    /**
     * 
     *
     * @param pageSize
     */
    @Serializable

    data class Input (

        @SerialName(value = "pageSize")
        val pageSize: kotlin.Long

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

    private fun outputOf(value: JsonElement): Map<String, Any?> {
        validateOutput(value)
        return rowOf(value)
    }

    suspend operator fun invoke(client: SupabaseClient, input: Input): Map<String, Any?> {
        val x1 = ktJson.encodeToJsonElement(input).jsonObject

        val x2 = client.postgrest.rpc(
            "list_my_articles_v1x0x0_xv2n4m74",
            JsonObject(
                mapOf(
                    "p_pageSize" to (x1["pageSize"] ?: JsonNull),
                ),
            ),
        ).decodeAs<JsonElement>()

        return outputOf(x2)
    }
}
```
Imports: import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import io.github.jan.supabase.SupabaseClient; import io.github.jan.supabase.postgrest.postgrest; import io.github.jan.supabase.postgrest.rpc; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.encodeToJsonElement; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.longOrNull
Runtime helpers: DslError, DslThrow, integralJson, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorSupabaseConnector/ListMyArticles.swift
import Foundation
import PrimeGraphCore
import Runtime
import Supabase

public enum ListMyArticles {
    public struct Input: Codable, Hashable, Sendable {

        public var pageSize: Int64

        public init(pageSize: Int64) {
            self.pageSize = pageSize
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case pageSize
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(pageSize, forKey: .pageSize)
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

    private static func outputOf(_ value: Any?) throws -> Output {
        try Validators.check1(value, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: value as Any,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(client: SupabaseClient, input: Input) async throws -> Output {
        let x0 = try Runtime.jsonEncoder().encode(input)
        let x1 = (try JSONSerialization.jsonObject(with: x0) as? [String: Any]) ?? [:]

        let x2: [String: Any] = [
            "p_pageSize": x1["pageSize"] ?? NSNull(),
        ]

        let x3 = try await client.rpc(
            "list_my_articles_v1x0x0_xv2n4m74",
            params: AnyCodable(x2)
        ).execute().data

        let x4 = try JSONSerialization.jsonObject(with: x3, options: [.fragmentsAllowed])

        return try outputOf(x4)
    }
}
--- artifacts/sql/functions/list_my_articles_v1x0x0_xv2n4m74.sql
create or replace function public.list_my_articles_v1x0x0_xv2n4m74(
    "p_pageSize" bigint
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb := '[]'::jsonb;
    x2 jsonb;
begin
    select
        coalesce(jsonb_agg(x3.x4), '[]'::jsonb),
        (array_agg(x3.x5))[count(*)::int]
    into x1, x2
    from (
        select
            jsonb_build_object(
                'id', t.id,
                'title', t.title,
                'publishedAt', t.published_at
            ) as x4,
            jsonb_build_array(t.published_at, t.id) as x5
        from dsl_database_entity_supabase_database_v1x0x0.articles as t
        where ((lower(t.created_by) = auth.uid()::text))
        order by t.published_at desc, t.id desc
        limit "p_pageSize"
    ) as x3;

    return jsonb_build_object(
        'items', x1,
        'nextCursor', x2::text
    );
end;
$$;
```
Imports: import Foundation; import PrimeGraphCore; import Runtime; import Supabase
Runtime helpers: jsonDecoder, jsonEncoder, jsonTypeName, validationError
Python:
```
--- artifacts/sql/functions/list_my_articles_v1x0x0_xv2n4m74.sql
create or replace function public.list_my_articles_v1x0x0_xv2n4m74(
    "p_pageSize" bigint
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb := '[]'::jsonb;
    x2 jsonb;
begin
    select
        coalesce(jsonb_agg(x3.x4), '[]'::jsonb),
        (array_agg(x3.x5))[count(*)::int]
    into x1, x2
    from (
        select
            jsonb_build_object(
                'id', t.id,
                'title', t.title,
                'publishedAt', t.published_at
            ) as x4,
            jsonb_build_array(t.published_at, t.id) as x5
        from dsl_database_entity_supabase_database_v1x0x0.articles as t
        where ((lower(t.created_by) = auth.uid()::text))
        order by t.published_at desc, t.id desc
        limit "p_pageSize"
    ) as x3;

    return jsonb_build_object(
        'items', x1,
        'nextCursor', x2::text
    );
end;
$$;
```
##### operation.supabase.select (ListMyMemberships (dsl-database-connector-supabase))
DSL:
```
ListMyMemberships:
  kind: select
  target: dsl-database-entity-supabase.yaml#/Memberships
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
TypeScript:
```
--- artifacts/sql/functions/list_my_memberships_v1x0x0_xv2n4m74.sql
create or replace function public.list_my_memberships_v1x0x0_xv2n4m74(
    "p_pageSize" bigint
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb := '[]'::jsonb;
    x2 jsonb;
begin
    select
        coalesce(jsonb_agg(x3.x4), '[]'::jsonb),
        (array_agg(x3.x5))[count(*)::int]
    into x1, x2
    from (
        select
            jsonb_build_object(
                'tenantId', t.tenant_id,
                'role', t.role
            ) as x4,
            jsonb_build_array(t.tenant_id, t.id) as x5
        from dsl_database_entity_supabase_database_v1x0x0.memberships as t
        where ((t.user_id = auth.uid()))
        order by t.tenant_id asc, t.id asc
        limit "p_pageSize"
    ) as x3;

    return jsonb_build_object(
        'items', x1,
        'nextCursor', x2::text
    );
end;
$$;
--- src/connector/DslDatabaseConnectorSupabaseConnector/client/ListMyMemberships.ts
import type { SupabaseClient } from '@supabase/supabase-js';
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
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({ pageSize: z.number().int() }).strict(),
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

async function unit(client: SupabaseClient<any, string>, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await client.rpc('list_my_memberships_v1x0x0_xv2n4m74', {
    p_pageSize: x0.pageSize,
  });

  if (x1.error !== null) {
    throw x1.error;
  }

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1.data, '$'));
}

export { unit as ListMyMemberships };
--- src/connector/DslDatabaseConnectorSupabaseConnector/client/index.ts
export * from './ListMyMemberships.ts';
```
Imports: import type { SupabaseClient } from '@supabase/supabase-js';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';
Runtime helpers: validateSchema
Kotlin:
```
--- artifacts/sql/functions/list_my_memberships_v1x0x0_xv2n4m74.sql
create or replace function public.list_my_memberships_v1x0x0_xv2n4m74(
    "p_pageSize" bigint
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb := '[]'::jsonb;
    x2 jsonb;
begin
    select
        coalesce(jsonb_agg(x3.x4), '[]'::jsonb),
        (array_agg(x3.x5))[count(*)::int]
    into x1, x2
    from (
        select
            jsonb_build_object(
                'tenantId', t.tenant_id,
                'role', t.role
            ) as x4,
            jsonb_build_array(t.tenant_id, t.id) as x5
        from dsl_database_entity_supabase_database_v1x0x0.memberships as t
        where ((t.user_id = auth.uid()))
        order by t.tenant_id asc, t.id asc
        limit "p_pageSize"
    ) as x3;

    return jsonb_build_object(
        'items', x1,
        'nextCursor', x2::text
    );
end;
$$;
--- src/main/kotlin/connector/DslDatabaseConnectorSupabaseConnector/ListMyMemberships.kt
package com.github.primegraph.dsldatabaseconnectorsupabaseconnector.DslDatabaseConnectorSupabaseConnector.connector

import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.ktJson

import io.github.jan.supabase.SupabaseClient
import io.github.jan.supabase.postgrest.postgrest
import io.github.jan.supabase.postgrest.rpc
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

object ListMyMemberships {
    /**
     * 
     *
     * @param pageSize
     */
    @Serializable

    data class Input (

        @SerialName(value = "pageSize")
        val pageSize: kotlin.Long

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

    private fun outputOf(value: JsonElement): Map<String, Any?> {
        validateOutput(value)
        return rowOf(value)
    }

    suspend operator fun invoke(client: SupabaseClient, input: Input): Map<String, Any?> {
        val x1 = ktJson.encodeToJsonElement(input).jsonObject

        val x2 = client.postgrest.rpc(
            "list_my_memberships_v1x0x0_xv2n4m74",
            JsonObject(
                mapOf(
                    "p_pageSize" to (x1["pageSize"] ?: JsonNull),
                ),
            ),
        ).decodeAs<JsonElement>()

        return outputOf(x2)
    }
}
```
Imports: import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import io.github.jan.supabase.SupabaseClient; import io.github.jan.supabase.postgrest.postgrest; import io.github.jan.supabase.postgrest.rpc; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.encodeToJsonElement; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.longOrNull
Runtime helpers: DslError, DslThrow, integralJson, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorSupabaseConnector/ListMyMemberships.swift
import Foundation
import PrimeGraphCore
import Runtime
import Supabase

public enum ListMyMemberships {
    public struct Input: Codable, Hashable, Sendable {

        public var pageSize: Int64

        public init(pageSize: Int64) {
            self.pageSize = pageSize
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case pageSize
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(pageSize, forKey: .pageSize)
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

    private static func outputOf(_ value: Any?) throws -> Output {
        try Validators.check1(value, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: value as Any,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(client: SupabaseClient, input: Input) async throws -> Output {
        let x0 = try Runtime.jsonEncoder().encode(input)
        let x1 = (try JSONSerialization.jsonObject(with: x0) as? [String: Any]) ?? [:]

        let x2: [String: Any] = [
            "p_pageSize": x1["pageSize"] ?? NSNull(),
        ]

        let x3 = try await client.rpc(
            "list_my_memberships_v1x0x0_xv2n4m74",
            params: AnyCodable(x2)
        ).execute().data

        let x4 = try JSONSerialization.jsonObject(with: x3, options: [.fragmentsAllowed])

        return try outputOf(x4)
    }
}
--- artifacts/sql/functions/list_my_memberships_v1x0x0_xv2n4m74.sql
create or replace function public.list_my_memberships_v1x0x0_xv2n4m74(
    "p_pageSize" bigint
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb := '[]'::jsonb;
    x2 jsonb;
begin
    select
        coalesce(jsonb_agg(x3.x4), '[]'::jsonb),
        (array_agg(x3.x5))[count(*)::int]
    into x1, x2
    from (
        select
            jsonb_build_object(
                'tenantId', t.tenant_id,
                'role', t.role
            ) as x4,
            jsonb_build_array(t.tenant_id, t.id) as x5
        from dsl_database_entity_supabase_database_v1x0x0.memberships as t
        where ((t.user_id = auth.uid()))
        order by t.tenant_id asc, t.id asc
        limit "p_pageSize"
    ) as x3;

    return jsonb_build_object(
        'items', x1,
        'nextCursor', x2::text
    );
end;
$$;
```
Imports: import Foundation; import PrimeGraphCore; import Runtime; import Supabase
Runtime helpers: jsonDecoder, jsonEncoder, jsonTypeName, validationError
Python:
```
--- artifacts/sql/functions/list_my_memberships_v1x0x0_xv2n4m74.sql
create or replace function public.list_my_memberships_v1x0x0_xv2n4m74(
    "p_pageSize" bigint
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb := '[]'::jsonb;
    x2 jsonb;
begin
    select
        coalesce(jsonb_agg(x3.x4), '[]'::jsonb),
        (array_agg(x3.x5))[count(*)::int]
    into x1, x2
    from (
        select
            jsonb_build_object(
                'tenantId', t.tenant_id,
                'role', t.role
            ) as x4,
            jsonb_build_array(t.tenant_id, t.id) as x5
        from dsl_database_entity_supabase_database_v1x0x0.memberships as t
        where ((t.user_id = auth.uid()))
        order by t.tenant_id asc, t.id asc
        limit "p_pageSize"
    ) as x3;

    return jsonb_build_object(
        'items', x1,
        'nextCursor', x2::text
    );
end;
$$;
```
##### operation.supabase.select (SearchArticles (dsl-database-connector-supabase))
DSL:
```
SearchArticles:
  kind: select
  target: dsl-database-entity-supabase.yaml#/Articles
  input:
    kind: internal
    schema:
      type: object
      required:
        - prefix
        - topic
        - pageSize
      properties:
        prefix:
          type: string
        topic:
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
      - field: topics
        op: contains
        value: ${input.topic}
  order:
    - field: publishedAt
      dir: desc
  limit: ${input.pageSize}
  cursor: null
  select:
    - id
    - title
    - publishedAt
  include: {}
```
TypeScript:
```
--- artifacts/sql/functions/search_articles_v1x0x0_xv2n4m74.sql
create or replace function public.search_articles_v1x0x0_xv2n4m74(
    p_prefix text,
    p_topic text,
    "p_pageSize" bigint
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb := '[]'::jsonb;
    x2 jsonb;
begin
    select
        coalesce(jsonb_agg(x3.x4), '[]'::jsonb),
        (array_agg(x3.x5))[count(*)::int]
    into x1, x2
    from (
        select
            jsonb_build_object(
                'id', t.id,
                'title', t.title,
                'publishedAt', t.published_at
            ) as x4,
            jsonb_build_array(t.published_at, t.id) as x5
        from dsl_database_entity_supabase_database_v1x0x0.articles as t
        where (((t.title like (p_prefix || '%'))) or ((t.topics @> jsonb_build_array(p_topic))))
        order by t.published_at desc, t.id desc
        limit "p_pageSize"
    ) as x3;

    return jsonb_build_object(
        'items', x1,
        'nextCursor', x2::text
    );
end;
$$;
--- src/connector/DslDatabaseConnectorSupabaseConnector/client/SearchArticles.ts
import type { SupabaseClient } from '@supabase/supabase-js';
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
  topic: string;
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
    'topic': json['topic'],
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
    'topic': value['topic'],
    'pageSize': value['pageSize'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({ prefix: z.string(), topic: z.string(), pageSize: z.number().int() }).strict(),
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
    topic: "",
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

async function unit(client: SupabaseClient<any, string>, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await client.rpc('search_articles_v1x0x0_xv2n4m74', {
    p_prefix: x0.prefix,
    p_topic: x0.topic,
    p_pageSize: x0.pageSize,
  });

  if (x1.error !== null) {
    throw x1.error;
  }

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1.data, '$'));
}

export { unit as SearchArticles };
--- src/connector/DslDatabaseConnectorSupabaseConnector/client/index.ts
export * from './SearchArticles.ts';
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/SearchArticles.ts
import type { SupabaseClient } from '@supabase/supabase-js';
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
  topic: string;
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
    'topic': json['topic'],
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
    'topic': value['topic'],
    'pageSize': value['pageSize'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({ prefix: z.string(), topic: z.string(), pageSize: z.number().int() }).strict(),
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
    topic: "",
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

async function unit(client: SupabaseClient<any, string>, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await client.rpc('search_articles_v1x0x0_xv2n4m74', {
    p_prefix: x0.prefix,
    p_topic: x0.topic,
    p_pageSize: x0.pageSize,
  });

  if (x1.error !== null) {
    throw x1.error;
  }

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1.data, '$'));
}

export { unit as SearchArticles };
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/index.ts
export * from './SearchArticles.ts';
```
Imports: import type { SupabaseClient } from '@supabase/supabase-js';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';
Runtime helpers: validateSchema
Kotlin:
```
--- artifacts/sql/functions/search_articles_v1x0x0_xv2n4m74.sql
create or replace function public.search_articles_v1x0x0_xv2n4m74(
    p_prefix text,
    p_topic text,
    "p_pageSize" bigint
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb := '[]'::jsonb;
    x2 jsonb;
begin
    select
        coalesce(jsonb_agg(x3.x4), '[]'::jsonb),
        (array_agg(x3.x5))[count(*)::int]
    into x1, x2
    from (
        select
            jsonb_build_object(
                'id', t.id,
                'title', t.title,
                'publishedAt', t.published_at
            ) as x4,
            jsonb_build_array(t.published_at, t.id) as x5
        from dsl_database_entity_supabase_database_v1x0x0.articles as t
        where (((t.title like (p_prefix || '%'))) or ((t.topics @> jsonb_build_array(p_topic))))
        order by t.published_at desc, t.id desc
        limit "p_pageSize"
    ) as x3;

    return jsonb_build_object(
        'items', x1,
        'nextCursor', x2::text
    );
end;
$$;
--- src/main/kotlin/connector/DslDatabaseConnectorSupabaseConnector/SearchArticles.kt
package com.github.primegraph.dsldatabaseconnectorsupabaseconnector.DslDatabaseConnectorSupabaseConnector.connector

import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.ktJson

import io.github.jan.supabase.SupabaseClient
import io.github.jan.supabase.postgrest.postgrest
import io.github.jan.supabase.postgrest.rpc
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

object SearchArticles {
    /**
     * 
     *
     * @param prefix
     * @param topic
     * @param pageSize
     */
    @Serializable

    data class Input (

        @SerialName(value = "prefix")
        val prefix: kotlin.String,

        @SerialName(value = "topic")
        val topic: kotlin.String,

        @SerialName(value = "pageSize")
        val pageSize: kotlin.Long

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
    internal fun zeroInput(): Input = Input(prefix = "", topic = "", pageSize = 0L)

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

    private fun outputOf(value: JsonElement): Map<String, Any?> {
        validateOutput(value)
        return rowOf(value)
    }

    suspend operator fun invoke(client: SupabaseClient, input: Input): Map<String, Any?> {
        val x1 = ktJson.encodeToJsonElement(input).jsonObject

        val x2 = client.postgrest.rpc(
            "search_articles_v1x0x0_xv2n4m74",
            JsonObject(
                mapOf(
                    "p_prefix" to (x1["prefix"] ?: JsonNull),
                    "p_topic" to (x1["topic"] ?: JsonNull),
                    "p_pageSize" to (x1["pageSize"] ?: JsonNull),
                ),
            ),
        ).decodeAs<JsonElement>()

        return outputOf(x2)
    }
}
```
Imports: import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import io.github.jan.supabase.SupabaseClient; import io.github.jan.supabase.postgrest.postgrest; import io.github.jan.supabase.postgrest.rpc; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.encodeToJsonElement; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.longOrNull
Runtime helpers: DslError, DslThrow, integralJson, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorSupabaseConnector/SearchArticles.swift
import Foundation
import PrimeGraphCore
import Runtime
import Supabase

public enum SearchArticles {
    public struct Input: Codable, Hashable, Sendable {

        public var `prefix`: String
        public var topic: String
        public var pageSize: Int64

        public init(`prefix`: String, topic: String, pageSize: Int64) {
            self.`prefix` = `prefix`
            self.topic = topic
            self.pageSize = pageSize
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case `prefix` = "prefix"
            case topic
            case pageSize
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(`prefix`, forKey: .`prefix`)
            try container.encode(topic, forKey: .topic)
            try container.encode(pageSize, forKey: .pageSize)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            prefix: "",
            topic: "",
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

    private static func outputOf(_ value: Any?) throws -> Output {
        try Validators.check1(value, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: value as Any,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(client: SupabaseClient, input: Input) async throws -> Output {
        let x0 = try Runtime.jsonEncoder().encode(input)
        let x1 = (try JSONSerialization.jsonObject(with: x0) as? [String: Any]) ?? [:]

        let x2: [String: Any] = [
            "p_prefix": x1["prefix"] ?? NSNull(),
            "p_topic": x1["topic"] ?? NSNull(),
            "p_pageSize": x1["pageSize"] ?? NSNull(),
        ]

        let x3 = try await client.rpc(
            "search_articles_v1x0x0_xv2n4m74",
            params: AnyCodable(x2)
        ).execute().data

        let x4 = try JSONSerialization.jsonObject(with: x3, options: [.fragmentsAllowed])

        return try outputOf(x4)
    }
}
--- artifacts/sql/functions/search_articles_v1x0x0_xv2n4m74.sql
create or replace function public.search_articles_v1x0x0_xv2n4m74(
    p_prefix text,
    p_topic text,
    "p_pageSize" bigint
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb := '[]'::jsonb;
    x2 jsonb;
begin
    select
        coalesce(jsonb_agg(x3.x4), '[]'::jsonb),
        (array_agg(x3.x5))[count(*)::int]
    into x1, x2
    from (
        select
            jsonb_build_object(
                'id', t.id,
                'title', t.title,
                'publishedAt', t.published_at
            ) as x4,
            jsonb_build_array(t.published_at, t.id) as x5
        from dsl_database_entity_supabase_database_v1x0x0.articles as t
        where (((t.title like (p_prefix || '%'))) or ((t.topics @> jsonb_build_array(p_topic))))
        order by t.published_at desc, t.id desc
        limit "p_pageSize"
    ) as x3;

    return jsonb_build_object(
        'items', x1,
        'nextCursor', x2::text
    );
end;
$$;
```
Imports: import Foundation; import PrimeGraphCore; import Runtime; import Supabase
Runtime helpers: jsonDecoder, jsonEncoder, jsonTypeName, validationError
Python:
```
--- artifacts/sql/functions/search_articles_v1x0x0_xv2n4m74.sql
create or replace function public.search_articles_v1x0x0_xv2n4m74(
    p_prefix text,
    p_topic text,
    "p_pageSize" bigint
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb := '[]'::jsonb;
    x2 jsonb;
begin
    select
        coalesce(jsonb_agg(x3.x4), '[]'::jsonb),
        (array_agg(x3.x5))[count(*)::int]
    into x1, x2
    from (
        select
            jsonb_build_object(
                'id', t.id,
                'title', t.title,
                'publishedAt', t.published_at
            ) as x4,
            jsonb_build_array(t.published_at, t.id) as x5
        from dsl_database_entity_supabase_database_v1x0x0.articles as t
        where (((t.title like (p_prefix || '%'))) or ((t.topics @> jsonb_build_array(p_topic))))
        order by t.published_at desc, t.id desc
        limit "p_pageSize"
    ) as x3;

    return jsonb_build_object(
        'items', x1,
        'nextCursor', x2::text
    );
end;
$$;
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/__init__.py
from .units.search_articles import SearchArticles
...
    'SearchArticles',
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/units/search_articles.py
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
    TypeAdapter,
)

from primegraph_core import whole_int
from primegraph_dsldatabaseconnectorsupabaseconnector import runtime
from supabase import Client
from typing_extensions import Self
import pprint

__all__ = ['SearchArticles']


class Input(BaseModel):
    """
    Input
    """
    prefix: StrictStr
    topic: StrictStr
    page_size: Annotated[StrictInt, BeforeValidator(whole_int)] = Field(
        ...,
        validation_alias="pageSize",
        serialization_alias="pageSize",
    )
    __properties: ClassVar[List[str]] = ["prefix", "topic", "pageSize"]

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
            "prefix": obj.get("prefix"),
            "topic": obj.get("topic"),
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
        topic="",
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


async def SearchArticles(client: Client, input: Input) -> Output:
    x1 = client.rpc("search_articles_v1x0x0_xv2n4m74", {
        "p_prefix": input.prefix,
        "p_topic": input.topic,
        "p_pageSize": input.page_size,
    }).execute()

    return _validate_output(runtime.validate_schema(Dict[str, Any], x1.data))
```
Imports: from .units.search_articles import SearchArticles; from __future__ import annotations; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional; from pydantic import (; from primegraph_core import whole_int; from primegraph_dsldatabaseconnectorsupabaseconnector import runtime; from supabase import Client; from typing_extensions import Self; import pprint
Runtime helpers: validate_schema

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
##### operation.supabase.insert (CreateInvoice (dsl-database-connector-supabase))
DSL:
```
CreateInvoice:
  kind: insert
  target: dsl-database-entity-supabase.yaml#/Invoices
  input:
    kind: internal
    schema:
      type: object
      required:
        - tenantId
        - number
        - total
        - lines
      properties:
        tenantId:
          type: string
          format: uuid
        number:
          type: string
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
  values: '${{ "tenantId": input.tenantId, "number": input.number, "total": input.total }}'
  children:
    InvoiceLines: ${input.lines}
```
TypeScript:
```
--- artifacts/sql/functions/create_invoice_v1x0x0_xv2n4m74.sql
create or replace function public.create_invoice_v1x0x0_xv2n4m74(
    "p_tenantId" uuid,
    p_number text,
    p_total numeric,
    p_lines jsonb
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb;
begin
    insert into dsl_database_entity_supabase_database_v1x0x0.invoices (id, tenant_id, number, status, total, issued_at)
    values (gen_random_uuid(), "p_tenantId", p_number, 'draft', p_total, now())
    returning jsonb_build_object(
        'id', id,
        'tenantId', tenant_id,
        'number', number,
        'status', status,
        'total', total,
        'note', note,
        'issuedAt', issued_at
    ) into x1;

    insert into dsl_database_entity_supabase_database_v1x0x0.invoice_lines
    select x2.*
    from jsonb_populate_recordset(
        null::dsl_database_entity_supabase_database_v1x0x0.invoice_lines,
        (
            select jsonb_agg(jsonb_build_object(
                'id', x3 -> 'id',
                'invoice_id', x1 -> 'id',
                'sku', x3 -> 'sku',
                'quantity', x3 -> 'quantity',
                'unit_price', x3 -> 'unitPrice'
            ))
            from jsonb_array_elements(p_lines) as x3
        )
    ) as x2;

    return x1;
end;
$$;
--- src/connector/DslDatabaseConnectorSupabaseConnector/client/CreateInvoice.ts
import type { SupabaseClient } from '@supabase/supabase-js';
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
  tenantId: string;
  /**
   * @type {string}
   * @memberof Input
   */
  number: string;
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
    'tenantId': ((json['tenantId']).toLowerCase()),
    'number': json['number'],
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
    'tenantId': ((value['tenantId']).toLowerCase()),
    'number': value['number'],
    'total': value['total'],
    'lines': value['lines'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    tenantId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    number: z.string(),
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
    tenantId: "00000000-0000-0000-0000-000000000000",
    number: "",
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

async function unit(client: SupabaseClient<any, string>, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await client.rpc('create_invoice_v1x0x0_xv2n4m74', {
    p_tenantId: x0.tenantId,
    p_number: x0.number,
    p_total: x0.total,
    p_lines: x0.lines,
  });

  if (x1.error !== null) {
    throw x1.error;
  }

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1.data, '$'));
}

export { unit as CreateInvoice };
--- src/connector/DslDatabaseConnectorSupabaseConnector/client/index.ts
export * from './CreateInvoice.ts';
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/CreateInvoice.ts
import type { SupabaseClient } from '@supabase/supabase-js';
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
  tenantId: string;
  /**
   * @type {string}
   * @memberof Input
   */
  number: string;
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
    'tenantId': ((json['tenantId']).toLowerCase()),
    'number': json['number'],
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
    'tenantId': ((value['tenantId']).toLowerCase()),
    'number': value['number'],
    'total': value['total'],
    'lines': value['lines'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    tenantId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    number: z.string(),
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
    tenantId: "00000000-0000-0000-0000-000000000000",
    number: "",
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

async function unit(client: SupabaseClient<any, string>, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await client.rpc('create_invoice_v1x0x0_xv2n4m74', {
    p_tenantId: x0.tenantId,
    p_number: x0.number,
    p_total: x0.total,
    p_lines: x0.lines,
  });

  if (x1.error !== null) {
    throw x1.error;
  }

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1.data, '$'));
}

export { unit as CreateInvoice };
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/index.ts
export * from './CreateInvoice.ts';
```
Imports: import type { SupabaseClient } from '@supabase/supabase-js';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';
Runtime helpers: validateSchema
Kotlin:
```
--- artifacts/sql/functions/create_invoice_v1x0x0_xv2n4m74.sql
create or replace function public.create_invoice_v1x0x0_xv2n4m74(
    "p_tenantId" uuid,
    p_number text,
    p_total numeric,
    p_lines jsonb
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb;
begin
    insert into dsl_database_entity_supabase_database_v1x0x0.invoices (id, tenant_id, number, status, total, issued_at)
    values (gen_random_uuid(), "p_tenantId", p_number, 'draft', p_total, now())
    returning jsonb_build_object(
        'id', id,
        'tenantId', tenant_id,
        'number', number,
        'status', status,
        'total', total,
        'note', note,
        'issuedAt', issued_at
    ) into x1;

    insert into dsl_database_entity_supabase_database_v1x0x0.invoice_lines
    select x2.*
    from jsonb_populate_recordset(
        null::dsl_database_entity_supabase_database_v1x0x0.invoice_lines,
        (
            select jsonb_agg(jsonb_build_object(
                'id', x3 -> 'id',
                'invoice_id', x1 -> 'id',
                'sku', x3 -> 'sku',
                'quantity', x3 -> 'quantity',
                'unit_price', x3 -> 'unitPrice'
            ))
            from jsonb_array_elements(p_lines) as x3
        )
    ) as x2;

    return x1;
end;
$$;
--- src/main/kotlin/connector/DslDatabaseConnectorSupabaseConnector/CreateInvoice.kt
package com.github.primegraph.dsldatabaseconnectorsupabaseconnector.DslDatabaseConnectorSupabaseConnector.connector

import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.ktJson

import io.github.jan.supabase.SupabaseClient
import io.github.jan.supabase.postgrest.postgrest
import io.github.jan.supabase.postgrest.rpc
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

object CreateInvoice {
    /**
     * 
     *
     * @param tenantId
     * @param number
     * @param total
     * @param lines
     */
    @Serializable

    data class Input (

        @Contextual @SerialName(value = "tenantId")
        val tenantId: java.util.UUID,

        @SerialName(value = "number")
        val number: kotlin.String,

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
        tenantId = java.util.UUID(0L, 0L),
        number = "",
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

    private fun outputOf(value: JsonElement): Map<String, Any?> {
        validateOutput(value)
        return rowOf(value)
    }

    suspend operator fun invoke(client: SupabaseClient, input: Input): Map<String, Any?> {
        val x1 = ktJson.encodeToJsonElement(input).jsonObject

        val x2 = client.postgrest.rpc(
            "create_invoice_v1x0x0_xv2n4m74",
            JsonObject(
                mapOf(
                    "p_tenantId" to (x1["tenantId"] ?: JsonNull),
                    "p_number" to (x1["number"] ?: JsonNull),
                    "p_total" to (x1["total"] ?: JsonNull),
                    "p_lines" to (x1["lines"] ?: JsonNull),
                ),
            ),
        ).decodeAs<JsonElement>()

        return outputOf(x2)
    }
}
```
Imports: import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import io.github.jan.supabase.SupabaseClient; import io.github.jan.supabase.postgrest.postgrest; import io.github.jan.supabase.postgrest.rpc; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.encodeToJsonElement; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.longOrNull
Runtime helpers: DslError, DslThrow, integralJson, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorSupabaseConnector/CreateInvoice.swift
import Foundation
import PrimeGraphCore
import Runtime
import Supabase

public enum CreateInvoice {
    public struct Input: Codable, Hashable, Sendable {

        public var tenantId: UUID
        public var number: String
        public var total: Double
        public var lines: [[String: AnyCodable]]

        public init(tenantId: UUID, number: String, total: Double, lines: [[String: AnyCodable]]) {
            self.tenantId = tenantId
            self.number = number
            self.total = total
            self.lines = lines
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case tenantId
            case number
            case total
            case lines
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(tenantId.uuidString.lowercased(), forKey: .tenantId)
            try container.encode(number, forKey: .number)
            try container.encode(total, forKey: .total)
            try container.encode(lines, forKey: .lines)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            tenantId: UUID(uuid: (0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0)),
            number: "",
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

    private static func outputOf(_ value: Any?) throws -> Output {
        try Validators.check1(value, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: value as Any,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(client: SupabaseClient, input: Input) async throws -> Output {
        let x0 = try Runtime.jsonEncoder().encode(input)
        let x1 = (try JSONSerialization.jsonObject(with: x0) as? [String: Any]) ?? [:]

        let x2: [String: Any] = [
            "p_tenantId": x1["tenantId"] ?? NSNull(),
            "p_number": x1["number"] ?? NSNull(),
            "p_total": x1["total"] ?? NSNull(),
            "p_lines": x1["lines"] ?? NSNull(),
        ]

        let x3 = try await client.rpc(
            "create_invoice_v1x0x0_xv2n4m74",
            params: AnyCodable(x2)
        ).execute().data

        let x4 = try JSONSerialization.jsonObject(with: x3, options: [.fragmentsAllowed])

        return try outputOf(x4)
    }
}
--- artifacts/sql/functions/create_invoice_v1x0x0_xv2n4m74.sql
create or replace function public.create_invoice_v1x0x0_xv2n4m74(
    "p_tenantId" uuid,
    p_number text,
    p_total numeric,
    p_lines jsonb
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb;
begin
    insert into dsl_database_entity_supabase_database_v1x0x0.invoices (id, tenant_id, number, status, total, issued_at)
    values (gen_random_uuid(), "p_tenantId", p_number, 'draft', p_total, now())
    returning jsonb_build_object(
        'id', id,
        'tenantId', tenant_id,
        'number', number,
        'status', status,
        'total', total,
        'note', note,
        'issuedAt', issued_at
    ) into x1;

    insert into dsl_database_entity_supabase_database_v1x0x0.invoice_lines
    select x2.*
    from jsonb_populate_recordset(
        null::dsl_database_entity_supabase_database_v1x0x0.invoice_lines,
        (
            select jsonb_agg(jsonb_build_object(
                'id', x3 -> 'id',
                'invoice_id', x1 -> 'id',
                'sku', x3 -> 'sku',
                'quantity', x3 -> 'quantity',
                'unit_price', x3 -> 'unitPrice'
            ))
            from jsonb_array_elements(p_lines) as x3
        )
    ) as x2;

    return x1;
end;
$$;
```
Imports: import Foundation; import PrimeGraphCore; import Runtime; import Supabase
Runtime helpers: jsonDecoder, jsonEncoder, jsonTypeName, validationError
Python:
```
--- artifacts/sql/functions/create_invoice_v1x0x0_xv2n4m74.sql
create or replace function public.create_invoice_v1x0x0_xv2n4m74(
    "p_tenantId" uuid,
    p_number text,
    p_total numeric,
    p_lines jsonb
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb;
begin
    insert into dsl_database_entity_supabase_database_v1x0x0.invoices (id, tenant_id, number, status, total, issued_at)
    values (gen_random_uuid(), "p_tenantId", p_number, 'draft', p_total, now())
    returning jsonb_build_object(
        'id', id,
        'tenantId', tenant_id,
        'number', number,
        'status', status,
        'total', total,
        'note', note,
        'issuedAt', issued_at
    ) into x1;

    insert into dsl_database_entity_supabase_database_v1x0x0.invoice_lines
    select x2.*
    from jsonb_populate_recordset(
        null::dsl_database_entity_supabase_database_v1x0x0.invoice_lines,
        (
            select jsonb_agg(jsonb_build_object(
                'id', x3 -> 'id',
                'invoice_id', x1 -> 'id',
                'sku', x3 -> 'sku',
                'quantity', x3 -> 'quantity',
                'unit_price', x3 -> 'unitPrice'
            ))
            from jsonb_array_elements(p_lines) as x3
        )
    ) as x2;

    return x1;
end;
$$;
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/__init__.py
from .units.create_invoice import CreateInvoice
...
    'CreateInvoice',
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/units/create_invoice.py
from __future__ import annotations

import json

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

from primegraph_dsldatabaseconnectorsupabaseconnector import runtime
from supabase import Client
from typing_extensions import Self
import pprint

__all__ = ['CreateInvoice']


class Input(BaseModel):
    """
    Input
    """
    tenant_id: Annotated[StrictStr, StringConstraints(to_lower=True)] = Field(
        ...,
        validation_alias="tenantId",
        serialization_alias="tenantId",
    )
    number: StrictStr
    total: StrictFloat
    lines: List[Dict[str, Any]]
    __properties: ClassVar[List[str]] = ["tenantId", "number", "total", "lines"]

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
            "tenantId": obj.get("tenantId"),
            "number": obj.get("number"),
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
        tenant_id="00000000-0000-0000-0000-000000000000",
        number="",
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


async def CreateInvoice(client: Client, input: Input) -> Output:
    x1 = client.rpc("create_invoice_v1x0x0_xv2n4m74", {
        "p_tenantId": input.tenant_id,
        "p_number": input.number,
        "p_total": input.total,
        "p_lines": input.lines,
    }).execute()

    return _validate_output(runtime.validate_schema(Dict[str, Any], x1.data))
```
Imports: from .units.create_invoice import CreateInvoice; from __future__ import annotations; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional; from pydantic import (; from primegraph_dsldatabaseconnectorsupabaseconnector import runtime; from supabase import Client; from typing_extensions import Self; import pprint
Runtime helpers: validate_schema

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
##### operation.supabase.upsert (UpsertCounter (dsl-database-connector-supabase))
DSL:
```
UpsertCounter:
  kind: upsert
  target: dsl-database-entity-supabase.yaml#/TenantCounters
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
  values: '${{ "tenantId": input.tenantId, "year": input.year }}'
```
TypeScript:
```
--- artifacts/sql/functions/upsert_counter_v1x0x0_xv2n4m74.sql
create or replace function public.upsert_counter_v1x0x0_xv2n4m74(
    "p_tenantId" uuid,
    p_year bigint
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb;
begin
    insert into dsl_database_entity_supabase_database_v1x0x0.tenant_counters (tenant_id, year, issued)
    values ("p_tenantId", p_year, 0)
    on conflict (tenant_id, year) do update set issued = excluded.issued
    returning jsonb_build_object(
        'tenantId', tenant_id,
        'year', year,
        'issued', issued
    ) into x1;

    return x1;
end;
$$;
--- src/connector/DslDatabaseConnectorSupabaseConnector/client/UpsertCounter.ts
import type { SupabaseClient } from '@supabase/supabase-js';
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
  tenantId: string;
  /**
   * @type {number}
   * @memberof Input
   */
  year: number;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'tenantId': ((json['tenantId']).toLowerCase()),
    'year': json['year'],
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
    'tenantId': ((value['tenantId']).toLowerCase()),
    'year': value['year'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    tenantId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    year: z.number().int(),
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
    tenantId: "00000000-0000-0000-0000-000000000000",
    year: 0,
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

async function unit(client: SupabaseClient<any, string>, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await client.rpc('upsert_counter_v1x0x0_xv2n4m74', {
    p_tenantId: x0.tenantId,
    p_year: x0.year,
  });

  if (x1.error !== null) {
    throw x1.error;
  }

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1.data, '$'));
}

export { unit as UpsertCounter };
--- src/connector/DslDatabaseConnectorSupabaseConnector/client/index.ts
export * from './UpsertCounter.ts';
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/UpsertCounter.ts
import type { SupabaseClient } from '@supabase/supabase-js';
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
  tenantId: string;
  /**
   * @type {number}
   * @memberof Input
   */
  year: number;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'tenantId': ((json['tenantId']).toLowerCase()),
    'year': json['year'],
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
    'tenantId': ((value['tenantId']).toLowerCase()),
    'year': value['year'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    tenantId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    year: z.number().int(),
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
    tenantId: "00000000-0000-0000-0000-000000000000",
    year: 0,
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

async function unit(client: SupabaseClient<any, string>, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await client.rpc('upsert_counter_v1x0x0_xv2n4m74', {
    p_tenantId: x0.tenantId,
    p_year: x0.year,
  });

  if (x1.error !== null) {
    throw x1.error;
  }

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1.data, '$'));
}

export { unit as UpsertCounter };
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/index.ts
export * from './UpsertCounter.ts';
```
Imports: import type { SupabaseClient } from '@supabase/supabase-js';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';
Runtime helpers: validateSchema
Kotlin:
```
--- artifacts/sql/functions/upsert_counter_v1x0x0_xv2n4m74.sql
create or replace function public.upsert_counter_v1x0x0_xv2n4m74(
    "p_tenantId" uuid,
    p_year bigint
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb;
begin
    insert into dsl_database_entity_supabase_database_v1x0x0.tenant_counters (tenant_id, year, issued)
    values ("p_tenantId", p_year, 0)
    on conflict (tenant_id, year) do update set issued = excluded.issued
    returning jsonb_build_object(
        'tenantId', tenant_id,
        'year', year,
        'issued', issued
    ) into x1;

    return x1;
end;
$$;
--- src/main/kotlin/connector/DslDatabaseConnectorSupabaseConnector/UpsertCounter.kt
package com.github.primegraph.dsldatabaseconnectorsupabaseconnector.DslDatabaseConnectorSupabaseConnector.connector

import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.ktJson

import io.github.jan.supabase.SupabaseClient
import io.github.jan.supabase.postgrest.postgrest
import io.github.jan.supabase.postgrest.rpc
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

object UpsertCounter {
    /**
     * 
     *
     * @param tenantId
     * @param year
     */
    @Serializable

    data class Input (

        @Contextual @SerialName(value = "tenantId")
        val tenantId: java.util.UUID,

        @SerialName(value = "year")
        val year: kotlin.Long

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
    internal fun zeroInput(): Input = Input(tenantId = java.util.UUID(0L, 0L), year = 0L)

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

    private fun outputOf(value: JsonElement): Map<String, Any?> {
        validateOutput(value)
        return rowOf(value)
    }

    suspend operator fun invoke(client: SupabaseClient, input: Input): Map<String, Any?> {
        val x1 = ktJson.encodeToJsonElement(input).jsonObject

        val x2 = client.postgrest.rpc(
            "upsert_counter_v1x0x0_xv2n4m74",
            JsonObject(
                mapOf(
                    "p_tenantId" to (x1["tenantId"] ?: JsonNull),
                    "p_year" to (x1["year"] ?: JsonNull),
                ),
            ),
        ).decodeAs<JsonElement>()

        return outputOf(x2)
    }
}
```
Imports: import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import io.github.jan.supabase.SupabaseClient; import io.github.jan.supabase.postgrest.postgrest; import io.github.jan.supabase.postgrest.rpc; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.encodeToJsonElement; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.longOrNull
Runtime helpers: DslError, DslThrow, integralJson, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorSupabaseConnector/UpsertCounter.swift
import Foundation
import PrimeGraphCore
import Runtime
import Supabase

public enum UpsertCounter {
    public struct Input: Codable, Hashable, Sendable {

        public var tenantId: UUID
        public var year: Int64

        public init(tenantId: UUID, year: Int64) {
            self.tenantId = tenantId
            self.year = year
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case tenantId
            case year
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(tenantId.uuidString.lowercased(), forKey: .tenantId)
            try container.encode(year, forKey: .year)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            tenantId: UUID(uuid: (0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0)),
            year: 0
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

    private static func outputOf(_ value: Any?) throws -> Output {
        try Validators.check1(value, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: value as Any,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(client: SupabaseClient, input: Input) async throws -> Output {
        let x0 = try Runtime.jsonEncoder().encode(input)
        let x1 = (try JSONSerialization.jsonObject(with: x0) as? [String: Any]) ?? [:]

        let x2: [String: Any] = [
            "p_tenantId": x1["tenantId"] ?? NSNull(),
            "p_year": x1["year"] ?? NSNull(),
        ]

        let x3 = try await client.rpc(
            "upsert_counter_v1x0x0_xv2n4m74",
            params: AnyCodable(x2)
        ).execute().data

        let x4 = try JSONSerialization.jsonObject(with: x3, options: [.fragmentsAllowed])

        return try outputOf(x4)
    }
}
--- artifacts/sql/functions/upsert_counter_v1x0x0_xv2n4m74.sql
create or replace function public.upsert_counter_v1x0x0_xv2n4m74(
    "p_tenantId" uuid,
    p_year bigint
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb;
begin
    insert into dsl_database_entity_supabase_database_v1x0x0.tenant_counters (tenant_id, year, issued)
    values ("p_tenantId", p_year, 0)
    on conflict (tenant_id, year) do update set issued = excluded.issued
    returning jsonb_build_object(
        'tenantId', tenant_id,
        'year', year,
        'issued', issued
    ) into x1;

    return x1;
end;
$$;
```
Imports: import Foundation; import PrimeGraphCore; import Runtime; import Supabase
Runtime helpers: jsonDecoder, jsonEncoder, jsonTypeName, validationError
Python:
```
--- artifacts/sql/functions/upsert_counter_v1x0x0_xv2n4m74.sql
create or replace function public.upsert_counter_v1x0x0_xv2n4m74(
    "p_tenantId" uuid,
    p_year bigint
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb;
begin
    insert into dsl_database_entity_supabase_database_v1x0x0.tenant_counters (tenant_id, year, issued)
    values ("p_tenantId", p_year, 0)
    on conflict (tenant_id, year) do update set issued = excluded.issued
    returning jsonb_build_object(
        'tenantId', tenant_id,
        'year', year,
        'issued', issued
    ) into x1;

    return x1;
end;
$$;
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/__init__.py
from .units.upsert_counter import UpsertCounter
...
    'UpsertCounter',
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/units/upsert_counter.py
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
    TypeAdapter,
)

from primegraph_core import whole_int
from primegraph_dsldatabaseconnectorsupabaseconnector import runtime
from supabase import Client
from typing_extensions import Self
import pprint

__all__ = ['UpsertCounter']


class Input(BaseModel):
    """
    Input
    """
    tenant_id: Annotated[StrictStr, StringConstraints(to_lower=True)] = Field(
        ...,
        validation_alias="tenantId",
        serialization_alias="tenantId",
    )
    year: Annotated[StrictInt, BeforeValidator(whole_int)]
    __properties: ClassVar[List[str]] = ["tenantId", "year"]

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
            "tenantId": obj.get("tenantId"),
            "year": obj.get("year")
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
        tenant_id="00000000-0000-0000-0000-000000000000",
        year=0,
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


async def UpsertCounter(client: Client, input: Input) -> Output:
    x1 = client.rpc("upsert_counter_v1x0x0_xv2n4m74", {
        "p_tenantId": input.tenant_id,
        "p_year": input.year,
    }).execute()

    return _validate_output(runtime.validate_schema(Dict[str, Any], x1.data))
```
Imports: from .units.upsert_counter import UpsertCounter; from __future__ import annotations; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional; from pydantic import (; from primegraph_core import whole_int; from primegraph_dsldatabaseconnectorsupabaseconnector import runtime; from supabase import Client; from typing_extensions import Self; import pprint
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
##### operation.supabase.update (BumpCounter (dsl-database-connector-supabase))
DSL:
```
BumpCounter:
  kind: update
  target: dsl-database-entity-supabase.yaml#/TenantCounters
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
TypeScript:
```
--- artifacts/sql/functions/bump_counter_v1x0x0_xv2n4m74.sql
create or replace function public.bump_counter_v1x0x0_xv2n4m74(
    "p_tenantId" uuid,
    p_year bigint
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb;
begin
    update dsl_database_entity_supabase_database_v1x0x0.tenant_counters as t
    set issued = (coalesce(t.issued, 0) + 1)
    where t.tenant_id = "p_tenantId" and t.year = p_year and true
    returning jsonb_build_object(
        'tenantId', t.tenant_id,
        'year', t.year,
        'issued', t.issued
    ) into x1;

    if x1 is null then
        raise exception 'no row matched';
    end if;

    return x1;
end;
$$;
--- src/connector/DslDatabaseConnectorSupabaseConnector/client/BumpCounter.ts
import type { SupabaseClient } from '@supabase/supabase-js';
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
  tenantId: string;
  /**
   * @type {number}
   * @memberof Input
   */
  year: number;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'tenantId': ((json['tenantId']).toLowerCase()),
    'year': json['year'],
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
    'tenantId': ((value['tenantId']).toLowerCase()),
    'year': value['year'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    tenantId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    year: z.number().int(),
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
    tenantId: "00000000-0000-0000-0000-000000000000",
    year: 0,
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

async function unit(client: SupabaseClient<any, string>, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await client.rpc('bump_counter_v1x0x0_xv2n4m74', {
    p_tenantId: x0.tenantId,
    p_year: x0.year,
  });

  if (x1.error !== null) {
    throw x1.error;
  }

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1.data, '$'));
}

export { unit as BumpCounter };
--- src/connector/DslDatabaseConnectorSupabaseConnector/client/index.ts
export * from './BumpCounter.ts';
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/BumpCounter.ts
import type { SupabaseClient } from '@supabase/supabase-js';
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
  tenantId: string;
  /**
   * @type {number}
   * @memberof Input
   */
  year: number;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'tenantId': ((json['tenantId']).toLowerCase()),
    'year': json['year'],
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
    'tenantId': ((value['tenantId']).toLowerCase()),
    'year': value['year'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    tenantId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    year: z.number().int(),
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
    tenantId: "00000000-0000-0000-0000-000000000000",
    year: 0,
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

async function unit(client: SupabaseClient<any, string>, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await client.rpc('bump_counter_v1x0x0_xv2n4m74', {
    p_tenantId: x0.tenantId,
    p_year: x0.year,
  });

  if (x1.error !== null) {
    throw x1.error;
  }

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1.data, '$'));
}

export { unit as BumpCounter };
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/index.ts
export * from './BumpCounter.ts';
```
Imports: import type { SupabaseClient } from '@supabase/supabase-js';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';
Runtime helpers: validateSchema
Kotlin:
```
--- artifacts/sql/functions/bump_counter_v1x0x0_xv2n4m74.sql
create or replace function public.bump_counter_v1x0x0_xv2n4m74(
    "p_tenantId" uuid,
    p_year bigint
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb;
begin
    update dsl_database_entity_supabase_database_v1x0x0.tenant_counters as t
    set issued = (coalesce(t.issued, 0) + 1)
    where t.tenant_id = "p_tenantId" and t.year = p_year and true
    returning jsonb_build_object(
        'tenantId', t.tenant_id,
        'year', t.year,
        'issued', t.issued
    ) into x1;

    if x1 is null then
        raise exception 'no row matched';
    end if;

    return x1;
end;
$$;
--- src/main/kotlin/connector/DslDatabaseConnectorSupabaseConnector/BumpCounter.kt
package com.github.primegraph.dsldatabaseconnectorsupabaseconnector.DslDatabaseConnectorSupabaseConnector.connector

import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.ktJson

import io.github.jan.supabase.SupabaseClient
import io.github.jan.supabase.postgrest.postgrest
import io.github.jan.supabase.postgrest.rpc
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

object BumpCounter {
    /**
     * 
     *
     * @param tenantId
     * @param year
     */
    @Serializable

    data class Input (

        @Contextual @SerialName(value = "tenantId")
        val tenantId: java.util.UUID,

        @SerialName(value = "year")
        val year: kotlin.Long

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
    internal fun zeroInput(): Input = Input(tenantId = java.util.UUID(0L, 0L), year = 0L)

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

    private fun outputOf(value: JsonElement): Map<String, Any?> {
        validateOutput(value)
        return rowOf(value)
    }

    suspend operator fun invoke(client: SupabaseClient, input: Input): Map<String, Any?> {
        val x1 = ktJson.encodeToJsonElement(input).jsonObject

        val x2 = client.postgrest.rpc(
            "bump_counter_v1x0x0_xv2n4m74",
            JsonObject(
                mapOf(
                    "p_tenantId" to (x1["tenantId"] ?: JsonNull),
                    "p_year" to (x1["year"] ?: JsonNull),
                ),
            ),
        ).decodeAs<JsonElement>()

        return outputOf(x2)
    }
}
```
Imports: import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import io.github.jan.supabase.SupabaseClient; import io.github.jan.supabase.postgrest.postgrest; import io.github.jan.supabase.postgrest.rpc; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.encodeToJsonElement; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.longOrNull
Runtime helpers: DslError, DslThrow, integralJson, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorSupabaseConnector/BumpCounter.swift
import Foundation
import PrimeGraphCore
import Runtime
import Supabase

public enum BumpCounter {
    public struct Input: Codable, Hashable, Sendable {

        public var tenantId: UUID
        public var year: Int64

        public init(tenantId: UUID, year: Int64) {
            self.tenantId = tenantId
            self.year = year
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case tenantId
            case year
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(tenantId.uuidString.lowercased(), forKey: .tenantId)
            try container.encode(year, forKey: .year)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            tenantId: UUID(uuid: (0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0)),
            year: 0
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

    private static func outputOf(_ value: Any?) throws -> Output {
        try Validators.check1(value, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: value as Any,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(client: SupabaseClient, input: Input) async throws -> Output {
        let x0 = try Runtime.jsonEncoder().encode(input)
        let x1 = (try JSONSerialization.jsonObject(with: x0) as? [String: Any]) ?? [:]

        let x2: [String: Any] = [
            "p_tenantId": x1["tenantId"] ?? NSNull(),
            "p_year": x1["year"] ?? NSNull(),
        ]

        let x3 = try await client.rpc(
            "bump_counter_v1x0x0_xv2n4m74",
            params: AnyCodable(x2)
        ).execute().data

        let x4 = try JSONSerialization.jsonObject(with: x3, options: [.fragmentsAllowed])

        return try outputOf(x4)
    }
}
--- artifacts/sql/functions/bump_counter_v1x0x0_xv2n4m74.sql
create or replace function public.bump_counter_v1x0x0_xv2n4m74(
    "p_tenantId" uuid,
    p_year bigint
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb;
begin
    update dsl_database_entity_supabase_database_v1x0x0.tenant_counters as t
    set issued = (coalesce(t.issued, 0) + 1)
    where t.tenant_id = "p_tenantId" and t.year = p_year and true
    returning jsonb_build_object(
        'tenantId', t.tenant_id,
        'year', t.year,
        'issued', t.issued
    ) into x1;

    if x1 is null then
        raise exception 'no row matched';
    end if;

    return x1;
end;
$$;
```
Imports: import Foundation; import PrimeGraphCore; import Runtime; import Supabase
Runtime helpers: jsonDecoder, jsonEncoder, jsonTypeName, validationError
Python:
```
--- artifacts/sql/functions/bump_counter_v1x0x0_xv2n4m74.sql
create or replace function public.bump_counter_v1x0x0_xv2n4m74(
    "p_tenantId" uuid,
    p_year bigint
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb;
begin
    update dsl_database_entity_supabase_database_v1x0x0.tenant_counters as t
    set issued = (coalesce(t.issued, 0) + 1)
    where t.tenant_id = "p_tenantId" and t.year = p_year and true
    returning jsonb_build_object(
        'tenantId', t.tenant_id,
        'year', t.year,
        'issued', t.issued
    ) into x1;

    if x1 is null then
        raise exception 'no row matched';
    end if;

    return x1;
end;
$$;
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/__init__.py
from .units.bump_counter import BumpCounter
...
    'BumpCounter',
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/units/bump_counter.py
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
    TypeAdapter,
)

from primegraph_core import whole_int
from primegraph_dsldatabaseconnectorsupabaseconnector import runtime
from supabase import Client
from typing_extensions import Self
import pprint

__all__ = ['BumpCounter']


class Input(BaseModel):
    """
    Input
    """
    tenant_id: Annotated[StrictStr, StringConstraints(to_lower=True)] = Field(
        ...,
        validation_alias="tenantId",
        serialization_alias="tenantId",
    )
    year: Annotated[StrictInt, BeforeValidator(whole_int)]
    __properties: ClassVar[List[str]] = ["tenantId", "year"]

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
            "tenantId": obj.get("tenantId"),
            "year": obj.get("year")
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
        tenant_id="00000000-0000-0000-0000-000000000000",
        year=0,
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


async def BumpCounter(client: Client, input: Input) -> Output:
    x1 = client.rpc("bump_counter_v1x0x0_xv2n4m74", {
        "p_tenantId": input.tenant_id,
        "p_year": input.year,
    }).execute()

    return _validate_output(runtime.validate_schema(Dict[str, Any], x1.data))
```
Imports: from .units.bump_counter import BumpCounter; from __future__ import annotations; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional; from pydantic import (; from primegraph_core import whole_int; from primegraph_dsldatabaseconnectorsupabaseconnector import runtime; from supabase import Client; from typing_extensions import Self; import pprint
Runtime helpers: validate_schema
##### operation.supabase.update (VoidStaleInvoices (dsl-database-connector-supabase))
DSL:
```
VoidStaleInvoices:
  kind: update
  target: dsl-database-entity-supabase.yaml#/Invoices
  input:
    kind: internal
    schema:
      type: object
      required:
        - tenantId
        - before
      properties:
        tenantId:
          type: string
          format: uuid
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
      - field: tenantId
        op: eq
        value: ${input.tenantId}
      - field: status
        op: eq
        value: '"issued"'
      - field: issuedAt
        op: lt
        value: ${input.before}
  limit: '500'
  patch:
    - op: set
      field: status
      value: '"void"'
    - op: unset
      field: note
```
TypeScript:
```
--- artifacts/sql/functions/void_stale_invoices_v1x0x0_xv2n4m74.sql
create or replace function public.void_stale_invoices_v1x0x0_xv2n4m74(
    "p_tenantId" uuid,
    p_before timestamptz
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x3 jsonb;
begin
    with x1 as (
        select t.id
        from dsl_database_entity_supabase_database_v1x0x0.invoices as t
        where ((t.tenant_id = "p_tenantId") and (t.status = 'issued') and (t.issued_at < p_before))
        limit 500
    ), x2 as (
        update dsl_database_entity_supabase_database_v1x0x0.invoices as t
        set status = 'void', note = null
        from x1
        where t.id = x1.id
        returning 1
    )
    select jsonb_build_object(
        'count', count(*)
    ) into x3
    from x2;

    return x3;
end;
$$;
--- src/connector/DslDatabaseConnectorSupabaseConnector/client/VoidStaleInvoices.ts
import type { SupabaseClient } from '@supabase/supabase-js';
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
  tenantId: string;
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
    'tenantId': ((json['tenantId']).toLowerCase()),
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
    'tenantId': ((value['tenantId']).toLowerCase()),
    'before': ((value['before']).toISOString()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    tenantId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    before: z.string().datetime({ offset: true }),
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
    tenantId: "00000000-0000-0000-0000-000000000000",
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

async function unit(client: SupabaseClient<any, string>, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await client.rpc('void_stale_invoices_v1x0x0_xv2n4m74', {
    p_tenantId: x0.tenantId,
    p_before: x0.before,
  });

  if (x1.error !== null) {
    throw x1.error;
  }

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1.data, '$'));
}

export { unit as VoidStaleInvoices };
--- src/connector/DslDatabaseConnectorSupabaseConnector/client/index.ts
export * from './VoidStaleInvoices.ts';
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/VoidStaleInvoices.ts
import type { SupabaseClient } from '@supabase/supabase-js';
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
  tenantId: string;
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
    'tenantId': ((json['tenantId']).toLowerCase()),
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
    'tenantId': ((value['tenantId']).toLowerCase()),
    'before': ((value['before']).toISOString()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    tenantId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    before: z.string().datetime({ offset: true }),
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
    tenantId: "00000000-0000-0000-0000-000000000000",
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

async function unit(client: SupabaseClient<any, string>, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await client.rpc('void_stale_invoices_v1x0x0_xv2n4m74', {
    p_tenantId: x0.tenantId,
    p_before: x0.before,
  });

  if (x1.error !== null) {
    throw x1.error;
  }

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1.data, '$'));
}

export { unit as VoidStaleInvoices };
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/index.ts
export * from './VoidStaleInvoices.ts';
```
Imports: import type { SupabaseClient } from '@supabase/supabase-js';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';
Runtime helpers: validateSchema
Kotlin:
```
--- artifacts/sql/functions/void_stale_invoices_v1x0x0_xv2n4m74.sql
create or replace function public.void_stale_invoices_v1x0x0_xv2n4m74(
    "p_tenantId" uuid,
    p_before timestamptz
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x3 jsonb;
begin
    with x1 as (
        select t.id
        from dsl_database_entity_supabase_database_v1x0x0.invoices as t
        where ((t.tenant_id = "p_tenantId") and (t.status = 'issued') and (t.issued_at < p_before))
        limit 500
    ), x2 as (
        update dsl_database_entity_supabase_database_v1x0x0.invoices as t
        set status = 'void', note = null
        from x1
        where t.id = x1.id
        returning 1
    )
    select jsonb_build_object(
        'count', count(*)
    ) into x3
    from x2;

    return x3;
end;
$$;
--- src/main/kotlin/connector/DslDatabaseConnectorSupabaseConnector/VoidStaleInvoices.kt
package com.github.primegraph.dsldatabaseconnectorsupabaseconnector.DslDatabaseConnectorSupabaseConnector.connector

import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.ktJson

import io.github.jan.supabase.SupabaseClient
import io.github.jan.supabase.postgrest.postgrest
import io.github.jan.supabase.postgrest.rpc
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
import kotlinx.serialization.json.encodeToJsonElement
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.longOrNull

object VoidStaleInvoices {
    /**
     * 
     *
     * @param tenantId
     * @param before
     */
    @Serializable

    data class Input (

        @Contextual @SerialName(value = "tenantId")
        val tenantId: java.util.UUID,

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
        tenantId = java.util.UUID(0L, 0L),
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

    private fun outputOf(value: JsonElement): Output {
        validateOutput(value)
        return ktJson.decodeFromJsonElement(integralJson(value))
    }

    suspend operator fun invoke(client: SupabaseClient, input: Input): Output {
        val x1 = ktJson.encodeToJsonElement(input).jsonObject

        val x2 = client.postgrest.rpc(
            "void_stale_invoices_v1x0x0_xv2n4m74",
            JsonObject(
                mapOf(
                    "p_tenantId" to (x1["tenantId"] ?: JsonNull),
                    "p_before" to (x1["before"] ?: JsonNull),
                ),
            ),
        ).decodeAs<JsonElement>()

        return outputOf(x2)
    }
}
```
Imports: import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import io.github.jan.supabase.SupabaseClient; import io.github.jan.supabase.postgrest.postgrest; import io.github.jan.supabase.postgrest.rpc; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.encodeToJsonElement; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.longOrNull
Runtime helpers: DslError, DslThrow, integralJson, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorSupabaseConnector/VoidStaleInvoices.swift
import Foundation
import PrimeGraphCore
import Runtime
import Supabase

public enum VoidStaleInvoices {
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

        public var tenantId: UUID
        public var before: Date

        public init(tenantId: UUID, before: Date) {
            self.tenantId = tenantId
            self.before = before
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case tenantId
            case before
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(tenantId.uuidString.lowercased(), forKey: .tenantId)
            try container.encode(InstantWire(before), forKey: .before)
        }

        // Decodable protocol methods

        public init(from decoder: Decoder) throws {
            let container = try decoder.container(keyedBy: CodingKeys.self)
            tenantId = try container.decode(UUID.self, forKey: .tenantId)
            before = try container.decode(InstantWire.self, forKey: .before).value
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            tenantId: UUID(uuid: (0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0)),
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

    private static func outputOf(_ value: Any?) throws -> Output {
        try Validators.check1(value, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: value as Any,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(client: SupabaseClient, input: Input) async throws -> Output {
        let x0 = try Runtime.jsonEncoder().encode(input)
        let x1 = (try JSONSerialization.jsonObject(with: x0) as? [String: Any]) ?? [:]

        let x2: [String: Any] = [
            "p_tenantId": x1["tenantId"] ?? NSNull(),
            "p_before": x1["before"] ?? NSNull(),
        ]

        let x3 = try await client.rpc(
            "void_stale_invoices_v1x0x0_xv2n4m74",
            params: AnyCodable(x2)
        ).execute().data

        let x4 = try JSONSerialization.jsonObject(with: x3, options: [.fragmentsAllowed])

        return try outputOf(x4)
    }
}
--- artifacts/sql/functions/void_stale_invoices_v1x0x0_xv2n4m74.sql
create or replace function public.void_stale_invoices_v1x0x0_xv2n4m74(
    "p_tenantId" uuid,
    p_before timestamptz
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x3 jsonb;
begin
    with x1 as (
        select t.id
        from dsl_database_entity_supabase_database_v1x0x0.invoices as t
        where ((t.tenant_id = "p_tenantId") and (t.status = 'issued') and (t.issued_at < p_before))
        limit 500
    ), x2 as (
        update dsl_database_entity_supabase_database_v1x0x0.invoices as t
        set status = 'void', note = null
        from x1
        where t.id = x1.id
        returning 1
    )
    select jsonb_build_object(
        'count', count(*)
    ) into x3
    from x2;

    return x3;
end;
$$;
```
Imports: import Foundation; import PrimeGraphCore; import Runtime; import Supabase
Runtime helpers: isJsonInteger, jsonDecoder, jsonEncoder, jsonTypeName, parseInstant, refuseNonFinite, validationError
Python:
```
--- artifacts/sql/functions/void_stale_invoices_v1x0x0_xv2n4m74.sql
create or replace function public.void_stale_invoices_v1x0x0_xv2n4m74(
    "p_tenantId" uuid,
    p_before timestamptz
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x3 jsonb;
begin
    with x1 as (
        select t.id
        from dsl_database_entity_supabase_database_v1x0x0.invoices as t
        where ((t.tenant_id = "p_tenantId") and (t.status = 'issued') and (t.issued_at < p_before))
        limit 500
    ), x2 as (
        update dsl_database_entity_supabase_database_v1x0x0.invoices as t
        set status = 'void', note = null
        from x1
        where t.id = x1.id
        returning 1
    )
    select jsonb_build_object(
        'count', count(*)
    ) into x3
    from x2;

    return x3;
end;
$$;
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/__init__.py
from .units.void_stale_invoices import VoidStaleInvoices
...
    'VoidStaleInvoices',
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/units/void_stale_invoices.py
from __future__ import annotations

from datetime import datetime, timezone
import json

from typing import Annotated, Any, ClassVar, Dict, List, Optional

from pydantic import (
    BaseModel,
    BeforeValidator,
    ConfigDict,
    Field,
    PlainSerializer,
    StrictInt,
    StrictStr,
    StringConstraints,
)

from primegraph_core import instant_text, instant_value, whole_int
from primegraph_dsldatabaseconnectorsupabaseconnector import runtime
from supabase import Client
from typing_extensions import Self
import pprint

__all__ = ['VoidStaleInvoices']


class Validators:
    class Check1(BaseModel):
        model_config = ConfigDict(extra='forbid')
        count: Annotated[StrictInt, BeforeValidator(whole_int)]


class Input(BaseModel):
    """
    Input
    """
    tenant_id: Annotated[StrictStr, StringConstraints(to_lower=True)] = Field(
        ...,
        validation_alias="tenantId",
        serialization_alias="tenantId",
    )
    before: Annotated[
        datetime,
        BeforeValidator(instant_value),
        PlainSerializer(instant_text, return_type=str, when_used="json"),
    ]
    __properties: ClassVar[List[str]] = ["tenantId", "before"]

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
            "tenantId": obj.get("tenantId"),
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
        tenant_id="00000000-0000-0000-0000-000000000000",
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


async def VoidStaleInvoices(client: Client, input: Input) -> Output:
    x1 = client.rpc("void_stale_invoices_v1x0x0_xv2n4m74", {
        "p_tenantId": input.tenant_id,
        "p_before": instant_text(input.before),
    }).execute()

    return Output.validate_value(runtime.validate_schema(Validators.Check1, x1.data))
```
Imports: from .units.void_stale_invoices import VoidStaleInvoices; from __future__ import annotations; from datetime import datetime, timezone; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional; from pydantic import (; from primegraph_core import instant_text, instant_value, whole_int; from primegraph_dsldatabaseconnectorsupabaseconnector import runtime; from supabase import Client; from typing_extensions import Self; import pprint
Runtime helpers: validate_schema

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
##### operation.supabase.delete (DeleteArticle (dsl-database-connector-supabase))
DSL:
```
DeleteArticle:
  kind: delete
  target: dsl-database-entity-supabase.yaml#/Articles
  input:
    kind: internal
    schema:
      type: object
      required:
        - articleId
      properties:
        articleId:
          type: string
          format: uuid
  output:
    kind: internal
    schema:
      type: object
  access: null
  key: ${input.articleId}
  where: null
  limit: null
```
TypeScript:
```
--- artifacts/sql/functions/delete_article_v1x0x0_xv2n4m74.sql
create or replace function public.delete_article_v1x0x0_xv2n4m74(
    "p_articleId" uuid
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb;
begin
    delete from dsl_database_entity_supabase_database_v1x0x0.articles as t
    where t.id = "p_articleId"
    returning jsonb_build_object(
        'id', t.id,
        'tenantId', t.tenant_id,
        'title', t.title,
        'body', t.body,
        'topics', t.topics,
        'embedding', t.embedding,
        'createdBy', t.created_by,
        'publishedAt', t.published_at
    ) into x1;

    return coalesce(x1, 'null'::jsonb);
end;
$$;
--- src/connector/DslDatabaseConnectorSupabaseConnector/client/DeleteArticle.ts
import type { SupabaseClient } from '@supabase/supabase-js';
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
  articleId: string;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'articleId': ((json['articleId']).toLowerCase()),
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
    'articleId': ((value['articleId']).toLowerCase()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    articleId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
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
    articleId: "00000000-0000-0000-0000-000000000000",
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

async function unit(client: SupabaseClient<any, string>, input: Input): Promise<Output | null> {
  const x0 = InputToJSON(input);

  const x1 = await client.rpc('delete_article_v1x0x0_xv2n4m74', {
    p_articleId: x0.articleId,
  });

  if (x1.error !== null) {
    throw x1.error;
  }

  return x1.data !== null && x1.data !== undefined
    ? OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1.data, '$'))
    : null;
}

export { unit as DeleteArticle };
--- src/connector/DslDatabaseConnectorSupabaseConnector/client/index.ts
export * from './DeleteArticle.ts';
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/DeleteArticle.ts
import type { SupabaseClient } from '@supabase/supabase-js';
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
  articleId: string;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'articleId': ((json['articleId']).toLowerCase()),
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
    'articleId': ((value['articleId']).toLowerCase()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    articleId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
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
    articleId: "00000000-0000-0000-0000-000000000000",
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

async function unit(client: SupabaseClient<any, string>, input: Input): Promise<Output | null> {
  const x0 = InputToJSON(input);

  const x1 = await client.rpc('delete_article_v1x0x0_xv2n4m74', {
    p_articleId: x0.articleId,
  });

  if (x1.error !== null) {
    throw x1.error;
  }

  return x1.data !== null && x1.data !== undefined
    ? OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1.data, '$'))
    : null;
}

export { unit as DeleteArticle };
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/index.ts
export * from './DeleteArticle.ts';
```
Imports: import type { SupabaseClient } from '@supabase/supabase-js';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';
Runtime helpers: validateSchema
Kotlin:
```
--- artifacts/sql/functions/delete_article_v1x0x0_xv2n4m74.sql
create or replace function public.delete_article_v1x0x0_xv2n4m74(
    "p_articleId" uuid
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb;
begin
    delete from dsl_database_entity_supabase_database_v1x0x0.articles as t
    where t.id = "p_articleId"
    returning jsonb_build_object(
        'id', t.id,
        'tenantId', t.tenant_id,
        'title', t.title,
        'body', t.body,
        'topics', t.topics,
        'embedding', t.embedding,
        'createdBy', t.created_by,
        'publishedAt', t.published_at
    ) into x1;

    return coalesce(x1, 'null'::jsonb);
end;
$$;
--- src/main/kotlin/connector/DslDatabaseConnectorSupabaseConnector/DeleteArticle.kt
package com.github.primegraph.dsldatabaseconnectorsupabaseconnector.DslDatabaseConnectorSupabaseConnector.connector

import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.ktJson

import io.github.jan.supabase.SupabaseClient
import io.github.jan.supabase.postgrest.postgrest
import io.github.jan.supabase.postgrest.rpc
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

object DeleteArticle {
    /**
     * 
     *
     * @param articleId
     */
    @Serializable

    data class Input (

        @Contextual @SerialName(value = "articleId")
        val articleId: java.util.UUID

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
    internal fun zeroInput(): Input = Input(articleId = java.util.UUID(0L, 0L))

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

    private fun outputOf(value: JsonElement): Map<String, Any?>? {
        if (value is JsonNull) {
            return null
        }
        validateOutput(value)
        return rowOf(value)
    }

    suspend operator fun invoke(client: SupabaseClient, input: Input): Map<String, Any?>? {
        val x1 = ktJson.encodeToJsonElement(input).jsonObject

        val x2 = client.postgrest.rpc(
            "delete_article_v1x0x0_xv2n4m74",
            JsonObject(
                mapOf(
                    "p_articleId" to (x1["articleId"] ?: JsonNull),
                ),
            ),
        ).decodeAs<JsonElement>()

        return outputOf(x2)
    }
}
```
Imports: import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import io.github.jan.supabase.SupabaseClient; import io.github.jan.supabase.postgrest.postgrest; import io.github.jan.supabase.postgrest.rpc; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.encodeToJsonElement; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.longOrNull
Runtime helpers: DslError, DslThrow, integralJson, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorSupabaseConnector/DeleteArticle.swift
import Foundation
import PrimeGraphCore
import Runtime
import Supabase

public enum DeleteArticle {
    public struct Input: Codable, Hashable, Sendable {

        public var articleId: UUID

        public init(articleId: UUID) {
            self.articleId = articleId
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case articleId
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(articleId.uuidString.lowercased(), forKey: .articleId)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            articleId: UUID(uuid: (0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0))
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

    private static func outputOf(_ value: Any?) throws -> Output? {
        if value == nil || value is NSNull {
            return nil
        }

        try Validators.check1(value, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: value as Any,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(
        client: SupabaseClient,
        input: Input
    ) async throws -> Output? {
        let x0 = try Runtime.jsonEncoder().encode(input)
        let x1 = (try JSONSerialization.jsonObject(with: x0) as? [String: Any]) ?? [:]

        let x2: [String: Any] = [
            "p_articleId": x1["articleId"] ?? NSNull(),
        ]

        let x3 = try await client.rpc(
            "delete_article_v1x0x0_xv2n4m74",
            params: AnyCodable(x2)
        ).execute().data

        let x4 = try JSONSerialization.jsonObject(with: x3, options: [.fragmentsAllowed])

        return try outputOf(x4)
    }
}
--- artifacts/sql/functions/delete_article_v1x0x0_xv2n4m74.sql
create or replace function public.delete_article_v1x0x0_xv2n4m74(
    "p_articleId" uuid
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb;
begin
    delete from dsl_database_entity_supabase_database_v1x0x0.articles as t
    where t.id = "p_articleId"
    returning jsonb_build_object(
        'id', t.id,
        'tenantId', t.tenant_id,
        'title', t.title,
        'body', t.body,
        'topics', t.topics,
        'embedding', t.embedding,
        'createdBy', t.created_by,
        'publishedAt', t.published_at
    ) into x1;

    return coalesce(x1, 'null'::jsonb);
end;
$$;
```
Imports: import Foundation; import PrimeGraphCore; import Runtime; import Supabase
Runtime helpers: jsonDecoder, jsonEncoder, jsonTypeName, validationError
Python:
```
--- artifacts/sql/functions/delete_article_v1x0x0_xv2n4m74.sql
create or replace function public.delete_article_v1x0x0_xv2n4m74(
    "p_articleId" uuid
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb;
begin
    delete from dsl_database_entity_supabase_database_v1x0x0.articles as t
    where t.id = "p_articleId"
    returning jsonb_build_object(
        'id', t.id,
        'tenantId', t.tenant_id,
        'title', t.title,
        'body', t.body,
        'topics', t.topics,
        'embedding', t.embedding,
        'createdBy', t.created_by,
        'publishedAt', t.published_at
    ) into x1;

    return coalesce(x1, 'null'::jsonb);
end;
$$;
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/__init__.py
from .units.delete_article import DeleteArticle
...
    'DeleteArticle',
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/units/delete_article.py
from __future__ import annotations

import json

from typing import Annotated, Any, ClassVar, Dict, List, Optional

from pydantic import BaseModel, ConfigDict, Field, StrictStr, StringConstraints, TypeAdapter

from primegraph_dsldatabaseconnectorsupabaseconnector import runtime
from supabase import Client
from typing_extensions import Self
import pprint

__all__ = ['DeleteArticle']


class Input(BaseModel):
    """
    Input
    """
    article_id: Annotated[StrictStr, StringConstraints(to_lower=True)] = Field(
        ...,
        validation_alias="articleId",
        serialization_alias="articleId",
    )
    __properties: ClassVar[List[str]] = ["articleId"]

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
            "articleId": obj.get("articleId")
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
        article_id="00000000-0000-0000-0000-000000000000",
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


async def DeleteArticle(client: Client, input: Input) -> Optional[Output]:
    x1 = client.rpc("delete_article_v1x0x0_xv2n4m74", {
        "p_articleId": input.article_id,
    }).execute()

    return (
        None
        if x1.data is None
        else _validate_output(runtime.validate_schema(Dict[str, Any], x1.data))
    )
```
Imports: from .units.delete_article import DeleteArticle; from __future__ import annotations; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional; from pydantic import BaseModel, ConfigDict, Field, StrictStr, StringConstraints, TypeAdapter; from primegraph_dsldatabaseconnectorsupabaseconnector import runtime; from supabase import Client; from typing_extensions import Self; import pprint
Runtime helpers: validate_schema
##### operation.supabase.delete (DeleteInvoiceLines (dsl-database-connector-supabase))
DSL:
```
DeleteInvoiceLines:
  kind: delete
  target: dsl-database-entity-supabase.yaml#/InvoiceLines
  input:
    kind: internal
    schema:
      type: object
      required:
        - invoiceId
      properties:
        invoiceId:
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
    field: invoiceId
    op: eq
    value: ${input.invoiceId}
  limit: '200'
```
TypeScript:
```
--- artifacts/sql/functions/delete_invoice_lines_v1x0x0_xv2n4m74.sql
create or replace function public.delete_invoice_lines_v1x0x0_xv2n4m74(
    "p_invoiceId" uuid
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x3 jsonb;
begin
    with x1 as (
        select t.id
        from dsl_database_entity_supabase_database_v1x0x0.invoice_lines as t
        where ((t.invoice_id = "p_invoiceId"))
        limit 200
    ), x2 as (
        delete from dsl_database_entity_supabase_database_v1x0x0.invoice_lines as t
        using x1
        where t.id = x1.id
        returning 1
    )
    select jsonb_build_object(
        'count', count(*)
    ) into x3
    from x2;

    return x3;
end;
$$;
--- src/connector/DslDatabaseConnectorSupabaseConnector/client/DeleteInvoiceLines.ts
import type { SupabaseClient } from '@supabase/supabase-js';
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
  invoiceId: string;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'invoiceId': ((json['invoiceId']).toLowerCase()),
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
    'invoiceId': ((value['invoiceId']).toLowerCase()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    invoiceId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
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
    invoiceId: "00000000-0000-0000-0000-000000000000",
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

async function unit(client: SupabaseClient<any, string>, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await client.rpc('delete_invoice_lines_v1x0x0_xv2n4m74', {
    p_invoiceId: x0.invoiceId,
  });

  if (x1.error !== null) {
    throw x1.error;
  }

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1.data, '$'));
}

export { unit as DeleteInvoiceLines };
--- src/connector/DslDatabaseConnectorSupabaseConnector/client/index.ts
export * from './DeleteInvoiceLines.ts';
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/DeleteInvoiceLines.ts
import type { SupabaseClient } from '@supabase/supabase-js';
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
  invoiceId: string;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'invoiceId': ((json['invoiceId']).toLowerCase()),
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
    'invoiceId': ((value['invoiceId']).toLowerCase()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    invoiceId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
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
    invoiceId: "00000000-0000-0000-0000-000000000000",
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

async function unit(client: SupabaseClient<any, string>, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await client.rpc('delete_invoice_lines_v1x0x0_xv2n4m74', {
    p_invoiceId: x0.invoiceId,
  });

  if (x1.error !== null) {
    throw x1.error;
  }

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1.data, '$'));
}

export { unit as DeleteInvoiceLines };
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/index.ts
export * from './DeleteInvoiceLines.ts';
```
Imports: import type { SupabaseClient } from '@supabase/supabase-js';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';
Runtime helpers: validateSchema
Kotlin:
```
--- artifacts/sql/functions/delete_invoice_lines_v1x0x0_xv2n4m74.sql
create or replace function public.delete_invoice_lines_v1x0x0_xv2n4m74(
    "p_invoiceId" uuid
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x3 jsonb;
begin
    with x1 as (
        select t.id
        from dsl_database_entity_supabase_database_v1x0x0.invoice_lines as t
        where ((t.invoice_id = "p_invoiceId"))
        limit 200
    ), x2 as (
        delete from dsl_database_entity_supabase_database_v1x0x0.invoice_lines as t
        using x1
        where t.id = x1.id
        returning 1
    )
    select jsonb_build_object(
        'count', count(*)
    ) into x3
    from x2;

    return x3;
end;
$$;
--- src/main/kotlin/connector/DslDatabaseConnectorSupabaseConnector/DeleteInvoiceLines.kt
package com.github.primegraph.dsldatabaseconnectorsupabaseconnector.DslDatabaseConnectorSupabaseConnector.connector

import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.ktJson

import io.github.jan.supabase.SupabaseClient
import io.github.jan.supabase.postgrest.postgrest
import io.github.jan.supabase.postgrest.rpc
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
import kotlinx.serialization.json.encodeToJsonElement
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.longOrNull

object DeleteInvoiceLines {
    /**
     * 
     *
     * @param invoiceId
     */
    @Serializable

    data class Input (

        @Contextual @SerialName(value = "invoiceId")
        val invoiceId: java.util.UUID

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
    internal fun zeroInput(): Input = Input(invoiceId = java.util.UUID(0L, 0L))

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

    private fun outputOf(value: JsonElement): Output {
        validateOutput(value)
        return ktJson.decodeFromJsonElement(integralJson(value))
    }

    suspend operator fun invoke(client: SupabaseClient, input: Input): Output {
        val x1 = ktJson.encodeToJsonElement(input).jsonObject

        val x2 = client.postgrest.rpc(
            "delete_invoice_lines_v1x0x0_xv2n4m74",
            JsonObject(
                mapOf(
                    "p_invoiceId" to (x1["invoiceId"] ?: JsonNull),
                ),
            ),
        ).decodeAs<JsonElement>()

        return outputOf(x2)
    }
}
```
Imports: import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import io.github.jan.supabase.SupabaseClient; import io.github.jan.supabase.postgrest.postgrest; import io.github.jan.supabase.postgrest.rpc; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.encodeToJsonElement; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.longOrNull
Runtime helpers: DslError, DslThrow, integralJson, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorSupabaseConnector/DeleteInvoiceLines.swift
import Foundation
import PrimeGraphCore
import Runtime
import Supabase

public enum DeleteInvoiceLines {
    public struct Input: Codable, Hashable, Sendable {

        public var invoiceId: UUID

        public init(invoiceId: UUID) {
            self.invoiceId = invoiceId
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case invoiceId
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(invoiceId.uuidString.lowercased(), forKey: .invoiceId)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            invoiceId: UUID(uuid: (0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0))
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
        try Validators.check1(value, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: value as Any,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(client: SupabaseClient, input: Input) async throws -> Output {
        let x0 = try Runtime.jsonEncoder().encode(input)
        let x1 = (try JSONSerialization.jsonObject(with: x0) as? [String: Any]) ?? [:]

        let x2: [String: Any] = [
            "p_invoiceId": x1["invoiceId"] ?? NSNull(),
        ]

        let x3 = try await client.rpc(
            "delete_invoice_lines_v1x0x0_xv2n4m74",
            params: AnyCodable(x2)
        ).execute().data

        let x4 = try JSONSerialization.jsonObject(with: x3, options: [.fragmentsAllowed])

        return try outputOf(x4)
    }
}
--- artifacts/sql/functions/delete_invoice_lines_v1x0x0_xv2n4m74.sql
create or replace function public.delete_invoice_lines_v1x0x0_xv2n4m74(
    "p_invoiceId" uuid
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x3 jsonb;
begin
    with x1 as (
        select t.id
        from dsl_database_entity_supabase_database_v1x0x0.invoice_lines as t
        where ((t.invoice_id = "p_invoiceId"))
        limit 200
    ), x2 as (
        delete from dsl_database_entity_supabase_database_v1x0x0.invoice_lines as t
        using x1
        where t.id = x1.id
        returning 1
    )
    select jsonb_build_object(
        'count', count(*)
    ) into x3
    from x2;

    return x3;
end;
$$;
```
Imports: import Foundation; import PrimeGraphCore; import Runtime; import Supabase
Runtime helpers: isJsonInteger, jsonDecoder, jsonEncoder, jsonTypeName, refuseNonFinite, validationError
Python:
```
--- artifacts/sql/functions/delete_invoice_lines_v1x0x0_xv2n4m74.sql
create or replace function public.delete_invoice_lines_v1x0x0_xv2n4m74(
    "p_invoiceId" uuid
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x3 jsonb;
begin
    with x1 as (
        select t.id
        from dsl_database_entity_supabase_database_v1x0x0.invoice_lines as t
        where ((t.invoice_id = "p_invoiceId"))
        limit 200
    ), x2 as (
        delete from dsl_database_entity_supabase_database_v1x0x0.invoice_lines as t
        using x1
        where t.id = x1.id
        returning 1
    )
    select jsonb_build_object(
        'count', count(*)
    ) into x3
    from x2;

    return x3;
end;
$$;
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/__init__.py
from .units.delete_invoice_lines import DeleteInvoiceLines
...
    'DeleteInvoiceLines',
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/units/delete_invoice_lines.py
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

from primegraph_core import whole_int
from primegraph_dsldatabaseconnectorsupabaseconnector import runtime
from supabase import Client
from typing_extensions import Self
import pprint

__all__ = ['DeleteInvoiceLines']


class Validators:
    class Check1(BaseModel):
        model_config = ConfigDict(extra='forbid')
        count: Annotated[StrictInt, BeforeValidator(whole_int)]


class Input(BaseModel):
    """
    Input
    """
    invoice_id: Annotated[StrictStr, StringConstraints(to_lower=True)] = Field(
        ...,
        validation_alias="invoiceId",
        serialization_alias="invoiceId",
    )
    __properties: ClassVar[List[str]] = ["invoiceId"]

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
            "invoiceId": obj.get("invoiceId")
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
        invoice_id="00000000-0000-0000-0000-000000000000",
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


async def DeleteInvoiceLines(client: Client, input: Input) -> Output:
    x1 = client.rpc("delete_invoice_lines_v1x0x0_xv2n4m74", {
        "p_invoiceId": input.invoice_id,
    }).execute()

    return Output.validate_value(runtime.validate_schema(Validators.Check1, x1.data))
```
Imports: from .units.delete_invoice_lines import DeleteInvoiceLines; from __future__ import annotations; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional; from pydantic import (; from primegraph_core import whole_int; from primegraph_dsldatabaseconnectorsupabaseconnector import runtime; from supabase import Client; from typing_extensions import Self; import pprint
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

### operation sql
Author-written SQL run as a deployed function; the signature (dialect, targets, parameters, input, output) is held to the same contract as every operation, the body is syntax-checked for the dialect and never interpreted. Only on stores whose profile lists the dialect

#### Facts
Stores that run it: supabase.

#### Fields
##### DatabaseSqlOperation - Author-written SQL run as a deployed function; the signature (dialect, targets, parameters, input, output) is held to the same contract as every operation, the body is syntax-checked for the dialect and never interpreted. Only on stores whose profile lists the dialect
- kind: one of "sql", required
- dialect: DatabaseSqlDialect, required
- targets: DatabaseSqlTargetsDictionary, required
- input: LogicTypeRef, required - Parameters; every :name in the text is a field of this schema
- output: LogicTypeRef, required - Declared result type; rows are validated against it at runtime
- access: DatabaseAccessRule, required, nullable: true - Tightening of the entity access; null for none
- sql: string, required - SQL text with {{alias}} table placeholders bound by targets and :name parameters bound by input

##### DatabaseSqlDialect - SQL dialect of a sql operation; dialects are not interchangeable
Members: "postgresql"

##### DatabaseSqlTargetsDictionary - Entities a sql operation works with, keyed by the alias used as {{alias}} in the text; physical names are derived from the refs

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
##### operation.supabase.sql (TopTenants (dsl-database-connector-supabase))
DSL:
```
TopTenants:
  kind: sql
  dialect: postgresql
  targets:
    invoices: dsl-database-entity-supabase.yaml#/Invoices
    tenants: dsl-database-entity-supabase.yaml#/Tenants
  input:
    kind: internal
    schema:
      type: object
      required:
        - since
      properties:
        since:
          type: string
          format: date-time
  output:
    kind: internal
    schema:
      type: array
      items:
        type: object
        required:
          - tenantId
          - name
          - total
        properties:
          tenantId:
            type: string
            format: uuid
          name:
            type: string
          total:
            type: number
  access:
    claim: role
    in:
      - admin
  sql: |
    select i.tenant_id as "tenantId",
           t.name as "name",
           sum(i.total) as "total"
    from {{invoices}} i
    join {{tenants}} t on t.id = i.tenant_id
    where i.issued_at >= :since
    group by i.tenant_id, t.name
    order by total desc
```
TypeScript:
```
--- artifacts/sql/functions/top_tenants_v1x0x0_xv2n4m74.sql
create or replace function public.top_tenants_v1x0x0_xv2n4m74(
    p_since timestamptz
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb;
begin
    if not (((auth.jwt() ->> 'role') in ('admin'))) then
        raise exception 'forbidden';
    end if;

    select coalesce(jsonb_agg(to_jsonb(x2)), '[]'::jsonb) into x1
    from (
        select i.tenant_id as "tenantId",
               t.name as "name",
               sum(i.total) as "total"
        from dsl_database_entity_supabase_database_v1x0x0.invoices i
        join dsl_database_entity_supabase_database_v1x0x0.tenants t on t.id = i.tenant_id
        where i.issued_at >= p_since
        group by i.tenant_id, t.name
        order by total desc
    ) as x2;

    if x1 is not null and jsonb_typeof(x1) <> 'array' then
        raise exception 'unexpected result shape';
    end if;

    return coalesce(x1, 'null'::jsonb);
end;
$$;
--- src/connector/DslDatabaseConnectorSupabaseConnector/client/TopTenants.ts
import type { SupabaseClient } from '@supabase/supabase-js';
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
  since: Date;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'since': (new Date(json['since'])),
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
    'since': ((value['since']).toISOString()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({ since: z.string().datetime({ offset: true }) }).strict(),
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
    since: new Date(0),
  };
}

/**
 * @export
 */
type Output = Array<{ tenantId: string; name: string; total: number }>;

function OutputFromJSON(json: any): Output {
  return OutputFromJSONTyped(json, false);
}

function OutputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Output {
  if (json == null) {
    return json;
  }
  if (!Array.isArray(json)) {
    return [];
  }
  return ((json) as Array<any>).map((v: any) => ((v2: any) => (v2 == null ? v2 : {
  'tenantId': ((v2['tenantId']).toLowerCase()),
  'name': v2['name'],
  'total': v2['total']
}))(v));
}

function OutputToJSON(value?: Output | null): any {
  if (value == null) {
    return value;
  }
  return ((value) as Array<any>).map((v: any) => ((v2: any) => (v2 == null ? v2 : {
  'tenantId': ((v2['tenantId']).toLowerCase()),
  'name': v2['name'],
  'total': v2['total']
}))(v));
}

const schemaOfOutput: import('zod').ZodType = z.lazy(() =>
  z.array(z.object({
    tenantId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    name: z.string(),
    total: z.number(),
  }).strict()),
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
  return [];
}

async function unit(client: SupabaseClient<any, string>, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await client.rpc('top_tenants_v1x0x0_xv2n4m74', {
    p_since: x0.since,
  });

  if (x1.error !== null) {
    throw x1.error;
  }

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1.data, '$'));
}

export { unit as TopTenants };
--- src/connector/DslDatabaseConnectorSupabaseConnector/client/index.ts
export * from './TopTenants.ts';
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/TopTenants.ts
import type { SupabaseClient } from '@supabase/supabase-js';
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
  since: Date;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'since': (new Date(json['since'])),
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
    'since': ((value['since']).toISOString()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({ since: z.string().datetime({ offset: true }) }).strict(),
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
    since: new Date(0),
  };
}

/**
 * @export
 */
type Output = Array<{ tenantId: string; name: string; total: number }>;

function OutputFromJSON(json: any): Output {
  return OutputFromJSONTyped(json, false);
}

function OutputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Output {
  if (json == null) {
    return json;
  }
  if (!Array.isArray(json)) {
    return [];
  }
  return ((json) as Array<any>).map((v: any) => ((v2: any) => (v2 == null ? v2 : {
  'tenantId': ((v2['tenantId']).toLowerCase()),
  'name': v2['name'],
  'total': v2['total']
}))(v));
}

function OutputToJSON(value?: Output | null): any {
  if (value == null) {
    return value;
  }
  return ((value) as Array<any>).map((v: any) => ((v2: any) => (v2 == null ? v2 : {
  'tenantId': ((v2['tenantId']).toLowerCase()),
  'name': v2['name'],
  'total': v2['total']
}))(v));
}

const schemaOfOutput: import('zod').ZodType = z.lazy(() =>
  z.array(z.object({
    tenantId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    name: z.string(),
    total: z.number(),
  }).strict()),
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
  return [];
}

async function unit(client: SupabaseClient<any, string>, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await client.rpc('top_tenants_v1x0x0_xv2n4m74', {
    p_since: x0.since,
  });

  if (x1.error !== null) {
    throw x1.error;
  }

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1.data, '$'));
}

export { unit as TopTenants };
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/index.ts
export * from './TopTenants.ts';
```
Imports: import type { SupabaseClient } from '@supabase/supabase-js';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';
Runtime helpers: validateSchema
Kotlin:
```
--- artifacts/sql/functions/top_tenants_v1x0x0_xv2n4m74.sql
create or replace function public.top_tenants_v1x0x0_xv2n4m74(
    p_since timestamptz
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb;
begin
    if not (((auth.jwt() ->> 'role') in ('admin'))) then
        raise exception 'forbidden';
    end if;

    select coalesce(jsonb_agg(to_jsonb(x2)), '[]'::jsonb) into x1
    from (
        select i.tenant_id as "tenantId",
               t.name as "name",
               sum(i.total) as "total"
        from dsl_database_entity_supabase_database_v1x0x0.invoices i
        join dsl_database_entity_supabase_database_v1x0x0.tenants t on t.id = i.tenant_id
        where i.issued_at >= p_since
        group by i.tenant_id, t.name
        order by total desc
    ) as x2;

    if x1 is not null and jsonb_typeof(x1) <> 'array' then
        raise exception 'unexpected result shape';
    end if;

    return coalesce(x1, 'null'::jsonb);
end;
$$;
--- src/main/kotlin/connector/DslDatabaseConnectorSupabaseConnector/TopTenants.kt
package com.github.primegraph.dsldatabaseconnectorsupabaseconnector.DslDatabaseConnectorSupabaseConnector.connector

import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.ktJson

import io.github.jan.supabase.SupabaseClient
import io.github.jan.supabase.postgrest.postgrest
import io.github.jan.supabase.postgrest.rpc
import java.math.BigDecimal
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
import kotlinx.serialization.json.encodeToJsonElement
import kotlinx.serialization.json.jsonObject

object TopTenants {
    /**
     * 
     *
     * @param since
     */
    @Serializable

    data class Input (

        @Contextual @SerialName(value = "since")
        val since: java.time.OffsetDateTime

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
        since = java.time.Instant.EPOCH.atOffset(java.time.ZoneOffset.UTC),
    )

    @JvmInline
    value class Output(val value: List<Schemas.Schema1>)

    object Schemas {
        /**
         * 
         *
         * @param tenantId
         * @param name
         * @param total
         */
        @Serializable

        data class Schema1 (

            @Contextual @SerialName(value = "tenantId")
            val tenantId: java.util.UUID,

            @SerialName(value = "name")
            val name: kotlin.String,

            @SerialName(value = "total")
            val total: kotlin.Double

        ) {

            fun toJson(): String = ktJson.encodeToString(this)

            companion object {
                fun fromJson(text: String): Schema1 =
                    ktJson.decodeFromJsonElement(integralJson(text))
            }

        }

        /**
         * The zero value of Schema1: every required field at the zero of its
         * own type, every optional field absent.
         */
        internal fun zeroSchema1(): Schema1 = Schema1(
            tenantId = java.util.UUID(0L, 0L),
            name = "",
            total = 0.0,
        )
    }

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
            if (value !is JsonArray) {
                fail(path, "array", kindOf(value))
            }
            value.forEachIndexed { index, entry ->
                check2(entry, "$path[$index]")
            }
        }

        fun check2(value: JsonElement, path: String) {
            if (value !is JsonObject) {
                fail(path, "object", kindOf(value))
            }
            if (!value.containsKey("tenantId")) {
                fail("$path/tenantId", "required", "absent")
            }
            if (!value.containsKey("name")) {
                fail("$path/name", "required", "absent")
            }
            if (!value.containsKey("total")) {
                fail("$path/total", "required", "absent")
            }
            value["tenantId"]?.let { check3(it, "$path/tenantId") }
            value["name"]?.let { check4(it, "$path/name") }
            value["total"]?.let { check5(it, "$path/total") }
            for (key in value.keys) {
                if (key !in setOf("tenantId", "name", "total")) {
                    fail("$path/$key", "no additional property", "present")
                }
            }
        }

        fun check3(value: JsonElement, path: String) {
            if (value !is JsonPrimitive || !value.isString) {
                fail(path, "string", kindOf(value))
            }
            if (!isUuid(value.content)) {
                fail(path, "format uuid", "string")
            }
        }

        fun check4(value: JsonElement, path: String) {
            if (value !is JsonPrimitive || !value.isString) {
                fail(path, "string", kindOf(value))
            }
        }

        fun check5(value: JsonElement, path: String) {
            refuseNonFinite(value, path)
            val number = decimalOf(value) ?: fail(path, "number", kindOf(value))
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

        private fun decimalOf(value: JsonElement): BigDecimal? =
            if (value is JsonPrimitive && value !is JsonNull && !value.isString) {
                value.content.toBigDecimalOrNull()
            } else {
                null
            }

        private val uuidRegex = Regex("^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$")
        private fun isUuid(text: String): Boolean = uuidRegex.matches(text)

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

    private fun outputOf(value: JsonElement): Output {
        validateOutput(value)
        return Output(value = ktJson.decodeFromJsonElement(integralJson(value)))
    }

    suspend operator fun invoke(client: SupabaseClient, input: Input): Output {
        val x1 = ktJson.encodeToJsonElement(input).jsonObject

        val x2 = client.postgrest.rpc(
            "top_tenants_v1x0x0_xv2n4m74",
            JsonObject(
                mapOf(
                    "p_since" to (x1["since"] ?: JsonNull),
                ),
            ),
        ).decodeAs<JsonElement>()

        return outputOf(x2)
    }
}
```
Imports: import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import io.github.jan.supabase.SupabaseClient; import io.github.jan.supabase.postgrest.postgrest; import io.github.jan.supabase.postgrest.rpc; import java.math.BigDecimal; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.encodeToJsonElement; import kotlinx.serialization.json.jsonObject
Runtime helpers: DslError, DslThrow, integralJson, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorSupabaseConnector/TopTenants.swift
import Foundation
import PrimeGraphCore
import Runtime
import Supabase

public enum TopTenants {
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

        public var since: Date

        public init(since: Date) {
            self.since = since
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case since
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(InstantWire(since), forKey: .since)
        }

        // Decodable protocol methods

        public init(from decoder: Decoder) throws {
            let container = try decoder.container(keyedBy: CodingKeys.self)
            since = try container.decode(InstantWire.self, forKey: .since).value
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            since: Date(timeIntervalSince1970: 0)
        )
    }

    public typealias Output = [Schemas.Schema1]

    /// The zero value of Output: every required field at the zero of its own type, every
    /// optional field absent.
    public static func OutputZero() -> Output {
        return []
    }

    public enum Schemas {
        public struct Schema1: Codable, Hashable, Sendable {

            public var tenantId: UUID
            public var name: String
            public var total: Double

            public init(tenantId: UUID, name: String, total: Double) {
                self.tenantId = tenantId
                self.name = name
                self.total = total
            }

            public enum CodingKeys: String, CodingKey, CaseIterable {
                case tenantId
                case name
                case total
            }

            // Encodable protocol methods

            public func encode(to encoder: Encoder) throws {
                var container = encoder.container(keyedBy: CodingKeys.self)
                try container.encode(tenantId.uuidString.lowercased(), forKey: .tenantId)
                try container.encode(name, forKey: .name)
                try container.encode(total, forKey: .total)
            }
        }

        /// The zero value of Schema1: every required field at the zero of its own type, every
        /// optional field absent.
        public static func Schema1Zero() -> Schema1 {
            return Schema1(
                tenantId: UUID(uuid: (0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0)),
                name: "",
                total: 0.0
            )
        }
    }

    private enum Validators {
        static func check1(_ value: Any?, _ path: String) throws {
            guard let x1 = value as? [Any] else {
                throw Runtime.validationError(
                    path: path,
                    expected: "array",
                    actual: Runtime.jsonTypeName(value)
                )
            }
            for (x2, x3) in x1.enumerated() {
                try check2(x3, path + "/" + String(x2))
            }
        }

        static func check2(_ value: Any?, _ path: String) throws {
            guard let x1 = value as? [String: Any] else {
                throw Runtime.validationError(
                    path: path,
                    expected: "object",
                    actual: Runtime.jsonTypeName(value)
                )
            }
            if x1["tenantId"] == nil {
                throw Runtime.validationError(
                    path: path + "/tenantId",
                    expected: "required property",
                    actual: "missing"
                )
            }
            if x1["name"] == nil {
                throw Runtime.validationError(
                    path: path + "/name",
                    expected: "required property",
                    actual: "missing"
                )
            }
            if x1["total"] == nil {
                throw Runtime.validationError(
                    path: path + "/total",
                    expected: "required property",
                    actual: "missing"
                )
            }
            for (x2, _) in x1 where !["tenantId", "name", "total"].contains(x2) {
                throw Runtime.validationError(
                    path: path + "/" + x2,
                    expected: "no additional properties",
                    actual: "unexpected property"
                )
            }
            if let x3 = x1["tenantId"] {
                try check3(x3, path + "/tenantId")
            }
            if let x4 = x1["name"] {
                try check4(x4, path + "/name")
            }
            if let x5 = x1["total"] {
                try check5(x5, path + "/total")
            }
        }

        static func check3(_ value: Any?, _ path: String) throws {
            guard let x1 = value as? String else {
                throw Runtime.validationError(
                    path: path,
                    expected: "string",
                    actual: Runtime.jsonTypeName(value)
                )
            }
            guard Runtime.matchesFormat(x1, "uuid") else {
                throw Runtime.validationError(
                    path: path,
                    expected: "format uuid",
                    actual: Runtime.jsonCanonical(value)
                )
            }
        }

        static func check4(_ value: Any?, _ path: String) throws {
            guard (value as? String) != nil else {
                throw Runtime.validationError(
                    path: path,
                    expected: "string",
                    actual: Runtime.jsonTypeName(value)
                )
            }
        }

        static func check5(_ value: Any?, _ path: String) throws {
            try Runtime.refuseNonFinite(value, path)
            guard Runtime.jsonDecimal(value) != nil else {
                throw Runtime.validationError(
                    path: path,
                    expected: "number",
                    actual: Runtime.jsonTypeName(value)
                )
            }
        }
    }

    private static func outputOf(_ value: Any?) throws -> Output {
        try Validators.check1(value, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: value as Any,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(client: SupabaseClient, input: Input) async throws -> Output {
        let x0 = try Runtime.jsonEncoder().encode(input)
        let x1 = (try JSONSerialization.jsonObject(with: x0) as? [String: Any]) ?? [:]

        let x2: [String: Any] = [
            "p_since": x1["since"] ?? NSNull(),
        ]

        let x3 = try await client.rpc(
            "top_tenants_v1x0x0_xv2n4m74",
            params: AnyCodable(x2)
        ).execute().data

        let x4 = try JSONSerialization.jsonObject(with: x3, options: [.fragmentsAllowed])

        return try outputOf(x4)
    }
}
--- artifacts/sql/functions/top_tenants_v1x0x0_xv2n4m74.sql
create or replace function public.top_tenants_v1x0x0_xv2n4m74(
    p_since timestamptz
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb;
begin
    if not (((auth.jwt() ->> 'role') in ('admin'))) then
        raise exception 'forbidden';
    end if;

    select coalesce(jsonb_agg(to_jsonb(x2)), '[]'::jsonb) into x1
    from (
        select i.tenant_id as "tenantId",
               t.name as "name",
               sum(i.total) as "total"
        from dsl_database_entity_supabase_database_v1x0x0.invoices i
        join dsl_database_entity_supabase_database_v1x0x0.tenants t on t.id = i.tenant_id
        where i.issued_at >= p_since
        group by i.tenant_id, t.name
        order by total desc
    ) as x2;

    if x1 is not null and jsonb_typeof(x1) <> 'array' then
        raise exception 'unexpected result shape';
    end if;

    return coalesce(x1, 'null'::jsonb);
end;
$$;
```
Imports: import Foundation; import PrimeGraphCore; import Runtime; import Supabase
Runtime helpers: jsonCanonical, jsonDecimal, jsonDecoder, jsonEncoder, jsonTypeName, matchesFormat, parseInstant, refuseNonFinite, validationError
Python:
```
--- artifacts/sql/functions/top_tenants_v1x0x0_xv2n4m74.sql
create or replace function public.top_tenants_v1x0x0_xv2n4m74(
    p_since timestamptz
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb;
begin
    if not (((auth.jwt() ->> 'role') in ('admin'))) then
        raise exception 'forbidden';
    end if;

    select coalesce(jsonb_agg(to_jsonb(x2)), '[]'::jsonb) into x1
    from (
        select i.tenant_id as "tenantId",
               t.name as "name",
               sum(i.total) as "total"
        from dsl_database_entity_supabase_database_v1x0x0.invoices i
        join dsl_database_entity_supabase_database_v1x0x0.tenants t on t.id = i.tenant_id
        where i.issued_at >= p_since
        group by i.tenant_id, t.name
        order by total desc
    ) as x2;

    if x1 is not null and jsonb_typeof(x1) <> 'array' then
        raise exception 'unexpected result shape';
    end if;

    return coalesce(x1, 'null'::jsonb);
end;
$$;
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/__init__.py
from .units.top_tenants import TopTenants
...
    'TopTenants',
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/units/top_tenants.py
from __future__ import annotations

from datetime import datetime, timezone
import json

from typing import Annotated, Any, ClassVar, Dict, List, Optional

from pydantic import (
    AllowInfNan,
    BaseModel,
    BeforeValidator,
    ConfigDict,
    Field,
    PlainSerializer,
    StrictFloat,
    StrictStr,
    StringConstraints,
    TypeAdapter,
)

from primegraph_core import instant_text, instant_value
from primegraph_dsldatabaseconnectorsupabaseconnector import runtime
from supabase import Client
from typing_extensions import Self
import pprint

__all__ = ['TopTenants']


class Schemas:
    class Schema1(BaseModel):
        """
        Schema1
        """
        tenant_id: Annotated[StrictStr, StringConstraints(to_lower=True)] = Field(
            ...,
            validation_alias="tenantId",
            serialization_alias="tenantId",
        )
        name: StrictStr
        total: StrictFloat
        __properties: ClassVar[List[str]] = ["tenantId", "name", "total"]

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
            """Create an instance of Schema1 from a JSON string"""
            def _reject_json_constant(name: str) -> Any:
                raise ValueError("JSON does not state " + name)
            return cls.from_dict(json.loads(json_str, parse_constant=_reject_json_constant))

        def to_dict(self, mode: str = "python") -> Dict[str, Any]:
            """Return the dictionary representation of the model using alias."""
            return self.model_dump(by_alias=True, mode=mode)

        @classmethod
        def from_dict(cls, obj: Optional[Dict[str, Any]]) -> Optional[Self]:
            """Create an instance of Schema1 from a dict"""
            if obj is None:
                return None

            if not isinstance(obj, dict):
                return cls.model_validate(obj)

            _obj = cls.model_validate({
                "tenantId": obj.get("tenantId"),
                "name": obj.get("name"),
                "total": obj.get("total")
            })
            return _obj

        @classmethod
        def validate_value(cls, obj: Any) -> Self:
            """Validate a raw value against the Schema1 schema"""
            return cls.model_validate(obj)

        @classmethod
        def is_valid(cls, obj: Any) -> bool:
            """Check whether a raw value satisfies the Schema1 schema"""
            try:
                cls.validate_value(obj)
            except (ValueError, TypeError):
                return False
            return True


class Validators:
    class Check2(BaseModel):
        model_config = ConfigDict(extra='forbid')
        tenant_id: Annotated[
            Annotated[StrictStr, StringConstraints(to_lower=True)],
            Field(pattern=r'^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$'),
        ] = Field(alias='tenantId')
        name: StrictStr
        total: Annotated[StrictFloat, AllowInfNan(False)]


def _zero_schema1() -> Schemas.Schema1:
    """The zero value of Schemas.Schema1.

    Every required field at the zero of its own type, every optional field
    absent.
    """
    return Schemas.Schema1(
        tenant_id="00000000-0000-0000-0000-000000000000",
        name="",
        total=0.0,
    )


class Input(BaseModel):
    """
    Input
    """
    since: Annotated[
        datetime,
        BeforeValidator(instant_value),
        PlainSerializer(instant_text, return_type=str, when_used="json"),
    ]
    __properties: ClassVar[List[str]] = ["since"]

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
            "since": obj.get("since")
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
        since=datetime(1970, 1, 1, tzinfo=timezone.utc),
    )


Output = List[Schemas.Schema1]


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
    return []


async def TopTenants(client: Client, input: Input) -> Output:
    x1 = client.rpc("top_tenants_v1x0x0_xv2n4m74", {
        "p_since": instant_text(input.since),
    }).execute()

    return _validate_output(runtime.validate_schema(List[Validators.Check2], x1.data))
```
Imports: from .units.top_tenants import TopTenants; from __future__ import annotations; from datetime import datetime, timezone; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional; from pydantic import (; from primegraph_core import instant_text, instant_value; from primegraph_dsldatabaseconnectorsupabaseconnector import runtime; from supabase import Client; from typing_extensions import Self; import pprint
Runtime helpers: validate_schema

#### Rules the validators hold it to
- Refused with "sql comparison: Orders.total (a numeric column) cannot be compared with input.since (a text value)": Supabase types each comparison by the column; no cast reconciles the pair. Change the type of the field or of the value compared with it.
- Refused with "a sql operation needs a body": A `sql` operation needs a body. Start from sql_skeleton and edit it.
- Refused with "placeholder "{{ghost}}" is not a declared target": Add the alias to `targets`, or fix the spelling in the body.
- Refused with "target "customers" is never used in the sql body": Remove the unused target, or reference it as `{{alias}}`.
- Refused with "parameter ":since" is not a field of the operation input": Every `:name` is a field of `input`.
- Refused with "store "firestore" does not run the "postgresql" dialect": Only a connector whose own store lists the dialect runs a `sql` operation; today that is Supabase and `postgresql`. On this store express the read with the other kinds.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/database-connector/billing-connector.yaml at TopTenants:
```yaml
kind: sql
dialect: postgresql
targets:
  invoices: database-billing-store-head.yaml#/Invoices
  tenants: database-billing-store-head.yaml#/Tenants
input:
  kind: internal
  schema:
    type: object
    required:
      - since
    properties:
      since:
        type: string
        format: date-time
output:
  kind: internal
  schema:
    type: array
    items:
      type: object
      required:
        - tenantId
        - name
        - total
      properties:
        tenantId:
          type: string
          format: uuid
        name:
          type: string
        total:
          type: number
access:
  claim: role
  in:
    - admin
sql: |
  select i.tenant_id as "tenantId",
         t.name as "name",
         sum(i.total) as "total"
  from {{invoices}} i
  join {{tenants}} t on t.id = i.tenant_id
  where i.issued_at >= :since
  group by i.tenant_id, t.name
  order by total desc
```

