---
name: knowledge-the-parts-of-a-screen-entries-settings-r-61e3ba1c-p0
description: "Reference text the PrimeGraph agents load at their start; it is never invoked by hand."
user-invocable: false
---

## The parts of a screen: entries, settings, routes, handlers and state

### screen entry.web
An entry subscription of a screen; on its source it optionally runs logic, writes the state, requests permissions, then evaluates the route table, in the order of a handler; a step that fails is skipped and the first failure is kept in `error`, as for a handler A screen event of the web platform

#### Facts
Part of ScreenKitEntry.

#### Fields
##### ScreenKitWebEntrySource - A screen event of the web platform
- kind: one of "web", required
- event: ScreenKitWebScreenEvent, required

##### ScreenKitWebScreenEvent - Screen lifecycle events the web platform (React + react-router) delivers; routeOpen is subscribed through the webRoute entry source, which carries the route
Members: "routeClose", "appear", "disappear", "resume", "pause", "resize", "breakpointChange", "orientationChange", "themeChange", "localeChange", "online", "offline"


#### What it compiles into
Not emitted for Kotlin / compose: the emitter emits it only for TypeScript / react.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at theme.templates.Landing.value:
```yaml
kind: screen
entry: []
```

### screen entry.webRoute
An entry subscription of a screen; on its source it optionally runs logic, writes the state, requests permissions, then evaluates the route table, in the order of a handler; a step that fails is skipped and the first failure is kept in `error`, as for a handler The routeOpen screen event of the web platform, fired when the router matches the declared route and mounts the screen, including the initial load; the route is part of the subscription, so the screens of a graph are hung on one router built from these routes

#### Facts
Part of ScreenKitEntry.

#### Fields
##### ScreenKitWebRouteEntrySource - The routeOpen screen event of the web platform, fired when the router matches the declared route and mounts the screen, including the initial load; the route is part of the subscription, so the screens of a graph are hung on one router built from these routes
- kind: one of "webRoute", required
- route: ScreenKitWebRoute, required

##### ScreenKitWebRoute - A route of the web router that opens the screen; path and parameters follow the HTTP transport path spec
- path: string, required - OpenAPI path template of the route
- parameters: ScreenKitWebRouteParametersList, required


#### What it compiles into
Not emitted for Kotlin / compose: the emitter emits it only for TypeScript / react.

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen entry.webNotFound
An entry subscription of a screen; on its source it optionally runs logic, writes the state, requests permissions, then evaluates the route table, in the order of a handler; a step that fails is skipped and the first failure is kept in `error`, as for a handler Web only: fired when the client router matches no webRoute of the graph or of its ScreenKit dependencies; the event carries the path and the query of the unmatched URL; at most one per graph, the graph's own wins over its dependencies'

#### Facts
Part of ScreenKitEntry.

#### Fields
##### ScreenKitWebNotFoundEntrySource - Web only: fired when the client router matches no webRoute of the graph or of its ScreenKit dependencies; the event carries the path and the query of the unmatched URL; at most one per graph, the graph's own wins over its dependencies'
- kind: one of "webNotFound", required


#### What it compiles into
Not emitted for Kotlin / compose: the emitter emits it only for TypeScript / react.

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen entry.ios
An entry subscription of a screen; on its source it optionally runs logic, writes the state, requests permissions, then evaluates the route table, in the order of a handler; a step that fails is skipped and the first failure is kept in `error`, as for a handler A screen event of the iOS platform

#### Facts
Part of ScreenKitEntry.

#### Fields
##### ScreenKitIosEntrySource - A screen event of the iOS platform
- kind: one of "ios", required
- event: ScreenKitIosScreenEvent, required
- uriPattern: string, optional, nullable: true - The absolute URI template a deepLink subscription answers, with `{param}` placeholders (RFC 3986 scheme and host, e.g. `myapp://orders/{id}`); the emit matches it in `.onOpenURL` and declares its scheme in the app's URL types (an https pattern in the associated domains); null for every other event
- parameters: ScreenKitWebRouteParametersList, optional, nullable: true - Path and query parameters of a deepLink subscription, declared as a web route declares them (every `{param}` of the URI template once with in path, query parameters with in query, each with a schema and a required flag); they type `event.params` and `event.query`; null for every other event

##### ScreenKitIosScreenEvent - Screen lifecycle events the iOS platform (SwiftUI) delivers
Members: "start", "appear", "disappear", "resume", "pause", "deepLink", "resize", "breakpointChange", "orientationChange", "themeChange", "localeChange", "fontScaleChange", "online", "offline", "keyboardShow", "keyboardHide", "shake", "permissionResult"

##### ScreenKitWebRouteParametersList - Path and query parameters of a web route; every path template placeholder is declared once with in path


#### What it compiles into
Not emitted for Kotlin / compose: the emitter emits it only for Swift / swiftui.

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen entry.android
An entry subscription of a screen; on its source it optionally runs logic, writes the state, requests permissions, then evaluates the route table, in the order of a handler; a step that fails is skipped and the first failure is kept in `error`, as for a handler A screen event of the Android platform

#### Facts
Part of ScreenKitEntry.

#### Fields
##### ScreenKitAndroidEntrySource - A screen event of the Android platform
- kind: one of "android", required
- event: ScreenKitAndroidScreenEvent, required
- backMode: ScreenKitBackMode, optional, nullable: true - Behaviour of a back subscription; null for every other event
- uriPattern: string, optional, nullable: true - The absolute URI template a deepLink subscription answers, with `{param}` placeholders (RFC 3986 scheme and host, e.g. `myapp://orders/{id}`); the emit declares it as the destination's deep link and the app's intent filter; null for every other event
- parameters: ScreenKitWebRouteParametersList, optional, nullable: true - Path and query parameters of a deepLink subscription, declared as a web route declares them (every `{param}` of the URI template once with in path, query parameters with in query, each with a schema and a required flag); they type `event.params` and `event.query`; null for every other event

##### ScreenKitAndroidScreenEvent - Screen lifecycle events the Android platform (Jetpack Compose) delivers
Members: "start", "appear", "disappear", "resume", "pause", "back", "deepLink", "resize", "breakpointChange", "orientationChange", "themeChange", "localeChange", "fontScaleChange", "online", "offline", "keyboardShow", "keyboardHide", "permissionResult"

##### ScreenKitBackMode - How a back subscription behaves; intercept cancels the platform pop, notify observes it
Members: "intercept", "notify"

##### ScreenKitWebRouteParametersList - Path and query parameters of a web route; every path template placeholder is declared once with in path


#### What it compiles into
##### screen.entry.android (Home.Started (dsl-screen-kit-android))
DSL:
```
entry:
  - name: Started
    source:
      kind: android
      event: start
    logic:
      call: dsl-screen-kit-android-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/App.kt
                    HomeStartedEntry()
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
import androidx.compose.runtime.DisposableEffect
...
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.LoadHome as DslScreenKitAndroidLogicFrontendLoadHome
...
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Login as DslScreenKitAndroidScreenKitLogin
...
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.stores.LocalCartStore
...
/** `Home`: the entry Started, subscribed to start. */
@Composable
fun HomeStartedEntry() {
    val cartStore = LocalCartStore.current
    val navigation = LocalNavigation.current
    val handler: suspend () -> Unit = {
        var state = ktJson.decodeFromJsonElement<DslScreenKitAndroidScreenKitHome.State>(
            integralJson(
                "{\"userId\":\"\",\"query\":\"\",\"items\":[],\"category\":\"all\",\"notify\":false,\"volume\":50,\"showDialog\":false,\"showSnack\":false,\"showSheet\":false,\"draft\":{\"total\":0,\"counts\":[1,2]}}",
            ),
        )
        var error: DslErrorView<Any?>? = null
        val result = try {
            val x3 = DslScreenKitAndroidLogicFrontendLoadHome.Input(userId = state.userId)
            DslScreenKitAndroidLogicFrontendLoadHome(
                x3,
                DslScreenKitAndroidLogicFrontendLoadHome.Callbacks(
                    setItems = { _ -> },
                    setCart = { value ->
                        cartStore.set(
                            com.github.primegraph.dslscreenkitandroidscreenkit
                                .DslScreenKitAndroidScreenKit.screen_kit.stores.CartStore
                                    .Value(
                                        productIds = value.productIds,
                                        count = value.count,
                                    ),
                        )
                    },
                ),
            )
        } catch (x4: Throwable) {
            if (x4 is kotlinx.coroutines.CancellationException) {
                throw x4
            }
            if (error == null) {
                error = catchError(x4, "Home: entry Started", "logic")
            }
            DslScreenKitAndroidLogicFrontendLoadHome.zeroOutput()
        }
        when {
            try {
                result.isGuest
            } catch (x1: Throwable) {
                if (x1 is kotlinx.coroutines.CancellationException) {
                    throw x1
                }
                if (error == null) {
                    error = catchError(x1, "Home: entry Started", "route 0 when")
                }
                false
            } -> try {
                navigation.open(NavigationTarget(
                    screen = "Login",
                    input = DslScreenKitAndroidScreenKitLogin.Input(),
                    callbacks = DslScreenKitAndroidScreenKitLogin.Callbacks(),
                    presentation = "replace",
                    transition = NavigationTransition(
                        kind = "fade",
                        duration = (300.0).toInt(),
                        curve = "easeInAndOut",
                    ),
                ), NavigationOwner.Root)
            } catch (x2: Throwable) {
                if (x2 is kotlinx.coroutines.CancellationException) {
                    throw x2
                }
                if (error == null) {
                    error = catchError(x2, "Home: entry Started", "route 0")
                }
            }
        }
    }
    val latest = rememberUpdatedState(handler)
    var x5 by rememberSaveable { mutableStateOf(false) }
    DisposableEffect(Unit) {
        if (!x5) {
            x5 = true
            enqueueEvent(navigation.scope) {
                latest.value()
            }
        }
        onDispose {}
    }
}
...
            val x7 = DslScreenKitAndroidLogicFrontendSearch.Input(query = state.query)
...
                x7,
...
        } catch (x8: Throwable) {
            if (x8 is kotlinx.coroutines.CancellationException) {
                throw x8
...
                error = catchError(x8, "Home: entry Appear", "logic")
...
        } catch (x6: Throwable) {
            if (x6 is kotlinx.coroutines.CancellationException) {
                throw x6
...
                error = catchError(x6, "Home: entry Appear", "assign showSnack")
...
        } catch (x9: Throwable) {
            if (x9 is kotlinx.coroutines.CancellationException) {
                throw x9
...
                error = catchError(x9, "Home: entry Back", "assign showDialog")
...
        } catch (x10: Throwable) {
            if (x10 is kotlinx.coroutines.CancellationException) {
                throw x10
...
                error = catchError(x10, "Home: entry OrderLink", "route 0")
...
    var x11 by rememberSaveable { mutableStateOf(false) }
...
        val x12 = entry.arguments?.let { x13 ->
            BundleCompat.getParcelable(x13, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x11 && x12 != null) {
            x11 = true
            val x14 = buildMap<String, Any?> {
...
                        url = x12.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x14))),
...
        } catch (x15: Throwable) {
            if (x15 is kotlinx.coroutines.CancellationException) {
                throw x15
...
                error = catchError(x15, "Home: entry Resized", "assign showSheet")
...
    val x16 = LocalDensity.current
    val x17 = LocalWindowInfo.current.containerSize
    val x18 = rememberUpdatedState(x17)
...
        snapshotFlow { x18.value }.drop(1).collect { x19 ->
...
                        width = with(x16) { x19.width.toDp().value.toDouble() },
                        height = with(x16) { x19.height.toDp().value.toDouble() },
...
            } catch (x20: Throwable) {
                if (x20 is kotlinx.coroutines.CancellationException) {
                    throw x20
...
                    error = catchError(x20, "Home: entry PermissionAnswered", "route 0 when")
...
            } catch (x21: Throwable) {
                if (x21 is kotlinx.coroutines.CancellationException) {
                    throw x21
...
                    error = catchError(x21, "Home: entry PermissionAnswered", "route 0")
...
    val x22 = LocalPermissions.current
    LaunchedEffect(x22) {
        x22.results.collect { x23 ->
...
                            it.value == x23.permission
...
                            it.value == x23.status
...
        } catch (x24: Throwable) {
            if (x24 is kotlinx.coroutines.CancellationException) {
                throw x24
...
                error = catchError(x24, "Product: entry ProductLink", "route 0")
...
    var x25 by rememberSaveable { mutableStateOf(false) }
...
        val x26 = entry.arguments?.let { x27 ->
            BundleCompat.getParcelable(x27, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x25 && x26 != null) {
            x25 = true
            val x28 = buildMap<String, Any?> {
...
            val x29 = buildMap<String, Any?> {
                x26.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x26.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x28))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x29))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
fun startDestination(): String = "Home"
```
Imports: import androidx.compose.runtime.DisposableEffect; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.LoadHome as DslScreenKitAndroidLogicFrontendLoadHome; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Login as DslScreenKitAndroidScreenKitLogin; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.stores.LocalCartStore; import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.platform.LocalDensity; import androidx.compose.ui.platform.LocalWindowInfo; import androidx.core.os.BundleCompat; import androidx.navigation.NavController; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent
Runtime helpers: DisposableEffect
##### screen.entry.android (Home.Appear (dsl-screen-kit-android))
DSL:
```
entry:
  - name: Appear
    source:
      kind: android
      event: appear
    logic:
      call: dsl-screen-kit-android-logic.yaml#/Search
      input: '${{ "query": state.query }}'
      callbacks: {}
    assign:
      - path: showSnack
        value: 'true'
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.compose.LifecycleEventEffect
...
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.Search as DslScreenKitAndroidLogicFrontendSearch
...
/** `Home`: the entry Appear, subscribed to appear. */
...
fun HomeAppearEntry() {
...
            val x7 = DslScreenKitAndroidLogicFrontendSearch.Input(query = state.query)
            DslScreenKitAndroidLogicFrontendSearch(
                x7,
            )
        } catch (x8: Throwable) {
            if (x8 is kotlinx.coroutines.CancellationException) {
                throw x8
            }
            if (error == null) {
                error = catchError(x8, "Home: entry Appear", "logic")
            }
        }
        try {
            state = state.copy(showSnack = true)
...
                error = catchError(x6, "Home: entry Appear", "assign showSnack")
...
    LifecycleEventEffect(Lifecycle.Event.ON_RESUME) {
        enqueueEvent(navigation.scope) {
            latest.value()
        }
    }
}

/** `Home`: the entry Back, subscribed to back. */
@Composable
fun HomeBackEntry() {
    val navigation = LocalNavigation.current
    val handler: suspend () -> Unit = {
        var state by ScreenStates.Home.entryState(
            ktJson.decodeFromJsonElement<DslScreenKitAndroidScreenKitHome.State>(
                integralJson(
                    "{\"userId\":\"\",\"query\":\"\",\"items\":[],\"category\":\"all\",\"notify\":false,\"volume\":50,\"showDialog\":false,\"showSnack\":false,\"showSheet\":false,\"draft\":{\"total\":0,\"counts\":[1,2]}}",
                ),
            ),
        )
        var error: DslErrorView<Any?>? = null
        try {
            state = state.copy(showDialog = true)
        } catch (x9: Throwable) {
            if (x9 is kotlinx.coroutines.CancellationException) {
                throw x9
            }
            if (error == null) {
                error = catchError(x9, "Home: entry Back", "assign showDialog")
            }
        }
    }
    val latest = rememberUpdatedState(handler)
...
        } catch (x10: Throwable) {
            if (x10 is kotlinx.coroutines.CancellationException) {
                throw x10
...
                error = catchError(x10, "Home: entry OrderLink", "route 0")
...
    var x11 by rememberSaveable { mutableStateOf(false) }
...
        val x12 = entry.arguments?.let { x13 ->
            BundleCompat.getParcelable(x13, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x11 && x12 != null) {
            x11 = true
            val x14 = buildMap<String, Any?> {
...
                        url = x12.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x14))),
...
        } catch (x15: Throwable) {
            if (x15 is kotlinx.coroutines.CancellationException) {
                throw x15
...
                error = catchError(x15, "Home: entry Resized", "assign showSheet")
...
    val x16 = LocalDensity.current
    val x17 = LocalWindowInfo.current.containerSize
    val x18 = rememberUpdatedState(x17)
...
        snapshotFlow { x18.value }.drop(1).collect { x19 ->
...
                        width = with(x16) { x19.width.toDp().value.toDouble() },
                        height = with(x16) { x19.height.toDp().value.toDouble() },
...
            } catch (x20: Throwable) {
                if (x20 is kotlinx.coroutines.CancellationException) {
                    throw x20
...
                    error = catchError(x20, "Home: entry PermissionAnswered", "route 0 when")
...
            } catch (x21: Throwable) {
                if (x21 is kotlinx.coroutines.CancellationException) {
                    throw x21
...
                    error = catchError(x21, "Home: entry PermissionAnswered", "route 0")
...
    val x22 = LocalPermissions.current
    LaunchedEffect(x22) {
        x22.results.collect { x23 ->
...
                            it.value == x23.permission
...
                            it.value == x23.status
...
        } catch (x24: Throwable) {
            if (x24 is kotlinx.coroutines.CancellationException) {
                throw x24
...
                error = catchError(x24, "Product: entry ProductLink", "route 0")
...
    var x25 by rememberSaveable { mutableStateOf(false) }
...
        val x26 = entry.arguments?.let { x27 ->
            BundleCompat.getParcelable(x27, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x25 && x26 != null) {
            x25 = true
            val x28 = buildMap<String, Any?> {
...
            val x29 = buildMap<String, Any?> {
                x26.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x26.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x28))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x29))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
    HomeAppearEntry()
```
Imports: import androidx.lifecycle.Lifecycle; import androidx.lifecycle.compose.LifecycleEventEffect; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.Search as DslScreenKitAndroidLogicFrontendSearch; import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.platform.LocalDensity; import androidx.compose.ui.platform.LocalWindowInfo; import androidx.core.os.BundleCompat; import androidx.navigation.NavController; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent
##### screen.entry.android (Home.Back (dsl-screen-kit-android))
DSL:
```
entry:
  - name: Back
    source:
      kind: android
      event: back
      backMode: intercept
    assign:
      - path: showDialog
        value: 'true'
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
import androidx.activity.compose.BackHandler
...
/** `Home`: the entry Back, subscribed to back. */
@Composable
fun HomeBackEntry() {
    val navigation = LocalNavigation.current
    val handler: suspend () -> Unit = {
        var state by ScreenStates.Home.entryState(
            ktJson.decodeFromJsonElement<DslScreenKitAndroidScreenKitHome.State>(
                integralJson(
                    "{\"userId\":\"\",\"query\":\"\",\"items\":[],\"category\":\"all\",\"notify\":false,\"volume\":50,\"showDialog\":false,\"showSnack\":false,\"showSheet\":false,\"draft\":{\"total\":0,\"counts\":[1,2]}}",
                ),
            ),
        )
        var error: DslErrorView<Any?>? = null
        try {
            state = state.copy(showDialog = true)
        } catch (x9: Throwable) {
            if (x9 is kotlinx.coroutines.CancellationException) {
                throw x9
            }
            if (error == null) {
                error = catchError(x9, "Home: entry Back", "assign showDialog")
            }
        }
    }
    val latest = rememberUpdatedState(handler)
    BackHandler(true) {
        enqueueEvent(navigation.scope) {
            latest.value()
        }
    }
}
...
        } catch (x10: Throwable) {
            if (x10 is kotlinx.coroutines.CancellationException) {
                throw x10
...
                error = catchError(x10, "Home: entry OrderLink", "route 0")
...
    var x11 by rememberSaveable { mutableStateOf(false) }
...
        val x12 = entry.arguments?.let { x13 ->
            BundleCompat.getParcelable(x13, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x11 && x12 != null) {
            x11 = true
            val x14 = buildMap<String, Any?> {
...
                        url = x12.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x14))),
...
        } catch (x15: Throwable) {
            if (x15 is kotlinx.coroutines.CancellationException) {
                throw x15
...
                error = catchError(x15, "Home: entry Resized", "assign showSheet")
...
    val x16 = LocalDensity.current
    val x17 = LocalWindowInfo.current.containerSize
    val x18 = rememberUpdatedState(x17)
...
        snapshotFlow { x18.value }.drop(1).collect { x19 ->
...
                        width = with(x16) { x19.width.toDp().value.toDouble() },
                        height = with(x16) { x19.height.toDp().value.toDouble() },
...
            } catch (x20: Throwable) {
                if (x20 is kotlinx.coroutines.CancellationException) {
                    throw x20
...
                    error = catchError(x20, "Home: entry PermissionAnswered", "route 0 when")
...
            } catch (x21: Throwable) {
                if (x21 is kotlinx.coroutines.CancellationException) {
                    throw x21
...
                    error = catchError(x21, "Home: entry PermissionAnswered", "route 0")
...
    val x22 = LocalPermissions.current
    LaunchedEffect(x22) {
        x22.results.collect { x23 ->
...
                            it.value == x23.permission
...
                            it.value == x23.status
...
        } catch (x24: Throwable) {
            if (x24 is kotlinx.coroutines.CancellationException) {
                throw x24
...
                error = catchError(x24, "Product: entry ProductLink", "route 0")
...
    var x25 by rememberSaveable { mutableStateOf(false) }
...
        val x26 = entry.arguments?.let { x27 ->
            BundleCompat.getParcelable(x27, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x25 && x26 != null) {
            x25 = true
            val x28 = buildMap<String, Any?> {
...
            val x29 = buildMap<String, Any?> {
                x26.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x26.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x28))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x29))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
    HomeBackEntry()
```
Imports: import androidx.activity.compose.BackHandler; import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.platform.LocalDensity; import androidx.compose.ui.platform.LocalWindowInfo; import androidx.core.os.BundleCompat; import androidx.navigation.NavController; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent
##### screen.entry.android (Home.OrderLink (dsl-screen-kit-android))
DSL:
```
entry:
  - name: OrderLink
    source:
      kind: android
      event: deepLink
      uriPattern: shop://orders/{id}
      parameters:
        - name: id
          in: path
          required: true
          schema:
            kind: internal
            schema:
              type: string
    routes:
      - target:
          kind: screen
          screen: '#/Receipt'
          input: '${{ "orderId": event.params.id }}'
          presentation: '"push"'
          transition:
            kind: '"slideLeft"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Kotlin / compose:
```
--- app/src/main/AndroidManifest.xml
                <data android:scheme="shop" android:host="orders" />
            </intent-filter>
            <intent-filter>
                <action android:name="android.intent.action.VIEW" />
                <category android:name="android.intent.category.DEFAULT" />
                <category android:name="android.intent.category.BROWSABLE" />
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Receipt as DslScreenKitAndroidScreenKitReceipt
...
import kotlinx.serialization.Contextual
...
 * @param url The full URL that opened the app
 * @param params
 * @param query Query parameters of the URL
 */
@Serializable

data class HomeOrderLinkEvent (

    /* The full URL that opened the app */
    @SerialName(value = "url")
    val url: kotlin.String,

    @SerialName(value = "params")
    val params: HomeOrderLinkEventParams,

    /* Query parameters of the URL */
    @SerialName(value = "query")
    val query: kotlin.collections.Map<kotlin.String, @Contextual kotlin.Any?>

) {

    fun toJson(): String = ktJson.encodeToString(this)

    companion object {
        fun fromJson(text: String): HomeOrderLinkEvent =
            ktJson.decodeFromJsonElement(integralJson(text))
    }

}

/**
 * The zero value of HomeOrderLinkEvent: every required field at the zero of its
 * own type, every optional field absent.
 */
internal fun zeroHomeOrderLinkEvent(): HomeOrderLinkEvent = HomeOrderLinkEvent(
    url = "",
    params = zeroHomeOrderLinkEventParams(),
    query = emptyMap(),
)

/**
 * 
 * Path parameters of the matched URI template
 *
 * @param id
 */
@Serializable

data class HomeOrderLinkEventParams (

    @SerialName(value = "id")
    val id: kotlin.String

) {

    fun toJson(): String = ktJson.encodeToString(this)

    companion object {
        fun fromJson(text: String): HomeOrderLinkEventParams =
            ktJson.decodeFromJsonElement(integralJson(text))
    }

}

/**
 * The zero value of HomeOrderLinkEventParams: every required field at the zero of its
 * own type, every optional field absent.
 */
internal fun zeroHomeOrderLinkEventParams(): HomeOrderLinkEventParams = HomeOrderLinkEventParams(
    id = "",
)

/** `Home`: the entry OrderLink, subscribed to deepLink. */
@Composable
fun HomeOrderLinkEntry(entry: NavBackStackEntry) {
    val navigation = LocalNavigation.current
    val navigationOwner = LocalNavigationOwner.current
    val handler: suspend (HomeOrderLinkEvent) -> Unit = { event ->
        var error: DslErrorView<Any?>? = null
        try {
            navigation.open(NavigationTarget(
                screen = "Receipt",
                input = DslScreenKitAndroidScreenKitReceipt.Input(orderId = event.params.id),
                callbacks = DslScreenKitAndroidScreenKitReceipt.Callbacks(),
                presentation = "push",
                transition = NavigationTransition(
                    kind = "slideLeft",
                    duration = (300.0).toInt(),
                    curve = "easeInAndOut",
                ),
            ), navigationOwner)
        } catch (x10: Throwable) {
            if (x10 is kotlinx.coroutines.CancellationException) {
                throw x10
            }
            if (error == null) {
                error = catchError(x10, "Home: entry OrderLink", "route 0")
            }
        }
    }
    val latest = rememberUpdatedState(handler)
    var x11 by rememberSaveable { mutableStateOf(false) }
    LaunchedEffect(entry) {
        val x12 = entry.arguments?.let { x13 ->
            BundleCompat.getParcelable(x13, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
        }?.data?.takeUnless { it.scheme == "android-app" && it.host == "androidx.navigation" }
        if (!x11 && x12 != null) {
            x11 = true
            val x14 = buildMap<String, Any?> {
                entry.arguments?.getString("id")?.let { put("id", it) }
            }
            enqueueEvent(navigation.scope) {
                latest.value(
                    HomeOrderLinkEvent(
                        url = x12.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x14))),
                        query = emptyMap(),
                    ),
                )
            }
        }
    }
}

/**
 * 
 *
...
        } catch (x15: Throwable) {
            if (x15 is kotlinx.coroutines.CancellationException) {
                throw x15
...
                error = catchError(x15, "Home: entry Resized", "assign showSheet")
...
    val x16 = LocalDensity.current
    val x17 = LocalWindowInfo.current.containerSize
    val x18 = rememberUpdatedState(x17)
...
        snapshotFlow { x18.value }.drop(1).collect { x19 ->
...
                        width = with(x16) { x19.width.toDp().value.toDouble() },
                        height = with(x16) { x19.height.toDp().value.toDouble() },
...
            } catch (x20: Throwable) {
                if (x20 is kotlinx.coroutines.CancellationException) {
                    throw x20
...
                    error = catchError(x20, "Home: entry PermissionAnswered", "route 0 when")
...
            } catch (x21: Throwable) {
                if (x21 is kotlinx.coroutines.CancellationException) {
                    throw x21
...
                    error = catchError(x21, "Home: entry PermissionAnswered", "route 0")
...
    val x22 = LocalPermissions.current
    LaunchedEffect(x22) {
        x22.results.collect { x23 ->
...
                            it.value == x23.permission
...
                            it.value == x23.status
...
        } catch (x24: Throwable) {
            if (x24 is kotlinx.coroutines.CancellationException) {
                throw x24
...
                error = catchError(x24, "Product: entry ProductLink", "route 0")
...
    var x25 by rememberSaveable { mutableStateOf(false) }
...
        val x26 = entry.arguments?.let { x27 ->
            BundleCompat.getParcelable(x27, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x25 && x26 != null) {
            x25 = true
            val x28 = buildMap<String, Any?> {
...
            val x29 = buildMap<String, Any?> {
                x26.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x26.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x28))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x29))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
                composable(
                    "Home",
                    deepLinks = listOf(navDeepLink { uriPattern = "shop://orders/{id}" }),
                ) { entry ->
...
                        HomeOrderLinkEntry(entry)
```
Imports: import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Receipt as DslScreenKitAndroidScreenKitReceipt; import kotlinx.serialization.Contextual; import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.platform.LocalDensity; import androidx.compose.ui.platform.LocalWindowInfo; import androidx.core.os.BundleCompat; import androidx.navigation.NavBackStackEntry; import androidx.navigation.NavController; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import androidx.navigation.compose.composable; import androidx.navigation.navDeepLink
##### screen.entry.android (Home.Resized (dsl-screen-kit-android))
DSL:
```
entry:
  - name: Resized
    source:
      kind: android
      event: resize
    assign:
      - path: showSheet
        value: ${event.width < 600}
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
import androidx.compose.runtime.snapshotFlow
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalWindowInfo
...
import kotlinx.coroutines.flow.drop
...
 * @param width Width in logical pixels
 * @param height Height in logical pixels
 */
@Serializable

data class HomeResizedEvent (

    /* Width in logical pixels */
    @SerialName(value = "width")
    val width: kotlin.Double,

    /* Height in logical pixels */
    @SerialName(value = "height")
    val height: kotlin.Double

) {

    fun toJson(): String = ktJson.encodeToString(this)

    companion object {
        fun fromJson(text: String): HomeResizedEvent =
            ktJson.decodeFromJsonElement(integralJson(text))
    }

}

/**
 * The zero value of HomeResizedEvent: every required field at the zero of its
 * own type, every optional field absent.
 */
internal fun zeroHomeResizedEvent(): HomeResizedEvent = HomeResizedEvent(width = 0.0, height = 0.0)

/** `Home`: the entry Resized, subscribed to resize. */
@Composable
fun HomeResizedEntry() {
    val navigation = LocalNavigation.current
    val handler: suspend (HomeResizedEvent) -> Unit = { event ->
        var state by ScreenStates.Home.entryState(
            ktJson.decodeFromJsonElement<DslScreenKitAndroidScreenKitHome.State>(
                integralJson(
                    "{\"userId\":\"\",\"query\":\"\",\"items\":[],\"category\":\"all\",\"notify\":false,\"volume\":50,\"showDialog\":false,\"showSnack\":false,\"showSheet\":false,\"draft\":{\"total\":0,\"counts\":[1,2]}}",
                ),
            ),
        )
        var error: DslErrorView<Any?>? = null
        try {
            state = state.copy(showSheet = (event.width < 600L))
        } catch (x15: Throwable) {
            if (x15 is kotlinx.coroutines.CancellationException) {
                throw x15
            }
            if (error == null) {
                error = catchError(x15, "Home: entry Resized", "assign showSheet")
            }
        }
    }
    val latest = rememberUpdatedState(handler)
    val x16 = LocalDensity.current
    val x17 = LocalWindowInfo.current.containerSize
    val x18 = rememberUpdatedState(x17)
    LaunchedEffect(Unit) {
        snapshotFlow { x18.value }.drop(1).collect { x19 ->
            enqueueEvent(navigation.scope) {
                latest.value(
                    HomeResizedEvent(
                        width = with(x16) { x19.width.toDp().value.toDouble() },
                        height = with(x16) { x19.height.toDp().value.toDouble() },
                    ),
                )
            }
        }
    }
}

/**
 * 
 *
...
            } catch (x20: Throwable) {
                if (x20 is kotlinx.coroutines.CancellationException) {
                    throw x20
...
                    error = catchError(x20, "Home: entry PermissionAnswered", "route 0 when")
...
            } catch (x21: Throwable) {
                if (x21 is kotlinx.coroutines.CancellationException) {
                    throw x21
...
                    error = catchError(x21, "Home: entry PermissionAnswered", "route 0")
...
    val x22 = LocalPermissions.current
    LaunchedEffect(x22) {
        x22.results.collect { x23 ->
...
                            it.value == x23.permission
...
                            it.value == x23.status
...
        } catch (x24: Throwable) {
            if (x24 is kotlinx.coroutines.CancellationException) {
                throw x24
...
                error = catchError(x24, "Product: entry ProductLink", "route 0")
...
    var x25 by rememberSaveable { mutableStateOf(false) }
...
        val x26 = entry.arguments?.let { x27 ->
            BundleCompat.getParcelable(x27, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x25 && x26 != null) {
            x25 = true
            val x28 = buildMap<String, Any?> {
...
            val x29 = buildMap<String, Any?> {
                x26.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x26.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x28))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x29))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
    HomeResizedEntry()
```
Imports: import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.platform.LocalDensity; import androidx.compose.ui.platform.LocalWindowInfo; import kotlinx.coroutines.flow.drop; import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.core.os.BundleCompat; import androidx.navigation.NavController; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable
Runtime helpers: snapshotFlow
##### screen.entry.android (Home.PermissionAnswered (dsl-screen-kit-android))
DSL:
```
entry:
  - name: PermissionAnswered
    source:
      kind: android
      event: permissionResult
    routes:
      - when: ${event.status == "denied"}
        target:
          kind: screen
          screen: '#/Settings'
          input: ${void}
          presentation: '"push"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Settings as DslScreenKitAndroidScreenKitSettings
...
 * @param permission The requested permission
 * @param status Outcome of the request
 */
@Serializable

data class HomePermissionAnsweredEvent (

    /* The requested permission */
    @SerialName(value = "permission")
    val permission: Permission,

    /* Outcome of the request */
    @SerialName(value = "status")
    val status: Status

) {

    fun toJson(): String = ktJson.encodeToString(this)

    companion object {
        fun fromJson(text: String): HomePermissionAnsweredEvent =
            ktJson.decodeFromJsonElement(integralJson(text))
    }

    /**
     * 
     *
     * Values: CAMERA, MICROPHONE, PHOTOS, PHOTOS_ADD_ONLY, LOCATION, LOCATION_ALWAYS,
     * CONTACTS, CALENDAR, REMINDERS, NOTIFICATIONS, BLUETOOTH, TRACKING, BIOMETRICS,
     * SPEECH, MOTION, HEALTH, LOCAL_NETWORK, MEDIA_LIBRARY, ACTIVITY_RECOGNITION,
     * NEARBY_WIFI
     */
    @Serializable
    enum class Permission(val value: kotlin.String) {
        @SerialName(value = "camera") CAMERA("camera"),
        @SerialName(value = "microphone") MICROPHONE("microphone"),
        @SerialName(value = "photos") PHOTOS("photos"),
        @SerialName(value = "photosAddOnly") PHOTOS_ADD_ONLY("photosAddOnly"),
        @SerialName(value = "location") LOCATION("location"),
        @SerialName(value = "locationAlways") LOCATION_ALWAYS("locationAlways"),
        @SerialName(value = "contacts") CONTACTS("contacts"),
        @SerialName(value = "calendar") CALENDAR("calendar"),
        @SerialName(value = "reminders") REMINDERS("reminders"),
        @SerialName(value = "notifications") NOTIFICATIONS("notifications"),
        @SerialName(value = "bluetooth") BLUETOOTH("bluetooth"),
        @SerialName(value = "tracking") TRACKING("tracking"),
        @SerialName(value = "biometrics") BIOMETRICS("biometrics"),
        @SerialName(value = "speech") SPEECH("speech"),
        @SerialName(value = "motion") MOTION("motion"),
        @SerialName(value = "health") HEALTH("health"),
        @SerialName(value = "localNetwork") LOCAL_NETWORK("localNetwork"),
        @SerialName(value = "mediaLibrary") MEDIA_LIBRARY("mediaLibrary"),
        @SerialName(value = "activityRecognition") ACTIVITY_RECOGNITION("activityRecognition"),
        @SerialName(value = "nearbyWifi") NEARBY_WIFI("nearbyWifi");
    }

    /**
     * 
     *
     * Values: GRANTED, DENIED, LIMITED, RESTRICTED, UNAVAILABLE
     */
    @Serializable
    enum class Status(val value: kotlin.String) {
        @SerialName(value = "granted") GRANTED("granted"),
        @SerialName(value = "denied") DENIED("denied"),
        @SerialName(value = "limited") LIMITED("limited"),
        @SerialName(value = "restricted") RESTRICTED("restricted"),
        @SerialName(value = "unavailable") UNAVAILABLE("unavailable");
    }

}

/**
 * The zero value of HomePermissionAnsweredEvent: every required field at the zero of its
 * own type, every optional field absent.
 */
internal fun zeroHomePermissionAnsweredEvent(): HomePermissionAnsweredEvent =
    HomePermissionAnsweredEvent(
    permission = HomePermissionAnsweredEvent.Permission.CAMERA,
    status = HomePermissionAnsweredEvent.Status.GRANTED,
)

/** `Home`: the entry PermissionAnswered, subscribed to permissionResult. */
@Composable
fun HomePermissionAnsweredEntry() {
    val navigation = LocalNavigation.current
    val navigationOwner = LocalNavigationOwner.current
    val handler: suspend (HomePermissionAnsweredEvent) -> Unit = { event ->
        var error: DslErrorView<Any?>? = null
        when {
            try {
                (event.status.value == "denied")
            } catch (x20: Throwable) {
                if (x20 is kotlinx.coroutines.CancellationException) {
                    throw x20
                }
                if (error == null) {
                    error = catchError(x20, "Home: entry PermissionAnswered", "route 0 when")
                }
                false
            } -> try {
                navigation.open(NavigationTarget(
                    screen = "Settings",
                    input = DslScreenKitAndroidScreenKitSettings.Input(),
                    callbacks = DslScreenKitAndroidScreenKitSettings.Callbacks(),
                    presentation = "push",
                    transition = NavigationTransition(
                        kind = "platformDefault",
                        duration = 300,
                        curve = "easeInAndOut",
                    ),
                ), navigationOwner)
            } catch (x21: Throwable) {
                if (x21 is kotlinx.coroutines.CancellationException) {
                    throw x21
                }
                if (error == null) {
                    error = catchError(x21, "Home: entry PermissionAnswered", "route 0")
                }
            }
        }
    }
    val latest = rememberUpdatedState(handler)
    val x22 = LocalPermissions.current
    LaunchedEffect(x22) {
        x22.results.collect { x23 ->
            enqueueEvent(navigation.scope) {
                latest.value(
                    HomePermissionAnsweredEvent(
                        permission = HomePermissionAnsweredEvent.Permission.values().first {
                            it.value == x23.permission
                        },
                        status = HomePermissionAnsweredEvent.Status.values().first {
                            it.value == x23.status
                        },
                    ),
                )
            }
        }
    }
}

/**
 * 
 *
...
        } catch (x24: Throwable) {
            if (x24 is kotlinx.coroutines.CancellationException) {
                throw x24
...
                error = catchError(x24, "Product: entry ProductLink", "route 0")
...
    var x25 by rememberSaveable { mutableStateOf(false) }
...
        val x26 = entry.arguments?.let { x27 ->
            BundleCompat.getParcelable(x27, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x25 && x26 != null) {
            x25 = true
            val x28 = buildMap<String, Any?> {
...
            val x29 = buildMap<String, Any?> {
                x26.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x26.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x28))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x29))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
    HomePermissionAnsweredEntry()
```
Imports: import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Settings as DslScreenKitAndroidScreenKitSettings; import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.core.os.BundleCompat; import androidx.navigation.NavController; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable
##### screen.entry.android (Home.OnDisappear (dsl-screen-kit-android))
DSL:
```
entry:
  - name: OnDisappear
    source:
      kind: android
      event: disappear
    logic:
      call: dsl-screen-kit-android-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
/** `Home`: the entry OnDisappear, subscribed to disappear. */
@Composable
fun HomeOnDisappearEntry() {
    val cartStore = LocalCartStore.current
    val navigation = LocalNavigation.current
    val navigationOwner = LocalNavigationOwner.current
    val handler: suspend () -> Unit = {
        var state by ScreenStates.Home.entryState(
            ktJson.decodeFromJsonElement<DslScreenKitAndroidScreenKitHome.State>(
                integralJson(
                    "{\"userId\":\"\",\"query\":\"\",\"items\":[],\"category\":\"all\",\"notify\":false,\"volume\":50,\"showDialog\":false,\"showSnack\":false,\"showSheet\":false,\"draft\":{\"total\":0,\"counts\":[1,2]}}",
                ),
            ),
        )
        var error: DslErrorView<Any?>? = null
        val result = try {
            val x26 = DslScreenKitAndroidLogicFrontendLoadHome.Input(userId = state.userId)
            DslScreenKitAndroidLogicFrontendLoadHome(
                x26,
                DslScreenKitAndroidLogicFrontendLoadHome.Callbacks(
                    setItems = { _ -> },
                    setCart = { value ->
                        cartStore.set(
                            com.github.primegraph.dslscreenkitandroidscreenkit
                                .DslScreenKitAndroidScreenKit.screen_kit.stores.CartStore
                                    .Value(
                                        productIds = value.productIds,
                                        count = value.count,
                                    ),
                        )
                    },
                ),
            )
        } catch (x27: Throwable) {
            if (x27 is kotlinx.coroutines.CancellationException) {
                throw x27
            }
            if (error == null) {
                error = catchError(x27, "Home: entry OnDisappear", "logic")
            }
            DslScreenKitAndroidLogicFrontendLoadHome.zeroOutput()
        }
        when {
            try {
                result.isGuest
            } catch (x24: Throwable) {
                if (x24 is kotlinx.coroutines.CancellationException) {
                    throw x24
                }
                if (error == null) {
                    error = catchError(x24, "Home: entry OnDisappear", "route 0 when")
                }
                false
            } -> try {
                navigation.open(NavigationTarget(
                    screen = "Login",
                    input = DslScreenKitAndroidScreenKitLogin.Input(),
                    callbacks = DslScreenKitAndroidScreenKitLogin.Callbacks(),
                    presentation = "replace",
                    transition = NavigationTransition(
                        kind = "fade",
                        duration = (300.0).toInt(),
                        curve = "easeInAndOut",
                    ),
                ), navigationOwner)
            } catch (x25: Throwable) {
                if (x25 is kotlinx.coroutines.CancellationException) {
                    throw x25
                }
                if (error == null) {
                    error = catchError(x25, "Home: entry OnDisappear", "route 0")
                }
            }
        }
    }
    val latest = rememberUpdatedState(handler)
    LifecycleEventEffect(Lifecycle.Event.ON_PAUSE) {
        enqueueEvent(navigation.scope) {
            latest.value()
        }
    }
}
...
        } catch (x28: Throwable) {
            if (x28 is kotlinx.coroutines.CancellationException) {
                throw x28
...
                error = catchError(x28, "Product: entry ProductLink", "route 0")
...
    var x29 by rememberSaveable { mutableStateOf(false) }
...
        val x30 = entry.arguments?.let { x31 ->
            BundleCompat.getParcelable(x31, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x29 && x30 != null) {
            x29 = true
            val x32 = buildMap<String, Any?> {
...
            val x33 = buildMap<String, Any?> {
                x30.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x30.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x32))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x33))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
    HomeOnDisappearEntry()
```
Imports: import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.core.os.BundleCompat; import androidx.lifecycle.Lifecycle; import androidx.lifecycle.compose.LifecycleEventEffect; import androidx.navigation.NavController; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.stores.LocalCartStore; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent
##### screen.entry.android (Home.OnResume (dsl-screen-kit-android))
DSL:
```
entry:
  - name: OnResume
    source:
      kind: android
      event: resume
    logic:
      call: dsl-screen-kit-android-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
import androidx.lifecycle.LifecycleEventObserver
import androidx.lifecycle.ProcessLifecycleOwner
...
/** `Home`: the entry OnResume, subscribed to resume. */
@Composable
fun HomeOnResumeEntry() {
    val cartStore = LocalCartStore.current
    val navigation = LocalNavigation.current
    val navigationOwner = LocalNavigationOwner.current
    val handler: suspend () -> Unit = {
        var state by ScreenStates.Home.entryState(
            ktJson.decodeFromJsonElement<DslScreenKitAndroidScreenKitHome.State>(
                integralJson(
                    "{\"userId\":\"\",\"query\":\"\",\"items\":[],\"category\":\"all\",\"notify\":false,\"volume\":50,\"showDialog\":false,\"showSnack\":false,\"showSheet\":false,\"draft\":{\"total\":0,\"counts\":[1,2]}}",
                ),
            ),
        )
        var error: DslErrorView<Any?>? = null
        val result = try {
            val x26 = DslScreenKitAndroidLogicFrontendLoadHome.Input(userId = state.userId)
            DslScreenKitAndroidLogicFrontendLoadHome(
                x26,
                DslScreenKitAndroidLogicFrontendLoadHome.Callbacks(
                    setItems = { _ -> },
                    setCart = { value ->
                        cartStore.set(
                            com.github.primegraph.dslscreenkitandroidscreenkit
                                .DslScreenKitAndroidScreenKit.screen_kit.stores.CartStore
                                    .Value(
                                        productIds = value.productIds,
                                        count = value.count,
                                    ),
                        )
                    },
                ),
            )
        } catch (x27: Throwable) {
            if (x27 is kotlinx.coroutines.CancellationException) {
                throw x27
            }
            if (error == null) {
                error = catchError(x27, "Home: entry OnResume", "logic")
            }
            DslScreenKitAndroidLogicFrontendLoadHome.zeroOutput()
        }
        when {
            try {
                result.isGuest
            } catch (x24: Throwable) {
                if (x24 is kotlinx.coroutines.CancellationException) {
                    throw x24
                }
                if (error == null) {
                    error = catchError(x24, "Home: entry OnResume", "route 0 when")
                }
                false
            } -> try {
                navigation.open(NavigationTarget(
                    screen = "Login",
                    input = DslScreenKitAndroidScreenKitLogin.Input(),
                    callbacks = DslScreenKitAndroidScreenKitLogin.Callbacks(),
                    presentation = "replace",
                    transition = NavigationTransition(
                        kind = "fade",
                        duration = (300.0).toInt(),
                        curve = "easeInAndOut",
                    ),
                ), navigationOwner)
            } catch (x25: Throwable) {
                if (x25 is kotlinx.coroutines.CancellationException) {
                    throw x25
                }
                if (error == null) {
                    error = catchError(x25, "Home: entry OnResume", "route 0")
                }
            }
        }
    }
    val latest = rememberUpdatedState(handler)
    DisposableEffect(Unit) {
        val x28 = ProcessLifecycleOwner.get().lifecycle
        var x29 = false
        val x30 = LifecycleEventObserver { _, x31 ->
            if (x29 && x31 == Lifecycle.Event.ON_START) {
                enqueueEvent(navigation.scope) {
                    latest.value()
                }
            }
        }
        x28.addObserver(x30)
        x29 = true
        onDispose {
            x28.removeObserver(x30)
        }
    }
}
...
        } catch (x32: Throwable) {
            if (x32 is kotlinx.coroutines.CancellationException) {
                throw x32
...
                error = catchError(x32, "Product: entry ProductLink", "route 0")
...
    var x33 by rememberSaveable { mutableStateOf(false) }
...
        val x34 = entry.arguments?.let { x35 ->
            BundleCompat.getParcelable(x35, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x33 && x34 != null) {
            x33 = true
            val x36 = buildMap<String, Any?> {
...
            val x37 = buildMap<String, Any?> {
                x34.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x34.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x36))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x37))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
    HomeOnResumeEntry()
```
Imports: import androidx.lifecycle.LifecycleEventObserver; import androidx.lifecycle.ProcessLifecycleOwner; import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.DisposableEffect; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.core.os.BundleCompat; import androidx.lifecycle.Lifecycle; import androidx.navigation.NavController; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.stores.LocalCartStore; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent
##### screen.entry.android (Home.OnPause (dsl-screen-kit-android))
DSL:
```
entry:
  - name: OnPause
    source:
      kind: android
      event: pause
    logic:
      call: dsl-screen-kit-android-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
import androidx.lifecycle.LifecycleEventObserver
import androidx.lifecycle.ProcessLifecycleOwner
...
/** `Home`: the entry OnPause, subscribed to pause. */
@Composable
fun HomeOnPauseEntry() {
    val cartStore = LocalCartStore.current
    val navigation = LocalNavigation.current
    val navigationOwner = LocalNavigationOwner.current
    val handler: suspend () -> Unit = {
        var state by ScreenStates.Home.entryState(
            ktJson.decodeFromJsonElement<DslScreenKitAndroidScreenKitHome.State>(
                integralJson(
                    "{\"userId\":\"\",\"query\":\"\",\"items\":[],\"category\":\"all\",\"notify\":false,\"volume\":50,\"showDialog\":false,\"showSnack\":false,\"showSheet\":false,\"draft\":{\"total\":0,\"counts\":[1,2]}}",
                ),
            ),
        )
        var error: DslErrorView<Any?>? = null
        val result = try {
            val x26 = DslScreenKitAndroidLogicFrontendLoadHome.Input(userId = state.userId)
            DslScreenKitAndroidLogicFrontendLoadHome(
                x26,
                DslScreenKitAndroidLogicFrontendLoadHome.Callbacks(
                    setItems = { _ -> },
                    setCart = { value ->
                        cartStore.set(
                            com.github.primegraph.dslscreenkitandroidscreenkit
                                .DslScreenKitAndroidScreenKit.screen_kit.stores.CartStore
                                    .Value(
                                        productIds = value.productIds,
                                        count = value.count,
                                    ),
                        )
                    },
                ),
            )
        } catch (x27: Throwable) {
            if (x27 is kotlinx.coroutines.CancellationException) {
                throw x27
            }
            if (error == null) {
                error = catchError(x27, "Home: entry OnPause", "logic")
            }
            DslScreenKitAndroidLogicFrontendLoadHome.zeroOutput()
        }
        when {
            try {
                result.isGuest
            } catch (x24: Throwable) {
                if (x24 is kotlinx.coroutines.CancellationException) {
                    throw x24
                }
                if (error == null) {
                    error = catchError(x24, "Home: entry OnPause", "route 0 when")
                }
                false
            } -> try {
                navigation.open(NavigationTarget(
                    screen = "Login",
                    input = DslScreenKitAndroidScreenKitLogin.Input(),
                    callbacks = DslScreenKitAndroidScreenKitLogin.Callbacks(),
                    presentation = "replace",
                    transition = NavigationTransition(
                        kind = "fade",
                        duration = (300.0).toInt(),
                        curve = "easeInAndOut",
                    ),
                ), navigationOwner)
            } catch (x25: Throwable) {
                if (x25 is kotlinx.coroutines.CancellationException) {
                    throw x25
                }
                if (error == null) {
                    error = catchError(x25, "Home: entry OnPause", "route 0")
                }
            }
        }
    }
    val latest = rememberUpdatedState(handler)
    DisposableEffect(Unit) {
        val x28 = ProcessLifecycleOwner.get().lifecycle
        var x29 = false
        val x30 = LifecycleEventObserver { _, x31 ->
            if (x29 && x31 == Lifecycle.Event.ON_STOP) {
                enqueueEvent(navigation.scope) {
                    latest.value()
                }
            }
        }
        x28.addObserver(x30)
        x29 = true
        onDispose {
            x28.removeObserver(x30)
        }
    }
}
...
        } catch (x32: Throwable) {
            if (x32 is kotlinx.coroutines.CancellationException) {
                throw x32
...
                error = catchError(x32, "Product: entry ProductLink", "route 0")
...
    var x33 by rememberSaveable { mutableStateOf(false) }
...
        val x34 = entry.arguments?.let { x35 ->
            BundleCompat.getParcelable(x35, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x33 && x34 != null) {
            x33 = true
            val x36 = buildMap<String, Any?> {
...
            val x37 = buildMap<String, Any?> {
                x34.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x34.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x36))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x37))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
    HomeOnPauseEntry()
```
Imports: import androidx.lifecycle.LifecycleEventObserver; import androidx.lifecycle.ProcessLifecycleOwner; import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.DisposableEffect; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.core.os.BundleCompat; import androidx.lifecycle.Lifecycle; import androidx.navigation.NavController; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.stores.LocalCartStore; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent
##### screen.entry.android (Home.OnBreakpointChange (dsl-screen-kit-android))
DSL:
```
entry:
  - name: OnBreakpointChange
    source:
      kind: android
      event: breakpointChange
    logic:
      call: dsl-screen-kit-android-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.theme.LocalThemeBand
...
/** `Home`: the entry OnBreakpointChange, subscribed to breakpointChange. */
@Composable
fun HomeOnBreakpointChangeEntry() {
    val cartStore = LocalCartStore.current
    val navigation = LocalNavigation.current
    val navigationOwner = LocalNavigationOwner.current
    val handler: suspend () -> Unit = {
        var state by ScreenStates.Home.entryState(
            ktJson.decodeFromJsonElement<DslScreenKitAndroidScreenKitHome.State>(
                integralJson(
                    "{\"userId\":\"\",\"query\":\"\",\"items\":[],\"category\":\"all\",\"notify\":false,\"volume\":50,\"showDialog\":false,\"showSnack\":false,\"showSheet\":false,\"draft\":{\"total\":0,\"counts\":[1,2]}}",
                ),
            ),
        )
        var error: DslErrorView<Any?>? = null
        val result = try {
            val x26 = DslScreenKitAndroidLogicFrontendLoadHome.Input(userId = state.userId)
            DslScreenKitAndroidLogicFrontendLoadHome(
                x26,
                DslScreenKitAndroidLogicFrontendLoadHome.Callbacks(
                    setItems = { _ -> },
                    setCart = { value ->
                        cartStore.set(
                            com.github.primegraph.dslscreenkitandroidscreenkit
                                .DslScreenKitAndroidScreenKit.screen_kit.stores.CartStore
                                    .Value(
                                        productIds = value.productIds,
                                        count = value.count,
                                    ),
                        )
                    },
                ),
            )
        } catch (x27: Throwable) {
            if (x27 is kotlinx.coroutines.CancellationException) {
                throw x27
            }
            if (error == null) {
                error = catchError(x27, "Home: entry OnBreakpointChange", "logic")
            }
            DslScreenKitAndroidLogicFrontendLoadHome.zeroOutput()
        }
        when {
            try {
                result.isGuest
            } catch (x24: Throwable) {
                if (x24 is kotlinx.coroutines.CancellationException) {
                    throw x24
                }
                if (error == null) {
                    error = catchError(x24, "Home: entry OnBreakpointChange", "route 0 when")
                }
                false
            } -> try {
                navigation.open(NavigationTarget(
                    screen = "Login",
                    input = DslScreenKitAndroidScreenKitLogin.Input(),
                    callbacks = DslScreenKitAndroidScreenKitLogin.Callbacks(),
                    presentation = "replace",
                    transition = NavigationTransition(
                        kind = "fade",
                        duration = (300.0).toInt(),
                        curve = "easeInAndOut",
                    ),
                ), navigationOwner)
            } catch (x25: Throwable) {
                if (x25 is kotlinx.coroutines.CancellationException) {
                    throw x25
                }
                if (error == null) {
                    error = catchError(x25, "Home: entry OnBreakpointChange", "route 0")
                }
            }
        }
    }
    val latest = rememberUpdatedState(handler)
    val x28 = LocalThemeBand.current
    val x29 = rememberUpdatedState(x28)
    LaunchedEffect(Unit) {
        snapshotFlow { x29.value }.drop(1).collect { x30 ->
            enqueueEvent(navigation.scope) {
                latest.value()
            }
        }
    }
}
...
        } catch (x31: Throwable) {
            if (x31 is kotlinx.coroutines.CancellationException) {
                throw x31
...
                error = catchError(x31, "Product: entry ProductLink", "route 0")
...
    var x32 by rememberSaveable { mutableStateOf(false) }
...
        val x33 = entry.arguments?.let { x34 ->
            BundleCompat.getParcelable(x34, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x32 && x33 != null) {
            x32 = true
            val x35 = buildMap<String, Any?> {
...
            val x36 = buildMap<String, Any?> {
                x33.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x33.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x35))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x36))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
    HomeOnBreakpointChangeEntry()
```
Imports: import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.theme.LocalThemeBand; import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.compose.runtime.snapshotFlow; import androidx.core.os.BundleCompat; import androidx.navigation.NavController; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.stores.LocalCartStore; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent
##### screen.entry.android (Home.OnOrientationChange (dsl-screen-kit-android))
DSL:
```
entry:
  - name: OnOrientationChange
    source:
      kind: android
      event: orientationChange
    logic:
      call: dsl-screen-kit-android-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
import android.content.res.Configuration
...
import androidx.compose.ui.platform.LocalConfiguration
...
/** `Home`: the entry OnOrientationChange, subscribed to orientationChange. */
@Composable
fun HomeOnOrientationChangeEntry() {
    val cartStore = LocalCartStore.current
    val navigation = LocalNavigation.current
    val navigationOwner = LocalNavigationOwner.current
    val handler: suspend () -> Unit = {
        var state by ScreenStates.Home.entryState(
            ktJson.decodeFromJsonElement<DslScreenKitAndroidScreenKitHome.State>(
                integralJson(
                    "{\"userId\":\"\",\"query\":\"\",\"items\":[],\"category\":\"all\",\"notify\":false,\"volume\":50,\"showDialog\":false,\"showSnack\":false,\"showSheet\":false,\"draft\":{\"total\":0,\"counts\":[1,2]}}",
                ),
            ),
        )
        var error: DslErrorView<Any?>? = null
        val result = try {
            val x26 = DslScreenKitAndroidLogicFrontendLoadHome.Input(userId = state.userId)
            DslScreenKitAndroidLogicFrontendLoadHome(
                x26,
                DslScreenKitAndroidLogicFrontendLoadHome.Callbacks(
                    setItems = { _ -> },
                    setCart = { value ->
                        cartStore.set(
                            com.github.primegraph.dslscreenkitandroidscreenkit
                                .DslScreenKitAndroidScreenKit.screen_kit.stores.CartStore
                                    .Value(
                                        productIds = value.productIds,
                                        count = value.count,
                                    ),
                        )
                    },
                ),
            )
        } catch (x27: Throwable) {
            if (x27 is kotlinx.coroutines.CancellationException) {
                throw x27
            }
            if (error == null) {
                error = catchError(x27, "Home: entry OnOrientationChange", "logic")
            }
            DslScreenKitAndroidLogicFrontendLoadHome.zeroOutput()
        }
        when {
            try {
                result.isGuest
            } catch (x24: Throwable) {
                if (x24 is kotlinx.coroutines.CancellationException) {
                    throw x24
                }
                if (error == null) {
                    error = catchError(x24, "Home: entry OnOrientationChange", "route 0 when")
                }
                false
            } -> try {
                navigation.open(NavigationTarget(
                    screen = "Login",
                    input = DslScreenKitAndroidScreenKitLogin.Input(),
                    callbacks = DslScreenKitAndroidScreenKitLogin.Callbacks(),
                    presentation = "replace",
                    transition = NavigationTransition(
                        kind = "fade",
                        duration = (300.0).toInt(),
                        curve = "easeInAndOut",
                    ),
                ), navigationOwner)
            } catch (x25: Throwable) {
                if (x25 is kotlinx.coroutines.CancellationException) {
                    throw x25
                }
                if (error == null) {
                    error = catchError(x25, "Home: entry OnOrientationChange", "route 0")
                }
            }
        }
    }
    val latest = rememberUpdatedState(handler)
    val x28 = LocalConfiguration.current.orientation
    val x29 = rememberUpdatedState(x28)
    LaunchedEffect(Unit) {
        snapshotFlow { x29.value }.drop(1).collect { x30 ->
            enqueueEvent(navigation.scope) {
                latest.value()
            }
        }
    }
}
...
        } catch (x31: Throwable) {
            if (x31 is kotlinx.coroutines.CancellationException) {
                throw x31
...
                error = catchError(x31, "Product: entry ProductLink", "route 0")
...
    var x32 by rememberSaveable { mutableStateOf(false) }
...
        val x33 = entry.arguments?.let { x34 ->
            BundleCompat.getParcelable(x34, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x32 && x33 != null) {
            x32 = true
            val x35 = buildMap<String, Any?> {
...
            val x36 = buildMap<String, Any?> {
                x33.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x33.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x35))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x36))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
    HomeOnOrientationChangeEntry()
```
Imports: import android.content.res.Configuration; import androidx.compose.ui.platform.LocalConfiguration; import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.compose.runtime.snapshotFlow; import androidx.core.os.BundleCompat; import androidx.navigation.NavController; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.stores.LocalCartStore; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent
##### screen.entry.android (Home.OnThemeChange (dsl-screen-kit-android))
DSL:
```
entry:
  - name: OnThemeChange
    source:
      kind: android
      event: themeChange
    logic:
      call: dsl-screen-kit-android-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.theme.LocalThemeMode
...
/** `Home`: the entry OnThemeChange, subscribed to themeChange. */
@Composable
fun HomeOnThemeChangeEntry() {
    val cartStore = LocalCartStore.current
    val navigation = LocalNavigation.current
    val navigationOwner = LocalNavigationOwner.current
    val handler: suspend () -> Unit = {
        var state by ScreenStates.Home.entryState(
            ktJson.decodeFromJsonElement<DslScreenKitAndroidScreenKitHome.State>(
                integralJson(
                    "{\"userId\":\"\",\"query\":\"\",\"items\":[],\"category\":\"all\",\"notify\":false,\"volume\":50,\"showDialog\":false,\"showSnack\":false,\"showSheet\":false,\"draft\":{\"total\":0,\"counts\":[1,2]}}",
                ),
            ),
        )
        var error: DslErrorView<Any?>? = null
        val result = try {
            val x26 = DslScreenKitAndroidLogicFrontendLoadHome.Input(userId = state.userId)
            DslScreenKitAndroidLogicFrontendLoadHome(
                x26,
                DslScreenKitAndroidLogicFrontendLoadHome.Callbacks(
                    setItems = { _ -> },
                    setCart = { value ->
                        cartStore.set(
                            com.github.primegraph.dslscreenkitandroidscreenkit
                                .DslScreenKitAndroidScreenKit.screen_kit.stores.CartStore
                                    .Value(
                                        productIds = value.productIds,
                                        count = value.count,
                                    ),
                        )
                    },
                ),
            )
        } catch (x27: Throwable) {
            if (x27 is kotlinx.coroutines.CancellationException) {
                throw x27
            }
            if (error == null) {
                error = catchError(x27, "Home: entry OnThemeChange", "logic")
            }
            DslScreenKitAndroidLogicFrontendLoadHome.zeroOutput()
        }
        when {
            try {
                result.isGuest
            } catch (x24: Throwable) {
                if (x24 is kotlinx.coroutines.CancellationException) {
                    throw x24
                }
                if (error == null) {
                    error = catchError(x24, "Home: entry OnThemeChange", "route 0 when")
                }
                false
            } -> try {
                navigation.open(NavigationTarget(
                    screen = "Login",
                    input = DslScreenKitAndroidScreenKitLogin.Input(),
                    callbacks = DslScreenKitAndroidScreenKitLogin.Callbacks(),
                    presentation = "replace",
                    transition = NavigationTransition(
                        kind = "fade",
                        duration = (300.0).toInt(),
                        curve = "easeInAndOut",
                    ),
                ), navigationOwner)
            } catch (x25: Throwable) {
                if (x25 is kotlinx.coroutines.CancellationException) {
                    throw x25
                }
                if (error == null) {
                    error = catchError(x25, "Home: entry OnThemeChange", "route 0")
                }
            }
        }
    }
    val latest = rememberUpdatedState(handler)
    val x28 = LocalThemeMode.current.mode
    val x29 = rememberUpdatedState(x28)
    LaunchedEffect(Unit) {
        snapshotFlow { x29.value }.drop(1).collect { x30 ->
            enqueueEvent(navigation.scope) {
                latest.value()
            }
        }
    }
}
...
        } catch (x31: Throwable) {
            if (x31 is kotlinx.coroutines.CancellationException) {
                throw x31
...
                error = catchError(x31, "Product: entry ProductLink", "route 0")
...
    var x32 by rememberSaveable { mutableStateOf(false) }
...
        val x33 = entry.arguments?.let { x34 ->
            BundleCompat.getParcelable(x34, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x32 && x33 != null) {
            x32 = true
            val x35 = buildMap<String, Any?> {
...
            val x36 = buildMap<String, Any?> {
                x33.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x33.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x35))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x36))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
    HomeOnThemeChangeEntry()
```
Imports: import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.theme.LocalThemeMode; import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.compose.runtime.snapshotFlow; import androidx.core.os.BundleCompat; import androidx.navigation.NavController; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.stores.LocalCartStore; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent
##### screen.entry.android (Home.OnLocaleChange (dsl-screen-kit-android))
DSL:
```
entry:
  - name: OnLocaleChange
    source:
      kind: android
      event: localeChange
    logic:
      call: dsl-screen-kit-android-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
import androidx.compose.ui.platform.LocalConfiguration
...
/** `Home`: the entry OnLocaleChange, subscribed to localeChange. */
@Composable
fun HomeOnLocaleChangeEntry() {
    val cartStore = LocalCartStore.current
    val navigation = LocalNavigation.current
    val navigationOwner = LocalNavigationOwner.current
    val handler: suspend () -> Unit = {
        var state by ScreenStates.Home.entryState(
            ktJson.decodeFromJsonElement<DslScreenKitAndroidScreenKitHome.State>(
                integralJson(
                    "{\"userId\":\"\",\"query\":\"\",\"items\":[],\"category\":\"all\",\"notify\":false,\"volume\":50,\"showDialog\":false,\"showSnack\":false,\"showSheet\":false,\"draft\":{\"total\":0,\"counts\":[1,2]}}",
                ),
            ),
        )
        var error: DslErrorView<Any?>? = null
        val result = try {
            val x26 = DslScreenKitAndroidLogicFrontendLoadHome.Input(userId = state.userId)
            DslScreenKitAndroidLogicFrontendLoadHome(
                x26,
                DslScreenKitAndroidLogicFrontendLoadHome.Callbacks(
                    setItems = { _ -> },
                    setCart = { value ->
                        cartStore.set(
                            com.github.primegraph.dslscreenkitandroidscreenkit
                                .DslScreenKitAndroidScreenKit.screen_kit.stores.CartStore
                                    .Value(
                                        productIds = value.productIds,
                                        count = value.count,
                                    ),
                        )
                    },
                ),
            )
        } catch (x27: Throwable) {
            if (x27 is kotlinx.coroutines.CancellationException) {
                throw x27
            }
            if (error == null) {
                error = catchError(x27, "Home: entry OnLocaleChange", "logic")
            }
            DslScreenKitAndroidLogicFrontendLoadHome.zeroOutput()
        }
        when {
            try {
                result.isGuest
            } catch (x24: Throwable) {
                if (x24 is kotlinx.coroutines.CancellationException) {
                    throw x24
                }
                if (error == null) {
                    error = catchError(x24, "Home: entry OnLocaleChange", "route 0 when")
                }
                false
            } -> try {
                navigation.open(NavigationTarget(
                    screen = "Login",
                    input = DslScreenKitAndroidScreenKitLogin.Input(),
                    callbacks = DslScreenKitAndroidScreenKitLogin.Callbacks(),
                    presentation = "replace",
                    transition = NavigationTransition(
                        kind = "fade",
                        duration = (300.0).toInt(),
                        curve = "easeInAndOut",
                    ),
                ), navigationOwner)
            } catch (x25: Throwable) {
                if (x25 is kotlinx.coroutines.CancellationException) {
                    throw x25
                }
                if (error == null) {
                    error = catchError(x25, "Home: entry OnLocaleChange", "route 0")
                }
            }
        }
    }
    val latest = rememberUpdatedState(handler)
    val x28 = LocalConfiguration.current.locales[0].toLanguageTag()
    val x29 = rememberUpdatedState(x28)
    LaunchedEffect(Unit) {
        snapshotFlow { x29.value }.drop(1).collect { x30 ->
            enqueueEvent(navigation.scope) {
                latest.value()
            }
        }
    }
}
...
        } catch (x31: Throwable) {
            if (x31 is kotlinx.coroutines.CancellationException) {
                throw x31
...
                error = catchError(x31, "Product: entry ProductLink", "route 0")
...
    var x32 by rememberSaveable { mutableStateOf(false) }
...
        val x33 = entry.arguments?.let { x34 ->
            BundleCompat.getParcelable(x34, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x32 && x33 != null) {
            x32 = true
            val x35 = buildMap<String, Any?> {
...
            val x36 = buildMap<String, Any?> {
                x33.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x33.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x35))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x36))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
    HomeOnLocaleChangeEntry()
```
Imports: import androidx.compose.ui.platform.LocalConfiguration; import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.compose.runtime.snapshotFlow; import androidx.core.os.BundleCompat; import androidx.navigation.NavController; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.stores.LocalCartStore; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent
##### screen.entry.android (Home.OnFontScaleChange (dsl-screen-kit-android))
DSL:
```
entry:
  - name: OnFontScaleChange
    source:
      kind: android
      event: fontScaleChange
    logic:
      call: dsl-screen-kit-android-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
/** `Home`: the entry OnFontScaleChange, subscribed to fontScaleChange. */
@Composable
fun HomeOnFontScaleChangeEntry() {
    val cartStore = LocalCartStore.current
    val navigation = LocalNavigation.current
    val navigationOwner = LocalNavigationOwner.current
    val handler: suspend () -> Unit = {
        var state by ScreenStates.Home.entryState(
            ktJson.decodeFromJsonElement<DslScreenKitAndroidScreenKitHome.State>(
                integralJson(
                    "{\"userId\":\"\",\"query\":\"\",\"items\":[],\"category\":\"all\",\"notify\":false,\"volume\":50,\"showDialog\":false,\"showSnack\":false,\"showSheet\":false,\"draft\":{\"total\":0,\"counts\":[1,2]}}",
                ),
            ),
        )
        var error: DslErrorView<Any?>? = null
        val result = try {
            val x26 = DslScreenKitAndroidLogicFrontendLoadHome.Input(userId = state.userId)
            DslScreenKitAndroidLogicFrontendLoadHome(
                x26,
                DslScreenKitAndroidLogicFrontendLoadHome.Callbacks(
                    setItems = { _ -> },
                    setCart = { value ->
                        cartStore.set(
                            com.github.primegraph.dslscreenkitandroidscreenkit
                                .DslScreenKitAndroidScreenKit.screen_kit.stores.CartStore
                                    .Value(
                                        productIds = value.productIds,
                                        count = value.count,
                                    ),
                        )
                    },
                ),
            )
        } catch (x27: Throwable) {
            if (x27 is kotlinx.coroutines.CancellationException) {
                throw x27
            }
            if (error == null) {
                error = catchError(x27, "Home: entry OnFontScaleChange", "logic")
            }
            DslScreenKitAndroidLogicFrontendLoadHome.zeroOutput()
        }
        when {
            try {
                result.isGuest
            } catch (x24: Throwable) {
                if (x24 is kotlinx.coroutines.CancellationException) {
                    throw x24
                }
                if (error == null) {
                    error = catchError(x24, "Home: entry OnFontScaleChange", "route 0 when")
                }
                false
            } -> try {
                navigation.open(NavigationTarget(
                    screen = "Login",
                    input = DslScreenKitAndroidScreenKitLogin.Input(),
                    callbacks = DslScreenKitAndroidScreenKitLogin.Callbacks(),
                    presentation = "replace",
                    transition = NavigationTransition(
                        kind = "fade",
                        duration = (300.0).toInt(),
                        curve = "easeInAndOut",
                    ),
                ), navigationOwner)
            } catch (x25: Throwable) {
                if (x25 is kotlinx.coroutines.CancellationException) {
                    throw x25
                }
                if (error == null) {
                    error = catchError(x25, "Home: entry OnFontScaleChange", "route 0")
                }
            }
        }
    }
    val latest = rememberUpdatedState(handler)
    val x28 = LocalDensity.current.fontScale
    val x29 = rememberUpdatedState(x28)
    LaunchedEffect(Unit) {
        snapshotFlow { x29.value }.drop(1).collect { x30 ->
            enqueueEvent(navigation.scope) {
                latest.value()
            }
        }
    }
}
...
        } catch (x31: Throwable) {
            if (x31 is kotlinx.coroutines.CancellationException) {
                throw x31
...
                error = catchError(x31, "Product: entry ProductLink", "route 0")
...
    var x32 by rememberSaveable { mutableStateOf(false) }
...
        val x33 = entry.arguments?.let { x34 ->
            BundleCompat.getParcelable(x34, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x32 && x33 != null) {
            x32 = true
            val x35 = buildMap<String, Any?> {
...
            val x36 = buildMap<String, Any?> {
                x33.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x33.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x35))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x36))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
    HomeOnFontScaleChangeEntry()
```
Imports: import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.platform.LocalDensity; import androidx.core.os.BundleCompat; import androidx.navigation.NavController; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.stores.LocalCartStore; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent
##### screen.entry.android (Home.OnOnline (dsl-screen-kit-android))
DSL:
```
entry:
  - name: OnOnline
    source:
      kind: android
      event: online
    logic:
      call: dsl-screen-kit-android-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
import android.net.ConnectivityManager
import android.net.Network
...
import androidx.compose.ui.platform.LocalContext
...
/** `Home`: the entry OnOnline, subscribed to online. */
@Composable
fun HomeOnOnlineEntry() {
    val cartStore = LocalCartStore.current
    val navigation = LocalNavigation.current
    val navigationOwner = LocalNavigationOwner.current
    val handler: suspend () -> Unit = {
        var state by ScreenStates.Home.entryState(
            ktJson.decodeFromJsonElement<DslScreenKitAndroidScreenKitHome.State>(
                integralJson(
                    "{\"userId\":\"\",\"query\":\"\",\"items\":[],\"category\":\"all\",\"notify\":false,\"volume\":50,\"showDialog\":false,\"showSnack\":false,\"showSheet\":false,\"draft\":{\"total\":0,\"counts\":[1,2]}}",
                ),
            ),
        )
        var error: DslErrorView<Any?>? = null
        val result = try {
            val x26 = DslScreenKitAndroidLogicFrontendLoadHome.Input(userId = state.userId)
            DslScreenKitAndroidLogicFrontendLoadHome(
                x26,
                DslScreenKitAndroidLogicFrontendLoadHome.Callbacks(
                    setItems = { _ -> },
                    setCart = { value ->
                        cartStore.set(
                            com.github.primegraph.dslscreenkitandroidscreenkit
                                .DslScreenKitAndroidScreenKit.screen_kit.stores.CartStore
                                    .Value(
                                        productIds = value.productIds,
                                        count = value.count,
                                    ),
                        )
                    },
                ),
            )
        } catch (x27: Throwable) {
            if (x27 is kotlinx.coroutines.CancellationException) {
                throw x27
            }
            if (error == null) {
                error = catchError(x27, "Home: entry OnOnline", "logic")
            }
            DslScreenKitAndroidLogicFrontendLoadHome.zeroOutput()
        }
        when {
            try {
                result.isGuest
            } catch (x24: Throwable) {
                if (x24 is kotlinx.coroutines.CancellationException) {
                    throw x24
                }
                if (error == null) {
                    error = catchError(x24, "Home: entry OnOnline", "route 0 when")
                }
                false
            } -> try {
                navigation.open(NavigationTarget(
                    screen = "Login",
                    input = DslScreenKitAndroidScreenKitLogin.Input(),
                    callbacks = DslScreenKitAndroidScreenKitLogin.Callbacks(),
                    presentation = "replace",
                    transition = NavigationTransition(
                        kind = "fade",
                        duration = (300.0).toInt(),
                        curve = "easeInAndOut",
                    ),
                ), navigationOwner)
            } catch (x25: Throwable) {
                if (x25 is kotlinx.coroutines.CancellationException) {
                    throw x25
                }
                if (error == null) {
                    error = catchError(x25, "Home: entry OnOnline", "route 0")
                }
            }
        }
    }
    val latest = rememberUpdatedState(handler)
    val x28 = LocalContext.current
    DisposableEffect(x28) {
        val x29 = x28.getSystemService(ConnectivityManager::class.java)
        val x30 = object : ConnectivityManager.NetworkCallback() {
            private var online = x29.activeNetwork != null

            override fun onAvailable(network: Network) {
                if (!online) {
                    online = true
                    enqueueEvent(navigation.scope) {
                        latest.value()
                    }
                }
            }

            override fun onLost(network: Network) {
                if (x29.activeNetwork == null) {
                    online = false
                }
            }
        }
        x29.registerDefaultNetworkCallback(x30)
        onDispose {
            x29.unregisterNetworkCallback(x30)
        }
    }
}
...
        } catch (x31: Throwable) {
            if (x31 is kotlinx.coroutines.CancellationException) {
                throw x31
...
                error = catchError(x31, "Product: entry ProductLink", "route 0")
...
    var x32 by rememberSaveable { mutableStateOf(false) }
...
        val x33 = entry.arguments?.let { x34 ->
            BundleCompat.getParcelable(x34, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x32 && x33 != null) {
            x32 = true
            val x35 = buildMap<String, Any?> {
...
            val x36 = buildMap<String, Any?> {
                x33.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x33.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x35))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x36))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
    HomeOnOnlineEntry()
```
Imports: import android.net.ConnectivityManager; import android.net.Network; import androidx.compose.ui.platform.LocalContext; import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.DisposableEffect; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.core.os.BundleCompat; import androidx.navigation.NavController; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.stores.LocalCartStore; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent
##### screen.entry.android (Home.OnOffline (dsl-screen-kit-android))
DSL:
```
entry:
  - name: OnOffline
    source:
      kind: android
      event: offline
    logic:
      call: dsl-screen-kit-android-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
import android.net.ConnectivityManager
import android.net.Network
...
import androidx.compose.ui.platform.LocalContext
...
/** `Home`: the entry OnOffline, subscribed to offline. */
@Composable
fun HomeOnOfflineEntry() {
    val cartStore = LocalCartStore.current
    val navigation = LocalNavigation.current
    val navigationOwner = LocalNavigationOwner.current
    val handler: suspend () -> Unit = {
        var state by ScreenStates.Home.entryState(
            ktJson.decodeFromJsonElement<DslScreenKitAndroidScreenKitHome.State>(
                integralJson(
                    "{\"userId\":\"\",\"query\":\"\",\"items\":[],\"category\":\"all\",\"notify\":false,\"volume\":50,\"showDialog\":false,\"showSnack\":false,\"showSheet\":false,\"draft\":{\"total\":0,\"counts\":[1,2]}}",
                ),
            ),
        )
        var error: DslErrorView<Any?>? = null
        val result = try {
            val x26 = DslScreenKitAndroidLogicFrontendLoadHome.Input(userId = state.userId)
            DslScreenKitAndroidLogicFrontendLoadHome(
                x26,
                DslScreenKitAndroidLogicFrontendLoadHome.Callbacks(
                    setItems = { _ -> },
                    setCart = { value ->
                        cartStore.set(
                            com.github.primegraph.dslscreenkitandroidscreenkit
                                .DslScreenKitAndroidScreenKit.screen_kit.stores.CartStore
                                    .Value(
                                        productIds = value.productIds,
                                        count = value.count,
                                    ),
                        )
                    },
                ),
            )
        } catch (x27: Throwable) {
            if (x27 is kotlinx.coroutines.CancellationException) {
                throw x27
            }
            if (error == null) {
                error = catchError(x27, "Home: entry OnOffline", "logic")
            }
            DslScreenKitAndroidLogicFrontendLoadHome.zeroOutput()
        }
        when {
            try {
                result.isGuest
            } catch (x24: Throwable) {
                if (x24 is kotlinx.coroutines.CancellationException) {
                    throw x24
                }
                if (error == null) {
                    error = catchError(x24, "Home: entry OnOffline", "route 0 when")
                }
                false
            } -> try {
                navigation.open(NavigationTarget(
                    screen = "Login",
                    input = DslScreenKitAndroidScreenKitLogin.Input(),
                    callbacks = DslScreenKitAndroidScreenKitLogin.Callbacks(),
                    presentation = "replace",
                    transition = NavigationTransition(
                        kind = "fade",
                        duration = (300.0).toInt(),
                        curve = "easeInAndOut",
                    ),
                ), navigationOwner)
            } catch (x25: Throwable) {
                if (x25 is kotlinx.coroutines.CancellationException) {
                    throw x25
                }
                if (error == null) {
                    error = catchError(x25, "Home: entry OnOffline", "route 0")
                }
            }
        }
    }
    val latest = rememberUpdatedState(handler)
    val x28 = LocalContext.current
    DisposableEffect(x28) {
        val x29 = x28.getSystemService(ConnectivityManager::class.java)
        val x30 = object : ConnectivityManager.NetworkCallback() {
            private var online = x29.activeNetwork != null

            override fun onAvailable(network: Network) {
                if (!online) {
                    online = true
                }
            }

            override fun onLost(network: Network) {
                if (x29.activeNetwork == null) {
                    online = false
                    enqueueEvent(navigation.scope) {
                        latest.value()
                    }
                }
            }
        }
        x29.registerDefaultNetworkCallback(x30)
        onDispose {
            x29.unregisterNetworkCallback(x30)
        }
    }
}
...
        } catch (x31: Throwable) {
            if (x31 is kotlinx.coroutines.CancellationException) {
                throw x31
...
                error = catchError(x31, "Product: entry ProductLink", "route 0")
...
    var x32 by rememberSaveable { mutableStateOf(false) }
...
        val x33 = entry.arguments?.let { x34 ->
            BundleCompat.getParcelable(x34, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x32 && x33 != null) {
            x32 = true
            val x35 = buildMap<String, Any?> {
...
            val x36 = buildMap<String, Any?> {
                x33.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x33.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x35))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x36))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
    HomeOnOfflineEntry()
```
Imports: import android.net.ConnectivityManager; import android.net.Network; import androidx.compose.ui.platform.LocalContext; import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.DisposableEffect; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.core.os.BundleCompat; import androidx.navigation.NavController; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.stores.LocalCartStore; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent
##### screen.entry.android (Home.OnKeyboardShow (dsl-screen-kit-android))
DSL:
```
entry:
  - name: OnKeyboardShow
    source:
      kind: android
      event: keyboardShow
    logic:
      call: dsl-screen-kit-android-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
import android.view.ViewTreeObserver
...
import androidx.compose.ui.platform.LocalView
...
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
...
/** `Home`: the entry OnKeyboardShow, subscribed to keyboardShow. */
@Composable
fun HomeOnKeyboardShowEntry() {
    val cartStore = LocalCartStore.current
    val navigation = LocalNavigation.current
    val navigationOwner = LocalNavigationOwner.current
    val handler: suspend () -> Unit = {
        var state by ScreenStates.Home.entryState(
            ktJson.decodeFromJsonElement<DslScreenKitAndroidScreenKitHome.State>(
                integralJson(
                    "{\"userId\":\"\",\"query\":\"\",\"items\":[],\"category\":\"all\",\"notify\":false,\"volume\":50,\"showDialog\":false,\"showSnack\":false,\"showSheet\":false,\"draft\":{\"total\":0,\"counts\":[1,2]}}",
                ),
            ),
        )
        var error: DslErrorView<Any?>? = null
        val result = try {
            val x26 = DslScreenKitAndroidLogicFrontendLoadHome.Input(userId = state.userId)
            DslScreenKitAndroidLogicFrontendLoadHome(
                x26,
                DslScreenKitAndroidLogicFrontendLoadHome.Callbacks(
                    setItems = { _ -> },
                    setCart = { value ->
                        cartStore.set(
                            com.github.primegraph.dslscreenkitandroidscreenkit
                                .DslScreenKitAndroidScreenKit.screen_kit.stores.CartStore
                                    .Value(
                                        productIds = value.productIds,
                                        count = value.count,
                                    ),
                        )
                    },
                ),
            )
        } catch (x27: Throwable) {
            if (x27 is kotlinx.coroutines.CancellationException) {
                throw x27
            }
            if (error == null) {
                error = catchError(x27, "Home: entry OnKeyboardShow", "logic")
            }
            DslScreenKitAndroidLogicFrontendLoadHome.zeroOutput()
        }
        when {
            try {
                result.isGuest
            } catch (x24: Throwable) {
                if (x24 is kotlinx.coroutines.CancellationException) {
                    throw x24
                }
                if (error == null) {
                    error = catchError(x24, "Home: entry OnKeyboardShow", "route 0 when")
                }
                false
            } -> try {
                navigation.open(NavigationTarget(
                    screen = "Login",
                    input = DslScreenKitAndroidScreenKitLogin.Input(),
                    callbacks = DslScreenKitAndroidScreenKitLogin.Callbacks(),
                    presentation = "replace",
                    transition = NavigationTransition(
                        kind = "fade",
                        duration = (300.0).toInt(),
                        curve = "easeInAndOut",
                    ),
                ), navigationOwner)
            } catch (x25: Throwable) {
                if (x25 is kotlinx.coroutines.CancellationException) {
                    throw x25
                }
                if (error == null) {
                    error = catchError(x25, "Home: entry OnKeyboardShow", "route 0")
                }
            }
        }
    }
    val latest = rememberUpdatedState(handler)
    val x28 = LocalView.current
    val x29 = LocalDensity.current
    DisposableEffect(x28) {
        var x30 =
            ViewCompat.getRootWindowInsets(x28)?.isVisible(WindowInsetsCompat.Type.ime()) == true
        val x31 = ViewTreeObserver.OnGlobalLayoutListener {
            val x32 = ViewCompat.getRootWindowInsets(x28)
            val x33 = x32?.isVisible(WindowInsetsCompat.Type.ime()) == true
            if (x33 != x30) {
                x30 = x33
                if (x33) {
                    val x34 = x32?.getInsets(WindowInsetsCompat.Type.ime())?.bottom ?: 0
                    enqueueEvent(navigation.scope) {
                        latest.value()
                    }
                }
            }
        }
        x28.viewTreeObserver.addOnGlobalLayoutListener(x31)
        onDispose {
            x28.viewTreeObserver.removeOnGlobalLayoutListener(x31)
        }
    }
}
...
        } catch (x35: Throwable) {
            if (x35 is kotlinx.coroutines.CancellationException) {
                throw x35
...
                error = catchError(x35, "Product: entry ProductLink", "route 0")
...
    var x36 by rememberSaveable { mutableStateOf(false) }
...
        val x37 = entry.arguments?.let { x38 ->
            BundleCompat.getParcelable(x38, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x36 && x37 != null) {
            x36 = true
            val x39 = buildMap<String, Any?> {
...
            val x40 = buildMap<String, Any?> {
                x37.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x37.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x39))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x40))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
    HomeOnKeyboardShowEntry()
```
Imports: import android.view.ViewTreeObserver; import androidx.compose.ui.platform.LocalView; import androidx.core.view.ViewCompat; import androidx.core.view.WindowInsetsCompat; import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.DisposableEffect; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.compose.ui.platform.LocalDensity; import androidx.core.os.BundleCompat; import androidx.navigation.NavController; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.stores.LocalCartStore; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent
##### screen.entry.android (Home.OnKeyboardHide (dsl-screen-kit-android))
DSL:
```
entry:
  - name: OnKeyboardHide
    source:
      kind: android
      event: keyboardHide
    logic:
      call: dsl-screen-kit-android-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
import android.view.ViewTreeObserver
...
import androidx.compose.ui.platform.LocalView
...
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
...
/** `Home`: the entry OnKeyboardHide, subscribed to keyboardHide. */
@Composable
fun HomeOnKeyboardHideEntry() {
    val cartStore = LocalCartStore.current
    val navigation = LocalNavigation.current
    val navigationOwner = LocalNavigationOwner.current
    val handler: suspend () -> Unit = {
        var state by ScreenStates.Home.entryState(
            ktJson.decodeFromJsonElement<DslScreenKitAndroidScreenKitHome.State>(
                integralJson(
                    "{\"userId\":\"\",\"query\":\"\",\"items\":[],\"category\":\"all\",\"notify\":false,\"volume\":50,\"showDialog\":false,\"showSnack\":false,\"showSheet\":false,\"draft\":{\"total\":0,\"counts\":[1,2]}}",
                ),
            ),
        )
        var error: DslErrorView<Any?>? = null
        val result = try {
            val x26 = DslScreenKitAndroidLogicFrontendLoadHome.Input(userId = state.userId)
            DslScreenKitAndroidLogicFrontendLoadHome(
                x26,
                DslScreenKitAndroidLogicFrontendLoadHome.Callbacks(
                    setItems = { _ -> },
                    setCart = { value ->
                        cartStore.set(
                            com.github.primegraph.dslscreenkitandroidscreenkit
                                .DslScreenKitAndroidScreenKit.screen_kit.stores.CartStore
                                    .Value(
                                        productIds = value.productIds,
                                        count = value.count,
                                    ),
                        )
                    },
                ),
            )
        } catch (x27: Throwable) {
            if (x27 is kotlinx.coroutines.CancellationException) {
                throw x27
            }
            if (error == null) {
                error = catchError(x27, "Home: entry OnKeyboardHide", "logic")
            }
            DslScreenKitAndroidLogicFrontendLoadHome.zeroOutput()
        }
        when {
            try {
                result.isGuest
            } catch (x24: Throwable) {
                if (x24 is kotlinx.coroutines.CancellationException) {
                    throw x24
                }
                if (error == null) {
                    error = catchError(x24, "Home: entry OnKeyboardHide", "route 0 when")
                }
                false
            } -> try {
                navigation.open(NavigationTarget(
                    screen = "Login",
                    input = DslScreenKitAndroidScreenKitLogin.Input(),
                    callbacks = DslScreenKitAndroidScreenKitLogin.Callbacks(),
                    presentation = "replace",
                    transition = NavigationTransition(
                        kind = "fade",
                        duration = (300.0).toInt(),
                        curve = "easeInAndOut",
                    ),
                ), navigationOwner)
            } catch (x25: Throwable) {
                if (x25 is kotlinx.coroutines.CancellationException) {
                    throw x25
                }
                if (error == null) {
                    error = catchError(x25, "Home: entry OnKeyboardHide", "route 0")
                }
            }
        }
    }
    val latest = rememberUpdatedState(handler)
    val x28 = LocalView.current
    val x29 = LocalDensity.current
    DisposableEffect(x28) {
        var x30 =
            ViewCompat.getRootWindowInsets(x28)?.isVisible(WindowInsetsCompat.Type.ime()) == true
        val x31 = ViewTreeObserver.OnGlobalLayoutListener {
            val x32 = ViewCompat.getRootWindowInsets(x28)
            val x33 = x32?.isVisible(WindowInsetsCompat.Type.ime()) == true
            if (x33 != x30) {
                x30 = x33
                if (!x33) {
                    enqueueEvent(navigation.scope) {
                        latest.value()
                    }
                }
            }
        }
        x28.viewTreeObserver.addOnGlobalLayoutListener(x31)
        onDispose {
            x28.viewTreeObserver.removeOnGlobalLayoutListener(x31)
        }
    }
}
...
        } catch (x35: Throwable) {
            if (x35 is kotlinx.coroutines.CancellationException) {
                throw x35
...
                error = catchError(x35, "Product: entry ProductLink", "route 0")
...
    var x36 by rememberSaveable { mutableStateOf(false) }
...
        val x37 = entry.arguments?.let { x38 ->
            BundleCompat.getParcelable(x38, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x36 && x37 != null) {
            x36 = true
            val x39 = buildMap<String, Any?> {
...
            val x40 = buildMap<String, Any?> {
                x37.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x37.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x39))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x40))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
    HomeOnKeyboardHideEntry()
```
Imports: import android.view.ViewTreeObserver; import androidx.compose.ui.platform.LocalView; import androidx.core.view.ViewCompat; import androidx.core.view.WindowInsetsCompat; import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.DisposableEffect; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.compose.ui.platform.LocalDensity; import androidx.core.os.BundleCompat; import androidx.navigation.NavController; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.stores.LocalCartStore; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent

#### Whether the graph in hand supports it
The graph in hand: screenKit, android, Kotlin, compose.
- ScreenKit platform android: Kotlin, framework compose; drivers: m3.
- ScreenKit elements: all 91 kinds are drawn on android.

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen entry.transportCallback
An entry subscription of a screen; on its source it optionally runs logic, writes the state, requests permissions, then evaluates the route table, in the order of a handler; a step that fails is skipped and the first failure is kept in `error`, as for a handler A callback a frontend transport exposes; the callback payload is the event scope of the subscription

#### Facts
Part of ScreenKitEntry.

#### Fields
##### ScreenKitTransportCallbackEntrySource - A callback a frontend transport exposes; the callback payload is the event scope of the subscription
- kind: one of "transportCallback", required
- transport: string, required - Reference to a transport of a frontend dependency: versionId.yaml#/TransportName
- callback: string, required - Name of a callback the transport declares


#### What it compiles into
##### screen.entry.transportCallback (Home.UserChanged (dsl-screen-kit-android))
DSL:
```
entry:
  - name: UserChanged
    source:
      kind: transportCallback
      transport: dsl-screen-kit-android-logic.yaml#/AuthListener
      callback: onUserChanged
    assign:
      - path: userId
        value: ${event.userId}
    routes:
      - when: ${event.userId == ""}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/App.kt
                    TransportSubscriptions()
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Transports.kt
package com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app

import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.setValue
import com.github.primegraph.core.runtime.DslErrorView
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.ktJson
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.AuthListener as DslScreenKitAndroidLogicFrontendAuthListener
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Home as DslScreenKitAndroidScreenKitHome
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Login as DslScreenKitAndroidScreenKitLogin
import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError
import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent
import kotlinx.serialization.json.decodeFromJsonElement

/**
 * Instantiates every frontend transport an entry of the package subscribes to, once, with
 * the subscribed callbacks running the entry handlers, and stops what they listen to when
 * the app leaves.
 */
@Composable
fun TransportSubscriptions() {
    val navigation = LocalNavigation.current
    DisposableEffect(Unit) {
        val x4 = DslScreenKitAndroidLogicFrontendAuthListener(
            DslScreenKitAndroidLogicFrontendAuthListener.Input,
            DslScreenKitAndroidLogicFrontendAuthListener.Callbacks(
                onUserChanged = { event ->
                    enqueueEvent(navigation.scope) {
                        var state by ScreenStates.Home.entryState(
                            ktJson.decodeFromJsonElement<DslScreenKitAndroidScreenKitHome.State>(
                                integralJson(
                                    "{\"userId\":\"\",\"query\":\"\",\"items\":[],\"category\":\"all\",\"notify\":false,\"volume\":50,\"showDialog\":false,\"showSnack\":false,\"showSheet\":false,\"draft\":{\"total\":0,\"counts\":[1,2]}}",
                                ),
                            ),
                        )
                        var error: DslErrorView<Any?>? = null
                        try {
                            state = state.copy(userId = event.userId)
                        } catch (x1: Throwable) {
                            if (x1 is kotlinx.coroutines.CancellationException) {
                                throw x1
                            }
                            if (error == null) {
                                error = catchError(x1, "Home: entry UserChanged", "assign userId")
                            }
                        }
                        when {
                            try {
                                (event.userId == "")
                            } catch (x2: Throwable) {
                                if (x2 is kotlinx.coroutines.CancellationException) {
                                    throw x2
                                }
                                if (error == null) {
                                    error =
                                        catchError(x2, "Home: entry UserChanged", "route 0 when")
                                }
                                false
                            } -> try {
                                navigation.open(NavigationTarget(
                                    screen = "Login",
                                    input = DslScreenKitAndroidScreenKitLogin.Input(),
                                    callbacks = DslScreenKitAndroidScreenKitLogin.Callbacks(),
                                    presentation = "replace",
                                    transition = NavigationTransition(
                                        kind = "platformDefault",
                                        duration = 300,
                                        curve = "easeInAndOut",
                                    ),
                                ), NavigationOwner.Screen("Home"))
                            } catch (x3: Throwable) {
                                if (x3 is kotlinx.coroutines.CancellationException) {
                                    throw x3
                                }
                                if (error == null) {
                                    error = catchError(x3, "Home: entry UserChanged", "route 0")
                                }
                            }
                        }
                    }.join()
                },
            ),
        )
        onDispose {
            x4.functions.values.forEach { stop -> stop() }
        }
    }
}
```
Imports: import androidx.compose.runtime.Composable; import androidx.compose.runtime.DisposableEffect; import androidx.compose.runtime.getValue; import androidx.compose.runtime.setValue; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.AuthListener as DslScreenKitAndroidLogicFrontendAuthListener; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Home as DslScreenKitAndroidScreenKitHome; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Login as DslScreenKitAndroidScreenKitLogin; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Composable, DisposableEffect, DslErrorView, catchError, enqueueEvent, getValue, integralJson, ktJson, setValue

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen entry.unhandledError
An entry subscription of a screen; on its source it optionally runs logic, writes the state, requests permissions, then evaluates the route table, in the order of a handler; a step that fails is skipped and the first failure is kept in `error`, as for a handler Every platform: an opening source; for each failure of a handler whose chain does not read `error` the app opens the screen holding the entry on top of whatever is shown, then runs the chain of the entry on that screen with the error record as the event (`code`, `payload`, `place` the handler or element it arose in, `step` the step it arose at, `time` when), so it writes the screen's state with `assign`; the screen takes no input and no route leads to it. At most one entry of the app the graph mounts subscribes. A failure inside the chain of the entry is printed and kept, never delivered again

#### Facts
Part of ScreenKitEntry.

#### Fields
##### ScreenKitUnhandledErrorEntrySource - Every platform: an opening source; for each failure of a handler whose chain does not read `error` the app opens the screen holding the entry on top of whatever is shown, then runs the chain of the entry on that screen with the error record as the event (`code`, `payload`, `place` the handler or element it arose in, `step` the step it arose at, `time` when), so it writes the screen's state with `assign`; the screen takes no input and no route leads to it. At most one entry of the app the graph mounts subscribes. A failure inside the chain of the entry is printed and kept, never delivered again
- kind: one of "unhandledError", required


#### What it compiles into
##### screen.entry.unhandledError (Oops.Failed (dsl-screen-kit-android-plain))
DSL:
```
entry:
  - name: Failed
    source:
      kind: unhandledError
    logic:
      call: dsl-screen-kit-android-logic.yaml#/ReportFailure
      input: '${{ "code": event.code, "place": event.place }}'
      callbacks: {}
    assign:
      - path: code
        value: ${event.code}
      - path: details
        value: ${json.marshal(event.payload)}
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/runtime/Runtime.kt
fun Runtime.jsonMarshal(write: () -> String): String =
    runCatching { write() }.getOrElse {
        logError("[dsl] json.marshal could not encode the value: $it")
        "null"
    }

fun Runtime.logError(message: Any?) {
    System.err.println(message)
}
--- src/main/kotlin/screen-kit/DslScreenKitAndroidPlainScreenKit/app/App.kt
                    ErrorSubscriptions()
--- src/main/kotlin/screen-kit/DslScreenKitAndroidPlainScreenKit/app/Errors.kt
package com.github.primegraph.dslscreenkitandroidplainscreenkit.DslScreenKitAndroidPlainScreenKit.screen_kit.app

import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.setValue
import com.github.primegraph.core.runtime.DslError
import com.github.primegraph.core.runtime.DslErrorView
import com.github.primegraph.core.runtime.DslThrow
import com.github.primegraph.core.runtime.Runtime
import com.github.primegraph.core.runtime.integralJson
import com.github.primegraph.core.runtime.jsonElementOfAny
import com.github.primegraph.core.runtime.ktJson
import com.github.primegraph.dslscreenkitandroidplainscreenkit.DslScreenKitAndroidLogicFrontend.frontend.ReportFailure as DslScreenKitAndroidLogicFrontendReportFailure
import com.github.primegraph.dslscreenkitandroidplainscreenkit.DslScreenKitAndroidPlainScreenKit.screen_kit.schemas.Schemas
import com.github.primegraph.dslscreenkitandroidplainscreenkit.DslScreenKitAndroidPlainScreenKit.screen_kit.screens.Oops as DslScreenKitAndroidPlainScreenKitOops
import com.github.primegraph.dslscreenkitandroidplainscreenkit.runtime.catchUndelivered
import com.github.primegraph.dslscreenkitandroidplainscreenkit.runtime.enqueueEvent
import com.github.primegraph.dslscreenkitandroidplainscreenkit.runtime.jsonMarshal
import com.github.primegraph.dslscreenkitandroidplainscreenkit.runtime.onCaughtError
import java.time.OffsetDateTime
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.decodeFromJsonElement
import kotlinx.serialization.json.encodeToJsonElement

object ErrorSubscriptions {
    internal object Validators {
        fun check1(value: JsonElement, path: String) {
            if (value !is JsonObject) {
                fail(path, "object", kindOf(value))
            }
            if (!value.containsKey("code")) {
                fail("$path/code", "required", "absent")
            }
            if (!value.containsKey("payload")) {
                fail("$path/payload", "required", "absent")
            }
            if (!value.containsKey("place")) {
                fail("$path/place", "required", "absent")
            }
            if (!value.containsKey("step")) {
                fail("$path/step", "required", "absent")
            }
            if (!value.containsKey("time")) {
                fail("$path/time", "required", "absent")
            }
            value["code"]?.let { check2(it, "$path/code") }
            value["place"]?.let { check3(it, "$path/place") }
            value["step"]?.let { check4(it, "$path/step") }
            value["time"]?.let { check5(it, "$path/time") }
            for (key in value.keys) {
                if (key !in setOf("code", "payload", "place", "step", "time")) {
                    fail("$path/$key", "no additional property", "present")
                }
            }
        }

        fun check2(value: JsonElement, path: String) {
            if (value !is JsonPrimitive || !value.isString) {
                fail(path, "string", kindOf(value))
            }
        }

        fun check3(value: JsonElement, path: String) {
            if (value !is JsonPrimitive || !value.isString) {
                fail(path, "string", kindOf(value))
            }
        }

        fun check4(value: JsonElement, path: String) {
            if (value !is JsonPrimitive || !value.isString) {
                fail(path, "string", kindOf(value))
            }
        }

        fun check5(value: JsonElement, path: String) {
            if (value !is JsonPrimitive || !value.isString) {
                fail(path, "string", kindOf(value))
            }
            if (!isDateTime(value.content)) {
                fail(path, "format date-time", "string")
            }
        }

        private fun isDateTime(text: String): Boolean =
            kotlin.runCatching { OffsetDateTime.parse(text) }.isSuccess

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

    /**
     * Opens the screen of the unhandled-error entry on top of what is shown for every error the
     * package catches while the app is composed, then runs the chain of the entry on that
     * screen; each is an event of its own, the chain starting once the screen holds its state.
     */
    @Composable
    operator fun invoke() {
        val navigation = LocalNavigation.current
        DisposableEffect(Unit) {
            val x8 = onCaughtError { x9 ->
                val x10 = ktJson.encodeToJsonElement(
                    Schemas.Schema7(
                        code = x9.error.code,
                        payload = x9.error.payload,
                        place = x9.place,
                        step = x9.step,
                        time = x9.time,
                    ),
                )
                enqueueEvent(navigation.scope) {
                    var error: DslErrorView<Any?>? = null
                    try {
                        navigation.open(NavigationTarget(
                            screen = "Oops",
                            input = DslScreenKitAndroidPlainScreenKitOops.Input(),
                            callbacks = DslScreenKitAndroidPlainScreenKitOops.Callbacks(),
                            presentation = "push",
                            transition = NavigationTransition(
                                kind = "platformDefault",
                                duration = 300,
                                curve = "easeInAndOut",
                            ),
                        ), NavigationOwner.Top)
                    } catch (x1: Throwable) {
                        if (x1 is kotlinx.coroutines.CancellationException) {
                            throw x1
                        }
                        if (error == null) {
                            error = catchUndelivered(x1, "Oops: entry Failed", "route")
                        }
                    }
                }
                enqueueEvent(navigation.scope) {
                    val x6 = x10
                    var state by ScreenStates.Oops.entryState(
                        ktJson.decodeFromJsonElement<DslScreenKitAndroidPlainScreenKitOops.State>(
                            integralJson("{\"code\":\"\",\"details\":\"\"}"),
                        ),
                    )
                    var error: DslErrorView<Any?>? = null
                    var event = Schemas.zeroSchema7()
                    try {
                        Validators.check1(x6, "event")
                        event = ktJson.decodeFromJsonElement<Schemas.Schema7>(x6)
                    } catch (x7: Throwable) {
                        if (x7 is kotlinx.coroutines.CancellationException) {
                            throw x7
                        }
                        if (error == null) {
                            error = catchUndelivered(x7, "Oops: entry Failed", "seam")
                        }
                    }
                    try {
                        val x4 = DslScreenKitAndroidLogicFrontendReportFailure.Input(
                            code = event.code,
                            place = event.place,
                        )
                        DslScreenKitAndroidLogicFrontendReportFailure(
                            x4,
                        )
                    } catch (x5: Throwable) {
                        if (x5 is kotlinx.coroutines.CancellationException) {
                            throw x5
                        }
                        if (error == null) {
                            error = catchUndelivered(x5, "Oops: entry Failed", "logic")
                        }
                    }
                    try {
                        state = state.copy(code = event.code)
                    } catch (x2: Throwable) {
                        if (x2 is kotlinx.coroutines.CancellationException) {
                            throw x2
                        }
                        if (error == null) {
                            error = catchUndelivered(x2, "Oops: entry Failed", "assign code")
                        }
                    }
                    try {
                        state = state.copy(
                            details =
                                Runtime.jsonMarshal { jsonElementOfAny(event.payload).toString() },
                        )
                    } catch (x3: Throwable) {
                        if (x3 is kotlinx.coroutines.CancellationException) {
                            throw x3
                        }
                        if (error == null) {
                            error = catchUndelivered(x3, "Oops: entry Failed", "assign details")
                        }
                    }
                }
            }
            onDispose { x8() }
        }
    }
}
--- src/main/kotlin/screen-kit/DslScreenKitAndroidPlainScreenKit/app/Router.kt
        CompositionLocalProvider(LocalNavigationLayer provides layer.key) {
            DslScreenKitAndroidPlainScreenKitOops(
                layer.target.input as DslScreenKitAndroidPlainScreenKitOops.Input,
                layer.target.callbacks as DslScreenKitAndroidPlainScreenKitOops.Callbacks,
            )
        }
--- src/main/kotlin/screen-kit/DslScreenKitAndroidPlainScreenKit/app/ScreenStates.kt
import com.github.primegraph.dslscreenkitandroidplainscreenkit.DslScreenKitAndroidPlainScreenKit.screen_kit.screens.Oops as DslScreenKitAndroidPlainScreenKitOops
...
    val Oops = HeldStates<DslScreenKitAndroidPlainScreenKitOops.State>()
--- src/main/kotlin/screen-kit/DslScreenKitAndroidPlainScreenKit/schemas/Schemas.kt
    /**
     * 
     *
     * @param code The code of the error
     * @param payload The payload the error was raised with, of no declared type
     * @param place The handler or the element the error arose in
     * @param step The step of the handler it arose at: logic, assign <path>, route <n>, ...
     * @param time When the package caught it
     */
    @Serializable

    data class Schema7 (

        /* The code of the error */
        @SerialName(value = "code")
        val code: kotlin.String,

        /* The payload the error was raised with, of no declared type */
        @Contextual @SerialName(value = "payload")
        val payload: kotlin.Any?,

        /* The handler or the element the error arose in */
        @SerialName(value = "place")
        val place: kotlin.String,

        /* The step of the handler it arose at: logic, assign <path>, route <n>, ... */
        @SerialName(value = "step")
        val step: kotlin.String,

        /* When the package caught it */
        @Contextual @SerialName(value = "time")
        val time: java.time.OffsetDateTime

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): Schema7 =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of Schema7: every required field at the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroSchema7(): Schema7 = Schema7(
        code = "",
        payload = null,
        place = "",
        step = "",
        time = java.time.Instant.EPOCH.atOffset(java.time.ZoneOffset.UTC),
    )
--- src/main/kotlin/screen-kit/DslScreenKitAndroidPlainScreenKit/screens/Oops.kt
import com.github.primegraph.dslscreenkitandroidplainscreenkit.DslScreenKitAndroidPlainScreenKit.screen_kit.app.ScreenStates
...
import com.github.primegraph.dslscreenkitandroidplainscreenkit.DslScreenKitAndroidPlainScreenKit.screen_kit.app.rememberHeldState
...
        var state by rememberHeldState(ScreenStates.Oops) {
```
Imports: import com.github.primegraph.core.runtime.Runtime; import androidx.compose.runtime.Composable; import androidx.compose.runtime.DisposableEffect; import androidx.compose.runtime.getValue; import androidx.compose.runtime.setValue; import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidplainscreenkit.DslScreenKitAndroidLogicFrontend.frontend.ReportFailure as DslScreenKitAndroidLogicFrontendReportFailure; import com.github.primegraph.dslscreenkitandroidplainscreenkit.DslScreenKitAndroidPlainScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidplainscreenkit.DslScreenKitAndroidPlainScreenKit.screen_kit.screens.Oops as DslScreenKitAndroidPlainScreenKitOops; import com.github.primegraph.dslscreenkitandroidplainscreenkit.runtime.catchUndelivered; import com.github.primegraph.dslscreenkitandroidplainscreenkit.runtime.enqueueEvent; import com.github.primegraph.dslscreenkitandroidplainscreenkit.runtime.jsonMarshal; import com.github.primegraph.dslscreenkitandroidplainscreenkit.runtime.onCaughtError; import java.time.OffsetDateTime; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.encodeToJsonElement; import androidx.compose.runtime.CompositionLocalProvider; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import com.github.primegraph.dslscreenkitandroidplainscreenkit.DslScreenKitAndroidPlainScreenKit.screen_kit.app.ScreenStates; import com.github.primegraph.dslscreenkitandroidplainscreenkit.DslScreenKitAndroidPlainScreenKit.screen_kit.app.rememberHeldState
Runtime helpers: Composable, DisposableEffect, DslError, DslErrorView, DslThrow, Runtime, catchUndelivered, enqueueEvent, getValue, integralJson, jsonElementOfAny, jsonMarshal, kt, ktJson, logError, onCaughtError, setValue

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen settings.title
Title of the screen; a JSON string literal or a `${...}` expression

#### Fields
- title: ScreenKitText, optional, nullable: true - Title of the screen; a JSON string literal or a `${...}` expression

##### ScreenKitText - Text the author sets: a JSON string literal such as `"Hello"` or a `${...}` DSL expression that evaluates to a string; bare unquoted text is not a value


#### What it compiles into
Not emitted for Kotlin / compose: the emitter emits it only for TypeScript / react.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-parity-android.yaml at ScrollParity:
```yaml
kind: screen
settings:
  safeArea: 'true'
  hideKeyboardOnTap: 'false'
  disableBack: 'false'
```

### screen settings.safeArea
Keeps the content inside the safe area of the device

#### Fields
- safeArea: ScreenKitBoolean, required - Keeps the content inside the safe area of the device

##### ScreenKitBoolean - A flag: `true`, `false` or a `${...}` DSL expression evaluating to a boolean


#### What it compiles into
##### screen.settings.safeArea (Home.settings.safeArea (dsl-screen-kit-android))
DSL:
```
settings:
  safeArea: 'true'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
            safeArea = true,
```

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.backgroundColor
Background color of the screen; a CSS color or a `${theme.colors.<slot>}` expression; null takes the theme background

#### Fields
- backgroundColor: ScreenKitColor, optional, nullable: true - Background color of the screen; a CSS color or a `${theme.colors.<slot>}` expression; null takes the theme background

##### ScreenKitColor - A color: a JSON string literal holding a CSS Color Level 4 color (`"#RRGGBB"`, `"#RRGGBBAA"`, `"rgb(...)"`, `"hsl(...)"`, a named color) or a `${...}` expression such as `${theme.colors.primary}`; theme colors resolve per color mode at compile time


#### What it compiles into
##### screen.settings.backgroundColor (Home.settings.backgroundColor (dsl-screen-kit-android))
DSL:
```
settings:
  backgroundColor: ${theme.colors.primaryBackground}
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
            background = parseColor(colors.primaryBackground),
```
Imports: import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.hideKeyboardOnTap
Hides the on-screen keyboard when the screen background is tapped

#### Fields
- hideKeyboardOnTap: ScreenKitBoolean, required - Hides the on-screen keyboard when the screen background is tapped

##### ScreenKitBoolean - A flag: `true`, `false` or a `${...}` DSL expression evaluating to a boolean


#### What it compiles into
##### screen.settings.hideKeyboardOnTap (Home.settings.hideKeyboardOnTap (dsl-screen-kit-android))
DSL:
```
settings:
  hideKeyboardOnTap: 'true'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
            hideKeyboardOnTap = true,
```

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.disableBack
Disables the platform back gesture and button on this screen

#### Fields
- disableBack: ScreenKitBoolean, required - Disables the platform back gesture and button on this screen

##### ScreenKitBoolean - A flag: `true`, `false` or a `${...}` DSL expression evaluating to a boolean


#### What it compiles into
##### screen.settings.disableBack (Home.settings.disableBack (dsl-screen-kit-android))
DSL:
```
settings:
  disableBack: 'false'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
            disableBack = false,
```

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.permissions
Device permissions the screen declares; only iOS and Android request them, a web screen declares none

#### Fields
- permissions: ScreenKitPermissionRequestsList, optional - Device permissions the screen declares; only iOS and Android request them, a web screen declares none

##### ScreenKitPermissionRequestsList - Permissions a screen declares


#### What it compiles into
##### screen.settings.permissions (Home.settings.permissions (dsl-screen-kit-android))
DSL:
```
settings:
  permissions:
    - permission: camera
      when: onEnter
```
Kotlin / compose:
```
--- src/main/AndroidManifest.xml
    <uses-permission android:name="android.permission.CAMERA" />
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
import androidx.compose.runtime.LaunchedEffect
...
    "camera" to listOf(
        ManifestPermission("android.permission.CAMERA", 1, null),
    ),
...
/** Requests the permissions `Home` declares on enter, each time it opens. */
@Composable
fun HomeEnterPermissions() {
    val permissions = LocalPermissions.current
    LaunchedEffect(Unit) {
        permissions.request(listOf("camera"))
    }
}
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
    HomeEnterPermissions()
```
Imports: import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.Composable
Runtime helpers: LaunchedEffect
##### screen.settings.permissions (Home.settings.permissions microphone (dsl-screen-kit-android))
DSL:
```
settings:
  permissions:
    - permission: microphone
      when: onEnter
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
        permissions.request(listOf("camera", "microphone"))
```
##### screen.settings.permissions (Home.settings.permissions photos (dsl-screen-kit-android))
DSL:
```
settings:
  permissions:
    - permission: photos
      when: onEnter
```
Kotlin / compose:
```
--- src/main/AndroidManifest.xml
    <uses-permission android:name="android.permission.READ_MEDIA_IMAGES" />
    <uses-permission android:name="android.permission.READ_MEDIA_VIDEO" />
    <uses-permission android:name="android.permission.READ_MEDIA_VISUAL_USER_SELECTED" />
    <uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" android:maxSdkVersion="32" />
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
    "photos" to listOf(
        ManifestPermission("android.permission.READ_MEDIA_IMAGES", 33, null),
        ManifestPermission("android.permission.READ_MEDIA_VIDEO", 33, null),
        ManifestPermission("android.permission.READ_MEDIA_VISUAL_USER_SELECTED", 34, null),
        ManifestPermission("android.permission.READ_EXTERNAL_STORAGE", 1, 32),
    ),
...
        permissions.request(listOf("camera", "photos"))
```
##### screen.settings.permissions (Home.settings.permissions photosAddOnly (dsl-screen-kit-android))
DSL:
```
settings:
  permissions:
    - permission: photosAddOnly
      when: onEnter
```
Kotlin / compose:
```
--- src/main/AndroidManifest.xml
    <uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" android:maxSdkVersion="28" />
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
    "photosAddOnly" to listOf(
        ManifestPermission("android.permission.WRITE_EXTERNAL_STORAGE", 1, 28),
    ),
...
        permissions.request(listOf("camera", "photosAddOnly"))
```
##### screen.settings.permissions (Home.settings.permissions location (dsl-screen-kit-android))
DSL:
```
settings:
  permissions:
    - permission: location
      when: onEnter
```
Kotlin / compose:
```
--- src/main/AndroidManifest.xml
    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
    <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
    "location" to listOf(
        ManifestPermission("android.permission.ACCESS_FINE_LOCATION", 1, null),
        ManifestPermission("android.permission.ACCESS_COARSE_LOCATION", 1, null),
    ),
...
        permissions.request(listOf("camera", "location"))
```
##### screen.settings.permissions (Home.settings.permissions locationAlways (dsl-screen-kit-android))
DSL:
```
settings:
  permissions:
    - permission: locationAlways
      when: onEnter
```
Kotlin / compose:
```
--- src/main/AndroidManifest.xml
    <uses-permission android:name="android.permission.ACCESS_BACKGROUND_LOCATION" />
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
    "locationAlways" to listOf(
        ManifestPermission("android.permission.ACCESS_BACKGROUND_LOCATION", 29, null),
    ),
...
        permissions.request(listOf("camera", "locationAlways"))
```
##### screen.settings.permissions (Home.settings.permissions contacts (dsl-screen-kit-android))
DSL:
```
settings:
  permissions:
    - permission: contacts
      when: onEnter
```
Kotlin / compose:
```
--- src/main/AndroidManifest.xml
    <uses-permission android:name="android.permission.READ_CONTACTS" />
    <uses-permission android:name="android.permission.WRITE_CONTACTS" />
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
    "contacts" to listOf(
        ManifestPermission("android.permission.READ_CONTACTS", 1, null),
        ManifestPermission("android.permission.WRITE_CONTACTS", 1, null),
    ),
...
        permissions.request(listOf("camera", "contacts"))
```
##### screen.settings.permissions (Home.settings.permissions calendar (dsl-screen-kit-android))
DSL:
```
settings:
  permissions:
    - permission: calendar
      when: onEnter
```
Kotlin / compose:
```
--- src/main/AndroidManifest.xml
    <uses-permission android:name="android.permission.READ_CALENDAR" />
    <uses-permission android:name="android.permission.WRITE_CALENDAR" />
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
    "calendar" to listOf(
        ManifestPermission("android.permission.READ_CALENDAR", 1, null),
        ManifestPermission("android.permission.WRITE_CALENDAR", 1, null),
    ),
...
        permissions.request(listOf("camera", "calendar"))
```
##### screen.settings.permissions (Home.settings.permissions notifications (dsl-screen-kit-android))
DSL:
```
settings:
  permissions:
    - permission: notifications
      when: onEnter
```
Kotlin / compose:
```
--- src/main/AndroidManifest.xml
    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
    "notifications" to listOf(
        ManifestPermission("android.permission.POST_NOTIFICATIONS", 33, null),
    ),
...
        permissions.request(listOf("camera", "notifications"))
```
##### screen.settings.permissions (Home.settings.permissions bluetooth (dsl-screen-kit-android))
DSL:
```
settings:
  permissions:
    - permission: bluetooth
      when: onEnter
```
Kotlin / compose:
```
--- src/main/AndroidManifest.xml
    <uses-permission android:name="android.permission.BLUETOOTH_SCAN" />
    <uses-permission android:name="android.permission.BLUETOOTH_CONNECT" />
    <uses-permission android:name="android.permission.BLUETOOTH" android:maxSdkVersion="30" />
    <uses-permission android:name="android.permission.BLUETOOTH_ADMIN" android:maxSdkVersion="30" />
    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" android:maxSdkVersion="30" />
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
    "bluetooth" to listOf(
        ManifestPermission("android.permission.BLUETOOTH_SCAN", 31, null),
        ManifestPermission("android.permission.BLUETOOTH_CONNECT", 31, null),
        ManifestPermission("android.permission.BLUETOOTH", 1, 30),
        ManifestPermission("android.permission.BLUETOOTH_ADMIN", 1, 30),
        ManifestPermission("android.permission.ACCESS_FINE_LOCATION", 1, 30),
    ),
...
        permissions.request(listOf("camera", "bluetooth"))
```
##### screen.settings.permissions (Home.settings.permissions biometrics (dsl-screen-kit-android))
DSL:
```
settings:
  permissions:
    - permission: biometrics
      when: onEnter
```
Kotlin / compose:
```
--- src/main/AndroidManifest.xml
    <uses-permission android:name="android.permission.USE_BIOMETRIC" />
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
    "biometrics" to listOf(
        ManifestPermission("android.permission.USE_BIOMETRIC", 28, null),
    ),
...
        permissions.request(listOf("camera", "biometrics"))
```
##### screen.settings.permissions (Home.settings.permissions speech (dsl-screen-kit-android))
DSL:
```
settings:
  permissions:
    - permission: speech
      when: onEnter
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
    "speech" to listOf(
        ManifestPermission("android.permission.RECORD_AUDIO", 1, null),
    ),
...
        permissions.request(listOf("camera", "speech"))
```
##### screen.settings.permissions (Home.settings.permissions health (dsl-screen-kit-android))
DSL:
```
settings:
  permissions:
    - permission: health
      when: onEnter
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
    "health" to emptyList(),
...
        permissions.request(listOf("camera", "health"))
```
##### screen.settings.permissions (Home.settings.permissions localNetwork (dsl-screen-kit-android))
DSL:
```
settings:
  permissions:
    - permission: localNetwork
      when: onEnter
```
Kotlin / compose:
```
--- src/main/AndroidManifest.xml
    <uses-permission android:name="android.permission.ACCESS_LOCAL_NETWORK" />
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
    "localNetwork" to listOf(
        ManifestPermission("android.permission.ACCESS_LOCAL_NETWORK", 37, null),
    ),
...
        permissions.request(listOf("camera", "localNetwork"))
```
##### screen.settings.permissions (Home.settings.permissions mediaLibrary (dsl-screen-kit-android))
DSL:
```
settings:
  permissions:
    - permission: mediaLibrary
      when: onEnter
```
Kotlin / compose:
```
--- src/main/AndroidManifest.xml
    <uses-permission android:name="android.permission.READ_MEDIA_AUDIO" />
    <uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" android:maxSdkVersion="32" />
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
    "mediaLibrary" to listOf(
        ManifestPermission("android.permission.READ_MEDIA_AUDIO", 33, null),
        ManifestPermission("android.permission.READ_EXTERNAL_STORAGE", 1, 32),
    ),
...
        permissions.request(listOf("camera", "mediaLibrary"))
```
##### screen.settings.permissions (Home.settings.permissions activityRecognition (dsl-screen-kit-android))
DSL:
```
settings:
  permissions:
    - permission: activityRecognition
      when: onEnter
```
Kotlin / compose:
```
--- src/main/AndroidManifest.xml
    <uses-permission android:name="android.permission.ACTIVITY_RECOGNITION" />
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
    "activityRecognition" to listOf(
        ManifestPermission("android.permission.ACTIVITY_RECOGNITION", 29, null),
    ),
...
        permissions.request(listOf("camera", "activityRecognition"))
```
##### screen.settings.permissions (Home.settings.permissions nearbyWifi (dsl-screen-kit-android))
DSL:
```
settings:
  permissions:
    - permission: nearbyWifi
      when: onEnter
```
Kotlin / compose:
```
--- src/main/AndroidManifest.xml
    <uses-permission android:name="android.permission.NEARBY_WIFI_DEVICES" />
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
    "nearbyWifi" to listOf(
        ManifestPermission("android.permission.NEARBY_WIFI_DEVICES", 33, null),
    ),
...
        permissions.request(listOf("camera", "nearbyWifi"))
```

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.description
Web only: the page description search engines and link previews show; a JSON string literal or a `${...}` expression; null for none

#### Fields
- description: ScreenKitText, optional, nullable: true - Web only: the page description search engines and link previews show; a JSON string literal or a `${...}` expression; null for none

##### ScreenKitText - Text the author sets: a JSON string literal such as `"Hello"` or a `${...}` DSL expression that evaluates to a string; bare unquoted text is not a value


#### What it compiles into
Not emitted for Kotlin / compose: the emitter emits it only for TypeScript / react.

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.metaTags
Web only: the meta tags of the page head, such as Open Graph tags

#### Fields
- metaTags: ScreenKitMetaTagsList, optional - Web only: the meta tags of the page head, such as Open Graph tags

##### ScreenKitMetaTagsList - Meta tags of a web page head


#### What it compiles into
Not emitted for Kotlin / compose: the emitter emits it only for TypeScript / react.

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.canonical
Web only: the canonical URL of the page, emitted as `<link rel="canonical">`; an absolute http or https URL as a JSON string literal or a `${...}` expression; null for none

#### Fields
- canonical: ScreenKitText, optional, nullable: true - Web only: the canonical URL of the page, emitted as `<link rel="canonical">`; an absolute http or https URL as a JSON string literal or a `${...}` expression; null for none

##### ScreenKitText - Text the author sets: a JSON string literal such as `"Hello"` or a `${...}` DSL expression that evaluates to a string; bare unquoted text is not a value


#### What it compiles into
Not emitted for Kotlin / compose: the emitter emits it only for TypeScript / react.

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.alternates
Web only: the language versions of the page, each emitted as `<link rel="alternate" hreflang="..." href="...">`

#### Fields
- alternates: ScreenKitAlternateLinksList, optional - Web only: the language versions of the page, each emitted as `<link rel="alternate" hreflang="..." href="...">`

##### ScreenKitAlternateLinksList - Language versions of a web page


#### What it compiles into
Not emitted for Kotlin / compose: the emitter emits it only for TypeScript / react.

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.language
Web only: the BCP 47 language tag of the page, `<html lang>`, in place of the language of the app while the screen is the base page; a JSON string literal or a `${...}` expression; null keeps the language of the app

#### Fields
- language: ScreenKitText, optional, nullable: true - Web only: the BCP 47 language tag of the page, `<html lang>`, in place of the language of the app while the screen is the base page; a JSON string literal or a `${...}` expression; null keeps the language of the app

##### ScreenKitText - Text the author sets: a JSON string literal such as `"Hello"` or a `${...}` DSL expression that evaluates to a string; bare unquoted text is not a value


#### What it compiles into
Not emitted for Kotlin / compose: the emitter emits it only for TypeScript / react.

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.structuredData
Web only: the schema.org JSON-LD of the page, emitted as `<script type="application/ld+json">`; a JSON object literal or a `${...}` expression evaluating to an object; null for none

#### Fields
- structuredData: ScreenKitJsonValue, optional, nullable: true - Web only: the schema.org JSON-LD of the page, emitted as `<script type="application/ld+json">`; a JSON object literal or a `${...}` expression evaluating to an object; null for none

##### ScreenKitJsonValue - A value of a declared type: a JSON literal of any kind (object, list, string, number, boolean or null) or a `${...}` DSL expression, both typed against the declared schema


#### What it compiles into
Not emitted for Kotlin / compose: the emitter emits it only for TypeScript / react.

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen route.screen
One row of a route table; the first route whose condition holds wins Navigates to a screen

#### Facts
Part of ScreenKitRoute.

#### Fields
##### ScreenKitScreenTarget - Navigates to a screen
- kind: one of "screen", required
- screen: string, required - Reference to the target screen: #/Name or versionId.yaml#/Name
- input: string, required - DSL expression forming the target screen input
- callbacks: ScreenKitCallbackWiringDictionary, optional
- presentation: ScreenKitPresentationValue, required
- transition: ScreenKitTransition, optional, nullable: true - Transition into the target screen; null takes the theme default transition

##### ScreenKitCallbackWiringDictionary - Mapping of callee callback names to expressions resolving to callbacks in scope

##### ScreenKitPresentationValue - A ScreenKitPresentation member as a JSON string literal such as `"push"`, or a `${...}` DSL expression evaluating to one

##### ScreenKitTransition - Animated transition between screens
- kind: ScreenKitTransitionKindValue, required
- duration: ScreenKitInteger, required - Duration of the transition in milliseconds
- curve: ScreenKitCurveValue, required


#### What it compiles into
##### screen.route.screen (productItem.opened route 0 (dsl-screen-kit-android))
DSL:
```
routes:
  - target:
      kind: screen
      screen: '#/Product'
      input: '${{ "productId": event.productId }}'
      presentation: '"push"'
      transition:
        kind: '"slideLeft"'
        duration: '300'
        curve: '"easeInAndOut"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Product as DslScreenKitAndroidScreenKitProduct
...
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
                                                            ),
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
                                                    }
                                                },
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
                                                        x50,
...
                                            } catch (x51: Throwable) {
...
                                                    x51 is kotlinx.coroutines.CancellationException
...
                                                    throw x51
...
                                                        x51,
...
                                            } catch (x49: Throwable) {
...
                                                    x49 is kotlinx.coroutines.CancellationException
...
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
                                                        x55,
...
                                            } catch (x56: Throwable) {
...
                                                    x56 is kotlinx.coroutines.CancellationException
...
                                                    throw x56
...
                                                        x56,
...
                                            } catch (x54: Throwable) {
...
                                                    x54 is kotlinx.coroutines.CancellationException
...
                                                    throw x54
...
                                                        x54,
...
                                        onCheckedChange = { x57 ->
                                            x58(skPayload(M3CheckboxChangeEvent(`value` = x57)))
...
                                            } catch (x59: Throwable) {
...
                                                    x59 is kotlinx.coroutines.CancellationException
...
                                                    throw x59
...
                                                        x59,
...
                                    val x64: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x61 ->
...
                                                Validators.check8(x61, "event")
...
                                                        x61,
...
                                            } catch (x62: Throwable) {
...
                                                    x62 is kotlinx.coroutines.CancellationException
...
                                                    throw x62
...
                                                        x62,
...
                                            } catch (x60: Throwable) {
...
                                                    x60 is kotlinx.coroutines.CancellationException
...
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
                                                        x70,
...
                                            } catch (x71: Throwable) {
...
                                                    x71 is kotlinx.coroutines.CancellationException
...
                                                    throw x71
...
                                                        x71,
...
                                            } catch (x69: Throwable) {
...
                                                    x69 is kotlinx.coroutines.CancellationException
...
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
...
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
                                                    x78(
...
                                                            M3TextFieldChangeEvent(`value` = x77),
...
                                        state = x68,
                                        inputField = x79,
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
                                                        x83,
...
                                            } catch (x84: Throwable) {
...
                                                    x84 is kotlinx.coroutines.CancellationException
...
                                                    throw x84
...
                                                        x84,
...
                                            } catch (x82: Throwable) {
...
                                                    x82 is kotlinx.coroutines.CancellationException
...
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
                                        state = x81,
                                        inputField = x87,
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
...
                                                    x90 is kotlinx.coroutines.CancellationException
...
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
Imports: import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Product as DslScreenKitAndroidScreenKitProduct; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.NavigationTarget; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.NavigationTransition; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import kotlinx.serialization.json.JsonElement

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen route.back
One row of a route table; the first route whose condition holds wins Returns to the previous screen

#### Facts
Part of ScreenKitRoute.

#### Fields
##### ScreenKitBackTarget - Returns to the previous screen
- kind: one of "back", required
- result: string, optional, nullable: true - DSL expression forming the value handed back to the previous screen; null returns nothing


#### What it compiles into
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
                                                        x50,
...
                                            } catch (x51: Throwable) {
...
                                                    x51 is kotlinx.coroutines.CancellationException
...
                                                    throw x51
...
                                                        x51,
...
                                            } catch (x49: Throwable) {
...
                                                    x49 is kotlinx.coroutines.CancellationException
...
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
                                                        x55,
...
                                            } catch (x56: Throwable) {
...
                                                    x56 is kotlinx.coroutines.CancellationException
...
                                                    throw x56
...
                                                        x56,
...
                                            } catch (x54: Throwable) {
...
                                                    x54 is kotlinx.coroutines.CancellationException
...
                                                    throw x54
...
                                                        x54,
...
                                        onCheckedChange = { x57 ->
                                            x58(skPayload(M3CheckboxChangeEvent(`value` = x57)))
...
                                            } catch (x59: Throwable) {
...
                                                    x59 is kotlinx.coroutines.CancellationException
...
                                                    throw x59
...
                                                        x59,
...
                                    val x64: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x61 ->
...
                                                Validators.check8(x61, "event")
...
                                                        x61,
...
                                            } catch (x62: Throwable) {
...
                                                    x62 is kotlinx.coroutines.CancellationException
...
                                                    throw x62
...
                                                        x62,
...
                                            } catch (x60: Throwable) {
...
                                                    x60 is kotlinx.coroutines.CancellationException
...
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
                                                        x70,
...
                                            } catch (x71: Throwable) {
...
                                                    x71 is kotlinx.coroutines.CancellationException
...
                                                    throw x71
...
                                                        x71,
...
                                            } catch (x69: Throwable) {
...
                                                    x69 is kotlinx.coroutines.CancellationException
...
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
...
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
                                                    x78(
...
                                                            M3TextFieldChangeEvent(`value` = x77),
...
                                        state = x68,
                                        inputField = x79,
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
                                                        x83,
...
                                            } catch (x84: Throwable) {
...
                                                    x84 is kotlinx.coroutines.CancellationException
...
                                                    throw x84
...
                                                        x84,
...
                                            } catch (x82: Throwable) {
...
                                                    x82 is kotlinx.coroutines.CancellationException
...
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
                                        state = x81,
                                        inputField = x87,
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
...
                                                    x90 is kotlinx.coroutines.CancellationException
...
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
Imports: import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.HostEvents; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import kotlinx.serialization.json.JsonElement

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
Not emitted for Kotlin / compose: the emitter emits it only for TypeScript / react.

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
                                                        x50,
...
                                            } catch (x51: Throwable) {
...
                                                    x51 is kotlinx.coroutines.CancellationException
...
                                                    throw x51
...
                                                        x51,
...
                                            } catch (x49: Throwable) {
...
                                                    x49 is kotlinx.coroutines.CancellationException
...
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
                                                        x55,
...
                                            } catch (x56: Throwable) {
...
                                                    x56 is kotlinx.coroutines.CancellationException
...
                                                    throw x56
...
                                                        x56,
...
                                            } catch (x54: Throwable) {
...
                                                    x54 is kotlinx.coroutines.CancellationException
...
                                                    throw x54
...
                                                        x54,
...
                                        onCheckedChange = { x57 ->
                                            x58(skPayload(M3CheckboxChangeEvent(`value` = x57)))
...
                                            } catch (x59: Throwable) {
...
                                                    x59 is kotlinx.coroutines.CancellationException
...
                                                    throw x59
...
                                                        x59,
...
                                    val x64: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x61 ->
...
                                                Validators.check8(x61, "event")
...
                                                        x61,
...
                                            } catch (x62: Throwable) {
...
                                                    x62 is kotlinx.coroutines.CancellationException
...
                                                    throw x62
...
                                                        x62,
...
                                            } catch (x60: Throwable) {
...
                                                    x60 is kotlinx.coroutines.CancellationException
...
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
                                                        x70,
...
                                            } catch (x71: Throwable) {
...
                                                    x71 is kotlinx.coroutines.CancellationException
...
                                                    throw x71
...
                                                        x71,
...
                                            } catch (x69: Throwable) {
...
                                                    x69 is kotlinx.coroutines.CancellationException
...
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
...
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
                                                    x78(
...
                                                            M3TextFieldChangeEvent(`value` = x77),
...
                                        state = x68,
                                        inputField = x79,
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
                                                        x83,
...
                                            } catch (x84: Throwable) {
...
                                                    x84 is kotlinx.coroutines.CancellationException
...
                                                    throw x84
...
                                                        x84,
...
                                            } catch (x82: Throwable) {
...
                                                    x82 is kotlinx.coroutines.CancellationException
...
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
                                        state = x81,
                                        inputField = x87,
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
...
                                                    x90 is kotlinx.coroutines.CancellationException
...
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
                                                ktJson.decodeFromJsonElement<Schemas.Schema5>(x20)
...
                                        var event = Schemas.zeroSchema5()
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema5>(x33)
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/SignUp.kt
                                var event = Schemas.zeroSchema5()
...
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema5>(x6)
...
                                var event = Schemas.zeroSchema5()
...
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema5>(x13)
```
Imports: import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.Search as DslScreenKitAndroidLogicFrontendSearch; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonObject; import com.github.primegraph.core.runtime.ktJson

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen handler.assign
State writes applied after the logic and before the routes; empty for none

#### Fields
- assign: ScreenKitStateAssignsList, optional - State writes applied after the logic and before the routes; empty for none

##### ScreenKitStateAssignsList - State writes of a handler, applied in order; each sees the writes before it


#### What it compiles into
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
                                                        x50,
...
                                            } catch (x51: Throwable) {
...
                                                    x51 is kotlinx.coroutines.CancellationException
...
                                                    throw x51
...
                                                        x51,
...
                                            } catch (x49: Throwable) {
...
                                                    x49 is kotlinx.coroutines.CancellationException
...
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
                                                        x55,
...
                                            } catch (x56: Throwable) {
...
                                                    x56 is kotlinx.coroutines.CancellationException
...
                                                    throw x56
...
                                                        x56,
...
                                            } catch (x54: Throwable) {
...
                                                    x54 is kotlinx.coroutines.CancellationException
...
                                                    throw x54
...
                                                        x54,
...
                                        onCheckedChange = { x57 ->
                                            x58(skPayload(M3CheckboxChangeEvent(`value` = x57)))
...
                                            } catch (x59: Throwable) {
...
                                                    x59 is kotlinx.coroutines.CancellationException
...
                                                    throw x59
...
                                                        x59,
...
                                    val x64: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x61 ->
...
                                                Validators.check8(x61, "event")
...
                                                        x61,
...
                                            } catch (x62: Throwable) {
...
                                                    x62 is kotlinx.coroutines.CancellationException
...
                                                    throw x62
...
                                                        x62,
...
                                            } catch (x60: Throwable) {
...
                                                    x60 is kotlinx.coroutines.CancellationException
...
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
                                                        x70,
...
                                            } catch (x71: Throwable) {
...
                                                    x71 is kotlinx.coroutines.CancellationException
...
                                                    throw x71
...
                                                        x71,
...
                                            } catch (x69: Throwable) {
...
                                                    x69 is kotlinx.coroutines.CancellationException
...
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
...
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
                                                    x78(
...
                                                            M3TextFieldChangeEvent(`value` = x77),
...
                                        state = x68,
                                        inputField = x79,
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
                                                        x83,
...
                                            } catch (x84: Throwable) {
...
                                                    x84 is kotlinx.coroutines.CancellationException
...
                                                    throw x84
...
                                                        x84,
...
                                            } catch (x82: Throwable) {
...
                                                    x82 is kotlinx.coroutines.CancellationException
...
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
                                        state = x81,
                                        inputField = x87,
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
...
                                                    x90 is kotlinx.coroutines.CancellationException
...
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
Imports: import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import kotlinx.serialization.json.JsonElement

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

