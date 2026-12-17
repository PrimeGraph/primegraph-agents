---
name: knowledge-the-parts-of-a-screen-entries-settings-r-3ee75679-p1
description: "Reference text the PrimeGraph agents load at their start; it is never invoked by hand."
user-invocable: false
---

### screen route.url
One row of a route table; the first route whose condition holds wins Opens a link outside the screen flow, like the "Open link" action of a prototype; the current screen stays where it is

#### Facts
Part of ScreenKitRoute.

#### Fields
##### ScreenKitUrlTarget - Opens a link outside the screen flow, like the "Open link" action of a prototype; the current screen stays where it is
- kind: one of "url", required
- url: ScreenKitText, required - The link to open; a JSON string literal holding an absolute URL (RFC 3986) of the http, https, mailto or tel scheme, on web also a relative URL such as `/product/5`, or a `${...}` DSL expression evaluating to a string; a url target never goes through the client router
- mode: ScreenKitLinkModeValue, required

##### ScreenKitText - Text the author sets: a JSON string literal such as `"Hello"` or a `${...}` DSL expression that evaluates to a string; bare unquoted text is not a value

##### ScreenKitLinkModeValue - A ScreenKitLinkMode member as a JSON string literal such as `"self"`, or a `${...}` DSL expression evaluating to one


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### screen.route.url (help.tap route 0 (dsl-screen-kit-web))
DSL:
```
routes:
  - target:
      kind: url
      url: '"https://primegraph.ai/help"'
      mode: '"external"'
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Home.tsx
                  events={
                    {
                      tap: latestHandler(
                        latestHandlers,
                        "Home: element help: events.tap",
                        async () => {
                          let error: DslErrorView<any> | null = null;
                          try {
                            nav.openUrl("https://primegraph.ai/help", "external");
                          } catch (x1) {
                            if (error === null) {
                              error = catchError(x1, "Home: element help: events.tap", "route 0");
                            }
                          }
                        },
                      ),
                    }
                  }
```
Imports: import { default as x1 } from '../../../assets/Logo-6856ef8d.png?url';; import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';
##### screen.route.url (help.tap route 0 (dsl-screen-kit-ios))
DSL:
```
routes:
  - target:
      kind: url
      url: '"https://primegraph.ai/help"'
      mode: '"external"'
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/Screens/Screens.Home.swift
                                Host(
                                    id: "help",
                                    events: HostEvents(
                                        onTap: latestHandlers.handler(
                                            "Home: element help: events.tap",
                                            "Home: element help: events.tap"
                                        ) {
                                            navigation.openUrl(
                                                "https://primegraph.ai/help",
                                                mode: "external"
                                            )
                                        }
                                    )
                                ) {
```
##### screen.route.url (help.tap route 0 (dsl-screen-kit-android))
DSL:
```
routes:
  - target:
      kind: url
      url: '"https://primegraph.ai/help"'
      mode: '"external"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
                                    events = HostEvents(
                                        onTap = latestEvent(scope) {
                                            var error: DslErrorView<Any?>? = null
                                            try {
                                                navigation.openUrl(
                                                    "https://primegraph.ai/help",
                                                    "external",
                                                )
                                            } catch (x29: Throwable) {
                                                if (
                                                    x29 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x29
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x29,
                                                        "Home: element help: events.tap",
                                                        "route 0",
                                                    )
                                                }
                                            }
                                        },
                                    ),
...
                                            } catch (x30: Throwable) {
...
                                                    x30 is kotlinx.coroutines.CancellationException
...
                                                    throw x30
...
                                                        x30,
...
                                    onDismiss = latestPayloadEvent(scope) { x32 ->
...
                                            Validators.check5(x32, "event")
                                        } catch (x33: Throwable) {
                                            if (x33 is kotlinx.coroutines.CancellationException) {
                                                throw x33
...
                                                    x33,
...
                                        } catch (x31: Throwable) {
                                            if (x31 is kotlinx.coroutines.CancellationException) {
                                                throw x31
...
                                                    x31,
...
                                    onDismiss = latestPayloadEvent(scope) { x35 ->
...
                                            Validators.check6(x35, "event")
                                        } catch (x36: Throwable) {
                                            if (x36 is kotlinx.coroutines.CancellationException) {
                                                throw x36
...
                                                    x36,
...
                                        } catch (x34: Throwable) {
                                            if (x34 is kotlinx.coroutines.CancellationException) {
                                                throw x34
...
                                                    x34,
...
                                    val x41: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x38 ->
...
                                                Validators.check2(x38, "event")
...
                                                        x38,
...
                                            } catch (x39: Throwable) {
...
                                                    x39 is kotlinx.coroutines.CancellationException
...
                                                    throw x39
...
                                                        x39,
...
                                            } catch (x37: Throwable) {
...
                                                    x37 is kotlinx.coroutines.CancellationException
...
                                                    throw x37
...
                                                        x37,
...
                                        onValueChange = { x40 ->
                                            x41(skPayload(M3TextFieldChangeEvent(`value` = x40)))
...
                                    val x46: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x43 ->
...
                                                Validators.check8(x43, "event")
...
                                                        x43,
...
                                            } catch (x44: Throwable) {
...
                                                    x44 is kotlinx.coroutines.CancellationException
...
                                                    throw x44
...
                                                        x44,
...
                                            } catch (x42: Throwable) {
...
                                                    x42 is kotlinx.coroutines.CancellationException
...
                                                    throw x42
...
                                                        x42,
...
                                        onCheckedChange = { x45 ->
                                            x46(skPayload(M3SwitchChangeEvent(`value` = x45)))
...
                                    val x51: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x48 ->
...
                                                Validators.check9(x48, "event")
...
                                                        x48,
...
                                            } catch (x49: Throwable) {
...
                                                    x49 is kotlinx.coroutines.CancellationException
...
                                                    throw x49
...
                                                        x49,
...
                                            } catch (x47: Throwable) {
...
                                                    x47 is kotlinx.coroutines.CancellationException
...
                                                    throw x47
...
                                                        x47,
...
                                        onValueChange = { x50 ->
                                            x51(
...
                                                    M3SliderChangeEvent(`value` = x50.toDouble()),
...
                                    val x56: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x53 ->
...
                                                Validators.check8(x53, "event")
...
                                                        x53,
...
                                            } catch (x54: Throwable) {
...
                                                    x54 is kotlinx.coroutines.CancellationException
...
                                                    throw x54
...
                                                        x54,
...
                                            } catch (x52: Throwable) {
...
                                                    x52 is kotlinx.coroutines.CancellationException
...
                                                    throw x52
...
                                                        x52,
...
                                        onCheckedChange = { x55 ->
                                            x56(skPayload(M3CheckboxChangeEvent(`value` = x55)))
...
                                            } catch (x57: Throwable) {
...
                                                    x57 is kotlinx.coroutines.CancellationException
...
                                                    throw x57
...
                                                        x57,
...
                                                    } catch (x58: Throwable) {
...
                                                            x58 is kotlinx.coroutines.CancellationException
...
                                                            throw x58
...
                                                                x58,
...
                                                    } catch (x59: Throwable) {
...
                                                            x59 is kotlinx.coroutines.CancellationException
...
                                                            throw x59
...
                                                                x59,
...
                                            } catch (x60: Throwable) {
...
                                                    x60 is kotlinx.coroutines.CancellationException
...
                                                    throw x60
...
                                                        x60,
...
                                                    } catch (x61: Throwable) {
...
                                                            x61 is kotlinx.coroutines.CancellationException
...
                                                            throw x61
...
                                                                x61,
...
                                                                    } catch (x63: Throwable) {
...
                                                                            x63 is kotlinx.coroutines.CancellationException
...
                                                                            throw x63
...
                                                                                x63,
...
                                                                    } catch (x64: Throwable) {
...
                                                                            x64 is kotlinx.coroutines.CancellationException
...
                                                                            throw x64
...
                                                                                x64,
...
                                                        } catch (x62: Throwable) {
...
                                                                x62 is kotlinx.coroutines.CancellationException
...
                                                                throw x62
...
                                                                    x62,
...
                                                        } catch (x65: Throwable) {
...
                                                                x65 is kotlinx.coroutines.CancellationException
...
                                                                throw x65
...
                                                                    x65,
```
Imports: import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.HostEvents; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import kotlinx.serialization.json.JsonElement

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen route.route
One row of a route table; the first route whose condition holds wins Web only: navigates the client router to a webRoute entry of a screen, named by reference rather than by URL; the router mounts the screen and runs the entry as when the URL is opened

#### Facts
Part of ScreenKitRoute.

#### Fields
##### ScreenKitRouteNavigationTarget - Web only: navigates the client router to a webRoute entry of a screen, named by reference rather than by URL; the router mounts the screen and runs the entry as when the URL is opened
- kind: one of "route", required
- screen: string, required - Reference to the screen owning the entry: #/Name or versionId.yaml#/Name
- entry: string, required - Name of the webRoute entry of that screen
- params: string, required - DSL expression forming the path and query parameters of the route


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### screen.route.route (refresh.tap route 0 (dsl-screen-kit-web))
DSL:
```
routes:
  - when: ${result.isGuest}
    target:
      kind: route
      screen: '#/Login'
      entry: OpenLogin
      params: ${{}}
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Home.tsx
                              nav.navigate("/login");
```

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen handler.logic
Block called when the event fires; null when no logic runs

#### Fields
- logic: ScreenKitLogicCall, optional, nullable: true - Block called when the event fires; null when no logic runs

##### ScreenKitLogicCall - Call of a block of a frontend dependency, with the same shape as a transport handler
- call: string, required - Reference to a block of a frontend dependency: versionId.yaml#/BlockName; #/BlockName is not allowed because a ScreenKit graph holds no logic
- input: string, required - DSL expression forming the block input from the handler scope
- callbacks: ScreenKitCallbackWiringDictionary, required

##### ScreenKitCallbackWiringDictionary - Mapping of callee callback names to expressions resolving to callbacks in scope


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### screen.event (search.submit (dsl-screen-kit-web))
DSL:
```
events:
  submit:
    logic:
      call: dsl-screen-kit-web-logic.yaml#/Search
      input: '${{ "query": state.query }}'
      callbacks: {}
    routes: []
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Home.tsx
import type { DslErrorView } from '@primegraph/core';
...
import * as DslScreenKitWebScreenKit from '../app/screens.tsx';
...
     * @type {string}
...
    value: string;
...
      'value': json['value'],
...
      'value': value['value'],
...
    z.object({ value: z.string() }).strict(),
...
      value: "",
...
     * @type {any}
...
    result: any;
...
    z.object({ result: z.unknown().refine((v) => v !== undefined, 'Required') }).strict(),
...
      result: null,
...
     * @type {'action' | 'timeout' | 'dismissed'}
...
    result: 'action' | 'timeout' | 'dismissed';
...
      'result': json['result'],
...
      'result': value['result'],
...
    z.object({ result: z.enum(["action", "timeout", "dismissed"]) }).strict(),
...
      result: "action",
...
                events={
                  {
                    submit: latestHandler(
                      latestHandlers,
                      "Home: element search: events.submit",
                      async (x3: unknown) => {
                        let state: State = liveState.get();
                        const setState = (next: State | ((prev: State) => State)): void => {
                          state = typeof next === 'function' ? next(state) : next;
                          liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                        };
                        let error: DslErrorView<any> | null = null;
                        try {
                          runtime.validateSchema(Schemas.schemaOfSchema1, x3, 'event');
                        } catch (x4) {
                          if (error === null) {
                            error = catchError(x4, "Home: element search: events.submit", "seam");
                          }
                        }
                        try {
                          const x1: Parameters<typeof DslScreenKitWebLogicFrontend.Search>[0] = {
                            "query": state.query,
                          };
                          await DslScreenKitWebLogicFrontend.Search(x1);
                        } catch (x2) {
                          if (error === null) {
                            error = catchError(x2, "Home: element search: events.submit", "logic");
                          }
                        }
                      },
                    ),
                  }
                }
...
                          runtime.validateSchema(Schemas.schemaOfSchema2, x2, 'event');
...
                          runtime.validateSchema(Schemas.schemaOfSchema3, x2, 'event');
...
                        let event = Schemas.zeroOfSchema1();
...
                          event = Schemas.Schema1FromJSON(runtime.validateSchema(Schemas.schemaOfSchema1, x2, 'event'));
```
Imports: import { default as x1 } from '../../../assets/Logo-6856ef8d.png?url';; import { default as x3 } from '../../../assets/Hero-16affadf.lottie?url';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { default as x4 } from '../../../assets/Guide-6c308e65.pdf?url';; import * as DslScreenKitWebLogicFrontend from '../../../frontend/DslScreenKitWebLogicFrontend/index.ts';; import * as DslScreenKitWebScreenKit from '../app/screens.tsx';
Runtime helpers: validateSchema
##### screen.event (search.submit (dsl-screen-kit-ios))
DSL:
```
events:
  submit:
    logic:
      call: dsl-screen-kit-ios-logic.yaml#/Search
      input: '${{ "query": state.query }}'
      callbacks: {}
    routes: []
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/Schemas.swift
        public var value: String
...
        public init(value: String) {
            self.value = value
...
            case value
...
            try container.encode(value, forKey: .value)
...
            value: ""
...
        public var result: String
...
        public init(result: String) {
            self.result = result
...
            case result
...
            try container.encode(result, forKey: .result)
...
            result: "action"
--- Sources/ScreenKit/DslScreenKitIosScreenKit/Screens/Screens.Home.swift
                guard let x1 = value as? [String: Any] else {
                    throw Runtime.validationError(
                        path: path,
                        expected: "object",
                        actual: Runtime.jsonTypeName(value)
                    )
                }
                if x1["value"] == nil {
                    throw Runtime.validationError(
                        path: path + "/value",
                        expected: "required property",
                        actual: "missing"
                    )
                }
                for (x2, _) in x1 where !["value"].contains(x2) {
                    throw Runtime.validationError(
                        path: path + "/" + x2,
                        expected: "no additional properties",
                        actual: "unexpected property"
                    )
                }
                if let x3 = x1["value"] {
                    try check1(x3, path + "/value")
                }
            }

            static func check3(_ value: Any?, _ path: String) throws {
...
            static func check4(_ value: Any?, _ path: String) throws {
...
            static func check5(_ value: Any?, _ path: String) throws {
...
            static func check6(_ value: Any?, _ path: String) throws {
...
                    try check7(x3, path + "/result")
...
            static func check7(_ value: Any?, _ path: String) throws {
...
                                },
                                onSubmit: latestHandlers.payloadHandler(
                                    "Home: element search: events.submit",
                                    "Home: element search: events.submit"
                                ) { x5 in
                                    var error: DslErrorView<Any?>? = nil
                                    do {
                                        try DslScreenKitIosScreenKit::Screens.Home.Validators
                                            .check2(
                                                JSONSerialization.jsonObject(
                                                    with: x5,
                                                    options: [.fragmentsAllowed]
                                                ),
                                                "event"
                                            )
                                    } catch let x6 {
                                        if error == nil {
                                            error = Runtime.catchError(
                                                x6,
                                                "Home: element search: events.submit",
                                                "seam"
                                            )
                                        }
                                    }
                                    do {
                                        let x3 = DslScreenKitIosLogicFrontend::Search.Input(
                                            query: state.query
                                        )
                                        _ = try await DslScreenKitIosLogicFrontend::Search
                                            .callAsFunction(
                                                input: x3
                                            )
                                    } catch let x4 {
                                        if error == nil {
                                            error = Runtime.catchError(
                                                x4,
                                                "Home: element search: events.submit",
                                                "logic"
                                            )
                                        }
                                    }
...
                                onValueChange: { x7 in
...
                                                x7,
...
                                        state.category = x7
                                    } catch let x8 {
...
                                            x8,
...
                                onValueChange: { x9 in
...
                                            .check3(
                                                x9,
...
                                        state.notify = x9
                                    } catch let x10 {
...
                                            x10,
...
                                onValueChange: { x11 in
...
                                            .check4(
                                                x11,
...
                                        state.volume = x11
                                    } catch let x12 {
...
                                            x12,
...
                            ) { x13 in
                                x13.indexed(
...
                                    key: { x15, product in
...
                                ) { x14, product in
...
                                                let x16 = DslScreenKitIosLogicFrontend::LoadHome
...
                                                    input: x16,
...
                                            } catch let x17 {
...
                                                        x17,
...
                                                let x18 = try Runtime.reshaped(
...
                                                            input: x18
...
                                            } catch let x19 {
...
                                                        x19,
...
                                    ) { x20 in
...
                                                .check5(
...
                                                        with: x20,
...
                                        } catch let x21 {
...
                                                    x21,
...
                                    ) { x22 in
...
                                                .check6(
...
                                                        with: x22,
...
                                        } catch let x23 {
...
                                                    x23,
--- Sources/ScreenKit/DslScreenKitIosScreenKit/Screens/Screens.SignUp.swift
                                    var event = Schemas.Schema5Zero()
...
                                            .decode(Schemas.Schema5.self, from: x5)
...
                                    var event = Schemas.Schema5Zero()
...
                                            .decode(Schemas.Schema5.self, from: x11)
```
Runtime helpers: catchError, jsonTypeName, reshaped, validationError
##### screen.event (search.submit (dsl-screen-kit-android))
DSL:
```
events:
  submit:
    logic:
      call: dsl-screen-kit-android-logic.yaml#/Search
      input: '${{ "query": state.query }}'
      callbacks: {}
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/schemas/Schemas.kt
     * @param `value`
...
        @SerialName(value = "value")
        val `value`: kotlin.String
...
    internal fun zeroSchema5(): Schema5 = Schema5(`value` = "")
...
     * @param result
...
        @SerialName(value = "result")
        val result: Result
...
        /**
         * 
         *
         * Values: ACTION, TIMEOUT, DISMISSED
         */
        @Serializable
        enum class Result(val value: kotlin.String) {
            @SerialName(value = "action") ACTION("action"),
            @SerialName(value = "timeout") TIMEOUT("timeout"),
            @SerialName(value = "dismissed") DISMISSED("dismissed");
        }
...
    internal fun zeroSchema6(): Schema6 = Schema6(result = Schema6.Result.ACTION)
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.Search as DslScreenKitAndroidLogicFrontendSearch
...
            if (value !is JsonObject) {
                fail(path, "object", kindOf(value))
            }
            if (!value.containsKey("value")) {
                fail("$path/value", "required", "absent")
            }
            value["value"]?.let { check1(it, "$path/value") }
            for (key in value.keys) {
                if (key !in setOf("value")) {
                    fail("$path/$key", "no additional property", "present")
                }
            }
        }

        fun check3(value: JsonElement, path: String) {
...
        fun check4(value: JsonElement, path: String) {
...
        fun check5(value: JsonElement, path: String) {
...
        fun check6(value: JsonElement, path: String) {
...
            value["result"]?.let { check7(it, "$path/result") }
...
        fun check7(value: JsonElement, path: String) {
...
            value["value"]?.let { check3(it, "$path/value") }
...
            value["value"]?.let { check4(it, "$path/value") }
...
                                onSubmit = latestPayloadEvent(scope) { x5 ->
                                    var error: DslErrorView<Any?>? = null
                                    try {
                                        Validators.check2(x5, "event")
                                    } catch (x6: Throwable) {
                                        if (x6 is kotlinx.coroutines.CancellationException) {
                                            throw x6
                                        }
                                        if (error == null) {
                                            error = catchError(
                                                x6,
                                                "Home: element search: events.submit",
                                                "seam",
                                            )
                                        }
                                    }
                                    try {
                                        val x3 = DslScreenKitAndroidLogicFrontendSearch.Input(
                                            query = state.query,
                                        )
                                        DslScreenKitAndroidLogicFrontendSearch(
                                            x3,
                                        )
                                    } catch (x4: Throwable) {
                                        if (x4 is kotlinx.coroutines.CancellationException) {
                                            throw x4
                                        }
                                        if (error == null) {
                                            error = catchError(
                                                x4,
                                                "Home: element search: events.submit",
                                                "logic",
                                            )
                                        }
                                    }
                                },
...
                                onValueChange = { x7 ->
...
                                            integralJson(jsonElementOfAny(x7)),
...
                                        state = state.copy(category = x7)
                                    } catch (x8: Throwable) {
                                        catchError(x8, "Home: element category", "bind category")
...
                                onValueChange = { x9 ->
...
                                        Validators.check3(
                                            integralJson(jsonElementOfAny(x9)),
...
                                        state = state.copy(notify = x9)
                                    } catch (x10: Throwable) {
                                        catchError(x10, "Home: element notify", "bind notify")
...
                                onValueChange = { x11 ->
...
                                        Validators.check4(
                                            integralJson(jsonElementOfAny(x11)),
...
                                        state = state.copy(volume = x11)
                                    } catch (x12: Throwable) {
                                        catchError(x12, "Home: element volume", "bind volume")
...
                                                    } catch (x13: Throwable) {
...
                                                            x13 is kotlinx.coroutines.CancellationException
...
                                                            throw x13
...
                                                                x13,
...
                                                val x17 = DslScreenKitAndroidLogicFrontendLoadHome
...
                                                    x17,
...
                                            } catch (x18: Throwable) {
...
                                                    x18 is kotlinx.coroutines.CancellationException
...
                                                    throw x18
...
                                                        x18,
...
                                            } catch (x14: Throwable) {
...
                                                    x14 is kotlinx.coroutines.CancellationException
...
                                                    throw x14
...
                                                        x14,
...
                                                } catch (x15: Throwable) {
...
                                                        x15 is kotlinx.coroutines.CancellationException
...
                                                        throw x15
...
                                                            x15,
...
                                                } catch (x16: Throwable) {
...
                                                        x16 is kotlinx.coroutines.CancellationException
...
                                                        throw x16
...
                                                            x16,
...
                                            } catch (x19: Throwable) {
...
                                                    x19 is kotlinx.coroutines.CancellationException
...
                                                    throw x19
...
                                                        x19,
...
                                            } catch (x20: Throwable) {
...
                                                    x20 is kotlinx.coroutines.CancellationException
...
                                                    throw x20
...
                                                        x20,
...
                                            } catch (x21: Throwable) {
...
                                                    x21 is kotlinx.coroutines.CancellationException
...
                                                    throw x21
...
                                                        x21,
...
                                                val x25 = DslScreenKitAndroidLogicFrontendCheckout
...
                                                    x25,
...
                                            } catch (x26: Throwable) {
...
                                                    x26 is kotlinx.coroutines.CancellationException
...
                                                    throw x26
...
                                                        x26,
...
                                                } catch (x22: Throwable) {
...
                                                        x22 is kotlinx.coroutines.CancellationException
...
                                                        throw x22
...
                                                            x22,
...
                                                } catch (x23: Throwable) {
...
                                                        x23 is kotlinx.coroutines.CancellationException
...
                                                        throw x23
...
                                                            x23,
...
                                                } catch (x24: Throwable) {
...
                                                        x24 is kotlinx.coroutines.CancellationException
...
                                                        throw x24
...
                                                            x24,
...
                                            } catch (x27: Throwable) {
...
                                                    x27 is kotlinx.coroutines.CancellationException
...
                                                    throw x27
...
                                                        x27,
...
                                            } catch (x28: Throwable) {
...
                                                    x28 is kotlinx.coroutines.CancellationException
...
                                                    throw x28
...
                                                        x28,
...
                                            } catch (x29: Throwable) {
...
                                                    x29 is kotlinx.coroutines.CancellationException
...
                                                    throw x29
...
                                                        x29,
...
                                            } catch (x30: Throwable) {
...
                                                    x30 is kotlinx.coroutines.CancellationException
...
                                                    throw x30
...
                                                        x30,
...
                                    onDismiss = latestPayloadEvent(scope) { x32 ->
...
                                            Validators.check5(x32, "event")
                                        } catch (x33: Throwable) {
                                            if (x33 is kotlinx.coroutines.CancellationException) {
                                                throw x33
...
                                                    x33,
...
                                        } catch (x31: Throwable) {
                                            if (x31 is kotlinx.coroutines.CancellationException) {
                                                throw x31
...
                                                    x31,
...
                                    onDismiss = latestPayloadEvent(scope) { x35 ->
...
                                            Validators.check6(x35, "event")
                                        } catch (x36: Throwable) {
                                            if (x36 is kotlinx.coroutines.CancellationException) {
                                                throw x36
...
                                                    x36,
...
                                        } catch (x34: Throwable) {
                                            if (x34 is kotlinx.coroutines.CancellationException) {
                                                throw x34
...
                                                    x34,
...
                                    val x41: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x38 ->
...
                                            var event = Schemas.zeroSchema5()
...
                                                Validators.check2(x38, "event")
...
                                                    .decodeFromJsonElement<Schemas.Schema5>(
                                                        x38,
...
                                            } catch (x39: Throwable) {
...
                                                    x39 is kotlinx.coroutines.CancellationException
...
                                                    throw x39
...
                                                        x39,
...
                                            } catch (x37: Throwable) {
...
                                                    x37 is kotlinx.coroutines.CancellationException
...
                                                    throw x37
...
                                                        x37,
...
                                        onValueChange = { x40 ->
                                            x41(skPayload(M3TextFieldChangeEvent(`value` = x40)))
...
                                    val x46: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x43 ->
...
                                                Validators.check8(x43, "event")
...
                                                        x43,
...
                                            } catch (x44: Throwable) {
...
                                                    x44 is kotlinx.coroutines.CancellationException
...
                                                    throw x44
...
                                                        x44,
...
                                            } catch (x42: Throwable) {
...
                                                    x42 is kotlinx.coroutines.CancellationException
...
                                                    throw x42
...
                                                        x42,
...
                                        onCheckedChange = { x45 ->
                                            x46(skPayload(M3SwitchChangeEvent(`value` = x45)))
...
                                    val x51: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x48 ->
...
                                                Validators.check9(x48, "event")
...
                                                        x48,
...
                                            } catch (x49: Throwable) {
...
                                                    x49 is kotlinx.coroutines.CancellationException
...
                                                    throw x49
...
                                                        x49,
...
                                            } catch (x47: Throwable) {
...
                                                    x47 is kotlinx.coroutines.CancellationException
...
                                                    throw x47
...
                                                        x47,
...
                                        onValueChange = { x50 ->
                                            x51(
...
                                                    M3SliderChangeEvent(`value` = x50.toDouble()),
...
                                    val x56: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x53 ->
...
                                                Validators.check8(x53, "event")
...
                                                        x53,
...
                                            } catch (x54: Throwable) {
...
                                                    x54 is kotlinx.coroutines.CancellationException
...
                                                    throw x54
...
                                                        x54,
...
                                            } catch (x52: Throwable) {
...
                                                    x52 is kotlinx.coroutines.CancellationException
...
                                                    throw x52
...
                                                        x52,
...
                                        onCheckedChange = { x55 ->
                                            x56(skPayload(M3CheckboxChangeEvent(`value` = x55)))
...
                                            } catch (x57: Throwable) {
...
                                                    x57 is kotlinx.coroutines.CancellationException
...
                                                    throw x57
...
                                                        x57,
...
                                                    } catch (x58: Throwable) {
...
                                                            x58 is kotlinx.coroutines.CancellationException
...
                                                            throw x58
...
                                                                x58,
...
                                                    } catch (x59: Throwable) {
...
                                                            x59 is kotlinx.coroutines.CancellationException
...
                                                            throw x59
...
                                                                x59,
...
                                            } catch (x60: Throwable) {
...
                                                    x60 is kotlinx.coroutines.CancellationException
...
                                                    throw x60
...
                                                        x60,
...
                                                    } catch (x61: Throwable) {
...
                                                            x61 is kotlinx.coroutines.CancellationException
...
                                                            throw x61
...
                                                                x61,
...
                                                                    } catch (x63: Throwable) {
...
                                                                            x63 is kotlinx.coroutines.CancellationException
...
                                                                            throw x63
...
                                                                                x63,
...
                                                                    } catch (x64: Throwable) {
...
                                                                            x64 is kotlinx.coroutines.CancellationException
...
                                                                            throw x64
...
                                                                                x64,
...
                                                        } catch (x62: Throwable) {
...
                                                                x62 is kotlinx.coroutines.CancellationException
...
                                                                throw x62
...
                                                                    x62,
...
                                                        } catch (x65: Throwable) {
...
                                                                x65 is kotlinx.coroutines.CancellationException
...
                                                                throw x65
...
                                                                    x65,
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/SignUp.kt
                                var event = Schemas.zeroSchema5()
...
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema5>(x6)
...
                                var event = Schemas.zeroSchema5()
...
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema5>(x13)
```
Imports: import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.Search as DslScreenKitAndroidLogicFrontendSearch; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonObject; import com.github.primegraph.core.runtime.ktJson

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen handler.assign
State writes applied after the logic and before the routes; empty for none

#### Fields
- assign: ScreenKitStateAssignsList, optional - State writes applied after the logic and before the routes; empty for none

##### ScreenKitStateAssignsList - State writes of a handler, applied in order; each sees the writes before it


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### screen.assign (refresh.tap assign showSnack (dsl-screen-kit-web))
DSL:
```
assign:
  - path: showSnack
    value: 'true'
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Home.tsx
                          try {
                            setState((prev) => ({ ...prev, showSnack: true }));
                          } catch (x3) {
                            if (error === null) {
                              error = catchError(x3, "Home: element refresh: events.tap", "assign showSnack");
                            }
                          }
...
                          let x4 = false;
...
                            x4 = result.isGuest;
                          } catch (x5) {
...
                              error = catchError(x5, "Home: element refresh: events.tap", "route 0 when");
...
                          if (x4) {
...
                            } catch (x6) {
...
                                error = catchError(x6, "Home: element refresh: events.tap", "route 0");
```
Imports: import { default as x3 } from '../../../assets/Hero-16affadf.lottie?url';; import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import { default as x4 } from '../../../assets/Guide-6c308e65.pdf?url';
##### screen.assign (refresh.tap assign showSnack (dsl-screen-kit-ios))
DSL:
```
assign:
  - path: showSnack
    value: 'true'
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/Screens/Screens.Home.swift
                                            state.showSnack = true
```
##### screen.assign (refresh.tap assign showSnack (dsl-screen-kit-android))
DSL:
```
assign:
  - path: showSnack
    value: 'true'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
                                                val x17 = DslScreenKitAndroidLogicFrontendLoadHome
...
                                                    x17,
...
                                            } catch (x18: Throwable) {
...
                                                    x18 is kotlinx.coroutines.CancellationException
...
                                                    throw x18
...
                                                        x18,
...
                                            try {
                                                state = state.copy(showSnack = true)
                                            } catch (x14: Throwable) {
                                                if (
                                                    x14 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x14
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x14,
                                                        "Home: element refresh: events.tap",
                                                        "assign showSnack",
                                                    )
                                                }
                                            }
...
                                                } catch (x15: Throwable) {
...
                                                        x15 is kotlinx.coroutines.CancellationException
...
                                                        throw x15
...
                                                            x15,
...
                                                } catch (x16: Throwable) {
...
                                                        x16 is kotlinx.coroutines.CancellationException
...
                                                        throw x16
...
                                                            x16,
...
                                            } catch (x19: Throwable) {
...
                                                    x19 is kotlinx.coroutines.CancellationException
...
                                                    throw x19
...
                                                        x19,
...
                                            } catch (x20: Throwable) {
...
                                                    x20 is kotlinx.coroutines.CancellationException
...
                                                    throw x20
...
                                                        x20,
...
                                            } catch (x21: Throwable) {
...
                                                    x21 is kotlinx.coroutines.CancellationException
...
                                                    throw x21
...
                                                        x21,
...
                                                val x25 = DslScreenKitAndroidLogicFrontendCheckout
...
                                                    x25,
...
                                            } catch (x26: Throwable) {
...
                                                    x26 is kotlinx.coroutines.CancellationException
...
                                                    throw x26
...
                                                        x26,
...
                                                } catch (x22: Throwable) {
...
                                                        x22 is kotlinx.coroutines.CancellationException
...
                                                        throw x22
...
                                                            x22,
...
                                                } catch (x23: Throwable) {
...
                                                        x23 is kotlinx.coroutines.CancellationException
...
                                                        throw x23
...
                                                            x23,
...
                                                } catch (x24: Throwable) {
...
                                                        x24 is kotlinx.coroutines.CancellationException
...
                                                        throw x24
...
                                                            x24,
...
                                            } catch (x27: Throwable) {
...
                                                    x27 is kotlinx.coroutines.CancellationException
...
                                                    throw x27
...
                                                        x27,
...
                                            } catch (x28: Throwable) {
...
                                                    x28 is kotlinx.coroutines.CancellationException
...
                                                    throw x28
...
                                                        x28,
...
                                            } catch (x29: Throwable) {
...
                                                    x29 is kotlinx.coroutines.CancellationException
...
                                                    throw x29
...
                                                        x29,
...
                                            } catch (x30: Throwable) {
...
                                                    x30 is kotlinx.coroutines.CancellationException
...
                                                    throw x30
...
                                                        x30,
...
                                    onDismiss = latestPayloadEvent(scope) { x32 ->
...
                                            Validators.check5(x32, "event")
                                        } catch (x33: Throwable) {
                                            if (x33 is kotlinx.coroutines.CancellationException) {
                                                throw x33
...
                                                    x33,
...
                                        } catch (x31: Throwable) {
                                            if (x31 is kotlinx.coroutines.CancellationException) {
                                                throw x31
...
                                                    x31,
...
                                    onDismiss = latestPayloadEvent(scope) { x35 ->
...
                                            Validators.check6(x35, "event")
                                        } catch (x36: Throwable) {
                                            if (x36 is kotlinx.coroutines.CancellationException) {
                                                throw x36
...
                                                    x36,
...
                                        } catch (x34: Throwable) {
                                            if (x34 is kotlinx.coroutines.CancellationException) {
                                                throw x34
...
                                                    x34,
...
                                    val x41: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x38 ->
...
                                                Validators.check2(x38, "event")
...
                                                        x38,
...
                                            } catch (x39: Throwable) {
...
                                                    x39 is kotlinx.coroutines.CancellationException
...
                                                    throw x39
...
                                                        x39,
...
                                            } catch (x37: Throwable) {
...
                                                    x37 is kotlinx.coroutines.CancellationException
...
                                                    throw x37
...
                                                        x37,
...
                                        onValueChange = { x40 ->
                                            x41(skPayload(M3TextFieldChangeEvent(`value` = x40)))
...
                                    val x46: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x43 ->
...
                                                Validators.check8(x43, "event")
...
                                                        x43,
...
                                            } catch (x44: Throwable) {
...
                                                    x44 is kotlinx.coroutines.CancellationException
...
                                                    throw x44
...
                                                        x44,
...
                                            } catch (x42: Throwable) {
...
                                                    x42 is kotlinx.coroutines.CancellationException
...
                                                    throw x42
...
                                                        x42,
...
                                        onCheckedChange = { x45 ->
                                            x46(skPayload(M3SwitchChangeEvent(`value` = x45)))
...
                                    val x51: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x48 ->
...
                                                Validators.check9(x48, "event")
...
                                                        x48,
...
                                            } catch (x49: Throwable) {
...
                                                    x49 is kotlinx.coroutines.CancellationException
...
                                                    throw x49
...
                                                        x49,
...
                                            } catch (x47: Throwable) {
...
                                                    x47 is kotlinx.coroutines.CancellationException
...
                                                    throw x47
...
                                                        x47,
...
                                        onValueChange = { x50 ->
                                            x51(
...
                                                    M3SliderChangeEvent(`value` = x50.toDouble()),
...
                                    val x56: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x53 ->
...
                                                Validators.check8(x53, "event")
...
                                                        x53,
...
                                            } catch (x54: Throwable) {
...
                                                    x54 is kotlinx.coroutines.CancellationException
...
                                                    throw x54
...
                                                        x54,
...
                                            } catch (x52: Throwable) {
...
                                                    x52 is kotlinx.coroutines.CancellationException
...
                                                    throw x52
...
                                                        x52,
...
                                        onCheckedChange = { x55 ->
                                            x56(skPayload(M3CheckboxChangeEvent(`value` = x55)))
...
                                            } catch (x57: Throwable) {
...
                                                    x57 is kotlinx.coroutines.CancellationException
...
                                                    throw x57
...
                                                        x57,
...
                                                    } catch (x58: Throwable) {
...
                                                            x58 is kotlinx.coroutines.CancellationException
...
                                                            throw x58
...
                                                                x58,
...
                                                    } catch (x59: Throwable) {
...
                                                            x59 is kotlinx.coroutines.CancellationException
...
                                                            throw x59
...
                                                                x59,
...
                                            } catch (x60: Throwable) {
...
                                                    x60 is kotlinx.coroutines.CancellationException
...
                                                    throw x60
...
                                                        x60,
...
                                                    } catch (x61: Throwable) {
...
                                                            x61 is kotlinx.coroutines.CancellationException
...
                                                            throw x61
...
                                                                x61,
...
                                                                    } catch (x63: Throwable) {
...
                                                                            x63 is kotlinx.coroutines.CancellationException
...
                                                                            throw x63
...
                                                                                x63,
...
                                                                    } catch (x64: Throwable) {
...
                                                                            x64 is kotlinx.coroutines.CancellationException
...
                                                                            throw x64
...
                                                                                x64,
...
                                                        } catch (x62: Throwable) {
...
                                                                x62 is kotlinx.coroutines.CancellationException
...
                                                                throw x62
...
                                                                    x62,
...
                                                        } catch (x65: Throwable) {
...
                                                                x65 is kotlinx.coroutines.CancellationException
...
                                                                throw x65
...
                                                                    x65,
```
Imports: import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import kotlinx.serialization.json.JsonElement

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen handler.animate
Element animations started after the state writes and before the routes, in order; empty for none

#### Fields
- animate: ScreenKitAnimationStart[], optional - Element animations started after the state writes and before the routes, in order; empty for none

##### ScreenKitAnimationStart - Starts one `onEvent` animation of an element of the same tree from its beginning, restarting it when it runs; the animation is named by its `name` or by its index, exactly one of the two. Inside a list a repeat generates, the target in the same item as the handler's element plays; a target the handler's element shares no item with plays in every item.
- target: string, required - Id of the element whose animation starts, in the tree that holds the handler
- animation: string, optional - Name of the animation among the target's `layout.animations`; default none, `index` names it
- index: integer, optional - 0-based position of the animation in the target's `layout.animations`; default none, `animation` names it


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### screen.handler.animate (refresh.tap animate (dsl-screen-kit-web))
DSL:
```
animate:
  - target: favIcon
    animation: pop
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Home.tsx
import { AnimationsProvider, useAnimations } from '../elements/animations.ts';
...
  const animations = useAnimations();
...
      <AnimationsProvider value={animations}>
        <Host
          id={"homeRoot"}
          style={
            {
              position: "relative",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              minWidth: 0,
              flexShrink: 1,
              alignSelf: "stretch",
              flexGrow: 1,
              minHeight: 0,
              paddingTop: "16px",
              paddingRight: "16px",
              paddingBottom: "16px",
              paddingLeft: "16px",
            }
...
          <Column
            mainAxisAlignment={"start"}
            crossAxisAlignment={"stretch"}
            spacing={bandValue({ base: 24, mobile: 16, tablet: 16, wide: 16 }, band)}
            startSpacing={0}
            endSpacing={0}
            scrollable={true}
            reverseZIndex={false}
...
            <Host
              id={"header"}
              style={
                {
                  position: "relative",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
                  alignSelf: "stretch",
...
              }
            >
              <Row
                mainAxisAlignment={"spaceBetween"}
                crossAxisAlignment={"center"}
                spacing={8}
                startSpacing={0}
                endSpacing={0}
                scrollable={false}
                reverseZIndex={false}
                wrap={false}
                runSpacing={0}
                runAlignment={"start"}
...
                <Host
                  id={"logo"}
                  style={
...
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      flexShrink: 0,
                      width: "40px",
                      height: "40px",
...
                >
                  <ImageElement
                    source={x1}
                    errorSource={null}
                    fit={"contain"}
                    placement={{ objectPosition: "50% 50%" }}
                    fadeInDuration={0}
                    heroTag={null}
                    cached={false}
                    frame={
                      {
                        borderTopLeftRadius: "0px",
                        borderTopRightRadius: "0px",
                        borderBottomRightRadius: "0px",
                        borderBottomLeftRadius: "0px",
                      }
                    }
                  />
                </Host>
                <Host
                  id={"brandTitle"}
...
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      flexShrink: 1,
                      flexGrow: 1,
                      flexBasis: "0%",
                      minHeight: 0,
...
                >
                  <TextElement
                    text={"PrimeGraph Shop"}
                    style={
                      {
                        fontFamily: "KaTeX_Size3",
                        fontSize: bandValue({ base: "32px", mobile: "24px", tablet: "28px" }, band),
                        fontWeight: 400,
                        fontStyle: "normal",
                        letterSpacing: "0.5px",
                        lineHeight: 1.2,
                        color: "var(--sk-color-brand)",
                      }
                    }
                    paragraphSpacing={0}
                    maxLines={null}
                    overflow={"clip"}
                    softWrap={true}
                    autoSize={false}
                    minFontSize={null}
                    maxCharacters={null}
                    selectable={false}
                    numberFormat={null}
                    dateFormat={null}
                    gradient={null}
                    transition={null}
                    verticalAlign={"top"}
                  />
                </Host>
                <Host
                  id={"cartIcon"}
                  style={
                    {
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      flexShrink: 0,
                    }
...
                >
                  <Icon
                    icon={
                      { icon: { set: "material", name: "shopping_cart" }, size: 24, color: "var(--sk-color-primary)" }
                    }
                  />
                </Host>
                <Host
                  id={"favIcon"}
                  style={
                    {
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      flexShrink: 0,
                    }
...
                  animations={
                    [
                      {
                        name: "skHomefavIcona0",
                        label: "pop",
                        effect: "scale",
                        trigger: "onEvent",
                        initial: true,
                        durationMs: 400,
                        delayMs: 0,
                        curve: "bouncy",
                        loop: false,
                        reverse: false,
                        from: { numbers: { scaleX: 1, scaleY: 1 }, color: null },
                        to: { numbers: { scaleX: 1.3, scaleY: 1.3 }, color: null },
                      },
                    ]
...
                >
                  <Icon
                    icon={{ icon: { set: "fontAwesome", name: "heart" }, size: 22, color: "var(--sk-color-brand)" }}
                  />
                </Host>
                <Host
                  id={"headerGlyphs"}
                  style={
...
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      flexShrink: 1,
                      flexGrow: 1,
                    }
...
                  <Row
                    mainAxisAlignment={"start"}
                    crossAxisAlignment={"center"}
                    spacing={4}
                    startSpacing={0}
                    endSpacing={0}
                    scrollable={false}
                    reverseZIndex={false}
                    wrap={false}
                    runSpacing={0}
                    runAlignment={"start"}
                  >
                    {
                      (["home", "search", "settings"]).flatMap((glyph, x2) => [
                        <Host
                          key={x2}
                          id={"headerGlyph"}
                          style={
...
                              position: "relative",
                              boxSizing: "border-box",
                              display: "flex",
                              flexDirection: "column",
                              minWidth: 0,
                              flexShrink: 0,
...
                        >
                          <Icon
                            icon={
                              {
                                icon: { set: "material", name: glyph },
                                size: 20,
                                color: "var(--sk-color-secondaryText)",
                              }
                            }
                          />
                        </Host>,
                      ])
                    }
                  </Row>
                </Host>
              </Row>
            </Host>
            <Host
              id={"welcome"}
...
                  position: "relative",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
...
            >
              <TextElement
                text={"Hello " + state.userId}
...
                    fontFamily: "Nunito",
                    fontSize: "20px",
                    fontWeight: 600,
                    fontStyle: "normal",
                    letterSpacing: "0px",
                    lineHeight: 1.2,
                    color: "var(--sk-color-primaryText)",
...
                paragraphSpacing={0}
                maxLines={null}
                overflow={"clip"}
                softWrap={true}
                autoSize={false}
                minFontSize={null}
                maxCharacters={null}
                selectable={false}
                numberFormat={null}
                dateFormat={null}
                gradient={null}
                transition={null}
                verticalAlign={"top"}
              />
            </Host>
            <Host
              id={"hero"}
              style={
                {
                  position: "relative",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
                  height: "160px",
...
              }
            >
              <Stack>
                <Host
                  id={"heroAnimation"}
...
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      gridArea: "1 / 1",
                      justifySelf: "center",
                      alignSelf: "center",
...
                >
                  <LottieAnimation
                    source={x3}
                    autoplay={true}
                    playback={"loop"}
                    frameRate={null}
                    fit={"contain"}
                    alignment={{ x: 0, y: 0 }}
                    aspectRatio={{}}
                  />
                </Host>
                <Host
                  id={"heroCaption"}
                  style={
                    {
                      position: "absolute",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      left: "50%",
                      top: "100%",
                      transform: "translate(-50%, -100%)",
                    }
                  }
                >
                  <TextElement
                    text={"New arrivals"}
                    style={
                      {
                        fontFamily: "Nunito",
                        fontSize: "24px",
                        fontWeight: 600,
                        fontStyle: "normal",
                        letterSpacing: "0px",
                        lineHeight: 1.2,
                        color: "var(--sk-color-secondaryBackground)",
                      }
                    }
                    paragraphSpacing={0}
                    maxLines={null}
                    overflow={"clip"}
                    softWrap={true}
                    autoSize={false}
                    minFontSize={null}
                    maxCharacters={null}
                    selectable={false}
                    numberFormat={null}
                    dateFormat={null}
                    gradient={null}
                    transition={null}
                    verticalAlign={"top"}
                  />
                </Host>
              </Stack>
            </Host>
            <Host
              id={"search"}
              style={
...
                  position: "relative",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
                  alignSelf: "stretch",
...
            >
              <TextField
                initialValue={""}
                label={"Search"}
                labelStyle={
                  {
                    fontFamily: "Nunito Sans",
                    fontSize: "14px",
                    fontWeight: 400,
                    fontStyle: "normal",
                    letterSpacing: "0px",
                    lineHeight: 1.5,
                    color: "var(--sk-color-primaryText)",
                  }
...
                alignLabelWithHint={false}
                hint={"Find a product"}
                hintStyle={
                  {
                    fontFamily: "Nunito Sans",
                    fontSize: "12px",
                    fontWeight: 400,
                    fontStyle: "normal",
                    letterSpacing: "0px",
                    lineHeight: 1.5,
                    color: "var(--sk-color-primaryText)",
                  }
...
                textStyle={
                  {
                    fontFamily: "Nunito Sans",
                    fontSize: "14px",
                    fontWeight: 400,
                    fontStyle: "normal",
                    letterSpacing: "0px",
                    lineHeight: 1.5,
                    color: "var(--sk-color-primaryText)",
                  }
...
                textAlign={"start"}
                minLines={1}
                maxLines={1}
                error={false}
                errorText={null}
                errorStyle={
                  {
                    fontFamily: "Nunito Sans",
                    fontSize: "12px",
                    fontWeight: 400,
                    fontStyle: "normal",
                    letterSpacing: "0px",
                    lineHeight: 1.5,
                    color: "var(--sk-color-error)",
                  }
...
                leadingIcon={null}
                trailingIcon={null}
                passwordToggleIcon={null}
                clearIcon={null}
                clearLabel={null}
                revealPasswordLabel={null}
                hidePasswordLabel={null}
                decoration={
                  {
                    borderType: "outline",
                    dense: false,
                    box: {},
                    radius: {},
                    stroke: {},
                    focusedColor: "var(--sk-color-primary)",
                    errorColor: "var(--sk-color-error)",
                    focusedErrorColor: "var(--sk-color-error)",
                    disabledColor: null,
                    padding: {
                      paddingTop: "16px",
                      paddingRight: "16px",
                      paddingBottom: "16px",
                      paddingLeft: "16px",
                    },
                  }
...
                password={false}
                autofocus={false}
                readOnly={false}
                disabled={false}
                disabledOpacity={0.38}
                interactiveSelection={true}
                cursorColor={"var(--sk-color-primary)"}
                keyboardType={"search"}
                capitalization={"none"}
                submitType={"done"}
                autofillHint={"off"}
                mask={null}
                allowedCharacters={null}
                maxLength={null}
                enforceMaxLength={true}
                hideMaxLengthCounter={false}
                counterStyle={null}
                changeDelay={0}
                suggestions={null}
                value={state.query}
                onValueChange={(x1) => {
                  try {
                    const x2 = runtime.validateSchema(Validators.check1, x1, 'bind');
                    setState((previous) => ({ ...previous, query: x2 }));
                  } catch (x3) {
                    catchError(x3, "Home: element search", "bind query");
                  }
                }}
                events={
                  {
                    submit: latestHandler(
                      latestHandlers,
                      "Home: element search: events.submit",
                      async (x3: unknown) => {
                        let state: State = liveState.get();
                        const setState = (next: State | ((prev: State) => State)): void => {
                          state = typeof next === 'function' ? next(state) : next;
                          liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                        };
                        let error: DslErrorView<any> | null = null;
                        try {
                          runtime.validateSchema(Schemas.schemaOfSchema1, x3, 'event');
                        } catch (x4) {
                          if (error === null) {
                            error = catchError(x4, "Home: element search: events.submit", "seam");
                          }
...
                        try {
                          const x1: Parameters<typeof DslScreenKitWebLogicFrontend.Search>[0] = {
                            "query": state.query,
                          };
                          await DslScreenKitWebLogicFrontend.Search(x1);
                        } catch (x2) {
                          if (error === null) {
                            error = catchError(x2, "Home: element search: events.submit", "logic");
                          }
...
                      },
                    ),
                  }
...
              />
            </Host>
            <Host
              id={"category"}
              style={
...
                  position: "relative",
...
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
                  alignSelf: "stretch",
                  backgroundColor: "var(--sk-color-primaryBackground)",
...
                }
              }
              strokes={
...
                  {
                    position: "absolute",
                    pointerEvents: "none",
                    boxSizing: "border-box",
                    borderStyle: "solid",
                    borderTopLeftRadius: "12px",
                    borderTopRightRadius: "12px",
                    borderBottomRightRadius: "12px",
                    borderBottomLeftRadius: "12px",
                    top: "0px",
                    borderTopWidth: "1px",
                    right: "0px",
                    borderRightWidth: "1px",
                    bottom: "0px",
                    borderBottomWidth: "1px",
                    left: "0px",
                    borderLeftWidth: "1px",
                    borderColor: "var(--sk-color-alternate)",
                  },
...
            >
              <DropDown
                error={false}
                errorText={null}
                errorStyle={null}
                options={
                  [
                    { value: "all", label: "All", icon: null },
                    { value: "kitchen", label: "Kitchen", icon: null },
                    { value: "garden", label: "Garden", icon: null },
                  ]
...
                initialValue={null}
                hint={"Select…"}
                hintStyle={
                  {
                    fontFamily: "Nunito Sans",
                    fontSize: "14px",
                    fontWeight: 400,
                    fontStyle: "normal",
                    letterSpacing: "0px",
                    lineHeight: 1.5,
                    color: "var(--sk-color-primaryText)",
                  }
...
                textStyle={
                  {
                    fontFamily: "Nunito Sans",
                    fontSize: "14px",
                    fontWeight: 400,
                    fontStyle: "normal",
                    letterSpacing: "0px",
                    lineHeight: 1.5,
                    color: "var(--sk-color-primaryText)",
                  }
...
                searchable={false}
                searchHint={null}
                searchStyle={
                  {
                    fontFamily: "Nunito Sans",
                    fontSize: "14px",
                    fontWeight: 400,
                    fontStyle: "normal",
                    letterSpacing: "0px",
                    lineHeight: 1.5,
                    color: "var(--sk-color-primaryText)",
                  }
...
                multiSelect={false}
                disabled={false}
                disabledOpacity={0.38}
                contentPadding={
                  {
                    paddingTop: "12px",
                    paddingRight: "12px",
                    paddingBottom: "12px",
                    paddingLeft: "12px",
                  }
...
                hideUnderline={true}
                icon={
                  { icon: { set: "material", name: "arrow_drop_down" }, size: 24, color: "var(--sk-color-primaryText)" }
...
                openLabel={null}
                closeLabel={null}
                menuElevation={2}
                menuShadowColor={null}
                menuColor={null}
                menuFill={{ backgroundColor: "var(--sk-color-primaryBackground)" }}
                menuMaxHeight={null}
                menuRadius={
                  {
                    borderTopLeftRadius: "4px",
                    borderTopRightRadius: "4px",
                    borderBottomRightRadius: "4px",
                    borderBottomLeftRadius: "4px",
                  }
...
                selectedOptionColor={null}
                underlineColor={"rgba(0, 0, 0, 0.42)"}
                searchBorderColor={"rgba(0, 0, 0, 0.23)"}
                chipDecoration={
                  {
                    backgroundColor: "rgba(0, 0, 0, 0.08)",
                    borderTopLeftRadius: "16px",
                    borderTopRightRadius: "16px",
                    borderBottomRightRadius: "16px",
                    borderBottomLeftRadius: "16px",
                  }
...
                chipTextStyle={null}
                fixPosition={false}
                value={state.category}
                onValueChange={(x1) => {
                  try {
                    const x2 = runtime.validateSchema(Validators.check1, x1, 'bind');
                    setState((previous) => ({ ...previous, category: x2 }));
                  } catch (x3) {
                    catchError(x3, "Home: element category", "bind category");
                  }
                }}
              />
            </Host>
            <Host
              id={"notify"}
              style={
...
                  position: "relative",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
...
            >
              <Switch
                initialValue={false}
                colors={
                  {
                    activeThumb: "var(--sk-color-success)",
                    activeTrack: "var(--sk-color-primary)",
                    inactiveThumb: "var(--sk-color-secondaryText)",
                    inactiveTrack: "var(--sk-color-alternate)",
                  }
...
                disabledColors={
                  {
                    activeThumb: null,
                    activeTrack: null,
                    inactiveThumb: null,
                    inactiveTrack: null,
                  }
                }
                size={{
                  trackWidth: 34,
                  trackHeight: 14,
                  thumbSize: 20,
                }}
                disabled={false}
                disabledOpacity={0.5}
                value={state.notify}
                onValueChange={(x1) => {
                  try {
                    const x2 = runtime.validateSchema(Validators.check2, x1, 'bind');
                    setState((previous) => ({ ...previous, notify: x2 }));
                  } catch (x3) {
                    catchError(x3, "Home: element notify", "bind notify");
                  }
                }}
              />
            </Host>
            <Host
              id={"volume"}
              style={
...
                  position: "relative",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
                  alignSelf: "stretch",
...
            >
              <Slider
                min={0}
                max={100}
                initialValue={null}
                step={5}
                divisions={null}
                activeColor={"var(--sk-color-primary)"}
                inactiveColor={"var(--sk-color-alternate)"}
                thumbColor={null}
                disabledColor={"#BDBDBD"}
                trackHeight={4}
                thumbSize={20}
                showValue={false}
                roundValue={false}
                decimalPlaces={0}
                disabled={false}
                valueLabelDecoration={
                  {
                    backgroundColor: "#757575",
                    borderTopLeftRadius: "2px",
                    borderTopRightRadius: "2px",
                    borderBottomRightRadius: "2px",
                    borderBottomLeftRadius: "2px",
                  }
...
                valueLabelStyle={null}
                value={state.volume}
                onValueChange={(x1) => {
                  try {
                    const x2 = runtime.validateSchema(Validators.check3, x1, 'bind');
                    setState((previous) => ({ ...previous, volume: x2 }));
                  } catch (x3) {
                    catchError(x3, "Home: element volume", "bind volume");
                  }
                }}
              />
            </Host>
            <Host
              id={"productList"}
              style={
...
                  position: "relative",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
                  alignSelf: "stretch",
...
              <ListView
                vertical={true}
                physics={"never"}
                pullToRefresh={false}
                refreshLook={
                  {
                    color: "var(--sk-color-primary)",
                    background: "var(--sk-color-secondaryBackground)",
                    strokeWidth: 2.5,
                  }
                }
                paging={null}
                reverse={false}
                spacing={12}
                startSpacing={0}
                endSpacing={0}
                startAtEnd={false}
                reorderable={false}
              >
                {
                  state.items.slice(0, 20).flatMap((product, productIndex) => [
                    <Host
                      key={product.id}
                      id={"productItem"}
                      style={
...
                          position: "relative",
                          boxSizing: "border-box",
                          display: "flex",
                          flexDirection: "column",
                          minWidth: 0,
                          flexShrink: 0,
...
                    >
                      <ProductCardSizeCompact
                        input={{ "product": product }}
                        callbacks={{
                          onAdd: async (next) => {
                            cartStore.set(next);
                          },
                        }}
                        events={
                          {
                            opened: latestHandler(
                              latestHandlers,
                              `Home: element productItem: events.opened/${product.id}`,
                              async (event: { productId: string }) => {
                                let error: DslErrorView<any> | null = null;
                                try {
                                  nav.open({
                                    screen: DslScreenKitWebScreenKit.Product,
                                    input: { "productId": event.productId },
                                    callbacks: {},
                                    presentation: "push",
                                    transition: {
                                      kind: "slideLeft",
                                      duration: 300,
                                      curve: "easeInAndOut",
                                    },
                                  });
                                } catch (x1) {
                                  if (error === null) {
                                    error = catchError(x1, "Home: element productItem: events.opened", "route 0");
...
                              },
                            ),
                          }
                        }
                        slots={
                          {
                            action: (
                              <Host
                                id={"productAdd"}
                                style={
...
                                    position: "relative",
                                    boxSizing: "border-box",
                                    display: "flex",
                                    flexDirection: "column",
                                    minWidth: 0,
                                    flexShrink: 0,
...
                              >
                                <Button
                                  text={"Add"}
                                  textStyle={
                                    {
                                      fontFamily: "Nunito",
                                      fontSize: "16px",
                                      fontWeight: 600,
                                      fontStyle: "normal",
                                      letterSpacing: "0px",
                                      lineHeight: 1.2,
                                      color: "var(--sk-color-info)",
                                    }
                                  }
                                  ownLabelColor={false}
                                  icon={null}
                                  iconPosition={"start"}
                                  iconSpacing={8}
                                  variant={"tonal"}
                                  decorated={false}
                                  padding={
                                    {
                                      paddingTop: "0px",
                                      paddingRight: "0px",
                                      paddingBottom: "0px",
                                      paddingLeft: "0px",
                                    }
                                  }
                                  elevation={0}
                                  disabled={false}
                                  loading={false}
                                  loadingIndicatorSize={16}
                                  loadingIndicatorThickness={2}
                                  disabledStyle={null}
                                  hoverStyle={null}
                                  shadowColor={null}
                                />
                              </Host>
                            ),
                          }
...
                      />
                    </Host>,
                  ])
...
              </ListView>
            </Host>
            <Host
              id={"insights"}
              style={
...
                  position: "relative",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
                  alignSelf: "stretch",
                  height: "360px",
...
              <TabBar
                tabs={
                  [
                    { label: "Prices", icon: { set: "material", name: "show_chart" } },
                    { label: "Calendar", icon: { set: "material", name: "event" } },
                    { label: "Codes", icon: null },
                  ]
                }
                initialIndex={0}
                position={"top"}
                scrollable={false}
                alignment={"fill"}
                margin={{ marginTop: "0px", marginRight: "0px", marginBottom: "0px", marginLeft: "0px" }}
                allowSwipe={true}
                keepAlive={false}
                tabStyle={"indicator"}
                selectedColor={"var(--sk-color-primary)"}
                ownSelectedColor={false}
                unselectedColor={"var(--sk-color-secondaryText)"}
                labelPadding={
...
                    paddingTop: "0px",
                    paddingRight: "0px",
                    paddingBottom: "0px",
                    paddingLeft: "0px",
...
                labelStyle={
                  {
                    fontFamily: "Nunito Sans",
                    fontSize: "14px",
                    fontWeight: 400,
                    fontStyle: "normal",
                    letterSpacing: "0px",
                    lineHeight: 1.5,
                    color: "var(--sk-color-primaryText)",
...
                }
                unselectedLabelStyle={null}
                indicatorColor={"var(--sk-color-primary)"}
                indicatorWeight={3}
                iconSize={24}
                tabMinHeight={46}
                button={
                  {
                    fillColor: "var(--sk-color-primary)",
                    idleFillColor: "var(--sk-color-secondaryBackground)",
                    borderColor: "var(--sk-color-primary)",
                    idleBorderColor: "var(--sk-color-alternate)",
                    dividerColor: "var(--sk-color-alternate)",
                    borderWidth: 1,
                    elevation: 0,
                    radius: {},
                    margin: {},
                  }
                }
              >
                <Host
                  id={"priceChart"}
                  style={
...
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      flexShrink: 0,
...
                >
                  <Chart
                    kind={"bar"}
                    series={
                      [
                        {
                          legend: "Prices",
                          points: (state.items).map((item, index) => ({
                            label: chartLabel(item.name),
                            value: chartValue(item.price),
                          })),
                          fills: { backgroundColor: "var(--sk-color-primary)" },
                          stroke: null,
                          barFills: { backgroundColor: "var(--sk-color-primary)" },
                          swatch: { backgroundColor: "var(--sk-color-primary)" },
                          dot: { backgroundColor: "var(--sk-color-primary)" },
                          curved: false,
                          monotone: false,
                          showDots: false,
                          dotSize: 6,
                          markers: [],
                        },
                      ]
                    }
                    fills={{}}
                    showGrid={true}
                    plotStroke={null}
                    showTooltip={true}
                    tooltipBackgroundColor={"var(--sk-color-secondaryBackground)"}
                    tooltipDecoration={null}
                    tooltipTextStyle={
                      {
...
                      }
...
                    tooltipText={"{label}: {values}"}
                    tooltipValueSeparator={" · "}
                    tooltipPadding={{ padding: '4px 8px' }}
                    xAxis={
                      {
                        showLabels: true,
                        labelStyle: {
                          fontFamily: "Nunito Sans",
                          fontSize: "12px",
                          fontWeight: 400,
                          fontStyle: "normal",
                          letterSpacing: "0px",
                          lineHeight: 1.5,
                          color: "var(--sk-color-primaryText)",
                        },
                        labelFormat: null,
                        min: null,
                        max: null,
                        gridColor: "rgba(128,128,128,0.35)",
                        gridWeight: 1,
                        line: null,
                      }
                    }
                    yAxis={
                      {
                        showLabels: true,
                        labelStyle: {
                          fontFamily: "Nunito Sans",
                          fontSize: "12px",
                          fontWeight: 400,
                          fontStyle: "normal",
                          letterSpacing: "0px",
                          lineHeight: 1.5,
                          color: "var(--sk-color-primaryText)",
                        },
                        labelFormat: null,
                        min: null,
                        max: null,
                        gridColor: "rgba(128,128,128,0.35)",
                        gridWeight: 1,
                        line: null,
                      }
                    }
                    targets={[]}
                    legend={null}
                    bar={{ barWidth: 8, groupSpacing: 16, barSpacing: 4, stacked: false, radius: 0 }}
                    pie={
                      {
                        radius: 100,
                        hole: 0,
                        spacing: 0,
                        startAngle: 0,
                        labelPosition: 0.5,
                        sectionPaints: [
                          { backgroundColor: "var(--sk-color-primary)" },
                          { backgroundColor: "var(--sk-color-secondary)" },
                          { backgroundColor: "var(--sk-color-tertiary)" },
                          { backgroundColor: "var(--sk-color-accent1)" },
                          { backgroundColor: "var(--sk-color-accent2)" },
                          { backgroundColor: "var(--sk-color-accent3)" },
                          { backgroundColor: "var(--sk-color-accent4)" },
                        ],
                        sectionStroke: null,
                        holePaint: null,
                        centerText: null,
                        centerTextStyle: {
                          fontFamily: "Nunito",
                          fontSize: "20px",
                          fontWeight: 600,
                          fontStyle: "normal",
                          letterSpacing: "0px",
                          lineHeight: 1.2,
                          color: "var(--sk-color-primaryText)",
                        },
                        sectionLabel: "none",
                        sectionLabelStyle: {
                          fontFamily: "Nunito Sans",
                          fontSize: "12px",
                          fontWeight: 400,
                          fontStyle: "normal",
                          letterSpacing: "0px",
                          lineHeight: 1.5,
                          color: "var(--sk-color-primaryText)",
                        },
                        sectionLabelFormat: null,
                      }
                    }
                    reveal={null}
                  />
                </Host>
                <Host
                  id={"deliveryCalendar"}
                  style={
...
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      flexShrink: 0,
...
                >
                  <Calendar
                    range={false}
                    material={false}
                    initialDate={"2026-01-15"}
                    initialRangeStart={null}
                    initialRangeEnd={null}
                    minDate={null}
                    maxDate={null}
                    color={"var(--sk-color-primary)"}
                    iconColor={"var(--sk-color-primaryText)"}
                    weekView={false}
                    startOnMonday={false}
                    rowHeight={48}
                    dropdown={false}
                    monthsShown={1}
                    cellRadius={8}
                    showOutsideDays={true}
                    fixedWeeks={false}
                    showWeekNumbers={false}
                    showNavigation={true}
                    markedDates={null}
                    marker={"none"}
                    markerColor={"var(--sk-color-primary)"}
                    markerCheckColor={"#FFFFFF"}
                    rangeColor={null}
                    todayBorderWidth={1}
                    previousIcon={null}
                    nextIcon={null}
                    previousLabel={null}
                    nextLabel={null}
                    headerDecoration={{}}
                    titleStyle={
                      {
...
                        fontSize: "18px",
...
                      }
                    }
                    dayOfWeekStyle={
                      {
...
                      }
...
                    dateStyle={
                      {
                        fontFamily: "Nunito Sans",
                        fontSize: "14px",
                        fontWeight: 400,
                        fontStyle: "normal",
                        letterSpacing: "0px",
                        lineHeight: 1.5,
                        color: "var(--sk-color-primaryText)",
                      }
...
                    selectedDateStyle={
                      {
                        fontFamily: "Nunito Sans",
                        fontSize: "14px",
                        fontWeight: 400,
                        fontStyle: "normal",
                        letterSpacing: "0px",
                        lineHeight: 1.5,
                        color: "var(--sk-color-primaryText)",
                      }
...
                    rangeStyle={
                      {
                        fontFamily: "Nunito Sans",
                        fontSize: "14px",
                        fontWeight: 400,
                        fontStyle: "normal",
                        letterSpacing: "0px",
                        lineHeight: 1.5,
                        color: "var(--sk-color-primaryText)",
                      }
...
                    todayStyle={
...
                        fontFamily: "Nunito Sans",
                        fontSize: "14px",
                        fontWeight: 400,
                        fontStyle: "normal",
                        letterSpacing: "0px",
                        lineHeight: 1.5,
                        color: "var(--sk-color-primaryText)",
...
                    markedDateStyle={
                      {
                        fontFamily: "Nunito Sans",
                        fontSize: "14px",
                        fontWeight: 400,
                        fontStyle: "normal",
                        letterSpacing: "0px",
                        lineHeight: 1.5,
                        color: "var(--sk-color-primaryText)",
...
                    }
                    inactiveDateStyle={
...
                        fontFamily: "Nunito Sans",
                        fontSize: "14px",
                        fontWeight: 400,
                        fontStyle: "normal",
                        letterSpacing: "0px",
                        lineHeight: 1.5,
                        color: "var(--sk-color-primaryText)",
...
                    pastDateStyle={null}
                    weekendStyle={null}
                    weekendDayOfWeekStyle={null}
                  />
                </Host>
                <Host
                  id={"codes"}
                  style={
                    {
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      flexShrink: 1,
                      flexGrow: 1,
                      minHeight: 0,
                    }
                  }
                >
                  <Column
                    mainAxisAlignment={"start"}
                    crossAxisAlignment={"center"}
                    spacing={8}
                    startSpacing={0}
                    endSpacing={0}
                    scrollable={false}
                    reverseZIndex={false}
...
                    <Host
                      id={"shopCode"}
                      style={
...
                          position: "relative",
                          boxSizing: "border-box",
                          display: "flex",
                          flexDirection: "column",
                          minWidth: 0,
                          flexShrink: 0,
...
                    >
                      <Barcode
                        kind={"qrCode"}
                        value={"https://primegraph.ai"}
                        foregroundColor={"var(--sk-color-primaryText)"}
                        backgroundColor={"var(--sk-color-secondaryBackground)"}
                        showText={true}
                        textStyle={
                          {
                            fontFamily: "Nunito Sans",
                            fontSize: "12px",
                            fontWeight: 400,
...
                            lineHeight: 1.5,
...
                          }
                        }
                      />
                    </Host>
                    <Host
                      id={"guideIntro"}
                      style={
                        {
                          position: "relative",
                          boxSizing: "border-box",
                          display: "flex",
                          flexDirection: "column",
                          minWidth: 0,
                          flexShrink: 0,
                        }
                      }
                    >
                      <Markdown
                        data={"# Guide\n\nRead the **shop guide** below."}
                        selectable={false}
                        textStyle={
                          {
...
                            fontSize: "14px",
...
                            color: "var(--sk-color-primaryText)",
                          }
...
                        linkColor={"var(--sk-color-primary)"}
                        headings={
                          {
                            h1: {
                              fontFamily: "Nunito",
                              fontSize: "28px",
                              fontWeight: 600,
                              fontStyle: "normal",
                              letterSpacing: "0px",
                              lineHeight: 1.2,
                              color: "var(--sk-color-primaryText)",
                            },
                            h2: {
                              fontFamily: "Nunito",
                              fontSize: "24px",
                              fontWeight: 600,
                              fontStyle: "normal",
                              letterSpacing: "0px",
                              lineHeight: 1.2,
                              color: "var(--sk-color-primaryText)",
                            },
                            h3: {
                              fontFamily: "Nunito",
                              fontSize: "20px",
                              fontWeight: 600,
                              fontStyle: "normal",
                              letterSpacing: "0px",
                              lineHeight: 1.2,
                              color: "var(--sk-color-primaryText)",
                            },
                            h4: {
                              fontFamily: "Nunito",
                              fontSize: "18px",
                              fontWeight: 600,
                              fontStyle: "normal",
                              letterSpacing: "0px",
                              lineHeight: 1.2,
                              color: "var(--sk-color-primaryText)",
                            },
                            h5: {
                              fontFamily: "Nunito",
                              fontSize: "16px",
                              fontWeight: 600,
                              fontStyle: "normal",
                              letterSpacing: "0px",
                              lineHeight: 1.2,
                              color: "var(--sk-color-primaryText)",
                            },
                            h6: {
                              fontFamily: "Nunito Sans",
                              fontSize: "16px",
                              fontWeight: 400,
                              fontStyle: "normal",
                              letterSpacing: "0px",
                              lineHeight: 1.5,
                              color: "var(--sk-color-secondaryText)",
                            },
                          }
                        }
                        quoteBarColor={null}
                        quoteBarWidth={3}
                        ruleColor={null}
                        ruleThickness={1}
                        codeBackgroundColor={null}
                        codeTextStyle={null}
                        bulletText={"•"}
                        orderedMarkerText={"{number}."}
                      />
                    </Host>
                  </Column>
                </Host>
              </TabBar>
            </Host>
            <Host
              id={"guideCard"}
              style={
                {
                  position: "relative",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
                  boxShadow: "0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)",
                  backgroundColor: "var(--sk-color-secondaryBackground)",
                }
...
            >
              <Card>
                <Host
                  id={"guidePdf"}
                  style={
                    {
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      height: "320px",
                    }
...
                >
                  <PdfViewer source={x4} horizontalScroll={false} proxyUrl={null} initialPage={1} />
                </Host>
              </Card>
            </Host>
            <Host
              id={"storeMap"}
              style={
                {
                  position: "relative",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
                  height: "240px",
...
            >
              <MapElement
                location={{ lat: 52.37, lng: 4.89 }}
                zoom={12}
                mapType={"roadmap"}
                markers={null}
                markerColor={"var(--sk-color-primary)"}
                markerIcon={null}
                centerOnMarkerTap={true}
                interactive={true}
                zoomEnabled={true}
                showZoomButtons={true}
                gesturePreference={false}
                showUserLocation={false}
                showCompass={false}
                showToolbar={false}
                showTraffic={false}
                markerGlyphColor={"#FFFFFF"}
                userLocationColor={"#4285F4"}
                userLocationSize={16}
                userLocationRingColor={"#FFFFFF"}
                userLocationRingWidth={2}
                userLocationShadowColor={"#00000033"}
                markerIconSize={32}
              />
            </Host>
            <Host
              id={"signature"}
              style={
                {
                  position: "relative",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
                  alignSelf: "stretch",
                  minHeight: 0,
                  height: "160px",
                }
...
            >
              <DrawingPad
                penColor={"#14181B"}
                penStrokeWidth={3}
                backgroundColor={"var(--sk-color-secondaryBackground)"}
              />
            </Host>
            <Host
              id={"basketSummary"}
              style={
                {
                  position: "relative",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
                }
...
            >
              <ConditionalBuilder
                branches={
                  [
                    {
                      when: cartStore.value.count > 0,
                      child: (
                        <Host
                          id={"basketFilled"}
...
                              position: "relative",
                              boxSizing: "border-box",
                              display: "flex",
                              flexDirection: "column",
                              minWidth: 0,
...
                        >
                          <TextElement
                            text={String(cartStore.value.count) + " items in the basket"}
                            style={
                              {
                                fontFamily: "Nunito Sans",
                                fontSize: "14px",
                                fontWeight: 400,
                                fontStyle: "normal",
                                letterSpacing: "0px",
                                lineHeight: 1.5,
                                color: "var(--sk-color-primaryText)",
                              }
                            }
                            paragraphSpacing={0}
                            maxLines={null}
                            overflow={"clip"}
                            softWrap={true}
                            autoSize={false}
                            minFontSize={null}
                            maxCharacters={null}
                            selectable={false}
                            numberFormat={null}
                            dateFormat={null}
                            gradient={null}
                            transition={null}
                            verticalAlign={"top"}
                          />
                        </Host>
                      ),
                    },
                    {
                      when: true,
                      child: (
                        <Host
                          id={"basketEmpty"}
...
                              position: "relative",
                              boxSizing: "border-box",
                              display: "flex",
                              flexDirection: "column",
                              minWidth: 0,
...
                        >
                          <TextElement
                            text={"The basket is empty"}
                            style={
                              {
                                fontFamily: "Nunito Sans",
                                fontSize: "14px",
                                fontWeight: 400,
                                fontStyle: "normal",
                                letterSpacing: "0px",
                                lineHeight: 1.5,
                                color: "var(--sk-color-primaryText)",
                              }
                            }
                            paragraphSpacing={0}
                            maxLines={null}
                            overflow={"clip"}
                            softWrap={true}
                            autoSize={false}
                            minFontSize={null}
                            maxCharacters={null}
                            selectable={false}
                            numberFormat={null}
                            dateFormat={null}
                            gradient={null}
                            transition={null}
                            verticalAlign={"top"}
                          />
                        </Host>
                      ),
                    },
                  ]
                }
              />
            </Host>
            <Host
              id={"toneChip"}
              style={
                {
                  position: "relative",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
                  alignSelf: "stretch",
                  contain: "inline-size",
                }
...
            >
              <ToneChip
                input={{ tone: "accent", paddingTop: 6 }}
                callbacks={{}}
                events={{}}
                rootHost={{ width: "fill" }}
              />
            </Host>
            <Host
              id={"rating"}
              style={
                {
                  position: "relative",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
                }
...
            >
              <RatingBadge input={undefined} callbacks={{}} events={{}} />
            </Host>
            <Host
              id={"actions"}
              style={
                {
                  position: "relative",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
                  alignSelf: "stretch",
                }
...
              <Row
                mainAxisAlignment={"start"}
                crossAxisAlignment={"center"}
                spacing={8}
                startSpacing={0}
                endSpacing={0}
                scrollable={false}
                reverseZIndex={false}
                wrap={true}
                runSpacing={8}
                runAlignment={"start"}
              >
                <Host
                  id={"refresh"}
                  style={
                    {
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      flexShrink: 0,
                    }
...
                  events={
                    {
                      tap: latestHandler(
                        latestHandlers,
                        "Home: element refresh: events.tap",
                        async () => {
                          let state: State = liveState.get();
                          const setState = (next: State | ((prev: State) => State)): void => {
                            state = typeof next === 'function' ? next(state) : next;
                            liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
...
                          let error: DslErrorView<any> | null = null;
                          let result = DslScreenKitWebLogicFrontend.LoadHome.zeroOutput();
                          try {
                            const x1: Parameters<typeof DslScreenKitWebLogicFrontend.LoadHome>[0] = {
                              "userId": state.userId,
                            };
                            result = await DslScreenKitWebLogicFrontend.LoadHome(x1, {
                              setItems: async (next) => {
                                setState(next);
                              },
                              setCart: async (next) => {
                                cartStore.set(next);
                              },
                            });
                          } catch (x2) {
                            if (error === null) {
                              error = catchError(x2, "Home: element refresh: events.tap", "logic");
                            }
...
                          try {
                            setState((prev) => ({ ...prev, showSnack: true }));
                          } catch (x3) {
                            if (error === null) {
                              error = catchError(x3, "Home: element refresh: events.tap", "assign showSnack");
                            }
...
                          animations.restart("favIcon", "pop");
                          let x4 = false;
                          try {
                            x4 = result.isGuest;
                          } catch (x5) {
                            if (error === null) {
                              error = catchError(x5, "Home: element refresh: events.tap", "route 0 when");
                            }
...
                          if (x4) {
                            try {
                              nav.open({
                                screen: DslScreenKitWebScreenKit.Login,
                                input: undefined,
                                callbacks: {},
                                presentation: "replace",
                                transition: {
                                  kind: "fade",
                                  duration: 250,
                                  curve: "easeOut",
                                },
                              });
                            } catch (x6) {
                              if (error === null) {
                                error = catchError(x6, "Home: element refresh: events.tap", "route 0");
                              }
                            }
                            return;
                          }
                        },
                      ),
                    }
                  }
                >
                  <Button
                    text={"Refresh"}
                    textStyle={
                      {
                        fontFamily: "Nunito",
                        fontSize: "16px",
                        fontWeight: 600,
                        fontStyle: "normal",
                        letterSpacing: "0px",
                        lineHeight: 1.2,
                        color: "var(--sk-color-info)",
                      }
                    }
                    ownLabelColor={false}
                    icon={{ icon: { set: "material", name: "refresh" }, size: 24, color: null }}
                    iconPosition={"start"}
                    iconSpacing={8}
                    variant={"filled"}
                    decorated={false}
                    padding={
                      {
                        paddingTop: "0px",
                        paddingRight: "0px",
                        paddingBottom: "0px",
                        paddingLeft: "0px",
                      }
                    }
                    elevation={0}
                    disabled={false}
                    loading={false}
                    loadingIndicatorSize={16}
                    loadingIndicatorThickness={2}
                    disabledStyle={null}
                    hoverStyle={null}
                    shadowColor={null}
                  />
                </Host>
                <Host
                  id={"openFilters"}
                  style={
                    {
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      flexShrink: 0,
                    }
                  }
                  events={
                    {
                      tap: latestHandler(
                        latestHandlers,
                        "Home: element openFilters: events.tap",
                        async () => {
                          let error: DslErrorView<any> | null = null;
...
                              screen: DslScreenKitWebScreenKit.Filters,
...
                              presentation: "modal",
...
                                kind: "platformDefault",
                                duration: 300,
                                curve: "easeInAndOut",
...
                          } catch (x1) {
...
                              error = catchError(x1, "Home: element openFilters: events.tap", "route 0");
...
                        },
                      ),
...
                >
                  <Button
                    text={"Filters"}
                    textStyle={
                      {
                        fontFamily: "Nunito",
                        fontSize: "16px",
                        fontWeight: 600,
                        fontStyle: "normal",
                        letterSpacing: "0px",
                        lineHeight: 1.2,
                        color: "var(--sk-color-info)",
                      }
                    }
                    ownLabelColor={false}
                    icon={null}
                    iconPosition={"start"}
                    iconSpacing={8}
                    variant={"outlined"}
                    decorated={false}
                    padding={
                      {
                        paddingTop: "0px",
                        paddingRight: "0px",
                        paddingBottom: "0px",
                        paddingLeft: "0px",
                      }
                    }
                    elevation={0}
                    disabled={false}
                    loading={false}
                    loadingIndicatorSize={16}
                    loadingIndicatorThickness={2}
                    disabledStyle={null}
                    hoverStyle={null}
                    shadowColor={null}
                  />
                </Host>
                <Host
                  id={"openBasket"}
                  style={
...
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      flexShrink: 0,
...
                  events={
...
                      tap: latestHandler(
                        latestHandlers,
                        "Home: element openBasket: events.tap",
                        async () => {
                          let error: DslErrorView<any> | null = null;
                          try {
                            nav.open({
                              screen: DslScreenKitWebScreenKit.Basket,
                              input: undefined,
                              callbacks: {},
                              presentation: "sheet",
                              transition: {
                                kind: "slideUp",
                                duration: 300,
                                curve: "easeOut",
                              },
                            });
                          } catch (x1) {
                            if (error === null) {
                              error = catchError(x1, "Home: element openBasket: events.tap", "route 0");
                            }
                          }
                        },
                      ),
...
                >
                  <Button
                    text={"Basket"}
                    textStyle={
                      {
                        fontFamily: "Nunito",
                        fontSize: "16px",
                        fontWeight: 600,
                        fontStyle: "normal",
                        letterSpacing: "0px",
                        lineHeight: 1.2,
                        color: "var(--sk-color-info)",
                      }
                    }
                    ownLabelColor={false}
                    icon={null}
                    iconPosition={"start"}
                    iconSpacing={8}
                    variant={"outlined"}
                    decorated={false}
                    padding={
                      {
                        paddingTop: "0px",
                        paddingRight: "0px",
                        paddingBottom: "0px",
                        paddingLeft: "0px",
                      }
                    }
                    elevation={0}
                    disabled={false}
                    loading={false}
                    loadingIndicatorSize={16}
                    loadingIndicatorThickness={2}
                    disabledStyle={null}
                    hoverStyle={null}
                    shadowColor={null}
                  />
                </Host>
                <Host
                  id={"leave"}
                  style={
...
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      flexShrink: 0,
...
                  events={
...
                      tap: latestHandler(
                        latestHandlers,
                        "Home: element leave: events.tap",
                        async () => {
                          let error: DslErrorView<any> | null = null;
                          try {
                            nav.open({
                              screen: DslScreenKitWebScreenKit.ConfirmLeave,
                              input: {
                                message: "Leave the shop?",
                              },
                              callbacks: {},
                              presentation: "dialog",
                              transition: {
                                kind: "scale",
                                duration: 200,
                                curve: "easeOutBack",
                              },
                            });
                          } catch (x1) {
                            if (error === null) {
                              error = catchError(x1, "Home: element leave: events.tap", "route 0");
                            }
                          }
                        },
                      ),
...
                >
                  <Button
                    text={"Leave"}
                    textStyle={
                      {
                        fontFamily: "Nunito",
                        fontSize: "16px",
                        fontWeight: 600,
                        fontStyle: "normal",
                        letterSpacing: "0px",
                        lineHeight: 1.2,
                        color: "var(--sk-color-info)",
                      }
                    }
                    ownLabelColor={false}
                    icon={null}
                    iconPosition={"start"}
                    iconSpacing={8}
                    variant={"text"}
                    decorated={false}
                    padding={
                      {
                        paddingTop: "0px",
                        paddingRight: "0px",
                        paddingBottom: "0px",
                        paddingLeft: "0px",
                      }
                    }
                    elevation={0}
                    disabled={false}
                    loading={false}
                    loadingIndicatorSize={16}
                    loadingIndicatorThickness={2}
                    disabledStyle={null}
                    hoverStyle={null}
                    shadowColor={null}
                  />
                </Host>
                <Host
                  id={"pay"}
                  style={
...
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      flexShrink: 0,
...
                  events={
...
                      tap: latestHandler(
                        latestHandlers,
                        "Home: element pay: events.tap",
                        async () => {
                          let error: DslErrorView<any> | null = null;
                          let result = DslScreenKitWebLogicFrontend.Checkout.zeroOutput();
                          try {
                            const x1: Parameters<typeof DslScreenKitWebLogicFrontend.Checkout>[0] = {
                              "productIds": cartStore.value.productIds,
                            };
                            result = await DslScreenKitWebLogicFrontend.Checkout(x1);
                          } catch (x2) {
                            if (error === null) {
                              error = catchError(x2, "Home: element pay: events.tap", "logic");
                            }
                          }
                          let x3 = false;
                          try {
                            x3 = result.orderId !== "";
                          } catch (x4) {
                            if (error === null) {
                              error = catchError(x4, "Home: element pay: events.tap", "route 0 when");
                            }
                          }
                          if (x3) {
                            try {
                              nav.open({
                                screen: DslScreenKitWebScreenKit.Receipt,
                                input: { "orderId": result.orderId },
                                callbacks: {},
                                presentation: "push",
                                transition: {
                                  kind: "platformDefault",
                                  duration: 300,
                                  curve: "easeInAndOut",
                                },
                              });
                            } catch (x5) {
                              if (error === null) {
                                error = catchError(x5, "Home: element pay: events.tap", "route 0");
                              }
                            }
                            return;
                          }
                          try {
                            nav.open({
                              screen: DslScreenKitWebScreenKit.Checkout,
                              input: { "total": cartStore.value.count },
                              callbacks: {},
                              presentation: "push",
                              transition: {
                                kind: "platformDefault",
                                duration: 300,
                                curve: "easeInAndOut",
                              },
                            });
                          } catch (x6) {
                            if (error === null) {
                              error = catchError(x6, "Home: element pay: events.tap", "route 1");
                            }
                          }
                        },
                      ),
...
                >
                  <Button
                    text={"Checkout"}
                    textStyle={
                      {
                        fontFamily: "Nunito",
                        fontSize: "16px",
                        fontWeight: 600,
                        fontStyle: "normal",
                        letterSpacing: "0px",
                        lineHeight: 1.2,
                        color: "var(--sk-color-info)",
                      }
                    }
                    ownLabelColor={false}
                    icon={null}
                    iconPosition={"start"}
                    iconSpacing={8}
                    variant={"elevated"}
                    decorated={false}
                    padding={
                      {
                        paddingTop: "0px",
                        paddingRight: "0px",
                        paddingBottom: "0px",
                        paddingLeft: "0px",
                      }
                    }
                    elevation={0}
                    disabled={false}
                    loading={false}
                    loadingIndicatorSize={16}
                    loadingIndicatorThickness={2}
                    disabledStyle={null}
                    hoverStyle={null}
                    shadowColor={null}
                  />
                </Host>
                <Host
                  id={"openSettings"}
                  style={
...
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      flexShrink: 0,
...
                  events={
                    {
                      tap: latestHandler(
                        latestHandlers,
                        "Home: element openSettings: events.tap",
                        async () => {
                          let error: DslErrorView<any> | null = null;
...
                              screen: DslScreenKitWebScreenKit.Settings,
                              input: undefined,
...
                                kind: "slideLeft",
...
                          } catch (x1) {
...
                              error = catchError(x1, "Home: element openSettings: events.tap", "route 0");
...
                        },
                      ),
                    }
                  }
                >
                  <Button
                    text={"Settings"}
                    textStyle={
                      {
                        fontFamily: "Nunito",
                        fontSize: "16px",
                        fontWeight: 600,
                        fontStyle: "normal",
                        letterSpacing: "0px",
                        lineHeight: 1.2,
                        color: "var(--sk-color-info)",
                      }
                    }
                    ownLabelColor={false}
                    icon={null}
                    iconPosition={"start"}
                    iconSpacing={8}
                    variant={"text"}
                    decorated={false}
                    padding={
                      {
                        paddingTop: "0px",
                        paddingRight: "0px",
                        paddingBottom: "0px",
                        paddingLeft: "0px",
                      }
                    }
                    elevation={0}
                    disabled={false}
                    loading={false}
                    loadingIndicatorSize={16}
                    loadingIndicatorThickness={2}
                    disabledStyle={null}
                    hoverStyle={null}
                    shadowColor={null}
                  />
                </Host>
                <Host
                  id={"help"}
                  style={
                    {
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      flexShrink: 0,
                    }
                  }
                  events={
                    {
                      tap: latestHandler(
                        latestHandlers,
                        "Home: element help: events.tap",
                        async () => {
                          let error: DslErrorView<any> | null = null;
                          try {
                            nav.openUrl("https://primegraph.ai/help", "external");
                          } catch (x1) {
                            if (error === null) {
                              error = catchError(x1, "Home: element help: events.tap", "route 0");
                            }
...
                        },
                      ),
                    }
...
                >
                  <Button
                    text={"Help"}
                    textStyle={
                      {
                        fontFamily: "Nunito",
                        fontSize: "16px",
                        fontWeight: 600,
                        fontStyle: "normal",
                        letterSpacing: "0px",
                        lineHeight: 1.2,
                        color: "var(--sk-color-info)",
                      }
                    }
                    ownLabelColor={false}
                    icon={null}
                    iconPosition={"start"}
                    iconSpacing={8}
                    variant={"text"}
                    decorated={false}
                    padding={
                      {
                        paddingTop: "0px",
                        paddingRight: "0px",
                        paddingBottom: "0px",
                        paddingLeft: "0px",
                      }
                    }
                    elevation={0}
                    disabled={false}
                    loading={false}
                    loadingIndicatorSize={16}
                    loadingIndicatorThickness={2}
                    disabledStyle={null}
                    hoverStyle={null}
                    shadowColor={null}
                  />
                </Host>
                <Host
                  id={"info"}
                  style={
...
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      flexShrink: 0,
...
                  events={
...
                      tap: latestHandler(
                        latestHandlers,
                        "Home: element info: events.tap",
                        async () => {
                          let state: State = liveState.get();
                          const setState = (next: State | ((prev: State) => State)): void => {
                            state = typeof next === 'function' ? next(state) : next;
                            liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                          };
                          let error: DslErrorView<any> | null = null;
                          try {
                            setState((prev) => ({ ...prev, showDialog: true }));
                          } catch (x1) {
                            if (error === null) {
                              error = catchError(x1, "Home: element info: events.tap", "assign showDialog");
                            }
                          }
                        },
                      ),
...
                >
                  <Button
                    text={"Info"}
                    textStyle={
                      {
                        fontFamily: "Nunito",
                        fontSize: "16px",
                        fontWeight: 600,
                        fontStyle: "normal",
                        letterSpacing: "0px",
                        lineHeight: 1.2,
                        color: "var(--sk-color-info)",
                      }
                    }
                    ownLabelColor={false}
                    icon={null}
                    iconPosition={"start"}
                    iconSpacing={8}
                    variant={"tonal"}
                    decorated={false}
                    padding={
                      {
                        paddingTop: "0px",
                        paddingRight: "0px",
                        paddingBottom: "0px",
                        paddingLeft: "0px",
                      }
                    }
                    elevation={0}
                    disabled={false}
                    loading={false}
                    loadingIndicatorSize={16}
                    loadingIndicatorThickness={2}
                    disabledStyle={null}
                    hoverStyle={null}
                    shadowColor={null}
                  />
                </Host>
              </Row>
            </Host>
            <Host
              id={"infoDialog"}
              style={
                {
                  position: pick({ "true": "fixed", "false": "relative" }, String(state.showDialog)),
                  boxSizing: "border-box",
                  display: pick({ "true": "flex", "false": "none" }, String(state.showDialog)),
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
                  top: pick({ "true": 0, "false": undefined }, String(state.showDialog)),
                  right: pick({ "true": 0, "false": undefined }, String(state.showDialog)),
                  bottom: pick({ "true": 0, "false": undefined }, String(state.showDialog)),
                  left: pick({ "true": 0, "false": undefined }, String(state.showDialog)),
                  zIndex: pick({ "true": 50, "false": undefined }, String(state.showDialog)),
                  pointerEvents: pick({ "true": "none", "false": undefined }, String(state.showDialog)),
                }
              }
            >
              <Dialog
                kind={"informational"}
                title={"Heads up"}
                message={"Your basket is kept on this device."}
                confirmText={null}
                dismissText={null}
                width={null}
                height={null}
                backgroundColor={"var(--sk-color-secondaryBackground)"}
                barrierColor={"#00000080"}
                modal={true}
                dismissible={true}
                placement={
...
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
...
                radius={
...
                    borderTopLeftRadius: "0px",
                    borderTopRightRadius: "0px",
                    borderBottomRightRadius: "0px",
                    borderBottomLeftRadius: "0px",
...
                elevation={6}
                shadowColor={null}
                titleStyle={
                  {
                    fontFamily: "Nunito",
                    fontSize: "24px",
                    fontWeight: 600,
                    fontStyle: "normal",
                    letterSpacing: "0px",
                    lineHeight: 1.2,
                    color: "var(--sk-color-primaryText)",
...
                }
                messageStyle={
                  {
                    fontFamily: "Nunito Sans",
                    fontSize: "14px",
                    fontWeight: 400,
                    fontStyle: "normal",
                    letterSpacing: "0px",
                    lineHeight: 1.5,
                    color: "var(--sk-color-secondaryText)",
...
                }
                buttonStyle={
...
                    fontFamily: "Nunito Sans",
                    fontSize: "16px",
                    fontWeight: 400,
                    fontStyle: "normal",
                    letterSpacing: "0px",
                    lineHeight: 1.5,
                    color: "var(--sk-color-primary)",
...
                    dismiss: latestHandler(
...
                      "Home: element infoDialog: events.dismiss",
                      async (x2: unknown) => {
                        let state: State = liveState.get();
                        const setState = (next: State | ((prev: State) => State)): void => {
                          state = typeof next === 'function' ? next(state) : next;
                          liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                        };
...
                          runtime.validateSchema(Schemas.schemaOfSchema2, x2, 'event');
                        } catch (x3) {
                          if (error === null) {
                            error = catchError(x3, "Home: element infoDialog: events.dismiss", "seam");
                          }
                        }
                        try {
                          setState((prev) => ({ ...prev, showDialog: false }));
...
                            error = catchError(x1, "Home: element infoDialog: events.dismiss", "assign showDialog");
...
              />
            </Host>
            <Host
              id={"savedSnack"}
              style={
                {
                  position: pick({ "true": "fixed", "false": "relative" }, String(state.showSnack)),
                  boxSizing: "border-box",
                  display: pick({ "true": "flex", "false": "none" }, String(state.showSnack)),
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
                  top: pick({ "true": 0, "false": undefined }, String(state.showSnack)),
                  right: pick({ "true": 0, "false": undefined }, String(state.showSnack)),
                  bottom: pick({ "true": 0, "false": undefined }, String(state.showSnack)),
                  left: pick({ "true": 0, "false": undefined }, String(state.showSnack)),
                  zIndex: pick({ "true": 50, "false": undefined }, String(state.showSnack)),
                  pointerEvents: pick({ "true": "none", "false": undefined }, String(state.showSnack)),
                }
              }
            >
              <SnackBar
                open={state.showSnack}
                message={"Welcome back"}
                textStyle={
                  {
                    fontFamily: "Nunito Sans",
                    fontSize: "14px",
                    fontWeight: 400,
                    fontStyle: "normal",
                    letterSpacing: "0px",
                    lineHeight: 1.5,
                    color: "var(--sk-color-primaryText)",
...
                }
                actionLabel={null}
                actionStyle={
                  {
                    fontFamily: "Nunito Sans",
                    fontSize: "16px",
                    fontWeight: 400,
                    fontStyle: "normal",
                    letterSpacing: "0px",
                    lineHeight: 1.5,
                    color: "var(--sk-color-secondaryText)",
...
                }
                actionColor={"var(--sk-color-primary)"}
                duration={3000}
                backgroundColor={"var(--sk-color-secondaryBackground)"}
                showCloseIcon={false}
                closeColor={"var(--sk-color-secondaryText)"}
                closeIcon={{ icon: { set: "material", name: "close" }, size: 20, color: null }}
                closeButtonLabel={null}
                elevation={6}
                shadowColor={null}
                radius={
...
                    borderTopLeftRadius: "4px",
                    borderTopRightRadius: "4px",
                    borderBottomRightRadius: "4px",
                    borderBottomLeftRadius: "4px",
...
                    dismiss: latestHandler(
...
                      "Home: element savedSnack: events.dismiss",
                      async (x2: unknown) => {
...
                          runtime.validateSchema(Schemas.schemaOfSchema3, x2, 'event');
                        } catch (x3) {
                          if (error === null) {
                            error = catchError(x3, "Home: element savedSnack: events.dismiss", "seam");
                          }
                        }
                        try {
                          setState((prev) => ({ ...prev, showSnack: false }));
...
                            error = catchError(x1, "Home: element savedSnack: events.dismiss", "assign showSnack");
...
              />
            </Host>
            <Host
              id={"muiSection"}
              style={
...
                  position: "relative",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
...
            >
              <MuiStack
                direction="column"
                spacing="2"
                divider={(
                  <Host
                    id={"muiDivider"}
                    style={
                      {
                        position: "relative",
                        boxSizing: "border-box",
                        display: "flex",
                        flexDirection: "column",
                        minWidth: 0,
                        flexShrink: 0,
...
                    }
                  >
                    <MuiDivider />
                  </Host>
                )}
              >
...
                  id={"muiSearch"}
...
                  <MuiTextField
                    label="Search with MUI"
                    variant="outlined"
                    value={state.query}
                    onChange={((x5) => async (x6: { target: { value: Schemas.MuiTextFieldChangeEvent['value'] } }) => {
                      await x5(Schemas.MuiTextFieldChangeEventToJSON({ value: x6.target.value }));
                    })(latestHandler(
                      latestHandlers,
                      "Home: element muiSearch: events.change",
                      async (x2: unknown) => {
                        let state: State = liveState.get();
                        const setState = (next: State | ((prev: State) => State)): void => {
                          state = typeof next === 'function' ? next(state) : next;
                          liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                        };
                        let error: DslErrorView<any> | null = null;
                        let event = Schemas.zeroOfSchema1();
                        try {
                          event = Schemas.Schema1FromJSON(runtime.validateSchema(Schemas.schemaOfSchema1, x2, 'event'));
                        } catch (x3) {
                          if (error === null) {
                            error = catchError(x3, "Home: element muiSearch: events.change", "seam");
                          }
...
                        try {
                          setState((prev) => ({ ...prev, query: event.value }));
                        } catch (x1) {
                          if (error === null) {
                            error = catchError(x1, "Home: element muiSearch: events.change", "assign query");
                          }
...
                      },
                    ))}
                  />
                </Host>
                <Host
                  id={"muiCategory"}
                  style={
                    {
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      flexShrink: 0,
                    }
...
                >
                  <MuiAutocomplete
                    options={["all", "kitchen", "garden"]}
                    value={state.category}
                    renderInput={(x7) => <MuiTextField {...x7} />}
                    onChange={((x8) => async (x9: unknown, x10: Schemas.MuiAutocompleteChangeEvent['value'], x11: Schemas.MuiAutocompleteChangeEvent['reason']) => {
                      await x8(Schemas.MuiAutocompleteChangeEventToJSON({ value: x10, reason: x11 }));
                    })(latestHandler(
                      latestHandlers,
                      "Home: element muiCategory: events.change",
                      async (x2: unknown) => {
                        let state: State = liveState.get();
                        const setState = (next: State | ((prev: State) => State)): void => {
                          state = typeof next === 'function' ? next(state) : next;
                          liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                        };
                        let error: DslErrorView<any> | null = null;
                        let event = Schemas.zeroOfSchema4();
                        try {
                          event = Schemas.Schema4FromJSON(runtime.validateSchema(Schemas.schemaOfSchema4, x2, 'event'));
                        } catch (x3) {
                          if (error === null) {
                            error = catchError(x3, "Home: element muiCategory: events.change", "seam");
                          }
...
                        try {
                          setState((prev) => ({ ...prev, category: (event.value ?? "all") }));
                        } catch (x1) {
                          if (error === null) {
                            error = catchError(x1, "Home: element muiCategory: events.change", "assign category");
                          }
...
                      },
                    ))}
                  />
                </Host>
                <Host
                  id={"muiBasketCard"}
                  style={
                    {
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      flexShrink: 0,
                    }
...
                >
                  <MuiCard variant="outlined">
                    <Host
                      id={"muiBasketHeader"}
                      style={
                        {
                          position: "relative",
                          boxSizing: "border-box",
                          display: "flex",
                          flexDirection: "column",
                          minWidth: 0,
                          flexShrink: 0,
                        }
...
                    >
                      <MuiCardHeader
                        title="Basket"
                        subheader={String(cartStore.value.count) + " items"}
                        action={(
                          <Host
                            id={"muiBasketBadge"}
...
                                position: "relative",
                                boxSizing: "border-box",
                                display: "flex",
                                flexDirection: "column",
                                minWidth: 0,
                                flexShrink: 0,
...
                          >
                            <TextElement
                              text={String(cartStore.value.count)}
                              style={
                                {
                                  fontFamily: "Nunito Sans",
                                  fontSize: "14px",
                                  fontWeight: 400,
                                  fontStyle: "normal",
                                  letterSpacing: "0px",
                                  lineHeight: 1.5,
                                  color: "var(--sk-color-primaryText)",
                                }
                              }
                              paragraphSpacing={0}
                              maxLines={null}
                              overflow={"clip"}
                              softWrap={true}
                              autoSize={false}
                              minFontSize={null}
                              maxCharacters={null}
                              selectable={false}
                              numberFormat={null}
                              dateFormat={null}
                              gradient={null}
                              transition={null}
                              verticalAlign={"top"}
                            />
                          </Host>
                        )}
                        avatar={(
                          <Host
                            id={"muiBasketAvatar"}
                            style={
                              {
                                position: "relative",
                                boxSizing: "border-box",
                                display: "flex",
                                flexDirection: "column",
                                minWidth: 0,
                                flexShrink: 0,
                              }
...
                          >
                            <Icon icon={{ icon: { set: "material", name: "shopping_basket" }, size: 24, color: null }} />
                          </Host>
                        )}
                      />
                    </Host>
                  </MuiCard>
                </Host>
                <Host
                  id={"muiSave"}
                  style={
                    {
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      flexShrink: 0,
                    }
...
                  <MuiButton
                    variant="contained"
                    disabled={state.notify}
                    onClick={latestHandler(
                      latestHandlers,
                      "Home: element muiSave: events.click",
                      async () => {
                        let state: State = liveState.get();
                        const setState = (next: State | ((prev: State) => State)): void => {
                          state = typeof next === 'function' ? next(state) : next;
                          liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                        };
                        let error: DslErrorView<any> | null = null;
                        try {
                          setState((prev) => ({ ...prev, showSnack: true }));
                        } catch (x1) {
                          if (error === null) {
                            error = catchError(x1, "Home: element muiSave: events.click", "assign showSnack");
                          }
                        }
                      },
                    )}
...
                    <Host
                      id={"muiSaveLabel"}
...
                          position: "relative",
                          boxSizing: "border-box",
                          display: "flex",
                          flexDirection: "column",
                          minWidth: 0,
                          flexShrink: 0,
...
                    >
                      <TextElement
                        text={"Save preferences"}
                        style={
                          {
                            fontFamily: "Nunito Sans",
                            fontSize: "14px",
                            fontWeight: 400,
                            fontStyle: "normal",
                            letterSpacing: "0px",
                            lineHeight: 1.5,
                            color: "var(--sk-color-primaryText)",
                          }
                        }
                        paragraphSpacing={0}
                        maxLines={null}
                        overflow={"clip"}
                        softWrap={true}
                        autoSize={false}
                        minFontSize={null}
                        maxCharacters={null}
                        selectable={false}
                        numberFormat={null}
                        dateFormat={null}
                        gradient={null}
                        transition={null}
                        verticalAlign={"top"}
                      />
                    </Host>
                  </MuiButton>
                </Host>
              </MuiStack>
            </Host>
          </Column>
        </Host>
      </AnimationsProvider>
```
Imports: import { AnimationsProvider, useAnimations } from '../elements/animations.ts';; import { Column } from '../elements/Column.tsx';; import { Row } from '../elements/Row.tsx';; import { Image as ImageElement } from '../elements/Image.tsx';; import { default as x1 } from '../../../assets/Logo-6856ef8d.png?url';; import { Host } from '../elements/Host.tsx';; import { Text as TextElement } from '../elements/Text.tsx';; import { bandValue, pick } from '../elements/responsive.ts';; import { Icon } from '../elements/Icon.tsx';; import { Stack } from '../elements/Stack.tsx';; import { LottieAnimation } from '../elements/LottieAnimation.tsx';; import { default as x3 } from '../../../assets/Hero-16affadf.lottie?url';; import { TextField } from '../elements/TextField.tsx';; import { runtime } from '../../../runtime/index.ts';; import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { DropDown } from '../elements/DropDown.tsx';; import { Switch } from '../elements/Switch.tsx';; import { Slider } from '../elements/Slider.tsx';; import { ListView } from '../elements/ListView.tsx';; import { ProductCardSizeCompact } from '../components/ProductCardSizeCompact.tsx';; import { Button } from '../elements/Button.tsx';; import { TabBar } from '../elements/TabBar.tsx';; import { Chart, chartLabel, chartValue } from '../elements/Chart.tsx';; import { Calendar } from '../elements/Calendar.tsx';; import { Barcode } from '../elements/Barcode.tsx';; import { Markdown } from '../elements/Markdown.tsx';; import { Card } from '../elements/Card.tsx';; import { PdfViewer } from '../elements/PdfViewer.tsx';; import { default as x4 } from '../../../assets/Guide-6c308e65.pdf?url';; import { Map as MapElement } from '../elements/Map.tsx';; import { DrawingPad } from '../elements/DrawingPad.tsx';; import { ConditionalBuilder } from '../elements/ConditionalBuilder.tsx';; import { ToneChip } from '../components/ToneChip.tsx';; import { RatingBadge } from '../customComponents/RatingBadge.tsx';; import { Dialog } from '../elements/Dialog.tsx';; import { SnackBar } from '../elements/SnackBar.tsx';; import { Autocomplete as MuiAutocomplete, Button as MuiButton, Card as MuiCard, CardHeader as MuiCardHeader, Divider as MuiDivider, Stack as MuiStack, TextField as MuiTextField } from '@mui/material';; import * as DslScreenKitWebLogicFrontend from '../../../frontend/DslScreenKitWebLogicFrontend/index.ts';; import * as DslScreenKitWebScreenKit from '../app/screens.tsx';
Runtime helpers: validateSchema
##### screen.handler.animate (refresh.tap animate (dsl-screen-kit-ios))
DSL:
```
animate:
  - target: favIcon
    animation: pop
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/Screens/Screens.Home.swift
        @SwiftUI.State private var animations = AnimationRuns()
...
                                            animations.restart("favIcon", "pop")
...
            .environment(\.animationRuns, animations)
```
##### screen.handler.animate (refresh.tap animate (dsl-screen-kit-android))
DSL:
```
animate:
  - target: favIcon
    animation: pop
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
import androidx.compose.runtime.CompositionLocalProvider
...
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.LocalAnimations
...
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.rememberAnimations
...
        val animations = rememberAnimations()
...
            CompositionLocalProvider(LocalAnimations provides animations) {
                Host(
                    id = "homeRoot",
                    modifier = Modifier
                        .fillMaxWidth()
                        .fillMaxHeight(),
                    look = HostLook(
                        paddingTop = 16f,
                        paddingRight = 16f,
                        paddingBottom = 16f,
                        paddingLeft = 16f,
                    ),
...
                    Column(
                        mainAxisAlignment = "start",
                        crossAxisAlignment = "stretch",
                        spacing = when (band) {
                            ThemeBand.Mobile -> 16f
                            ThemeBand.Tablet -> 16f
                            ThemeBand.Wide -> 16f
                            else -> 24f
                        },
                        startSpacing = 0f,
                        endSpacing = 0f,
                        scrollable = true,
                        reverseZIndex = false,
...
                        Host(
                            id = "header",
                            modifier = Modifier
                                .fillMaxWidth()
                                .skHostAxes(SkHostAxes(fillWidth = true, hugHeight = true)),
...
                            Row(
                                mainAxisAlignment = "spaceBetween",
                                crossAxisAlignment = "center",
                                spacing = 8f,
                                startSpacing = 0f,
                                endSpacing = 0f,
                                scrollable = false,
                                reverseZIndex = false,
                                wrap = false,
                                runSpacing = 0f,
                                runAlignment = "start",
...
                                Host(
                                    id = "logo",
                                    modifier = Modifier
                                        .skHostAxes(SkHostAxes(hugWidth = true)),
                                    look =
                                        HostLook(width = SkSize.Px(40f), height = SkSize.Px(40f)),
                                ) {
                                    Image(
                                        source = SkImage.Asset("Logo-6856ef8d.png"),
                                        errorSource = null,
                                        fit = "contain",
                                        alignment = BiasAlignment(0f, 0f),
                                        fadeInDuration = 0f,
                                        cached = false,
                                        radius = SkCorners(0f, 0f, 0f, 0f),
                                        aspectRatio = null,
                                    )
                                }
                                Host(
                                    id = "brandTitle",
                                    modifier = Modifier
                                        .skFlex(1f, contentBasis = false),
                                ) {
                                    Text(
                                        text = "PrimeGraph Shop",
                                        style = when (band) {
                                            ThemeBand.Mobile -> SkTextStyle(
                                                    fontFamily = "KaTeX_Size3",
                                                    fontSize = 24f,
                                                    fontWeight = 400,
                                                    italic = false,
                                                    letterSpacing = 0.5f,
                                                    lineHeight = 1.2f,
                                                    color = parseColor(colors.brand),
                                                    textAlign = "start",
                                                    decoration = "none",
                                                    textCase = "original",
                                                )
                                            ThemeBand.Tablet -> SkTextStyle(
                                                    fontFamily = "KaTeX_Size3",
                                                    fontSize = 28f,
                                                    fontWeight = 400,
                                                    italic = false,
                                                    letterSpacing = 0.5f,
                                                    lineHeight = 1.2f,
                                                    color = parseColor(colors.brand),
                                                    textAlign = "start",
                                                    decoration = "none",
                                                    textCase = "original",
                                                )
                                            else -> SkTextStyle(
                                                    fontFamily = "KaTeX_Size3",
                                                    fontSize = 32f,
                                                    fontWeight = 400,
                                                    italic = false,
                                                    letterSpacing = 0.5f,
                                                    lineHeight = 1.2f,
                                                    color = parseColor(colors.brand),
                                                    textAlign = "start",
                                                    decoration = "none",
                                                    textCase = "original",
                                                )
                                        },
                                        paragraphSpacing = 0f,
                                        maxLines = null,
                                        overflow = "clip",
                                        softWrap = true,
                                        autoSize = false,
                                        minFontSize = null,
                                        maxCharacters = null,
                                        selectable = false,
                                        numberFormat = null,
                                        dateFormat = null,
                                        gradient = null,
                                        verticalAlign = "top",
                                        animationDuration = null,
                                        animationCurve = "easeInAndOut",
                                    )
                                }
                                Host(
                                    id = "cartIcon",
                                    modifier = Modifier
                                        .skHostAxes(SkHostAxes(hugWidth = true)),
                                ) {
                                    Icon(
                                        icon = SkIconStyle(
                                            SkIconRef("material", "shopping_cart"),
                                            24f,
                                            parseColor(colors.primary),
...
                                        iconColor = parseColor(colors.primaryText),
                                    )
                                }
                                Host(
                                    id = "favIcon",
                                    modifier = Modifier
                                        .skHostAxes(SkHostAxes(hugWidth = true)),
                                    animations = listOf(
                                        HostAnimation(
                                            label = "pop",
                                            effect = "scale",
                                            trigger = "onEvent",
                                            durationMs = 400,
                                            delayMs = 0,
                                            loop = false,
                                            reverse = false,
                                            initial = true,
                                            easing = SpringEasing(
                                                dampingRatio = 0.3061862178478973f,
                                                stiffness = 600f,
                                            ),
                                            from = AnimationValues(scaleX = 1f, scaleY = 1f),
                                            to = AnimationValues(scaleX = 1.3f, scaleY = 1.3f),
                                            color = null,
                                        ),
...
                                ) {
                                    Icon(
                                        icon = SkIconStyle(
                                            SkIconRef("fontAwesome", "heart"),
                                            22f,
                                            parseColor(colors.brand),
                                        ),
                                        iconColor = parseColor(colors.primaryText),
                                    )
                                }
...
                        Host(
                            id = "welcome",
                            modifier = Modifier
                                .fillMaxWidth()
                                .skHostAxes(SkHostAxes(fillWidth = true, hugHeight = true)),
                        ) {
                            Text(
                                text = ("Hello " + state.userId),
                                style = SkTextStyle(
                                    fontFamily = "Nunito",
                                    fontSize = 20f,
                                    fontWeight = 600,
                                    italic = false,
                                    letterSpacing = 0f,
                                    lineHeight = 1.2f,
                                    color = parseColor(colors.primaryText),
                                    textAlign = "start",
                                    decoration = "none",
                                    textCase = "original",
                                ),
                                paragraphSpacing = 0f,
                                maxLines = null,
                                overflow = "clip",
                                softWrap = true,
                                autoSize = false,
                                minFontSize = null,
                                maxCharacters = null,
                                selectable = false,
                                numberFormat = null,
                                dateFormat = null,
                                gradient = null,
                                verticalAlign = "top",
                                animationDuration = null,
                                animationCurve = "easeInAndOut",
                            )
                        }
                        Host(
                            id = "hero",
                            modifier = Modifier
                                .fillMaxWidth()
                                .skHostAxes(SkHostAxes(fillWidth = true, hugHeight = true)),
                            look = HostLook(height = SkSize.Px(160f)),
                        ) {
                            Stack() {
                                Host(
                                    id = "heroAnimation",
                                    modifier = Modifier
                                        .skStackChild(
                                            SkStackChild(
                                                flow = true,
                                                x = SkStackMiddle,
                                                y = SkStackMiddle,
                                            ),
...
                                ) {
                                    LottieAnimation(
                                        source = SkImage.Asset("Hero-16affadf.lottie"),
                                        autoplay = true,
                                        playback = "loop",
                                        frameRate = null,
                                        fit = "contain",
                                        alignment = BiasAlignment(0f, 0f),
                                        aspectRatio = null,
                                    )
                                }
                                Host(
                                    id = "heroCaption",
                                    modifier = Modifier
                                        .skStackChild(
                                            SkStackChild(
                                                flow = false,
                                                x = SkStackMiddle,
                                                y = SkStackEnd,
                                            ),
...
                                ) {
                                    Text(
                                        text = "New arrivals",
                                        style = SkTextStyle(
                                            fontFamily = "Nunito",
                                            fontSize = 24f,
                                            fontWeight = 600,
                                            italic = false,
                                            letterSpacing = 0f,
                                            lineHeight = 1.2f,
                                            color = parseColor(colors.secondaryBackground),
                                            textAlign = "start",
                                            decoration = "none",
                                            textCase = "original",
                                        ),
                                        paragraphSpacing = 0f,
                                        maxLines = null,
                                        overflow = "clip",
                                        softWrap = true,
                                        autoSize = false,
                                        minFontSize = null,
                                        maxCharacters = null,
                                        selectable = false,
                                        numberFormat = null,
                                        dateFormat = null,
                                        gradient = null,
                                        verticalAlign = "top",
                                        animationDuration = null,
                                        animationCurve = "easeInAndOut",
                                    )
                                }
...
                        Host(
                            id = "search",
                            modifier = Modifier
                                .fillMaxWidth()
                                .skHostAxes(SkHostAxes(fillWidth = true, hugHeight = true)),
                        ) {
                            TextField(
                                initialValue = "",
                                label = "Search",
                                labelStyle = SkTextStyle(
                                    fontFamily = "Nunito Sans",
                                    fontSize = 14f,
                                    fontWeight = 400,
                                    italic = false,
                                    letterSpacing = 0f,
                                    lineHeight = 1.5f,
                                    color = parseColor(colors.primaryText),
                                    textAlign = "start",
                                    decoration = "none",
                                    textCase = "original",
                                ),
                                alignLabelWithHint = false,
                                hint = "Find a product",
                                hintStyle = SkTextStyle(
                                    fontFamily = "Nunito Sans",
                                    fontSize = 12f,
                                    fontWeight = 400,
                                    italic = false,
                                    letterSpacing = 0f,
                                    lineHeight = 1.5f,
                                    color = parseColor(colors.primaryText),
                                    textAlign = "start",
                                    decoration = "none",
                                    textCase = "original",
                                ),
                                textStyle = SkTextStyle(
                                    fontFamily = "Nunito Sans",
                                    fontSize = 14f,
                                    fontWeight = 400,
                                    italic = false,
                                    letterSpacing = 0f,
                                    lineHeight = 1.5f,
                                    color = parseColor(colors.primaryText),
                                    textAlign = "start",
                                    decoration = "none",
                                    textCase = "original",
                                ),
...
                                minLines = 1f,
                                maxLines = 1f,
                                leadingIcon = null,
                                trailingIcon = null,
                                passwordToggleIcon = null,
                                clearIcon = null,
                                clearLabel = null,
                                revealPasswordLabel = null,
                                hidePasswordLabel = null,
                                decoration = SkFieldDecoration(
                                    borderType = "outline",
                                    dense = false,
                                    box = SkDecoration(),
                                    focusedColor = parseColor(colors.primary),
                                    errorColor = parseColor(colors.error),
                                    focusedErrorColor = parseColor(colors.error),
                                    disabledColor = null,
                                    padding = SkInsets(16f, 16f, 16f, 16f),
                                    enabledColor = parseColor(colors.alternate),
                                ),
                                password = false,
                                autofocus = false,
                                readOnly = false,
                                disabled = false,
                                disabledOpacity = 0.38f,
                                cursorColor = parseColor(colors.primary),
                                keyboardType = "search",
                                capitalization = "none",
                                submitType = "done",
                                autofillHint = "off",
                                mask = null,
                                allowedCharacters = null,
                                maxLength = null,
                                enforceMaxLength = true,
                                hideMaxLengthCounter = false,
                                changeDelay = 0f,
                                counterStyle = null,
                                counterColor = parseColor(colors.secondaryText),
                                suggestions = null,
                                error = false,
                                errorText = null,
                                errorStyle = SkTextStyle(
                                    fontFamily = "Nunito Sans",
                                    fontSize = 12f,
                                    fontWeight = 400,
                                    italic = false,
                                    letterSpacing = 0f,
                                    lineHeight = 1.5f,
                                    color = parseColor(colors.error),
                                    textAlign = "start",
                                    decoration = "none",
                                    textCase = "original",
                                ),
                                value = state.query,
                                onValueChange = { x1 ->
                                    try {
                                        Validators.check1(
                                            integralJson(jsonElementOfAny(x1)),
                                            "bind",
...
                                        state = state.copy(query = x1)
                                    } catch (x2: Throwable) {
                                        catchError(x2, "Home: element search", "bind query")
...
                                },
                                onSubmit = latestPayloadEvent(scope) { x5 ->
                                    var error: DslErrorView<Any?>? = null
                                    try {
                                        Validators.check2(x5, "event")
                                    } catch (x6: Throwable) {
                                        if (x6 is kotlinx.coroutines.CancellationException) {
                                            throw x6
                                        }
                                        if (error == null) {
                                            error = catchError(
                                                x6,
                                                "Home: element search: events.submit",
                                                "seam",
                                            )
                                        }
...
                                    try {
                                        val x3 = DslScreenKitAndroidLogicFrontendSearch.Input(
                                            query = state.query,
...
                                        DslScreenKitAndroidLogicFrontendSearch(
                                            x3,
                                        )
                                    } catch (x4: Throwable) {
                                        if (x4 is kotlinx.coroutines.CancellationException) {
                                            throw x4
                                        }
                                        if (error == null) {
                                            error = catchError(
                                                x4,
                                                "Home: element search: events.submit",
                                                "logic",
                                            )
                                        }
...
                                },
                            )
                        }
                        Host(
                            id = "category",
                            modifier = Modifier
                                .fillMaxWidth()
                                .skHostAxes(SkHostAxes(fillWidth = true, hugHeight = true)),
                            look = HostLook(
                                topLeft = 12f,
                                topRight = 12f,
                                bottomRight = 12f,
                                bottomLeft = 12f,
                                fills = listOf(SkPaint.Solid(parseColor(colors.primaryBackground))),
                                stroke = SkStroke(
                                    paints = listOf(SkPaint.Solid(parseColor(colors.alternate))),
                                    top = 1f,
                                    right = 1f,
                                    bottom = 1f,
                                    left = 1f,
                                    align = "inside",
                                    dashes = emptyList(),
                                    cap = "none",
                                    join = "miter",
                                ),
...
                        ) {
                            DropDown(
                                error = false,
                                errorText = null,
                                errorStyle = null,
                                errorColor = parseColor(colors.error),
                                options = listOf(
                                    SkOption("all", "All"),
                                    SkOption("kitchen", "Kitchen"),
                                    SkOption("garden", "Garden"),
                                ),
                                initialValue = null,
                                hint = "Select…",
                                hintStyle = SkTextStyle(
                                    fontFamily = "Nunito Sans",
                                    fontSize = 14f,
                                    fontWeight = 400,
                                    italic = false,
                                    letterSpacing = 0f,
                                    lineHeight = 1.5f,
                                    color = parseColor(colors.primaryText),
                                    textAlign = "start",
                                    decoration = "none",
                                    textCase = "original",
                                ),
                                textStyle = SkTextStyle(
                                    fontFamily = "Nunito Sans",
                                    fontSize = 14f,
                                    fontWeight = 400,
                                    italic = false,
                                    letterSpacing = 0f,
                                    lineHeight = 1.5f,
                                    color = parseColor(colors.primaryText),
                                    textAlign = "start",
                                    decoration = "none",
                                    textCase = "original",
                                ),
                                searchable = false,
                                searchHint = null,
                                searchStyle = SkTextStyle(
                                    fontFamily = "Nunito Sans",
                                    fontSize = 14f,
                                    fontWeight = 400,
                                    italic = false,
                                    letterSpacing = 0f,
                                    lineHeight = 1.5f,
                                    color = parseColor(colors.primaryText),
                                    textAlign = "start",
                                    decoration = "none",
                                    textCase = "original",
                                ),
                                multiSelect = false,
                                disabled = false,
                                disabledOpacity = 0.38f,
                                openLabel = null,
                                closeLabel = null,
                                contentPadding = SkInsets(12f, 12f, 12f, 12f),
                                hideUnderline = true,
                                icon = SkIconStyle(
                                    SkIconRef("material", "arrow_drop_down"),
                                    24f,
                                    parseColor(colors.primaryText),
                                ),
                                menuElevation = 2f,
                                menuShadowColor = null,
                                menuColor = null,
                                menuFill =
                                    listOf(SkPaint.Solid(parseColor(colors.primaryBackground))),
                                menuMaxHeight = null,
                                fixPosition = false,
                                selectedTint = parseColor(colors.primary),
                                menuRadius = SkCorners(4f, 4f, 4f, 4f),
                                selectedOptionColor = null,
                                underlineColor = parseColor("rgba(0, 0, 0, 0.42)"),
                                searchBorderColor = parseColor("rgba(0, 0, 0, 0.23)"),
                                chipDecoration = SkDecoration(
                                    circle = false,
                                    fills =
                                        listOf(SkPaint.Solid(parseColor("rgba(0, 0, 0, 0.08)"))),
                                    stroke = null,
                                    topLeft = 16f,
                                    topRight = 16f,
                                    bottomRight = 16f,
                                    bottomLeft = 16f,
                                    shadows = emptyList(),
                                ),
                                chipTextStyle = null,
                                value = state.category,
                                onValueChange = { x7 ->
                                    try {
                                        Validators.check1(
                                            integralJson(jsonElementOfAny(x7)),
                                            "bind",
                                        )
                                        state = state.copy(category = x7)
                                    } catch (x8: Throwable) {
                                        catchError(x8, "Home: element category", "bind category")
                                    }
                                },
                            )
                        }
                        Host(
                            id = "notify",
                            modifier = Modifier
                                .fillMaxWidth()
                                .skHostAxes(SkHostAxes(fillWidth = true, hugHeight = true)),
                        ) {
                            Switch(
                                initialValue = false,
                                colors = SkSwitchColors(
                                    activeThumb = parseColor(colors.success),
                                    activeTrack = parseColor(colors.primary),
                                    inactiveThumb = parseColor(colors.secondaryText),
                                    inactiveTrack = parseColor(colors.alternate),
                                ),
                                disabledActiveColor = null,
                                disabledActiveTrackColor = null,
                                disabledInactiveThumbColor = null,
                                disabledInactiveTrackColor = null,
                                size = SkSwitchSize(
                                    trackWidth = 34f,
                                    trackHeight = 14f,
                                    thumbSize = 20f,
                                ),
                                disabled = false,
                                disabledOpacity = 0.5f,
                                value = state.notify,
                                onValueChange = { x9 ->
                                    try {
                                        Validators.check3(
                                            integralJson(jsonElementOfAny(x9)),
                                            "bind",
                                        )
                                        state = state.copy(notify = x9)
                                    } catch (x10: Throwable) {
                                        catchError(x10, "Home: element notify", "bind notify")
                                    }
                                },
                            )
                        }
                        Host(
                            id = "volume",
                            modifier = Modifier
                                .fillMaxWidth()
                                .skHostAxes(SkHostAxes(fillWidth = true, hugHeight = true)),
                        ) {
                            Slider(
                                min = 0f,
                                max = 100f,
                                initialValue = null,
                                step = 5f,
                                divisions = null,
                                activeColor = parseColor(colors.primary),
                                inactiveColor = parseColor(colors.alternate),
                                thumbColor = null,
                                disabledColor = Color(0xFFBDBDBD),
                                trackHeight = 4f,
...
                                showValue = false,
                                roundValue = false,
                                decimalPlaces = 0f,
                                disabled = false,
                                valueLabelDecoration = SkDecoration(
                                    circle = false,
                                    fills = listOf(SkPaint.Solid(Color(0xFF757575))),
                                    stroke = null,
                                    topLeft = 2f,
                                    topRight = 2f,
                                    bottomRight = 2f,
                                    bottomLeft = 2f,
                                    shadows = emptyList(),
                                ),
                                valueLabelStyle = null,
                                value = state.volume,
                                onValueChange = { x11 ->
                                    try {
                                        Validators.check4(
                                            integralJson(jsonElementOfAny(x11)),
                                            "bind",
                                        )
                                        state = state.copy(volume = x11)
                                    } catch (x12: Throwable) {
                                        catchError(x12, "Home: element volume", "bind volume")
                                    }
                                },
                            )
                        }
                        Host(
                            id = "productList",
                            modifier = Modifier
                                .fillMaxWidth()
                                .skHostAxes(SkHostAxes(fillWidth = true, hugHeight = true)),
...
                            ListView(
                                vertical = true,
                                physics = "never",
                                pullToRefresh = false,
                                refreshLook = SkRefreshLook(
                                    color = parseColor(colors.primary),
                                    background = parseColor(colors.secondaryBackground),
                                    strokeWidth = 2.5f,
                                ),
                                paging = null,
                                reverse = false,
                                spacing = 12f,
                                startSpacing = 0f,
                                endSpacing = 0f,
                                startAtEnd = false,
                                reorderable = false,
                                lazy = false,
                            ) {
                                itemsIndexed(
                                    state.items.take((20.0).toInt()),
                                    key = { productIndex, product -> product.id },
                                ) { productIndex, product ->
                                    Host(id = "productItem") {
                                        DslScreenKitAndroidScreenKitProductCardSizeCompact(
                                            input =
                                                DslScreenKitAndroidScreenKitProductCardSizeCompact
                                                    .Input(
                                                        product = product,
                                                    ),
                                            callbacks =
                                                DslScreenKitAndroidScreenKitProductCardSizeCompact
                                                    .Callbacks(
                                                onAdd = { value ->
                                                    cartStore.set(
                                                        com.github.primegraph
                                                            .dslscreenkitandroidscreenkit
                                                            .DslScreenKitAndroidScreenKit.screen_kit
                                                            .stores.CartStore
                                                                .Value(
                                                                    productIds = value.productIds,
                                                                    count = value.count,
                                                                ),
                                                    )
                                                },
...
                                            events =
                                                DslScreenKitAndroidScreenKitProductCardSizeCompact
                                                    .Events(
                                                opened = latestPayloadEvent(scope) { event ->
                                                    var error: DslErrorView<Any?>? = null
                                                    try {
                                                        navigation.open(NavigationTarget(
                                                            screen = "Product",
                                                            input =
                                                                DslScreenKitAndroidScreenKitProduct
                                                                    .Input(
                                                                        productId = event.productId,
                                                                    ),
                                                            callbacks =
                                                                DslScreenKitAndroidScreenKitProduct
                                                                    .Callbacks(),
                                                            presentation = "push",
                                                            transition = NavigationTransition(
                                                                kind = "slideLeft",
                                                                duration = (300.0).toInt(),
                                                                curve = "easeInAndOut",
...
                                                        ), navigationOwner)
                                                    } catch (x13: Throwable) {
                                                        if (
                                                            x13 is kotlinx.coroutines.CancellationException
                                                        ) {
                                                            throw x13
                                                        }
                                                        if (error == null) {
                                                            error = catchError(
                                                                x13,
                                                                "Home: element productItem: events.opened",
                                                                "route 0",
                                                            )
                                                        }
...
                                                },
                                            ),
                                            slots =
                                                DslScreenKitAndroidScreenKitProductCardSizeCompact
                                                    .Slots(
                                                action = {
                                                    Host(id = "productAdd") {
                                                        Button(
                                                            text = "Add",
                                                            textStyle = SkTextStyle(
                                                                fontFamily = "Nunito",
                                                                fontSize = 16f,
                                                                fontWeight = 600,
                                                                italic = false,
                                                                letterSpacing = 0f,
                                                                lineHeight = 1.2f,
                                                                color = parseColor(colors.info),
                                                                textAlign = "start",
                                                                decoration = "none",
                                                                textCase = "original",
                                                            ),
                                                            ownLabelColor = false,
                                                            icon = null,
                                                            iconPosition = "start",
                                                            iconSpacing = 8f,
                                                            variant = "tonal",
                                                            decorated = false,
                                                            outline = null,
                                                            padding = SkInsets(0f, 0f, 0f, 0f),
                                                            elevation = 0f,
                                                            shadowColor = null,
                                                            disabled = false,
                                                            disabledStyle = null,
                                                            hoverStyle = null,
                                                            loading = false,
                                                            loadingIndicatorSize = 16f,
                                                            loadingIndicatorThickness = 2f,
                                                            colors = SkButtonColors(
                                                                primary =
                                                                    parseColor(colors.primary),
                                                                secondary =
                                                                    parseColor(colors.secondary),
                                                                surface = parseColor(
                                                                    colors.secondaryBackground,
                                                                ),
                                                                outline =
                                                                    parseColor(colors.alternate),
                                                                icon =
                                                                    parseColor(colors.primaryText),
                                                            ),
...
                                                },
                                            ),
                                        )
                                    }
...
                        Host(
                            id = "insights",
                            modifier = Modifier
                                .fillMaxWidth()
                                .skHostAxes(SkHostAxes(fillWidth = true, hugHeight = true)),
                            look = HostLook(height = SkSize.Px(360f)),
                        ) {
                            TabBar(
                                tabs = listOf(
                                    SkTab("Prices", SkIconRef("material", "show_chart")),
                                    SkTab("Calendar", SkIconRef("material", "event")),
                                    SkTab("Codes", null),
                                ),
                                initialIndex = 0f,
                                position = "top",
                                scrollable = false,
                                alignment = "fill",
                                margin = SkInsets(0f, 0f, 0f, 0f),
                                allowSwipe = true,
                                keepAlive = false,
                                tabStyle = "indicator",
                                selectedColor = parseColor(colors.primary),
                                unselectedColor = parseColor(colors.secondaryText),
                                labelPadding = SkInsets(0f, 0f, 0f, 0f),
                                labelStyle = SkTextStyle(
                                    fontFamily = "Nunito Sans",
                                    fontSize = 14f,
                                    fontWeight = 400,
                                    italic = false,
                                    letterSpacing = 0f,
                                    lineHeight = 1.5f,
                                    color = parseColor(colors.primaryText),
                                    textAlign = "start",
                                    decoration = "none",
                                    textCase = "original",
                                ),
                                unselectedLabelStyle = null,
                                indicatorColor = parseColor(colors.primary),
                                indicatorWeight = 3f,
                                iconSize = 24f,
                                tabMinHeight = 46f,
                                buttonLook = SkTabButton(
                                    fillColor = parseColor(colors.primary),
                                    idleFillColor = parseColor(colors.secondaryBackground),
                                    borderColor = parseColor(colors.primary),
                                    idleBorderColor = parseColor(colors.alternate),
                                    dividerColor = parseColor(colors.alternate),
                                    borderWidth = 1f,
                                    elevation = 0f,
                                    radius = SkCorners(),
                                    margin = SkInsets(),
                                ),
                                rows = listOf(listOf<@Composable () -> Unit>(
                                    {
                                        Host(id = "priceChart") {
                                            Chart(
                                                kind = "bar",
                                                series = listOf(
                                                    SkChartSeries(
                                                        legend = "Prices",
                                                        points = (state.items)
                                                            .mapIndexed { _, item ->
                                                                SkChartPoint(
                                                                    chartLabel(item.name),
                                                                    chartValue(item.price),
                                                                )
                                                            },
                                                        fills = listOf(
                                                            SkPaint.Solid(
                                                                parseColor(colors.primary),
                                                            ),
                                                        ),
                                                        stroke = null,
                                                        barFills = listOf(
                                                            SkPaint.Solid(
                                                                parseColor(colors.primary),
                                                            ),
                                                        ),
                                                        swatch = listOf(
                                                            SkPaint.Solid(
                                                                parseColor(colors.primary),
                                                            ),
                                                        ),
                                                        dot = listOf(
                                                            SkPaint.Solid(
                                                                parseColor(colors.primary),
                                                            ),
                                                        ),
                                                        curved = false,
                                                        monotone = false,
                                                        showDots = false,
                                                        dotSize = 6f,
                                                        markers = emptyList(),
...
                                                ),
                                                fills = emptyList(),
                                                showGrid = true,
                                                plotStroke = null,
                                                showTooltip = true,
                                                tooltipBackgroundColor =
                                                    parseColor(colors.secondaryBackground),
                                                tooltipDecoration = null,
                                                tooltipTextStyle = SkTextStyle(
                                                    fontFamily = "Nunito Sans",
                                                    fontSize = 12f,
                                                    fontWeight = 400,
                                                    italic = false,
                                                    letterSpacing = 0f,
                                                    lineHeight = 1.5f,
                                                    color = parseColor(colors.primaryText),
                                                    textAlign = "start",
                                                    decoration = "none",
                                                    textCase = "original",
                                                ),
                                                tooltipText = "{label}: {values}",
                                                tooltipValueSeparator = " · ",
                                                tooltipPadding = SkInsets(4f, 8f, 4f, 8f),
                                                xAxis = SkChartAxis(
                                                    showLabels = true,
                                                    labelStyle = SkTextStyle(
                                                        fontFamily = "Nunito Sans",
                                                        fontSize = 12f,
                                                        fontWeight = 400,
                                                        italic = false,
                                                        letterSpacing = 0f,
                                                        lineHeight = 1.5f,
                                                        color = parseColor(colors.primaryText),
                                                        textAlign = "start",
                                                        decoration = "none",
                                                        textCase = "original",
...
                                                    labelFormat = null,
                                                    min = null,
                                                    max = null,
                                                    gridColor = Color(0x59808080),
                                                    gridWeight = 1f,
                                                    line = null,
                                                ),
                                                yAxis = SkChartAxis(
                                                    showLabels = true,
                                                    labelStyle = SkTextStyle(
                                                        fontFamily = "Nunito Sans",
                                                        fontSize = 12f,
                                                        fontWeight = 400,
                                                        italic = false,
                                                        letterSpacing = 0f,
                                                        lineHeight = 1.5f,
                                                        color = parseColor(colors.primaryText),
                                                        textAlign = "start",
                                                        decoration = "none",
                                                        textCase = "original",
...
                                                    labelFormat = null,
                                                    min = null,
                                                    max = null,
                                                    gridColor = Color(0x59808080),
                                                    gridWeight = 1f,
                                                    line = null,
                                                ),
                                                targets = emptyList(),
                                                legend = null,
                                                bar = SkChartBar(
                                                    barWidth = 8f,
                                                    groupSpacing = 16f,
                                                    barSpacing = 4f,
                                                    stacked = false,
                                                    radius = 0f,
                                                ),
                                                pie = SkChartPie(
                                                    radius = 100f,
                                                    hole = 0f,
                                                    spacing = 0f,
                                                    startAngle = 0f,
                                                    labelPosition = 0.5f,
                                                    sectionPaints = listOf(
                                                        listOf(
                                                            SkPaint.Solid(
                                                                parseColor(colors.primary),
                                                            ),
                                                        ),
                                                        listOf(
                                                            SkPaint.Solid(
                                                                parseColor(colors.secondary),
                                                            ),
                                                        ),
                                                        listOf(
                                                            SkPaint.Solid(
                                                                parseColor(colors.tertiary),
                                                            ),
                                                        ),
                                                        listOf(
                                                            SkPaint.Solid(
                                                                parseColor(colors.accent1),
                                                            ),
                                                        ),
                                                        listOf(
                                                            SkPaint.Solid(
                                                                parseColor(colors.accent2),
                                                            ),
                                                        ),
                                                        listOf(
                                                            SkPaint.Solid(
                                                                parseColor(colors.accent3),
                                                            ),
                                                        ),
                                                        listOf(
                                                            SkPaint.Solid(
                                                                parseColor(colors.accent4),
                                                            ),
                                                        ),
...
                                                    sectionStroke = null,
                                                    holePaint = null,
                                                    centerText = null,
                                                    centerTextStyle = SkTextStyle(
                                                        fontFamily = "Nunito",
                                                        fontSize = 20f,
                                                        fontWeight = 600,
                                                        italic = false,
                                                        letterSpacing = 0f,
                                                        lineHeight = 1.2f,
                                                        color = parseColor(colors.primaryText),
                                                        textAlign = "start",
                                                        decoration = "none",
                                                        textCase = "original",
                                                    ),
                                                    sectionLabel = "none",
                                                    sectionLabelStyle = SkTextStyle(
                                                        fontFamily = "Nunito Sans",
                                                        fontSize = 12f,
                                                        fontWeight = 400,
                                                        italic = false,
                                                        letterSpacing = 0f,
                                                        lineHeight = 1.5f,
                                                        color = parseColor(colors.primaryText),
                                                        textAlign = "start",
                                                        decoration = "none",
                                                        textCase = "original",
                                                    ),
                                                    sectionLabelFormat = null,
...
                                                reveal = null,
                                            )
                                        }
                                    },
                                    {
                                        Host(id = "deliveryCalendar") {
                                            Calendar(
                                                rangeSelection = false,
                                                material = false,
                                                initialDate = "2026-01-15",
                                                initialRangeStart = null,
                                                initialRangeEnd = null,
                                                minDate = null,
                                                maxDate = null,
                                                color = parseColor(colors.primary),
                                                iconColor = parseColor(colors.primaryText),
                                                weekView = false,
                                                startOnMonday = false,
                                                rowHeight = 48f,
                                                dropdown = false,
                                                monthsShown = 1f,
                                                cellRadius = 8f,
                                                showOutsideDays = true,
                                                fixedWeeks = false,
                                                showWeekNumbers = false,
                                                showNavigation = true,
                                                markedDates = null,
                                                marker = "none",
                                                markerColor = parseColor(colors.primary),
                                                markerCheckColor = Color(0xFFFFFFFF),
                                                rangeColor = null,
                                                todayBorderWidth = 1f,
                                                previousIcon = SkIconStyle(
                                                    SkIconRef("material", "chevron_left"),
                                                    24f,
                                                    null,
                                                ),
                                                nextIcon = SkIconStyle(
                                                    SkIconRef("material", "chevron_right"),
                                                    24f,
                                                    null,
                                                ),
                                                previousLabel = null,
                                                nextLabel = null,
                                                headerDecoration = SkDecoration(
                                                    circle = false,
                                                    fills = emptyList(),
                                                    stroke = null,
                                                    topLeft = 0f,
                                                    topRight = 0f,
                                                    bottomRight = 0f,
                                                    bottomLeft = 0f,
                                                    shadows = emptyList(),
                                                ),
                                                titleStyle = SkTextStyle(
                                                    fontFamily = "Nunito",
                                                    fontSize = 18f,
                                                    fontWeight = 600,
                                                    italic = false,
                                                    letterSpacing = 0f,
                                                    lineHeight = 1.2f,
                                                    color = parseColor(colors.primaryText),
                                                    textAlign = "start",
                                                    decoration = "none",
                                                    textCase = "original",
                                                ),
                                                dayOfWeekStyle = SkTextStyle(
...
                                                dateStyle = SkTextStyle(
...
                                                    fontSize = 14f,
...
                                                selectedDateStyle = SkTextStyle(
                                                    fontFamily = "Nunito Sans",
                                                    fontSize = 14f,
                                                    fontWeight = 400,
                                                    italic = false,
                                                    letterSpacing = 0f,
                                                    lineHeight = 1.5f,
                                                    color = parseColor(colors.primaryText),
                                                    textAlign = "start",
                                                    decoration = "none",
                                                    textCase = "original",
...
                                                rangeStyle = SkTextStyle(
                                                    fontFamily = "Nunito Sans",
                                                    fontSize = 14f,
                                                    fontWeight = 400,
...
                                                    lineHeight = 1.5f,
...
                                                todayStyle = SkTextStyle(
...
                                                    fontSize = 14f,
...
                                                markedDateStyle = SkTextStyle(
                                                    fontFamily = "Nunito Sans",
                                                    fontSize = 14f,
                                                    fontWeight = 400,
                                                    italic = false,
                                                    letterSpacing = 0f,
                                                    lineHeight = 1.5f,
                                                    color = parseColor(colors.primaryText),
                                                    textAlign = "start",
                                                    decoration = "none",
                                                    textCase = "original",
                                                ),
                                                inactiveDateStyle = SkTextStyle(
                                                    fontFamily = "Nunito Sans",
                                                    fontSize = 14f,
                                                    fontWeight = 400,
                                                    italic = false,
                                                    letterSpacing = 0f,
                                                    lineHeight = 1.5f,
                                                    color = parseColor(colors.primaryText),
                                                    textAlign = "start",
                                                    decoration = "none",
                                                    textCase = "original",
                                                ),
                                                pastDateStyle = null,
                                                weekendStyle = null,
                                                weekendDayOfWeekStyle = null,
                                            )
                                        }
                                    },
                                    {
                                        Host(id = "codes") {
                                            Column(
                                                mainAxisAlignment = "start",
                                                crossAxisAlignment = "center",
                                                spacing = 8f,
                                                startSpacing = 0f,
                                                endSpacing = 0f,
                                                scrollable = false,
                                                reverseZIndex = false,
                                            ) {
                                                Host(
                                                    id = "shopCode",
                                                    modifier = Modifier
                                                        .skHostAxes(SkHostAxes(hugHeight = true)),
                                                ) {
                                                    Barcode(
                                                        kind = "qrCode",
                                                        value = "https://primegraph.ai",
                                                        foregroundColor =
                                                            parseColor(colors.primaryText),
                                                        backgroundColor =
                                                            parseColor(colors.secondaryBackground),
                                                        showText = true,
                                                        textStyle = SkTextStyle(
                                                            fontFamily = "Nunito Sans",
                                                            fontSize = 12f,
                                                            fontWeight = 400,
                                                            italic = false,
                                                            letterSpacing = 0f,
                                                            lineHeight = 1.5f,
                                                            color = parseColor(colors.primaryText),
                                                            textAlign = "start",
                                                            decoration = "none",
                                                            textCase = "original",
                                                        ),
                                                    )
                                                }
                                                Host(
                                                    id = "guideIntro",
                                                    modifier = Modifier
                                                        .skHostAxes(SkHostAxes(hugHeight = true)),
                                                ) {
                                                    Markdown(
                                                        data =
                                                            "# Guide\n\nRead the **shop guide** below.",
                                                        selectable = false,
                                                        textStyle = SkTextStyle(
                                                            fontFamily = "Nunito Sans",
                                                            fontSize = 14f,
                                                            fontWeight = 400,
                                                            italic = false,
                                                            letterSpacing = 0f,
                                                            lineHeight = 1.5f,
                                                            color = parseColor(colors.primaryText),
                                                            textAlign = "start",
                                                            decoration = "none",
                                                            textCase = "original",
                                                        ),
                                                        linkColor = parseColor(colors.primary),
                                                        headings = listOf(
                                                            SkTextStyle(
                                                                fontFamily = "Nunito",
                                                                fontSize = 28f,
                                                                fontWeight = 600,
                                                                italic = false,
                                                                letterSpacing = 0f,
                                                                lineHeight = 1.2f,
                                                                color =
                                                                    parseColor(colors.primaryText),
                                                                textAlign = "start",
                                                                decoration = "none",
                                                                textCase = "original",
                                                            ),
                                                            SkTextStyle(
                                                                fontFamily = "Nunito",
                                                                fontSize = 24f,
                                                                fontWeight = 600,
                                                                italic = false,
                                                                letterSpacing = 0f,
                                                                lineHeight = 1.2f,
                                                                color =
                                                                    parseColor(colors.primaryText),
                                                                textAlign = "start",
                                                                decoration = "none",
                                                                textCase = "original",
                                                            ),
                                                            SkTextStyle(
                                                                fontFamily = "Nunito",
                                                                fontSize = 20f,
                                                                fontWeight = 600,
                                                                italic = false,
                                                                letterSpacing = 0f,
                                                                lineHeight = 1.2f,
                                                                color =
                                                                    parseColor(colors.primaryText),
                                                                textAlign = "start",
                                                                decoration = "none",
                                                                textCase = "original",
                                                            ),
                                                            SkTextStyle(
                                                                fontFamily = "Nunito",
                                                                fontSize = 18f,
                                                                fontWeight = 600,
                                                                italic = false,
                                                                letterSpacing = 0f,
                                                                lineHeight = 1.2f,
                                                                color =
                                                                    parseColor(colors.primaryText),
                                                                textAlign = "start",
                                                                decoration = "none",
                                                                textCase = "original",
                                                            ),
                                                            SkTextStyle(
                                                                fontFamily = "Nunito",
                                                                fontSize = 16f,
                                                                fontWeight = 600,
                                                                italic = false,
                                                                letterSpacing = 0f,
                                                                lineHeight = 1.2f,
                                                                color =
                                                                    parseColor(colors.primaryText),
                                                                textAlign = "start",
                                                                decoration = "none",
                                                                textCase = "original",
                                                            ),
                                                            SkTextStyle(
                                                                fontFamily = "Nunito Sans",
                                                                fontSize = 16f,
                                                                fontWeight = 400,
                                                                italic = false,
                                                                letterSpacing = 0f,
                                                                lineHeight = 1.5f,
                                                                color =
                                                                    parseColor(
                                                                        colors.secondaryText,
                                                                    ),
                                                                textAlign = "start",
                                                                decoration = "none",
                                                                textCase = "original",
                                                            ),
                                                        ),
                                                        quoteBarColor = null,
                                                        quoteBarWidth = 3f,
                                                        ruleColor = null,
                                                        ruleThickness = 1f,
                                                        codeBackgroundColor = null,
                                                        codeTextStyle = null,
                                                        bulletText = "•",
                                                        orderedMarkerText = "{number}.",
                                                    )
                                                }
                                            }
                                        }
                                    },
                                )),
                            )
                        }
                        Host(
                            id = "guideCard",
                            modifier = Modifier
                                .fillMaxWidth()
                                .skHostAxes(SkHostAxes(fillWidth = true, hugHeight = true)),
                            look = HostLook(
                                fills =
                                    listOf(SkPaint.Solid(parseColor(colors.secondaryBackground))),
                            ).withShadows(skElevation(1f, null)),
                        ) {
                            Card() {
                                Host(id = "guidePdf", look = HostLook(height = SkSize.Px(320f))) {
                                    PdfViewer(
                                        source = SkImage.Asset("Guide-6c308e65.pdf"),
                                        horizontalScroll = false,
                                        initialPage = 1f,
                                    )
                                }
                            }
                        }
                        Host(
                            id = "storeMap",
                            modifier = Modifier
                                .fillMaxWidth()
                                .skHostAxes(SkHostAxes(fillWidth = true, hugHeight = true)),
                            look = HostLook(height = SkSize.Px(240f)),
                        ) {
                            Map(
                                latitude = 52.37f,
                                longitude = 4.89f,
                                zoom = 12f,
                                mapType = "roadmap",
                                style = null,
                                markers = null,
                                markerColor = parseColor(colors.primary),
                                markerIcon = null,
                                markerIconSize = 32f,
                                centerOnMarkerTap = true,
                                interactive = true,
                                zoomEnabled = true,
                                showZoomButtons = true,
                                showUserLocation = false,
                                showCompass = false,
                                showToolbar = false,
                                showTraffic = false,
                            )
                        }
                        Host(
                            id = "signature",
                            modifier = Modifier
                                .fillMaxWidth()
                                .skHostAxes(SkHostAxes(fillWidth = true, hugHeight = true)),
                            look = HostLook(height = SkSize.Px(160f)),
                        ) {
                            DrawingPad(
                                penColor = Color(0xFF14181B),
                                penStrokeWidth = 3f,
                                backgroundColor = parseColor(colors.secondaryBackground),
                            )
                        }
                        Host(
                            id = "basketSummary",
                            modifier = Modifier
                                .fillMaxWidth()
                                .skHostAxes(SkHostAxes(fillWidth = true, hugHeight = true)),
                        ) {
                            ConditionalBuilder() {
                                if ((cartStore.value.count > 0L)) {
                                    Host(id = "basketFilled") {
                                        Text(
                                            text = (cartStore.value.count.toString() +
                                                " items in the basket"),
                                            style = SkTextStyle(
...
                                            paragraphSpacing = 0f,
                                            maxLines = null,
                                            overflow = "clip",
                                            softWrap = true,
                                            autoSize = false,
                                            minFontSize = null,
                                            maxCharacters = null,
                                            selectable = false,
                                            numberFormat = null,
                                            dateFormat = null,
                                            gradient = null,
                                            verticalAlign = "top",
                                            animationDuration = null,
                                            animationCurve = "easeInAndOut",
                                        )
                                    }
                                } else {
                                    Host(id = "basketEmpty") {
                                        Text(
                                            text = "The basket is empty",
                                            style = SkTextStyle(
...
                                            paragraphSpacing = 0f,
                                            maxLines = null,
                                            overflow = "clip",
                                            softWrap = true,
                                            autoSize = false,
                                            minFontSize = null,
                                            maxCharacters = null,
                                            selectable = false,
                                            numberFormat = null,
                                            dateFormat = null,
                                            gradient = null,
                                            verticalAlign = "top",
                                            animationDuration = null,
                                            animationCurve = "easeInAndOut",
...
                                }
                            }
                        }
                        Host(
                            id = "toneChip",
                            modifier = Modifier
                                .fillMaxWidth()
                                .skHostAxes(SkHostAxes(fillWidth = true, hugHeight = true)),
                            look = HostLook(width = SkSize.Fill),
                        ) {
                            DslScreenKitAndroidScreenKitToneChip(
                                input = ktJson
                                    .decodeFromJsonElement<DslScreenKitAndroidScreenKitToneChip.Input>(
                                        integralJson("{\"tone\":\"accent\",\"paddingTop\":6}"),
                                    ),
                                callbacks = DslScreenKitAndroidScreenKitToneChip.Callbacks(),
                                events = DslScreenKitAndroidScreenKitToneChip.Events(),
                                rootLook = HostLook(width = SkSize.Fill),
                            )
                        }
                        Host(
                            id = "rating",
                            modifier = Modifier
                                .fillMaxWidth()
                                .skHostAxes(SkHostAxes(fillWidth = true, hugHeight = true)),
                        ) {
                            DslScreenKitAndroidScreenKitRatingBadge(
                                input = DslScreenKitAndroidScreenKitRatingBadge.Input(),
                                callbacks = DslScreenKitAndroidScreenKitRatingBadge.Callbacks(),
                                events = DslScreenKitAndroidScreenKitRatingBadge.Events(),
                            )
                        }
                        Host(
                            id = "actions",
                            modifier = Modifier
                                .fillMaxWidth()
                                .skHostAxes(SkHostAxes(fillWidth = true, hugHeight = true)),
                        ) {
                            Row(
                                mainAxisAlignment = "start",
                                crossAxisAlignment = "center",
                                spacing = 8f,
                                startSpacing = 0f,
                                endSpacing = 0f,
                                scrollable = false,
                                reverseZIndex = false,
                                wrap = true,
                                runSpacing = 8f,
                                runAlignment = "start",
                            ) {
                                Host(
                                    id = "refresh",
                                    modifier = Modifier
                                        .skHostAxes(SkHostAxes(hugWidth = true)),
                                    events = HostEvents(
                                        onTap = latestEvent(scope) {
                                            var error: DslErrorView<Any?>? = null
                                            val result = try {
                                                val x17 = DslScreenKitAndroidLogicFrontendLoadHome
                                                    .Input(
                                                        userId = state.userId,
                                                    )
                                                DslScreenKitAndroidLogicFrontendLoadHome(
                                                    x17,
                                                    DslScreenKitAndroidLogicFrontendLoadHome
                                                        .Callbacks(
                                                        setItems = { value ->
                                                            state = State(
                                                                userId = value.userId,
                                                                query = value.query,
                                                                items = value.items,
                                                                category = value.category,
                                                                notify = value.notify,
                                                                volume = value.volume,
                                                                showDialog = value.showDialog,
                                                                showSnack = value.showSnack,
                                                                showSheet = value.showSheet,
                                                                draft = StateDraft(
                                                                    total = value.draft.total,
                                                                    counts = value.draft.counts,
                                                                    rating = value.draft.rating,
                                                                ),
                                                            )
                                                        },
                                                        setCart = { value ->
                                                            cartStore.set(
                                                                com.github.primegraph
                                                                    .dslscreenkitandroidscreenkit
                                                                    .DslScreenKitAndroidScreenKit
                                                                    .screen_kit.stores.CartStore
                                                                        .Value(
                                                                            productIds =
                                                                                value.productIds,
                                                                            count = value.count,
                                                                        ),
                                                            )
                                                        },
...
                                            } catch (x18: Throwable) {
                                                if (
                                                    x18 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x18
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x18,
                                                        "Home: element refresh: events.tap",
                                                        "logic",
                                                    )
                                                }
                                                DslScreenKitAndroidLogicFrontendLoadHome
                                                    .zeroOutput()
...
                                            try {
                                                state = state.copy(showSnack = true)
                                            } catch (x14: Throwable) {
                                                if (
                                                    x14 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x14
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x14,
                                                        "Home: element refresh: events.tap",
                                                        "assign showSnack",
                                                    )
                                                }
                                            }
                                            animations.restart("favIcon", "pop")
                                            when {
                                                try {
                                                    result.isGuest
                                                } catch (x15: Throwable) {
                                                    if (
                                                        x15 is kotlinx.coroutines.CancellationException
                                                    ) {
                                                        throw x15
                                                    }
                                                    if (error == null) {
                                                        error = catchError(
                                                            x15,
                                                            "Home: element refresh: events.tap",
                                                            "route 0 when",
                                                        )
                                                    }
                                                    false
                                                } -> try {
                                                    navigation.open(NavigationTarget(
                                                        screen = "Login",
                                                        input =
                                                            DslScreenKitAndroidScreenKitLogin
                                                                .Input(),
                                                        callbacks =
                                                            DslScreenKitAndroidScreenKitLogin
                                                                .Callbacks(),
                                                        presentation = "replace",
                                                        transition = NavigationTransition(
                                                            kind = "fade",
                                                            duration = (250.0).toInt(),
                                                            curve = "easeOut",
...
                                                    ), navigationOwner)
                                                } catch (x16: Throwable) {
                                                    if (
                                                        x16 is kotlinx.coroutines.CancellationException
                                                    ) {
                                                        throw x16
                                                    }
                                                    if (error == null) {
                                                        error = catchError(
                                                            x16,
                                                            "Home: element refresh: events.tap",
                                                            "route 0",
                                                        )
                                                    }
                                                }
...
                                        },
                                    ),
                                ) {
                                    Button(
                                        text = "Refresh",
                                        textStyle = SkTextStyle(
                                            fontFamily = "Nunito",
                                            fontSize = 16f,
                                            fontWeight = 600,
...
                                            lineHeight = 1.2f,
                                            color = parseColor(colors.info),
...
                                        ownLabelColor = false,
                                        icon =
                                            SkIconStyle(
                                                SkIconRef("material", "refresh"),
                                                24f,
                                                null,
                                            ),
                                        iconPosition = "start",
                                        iconSpacing = 8f,
                                        variant = "filled",
                                        decorated = false,
                                        outline = null,
                                        padding = SkInsets(0f, 0f, 0f, 0f),
                                        elevation = 0f,
                                        shadowColor = null,
                                        disabled = false,
                                        disabledStyle = null,
                                        hoverStyle = null,
                                        loading = false,
                                        loadingIndicatorSize = 16f,
                                        loadingIndicatorThickness = 2f,
                                        colors = SkButtonColors(
                                            primary = parseColor(colors.primary),
                                            secondary = parseColor(colors.secondary),
                                            surface = parseColor(colors.secondaryBackground),
                                            outline = parseColor(colors.alternate),
                                            icon = parseColor(colors.primaryText),
                                        ),
...
                                Host(
                                    id = "openFilters",
                                    modifier = Modifier
                                        .skHostAxes(SkHostAxes(hugWidth = true)),
                                    events = HostEvents(
                                        onTap = latestEvent(scope) {
                                            var error: DslErrorView<Any?>? = null
                                            try {
                                                navigation.open(NavigationTarget(
                                                    screen = "Filters",
                                                    input =
                                                        DslScreenKitAndroidScreenKitFilters.Input(),
                                                    callbacks =
                                                        DslScreenKitAndroidScreenKitFilters
                                                            .Callbacks(),
                                                    presentation = "modal",
                                                    transition = NavigationTransition(
                                                        kind = "platformDefault",
                                                        duration = 300,
                                                        curve = "easeInAndOut",
                                                    ),
                                                ), navigationOwner)
                                            } catch (x19: Throwable) {
                                                if (
                                                    x19 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x19
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x19,
                                                        "Home: element openFilters: events.tap",
                                                        "route 0",
                                                    )
                                                }
                                            }
                                        },
                                    ),
                                ) {
                                    Button(
                                        text = "Filters",
                                        textStyle = SkTextStyle(
                                            fontFamily = "Nunito",
                                            fontSize = 16f,
                                            fontWeight = 600,
...
                                            lineHeight = 1.2f,
                                            color = parseColor(colors.info),
...
                                        ownLabelColor = false,
                                        icon = null,
                                        iconPosition = "start",
                                        iconSpacing = 8f,
                                        variant = "outlined",
                                        decorated = false,
                                        outline = null,
                                        padding = SkInsets(0f, 0f, 0f, 0f),
                                        elevation = 0f,
                                        shadowColor = null,
                                        disabled = false,
                                        disabledStyle = null,
                                        hoverStyle = null,
                                        loading = false,
                                        loadingIndicatorSize = 16f,
                                        loadingIndicatorThickness = 2f,
                                        colors = SkButtonColors(
                                            primary = parseColor(colors.primary),
                                            secondary = parseColor(colors.secondary),
                                            surface = parseColor(colors.secondaryBackground),
                                            outline = parseColor(colors.alternate),
                                            icon = parseColor(colors.primaryText),
                                        ),
...
                                Host(
                                    id = "openBasket",
                                    modifier = Modifier
                                        .skHostAxes(SkHostAxes(hugWidth = true)),
                                    events = HostEvents(
                                        onTap = latestEvent(scope) {
                                            var error: DslErrorView<Any?>? = null
...
                                                navigation.open(NavigationTarget(
                                                    screen = "Basket",
                                                    input =
                                                        DslScreenKitAndroidScreenKitBasket.Input(),
                                                    callbacks =
                                                        DslScreenKitAndroidScreenKitBasket
                                                            .Callbacks(),
                                                    presentation = "sheet",
                                                    transition = NavigationTransition(
                                                        kind = "slideUp",
                                                        duration = (300.0).toInt(),
                                                        curve = "easeOut",
                                                    ),
                                                ), navigationOwner)
                                            } catch (x20: Throwable) {
...
                                                    x20 is kotlinx.coroutines.CancellationException
...
                                                    throw x20
...
                                                        x20,
                                                        "Home: element openBasket: events.tap",
                                                        "route 0",
...
                                            }
                                        },
                                    ),
                                ) {
                                    Button(
                                        text = "Basket",
                                        textStyle = SkTextStyle(
                                            fontFamily = "Nunito",
                                            fontSize = 16f,
                                            fontWeight = 600,
                                            italic = false,
                                            letterSpacing = 0f,
                                            lineHeight = 1.2f,
                                            color = parseColor(colors.info),
                                            textAlign = "start",
                                            decoration = "none",
                                            textCase = "original",
                                        ),
                                        ownLabelColor = false,
                                        icon = null,
                                        iconPosition = "start",
                                        iconSpacing = 8f,
                                        variant = "outlined",
                                        decorated = false,
                                        outline = null,
                                        padding = SkInsets(0f, 0f, 0f, 0f),
                                        elevation = 0f,
                                        shadowColor = null,
                                        disabled = false,
                                        disabledStyle = null,
                                        hoverStyle = null,
                                        loading = false,
                                        loadingIndicatorSize = 16f,
                                        loadingIndicatorThickness = 2f,
                                        colors = SkButtonColors(
                                            primary = parseColor(colors.primary),
                                            secondary = parseColor(colors.secondary),
                                            surface = parseColor(colors.secondaryBackground),
                                            outline = parseColor(colors.alternate),
                                            icon = parseColor(colors.primaryText),
                                        ),
                                    )
                                }
                                Host(
                                    id = "leave",
                                    modifier = Modifier
                                        .skHostAxes(SkHostAxes(hugWidth = true)),
                                    events = HostEvents(
                                        onTap = latestEvent(scope) {
                                            var error: DslErrorView<Any?>? = null
                                            try {
...
                                                    screen = "ConfirmLeave",
                                                    input = ktJson
                                                        .decodeFromJsonElement<DslScreenKitAndroidScreenKitConfirmLeave.Input>(
                                                            integralJson(
                                                                "{\"message\":\"Leave the shop?\"}",
                                                            ),
                                                        ),
...
                                                        DslScreenKitAndroidScreenKitConfirmLeave
...
                                                    presentation = "dialog",
...
                                                        kind = "scale",
                                                        duration = (200.0).toInt(),
                                                        curve = "easeOutBack",
...
                                            } catch (x21: Throwable) {
...
                                                    x21 is kotlinx.coroutines.CancellationException
...
                                                    throw x21
...
                                                        x21,
                                                        "Home: element leave: events.tap",
...
                                        },
...
                                ) {
                                    Button(
                                        text = "Leave",
                                        textStyle = SkTextStyle(
                                            fontFamily = "Nunito",
                                            fontSize = 16f,
                                            fontWeight = 600,
                                            italic = false,
                                            letterSpacing = 0f,
                                            lineHeight = 1.2f,
                                            color = parseColor(colors.info),
                                            textAlign = "start",
                                            decoration = "none",
                                            textCase = "original",
                                        ),
                                        ownLabelColor = false,
                                        icon = null,
                                        iconPosition = "start",
                                        iconSpacing = 8f,
                                        variant = "text",
                                        decorated = false,
                                        outline = null,
                                        padding = SkInsets(0f, 0f, 0f, 0f),
                                        elevation = 0f,
                                        shadowColor = null,
                                        disabled = false,
                                        disabledStyle = null,
                                        hoverStyle = null,
                                        loading = false,
                                        loadingIndicatorSize = 16f,
                                        loadingIndicatorThickness = 2f,
                                        colors = SkButtonColors(
                                            primary = parseColor(colors.primary),
                                            secondary = parseColor(colors.secondary),
                                            surface = parseColor(colors.secondaryBackground),
                                            outline = parseColor(colors.alternate),
                                            icon = parseColor(colors.primaryText),
                                        ),
                                    )
                                }
                                Host(
                                    id = "pay",
                                    modifier = Modifier
                                        .skHostAxes(SkHostAxes(hugWidth = true)),
                                    events = HostEvents(
                                        onTap = latestEvent(scope) {
                                            var error: DslErrorView<Any?>? = null
                                            val result = try {
                                                val x25 = DslScreenKitAndroidLogicFrontendCheckout
                                                    .Input(DslScreenKitWebModelsModelsCheckoutInput(
                                                    productIds = cartStore.value.productIds,
                                                ))
                                                DslScreenKitAndroidLogicFrontendCheckout(
                                                    x25,
                                                ).value
                                            } catch (x26: Throwable) {
...
                                                    x26 is kotlinx.coroutines.CancellationException
...
                                                    throw x26
...
                                                        x26,
...
                                                        "logic",
...
                                                DslScreenKitWebModelsModelsZeroOrder()
                                            }
                                            when {
                                                try {
                                                    (result.orderId != "")
                                                } catch (x22: Throwable) {
                                                    if (
                                                        x22 is kotlinx.coroutines.CancellationException
                                                    ) {
                                                        throw x22
                                                    }
                                                    if (error == null) {
                                                        error = catchError(
                                                            x22,
                                                            "Home: element pay: events.tap",
                                                            "route 0 when",
                                                        )
                                                    }
                                                    false
                                                } -> try {
                                                    navigation.open(NavigationTarget(
                                                        screen = "Receipt",
                                                        input = DslScreenKitAndroidScreenKitReceipt
                                                            .Input(
                                                                orderId = result.orderId,
                                                            ),
                                                        callbacks =
                                                            DslScreenKitAndroidScreenKitReceipt
                                                                .Callbacks(),
                                                        presentation = "push",
                                                        transition = NavigationTransition(
                                                            kind = "platformDefault",
                                                            duration = 300,
                                                            curve = "easeInAndOut",
...
                                                    ), navigationOwner)
                                                } catch (x23: Throwable) {
                                                    if (
                                                        x23 is kotlinx.coroutines.CancellationException
                                                    ) {
                                                        throw x23
                                                    }
                                                    if (error == null) {
                                                        error = catchError(
                                                            x23,
                                                            "Home: element pay: events.tap",
                                                            "route 0",
                                                        )
                                                    }
                                                }
                                                else -> try {
                                                    navigation.open(NavigationTarget(
                                                        screen = "Checkout",
                                                        input = DslScreenKitAndroidScreenKitCheckout
                                                            .Input(
                                                                total =
                                                                    (cartStore.value.count)
                                                                        .toDouble(),
                                                            ),
                                                        callbacks =
                                                            DslScreenKitAndroidScreenKitCheckout
                                                                .Callbacks(),
                                                        presentation = "push",
                                                        transition = NavigationTransition(
                                                            kind = "platformDefault",
                                                            duration = 300,
                                                            curve = "easeInAndOut",
                                                        ),
                                                    ), navigationOwner)
                                                } catch (x24: Throwable) {
                                                    if (
                                                        x24 is kotlinx.coroutines.CancellationException
                                                    ) {
                                                        throw x24
                                                    }
                                                    if (error == null) {
                                                        error = catchError(
                                                            x24,
                                                            "Home: element pay: events.tap",
                                                            "route 1",
                                                        )
                                                    }
                                                }
                                            }
                                        },
                                    ),
                                ) {
                                    Button(
                                        text = "Checkout",
                                        textStyle = SkTextStyle(
                                            fontFamily = "Nunito",
                                            fontSize = 16f,
                                            fontWeight = 600,
                                            italic = false,
                                            letterSpacing = 0f,
                                            lineHeight = 1.2f,
                                            color = parseColor(colors.info),
                                            textAlign = "start",
                                            decoration = "none",
                                            textCase = "original",
                                        ),
                                        ownLabelColor = false,
                                        icon = null,
                                        iconPosition = "start",
                                        iconSpacing = 8f,
                                        variant = "elevated",
                                        decorated = false,
                                        outline = null,
                                        padding = SkInsets(0f, 0f, 0f, 0f),
                                        elevation = 0f,
                                        shadowColor = null,
                                        disabled = false,
                                        disabledStyle = null,
                                        hoverStyle = null,
                                        loading = false,
                                        loadingIndicatorSize = 16f,
                                        loadingIndicatorThickness = 2f,
                                        colors = SkButtonColors(
                                            primary = parseColor(colors.primary),
                                            secondary = parseColor(colors.secondary),
                                            surface = parseColor(colors.secondaryBackground),
                                            outline = parseColor(colors.alternate),
                                            icon = parseColor(colors.primaryText),
                                        ),
                                    )
                                }
                                Host(
                                    id = "openSettings",
                                    modifier = Modifier
                                        .skHostAxes(SkHostAxes(hugWidth = true)),
                                    events = HostEvents(
                                        onTap = latestEvent(scope) {
                                            var error: DslErrorView<Any?>? = null
                                            try {
                                                navigation.open(NavigationTarget(
                                                    screen = "Settings",
                                                    input =
                                                        DslScreenKitAndroidScreenKitSettings
                                                            .Input(),
...
                                                        DslScreenKitAndroidScreenKitSettings
...
                                                        kind = "slideLeft",
                                                        duration = (300.0).toInt(),
...
                                            } catch (x27: Throwable) {
...
                                                    x27 is kotlinx.coroutines.CancellationException
...
                                                    throw x27
...
                                                        x27,
                                                        "Home: element openSettings: events.tap",
...
                                        },
                                    ),
                                ) {
                                    Button(
                                        text = "Settings",
                                        textStyle = SkTextStyle(
                                            fontFamily = "Nunito",
                                            fontSize = 16f,
                                            fontWeight = 600,
                                            italic = false,
                                            letterSpacing = 0f,
                                            lineHeight = 1.2f,
                                            color = parseColor(colors.info),
                                            textAlign = "start",
                                            decoration = "none",
                                            textCase = "original",
                                        ),
                                        ownLabelColor = false,
                                        icon = null,
                                        iconPosition = "start",
                                        iconSpacing = 8f,
                                        variant = "text",
                                        decorated = false,
                                        outline = null,
                                        padding = SkInsets(0f, 0f, 0f, 0f),
                                        elevation = 0f,
                                        shadowColor = null,
                                        disabled = false,
                                        disabledStyle = null,
                                        hoverStyle = null,
                                        loading = false,
                                        loadingIndicatorSize = 16f,
                                        loadingIndicatorThickness = 2f,
                                        colors = SkButtonColors(
                                            primary = parseColor(colors.primary),
                                            secondary = parseColor(colors.secondary),
                                            surface = parseColor(colors.secondaryBackground),
                                            outline = parseColor(colors.alternate),
                                            icon = parseColor(colors.primaryText),
                                        ),
                                    )
                                }
                                Host(
                                    id = "openGallery",
                                    modifier = Modifier
                                        .skHostAxes(SkHostAxes(hugWidth = true)),
                                    events = HostEvents(
                                        onTap = latestEvent(scope) {
                                            var error: DslErrorView<Any?>? = null
                                            try {
...
                                                    screen = "Gallery",
                                                    input =
                                                        DslScreenKitAndroidScreenKitGallery.Input(),
...
                                                        DslScreenKitAndroidScreenKitGallery
...
                                                        kind = "slideLeft",
                                                        duration = (300.0).toInt(),
...
                                            } catch (x28: Throwable) {
...
                                                    x28 is kotlinx.coroutines.CancellationException
...
                                                    throw x28
...
                                                        x28,
                                                        "Home: element openGallery: events.tap",
                                                        "route 0",
...
                                        },
                                    ),
                                ) {
                                    Button(
                                        text = "Gallery",
                                        textStyle = SkTextStyle(
                                            fontFamily = "Nunito",
                                            fontSize = 16f,
                                            fontWeight = 600,
                                            italic = false,
                                            letterSpacing = 0f,
                                            lineHeight = 1.2f,
                                            color = parseColor(colors.info),
                                            textAlign = "start",
                                            decoration = "none",
                                            textCase = "original",
                                        ),
                                        ownLabelColor = false,
                                        icon = null,
                                        iconPosition = "start",
                                        iconSpacing = 8f,
                                        variant = "text",
                                        decorated = false,
                                        outline = null,
                                        padding = SkInsets(0f, 0f, 0f, 0f),
                                        elevation = 0f,
                                        shadowColor = null,
                                        disabled = false,
                                        disabledStyle = null,
                                        hoverStyle = null,
                                        loading = false,
                                        loadingIndicatorSize = 16f,
                                        loadingIndicatorThickness = 2f,
                                        colors = SkButtonColors(
                                            primary = parseColor(colors.primary),
                                            secondary = parseColor(colors.secondary),
                                            surface = parseColor(colors.secondaryBackground),
                                            outline = parseColor(colors.alternate),
                                            icon = parseColor(colors.primaryText),
                                        ),
                                    )
                                }
                                Host(
                                    id = "help",
                                    modifier = Modifier
                                        .skHostAxes(SkHostAxes(hugWidth = true)),
                                    events = HostEvents(
                                        onTap = latestEvent(scope) {
                                            var error: DslErrorView<Any?>? = null
                                            try {
                                                navigation.openUrl(
                                                    "https://primegraph.ai/help",
                                                    "external",
                                                )
                                            } catch (x29: Throwable) {
                                                if (
                                                    x29 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x29
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x29,
                                                        "Home: element help: events.tap",
                                                        "route 0",
                                                    )
                                                }
                                            }
                                        },
                                    ),
                                ) {
                                    Button(
                                        text = "Help",
                                        textStyle = SkTextStyle(
                                            fontFamily = "Nunito",
                                            fontSize = 16f,
                                            fontWeight = 600,
                                            italic = false,
                                            letterSpacing = 0f,
                                            lineHeight = 1.2f,
                                            color = parseColor(colors.info),
                                            textAlign = "start",
                                            decoration = "none",
                                            textCase = "original",
                                        ),
                                        ownLabelColor = false,
                                        icon = null,
                                        iconPosition = "start",
                                        iconSpacing = 8f,
                                        variant = "text",
                                        decorated = false,
                                        outline = null,
                                        padding = SkInsets(0f, 0f, 0f, 0f),
                                        elevation = 0f,
                                        shadowColor = null,
                                        disabled = false,
                                        disabledStyle = null,
                                        hoverStyle = null,
                                        loading = false,
                                        loadingIndicatorSize = 16f,
                                        loadingIndicatorThickness = 2f,
                                        colors = SkButtonColors(
                                            primary = parseColor(colors.primary),
                                            secondary = parseColor(colors.secondary),
                                            surface = parseColor(colors.secondaryBackground),
                                            outline = parseColor(colors.alternate),
                                            icon = parseColor(colors.primaryText),
                                        ),
                                    )
                                }
                                Host(
                                    id = "info",
                                    modifier = Modifier
                                        .skHostAxes(SkHostAxes(hugWidth = true)),
                                    events = HostEvents(
                                        onTap = latestEvent(scope) {
                                            var error: DslErrorView<Any?>? = null
                                            try {
                                                state = state.copy(showDialog = true)
                                            } catch (x30: Throwable) {
                                                if (
                                                    x30 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x30
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x30,
                                                        "Home: element info: events.tap",
                                                        "assign showDialog",
                                                    )
                                                }
                                            }
                                        },
                                    ),
                                ) {
                                    Button(
                                        text = "Info",
                                        textStyle = SkTextStyle(
                                            fontFamily = "Nunito",
                                            fontSize = 16f,
                                            fontWeight = 600,
                                            italic = false,
                                            letterSpacing = 0f,
                                            lineHeight = 1.2f,
                                            color = parseColor(colors.info),
                                            textAlign = "start",
                                            decoration = "none",
                                            textCase = "original",
                                        ),
                                        ownLabelColor = false,
                                        icon = null,
                                        iconPosition = "start",
                                        iconSpacing = 8f,
                                        variant = "tonal",
                                        decorated = false,
                                        outline = null,
                                        padding = SkInsets(0f, 0f, 0f, 0f),
                                        elevation = 0f,
                                        shadowColor = null,
                                        disabled = false,
                                        disabledStyle = null,
                                        hoverStyle = null,
                                        loading = false,
                                        loadingIndicatorSize = 16f,
                                        loadingIndicatorThickness = 2f,
                                        colors = SkButtonColors(
                                            primary = parseColor(colors.primary),
                                            secondary = parseColor(colors.secondary),
                                            surface = parseColor(colors.secondaryBackground),
                                            outline = parseColor(colors.alternate),
                                            icon = parseColor(colors.primaryText),
                                        ),
                                    )
                                }
                            }
                        }
                        SkLayer {
                            Host(id = "infoDialog", modifier = Modifier.fillMaxSize()) {
                                Dialog(
                                    open = state.showDialog,
                                    kind = "informational",
                                    title = "Heads up",
                                    message = "Your basket is kept on this device.",
                                    confirmText = null,
                                    dismissText = null,
                                    width = null,
                                    height = null,
                                    backgroundColor = parseColor(colors.secondaryBackground),
                                    barrierColor = Color(0x80000000),
                                    modal = true,
                                    dismissible = true,
                                    alignment = BiasAlignment(0f, 0f),
                                    radius = SkCorners(0f, 0f, 0f, 0f),
                                    elevation = 6f,
                                    shadowColor = null,
                                    titleStyle = SkTextStyle(
...
                                        fontSize = 24f,
...
                                        color = parseColor(colors.primaryText),
...
                                    messageStyle = SkTextStyle(
                                        fontFamily = "Nunito Sans",
                                        fontSize = 14f,
                                        fontWeight = 400,
...
                                        lineHeight = 1.5f,
                                        color = parseColor(colors.secondaryText),
...
                                    buttonStyle = SkTextStyle(
                                        fontFamily = "Nunito Sans",
...
                                        fontWeight = 400,
...
                                        lineHeight = 1.5f,
                                        color = parseColor(colors.primary),
...
                                    onDismiss = latestPayloadEvent(scope) { x32 ->
...
                                            Validators.check5(x32, "event")
                                        } catch (x33: Throwable) {
                                            if (x33 is kotlinx.coroutines.CancellationException) {
                                                throw x33
...
                                                    x33,
                                                    "Home: element infoDialog: events.dismiss",
                                                    "seam",
...
                                            state = state.copy(showDialog = false)
                                        } catch (x31: Throwable) {
                                            if (x31 is kotlinx.coroutines.CancellationException) {
                                                throw x31
...
                                                    x31,
                                                    "Home: element infoDialog: events.dismiss",
...
                                ) {}
                            }
                        }
                        SkLayer {
                            Host(id = "savedSnack", modifier = Modifier.fillMaxSize()) {
                                SnackBar(
                                    open = state.showSnack,
                                    message = "Welcome back",
...
                                        fontFamily = "Nunito Sans",
                                        fontSize = 14f,
                                        fontWeight = 400,
...
                                        lineHeight = 1.5f,
                                        color = parseColor(colors.primaryText),
...
                                    actionLabel = null,
                                    actionColor = parseColor(colors.primary),
                                    duration = 3000f,
                                    backgroundColor = parseColor(colors.secondaryBackground),
                                    showCloseIcon = false,
                                    closeColor = parseColor(colors.secondaryText),
                                    closeIcon =
                                        SkIconStyle(SkIconRef("material", "close"), 20f, null),
                                    closeButtonLabel = null,
                                    elevation = 6f,
...
                                    radius = SkCorners(4f, 4f, 4f, 4f),
                                    onDismiss = latestPayloadEvent(scope) { x35 ->
...
                                            Validators.check6(x35, "event")
                                        } catch (x36: Throwable) {
                                            if (x36 is kotlinx.coroutines.CancellationException) {
                                                throw x36
...
                                                    x36,
                                                    "Home: element savedSnack: events.dismiss",
...
                                            state = state.copy(showSnack = false)
                                        } catch (x34: Throwable) {
                                            if (x34 is kotlinx.coroutines.CancellationException) {
                                                throw x34
...
                                                    x34,
                                                    "Home: element savedSnack: events.dismiss",
                                                    "assign showSnack",
...
                        }
                        Host(
                            id = "m3Section",
                            modifier = Modifier
                                .fillMaxWidth()
                                .skHostAxes(SkHostAxes(fillWidth = true, hugHeight = true)),
                        ) {
                            androidx.compose.material3.Card() {
                                Host(id = "m3TopBar") {
                                    androidx.compose.material3.TopAppBar(
                                        title = {
                                            Host(id = "m3TopBarTitle") {
                                                Text(
                                                    text = "Material 3",
                                                    style = SkTextStyle(
                                                        fontFamily = "Nunito Sans",
                                                        fontSize = 14f,
                                                        fontWeight = 400,
                                                        italic = false,
                                                        letterSpacing = 0f,
                                                        lineHeight = 1.5f,
                                                        color = parseColor(colors.primaryText),
                                                        textAlign = "start",
                                                        decoration = "none",
                                                        textCase = "original",
                                                    ),
                                                    paragraphSpacing = 0f,
                                                    maxLines = null,
                                                    overflow = "clip",
                                                    softWrap = true,
                                                    autoSize = false,
                                                    minFontSize = null,
                                                    maxCharacters = null,
                                                    selectable = false,
                                                    numberFormat = null,
                                                    dateFormat = null,
                                                    gradient = null,
                                                    verticalAlign = "top",
                                                    animationDuration = null,
                                                    animationCurve = "easeInAndOut",
...
                                        },
                                        navigationIcon = {
                                            Host(id = "m3TopBarMenu") {
                                                Icon(
                                                    icon = SkIconStyle(
                                                        SkIconRef("material", "menu"),
                                                        24f,
                                                        null,
                                                    ),
                                                    iconColor = parseColor(colors.primaryText),
                                                )
...
                                        },
                                        actions = {
                                            Host(id = "m3TopBarBasket") {
                                                Icon(
                                                    icon = SkIconStyle(
                                                        SkIconRef("material", "shopping_basket"),
                                                        24f,
                                                        null,
                                                    ),
                                                    iconColor = parseColor(colors.primaryText),
...
                                        },
                                    )
                                }
                                Host(id = "m3Search") {
                                    val x41: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x38 ->
                                            var error: DslErrorView<Any?>? = null
                                            var event = Schemas.zeroSchema5()
                                            try {
                                                Validators.check2(x38, "event")
                                                event = ktJson
                                                    .decodeFromJsonElement<Schemas.Schema5>(
                                                        x38,
                                                    )
                                            } catch (x39: Throwable) {
                                                if (
                                                    x39 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x39
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x39,
                                                        "Home: element m3Search: events.change",
                                                        "seam",
                                                    )
                                                }
...
                                            try {
                                                state = state.copy(query = event.`value`)
                                            } catch (x37: Throwable) {
                                                if (
                                                    x37 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x37
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x37,
                                                        "Home: element m3Search: events.change",
                                                        "assign query",
                                                    )
                                                }
...
                                    androidx.compose.material3.TextField(
                                        value = state.query,
                                        singleLine = true,
                                        label = {
                                            Host(id = "m3SearchLabel") {
                                                Text(
                                                    text = "Search with M3",
                                                    style = SkTextStyle(
                                                        fontFamily = "Nunito Sans",
                                                        fontSize = 14f,
                                                        fontWeight = 400,
                                                        italic = false,
                                                        letterSpacing = 0f,
                                                        lineHeight = 1.5f,
                                                        color = parseColor(colors.primaryText),
                                                        textAlign = "start",
                                                        decoration = "none",
                                                        textCase = "original",
                                                    ),
                                                    paragraphSpacing = 0f,
                                                    maxLines = null,
                                                    overflow = "clip",
                                                    softWrap = true,
                                                    autoSize = false,
                                                    minFontSize = null,
                                                    maxCharacters = null,
                                                    selectable = false,
                                                    numberFormat = null,
                                                    dateFormat = null,
                                                    gradient = null,
                                                    verticalAlign = "top",
                                                    animationDuration = null,
                                                    animationCurve = "easeInAndOut",
...
                                        },
                                        onValueChange = { x40 ->
                                            x41(skPayload(M3TextFieldChangeEvent(`value` = x40)))
                                        },
                                    )
                                }
                                Host(id = "m3Notify") {
                                    val x46: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x43 ->
                                            var error: DslErrorView<Any?>? = null
                                            var event = Schemas.zeroSchema3()
                                            try {
                                                Validators.check8(x43, "event")
                                                event = ktJson
                                                    .decodeFromJsonElement<Schemas.Schema3>(
                                                        x43,
                                                    )
                                            } catch (x44: Throwable) {
                                                if (
                                                    x44 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x44
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x44,
                                                        "Home: element m3Notify: events.change",
                                                        "seam",
                                                    )
                                                }
...
                                            try {
                                                state = state.copy(notify = event.`value`)
                                            } catch (x42: Throwable) {
                                                if (
                                                    x42 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x42
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x42,
                                                        "Home: element m3Notify: events.change",
                                                        "assign notify",
                                                    )
                                                }
...
                                    androidx.compose.material3.Switch(
                                        checked = state.notify,
                                        onCheckedChange = { x45 ->
                                            x46(skPayload(M3SwitchChangeEvent(`value` = x45)))
                                        },
                                    )
                                }
                                Host(id = "m3Volume") {
                                    val x51: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x48 ->
                                            var error: DslErrorView<Any?>? = null
                                            var event = Schemas.zeroSchema7()
                                            try {
                                                Validators.check9(x48, "event")
                                                event = ktJson
                                                    .decodeFromJsonElement<Schemas.Schema7>(
                                                        x48,
                                                    )
                                            } catch (x49: Throwable) {
                                                if (
                                                    x49 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x49
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x49,
                                                        "Home: element m3Volume: events.change",
                                                        "seam",
                                                    )
                                                }
...
                                            try {
                                                state = state.copy(volume = event.`value`)
                                            } catch (x47: Throwable) {
                                                if (
                                                    x47 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x47
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x47,
                                                        "Home: element m3Volume: events.change",
                                                        "assign volume",
                                                    )
                                                }
...
                                    androidx.compose.material3.Slider(
                                        value = state.volume.toFloat(),
                                        steps = 19,
                                        onValueChange = { x50 ->
                                            x51(
                                                skPayload(
                                                    M3SliderChangeEvent(`value` = x50.toDouble()),
...
                                        },
                                    )
                                }
                                Host(id = "m3Agree") {
                                    val x56: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x53 ->
                                            var error: DslErrorView<Any?>? = null
                                            var event = Schemas.zeroSchema3()
                                            try {
                                                Validators.check8(x53, "event")
                                                event = ktJson
                                                    .decodeFromJsonElement<Schemas.Schema3>(
                                                        x53,
                                                    )
                                            } catch (x54: Throwable) {
                                                if (
                                                    x54 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x54
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x54,
                                                        "Home: element m3Agree: events.change",
                                                        "seam",
                                                    )
                                                }
...
                                            try {
                                                state = state.copy(notify = event.`value`)
                                            } catch (x52: Throwable) {
                                                if (
                                                    x52 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x52
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x52,
                                                        "Home: element m3Agree: events.change",
                                                        "assign notify",
                                                    )
                                                }
...
                                    androidx.compose.material3.Checkbox(
                                        checked = state.notify,
                                        onCheckedChange = { x55 ->
                                            x56(skPayload(M3CheckboxChangeEvent(`value` = x55)))
                                        },
                                    )
                                }
                                Host(id = "m3Kitchen") {
                                    androidx.compose.material3.FilterChip(
                                        selected = (state.category == "kitchen"),
                                        label = {
                                            Host(id = "m3KitchenLabel") {
                                                Text(
                                                    text = "Kitchen",
                                                    style = SkTextStyle(
                                                        fontFamily = "Nunito Sans",
                                                        fontSize = 14f,
                                                        fontWeight = 400,
                                                        italic = false,
                                                        letterSpacing = 0f,
                                                        lineHeight = 1.5f,
                                                        color = parseColor(colors.primaryText),
                                                        textAlign = "start",
                                                        decoration = "none",
                                                        textCase = "original",
...
                                                    paragraphSpacing = 0f,
                                                    maxLines = null,
                                                    overflow = "clip",
                                                    softWrap = true,
                                                    autoSize = false,
                                                    minFontSize = null,
                                                    maxCharacters = null,
                                                    selectable = false,
                                                    numberFormat = null,
                                                    dateFormat = null,
                                                    gradient = null,
                                                    verticalAlign = "top",
                                                    animationDuration = null,
                                                    animationCurve = "easeInAndOut",
                                                )
                                            }
                                        },
                                        onClick = latestEvent(scope) {
                                            var error: DslErrorView<Any?>? = null
                                            try {
                                                state = state.copy(category = "kitchen")
                                            } catch (x57: Throwable) {
                                                if (
                                                    x57 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x57
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x57,
                                                        "Home: element m3Kitchen: events.click",
                                                        "assign category",
...
                                            }
                                        },
                                    )
                                }
                                Host(id = "m3Loading") {
                                    androidx.compose.material3.LinearProgressIndicator(
                                        progress = {
                                            (Runtime.numberDiv(state.volume, 100.0)).toFloat()
                                        },
                                        strokeCap = androidx.compose.ui.graphics.StrokeCap.Round,
                                    )
                                }
                                Host(id = "m3Categories") {
                                    androidx.compose.material3.SingleChoiceSegmentedButtonRow() {
                                        Host(id = "m3CategoryAll") {
                                            SegmentedButton(
                                                shape =
                                                    androidx.compose.material3
                                                        .SegmentedButtonDefaults
                                                            .itemShape(
                                                                index = 0,
                                                                count = 2,
                                                            ),
                                                selected = (state.category == "all"),
                                                label = {
                                                    Host(id = "m3CategoryAllLabel") {
                                                        Text(
                                                            text = "All",
                                                            style = SkTextStyle(
                                                                fontFamily = "Nunito Sans",
                                                                fontSize = 14f,
                                                                fontWeight = 400,
                                                                italic = false,
                                                                letterSpacing = 0f,
                                                                lineHeight = 1.5f,
                                                                color =
                                                                    parseColor(colors.primaryText),
                                                                textAlign = "start",
                                                                decoration = "none",
                                                                textCase = "original",
                                                            ),
                                                            paragraphSpacing = 0f,
                                                            maxLines = null,
                                                            overflow = "clip",
                                                            softWrap = true,
                                                            autoSize = false,
                                                            minFontSize = null,
                                                            maxCharacters = null,
                                                            selectable = false,
                                                            numberFormat = null,
                                                            dateFormat = null,
                                                            gradient = null,
                                                            verticalAlign = "top",
                                                            animationDuration = null,
                                                            animationCurve = "easeInAndOut",
...
                                                },
                                                onClick = latestEvent(scope) {
                                                    var error: DslErrorView<Any?>? = null
                                                    try {
                                                        state = state.copy(category = "all")
                                                    } catch (x58: Throwable) {
                                                        if (
                                                            x58 is kotlinx.coroutines.CancellationException
                                                        ) {
                                                            throw x58
                                                        }
                                                        if (error == null) {
                                                            error = catchError(
                                                                x58,
                                                                "Home: element m3CategoryAll: events.click",
                                                                "assign category",
                                                            )
                                                        }
...
                                                },
                                            )
                                        }
                                        Host(id = "m3CategoryGarden") {
                                            SegmentedButton(
                                                shape =
                                                    androidx.compose.material3
                                                        .SegmentedButtonDefaults
                                                            .itemShape(
                                                                index = 1,
                                                                count = 2,
                                                            ),
                                                selected = (state.category == "garden"),
                                                label = {
                                                    Host(id = "m3CategoryGardenLabel") {
                                                        Text(
                                                            text = "Garden",
                                                            style = SkTextStyle(
                                                                fontFamily = "Nunito Sans",
                                                                fontSize = 14f,
                                                                fontWeight = 400,
                                                                italic = false,
                                                                letterSpacing = 0f,
                                                                lineHeight = 1.5f,
                                                                color =
                                                                    parseColor(colors.primaryText),
                                                                textAlign = "start",
                                                                decoration = "none",
                                                                textCase = "original",
                                                            ),
                                                            paragraphSpacing = 0f,
                                                            maxLines = null,
                                                            overflow = "clip",
                                                            softWrap = true,
                                                            autoSize = false,
                                                            minFontSize = null,
                                                            maxCharacters = null,
                                                            selectable = false,
                                                            numberFormat = null,
                                                            dateFormat = null,
                                                            gradient = null,
                                                            verticalAlign = "top",
                                                            animationDuration = null,
                                                            animationCurve = "easeInAndOut",
...
                                                },
                                                onClick = latestEvent(scope) {
                                                    var error: DslErrorView<Any?>? = null
                                                    try {
                                                        state = state.copy(category = "garden")
                                                    } catch (x59: Throwable) {
                                                        if (
                                                            x59 is kotlinx.coroutines.CancellationException
                                                        ) {
                                                            throw x59
                                                        }
                                                        if (error == null) {
                                                            error = catchError(
                                                                x59,
                                                                "Home: element m3CategoryGarden: events.click",
                                                                "assign category",
                                                            )
                                                        }
                                                    }
                                                },
                                            )
                                        }
...
                                Host(id = "m3Delivery") {
                                    androidx.compose.material3.DatePicker(
                                        state = androidx.compose.material3.rememberDatePickerState(
                                            initialSelectedDateMillis = 1768435200000L,
                                        ),
                                        showModeToggle = false,
                                        title = {
                                            Host(id = "m3DeliveryTitle") {
                                                Text(
                                                    text = "Delivery day",
                                                    style = SkTextStyle(
                                                        fontFamily = "Nunito Sans",
                                                        fontSize = 14f,
                                                        fontWeight = 400,
                                                        italic = false,
                                                        letterSpacing = 0f,
                                                        lineHeight = 1.5f,
                                                        color = parseColor(colors.primaryText),
                                                        textAlign = "start",
                                                        decoration = "none",
                                                        textCase = "original",
                                                    ),
                                                    paragraphSpacing = 0f,
                                                    maxLines = null,
                                                    overflow = "clip",
                                                    softWrap = true,
                                                    autoSize = false,
                                                    minFontSize = null,
                                                    maxCharacters = null,
                                                    selectable = false,
                                                    numberFormat = null,
                                                    dateFormat = null,
                                                    gradient = null,
                                                    verticalAlign = "top",
                                                    animationDuration = null,
                                                    animationCurve = "easeInAndOut",
                                                )
                                            }
                                        },
                                    )
                                }
                                Host(id = "m3Save") {
                                    androidx.compose.material3.Button(
                                        enabled = (state.notify == false),
                                        onClick = latestEvent(scope) {
                                            var error: DslErrorView<Any?>? = null
                                            try {
                                                state = state.copy(showSnack = true)
                                            } catch (x60: Throwable) {
                                                if (
                                                    x60 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x60
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x60,
                                                        "Home: element m3Save: events.click",
                                                        "assign showSnack",
                                                    )
                                                }
                                            }
                                        },
                                    ) {
                                        Host(id = "m3SaveLabel") {
...
                                                text = "Save preferences",
...
                                Host(id = "m3Tabs") {
                                    androidx.compose.material3.NavigationBar() {
                                        Host(id = "m3TabShop") {
                                            NavigationBarItem(
                                                selected = true,
                                                icon = {
                                                    Host(id = "m3TabShopIcon") {
                                                        Icon(
                                                            icon = SkIconStyle(
                                                                SkIconRef("material", "storefront"),
                                                                24f,
                                                                null,
                                                            ),
                                                            iconColor =
                                                                parseColor(colors.primaryText),
...
                                                label = {
                                                    Host(id = "m3TabShopLabel") {
...
                                                            text = "Shop",
...
                                                onClick = {},
                                            )
                                        }
                                        Host(id = "m3TabSettings") {
                                            NavigationBarItem(
                                                selected = false,
                                                icon = {
                                                    Host(id = "m3TabSettingsIcon") {
                                                        Icon(
                                                            icon = SkIconStyle(
                                                                SkIconRef("material", "settings"),
                                                                24f,
                                                                null,
                                                            ),
                                                            iconColor =
                                                                parseColor(colors.primaryText),
                                                        )
                                                    }
                                                },
                                                label = {
                                                    Host(id = "m3TabSettingsLabel") {
...
                                                            text = "Settings",
...
                                                onClick = latestEvent(scope) {
...
                                                        navigation.open(NavigationTarget(
                                                            screen = "Settings",
                                                            input =
                                                                DslScreenKitAndroidScreenKitSettings
                                                                    .Input(),
                                                            callbacks =
                                                                DslScreenKitAndroidScreenKitSettings
                                                                    .Callbacks(),
                                                            presentation = "push",
                                                            transition = NavigationTransition(
                                                                kind = "platformDefault",
                                                                duration = 300,
                                                                curve = "easeInAndOut",
                                                            ),
                                                        ), navigationOwner)
                                                    } catch (x61: Throwable) {
...
                                                            x61 is kotlinx.coroutines.CancellationException
...
                                                            throw x61
...
                                                                x61,
                                                                "Home: element m3TabSettings: events.click",
                                                                "route 0",
...
                                    }
                                }
                                Host(id = "m3Overlays") {
                                    ConditionalBuilder() {
                                        if ((state.showDialog && state.notify)) {
                                            Host(id = "m3Confirm") {
                                                androidx.compose.material3.AlertDialog(
                                                    confirmButton = {
                                                        Host(id = "m3ConfirmOk") {
                                                            androidx.compose.material3.TextButton(
                                                                onClick = latestEvent(scope) {
                                                                    var error: DslErrorView<Any?>? =
                                                                        null
                                                                    try {
                                                                        state = state.copy(
                                                                            notify = false,
                                                                        )
                                                                    } catch (x63: Throwable) {
                                                                        if (
                                                                            x63 is kotlinx.coroutines.CancellationException
                                                                        ) {
                                                                            throw x63
                                                                        }
                                                                        if (error == null) {
                                                                            error = catchError(
                                                                                x63,
                                                                                "Home: element m3ConfirmOk: events.click",
                                                                                "assign notify",
                                                                            )
                                                                        }
                                                                    }
                                                                    try {
                                                                        state = state.copy(
                                                                            showDialog = false,
                                                                        )
                                                                    } catch (x64: Throwable) {
                                                                        if (
                                                                            x64 is kotlinx.coroutines.CancellationException
                                                                        ) {
                                                                            throw x64
                                                                        }
                                                                        if (error == null) {
                                                                            error = catchError(
                                                                                x64,
                                                                                "Home: element m3ConfirmOk: events.click",
                                                                                "assign showDialog",
                                                                            )
                                                                        }
                                                                    }
                                                                },
                                                            ) {
                                                                Host(id = "m3ConfirmOkLabel") {
                                                                    Text(
                                                                        text = "Turn off",
                                                                        style = SkTextStyle(
                                                                            fontFamily =
                                                                                "Nunito Sans",
                                                                            fontSize = 14f,
                                                                            fontWeight = 400,
                                                                            italic = false,
                                                                            letterSpacing = 0f,
                                                                            lineHeight = 1.5f,
                                                                            color = parseColor(
                                                                                colors.primaryText,
                                                                            ),
                                                                            textAlign = "start",
                                                                            decoration = "none",
                                                                            textCase = "original",
                                                                        ),
                                                                        paragraphSpacing = 0f,
                                                                        maxLines = null,
                                                                        overflow = "clip",
                                                                        softWrap = true,
                                                                        autoSize = false,
                                                                        minFontSize = null,
                                                                        maxCharacters = null,
                                                                        selectable = false,
                                                                        numberFormat = null,
                                                                        dateFormat = null,
                                                                        gradient = null,
                                                                        verticalAlign = "top",
                                                                        animationDuration = null,
                                                                        animationCurve =
                                                                            "easeInAndOut",
                                                                    )
                                                                }
                                                            }
...
                                                    },
                                                    title = {
                                                        Host(id = "m3ConfirmTitle") {
                                                            Text(
                                                                text = "Turn off notifications?",
                                                                style = SkTextStyle(
                                                                    fontFamily = "Nunito Sans",
                                                                    fontSize = 14f,
                                                                    fontWeight = 400,
                                                                    italic = false,
                                                                    letterSpacing = 0f,
                                                                    lineHeight = 1.5f,
                                                                    color = parseColor(
                                                                        colors.primaryText,
                                                                    ),
                                                                    textAlign = "start",
                                                                    decoration = "none",
                                                                    textCase = "original",
                                                                ),
                                                                paragraphSpacing = 0f,
                                                                maxLines = null,
                                                                overflow = "clip",
                                                                softWrap = true,
                                                                autoSize = false,
                                                                minFontSize = null,
                                                                maxCharacters = null,
                                                                selectable = false,
                                                                numberFormat = null,
                                                                dateFormat = null,
                                                                gradient = null,
                                                                verticalAlign = "top",
                                                                animationDuration = null,
                                                                animationCurve = "easeInAndOut",
...
                                                    },
                                                    text = {
                                                        Host(id = "m3ConfirmText") {
                                                            Text(
                                                                text =
                                                                    "You will not hear about new arrivals.",
                                                                style = SkTextStyle(
                                                                    fontFamily = "Nunito Sans",
                                                                    fontSize = 14f,
                                                                    fontWeight = 400,
                                                                    italic = false,
                                                                    letterSpacing = 0f,
                                                                    lineHeight = 1.5f,
                                                                    color = parseColor(
                                                                        colors.primaryText,
                                                                    ),
                                                                    textAlign = "start",
                                                                    decoration = "none",
                                                                    textCase = "original",
                                                                ),
                                                                paragraphSpacing = 0f,
                                                                maxLines = null,
                                                                overflow = "clip",
                                                                softWrap = true,
                                                                autoSize = false,
                                                                minFontSize = null,
                                                                maxCharacters = null,
                                                                selectable = false,
                                                                numberFormat = null,
                                                                dateFormat = null,
                                                                gradient = null,
                                                                verticalAlign = "top",
                                                                animationDuration = null,
                                                                animationCurve = "easeInAndOut",
                                                            )
                                                        }
                                                    },
                                                    onDismissRequest = latestEvent(scope) {
                                                        var error: DslErrorView<Any?>? = null
                                                        try {
                                                            state = state.copy(showDialog = false)
                                                        } catch (x62: Throwable) {
                                                            if (
                                                                x62 is kotlinx.coroutines.CancellationException
                                                            ) {
                                                                throw x62
                                                            }
                                                            if (error == null) {
                                                                error = catchError(
                                                                    x62,
                                                                    "Home: element m3Confirm: events.dismissRequest",
                                                                    "assign showDialog",
                                                                )
                                                            }
                                                        }
                                                    },
                                                )
                                            }
                                        } else if (state.showSheet) {
                                            Host(id = "m3Sheet") {
                                                androidx.compose.material3.ModalBottomSheet(
                                                    onDismissRequest = latestEvent(scope) {
                                                        var error: DslErrorView<Any?>? = null
                                                        try {
                                                            state = state.copy(showSheet = false)
                                                        } catch (x65: Throwable) {
                                                            if (
                                                                x65 is kotlinx.coroutines.CancellationException
                                                            ) {
                                                                throw x65
                                                            }
                                                            if (error == null) {
                                                                error = catchError(
                                                                    x65,
                                                                    "Home: element m3Sheet: events.dismissRequest",
                                                                    "assign showSheet",
                                                                )
                                                            }
                                                        }
                                                    },
                                                ) {
                                                    Host(id = "m3SheetText") {
                                                        Text(
                                                            text =
                                                                "Swipe down to close the basket preview",
                                                            style = SkTextStyle(
                                                                fontFamily = "Nunito Sans",
                                                                fontSize = 14f,
                                                                fontWeight = 400,
                                                                italic = false,
                                                                letterSpacing = 0f,
                                                                lineHeight = 1.5f,
                                                                color =
                                                                    parseColor(colors.primaryText),
                                                                textAlign = "start",
                                                                decoration = "none",
                                                                textCase = "original",
                                                            ),
                                                            paragraphSpacing = 0f,
                                                            maxLines = null,
                                                            overflow = "clip",
                                                            softWrap = true,
                                                            autoSize = false,
                                                            minFontSize = null,
                                                            maxCharacters = null,
                                                            selectable = false,
                                                            numberFormat = null,
                                                            dateFormat = null,
                                                            gradient = null,
                                                            verticalAlign = "top",
                                                            animationDuration = null,
                                                            animationCurve = "easeInAndOut",
                                                        )
```
Imports: import androidx.compose.runtime.CompositionLocalProvider; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.LocalAnimations; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.rememberAnimations; import androidx.compose.material3.NavigationBarItem; import androidx.compose.material3.SegmentedButton; import androidx.compose.runtime.Composable; import androidx.compose.ui.BiasAlignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.Runtime; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.NavigationTarget; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.NavigationTransition; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.AnimationValues; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Barcode; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Button; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Calendar; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Card; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Chart; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Column; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.ConditionalBuilder; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Dialog; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.DrawingPad; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.DropDown; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.HostAnimation; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.HostEvents; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.HostLook; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Image; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.ListView; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.LottieAnimation; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Map; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Markdown; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.PdfViewer; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Row; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkButtonColors; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkChartAxis; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkChartBar; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkChartPie; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkChartPoint; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkChartSeries; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkCorners; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkDecoration; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkFieldDecoration; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkImage; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkInsets; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkLayer; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkOption; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkPaint; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkRefreshLook; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkSize; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkStackChild; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkStackEnd; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkStackMiddle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkStroke; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkSwitchColors; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkSwitchSize; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTab; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTabButton; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Slider; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SnackBar; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SpringEasing; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Stack; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Switch; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.TabBar; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.TextField; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.chartLabel; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.chartValue; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.itemsIndexed; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skElevation; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.theme.ThemeBand; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.json.JsonElement
Runtime helpers: CompositionLocalProvider, numberDiv

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen handler.routes


#### Fields
- routes: ScreenKitRoutesList, required

##### ScreenKitRoutesList - Ordered route table of a handler; the first matching route wins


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

### screen handler.emit
Component event raised to the host; components only, null otherwise

#### Fields
- emit: ScreenKitEmit, optional, nullable: true - Component event raised to the host; components only, null otherwise

##### ScreenKitEmit - Raises one of the declared events of the enclosing component to its host
- event: string, required - Name of an event the enclosing component declares
- payload: string, required - DSL expression forming the event payload


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### screen.handler.emit (cardRoot.tap emit (dsl-screen-kit-web))
DSL:
```
emit:
  event: opened
  payload: '${{ "productId": input.product.id }}'
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/components/ProductCard.tsx
      events={
        {
          tap: latestHandler(
            latestHandlers,
            "ProductCard: element cardRoot: events.tap",
            async () => {
              let error: DslErrorView<any> | null = null;
              try {
                events.opened({ "productId": input.product.id });
              } catch (x1) {
                if (error === null) {
                  error = catchError(x1, "ProductCard: element cardRoot: events.tap", "emit");
                }
              }
            },
          ),
        }
      }
```
Imports: import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';
##### screen.handler.emit (cardRoot.tap emit (dsl-screen-kit-ios))
DSL:
```
emit:
  event: opened
  payload: '${{ "productId": input.product.id }}'
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/Components/Components.ProductCard.swift
                events: HostEvents(
                    onTap: latestHandlers.handler(
                        "ProductCard: element cardRoot: events.tap",
                        "ProductCard: element cardRoot: events.tap"
                    ) {
                        events.opened(OpenedPayload(productId: input.product.id))
                    }
                ),
```
##### screen.handler.emit (cardRoot.tap emit (dsl-screen-kit-android))
DSL:
```
emit:
  event: opened
  payload: '${{ "productId": input.product.id }}'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/components/ProductCard.kt
            events = HostEvents(
                onTap = latestEvent(scope) {
                    var error: DslErrorView<Any?>? = null
                    try {
                        events.opened(OpenedPayload(productId = input.product.id))
                    } catch (x2: Throwable) {
                        if (x2 is kotlinx.coroutines.CancellationException) {
                            throw x2
                        }
                        if (error == null) {
                            error =
                                catchError(x2, "ProductCard: element cardRoot: events.tap", "emit")
                        }
                    }
                },
            ),
```
Imports: import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.HostEvents; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen handler.requestPermissions


#### Fields
- requestPermissions: ScreenKitPermissionsList, optional

##### ScreenKitPermissionsList - Permissions a handler requests on demand


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### screen.handler.requestPermissions (Home.Appear requestPermissions (dsl-screen-kit-ios))
DSL:
```
requestPermissions:
  - photos
```
Swift / swiftui:
```
--- App/App/Info.plist
	<key>NSPhotoLibraryUsageDescription</key>
	<string>Pick a photo of the product you are looking for</string>
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
    @Environment(Permissions.self) private var permissions
...
        permissions.request(["photos"])
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
#if canImport(Photos)
import Photos
#endif
...
        case "photos":
            return await requestPhotos()
...
#else
    return "unavailable"
#endif
}

private func requestPhotos() async -> String {
#if os(iOS)
    switch await PHPhotoLibrary.requestAuthorization(for: .readWrite) {
    case .authorized:
        return "granted"
    case .limited:
        return "limited"
    case .restricted:
        return "restricted"
    default:
        return "denied"
    }
```
Imports: import Photos
##### screen.handler.requestPermissions (pageRecord.tap requestPermissions (dsl-screen-kit-android))
DSL:
```
requestPermissions:
  - microphone
```
Kotlin / compose:
```
--- src/main/AndroidManifest.xml
    <uses-permission android:name="android.permission.RECORD_AUDIO" />
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
    "microphone" to listOf(
        ManifestPermission("android.permission.RECORD_AUDIO", 1, null),
    ),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Gallery.kt
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.LocalPermissions
...
        val permissions = LocalPermissions.current
...
                                                    events = HostEvents(
                                                        onTap = latestEvent(scope) {
                                                            permissions.request(
                                                                listOf("microphone"),
                                                            )
                                                        },
                                                    ),
```
Imports: import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.LocalPermissions; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.HostEvents

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

