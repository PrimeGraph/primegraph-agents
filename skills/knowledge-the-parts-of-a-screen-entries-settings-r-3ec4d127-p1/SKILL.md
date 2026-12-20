---
name: knowledge-the-parts-of-a-screen-entries-settings-r-3ec4d127-p1
description: "Reference text the PrimeGraph agents load at their start; it is never invoked by hand."
user-invocable: false
---

### screen route.back
One row of a route table; the first route whose condition holds wins Returns to the previous screen

#### Facts
Part of ScreenKitRoute.

#### Fields
##### ScreenKitBackTarget - Returns to the previous screen
- kind: one of "back", required
- result: string, optional, nullable: true - DSL expression forming the value handed back to the previous screen; null returns nothing


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### screen.route.back (productBack.tap route 0 (dsl-screen-kit-web))
DSL:
```
routes:
  - target:
      kind: back
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Product.tsx
import type { EventHandlers } from '../../../runtime/screen-kit.ts';
import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';
import type { DslErrorView } from '@primegraph/core';
...
import { useNavigation } from '../app/navigation.tsx';
...
import { useLayoutEffect, useState } from 'react';
...
  const nav = useNavigation();
  const [latestHandlers] = useState<EventHandlers>(() => ({
    drawing: new Map(),
    committed: new Map(),
  }));
  latestHandlers.drawing = new Map();
  useLayoutEffect(() => {
    latestHandlers.committed = latestHandlers.drawing;
  });
...
            events={
              {
                tap: latestHandler(
                  latestHandlers,
                  "Product: element productBack: events.tap",
                  async () => {
                    let error: DslErrorView<any> | null = null;
                    try {
                      nav.back();
                    } catch (x1) {
                      if (error === null) {
                        error = catchError(x1, "Product: element productBack: events.tap", "route 0");
                      }
                    }
                  },
                ),
              }
            }
```
Imports: import type { EventHandlers } from '../../../runtime/screen-kit.ts';; import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { useNavigation } from '../app/navigation.tsx';; import { useLayoutEffect, useState } from 'react';
##### screen.route.back (productBack.tap route 0 (dsl-screen-kit-ios))
DSL:
```
routes:
  - target:
      kind: back
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/Screens/Screens.Product.swift
                        Host(
                            id: "productBack",
                            events: HostEvents(
                                onTap: latestHandlers.handler(
                                    "Product: element productBack: events.tap",
                                    "Product: element productBack: events.tap"
                                ) {
                                    navigation.back(from: navigationOwner)
                                }
                            )
                        ) {
```
##### screen.route.back (productBack.tap route 0 (dsl-screen-kit-android))
DSL:
```
routes:
  - target:
      kind: back
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Product.kt
                        events = HostEvents(
                            onTap = latestEvent(scope) {
                                var error: DslErrorView<Any?>? = null
                                try {
                                    navigation.back(null, navigationOwner)
                                } catch (x6: Throwable) {
                                    if (x6 is kotlinx.coroutines.CancellationException) {
                                        throw x6
                                    }
                                    if (error == null) {
                                        error = catchError(
                                            x6,
                                            "Product: element productBack: events.tap",
                                            "route 0",
                                        )
                                    }
                                }
                            },
                        ),
```
Imports: import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.HostEvents; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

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
                                                ktJson.decodeFromJsonElement<Schemas.Schema5>(x38)
                                        } catch (x39: Throwable) {
                                            if (x39 is kotlinx.coroutines.CancellationException) {
                                                throw x39
...
                                                    x39,
...
                                        } catch (x37: Throwable) {
                                            if (x37 is kotlinx.coroutines.CancellationException) {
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
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x43)
                                        } catch (x44: Throwable) {
                                            if (x44 is kotlinx.coroutines.CancellationException) {
                                                throw x44
...
                                                    x44,
...
                                        } catch (x42: Throwable) {
                                            if (x42 is kotlinx.coroutines.CancellationException) {
                                                throw x42
...
                                                    x42,
...
                                    onCheckedChange = { x45 ->
                                        x46(skPayload(M3SwitchChangeEvent(`value` = x45)))
...
                                val x47 = state.volume.toFloat()
                                val x48 = androidx.compose.material3.rememberSliderState(
                                    value = x47,
...
                                x48.value = x47
                                val x53: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x50 ->
...
                                            Validators.check9(x50, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema7>(x50)
                                        } catch (x51: Throwable) {
                                            if (x51 is kotlinx.coroutines.CancellationException) {
                                                throw x51
...
                                                    x51,
...
                                        } catch (x49: Throwable) {
                                            if (x49 is kotlinx.coroutines.CancellationException) {
                                                throw x49
...
                                                    x49,
...
                                    state = x48,
                                    onValueChange = { x52 ->
                                        x53(
...
                                                M3SliderChangeEvent(`value` = x52.toDouble()),
...
                                val x58: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x55 ->
...
                                            Validators.check8(x55, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x55)
                                        } catch (x56: Throwable) {
                                            if (x56 is kotlinx.coroutines.CancellationException) {
                                                throw x56
...
                                                    x56,
...
                                        } catch (x54: Throwable) {
                                            if (x54 is kotlinx.coroutines.CancellationException) {
                                                throw x54
...
                                                    x54,
...
                                    onCheckedChange = { x57 ->
                                        x58(skPayload(M3CheckboxChangeEvent(`value` = x57)))
...
                                        } catch (x59: Throwable) {
                                            if (x59 is kotlinx.coroutines.CancellationException) {
                                                throw x59
...
                                                    x59,
...
                                val x64: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x61 ->
...
                                            Validators.check8(x61, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x61)
                                        } catch (x62: Throwable) {
                                            if (x62 is kotlinx.coroutines.CancellationException) {
                                                throw x62
...
                                                    x62,
...
                                        } catch (x60: Throwable) {
                                            if (x60 is kotlinx.coroutines.CancellationException) {
                                                throw x60
...
                                                    x60,
...
                                    onExpandedChange = { x63 ->
                                        x64(
...
                                                    `value` = x63,
...
                                            } catch (x65: Throwable) {
...
                                                    x65 is kotlinx.coroutines.CancellationException
...
                                                    throw x65
...
                                                        x65,
...
                                                } catch (x66: Throwable) {
...
                                                        x66 is kotlinx.coroutines.CancellationException
...
                                                        throw x66
...
                                                            x66,
...
                                val x67 = (state.searchOpen ?: false)
                                val x68 = androidx.compose.material3.rememberSearchBarState(
                                    initialValue = if (x67) {
...
                                LaunchedEffect(x67) {
                                    if (x67) {
                                        x68.animateToExpanded()
...
                                        x68.animateToCollapsed()
...
                                val x73: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x70 ->
...
                                            Validators.check8(x70, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x70)
                                        } catch (x71: Throwable) {
                                            if (x71 is kotlinx.coroutines.CancellationException) {
                                                throw x71
...
                                                    x71,
...
                                        } catch (x69: Throwable) {
                                            if (x69 is kotlinx.coroutines.CancellationException) {
                                                throw x69
...
                                                    x69,
...
                                LaunchedEffect(x68) {
                                    snapshotFlow { x68.currentValue }.drop(1).collect { x72 ->
                                        x73(
...
                                                        x72 == androidx.compose.material3.SearchBarValue.Expanded,
...
                                val x79: @Composable () -> Unit = {
                                    val x78: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x75 ->
...
                                                Validators.check2(x75, "event")
...
                                                        x75,
...
                                            } catch (x76: Throwable) {
...
                                                    x76 is kotlinx.coroutines.CancellationException
...
                                                    throw x76
...
                                                        x76,
...
                                            } catch (x74: Throwable) {
...
                                                    x74 is kotlinx.coroutines.CancellationException
...
                                                    throw x74
...
                                                        x74,
...
                                        onValueChange = { x77 ->
                                            x78(skPayload(M3TextFieldChangeEvent(`value` = x77)))
...
                                androidx.compose.material3.SearchBar(state = x68, inputField = x79)
...
                                    state = x68,
                                    inputField = x79,
...
                                val x80 = (state.searchOpen ?: false)
                                val x81 = androidx.compose.material3.rememberSearchBarState(
                                    initialValue = if (x80) {
...
                                LaunchedEffect(x80) {
                                    if (x80) {
                                        x81.animateToExpanded()
...
                                        x81.animateToCollapsed()
...
                                val x86: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x83 ->
...
                                            Validators.check8(x83, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x83)
                                        } catch (x84: Throwable) {
                                            if (x84 is kotlinx.coroutines.CancellationException) {
                                                throw x84
...
                                                    x84,
...
                                        } catch (x82: Throwable) {
                                            if (x82 is kotlinx.coroutines.CancellationException) {
                                                throw x82
...
                                                    x82,
...
                                LaunchedEffect(x81) {
                                    snapshotFlow { x81.currentValue }.drop(1).collect { x85 ->
                                        x86(
...
                                                        x85 == androidx.compose.material3.SearchBarValue.Expanded,
...
                                val x87: @Composable () -> Unit = {
...
                                androidx.compose.material3.SearchBar(state = x81, inputField = x87)
...
                                    state = x81,
                                    inputField = x87,
...
                                            } catch (x88: Throwable) {
...
                                                    x88 is kotlinx.coroutines.CancellationException
...
                                                    throw x88
...
                                                        x88,
...
                                            } catch (x89: Throwable) {
...
                                                    x89 is kotlinx.coroutines.CancellationException
...
                                                    throw x89
...
                                                        x89,
...
                                        } catch (x90: Throwable) {
                                            if (x90 is kotlinx.coroutines.CancellationException) {
                                                throw x90
...
                                                    x90,
...
                                            } catch (x91: Throwable) {
...
                                                    x91 is kotlinx.coroutines.CancellationException
...
                                                    throw x91
...
                                                        x91,
...
                                                                } catch (x93: Throwable) {
...
                                                                        x93 is kotlinx.coroutines.CancellationException
...
                                                                        throw x93
...
                                                                            x93,
...
                                                                } catch (x94: Throwable) {
...
                                                                        x94 is kotlinx.coroutines.CancellationException
...
                                                                        throw x94
...
                                                                            x94,
...
                                                        } catch (x92: Throwable) {
...
                                                                x92 is kotlinx.coroutines.CancellationException
...
                                                                throw x92
...
                                                                    x92,
...
                                                        } catch (x95: Throwable) {
...
                                                                x95 is kotlinx.coroutines.CancellationException
...
                                                                throw x95
...
                                                                    x95,
```
Imports: import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.HostEvents; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import kotlinx.serialization.json.JsonElement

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
                          runtime.validateSchema(Schemas.schemaOfSchema2, x3, 'event');
...
                          runtime.validateSchema(Schemas.schemaOfSchema3, x3, 'event');
...
                      let event = Schemas.zeroOfSchema1();
...
                        event = Schemas.Schema1FromJSON(runtime.validateSchema(Schemas.schemaOfSchema1, x3, 'event'));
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
                                                ktJson.decodeFromJsonElement<Schemas.Schema5>(x38)
                                        } catch (x39: Throwable) {
                                            if (x39 is kotlinx.coroutines.CancellationException) {
                                                throw x39
...
                                                    x39,
...
                                        } catch (x37: Throwable) {
                                            if (x37 is kotlinx.coroutines.CancellationException) {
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
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x43)
                                        } catch (x44: Throwable) {
                                            if (x44 is kotlinx.coroutines.CancellationException) {
                                                throw x44
...
                                                    x44,
...
                                        } catch (x42: Throwable) {
                                            if (x42 is kotlinx.coroutines.CancellationException) {
                                                throw x42
...
                                                    x42,
...
                                    onCheckedChange = { x45 ->
                                        x46(skPayload(M3SwitchChangeEvent(`value` = x45)))
...
                                val x47 = state.volume.toFloat()
                                val x48 = androidx.compose.material3.rememberSliderState(
                                    value = x47,
...
                                x48.value = x47
                                val x53: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x50 ->
...
                                            Validators.check9(x50, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema7>(x50)
                                        } catch (x51: Throwable) {
                                            if (x51 is kotlinx.coroutines.CancellationException) {
                                                throw x51
...
                                                    x51,
...
                                        } catch (x49: Throwable) {
                                            if (x49 is kotlinx.coroutines.CancellationException) {
                                                throw x49
...
                                                    x49,
...
                                    state = x48,
                                    onValueChange = { x52 ->
                                        x53(
...
                                                M3SliderChangeEvent(`value` = x52.toDouble()),
...
                                val x58: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x55 ->
...
                                            Validators.check8(x55, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x55)
                                        } catch (x56: Throwable) {
                                            if (x56 is kotlinx.coroutines.CancellationException) {
                                                throw x56
...
                                                    x56,
...
                                        } catch (x54: Throwable) {
                                            if (x54 is kotlinx.coroutines.CancellationException) {
                                                throw x54
...
                                                    x54,
...
                                    onCheckedChange = { x57 ->
                                        x58(skPayload(M3CheckboxChangeEvent(`value` = x57)))
...
                                        } catch (x59: Throwable) {
                                            if (x59 is kotlinx.coroutines.CancellationException) {
                                                throw x59
...
                                                    x59,
...
                                val x64: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x61 ->
...
                                            Validators.check8(x61, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x61)
                                        } catch (x62: Throwable) {
                                            if (x62 is kotlinx.coroutines.CancellationException) {
                                                throw x62
...
                                                    x62,
...
                                        } catch (x60: Throwable) {
                                            if (x60 is kotlinx.coroutines.CancellationException) {
                                                throw x60
...
                                                    x60,
...
                                    onExpandedChange = { x63 ->
                                        x64(
...
                                                    `value` = x63,
...
                                            } catch (x65: Throwable) {
...
                                                    x65 is kotlinx.coroutines.CancellationException
...
                                                    throw x65
...
                                                        x65,
...
                                                } catch (x66: Throwable) {
...
                                                        x66 is kotlinx.coroutines.CancellationException
...
                                                        throw x66
...
                                                            x66,
...
                                val x67 = (state.searchOpen ?: false)
                                val x68 = androidx.compose.material3.rememberSearchBarState(
                                    initialValue = if (x67) {
...
                                LaunchedEffect(x67) {
                                    if (x67) {
                                        x68.animateToExpanded()
...
                                        x68.animateToCollapsed()
...
                                val x73: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x70 ->
...
                                            Validators.check8(x70, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x70)
                                        } catch (x71: Throwable) {
                                            if (x71 is kotlinx.coroutines.CancellationException) {
                                                throw x71
...
                                                    x71,
...
                                        } catch (x69: Throwable) {
                                            if (x69 is kotlinx.coroutines.CancellationException) {
                                                throw x69
...
                                                    x69,
...
                                LaunchedEffect(x68) {
                                    snapshotFlow { x68.currentValue }.drop(1).collect { x72 ->
                                        x73(
...
                                                        x72 == androidx.compose.material3.SearchBarValue.Expanded,
...
                                val x79: @Composable () -> Unit = {
                                    val x78: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x75 ->
...
                                            var event = Schemas.zeroSchema5()
...
                                                Validators.check2(x75, "event")
...
                                                    .decodeFromJsonElement<Schemas.Schema5>(
                                                        x75,
...
                                            } catch (x76: Throwable) {
...
                                                    x76 is kotlinx.coroutines.CancellationException
...
                                                    throw x76
...
                                                        x76,
...
                                            } catch (x74: Throwable) {
...
                                                    x74 is kotlinx.coroutines.CancellationException
...
                                                    throw x74
...
                                                        x74,
...
                                        onValueChange = { x77 ->
                                            x78(skPayload(M3TextFieldChangeEvent(`value` = x77)))
...
                                androidx.compose.material3.SearchBar(state = x68, inputField = x79)
...
                                    state = x68,
                                    inputField = x79,
...
                                val x80 = (state.searchOpen ?: false)
                                val x81 = androidx.compose.material3.rememberSearchBarState(
                                    initialValue = if (x80) {
...
                                LaunchedEffect(x80) {
                                    if (x80) {
                                        x81.animateToExpanded()
...
                                        x81.animateToCollapsed()
...
                                val x86: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x83 ->
...
                                            Validators.check8(x83, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x83)
                                        } catch (x84: Throwable) {
                                            if (x84 is kotlinx.coroutines.CancellationException) {
                                                throw x84
...
                                                    x84,
...
                                        } catch (x82: Throwable) {
                                            if (x82 is kotlinx.coroutines.CancellationException) {
                                                throw x82
...
                                                    x82,
...
                                LaunchedEffect(x81) {
                                    snapshotFlow { x81.currentValue }.drop(1).collect { x85 ->
                                        x86(
...
                                                        x85 == androidx.compose.material3.SearchBarValue.Expanded,
...
                                val x87: @Composable () -> Unit = {
...
                                androidx.compose.material3.SearchBar(state = x81, inputField = x87)
...
                                    state = x81,
                                    inputField = x87,
...
                                            } catch (x88: Throwable) {
...
                                                    x88 is kotlinx.coroutines.CancellationException
...
                                                    throw x88
...
                                                        x88,
...
                                            } catch (x89: Throwable) {
...
                                                    x89 is kotlinx.coroutines.CancellationException
...
                                                    throw x89
...
                                                        x89,
...
                                        } catch (x90: Throwable) {
                                            if (x90 is kotlinx.coroutines.CancellationException) {
                                                throw x90
...
                                                    x90,
...
                                            } catch (x91: Throwable) {
...
                                                    x91 is kotlinx.coroutines.CancellationException
...
                                                    throw x91
...
                                                        x91,
...
                                                                } catch (x93: Throwable) {
...
                                                                        x93 is kotlinx.coroutines.CancellationException
...
                                                                        throw x93
...
                                                                            x93,
...
                                                                } catch (x94: Throwable) {
...
                                                                        x94 is kotlinx.coroutines.CancellationException
...
                                                                        throw x94
...
                                                                            x94,
...
                                                        } catch (x92: Throwable) {
...
                                                                x92 is kotlinx.coroutines.CancellationException
...
                                                                throw x92
...
                                                                    x92,
...
                                                        } catch (x95: Throwable) {
...
                                                                x95 is kotlinx.coroutines.CancellationException
...
                                                                throw x95
...
                                                                    x95,
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomBars.kt
                                    var event = Schemas.zeroSchema5()
...
                                        event = ktJson.decodeFromJsonElement<Schemas.Schema5>(x20)
...
                                    var event = Schemas.zeroSchema5()
...
                                        event = ktJson.decodeFromJsonElement<Schemas.Schema5>(x33)
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/SignUp.kt
                                var event = Schemas.zeroSchema5()
...
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema5>(x6)
...
                                var event = Schemas.zeroSchema5()
...
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema5>(x13)
```
Imports: import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.Search as DslScreenKitAndroidLogicFrontendSearch; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonObject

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
                            const x3 = true;
                            setState((prev) => ({ ...prev, showSnack: x3 }));
...
                              error = catchError(x4, "Home: element refresh: events.tap", "assign showSnack");
...
                          animations.restart("favIcon", "pop");
                          let x5 = false;
                          try {
                            x5 = result.isGuest;
                          } catch (x6) {
                            if (error === null) {
                              error = catchError(x6, "Home: element refresh: events.tap", "route 0 when");
                            }
                          }
                          if (x5) {
...
                            } catch (x7) {
...
                                error = catchError(x7, "Home: element refresh: events.tap", "route 0");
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
                                                ktJson.decodeFromJsonElement<Schemas.Schema5>(x38)
                                        } catch (x39: Throwable) {
                                            if (x39 is kotlinx.coroutines.CancellationException) {
                                                throw x39
...
                                                    x39,
...
                                        } catch (x37: Throwable) {
                                            if (x37 is kotlinx.coroutines.CancellationException) {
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
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x43)
                                        } catch (x44: Throwable) {
                                            if (x44 is kotlinx.coroutines.CancellationException) {
                                                throw x44
...
                                                    x44,
...
                                        } catch (x42: Throwable) {
                                            if (x42 is kotlinx.coroutines.CancellationException) {
                                                throw x42
...
                                                    x42,
...
                                    onCheckedChange = { x45 ->
                                        x46(skPayload(M3SwitchChangeEvent(`value` = x45)))
...
                                val x47 = state.volume.toFloat()
                                val x48 = androidx.compose.material3.rememberSliderState(
                                    value = x47,
...
                                x48.value = x47
                                val x53: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x50 ->
...
                                            Validators.check9(x50, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema7>(x50)
                                        } catch (x51: Throwable) {
                                            if (x51 is kotlinx.coroutines.CancellationException) {
                                                throw x51
...
                                                    x51,
...
                                        } catch (x49: Throwable) {
                                            if (x49 is kotlinx.coroutines.CancellationException) {
                                                throw x49
...
                                                    x49,
...
                                    state = x48,
                                    onValueChange = { x52 ->
                                        x53(
...
                                                M3SliderChangeEvent(`value` = x52.toDouble()),
...
                                val x58: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x55 ->
...
                                            Validators.check8(x55, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x55)
                                        } catch (x56: Throwable) {
                                            if (x56 is kotlinx.coroutines.CancellationException) {
                                                throw x56
...
                                                    x56,
...
                                        } catch (x54: Throwable) {
                                            if (x54 is kotlinx.coroutines.CancellationException) {
                                                throw x54
...
                                                    x54,
...
                                    onCheckedChange = { x57 ->
                                        x58(skPayload(M3CheckboxChangeEvent(`value` = x57)))
...
                                        } catch (x59: Throwable) {
                                            if (x59 is kotlinx.coroutines.CancellationException) {
                                                throw x59
...
                                                    x59,
...
                                val x64: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x61 ->
...
                                            Validators.check8(x61, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x61)
                                        } catch (x62: Throwable) {
                                            if (x62 is kotlinx.coroutines.CancellationException) {
                                                throw x62
...
                                                    x62,
...
                                        } catch (x60: Throwable) {
                                            if (x60 is kotlinx.coroutines.CancellationException) {
                                                throw x60
...
                                                    x60,
...
                                    onExpandedChange = { x63 ->
                                        x64(
...
                                                    `value` = x63,
...
                                            } catch (x65: Throwable) {
...
                                                    x65 is kotlinx.coroutines.CancellationException
...
                                                    throw x65
...
                                                        x65,
...
                                                } catch (x66: Throwable) {
...
                                                        x66 is kotlinx.coroutines.CancellationException
...
                                                        throw x66
...
                                                            x66,
...
                                val x67 = (state.searchOpen ?: false)
                                val x68 = androidx.compose.material3.rememberSearchBarState(
                                    initialValue = if (x67) {
...
                                LaunchedEffect(x67) {
                                    if (x67) {
                                        x68.animateToExpanded()
...
                                        x68.animateToCollapsed()
...
                                val x73: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x70 ->
...
                                            Validators.check8(x70, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x70)
                                        } catch (x71: Throwable) {
                                            if (x71 is kotlinx.coroutines.CancellationException) {
                                                throw x71
...
                                                    x71,
...
                                        } catch (x69: Throwable) {
                                            if (x69 is kotlinx.coroutines.CancellationException) {
                                                throw x69
...
                                                    x69,
...
                                LaunchedEffect(x68) {
                                    snapshotFlow { x68.currentValue }.drop(1).collect { x72 ->
                                        x73(
...
                                                        x72 == androidx.compose.material3.SearchBarValue.Expanded,
...
                                val x79: @Composable () -> Unit = {
                                    val x78: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x75 ->
...
                                                Validators.check2(x75, "event")
...
                                                        x75,
...
                                            } catch (x76: Throwable) {
...
                                                    x76 is kotlinx.coroutines.CancellationException
...
                                                    throw x76
...
                                                        x76,
...
                                            } catch (x74: Throwable) {
...
                                                    x74 is kotlinx.coroutines.CancellationException
...
                                                    throw x74
...
                                                        x74,
...
                                        onValueChange = { x77 ->
                                            x78(skPayload(M3TextFieldChangeEvent(`value` = x77)))
...
                                androidx.compose.material3.SearchBar(state = x68, inputField = x79)
...
                                    state = x68,
                                    inputField = x79,
...
                                val x80 = (state.searchOpen ?: false)
                                val x81 = androidx.compose.material3.rememberSearchBarState(
                                    initialValue = if (x80) {
...
                                LaunchedEffect(x80) {
                                    if (x80) {
                                        x81.animateToExpanded()
...
                                        x81.animateToCollapsed()
...
                                val x86: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x83 ->
...
                                            Validators.check8(x83, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x83)
                                        } catch (x84: Throwable) {
                                            if (x84 is kotlinx.coroutines.CancellationException) {
                                                throw x84
...
                                                    x84,
...
                                        } catch (x82: Throwable) {
                                            if (x82 is kotlinx.coroutines.CancellationException) {
                                                throw x82
...
                                                    x82,
...
                                LaunchedEffect(x81) {
                                    snapshotFlow { x81.currentValue }.drop(1).collect { x85 ->
                                        x86(
...
                                                        x85 == androidx.compose.material3.SearchBarValue.Expanded,
...
                                val x87: @Composable () -> Unit = {
...
                                androidx.compose.material3.SearchBar(state = x81, inputField = x87)
...
                                    state = x81,
                                    inputField = x87,
...
                                            } catch (x88: Throwable) {
...
                                                    x88 is kotlinx.coroutines.CancellationException
...
                                                    throw x88
...
                                                        x88,
...
                                            } catch (x89: Throwable) {
...
                                                    x89 is kotlinx.coroutines.CancellationException
...
                                                    throw x89
...
                                                        x89,
...
                                        } catch (x90: Throwable) {
                                            if (x90 is kotlinx.coroutines.CancellationException) {
                                                throw x90
...
                                                    x90,
...
                                            } catch (x91: Throwable) {
...
                                                    x91 is kotlinx.coroutines.CancellationException
...
                                                    throw x91
...
                                                        x91,
...
                                                                } catch (x93: Throwable) {
...
                                                                        x93 is kotlinx.coroutines.CancellationException
...
                                                                        throw x93
...
                                                                            x93,
...
                                                                } catch (x94: Throwable) {
...
                                                                        x94 is kotlinx.coroutines.CancellationException
...
                                                                        throw x94
...
                                                                            x94,
...
                                                        } catch (x92: Throwable) {
...
                                                                x92 is kotlinx.coroutines.CancellationException
...
                                                                throw x92
...
                                                                    x92,
...
                                                        } catch (x95: Throwable) {
...
                                                                x95 is kotlinx.coroutines.CancellationException
...
                                                                throw x95
...
                                                                    x95,
```
Imports: import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import kotlinx.serialization.json.JsonElement

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

