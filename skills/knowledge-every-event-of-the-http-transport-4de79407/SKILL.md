---
name: knowledge-every-event-of-the-http-transport-4de79407
description: "Reference text the PrimeGraph agents load at their start; it is never invoked by hand."
user-invocable: false
---

## Every event of the http transport

### transportEvent http/GET
HTTP endpoint spec — flat OpenAPI 3.0.4 Operation Object

#### Facts
A path of the http transport of a custom backend graph; the graph language and framework decide the server it is emitted for.

#### Fields
- spec.method: "GET", required

##### BackendHttpPathSpec - HTTP endpoint spec — flat OpenAPI 3.0.4 Operation Object
- handler: BackendTransportHandler, optional, nullable: true - Handler of the endpoint; null when the endpoint answers with a static asset or asset folder response, exactly one of them
- method: LogicHttpMethod, required
- path: string, required - OpenAPI path template
- summary: string, optional, nullable: true - Short summary of the endpoint
- description: string, optional, nullable: true - Detailed description
- operationId: string, optional, nullable: true - Unique operation identifier
- deprecated: boolean, optional, nullable: true - Marks endpoint as deprecated
- parameters: BackendHttpParameter[], optional, nullable: true - OpenAPI 3.0.4 Parameter Objects (path, query, header, cookie)
- requestBody: BackendHttpRequestBody, optional - OpenAPI 3.0.4 Request Body Object
- responses: map of BackendHttpResponse, required - Map of HTTP status code to response definition (OpenAPI 3.0.4 Responses Object)
- security: string[], optional, nullable: true - List of security scheme names from parent transport config

##### BackendTransportHandler - Handler invocation — like LogicCallAction but without result
- call: string, required - Reference to handler block: #/BlockName or versionId.yaml#/BlockName
- input: string, required - Expression forming the handler input
- callbacks: map of string, optional - Mapping of handler callback names to expressions

##### LogicHttpMethod - HTTP method used in a logic http step
Members: "GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS", "HEAD", "TRACE"

##### BackendHttpParameter - OpenAPI 3.0.4 Parameter Object
- name: string, required - Parameter name
- in: BackendHttpParameterLocation, required - Parameter location
- description: string, optional, nullable: true
- required: boolean, optional - Whether parameter is required (always true for path params)
- deprecated: boolean, optional, nullable: true
- schema: LogicTypeRef, optional

##### BackendHttpRequestBody - OpenAPI 3.0.4 Request Body Object
- description: string, optional, nullable: true
- required: boolean, optional
- content: map of BackendHttpMediaType, required - Media type to schema map (e.g. application/json)

##### BackendHttpResponse - OpenAPI 3.0.4 Response Object
- description: string, required
- headers: map of BackendHttpHeader, optional, nullable: true - Response headers
- content: map of BackendHttpMediaType, optional, nullable: true - Media type to schema map
- asset: BackendHttpAssetResponse, optional, nullable: true - A project asset answered with the declared content type without a handler; its bytes are bundled into the package at compile time; null when the response is not an asset
- assetFolder: BackendHttpAssetFolderResponse, optional, nullable: true - A project asset folder answered without a handler on an endpoint whose path ends with one path parameter, the path of a file inside the folder; each file is answered with its own content type, its files and subfolders are bundled into the package at compile time; null when the response is not an asset folder


#### What it compiles into
##### transportEvent.http.GET (GetUser)
DSL:
```
name: GetUser
transport: http
spec:
  handler:
    call: '#/DslSyntaxShowcase'
    input: '${{ "userId": request.params.id, "items": [], "payload": "", "secret": "", "threshold": 0 }}'
  method: GET
  path: /users/{id}
  summary: Get a single user by ID
  description: Fetches user details including profile and preferences
  operationId: getUserById
  parameters:
    - name: id
      in: path
      required: true
      description: Unique user identifier
      schema:
        kind: internal
        schema:
          type: string
    - name: fields
      in: query
      required: false
      description: Comma-separated list of fields to include
      schema:
        kind: internal
        schema:
          type: string
    - name: X-Request-ID
      in: header
      required: false
      description: Correlation ID for tracing
      schema:
        kind: internal
        schema:
          type: string
  responses:
    '200':
      description: User found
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
      description: Request validation failed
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
    '401':
      description: Authorization required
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
    '404':
      description: User not found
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
  security:
    - BearerAuth
```
TypeScript / fastify:
```
--- src/backend/DslTransportHttpBackend/ApiGateway.ts
    { method: 'GET', pattern: '/users/:id' },
...
  app.get<{
    Params: { "id": string };
    Querystring: { "fields"?: string };
    Headers: { "x-request-id"?: string; "authorization": string };
  }>(
    joinPath(config.basePath, '/users/:id'),
    {
      schema: {
        headers: z.looseObject({
          "x-request-id": z.string().optional(),
        }),
        params: z.object({
          id: z.string(),
        }),
        querystring: z.looseObject({
          fields: z.string().optional(),
        }),
        response: {
          200: z.record(z.string(), z.unknown()),
          400: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
          401: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
          404: z.record(z.string(), z.unknown()),
        },
      },
    },
    async (request, reply) => {
      if (!(
        (typeof request.headers['authorization'] === 'string' &&
        request.headers['authorization'].toLowerCase().startsWith('bearer '))
      )) {
        reply.code(401).send({ error: { code: 'AUTH_REQUIRED', message: 'Authorization required' } });
        return;
      }
      const handlerInput = {
        "userId": request.params.id,
        "items": [],
        "payload": "",
        "secret": "",
        "threshold": 0,
      } as Parameters<typeof DslTransportHttpBackend.DslSyntaxShowcase>[0];
      let captured: CapturedResponse | undefined;
      function capture(r: CapturedResponse): void {
        if (captured !== undefined) {
          return;
        }
        captured = r;
      }
      try {
        const output = await DslTransportHttpBackend.DslSyntaxShowcase(handlerInput);
        capture({ status: 200, body: ((v: any) => (v == null ? v : {
        ...v,
        ...(v['recaptchaActionOverride'] == null
          ? {}
          : { 'recaptchaActionOverride': v['recaptchaActionOverride'] })
      }))(output) });
      } catch (err) {
        console.error('[dsl] GetUser failed', err);
        if (captured === undefined) {
          capture(errorCapture(err, 500));
        }
      }
      if (captured === undefined) {
        capture({ status: 500, body: errorResponse(ErrorCode.NO_RESPONSE, 'Block did not produce a response') });
      }
      const _resp = captured as CapturedResponse;
      if (_resp.headers !== undefined) {
        for (const [k, v] of Object.entries(_resp.headers)) {
          reply.header(k, v);
        }
      }
      reply.code(_resp.status).send(_resp.body);
    },
  );
```
Imports: import { z } from 'zod';; import * as DslTransportHttpBackend from './index.ts';
TypeScript / next:
```
--- app/api/v1/users/[id]/route.ts
export async function GET(
  incoming: NextRequest,
  route: { params: Promise<{ "id": string }> },
): Promise<Response> {
  interface Config {
    basePath: string;
    port: number;
    host: string;
  }
  const x1 = registeredServer<{ input: Parameters<typeof ApiGateway>[0]; config: Config }>('Example.ApiGateway');
  if (x1 === undefined) {
    return serverNotRegistered('Example.ApiGateway');
  }
  const x2 = {
    headers: z.looseObject({
      "x-request-id": z.string().optional(),
    }),
    params: z.object({
      id: z.string(),
    }),
    querystring: z.looseObject({
      fields: z.string().optional(),
    }),
    response: {
      200: z.record(z.string(), z.unknown()),
      400: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
      401: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
      404: z.record(z.string(), z.unknown()),
    },
  };
  const reply = new Reply(x2.response);
  const x3 = new URL(incoming.url);
  const x4 = await route.params;
  const x5 = validated('params', x2.params, { "id": x4["id"] });
  if (!x5.ok) {
    return x5.response;
  }
  const x6 = validated('querystring', x2.querystring, queryOf(x3));
  if (!x6.ok) {
    return x6.response;
  }
  const x7 = validated('headers', x2.headers, headersOf(incoming));
  if (!x7.ok) {
    return x7.response;
  }
  const request = {
    method: incoming.method,
    path: x3.pathname,
    params: x5.value,
    query: x6.value,
    headers: x7.value,
    cookies: cookiesOf(incoming),
  };
  await (async (): Promise<void> => {
    if (!(
      (typeof request.headers['authorization'] === 'string' &&
      request.headers['authorization'].toLowerCase().startsWith('bearer '))
    )) {
      reply.code(401).send({ error: { code: 'AUTH_REQUIRED', message: 'Authorization required' } });
      return;
    }
    const handlerInput = {
      "userId": request.params.id,
      "items": [],
      "payload": "",
      "secret": "",
      "threshold": 0,
    } as Parameters<typeof Example.DslSyntaxShowcase>[0];
    let captured: CapturedResponse | undefined;
    function capture(r: CapturedResponse): void {
      if (captured !== undefined) {
        return;
      }
      captured = r;
    }
    try {
      const output = await Example.DslSyntaxShowcase(handlerInput);
      capture({ status: 200, body: ((v: any) => (v == null ? v : {
      ...v,
      ...(v['recaptchaActionOverride'] == null
        ? {}
        : { 'recaptchaActionOverride': v['recaptchaActionOverride'] })
    }))(output) });
    } catch (err) {
      console.error('[dsl] GetUser failed', err);
      if (captured === undefined) {
        capture(errorCapture(err, 500));
      }
    }
    if (captured === undefined) {
      capture({ status: 500, body: errorResponse(ErrorCode.NO_RESPONSE, 'Block did not produce a response') });
    }
    const _resp = captured as CapturedResponse;
    if (_resp.headers !== undefined) {
      for (const [k, v] of Object.entries(_resp.headers)) {
        reply.header(k, v);
      }
    }
    reply.code(_resp.status).send(_resp.body);
  })();
  return reply.toResponse();
```
Imports: import type { NextRequest } from 'next/server';; import { z } from 'zod';; import { type CapturedResponse, cookiesOf, errorCapture, ErrorCode, errorResponse, headersOf, methodNotAllowed, queryOf, readBody, registeredServer, Reply, serverNotRegistered, validated } from '../../../../../backend/next-server';; import * as Example from '../../../../../backend';; import type { ApiGateway } from '../../../../../backend/ApiGateway';
##### transportEvent.http.GET (ListUsers)
DSL:
```
name: ListUsers
transport: http
spec:
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": "", "items": [], "payload": "", "secret": "", "threshold":
      int(request.query.limit) }}
  method: GET
  path: /users
  summary: List all users
  operationId: listUsers
  parameters:
    - name: limit
      in: query
      required: false
      description: Maximum number of results
      schema:
        kind: internal
        schema:
          type: integer
    - name: offset
      in: query
      required: false
      description: Pagination offset
      schema:
        kind: internal
        schema:
          type: integer
    - name: sort
      in: query
      required: false
      description: Sort field
      schema:
        kind: internal
        schema:
          type: string
  responses:
    '200':
      description: List of users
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
      description: Request validation failed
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
TypeScript / fastify:
```
--- src/backend/DslTransportHttpBackend/ApiGateway.ts
    { method: 'GET', pattern: '/users' },
...
        if (captured === undefined) {
          capture(errorCapture(err, 500));
        }
      }
      if (captured === undefined) {
        capture({ status: 500, body: errorResponse(ErrorCode.NO_RESPONSE, 'Block did not produce a response') });
      }
      const _resp = captured as CapturedResponse;
      if (_resp.headers !== undefined) {
        for (const [k, v] of Object.entries(_resp.headers)) {
          reply.header(k, v);
        }
      }
      reply.code(_resp.status).send(_resp.body);
    },
  );

  app.get<{ Querystring: { "limit"?: number; "offset"?: number; "sort"?: string } }>(
    joinPath(config.basePath, '/users'),
    {
      schema: {
        querystring: z.looseObject({
          limit: z.string()
            .regex(/^[+-]?[0-9]+(?:\.[0-9]+)?(?:[eE][+-]?[0-9]+)?$/)
            .pipe(z.coerce.number<string>().int())
            .optional(),
          offset: z.string()
            .regex(/^[+-]?[0-9]+(?:\.[0-9]+)?(?:[eE][+-]?[0-9]+)?$/)
            .pipe(z.coerce.number<string>().int())
            .optional(),
          sort: z.string().optional(),
        }),
        response: {
          200: z.record(z.string(), z.unknown()),
          400: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
        },
      },
    },
    async (request, reply) => {
      const handlerInput = {
        "userId": "",
        "items": [],
        "payload": "",
        "secret": "",
        "threshold": (request.query.limit ?? 0),
      } as Parameters<typeof DslTransportHttpBackend.DslSyntaxShowcase>[0];
      let captured: CapturedResponse | undefined;
      function capture(r: CapturedResponse): void {
        if (captured !== undefined) {
          return;
        }
        captured = r;
      }
      try {
        const output = await DslTransportHttpBackend.DslSyntaxShowcase(handlerInput);
        capture({ status: 200, body: ((v: any) => (v == null ? v : {
        ...v,
        ...(v['recaptchaActionOverride'] == null
          ? {}
          : { 'recaptchaActionOverride': v['recaptchaActionOverride'] })
      }))(output) });
      } catch (err) {
        console.error('[dsl] ListUsers failed', err);
```
Imports: import { z } from 'zod';; import * as DslTransportHttpBackend from './index.ts';
TypeScript / next:
```
--- app/api/v1/users/route.ts
export async function GET(incoming: NextRequest): Promise<Response> {
  interface Config {
    basePath: string;
    port: number;
    host: string;
  }
  const x1 = registeredServer<{ input: Parameters<typeof ApiGateway>[0]; config: Config }>('Example.ApiGateway');
  if (x1 === undefined) {
    return serverNotRegistered('Example.ApiGateway');
  }
  const x2 = {
    querystring: z.looseObject({
      limit: z.string()
        .regex(/^[+-]?[0-9]+(?:\.[0-9]+)?(?:[eE][+-]?[0-9]+)?$/)
        .pipe(z.coerce.number<string>().int())
        .optional(),
      offset: z.string()
        .regex(/^[+-]?[0-9]+(?:\.[0-9]+)?(?:[eE][+-]?[0-9]+)?$/)
        .pipe(z.coerce.number<string>().int())
        .optional(),
      sort: z.string().optional(),
    }),
    response: {
      200: z.record(z.string(), z.unknown()),
      400: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
    },
  };
  const reply = new Reply(x2.response);
  const x3 = new URL(incoming.url);
  const x4 = validated('querystring', x2.querystring, queryOf(x3));
  if (!x4.ok) {
    return x4.response;
  }
  const request = {
    method: incoming.method,
    path: x3.pathname,
    params: {},
    query: x4.value,
    headers: headersOf(incoming),
    cookies: cookiesOf(incoming),
  };
  await (async (): Promise<void> => {
    const handlerInput = {
      "userId": "",
      "items": [],
      "payload": "",
      "secret": "",
      "threshold": (request.query.limit ?? 0),
    } as Parameters<typeof Example.DslSyntaxShowcase>[0];
    let captured: CapturedResponse | undefined;
    function capture(r: CapturedResponse): void {
      if (captured !== undefined) {
        return;
      }
      captured = r;
    }
    try {
      const output = await Example.DslSyntaxShowcase(handlerInput);
      capture({ status: 200, body: ((v: any) => (v == null ? v : {
      ...v,
      ...(v['recaptchaActionOverride'] == null
        ? {}
        : { 'recaptchaActionOverride': v['recaptchaActionOverride'] })
    }))(output) });
    } catch (err) {
      console.error('[dsl] ListUsers failed', err);
      if (captured === undefined) {
        capture(errorCapture(err, 500));
      }
    }
    if (captured === undefined) {
      capture({ status: 500, body: errorResponse(ErrorCode.NO_RESPONSE, 'Block did not produce a response') });
    }
    const _resp = captured as CapturedResponse;
    if (_resp.headers !== undefined) {
      for (const [k, v] of Object.entries(_resp.headers)) {
        reply.header(k, v);
      }
    }
    reply.code(_resp.status).send(_resp.body);
  })();
  return reply.toResponse();
```
Imports: import type { NextRequest } from 'next/server';; import { z } from 'zod';; import { type CapturedResponse, cookiesOf, errorCapture, ErrorCode, errorResponse, headersOf, methodNotAllowed, queryOf, readBody, registeredServer, Reply, serverNotRegistered, validated } from '../../../../backend/next-server';; import * as Example from '../../../../backend';; import type { ApiGateway } from '../../../../backend/ApiGateway';
##### transportEvent.http.GET (GetSession)
DSL:
```
name: GetSession
transport: http
spec:
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": "", "items": [], "payload": "", "secret": request.cookies.session_id,
      "threshold": 0 }}
  method: GET
  path: /session
  summary: Get current session from cookie
  operationId: getSession
  parameters:
    - name: session_id
      in: cookie
      required: true
      description: Session cookie
      schema:
        kind: internal
        schema:
          type: string
  responses:
    '200':
      description: Session info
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
      description: Request validation failed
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
TypeScript / fastify:
```
--- package.json
    "@fastify/cookie": "<version>",
--- src/backend/DslTransportHttpBackend/ApiGateway.ts
import cookie from '@fastify/cookie';
...
  await app.register(cookie);
...
    { method: 'GET', pattern: '/session' },
...
    },
  );

  app.get<{}>(
    joinPath(config.basePath, '/session'),
    {
      schema: {
        response: {
          200: z.record(z.string(), z.unknown()),
          400: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
        },
      },
    },
    async (request, reply) => {
      const cookies = request.cookies as Record<string, string | undefined>;
      if (cookies["session_id"] === undefined || cookies["session_id"] === '') {
        reply.code(400).send({
          error: {
            code: 'VALIDATION_FAILED',
            message: "Cookie 'session_id' is required",
          },
        });
        return;
      }
      const handlerInput = {
        "userId": "",
        "items": [],
        "payload": "",
        "secret": (request.cookies.session_id ?? ''),
        "threshold": 0,
      } as Parameters<typeof DslTransportHttpBackend.DslSyntaxShowcase>[0];
      let captured: CapturedResponse | undefined;
      function capture(r: CapturedResponse): void {
        if (captured !== undefined) {
          return;
        }
        captured = r;
      }
      try {
        const output = await DslTransportHttpBackend.DslSyntaxShowcase(handlerInput);
        capture({ status: 200, body: ((v: any) => (v == null ? v : {
        ...v,
        ...(v['recaptchaActionOverride'] == null
          ? {}
          : { 'recaptchaActionOverride': v['recaptchaActionOverride'] })
      }))(output) });
      } catch (err) {
        console.error('[dsl] GetSession failed', err);
        if (captured === undefined) {
          capture(errorCapture(err, 500));
        }
      }
      if (captured === undefined) {
        capture({ status: 500, body: errorResponse(ErrorCode.NO_RESPONSE, 'Block did not produce a response') });
      }
      const _resp = captured as CapturedResponse;
      if (_resp.headers !== undefined) {
        for (const [k, v] of Object.entries(_resp.headers)) {
          reply.header(k, v);
        }
      }
      reply.code(_resp.status).send(_resp.body);
```
Imports: import cookie from '@fastify/cookie';; import { z } from 'zod';; import * as DslTransportHttpBackend from './index.ts';
TypeScript / next:
```
--- app/api/v1/session/route.ts
import type { NextRequest } from 'next/server';
import { z } from 'zod';
import {
  type CapturedResponse,
  cookiesOf,
  errorCapture,
  ErrorCode,
  errorResponse,
  headersOf,
  methodNotAllowed,
  queryOf,
  registeredServer,
  Reply,
  serverNotRegistered,
} from '../../../../backend/next-server';
import * as Example from '../../../../backend';
import type { ApiGateway } from '../../../../backend/ApiGateway';

export async function GET(incoming: NextRequest): Promise<Response> {
  interface Config {
    basePath: string;
    port: number;
    host: string;
  }
  const x1 = registeredServer<{ input: Parameters<typeof ApiGateway>[0]; config: Config }>('Example.ApiGateway');
  if (x1 === undefined) {
    return serverNotRegistered('Example.ApiGateway');
  }
  const x2 = {
    response: {
      200: z.record(z.string(), z.unknown()),
      400: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
    },
  };
  const reply = new Reply(x2.response);
  const x3 = new URL(incoming.url);
  const request = {
    method: incoming.method,
    path: x3.pathname,
    params: {},
    query: queryOf(x3),
    headers: headersOf(incoming),
    cookies: cookiesOf(incoming),
  };
  await (async (): Promise<void> => {
    const cookies = request.cookies as Record<string, string | undefined>;
    if (cookies["session_id"] === undefined || cookies["session_id"] === '') {
      reply.code(400).send({
        error: {
          code: 'VALIDATION_FAILED',
          message: "Cookie 'session_id' is required",
        },
      });
      return;
    }
    const handlerInput = {
      "userId": "",
      "items": [],
      "payload": "",
      "secret": (request.cookies.session_id ?? ''),
      "threshold": 0,
    } as Parameters<typeof Example.DslSyntaxShowcase>[0];
    let captured: CapturedResponse | undefined;
    function capture(r: CapturedResponse): void {
      if (captured !== undefined) {
        return;
      }
      captured = r;
    }
    try {
      const output = await Example.DslSyntaxShowcase(handlerInput);
      capture({ status: 200, body: ((v: any) => (v == null ? v : {
      ...v,
      ...(v['recaptchaActionOverride'] == null
        ? {}
        : { 'recaptchaActionOverride': v['recaptchaActionOverride'] })
    }))(output) });
    } catch (err) {
      console.error('[dsl] GetSession failed', err);
      if (captured === undefined) {
        capture(errorCapture(err, 500));
      }
    }
    if (captured === undefined) {
      capture({ status: 500, body: errorResponse(ErrorCode.NO_RESPONSE, 'Block did not produce a response') });
    }
    const _resp = captured as CapturedResponse;
    if (_resp.headers !== undefined) {
      for (const [k, v] of Object.entries(_resp.headers)) {
        reply.header(k, v);
      }
    }
    reply.code(_resp.status).send(_resp.body);
  })();
  return reply.toResponse();
}

export async function HEAD(): Promise<Response> {
  return methodNotAllowed();
}

export async function OPTIONS(): Promise<Response> {
  return methodNotAllowed();
}

export async function POST(): Promise<Response> {
  return methodNotAllowed();
}

export async function PUT(): Promise<Response> {
  return methodNotAllowed();
}

export async function PATCH(): Promise<Response> {
  return methodNotAllowed();
}

export async function DELETE(): Promise<Response> {
  return methodNotAllowed();
}
```
Imports: import type { NextRequest } from 'next/server';; import { z } from 'zod';; import { type CapturedResponse, cookiesOf, errorCapture, ErrorCode, errorResponse, headersOf, methodNotAllowed, queryOf, registeredServer, Reply, serverNotRegistered } from '../../../../backend/next-server';; import * as Example from '../../../../backend';; import type { ApiGateway } from '../../../../backend/ApiGateway';
##### transportEvent.http.GET (InternalHealth)
DSL:
```
name: InternalHealth
transport: http
spec:
  handler:
    call: '#/DslSyntaxShowcase'
    input: '${{ "userId": "", "items": [], "payload": "", "secret": "", "threshold": 0 }}'
  method: GET
  path: /internal/health
  summary: Internal health check (API key only)
  operationId: internalHealth
  responses:
    '200':
      description: Service healthy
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
    '401':
      description: Authorization required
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
  security:
    - ApiKeyAuth
```
TypeScript / fastify:
```
--- src/backend/DslTransportHttpBackend/ApiGateway.ts
    { method: 'GET', pattern: '/internal/health' },
...
        if (captured === undefined) {
          capture(errorCapture(err, 500));
        }
      }
      if (captured === undefined) {
        capture({ status: 500, body: errorResponse(ErrorCode.NO_RESPONSE, 'Block did not produce a response') });
      }
      const _resp = captured as CapturedResponse;
      if (_resp.headers !== undefined) {
        for (const [k, v] of Object.entries(_resp.headers)) {
          reply.header(k, v);
        }
      }
      reply.code(_resp.status).send(_resp.body);
    },
  );

  app.get<{ Headers: { "x-api-key": string } }>(
    joinPath(config.basePath, '/internal/health'),
    {
      schema: {
        response: {
          200: z.record(z.string(), z.unknown()),
          401: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
        },
      },
    },
    async (request, reply) => {
      if (!(Boolean(request.headers["x-api-key"]))) {
        reply.code(401).send({ error: { code: 'AUTH_REQUIRED', message: 'Authorization required' } });
        return;
      }
      const handlerInput = {
        "userId": "",
        "items": [],
        "payload": "",
        "secret": "",
        "threshold": 0,
      } as Parameters<typeof DslTransportHttpBackend.DslSyntaxShowcase>[0];
      let captured: CapturedResponse | undefined;
      function capture(r: CapturedResponse): void {
        if (captured !== undefined) {
          return;
        }
        captured = r;
      }
      try {
        const output = await DslTransportHttpBackend.DslSyntaxShowcase(handlerInput);
        capture({ status: 200, body: ((v: any) => (v == null ? v : {
        ...v,
        ...(v['recaptchaActionOverride'] == null
          ? {}
          : { 'recaptchaActionOverride': v['recaptchaActionOverride'] })
      }))(output) });
      } catch (err) {
        console.error('[dsl] InternalHealth failed', err);
```
Imports: import { z } from 'zod';; import * as DslTransportHttpBackend from './index.ts';
TypeScript / next:
```
--- app/api/v1/internal/health/route.ts
import type { NextRequest } from 'next/server';
import { z } from 'zod';
import {
  type CapturedResponse,
  cookiesOf,
  errorCapture,
  ErrorCode,
  errorResponse,
  headersOf,
  methodNotAllowed,
  queryOf,
  registeredServer,
  Reply,
  serverNotRegistered,
} from '../../../../../backend/next-server';
import * as Example from '../../../../../backend';
import type { ApiGateway } from '../../../../../backend/ApiGateway';

export async function GET(incoming: NextRequest): Promise<Response> {
  interface Config {
    basePath: string;
    port: number;
    host: string;
  }
  const x1 = registeredServer<{ input: Parameters<typeof ApiGateway>[0]; config: Config }>('Example.ApiGateway');
  if (x1 === undefined) {
    return serverNotRegistered('Example.ApiGateway');
  }
  const x2 = {
    response: {
      200: z.record(z.string(), z.unknown()),
      401: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
    },
  };
  const reply = new Reply(x2.response);
  const x3 = new URL(incoming.url);
  const request = {
    method: incoming.method,
    path: x3.pathname,
    params: {},
    query: queryOf(x3),
    headers: headersOf(incoming),
    cookies: cookiesOf(incoming),
  };
  await (async (): Promise<void> => {
    if (!(Boolean(request.headers["x-api-key"]))) {
      reply.code(401).send({ error: { code: 'AUTH_REQUIRED', message: 'Authorization required' } });
      return;
    }
    const handlerInput = {
      "userId": "",
      "items": [],
      "payload": "",
      "secret": "",
      "threshold": 0,
    } as Parameters<typeof Example.DslSyntaxShowcase>[0];
    let captured: CapturedResponse | undefined;
    function capture(r: CapturedResponse): void {
      if (captured !== undefined) {
        return;
      }
      captured = r;
    }
    try {
      const output = await Example.DslSyntaxShowcase(handlerInput);
      capture({ status: 200, body: ((v: any) => (v == null ? v : {
      ...v,
      ...(v['recaptchaActionOverride'] == null
        ? {}
        : { 'recaptchaActionOverride': v['recaptchaActionOverride'] })
    }))(output) });
    } catch (err) {
      console.error('[dsl] InternalHealth failed', err);
      if (captured === undefined) {
        capture(errorCapture(err, 500));
      }
    }
    if (captured === undefined) {
      capture({ status: 500, body: errorResponse(ErrorCode.NO_RESPONSE, 'Block did not produce a response') });
    }
    const _resp = captured as CapturedResponse;
    if (_resp.headers !== undefined) {
      for (const [k, v] of Object.entries(_resp.headers)) {
        reply.header(k, v);
      }
    }
    reply.code(_resp.status).send(_resp.body);
  })();
  return reply.toResponse();
}

export async function HEAD(): Promise<Response> {
  return methodNotAllowed();
}

export async function OPTIONS(): Promise<Response> {
  return methodNotAllowed();
}

export async function POST(): Promise<Response> {
  return methodNotAllowed();
}

export async function PUT(): Promise<Response> {
  return methodNotAllowed();
}

export async function PATCH(): Promise<Response> {
  return methodNotAllowed();
}

export async function DELETE(): Promise<Response> {
  return methodNotAllowed();
}
```
Imports: import type { NextRequest } from 'next/server';; import { z } from 'zod';; import { type CapturedResponse, cookiesOf, errorCapture, ErrorCode, errorResponse, headersOf, methodNotAllowed, queryOf, registeredServer, Reply, serverNotRegistered } from '../../../../../backend/next-server';; import * as Example from '../../../../../backend';; import type { ApiGateway } from '../../../../../backend/ApiGateway';
##### transportEvent.http.GET (ExportReport)
DSL:
```
name: ExportReport
transport: http
spec:
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": "", "items": [], "payload": request.query.format, "secret": "", "threshold": 0
      }}
  method: GET
  path: /reports/export
  summary: Export report in multiple formats
  operationId: exportReport
  parameters:
    - name: format
      in: query
      required: true
      description: Output format
      schema:
        kind: internal
        schema:
          type: string
  responses:
    '200':
      description: Report data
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
      description: Request validation failed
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
    '401':
      description: Authorization required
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
  security:
    - BearerAuth
```
TypeScript / fastify:
```
--- src/backend/DslTransportHttpBackend/ApiGateway.ts
    { method: 'GET', pattern: '/reports/export' },
...
        if (captured === undefined) {
          capture(errorCapture(err, 500));
        }
      }
      if (captured === undefined) {
        capture({ status: 500, body: errorResponse(ErrorCode.NO_RESPONSE, 'Block did not produce a response') });
      }
      const _resp = captured as CapturedResponse;
      if (_resp.headers !== undefined) {
        for (const [k, v] of Object.entries(_resp.headers)) {
          reply.header(k, v);
        }
      }
      reply.code(_resp.status).send(_resp.body);
    },
  );

  app.get<{ Querystring: { "format": string }; Headers: { "authorization": string } }>(
    joinPath(config.basePath, '/reports/export'),
    {
      schema: {
        querystring: z.looseObject({
          format: z.string(),
        }),
        response: {
          200: z.record(z.string(), z.unknown()),
          400: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
          401: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
        },
      },
    },
    async (request, reply) => {
      if (!(
        (typeof request.headers['authorization'] === 'string' &&
        request.headers['authorization'].toLowerCase().startsWith('bearer '))
      )) {
        reply.code(401).send({ error: { code: 'AUTH_REQUIRED', message: 'Authorization required' } });
        return;
      }
      const handlerInput = {
        "userId": "",
        "items": [],
        "payload": request.query.format,
        "secret": "",
        "threshold": 0,
      } as Parameters<typeof DslTransportHttpBackend.DslSyntaxShowcase>[0];
      let captured: CapturedResponse | undefined;
      function capture(r: CapturedResponse): void {
        if (captured !== undefined) {
          return;
        }
        captured = r;
      }
      try {
        const output = await DslTransportHttpBackend.DslSyntaxShowcase(handlerInput);
        capture({ status: 200, body: ((v: any) => (v == null ? v : {
        ...v,
        ...(v['recaptchaActionOverride'] == null
          ? {}
          : { 'recaptchaActionOverride': v['recaptchaActionOverride'] })
      }))(output) });
      } catch (err) {
        console.error('[dsl] ExportReport failed', err);
```
Imports: import { z } from 'zod';; import * as DslTransportHttpBackend from './index.ts';
TypeScript / next:
```
--- app/api/v1/reports/export/route.ts
import type { NextRequest } from 'next/server';
import { z } from 'zod';
import {
  type CapturedResponse,
  cookiesOf,
  errorCapture,
  ErrorCode,
  errorResponse,
  headersOf,
  methodNotAllowed,
  queryOf,
  registeredServer,
  Reply,
  serverNotRegistered,
  validated,
} from '../../../../../backend/next-server';
import * as Example from '../../../../../backend';
import type { ApiGateway } from '../../../../../backend/ApiGateway';

export async function GET(incoming: NextRequest): Promise<Response> {
  interface Config {
    basePath: string;
    port: number;
    host: string;
  }
  const x1 = registeredServer<{ input: Parameters<typeof ApiGateway>[0]; config: Config }>('Example.ApiGateway');
  if (x1 === undefined) {
    return serverNotRegistered('Example.ApiGateway');
  }
  const x2 = {
    querystring: z.looseObject({
      format: z.string(),
    }),
    response: {
      200: z.record(z.string(), z.unknown()),
      400: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
      401: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
    },
  };
  const reply = new Reply(x2.response);
  const x3 = new URL(incoming.url);
  const x4 = validated('querystring', x2.querystring, queryOf(x3));
  if (!x4.ok) {
    return x4.response;
  }
  const request = {
    method: incoming.method,
    path: x3.pathname,
    params: {},
    query: x4.value,
    headers: headersOf(incoming),
    cookies: cookiesOf(incoming),
  };
  await (async (): Promise<void> => {
    if (!(
      (typeof request.headers['authorization'] === 'string' &&
      request.headers['authorization'].toLowerCase().startsWith('bearer '))
    )) {
      reply.code(401).send({ error: { code: 'AUTH_REQUIRED', message: 'Authorization required' } });
      return;
    }
    const handlerInput = {
      "userId": "",
      "items": [],
      "payload": request.query.format,
      "secret": "",
      "threshold": 0,
    } as Parameters<typeof Example.DslSyntaxShowcase>[0];
    let captured: CapturedResponse | undefined;
    function capture(r: CapturedResponse): void {
      if (captured !== undefined) {
        return;
      }
      captured = r;
    }
    try {
      const output = await Example.DslSyntaxShowcase(handlerInput);
      capture({ status: 200, body: ((v: any) => (v == null ? v : {
      ...v,
      ...(v['recaptchaActionOverride'] == null
        ? {}
        : { 'recaptchaActionOverride': v['recaptchaActionOverride'] })
    }))(output) });
    } catch (err) {
      console.error('[dsl] ExportReport failed', err);
      if (captured === undefined) {
        capture(errorCapture(err, 500));
      }
    }
    if (captured === undefined) {
      capture({ status: 500, body: errorResponse(ErrorCode.NO_RESPONSE, 'Block did not produce a response') });
    }
    const _resp = captured as CapturedResponse;
    if (_resp.headers !== undefined) {
      for (const [k, v] of Object.entries(_resp.headers)) {
        reply.header(k, v);
      }
    }
    reply.code(_resp.status).send(_resp.body);
  })();
  return reply.toResponse();
}

export async function HEAD(): Promise<Response> {
  return methodNotAllowed();
}

export async function OPTIONS(): Promise<Response> {
  return methodNotAllowed();
}

export async function POST(): Promise<Response> {
  return methodNotAllowed();
}

export async function PUT(): Promise<Response> {
  return methodNotAllowed();
}

export async function PATCH(): Promise<Response> {
  return methodNotAllowed();
}

export async function DELETE(): Promise<Response> {
  return methodNotAllowed();
}
```
Imports: import type { NextRequest } from 'next/server';; import { z } from 'zod';; import { type CapturedResponse, cookiesOf, errorCapture, ErrorCode, errorResponse, headersOf, methodNotAllowed, queryOf, registeredServer, Reply, serverNotRegistered, validated } from '../../../../../backend/next-server';; import * as Example from '../../../../../backend';; import type { ApiGateway } from '../../../../../backend/ApiGateway';
##### transportEvent.http.GET (LegacySearch)
DSL:
```
name: LegacySearch
transport: http
spec:
  handler:
    call: '#/DslSyntaxShowcase'
    input: '${{ "userId": "", "items": [], "payload": request.query.q, "secret": "", "threshold": 0 }}'
  method: GET
  path: /search
  summary: Legacy search endpoint
  operationId: legacySearch
  deprecated: true
  parameters:
    - name: q
      in: query
      required: true
      description: Search query
      schema:
        kind: internal
        schema:
          type: string
  responses:
    '200':
      description: Search results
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
      description: Request validation failed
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
TypeScript / fastify:
```
--- src/backend/DslTransportHttpBackend/ApiGateway.ts
    { method: 'GET', pattern: '/search' },
...
        if (captured === undefined) {
          capture(errorCapture(err, 500));
        }
      }
      if (captured === undefined) {
        capture({ status: 500, body: errorResponse(ErrorCode.NO_RESPONSE, 'Block did not produce a response') });
      }
      const _resp = captured as CapturedResponse;
      if (_resp.headers !== undefined) {
        for (const [k, v] of Object.entries(_resp.headers)) {
          reply.header(k, v);
        }
      }
      reply.code(_resp.status).send(_resp.body);
    },
  );

  // @deprecated
  app.get<{ Querystring: { "q": string } }>(
    joinPath(config.basePath, '/search'),
    {
      schema: {
        querystring: z.looseObject({
          q: z.string(),
        }),
        response: {
          200: z.record(z.string(), z.unknown()),
          400: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
        },
      },
    },
    async (request, reply) => {
      const handlerInput = {
        "userId": "",
        "items": [],
        "payload": request.query.q,
        "secret": "",
        "threshold": 0,
      } as Parameters<typeof DslTransportHttpBackend.DslSyntaxShowcase>[0];
      let captured: CapturedResponse | undefined;
      function capture(r: CapturedResponse): void {
        if (captured !== undefined) {
          return;
        }
        captured = r;
      }
      try {
        const output = await DslTransportHttpBackend.DslSyntaxShowcase(handlerInput);
        capture({ status: 200, body: ((v: any) => (v == null ? v : {
        ...v,
        ...(v['recaptchaActionOverride'] == null
          ? {}
          : { 'recaptchaActionOverride': v['recaptchaActionOverride'] })
      }))(output) });
      } catch (err) {
        console.error('[dsl] LegacySearch failed', err);
```
Imports: import { z } from 'zod';; import * as DslTransportHttpBackend from './index.ts';
TypeScript / next:
```
--- app/api/v1/search/route.ts
import type { NextRequest } from 'next/server';
import { z } from 'zod';
import {
  type CapturedResponse,
  cookiesOf,
  errorCapture,
  ErrorCode,
  errorResponse,
  headersOf,
  methodNotAllowed,
  queryOf,
  registeredServer,
  Reply,
  serverNotRegistered,
  validated,
} from '../../../../backend/next-server';
import * as Example from '../../../../backend';
import type { ApiGateway } from '../../../../backend/ApiGateway';

// @deprecated
export async function GET(incoming: NextRequest): Promise<Response> {
  interface Config {
    basePath: string;
    port: number;
    host: string;
  }
  const x1 = registeredServer<{ input: Parameters<typeof ApiGateway>[0]; config: Config }>('Example.ApiGateway');
  if (x1 === undefined) {
    return serverNotRegistered('Example.ApiGateway');
  }
  const x2 = {
    querystring: z.looseObject({
      q: z.string(),
    }),
    response: {
      200: z.record(z.string(), z.unknown()),
      400: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
    },
  };
  const reply = new Reply(x2.response);
  const x3 = new URL(incoming.url);
  const x4 = validated('querystring', x2.querystring, queryOf(x3));
  if (!x4.ok) {
    return x4.response;
  }
  const request = {
    method: incoming.method,
    path: x3.pathname,
    params: {},
    query: x4.value,
    headers: headersOf(incoming),
    cookies: cookiesOf(incoming),
  };
  await (async (): Promise<void> => {
    const handlerInput = {
      "userId": "",
      "items": [],
      "payload": request.query.q,
      "secret": "",
      "threshold": 0,
    } as Parameters<typeof Example.DslSyntaxShowcase>[0];
    let captured: CapturedResponse | undefined;
    function capture(r: CapturedResponse): void {
      if (captured !== undefined) {
        return;
      }
      captured = r;
    }
    try {
      const output = await Example.DslSyntaxShowcase(handlerInput);
      capture({ status: 200, body: ((v: any) => (v == null ? v : {
      ...v,
      ...(v['recaptchaActionOverride'] == null
        ? {}
        : { 'recaptchaActionOverride': v['recaptchaActionOverride'] })
    }))(output) });
    } catch (err) {
      console.error('[dsl] LegacySearch failed', err);
      if (captured === undefined) {
        capture(errorCapture(err, 500));
      }
    }
    if (captured === undefined) {
      capture({ status: 500, body: errorResponse(ErrorCode.NO_RESPONSE, 'Block did not produce a response') });
    }
    const _resp = captured as CapturedResponse;
    if (_resp.headers !== undefined) {
      for (const [k, v] of Object.entries(_resp.headers)) {
        reply.header(k, v);
      }
    }
    reply.code(_resp.status).send(_resp.body);
  })();
  return reply.toResponse();
}

export async function HEAD(): Promise<Response> {
  return methodNotAllowed();
}

export async function OPTIONS(): Promise<Response> {
  return methodNotAllowed();
}

export async function POST(): Promise<Response> {
  return methodNotAllowed();
}

export async function PUT(): Promise<Response> {
  return methodNotAllowed();
}

export async function PATCH(): Promise<Response> {
  return methodNotAllowed();
}

export async function DELETE(): Promise<Response> {
  return methodNotAllowed();
}
```
Imports: import type { NextRequest } from 'next/server';; import { z } from 'zod';; import { type CapturedResponse, cookiesOf, errorCapture, ErrorCode, errorResponse, headersOf, methodNotAllowed, queryOf, registeredServer, Reply, serverNotRegistered, validated } from '../../../../backend/next-server';; import * as Example from '../../../../backend';; import type { ApiGateway } from '../../../../backend/ApiGateway';

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/coffee-shop/backend/order-intake/Qebg4V3i4Q5-W1_h0kNLH.yaml at OrderIntakeApi:
```yaml
kind: http
paths:
  - name: SubmitBasketPost
    transport: http
    spec:
      handler:
        call: '#/SubmitBasketHandler'
        input: '${{ "storeId": request.body.storeId, "lines": request.body.lines }}'
        callbacks:
          accepted: request.send
          rejected: request.send
      method: POST
      path: /baskets
      summary: Submit a basket for pricing and reservation
      operationId: submitBasket
      requestBody:
        required: true
        content:
          application/json:
            schema:
              kind: internal
              schema:
                type: object
                required:
                  - storeId
                  - lines
                properties:
                  storeId:
                    type: string
                  lines:
                    type: array
# ... the rest of this piece is cut
```

### transportEvent http/POST
HTTP endpoint spec — flat OpenAPI 3.0.4 Operation Object

#### Facts
A path of the http transport of a custom backend graph; the graph language and framework decide the server it is emitted for.

#### Fields
- spec.method: "POST", required

##### BackendHttpPathSpec - spelled out above, at its first use.

##### BackendTransportHandler - spelled out above, at its first use.

##### LogicHttpMethod - HTTP method used in a logic http step
Members: "GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS", "HEAD", "TRACE"

##### BackendHttpParameter - spelled out above, at its first use.

##### BackendHttpRequestBody - spelled out above, at its first use.

##### BackendHttpResponse - spelled out above, at its first use.

#### What it compiles into
##### transportEvent.http.POST (CreateUser)
DSL:
```
name: CreateUser
transport: http
spec:
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": text.uuid(), "items": [], "payload": json.marshal(request.body), "secret": "",
      "threshold": 0 }}
  method: POST
  path: /users
  summary: Create a new user
  operationId: createUser
  requestBody:
    required: true
    description: User creation payload
    content:
      application/json:
        schema:
          kind: internal
          schema:
            type: object
  responses:
    '201':
      description: User created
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
      description: Request validation failed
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
    '401':
      description: Authorization required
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
  security:
    - BearerAuth
```
TypeScript / fastify:
```
--- src/backend/DslTransportHttpBackend/ApiGateway.ts
  export const PostUsersBody = z.record(z.string(), z.unknown());
  export type PostUsersBody = z.infer<typeof Schemas.PostUsersBody>;
...
    ['POST ' + joinPath(config.basePath, '/users'), ['application/json']],
...
    { method: 'POST', pattern: '/users' },
...
  app.post<{ Headers: { "authorization": string }; Body: Schemas.PostUsersBody }>(
    joinPath(config.basePath, '/users'),
    {
      schema: {
        body: Schemas.PostUsersBody,
        response: {
          201: z.record(z.string(), z.unknown()),
          400: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
          401: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
        },
      },
    },
    async (request, reply) => {
      if (!(
        (typeof request.headers['authorization'] === 'string' &&
        request.headers['authorization'].toLowerCase().startsWith('bearer '))
      )) {
        reply.code(401).send({ error: { code: 'AUTH_REQUIRED', message: 'Authorization required' } });
        return;
      }
      let handlerInput: Parameters<typeof DslTransportHttpBackend.DslSyntaxShowcase>[0];
      try {
        handlerInput = {
          "userId": crypto.randomUUID(),
          "items": [],
          "payload": runtime.jsonMarshal(request.body),
          "secret": "",
          "threshold": 0,
        } as Parameters<typeof DslTransportHttpBackend.DslSyntaxShowcase>[0];
      } catch (err) {
        console.error('[dsl] CreateUser failed', err);
        const _prep = errorCapture(err, 400);
        reply.code(_prep.status).send(_prep.body);
        return;
      }
      let captured: CapturedResponse | undefined;
      function capture(r: CapturedResponse): void {
        if (captured !== undefined) {
          return;
        }
        captured = r;
      }
      try {
        const output = await DslTransportHttpBackend.DslSyntaxShowcase(handlerInput);
        capture({ status: 201, body: ((v: any) => (v == null ? v : {
        ...v,
        ...(v['recaptchaActionOverride'] == null
          ? {}
          : { 'recaptchaActionOverride': v['recaptchaActionOverride'] })
      }))(output) });
      } catch (err) {
        console.error('[dsl] CreateUser failed', err);
        if (captured === undefined) {
          capture(errorCapture(err, 500));
        }
      }
      if (captured === undefined) {
        capture({ status: 500, body: errorResponse(ErrorCode.NO_RESPONSE, 'Block did not produce a response') });
      }
      const _resp = captured as CapturedResponse;
      if (_resp.headers !== undefined) {
        for (const [k, v] of Object.entries(_resp.headers)) {
          reply.header(k, v);
        }
      }
      reply.code(_resp.status).send(_resp.body);
    },
  );

  app.put<{ Params: { "id": string }; Headers: { "authorization": string }; Body: Schemas.PostUsersBody }>(
...
        body: Schemas.PostUsersBody,
...
  app.patch<{ Params: { "id": string }; Headers: { "authorization": string }; Body: Schemas.PostUsersBody }>(
...
        body: Schemas.PostUsersBody,
```
Imports: import { z } from 'zod';; import * as DslTransportHttpBackend from './index.ts';; import { runtime } from '../../runtime/index.ts';
Runtime helpers: jsonMarshal
TypeScript / next:
```
--- app/api/v1/users/route.ts
  readBody,
...
import { runtime } from '../../../../../runtime';
...
namespace Schemas {
  export const PostUsersBody = z.record(z.string(), z.unknown());
  export type PostUsersBody = z.infer<typeof Schemas.PostUsersBody>;
}
...
export async function POST(incoming: NextRequest): Promise<Response> {
  interface Config {
    basePath: string;
    port: number;
    host: string;
  }
  const x1 = registeredServer<{ input: Parameters<typeof ApiGateway>[0]; config: Config }>('Example.ApiGateway');
  if (x1 === undefined) {
    return serverNotRegistered('Example.ApiGateway');
  }
  const x2 = {
    body: Schemas.PostUsersBody,
    response: {
      201: z.record(z.string(), z.unknown()),
      400: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
      401: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
    },
  };
  const reply = new Reply(x2.response);
  const x3 = new URL(incoming.url);
  const x4 = await readBody(incoming, { mediaType: 'application/json', kind: 'json', required: true });
  if (!x4.ok) {
    return x4.response;
  }
  const x5 = validated('body', x2.body, x4.value);
  if (!x5.ok) {
    return x5.response;
  }
  const request = {
    method: incoming.method,
    path: x3.pathname,
    params: {},
    query: queryOf(x3),
    headers: headersOf(incoming),
    cookies: cookiesOf(incoming),
    body: x5.value,
  };
  await (async (): Promise<void> => {
    if (!(
      (typeof request.headers['authorization'] === 'string' &&
      request.headers['authorization'].toLowerCase().startsWith('bearer '))
    )) {
      reply.code(401).send({ error: { code: 'AUTH_REQUIRED', message: 'Authorization required' } });
      return;
    }
    let handlerInput: Parameters<typeof Example.DslSyntaxShowcase>[0];
    try {
      handlerInput = {
        "userId": crypto.randomUUID(),
        "items": [],
        "payload": runtime.jsonMarshal(request.body),
        "secret": "",
        "threshold": 0,
      } as Parameters<typeof Example.DslSyntaxShowcase>[0];
    } catch (err) {
      console.error('[dsl] CreateUser failed', err);
      const _prep = errorCapture(err, 400);
      reply.code(_prep.status).send(_prep.body);
      return;
    }
    let captured: CapturedResponse | undefined;
    function capture(r: CapturedResponse): void {
      if (captured !== undefined) {
        return;
      }
      captured = r;
    }
    try {
      const output = await Example.DslSyntaxShowcase(handlerInput);
      capture({ status: 201, body: ((v: any) => (v == null ? v : {
      ...v,
      ...(v['recaptchaActionOverride'] == null
        ? {}
        : { 'recaptchaActionOverride': v['recaptchaActionOverride'] })
    }))(output) });
    } catch (err) {
      console.error('[dsl] CreateUser failed', err);
      if (captured === undefined) {
        capture(errorCapture(err, 500));
      }
    }
    if (captured === undefined) {
      capture({ status: 500, body: errorResponse(ErrorCode.NO_RESPONSE, 'Block did not produce a response') });
    }
    const _resp = captured as CapturedResponse;
    if (_resp.headers !== undefined) {
      for (const [k, v] of Object.entries(_resp.headers)) {
        reply.header(k, v);
      }
    }
    reply.code(_resp.status).send(_resp.body);
  })();
  return reply.toResponse();
```
Imports: import { type CapturedResponse, cookiesOf, errorCapture, ErrorCode, errorResponse, headersOf, methodNotAllowed, queryOf, readBody, registeredServer, Reply, serverNotRegistered, validated } from '../../../../backend/next-server';; import { runtime } from '../../../../../runtime';; import type { NextRequest } from 'next/server';; import { z } from 'zod';; import * as Example from '../../../../backend';; import type { ApiGateway } from '../../../../backend/ApiGateway';
Runtime helpers: jsonMarshal
##### transportEvent.http.POST (UploadAvatar)
DSL:
```
name: UploadAvatar
transport: http
spec:
  handler:
    call: '#/DslSyntaxShowcase'
    input: '${{ "userId": request.params.id, "items": [], "payload": "", "secret": "", "threshold": 0 }}'
  method: POST
  path: /users/{id}/avatar
  summary: Upload user avatar (binary)
  operationId: uploadAvatar
  parameters:
    - name: id
      in: path
      required: true
      schema:
        kind: internal
        schema:
          type: string
  requestBody:
    required: true
    content:
      application/octet-stream:
        schema:
          kind: internal
          schema:
            type: string
            format: binary
  responses:
    '200':
      description: Avatar uploaded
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
      description: Request validation failed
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
    '401':
      description: Authorization required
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
  security:
    - BearerAuth
```
TypeScript / fastify:
```
--- src/backend/DslTransportHttpBackend/ApiGateway.ts
  const _routeMediaTypes = new Map<string, readonly string[]>([
    ['POST ' + joinPath(config.basePath, '/users'), ['application/json']],
    ['PUT ' + joinPath(config.basePath, '/users/:id'), ['application/json']],
    ['PATCH ' + joinPath(config.basePath, '/users/:id'), ['application/json']],
    ['POST ' + joinPath(config.basePath, '/users/:id/avatar'), ['application/octet-stream']],
...
    const allowed = _routeMediaTypes.get(routeKey);
    if (allowed === undefined) {
...
    if (!allowed.includes(ct)) {
...
        ct === ''
          ? 'Content-Type must be ' + allowed.join(', ')
          : 'Content-Type \'' + ct + '\' is not supported; expected ' + allowed.join(', '),
...
  app.addContentTypeParser(
    'application/octet-stream',
    { parseAs: 'buffer' },
    (_req, body, done) => {
      done(null, new Uint8Array(body as Uint8Array));
    },
  );
...
    { method: 'POST', pattern: '/users/:id/avatar' },
...
        if (captured === undefined) {
          capture(errorCapture(err, 500));
        }
      }
      if (captured === undefined) {
        capture({ status: 500, body: errorResponse(ErrorCode.NO_RESPONSE, 'Block did not produce a response') });
      }
      const _resp = captured as CapturedResponse;
      if (_resp.headers !== undefined) {
        for (const [k, v] of Object.entries(_resp.headers)) {
          reply.header(k, v);
        }
      }
      reply.code(_resp.status).send(_resp.body);
    },
  );

  app.post<{ Params: { "id": string }; Headers: { "authorization": string }; Body: Uint8Array }>(
    joinPath(config.basePath, '/users/:id/avatar'),
    {
      schema: {
        params: z.object({
          id: z.string(),
        }),
        body: z.instanceof(Uint8Array).refine((b) => b.length > 0, { message: 'Request body is required' }),
        response: {
          200: z.record(z.string(), z.unknown()),
          400: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
          401: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
        },
      },
    },
    async (request, reply) => {
      if (!(
        (typeof request.headers['authorization'] === 'string' &&
        request.headers['authorization'].toLowerCase().startsWith('bearer '))
      )) {
        reply.code(401).send({ error: { code: 'AUTH_REQUIRED', message: 'Authorization required' } });
        return;
      }
      const handlerInput = {
        "userId": request.params.id,
        "items": [],
        "payload": "",
        "secret": "",
        "threshold": 0,
      } as Parameters<typeof DslTransportHttpBackend.DslSyntaxShowcase>[0];
      let captured: CapturedResponse | undefined;
      function capture(r: CapturedResponse): void {
        if (captured !== undefined) {
          return;
        }
        captured = r;
      }
      try {
        const output = await DslTransportHttpBackend.DslSyntaxShowcase(handlerInput);
        capture({ status: 200, body: ((v: any) => (v == null ? v : {
        ...v,
        ...(v['recaptchaActionOverride'] == null
          ? {}
          : { 'recaptchaActionOverride': v['recaptchaActionOverride'] })
      }))(output) });
      } catch (err) {
        console.error('[dsl] UploadAvatar failed', err);
```
Imports: import { z } from 'zod';; import * as DslTransportHttpBackend from './index.ts';
TypeScript / next:
```
--- app/api/v1/users/[id]/avatar/route.ts
import type { NextRequest } from 'next/server';
import { z } from 'zod';
import {
  type CapturedResponse,
  cookiesOf,
  errorCapture,
  ErrorCode,
  errorResponse,
  headersOf,
  methodNotAllowed,
  queryOf,
  readBody,
  registeredServer,
  Reply,
  serverNotRegistered,
  validated,
} from '../../../../../../backend/next-server';
import * as Example from '../../../../../../backend';
import type { ApiGateway } from '../../../../../../backend/ApiGateway';

export async function GET(): Promise<Response> {
  return methodNotAllowed();
}

export async function HEAD(): Promise<Response> {
  return methodNotAllowed();
}

export async function OPTIONS(): Promise<Response> {
  return methodNotAllowed();
}

export async function POST(
  incoming: NextRequest,
  route: { params: Promise<{ "id": string }> },
): Promise<Response> {
  interface Config {
    basePath: string;
    port: number;
    host: string;
  }
  const x1 = registeredServer<{ input: Parameters<typeof ApiGateway>[0]; config: Config }>('Example.ApiGateway');
  if (x1 === undefined) {
    return serverNotRegistered('Example.ApiGateway');
  }
  const x2 = {
    params: z.object({
      id: z.string(),
    }),
    body: z.instanceof(Uint8Array).refine((b) => b.length > 0, { message: 'Request body is required' }),
    response: {
      200: z.record(z.string(), z.unknown()),
      400: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
      401: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
    },
  };
  const reply = new Reply(x2.response);
  const x3 = new URL(incoming.url);
  const x4 = await readBody(incoming, { mediaType: 'application/octet-stream', kind: 'binary', required: true });
  if (!x4.ok) {
    return x4.response;
  }
  const x5 = await route.params;
  const x6 = validated('params', x2.params, { "id": x5["id"] });
  if (!x6.ok) {
    return x6.response;
  }
  const x7 = validated('body', x2.body, x4.value);
  if (!x7.ok) {
    return x7.response;
  }
  const request = {
    method: incoming.method,
    path: x3.pathname,
    params: x6.value,
    query: queryOf(x3),
    headers: headersOf(incoming),
    cookies: cookiesOf(incoming),
    body: x7.value,
  };
  await (async (): Promise<void> => {
    if (!(
      (typeof request.headers['authorization'] === 'string' &&
      request.headers['authorization'].toLowerCase().startsWith('bearer '))
    )) {
      reply.code(401).send({ error: { code: 'AUTH_REQUIRED', message: 'Authorization required' } });
      return;
    }
    const handlerInput = {
      "userId": request.params.id,
      "items": [],
      "payload": "",
      "secret": "",
      "threshold": 0,
    } as Parameters<typeof Example.DslSyntaxShowcase>[0];
    let captured: CapturedResponse | undefined;
    function capture(r: CapturedResponse): void {
      if (captured !== undefined) {
        return;
      }
      captured = r;
    }
    try {
      const output = await Example.DslSyntaxShowcase(handlerInput);
      capture({ status: 200, body: ((v: any) => (v == null ? v : {
      ...v,
      ...(v['recaptchaActionOverride'] == null
        ? {}
        : { 'recaptchaActionOverride': v['recaptchaActionOverride'] })
    }))(output) });
    } catch (err) {
      console.error('[dsl] UploadAvatar failed', err);
      if (captured === undefined) {
        capture(errorCapture(err, 500));
      }
    }
    if (captured === undefined) {
      capture({ status: 500, body: errorResponse(ErrorCode.NO_RESPONSE, 'Block did not produce a response') });
    }
    const _resp = captured as CapturedResponse;
    if (_resp.headers !== undefined) {
      for (const [k, v] of Object.entries(_resp.headers)) {
        reply.header(k, v);
      }
    }
    reply.code(_resp.status).send(_resp.body);
  })();
  return reply.toResponse();
}

export async function PUT(): Promise<Response> {
  return methodNotAllowed();
}

export async function PATCH(): Promise<Response> {
  return methodNotAllowed();
}

export async function DELETE(): Promise<Response> {
  return methodNotAllowed();
}
```
Imports: import type { NextRequest } from 'next/server';; import { z } from 'zod';; import { type CapturedResponse, cookiesOf, errorCapture, ErrorCode, errorResponse, headersOf, methodNotAllowed, queryOf, readBody, registeredServer, Reply, serverNotRegistered, validated } from '../../../../../../backend/next-server';; import * as Example from '../../../../../../backend';; import type { ApiGateway } from '../../../../../../backend/ApiGateway';

#### Example (technical capability)
The same, word for word, as under "transportEvent http/GET" above.

### transportEvent http/PUT
HTTP endpoint spec — flat OpenAPI 3.0.4 Operation Object

#### Facts
A path of the http transport of a custom backend graph; the graph language and framework decide the server it is emitted for.

#### Fields
- spec.method: "PUT", required

##### BackendHttpPathSpec - spelled out above, at its first use.

##### BackendTransportHandler - spelled out above, at its first use.

##### LogicHttpMethod - HTTP method used in a logic http step
Members: "GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS", "HEAD", "TRACE"

##### BackendHttpParameter - spelled out above, at its first use.

##### BackendHttpRequestBody - spelled out above, at its first use.

##### BackendHttpResponse - spelled out above, at its first use.

#### What it compiles into
##### transportEvent.http.PUT (UpdateUser)
DSL:
```
name: UpdateUser
transport: http
spec:
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": request.params.id, "items": [], "payload": json.marshal(request.body), "secret":
      "", "threshold": 0 }}
  method: PUT
  path: /users/{id}
  summary: Replace a user
  operationId: updateUser
  parameters:
    - name: id
      in: path
      required: true
      schema:
        kind: internal
        schema:
          type: string
  requestBody:
    required: true
    content:
      application/json:
        schema:
          kind: internal
          schema:
            type: object
  responses:
    '200':
      description: User updated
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
      description: Request validation failed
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
    '401':
      description: Authorization required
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
    '404':
      description: User not found
  security:
    - BearerAuth
```
TypeScript / fastify:
```
--- src/backend/DslTransportHttpBackend/ApiGateway.ts
    ['PUT ' + joinPath(config.basePath, '/users/:id'), ['application/json']],
...
    { method: 'PUT', pattern: '/users/:id' },
...
        if (captured === undefined) {
          capture(errorCapture(err, 500));
        }
      }
      if (captured === undefined) {
        capture({ status: 500, body: errorResponse(ErrorCode.NO_RESPONSE, 'Block did not produce a response') });
      }
      const _resp = captured as CapturedResponse;
      if (_resp.headers !== undefined) {
        for (const [k, v] of Object.entries(_resp.headers)) {
          reply.header(k, v);
        }
      }
      reply.code(_resp.status).send(_resp.body);
    },
  );

  app.put<{ Params: { "id": string }; Headers: { "authorization": string }; Body: Schemas.PostUsersBody }>(
    joinPath(config.basePath, '/users/:id'),
    {
      schema: {
        params: z.object({
          id: z.string(),
        }),
        body: Schemas.PostUsersBody,
        response: {
          200: z.record(z.string(), z.unknown()),
          400: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
          401: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
          404: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
        },
      },
    },
    async (request, reply) => {
      if (!(
        (typeof request.headers['authorization'] === 'string' &&
        request.headers['authorization'].toLowerCase().startsWith('bearer '))
      )) {
        reply.code(401).send({ error: { code: 'AUTH_REQUIRED', message: 'Authorization required' } });
        return;
      }
      let handlerInput: Parameters<typeof DslTransportHttpBackend.DslSyntaxShowcase>[0];
      try {
        handlerInput = {
          "userId": request.params.id,
          "items": [],
          "payload": runtime.jsonMarshal(request.body),
          "secret": "",
          "threshold": 0,
        } as Parameters<typeof DslTransportHttpBackend.DslSyntaxShowcase>[0];
      } catch (err) {
        console.error('[dsl] UpdateUser failed', err);
        const _prep = errorCapture(err, 400);
        reply.code(_prep.status).send(_prep.body);
        return;
      }
      let captured: CapturedResponse | undefined;
      function capture(r: CapturedResponse): void {
        if (captured !== undefined) {
          return;
        }
        captured = r;
      }
      try {
        const output = await DslTransportHttpBackend.DslSyntaxShowcase(handlerInput);
        capture({ status: 200, body: ((v: any) => (v == null ? v : {
        ...v,
        ...(v['recaptchaActionOverride'] == null
          ? {}
          : { 'recaptchaActionOverride': v['recaptchaActionOverride'] })
      }))(output) });
      } catch (err) {
        console.error('[dsl] UpdateUser failed', err);
```
Imports: import { z } from 'zod';; import * as DslTransportHttpBackend from './index.ts';; import { runtime } from '../../runtime/index.ts';
Runtime helpers: jsonMarshal
TypeScript / next:
```
--- app/api/v1/users/[id]/route.ts
  export const PutUsersIdBody = z.record(z.string(), z.unknown());
  export type PutUsersIdBody = z.infer<typeof Schemas.PutUsersIdBody>;
...
export async function PUT(
  incoming: NextRequest,
  route: { params: Promise<{ "id": string }> },
): Promise<Response> {
  interface Config {
    basePath: string;
    port: number;
    host: string;
  }
  const x1 = registeredServer<{ input: Parameters<typeof ApiGateway>[0]; config: Config }>('Example.ApiGateway');
  if (x1 === undefined) {
    return serverNotRegistered('Example.ApiGateway');
  }
  const x2 = {
    params: z.object({
      id: z.string(),
    }),
    body: Schemas.PutUsersIdBody,
    response: {
      200: z.record(z.string(), z.unknown()),
      400: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
      401: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
      404: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
    },
  };
  const reply = new Reply(x2.response);
  const x3 = new URL(incoming.url);
  const x4 = await readBody(incoming, { mediaType: 'application/json', kind: 'json', required: true });
  if (!x4.ok) {
    return x4.response;
  }
  const x5 = await route.params;
  const x6 = validated('params', x2.params, { "id": x5["id"] });
  if (!x6.ok) {
    return x6.response;
  }
  const x7 = validated('body', x2.body, x4.value);
  if (!x7.ok) {
    return x7.response;
  }
  const request = {
    method: incoming.method,
    path: x3.pathname,
    params: x6.value,
    query: queryOf(x3),
    headers: headersOf(incoming),
    cookies: cookiesOf(incoming),
    body: x7.value,
  };
  await (async (): Promise<void> => {
    if (!(
      (typeof request.headers['authorization'] === 'string' &&
      request.headers['authorization'].toLowerCase().startsWith('bearer '))
    )) {
      reply.code(401).send({ error: { code: 'AUTH_REQUIRED', message: 'Authorization required' } });
      return;
    }
    let handlerInput: Parameters<typeof Example.DslSyntaxShowcase>[0];
    try {
      handlerInput = {
        "userId": request.params.id,
        "items": [],
        "payload": runtime.jsonMarshal(request.body),
        "secret": "",
        "threshold": 0,
      } as Parameters<typeof Example.DslSyntaxShowcase>[0];
    } catch (err) {
      console.error('[dsl] UpdateUser failed', err);
      const _prep = errorCapture(err, 400);
      reply.code(_prep.status).send(_prep.body);
      return;
    }
    let captured: CapturedResponse | undefined;
    function capture(r: CapturedResponse): void {
      if (captured !== undefined) {
        return;
      }
      captured = r;
    }
    try {
      const output = await Example.DslSyntaxShowcase(handlerInput);
      capture({ status: 200, body: ((v: any) => (v == null ? v : {
      ...v,
      ...(v['recaptchaActionOverride'] == null
        ? {}
        : { 'recaptchaActionOverride': v['recaptchaActionOverride'] })
    }))(output) });
    } catch (err) {
      console.error('[dsl] UpdateUser failed', err);
      if (captured === undefined) {
        capture(errorCapture(err, 500));
      }
    }
    if (captured === undefined) {
      capture({ status: 500, body: errorResponse(ErrorCode.NO_RESPONSE, 'Block did not produce a response') });
    }
    const _resp = captured as CapturedResponse;
    if (_resp.headers !== undefined) {
      for (const [k, v] of Object.entries(_resp.headers)) {
        reply.header(k, v);
      }
    }
    reply.code(_resp.status).send(_resp.body);
  })();
  return reply.toResponse();
...
    body: Schemas.PutUsersIdBody,
```
Imports: import type { NextRequest } from 'next/server';; import { z } from 'zod';; import { type CapturedResponse, cookiesOf, errorCapture, ErrorCode, errorResponse, headersOf, methodNotAllowed, queryOf, readBody, registeredServer, Reply, serverNotRegistered, validated } from '../../../../../backend/next-server';; import * as Example from '../../../../../backend';; import type { ApiGateway } from '../../../../../backend/ApiGateway';; import { runtime } from '../../../../../../runtime';
Runtime helpers: jsonMarshal

#### Example (technical capability)
The same, word for word, as under "transportEvent http/GET" above.

### transportEvent http/PATCH
HTTP endpoint spec — flat OpenAPI 3.0.4 Operation Object

#### Facts
A path of the http transport of a custom backend graph; the graph language and framework decide the server it is emitted for.

#### Fields
- spec.method: "PATCH", required

##### BackendHttpPathSpec - spelled out above, at its first use.

##### BackendTransportHandler - spelled out above, at its first use.

##### LogicHttpMethod - HTTP method used in a logic http step
Members: "GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS", "HEAD", "TRACE"

##### BackendHttpParameter - spelled out above, at its first use.

##### BackendHttpRequestBody - spelled out above, at its first use.

##### BackendHttpResponse - spelled out above, at its first use.

#### What it compiles into
##### transportEvent.http.PATCH (PatchUser)
DSL:
```
name: PatchUser
transport: http
spec:
  handler:
    call: '#/DslSyntaxShowcase'
    input: >-
      ${{ "userId": request.params.id, "items": [], "payload": json.marshal(request.body), "secret":
      "", "threshold": 0 }}
  method: PATCH
  path: /users/{id}
  summary: Partially update a user
  operationId: patchUser
  parameters:
    - name: id
      in: path
      required: true
      schema:
        kind: internal
        schema:
          type: string
  requestBody:
    required: true
    content:
      application/json:
        schema:
          kind: internal
          schema:
            type: object
  responses:
    '200':
      description: User patched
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
      description: Request validation failed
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
    '401':
      description: Authorization required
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
  security:
    - BearerAuth
```
TypeScript / fastify:
```
--- src/backend/DslTransportHttpBackend/ApiGateway.ts
    ['PATCH ' + joinPath(config.basePath, '/users/:id'), ['application/json']],
...
    { method: 'PATCH', pattern: '/users/:id' },
...
        if (captured === undefined) {
          capture(errorCapture(err, 500));
        }
      }
      if (captured === undefined) {
        capture({ status: 500, body: errorResponse(ErrorCode.NO_RESPONSE, 'Block did not produce a response') });
      }
      const _resp = captured as CapturedResponse;
      if (_resp.headers !== undefined) {
        for (const [k, v] of Object.entries(_resp.headers)) {
          reply.header(k, v);
        }
      }
      reply.code(_resp.status).send(_resp.body);
    },
  );

  app.patch<{ Params: { "id": string }; Headers: { "authorization": string }; Body: Schemas.PostUsersBody }>(
    joinPath(config.basePath, '/users/:id'),
    {
      schema: {
        params: z.object({
          id: z.string(),
        }),
        body: Schemas.PostUsersBody,
        response: {
          200: z.record(z.string(), z.unknown()),
          400: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
          401: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
        },
      },
    },
    async (request, reply) => {
      if (!(
        (typeof request.headers['authorization'] === 'string' &&
        request.headers['authorization'].toLowerCase().startsWith('bearer '))
      )) {
        reply.code(401).send({ error: { code: 'AUTH_REQUIRED', message: 'Authorization required' } });
        return;
      }
      let handlerInput: Parameters<typeof DslTransportHttpBackend.DslSyntaxShowcase>[0];
      try {
        handlerInput = {
          "userId": request.params.id,
          "items": [],
          "payload": runtime.jsonMarshal(request.body),
          "secret": "",
          "threshold": 0,
        } as Parameters<typeof DslTransportHttpBackend.DslSyntaxShowcase>[0];
      } catch (err) {
        console.error('[dsl] PatchUser failed', err);
        const _prep = errorCapture(err, 400);
        reply.code(_prep.status).send(_prep.body);
        return;
      }
      let captured: CapturedResponse | undefined;
      function capture(r: CapturedResponse): void {
        if (captured !== undefined) {
          return;
        }
        captured = r;
      }
      try {
        const output = await DslTransportHttpBackend.DslSyntaxShowcase(handlerInput);
        capture({ status: 200, body: ((v: any) => (v == null ? v : {
        ...v,
        ...(v['recaptchaActionOverride'] == null
          ? {}
          : { 'recaptchaActionOverride': v['recaptchaActionOverride'] })
      }))(output) });
      } catch (err) {
        console.error('[dsl] PatchUser failed', err);
```
Imports: import { z } from 'zod';; import * as DslTransportHttpBackend from './index.ts';; import { runtime } from '../../runtime/index.ts';
Runtime helpers: jsonMarshal
TypeScript / next:
```
--- app/api/v1/users/[id]/route.ts
export async function PATCH(
  incoming: NextRequest,
  route: { params: Promise<{ "id": string }> },
): Promise<Response> {
  interface Config {
    basePath: string;
    port: number;
    host: string;
  }
  const x1 = registeredServer<{ input: Parameters<typeof ApiGateway>[0]; config: Config }>('Example.ApiGateway');
  if (x1 === undefined) {
    return serverNotRegistered('Example.ApiGateway');
  }
  const x2 = {
    params: z.object({
      id: z.string(),
    }),
    body: Schemas.PutUsersIdBody,
    response: {
      200: z.record(z.string(), z.unknown()),
      400: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
      401: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
    },
  };
  const reply = new Reply(x2.response);
  const x3 = new URL(incoming.url);
  const x4 = await readBody(incoming, { mediaType: 'application/json', kind: 'json', required: true });
  if (!x4.ok) {
    return x4.response;
  }
  const x5 = await route.params;
  const x6 = validated('params', x2.params, { "id": x5["id"] });
  if (!x6.ok) {
    return x6.response;
  }
  const x7 = validated('body', x2.body, x4.value);
  if (!x7.ok) {
    return x7.response;
  }
  const request = {
    method: incoming.method,
    path: x3.pathname,
    params: x6.value,
    query: queryOf(x3),
    headers: headersOf(incoming),
    cookies: cookiesOf(incoming),
    body: x7.value,
  };
  await (async (): Promise<void> => {
    if (!(
      (typeof request.headers['authorization'] === 'string' &&
      request.headers['authorization'].toLowerCase().startsWith('bearer '))
    )) {
      reply.code(401).send({ error: { code: 'AUTH_REQUIRED', message: 'Authorization required' } });
      return;
    }
    let handlerInput: Parameters<typeof Example.DslSyntaxShowcase>[0];
    try {
      handlerInput = {
        "userId": request.params.id,
        "items": [],
        "payload": runtime.jsonMarshal(request.body),
        "secret": "",
        "threshold": 0,
      } as Parameters<typeof Example.DslSyntaxShowcase>[0];
    } catch (err) {
      console.error('[dsl] PatchUser failed', err);
      const _prep = errorCapture(err, 400);
      reply.code(_prep.status).send(_prep.body);
      return;
    }
    let captured: CapturedResponse | undefined;
    function capture(r: CapturedResponse): void {
      if (captured !== undefined) {
        return;
      }
      captured = r;
    }
    try {
      const output = await Example.DslSyntaxShowcase(handlerInput);
      capture({ status: 200, body: ((v: any) => (v == null ? v : {
      ...v,
      ...(v['recaptchaActionOverride'] == null
        ? {}
        : { 'recaptchaActionOverride': v['recaptchaActionOverride'] })
    }))(output) });
    } catch (err) {
      console.error('[dsl] PatchUser failed', err);
      if (captured === undefined) {
        capture(errorCapture(err, 500));
      }
    }
    if (captured === undefined) {
      capture({ status: 500, body: errorResponse(ErrorCode.NO_RESPONSE, 'Block did not produce a response') });
    }
    const _resp = captured as CapturedResponse;
    if (_resp.headers !== undefined) {
      for (const [k, v] of Object.entries(_resp.headers)) {
        reply.header(k, v);
      }
    }
    reply.code(_resp.status).send(_resp.body);
  })();
  return reply.toResponse();
```
Imports: import type { NextRequest } from 'next/server';; import { z } from 'zod';; import { type CapturedResponse, cookiesOf, errorCapture, ErrorCode, errorResponse, headersOf, methodNotAllowed, queryOf, readBody, registeredServer, Reply, serverNotRegistered, validated } from '../../../../../backend/next-server';; import * as Example from '../../../../../backend';; import type { ApiGateway } from '../../../../../backend/ApiGateway';; import { runtime } from '../../../../../../runtime';
Runtime helpers: jsonMarshal

#### Example (technical capability)
The same, word for word, as under "transportEvent http/GET" above.

### transportEvent http/DELETE
HTTP endpoint spec — flat OpenAPI 3.0.4 Operation Object

#### Facts
A path of the http transport of a custom backend graph; the graph language and framework decide the server it is emitted for.

#### Fields
- spec.method: "DELETE", required

##### BackendHttpPathSpec - spelled out above, at its first use.

##### BackendTransportHandler - spelled out above, at its first use.

##### LogicHttpMethod - HTTP method used in a logic http step
Members: "GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS", "HEAD", "TRACE"

##### BackendHttpParameter - spelled out above, at its first use.

##### BackendHttpRequestBody - spelled out above, at its first use.

##### BackendHttpResponse - spelled out above, at its first use.

#### What it compiles into
##### transportEvent.http.DELETE (DeleteUser)
DSL:
```
name: DeleteUser
transport: http
spec:
  handler:
    call: '#/DslSyntaxShowcase'
    input: '${{ "userId": request.params.id, "items": [], "payload": "", "secret": "", "threshold": 0 }}'
  method: DELETE
  path: /users/{id}
  summary: Delete a user
  operationId: deleteUser
  parameters:
    - name: id
      in: path
      required: true
      schema:
        kind: internal
        schema:
          type: string
  responses:
    '204':
      description: User deleted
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
      description: Request validation failed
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
    '401':
      description: Authorization required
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
    '404':
      description: User not found
  security:
    - BearerAuth
```
TypeScript / fastify:
```
--- src/backend/DslTransportHttpBackend/ApiGateway.ts
    { method: 'DELETE', pattern: '/users/:id' },
...
    },
  );

  app.delete<{ Params: { "id": string }; Headers: { "authorization": string } }>(
    joinPath(config.basePath, '/users/:id'),
    {
      schema: {
        params: z.object({
          id: z.string(),
        }),
        response: {
          204: z.record(z.string(), z.unknown()),
          400: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
          401: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
          404: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
        },
      },
    },
    async (request, reply) => {
      if (!(
        (typeof request.headers['authorization'] === 'string' &&
        request.headers['authorization'].toLowerCase().startsWith('bearer '))
      )) {
        reply.code(401).send({ error: { code: 'AUTH_REQUIRED', message: 'Authorization required' } });
        return;
      }
      const handlerInput = {
        "userId": request.params.id,
        "items": [],
        "payload": "",
        "secret": "",
        "threshold": 0,
      } as Parameters<typeof DslTransportHttpBackend.DslSyntaxShowcase>[0];
      let captured: CapturedResponse | undefined;
      function capture(r: CapturedResponse): void {
        if (captured !== undefined) {
          return;
        }
        captured = r;
      }
      try {
        const output = await DslTransportHttpBackend.DslSyntaxShowcase(handlerInput);
        capture({ status: 204, body: ((v: any) => (v == null ? v : {
        ...v,
        ...(v['recaptchaActionOverride'] == null
          ? {}
          : { 'recaptchaActionOverride': v['recaptchaActionOverride'] })
      }))(output) });
      } catch (err) {
        console.error('[dsl] DeleteUser failed', err);
        if (captured === undefined) {
          capture(errorCapture(err, 500));
        }
      }
      if (captured === undefined) {
        capture({ status: 500, body: errorResponse(ErrorCode.NO_RESPONSE, 'Block did not produce a response') });
      }
      const _resp = captured as CapturedResponse;
      if (_resp.headers !== undefined) {
        for (const [k, v] of Object.entries(_resp.headers)) {
          reply.header(k, v);
        }
      }
      if (_resp.status === 204) {
        reply.code(204).send();
      } else {
        reply.code(_resp.status).send(_resp.body);
      }
```
Imports: import { z } from 'zod';; import * as DslTransportHttpBackend from './index.ts';
TypeScript / next:
```
--- app/api/v1/users/[id]/route.ts
export async function DELETE(
  incoming: NextRequest,
  route: { params: Promise<{ "id": string }> },
): Promise<Response> {
  interface Config {
    basePath: string;
    port: number;
    host: string;
  }
  const x1 = registeredServer<{ input: Parameters<typeof ApiGateway>[0]; config: Config }>('Example.ApiGateway');
  if (x1 === undefined) {
    return serverNotRegistered('Example.ApiGateway');
  }
  const x2 = {
    params: z.object({
      id: z.string(),
    }),
    response: {
      204: z.record(z.string(), z.unknown()),
      400: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
      401: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
      404: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
    },
  };
  const reply = new Reply(x2.response);
  const x3 = new URL(incoming.url);
  const x4 = await route.params;
  const x5 = validated('params', x2.params, { "id": x4["id"] });
  if (!x5.ok) {
    return x5.response;
  }
  const request = {
    method: incoming.method,
    path: x3.pathname,
    params: x5.value,
    query: queryOf(x3),
    headers: headersOf(incoming),
    cookies: cookiesOf(incoming),
  };
  await (async (): Promise<void> => {
    if (!(
      (typeof request.headers['authorization'] === 'string' &&
      request.headers['authorization'].toLowerCase().startsWith('bearer '))
    )) {
      reply.code(401).send({ error: { code: 'AUTH_REQUIRED', message: 'Authorization required' } });
      return;
    }
    const handlerInput = {
      "userId": request.params.id,
      "items": [],
      "payload": "",
      "secret": "",
      "threshold": 0,
    } as Parameters<typeof Example.DslSyntaxShowcase>[0];
    let captured: CapturedResponse | undefined;
    function capture(r: CapturedResponse): void {
      if (captured !== undefined) {
        return;
      }
      captured = r;
    }
    try {
      const output = await Example.DslSyntaxShowcase(handlerInput);
      capture({ status: 204, body: ((v: any) => (v == null ? v : {
      ...v,
      ...(v['recaptchaActionOverride'] == null
        ? {}
        : { 'recaptchaActionOverride': v['recaptchaActionOverride'] })
    }))(output) });
    } catch (err) {
      console.error('[dsl] DeleteUser failed', err);
      if (captured === undefined) {
        capture(errorCapture(err, 500));
      }
    }
    if (captured === undefined) {
      capture({ status: 500, body: errorResponse(ErrorCode.NO_RESPONSE, 'Block did not produce a response') });
    }
    const _resp = captured as CapturedResponse;
    if (_resp.headers !== undefined) {
      for (const [k, v] of Object.entries(_resp.headers)) {
        reply.header(k, v);
      }
    }
    if (_resp.status === 204) {
      reply.code(204).send();
    } else {
      reply.code(_resp.status).send(_resp.body);
    }
  })();
  return reply.toResponse();
```
Imports: import type { NextRequest } from 'next/server';; import { z } from 'zod';; import { type CapturedResponse, cookiesOf, errorCapture, ErrorCode, errorResponse, headersOf, methodNotAllowed, queryOf, readBody, registeredServer, Reply, serverNotRegistered, validated } from '../../../../../backend/next-server';; import * as Example from '../../../../../backend';; import type { ApiGateway } from '../../../../../backend/ApiGateway';

#### Example (technical capability)
The same, word for word, as under "transportEvent http/GET" above.

### transportEvent http/OPTIONS
HTTP endpoint spec — flat OpenAPI 3.0.4 Operation Object

#### Facts
A path of the http transport of a custom backend graph; the graph language and framework decide the server it is emitted for.

#### Fields
- spec.method: "OPTIONS", required

##### BackendHttpPathSpec - spelled out above, at its first use.

##### BackendTransportHandler - spelled out above, at its first use.

##### LogicHttpMethod - HTTP method used in a logic http step
Members: "GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS", "HEAD", "TRACE"

##### BackendHttpParameter - spelled out above, at its first use.

##### BackendHttpRequestBody - spelled out above, at its first use.

##### BackendHttpResponse - spelled out above, at its first use.

#### What it compiles into
##### transportEvent.http.OPTIONS (DescribeUsers)
DSL:
```
name: DescribeUsers
transport: http
spec:
  handler:
    call: '#/DslSyntaxShowcase'
    input: '${{ "userId": "", "items": [], "payload": "", "secret": "", "threshold": 0 }}'
  method: OPTIONS
  path: /users
  summary: Describe the methods the users collection answers
  operationId: describeUsers
  responses:
    '200':
      description: Methods described
      content:
        application/json:
          schema:
            kind: internal
            schema:
              type: object
              additionalProperties: true
```
TypeScript / fastify:
```
--- src/backend/DslTransportHttpBackend/ApiGateway.ts
    { method: 'OPTIONS', pattern: '/users' },
...
        if (captured === undefined) {
          capture(errorCapture(err, 500));
        }
      }
      if (captured === undefined) {
        capture({ status: 500, body: errorResponse(ErrorCode.NO_RESPONSE, 'Block did not produce a response') });
      }
      const _resp = captured as CapturedResponse;
      if (_resp.headers !== undefined) {
        for (const [k, v] of Object.entries(_resp.headers)) {
          reply.header(k, v);
        }
      }
      reply.code(_resp.status).send(_resp.body);
    },
  );

  app.options<{}>(
    joinPath(config.basePath, '/users'),
    {
      schema: {
        response: { 200: z.record(z.string(), z.unknown()) },
      },
    },
    async (request, reply) => {
      const handlerInput = {
        "userId": "",
        "items": [],
        "payload": "",
        "secret": "",
        "threshold": 0,
      } as Parameters<typeof DslTransportHttpBackend.DslSyntaxShowcase>[0];
      let captured: CapturedResponse | undefined;
      function capture(r: CapturedResponse): void {
        if (captured !== undefined) {
          return;
        }
        captured = r;
      }
      try {
        const output = await DslTransportHttpBackend.DslSyntaxShowcase(handlerInput);
        capture({ status: 200, body: output });
      } catch (err) {
        console.error('[dsl] DescribeUsers failed', err);
```
Imports: import { z } from 'zod';; import * as DslTransportHttpBackend from './index.ts';
TypeScript / next:
```
--- app/api/v1/users/route.ts
export async function OPTIONS(incoming: NextRequest): Promise<Response> {
  interface Config {
    basePath: string;
    port: number;
    host: string;
  }
  const x1 = registeredServer<{ input: Parameters<typeof ApiGateway>[0]; config: Config }>('Example.ApiGateway');
  if (x1 === undefined) {
    return serverNotRegistered('Example.ApiGateway');
  }
  const x2 = {
    response: { 200: z.record(z.string(), z.unknown()) },
  };
  const reply = new Reply(x2.response);
  const x3 = new URL(incoming.url);
  const request = {
    method: incoming.method,
    path: x3.pathname,
    params: {},
    query: queryOf(x3),
    headers: headersOf(incoming),
    cookies: cookiesOf(incoming),
  };
  await (async (): Promise<void> => {
    const handlerInput = {
      "userId": "",
      "items": [],
      "payload": "",
      "secret": "",
      "threshold": 0,
    } as Parameters<typeof Example.DslSyntaxShowcase>[0];
    let captured: CapturedResponse | undefined;
    function capture(r: CapturedResponse): void {
      if (captured !== undefined) {
        return;
      }
      captured = r;
    }
    try {
      const output = await Example.DslSyntaxShowcase(handlerInput);
      capture({ status: 200, body: output });
    } catch (err) {
      console.error('[dsl] DescribeUsers failed', err);
      if (captured === undefined) {
        capture(errorCapture(err, 500));
      }
    }
    if (captured === undefined) {
      capture({ status: 500, body: errorResponse(ErrorCode.NO_RESPONSE, 'Block did not produce a response') });
    }
    const _resp = captured as CapturedResponse;
    if (_resp.headers !== undefined) {
      for (const [k, v] of Object.entries(_resp.headers)) {
        reply.header(k, v);
      }
    }
    reply.code(_resp.status).send(_resp.body);
  })();
  return reply.toResponse();
```
Imports: import type { NextRequest } from 'next/server';; import { z } from 'zod';; import { type CapturedResponse, cookiesOf, errorCapture, ErrorCode, errorResponse, headersOf, methodNotAllowed, queryOf, readBody, registeredServer, Reply, serverNotRegistered, validated } from '../../../../backend/next-server';; import * as Example from '../../../../backend';; import type { ApiGateway } from '../../../../backend/ApiGateway';

#### Example (technical capability)
The same, word for word, as under "transportEvent http/GET" above.

### transportEvent http/HEAD
HTTP endpoint spec — flat OpenAPI 3.0.4 Operation Object

#### Facts
A path of the http transport of a custom backend graph; the graph language and framework decide the server it is emitted for.

#### Fields
- spec.method: "HEAD", required

##### BackendHttpPathSpec - spelled out above, at its first use.

##### BackendTransportHandler - spelled out above, at its first use.

##### LogicHttpMethod - HTTP method used in a logic http step
Members: "GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS", "HEAD", "TRACE"

##### BackendHttpParameter - spelled out above, at its first use.

##### BackendHttpRequestBody - spelled out above, at its first use.

##### BackendHttpResponse - spelled out above, at its first use.

#### What it compiles into
##### transportEvent.http.HEAD (CheckUserExists)
DSL:
```
name: CheckUserExists
transport: http
spec:
  handler:
    call: '#/DslSyntaxShowcase'
    input: '${{ "userId": request.params.id, "items": [], "payload": "", "secret": "", "threshold": 0 }}'
  method: HEAD
  path: /users/{id}
  summary: Check that a user exists without reading it
  operationId: headUser
  parameters:
    - name: id
      in: path
      required: true
      schema:
        kind: internal
        schema:
          type: string
  responses:
    '200':
      description: User exists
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
      description: Request validation failed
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
    '401':
      description: Authorization required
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
    '404':
      description: User not found
```
TypeScript / fastify:
```
--- src/backend/DslTransportHttpBackend/ApiGateway.ts
    { method: 'HEAD', pattern: '/users/:id' },
...
        if (captured === undefined) {
          capture(errorCapture(err, 500));
        }
      }
      if (captured === undefined) {
        capture({ status: 500, body: errorResponse(ErrorCode.NO_RESPONSE, 'Block did not produce a response') });
      }
      const _resp = captured as CapturedResponse;
      if (_resp.headers !== undefined) {
        for (const [k, v] of Object.entries(_resp.headers)) {
          reply.header(k, v);
        }
      }
      reply.code(_resp.status).send(_resp.body);
    },
  );

  app.head<{ Params: { "id": string } }>(
    joinPath(config.basePath, '/users/:id'),
    {
      schema: {
        params: z.object({
          id: z.string(),
        }),
        response: {
          200: z.record(z.string(), z.unknown()),
          400: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
          401: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
          404: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
        },
      },
    },
    async (request, reply) => {
      const handlerInput = {
        "userId": request.params.id,
        "items": [],
        "payload": "",
        "secret": "",
        "threshold": 0,
      } as Parameters<typeof DslTransportHttpBackend.DslSyntaxShowcase>[0];
      let captured: CapturedResponse | undefined;
      function capture(r: CapturedResponse): void {
        if (captured !== undefined) {
          return;
        }
        captured = r;
      }
      try {
        const output = await DslTransportHttpBackend.DslSyntaxShowcase(handlerInput);
        capture({ status: 200, body: ((v: any) => (v == null ? v : {
        ...v,
        ...(v['recaptchaActionOverride'] == null
          ? {}
          : { 'recaptchaActionOverride': v['recaptchaActionOverride'] })
      }))(output) });
      } catch (err) {
        console.error('[dsl] CheckUserExists failed', err);
```
Imports: import { z } from 'zod';; import * as DslTransportHttpBackend from './index.ts';
TypeScript / next:
```
--- app/api/v1/users/[id]/route.ts
export async function HEAD(
  incoming: NextRequest,
  route: { params: Promise<{ "id": string }> },
): Promise<Response> {
  interface Config {
    basePath: string;
    port: number;
    host: string;
  }
  const x1 = registeredServer<{ input: Parameters<typeof ApiGateway>[0]; config: Config }>('Example.ApiGateway');
  if (x1 === undefined) {
    return serverNotRegistered('Example.ApiGateway');
  }
  const x2 = {
    params: z.object({
      id: z.string(),
    }),
    response: {
      200: z.record(z.string(), z.unknown()),
      400: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
      401: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
      404: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
    },
  };
  const reply = new Reply(x2.response);
  const x3 = new URL(incoming.url);
  const x4 = await route.params;
  const x5 = validated('params', x2.params, { "id": x4["id"] });
  if (!x5.ok) {
    return x5.response;
  }
  const request = {
    method: incoming.method,
    path: x3.pathname,
    params: x5.value,
    query: queryOf(x3),
    headers: headersOf(incoming),
    cookies: cookiesOf(incoming),
  };
  await (async (): Promise<void> => {
    const handlerInput = {
      "userId": request.params.id,
      "items": [],
      "payload": "",
      "secret": "",
      "threshold": 0,
    } as Parameters<typeof Example.DslSyntaxShowcase>[0];
    let captured: CapturedResponse | undefined;
    function capture(r: CapturedResponse): void {
      if (captured !== undefined) {
        return;
      }
      captured = r;
    }
    try {
      const output = await Example.DslSyntaxShowcase(handlerInput);
      capture({ status: 200, body: ((v: any) => (v == null ? v : {
      ...v,
      ...(v['recaptchaActionOverride'] == null
        ? {}
        : { 'recaptchaActionOverride': v['recaptchaActionOverride'] })
    }))(output) });
    } catch (err) {
      console.error('[dsl] CheckUserExists failed', err);
      if (captured === undefined) {
        capture(errorCapture(err, 500));
      }
    }
    if (captured === undefined) {
      capture({ status: 500, body: errorResponse(ErrorCode.NO_RESPONSE, 'Block did not produce a response') });
    }
    const _resp = captured as CapturedResponse;
    if (_resp.headers !== undefined) {
      for (const [k, v] of Object.entries(_resp.headers)) {
        reply.header(k, v);
      }
    }
    reply.code(_resp.status).send(_resp.body);
  })();
  return reply.toResponse();
```
Imports: import type { NextRequest } from 'next/server';; import { z } from 'zod';; import { type CapturedResponse, cookiesOf, errorCapture, ErrorCode, errorResponse, headersOf, methodNotAllowed, queryOf, readBody, registeredServer, Reply, serverNotRegistered, validated } from '../../../../../backend/next-server';; import * as Example from '../../../../../backend';; import type { ApiGateway } from '../../../../../backend/ApiGateway';

#### Example (technical capability)
The same, word for word, as under "transportEvent http/GET" above.

### transportEvent http/TRACE
HTTP endpoint spec — flat OpenAPI 3.0.4 Operation Object

#### Facts
A path of the http transport of a custom backend graph; the graph language and framework decide the server it is emitted for.

#### Fields
- spec.method: "TRACE", required

##### BackendHttpPathSpec - spelled out above, at its first use.

##### BackendTransportHandler - spelled out above, at its first use.

##### LogicHttpMethod - HTTP method used in a logic http step
Members: "GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS", "HEAD", "TRACE"

##### BackendHttpParameter - spelled out above, at its first use.

##### BackendHttpRequestBody - spelled out above, at its first use.

##### BackendHttpResponse - spelled out above, at its first use.

#### What it compiles into
##### transportEvent.http.TRACE (TraceRequest)
DSL:
```
name: TraceRequest
transport: http
spec:
  handler:
    call: '#/DslSyntaxShowcase'
    input: '${{ "userId": "", "items": [], "payload": "", "secret": "", "threshold": 0 }}'
  method: TRACE
  path: /debug/trace
  summary: Echo the request back for diagnostics
  operationId: traceRequest
  responses:
    '200':
      description: Request echoed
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
      description: Request validation failed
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
    '401':
      description: Authorization required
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
    '404':
      description: User not found
```
TypeScript / fastify:
```
--- src/backend/DslTransportHttpBackend/ApiGateway.ts
    { method: 'TRACE', pattern: '/debug/trace' },
...
        if (captured === undefined) {
          capture(errorCapture(err, 500));
        }
      }
      if (captured === undefined) {
        capture({ status: 500, body: errorResponse(ErrorCode.NO_RESPONSE, 'Block did not produce a response') });
      }
      const _resp = captured as CapturedResponse;
      if (_resp.headers !== undefined) {
        for (const [k, v] of Object.entries(_resp.headers)) {
          reply.header(k, v);
        }
      }
      reply.code(_resp.status).send(_resp.body);
    },
  );

  app.trace<{}>(
    joinPath(config.basePath, '/debug/trace'),
    {
      schema: {
        response: {
          200: z.record(z.string(), z.unknown()),
          400: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
          401: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
          404: z.object({ error: z.object({ code: z.string(), message: z.string() }).strict() }).strict(),
        },
      },
    },
    async (request, reply) => {
      const handlerInput = {
        "userId": "",
        "items": [],
        "payload": "",
        "secret": "",
        "threshold": 0,
      } as Parameters<typeof DslTransportHttpBackend.DslSyntaxShowcase>[0];
      let captured: CapturedResponse | undefined;
      function capture(r: CapturedResponse): void {
        if (captured !== undefined) {
          return;
        }
        captured = r;
      }
      try {
        const output = await DslTransportHttpBackend.DslSyntaxShowcase(handlerInput);
        capture({ status: 200, body: ((v: any) => (v == null ? v : {
        ...v,
        ...(v['recaptchaActionOverride'] == null
          ? {}
          : { 'recaptchaActionOverride': v['recaptchaActionOverride'] })
      }))(output) });
      } catch (err) {
        console.error('[dsl] TraceRequest failed', err);
```
Imports: import { z } from 'zod';; import * as DslTransportHttpBackend from './index.ts';
TypeScript / next:
```
--- app/api/v1/debug/trace/route.ts
import { methodNotAllowed } from '../../../../../backend/next-server';

export async function GET(): Promise<Response> {
  return methodNotAllowed();
}

export async function HEAD(): Promise<Response> {
  return methodNotAllowed();
}

export async function OPTIONS(): Promise<Response> {
  return methodNotAllowed();
}

export async function POST(): Promise<Response> {
  return methodNotAllowed();
}

export async function PUT(): Promise<Response> {
  return methodNotAllowed();
}

export async function PATCH(): Promise<Response> {
  return methodNotAllowed();
}

export async function DELETE(): Promise<Response> {
  return methodNotAllowed();
}
```
Imports: import { methodNotAllowed } from '../../../../../backend/next-server';

#### Example (technical capability)
The same, word for word, as under "transportEvent http/GET" above.
