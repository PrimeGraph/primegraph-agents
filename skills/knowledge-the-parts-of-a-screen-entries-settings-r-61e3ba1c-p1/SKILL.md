---
name: knowledge-the-parts-of-a-screen-entries-settings-r-61e3ba1c-p1
description: "Reference text the PrimeGraph agents load at their start; it is never invoked by hand."
user-invocable: false
---

### screen handler.animate
Element animations started after the state writes and before the routes, in order; empty for none

#### Fields
- animate: ScreenKitAnimationStart[], optional - Element animations started after the state writes and before the routes, in order; empty for none

##### ScreenKitAnimationStart - Starts one `onEvent` animation of an element of the same tree from its beginning, restarting it when it runs; the animation is named by its `name` or by its index, exactly one of the two. Inside a list a repeat generates, the target in the same item as the handler's element plays; a target the handler's element shares no item with plays in every item.
- target: string, required - Id of the element whose animation starts, in the tree that holds the handler
- animation: string, optional - Name of the animation among the target's `layout.animations`; default none, `index` names it
- index: integer, optional - 0-based position of the animation in the target's `layout.animations`; default none, `animation` names it


#### What it compiles into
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
                                ownSelectedColor = false,
                                onFillColor = parseColor(colors.info),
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
                                        italic = false,
                                        letterSpacing = 0f,
                                        lineHeight = 1.5f,
                                        color = parseColor(colors.secondaryText),
                                        textAlign = "start",
                                        decoration = "none",
                                        textCase = "original",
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
                                                    "assign showDialog",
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
                                                    "seam",
...
                                        try {
                                            state = state.copy(showSnack = false)
                                        } catch (x34: Throwable) {
                                            if (x34 is kotlinx.coroutines.CancellationException) {
                                                throw x34
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x34,
                                                    "Home: element savedSnack: events.dismiss",
                                                    "assign showSnack",
                                                )
                                            }
                                        }
...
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
                                                )
                                            }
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
                                            }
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
                                                )
                                            }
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
                                            }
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
                                                )
                                            }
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
                                            }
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
                                    val x47 = state.volume.toFloat()
                                    val x48 = androidx.compose.material3.rememberSliderState(
                                        value = x47,
                                        steps = 19,
                                    )
                                    x48.value = x47
                                    val x53: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x50 ->
                                            var error: DslErrorView<Any?>? = null
                                            var event = Schemas.zeroSchema7()
                                            try {
                                                Validators.check9(x50, "event")
                                                event = ktJson
                                                    .decodeFromJsonElement<Schemas.Schema7>(
                                                        x50,
                                                    )
                                            } catch (x51: Throwable) {
                                                if (
                                                    x51 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x51
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x51,
                                                        "Home: element m3Volume: events.change",
                                                        "seam",
                                                    )
                                                }
                                            }
                                            try {
                                                state = state.copy(volume = event.`value`)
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
                                                        "assign volume",
                                                    )
                                                }
                                            }
...
                                    androidx.compose.material3.Slider(
                                        state = x48,
                                        onValueChange = { x52 ->
                                            x53(
                                                skPayload(
                                                    M3SliderChangeEvent(`value` = x52.toDouble()),
                                                ),
...
                                        },
                                    )
                                }
                                Host(id = "m3Agree") {
                                    val x58: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x55 ->
                                            var error: DslErrorView<Any?>? = null
                                            var event = Schemas.zeroSchema3()
                                            try {
                                                Validators.check8(x55, "event")
                                                event = ktJson
                                                    .decodeFromJsonElement<Schemas.Schema3>(
                                                        x55,
                                                    )
                                            } catch (x56: Throwable) {
                                                if (
                                                    x56 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x56
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x56,
                                                        "Home: element m3Agree: events.change",
                                                        "seam",
                                                    )
                                                }
                                            }
                                            try {
                                                state = state.copy(notify = event.`value`)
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
                                                        "assign notify",
                                                    )
                                                }
                                            }
...
                                    androidx.compose.material3.Checkbox(
                                        checked = state.notify,
                                        onCheckedChange = { x57 ->
                                            x58(skPayload(M3CheckboxChangeEvent(`value` = x57)))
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
                                        onClick = latestEvent(scope) {
                                            var error: DslErrorView<Any?>? = null
                                            try {
                                                state = state.copy(category = "kitchen")
                                            } catch (x59: Throwable) {
                                                if (
                                                    x59 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x59
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x59,
                                                        "Home: element m3Kitchen: events.click",
                                                        "assign category",
                                                    )
                                                }
                                            }
                                        },
                                    )
                                }
                                Host(id = "m3Sort") {
                                    val x64: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x61 ->
                                            var error: DslErrorView<Any?>? = null
                                            var event = Schemas.zeroSchema3()
                                            try {
                                                Validators.check8(x61, "event")
                                                event = ktJson
                                                    .decodeFromJsonElement<Schemas.Schema3>(
                                                        x61,
                                                    )
                                            } catch (x62: Throwable) {
                                                if (
                                                    x62 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x62
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x62,
                                                        "Home: element m3Sort: events.expandedChange",
                                                        "seam",
                                                    )
                                                }
                                            }
                                            try {
                                                state = state.copy(sortOpen = event.`value`)
                                            } catch (x60: Throwable) {
                                                if (
                                                    x60 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x60
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x60,
                                                        "Home: element m3Sort: events.expandedChange",
                                                        "assign sortOpen",
                                                    )
                                                }
                                            }
...
                                    androidx.compose.material3.ExposedDropdownMenuBox(
                                        expanded = (state.sortOpen ?: false),
                                        onExpandedChange = { x63 ->
                                            x64(
                                                skPayload(
                                                    M3ExposedDropdownMenuBoxExpandedChangeEvent(
                                                        `value` = x63,
                                                    ),
                                                ),
...
                                        },
                                    ) {
                                        Host(id = "m3SortChosen") {
...
                                                text = "Sort by price",
...
                                        Host(id = "m3SortMenu") {
                                            ExposedDropdownMenu(
                                                expanded = (state.sortOpen ?: false),
                                                onDismissRequest = latestEvent(scope) {
                                                    var error: DslErrorView<Any?>? = null
                                                    try {
                                                        state = state.copy(sortOpen = false)
                                                    } catch (x65: Throwable) {
                                                        if (
                                                            x65 is kotlinx.coroutines.CancellationException
                                                        ) {
                                                            throw x65
                                                        }
                                                        if (error == null) {
                                                            error = catchError(
                                                                x65,
                                                                "Home: element m3SortMenu: events.dismissRequest",
                                                                "assign sortOpen",
                                                            )
                                                        }
                                                    }
                                                },
                                            ) {
                                                Host(id = "m3SortPrice") {
                                                    androidx.compose.material3.DropdownMenuItem(
                                                        text = {
                                                            Host(id = "m3SortPriceText") {
                                                                Text(
                                                                    text = "Price",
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
                                                        onClick = latestEvent(scope) {
                                                            var error: DslErrorView<Any?>? = null
                                                            try {
                                                                state = state.copy(sortOpen = false)
                                                            } catch (x66: Throwable) {
                                                                if (
                                                                    x66 is kotlinx.coroutines.CancellationException
                                                                ) {
                                                                    throw x66
                                                                }
                                                                if (error == null) {
                                                                    error = catchError(
                                                                        x66,
                                                                        "Home: element m3SortPrice: events.click",
                                                                        "assign sortOpen",
                                                                    )
                                                                }
                                                            }
                                                        },
                                                    )
                                                }
                                            }
...
                                    }
                                }
                                Host(id = "m3FindProducts") {
                                    val x67 = (state.searchOpen ?: false)
                                    val x68 = androidx.compose.material3.rememberSearchBarState(
                                        initialValue = if (x67) {
                                            androidx.compose.material3.SearchBarValue.Expanded
                                        } else {
                                            androidx.compose.material3.SearchBarValue.Collapsed
                                        },
                                    )
                                    LaunchedEffect(x67) {
                                        if (x67) {
                                            x68.animateToExpanded()
                                        } else {
                                            x68.animateToCollapsed()
...
                                    }
                                    val x73: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x70 ->
                                            var error: DslErrorView<Any?>? = null
                                            var event = Schemas.zeroSchema3()
                                            try {
                                                Validators.check8(x70, "event")
                                                event = ktJson
                                                    .decodeFromJsonElement<Schemas.Schema3>(
                                                        x70,
                                                    )
                                            } catch (x71: Throwable) {
                                                if (
                                                    x71 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x71
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x71,
                                                        "Home: element m3FindProducts: events.expandedChange",
                                                        "seam",
                                                    )
                                                }
...
                                            try {
                                                state = state.copy(searchOpen = event.`value`)
                                            } catch (x69: Throwable) {
                                                if (
                                                    x69 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x69
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x69,
                                                        "Home: element m3FindProducts: events.expandedChange",
                                                        "assign searchOpen",
                                                    )
                                                }
...
                                    LaunchedEffect(x68) {
                                        snapshotFlow { x68.currentValue }.drop(1).collect { x72 ->
                                            x73(
                                                skPayload(
                                                    M3SearchBarExpandedChangeEvent(
                                                        `value` =
                                                            x72 == androidx.compose.material3.SearchBarValue.Expanded,
                                                    ),
                                                ),
                                            )
...
                                    val x79: @Composable () -> Unit = {
                                        Host(id = "m3FindProductsField") {
                                            val x78: (JsonElement) -> Unit =
                                                latestPayloadEvent(scope) { x75 ->
                                                    var error: DslErrorView<Any?>? = null
                                                    var event = Schemas.zeroSchema5()
                                                    try {
                                                        Validators.check2(x75, "event")
                                                        event = ktJson
                                                            .decodeFromJsonElement<Schemas.Schema5>(
                                                                x75,
                                                            )
                                                    } catch (x76: Throwable) {
                                                        if (
                                                            x76 is kotlinx.coroutines.CancellationException
                                                        ) {
                                                            throw x76
                                                        }
                                                        if (error == null) {
                                                            error = catchError(
                                                                x76,
                                                                "Home: element m3FindProductsField: events.change",
                                                                "seam",
                                                            )
                                                        }
                                                    }
                                                    try {
                                                        state = state.copy(query = event.`value`)
                                                    } catch (x74: Throwable) {
                                                        if (
                                                            x74 is kotlinx.coroutines.CancellationException
                                                        ) {
                                                            throw x74
                                                        }
                                                        if (error == null) {
                                                            error = catchError(
                                                                x74,
                                                                "Home: element m3FindProductsField: events.change",
                                                                "assign query",
                                                            )
                                                        }
                                                    }
                                                }
                                            androidx.compose.material3.TextField(
                                                value = state.query,
                                                singleLine = true,
                                                onValueChange = { x77 ->
                                                    x78(
                                                        skPayload(
                                                            M3TextFieldChangeEvent(`value` = x77),
                                                        ),
                                                    )
                                                },
                                            )
                                        }
                                    }
                                    androidx.compose.material3.SearchBar(
                                        state = x68,
                                        inputField = x79,
                                    )
                                    androidx.compose.material3.ExpandedFullScreenSearchBar(
                                        state = x68,
                                        inputField = x79,
                                    ) {
                                        Host(id = "m3FindProductsResult") {
...
                                                text = "Kitchen chairs",
...
                                }
                                Host(id = "m3FindDocked") {
                                    val x80 = (state.searchOpen ?: false)
                                    val x81 = androidx.compose.material3.rememberSearchBarState(
                                        initialValue = if (x80) {
                                            androidx.compose.material3.SearchBarValue.Expanded
                                        } else {
                                            androidx.compose.material3.SearchBarValue.Collapsed
                                        },
                                    )
                                    LaunchedEffect(x80) {
                                        if (x80) {
                                            x81.animateToExpanded()
                                        } else {
                                            x81.animateToCollapsed()
...
                                    val x86: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x83 ->
                                            var error: DslErrorView<Any?>? = null
                                            var event = Schemas.zeroSchema3()
                                            try {
                                                Validators.check8(x83, "event")
                                                event = ktJson
                                                    .decodeFromJsonElement<Schemas.Schema3>(
                                                        x83,
                                                    )
                                            } catch (x84: Throwable) {
                                                if (
                                                    x84 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x84
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x84,
                                                        "Home: element m3FindDocked: events.expandedChange",
                                                        "seam",
                                                    )
                                                }
...
                                            try {
                                                state = state.copy(searchOpen = event.`value`)
                                            } catch (x82: Throwable) {
                                                if (
                                                    x82 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x82
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x82,
                                                        "Home: element m3FindDocked: events.expandedChange",
                                                        "assign searchOpen",
                                                    )
                                                }
...
                                    LaunchedEffect(x81) {
                                        snapshotFlow { x81.currentValue }.drop(1).collect { x85 ->
                                            x86(
                                                skPayload(
                                                    M3DockedSearchBarExpandedChangeEvent(
                                                        `value` =
                                                            x85 == androidx.compose.material3.SearchBarValue.Expanded,
                                                    ),
                                                ),
                                            )
...
                                    val x87: @Composable () -> Unit = {
                                        Host(id = "m3FindDockedField") {
...
                                                text = "Search the shop",
...
                                    }
                                    androidx.compose.material3.SearchBar(
                                        state = x81,
                                        inputField = x87,
                                    )
                                    androidx.compose.material3.ExpandedDockedSearchBar(
                                        state = x81,
                                        inputField = x87,
                                    ) {
                                        Host(id = "m3FindDockedResult") {
                                            Text(
                                                text = "Kitchen chairs",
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
...
                                    }
                                }
                                Host(id = "m3Product") {
                                    androidx.compose.material3.ListItem(
                                        content = {
                                            Host(id = "m3ProductName") {
                                                Text(
                                                    text = "Kitchen chair",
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
                                        supportingContent = {
                                            Host(id = "m3ProductPrice") {
                                                Text(
                                                    text = "From 49",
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
                                    )
                                }
                                Host(id = "m3Sections") {
                                    androidx.compose.material3.SecondaryTabRow(
                                        selectedTabIndex = 0,
                                        tabs = {
                                            Host(id = "m3SectionsTab") {
                                                androidx.compose.material3.Tab(
                                                    selected = true,
...
                                                        Host(id = "m3SectionsTabText") {
...
                                                                text = "Overview",
...
                                                    onClick = {},
...
                                        },
                                    )
...
                                Host(id = "m3Rooms") {
                                    androidx.compose.material3.SecondaryScrollableTabRow(
                                        selectedTabIndex = 0,
                                        tabs = {
                                            Host(id = "m3RoomsTab") {
                                                androidx.compose.material3.Tab(
                                                    selected = true,
                                                    text = {
                                                        Host(id = "m3RoomsTabText") {
                                                            Text(
                                                                text = "Kitchen",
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
                                                    onClick = {},
...
                                        },
                                    )
...
                                Host(id = "m3Help") {
                                    androidx.compose.material3.TooltipBox(
                                        positionProvider =
                                            androidx.compose.material3.TooltipDefaults
                                                .rememberTooltipPositionProvider(
                                            androidx.compose.material3.TooltipAnchorPosition.Above,
                                        ),
                                        state = androidx.compose.material3.rememberTooltipState(),
                                        tooltip = {
                                            Host(id = "m3HelpTip") {
                                                PlainTooltip() {
                                                    Host(id = "m3HelpTipText") {
                                                        Text(
                                                            text = "Ask us anything",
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
                                    ) {
                                        Host(id = "m3HelpIcon") {
                                            Icon(
                                                icon = SkIconStyle(
                                                    SkIconRef("material", "help"),
                                                    24f,
                                                    null,
...
                                                iconColor = parseColor(colors.primaryText),
                                            )
                                        }
...
                                Host(id = "m3Loading") {
                                    androidx.compose.material3.LinearProgressIndicator(
                                        progress = {
                                            (Runtime.numberDiv(state.volume, 100.0)).toFloat()
                                        },
                                        strokeCap = androidx.compose.ui.graphics.StrokeCap.Round,
                                    )
...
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
...
                                                            text = "All",
...
                                                onClick = latestEvent(scope) {
                                                    var error: DslErrorView<Any?>? = null
                                                    try {
                                                        state = state.copy(category = "all")
                                                    } catch (x88: Throwable) {
                                                        if (
                                                            x88 is kotlinx.coroutines.CancellationException
                                                        ) {
                                                            throw x88
                                                        }
                                                        if (error == null) {
                                                            error = catchError(
                                                                x88,
                                                                "Home: element m3CategoryAll: events.click",
                                                                "assign category",
                                                            )
                                                        }
                                                    }
                                                },
...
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
...
                                                            text = "Garden",
...
                                                onClick = latestEvent(scope) {
                                                    var error: DslErrorView<Any?>? = null
                                                    try {
                                                        state = state.copy(category = "garden")
                                                    } catch (x89: Throwable) {
                                                        if (
                                                            x89 is kotlinx.coroutines.CancellationException
                                                        ) {
                                                            throw x89
                                                        }
                                                        if (error == null) {
                                                            error = catchError(
                                                                x89,
                                                                "Home: element m3CategoryGarden: events.click",
                                                                "assign category",
                                                            )
                                                        }
                                                    }
                                                },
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
                                    )
                                }
                                Host(id = "m3Save") {
                                    androidx.compose.material3.Button(
                                        enabled = (state.notify == false),
                                        onClick = latestEvent(scope) {
                                            var error: DslErrorView<Any?>? = null
                                            try {
                                                state = state.copy(showSnack = true)
                                            } catch (x90: Throwable) {
                                                if (
                                                    x90 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x90
...
                                                if (error == null) {
                                                    error = catchError(
                                                        x90,
                                                        "Home: element m3Save: events.click",
                                                        "assign showSnack",
...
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
                                                    } catch (x91: Throwable) {
...
                                                            x91 is kotlinx.coroutines.CancellationException
...
                                                            throw x91
...
                                                                x91,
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
                                                                    } catch (x93: Throwable) {
                                                                        if (
                                                                            x93 is kotlinx.coroutines.CancellationException
                                                                        ) {
                                                                            throw x93
                                                                        }
                                                                        if (error == null) {
                                                                            error = catchError(
                                                                                x93,
                                                                                "Home: element m3ConfirmOk: events.click",
                                                                                "assign notify",
                                                                            )
                                                                        }
                                                                    }
                                                                    try {
                                                                        state = state.copy(
                                                                            showDialog = false,
                                                                        )
                                                                    } catch (x94: Throwable) {
                                                                        if (
                                                                            x94 is kotlinx.coroutines.CancellationException
                                                                        ) {
                                                                            throw x94
                                                                        }
                                                                        if (error == null) {
                                                                            error = catchError(
                                                                                x94,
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
                                                        } catch (x92: Throwable) {
                                                            if (
                                                                x92 is kotlinx.coroutines.CancellationException
                                                            ) {
                                                                throw x92
                                                            }
                                                            if (error == null) {
                                                                error = catchError(
                                                                    x92,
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
                                                        } catch (x95: Throwable) {
                                                            if (
                                                                x95 is kotlinx.coroutines.CancellationException
                                                            ) {
                                                                throw x95
                                                            }
                                                            if (error == null) {
                                                                error = catchError(
                                                                    x95,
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
Imports: import androidx.compose.runtime.CompositionLocalProvider; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.LocalAnimations; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.rememberAnimations; import androidx.compose.material3.ExposedDropdownMenu; import androidx.compose.material3.NavigationBarItem; import androidx.compose.material3.PlainTooltip; import androidx.compose.material3.SegmentedButton; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.BiasAlignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.Runtime; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.jsonElementOfAny; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.NavigationTarget; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.NavigationTransition; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.AnimationValues; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Barcode; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Button; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Calendar; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Card; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Chart; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Column; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.ConditionalBuilder; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Dialog; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.DrawingPad; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.DropDown; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.HostAnimation; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.HostEvents; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.HostLook; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Image; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.ListView; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.LottieAnimation; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Map; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Markdown; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.PdfViewer; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Row; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkButtonColors; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkChartAxis; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkChartBar; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkChartPie; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkChartPoint; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkChartSeries; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkCorners; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkDecoration; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkFieldDecoration; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkImage; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkInsets; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkLayer; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkOption; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkPaint; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkRefreshLook; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkSize; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkStackChild; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkStackEnd; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkStackMiddle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkStroke; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkSwitchColors; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkSwitchSize; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTab; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTabButton; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Slider; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SnackBar; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SpringEasing; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Stack; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Switch; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.TabBar; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.TextField; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.chartLabel; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.chartValue; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.itemsIndexed; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skElevation; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.theme.ThemeBand; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.json.JsonElement
Runtime helpers: CompositionLocalProvider, numberDiv

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen handler.routes


#### Fields
- routes: ScreenKitRoutesList, required

##### ScreenKitRoutesList - Ordered route table of a handler; the first matching route wins


#### What it compiles into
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
##### screen.route.screen (productItem.opened route 0 (dsl-screen-kit-android))
The same, word for word, as under "screen route.screen" above.

##### screen.route.url (help.tap route 0 (dsl-screen-kit-android))
The same, word for word, as under "screen route.url" above.

##### screen.route.back (productBack.tap route 0 (dsl-screen-kit-android))
The same, word for word, as under "screen route.back" above.

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.
