---
name: knowledge-every-operation-kind-of-the-store-0c800807-p1
description: "Reference text the PrimeGraph agents load at their start; it is never invoked by hand."
user-invocable: false
---

### operation search
Rows ranked by a search or vector index of the target; the natural result is Row[], best match first

#### Facts
Stores that run it: supabase, convex.

#### Fields
##### DatabaseSearchOperation - Rows ranked by a search or vector index of the target; the natural result is Row[], best match first
- kind: one of "search", required
- target: string, required - Entity ref in a DatabaseGraph dependency: versionId.yaml#/Name
- input: LogicTypeRef, required
- output: LogicTypeRef, required - Declared result type, compatible with the natural result
- access: DatabaseAccessRule, required, nullable: true - Tightening of the entity access; null for none
- index: string, required - Name of a search or vector index the target entity declares
- query: string, required - A literal or a `${...}` expression: the search text for a search index, the query vector (a list of numbers) for a vector index
- where: DatabaseWhere, required, nullable: true - Filter tree, null for every row
- limit: string, required - Maximum rows as a literal or expression
- select: string[], required - Projected fields, empty for the whole row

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
##### operation.supabase.search (FindArticlesByText (dsl-database-connector-supabase))
DSL:
```
FindArticlesByText:
  kind: search
  target: dsl-database-entity-supabase.yaml#/Articles
  input:
    kind: internal
    schema:
      type: object
      required:
        - text
        - tenantId
        - count
      properties:
        text:
          type: string
        tenantId:
          type: string
          format: uuid
        count:
          type: integer
  output:
    kind: internal
    schema:
      type: array
      items:
        type: object
        required:
          - id
          - title
          - publishedAt
        properties:
          id:
            type: string
            format: uuid
          title:
            type: string
          publishedAt:
            type: string
            format: date-time
  access: null
  index: byBodyText
  query: ${input.text}
  where:
    field: tenantId
    op: eq
    value: ${input.tenantId}
  limit: ${input.count}
  select:
    - id
    - title
    - publishedAt
```
TypeScript:
```
--- artifacts/sql/functions/find_articles_by_text_v1x0x0_xv2n4m74.sql
create or replace function public.find_articles_by_text_v1x0x0_xv2n4m74(
    p_text text,
    "p_tenantId" uuid,
    p_count bigint
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb := '[]'::jsonb;
begin
    select coalesce(jsonb_agg(x2.x3 order by x2.x4 desc), '[]'::jsonb)
    into x1
    from (
        select
            jsonb_build_object(
                'id', t.id,
                'title', t.title,
                'publishedAt', t.published_at
            ) as x3,
            ts_rank(
                to_tsvector('simple', body),
                x5
            ) as x4
        from dsl_database_entity_supabase_database_v1x0x0.articles as t, websearch_to_tsquery('simple', p_text) as x5
        where to_tsvector('simple', body)
            @@ x5
        and ((t.tenant_id = "p_tenantId"))
        order by x4 desc
        limit p_count
    ) as x2;

    return x1;
end;
$$;
--- src/connector/DslDatabaseConnectorSupabaseConnector/client/FindArticlesByText.ts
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
  text: string;
  /**
   * @type {string}
   * @memberof Input
   */
  tenantId: string;
  /**
   * @type {number}
   * @memberof Input
   */
  count: number;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'text': json['text'],
    'tenantId': ((json['tenantId']).toLowerCase()),
    'count': json['count'],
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
    'text': value['text'],
    'tenantId': ((value['tenantId']).toLowerCase()),
    'count': value['count'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    text: z.string(),
    tenantId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    count: z.number().int(),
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
    text: "",
    tenantId: "00000000-0000-0000-0000-000000000000",
    count: 0,
  };
}

/**
 * @export
 */
type Output = Array<{ id: string; title: string; publishedAt: Date }>;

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
  'id': ((v2['id']).toLowerCase()),
  'title': v2['title'],
  'publishedAt': (new Date(v2['publishedAt']))
}))(v));
}

function OutputToJSON(value?: Output | null): any {
  if (value == null) {
    return value;
  }
  return ((value) as Array<any>).map((v: any) => ((v2: any) => (v2 == null ? v2 : {
  'id': ((v2['id']).toLowerCase()),
  'title': v2['title'],
  'publishedAt': ((v2['publishedAt']).toISOString())
}))(v));
}

const schemaOfOutput: import('zod').ZodType = z.lazy(() =>
  z.array(z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    title: z.string(),
    publishedAt: z.string().datetime({ offset: true }),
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

  const x1 = await client.rpc('find_articles_by_text_v1x0x0_xv2n4m74', {
    p_text: x0.text,
    p_tenantId: x0.tenantId,
    p_count: x0.count,
  });

  if (x1.error !== null) {
    throw x1.error;
  }

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1.data, '$'));
}

export { unit as FindArticlesByText };
--- src/connector/DslDatabaseConnectorSupabaseConnector/client/index.ts
export * from './FindArticlesByText.ts';
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/FindArticlesByText.ts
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
  text: string;
  /**
   * @type {string}
   * @memberof Input
   */
  tenantId: string;
  /**
   * @type {number}
   * @memberof Input
   */
  count: number;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'text': json['text'],
    'tenantId': ((json['tenantId']).toLowerCase()),
    'count': json['count'],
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
    'text': value['text'],
    'tenantId': ((value['tenantId']).toLowerCase()),
    'count': value['count'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    text: z.string(),
    tenantId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    count: z.number().int(),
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
    text: "",
    tenantId: "00000000-0000-0000-0000-000000000000",
    count: 0,
  };
}

/**
 * @export
 */
type Output = Array<{ id: string; title: string; publishedAt: Date }>;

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
  'id': ((v2['id']).toLowerCase()),
  'title': v2['title'],
  'publishedAt': (new Date(v2['publishedAt']))
}))(v));
}

function OutputToJSON(value?: Output | null): any {
  if (value == null) {
    return value;
  }
  return ((value) as Array<any>).map((v: any) => ((v2: any) => (v2 == null ? v2 : {
  'id': ((v2['id']).toLowerCase()),
  'title': v2['title'],
  'publishedAt': ((v2['publishedAt']).toISOString())
}))(v));
}

const schemaOfOutput: import('zod').ZodType = z.lazy(() =>
  z.array(z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    title: z.string(),
    publishedAt: z.string().datetime({ offset: true }),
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

  const x1 = await client.rpc('find_articles_by_text_v1x0x0_xv2n4m74', {
    p_text: x0.text,
    p_tenantId: x0.tenantId,
    p_count: x0.count,
  });

  if (x1.error !== null) {
    throw x1.error;
  }

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1.data, '$'));
}

export { unit as FindArticlesByText };
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/index.ts
export * from './FindArticlesByText.ts';
```
Imports: import type { SupabaseClient } from '@supabase/supabase-js';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';
Runtime helpers: validateSchema
Kotlin:
```
--- artifacts/sql/functions/find_articles_by_text_v1x0x0_xv2n4m74.sql
create or replace function public.find_articles_by_text_v1x0x0_xv2n4m74(
    p_text text,
    "p_tenantId" uuid,
    p_count bigint
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb := '[]'::jsonb;
begin
    select coalesce(jsonb_agg(x2.x3 order by x2.x4 desc), '[]'::jsonb)
    into x1
    from (
        select
            jsonb_build_object(
                'id', t.id,
                'title', t.title,
                'publishedAt', t.published_at
            ) as x3,
            ts_rank(
                to_tsvector('simple', body),
                x5
            ) as x4
        from dsl_database_entity_supabase_database_v1x0x0.articles as t, websearch_to_tsquery('simple', p_text) as x5
        where to_tsvector('simple', body)
            @@ x5
        and ((t.tenant_id = "p_tenantId"))
        order by x4 desc
        limit p_count
    ) as x2;

    return x1;
end;
$$;
--- src/main/kotlin/connector/DslDatabaseConnectorSupabaseConnector/FindArticlesByText.kt
package com.github.primegraph.dsldatabaseconnectorsupabaseconnector.DslDatabaseConnectorSupabaseConnector.connector

import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.ktJson

import io.github.jan.supabase.SupabaseClient
import io.github.jan.supabase.postgrest.postgrest
import io.github.jan.supabase.postgrest.rpc
import java.time.OffsetDateTime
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

object FindArticlesByText {
    /**
     * 
     *
     * @param text
     * @param tenantId
     * @param count
     */
    @Serializable

    data class Input (

        @SerialName(value = "text")
        val text: kotlin.String,

        @Contextual @SerialName(value = "tenantId")
        val tenantId: java.util.UUID,

        @SerialName(value = "count")
        val count: kotlin.Long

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
    internal fun zeroInput(): Input =
        Input(text = "", tenantId = java.util.UUID(0L, 0L), count = 0L)

    @JvmInline
    value class Output(val value: List<Schemas.Schema1>)

    object Schemas {
        /**
         * 
         *
         * @param id
         * @param title
         * @param publishedAt
         */
        @Serializable

        data class Schema1 (

            @Contextual @SerialName(value = "id")
            val id: java.util.UUID,

            @SerialName(value = "title")
            val title: kotlin.String,

            @Contextual @SerialName(value = "publishedAt")
            val publishedAt: java.time.OffsetDateTime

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
            id = java.util.UUID(0L, 0L),
            title = "",
            publishedAt = java.time.Instant.EPOCH.atOffset(java.time.ZoneOffset.UTC),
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
            if (!value.containsKey("id")) {
                fail("$path/id", "required", "absent")
            }
            if (!value.containsKey("title")) {
                fail("$path/title", "required", "absent")
            }
            if (!value.containsKey("publishedAt")) {
                fail("$path/publishedAt", "required", "absent")
            }
            value["id"]?.let { check3(it, "$path/id") }
            value["title"]?.let { check4(it, "$path/title") }
            value["publishedAt"]?.let { check5(it, "$path/publishedAt") }
            for (key in value.keys) {
                if (key !in setOf("id", "title", "publishedAt")) {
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
            if (value !is JsonPrimitive || !value.isString) {
                fail(path, "string", kindOf(value))
            }
            if (!isDateTime(value.content)) {
                fail(path, "format date-time", "string")
            }
        }

        private val uuidRegex = Regex("^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$")
        private fun isUuid(text: String): Boolean = uuidRegex.matches(text)

        private fun isDateTime(text: String): Boolean =
            kotlin.runCatching { OffsetDateTime.parse(text) }.isSuccess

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
            "find_articles_by_text_v1x0x0_xv2n4m74",
            JsonObject(
                mapOf(
                    "p_text" to (x1["text"] ?: JsonNull),
                    "p_tenantId" to (x1["tenantId"] ?: JsonNull),
                    "p_count" to (x1["count"] ?: JsonNull),
                ),
            ),
        ).decodeAs<JsonElement>()

        return outputOf(x2)
    }
}
```
Imports: import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import io.github.jan.supabase.SupabaseClient; import io.github.jan.supabase.postgrest.postgrest; import io.github.jan.supabase.postgrest.rpc; import java.time.OffsetDateTime; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.encodeToJsonElement; import kotlinx.serialization.json.jsonObject
Runtime helpers: DslError, DslThrow, integralJson, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorSupabaseConnector/FindArticlesByText.swift
import Foundation
import PrimeGraphCore
import Runtime
import Supabase

public enum FindArticlesByText {
    public struct Input: Codable, Hashable, Sendable {

        public var text: String
        public var tenantId: UUID
        public var count: Int64

        public init(text: String, tenantId: UUID, count: Int64) {
            self.text = text
            self.tenantId = tenantId
            self.count = count
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case text
            case tenantId
            case count
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(text, forKey: .text)
            try container.encode(tenantId.uuidString.lowercased(), forKey: .tenantId)
            try container.encode(count, forKey: .count)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            text: "",
            tenantId: UUID(uuid: (0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0)),
            count: 0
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

            public var id: UUID
            public var title: String
            public var publishedAt: Date

            public init(id: UUID, title: String, publishedAt: Date) {
                self.id = id
                self.title = title
                self.publishedAt = publishedAt
            }

            public enum CodingKeys: String, CodingKey, CaseIterable {
                case id
                case title
                case publishedAt
            }

            // Encodable protocol methods

            public func encode(to encoder: Encoder) throws {
                var container = encoder.container(keyedBy: CodingKeys.self)
                try container.encode(id.uuidString.lowercased(), forKey: .id)
                try container.encode(title, forKey: .title)
                try container.encode(InstantWire(publishedAt), forKey: .publishedAt)
            }

            // Decodable protocol methods

            public init(from decoder: Decoder) throws {
                let container = try decoder.container(keyedBy: CodingKeys.self)
                id = try container.decode(UUID.self, forKey: .id)
                title = try container.decode(String.self, forKey: .title)
                publishedAt = try container.decode(InstantWire.self, forKey: .publishedAt).value
            }
        }

        /// The zero value of Schema1: every required field at the zero of its own type, every
        /// optional field absent.
        public static func Schema1Zero() -> Schema1 {
            return Schema1(
                id: UUID(uuid: (0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0)),
                title: "",
                publishedAt: Date(timeIntervalSince1970: 0)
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
            if x1["id"] == nil {
                throw Runtime.validationError(
                    path: path + "/id",
                    expected: "required property",
                    actual: "missing"
                )
            }
            if x1["title"] == nil {
                throw Runtime.validationError(
                    path: path + "/title",
                    expected: "required property",
                    actual: "missing"
                )
            }
            if x1["publishedAt"] == nil {
                throw Runtime.validationError(
                    path: path + "/publishedAt",
                    expected: "required property",
                    actual: "missing"
                )
            }
            for (x2, _) in x1 where !["id", "title", "publishedAt"].contains(x2) {
                throw Runtime.validationError(
                    path: path + "/" + x2,
                    expected: "no additional properties",
                    actual: "unexpected property"
                )
            }
            if let x3 = x1["id"] {
                try check3(x3, path + "/id")
            }
            if let x4 = x1["title"] {
                try check4(x4, path + "/title")
            }
            if let x5 = x1["publishedAt"] {
                try check5(x5, path + "/publishedAt")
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
            guard let x1 = value as? String else {
                throw Runtime.validationError(
                    path: path,
                    expected: "string",
                    actual: Runtime.jsonTypeName(value)
                )
            }
            guard Runtime.matchesFormat(x1, "date-time") else {
                throw Runtime.validationError(
                    path: path,
                    expected: "format date-time",
                    actual: Runtime.jsonCanonical(value)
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
            "p_text": x1["text"] ?? NSNull(),
            "p_tenantId": x1["tenantId"] ?? NSNull(),
            "p_count": x1["count"] ?? NSNull(),
        ]

        let x3 = try await client.rpc(
            "find_articles_by_text_v1x0x0_xv2n4m74",
            params: AnyCodable(x2)
        ).execute().data

        let x4 = try JSONSerialization.jsonObject(with: x3, options: [.fragmentsAllowed])

        return try outputOf(x4)
    }
}
--- artifacts/sql/functions/find_articles_by_text_v1x0x0_xv2n4m74.sql
create or replace function public.find_articles_by_text_v1x0x0_xv2n4m74(
    p_text text,
    "p_tenantId" uuid,
    p_count bigint
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb := '[]'::jsonb;
begin
    select coalesce(jsonb_agg(x2.x3 order by x2.x4 desc), '[]'::jsonb)
    into x1
    from (
        select
            jsonb_build_object(
                'id', t.id,
                'title', t.title,
                'publishedAt', t.published_at
            ) as x3,
            ts_rank(
                to_tsvector('simple', body),
                x5
            ) as x4
        from dsl_database_entity_supabase_database_v1x0x0.articles as t, websearch_to_tsquery('simple', p_text) as x5
        where to_tsvector('simple', body)
            @@ x5
        and ((t.tenant_id = "p_tenantId"))
        order by x4 desc
        limit p_count
    ) as x2;

    return x1;
end;
$$;
```
Imports: import Foundation; import PrimeGraphCore; import Runtime; import Supabase
Runtime helpers: jsonCanonical, jsonDecoder, jsonEncoder, jsonTypeName, matchesFormat, parseInstant, validationError
Python:
```
--- artifacts/sql/functions/find_articles_by_text_v1x0x0_xv2n4m74.sql
create or replace function public.find_articles_by_text_v1x0x0_xv2n4m74(
    p_text text,
    "p_tenantId" uuid,
    p_count bigint
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb := '[]'::jsonb;
begin
    select coalesce(jsonb_agg(x2.x3 order by x2.x4 desc), '[]'::jsonb)
    into x1
    from (
        select
            jsonb_build_object(
                'id', t.id,
                'title', t.title,
                'publishedAt', t.published_at
            ) as x3,
            ts_rank(
                to_tsvector('simple', body),
                x5
            ) as x4
        from dsl_database_entity_supabase_database_v1x0x0.articles as t, websearch_to_tsquery('simple', p_text) as x5
        where to_tsvector('simple', body)
            @@ x5
        and ((t.tenant_id = "p_tenantId"))
        order by x4 desc
        limit p_count
    ) as x2;

    return x1;
end;
$$;
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/__init__.py
from .units.find_articles_by_text import FindArticlesByText
...
    'FindArticlesByText',
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/units/find_articles_by_text.py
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
    TypeAdapter,
)

from primegraph_core import instant_text, instant_value, whole_int
from primegraph_dsldatabaseconnectorsupabaseconnector import runtime
from supabase import Client
from typing_extensions import Self
import pprint

__all__ = ['FindArticlesByText']


class Schemas:
    class Schema1(BaseModel):
        """
        Schema1
        """
        id: Annotated[StrictStr, StringConstraints(to_lower=True)]
        title: StrictStr
        published_at: Annotated[
            datetime,
            BeforeValidator(instant_value),
            PlainSerializer(instant_text, return_type=str, when_used="json"),
        ] = Field(..., validation_alias="publishedAt", serialization_alias="publishedAt")
        __properties: ClassVar[List[str]] = ["id", "title", "publishedAt"]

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
                "id": obj.get("id"),
                "title": obj.get("title"),
                "publishedAt": obj.get("publishedAt")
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
        id: Annotated[
            Annotated[StrictStr, StringConstraints(to_lower=True)],
            Field(pattern=r'^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$'),
        ]
        title: StrictStr
        published_at: Annotated[datetime, BeforeValidator(instant_value)] = Field(
            alias='publishedAt'
        )


def _zero_schema1() -> Schemas.Schema1:
    """The zero value of Schemas.Schema1.

    Every required field at the zero of its own type, every optional field
    absent.
    """
    return Schemas.Schema1(
        id="00000000-0000-0000-0000-000000000000",
        title="",
        published_at=datetime(1970, 1, 1, tzinfo=timezone.utc),
    )


class Input(BaseModel):
    """
    Input
    """
    text: StrictStr
    tenant_id: Annotated[StrictStr, StringConstraints(to_lower=True)] = Field(
        ...,
        validation_alias="tenantId",
        serialization_alias="tenantId",
    )
    count: Annotated[StrictInt, BeforeValidator(whole_int)]
    __properties: ClassVar[List[str]] = ["text", "tenantId", "count"]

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
            "text": obj.get("text"),
            "tenantId": obj.get("tenantId"),
            "count": obj.get("count")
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
        text="",
        tenant_id="00000000-0000-0000-0000-000000000000",
        count=0,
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


async def FindArticlesByText(client: Client, input: Input) -> Output:
    x1 = client.rpc("find_articles_by_text_v1x0x0_xv2n4m74", {
        "p_text": input.text,
        "p_tenantId": input.tenant_id,
        "p_count": input.count,
    }).execute()

    return _validate_output(runtime.validate_schema(List[Validators.Check2], x1.data))
```
Imports: from .units.find_articles_by_text import FindArticlesByText; from __future__ import annotations; from datetime import datetime, timezone; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional; from pydantic import (; from primegraph_core import instant_text, instant_value, whole_int; from primegraph_dsldatabaseconnectorsupabaseconnector import runtime; from supabase import Client; from typing_extensions import Self; import pprint
Runtime helpers: validate_schema
##### operation.supabase.search (FindSimilarArticles (dsl-database-connector-supabase))
DSL:
```
FindSimilarArticles:
  kind: search
  target: dsl-database-entity-supabase.yaml#/Articles
  input:
    kind: internal
    schema:
      type: object
      required:
        - embedding
      properties:
        embedding:
          type: array
          items:
            type: number
  output:
    kind: internal
    schema:
      type: array
      items:
        type: object
        required:
          - id
          - title
        properties:
          id:
            type: string
            format: uuid
          title:
            type: string
  access: null
  index: byEmbedding
  query: ${input.embedding}
  where: null
  limit: '10'
  select:
    - id
    - title
```
TypeScript:
```
--- artifacts/sql/functions/find_similar_articles_v1x0x0_xv2n4m74.sql
create or replace function public.find_similar_articles_v1x0x0_xv2n4m74(
    p_embedding jsonb
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb := '[]'::jsonb;
begin
    select coalesce(jsonb_agg(x2.x3 order by x2.x4 asc), '[]'::jsonb)
    into x1
    from (
        select
            jsonb_build_object(
                'id', t.id,
                'title', t.title
            ) as x3,
            t.embedding <=> (p_embedding::text)::extensions.vector as x4
        from dsl_database_entity_supabase_database_v1x0x0.articles as t
        where true
        order by x4 asc
        limit 10
    ) as x2;

    return x1;
end;
$$;
--- src/connector/DslDatabaseConnectorSupabaseConnector/client/FindSimilarArticles.ts
import type { SupabaseClient } from '@supabase/supabase-js';
import { z } from 'zod';
import { runtime } from '../../../runtime/index.ts';

/**
 * @export
 * @interface Input
 */
interface Input {
  /**
   * @type {Array<number>}
   * @memberof Input
   */
  embedding: Array<number>;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'embedding': json['embedding'],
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
    'embedding': value['embedding'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({ embedding: z.array(z.number()) }).strict(),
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
    embedding: [],
  };
}

/**
 * @export
 */
type Output = Array<{ id: string; title: string }>;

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
  return (
    (json) as Array<any>
  ).map((v: any) => ((v2: any) => (v2 == null ? v2 : { 'id': ((v2['id']).toLowerCase()), 'title': v2['title'] }))(v));
}

function OutputToJSON(value?: Output | null): any {
  if (value == null) {
    return value;
  }
  return (
    (value) as Array<any>
  ).map((v: any) => ((v2: any) => (v2 == null ? v2 : { 'id': ((v2['id']).toLowerCase()), 'title': v2['title'] }))(v));
}

const schemaOfOutput: import('zod').ZodType = z.lazy(() =>
  z.array(z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    title: z.string(),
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

  const x1 = await client.rpc('find_similar_articles_v1x0x0_xv2n4m74', {
    p_embedding: x0.embedding,
  });

  if (x1.error !== null) {
    throw x1.error;
  }

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1.data, '$'));
}

export { unit as FindSimilarArticles };
--- src/connector/DslDatabaseConnectorSupabaseConnector/client/index.ts
export * from './FindSimilarArticles.ts';
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/FindSimilarArticles.ts
import type { SupabaseClient } from '@supabase/supabase-js';
import { z } from 'zod';
import { runtime } from '../../../runtime/index.ts';

/**
 * @export
 * @interface Input
 */
interface Input {
  /**
   * @type {Array<number>}
   * @memberof Input
   */
  embedding: Array<number>;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'embedding': json['embedding'],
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
    'embedding': value['embedding'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({ embedding: z.array(z.number()) }).strict(),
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
    embedding: [],
  };
}

/**
 * @export
 */
type Output = Array<{ id: string; title: string }>;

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
  return (
    (json) as Array<any>
  ).map((v: any) => ((v2: any) => (v2 == null ? v2 : { 'id': ((v2['id']).toLowerCase()), 'title': v2['title'] }))(v));
}

function OutputToJSON(value?: Output | null): any {
  if (value == null) {
    return value;
  }
  return (
    (value) as Array<any>
  ).map((v: any) => ((v2: any) => (v2 == null ? v2 : { 'id': ((v2['id']).toLowerCase()), 'title': v2['title'] }))(v));
}

const schemaOfOutput: import('zod').ZodType = z.lazy(() =>
  z.array(z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    title: z.string(),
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

  const x1 = await client.rpc('find_similar_articles_v1x0x0_xv2n4m74', {
    p_embedding: x0.embedding,
  });

  if (x1.error !== null) {
    throw x1.error;
  }

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1.data, '$'));
}

export { unit as FindSimilarArticles };
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/index.ts
export * from './FindSimilarArticles.ts';
```
Imports: import type { SupabaseClient } from '@supabase/supabase-js';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';
Runtime helpers: validateSchema
Kotlin:
```
--- artifacts/sql/functions/find_similar_articles_v1x0x0_xv2n4m74.sql
create or replace function public.find_similar_articles_v1x0x0_xv2n4m74(
    p_embedding jsonb
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb := '[]'::jsonb;
begin
    select coalesce(jsonb_agg(x2.x3 order by x2.x4 asc), '[]'::jsonb)
    into x1
    from (
        select
            jsonb_build_object(
                'id', t.id,
                'title', t.title
            ) as x3,
            t.embedding <=> (p_embedding::text)::extensions.vector as x4
        from dsl_database_entity_supabase_database_v1x0x0.articles as t
        where true
        order by x4 asc
        limit 10
    ) as x2;

    return x1;
end;
$$;
--- src/main/kotlin/connector/DslDatabaseConnectorSupabaseConnector/FindSimilarArticles.kt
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

object FindSimilarArticles {
    /**
     * 
     *
     * @param embedding
     */
    @Serializable

    data class Input (

        @SerialName(value = "embedding")
        val embedding: kotlin.collections.List<kotlin.Double>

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
    internal fun zeroInput(): Input = Input(embedding = emptyList())

    @JvmInline
    value class Output(val value: List<Schemas.Schema1>)

    object Schemas {
        /**
         * 
         *
         * @param id
         * @param title
         */
        @Serializable

        data class Schema1 (

            @Contextual @SerialName(value = "id")
            val id: java.util.UUID,

            @SerialName(value = "title")
            val title: kotlin.String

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
        internal fun zeroSchema1(): Schema1 = Schema1(id = java.util.UUID(0L, 0L), title = "")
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
            if (!value.containsKey("id")) {
                fail("$path/id", "required", "absent")
            }
            if (!value.containsKey("title")) {
                fail("$path/title", "required", "absent")
            }
            value["id"]?.let { check3(it, "$path/id") }
            value["title"]?.let { check4(it, "$path/title") }
            for (key in value.keys) {
                if (key !in setOf("id", "title")) {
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
            "find_similar_articles_v1x0x0_xv2n4m74",
            JsonObject(
                mapOf(
                    "p_embedding" to (x1["embedding"] ?: JsonNull),
                ),
            ),
        ).decodeAs<JsonElement>()

        return outputOf(x2)
    }
}
```
Imports: import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import io.github.jan.supabase.SupabaseClient; import io.github.jan.supabase.postgrest.postgrest; import io.github.jan.supabase.postgrest.rpc; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.encodeToJsonElement; import kotlinx.serialization.json.jsonObject
Runtime helpers: DslError, DslThrow, integralJson, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorSupabaseConnector/FindSimilarArticles.swift
import Foundation
import PrimeGraphCore
import Runtime
import Supabase

public enum FindSimilarArticles {
    public struct Input: Codable, Hashable, Sendable {

        public var embedding: [Double]

        public init(embedding: [Double]) {
            self.embedding = embedding
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case embedding
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(embedding, forKey: .embedding)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            embedding: []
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

            public var id: UUID
            public var title: String

            public init(id: UUID, title: String) {
                self.id = id
                self.title = title
            }

            public enum CodingKeys: String, CodingKey, CaseIterable {
                case id
                case title
            }

            // Encodable protocol methods

            public func encode(to encoder: Encoder) throws {
                var container = encoder.container(keyedBy: CodingKeys.self)
                try container.encode(id.uuidString.lowercased(), forKey: .id)
                try container.encode(title, forKey: .title)
            }
        }

        /// The zero value of Schema1: every required field at the zero of its own type, every
        /// optional field absent.
        public static func Schema1Zero() -> Schema1 {
            return Schema1(
                id: UUID(uuid: (0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0)),
                title: ""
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
            if x1["id"] == nil {
                throw Runtime.validationError(
                    path: path + "/id",
                    expected: "required property",
                    actual: "missing"
                )
            }
            if x1["title"] == nil {
                throw Runtime.validationError(
                    path: path + "/title",
                    expected: "required property",
                    actual: "missing"
                )
            }
            for (x2, _) in x1 where !["id", "title"].contains(x2) {
                throw Runtime.validationError(
                    path: path + "/" + x2,
                    expected: "no additional properties",
                    actual: "unexpected property"
                )
            }
            if let x3 = x1["id"] {
                try check3(x3, path + "/id")
            }
            if let x4 = x1["title"] {
                try check4(x4, path + "/title")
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
            "p_embedding": x1["embedding"] ?? NSNull(),
        ]

        let x3 = try await client.rpc(
            "find_similar_articles_v1x0x0_xv2n4m74",
            params: AnyCodable(x2)
        ).execute().data

        let x4 = try JSONSerialization.jsonObject(with: x3, options: [.fragmentsAllowed])

        return try outputOf(x4)
    }
}
--- artifacts/sql/functions/find_similar_articles_v1x0x0_xv2n4m74.sql
create or replace function public.find_similar_articles_v1x0x0_xv2n4m74(
    p_embedding jsonb
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb := '[]'::jsonb;
begin
    select coalesce(jsonb_agg(x2.x3 order by x2.x4 asc), '[]'::jsonb)
    into x1
    from (
        select
            jsonb_build_object(
                'id', t.id,
                'title', t.title
            ) as x3,
            t.embedding <=> (p_embedding::text)::extensions.vector as x4
        from dsl_database_entity_supabase_database_v1x0x0.articles as t
        where true
        order by x4 asc
        limit 10
    ) as x2;

    return x1;
end;
$$;
```
Imports: import Foundation; import PrimeGraphCore; import Runtime; import Supabase
Runtime helpers: jsonCanonical, jsonDecoder, jsonEncoder, jsonTypeName, matchesFormat, validationError
Python:
```
--- artifacts/sql/functions/find_similar_articles_v1x0x0_xv2n4m74.sql
create or replace function public.find_similar_articles_v1x0x0_xv2n4m74(
    p_embedding jsonb
)
returns jsonb
language plpgsql
security invoker
as $$
declare
    x1 jsonb := '[]'::jsonb;
begin
    select coalesce(jsonb_agg(x2.x3 order by x2.x4 asc), '[]'::jsonb)
    into x1
    from (
        select
            jsonb_build_object(
                'id', t.id,
                'title', t.title
            ) as x3,
            t.embedding <=> (p_embedding::text)::extensions.vector as x4
        from dsl_database_entity_supabase_database_v1x0x0.articles as t
        where true
        order by x4 asc
        limit 10
    ) as x2;

    return x1;
end;
$$;
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/__init__.py
from .units.find_similar_articles import FindSimilarArticles
...
    'FindSimilarArticles',
--- src/connector/DslDatabaseConnectorSupabaseConnector/server/units/find_similar_articles.py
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

__all__ = ['FindSimilarArticles']


class Schemas:
    class Schema1(BaseModel):
        """
        Schema1
        """
        id: Annotated[StrictStr, StringConstraints(to_lower=True)]
        title: StrictStr
        __properties: ClassVar[List[str]] = ["id", "title"]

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
                "id": obj.get("id"),
                "title": obj.get("title")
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
        id: Annotated[
            Annotated[StrictStr, StringConstraints(to_lower=True)],
            Field(pattern=r'^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$'),
        ]
        title: StrictStr


def _zero_schema1() -> Schemas.Schema1:
    """The zero value of Schemas.Schema1.

    Every required field at the zero of its own type, every optional field
    absent.
    """
    return Schemas.Schema1(
        id="00000000-0000-0000-0000-000000000000",
        title="",
    )


class Input(BaseModel):
    """
    Input
    """
    embedding: List[StrictFloat]
    __properties: ClassVar[List[str]] = ["embedding"]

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
            "embedding": obj.get("embedding")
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
        embedding=[],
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


async def FindSimilarArticles(client: Client, input: Input) -> Output:
    x1 = client.rpc("find_similar_articles_v1x0x0_xv2n4m74", {
        "p_embedding": input.embedding,
    }).execute()

    return _validate_output(runtime.validate_schema(List[Validators.Check2], x1.data))
```
Imports: from .units.find_similar_articles import FindSimilarArticles; from __future__ import annotations; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional; from pydantic import (; from primegraph_dsldatabaseconnectorsupabaseconnector import runtime; from supabase import Client; from typing_extensions import Self; import pprint
Runtime helpers: validate_schema

#### Rules the validators hold it to
- Refused with "search needs a store with search or vector indexes (Supabase, Convex)": Only Supabase and Convex rank rows by an index. On this store list rows with a `select`; the store is fixed at creation.
- Refused with "index "byStatus" of "Articles" is a btree index; a search ranks by one of its search or vector indexes: byBodyText, byEmbedding": Name one of the search or vector indexes the message lists. With none declared, add one to the entity in its database graph.
- Refused with "the query vector of index "byEmbedding" has 1536 numbers, not 3": A literal query vector holds exactly as many numbers as the index has dimensions. Pass the embedding through an input field, or write every number.
- Refused with "convex returns 1 to 256 rows from a vector search, not 500": Set `limit` between 1 and 256.
- Refused with "convex filters a vector search by equalities joined by or only": A Convex search filters with `eq` conditions only, alone or under one group: `and` for a text search, `or` for a vector search. Drop every other operator and group.
- Refused with "convex filters a search by the filter fields of index "byEmbedding" alone (status), not "authorId"": Filter only by the fields the message lists, or add the field to the index's `filterFields` in the database graph.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/database/billing-store.yaml at Articles.indexes.0:
```yaml
name: byBodyText
kind: search
fields:
  - field: body
    dir: asc
unique: false
driver:
  store: supabase
  method: gin
  where: null
```

Supabase runs every operation kind.
