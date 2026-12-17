---
name: knowledge-every-event-of-the-supabase-edge-functio-1de22916
description: "Reference text the PrimeGraph agents load at their start; it is never invoked by hand."
user-invocable: false
---

## Every event of the supabase-edge-functions transport

### transportEvent supabase-edge-functions/httpsOnRequest
HTTP handler reached by any client or by supabase.functions.invoke.

#### Facts
Family: https; built by the agent sridhara.
The handler input may read the event scope fields: request.method, request.path, request.headers, request.query, request.body, request.auth.userId, request.auth.email, request.auth.role, request.auth.claims.
Languages: TypeScript.

#### Fields
- spec.type: "httpsOnRequest", required
- spec.type: required
- spec.method: required
- spec.name: required
- spec.handler: required
- spec.responses: required
- spec.auth: optional
- spec.parameters: optional
- spec.requestBody: optional
- spec.options: optional
- spec.options.verifyJwt: optional

#### What it compiles into
##### transportEvent.supabase-edge-functions.httpsOnRequest (GetItem)
DSL:
```
name: GetItem
transport: supabase-edge-functions
spec:
  type: httpsOnRequest
  method: POST
  auth:
    - user
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": default(request.auth, { "userId": "", "role": "" }).userId, "items": [],
      "payload": default(request.query["id"], ""), "secret": "", "threshold": 0 }}
  responses:
    '200':
      description: Item found
      content:
        application/json:
          schema:
            kind: internal
            schema:
              type: object
              additionalProperties: true
              properties:
                recaptchaActionOverride:
                  type: string
    '400':
      description: Invalid request
      content:
        application/json:
          schema:
            kind: internal
            schema:
              type: object
              required:
                - error
              properties:
                error:
                  type: object
                  required:
                    - code
                    - message
                  properties:
                    code:
                      type: string
                    message:
                      type: string
```
TypeScript / deno:
```
--- src/backend/DslTransportSupabaseEdgeFunctionsBackend/SupabaseEdgeFunctions.ts
    GetItem: EdgeFunction;
...
  const GetItem: EdgeFunction = withSupabase(
    {
      auth: 'user',
      env: {
        url: "https://showcase.supabase.co",
        publishableKeys: { default: "sb_publishable_showcase" },
        secretKeys: { default: "sb_secret_showcase" },
      },
    },
    async (req: Request, ctx) => {
      if (req.method !== 'POST') {
        return runtime.jsonResponse(405, runtime.errorResponse('METHOD_NOT_ALLOWED', 'Method not allowed'));
      }
      let captured: ReturnType<typeof runtime.errorCapture> | undefined;
      function capture(r: ReturnType<typeof runtime.errorCapture>): void {
        if (captured !== undefined) {
          return;
        }
        captured = r;
      }
      try {
        const url = new URL(req.url);
        const auth =
          ctx.userClaims === null
            ? null
            : {
                userId: ctx.userClaims.id,
                email: ctx.userClaims.email,
                role: ctx.userClaims.role ?? '',
                claims: (ctx.jwtClaims ?? {}) as Record<string, unknown>,
              };
        const x1 = await DslTransportSupabaseEdgeFunctionsBackend.DslSyntaxShowcase({
          "userId": (auth ?? { "userId": "", "role": "" }).userId,
          "items": [],
          "payload": (url.searchParams.get("id") ?? ""),
          "secret": "",
          "threshold": 0,
        } as Parameters<typeof DslTransportSupabaseEdgeFunctionsBackend.DslSyntaxShowcase>[0]);
        capture({ status: 200, body: ((v: any) => (v == null ? v : {
          ...v,
          ...(v['recaptchaActionOverride'] == null
            ? {}
            : { 'recaptchaActionOverride': v['recaptchaActionOverride'] })
        }))(x1) });
      } catch (e) {
        console.error('get-item-v1x0x0-xm9rnwka failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        if (captured === undefined) {
          capture(runtime.errorCapture(e, 500));
        }
      }
      if (captured === undefined) {
        capture({
          status: 500,
          body: runtime.errorResponse('NO_RESPONSE', 'Block did not produce a response'),
        });
      }
      const x2 = captured as ReturnType<typeof runtime.errorCapture>;
      return runtime.jsonResponse(x2.status, x2.body, x2.headers);
    },
  );
...
      GetItem,
--- src/backend/DslTransportSupabaseEdgeFunctionsBackend/supabase/functions/get-item-v1x0x0-xm9rnwka/deno.json
{
  "imports": {
    "@primegraph/core": "npm:@primegraph/core@<version>",
    "@supabase/server": "npm:@supabase/server@<version>",
    "@supabase/supabase-js": "npm:@supabase/supabase-js@<version>",
    "zod": "npm:zod@<version>"
  }
}
--- src/backend/DslTransportSupabaseEdgeFunctionsBackend/supabase/functions/get-item-v1x0x0-xm9rnwka/index.ts
import * as DslTransportSupabaseEdgeFunctionsBackend from '../../../index.ts';

export default {
  fetch: DslTransportSupabaseEdgeFunctionsBackend.SupabaseEdgeFunctions(undefined, {}).functions.GetItem,
};
```
Imports: import { withSupabase } from '@supabase/server';; import * as DslTransportSupabaseEdgeFunctionsBackend from './index.ts';; import { runtime } from '../../runtime/index.ts';; import * as DslTransportSupabaseEdgeFunctionsBackend from '../../../index.ts';
Runtime helpers: errorCapture, errorResponse, jsonResponse

#### Rules the validators hold it to
- Refused with "Path transport "http" does not match parent transport kind "firebase-functions"": Every event envelope `{ name, transport, spec }` repeats the transport kind in `transport`, and it must equal the `kind` of the transport that holds it.
- Refused with "Event spec is required": The event carries no `spec`. Every event names its trigger and its handler there.
- Refused with "Invalid event type "onRequest". Valid types: httpsOnRequest, httpsOnCall": `spec.type` picks the trigger, and only the types the message lists exist. Write the spec the event type declares.
- Refused with "Event type "messagingOnBackgroundMessage" is not supported for Swift frontends": The event type exists only on some platforms. Pick a type available on this platform, or move the listener to a frontend of a platform that has it.
- Refused with "Handler call is required": Every event routes to a block: `handler.call` names it, `#/BlockName` in this graph or `<versionId>.yaml#/BlockName` in a declared dependency.
- Refused with "Event "GetUser" references non-existent block "LoadUser"": `handler.call` names a block that does not exist. Take the ref from the blocks the transport read lists, or have the block built first.
- Refused with "Handler input is required": `handler.input` builds the input of the handler block from the event scope. A block whose input is `void` takes `"${void}"`.
- Refused with "Handler input must be a valid expression or JSON literal": The handler `input` is neither `${…}` nor a JSON literal. Write the expression that builds the block input from the event scope (`request.*` for HTTP).
- Refused with "Handler input type "{ id: string }" does not match block input type "{ name: string }": missing required property "name"": What the handler builds out of the event scope does not fit the handler block's declared input. Build the object field by field from the scope (`request.body`, `request.params`, `request.query`, `request.headers` for HTTP), with the names and types the block declares.
- Refused with "Handler block expects callbacks: onProgress": The handler block declares callbacks the event does not wire. Wire every declared callback in `handler.callbacks`: the block's callback name to `request.send` (HTTP streaming) or to a callback the transport declares.
- Refused with "handler wires 'ok: request.send' but block does not declare callback 'ok'": The event wires a streaming callback the block never declares. Wire only the callbacks the handler block declares.
- Refused with "request.send callbacks are not supported on httpsOnCall — callable functions return a single value": A callable answers once. Return the value from the block instead of streaming it.
- Refused with "Option "region" must not be empty": A blank option or config value. Remove the key or give it a value.
- Refused with "Option "cpu" of event "TestEvent" of transport "T" must be a number or "gcf_gen1", but is "gcf_gen2". Write a number such as 1, or "gcf_gen1".": An option is written into the deployment as a literal, so it is a value of the shape the message names, never a variable or a call: one of the listed members for `memory`, `ingressSettings` and `vpcConnectorEgressSettings`, a number or `"gcf_gen1"` for `cpu`. The last sentence of the message shows how to write it.
- Refused with "timeoutSeconds must be between 0 and 540 for background functions: got 900": The SDK caps `timeoutSeconds` per family: 7 for the blocking `identityBefore*` events, 3600 for HTTPS and callable, 1800 for scheduler and tasks, 540 for every other trigger. Lower the event's own option.
- Refused with "Document parameter {orderId} must be defined in parameters": A Firestore `document` or Realtime Database `ref` template and its `parameters` agree exactly, like an HTTP path: every `{param}` has an entry and every entry its placeholder.
- Refused with "Topic is required": The trigger needs the field that names what it listens to: the Pub/Sub `topic`, the `schedule` (a cron expression or an `every …` interval), the CloudEvent type, the collection or the ref, as the event type declares it.
- Refused with "documentType must be an object with a "content" media-type map": A trigger's payload type is declared through the media-type envelope, not as a bare ref: `{ "content": { "application/json": { "schema": { "$ref": "<modelsVersionId>.yaml#/Name" } } } }`.
- Refused with "An HTTP request handler must declare its method. Valid methods: GET, POST, PUT, PATCH, DELETE, OPTIONS": An `httpsOnRequest` answers exactly one method, named in `spec.method`: `GET`, `POST`, `PUT`, `PATCH`, `DELETE` or `OPTIONS`.
- Refused with ""bucket" must not be blank; omit it to match every bucket": Name the value the trigger listens to, or leave the field out to listen to every one.
- Refused with "messageType references type "#/Missing" which cannot be resolved": A type field names a model the graph holds (`#/Name`) or one of a dependency (`<versionId>.yaml#/Name`). Declare the model first, or name one that exists.

##### HTTPS response contract — httpsOnRequest and httpsOnCall

`responses` is optional in the schema but NOT optional in practice: publishing checks the
handler block's output against the declared 2xx responses, exactly as it does for HTTP
transports.

- The handler block returns a value → declare a 2xx whose `content.application/json.schema`
  IS that output type — the same internal schema, or the same external `$ref`. A `200`
  carrying only a `description` declares NO schema and fails with `block output 'T' does not
  match any declared 2xx response schema`.
- The handler block output is `void` → declare a body-less 2xx: a `204`, or a `200` with a
  void schema (bare `type: object`, or `kind: void`).
- The spec declares `parameters` or a `requestBody` → also declare a `400` response with the
  internal ErrorResponse envelope; anything the transport validates can fail validation, so
  the failure channel must be declared.

The httpsOnRequest and httpsOnCall entries of the showcase carry the exact shape to copy.

##### 3.1 httpsOnRequest

Express-compatible HTTP handler. Scope variable: `request`.

Required spec fields: `type`, `method`, `handler`.
Optional: `options` (cors, invoker, region, memory, …), `requestBody`, `responses`.

- **`method`**: the one HTTP method the function answers — `GET`, `POST`, `PUT`, `PATCH`,
  `DELETE` or `OPTIONS`. A request with any other method is answered `405` with the
  `METHOD_NOT_ALLOWED` error envelope before the handler runs. A browser preflight is answered
  by the platform only when `options.cors` is set; without it the preflight reaches the
  function and meets the same check. An `http` step targeting the event must use this method.

Available scope in `handler.input`:

| Variable | Type | Description |
|----------|------|-------------|
| `request.method` | string | HTTP method (GET, POST, …) |
| `request.path` | string | URL path |
| `request.originalUrl` | string | Original URL including query |
| `request.baseUrl` | string | Base URL |
| `request.protocol` | string | http or https |
| `request.hostname` | string | Host header value |
| `request.ip` | string | Client IP address |
| `request.ips` | string[] | Upstream IPs (X-Forwarded-For) |
| `request.headers` | object | All request headers |
| `request.query` | object | Query string parameters |
| `request.params` | object | Route parameters |
| `request.body` | schema | Parsed request body |
| `request.secure` | boolean | True if HTTPS |
| `request.xhr` | boolean | True if XMLHttpRequest |
| `request.fresh` | boolean | Content not modified |
| `request.stale` | boolean | Content modified |
| `request.subdomains` | string[] | Subdomains |

##### HTTP response contract — httpsOnRequest and the three decision hooks
The same, word for word, as under "The supabase-edge-functions transport" above.

##### 3.1 httpsOnRequest
The same, word for word, as under "The supabase-edge-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/firebase-functions/Jt75skfr-XRIxumRbrMsJ.yaml at AppleFunctions.paths.0.spec:
```yaml
type: httpsOnRequest
method: POST
handler:
  call: 6nY9PXm9gFKGsuAjoZ_mw.yaml#/TriggerParseAppleSitemaps
  input: ${void}
responses:
  '200':
    description: Parse enqueued
    content:
      application/json:
        schema:
          kind: external
          $ref: 120N7AdVFj-rE9J8QYV1g.yaml#/Success
```

### transportEvent supabase-edge-functions/databaseWebhook
Invoked by a Postgres trigger after a row of the watched table is committed.

#### Facts
Family: database; built by the agent samawal.
The handler input may read the event scope fields: event.type, event.schema, event.table, event.record, event.old_record.
Languages: TypeScript.

#### Fields
- spec.type: "databaseWebhook", required
- spec.type: required
- spec.name: required
- spec.schema: required
- spec.table: required
- spec.events: required
- spec.handler: required
- spec.recordType: optional
- spec.options: optional
- spec.options.verifyJwt: optional

#### What it compiles into
##### transportEvent.supabase-edge-functions.databaseWebhook (OnOrderChanged)
DSL:
```
name: OnOrderChanged
transport: supabase-edge-functions
spec:
  type: databaseWebhook
  schema: public
  table: orders
  events:
    - INSERT
    - UPDATE
    - DELETE
  handler:
    call: '#/DslSyntaxShowcase'
    input: '${{ "userId": "", "items": [], "payload": event.table, "secret": event.type, "threshold": 0 }}'
```
TypeScript / deno:
```
--- src/backend/DslTransportSupabaseEdgeFunctionsBackend/SupabaseEdgeFunctions.ts
    OnOrderChanged: EdgeFunction;
...
  const OnOrderChanged: EdgeFunction = withSupabase(
    {
      auth: 'none',
      env: {
        url: "https://showcase.supabase.co",
        publishableKeys: { default: "sb_publishable_showcase" },
        secretKeys: { default: "sb_secret_showcase" },
      },
    },
    async (req: Request) => {
      try {
        const x1 = await req.text();
        const event = JSON.parse(x1);
        await DslTransportSupabaseEdgeFunctionsBackend.DslSyntaxShowcase({
          "userId": "",
          "items": [],
          "payload": event.table,
          "secret": event.type,
          "threshold": 0,
        } as Parameters<typeof DslTransportSupabaseEdgeFunctionsBackend.DslSyntaxShowcase>[0]);
      } catch (e) {
        console.error('on-order-changed-v1x0x0-xm9rnwka failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        return runtime.jsonResponse(500, runtime.errorResponse('INTERNAL_ERROR', 'Internal server error'));
      }
      return new Response(null, { status: 200 });
    },
  );
...
      OnOrderChanged,
--- src/backend/DslTransportSupabaseEdgeFunctionsBackend/supabase/functions/on-order-changed-v1x0x0-xm9rnwka/deno.json
{
  "imports": {
    "@primegraph/core": "npm:@primegraph/core@<version>",
    "@supabase/server": "npm:@supabase/server@<version>",
    "@supabase/supabase-js": "npm:@supabase/supabase-js@<version>",
    "zod": "npm:zod@<version>"
  }
}
--- src/backend/DslTransportSupabaseEdgeFunctionsBackend/supabase/functions/on-order-changed-v1x0x0-xm9rnwka/index.ts
import * as DslTransportSupabaseEdgeFunctionsBackend from '../../../index.ts';

export default {
  fetch: DslTransportSupabaseEdgeFunctionsBackend.SupabaseEdgeFunctions(undefined, {}).functions.OnOrderChanged,
};
```
Imports: import { withSupabase } from '@supabase/server';; import * as DslTransportSupabaseEdgeFunctionsBackend from './index.ts';; import { runtime } from '../../runtime/index.ts';; import * as DslTransportSupabaseEdgeFunctionsBackend from '../../../index.ts';
Runtime helpers: errorResponse, jsonResponse

#### Rules the validators hold it to
The same, word for word, as under "transportEvent supabase-edge-functions/httpsOnRequest" above.

##### 3.2 databaseWebhook
The same, word for word, as under "The supabase-edge-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-supabase-edge-functions.yaml at paths.1.spec:
```yaml
type: databaseWebhook
schema: public
table: orders
events:
  - INSERT
  - UPDATE
  - DELETE
handler:
  call: '#/DslSyntaxShowcase'
  input: '${{ "userId": "", "items": [], "payload": event.table, "secret": event.type, "threshold": 0 }}'
```

### transportEvent supabase-edge-functions/storageObjectsWebhook
Database Webhook on storage.objects with the platform's fixed object row shape.

#### Facts
Family: storage; built by the agent samawal.
The handler input may read the event scope fields: event.type, event.schema, event.table, event.record.id, event.record.bucket_id, event.record.name, event.record.owner, event.record.metadata, event.record.path_tokens, event.record.version, event.record.created_at, event.record.updated_at, event.record.last_accessed_at, event.old_record.
Languages: TypeScript.

#### Fields
- spec.type: "storageObjectsWebhook", required
- spec.type: required
- spec.name: required
- spec.events: required
- spec.handler: required
- spec.options: optional
- spec.options.verifyJwt: optional

#### What it compiles into
##### transportEvent.supabase-edge-functions.storageObjectsWebhook (OnObjectChanged)
DSL:
```
name: OnObjectChanged
transport: supabase-edge-functions
spec:
  type: storageObjectsWebhook
  events:
    - INSERT
    - DELETE
  handler:
    call: '#/DslSyntaxShowcase'
    input: '${{ "userId": "", "items": [], "payload": event.table, "secret": event.type, "threshold": 0 }}'
```
TypeScript / deno:
```
--- src/backend/DslTransportSupabaseEdgeFunctionsBackend/SupabaseEdgeFunctions.ts
    OnObjectChanged: EdgeFunction;
...
  const OnObjectChanged: EdgeFunction = withSupabase(
    {
      auth: 'none',
      env: {
        url: "https://showcase.supabase.co",
        publishableKeys: { default: "sb_publishable_showcase" },
        secretKeys: { default: "sb_secret_showcase" },
      },
    },
    async (req: Request) => {
      try {
        const x1 = await req.text();
        const event = JSON.parse(x1);
        await DslTransportSupabaseEdgeFunctionsBackend.DslSyntaxShowcase({
          "userId": "",
          "items": [],
          "payload": event.table,
          "secret": event.type,
          "threshold": 0,
        } as Parameters<typeof DslTransportSupabaseEdgeFunctionsBackend.DslSyntaxShowcase>[0]);
      } catch (e) {
        console.error('on-object-changed-v1x0x0-xm9rnwka failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        return runtime.jsonResponse(500, runtime.errorResponse('INTERNAL_ERROR', 'Internal server error'));
      }
      return new Response(null, { status: 200 });
    },
  );
...
      OnObjectChanged,
--- src/backend/DslTransportSupabaseEdgeFunctionsBackend/supabase/functions/on-object-changed-v1x0x0-xm9rnwka/deno.json
{
  "imports": {
    "@primegraph/core": "npm:@primegraph/core@<version>",
    "@supabase/server": "npm:@supabase/server@<version>",
    "@supabase/supabase-js": "npm:@supabase/supabase-js@<version>",
    "zod": "npm:zod@<version>"
  }
}
--- src/backend/DslTransportSupabaseEdgeFunctionsBackend/supabase/functions/on-object-changed-v1x0x0-xm9rnwka/index.ts
import * as DslTransportSupabaseEdgeFunctionsBackend from '../../../index.ts';

export default {
  fetch: DslTransportSupabaseEdgeFunctionsBackend.SupabaseEdgeFunctions(undefined, {}).functions.OnObjectChanged,
};
```
Imports: import { withSupabase } from '@supabase/server';; import * as DslTransportSupabaseEdgeFunctionsBackend from './index.ts';; import { runtime } from '../../runtime/index.ts';; import * as DslTransportSupabaseEdgeFunctionsBackend from '../../../index.ts';
Runtime helpers: errorResponse, jsonResponse

#### Rules the validators hold it to
The same, word for word, as under "transportEvent supabase-edge-functions/httpsOnRequest" above.

##### 3.3 storageObjectsWebhook
The same, word for word, as under "The supabase-edge-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-supabase-edge-functions.yaml at paths.2.spec:
```yaml
type: storageObjectsWebhook
events:
  - INSERT
  - DELETE
handler:
  call: '#/DslSyntaxShowcase'
  input: '${{ "userId": "", "items": [], "payload": event.table, "secret": event.type, "threshold": 0 }}'
```

### transportEvent supabase-edge-functions/authHookBeforeUserCreated
Auth Hook that runs before GoTrue creates a user; the handler may reject the signup.

#### Facts
Family: auth; built by the agent berlekamp.
The handler input may read the event scope fields: event.metadata.uuid, event.metadata.time, event.metadata.ip_address, event.metadata.name, event.user.id, event.user.aud, event.user.role, event.user.email, event.user.phone, event.user.email_confirmed_at, event.user.phone_confirmed_at, event.user.confirmed_at, event.user.confirmation_sent_at, event.user.recovery_sent_at, event.user.email_change_sent_at, event.user.last_sign_in_at, event.user.created_at, event.user.updated_at, event.user.app_metadata, event.user.user_metadata, event.user.identities, event.user.factors, event.user.is_anonymous, event.user.is_sso_user, event.user.new_email, event.user.new_phone, event.user.invited_at, event.user.action_link, event.user.banned_until, event.user.deleted_at.
Languages: TypeScript.

#### Fields
- spec.type: "authHookBeforeUserCreated", required
- spec.type: required
- spec.name: required
- spec.handler: required
- spec.options: optional
- spec.options.verifyJwt: optional

#### What it compiles into
##### transportEvent.supabase-edge-functions.authHookBeforeUserCreated (BeforeUserCreated)
DSL:
```
name: BeforeUserCreated
transport: supabase-edge-functions
spec:
  type: authHookBeforeUserCreated
  handler:
    call: '#/DslSyntaxShowcase'
    input: '${{ "userId": event.user.id, "items": [], "payload": "", "secret": "", "threshold": 0 }}'
```
TypeScript / deno:
```
--- src/backend/DslTransportSupabaseEdgeFunctionsBackend/SupabaseEdgeFunctions.ts
    BeforeUserCreated: EdgeFunction;
...
  const BeforeUserCreated: EdgeFunction = withSupabase(
    {
      auth: 'none',
      env: {
        url: "https://showcase.supabase.co",
        publishableKeys: { default: "sb_publishable_showcase" },
        secretKeys: { default: "sb_secret_showcase" },
      },
    },
    async (req: Request) => {
      try {
        const x1 = await req.text();
        if (!(await runtime.verifyWebhookSignature(req.headers, "whsec_c2hvd2Nhc2U=", x1))) {
          return runtime.jsonResponse(401, runtime.errorResponse('AUTH_REQUIRED', 'Authorization required'));
        }
        const event = JSON.parse(x1);
        await DslTransportSupabaseEdgeFunctionsBackend.DslSyntaxShowcase({
          "userId": event.user.id,
          "items": [],
          "payload": "",
          "secret": "",
          "threshold": 0,
        } as Parameters<typeof DslTransportSupabaseEdgeFunctionsBackend.DslSyntaxShowcase>[0]);
      } catch (e) {
        console.error('before-user-created-v1x0x0-xm9rnwka failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        return runtime.jsonResponse(500, runtime.errorResponse('INTERNAL_ERROR', 'Internal server error'));
      }
      return new Response(null, { status: 200 });
    },
  );
...
      BeforeUserCreated,
--- src/backend/DslTransportSupabaseEdgeFunctionsBackend/supabase/functions/before-user-created-v1x0x0-xm9rnwka/deno.json
{
  "imports": {
    "@primegraph/core": "npm:@primegraph/core@<version>",
    "@supabase/server": "npm:@supabase/server@<version>",
    "@supabase/supabase-js": "npm:@supabase/supabase-js@<version>",
    "zod": "npm:zod@<version>"
  }
}
--- src/backend/DslTransportSupabaseEdgeFunctionsBackend/supabase/functions/before-user-created-v1x0x0-xm9rnwka/index.ts
import * as DslTransportSupabaseEdgeFunctionsBackend from '../../../index.ts';

export default {
  fetch: DslTransportSupabaseEdgeFunctionsBackend.SupabaseEdgeFunctions(undefined, {}).functions.BeforeUserCreated,
};
```
Imports: import { withSupabase } from '@supabase/server';; import * as DslTransportSupabaseEdgeFunctionsBackend from './index.ts';; import { runtime } from '../../runtime/index.ts';; import * as DslTransportSupabaseEdgeFunctionsBackend from '../../../index.ts';
Runtime helpers: errorResponse, jsonResponse, verifyWebhookSignature

#### Rules the validators hold it to
The same, word for word, as under "transportEvent supabase-edge-functions/httpsOnRequest" above.

###### 3.4.1 authHookBeforeUserCreated
The same, word for word, as under "The supabase-edge-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-supabase-edge-functions.yaml at paths.3.spec:
```yaml
type: authHookBeforeUserCreated
handler:
  call: '#/DslSyntaxShowcase'
  input: '${{ "userId": event.user.id, "items": [], "payload": "", "secret": "", "threshold": 0 }}'
```

### transportEvent supabase-edge-functions/authHookCustomAccessToken
Auth Hook that customises the JWT claims GoTrue is about to sign.

#### Facts
Family: auth; built by the agent berlekamp.
The handler input may read the event scope fields: event.user_id, event.authentication_method, event.claims.aud, event.claims.exp, event.claims.iat, event.claims.sub, event.claims.email, event.claims.phone, event.claims.app_metadata, event.claims.user_metadata, event.claims.role, event.claims.aal, event.claims.amr, event.claims.session_id, event.claims.is_anonymous, event.claims.client_id.
Languages: TypeScript.

#### Fields
- spec.type: "authHookCustomAccessToken", required
- spec.type: required
- spec.name: required
- spec.handler: required
- spec.responses: required
- spec.options: optional
- spec.options.verifyJwt: optional

#### What it compiles into
##### transportEvent.supabase-edge-functions.authHookCustomAccessToken (CustomAccessToken)
DSL:
```
name: CustomAccessToken
transport: supabase-edge-functions
spec:
  type: authHookCustomAccessToken
  handler:
    call: '#/DslSyntaxShowcase'
    input: '${{ "userId": event.user_id, "items": [], "payload": "", "secret": "", "threshold": 0 }}'
  responses:
    '200':
      description: Claims to sign
      content:
        application/json:
          schema:
            kind: internal
            schema:
              type: object
              additionalProperties: true
              properties:
                recaptchaActionOverride:
                  type: string
                claims:
                  type: object
                  additionalProperties: {}
```
TypeScript / deno:
```
--- src/backend/DslTransportSupabaseEdgeFunctionsBackend/SupabaseEdgeFunctions.ts
    CustomAccessToken: EdgeFunction;
...
  const CustomAccessToken: EdgeFunction = withSupabase(
    {
      auth: 'none',
      env: {
        url: "https://showcase.supabase.co",
        publishableKeys: { default: "sb_publishable_showcase" },
        secretKeys: { default: "sb_secret_showcase" },
      },
    },
    async (req: Request) => {
      let captured: ReturnType<typeof runtime.errorCapture> | undefined;
      function capture(r: ReturnType<typeof runtime.errorCapture>): void {
        if (captured !== undefined) {
          return;
        }
        captured = r;
      }
      try {
        const x1 = await req.text();
        if (!(await runtime.verifyWebhookSignature(req.headers, "whsec_c2hvd2Nhc2U=", x1))) {
          return runtime.jsonResponse(401, runtime.errorResponse('AUTH_REQUIRED', 'Authorization required'));
        }
        const event = JSON.parse(x1);
        const x2 = await DslTransportSupabaseEdgeFunctionsBackend.DslSyntaxShowcase({
          "userId": event.user_id,
          "items": [],
          "payload": "",
          "secret": "",
          "threshold": 0,
        } as Parameters<typeof DslTransportSupabaseEdgeFunctionsBackend.DslSyntaxShowcase>[0]);
        capture({ status: 200, body: ((v: any) => (v == null ? v : {
          ...v,
          ...(v['recaptchaActionOverride'] == null
            ? {}
            : { 'recaptchaActionOverride': v['recaptchaActionOverride'] }),
          ...(v['claims'] == null ? {} : { 'claims': v['claims'] })
        }))(x2) });
      } catch (e) {
        console.error('custom-access-token-v1x0x0-xm9rnwka failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        if (captured === undefined) {
          capture(runtime.errorCapture(e, 500));
        }
      }
      if (captured === undefined) {
        capture({
          status: 500,
          body: runtime.errorResponse('NO_RESPONSE', 'Block did not produce a response'),
        });
      }
      const x3 = captured as ReturnType<typeof runtime.errorCapture>;
      return runtime.jsonResponse(x3.status, x3.body, x3.headers);
    },
  );
...
      CustomAccessToken,
--- src/backend/DslTransportSupabaseEdgeFunctionsBackend/supabase/functions/custom-access-token-v1x0x0-xm9rnwka/deno.json
{
  "imports": {
    "@primegraph/core": "npm:@primegraph/core@<version>",
    "@supabase/server": "npm:@supabase/server@<version>",
    "@supabase/supabase-js": "npm:@supabase/supabase-js@<version>",
    "zod": "npm:zod@<version>"
  }
}
--- src/backend/DslTransportSupabaseEdgeFunctionsBackend/supabase/functions/custom-access-token-v1x0x0-xm9rnwka/index.ts
import * as DslTransportSupabaseEdgeFunctionsBackend from '../../../index.ts';

export default {
  fetch: DslTransportSupabaseEdgeFunctionsBackend.SupabaseEdgeFunctions(undefined, {}).functions.CustomAccessToken,
};
```
Imports: import { withSupabase } from '@supabase/server';; import * as DslTransportSupabaseEdgeFunctionsBackend from './index.ts';; import { runtime } from '../../runtime/index.ts';; import * as DslTransportSupabaseEdgeFunctionsBackend from '../../../index.ts';
Runtime helpers: errorCapture, errorResponse, jsonResponse, verifyWebhookSignature

#### Rules the validators hold it to
The same, word for word, as under "transportEvent supabase-edge-functions/httpsOnRequest" above.

###### 3.4.2 authHookCustomAccessToken
The same, word for word, as under "The supabase-edge-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-supabase-edge-functions.yaml at paths.4.spec:
```yaml
type: authHookCustomAccessToken
handler:
  call: '#/DslSyntaxShowcase'
  input: '${{ "userId": event.user_id, "items": [], "payload": "", "secret": "", "threshold": 0 }}'
responses:
  '200':
    description: Claims to sign
    content:
      application/json:
        schema:
          kind: internal
          schema:
            type: object
            additionalProperties: true
            properties:
              recaptchaActionOverride:
                type: string
              claims:
                type: object
                additionalProperties: {}
```

### transportEvent supabase-edge-functions/authHookSendEmail
Auth Hook that replaces the built-in email sender for one auth action.

#### Facts
Family: auth; built by the agent berlekamp.
The handler input may read the event scope fields: event.user.id, event.user.aud, event.user.role, event.user.email, event.user.phone, event.user.email_confirmed_at, event.user.phone_confirmed_at, event.user.confirmed_at, event.user.confirmation_sent_at, event.user.recovery_sent_at, event.user.email_change_sent_at, event.user.last_sign_in_at, event.user.created_at, event.user.updated_at, event.user.app_metadata, event.user.user_metadata, event.user.identities, event.user.factors, event.user.is_anonymous, event.user.is_sso_user, event.user.new_email, event.user.new_phone, event.user.invited_at, event.user.action_link, event.user.banned_until, event.user.deleted_at, event.email_data.token, event.email_data.token_hash, event.email_data.redirect_to, event.email_data.email_action_type, event.email_data.site_url, event.email_data.token_new, event.email_data.token_hash_new, event.email_data.old_email, event.email_data.old_phone, event.email_data.provider, event.email_data.factor_type.
Languages: TypeScript.

#### Fields
- spec.type: "authHookSendEmail", required
- spec.type: required
- spec.name: required
- spec.handler: required
- spec.options: optional
- spec.options.verifyJwt: optional

#### What it compiles into
##### transportEvent.supabase-edge-functions.authHookSendEmail (SendEmail)
DSL:
```
name: SendEmail
transport: supabase-edge-functions
spec:
  type: authHookSendEmail
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.user.id, "items": [], "payload": event.email_data.email_action_type,
      "secret": event.email_data.token, "threshold": 0 }}
```
TypeScript / deno:
```
--- src/backend/DslTransportSupabaseEdgeFunctionsBackend/SupabaseEdgeFunctions.ts
    SendEmail: EdgeFunction;
...
  const SendEmail: EdgeFunction = withSupabase(
    {
      auth: 'none',
      env: {
        url: "https://showcase.supabase.co",
        publishableKeys: { default: "sb_publishable_showcase" },
        secretKeys: { default: "sb_secret_showcase" },
      },
    },
    async (req: Request) => {
      try {
        const x1 = await req.text();
        if (!(await runtime.verifyWebhookSignature(req.headers, "whsec_c2hvd2Nhc2U=", x1))) {
          return runtime.jsonResponse(401, runtime.errorResponse('AUTH_REQUIRED', 'Authorization required'));
        }
        const event = JSON.parse(x1);
        await DslTransportSupabaseEdgeFunctionsBackend.DslSyntaxShowcase({
          "userId": event.user.id,
          "items": [],
          "payload": event.email_data.email_action_type,
          "secret": event.email_data.token,
          "threshold": 0,
        } as Parameters<typeof DslTransportSupabaseEdgeFunctionsBackend.DslSyntaxShowcase>[0]);
      } catch (e) {
        console.error('send-email-v1x0x0-xm9rnwka failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        return runtime.jsonResponse(500, runtime.errorResponse('INTERNAL_ERROR', 'Internal server error'));
      }
      return new Response(null, { status: 200 });
    },
  );
...
      SendEmail,
--- src/backend/DslTransportSupabaseEdgeFunctionsBackend/supabase/functions/send-email-v1x0x0-xm9rnwka/deno.json
{
  "imports": {
    "@primegraph/core": "npm:@primegraph/core@<version>",
    "@supabase/server": "npm:@supabase/server@<version>",
    "@supabase/supabase-js": "npm:@supabase/supabase-js@<version>",
    "zod": "npm:zod@<version>"
  }
}
--- src/backend/DslTransportSupabaseEdgeFunctionsBackend/supabase/functions/send-email-v1x0x0-xm9rnwka/index.ts
import * as DslTransportSupabaseEdgeFunctionsBackend from '../../../index.ts';

export default {
  fetch: DslTransportSupabaseEdgeFunctionsBackend.SupabaseEdgeFunctions(undefined, {}).functions.SendEmail,
};
```
Imports: import { withSupabase } from '@supabase/server';; import * as DslTransportSupabaseEdgeFunctionsBackend from './index.ts';; import { runtime } from '../../runtime/index.ts';; import * as DslTransportSupabaseEdgeFunctionsBackend from '../../../index.ts';
Runtime helpers: errorResponse, jsonResponse, verifyWebhookSignature

#### Rules the validators hold it to
The same, word for word, as under "transportEvent supabase-edge-functions/httpsOnRequest" above.

###### 3.4.3 authHookSendEmail
The same, word for word, as under "The supabase-edge-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-supabase-edge-functions.yaml at paths.5.spec:
```yaml
type: authHookSendEmail
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.user.id, "items": [], "payload": event.email_data.email_action_type,
    "secret": event.email_data.token, "threshold": 0 }}
```

### transportEvent supabase-edge-functions/authHookSendSms
Auth Hook that replaces the built-in SMS sender for one auth action.

#### Facts
Family: auth; built by the agent berlekamp.
The handler input may read the event scope fields: event.user.id, event.user.aud, event.user.role, event.user.email, event.user.phone, event.user.email_confirmed_at, event.user.phone_confirmed_at, event.user.confirmed_at, event.user.confirmation_sent_at, event.user.recovery_sent_at, event.user.email_change_sent_at, event.user.last_sign_in_at, event.user.created_at, event.user.updated_at, event.user.app_metadata, event.user.user_metadata, event.user.identities, event.user.factors, event.user.is_anonymous, event.user.is_sso_user, event.user.new_email, event.user.new_phone, event.user.invited_at, event.user.action_link, event.user.banned_until, event.user.deleted_at, event.user.phone_change_sent_at, event.sms.otp.
Languages: TypeScript.

#### Fields
- spec.type: "authHookSendSms", required
- spec.type: required
- spec.name: required
- spec.handler: required
- spec.options: optional
- spec.options.verifyJwt: optional

#### What it compiles into
##### transportEvent.supabase-edge-functions.authHookSendSms (SendSms)
DSL:
```
name: SendSms
transport: supabase-edge-functions
spec:
  type: authHookSendSms
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.user.id, "items": [], "payload": "", "secret": event.sms.otp, "threshold":
      0 }}
```
TypeScript / deno:
```
--- src/backend/DslTransportSupabaseEdgeFunctionsBackend/SupabaseEdgeFunctions.ts
    SendSms: EdgeFunction;
...
  const SendSms: EdgeFunction = withSupabase(
    {
      auth: 'none',
      env: {
        url: "https://showcase.supabase.co",
        publishableKeys: { default: "sb_publishable_showcase" },
        secretKeys: { default: "sb_secret_showcase" },
      },
    },
    async (req: Request) => {
      try {
        const x1 = await req.text();
        if (!(await runtime.verifyWebhookSignature(req.headers, "whsec_c2hvd2Nhc2U=", x1))) {
          return runtime.jsonResponse(401, runtime.errorResponse('AUTH_REQUIRED', 'Authorization required'));
        }
        const event = JSON.parse(x1);
        await DslTransportSupabaseEdgeFunctionsBackend.DslSyntaxShowcase({
          "userId": event.user.id,
          "items": [],
          "payload": "",
          "secret": event.sms.otp,
          "threshold": 0,
        } as Parameters<typeof DslTransportSupabaseEdgeFunctionsBackend.DslSyntaxShowcase>[0]);
      } catch (e) {
        console.error('send-sms-v1x0x0-xm9rnwka failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        return runtime.jsonResponse(500, runtime.errorResponse('INTERNAL_ERROR', 'Internal server error'));
      }
      return new Response(null, { status: 200 });
    },
  );
...
      SendSms,
--- src/backend/DslTransportSupabaseEdgeFunctionsBackend/supabase/functions/send-sms-v1x0x0-xm9rnwka/deno.json
{
  "imports": {
    "@primegraph/core": "npm:@primegraph/core@<version>",
    "@supabase/server": "npm:@supabase/server@<version>",
    "@supabase/supabase-js": "npm:@supabase/supabase-js@<version>",
    "zod": "npm:zod@<version>"
  }
}
--- src/backend/DslTransportSupabaseEdgeFunctionsBackend/supabase/functions/send-sms-v1x0x0-xm9rnwka/index.ts
import * as DslTransportSupabaseEdgeFunctionsBackend from '../../../index.ts';

export default {
  fetch: DslTransportSupabaseEdgeFunctionsBackend.SupabaseEdgeFunctions(undefined, {}).functions.SendSms,
};
```
Imports: import { withSupabase } from '@supabase/server';; import * as DslTransportSupabaseEdgeFunctionsBackend from './index.ts';; import { runtime } from '../../runtime/index.ts';; import * as DslTransportSupabaseEdgeFunctionsBackend from '../../../index.ts';
Runtime helpers: errorResponse, jsonResponse, verifyWebhookSignature

#### Rules the validators hold it to
The same, word for word, as under "transportEvent supabase-edge-functions/httpsOnRequest" above.

###### 3.4.4 authHookSendSms
The same, word for word, as under "The supabase-edge-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-supabase-edge-functions.yaml at paths.6.spec:
```yaml
type: authHookSendSms
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.user.id, "items": [], "payload": "", "secret": event.sms.otp, "threshold": 0
    }}
```

### transportEvent supabase-edge-functions/authHookMfaVerificationAttempt
Auth Hook that decides whether an MFA verification attempt may continue.

#### Facts
Family: auth; built by the agent berlekamp.
The handler input may read the event scope fields: event.factor_id, event.factor_type, event.user_id, event.valid.
Languages: TypeScript.

#### Fields
- spec.type: "authHookMfaVerificationAttempt", required
- spec.type: required
- spec.name: required
- spec.handler: required
- spec.responses: required
- spec.options: optional
- spec.options.verifyJwt: optional

#### What it compiles into
##### transportEvent.supabase-edge-functions.authHookMfaVerificationAttempt (MfaVerificationAttempt)
DSL:
```
name: MfaVerificationAttempt
transport: supabase-edge-functions
spec:
  type: authHookMfaVerificationAttempt
  handler:
    call: '#/DslSyntaxShowcase'
    input: '${{ "userId": event.user_id, "items": [], "payload": "", "secret": "", "threshold": 0 }}'
  responses:
    '200':
      description: Decision
      content:
        application/json:
          schema:
            kind: internal
            schema:
              type: object
              additionalProperties: true
              properties:
                recaptchaActionOverride:
                  type: string
                decision:
                  type: string
                message:
                  type: string
```
TypeScript / deno:
```
--- src/backend/DslTransportSupabaseEdgeFunctionsBackend/SupabaseEdgeFunctions.ts
    MfaVerificationAttempt: EdgeFunction;
...
  const MfaVerificationAttempt: EdgeFunction = withSupabase(
    {
      auth: 'none',
      env: {
        url: "https://showcase.supabase.co",
        publishableKeys: { default: "sb_publishable_showcase" },
        secretKeys: { default: "sb_secret_showcase" },
      },
    },
    async (req: Request) => {
      let captured: ReturnType<typeof runtime.errorCapture> | undefined;
      function capture(r: ReturnType<typeof runtime.errorCapture>): void {
        if (captured !== undefined) {
          return;
        }
        captured = r;
      }
      try {
        const x1 = await req.text();
        if (!(await runtime.verifyWebhookSignature(req.headers, "whsec_c2hvd2Nhc2U=", x1))) {
          return runtime.jsonResponse(401, runtime.errorResponse('AUTH_REQUIRED', 'Authorization required'));
        }
        const event = JSON.parse(x1);
        const x2 = await DslTransportSupabaseEdgeFunctionsBackend.DslSyntaxShowcase({
          "userId": event.user_id,
          "items": [],
          "payload": "",
          "secret": "",
          "threshold": 0,
        } as Parameters<typeof DslTransportSupabaseEdgeFunctionsBackend.DslSyntaxShowcase>[0]);
        capture({ status: 200, body: ((v: any) => (v == null ? v : {
          ...v,
          ...(v['recaptchaActionOverride'] == null
            ? {}
            : { 'recaptchaActionOverride': v['recaptchaActionOverride'] }),
          ...(v['decision'] == null ? {} : { 'decision': v['decision'] }),
          ...(v['message'] == null ? {} : { 'message': v['message'] })
        }))(x2) });
      } catch (e) {
        console.error('mfa-verification-attempt-v1x0x0-xm9rnwka failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        if (captured === undefined) {
          capture(runtime.errorCapture(e, 500));
        }
      }
      if (captured === undefined) {
        capture({
          status: 500,
          body: runtime.errorResponse('NO_RESPONSE', 'Block did not produce a response'),
        });
      }
      const x3 = captured as ReturnType<typeof runtime.errorCapture>;
      return runtime.jsonResponse(x3.status, x3.body, x3.headers);
    },
  );
...
      MfaVerificationAttempt,
--- src/backend/DslTransportSupabaseEdgeFunctionsBackend/supabase/functions/mfa-verification-attempt-v1x0x0-xm9rnwka/deno.json
{
  "imports": {
    "@primegraph/core": "npm:@primegraph/core@<version>",
    "@supabase/server": "npm:@supabase/server@<version>",
    "@supabase/supabase-js": "npm:@supabase/supabase-js@<version>",
    "zod": "npm:zod@<version>"
  }
}
--- src/backend/DslTransportSupabaseEdgeFunctionsBackend/supabase/functions/mfa-verification-attempt-v1x0x0-xm9rnwka/index.ts
import * as DslTransportSupabaseEdgeFunctionsBackend from '../../../index.ts';

export default {
  fetch: DslTransportSupabaseEdgeFunctionsBackend.SupabaseEdgeFunctions(undefined, {}).functions.MfaVerificationAttempt,
};
```
Imports: import { withSupabase } from '@supabase/server';; import * as DslTransportSupabaseEdgeFunctionsBackend from './index.ts';; import { runtime } from '../../runtime/index.ts';; import * as DslTransportSupabaseEdgeFunctionsBackend from '../../../index.ts';
Runtime helpers: errorCapture, errorResponse, jsonResponse, verifyWebhookSignature

#### Rules the validators hold it to
The same, word for word, as under "transportEvent supabase-edge-functions/httpsOnRequest" above.

###### 3.4.5 authHookMfaVerificationAttempt
The same, word for word, as under "The supabase-edge-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-supabase-edge-functions.yaml at paths.7.spec:
```yaml
type: authHookMfaVerificationAttempt
handler:
  call: '#/DslSyntaxShowcase'
  input: '${{ "userId": event.user_id, "items": [], "payload": "", "secret": "", "threshold": 0 }}'
responses:
  '200':
    description: Decision
    content:
      application/json:
        schema:
          kind: internal
          schema:
            type: object
            additionalProperties: true
            properties:
              recaptchaActionOverride:
                type: string
              decision:
                type: string
              message:
                type: string
```

### transportEvent supabase-edge-functions/authHookPasswordVerificationAttempt
Auth Hook that decides whether a password verification attempt may continue.

#### Facts
Family: auth; built by the agent berlekamp.
The handler input may read the event scope fields: event.user_id, event.valid.
Languages: TypeScript.

#### Fields
- spec.type: "authHookPasswordVerificationAttempt", required
- spec.type: required
- spec.name: required
- spec.handler: required
- spec.responses: required
- spec.options: optional
- spec.options.verifyJwt: optional

#### What it compiles into
##### transportEvent.supabase-edge-functions.authHookPasswordVerificationAttempt (PasswordVerificationAttempt)
DSL:
```
name: PasswordVerificationAttempt
transport: supabase-edge-functions
spec:
  type: authHookPasswordVerificationAttempt
  handler:
    call: '#/DslSyntaxShowcase'
    input: '${{ "userId": event.user_id, "items": [], "payload": "", "secret": "", "threshold": 0 }}'
  responses:
    '200':
      description: Decision
      content:
        application/json:
          schema:
            kind: internal
            schema:
              type: object
              additionalProperties: true
              properties:
                recaptchaActionOverride:
                  type: string
                decision:
                  type: string
                message:
                  type: string
```
TypeScript / deno:
```
--- src/backend/DslTransportSupabaseEdgeFunctionsBackend/SupabaseEdgeFunctions.ts
    PasswordVerificationAttempt: EdgeFunction;
...
  const PasswordVerificationAttempt: EdgeFunction = withSupabase(
    {
      auth: 'none',
      env: {
        url: "https://showcase.supabase.co",
        publishableKeys: { default: "sb_publishable_showcase" },
        secretKeys: { default: "sb_secret_showcase" },
      },
    },
    async (req: Request) => {
      let captured: ReturnType<typeof runtime.errorCapture> | undefined;
      function capture(r: ReturnType<typeof runtime.errorCapture>): void {
        if (captured !== undefined) {
          return;
        }
        captured = r;
      }
      try {
        const x1 = await req.text();
        if (!(await runtime.verifyWebhookSignature(req.headers, "whsec_c2hvd2Nhc2U=", x1))) {
          return runtime.jsonResponse(401, runtime.errorResponse('AUTH_REQUIRED', 'Authorization required'));
        }
        const event = JSON.parse(x1);
        const x2 = await DslTransportSupabaseEdgeFunctionsBackend.DslSyntaxShowcase({
          "userId": event.user_id,
          "items": [],
          "payload": "",
          "secret": "",
          "threshold": 0,
        } as Parameters<typeof DslTransportSupabaseEdgeFunctionsBackend.DslSyntaxShowcase>[0]);
        capture({ status: 200, body: ((v: any) => (v == null ? v : {
          ...v,
          ...(v['recaptchaActionOverride'] == null
            ? {}
            : { 'recaptchaActionOverride': v['recaptchaActionOverride'] }),
          ...(v['decision'] == null ? {} : { 'decision': v['decision'] }),
          ...(v['message'] == null ? {} : { 'message': v['message'] })
        }))(x2) });
      } catch (e) {
        console.error('password-verification-attempt-v1x0x0-xm9rnwka failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        if (captured === undefined) {
          capture(runtime.errorCapture(e, 500));
        }
      }
      if (captured === undefined) {
        capture({
          status: 500,
          body: runtime.errorResponse('NO_RESPONSE', 'Block did not produce a response'),
        });
      }
      const x3 = captured as ReturnType<typeof runtime.errorCapture>;
      return runtime.jsonResponse(x3.status, x3.body, x3.headers);
    },
  );
...
      PasswordVerificationAttempt,
--- src/backend/DslTransportSupabaseEdgeFunctionsBackend/supabase/functions/password-verification-attempt-v1x0x0-xm9rnwka/deno.json
{
  "imports": {
    "@primegraph/core": "npm:@primegraph/core@<version>",
    "@supabase/server": "npm:@supabase/server@<version>",
    "@supabase/supabase-js": "npm:@supabase/supabase-js@<version>",
    "zod": "npm:zod@<version>"
  }
}
--- src/backend/DslTransportSupabaseEdgeFunctionsBackend/supabase/functions/password-verification-attempt-v1x0x0-xm9rnwka/index.ts
import * as DslTransportSupabaseEdgeFunctionsBackend from '../../../index.ts';

export default {
  fetch: DslTransportSupabaseEdgeFunctionsBackend.SupabaseEdgeFunctions(undefined, {}).functions.PasswordVerificationAttempt,
};
```
Imports: import { withSupabase } from '@supabase/server';; import * as DslTransportSupabaseEdgeFunctionsBackend from './index.ts';; import { runtime } from '../../runtime/index.ts';; import * as DslTransportSupabaseEdgeFunctionsBackend from '../../../index.ts';
Runtime helpers: errorCapture, errorResponse, jsonResponse, verifyWebhookSignature

#### Rules the validators hold it to
The same, word for word, as under "transportEvent supabase-edge-functions/httpsOnRequest" above.

###### 3.4.6 authHookPasswordVerificationAttempt
The same, word for word, as under "The supabase-edge-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-supabase-edge-functions.yaml at paths.8.spec:
```yaml
type: authHookPasswordVerificationAttempt
handler:
  call: '#/DslSyntaxShowcase'
  input: '${{ "userId": event.user_id, "items": [], "payload": "", "secret": "", "threshold": 0 }}'
responses:
  '200':
    description: Decision
    content:
      application/json:
        schema:
          kind: internal
          schema:
            type: object
            additionalProperties: true
            properties:
              recaptchaActionOverride:
                type: string
              decision:
                type: string
              message:
                type: string
```

### transportEvent supabase-edge-functions/scheduledOnCron
Invoked by a pg_cron job posting through pg_net on the configured schedule.

#### Facts
Family: scheduled; built by the agent sridhara.
The handler input may read the event scope fields: event.body, event.jobName.
Languages: TypeScript.

#### Fields
- spec.type: "scheduledOnCron", required
- spec.type: required
- spec.name: required
- spec.schedule: required
- spec.handler: required
- spec.bodyType: optional
- spec.options: optional
- spec.options.verifyJwt: optional

#### What it compiles into
##### transportEvent.supabase-edge-functions.scheduledOnCron (NightlyReconcile)
DSL:
```
name: NightlyReconcile
transport: supabase-edge-functions
spec:
  type: scheduledOnCron
  schedule: 0 3 * * *
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": "", "items": [], "payload": default(event.jobName, ""), "secret": "",
      "threshold": 0 }}
```
TypeScript / deno:
```
--- src/backend/DslTransportSupabaseEdgeFunctionsBackend/SupabaseEdgeFunctions.ts
    NightlyReconcile: EdgeFunction;
...
  const NightlyReconcile: EdgeFunction = withSupabase(
    {
      auth: 'none',
      env: {
        url: "https://showcase.supabase.co",
        publishableKeys: { default: "sb_publishable_showcase" },
        secretKeys: { default: "sb_secret_showcase" },
      },
    },
    async (req: Request) => {
      try {
        const x1 = await req.text();
        const x2 = x1 === '' ? {} : JSON.parse(x1);
        const event = {
          body: x2,
          jobName: typeof x2['jobName'] === 'string' ? x2['jobName'] : null,
        };
        await DslTransportSupabaseEdgeFunctionsBackend.DslSyntaxShowcase({
          "userId": "",
          "items": [],
          "payload": (event.jobName ?? ""),
          "secret": "",
          "threshold": 0,
        } as Parameters<typeof DslTransportSupabaseEdgeFunctionsBackend.DslSyntaxShowcase>[0]);
      } catch (e) {
        console.error('nightly-reconcile-v1x0x0-xm9rnwka failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        return runtime.jsonResponse(500, runtime.errorResponse('INTERNAL_ERROR', 'Internal server error'));
      }
      return new Response(null, { status: 200 });
    },
  );
...
      NightlyReconcile,
--- src/backend/DslTransportSupabaseEdgeFunctionsBackend/supabase/functions/nightly-reconcile-v1x0x0-xm9rnwka/deno.json
{
  "imports": {
    "@primegraph/core": "npm:@primegraph/core@<version>",
    "@supabase/server": "npm:@supabase/server@<version>",
    "@supabase/supabase-js": "npm:@supabase/supabase-js@<version>",
    "zod": "npm:zod@<version>"
  }
}
--- src/backend/DslTransportSupabaseEdgeFunctionsBackend/supabase/functions/nightly-reconcile-v1x0x0-xm9rnwka/index.ts
import * as DslTransportSupabaseEdgeFunctionsBackend from '../../../index.ts';

export default {
  fetch: DslTransportSupabaseEdgeFunctionsBackend.SupabaseEdgeFunctions(undefined, {}).functions.NightlyReconcile,
};
```
Imports: import { withSupabase } from '@supabase/server';; import * as DslTransportSupabaseEdgeFunctionsBackend from './index.ts';; import { runtime } from '../../runtime/index.ts';; import * as DslTransportSupabaseEdgeFunctionsBackend from '../../../index.ts';
Runtime helpers: errorResponse, jsonResponse

#### Rules the validators hold it to
The same, word for word, as under "transportEvent supabase-edge-functions/httpsOnRequest" above.

##### 3.5 scheduledOnCron
The same, word for word, as under "The supabase-edge-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-supabase-edge-functions.yaml at paths.9.spec:
```yaml
type: scheduledOnCron
schedule: 0 3 * * *
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": "", "items": [], "payload": default(event.jobName, ""), "secret": "", "threshold":
    0 }}
```
