---
name: knowledge-every-core-element-on-android-kotlin-jet-8cae7554-p2
description: "Reference text the PrimeGraph agents load at their start; it is never invoked by hand."
user-invocable: false
---

##### driver.m3 (m3.DockedSearchBar (m3FindDocked) (dsl-screen-kit-android))
DSL:
```
id: m3FindDocked
element: driver
driver: m3
ref: m3.DockedSearchBar
props:
  expanded: ${default(state.searchOpen, false)}
children:
  - id: m3FindDockedResult
    element: Text
    props:
      text: '"Kitchen chairs"'
slots:
  inputField:
    id: m3FindDockedField
    element: Text
    props:
      text: '"Search the shop"'
events:
  expandedChange:
    assign:
      - path: searchOpen
        value: ${event.value}
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
    /**
     * 
     *
     * @param `value`
     */
    @Serializable

    data class M3DockedSearchBarExpandedChangeEvent (

        @SerialName(value = "value")
        val `value`: kotlin.Boolean

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): M3DockedSearchBarExpandedChangeEvent =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of M3DockedSearchBarExpandedChangeEvent: every required field at the zero
     * of its
     * own type, every optional field absent.
     */
    internal fun zeroM3DockedSearchBarExpandedChangeEvent(): M3DockedSearchBarExpandedChangeEvent =
        M3DockedSearchBarExpandedChangeEvent(
        `value` = false,
    )
...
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
                                        }
                                    }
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
                                            }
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
                                            }
                                        }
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
                                        }
                                    }
                                    val x87: @Composable () -> Unit = {
                                        Host(id = "m3FindDockedField") {
                                            Text(
                                                text = "Search the shop",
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
                                        }
                                    }
                                }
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
Imports: import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.ListItem (m3Product) (dsl-screen-kit-android))
DSL:
```
id: m3Product
element: driver
driver: m3
ref: m3.ListItem
props: {}
children: []
slots:
  headlineContent:
    id: m3ProductName
    element: Text
    props:
      text: '"Kitchen chair"'
  supportingContent:
    id: m3ProductPrice
    element: Text
    props:
      text: '"From 49"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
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
                                                )
                                            }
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
                                                )
                                            }
                                        },
                                    )
                                }
```
Imports: import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor
##### driver.m3 (m3.TabRow (m3Sections) (dsl-screen-kit-android))
DSL:
```
id: m3Sections
element: driver
driver: m3
ref: m3.TabRow
props:
  selectedTabIndex: '0'
children: []
slots:
  tabs:
    id: m3SectionsTab
    element: driver
    driver: m3
    ref: m3.Tab
    props:
      selected: 'true'
    children: []
    slots:
      text:
        id: m3SectionsTabText
        element: Text
        props:
          text: '"Overview"'
    events:
      click:
        routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
                                Host(id = "m3Sections") {
                                    androidx.compose.material3.SecondaryTabRow(
                                        selectedTabIndex = 0,
                                        tabs = {
                                            Host(id = "m3SectionsTab") {
                                                androidx.compose.material3.Tab(
                                                    selected = true,
                                                    text = {
                                                        Host(id = "m3SectionsTabText") {
                                                            Text(
                                                                text = "Overview",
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
                                                )
                                            }
                                        },
                                    )
                                }
```
Imports: import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor
##### driver.m3 (m3.Tab (m3SectionsTab) (dsl-screen-kit-android))
DSL:
```
id: m3SectionsTab
element: driver
driver: m3
ref: m3.Tab
props:
  selected: 'true'
children: []
slots:
  text:
    id: m3SectionsTabText
    element: Text
    props:
      text: '"Overview"'
events:
  click:
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
                                        tabs = {
                                            Host(id = "m3SectionsTab") {
                                                androidx.compose.material3.Tab(
                                                    selected = true,
                                                    text = {
                                                        Host(id = "m3SectionsTabText") {
                                                            Text(
                                                                text = "Overview",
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
                                                )
                                            }
                                        },
```
Imports: import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor
##### driver.m3 (m3.ScrollableTabRow (m3Rooms) (dsl-screen-kit-android))
DSL:
```
id: m3Rooms
element: driver
driver: m3
ref: m3.ScrollableTabRow
props:
  selectedTabIndex: '0'
children: []
slots:
  tabs:
    id: m3RoomsTab
    element: driver
    driver: m3
    ref: m3.Tab
    props:
      selected: 'true'
    children: []
    slots:
      text:
        id: m3RoomsTabText
        element: Text
        props:
          text: '"Kitchen"'
    events:
      click:
        routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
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
                                                )
                                            }
                                        },
                                    )
                                }
```
Imports: import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor
##### driver.m3 (m3.TooltipBox (m3Help) (dsl-screen-kit-android))
DSL:
```
id: m3Help
element: driver
driver: m3
ref: m3.TooltipBox
props: {}
children:
  - id: m3HelpIcon
    element: Icon
    props:
      icon:
        icon:
          set: '"material"'
          name: '"help"'
slots:
  tooltip:
    id: m3HelpTip
    element: driver
    driver: m3
    ref: m3.PlainTooltip
    props: {}
    children:
      - id: m3HelpTipText
        element: Text
        props:
          text: '"Ask us anything"'
    slots: {}
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/elements/Icons.kt
private val glyphMaterialHelp: ImageVector by lazy {
    skGlyph(
        24f,
        24f,
        SkGlyphPath("M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m1 17h-" +
            "2v-2h2zm2.07-7.75-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-<version> 1.1" +
            "7-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.2" +
            "1 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25"),
    )
}
...
        "material:help" -> glyphMaterialHelp
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
import androidx.compose.material3.PlainTooltip
...
                                }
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
                                                        )
                                                    }
                                                }
                                            }
                                        },
                                    ) {
                                        Host(id = "m3HelpIcon") {
                                            Icon(
                                                icon = SkIconStyle(
                                                    SkIconRef("material", "help"),
                                                    24f,
                                                    null,
                                                ),
                                                iconColor = parseColor(colors.primaryText),
                                            )
                                        }
                                    }
```
Imports: import androidx.compose.ui.graphics.vector.ImageVector; import androidx.compose.material3.PlainTooltip; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor
##### driver.m3 (m3.PlainTooltip (m3HelpTip) (dsl-screen-kit-android))
DSL:
```
id: m3HelpTip
element: driver
driver: m3
ref: m3.PlainTooltip
props: {}
children:
  - id: m3HelpTipText
    element: Text
    props:
      text: '"Ask us anything"'
slots: {}
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
import androidx.compose.material3.PlainTooltip
...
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
                                                        )
                                                    }
                                                }
                                            }
                                        },
```
Imports: import androidx.compose.material3.PlainTooltip; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor
##### driver.m3 (m3.LinearProgressIndicator (m3Loading) (dsl-screen-kit-android))
DSL:
```
id: m3Loading
element: driver
driver: m3
ref: m3.LinearProgressIndicator
props:
  progress: ${state.volume / 100}
  strokeCap: '"Round"'
children: []
slots: {}
```
Kotlin / compose:
```
--- src/main/kotlin/runtime/Runtime.kt
import java.math.MathContext
import java.math.RoundingMode
...
fun Runtime.numberDiv(a: Double, b: Double): Double {
    if (!a.isFinite() || !b.isFinite()) {
        throw DslThrow(
            DslError(
                code = "NON_FINITE_NUMBER",
                payload = "division has no finite result"
            )
        )
    }
    val divisor = java.math.BigDecimal(b.toString())
    if (divisor.signum() == 0) {
        throw DslThrow(
            DslError(code = "DIVIDE_BY_ZERO", payload = "number division by zero")
        )
    }
    val context = java.math.MathContext(28, java.math.RoundingMode.HALF_EVEN)
    val result = java.math.BigDecimal(a.toString())
        .divide(divisor, context)
        .toDouble()
    if (!result.isFinite()) {
        throw DslThrow(
            DslError(
                code = "NON_FINITE_NUMBER",
                payload = "division has no finite result"
            )
        )
    }
    return result
}
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
import com.github.primegraph.core.runtime.Runtime
...
import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.numberDiv
...
                                }
                                Host(id = "m3Loading") {
                                    androidx.compose.material3.LinearProgressIndicator(
                                        progress = {
                                            (Runtime.numberDiv(state.volume, 100.0)).toFloat()
                                        },
                                        strokeCap = androidx.compose.ui.graphics.StrokeCap.Round,
                                    )
```
Imports: import java.math.MathContext; import java.math.RoundingMode; import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.Runtime; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.numberDiv; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host
Runtime helpers: Runtime, kt, numberDiv
##### driver.m3 (m3.SingleChoiceSegmentedButtonRow (m3Categories) (dsl-screen-kit-android))
DSL:
```
id: m3Categories
element: driver
driver: m3
ref: m3.SingleChoiceSegmentedButtonRow
props: {}
children:
  - id: m3CategoryAll
    element: driver
    driver: m3
    ref: m3.SegmentedButton
    props:
      selected: ${state.category == "all"}
    children: []
    slots:
      label:
        id: m3CategoryAllLabel
        element: Text
        props:
          text: '"All"'
    events:
      click:
        assign:
          - path: category
            value: '"all"'
        routes: []
  - id: m3CategoryGarden
    element: driver
    driver: m3
    ref: m3.SegmentedButton
    props:
      selected: ${state.category == "garden"}
    children: []
    slots:
      label:
        id: m3CategoryGardenLabel
        element: Text
        props:
          text: '"Garden"'
    events:
      click:
        assign:
          - path: category
            value: '"garden"'
        routes: []
slots: {}
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
import androidx.compose.material3.SegmentedButton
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
                                                        )
                                                    }
                                                },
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
                                                        )
                                                    }
                                                },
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
                                            )
                                        }
                                    }
                                }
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
Imports: import androidx.compose.material3.SegmentedButton; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor
##### driver.m3 (m3.SegmentedButton (m3CategoryAll) (dsl-screen-kit-android))
DSL:
```
id: m3CategoryAll
element: driver
driver: m3
ref: m3.SegmentedButton
props:
  selected: ${state.category == "all"}
children: []
slots:
  label:
    id: m3CategoryAllLabel
    element: Text
    props:
      text: '"All"'
events:
  click:
    assign:
      - path: category
        value: '"all"'
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
                                        Host(id = "m3CategoryAll") {
...
                                                                count = 2,
...
                                                selected = (state.category == "all"),
...
                                                    Host(id = "m3CategoryAllLabel") {
...
                                                            text = "All",
...
                                                        state = state.copy(category = "all")
...
                                                                "Home: element m3CategoryAll: events.click",
                                                                "assign category",
                                                            )
                                                        }
                                                    }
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
                                                        )
                                                    }
                                                },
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
Imports: import androidx.compose.material3.SegmentedButton; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor
##### driver.m3 (m3.DatePicker (m3Delivery) (dsl-screen-kit-android))
DSL:
```
id: m3Delivery
element: driver
driver: m3
ref: m3.DatePicker
props:
  showModeToggle: 'false'
  initialSelectedDateMillis: '1768435200000'
children: []
slots:
  title:
    id: m3DeliveryTitle
    element: Text
    props:
      text: '"Delivery day"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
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
```
Imports: import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor
##### driver.m3 (m3.Button (m3Save) (dsl-screen-kit-android))
DSL:
```
id: m3Save
element: driver
driver: m3
ref: m3.Button
props:
  enabled: ${state.notify == false}
children:
  - id: m3SaveLabel
    element: Text
    props:
      text: '"Save preferences"'
slots: {}
events:
  click:
    assign:
      - path: showSnack
        value: 'true'
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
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
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x90,
                                                        "Home: element m3Save: events.click",
                                                        "assign showSnack",
                                                    )
                                                }
                                            }
                                        },
                                    ) {
                                        Host(id = "m3SaveLabel") {
                                            Text(
                                                text = "Save preferences",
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
                                    }
                                }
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
Imports: import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor
##### driver.m3 (m3.NavigationBar (m3Tabs) (dsl-screen-kit-android))
DSL:
```
id: m3Tabs
element: driver
driver: m3
ref: m3.NavigationBar
props: {}
children:
  - id: m3TabShop
    element: driver
    driver: m3
    ref: m3.NavigationBarItem
    props:
      selected: 'true'
    children: []
    slots:
      icon:
        id: m3TabShopIcon
        element: Icon
        props:
          icon:
            icon:
              set: '"material"'
              name: '"storefront"'
      label:
        id: m3TabShopLabel
        element: Text
        props:
          text: '"Shop"'
    events:
      click:
        routes: []
  - id: m3TabSettings
    element: driver
    driver: m3
    ref: m3.NavigationBarItem
    props:
      selected: 'false'
    children: []
    slots:
      icon:
        id: m3TabSettingsIcon
        element: Icon
        props:
          icon:
            icon:
              set: '"material"'
              name: '"settings"'
      label:
        id: m3TabSettingsLabel
        element: Text
        props:
          text: '"Settings"'
    events:
      click:
        routes:
          - target:
              kind: screen
              screen: '#/Settings'
              input: ${void}
              presentation: '"push"'
slots: {}
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/elements/Icons.kt
private val glyphMaterialStorefront: ImageVector by lazy {
    skGlyph(
        24f,
        24f,
        SkGlyphPath("m21.9 8.89-1.05-4.37c-.22-.9-1-1.52-1.91-1.52H5.05c-.9 0-<version> 1.5" +
            "2L2.1 8.89c-.24 1.02-.02 <version> 2.88.08.11.19.19.28.29V19c0 <version> 2 2 2" +
            "h14c1.1 0 2-.9 2-2v-6.94c.09-.09.2-.18.28-.28.64-.82.87-<version>-2." +
            "99-3.9 1.05 4.37c.1.42.01.84-.25 1.17-.14.18-.44.47-.94.47-.61 0-1.14-.4" +
            "9-1.21-1.14L16.98 5zM13 5h1.96l.54 4.52c.05.39-.07.78-.33 1.07-.22.26-.5" +
            "4.41-.95.41-.67 0-1.22-.59-1.22-1.31zM8.49 9.52 9.04 5H11v4.69c0 .72-.55" +
            " 1.31-1.29 1.31-.34 0-.65-.15-.89-.41-.25-.29-.37-.68-.33-1.07m-4.45-.16" +
            "L5.05 5h1.97l-.58 4.86c-.08.65-.6 1.14-1.21 1.14-.49 0-.8-.29-.93-.47-.2" +
            "7-.32-.36-.75-.26-1.17M5 19v-6.03c.08.01.15.03.23.03.87 0 1.66-.36 2.24-" +
            ".95.6.6 <version> 2.31.95.87 0 1.65-.36 2.23-.93.59.57 <version> 2.29.93.84 0" +
            " 1.64-.35 2.24-.95.58.59 <version> 2.24.95.08 0 .15-.02.23-.03V19z"),
    )
}
...
        "material:storefront" -> glyphMaterialStorefront
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
import androidx.compose.material3.NavigationBarItem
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
                                                        )
                                                    }
                                                },
                                                label = {
                                                    Host(id = "m3TabShopLabel") {
                                                        Text(
                                                            text = "Shop",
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
                                                    }
                                                },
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
                                                        Text(
                                                            text = "Settings",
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
                                                    }
                                                },
                                                onClick = latestEvent(scope) {
                                                    var error: DslErrorView<Any?>? = null
                                                    try {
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
                                                        if (
                                                            x91 is kotlinx.coroutines.CancellationException
                                                        ) {
                                                            throw x91
                                                        }
                                                        if (error == null) {
                                                            error = catchError(
                                                                x91,
                                                                "Home: element m3TabSettings: events.click",
                                                                "route 0",
                                                            )
                                                        }
                                                    }
                                                },
                                            )
                                        }
                                    }
                                }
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
Imports: import androidx.compose.ui.graphics.vector.ImageVector; import androidx.compose.material3.NavigationBarItem; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.NavigationTarget; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.NavigationTransition; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor
##### driver.m3 (m3.NavigationBarItem (m3TabShop) (dsl-screen-kit-android))
DSL:
```
id: m3TabShop
element: driver
driver: m3
ref: m3.NavigationBarItem
props:
  selected: 'true'
children: []
slots:
  icon:
    id: m3TabShopIcon
    element: Icon
    props:
      icon:
        icon:
          set: '"material"'
          name: '"storefront"'
  label:
    id: m3TabShopLabel
    element: Text
    props:
      text: '"Shop"'
events:
  click:
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/elements/Icons.kt
private val glyphMaterialStorefront: ImageVector by lazy {
    skGlyph(
        24f,
        24f,
        SkGlyphPath("m21.9 8.89-1.05-4.37c-.22-.9-1-1.52-1.91-1.52H5.05c-.9 0-<version> 1.5" +
            "2L2.1 8.89c-.24 1.02-.02 <version> 2.88.08.11.19.19.28.29V19c0 <version> 2 2 2" +
            "h14c1.1 0 2-.9 2-2v-6.94c.09-.09.2-.18.28-.28.64-.82.87-<version>-2." +
            "99-3.9 1.05 4.37c.1.42.01.84-.25 1.17-.14.18-.44.47-.94.47-.61 0-1.14-.4" +
            "9-1.21-1.14L16.98 5zM13 5h1.96l.54 4.52c.05.39-.07.78-.33 1.07-.22.26-.5" +
            "4.41-.95.41-.67 0-1.22-.59-1.22-1.31zM8.49 9.52 9.04 5H11v4.69c0 .72-.55" +
            " 1.31-1.29 1.31-.34 0-.65-.15-.89-.41-.25-.29-.37-.68-.33-1.07m-4.45-.16" +
            "L5.05 5h1.97l-.58 4.86c-.08.65-.6 1.14-1.21 1.14-.49 0-.8-.29-.93-.47-.2" +
            "7-.32-.36-.75-.26-1.17M5 19v-6.03c.08.01.15.03.23.03.87 0 1.66-.36 2.24-" +
            ".95.6.6 <version> 2.31.95.87 0 1.65-.36 2.23-.93.59.57 <version> 2.29.93.84 0" +
            " 1.64-.35 2.24-.95.58.59 <version> 2.24.95.08 0 .15-.02.23-.03V19z"),
    )
}
...
        "material:storefront" -> glyphMaterialStorefront
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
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
                                                        )
                                                    }
                                                },
                                                label = {
                                                    Host(id = "m3TabShopLabel") {
                                                        Text(
                                                            text = "Shop",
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
                                                    }
                                                },
                                                onClick = {},
                                            )
                                        }
```
Imports: import androidx.compose.ui.graphics.vector.ImageVector; import androidx.compose.material3.NavigationBarItem; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor
##### driver.m3 (m3.PullToRefreshBox (showroomRefresh) (dsl-screen-kit-android))
DSL:
```
id: showroomRefresh
element: driver
driver: m3
ref: m3.PullToRefreshBox
props:
  isRefreshing: ${state.refreshing}
  enabled: ${state.refreshes < 5}
  threshold: '96'
children:
  - id: showroomMug
    element: driver
    driver: m3
    ref: m3.ListItem
    props:
      enabled: 'true'
    children: []
    slots:
      headlineContent:
        id: showroomMugName
        element: Text
        props:
          text: '"Mug"'
      supportingContent:
        id: showroomMugHint
        element: Text
        props:
          text: ${"Pulled " + string(state.refreshes) + " times"}
    events:
      click:
        assign:
          - path: opened
            value: '"mug"'
        routes: []
      longClick:
        assign:
          - path: held
            value: '"mug"'
        routes: []
slots: {}
events:
  refresh:
    assign:
      - path: refreshes
        value: ${state.refreshes + 1}
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Showroom.kt
                                    id = "showroomRefresh",
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .skHostAxes(SkHostAxes(fillWidth = true, hugHeight = true)),
                                ) {
                                    androidx.compose.material3.pulltorefresh.PullToRefreshBox(
                                        isRefreshing = state.refreshing,
                                        enabled = (state.refreshes < 5L),
                                        threshold = 96f.dp,
                                        onRefresh = latestEvent(scope) {
                                            var error: DslErrorView<Any?>? = null
                                            try {
                                                state =
                                                    state.copy(refreshes = (state.refreshes + 1L))
                                            } catch (x3: Throwable) {
                                                if (
                                                    x3 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x3
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x3,
                                                        "Showroom: element showroomRefresh: events.refresh",
                                                        "assign refreshes",
                                                    )
                                                }
                                            }
                                        },
                                    ) {
                                        Host(id = "showroomMug") {
                                            androidx.compose.material3.ListItem(
                                                enabled = true,
                                                content = {
                                                    Host(id = "showroomMugName") {
                                                        Text(
                                                            text = "Mug",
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
                                                    }
                                                },
                                                supportingContent = {
                                                    Host(id = "showroomMugHint") {
                                                        Text(
                                                            text = (("Pulled " +
                                                                state.refreshes.toString()) +
                                                                " times"),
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
                                                    }
                                                },
                                                onClick = latestEvent(scope) {
                                                    var error: DslErrorView<Any?>? = null
                                                    try {
                                                        state = state.copy(opened = "mug")
                                                    } catch (x4: Throwable) {
                                                        if (
                                                            x4 is kotlinx.coroutines.CancellationException
                                                        ) {
                                                            throw x4
                                                        }
                                                        if (error == null) {
                                                            error = catchError(
                                                                x4,
                                                                "Showroom: element showroomMug: events.click",
                                                                "assign opened",
                                                            )
                                                        }
                                                    }
                                                },
                                                onLongClick = latestEvent(scope) {
                                                    var error: DslErrorView<Any?>? = null
                                                    try {
                                                        state = state.copy(held = "mug")
                                                    } catch (x5: Throwable) {
                                                        if (
                                                            x5 is kotlinx.coroutines.CancellationException
                                                        ) {
                                                            throw x5
                                                        }
                                                        if (error == null) {
                                                            error = catchError(
                                                                x5,
                                                                "Showroom: element showroomMug: events.longClick",
                                                                "assign held",
                                                            )
                                                        }
                                                    }
                                                },
                                            )
                                        }
                                    }
                                }
                                Host(
...
                                            } catch (x6: Throwable) {
...
                                                    x6 is kotlinx.coroutines.CancellationException
...
                                                    throw x6
...
                                                        x6,
...
                                    val x11: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x8 ->
...
                                                Validators.check1(x8, "event")
...
                                                        x8,
...
                                            } catch (x9: Throwable) {
...
                                                    x9 is kotlinx.coroutines.CancellationException
...
                                                    throw x9
...
                                                        x9,
...
                                            } catch (x7: Throwable) {
...
                                                    x7 is kotlinx.coroutines.CancellationException
...
                                                    throw x7
...
                                                        x7,
...
                                        onDismiss = { x10 ->
                                            x11(
...
                                                                        entry.value == x10.name
...
                                    val x12 = androidx.compose.material3.carousel
...
                                    val x17: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x14 ->
...
                                                Validators.check3(x14, "event")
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
                                            } catch (x13: Throwable) {
...
                                                    x13 is kotlinx.coroutines.CancellationException
...
                                                    throw x13
...
                                                        x13,
...
                                    LaunchedEffect(x12) {
                                        snapshotFlow { x12.currentItem }.drop(1).collect { x16 ->
                                            x17(
...
                                                        `value` = x16.toLong(),
...
                                        state = x12,
...
                                    ) { x18 ->
                                        when (x18) {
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
                                                        } catch (x21: Throwable) {
...
                                                                x21 is kotlinx.coroutines.CancellationException
...
                                                                throw x21
...
                                                                    x21,
...
                                                                    val x25 =
...
                                                                    val x31: (JsonElement) -> Unit =
...
                                                                        ) { x28 ->
...
                                                                                    x28,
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
                                                                            } catch (x26: Throwable) {
...
                                                                                    x26 is kotlinx.coroutines.CancellationException
...
                                                                                    throw x26
...
                                                                                            x26,
...
                                                                            } catch (x27: Throwable) {
...
                                                                                    x27 is kotlinx.coroutines.CancellationException
...
                                                                                    throw x27
...
                                                                                            x27,
...
                                                                    LaunchedEffect(x25) {
...
                                                                            x25.hour to x25.minute
...
                                                                            .collect { x30 ->
                                                                            x31(
...
                                                                                                                                                            x30.first.toLong(),
...
                                                                                                                                                            x30.second.toLong(),
...
                                                                            state = x25,
...
                                                                    val x32 =
...
                                                                    val x38: (JsonElement) -> Unit =
...
                                                                        ) { x35 ->
...
                                                                                    x35,
...
                                                                                        x35,
...
                                                                            } catch (x36: Throwable) {
...
                                                                                    x36 is kotlinx.coroutines.CancellationException
...
                                                                                    throw x36
...
                                                                                            x36,
...
                                                                            } catch (x33: Throwable) {
...
                                                                                    x33 is kotlinx.coroutines.CancellationException
...
                                                                                    throw x33
...
                                                                                            x33,
...
                                                                            } catch (x34: Throwable) {
...
                                                                                    x34 is kotlinx.coroutines.CancellationException
...
                                                                                    throw x34
...
                                                                                            x34,
...
                                                                    LaunchedEffect(x32) {
...
                                                                            x32.hour to x32.minute
...
                                                                            .collect { x37 ->
                                                                            x38(
...
                                                                                                                                                            x37.first.toLong(),
...
                                                                                                                                                            x37.second.toLong(),
...
                                                                            state = x32,
...
                                                        } catch (x39: Throwable) {
...
                                                                x39 is kotlinx.coroutines.CancellationException
...
                                                                throw x39
...
                                                                    x39,
```
Imports: import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.SwipeToDismissBox (showroomSwipe) (dsl-screen-kit-android))
DSL:
```
id: showroomSwipe
element: driver
driver: m3
ref: m3.SwipeToDismissBox
props:
  enableDismissFromStartToEnd: 'true'
  enableDismissFromEndToStart: 'false'
  gesturesEnabled: ${state.dismissed == "Settled"}
children:
  - id: showroomSwipeText
    element: Text
    props:
      text: '"Swipe the cup away"'
slots:
  backgroundContent:
    id: showroomSwipeBehind
    element: Text
    props:
      text: '"Removed from the basket"'
events:
  dismiss:
    assign:
      - path: dismissed
        value: ${event.value}
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/schemas/Schemas.kt
        val `value`: Value
...
        /**
         * 
         *
         * Values: START_TO_END, END_TO_START, SETTLED
         */
        @Serializable
        enum class Value(val value: kotlin.String) {
            @SerialName(value = "StartToEnd") START_TO_END("StartToEnd"),
            @SerialName(value = "EndToStart") END_TO_START("EndToStart"),
            @SerialName(value = "Settled") SETTLED("Settled");
        }
...
    internal fun zeroSchema8(): Schema8 = Schema8(`value` = Schema8.Value.START_TO_END)
...
        val `value`: kotlin.Long
...
    internal fun zeroSchema9(): Schema9 = Schema9(`value` = 0L)
...
     * @param `value`
     */
    @Serializable

    data class Schema10 (

        @SerialName(value = "value")
        val `value`: Schemas.Schema11

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): Schema10 =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of Schema10: every required field at the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroSchema10(): Schema10 = Schema10(`value` = Schemas.zeroSchema11())

    /**
     * 
     *
...
    data class Schema11 (
...
            fun fromJson(text: String): Schema11 =
...
     * The zero value of Schema11: every required field at the zero of its
...
    internal fun zeroSchema11(): Schema11 = Schema11(hour = 0L, minute = 0L)
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Showroom.kt
    data class M3SwipeToDismissBoxDismissEvent (

        @SerialName(value = "value")
        val `value`: Value

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): M3SwipeToDismissBoxDismissEvent =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

        /**
         * 
         *
         * Values: START_TO_END, END_TO_START, SETTLED
         */
        @Serializable
        enum class Value(val value: kotlin.String) {
            @SerialName(value = "StartToEnd") START_TO_END("StartToEnd"),
            @SerialName(value = "EndToStart") END_TO_START("EndToStart"),
            @SerialName(value = "Settled") SETTLED("Settled");
        }

    }

    /**
     * The zero value of M3SwipeToDismissBoxDismissEvent: every required field at the zero of
     * its
     * own type, every optional field absent.
     */
    internal fun zeroM3SwipeToDismissBoxDismissEvent(): M3SwipeToDismissBoxDismissEvent =
        M3SwipeToDismissBoxDismissEvent(
        `value` = M3SwipeToDismissBoxDismissEvent.Value.START_TO_END,
    )

    /**
     * 
     *
     * @param `value`
     */
    @Serializable
...
            if (!matchesEnum(value, setOf("StartToEnd", "EndToStart", "Settled"))) {
                failEnum(path, setOf("StartToEnd", "EndToStart", "Settled"), kindOf(value))
            }
            if (value !is JsonPrimitive || !value.isString) {
                fail(path, "string", kindOf(value))
            }
...
            refuseNonFinite(value, path)
            val number = longOf(value) ?: fail(path, "integer", kindOf(value))
        }

        fun check5(value: JsonElement, path: String) {
...
            if (!value.containsKey("value")) {
                fail("$path/value", "required", "absent")
            }
            value["value"]?.let { check6(it, "$path/value") }
            for (key in value.keys) {
                if (key !in setOf("value")) {
                    fail("$path/$key", "no additional property", "present")
                }
            }
        }

        fun check6(value: JsonElement, path: String) {
            if (value !is JsonObject) {
                fail(path, "object", kindOf(value))
            }
...
            value["hour"]?.let { check4(it, "$path/hour") }
            value["minute"]?.let { check4(it, "$path/minute") }
...
        private fun matchesEnum(
            value: JsonElement,
            allowed: kotlin.collections.Set<String>,
        ): Boolean =
            value is JsonPrimitive && value !is JsonNull && value.content in allowed
...
                                    id = "showroomSwipe",
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .skHostAxes(SkHostAxes(fillWidth = true, hugHeight = true)),
                                ) {
                                    val x11: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x8 ->
                                            var error: DslErrorView<Any?>? = null
                                            var event = Schemas.zeroSchema8()
                                            try {
                                                Validators.check1(x8, "event")
                                                event = ktJson
                                                    .decodeFromJsonElement<Schemas.Schema8>(
                                                        x8,
                                                    )
                                            } catch (x9: Throwable) {
                                                if (
                                                    x9 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x9
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x9,
                                                        "Showroom: element showroomSwipe: events.dismiss",
                                                        "seam",
                                                    )
                                                }
                                            }
                                            try {
                                                state = state.copy(dismissed = event.`value`.value)
                                            } catch (x7: Throwable) {
                                                if (
                                                    x7 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x7
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x7,
                                                        "Showroom: element showroomSwipe: events.dismiss",
                                                        "assign dismissed",
                                                    )
                                                }
                                            }
                                        }
                                    androidx.compose.material3.SwipeToDismissBox(
                                        state =
                                            androidx.compose.material3
                                                .rememberSwipeToDismissBoxState(),
                                        enableDismissFromStartToEnd = true,
                                        enableDismissFromEndToStart = false,
                                        gesturesEnabled = (state.dismissed == "Settled"),
                                        backgroundContent = {
                                            Host(id = "showroomSwipeBehind") {
                                                Text(
                                                    text = "Removed from the basket",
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
                                        onDismiss = { x10 ->
                                            x11(
                                                skPayload(
                                                    M3SwipeToDismissBoxDismissEvent(
                                                        `value` =
                                                            M3SwipeToDismissBoxDismissEvent.Value
                                                                .entries
                                                                    .first{ entry ->
                                                                        entry.value == x10.name
                                                                    },
                                                    ),
                                                ),
                                            )
                                        },
                                    ) {
                                        Host(id = "showroomSwipeText") {
                                            Text(
                                                text = "Swipe the cup away",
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
                                    }
                                }
                                Host(
...
                                    val x12 = androidx.compose.material3.carousel
...
                                    val x17: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x14 ->
...
                                            var event = Schemas.zeroSchema9()
...
                                                Validators.check3(x14, "event")
...
                                                    .decodeFromJsonElement<Schemas.Schema9>(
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
                                            } catch (x13: Throwable) {
...
                                                    x13 is kotlinx.coroutines.CancellationException
...
                                                    throw x13
...
                                                        x13,
...
                                    LaunchedEffect(x12) {
                                        snapshotFlow { x12.currentItem }.drop(1).collect { x16 ->
                                            x17(
...
                                                        `value` = x16.toLong(),
...
                                        state = x12,
...
                                    ) { x18 ->
                                        when (x18) {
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
                                                        } catch (x21: Throwable) {
...
                                                                x21 is kotlinx.coroutines.CancellationException
...
                                                                throw x21
...
                                                                    x21,
...
                                                                    val x25 =
...
                                                                    val x31: (JsonElement) -> Unit =
...
                                                                        ) { x28 ->
...
                                                                                    .zeroSchema10()
...
                                                                                Validators.check5(
                                                                                    x28,
...
                                                                                    .decodeFromJsonElement<Schemas.Schema10>(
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
                                                                            } catch (x26: Throwable) {
...
                                                                                    x26 is kotlinx.coroutines.CancellationException
...
                                                                                    throw x26
...
                                                                                            x26,
...
                                                                            } catch (x27: Throwable) {
...
                                                                                    x27 is kotlinx.coroutines.CancellationException
...
                                                                                    throw x27
...
                                                                                            x27,
...
                                                                    LaunchedEffect(x25) {
...
                                                                            x25.hour to x25.minute
...
                                                                            .collect { x30 ->
                                                                            x31(
...
                                                                                                                                                            x30.first.toLong(),
...
                                                                                                                                                            x30.second.toLong(),
...
                                                                            state = x25,
...
                                                                    val x32 =
...
                                                                    val x38: (JsonElement) -> Unit =
...
                                                                        ) { x35 ->
...
                                                                                    .zeroSchema10()
...
                                                                                Validators.check5(
                                                                                    x35,
...
                                                                                    .decodeFromJsonElement<Schemas.Schema10>(
                                                                                        x35,
...
                                                                            } catch (x36: Throwable) {
...
                                                                                    x36 is kotlinx.coroutines.CancellationException
...
                                                                                    throw x36
...
                                                                                            x36,
...
                                                                            } catch (x33: Throwable) {
...
                                                                                    x33 is kotlinx.coroutines.CancellationException
...
                                                                                    throw x33
...
                                                                                            x33,
...
                                                                            } catch (x34: Throwable) {
...
                                                                                    x34 is kotlinx.coroutines.CancellationException
...
                                                                                    throw x34
...
                                                                                            x34,
...
                                                                    LaunchedEffect(x32) {
...
                                                                            x32.hour to x32.minute
...
                                                                            .collect { x37 ->
                                                                            x38(
...
                                                                                                                                                            x37.first.toLong(),
...
                                                                                                                                                            x37.second.toLong(),
...
                                                                            state = x32,
...
                                                        } catch (x39: Throwable) {
...
                                                                x39 is kotlinx.coroutines.CancellationException
...
                                                                throw x39
...
                                                                    x39,
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomPickers.kt
                                                var event = Schemas.zeroSchema9()
...
                                                        .decodeFromJsonElement<Schemas.Schema9>(
...
                                                            var event = Schemas.zeroSchema10()
...
                                                                    .decodeFromJsonElement<Schemas.Schema10>(
```
Imports: import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive
##### driver.m3 (m3.HorizontalCenteredHeroCarousel (showroomHero) (dsl-screen-kit-android))
DSL:
```
id: showroomHero
element: driver
driver: m3
ref: m3.HorizontalCenteredHeroCarousel
props:
  preferredItemWidth: '240'
layout:
  height:
    base:
      unit: '"px"'
      value: '160'
children:
  - id: showroomHeroMug
    element: Image
    props:
      source:
        kind: url
        url: '"https://example.com/mug.png"'
      fit: '"cover"'
  - id: showroomHeroKettle
    element: Image
    props:
      source:
        kind: url
        url: '"https://example.com/kettle.png"'
      fit: '"cover"'
  - id: showroomHeroTeapot
    element: Image
    props:
      source:
        kind: url
        url: '"https://example.com/teapot.png"'
      fit: '"cover"'
slots: {}
events:
  change:
    assign:
      - path: hero
        value: ${event.value}
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/schemas/Schemas.kt
        val `value`: kotlin.Long
...
    internal fun zeroSchema9(): Schema9 = Schema9(`value` = 0L)
...
        val `value`: Schemas.Schema11
...
    internal fun zeroSchema10(): Schema10 = Schema10(`value` = Schemas.zeroSchema11())
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Showroom.kt
import androidx.compose.ui.BiasAlignment
...
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Image
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkCorners
...
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkImage
...
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkSize
...
    data class M3HorizontalCenteredHeroCarouselChangeEvent (

        @SerialName(value = "value")
        val `value`: kotlin.Long

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): M3HorizontalCenteredHeroCarouselChangeEvent =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of M3HorizontalCenteredHeroCarouselChangeEvent: every required field at
     * the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroM3HorizontalCenteredHeroCarouselChangeEvent():
        M3HorizontalCenteredHeroCarouselChangeEvent =
            M3HorizontalCenteredHeroCarouselChangeEvent(
        `value` = 0L,
    )

    /**
     * 
     *
     * @param `value`
     */
    @Serializable
...
            refuseNonFinite(value, path)
            val number = longOf(value) ?: fail(path, "integer", kindOf(value))
        }

        fun check5(value: JsonElement, path: String) {
...
            if (!value.containsKey("value")) {
                fail("$path/value", "required", "absent")
            }
            value["value"]?.let { check6(it, "$path/value") }
            for (key in value.keys) {
                if (key !in setOf("value")) {
                    fail("$path/$key", "no additional property", "present")
                }
            }
        }

        fun check6(value: JsonElement, path: String) {
            if (value !is JsonObject) {
                fail(path, "object", kindOf(value))
            }
...
            value["hour"]?.let { check4(it, "$path/hour") }
            value["minute"]?.let { check4(it, "$path/minute") }
...
                                    id = "showroomHero",
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .skHostAxes(SkHostAxes(fillWidth = true, hugHeight = true)),
                                    look = HostLook(height = SkSize.Px(160f)),
                                ) {
                                    val x12 = androidx.compose.material3.carousel
                                        .rememberCarouselState(
                                            itemCount = { 3 },
                                        )
                                    val x17: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x14 ->
                                            var error: DslErrorView<Any?>? = null
                                            var event = Schemas.zeroSchema9()
                                            try {
                                                Validators.check3(x14, "event")
                                                event = ktJson
                                                    .decodeFromJsonElement<Schemas.Schema9>(
                                                        x14,
                                                    )
                                            } catch (x15: Throwable) {
                                                if (
                                                    x15 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x15
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x15,
                                                        "Showroom: element showroomHero: events.change",
                                                        "seam",
                                                    )
                                                }
                                            }
                                            try {
                                                state = state.copy(hero = event.`value`)
                                            } catch (x13: Throwable) {
                                                if (
                                                    x13 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x13
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x13,
                                                        "Showroom: element showroomHero: events.change",
                                                        "assign hero",
                                                    )
                                                }
                                            }
                                        }
                                    LaunchedEffect(x12) {
                                        snapshotFlow { x12.currentItem }.drop(1).collect { x16 ->
                                            x17(
                                                skPayload(
                                                    M3HorizontalCenteredHeroCarouselChangeEvent(
                                                        `value` = x16.toLong(),
                                                    ),
                                                ),
                                            )
                                        }
                                    }
                                    androidx.compose.material3.carousel
                                        .HorizontalCenteredHeroCarousel(
                                        state = x12,
                                        preferredItemWidth = 240f.dp,
                                    ) { x18 ->
                                        when (x18) {
                                            0 -> {
                                                Host(id = "showroomHeroMug") {
                                                    Image(
                                                        source = SkImage.Url(
                                                            "https://example.com/mug.png",
                                                        ),
                                                        errorSource = null,
                                                        fit = "cover",
                                                        alignment = BiasAlignment(0f, 0f),
                                                        fadeInDuration = 0f,
                                                        cached = false,
                                                        radius = SkCorners(0f, 0f, 0f, 0f),
                                                        aspectRatio = null,
                                                    )
                                                }
                                            }
                                            1 -> {
                                                Host(id = "showroomHeroKettle") {
                                                    Image(
                                                        source = SkImage.Url(
                                                            "https://example.com/kettle.png",
                                                        ),
                                                        errorSource = null,
                                                        fit = "cover",
                                                        alignment = BiasAlignment(0f, 0f),
                                                        fadeInDuration = 0f,
                                                        cached = false,
                                                        radius = SkCorners(0f, 0f, 0f, 0f),
                                                        aspectRatio = null,
                                                    )
                                                }
                                            }
                                            2 -> {
                                                Host(id = "showroomHeroTeapot") {
                                                    Image(
                                                        source = SkImage.Url(
                                                            "https://example.com/teapot.png",
                                                        ),
                                                        errorSource = null,
                                                        fit = "cover",
                                                        alignment = BiasAlignment(0f, 0f),
                                                        fadeInDuration = 0f,
                                                        cached = false,
                                                        radius = SkCorners(0f, 0f, 0f, 0f),
                                                        aspectRatio = null,
                                                    )
                                                }
                                            }
                                        }
                                    }
                                }
                                Host(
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
                                                        } catch (x21: Throwable) {
...
                                                                x21 is kotlinx.coroutines.CancellationException
...
                                                                throw x21
...
                                                                    x21,
...
                                                                    val x25 =
...
                                                                    val x31: (JsonElement) -> Unit =
...
                                                                        ) { x28 ->
...
                                                                                    .zeroSchema10()
...
                                                                                Validators.check5(
                                                                                    x28,
...
                                                                                    .decodeFromJsonElement<Schemas.Schema10>(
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
                                                                            } catch (x26: Throwable) {
...
                                                                                    x26 is kotlinx.coroutines.CancellationException
...
                                                                                    throw x26
...
                                                                                            x26,
...
                                                                            } catch (x27: Throwable) {
...
                                                                                    x27 is kotlinx.coroutines.CancellationException
...
                                                                                    throw x27
...
                                                                                            x27,
...
                                                                    LaunchedEffect(x25) {
...
                                                                            x25.hour to x25.minute
...
                                                                            .collect { x30 ->
                                                                            x31(
...
                                                                                                                                                            x30.first.toLong(),
...
                                                                                                                                                            x30.second.toLong(),
...
                                                                            state = x25,
...
                                                                    val x32 =
...
                                                                    val x38: (JsonElement) -> Unit =
...
                                                                        ) { x35 ->
...
                                                                                    .zeroSchema10()
...
                                                                                Validators.check5(
                                                                                    x35,
...
                                                                                    .decodeFromJsonElement<Schemas.Schema10>(
                                                                                        x35,
...
                                                                            } catch (x36: Throwable) {
...
                                                                                    x36 is kotlinx.coroutines.CancellationException
...
                                                                                    throw x36
...
                                                                                            x36,
...
                                                                            } catch (x33: Throwable) {
...
                                                                                    x33 is kotlinx.coroutines.CancellationException
...
                                                                                    throw x33
...
                                                                                            x33,
...
                                                                            } catch (x34: Throwable) {
...
                                                                                    x34 is kotlinx.coroutines.CancellationException
...
                                                                                    throw x34
...
                                                                                            x34,
...
                                                                    LaunchedEffect(x32) {
...
                                                                            x32.hour to x32.minute
...
                                                                            .collect { x37 ->
                                                                            x38(
...
                                                                                                                                                            x37.first.toLong(),
...
                                                                                                                                                            x37.second.toLong(),
...
                                                                            state = x32,
...
                                                        } catch (x39: Throwable) {
...
                                                                x39 is kotlinx.coroutines.CancellationException
...
                                                                throw x39
...
                                                                    x39,
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomPickers.kt
                                                var event = Schemas.zeroSchema9()
...
                                                        .decodeFromJsonElement<Schemas.Schema9>(
...
                                                            var event = Schemas.zeroSchema10()
...
                                                                    .decodeFromJsonElement<Schemas.Schema10>(
```
Imports: import androidx.compose.ui.BiasAlignment; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Image; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkCorners; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkImage; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkSize; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.HostLook; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonObject
##### driver.m3 (m3.IconButton (showroomTopBarBack) (dsl-screen-kit-android))
DSL:
```
id: showroomTopBarBack
element: driver
driver: m3
ref: m3.IconButton
props: {}
children:
  - id: showroomTopBarBackIcon
    element: Icon
    props:
      icon:
        icon:
          set: '"material"'
          name: '"arrow_back"'
slots: {}
events:
  click:
    routes:
      - target:
          kind: back
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Showroom.kt
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.LocalNavigation
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.LocalNavigationOwner
...
        val navigation = LocalNavigation.current
        val navigationOwner = LocalNavigationOwner.current
...
                                navigationIcon = {
                                    Host(id = "showroomTopBarBack") {
                                        androidx.compose.material3.IconButton(
                                            onClick = latestEvent(scope) {
                                                var error: DslErrorView<Any?>? = null
                                                try {
                                                    navigation.back(null, navigationOwner)
                                                } catch (x1: Throwable) {
                                                    if (
                                                        x1 is kotlinx.coroutines.CancellationException
                                                    ) {
                                                        throw x1
                                                    }
                                                    if (error == null) {
                                                        error = catchError(
                                                            x1,
                                                            "Showroom: element showroomTopBarBack: events.click",
                                                            "route 0",
                                                        )
                                                    }
                                                }
                                            },
                                        ) {
                                            Host(id = "showroomTopBarBackIcon") {
                                                Icon(
                                                    icon = SkIconStyle(
                                                        SkIconRef("material", "arrow_back"),
                                                        24f,
                                                        null,
                                                    ),
                                                    iconColor = parseColor(colors.primaryText),
                                                )
                                            }
                                        }
                                    }
                                },
...
                ) { x2 ->
                    androidx.compose.foundation.layout.Box(modifier = Modifier.padding(x2)) {
...
                                            } catch (x3: Throwable) {
...
                                                    x3 is kotlinx.coroutines.CancellationException
...
                                                    throw x3
...
                                                        x3,
...
                                                    } catch (x4: Throwable) {
...
                                                            x4 is kotlinx.coroutines.CancellationException
...
                                                            throw x4
...
                                                                x4,
...
                                                    } catch (x5: Throwable) {
...
                                                            x5 is kotlinx.coroutines.CancellationException
...
                                                            throw x5
...
                                                                x5,
...
                                            } catch (x6: Throwable) {
...
                                                    x6 is kotlinx.coroutines.CancellationException
...
                                                    throw x6
...
                                                        x6,
...
                                    val x11: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x8 ->
...
                                                Validators.check1(x8, "event")
...
                                                        x8,
...
                                            } catch (x9: Throwable) {
...
                                                    x9 is kotlinx.coroutines.CancellationException
...
                                                    throw x9
...
                                                        x9,
...
                                            } catch (x7: Throwable) {
...
                                                    x7 is kotlinx.coroutines.CancellationException
...
                                                    throw x7
...
                                                        x7,
...
                                        onDismiss = { x10 ->
                                            x11(
...
                                                                        entry.value == x10.name
...
                                    val x12 = androidx.compose.material3.carousel
...
                                    val x17: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x14 ->
...
                                                Validators.check3(x14, "event")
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
                                            } catch (x13: Throwable) {
...
                                                    x13 is kotlinx.coroutines.CancellationException
...
                                                    throw x13
...
                                                        x13,
...
                                    LaunchedEffect(x12) {
                                        snapshotFlow { x12.currentItem }.drop(1).collect { x16 ->
                                            x17(
...
                                                        `value` = x16.toLong(),
...
                                        state = x12,
...
                                    ) { x18 ->
                                        when (x18) {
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
                                                        } catch (x21: Throwable) {
...
                                                                x21 is kotlinx.coroutines.CancellationException
...
                                                                throw x21
...
                                                                    x21,
...
                                                                    val x25 =
...
                                                                    val x31: (JsonElement) -> Unit =
...
                                                                        ) { x28 ->
...
                                                                                    x28,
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
                                                                            } catch (x26: Throwable) {
...
                                                                                    x26 is kotlinx.coroutines.CancellationException
...
                                                                                    throw x26
...
                                                                                            x26,
...
                                                                            } catch (x27: Throwable) {
...
                                                                                    x27 is kotlinx.coroutines.CancellationException
...
                                                                                    throw x27
...
                                                                                            x27,
...
                                                                    LaunchedEffect(x25) {
...
                                                                            x25.hour to x25.minute
...
                                                                            .collect { x30 ->
                                                                            x31(
...
                                                                                                                                                            x30.first.toLong(),
...
                                                                                                                                                            x30.second.toLong(),
...
                                                                            state = x25,
...
                                                                    val x32 =
...
                                                                    val x38: (JsonElement) -> Unit =
...
                                                                        ) { x35 ->
...
                                                                                    x35,
...
                                                                                        x35,
...
                                                                            } catch (x36: Throwable) {
...
                                                                                    x36 is kotlinx.coroutines.CancellationException
...
                                                                                    throw x36
...
                                                                                            x36,
...
                                                                            } catch (x33: Throwable) {
...
                                                                                    x33 is kotlinx.coroutines.CancellationException
...
                                                                                    throw x33
...
                                                                                            x33,
...
                                                                            } catch (x34: Throwable) {
...
                                                                                    x34 is kotlinx.coroutines.CancellationException
...
                                                                                    throw x34
...
                                                                                            x34,
...
                                                                    LaunchedEffect(x32) {
...
                                                                            x32.hour to x32.minute
...
                                                                            .collect { x37 ->
                                                                            x38(
...
                                                                                                                                                            x37.first.toLong(),
...
                                                                                                                                                            x37.second.toLong(),
...
                                                                            state = x32,
...
                                                        } catch (x39: Throwable) {
...
                                                                x39 is kotlinx.coroutines.CancellationException
...
                                                                throw x39
...
                                                                    x39,
```
Imports: import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.LocalNavigation; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.LocalNavigationOwner; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.ToggleButton (buttonsBold) (dsl-screen-kit-android))
DSL:
```
id: buttonsBold
element: driver
driver: m3
ref: m3.ToggleButton
props:
  checked: ${state.bold}
children:
  - id: buttonsBoldLabel
    element: Text
    props:
      text: '"Bold"'
slots:
  icon:
    id: buttonsBoldIcon
    element: Icon
    props:
      icon:
        icon:
          set: '"material"'
          name: '"format_bold"'
events:
  change:
    assign:
      - path: bold
        value: ${event.value}
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/elements/Icons.kt
private val glyphMaterialFormatBold: ImageVector by lazy {
    skGlyph(
        24f,
        24f,
        SkGlyphPath("M15.6 10.79c.97-.67 1.65-1.77 1.65-2.79 0-2.26-1.75-4-4-4H7v14h7.04c2.09" +
            " 0 3.71-1.7 3.71-3.79 0-1.52-.86-2.82-2.15-3.42M10 6.5h3c.83 0 <version> 1." +
            "5 1.5s-.67 1.5-1.5 1.5h-3zm3.5 9H10v-3h3.5c.83 0 <version> 1.5 1.5s-.67 1.5" +
            "-1.5 1.5"),
    )
}
...
        "material:format_bold" -> glyphMaterialFormatBold
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomButtons.kt
    data class M3ToggleButtonChangeEvent (

        @SerialName(value = "value")
        val `value`: kotlin.Boolean

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): M3ToggleButtonChangeEvent =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of M3ToggleButtonChangeEvent: every required field at the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroM3ToggleButtonChangeEvent(): M3ToggleButtonChangeEvent =
        M3ToggleButtonChangeEvent(
        `value` = false,
    )

    /**
     * 
     *
     * @param `value`
     */
    @Serializable
...
                                id = "buttonsBold",
...
                                                    "ShowroomButtons: element buttonsBold: events.change",
...
                                            state = state.copy(bold = event.`value`)
...
                                                    "ShowroomButtons: element buttonsBold: events.change",
                                                    "assign bold",
...
                                androidx.compose.material3.ToggleButton(
                                    checked = state.bold,
                                    icon = {
                                        Host(id = "buttonsBoldIcon") {
                                            Icon(
                                                icon = SkIconStyle(
                                                    SkIconRef("material", "format_bold"),
                                                    24f,
                                                    null,
                                                ),
                                                iconColor = parseColor(colors.primaryText),
                                            )
                                        }
                                    },
...
                                        x5(skPayload(M3ToggleButtonChangeEvent(`value` = x4)))
...
                                    Host(id = "buttonsBoldLabel") {
...
                                            text = "Bold",
...
                                id = "buttonsItalic",
...
                                                    "ShowroomButtons: element buttonsItalic: events.change",
...
                                            state = state.copy(italic = event.`value`)
...
                                                    "ShowroomButtons: element buttonsItalic: events.change",
                                                    "assign italic",
...
                                androidx.compose.material3.ElevatedToggleButton(
                                    checked = state.italic,
                                    enabled = state.bold,
...
                                                M3ElevatedToggleButtonChangeEvent(`value` = x9),
...
                                    Host(id = "buttonsItalicLabel") {
...
                                            text = "Italic",
...
                                id = "buttonsUnderline",
...
                                                    "ShowroomButtons: element buttonsUnderline: events.change",
...
                                            state = state.copy(underline = event.`value`)
...
                                                    "ShowroomButtons: element buttonsUnderline: events.change",
                                                    "assign underline",
                                                )
                                            }
                                        }
                                    }
                                androidx.compose.material3.FilledTonalToggleButton(
                                    checked = state.underline,
                                    onCheckedChange = { x14 ->
                                        x15(
                                            skPayload(
                                                M3FilledTonalToggleButtonChangeEvent(`value` = x14),
                                            ),
                                        )
                                    },
                                ) {
                                    Host(id = "buttonsUnderlineLabel") {
                                        Text(
                                            text = "Underline",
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
                                }
                            }
                            Host(
                                id = "buttonsStrike",
                                modifier = Modifier
                                    .skHostAxes(SkHostAxes(hugWidth = true)),
                            ) {
                                val x20: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x17 ->
                                        var error: DslErrorView<Any?>? = null
                                        var event = Schemas.zeroSchema3()
                                        try {
                                            Validators.check1(x17, "event")
                                            event =
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x17)
                                        } catch (x18: Throwable) {
                                            if (x18 is kotlinx.coroutines.CancellationException) {
                                                throw x18
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x18,
...
                                                    "seam",
                                                )
                                            }
                                        }
                                        try {
                                            state = state.copy(strike = event.`value`)
                                        } catch (x16: Throwable) {
                                            if (x16 is kotlinx.coroutines.CancellationException) {
                                                throw x16
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x16,
                                                    "ShowroomButtons: element buttonsStrike: events.change",
...
                                    onCheckedChange = { x19 ->
                                        x20(
...
                                                M3OutlinedToggleButtonChangeEvent(`value` = x19),
...
                                            } catch (x21: Throwable) {
...
                                                    x21 is kotlinx.coroutines.CancellationException
...
                                                    throw x21
...
                                                        x21,
...
                                    val x26: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x23 ->
...
                                                Validators.check1(x23, "event")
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
                                            } catch (x22: Throwable) {
...
                                                    x22 is kotlinx.coroutines.CancellationException
...
                                                    throw x22
...
                                                        x22,
...
                                        onCheckedChange = { x25 ->
                                            x26(
...
                                                        `value` = x25,
...
                                        } catch (x27: Throwable) {
                                            if (x27 is kotlinx.coroutines.CancellationException) {
                                                throw x27
...
                                                    x27,
...
                                        } catch (x28: Throwable) {
                                            if (x28 is kotlinx.coroutines.CancellationException) {
                                                throw x28
...
                                                    x28,
...
                                        } catch (x29: Throwable) {
                                            if (x29 is kotlinx.coroutines.CancellationException) {
                                                throw x29
...
                                                    x29,
...
                                        } catch (x30: Throwable) {
                                            if (x30 is kotlinx.coroutines.CancellationException) {
                                                throw x30
...
                                                    x30,
...
                                            val x35: (JsonElement) -> Unit =
                                                latestPayloadEvent(scope) { x32 ->
...
                                                        Validators.check1(x32, "event")
...
                                                                x32,
...
                                                    } catch (x33: Throwable) {
...
                                                            x33 is kotlinx.coroutines.CancellationException
...
                                                            throw x33
...
                                                                x33,
...
                                                    } catch (x31: Throwable) {
...
                                                            x31 is kotlinx.coroutines.CancellationException
...
                                                            throw x31
...
                                                                x31,
...
                                                onCheckedChange = { x34 ->
                                                    x35(
...
                                                                `value` = x34,
...
                                                } catch (x36: Throwable) {
...
                                                        x36 is kotlinx.coroutines.CancellationException
...
                                                        throw x36
...
                                                            x36,
...
                                                } catch (x37: Throwable) {
...
                                                        x37 is kotlinx.coroutines.CancellationException
...
                                                        throw x37
...
                                                            x37,
...
                                                } catch (x38: Throwable) {
...
                                                        x38 is kotlinx.coroutines.CancellationException
...
                                                        throw x38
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
                                } catch (x40: Throwable) {
                                    if (x40 is kotlinx.coroutines.CancellationException) {
                                        throw x40
...
                                            x40,
...
                                } catch (x41: Throwable) {
                                    if (x41 is kotlinx.coroutines.CancellationException) {
                                        throw x41
...
                                            x41,
...
                        val x46: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x43 ->
...
                                    Validators.check1(x43, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x43)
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
                                x46(skPayload(M3CheckableListItemChangeEvent(`value` = x45)))
...
                                } catch (x47: Throwable) {
                                    if (x47 is kotlinx.coroutines.CancellationException) {
                                        throw x47
...
                                            x47,
...
                                        } catch (x48: Throwable) {
                                            if (x48 is kotlinx.coroutines.CancellationException) {
                                                throw x48
...
                                                    x48,
...
                                        } catch (x49: Throwable) {
                                            if (x49 is kotlinx.coroutines.CancellationException) {
                                                throw x49
...
                                                    x49,
```
Imports: import androidx.compose.ui.graphics.vector.ImageVector; import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.ElevatedToggleButton (buttonsItalic) (dsl-screen-kit-android))
DSL:
```
id: buttonsItalic
element: driver
driver: m3
ref: m3.ElevatedToggleButton
props:
  checked: ${state.italic}
  enabled: ${state.bold}
children:
  - id: buttonsItalicLabel
    element: Text
    props:
      text: '"Italic"'
slots: {}
events:
  change:
    assign:
      - path: italic
        value: ${event.value}
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomButtons.kt
    data class M3ElevatedToggleButtonChangeEvent (

        @SerialName(value = "value")
        val `value`: kotlin.Boolean

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): M3ElevatedToggleButtonChangeEvent =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of M3ElevatedToggleButtonChangeEvent: every required field at the zero of
     * its
     * own type, every optional field absent.
     */
    internal fun zeroM3ElevatedToggleButtonChangeEvent(): M3ElevatedToggleButtonChangeEvent =
        M3ElevatedToggleButtonChangeEvent(
        `value` = false,
    )

    /**
     * 
     *
     * @param `value`
     */
    @Serializable
...
                                id = "buttonsItalic",
...
                                                    "ShowroomButtons: element buttonsItalic: events.change",
...
                                            state = state.copy(italic = event.`value`)
...
                                                    "ShowroomButtons: element buttonsItalic: events.change",
                                                    "assign italic",
...
                                androidx.compose.material3.ElevatedToggleButton(
                                    checked = state.italic,
                                    enabled = state.bold,
...
                                                M3ElevatedToggleButtonChangeEvent(`value` = x9),
...
                                    Host(id = "buttonsItalicLabel") {
...
                                            text = "Italic",
...
                                id = "buttonsUnderline",
...
                                                    "ShowroomButtons: element buttonsUnderline: events.change",
...
                                            state = state.copy(underline = event.`value`)
...
                                                    "ShowroomButtons: element buttonsUnderline: events.change",
                                                    "assign underline",
                                                )
                                            }
                                        }
                                    }
                                androidx.compose.material3.FilledTonalToggleButton(
                                    checked = state.underline,
                                    onCheckedChange = { x14 ->
                                        x15(
                                            skPayload(
                                                M3FilledTonalToggleButtonChangeEvent(`value` = x14),
                                            ),
                                        )
                                    },
                                ) {
                                    Host(id = "buttonsUnderlineLabel") {
                                        Text(
                                            text = "Underline",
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
                                }
                            }
                            Host(
                                id = "buttonsStrike",
                                modifier = Modifier
                                    .skHostAxes(SkHostAxes(hugWidth = true)),
                            ) {
                                val x20: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x17 ->
                                        var error: DslErrorView<Any?>? = null
                                        var event = Schemas.zeroSchema3()
                                        try {
                                            Validators.check1(x17, "event")
                                            event =
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x17)
                                        } catch (x18: Throwable) {
                                            if (x18 is kotlinx.coroutines.CancellationException) {
                                                throw x18
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x18,
...
                                                    "seam",
                                                )
                                            }
                                        }
                                        try {
                                            state = state.copy(strike = event.`value`)
                                        } catch (x16: Throwable) {
                                            if (x16 is kotlinx.coroutines.CancellationException) {
                                                throw x16
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x16,
                                                    "ShowroomButtons: element buttonsStrike: events.change",
...
                                    onCheckedChange = { x19 ->
                                        x20(
...
                                                M3OutlinedToggleButtonChangeEvent(`value` = x19),
...
                                            } catch (x21: Throwable) {
...
                                                    x21 is kotlinx.coroutines.CancellationException
...
                                                    throw x21
...
                                                        x21,
...
                                    val x26: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x23 ->
...
                                                Validators.check1(x23, "event")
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
                                            } catch (x22: Throwable) {
...
                                                    x22 is kotlinx.coroutines.CancellationException
...
                                                    throw x22
...
                                                        x22,
...
                                        onCheckedChange = { x25 ->
                                            x26(
...
                                                        `value` = x25,
...
                                        } catch (x27: Throwable) {
                                            if (x27 is kotlinx.coroutines.CancellationException) {
                                                throw x27
...
                                                    x27,
...
                                        } catch (x28: Throwable) {
                                            if (x28 is kotlinx.coroutines.CancellationException) {
                                                throw x28
...
                                                    x28,
...
                                        } catch (x29: Throwable) {
                                            if (x29 is kotlinx.coroutines.CancellationException) {
                                                throw x29
...
                                                    x29,
...
                                        } catch (x30: Throwable) {
                                            if (x30 is kotlinx.coroutines.CancellationException) {
                                                throw x30
...
                                                    x30,
...
                                            val x35: (JsonElement) -> Unit =
                                                latestPayloadEvent(scope) { x32 ->
...
                                                        Validators.check1(x32, "event")
...
                                                                x32,
...
                                                    } catch (x33: Throwable) {
...
                                                            x33 is kotlinx.coroutines.CancellationException
...
                                                            throw x33
...
                                                                x33,
...
                                                    } catch (x31: Throwable) {
...
                                                            x31 is kotlinx.coroutines.CancellationException
...
                                                            throw x31
...
                                                                x31,
...
                                                onCheckedChange = { x34 ->
                                                    x35(
...
                                                                `value` = x34,
...
                                                } catch (x36: Throwable) {
...
                                                        x36 is kotlinx.coroutines.CancellationException
...
                                                        throw x36
...
                                                            x36,
...
                                                } catch (x37: Throwable) {
...
                                                        x37 is kotlinx.coroutines.CancellationException
...
                                                        throw x37
...
                                                            x37,
...
                                                } catch (x38: Throwable) {
...
                                                        x38 is kotlinx.coroutines.CancellationException
...
                                                        throw x38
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
                                } catch (x40: Throwable) {
                                    if (x40 is kotlinx.coroutines.CancellationException) {
                                        throw x40
...
                                            x40,
...
                                } catch (x41: Throwable) {
                                    if (x41 is kotlinx.coroutines.CancellationException) {
                                        throw x41
...
                                            x41,
...
                        val x46: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x43 ->
...
                                    Validators.check1(x43, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x43)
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
                                x46(skPayload(M3CheckableListItemChangeEvent(`value` = x45)))
...
                                } catch (x47: Throwable) {
                                    if (x47 is kotlinx.coroutines.CancellationException) {
                                        throw x47
...
                                            x47,
...
                                        } catch (x48: Throwable) {
                                            if (x48 is kotlinx.coroutines.CancellationException) {
                                                throw x48
...
                                                    x48,
...
                                        } catch (x49: Throwable) {
                                            if (x49 is kotlinx.coroutines.CancellationException) {
                                                throw x49
...
                                                    x49,
```
Imports: import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.FilledTonalToggleButton (buttonsUnderline) (dsl-screen-kit-android))
DSL:
```
id: buttonsUnderline
element: driver
driver: m3
ref: m3.FilledTonalToggleButton
props:
  checked: ${state.underline}
children:
  - id: buttonsUnderlineLabel
    element: Text
    props:
      text: '"Underline"'
slots: {}
events:
  change:
    assign:
      - path: underline
        value: ${event.value}
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomButtons.kt
    data class M3FilledTonalToggleButtonChangeEvent (

        @SerialName(value = "value")
        val `value`: kotlin.Boolean

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): M3FilledTonalToggleButtonChangeEvent =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of M3FilledTonalToggleButtonChangeEvent: every required field at the zero
     * of its
     * own type, every optional field absent.
     */
    internal fun zeroM3FilledTonalToggleButtonChangeEvent(): M3FilledTonalToggleButtonChangeEvent =
        M3FilledTonalToggleButtonChangeEvent(
        `value` = false,
    )

    /**
     * 
     *
     * @param `value`
     */
    @Serializable
...
                                id = "buttonsUnderline",
...
                                                    "ShowroomButtons: element buttonsUnderline: events.change",
...
                                            state = state.copy(underline = event.`value`)
...
                                                    "ShowroomButtons: element buttonsUnderline: events.change",
                                                    "assign underline",
                                                )
                                            }
                                        }
                                    }
                                androidx.compose.material3.FilledTonalToggleButton(
                                    checked = state.underline,
                                    onCheckedChange = { x14 ->
                                        x15(
                                            skPayload(
                                                M3FilledTonalToggleButtonChangeEvent(`value` = x14),
                                            ),
                                        )
                                    },
                                ) {
                                    Host(id = "buttonsUnderlineLabel") {
                                        Text(
                                            text = "Underline",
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
                                }
                            }
                            Host(
                                id = "buttonsStrike",
                                modifier = Modifier
                                    .skHostAxes(SkHostAxes(hugWidth = true)),
                            ) {
                                val x20: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x17 ->
                                        var error: DslErrorView<Any?>? = null
                                        var event = Schemas.zeroSchema3()
                                        try {
                                            Validators.check1(x17, "event")
                                            event =
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x17)
                                        } catch (x18: Throwable) {
                                            if (x18 is kotlinx.coroutines.CancellationException) {
                                                throw x18
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x18,
...
                                                    "seam",
                                                )
                                            }
                                        }
                                        try {
                                            state = state.copy(strike = event.`value`)
                                        } catch (x16: Throwable) {
                                            if (x16 is kotlinx.coroutines.CancellationException) {
                                                throw x16
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x16,
                                                    "ShowroomButtons: element buttonsStrike: events.change",
...
                                    onCheckedChange = { x19 ->
                                        x20(
...
                                                M3OutlinedToggleButtonChangeEvent(`value` = x19),
...
                                            } catch (x21: Throwable) {
...
                                                    x21 is kotlinx.coroutines.CancellationException
...
                                                    throw x21
...
                                                        x21,
...
                                    val x26: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x23 ->
...
                                                Validators.check1(x23, "event")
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
                                            } catch (x22: Throwable) {
...
                                                    x22 is kotlinx.coroutines.CancellationException
...
                                                    throw x22
...
                                                        x22,
...
                                        onCheckedChange = { x25 ->
                                            x26(
...
                                                        `value` = x25,
...
                                        } catch (x27: Throwable) {
                                            if (x27 is kotlinx.coroutines.CancellationException) {
                                                throw x27
...
                                                    x27,
...
                                        } catch (x28: Throwable) {
                                            if (x28 is kotlinx.coroutines.CancellationException) {
                                                throw x28
...
                                                    x28,
...
                                        } catch (x29: Throwable) {
                                            if (x29 is kotlinx.coroutines.CancellationException) {
                                                throw x29
...
                                                    x29,
...
                                        } catch (x30: Throwable) {
                                            if (x30 is kotlinx.coroutines.CancellationException) {
                                                throw x30
...
                                                    x30,
...
                                            val x35: (JsonElement) -> Unit =
                                                latestPayloadEvent(scope) { x32 ->
...
                                                        Validators.check1(x32, "event")
...
                                                                x32,
...
                                                    } catch (x33: Throwable) {
...
                                                            x33 is kotlinx.coroutines.CancellationException
...
                                                            throw x33
...
                                                                x33,
...
                                                    } catch (x31: Throwable) {
...
                                                            x31 is kotlinx.coroutines.CancellationException
...
                                                            throw x31
...
                                                                x31,
...
                                                onCheckedChange = { x34 ->
                                                    x35(
...
                                                                `value` = x34,
...
                                                } catch (x36: Throwable) {
...
                                                        x36 is kotlinx.coroutines.CancellationException
...
                                                        throw x36
...
                                                            x36,
...
                                                } catch (x37: Throwable) {
...
                                                        x37 is kotlinx.coroutines.CancellationException
...
                                                        throw x37
...
                                                            x37,
...
                                                } catch (x38: Throwable) {
...
                                                        x38 is kotlinx.coroutines.CancellationException
...
                                                        throw x38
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
                                } catch (x40: Throwable) {
                                    if (x40 is kotlinx.coroutines.CancellationException) {
                                        throw x40
...
                                            x40,
...
                                } catch (x41: Throwable) {
                                    if (x41 is kotlinx.coroutines.CancellationException) {
                                        throw x41
...
                                            x41,
...
                        val x46: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x43 ->
...
                                    Validators.check1(x43, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x43)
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
                                x46(skPayload(M3CheckableListItemChangeEvent(`value` = x45)))
...
                                } catch (x47: Throwable) {
                                    if (x47 is kotlinx.coroutines.CancellationException) {
                                        throw x47
...
                                            x47,
...
                                        } catch (x48: Throwable) {
                                            if (x48 is kotlinx.coroutines.CancellationException) {
                                                throw x48
...
                                                    x48,
...
                                        } catch (x49: Throwable) {
                                            if (x49 is kotlinx.coroutines.CancellationException) {
                                                throw x49
...
                                                    x49,
```
Imports: import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.OutlinedToggleButton (buttonsStrike) (dsl-screen-kit-android))
DSL:
```
id: buttonsStrike
element: driver
driver: m3
ref: m3.OutlinedToggleButton
props:
  checked: ${state.strike}
children:
  - id: buttonsStrikeLabel
    element: Text
    props:
      text: '"Strike"'
slots: {}
events:
  change:
    assign:
      - path: strike
        value: ${event.value}
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomButtons.kt
    data class M3OutlinedToggleButtonChangeEvent (

        @SerialName(value = "value")
        val `value`: kotlin.Boolean

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): M3OutlinedToggleButtonChangeEvent =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of M3OutlinedToggleButtonChangeEvent: every required field at the zero of
     * its
     * own type, every optional field absent.
     */
    internal fun zeroM3OutlinedToggleButtonChangeEvent(): M3OutlinedToggleButtonChangeEvent =
        M3OutlinedToggleButtonChangeEvent(
        `value` = false,
    )

    /**
     * 
     *
     * @param `value`
     */
    @Serializable
...
                            Host(
                                id = "buttonsStrike",
                                modifier = Modifier
                                    .skHostAxes(SkHostAxes(hugWidth = true)),
                            ) {
                                val x20: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x17 ->
                                        var error: DslErrorView<Any?>? = null
                                        var event = Schemas.zeroSchema3()
                                        try {
                                            Validators.check1(x17, "event")
                                            event =
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x17)
                                        } catch (x18: Throwable) {
                                            if (x18 is kotlinx.coroutines.CancellationException) {
                                                throw x18
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x18,
                                                    "ShowroomButtons: element buttonsStrike: events.change",
                                                    "seam",
                                                )
                                            }
                                        }
                                        try {
                                            state = state.copy(strike = event.`value`)
                                        } catch (x16: Throwable) {
                                            if (x16 is kotlinx.coroutines.CancellationException) {
                                                throw x16
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x16,
                                                    "ShowroomButtons: element buttonsStrike: events.change",
                                                    "assign strike",
                                                )
                                            }
                                        }
                                    }
                                androidx.compose.material3.OutlinedToggleButton(
                                    checked = state.strike,
                                    onCheckedChange = { x19 ->
                                        x20(
                                            skPayload(
                                                M3OutlinedToggleButtonChangeEvent(`value` = x19),
                                            ),
                                        )
                                    },
                                ) {
                                    Host(id = "buttonsStrikeLabel") {
                                        Text(
                                            text = "Strike",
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
                                }
                            }
...
                                            } catch (x21: Throwable) {
...
                                                    x21 is kotlinx.coroutines.CancellationException
...
                                                    throw x21
...
                                                        x21,
...
                                    val x26: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x23 ->
...
                                                Validators.check1(x23, "event")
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
                                            } catch (x22: Throwable) {
...
                                                    x22 is kotlinx.coroutines.CancellationException
...
                                                    throw x22
...
                                                        x22,
...
                                        onCheckedChange = { x25 ->
                                            x26(
...
                                                        `value` = x25,
...
                                        } catch (x27: Throwable) {
                                            if (x27 is kotlinx.coroutines.CancellationException) {
                                                throw x27
...
                                                    x27,
...
                                        } catch (x28: Throwable) {
                                            if (x28 is kotlinx.coroutines.CancellationException) {
                                                throw x28
...
                                                    x28,
...
                                        } catch (x29: Throwable) {
                                            if (x29 is kotlinx.coroutines.CancellationException) {
                                                throw x29
...
                                                    x29,
...
                                        } catch (x30: Throwable) {
                                            if (x30 is kotlinx.coroutines.CancellationException) {
                                                throw x30
...
                                                    x30,
...
                                            val x35: (JsonElement) -> Unit =
                                                latestPayloadEvent(scope) { x32 ->
...
                                                        Validators.check1(x32, "event")
...
                                                                x32,
...
                                                    } catch (x33: Throwable) {
...
                                                            x33 is kotlinx.coroutines.CancellationException
...
                                                            throw x33
...
                                                                x33,
...
                                                    } catch (x31: Throwable) {
...
                                                            x31 is kotlinx.coroutines.CancellationException
...
                                                            throw x31
...
                                                                x31,
...
                                                onCheckedChange = { x34 ->
                                                    x35(
...
                                                                `value` = x34,
...
                                                } catch (x36: Throwable) {
...
                                                        x36 is kotlinx.coroutines.CancellationException
...
                                                        throw x36
...
                                                            x36,
...
                                                } catch (x37: Throwable) {
...
                                                        x37 is kotlinx.coroutines.CancellationException
...
                                                        throw x37
...
                                                            x37,
...
                                                } catch (x38: Throwable) {
...
                                                        x38 is kotlinx.coroutines.CancellationException
...
                                                        throw x38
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
                                } catch (x40: Throwable) {
                                    if (x40 is kotlinx.coroutines.CancellationException) {
                                        throw x40
...
                                            x40,
...
                                } catch (x41: Throwable) {
                                    if (x41 is kotlinx.coroutines.CancellationException) {
                                        throw x41
...
                                            x41,
...
                        val x46: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x43 ->
...
                                    Validators.check1(x43, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x43)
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
                                x46(skPayload(M3CheckableListItemChangeEvent(`value` = x45)))
...
                                } catch (x47: Throwable) {
                                    if (x47 is kotlinx.coroutines.CancellationException) {
                                        throw x47
...
                                            x47,
...
                                        } catch (x48: Throwable) {
                                            if (x48 is kotlinx.coroutines.CancellationException) {
                                                throw x48
...
                                                    x48,
...
                                        } catch (x49: Throwable) {
                                            if (x49 is kotlinx.coroutines.CancellationException) {
                                                throw x49
...
                                                    x49,
```
Imports: import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.SplitButtonLayout (buttonsSplit) (dsl-screen-kit-android))
DSL:
```
id: buttonsSplit
element: driver
driver: m3
ref: m3.SplitButtonLayout
props: {}
children: []
slots:
  leadingButton:
    id: buttonsSplitSend
    element: driver
    driver: m3
    ref: m3.SplitButtonLeadingButton
    props:
      enabled: 'true'
    children:
      - id: buttonsSplitSendLabel
        element: Text
        props:
          text: ${"Send (" + string(state.sent) + ")"}
    slots: {}
    events:
      click:
        assign:
          - path: sent
            value: ${state.sent + 1}
        routes: []
  trailingButton:
    id: buttonsSplitMore
    element: driver
    driver: m3
    ref: m3.SplitButtonTrailingButton
    props:
      checked: ${state.splitOpen}
    children:
      - id: buttonsSplitMoreIcon
        element: Icon
        props:
          icon:
            icon:
              set: '"material"'
              name: '"expand_more"'
    slots: {}
    events:
      change:
        assign:
          - path: splitOpen
            value: ${event.value}
        routes: []
events: {}
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomButtons.kt
    data class M3SplitButtonTrailingButtonChangeEvent (

        @SerialName(value = "value")
        val `value`: kotlin.Boolean

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): M3SplitButtonTrailingButtonChangeEvent =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of M3SplitButtonTrailingButtonChangeEvent: every required field at the
     * zero of its
     * own type, every optional field absent.
     */
    internal fun zeroM3SplitButtonTrailingButtonChangeEvent():
        M3SplitButtonTrailingButtonChangeEvent =
            M3SplitButtonTrailingButtonChangeEvent(
        `value` = false,
    )

    /**
     * 
     *
     * @param `value`
     */
    @Serializable
...
                        id = "buttonsSplit",
                        modifier = Modifier
                            .fillMaxWidth()
                            .skHostAxes(SkHostAxes(fillWidth = true, hugHeight = true)),
                    ) {
                        androidx.compose.material3.SplitButtonLayout(
                            leadingButton = {
                                Host(id = "buttonsSplitSend") {
                                    androidx.compose.material3.SplitButtonDefaults.LeadingButton(
                                        enabled = true,
                                        onClick = latestEvent(scope) {
                                            var error: DslErrorView<Any?>? = null
                                            try {
                                                state = state.copy(sent = (state.sent + 1L))
                                            } catch (x21: Throwable) {
                                                if (
                                                    x21 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x21
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x21,
                                                        "ShowroomButtons: element buttonsSplitSend: events.click",
                                                        "assign sent",
                                                    )
                                                }
                                            }
                                        },
                                    ) {
                                        Host(id = "buttonsSplitSendLabel") {
                                            Text(
                                                text = (("Send (" + state.sent.toString()) + ")"),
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
                                    }
                                }
                            },
                            trailingButton = {
                                Host(id = "buttonsSplitMore") {
                                    val x26: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x23 ->
                                            var error: DslErrorView<Any?>? = null
                                            var event = Schemas.zeroSchema3()
                                            try {
                                                Validators.check1(x23, "event")
                                                event = ktJson
                                                    .decodeFromJsonElement<Schemas.Schema3>(
                                                        x23,
                                                    )
                                            } catch (x24: Throwable) {
                                                if (
                                                    x24 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x24
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x24,
                                                        "ShowroomButtons: element buttonsSplitMore: events.change",
                                                        "seam",
                                                    )
                                                }
                                            }
                                            try {
                                                state = state.copy(splitOpen = event.`value`)
                                            } catch (x22: Throwable) {
                                                if (
                                                    x22 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x22
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x22,
                                                        "ShowroomButtons: element buttonsSplitMore: events.change",
                                                        "assign splitOpen",
                                                    )
                                                }
                                            }
                                        }
                                    androidx.compose.material3.SplitButtonDefaults.TrailingButton(
                                        checked = state.splitOpen,
                                        onCheckedChange = { x25 ->
                                            x26(
                                                skPayload(
                                                    M3SplitButtonTrailingButtonChangeEvent(
                                                        `value` = x25,
                                                    ),
                                                ),
                                            )
                                        },
                                    ) {
                                        Host(id = "buttonsSplitMoreIcon") {
                                            Icon(
                                                icon = SkIconStyle(
                                                    SkIconRef("material", "expand_more"),
                                                    24f,
                                                    null,
                                                ),
                                                iconColor = parseColor(colors.primaryText),
                                            )
                                        }
                                    }
                                }
                            },
                        )
                    }
                    Host(
...
                                        } catch (x27: Throwable) {
                                            if (x27 is kotlinx.coroutines.CancellationException) {
                                                throw x27
...
                                                    x27,
...
                                        } catch (x28: Throwable) {
                                            if (x28 is kotlinx.coroutines.CancellationException) {
                                                throw x28
...
                                                    x28,
...
                                        } catch (x29: Throwable) {
                                            if (x29 is kotlinx.coroutines.CancellationException) {
                                                throw x29
...
                                                    x29,
...
                                        } catch (x30: Throwable) {
                                            if (x30 is kotlinx.coroutines.CancellationException) {
                                                throw x30
...
                                                    x30,
...
                                            val x35: (JsonElement) -> Unit =
                                                latestPayloadEvent(scope) { x32 ->
...
                                                        Validators.check1(x32, "event")
...
                                                                x32,
...
                                                    } catch (x33: Throwable) {
...
                                                            x33 is kotlinx.coroutines.CancellationException
...
                                                            throw x33
...
                                                                x33,
...
                                                    } catch (x31: Throwable) {
...
                                                            x31 is kotlinx.coroutines.CancellationException
...
                                                            throw x31
...
                                                                x31,
...
                                                onCheckedChange = { x34 ->
                                                    x35(
...
                                                                `value` = x34,
...
                                                } catch (x36: Throwable) {
...
                                                        x36 is kotlinx.coroutines.CancellationException
...
                                                        throw x36
...
                                                            x36,
...
                                                } catch (x37: Throwable) {
...
                                                        x37 is kotlinx.coroutines.CancellationException
...
                                                        throw x37
...
                                                            x37,
...
                                                } catch (x38: Throwable) {
...
                                                        x38 is kotlinx.coroutines.CancellationException
...
                                                        throw x38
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
                                } catch (x40: Throwable) {
                                    if (x40 is kotlinx.coroutines.CancellationException) {
                                        throw x40
...
                                            x40,
...
                                } catch (x41: Throwable) {
                                    if (x41 is kotlinx.coroutines.CancellationException) {
                                        throw x41
...
                                            x41,
...
                        val x46: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x43 ->
...
                                    Validators.check1(x43, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x43)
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
                                x46(skPayload(M3CheckableListItemChangeEvent(`value` = x45)))
...
                                } catch (x47: Throwable) {
                                    if (x47 is kotlinx.coroutines.CancellationException) {
                                        throw x47
...
                                            x47,
...
                                        } catch (x48: Throwable) {
                                            if (x48 is kotlinx.coroutines.CancellationException) {
                                                throw x48
...
                                                    x48,
...
                                        } catch (x49: Throwable) {
                                            if (x49 is kotlinx.coroutines.CancellationException) {
                                                throw x49
...
                                                    x49,
```
Imports: import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.SplitButtonLeadingButton (buttonsSplitSend) (dsl-screen-kit-android))
DSL:
```
id: buttonsSplitSend
element: driver
driver: m3
ref: m3.SplitButtonLeadingButton
props:
  enabled: 'true'
children:
  - id: buttonsSplitSendLabel
    element: Text
    props:
      text: ${"Send (" + string(state.sent) + ")"}
slots: {}
events:
  click:
    assign:
      - path: sent
        value: ${state.sent + 1}
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomButtons.kt
                            leadingButton = {
                                Host(id = "buttonsSplitSend") {
                                    androidx.compose.material3.SplitButtonDefaults.LeadingButton(
                                        enabled = true,
                                        onClick = latestEvent(scope) {
                                            var error: DslErrorView<Any?>? = null
                                            try {
                                                state = state.copy(sent = (state.sent + 1L))
                                            } catch (x21: Throwable) {
                                                if (
                                                    x21 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x21
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x21,
                                                        "ShowroomButtons: element buttonsSplitSend: events.click",
                                                        "assign sent",
                                                    )
                                                }
                                            }
                                        },
                                    ) {
                                        Host(id = "buttonsSplitSendLabel") {
                                            Text(
                                                text = (("Send (" + state.sent.toString()) + ")"),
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
                                    }
                                }
                            },
...
                                    val x26: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x23 ->
...
                                                Validators.check1(x23, "event")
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
                                            } catch (x22: Throwable) {
...
                                                    x22 is kotlinx.coroutines.CancellationException
...
                                                    throw x22
...
                                                        x22,
...
                                        onCheckedChange = { x25 ->
                                            x26(
...
                                                        `value` = x25,
...
                                        } catch (x27: Throwable) {
                                            if (x27 is kotlinx.coroutines.CancellationException) {
                                                throw x27
...
                                                    x27,
...
                                        } catch (x28: Throwable) {
                                            if (x28 is kotlinx.coroutines.CancellationException) {
                                                throw x28
...
                                                    x28,
...
                                        } catch (x29: Throwable) {
                                            if (x29 is kotlinx.coroutines.CancellationException) {
                                                throw x29
...
                                                    x29,
...
                                        } catch (x30: Throwable) {
                                            if (x30 is kotlinx.coroutines.CancellationException) {
                                                throw x30
...
                                                    x30,
...
                                            val x35: (JsonElement) -> Unit =
                                                latestPayloadEvent(scope) { x32 ->
...
                                                        Validators.check1(x32, "event")
...
                                                                x32,
...
                                                    } catch (x33: Throwable) {
...
                                                            x33 is kotlinx.coroutines.CancellationException
...
                                                            throw x33
...
                                                                x33,
...
                                                    } catch (x31: Throwable) {
...
                                                            x31 is kotlinx.coroutines.CancellationException
...
                                                            throw x31
...
                                                                x31,
...
                                                onCheckedChange = { x34 ->
                                                    x35(
...
                                                                `value` = x34,
...
                                                } catch (x36: Throwable) {
...
                                                        x36 is kotlinx.coroutines.CancellationException
...
                                                        throw x36
...
                                                            x36,
...
                                                } catch (x37: Throwable) {
...
                                                        x37 is kotlinx.coroutines.CancellationException
...
                                                        throw x37
...
                                                            x37,
...
                                                } catch (x38: Throwable) {
...
                                                        x38 is kotlinx.coroutines.CancellationException
...
                                                        throw x38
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
                                } catch (x40: Throwable) {
                                    if (x40 is kotlinx.coroutines.CancellationException) {
                                        throw x40
...
                                            x40,
...
                                } catch (x41: Throwable) {
                                    if (x41 is kotlinx.coroutines.CancellationException) {
                                        throw x41
...
                                            x41,
...
                        val x46: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x43 ->
...
                                    Validators.check1(x43, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x43)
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
                                x46(skPayload(M3CheckableListItemChangeEvent(`value` = x45)))
...
                                } catch (x47: Throwable) {
                                    if (x47 is kotlinx.coroutines.CancellationException) {
                                        throw x47
...
                                            x47,
...
                                        } catch (x48: Throwable) {
                                            if (x48 is kotlinx.coroutines.CancellationException) {
                                                throw x48
...
                                                    x48,
...
                                        } catch (x49: Throwable) {
                                            if (x49 is kotlinx.coroutines.CancellationException) {
                                                throw x49
...
                                                    x49,
```
Imports: import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.SplitButtonTrailingButton (buttonsSplitMore) (dsl-screen-kit-android))
DSL:
```
id: buttonsSplitMore
element: driver
driver: m3
ref: m3.SplitButtonTrailingButton
props:
  checked: ${state.splitOpen}
children:
  - id: buttonsSplitMoreIcon
    element: Icon
    props:
      icon:
        icon:
          set: '"material"'
          name: '"expand_more"'
slots: {}
events:
  change:
    assign:
      - path: splitOpen
        value: ${event.value}
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomButtons.kt
    data class M3SplitButtonTrailingButtonChangeEvent (

        @SerialName(value = "value")
        val `value`: kotlin.Boolean

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): M3SplitButtonTrailingButtonChangeEvent =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of M3SplitButtonTrailingButtonChangeEvent: every required field at the
     * zero of its
     * own type, every optional field absent.
     */
    internal fun zeroM3SplitButtonTrailingButtonChangeEvent():
        M3SplitButtonTrailingButtonChangeEvent =
            M3SplitButtonTrailingButtonChangeEvent(
        `value` = false,
    )

    /**
     * 
     *
     * @param `value`
     */
    @Serializable
...
                            trailingButton = {
                                Host(id = "buttonsSplitMore") {
                                    val x26: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x23 ->
                                            var error: DslErrorView<Any?>? = null
                                            var event = Schemas.zeroSchema3()
                                            try {
                                                Validators.check1(x23, "event")
                                                event = ktJson
                                                    .decodeFromJsonElement<Schemas.Schema3>(
                                                        x23,
                                                    )
                                            } catch (x24: Throwable) {
                                                if (
                                                    x24 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x24
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x24,
                                                        "ShowroomButtons: element buttonsSplitMore: events.change",
                                                        "seam",
                                                    )
                                                }
                                            }
                                            try {
                                                state = state.copy(splitOpen = event.`value`)
                                            } catch (x22: Throwable) {
                                                if (
                                                    x22 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x22
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x22,
                                                        "ShowroomButtons: element buttonsSplitMore: events.change",
                                                        "assign splitOpen",
                                                    )
                                                }
                                            }
                                        }
                                    androidx.compose.material3.SplitButtonDefaults.TrailingButton(
                                        checked = state.splitOpen,
                                        onCheckedChange = { x25 ->
                                            x26(
                                                skPayload(
                                                    M3SplitButtonTrailingButtonChangeEvent(
                                                        `value` = x25,
                                                    ),
                                                ),
                                            )
                                        },
                                    ) {
                                        Host(id = "buttonsSplitMoreIcon") {
                                            Icon(
                                                icon = SkIconStyle(
                                                    SkIconRef("material", "expand_more"),
                                                    24f,
                                                    null,
                                                ),
                                                iconColor = parseColor(colors.primaryText),
                                            )
                                        }
                                    }
                                }
                            },
...
                                        } catch (x27: Throwable) {
                                            if (x27 is kotlinx.coroutines.CancellationException) {
                                                throw x27
...
                                                    x27,
...
                                        } catch (x28: Throwable) {
                                            if (x28 is kotlinx.coroutines.CancellationException) {
                                                throw x28
...
                                                    x28,
...
                                        } catch (x29: Throwable) {
                                            if (x29 is kotlinx.coroutines.CancellationException) {
                                                throw x29
...
                                                    x29,
...
                                        } catch (x30: Throwable) {
                                            if (x30 is kotlinx.coroutines.CancellationException) {
                                                throw x30
...
                                                    x30,
...
                                            val x35: (JsonElement) -> Unit =
                                                latestPayloadEvent(scope) { x32 ->
...
                                                        Validators.check1(x32, "event")
...
                                                                x32,
...
                                                    } catch (x33: Throwable) {
...
                                                            x33 is kotlinx.coroutines.CancellationException
...
                                                            throw x33
...
                                                                x33,
...
                                                    } catch (x31: Throwable) {
...
                                                            x31 is kotlinx.coroutines.CancellationException
...
                                                            throw x31
...
                                                                x31,
...
                                                onCheckedChange = { x34 ->
                                                    x35(
...
                                                                `value` = x34,
...
                                                } catch (x36: Throwable) {
...
                                                        x36 is kotlinx.coroutines.CancellationException
...
                                                        throw x36
...
                                                            x36,
...
                                                } catch (x37: Throwable) {
...
                                                        x37 is kotlinx.coroutines.CancellationException
...
                                                        throw x37
...
                                                            x37,
...
                                                } catch (x38: Throwable) {
...
                                                        x38 is kotlinx.coroutines.CancellationException
...
                                                        throw x38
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
                                } catch (x40: Throwable) {
                                    if (x40 is kotlinx.coroutines.CancellationException) {
                                        throw x40
...
                                            x40,
...
                                } catch (x41: Throwable) {
                                    if (x41 is kotlinx.coroutines.CancellationException) {
                                        throw x41
...
                                            x41,
...
                        val x46: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x43 ->
...
                                    Validators.check1(x43, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x43)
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
                                x46(skPayload(M3CheckableListItemChangeEvent(`value` = x45)))
...
                                } catch (x47: Throwable) {
                                    if (x47 is kotlinx.coroutines.CancellationException) {
                                        throw x47
...
                                            x47,
...
                                        } catch (x48: Throwable) {
                                            if (x48 is kotlinx.coroutines.CancellationException) {
                                                throw x48
...
                                                    x48,
...
                                        } catch (x49: Throwable) {
                                            if (x49 is kotlinx.coroutines.CancellationException) {
                                                throw x49
...
                                                    x49,
```
Imports: import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.MediumFloatingActionButton (buttonsMediumFab) (dsl-screen-kit-android))
DSL:
```
id: buttonsMediumFab
element: driver
driver: m3
ref: m3.MediumFloatingActionButton
props: {}
children:
  - id: buttonsMediumFabIcon
    element: Icon
    props:
      icon:
        icon:
          set: '"material"'
          name: '"add"'
slots: {}
events:
  click:
    assign:
      - path: extended
        value: ${state.extended == false}
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomButtons.kt
                                id = "buttonsMediumFab",
                                modifier = Modifier
                                    .skHostAxes(SkHostAxes(hugWidth = true)),
                            ) {
                                androidx.compose.material3.MediumFloatingActionButton(
                                    onClick = latestEvent(scope) {
                                        var error: DslErrorView<Any?>? = null
                                        try {
                                            state = state.copy(extended = (state.extended == false))
                                        } catch (x27: Throwable) {
                                            if (x27 is kotlinx.coroutines.CancellationException) {
                                                throw x27
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x27,
                                                    "ShowroomButtons: element buttonsMediumFab: events.click",
                                                    "assign extended",
                                                )
                                            }
                                        }
                                    },
                                ) {
                                    Host(id = "buttonsMediumFabIcon") {
                                        Icon(
                                            icon =
                                                SkIconStyle(
                                                    SkIconRef("material", "add"),
                                                    24f,
                                                    null,
                                                ),
                                            iconColor = parseColor(colors.primaryText),
                                        )
                                    }
                                }
                            }
                            Host(
...
                                        } catch (x28: Throwable) {
                                            if (x28 is kotlinx.coroutines.CancellationException) {
                                                throw x28
...
                                                    x28,
...
                                        } catch (x29: Throwable) {
                                            if (x29 is kotlinx.coroutines.CancellationException) {
                                                throw x29
...
                                                    x29,
...
                                        } catch (x30: Throwable) {
                                            if (x30 is kotlinx.coroutines.CancellationException) {
                                                throw x30
...
                                                    x30,
...
                                            val x35: (JsonElement) -> Unit =
                                                latestPayloadEvent(scope) { x32 ->
...
                                                        Validators.check1(x32, "event")
...
                                                                x32,
...
                                                    } catch (x33: Throwable) {
...
                                                            x33 is kotlinx.coroutines.CancellationException
...
                                                            throw x33
...
                                                                x33,
...
                                                    } catch (x31: Throwable) {
...
                                                            x31 is kotlinx.coroutines.CancellationException
...
                                                            throw x31
...
                                                                x31,
...
                                                onCheckedChange = { x34 ->
                                                    x35(
...
                                                                `value` = x34,
...
                                                } catch (x36: Throwable) {
...
                                                        x36 is kotlinx.coroutines.CancellationException
...
                                                        throw x36
...
                                                            x36,
...
                                                } catch (x37: Throwable) {
...
                                                        x37 is kotlinx.coroutines.CancellationException
...
                                                        throw x37
...
                                                            x37,
...
                                                } catch (x38: Throwable) {
...
                                                        x38 is kotlinx.coroutines.CancellationException
...
                                                        throw x38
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
                                } catch (x40: Throwable) {
                                    if (x40 is kotlinx.coroutines.CancellationException) {
                                        throw x40
...
                                            x40,
...
                                } catch (x41: Throwable) {
                                    if (x41 is kotlinx.coroutines.CancellationException) {
                                        throw x41
...
                                            x41,
...
                        val x46: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x43 ->
...
                                    Validators.check1(x43, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x43)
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
                                x46(skPayload(M3CheckableListItemChangeEvent(`value` = x45)))
...
                                } catch (x47: Throwable) {
                                    if (x47 is kotlinx.coroutines.CancellationException) {
                                        throw x47
...
                                            x47,
...
                                        } catch (x48: Throwable) {
                                            if (x48 is kotlinx.coroutines.CancellationException) {
                                                throw x48
...
                                                    x48,
...
                                        } catch (x49: Throwable) {
                                            if (x49 is kotlinx.coroutines.CancellationException) {
                                                throw x49
...
                                                    x49,
```
Imports: import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.SmallExtendedFloatingActionButton (buttonsSmallExtended) (dsl-screen-kit-android))
DSL:
```
id: buttonsSmallExtended
element: driver
driver: m3
ref: m3.SmallExtendedFloatingActionButton
props:
  expanded: ${state.extended}
children: []
slots:
  text:
    id: buttonsSmallExtendedText
    element: Text
    props:
      text: '"Compose"'
  icon:
    id: buttonsSmallExtendedIcon
    element: Icon
    props:
      icon:
        icon:
          set: '"material"'
          name: '"edit"'
events:
  click:
    assign:
      - path: picked
        value: '"compose"'
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomButtons.kt
                            Host(
                                id = "buttonsSmallExtended",
                                modifier = Modifier
                                    .skHostAxes(SkHostAxes(hugWidth = true)),
                            ) {
                                androidx.compose.material3.SmallExtendedFloatingActionButton(
                                    expanded = state.extended,
                                    text = {
                                        Host(id = "buttonsSmallExtendedText") {
                                            Text(
                                                text = "Compose",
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
                                    icon = {
                                        Host(id = "buttonsSmallExtendedIcon") {
                                            Icon(
                                                icon = SkIconStyle(
                                                    SkIconRef("material", "edit"),
                                                    24f,
                                                    null,
                                                ),
                                                iconColor = parseColor(colors.primaryText),
                                            )
                                        }
                                    },
                                    onClick = latestEvent(scope) {
                                        var error: DslErrorView<Any?>? = null
                                        try {
                                            state = state.copy(picked = "compose")
                                        } catch (x28: Throwable) {
                                            if (x28 is kotlinx.coroutines.CancellationException) {
                                                throw x28
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x28,
                                                    "ShowroomButtons: element buttonsSmallExtended: events.click",
                                                    "assign picked",
                                                )
                                            }
                                        }
                                    },
                                )
                            }
...
                                        } catch (x29: Throwable) {
                                            if (x29 is kotlinx.coroutines.CancellationException) {
                                                throw x29
...
                                                    x29,
...
                                        } catch (x30: Throwable) {
                                            if (x30 is kotlinx.coroutines.CancellationException) {
                                                throw x30
...
                                                    x30,
...
                                            val x35: (JsonElement) -> Unit =
                                                latestPayloadEvent(scope) { x32 ->
...
                                                        Validators.check1(x32, "event")
...
                                                                x32,
...
                                                    } catch (x33: Throwable) {
...
                                                            x33 is kotlinx.coroutines.CancellationException
...
                                                            throw x33
...
                                                                x33,
...
                                                    } catch (x31: Throwable) {
...
                                                            x31 is kotlinx.coroutines.CancellationException
...
                                                            throw x31
...
                                                                x31,
...
                                                onCheckedChange = { x34 ->
                                                    x35(
...
                                                                `value` = x34,
...
                                                } catch (x36: Throwable) {
...
                                                        x36 is kotlinx.coroutines.CancellationException
...
                                                        throw x36
...
                                                            x36,
...
                                                } catch (x37: Throwable) {
...
                                                        x37 is kotlinx.coroutines.CancellationException
...
                                                        throw x37
...
                                                            x37,
...
                                                } catch (x38: Throwable) {
...
                                                        x38 is kotlinx.coroutines.CancellationException
...
                                                        throw x38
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
                                } catch (x40: Throwable) {
                                    if (x40 is kotlinx.coroutines.CancellationException) {
                                        throw x40
...
                                            x40,
...
                                } catch (x41: Throwable) {
                                    if (x41 is kotlinx.coroutines.CancellationException) {
                                        throw x41
...
                                            x41,
...
                        val x46: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x43 ->
...
                                    Validators.check1(x43, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x43)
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
                                x46(skPayload(M3CheckableListItemChangeEvent(`value` = x45)))
...
                                } catch (x47: Throwable) {
                                    if (x47 is kotlinx.coroutines.CancellationException) {
                                        throw x47
...
                                            x47,
...
                                        } catch (x48: Throwable) {
                                            if (x48 is kotlinx.coroutines.CancellationException) {
                                                throw x48
...
                                                    x48,
...
                                        } catch (x49: Throwable) {
                                            if (x49 is kotlinx.coroutines.CancellationException) {
                                                throw x49
...
                                                    x49,
```
Imports: import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.MediumExtendedFloatingActionButton (buttonsMediumExtended) (dsl-screen-kit-android))
DSL:
```
id: buttonsMediumExtended
element: driver
driver: m3
ref: m3.MediumExtendedFloatingActionButton
props:
  expanded: ${state.extended}
children: []
slots:
  text:
    id: buttonsMediumExtendedText
    element: Text
    props:
      text: '"Reply"'
  icon:
    id: buttonsMediumExtendedIcon
    element: Icon
    props:
      icon:
        icon:
          set: '"material"'
          name: '"reply"'
events:
  click:
    assign:
      - path: picked
        value: '"reply"'
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/elements/Icons.kt
private val glyphMaterialReply: ImageVector by lazy {
    skGlyph(
        24f,
        24f,
        SkGlyphPath("M10 9V5l-7 7 7 7v-4.1c5 0 8.5 1.6 11 5.1-1-5-4-10-11-11"),
    )
}
...
        "material:reply" -> glyphMaterialReply
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomButtons.kt
                                id = "buttonsMediumExtended",
                                modifier = Modifier
                                    .skHostAxes(SkHostAxes(hugWidth = true)),
                            ) {
                                androidx.compose.material3.MediumExtendedFloatingActionButton(
                                    expanded = state.extended,
                                    text = {
                                        Host(id = "buttonsMediumExtendedText") {
                                            Text(
                                                text = "Reply",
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
                                    icon = {
                                        Host(id = "buttonsMediumExtendedIcon") {
                                            Icon(
                                                icon = SkIconStyle(
                                                    SkIconRef("material", "reply"),
                                                    24f,
                                                    null,
                                                ),
                                                iconColor = parseColor(colors.primaryText),
                                            )
                                        }
                                    },
                                    onClick = latestEvent(scope) {
                                        var error: DslErrorView<Any?>? = null
                                        try {
                                            state = state.copy(picked = "reply")
                                        } catch (x29: Throwable) {
                                            if (x29 is kotlinx.coroutines.CancellationException) {
                                                throw x29
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x29,
                                                    "ShowroomButtons: element buttonsMediumExtended: events.click",
                                                    "assign picked",
                                                )
                                            }
                                        }
                                    },
                                )
                            }
                            Host(
...
                                        } catch (x30: Throwable) {
                                            if (x30 is kotlinx.coroutines.CancellationException) {
                                                throw x30
...
                                                    x30,
...
                                            val x35: (JsonElement) -> Unit =
                                                latestPayloadEvent(scope) { x32 ->
...
                                                        Validators.check1(x32, "event")
...
                                                                x32,
...
                                                    } catch (x33: Throwable) {
...
                                                            x33 is kotlinx.coroutines.CancellationException
...
                                                            throw x33
...
                                                                x33,
...
                                                    } catch (x31: Throwable) {
...
                                                            x31 is kotlinx.coroutines.CancellationException
...
                                                            throw x31
...
                                                                x31,
...
                                                onCheckedChange = { x34 ->
                                                    x35(
...
                                                                `value` = x34,
...
                                                } catch (x36: Throwable) {
...
                                                        x36 is kotlinx.coroutines.CancellationException
...
                                                        throw x36
...
                                                            x36,
...
                                                } catch (x37: Throwable) {
...
                                                        x37 is kotlinx.coroutines.CancellationException
...
                                                        throw x37
...
                                                            x37,
...
                                                } catch (x38: Throwable) {
...
                                                        x38 is kotlinx.coroutines.CancellationException
...
                                                        throw x38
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
                                } catch (x40: Throwable) {
                                    if (x40 is kotlinx.coroutines.CancellationException) {
                                        throw x40
...
                                            x40,
...
                                } catch (x41: Throwable) {
                                    if (x41 is kotlinx.coroutines.CancellationException) {
                                        throw x41
...
                                            x41,
...
                        val x46: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x43 ->
...
                                    Validators.check1(x43, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x43)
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
                                x46(skPayload(M3CheckableListItemChangeEvent(`value` = x45)))
...
                                } catch (x47: Throwable) {
                                    if (x47 is kotlinx.coroutines.CancellationException) {
                                        throw x47
...
                                            x47,
...
                                        } catch (x48: Throwable) {
                                            if (x48 is kotlinx.coroutines.CancellationException) {
                                                throw x48
...
                                                    x48,
...
                                        } catch (x49: Throwable) {
                                            if (x49 is kotlinx.coroutines.CancellationException) {
                                                throw x49
...
                                                    x49,
```
Imports: import androidx.compose.ui.graphics.vector.ImageVector; import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.LargeExtendedFloatingActionButton (buttonsLargeExtended) (dsl-screen-kit-android))
DSL:
```
id: buttonsLargeExtended
element: driver
driver: m3
ref: m3.LargeExtendedFloatingActionButton
props:
  expanded: ${state.extended}
children: []
slots:
  text:
    id: buttonsLargeExtendedText
    element: Text
    props:
      text: '"Share"'
  icon:
    id: buttonsLargeExtendedIcon
    element: Icon
    props:
      icon:
        icon:
          set: '"material"'
          name: '"share"'
events:
  click:
    assign:
      - path: picked
        value: '"share"'
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomButtons.kt
                            Host(
                                id = "buttonsLargeExtended",
                                modifier = Modifier
                                    .skHostAxes(SkHostAxes(hugWidth = true)),
                            ) {
                                androidx.compose.material3.LargeExtendedFloatingActionButton(
                                    expanded = state.extended,
                                    text = {
                                        Host(id = "buttonsLargeExtendedText") {
                                            Text(
                                                text = "Share",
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
                                    icon = {
                                        Host(id = "buttonsLargeExtendedIcon") {
                                            Icon(
                                                icon = SkIconStyle(
                                                    SkIconRef("material", "share"),
                                                    24f,
                                                    null,
                                                ),
                                                iconColor = parseColor(colors.primaryText),
                                            )
                                        }
                                    },
                                    onClick = latestEvent(scope) {
                                        var error: DslErrorView<Any?>? = null
                                        try {
                                            state = state.copy(picked = "share")
                                        } catch (x30: Throwable) {
                                            if (x30 is kotlinx.coroutines.CancellationException) {
                                                throw x30
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x30,
                                                    "ShowroomButtons: element buttonsLargeExtended: events.click",
                                                    "assign picked",
                                                )
                                            }
                                        }
                                    },
                                )
                            }
...
                                            val x35: (JsonElement) -> Unit =
                                                latestPayloadEvent(scope) { x32 ->
...
                                                        Validators.check1(x32, "event")
...
                                                                x32,
...
                                                    } catch (x33: Throwable) {
...
                                                            x33 is kotlinx.coroutines.CancellationException
...
                                                            throw x33
...
                                                                x33,
...
                                                    } catch (x31: Throwable) {
...
                                                            x31 is kotlinx.coroutines.CancellationException
...
                                                            throw x31
...
                                                                x31,
...
                                                onCheckedChange = { x34 ->
                                                    x35(
...
                                                                `value` = x34,
...
                                                } catch (x36: Throwable) {
...
                                                        x36 is kotlinx.coroutines.CancellationException
...
                                                        throw x36
...
                                                            x36,
...
                                                } catch (x37: Throwable) {
...
                                                        x37 is kotlinx.coroutines.CancellationException
...
                                                        throw x37
...
                                                            x37,
...
                                                } catch (x38: Throwable) {
...
                                                        x38 is kotlinx.coroutines.CancellationException
...
                                                        throw x38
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
                                } catch (x40: Throwable) {
                                    if (x40 is kotlinx.coroutines.CancellationException) {
                                        throw x40
...
                                            x40,
...
                                } catch (x41: Throwable) {
                                    if (x41 is kotlinx.coroutines.CancellationException) {
                                        throw x41
...
                                            x41,
...
                        val x46: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x43 ->
...
                                    Validators.check1(x43, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x43)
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
                                x46(skPayload(M3CheckableListItemChangeEvent(`value` = x45)))
...
                                } catch (x47: Throwable) {
                                    if (x47 is kotlinx.coroutines.CancellationException) {
                                        throw x47
...
                                            x47,
...
                                        } catch (x48: Throwable) {
                                            if (x48 is kotlinx.coroutines.CancellationException) {
                                                throw x48
...
                                                    x48,
...
                                        } catch (x49: Throwable) {
                                            if (x49 is kotlinx.coroutines.CancellationException) {
                                                throw x49
...
                                                    x49,
```
Imports: import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.FloatingActionButtonMenu (buttonsFabMenu) (dsl-screen-kit-android))
DSL:
```
id: buttonsFabMenu
element: driver
driver: m3
ref: m3.FloatingActionButtonMenu
props:
  expanded: ${state.menuOpen}
  horizontalAlignment: '"End"'
children:
  - id: buttonsFabMenuCamera
    element: driver
    driver: m3
    ref: m3.FloatingActionButtonMenuItem
    props: {}
    children: []
    slots:
      text:
        id: buttonsFabMenuCameraText
        element: Text
        props:
          text: '"Camera"'
      icon:
        id: buttonsFabMenuCameraIcon
        element: Icon
        props:
          icon:
            icon:
              set: '"material"'
              name: '"photo_camera"'
    events:
      click:
        assign:
          - path: picked
            value: '"camera"'
          - path: menuOpen
            value: 'false'
        routes: []
  - id: buttonsFabMenuGallery
    element: driver
    driver: m3
    ref: m3.FloatingActionButtonMenuItem
    props: {}
    children: []
    slots:
      text:
        id: buttonsFabMenuGalleryText
        element: Text
        props:
          text: '"Gallery"'
      icon:
        id: buttonsFabMenuGalleryIcon
        element: Icon
        props:
          icon:
            icon:
              set: '"material"'
              name: '"photo_library"'
    events:
      click:
        assign:
          - path: picked
            value: '"gallery"'
          - path: menuOpen
            value: 'false'
        routes: []
slots:
  button:
    id: buttonsFabMenuToggle
    element: driver
    driver: m3
    ref: m3.ToggleFloatingActionButton
    props:
      checked: ${state.menuOpen}
    children:
      - id: buttonsFabMenuToggleIcon
        element: Icon
        props:
          icon:
            icon:
              set: '"material"'
              name: '"add"'
    slots: {}
    events:
      change:
        assign:
          - path: menuOpen
            value: ${event.value}
        routes: []
events: {}
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/elements/Icons.kt
private val glyphMaterialPhotoCamera: ImageVector by lazy {
    skGlyph(
        24f,
        24f,
        SkGlyphPath("M8.8 12a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0 -6.4 0z"),
        SkGlyphPath("M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 <version> 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1" +
            "-.9-2-2-2h-3.17L15 2zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24" +
            " 5-5 5"),
    )
}

private val glyphMaterialPhotoLibrary: ImageVector by lazy {
    skGlyph(
        24f,
        24f,
        SkGlyphPath("M22 16V4c0-1.1-.9-2-2-2H8c-1.1 0-2 .9-2 2v12c0 <version> 2 2 2h12c1.1 0 2-.9" +
            " 2-2m-11-4 2.03 2.71L16 11l4 5H8zM2 6v14c0 <version> 2 2 2h14v-2H4V6z"),
    )
}
...
        "material:photo_camera" -> glyphMaterialPhotoCamera
        "material:photo_library" -> glyphMaterialPhotoLibrary
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomButtons.kt
import androidx.compose.material3.FloatingActionButtonMenuItem
...
    data class M3ToggleFloatingActionButtonChangeEvent (

        @SerialName(value = "value")
        val `value`: kotlin.Boolean

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): M3ToggleFloatingActionButtonChangeEvent =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of M3ToggleFloatingActionButtonChangeEvent: every required field at the
     * zero of its
     * own type, every optional field absent.
     */
    internal fun zeroM3ToggleFloatingActionButtonChangeEvent():
        M3ToggleFloatingActionButtonChangeEvent =
            M3ToggleFloatingActionButtonChangeEvent(
        `value` = false,
    )

    /**
     * 
     *
     * @param `value`
     */
    @Serializable
...
                        ) {
                            Host(
                                id = "buttonsFabMenu",
                                modifier = Modifier
                                    .skHostAxes(SkHostAxes(hugWidth = true)),
                            ) {
                                androidx.compose.material3.FloatingActionButtonMenu(
                                    expanded = state.menuOpen,
                                    horizontalAlignment = androidx.compose.ui.Alignment.End,
                                    button = {
                                        Host(id = "buttonsFabMenuToggle") {
                                            val x35: (JsonElement) -> Unit =
                                                latestPayloadEvent(scope) { x32 ->
                                                    var error: DslErrorView<Any?>? = null
                                                    var event = Schemas.zeroSchema3()
                                                    try {
                                                        Validators.check1(x32, "event")
                                                        event = ktJson
                                                            .decodeFromJsonElement<Schemas.Schema3>(
                                                                x32,
                                                            )
                                                    } catch (x33: Throwable) {
                                                        if (
                                                            x33 is kotlinx.coroutines.CancellationException
                                                        ) {
                                                            throw x33
                                                        }
                                                        if (error == null) {
                                                            error = catchError(
                                                                x33,
                                                                "ShowroomButtons: element buttonsFabMenuToggle: events.change",
                                                                "seam",
                                                            )
                                                        }
                                                    }
                                                    try {
                                                        state = state.copy(menuOpen = event.`value`)
                                                    } catch (x31: Throwable) {
                                                        if (
                                                            x31 is kotlinx.coroutines.CancellationException
                                                        ) {
                                                            throw x31
                                                        }
                                                        if (error == null) {
                                                            error = catchError(
                                                                x31,
                                                                "ShowroomButtons: element buttonsFabMenuToggle: events.change",
                                                                "assign menuOpen",
                                                            )
                                                        }
                                                    }
                                                }
                                            androidx.compose.material3.ToggleFloatingActionButton(
                                                checked = state.menuOpen,
                                                onCheckedChange = { x34 ->
                                                    x35(
                                                        skPayload(
                                                            M3ToggleFloatingActionButtonChangeEvent(
                                                                `value` = x34,
                                                            ),
                                                        ),
                                                    )
                                                },
                                            ) {
                                                Host(id = "buttonsFabMenuToggleIcon") {
                                                    Icon(
                                                        icon = SkIconStyle(
                                                            SkIconRef("material", "add"),
                                                            24f,
                                                            null,
                                                        ),
                                                        iconColor = parseColor(colors.primaryText),
                                                    )
                                                }
                                            }
                                        }
                                    },
                                ) {
                                    Host(id = "buttonsFabMenuCamera") {
                                        FloatingActionButtonMenuItem(
                                            text = {
                                                Host(id = "buttonsFabMenuCameraText") {
                                                    Text(
                                                        text = "Camera",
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
                                            icon = {
                                                Host(id = "buttonsFabMenuCameraIcon") {
                                                    Icon(
                                                        icon = SkIconStyle(
                                                            SkIconRef("material", "photo_camera"),
                                                            24f,
                                                            null,
                                                        ),
                                                        iconColor = parseColor(colors.primaryText),
                                                    )
                                                }
                                            },
                                            onClick = latestEvent(scope) {
                                                var error: DslErrorView<Any?>? = null
                                                try {
                                                    state = state.copy(picked = "camera")
                                                } catch (x36: Throwable) {
                                                    if (
                                                        x36 is kotlinx.coroutines.CancellationException
                                                    ) {
                                                        throw x36
                                                    }
                                                    if (error == null) {
                                                        error = catchError(
                                                            x36,
                                                            "ShowroomButtons: element buttonsFabMenuCamera: events.click",
                                                            "assign picked",
                                                        )
                                                    }
                                                }
                                                try {
                                                    state = state.copy(menuOpen = false)
                                                } catch (x37: Throwable) {
                                                    if (
                                                        x37 is kotlinx.coroutines.CancellationException
                                                    ) {
                                                        throw x37
                                                    }
                                                    if (error == null) {
                                                        error = catchError(
                                                            x37,
                                                            "ShowroomButtons: element buttonsFabMenuCamera: events.click",
                                                            "assign menuOpen",
                                                        )
                                                    }
                                                }
                                            },
                                        )
                                    }
                                    Host(id = "buttonsFabMenuGallery") {
                                        FloatingActionButtonMenuItem(
                                            text = {
                                                Host(id = "buttonsFabMenuGalleryText") {
                                                    Text(
                                                        text = "Gallery",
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
                                            icon = {
                                                Host(id = "buttonsFabMenuGalleryIcon") {
                                                    Icon(
                                                        icon = SkIconStyle(
                                                            SkIconRef("material", "photo_library"),
                                                            24f,
                                                            null,
                                                        ),
                                                        iconColor = parseColor(colors.primaryText),
                                                    )
                                                }
                                            },
                                            onClick = latestEvent(scope) {
                                                var error: DslErrorView<Any?>? = null
                                                try {
                                                    state = state.copy(picked = "gallery")
                                                } catch (x38: Throwable) {
                                                    if (
                                                        x38 is kotlinx.coroutines.CancellationException
                                                    ) {
                                                        throw x38
                                                    }
                                                    if (error == null) {
                                                        error = catchError(
                                                            x38,
                                                            "ShowroomButtons: element buttonsFabMenuGallery: events.click",
                                                            "assign picked",
                                                        )
                                                    }
                                                }
                                                try {
                                                    state = state.copy(menuOpen = false)
                                                } catch (x39: Throwable) {
                                                    if (
                                                        x39 is kotlinx.coroutines.CancellationException
                                                    ) {
                                                        throw x39
                                                    }
                                                    if (error == null) {
                                                        error = catchError(
                                                            x39,
                                                            "ShowroomButtons: element buttonsFabMenuGallery: events.click",
                                                            "assign menuOpen",
                                                        )
                                                    }
                                                }
                                            },
                                        )
                                    }
                                }
                            }
                        }
...
                                } catch (x40: Throwable) {
                                    if (x40 is kotlinx.coroutines.CancellationException) {
                                        throw x40
...
                                            x40,
...
                                } catch (x41: Throwable) {
                                    if (x41 is kotlinx.coroutines.CancellationException) {
                                        throw x41
...
                                            x41,
...
                        val x46: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x43 ->
...
                                    Validators.check1(x43, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x43)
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
                                x46(skPayload(M3CheckableListItemChangeEvent(`value` = x45)))
...
                                } catch (x47: Throwable) {
                                    if (x47 is kotlinx.coroutines.CancellationException) {
                                        throw x47
...
                                            x47,
...
                                        } catch (x48: Throwable) {
                                            if (x48 is kotlinx.coroutines.CancellationException) {
                                                throw x48
...
                                                    x48,
...
                                        } catch (x49: Throwable) {
                                            if (x49 is kotlinx.coroutines.CancellationException) {
                                                throw x49
...
                                                    x49,
```
Imports: import androidx.compose.ui.graphics.vector.ImageVector; import androidx.compose.material3.FloatingActionButtonMenuItem; import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.FloatingActionButtonMenuItem (buttonsFabMenuCamera) (dsl-screen-kit-android))
DSL:
```
id: buttonsFabMenuCamera
element: driver
driver: m3
ref: m3.FloatingActionButtonMenuItem
props: {}
children: []
slots:
  text:
    id: buttonsFabMenuCameraText
    element: Text
    props:
      text: '"Camera"'
  icon:
    id: buttonsFabMenuCameraIcon
    element: Icon
    props:
      icon:
        icon:
          set: '"material"'
          name: '"photo_camera"'
events:
  click:
    assign:
      - path: picked
        value: '"camera"'
      - path: menuOpen
        value: 'false'
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/elements/Icons.kt
private val glyphMaterialPhotoCamera: ImageVector by lazy {
    skGlyph(
        24f,
        24f,
        SkGlyphPath("M8.8 12a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0 -6.4 0z"),
        SkGlyphPath("M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 <version> 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1" +
            "-.9-2-2-2h-3.17L15 2zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24" +
            " 5-5 5"),
    )
}
...
        "material:photo_camera" -> glyphMaterialPhotoCamera
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomButtons.kt
                                    Host(id = "buttonsFabMenuCamera") {
...
                                                Host(id = "buttonsFabMenuCameraText") {
...
                                                        text = "Camera",
...
                                                Host(id = "buttonsFabMenuCameraIcon") {
...
                                                            SkIconRef("material", "photo_camera"),
...
                                                    state = state.copy(picked = "camera")
...
                                                            "ShowroomButtons: element buttonsFabMenuCamera: events.click",
...
                                                            "ShowroomButtons: element buttonsFabMenuCamera: events.click",
                                                            "assign menuOpen",
                                                        )
                                                    }
                                                }
                                            },
                                        )
                                    }
                                    Host(id = "buttonsFabMenuGallery") {
                                        FloatingActionButtonMenuItem(
                                            text = {
                                                Host(id = "buttonsFabMenuGalleryText") {
                                                    Text(
                                                        text = "Gallery",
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
                                            icon = {
                                                Host(id = "buttonsFabMenuGalleryIcon") {
                                                    Icon(
                                                        icon = SkIconStyle(
                                                            SkIconRef("material", "photo_library"),
                                                            24f,
                                                            null,
                                                        ),
                                                        iconColor = parseColor(colors.primaryText),
                                                    )
                                                }
                                            },
                                            onClick = latestEvent(scope) {
                                                var error: DslErrorView<Any?>? = null
                                                try {
                                                    state = state.copy(picked = "gallery")
                                                } catch (x38: Throwable) {
                                                    if (
                                                        x38 is kotlinx.coroutines.CancellationException
                                                    ) {
                                                        throw x38
                                                    }
                                                    if (error == null) {
                                                        error = catchError(
                                                            x38,
...
                                                            "assign picked",
                                                        )
                                                    }
                                                }
                                                try {
                                                    state = state.copy(menuOpen = false)
                                                } catch (x39: Throwable) {
                                                    if (
                                                        x39 is kotlinx.coroutines.CancellationException
                                                    ) {
                                                        throw x39
                                                    }
                                                    if (error == null) {
                                                        error = catchError(
                                                            x39,
                                                            "ShowroomButtons: element buttonsFabMenuGallery: events.click",
...
                                } catch (x40: Throwable) {
                                    if (x40 is kotlinx.coroutines.CancellationException) {
                                        throw x40
...
                                            x40,
...
                                } catch (x41: Throwable) {
                                    if (x41 is kotlinx.coroutines.CancellationException) {
                                        throw x41
...
                                            x41,
...
                        val x46: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x43 ->
...
                                    Validators.check1(x43, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x43)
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
                                x46(skPayload(M3CheckableListItemChangeEvent(`value` = x45)))
...
                                } catch (x47: Throwable) {
                                    if (x47 is kotlinx.coroutines.CancellationException) {
                                        throw x47
...
                                            x47,
...
                                        } catch (x48: Throwable) {
                                            if (x48 is kotlinx.coroutines.CancellationException) {
                                                throw x48
...
                                                    x48,
...
                                        } catch (x49: Throwable) {
                                            if (x49 is kotlinx.coroutines.CancellationException) {
                                                throw x49
...
                                                    x49,
```
Imports: import androidx.compose.ui.graphics.vector.ImageVector; import androidx.compose.material3.FloatingActionButtonMenuItem; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.ToggleFloatingActionButton (buttonsFabMenuToggle) (dsl-screen-kit-android))
DSL:
```
id: buttonsFabMenuToggle
element: driver
driver: m3
ref: m3.ToggleFloatingActionButton
props:
  checked: ${state.menuOpen}
children:
  - id: buttonsFabMenuToggleIcon
    element: Icon
    props:
      icon:
        icon:
          set: '"material"'
          name: '"add"'
slots: {}
events:
  change:
    assign:
      - path: menuOpen
        value: ${event.value}
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomButtons.kt
    data class M3ToggleFloatingActionButtonChangeEvent (

        @SerialName(value = "value")
        val `value`: kotlin.Boolean

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): M3ToggleFloatingActionButtonChangeEvent =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of M3ToggleFloatingActionButtonChangeEvent: every required field at the
     * zero of its
     * own type, every optional field absent.
     */
    internal fun zeroM3ToggleFloatingActionButtonChangeEvent():
        M3ToggleFloatingActionButtonChangeEvent =
            M3ToggleFloatingActionButtonChangeEvent(
        `value` = false,
    )

    /**
     * 
     *
     * @param `value`
     */
    @Serializable
...
                                    button = {
                                        Host(id = "buttonsFabMenuToggle") {
                                            val x35: (JsonElement) -> Unit =
                                                latestPayloadEvent(scope) { x32 ->
                                                    var error: DslErrorView<Any?>? = null
                                                    var event = Schemas.zeroSchema3()
                                                    try {
                                                        Validators.check1(x32, "event")
                                                        event = ktJson
                                                            .decodeFromJsonElement<Schemas.Schema3>(
                                                                x32,
                                                            )
                                                    } catch (x33: Throwable) {
                                                        if (
                                                            x33 is kotlinx.coroutines.CancellationException
                                                        ) {
                                                            throw x33
                                                        }
                                                        if (error == null) {
                                                            error = catchError(
                                                                x33,
                                                                "ShowroomButtons: element buttonsFabMenuToggle: events.change",
                                                                "seam",
                                                            )
                                                        }
                                                    }
                                                    try {
                                                        state = state.copy(menuOpen = event.`value`)
                                                    } catch (x31: Throwable) {
                                                        if (
                                                            x31 is kotlinx.coroutines.CancellationException
                                                        ) {
                                                            throw x31
                                                        }
                                                        if (error == null) {
                                                            error = catchError(
                                                                x31,
                                                                "ShowroomButtons: element buttonsFabMenuToggle: events.change",
                                                                "assign menuOpen",
                                                            )
                                                        }
                                                    }
                                                }
                                            androidx.compose.material3.ToggleFloatingActionButton(
                                                checked = state.menuOpen,
                                                onCheckedChange = { x34 ->
                                                    x35(
                                                        skPayload(
                                                            M3ToggleFloatingActionButtonChangeEvent(
                                                                `value` = x34,
                                                            ),
                                                        ),
                                                    )
                                                },
                                            ) {
                                                Host(id = "buttonsFabMenuToggleIcon") {
                                                    Icon(
                                                        icon = SkIconStyle(
                                                            SkIconRef("material", "add"),
                                                            24f,
                                                            null,
                                                        ),
                                                        iconColor = parseColor(colors.primaryText),
                                                    )
                                                }
                                            }
                                        }
                                    },
...
                                                } catch (x36: Throwable) {
...
                                                        x36 is kotlinx.coroutines.CancellationException
...
                                                        throw x36
...
                                                            x36,
...
                                                } catch (x37: Throwable) {
...
                                                        x37 is kotlinx.coroutines.CancellationException
...
                                                        throw x37
...
                                                            x37,
...
                                                } catch (x38: Throwable) {
...
                                                        x38 is kotlinx.coroutines.CancellationException
...
                                                        throw x38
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
                                } catch (x40: Throwable) {
                                    if (x40 is kotlinx.coroutines.CancellationException) {
                                        throw x40
...
                                            x40,
...
                                } catch (x41: Throwable) {
                                    if (x41 is kotlinx.coroutines.CancellationException) {
                                        throw x41
...
                                            x41,
...
                        val x46: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x43 ->
...
                                    Validators.check1(x43, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x43)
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
                                x46(skPayload(M3CheckableListItemChangeEvent(`value` = x45)))
...
                                } catch (x47: Throwable) {
                                    if (x47 is kotlinx.coroutines.CancellationException) {
                                        throw x47
...
                                            x47,
...
                                        } catch (x48: Throwable) {
                                            if (x48 is kotlinx.coroutines.CancellationException) {
                                                throw x48
...
                                                    x48,
...
                                        } catch (x49: Throwable) {
                                            if (x49 is kotlinx.coroutines.CancellationException) {
                                                throw x49
...
                                                    x49,
```
Imports: import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.LinearWavyProgressIndicator (buttonsLinearWave) (dsl-screen-kit-android))
DSL:
```
id: buttonsLinearWave
element: driver
driver: m3
ref: m3.LinearWavyProgressIndicator
props:
  progress: 'null'
children: []
slots: {}
events: {}
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomButtons.kt
                        id = "buttonsLinearWave",
                        modifier = Modifier
                            .fillMaxWidth()
                            .skHostAxes(SkHostAxes(fillWidth = true, hugHeight = true)),
                    ) {
                        androidx.compose.material3.LinearWavyProgressIndicator()
                    }
                    Host(
```
Imports: import androidx.compose.ui.Modifier; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes
##### driver.m3 (m3.CircularWavyProgressIndicator (buttonsCircularWave) (dsl-screen-kit-android))
DSL:
```
id: buttonsCircularWave
element: driver
driver: m3
ref: m3.CircularWavyProgressIndicator
props:
  progress: ${state.progress}
children: []
slots: {}
events: {}
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomButtons.kt
                        ) {
                            Host(
                                id = "buttonsCircularWave",
                                modifier = Modifier
                                    .skHostAxes(SkHostAxes(hugWidth = true)),
                            ) {
                                androidx.compose.material3.CircularWavyProgressIndicator(
                                    progress = { (state.progress).toFloat() },
                                )
                            }
                        }
```
Imports: import androidx.compose.ui.Modifier; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes
##### driver.m3 (m3.SelectableListItem (buttonsChosen) (dsl-screen-kit-android))
DSL:
```
id: buttonsChosen
element: driver
driver: m3
ref: m3.SelectableListItem
props:
  selected: ${state.chosen}
children: []
slots:
  headlineContent:
    id: buttonsChosenText
    element: Text
    props:
      text: '"Express delivery"'
  supportingContent:
    id: buttonsChosenHint
    element: Text
    props:
      text: '${"Picked: " + state.picked}'
events:
  click:
    assign:
      - path: chosen
        value: ${state.chosen == false}
    routes: []
  longClick:
    assign:
      - path: held
        value: '"express"'
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomButtons.kt
                        id = "buttonsChosen",
                        modifier = Modifier
                            .fillMaxWidth()
                            .skHostAxes(SkHostAxes(fillWidth = true, hugHeight = true)),
                    ) {
                        androidx.compose.material3.ListItem(
                            selected = state.chosen,
                            content = {
                                Host(id = "buttonsChosenText") {
                                    Text(
                                        text = "Express delivery",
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
                            supportingContent = {
                                Host(id = "buttonsChosenHint") {
                                    Text(
                                        text = ("Picked: " + state.picked),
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
                                    state = state.copy(chosen = (state.chosen == false))
                                } catch (x40: Throwable) {
                                    if (x40 is kotlinx.coroutines.CancellationException) {
                                        throw x40
                                    }
                                    if (error == null) {
                                        error = catchError(
                                            x40,
                                            "ShowroomButtons: element buttonsChosen: events.click",
                                            "assign chosen",
                                        )
                                    }
                                }
                            },
                            onLongClick = latestEvent(scope) {
                                var error: DslErrorView<Any?>? = null
                                try {
                                    state = state.copy(held = "express")
                                } catch (x41: Throwable) {
                                    if (x41 is kotlinx.coroutines.CancellationException) {
                                        throw x41
                                    }
                                    if (error == null) {
                                        error = catchError(
                                            x41,
                                            "ShowroomButtons: element buttonsChosen: events.longClick",
                                            "assign held",
                                        )
                                    }
                                }
                            },
                        )
                    }
                    Host(
...
                        val x46: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x43 ->
...
                                    Validators.check1(x43, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x43)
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
                                x46(skPayload(M3CheckableListItemChangeEvent(`value` = x45)))
...
                                } catch (x47: Throwable) {
                                    if (x47 is kotlinx.coroutines.CancellationException) {
                                        throw x47
...
                                            x47,
...
                                        } catch (x48: Throwable) {
                                            if (x48 is kotlinx.coroutines.CancellationException) {
                                                throw x48
...
                                                    x48,
...
                                        } catch (x49: Throwable) {
                                            if (x49 is kotlinx.coroutines.CancellationException) {
                                                throw x49
...
                                                    x49,
```
Imports: import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.json.JsonElement
