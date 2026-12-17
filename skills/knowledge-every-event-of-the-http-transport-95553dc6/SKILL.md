---
name: knowledge-every-event-of-the-http-transport-95553dc6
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
Python / fastapi:
```
--- src/backend/DslTransportHttpBackend/units/api_gateway.py
from typing import Any, cast
...
from fastapi import Body, Cookie, FastAPI, Header, Path, Query, Request, Response
...
        ('GET', '/users/{id}'),
...
    @app.get(_join_path(config.basePath, '/users/{id}'))
    async def _get_get_user(
        request: Request,
        response: Response,
        x1: str = Path(..., alias='id'),
        x2: Optional[str] = Query(None, alias='fields'),
        x3: Optional[str] = Header(None, alias='X-Request-ID'),
    ) -> Any:
        if not ((request.headers.get('authorization', '').lower().startswith('bearer '))):
            return JSONResponse(
                status_code=401,
                content={'error': {'code': 'AUTH_REQUIRED', 'message': 'Authorization required'}},
            )
        reqVars: Dict[str, Any] = {
            'params': {'id': x1},
            'query': {'fields': x2},
            'headers': {'X-Request-ID': x3, 'Authorization': request.headers.get('authorization')},
            'cookies': {},
        }
        handler_input: Dict[str, Any] = {
            "userId": reqVars["params"]["id"],
            "items": [],
            "payload": "",
            "secret": "",
            "threshold": 0,
        }
        try:
            typed_input = DslTransportHttpBackend.units.dsl_syntax_showcase.Input.model_validate(
                handler_input
            )
        except _PydanticValidationError as ve:
            response.status_code = 400
            return error_response(
                error_code.VALIDATION_FAILED,
                _validation_message(ve.errors()),
            )
        captured: Optional[CapturedResponse] = None
        def capture(
            status: int,
            body: Any,
            headers: Optional[Dict[str, str]] = None,
            text: Optional[str] = None,
        ) -> None:
            nonlocal captured
            if captured is not None:
                return
            captured = CapturedResponse(status=status, body=body, headers=headers, text=text)
        try:
            output = await DslTransportHttpBackend.units.dsl_syntax_showcase.DslSyntaxShowcase(
                typed_input,
            )
            capture(200, None, None, runtime.json_marshal(_json_write1(output)))
        except Exception as err:
            logging.getLogger(__name__).error('[dsl] GetUser failed', exc_info=err)
            if captured is None:
                _status, _body = _error_capture(err, 500)
                capture(_status, _body, None)
        if captured is None:
            capture(
                500,
                error_response(error_code.NO_RESPONSE, 'Block did not produce a response'),
                None,
            )
        assert captured is not None
        if captured.headers is not None:
            for k, v in captured.headers.items():
                response.headers[k] = v
        if captured.text is not None:
            return Response(
                content=captured.text,
                status_code=captured.status,
                headers=captured.headers,
                media_type='application/json',
            )
        response.status_code = captured.status
        return captured.body
...
        (_join_path(config.basePath, '/users/{id}'), 'get'): {
            'summary': 'Get a single user by ID',
            'description': 'Fetches user details including profile and preferences',
            'operationId': 'getUserById',
            'security': [{'BearerAuth': []}],
            'parameters': [
                {
                    'name': 'id',
                    'in': 'path',
                    'required': True,
                    'description': 'Unique user identifier',
                    'schema': {'type': 'string'},
                },
                {
                    'name': 'fields',
                    'in': 'query',
                    'required': False,
                    'description': 'Comma-separated list of fields to include',
                    'schema': {'type': 'string'},
                },
                {
                    'name': 'X-Request-ID',
                    'in': 'header',
                    'required': False,
                    'description': 'Correlation ID for tracing',
                    'schema': {'type': 'string'},
                },
            ],
            'responses': {
                '200': {
                    'description': 'User found',
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'properties': {'recaptchaActionOverride': {'type': 'string'}},
                                'additionalProperties': True,
                            },
                        },
                    },
                },
                '400': {
                    'description': 'Request validation failed',
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'required': ['error'],
                                'properties': {
                                    'error': {
                                        'type': 'object',
                                        'required': ['code', 'message'],
                                        'properties': {
                                            'code': {'type': 'string'},
                                            'message': {'type': 'string'},
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
                '401': {
                    'description': 'Authorization required',
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'required': ['error'],
                                'properties': {
                                    'error': {
                                        'type': 'object',
                                        'required': ['code', 'message'],
                                        'properties': {
                                            'code': {'type': 'string'},
                                            'message': {'type': 'string'},
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
                '404': {
                    'description': 'User not found',
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'properties': {'recaptchaActionOverride': {'type': 'string'}},
                                'additionalProperties': True,
                            },
                        },
                    },
                },
            },
        },
```
Imports: from fastapi import Body, Cookie, FastAPI, Header, Path, Query, Request, Response; from typing import Annotated, Any, Awaitable, Callable, Dict, Optional, TypeAlias, TypedDict, cast; import logging; from backend import DslTransportHttpBackend; from typing import Any, cast; from primegraph_dsltransporthttpbackend import runtime; from fastapi.responses import JSONResponse; from pydantic import ValidationError as _PydanticValidationError
Runtime helpers: json_marshal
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
Python / fastapi:
```
--- src/backend/DslTransportHttpBackend/units/api_gateway.py
from typing import Annotated, Any, Awaitable, Callable, Dict, Optional, TypeAlias, TypedDict, cast
...
from typing import Any, cast
...
from primegraph_core import whole_int_text
from pydantic import BeforeValidator, StrictInt
...
        ('GET', '/users'),
...
    @app.get(_join_path(config.basePath, '/users'))
    async def _get_list_users(
        request: Request,
        response: Response,
        x1: Optional[Annotated[StrictInt, BeforeValidator(whole_int_text)]] = Query(
            None,
            alias='limit',
            ge=-9223372036854775808,
            le=9223372036854775807,
        ),
        x2: Optional[Annotated[StrictInt, BeforeValidator(whole_int_text)]] = Query(
            None,
            alias='offset',
            ge=-9223372036854775808,
            le=9223372036854775807,
        ),
        x3: Optional[str] = Query(None, alias='sort'),
    ) -> Any:
        reqVars: Dict[str, Any] = {
            'params': {},
            'query': {'limit': x1, 'offset': x2, 'sort': x3},
            'headers': {},
            'cookies': {},
        }
        handler_input: Dict[str, Any] = {
            "userId": "",
            "items": [],
            "payload": "",
            "secret": "",
            "threshold": (lambda x1: x1 if x1 is not None else 0)(
                cast(Any, reqVars["query"].get("limit"))
            ),
        }
        try:
            typed_input = DslTransportHttpBackend.units.dsl_syntax_showcase.Input.model_validate(
                handler_input
            )
        except _PydanticValidationError as ve:
            response.status_code = 400
            return error_response(
                error_code.VALIDATION_FAILED,
                _validation_message(ve.errors()),
            )
        captured: Optional[CapturedResponse] = None
        def capture(
            status: int,
            body: Any,
            headers: Optional[Dict[str, str]] = None,
            text: Optional[str] = None,
        ) -> None:
            nonlocal captured
            if captured is not None:
                return
            captured = CapturedResponse(status=status, body=body, headers=headers, text=text)
        try:
            output = await DslTransportHttpBackend.units.dsl_syntax_showcase.DslSyntaxShowcase(
                typed_input,
            )
            capture(200, None, None, runtime.json_marshal(_json_write1(output)))
        except Exception as err:
            logging.getLogger(__name__).error('[dsl] ListUsers failed', exc_info=err)
            if captured is None:
                _status, _body = _error_capture(err, 500)
                capture(_status, _body, None)
        if captured is None:
            capture(
                500,
                error_response(error_code.NO_RESPONSE, 'Block did not produce a response'),
                None,
            )
        assert captured is not None
        if captured.headers is not None:
            for k, v in captured.headers.items():
                response.headers[k] = v
        if captured.text is not None:
            return Response(
                content=captured.text,
                status_code=captured.status,
                headers=captured.headers,
                media_type='application/json',
            )
        response.status_code = captured.status
        return captured.body
...
                            },
                        },
                    },
                },
            },
        },
        (_join_path(config.basePath, '/users'), 'get'): {
            'summary': 'List all users',
            'operationId': 'listUsers',
            'parameters': [
                {
                    'name': 'limit',
                    'in': 'query',
                    'required': False,
                    'description': 'Maximum number of results',
                    'schema': {'type': 'integer'},
                },
                {
                    'name': 'offset',
                    'in': 'query',
                    'required': False,
                    'description': 'Pagination offset',
                    'schema': {'type': 'integer'},
                },
                {
                    'name': 'sort',
                    'in': 'query',
                    'required': False,
                    'description': 'Sort field',
                    'schema': {'type': 'string'},
                },
            ],
            'responses': {
                '200': {
                    'description': 'List of users',
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'properties': {'recaptchaActionOverride': {'type': 'string'}},
                                'additionalProperties': True,
                            },
                        },
                    },
                },
                '400': {
                    'description': 'Request validation failed',
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'required': ['error'],
                                'properties': {
                                    'error': {
                                        'type': 'object',
                                        'required': ['code', 'message'],
                                        'properties': {
                                            'code': {'type': 'string'},
                                            'message': {'type': 'string'},
                                        },
                                    },
                                },
```
Imports: from typing import Annotated, Any, Awaitable, Callable, Dict, Optional, TypeAlias, TypedDict, cast; from typing import Any, cast; from primegraph_core import whole_int_text; from pydantic import BeforeValidator, StrictInt; import logging; from backend import DslTransportHttpBackend; from primegraph_dsltransporthttpbackend import runtime; from fastapi import Body, Cookie, FastAPI, Header, Path, Query, Request, Response; from pydantic import ValidationError as _PydanticValidationError
Runtime helpers: json_marshal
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
Python / fastapi:
```
--- src/backend/DslTransportHttpBackend/units/api_gateway.py
from fastapi import Body, Cookie, FastAPI, Header, Path, Query, Request, Response
...
        ('GET', '/session'),
...
    @app.get(_join_path(config.basePath, '/session'))
    async def _get_get_session(
        request: Request,
        response: Response,
        x1: str = Cookie(..., alias='session_id'),
    ) -> Any:
        reqVars: Dict[str, Any] = {
            'params': {},
            'query': {},
            'headers': {},
            'cookies': {'session_id': x1},
        }
        handler_input: Dict[str, Any] = {
            "userId": "",
            "items": [],
            "payload": "",
            "secret": reqVars["cookies"]["session_id"],
            "threshold": 0,
        }
        try:
            typed_input = DslTransportHttpBackend.units.dsl_syntax_showcase.Input.model_validate(
                handler_input
            )
        except _PydanticValidationError as ve:
            response.status_code = 400
            return error_response(
                error_code.VALIDATION_FAILED,
                _validation_message(ve.errors()),
            )
        captured: Optional[CapturedResponse] = None
        def capture(
            status: int,
            body: Any,
            headers: Optional[Dict[str, str]] = None,
            text: Optional[str] = None,
        ) -> None:
            nonlocal captured
            if captured is not None:
                return
            captured = CapturedResponse(status=status, body=body, headers=headers, text=text)
        try:
            output = await DslTransportHttpBackend.units.dsl_syntax_showcase.DslSyntaxShowcase(
                typed_input,
            )
            capture(200, None, None, runtime.json_marshal(_json_write1(output)))
        except Exception as err:
            logging.getLogger(__name__).error('[dsl] GetSession failed', exc_info=err)
            if captured is None:
                _status, _body = _error_capture(err, 500)
                capture(_status, _body, None)
        if captured is None:
            capture(
                500,
                error_response(error_code.NO_RESPONSE, 'Block did not produce a response'),
                None,
            )
        assert captured is not None
        if captured.headers is not None:
            for k, v in captured.headers.items():
                response.headers[k] = v
        if captured.text is not None:
            return Response(
                content=captured.text,
                status_code=captured.status,
                headers=captured.headers,
                media_type='application/json',
            )
        response.status_code = captured.status
        return captured.body
...
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'required': ['error'],
                                'properties': {
                                    'error': {
                                        'type': 'object',
                                        'required': ['code', 'message'],
                                        'properties': {
                                            'code': {'type': 'string'},
                                            'message': {'type': 'string'},
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
            },
        },
        (_join_path(config.basePath, '/session'), 'get'): {
            'summary': 'Get current session from cookie',
            'operationId': 'getSession',
            'parameters': [
                {
                    'name': 'session_id',
                    'in': 'cookie',
                    'required': True,
                    'description': 'Session cookie',
                    'schema': {'type': 'string'},
                },
            ],
            'responses': {
                '200': {
                    'description': 'Session info',
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'properties': {'recaptchaActionOverride': {'type': 'string'}},
                                'additionalProperties': True,
                            },
                        },
                    },
                },
                '400': {
                    'description': 'Request validation failed',
```
Imports: from fastapi import Body, Cookie, FastAPI, Header, Path, Query, Request, Response; from typing import Annotated, Any, Awaitable, Callable, Dict, Optional, TypeAlias, TypedDict, cast; import logging; from backend import DslTransportHttpBackend; from typing import Any, cast; from primegraph_dsltransporthttpbackend import runtime; from pydantic import ValidationError as _PydanticValidationError
Runtime helpers: json_marshal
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
Python / fastapi:
```
--- src/backend/DslTransportHttpBackend/units/api_gateway.py
        ('GET', '/internal/health'),
...
    @app.get(_join_path(config.basePath, '/internal/health'))
    async def _get_internal_health(request: Request, response: Response) -> Any:
        if not (request.headers.get("x-api-key")):
            return JSONResponse(
                status_code=401,
                content={'error': {'code': 'AUTH_REQUIRED', 'message': 'Authorization required'}},
            )
        reqVars: Dict[str, Any] = {
            'params': {},
            'query': {},
            'headers': {'X-API-Key': request.headers.get('x-api-key')},
            'cookies': {},
        }
        handler_input: Dict[str, Any] = {
            "userId": "",
            "items": [],
            "payload": "",
            "secret": "",
            "threshold": 0,
        }
        try:
            typed_input = DslTransportHttpBackend.units.dsl_syntax_showcase.Input.model_validate(
                handler_input
            )
        except _PydanticValidationError as ve:
            response.status_code = 400
            return error_response(
                error_code.VALIDATION_FAILED,
                _validation_message(ve.errors()),
            )
        captured: Optional[CapturedResponse] = None
        def capture(
            status: int,
            body: Any,
            headers: Optional[Dict[str, str]] = None,
            text: Optional[str] = None,
        ) -> None:
            nonlocal captured
            if captured is not None:
                return
            captured = CapturedResponse(status=status, body=body, headers=headers, text=text)
        try:
            output = await DslTransportHttpBackend.units.dsl_syntax_showcase.DslSyntaxShowcase(
                typed_input,
            )
            capture(200, None, None, runtime.json_marshal(_json_write1(output)))
        except Exception as err:
            logging.getLogger(__name__).error('[dsl] InternalHealth failed', exc_info=err)
            if captured is None:
                _status, _body = _error_capture(err, 500)
                capture(_status, _body, None)
        if captured is None:
            capture(
                500,
                error_response(error_code.NO_RESPONSE, 'Block did not produce a response'),
                None,
            )
        assert captured is not None
        if captured.headers is not None:
            for k, v in captured.headers.items():
                response.headers[k] = v
        if captured.text is not None:
            return Response(
                content=captured.text,
                status_code=captured.status,
                headers=captured.headers,
                media_type='application/json',
            )
        response.status_code = captured.status
        return captured.body
...
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'required': ['error'],
                                'properties': {
                                    'error': {
                                        'type': 'object',
                                        'required': ['code', 'message'],
                                        'properties': {
                                            'code': {'type': 'string'},
                                            'message': {'type': 'string'},
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
            },
        },
        (_join_path(config.basePath, '/internal/health'), 'get'): {
            'summary': 'Internal health check (API key only)',
            'operationId': 'internalHealth',
            'security': [{'ApiKeyAuth': []}],
            'responses': {
                '200': {
                    'description': 'Service healthy',
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'properties': {'recaptchaActionOverride': {'type': 'string'}},
                                'additionalProperties': True,
                            },
                        },
                    },
                },
                '401': {
                    'description': 'Authorization required',
```
Imports: from typing import Annotated, Any, Awaitable, Callable, Dict, Optional, TypeAlias, TypedDict, cast; import logging; from backend import DslTransportHttpBackend; from typing import Any, cast; from primegraph_dsltransporthttpbackend import runtime; from fastapi import Body, Cookie, FastAPI, Header, Path, Query, Request, Response; from fastapi.responses import JSONResponse; from pydantic import ValidationError as _PydanticValidationError
Runtime helpers: json_marshal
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
Python / fastapi:
```
--- src/backend/DslTransportHttpBackend/units/api_gateway.py
        ('GET', '/reports/export'),
...
    @app.get(_join_path(config.basePath, '/reports/export'))
    async def _get_export_report(
        request: Request,
        response: Response,
        x1: str = Query(..., alias='format'),
    ) -> Any:
        if not ((request.headers.get('authorization', '').lower().startswith('bearer '))):
            return JSONResponse(
                status_code=401,
                content={'error': {'code': 'AUTH_REQUIRED', 'message': 'Authorization required'}},
            )
        reqVars: Dict[str, Any] = {
            'params': {},
            'query': {'format': x1},
            'headers': {'Authorization': request.headers.get('authorization')},
            'cookies': {},
        }
        handler_input: Dict[str, Any] = {
            "userId": "",
            "items": [],
            "payload": reqVars["query"]["format"],
            "secret": "",
            "threshold": 0,
        }
        try:
            typed_input = DslTransportHttpBackend.units.dsl_syntax_showcase.Input.model_validate(
                handler_input
            )
        except _PydanticValidationError as ve:
            response.status_code = 400
            return error_response(
                error_code.VALIDATION_FAILED,
                _validation_message(ve.errors()),
            )
        captured: Optional[CapturedResponse] = None
        def capture(
            status: int,
            body: Any,
            headers: Optional[Dict[str, str]] = None,
            text: Optional[str] = None,
        ) -> None:
            nonlocal captured
            if captured is not None:
                return
            captured = CapturedResponse(status=status, body=body, headers=headers, text=text)
        try:
            output = await DslTransportHttpBackend.units.dsl_syntax_showcase.DslSyntaxShowcase(
                typed_input,
            )
            capture(200, None, None, runtime.json_marshal(_json_write1(output)))
        except Exception as err:
            logging.getLogger(__name__).error('[dsl] ExportReport failed', exc_info=err)
            if captured is None:
                _status, _body = _error_capture(err, 500)
                capture(_status, _body, None)
        if captured is None:
            capture(
                500,
                error_response(error_code.NO_RESPONSE, 'Block did not produce a response'),
                None,
            )
        assert captured is not None
        if captured.headers is not None:
            for k, v in captured.headers.items():
                response.headers[k] = v
        if captured.text is not None:
            return Response(
                content=captured.text,
                status_code=captured.status,
                headers=captured.headers,
                media_type='application/json',
            )
        response.status_code = captured.status
        return captured.body
...
                            },
                        },
                    },
                },
                '401': {
                    'description': 'Authorization required',
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'required': ['error'],
                                'properties': {
                                    'error': {
                                        'type': 'object',
                                        'required': ['code', 'message'],
                                        'properties': {
                                            'code': {'type': 'string'},
                                            'message': {'type': 'string'},
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
            },
        },
        (_join_path(config.basePath, '/reports/export'), 'get'): {
            'summary': 'Export report in multiple formats',
            'operationId': 'exportReport',
            'security': [{'BearerAuth': []}],
            'parameters': [
                {
                    'name': 'format',
                    'in': 'query',
                    'required': True,
                    'description': 'Output format',
                    'schema': {'type': 'string'},
                },
            ],
            'responses': {
                '200': {
                    'description': 'Report data',
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'properties': {'recaptchaActionOverride': {'type': 'string'}},
                                'additionalProperties': True,
                            },
                        },
                    },
                },
                '400': {
                    'description': 'Request validation failed',
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'required': ['error'],
                                'properties': {
                                    'error': {
                                        'type': 'object',
                                        'required': ['code', 'message'],
                                        'properties': {
                                            'code': {'type': 'string'},
                                            'message': {'type': 'string'},
                                        },
                                    },
                                },
```
Imports: from typing import Annotated, Any, Awaitable, Callable, Dict, Optional, TypeAlias, TypedDict, cast; import logging; from backend import DslTransportHttpBackend; from typing import Any, cast; from primegraph_dsltransporthttpbackend import runtime; from fastapi import Body, Cookie, FastAPI, Header, Path, Query, Request, Response; from fastapi.responses import JSONResponse; from pydantic import ValidationError as _PydanticValidationError
Runtime helpers: json_marshal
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
Python / fastapi:
```
--- src/backend/DslTransportHttpBackend/units/api_gateway.py
        ('GET', '/search'),
...
    @app.get(_join_path(config.basePath, '/search'))
    async def _get_legacy_search(
        request: Request,
        response: Response,
        x1: str = Query(..., alias='q'),
    ) -> Any:
        reqVars: Dict[str, Any] = {
            'params': {},
            'query': {'q': x1},
            'headers': {},
            'cookies': {},
        }
        handler_input: Dict[str, Any] = {
            "userId": "",
            "items": [],
            "payload": reqVars["query"]["q"],
            "secret": "",
            "threshold": 0,
        }
        try:
            typed_input = DslTransportHttpBackend.units.dsl_syntax_showcase.Input.model_validate(
                handler_input
            )
        except _PydanticValidationError as ve:
            response.status_code = 400
            return error_response(
                error_code.VALIDATION_FAILED,
                _validation_message(ve.errors()),
            )
        captured: Optional[CapturedResponse] = None
        def capture(
            status: int,
            body: Any,
            headers: Optional[Dict[str, str]] = None,
            text: Optional[str] = None,
        ) -> None:
            nonlocal captured
            if captured is not None:
                return
            captured = CapturedResponse(status=status, body=body, headers=headers, text=text)
        try:
            output = await DslTransportHttpBackend.units.dsl_syntax_showcase.DslSyntaxShowcase(
                typed_input,
            )
            capture(200, None, None, runtime.json_marshal(_json_write1(output)))
        except Exception as err:
            logging.getLogger(__name__).error('[dsl] LegacySearch failed', exc_info=err)
            if captured is None:
                _status, _body = _error_capture(err, 500)
                capture(_status, _body, None)
        if captured is None:
            capture(
                500,
                error_response(error_code.NO_RESPONSE, 'Block did not produce a response'),
                None,
            )
        assert captured is not None
        if captured.headers is not None:
            for k, v in captured.headers.items():
                response.headers[k] = v
        if captured.text is not None:
            return Response(
                content=captured.text,
                status_code=captured.status,
                headers=captured.headers,
                media_type='application/json',
            )
        response.status_code = captured.status
        return captured.body
...
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'required': ['error'],
                                'properties': {
                                    'error': {
                                        'type': 'object',
                                        'required': ['code', 'message'],
                                        'properties': {
                                            'code': {'type': 'string'},
                                            'message': {'type': 'string'},
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
            },
        },
        (_join_path(config.basePath, '/search'), 'get'): {
            'summary': 'Legacy search endpoint',
            'operationId': 'legacySearch',
            'deprecated': True,
            'parameters': [
                {
                    'name': 'q',
                    'in': 'query',
                    'required': True,
                    'description': 'Search query',
                    'schema': {'type': 'string'},
                },
            ],
            'responses': {
                '200': {
                    'description': 'Search results',
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'properties': {'recaptchaActionOverride': {'type': 'string'}},
                                'additionalProperties': True,
                            },
                        },
                    },
                },
                '400': {
                    'description': 'Request validation failed',
```
Imports: from typing import Annotated, Any, Awaitable, Callable, Dict, Optional, TypeAlias, TypedDict, cast; import logging; from backend import DslTransportHttpBackend; from typing import Any, cast; from primegraph_dsltransporthttpbackend import runtime; from fastapi import Body, Cookie, FastAPI, Header, Path, Query, Request, Response; from pydantic import ValidationError as _PydanticValidationError
Runtime helpers: json_marshal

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
Python / fastapi:
```
--- src/backend/DslTransportHttpBackend/units/api_gateway.py
import uuid
...
        ('POST', '/users'),
...
            ('POST', '/users', 'application/json', True),
...
    @app.post(_join_path(config.basePath, '/users'))
    async def _post_create_user(
        request: Request,
        response: Response,
        body: Dict[str, Any] = Body(...),
    ) -> Any:
        if not ((request.headers.get('authorization', '').lower().startswith('bearer '))):
            return JSONResponse(
                status_code=401,
                content={'error': {'code': 'AUTH_REQUIRED', 'message': 'Authorization required'}},
            )
        reqVars: Dict[str, Any] = {
            'params': {},
            'query': {},
            'headers': {'Authorization': request.headers.get('authorization')},
            'cookies': {},
            'body': body,
        }
        try:
            handler_input: Dict[str, Any] = {
                "userId": str(uuid.uuid4()),
                "items": [],
                "payload": runtime.json_marshal(reqVars["body"]),
                "secret": "",
                "threshold": 0,
            }
        except Exception as err:
            logging.getLogger(__name__).error('[dsl] CreateUser failed', exc_info=err)
            _prep_status, _prep_body = _error_capture(err, 400)
            response.status_code = _prep_status
            return _prep_body
        try:
            typed_input = DslTransportHttpBackend.units.dsl_syntax_showcase.Input.model_validate(
                handler_input
            )
        except _PydanticValidationError as ve:
            response.status_code = 400
            return error_response(
                error_code.VALIDATION_FAILED,
                _validation_message(ve.errors()),
            )
        captured: Optional[CapturedResponse] = None
        def capture(
            status: int,
            body: Any,
            headers: Optional[Dict[str, str]] = None,
            text: Optional[str] = None,
        ) -> None:
            nonlocal captured
            if captured is not None:
                return
            captured = CapturedResponse(status=status, body=body, headers=headers, text=text)
        try:
            output = await DslTransportHttpBackend.units.dsl_syntax_showcase.DslSyntaxShowcase(
                typed_input,
            )
            capture(201, None, None, runtime.json_marshal(_json_write1(output)))
        except Exception as err:
            logging.getLogger(__name__).error('[dsl] CreateUser failed', exc_info=err)
            if captured is None:
                _status, _body = _error_capture(err, 500)
                capture(_status, _body, None)
        if captured is None:
            capture(
                500,
                error_response(error_code.NO_RESPONSE, 'Block did not produce a response'),
                None,
            )
        assert captured is not None
        if captured.headers is not None:
            for k, v in captured.headers.items():
                response.headers[k] = v
        if captured.text is not None:
            return Response(
                content=captured.text,
                status_code=captured.status,
                headers=captured.headers,
                media_type='application/json',
            )
        response.status_code = captured.status
        return captured.body
...
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'required': ['error'],
                                'properties': {
                                    'error': {
                                        'type': 'object',
                                        'required': ['code', 'message'],
                                        'properties': {
                                            'code': {'type': 'string'},
                                            'message': {'type': 'string'},
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
            },
        },
        (_join_path(config.basePath, '/users'), 'post'): {
            'summary': 'Create a new user',
            'operationId': 'createUser',
            'security': [{'BearerAuth': []}],
            'requestBody': {
                'required': True,
                'content': {'application/json': {'schema': {'type': 'object'}}},
            },
            'responses': {
                '201': {
                    'description': 'User created',
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'properties': {'recaptchaActionOverride': {'type': 'string'}},
                                'additionalProperties': True,
                            },
                        },
                    },
                },
                '400': {
                    'description': 'Request validation failed',
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'required': ['error'],
                                'properties': {
                                    'error': {
                                        'type': 'object',
                                        'required': ['code', 'message'],
                                        'properties': {
                                            'code': {'type': 'string'},
                                            'message': {'type': 'string'},
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
                '401': {
                    'description': 'Authorization required',
```
Imports: import uuid; from typing import Annotated, Any, Awaitable, Callable, Dict, Optional, TypeAlias, TypedDict, cast; import logging; from backend import DslTransportHttpBackend; from typing import Any, cast; from primegraph_dsltransporthttpbackend import runtime; from fastapi import Body, Cookie, FastAPI, Header, Path, Query, Request, Response; from fastapi.responses import JSONResponse; from pydantic import ValidationError as _PydanticValidationError
Runtime helpers: json_marshal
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
Python / fastapi:
```
--- src/backend/DslTransportHttpBackend/units/api_gateway.py
        ('POST', '/users/{id}/avatar'),
...
            ('POST', '/users/{id}/avatar', 'application/octet-stream', True),
...
    @app.post(_join_path(config.basePath, '/users/{id}/avatar'))
    async def _post_upload_avatar(
        request: Request,
        response: Response,
        body: bytes = Body(...),
        x1: str = Path(..., alias='id'),
    ) -> Any:
        if not ((request.headers.get('authorization', '').lower().startswith('bearer '))):
            return JSONResponse(
                status_code=401,
                content={'error': {'code': 'AUTH_REQUIRED', 'message': 'Authorization required'}},
            )
        reqVars: Dict[str, Any] = {
            'params': {'id': x1},
            'query': {},
            'headers': {'Authorization': request.headers.get('authorization')},
            'cookies': {},
            'body': body,
        }
        handler_input: Dict[str, Any] = {
            "userId": reqVars["params"]["id"],
            "items": [],
            "payload": "",
            "secret": "",
            "threshold": 0,
        }
        try:
            typed_input = DslTransportHttpBackend.units.dsl_syntax_showcase.Input.model_validate(
                handler_input
            )
        except _PydanticValidationError as ve:
            response.status_code = 400
            return error_response(
                error_code.VALIDATION_FAILED,
                _validation_message(ve.errors()),
            )
        captured: Optional[CapturedResponse] = None
        def capture(
            status: int,
            body: Any,
            headers: Optional[Dict[str, str]] = None,
            text: Optional[str] = None,
        ) -> None:
            nonlocal captured
            if captured is not None:
                return
            captured = CapturedResponse(status=status, body=body, headers=headers, text=text)
        try:
            output = await DslTransportHttpBackend.units.dsl_syntax_showcase.DslSyntaxShowcase(
                typed_input,
            )
            capture(200, None, None, runtime.json_marshal(_json_write1(output)))
        except Exception as err:
            logging.getLogger(__name__).error('[dsl] UploadAvatar failed', exc_info=err)
            if captured is None:
                _status, _body = _error_capture(err, 500)
                capture(_status, _body, None)
        if captured is None:
            capture(
                500,
                error_response(error_code.NO_RESPONSE, 'Block did not produce a response'),
                None,
            )
        assert captured is not None
        if captured.headers is not None:
            for k, v in captured.headers.items():
                response.headers[k] = v
        if captured.text is not None:
            return Response(
                content=captured.text,
                status_code=captured.status,
                headers=captured.headers,
                media_type='application/json',
            )
        response.status_code = captured.status
        return captured.body
...
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'properties': {'recaptchaActionOverride': {'type': 'string'}},
                                'additionalProperties': True,
                            },
                        },
                    },
                },
                '400': {
                    'description': 'Request validation failed',
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'required': ['error'],
                                'properties': {
                                    'error': {
                                        'type': 'object',
                                        'required': ['code', 'message'],
                                        'properties': {
                                            'code': {'type': 'string'},
                                            'message': {'type': 'string'},
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
                '401': {
                    'description': 'Authorization required',
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'required': ['error'],
                                'properties': {
                                    'error': {
                                        'type': 'object',
                                        'required': ['code', 'message'],
                                        'properties': {
                                            'code': {'type': 'string'},
                                            'message': {'type': 'string'},
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
            },
        },
        (_join_path(config.basePath, '/users/{id}/avatar'), 'post'): {
            'summary': 'Upload user avatar (binary)',
            'operationId': 'uploadAvatar',
            'security': [{'BearerAuth': []}],
            'parameters': [
                {'name': 'id', 'in': 'path', 'required': True, 'schema': {'type': 'string'}}
            ],
            'requestBody': {
                'required': True,
                'content': {
                    'application/octet-stream': {'schema': {'type': 'string', 'format': 'binary'}}
                },
            },
            'responses': {
                '200': {
                    'description': 'Avatar uploaded',
```
Imports: from typing import Annotated, Any, Awaitable, Callable, Dict, Optional, TypeAlias, TypedDict, cast; import logging; from backend import DslTransportHttpBackend; from typing import Any, cast; from primegraph_dsltransporthttpbackend import runtime; from fastapi import Body, Cookie, FastAPI, Header, Path, Query, Request, Response; from fastapi.responses import JSONResponse; from pydantic import ValidationError as _PydanticValidationError
Runtime helpers: json_marshal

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
Python / fastapi:
```
--- src/backend/DslTransportHttpBackend/units/api_gateway.py
        ('PUT', '/users/{id}'),
...
            ('PUT', '/users/{id}', 'application/json', True),
...
    @app.put(_join_path(config.basePath, '/users/{id}'))
    async def _put_update_user(
        request: Request,
        response: Response,
        body: Dict[str, Any] = Body(...),
        x1: str = Path(..., alias='id'),
    ) -> Any:
        if not ((request.headers.get('authorization', '').lower().startswith('bearer '))):
            return JSONResponse(
                status_code=401,
                content={'error': {'code': 'AUTH_REQUIRED', 'message': 'Authorization required'}},
            )
        reqVars: Dict[str, Any] = {
            'params': {'id': x1},
            'query': {},
            'headers': {'Authorization': request.headers.get('authorization')},
            'cookies': {},
            'body': body,
        }
        try:
            handler_input: Dict[str, Any] = {
                "userId": reqVars["params"]["id"],
                "items": [],
                "payload": runtime.json_marshal(reqVars["body"]),
                "secret": "",
                "threshold": 0,
            }
        except Exception as err:
            logging.getLogger(__name__).error('[dsl] UpdateUser failed', exc_info=err)
            _prep_status, _prep_body = _error_capture(err, 400)
            response.status_code = _prep_status
            return _prep_body
        try:
            typed_input = DslTransportHttpBackend.units.dsl_syntax_showcase.Input.model_validate(
                handler_input
            )
        except _PydanticValidationError as ve:
            response.status_code = 400
            return error_response(
                error_code.VALIDATION_FAILED,
                _validation_message(ve.errors()),
            )
        captured: Optional[CapturedResponse] = None
        def capture(
            status: int,
            body: Any,
            headers: Optional[Dict[str, str]] = None,
            text: Optional[str] = None,
        ) -> None:
            nonlocal captured
            if captured is not None:
                return
            captured = CapturedResponse(status=status, body=body, headers=headers, text=text)
        try:
            output = await DslTransportHttpBackend.units.dsl_syntax_showcase.DslSyntaxShowcase(
                typed_input,
            )
            capture(200, None, None, runtime.json_marshal(_json_write1(output)))
        except Exception as err:
            logging.getLogger(__name__).error('[dsl] UpdateUser failed', exc_info=err)
            if captured is None:
                _status, _body = _error_capture(err, 500)
                capture(_status, _body, None)
        if captured is None:
            capture(
                500,
                error_response(error_code.NO_RESPONSE, 'Block did not produce a response'),
                None,
            )
        assert captured is not None
        if captured.headers is not None:
            for k, v in captured.headers.items():
                response.headers[k] = v
        if captured.text is not None:
            return Response(
                content=captured.text,
                status_code=captured.status,
                headers=captured.headers,
                media_type='application/json',
            )
        response.status_code = captured.status
        return captured.body
...
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'required': ['error'],
                                'properties': {
                                    'error': {
                                        'type': 'object',
                                        'required': ['code', 'message'],
                                        'properties': {
                                            'code': {'type': 'string'},
                                            'message': {'type': 'string'},
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
            },
        },
        (_join_path(config.basePath, '/users/{id}'), 'put'): {
            'summary': 'Replace a user',
            'operationId': 'updateUser',
            'security': [{'BearerAuth': []}],
            'parameters': [
                {'name': 'id', 'in': 'path', 'required': True, 'schema': {'type': 'string'}}
            ],
            'requestBody': {
                'required': True,
                'content': {'application/json': {'schema': {'type': 'object'}}},
            },
            'responses': {
                '200': {
                    'description': 'User updated',
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'properties': {'recaptchaActionOverride': {'type': 'string'}},
                                'additionalProperties': True,
                            },
                        },
                    },
                },
                '400': {
                    'description': 'Request validation failed',
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'required': ['error'],
                                'properties': {
                                    'error': {
                                        'type': 'object',
                                        'required': ['code', 'message'],
                                        'properties': {
                                            'code': {'type': 'string'},
                                            'message': {'type': 'string'},
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
                '401': {
                    'description': 'Authorization required',
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'required': ['error'],
                                'properties': {
                                    'error': {
                                        'type': 'object',
                                        'required': ['code', 'message'],
                                        'properties': {
                                            'code': {'type': 'string'},
                                            'message': {'type': 'string'},
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
                '404': {
                    'description': 'User not found',
```
Imports: from typing import Annotated, Any, Awaitable, Callable, Dict, Optional, TypeAlias, TypedDict, cast; import logging; from backend import DslTransportHttpBackend; from typing import Any, cast; from primegraph_dsltransporthttpbackend import runtime; from fastapi import Body, Cookie, FastAPI, Header, Path, Query, Request, Response; from fastapi.responses import JSONResponse; from pydantic import ValidationError as _PydanticValidationError
Runtime helpers: json_marshal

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
Python / fastapi:
```
--- src/backend/DslTransportHttpBackend/units/api_gateway.py
        ('PATCH', '/users/{id}'),
...
            ('PATCH', '/users/{id}', 'application/json', True),
...
    @app.patch(_join_path(config.basePath, '/users/{id}'))
    async def _patch_patch_user(
        request: Request,
        response: Response,
        body: Dict[str, Any] = Body(...),
        x1: str = Path(..., alias='id'),
    ) -> Any:
        if not ((request.headers.get('authorization', '').lower().startswith('bearer '))):
            return JSONResponse(
                status_code=401,
                content={'error': {'code': 'AUTH_REQUIRED', 'message': 'Authorization required'}},
            )
        reqVars: Dict[str, Any] = {
            'params': {'id': x1},
            'query': {},
            'headers': {'Authorization': request.headers.get('authorization')},
            'cookies': {},
            'body': body,
        }
        try:
            handler_input: Dict[str, Any] = {
                "userId": reqVars["params"]["id"],
                "items": [],
                "payload": runtime.json_marshal(reqVars["body"]),
                "secret": "",
                "threshold": 0,
            }
        except Exception as err:
            logging.getLogger(__name__).error('[dsl] PatchUser failed', exc_info=err)
            _prep_status, _prep_body = _error_capture(err, 400)
            response.status_code = _prep_status
            return _prep_body
        try:
            typed_input = DslTransportHttpBackend.units.dsl_syntax_showcase.Input.model_validate(
                handler_input
            )
        except _PydanticValidationError as ve:
            response.status_code = 400
            return error_response(
                error_code.VALIDATION_FAILED,
                _validation_message(ve.errors()),
            )
        captured: Optional[CapturedResponse] = None
        def capture(
            status: int,
            body: Any,
            headers: Optional[Dict[str, str]] = None,
            text: Optional[str] = None,
        ) -> None:
            nonlocal captured
            if captured is not None:
                return
            captured = CapturedResponse(status=status, body=body, headers=headers, text=text)
        try:
            output = await DslTransportHttpBackend.units.dsl_syntax_showcase.DslSyntaxShowcase(
                typed_input,
            )
            capture(200, None, None, runtime.json_marshal(_json_write1(output)))
        except Exception as err:
            logging.getLogger(__name__).error('[dsl] PatchUser failed', exc_info=err)
            if captured is None:
                _status, _body = _error_capture(err, 500)
                capture(_status, _body, None)
        if captured is None:
            capture(
                500,
                error_response(error_code.NO_RESPONSE, 'Block did not produce a response'),
                None,
            )
        assert captured is not None
        if captured.headers is not None:
            for k, v in captured.headers.items():
                response.headers[k] = v
        if captured.text is not None:
            return Response(
                content=captured.text,
                status_code=captured.status,
                headers=captured.headers,
                media_type='application/json',
            )
        response.status_code = captured.status
        return captured.body
...
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'required': ['error'],
                                'properties': {
                                    'error': {
                                        'type': 'object',
                                        'required': ['code', 'message'],
                                        'properties': {
                                            'code': {'type': 'string'},
                                            'message': {'type': 'string'},
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
            },
        },
        (_join_path(config.basePath, '/users/{id}'), 'patch'): {
            'summary': 'Partially update a user',
            'operationId': 'patchUser',
            'security': [{'BearerAuth': []}],
            'parameters': [
                {'name': 'id', 'in': 'path', 'required': True, 'schema': {'type': 'string'}}
            ],
            'requestBody': {
                'required': True,
                'content': {'application/json': {'schema': {'type': 'object'}}},
            },
            'responses': {
                '200': {
                    'description': 'User patched',
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'properties': {'recaptchaActionOverride': {'type': 'string'}},
                                'additionalProperties': True,
                            },
                        },
                    },
                },
                '400': {
                    'description': 'Request validation failed',
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'required': ['error'],
                                'properties': {
                                    'error': {
                                        'type': 'object',
                                        'required': ['code', 'message'],
                                        'properties': {
                                            'code': {'type': 'string'},
                                            'message': {'type': 'string'},
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
                '401': {
                    'description': 'Authorization required',
```
Imports: from typing import Annotated, Any, Awaitable, Callable, Dict, Optional, TypeAlias, TypedDict, cast; import logging; from backend import DslTransportHttpBackend; from typing import Any, cast; from primegraph_dsltransporthttpbackend import runtime; from fastapi import Body, Cookie, FastAPI, Header, Path, Query, Request, Response; from fastapi.responses import JSONResponse; from pydantic import ValidationError as _PydanticValidationError
Runtime helpers: json_marshal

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
Python / fastapi:
```
--- src/backend/DslTransportHttpBackend/units/api_gateway.py
        ('DELETE', '/users/{id}'),
...
    @app.delete(_join_path(config.basePath, '/users/{id}'))
    async def _delete_delete_user(
        request: Request,
        response: Response,
        x1: str = Path(..., alias='id'),
    ) -> Any:
        if not ((request.headers.get('authorization', '').lower().startswith('bearer '))):
            return JSONResponse(
                status_code=401,
                content={'error': {'code': 'AUTH_REQUIRED', 'message': 'Authorization required'}},
            )
        reqVars: Dict[str, Any] = {
            'params': {'id': x1},
            'query': {},
            'headers': {'Authorization': request.headers.get('authorization')},
            'cookies': {},
        }
        handler_input: Dict[str, Any] = {
            "userId": reqVars["params"]["id"],
            "items": [],
            "payload": "",
            "secret": "",
            "threshold": 0,
        }
        try:
            typed_input = DslTransportHttpBackend.units.dsl_syntax_showcase.Input.model_validate(
                handler_input
            )
        except _PydanticValidationError as ve:
            response.status_code = 400
            return error_response(
                error_code.VALIDATION_FAILED,
                _validation_message(ve.errors()),
            )
        captured: Optional[CapturedResponse] = None
        def capture(
            status: int,
            body: Any,
            headers: Optional[Dict[str, str]] = None,
            text: Optional[str] = None,
        ) -> None:
            nonlocal captured
            if captured is not None:
                return
            captured = CapturedResponse(status=status, body=body, headers=headers, text=text)
        try:
            await DslTransportHttpBackend.units.dsl_syntax_showcase.DslSyntaxShowcase(
                typed_input,
            )
            capture(204, None, None)
        except Exception as err:
            logging.getLogger(__name__).error('[dsl] DeleteUser failed', exc_info=err)
            if captured is None:
                _status, _body = _error_capture(err, 500)
                capture(_status, _body, None)
        if captured is None:
            capture(
                500,
                error_response(error_code.NO_RESPONSE, 'Block did not produce a response'),
                None,
            )
        assert captured is not None
        if captured.headers is not None:
            for k, v in captured.headers.items():
                response.headers[k] = v
        if captured.status == 204:
            return Response(status_code=204)
        if captured.text is not None:
            return Response(
                content=captured.text,
                status_code=captured.status,
                headers=captured.headers,
                media_type='application/json',
            )
        response.status_code = captured.status
        return captured.body
...
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'required': ['error'],
                                'properties': {
                                    'error': {
                                        'type': 'object',
                                        'required': ['code', 'message'],
                                        'properties': {
                                            'code': {'type': 'string'},
                                            'message': {'type': 'string'},
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
            },
        },
        (_join_path(config.basePath, '/users/{id}'), 'delete'): {
            'summary': 'Delete a user',
            'operationId': 'deleteUser',
            'security': [{'BearerAuth': []}],
            'parameters': [
                {'name': 'id', 'in': 'path', 'required': True, 'schema': {'type': 'string'}}
            ],
            'responses': {
                '204': {
                    'description': 'User deleted',
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'properties': {'recaptchaActionOverride': {'type': 'string'}},
                                'additionalProperties': True,
                            },
                        },
                    },
                },
                '400': {
                    'description': 'Request validation failed',
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'required': ['error'],
                                'properties': {
                                    'error': {
                                        'type': 'object',
                                        'required': ['code', 'message'],
                                        'properties': {
                                            'code': {'type': 'string'},
                                            'message': {'type': 'string'},
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
                '401': {
                    'description': 'Authorization required',
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'required': ['error'],
                                'properties': {
                                    'error': {
                                        'type': 'object',
                                        'required': ['code', 'message'],
                                        'properties': {
                                            'code': {'type': 'string'},
                                            'message': {'type': 'string'},
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
                '404': {
                    'description': 'User not found',
```
Imports: from typing import Annotated, Any, Awaitable, Callable, Dict, Optional, TypeAlias, TypedDict, cast; import logging; from backend import DslTransportHttpBackend; from typing import Any, cast; from fastapi import Body, Cookie, FastAPI, Header, Path, Query, Request, Response; from fastapi.responses import JSONResponse; from pydantic import ValidationError as _PydanticValidationError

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
Python / fastapi:
```
--- src/backend/DslTransportHttpBackend/units/api_gateway.py
        ('OPTIONS', '/users'),
...
    @app.options(_join_path(config.basePath, '/users'))
    async def _options_describe_users(request: Request, response: Response) -> Any:
        handler_input: Dict[str, Any] = {
            "userId": "",
            "items": [],
            "payload": "",
            "secret": "",
            "threshold": 0,
        }
        try:
            typed_input = DslTransportHttpBackend.units.dsl_syntax_showcase.Input.model_validate(
                handler_input
            )
        except _PydanticValidationError as ve:
            response.status_code = 400
            return error_response(
                error_code.VALIDATION_FAILED,
                _validation_message(ve.errors()),
            )
        captured: Optional[CapturedResponse] = None
        def capture(
            status: int,
            body: Any,
            headers: Optional[Dict[str, str]] = None,
            text: Optional[str] = None,
        ) -> None:
            nonlocal captured
            if captured is not None:
                return
            captured = CapturedResponse(status=status, body=body, headers=headers, text=text)
        try:
            output = await DslTransportHttpBackend.units.dsl_syntax_showcase.DslSyntaxShowcase(
                typed_input,
            )
            capture(200, None, None, runtime.json_marshal(_json_write1(output)))
        except Exception as err:
            logging.getLogger(__name__).error('[dsl] DescribeUsers failed', exc_info=err)
            if captured is None:
                _status, _body = _error_capture(err, 500)
                capture(_status, _body, None)
        if captured is None:
            capture(
                500,
                error_response(error_code.NO_RESPONSE, 'Block did not produce a response'),
                None,
            )
        assert captured is not None
        if captured.headers is not None:
            for k, v in captured.headers.items():
                response.headers[k] = v
        if captured.text is not None:
            return Response(
                content=captured.text,
                status_code=captured.status,
                headers=captured.headers,
                media_type='application/json',
            )
        response.status_code = captured.status
        return captured.body
...
                    },
                },
            },
        },
        (_join_path(config.basePath, '/users'), 'options'): {
            'summary': 'Describe the methods the users collection answers',
            'operationId': 'describeUsers',
            'responses': {
                '200': {
                    'description': 'Methods described',
                    'content': {
                        'application/json': {
                            'schema': {'type': 'object', 'additionalProperties': True}
                        }
```
Imports: from typing import Annotated, Any, Awaitable, Callable, Dict, Optional, TypeAlias, TypedDict, cast; import logging; from backend import DslTransportHttpBackend; from typing import Any, cast; from primegraph_dsltransporthttpbackend import runtime; from fastapi import Body, Cookie, FastAPI, Header, Path, Query, Request, Response; from pydantic import ValidationError as _PydanticValidationError
Runtime helpers: json_marshal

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
Python / fastapi:
```
--- src/backend/DslTransportHttpBackend/units/api_gateway.py
        ('HEAD', '/users/{id}'),
...
    @app.head(_join_path(config.basePath, '/users/{id}'))
    async def _head_check_user_exists(
        request: Request,
        response: Response,
        x1: str = Path(..., alias='id'),
    ) -> Any:
        reqVars: Dict[str, Any] = {
            'params': {'id': x1},
            'query': {},
            'headers': {},
            'cookies': {},
        }
        handler_input: Dict[str, Any] = {
            "userId": reqVars["params"]["id"],
            "items": [],
            "payload": "",
            "secret": "",
            "threshold": 0,
        }
        try:
            typed_input = DslTransportHttpBackend.units.dsl_syntax_showcase.Input.model_validate(
                handler_input
            )
        except _PydanticValidationError as ve:
            response.status_code = 400
            return error_response(
                error_code.VALIDATION_FAILED,
                _validation_message(ve.errors()),
            )
        captured: Optional[CapturedResponse] = None
        def capture(
            status: int,
            body: Any,
            headers: Optional[Dict[str, str]] = None,
            text: Optional[str] = None,
        ) -> None:
            nonlocal captured
            if captured is not None:
                return
            captured = CapturedResponse(status=status, body=body, headers=headers, text=text)
        try:
            output = await DslTransportHttpBackend.units.dsl_syntax_showcase.DslSyntaxShowcase(
                typed_input,
            )
            capture(200, None, None, runtime.json_marshal(_json_write1(output)))
        except Exception as err:
            logging.getLogger(__name__).error('[dsl] CheckUserExists failed', exc_info=err)
            if captured is None:
                _status, _body = _error_capture(err, 500)
                capture(_status, _body, None)
        if captured is None:
            capture(
                500,
                error_response(error_code.NO_RESPONSE, 'Block did not produce a response'),
                None,
            )
        assert captured is not None
        if captured.headers is not None:
            for k, v in captured.headers.items():
                response.headers[k] = v
        if captured.text is not None:
            return Response(
                content=captured.text,
                status_code=captured.status,
                headers=captured.headers,
                media_type='application/json',
            )
        response.status_code = captured.status
        return captured.body
...
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'required': ['error'],
                                'properties': {
                                    'error': {
                                        'type': 'object',
                                        'required': ['code', 'message'],
                                        'properties': {
                                            'code': {'type': 'string'},
                                            'message': {'type': 'string'},
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
            },
        },
        (_join_path(config.basePath, '/users/{id}'), 'head'): {
            'summary': 'Check that a user exists without reading it',
            'operationId': 'headUser',
            'parameters': [
                {'name': 'id', 'in': 'path', 'required': True, 'schema': {'type': 'string'}}
            ],
            'responses': {
                '200': {
                    'description': 'User exists',
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'properties': {'recaptchaActionOverride': {'type': 'string'}},
                                'additionalProperties': True,
                            },
                        },
                    },
                },
                '400': {
                    'description': 'Request validation failed',
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'required': ['error'],
                                'properties': {
                                    'error': {
                                        'type': 'object',
                                        'required': ['code', 'message'],
                                        'properties': {
                                            'code': {'type': 'string'},
                                            'message': {'type': 'string'},
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
                '401': {
                    'description': 'Authorization required',
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'required': ['error'],
                                'properties': {
                                    'error': {
                                        'type': 'object',
                                        'required': ['code', 'message'],
                                        'properties': {
                                            'code': {'type': 'string'},
                                            'message': {'type': 'string'},
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
                '404': {
                    'description': 'User not found',
```
Imports: from typing import Annotated, Any, Awaitable, Callable, Dict, Optional, TypeAlias, TypedDict, cast; import logging; from backend import DslTransportHttpBackend; from typing import Any, cast; from primegraph_dsltransporthttpbackend import runtime; from fastapi import Body, Cookie, FastAPI, Header, Path, Query, Request, Response; from pydantic import ValidationError as _PydanticValidationError
Runtime helpers: json_marshal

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
Python / fastapi:
```
--- src/backend/DslTransportHttpBackend/units/api_gateway.py
        ('TRACE', '/debug/trace'),
...
    @app.api_route('/debug/trace', methods=['TRACE'])
    async def _trace_trace_request(request: Request, response: Response) -> Any:
        handler_input: Dict[str, Any] = {
            "userId": "",
            "items": [],
            "payload": "",
            "secret": "",
            "threshold": 0,
        }
        try:
            typed_input = DslTransportHttpBackend.units.dsl_syntax_showcase.Input.model_validate(
                handler_input
            )
        except _PydanticValidationError as ve:
            response.status_code = 400
            return error_response(
                error_code.VALIDATION_FAILED,
                _validation_message(ve.errors()),
            )
        captured: Optional[CapturedResponse] = None
        def capture(
            status: int,
            body: Any,
            headers: Optional[Dict[str, str]] = None,
            text: Optional[str] = None,
        ) -> None:
            nonlocal captured
            if captured is not None:
                return
            captured = CapturedResponse(status=status, body=body, headers=headers, text=text)
        try:
            output = await DslTransportHttpBackend.units.dsl_syntax_showcase.DslSyntaxShowcase(
                typed_input,
            )
            capture(200, None, None, runtime.json_marshal(_json_write1(output)))
        except Exception as err:
            logging.getLogger(__name__).error('[dsl] TraceRequest failed', exc_info=err)
            if captured is None:
                _status, _body = _error_capture(err, 500)
                capture(_status, _body, None)
        if captured is None:
            capture(
                500,
                error_response(error_code.NO_RESPONSE, 'Block did not produce a response'),
                None,
            )
        assert captured is not None
        if captured.headers is not None:
            for k, v in captured.headers.items():
                response.headers[k] = v
        if captured.text is not None:
            return Response(
                content=captured.text,
                status_code=captured.status,
                headers=captured.headers,
                media_type='application/json',
            )
        response.status_code = captured.status
        return captured.body
...
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'properties': {'recaptchaActionOverride': {'type': 'string'}},
                                'additionalProperties': True,
                            },
                        },
                    },
                },
                '400': {
                    'description': 'Request validation failed',
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'required': ['error'],
                                'properties': {
                                    'error': {
                                        'type': 'object',
                                        'required': ['code', 'message'],
                                        'properties': {
                                            'code': {'type': 'string'},
                                            'message': {'type': 'string'},
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
                '401': {
                    'description': 'Authorization required',
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'required': ['error'],
                                'properties': {
                                    'error': {
                                        'type': 'object',
                                        'required': ['code', 'message'],
                                        'properties': {
                                            'code': {'type': 'string'},
                                            'message': {'type': 'string'},
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
                '404': {
                    'description': 'User not found',
                    'content': {
                        'application/json': {
                            'schema': {
                                'type': 'object',
                                'required': ['error'],
                                'properties': {
                                    'error': {
                                        'type': 'object',
                                        'required': ['code', 'message'],
                                        'properties': {
                                            'code': {'type': 'string'},
                                            'message': {'type': 'string'},
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
            },
        },
        (_join_path(config.basePath, '/debug/trace'), 'trace'): {
            'summary': 'Echo the request back for diagnostics',
            'operationId': 'traceRequest',
            'responses': {
                '200': {
                    'description': 'Request echoed',
```
Imports: from typing import Annotated, Any, Awaitable, Callable, Dict, Optional, TypeAlias, TypedDict, cast; import logging; from backend import DslTransportHttpBackend; from typing import Any, cast; from primegraph_dsltransporthttpbackend import runtime; from fastapi import Body, Cookie, FastAPI, Header, Path, Query, Request, Response; from pydantic import ValidationError as _PydanticValidationError
Runtime helpers: json_marshal

#### Example (technical capability)
The same, word for word, as under "transportEvent http/GET" above.
