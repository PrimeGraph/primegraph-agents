---
name: knowledge-every-event-of-the-http-transport-304ea826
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
Go / chi:
```
--- backend/DslTransportHttpBackend/apigateway.go
	r.Get(joinPath(config.basePath, "/users/{id}"), func(w http.ResponseWriter, req *http.Request) {
		if !(runtime.HasJwtCredential(req)) {
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusUnauthorized)
			_ = json.NewEncoder(w).Encode(map[string]any{
				"error": map[string]string{
					"code":    "AUTH_REQUIRED",
					"message": "Authorization required",
				},
			})
			return
		}
		var reqScope struct {
			Params struct {
				Id string
			}
			Query struct {
				Fields *string
			}
			Headers struct {
				XRequestID    *string
				Authorization *string
			}
		}
		{
			var x1 string = chi.URLParam(req, "id")
			if x1 == "" {
				w.Header().Set("Content-Type", "application/json")
				w.WriteHeader(http.StatusBadRequest)
				_ = json.NewEncoder(w).Encode(map[string]any{
					"error": map[string]any{
						"code":    "VALIDATION_FAILED",
						"message": "Path parameter 'id' is required",
					},
				})
				return
			}
			reqScope.Params.Id = x1
		}
		{
			x1 := req.URL.Query()
			if x1.Has("fields") {
				x2 := x1.Get("fields")
				reqScope.Query.Fields = &x2
			}
		}
		{
			x1 := req.Header.Values("X-Request-ID")
			if len(x1) > 0 {
				x2 := x1[0]
				reqScope.Headers.XRequestID = &x2
			}
		}
		{
			x1 := req.Header.Values("Authorization")
			if len(x1) > 0 {
				x2 := x1[0]
				reqScope.Headers.Authorization = &x2
			}
		}
		handlerInput := struct {
			UserId string `json:"userId" firestore:"userId"`
			Items  []struct {
				Name   string  `json:"name" firestore:"name"`
				Price  float64 `json:"price" firestore:"price"`
				Active bool    `json:"active" firestore:"active"`
			} `json:"items" firestore:"items"`
			Payload   string `json:"payload" firestore:"payload"`
			Secret    string `json:"secret" firestore:"secret"`
			Threshold int64  `json:"threshold" firestore:"threshold"`
		}{
			UserId: reqScope.Params.Id,
			Items: []struct {
				Name   string  `json:"name" firestore:"name"`
				Price  float64 `json:"price" firestore:"price"`
				Active bool    `json:"active" firestore:"active"`
			}{},
			Payload:   "",
			Secret:    "",
			Threshold: 0,
		}
		var captured *capturedResponse
		capture := func(status int, body any, headers map[string]string) {
			if captured != nil {
				return
			}
			captured = &capturedResponse{status: status, body: body, headers: headers}
		}
		func() {
			defer func() {
				if rec := recover(); rec != nil {
					runtime.LogPanic(rec)
					if captured == nil {
						capture(500, errorResponse("INTERNAL_ERROR", "Internal server error"), nil)
					}
				}
			}()
			output, _err := DslSyntaxShowcase(req.Context(), handlerInput)
			if _err != nil {
				runtime.LogHandlerError(_err)
				if captured == nil {
					_errStatus, _errBody := runtime.ErrorCapture(_err, 500)
					capture(_errStatus, _errBody, nil)
				}
				return
			}
			if captured == nil {
				capture(200, output, nil)
			}
		}()
		if captured == nil {
			capture(500, errorResponse("NO_RESPONSE", "Block did not produce a response"), nil)
		}
		writeJSON(w, captured.status, captured.body, captured.headers)
	})
```
Imports: import "encoding/json"; import "net/http"; import chi "github.com/go-chi/chi/v5"; import runtime "github.com/primegraph/dsltransporthttpbackend/runtime"
Runtime helpers: ErrorCapture, HasJwtCredential, LogHandlerError, LogPanic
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
Go / chi:
```
--- backend/DslTransportHttpBackend/apigateway.go
	r.Get(joinPath(config.basePath, "/users"), func(w http.ResponseWriter, req *http.Request) {
		var reqScope struct {
			Query struct {
				Limit  *int64
				Offset *int64
				Sort   *string
			}
		}
		{
			x1 := req.URL.Query()
			if x1.Has("limit") {
				x2 := x1.Get("limit")
				x3, _e := runtime.ParseIntParam("limit", x2, true, 64)
				if _e != nil {
					w.Header().Set("Content-Type", "application/json")
					w.WriteHeader(http.StatusBadRequest)
					_ = json.NewEncoder(w).Encode(map[string]any{
						"error": map[string]any{
							"code":    "VALIDATION_FAILED",
							"message": _e.Error(),
						},
					})
					return
				}
				reqScope.Query.Limit = &x3
			}
		}
		{
			x1 := req.URL.Query()
			if x1.Has("offset") {
				x2 := x1.Get("offset")
				x3, _e := runtime.ParseIntParam("offset", x2, true, 64)
				if _e != nil {
					w.Header().Set("Content-Type", "application/json")
					w.WriteHeader(http.StatusBadRequest)
					_ = json.NewEncoder(w).Encode(map[string]any{
						"error": map[string]any{
							"code":    "VALIDATION_FAILED",
							"message": _e.Error(),
						},
					})
					return
				}
				reqScope.Query.Offset = &x3
			}
		}
		{
			x1 := req.URL.Query()
			if x1.Has("sort") {
				x2 := x1.Get("sort")
				reqScope.Query.Sort = &x2
			}
		}
		handlerInput := struct {
			UserId string `json:"userId" firestore:"userId"`
			Items  []struct {
				Name   string  `json:"name" firestore:"name"`
				Price  float64 `json:"price" firestore:"price"`
				Active bool    `json:"active" firestore:"active"`
			} `json:"items" firestore:"items"`
			Payload   string `json:"payload" firestore:"payload"`
			Secret    string `json:"secret" firestore:"secret"`
			Threshold int64  `json:"threshold" firestore:"threshold"`
		}{
			UserId: "",
			Items: []struct {
				Name   string  `json:"name" firestore:"name"`
				Price  float64 `json:"price" firestore:"price"`
				Active bool    `json:"active" firestore:"active"`
			}{},
			Payload:   "",
			Secret:    "",
			Threshold: runtime.CoalescePtr(reqScope.Query.Limit, 0),
		}
		var captured *capturedResponse
		capture := func(status int, body any, headers map[string]string) {
			if captured != nil {
				return
			}
			captured = &capturedResponse{status: status, body: body, headers: headers}
		}
		func() {
			defer func() {
				if rec := recover(); rec != nil {
					runtime.LogPanic(rec)
					if captured == nil {
						capture(500, errorResponse("INTERNAL_ERROR", "Internal server error"), nil)
					}
				}
			}()
			output, _err := DslSyntaxShowcase(req.Context(), handlerInput)
			if _err != nil {
				runtime.LogHandlerError(_err)
				if captured == nil {
					_errStatus, _errBody := runtime.ErrorCapture(_err, 500)
					capture(_errStatus, _errBody, nil)
				}
				return
			}
			if captured == nil {
				capture(200, output, nil)
			}
		}()
		if captured == nil {
			capture(500, errorResponse("NO_RESPONSE", "Block did not produce a response"), nil)
		}
		writeJSON(w, captured.status, captured.body, captured.headers)
	})
--- runtime/runtime.go
func CoalescePtr[T any](v *T, fallback T) T {
	if v != nil {
		return *v
	}
	return fallback
}
```
Imports: import "encoding/json"; import "net/http"; import runtime "github.com/primegraph/dsltransporthttpbackend/runtime"
Runtime helpers: CoalescePtr, ErrorCapture, LogHandlerError, LogPanic, ParseIntParam, go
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
Go / chi:
```
--- backend/DslTransportHttpBackend/apigateway.go
	r.Get(joinPath(config.basePath, "/session"), func(w http.ResponseWriter, req *http.Request) {
		var reqScope struct {
			Cookies struct {
				SessionId string
			}
		}
		{
			x1, _e := req.Cookie("session_id")
			if _e != nil {
				w.Header().Set("Content-Type", "application/json")
				w.WriteHeader(http.StatusBadRequest)
				_ = json.NewEncoder(w).Encode(map[string]any{
					"error": map[string]any{
						"code":    "VALIDATION_FAILED",
						"message": "Cookie 'session_id' is required",
					},
				})
				return
			}
			reqScope.Cookies.SessionId = x1.Value
		}
		handlerInput := struct {
			UserId string `json:"userId" firestore:"userId"`
			Items  []struct {
				Name   string  `json:"name" firestore:"name"`
				Price  float64 `json:"price" firestore:"price"`
				Active bool    `json:"active" firestore:"active"`
			} `json:"items" firestore:"items"`
			Payload   string `json:"payload" firestore:"payload"`
			Secret    string `json:"secret" firestore:"secret"`
			Threshold int64  `json:"threshold" firestore:"threshold"`
		}{
			UserId: "",
			Items: []struct {
				Name   string  `json:"name" firestore:"name"`
				Price  float64 `json:"price" firestore:"price"`
				Active bool    `json:"active" firestore:"active"`
			}{},
			Payload:   "",
			Secret:    reqScope.Cookies.SessionId,
			Threshold: 0,
		}
		var captured *capturedResponse
		capture := func(status int, body any, headers map[string]string) {
			if captured != nil {
				return
			}
			captured = &capturedResponse{status: status, body: body, headers: headers}
		}
		func() {
			defer func() {
				if rec := recover(); rec != nil {
					runtime.LogPanic(rec)
					if captured == nil {
						capture(500, errorResponse("INTERNAL_ERROR", "Internal server error"), nil)
					}
				}
			}()
			output, _err := DslSyntaxShowcase(req.Context(), handlerInput)
			if _err != nil {
				runtime.LogHandlerError(_err)
				if captured == nil {
					_errStatus, _errBody := runtime.ErrorCapture(_err, 500)
					capture(_errStatus, _errBody, nil)
				}
				return
			}
			if captured == nil {
				capture(200, output, nil)
			}
		}()
		if captured == nil {
			capture(500, errorResponse("NO_RESPONSE", "Block did not produce a response"), nil)
		}
		writeJSON(w, captured.status, captured.body, captured.headers)
	})
```
Imports: import "encoding/json"; import "net/http"; import runtime "github.com/primegraph/dsltransporthttpbackend/runtime"
Runtime helpers: ErrorCapture, LogHandlerError, LogPanic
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
Go / chi:
```
--- backend/DslTransportHttpBackend/apigateway.go
	r.Get(joinPath(config.basePath, "/internal/health"), func(w http.ResponseWriter, req *http.Request) {
		if !(runtime.HasApiKeyHeader(req, "X-API-Key")) {
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusUnauthorized)
			_ = json.NewEncoder(w).Encode(map[string]any{
				"error": map[string]string{
					"code":    "AUTH_REQUIRED",
					"message": "Authorization required",
				},
			})
			return
		}
		var reqScope struct {
			Headers struct {
				XAPIKey *string
			}
		}
		{
			x1 := req.Header.Values("X-API-Key")
			if len(x1) > 0 {
				x2 := x1[0]
				reqScope.Headers.XAPIKey = &x2
			}
		}
		handlerInput := struct {
			UserId string `json:"userId" firestore:"userId"`
			Items  []struct {
				Name   string  `json:"name" firestore:"name"`
				Price  float64 `json:"price" firestore:"price"`
				Active bool    `json:"active" firestore:"active"`
			} `json:"items" firestore:"items"`
			Payload   string `json:"payload" firestore:"payload"`
			Secret    string `json:"secret" firestore:"secret"`
			Threshold int64  `json:"threshold" firestore:"threshold"`
		}{
			UserId: "",
			Items: []struct {
				Name   string  `json:"name" firestore:"name"`
				Price  float64 `json:"price" firestore:"price"`
				Active bool    `json:"active" firestore:"active"`
			}{},
			Payload:   "",
			Secret:    "",
			Threshold: 0,
		}
		var captured *capturedResponse
		capture := func(status int, body any, headers map[string]string) {
			if captured != nil {
				return
			}
			captured = &capturedResponse{status: status, body: body, headers: headers}
		}
		func() {
			defer func() {
				if rec := recover(); rec != nil {
					runtime.LogPanic(rec)
					if captured == nil {
						capture(500, errorResponse("INTERNAL_ERROR", "Internal server error"), nil)
					}
				}
			}()
			output, _err := DslSyntaxShowcase(req.Context(), handlerInput)
			if _err != nil {
				runtime.LogHandlerError(_err)
				if captured == nil {
					_errStatus, _errBody := runtime.ErrorCapture(_err, 500)
					capture(_errStatus, _errBody, nil)
				}
				return
			}
			if captured == nil {
				capture(200, output, nil)
			}
		}()
		if captured == nil {
			capture(500, errorResponse("NO_RESPONSE", "Block did not produce a response"), nil)
		}
		writeJSON(w, captured.status, captured.body, captured.headers)
	})
```
Imports: import "encoding/json"; import "net/http"; import runtime "github.com/primegraph/dsltransporthttpbackend/runtime"
Runtime helpers: ErrorCapture, HasApiKeyHeader, LogHandlerError, LogPanic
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
Go / chi:
```
--- backend/DslTransportHttpBackend/apigateway.go
	r.Get(joinPath(config.basePath, "/reports/export"), func(w http.ResponseWriter, req *http.Request) {
		if !(runtime.HasJwtCredential(req)) {
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusUnauthorized)
			_ = json.NewEncoder(w).Encode(map[string]any{
				"error": map[string]string{
					"code":    "AUTH_REQUIRED",
					"message": "Authorization required",
				},
			})
			return
		}
		var reqScope struct {
			Query struct {
				Format string
			}
			Headers struct {
				Authorization *string
			}
		}
		{
			x1 := req.URL.Query()
			var x2 string = x1.Get("format")
			if !x1.Has("format") {
				w.Header().Set("Content-Type", "application/json")
				w.WriteHeader(http.StatusBadRequest)
				_ = json.NewEncoder(w).Encode(map[string]any{
					"error": map[string]any{
						"code":    "VALIDATION_FAILED",
						"message": "Query parameter 'format' is required",
					},
				})
				return
			}
			reqScope.Query.Format = x2
		}
		{
			x1 := req.Header.Values("Authorization")
			if len(x1) > 0 {
				x2 := x1[0]
				reqScope.Headers.Authorization = &x2
			}
		}
		handlerInput := struct {
			UserId string `json:"userId" firestore:"userId"`
			Items  []struct {
				Name   string  `json:"name" firestore:"name"`
				Price  float64 `json:"price" firestore:"price"`
				Active bool    `json:"active" firestore:"active"`
			} `json:"items" firestore:"items"`
			Payload   string `json:"payload" firestore:"payload"`
			Secret    string `json:"secret" firestore:"secret"`
			Threshold int64  `json:"threshold" firestore:"threshold"`
		}{
			UserId: "",
			Items: []struct {
				Name   string  `json:"name" firestore:"name"`
				Price  float64 `json:"price" firestore:"price"`
				Active bool    `json:"active" firestore:"active"`
			}{},
			Payload:   reqScope.Query.Format,
			Secret:    "",
			Threshold: 0,
		}
		var captured *capturedResponse
		capture := func(status int, body any, headers map[string]string) {
			if captured != nil {
				return
			}
			captured = &capturedResponse{status: status, body: body, headers: headers}
		}
		func() {
			defer func() {
				if rec := recover(); rec != nil {
					runtime.LogPanic(rec)
					if captured == nil {
						capture(500, errorResponse("INTERNAL_ERROR", "Internal server error"), nil)
					}
				}
			}()
			output, _err := DslSyntaxShowcase(req.Context(), handlerInput)
			if _err != nil {
				runtime.LogHandlerError(_err)
				if captured == nil {
					_errStatus, _errBody := runtime.ErrorCapture(_err, 500)
					capture(_errStatus, _errBody, nil)
				}
				return
			}
			if captured == nil {
				capture(200, output, nil)
			}
		}()
		if captured == nil {
			capture(500, errorResponse("NO_RESPONSE", "Block did not produce a response"), nil)
		}
		writeJSON(w, captured.status, captured.body, captured.headers)
	})
```
Imports: import "encoding/json"; import "net/http"; import runtime "github.com/primegraph/dsltransporthttpbackend/runtime"
Runtime helpers: ErrorCapture, HasJwtCredential, LogHandlerError, LogPanic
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
Go / chi:
```
--- backend/DslTransportHttpBackend/apigateway.go
	// Deprecated: endpoint has been deprecated
	r.Get(joinPath(config.basePath, "/search"), func(w http.ResponseWriter, req *http.Request) {
		var reqScope struct {
			Query struct {
				Q string
			}
		}
		{
			x1 := req.URL.Query()
			var x2 string = x1.Get("q")
			if !x1.Has("q") {
				w.Header().Set("Content-Type", "application/json")
				w.WriteHeader(http.StatusBadRequest)
				_ = json.NewEncoder(w).Encode(map[string]any{
					"error": map[string]any{
						"code":    "VALIDATION_FAILED",
						"message": "Query parameter 'q' is required",
					},
				})
				return
			}
			reqScope.Query.Q = x2
		}
		handlerInput := struct {
			UserId string `json:"userId" firestore:"userId"`
			Items  []struct {
				Name   string  `json:"name" firestore:"name"`
				Price  float64 `json:"price" firestore:"price"`
				Active bool    `json:"active" firestore:"active"`
			} `json:"items" firestore:"items"`
			Payload   string `json:"payload" firestore:"payload"`
			Secret    string `json:"secret" firestore:"secret"`
			Threshold int64  `json:"threshold" firestore:"threshold"`
		}{
			UserId: "",
			Items: []struct {
				Name   string  `json:"name" firestore:"name"`
				Price  float64 `json:"price" firestore:"price"`
				Active bool    `json:"active" firestore:"active"`
			}{},
			Payload:   reqScope.Query.Q,
			Secret:    "",
			Threshold: 0,
		}
		var captured *capturedResponse
		capture := func(status int, body any, headers map[string]string) {
			if captured != nil {
				return
			}
			captured = &capturedResponse{status: status, body: body, headers: headers}
		}
		func() {
			defer func() {
				if rec := recover(); rec != nil {
					runtime.LogPanic(rec)
					if captured == nil {
						capture(500, errorResponse("INTERNAL_ERROR", "Internal server error"), nil)
					}
				}
			}()
			output, _err := DslSyntaxShowcase(req.Context(), handlerInput)
			if _err != nil {
				runtime.LogHandlerError(_err)
				if captured == nil {
					_errStatus, _errBody := runtime.ErrorCapture(_err, 500)
					capture(_errStatus, _errBody, nil)
				}
				return
			}
			if captured == nil {
				capture(200, output, nil)
			}
		}()
		if captured == nil {
			capture(500, errorResponse("NO_RESPONSE", "Block did not produce a response"), nil)
		}
		writeJSON(w, captured.status, captured.body, captured.headers)
	})
```
Imports: import "encoding/json"; import "net/http"; import runtime "github.com/primegraph/dsltransporthttpbackend/runtime"
Runtime helpers: ErrorCapture, LogHandlerError, LogPanic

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
Go / chi:
```
--- backend/DslTransportHttpBackend/apigateway.go
	r.Post(joinPath(config.basePath, "/users"), func(w http.ResponseWriter, req *http.Request) {
		if !(runtime.HasJwtCredential(req)) {
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusUnauthorized)
			_ = json.NewEncoder(w).Encode(map[string]any{
				"error": map[string]string{
					"code":    "AUTH_REQUIRED",
					"message": "Authorization required",
				},
			})
			return
		}
		var reqScope struct {
			Headers struct {
				Authorization *string
			}
			Body map[string]any
		}
		{
			x1 := req.Header.Values("Authorization")
			if len(x1) > 0 {
				x2 := x1[0]
				reqScope.Headers.Authorization = &x2
			}
		}
		{
			_ct, _, _ := strings.Cut(req.Header.Get("Content-Type"), ";")
			_ct = strings.TrimSpace(_ct)
			if !strings.EqualFold(_ct, "application/json") {
				w.Header().Set("Content-Type", "application/json")
				w.WriteHeader(http.StatusUnsupportedMediaType)
				_ = json.NewEncoder(w).Encode(map[string]any{
					"error": map[string]any{
						"code":    "UNSUPPORTED_MEDIA_TYPE",
						"message": "Content-Type must be application/json",
					},
				})
				return
			}
			req.Body = http.MaxBytesReader(w, req.Body, runtime.MaxBodyBytes)
			_raw, _rErr := io.ReadAll(req.Body)
			if _rErr != nil {
				w.Header().Set("Content-Type", "application/json")
				w.WriteHeader(http.StatusBadRequest)
				_ = json.NewEncoder(w).Encode(map[string]any{
					"error": map[string]any{
						"code":    "VALIDATION_FAILED",
						"message": _rErr.Error(),
					},
				})
				return
			}
			_trim := bytes.TrimSpace(_raw)
			if len(_trim) == 0 || bytes.Equal(_trim, []byte("null")) {
				w.Header().Set("Content-Type", "application/json")
				w.WriteHeader(http.StatusBadRequest)
				_ = json.NewEncoder(w).Encode(map[string]any{
					"error": map[string]any{
						"code":    "VALIDATION_FAILED",
						"message": "Request body must be a non-null JSON object",
					},
				})
				return
			}
			if _vErr := runtime.ValidateJSON(_raw, &runtime.SchemaSet{
				Root: &runtime.Schema{Type: "object"},
			}); _vErr != nil {
				w.Header().Set("Content-Type", "application/json")
				w.WriteHeader(http.StatusBadRequest)
				_ = json.NewEncoder(w).Encode(map[string]any{
					"error": map[string]any{
						"code":    "VALIDATION_FAILED",
						"message": primegraphcore.ValidationMessage(_vErr),
					},
				})
				return
			}
			dec := json.NewDecoder(bytes.NewReader(runtime.IntegralJSON(_raw)))
			if err := dec.Decode(&reqScope.Body); err != nil {
				w.Header().Set("Content-Type", "application/json")
				w.WriteHeader(http.StatusBadRequest)
				_ = json.NewEncoder(w).Encode(map[string]any{
					"error": map[string]any{
						"code":    "VALIDATION_FAILED",
						"message": err.Error(),
					},
				})
				return
			}
		}
		handlerInput := struct {
			UserId string `json:"userId" firestore:"userId"`
			Items  []struct {
				Name   string  `json:"name" firestore:"name"`
				Price  float64 `json:"price" firestore:"price"`
				Active bool    `json:"active" firestore:"active"`
			} `json:"items" firestore:"items"`
			Payload   string `json:"payload" firestore:"payload"`
			Secret    string `json:"secret" firestore:"secret"`
			Threshold int64  `json:"threshold" firestore:"threshold"`
		}{
			UserId: runtime.TextUuid(),
			Items: []struct {
				Name   string  `json:"name" firestore:"name"`
				Price  float64 `json:"price" firestore:"price"`
				Active bool    `json:"active" firestore:"active"`
			}{},
			Payload:   runtime.JsonMarshal(reqScope.Body),
			Secret:    "",
			Threshold: 0,
		}
		var captured *capturedResponse
		capture := func(status int, body any, headers map[string]string) {
			if captured != nil {
				return
			}
			captured = &capturedResponse{status: status, body: body, headers: headers}
		}
		func() {
			defer func() {
				if rec := recover(); rec != nil {
					runtime.LogPanic(rec)
					if captured == nil {
						capture(500, errorResponse("INTERNAL_ERROR", "Internal server error"), nil)
					}
				}
			}()
			output, _err := DslSyntaxShowcase(req.Context(), handlerInput)
			if _err != nil {
				runtime.LogHandlerError(_err)
				if captured == nil {
					_errStatus, _errBody := runtime.ErrorCapture(_err, 500)
					capture(_errStatus, _errBody, nil)
				}
				return
			}
			if captured == nil {
				capture(201, output, nil)
			}
		}()
		if captured == nil {
			capture(500, errorResponse("NO_RESPONSE", "Block did not produce a response"), nil)
		}
		writeJSON(w, captured.status, captured.body, captured.headers)
	})
```
Imports: import "bytes"; import "encoding/json"; import "io"; import "net/http"; import "strings"; import runtime "github.com/primegraph/dsltransporthttpbackend/runtime"; import primegraphcore "github.com/primegraph/primegraph-core-go"
Runtime helpers: ErrorCapture, HasJwtCredential, IntegralJSON, JsonMarshal, LogHandlerError, LogPanic, MaxBodyBytes, Schema, SchemaSet, TextUuid, ValidateJSON, primegraphcore.ValidationMessage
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
Go / chi:
```
--- backend/DslTransportHttpBackend/apigateway.go
	r.Post(joinPath(config.basePath, "/users/{id}/avatar"), func(w http.ResponseWriter, req *http.Request) {
		if !(runtime.HasJwtCredential(req)) {
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusUnauthorized)
			_ = json.NewEncoder(w).Encode(map[string]any{
				"error": map[string]string{
					"code":    "AUTH_REQUIRED",
					"message": "Authorization required",
				},
			})
			return
		}
		var reqScope struct {
			Params struct {
				Id string
			}
			Headers struct {
				Authorization *string
			}
			Body []byte
		}
		{
			var x1 string = chi.URLParam(req, "id")
			if x1 == "" {
				w.Header().Set("Content-Type", "application/json")
				w.WriteHeader(http.StatusBadRequest)
				_ = json.NewEncoder(w).Encode(map[string]any{
					"error": map[string]any{
						"code":    "VALIDATION_FAILED",
						"message": "Path parameter 'id' is required",
					},
				})
				return
			}
			reqScope.Params.Id = x1
		}
		{
			x1 := req.Header.Values("Authorization")
			if len(x1) > 0 {
				x2 := x1[0]
				reqScope.Headers.Authorization = &x2
			}
		}
		_ct, _, _ := strings.Cut(req.Header.Get("Content-Type"), ";")
		_ct = strings.TrimSpace(_ct)
		if !strings.EqualFold(_ct, "application/octet-stream") {
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusUnsupportedMediaType)
			_ = json.NewEncoder(w).Encode(map[string]any{
				"error": map[string]any{
					"code":    "UNSUPPORTED_MEDIA_TYPE",
					"message": "Content-Type must be application/octet-stream",
				},
			})
			return
		}
		req.Body = http.MaxBytesReader(w, req.Body, runtime.MaxBodyBytes)
		_raw, _rErr := io.ReadAll(req.Body)
		if _rErr != nil {
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusBadRequest)
			_ = json.NewEncoder(w).Encode(map[string]any{
				"error": map[string]any{
					"code":    "VALIDATION_FAILED",
					"message": "Failed to read request body",
				},
			})
			return
		}
		if len(_raw) == 0 {
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusBadRequest)
			_ = json.NewEncoder(w).Encode(map[string]any{
				"error": map[string]any{
					"code":    "VALIDATION_FAILED",
					"message": "Request body is required",
				},
			})
			return
		}
		reqScope.Body = _raw
		handlerInput := struct {
			UserId string `json:"userId" firestore:"userId"`
			Items  []struct {
				Name   string  `json:"name" firestore:"name"`
				Price  float64 `json:"price" firestore:"price"`
				Active bool    `json:"active" firestore:"active"`
			} `json:"items" firestore:"items"`
			Payload   string `json:"payload" firestore:"payload"`
			Secret    string `json:"secret" firestore:"secret"`
			Threshold int64  `json:"threshold" firestore:"threshold"`
		}{
			UserId: reqScope.Params.Id,
			Items: []struct {
				Name   string  `json:"name" firestore:"name"`
				Price  float64 `json:"price" firestore:"price"`
				Active bool    `json:"active" firestore:"active"`
			}{},
			Payload:   "",
			Secret:    "",
			Threshold: 0,
		}
		var captured *capturedResponse
		capture := func(status int, body any, headers map[string]string) {
			if captured != nil {
				return
			}
			captured = &capturedResponse{status: status, body: body, headers: headers}
		}
		func() {
			defer func() {
				if rec := recover(); rec != nil {
					runtime.LogPanic(rec)
					if captured == nil {
						capture(500, errorResponse("INTERNAL_ERROR", "Internal server error"), nil)
					}
				}
			}()
			output, _err := DslSyntaxShowcase(req.Context(), handlerInput)
			if _err != nil {
				runtime.LogHandlerError(_err)
				if captured == nil {
					_errStatus, _errBody := runtime.ErrorCapture(_err, 500)
					capture(_errStatus, _errBody, nil)
				}
				return
			}
			if captured == nil {
				capture(200, output, nil)
			}
		}()
		if captured == nil {
			capture(500, errorResponse("NO_RESPONSE", "Block did not produce a response"), nil)
		}
		writeJSON(w, captured.status, captured.body, captured.headers)
	})
```
Imports: import "encoding/json"; import "io"; import "net/http"; import "strings"; import chi "github.com/go-chi/chi/v5"; import runtime "github.com/primegraph/dsltransporthttpbackend/runtime"
Runtime helpers: ErrorCapture, HasJwtCredential, LogHandlerError, LogPanic, MaxBodyBytes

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
Go / chi:
```
--- backend/DslTransportHttpBackend/apigateway.go
	r.Put(joinPath(config.basePath, "/users/{id}"), func(w http.ResponseWriter, req *http.Request) {
		if !(runtime.HasJwtCredential(req)) {
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusUnauthorized)
			_ = json.NewEncoder(w).Encode(map[string]any{
				"error": map[string]string{
					"code":    "AUTH_REQUIRED",
					"message": "Authorization required",
				},
			})
			return
		}
		var reqScope struct {
			Params struct {
				Id string
			}
			Headers struct {
				Authorization *string
			}
			Body map[string]any
		}
		{
			var x1 string = chi.URLParam(req, "id")
			if x1 == "" {
				w.Header().Set("Content-Type", "application/json")
				w.WriteHeader(http.StatusBadRequest)
				_ = json.NewEncoder(w).Encode(map[string]any{
					"error": map[string]any{
						"code":    "VALIDATION_FAILED",
						"message": "Path parameter 'id' is required",
					},
				})
				return
			}
			reqScope.Params.Id = x1
		}
		{
			x1 := req.Header.Values("Authorization")
			if len(x1) > 0 {
				x2 := x1[0]
				reqScope.Headers.Authorization = &x2
			}
		}
		{
			_ct, _, _ := strings.Cut(req.Header.Get("Content-Type"), ";")
			_ct = strings.TrimSpace(_ct)
			if !strings.EqualFold(_ct, "application/json") {
				w.Header().Set("Content-Type", "application/json")
				w.WriteHeader(http.StatusUnsupportedMediaType)
				_ = json.NewEncoder(w).Encode(map[string]any{
					"error": map[string]any{
						"code":    "UNSUPPORTED_MEDIA_TYPE",
						"message": "Content-Type must be application/json",
					},
				})
				return
			}
			req.Body = http.MaxBytesReader(w, req.Body, runtime.MaxBodyBytes)
			_raw, _rErr := io.ReadAll(req.Body)
			if _rErr != nil {
				w.Header().Set("Content-Type", "application/json")
				w.WriteHeader(http.StatusBadRequest)
				_ = json.NewEncoder(w).Encode(map[string]any{
					"error": map[string]any{
						"code":    "VALIDATION_FAILED",
						"message": _rErr.Error(),
					},
				})
				return
			}
			_trim := bytes.TrimSpace(_raw)
			if len(_trim) == 0 || bytes.Equal(_trim, []byte("null")) {
				w.Header().Set("Content-Type", "application/json")
				w.WriteHeader(http.StatusBadRequest)
				_ = json.NewEncoder(w).Encode(map[string]any{
					"error": map[string]any{
						"code":    "VALIDATION_FAILED",
						"message": "Request body must be a non-null JSON object",
					},
				})
				return
			}
			if _vErr := runtime.ValidateJSON(_raw, &runtime.SchemaSet{
				Root: &runtime.Schema{Type: "object"},
			}); _vErr != nil {
				w.Header().Set("Content-Type", "application/json")
				w.WriteHeader(http.StatusBadRequest)
				_ = json.NewEncoder(w).Encode(map[string]any{
					"error": map[string]any{
						"code":    "VALIDATION_FAILED",
						"message": primegraphcore.ValidationMessage(_vErr),
					},
				})
				return
			}
			dec := json.NewDecoder(bytes.NewReader(runtime.IntegralJSON(_raw)))
			if err := dec.Decode(&reqScope.Body); err != nil {
				w.Header().Set("Content-Type", "application/json")
				w.WriteHeader(http.StatusBadRequest)
				_ = json.NewEncoder(w).Encode(map[string]any{
					"error": map[string]any{
						"code":    "VALIDATION_FAILED",
						"message": err.Error(),
					},
				})
				return
			}
		}
		handlerInput := struct {
			UserId string `json:"userId" firestore:"userId"`
			Items  []struct {
				Name   string  `json:"name" firestore:"name"`
				Price  float64 `json:"price" firestore:"price"`
				Active bool    `json:"active" firestore:"active"`
			} `json:"items" firestore:"items"`
			Payload   string `json:"payload" firestore:"payload"`
			Secret    string `json:"secret" firestore:"secret"`
			Threshold int64  `json:"threshold" firestore:"threshold"`
		}{
			UserId: reqScope.Params.Id,
			Items: []struct {
				Name   string  `json:"name" firestore:"name"`
				Price  float64 `json:"price" firestore:"price"`
				Active bool    `json:"active" firestore:"active"`
			}{},
			Payload:   runtime.JsonMarshal(reqScope.Body),
			Secret:    "",
			Threshold: 0,
		}
		var captured *capturedResponse
		capture := func(status int, body any, headers map[string]string) {
			if captured != nil {
				return
			}
			captured = &capturedResponse{status: status, body: body, headers: headers}
		}
		func() {
			defer func() {
				if rec := recover(); rec != nil {
					runtime.LogPanic(rec)
					if captured == nil {
						capture(500, errorResponse("INTERNAL_ERROR", "Internal server error"), nil)
					}
				}
			}()
			output, _err := DslSyntaxShowcase(req.Context(), handlerInput)
			if _err != nil {
				runtime.LogHandlerError(_err)
				if captured == nil {
					_errStatus, _errBody := runtime.ErrorCapture(_err, 500)
					capture(_errStatus, _errBody, nil)
				}
				return
			}
			if captured == nil {
				capture(200, output, nil)
			}
		}()
		if captured == nil {
			capture(500, errorResponse("NO_RESPONSE", "Block did not produce a response"), nil)
		}
		writeJSON(w, captured.status, captured.body, captured.headers)
	})
```
Imports: import "bytes"; import "encoding/json"; import "io"; import "net/http"; import "strings"; import chi "github.com/go-chi/chi/v5"; import runtime "github.com/primegraph/dsltransporthttpbackend/runtime"; import primegraphcore "github.com/primegraph/primegraph-core-go"
Runtime helpers: ErrorCapture, HasJwtCredential, IntegralJSON, JsonMarshal, LogHandlerError, LogPanic, MaxBodyBytes, Schema, SchemaSet, ValidateJSON, primegraphcore.ValidationMessage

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
Go / chi:
```
--- backend/DslTransportHttpBackend/apigateway.go
	r.Patch(joinPath(config.basePath, "/users/{id}"), func(w http.ResponseWriter, req *http.Request) {
		if !(runtime.HasJwtCredential(req)) {
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusUnauthorized)
			_ = json.NewEncoder(w).Encode(map[string]any{
				"error": map[string]string{
					"code":    "AUTH_REQUIRED",
					"message": "Authorization required",
				},
			})
			return
		}
		var reqScope struct {
			Params struct {
				Id string
			}
			Headers struct {
				Authorization *string
			}
			Body map[string]any
		}
		{
			var x1 string = chi.URLParam(req, "id")
			if x1 == "" {
				w.Header().Set("Content-Type", "application/json")
				w.WriteHeader(http.StatusBadRequest)
				_ = json.NewEncoder(w).Encode(map[string]any{
					"error": map[string]any{
						"code":    "VALIDATION_FAILED",
						"message": "Path parameter 'id' is required",
					},
				})
				return
			}
			reqScope.Params.Id = x1
		}
		{
			x1 := req.Header.Values("Authorization")
			if len(x1) > 0 {
				x2 := x1[0]
				reqScope.Headers.Authorization = &x2
			}
		}
		{
			_ct, _, _ := strings.Cut(req.Header.Get("Content-Type"), ";")
			_ct = strings.TrimSpace(_ct)
			if !strings.EqualFold(_ct, "application/json") {
				w.Header().Set("Content-Type", "application/json")
				w.WriteHeader(http.StatusUnsupportedMediaType)
				_ = json.NewEncoder(w).Encode(map[string]any{
					"error": map[string]any{
						"code":    "UNSUPPORTED_MEDIA_TYPE",
						"message": "Content-Type must be application/json",
					},
				})
				return
			}
			req.Body = http.MaxBytesReader(w, req.Body, runtime.MaxBodyBytes)
			_raw, _rErr := io.ReadAll(req.Body)
			if _rErr != nil {
				w.Header().Set("Content-Type", "application/json")
				w.WriteHeader(http.StatusBadRequest)
				_ = json.NewEncoder(w).Encode(map[string]any{
					"error": map[string]any{
						"code":    "VALIDATION_FAILED",
						"message": _rErr.Error(),
					},
				})
				return
			}
			_trim := bytes.TrimSpace(_raw)
			if len(_trim) == 0 || bytes.Equal(_trim, []byte("null")) {
				w.Header().Set("Content-Type", "application/json")
				w.WriteHeader(http.StatusBadRequest)
				_ = json.NewEncoder(w).Encode(map[string]any{
					"error": map[string]any{
						"code":    "VALIDATION_FAILED",
						"message": "Request body must be a non-null JSON object",
					},
				})
				return
			}
			if _vErr := runtime.ValidateJSON(_raw, &runtime.SchemaSet{
				Root: &runtime.Schema{Type: "object"},
			}); _vErr != nil {
				w.Header().Set("Content-Type", "application/json")
				w.WriteHeader(http.StatusBadRequest)
				_ = json.NewEncoder(w).Encode(map[string]any{
					"error": map[string]any{
						"code":    "VALIDATION_FAILED",
						"message": primegraphcore.ValidationMessage(_vErr),
					},
				})
				return
			}
			dec := json.NewDecoder(bytes.NewReader(runtime.IntegralJSON(_raw)))
			if err := dec.Decode(&reqScope.Body); err != nil {
				w.Header().Set("Content-Type", "application/json")
				w.WriteHeader(http.StatusBadRequest)
				_ = json.NewEncoder(w).Encode(map[string]any{
					"error": map[string]any{
						"code":    "VALIDATION_FAILED",
						"message": err.Error(),
					},
				})
				return
			}
		}
		handlerInput := struct {
			UserId string `json:"userId" firestore:"userId"`
			Items  []struct {
				Name   string  `json:"name" firestore:"name"`
				Price  float64 `json:"price" firestore:"price"`
				Active bool    `json:"active" firestore:"active"`
			} `json:"items" firestore:"items"`
			Payload   string `json:"payload" firestore:"payload"`
			Secret    string `json:"secret" firestore:"secret"`
			Threshold int64  `json:"threshold" firestore:"threshold"`
		}{
			UserId: reqScope.Params.Id,
			Items: []struct {
				Name   string  `json:"name" firestore:"name"`
				Price  float64 `json:"price" firestore:"price"`
				Active bool    `json:"active" firestore:"active"`
			}{},
			Payload:   runtime.JsonMarshal(reqScope.Body),
			Secret:    "",
			Threshold: 0,
		}
		var captured *capturedResponse
		capture := func(status int, body any, headers map[string]string) {
			if captured != nil {
				return
			}
			captured = &capturedResponse{status: status, body: body, headers: headers}
		}
		func() {
			defer func() {
				if rec := recover(); rec != nil {
					runtime.LogPanic(rec)
					if captured == nil {
						capture(500, errorResponse("INTERNAL_ERROR", "Internal server error"), nil)
					}
				}
			}()
			output, _err := DslSyntaxShowcase(req.Context(), handlerInput)
			if _err != nil {
				runtime.LogHandlerError(_err)
				if captured == nil {
					_errStatus, _errBody := runtime.ErrorCapture(_err, 500)
					capture(_errStatus, _errBody, nil)
				}
				return
			}
			if captured == nil {
				capture(200, output, nil)
			}
		}()
		if captured == nil {
			capture(500, errorResponse("NO_RESPONSE", "Block did not produce a response"), nil)
		}
		writeJSON(w, captured.status, captured.body, captured.headers)
	})
```
Imports: import "bytes"; import "encoding/json"; import "io"; import "net/http"; import "strings"; import chi "github.com/go-chi/chi/v5"; import runtime "github.com/primegraph/dsltransporthttpbackend/runtime"; import primegraphcore "github.com/primegraph/primegraph-core-go"
Runtime helpers: ErrorCapture, HasJwtCredential, IntegralJSON, JsonMarshal, LogHandlerError, LogPanic, MaxBodyBytes, Schema, SchemaSet, ValidateJSON, primegraphcore.ValidationMessage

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
Go / chi:
```
--- backend/DslTransportHttpBackend/apigateway.go
	r.Delete(joinPath(config.basePath, "/users/{id}"), func(w http.ResponseWriter, req *http.Request) {
		if !(runtime.HasJwtCredential(req)) {
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusUnauthorized)
			_ = json.NewEncoder(w).Encode(map[string]any{
				"error": map[string]string{
					"code":    "AUTH_REQUIRED",
					"message": "Authorization required",
				},
			})
			return
		}
		var reqScope struct {
			Params struct {
				Id string
			}
			Headers struct {
				Authorization *string
			}
		}
		{
			var x1 string = chi.URLParam(req, "id")
			if x1 == "" {
				w.Header().Set("Content-Type", "application/json")
				w.WriteHeader(http.StatusBadRequest)
				_ = json.NewEncoder(w).Encode(map[string]any{
					"error": map[string]any{
						"code":    "VALIDATION_FAILED",
						"message": "Path parameter 'id' is required",
					},
				})
				return
			}
			reqScope.Params.Id = x1
		}
		{
			x1 := req.Header.Values("Authorization")
			if len(x1) > 0 {
				x2 := x1[0]
				reqScope.Headers.Authorization = &x2
			}
		}
		handlerInput := struct {
			UserId string `json:"userId" firestore:"userId"`
			Items  []struct {
				Name   string  `json:"name" firestore:"name"`
				Price  float64 `json:"price" firestore:"price"`
				Active bool    `json:"active" firestore:"active"`
			} `json:"items" firestore:"items"`
			Payload   string `json:"payload" firestore:"payload"`
			Secret    string `json:"secret" firestore:"secret"`
			Threshold int64  `json:"threshold" firestore:"threshold"`
		}{
			UserId: reqScope.Params.Id,
			Items: []struct {
				Name   string  `json:"name" firestore:"name"`
				Price  float64 `json:"price" firestore:"price"`
				Active bool    `json:"active" firestore:"active"`
			}{},
			Payload:   "",
			Secret:    "",
			Threshold: 0,
		}
		var captured *capturedResponse
		capture := func(status int, body any, headers map[string]string) {
			if captured != nil {
				return
			}
			captured = &capturedResponse{status: status, body: body, headers: headers}
		}
		func() {
			defer func() {
				if rec := recover(); rec != nil {
					runtime.LogPanic(rec)
					if captured == nil {
						capture(500, errorResponse("INTERNAL_ERROR", "Internal server error"), nil)
					}
				}
			}()
			output, _err := DslSyntaxShowcase(req.Context(), handlerInput)
			if _err != nil {
				runtime.LogHandlerError(_err)
				if captured == nil {
					_errStatus, _errBody := runtime.ErrorCapture(_err, 500)
					capture(_errStatus, _errBody, nil)
				}
				return
			}
			if captured == nil {
				capture(204, output, nil)
			}
		}()
		if captured == nil {
			capture(500, errorResponse("NO_RESPONSE", "Block did not produce a response"), nil)
		}
		writeJSON(w, captured.status, captured.body, captured.headers)
	})
```
Imports: import "encoding/json"; import "net/http"; import chi "github.com/go-chi/chi/v5"; import runtime "github.com/primegraph/dsltransporthttpbackend/runtime"
Runtime helpers: ErrorCapture, HasJwtCredential, LogHandlerError, LogPanic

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
Go / chi:
```
--- backend/DslTransportHttpBackend/apigateway.go
	r.Options(joinPath(config.basePath, "/users"), func(w http.ResponseWriter, req *http.Request) {
		handlerInput := struct {
			UserId string `json:"userId" firestore:"userId"`
			Items  []struct {
				Name   string  `json:"name" firestore:"name"`
				Price  float64 `json:"price" firestore:"price"`
				Active bool    `json:"active" firestore:"active"`
			} `json:"items" firestore:"items"`
			Payload   string `json:"payload" firestore:"payload"`
			Secret    string `json:"secret" firestore:"secret"`
			Threshold int64  `json:"threshold" firestore:"threshold"`
		}{
			UserId: "",
			Items: []struct {
				Name   string  `json:"name" firestore:"name"`
				Price  float64 `json:"price" firestore:"price"`
				Active bool    `json:"active" firestore:"active"`
			}{},
			Payload:   "",
			Secret:    "",
			Threshold: 0,
		}
		var captured *capturedResponse
		capture := func(status int, body any, headers map[string]string) {
			if captured != nil {
				return
			}
			captured = &capturedResponse{status: status, body: body, headers: headers}
		}
		func() {
			defer func() {
				if rec := recover(); rec != nil {
					runtime.LogPanic(rec)
					if captured == nil {
						capture(500, errorResponse("INTERNAL_ERROR", "Internal server error"), nil)
					}
				}
			}()
			output, _err := DslSyntaxShowcase(req.Context(), handlerInput)
			if _err != nil {
				runtime.LogHandlerError(_err)
				if captured == nil {
					_errStatus, _errBody := runtime.ErrorCapture(_err, 500)
					capture(_errStatus, _errBody, nil)
				}
				return
			}
			if captured == nil {
				capture(200, output, nil)
			}
		}()
		if captured == nil {
			capture(500, errorResponse("NO_RESPONSE", "Block did not produce a response"), nil)
		}
		writeJSON(w, captured.status, captured.body, captured.headers)
	})
```
Imports: import "encoding/json"; import "net/http"; import runtime "github.com/primegraph/dsltransporthttpbackend/runtime"
Runtime helpers: ErrorCapture, LogHandlerError, LogPanic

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
Go / chi:
```
--- backend/DslTransportHttpBackend/apigateway.go
	r.Head(joinPath(config.basePath, "/users/{id}"), func(w http.ResponseWriter, req *http.Request) {
		var reqScope struct {
			Params struct {
				Id string
			}
		}
		{
			var x1 string = chi.URLParam(req, "id")
			if x1 == "" {
				w.Header().Set("Content-Type", "application/json")
				w.WriteHeader(http.StatusBadRequest)
				_ = json.NewEncoder(w).Encode(map[string]any{
					"error": map[string]any{
						"code":    "VALIDATION_FAILED",
						"message": "Path parameter 'id' is required",
					},
				})
				return
			}
			reqScope.Params.Id = x1
		}
		handlerInput := struct {
			UserId string `json:"userId" firestore:"userId"`
			Items  []struct {
				Name   string  `json:"name" firestore:"name"`
				Price  float64 `json:"price" firestore:"price"`
				Active bool    `json:"active" firestore:"active"`
			} `json:"items" firestore:"items"`
			Payload   string `json:"payload" firestore:"payload"`
			Secret    string `json:"secret" firestore:"secret"`
			Threshold int64  `json:"threshold" firestore:"threshold"`
		}{
			UserId: reqScope.Params.Id,
			Items: []struct {
				Name   string  `json:"name" firestore:"name"`
				Price  float64 `json:"price" firestore:"price"`
				Active bool    `json:"active" firestore:"active"`
			}{},
			Payload:   "",
			Secret:    "",
			Threshold: 0,
		}
		var captured *capturedResponse
		capture := func(status int, body any, headers map[string]string) {
			if captured != nil {
				return
			}
			captured = &capturedResponse{status: status, body: body, headers: headers}
		}
		func() {
			defer func() {
				if rec := recover(); rec != nil {
					runtime.LogPanic(rec)
					if captured == nil {
						capture(500, errorResponse("INTERNAL_ERROR", "Internal server error"), nil)
					}
				}
			}()
			output, _err := DslSyntaxShowcase(req.Context(), handlerInput)
			if _err != nil {
				runtime.LogHandlerError(_err)
				if captured == nil {
					_errStatus, _errBody := runtime.ErrorCapture(_err, 500)
					capture(_errStatus, _errBody, nil)
				}
				return
			}
			if captured == nil {
				capture(200, output, nil)
			}
		}()
		if captured == nil {
			capture(500, errorResponse("NO_RESPONSE", "Block did not produce a response"), nil)
		}
		writeJSON(w, captured.status, captured.body, captured.headers)
	})
```
Imports: import "encoding/json"; import "net/http"; import chi "github.com/go-chi/chi/v5"; import runtime "github.com/primegraph/dsltransporthttpbackend/runtime"
Runtime helpers: ErrorCapture, LogHandlerError, LogPanic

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
Go / chi:
```
--- backend/DslTransportHttpBackend/apigateway.go
	r.Trace(joinPath(config.basePath, "/debug/trace"), func(w http.ResponseWriter, req *http.Request) {
		handlerInput := struct {
			UserId string `json:"userId" firestore:"userId"`
			Items  []struct {
				Name   string  `json:"name" firestore:"name"`
				Price  float64 `json:"price" firestore:"price"`
				Active bool    `json:"active" firestore:"active"`
			} `json:"items" firestore:"items"`
			Payload   string `json:"payload" firestore:"payload"`
			Secret    string `json:"secret" firestore:"secret"`
			Threshold int64  `json:"threshold" firestore:"threshold"`
		}{
			UserId: "",
			Items: []struct {
				Name   string  `json:"name" firestore:"name"`
				Price  float64 `json:"price" firestore:"price"`
				Active bool    `json:"active" firestore:"active"`
			}{},
			Payload:   "",
			Secret:    "",
			Threshold: 0,
		}
		var captured *capturedResponse
		capture := func(status int, body any, headers map[string]string) {
			if captured != nil {
				return
			}
			captured = &capturedResponse{status: status, body: body, headers: headers}
		}
		func() {
			defer func() {
				if rec := recover(); rec != nil {
					runtime.LogPanic(rec)
					if captured == nil {
						capture(500, errorResponse("INTERNAL_ERROR", "Internal server error"), nil)
					}
				}
			}()
			output, _err := DslSyntaxShowcase(req.Context(), handlerInput)
			if _err != nil {
				runtime.LogHandlerError(_err)
				if captured == nil {
					_errStatus, _errBody := runtime.ErrorCapture(_err, 500)
					capture(_errStatus, _errBody, nil)
				}
				return
			}
			if captured == nil {
				capture(200, output, nil)
			}
		}()
		if captured == nil {
			capture(500, errorResponse("NO_RESPONSE", "Block did not produce a response"), nil)
		}
		writeJSON(w, captured.status, captured.body, captured.headers)
	})
```
Imports: import "encoding/json"; import "net/http"; import runtime "github.com/primegraph/dsltransporthttpbackend/runtime"
Runtime helpers: ErrorCapture, LogHandlerError, LogPanic

#### Example (technical capability)
The same, word for word, as under "transportEvent http/GET" above.
