---
name: knowledge-the-parts-of-a-screen-entries-settings-r-4352845c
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
Not emitted for Swift / swiftui: the emitter emits it only for TypeScript / react.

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
Not emitted for Swift / swiftui: the emitter emits it only for TypeScript / react.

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
Not emitted for Swift / swiftui: the emitter emits it only for TypeScript / react.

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
##### screen.entry.ios (Home.Started (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: Started
    source:
      kind: ios
      event: start
    logic:
      call: dsl-screen-kit-ios-logic.yaml#/LoadHome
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
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
/// `Home`: the entry Started, subscribed to start.
struct HomeStartedEntry: ViewModifier {
    @Environment(CartStore.self) private var cartStore
    @Environment(Navigation.self) private var navigation

    func body(content: Content) -> some View {
        content
            .onAppear {
                navigation.start {
                    Runtime.handlerTask("Home: entry Started") {
                        try await run()
                    }
                }
            }
    }

    private func run() async throws {
        let state = DslScreenKitIosScreenKit::Screens.Home.State(
            userId: "",
            query: "",
            items: [],
            category: "all",
            notify: false,
            volume: 50.0,
            showDialog: false,
            showSnack: false,
            showSheet: false,
            draft: DslScreenKitIosScreenKit::Screens.Home.StateDraft(
                total: 0,
                counts: [1, 2],
                rating: nil
            )
        )
        var error: DslErrorView<Any?>? = nil
        var result = DslScreenKitIosLogicFrontend::LoadHome.OutputZero()
        do {
            let x1 = DslScreenKitIosLogicFrontend::LoadHome.Input(userId: state.userId)
            result = try await DslScreenKitIosLogicFrontend::LoadHome.callAsFunction(
                input: x1,
                callbacks: DslScreenKitIosLogicFrontend::LoadHome.Callbacks(
                    setItems: { _ in },
                    setCart: {
                        @MainActor value in cartStore.set(try Runtime.reshaped(value, as: CartStore.Value.self))
                    }
                )
            )
        } catch let x2 {
            if error == nil {
                error = Runtime.catchError(x2, "Home: entry Started", "logic")
            }
        }
        if result.isGuest {
            navigation.open(NavigationTarget(
                screen: "Login",
                input: DslScreenKitIosScreenKit::Screens.Login.Input(),
                callbacks: DslScreenKitIosScreenKit::Screens.Login.Callbacks(),
                presentation: "replace",
                transition: NavigationTransition(kind: "fade", duration: 300, curve: "easeInAndOut")
            ), from: .root)
        }
    }
}
...
        let x5 = ScreenStates.Home.entryState(
...
                x5.value
...
                x5.value = newValue
...
            let x3 = DslScreenKitIosLogicFrontend::Search.Input(query: state.query)
            _ = try await DslScreenKitIosLogicFrontend::Search.callAsFunction(input: x3)
        } catch let x4 {
...
                error = Runtime.catchError(x4, "Home: entry Appear", "logic")
...
        let x6 = ScreenStates.Home.entryState(
...
                x6.value
...
                x6.value = newValue
...
    @Environment(\.scenePhase) private var x10
...
            .onChange(of: x10) { _, x11 in
                if x11 == .active {
...
        let x9 = ScreenStates.Home.entryState(
...
            x9.value
...
            let x7 = DslScreenKitIosLogicFrontend::Search.Input(query: state.query)
            _ = try await DslScreenKitIosLogicFrontend::Search.callAsFunction(input: x7)
        } catch let x8 {
...
                error = Runtime.catchError(x8, "Home: entry Resumed", "logic")
...
    @Environment(\.scenePhase) private var x13
...
            .onChange(of: x13) { _, x14 in
                if x14 == .background {
...
        let x12 = ScreenStates.Home.entryState(
...
                x12.value
...
                x12.value = newValue
...
    @State private var x16: CGSize?
...
            .onGeometryChange(for: CGSize.self) { x17 in
                x17.size
            } action: { x18 in
                if x16 != nil {
...
                            width: Double(x18.width),
                            height: Double(x18.height)
...
                x16 = x18
...
        let x15 = ScreenStates.Home.entryState(
...
                x15.value
...
                x15.value = newValue
...
    @Environment(\.colorScheme) private var x20
...
            .onChange(of: x20) { _, x21 in
...
                        mode: x21 == .dark ? "dark" : "light"
...
        let x19 = ScreenStates.Home.entryState(
...
                x19.value
...
                x19.value = newValue
...
    @Environment(Permissions.self) private var x22
    @State private var x23: Int?
...
                x23 = x22.listen { x24 in
...
                            permission: x24.permission,
                            status: x24.status
...
                if let x23 {
                    x22.stopListening(x23)
...
            .onOpenURL { x25 in
                navigation.afterStart {
                    if let x26 = Runtime.uriPatternParams(
                        x25,
                        scheme: "myapp",
                        host: "orders",
                        segments: ["{id}"]
                    ) {
                        var x27: [String: AnyCodable] = [:]
                        x27["id"] = x26["id"].map { AnyCodable($0) }
                        Runtime.handlerTask("Home: entry OrderLink") {
                            try await runHomeOrderLinkEntry(HomeOrderLinkEvent(
                                url: x25.absoluteString,
                                params: try Runtime.reshapedField(x27),
                                query: [:]
                            ))
                        }
                        return
...
                    if let x28 = Runtime.uriPatternParams(
                        x25,
                        scheme: "myapp",
                        host: "products",
                        segments: ["{productId}"]
                    ) {
                        let x29 = Runtime.uriQueryParams(x25)
                        var x30: [String: AnyCodable] = [:]
                        x30["productId"] = x28["productId"].map { AnyCodable($0) }
                        var x31: [String: AnyCodable] = [:]
                        x31["tab"] = x29["tab"].flatMap { Int64($0) }.map { AnyCodable($0) }
                        Runtime.handlerTask("Product: entry ProductLink") {
                            try await runProductProductLinkEntry(ProductProductLinkEvent(
                                url: x25.absoluteString,
                                params: try Runtime.reshapedField(x30),
                                query: try Runtime.reshapedField(x31)
                            ))
                        }
                        return
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
        .modifier(HomeStartedEntry())
...
    static let start = "Home"
```
Runtime helpers: catchError, handlerTask, reshaped, reshapedField, uriPatternParams, uriQueryParams
##### screen.entry.ios (Home.Appear (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: Appear
    source:
      kind: ios
      event: appear
    requestPermissions:
      - photos
    logic:
      call: dsl-screen-kit-ios-logic.yaml#/Search
      input: '${{ "query": state.query }}'
      callbacks: {}
    assign:
      - path: showSnack
        value: 'true'
    routes: []
```
Swift / swiftui:
```
--- App/App/Info.plist
	<key>NSPhotoLibraryUsageDescription</key>
	<string>Pick a photo of the product you are looking for</string>
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
/// `Home`: the entry Appear, subscribed to appear.
struct HomeAppearEntry: ViewModifier {
    @Environment(Navigation.self) private var navigation
    @Environment(Permissions.self) private var permissions

    func body(content: Content) -> some View {
        content
            .onAppear {
                Runtime.handlerTask("Home: entry Appear") {
                    try await run()
                }
            }
    }

    private func run() async throws {
        let x5 = ScreenStates.Home.entryState(
            DslScreenKitIosScreenKit::Screens.Home.State(
                userId: "",
                query: "",
                items: [],
                category: "all",
                notify: false,
                volume: 50.0,
                showDialog: false,
                showSnack: false,
                showSheet: false,
                draft: DslScreenKitIosScreenKit::Screens.Home.StateDraft(
                    total: 0,
                    counts: [1, 2],
                    rating: nil
                )
            )
        )
        var state: DslScreenKitIosScreenKit::Screens.Home.State {
            get {
                x5.value
            }
            set {
                x5.value = newValue
            }
        }
        var error: DslErrorView<Any?>? = nil
        do {
            let x3 = DslScreenKitIosLogicFrontend::Search.Input(query: state.query)
            _ = try await DslScreenKitIosLogicFrontend::Search.callAsFunction(input: x3)
        } catch let x4 {
            if error == nil {
                error = Runtime.catchError(x4, "Home: entry Appear", "logic")
            }
        }
        state.showSnack = true
        permissions.request(["photos"])
    }
}
...
        let x6 = ScreenStates.Home.entryState(
...
                x6.value
...
                x6.value = newValue
...
    @Environment(\.scenePhase) private var x10
...
            .onChange(of: x10) { _, x11 in
                if x11 == .active {
...
        let x9 = ScreenStates.Home.entryState(
...
            x9.value
...
            let x7 = DslScreenKitIosLogicFrontend::Search.Input(query: state.query)
            _ = try await DslScreenKitIosLogicFrontend::Search.callAsFunction(input: x7)
        } catch let x8 {
...
                error = Runtime.catchError(x8, "Home: entry Resumed", "logic")
...
    @Environment(\.scenePhase) private var x13
...
            .onChange(of: x13) { _, x14 in
                if x14 == .background {
...
        let x12 = ScreenStates.Home.entryState(
...
                x12.value
...
                x12.value = newValue
...
    @State private var x16: CGSize?
...
            .onGeometryChange(for: CGSize.self) { x17 in
                x17.size
            } action: { x18 in
                if x16 != nil {
...
                            width: Double(x18.width),
                            height: Double(x18.height)
...
                x16 = x18
...
        let x15 = ScreenStates.Home.entryState(
...
                x15.value
...
                x15.value = newValue
...
    @Environment(\.colorScheme) private var x20
...
            .onChange(of: x20) { _, x21 in
...
                        mode: x21 == .dark ? "dark" : "light"
...
        let x19 = ScreenStates.Home.entryState(
...
                x19.value
...
                x19.value = newValue
...
    @Environment(Permissions.self) private var x22
    @State private var x23: Int?
...
                x23 = x22.listen { x24 in
...
                            permission: x24.permission,
                            status: x24.status
...
                if let x23 {
                    x22.stopListening(x23)
...
            .onOpenURL { x25 in
...
                    if let x26 = Runtime.uriPatternParams(
                        x25,
...
                        var x27: [String: AnyCodable] = [:]
                        x27["id"] = x26["id"].map { AnyCodable($0) }
...
                                url: x25.absoluteString,
                                params: try Runtime.reshapedField(x27),
...
                    if let x28 = Runtime.uriPatternParams(
                        x25,
...
                        let x29 = Runtime.uriQueryParams(x25)
                        var x30: [String: AnyCodable] = [:]
                        x30["productId"] = x28["productId"].map { AnyCodable($0) }
                        var x31: [String: AnyCodable] = [:]
                        x31["tab"] = x29["tab"].flatMap { Int64($0) }.map { AnyCodable($0) }
...
                                url: x25.absoluteString,
                                params: try Runtime.reshapedField(x30),
                                query: try Runtime.reshapedField(x31)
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
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
            .modifier(HomeAppearEntry())
```
Imports: import Photos
Runtime helpers: catchError, handlerTask, reshapedField, uriPatternParams, uriQueryParams
##### screen.entry.ios (Home.Disappear (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: Disappear
    source:
      kind: ios
      event: disappear
    assign:
      - path: showDialog
        value: 'false'
    routes: []
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
/// `Home`: the entry Disappear, subscribed to disappear.
struct HomeDisappearEntry: ViewModifier {
    @Environment(Navigation.self) private var navigation

    func body(content: Content) -> some View {
        content
            .onDisappear {
                Runtime.handlerTask("Home: entry Disappear") {
                    try await run()
                }
            }
    }

    private func run() async throws {
        let x6 = ScreenStates.Home.entryState(
            DslScreenKitIosScreenKit::Screens.Home.State(
                userId: "",
                query: "",
                items: [],
                category: "all",
                notify: false,
                volume: 50.0,
                showDialog: false,
                showSnack: false,
                showSheet: false,
                draft: DslScreenKitIosScreenKit::Screens.Home.StateDraft(
                    total: 0,
                    counts: [1, 2],
                    rating: nil
                )
            )
        )
        var state: DslScreenKitIosScreenKit::Screens.Home.State {
            get {
                x6.value
            }
            set {
                x6.value = newValue
            }
        }
        state.showDialog = false
    }
}
...
    @Environment(\.scenePhase) private var x10
...
            .onChange(of: x10) { _, x11 in
                if x11 == .active {
...
        let x9 = ScreenStates.Home.entryState(
...
            x9.value
...
            let x7 = DslScreenKitIosLogicFrontend::Search.Input(query: state.query)
            _ = try await DslScreenKitIosLogicFrontend::Search.callAsFunction(input: x7)
        } catch let x8 {
...
                error = Runtime.catchError(x8, "Home: entry Resumed", "logic")
...
    @Environment(\.scenePhase) private var x13
...
            .onChange(of: x13) { _, x14 in
                if x14 == .background {
...
        let x12 = ScreenStates.Home.entryState(
...
                x12.value
...
                x12.value = newValue
...
    @State private var x16: CGSize?
...
            .onGeometryChange(for: CGSize.self) { x17 in
                x17.size
            } action: { x18 in
                if x16 != nil {
...
                            width: Double(x18.width),
                            height: Double(x18.height)
...
                x16 = x18
...
        let x15 = ScreenStates.Home.entryState(
...
                x15.value
...
                x15.value = newValue
...
    @Environment(\.colorScheme) private var x20
...
            .onChange(of: x20) { _, x21 in
...
                        mode: x21 == .dark ? "dark" : "light"
...
        let x19 = ScreenStates.Home.entryState(
...
                x19.value
...
                x19.value = newValue
...
    @Environment(Permissions.self) private var x22
    @State private var x23: Int?
...
                x23 = x22.listen { x24 in
...
                            permission: x24.permission,
                            status: x24.status
...
                if let x23 {
                    x22.stopListening(x23)
...
            .onOpenURL { x25 in
...
                    if let x26 = Runtime.uriPatternParams(
                        x25,
...
                        var x27: [String: AnyCodable] = [:]
                        x27["id"] = x26["id"].map { AnyCodable($0) }
...
                                url: x25.absoluteString,
                                params: try Runtime.reshapedField(x27),
...
                    if let x28 = Runtime.uriPatternParams(
                        x25,
...
                        let x29 = Runtime.uriQueryParams(x25)
...
                        x30["productId"] = x28["productId"].map { AnyCodable($0) }
                        var x31: [String: AnyCodable] = [:]
                        x31["tab"] = x29["tab"].flatMap { Int64($0) }.map { AnyCodable($0) }
...
                                url: x25.absoluteString,
                                params: try Runtime.reshapedField(x30),
                                query: try Runtime.reshapedField(x31)
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
            .modifier(HomeDisappearEntry())
```
Runtime helpers: catchError, handlerTask, reshapedField, uriPatternParams, uriQueryParams
##### screen.entry.ios (Home.Resumed (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: Resumed
    source:
      kind: ios
      event: resume
    logic:
      call: dsl-screen-kit-ios-logic.yaml#/Search
      input: '${{ "query": state.query }}'
      callbacks: {}
    routes: []
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
/// `Home`: the entry Resumed, subscribed to resume.
struct HomeResumedEntry: ViewModifier {
    @Environment(Navigation.self) private var navigation
    @Environment(\.scenePhase) private var x10

    func body(content: Content) -> some View {
        content
            .onChange(of: x10) { _, x11 in
                if x11 == .active {
                    Runtime.handlerTask("Home: entry Resumed") {
                        try await run()
                    }
                }
            }
    }

    private func run() async throws {
        let x9 = ScreenStates.Home.entryState(
            DslScreenKitIosScreenKit::Screens.Home.State(
                userId: "",
                query: "",
                items: [],
                category: "all",
                notify: false,
                volume: 50.0,
                showDialog: false,
                showSnack: false,
                showSheet: false,
                draft: DslScreenKitIosScreenKit::Screens.Home.StateDraft(
                    total: 0,
                    counts: [1, 2],
                    rating: nil
                )
            )
        )
        var state: DslScreenKitIosScreenKit::Screens.Home.State {
            x9.value
        }
        var error: DslErrorView<Any?>? = nil
        do {
            let x7 = DslScreenKitIosLogicFrontend::Search.Input(query: state.query)
            _ = try await DslScreenKitIosLogicFrontend::Search.callAsFunction(input: x7)
        } catch let x8 {
            if error == nil {
                error = Runtime.catchError(x8, "Home: entry Resumed", "logic")
            }
        }
    }
}
...
    @Environment(\.scenePhase) private var x13
...
            .onChange(of: x13) { _, x14 in
                if x14 == .background {
...
        let x12 = ScreenStates.Home.entryState(
...
                x12.value
...
                x12.value = newValue
...
    @State private var x16: CGSize?
...
            .onGeometryChange(for: CGSize.self) { x17 in
                x17.size
            } action: { x18 in
                if x16 != nil {
...
                            width: Double(x18.width),
                            height: Double(x18.height)
...
                x16 = x18
...
        let x15 = ScreenStates.Home.entryState(
...
                x15.value
...
                x15.value = newValue
...
    @Environment(\.colorScheme) private var x20
...
            .onChange(of: x20) { _, x21 in
...
                        mode: x21 == .dark ? "dark" : "light"
...
        let x19 = ScreenStates.Home.entryState(
...
                x19.value
...
                x19.value = newValue
...
    @Environment(Permissions.self) private var x22
    @State private var x23: Int?
...
                x23 = x22.listen { x24 in
...
                            permission: x24.permission,
                            status: x24.status
...
                if let x23 {
                    x22.stopListening(x23)
...
            .onOpenURL { x25 in
...
                    if let x26 = Runtime.uriPatternParams(
                        x25,
...
                        var x27: [String: AnyCodable] = [:]
                        x27["id"] = x26["id"].map { AnyCodable($0) }
...
                                url: x25.absoluteString,
                                params: try Runtime.reshapedField(x27),
...
                    if let x28 = Runtime.uriPatternParams(
                        x25,
...
                        let x29 = Runtime.uriQueryParams(x25)
                        var x30: [String: AnyCodable] = [:]
                        x30["productId"] = x28["productId"].map { AnyCodable($0) }
                        var x31: [String: AnyCodable] = [:]
                        x31["tab"] = x29["tab"].flatMap { Int64($0) }.map { AnyCodable($0) }
...
                                url: x25.absoluteString,
                                params: try Runtime.reshapedField(x30),
                                query: try Runtime.reshapedField(x31)
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
            .modifier(HomeResumedEntry())
```
Runtime helpers: catchError, handlerTask, reshapedField, uriPatternParams, uriQueryParams
##### screen.entry.ios (Home.Paused (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: Paused
    source:
      kind: ios
      event: pause
    assign:
      - path: showSheet
        value: 'false'
    routes: []
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
/// `Home`: the entry Paused, subscribed to pause.
struct HomePausedEntry: ViewModifier {
    @Environment(Navigation.self) private var navigation
    @Environment(\.scenePhase) private var x13

    func body(content: Content) -> some View {
        content
            .onChange(of: x13) { _, x14 in
                if x14 == .background {
                    Runtime.handlerTask("Home: entry Paused") {
                        try await run()
                    }
                }
            }
    }

    private func run() async throws {
        let x12 = ScreenStates.Home.entryState(
            DslScreenKitIosScreenKit::Screens.Home.State(
                userId: "",
                query: "",
                items: [],
                category: "all",
                notify: false,
                volume: 50.0,
                showDialog: false,
                showSnack: false,
                showSheet: false,
                draft: DslScreenKitIosScreenKit::Screens.Home.StateDraft(
                    total: 0,
                    counts: [1, 2],
                    rating: nil
                )
            )
        )
        var state: DslScreenKitIosScreenKit::Screens.Home.State {
            get {
                x12.value
            }
            set {
                x12.value = newValue
            }
        }
        state.showSheet = false
    }
}
...
    @State private var x16: CGSize?
...
            .onGeometryChange(for: CGSize.self) { x17 in
                x17.size
            } action: { x18 in
                if x16 != nil {
...
                            width: Double(x18.width),
                            height: Double(x18.height)
...
                x16 = x18
...
        let x15 = ScreenStates.Home.entryState(
...
                x15.value
...
                x15.value = newValue
...
    @Environment(\.colorScheme) private var x20
...
            .onChange(of: x20) { _, x21 in
...
                        mode: x21 == .dark ? "dark" : "light"
...
        let x19 = ScreenStates.Home.entryState(
...
                x19.value
...
                x19.value = newValue
...
    @Environment(Permissions.self) private var x22
    @State private var x23: Int?
...
                x23 = x22.listen { x24 in
...
                            permission: x24.permission,
                            status: x24.status
...
                if let x23 {
                    x22.stopListening(x23)
...
            .onOpenURL { x25 in
...
                    if let x26 = Runtime.uriPatternParams(
                        x25,
...
                        var x27: [String: AnyCodable] = [:]
                        x27["id"] = x26["id"].map { AnyCodable($0) }
...
                                url: x25.absoluteString,
                                params: try Runtime.reshapedField(x27),
...
                    if let x28 = Runtime.uriPatternParams(
                        x25,
...
                        let x29 = Runtime.uriQueryParams(x25)
                        var x30: [String: AnyCodable] = [:]
                        x30["productId"] = x28["productId"].map { AnyCodable($0) }
                        var x31: [String: AnyCodable] = [:]
                        x31["tab"] = x29["tab"].flatMap { Int64($0) }.map { AnyCodable($0) }
...
                                url: x25.absoluteString,
                                params: try Runtime.reshapedField(x30),
                                query: try Runtime.reshapedField(x31)
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
            .modifier(HomePausedEntry())
```
Runtime helpers: handlerTask, reshapedField, uriPatternParams, uriQueryParams
##### screen.entry.ios (Home.OrderLink (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: OrderLink
    source:
      kind: ios
      event: deepLink
      uriPattern: myapp://orders/{id}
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
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
/// The payload `Home`: OrderLink is handed.
public struct HomeOrderLinkEventParams: Codable, Hashable, Sendable {

    public var id: String

    public init(id: String) {
        self.id = id
    }

    public enum CodingKeys: String, CodingKey, CaseIterable {
        case id
    }

    // Encodable protocol methods

    public func encode(to encoder: Encoder) throws {
        var container = encoder.container(keyedBy: CodingKeys.self)
        try container.encode(id, forKey: .id)
    }
}

/// The zero value of HomeOrderLinkEventParams: every required field at the zero of its own type,
/// every optional field absent.
public func HomeOrderLinkEventParamsZero() -> HomeOrderLinkEventParams {
    return HomeOrderLinkEventParams(
        id: ""
    )
}

public struct HomeOrderLinkEvent: Codable, Hashable, Sendable {

    public var url: String
    public var params: HomeOrderLinkEventParams
    public var query: [String: AnyCodable]

    public init(url: String, params: HomeOrderLinkEventParams, query: [String: AnyCodable]) {
        self.url = url
        self.params = params
        self.query = query
    }

    public enum CodingKeys: String, CodingKey, CaseIterable {
        case url
        case params
        case query
    }

    // Encodable protocol methods

    public func encode(to encoder: Encoder) throws {
        var container = encoder.container(keyedBy: CodingKeys.self)
        try container.encode(url, forKey: .url)
        try container.encode(params, forKey: .params)
        try container.encode(query, forKey: .query)
    }
}

/// The zero value of HomeOrderLinkEvent: every required field at the zero of its own type, every
/// optional field absent.
public func HomeOrderLinkEventZero() -> HomeOrderLinkEvent {
    return HomeOrderLinkEvent(
        url: "",
        params: HomeOrderLinkEventParamsZero(),
        query: [:]
    )
}
...
                        host: "orders",
                        segments: ["{id}"]
                    ) {
                        var x27: [String: AnyCodable] = [:]
                        x27["id"] = x26["id"].map { AnyCodable($0) }
                        Runtime.handlerTask("Home: entry OrderLink") {
                            try await runHomeOrderLinkEntry(HomeOrderLinkEvent(
                                url: x25.absoluteString,
                                params: try Runtime.reshapedField(x27),
                                query: [:]
                            ))
                        }
                        return
                    }
                    if let x28 = Runtime.uriPatternParams(
                        x25,
                        scheme: "myapp",
...
                        let x29 = Runtime.uriQueryParams(x25)
                        var x30: [String: AnyCodable] = [:]
                        x30["productId"] = x28["productId"].map { AnyCodable($0) }
                        var x31: [String: AnyCodable] = [:]
                        x31["tab"] = x29["tab"].flatMap { Int64($0) }.map { AnyCodable($0) }
...
                                params: try Runtime.reshapedField(x30),
                                query: try Runtime.reshapedField(x31)
...
    }

    private func runHomeOrderLinkEntry(_ event: HomeOrderLinkEvent) async throws {
        navigation.open(NavigationTarget(
            screen: "Receipt",
            input: DslScreenKitIosScreenKit::Screens.Receipt.Input(orderId: event.params.id),
            callbacks: DslScreenKitIosScreenKit::Screens.Receipt.Callbacks(),
            presentation: "push",
            transition: NavigationTransition(
                kind: "slideLeft",
                duration: 300,
                curve: "easeInAndOut"
            )
        ), from: .top)
```
Runtime helpers: handlerTask, reshapedField, uriPatternParams, uriQueryParams
##### screen.entry.ios (Home.Resized (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: Resized
    source:
      kind: ios
      event: resize
    assign:
      - path: showSheet
        value: ${event.width < 600}
    routes: []
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
/// The payload `Home`: Resized is handed.
struct HomeResizedEvent: Codable, Sendable {
    public let width: Double
    public let height: Double
}

/// `Home`: the entry Resized, subscribed to resize.
struct HomeResizedEntry: ViewModifier {
    @Environment(Navigation.self) private var navigation
    @State private var x16: CGSize?

    func body(content: Content) -> some View {
        content
            .onGeometryChange(for: CGSize.self) { x17 in
                x17.size
            } action: { x18 in
                if x16 != nil {
                    Runtime.handlerTask("Home: entry Resized") {
                        try await run(HomeResizedEvent(
                            width: Double(x18.width),
                            height: Double(x18.height)
                        ))
                    }
                }
                x16 = x18
            }
    }

    private func run(_ event: HomeResizedEvent) async throws {
        let x15 = ScreenStates.Home.entryState(
            DslScreenKitIosScreenKit::Screens.Home.State(
                userId: "",
                query: "",
                items: [],
                category: "all",
                notify: false,
                volume: 50.0,
                showDialog: false,
                showSnack: false,
                showSheet: false,
                draft: DslScreenKitIosScreenKit::Screens.Home.StateDraft(
                    total: 0,
                    counts: [1, 2],
                    rating: nil
                )
            )
        )
        var state: DslScreenKitIosScreenKit::Screens.Home.State {
            get {
                x15.value
            }
            set {
                x15.value = newValue
            }
        }
        state.showSheet = (event.width < 600)
    }
}
...
    @Environment(\.colorScheme) private var x20
...
            .onChange(of: x20) { _, x21 in
...
                        mode: x21 == .dark ? "dark" : "light"
...
        let x19 = ScreenStates.Home.entryState(
...
                x19.value
...
                x19.value = newValue
...
    @Environment(Permissions.self) private var x22
    @State private var x23: Int?
...
                x23 = x22.listen { x24 in
...
                            permission: x24.permission,
                            status: x24.status
...
                if let x23 {
                    x22.stopListening(x23)
...
            .onOpenURL { x25 in
...
                    if let x26 = Runtime.uriPatternParams(
                        x25,
...
                        var x27: [String: AnyCodable] = [:]
                        x27["id"] = x26["id"].map { AnyCodable($0) }
...
                                url: x25.absoluteString,
                                params: try Runtime.reshapedField(x27),
...
                    if let x28 = Runtime.uriPatternParams(
                        x25,
...
                        let x29 = Runtime.uriQueryParams(x25)
                        var x30: [String: AnyCodable] = [:]
                        x30["productId"] = x28["productId"].map { AnyCodable($0) }
                        var x31: [String: AnyCodable] = [:]
                        x31["tab"] = x29["tab"].flatMap { Int64($0) }.map { AnyCodable($0) }
...
                                url: x25.absoluteString,
                                params: try Runtime.reshapedField(x30),
                                query: try Runtime.reshapedField(x31)
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
            .modifier(HomeResizedEntry())
```
Runtime helpers: handlerTask, reshapedField, uriPatternParams, uriQueryParams
##### screen.entry.ios (Home.ThemeChanged (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: ThemeChanged
    source:
      kind: ios
      event: themeChange
    assign:
      - path: notify
        value: ${event.mode == "dark"}
    routes: []
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
/// The payload `Home`: ThemeChanged is handed.
struct HomeThemeChangedEvent: Codable, Sendable {
    public let mode: String
}

/// `Home`: the entry ThemeChanged, subscribed to themeChange.
struct HomeThemeChangedEntry: ViewModifier {
    @Environment(Navigation.self) private var navigation
    @Environment(\.colorScheme) private var x20

    func body(content: Content) -> some View {
        content
            .onChange(of: x20) { _, x21 in
                Runtime.handlerTask("Home: entry ThemeChanged") {
                    try await run(HomeThemeChangedEvent(
                        mode: x21 == .dark ? "dark" : "light"
                    ))
                }
            }
    }

    private func run(_ event: HomeThemeChangedEvent) async throws {
        let x19 = ScreenStates.Home.entryState(
            DslScreenKitIosScreenKit::Screens.Home.State(
                userId: "",
                query: "",
                items: [],
                category: "all",
                notify: false,
                volume: 50.0,
                showDialog: false,
                showSnack: false,
                showSheet: false,
                draft: DslScreenKitIosScreenKit::Screens.Home.StateDraft(
                    total: 0,
                    counts: [1, 2],
                    rating: nil
                )
            )
        )
        var state: DslScreenKitIosScreenKit::Screens.Home.State {
            get {
                x19.value
            }
            set {
                x19.value = newValue
            }
        }
        state.notify = (event.mode == "dark")
    }
}
...
    @Environment(Permissions.self) private var x22
    @State private var x23: Int?
...
                x23 = x22.listen { x24 in
...
                            permission: x24.permission,
                            status: x24.status
...
                if let x23 {
                    x22.stopListening(x23)
...
            .onOpenURL { x25 in
...
                    if let x26 = Runtime.uriPatternParams(
                        x25,
...
                        var x27: [String: AnyCodable] = [:]
                        x27["id"] = x26["id"].map { AnyCodable($0) }
...
                                url: x25.absoluteString,
                                params: try Runtime.reshapedField(x27),
...
                    if let x28 = Runtime.uriPatternParams(
                        x25,
...
                        let x29 = Runtime.uriQueryParams(x25)
                        var x30: [String: AnyCodable] = [:]
                        x30["productId"] = x28["productId"].map { AnyCodable($0) }
                        var x31: [String: AnyCodable] = [:]
                        x31["tab"] = x29["tab"].flatMap { Int64($0) }.map { AnyCodable($0) }
...
                                url: x25.absoluteString,
                                params: try Runtime.reshapedField(x30),
                                query: try Runtime.reshapedField(x31)
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
            .modifier(HomeThemeChangedEntry())
```
Runtime helpers: handlerTask, reshapedField, uriPatternParams, uriQueryParams
##### screen.entry.ios (Home.Shaken (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: Shaken
    source:
      kind: ios
      event: shake
    routes:
      - target:
          kind: screen
          screen: '#/Filters'
          input: ${void}
          presentation: '"modal"'
```
Swift / swiftui:
```
--- Sources/Runtime/ScreenKit.swift
import Combine
...
    /// The notification a shake of the device posts.
    public static let deviceShakeNotification = Notification.Name("ScreenKitDeviceShake")

    /// Each shake of the device; nothing on a platform that reports none.
    @MainActor public static var deviceShakes: AnyPublisher<Void, Never> {
        NotificationCenter.default
            .publisher(for: deviceShakeNotification)
            .map { _ in }
            .eraseToAnyPublisher()
    }
...
#if os(iOS)
extension UIWindow {
    /// Posts a shake of the device for the ScreenKit subscriptions, then hands it on to UIKit.
    override open func motionEnded(_ motion: UIEvent.EventSubtype, with event: UIEvent?) {
        if motion == .motionShake {
            NotificationCenter.default.post(name: Runtime.deviceShakeNotification, object: nil)
        }
        super.motionEnded(motion, with: event)
    }
}
#endif
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
/// `Home`: the entry Shaken, subscribed to shake.
struct HomeShakenEntry: ViewModifier {
    @Environment(Navigation.self) private var navigation
    @Environment(\.navigationOwner) private var navigationOwner

    func body(content: Content) -> some View {
        content
            .onReceive(Runtime.deviceShakes) { _ in
                Runtime.handlerTask("Home: entry Shaken") {
                    try await run()
                }
            }
    }

    private func run() async throws {
        navigation.open(NavigationTarget(
            screen: "Filters",
            input: DslScreenKitIosScreenKit::Screens.Filters.Input(),
            callbacks: DslScreenKitIosScreenKit::Screens.Filters.Callbacks(),
            presentation: "modal",
            transition: NavigationTransition(
                kind: "platformDefault",
                duration: 300,
                curve: "easeInAndOut"
            )
        ), from: navigationOwner)
    }
}
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
            .modifier(HomeShakenEntry())
```
Imports: import Combine
Runtime helpers: deviceShakeNotification, deviceShakes, handlerTask
##### screen.entry.ios (Home.PermissionAnswered (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: PermissionAnswered
    source:
      kind: ios
      event: permissionResult
    routes:
      - when: ${event.status == "denied"}
        target:
          kind: screen
          screen: '#/Settings'
          input: ${void}
          presentation: '"push"'
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
/// The payload `Home`: PermissionAnswered is handed.
struct HomePermissionAnsweredEvent: Codable, Sendable {
    public let permission: String
    public let status: String
}

/// `Home`: the entry PermissionAnswered, subscribed to permissionResult.
struct HomePermissionAnsweredEntry: ViewModifier {
    @Environment(Navigation.self) private var navigation
    @Environment(\.navigationOwner) private var navigationOwner
    @Environment(Permissions.self) private var x22
    @State private var x23: Int?

    func body(content: Content) -> some View {
        content
            .onAppear {
                x23 = x22.listen { x24 in
                    Runtime.handlerTask("Home: entry PermissionAnswered") {
                        try await run(HomePermissionAnsweredEvent(
                            permission: x24.permission,
                            status: x24.status
                        ))
                    }
                }
            }
            .onDisappear {
                if let x23 {
                    x22.stopListening(x23)
                }
            }
    }

    private func run(_ event: HomePermissionAnsweredEvent) async throws {
        if (event.status == "denied") {
            navigation.open(NavigationTarget(
                screen: "Settings",
                input: DslScreenKitIosScreenKit::Screens.Settings.Input(),
                callbacks: DslScreenKitIosScreenKit::Screens.Settings.Callbacks(),
                presentation: "push",
                transition: NavigationTransition(
                    kind: "platformDefault",
                    duration: 300,
                    curve: "easeInAndOut"
                )
            ), from: navigationOwner)
        }
    }
}
...
            .onOpenURL { x25 in
...
                    if let x26 = Runtime.uriPatternParams(
                        x25,
...
                        var x27: [String: AnyCodable] = [:]
                        x27["id"] = x26["id"].map { AnyCodable($0) }
...
                                url: x25.absoluteString,
                                params: try Runtime.reshapedField(x27),
...
                    if let x28 = Runtime.uriPatternParams(
                        x25,
...
                        let x29 = Runtime.uriQueryParams(x25)
                        var x30: [String: AnyCodable] = [:]
                        x30["productId"] = x28["productId"].map { AnyCodable($0) }
                        var x31: [String: AnyCodable] = [:]
                        x31["tab"] = x29["tab"].flatMap { Int64($0) }.map { AnyCodable($0) }
...
                                url: x25.absoluteString,
                                params: try Runtime.reshapedField(x30),
                                query: try Runtime.reshapedField(x31)
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
            .modifier(HomePermissionAnsweredEntry())
```
Runtime helpers: handlerTask, reshapedField, uriPatternParams, uriQueryParams
##### screen.entry.ios (Home.OnBreakpointChange (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: OnBreakpointChange
    source:
      kind: ios
      event: breakpointChange
    logic:
      call: dsl-screen-kit-ios-logic.yaml#/LoadHome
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
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
/// `Home`: the entry OnBreakpointChange, subscribed to breakpointChange.
struct HomeOnBreakpointChangeEntry: ViewModifier {
    @Environment(CartStore.self) private var cartStore
    @Environment(Navigation.self) private var navigation
    @Environment(\.navigationOwner) private var navigationOwner
    @Environment(\.themeBand) private var x28

    func body(content: Content) -> some View {
        content
            .onChange(of: x28) { _, x29 in
                Runtime.handlerTask("Home: entry OnBreakpointChange") {
                    try await run()
                }
            }
    }

    private func run() async throws {
        let x27 = ScreenStates.Home.entryState(
            DslScreenKitIosScreenKit::Screens.Home.State(
                userId: "",
                query: "",
                items: [],
                category: "all",
                notify: false,
                volume: 50.0,
                showDialog: false,
                showSnack: false,
                showSheet: false,
                draft: DslScreenKitIosScreenKit::Screens.Home.StateDraft(
                    total: 0,
                    counts: [1, 2],
                    rating: nil
                )
            )
        )
        var state: DslScreenKitIosScreenKit::Screens.Home.State {
            x27.value
        }
        var error: DslErrorView<Any?>? = nil
        var result = DslScreenKitIosLogicFrontend::LoadHome.OutputZero()
        do {
            let x25 = DslScreenKitIosLogicFrontend::LoadHome.Input(userId: state.userId)
            result = try await DslScreenKitIosLogicFrontend::LoadHome.callAsFunction(
                input: x25,
                callbacks: DslScreenKitIosLogicFrontend::LoadHome.Callbacks(
                    setItems: { _ in },
                    setCart: {
                        @MainActor value in cartStore.set(try Runtime.reshaped(value, as: CartStore.Value.self))
                    }
                )
            )
        } catch let x26 {
            if error == nil {
                error = Runtime.catchError(x26, "Home: entry OnBreakpointChange", "logic")
            }
        }
        if result.isGuest {
            navigation.open(NavigationTarget(
                screen: "Login",
                input: DslScreenKitIosScreenKit::Screens.Login.Input(),
                callbacks: DslScreenKitIosScreenKit::Screens.Login.Callbacks(),
                presentation: "replace",
                transition: NavigationTransition(kind: "fade", duration: 300, curve: "easeInAndOut")
            ), from: navigationOwner)
        }
    }
}
...
            .onOpenURL { x30 in
...
                    if let x31 = Runtime.uriPatternParams(
                        x30,
...
                        var x32: [String: AnyCodable] = [:]
                        x32["id"] = x31["id"].map { AnyCodable($0) }
...
                                url: x30.absoluteString,
                                params: try Runtime.reshapedField(x32),
...
                    if let x33 = Runtime.uriPatternParams(
                        x30,
...
                        let x34 = Runtime.uriQueryParams(x30)
                        var x35: [String: AnyCodable] = [:]
                        x35["productId"] = x33["productId"].map { AnyCodable($0) }
                        var x36: [String: AnyCodable] = [:]
                        x36["tab"] = x34["tab"].flatMap { Int64($0) }.map { AnyCodable($0) }
...
                                url: x30.absoluteString,
                                params: try Runtime.reshapedField(x35),
                                query: try Runtime.reshapedField(x36)
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
            .modifier(HomeOnBreakpointChangeEntry())
```
Runtime helpers: catchError, handlerTask, reshaped, reshapedField, uriPatternParams, uriQueryParams
##### screen.entry.ios (Home.OnOrientationChange (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: OnOrientationChange
    source:
      kind: ios
      event: orientationChange
    logic:
      call: dsl-screen-kit-ios-logic.yaml#/LoadHome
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
Swift / swiftui:
```
--- Sources/Runtime/ScreenKit.swift
    /// Calls `changed` with `portrait` or `landscape` at once and each time the geometry of the
    /// app's window scene changes, for as long as the returned observation is held; nil on a platform
    /// without an interface orientation.
    @MainActor public static func observeInterfaceOrientation(
        _ changed: @escaping @MainActor @Sendable (String) -> Void
    ) -> AnyObject? {
    #if os(iOS)
        let scenes = UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }
        guard let scene = scenes.first else {
            return nil
        }
        return scene.observe(\.effectiveGeometry, options: [.initial, .new]) { scene, _ in
            let landscape = scene.effectiveGeometry.interfaceOrientation.isLandscape
            Task { @MainActor in
                changed(landscape ? "landscape" : "portrait")
            }
        }
    #else
        return nil
    #endif
    }
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
/// `Home`: the entry OnOrientationChange, subscribed to orientationChange.
struct HomeOnOrientationChangeEntry: ViewModifier {
    @Environment(CartStore.self) private var cartStore
    @Environment(Navigation.self) private var navigation
    @Environment(\.navigationOwner) private var navigationOwner
    @State private var x28: AnyObject?
    @State private var x29: String?

    func body(content: Content) -> some View {
        content
            .onAppear {
                x28 = Runtime.observeInterfaceOrientation { x30 in
                    if let x29, x29 != x30 {
                        Runtime.handlerTask("Home: entry OnOrientationChange") {
                            try await run()
                        }
                    }
                    x29 = x30
                }
            }
            .onDisappear {
                x28 = nil
            }
    }

    private func run() async throws {
        let x27 = ScreenStates.Home.entryState(
            DslScreenKitIosScreenKit::Screens.Home.State(
                userId: "",
                query: "",
                items: [],
                category: "all",
                notify: false,
                volume: 50.0,
                showDialog: false,
                showSnack: false,
                showSheet: false,
                draft: DslScreenKitIosScreenKit::Screens.Home.StateDraft(
                    total: 0,
                    counts: [1, 2],
                    rating: nil
                )
            )
        )
        var state: DslScreenKitIosScreenKit::Screens.Home.State {
            x27.value
        }
        var error: DslErrorView<Any?>? = nil
        var result = DslScreenKitIosLogicFrontend::LoadHome.OutputZero()
        do {
            let x25 = DslScreenKitIosLogicFrontend::LoadHome.Input(userId: state.userId)
            result = try await DslScreenKitIosLogicFrontend::LoadHome.callAsFunction(
                input: x25,
                callbacks: DslScreenKitIosLogicFrontend::LoadHome.Callbacks(
                    setItems: { _ in },
                    setCart: {
                        @MainActor value in cartStore.set(try Runtime.reshaped(value, as: CartStore.Value.self))
                    }
                )
            )
        } catch let x26 {
            if error == nil {
                error = Runtime.catchError(x26, "Home: entry OnOrientationChange", "logic")
            }
        }
        if result.isGuest {
            navigation.open(NavigationTarget(
                screen: "Login",
                input: DslScreenKitIosScreenKit::Screens.Login.Input(),
                callbacks: DslScreenKitIosScreenKit::Screens.Login.Callbacks(),
                presentation: "replace",
                transition: NavigationTransition(kind: "fade", duration: 300, curve: "easeInAndOut")
            ), from: navigationOwner)
        }
    }
}
...
            .onOpenURL { x31 in
...
                    if let x32 = Runtime.uriPatternParams(
                        x31,
...
                        var x33: [String: AnyCodable] = [:]
                        x33["id"] = x32["id"].map { AnyCodable($0) }
...
                                url: x31.absoluteString,
                                params: try Runtime.reshapedField(x33),
...
                    if let x34 = Runtime.uriPatternParams(
                        x31,
...
                        let x35 = Runtime.uriQueryParams(x31)
                        var x36: [String: AnyCodable] = [:]
                        x36["productId"] = x34["productId"].map { AnyCodable($0) }
                        var x37: [String: AnyCodable] = [:]
                        x37["tab"] = x35["tab"].flatMap { Int64($0) }.map { AnyCodable($0) }
...
                                url: x31.absoluteString,
                                params: try Runtime.reshapedField(x36),
                                query: try Runtime.reshapedField(x37)
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
            .modifier(HomeOnOrientationChangeEntry())
```
Runtime helpers: catchError, handlerTask, observeInterfaceOrientation, reshaped, reshapedField, uriPatternParams, uriQueryParams
##### screen.entry.ios (Home.OnLocaleChange (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: OnLocaleChange
    source:
      kind: ios
      event: localeChange
    logic:
      call: dsl-screen-kit-ios-logic.yaml#/LoadHome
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
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
/// `Home`: the entry OnLocaleChange, subscribed to localeChange.
struct HomeOnLocaleChangeEntry: ViewModifier {
    @Environment(CartStore.self) private var cartStore
    @Environment(Navigation.self) private var navigation
    @Environment(\.navigationOwner) private var navigationOwner
    @Environment(\.locale) private var x28

    func body(content: Content) -> some View {
        content
            .onChange(of: x28) { _, x29 in
                Runtime.handlerTask("Home: entry OnLocaleChange") {
                    try await run()
                }
            }
    }

    private func run() async throws {
        let x27 = ScreenStates.Home.entryState(
            DslScreenKitIosScreenKit::Screens.Home.State(
                userId: "",
                query: "",
                items: [],
                category: "all",
                notify: false,
                volume: 50.0,
                showDialog: false,
                showSnack: false,
                showSheet: false,
                draft: DslScreenKitIosScreenKit::Screens.Home.StateDraft(
                    total: 0,
                    counts: [1, 2],
                    rating: nil
                )
            )
        )
        var state: DslScreenKitIosScreenKit::Screens.Home.State {
            x27.value
        }
        var error: DslErrorView<Any?>? = nil
        var result = DslScreenKitIosLogicFrontend::LoadHome.OutputZero()
        do {
            let x25 = DslScreenKitIosLogicFrontend::LoadHome.Input(userId: state.userId)
            result = try await DslScreenKitIosLogicFrontend::LoadHome.callAsFunction(
                input: x25,
                callbacks: DslScreenKitIosLogicFrontend::LoadHome.Callbacks(
                    setItems: { _ in },
                    setCart: {
                        @MainActor value in cartStore.set(try Runtime.reshaped(value, as: CartStore.Value.self))
                    }
                )
            )
        } catch let x26 {
            if error == nil {
                error = Runtime.catchError(x26, "Home: entry OnLocaleChange", "logic")
            }
        }
        if result.isGuest {
            navigation.open(NavigationTarget(
                screen: "Login",
                input: DslScreenKitIosScreenKit::Screens.Login.Input(),
                callbacks: DslScreenKitIosScreenKit::Screens.Login.Callbacks(),
                presentation: "replace",
                transition: NavigationTransition(kind: "fade", duration: 300, curve: "easeInAndOut")
            ), from: navigationOwner)
        }
    }
}
...
            .onOpenURL { x30 in
...
                    if let x31 = Runtime.uriPatternParams(
                        x30,
...
                        var x32: [String: AnyCodable] = [:]
                        x32["id"] = x31["id"].map { AnyCodable($0) }
...
                                url: x30.absoluteString,
                                params: try Runtime.reshapedField(x32),
...
                    if let x33 = Runtime.uriPatternParams(
                        x30,
...
                        let x34 = Runtime.uriQueryParams(x30)
                        var x35: [String: AnyCodable] = [:]
                        x35["productId"] = x33["productId"].map { AnyCodable($0) }
                        var x36: [String: AnyCodable] = [:]
                        x36["tab"] = x34["tab"].flatMap { Int64($0) }.map { AnyCodable($0) }
...
                                url: x30.absoluteString,
                                params: try Runtime.reshapedField(x35),
                                query: try Runtime.reshapedField(x36)
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
            .modifier(HomeOnLocaleChangeEntry())
```
Runtime helpers: catchError, handlerTask, reshaped, reshapedField, uriPatternParams, uriQueryParams
##### screen.entry.ios (Home.OnFontScaleChange (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: OnFontScaleChange
    source:
      kind: ios
      event: fontScaleChange
    logic:
      call: dsl-screen-kit-ios-logic.yaml#/LoadHome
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
Swift / swiftui:
```
--- Sources/Runtime/ScreenKit.swift
    /// The text size the user chose as a factor of the default size; 1 on a platform without one.
    @MainActor public static func fontScale() -> Double {
    #if canImport(UIKit)
        return Double(UIFontMetrics.default.scaledValue(for: 1))
    #else
        return 1
    #endif
    }
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
/// `Home`: the entry OnFontScaleChange, subscribed to fontScaleChange.
struct HomeOnFontScaleChangeEntry: ViewModifier {
    @Environment(CartStore.self) private var cartStore
    @Environment(Navigation.self) private var navigation
    @Environment(\.navigationOwner) private var navigationOwner
    @Environment(\.dynamicTypeSize) private var x28

    func body(content: Content) -> some View {
        content
            .onChange(of: x28) { _, x29 in
                Runtime.handlerTask("Home: entry OnFontScaleChange") {
                    try await run()
                }
            }
    }

    private func run() async throws {
        let x27 = ScreenStates.Home.entryState(
            DslScreenKitIosScreenKit::Screens.Home.State(
                userId: "",
                query: "",
                items: [],
                category: "all",
                notify: false,
                volume: 50.0,
                showDialog: false,
                showSnack: false,
                showSheet: false,
                draft: DslScreenKitIosScreenKit::Screens.Home.StateDraft(
                    total: 0,
                    counts: [1, 2],
                    rating: nil
                )
            )
        )
        var state: DslScreenKitIosScreenKit::Screens.Home.State {
            x27.value
        }
        var error: DslErrorView<Any?>? = nil
        var result = DslScreenKitIosLogicFrontend::LoadHome.OutputZero()
        do {
            let x25 = DslScreenKitIosLogicFrontend::LoadHome.Input(userId: state.userId)
            result = try await DslScreenKitIosLogicFrontend::LoadHome.callAsFunction(
                input: x25,
                callbacks: DslScreenKitIosLogicFrontend::LoadHome.Callbacks(
                    setItems: { _ in },
                    setCart: {
                        @MainActor value in cartStore.set(try Runtime.reshaped(value, as: CartStore.Value.self))
                    }
                )
            )
        } catch let x26 {
            if error == nil {
                error = Runtime.catchError(x26, "Home: entry OnFontScaleChange", "logic")
            }
        }
        if result.isGuest {
            navigation.open(NavigationTarget(
                screen: "Login",
                input: DslScreenKitIosScreenKit::Screens.Login.Input(),
                callbacks: DslScreenKitIosScreenKit::Screens.Login.Callbacks(),
                presentation: "replace",
                transition: NavigationTransition(kind: "fade", duration: 300, curve: "easeInAndOut")
            ), from: navigationOwner)
        }
    }
}
...
            .onOpenURL { x30 in
...
                    if let x31 = Runtime.uriPatternParams(
                        x30,
...
                        var x32: [String: AnyCodable] = [:]
                        x32["id"] = x31["id"].map { AnyCodable($0) }
...
                                url: x30.absoluteString,
                                params: try Runtime.reshapedField(x32),
...
                    if let x33 = Runtime.uriPatternParams(
                        x30,
...
                        let x34 = Runtime.uriQueryParams(x30)
                        var x35: [String: AnyCodable] = [:]
                        x35["productId"] = x33["productId"].map { AnyCodable($0) }
                        var x36: [String: AnyCodable] = [:]
                        x36["tab"] = x34["tab"].flatMap { Int64($0) }.map { AnyCodable($0) }
...
                                url: x30.absoluteString,
                                params: try Runtime.reshapedField(x35),
                                query: try Runtime.reshapedField(x36)
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
            .modifier(HomeOnFontScaleChangeEntry())
```
Runtime helpers: catchError, handlerTask, reshaped, reshapedField, uriPatternParams, uriQueryParams
##### screen.entry.ios (Home.OnOnline (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: OnOnline
    source:
      kind: ios
      event: online
    logic:
      call: dsl-screen-kit-ios-logic.yaml#/LoadHome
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
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
import Network
...
/// `Home`: the entry OnOnline, subscribed to online.
struct HomeOnOnlineEntry: ViewModifier {
    @Environment(CartStore.self) private var cartStore
    @Environment(Navigation.self) private var navigation
    @Environment(\.navigationOwner) private var navigationOwner
    @State private var x28: NWPathMonitor?
    @State private var x29: Bool?

    func body(content: Content) -> some View {
        content
            .onAppear {
                let x30 = NWPathMonitor()
                x30.pathUpdateHandler = { x31 in
                    let x32 = x31.status == .satisfied
                    Task { @MainActor in
                        if let x29, x29 != x32, x32 {
                            Runtime.handlerTask("Home: entry OnOnline") {
                                try await run()
                            }
                        }
                        x29 = x32
                    }
                }
                x30.start(queue: .main)
                x28 = x30
            }
            .onDisappear {
                x28?.cancel()
                x28 = nil
            }
    }

    private func run() async throws {
        let x27 = ScreenStates.Home.entryState(
            DslScreenKitIosScreenKit::Screens.Home.State(
                userId: "",
                query: "",
                items: [],
                category: "all",
                notify: false,
                volume: 50.0,
                showDialog: false,
                showSnack: false,
                showSheet: false,
                draft: DslScreenKitIosScreenKit::Screens.Home.StateDraft(
                    total: 0,
                    counts: [1, 2],
                    rating: nil
                )
            )
        )
        var state: DslScreenKitIosScreenKit::Screens.Home.State {
            x27.value
        }
        var error: DslErrorView<Any?>? = nil
        var result = DslScreenKitIosLogicFrontend::LoadHome.OutputZero()
        do {
            let x25 = DslScreenKitIosLogicFrontend::LoadHome.Input(userId: state.userId)
            result = try await DslScreenKitIosLogicFrontend::LoadHome.callAsFunction(
                input: x25,
                callbacks: DslScreenKitIosLogicFrontend::LoadHome.Callbacks(
                    setItems: { _ in },
                    setCart: {
                        @MainActor value in cartStore.set(try Runtime.reshaped(value, as: CartStore.Value.self))
                    }
                )
            )
        } catch let x26 {
            if error == nil {
                error = Runtime.catchError(x26, "Home: entry OnOnline", "logic")
            }
        }
        if result.isGuest {
            navigation.open(NavigationTarget(
                screen: "Login",
                input: DslScreenKitIosScreenKit::Screens.Login.Input(),
                callbacks: DslScreenKitIosScreenKit::Screens.Login.Callbacks(),
                presentation: "replace",
                transition: NavigationTransition(kind: "fade", duration: 300, curve: "easeInAndOut")
            ), from: navigationOwner)
        }
    }
}
...
            .onOpenURL { x33 in
...
                    if let x34 = Runtime.uriPatternParams(
                        x33,
...
                        var x35: [String: AnyCodable] = [:]
                        x35["id"] = x34["id"].map { AnyCodable($0) }
...
                                url: x33.absoluteString,
                                params: try Runtime.reshapedField(x35),
...
                    if let x36 = Runtime.uriPatternParams(
                        x33,
...
                        let x37 = Runtime.uriQueryParams(x33)
                        var x38: [String: AnyCodable] = [:]
                        x38["productId"] = x36["productId"].map { AnyCodable($0) }
                        var x39: [String: AnyCodable] = [:]
                        x39["tab"] = x37["tab"].flatMap { Int64($0) }.map { AnyCodable($0) }
...
                                url: x33.absoluteString,
                                params: try Runtime.reshapedField(x38),
                                query: try Runtime.reshapedField(x39)
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
            .modifier(HomeOnOnlineEntry())
```
Imports: import Network
Runtime helpers: catchError, handlerTask, reshaped, reshapedField, uriPatternParams, uriQueryParams
##### screen.entry.ios (Home.OnOffline (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: OnOffline
    source:
      kind: ios
      event: offline
    logic:
      call: dsl-screen-kit-ios-logic.yaml#/LoadHome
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
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
import Network
...
/// `Home`: the entry OnOffline, subscribed to offline.
struct HomeOnOfflineEntry: ViewModifier {
    @Environment(CartStore.self) private var cartStore
    @Environment(Navigation.self) private var navigation
    @Environment(\.navigationOwner) private var navigationOwner
    @State private var x28: NWPathMonitor?
    @State private var x29: Bool?

    func body(content: Content) -> some View {
        content
            .onAppear {
                let x30 = NWPathMonitor()
                x30.pathUpdateHandler = { x31 in
                    let x32 = x31.status == .satisfied
                    Task { @MainActor in
                        if let x29, x29 != x32, !x32 {
                            Runtime.handlerTask("Home: entry OnOffline") {
                                try await run()
                            }
                        }
                        x29 = x32
                    }
                }
                x30.start(queue: .main)
                x28 = x30
            }
            .onDisappear {
                x28?.cancel()
                x28 = nil
            }
    }

    private func run() async throws {
        let x27 = ScreenStates.Home.entryState(
            DslScreenKitIosScreenKit::Screens.Home.State(
                userId: "",
                query: "",
                items: [],
                category: "all",
                notify: false,
                volume: 50.0,
                showDialog: false,
                showSnack: false,
                showSheet: false,
                draft: DslScreenKitIosScreenKit::Screens.Home.StateDraft(
                    total: 0,
                    counts: [1, 2],
                    rating: nil
                )
            )
        )
        var state: DslScreenKitIosScreenKit::Screens.Home.State {
            x27.value
        }
        var error: DslErrorView<Any?>? = nil
        var result = DslScreenKitIosLogicFrontend::LoadHome.OutputZero()
        do {
            let x25 = DslScreenKitIosLogicFrontend::LoadHome.Input(userId: state.userId)
            result = try await DslScreenKitIosLogicFrontend::LoadHome.callAsFunction(
                input: x25,
                callbacks: DslScreenKitIosLogicFrontend::LoadHome.Callbacks(
                    setItems: { _ in },
                    setCart: {
                        @MainActor value in cartStore.set(try Runtime.reshaped(value, as: CartStore.Value.self))
                    }
                )
            )
        } catch let x26 {
            if error == nil {
                error = Runtime.catchError(x26, "Home: entry OnOffline", "logic")
            }
        }
        if result.isGuest {
            navigation.open(NavigationTarget(
                screen: "Login",
                input: DslScreenKitIosScreenKit::Screens.Login.Input(),
                callbacks: DslScreenKitIosScreenKit::Screens.Login.Callbacks(),
                presentation: "replace",
                transition: NavigationTransition(kind: "fade", duration: 300, curve: "easeInAndOut")
            ), from: navigationOwner)
        }
    }
}
...
            .onOpenURL { x33 in
...
                    if let x34 = Runtime.uriPatternParams(
                        x33,
...
                        var x35: [String: AnyCodable] = [:]
                        x35["id"] = x34["id"].map { AnyCodable($0) }
...
                                url: x33.absoluteString,
                                params: try Runtime.reshapedField(x35),
...
                    if let x36 = Runtime.uriPatternParams(
                        x33,
...
                        let x37 = Runtime.uriQueryParams(x33)
                        var x38: [String: AnyCodable] = [:]
                        x38["productId"] = x36["productId"].map { AnyCodable($0) }
                        var x39: [String: AnyCodable] = [:]
                        x39["tab"] = x37["tab"].flatMap { Int64($0) }.map { AnyCodable($0) }
...
                                url: x33.absoluteString,
                                params: try Runtime.reshapedField(x38),
                                query: try Runtime.reshapedField(x39)
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
            .modifier(HomeOnOfflineEntry())
```
Imports: import Network
Runtime helpers: catchError, handlerTask, reshaped, reshapedField, uriPatternParams, uriQueryParams
##### screen.entry.ios (Home.OnKeyboardShow (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: OnKeyboardShow
    source:
      kind: ios
      event: keyboardShow
    logic:
      call: dsl-screen-kit-ios-logic.yaml#/LoadHome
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
Swift / swiftui:
```
--- Sources/Runtime/ScreenKit.swift
    /// The height of the on-screen keyboard each time it is about to show; nothing on a platform
    /// without one.
    @MainActor public static var keyboardWillShow: AnyPublisher<Double, Never> {
    #if os(iOS)
        return NotificationCenter.default
            .publisher(for: UIResponder.keyboardWillShowNotification)
            .map { notification in
                let frame = notification.userInfo?[UIResponder.keyboardFrameEndUserInfoKey] as? CGRect
                return Double(frame?.height ?? 0)
            }
            .eraseToAnyPublisher()
    #else
        return Empty().eraseToAnyPublisher()
    #endif
    }
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
/// `Home`: the entry OnKeyboardShow, subscribed to keyboardShow.
struct HomeOnKeyboardShowEntry: ViewModifier {
    @Environment(CartStore.self) private var cartStore
    @Environment(Navigation.self) private var navigation
    @Environment(\.navigationOwner) private var navigationOwner

    func body(content: Content) -> some View {
        content
            .onReceive(Runtime.keyboardWillShow) { x28 in
                Runtime.handlerTask("Home: entry OnKeyboardShow") {
                    try await run()
                }
            }
    }

    private func run() async throws {
        let x27 = ScreenStates.Home.entryState(
            DslScreenKitIosScreenKit::Screens.Home.State(
                userId: "",
                query: "",
                items: [],
                category: "all",
                notify: false,
                volume: 50.0,
                showDialog: false,
                showSnack: false,
                showSheet: false,
                draft: DslScreenKitIosScreenKit::Screens.Home.StateDraft(
                    total: 0,
                    counts: [1, 2],
                    rating: nil
                )
            )
        )
        var state: DslScreenKitIosScreenKit::Screens.Home.State {
            x27.value
        }
        var error: DslErrorView<Any?>? = nil
        var result = DslScreenKitIosLogicFrontend::LoadHome.OutputZero()
        do {
            let x25 = DslScreenKitIosLogicFrontend::LoadHome.Input(userId: state.userId)
            result = try await DslScreenKitIosLogicFrontend::LoadHome.callAsFunction(
                input: x25,
                callbacks: DslScreenKitIosLogicFrontend::LoadHome.Callbacks(
                    setItems: { _ in },
                    setCart: {
                        @MainActor value in cartStore.set(try Runtime.reshaped(value, as: CartStore.Value.self))
                    }
                )
            )
        } catch let x26 {
            if error == nil {
                error = Runtime.catchError(x26, "Home: entry OnKeyboardShow", "logic")
            }
        }
        if result.isGuest {
            navigation.open(NavigationTarget(
                screen: "Login",
                input: DslScreenKitIosScreenKit::Screens.Login.Input(),
                callbacks: DslScreenKitIosScreenKit::Screens.Login.Callbacks(),
                presentation: "replace",
                transition: NavigationTransition(kind: "fade", duration: 300, curve: "easeInAndOut")
            ), from: navigationOwner)
        }
    }
}
...
            .onOpenURL { x29 in
...
                    if let x30 = Runtime.uriPatternParams(
                        x29,
...
                        var x31: [String: AnyCodable] = [:]
                        x31["id"] = x30["id"].map { AnyCodable($0) }
...
                                url: x29.absoluteString,
                                params: try Runtime.reshapedField(x31),
...
                    if let x32 = Runtime.uriPatternParams(
                        x29,
...
                        let x33 = Runtime.uriQueryParams(x29)
                        var x34: [String: AnyCodable] = [:]
                        x34["productId"] = x32["productId"].map { AnyCodable($0) }
                        var x35: [String: AnyCodable] = [:]
                        x35["tab"] = x33["tab"].flatMap { Int64($0) }.map { AnyCodable($0) }
...
                                url: x29.absoluteString,
                                params: try Runtime.reshapedField(x34),
                                query: try Runtime.reshapedField(x35)
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
            .modifier(HomeOnKeyboardShowEntry())
```
Runtime helpers: catchError, handlerTask, keyboardWillShow, reshaped, reshapedField, uriPatternParams, uriQueryParams
##### screen.entry.ios (Home.OnKeyboardHide (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: OnKeyboardHide
    source:
      kind: ios
      event: keyboardHide
    logic:
      call: dsl-screen-kit-ios-logic.yaml#/LoadHome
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
Swift / swiftui:
```
--- Sources/Runtime/ScreenKit.swift
    /// Each time the on-screen keyboard is about to hide; nothing on a platform without one.
    @MainActor public static var keyboardWillHide: AnyPublisher<Void, Never> {
    #if os(iOS)
        return NotificationCenter.default
            .publisher(for: UIResponder.keyboardWillHideNotification)
            .map { _ in }
            .eraseToAnyPublisher()
    #else
        return Empty().eraseToAnyPublisher()
    #endif
    }
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
/// `Home`: the entry OnKeyboardHide, subscribed to keyboardHide.
struct HomeOnKeyboardHideEntry: ViewModifier {
    @Environment(CartStore.self) private var cartStore
    @Environment(Navigation.self) private var navigation
    @Environment(\.navigationOwner) private var navigationOwner

    func body(content: Content) -> some View {
        content
            .onReceive(Runtime.keyboardWillHide) { _ in
                Runtime.handlerTask("Home: entry OnKeyboardHide") {
                    try await run()
                }
            }
    }

    private func run() async throws {
        let x27 = ScreenStates.Home.entryState(
            DslScreenKitIosScreenKit::Screens.Home.State(
                userId: "",
                query: "",
                items: [],
                category: "all",
                notify: false,
                volume: 50.0,
                showDialog: false,
                showSnack: false,
                showSheet: false,
                draft: DslScreenKitIosScreenKit::Screens.Home.StateDraft(
                    total: 0,
                    counts: [1, 2],
                    rating: nil
                )
            )
        )
        var state: DslScreenKitIosScreenKit::Screens.Home.State {
            x27.value
        }
        var error: DslErrorView<Any?>? = nil
        var result = DslScreenKitIosLogicFrontend::LoadHome.OutputZero()
        do {
            let x25 = DslScreenKitIosLogicFrontend::LoadHome.Input(userId: state.userId)
            result = try await DslScreenKitIosLogicFrontend::LoadHome.callAsFunction(
                input: x25,
                callbacks: DslScreenKitIosLogicFrontend::LoadHome.Callbacks(
                    setItems: { _ in },
                    setCart: {
                        @MainActor value in cartStore.set(try Runtime.reshaped(value, as: CartStore.Value.self))
                    }
                )
            )
        } catch let x26 {
            if error == nil {
                error = Runtime.catchError(x26, "Home: entry OnKeyboardHide", "logic")
            }
        }
        if result.isGuest {
            navigation.open(NavigationTarget(
                screen: "Login",
                input: DslScreenKitIosScreenKit::Screens.Login.Input(),
                callbacks: DslScreenKitIosScreenKit::Screens.Login.Callbacks(),
                presentation: "replace",
                transition: NavigationTransition(kind: "fade", duration: 300, curve: "easeInAndOut")
            ), from: navigationOwner)
        }
    }
}
...
            .onOpenURL { x28 in
...
                    if let x29 = Runtime.uriPatternParams(
                        x28,
...
                        var x30: [String: AnyCodable] = [:]
                        x30["id"] = x29["id"].map { AnyCodable($0) }
...
                                url: x28.absoluteString,
                                params: try Runtime.reshapedField(x30),
...
                    if let x31 = Runtime.uriPatternParams(
                        x28,
...
                        let x32 = Runtime.uriQueryParams(x28)
                        var x33: [String: AnyCodable] = [:]
                        x33["productId"] = x31["productId"].map { AnyCodable($0) }
                        var x34: [String: AnyCodable] = [:]
                        x34["tab"] = x32["tab"].flatMap { Int64($0) }.map { AnyCodable($0) }
...
                                url: x28.absoluteString,
                                params: try Runtime.reshapedField(x33),
                                query: try Runtime.reshapedField(x34)
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
            .modifier(HomeOnKeyboardHideEntry())
```
Runtime helpers: catchError, handlerTask, keyboardWillHide, reshaped, reshapedField, uriPatternParams, uriQueryParams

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
Not emitted for Swift / swiftui: the emitter emits it only for Kotlin / compose.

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
##### screen.entry.transportCallback (Home.UserChanged (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: UserChanged
    source:
      kind: transportCallback
      transport: dsl-screen-kit-ios-logic.yaml#/AuthListener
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
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Navigation.swift
    @ObservationIgnored private var subscribed = false
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/ScreenKitApp.swift
            .modifier(TransportSubscriptions())
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Transports.swift
import DslScreenKitIosLogicFrontend
import PrimeGraphCore
import Runtime
import SwiftUI

/// Instantiates every frontend transport an entry of the package subscribes to, once, with
/// the subscribed callbacks running the entry handlers, lets the app start once each is
/// instantiated, and stops what they listen to when the app leaves.
struct TransportSubscriptions: ViewModifier {
    @Environment(Navigation.self) private var navigation
    @State private var x2: [() -> Void] = []

    func body(content: Content) -> some View {
        content
            .task {
                do {
                    let x3 = try await DslScreenKitIosLogicFrontend::AuthListener.callAsFunction(
                        input: DslScreenKitIosLogicFrontend::AuthListener.Input(),
                        callbacks: DslScreenKitIosLogicFrontend::AuthListener.Callbacks(
                            onUserChanged: { @MainActor event in
                                _ = await Runtime.handlerTask(
                                    "DslScreenKitIosLogicFrontend::AuthListener.onUserChanged"
                                ) {
                                    let x1 = ScreenStates.Home.entryState(
                                        DslScreenKitIosScreenKit::Screens.Home.State(
                                            userId: "",
                                            query: "",
                                            items: [],
                                            category: "all",
                                            notify: false,
                                            volume: 50.0,
                                            showDialog: false,
                                            showSnack: false,
                                            showSheet: false,
                                            draft: DslScreenKitIosScreenKit::Screens.Home
                                                .StateDraft(
                                                    total: 0,
                                                    counts: [1, 2],
                                                    rating: nil
                                                )
                                        )
                                    )
                                    var state: DslScreenKitIosScreenKit::Screens.Home.State {
                                        get {
                                            x1.value
                                        }
                                        set {
                                            x1.value = newValue
                                        }
                                    }
                                    state.userId = event.userId
                                    if (event.userId == "") {
                                        navigation.open(NavigationTarget(
                                            screen: "Login",
                                            input: DslScreenKitIosScreenKit::Screens.Login.Input(),
                                            callbacks:
                                                DslScreenKitIosScreenKit::Screens.Login.Callbacks(),
                                            presentation: "replace",
                                            transition: NavigationTransition(
                                                kind: "platformDefault",
                                                duration: 300,
                                                curve: "easeInAndOut"
                                            )
                                        ), from: .screen("Home"))
                                    }
                                }.value
                            }
                        )
                    )
                    x2.append(contentsOf: x3.functions.values)
                } catch {
                    Runtime.catchError(
                        error,
                        "transport DslScreenKitIosLogicFrontend::AuthListener",
                        "start"
                    )
                }
                navigation.transportsSubscribed()
            }
            .onDisappear {
                x2.forEach { $0() }
                x2 = []
            }
    }
}
```
Imports: import DslScreenKitIosLogicFrontend; import PrimeGraphCore; import Runtime; import SwiftUI
Runtime helpers: catchError, handlerTask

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
##### screen.entry.unhandledError (Oops.Failed (dsl-screen-kit-ios-plain))
DSL:
```
entry:
  - name: Failed
    source:
      kind: unhandledError
    logic:
      call: dsl-screen-kit-ios-logic.yaml#/ReportFailure
      input: '${{ "code": event.code, "place": event.place }}'
      callbacks: {}
    assign:
      - path: code
        value: ${event.code}
      - path: details
        value: ${json.marshal(event.payload)}
    routes: []
```
Swift / swiftui:
```
--- Sources/Runtime/Runtime.swift
    public static func jsonFreeText(_ value: Any?) -> String {
        guard let x1 = try? JSONSerialization.data(
                  withJSONObject: [Runtime.jsonTreeValue(value)],
                  options: [.sortedKeys, .withoutEscapingSlashes]
              ),
              let x2 = String(data: x1, encoding: .utf8),
              x2.count >= 2 else {
            return "null"
        }
        return String(x2.dropFirst().dropLast())
    }


    public static func jsonTreeValue(_ value: Any?) -> Any {
        guard let x1 = value, !(x1 is NSNull) else {
            return NSNull()
        }
        if JSONSerialization.isValidJSONObject([x1]) {
            return x1
        }
        if let x2 = x1 as? any Encodable {
            return Runtime.jsonWire(x2) ?? NSNull()
        }
        return Runtime.jsonWire(AnyCodable(x1)) ?? NSNull()
    }


    public static func jsonWire<T: Encodable>(_ value: T) -> Any? {
        let x1 = Runtime.jsonEncoder()
        x1.nonConformingFloatEncodingStrategy = .convertToString(
            positiveInfinity: "Infinity",
            negativeInfinity: "-Infinity",
            nan: "NaN"
        )
        guard let x2 = try? x1.encode(value),
              let x3 = try? JSONSerialization.jsonObject(
                  with: x2,
                  options: [.fragmentsAllowed]
              ) else {
            Runtime.logError("[dsl] the value could not be written as JSON")
            return nil
        }
        return x3
    }


    public static func logError(_ message: Any) {
        FileHandle.standardError.write(Data("\(message)\n".utf8))
    }
--- Sources/ScreenKit/DslScreenKitIosPlainScreenKit/App/ErrorSubscriptions.swift
import DslScreenKitIosLogicFrontend
import Foundation
import PrimeGraphCore
import Runtime
import SwiftUI

/// Hands every error the package catches to the entries subscribed to the unhandled errors,
/// in declaration order, each as a task of its own, while the app is shown.
struct ErrorSubscriptions: ViewModifier {
    private enum Validators {
        static func check1(_ value: Any?, _ path: String) throws {
            guard let x1 = value as? [String: Any] else {
                throw Runtime.validationError(
                    path: path,
                    expected: "object",
                    actual: Runtime.jsonTypeName(value)
                )
            }
            if x1["code"] == nil {
                throw Runtime.validationError(
                    path: path + "/code",
                    expected: "required property",
                    actual: "missing"
                )
            }
            if x1["payload"] == nil {
                throw Runtime.validationError(
                    path: path + "/payload",
                    expected: "required property",
                    actual: "missing"
                )
            }
            if x1["place"] == nil {
                throw Runtime.validationError(
                    path: path + "/place",
                    expected: "required property",
                    actual: "missing"
                )
            }
            if x1["step"] == nil {
                throw Runtime.validationError(
                    path: path + "/step",
                    expected: "required property",
                    actual: "missing"
                )
            }
            if x1["time"] == nil {
                throw Runtime.validationError(
                    path: path + "/time",
                    expected: "required property",
                    actual: "missing"
                )
            }
            let x3: Set<String> = [
                "code",
                "payload",
                "place",
                "step",
                "time",
            ]
            for (x2, _) in x1 where !x3.contains(x2) {
                throw Runtime.validationError(
                    path: path + "/" + x2,
                    expected: "no additional properties",
                    actual: "unexpected property"
                )
            }
            if let x4 = x1["code"] {
                try check2(x4, path + "/code")
            }
            if let x5 = x1["place"] {
                try check3(x5, path + "/place")
            }
            if let x6 = x1["step"] {
                try check4(x6, path + "/step")
            }
            if let x7 = x1["time"] {
                try check5(x7, path + "/time")
            }
        }

        static func check2(_ value: Any?, _ path: String) throws {
            guard (value as? String) != nil else {
                throw Runtime.validationError(
                    path: path,
                    expected: "string",
                    actual: Runtime.jsonTypeName(value)
                )
            }
        }

        static func check3(_ value: Any?, _ path: String) throws {
            guard (value as? String) != nil else {
                throw Runtime.validationError(
                    path: path,
                    expected: "string",
                    actual: Runtime.jsonTypeName(value)
                )
            }
        }

        static func check4(_ value: Any?, _ path: String) throws {
            guard (value as? String) != nil else {
                throw Runtime.validationError(
                    path: path,
                    expected: "string",
                    actual: Runtime.jsonTypeName(value)
                )
            }
        }

        static func check5(_ value: Any?, _ path: String) throws {
            guard let x1 = value as? String else {
                throw Runtime.validationError(
                    path: path,
                    expected: "string",
                    actual: Runtime.jsonTypeName(value)
                )
            }
            guard Runtime.matchesFormat(x1, "date-time") else {
                throw Runtime.validationError(
                    path: path,
                    expected: "format date-time",
                    actual: Runtime.jsonCanonical(value)
                )
            }
        }
    }

    @Environment(Navigation.self) private var navigation
    @State private var x6: (@Sendable () -> Void)?

    func body(content: Content) -> some View {
        content
            .onAppear {
                x6 = Runtime.onCaughtError { x7 in
                    let x8 = Schemas.Schema7(
                        code: x7.error.code,
                        payload: x7.error.payload,
                        place: x7.place,
                        step: x7.step,
                        time: x7.time
                    )
                    let x9 = (try? Runtime.jsonEncoder().encode(x8)) ?? Data()
                    Runtime.handlerTask("Oops: entry Failed") {
                        navigation.open(NavigationTarget(
                            screen: "Oops",
                            input: DslScreenKitIosPlainScreenKit::Screens.Oops.Input(),
                            callbacks: DslScreenKitIosPlainScreenKit::Screens.Oops.Callbacks(),
                            presentation: "push",
                            transition: NavigationTransition(
                                kind: "platformDefault",
                                duration: 300,
                                curve: "easeInAndOut"
                            )
                        ), from: .top)
                    }
                    Runtime.handlerTask("Oops: entry Failed") {
                        let x3 = x9
                        let x5 = ScreenStates.Oops.entryState(
                            DslScreenKitIosPlainScreenKit::Screens.Oops.State(code: "", details: "")
                        )
                        var state: DslScreenKitIosPlainScreenKit::Screens.Oops.State {
                            get {
                                x5.value
                            }
                            set {
                                x5.value = newValue
                            }
                        }
                        var error: DslErrorView<Any?>? = nil
                        var event = Schemas.Schema7Zero()
                        do {
                            try ErrorSubscriptions.Validators.check1(
                                JSONSerialization.jsonObject(
                                    with: x3,
                                    options: [.fragmentsAllowed]
                                ),
                                "event"
                            )
                            event = try Runtime.jsonDecoder().decode(Schemas.Schema7.self, from: x3)
                        } catch let x4 {
                            if error == nil {
                                error = Runtime.catchUndelivered(x4, "Oops: entry Failed", "seam")
                            }
                        }
                        do {
                            let x1 = DslScreenKitIosLogicFrontend::ReportFailure.Input(
                                code: event.code,
                                place: event.place
                            )
                            _ = try await DslScreenKitIosLogicFrontend::ReportFailure
                                .callAsFunction(
                                    input: x1
                                )
                        } catch let x2 {
                            if error == nil {
                                error = Runtime.catchUndelivered(x2, "Oops: entry Failed", "logic")
                            }
                        }
                        state.code = event.code
                        state.details = Runtime.jsonFreeText(event.payload)
                    }
                }
            }
            .onDisappear {
                x6?()
                x6 = nil
            }
    }
}
--- Sources/ScreenKit/DslScreenKitIosPlainScreenKit/App/Router.swift
                .environment(\.navigationLayer, layer?.id)
--- Sources/ScreenKit/DslScreenKitIosPlainScreenKit/App/ScreenKitApp.swift
                .modifier(ErrorSubscriptions())
--- Sources/ScreenKit/DslScreenKitIosPlainScreenKit/App/ScreenStates.swift
import SwiftUI

/// The live states of the shown instances of one screen, the latest shown last.
@MainActor
final class HeldStates<Value> {
    private var shown: [(key: Int, state: Binding<Value>)] = []
    private var nextKey = 0

    /// Holds `state` as the latest shown instance; the key it answers releases it.
    func hold(_ state: Binding<Value>) -> Int {
        nextKey += 1
        shown.append((key: nextKey, state: state))
        return nextKey
    }

    func release(_ key: Int) {
        shown.removeAll { held in
            held.key == key
        }
    }

    /// The state an entry of the screen works on for one run: the live state of the latest shown
    /// instance, else a copy of `initial` no screen draws.
    func entryState(_ initial: Value) -> EntryState<Value> {
        EntryState(live: shown.last?.state, copy: initial)
    }
}

/// The state an entry works on for one run.
@MainActor
final class EntryState<Value> {
    private let live: Binding<Value>?
    private var copy: Value

    init(live: Binding<Value>?, copy: Value) {
        self.live = live
        self.copy = copy
    }

    var value: Value {
        get {
            if let live {
                return live.wrappedValue
            }
            return copy
        }
        set {
            if let live {
                live.wrappedValue = newValue
            } else {
                copy = newValue
            }
        }
    }
}

/// Holds the state of a screen in `held` from the appearance of the screen to its disappearance;
/// once held, it releases the event queue the handler that opened the screen holds.
struct HoldState<Value>: ViewModifier {
    let held: HeldStates<Value>
    let state: Binding<Value>
    @SwiftUI.State private var key = 0
    @Environment(\.navigationLayer) private var layer
    @Environment(Navigation.self) private var navigation

    func body(content: Content) -> some View {
        content
            .onAppear {
                key = held.hold(state)
                if let layer {
                    navigation.release(layer: layer)
                }
            }
            .onDisappear {
                held.release(key)
            }
    }
}

/// The live state of every screen an entry of the app reaches already shown, by the screen:
/// what the entry writes is what the screen draws.
@MainActor
enum ScreenStates {
    static let Oops = HeldStates<DslScreenKitIosPlainScreenKit::Screens.Oops.State>()
}
--- Sources/ScreenKit/DslScreenKitIosPlainScreenKit/Schemas.swift
import Foundation
...
        )
    }

    public struct Schema7: Codable, Hashable, Sendable {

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

        public var code: String
        public var payload: AnyCodable?
        public var place: String
        public var step: String
        public var time: Date

        public init(code: String, payload: AnyCodable?, place: String, step: String, time: Date) {
            self.code = code
            self.payload = payload
            self.place = place
            self.step = step
            self.time = time
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case code
            case payload
            case place
            case step
            case time
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(code, forKey: .code)
            try container.encode(payload, forKey: .payload)
            try container.encode(place, forKey: .place)
            try container.encode(step, forKey: .step)
            try container.encode(InstantWire(time), forKey: .time)
        }

        // Decodable protocol methods

        public init(from decoder: Decoder) throws {
            let container = try decoder.container(keyedBy: CodingKeys.self)
            code = try container.decode(String.self, forKey: .code)
            payload = try container.decodeIfPresent(AnyCodable.self, forKey: .payload)
            place = try container.decode(String.self, forKey: .place)
            step = try container.decode(String.self, forKey: .step)
            time = try container.decode(InstantWire.self, forKey: .time).value
        }
    }

    /// The zero value of Schema7: every required field at the zero of its own type, every
    /// optional field absent.
    public static func Schema7Zero() -> Schema7 {
        return Schema7(
            code: "",
            payload: nil,
            place: "",
            step: "",
            time: Date(timeIntervalSince1970: 0)
--- Sources/ScreenKit/DslScreenKitIosPlainScreenKit/Screens/Screens.Oops.swift
            .modifier(HoldState(held: ScreenStates.Oops, state: $state))
```
Imports: import DslScreenKitIosLogicFrontend; import Foundation; import PrimeGraphCore; import Runtime; import SwiftUI
Runtime helpers: catchUndelivered, handlerTask, jsonCanonical, jsonDecoder, jsonEncoder, jsonFreeText, jsonTreeValue, jsonTypeName, jsonWire, logError, matchesFormat, onCaughtError, parseInstant, swift, validationError

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen settings.title
Title of the screen; a JSON string literal or a `${...}` expression

#### Fields
- title: ScreenKitText, optional, nullable: true - Title of the screen; a JSON string literal or a `${...}` expression

##### ScreenKitText - Text the author sets: a JSON string literal such as `"Hello"` or a `${...}` DSL expression that evaluates to a string; bare unquoted text is not a value


#### What it compiles into
Not emitted for Swift / swiftui: the emitter emits it only for TypeScript / react.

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
##### screen.settings.safeArea (Home.settings.safeArea (dsl-screen-kit-ios))
DSL:
```
settings:
  safeArea: 'true'
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/Screens/Screens.Home.swift
                safeArea: true,
```

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.backgroundColor
Background color of the screen; a CSS color or a `${theme.colors.<slot>}` expression; null takes the theme background

#### Fields
- backgroundColor: ScreenKitColor, optional, nullable: true - Background color of the screen; a CSS color or a `${theme.colors.<slot>}` expression; null takes the theme background

##### ScreenKitColor - A color: a JSON string literal holding a CSS Color Level 4 color (`"#RRGGBB"`, `"#RRGGBBAA"`, `"rgb(...)"`, `"hsl(...)"`, a named color) or a `${...}` expression such as `${theme.colors.primary}`; theme colors resolve per color mode at compile time


#### What it compiles into
##### screen.settings.backgroundColor (Home.settings.backgroundColor (dsl-screen-kit-ios))
DSL:
```
settings:
  backgroundColor: ${theme.colors.primaryBackground}
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/Screens/Screens.Home.swift
            .skScreen(
                safeArea: true,
                background: Runtime.parseColor(colors.primaryBackground),
                hideKeyboardOnTap: true,
                disableBack: false
            )
```
Runtime helpers: parseColor

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.hideKeyboardOnTap
Hides the on-screen keyboard when the screen background is tapped

#### Fields
- hideKeyboardOnTap: ScreenKitBoolean, required - Hides the on-screen keyboard when the screen background is tapped

##### ScreenKitBoolean - A flag: `true`, `false` or a `${...}` DSL expression evaluating to a boolean


#### What it compiles into
##### screen.settings.hideKeyboardOnTap (Home.settings.hideKeyboardOnTap (dsl-screen-kit-ios))
DSL:
```
settings:
  hideKeyboardOnTap: 'true'
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/Screens/Screens.Home.swift
                hideKeyboardOnTap: true,
```

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.disableBack
Disables the platform back gesture and button on this screen

#### Fields
- disableBack: ScreenKitBoolean, required - Disables the platform back gesture and button on this screen

##### ScreenKitBoolean - A flag: `true`, `false` or a `${...}` DSL expression evaluating to a boolean


#### What it compiles into
##### screen.settings.disableBack (Home.settings.disableBack (dsl-screen-kit-ios))
DSL:
```
settings:
  disableBack: 'false'
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/Screens/Screens.Home.swift
                disableBack: false
```

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.permissions
Device permissions the screen declares; only iOS and Android request them, a web screen declares none

#### Fields
- permissions: ScreenKitPermissionRequestsList, optional - Device permissions the screen declares; only iOS and Android request them, a web screen declares none

##### ScreenKitPermissionRequestsList - Permissions a screen declares


#### What it compiles into
##### screen.settings.permissions (Home.settings.permissions (dsl-screen-kit-ios))
DSL:
```
settings:
  permissions:
    - permission: camera
      when: onEnter
```
Swift / swiftui:
```
--- App/App/Info.plist
	<key>NSCameraUsageDescription</key>
	<string>Scan the products you want to add to the basket</string>
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
        case "camera":
            return await requestCamera()
...
private func requestCamera() async -> String {
#if os(iOS)
    let granted = await AVCaptureDevice.requestAccess(for: .video)
    return granted ? "granted" : "denied"
#else
    return "unavailable"
#endif
}
...
}

/// Requests the permissions `Home` declares on enter, each time it appears.
struct HomeEnterPermissions: ViewModifier {
    @Environment(Permissions.self) private var permissions

    func body(content: Content) -> some View {
        content
            .onAppear {
                permissions.request(["camera"])
            }
    }
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
            .modifier(HomeEnterPermissions())
```
##### screen.settings.permissions (Home.settings.permissions microphone (dsl-screen-kit-ios))
DSL:
```
settings:
  permissions:
    - permission: microphone
      when: onEnter
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
                permissions.request(["camera", "microphone"])
```
##### screen.settings.permissions (Home.settings.permissions photos (dsl-screen-kit-ios))
DSL:
```
settings:
  permissions:
    - permission: photos
      when: onEnter
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
                permissions.request(["camera", "photos"])
```
##### screen.settings.permissions (Home.settings.permissions photosAddOnly (dsl-screen-kit-ios))
DSL:
```
settings:
  permissions:
    - permission: photosAddOnly
      when: onEnter
```
Swift / swiftui:
```
--- App/App/Info.plist
	<key>NSPhotoLibraryAddUsageDescription</key>
	<string>Scan the products you want to add to the basket</string>
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
        case "photosAddOnly":
            return await requestPhotosAddOnly()
...
private func requestPhotosAddOnly() async -> String {
#if os(iOS)
    switch await PHPhotoLibrary.requestAuthorization(for: .addOnly) {
    case .authorized:
        return "granted"
    case .limited:
        return "limited"
    case .restricted:
        return "restricted"
    default:
        return "denied"
    }
#else
    return "unavailable"
#endif
}
...
                permissions.request(["camera", "photosAddOnly"])
```
##### screen.settings.permissions (Home.settings.permissions location (dsl-screen-kit-ios))
DSL:
```
settings:
  permissions:
    - permission: location
      when: onEnter
```
Swift / swiftui:
```
--- App/App/Info.plist
	<key>NSLocationWhenInUseUsageDescription</key>
	<string>Scan the products you want to add to the basket</string>
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
#if canImport(CoreLocation)
import CoreLocation
#endif
...
        case "location":
            return await requestLocation()
...
private func requestLocation() async -> String {
#if os(iOS)
    let status = await LocationAuthorization().request(always: false)
    switch status {
    case .authorizedAlways, .authorizedWhenInUse:
        return "granted"
    case .restricted:
        return "restricted"
    default:
        return "denied"
    }
#else
    return "unavailable"
#endif
}

#if os(iOS)
/// The location authorization asked of the location manager, answered by its delegate.
@MainActor
private final class LocationAuthorization: NSObject, CLLocationManagerDelegate {
    private let manager = CLLocationManager()
    private var continuation: CheckedContinuation<CLAuthorizationStatus, Never>?

    func request(always: Bool) async -> CLAuthorizationStatus {
        guard manager.authorizationStatus == .notDetermined else {
            return manager.authorizationStatus
        }
        return await withCheckedContinuation { continuation in
            self.continuation = continuation
            manager.delegate = self
            if always {
                manager.requestAlwaysAuthorization()
            } else {
                manager.requestWhenInUseAuthorization()
            }
        }
    }

    nonisolated func locationManagerDidChangeAuthorization(_ manager: CLLocationManager) {
        let status = manager.authorizationStatus
        Task { @MainActor in
            self.resume(status)
        }
    }

    private func resume(_ status: CLAuthorizationStatus) {
        guard status != .notDetermined, let continuation else {
            return
        }
        self.continuation = nil
        continuation.resume(returning: status)
    }
}
#endif
...
                permissions.request(["camera", "location"])
```
Imports: import CoreLocation
##### screen.settings.permissions (Home.settings.permissions locationAlways (dsl-screen-kit-ios))
DSL:
```
settings:
  permissions:
    - permission: locationAlways
      when: onEnter
```
Swift / swiftui:
```
--- App/App/Info.plist
	<key>NSLocationAlwaysAndWhenInUseUsageDescription</key>
	<string>Scan the products you want to add to the basket</string>
	<key>NSLocationWhenInUseUsageDescription</key>
	<string>Scan the products you want to add to the basket</string>
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
#if canImport(CoreLocation)
import CoreLocation
#endif
...
        case "locationAlways":
            return await requestLocationAlways()
...
private func requestLocationAlways() async -> String {
#if os(iOS)
    let status = await LocationAuthorization().request(always: true)
    switch status {
    case .authorizedAlways:
        return "granted"
    case .authorizedWhenInUse:
        return "limited"
    case .restricted:
        return "restricted"
    default:
        return "denied"
    }
#else
    return "unavailable"
#endif
}

#if os(iOS)
/// The location authorization asked of the location manager, answered by its delegate.
@MainActor
private final class LocationAuthorization: NSObject, CLLocationManagerDelegate {
    private let manager = CLLocationManager()
    private var continuation: CheckedContinuation<CLAuthorizationStatus, Never>?

    func request(always: Bool) async -> CLAuthorizationStatus {
        guard manager.authorizationStatus == .notDetermined else {
            return manager.authorizationStatus
        }
        return await withCheckedContinuation { continuation in
            self.continuation = continuation
            manager.delegate = self
            if always {
                manager.requestAlwaysAuthorization()
            } else {
                manager.requestWhenInUseAuthorization()
            }
        }
    }

    nonisolated func locationManagerDidChangeAuthorization(_ manager: CLLocationManager) {
        let status = manager.authorizationStatus
        Task { @MainActor in
            self.resume(status)
        }
    }

    private func resume(_ status: CLAuthorizationStatus) {
        guard status != .notDetermined, let continuation else {
            return
        }
        self.continuation = nil
        continuation.resume(returning: status)
    }
}
#endif
...
                permissions.request(["camera", "locationAlways"])
```
Imports: import CoreLocation
##### screen.settings.permissions (Home.settings.permissions contacts (dsl-screen-kit-ios))
DSL:
```
settings:
  permissions:
    - permission: contacts
      when: onEnter
```
Swift / swiftui:
```
--- App/App/Info.plist
	<key>NSContactsUsageDescription</key>
	<string>Scan the products you want to add to the basket</string>
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
#if canImport(Contacts)
import Contacts
#endif
...
        case "contacts":
            return await requestContacts()
...
private func requestContacts() async -> String {
#if os(iOS)
    let granted = (try? await CNContactStore().requestAccess(for: .contacts)) == true
    return granted ? "granted" : "denied"
#else
    return "unavailable"
#endif
}
...
                permissions.request(["camera", "contacts"])
```
Imports: import Contacts
##### screen.settings.permissions (Home.settings.permissions calendar (dsl-screen-kit-ios))
DSL:
```
settings:
  permissions:
    - permission: calendar
      when: onEnter
```
Swift / swiftui:
```
--- App/App/Info.plist
	<key>NSCalendarsFullAccessUsageDescription</key>
	<string>Scan the products you want to add to the basket</string>
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
#if canImport(EventKit)
import EventKit
#endif
...
        case "calendar":
            return await requestCalendar()
...
private func requestCalendar() async -> String {
#if os(iOS)
    let granted = (try? await EKEventStore().requestFullAccessToEvents()) == true
    return granted ? "granted" : "denied"
#else
    return "unavailable"
#endif
}
...
                permissions.request(["camera", "calendar"])
```
Imports: import EventKit
##### screen.settings.permissions (Home.settings.permissions reminders (dsl-screen-kit-ios))
DSL:
```
settings:
  permissions:
    - permission: reminders
      when: onEnter
```
Swift / swiftui:
```
--- App/App/Info.plist
	<key>NSRemindersFullAccessUsageDescription</key>
	<string>Scan the products you want to add to the basket</string>
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
#if canImport(EventKit)
import EventKit
#endif
...
        case "reminders":
            return await requestReminders()
...
private func requestReminders() async -> String {
#if os(iOS)
    let granted = (try? await EKEventStore().requestFullAccessToReminders()) == true
    return granted ? "granted" : "denied"
#else
    return "unavailable"
#endif
}
...
                permissions.request(["camera", "reminders"])
```
Imports: import EventKit
##### screen.settings.permissions (Home.settings.permissions notifications (dsl-screen-kit-ios))
DSL:
```
settings:
  permissions:
    - permission: notifications
      when: onEnter
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
#if canImport(UserNotifications)
import UserNotifications
#endif
...
        case "notifications":
            return await requestNotifications()
...
private func requestNotifications() async -> String {
#if os(iOS)
    let granted = (try? await UNUserNotificationCenter.current()
        .requestAuthorization(options: [.alert, .badge, .sound])) ==
        true
    return granted ? "granted" : "denied"
#else
    return "unavailable"
#endif
}
...
                permissions.request(["camera", "notifications"])
```
Imports: import UserNotifications
##### screen.settings.permissions (Home.settings.permissions bluetooth (dsl-screen-kit-ios))
DSL:
```
settings:
  permissions:
    - permission: bluetooth
      when: onEnter
```
Swift / swiftui:
```
--- App/App/Info.plist
	<key>NSBluetoothAlwaysUsageDescription</key>
	<string>Scan the products you want to add to the basket</string>
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
#if canImport(CoreBluetooth)
import CoreBluetooth
#endif
...
        case "bluetooth":
            return await requestBluetooth()
...
private func requestBluetooth() async -> String {
#if os(iOS)
    switch await BluetoothAuthorization().request() {
    case .allowedAlways:
        return "granted"
    case .restricted:
        return "restricted"
    default:
        return "denied"
    }
#else
    return "unavailable"
#endif
}

#if os(iOS)
/// The Bluetooth authorization asked by starting a central manager, answered by its delegate.
@MainActor
private final class BluetoothAuthorization: NSObject, CBCentralManagerDelegate {
    private var manager: CBCentralManager?
    private var continuation: CheckedContinuation<CBManagerAuthorization, Never>?

    func request() async -> CBManagerAuthorization {
        guard CBManager.authorization == .notDetermined else {
            return CBManager.authorization
        }
        return await withCheckedContinuation { continuation in
            self.continuation = continuation
            manager = CBCentralManager(delegate: self, queue: nil)
        }
    }

    nonisolated func centralManagerDidUpdateState(_ central: CBCentralManager) {
        Task { @MainActor in
            self.resume(CBManager.authorization)
        }
    }

    private func resume(_ authorization: CBManagerAuthorization) {
        guard authorization != .notDetermined, let continuation else {
            return
        }
        self.continuation = nil
        continuation.resume(returning: authorization)
    }
}
#endif
...
                permissions.request(["camera", "bluetooth"])
```
Imports: import CoreBluetooth
##### screen.settings.permissions (Home.settings.permissions tracking (dsl-screen-kit-ios))
DSL:
```
settings:
  permissions:
    - permission: tracking
      when: onEnter
```
Swift / swiftui:
```
--- App/App/Info.plist
	<key>NSUserTrackingUsageDescription</key>
	<string>Scan the products you want to add to the basket</string>
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
#if canImport(AppTrackingTransparency)
import AppTrackingTransparency
#endif
...
        case "tracking":
            return await requestTracking()
...
private func requestTracking() async -> String {
#if os(iOS)
    switch await ATTrackingManager.requestTrackingAuthorization() {
    case .authorized:
        return "granted"
    case .restricted:
        return "restricted"
    default:
        return "denied"
    }
#else
    return "unavailable"
#endif
}
...
                permissions.request(["camera", "tracking"])
```
Imports: import AppTrackingTransparency
##### screen.settings.permissions (Home.settings.permissions biometrics (dsl-screen-kit-ios))
DSL:
```
settings:
  permissions:
    - permission: biometrics
      when: onEnter
```
Swift / swiftui:
```
--- App/App/Info.plist
	<key>NSFaceIDUsageDescription</key>
	<string>Scan the products you want to add to the basket</string>
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
#if canImport(LocalAuthentication)
import LocalAuthentication
#endif
...
        case "biometrics":
            return await requestBiometrics()
...
private func requestBiometrics() async -> String {
#if os(iOS)
    let context = LAContext()
    let policy = LAPolicy.deviceOwnerAuthenticationWithBiometrics
    guard context.canEvaluatePolicy(policy, error: nil) else {
        return "unavailable"
    }
    let granted =
        (try? await context.evaluatePolicy(
            policy,
            localizedReason: "Scan the products you want to add to the basket"
        )) ==
            true
    return granted ? "granted" : "denied"
#else
    return "unavailable"
#endif
}
...
                permissions.request(["camera", "biometrics"])
```
Imports: import LocalAuthentication
##### screen.settings.permissions (Home.settings.permissions speech (dsl-screen-kit-ios))
DSL:
```
settings:
  permissions:
    - permission: speech
      when: onEnter
```
Swift / swiftui:
```
--- App/App/Info.plist
	<key>NSSpeechRecognitionUsageDescription</key>
	<string>Scan the products you want to add to the basket</string>
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
#if canImport(Speech)
import Speech
#endif
...
        case "speech":
            return await requestSpeech()
...
private func requestSpeech() async -> String {
#if os(iOS)
    let status = await withCheckedContinuation { continuation in
        SFSpeechRecognizer.requestAuthorization { status in
            continuation.resume(returning: status)
        }
    }
    switch status {
    case .authorized:
        return "granted"
    case .restricted:
        return "restricted"
    default:
        return "denied"
    }
#else
    return "unavailable"
#endif
}
...
                permissions.request(["camera", "speech"])
```
Imports: import Speech
##### screen.settings.permissions (Home.settings.permissions motion (dsl-screen-kit-ios))
DSL:
```
settings:
  permissions:
    - permission: motion
      when: onEnter
```
Swift / swiftui:
```
--- App/App/Info.plist
	<key>NSMotionUsageDescription</key>
	<string>Scan the products you want to add to the basket</string>
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
#if canImport(CoreMotion)
import CoreMotion
#endif
...
        case "motion":
            return await requestMotion()
...
private func requestMotion() async -> String {
#if os(iOS)
    guard CMMotionActivityManager.isActivityAvailable() else {
        return "unavailable"
    }
    let manager = CMMotionActivityManager()
    let now = Date()
    await withCheckedContinuation { (continuation: CheckedContinuation<Void, Never>) in
        manager.queryActivityStarting(from: now, to: now, to: .main) { _, _ in
            continuation.resume()
        }
    }
    switch CMMotionActivityManager.authorizationStatus() {
    case .authorized:
        return "granted"
    case .restricted:
        return "restricted"
    default:
        return "denied"
    }
#else
    return "unavailable"
#endif
}
...
                permissions.request(["camera", "motion"])
```
Imports: import CoreMotion
##### screen.settings.permissions (Home.settings.permissions health (dsl-screen-kit-ios))
DSL:
```
settings:
  permissions:
    - permission: health
      when: onEnter
```
Swift / swiftui:
```
--- App/App/Info.plist
	<key>NSHealthShareUsageDescription</key>
	<string>Scan the products you want to add to the basket</string>
	<key>NSHealthUpdateUsageDescription</key>
	<string>Scan the products you want to add to the basket</string>
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
        case "health":
            return await requestHealth()
...
private func requestHealth() async -> String {
    return "unavailable"
}
...
                permissions.request(["camera", "health"])
```
##### screen.settings.permissions (Home.settings.permissions mediaLibrary (dsl-screen-kit-ios))
DSL:
```
settings:
  permissions:
    - permission: mediaLibrary
      when: onEnter
```
Swift / swiftui:
```
--- App/App/Info.plist
	<key>NSAppleMusicUsageDescription</key>
	<string>Scan the products you want to add to the basket</string>
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
#if canImport(MediaPlayer)
import MediaPlayer
#endif
...
        case "mediaLibrary":
            return await requestMediaLibrary()
...
private func requestMediaLibrary() async -> String {
#if os(iOS)
    let status = await withCheckedContinuation { continuation in
        MPMediaLibrary.requestAuthorization { status in
            continuation.resume(returning: status)
        }
    }
    switch status {
    case .authorized:
        return "granted"
    case .restricted:
        return "restricted"
    default:
        return "denied"
    }
#else
    return "unavailable"
#endif
}
...
                permissions.request(["camera", "mediaLibrary"])
```
Imports: import MediaPlayer

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.description
Web only: the page description search engines and link previews show; a JSON string literal or a `${...}` expression; null for none

#### Fields
- description: ScreenKitText, optional, nullable: true - Web only: the page description search engines and link previews show; a JSON string literal or a `${...}` expression; null for none

##### ScreenKitText - Text the author sets: a JSON string literal such as `"Hello"` or a `${...}` DSL expression that evaluates to a string; bare unquoted text is not a value


#### What it compiles into
Not emitted for Swift / swiftui: the emitter emits it only for TypeScript / react.

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.metaTags
Web only: the meta tags of the page head, such as Open Graph tags

#### Fields
- metaTags: ScreenKitMetaTagsList, optional - Web only: the meta tags of the page head, such as Open Graph tags

##### ScreenKitMetaTagsList - Meta tags of a web page head


#### What it compiles into
Not emitted for Swift / swiftui: the emitter emits it only for TypeScript / react.

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.canonical
Web only: the canonical URL of the page, emitted as `<link rel="canonical">`; an absolute http or https URL as a JSON string literal or a `${...}` expression; null for none

#### Fields
- canonical: ScreenKitText, optional, nullable: true - Web only: the canonical URL of the page, emitted as `<link rel="canonical">`; an absolute http or https URL as a JSON string literal or a `${...}` expression; null for none

##### ScreenKitText - Text the author sets: a JSON string literal such as `"Hello"` or a `${...}` DSL expression that evaluates to a string; bare unquoted text is not a value


#### What it compiles into
Not emitted for Swift / swiftui: the emitter emits it only for TypeScript / react.

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.alternates
Web only: the language versions of the page, each emitted as `<link rel="alternate" hreflang="..." href="...">`

#### Fields
- alternates: ScreenKitAlternateLinksList, optional - Web only: the language versions of the page, each emitted as `<link rel="alternate" hreflang="..." href="...">`

##### ScreenKitAlternateLinksList - Language versions of a web page


#### What it compiles into
Not emitted for Swift / swiftui: the emitter emits it only for TypeScript / react.

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.language
Web only: the BCP 47 language tag of the page, `<html lang>`, in place of the language of the app while the screen is the base page; a JSON string literal or a `${...}` expression; null keeps the language of the app

#### Fields
- language: ScreenKitText, optional, nullable: true - Web only: the BCP 47 language tag of the page, `<html lang>`, in place of the language of the app while the screen is the base page; a JSON string literal or a `${...}` expression; null keeps the language of the app

##### ScreenKitText - Text the author sets: a JSON string literal such as `"Hello"` or a `${...}` DSL expression that evaluates to a string; bare unquoted text is not a value


#### What it compiles into
Not emitted for Swift / swiftui: the emitter emits it only for TypeScript / react.

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.structuredData
Web only: the schema.org JSON-LD of the page, emitted as `<script type="application/ld+json">`; a JSON object literal or a `${...}` expression evaluating to an object; null for none

#### Fields
- structuredData: ScreenKitJsonValue, optional, nullable: true - Web only: the schema.org JSON-LD of the page, emitted as `<script type="application/ld+json">`; a JSON object literal or a `${...}` expression evaluating to an object; null for none

##### ScreenKitJsonValue - A value of a declared type: a JSON literal of any kind (object, list, string, number, boolean or null) or a `${...}` DSL expression, both typed against the declared schema


#### What it compiles into
Not emitted for Swift / swiftui: the emitter emits it only for TypeScript / react.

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
##### screen.route.screen (productItem.opened route 0 (dsl-screen-kit-ios))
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
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/Screens/Screens.Home.swift
                                                opened: latestHandlers.isolatedPayloadHandler(
                                                    "Home: element productItem: events.opened/\(product.id)",
                                                    "Home: element productItem: events.opened"
                                                ) { event in
                                                    navigation.open(NavigationTarget(
                                                        screen: "Product",
                                                        input: DslScreenKitIosScreenKit::Screens
                                                            .Product.Input(
                                                                productId: event.productId
                                                            ),
                                                        callbacks: DslScreenKitIosScreenKit::Screens.Product.Callbacks(),
                                                        presentation: "push",
                                                        transition: NavigationTransition(
                                                            kind: "slideLeft",
                                                            duration: 300,
                                                            curve: "easeInAndOut"
                                                        )
                                                    ), from: navigationOwner)
                                                }
```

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
Not emitted for Swift / swiftui: the emitter emits it only for TypeScript / react.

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

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen handler.assign
State writes applied after the logic and before the routes; empty for none

#### Fields
- assign: ScreenKitStateAssignsList, optional - State writes applied after the logic and before the routes; empty for none

##### ScreenKitStateAssignsList - State writes of a handler, applied in order; each sees the writes before it


#### What it compiles into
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

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen handler.routes


#### Fields
- routes: ScreenKitRoutesList, required

##### ScreenKitRoutesList - Ordered route table of a handler; the first matching route wins


#### What it compiles into
##### screen.route.screen (productItem.opened route 0 (dsl-screen-kit-ios))
The same, word for word, as under "screen route.screen" above.

##### screen.route.url (help.tap route 0 (dsl-screen-kit-ios))
The same, word for word, as under "screen route.url" above.

##### screen.route.back (productBack.tap route 0 (dsl-screen-kit-ios))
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

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen handler.requestPermissions


#### Fields
- requestPermissions: ScreenKitPermissionsList, optional

##### ScreenKitPermissionsList - Permissions a handler requests on demand


#### What it compiles into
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

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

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
            ),
            userId2: nil
...
                ),
                userId2: nil
...
                ),
                userId2: nil
...
                ),
                userId2: nil
...
                ),
                userId2: nil
...
                ),
                userId2: nil
...
                ),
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
##### screen.event (search.submit (dsl-screen-kit-ios))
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
##### screen.route.screen (productItem.opened route 0 (dsl-screen-kit-ios))
The same, word for word, as under "screen route.screen" above.

##### screen.route.url (help.tap route 0 (dsl-screen-kit-ios))
The same, word for word, as under "screen route.url" above.

##### screen.route.back (productBack.tap route 0 (dsl-screen-kit-ios))
The same, word for word, as under "screen route.back" above.

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.
