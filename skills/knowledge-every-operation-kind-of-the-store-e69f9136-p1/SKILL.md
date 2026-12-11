---
name: knowledge-every-operation-kind-of-the-store-e69f9136-p1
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
##### operation.convex.search (FindDocumentsByText (dsl-database-connector-convex))
DSL:
```
FindDocumentsByText:
  kind: search
  target: dsl-database-entity-convex.yaml#/Documents
  input:
    kind: internal
    schema:
      type: object
      required:
        - text
        - count
      properties:
        text:
          type: string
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
          - status
        properties:
          id:
            type: string
            format: uuid
          title:
            type: string
          status:
            type: string
            enum:
              - draft
              - review
              - published
  access: null
  index: byBodyText
  query: ${input.text}
  where:
    and:
      - field: status
        op: eq
        value: '"published"'
  limit: ${input.count}
  select:
    - id
    - title
    - status
```
TypeScript:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_findDocumentsByText from "../pgUXjbQD6/V1x0x0/findDocumentsByText.js";
...
  "pgUXjbQD6/V1x0x0/findDocumentsByText": typeof pgUXjbQD6_V1x0x0_findDocumentsByText;
--- artifacts/convex/pgUXjbQD6/V1x0x0/findDocumentsByText.ts
import { v } from 'convex/values';
import type { Doc } from '../../_generated/dataModel';
import { query } from '../../_generated/server';

export const findDocumentsByText = query({
  args: {
    text: v.string(),
    count: v.int64(),
  },
  handler: async (ctx, args) => {
    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    const x2: Doc<'documentsV1x0x0Xbd7Ce2B'>[] = [];
    const x10 = ctx.db
      .query('documentsV1x0x0Xbd7Ce2B')
      .withSearchIndex('byBodyText', (q) =>
        q.search('body', args.text).eq('status', 'published')
      );

    for await (const x11 of x10) {
      if (x2.length >= Number(args.count)) {
        break;
      }

      const x12 = await ctx.db
        .query('authorsV1x0x0Xbd7Ce2B')
        .filter((q) => q.and(q.eq(q.field('id'), x11.authorId), q.eq(q.field('userId'), x0)))
        .first();

      if (((x11.status === 'published') || x12 !== null)) {
        x2.push(x11);
      }
    }

    return x2.map((x3) => ({
      id: x3.id,
      title: x3.title,
      status: x3.status,
    }));
  },
});
--- src/connector/DslDatabaseConnectorConvexConnector/client/FindDocumentsByText.ts
import type { ConvexClient } from 'convex/browser';
import { makeFunctionReference } from 'convex/server';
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
  text: string;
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
    'count': value['count'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({ text: z.string(), count: z.number().int() }).strict(),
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
    count: 0,
  };
}

/**
 * @export
 */
type Output = Array<{ id: string; title: string; status: 'draft' | 'review' | 'published' }>;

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
  return json;
}

function OutputToJSON(value?: Output | null): any {
  if (value == null) {
    return value;
  }
  return value;
}

const schemaOfOutput: import('zod').ZodType = z.lazy(() =>
  z.array(z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    title: z.string(),
    status: z.enum(["draft", "review", "published"]),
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

export async function FindDocumentsByText(client: ConvexClient, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await client.query(
    makeFunctionReference<'query'>('pgUXjbQD6/V1x0x0/findDocumentsByText:findDocumentsByText'),
    {
      text: x0.text,
      count: x0.count,
    },
  );

  return OutputValidate(x1);
}
--- src/connector/DslDatabaseConnectorConvexConnector/client/index.ts
export * from './FindDocumentsByText.ts';
--- src/connector/DslDatabaseConnectorConvexConnector/server/FindDocumentsByText.ts
import type { Runner } from '../runner.ts';
import { makeFunctionReference } from 'convex/server';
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
  text: string;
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
    'count': value['count'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({ text: z.string(), count: z.number().int() }).strict(),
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
    count: 0,
  };
}

/**
 * @export
 */
type Output = Array<{ id: string; title: string; status: 'draft' | 'review' | 'published' }>;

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
  return json;
}

function OutputToJSON(value?: Output | null): any {
  if (value == null) {
    return value;
  }
  return value;
}

const schemaOfOutput: import('zod').ZodType = z.lazy(() =>
  z.array(z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    title: z.string(),
    status: z.enum(["draft", "review", "published"]),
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

export async function FindDocumentsByText(runner: Runner, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await runner.query(
    makeFunctionReference<'query'>('pgUXjbQD6/V1x0x0/findDocumentsByText:findDocumentsByText'),
    {
      text: x0.text,
      count: x0.count,
    },
  );

  return OutputValidate(x1);
}
--- src/connector/DslDatabaseConnectorConvexConnector/server/index.ts
export * from './FindDocumentsByText.ts';
--- src/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_findDocumentsByText from "../pgUXjbQD6/V1x0x0/findDocumentsByText.js";
...
  "pgUXjbQD6/V1x0x0/findDocumentsByText": typeof pgUXjbQD6_V1x0x0_findDocumentsByText;
--- src/convex/pgUXjbQD6/V1x0x0/findDocumentsByText.ts
import { v } from 'convex/values';
import type { Doc } from '../../_generated/dataModel.ts';
import { query } from '../../_generated/server.ts';

export const findDocumentsByText = query({
  args: {
    text: v.string(),
    count: v.int64(),
  },
  handler: async (ctx, args) => {
    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    const x2: Doc<'documentsV1x0x0Xbd7Ce2B'>[] = [];
    const x10 = ctx.db
      .query('documentsV1x0x0Xbd7Ce2B')
      .withSearchIndex('byBodyText', (q) =>
        q.search('body', args.text).eq('status', 'published')
      );

    for await (const x11 of x10) {
      if (x2.length >= Number(args.count)) {
        break;
      }

      const x12 = await ctx.db
        .query('authorsV1x0x0Xbd7Ce2B')
        .filter((q) => q.and(q.eq(q.field('id'), x11.authorId), q.eq(q.field('userId'), x0)))
        .first();

      if (((x11.status === 'published') || x12 !== null)) {
        x2.push(x11);
      }
    }

    return x2.map((x3) => ({
      id: x3.id,
      title: x3.title,
      status: x3.status,
    }));
  },
});
```
Imports: import type * as pgUXjbQD6_V1x0x0_findDocumentsByText from "../pgUXjbQD6/V1x0x0/findDocumentsByText.js";; import { v } from 'convex/values';; import type { Doc } from '../../_generated/dataModel';; import { query } from '../../_generated/server';; import type { ConvexClient } from 'convex/browser';; import { makeFunctionReference } from 'convex/server';; import { z } from 'zod';; import type { Runner } from '../runner.ts';; import type { Doc } from '../../_generated/dataModel.ts';; import { query } from '../../_generated/server.ts';
Kotlin:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_findDocumentsByText from "../pgUXjbQD6/V1x0x0/findDocumentsByText.js";
...
  "pgUXjbQD6/V1x0x0/findDocumentsByText": typeof pgUXjbQD6_V1x0x0_findDocumentsByText;
--- artifacts/convex/pgUXjbQD6/V1x0x0/findDocumentsByText.ts
import { v } from 'convex/values';
import type { Doc } from '../../_generated/dataModel';
import { query } from '../../_generated/server';

export const findDocumentsByText = query({
  args: {
    text: v.string(),
    count: v.int64(),
  },
  handler: async (ctx, args) => {
    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    const x2: Doc<'documentsV1x0x0Xbd7Ce2B'>[] = [];
    const x10 = ctx.db
      .query('documentsV1x0x0Xbd7Ce2B')
      .withSearchIndex('byBodyText', (q) =>
        q.search('body', args.text).eq('status', 'published')
      );

    for await (const x11 of x10) {
      if (x2.length >= Number(args.count)) {
        break;
      }

      const x12 = await ctx.db
        .query('authorsV1x0x0Xbd7Ce2B')
        .filter((q) => q.and(q.eq(q.field('id'), x11.authorId), q.eq(q.field('userId'), x0)))
        .first();

      if (((x11.status === 'published') || x12 !== null)) {
        x2.push(x11);
      }
    }

    return x2.map((x3) => ({
      id: x3.id,
      title: x3.title,
      status: x3.status,
    }));
  },
});
--- src/main/kotlin/connector/DslDatabaseConnectorConvexConnector/FindDocumentsByText.kt
package com.github.primegraph.dsldatabaseconnectorconvexconnector.DslDatabaseConnectorConvexConnector.connector

import com.github.primegraph.core.runtime.*

import dev.convex.android.ConvexClient
import kotlinx.coroutines.flow.first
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
import kotlinx.serialization.json.jsonArray
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.longOrNull

object FindDocumentsByText {
    /**
     * 
     *
     * @param text
     * @param count
     */
    @Serializable

    data class Input (

        @SerialName(value = "text")
        val text: kotlin.String,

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
    internal fun zeroInput(): Input = Input(text = "", count = 0L)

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
            if (!value.containsKey("status")) {
                fail("$path/status", "required", "absent")
            }
            value["id"]?.let { check3(it, "$path/id") }
            value["title"]?.let { check4(it, "$path/title") }
            value["status"]?.let { check5(it, "$path/status") }
            for (key in value.keys) {
                if (key !in setOf("id", "title", "status")) {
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
            if (!matchesEnum(value, setOf("draft", "review", "published"))) {
                failEnum(path, setOf("draft", "review", "published"), kindOf(value))
            }
            if (value !is JsonPrimitive || !value.isString) {
                fail(path, "string", kindOf(value))
            }
        }

        private fun matchesEnum(
            value: JsonElement,
            allowed: kotlin.collections.Set<String>,
        ): Boolean =
            value is JsonPrimitive && value !is JsonNull && value.content in allowed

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

    private suspend fun queryOnce(
        client: ConvexClient,
        name: String,
        args: Map<String, Any?>,
    ): JsonElement = client.subscribe<JsonElement>(name, args).first().getOrThrow()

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

    private fun outputOf(value: JsonElement): List<Map<String, Any?>> {
        validateOutput(value)
        return value.jsonArray.map { x1 -> rowOf(x1) }
    }

    suspend operator fun invoke(client: ConvexClient, input: Input): List<Map<String, Any?>> {
        val x1 = ktJson.encodeToJsonElement(input).jsonObject

        val x0: Map<String, Any?> = mapOf(
            "text" to plainOf(x1.getValue("text")),
            "count" to plainOf(x1.getValue("count")),
        )

        val x2 = queryOnce(
            client,
            "pgUXjbQD6/V1x0x0/findDocumentsByText:findDocumentsByText",
            x0,
        )

        return outputOf(x2)
    }
}
```
Imports: import type * as pgUXjbQD6_V1x0x0_findDocumentsByText from "../pgUXjbQD6/V1x0x0/findDocumentsByText.js";; import { v } from 'convex/values';; import type { Doc } from '../../_generated/dataModel';; import { query } from '../../_generated/server';; import com.github.primegraph.core.runtime.*; import dev.convex.android.ConvexClient; import kotlinx.coroutines.flow.first; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.encodeToJsonElement; import kotlinx.serialization.json.jsonArray; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.longOrNull
Swift:
```
--- Sources/Connector/DslDatabaseConnectorConvexConnector/FindDocumentsByText.swift
import Combine
import ConvexMobile
import Foundation
import PrimeGraphCore
import Runtime

public enum FindDocumentsByText {
    public struct Input: Codable, Hashable, Sendable {

        public var text: String
        public var count: Int64

        public init(text: String, count: Int64) {
            self.text = text
            self.count = count
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case text
            case count
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(text, forKey: .text)
            try container.encode(count, forKey: .count)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            text: "",
            count: 0
        )
    }

    public typealias Output = [[String: AnyCodable]]

    /// The zero value of Output: every required field at the zero of its own type, every
    /// optional field absent.
    public static func OutputZero() -> Output {
        return []
    }

    private static func OutputValidate(_ value: Any?, _ path: String) throws {
        guard let x1 = value as? [Any] else {
            throw Runtime.validationError(
                path: path,
                expected: "array",
                actual: Runtime.jsonTypeName(value)
            )
        }
        for (x2, x3) in x1.enumerated() {
            try OutputValidate1(x3, path + "/" + String(x2))
        }
    }

    private static func OutputValidate1(_ value: Any?, _ path: String) throws {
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
        if x1["status"] == nil {
            throw Runtime.validationError(
                path: path + "/status",
                expected: "required property",
                actual: "missing"
            )
        }
        for (x2, _) in x1 where !["id", "title", "status"].contains(x2) {
            throw Runtime.validationError(
                path: path + "/" + x2,
                expected: "no additional properties",
                actual: "unexpected property"
            )
        }
        if let x3 = x1["id"] {
            try OutputValidate11(x3, path + "/id")
        }
        if let x4 = x1["title"] {
            try OutputValidate12(x4, path + "/title")
        }
        if let x5 = x1["status"] {
            try OutputValidate13(x5, path + "/status")
        }
    }

    private static func OutputValidate11(_ value: Any?, _ path: String) throws {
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

    private static func OutputValidate12(_ value: Any?, _ path: String) throws {
        guard (value as? String) != nil else {
            throw Runtime.validationError(
                path: path,
                expected: "string",
                actual: Runtime.jsonTypeName(value)
            )
        }
    }

    private static func OutputValidate13(_ value: Any?, _ path: String) throws {
        guard Runtime.jsonInEnum(value, ["s:draft", "s:review", "s:published"]) else {
            throw Runtime.validationError(
                path: path,
                expected: Runtime.expectedOneOf(["\"draft\"", "\"review\"", "\"published\""]),
                actual: Runtime.jsonCanonical(value)
            )
        }
    }

    private static func convexArg(_ value: Any?) -> ConvexEncodable? {
        if let x1 = value as? String {
            return x1
        }

        if let x2 = value as? Bool {
            return x2
        }

        if let x3 = value as? Int64 {
            return x3
        }

        if let x4 = value as? Double {
            return x4
        }

        return nil
    }

    private static func queryOnce(
        _ client: ConvexClient,
        _ name: String,
        _ args: [String: ConvexEncodable?]
    ) async throws -> AnyCodable {
        let x1 = client.subscribe(to: name, with: args, yielding: AnyCodable.self)

        for try await x2 in x1.values {
            return x2
        }

        throw DslError(code: "NO_RESULT", payload: "the deployment published no value")
    }

    private static func outputOf(_ value: Any?) throws -> Output {
        try OutputValidate(value, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: value as Any,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(client: ConvexClient, input: Input) async throws -> Output {
        let x0 = try Runtime.jsonEncoder().encode(input)
        let x1 = (try JSONSerialization.jsonObject(with: x0) as? [String: Any]) ?? [:]

        let x2: [String: ConvexEncodable?] = [
            "text": convexArg(x1["text"]),
            "count": convexArg(x1["count"]),
        ]

        let x3 = try await queryOnce(
            client,
            "pgUXjbQD6/V1x0x0/findDocumentsByText:findDocumentsByText",
            x2
        )

        let x4 = try JSONSerialization.jsonObject(
            with: try Runtime.jsonEncoder().encode(x3),
            options: [.fragmentsAllowed]
        )

        return try outputOf(x4)
    }
}
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_findDocumentsByText from "../pgUXjbQD6/V1x0x0/findDocumentsByText.js";
...
  "pgUXjbQD6/V1x0x0/findDocumentsByText": typeof pgUXjbQD6_V1x0x0_findDocumentsByText;
--- artifacts/convex/pgUXjbQD6/V1x0x0/findDocumentsByText.ts
import { v } from 'convex/values';
import type { Doc } from '../../_generated/dataModel';
import { query } from '../../_generated/server';

export const findDocumentsByText = query({
  args: {
    text: v.string(),
    count: v.int64(),
  },
  handler: async (ctx, args) => {
    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    const x2: Doc<'documentsV1x0x0Xbd7Ce2B'>[] = [];
    const x10 = ctx.db
      .query('documentsV1x0x0Xbd7Ce2B')
      .withSearchIndex('byBodyText', (q) =>
        q.search('body', args.text).eq('status', 'published')
      );

    for await (const x11 of x10) {
      if (x2.length >= Number(args.count)) {
        break;
      }

      const x12 = await ctx.db
        .query('authorsV1x0x0Xbd7Ce2B')
        .filter((q) => q.and(q.eq(q.field('id'), x11.authorId), q.eq(q.field('userId'), x0)))
        .first();

      if (((x11.status === 'published') || x12 !== null)) {
        x2.push(x11);
      }
    }

    return x2.map((x3) => ({
      id: x3.id,
      title: x3.title,
      status: x3.status,
    }));
  },
});
```
Imports: import Combine; import ConvexMobile; import Foundation; import PrimeGraphCore; import Runtime; import type * as pgUXjbQD6_V1x0x0_findDocumentsByText from "../pgUXjbQD6/V1x0x0/findDocumentsByText.js";; import { v } from 'convex/values';; import type { Doc } from '../../_generated/dataModel';; import { query } from '../../_generated/server';
Runtime helpers: expectedOneOf, jsonCanonical, jsonDecoder, jsonEncoder, jsonInEnum, jsonTypeName, matchesFormat, validationError
Python:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_findDocumentsByText from "../pgUXjbQD6/V1x0x0/findDocumentsByText.js";
...
  "pgUXjbQD6/V1x0x0/findDocumentsByText": typeof pgUXjbQD6_V1x0x0_findDocumentsByText;
--- artifacts/convex/pgUXjbQD6/V1x0x0/findDocumentsByText.ts
import { v } from 'convex/values';
import type { Doc } from '../../_generated/dataModel';
import { query } from '../../_generated/server';

export const findDocumentsByText = query({
  args: {
    text: v.string(),
    count: v.int64(),
  },
  handler: async (ctx, args) => {
    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    const x2: Doc<'documentsV1x0x0Xbd7Ce2B'>[] = [];
    const x10 = ctx.db
      .query('documentsV1x0x0Xbd7Ce2B')
      .withSearchIndex('byBodyText', (q) =>
        q.search('body', args.text).eq('status', 'published')
      );

    for await (const x11 of x10) {
      if (x2.length >= Number(args.count)) {
        break;
      }

      const x12 = await ctx.db
        .query('authorsV1x0x0Xbd7Ce2B')
        .filter((q) => q.and(q.eq(q.field('id'), x11.authorId), q.eq(q.field('userId'), x0)))
        .first();

      if (((x11.status === 'published') || x12 !== null)) {
        x2.push(x11);
      }
    }

    return x2.map((x3) => ({
      id: x3.id,
      title: x3.title,
      status: x3.status,
    }));
  },
});
--- src/connector/DslDatabaseConnectorConvexConnector/server/__init__.py
from .find_documents_by_text import FindDocumentsByText
...
    'FindDocumentsByText',
--- src/connector/DslDatabaseConnectorConvexConnector/server/find_documents_by_text.py
from __future__ import annotations

import json

from typing import Annotated, Any, ClassVar, Dict, List, Optional, Set

from pydantic import BaseModel, BeforeValidator, ConfigDict, StrictInt, StrictStr, TypeAdapter

from convex import ConvexClient
from primegraph_core import whole_int
from typing_extensions import Self
import pprint

__all__ = ['FindDocumentsByText']


class Input(BaseModel):
    """
    Input
    """
    text: StrictStr
    count: Annotated[StrictInt, BeforeValidator(whole_int)]
    __properties: ClassVar[List[str]] = ["text", "count"]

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
            "text": obj.get("text"),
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
        count=0,
    )


Output = List[Dict[str, Any]]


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


async def FindDocumentsByText(client: ConvexClient, input: Input) -> Output:
    x1 = client.query(
        "pgUXjbQD6/V1x0x0/findDocumentsByText:findDocumentsByText",
        {
            "text": input.text,
            "count": input.count,
        },
    )

    return _validate_output(x1)
```
Imports: import type * as pgUXjbQD6_V1x0x0_findDocumentsByText from "../pgUXjbQD6/V1x0x0/findDocumentsByText.js";; import { v } from 'convex/values';; import type { Doc } from '../../_generated/dataModel';; import { query } from '../../_generated/server';; from .find_documents_by_text import FindDocumentsByText; from __future__ import annotations; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional, Set; from pydantic import BaseModel, BeforeValidator, ConfigDict, StrictInt, StrictStr, TypeAdapter; from convex import ConvexClient; from primegraph_core import whole_int; from typing_extensions import Self; import pprint
##### operation.convex.search (FindSimilarDocuments (dsl-database-connector-convex))
DSL:
```
FindSimilarDocuments:
  kind: search
  target: dsl-database-entity-convex.yaml#/Documents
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
  where:
    or:
      - field: status
        op: eq
        value: '"review"'
      - field: status
        op: eq
        value: '"published"'
  limit: '16'
  select:
    - id
    - title
```
TypeScript:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_findSimilarDocuments from "../pgUXjbQD6/V1x0x0/findSimilarDocuments.js";
...
  "pgUXjbQD6/V1x0x0/findSimilarDocuments": typeof pgUXjbQD6_V1x0x0_findSimilarDocuments;
--- artifacts/convex/pgUXjbQD6/V1x0x0/findSimilarDocuments.ts
import { v } from 'convex/values';
import { internal } from '../../_generated/api';
import type { Doc } from '../../_generated/dataModel';
import { action, internalQuery } from '../../_generated/server';

export const findSimilarDocumentsRows = internalQuery({
  args: {
    input: v.object({
      embedding: v.array(v.float64()),
    }),
    ids: v.array(v.id('documentsV1x0x0Xbd7Ce2B')),
  },
  handler: async (ctx, { input: args, ids }) => {
    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    const x2: Doc<'documentsV1x0x0Xbd7Ce2B'>[] = [];

    for (const x10 of ids) {
      const x11 = await ctx.db.get('documentsV1x0x0Xbd7Ce2B', x10);

      if (x11 === null) {
        continue;
      }

      const x12 = await ctx.db
        .query('authorsV1x0x0Xbd7Ce2B')
        .filter((q) => q.and(q.eq(q.field('id'), x11.authorId), q.eq(q.field('userId'), x0)))
        .first();

      if (((x11.status === 'published') || x12 !== null)) {
        x2.push(x11);
      }
    }

    return x2;
  },
});

export const findSimilarDocuments = action({
  args: {
    embedding: v.array(v.float64()),
  },
  handler: async (ctx, args) => {
    const x2 = await ctx.vectorSearch('documentsV1x0x0Xbd7Ce2B', 'byEmbedding', {
      vector: args.embedding,
      limit: Number(16),
      filter: (q) => q.or(q.eq('status', 'review'), q.eq('status', 'published')),
    });

    const x3: Doc<'documentsV1x0x0Xbd7Ce2B'>[] = await ctx.runQuery(
      internal.pgUXjbQD6.V1x0x0.findSimilarDocuments.findSimilarDocumentsRows,
      {
        input: args,
        ids: x2.map((x4) => x4._id),
      },
    );

    return x3.map((x4) => ({
      id: x4.id,
      title: x4.title,
    }));
  },
});
--- src/connector/DslDatabaseConnectorConvexConnector/client/FindSimilarDocuments.ts
import type { ConvexClient } from 'convex/browser';
import { makeFunctionReference } from 'convex/server';
import { z } from 'zod';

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
  return json;
}

function OutputToJSON(value?: Output | null): any {
  if (value == null) {
    return value;
  }
  return value;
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

export async function FindSimilarDocuments(client: ConvexClient, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await client.action(
    makeFunctionReference<'action'>('pgUXjbQD6/V1x0x0/findSimilarDocuments:findSimilarDocuments'),
    {
      embedding: x0.embedding,
    },
  );

  return OutputValidate(x1);
}
--- src/connector/DslDatabaseConnectorConvexConnector/client/index.ts
export * from './FindSimilarDocuments.ts';
--- src/connector/DslDatabaseConnectorConvexConnector/runner.ts
  action(ref: FunctionReference<'action'>, args: Record<string, unknown>): Promise<unknown>;
...
    action: (ref, args) => client.action(ref, args),
--- src/connector/DslDatabaseConnectorConvexConnector/server/FindSimilarDocuments.ts
import type { Runner } from '../runner.ts';
import { makeFunctionReference } from 'convex/server';
import { z } from 'zod';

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
  return json;
}

function OutputToJSON(value?: Output | null): any {
  if (value == null) {
    return value;
  }
  return value;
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

export async function FindSimilarDocuments(runner: Runner, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await runner.action(
    makeFunctionReference<'action'>('pgUXjbQD6/V1x0x0/findSimilarDocuments:findSimilarDocuments'),
    {
      embedding: x0.embedding,
    },
  );

  return OutputValidate(x1);
}
--- src/connector/DslDatabaseConnectorConvexConnector/server/index.ts
export * from './FindSimilarDocuments.ts';
--- src/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_findSimilarDocuments from "../pgUXjbQD6/V1x0x0/findSimilarDocuments.js";
...
  "pgUXjbQD6/V1x0x0/findSimilarDocuments": typeof pgUXjbQD6_V1x0x0_findSimilarDocuments;
--- src/convex/pgUXjbQD6/V1x0x0/findSimilarDocuments.ts
import { v } from 'convex/values';
import { internal } from '../../_generated/api.ts';
import type { Doc } from '../../_generated/dataModel.ts';
import { action, internalQuery } from '../../_generated/server.ts';

export const findSimilarDocumentsRows = internalQuery({
  args: {
    input: v.object({
      embedding: v.array(v.float64()),
    }),
    ids: v.array(v.id('documentsV1x0x0Xbd7Ce2B')),
  },
  handler: async (ctx, { input: args, ids }) => {
    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    const x2: Doc<'documentsV1x0x0Xbd7Ce2B'>[] = [];

    for (const x10 of ids) {
      const x11 = await ctx.db.get('documentsV1x0x0Xbd7Ce2B', x10);

      if (x11 === null) {
        continue;
      }

      const x12 = await ctx.db
        .query('authorsV1x0x0Xbd7Ce2B')
        .filter((q) => q.and(q.eq(q.field('id'), x11.authorId), q.eq(q.field('userId'), x0)))
        .first();

      if (((x11.status === 'published') || x12 !== null)) {
        x2.push(x11);
      }
    }

    return x2;
  },
});

export const findSimilarDocuments = action({
  args: {
    embedding: v.array(v.float64()),
  },
  handler: async (ctx, args) => {
    const x2 = await ctx.vectorSearch('documentsV1x0x0Xbd7Ce2B', 'byEmbedding', {
      vector: args.embedding,
      limit: Number(16),
      filter: (q) => q.or(q.eq('status', 'review'), q.eq('status', 'published')),
    });

    const x3: Doc<'documentsV1x0x0Xbd7Ce2B'>[] = await ctx.runQuery(
      internal.pgUXjbQD6.V1x0x0.findSimilarDocuments.findSimilarDocumentsRows,
      {
        input: args,
        ids: x2.map((x4) => x4._id),
      },
    );

    return x3.map((x4) => ({
      id: x4.id,
      title: x4.title,
    }));
  },
});
```
Imports: import type * as pgUXjbQD6_V1x0x0_findSimilarDocuments from "../pgUXjbQD6/V1x0x0/findSimilarDocuments.js";; import { v } from 'convex/values';; import { internal } from '../../_generated/api';; import type { Doc } from '../../_generated/dataModel';; import { action, internalQuery } from '../../_generated/server';; import type { ConvexClient } from 'convex/browser';; import { makeFunctionReference } from 'convex/server';; import { z } from 'zod';; import type { FunctionReference } from 'convex/server';; import type { Runner } from '../runner.ts';; import { internal } from '../../_generated/api.ts';; import type { Doc } from '../../_generated/dataModel.ts';; import { action, internalQuery } from '../../_generated/server.ts';
Kotlin:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_findSimilarDocuments from "../pgUXjbQD6/V1x0x0/findSimilarDocuments.js";
...
  "pgUXjbQD6/V1x0x0/findSimilarDocuments": typeof pgUXjbQD6_V1x0x0_findSimilarDocuments;
--- artifacts/convex/pgUXjbQD6/V1x0x0/findSimilarDocuments.ts
import { v } from 'convex/values';
import { internal } from '../../_generated/api';
import type { Doc } from '../../_generated/dataModel';
import { action, internalQuery } from '../../_generated/server';

export const findSimilarDocumentsRows = internalQuery({
  args: {
    input: v.object({
      embedding: v.array(v.float64()),
    }),
    ids: v.array(v.id('documentsV1x0x0Xbd7Ce2B')),
  },
  handler: async (ctx, { input: args, ids }) => {
    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    const x2: Doc<'documentsV1x0x0Xbd7Ce2B'>[] = [];

    for (const x10 of ids) {
      const x11 = await ctx.db.get('documentsV1x0x0Xbd7Ce2B', x10);

      if (x11 === null) {
        continue;
      }

      const x12 = await ctx.db
        .query('authorsV1x0x0Xbd7Ce2B')
        .filter((q) => q.and(q.eq(q.field('id'), x11.authorId), q.eq(q.field('userId'), x0)))
        .first();

      if (((x11.status === 'published') || x12 !== null)) {
        x2.push(x11);
      }
    }

    return x2;
  },
});

export const findSimilarDocuments = action({
  args: {
    embedding: v.array(v.float64()),
  },
  handler: async (ctx, args) => {
    const x2 = await ctx.vectorSearch('documentsV1x0x0Xbd7Ce2B', 'byEmbedding', {
      vector: args.embedding,
      limit: Number(16),
      filter: (q) => q.or(q.eq('status', 'review'), q.eq('status', 'published')),
    });

    const x3: Doc<'documentsV1x0x0Xbd7Ce2B'>[] = await ctx.runQuery(
      internal.pgUXjbQD6.V1x0x0.findSimilarDocuments.findSimilarDocumentsRows,
      {
        input: args,
        ids: x2.map((x4) => x4._id),
      },
    );

    return x3.map((x4) => ({
      id: x4.id,
      title: x4.title,
    }));
  },
});
--- src/main/kotlin/connector/DslDatabaseConnectorConvexConnector/FindSimilarDocuments.kt
package com.github.primegraph.dsldatabaseconnectorconvexconnector.DslDatabaseConnectorConvexConnector.connector

import com.github.primegraph.core.runtime.*

import dev.convex.android.ConvexClient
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
import kotlinx.serialization.json.jsonArray
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.longOrNull

object FindSimilarDocuments {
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

    private fun outputOf(value: JsonElement): List<Map<String, Any?>> {
        validateOutput(value)
        return value.jsonArray.map { x1 -> rowOf(x1) }
    }

    suspend operator fun invoke(client: ConvexClient, input: Input): List<Map<String, Any?>> {
        val x1 = ktJson.encodeToJsonElement(input).jsonObject

        val x0: Map<String, Any?> = mapOf(
            "embedding" to plainOf(x1.getValue("embedding")),
        )

        val x2 = client.action<JsonElement>(
            "pgUXjbQD6/V1x0x0/findSimilarDocuments:findSimilarDocuments",
            x0,
        )

        return outputOf(x2)
    }
}
```
Imports: import type * as pgUXjbQD6_V1x0x0_findSimilarDocuments from "../pgUXjbQD6/V1x0x0/findSimilarDocuments.js";; import { v } from 'convex/values';; import { internal } from '../../_generated/api';; import type { Doc } from '../../_generated/dataModel';; import { action, internalQuery } from '../../_generated/server';; import com.github.primegraph.core.runtime.*; import dev.convex.android.ConvexClient; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.encodeToJsonElement; import kotlinx.serialization.json.jsonArray; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.longOrNull
Swift:
```
--- Sources/Connector/DslDatabaseConnectorConvexConnector/FindSimilarDocuments.swift
import ConvexMobile
import Foundation
import PrimeGraphCore
import Runtime

public enum FindSimilarDocuments {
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

    public typealias Output = [[String: AnyCodable]]

    /// The zero value of Output: every required field at the zero of its own type, every
    /// optional field absent.
    public static func OutputZero() -> Output {
        return []
    }

    private static func OutputValidate(_ value: Any?, _ path: String) throws {
        guard let x1 = value as? [Any] else {
            throw Runtime.validationError(
                path: path,
                expected: "array",
                actual: Runtime.jsonTypeName(value)
            )
        }
        for (x2, x3) in x1.enumerated() {
            try OutputValidate1(x3, path + "/" + String(x2))
        }
    }

    private static func OutputValidate1(_ value: Any?, _ path: String) throws {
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
            try OutputValidate11(x3, path + "/id")
        }
        if let x4 = x1["title"] {
            try OutputValidate12(x4, path + "/title")
        }
    }

    private static func OutputValidate11(_ value: Any?, _ path: String) throws {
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

    private static func OutputValidate12(_ value: Any?, _ path: String) throws {
        guard (value as? String) != nil else {
            throw Runtime.validationError(
                path: path,
                expected: "string",
                actual: Runtime.jsonTypeName(value)
            )
        }
    }

    private static func convexArg(_ value: Any?) -> ConvexEncodable? {
        if let x1 = value as? String {
            return x1
        }

        if let x2 = value as? Bool {
            return x2
        }

        if let x3 = value as? Int64 {
            return x3
        }

        if let x4 = value as? Double {
            return x4
        }

        return nil
    }

    private static func outputOf(_ value: Any?) throws -> Output {
        try OutputValidate(value, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: value as Any,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(client: ConvexClient, input: Input) async throws -> Output {
        let x0 = try Runtime.jsonEncoder().encode(input)
        let x1 = (try JSONSerialization.jsonObject(with: x0) as? [String: Any]) ?? [:]

        let x2: [String: ConvexEncodable?] = [
            "embedding": convexArg(x1["embedding"]),
        ]

        let x3: AnyCodable = try await client.action(
            "pgUXjbQD6/V1x0x0/findSimilarDocuments:findSimilarDocuments",
            with: x2
        )

        let x4 = try JSONSerialization.jsonObject(
            with: try Runtime.jsonEncoder().encode(x3),
            options: [.fragmentsAllowed]
        )

        return try outputOf(x4)
    }
}
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_findSimilarDocuments from "../pgUXjbQD6/V1x0x0/findSimilarDocuments.js";
...
  "pgUXjbQD6/V1x0x0/findSimilarDocuments": typeof pgUXjbQD6_V1x0x0_findSimilarDocuments;
--- artifacts/convex/pgUXjbQD6/V1x0x0/findSimilarDocuments.ts
import { v } from 'convex/values';
import { internal } from '../../_generated/api';
import type { Doc } from '../../_generated/dataModel';
import { action, internalQuery } from '../../_generated/server';

export const findSimilarDocumentsRows = internalQuery({
  args: {
    input: v.object({
      embedding: v.array(v.float64()),
    }),
    ids: v.array(v.id('documentsV1x0x0Xbd7Ce2B')),
  },
  handler: async (ctx, { input: args, ids }) => {
    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    const x2: Doc<'documentsV1x0x0Xbd7Ce2B'>[] = [];

    for (const x10 of ids) {
      const x11 = await ctx.db.get('documentsV1x0x0Xbd7Ce2B', x10);

      if (x11 === null) {
        continue;
      }

      const x12 = await ctx.db
        .query('authorsV1x0x0Xbd7Ce2B')
        .filter((q) => q.and(q.eq(q.field('id'), x11.authorId), q.eq(q.field('userId'), x0)))
        .first();

      if (((x11.status === 'published') || x12 !== null)) {
        x2.push(x11);
      }
    }

    return x2;
  },
});

export const findSimilarDocuments = action({
  args: {
    embedding: v.array(v.float64()),
  },
  handler: async (ctx, args) => {
    const x2 = await ctx.vectorSearch('documentsV1x0x0Xbd7Ce2B', 'byEmbedding', {
      vector: args.embedding,
      limit: Number(16),
      filter: (q) => q.or(q.eq('status', 'review'), q.eq('status', 'published')),
    });

    const x3: Doc<'documentsV1x0x0Xbd7Ce2B'>[] = await ctx.runQuery(
      internal.pgUXjbQD6.V1x0x0.findSimilarDocuments.findSimilarDocumentsRows,
      {
        input: args,
        ids: x2.map((x4) => x4._id),
      },
    );

    return x3.map((x4) => ({
      id: x4.id,
      title: x4.title,
    }));
  },
});
```
Imports: import ConvexMobile; import Foundation; import PrimeGraphCore; import Runtime; import type * as pgUXjbQD6_V1x0x0_findSimilarDocuments from "../pgUXjbQD6/V1x0x0/findSimilarDocuments.js";; import { v } from 'convex/values';; import { internal } from '../../_generated/api';; import type { Doc } from '../../_generated/dataModel';; import { action, internalQuery } from '../../_generated/server';
Runtime helpers: jsonCanonical, jsonDecoder, jsonEncoder, jsonTypeName, matchesFormat, validationError
Python:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_findSimilarDocuments from "../pgUXjbQD6/V1x0x0/findSimilarDocuments.js";
...
  "pgUXjbQD6/V1x0x0/findSimilarDocuments": typeof pgUXjbQD6_V1x0x0_findSimilarDocuments;
--- artifacts/convex/pgUXjbQD6/V1x0x0/findSimilarDocuments.ts
import { v } from 'convex/values';
import { internal } from '../../_generated/api';
import type { Doc } from '../../_generated/dataModel';
import { action, internalQuery } from '../../_generated/server';

export const findSimilarDocumentsRows = internalQuery({
  args: {
    input: v.object({
      embedding: v.array(v.float64()),
    }),
    ids: v.array(v.id('documentsV1x0x0Xbd7Ce2B')),
  },
  handler: async (ctx, { input: args, ids }) => {
    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    const x2: Doc<'documentsV1x0x0Xbd7Ce2B'>[] = [];

    for (const x10 of ids) {
      const x11 = await ctx.db.get('documentsV1x0x0Xbd7Ce2B', x10);

      if (x11 === null) {
        continue;
      }

      const x12 = await ctx.db
        .query('authorsV1x0x0Xbd7Ce2B')
        .filter((q) => q.and(q.eq(q.field('id'), x11.authorId), q.eq(q.field('userId'), x0)))
        .first();

      if (((x11.status === 'published') || x12 !== null)) {
        x2.push(x11);
      }
    }

    return x2;
  },
});

export const findSimilarDocuments = action({
  args: {
    embedding: v.array(v.float64()),
  },
  handler: async (ctx, args) => {
    const x2 = await ctx.vectorSearch('documentsV1x0x0Xbd7Ce2B', 'byEmbedding', {
      vector: args.embedding,
      limit: Number(16),
      filter: (q) => q.or(q.eq('status', 'review'), q.eq('status', 'published')),
    });

    const x3: Doc<'documentsV1x0x0Xbd7Ce2B'>[] = await ctx.runQuery(
      internal.pgUXjbQD6.V1x0x0.findSimilarDocuments.findSimilarDocumentsRows,
      {
        input: args,
        ids: x2.map((x4) => x4._id),
      },
    );

    return x3.map((x4) => ({
      id: x4.id,
      title: x4.title,
    }));
  },
});
--- src/connector/DslDatabaseConnectorConvexConnector/server/__init__.py
from .find_similar_documents import FindSimilarDocuments
...
    'FindSimilarDocuments',
--- src/connector/DslDatabaseConnectorConvexConnector/server/find_similar_documents.py
from __future__ import annotations

import json

from typing import Any, ClassVar, Dict, List, Optional, Set

from pydantic import BaseModel, ConfigDict, StrictFloat, TypeAdapter

from convex import ConvexClient
from typing_extensions import Self
import pprint

__all__ = ['FindSimilarDocuments']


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


Output = List[Dict[str, Any]]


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


async def FindSimilarDocuments(client: ConvexClient, input: Input) -> Output:
    x1 = client.action(
        "pgUXjbQD6/V1x0x0/findSimilarDocuments:findSimilarDocuments",
        {
            "embedding": input.embedding,
        },
    )

    return _validate_output(x1)
```
Imports: import type * as pgUXjbQD6_V1x0x0_findSimilarDocuments from "../pgUXjbQD6/V1x0x0/findSimilarDocuments.js";; import { v } from 'convex/values';; import { internal } from '../../_generated/api';; import type { Doc } from '../../_generated/dataModel';; import { action, internalQuery } from '../../_generated/server';; from .find_similar_documents import FindSimilarDocuments; from __future__ import annotations; import json; from typing import Any, ClassVar, Dict, List, Optional, Set; from pydantic import BaseModel, ConfigDict, StrictFloat, TypeAdapter; from convex import ConvexClient; from typing_extensions import Self; import pprint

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

Convex does not run `sql`: a connector on it never holds them.
