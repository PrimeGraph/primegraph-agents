---
name: knowledge-every-event-of-the-firebase-functions-tr-cce4bda6
description: "Reference text the PrimeGraph agents load at their start; it is never invoked by hand."
user-invocable: false
---

## Every event of the firebase-functions transport

### transportEvent firebase-functions/httpsOnRequest
Triggered on every HTTP request sent to the deployed Cloud Run function URL.

#### Facts
Family: https; built by the agent pingala.
The handler input may read the event scope fields: request.method, request.path, request.originalUrl, request.baseUrl, request.protocol, request.hostname, request.ip, request.ips, request.headers, request.query, request.params, request.body, request.secure, request.xhr, request.fresh, request.stale, request.subdomains.
Languages: TypeScript.

#### Fields
- spec.type: "httpsOnRequest", required
- spec.type: required
- spec.method: required
- spec.name: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.cors: optional
- spec.options.invoker: optional

#### What it compiles into
##### transportEvent.firebase-functions.httpsOnRequest (HandleWebhook)
DSL:
```
name: HandleWebhook
transport: firebase-functions
spec:
  type: httpsOnRequest
  method: POST
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": "", "items": [], "payload": json.marshal(request.body), "secret": "",
      "threshold": 0 }}
  options:
    cors: '"*"'
    invoker: '"public"'
  requestBody:
    required: true
    content:
      application/json:
        schema:
          kind: internal
          schema:
            type: object
            properties:
              event:
                type: string
              data:
                type: object
  responses:
    '200':
      description: Webhook processed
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
      description: Invalid webhook payload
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
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
    HandleWebhookV1x0x0XbQ34Tz4: HttpsFunction;
...
  const HandleWebhookV1x0x0XbQ34Tz4: HttpsFunction = onRequest(
    { cors: '*', invoker: 'public' },
    async (request, res) => {
      if (request.method !== 'POST') {
        res.status(405).json(runtime.errorResponse('METHOD_NOT_ALLOWED', 'Method not allowed'));
        return;
      }
      let captured: ReturnType<typeof runtime.errorCapture> | undefined;
      function capture(r: ReturnType<typeof runtime.errorCapture>): void {
        if (captured !== undefined) {
          return;
        }
        captured = r;
      }
      try {
        if (!(request.rawBody.length > 0)) {
          res.status(400).json(runtime.errorResponse('VALIDATION_FAILED', 'Request body is required'));
          return;
        }
        const x1 = z.object({
          event: z.string().optional(),
          data: z.record(z.string(), z.unknown()).optional(),
        }).strict().safeParse(request.body);
        if (!x1.success) {
          res.status(400).json({ error: { code: 'VALIDATION_FAILED', message: String(x1.error) } });
          return;
        }
        const x2 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
          "userId": "",
          "items": [],
          "payload": ((x1: any): string => ("{" + [
            (x1["data"] === undefined ? "" : "\"data\":" + JSON.stringify(x1["data"], runtime.jsonKeyOrder)),
            (x1["event"] === undefined ? "" : "\"event\":" + JSON.stringify(x1["event"])),
          ].filter((x2: string) => x2 !== "").join(",") + "}"))(((v: any) => (v == null ? v : {
            ...(v['event'] == null ? {} : { 'event': v['event'] }),
            ...(v['data'] == null ? {} : { 'data': v['data'] })
          }))(x1.data)),
          "secret": "",
          "threshold": 0,
        } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
        capture({ status: 200, body: ((v: any) => (v == null ? v : {
          ...v,
          ...(v['recaptchaActionOverride'] == null
            ? {}
            : { 'recaptchaActionOverride': v['recaptchaActionOverride'] })
        }))(x2) });
      } catch (e) {
        functions.logger.error('HandleWebhookV1x0x0XbQ34Tz4 failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        if (captured === undefined) {
          capture(runtime.errorCapture(e, 500));
        }
      }
      if (captured === undefined) {
        capture({ status: 500, body: runtime.errorResponse('NO_RESPONSE', 'Block did not produce a response') });
      }
      const x3 = captured as ReturnType<typeof runtime.errorCapture>;
      if (x3.headers !== undefined) {
        for (const [k, v] of Object.entries(x3.headers)) {
          res.setHeader(k, v);
        }
      }
      res.status(x3.status).json(x3.body);
    },
  );
...
      HandleWebhookV1x0x0XbQ34Tz4,
```
Imports: import { onCall, onRequest } from 'firebase-functions/v2/https';; import type { HttpsFunction } from 'firebase-functions/v2/https';; import * as functions from 'firebase-functions';; import { z } from 'zod';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';; import { runtime } from '../../runtime/index.ts';
Runtime helpers: errorCapture, errorResponse, jsonKeyOrder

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
- Refused with "Transport "Functions" uses firebase-functions which requires graph language "TypeScript", but graph language is "Go"": Firebase Functions are emitted in TypeScript only. Put the trigger in a TypeScript backend graph and call other logic across a dependency.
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
The same, word for word, as under "The firebase-functions transport" above.

##### 3.1 httpsOnRequest
The same, word for word, as under "The firebase-functions transport" above.

##### HTTP response contract — httpsOnRequest and the three decision hooks

`responses` is REQUIRED on `httpsOnRequest`, `authHookCustomAccessToken`,
`authHookMfaVerificationAttempt` and `authHookPasswordVerificationAttempt`, and publishing
checks the handler block's output against the declared 2xx responses exactly as it does for
HTTP transports.

- The handler block returns a value → declare a 2xx whose `content.application/json.schema`
  IS that output type. A `200` carrying only a `description` declares NO schema and fails with
  `block output 'T' does not match any declared 2xx response schema`.
- The handler block output is `void` → declare a body-less 2xx: a `204`, or a `200` with a
  void schema.
- The spec declares `parameters` or a `requestBody` → also declare a `400` response with the
  internal ErrorResponse envelope; anything the transport validates can fail validation, so the
  failure channel must be declared.

The other six event types declare NO `responses`: Postgres, GoTrue's notification hooks and
`pg_cron` read nothing off the body, so their handlers may return void.

##### 3.1 httpsOnRequest

An HTTP handler reached by any client, and the only event type
`supabase.functions.invoke` can target. Scope variable: `request`.

Required spec fields: `type`, `method`, `handler`, `responses`.
Optional: `auth`, `parameters`, `requestBody`, `options`.

- **`method`**: the one HTTP method the function answers — `GET`, `POST`, `PUT`, `PATCH`,
  `DELETE` or `OPTIONS`. A request with any other method is answered `405` with the
  `METHOD_NOT_ALLOWED` error envelope before the handler runs; a CORS preflight is answered by
  the runtime before that check. An `http` step targeting the event must use this method.
- **`auth`**: non-empty list of accepted callers, from `user` / `publishable` / `secret` /
  `none`. Omitted means `[user]`. `user` requires a user JWT and fills `request.auth`;
  `publishable` and `secret` accept a request signed with the matching project key and leave
  `request.auth` empty; `none` makes the function public and stands alone — `[none, user]` is
  rejected. A declared empty list would accept nobody and is rejected; so is a repeated mode.
  Any `auth` other than `[user]` turns the `verifyJwt` default off (see 2.1).
- **`parameters`**: array of OpenAPI 3.0.4 Parameter Objects. An Edge Function is reached at
  its own URL with no path template, so declare `query` and `header` parameters only.
- **`requestBody`**: OpenAPI Request Body typing `request.body`. See **Type Field Wrapper**.
- The function answers on `/functions/v1/<slug>`, relative to the project URL, where `<slug>`
  is `<event-kebab>-<version-token>-x<graph-hash>` — the event node name in kebab-case, the
  published version and a short hash of the graph, so every version of every graph is a
  distinct function in one Supabase project. A published `1.0.0` of the graph whose hash is
  `g1a2b3c` deploys `getItem` as `get-item-v1x0x0-xg1a2b3c`; the working head deploys it as
  `get-item-head-xg1a2b3c`.

Available scope in `handler.input`:

| Variable | Type | Description |
|----------|------|-------------|
| `request.method` | string | HTTP method |
| `request.path` | string | URL path |
| `request.headers` | object | Request headers, name to string |
| `request.query` | object | Query string parameters, name to string |
| `request.body` | requestBody | Parsed request body |
| `request.auth` | object (nullable) | The caller's Supabase claims, or absent |
| `request.auth.userId` | string | Caller user id |
| `request.auth.email` | string | Caller e-mail |
| `request.auth.role` | string | Caller role |
| `request.auth.claims` | object | The remaining JWT claims |

`request.auth` is filled only for a caller that presented a user JWT — a request signed with a
project key carries none — so the whole container is nullable and reading through it needs a
`default(...)`:
`${default(request.auth, { "userId": "", "role": "" }).userId}`.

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

### transportEvent firebase-functions/httpsOnCall
Triggered when a Firebase client SDK calls the function; provides structured auth and app-check context.

#### Facts
Family: https; built by the agent pingala.
The handler input may read the event scope fields: request.data, request.auth.uid, request.auth.token, request.auth.rawToken, request.app.appId, request.app.token, request.app.alreadyConsumed, request.instanceIdToken, request.acceptsStreaming.
Languages: TypeScript.

#### Fields
- spec.type: "httpsOnCall", required
- spec.type: required
- spec.name: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.cors: optional
- spec.options.invoker: optional
- spec.options.enforceAppCheck: optional
- spec.options.consumeAppCheckToken: optional
- spec.options.heartbeatSeconds: optional

#### What it compiles into
##### transportEvent.firebase-functions.httpsOnCall (GetUserProfile)
DSL:
```
name: GetUserProfile
transport: firebase-functions
spec:
  type: httpsOnCall
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": default(request.auth.uid, ""), "items": [], "payload": "", "secret":
      default(request.auth.rawToken, ""), "threshold": 0 }}
  options:
    enforceAppCheck: '"true"'
    invoker: '"public"'
  requestBody:
    required: true
    content:
      application/json:
        schema:
          kind: internal
          schema:
            type: object
            properties:
              includePreferences:
                type: boolean
  responses:
    '200':
      description: User profile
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
      description: Invalid request data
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
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
    GetUserProfileV1x0x0XbQ34Tz4: HttpsFunction;
...
  const GetUserProfileV1x0x0XbQ34Tz4: HttpsFunction = onCall(
    { invoker: 'public', enforceAppCheck: true },
    async (request) => {
      try {
        if (!request.auth) {
          throw new functions.https.HttpsError('unauthenticated', 'Authentication required', { code: 'AUTH_REQUIRED' });
        }
        if (!(request.data !== undefined && request.data !== null)) {
          throw new functions.https.HttpsError(
            'invalid-argument',
            'Request data is required',
            { code: 'VALIDATION_FAILED' },
          );
        }
        const x1 = z.object({ includePreferences: z.boolean().optional() }).strict().safeParse(request.data);
        if (!x1.success) {
          throw new functions.https.HttpsError('invalid-argument', String(x1.error), { code: 'VALIDATION_FAILED' });
        }
        const x2 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
          "userId": (request.auth?.uid ?? ""),
          "items": [],
          "payload": "",
          "secret": (request.auth?.rawToken ?? ""),
          "threshold": 0,
        } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
        return ((v: any) => (v == null ? v : {
          ...v,
          ...(v['recaptchaActionOverride'] == null
            ? {}
            : { 'recaptchaActionOverride': v['recaptchaActionOverride'] })
        }))(x2);
      } catch (e) {
        if (e instanceof functions.https.HttpsError) {
          throw e;
        }
        const x1: Record<
          string,
          | 'unauthenticated'
          | 'permission-denied'
          | 'invalid-argument'
          | 'not-found'
          | 'internal'
          | 'failed-precondition'
          | 'out-of-range'
          | 'already-exists'
          | 'resource-exhausted'
          | 'cancelled'
          | 'data-loss'
          | 'unknown'
          | 'unavailable'
          | 'deadline-exceeded'
          | 'aborted'
        > = {
          'AUTH_REQUIRED': 'unauthenticated',
          'FORBIDDEN': 'permission-denied',
          'VALIDATION_FAILED': 'invalid-argument',
          'NOT_FOUND': 'not-found',
          'INTERNAL_ERROR': 'internal',
          'UNSUPPORTED_MEDIA_TYPE': 'invalid-argument',
          'UTF8_DECODE_FAILED': 'invalid-argument',
          'BASE64_DECODE_FAILED': 'invalid-argument',
          'HEX_DECODE_FAILED': 'invalid-argument',
          'URL_DECODE_FAILED': 'invalid-argument',
          'ENUM_VALUE_NOT_A_MEMBER': 'invalid-argument',
          'JSON_PARSE_FAILED': 'invalid-argument',
          'DECIMAL_PARSE_FAILED': 'invalid-argument',
          'DURATION_PARSE_FAILED': 'invalid-argument',
          'TIME_PARSE_FAILED': 'invalid-argument',
          'invalid-argument': 'invalid-argument',
          'failed-precondition': 'failed-precondition',
          'out-of-range': 'out-of-range',
          'unauthenticated': 'unauthenticated',
          'permission-denied': 'permission-denied',
          'not-found': 'not-found',
          'already-exists': 'already-exists',
          'resource-exhausted': 'resource-exhausted',
          'cancelled': 'cancelled',
          'data-loss': 'data-loss',
          'unknown': 'unknown',
          'internal': 'internal',
          'unavailable': 'unavailable',
          'deadline-exceeded': 'deadline-exceeded',
          'aborted': 'aborted',
        };
        const x2 = e as { name?: unknown; code?: unknown; payload?: unknown };
        const x3 =
          x2.name === 'DslError' && typeof x2.code === 'string'
            ? x2.code
            : (transportErrorCode(e) ?? 'INTERNAL_ERROR');
        let x4 = x3;
        if (x2.name === 'DslError' && typeof x2.payload === 'string' && x2.payload !== '') {
          x4 = x2.payload;
        }
        functions.logger.error('GetUserProfileV1x0x0XbQ34Tz4 failed', {
          code: x3,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        throw new functions.https.HttpsError(x1[x3] ?? 'internal', x4, { code: x3 });
      }
    },
  );
...
      GetUserProfileV1x0x0XbQ34Tz4,
```
Imports: import { onCall, onRequest } from 'firebase-functions/v2/https';; import type { HttpsFunction } from 'firebase-functions/v2/https';; import * as functions from 'firebase-functions';; import { z } from 'zod';; import { transportErrorCode } from '@primegraph/core';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

##### HTTPS response contract — httpsOnRequest and httpsOnCall
The same, word for word, as under "The firebase-functions transport" above.

##### 3.2 httpsOnCall
The same, word for word, as under "The firebase-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/firebase-functions/LTgSvligcbeG0WOnPMqBX.yaml at StatFunctions.paths.0.spec:
```yaml
type: httpsOnCall
handler:
  call: VshBcUc631RV3b0gjyOVf.yaml#/GetStat
  input: '${{ "uid": default(request.auth.uid, "") }}'
options:
  minInstances: '1'
responses:
  '200':
    description: General statistic
    content:
      application/json:
        schema:
          kind: external
          $ref: 120N7AdVFj-rE9J8QYV1g.yaml#/GeneralStat
```

### transportEvent firebase-functions/firestoreOnWritten
Triggered when a Firestore document at the configured path is created, updated, or deleted.

#### Facts
Family: firestore; built by the agent nilakantha.
The handler input may read the event scope fields: event.id, event.source, event.subject, event.type, event.time, event.location, event.project, event.database, event.namespace, event.document, event.params.*, event.data.before, event.data.after.
Languages: TypeScript.

#### Fields
- spec.type: "firestoreOnWritten", required
- spec.type: required
- spec.name: required
- spec.document: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.database: optional
- spec.options.namespace: optional
- spec.options.retry: optional

#### What it compiles into
##### transportEvent.firebase-functions.firestoreOnWritten (OnProjectRenamed)
DSL:
```
name: OnProjectRenamed
transport: firebase-functions
spec:
  type: firestoreOnWritten
  document: projects/{projectId}
  parameters:
    - name: projectId
      description: Document path parameter
  documentType:
    content:
      application/json:
        schema:
          kind: internal
          schema:
            type: object
            properties:
              name:
                type: string
              createdAt:
                type: string
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.params.projectId, "items": [], "payload": default(event.data.after.name,
      ""), "secret": default(event.data.before.name, ""), "threshold": 0 }}
  options:
    region: '"us-central1"'
    database: '"(default)"'
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
  onDocumentWritten,
...
    OnProjectRenamedV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>>;
...
  check1: z.object({ name: z.string().optional(), createdAt: z.string().optional() }).strict().nullish(),
  check2: z.object({ email: z.string().optional(), displayName: z.string().optional() }).strict().nullish(),
  check3: z.object({ name: z.string().optional(), status: z.string().optional() }).strict().nullish(),
  check4: z.object({ theme: z.string().optional(), language: z.string().optional() }).strict().nullish(),
  check5: z.object({ text: z.string().optional(), senderId: z.string().optional() }).strict().nullish(),
  check6: z.object({ online: z.boolean().optional(), lastSeen: z.number().optional() }).strict().nullish(),
  check7: z.object({ paymentId: z.string().optional(), amount: z.number().optional() }).strict().nullish(),
...
  const OnProjectRenamedV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>> = onDocumentWritten(
    { document: 'projects/{projectId}', region: 'us-central1', database: '(default)' },
    async (event) => {
      try {
        const x1 = (
          (x0: any): any => {
            function x1(x2: any): any {
              if (x2 == null || typeof x2 !== 'object') {
                return x2;
              }
              const x3 = { ...x2 };
              const x4 = x3.name;
              if (x4 != null) {
                x3.name = firestoreReadReference(x4);
              }
              const x5 = x3.createdAt;
              if (x5 != null) {
                x3.createdAt = firestoreReadReference(x5);
              }
              return x3;
            }
            return x1(x0);
          }
        )(event.data?.before?.data());
        const x2 = (runtime.validateSchema(
          Validators.check1,
          x1,
          'event.data.before',
        ) as { name?: string; createdAt?: string });
        const x3 = (
          (x0: any): any => {
            function x1(x2: any): any {
              if (x2 == null || typeof x2 !== 'object') {
                return x2;
              }
              const x3 = { ...x2 };
              const x4 = x3.name;
              if (x4 != null) {
                x3.name = firestoreReadReference(x4);
              }
              const x5 = x3.createdAt;
              if (x5 != null) {
                x3.createdAt = firestoreReadReference(x5);
              }
              return x3;
            }
            return x1(x0);
          }
        )(event.data?.after?.data());
        const x4 = (runtime.validateSchema(
          Validators.check1,
          x3,
          'event.data.after',
        ) as { name?: string; createdAt?: string });
        const x5 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
          "userId": event.params.projectId,
          "items": [],
          "payload": (x4?.name ?? ""),
          "secret": (x2?.name ?? ""),
          "threshold": 0,
        } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
        return x5;
      } catch (e) {
        functions.logger.error('OnProjectRenamedV1x0x0XbQ34Tz4 failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        throw e;
      }
    },
  );
...
          Validators.check2,
...
          Validators.check4,
...
          Validators.check5,
...
          Validators.check6,
...
          Validators.check7,
...
      OnProjectRenamedV1x0x0XbQ34Tz4,
```
Imports: import { onDocumentCreated, onDocumentCreatedWithAuthContext, onDocumentDeleted, onDocumentDeletedWithAuthContext, onDocumentUpdatedWithAuthContext, onDocumentWritten, onDocumentWrittenWithAuthContext } from 'firebase-functions/v2/firestore';; import type { CloudFunction, CloudEvent } from 'firebase-functions/v2';; import * as functions from 'firebase-functions';; import { z } from 'zod';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';; import { runtime } from '../../runtime/index.ts';; import { firestoreReadReference } from '../../runtime/firebase-admin.ts';
Runtime helpers: validateSchema

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

##### 3.3 firestoreOnWritten / firestoreOnUpdated
The same, word for word, as under "The firebase-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.8.spec:
```yaml
type: firestoreOnWritten
document: projects/{projectId}
parameters:
  - name: projectId
    description: Document path parameter
documentType:
  content:
    application/json:
      schema:
        kind: internal
        schema:
          type: object
          properties:
            name:
              type: string
            createdAt:
              type: string
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.params.projectId, "items": [], "payload": default(event.data.after.name,
    ""), "secret": default(event.data.before.name, ""), "threshold": 0 }}
options:
  region: '"us-central1"'
  database: '"(default)"'
```

### transportEvent firebase-functions/firestoreOnWrittenWithAuthContext
Triggered when a Firestore document is created, updated, or deleted; includes the auth identity that made the change.

#### Facts
Family: firestore; built by the agent nilakantha.
The handler input may read the event scope fields: event.id, event.source, event.subject, event.type, event.time, event.location, event.project, event.database, event.namespace, event.document, event.params.*, event.data.before, event.data.after, event.authType, event.authId.
Languages: TypeScript.

#### Fields
- spec.type: "firestoreOnWrittenWithAuthContext", required
- spec.type: required
- spec.name: required
- spec.document: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.database: optional
- spec.options.namespace: optional
- spec.options.retry: optional

#### What it compiles into
##### transportEvent.firebase-functions.firestoreOnWrittenWithAuthContext (OnProjectWrittenAuth)
DSL:
```
name: OnProjectWrittenAuth
transport: firebase-functions
spec:
  type: firestoreOnWrittenWithAuthContext
  document: projects/{projectId}
  parameters:
    - name: projectId
      description: Document path parameter
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.params.projectId, "items": [], "payload": event.authType, "secret":
      default(event.authId, ""), "threshold": 0 }}
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
  onDocumentWrittenWithAuthContext,
...
    OnProjectWrittenAuthV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>>;
...
  const OnProjectWrittenAuthV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>> = onDocumentWrittenWithAuthContext(
    'projects/{projectId}',
    async (event) => {
      try {
        const x1 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
          "userId": event.params.projectId,
          "items": [],
          "payload": event.authType,
          "secret": (event.authId ?? ""),
          "threshold": 0,
        } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
        return x1;
      } catch (e) {
        functions.logger.error('OnProjectWrittenAuthV1x0x0XbQ34Tz4 failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        throw e;
      }
    },
  );
...
      OnProjectWrittenAuthV1x0x0XbQ34Tz4,
```
Imports: import { onDocumentCreated, onDocumentCreatedWithAuthContext, onDocumentDeleted, onDocumentDeletedWithAuthContext, onDocumentUpdatedWithAuthContext, onDocumentWritten, onDocumentWrittenWithAuthContext } from 'firebase-functions/v2/firestore';; import type { CloudFunction, CloudEvent } from 'firebase-functions/v2';; import * as functions from 'firebase-functions';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.12.spec:
```yaml
type: firestoreOnWrittenWithAuthContext
document: projects/{projectId}
parameters:
  - name: projectId
    description: Document path parameter
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.params.projectId, "items": [], "payload": event.authType, "secret":
    default(event.authId, ""), "threshold": 0 }}
```

### transportEvent firebase-functions/firestoreOnCreated
Triggered when a Firestore document is created at the configured document path.

#### Facts
Family: firestore; built by the agent nilakantha.
The handler input may read the event scope fields: event.id, event.source, event.subject, event.type, event.time, event.location, event.project, event.database, event.namespace, event.document, event.params.*, event.data.
Languages: TypeScript.

#### Fields
- spec.type: "firestoreOnCreated", required
- spec.type: required
- spec.name: required
- spec.document: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.database: optional
- spec.options.namespace: optional
- spec.options.retry: optional

#### What it compiles into
##### transportEvent.firebase-functions.firestoreOnCreated (OnUserCreated)
DSL:
```
name: OnUserCreated
transport: firebase-functions
spec:
  type: firestoreOnCreated
  document: users/{userId}
  parameters:
    - name: userId
      description: Document path parameter
  documentType:
    content:
      application/json:
        schema:
          kind: internal
          schema:
            type: object
            properties:
              email:
                type: string
              displayName:
                type: string
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.params.userId, "items": [], "payload": default(event.data.email, ""),
      "secret": default(event.data.displayName, ""), "threshold": 0 }}
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
  onDocumentCreated,
...
    OnUserCreatedV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>>;
...
  check2: z.object({ email: z.string().optional(), displayName: z.string().optional() }).strict().nullish(),
  check3: z.object({ name: z.string().optional(), status: z.string().optional() }).strict().nullish(),
  check4: z.object({ theme: z.string().optional(), language: z.string().optional() }).strict().nullish(),
  check5: z.object({ text: z.string().optional(), senderId: z.string().optional() }).strict().nullish(),
  check6: z.object({ online: z.boolean().optional(), lastSeen: z.number().optional() }).strict().nullish(),
  check7: z.object({ paymentId: z.string().optional(), amount: z.number().optional() }).strict().nullish(),
...
  const OnUserCreatedV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>> = onDocumentCreated(
    'users/{userId}',
    async (event) => {
      try {
        const x1 = (
          (x0: any): any => {
            function x1(x2: any): any {
              if (x2 == null || typeof x2 !== 'object') {
                return x2;
              }
              const x3 = { ...x2 };
              const x4 = x3.email;
              if (x4 != null) {
                x3.email = firestoreReadReference(x4);
              }
              const x5 = x3.displayName;
              if (x5 != null) {
                x3.displayName = firestoreReadReference(x5);
              }
              return x3;
            }
            return x1(x0);
          }
        )(event.data?.data());
        const x2 = (runtime.validateSchema(
          Validators.check2,
          x1,
          'event.data',
        ) as { email?: string; displayName?: string });
        const x3 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
          "userId": event.params.userId,
          "items": [],
          "payload": (x2?.email ?? ""),
          "secret": (x2?.displayName ?? ""),
          "threshold": 0,
        } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
        return x3;
      } catch (e) {
        functions.logger.error('OnUserCreatedV1x0x0XbQ34Tz4 failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        throw e;
      }
    },
  );
...
          Validators.check4,
...
          Validators.check5,
...
          Validators.check6,
...
          Validators.check7,
...
      OnUserCreatedV1x0x0XbQ34Tz4,
```
Imports: import { onDocumentCreated, onDocumentCreatedWithAuthContext, onDocumentDeleted, onDocumentDeletedWithAuthContext, onDocumentUpdatedWithAuthContext, onDocumentWritten, onDocumentWrittenWithAuthContext } from 'firebase-functions/v2/firestore';; import type { CloudFunction, CloudEvent } from 'firebase-functions/v2';; import * as functions from 'firebase-functions';; import { z } from 'zod';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';; import { runtime } from '../../runtime/index.ts';; import { firestoreReadReference } from '../../runtime/firebase-admin.ts';
Runtime helpers: validateSchema

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

##### 3.4 firestoreOnCreated / firestoreOnDeleted
The same, word for word, as under "The firebase-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/firebase-functions/Jt75skfr-XRIxumRbrMsJ.yaml at AppleFunctions.paths.3.spec:
```yaml
type: firestoreOnCreated
document: projects/{projectId}/app-store-transactions/{transactionId}
parameters:
  - name: projectId
    description: Document path parameter
  - name: transactionId
    description: Document path parameter
handler:
  call: 6nY9PXm9gFKGsuAjoZ_mw.yaml#/ProcessCreatedAppStoreTransaction
  input: >-
    ${{ "projectId": text.uuid(event.params.projectId), "transactionId": event.params.transactionId
    }}
```

### transportEvent firebase-functions/firestoreOnCreatedWithAuthContext
Triggered when a Firestore document is created; includes the auth identity that performed the write.

#### Facts
Family: firestore; built by the agent nilakantha.
The handler input may read the event scope fields: event.id, event.source, event.subject, event.type, event.time, event.location, event.project, event.database, event.namespace, event.document, event.params.*, event.data, event.authType, event.authId.
Languages: TypeScript.

#### Fields
- spec.type: "firestoreOnCreatedWithAuthContext", required
- spec.type: required
- spec.name: required
- spec.document: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.database: optional
- spec.options.namespace: optional
- spec.options.retry: optional

#### What it compiles into
##### transportEvent.firebase-functions.firestoreOnCreatedWithAuthContext (OnUserCreatedAuth)
DSL:
```
name: OnUserCreatedAuth
transport: firebase-functions
spec:
  type: firestoreOnCreatedWithAuthContext
  document: users/{userId}
  parameters:
    - name: userId
      description: Document path parameter
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.params.userId, "items": [], "payload": event.authType, "secret":
      default(event.authId, ""), "threshold": 0 }}
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
  onDocumentCreatedWithAuthContext,
...
    OnUserCreatedAuthV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>>;
...
  const OnUserCreatedAuthV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>> = onDocumentCreatedWithAuthContext(
    'users/{userId}',
    async (event) => {
      try {
        const x1 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
          "userId": event.params.userId,
          "items": [],
          "payload": event.authType,
          "secret": (event.authId ?? ""),
          "threshold": 0,
        } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
        return x1;
      } catch (e) {
        functions.logger.error('OnUserCreatedAuthV1x0x0XbQ34Tz4 failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        throw e;
      }
    },
  );
...
      OnUserCreatedAuthV1x0x0XbQ34Tz4,
```
Imports: import { onDocumentCreated, onDocumentCreatedWithAuthContext, onDocumentDeleted, onDocumentDeletedWithAuthContext, onDocumentUpdatedWithAuthContext, onDocumentWritten, onDocumentWrittenWithAuthContext } from 'firebase-functions/v2/firestore';; import type { CloudFunction, CloudEvent } from 'firebase-functions/v2';; import * as functions from 'firebase-functions';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.13.spec:
```yaml
type: firestoreOnCreatedWithAuthContext
document: users/{userId}
parameters:
  - name: userId
    description: Document path parameter
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.params.userId, "items": [], "payload": event.authType, "secret":
    default(event.authId, ""), "threshold": 0 }}
```

### transportEvent firebase-functions/firestoreOnUpdated
Triggered when an existing Firestore document is updated at the configured path.

#### Facts
The same, word for word, as under "transportEvent firebase-functions/firestoreOnWritten" above.

#### Fields
- spec.type: "firestoreOnUpdated", required
- spec.type: required
- spec.name: required
- spec.document: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.database: optional
- spec.options.namespace: optional
- spec.options.retry: optional

#### What it compiles into
##### transportEvent.firebase-functions.firestoreOnUpdated (OnProjectUpdated)
DSL:
```
name: OnProjectUpdated
transport: firebase-functions
spec:
  type: firestoreOnUpdated
  document: projects/{projectId}
  parameters:
    - name: projectId
      description: Document path parameter
  documentType:
    content:
      application/json:
        schema:
          kind: internal
          schema:
            type: object
            properties:
              name:
                type: string
              status:
                type: string
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.params.projectId, "items": [], "payload": event.document, "secret": "",
      "threshold": 0 }}
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
  onDocumentUpdated,
...
    OnProjectUpdatedV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>>;
...
  const OnProjectUpdatedV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>> = onDocumentUpdated(
    'projects/{projectId}',
    async (event) => {
      try {
        const x1 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
          "userId": event.params.projectId,
          "items": [],
          "payload": event.document,
          "secret": "",
          "threshold": 0,
        } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
        return x1;
      } catch (e) {
        functions.logger.error('OnProjectUpdatedV1x0x0XbQ34Tz4 failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        throw e;
      }
    },
  );
...
      OnProjectUpdatedV1x0x0XbQ34Tz4,
```
Imports: import { onDocumentCreated, onDocumentCreatedWithAuthContext, onDocumentDeleted, onDocumentDeletedWithAuthContext, onDocumentUpdated, onDocumentUpdatedWithAuthContext, onDocumentWritten, onDocumentWrittenWithAuthContext } from 'firebase-functions/v2/firestore';; import type { CloudFunction, CloudEvent } from 'firebase-functions/v2';; import * as functions from 'firebase-functions';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

##### 3.3 firestoreOnWritten / firestoreOnUpdated
The same, word for word, as under "The firebase-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/firebase-functions/2--AoIGCrN6oC5igjpAHd.yaml at PlatformUserTriggers.paths.1.spec:
```yaml
type: firestoreOnUpdated
document: platform-users/{userId}
parameters:
  - name: userId
    description: Document path parameter
documentType:
  content:
    application/json:
      schema:
        kind: internal
        schema:
          type: object
          properties:
            projectIds:
              type: array
              items:
                type: string
            Amplitude:
              type: object
              nullable: true
            AppsFlyer:
              type: object
              nullable: true
            Adjust:
              type: object
              nullable: true
            Facebook:
              type: object
              nullable: true
            AppleSearchAds:
              type: object
              nullable: true
            Asapty:
              type: object
              nullable: true
handler:
# ... the rest of this piece is cut
```

### transportEvent firebase-functions/firestoreOnUpdatedWithAuthContext
Triggered when an existing Firestore document is updated; includes the auth identity that performed the write.

#### Facts
The same, word for word, as under "transportEvent firebase-functions/firestoreOnWrittenWithAuthContext" above.

#### Fields
- spec.type: "firestoreOnUpdatedWithAuthContext", required
- spec.type: required
- spec.name: required
- spec.document: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.database: optional
- spec.options.namespace: optional
- spec.options.retry: optional

#### What it compiles into
##### transportEvent.firebase-functions.firestoreOnUpdatedWithAuthContext (OnProjectUpdatedAuth)
DSL:
```
name: OnProjectUpdatedAuth
transport: firebase-functions
spec:
  type: firestoreOnUpdatedWithAuthContext
  document: projects/{projectId}
  parameters:
    - name: projectId
      description: Document path parameter
  documentType:
    content:
      application/json:
        schema:
          kind: internal
          schema:
            type: object
            properties:
              name:
                type: string
              status:
                type: string
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.params.projectId, "items": [], "payload": event.authType, "secret":
      default(event.authId, ""), "threshold": 0 }}
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
  onDocumentUpdatedWithAuthContext,
...
    OnProjectUpdatedAuthV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>>;
...
  check3: z.object({ name: z.string().optional(), status: z.string().optional() }).strict().nullish(),
  check4: z.object({ theme: z.string().optional(), language: z.string().optional() }).strict().nullish(),
  check5: z.object({ text: z.string().optional(), senderId: z.string().optional() }).strict().nullish(),
  check6: z.object({ online: z.boolean().optional(), lastSeen: z.number().optional() }).strict().nullish(),
  check7: z.object({ paymentId: z.string().optional(), amount: z.number().optional() }).strict().nullish(),
...
  const OnProjectUpdatedAuthV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>> = onDocumentUpdatedWithAuthContext(
    'projects/{projectId}',
    async (event) => {
      try {
        const x1 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
          "userId": event.params.projectId,
          "items": [],
          "payload": event.authType,
          "secret": (event.authId ?? ""),
          "threshold": 0,
        } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
        return x1;
      } catch (e) {
        functions.logger.error('OnProjectUpdatedAuthV1x0x0XbQ34Tz4 failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        throw e;
      }
    },
  );
...
          Validators.check4,
...
          Validators.check5,
...
          Validators.check6,
...
          Validators.check7,
...
      OnProjectUpdatedAuthV1x0x0XbQ34Tz4,
```
Imports: import { onDocumentCreated, onDocumentCreatedWithAuthContext, onDocumentDeleted, onDocumentDeletedWithAuthContext, onDocumentUpdatedWithAuthContext, onDocumentWritten, onDocumentWrittenWithAuthContext } from 'firebase-functions/v2/firestore';; import type { CloudFunction, CloudEvent } from 'firebase-functions/v2';; import * as functions from 'firebase-functions';; import { z } from 'zod';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.11.spec:
```yaml
type: firestoreOnUpdatedWithAuthContext
document: projects/{projectId}
parameters:
  - name: projectId
    description: Document path parameter
documentType:
  content:
    application/json:
      schema:
        kind: internal
        schema:
          type: object
          properties:
            name:
              type: string
            status:
              type: string
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.params.projectId, "items": [], "payload": event.authType, "secret":
    default(event.authId, ""), "threshold": 0 }}
```

### transportEvent firebase-functions/firestoreOnDeleted
Triggered when a Firestore document is deleted at the configured document path.

#### Facts
The same, word for word, as under "transportEvent firebase-functions/firestoreOnCreated" above.

#### Fields
- spec.type: "firestoreOnDeleted", required
- spec.type: required
- spec.name: required
- spec.document: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.database: optional
- spec.options.namespace: optional
- spec.options.retry: optional

#### What it compiles into
##### transportEvent.firebase-functions.firestoreOnDeleted (OnProjectDeleted)
DSL:
```
name: OnProjectDeleted
transport: firebase-functions
spec:
  type: firestoreOnDeleted
  document: projects/{projectId}
  parameters:
    - name: projectId
      description: Document path parameter
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.params.projectId, "items": [], "payload": event.document, "secret":
      event.id, "threshold": 0 }}
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
  onDocumentDeleted,
...
    OnProjectDeletedV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>>;
...
  const OnProjectDeletedV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>> = onDocumentDeleted(
    'projects/{projectId}',
    async (event) => {
      try {
        const x1 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
          "userId": event.params.projectId,
          "items": [],
          "payload": event.document,
          "secret": event.id,
          "threshold": 0,
        } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
        return x1;
      } catch (e) {
        functions.logger.error('OnProjectDeletedV1x0x0XbQ34Tz4 failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        throw e;
      }
    },
  );
...
      OnProjectDeletedV1x0x0XbQ34Tz4,
```
Imports: import { onDocumentCreated, onDocumentCreatedWithAuthContext, onDocumentDeleted, onDocumentDeletedWithAuthContext, onDocumentUpdatedWithAuthContext, onDocumentWritten, onDocumentWrittenWithAuthContext } from 'firebase-functions/v2/firestore';; import type { CloudFunction, CloudEvent } from 'firebase-functions/v2';; import * as functions from 'firebase-functions';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

##### 3.4 firestoreOnCreated / firestoreOnDeleted
The same, word for word, as under "The firebase-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.10.spec:
```yaml
type: firestoreOnDeleted
document: projects/{projectId}
parameters:
  - name: projectId
    description: Document path parameter
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.params.projectId, "items": [], "payload": event.document, "secret":
    event.id, "threshold": 0 }}
```

### transportEvent firebase-functions/firestoreOnDeletedWithAuthContext
Triggered when a Firestore document is deleted; includes the auth identity that performed the deletion.

#### Facts
The same, word for word, as under "transportEvent firebase-functions/firestoreOnCreatedWithAuthContext" above.

#### Fields
- spec.type: "firestoreOnDeletedWithAuthContext", required
- spec.type: required
- spec.name: required
- spec.document: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.database: optional
- spec.options.namespace: optional
- spec.options.retry: optional

#### What it compiles into
##### transportEvent.firebase-functions.firestoreOnDeletedWithAuthContext (OnProjectDeletedAuth)
DSL:
```
name: OnProjectDeletedAuth
transport: firebase-functions
spec:
  type: firestoreOnDeletedWithAuthContext
  document: projects/{projectId}
  parameters:
    - name: projectId
      description: Document path parameter
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.params.projectId, "items": [], "payload": event.authType, "secret":
      default(event.authId, ""), "threshold": 0 }}
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
  onDocumentDeletedWithAuthContext,
...
    OnProjectDeletedAuthV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>>;
...
  const OnProjectDeletedAuthV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>> = onDocumentDeletedWithAuthContext(
    'projects/{projectId}',
    async (event) => {
      try {
        const x1 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
          "userId": event.params.projectId,
          "items": [],
          "payload": event.authType,
          "secret": (event.authId ?? ""),
          "threshold": 0,
        } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
        return x1;
      } catch (e) {
        functions.logger.error('OnProjectDeletedAuthV1x0x0XbQ34Tz4 failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        throw e;
      }
    },
  );
...
      OnProjectDeletedAuthV1x0x0XbQ34Tz4,
```
Imports: import { onDocumentCreated, onDocumentCreatedWithAuthContext, onDocumentDeleted, onDocumentDeletedWithAuthContext, onDocumentUpdatedWithAuthContext, onDocumentWritten, onDocumentWrittenWithAuthContext } from 'firebase-functions/v2/firestore';; import type { CloudFunction, CloudEvent } from 'firebase-functions/v2';; import * as functions from 'firebase-functions';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.14.spec:
```yaml
type: firestoreOnDeletedWithAuthContext
document: projects/{projectId}
parameters:
  - name: projectId
    description: Document path parameter
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.params.projectId, "items": [], "payload": event.authType, "secret":
    default(event.authId, ""), "threshold": 0 }}
```

### transportEvent firebase-functions/rtdbOnWritten
Triggered when data at the configured Realtime Database ref is created, updated, or deleted.

#### Facts
Family: rtdb; built by the agent nilakantha.
The handler input may read the event scope fields: event.id, event.source, event.subject, event.type, event.time, event.firebaseDatabaseHost, event.instance, event.ref, event.location, event.params.*, event.data.before, event.data.after.
Languages: TypeScript.

#### Fields
- spec.type: "rtdbOnWritten", required
- spec.type: required
- spec.name: required
- spec.ref: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.instance: optional
- spec.options.retry: optional

#### What it compiles into
##### transportEvent.firebase-functions.rtdbOnWritten (OnSettingsChanged)
DSL:
```
name: OnSettingsChanged
transport: firebase-functions
spec:
  type: rtdbOnWritten
  ref: users/{userId}/settings
  parameters:
    - name: userId
      description: Ref path parameter
  valueType:
    content:
      application/json:
        schema:
          kind: internal
          schema:
            type: object
            properties:
              theme:
                type: string
              language:
                type: string
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.params.userId, "items": [], "payload": json.marshal(event.data.after),
      "secret": "", "threshold": 0 }}
  options:
    instance: '"my-project-default-rtdb"'
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
import { onValueCreated, onValueDeleted, onValueUpdated, onValueWritten } from 'firebase-functions/v2/database';
...
    OnSettingsChangedV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>>;
...
  check4: z.object({ theme: z.string().optional(), language: z.string().optional() }).strict().nullish(),
  check5: z.object({ text: z.string().optional(), senderId: z.string().optional() }).strict().nullish(),
  check6: z.object({ online: z.boolean().optional(), lastSeen: z.number().optional() }).strict().nullish(),
  check7: z.object({ paymentId: z.string().optional(), amount: z.number().optional() }).strict().nullish(),
...
  const OnSettingsChangedV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>> = onValueWritten(
    { ref: 'users/{userId}/settings', instance: 'my-project-default-rtdb' },
    async (event) => {
      try {
        const x1 = (runtime.validateSchema(
          Validators.check4,
          event.data?.after?.val(),
          'event.data.after',
        ) as { theme?: string; language?: string });
        const x2 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
          "userId": event.params.userId,
          "items": [],
          "payload": ((x1: any): string => x1 == null ? "null" : (x1 === null ? "null" : ("{" + [
            (x1["language"] === undefined ? "" : "\"language\":" + JSON.stringify(x1["language"])),
            (x1["theme"] === undefined ? "" : "\"theme\":" + JSON.stringify(x1["theme"])),
          ].filter((x2: string) => x2 !== "").join(",") + "}")))(((v: any) => (v == null ? v : {
            ...(v['theme'] == null ? {} : { 'theme': v['theme'] }),
            ...(v['language'] == null ? {} : { 'language': v['language'] })
          }))(x1)),
          "secret": "",
          "threshold": 0,
        } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
        return x2;
      } catch (e) {
        functions.logger.error('OnSettingsChangedV1x0x0XbQ34Tz4 failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        throw e;
      }
    },
  );
...
          Validators.check5,
...
          Validators.check6,
...
          Validators.check7,
...
      OnSettingsChangedV1x0x0XbQ34Tz4,
```
Imports: import { onValueCreated, onValueDeleted, onValueUpdated, onValueWritten } from 'firebase-functions/v2/database';; import type { CloudFunction, CloudEvent } from 'firebase-functions/v2';; import * as functions from 'firebase-functions';; import { z } from 'zod';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';; import { runtime } from '../../runtime/index.ts';
Runtime helpers: validateSchema

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

##### 3.6 rtdbOnWritten / rtdbOnUpdated
The same, word for word, as under "The firebase-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.15.spec:
```yaml
type: rtdbOnWritten
ref: users/{userId}/settings
parameters:
  - name: userId
    description: Ref path parameter
valueType:
  content:
    application/json:
      schema:
        kind: internal
        schema:
          type: object
          properties:
            theme:
              type: string
            language:
              type: string
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.params.userId, "items": [], "payload": json.marshal(event.data.after),
    "secret": "", "threshold": 0 }}
options:
  instance: '"my-project-default-rtdb"'
```

### transportEvent firebase-functions/rtdbOnCreated
Triggered when data is written to an empty Realtime Database ref for the first time.

#### Facts
Family: rtdb; built by the agent nilakantha.
The handler input may read the event scope fields: event.id, event.source, event.subject, event.type, event.time, event.firebaseDatabaseHost, event.instance, event.ref, event.location, event.params.*, event.data.
Languages: TypeScript.

#### Fields
- spec.type: "rtdbOnCreated", required
- spec.type: required
- spec.name: required
- spec.ref: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.instance: optional
- spec.options.retry: optional

#### What it compiles into
##### transportEvent.firebase-functions.rtdbOnCreated (OnMessageCreated)
DSL:
```
name: OnMessageCreated
transport: firebase-functions
spec:
  type: rtdbOnCreated
  ref: rooms/{roomId}/messages/{messageId}
  parameters:
    - name: roomId
      description: Ref path parameter
    - name: messageId
      description: Ref path parameter
  valueType:
    content:
      application/json:
        schema:
          kind: internal
          schema:
            type: object
            properties:
              text:
                type: string
              senderId:
                type: string
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.params.roomId, "items": [], "payload": default(event.data.text, ""),
      "secret": "", "threshold": 0 }}
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
import { onValueCreated, onValueDeleted, onValueUpdated, onValueWritten } from 'firebase-functions/v2/database';
...
    OnMessageCreatedV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>>;
...
  check5: z.object({ text: z.string().optional(), senderId: z.string().optional() }).strict().nullish(),
  check6: z.object({ online: z.boolean().optional(), lastSeen: z.number().optional() }).strict().nullish(),
  check7: z.object({ paymentId: z.string().optional(), amount: z.number().optional() }).strict().nullish(),
...
  const OnMessageCreatedV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>> = onValueCreated(
    'rooms/{roomId}/messages/{messageId}',
    async (event) => {
      try {
        const x1 = (runtime.validateSchema(
          Validators.check5,
          event.data?.val(),
          'event.data',
        ) as { text?: string; senderId?: string });
        const x2 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
          "userId": event.params.roomId,
          "items": [],
          "payload": (x1?.text ?? ""),
          "secret": "",
          "threshold": 0,
        } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
        return x2;
      } catch (e) {
        functions.logger.error('OnMessageCreatedV1x0x0XbQ34Tz4 failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        throw e;
      }
    },
  );
...
          Validators.check6,
...
          Validators.check7,
...
      OnMessageCreatedV1x0x0XbQ34Tz4,
```
Imports: import { onValueCreated, onValueDeleted, onValueUpdated, onValueWritten } from 'firebase-functions/v2/database';; import type { CloudFunction, CloudEvent } from 'firebase-functions/v2';; import * as functions from 'firebase-functions';; import { z } from 'zod';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';; import { runtime } from '../../runtime/index.ts';
Runtime helpers: validateSchema

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

##### 3.7 rtdbOnCreated / rtdbOnDeleted
The same, word for word, as under "The firebase-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.16.spec:
```yaml
type: rtdbOnCreated
ref: rooms/{roomId}/messages/{messageId}
parameters:
  - name: roomId
    description: Ref path parameter
  - name: messageId
    description: Ref path parameter
valueType:
  content:
    application/json:
      schema:
        kind: internal
        schema:
          type: object
          properties:
            text:
              type: string
            senderId:
              type: string
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.params.roomId, "items": [], "payload": default(event.data.text, ""),
    "secret": "", "threshold": 0 }}
```

### transportEvent firebase-functions/rtdbOnUpdated
Triggered when data at an existing Realtime Database ref is updated.

#### Facts
The same, word for word, as under "transportEvent firebase-functions/rtdbOnWritten" above.

#### Fields
- spec.type: "rtdbOnUpdated", required
- spec.type: required
- spec.name: required
- spec.ref: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.instance: optional
- spec.options.retry: optional

#### What it compiles into
##### transportEvent.firebase-functions.rtdbOnUpdated (OnPresenceUpdated)
DSL:
```
name: OnPresenceUpdated
transport: firebase-functions
spec:
  type: rtdbOnUpdated
  ref: presence/{userId}
  parameters:
    - name: userId
      description: Ref path parameter
  valueType:
    content:
      application/json:
        schema:
          kind: internal
          schema:
            type: object
            properties:
              online:
                type: boolean
              lastSeen:
                type: number
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.params.userId, "items": [], "payload": json.marshal(event.data.after),
      "secret": "", "threshold": 0 }}
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
import { onValueCreated, onValueDeleted, onValueUpdated, onValueWritten } from 'firebase-functions/v2/database';
...
    OnPresenceUpdatedV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>>;
...
  check6: z.object({ online: z.boolean().optional(), lastSeen: z.number().optional() }).strict().nullish(),
  check7: z.object({ paymentId: z.string().optional(), amount: z.number().optional() }).strict().nullish(),
...
  const OnPresenceUpdatedV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>> = onValueUpdated(
    'presence/{userId}',
    async (event) => {
      try {
        const x1 = (runtime.validateSchema(
          Validators.check6,
          event.data?.after?.val(),
          'event.data.after',
        ) as { online?: boolean; lastSeen?: number });
        const x2 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
          "userId": event.params.userId,
          "items": [],
          "payload": ((x1: any): string => x1 == null ? "null" : (x1 === null ? "null" : ("{" + [
            (x1["lastSeen"] === undefined ? "" : "\"lastSeen\":" + JSON.stringify(x1["lastSeen"])),
            (x1["online"] === undefined ? "" : "\"online\":" + JSON.stringify(x1["online"])),
          ].filter((x2: string) => x2 !== "").join(",") + "}")))(((v: any) => (v == null ? v : {
            ...(v['online'] == null ? {} : { 'online': v['online'] }),
            ...(v['lastSeen'] == null ? {} : { 'lastSeen': v['lastSeen'] })
          }))(x1)),
          "secret": "",
          "threshold": 0,
        } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
        return x2;
      } catch (e) {
        functions.logger.error('OnPresenceUpdatedV1x0x0XbQ34Tz4 failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        throw e;
      }
    },
  );
...
          Validators.check7,
...
      OnPresenceUpdatedV1x0x0XbQ34Tz4,
```
Imports: import { onValueCreated, onValueDeleted, onValueUpdated, onValueWritten } from 'firebase-functions/v2/database';; import type { CloudFunction, CloudEvent } from 'firebase-functions/v2';; import * as functions from 'firebase-functions';; import { z } from 'zod';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';; import { runtime } from '../../runtime/index.ts';
Runtime helpers: validateSchema

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

##### 3.6 rtdbOnWritten / rtdbOnUpdated
The same, word for word, as under "The firebase-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.18.spec:
```yaml
type: rtdbOnUpdated
ref: presence/{userId}
parameters:
  - name: userId
    description: Ref path parameter
valueType:
  content:
    application/json:
      schema:
        kind: internal
        schema:
          type: object
          properties:
            online:
              type: boolean
            lastSeen:
              type: number
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.params.userId, "items": [], "payload": json.marshal(event.data.after),
    "secret": "", "threshold": 0 }}
```

### transportEvent firebase-functions/rtdbOnDeleted
Triggered when data is deleted from a Realtime Database ref.

#### Facts
The same, word for word, as under "transportEvent firebase-functions/rtdbOnCreated" above.

#### Fields
- spec.type: "rtdbOnDeleted", required
- spec.type: required
- spec.name: required
- spec.ref: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.instance: optional
- spec.options.retry: optional

#### What it compiles into
##### transportEvent.firebase-functions.rtdbOnDeleted (OnSessionExpired)
DSL:
```
name: OnSessionExpired
transport: firebase-functions
spec:
  type: rtdbOnDeleted
  ref: sessions/{sessionId}
  parameters:
    - name: sessionId
      description: Ref path parameter
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.params.sessionId, "items": [], "payload": "", "secret": "", "threshold": 0
      }}
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
import { onValueCreated, onValueDeleted, onValueUpdated, onValueWritten } from 'firebase-functions/v2/database';
...
    OnSessionExpiredV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>>;
...
  const OnSessionExpiredV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>> = onValueDeleted(
    'sessions/{sessionId}',
    async (event) => {
      try {
        const x1 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
          "userId": event.params.sessionId,
          "items": [],
          "payload": "",
          "secret": "",
          "threshold": 0,
        } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
        return x1;
      } catch (e) {
        functions.logger.error('OnSessionExpiredV1x0x0XbQ34Tz4 failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        throw e;
      }
    },
  );
...
      OnSessionExpiredV1x0x0XbQ34Tz4,
```
Imports: import { onValueCreated, onValueDeleted, onValueUpdated, onValueWritten } from 'firebase-functions/v2/database';; import type { CloudFunction, CloudEvent } from 'firebase-functions/v2';; import * as functions from 'firebase-functions';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

##### 3.7 rtdbOnCreated / rtdbOnDeleted
The same, word for word, as under "The firebase-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.17.spec:
```yaml
type: rtdbOnDeleted
ref: sessions/{sessionId}
parameters:
  - name: sessionId
    description: Ref path parameter
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.params.sessionId, "items": [], "payload": "", "secret": "", "threshold": 0
    }}
```

### transportEvent firebase-functions/pubsubOnMessagePublished
Triggered when a message is published to the configured Cloud Pub/Sub topic.

#### Facts
Family: pubsub; built by the agent jyesthadeva.
The handler input may read the event scope fields: event.id, event.source, event.subject, event.type, event.time, event.data.message.messageId, event.data.message.publishTime, event.data.message.data, event.data.message.attributes, event.data.message.orderingKey, event.data.message.json, event.data.subscription.
Languages: TypeScript.

#### Fields
- spec.type: "pubsubOnMessagePublished", required
- spec.type: required
- spec.name: required
- spec.topic: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.retry: optional

#### What it compiles into
##### transportEvent.firebase-functions.pubsubOnMessagePublished (OnOrderCreated)
DSL:
```
name: OnOrderCreated
transport: firebase-functions
spec:
  type: pubsubOnMessagePublished
  topic: orders
  messageType:
    content:
      application/json:
        schema:
          kind: internal
          schema:
            type: object
            properties:
              orderId:
                type: string
              amount:
                type: number
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": default(event.data.message.json.orderId, ""), "items": [], "payload":
      json.marshal(event.data.message.json), "secret": "", "threshold":
      int(event.data.message.json.amount) }}
  options:
    retry: '"true"'
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
    OnOrderCreatedV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>>;
...
  const OnOrderCreatedV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>> = onMessagePublished(
    { topic: 'orders', retry: true },
    async (event) => {
      try {
        let x1: any;
        try {
          x1 = event.data.message.json;
        } catch (e) {
          functions.logger.error('OnOrderCreatedV1x0x0XbQ34Tz4 received a payload that is not JSON', {
            message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          });
          return;
        }
        const x2 = z.object({ orderId: z.string().optional(), amount: z.number().optional() }).strict().safeParse(x1);
        if (!x2.success) {
          functions.logger.error('Payload validation failed', { error: x2.error });
          return;
        }
        const x3 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
          "userId": (x2.data.orderId ?? ""),
          "items": [],
          "payload": ((x1: any): string => ("{" + [
            (x1["amount"] === undefined ? "" : "\"amount\":" + JSON.stringify(x1["amount"])),
            (x1["orderId"] === undefined ? "" : "\"orderId\":" + JSON.stringify(x1["orderId"])),
          ].filter((x2: string) => x2 !== "").join(",") + "}"))(((v: any) => (v == null ? v : {
            ...(v['orderId'] == null ? {} : { 'orderId': v['orderId'] }),
            ...(v['amount'] == null ? {} : { 'amount': v['amount'] })
          }))(x2.data)),
          "secret": "",
          "threshold": runtime.intFromDouble((x2.data.amount ?? 0)),
        } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
        return x3;
      } catch (e) {
        functions.logger.error('OnOrderCreatedV1x0x0XbQ34Tz4 failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        throw e;
      }
    },
  );
...
      OnOrderCreatedV1x0x0XbQ34Tz4,
```
Imports: import { onMessagePublished } from 'firebase-functions/v2/pubsub';; import type { CloudFunction, CloudEvent } from 'firebase-functions/v2';; import * as functions from 'firebase-functions';; import { z } from 'zod';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';; import { runtime } from '../../runtime/index.ts';
Runtime helpers: intFromDouble

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

##### 3.8 pubsubOnMessagePublished
The same, word for word, as under "The firebase-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.21.spec:
```yaml
type: pubsubOnMessagePublished
topic: raw-events
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.data.message.messageId, "items": [], "payload":
    b64.decode(event.data.message.data), "secret": "", "threshold": 0 }}
options:
  region: '"europe-west1"'
  memory: '"512MiB"'
  retry: '"true"'
```

### transportEvent firebase-functions/schedulerOnSchedule
Triggered on the configured cron schedule via Cloud Scheduler.

#### Facts
Family: scheduler; built by the agent jyesthadeva.
The handler input may read the event scope fields: event.jobName, event.scheduleTime.
Languages: TypeScript.

#### Fields
- spec.type: "schedulerOnSchedule", required
- spec.type: required
- spec.name: required
- spec.schedule: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.timeZone: optional
- spec.options.retryCount: optional
- spec.options.maxRetrySeconds: optional
- spec.options.minBackoffSeconds: optional
- spec.options.maxBackoffSeconds: optional
- spec.options.maxDoublings: optional

#### What it compiles into
##### transportEvent.firebase-functions.schedulerOnSchedule (DailyCleanup)
DSL:
```
name: DailyCleanup
transport: firebase-functions
spec:
  type: schedulerOnSchedule
  schedule: 0 2 * * *
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": default(event.jobName, ""), "items": [], "payload": event.scheduleTime,
      "secret": "", "threshold": 0 }}
  options:
    timeZone: '"America/New_York"'
    retryCount: '"3"'
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
    DailyCleanupV1x0x0XbQ34Tz4: HttpsFunction;
...
  const DailyCleanupV1x0x0XbQ34Tz4: HttpsFunction = onSchedule(
    { schedule: '0 2 * * *', timeZone: 'America/New_York', retryCount: 3 },
    async (event) => {
      try {
        await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
          "userId": (event.jobName ?? ""),
          "items": [],
          "payload": event.scheduleTime,
          "secret": "",
          "threshold": 0,
        } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
      } catch (e) {
        functions.logger.error('DailyCleanupV1x0x0XbQ34Tz4 failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        throw e;
      }
    },
  );
...
      DailyCleanupV1x0x0XbQ34Tz4,
```
Imports: import { onSchedule } from 'firebase-functions/v2/scheduler';; import type { HttpsFunction } from 'firebase-functions/v2/https';; import * as functions from 'firebase-functions';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

##### 3.9 schedulerOnSchedule
The same, word for word, as under "The firebase-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/firebase-functions/Jt75skfr-XRIxumRbrMsJ.yaml at AppleFunctions.paths.2.spec:
```yaml
type: schedulerOnSchedule
schedule: 0 0 1 * *
handler:
  call: 6nY9PXm9gFKGsuAjoZ_mw.yaml#/TriggerParseAppleSitemapsMonthly
  input: ${void}
options:
  timeZone: '"UTC"'
```

### transportEvent firebase-functions/tasksOnTaskDispatched
Triggered when a Cloud Tasks task is dispatched to the function queue; exposes task data and auth context via request.*.

#### Facts
Family: tasks; built by the agent pingala.
The handler input may read the event scope fields: request.data, request.auth.uid, request.auth.token, request.auth.rawToken, request.queueName, request.id, request.retryCount, request.executionCount, request.scheduledTime, request.previousResponse, request.retryReason, request.headers.
Languages: TypeScript.

#### Fields
- spec.type: "tasksOnTaskDispatched", required
- spec.type: required
- spec.name: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.invoker: optional
- spec.options.retryConfig: optional
- spec.options.rateLimits: optional
- spec.options.retry: optional

#### What it compiles into
##### transportEvent.firebase-functions.tasksOnTaskDispatched (ProcessOrder)
DSL:
```
name: ProcessOrder
transport: firebase-functions
spec:
  type: tasksOnTaskDispatched
  dataType:
    content:
      application/json:
        schema:
          kind: internal
          schema:
            type: object
            properties:
              orderId:
                type: string
              amount:
                type: number
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": default(request.auth.uid, ""), "items": [], "payload":
      json.marshal(request.data), "secret": default(request.auth.rawToken, ""), "threshold":
      int(request.data.amount) }}
  options:
    invoker: '"private"'
    retryConfig:
      maxAttempts: '"5"'
      maxRetrySeconds: '"3600"'
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
    ProcessOrderV1x0x0XbQ34Tz4: HttpsFunction;
...
  const ProcessOrderV1x0x0XbQ34Tz4: HttpsFunction = onTaskDispatched({
    invoker: 'private',
    retryConfig: {
      maxAttempts: 5,
      maxRetrySeconds: 3600,
    },
  }, async (request) => {
    try {
      const x1 = z.object({ orderId: z.string().optional(), amount: z.number().optional() })
        .strict()
        .safeParse(request.data);
      if (!x1.success) {
        throw new functions.https.HttpsError('invalid-argument', String(x1.error), { code: 'VALIDATION_FAILED' });
      }
      await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
        "userId": (request.auth?.uid ?? ""),
        "items": [],
        "payload": ((x1: any): string => ("{" + [
          (x1["amount"] === undefined ? "" : "\"amount\":" + JSON.stringify(x1["amount"])),
          (x1["orderId"] === undefined ? "" : "\"orderId\":" + JSON.stringify(x1["orderId"])),
        ].filter((x2: string) => x2 !== "").join(",") + "}"))(((v: any) => (v == null ? v : {
          ...(v['orderId'] == null ? {} : { 'orderId': v['orderId'] }),
          ...(v['amount'] == null ? {} : { 'amount': v['amount'] })
        }))(request.data)),
        "secret": (request.auth?.rawToken ?? ""),
        "threshold": runtime.intFromDouble((request.data.amount ?? 0)),
      } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
    } catch (e) {
      if (e instanceof functions.https.HttpsError) {
        throw e;
      }
      const x1: Record<
        string,
        | 'unauthenticated'
        | 'permission-denied'
        | 'invalid-argument'
        | 'not-found'
        | 'internal'
        | 'failed-precondition'
        | 'out-of-range'
        | 'already-exists'
        | 'resource-exhausted'
        | 'cancelled'
        | 'data-loss'
        | 'unknown'
        | 'unavailable'
        | 'deadline-exceeded'
        | 'aborted'
      > = {
        'AUTH_REQUIRED': 'unauthenticated',
        'FORBIDDEN': 'permission-denied',
        'VALIDATION_FAILED': 'invalid-argument',
        'NOT_FOUND': 'not-found',
        'INTERNAL_ERROR': 'internal',
        'UNSUPPORTED_MEDIA_TYPE': 'invalid-argument',
        'UTF8_DECODE_FAILED': 'invalid-argument',
        'BASE64_DECODE_FAILED': 'invalid-argument',
        'HEX_DECODE_FAILED': 'invalid-argument',
        'URL_DECODE_FAILED': 'invalid-argument',
        'ENUM_VALUE_NOT_A_MEMBER': 'invalid-argument',
        'JSON_PARSE_FAILED': 'invalid-argument',
        'DECIMAL_PARSE_FAILED': 'invalid-argument',
        'DURATION_PARSE_FAILED': 'invalid-argument',
        'TIME_PARSE_FAILED': 'invalid-argument',
        'invalid-argument': 'invalid-argument',
        'failed-precondition': 'failed-precondition',
        'out-of-range': 'out-of-range',
        'unauthenticated': 'unauthenticated',
        'permission-denied': 'permission-denied',
        'not-found': 'not-found',
        'already-exists': 'already-exists',
        'resource-exhausted': 'resource-exhausted',
        'cancelled': 'cancelled',
        'data-loss': 'data-loss',
        'unknown': 'unknown',
        'internal': 'internal',
        'unavailable': 'unavailable',
        'deadline-exceeded': 'deadline-exceeded',
        'aborted': 'aborted',
      };
      const x2 = e as { name?: unknown; code?: unknown; payload?: unknown };
      const x3 =
        x2.name === 'DslError' && typeof x2.code === 'string'
          ? x2.code
          : (transportErrorCode(e) ?? 'INTERNAL_ERROR');
      let x4 = x3;
      if (x2.name === 'DslError' && typeof x2.payload === 'string' && x2.payload !== '') {
        x4 = x2.payload;
      }
      functions.logger.error('ProcessOrderV1x0x0XbQ34Tz4 failed', {
        code: x3,
        message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
        stack: e instanceof Error ? e.stack : undefined,
      });
      throw new functions.https.HttpsError(x1[x3] ?? 'internal', x4, { code: x3 });
    }
  });
...
      ProcessOrderV1x0x0XbQ34Tz4,
```
Imports: import { onTaskDispatched } from 'firebase-functions/v2/tasks';; import type { HttpsFunction } from 'firebase-functions/v2/https';; import * as functions from 'firebase-functions';; import { z } from 'zod';; import { transportErrorCode } from '@primegraph/core';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';; import { runtime } from '../../runtime/index.ts';
Runtime helpers: intFromDouble

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

##### 3.10 tasksOnTaskDispatched
The same, word for word, as under "The firebase-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/onboarding/backend/firebase-functions/NTkxUis5li0svjzkpekir.yaml at AppleTasksFunctions.paths.0.spec:
```yaml
type: tasksOnTaskDispatched
handler:
  call: '#/ParseAppleSitemaps'
  input: ${void}
options:
  retryConfig:
    maxAttempts: '"3"'
  rateLimits:
    maxConcurrentDispatches: '"1"'
```

### transportEvent firebase-functions/eventarcOnCustomEventPublished
Triggered when a custom CloudEvent matching the configured eventType is published to Eventarc.

#### Facts
Family: eventarc; built by the agent jyesthadeva.
The handler input may read the event scope fields: event.id, event.source, event.subject, event.type, event.time, event.data.
Languages: TypeScript.

#### Fields
- spec.type: "eventarcOnCustomEventPublished", required
- spec.type: required
- spec.name: required
- spec.eventType: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.channel: optional
- spec.options.retry: optional

#### What it compiles into
##### transportEvent.firebase-functions.eventarcOnCustomEventPublished (OnOrderProcessed)
DSL:
```
name: OnOrderProcessed
transport: firebase-functions
spec:
  type: eventarcOnCustomEventPublished
  eventType: com.myapp.order.processed
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.id, "items": [], "payload": json.marshal(event.data), "secret":
      event.source, "threshold": 0 }}
  options:
    channel: '"locations/us-central1/channels/my-channel"'
    retry: '"true"'
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
    OnOrderProcessedV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>>;
...
  const OnOrderProcessedV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>> = onCustomEventPublished(
    { eventType: 'com.myapp.order.processed', channel: 'locations/us-central1/channels/my-channel', retry: true },
    async (event) => {
      try {
        const x1 = (event.data as { [key: string]: any });
        const x2 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
          "userId": event.id,
          "items": [],
          "payload": (JSON.stringify(x1, runtime.jsonKeyOrder) ?? "null"),
          "secret": event.source,
          "threshold": 0,
        } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
        return x2;
      } catch (e) {
        functions.logger.error('OnOrderProcessedV1x0x0XbQ34Tz4 failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        throw e;
      }
    },
  );
...
      OnOrderProcessedV1x0x0XbQ34Tz4,
```
Imports: import { onCustomEventPublished } from 'firebase-functions/v2/eventarc';; import type { CloudFunction, CloudEvent } from 'firebase-functions/v2';; import * as functions from 'firebase-functions';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';; import { runtime } from '../../runtime/index.ts';
Runtime helpers: jsonKeyOrder

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

##### 3.12 eventarcOnCustomEventPublished
The same, word for word, as under "The firebase-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.34.spec:
```yaml
type: eventarcOnCustomEventPublished
eventType: com.myapp.inventory.updated
filters:
  warehouse: us-east
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.id, "items": [], "payload": event.type, "secret": event.time, "threshold": 0
    }}
options:
  region: '"us-central1"'
```

### transportEvent firebase-functions/remoteConfigOnConfigUpdated
Triggered when a Firebase Remote Config template is published or rolled back.

#### Facts
Family: remote; built by the agent baudhayana.
The handler input may read the event scope fields: event.data.versionNumber, event.data.updateTime, event.data.updateUser.name, event.data.updateUser.email, event.data.updateUser.imageUrl, event.data.description, event.data.updateOrigin, event.data.updateType, event.data.rollbackSource.
Languages: TypeScript.

#### Fields
- spec.type: "remoteConfigOnConfigUpdated", required
- spec.type: required
- spec.name: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.retry: optional

#### What it compiles into
##### transportEvent.firebase-functions.remoteConfigOnConfigUpdated (OnConfigChanged)
DSL:
```
name: OnConfigChanged
transport: firebase-functions
spec:
  type: remoteConfigOnConfigUpdated
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": default(event.data.updateUser.email, ""), "items": [], "payload":
      default(event.data.description, ""), "secret": default(event.data.updateOrigin, ""),
      "threshold": int(event.data.versionNumber) }}
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
    OnConfigChangedV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>>;
...
  const OnConfigChangedV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>> = onConfigUpdated(async (event) => {
    try {
      const x1 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
        "userId": (event.data.updateUser?.email ?? ""),
        "items": [],
        "payload": (event.data.description ?? ""),
        "secret": (event.data.updateOrigin ?? ""),
        "threshold": runtime.intFromDouble((event.data.versionNumber ?? 0)),
      } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
      return x1;
    } catch (e) {
      functions.logger.error('OnConfigChangedV1x0x0XbQ34Tz4 failed', {
        code: (e as { code?: unknown }).code,
        message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
        stack: e instanceof Error ? e.stack : undefined,
      });
      throw e;
    }
  });
...
      OnConfigChangedV1x0x0XbQ34Tz4,
```
Imports: import { onConfigUpdated } from 'firebase-functions/v2/remoteConfig';; import type { CloudFunction, CloudEvent } from 'firebase-functions/v2';; import * as functions from 'firebase-functions';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';; import { runtime } from '../../runtime/index.ts';
Runtime helpers: intFromDouble

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

##### 3.13 remoteConfigOnConfigUpdated
The same, word for word, as under "The firebase-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.35.spec:
```yaml
type: remoteConfigOnConfigUpdated
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": default(event.data.updateUser.email, ""), "items": [], "payload":
    default(event.data.description, ""), "secret": default(event.data.updateOrigin, ""),
    "threshold": int(event.data.versionNumber) }}
```

### transportEvent firebase-functions/identityBeforeUserCreated
Blocking trigger fired before a new Firebase Auth user is created; can modify or reject the registration.

#### Facts
Family: identity; built by the agent narayana.
The handler input may read the event scope fields: event.locale, event.ipAddress, event.userAgent, event.timestamp, event.eventId, event.eventType, event.additionalUserInfo.providerId, event.additionalUserInfo.profile, event.additionalUserInfo.username, event.additionalUserInfo.isNewUser, event.additionalUserInfo.recaptchaScore, event.credential.providerId, event.credential.signInMethod, event.credential.claims, event.credential.idToken, event.credential.accessToken, event.credential.refreshToken, event.data.uid, event.data.email, event.data.emailVerified, event.data.displayName, event.data.photoURL, event.data.phoneNumber, event.data.disabled, event.data.metadata, event.data.providerData, event.data.customClaims, event.data.tenantId.
Languages: TypeScript.

#### Fields
- spec.type: "identityBeforeUserCreated", required
- spec.type: required
- spec.name: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.idToken: optional
- spec.options.accessToken: optional
- spec.options.refreshToken: optional

#### What it compiles into
##### transportEvent.firebase-functions.identityBeforeUserCreated (ValidateNewUser)
DSL:
```
name: ValidateNewUser
transport: firebase-functions
spec:
  type: identityBeforeUserCreated
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.data.uid, "items": [], "payload": json.marshal(default(event.data.email,
      "")), "secret": event.ipAddress, "threshold": 0 }}
  options:
    timeoutSeconds: '7'
    idToken: '"true"'
    accessToken: '"true"'
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
  beforeUserCreated,
...
    ValidateNewUserV1x0x0XbQ34Tz4: ReturnType<typeof beforeUserCreated>;
...
  const ValidateNewUserV1x0x0XbQ34Tz4: ReturnType<typeof beforeUserCreated> = beforeUserCreated(
    { timeoutSeconds: 7, idToken: true, accessToken: true },
    async (event) => {
      try {
        const x1 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
          "userId": event.data?.uid,
          "items": [],
          "payload": JSON.stringify((event.data?.email ?? "")),
          "secret": event.ipAddress,
          "threshold": 0,
        } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
        return x1;
      } catch (e) {
        functions.logger.error('ValidateNewUserV1x0x0XbQ34Tz4 failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        throw e;
      }
    },
  );
...
      ValidateNewUserV1x0x0XbQ34Tz4,
```
Imports: import { beforeEmailSent, beforeSmsSent, beforeUserCreated, beforeUserSignedIn, onUserCreated, onUserDeleted } from 'firebase-functions/v2/identity';; import * as functions from 'firebase-functions';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

##### 3.11 identityBeforeUserCreated / identityBeforeUserSignedIn / identityBeforeEmailSent / identityBeforeSmsSent
The same, word for word, as under "The firebase-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.28.spec:
```yaml
type: identityBeforeUserCreated
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.data.uid, "items": [], "payload": json.marshal(default(event.data.email,
    "")), "secret": event.ipAddress, "threshold": 0 }}
options:
  timeoutSeconds: '7'
  idToken: '"true"'
  accessToken: '"true"'
```

### transportEvent firebase-functions/identityBeforeUserSignedIn
Blocking trigger fired before an existing Firebase Auth user signs in; can modify or block the sign-in.

#### Facts
The same, word for word, as under "transportEvent firebase-functions/identityBeforeUserCreated" above.

#### Fields
- spec.type: "identityBeforeUserSignedIn", required
- spec.type: required
- spec.name: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.idToken: optional
- spec.options.accessToken: optional
- spec.options.refreshToken: optional

#### What it compiles into
##### transportEvent.firebase-functions.identityBeforeUserSignedIn (EnrichSignIn)
DSL:
```
name: EnrichSignIn
transport: firebase-functions
spec:
  type: identityBeforeUserSignedIn
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.data.uid, "items": [], "payload": json.marshal(default(event.data.email,
      "")), "secret": default(event.credential.providerId, ""), "threshold": 0 }}
  options:
    timeoutSeconds: '7'
    idToken: '"true"'
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
  beforeUserSignedIn,
...
    EnrichSignInV1x0x0XbQ34Tz4: ReturnType<typeof beforeUserSignedIn>;
...
  const EnrichSignInV1x0x0XbQ34Tz4: ReturnType<typeof beforeUserSignedIn> = beforeUserSignedIn(
    { timeoutSeconds: 7, idToken: true },
    async (event) => {
      try {
        const x1 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
          "userId": event.data?.uid,
          "items": [],
          "payload": JSON.stringify((event.data?.email ?? "")),
          "secret": (event.credential?.providerId ?? ""),
          "threshold": 0,
        } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
        return x1;
      } catch (e) {
        functions.logger.error('EnrichSignInV1x0x0XbQ34Tz4 failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        throw e;
      }
    },
  );
...
      EnrichSignInV1x0x0XbQ34Tz4,
```
Imports: import { beforeEmailSent, beforeSmsSent, beforeUserCreated, beforeUserSignedIn, onUserCreated, onUserDeleted } from 'firebase-functions/v2/identity';; import * as functions from 'firebase-functions';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

##### 3.11 identityBeforeUserCreated / identityBeforeUserSignedIn / identityBeforeEmailSent / identityBeforeSmsSent
The same, word for word, as under "The firebase-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.29.spec:
```yaml
type: identityBeforeUserSignedIn
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.data.uid, "items": [], "payload": json.marshal(default(event.data.email,
    "")), "secret": default(event.credential.providerId, ""), "threshold": 0 }}
options:
  timeoutSeconds: '7'
  idToken: '"true"'
```

### transportEvent firebase-functions/identityBeforeEmailSent
Blocking trigger fired before Firebase Auth sends an outgoing email; can modify or suppress the email.

#### Facts
Family: identity; built by the agent narayana.
The handler input may read the event scope fields: event.locale, event.ipAddress, event.userAgent, event.timestamp, event.eventId, event.eventType, event.data.uid, event.data.email, event.data.emailVerified, event.data.displayName, event.data.photoURL, event.data.phoneNumber, event.data.disabled, event.data.metadata, event.data.providerData, event.data.customClaims, event.data.tenantId, event.emailType.
Languages: TypeScript.

#### Fields
- spec.type: "identityBeforeEmailSent", required
- spec.type: required
- spec.name: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional

#### What it compiles into
##### transportEvent.firebase-functions.identityBeforeEmailSent (FilterOutgoingEmail)
DSL:
```
name: FilterOutgoingEmail
transport: firebase-functions
spec:
  type: identityBeforeEmailSent
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": default(event.data.uid, ""), "items": [], "payload":
      json.marshal(default(event.data.email, "")), "secret": default(event.emailType,
      "EMAIL_SIGN_IN"), "threshold": 0 }}
  options:
    timeoutSeconds: '7'
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
  beforeEmailSent,
...
    FilterOutgoingEmailV1x0x0XbQ34Tz4: ReturnType<typeof beforeEmailSent>;
...
  const FilterOutgoingEmailV1x0x0XbQ34Tz4: ReturnType<typeof beforeEmailSent> = beforeEmailSent(
    { timeoutSeconds: 7 },
    async (event) => {
      try {
        const x1 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
          "userId": (event.data?.uid ?? ""),
          "items": [],
          "payload": JSON.stringify((event.data?.email ?? "")),
          "secret": (event.emailType ?? "EMAIL_SIGN_IN"),
          "threshold": 0,
        } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
        return x1;
      } catch (e) {
        functions.logger.error('FilterOutgoingEmailV1x0x0XbQ34Tz4 failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        throw e;
      }
    },
  );
...
      FilterOutgoingEmailV1x0x0XbQ34Tz4,
```
Imports: import { beforeEmailSent, beforeSmsSent, beforeUserCreated, beforeUserSignedIn, onUserCreated, onUserDeleted } from 'firebase-functions/v2/identity';; import * as functions from 'firebase-functions';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

##### 3.11 identityBeforeUserCreated / identityBeforeUserSignedIn / identityBeforeEmailSent / identityBeforeSmsSent
The same, word for word, as under "The firebase-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.30.spec:
```yaml
type: identityBeforeEmailSent
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": default(event.data.uid, ""), "items": [], "payload":
    json.marshal(default(event.data.email, "")), "secret": default(event.emailType,
    "EMAIL_SIGN_IN"), "threshold": 0 }}
options:
  timeoutSeconds: '7'
```

### transportEvent firebase-functions/identityBeforeSmsSent
Blocking trigger fired before Firebase Auth sends an outgoing SMS; can modify or suppress the message.

#### Facts
Family: identity; built by the agent narayana.
The handler input may read the event scope fields: event.locale, event.ipAddress, event.userAgent, event.timestamp, event.eventId, event.eventType, event.data.uid, event.data.email, event.data.emailVerified, event.data.displayName, event.data.photoURL, event.data.phoneNumber, event.data.disabled, event.data.metadata, event.data.providerData, event.data.customClaims, event.data.tenantId, event.smsType.
Languages: TypeScript.

#### Fields
- spec.type: "identityBeforeSmsSent", required
- spec.type: required
- spec.name: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional

#### What it compiles into
##### transportEvent.firebase-functions.identityBeforeSmsSent (FilterOutgoingSms)
DSL:
```
name: FilterOutgoingSms
transport: firebase-functions
spec:
  type: identityBeforeSmsSent
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": default(event.data.uid, ""), "items": [], "payload":
      json.marshal(default(event.data.phoneNumber, "")), "secret": default(event.smsType,
      "SIGN_IN_OR_SIGN_UP"), "threshold": 0 }}
  options:
    timeoutSeconds: '7'
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
  beforeSmsSent,
...
    FilterOutgoingSmsV1x0x0XbQ34Tz4: ReturnType<typeof beforeSmsSent>;
...
  const FilterOutgoingSmsV1x0x0XbQ34Tz4: ReturnType<typeof beforeSmsSent> = beforeSmsSent(
    { timeoutSeconds: 7 },
    async (event) => {
      try {
        const x1 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
          "userId": (event.data?.uid ?? ""),
          "items": [],
          "payload": JSON.stringify((event.data?.phoneNumber ?? "")),
          "secret": (event.smsType ?? "SIGN_IN_OR_SIGN_UP"),
          "threshold": 0,
        } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
        return x1;
      } catch (e) {
        functions.logger.error('FilterOutgoingSmsV1x0x0XbQ34Tz4 failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        throw e;
      }
    },
  );
...
      FilterOutgoingSmsV1x0x0XbQ34Tz4,
```
Imports: import { beforeEmailSent, beforeSmsSent, beforeUserCreated, beforeUserSignedIn, onUserCreated, onUserDeleted } from 'firebase-functions/v2/identity';; import * as functions from 'firebase-functions';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

##### 3.11 identityBeforeUserCreated / identityBeforeUserSignedIn / identityBeforeEmailSent / identityBeforeSmsSent
The same, word for word, as under "The firebase-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.31.spec:
```yaml
type: identityBeforeSmsSent
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": default(event.data.uid, ""), "items": [], "payload":
    json.marshal(default(event.data.phoneNumber, "")), "secret": default(event.smsType,
    "SIGN_IN_OR_SIGN_UP"), "threshold": 0 }}
options:
  timeoutSeconds: '7'
```

### transportEvent firebase-functions/storageOnObjectFinalized
Triggered when a Cloud Storage object is created or overwritten in the bucket (the default bucket unless bucket is set).

#### Facts
Family: storage; built by the agent baudhayana.
The handler input may read the event scope fields: event.id, event.source, event.subject, event.type, event.time, event.bucket, event.data.name, event.data.bucket, event.data.contentType, event.data.size, event.data.generation, event.data.metageneration, event.data.storageClass, event.data.metadata, event.data.md5Hash, event.data.etag.
Languages: TypeScript.

#### Fields
- spec.type: "storageOnObjectFinalized", required
- spec.type: required
- spec.name: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.retry: optional

#### What it compiles into
##### transportEvent.firebase-functions.storageOnObjectFinalized (OnUploadFinalized)
DSL:
```
name: OnUploadFinalized
transport: firebase-functions
spec:
  type: storageOnObjectFinalized
  bucket: showcase-uploads
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.data.name, "items": [], "payload": event.bucket, "secret":
      default(event.data.contentType, ""), "threshold": int(event.data.size) }}
  options:
    region: '"us-central1"'
    retry: 'true'
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
import {
  onObjectArchived,
  onObjectDeleted,
  onObjectFinalized,
  onObjectMetadataUpdated,
} from 'firebase-functions/v2/storage';
...
    OnUploadFinalizedV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>>;
...
  const OnUploadFinalizedV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>> = onObjectFinalized(
    { bucket: 'showcase-uploads', region: 'us-central1', retry: true },
    async (event) => {
      try {
        const x1 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
          "userId": event.data.name,
          "items": [],
          "payload": event.bucket,
          "secret": (event.data.contentType ?? ""),
          "threshold": runtime.intFromDouble(event.data.size),
        } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
        return x1;
      } catch (e) {
        functions.logger.error('OnUploadFinalizedV1x0x0XbQ34Tz4 failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        throw e;
      }
    },
  );
...
      OnUploadFinalizedV1x0x0XbQ34Tz4,
```
Imports: import { onObjectArchived, onObjectDeleted, onObjectFinalized, onObjectMetadataUpdated } from 'firebase-functions/v2/storage';; import type { CloudFunction, CloudEvent } from 'firebase-functions/v2';; import * as functions from 'firebase-functions';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';; import { runtime } from '../../runtime/index.ts';
Runtime helpers: intFromDouble

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

##### 3.14 storageOnObjectFinalized / storageOnObjectDeleted / storageOnObjectArchived / storageOnObjectMetadataUpdated
The same, word for word, as under "The firebase-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.37.spec:
```yaml
type: storageOnObjectFinalized
bucket: showcase-uploads
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.data.name, "items": [], "payload": event.bucket, "secret":
    default(event.data.contentType, ""), "threshold": int(event.data.size) }}
options:
  region: '"us-central1"'
  retry: 'true'
```

### transportEvent firebase-functions/storageOnObjectDeleted
Triggered when a Cloud Storage object is permanently deleted, or overwritten in a bucket without versioning.

#### Facts
The same, word for word, as under "transportEvent firebase-functions/storageOnObjectFinalized" above.

#### Fields
- spec.type: "storageOnObjectDeleted", required
- spec.type: required
- spec.name: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.retry: optional

#### What it compiles into
##### transportEvent.firebase-functions.storageOnObjectDeleted (OnUploadDeleted)
DSL:
```
name: OnUploadDeleted
transport: firebase-functions
spec:
  type: storageOnObjectDeleted
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.data.name, "items": [], "payload": event.data.storageClass, "secret":
      default(event.data.md5Hash, ""), "threshold": int(event.data.generation) }}
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
import {
  onObjectArchived,
  onObjectDeleted,
  onObjectFinalized,
  onObjectMetadataUpdated,
} from 'firebase-functions/v2/storage';
...
    OnUploadDeletedV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>>;
...
  const OnUploadDeletedV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>> = onObjectDeleted(async (event) => {
    try {
      const x1 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
        "userId": event.data.name,
        "items": [],
        "payload": event.data.storageClass,
        "secret": (event.data.md5Hash ?? ""),
        "threshold": runtime.intFromDouble(event.data.generation),
      } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
      return x1;
    } catch (e) {
      functions.logger.error('OnUploadDeletedV1x0x0XbQ34Tz4 failed', {
        code: (e as { code?: unknown }).code,
        message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
        stack: e instanceof Error ? e.stack : undefined,
      });
      throw e;
    }
  });
...
      OnUploadDeletedV1x0x0XbQ34Tz4,
```
Imports: import { onObjectArchived, onObjectDeleted, onObjectFinalized, onObjectMetadataUpdated } from 'firebase-functions/v2/storage';; import type { CloudFunction, CloudEvent } from 'firebase-functions/v2';; import * as functions from 'firebase-functions';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';; import { runtime } from '../../runtime/index.ts';
Runtime helpers: intFromDouble

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

##### 3.14 storageOnObjectFinalized / storageOnObjectDeleted / storageOnObjectArchived / storageOnObjectMetadataUpdated
The same, word for word, as under "The firebase-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.38.spec:
```yaml
type: storageOnObjectDeleted
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.data.name, "items": [], "payload": event.data.storageClass, "secret":
    default(event.data.md5Hash, ""), "threshold": int(event.data.generation) }}
```

### transportEvent firebase-functions/storageOnObjectArchived
Triggered when the live version of an object becomes noncurrent in a bucket with object versioning.

#### Facts
The same, word for word, as under "transportEvent firebase-functions/storageOnObjectFinalized" above.

#### Fields
- spec.type: "storageOnObjectArchived", required
- spec.type: required
- spec.name: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.retry: optional

#### What it compiles into
##### transportEvent.firebase-functions.storageOnObjectArchived (OnUploadArchived)
DSL:
```
name: OnUploadArchived
transport: firebase-functions
spec:
  type: storageOnObjectArchived
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.data.id, "items": [], "payload": event.data.bucket, "secret":
      default(event.data.etag, ""), "threshold": int(event.data.metageneration) }}
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
import {
  onObjectArchived,
  onObjectDeleted,
  onObjectFinalized,
  onObjectMetadataUpdated,
} from 'firebase-functions/v2/storage';
...
    OnUploadArchivedV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>>;
...
  const OnUploadArchivedV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>> = onObjectArchived(async (event) => {
    try {
      const x1 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
        "userId": event.data.id,
        "items": [],
        "payload": event.data.bucket,
        "secret": (event.data.etag ?? ""),
        "threshold": runtime.intFromDouble(event.data.metageneration),
      } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
      return x1;
    } catch (e) {
      functions.logger.error('OnUploadArchivedV1x0x0XbQ34Tz4 failed', {
        code: (e as { code?: unknown }).code,
        message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
        stack: e instanceof Error ? e.stack : undefined,
      });
      throw e;
    }
  });
...
      OnUploadArchivedV1x0x0XbQ34Tz4,
```
Imports: import { onObjectArchived, onObjectDeleted, onObjectFinalized, onObjectMetadataUpdated } from 'firebase-functions/v2/storage';; import type { CloudFunction, CloudEvent } from 'firebase-functions/v2';; import * as functions from 'firebase-functions';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';; import { runtime } from '../../runtime/index.ts';
Runtime helpers: intFromDouble

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

##### 3.14 storageOnObjectFinalized / storageOnObjectDeleted / storageOnObjectArchived / storageOnObjectMetadataUpdated
The same, word for word, as under "The firebase-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.39.spec:
```yaml
type: storageOnObjectArchived
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.data.id, "items": [], "payload": event.data.bucket, "secret":
    default(event.data.etag, ""), "threshold": int(event.data.metageneration) }}
```

### transportEvent firebase-functions/storageOnObjectMetadataUpdated
Triggered when the metadata of an existing Cloud Storage object changes.

#### Facts
The same, word for word, as under "transportEvent firebase-functions/storageOnObjectFinalized" above.

#### Fields
- spec.type: "storageOnObjectMetadataUpdated", required
- spec.type: required
- spec.name: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.retry: optional

#### What it compiles into
##### transportEvent.firebase-functions.storageOnObjectMetadataUpdated (OnUploadMetadataUpdated)
DSL:
```
name: OnUploadMetadataUpdated
transport: firebase-functions
spec:
  type: storageOnObjectMetadataUpdated
  bucket: showcase-uploads
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.data.name, "items": [], "payload": default(event.data.cacheControl, ""),
      "secret": default(event.data.contentEncoding, ""), "threshold": 0 }}
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
import {
  onObjectArchived,
  onObjectDeleted,
  onObjectFinalized,
  onObjectMetadataUpdated,
} from 'firebase-functions/v2/storage';
...
    OnUploadMetadataUpdatedV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>>;
...
  const OnUploadMetadataUpdatedV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>> = onObjectMetadataUpdated(
    'showcase-uploads',
    async (event) => {
      try {
        const x1 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
          "userId": event.data.name,
          "items": [],
          "payload": (event.data.cacheControl ?? ""),
          "secret": (event.data.contentEncoding ?? ""),
          "threshold": 0,
        } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
        return x1;
      } catch (e) {
        functions.logger.error('OnUploadMetadataUpdatedV1x0x0XbQ34Tz4 failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        throw e;
      }
    },
  );
...
      OnUploadMetadataUpdatedV1x0x0XbQ34Tz4,
```
Imports: import { onObjectArchived, onObjectDeleted, onObjectFinalized, onObjectMetadataUpdated } from 'firebase-functions/v2/storage';; import type { CloudFunction, CloudEvent } from 'firebase-functions/v2';; import * as functions from 'firebase-functions';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

##### 3.14 storageOnObjectFinalized / storageOnObjectDeleted / storageOnObjectArchived / storageOnObjectMetadataUpdated
The same, word for word, as under "The firebase-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.40.spec:
```yaml
type: storageOnObjectMetadataUpdated
bucket: showcase-uploads
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.data.name, "items": [], "payload": default(event.data.cacheControl, ""),
    "secret": default(event.data.contentEncoding, ""), "threshold": 0 }}
```

### transportEvent firebase-functions/alertsAppDistributionOnNewTesterIosDevicePublished
Triggered when an App Distribution tester registers a new iOS device that needs provisioning.

#### Facts
Family: alerts; built by the agent jyesthadeva.
The handler input may read the event scope fields: event.id, event.source, event.subject, event.type, event.time, event.alertType, event.appId, event.data.createTime, event.data.endTime, event.data.payload.testerName, event.data.payload.testerEmail, event.data.payload.testerDeviceModelName, event.data.payload.testerDeviceIdentifier.
Languages: TypeScript.

#### Fields
- spec.type: "alertsAppDistributionOnNewTesterIosDevicePublished", required
- spec.type: required
- spec.name: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.retry: optional
- spec.options.appId: optional

#### What it compiles into
##### transportEvent.firebase-functions.alertsAppDistributionOnNewTesterIosDevicePublished (OnNewTesterDevice)
DSL:
```
name: OnNewTesterDevice
transport: firebase-functions
spec:
  type: alertsAppDistributionOnNewTesterIosDevicePublished
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.data.payload.testerEmail, "items": [{ "name":
      event.data.payload.testerDeviceModelName, "price": 0, "active": true }], "payload":
      event.data.payload.testerDeviceIdentifier, "secret": event.appId, "threshold": 0 }}
  options:
    appId: '"1:1234567890:ios:0a1b2c3d4e5f"'
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
import { onInAppFeedbackPublished, onNewTesterIosDevicePublished } from 'firebase-functions/v2/alerts/appDistribution';
...
    OnNewTesterDeviceV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>>;
...
  const OnNewTesterDeviceV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>> = onNewTesterIosDevicePublished(
    { appId: '1:1234567890:ios:0a1b2c3d4e5f' },
    async (event) => {
      try {
        const x1 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
          "userId": event.data.payload.testerEmail,
          "items": [{ "name": event.data.payload.testerDeviceModelName, "price": 0, "active": true }],
          "payload": event.data.payload.testerDeviceIdentifier,
          "secret": event.appId,
          "threshold": 0,
        } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
        return x1;
      } catch (e) {
        functions.logger.error('OnNewTesterDeviceV1x0x0XbQ34Tz4 failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        throw e;
      }
    },
  );
...
      OnNewTesterDeviceV1x0x0XbQ34Tz4,
```
Imports: import { onInAppFeedbackPublished, onNewTesterIosDevicePublished } from 'firebase-functions/v2/alerts/appDistribution';; import type { CloudFunction, CloudEvent } from 'firebase-functions/v2';; import * as functions from 'firebase-functions';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.41.spec:
```yaml
type: alertsAppDistributionOnNewTesterIosDevicePublished
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.data.payload.testerEmail, "items": [{ "name":
    event.data.payload.testerDeviceModelName, "price": 0, "active": true }], "payload":
    event.data.payload.testerDeviceIdentifier, "secret": event.appId, "threshold": 0 }}
options:
  appId: '"1:1234567890:ios:0a1b2c3d4e5f"'
```

### transportEvent firebase-functions/alertsAppDistributionOnInAppFeedbackPublished
Triggered when an App Distribution tester submits in-app feedback.

#### Facts
Family: alerts; built by the agent jyesthadeva.
The handler input may read the event scope fields: event.id, event.source, event.subject, event.type, event.time, event.alertType, event.appId, event.data.createTime, event.data.endTime, event.data.payload.feedbackReport, event.data.payload.feedbackConsoleUri, event.data.payload.testerName, event.data.payload.testerEmail, event.data.payload.appVersion, event.data.payload.text, event.data.payload.screenshotUri.
Languages: TypeScript.

#### Fields
- spec.type: "alertsAppDistributionOnInAppFeedbackPublished", required
- spec.type: required
- spec.name: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.retry: optional
- spec.options.appId: optional

#### What it compiles into
##### transportEvent.firebase-functions.alertsAppDistributionOnInAppFeedbackPublished (OnInAppFeedback)
DSL:
```
name: OnInAppFeedback
transport: firebase-functions
spec:
  type: alertsAppDistributionOnInAppFeedbackPublished
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.data.payload.testerEmail, "items": [], "payload": event.data.payload.text,
      "secret": default(event.data.payload.screenshotUri, ""), "threshold": 0 }}
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
import { onInAppFeedbackPublished, onNewTesterIosDevicePublished } from 'firebase-functions/v2/alerts/appDistribution';
...
    OnInAppFeedbackV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>>;
...
  const OnInAppFeedbackV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>> = onInAppFeedbackPublished(async (event) => {
    try {
      const x1 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
        "userId": event.data.payload.testerEmail,
        "items": [],
        "payload": event.data.payload.text,
        "secret": (event.data.payload.screenshotUri ?? ""),
        "threshold": 0,
      } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
      return x1;
    } catch (e) {
      functions.logger.error('OnInAppFeedbackV1x0x0XbQ34Tz4 failed', {
        code: (e as { code?: unknown }).code,
        message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
        stack: e instanceof Error ? e.stack : undefined,
      });
      throw e;
    }
  });
...
      OnInAppFeedbackV1x0x0XbQ34Tz4,
```
Imports: import { onInAppFeedbackPublished, onNewTesterIosDevicePublished } from 'firebase-functions/v2/alerts/appDistribution';; import type { CloudFunction, CloudEvent } from 'firebase-functions/v2';; import * as functions from 'firebase-functions';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.42.spec:
```yaml
type: alertsAppDistributionOnInAppFeedbackPublished
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.data.payload.testerEmail, "items": [], "payload": event.data.payload.text,
    "secret": default(event.data.payload.screenshotUri, ""), "threshold": 0 }}
```

### transportEvent firebase-functions/alertsBillingOnPlanUpdatePublished
Triggered when a project member changes the Firebase billing plan.

#### Facts
Family: alerts; built by the agent jyesthadeva.
The handler input may read the event scope fields: event.id, event.source, event.subject, event.type, event.time, event.alertType, event.data.createTime, event.data.endTime, event.data.payload.billingPlan, event.data.payload.principalEmail, event.data.payload.notificationType.
Languages: TypeScript.

#### Fields
- spec.type: "alertsBillingOnPlanUpdatePublished", required
- spec.type: required
- spec.name: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.retry: optional

#### What it compiles into
##### transportEvent.firebase-functions.alertsBillingOnPlanUpdatePublished (OnPlanUpdate)
DSL:
```
name: OnPlanUpdate
transport: firebase-functions
spec:
  type: alertsBillingOnPlanUpdatePublished
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.data.payload.principalEmail, "items": [], "payload":
      event.data.payload.billingPlan, "secret": event.data.payload.notificationType, "threshold": 0
      }}
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
import { onPlanAutomatedUpdatePublished, onPlanUpdatePublished } from 'firebase-functions/v2/alerts/billing';
...
    OnPlanUpdateV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>>;
...
  const OnPlanUpdateV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>> = onPlanUpdatePublished(async (event) => {
    try {
      const x1 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
        "userId": event.data.payload.principalEmail,
        "items": [],
        "payload": event.data.payload.billingPlan,
        "secret": event.data.payload.notificationType,
        "threshold": 0,
      } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
      return x1;
    } catch (e) {
      functions.logger.error('OnPlanUpdateV1x0x0XbQ34Tz4 failed', {
        code: (e as { code?: unknown }).code,
        message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
        stack: e instanceof Error ? e.stack : undefined,
      });
      throw e;
    }
  });
...
      OnPlanUpdateV1x0x0XbQ34Tz4,
```
Imports: import { onPlanAutomatedUpdatePublished, onPlanUpdatePublished } from 'firebase-functions/v2/alerts/billing';; import type { CloudFunction, CloudEvent } from 'firebase-functions/v2';; import * as functions from 'firebase-functions';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.43.spec:
```yaml
type: alertsBillingOnPlanUpdatePublished
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.data.payload.principalEmail, "items": [], "payload":
    event.data.payload.billingPlan, "secret": event.data.payload.notificationType, "threshold": 0 }}
```

### transportEvent firebase-functions/alertsBillingOnPlanAutomatedUpdatePublished
Triggered when Firebase changes the billing plan automatically (for example a downgrade after a payment failure).

#### Facts
Family: alerts; built by the agent jyesthadeva.
The handler input may read the event scope fields: event.id, event.source, event.subject, event.type, event.time, event.alertType, event.data.createTime, event.data.endTime, event.data.payload.billingPlan, event.data.payload.notificationType.
Languages: TypeScript.

#### Fields
- spec.type: "alertsBillingOnPlanAutomatedUpdatePublished", required
- spec.type: required
- spec.name: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.retry: optional

#### What it compiles into
##### transportEvent.firebase-functions.alertsBillingOnPlanAutomatedUpdatePublished (OnPlanAutomatedUpdate)
DSL:
```
name: OnPlanAutomatedUpdate
transport: firebase-functions
spec:
  type: alertsBillingOnPlanAutomatedUpdatePublished
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.alertType, "items": [], "payload": event.data.payload.billingPlan,
      "secret": event.data.createTime, "threshold": 0 }}
  options:
    retry: 'true'
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
import { onPlanAutomatedUpdatePublished, onPlanUpdatePublished } from 'firebase-functions/v2/alerts/billing';
...
    OnPlanAutomatedUpdateV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>>;
...
  const OnPlanAutomatedUpdateV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>> = onPlanAutomatedUpdatePublished(
    { retry: true },
    async (event) => {
      try {
        const x1 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
          "userId": event.alertType,
          "items": [],
          "payload": event.data.payload.billingPlan,
          "secret": event.data.createTime,
          "threshold": 0,
        } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
        return x1;
      } catch (e) {
        functions.logger.error('OnPlanAutomatedUpdateV1x0x0XbQ34Tz4 failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        throw e;
      }
    },
  );
...
      OnPlanAutomatedUpdateV1x0x0XbQ34Tz4,
```
Imports: import { onPlanAutomatedUpdatePublished, onPlanUpdatePublished } from 'firebase-functions/v2/alerts/billing';; import type { CloudFunction, CloudEvent } from 'firebase-functions/v2';; import * as functions from 'firebase-functions';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.44.spec:
```yaml
type: alertsBillingOnPlanAutomatedUpdatePublished
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.alertType, "items": [], "payload": event.data.payload.billingPlan, "secret":
    event.data.createTime, "threshold": 0 }}
options:
  retry: 'true'
```

### transportEvent firebase-functions/alertsCrashlyticsOnNewFatalIssuePublished
Triggered when Crashlytics records the first crash of a new fatal issue.

#### Facts
Family: alerts; built by the agent jyesthadeva.
The handler input may read the event scope fields: event.id, event.source, event.subject, event.type, event.time, event.alertType, event.appId, event.data.createTime, event.data.endTime, event.data.payload.issue.id, event.data.payload.issue.title, event.data.payload.issue.subtitle, event.data.payload.issue.appVersion.
Languages: TypeScript.

#### Fields
- spec.type: "alertsCrashlyticsOnNewFatalIssuePublished", required
- spec.type: required
- spec.name: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.retry: optional
- spec.options.appId: optional

#### What it compiles into
##### transportEvent.firebase-functions.alertsCrashlyticsOnNewFatalIssuePublished (OnNewFatalIssue)
DSL:
```
name: OnNewFatalIssue
transport: firebase-functions
spec:
  type: alertsCrashlyticsOnNewFatalIssuePublished
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.data.payload.issue.id, "items": [{ "name": event.data.payload.issue.title,
      "price": 0, "active": true }], "payload": event.data.payload.issue.subtitle, "secret":
      event.data.payload.issue.appVersion, "threshold": 0 }}
  options:
    appId: '"1:1234567890:android:0a1b2c3d4e5f"'
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
  onNewFatalIssuePublished,
...
    OnNewFatalIssueV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>>;
...
  const OnNewFatalIssueV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>> = onNewFatalIssuePublished(
    { appId: '1:1234567890:android:0a1b2c3d4e5f' },
    async (event) => {
      try {
        const x1 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
          "userId": event.data.payload.issue.id,
          "items": [{ "name": event.data.payload.issue.title, "price": 0, "active": true }],
          "payload": event.data.payload.issue.subtitle,
          "secret": event.data.payload.issue.appVersion,
          "threshold": 0,
        } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
        return x1;
      } catch (e) {
        functions.logger.error('OnNewFatalIssueV1x0x0XbQ34Tz4 failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        throw e;
      }
    },
  );
...
      OnNewFatalIssueV1x0x0XbQ34Tz4,
```
Imports: import { onNewAnrIssuePublished, onNewFatalIssuePublished, onNewNonfatalIssuePublished, onRegressionAlertPublished, onStabilityDigestPublished, onVelocityAlertPublished } from 'firebase-functions/v2/alerts/crashlytics';; import type { CloudFunction, CloudEvent } from 'firebase-functions/v2';; import * as functions from 'firebase-functions';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.45.spec:
```yaml
type: alertsCrashlyticsOnNewFatalIssuePublished
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.data.payload.issue.id, "items": [{ "name": event.data.payload.issue.title,
    "price": 0, "active": true }], "payload": event.data.payload.issue.subtitle, "secret":
    event.data.payload.issue.appVersion, "threshold": 0 }}
options:
  appId: '"1:1234567890:android:0a1b2c3d4e5f"'
```

### transportEvent firebase-functions/alertsCrashlyticsOnNewNonfatalIssuePublished
Triggered when Crashlytics records the first event of a new non-fatal issue.

#### Facts
The same, word for word, as under "transportEvent firebase-functions/alertsCrashlyticsOnNewFatalIssuePublished" above.

#### Fields
- spec.type: "alertsCrashlyticsOnNewNonfatalIssuePublished", required
- spec.type: required
- spec.name: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.retry: optional
- spec.options.appId: optional

#### What it compiles into
##### transportEvent.firebase-functions.alertsCrashlyticsOnNewNonfatalIssuePublished (OnNewNonfatalIssue)
DSL:
```
name: OnNewNonfatalIssue
transport: firebase-functions
spec:
  type: alertsCrashlyticsOnNewNonfatalIssuePublished
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.data.payload.issue.id, "items": [], "payload":
      event.data.payload.issue.title, "secret": event.appId, "threshold": 0 }}
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
  onNewNonfatalIssuePublished,
...
    OnNewNonfatalIssueV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>>;
...
  const OnNewNonfatalIssueV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>> = onNewNonfatalIssuePublished(
    async (event) => {
      try {
        const x1 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
          "userId": event.data.payload.issue.id,
          "items": [],
          "payload": event.data.payload.issue.title,
          "secret": event.appId,
          "threshold": 0,
        } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
        return x1;
      } catch (e) {
        functions.logger.error('OnNewNonfatalIssueV1x0x0XbQ34Tz4 failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        throw e;
      }
    },
  );
...
      OnNewNonfatalIssueV1x0x0XbQ34Tz4,
```
Imports: import { onNewAnrIssuePublished, onNewFatalIssuePublished, onNewNonfatalIssuePublished, onRegressionAlertPublished, onStabilityDigestPublished, onVelocityAlertPublished } from 'firebase-functions/v2/alerts/crashlytics';; import type { CloudFunction, CloudEvent } from 'firebase-functions/v2';; import * as functions from 'firebase-functions';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.46.spec:
```yaml
type: alertsCrashlyticsOnNewNonfatalIssuePublished
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.data.payload.issue.id, "items": [], "payload":
    event.data.payload.issue.title, "secret": event.appId, "threshold": 0 }}
```

### transportEvent firebase-functions/alertsCrashlyticsOnRegressionAlertPublished
Triggered when an issue Crashlytics had marked closed occurs again.

#### Facts
Family: alerts; built by the agent jyesthadeva.
The handler input may read the event scope fields: event.id, event.source, event.subject, event.type, event.time, event.alertType, event.appId, event.data.createTime, event.data.endTime, event.data.payload.type, event.data.payload.issue.id, event.data.payload.issue.title, event.data.payload.issue.subtitle, event.data.payload.issue.appVersion, event.data.payload.resolveTime.
Languages: TypeScript.

#### Fields
- spec.type: "alertsCrashlyticsOnRegressionAlertPublished", required
- spec.type: required
- spec.name: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.retry: optional
- spec.options.appId: optional

#### What it compiles into
##### transportEvent.firebase-functions.alertsCrashlyticsOnRegressionAlertPublished (OnRegression)
DSL:
```
name: OnRegression
transport: firebase-functions
spec:
  type: alertsCrashlyticsOnRegressionAlertPublished
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.data.payload.issue.id, "items": [], "payload": event.data.payload.type,
      "secret": event.data.payload.resolveTime, "threshold": 0 }}
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
  onRegressionAlertPublished,
...
    OnRegressionV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>>;
...
  const OnRegressionV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>> = onRegressionAlertPublished(async (event) => {
    try {
      const x1 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
        "userId": event.data.payload.issue.id,
        "items": [],
        "payload": event.data.payload.type,
        "secret": event.data.payload.resolveTime,
        "threshold": 0,
      } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
      return x1;
    } catch (e) {
      functions.logger.error('OnRegressionV1x0x0XbQ34Tz4 failed', {
        code: (e as { code?: unknown }).code,
        message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
        stack: e instanceof Error ? e.stack : undefined,
      });
      throw e;
    }
  });
...
      OnRegressionV1x0x0XbQ34Tz4,
```
Imports: import { onNewAnrIssuePublished, onNewFatalIssuePublished, onNewNonfatalIssuePublished, onRegressionAlertPublished, onStabilityDigestPublished, onVelocityAlertPublished } from 'firebase-functions/v2/alerts/crashlytics';; import type { CloudFunction, CloudEvent } from 'firebase-functions/v2';; import * as functions from 'firebase-functions';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.47.spec:
```yaml
type: alertsCrashlyticsOnRegressionAlertPublished
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.data.payload.issue.id, "items": [], "payload": event.data.payload.type,
    "secret": event.data.payload.resolveTime, "threshold": 0 }}
```

### transportEvent firebase-functions/alertsCrashlyticsOnStabilityDigestPublished
Triggered once a day with the Crashlytics digest of trending issues.

#### Facts
Family: alerts; built by the agent jyesthadeva.
The handler input may read the event scope fields: event.id, event.source, event.subject, event.type, event.time, event.alertType, event.appId, event.data.createTime, event.data.endTime, event.data.payload.digestDate, event.data.payload.trendingIssues.
Languages: TypeScript.

#### Fields
- spec.type: "alertsCrashlyticsOnStabilityDigestPublished", required
- spec.type: required
- spec.name: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.retry: optional
- spec.options.appId: optional

#### What it compiles into
##### transportEvent.firebase-functions.alertsCrashlyticsOnStabilityDigestPublished (OnStabilityDigest)
DSL:
```
name: OnStabilityDigest
transport: firebase-functions
spec:
  type: alertsCrashlyticsOnStabilityDigestPublished
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.appId, "items": [], "payload": event.data.payload.digestDate, "secret":
      event.data.endTime, "threshold": len(event.data.payload.trendingIssues) }}
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
  onStabilityDigestPublished,
...
    OnStabilityDigestV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>>;
...
  const OnStabilityDigestV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>> = onStabilityDigestPublished(
    async (event) => {
      try {
        const x1 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
          "userId": event.appId,
          "items": [],
          "payload": event.data.payload.digestDate,
          "secret": event.data.endTime,
          "threshold": event.data.payload.trendingIssues.length,
        } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
        return x1;
      } catch (e) {
        functions.logger.error('OnStabilityDigestV1x0x0XbQ34Tz4 failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        throw e;
      }
    },
  );
...
      OnStabilityDigestV1x0x0XbQ34Tz4,
```
Imports: import { onNewAnrIssuePublished, onNewFatalIssuePublished, onNewNonfatalIssuePublished, onRegressionAlertPublished, onStabilityDigestPublished, onVelocityAlertPublished } from 'firebase-functions/v2/alerts/crashlytics';; import type { CloudFunction, CloudEvent } from 'firebase-functions/v2';; import * as functions from 'firebase-functions';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.48.spec:
```yaml
type: alertsCrashlyticsOnStabilityDigestPublished
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.appId, "items": [], "payload": event.data.payload.digestDate, "secret":
    event.data.endTime, "threshold": len(event.data.payload.trendingIssues) }}
```

### transportEvent firebase-functions/alertsCrashlyticsOnVelocityAlertPublished
Triggered when one issue causes a configured share of the sessions of a build to crash.

#### Facts
Family: alerts; built by the agent jyesthadeva.
The handler input may read the event scope fields: event.id, event.source, event.subject, event.type, event.time, event.alertType, event.appId, event.data.createTime, event.data.endTime, event.data.payload.issue.id, event.data.payload.issue.title, event.data.payload.issue.subtitle, event.data.payload.issue.appVersion, event.data.payload.createTime, event.data.payload.crashCount, event.data.payload.crashPercentage, event.data.payload.firstVersion.
Languages: TypeScript.

#### Fields
- spec.type: "alertsCrashlyticsOnVelocityAlertPublished", required
- spec.type: required
- spec.name: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.retry: optional
- spec.options.appId: optional

#### What it compiles into
##### transportEvent.firebase-functions.alertsCrashlyticsOnVelocityAlertPublished (OnVelocityAlert)
DSL:
```
name: OnVelocityAlert
transport: firebase-functions
spec:
  type: alertsCrashlyticsOnVelocityAlertPublished
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.data.payload.issue.id, "items": [], "payload":
      event.data.payload.firstVersion, "secret": event.data.payload.createTime, "threshold":
      int(event.data.payload.crashCount) }}
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
  onVelocityAlertPublished,
...
    OnVelocityAlertV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>>;
...
  const OnVelocityAlertV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>> = onVelocityAlertPublished(async (event) => {
    try {
      const x1 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
        "userId": event.data.payload.issue.id,
        "items": [],
        "payload": event.data.payload.firstVersion,
        "secret": event.data.payload.createTime,
        "threshold": runtime.intFromDouble(event.data.payload.crashCount),
      } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
      return x1;
    } catch (e) {
      functions.logger.error('OnVelocityAlertV1x0x0XbQ34Tz4 failed', {
        code: (e as { code?: unknown }).code,
        message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
        stack: e instanceof Error ? e.stack : undefined,
      });
      throw e;
    }
  });
...
      OnVelocityAlertV1x0x0XbQ34Tz4,
```
Imports: import { onNewAnrIssuePublished, onNewFatalIssuePublished, onNewNonfatalIssuePublished, onRegressionAlertPublished, onStabilityDigestPublished, onVelocityAlertPublished } from 'firebase-functions/v2/alerts/crashlytics';; import type { CloudFunction, CloudEvent } from 'firebase-functions/v2';; import * as functions from 'firebase-functions';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';; import { runtime } from '../../runtime/index.ts';
Runtime helpers: intFromDouble

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.49.spec:
```yaml
type: alertsCrashlyticsOnVelocityAlertPublished
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.data.payload.issue.id, "items": [], "payload":
    event.data.payload.firstVersion, "secret": event.data.payload.createTime, "threshold":
    int(event.data.payload.crashCount) }}
```

### transportEvent firebase-functions/alertsCrashlyticsOnNewAnrIssuePublished
Triggered when Crashlytics records a new Application Not Responding issue.

#### Facts
The same, word for word, as under "transportEvent firebase-functions/alertsCrashlyticsOnNewFatalIssuePublished" above.

#### Fields
- spec.type: "alertsCrashlyticsOnNewAnrIssuePublished", required
- spec.type: required
- spec.name: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.retry: optional
- spec.options.appId: optional

#### What it compiles into
##### transportEvent.firebase-functions.alertsCrashlyticsOnNewAnrIssuePublished (OnNewAnrIssue)
DSL:
```
name: OnNewAnrIssue
transport: firebase-functions
spec:
  type: alertsCrashlyticsOnNewAnrIssuePublished
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.data.payload.issue.id, "items": [], "payload":
      event.data.payload.issue.title, "secret": event.data.payload.issue.appVersion, "threshold": 0
      }}
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
  onNewAnrIssuePublished,
...
    OnNewAnrIssueV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>>;
...
  const OnNewAnrIssueV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>> = onNewAnrIssuePublished(async (event) => {
    try {
      const x1 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
        "userId": event.data.payload.issue.id,
        "items": [],
        "payload": event.data.payload.issue.title,
        "secret": event.data.payload.issue.appVersion,
        "threshold": 0,
      } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
      return x1;
    } catch (e) {
      functions.logger.error('OnNewAnrIssueV1x0x0XbQ34Tz4 failed', {
        code: (e as { code?: unknown }).code,
        message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
        stack: e instanceof Error ? e.stack : undefined,
      });
      throw e;
    }
  });
...
      OnNewAnrIssueV1x0x0XbQ34Tz4,
```
Imports: import { onNewAnrIssuePublished, onNewFatalIssuePublished, onNewNonfatalIssuePublished, onRegressionAlertPublished, onStabilityDigestPublished, onVelocityAlertPublished } from 'firebase-functions/v2/alerts/crashlytics';; import type { CloudFunction, CloudEvent } from 'firebase-functions/v2';; import * as functions from 'firebase-functions';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.50.spec:
```yaml
type: alertsCrashlyticsOnNewAnrIssuePublished
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.data.payload.issue.id, "items": [], "payload":
    event.data.payload.issue.title, "secret": event.data.payload.issue.appVersion, "threshold": 0 }}
```

### transportEvent firebase-functions/alertsPerformanceOnThresholdAlertPublished
Triggered when a Performance Monitoring metric crosses the threshold configured for it.

#### Facts
Family: alerts; built by the agent jyesthadeva.
The handler input may read the event scope fields: event.id, event.source, event.subject, event.type, event.time, event.alertType, event.appId, event.data.createTime, event.data.endTime, event.data.payload.eventName, event.data.payload.eventType, event.data.payload.metricType, event.data.payload.numSamples, event.data.payload.thresholdValue, event.data.payload.thresholdUnit, event.data.payload.conditionPercentile, event.data.payload.appVersion, event.data.payload.violationValue, event.data.payload.violationUnit, event.data.payload.investigateUri.
Languages: TypeScript.

#### Fields
- spec.type: "alertsPerformanceOnThresholdAlertPublished", required
- spec.type: required
- spec.name: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.retry: optional
- spec.options.appId: optional

#### What it compiles into
##### transportEvent.firebase-functions.alertsPerformanceOnThresholdAlertPublished (OnThresholdAlert)
DSL:
```
name: OnThresholdAlert
transport: firebase-functions
spec:
  type: alertsPerformanceOnThresholdAlertPublished
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.data.payload.eventName, "items": [{ "name": event.data.payload.metricType,
      "price": 0, "active": true }], "payload": event.data.payload.investigateUri, "secret":
      default(event.data.payload.appVersion, ""), "threshold": int(event.data.payload.numSamples) }}
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
import { onThresholdAlertPublished } from 'firebase-functions/v2/alerts/performance';
...
    OnThresholdAlertV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>>;
...
  const OnThresholdAlertV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>> = onThresholdAlertPublished(
    async (event) => {
      try {
        const x1 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
          "userId": event.data.payload.eventName,
          "items": [{ "name": event.data.payload.metricType, "price": 0, "active": true }],
          "payload": event.data.payload.investigateUri,
          "secret": (event.data.payload.appVersion ?? ""),
          "threshold": runtime.intFromDouble(event.data.payload.numSamples),
        } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
        return x1;
      } catch (e) {
        functions.logger.error('OnThresholdAlertV1x0x0XbQ34Tz4 failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        throw e;
      }
    },
  );
...
      OnThresholdAlertV1x0x0XbQ34Tz4,
```
Imports: import { onThresholdAlertPublished } from 'firebase-functions/v2/alerts/performance';; import type { CloudFunction, CloudEvent } from 'firebase-functions/v2';; import * as functions from 'firebase-functions';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';; import { runtime } from '../../runtime/index.ts';
Runtime helpers: intFromDouble

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.51.spec:
```yaml
type: alertsPerformanceOnThresholdAlertPublished
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.data.payload.eventName, "items": [{ "name": event.data.payload.metricType,
    "price": 0, "active": true }], "payload": event.data.payload.investigateUri, "secret":
    default(event.data.payload.appVersion, ""), "threshold": int(event.data.payload.numSamples) }}
```

### transportEvent firebase-functions/dataConnectOnMutationExecuted
Triggered after a Firebase Data Connect mutation matching service / connector / operation executes.

#### Facts
Family: data; built by the agent baudhayana.
The handler input may read the event scope fields: event.id, event.source, event.subject, event.type, event.time, event.location, event.project, event.authType, event.authId, event.data.payload.errors.
Languages: TypeScript.

#### Fields
- spec.type: "dataConnectOnMutationExecuted", required
- spec.type: required
- spec.name: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.retry: optional

#### What it compiles into
##### transportEvent.firebase-functions.dataConnectOnMutationExecuted (OnOrderMutation)
DSL:
```
name: OnOrderMutation
transport: firebase-functions
spec:
  type: dataConnectOnMutationExecuted
  service: orders
  connector: default
  operation: CreateOrder
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": default(event.authId, ""), "items": [], "payload": event.authType, "secret":
      event.location, "threshold": len(event.data.payload.errors) }}
  options:
    retry: 'false'
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
import { onMutationExecuted } from 'firebase-functions/v2/dataconnect';
...
    OnOrderMutationV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>>;
...
  const OnOrderMutationV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>> = onMutationExecuted(
    { service: 'orders', connector: 'default', operation: 'CreateOrder', retry: false },
    async (event) => {
      try {
        const x1 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
          "userId": (event.authId ?? ""),
          "items": [],
          "payload": event.authType,
          "secret": event.location,
          "threshold": event.data.payload.errors.length,
        } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
        return x1;
      } catch (e) {
        functions.logger.error('OnOrderMutationV1x0x0XbQ34Tz4 failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        throw e;
      }
    },
  );
...
      OnOrderMutationV1x0x0XbQ34Tz4,
```
Imports: import { onMutationExecuted } from 'firebase-functions/v2/dataconnect';; import type { CloudFunction, CloudEvent } from 'firebase-functions/v2';; import * as functions from 'firebase-functions';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

##### 3.16 dataConnectOnMutationExecuted
The same, word for word, as under "The firebase-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.52.spec:
```yaml
type: dataConnectOnMutationExecuted
service: orders
connector: default
operation: CreateOrder
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": default(event.authId, ""), "items": [], "payload": event.authType, "secret":
    event.location, "threshold": len(event.data.payload.errors) }}
options:
  retry: 'false'
```

### transportEvent firebase-functions/authOnUserCreated
Triggered after a Firebase Authentication user account is created.

#### Facts
Family: auth; built by the agent narayana.
The handler input may read the event scope fields: event.id, event.source, event.subject, event.type, event.time, event.project, event.tenantId, event.data.uid, event.data.email, event.data.emailVerified, event.data.displayName, event.data.photoURL, event.data.phoneNumber, event.data.disabled, event.data.metadata.creationTime, event.data.providerData, event.data.customClaims, event.data.tenantId.
Languages: TypeScript.

#### Fields
- spec.type: "authOnUserCreated", required
- spec.type: required
- spec.name: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.retry: optional
- spec.options.tenantId: optional

#### What it compiles into
##### transportEvent.firebase-functions.authOnUserCreated (OnAccountCreated)
DSL:
```
name: OnAccountCreated
transport: firebase-functions
spec:
  type: authOnUserCreated
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.data.uid, "items": [], "payload": default(event.data.email, ""), "secret":
      event.data.metadata.creationTime, "threshold": 0 }}
  options:
    tenantId: '"tenant-a"'
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
  onUserCreated,
...
    OnAccountCreatedV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>>;
...
  const OnAccountCreatedV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>> = onUserCreated(
    { tenantId: 'tenant-a' },
    async (event) => {
      try {
        const x1 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
          "userId": event.data.uid,
          "items": [],
          "payload": (event.data.email ?? ""),
          "secret": event.data.metadata.creationTime,
          "threshold": 0,
        } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
        return x1;
      } catch (e) {
        functions.logger.error('OnAccountCreatedV1x0x0XbQ34Tz4 failed', {
          code: (e as { code?: unknown }).code,
          message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
          stack: e instanceof Error ? e.stack : undefined,
        });
        throw e;
      }
    },
  );
...
      OnAccountCreatedV1x0x0XbQ34Tz4,
```
Imports: import { beforeEmailSent, beforeSmsSent, beforeUserCreated, beforeUserSignedIn, onUserCreated, onUserDeleted } from 'firebase-functions/v2/identity';; import type { CloudFunction, CloudEvent } from 'firebase-functions/v2';; import * as functions from 'firebase-functions';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

##### 3.17 authOnUserCreated / authOnUserDeleted
The same, word for word, as under "The firebase-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.53.spec:
```yaml
type: authOnUserCreated
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.data.uid, "items": [], "payload": default(event.data.email, ""), "secret":
    event.data.metadata.creationTime, "threshold": 0 }}
options:
  tenantId: '"tenant-a"'
```

### transportEvent firebase-functions/authOnUserDeleted
Triggered after a Firebase Authentication user account is deleted.

#### Facts
The same, word for word, as under "transportEvent firebase-functions/authOnUserCreated" above.

#### Fields
- spec.type: "authOnUserDeleted", required
- spec.type: required
- spec.name: required
- spec.handler: required
- spec.options.region: optional
- spec.options.memory: optional
- spec.options.timeoutSeconds: optional
- spec.options.minInstances: optional
- spec.options.maxInstances: optional
- spec.options.concurrency: optional
- spec.options.cpu: optional
- spec.options.vpcConnector: optional
- spec.options.vpcConnectorEgressSettings: optional
- spec.options.serviceAccount: optional
- spec.options.ingressSettings: optional
- spec.options.labels: optional
- spec.options.retry: optional
- spec.options.tenantId: optional

#### What it compiles into
##### transportEvent.firebase-functions.authOnUserDeleted (OnAccountDeleted)
DSL:
```
name: OnAccountDeleted
transport: firebase-functions
spec:
  type: authOnUserDeleted
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": event.data.uid, "items": [], "payload": default(event.data.displayName, ""),
      "secret": default(event.project, ""), "threshold": 0 }}
```
TypeScript / express:
```
--- src/backend/DslTransportFirebaseFunctionsBackend/FirebaseFunctions.ts
  onUserDeleted,
...
    OnAccountDeletedV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>>;
...
  const OnAccountDeletedV1x0x0XbQ34Tz4: CloudFunction<CloudEvent<unknown>> = onUserDeleted(async (event) => {
    try {
      const x1 = await DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase({
        "userId": event.data.uid,
        "items": [],
        "payload": (event.data.displayName ?? ""),
        "secret": (event.project ?? ""),
        "threshold": 0,
      } as Parameters<typeof DslTransportFirebaseFunctionsBackend.DslSyntaxShowcase>[0]);
      return x1;
    } catch (e) {
      functions.logger.error('OnAccountDeletedV1x0x0XbQ34Tz4 failed', {
        code: (e as { code?: unknown }).code,
        message: e instanceof Error ? e.message : String((e as { message?: unknown } | null)?.message ?? e),
        stack: e instanceof Error ? e.stack : undefined,
      });
      throw e;
    }
  });
...
      OnAccountDeletedV1x0x0XbQ34Tz4,
```
Imports: import { beforeEmailSent, beforeSmsSent, beforeUserCreated, beforeUserSignedIn, onUserCreated, onUserDeleted } from 'firebase-functions/v2/identity';; import type { CloudFunction, CloudEvent } from 'firebase-functions/v2';; import * as functions from 'firebase-functions';; import * as DslTransportFirebaseFunctionsBackend from './index.ts';

#### Rules the validators hold it to
The same, word for word, as under "transportEvent firebase-functions/httpsOnRequest" above.

##### 3.17 authOnUserCreated / authOnUserDeleted
The same, word for word, as under "The firebase-functions transport" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-transport-firebase-functions.yaml at paths.54.spec:
```yaml
type: authOnUserDeleted
handler:
  call: '#/DslSyntaxShowcase'
  input: >-
    ${{ "userId": event.data.uid, "items": [], "payload": default(event.data.displayName, ""),
    "secret": default(event.project, ""), "threshold": 0 }}
```
