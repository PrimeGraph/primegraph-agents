---
name: knowledge-every-operation-kind-of-the-store-45b17208-p0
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
##### operation.convex.get (GetDocument (dsl-database-connector-convex))
DSL:
```
GetDocument:
  kind: get
  target: dsl-database-entity-convex.yaml#/Documents
  input:
    kind: internal
    schema:
      type: object
      required:
        - documentId
      properties:
        documentId:
          type: string
          format: uuid
  output:
    kind: internal
    schema:
      type: object
  access: null
  key: ${input.documentId}
  include:
    author:
      relation: authorId
      select:
        - id
        - displayName
      where: null
      order: []
      limit: null
```
TypeScript:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_getDocument from "../pgUXjbQD6/V1x0x0/getDocument.js";
...
  "pgUXjbQD6/V1x0x0/getDocument": typeof pgUXjbQD6_V1x0x0_getDocument;
--- artifacts/convex/pgUXjbQD6/V1x0x0/getDocument.ts
import { v } from 'convex/values';
import { query } from '../../_generated/server';

export const getDocument = query({
  args: {
    documentId: v.string(),
  },
  handler: async (ctx, args) => {
    args.documentId = args.documentId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    const x2 = await ctx.db
      .query('documentsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', args.documentId))
      .unique();

    if (x2 === null) {
      return null;
    }

    const x10 = await ctx.db
      .query('authorsV1x0x0Xbd7Ce2B')
      .filter((q) => q.and(q.eq(q.field('id'), x2.authorId), q.eq(q.field('userId'), x0)))
      .first();

    if (!(((x2.status === 'published') || x10 !== null))) {
      throw new Error('forbidden');
    }

    const x5 = await ctx.db
      .query('authorsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) =>
        q.eq('id', x2.authorId),
      )
      .unique();

    return {
      id: x2.id,
      authorId: x2.authorId,
      title: x2.title,
      body: x2.body,
      status: x2.status,
      revision: x2.revision,
      collaborators: x2.collaborators,
      embedding: x2.embedding,
      archivedAt: x2.archivedAt,
      updatedAt: x2.updatedAt,
      author: x5 === null
        ? null
        : {
          id: x5.id,
          displayName: x5.displayName,
        },
    };
  },
});
--- src/connector/DslDatabaseConnectorConvexConnector/client/GetDocument.ts
import type { ConvexClient } from 'convex/browser';
import { makeFunctionReference } from 'convex/server';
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
  documentId: string;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'documentId': ((json['documentId']).toLowerCase()),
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
    'documentId': ((value['documentId']).toLowerCase()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    documentId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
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
    documentId: "00000000-0000-0000-0000-000000000000",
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

async function unit(client: ConvexClient, input: Input): Promise<Output | null> {
  const x0 = InputToJSON(input);

  const x1 = await client.query(
    makeFunctionReference<'query'>('pgUXjbQD6/V1x0x0/getDocument:getDocument'),
    {
      documentId: x0.documentId,
    },
  );

  return x1 !== null && x1 !== undefined ? OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1, '$')) : null;
}

export { unit as GetDocument };
--- src/connector/DslDatabaseConnectorConvexConnector/client/index.ts
export * from './GetDocument.ts';
--- src/connector/DslDatabaseConnectorConvexConnector/server/GetDocument.ts
import type { Runner } from '../runner.ts';
import { makeFunctionReference } from 'convex/server';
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
  documentId: string;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'documentId': ((json['documentId']).toLowerCase()),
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
    'documentId': ((value['documentId']).toLowerCase()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    documentId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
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
    documentId: "00000000-0000-0000-0000-000000000000",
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

async function unit(runner: Runner, input: Input): Promise<Output | null> {
  const x0 = InputToJSON(input);

  const x1 = await runner.query(
    makeFunctionReference<'query'>('pgUXjbQD6/V1x0x0/getDocument:getDocument'),
    {
      documentId: x0.documentId,
    },
  );

  return x1 !== null && x1 !== undefined ? OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1, '$')) : null;
}

export { unit as GetDocument };
--- src/connector/DslDatabaseConnectorConvexConnector/server/index.ts
export * from './GetDocument.ts';
--- src/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_getDocument from "../pgUXjbQD6/V1x0x0/getDocument.js";
...
  "pgUXjbQD6/V1x0x0/getDocument": typeof pgUXjbQD6_V1x0x0_getDocument;
--- src/convex/pgUXjbQD6/V1x0x0/getDocument.ts
import { v } from 'convex/values';
import { query } from '../../_generated/server.ts';

export const getDocument = query({
  args: {
    documentId: v.string(),
  },
  handler: async (ctx, args) => {
    args.documentId = args.documentId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    const x2 = await ctx.db
      .query('documentsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', args.documentId))
      .unique();

    if (x2 === null) {
      return null;
    }

    const x10 = await ctx.db
      .query('authorsV1x0x0Xbd7Ce2B')
      .filter((q) => q.and(q.eq(q.field('id'), x2.authorId), q.eq(q.field('userId'), x0)))
      .first();

    if (!(((x2.status === 'published') || x10 !== null))) {
      throw new Error('forbidden');
    }

    const x5 = await ctx.db
      .query('authorsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) =>
        q.eq('id', x2.authorId),
      )
      .unique();

    return {
      id: x2.id,
      authorId: x2.authorId,
      title: x2.title,
      body: x2.body,
      status: x2.status,
      revision: x2.revision,
      collaborators: x2.collaborators,
      embedding: x2.embedding,
      archivedAt: x2.archivedAt,
      updatedAt: x2.updatedAt,
      author: x5 === null
        ? null
        : {
          id: x5.id,
          displayName: x5.displayName,
        },
    };
  },
});
```
Imports: import type * as pgUXjbQD6_V1x0x0_getDocument from "../pgUXjbQD6/V1x0x0/getDocument.js";; import { v } from 'convex/values';; import { query } from '../../_generated/server';; import type { ConvexClient } from 'convex/browser';; import { makeFunctionReference } from 'convex/server';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import type { Runner } from '../runner.ts';; import { query } from '../../_generated/server.ts';
Runtime helpers: validateSchema
Kotlin:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_getDocument from "../pgUXjbQD6/V1x0x0/getDocument.js";
...
  "pgUXjbQD6/V1x0x0/getDocument": typeof pgUXjbQD6_V1x0x0_getDocument;
--- artifacts/convex/pgUXjbQD6/V1x0x0/getDocument.ts
import { v } from 'convex/values';
import { query } from '../../_generated/server';

export const getDocument = query({
  args: {
    documentId: v.string(),
  },
  handler: async (ctx, args) => {
    args.documentId = args.documentId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    const x2 = await ctx.db
      .query('documentsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', args.documentId))
      .unique();

    if (x2 === null) {
      return null;
    }

    const x10 = await ctx.db
      .query('authorsV1x0x0Xbd7Ce2B')
      .filter((q) => q.and(q.eq(q.field('id'), x2.authorId), q.eq(q.field('userId'), x0)))
      .first();

    if (!(((x2.status === 'published') || x10 !== null))) {
      throw new Error('forbidden');
    }

    const x5 = await ctx.db
      .query('authorsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) =>
        q.eq('id', x2.authorId),
      )
      .unique();

    return {
      id: x2.id,
      authorId: x2.authorId,
      title: x2.title,
      body: x2.body,
      status: x2.status,
      revision: x2.revision,
      collaborators: x2.collaborators,
      embedding: x2.embedding,
      archivedAt: x2.archivedAt,
      updatedAt: x2.updatedAt,
      author: x5 === null
        ? null
        : {
          id: x5.id,
          displayName: x5.displayName,
        },
    };
  },
});
--- src/main/kotlin/connector/DslDatabaseConnectorConvexConnector/GetDocument.kt
package com.github.primegraph.dsldatabaseconnectorconvexconnector.DslDatabaseConnectorConvexConnector.connector

import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.jsonElementOfAny
import com.github.primegraph.core.runtime.ktJson

import dev.convex.android.ConvexClient
import java.nio.ByteBuffer
import java.nio.ByteOrder
import java.util.Base64
import kotlinx.coroutines.flow.first
import kotlinx.serialization.Contextual
import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.boolean
import kotlinx.serialization.json.booleanOrNull
import kotlinx.serialization.json.decodeFromJsonElement
import kotlinx.serialization.json.doubleOrNull
import kotlinx.serialization.json.encodeToJsonElement
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.long
import kotlinx.serialization.json.longOrNull

object GetDocument {
    /**
     * 
     *
     * @param documentId
     */
    @Serializable

    data class Input (

        @Contextual @SerialName(value = "documentId")
        val documentId: java.util.UUID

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
    internal fun zeroInput(): Input = Input(documentId = java.util.UUID(0L, 0L))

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

    private fun convexWrapped(value: JsonObject, key: String): String? {
        if (value.size != 1) {
            return null
        }
        val slot = value[key]
        return if (slot is JsonPrimitive && slot.isString) slot.content else null
    }

    private fun convexLongOf(encoded: String): Long =
        ByteBuffer.wrap(Base64.getDecoder().decode(encoded))
            .order(ByteOrder.LITTLE_ENDIAN)
            .getLong()

    private fun convexDoubleOf(encoded: String): Double =
        ByteBuffer.wrap(Base64.getDecoder().decode(encoded))
            .order(ByteOrder.LITTLE_ENDIAN)
            .getDouble()

    // A position the graph declares an integer, a number or binary is lowered
    // from the deployment's own spelling; any other node is already JSON.
    fun convexReadInteger(value: JsonElement): JsonElement {
        val encoded = (value as? JsonObject)?.let { convexWrapped(it, "\$integer") } ?: return value
        return JsonPrimitive(convexLongOf(encoded))
    }

    fun convexReadFloat(value: JsonElement): JsonElement {
        val encoded = (value as? JsonObject)?.let { convexWrapped(it, "\$float") } ?: return value
        return JsonPrimitive(convexDoubleOf(encoded))
    }

    fun convexReadBytes(value: JsonElement): JsonElement {
        val encoded = (value as? JsonObject)?.let { convexWrapped(it, "\$bytes") } ?: return value
        return JsonPrimitive(encoded)
    }

    // The SDK's encoder takes maps, lists, JSON primitives and byte arrays and
    // refuses every other instance, so one of those states itself as its JSON.
    private fun convexSendable(value: Any?): Any? = when (value) {
        null, is String, is Boolean, is Number, is ByteArray -> value
        is Map<*, *> -> convexSendableMap(value)
        is List<*> -> value.map { convexSendable(it) }
        else -> convexPlain(jsonElementOfAny(value))
    }

    internal fun convexSendableMap(value: Map<*, *>): Map<String, Any?> =
        value.entries.associate { (k, v) -> k.toString() to convexSendable(v) }

    // A slot the graph left untyped takes the answer as plain Kotlin values, the
    // same shapes a free-form JSON slot holds everywhere else.
    fun convexPlain(value: JsonElement): Any? = when (value) {
        is JsonNull -> null
        is JsonObject -> value.mapValues { convexPlain(it.value) }
        is JsonArray -> value.map { convexPlain(it) }
        is JsonPrimitive -> convexPlainPrimitive(value)
    }

    private fun convexPlainPrimitive(value: JsonPrimitive): Any? = when {
        value.isString -> value.content
        value.booleanOrNull != null -> value.boolean
        value.longOrNull != null -> value.long
        else -> value.doubleOrNull
    }

    // The codec writes a byte array as base64 text and a whole number as an
    // integer; a position declared binary or a number goes out in the kind the
    // deployment's validator takes.
    internal fun convexToBytes(value: Any): Any =
        if (value is String) Base64.getDecoder().decode(value) else value

    internal fun convexToFloat(value: Any): Any =
        if (value is Number) value.toDouble() else value

    internal fun convexArgsMap(value: Any?): Map<String, Any?> =
        (value as? Map<*, *>)?.entries?.associate { (k, v) -> k.toString() to v } ?: emptyMap()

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

    private fun outputOf(value: JsonElement): Map<String, Any?>? {
        if (value is JsonNull) {
            return null
        }
        validateOutput(value)
        return rowOf(value)
    }

    suspend operator fun invoke(client: ConvexClient, input: Input): Map<String, Any?>? {
        val x1 = ktJson.encodeToJsonElement(input).jsonObject

        val x0: Map<String, Any?> = convexArgsMap(convexPlain(x1))

        val x2 = queryOnce(
            client,
            "pgUXjbQD6/V1x0x0/getDocument:getDocument",
            x0,
        )

        return outputOf(x2)
    }
}
```
Imports: import type * as pgUXjbQD6_V1x0x0_getDocument from "../pgUXjbQD6/V1x0x0/getDocument.js";; import { v } from 'convex/values';; import { query } from '../../_generated/server';; import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import dev.convex.android.ConvexClient; import java.nio.ByteBuffer; import java.nio.ByteOrder; import java.util.Base64; import kotlinx.coroutines.flow.first; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.boolean; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.encodeToJsonElement; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.long; import kotlinx.serialization.json.longOrNull
Runtime helpers: DslError, DslThrow, integralJson, jsonElementOfAny, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorConvexConnector/GetDocument.swift
import Combine
import ConvexMobile
import Foundation
import PrimeGraphCore
import Runtime

public enum GetDocument {
    public struct Input: Codable, Hashable, Sendable {

        public var documentId: UUID

        public init(documentId: UUID) {
            self.documentId = documentId
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case documentId
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(documentId.uuidString.lowercased(), forKey: .documentId)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            documentId: UUID(uuid: (0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0))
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

    private static func queryOnce(
        _ client: ConvexClient,
        _ name: String,
        _ args: [String: ConvexEncodable?]
    ) async throws -> ConvexJson {
        let x1 = client.subscribe(to: name, with: args, yielding: ConvexJson.self)

        for try await x2 in x1.values {
            return x2
        }

        throw DslError(code: "NO_RESULT", payload: "the deployment published no value")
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

    public static func callAsFunction(client: ConvexClient, input: Input) async throws -> Output? {
        let x0 = try Runtime.jsonEncoder().encode(input)
        let x1 = try Runtime.jsonDecoder().decode(ConvexJson.self, from: x0)
        let x2 = try ConvexJson.arguments(x1)

        let x3 = try await queryOnce(
            client,
            "pgUXjbQD6/V1x0x0/getDocument:getDocument",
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
import type * as pgUXjbQD6_V1x0x0_getDocument from "../pgUXjbQD6/V1x0x0/getDocument.js";
...
  "pgUXjbQD6/V1x0x0/getDocument": typeof pgUXjbQD6_V1x0x0_getDocument;
--- artifacts/convex/pgUXjbQD6/V1x0x0/getDocument.ts
import { v } from 'convex/values';
import { query } from '../../_generated/server';

export const getDocument = query({
  args: {
    documentId: v.string(),
  },
  handler: async (ctx, args) => {
    args.documentId = args.documentId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    const x2 = await ctx.db
      .query('documentsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', args.documentId))
      .unique();

    if (x2 === null) {
      return null;
    }

    const x10 = await ctx.db
      .query('authorsV1x0x0Xbd7Ce2B')
      .filter((q) => q.and(q.eq(q.field('id'), x2.authorId), q.eq(q.field('userId'), x0)))
      .first();

    if (!(((x2.status === 'published') || x10 !== null))) {
      throw new Error('forbidden');
    }

    const x5 = await ctx.db
      .query('authorsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) =>
        q.eq('id', x2.authorId),
      )
      .unique();

    return {
      id: x2.id,
      authorId: x2.authorId,
      title: x2.title,
      body: x2.body,
      status: x2.status,
      revision: x2.revision,
      collaborators: x2.collaborators,
      embedding: x2.embedding,
      archivedAt: x2.archivedAt,
      updatedAt: x2.updatedAt,
      author: x5 === null
        ? null
        : {
          id: x5.id,
          displayName: x5.displayName,
        },
    };
  },
});
```
Imports: import Combine; import ConvexMobile; import Foundation; import PrimeGraphCore; import Runtime; import type * as pgUXjbQD6_V1x0x0_getDocument from "../pgUXjbQD6/V1x0x0/getDocument.js";; import { v } from 'convex/values';; import { query } from '../../_generated/server';
Runtime helpers: jsonDecoder, jsonEncoder, jsonTypeName, validationError
Python:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_getDocument from "../pgUXjbQD6/V1x0x0/getDocument.js";
...
  "pgUXjbQD6/V1x0x0/getDocument": typeof pgUXjbQD6_V1x0x0_getDocument;
--- artifacts/convex/pgUXjbQD6/V1x0x0/getDocument.ts
import { v } from 'convex/values';
import { query } from '../../_generated/server';

export const getDocument = query({
  args: {
    documentId: v.string(),
  },
  handler: async (ctx, args) => {
    args.documentId = args.documentId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    const x2 = await ctx.db
      .query('documentsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', args.documentId))
      .unique();

    if (x2 === null) {
      return null;
    }

    const x10 = await ctx.db
      .query('authorsV1x0x0Xbd7Ce2B')
      .filter((q) => q.and(q.eq(q.field('id'), x2.authorId), q.eq(q.field('userId'), x0)))
      .first();

    if (!(((x2.status === 'published') || x10 !== null))) {
      throw new Error('forbidden');
    }

    const x5 = await ctx.db
      .query('authorsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) =>
        q.eq('id', x2.authorId),
      )
      .unique();

    return {
      id: x2.id,
      authorId: x2.authorId,
      title: x2.title,
      body: x2.body,
      status: x2.status,
      revision: x2.revision,
      collaborators: x2.collaborators,
      embedding: x2.embedding,
      archivedAt: x2.archivedAt,
      updatedAt: x2.updatedAt,
      author: x5 === null
        ? null
        : {
          id: x5.id,
          displayName: x5.displayName,
        },
    };
  },
});
--- src/connector/DslDatabaseConnectorConvexConnector/server/__init__.py
from .units.get_document import GetDocument
...
    'GetDocument',
--- src/connector/DslDatabaseConnectorConvexConnector/server/units/get_document.py
from __future__ import annotations

import json

from typing import Annotated, Any, ClassVar, Dict, List, Optional

from pydantic import BaseModel, ConfigDict, Field, StrictStr, StringConstraints, TypeAdapter

from convex import ConvexClient
from primegraph_dsldatabaseconnectorconvexconnector import runtime
from typing_extensions import Self
import pprint

__all__ = ['GetDocument']


class Input(BaseModel):
    """
    Input
    """
    document_id: Annotated[StrictStr, StringConstraints(to_lower=True)] = Field(
        ...,
        validation_alias="documentId",
        serialization_alias="documentId",
    )
    __properties: ClassVar[List[str]] = ["documentId"]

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
            "documentId": obj.get("documentId")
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
        document_id="00000000-0000-0000-0000-000000000000",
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


async def GetDocument(client: ConvexClient, input: Input) -> Optional[Output]:
    x1 = client.query(
        "pgUXjbQD6/V1x0x0/getDocument:getDocument",
        {
            "documentId": input.document_id,
        },
    )

    return None if x1 is None else _validate_output(runtime.validate_schema(Dict[str, Any], x1))
```
Imports: import type * as pgUXjbQD6_V1x0x0_getDocument from "../pgUXjbQD6/V1x0x0/getDocument.js";; import { v } from 'convex/values';; import { query } from '../../_generated/server';; from .units.get_document import GetDocument; from __future__ import annotations; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional; from pydantic import BaseModel, ConfigDict, Field, StrictStr, StringConstraints, TypeAdapter; from convex import ConvexClient; from primegraph_dsldatabaseconnectorconvexconnector import runtime; from typing_extensions import Self; import pprint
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
##### operation.convex.select (ListAuthorDocuments (dsl-database-connector-convex))
DSL:
```
ListAuthorDocuments:
  kind: select
  target: dsl-database-entity-convex.yaml#/Documents
  input:
    kind: internal
    schema:
      type: object
      required:
        - authorId
        - pageSize
      properties:
        authorId:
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
      - editor
  where:
    and:
      - field: authorId
        op: eq
        value: ${input.authorId}
      - field: status
        op: in
        value: '["review", "published"]'
  order:
    - field: updatedAt
      dir: desc
  limit: ${input.pageSize}
  cursor: ${input.cursor}
  select:
    - id
    - title
    - status
    - updatedAt
  include: {}
```
TypeScript:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_listAuthorDocuments from "../pgUXjbQD6/V1x0x0/listAuthorDocuments.js";
...
  "pgUXjbQD6/V1x0x0/listAuthorDocuments": typeof pgUXjbQD6_V1x0x0_listAuthorDocuments;
--- artifacts/convex/pgUXjbQD6/V1x0x0/listAuthorDocuments.ts
import { compareValues, v, type Value } from 'convex/values';
import type { Doc } from '../../_generated/dataModel';
import { query } from '../../_generated/server';

export const listAuthorDocuments = query({
  args: {
    authorId: v.string(),
    pageSize: v.int64(),
    cursor: v.optional(v.union(v.string(), v.null())),
  },
  handler: async (ctx, args) => {
    args.authorId = args.authorId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    if (!(['editor'].some((x9) => x9 === (x1 === null ? null : String(x1['role']))))) {
      throw new Error('forbidden');
    }

    const x10 = args.cursor ?? null;
    const x11 = x10 === null ? null : (JSON.parse(x10) as Value[]);
    const x12 = (x13: Doc<'documentsV1x0x0Xbd7Ce2B'>, x14: Value[]): number =>
      -compareValues(x13.updatedAt, x14[0]) ||
      -compareValues(x13._creationTime, x14[1]);

    const x17: Doc<'documentsV1x0x0Xbd7Ce2B'>[] = [];
    const x15 = ctx.db
      .query('documentsV1x0x0Xbd7Ce2B')
      .filter((q) =>
        q.and(q.eq(q.field('authorId'), args.authorId), q.or(q.eq(q.field('status'), 'review'), q.eq(q.field('status'), 'published')))
      );

    for await (const x16 of x15) {
      const x18 = await ctx.db
        .query('authorsV1x0x0Xbd7Ce2B')
        .filter((q) => q.and(q.eq(q.field('id'), x16.authorId), q.eq(q.field('userId'), x0)))
        .first();

      if (((x16.status === 'published') || x18 !== null)) {
        x17.push(x16);
      }
    }

    const x2 = x17
      .sort((x20, x21) =>
        -compareValues(x20.updatedAt, x21.updatedAt) ||
        -compareValues(x20._creationTime, x21._creationTime))
      .filter((x19) => (x11 === null || x12(x19, x11) > 0))
      .slice(0, Number(args.pageSize));

    return {
      items: x2.map((x3) => ({
        id: x3.id,
        title: x3.title,
        status: x3.status,
        updatedAt: x3.updatedAt,
      })),
      nextCursor:
        x2.length === 0
        ? null
        : JSON.stringify(((x4) => [x4.updatedAt, x4._creationTime])(x2[x2.length - 1])),
    };
  },
});
--- src/connector/DslDatabaseConnectorConvexConnector/client/ListAuthorDocuments.ts
import type { ConvexClient } from 'convex/browser';
import { makeFunctionReference } from 'convex/server';
import { convex } from '../convex-values.ts';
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
  authorId: string;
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
    'authorId': ((json['authorId']).toLowerCase()),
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
    'authorId': ((value['authorId']).toLowerCase()),
    'pageSize': value['pageSize'],
    ...(value['cursor'] === undefined ? {} : { 'cursor': value['cursor'] }),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    authorId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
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
    authorId: "00000000-0000-0000-0000-000000000000",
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

async function unit(client: ConvexClient, input: Input): Promise<Output> {
  const x0 = (
    (x0: any): any => {
      function x1(x2: any): any {
        if (x2 == null || typeof x2 !== 'object') {
          return x2;
        }
        const x3 = { ...x2 };
        const x4 = x3.pageSize;
        if (x4 != null) {
          x3.pageSize = convex.toInt64(x4);
        }
        return x3;
      }
      return x1(x0);
    }
  )(InputToJSON(input));

  const x1 = await client.query(
    makeFunctionReference<'query'>('pgUXjbQD6/V1x0x0/listAuthorDocuments:listAuthorDocuments'),
    {
      authorId: x0.authorId,
      pageSize: x0.pageSize,
      cursor: x0.cursor,
    },
  );

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1, '$'));
}

export { unit as ListAuthorDocuments };
--- src/connector/DslDatabaseConnectorConvexConnector/client/index.ts
export * from './ListAuthorDocuments.ts';
--- src/connector/DslDatabaseConnectorConvexConnector/server/ListAuthorDocuments.ts
import type { Runner } from '../runner.ts';
import { makeFunctionReference } from 'convex/server';
import { convex } from '../convex-values.ts';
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
  authorId: string;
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
    'authorId': ((json['authorId']).toLowerCase()),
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
    'authorId': ((value['authorId']).toLowerCase()),
    'pageSize': value['pageSize'],
    ...(value['cursor'] === undefined ? {} : { 'cursor': value['cursor'] }),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    authorId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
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
    authorId: "00000000-0000-0000-0000-000000000000",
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

async function unit(runner: Runner, input: Input): Promise<Output> {
  const x0 = (
    (x0: any): any => {
      function x1(x2: any): any {
        if (x2 == null || typeof x2 !== 'object') {
          return x2;
        }
        const x3 = { ...x2 };
        const x4 = x3.pageSize;
        if (x4 != null) {
          x3.pageSize = convex.toInt64(x4);
        }
        return x3;
      }
      return x1(x0);
    }
  )(InputToJSON(input));

  const x1 = await runner.query(
    makeFunctionReference<'query'>('pgUXjbQD6/V1x0x0/listAuthorDocuments:listAuthorDocuments'),
    {
      authorId: x0.authorId,
      pageSize: x0.pageSize,
      cursor: x0.cursor,
    },
  );

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1, '$'));
}

export { unit as ListAuthorDocuments };
--- src/connector/DslDatabaseConnectorConvexConnector/server/index.ts
export * from './ListAuthorDocuments.ts';
--- src/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_listAuthorDocuments from "../pgUXjbQD6/V1x0x0/listAuthorDocuments.js";
...
  "pgUXjbQD6/V1x0x0/listAuthorDocuments": typeof pgUXjbQD6_V1x0x0_listAuthorDocuments;
--- src/convex/pgUXjbQD6/V1x0x0/listAuthorDocuments.ts
import { compareValues, v, type Value } from 'convex/values';
import type { Doc } from '../../_generated/dataModel.ts';
import { query } from '../../_generated/server.ts';

export const listAuthorDocuments = query({
  args: {
    authorId: v.string(),
    pageSize: v.int64(),
    cursor: v.optional(v.union(v.string(), v.null())),
  },
  handler: async (ctx, args) => {
    args.authorId = args.authorId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    if (!(['editor'].some((x9) => x9 === (x1 === null ? null : String(x1['role']))))) {
      throw new Error('forbidden');
    }

    const x10 = args.cursor ?? null;
    const x11 = x10 === null ? null : (JSON.parse(x10) as Value[]);
    const x12 = (x13: Doc<'documentsV1x0x0Xbd7Ce2B'>, x14: Value[]): number =>
      -compareValues(x13.updatedAt, x14[0]) ||
      -compareValues(x13._creationTime, x14[1]);

    const x17: Doc<'documentsV1x0x0Xbd7Ce2B'>[] = [];
    const x15 = ctx.db
      .query('documentsV1x0x0Xbd7Ce2B')
      .filter((q) =>
        q.and(q.eq(q.field('authorId'), args.authorId), q.or(q.eq(q.field('status'), 'review'), q.eq(q.field('status'), 'published')))
      );

    for await (const x16 of x15) {
      const x18 = await ctx.db
        .query('authorsV1x0x0Xbd7Ce2B')
        .filter((q) => q.and(q.eq(q.field('id'), x16.authorId), q.eq(q.field('userId'), x0)))
        .first();

      if (((x16.status === 'published') || x18 !== null)) {
        x17.push(x16);
      }
    }

    const x2 = x17
      .sort((x20, x21) =>
        -compareValues(x20.updatedAt, x21.updatedAt) ||
        -compareValues(x20._creationTime, x21._creationTime))
      .filter((x19) => (x11 === null || x12(x19, x11) > 0))
      .slice(0, Number(args.pageSize));

    return {
      items: x2.map((x3) => ({
        id: x3.id,
        title: x3.title,
        status: x3.status,
        updatedAt: x3.updatedAt,
      })),
      nextCursor:
        x2.length === 0
        ? null
        : JSON.stringify(((x4) => [x4.updatedAt, x4._creationTime])(x2[x2.length - 1])),
    };
  },
});
```
Imports: import type * as pgUXjbQD6_V1x0x0_listAuthorDocuments from "../pgUXjbQD6/V1x0x0/listAuthorDocuments.js";; import { compareValues, v, type Value } from 'convex/values';; import type { Doc } from '../../_generated/dataModel';; import { query } from '../../_generated/server';; import type { ConvexClient } from 'convex/browser';; import { makeFunctionReference } from 'convex/server';; import { convex } from '../convex-values.ts';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import type { Runner } from '../runner.ts';; import type { Doc } from '../../_generated/dataModel.ts';; import { query } from '../../_generated/server.ts';
Runtime helpers: validateSchema
Kotlin:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_listAuthorDocuments from "../pgUXjbQD6/V1x0x0/listAuthorDocuments.js";
...
  "pgUXjbQD6/V1x0x0/listAuthorDocuments": typeof pgUXjbQD6_V1x0x0_listAuthorDocuments;
--- artifacts/convex/pgUXjbQD6/V1x0x0/listAuthorDocuments.ts
import { compareValues, v, type Value } from 'convex/values';
import type { Doc } from '../../_generated/dataModel';
import { query } from '../../_generated/server';

export const listAuthorDocuments = query({
  args: {
    authorId: v.string(),
    pageSize: v.int64(),
    cursor: v.optional(v.union(v.string(), v.null())),
  },
  handler: async (ctx, args) => {
    args.authorId = args.authorId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    if (!(['editor'].some((x9) => x9 === (x1 === null ? null : String(x1['role']))))) {
      throw new Error('forbidden');
    }

    const x10 = args.cursor ?? null;
    const x11 = x10 === null ? null : (JSON.parse(x10) as Value[]);
    const x12 = (x13: Doc<'documentsV1x0x0Xbd7Ce2B'>, x14: Value[]): number =>
      -compareValues(x13.updatedAt, x14[0]) ||
      -compareValues(x13._creationTime, x14[1]);

    const x17: Doc<'documentsV1x0x0Xbd7Ce2B'>[] = [];
    const x15 = ctx.db
      .query('documentsV1x0x0Xbd7Ce2B')
      .filter((q) =>
        q.and(q.eq(q.field('authorId'), args.authorId), q.or(q.eq(q.field('status'), 'review'), q.eq(q.field('status'), 'published')))
      );

    for await (const x16 of x15) {
      const x18 = await ctx.db
        .query('authorsV1x0x0Xbd7Ce2B')
        .filter((q) => q.and(q.eq(q.field('id'), x16.authorId), q.eq(q.field('userId'), x0)))
        .first();

      if (((x16.status === 'published') || x18 !== null)) {
        x17.push(x16);
      }
    }

    const x2 = x17
      .sort((x20, x21) =>
        -compareValues(x20.updatedAt, x21.updatedAt) ||
        -compareValues(x20._creationTime, x21._creationTime))
      .filter((x19) => (x11 === null || x12(x19, x11) > 0))
      .slice(0, Number(args.pageSize));

    return {
      items: x2.map((x3) => ({
        id: x3.id,
        title: x3.title,
        status: x3.status,
        updatedAt: x3.updatedAt,
      })),
      nextCursor:
        x2.length === 0
        ? null
        : JSON.stringify(((x4) => [x4.updatedAt, x4._creationTime])(x2[x2.length - 1])),
    };
  },
});
--- src/main/kotlin/connector/DslDatabaseConnectorConvexConnector/ListAuthorDocuments.kt
package com.github.primegraph.dsldatabaseconnectorconvexconnector.DslDatabaseConnectorConvexConnector.connector

import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.jsonElementOfAny
import com.github.primegraph.core.runtime.ktJson

import dev.convex.android.ConvexClient
import java.nio.ByteBuffer
import java.nio.ByteOrder
import java.util.Base64
import kotlinx.coroutines.flow.first
import kotlinx.serialization.Contextual
import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.boolean
import kotlinx.serialization.json.booleanOrNull
import kotlinx.serialization.json.decodeFromJsonElement
import kotlinx.serialization.json.doubleOrNull
import kotlinx.serialization.json.encodeToJsonElement
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.long
import kotlinx.serialization.json.longOrNull

object ListAuthorDocuments {
    /**
     * 
     *
     * @param authorId
     * @param pageSize
     * @param cursor
     */
    @Serializable

    data class Input (

        @Contextual @SerialName(value = "authorId")
        val authorId: java.util.UUID,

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
    internal fun zeroInput(): Input = Input(authorId = java.util.UUID(0L, 0L), pageSize = 0L)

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

    private fun convexWrapped(value: JsonObject, key: String): String? {
        if (value.size != 1) {
            return null
        }
        val slot = value[key]
        return if (slot is JsonPrimitive && slot.isString) slot.content else null
    }

    private fun convexLongOf(encoded: String): Long =
        ByteBuffer.wrap(Base64.getDecoder().decode(encoded))
            .order(ByteOrder.LITTLE_ENDIAN)
            .getLong()

    private fun convexDoubleOf(encoded: String): Double =
        ByteBuffer.wrap(Base64.getDecoder().decode(encoded))
            .order(ByteOrder.LITTLE_ENDIAN)
            .getDouble()

    // A position the graph declares an integer, a number or binary is lowered
    // from the deployment's own spelling; any other node is already JSON.
    fun convexReadInteger(value: JsonElement): JsonElement {
        val encoded = (value as? JsonObject)?.let { convexWrapped(it, "\$integer") } ?: return value
        return JsonPrimitive(convexLongOf(encoded))
    }

    fun convexReadFloat(value: JsonElement): JsonElement {
        val encoded = (value as? JsonObject)?.let { convexWrapped(it, "\$float") } ?: return value
        return JsonPrimitive(convexDoubleOf(encoded))
    }

    fun convexReadBytes(value: JsonElement): JsonElement {
        val encoded = (value as? JsonObject)?.let { convexWrapped(it, "\$bytes") } ?: return value
        return JsonPrimitive(encoded)
    }

    // The SDK's encoder takes maps, lists, JSON primitives and byte arrays and
    // refuses every other instance, so one of those states itself as its JSON.
    private fun convexSendable(value: Any?): Any? = when (value) {
        null, is String, is Boolean, is Number, is ByteArray -> value
        is Map<*, *> -> convexSendableMap(value)
        is List<*> -> value.map { convexSendable(it) }
        else -> convexPlain(jsonElementOfAny(value))
    }

    internal fun convexSendableMap(value: Map<*, *>): Map<String, Any?> =
        value.entries.associate { (k, v) -> k.toString() to convexSendable(v) }

    // A slot the graph left untyped takes the answer as plain Kotlin values, the
    // same shapes a free-form JSON slot holds everywhere else.
    fun convexPlain(value: JsonElement): Any? = when (value) {
        is JsonNull -> null
        is JsonObject -> value.mapValues { convexPlain(it.value) }
        is JsonArray -> value.map { convexPlain(it) }
        is JsonPrimitive -> convexPlainPrimitive(value)
    }

    private fun convexPlainPrimitive(value: JsonPrimitive): Any? = when {
        value.isString -> value.content
        value.booleanOrNull != null -> value.boolean
        value.longOrNull != null -> value.long
        else -> value.doubleOrNull
    }

    // The codec writes a byte array as base64 text and a whole number as an
    // integer; a position declared binary or a number goes out in the kind the
    // deployment's validator takes.
    internal fun convexToBytes(value: Any): Any =
        if (value is String) Base64.getDecoder().decode(value) else value

    internal fun convexToFloat(value: Any): Any =
        if (value is Number) value.toDouble() else value

    internal fun convexArgsMap(value: Any?): Map<String, Any?> =
        (value as? Map<*, *>)?.entries?.associate { (k, v) -> k.toString() to v } ?: emptyMap()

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

    private fun outputOf(value: JsonElement): Map<String, Any?> {
        validateOutput(value)
        return rowOf(value)
    }

    suspend operator fun invoke(client: ConvexClient, input: Input): Map<String, Any?> {
        val x1 = ktJson.encodeToJsonElement(input).jsonObject

        val x0: Map<String, Any?> = convexArgsMap(convexPlain(x1))

        val x2 = queryOnce(
            client,
            "pgUXjbQD6/V1x0x0/listAuthorDocuments:listAuthorDocuments",
            x0,
        )

        return outputOf(x2)
    }
}
```
Imports: import type * as pgUXjbQD6_V1x0x0_listAuthorDocuments from "../pgUXjbQD6/V1x0x0/listAuthorDocuments.js";; import { compareValues, v, type Value } from 'convex/values';; import type { Doc } from '../../_generated/dataModel';; import { query } from '../../_generated/server';; import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import dev.convex.android.ConvexClient; import java.nio.ByteBuffer; import java.nio.ByteOrder; import java.util.Base64; import kotlinx.coroutines.flow.first; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.boolean; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.encodeToJsonElement; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.long; import kotlinx.serialization.json.longOrNull
Runtime helpers: DslError, DslThrow, integralJson, jsonElementOfAny, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorConvexConnector/ListAuthorDocuments.swift
import Combine
import ConvexMobile
import Foundation
import PrimeGraphCore
import Runtime

public enum ListAuthorDocuments {
    public struct Input: Codable, Hashable, Sendable {

        public var authorId: UUID
        public var pageSize: Int64
        public var cursor: String?

        public init(authorId: UUID, pageSize: Int64, cursor: String? = nil) {
            self.authorId = authorId
            self.pageSize = pageSize
            self.cursor = cursor
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case authorId
            case pageSize
            case cursor
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(authorId.uuidString.lowercased(), forKey: .authorId)
            try container.encode(pageSize, forKey: .pageSize)
            try container.encodeIfPresent(cursor, forKey: .cursor)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            authorId: UUID(uuid: (0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0)),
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

    private static func queryOnce(
        _ client: ConvexClient,
        _ name: String,
        _ args: [String: ConvexEncodable?]
    ) async throws -> ConvexJson {
        let x1 = client.subscribe(to: name, with: args, yielding: ConvexJson.self)

        for try await x2 in x1.values {
            return x2
        }

        throw DslError(code: "NO_RESULT", payload: "the deployment published no value")
    }

    private static func outputOf(_ value: Any?) throws -> Output {
        try Validators.check1(value, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: value as Any,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(client: ConvexClient, input: Input) async throws -> Output {
        let x0 = try Runtime.jsonEncoder().encode(input)
        let x1 = try Runtime.jsonDecoder().decode(ConvexJson.self, from: x0)
        let x2 = try ConvexJson.arguments(x1)

        let x3 = try await queryOnce(
            client,
            "pgUXjbQD6/V1x0x0/listAuthorDocuments:listAuthorDocuments",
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
import type * as pgUXjbQD6_V1x0x0_listAuthorDocuments from "../pgUXjbQD6/V1x0x0/listAuthorDocuments.js";
...
  "pgUXjbQD6/V1x0x0/listAuthorDocuments": typeof pgUXjbQD6_V1x0x0_listAuthorDocuments;
--- artifacts/convex/pgUXjbQD6/V1x0x0/listAuthorDocuments.ts
import { compareValues, v, type Value } from 'convex/values';
import type { Doc } from '../../_generated/dataModel';
import { query } from '../../_generated/server';

export const listAuthorDocuments = query({
  args: {
    authorId: v.string(),
    pageSize: v.int64(),
    cursor: v.optional(v.union(v.string(), v.null())),
  },
  handler: async (ctx, args) => {
    args.authorId = args.authorId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    if (!(['editor'].some((x9) => x9 === (x1 === null ? null : String(x1['role']))))) {
      throw new Error('forbidden');
    }

    const x10 = args.cursor ?? null;
    const x11 = x10 === null ? null : (JSON.parse(x10) as Value[]);
    const x12 = (x13: Doc<'documentsV1x0x0Xbd7Ce2B'>, x14: Value[]): number =>
      -compareValues(x13.updatedAt, x14[0]) ||
      -compareValues(x13._creationTime, x14[1]);

    const x17: Doc<'documentsV1x0x0Xbd7Ce2B'>[] = [];
    const x15 = ctx.db
      .query('documentsV1x0x0Xbd7Ce2B')
      .filter((q) =>
        q.and(q.eq(q.field('authorId'), args.authorId), q.or(q.eq(q.field('status'), 'review'), q.eq(q.field('status'), 'published')))
      );

    for await (const x16 of x15) {
      const x18 = await ctx.db
        .query('authorsV1x0x0Xbd7Ce2B')
        .filter((q) => q.and(q.eq(q.field('id'), x16.authorId), q.eq(q.field('userId'), x0)))
        .first();

      if (((x16.status === 'published') || x18 !== null)) {
        x17.push(x16);
      }
    }

    const x2 = x17
      .sort((x20, x21) =>
        -compareValues(x20.updatedAt, x21.updatedAt) ||
        -compareValues(x20._creationTime, x21._creationTime))
      .filter((x19) => (x11 === null || x12(x19, x11) > 0))
      .slice(0, Number(args.pageSize));

    return {
      items: x2.map((x3) => ({
        id: x3.id,
        title: x3.title,
        status: x3.status,
        updatedAt: x3.updatedAt,
      })),
      nextCursor:
        x2.length === 0
        ? null
        : JSON.stringify(((x4) => [x4.updatedAt, x4._creationTime])(x2[x2.length - 1])),
    };
  },
});
```
Imports: import Combine; import ConvexMobile; import Foundation; import PrimeGraphCore; import Runtime; import type * as pgUXjbQD6_V1x0x0_listAuthorDocuments from "../pgUXjbQD6/V1x0x0/listAuthorDocuments.js";; import { compareValues, v, type Value } from 'convex/values';; import type { Doc } from '../../_generated/dataModel';; import { query } from '../../_generated/server';
Runtime helpers: jsonDecoder, jsonEncoder, jsonTypeName, validationError
Python:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_listAuthorDocuments from "../pgUXjbQD6/V1x0x0/listAuthorDocuments.js";
...
  "pgUXjbQD6/V1x0x0/listAuthorDocuments": typeof pgUXjbQD6_V1x0x0_listAuthorDocuments;
--- artifacts/convex/pgUXjbQD6/V1x0x0/listAuthorDocuments.ts
import { compareValues, v, type Value } from 'convex/values';
import type { Doc } from '../../_generated/dataModel';
import { query } from '../../_generated/server';

export const listAuthorDocuments = query({
  args: {
    authorId: v.string(),
    pageSize: v.int64(),
    cursor: v.optional(v.union(v.string(), v.null())),
  },
  handler: async (ctx, args) => {
    args.authorId = args.authorId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    if (!(['editor'].some((x9) => x9 === (x1 === null ? null : String(x1['role']))))) {
      throw new Error('forbidden');
    }

    const x10 = args.cursor ?? null;
    const x11 = x10 === null ? null : (JSON.parse(x10) as Value[]);
    const x12 = (x13: Doc<'documentsV1x0x0Xbd7Ce2B'>, x14: Value[]): number =>
      -compareValues(x13.updatedAt, x14[0]) ||
      -compareValues(x13._creationTime, x14[1]);

    const x17: Doc<'documentsV1x0x0Xbd7Ce2B'>[] = [];
    const x15 = ctx.db
      .query('documentsV1x0x0Xbd7Ce2B')
      .filter((q) =>
        q.and(q.eq(q.field('authorId'), args.authorId), q.or(q.eq(q.field('status'), 'review'), q.eq(q.field('status'), 'published')))
      );

    for await (const x16 of x15) {
      const x18 = await ctx.db
        .query('authorsV1x0x0Xbd7Ce2B')
        .filter((q) => q.and(q.eq(q.field('id'), x16.authorId), q.eq(q.field('userId'), x0)))
        .first();

      if (((x16.status === 'published') || x18 !== null)) {
        x17.push(x16);
      }
    }

    const x2 = x17
      .sort((x20, x21) =>
        -compareValues(x20.updatedAt, x21.updatedAt) ||
        -compareValues(x20._creationTime, x21._creationTime))
      .filter((x19) => (x11 === null || x12(x19, x11) > 0))
      .slice(0, Number(args.pageSize));

    return {
      items: x2.map((x3) => ({
        id: x3.id,
        title: x3.title,
        status: x3.status,
        updatedAt: x3.updatedAt,
      })),
      nextCursor:
        x2.length === 0
        ? null
        : JSON.stringify(((x4) => [x4.updatedAt, x4._creationTime])(x2[x2.length - 1])),
    };
  },
});
--- src/connector/DslDatabaseConnectorConvexConnector/server/__init__.py
from .units.list_author_documents import ListAuthorDocuments
...
    'ListAuthorDocuments',
--- src/connector/DslDatabaseConnectorConvexConnector/server/units/list_author_documents.py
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

from convex import ConvexClient, ConvexInt64
from primegraph_core import whole_int
from primegraph_dsldatabaseconnectorconvexconnector import runtime
from typing_extensions import Self
import pprint

__all__ = ['ListAuthorDocuments']


class Input(BaseModel):
    """
    Input
    """
    author_id: Annotated[StrictStr, StringConstraints(to_lower=True)] = Field(
        ...,
        validation_alias="authorId",
        serialization_alias="authorId",
    )
    page_size: Annotated[StrictInt, BeforeValidator(whole_int)] = Field(
        ...,
        validation_alias="pageSize",
        serialization_alias="pageSize",
    )
    cursor: Optional[StrictStr] = None
    __properties: ClassVar[List[str]] = ["authorId", "pageSize", "cursor"]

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
            "authorId": obj.get("authorId"),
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
        author_id="00000000-0000-0000-0000-000000000000",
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


async def ListAuthorDocuments(client: ConvexClient, input: Input) -> Output:
    x1 = client.query(
        "pgUXjbQD6/V1x0x0/listAuthorDocuments:listAuthorDocuments",
        {
            "authorId": input.author_id,
            "pageSize": ConvexInt64(input.page_size),
            "cursor": input.cursor,
        },
    )

    return _validate_output(runtime.validate_schema(Dict[str, Any], x1))
```
Imports: import type * as pgUXjbQD6_V1x0x0_listAuthorDocuments from "../pgUXjbQD6/V1x0x0/listAuthorDocuments.js";; import { compareValues, v, type Value } from 'convex/values';; import type { Doc } from '../../_generated/dataModel';; import { query } from '../../_generated/server';; from .units.list_author_documents import ListAuthorDocuments; from __future__ import annotations; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional; from pydantic import (; from convex import ConvexClient, ConvexInt64; from primegraph_core import whole_int; from primegraph_dsldatabaseconnectorconvexconnector import runtime; from typing_extensions import Self; import pprint
Runtime helpers: validate_schema
##### operation.convex.select (ListDocumentComments (dsl-database-connector-convex))
DSL:
```
ListDocumentComments:
  kind: select
  target: dsl-database-entity-convex.yaml#/Comments
  input:
    kind: internal
    schema:
      type: object
      required:
        - documentId
        - pageSize
      properties:
        documentId:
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
    field: documentId
    op: eq
    value: ${input.documentId}
  order:
    - field: postedAt
      dir: desc
  limit: ${input.pageSize}
  cursor: ${input.cursor}
  select: []
  include: {}
```
TypeScript:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_listDocumentComments from "../pgUXjbQD6/V1x0x0/listDocumentComments.js";
...
  "pgUXjbQD6/V1x0x0/listDocumentComments": typeof pgUXjbQD6_V1x0x0_listDocumentComments;
--- artifacts/convex/pgUXjbQD6/V1x0x0/listDocumentComments.ts
import { compareValues, v, type Value } from 'convex/values';
import type { Doc } from '../../_generated/dataModel';
import { query } from '../../_generated/server';

export const listDocumentComments = query({
  args: {
    documentId: v.string(),
    pageSize: v.int64(),
    cursor: v.optional(v.union(v.string(), v.null())),
  },
  handler: async (ctx, args) => {
    args.documentId = args.documentId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    if (!((x0 !== null))) {
      return { items: [], nextCursor: null };
    }

    const x10 = args.cursor ?? null;
    const x11 = x10 === null ? null : (JSON.parse(x10) as Value[]);
    const x12 = (x13: Doc<'commentsV1x0x0Xbd7Ce2B'>, x14: Value[]): number =>
      -compareValues(x13.postedAt, x14[0]) ||
      -compareValues(x13._creationTime, x14[1]);

    const x2: Doc<'commentsV1x0x0Xbd7Ce2B'>[] = [];
    const x15 = ctx.db
      .query('commentsV1x0x0Xbd7Ce2B')
      .withIndex('byDocumentPosted', (q) => q.eq('documentId', args.documentId))
      .filter((q) => q.eq(q.field('documentId'), args.documentId))
      .order('desc');

    for await (const x16 of x15) {
      if (x2.length >= Number(args.pageSize)) {
        break;
      }

      if (!(x11 === null || x12(x16, x11) > 0)) {
        continue;
      }

      x2.push(x16);
    }

    return {
      items: x2.map((x3) => ({
        id: x3.id,
        documentId: x3.documentId,
        authorId: x3.authorId,
        body: x3.body,
        postedAt: x3.postedAt,
      })),
      nextCursor:
        x2.length === 0
        ? null
        : JSON.stringify(((x4) => [x4.postedAt, x4._creationTime])(x2[x2.length - 1])),
    };
  },
});
--- src/connector/DslDatabaseConnectorConvexConnector/client/ListDocumentComments.ts
import type { ConvexClient } from 'convex/browser';
import { makeFunctionReference } from 'convex/server';
import { convex } from '../convex-values.ts';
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
  documentId: string;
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
    'documentId': ((json['documentId']).toLowerCase()),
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
    'documentId': ((value['documentId']).toLowerCase()),
    'pageSize': value['pageSize'],
    ...(value['cursor'] === undefined ? {} : { 'cursor': value['cursor'] }),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    documentId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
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
    documentId: "00000000-0000-0000-0000-000000000000",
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

async function unit(client: ConvexClient, input: Input): Promise<Output> {
  const x0 = (
    (x0: any): any => {
      function x1(x2: any): any {
        if (x2 == null || typeof x2 !== 'object') {
          return x2;
        }
        const x3 = { ...x2 };
        const x4 = x3.pageSize;
        if (x4 != null) {
          x3.pageSize = convex.toInt64(x4);
        }
        return x3;
      }
      return x1(x0);
    }
  )(InputToJSON(input));

  const x1 = await client.query(
    makeFunctionReference<'query'>('pgUXjbQD6/V1x0x0/listDocumentComments:listDocumentComments'),
    {
      documentId: x0.documentId,
      pageSize: x0.pageSize,
      cursor: x0.cursor,
    },
  );

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1, '$'));
}

export { unit as ListDocumentComments };
--- src/connector/DslDatabaseConnectorConvexConnector/client/index.ts
export * from './ListDocumentComments.ts';
--- src/connector/DslDatabaseConnectorConvexConnector/server/ListDocumentComments.ts
import type { Runner } from '../runner.ts';
import { makeFunctionReference } from 'convex/server';
import { convex } from '../convex-values.ts';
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
  documentId: string;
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
    'documentId': ((json['documentId']).toLowerCase()),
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
    'documentId': ((value['documentId']).toLowerCase()),
    'pageSize': value['pageSize'],
    ...(value['cursor'] === undefined ? {} : { 'cursor': value['cursor'] }),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    documentId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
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
    documentId: "00000000-0000-0000-0000-000000000000",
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

async function unit(runner: Runner, input: Input): Promise<Output> {
  const x0 = (
    (x0: any): any => {
      function x1(x2: any): any {
        if (x2 == null || typeof x2 !== 'object') {
          return x2;
        }
        const x3 = { ...x2 };
        const x4 = x3.pageSize;
        if (x4 != null) {
          x3.pageSize = convex.toInt64(x4);
        }
        return x3;
      }
      return x1(x0);
    }
  )(InputToJSON(input));

  const x1 = await runner.query(
    makeFunctionReference<'query'>('pgUXjbQD6/V1x0x0/listDocumentComments:listDocumentComments'),
    {
      documentId: x0.documentId,
      pageSize: x0.pageSize,
      cursor: x0.cursor,
    },
  );

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1, '$'));
}

export { unit as ListDocumentComments };
--- src/connector/DslDatabaseConnectorConvexConnector/server/index.ts
export * from './ListDocumentComments.ts';
--- src/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_listDocumentComments from "../pgUXjbQD6/V1x0x0/listDocumentComments.js";
...
  "pgUXjbQD6/V1x0x0/listDocumentComments": typeof pgUXjbQD6_V1x0x0_listDocumentComments;
--- src/convex/pgUXjbQD6/V1x0x0/listDocumentComments.ts
import { compareValues, v, type Value } from 'convex/values';
import type { Doc } from '../../_generated/dataModel.ts';
import { query } from '../../_generated/server.ts';

export const listDocumentComments = query({
  args: {
    documentId: v.string(),
    pageSize: v.int64(),
    cursor: v.optional(v.union(v.string(), v.null())),
  },
  handler: async (ctx, args) => {
    args.documentId = args.documentId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    if (!((x0 !== null))) {
      return { items: [], nextCursor: null };
    }

    const x10 = args.cursor ?? null;
    const x11 = x10 === null ? null : (JSON.parse(x10) as Value[]);
    const x12 = (x13: Doc<'commentsV1x0x0Xbd7Ce2B'>, x14: Value[]): number =>
      -compareValues(x13.postedAt, x14[0]) ||
      -compareValues(x13._creationTime, x14[1]);

    const x2: Doc<'commentsV1x0x0Xbd7Ce2B'>[] = [];
    const x15 = ctx.db
      .query('commentsV1x0x0Xbd7Ce2B')
      .withIndex('byDocumentPosted', (q) => q.eq('documentId', args.documentId))
      .filter((q) => q.eq(q.field('documentId'), args.documentId))
      .order('desc');

    for await (const x16 of x15) {
      if (x2.length >= Number(args.pageSize)) {
        break;
      }

      if (!(x11 === null || x12(x16, x11) > 0)) {
        continue;
      }

      x2.push(x16);
    }

    return {
      items: x2.map((x3) => ({
        id: x3.id,
        documentId: x3.documentId,
        authorId: x3.authorId,
        body: x3.body,
        postedAt: x3.postedAt,
      })),
      nextCursor:
        x2.length === 0
        ? null
        : JSON.stringify(((x4) => [x4.postedAt, x4._creationTime])(x2[x2.length - 1])),
    };
  },
});
```
Imports: import type * as pgUXjbQD6_V1x0x0_listDocumentComments from "../pgUXjbQD6/V1x0x0/listDocumentComments.js";; import { compareValues, v, type Value } from 'convex/values';; import type { Doc } from '../../_generated/dataModel';; import { query } from '../../_generated/server';; import type { ConvexClient } from 'convex/browser';; import { makeFunctionReference } from 'convex/server';; import { convex } from '../convex-values.ts';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import type { Runner } from '../runner.ts';; import type { Doc } from '../../_generated/dataModel.ts';; import { query } from '../../_generated/server.ts';
Runtime helpers: validateSchema
Kotlin:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_listDocumentComments from "../pgUXjbQD6/V1x0x0/listDocumentComments.js";
...
  "pgUXjbQD6/V1x0x0/listDocumentComments": typeof pgUXjbQD6_V1x0x0_listDocumentComments;
--- artifacts/convex/pgUXjbQD6/V1x0x0/listDocumentComments.ts
import { compareValues, v, type Value } from 'convex/values';
import type { Doc } from '../../_generated/dataModel';
import { query } from '../../_generated/server';

export const listDocumentComments = query({
  args: {
    documentId: v.string(),
    pageSize: v.int64(),
    cursor: v.optional(v.union(v.string(), v.null())),
  },
  handler: async (ctx, args) => {
    args.documentId = args.documentId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    if (!((x0 !== null))) {
      return { items: [], nextCursor: null };
    }

    const x10 = args.cursor ?? null;
    const x11 = x10 === null ? null : (JSON.parse(x10) as Value[]);
    const x12 = (x13: Doc<'commentsV1x0x0Xbd7Ce2B'>, x14: Value[]): number =>
      -compareValues(x13.postedAt, x14[0]) ||
      -compareValues(x13._creationTime, x14[1]);

    const x2: Doc<'commentsV1x0x0Xbd7Ce2B'>[] = [];
    const x15 = ctx.db
      .query('commentsV1x0x0Xbd7Ce2B')
      .withIndex('byDocumentPosted', (q) => q.eq('documentId', args.documentId))
      .filter((q) => q.eq(q.field('documentId'), args.documentId))
      .order('desc');

    for await (const x16 of x15) {
      if (x2.length >= Number(args.pageSize)) {
        break;
      }

      if (!(x11 === null || x12(x16, x11) > 0)) {
        continue;
      }

      x2.push(x16);
    }

    return {
      items: x2.map((x3) => ({
        id: x3.id,
        documentId: x3.documentId,
        authorId: x3.authorId,
        body: x3.body,
        postedAt: x3.postedAt,
      })),
      nextCursor:
        x2.length === 0
        ? null
        : JSON.stringify(((x4) => [x4.postedAt, x4._creationTime])(x2[x2.length - 1])),
    };
  },
});
--- src/main/kotlin/connector/DslDatabaseConnectorConvexConnector/ListDocumentComments.kt
package com.github.primegraph.dsldatabaseconnectorconvexconnector.DslDatabaseConnectorConvexConnector.connector

import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.jsonElementOfAny
import com.github.primegraph.core.runtime.ktJson

import dev.convex.android.ConvexClient
import java.nio.ByteBuffer
import java.nio.ByteOrder
import java.util.Base64
import kotlinx.coroutines.flow.first
import kotlinx.serialization.Contextual
import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.boolean
import kotlinx.serialization.json.booleanOrNull
import kotlinx.serialization.json.decodeFromJsonElement
import kotlinx.serialization.json.doubleOrNull
import kotlinx.serialization.json.encodeToJsonElement
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.long
import kotlinx.serialization.json.longOrNull

object ListDocumentComments {
    /**
     * 
     *
     * @param documentId
     * @param pageSize
     * @param cursor
     */
    @Serializable

    data class Input (

        @Contextual @SerialName(value = "documentId")
        val documentId: java.util.UUID,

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
    internal fun zeroInput(): Input = Input(documentId = java.util.UUID(0L, 0L), pageSize = 0L)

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

    private fun convexWrapped(value: JsonObject, key: String): String? {
        if (value.size != 1) {
            return null
        }
        val slot = value[key]
        return if (slot is JsonPrimitive && slot.isString) slot.content else null
    }

    private fun convexLongOf(encoded: String): Long =
        ByteBuffer.wrap(Base64.getDecoder().decode(encoded))
            .order(ByteOrder.LITTLE_ENDIAN)
            .getLong()

    private fun convexDoubleOf(encoded: String): Double =
        ByteBuffer.wrap(Base64.getDecoder().decode(encoded))
            .order(ByteOrder.LITTLE_ENDIAN)
            .getDouble()

    // A position the graph declares an integer, a number or binary is lowered
    // from the deployment's own spelling; any other node is already JSON.
    fun convexReadInteger(value: JsonElement): JsonElement {
        val encoded = (value as? JsonObject)?.let { convexWrapped(it, "\$integer") } ?: return value
        return JsonPrimitive(convexLongOf(encoded))
    }

    fun convexReadFloat(value: JsonElement): JsonElement {
        val encoded = (value as? JsonObject)?.let { convexWrapped(it, "\$float") } ?: return value
        return JsonPrimitive(convexDoubleOf(encoded))
    }

    fun convexReadBytes(value: JsonElement): JsonElement {
        val encoded = (value as? JsonObject)?.let { convexWrapped(it, "\$bytes") } ?: return value
        return JsonPrimitive(encoded)
    }

    // The SDK's encoder takes maps, lists, JSON primitives and byte arrays and
    // refuses every other instance, so one of those states itself as its JSON.
    private fun convexSendable(value: Any?): Any? = when (value) {
        null, is String, is Boolean, is Number, is ByteArray -> value
        is Map<*, *> -> convexSendableMap(value)
        is List<*> -> value.map { convexSendable(it) }
        else -> convexPlain(jsonElementOfAny(value))
    }

    internal fun convexSendableMap(value: Map<*, *>): Map<String, Any?> =
        value.entries.associate { (k, v) -> k.toString() to convexSendable(v) }

    // A slot the graph left untyped takes the answer as plain Kotlin values, the
    // same shapes a free-form JSON slot holds everywhere else.
    fun convexPlain(value: JsonElement): Any? = when (value) {
        is JsonNull -> null
        is JsonObject -> value.mapValues { convexPlain(it.value) }
        is JsonArray -> value.map { convexPlain(it) }
        is JsonPrimitive -> convexPlainPrimitive(value)
    }

    private fun convexPlainPrimitive(value: JsonPrimitive): Any? = when {
        value.isString -> value.content
        value.booleanOrNull != null -> value.boolean
        value.longOrNull != null -> value.long
        else -> value.doubleOrNull
    }

    // The codec writes a byte array as base64 text and a whole number as an
    // integer; a position declared binary or a number goes out in the kind the
    // deployment's validator takes.
    internal fun convexToBytes(value: Any): Any =
        if (value is String) Base64.getDecoder().decode(value) else value

    internal fun convexToFloat(value: Any): Any =
        if (value is Number) value.toDouble() else value

    internal fun convexArgsMap(value: Any?): Map<String, Any?> =
        (value as? Map<*, *>)?.entries?.associate { (k, v) -> k.toString() to v } ?: emptyMap()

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

    private fun outputOf(value: JsonElement): Map<String, Any?> {
        validateOutput(value)
        return rowOf(value)
    }

    suspend operator fun invoke(client: ConvexClient, input: Input): Map<String, Any?> {
        val x1 = ktJson.encodeToJsonElement(input).jsonObject

        val x0: Map<String, Any?> = convexArgsMap(convexPlain(x1))

        val x2 = queryOnce(
            client,
            "pgUXjbQD6/V1x0x0/listDocumentComments:listDocumentComments",
            x0,
        )

        return outputOf(x2)
    }
}
```
Imports: import type * as pgUXjbQD6_V1x0x0_listDocumentComments from "../pgUXjbQD6/V1x0x0/listDocumentComments.js";; import { compareValues, v, type Value } from 'convex/values';; import type { Doc } from '../../_generated/dataModel';; import { query } from '../../_generated/server';; import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import dev.convex.android.ConvexClient; import java.nio.ByteBuffer; import java.nio.ByteOrder; import java.util.Base64; import kotlinx.coroutines.flow.first; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.boolean; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.encodeToJsonElement; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.long; import kotlinx.serialization.json.longOrNull
Runtime helpers: DslError, DslThrow, integralJson, jsonElementOfAny, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorConvexConnector/ListDocumentComments.swift
import Combine
import ConvexMobile
import Foundation
import PrimeGraphCore
import Runtime

public enum ListDocumentComments {
    public struct Input: Codable, Hashable, Sendable {

        public var documentId: UUID
        public var pageSize: Int64
        public var cursor: String?

        public init(documentId: UUID, pageSize: Int64, cursor: String? = nil) {
            self.documentId = documentId
            self.pageSize = pageSize
            self.cursor = cursor
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case documentId
            case pageSize
            case cursor
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(documentId.uuidString.lowercased(), forKey: .documentId)
            try container.encode(pageSize, forKey: .pageSize)
            try container.encodeIfPresent(cursor, forKey: .cursor)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            documentId: UUID(uuid: (0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0)),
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

    private static func queryOnce(
        _ client: ConvexClient,
        _ name: String,
        _ args: [String: ConvexEncodable?]
    ) async throws -> ConvexJson {
        let x1 = client.subscribe(to: name, with: args, yielding: ConvexJson.self)

        for try await x2 in x1.values {
            return x2
        }

        throw DslError(code: "NO_RESULT", payload: "the deployment published no value")
    }

    private static func outputOf(_ value: Any?) throws -> Output {
        try Validators.check1(value, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: value as Any,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(client: ConvexClient, input: Input) async throws -> Output {
        let x0 = try Runtime.jsonEncoder().encode(input)
        let x1 = try Runtime.jsonDecoder().decode(ConvexJson.self, from: x0)
        let x2 = try ConvexJson.arguments(x1)

        let x3 = try await queryOnce(
            client,
            "pgUXjbQD6/V1x0x0/listDocumentComments:listDocumentComments",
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
import type * as pgUXjbQD6_V1x0x0_listDocumentComments from "../pgUXjbQD6/V1x0x0/listDocumentComments.js";
...
  "pgUXjbQD6/V1x0x0/listDocumentComments": typeof pgUXjbQD6_V1x0x0_listDocumentComments;
--- artifacts/convex/pgUXjbQD6/V1x0x0/listDocumentComments.ts
import { compareValues, v, type Value } from 'convex/values';
import type { Doc } from '../../_generated/dataModel';
import { query } from '../../_generated/server';

export const listDocumentComments = query({
  args: {
    documentId: v.string(),
    pageSize: v.int64(),
    cursor: v.optional(v.union(v.string(), v.null())),
  },
  handler: async (ctx, args) => {
    args.documentId = args.documentId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    if (!((x0 !== null))) {
      return { items: [], nextCursor: null };
    }

    const x10 = args.cursor ?? null;
    const x11 = x10 === null ? null : (JSON.parse(x10) as Value[]);
    const x12 = (x13: Doc<'commentsV1x0x0Xbd7Ce2B'>, x14: Value[]): number =>
      -compareValues(x13.postedAt, x14[0]) ||
      -compareValues(x13._creationTime, x14[1]);

    const x2: Doc<'commentsV1x0x0Xbd7Ce2B'>[] = [];
    const x15 = ctx.db
      .query('commentsV1x0x0Xbd7Ce2B')
      .withIndex('byDocumentPosted', (q) => q.eq('documentId', args.documentId))
      .filter((q) => q.eq(q.field('documentId'), args.documentId))
      .order('desc');

    for await (const x16 of x15) {
      if (x2.length >= Number(args.pageSize)) {
        break;
      }

      if (!(x11 === null || x12(x16, x11) > 0)) {
        continue;
      }

      x2.push(x16);
    }

    return {
      items: x2.map((x3) => ({
        id: x3.id,
        documentId: x3.documentId,
        authorId: x3.authorId,
        body: x3.body,
        postedAt: x3.postedAt,
      })),
      nextCursor:
        x2.length === 0
        ? null
        : JSON.stringify(((x4) => [x4.postedAt, x4._creationTime])(x2[x2.length - 1])),
    };
  },
});
```
Imports: import Combine; import ConvexMobile; import Foundation; import PrimeGraphCore; import Runtime; import type * as pgUXjbQD6_V1x0x0_listDocumentComments from "../pgUXjbQD6/V1x0x0/listDocumentComments.js";; import { compareValues, v, type Value } from 'convex/values';; import type { Doc } from '../../_generated/dataModel';; import { query } from '../../_generated/server';
Runtime helpers: jsonDecoder, jsonEncoder, jsonTypeName, validationError
Python:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_listDocumentComments from "../pgUXjbQD6/V1x0x0/listDocumentComments.js";
...
  "pgUXjbQD6/V1x0x0/listDocumentComments": typeof pgUXjbQD6_V1x0x0_listDocumentComments;
--- artifacts/convex/pgUXjbQD6/V1x0x0/listDocumentComments.ts
import { compareValues, v, type Value } from 'convex/values';
import type { Doc } from '../../_generated/dataModel';
import { query } from '../../_generated/server';

export const listDocumentComments = query({
  args: {
    documentId: v.string(),
    pageSize: v.int64(),
    cursor: v.optional(v.union(v.string(), v.null())),
  },
  handler: async (ctx, args) => {
    args.documentId = args.documentId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    if (!((x0 !== null))) {
      return { items: [], nextCursor: null };
    }

    const x10 = args.cursor ?? null;
    const x11 = x10 === null ? null : (JSON.parse(x10) as Value[]);
    const x12 = (x13: Doc<'commentsV1x0x0Xbd7Ce2B'>, x14: Value[]): number =>
      -compareValues(x13.postedAt, x14[0]) ||
      -compareValues(x13._creationTime, x14[1]);

    const x2: Doc<'commentsV1x0x0Xbd7Ce2B'>[] = [];
    const x15 = ctx.db
      .query('commentsV1x0x0Xbd7Ce2B')
      .withIndex('byDocumentPosted', (q) => q.eq('documentId', args.documentId))
      .filter((q) => q.eq(q.field('documentId'), args.documentId))
      .order('desc');

    for await (const x16 of x15) {
      if (x2.length >= Number(args.pageSize)) {
        break;
      }

      if (!(x11 === null || x12(x16, x11) > 0)) {
        continue;
      }

      x2.push(x16);
    }

    return {
      items: x2.map((x3) => ({
        id: x3.id,
        documentId: x3.documentId,
        authorId: x3.authorId,
        body: x3.body,
        postedAt: x3.postedAt,
      })),
      nextCursor:
        x2.length === 0
        ? null
        : JSON.stringify(((x4) => [x4.postedAt, x4._creationTime])(x2[x2.length - 1])),
    };
  },
});
--- src/connector/DslDatabaseConnectorConvexConnector/server/__init__.py
from .units.list_document_comments import ListDocumentComments
...
    'ListDocumentComments',
--- src/connector/DslDatabaseConnectorConvexConnector/server/units/list_document_comments.py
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

from convex import ConvexClient, ConvexInt64
from primegraph_core import whole_int
from primegraph_dsldatabaseconnectorconvexconnector import runtime
from typing_extensions import Self
import pprint

__all__ = ['ListDocumentComments']


class Input(BaseModel):
    """
    Input
    """
    document_id: Annotated[StrictStr, StringConstraints(to_lower=True)] = Field(
        ...,
        validation_alias="documentId",
        serialization_alias="documentId",
    )
    page_size: Annotated[StrictInt, BeforeValidator(whole_int)] = Field(
        ...,
        validation_alias="pageSize",
        serialization_alias="pageSize",
    )
    cursor: Optional[StrictStr] = None
    __properties: ClassVar[List[str]] = ["documentId", "pageSize", "cursor"]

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
            "documentId": obj.get("documentId"),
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
        document_id="00000000-0000-0000-0000-000000000000",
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


async def ListDocumentComments(client: ConvexClient, input: Input) -> Output:
    x1 = client.query(
        "pgUXjbQD6/V1x0x0/listDocumentComments:listDocumentComments",
        {
            "documentId": input.document_id,
            "pageSize": ConvexInt64(input.page_size),
            "cursor": input.cursor,
        },
    )

    return _validate_output(runtime.validate_schema(Dict[str, Any], x1))
```
Imports: import type * as pgUXjbQD6_V1x0x0_listDocumentComments from "../pgUXjbQD6/V1x0x0/listDocumentComments.js";; import { compareValues, v, type Value } from 'convex/values';; import type { Doc } from '../../_generated/dataModel';; import { query } from '../../_generated/server';; from .units.list_document_comments import ListDocumentComments; from __future__ import annotations; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional; from pydantic import (; from convex import ConvexClient, ConvexInt64; from primegraph_core import whole_int; from primegraph_dsldatabaseconnectorconvexconnector import runtime; from typing_extensions import Self; import pprint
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
##### operation.convex.insert (CreateMyAuthor (dsl-database-connector-convex))
DSL:
```
CreateMyAuthor:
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
TypeScript:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_createMyAuthor from "../pgUXjbQD6/V1x0x0/createMyAuthor.js";
...
  "pgUXjbQD6/V1x0x0/createMyAuthor": typeof pgUXjbQD6_V1x0x0_createMyAuthor;
--- artifacts/convex/pgUXjbQD6/V1x0x0/createMyAuthor.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server';

export const createMyAuthor = mutation({
  args: {
    displayName: v.string(),
  },
  handler: async (ctx, args) => {
    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    if (x0 === null) {
      throw new Error('forbidden');
    }

    const x3 = {
      id: crypto.randomUUID(),
      userId: x0,
      displayName: args.displayName,
      joinedAt: new Date().toISOString(),
    };

    if (!((x0 !== null))) {
      throw new Error('forbidden');
    }

    const x2 = await ctx.db
      .query('authorsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', x3.id))
      .unique();

    if (x2 !== null) {
      throw new Error('a row with this key already exists');
    }

    const x4 = await ctx.db.insert('authorsV1x0x0Xbd7Ce2B', x3);

    const x5 = await ctx.db.get('authorsV1x0x0Xbd7Ce2B', x4);

    if (x5 === null) {
      throw new Error('the written row could not be read back');
    }

    return {
      id: x5.id,
      userId: x5.userId,
      displayName: x5.displayName,
      bio: x5.bio,
      joinedAt: x5.joinedAt,
    };
  },
});
--- src/connector/DslDatabaseConnectorConvexConnector/client/CreateMyAuthor.ts
import type { ConvexClient } from 'convex/browser';
import { makeFunctionReference } from 'convex/server';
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
    'displayName': value['displayName'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({ displayName: z.string() }).strict(),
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

async function unit(client: ConvexClient, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await client.mutation(
    makeFunctionReference<'mutation'>('pgUXjbQD6/V1x0x0/createMyAuthor:createMyAuthor'),
    {
      displayName: x0.displayName,
    },
  );

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1, '$'));
}

export { unit as CreateMyAuthor };
--- src/connector/DslDatabaseConnectorConvexConnector/client/index.ts
export * from './CreateMyAuthor.ts';
--- src/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_createMyAuthor from "../pgUXjbQD6/V1x0x0/createMyAuthor.js";
...
  "pgUXjbQD6/V1x0x0/createMyAuthor": typeof pgUXjbQD6_V1x0x0_createMyAuthor;
--- src/convex/pgUXjbQD6/V1x0x0/createMyAuthor.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server.ts';

export const createMyAuthor = mutation({
  args: {
    displayName: v.string(),
  },
  handler: async (ctx, args) => {
    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    if (x0 === null) {
      throw new Error('forbidden');
    }

    const x3 = {
      id: crypto.randomUUID(),
      userId: x0,
      displayName: args.displayName,
      joinedAt: new Date().toISOString(),
    };

    if (!((x0 !== null))) {
      throw new Error('forbidden');
    }

    const x2 = await ctx.db
      .query('authorsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', x3.id))
      .unique();

    if (x2 !== null) {
      throw new Error('a row with this key already exists');
    }

    const x4 = await ctx.db.insert('authorsV1x0x0Xbd7Ce2B', x3);

    const x5 = await ctx.db.get('authorsV1x0x0Xbd7Ce2B', x4);

    if (x5 === null) {
      throw new Error('the written row could not be read back');
    }

    return {
      id: x5.id,
      userId: x5.userId,
      displayName: x5.displayName,
      bio: x5.bio,
      joinedAt: x5.joinedAt,
    };
  },
});
```
Imports: import type * as pgUXjbQD6_V1x0x0_createMyAuthor from "../pgUXjbQD6/V1x0x0/createMyAuthor.js";; import { v } from 'convex/values';; import { mutation } from '../../_generated/server';; import type { ConvexClient } from 'convex/browser';; import { makeFunctionReference } from 'convex/server';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import { mutation } from '../../_generated/server.ts';
Runtime helpers: validateSchema
Kotlin:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_createMyAuthor from "../pgUXjbQD6/V1x0x0/createMyAuthor.js";
...
  "pgUXjbQD6/V1x0x0/createMyAuthor": typeof pgUXjbQD6_V1x0x0_createMyAuthor;
--- artifacts/convex/pgUXjbQD6/V1x0x0/createMyAuthor.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server';

export const createMyAuthor = mutation({
  args: {
    displayName: v.string(),
  },
  handler: async (ctx, args) => {
    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    if (x0 === null) {
      throw new Error('forbidden');
    }

    const x3 = {
      id: crypto.randomUUID(),
      userId: x0,
      displayName: args.displayName,
      joinedAt: new Date().toISOString(),
    };

    if (!((x0 !== null))) {
      throw new Error('forbidden');
    }

    const x2 = await ctx.db
      .query('authorsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', x3.id))
      .unique();

    if (x2 !== null) {
      throw new Error('a row with this key already exists');
    }

    const x4 = await ctx.db.insert('authorsV1x0x0Xbd7Ce2B', x3);

    const x5 = await ctx.db.get('authorsV1x0x0Xbd7Ce2B', x4);

    if (x5 === null) {
      throw new Error('the written row could not be read back');
    }

    return {
      id: x5.id,
      userId: x5.userId,
      displayName: x5.displayName,
      bio: x5.bio,
      joinedAt: x5.joinedAt,
    };
  },
});
--- src/main/kotlin/connector/DslDatabaseConnectorConvexConnector/CreateMyAuthor.kt
package com.github.primegraph.dsldatabaseconnectorconvexconnector.DslDatabaseConnectorConvexConnector.connector

import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.jsonElementOfAny
import com.github.primegraph.core.runtime.ktJson

import dev.convex.android.ConvexClient
import java.nio.ByteBuffer
import java.nio.ByteOrder
import java.util.Base64
import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.boolean
import kotlinx.serialization.json.booleanOrNull
import kotlinx.serialization.json.decodeFromJsonElement
import kotlinx.serialization.json.doubleOrNull
import kotlinx.serialization.json.encodeToJsonElement
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.long
import kotlinx.serialization.json.longOrNull

object CreateMyAuthor {
    /**
     * 
     *
     * @param displayName
     */
    @Serializable

    data class Input (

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
    internal fun zeroInput(): Input = Input(displayName = "")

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

    private fun convexWrapped(value: JsonObject, key: String): String? {
        if (value.size != 1) {
            return null
        }
        val slot = value[key]
        return if (slot is JsonPrimitive && slot.isString) slot.content else null
    }

    private fun convexLongOf(encoded: String): Long =
        ByteBuffer.wrap(Base64.getDecoder().decode(encoded))
            .order(ByteOrder.LITTLE_ENDIAN)
            .getLong()

    private fun convexDoubleOf(encoded: String): Double =
        ByteBuffer.wrap(Base64.getDecoder().decode(encoded))
            .order(ByteOrder.LITTLE_ENDIAN)
            .getDouble()

    // A position the graph declares an integer, a number or binary is lowered
    // from the deployment's own spelling; any other node is already JSON.
    fun convexReadInteger(value: JsonElement): JsonElement {
        val encoded = (value as? JsonObject)?.let { convexWrapped(it, "\$integer") } ?: return value
        return JsonPrimitive(convexLongOf(encoded))
    }

    fun convexReadFloat(value: JsonElement): JsonElement {
        val encoded = (value as? JsonObject)?.let { convexWrapped(it, "\$float") } ?: return value
        return JsonPrimitive(convexDoubleOf(encoded))
    }

    fun convexReadBytes(value: JsonElement): JsonElement {
        val encoded = (value as? JsonObject)?.let { convexWrapped(it, "\$bytes") } ?: return value
        return JsonPrimitive(encoded)
    }

    // The SDK's encoder takes maps, lists, JSON primitives and byte arrays and
    // refuses every other instance, so one of those states itself as its JSON.
    private fun convexSendable(value: Any?): Any? = when (value) {
        null, is String, is Boolean, is Number, is ByteArray -> value
        is Map<*, *> -> convexSendableMap(value)
        is List<*> -> value.map { convexSendable(it) }
        else -> convexPlain(jsonElementOfAny(value))
    }

    internal fun convexSendableMap(value: Map<*, *>): Map<String, Any?> =
        value.entries.associate { (k, v) -> k.toString() to convexSendable(v) }

    // A slot the graph left untyped takes the answer as plain Kotlin values, the
    // same shapes a free-form JSON slot holds everywhere else.
    fun convexPlain(value: JsonElement): Any? = when (value) {
        is JsonNull -> null
        is JsonObject -> value.mapValues { convexPlain(it.value) }
        is JsonArray -> value.map { convexPlain(it) }
        is JsonPrimitive -> convexPlainPrimitive(value)
    }

    private fun convexPlainPrimitive(value: JsonPrimitive): Any? = when {
        value.isString -> value.content
        value.booleanOrNull != null -> value.boolean
        value.longOrNull != null -> value.long
        else -> value.doubleOrNull
    }

    // The codec writes a byte array as base64 text and a whole number as an
    // integer; a position declared binary or a number goes out in the kind the
    // deployment's validator takes.
    internal fun convexToBytes(value: Any): Any =
        if (value is String) Base64.getDecoder().decode(value) else value

    internal fun convexToFloat(value: Any): Any =
        if (value is Number) value.toDouble() else value

    internal fun convexArgsMap(value: Any?): Map<String, Any?> =
        (value as? Map<*, *>)?.entries?.associate { (k, v) -> k.toString() to v } ?: emptyMap()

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

    suspend operator fun invoke(client: ConvexClient, input: Input): Map<String, Any?> {
        val x1 = ktJson.encodeToJsonElement(input).jsonObject

        val x0: Map<String, Any?> = convexArgsMap(convexPlain(x1))

        val x2 = client.mutation<JsonElement>(
            "pgUXjbQD6/V1x0x0/createMyAuthor:createMyAuthor",
            x0,
        )

        return outputOf(x2)
    }
}
```
Imports: import type * as pgUXjbQD6_V1x0x0_createMyAuthor from "../pgUXjbQD6/V1x0x0/createMyAuthor.js";; import { v } from 'convex/values';; import { mutation } from '../../_generated/server';; import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import dev.convex.android.ConvexClient; import java.nio.ByteBuffer; import java.nio.ByteOrder; import java.util.Base64; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.boolean; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.encodeToJsonElement; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.long; import kotlinx.serialization.json.longOrNull
Runtime helpers: DslError, DslThrow, integralJson, jsonElementOfAny, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorConvexConnector/CreateMyAuthor.swift
import ConvexMobile
import Foundation
import PrimeGraphCore
import Runtime

public enum CreateMyAuthor {
    public struct Input: Codable, Hashable, Sendable {

        public var displayName: String

        public init(displayName: String) {
            self.displayName = displayName
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case displayName
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(displayName, forKey: .displayName)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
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

    private static func outputOf(_ value: Any?) throws -> Output {
        try Validators.check1(value, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: value as Any,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(client: ConvexClient, input: Input) async throws -> Output {
        let x0 = try Runtime.jsonEncoder().encode(input)
        let x1 = try Runtime.jsonDecoder().decode(ConvexJson.self, from: x0)
        let x2 = try ConvexJson.arguments(x1)

        let x3: ConvexJson = try await client.mutation(
            "pgUXjbQD6/V1x0x0/createMyAuthor:createMyAuthor",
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
import type * as pgUXjbQD6_V1x0x0_createMyAuthor from "../pgUXjbQD6/V1x0x0/createMyAuthor.js";
...
  "pgUXjbQD6/V1x0x0/createMyAuthor": typeof pgUXjbQD6_V1x0x0_createMyAuthor;
--- artifacts/convex/pgUXjbQD6/V1x0x0/createMyAuthor.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server';

export const createMyAuthor = mutation({
  args: {
    displayName: v.string(),
  },
  handler: async (ctx, args) => {
    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    if (x0 === null) {
      throw new Error('forbidden');
    }

    const x3 = {
      id: crypto.randomUUID(),
      userId: x0,
      displayName: args.displayName,
      joinedAt: new Date().toISOString(),
    };

    if (!((x0 !== null))) {
      throw new Error('forbidden');
    }

    const x2 = await ctx.db
      .query('authorsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', x3.id))
      .unique();

    if (x2 !== null) {
      throw new Error('a row with this key already exists');
    }

    const x4 = await ctx.db.insert('authorsV1x0x0Xbd7Ce2B', x3);

    const x5 = await ctx.db.get('authorsV1x0x0Xbd7Ce2B', x4);

    if (x5 === null) {
      throw new Error('the written row could not be read back');
    }

    return {
      id: x5.id,
      userId: x5.userId,
      displayName: x5.displayName,
      bio: x5.bio,
      joinedAt: x5.joinedAt,
    };
  },
});
```
Imports: import ConvexMobile; import Foundation; import PrimeGraphCore; import Runtime; import type * as pgUXjbQD6_V1x0x0_createMyAuthor from "../pgUXjbQD6/V1x0x0/createMyAuthor.js";; import { v } from 'convex/values';; import { mutation } from '../../_generated/server';
Runtime helpers: jsonDecoder, jsonEncoder, jsonTypeName, validationError
Python:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_createMyAuthor from "../pgUXjbQD6/V1x0x0/createMyAuthor.js";
...
  "pgUXjbQD6/V1x0x0/createMyAuthor": typeof pgUXjbQD6_V1x0x0_createMyAuthor;
--- artifacts/convex/pgUXjbQD6/V1x0x0/createMyAuthor.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server';

export const createMyAuthor = mutation({
  args: {
    displayName: v.string(),
  },
  handler: async (ctx, args) => {
    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    if (x0 === null) {
      throw new Error('forbidden');
    }

    const x3 = {
      id: crypto.randomUUID(),
      userId: x0,
      displayName: args.displayName,
      joinedAt: new Date().toISOString(),
    };

    if (!((x0 !== null))) {
      throw new Error('forbidden');
    }

    const x2 = await ctx.db
      .query('authorsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', x3.id))
      .unique();

    if (x2 !== null) {
      throw new Error('a row with this key already exists');
    }

    const x4 = await ctx.db.insert('authorsV1x0x0Xbd7Ce2B', x3);

    const x5 = await ctx.db.get('authorsV1x0x0Xbd7Ce2B', x4);

    if (x5 === null) {
      throw new Error('the written row could not be read back');
    }

    return {
      id: x5.id,
      userId: x5.userId,
      displayName: x5.displayName,
      bio: x5.bio,
      joinedAt: x5.joinedAt,
    };
  },
});
```
Imports: import type * as pgUXjbQD6_V1x0x0_createMyAuthor from "../pgUXjbQD6/V1x0x0/createMyAuthor.js";; import { v } from 'convex/values';; import { mutation } from '../../_generated/server';
##### operation.convex.insert (CreateComment (dsl-database-connector-convex))
DSL:
```
CreateComment:
  kind: insert
  target: dsl-database-entity-convex.yaml#/Comments
  input:
    kind: internal
    schema:
      type: object
      required:
        - documentId
        - authorId
        - body
      properties:
        documentId:
          type: string
          format: uuid
        authorId:
          type: string
          format: uuid
        body:
          type: string
  output:
    kind: internal
    schema:
      type: object
  access: null
  values: '${{ "documentId": input.documentId, "authorId": input.authorId, "body": input.body }}'
  children: {}
```
TypeScript:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_createComment from "../pgUXjbQD6/V1x0x0/createComment.js";
...
  "pgUXjbQD6/V1x0x0/createComment": typeof pgUXjbQD6_V1x0x0_createComment;
--- artifacts/convex/pgUXjbQD6/V1x0x0/createComment.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server';

export const createComment = mutation({
  args: {
    documentId: v.string(),
    authorId: v.string(),
    body: v.string(),
  },
  handler: async (ctx, args) => {
    args.documentId = args.documentId.toLowerCase();
    args.authorId = args.authorId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    const x3 = {
      id: crypto.randomUUID(),
      documentId: args.documentId,
      authorId: args.authorId,
      body: args.body,
      postedAt: new Date().toISOString(),
    };

    if (!((x0 !== null))) {
      throw new Error('forbidden');
    }

    const x2 = await ctx.db
      .query('commentsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', x3.id))
      .unique();

    if (x2 !== null) {
      throw new Error('a row with this key already exists');
    }

    const x4 = await ctx.db.insert('commentsV1x0x0Xbd7Ce2B', x3);

    const x5 = await ctx.db.get('commentsV1x0x0Xbd7Ce2B', x4);

    if (x5 === null) {
      throw new Error('the written row could not be read back');
    }

    return {
      id: x5.id,
      documentId: x5.documentId,
      authorId: x5.authorId,
      body: x5.body,
      postedAt: x5.postedAt,
    };
  },
});
--- src/connector/DslDatabaseConnectorConvexConnector/client/CreateComment.ts
import type { ConvexClient } from 'convex/browser';
import { makeFunctionReference } from 'convex/server';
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
  documentId: string;
  /**
   * @type {string}
   * @memberof Input
   */
  authorId: string;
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
    'documentId': ((json['documentId']).toLowerCase()),
    'authorId': ((json['authorId']).toLowerCase()),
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
    'documentId': ((value['documentId']).toLowerCase()),
    'authorId': ((value['authorId']).toLowerCase()),
    'body': value['body'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    documentId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    authorId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    body: z.string(),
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
    documentId: "00000000-0000-0000-0000-000000000000",
    authorId: "00000000-0000-0000-0000-000000000000",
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

async function unit(client: ConvexClient, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await client.mutation(
    makeFunctionReference<'mutation'>('pgUXjbQD6/V1x0x0/createComment:createComment'),
    {
      documentId: x0.documentId,
      authorId: x0.authorId,
      body: x0.body,
    },
  );

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1, '$'));
}

export { unit as CreateComment };
--- src/connector/DslDatabaseConnectorConvexConnector/client/index.ts
export * from './CreateComment.ts';
--- src/connector/DslDatabaseConnectorConvexConnector/server/CreateComment.ts
import type { Runner } from '../runner.ts';
import { makeFunctionReference } from 'convex/server';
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
  documentId: string;
  /**
   * @type {string}
   * @memberof Input
   */
  authorId: string;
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
    'documentId': ((json['documentId']).toLowerCase()),
    'authorId': ((json['authorId']).toLowerCase()),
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
    'documentId': ((value['documentId']).toLowerCase()),
    'authorId': ((value['authorId']).toLowerCase()),
    'body': value['body'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    documentId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    authorId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    body: z.string(),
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
    documentId: "00000000-0000-0000-0000-000000000000",
    authorId: "00000000-0000-0000-0000-000000000000",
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

async function unit(runner: Runner, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await runner.mutation(
    makeFunctionReference<'mutation'>('pgUXjbQD6/V1x0x0/createComment:createComment'),
    {
      documentId: x0.documentId,
      authorId: x0.authorId,
      body: x0.body,
    },
  );

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1, '$'));
}

export { unit as CreateComment };
--- src/connector/DslDatabaseConnectorConvexConnector/server/index.ts
export * from './CreateComment.ts';
--- src/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_createComment from "../pgUXjbQD6/V1x0x0/createComment.js";
...
  "pgUXjbQD6/V1x0x0/createComment": typeof pgUXjbQD6_V1x0x0_createComment;
--- src/convex/pgUXjbQD6/V1x0x0/createComment.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server.ts';

export const createComment = mutation({
  args: {
    documentId: v.string(),
    authorId: v.string(),
    body: v.string(),
  },
  handler: async (ctx, args) => {
    args.documentId = args.documentId.toLowerCase();
    args.authorId = args.authorId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    const x3 = {
      id: crypto.randomUUID(),
      documentId: args.documentId,
      authorId: args.authorId,
      body: args.body,
      postedAt: new Date().toISOString(),
    };

    if (!((x0 !== null))) {
      throw new Error('forbidden');
    }

    const x2 = await ctx.db
      .query('commentsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', x3.id))
      .unique();

    if (x2 !== null) {
      throw new Error('a row with this key already exists');
    }

    const x4 = await ctx.db.insert('commentsV1x0x0Xbd7Ce2B', x3);

    const x5 = await ctx.db.get('commentsV1x0x0Xbd7Ce2B', x4);

    if (x5 === null) {
      throw new Error('the written row could not be read back');
    }

    return {
      id: x5.id,
      documentId: x5.documentId,
      authorId: x5.authorId,
      body: x5.body,
      postedAt: x5.postedAt,
    };
  },
});
```
Imports: import type * as pgUXjbQD6_V1x0x0_createComment from "../pgUXjbQD6/V1x0x0/createComment.js";; import { v } from 'convex/values';; import { mutation } from '../../_generated/server';; import type { ConvexClient } from 'convex/browser';; import { makeFunctionReference } from 'convex/server';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import type { Runner } from '../runner.ts';; import { mutation } from '../../_generated/server.ts';
Runtime helpers: validateSchema
Kotlin:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_createComment from "../pgUXjbQD6/V1x0x0/createComment.js";
...
  "pgUXjbQD6/V1x0x0/createComment": typeof pgUXjbQD6_V1x0x0_createComment;
--- artifacts/convex/pgUXjbQD6/V1x0x0/createComment.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server';

export const createComment = mutation({
  args: {
    documentId: v.string(),
    authorId: v.string(),
    body: v.string(),
  },
  handler: async (ctx, args) => {
    args.documentId = args.documentId.toLowerCase();
    args.authorId = args.authorId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    const x3 = {
      id: crypto.randomUUID(),
      documentId: args.documentId,
      authorId: args.authorId,
      body: args.body,
      postedAt: new Date().toISOString(),
    };

    if (!((x0 !== null))) {
      throw new Error('forbidden');
    }

    const x2 = await ctx.db
      .query('commentsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', x3.id))
      .unique();

    if (x2 !== null) {
      throw new Error('a row with this key already exists');
    }

    const x4 = await ctx.db.insert('commentsV1x0x0Xbd7Ce2B', x3);

    const x5 = await ctx.db.get('commentsV1x0x0Xbd7Ce2B', x4);

    if (x5 === null) {
      throw new Error('the written row could not be read back');
    }

    return {
      id: x5.id,
      documentId: x5.documentId,
      authorId: x5.authorId,
      body: x5.body,
      postedAt: x5.postedAt,
    };
  },
});
--- src/main/kotlin/connector/DslDatabaseConnectorConvexConnector/CreateComment.kt
package com.github.primegraph.dsldatabaseconnectorconvexconnector.DslDatabaseConnectorConvexConnector.connector

import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.jsonElementOfAny
import com.github.primegraph.core.runtime.ktJson

import dev.convex.android.ConvexClient
import java.nio.ByteBuffer
import java.nio.ByteOrder
import java.util.Base64
import kotlinx.serialization.Contextual
import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.boolean
import kotlinx.serialization.json.booleanOrNull
import kotlinx.serialization.json.decodeFromJsonElement
import kotlinx.serialization.json.doubleOrNull
import kotlinx.serialization.json.encodeToJsonElement
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.long
import kotlinx.serialization.json.longOrNull

object CreateComment {
    /**
     * 
     *
     * @param documentId
     * @param authorId
     * @param body
     */
    @Serializable

    data class Input (

        @Contextual @SerialName(value = "documentId")
        val documentId: java.util.UUID,

        @Contextual @SerialName(value = "authorId")
        val authorId: java.util.UUID,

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
    internal fun zeroInput(): Input = Input(
        documentId = java.util.UUID(0L, 0L),
        authorId = java.util.UUID(0L, 0L),
        body = "",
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

    private fun convexWrapped(value: JsonObject, key: String): String? {
        if (value.size != 1) {
            return null
        }
        val slot = value[key]
        return if (slot is JsonPrimitive && slot.isString) slot.content else null
    }

    private fun convexLongOf(encoded: String): Long =
        ByteBuffer.wrap(Base64.getDecoder().decode(encoded))
            .order(ByteOrder.LITTLE_ENDIAN)
            .getLong()

    private fun convexDoubleOf(encoded: String): Double =
        ByteBuffer.wrap(Base64.getDecoder().decode(encoded))
            .order(ByteOrder.LITTLE_ENDIAN)
            .getDouble()

    // A position the graph declares an integer, a number or binary is lowered
    // from the deployment's own spelling; any other node is already JSON.
    fun convexReadInteger(value: JsonElement): JsonElement {
        val encoded = (value as? JsonObject)?.let { convexWrapped(it, "\$integer") } ?: return value
        return JsonPrimitive(convexLongOf(encoded))
    }

    fun convexReadFloat(value: JsonElement): JsonElement {
        val encoded = (value as? JsonObject)?.let { convexWrapped(it, "\$float") } ?: return value
        return JsonPrimitive(convexDoubleOf(encoded))
    }

    fun convexReadBytes(value: JsonElement): JsonElement {
        val encoded = (value as? JsonObject)?.let { convexWrapped(it, "\$bytes") } ?: return value
        return JsonPrimitive(encoded)
    }

    // The SDK's encoder takes maps, lists, JSON primitives and byte arrays and
    // refuses every other instance, so one of those states itself as its JSON.
    private fun convexSendable(value: Any?): Any? = when (value) {
        null, is String, is Boolean, is Number, is ByteArray -> value
        is Map<*, *> -> convexSendableMap(value)
        is List<*> -> value.map { convexSendable(it) }
        else -> convexPlain(jsonElementOfAny(value))
    }

    internal fun convexSendableMap(value: Map<*, *>): Map<String, Any?> =
        value.entries.associate { (k, v) -> k.toString() to convexSendable(v) }

    // A slot the graph left untyped takes the answer as plain Kotlin values, the
    // same shapes a free-form JSON slot holds everywhere else.
    fun convexPlain(value: JsonElement): Any? = when (value) {
        is JsonNull -> null
        is JsonObject -> value.mapValues { convexPlain(it.value) }
        is JsonArray -> value.map { convexPlain(it) }
        is JsonPrimitive -> convexPlainPrimitive(value)
    }

    private fun convexPlainPrimitive(value: JsonPrimitive): Any? = when {
        value.isString -> value.content
        value.booleanOrNull != null -> value.boolean
        value.longOrNull != null -> value.long
        else -> value.doubleOrNull
    }

    // The codec writes a byte array as base64 text and a whole number as an
    // integer; a position declared binary or a number goes out in the kind the
    // deployment's validator takes.
    internal fun convexToBytes(value: Any): Any =
        if (value is String) Base64.getDecoder().decode(value) else value

    internal fun convexToFloat(value: Any): Any =
        if (value is Number) value.toDouble() else value

    internal fun convexArgsMap(value: Any?): Map<String, Any?> =
        (value as? Map<*, *>)?.entries?.associate { (k, v) -> k.toString() to v } ?: emptyMap()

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

    suspend operator fun invoke(client: ConvexClient, input: Input): Map<String, Any?> {
        val x1 = ktJson.encodeToJsonElement(input).jsonObject

        val x0: Map<String, Any?> = convexArgsMap(convexPlain(x1))

        val x2 = client.mutation<JsonElement>(
            "pgUXjbQD6/V1x0x0/createComment:createComment",
            x0,
        )

        return outputOf(x2)
    }
}
```
Imports: import type * as pgUXjbQD6_V1x0x0_createComment from "../pgUXjbQD6/V1x0x0/createComment.js";; import { v } from 'convex/values';; import { mutation } from '../../_generated/server';; import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import dev.convex.android.ConvexClient; import java.nio.ByteBuffer; import java.nio.ByteOrder; import java.util.Base64; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.boolean; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.encodeToJsonElement; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.long; import kotlinx.serialization.json.longOrNull
Runtime helpers: DslError, DslThrow, integralJson, jsonElementOfAny, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorConvexConnector/CreateComment.swift
import ConvexMobile
import Foundation
import PrimeGraphCore
import Runtime

public enum CreateComment {
    public struct Input: Codable, Hashable, Sendable {

        public var documentId: UUID
        public var authorId: UUID
        public var body: String

        public init(documentId: UUID, authorId: UUID, body: String) {
            self.documentId = documentId
            self.authorId = authorId
            self.body = body
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case documentId
            case authorId
            case body
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(documentId.uuidString.lowercased(), forKey: .documentId)
            try container.encode(authorId.uuidString.lowercased(), forKey: .authorId)
            try container.encode(body, forKey: .body)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            documentId: UUID(uuid: (0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0)),
            authorId: UUID(uuid: (0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0)),
            body: ""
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

    public static func callAsFunction(client: ConvexClient, input: Input) async throws -> Output {
        let x0 = try Runtime.jsonEncoder().encode(input)
        let x1 = try Runtime.jsonDecoder().decode(ConvexJson.self, from: x0)
        let x2 = try ConvexJson.arguments(x1)

        let x3: ConvexJson = try await client.mutation(
            "pgUXjbQD6/V1x0x0/createComment:createComment",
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
import type * as pgUXjbQD6_V1x0x0_createComment from "../pgUXjbQD6/V1x0x0/createComment.js";
...
  "pgUXjbQD6/V1x0x0/createComment": typeof pgUXjbQD6_V1x0x0_createComment;
--- artifacts/convex/pgUXjbQD6/V1x0x0/createComment.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server';

export const createComment = mutation({
  args: {
    documentId: v.string(),
    authorId: v.string(),
    body: v.string(),
  },
  handler: async (ctx, args) => {
    args.documentId = args.documentId.toLowerCase();
    args.authorId = args.authorId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    const x3 = {
      id: crypto.randomUUID(),
      documentId: args.documentId,
      authorId: args.authorId,
      body: args.body,
      postedAt: new Date().toISOString(),
    };

    if (!((x0 !== null))) {
      throw new Error('forbidden');
    }

    const x2 = await ctx.db
      .query('commentsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', x3.id))
      .unique();

    if (x2 !== null) {
      throw new Error('a row with this key already exists');
    }

    const x4 = await ctx.db.insert('commentsV1x0x0Xbd7Ce2B', x3);

    const x5 = await ctx.db.get('commentsV1x0x0Xbd7Ce2B', x4);

    if (x5 === null) {
      throw new Error('the written row could not be read back');
    }

    return {
      id: x5.id,
      documentId: x5.documentId,
      authorId: x5.authorId,
      body: x5.body,
      postedAt: x5.postedAt,
    };
  },
});
```
Imports: import ConvexMobile; import Foundation; import PrimeGraphCore; import Runtime; import type * as pgUXjbQD6_V1x0x0_createComment from "../pgUXjbQD6/V1x0x0/createComment.js";; import { v } from 'convex/values';; import { mutation } from '../../_generated/server';
Runtime helpers: jsonDecoder, jsonEncoder, jsonTypeName, validationError
Python:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_createComment from "../pgUXjbQD6/V1x0x0/createComment.js";
...
  "pgUXjbQD6/V1x0x0/createComment": typeof pgUXjbQD6_V1x0x0_createComment;
--- artifacts/convex/pgUXjbQD6/V1x0x0/createComment.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server';

export const createComment = mutation({
  args: {
    documentId: v.string(),
    authorId: v.string(),
    body: v.string(),
  },
  handler: async (ctx, args) => {
    args.documentId = args.documentId.toLowerCase();
    args.authorId = args.authorId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    const x3 = {
      id: crypto.randomUUID(),
      documentId: args.documentId,
      authorId: args.authorId,
      body: args.body,
      postedAt: new Date().toISOString(),
    };

    if (!((x0 !== null))) {
      throw new Error('forbidden');
    }

    const x2 = await ctx.db
      .query('commentsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', x3.id))
      .unique();

    if (x2 !== null) {
      throw new Error('a row with this key already exists');
    }

    const x4 = await ctx.db.insert('commentsV1x0x0Xbd7Ce2B', x3);

    const x5 = await ctx.db.get('commentsV1x0x0Xbd7Ce2B', x4);

    if (x5 === null) {
      throw new Error('the written row could not be read back');
    }

    return {
      id: x5.id,
      documentId: x5.documentId,
      authorId: x5.authorId,
      body: x5.body,
      postedAt: x5.postedAt,
    };
  },
});
--- src/connector/DslDatabaseConnectorConvexConnector/server/__init__.py
from .units.create_comment import CreateComment
...
    'CreateComment',
--- src/connector/DslDatabaseConnectorConvexConnector/server/units/create_comment.py
from __future__ import annotations

import json

from typing import Annotated, Any, ClassVar, Dict, List, Optional

from pydantic import BaseModel, ConfigDict, Field, StrictStr, StringConstraints, TypeAdapter

from convex import ConvexClient
from primegraph_dsldatabaseconnectorconvexconnector import runtime
from typing_extensions import Self
import pprint

__all__ = ['CreateComment']


class Input(BaseModel):
    """
    Input
    """
    document_id: Annotated[StrictStr, StringConstraints(to_lower=True)] = Field(
        ...,
        validation_alias="documentId",
        serialization_alias="documentId",
    )
    author_id: Annotated[StrictStr, StringConstraints(to_lower=True)] = Field(
        ...,
        validation_alias="authorId",
        serialization_alias="authorId",
    )
    body: StrictStr
    __properties: ClassVar[List[str]] = ["documentId", "authorId", "body"]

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
            "documentId": obj.get("documentId"),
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
        document_id="00000000-0000-0000-0000-000000000000",
        author_id="00000000-0000-0000-0000-000000000000",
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


async def CreateComment(client: ConvexClient, input: Input) -> Output:
    x1 = client.mutation(
        "pgUXjbQD6/V1x0x0/createComment:createComment",
        {
            "documentId": input.document_id,
            "authorId": input.author_id,
            "body": input.body,
        },
    )

    return _validate_output(runtime.validate_schema(Dict[str, Any], x1))
```
Imports: import type * as pgUXjbQD6_V1x0x0_createComment from "../pgUXjbQD6/V1x0x0/createComment.js";; import { v } from 'convex/values';; import { mutation } from '../../_generated/server';; from .units.create_comment import CreateComment; from __future__ import annotations; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional; from pydantic import BaseModel, ConfigDict, Field, StrictStr, StringConstraints, TypeAdapter; from convex import ConvexClient; from primegraph_dsldatabaseconnectorconvexconnector import runtime; from typing_extensions import Self; import pprint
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
##### operation.convex.upsert (UpsertAuthor (dsl-database-connector-convex))
DSL:
```
UpsertAuthor:
  kind: upsert
  target: dsl-database-entity-convex.yaml#/Authors
  input:
    kind: internal
    schema:
      type: object
      required:
        - id
        - userId
        - displayName
      properties:
        id:
          type: string
          format: uuid
        userId:
          type: string
        displayName:
          type: string
  output:
    kind: internal
    schema:
      type: object
  access: null
  key: ${input.id}
  values: '${{ "id": input.id, "userId": input.userId, "displayName": input.displayName }}'
```
TypeScript:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_upsertAuthor from "../pgUXjbQD6/V1x0x0/upsertAuthor.js";
...
  "pgUXjbQD6/V1x0x0/upsertAuthor": typeof pgUXjbQD6_V1x0x0_upsertAuthor;
--- artifacts/convex/pgUXjbQD6/V1x0x0/upsertAuthor.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server';

export const upsertAuthor = mutation({
  args: {
    id: v.string(),
    userId: v.string(),
    displayName: v.string(),
  },
  handler: async (ctx, args) => {
    args.id = args.id.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    const x3 = {
      id: args.id,
      userId: args.userId,
      displayName: args.displayName,
      joinedAt: new Date().toISOString(),
    };

    const x2 = await ctx.db
      .query('authorsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', args.id))
      .unique();

    if (x2 === null) {
      if (!((x0 !== null))) {
        throw new Error('forbidden');
      }

      await ctx.db.insert('authorsV1x0x0Xbd7Ce2B', x3);
    } else {
      const x10 = { ...x2, ...x3 };

      if (!(((x0 === x2.userId) && (x0 === x10.userId)))) {
        throw new Error('forbidden');
      }

      await ctx.db.patch('authorsV1x0x0Xbd7Ce2B', x2._id, x3);
    }

    const x4 = await ctx.db
      .query('authorsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', args.id))
      .unique();

    if (x4 === null) {
      throw new Error('the written row could not be read back');
    }

    return {
      id: x4.id,
      userId: x4.userId,
      displayName: x4.displayName,
      bio: x4.bio,
      joinedAt: x4.joinedAt,
    };
  },
});
--- src/connector/DslDatabaseConnectorConvexConnector/client/UpsertAuthor.ts
import type { ConvexClient } from 'convex/browser';
import { makeFunctionReference } from 'convex/server';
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
  userId: string;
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
    'userId': json['userId'],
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
    'userId': value['userId'],
    'displayName': value['displayName'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    userId: z.string(),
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
    userId: "",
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

async function unit(client: ConvexClient, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await client.mutation(
    makeFunctionReference<'mutation'>('pgUXjbQD6/V1x0x0/upsertAuthor:upsertAuthor'),
    {
      id: x0.id,
      userId: x0.userId,
      displayName: x0.displayName,
    },
  );

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1, '$'));
}

export { unit as UpsertAuthor };
--- src/connector/DslDatabaseConnectorConvexConnector/client/index.ts
export * from './UpsertAuthor.ts';
--- src/connector/DslDatabaseConnectorConvexConnector/server/UpsertAuthor.ts
import type { Runner } from '../runner.ts';
import { makeFunctionReference } from 'convex/server';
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
  userId: string;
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
    'userId': json['userId'],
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
    'userId': value['userId'],
    'displayName': value['displayName'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    id: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    userId: z.string(),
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
    userId: "",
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

async function unit(runner: Runner, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await runner.mutation(
    makeFunctionReference<'mutation'>('pgUXjbQD6/V1x0x0/upsertAuthor:upsertAuthor'),
    {
      id: x0.id,
      userId: x0.userId,
      displayName: x0.displayName,
    },
  );

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1, '$'));
}

export { unit as UpsertAuthor };
--- src/connector/DslDatabaseConnectorConvexConnector/server/index.ts
export * from './UpsertAuthor.ts';
--- src/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_upsertAuthor from "../pgUXjbQD6/V1x0x0/upsertAuthor.js";
...
  "pgUXjbQD6/V1x0x0/upsertAuthor": typeof pgUXjbQD6_V1x0x0_upsertAuthor;
--- src/convex/pgUXjbQD6/V1x0x0/upsertAuthor.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server.ts';

export const upsertAuthor = mutation({
  args: {
    id: v.string(),
    userId: v.string(),
    displayName: v.string(),
  },
  handler: async (ctx, args) => {
    args.id = args.id.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    const x3 = {
      id: args.id,
      userId: args.userId,
      displayName: args.displayName,
      joinedAt: new Date().toISOString(),
    };

    const x2 = await ctx.db
      .query('authorsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', args.id))
      .unique();

    if (x2 === null) {
      if (!((x0 !== null))) {
        throw new Error('forbidden');
      }

      await ctx.db.insert('authorsV1x0x0Xbd7Ce2B', x3);
    } else {
      const x10 = { ...x2, ...x3 };

      if (!(((x0 === x2.userId) && (x0 === x10.userId)))) {
        throw new Error('forbidden');
      }

      await ctx.db.patch('authorsV1x0x0Xbd7Ce2B', x2._id, x3);
    }

    const x4 = await ctx.db
      .query('authorsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', args.id))
      .unique();

    if (x4 === null) {
      throw new Error('the written row could not be read back');
    }

    return {
      id: x4.id,
      userId: x4.userId,
      displayName: x4.displayName,
      bio: x4.bio,
      joinedAt: x4.joinedAt,
    };
  },
});
```
Imports: import type * as pgUXjbQD6_V1x0x0_upsertAuthor from "../pgUXjbQD6/V1x0x0/upsertAuthor.js";; import { v } from 'convex/values';; import { mutation } from '../../_generated/server';; import type { ConvexClient } from 'convex/browser';; import { makeFunctionReference } from 'convex/server';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import type { Runner } from '../runner.ts';; import { mutation } from '../../_generated/server.ts';
Runtime helpers: validateSchema
Kotlin:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_upsertAuthor from "../pgUXjbQD6/V1x0x0/upsertAuthor.js";
...
  "pgUXjbQD6/V1x0x0/upsertAuthor": typeof pgUXjbQD6_V1x0x0_upsertAuthor;
--- artifacts/convex/pgUXjbQD6/V1x0x0/upsertAuthor.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server';

export const upsertAuthor = mutation({
  args: {
    id: v.string(),
    userId: v.string(),
    displayName: v.string(),
  },
  handler: async (ctx, args) => {
    args.id = args.id.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    const x3 = {
      id: args.id,
      userId: args.userId,
      displayName: args.displayName,
      joinedAt: new Date().toISOString(),
    };

    const x2 = await ctx.db
      .query('authorsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', args.id))
      .unique();

    if (x2 === null) {
      if (!((x0 !== null))) {
        throw new Error('forbidden');
      }

      await ctx.db.insert('authorsV1x0x0Xbd7Ce2B', x3);
    } else {
      const x10 = { ...x2, ...x3 };

      if (!(((x0 === x2.userId) && (x0 === x10.userId)))) {
        throw new Error('forbidden');
      }

      await ctx.db.patch('authorsV1x0x0Xbd7Ce2B', x2._id, x3);
    }

    const x4 = await ctx.db
      .query('authorsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', args.id))
      .unique();

    if (x4 === null) {
      throw new Error('the written row could not be read back');
    }

    return {
      id: x4.id,
      userId: x4.userId,
      displayName: x4.displayName,
      bio: x4.bio,
      joinedAt: x4.joinedAt,
    };
  },
});
--- src/main/kotlin/connector/DslDatabaseConnectorConvexConnector/UpsertAuthor.kt
package com.github.primegraph.dsldatabaseconnectorconvexconnector.DslDatabaseConnectorConvexConnector.connector

import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.jsonElementOfAny
import com.github.primegraph.core.runtime.ktJson

import dev.convex.android.ConvexClient
import java.nio.ByteBuffer
import java.nio.ByteOrder
import java.util.Base64
import kotlinx.serialization.Contextual
import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.boolean
import kotlinx.serialization.json.booleanOrNull
import kotlinx.serialization.json.decodeFromJsonElement
import kotlinx.serialization.json.doubleOrNull
import kotlinx.serialization.json.encodeToJsonElement
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.long
import kotlinx.serialization.json.longOrNull

object UpsertAuthor {
    /**
     * 
     *
     * @param id
     * @param userId
     * @param displayName
     */
    @Serializable

    data class Input (

        @Contextual @SerialName(value = "id")
        val id: java.util.UUID,

        @SerialName(value = "userId")
        val userId: kotlin.String,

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
    internal fun zeroInput(): Input =
        Input(id = java.util.UUID(0L, 0L), userId = "", displayName = "")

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

    private fun convexWrapped(value: JsonObject, key: String): String? {
        if (value.size != 1) {
            return null
        }
        val slot = value[key]
        return if (slot is JsonPrimitive && slot.isString) slot.content else null
    }

    private fun convexLongOf(encoded: String): Long =
        ByteBuffer.wrap(Base64.getDecoder().decode(encoded))
            .order(ByteOrder.LITTLE_ENDIAN)
            .getLong()

    private fun convexDoubleOf(encoded: String): Double =
        ByteBuffer.wrap(Base64.getDecoder().decode(encoded))
            .order(ByteOrder.LITTLE_ENDIAN)
            .getDouble()

    // A position the graph declares an integer, a number or binary is lowered
    // from the deployment's own spelling; any other node is already JSON.
    fun convexReadInteger(value: JsonElement): JsonElement {
        val encoded = (value as? JsonObject)?.let { convexWrapped(it, "\$integer") } ?: return value
        return JsonPrimitive(convexLongOf(encoded))
    }

    fun convexReadFloat(value: JsonElement): JsonElement {
        val encoded = (value as? JsonObject)?.let { convexWrapped(it, "\$float") } ?: return value
        return JsonPrimitive(convexDoubleOf(encoded))
    }

    fun convexReadBytes(value: JsonElement): JsonElement {
        val encoded = (value as? JsonObject)?.let { convexWrapped(it, "\$bytes") } ?: return value
        return JsonPrimitive(encoded)
    }

    // The SDK's encoder takes maps, lists, JSON primitives and byte arrays and
    // refuses every other instance, so one of those states itself as its JSON.
    private fun convexSendable(value: Any?): Any? = when (value) {
        null, is String, is Boolean, is Number, is ByteArray -> value
        is Map<*, *> -> convexSendableMap(value)
        is List<*> -> value.map { convexSendable(it) }
        else -> convexPlain(jsonElementOfAny(value))
    }

    internal fun convexSendableMap(value: Map<*, *>): Map<String, Any?> =
        value.entries.associate { (k, v) -> k.toString() to convexSendable(v) }

    // A slot the graph left untyped takes the answer as plain Kotlin values, the
    // same shapes a free-form JSON slot holds everywhere else.
    fun convexPlain(value: JsonElement): Any? = when (value) {
        is JsonNull -> null
        is JsonObject -> value.mapValues { convexPlain(it.value) }
        is JsonArray -> value.map { convexPlain(it) }
        is JsonPrimitive -> convexPlainPrimitive(value)
    }

    private fun convexPlainPrimitive(value: JsonPrimitive): Any? = when {
        value.isString -> value.content
        value.booleanOrNull != null -> value.boolean
        value.longOrNull != null -> value.long
        else -> value.doubleOrNull
    }

    // The codec writes a byte array as base64 text and a whole number as an
    // integer; a position declared binary or a number goes out in the kind the
    // deployment's validator takes.
    internal fun convexToBytes(value: Any): Any =
        if (value is String) Base64.getDecoder().decode(value) else value

    internal fun convexToFloat(value: Any): Any =
        if (value is Number) value.toDouble() else value

    internal fun convexArgsMap(value: Any?): Map<String, Any?> =
        (value as? Map<*, *>)?.entries?.associate { (k, v) -> k.toString() to v } ?: emptyMap()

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

    suspend operator fun invoke(client: ConvexClient, input: Input): Map<String, Any?> {
        val x1 = ktJson.encodeToJsonElement(input).jsonObject

        val x0: Map<String, Any?> = convexArgsMap(convexPlain(x1))

        val x2 = client.mutation<JsonElement>(
            "pgUXjbQD6/V1x0x0/upsertAuthor:upsertAuthor",
            x0,
        )

        return outputOf(x2)
    }
}
```
Imports: import type * as pgUXjbQD6_V1x0x0_upsertAuthor from "../pgUXjbQD6/V1x0x0/upsertAuthor.js";; import { v } from 'convex/values';; import { mutation } from '../../_generated/server';; import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import dev.convex.android.ConvexClient; import java.nio.ByteBuffer; import java.nio.ByteOrder; import java.util.Base64; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.boolean; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.encodeToJsonElement; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.long; import kotlinx.serialization.json.longOrNull
Runtime helpers: DslError, DslThrow, integralJson, jsonElementOfAny, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorConvexConnector/UpsertAuthor.swift
import ConvexMobile
import Foundation
import PrimeGraphCore
import Runtime

public enum UpsertAuthor {
    public struct Input: Codable, Hashable, Sendable {

        public var id: UUID
        public var userId: String
        public var displayName: String

        public init(id: UUID, userId: String, displayName: String) {
            self.id = id
            self.userId = userId
            self.displayName = displayName
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case id
            case userId
            case displayName
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(id.uuidString.lowercased(), forKey: .id)
            try container.encode(userId, forKey: .userId)
            try container.encode(displayName, forKey: .displayName)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            id: UUID(uuid: (0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0)),
            userId: "",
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

    private static func outputOf(_ value: Any?) throws -> Output {
        try Validators.check1(value, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: value as Any,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(client: ConvexClient, input: Input) async throws -> Output {
        let x0 = try Runtime.jsonEncoder().encode(input)
        let x1 = try Runtime.jsonDecoder().decode(ConvexJson.self, from: x0)
        let x2 = try ConvexJson.arguments(x1)

        let x3: ConvexJson = try await client.mutation(
            "pgUXjbQD6/V1x0x0/upsertAuthor:upsertAuthor",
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
import type * as pgUXjbQD6_V1x0x0_upsertAuthor from "../pgUXjbQD6/V1x0x0/upsertAuthor.js";
...
  "pgUXjbQD6/V1x0x0/upsertAuthor": typeof pgUXjbQD6_V1x0x0_upsertAuthor;
--- artifacts/convex/pgUXjbQD6/V1x0x0/upsertAuthor.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server';

export const upsertAuthor = mutation({
  args: {
    id: v.string(),
    userId: v.string(),
    displayName: v.string(),
  },
  handler: async (ctx, args) => {
    args.id = args.id.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    const x3 = {
      id: args.id,
      userId: args.userId,
      displayName: args.displayName,
      joinedAt: new Date().toISOString(),
    };

    const x2 = await ctx.db
      .query('authorsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', args.id))
      .unique();

    if (x2 === null) {
      if (!((x0 !== null))) {
        throw new Error('forbidden');
      }

      await ctx.db.insert('authorsV1x0x0Xbd7Ce2B', x3);
    } else {
      const x10 = { ...x2, ...x3 };

      if (!(((x0 === x2.userId) && (x0 === x10.userId)))) {
        throw new Error('forbidden');
      }

      await ctx.db.patch('authorsV1x0x0Xbd7Ce2B', x2._id, x3);
    }

    const x4 = await ctx.db
      .query('authorsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', args.id))
      .unique();

    if (x4 === null) {
      throw new Error('the written row could not be read back');
    }

    return {
      id: x4.id,
      userId: x4.userId,
      displayName: x4.displayName,
      bio: x4.bio,
      joinedAt: x4.joinedAt,
    };
  },
});
```
Imports: import ConvexMobile; import Foundation; import PrimeGraphCore; import Runtime; import type * as pgUXjbQD6_V1x0x0_upsertAuthor from "../pgUXjbQD6/V1x0x0/upsertAuthor.js";; import { v } from 'convex/values';; import { mutation } from '../../_generated/server';
Runtime helpers: jsonDecoder, jsonEncoder, jsonTypeName, validationError
Python:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_upsertAuthor from "../pgUXjbQD6/V1x0x0/upsertAuthor.js";
...
  "pgUXjbQD6/V1x0x0/upsertAuthor": typeof pgUXjbQD6_V1x0x0_upsertAuthor;
--- artifacts/convex/pgUXjbQD6/V1x0x0/upsertAuthor.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server';

export const upsertAuthor = mutation({
  args: {
    id: v.string(),
    userId: v.string(),
    displayName: v.string(),
  },
  handler: async (ctx, args) => {
    args.id = args.id.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    const x3 = {
      id: args.id,
      userId: args.userId,
      displayName: args.displayName,
      joinedAt: new Date().toISOString(),
    };

    const x2 = await ctx.db
      .query('authorsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', args.id))
      .unique();

    if (x2 === null) {
      if (!((x0 !== null))) {
        throw new Error('forbidden');
      }

      await ctx.db.insert('authorsV1x0x0Xbd7Ce2B', x3);
    } else {
      const x10 = { ...x2, ...x3 };

      if (!(((x0 === x2.userId) && (x0 === x10.userId)))) {
        throw new Error('forbidden');
      }

      await ctx.db.patch('authorsV1x0x0Xbd7Ce2B', x2._id, x3);
    }

    const x4 = await ctx.db
      .query('authorsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', args.id))
      .unique();

    if (x4 === null) {
      throw new Error('the written row could not be read back');
    }

    return {
      id: x4.id,
      userId: x4.userId,
      displayName: x4.displayName,
      bio: x4.bio,
      joinedAt: x4.joinedAt,
    };
  },
});
--- src/connector/DslDatabaseConnectorConvexConnector/server/__init__.py
from .units.upsert_author import UpsertAuthor
...
    'UpsertAuthor',
--- src/connector/DslDatabaseConnectorConvexConnector/server/units/upsert_author.py
from __future__ import annotations

import json

from typing import Annotated, Any, ClassVar, Dict, List, Optional

from pydantic import BaseModel, ConfigDict, Field, StrictStr, StringConstraints, TypeAdapter

from convex import ConvexClient
from primegraph_dsldatabaseconnectorconvexconnector import runtime
from typing_extensions import Self
import pprint

__all__ = ['UpsertAuthor']


class Input(BaseModel):
    """
    Input
    """
    id: Annotated[StrictStr, StringConstraints(to_lower=True)]
    user_id: StrictStr = Field(..., validation_alias="userId", serialization_alias="userId")
    display_name: StrictStr = Field(
        ...,
        validation_alias="displayName",
        serialization_alias="displayName",
    )
    __properties: ClassVar[List[str]] = ["id", "userId", "displayName"]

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
            "userId": obj.get("userId"),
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
        user_id="",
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


async def UpsertAuthor(client: ConvexClient, input: Input) -> Output:
    x1 = client.mutation(
        "pgUXjbQD6/V1x0x0/upsertAuthor:upsertAuthor",
        {
            "id": input.id,
            "userId": input.user_id,
            "displayName": input.display_name,
        },
    )

    return _validate_output(runtime.validate_schema(Dict[str, Any], x1))
```
Imports: import type * as pgUXjbQD6_V1x0x0_upsertAuthor from "../pgUXjbQD6/V1x0x0/upsertAuthor.js";; import { v } from 'convex/values';; import { mutation } from '../../_generated/server';; from .units.upsert_author import UpsertAuthor; from __future__ import annotations; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional; from pydantic import BaseModel, ConfigDict, Field, StrictStr, StringConstraints, TypeAdapter; from convex import ConvexClient; from primegraph_dsldatabaseconnectorconvexconnector import runtime; from typing_extensions import Self; import pprint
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
##### operation.convex.update (PublishDocument (dsl-database-connector-convex))
DSL:
```
PublishDocument:
  kind: update
  target: dsl-database-entity-convex.yaml#/Documents
  input:
    kind: internal
    schema:
      type: object
      required:
        - documentId
        - updatedAt
        - collaborator
      properties:
        documentId:
          type: string
          format: uuid
        updatedAt:
          type: string
          format: date-time
        collaborator:
          type: string
  output:
    kind: internal
    schema:
      type: object
  access: null
  key: ${input.documentId}
  where: null
  limit: null
  patch:
    - op: set
      field: status
      value: '"published"'
    - op: increment
      field: revision
      value: '1'
    - op: append
      field: collaborators
      value: ${input.collaborator}
    - op: unset
      field: archivedAt
```
TypeScript:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_publishDocument from "../pgUXjbQD6/V1x0x0/publishDocument.js";
...
  "pgUXjbQD6/V1x0x0/publishDocument": typeof pgUXjbQD6_V1x0x0_publishDocument;
--- artifacts/convex/pgUXjbQD6/V1x0x0/publishDocument.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server';

export const publishDocument = mutation({
  args: {
    documentId: v.string(),
    updatedAt: v.string(),
    collaborator: v.string(),
  },
  handler: async (ctx, args) => {
    args.documentId = args.documentId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    const x2 = await ctx.db
      .query('documentsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', args.documentId))
      .unique();

    if (x2 === null) {
      throw new Error('no row matched');
    }

    if (!(['editor'].some((x9) => x9 === (x1 === null ? null : String(x1['role']))))) {
      throw new Error('forbidden');
    }

    await ctx.db.patch('documentsV1x0x0Xbd7Ce2B', x2._id, {
      status: 'published' as const,
      revision: (x2.revision ?? 0n) + BigInt(1),
      collaborators: [...(x2.collaborators ?? []), args.collaborator],
      archivedAt: null,
    });

    const x3 = await ctx.db.get('documentsV1x0x0Xbd7Ce2B', x2._id);

    if (x3 === null) {
      throw new Error('the written row could not be read back');
    }

    return {
      id: x3.id,
      authorId: x3.authorId,
      title: x3.title,
      body: x3.body,
      status: x3.status,
      revision: x3.revision,
      collaborators: x3.collaborators,
      embedding: x3.embedding,
      archivedAt: x3.archivedAt,
      updatedAt: x3.updatedAt,
    };
  },
});
--- src/connector/DslDatabaseConnectorConvexConnector/client/PublishDocument.ts
import type { ConvexClient } from 'convex/browser';
import { makeFunctionReference } from 'convex/server';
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
  documentId: string;
  /**
   * @type {Date}
   * @memberof Input
   */
  updatedAt: Date;
  /**
   * @type {string}
   * @memberof Input
   */
  collaborator: string;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'documentId': ((json['documentId']).toLowerCase()),
    'updatedAt': (new Date(json['updatedAt'])),
    'collaborator': json['collaborator'],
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
    'documentId': ((value['documentId']).toLowerCase()),
    'updatedAt': ((value['updatedAt']).toISOString()),
    'collaborator': value['collaborator'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    documentId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    updatedAt: z.string().datetime({ offset: true }),
    collaborator: z.string(),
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
    documentId: "00000000-0000-0000-0000-000000000000",
    updatedAt: new Date(0),
    collaborator: "",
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

async function unit(client: ConvexClient, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await client.mutation(
    makeFunctionReference<'mutation'>('pgUXjbQD6/V1x0x0/publishDocument:publishDocument'),
    {
      documentId: x0.documentId,
      updatedAt: x0.updatedAt,
      collaborator: x0.collaborator,
    },
  );

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1, '$'));
}

export { unit as PublishDocument };
--- src/connector/DslDatabaseConnectorConvexConnector/client/index.ts
export * from './PublishDocument.ts';
--- src/connector/DslDatabaseConnectorConvexConnector/server/PublishDocument.ts
import type { Runner } from '../runner.ts';
import { makeFunctionReference } from 'convex/server';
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
  documentId: string;
  /**
   * @type {Date}
   * @memberof Input
   */
  updatedAt: Date;
  /**
   * @type {string}
   * @memberof Input
   */
  collaborator: string;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'documentId': ((json['documentId']).toLowerCase()),
    'updatedAt': (new Date(json['updatedAt'])),
    'collaborator': json['collaborator'],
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
    'documentId': ((value['documentId']).toLowerCase()),
    'updatedAt': ((value['updatedAt']).toISOString()),
    'collaborator': value['collaborator'],
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    documentId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    updatedAt: z.string().datetime({ offset: true }),
    collaborator: z.string(),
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
    documentId: "00000000-0000-0000-0000-000000000000",
    updatedAt: new Date(0),
    collaborator: "",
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

async function unit(runner: Runner, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await runner.mutation(
    makeFunctionReference<'mutation'>('pgUXjbQD6/V1x0x0/publishDocument:publishDocument'),
    {
      documentId: x0.documentId,
      updatedAt: x0.updatedAt,
      collaborator: x0.collaborator,
    },
  );

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1, '$'));
}

export { unit as PublishDocument };
--- src/connector/DslDatabaseConnectorConvexConnector/server/index.ts
export * from './PublishDocument.ts';
--- src/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_publishDocument from "../pgUXjbQD6/V1x0x0/publishDocument.js";
...
  "pgUXjbQD6/V1x0x0/publishDocument": typeof pgUXjbQD6_V1x0x0_publishDocument;
--- src/convex/pgUXjbQD6/V1x0x0/publishDocument.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server.ts';

export const publishDocument = mutation({
  args: {
    documentId: v.string(),
    updatedAt: v.string(),
    collaborator: v.string(),
  },
  handler: async (ctx, args) => {
    args.documentId = args.documentId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    const x2 = await ctx.db
      .query('documentsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', args.documentId))
      .unique();

    if (x2 === null) {
      throw new Error('no row matched');
    }

    if (!(['editor'].some((x9) => x9 === (x1 === null ? null : String(x1['role']))))) {
      throw new Error('forbidden');
    }

    await ctx.db.patch('documentsV1x0x0Xbd7Ce2B', x2._id, {
      status: 'published' as const,
      revision: (x2.revision ?? 0n) + BigInt(1),
      collaborators: [...(x2.collaborators ?? []), args.collaborator],
      archivedAt: null,
    });

    const x3 = await ctx.db.get('documentsV1x0x0Xbd7Ce2B', x2._id);

    if (x3 === null) {
      throw new Error('the written row could not be read back');
    }

    return {
      id: x3.id,
      authorId: x3.authorId,
      title: x3.title,
      body: x3.body,
      status: x3.status,
      revision: x3.revision,
      collaborators: x3.collaborators,
      embedding: x3.embedding,
      archivedAt: x3.archivedAt,
      updatedAt: x3.updatedAt,
    };
  },
});
```
Imports: import type * as pgUXjbQD6_V1x0x0_publishDocument from "../pgUXjbQD6/V1x0x0/publishDocument.js";; import { v } from 'convex/values';; import { mutation } from '../../_generated/server';; import type { ConvexClient } from 'convex/browser';; import { makeFunctionReference } from 'convex/server';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import type { Runner } from '../runner.ts';; import { mutation } from '../../_generated/server.ts';
Runtime helpers: validateSchema
Kotlin:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_publishDocument from "../pgUXjbQD6/V1x0x0/publishDocument.js";
...
  "pgUXjbQD6/V1x0x0/publishDocument": typeof pgUXjbQD6_V1x0x0_publishDocument;
--- artifacts/convex/pgUXjbQD6/V1x0x0/publishDocument.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server';

export const publishDocument = mutation({
  args: {
    documentId: v.string(),
    updatedAt: v.string(),
    collaborator: v.string(),
  },
  handler: async (ctx, args) => {
    args.documentId = args.documentId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    const x2 = await ctx.db
      .query('documentsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', args.documentId))
      .unique();

    if (x2 === null) {
      throw new Error('no row matched');
    }

    if (!(['editor'].some((x9) => x9 === (x1 === null ? null : String(x1['role']))))) {
      throw new Error('forbidden');
    }

    await ctx.db.patch('documentsV1x0x0Xbd7Ce2B', x2._id, {
      status: 'published' as const,
      revision: (x2.revision ?? 0n) + BigInt(1),
      collaborators: [...(x2.collaborators ?? []), args.collaborator],
      archivedAt: null,
    });

    const x3 = await ctx.db.get('documentsV1x0x0Xbd7Ce2B', x2._id);

    if (x3 === null) {
      throw new Error('the written row could not be read back');
    }

    return {
      id: x3.id,
      authorId: x3.authorId,
      title: x3.title,
      body: x3.body,
      status: x3.status,
      revision: x3.revision,
      collaborators: x3.collaborators,
      embedding: x3.embedding,
      archivedAt: x3.archivedAt,
      updatedAt: x3.updatedAt,
    };
  },
});
--- src/main/kotlin/connector/DslDatabaseConnectorConvexConnector/PublishDocument.kt
package com.github.primegraph.dsldatabaseconnectorconvexconnector.DslDatabaseConnectorConvexConnector.connector

import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.jsonElementOfAny
import com.github.primegraph.core.runtime.ktJson

import dev.convex.android.ConvexClient
import java.nio.ByteBuffer
import java.nio.ByteOrder
import java.util.Base64
import kotlinx.serialization.Contextual
import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.boolean
import kotlinx.serialization.json.booleanOrNull
import kotlinx.serialization.json.decodeFromJsonElement
import kotlinx.serialization.json.doubleOrNull
import kotlinx.serialization.json.encodeToJsonElement
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.long
import kotlinx.serialization.json.longOrNull

object PublishDocument {
    /**
     * 
     *
     * @param documentId
     * @param updatedAt
     * @param collaborator
     */
    @Serializable

    data class Input (

        @Contextual @SerialName(value = "documentId")
        val documentId: java.util.UUID,

        @Contextual @SerialName(value = "updatedAt")
        val updatedAt: java.time.OffsetDateTime,

        @SerialName(value = "collaborator")
        val collaborator: kotlin.String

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
        documentId = java.util.UUID(0L, 0L),
        updatedAt = java.time.Instant.EPOCH.atOffset(java.time.ZoneOffset.UTC),
        collaborator = "",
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

    private fun convexWrapped(value: JsonObject, key: String): String? {
        if (value.size != 1) {
            return null
        }
        val slot = value[key]
        return if (slot is JsonPrimitive && slot.isString) slot.content else null
    }

    private fun convexLongOf(encoded: String): Long =
        ByteBuffer.wrap(Base64.getDecoder().decode(encoded))
            .order(ByteOrder.LITTLE_ENDIAN)
            .getLong()

    private fun convexDoubleOf(encoded: String): Double =
        ByteBuffer.wrap(Base64.getDecoder().decode(encoded))
            .order(ByteOrder.LITTLE_ENDIAN)
            .getDouble()

    // A position the graph declares an integer, a number or binary is lowered
    // from the deployment's own spelling; any other node is already JSON.
    fun convexReadInteger(value: JsonElement): JsonElement {
        val encoded = (value as? JsonObject)?.let { convexWrapped(it, "\$integer") } ?: return value
        return JsonPrimitive(convexLongOf(encoded))
    }

    fun convexReadFloat(value: JsonElement): JsonElement {
        val encoded = (value as? JsonObject)?.let { convexWrapped(it, "\$float") } ?: return value
        return JsonPrimitive(convexDoubleOf(encoded))
    }

    fun convexReadBytes(value: JsonElement): JsonElement {
        val encoded = (value as? JsonObject)?.let { convexWrapped(it, "\$bytes") } ?: return value
        return JsonPrimitive(encoded)
    }

    // The SDK's encoder takes maps, lists, JSON primitives and byte arrays and
    // refuses every other instance, so one of those states itself as its JSON.
    private fun convexSendable(value: Any?): Any? = when (value) {
        null, is String, is Boolean, is Number, is ByteArray -> value
        is Map<*, *> -> convexSendableMap(value)
        is List<*> -> value.map { convexSendable(it) }
        else -> convexPlain(jsonElementOfAny(value))
    }

    internal fun convexSendableMap(value: Map<*, *>): Map<String, Any?> =
        value.entries.associate { (k, v) -> k.toString() to convexSendable(v) }

    // A slot the graph left untyped takes the answer as plain Kotlin values, the
    // same shapes a free-form JSON slot holds everywhere else.
    fun convexPlain(value: JsonElement): Any? = when (value) {
        is JsonNull -> null
        is JsonObject -> value.mapValues { convexPlain(it.value) }
        is JsonArray -> value.map { convexPlain(it) }
        is JsonPrimitive -> convexPlainPrimitive(value)
    }

    private fun convexPlainPrimitive(value: JsonPrimitive): Any? = when {
        value.isString -> value.content
        value.booleanOrNull != null -> value.boolean
        value.longOrNull != null -> value.long
        else -> value.doubleOrNull
    }

    // The codec writes a byte array as base64 text and a whole number as an
    // integer; a position declared binary or a number goes out in the kind the
    // deployment's validator takes.
    internal fun convexToBytes(value: Any): Any =
        if (value is String) Base64.getDecoder().decode(value) else value

    internal fun convexToFloat(value: Any): Any =
        if (value is Number) value.toDouble() else value

    internal fun convexArgsMap(value: Any?): Map<String, Any?> =
        (value as? Map<*, *>)?.entries?.associate { (k, v) -> k.toString() to v } ?: emptyMap()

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

    suspend operator fun invoke(client: ConvexClient, input: Input): Map<String, Any?> {
        val x1 = ktJson.encodeToJsonElement(input).jsonObject

        val x0: Map<String, Any?> = convexArgsMap(convexPlain(x1))

        val x2 = client.mutation<JsonElement>(
            "pgUXjbQD6/V1x0x0/publishDocument:publishDocument",
            x0,
        )

        return outputOf(x2)
    }
}
```
Imports: import type * as pgUXjbQD6_V1x0x0_publishDocument from "../pgUXjbQD6/V1x0x0/publishDocument.js";; import { v } from 'convex/values';; import { mutation } from '../../_generated/server';; import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import dev.convex.android.ConvexClient; import java.nio.ByteBuffer; import java.nio.ByteOrder; import java.util.Base64; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.boolean; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.encodeToJsonElement; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.long; import kotlinx.serialization.json.longOrNull
Runtime helpers: DslError, DslThrow, integralJson, jsonElementOfAny, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorConvexConnector/PublishDocument.swift
import ConvexMobile
import Foundation
import PrimeGraphCore
import Runtime

public enum PublishDocument {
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

        public var documentId: UUID
        public var updatedAt: Date
        public var collaborator: String

        public init(documentId: UUID, updatedAt: Date, collaborator: String) {
            self.documentId = documentId
            self.updatedAt = updatedAt
            self.collaborator = collaborator
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case documentId
            case updatedAt
            case collaborator
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(documentId.uuidString.lowercased(), forKey: .documentId)
            try container.encode(InstantWire(updatedAt), forKey: .updatedAt)
            try container.encode(collaborator, forKey: .collaborator)
        }

        // Decodable protocol methods

        public init(from decoder: Decoder) throws {
            let container = try decoder.container(keyedBy: CodingKeys.self)
            documentId = try container.decode(UUID.self, forKey: .documentId)
            updatedAt = try container.decode(InstantWire.self, forKey: .updatedAt).value
            collaborator = try container.decode(String.self, forKey: .collaborator)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            documentId: UUID(uuid: (0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0)),
            updatedAt: Date(timeIntervalSince1970: 0),
            collaborator: ""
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

    public static func callAsFunction(client: ConvexClient, input: Input) async throws -> Output {
        let x0 = try Runtime.jsonEncoder().encode(input)
        let x1 = try Runtime.jsonDecoder().decode(ConvexJson.self, from: x0)
        let x2 = try ConvexJson.arguments(x1)

        let x3: ConvexJson = try await client.mutation(
            "pgUXjbQD6/V1x0x0/publishDocument:publishDocument",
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
import type * as pgUXjbQD6_V1x0x0_publishDocument from "../pgUXjbQD6/V1x0x0/publishDocument.js";
...
  "pgUXjbQD6/V1x0x0/publishDocument": typeof pgUXjbQD6_V1x0x0_publishDocument;
--- artifacts/convex/pgUXjbQD6/V1x0x0/publishDocument.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server';

export const publishDocument = mutation({
  args: {
    documentId: v.string(),
    updatedAt: v.string(),
    collaborator: v.string(),
  },
  handler: async (ctx, args) => {
    args.documentId = args.documentId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    const x2 = await ctx.db
      .query('documentsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', args.documentId))
      .unique();

    if (x2 === null) {
      throw new Error('no row matched');
    }

    if (!(['editor'].some((x9) => x9 === (x1 === null ? null : String(x1['role']))))) {
      throw new Error('forbidden');
    }

    await ctx.db.patch('documentsV1x0x0Xbd7Ce2B', x2._id, {
      status: 'published' as const,
      revision: (x2.revision ?? 0n) + BigInt(1),
      collaborators: [...(x2.collaborators ?? []), args.collaborator],
      archivedAt: null,
    });

    const x3 = await ctx.db.get('documentsV1x0x0Xbd7Ce2B', x2._id);

    if (x3 === null) {
      throw new Error('the written row could not be read back');
    }

    return {
      id: x3.id,
      authorId: x3.authorId,
      title: x3.title,
      body: x3.body,
      status: x3.status,
      revision: x3.revision,
      collaborators: x3.collaborators,
      embedding: x3.embedding,
      archivedAt: x3.archivedAt,
      updatedAt: x3.updatedAt,
    };
  },
});
```
Imports: import ConvexMobile; import Foundation; import PrimeGraphCore; import Runtime; import type * as pgUXjbQD6_V1x0x0_publishDocument from "../pgUXjbQD6/V1x0x0/publishDocument.js";; import { v } from 'convex/values';; import { mutation } from '../../_generated/server';
Runtime helpers: jsonDecoder, jsonEncoder, jsonTypeName, parseInstant, validationError
Python:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_publishDocument from "../pgUXjbQD6/V1x0x0/publishDocument.js";
...
  "pgUXjbQD6/V1x0x0/publishDocument": typeof pgUXjbQD6_V1x0x0_publishDocument;
--- artifacts/convex/pgUXjbQD6/V1x0x0/publishDocument.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server';

export const publishDocument = mutation({
  args: {
    documentId: v.string(),
    updatedAt: v.string(),
    collaborator: v.string(),
  },
  handler: async (ctx, args) => {
    args.documentId = args.documentId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    const x2 = await ctx.db
      .query('documentsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', args.documentId))
      .unique();

    if (x2 === null) {
      throw new Error('no row matched');
    }

    if (!(['editor'].some((x9) => x9 === (x1 === null ? null : String(x1['role']))))) {
      throw new Error('forbidden');
    }

    await ctx.db.patch('documentsV1x0x0Xbd7Ce2B', x2._id, {
      status: 'published' as const,
      revision: (x2.revision ?? 0n) + BigInt(1),
      collaborators: [...(x2.collaborators ?? []), args.collaborator],
      archivedAt: null,
    });

    const x3 = await ctx.db.get('documentsV1x0x0Xbd7Ce2B', x2._id);

    if (x3 === null) {
      throw new Error('the written row could not be read back');
    }

    return {
      id: x3.id,
      authorId: x3.authorId,
      title: x3.title,
      body: x3.body,
      status: x3.status,
      revision: x3.revision,
      collaborators: x3.collaborators,
      embedding: x3.embedding,
      archivedAt: x3.archivedAt,
      updatedAt: x3.updatedAt,
    };
  },
});
--- src/connector/DslDatabaseConnectorConvexConnector/server/__init__.py
from .units.publish_document import PublishDocument
...
    'PublishDocument',
--- src/connector/DslDatabaseConnectorConvexConnector/server/units/publish_document.py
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
    StrictStr,
    StringConstraints,
    TypeAdapter,
)

from convex import ConvexClient
from primegraph_core import instant_text, instant_value
from primegraph_dsldatabaseconnectorconvexconnector import runtime
from typing_extensions import Self
import pprint

__all__ = ['PublishDocument']


class Input(BaseModel):
    """
    Input
    """
    document_id: Annotated[StrictStr, StringConstraints(to_lower=True)] = Field(
        ...,
        validation_alias="documentId",
        serialization_alias="documentId",
    )
    updated_at: Annotated[
        datetime,
        BeforeValidator(instant_value),
        PlainSerializer(instant_text, return_type=str, when_used="json"),
    ] = Field(..., validation_alias="updatedAt", serialization_alias="updatedAt")
    collaborator: StrictStr
    __properties: ClassVar[List[str]] = ["documentId", "updatedAt", "collaborator"]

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
            "documentId": obj.get("documentId"),
            "updatedAt": obj.get("updatedAt"),
            "collaborator": obj.get("collaborator")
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
        document_id="00000000-0000-0000-0000-000000000000",
        updated_at=datetime(1970, 1, 1, tzinfo=timezone.utc),
        collaborator="",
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


async def PublishDocument(client: ConvexClient, input: Input) -> Output:
    x1 = client.mutation(
        "pgUXjbQD6/V1x0x0/publishDocument:publishDocument",
        {
            "documentId": input.document_id,
            "updatedAt": instant_text(input.updated_at),
            "collaborator": input.collaborator,
        },
    )

    return _validate_output(runtime.validate_schema(Dict[str, Any], x1))
```
Imports: import type * as pgUXjbQD6_V1x0x0_publishDocument from "../pgUXjbQD6/V1x0x0/publishDocument.js";; import { v } from 'convex/values';; import { mutation } from '../../_generated/server';; from .units.publish_document import PublishDocument; from __future__ import annotations; from datetime import datetime, timezone; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional; from pydantic import (; from convex import ConvexClient; from primegraph_core import instant_text, instant_value; from primegraph_dsldatabaseconnectorconvexconnector import runtime; from typing_extensions import Self; import pprint
Runtime helpers: validate_schema
##### operation.convex.update (ArchiveDrafts (dsl-database-connector-convex))
DSL:
```
ArchiveDrafts:
  kind: update
  target: dsl-database-entity-convex.yaml#/Documents
  input:
    kind: internal
    schema:
      type: object
      required:
        - authorId
        - archivedAt
      properties:
        authorId:
          type: string
          format: uuid
        archivedAt:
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
      - field: authorId
        op: eq
        value: ${input.authorId}
      - field: status
        op: eq
        value: '"draft"'
  limit: '200'
  patch:
    - op: set
      field: archivedAt
      value: ${input.archivedAt}
    - op: remove
      field: collaborators
      value: '"pending"'
```
TypeScript:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_archiveDrafts from "../pgUXjbQD6/V1x0x0/archiveDrafts.js";
...
  "pgUXjbQD6/V1x0x0/archiveDrafts": typeof pgUXjbQD6_V1x0x0_archiveDrafts;
--- artifacts/convex/pgUXjbQD6/V1x0x0/archiveDrafts.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server';

export const archiveDrafts = mutation({
  args: {
    authorId: v.string(),
    archivedAt: v.string(),
  },
  handler: async (ctx, args) => {
    args.authorId = args.authorId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    if (!(['editor'].some((x9) => x9 === (x1 === null ? null : String(x1['role']))))) {
      return { count: 0 };
    }

    const x2 = await ctx.db
      .query('documentsV1x0x0Xbd7Ce2B')
      .filter((q) => q.and(q.eq(q.field('authorId'), args.authorId), q.eq(q.field('status'), 'draft')))
      .order('asc')
      .take(Number(200));

    for (const x3 of x2) {
      await ctx.db.patch('documentsV1x0x0Xbd7Ce2B', x3._id, {
        archivedAt: args.archivedAt,
        collaborators: (x3.collaborators ?? []).filter((x9) => x9 !== 'pending'),
      });
    }

    return { count: x2.length };
  },
});
--- src/connector/DslDatabaseConnectorConvexConnector/client/ArchiveDrafts.ts
import type { ConvexClient } from 'convex/browser';
import { makeFunctionReference } from 'convex/server';
import { convex } from '../convex-values.ts';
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
  authorId: string;
  /**
   * @type {Date}
   * @memberof Input
   */
  archivedAt: Date;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'authorId': ((json['authorId']).toLowerCase()),
    'archivedAt': (new Date(json['archivedAt'])),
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
    'authorId': ((value['authorId']).toLowerCase()),
    'archivedAt': ((value['archivedAt']).toISOString()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    authorId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    archivedAt: z.string().datetime({ offset: true }),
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
    authorId: "00000000-0000-0000-0000-000000000000",
    archivedAt: new Date(0),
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

async function unit(client: ConvexClient, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await client.mutation(
    makeFunctionReference<'mutation'>('pgUXjbQD6/V1x0x0/archiveDrafts:archiveDrafts'),
    {
      authorId: x0.authorId,
      archivedAt: x0.archivedAt,
    },
  );

  const x2 = (
    (x0: any): any => {
      function x1(x2: any): any {
        if (x2 == null || typeof x2 !== 'object') {
          return x2;
        }
        const x3 = { ...x2 };
        const x4 = x3.count;
        if (x4 != null) {
          x3.count = convex.fromInt64(x4);
        }
        return x3;
      }
      return x1(x0);
    }
  )(x1);

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x2, '$'));
}

export { unit as ArchiveDrafts };
--- src/connector/DslDatabaseConnectorConvexConnector/client/index.ts
export * from './ArchiveDrafts.ts';
--- src/connector/DslDatabaseConnectorConvexConnector/server/ArchiveDrafts.ts
import type { Runner } from '../runner.ts';
import { makeFunctionReference } from 'convex/server';
import { convex } from '../convex-values.ts';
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
  authorId: string;
  /**
   * @type {Date}
   * @memberof Input
   */
  archivedAt: Date;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'authorId': ((json['authorId']).toLowerCase()),
    'archivedAt': (new Date(json['archivedAt'])),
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
    'authorId': ((value['authorId']).toLowerCase()),
    'archivedAt': ((value['archivedAt']).toISOString()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    authorId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
    archivedAt: z.string().datetime({ offset: true }),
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
    authorId: "00000000-0000-0000-0000-000000000000",
    archivedAt: new Date(0),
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

async function unit(runner: Runner, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await runner.mutation(
    makeFunctionReference<'mutation'>('pgUXjbQD6/V1x0x0/archiveDrafts:archiveDrafts'),
    {
      authorId: x0.authorId,
      archivedAt: x0.archivedAt,
    },
  );

  const x2 = (
    (x0: any): any => {
      function x1(x2: any): any {
        if (x2 == null || typeof x2 !== 'object') {
          return x2;
        }
        const x3 = { ...x2 };
        const x4 = x3.count;
        if (x4 != null) {
          x3.count = convex.fromInt64(x4);
        }
        return x3;
      }
      return x1(x0);
    }
  )(x1);

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x2, '$'));
}

export { unit as ArchiveDrafts };
--- src/connector/DslDatabaseConnectorConvexConnector/server/index.ts
export * from './ArchiveDrafts.ts';
--- src/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_archiveDrafts from "../pgUXjbQD6/V1x0x0/archiveDrafts.js";
...
  "pgUXjbQD6/V1x0x0/archiveDrafts": typeof pgUXjbQD6_V1x0x0_archiveDrafts;
--- src/convex/pgUXjbQD6/V1x0x0/archiveDrafts.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server.ts';

export const archiveDrafts = mutation({
  args: {
    authorId: v.string(),
    archivedAt: v.string(),
  },
  handler: async (ctx, args) => {
    args.authorId = args.authorId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    if (!(['editor'].some((x9) => x9 === (x1 === null ? null : String(x1['role']))))) {
      return { count: 0 };
    }

    const x2 = await ctx.db
      .query('documentsV1x0x0Xbd7Ce2B')
      .filter((q) => q.and(q.eq(q.field('authorId'), args.authorId), q.eq(q.field('status'), 'draft')))
      .order('asc')
      .take(Number(200));

    for (const x3 of x2) {
      await ctx.db.patch('documentsV1x0x0Xbd7Ce2B', x3._id, {
        archivedAt: args.archivedAt,
        collaborators: (x3.collaborators ?? []).filter((x9) => x9 !== 'pending'),
      });
    }

    return { count: x2.length };
  },
});
```
Imports: import type * as pgUXjbQD6_V1x0x0_archiveDrafts from "../pgUXjbQD6/V1x0x0/archiveDrafts.js";; import { v } from 'convex/values';; import { mutation } from '../../_generated/server';; import type { ConvexClient } from 'convex/browser';; import { makeFunctionReference } from 'convex/server';; import { convex } from '../convex-values.ts';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import type { Runner } from '../runner.ts';; import { mutation } from '../../_generated/server.ts';
Runtime helpers: validateSchema
Kotlin:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_archiveDrafts from "../pgUXjbQD6/V1x0x0/archiveDrafts.js";
...
  "pgUXjbQD6/V1x0x0/archiveDrafts": typeof pgUXjbQD6_V1x0x0_archiveDrafts;
--- artifacts/convex/pgUXjbQD6/V1x0x0/archiveDrafts.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server';

export const archiveDrafts = mutation({
  args: {
    authorId: v.string(),
    archivedAt: v.string(),
  },
  handler: async (ctx, args) => {
    args.authorId = args.authorId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    if (!(['editor'].some((x9) => x9 === (x1 === null ? null : String(x1['role']))))) {
      return { count: 0 };
    }

    const x2 = await ctx.db
      .query('documentsV1x0x0Xbd7Ce2B')
      .filter((q) => q.and(q.eq(q.field('authorId'), args.authorId), q.eq(q.field('status'), 'draft')))
      .order('asc')
      .take(Number(200));

    for (const x3 of x2) {
      await ctx.db.patch('documentsV1x0x0Xbd7Ce2B', x3._id, {
        archivedAt: args.archivedAt,
        collaborators: (x3.collaborators ?? []).filter((x9) => x9 !== 'pending'),
      });
    }

    return { count: x2.length };
  },
});
--- src/main/kotlin/connector/DslDatabaseConnectorConvexConnector/ArchiveDrafts.kt
package com.github.primegraph.dsldatabaseconnectorconvexconnector.DslDatabaseConnectorConvexConnector.connector

import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.jsonElementOfAny
import com.github.primegraph.core.runtime.ktJson

import dev.convex.android.ConvexClient
import java.nio.ByteBuffer
import java.nio.ByteOrder
import java.util.Base64
import kotlinx.serialization.Contextual
import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.boolean
import kotlinx.serialization.json.booleanOrNull
import kotlinx.serialization.json.decodeFromJsonElement
import kotlinx.serialization.json.doubleOrNull
import kotlinx.serialization.json.encodeToJsonElement
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.long
import kotlinx.serialization.json.longOrNull

object ArchiveDrafts {
    /**
     * 
     *
     * @param authorId
     * @param archivedAt
     */
    @Serializable

    data class Input (

        @Contextual @SerialName(value = "authorId")
        val authorId: java.util.UUID,

        @Contextual @SerialName(value = "archivedAt")
        val archivedAt: java.time.OffsetDateTime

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
        authorId = java.util.UUID(0L, 0L),
        archivedAt = java.time.Instant.EPOCH.atOffset(java.time.ZoneOffset.UTC),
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

    private fun convexWrapped(value: JsonObject, key: String): String? {
        if (value.size != 1) {
            return null
        }
        val slot = value[key]
        return if (slot is JsonPrimitive && slot.isString) slot.content else null
    }

    private fun convexLongOf(encoded: String): Long =
        ByteBuffer.wrap(Base64.getDecoder().decode(encoded))
            .order(ByteOrder.LITTLE_ENDIAN)
            .getLong()

    private fun convexDoubleOf(encoded: String): Double =
        ByteBuffer.wrap(Base64.getDecoder().decode(encoded))
            .order(ByteOrder.LITTLE_ENDIAN)
            .getDouble()

    // A position the graph declares an integer, a number or binary is lowered
    // from the deployment's own spelling; any other node is already JSON.
    fun convexReadInteger(value: JsonElement): JsonElement {
        val encoded = (value as? JsonObject)?.let { convexWrapped(it, "\$integer") } ?: return value
        return JsonPrimitive(convexLongOf(encoded))
    }

    fun convexReadFloat(value: JsonElement): JsonElement {
        val encoded = (value as? JsonObject)?.let { convexWrapped(it, "\$float") } ?: return value
        return JsonPrimitive(convexDoubleOf(encoded))
    }

    fun convexReadBytes(value: JsonElement): JsonElement {
        val encoded = (value as? JsonObject)?.let { convexWrapped(it, "\$bytes") } ?: return value
        return JsonPrimitive(encoded)
    }

    // The SDK's encoder takes maps, lists, JSON primitives and byte arrays and
    // refuses every other instance, so one of those states itself as its JSON.
    private fun convexSendable(value: Any?): Any? = when (value) {
        null, is String, is Boolean, is Number, is ByteArray -> value
        is Map<*, *> -> convexSendableMap(value)
        is List<*> -> value.map { convexSendable(it) }
        else -> convexPlain(jsonElementOfAny(value))
    }

    internal fun convexSendableMap(value: Map<*, *>): Map<String, Any?> =
        value.entries.associate { (k, v) -> k.toString() to convexSendable(v) }

    // A slot the graph left untyped takes the answer as plain Kotlin values, the
    // same shapes a free-form JSON slot holds everywhere else.
    fun convexPlain(value: JsonElement): Any? = when (value) {
        is JsonNull -> null
        is JsonObject -> value.mapValues { convexPlain(it.value) }
        is JsonArray -> value.map { convexPlain(it) }
        is JsonPrimitive -> convexPlainPrimitive(value)
    }

    private fun convexPlainPrimitive(value: JsonPrimitive): Any? = when {
        value.isString -> value.content
        value.booleanOrNull != null -> value.boolean
        value.longOrNull != null -> value.long
        else -> value.doubleOrNull
    }

    // The codec writes a byte array as base64 text and a whole number as an
    // integer; a position declared binary or a number goes out in the kind the
    // deployment's validator takes.
    internal fun convexToBytes(value: Any): Any =
        if (value is String) Base64.getDecoder().decode(value) else value

    internal fun convexToFloat(value: Any): Any =
        if (value is Number) value.toDouble() else value

    internal fun convexArgsMap(value: Any?): Map<String, Any?> =
        (value as? Map<*, *>)?.entries?.associate { (k, v) -> k.toString() to v } ?: emptyMap()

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

    private fun outputOf(value: JsonElement): Output {
        validateOutput(value)
        return ktJson.decodeFromJsonElement(integralJson(value))
    }

    suspend operator fun invoke(client: ConvexClient, input: Input): Output {
        val x1 = ktJson.encodeToJsonElement(input).jsonObject

        val x0: Map<String, Any?> = convexArgsMap(convexPlain(x1))

        val x2 = client.mutation<JsonElement>(
            "pgUXjbQD6/V1x0x0/archiveDrafts:archiveDrafts",
            x0,
        )

        return outputOf(object {
            fun x1(x2: JsonElement): JsonElement {
                val x3 = (x2 as? JsonObject)?.toMutableMap() ?: return x2
                val x4 = x3["count"]
                if (x4 != null) {
                    x3["count"] = convexReadInteger(x4)
                }
                return JsonObject(x3)
            }
        }.x1(x2))
    }
}
```
Imports: import type * as pgUXjbQD6_V1x0x0_archiveDrafts from "../pgUXjbQD6/V1x0x0/archiveDrafts.js";; import { v } from 'convex/values';; import { mutation } from '../../_generated/server';; import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import dev.convex.android.ConvexClient; import java.nio.ByteBuffer; import java.nio.ByteOrder; import java.util.Base64; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.boolean; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.encodeToJsonElement; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.long; import kotlinx.serialization.json.longOrNull
Runtime helpers: DslError, DslThrow, integralJson, jsonElementOfAny, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorConvexConnector/ArchiveDrafts.swift
import ConvexMobile
import Foundation
import PrimeGraphCore
import Runtime

public enum ArchiveDrafts {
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

        public var authorId: UUID
        public var archivedAt: Date

        public init(authorId: UUID, archivedAt: Date) {
            self.authorId = authorId
            self.archivedAt = archivedAt
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case authorId
            case archivedAt
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(authorId.uuidString.lowercased(), forKey: .authorId)
            try container.encode(InstantWire(archivedAt), forKey: .archivedAt)
        }

        // Decodable protocol methods

        public init(from decoder: Decoder) throws {
            let container = try decoder.container(keyedBy: CodingKeys.self)
            authorId = try container.decode(UUID.self, forKey: .authorId)
            archivedAt = try container.decode(InstantWire.self, forKey: .archivedAt).value
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            authorId: UUID(uuid: (0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0)),
            archivedAt: Date(timeIntervalSince1970: 0)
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

    private static func answerOf(_ x0: ConvexJson) -> ConvexJson {
        func x1(_ x2: ConvexJson) -> ConvexJson {
            guard case .object(var x3) = x2 else {
                return x2
            }
            if let x4 = x3["count"] {
                x3["count"] = ConvexJson.readInteger(x4)
            }
            return ConvexJson(x3)
        }
        return x1(x0)
    }

    private static func outputOf(_ value: Any?) throws -> Output {
        try Validators.check1(value, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: value as Any,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(client: ConvexClient, input: Input) async throws -> Output {
        let x0 = try Runtime.jsonEncoder().encode(input)
        let x1 = try Runtime.jsonDecoder().decode(ConvexJson.self, from: x0)
        let x2 = try ConvexJson.arguments(x1)

        let x3: ConvexJson = try await client.mutation(
            "pgUXjbQD6/V1x0x0/archiveDrafts:archiveDrafts",
            with: x2
        )

        let x4 = try JSONSerialization.jsonObject(
            with: try Runtime.jsonEncoder().encode(answerOf(x3)),
            options: [.fragmentsAllowed]
        )

        return try outputOf(x4)
    }
}
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_archiveDrafts from "../pgUXjbQD6/V1x0x0/archiveDrafts.js";
...
  "pgUXjbQD6/V1x0x0/archiveDrafts": typeof pgUXjbQD6_V1x0x0_archiveDrafts;
--- artifacts/convex/pgUXjbQD6/V1x0x0/archiveDrafts.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server';

export const archiveDrafts = mutation({
  args: {
    authorId: v.string(),
    archivedAt: v.string(),
  },
  handler: async (ctx, args) => {
    args.authorId = args.authorId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    if (!(['editor'].some((x9) => x9 === (x1 === null ? null : String(x1['role']))))) {
      return { count: 0 };
    }

    const x2 = await ctx.db
      .query('documentsV1x0x0Xbd7Ce2B')
      .filter((q) => q.and(q.eq(q.field('authorId'), args.authorId), q.eq(q.field('status'), 'draft')))
      .order('asc')
      .take(Number(200));

    for (const x3 of x2) {
      await ctx.db.patch('documentsV1x0x0Xbd7Ce2B', x3._id, {
        archivedAt: args.archivedAt,
        collaborators: (x3.collaborators ?? []).filter((x9) => x9 !== 'pending'),
      });
    }

    return { count: x2.length };
  },
});
```
Imports: import ConvexMobile; import Foundation; import PrimeGraphCore; import Runtime; import type * as pgUXjbQD6_V1x0x0_archiveDrafts from "../pgUXjbQD6/V1x0x0/archiveDrafts.js";; import { v } from 'convex/values';; import { mutation } from '../../_generated/server';
Runtime helpers: isJsonInteger, jsonDecoder, jsonEncoder, jsonTypeName, parseInstant, refuseNonFinite, validationError
Python:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_archiveDrafts from "../pgUXjbQD6/V1x0x0/archiveDrafts.js";
...
  "pgUXjbQD6/V1x0x0/archiveDrafts": typeof pgUXjbQD6_V1x0x0_archiveDrafts;
--- artifacts/convex/pgUXjbQD6/V1x0x0/archiveDrafts.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server';

export const archiveDrafts = mutation({
  args: {
    authorId: v.string(),
    archivedAt: v.string(),
  },
  handler: async (ctx, args) => {
    args.authorId = args.authorId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    if (!(['editor'].some((x9) => x9 === (x1 === null ? null : String(x1['role']))))) {
      return { count: 0 };
    }

    const x2 = await ctx.db
      .query('documentsV1x0x0Xbd7Ce2B')
      .filter((q) => q.and(q.eq(q.field('authorId'), args.authorId), q.eq(q.field('status'), 'draft')))
      .order('asc')
      .take(Number(200));

    for (const x3 of x2) {
      await ctx.db.patch('documentsV1x0x0Xbd7Ce2B', x3._id, {
        archivedAt: args.archivedAt,
        collaborators: (x3.collaborators ?? []).filter((x9) => x9 !== 'pending'),
      });
    }

    return { count: x2.length };
  },
});
--- src/connector/DslDatabaseConnectorConvexConnector/server/__init__.py
from .units.archive_drafts import ArchiveDrafts
...
    'ArchiveDrafts',
--- src/connector/DslDatabaseConnectorConvexConnector/server/units/archive_drafts.py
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

from convex import ConvexClient
from primegraph_core import instant_text, instant_value, whole_int
from primegraph_dsldatabaseconnectorconvexconnector import runtime
from typing_extensions import Self
import pprint

__all__ = ['ArchiveDrafts']


class Validators:
    class Check1(BaseModel):
        model_config = ConfigDict(extra='forbid')
        count: Annotated[StrictInt, BeforeValidator(whole_int)]


class Input(BaseModel):
    """
    Input
    """
    author_id: Annotated[StrictStr, StringConstraints(to_lower=True)] = Field(
        ...,
        validation_alias="authorId",
        serialization_alias="authorId",
    )
    archived_at: Annotated[
        datetime,
        BeforeValidator(instant_value),
        PlainSerializer(instant_text, return_type=str, when_used="json"),
    ] = Field(..., validation_alias="archivedAt", serialization_alias="archivedAt")
    __properties: ClassVar[List[str]] = ["authorId", "archivedAt"]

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
            "authorId": obj.get("authorId"),
            "archivedAt": obj.get("archivedAt")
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
        author_id="00000000-0000-0000-0000-000000000000",
        archived_at=datetime(1970, 1, 1, tzinfo=timezone.utc),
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


async def ArchiveDrafts(client: ConvexClient, input: Input) -> Output:
    x1 = client.mutation(
        "pgUXjbQD6/V1x0x0/archiveDrafts:archiveDrafts",
        {
            "authorId": input.author_id,
            "archivedAt": instant_text(input.archived_at),
        },
    )

    return Output.validate_value(runtime.validate_schema(Validators.Check1, x1))
```
Imports: import type * as pgUXjbQD6_V1x0x0_archiveDrafts from "../pgUXjbQD6/V1x0x0/archiveDrafts.js";; import { v } from 'convex/values';; import { mutation } from '../../_generated/server';; from .units.archive_drafts import ArchiveDrafts; from __future__ import annotations; from datetime import datetime, timezone; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional; from pydantic import (; from convex import ConvexClient; from primegraph_core import instant_text, instant_value, whole_int; from primegraph_dsldatabaseconnectorconvexconnector import runtime; from typing_extensions import Self; import pprint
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
##### operation.convex.delete (DeleteDocument (dsl-database-connector-convex))
DSL:
```
DeleteDocument:
  kind: delete
  target: dsl-database-entity-convex.yaml#/Documents
  input:
    kind: internal
    schema:
      type: object
      required:
        - documentId
      properties:
        documentId:
          type: string
          format: uuid
  output:
    kind: internal
    schema:
      type: object
  access: null
  key: ${input.documentId}
  where: null
  limit: null
```
TypeScript:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_deleteDocument from "../pgUXjbQD6/V1x0x0/deleteDocument.js";
...
  "pgUXjbQD6/V1x0x0/deleteDocument": typeof pgUXjbQD6_V1x0x0_deleteDocument;
--- artifacts/convex/pgUXjbQD6/V1x0x0/deleteDocument.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server';

export const deleteDocument = mutation({
  args: {
    documentId: v.string(),
  },
  handler: async (ctx, args) => {
    args.documentId = args.documentId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    if (!(['editor'].some((x9) => x9 === (x1 === null ? null : String(x1['role']))))) {
      throw new Error('forbidden');
    }

    const x2 = await ctx.db
      .query('documentsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', args.documentId))
      .unique();

    if (x2 === null) {
      return null;
    }

    const x3 = {
      id: x2.id,
      authorId: x2.authorId,
      title: x2.title,
      body: x2.body,
      status: x2.status,
      revision: x2.revision,
      collaborators: x2.collaborators,
      embedding: x2.embedding,
      archivedAt: x2.archivedAt,
      updatedAt: x2.updatedAt,
    };

    await ctx.db.delete('documentsV1x0x0Xbd7Ce2B', x2._id);

    return x3;
  },
});
--- src/connector/DslDatabaseConnectorConvexConnector/client/DeleteDocument.ts
import type { ConvexClient } from 'convex/browser';
import { makeFunctionReference } from 'convex/server';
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
  documentId: string;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'documentId': ((json['documentId']).toLowerCase()),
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
    'documentId': ((value['documentId']).toLowerCase()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    documentId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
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
    documentId: "00000000-0000-0000-0000-000000000000",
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

async function unit(client: ConvexClient, input: Input): Promise<Output | null> {
  const x0 = InputToJSON(input);

  const x1 = await client.mutation(
    makeFunctionReference<'mutation'>('pgUXjbQD6/V1x0x0/deleteDocument:deleteDocument'),
    {
      documentId: x0.documentId,
    },
  );

  return x1 !== null && x1 !== undefined ? OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1, '$')) : null;
}

export { unit as DeleteDocument };
--- src/connector/DslDatabaseConnectorConvexConnector/client/index.ts
export * from './DeleteDocument.ts';
--- src/connector/DslDatabaseConnectorConvexConnector/server/DeleteDocument.ts
import type { Runner } from '../runner.ts';
import { makeFunctionReference } from 'convex/server';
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
  documentId: string;
}

function InputFromJSON(json: any): Input {
  return InputFromJSONTyped(json, false);
}

function InputFromJSONTyped(json: any, ignoreDiscriminator: boolean): Input {
  if (json == null) {
    return json;
  }
  return {
    'documentId': ((json['documentId']).toLowerCase()),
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
    'documentId': ((value['documentId']).toLowerCase()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    documentId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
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
    documentId: "00000000-0000-0000-0000-000000000000",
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

async function unit(runner: Runner, input: Input): Promise<Output | null> {
  const x0 = InputToJSON(input);

  const x1 = await runner.mutation(
    makeFunctionReference<'mutation'>('pgUXjbQD6/V1x0x0/deleteDocument:deleteDocument'),
    {
      documentId: x0.documentId,
    },
  );

  return x1 !== null && x1 !== undefined ? OutputFromJSON(runtime.validateSchema(schemaOfOutput, x1, '$')) : null;
}

export { unit as DeleteDocument };
--- src/connector/DslDatabaseConnectorConvexConnector/server/index.ts
export * from './DeleteDocument.ts';
--- src/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_deleteDocument from "../pgUXjbQD6/V1x0x0/deleteDocument.js";
...
  "pgUXjbQD6/V1x0x0/deleteDocument": typeof pgUXjbQD6_V1x0x0_deleteDocument;
--- src/convex/pgUXjbQD6/V1x0x0/deleteDocument.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server.ts';

export const deleteDocument = mutation({
  args: {
    documentId: v.string(),
  },
  handler: async (ctx, args) => {
    args.documentId = args.documentId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    if (!(['editor'].some((x9) => x9 === (x1 === null ? null : String(x1['role']))))) {
      throw new Error('forbidden');
    }

    const x2 = await ctx.db
      .query('documentsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', args.documentId))
      .unique();

    if (x2 === null) {
      return null;
    }

    const x3 = {
      id: x2.id,
      authorId: x2.authorId,
      title: x2.title,
      body: x2.body,
      status: x2.status,
      revision: x2.revision,
      collaborators: x2.collaborators,
      embedding: x2.embedding,
      archivedAt: x2.archivedAt,
      updatedAt: x2.updatedAt,
    };

    await ctx.db.delete('documentsV1x0x0Xbd7Ce2B', x2._id);

    return x3;
  },
});
```
Imports: import type * as pgUXjbQD6_V1x0x0_deleteDocument from "../pgUXjbQD6/V1x0x0/deleteDocument.js";; import { v } from 'convex/values';; import { mutation } from '../../_generated/server';; import type { ConvexClient } from 'convex/browser';; import { makeFunctionReference } from 'convex/server';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import type { Runner } from '../runner.ts';; import { mutation } from '../../_generated/server.ts';
Runtime helpers: validateSchema
Kotlin:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_deleteDocument from "../pgUXjbQD6/V1x0x0/deleteDocument.js";
...
  "pgUXjbQD6/V1x0x0/deleteDocument": typeof pgUXjbQD6_V1x0x0_deleteDocument;
--- artifacts/convex/pgUXjbQD6/V1x0x0/deleteDocument.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server';

export const deleteDocument = mutation({
  args: {
    documentId: v.string(),
  },
  handler: async (ctx, args) => {
    args.documentId = args.documentId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    if (!(['editor'].some((x9) => x9 === (x1 === null ? null : String(x1['role']))))) {
      throw new Error('forbidden');
    }

    const x2 = await ctx.db
      .query('documentsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', args.documentId))
      .unique();

    if (x2 === null) {
      return null;
    }

    const x3 = {
      id: x2.id,
      authorId: x2.authorId,
      title: x2.title,
      body: x2.body,
      status: x2.status,
      revision: x2.revision,
      collaborators: x2.collaborators,
      embedding: x2.embedding,
      archivedAt: x2.archivedAt,
      updatedAt: x2.updatedAt,
    };

    await ctx.db.delete('documentsV1x0x0Xbd7Ce2B', x2._id);

    return x3;
  },
});
--- src/main/kotlin/connector/DslDatabaseConnectorConvexConnector/DeleteDocument.kt
package com.github.primegraph.dsldatabaseconnectorconvexconnector.DslDatabaseConnectorConvexConnector.connector

import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.jsonElementOfAny
import com.github.primegraph.core.runtime.ktJson

import dev.convex.android.ConvexClient
import java.nio.ByteBuffer
import java.nio.ByteOrder
import java.util.Base64
import kotlinx.serialization.Contextual
import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.boolean
import kotlinx.serialization.json.booleanOrNull
import kotlinx.serialization.json.decodeFromJsonElement
import kotlinx.serialization.json.doubleOrNull
import kotlinx.serialization.json.encodeToJsonElement
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.long
import kotlinx.serialization.json.longOrNull

object DeleteDocument {
    /**
     * 
     *
     * @param documentId
     */
    @Serializable

    data class Input (

        @Contextual @SerialName(value = "documentId")
        val documentId: java.util.UUID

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
    internal fun zeroInput(): Input = Input(documentId = java.util.UUID(0L, 0L))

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

    private fun convexWrapped(value: JsonObject, key: String): String? {
        if (value.size != 1) {
            return null
        }
        val slot = value[key]
        return if (slot is JsonPrimitive && slot.isString) slot.content else null
    }

    private fun convexLongOf(encoded: String): Long =
        ByteBuffer.wrap(Base64.getDecoder().decode(encoded))
            .order(ByteOrder.LITTLE_ENDIAN)
            .getLong()

    private fun convexDoubleOf(encoded: String): Double =
        ByteBuffer.wrap(Base64.getDecoder().decode(encoded))
            .order(ByteOrder.LITTLE_ENDIAN)
            .getDouble()

    // A position the graph declares an integer, a number or binary is lowered
    // from the deployment's own spelling; any other node is already JSON.
    fun convexReadInteger(value: JsonElement): JsonElement {
        val encoded = (value as? JsonObject)?.let { convexWrapped(it, "\$integer") } ?: return value
        return JsonPrimitive(convexLongOf(encoded))
    }

    fun convexReadFloat(value: JsonElement): JsonElement {
        val encoded = (value as? JsonObject)?.let { convexWrapped(it, "\$float") } ?: return value
        return JsonPrimitive(convexDoubleOf(encoded))
    }

    fun convexReadBytes(value: JsonElement): JsonElement {
        val encoded = (value as? JsonObject)?.let { convexWrapped(it, "\$bytes") } ?: return value
        return JsonPrimitive(encoded)
    }

    // The SDK's encoder takes maps, lists, JSON primitives and byte arrays and
    // refuses every other instance, so one of those states itself as its JSON.
    private fun convexSendable(value: Any?): Any? = when (value) {
        null, is String, is Boolean, is Number, is ByteArray -> value
        is Map<*, *> -> convexSendableMap(value)
        is List<*> -> value.map { convexSendable(it) }
        else -> convexPlain(jsonElementOfAny(value))
    }

    internal fun convexSendableMap(value: Map<*, *>): Map<String, Any?> =
        value.entries.associate { (k, v) -> k.toString() to convexSendable(v) }

    // A slot the graph left untyped takes the answer as plain Kotlin values, the
    // same shapes a free-form JSON slot holds everywhere else.
    fun convexPlain(value: JsonElement): Any? = when (value) {
        is JsonNull -> null
        is JsonObject -> value.mapValues { convexPlain(it.value) }
        is JsonArray -> value.map { convexPlain(it) }
        is JsonPrimitive -> convexPlainPrimitive(value)
    }

    private fun convexPlainPrimitive(value: JsonPrimitive): Any? = when {
        value.isString -> value.content
        value.booleanOrNull != null -> value.boolean
        value.longOrNull != null -> value.long
        else -> value.doubleOrNull
    }

    // The codec writes a byte array as base64 text and a whole number as an
    // integer; a position declared binary or a number goes out in the kind the
    // deployment's validator takes.
    internal fun convexToBytes(value: Any): Any =
        if (value is String) Base64.getDecoder().decode(value) else value

    internal fun convexToFloat(value: Any): Any =
        if (value is Number) value.toDouble() else value

    internal fun convexArgsMap(value: Any?): Map<String, Any?> =
        (value as? Map<*, *>)?.entries?.associate { (k, v) -> k.toString() to v } ?: emptyMap()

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

    suspend operator fun invoke(client: ConvexClient, input: Input): Map<String, Any?>? {
        val x1 = ktJson.encodeToJsonElement(input).jsonObject

        val x0: Map<String, Any?> = convexArgsMap(convexPlain(x1))

        val x2 = client.mutation<JsonElement>(
            "pgUXjbQD6/V1x0x0/deleteDocument:deleteDocument",
            x0,
        )

        return outputOf(x2)
    }
}
```
Imports: import type * as pgUXjbQD6_V1x0x0_deleteDocument from "../pgUXjbQD6/V1x0x0/deleteDocument.js";; import { v } from 'convex/values';; import { mutation } from '../../_generated/server';; import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import dev.convex.android.ConvexClient; import java.nio.ByteBuffer; import java.nio.ByteOrder; import java.util.Base64; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.boolean; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.encodeToJsonElement; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.long; import kotlinx.serialization.json.longOrNull
Runtime helpers: DslError, DslThrow, integralJson, jsonElementOfAny, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorConvexConnector/DeleteDocument.swift
import ConvexMobile
import Foundation
import PrimeGraphCore
import Runtime

public enum DeleteDocument {
    public struct Input: Codable, Hashable, Sendable {

        public var documentId: UUID

        public init(documentId: UUID) {
            self.documentId = documentId
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case documentId
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(documentId.uuidString.lowercased(), forKey: .documentId)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            documentId: UUID(uuid: (0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0))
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

    public static func callAsFunction(client: ConvexClient, input: Input) async throws -> Output? {
        let x0 = try Runtime.jsonEncoder().encode(input)
        let x1 = try Runtime.jsonDecoder().decode(ConvexJson.self, from: x0)
        let x2 = try ConvexJson.arguments(x1)

        let x3: ConvexJson = try await client.mutation(
            "pgUXjbQD6/V1x0x0/deleteDocument:deleteDocument",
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
import type * as pgUXjbQD6_V1x0x0_deleteDocument from "../pgUXjbQD6/V1x0x0/deleteDocument.js";
...
  "pgUXjbQD6/V1x0x0/deleteDocument": typeof pgUXjbQD6_V1x0x0_deleteDocument;
--- artifacts/convex/pgUXjbQD6/V1x0x0/deleteDocument.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server';

export const deleteDocument = mutation({
  args: {
    documentId: v.string(),
  },
  handler: async (ctx, args) => {
    args.documentId = args.documentId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    if (!(['editor'].some((x9) => x9 === (x1 === null ? null : String(x1['role']))))) {
      throw new Error('forbidden');
    }

    const x2 = await ctx.db
      .query('documentsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', args.documentId))
      .unique();

    if (x2 === null) {
      return null;
    }

    const x3 = {
      id: x2.id,
      authorId: x2.authorId,
      title: x2.title,
      body: x2.body,
      status: x2.status,
      revision: x2.revision,
      collaborators: x2.collaborators,
      embedding: x2.embedding,
      archivedAt: x2.archivedAt,
      updatedAt: x2.updatedAt,
    };

    await ctx.db.delete('documentsV1x0x0Xbd7Ce2B', x2._id);

    return x3;
  },
});
```
Imports: import ConvexMobile; import Foundation; import PrimeGraphCore; import Runtime; import type * as pgUXjbQD6_V1x0x0_deleteDocument from "../pgUXjbQD6/V1x0x0/deleteDocument.js";; import { v } from 'convex/values';; import { mutation } from '../../_generated/server';
Runtime helpers: jsonDecoder, jsonEncoder, jsonTypeName, validationError
Python:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_deleteDocument from "../pgUXjbQD6/V1x0x0/deleteDocument.js";
...
  "pgUXjbQD6/V1x0x0/deleteDocument": typeof pgUXjbQD6_V1x0x0_deleteDocument;
--- artifacts/convex/pgUXjbQD6/V1x0x0/deleteDocument.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server';

export const deleteDocument = mutation({
  args: {
    documentId: v.string(),
  },
  handler: async (ctx, args) => {
    args.documentId = args.documentId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    if (!(['editor'].some((x9) => x9 === (x1 === null ? null : String(x1['role']))))) {
      throw new Error('forbidden');
    }

    const x2 = await ctx.db
      .query('documentsV1x0x0Xbd7Ce2B')
      .withIndex('by_key', (q) => q.eq('id', args.documentId))
      .unique();

    if (x2 === null) {
      return null;
    }

    const x3 = {
      id: x2.id,
      authorId: x2.authorId,
      title: x2.title,
      body: x2.body,
      status: x2.status,
      revision: x2.revision,
      collaborators: x2.collaborators,
      embedding: x2.embedding,
      archivedAt: x2.archivedAt,
      updatedAt: x2.updatedAt,
    };

    await ctx.db.delete('documentsV1x0x0Xbd7Ce2B', x2._id);

    return x3;
  },
});
--- src/connector/DslDatabaseConnectorConvexConnector/server/__init__.py
from .units.delete_document import DeleteDocument
...
    'DeleteDocument',
--- src/connector/DslDatabaseConnectorConvexConnector/server/units/delete_document.py
from __future__ import annotations

import json

from typing import Annotated, Any, ClassVar, Dict, List, Optional

from pydantic import BaseModel, ConfigDict, Field, StrictStr, StringConstraints, TypeAdapter

from convex import ConvexClient
from primegraph_dsldatabaseconnectorconvexconnector import runtime
from typing_extensions import Self
import pprint

__all__ = ['DeleteDocument']


class Input(BaseModel):
    """
    Input
    """
    document_id: Annotated[StrictStr, StringConstraints(to_lower=True)] = Field(
        ...,
        validation_alias="documentId",
        serialization_alias="documentId",
    )
    __properties: ClassVar[List[str]] = ["documentId"]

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
            "documentId": obj.get("documentId")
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
        document_id="00000000-0000-0000-0000-000000000000",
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


async def DeleteDocument(client: ConvexClient, input: Input) -> Optional[Output]:
    x1 = client.mutation(
        "pgUXjbQD6/V1x0x0/deleteDocument:deleteDocument",
        {
            "documentId": input.document_id,
        },
    )

    return None if x1 is None else _validate_output(runtime.validate_schema(Dict[str, Any], x1))
```
Imports: import type * as pgUXjbQD6_V1x0x0_deleteDocument from "../pgUXjbQD6/V1x0x0/deleteDocument.js";; import { v } from 'convex/values';; import { mutation } from '../../_generated/server';; from .units.delete_document import DeleteDocument; from __future__ import annotations; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional; from pydantic import BaseModel, ConfigDict, Field, StrictStr, StringConstraints, TypeAdapter; from convex import ConvexClient; from primegraph_dsldatabaseconnectorconvexconnector import runtime; from typing_extensions import Self; import pprint
Runtime helpers: validate_schema
##### operation.convex.delete (RemoveDocumentTag (dsl-database-connector-convex))
DSL:
```
RemoveDocumentTag:
  kind: delete
  target: dsl-database-entity-convex.yaml#/DocumentTags
  input:
    kind: internal
    schema:
      type: object
      required:
        - documentId
        - tagId
      properties:
        documentId:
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
      - field: documentId
        op: eq
        value: ${input.documentId}
      - field: tagId
        op: eq
        value: ${input.tagId}
  limit: '1'
```
TypeScript:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_removeDocumentTag from "../pgUXjbQD6/V1x0x0/removeDocumentTag.js";
...
  "pgUXjbQD6/V1x0x0/removeDocumentTag": typeof pgUXjbQD6_V1x0x0_removeDocumentTag;
--- artifacts/convex/pgUXjbQD6/V1x0x0/removeDocumentTag.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server';

export const removeDocumentTag = mutation({
  args: {
    documentId: v.string(),
    tagId: v.string(),
  },
  handler: async (ctx, args) => {
    args.documentId = args.documentId.toLowerCase();
    args.tagId = args.tagId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    if (!(['editor'].some((x9) => x9 === (x1 === null ? null : String(x1['role']))))) {
      return { count: 0 };
    }

    const x2 = await ctx.db
      .query('documentTagsV1x0x0Xbd7Ce2B')
      .filter((q) =>
        q.and(q.eq(q.field('documentId'), args.documentId), q.eq(q.field('tagId'), args.tagId))
      )
      .order('asc')
      .take(Number(1));

    for (const x3 of x2) {
      await ctx.db.delete('documentTagsV1x0x0Xbd7Ce2B', x3._id);
    }

    return { count: x2.length };
  },
});
--- src/connector/DslDatabaseConnectorConvexConnector/client/RemoveDocumentTag.ts
import type { ConvexClient } from 'convex/browser';
import { makeFunctionReference } from 'convex/server';
import { convex } from '../convex-values.ts';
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
  documentId: string;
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
    'documentId': ((json['documentId']).toLowerCase()),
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
    'documentId': ((value['documentId']).toLowerCase()),
    'tagId': ((value['tagId']).toLowerCase()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    documentId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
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
    documentId: "00000000-0000-0000-0000-000000000000",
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

async function unit(client: ConvexClient, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await client.mutation(
    makeFunctionReference<'mutation'>('pgUXjbQD6/V1x0x0/removeDocumentTag:removeDocumentTag'),
    {
      documentId: x0.documentId,
      tagId: x0.tagId,
    },
  );

  const x2 = (
    (x0: any): any => {
      function x1(x2: any): any {
        if (x2 == null || typeof x2 !== 'object') {
          return x2;
        }
        const x3 = { ...x2 };
        const x4 = x3.count;
        if (x4 != null) {
          x3.count = convex.fromInt64(x4);
        }
        return x3;
      }
      return x1(x0);
    }
  )(x1);

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x2, '$'));
}

export { unit as RemoveDocumentTag };
--- src/connector/DslDatabaseConnectorConvexConnector/client/index.ts
export * from './RemoveDocumentTag.ts';
--- src/connector/DslDatabaseConnectorConvexConnector/server/RemoveDocumentTag.ts
import type { Runner } from '../runner.ts';
import { makeFunctionReference } from 'convex/server';
import { convex } from '../convex-values.ts';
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
  documentId: string;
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
    'documentId': ((json['documentId']).toLowerCase()),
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
    'documentId': ((value['documentId']).toLowerCase()),
    'tagId': ((value['tagId']).toLowerCase()),
  };
}

const schemaOfInput: import('zod').ZodType = z.lazy(() =>
  z.object({
    documentId: z.string().regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u),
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
    documentId: "00000000-0000-0000-0000-000000000000",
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

async function unit(runner: Runner, input: Input): Promise<Output> {
  const x0 = InputToJSON(input);

  const x1 = await runner.mutation(
    makeFunctionReference<'mutation'>('pgUXjbQD6/V1x0x0/removeDocumentTag:removeDocumentTag'),
    {
      documentId: x0.documentId,
      tagId: x0.tagId,
    },
  );

  const x2 = (
    (x0: any): any => {
      function x1(x2: any): any {
        if (x2 == null || typeof x2 !== 'object') {
          return x2;
        }
        const x3 = { ...x2 };
        const x4 = x3.count;
        if (x4 != null) {
          x3.count = convex.fromInt64(x4);
        }
        return x3;
      }
      return x1(x0);
    }
  )(x1);

  return OutputFromJSON(runtime.validateSchema(schemaOfOutput, x2, '$'));
}

export { unit as RemoveDocumentTag };
--- src/connector/DslDatabaseConnectorConvexConnector/server/index.ts
export * from './RemoveDocumentTag.ts';
--- src/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_removeDocumentTag from "../pgUXjbQD6/V1x0x0/removeDocumentTag.js";
...
  "pgUXjbQD6/V1x0x0/removeDocumentTag": typeof pgUXjbQD6_V1x0x0_removeDocumentTag;
--- src/convex/pgUXjbQD6/V1x0x0/removeDocumentTag.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server.ts';

export const removeDocumentTag = mutation({
  args: {
    documentId: v.string(),
    tagId: v.string(),
  },
  handler: async (ctx, args) => {
    args.documentId = args.documentId.toLowerCase();
    args.tagId = args.tagId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    if (!(['editor'].some((x9) => x9 === (x1 === null ? null : String(x1['role']))))) {
      return { count: 0 };
    }

    const x2 = await ctx.db
      .query('documentTagsV1x0x0Xbd7Ce2B')
      .filter((q) =>
        q.and(q.eq(q.field('documentId'), args.documentId), q.eq(q.field('tagId'), args.tagId))
      )
      .order('asc')
      .take(Number(1));

    for (const x3 of x2) {
      await ctx.db.delete('documentTagsV1x0x0Xbd7Ce2B', x3._id);
    }

    return { count: x2.length };
  },
});
```
Imports: import type * as pgUXjbQD6_V1x0x0_removeDocumentTag from "../pgUXjbQD6/V1x0x0/removeDocumentTag.js";; import { v } from 'convex/values';; import { mutation } from '../../_generated/server';; import type { ConvexClient } from 'convex/browser';; import { makeFunctionReference } from 'convex/server';; import { convex } from '../convex-values.ts';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import type { Runner } from '../runner.ts';; import { mutation } from '../../_generated/server.ts';
Runtime helpers: validateSchema
Kotlin:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_removeDocumentTag from "../pgUXjbQD6/V1x0x0/removeDocumentTag.js";
...
  "pgUXjbQD6/V1x0x0/removeDocumentTag": typeof pgUXjbQD6_V1x0x0_removeDocumentTag;
--- artifacts/convex/pgUXjbQD6/V1x0x0/removeDocumentTag.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server';

export const removeDocumentTag = mutation({
  args: {
    documentId: v.string(),
    tagId: v.string(),
  },
  handler: async (ctx, args) => {
    args.documentId = args.documentId.toLowerCase();
    args.tagId = args.tagId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    if (!(['editor'].some((x9) => x9 === (x1 === null ? null : String(x1['role']))))) {
      return { count: 0 };
    }

    const x2 = await ctx.db
      .query('documentTagsV1x0x0Xbd7Ce2B')
      .filter((q) =>
        q.and(q.eq(q.field('documentId'), args.documentId), q.eq(q.field('tagId'), args.tagId))
      )
      .order('asc')
      .take(Number(1));

    for (const x3 of x2) {
      await ctx.db.delete('documentTagsV1x0x0Xbd7Ce2B', x3._id);
    }

    return { count: x2.length };
  },
});
--- src/main/kotlin/connector/DslDatabaseConnectorConvexConnector/RemoveDocumentTag.kt
package com.github.primegraph.dsldatabaseconnectorconvexconnector.DslDatabaseConnectorConvexConnector.connector

import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.jsonElementOfAny
import com.github.primegraph.core.runtime.ktJson

import dev.convex.android.ConvexClient
import java.nio.ByteBuffer
import java.nio.ByteOrder
import java.util.Base64
import kotlinx.serialization.Contextual
import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.boolean
import kotlinx.serialization.json.booleanOrNull
import kotlinx.serialization.json.decodeFromJsonElement
import kotlinx.serialization.json.doubleOrNull
import kotlinx.serialization.json.encodeToJsonElement
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.long
import kotlinx.serialization.json.longOrNull

object RemoveDocumentTag {
    /**
     * 
     *
     * @param documentId
     * @param tagId
     */
    @Serializable

    data class Input (

        @Contextual @SerialName(value = "documentId")
        val documentId: java.util.UUID,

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
        documentId = java.util.UUID(0L, 0L),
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

    private fun convexWrapped(value: JsonObject, key: String): String? {
        if (value.size != 1) {
            return null
        }
        val slot = value[key]
        return if (slot is JsonPrimitive && slot.isString) slot.content else null
    }

    private fun convexLongOf(encoded: String): Long =
        ByteBuffer.wrap(Base64.getDecoder().decode(encoded))
            .order(ByteOrder.LITTLE_ENDIAN)
            .getLong()

    private fun convexDoubleOf(encoded: String): Double =
        ByteBuffer.wrap(Base64.getDecoder().decode(encoded))
            .order(ByteOrder.LITTLE_ENDIAN)
            .getDouble()

    // A position the graph declares an integer, a number or binary is lowered
    // from the deployment's own spelling; any other node is already JSON.
    fun convexReadInteger(value: JsonElement): JsonElement {
        val encoded = (value as? JsonObject)?.let { convexWrapped(it, "\$integer") } ?: return value
        return JsonPrimitive(convexLongOf(encoded))
    }

    fun convexReadFloat(value: JsonElement): JsonElement {
        val encoded = (value as? JsonObject)?.let { convexWrapped(it, "\$float") } ?: return value
        return JsonPrimitive(convexDoubleOf(encoded))
    }

    fun convexReadBytes(value: JsonElement): JsonElement {
        val encoded = (value as? JsonObject)?.let { convexWrapped(it, "\$bytes") } ?: return value
        return JsonPrimitive(encoded)
    }

    // The SDK's encoder takes maps, lists, JSON primitives and byte arrays and
    // refuses every other instance, so one of those states itself as its JSON.
    private fun convexSendable(value: Any?): Any? = when (value) {
        null, is String, is Boolean, is Number, is ByteArray -> value
        is Map<*, *> -> convexSendableMap(value)
        is List<*> -> value.map { convexSendable(it) }
        else -> convexPlain(jsonElementOfAny(value))
    }

    internal fun convexSendableMap(value: Map<*, *>): Map<String, Any?> =
        value.entries.associate { (k, v) -> k.toString() to convexSendable(v) }

    // A slot the graph left untyped takes the answer as plain Kotlin values, the
    // same shapes a free-form JSON slot holds everywhere else.
    fun convexPlain(value: JsonElement): Any? = when (value) {
        is JsonNull -> null
        is JsonObject -> value.mapValues { convexPlain(it.value) }
        is JsonArray -> value.map { convexPlain(it) }
        is JsonPrimitive -> convexPlainPrimitive(value)
    }

    private fun convexPlainPrimitive(value: JsonPrimitive): Any? = when {
        value.isString -> value.content
        value.booleanOrNull != null -> value.boolean
        value.longOrNull != null -> value.long
        else -> value.doubleOrNull
    }

    // The codec writes a byte array as base64 text and a whole number as an
    // integer; a position declared binary or a number goes out in the kind the
    // deployment's validator takes.
    internal fun convexToBytes(value: Any): Any =
        if (value is String) Base64.getDecoder().decode(value) else value

    internal fun convexToFloat(value: Any): Any =
        if (value is Number) value.toDouble() else value

    internal fun convexArgsMap(value: Any?): Map<String, Any?> =
        (value as? Map<*, *>)?.entries?.associate { (k, v) -> k.toString() to v } ?: emptyMap()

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

    private fun outputOf(value: JsonElement): Output {
        validateOutput(value)
        return ktJson.decodeFromJsonElement(integralJson(value))
    }

    suspend operator fun invoke(client: ConvexClient, input: Input): Output {
        val x1 = ktJson.encodeToJsonElement(input).jsonObject

        val x0: Map<String, Any?> = convexArgsMap(convexPlain(x1))

        val x2 = client.mutation<JsonElement>(
            "pgUXjbQD6/V1x0x0/removeDocumentTag:removeDocumentTag",
            x0,
        )

        return outputOf(object {
            fun x1(x2: JsonElement): JsonElement {
                val x3 = (x2 as? JsonObject)?.toMutableMap() ?: return x2
                val x4 = x3["count"]
                if (x4 != null) {
                    x3["count"] = convexReadInteger(x4)
                }
                return JsonObject(x3)
            }
        }.x1(x2))
    }
}
```
Imports: import type * as pgUXjbQD6_V1x0x0_removeDocumentTag from "../pgUXjbQD6/V1x0x0/removeDocumentTag.js";; import { v } from 'convex/values';; import { mutation } from '../../_generated/server';; import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import dev.convex.android.ConvexClient; import java.nio.ByteBuffer; import java.nio.ByteOrder; import java.util.Base64; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.boolean; import kotlinx.serialization.json.booleanOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.encodeToJsonElement; import kotlinx.serialization.json.jsonObject; import kotlinx.serialization.json.long; import kotlinx.serialization.json.longOrNull
Runtime helpers: DslError, DslThrow, integralJson, jsonElementOfAny, ktJson
Swift:
```
--- Sources/Connector/DslDatabaseConnectorConvexConnector/RemoveDocumentTag.swift
import ConvexMobile
import Foundation
import PrimeGraphCore
import Runtime

public enum RemoveDocumentTag {
    public struct Input: Codable, Hashable, Sendable {

        public var documentId: UUID
        public var tagId: UUID

        public init(documentId: UUID, tagId: UUID) {
            self.documentId = documentId
            self.tagId = tagId
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case documentId
            case tagId
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(documentId.uuidString.lowercased(), forKey: .documentId)
            try container.encode(tagId.uuidString.lowercased(), forKey: .tagId)
        }
    }

    /// The zero value of Input: every required field at the zero of its own type, every
    /// optional field absent.
    public static func InputZero() -> Input {
        return Input(
            documentId: UUID(uuid: (0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0)),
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

    private static func answerOf(_ x0: ConvexJson) -> ConvexJson {
        func x1(_ x2: ConvexJson) -> ConvexJson {
            guard case .object(var x3) = x2 else {
                return x2
            }
            if let x4 = x3["count"] {
                x3["count"] = ConvexJson.readInteger(x4)
            }
            return ConvexJson(x3)
        }
        return x1(x0)
    }

    private static func outputOf(_ value: Any?) throws -> Output {
        try Validators.check1(value, "$")

        let x1 = try JSONSerialization.data(
            withJSONObject: value as Any,
            options: [.fragmentsAllowed]
        )

        return try Runtime.jsonDecoder().decode(Output.self, from: x1)
    }

    public static func callAsFunction(client: ConvexClient, input: Input) async throws -> Output {
        let x0 = try Runtime.jsonEncoder().encode(input)
        let x1 = try Runtime.jsonDecoder().decode(ConvexJson.self, from: x0)
        let x2 = try ConvexJson.arguments(x1)

        let x3: ConvexJson = try await client.mutation(
            "pgUXjbQD6/V1x0x0/removeDocumentTag:removeDocumentTag",
            with: x2
        )

        let x4 = try JSONSerialization.jsonObject(
            with: try Runtime.jsonEncoder().encode(answerOf(x3)),
            options: [.fragmentsAllowed]
        )

        return try outputOf(x4)
    }
}
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_removeDocumentTag from "../pgUXjbQD6/V1x0x0/removeDocumentTag.js";
...
  "pgUXjbQD6/V1x0x0/removeDocumentTag": typeof pgUXjbQD6_V1x0x0_removeDocumentTag;
--- artifacts/convex/pgUXjbQD6/V1x0x0/removeDocumentTag.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server';

export const removeDocumentTag = mutation({
  args: {
    documentId: v.string(),
    tagId: v.string(),
  },
  handler: async (ctx, args) => {
    args.documentId = args.documentId.toLowerCase();
    args.tagId = args.tagId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    if (!(['editor'].some((x9) => x9 === (x1 === null ? null : String(x1['role']))))) {
      return { count: 0 };
    }

    const x2 = await ctx.db
      .query('documentTagsV1x0x0Xbd7Ce2B')
      .filter((q) =>
        q.and(q.eq(q.field('documentId'), args.documentId), q.eq(q.field('tagId'), args.tagId))
      )
      .order('asc')
      .take(Number(1));

    for (const x3 of x2) {
      await ctx.db.delete('documentTagsV1x0x0Xbd7Ce2B', x3._id);
    }

    return { count: x2.length };
  },
});
```
Imports: import ConvexMobile; import Foundation; import PrimeGraphCore; import Runtime; import type * as pgUXjbQD6_V1x0x0_removeDocumentTag from "../pgUXjbQD6/V1x0x0/removeDocumentTag.js";; import { v } from 'convex/values';; import { mutation } from '../../_generated/server';
Runtime helpers: isJsonInteger, jsonDecoder, jsonEncoder, jsonTypeName, refuseNonFinite, validationError
Python:
```
--- artifacts/convex/_generated/api.ts
import type * as pgUXjbQD6_V1x0x0_removeDocumentTag from "../pgUXjbQD6/V1x0x0/removeDocumentTag.js";
...
  "pgUXjbQD6/V1x0x0/removeDocumentTag": typeof pgUXjbQD6_V1x0x0_removeDocumentTag;
--- artifacts/convex/pgUXjbQD6/V1x0x0/removeDocumentTag.ts
import { v } from 'convex/values';
import { mutation } from '../../_generated/server';

export const removeDocumentTag = mutation({
  args: {
    documentId: v.string(),
    tagId: v.string(),
  },
  handler: async (ctx, args) => {
    args.documentId = args.documentId.toLowerCase();
    args.tagId = args.tagId.toLowerCase();

    const x1 = await ctx.auth.getUserIdentity();
    const x0 = x1 === null ? null : x1.subject;

    if (!(['editor'].some((x9) => x9 === (x1 === null ? null : String(x1['role']))))) {
      return { count: 0 };
    }

    const x2 = await ctx.db
      .query('documentTagsV1x0x0Xbd7Ce2B')
      .filter((q) =>
        q.and(q.eq(q.field('documentId'), args.documentId), q.eq(q.field('tagId'), args.tagId))
      )
      .order('asc')
      .take(Number(1));

    for (const x3 of x2) {
      await ctx.db.delete('documentTagsV1x0x0Xbd7Ce2B', x3._id);
    }

    return { count: x2.length };
  },
});
--- src/connector/DslDatabaseConnectorConvexConnector/server/__init__.py
from .units.remove_document_tag import RemoveDocumentTag
...
    'RemoveDocumentTag',
--- src/connector/DslDatabaseConnectorConvexConnector/server/units/remove_document_tag.py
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

from convex import ConvexClient
from primegraph_core import whole_int
from primegraph_dsldatabaseconnectorconvexconnector import runtime
from typing_extensions import Self
import pprint

__all__ = ['RemoveDocumentTag']


class Validators:
    class Check1(BaseModel):
        model_config = ConfigDict(extra='forbid')
        count: Annotated[StrictInt, BeforeValidator(whole_int)]


class Input(BaseModel):
    """
    Input
    """
    document_id: Annotated[StrictStr, StringConstraints(to_lower=True)] = Field(
        ...,
        validation_alias="documentId",
        serialization_alias="documentId",
    )
    tag_id: Annotated[StrictStr, StringConstraints(to_lower=True)] = Field(
        ...,
        validation_alias="tagId",
        serialization_alias="tagId",
    )
    __properties: ClassVar[List[str]] = ["documentId", "tagId"]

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
            "documentId": obj.get("documentId"),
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
        document_id="00000000-0000-0000-0000-000000000000",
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


async def RemoveDocumentTag(client: ConvexClient, input: Input) -> Output:
    x1 = client.mutation(
        "pgUXjbQD6/V1x0x0/removeDocumentTag:removeDocumentTag",
        {
            "documentId": input.document_id,
            "tagId": input.tag_id,
        },
    )

    return Output.validate_value(runtime.validate_schema(Validators.Check1, x1))
```
Imports: import type * as pgUXjbQD6_V1x0x0_removeDocumentTag from "../pgUXjbQD6/V1x0x0/removeDocumentTag.js";; import { v } from 'convex/values';; import { mutation } from '../../_generated/server';; from .units.remove_document_tag import RemoveDocumentTag; from __future__ import annotations; import json; from typing import Annotated, Any, ClassVar, Dict, List, Optional; from pydantic import (; from convex import ConvexClient; from primegraph_core import whole_int; from primegraph_dsldatabaseconnectorconvexconnector import runtime; from typing_extensions import Self; import pprint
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

