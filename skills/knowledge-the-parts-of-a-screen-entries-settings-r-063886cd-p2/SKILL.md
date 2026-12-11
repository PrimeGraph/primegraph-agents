---
name: knowledge-the-parts-of-a-screen-entries-settings-r-063886cd-p2
description: "Reference text the PrimeGraph agents load at their start; it is never invoked by hand."
user-invocable: false
---

### screen state
Local state of the screen; null when the screen keeps no state

#### Fields
- state: ScreenKitState, optional, nullable: true - Local state of the screen; null when the screen keeps no state

##### ScreenKitState - Local state of a screen or component; mutated only through the state.set callback sentinel, through bind on form elements and through the assign of a handler
- schema: JsonSchema, required
- initial: ScreenKitJsonValue, required - Initial value of the state; a JSON literal or a `${...}` expression over the node input and the bound stores, typed against schema

##### JsonSchema - OpenAPI 3.0.4 Schema Object (extended subset of JSON Schema Draft Wright-00)
- $ref: string, optional - Reference to another schema or component
- title: string, optional - Human-readable title of the schema
- description: string, optional - Detailed description of the schema (supports CommonMark syntax)
- type: OpenapiDataType, optional
- format: string, optional - String format (date-time, email, uuid, uri, etc.)
- default: any, optional - Default value conforming to the defined type
- multipleOf: number, optional
- maximum: number, optional
- exclusiveMaximum: number, optional
- minimum: number, optional
- exclusiveMinimum: number, optional
- maxLength: integer, optional, minimum: 0
- minLength: integer, optional, minimum: 0
- pattern: string, optional - Regular expression pattern to match (ECMA-262 dialect)
- maxItems: integer, optional, minimum: 0
- minItems: integer, optional, minimum: 0
- uniqueItems: boolean, optional
- maxProperties: integer, optional, minimum: 0
- minProperties: integer, optional, minimum: 0
- required: string[], optional - List of required property names
- enum: string[], optional - List of allowed constant values
- allOf: JsonSchema[], optional
- oneOf: JsonSchema[], optional
- anyOf: JsonSchema[], optional
- not: JsonSchema, optional
- items: JsonSchema, optional - Schema for array items
- properties: map of JsonSchema, optional - Object property definitions
- additionalProperties: boolean | JsonSchema, optional - Whether additional properties are allowed or define their schema
- nullable: boolean, optional - Allows null values for this schema
- discriminator: object, optional - Used for polymorphism support
- readOnly: boolean, optional - Marks property as read-only (for responses only)
- writeOnly: boolean, optional - Marks property as write-only (for requests only)
- xml: object, optional - Additional XML metadata
- externalDocs: object, optional - Additional external documentation
- example: any, optional - Example instance of the schema
- deprecated: boolean, optional - Indicates that this schema or property is deprecated

##### ScreenKitJsonValue - A value of a declared type: a JSON literal of any kind (object, list, string, number, boolean or null) or a `${...}` DSL expression, both typed against the declared schema


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### screen.state (Home.state.userId2 (dsl-screen-kit-web))
DSL:
```
state:
  schema:
    properties:
      userId2:
        type: string
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/app/entries.tsx
    userId2?: string;
--- src/screen-kit/DslScreenKitWebScreenKit/app/transports.tsx
    userId2?: string;
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Home.tsx
  userId2?: string;
```
##### screen.state (Home.state.userId2 (dsl-screen-kit-ios))
DSL:
```
state:
  schema:
    properties:
      userId2:
        type: string
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
            draft: Screens.Home.StateDraft(total: 0, counts: [1, 2], rating: nil),
            userId2: nil
...
                draft: Screens.Home.StateDraft(total: 0, counts: [1, 2], rating: nil),
                userId2: nil
...
                draft: Screens.Home.StateDraft(total: 0, counts: [1, 2], rating: nil),
                userId2: nil
...
                draft: Screens.Home.StateDraft(total: 0, counts: [1, 2], rating: nil),
                userId2: nil
...
                draft: Screens.Home.StateDraft(total: 0, counts: [1, 2], rating: nil),
                userId2: nil
...
                draft: Screens.Home.StateDraft(total: 0, counts: [1, 2], rating: nil),
                userId2: nil
...
                draft: Screens.Home.StateDraft(total: 0, counts: [1, 2], rating: nil),
                userId2: nil
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Transports.swift
                                            ),
                                            userId2: nil
--- Sources/ScreenKit/DslScreenKitIosScreenKit/Screens/Screens.Home.swift
            public var userId2: String?
...
                draft: StateDraft,
                userId2: String? = nil
...
                self.userId2 = userId2
...
                case userId2
...
                try container.encodeIfPresent(userId2, forKey: .userId2)
...
                    draft: StateDraft(total: 0, counts: [1, 2], rating: nil),
                    userId2: nil
```
##### screen.state (Home.state.userId2 (dsl-screen-kit-android))
DSL:
```
state:
  schema:
    properties:
      userId2:
        type: string
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
     * @param userId2
...
        val draft: StateDraft,

        @SerialName(value = "userId2")
        val userId2: kotlin.String? = null
```
Imports: import kotlinx.serialization.SerialName

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-default-theme-android.yaml at theme.templates.MainGoal.value:
```yaml
kind: screen
state:
  schema:
    type: object
    required:
      - goal
    properties:
      goal:
        type: string
  initial: '{"goal":""}'
```

### screen entry
An entry subscription of a screen; on its source it optionally runs logic, writes the state, requests permissions, then evaluates the route table, in the order of a handler; a step that fails is skipped and the first failure is kept in `error`, as for a handler

#### Fields
##### ScreenKitEntry - An entry subscription of a screen; on its source it optionally runs logic, writes the state, requests permissions, then evaluates the route table, in the order of a handler; a step that fails is skipped and the first failure is kept in `error`, as for a handler
- name: string, required - Name of the subscription, unique within the screen
- source: ScreenKitEntrySource, required
- logic: ScreenKitLogicCall, optional, nullable: true - Block called when the source fires; null when no logic runs
- assign: ScreenKitStateAssignsList, optional - State writes applied after the logic and before the routes; empty for none
- routes: ScreenKitRoutesList, required
- requestPermissions: ScreenKitPermissionsList, optional

##### ScreenKitEntrySource - What an entry subscribes to, discriminated by kind; a platform event of the graph platform, the web route the screen opens at, a callback of a frontend transport, or the unhandled errors of the app
One of: ScreenKitWebEntrySource, ScreenKitWebRouteEntrySource, ScreenKitWebNotFoundEntrySource, ScreenKitIosEntrySource, ScreenKitAndroidEntrySource, ScreenKitTransportCallbackEntrySource, ScreenKitUnhandledErrorEntrySource

##### ScreenKitLogicCall - spelled out above, at its first use.

##### ScreenKitStateAssignsList - State writes of a handler, applied in order; each sees the writes before it

##### ScreenKitRoutesList - Ordered route table of a handler; the first matching route wins

##### ScreenKitPermissionsList - Permissions a handler requests on demand


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### screen.entry.webRoute (Home.OpenHome (dsl-screen-kit-web))
The same, word for word, as under "screen entry.webRoute" above.

##### screen.entry.web (Home.Appear (dsl-screen-kit-web))
The same, word for word, as under "screen entry.web" above.

##### screen.entry.transportCallback (Home.UserChanged (dsl-screen-kit-web))
The same, word for word, as under "screen entry.transportCallback" above.

##### screen.entry.web (Home.OnRouteClose (dsl-screen-kit-web))
The same, word for word, as under "screen entry.web" above.

##### screen.entry.web (Home.OnDisappear (dsl-screen-kit-web))
The same, word for word, as under "screen entry.web" above.

##### screen.entry.web (Home.OnResume (dsl-screen-kit-web))
The same, word for word, as under "screen entry.web" above.

##### screen.entry.web (Home.OnPause (dsl-screen-kit-web))
The same, word for word, as under "screen entry.web" above.

##### screen.entry.web (Home.OnResize (dsl-screen-kit-web))
The same, word for word, as under "screen entry.web" above.

##### screen.entry.web (Home.OnBreakpointChange (dsl-screen-kit-web))
The same, word for word, as under "screen entry.web" above.

##### screen.entry.web (Home.OnOrientationChange (dsl-screen-kit-web))
The same, word for word, as under "screen entry.web" above.

##### screen.entry.web (Home.OnThemeChange (dsl-screen-kit-web))
The same, word for word, as under "screen entry.web" above.

##### screen.entry.web (Home.OnLocaleChange (dsl-screen-kit-web))
The same, word for word, as under "screen entry.web" above.

##### screen.entry.web (Home.OnOnline (dsl-screen-kit-web))
The same, word for word, as under "screen entry.web" above.

##### screen.entry.web (Home.OnOffline (dsl-screen-kit-web))
The same, word for word, as under "screen entry.web" above.

##### screen.entry.webNotFound (Home.OnWebNotFound (dsl-screen-kit-web))
The same, word for word, as under "screen entry.webNotFound" above.

##### screen.entry.unhandledError (Oops.Failed (dsl-screen-kit-web-plain))
The same, word for word, as under "screen entry.unhandledError" above.

##### screen.entry.ios (Home.Started (dsl-screen-kit-ios))
The same, word for word, as under "screen entry.ios" above.

##### screen.entry.ios (Home.Appear (dsl-screen-kit-ios))
The same, word for word, as under "screen entry.ios" above.

##### screen.entry.ios (Home.Disappear (dsl-screen-kit-ios))
The same, word for word, as under "screen entry.ios" above.

##### screen.entry.ios (Home.Resumed (dsl-screen-kit-ios))
The same, word for word, as under "screen entry.ios" above.

##### screen.entry.ios (Home.Paused (dsl-screen-kit-ios))
The same, word for word, as under "screen entry.ios" above.

##### screen.entry.ios (Home.OrderLink (dsl-screen-kit-ios))
The same, word for word, as under "screen entry.ios" above.

##### screen.entry.ios (Home.Resized (dsl-screen-kit-ios))
The same, word for word, as under "screen entry.ios" above.

##### screen.entry.ios (Home.ThemeChanged (dsl-screen-kit-ios))
The same, word for word, as under "screen entry.ios" above.

##### screen.entry.ios (Home.Shaken (dsl-screen-kit-ios))
The same, word for word, as under "screen entry.ios" above.

##### screen.entry.ios (Home.PermissionAnswered (dsl-screen-kit-ios))
The same, word for word, as under "screen entry.ios" above.

##### screen.entry.transportCallback (Home.UserChanged (dsl-screen-kit-ios))
The same, word for word, as under "screen entry.transportCallback" above.

##### screen.entry.ios (Home.OnBreakpointChange (dsl-screen-kit-ios))
The same, word for word, as under "screen entry.ios" above.

##### screen.entry.ios (Home.OnOrientationChange (dsl-screen-kit-ios))
The same, word for word, as under "screen entry.ios" above.

##### screen.entry.ios (Home.OnLocaleChange (dsl-screen-kit-ios))
The same, word for word, as under "screen entry.ios" above.

##### screen.entry.ios (Home.OnFontScaleChange (dsl-screen-kit-ios))
The same, word for word, as under "screen entry.ios" above.

##### screen.entry.ios (Home.OnOnline (dsl-screen-kit-ios))
The same, word for word, as under "screen entry.ios" above.

##### screen.entry.ios (Home.OnOffline (dsl-screen-kit-ios))
The same, word for word, as under "screen entry.ios" above.

##### screen.entry.ios (Home.OnKeyboardShow (dsl-screen-kit-ios))
The same, word for word, as under "screen entry.ios" above.

##### screen.entry.ios (Home.OnKeyboardHide (dsl-screen-kit-ios))
The same, word for word, as under "screen entry.ios" above.

##### screen.entry.unhandledError (Oops.Failed (dsl-screen-kit-ios-plain))
The same, word for word, as under "screen entry.unhandledError" above.

##### screen.entry.android (Home.Started (dsl-screen-kit-android))
The same, word for word, as under "screen entry.android" above.

##### screen.entry.android (Home.Appear (dsl-screen-kit-android))
The same, word for word, as under "screen entry.android" above.

##### screen.entry.android (Home.Back (dsl-screen-kit-android))
The same, word for word, as under "screen entry.android" above.

##### screen.entry.android (Home.OrderLink (dsl-screen-kit-android))
The same, word for word, as under "screen entry.android" above.

##### screen.entry.android (Home.Resized (dsl-screen-kit-android))
The same, word for word, as under "screen entry.android" above.

##### screen.entry.android (Home.PermissionAnswered (dsl-screen-kit-android))
The same, word for word, as under "screen entry.android" above.

##### screen.entry.transportCallback (Home.UserChanged (dsl-screen-kit-android))
The same, word for word, as under "screen entry.transportCallback" above.

##### screen.entry.android (Home.OnDisappear (dsl-screen-kit-android))
The same, word for word, as under "screen entry.android" above.

##### screen.entry.android (Home.OnResume (dsl-screen-kit-android))
The same, word for word, as under "screen entry.android" above.

##### screen.entry.android (Home.OnPause (dsl-screen-kit-android))
The same, word for word, as under "screen entry.android" above.

##### screen.entry.android (Home.OnBreakpointChange (dsl-screen-kit-android))
The same, word for word, as under "screen entry.android" above.

##### screen.entry.android (Home.OnOrientationChange (dsl-screen-kit-android))
The same, word for word, as under "screen entry.android" above.

##### screen.entry.android (Home.OnThemeChange (dsl-screen-kit-android))
The same, word for word, as under "screen entry.android" above.

##### screen.entry.android (Home.OnLocaleChange (dsl-screen-kit-android))
The same, word for word, as under "screen entry.android" above.

##### screen.entry.android (Home.OnFontScaleChange (dsl-screen-kit-android))
The same, word for word, as under "screen entry.android" above.

##### screen.entry.android (Home.OnOnline (dsl-screen-kit-android))
The same, word for word, as under "screen entry.android" above.

##### screen.entry.android (Home.OnOffline (dsl-screen-kit-android))
The same, word for word, as under "screen entry.android" above.

##### screen.entry.android (Home.OnKeyboardShow (dsl-screen-kit-android))
The same, word for word, as under "screen entry.android" above.

##### screen.entry.android (Home.OnKeyboardHide (dsl-screen-kit-android))
The same, word for word, as under "screen entry.android" above.

##### screen.entry.unhandledError (Oops.Failed (dsl-screen-kit-android-plain))
The same, word for word, as under "screen entry.unhandledError" above.

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen handler
Reaction to an event, run in this order; optionally runs logic, writes the state, starts element animations, raises a component event, requests permissions, then evaluates the route table. The payload an element hands is checked against the payload the element declares and converted into its type first, `event` holding its zero when it does not fit. No step fails the handler - a step that fails is skipped and the rest of the chain runs - and `error` is null until one fails, then the `{ code, payload }` of the first failure (`VALIDATION_FAILED` with the `path`, `expected` and `actual` of the first mismatch for a payload that does not fit, else the code the logic or a failing expression raised). The logic is handed its input unchecked, as a server hands it to a block behind its transport; `result` is its output, the zero of the declared output when it failed; a route whose condition fails is not taken

#### Fields
##### ScreenKitHandler - Reaction to an event, run in this order; optionally runs logic, writes the state, starts element animations, raises a component event, requests permissions, then evaluates the route table. The payload an element hands is checked against the payload the element declares and converted into its type first, `event` holding its zero when it does not fit. No step fails the handler - a step that fails is skipped and the rest of the chain runs - and `error` is null until one fails, then the `{ code, payload }` of the first failure (`VALIDATION_FAILED` with the `path`, `expected` and `actual` of the first mismatch for a payload that does not fit, else the code the logic or a failing expression raised). The logic is handed its input unchecked, as a server hands it to a block behind its transport; `result` is its output, the zero of the declared output when it failed; a route whose condition fails is not taken
- logic: ScreenKitLogicCall, optional, nullable: true - Block called when the event fires; null when no logic runs
- assign: ScreenKitStateAssignsList, optional - State writes applied after the logic and before the routes; empty for none
- animate: ScreenKitAnimationStart[], optional - Element animations started after the state writes and before the routes, in order; empty for none
- routes: ScreenKitRoutesList, required
- emit: ScreenKitEmit, optional, nullable: true - Component event raised to the host; components only, null otherwise
- requestPermissions: ScreenKitPermissionsList, optional

##### ScreenKitLogicCall - spelled out above, at its first use.

##### ScreenKitStateAssignsList - State writes of a handler, applied in order; each sees the writes before it

##### ScreenKitAnimationStart - spelled out above, at its first use.

##### ScreenKitRoutesList - Ordered route table of a handler; the first matching route wins

##### ScreenKitEmit - spelled out above, at its first use.

##### ScreenKitPermissionsList - Permissions a handler requests on demand


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### screen.event (search.submit (dsl-screen-kit-web))
The same, word for word, as under "screen handler.logic" above.

##### screen.event (search.submit (dsl-screen-kit-ios))
The same, word for word, as under "screen handler.logic" above.

##### screen.event (search.submit (dsl-screen-kit-android))
The same, word for word, as under "screen handler.logic" above.

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen route
One row of a route table; the first route whose condition holds wins

#### Fields
##### ScreenKitRoute - One row of a route table; the first route whose condition holds wins
- when: string, optional, nullable: true - Boolean DSL expression over input, state, stores, event, result and error; null marks the default route, which must be last
- target: ScreenKitRouteTarget, required

##### ScreenKitRouteTarget - What a matching route does, discriminated by kind
One of: ScreenKitScreenTarget, ScreenKitBackTarget, ScreenKitUrlTarget, ScreenKitRouteNavigationTarget


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### screen.route.screen (productItem.opened route 0 (dsl-screen-kit-web))
The same, word for word, as under "screen route.screen" above.

##### screen.route.url (help.tap route 0 (dsl-screen-kit-web))
The same, word for word, as under "screen route.url" above.

##### screen.route.back (productBack.tap route 0 (dsl-screen-kit-web))
The same, word for word, as under "screen route.back" above.

##### screen.route.route (refresh.tap route 0 (dsl-screen-kit-web))
The same, word for word, as under "screen route.route" above.

##### screen.route.screen (productItem.opened route 0 (dsl-screen-kit-ios))
The same, word for word, as under "screen route.screen" above.

##### screen.route.url (help.tap route 0 (dsl-screen-kit-ios))
The same, word for word, as under "screen route.url" above.

##### screen.route.back (productBack.tap route 0 (dsl-screen-kit-ios))
The same, word for word, as under "screen route.back" above.

##### screen.route.screen (productItem.opened route 0 (dsl-screen-kit-android))
The same, word for word, as under "screen route.screen" above.

##### screen.route.url (help.tap route 0 (dsl-screen-kit-android))
The same, word for word, as under "screen route.url" above.

##### screen.route.back (productBack.tap route 0 (dsl-screen-kit-android))
The same, word for word, as under "screen route.back" above.

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.
