---
name: knowledge-every-core-element-on-every-platform-089b3694-p4
description: "Reference text the PrimeGraph agents load at their start; it is never invoked by hand."
user-invocable: false
---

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
##### driver.m3 (m3.CheckableListItem (buttonsTicked) (dsl-screen-kit-android))
DSL:
```
id: buttonsTicked
element: driver
driver: m3
ref: m3.CheckableListItem
props:
  checked: ${state.ticked}
children: []
slots:
  headlineContent:
    id: buttonsTickedText
    element: Text
    props:
      text: '"Gift wrap"'
events:
  change:
    assign:
      - path: ticked
        value: ${event.value}
    routes: []
  longClick:
    assign:
      - path: held
        value: '"gift"'
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomButtons.kt
    /**
     * 
     *
     * @param `value`
     */
    @Serializable

    data class M3CheckableListItemChangeEvent (

        @SerialName(value = "value")
        val `value`: kotlin.Boolean

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): M3CheckableListItemChangeEvent =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of M3CheckableListItemChangeEvent: every required field at the zero of
     * its
     * own type, every optional field absent.
     */
    internal fun zeroM3CheckableListItemChangeEvent(): M3CheckableListItemChangeEvent =
        M3CheckableListItemChangeEvent(
        `value` = false,
    )
...
                        id = "buttonsTicked",
                        modifier = Modifier
                            .fillMaxWidth()
                            .skHostAxes(SkHostAxes(fillWidth = true, hugHeight = true)),
                    ) {
                        val x46: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x43 ->
                                var error: DslErrorView<Any?>? = null
                                var event = Schemas.zeroSchema3()
                                try {
                                    Validators.check1(x43, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x43)
                                } catch (x44: Throwable) {
                                    if (x44 is kotlinx.coroutines.CancellationException) {
                                        throw x44
                                    }
                                    if (error == null) {
                                        error = catchError(
                                            x44,
                                            "ShowroomButtons: element buttonsTicked: events.change",
                                            "seam",
                                        )
                                    }
                                }
                                try {
                                    state = state.copy(ticked = event.`value`)
                                } catch (x42: Throwable) {
                                    if (x42 is kotlinx.coroutines.CancellationException) {
                                        throw x42
                                    }
                                    if (error == null) {
                                        error = catchError(
                                            x42,
                                            "ShowroomButtons: element buttonsTicked: events.change",
                                            "assign ticked",
                                        )
                                    }
                                }
                            }
                        androidx.compose.material3.ListItem(
                            checked = state.ticked,
                            content = {
                                Host(id = "buttonsTickedText") {
                                    Text(
                                        text = "Gift wrap",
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
                            onCheckedChange = { x45 ->
                                x46(skPayload(M3CheckableListItemChangeEvent(`value` = x45)))
                            },
                            onLongClick = latestEvent(scope) {
                                var error: DslErrorView<Any?>? = null
                                try {
                                    state = state.copy(held = "gift")
                                } catch (x47: Throwable) {
                                    if (x47 is kotlinx.coroutines.CancellationException) {
                                        throw x47
                                    }
                                    if (error == null) {
                                        error = catchError(
                                            x47,
                                            "ShowroomButtons: element buttonsTicked: events.longClick",
                                            "assign held",
                                        )
                                    }
                                }
                            },
                        )
                    }
                    Host(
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
Imports: import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.SegmentedListItem (buttonsSegmentMug) (dsl-screen-kit-android))
DSL:
```
id: buttonsSegmentMug
element: driver
driver: m3
ref: m3.SegmentedListItem
props: {}
children: []
slots:
  headlineContent:
    id: buttonsSegmentMugText
    element: Text
    props:
      text: '"Mug"'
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
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomButtons.kt
                            Host(id = "buttonsSegmentMug") {
...
                                            count = 2,
                                        ),
                                    content = {
                                        Host(id = "buttonsSegmentMugText") {
                                            Text(
                                                text = "Mug",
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
                                            state = state.copy(opened = "mug")
                                        } catch (x48: Throwable) {
                                            if (x48 is kotlinx.coroutines.CancellationException) {
                                                throw x48
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x48,
                                                    "ShowroomButtons: element buttonsSegmentMug: events.click",
                                                    "assign opened",
                                                )
                                            }
                                        }
                                    },
                                    onLongClick = latestEvent(scope) {
                                        var error: DslErrorView<Any?>? = null
                                        try {
                                            state = state.copy(held = "mug")
                                        } catch (x49: Throwable) {
                                            if (x49 is kotlinx.coroutines.CancellationException) {
                                                throw x49
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x49,
                                                    "ShowroomButtons: element buttonsSegmentMug: events.longClick",
                                                    "assign held",
                                                )
                                            }
                                        }
                                    },
                                )
                            }
                            Host(id = "buttonsSegmentKettle") {
                                androidx.compose.material3.SegmentedListItem(
                                    shapes = androidx.compose.material3.ListItemDefaults
                                        .segmentedShapes(
                                            index = 1,
                                            count = 2,
```
Imports: import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor
##### driver.m3 (m3.MediumFlexibleTopAppBar (barsMediumTop) (dsl-screen-kit-android))
DSL:
```
id: barsMediumTop
element: driver
driver: m3
ref: m3.MediumFlexibleTopAppBar
props:
  titleHorizontalAlignment: '"Start"'
children: []
slots:
  title:
    id: barsMediumTopTitle
    element: Text
    props:
      text: '"Orders"'
  subtitle:
    id: barsMediumTopSubtitle
    element: Text
    props:
      text: '${"Last action: " + state.action}'
  navigationIcon:
    id: barsMediumTopBack
    element: driver
    driver: m3
    ref: m3.IconButton
    props: {}
    children:
      - id: barsMediumTopBackIcon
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
  actions:
    id: barsMediumTopSearch
    element: driver
    driver: m3
    ref: m3.IconButton
    props: {}
    children:
      - id: barsMediumTopSearchIcon
        element: Icon
        props:
          icon:
            icon:
              set: '"material"'
              name: '"search"'
    slots: {}
    events:
      click:
        assign:
          - path: gapOpen
            value: 'true'
        routes: []
events: {}
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomBars.kt
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.LocalNavigation
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.LocalNavigationOwner
...
        val navigation = LocalNavigation.current
        val navigationOwner = LocalNavigationOwner.current
...
                        id = "barsMediumTop",
                        modifier = Modifier
                            .fillMaxWidth()
                            .skHostAxes(SkHostAxes(fillWidth = true, hugHeight = true)),
                    ) {
                        androidx.compose.material3.MediumFlexibleTopAppBar(
                            titleHorizontalAlignment = androidx.compose.ui.Alignment.Start,
                            title = {
                                Host(id = "barsMediumTopTitle") {
                                    Text(
                                        text = "Orders",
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
                            subtitle = {
                                Host(id = "barsMediumTopSubtitle") {
                                    Text(
                                        text = ("Last action: " + state.action),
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
                                Host(id = "barsMediumTopBack") {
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
                                                        "ShowroomBars: element barsMediumTopBack: events.click",
                                                        "route 0",
                                                    )
                                                }
                                            }
                                        },
                                    ) {
                                        Host(id = "barsMediumTopBackIcon") {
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
                            actions = {
                                Host(id = "barsMediumTopSearch") {
                                    androidx.compose.material3.IconButton(
                                        onClick = latestEvent(scope) {
                                            var error: DslErrorView<Any?>? = null
                                            try {
                                                state = state.copy(gapOpen = true)
                                            } catch (x2: Throwable) {
                                                if (
                                                    x2 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x2
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x2,
                                                        "ShowroomBars: element barsMediumTopSearch: events.click",
                                                        "assign gapOpen",
                                                    )
                                                }
                                            }
                                        },
                                    ) {
                                        Host(id = "barsMediumTopSearchIcon") {
                                            Icon(
                                                icon = SkIconStyle(
                                                    SkIconRef("material", "search"),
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
                                                } catch (x7: Throwable) {
...
                                                        x7 is kotlinx.coroutines.CancellationException
...
                                                        throw x7
...
                                                            x7,
...
                                                    } catch (x8: Throwable) {
...
                                                            x8 is kotlinx.coroutines.CancellationException
...
                                                            throw x8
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
                                                    } catch (x10: Throwable) {
...
                                                            x10 is kotlinx.coroutines.CancellationException
...
                                                            throw x10
...
                                                                x10,
...
                                                } catch (x11: Throwable) {
...
                                                        x11 is kotlinx.coroutines.CancellationException
...
                                                        throw x11
...
                                                            x11,
...
                        val x12 = state.gapOpen
                        val x13 = androidx.compose.material3.rememberSearchBarWithGapState(
                            initialValue = if (x12) {
...
                        LaunchedEffect(x12) {
                            if (x12) {
                                x13.animateToExpanded()
...
                                x13.animateToCollapsed()
...
                        val x18: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x15 ->
...
                                    Validators.check1(x15, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x15)
                                } catch (x16: Throwable) {
                                    if (x16 is kotlinx.coroutines.CancellationException) {
                                        throw x16
...
                                            x16,
...
                                } catch (x14: Throwable) {
                                    if (x14 is kotlinx.coroutines.CancellationException) {
                                        throw x14
...
                                            x14,
...
                        LaunchedEffect(x13) {
                            snapshotFlow { x13.currentValue }.drop(1).collect { x17 ->
                                x18(
...
                                                x17 == androidx.compose.material3.SearchBarValue.Expanded,
...
                        val x24: @Composable () -> Unit = {
...
                                val x23: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x20 ->
...
                                            Validators.check3(x20, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema5>(x20)
                                        } catch (x21: Throwable) {
                                            if (x21 is kotlinx.coroutines.CancellationException) {
                                                throw x21
...
                                                    x21,
...
                                        } catch (x19: Throwable) {
                                            if (x19 is kotlinx.coroutines.CancellationException) {
                                                throw x19
...
                                                    x19,
...
                                    onValueChange = { x22 ->
                                        x23(skPayload(M3TextFieldChangeEvent(`value` = x22)))
...
                        androidx.compose.material3.SearchBar(state = x13, inputField = x24)
...
                            state = x13,
                            inputField = x24,
...
                        val x25 = state.containedOpen
                        val x26 = androidx.compose.material3.rememberContainedSearchBarState(
                            initialValue = if (x25) {
...
                        LaunchedEffect(x25) {
                            if (x25) {
                                x26.animateToExpanded()
...
                                x26.animateToCollapsed()
...
                        val x31: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x28 ->
...
                                    Validators.check1(x28, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x28)
                                } catch (x29: Throwable) {
                                    if (x29 is kotlinx.coroutines.CancellationException) {
                                        throw x29
...
                                            x29,
...
                                } catch (x27: Throwable) {
                                    if (x27 is kotlinx.coroutines.CancellationException) {
                                        throw x27
...
                                            x27,
...
                        LaunchedEffect(x26) {
                            snapshotFlow { x26.currentValue }.drop(1).collect { x30 ->
                                x31(
...
                                                x30 == androidx.compose.material3.SearchBarValue.Expanded,
...
                        val x37: @Composable () -> Unit = {
...
                                val x36: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x33 ->
...
                                            Validators.check3(x33, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema5>(x33)
                                        } catch (x34: Throwable) {
                                            if (x34 is kotlinx.coroutines.CancellationException) {
                                                throw x34
...
                                                    x34,
...
                                        } catch (x32: Throwable) {
                                            if (x32 is kotlinx.coroutines.CancellationException) {
                                                throw x32
...
                                                    x32,
...
                                    onValueChange = { x35 ->
                                        x36(skPayload(M3TextFieldChangeEvent(`value` = x35)))
...
                        androidx.compose.material3.SearchBar(state = x26, inputField = x37)
...
                            state = x26,
                            inputField = x37,
...
                                        } catch (x38: Throwable) {
                                            if (x38 is kotlinx.coroutines.CancellationException) {
                                                throw x38
...
                                                    x38,
...
                                        } catch (x39: Throwable) {
                                            if (x39 is kotlinx.coroutines.CancellationException) {
                                                throw x39
...
                                                    x39,
...
                                        } catch (x40: Throwable) {
                                            if (x40 is kotlinx.coroutines.CancellationException) {
                                                throw x40
...
                                                    x40,
```
Imports: import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.LocalNavigation; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.LocalNavigationOwner; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.LargeFlexibleTopAppBar (barsLargeTop) (dsl-screen-kit-android))
DSL:
```
id: barsLargeTop
element: driver
driver: m3
ref: m3.LargeFlexibleTopAppBar
props:
  titleHorizontalAlignment: '"CenterHorizontally"'
children: []
slots:
  title:
    id: barsLargeTopTitle
    element: Text
    props:
      text: '"Basket"'
  subtitle:
    id: barsLargeTopSubtitle
    element: Text
    props:
      text: '"Three items"'
events: {}
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomBars.kt
                        id = "barsLargeTop",
                        modifier = Modifier
                            .fillMaxWidth()
                            .skHostAxes(SkHostAxes(fillWidth = true, hugHeight = true)),
                    ) {
                        androidx.compose.material3.LargeFlexibleTopAppBar(
                            titleHorizontalAlignment =
                                androidx.compose.ui.Alignment.CenterHorizontally,
                            title = {
                                Host(id = "barsLargeTopTitle") {
                                    Text(
                                        text = "Basket",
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
                            subtitle = {
                                Host(id = "barsLargeTopSubtitle") {
                                    Text(
                                        text = "Three items",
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
                    Host(
```
Imports: import androidx.compose.ui.Modifier; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor
##### driver.m3 (m3.TwoRowsTopAppBar (barsTwoRows) (dsl-screen-kit-android))
DSL:
```
id: barsTwoRows
element: driver
driver: m3
ref: m3.TwoRowsTopAppBar
props:
  titleHorizontalAlignment: '"End"'
children: []
slots:
  title:
    id: barsTwoRowsTitle
    element: Text
    props:
      text: '"Receipts"'
  navigationIcon:
    id: barsTwoRowsMenu
    element: driver
    driver: m3
    ref: m3.IconButton
    props: {}
    children:
      - id: barsTwoRowsMenuIcon
        element: Icon
        props:
          icon:
            icon:
              set: '"material"'
              name: '"menu"'
    slots: {}
    events:
      click:
        assign:
          - path: action
            value: '"menu"'
        routes: []
events: {}
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomBars.kt
                        id = "barsTwoRows",
                        modifier = Modifier
                            .fillMaxWidth()
                            .skHostAxes(SkHostAxes(fillWidth = true, hugHeight = true)),
                    ) {
                        androidx.compose.material3.TwoRowsTopAppBar(
                            titleHorizontalAlignment = androidx.compose.ui.Alignment.End,
                            title = {
                                Host(id = "barsTwoRowsTitle") {
                                    Text(
                                        text = "Receipts",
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
                                Host(id = "barsTwoRowsMenu") {
                                    androidx.compose.material3.IconButton(
                                        onClick = latestEvent(scope) {
                                            var error: DslErrorView<Any?>? = null
                                            try {
                                                state = state.copy(action = "menu")
                                            } catch (x3: Throwable) {
                                                if (
                                                    x3 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x3
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x3,
                                                        "ShowroomBars: element barsTwoRowsMenu: events.click",
                                                        "assign action",
                                                    )
                                                }
                                            }
                                        },
                                    ) {
                                        Host(id = "barsTwoRowsMenuIcon") {
                                            Icon(
                                                icon = SkIconStyle(
                                                    SkIconRef("material", "menu"),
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
                                                } catch (x7: Throwable) {
...
                                                        x7 is kotlinx.coroutines.CancellationException
...
                                                        throw x7
...
                                                            x7,
...
                                                    } catch (x8: Throwable) {
...
                                                            x8 is kotlinx.coroutines.CancellationException
...
                                                            throw x8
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
                                                    } catch (x10: Throwable) {
...
                                                            x10 is kotlinx.coroutines.CancellationException
...
                                                            throw x10
...
                                                                x10,
...
                                                } catch (x11: Throwable) {
...
                                                        x11 is kotlinx.coroutines.CancellationException
...
                                                        throw x11
...
                                                            x11,
...
                        val x12 = state.gapOpen
                        val x13 = androidx.compose.material3.rememberSearchBarWithGapState(
                            initialValue = if (x12) {
...
                        LaunchedEffect(x12) {
                            if (x12) {
                                x13.animateToExpanded()
...
                                x13.animateToCollapsed()
...
                        val x18: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x15 ->
...
                                    Validators.check1(x15, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x15)
                                } catch (x16: Throwable) {
                                    if (x16 is kotlinx.coroutines.CancellationException) {
                                        throw x16
...
                                            x16,
...
                                } catch (x14: Throwable) {
                                    if (x14 is kotlinx.coroutines.CancellationException) {
                                        throw x14
...
                                            x14,
...
                        LaunchedEffect(x13) {
                            snapshotFlow { x13.currentValue }.drop(1).collect { x17 ->
                                x18(
...
                                                x17 == androidx.compose.material3.SearchBarValue.Expanded,
...
                        val x24: @Composable () -> Unit = {
...
                                val x23: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x20 ->
...
                                            Validators.check3(x20, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema5>(x20)
                                        } catch (x21: Throwable) {
                                            if (x21 is kotlinx.coroutines.CancellationException) {
                                                throw x21
...
                                                    x21,
...
                                        } catch (x19: Throwable) {
                                            if (x19 is kotlinx.coroutines.CancellationException) {
                                                throw x19
...
                                                    x19,
...
                                    onValueChange = { x22 ->
                                        x23(skPayload(M3TextFieldChangeEvent(`value` = x22)))
...
                        androidx.compose.material3.SearchBar(state = x13, inputField = x24)
...
                            state = x13,
                            inputField = x24,
...
                        val x25 = state.containedOpen
                        val x26 = androidx.compose.material3.rememberContainedSearchBarState(
                            initialValue = if (x25) {
...
                        LaunchedEffect(x25) {
                            if (x25) {
                                x26.animateToExpanded()
...
                                x26.animateToCollapsed()
...
                        val x31: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x28 ->
...
                                    Validators.check1(x28, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x28)
                                } catch (x29: Throwable) {
                                    if (x29 is kotlinx.coroutines.CancellationException) {
                                        throw x29
...
                                            x29,
...
                                } catch (x27: Throwable) {
                                    if (x27 is kotlinx.coroutines.CancellationException) {
                                        throw x27
...
                                            x27,
...
                        LaunchedEffect(x26) {
                            snapshotFlow { x26.currentValue }.drop(1).collect { x30 ->
                                x31(
...
                                                x30 == androidx.compose.material3.SearchBarValue.Expanded,
...
                        val x37: @Composable () -> Unit = {
...
                                val x36: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x33 ->
...
                                            Validators.check3(x33, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema5>(x33)
                                        } catch (x34: Throwable) {
                                            if (x34 is kotlinx.coroutines.CancellationException) {
                                                throw x34
...
                                                    x34,
...
                                        } catch (x32: Throwable) {
                                            if (x32 is kotlinx.coroutines.CancellationException) {
                                                throw x32
...
                                                    x32,
...
                                    onValueChange = { x35 ->
                                        x36(skPayload(M3TextFieldChangeEvent(`value` = x35)))
...
                        androidx.compose.material3.SearchBar(state = x26, inputField = x37)
...
                            state = x26,
                            inputField = x37,
...
                                        } catch (x38: Throwable) {
                                            if (x38 is kotlinx.coroutines.CancellationException) {
                                                throw x38
...
                                                    x38,
...
                                        } catch (x39: Throwable) {
                                            if (x39 is kotlinx.coroutines.CancellationException) {
                                                throw x39
...
                                                    x39,
...
                                        } catch (x40: Throwable) {
                                            if (x40 is kotlinx.coroutines.CancellationException) {
                                                throw x40
...
                                                    x40,
```
Imports: import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.HorizontalFloatingToolbar (barsTools) (dsl-screen-kit-android))
DSL:
```
id: barsTools
element: driver
driver: m3
ref: m3.HorizontalFloatingToolbar
props:
  expanded: ${state.toolsOpen}
children:
  - id: barsToolsEdit
    element: driver
    driver: m3
    ref: m3.IconButton
    props: {}
    children:
      - id: barsToolsEditIcon
        element: Icon
        props:
          icon:
            icon:
              set: '"material"'
              name: '"edit"'
    slots: {}
    events:
      click:
        assign:
          - path: action
            value: '"edit"'
        routes: []
slots:
  leadingContent:
    id: barsToolsCollapse
    element: driver
    driver: m3
    ref: m3.IconButton
    props: {}
    children:
      - id: barsToolsCollapseIcon
        element: Icon
        props:
          icon:
            icon:
              set: '"material"'
              name: '"chevron_left"'
    slots: {}
    events:
      click:
        assign:
          - path: toolsOpen
            value: 'false'
        routes: []
  trailingContent:
    id: barsToolsCount
    element: Text
    props:
      text: '"3"'
events: {}
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomBars.kt
                                id = "barsTools",
                                modifier = Modifier
                                    .skHostAxes(SkHostAxes(hugHeight = true)),
                            ) {
                                androidx.compose.material3.HorizontalFloatingToolbar(
                                    expanded = state.toolsOpen,
                                    leadingContent = {
                                        Host(id = "barsToolsCollapse") {
                                            androidx.compose.material3.IconButton(
                                                onClick = latestEvent(scope) {
                                                    var error: DslErrorView<Any?>? = null
                                                    try {
                                                        state = state.copy(toolsOpen = false)
                                                    } catch (x4: Throwable) {
                                                        if (
                                                            x4 is kotlinx.coroutines.CancellationException
                                                        ) {
                                                            throw x4
                                                        }
                                                        if (error == null) {
                                                            error = catchError(
                                                                x4,
                                                                "ShowroomBars: element barsToolsCollapse: events.click",
                                                                "assign toolsOpen",
                                                            )
                                                        }
                                                    }
                                                },
                                            ) {
                                                Host(id = "barsToolsCollapseIcon") {
                                                    Icon(
                                                        icon = SkIconStyle(
                                                            SkIconRef("material", "chevron_left"),
                                                            24f,
                                                            null,
                                                        ),
                                                        iconColor = parseColor(colors.primaryText),
                                                    )
                                                }
                                            }
                                        }
                                    },
                                    trailingContent = {
                                        Host(id = "barsToolsCount") {
                                            Text(
                                                text = "3",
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
                                ) {
                                    Host(id = "barsToolsEdit") {
                                        androidx.compose.material3.IconButton(
                                            onClick = latestEvent(scope) {
                                                var error: DslErrorView<Any?>? = null
                                                try {
                                                    state = state.copy(action = "edit")
                                                } catch (x5: Throwable) {
                                                    if (
                                                        x5 is kotlinx.coroutines.CancellationException
                                                    ) {
                                                        throw x5
                                                    }
                                                    if (error == null) {
                                                        error = catchError(
                                                            x5,
                                                            "ShowroomBars: element barsToolsEdit: events.click",
                                                            "assign action",
                                                        )
                                                    }
                                                }
                                            },
                                        ) {
                                            Host(id = "barsToolsEditIcon") {
                                                Icon(
                                                    icon = SkIconStyle(
                                                        SkIconRef("material", "edit"),
                                                        24f,
                                                        null,
                                                    ),
                                                    iconColor = parseColor(colors.primaryText),
                                                )
                                            }
                                        }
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
                                                } catch (x7: Throwable) {
...
                                                        x7 is kotlinx.coroutines.CancellationException
...
                                                        throw x7
...
                                                            x7,
...
                                                    } catch (x8: Throwable) {
...
                                                            x8 is kotlinx.coroutines.CancellationException
...
                                                            throw x8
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
                                                    } catch (x10: Throwable) {
...
                                                            x10 is kotlinx.coroutines.CancellationException
...
                                                            throw x10
...
                                                                x10,
...
                                                } catch (x11: Throwable) {
...
                                                        x11 is kotlinx.coroutines.CancellationException
...
                                                        throw x11
...
                                                            x11,
...
                        val x12 = state.gapOpen
                        val x13 = androidx.compose.material3.rememberSearchBarWithGapState(
                            initialValue = if (x12) {
...
                        LaunchedEffect(x12) {
                            if (x12) {
                                x13.animateToExpanded()
...
                                x13.animateToCollapsed()
...
                        val x18: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x15 ->
...
                                    Validators.check1(x15, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x15)
                                } catch (x16: Throwable) {
                                    if (x16 is kotlinx.coroutines.CancellationException) {
                                        throw x16
...
                                            x16,
...
                                } catch (x14: Throwable) {
                                    if (x14 is kotlinx.coroutines.CancellationException) {
                                        throw x14
...
                                            x14,
...
                        LaunchedEffect(x13) {
                            snapshotFlow { x13.currentValue }.drop(1).collect { x17 ->
                                x18(
...
                                                x17 == androidx.compose.material3.SearchBarValue.Expanded,
...
                        val x24: @Composable () -> Unit = {
...
                                val x23: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x20 ->
...
                                            Validators.check3(x20, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema5>(x20)
                                        } catch (x21: Throwable) {
                                            if (x21 is kotlinx.coroutines.CancellationException) {
                                                throw x21
...
                                                    x21,
...
                                        } catch (x19: Throwable) {
                                            if (x19 is kotlinx.coroutines.CancellationException) {
                                                throw x19
...
                                                    x19,
...
                                    onValueChange = { x22 ->
                                        x23(skPayload(M3TextFieldChangeEvent(`value` = x22)))
...
                        androidx.compose.material3.SearchBar(state = x13, inputField = x24)
...
                            state = x13,
                            inputField = x24,
...
                        val x25 = state.containedOpen
                        val x26 = androidx.compose.material3.rememberContainedSearchBarState(
                            initialValue = if (x25) {
...
                        LaunchedEffect(x25) {
                            if (x25) {
                                x26.animateToExpanded()
...
                                x26.animateToCollapsed()
...
                        val x31: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x28 ->
...
                                    Validators.check1(x28, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x28)
                                } catch (x29: Throwable) {
                                    if (x29 is kotlinx.coroutines.CancellationException) {
                                        throw x29
...
                                            x29,
...
                                } catch (x27: Throwable) {
                                    if (x27 is kotlinx.coroutines.CancellationException) {
                                        throw x27
...
                                            x27,
...
                        LaunchedEffect(x26) {
                            snapshotFlow { x26.currentValue }.drop(1).collect { x30 ->
                                x31(
...
                                                x30 == androidx.compose.material3.SearchBarValue.Expanded,
...
                        val x37: @Composable () -> Unit = {
...
                                val x36: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x33 ->
...
                                            Validators.check3(x33, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema5>(x33)
                                        } catch (x34: Throwable) {
                                            if (x34 is kotlinx.coroutines.CancellationException) {
                                                throw x34
...
                                                    x34,
...
                                        } catch (x32: Throwable) {
                                            if (x32 is kotlinx.coroutines.CancellationException) {
                                                throw x32
...
                                                    x32,
...
                                    onValueChange = { x35 ->
                                        x36(skPayload(M3TextFieldChangeEvent(`value` = x35)))
...
                        androidx.compose.material3.SearchBar(state = x26, inputField = x37)
...
                            state = x26,
                            inputField = x37,
...
                                        } catch (x38: Throwable) {
                                            if (x38 is kotlinx.coroutines.CancellationException) {
                                                throw x38
...
                                                    x38,
...
                                        } catch (x39: Throwable) {
                                            if (x39 is kotlinx.coroutines.CancellationException) {
                                                throw x39
...
                                                    x39,
...
                                        } catch (x40: Throwable) {
                                            if (x40 is kotlinx.coroutines.CancellationException) {
                                                throw x40
...
                                                    x40,
```
Imports: import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.HorizontalFloatingToolbarWithFab (barsToolsFab) (dsl-screen-kit-android))
DSL:
```
id: barsToolsFab
element: driver
driver: m3
ref: m3.HorizontalFloatingToolbarWithFab
props:
  expanded: ${state.toolsOpen}
  floatingActionButtonPosition: '"Start"'
children:
  - id: barsToolsFabShare
    element: driver
    driver: m3
    ref: m3.IconButton
    props: {}
    children:
      - id: barsToolsFabShareIcon
        element: Icon
        props:
          icon:
            icon:
              set: '"material"'
              name: '"share"'
    slots: {}
    events:
      click:
        assign:
          - path: action
            value: '"share"'
        routes: []
slots:
  floatingActionButton:
    id: barsToolsFabButton
    element: driver
    driver: m3
    ref: m3.FloatingActionButton
    props: {}
    children:
      - id: barsToolsFabButtonIcon
        element: Icon
        props:
          icon:
            icon:
              set: '"material"'
              name: '"tune"'
    slots: {}
    events:
      click:
        assign:
          - path: toolsOpen
            value: ${state.toolsOpen == false}
        routes: []
events: {}
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/elements/Icons.kt
private val glyphMaterialTune: ImageVector by lazy {
    skGlyph(
        24f,
        24f,
        SkGlyphPath("M3 17v2h6v-2zM3 5v2h10V5zm10 16v-2h8v-2h-8v-2h-2v6zM7 9v2H3v2h4v2h2V9zm1" +
            "4 4v-2H11v2zm-6-4h2V7h4V5h-4V3h-2z"),
    )
}
...
        "material:tune" -> glyphMaterialTune
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomBars.kt
                            Host(
                                id = "barsToolsFab",
                                modifier = Modifier
                                    .skHostAxes(SkHostAxes(hugHeight = true)),
                            ) {
                                androidx.compose.material3.HorizontalFloatingToolbar(
                                    expanded = state.toolsOpen,
                                    floatingActionButtonPosition =
                                        androidx.compose.material3
                                            .FloatingToolbarHorizontalFabPosition.Start,
                                    floatingActionButton = {
                                        Host(id = "barsToolsFabButton") {
                                            androidx.compose.material3.FloatingActionButton(
                                                onClick = latestEvent(scope) {
                                                    var error: DslErrorView<Any?>? = null
                                                    try {
                                                        state = state.copy(
                                                            toolsOpen = (state.toolsOpen == false),
                                                        )
                                                    } catch (x6: Throwable) {
                                                        if (
                                                            x6 is kotlinx.coroutines.CancellationException
                                                        ) {
                                                            throw x6
                                                        }
                                                        if (error == null) {
                                                            error = catchError(
                                                                x6,
                                                                "ShowroomBars: element barsToolsFabButton: events.click",
                                                                "assign toolsOpen",
                                                            )
                                                        }
                                                    }
                                                },
                                            ) {
                                                Host(id = "barsToolsFabButtonIcon") {
                                                    Icon(
                                                        icon = SkIconStyle(
                                                            SkIconRef("material", "tune"),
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
                                    Host(id = "barsToolsFabShare") {
                                        androidx.compose.material3.IconButton(
                                            onClick = latestEvent(scope) {
                                                var error: DslErrorView<Any?>? = null
                                                try {
                                                    state = state.copy(action = "share")
                                                } catch (x7: Throwable) {
                                                    if (
                                                        x7 is kotlinx.coroutines.CancellationException
                                                    ) {
                                                        throw x7
                                                    }
                                                    if (error == null) {
                                                        error = catchError(
                                                            x7,
                                                            "ShowroomBars: element barsToolsFabShare: events.click",
                                                            "assign action",
                                                        )
                                                    }
                                                }
                                            },
                                        ) {
                                            Host(id = "barsToolsFabShareIcon") {
                                                Icon(
                                                    icon = SkIconStyle(
                                                        SkIconRef("material", "share"),
                                                        24f,
                                                        null,
                                                    ),
                                                    iconColor = parseColor(colors.primaryText),
                                                )
                                            }
                                        }
                                    }
                                }
                            }
...
                                                    } catch (x8: Throwable) {
...
                                                            x8 is kotlinx.coroutines.CancellationException
...
                                                            throw x8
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
                                                    } catch (x10: Throwable) {
...
                                                            x10 is kotlinx.coroutines.CancellationException
...
                                                            throw x10
...
                                                                x10,
...
                                                } catch (x11: Throwable) {
...
                                                        x11 is kotlinx.coroutines.CancellationException
...
                                                        throw x11
...
                                                            x11,
...
                        val x12 = state.gapOpen
                        val x13 = androidx.compose.material3.rememberSearchBarWithGapState(
                            initialValue = if (x12) {
...
                        LaunchedEffect(x12) {
                            if (x12) {
                                x13.animateToExpanded()
...
                                x13.animateToCollapsed()
...
                        val x18: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x15 ->
...
                                    Validators.check1(x15, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x15)
                                } catch (x16: Throwable) {
                                    if (x16 is kotlinx.coroutines.CancellationException) {
                                        throw x16
...
                                            x16,
...
                                } catch (x14: Throwable) {
                                    if (x14 is kotlinx.coroutines.CancellationException) {
                                        throw x14
...
                                            x14,
...
                        LaunchedEffect(x13) {
                            snapshotFlow { x13.currentValue }.drop(1).collect { x17 ->
                                x18(
...
                                                x17 == androidx.compose.material3.SearchBarValue.Expanded,
...
                        val x24: @Composable () -> Unit = {
...
                                val x23: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x20 ->
...
                                            Validators.check3(x20, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema5>(x20)
                                        } catch (x21: Throwable) {
                                            if (x21 is kotlinx.coroutines.CancellationException) {
                                                throw x21
...
                                                    x21,
...
                                        } catch (x19: Throwable) {
                                            if (x19 is kotlinx.coroutines.CancellationException) {
                                                throw x19
...
                                                    x19,
...
                                    onValueChange = { x22 ->
                                        x23(skPayload(M3TextFieldChangeEvent(`value` = x22)))
...
                        androidx.compose.material3.SearchBar(state = x13, inputField = x24)
...
                            state = x13,
                            inputField = x24,
...
                        val x25 = state.containedOpen
                        val x26 = androidx.compose.material3.rememberContainedSearchBarState(
                            initialValue = if (x25) {
...
                        LaunchedEffect(x25) {
                            if (x25) {
                                x26.animateToExpanded()
...
                                x26.animateToCollapsed()
...
                        val x31: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x28 ->
...
                                    Validators.check1(x28, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x28)
                                } catch (x29: Throwable) {
                                    if (x29 is kotlinx.coroutines.CancellationException) {
                                        throw x29
...
                                            x29,
...
                                } catch (x27: Throwable) {
                                    if (x27 is kotlinx.coroutines.CancellationException) {
                                        throw x27
...
                                            x27,
...
                        LaunchedEffect(x26) {
                            snapshotFlow { x26.currentValue }.drop(1).collect { x30 ->
                                x31(
...
                                                x30 == androidx.compose.material3.SearchBarValue.Expanded,
...
                        val x37: @Composable () -> Unit = {
...
                                val x36: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x33 ->
...
                                            Validators.check3(x33, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema5>(x33)
                                        } catch (x34: Throwable) {
                                            if (x34 is kotlinx.coroutines.CancellationException) {
                                                throw x34
...
                                                    x34,
...
                                        } catch (x32: Throwable) {
                                            if (x32 is kotlinx.coroutines.CancellationException) {
                                                throw x32
...
                                                    x32,
...
                                    onValueChange = { x35 ->
                                        x36(skPayload(M3TextFieldChangeEvent(`value` = x35)))
...
                        androidx.compose.material3.SearchBar(state = x26, inputField = x37)
...
                            state = x26,
                            inputField = x37,
...
                                        } catch (x38: Throwable) {
                                            if (x38 is kotlinx.coroutines.CancellationException) {
                                                throw x38
...
                                                    x38,
...
                                        } catch (x39: Throwable) {
                                            if (x39 is kotlinx.coroutines.CancellationException) {
                                                throw x39
...
                                                    x39,
...
                                        } catch (x40: Throwable) {
                                            if (x40 is kotlinx.coroutines.CancellationException) {
                                                throw x40
...
                                                    x40,
```
Imports: import androidx.compose.ui.graphics.vector.ImageVector; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.FloatingActionButton (barsToolsFabButton) (dsl-screen-kit-android))
DSL:
```
id: barsToolsFabButton
element: driver
driver: m3
ref: m3.FloatingActionButton
props: {}
children:
  - id: barsToolsFabButtonIcon
    element: Icon
    props:
      icon:
        icon:
          set: '"material"'
          name: '"tune"'
slots: {}
events:
  click:
    assign:
      - path: toolsOpen
        value: ${state.toolsOpen == false}
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/elements/Icons.kt
private val glyphMaterialTune: ImageVector by lazy {
    skGlyph(
        24f,
        24f,
        SkGlyphPath("M3 17v2h6v-2zM3 5v2h10V5zm10 16v-2h8v-2h-8v-2h-2v6zM7 9v2H3v2h4v2h2V9zm1" +
            "4 4v-2H11v2zm-6-4h2V7h4V5h-4V3h-2z"),
    )
}
...
        "material:tune" -> glyphMaterialTune
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomBars.kt
                                    floatingActionButton = {
                                        Host(id = "barsToolsFabButton") {
                                            androidx.compose.material3.FloatingActionButton(
                                                onClick = latestEvent(scope) {
                                                    var error: DslErrorView<Any?>? = null
                                                    try {
                                                        state = state.copy(
                                                            toolsOpen = (state.toolsOpen == false),
                                                        )
                                                    } catch (x6: Throwable) {
                                                        if (
                                                            x6 is kotlinx.coroutines.CancellationException
                                                        ) {
                                                            throw x6
                                                        }
                                                        if (error == null) {
                                                            error = catchError(
                                                                x6,
                                                                "ShowroomBars: element barsToolsFabButton: events.click",
                                                                "assign toolsOpen",
                                                            )
                                                        }
                                                    }
                                                },
                                            ) {
                                                Host(id = "barsToolsFabButtonIcon") {
                                                    Icon(
                                                        icon = SkIconStyle(
                                                            SkIconRef("material", "tune"),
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
                                                } catch (x7: Throwable) {
...
                                                        x7 is kotlinx.coroutines.CancellationException
...
                                                        throw x7
...
                                                            x7,
...
                                                    } catch (x8: Throwable) {
...
                                                            x8 is kotlinx.coroutines.CancellationException
...
                                                            throw x8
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
                                                    } catch (x10: Throwable) {
...
                                                            x10 is kotlinx.coroutines.CancellationException
...
                                                            throw x10
...
                                                                x10,
...
                                                } catch (x11: Throwable) {
...
                                                        x11 is kotlinx.coroutines.CancellationException
...
                                                        throw x11
...
                                                            x11,
...
                        val x12 = state.gapOpen
                        val x13 = androidx.compose.material3.rememberSearchBarWithGapState(
                            initialValue = if (x12) {
...
                        LaunchedEffect(x12) {
                            if (x12) {
                                x13.animateToExpanded()
...
                                x13.animateToCollapsed()
...
                        val x18: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x15 ->
...
                                    Validators.check1(x15, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x15)
                                } catch (x16: Throwable) {
                                    if (x16 is kotlinx.coroutines.CancellationException) {
                                        throw x16
...
                                            x16,
...
                                } catch (x14: Throwable) {
                                    if (x14 is kotlinx.coroutines.CancellationException) {
                                        throw x14
...
                                            x14,
...
                        LaunchedEffect(x13) {
                            snapshotFlow { x13.currentValue }.drop(1).collect { x17 ->
                                x18(
...
                                                x17 == androidx.compose.material3.SearchBarValue.Expanded,
...
                        val x24: @Composable () -> Unit = {
...
                                val x23: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x20 ->
...
                                            Validators.check3(x20, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema5>(x20)
                                        } catch (x21: Throwable) {
                                            if (x21 is kotlinx.coroutines.CancellationException) {
                                                throw x21
...
                                                    x21,
...
                                        } catch (x19: Throwable) {
                                            if (x19 is kotlinx.coroutines.CancellationException) {
                                                throw x19
...
                                                    x19,
...
                                    onValueChange = { x22 ->
                                        x23(skPayload(M3TextFieldChangeEvent(`value` = x22)))
...
                        androidx.compose.material3.SearchBar(state = x13, inputField = x24)
...
                            state = x13,
                            inputField = x24,
...
                        val x25 = state.containedOpen
                        val x26 = androidx.compose.material3.rememberContainedSearchBarState(
                            initialValue = if (x25) {
...
                        LaunchedEffect(x25) {
                            if (x25) {
                                x26.animateToExpanded()
...
                                x26.animateToCollapsed()
...
                        val x31: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x28 ->
...
                                    Validators.check1(x28, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x28)
                                } catch (x29: Throwable) {
                                    if (x29 is kotlinx.coroutines.CancellationException) {
                                        throw x29
...
                                            x29,
...
                                } catch (x27: Throwable) {
                                    if (x27 is kotlinx.coroutines.CancellationException) {
                                        throw x27
...
                                            x27,
...
                        LaunchedEffect(x26) {
                            snapshotFlow { x26.currentValue }.drop(1).collect { x30 ->
                                x31(
...
                                                x30 == androidx.compose.material3.SearchBarValue.Expanded,
...
                        val x37: @Composable () -> Unit = {
...
                                val x36: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x33 ->
...
                                            Validators.check3(x33, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema5>(x33)
                                        } catch (x34: Throwable) {
                                            if (x34 is kotlinx.coroutines.CancellationException) {
                                                throw x34
...
                                                    x34,
...
                                        } catch (x32: Throwable) {
                                            if (x32 is kotlinx.coroutines.CancellationException) {
                                                throw x32
...
                                                    x32,
...
                                    onValueChange = { x35 ->
                                        x36(skPayload(M3TextFieldChangeEvent(`value` = x35)))
...
                        androidx.compose.material3.SearchBar(state = x26, inputField = x37)
...
                            state = x26,
                            inputField = x37,
...
                                        } catch (x38: Throwable) {
                                            if (x38 is kotlinx.coroutines.CancellationException) {
                                                throw x38
...
                                                    x38,
...
                                        } catch (x39: Throwable) {
                                            if (x39 is kotlinx.coroutines.CancellationException) {
                                                throw x39
...
                                                    x39,
...
                                        } catch (x40: Throwable) {
                                            if (x40 is kotlinx.coroutines.CancellationException) {
                                                throw x40
...
                                                    x40,
```
Imports: import androidx.compose.ui.graphics.vector.ImageVector; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.VerticalFloatingToolbar (barsSideTools) (dsl-screen-kit-android))
DSL:
```
id: barsSideTools
element: driver
driver: m3
ref: m3.VerticalFloatingToolbar
props:
  expanded: ${state.sideOpen}
children:
  - id: barsSideToolsZoom
    element: driver
    driver: m3
    ref: m3.IconButton
    props: {}
    children:
      - id: barsSideToolsZoomIcon
        element: Icon
        props:
          icon:
            icon:
              set: '"material"'
              name: '"zoom_in"'
    slots: {}
    events:
      click:
        assign:
          - path: action
            value: '"zoom"'
        routes: []
slots:
  trailingContent:
    id: barsSideToolsOpen
    element: driver
    driver: m3
    ref: m3.IconButton
    props: {}
    children:
      - id: barsSideToolsOpenIcon
        element: Icon
        props:
          icon:
            icon:
              set: '"material"'
              name: '"expand_more"'
    slots: {}
    events:
      click:
        assign:
          - path: sideOpen
            value: ${state.sideOpen == false}
        routes: []
events: {}
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/elements/Icons.kt
private val glyphMaterialZoomIn: ImageVector by lazy {
    skGlyph(
        24f,
        24f,
        SkGlyphPath("M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3" +
            "S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99" +
            "L20.49 19zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 " +
            "14 9.5 14"),
        SkGlyphPath("M12 10h-2v2H9v-2H7V9h2V7h1v2h2z"),
    )
}
...
        "material:zoom_in" -> glyphMaterialZoomIn
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomBars.kt
                                id = "barsSideTools",
                                modifier = Modifier
                                    .skHostAxes(SkHostAxes(hugWidth = true)),
                            ) {
                                androidx.compose.material3.VerticalFloatingToolbar(
                                    expanded = state.sideOpen,
                                    trailingContent = {
                                        Host(id = "barsSideToolsOpen") {
                                            androidx.compose.material3.IconButton(
                                                onClick = latestEvent(scope) {
                                                    var error: DslErrorView<Any?>? = null
                                                    try {
                                                        state = state.copy(
                                                            sideOpen = (state.sideOpen == false),
                                                        )
                                                    } catch (x8: Throwable) {
                                                        if (
                                                            x8 is kotlinx.coroutines.CancellationException
                                                        ) {
                                                            throw x8
                                                        }
                                                        if (error == null) {
                                                            error = catchError(
                                                                x8,
                                                                "ShowroomBars: element barsSideToolsOpen: events.click",
                                                                "assign sideOpen",
                                                            )
                                                        }
                                                    }
                                                },
                                            ) {
                                                Host(id = "barsSideToolsOpenIcon") {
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
                                ) {
                                    Host(id = "barsSideToolsZoom") {
                                        androidx.compose.material3.IconButton(
                                            onClick = latestEvent(scope) {
                                                var error: DslErrorView<Any?>? = null
                                                try {
                                                    state = state.copy(action = "zoom")
                                                } catch (x9: Throwable) {
                                                    if (
                                                        x9 is kotlinx.coroutines.CancellationException
                                                    ) {
                                                        throw x9
                                                    }
                                                    if (error == null) {
                                                        error = catchError(
                                                            x9,
                                                            "ShowroomBars: element barsSideToolsZoom: events.click",
                                                            "assign action",
                                                        )
                                                    }
                                                }
                                            },
                                        ) {
                                            Host(id = "barsSideToolsZoomIcon") {
                                                Icon(
                                                    icon = SkIconStyle(
                                                        SkIconRef("material", "zoom_in"),
                                                        24f,
                                                        null,
                                                    ),
                                                    iconColor = parseColor(colors.primaryText),
                                                )
                                            }
                                        }
                                    }
                                }
                            }
                            Host(
...
                                                    } catch (x10: Throwable) {
...
                                                            x10 is kotlinx.coroutines.CancellationException
...
                                                            throw x10
...
                                                                x10,
...
                                                } catch (x11: Throwable) {
...
                                                        x11 is kotlinx.coroutines.CancellationException
...
                                                        throw x11
...
                                                            x11,
...
                        val x12 = state.gapOpen
                        val x13 = androidx.compose.material3.rememberSearchBarWithGapState(
                            initialValue = if (x12) {
...
                        LaunchedEffect(x12) {
                            if (x12) {
                                x13.animateToExpanded()
...
                                x13.animateToCollapsed()
...
                        val x18: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x15 ->
...
                                    Validators.check1(x15, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x15)
                                } catch (x16: Throwable) {
                                    if (x16 is kotlinx.coroutines.CancellationException) {
                                        throw x16
...
                                            x16,
...
                                } catch (x14: Throwable) {
                                    if (x14 is kotlinx.coroutines.CancellationException) {
                                        throw x14
...
                                            x14,
...
                        LaunchedEffect(x13) {
                            snapshotFlow { x13.currentValue }.drop(1).collect { x17 ->
                                x18(
...
                                                x17 == androidx.compose.material3.SearchBarValue.Expanded,
...
                        val x24: @Composable () -> Unit = {
...
                                val x23: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x20 ->
...
                                            Validators.check3(x20, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema5>(x20)
                                        } catch (x21: Throwable) {
                                            if (x21 is kotlinx.coroutines.CancellationException) {
                                                throw x21
...
                                                    x21,
...
                                        } catch (x19: Throwable) {
                                            if (x19 is kotlinx.coroutines.CancellationException) {
                                                throw x19
...
                                                    x19,
...
                                    onValueChange = { x22 ->
                                        x23(skPayload(M3TextFieldChangeEvent(`value` = x22)))
...
                        androidx.compose.material3.SearchBar(state = x13, inputField = x24)
...
                            state = x13,
                            inputField = x24,
...
                        val x25 = state.containedOpen
                        val x26 = androidx.compose.material3.rememberContainedSearchBarState(
                            initialValue = if (x25) {
...
                        LaunchedEffect(x25) {
                            if (x25) {
                                x26.animateToExpanded()
...
                                x26.animateToCollapsed()
...
                        val x31: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x28 ->
...
                                    Validators.check1(x28, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x28)
                                } catch (x29: Throwable) {
                                    if (x29 is kotlinx.coroutines.CancellationException) {
                                        throw x29
...
                                            x29,
...
                                } catch (x27: Throwable) {
                                    if (x27 is kotlinx.coroutines.CancellationException) {
                                        throw x27
...
                                            x27,
...
                        LaunchedEffect(x26) {
                            snapshotFlow { x26.currentValue }.drop(1).collect { x30 ->
                                x31(
...
                                                x30 == androidx.compose.material3.SearchBarValue.Expanded,
...
                        val x37: @Composable () -> Unit = {
...
                                val x36: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x33 ->
...
                                            Validators.check3(x33, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema5>(x33)
                                        } catch (x34: Throwable) {
                                            if (x34 is kotlinx.coroutines.CancellationException) {
                                                throw x34
...
                                                    x34,
...
                                        } catch (x32: Throwable) {
                                            if (x32 is kotlinx.coroutines.CancellationException) {
                                                throw x32
...
                                                    x32,
...
                                    onValueChange = { x35 ->
                                        x36(skPayload(M3TextFieldChangeEvent(`value` = x35)))
...
                        androidx.compose.material3.SearchBar(state = x26, inputField = x37)
...
                            state = x26,
                            inputField = x37,
...
                                        } catch (x38: Throwable) {
                                            if (x38 is kotlinx.coroutines.CancellationException) {
                                                throw x38
...
                                                    x38,
...
                                        } catch (x39: Throwable) {
                                            if (x39 is kotlinx.coroutines.CancellationException) {
                                                throw x39
...
                                                    x39,
...
                                        } catch (x40: Throwable) {
                                            if (x40 is kotlinx.coroutines.CancellationException) {
                                                throw x40
...
                                                    x40,
```
Imports: import androidx.compose.ui.graphics.vector.ImageVector; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.VerticalFloatingToolbarWithFab (barsSideFab) (dsl-screen-kit-android))
DSL:
```
id: barsSideFab
element: driver
driver: m3
ref: m3.VerticalFloatingToolbarWithFab
props:
  expanded: ${state.sideOpen}
  floatingActionButtonPosition: '"Bottom"'
children:
  - id: barsSideFabPin
    element: driver
    driver: m3
    ref: m3.IconButton
    props: {}
    children:
      - id: barsSideFabPinIcon
        element: Icon
        props:
          icon:
            icon:
              set: '"material"'
              name: '"push_pin"'
    slots: {}
    events:
      click:
        assign:
          - path: action
            value: '"pin"'
        routes: []
slots:
  floatingActionButton:
    id: barsSideFabButton
    element: driver
    driver: m3
    ref: m3.SmallFloatingActionButton
    props: {}
    children:
      - id: barsSideFabButtonIcon
        element: Icon
        props:
          icon:
            icon:
              set: '"material"'
              name: '"layers"'
    slots: {}
    events:
      click:
        assign:
          - path: sideOpen
            value: ${state.sideOpen == false}
        routes: []
events: {}
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/elements/Icons.kt
private val glyphMaterialLayers: ImageVector by lazy {
    skGlyph(
        24f,
        24f,
        SkGlyphPath("m11.99 18.54-7.37-5.73L3 14.07l9 7 9-7-1.63-1.27zM12 16l7.36-5.73L21 9l-" +
            "9-7-9 7 1.63 1.27z"),
    )
}
...
private val glyphMaterialPushPin: ImageVector by lazy {
    skGlyph(
        24f,
        24f,
        SkGlyphPath("M16 9V4h1c.55 0 1-.45 1-1s-.45-1-1-1H7c-.55 0-1 .45-1 1s.45 1 1 1h1v5c0 " +
            "1.66-1.34 3-3 3v2h5.97v7l1 1 1-1v-7H19v-2c-1.66 0-3-1.34-3-3", evenOdd = true),
    )
}
...
        "material:layers" -> glyphMaterialLayers
...
        "material:push_pin" -> glyphMaterialPushPin
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomBars.kt
                            Host(
                                id = "barsSideFab",
                                modifier = Modifier
                                    .skHostAxes(SkHostAxes(hugWidth = true)),
                            ) {
                                androidx.compose.material3.VerticalFloatingToolbar(
                                    expanded = state.sideOpen,
                                    floatingActionButtonPosition =
                                        androidx.compose.material3
                                            .FloatingToolbarVerticalFabPosition.Bottom,
                                    floatingActionButton = {
                                        Host(id = "barsSideFabButton") {
                                            androidx.compose.material3.SmallFloatingActionButton(
                                                onClick = latestEvent(scope) {
                                                    var error: DslErrorView<Any?>? = null
                                                    try {
                                                        state = state.copy(
                                                            sideOpen = (state.sideOpen == false),
                                                        )
                                                    } catch (x10: Throwable) {
                                                        if (
                                                            x10 is kotlinx.coroutines.CancellationException
                                                        ) {
                                                            throw x10
                                                        }
                                                        if (error == null) {
                                                            error = catchError(
                                                                x10,
                                                                "ShowroomBars: element barsSideFabButton: events.click",
                                                                "assign sideOpen",
                                                            )
                                                        }
                                                    }
                                                },
                                            ) {
                                                Host(id = "barsSideFabButtonIcon") {
                                                    Icon(
                                                        icon = SkIconStyle(
                                                            SkIconRef("material", "layers"),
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
                                    Host(id = "barsSideFabPin") {
                                        androidx.compose.material3.IconButton(
                                            onClick = latestEvent(scope) {
                                                var error: DslErrorView<Any?>? = null
                                                try {
                                                    state = state.copy(action = "pin")
                                                } catch (x11: Throwable) {
                                                    if (
                                                        x11 is kotlinx.coroutines.CancellationException
                                                    ) {
                                                        throw x11
                                                    }
                                                    if (error == null) {
                                                        error = catchError(
                                                            x11,
                                                            "ShowroomBars: element barsSideFabPin: events.click",
                                                            "assign action",
                                                        )
                                                    }
                                                }
                                            },
                                        ) {
                                            Host(id = "barsSideFabPinIcon") {
                                                Icon(
                                                    icon = SkIconStyle(
                                                        SkIconRef("material", "push_pin"),
                                                        24f,
                                                        null,
                                                    ),
                                                    iconColor = parseColor(colors.primaryText),
                                                )
                                            }
                                        }
                                    }
                                }
                            }
...
                        val x12 = state.gapOpen
                        val x13 = androidx.compose.material3.rememberSearchBarWithGapState(
                            initialValue = if (x12) {
...
                        LaunchedEffect(x12) {
                            if (x12) {
                                x13.animateToExpanded()
...
                                x13.animateToCollapsed()
...
                        val x18: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x15 ->
...
                                    Validators.check1(x15, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x15)
                                } catch (x16: Throwable) {
                                    if (x16 is kotlinx.coroutines.CancellationException) {
                                        throw x16
...
                                            x16,
...
                                } catch (x14: Throwable) {
                                    if (x14 is kotlinx.coroutines.CancellationException) {
                                        throw x14
...
                                            x14,
...
                        LaunchedEffect(x13) {
                            snapshotFlow { x13.currentValue }.drop(1).collect { x17 ->
                                x18(
...
                                                x17 == androidx.compose.material3.SearchBarValue.Expanded,
...
                        val x24: @Composable () -> Unit = {
...
                                val x23: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x20 ->
...
                                            Validators.check3(x20, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema5>(x20)
                                        } catch (x21: Throwable) {
                                            if (x21 is kotlinx.coroutines.CancellationException) {
                                                throw x21
...
                                                    x21,
...
                                        } catch (x19: Throwable) {
                                            if (x19 is kotlinx.coroutines.CancellationException) {
                                                throw x19
...
                                                    x19,
...
                                    onValueChange = { x22 ->
                                        x23(skPayload(M3TextFieldChangeEvent(`value` = x22)))
...
                        androidx.compose.material3.SearchBar(state = x13, inputField = x24)
...
                            state = x13,
                            inputField = x24,
...
                        val x25 = state.containedOpen
                        val x26 = androidx.compose.material3.rememberContainedSearchBarState(
                            initialValue = if (x25) {
...
                        LaunchedEffect(x25) {
                            if (x25) {
                                x26.animateToExpanded()
...
                                x26.animateToCollapsed()
...
                        val x31: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x28 ->
...
                                    Validators.check1(x28, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x28)
                                } catch (x29: Throwable) {
                                    if (x29 is kotlinx.coroutines.CancellationException) {
                                        throw x29
...
                                            x29,
...
                                } catch (x27: Throwable) {
                                    if (x27 is kotlinx.coroutines.CancellationException) {
                                        throw x27
...
                                            x27,
...
                        LaunchedEffect(x26) {
                            snapshotFlow { x26.currentValue }.drop(1).collect { x30 ->
                                x31(
...
                                                x30 == androidx.compose.material3.SearchBarValue.Expanded,
...
                        val x37: @Composable () -> Unit = {
...
                                val x36: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x33 ->
...
                                            Validators.check3(x33, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema5>(x33)
                                        } catch (x34: Throwable) {
                                            if (x34 is kotlinx.coroutines.CancellationException) {
                                                throw x34
...
                                                    x34,
...
                                        } catch (x32: Throwable) {
                                            if (x32 is kotlinx.coroutines.CancellationException) {
                                                throw x32
...
                                                    x32,
...
                                    onValueChange = { x35 ->
                                        x36(skPayload(M3TextFieldChangeEvent(`value` = x35)))
...
                        androidx.compose.material3.SearchBar(state = x26, inputField = x37)
...
                            state = x26,
                            inputField = x37,
...
                                        } catch (x38: Throwable) {
                                            if (x38 is kotlinx.coroutines.CancellationException) {
                                                throw x38
...
                                                    x38,
...
                                        } catch (x39: Throwable) {
                                            if (x39 is kotlinx.coroutines.CancellationException) {
                                                throw x39
...
                                                    x39,
...
                                        } catch (x40: Throwable) {
                                            if (x40 is kotlinx.coroutines.CancellationException) {
                                                throw x40
...
                                                    x40,
```
Imports: import androidx.compose.ui.graphics.vector.ImageVector; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.SmallFloatingActionButton (barsSideFabButton) (dsl-screen-kit-android))
DSL:
```
id: barsSideFabButton
element: driver
driver: m3
ref: m3.SmallFloatingActionButton
props: {}
children:
  - id: barsSideFabButtonIcon
    element: Icon
    props:
      icon:
        icon:
          set: '"material"'
          name: '"layers"'
slots: {}
events:
  click:
    assign:
      - path: sideOpen
        value: ${state.sideOpen == false}
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/elements/Icons.kt
private val glyphMaterialLayers: ImageVector by lazy {
    skGlyph(
        24f,
        24f,
        SkGlyphPath("m11.99 18.54-7.37-5.73L3 14.07l9 7 9-7-1.63-1.27zM12 16l7.36-5.73L21 9l-" +
            "9-7-9 7 1.63 1.27z"),
    )
}
...
        "material:layers" -> glyphMaterialLayers
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomBars.kt
                                    floatingActionButton = {
                                        Host(id = "barsSideFabButton") {
                                            androidx.compose.material3.SmallFloatingActionButton(
                                                onClick = latestEvent(scope) {
                                                    var error: DslErrorView<Any?>? = null
                                                    try {
                                                        state = state.copy(
                                                            sideOpen = (state.sideOpen == false),
                                                        )
                                                    } catch (x10: Throwable) {
                                                        if (
                                                            x10 is kotlinx.coroutines.CancellationException
                                                        ) {
                                                            throw x10
                                                        }
                                                        if (error == null) {
                                                            error = catchError(
                                                                x10,
                                                                "ShowroomBars: element barsSideFabButton: events.click",
                                                                "assign sideOpen",
                                                            )
                                                        }
                                                    }
                                                },
                                            ) {
                                                Host(id = "barsSideFabButtonIcon") {
                                                    Icon(
                                                        icon = SkIconStyle(
                                                            SkIconRef("material", "layers"),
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
                                                } catch (x11: Throwable) {
...
                                                        x11 is kotlinx.coroutines.CancellationException
...
                                                        throw x11
...
                                                            x11,
...
                        val x12 = state.gapOpen
                        val x13 = androidx.compose.material3.rememberSearchBarWithGapState(
                            initialValue = if (x12) {
...
                        LaunchedEffect(x12) {
                            if (x12) {
                                x13.animateToExpanded()
...
                                x13.animateToCollapsed()
...
                        val x18: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x15 ->
...
                                    Validators.check1(x15, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x15)
                                } catch (x16: Throwable) {
                                    if (x16 is kotlinx.coroutines.CancellationException) {
                                        throw x16
...
                                            x16,
...
                                } catch (x14: Throwable) {
                                    if (x14 is kotlinx.coroutines.CancellationException) {
                                        throw x14
...
                                            x14,
...
                        LaunchedEffect(x13) {
                            snapshotFlow { x13.currentValue }.drop(1).collect { x17 ->
                                x18(
...
                                                x17 == androidx.compose.material3.SearchBarValue.Expanded,
...
                        val x24: @Composable () -> Unit = {
...
                                val x23: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x20 ->
...
                                            Validators.check3(x20, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema5>(x20)
                                        } catch (x21: Throwable) {
                                            if (x21 is kotlinx.coroutines.CancellationException) {
                                                throw x21
...
                                                    x21,
...
                                        } catch (x19: Throwable) {
                                            if (x19 is kotlinx.coroutines.CancellationException) {
                                                throw x19
...
                                                    x19,
...
                                    onValueChange = { x22 ->
                                        x23(skPayload(M3TextFieldChangeEvent(`value` = x22)))
...
                        androidx.compose.material3.SearchBar(state = x13, inputField = x24)
...
                            state = x13,
                            inputField = x24,
...
                        val x25 = state.containedOpen
                        val x26 = androidx.compose.material3.rememberContainedSearchBarState(
                            initialValue = if (x25) {
...
                        LaunchedEffect(x25) {
                            if (x25) {
                                x26.animateToExpanded()
...
                                x26.animateToCollapsed()
...
                        val x31: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x28 ->
...
                                    Validators.check1(x28, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x28)
                                } catch (x29: Throwable) {
                                    if (x29 is kotlinx.coroutines.CancellationException) {
                                        throw x29
...
                                            x29,
...
                                } catch (x27: Throwable) {
                                    if (x27 is kotlinx.coroutines.CancellationException) {
                                        throw x27
...
                                            x27,
...
                        LaunchedEffect(x26) {
                            snapshotFlow { x26.currentValue }.drop(1).collect { x30 ->
                                x31(
...
                                                x30 == androidx.compose.material3.SearchBarValue.Expanded,
...
                        val x37: @Composable () -> Unit = {
...
                                val x36: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x33 ->
...
                                            Validators.check3(x33, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema5>(x33)
                                        } catch (x34: Throwable) {
                                            if (x34 is kotlinx.coroutines.CancellationException) {
                                                throw x34
...
                                                    x34,
...
                                        } catch (x32: Throwable) {
                                            if (x32 is kotlinx.coroutines.CancellationException) {
                                                throw x32
...
                                                    x32,
...
                                    onValueChange = { x35 ->
                                        x36(skPayload(M3TextFieldChangeEvent(`value` = x35)))
...
                        androidx.compose.material3.SearchBar(state = x26, inputField = x37)
...
                            state = x26,
                            inputField = x37,
...
                                        } catch (x38: Throwable) {
                                            if (x38 is kotlinx.coroutines.CancellationException) {
                                                throw x38
...
                                                    x38,
...
                                        } catch (x39: Throwable) {
                                            if (x39 is kotlinx.coroutines.CancellationException) {
                                                throw x39
...
                                                    x39,
...
                                        } catch (x40: Throwable) {
                                            if (x40 is kotlinx.coroutines.CancellationException) {
                                                throw x40
...
                                                    x40,
```
Imports: import androidx.compose.ui.graphics.vector.ImageVector; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.DockedSearchBarWithGap (barsGapSearch) (dsl-screen-kit-android))
DSL:
```
id: barsGapSearch
element: driver
driver: m3
ref: m3.DockedSearchBarWithGap
props:
  expanded: ${state.gapOpen}
children:
  - id: barsGapSearchResult
    element: Text
    props:
      text: ${"Results for " + state.query}
slots:
  inputField:
    id: barsGapSearchField
    element: driver
    driver: m3
    ref: m3.TextField
    props:
      value: ${state.query}
      singleLine: 'true'
    children: []
    slots: {}
    events:
      change:
        assign:
          - path: query
            value: ${event.value}
        routes: []
events:
  expandedChange:
    assign:
      - path: gapOpen
        value: ${event.value}
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomBars.kt
    data class M3DockedSearchBarWithGapExpandedChangeEvent (
...
            fun fromJson(text: String): M3DockedSearchBarWithGapExpandedChangeEvent =
...
     * The zero value of M3DockedSearchBarWithGapExpandedChangeEvent: every required field at
     * the zero of its
...
    internal fun zeroM3DockedSearchBarWithGapExpandedChangeEvent():
        M3DockedSearchBarWithGapExpandedChangeEvent =
            M3DockedSearchBarWithGapExpandedChangeEvent(
...
    /**
     * 
     *
     * @param `value`
     */
    @Serializable

    data class M3ContainedSearchBarExpandedChangeEvent (

        @SerialName(value = "value")
        val `value`: kotlin.Boolean

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): M3ContainedSearchBarExpandedChangeEvent =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of M3ContainedSearchBarExpandedChangeEvent: every required field at the
     * zero of its
     * own type, every optional field absent.
     */
    internal fun zeroM3ContainedSearchBarExpandedChangeEvent():
        M3ContainedSearchBarExpandedChangeEvent =
            M3ContainedSearchBarExpandedChangeEvent(
        `value` = false,
    )
...
                        id = "barsGapSearch",
...
                        val x12 = state.gapOpen
                        val x13 = androidx.compose.material3.rememberSearchBarWithGapState(
...
                                            "ShowroomBars: element barsGapSearch: events.expandedChange",
...
                                    state = state.copy(gapOpen = event.`value`)
...
                                            "ShowroomBars: element barsGapSearch: events.expandedChange",
                                            "assign gapOpen",
...
                                        M3DockedSearchBarWithGapExpandedChangeEvent(
...
                            Host(id = "barsGapSearchField") {
...
                                                    "ShowroomBars: element barsGapSearchField: events.change",
...
                                                    "ShowroomBars: element barsGapSearchField: events.change",
...
                        androidx.compose.material3.ExpandedDockedSearchBarWithGap(
...
                            Host(id = "barsGapSearchResult") {
                                Text(
                                    text = ("Results for " + state.query),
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
                        id = "barsContainedSearch",
                        modifier = Modifier
                            .fillMaxWidth()
                            .skHostAxes(SkHostAxes(fillWidth = true, hugHeight = true)),
                    ) {
                        val x25 = state.containedOpen
                        val x26 = androidx.compose.material3.rememberContainedSearchBarState(
                            initialValue = if (x25) {
                                androidx.compose.material3.SearchBarValue.Expanded
                            } else {
                                androidx.compose.material3.SearchBarValue.Collapsed
                            },
                        )
                        LaunchedEffect(x25) {
                            if (x25) {
                                x26.animateToExpanded()
                            } else {
                                x26.animateToCollapsed()
                            }
                        }
                        val x31: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x28 ->
                                var error: DslErrorView<Any?>? = null
                                var event = Schemas.zeroSchema3()
                                try {
                                    Validators.check1(x28, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x28)
                                } catch (x29: Throwable) {
                                    if (x29 is kotlinx.coroutines.CancellationException) {
                                        throw x29
                                    }
                                    if (error == null) {
                                        error = catchError(
                                            x29,
                                            "ShowroomBars: element barsContainedSearch: events.expandedChange",
                                            "seam",
                                        )
                                    }
                                }
                                try {
                                    state = state.copy(containedOpen = event.`value`)
                                } catch (x27: Throwable) {
                                    if (x27 is kotlinx.coroutines.CancellationException) {
                                        throw x27
                                    }
                                    if (error == null) {
                                        error = catchError(
                                            x27,
                                            "ShowroomBars: element barsContainedSearch: events.expandedChange",
                                            "assign containedOpen",
                                        )
                                    }
                                }
                            }
                        LaunchedEffect(x26) {
                            snapshotFlow { x26.currentValue }.drop(1).collect { x30 ->
                                x31(
                                    skPayload(
                                        M3ContainedSearchBarExpandedChangeEvent(
                                            `value` =
                                                x30 == androidx.compose.material3.SearchBarValue.Expanded,
                                        ),
                                    ),
                                )
                            }
                        }
                        val x37: @Composable () -> Unit = {
                            Host(id = "barsContainedSearchField") {
                                val x36: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x33 ->
                                        var error: DslErrorView<Any?>? = null
                                        var event = Schemas.zeroSchema5()
                                        try {
                                            Validators.check3(x33, "event")
                                            event =
                                                ktJson.decodeFromJsonElement<Schemas.Schema5>(x33)
                                        } catch (x34: Throwable) {
                                            if (x34 is kotlinx.coroutines.CancellationException) {
                                                throw x34
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x34,
                                                    "ShowroomBars: element barsContainedSearchField: events.change",
                                                    "seam",
                                                )
                                            }
                                        }
                                        try {
                                            state = state.copy(query = event.`value`)
                                        } catch (x32: Throwable) {
                                            if (x32 is kotlinx.coroutines.CancellationException) {
                                                throw x32
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x32,
                                                    "ShowroomBars: element barsContainedSearchField: events.change",
                                                    "assign query",
                                                )
                                            }
                                        }
                                    }
                                androidx.compose.material3.TextField(
                                    value = state.query,
                                    singleLine = true,
                                    onValueChange = { x35 ->
                                        x36(skPayload(M3TextFieldChangeEvent(`value` = x35)))
                                    },
                                )
                            }
                        }
                        androidx.compose.material3.SearchBar(state = x26, inputField = x37)
                        androidx.compose.material3.ExpandedFullScreenContainedSearchBar(
                            state = x26,
                            inputField = x37,
                        ) {
...
                                        } catch (x38: Throwable) {
                                            if (x38 is kotlinx.coroutines.CancellationException) {
                                                throw x38
...
                                                    x38,
...
                                        } catch (x39: Throwable) {
                                            if (x39 is kotlinx.coroutines.CancellationException) {
                                                throw x39
...
                                                    x39,
...
                                        } catch (x40: Throwable) {
                                            if (x40 is kotlinx.coroutines.CancellationException) {
                                                throw x40
...
                                                    x40,
```
Imports: import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.ContainedSearchBar (barsContainedSearch) (dsl-screen-kit-android))
DSL:
```
id: barsContainedSearch
element: driver
driver: m3
ref: m3.ContainedSearchBar
props:
  expanded: ${state.containedOpen}
children:
  - id: barsContainedSearchResult
    element: Text
    props:
      text: '"Recent searches"'
slots:
  inputField:
    id: barsContainedSearchField
    element: driver
    driver: m3
    ref: m3.TextField
    props:
      value: ${state.query}
      singleLine: 'true'
    children: []
    slots: {}
    events:
      change:
        assign:
          - path: query
            value: ${event.value}
        routes: []
events:
  expandedChange:
    assign:
      - path: containedOpen
        value: ${event.value}
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomBars.kt
    /**
     * 
     *
     * @param `value`
     */
    @Serializable

    data class M3ContainedSearchBarExpandedChangeEvent (

        @SerialName(value = "value")
        val `value`: kotlin.Boolean

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): M3ContainedSearchBarExpandedChangeEvent =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of M3ContainedSearchBarExpandedChangeEvent: every required field at the
     * zero of its
     * own type, every optional field absent.
     */
    internal fun zeroM3ContainedSearchBarExpandedChangeEvent():
        M3ContainedSearchBarExpandedChangeEvent =
            M3ContainedSearchBarExpandedChangeEvent(
        `value` = false,
    )
...
                        id = "barsContainedSearch",
                        modifier = Modifier
                            .fillMaxWidth()
                            .skHostAxes(SkHostAxes(fillWidth = true, hugHeight = true)),
                    ) {
                        val x25 = state.containedOpen
                        val x26 = androidx.compose.material3.rememberContainedSearchBarState(
                            initialValue = if (x25) {
                                androidx.compose.material3.SearchBarValue.Expanded
                            } else {
                                androidx.compose.material3.SearchBarValue.Collapsed
                            },
                        )
                        LaunchedEffect(x25) {
                            if (x25) {
                                x26.animateToExpanded()
                            } else {
                                x26.animateToCollapsed()
                            }
                        }
                        val x31: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x28 ->
                                var error: DslErrorView<Any?>? = null
                                var event = Schemas.zeroSchema3()
                                try {
                                    Validators.check1(x28, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x28)
                                } catch (x29: Throwable) {
                                    if (x29 is kotlinx.coroutines.CancellationException) {
                                        throw x29
                                    }
                                    if (error == null) {
                                        error = catchError(
                                            x29,
                                            "ShowroomBars: element barsContainedSearch: events.expandedChange",
                                            "seam",
                                        )
                                    }
                                }
                                try {
                                    state = state.copy(containedOpen = event.`value`)
                                } catch (x27: Throwable) {
                                    if (x27 is kotlinx.coroutines.CancellationException) {
                                        throw x27
                                    }
                                    if (error == null) {
                                        error = catchError(
                                            x27,
                                            "ShowroomBars: element barsContainedSearch: events.expandedChange",
                                            "assign containedOpen",
                                        )
                                    }
                                }
                            }
                        LaunchedEffect(x26) {
                            snapshotFlow { x26.currentValue }.drop(1).collect { x30 ->
                                x31(
                                    skPayload(
                                        M3ContainedSearchBarExpandedChangeEvent(
                                            `value` =
                                                x30 == androidx.compose.material3.SearchBarValue.Expanded,
                                        ),
                                    ),
                                )
                            }
                        }
                        val x37: @Composable () -> Unit = {
                            Host(id = "barsContainedSearchField") {
                                val x36: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x33 ->
                                        var error: DslErrorView<Any?>? = null
                                        var event = Schemas.zeroSchema5()
                                        try {
                                            Validators.check3(x33, "event")
                                            event =
                                                ktJson.decodeFromJsonElement<Schemas.Schema5>(x33)
                                        } catch (x34: Throwable) {
                                            if (x34 is kotlinx.coroutines.CancellationException) {
                                                throw x34
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x34,
                                                    "ShowroomBars: element barsContainedSearchField: events.change",
                                                    "seam",
                                                )
                                            }
                                        }
                                        try {
                                            state = state.copy(query = event.`value`)
                                        } catch (x32: Throwable) {
                                            if (x32 is kotlinx.coroutines.CancellationException) {
                                                throw x32
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x32,
                                                    "ShowroomBars: element barsContainedSearchField: events.change",
                                                    "assign query",
                                                )
                                            }
                                        }
                                    }
                                androidx.compose.material3.TextField(
                                    value = state.query,
                                    singleLine = true,
                                    onValueChange = { x35 ->
                                        x36(skPayload(M3TextFieldChangeEvent(`value` = x35)))
                                    },
                                )
                            }
                        }
                        androidx.compose.material3.SearchBar(state = x26, inputField = x37)
                        androidx.compose.material3.ExpandedFullScreenContainedSearchBar(
                            state = x26,
                            inputField = x37,
                        ) {
                            Host(id = "barsContainedSearchResult") {
                                Text(
                                    text = "Recent searches",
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
                                        } catch (x38: Throwable) {
                                            if (x38 is kotlinx.coroutines.CancellationException) {
                                                throw x38
...
                                                    x38,
...
                                        } catch (x39: Throwable) {
                                            if (x39 is kotlinx.coroutines.CancellationException) {
                                                throw x39
...
                                                    x39,
...
                                        } catch (x40: Throwable) {
                                            if (x40 is kotlinx.coroutines.CancellationException) {
                                                throw x40
...
                                                    x40,
```
Imports: import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.FlexibleBottomAppBar (barsBottom) (dsl-screen-kit-android))
DSL:
```
id: barsBottom
element: driver
driver: m3
ref: m3.FlexibleBottomAppBar
props: {}
children:
  - id: barsBottomOpenSearch
    element: driver
    driver: m3
    ref: m3.IconButton
    props: {}
    children:
      - id: barsBottomOpenSearchIcon
        element: Icon
        props:
          icon:
            icon:
              set: '"material"'
              name: '"manage_search"'
    slots: {}
    events:
      click:
        assign:
          - path: containedOpen
            value: 'true'
        routes: []
slots: {}
events: {}
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/elements/Icons.kt
private val glyphMaterialManageSearch: ImageVector by lazy {
    skGlyph(
        24f,
        24f,
        SkGlyphPath("M7 9H2V7h5zm0 3H2v2h5zm13.59 7-3.83-3.83c-.8.52-<version>-2.76 0-5" +
            "-2.24-5-5s2.24-5 5-5 5 2.24 5 5c0 1.02-.31 1.96-.83 2.75L22 17.59zM17 11" +
            "c0-1.65-1.35-3-3-3s-3 1.35-3 3 1.35 3 3 3 3-1.35 3-3M2 19h10v-2H2z"),
    )
}
...
        "material:manage_search" -> glyphMaterialManageSearch
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomBars.kt
                        id = "barsBottom",
                        modifier = Modifier
                            .fillMaxWidth()
                            .skHostAxes(SkHostAxes(fillWidth = true, hugHeight = true)),
                    ) {
                        androidx.compose.material3.FlexibleBottomAppBar() {
                            Host(id = "barsBottomOpenSearch") {
                                androidx.compose.material3.IconButton(
                                    onClick = latestEvent(scope) {
                                        var error: DslErrorView<Any?>? = null
                                        try {
                                            state = state.copy(containedOpen = true)
                                        } catch (x38: Throwable) {
                                            if (x38 is kotlinx.coroutines.CancellationException) {
                                                throw x38
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x38,
                                                    "ShowroomBars: element barsBottomOpenSearch: events.click",
                                                    "assign containedOpen",
                                                )
                                            }
                                        }
                                    },
                                ) {
                                    Host(id = "barsBottomOpenSearchIcon") {
                                        Icon(
                                            icon = SkIconStyle(
                                                SkIconRef("material", "manage_search"),
                                                24f,
                                                null,
                                            ),
                                            iconColor = parseColor(colors.primaryText),
                                        )
                                    }
                                }
                            }
                        }
                    }
                    Host(
...
                                        } catch (x39: Throwable) {
                                            if (x39 is kotlinx.coroutines.CancellationException) {
                                                throw x39
...
                                                    x39,
...
                                        } catch (x40: Throwable) {
                                            if (x40 is kotlinx.coroutines.CancellationException) {
                                                throw x40
...
                                                    x40,
```
Imports: import androidx.compose.ui.graphics.vector.ImageVector; import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor
##### driver.m3 (m3.ShortNavigationBar (barsShortBar) (dsl-screen-kit-android))
DSL:
```
id: barsShortBar
element: driver
driver: m3
ref: m3.ShortNavigationBar
props:
  arrangement: '"EqualWeight"'
children:
  - id: barsShortBarHome
    element: driver
    driver: m3
    ref: m3.ShortNavigationBarItem
    props:
      selected: ${state.tab == 0}
    children: []
    slots:
      icon:
        id: barsShortBarHomeIcon
        element: Icon
        props:
          icon:
            icon:
              set: '"material"'
              name: '"home"'
      label:
        id: barsShortBarHomeLabel
        element: Text
        props:
          text: '"Home"'
    events:
      click:
        assign:
          - path: tab
            value: '0'
        routes: []
  - id: barsShortBarSaved
    element: driver
    driver: m3
    ref: m3.ShortNavigationBarItem
    props:
      selected: ${state.tab == 1}
      iconPosition: '"Start"'
    children: []
    slots:
      icon:
        id: barsShortBarSavedIcon
        element: Icon
        props:
          icon:
            icon:
              set: '"material"'
              name: '"bookmark"'
    events:
      click:
        assign:
          - path: tab
            value: '1'
        routes: []
slots: {}
events: {}
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/elements/Icons.kt
private val glyphMaterialBookmark: ImageVector by lazy {
    skGlyph(
        24f,
        24f,
        SkGlyphPath("M17 3H7c-1.1 0-<version> 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2"),
    )
}
...
        "material:bookmark" -> glyphMaterialBookmark
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomBars.kt
                    Host(
                        id = "barsShortBar",
                        modifier = Modifier
                            .fillMaxWidth()
                            .skHostAxes(SkHostAxes(fillWidth = true, hugHeight = true)),
                    ) {
                        androidx.compose.material3.ShortNavigationBar(
                            arrangement =
                                androidx.compose.material3.ShortNavigationBarArrangement.EqualWeight,
                        ) {
                            Host(id = "barsShortBarHome") {
                                androidx.compose.material3.ShortNavigationBarItem(
                                    selected = (state.tab == 0L),
                                    icon = {
                                        Host(id = "barsShortBarHomeIcon") {
                                            Icon(
                                                icon = SkIconStyle(
                                                    SkIconRef("material", "home"),
                                                    24f,
                                                    null,
                                                ),
                                                iconColor = parseColor(colors.primaryText),
                                            )
                                        }
                                    },
                                    label = {
                                        Host(id = "barsShortBarHomeLabel") {
                                            Text(
                                                text = "Home",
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
                                            state = state.copy(tab = 0L)
                                        } catch (x39: Throwable) {
                                            if (x39 is kotlinx.coroutines.CancellationException) {
                                                throw x39
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x39,
                                                    "ShowroomBars: element barsShortBarHome: events.click",
                                                    "assign tab",
                                                )
                                            }
                                        }
                                    },
                                )
                            }
                            Host(id = "barsShortBarSaved") {
                                androidx.compose.material3.ShortNavigationBarItem(
                                    selected = (state.tab == 1L),
                                    iconPosition =
                                        androidx.compose.material3.NavigationItemIconPosition.Start,
                                    icon = {
                                        Host(id = "barsShortBarSavedIcon") {
                                            Icon(
                                                icon = SkIconStyle(
                                                    SkIconRef("material", "bookmark"),
                                                    24f,
                                                    null,
                                                ),
                                                iconColor = parseColor(colors.primaryText),
                                            )
                                        }
                                    },
                                    label = null,
                                    onClick = latestEvent(scope) {
                                        var error: DslErrorView<Any?>? = null
                                        try {
                                            state = state.copy(tab = 1L)
                                        } catch (x40: Throwable) {
                                            if (x40 is kotlinx.coroutines.CancellationException) {
                                                throw x40
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x40,
                                                    "ShowroomBars: element barsShortBarSaved: events.click",
                                                    "assign tab",
                                                )
                                            }
                                        }
                                    },
                                )
                            }
                        }
                    }
```
Imports: import androidx.compose.ui.graphics.vector.ImageVector; import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor
##### driver.m3 (m3.ShortNavigationBarItem (barsShortBarHome) (dsl-screen-kit-android))
DSL:
```
id: barsShortBarHome
element: driver
driver: m3
ref: m3.ShortNavigationBarItem
props:
  selected: ${state.tab == 0}
children: []
slots:
  icon:
    id: barsShortBarHomeIcon
    element: Icon
    props:
      icon:
        icon:
          set: '"material"'
          name: '"home"'
  label:
    id: barsShortBarHomeLabel
    element: Text
    props:
      text: '"Home"'
events:
  click:
    assign:
      - path: tab
        value: '0'
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomBars.kt
                            Host(id = "barsShortBarHome") {
                                androidx.compose.material3.ShortNavigationBarItem(
                                    selected = (state.tab == 0L),
                                    icon = {
                                        Host(id = "barsShortBarHomeIcon") {
                                            Icon(
                                                icon = SkIconStyle(
                                                    SkIconRef("material", "home"),
                                                    24f,
                                                    null,
                                                ),
                                                iconColor = parseColor(colors.primaryText),
                                            )
                                        }
                                    },
                                    label = {
                                        Host(id = "barsShortBarHomeLabel") {
                                            Text(
                                                text = "Home",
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
                                            state = state.copy(tab = 0L)
                                        } catch (x39: Throwable) {
                                            if (x39 is kotlinx.coroutines.CancellationException) {
                                                throw x39
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x39,
                                                    "ShowroomBars: element barsShortBarHome: events.click",
                                                    "assign tab",
                                                )
                                            }
                                        }
                                    },
                                )
                            }
...
                                        } catch (x40: Throwable) {
                                            if (x40 is kotlinx.coroutines.CancellationException) {
                                                throw x40
...
                                                    x40,
```
Imports: import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor
##### driver.m3 (m3.WideNavigationRail (railsWide) (dsl-screen-kit-android))
DSL:
```
id: railsWide
element: driver
driver: m3
ref: m3.WideNavigationRail
props:
  expanded: ${state.railOpen}
children:
  - id: railsWideHome
    element: driver
    driver: m3
    ref: m3.WideNavigationRailItem
    props:
      selected: ${state.section == 0}
      railExpanded: ${state.railOpen}
    children: []
    slots:
      icon:
        id: railsWideHomeIcon
        element: Icon
        props:
          icon:
            icon:
              set: '"material"'
              name: '"home"'
      label:
        id: railsWideHomeLabel
        element: Text
        props:
          text: '"Home"'
    events:
      click:
        assign:
          - path: section
            value: '0'
        routes: []
  - id: railsWideOrders
    element: driver
    driver: m3
    ref: m3.WideNavigationRailItem
    props:
      selected: ${state.section == 1}
      railExpanded: ${state.railOpen}
      iconPosition: '"Start"'
      enabled: 'true'
    children: []
    slots:
      icon:
        id: railsWideOrdersIcon
        element: Icon
        props:
          icon:
            icon:
              set: '"material"'
              name: '"receipt_long"'
    events:
      click:
        assign:
          - path: section
            value: '1'
        routes: []
slots:
  header:
    id: railsWideToggle
    element: driver
    driver: m3
    ref: m3.IconButton
    props: {}
    children:
      - id: railsWideToggleIcon
        element: Icon
        props:
          icon:
            icon:
              set: '"material"'
              name: '"menu"'
    slots: {}
    events:
      click:
        assign:
          - path: railOpen
            value: ${state.railOpen == false}
        routes: []
events:
  expandedChange:
    assign:
      - path: railOpen
        value: ${event.value}
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/elements/Icons.kt
private val glyphMaterialReceiptLong: ImageVector by lazy {
    skGlyph(
        24f,
        24f,
        SkGlyphPath("M19.5 3.5 18 2l-1.5 1.5L15 2l-1.5 1.5L12 2l-1.5 1.5L9 2 7.5 3.5 6 2v14H3" +
            "v3c0 1.66 1.34 3 3 3h12c1.66 0 3-1.34 3-3V2zM19 19c0 .55-.45 1-1 1s-1-.4" +
            "5-1-1v-3H8V5h11z"),
        SkGlyphPath("M9 7h6v2H9zm7 0h2v2h-2zm-7 3h6v2H9zm7 0h2v2h-2z"),
    )
}
...
        "material:receipt_long" -> glyphMaterialReceiptLong
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomRails.kt
    data class M3WideNavigationRailExpandedChangeEvent (

        @SerialName(value = "value")
        val `value`: kotlin.Boolean

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): M3WideNavigationRailExpandedChangeEvent =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of M3WideNavigationRailExpandedChangeEvent: every required field at the
     * zero of its
     * own type, every optional field absent.
     */
    internal fun zeroM3WideNavigationRailExpandedChangeEvent():
        M3WideNavigationRailExpandedChangeEvent =
            M3WideNavigationRailExpandedChangeEvent(
        `value` = false,
    )

    /**
     * 
     *
     * @param `value`
     */
    @Serializable
...
                        id = "railsWide",
...
                        val x1 = state.railOpen
...
                                            "ShowroomRails: element railsWide: events.expandedChange",
...
                                    state = state.copy(railOpen = event.`value`)
...
                                            "ShowroomRails: element railsWide: events.expandedChange",
                                            "assign railOpen",
...
                                        M3WideNavigationRailExpandedChangeEvent(
...
                        androidx.compose.material3.WideNavigationRail(
...
                            header = {
                                Host(id = "railsWideToggle") {
                                    androidx.compose.material3.IconButton(
                                        onClick = latestEvent(scope) {
                                            var error: DslErrorView<Any?>? = null
                                            try {
                                                state =
                                                    state.copy(railOpen = (state.railOpen == false))
                                            } catch (x8: Throwable) {
                                                if (
                                                    x8 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x8
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x8,
                                                        "ShowroomRails: element railsWideToggle: events.click",
                                                        "assign railOpen",
                                                    )
                                                }
                                            }
                                        },
                                    ) {
                                        Host(id = "railsWideToggleIcon") {
                                            Icon(
                                                icon = SkIconStyle(
                                                    SkIconRef("material", "menu"),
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
                            Host(id = "railsWideHome") {
                                androidx.compose.material3.WideNavigationRailItem(
                                    selected = (state.section == 0L),
                                    railExpanded = state.railOpen,
                                    icon = {
                                        Host(id = "railsWideHomeIcon") {
                                            Icon(
                                                icon = SkIconStyle(
                                                    SkIconRef("material", "home"),
                                                    24f,
                                                    null,
                                                ),
                                                iconColor = parseColor(colors.primaryText),
                                            )
                                        }
                                    },
                                    label = {
                                        Host(id = "railsWideHomeLabel") {
                                            Text(
                                                text = "Home",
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
                                            state = state.copy(section = 0L)
                                        } catch (x9: Throwable) {
                                            if (x9 is kotlinx.coroutines.CancellationException) {
                                                throw x9
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x9,
                                                    "ShowroomRails: element railsWideHome: events.click",
                                                    "assign section",
                                                )
                                            }
                                        }
                                    },
                                )
                            }
                            Host(id = "railsWideOrders") {
                                androidx.compose.material3.WideNavigationRailItem(
                                    selected = (state.section == 1L),
                                    railExpanded = state.railOpen,
                                    enabled = true,
                                    iconPosition =
                                        androidx.compose.material3.NavigationItemIconPosition.Start,
                                    icon = {
                                        Host(id = "railsWideOrdersIcon") {
                                            Icon(
                                                icon = SkIconStyle(
                                                    SkIconRef("material", "receipt_long"),
                                                    24f,
                                                    null,
                                                ),
                                                iconColor = parseColor(colors.primaryText),
                                            )
                                        }
                                    },
                                    label = null,
                                    onClick = latestEvent(scope) {
                                        var error: DslErrorView<Any?>? = null
                                        try {
                                            state = state.copy(section = 1L)
                                        } catch (x10: Throwable) {
                                            if (x10 is kotlinx.coroutines.CancellationException) {
                                                throw x10
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x10,
                                                    "ShowroomRails: element railsWideOrders: events.click",
                                                    "assign section",
                                                )
                                            }
                                        }
                                    },
                                )
                            }
                        }
                    }
                    Host(
                        id = "railsModal",
                        modifier = Modifier
                            .skHostAxes(SkHostAxes(hugWidth = true)),
                    ) {
                        val x11 = state.modalOpen
                        val x12 = androidx.compose.material3.rememberWideNavigationRailState(
                            initialValue = if (x11) {
                                androidx.compose.material3.WideNavigationRailValue.Expanded
                            } else {
                                androidx.compose.material3.WideNavigationRailValue.Collapsed
                            },
                        )
                        LaunchedEffect(x11) {
                            if (x11) {
                                x12.expand()
                            } else {
                                x12.collapse()
                            }
                        }
                        val x17: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x14 ->
                                var error: DslErrorView<Any?>? = null
                                var event = Schemas.zeroSchema3()
                                try {
                                    Validators.check1(x14, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x14)
                                } catch (x15: Throwable) {
                                    if (x15 is kotlinx.coroutines.CancellationException) {
                                        throw x15
                                    }
                                    if (error == null) {
                                        error = catchError(
                                            x15,
                                            "ShowroomRails: element railsModal: events.expandedChange",
                                            "seam",
                                        )
                                    }
                                }
                                try {
                                    state = state.copy(modalOpen = event.`value`)
                                } catch (x13: Throwable) {
                                    if (x13 is kotlinx.coroutines.CancellationException) {
                                        throw x13
                                    }
                                    if (error == null) {
                                        error = catchError(
                                            x13,
                                            "ShowroomRails: element railsModal: events.expandedChange",
                                            "assign modalOpen",
                                        )
                                    }
                                }
                            }
                        LaunchedEffect(x12) {
                            snapshotFlow { x12.currentValue }.drop(1).collect { x16 ->
                                x17(
                                    skPayload(
                                        M3ModalWideNavigationRailExpandedChangeEvent(
                                            `value` =
                                                x16 == androidx.compose.material3.WideNavigationRailValue.Expanded,
                                        ),
                                    ),
                                )
                            }
                        }
                        androidx.compose.material3.ModalWideNavigationRail(
                            state = x12,
...
                                            } catch (x18: Throwable) {
...
                                                    x18 is kotlinx.coroutines.CancellationException
...
                                                    throw x18
...
                                                        x18,
...
                                        } catch (x19: Throwable) {
                                            if (x19 is kotlinx.coroutines.CancellationException) {
                                                throw x19
...
                                                    x19,
...
                                        } catch (x20: Throwable) {
                                            if (x20 is kotlinx.coroutines.CancellationException) {
                                                throw x20
...
                                                    x20,
```
Imports: import androidx.compose.ui.graphics.vector.ImageVector; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.WideNavigationRailItem (railsWideHome) (dsl-screen-kit-android))
DSL:
```
id: railsWideHome
element: driver
driver: m3
ref: m3.WideNavigationRailItem
props:
  selected: ${state.section == 0}
  railExpanded: ${state.railOpen}
children: []
slots:
  icon:
    id: railsWideHomeIcon
    element: Icon
    props:
      icon:
        icon:
          set: '"material"'
          name: '"home"'
  label:
    id: railsWideHomeLabel
    element: Text
    props:
      text: '"Home"'
events:
  click:
    assign:
      - path: section
        value: '0'
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomRails.kt
                            Host(id = "railsWideHome") {
                                androidx.compose.material3.WideNavigationRailItem(
                                    selected = (state.section == 0L),
                                    railExpanded = state.railOpen,
                                    icon = {
                                        Host(id = "railsWideHomeIcon") {
                                            Icon(
                                                icon = SkIconStyle(
                                                    SkIconRef("material", "home"),
                                                    24f,
                                                    null,
                                                ),
                                                iconColor = parseColor(colors.primaryText),
                                            )
                                        }
                                    },
                                    label = {
                                        Host(id = "railsWideHomeLabel") {
                                            Text(
                                                text = "Home",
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
                                            state = state.copy(section = 0L)
                                        } catch (x9: Throwable) {
                                            if (x9 is kotlinx.coroutines.CancellationException) {
                                                throw x9
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x9,
                                                    "ShowroomRails: element railsWideHome: events.click",
                                                    "assign section",
                                                )
                                            }
                                        }
                                    },
                                )
                            }
...
                                        } catch (x10: Throwable) {
                                            if (x10 is kotlinx.coroutines.CancellationException) {
                                                throw x10
...
                                                    x10,
...
                        val x11 = state.modalOpen
                        val x12 = androidx.compose.material3.rememberWideNavigationRailState(
                            initialValue = if (x11) {
...
                        LaunchedEffect(x11) {
                            if (x11) {
                                x12.expand()
...
                                x12.collapse()
...
                        val x17: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x14 ->
...
                                    Validators.check1(x14, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x14)
                                } catch (x15: Throwable) {
                                    if (x15 is kotlinx.coroutines.CancellationException) {
                                        throw x15
...
                                            x15,
...
                                } catch (x13: Throwable) {
                                    if (x13 is kotlinx.coroutines.CancellationException) {
                                        throw x13
...
                                            x13,
...
                        LaunchedEffect(x12) {
                            snapshotFlow { x12.currentValue }.drop(1).collect { x16 ->
                                x17(
...
                                                x16 == androidx.compose.material3.WideNavigationRailValue.Expanded,
...
                            state = x12,
...
                                            } catch (x18: Throwable) {
...
                                                    x18 is kotlinx.coroutines.CancellationException
...
                                                    throw x18
...
                                                        x18,
...
                                        } catch (x19: Throwable) {
                                            if (x19 is kotlinx.coroutines.CancellationException) {
                                                throw x19
...
                                                    x19,
...
                                        } catch (x20: Throwable) {
                                            if (x20 is kotlinx.coroutines.CancellationException) {
                                                throw x20
...
                                                    x20,
```
Imports: import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.ModalWideNavigationRail (railsModal) (dsl-screen-kit-android))
DSL:
```
id: railsModal
element: driver
driver: m3
ref: m3.ModalWideNavigationRail
props:
  expanded: ${state.modalOpen}
  hideOnCollapse: 'false'
children:
  - id: railsModalSettings
    element: driver
    driver: m3
    ref: m3.WideNavigationRailItem
    props:
      selected: ${state.section == 2}
      railExpanded: ${state.modalOpen}
    children: []
    slots:
      icon:
        id: railsModalSettingsIcon
        element: Icon
        props:
          icon:
            icon:
              set: '"material"'
              name: '"settings"'
      label:
        id: railsModalSettingsLabel
        element: Text
        props:
          text: '"Settings"'
    events:
      click:
        assign:
          - path: section
            value: '2'
          - path: modalOpen
            value: 'false'
        routes: []
slots:
  header:
    id: railsModalToggle
    element: driver
    driver: m3
    ref: m3.IconButton
    props: {}
    children:
      - id: railsModalToggleIcon
        element: Icon
        props:
          icon:
            icon:
              set: '"material"'
              name: '"menu_open"'
    slots: {}
    events:
      click:
        assign:
          - path: modalOpen
            value: ${state.modalOpen == false}
        routes: []
events:
  expandedChange:
    assign:
      - path: modalOpen
        value: ${event.value}
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/elements/Icons.kt
private val glyphMaterialMenuOpen: ImageVector by lazy {
    skGlyph(
        24f,
        24f,
        SkGlyphPath("M3 18h13v-2H3zm0-5h10v-2H3zm0-7v2h13V6zm18 9.59L17.42 12 21 8.41 19.59 7" +
            "l-5 5 5 5z"),
    )
}
...
        "material:menu_open" -> glyphMaterialMenuOpen
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomRails.kt
    /**
     * 
     *
     * @param `value`
     */
    @Serializable

    data class M3ModalWideNavigationRailExpandedChangeEvent (

        @SerialName(value = "value")
        val `value`: kotlin.Boolean

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): M3ModalWideNavigationRailExpandedChangeEvent =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of M3ModalWideNavigationRailExpandedChangeEvent: every required field at
     * the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroM3ModalWideNavigationRailExpandedChangeEvent():
        M3ModalWideNavigationRailExpandedChangeEvent =
            M3ModalWideNavigationRailExpandedChangeEvent(
        `value` = false,
    )
...
                                                )
                                            }
                                        }
                                    },
                                )
                            }
                        }
                    }
                    Host(
                        id = "railsModal",
                        modifier = Modifier
                            .skHostAxes(SkHostAxes(hugWidth = true)),
                    ) {
                        val x11 = state.modalOpen
                        val x12 = androidx.compose.material3.rememberWideNavigationRailState(
                            initialValue = if (x11) {
                                androidx.compose.material3.WideNavigationRailValue.Expanded
                            } else {
                                androidx.compose.material3.WideNavigationRailValue.Collapsed
                            },
                        )
                        LaunchedEffect(x11) {
                            if (x11) {
                                x12.expand()
                            } else {
                                x12.collapse()
                            }
                        }
                        val x17: (JsonElement) -> Unit =
                            latestPayloadEvent(scope) { x14 ->
                                var error: DslErrorView<Any?>? = null
                                var event = Schemas.zeroSchema3()
                                try {
                                    Validators.check1(x14, "event")
                                    event = ktJson.decodeFromJsonElement<Schemas.Schema3>(x14)
                                } catch (x15: Throwable) {
                                    if (x15 is kotlinx.coroutines.CancellationException) {
                                        throw x15
                                    }
                                    if (error == null) {
                                        error = catchError(
                                            x15,
                                            "ShowroomRails: element railsModal: events.expandedChange",
                                            "seam",
                                        )
                                    }
                                }
                                try {
                                    state = state.copy(modalOpen = event.`value`)
                                } catch (x13: Throwable) {
                                    if (x13 is kotlinx.coroutines.CancellationException) {
                                        throw x13
                                    }
                                    if (error == null) {
                                        error = catchError(
                                            x13,
                                            "ShowroomRails: element railsModal: events.expandedChange",
                                            "assign modalOpen",
                                        )
                                    }
                                }
                            }
                        LaunchedEffect(x12) {
                            snapshotFlow { x12.currentValue }.drop(1).collect { x16 ->
                                x17(
                                    skPayload(
                                        M3ModalWideNavigationRailExpandedChangeEvent(
                                            `value` =
                                                x16 == androidx.compose.material3.WideNavigationRailValue.Expanded,
                                        ),
                                    ),
                                )
                            }
                        }
                        androidx.compose.material3.ModalWideNavigationRail(
                            state = x12,
                            hideOnCollapse = false,
                            header = {
                                Host(id = "railsModalToggle") {
                                    androidx.compose.material3.IconButton(
                                        onClick = latestEvent(scope) {
                                            var error: DslErrorView<Any?>? = null
                                            try {
                                                state = state.copy(
                                                    modalOpen = (state.modalOpen == false),
                                                )
                                            } catch (x18: Throwable) {
                                                if (
                                                    x18 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x18
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x18,
                                                        "ShowroomRails: element railsModalToggle: events.click",
                                                        "assign modalOpen",
                                                    )
                                                }
                                            }
                                        },
                                    ) {
                                        Host(id = "railsModalToggleIcon") {
                                            Icon(
                                                icon = SkIconStyle(
                                                    SkIconRef("material", "menu_open"),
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
                            Host(id = "railsModalSettings") {
                                androidx.compose.material3.WideNavigationRailItem(
                                    selected = (state.section == 2L),
                                    railExpanded = state.modalOpen,
                                    icon = {
                                        Host(id = "railsModalSettingsIcon") {
                                            Icon(
                                                icon = SkIconStyle(
                                                    SkIconRef("material", "settings"),
                                                    24f,
                                                    null,
                                                ),
                                                iconColor = parseColor(colors.primaryText),
                                            )
                                        }
                                    },
                                    label = {
                                        Host(id = "railsModalSettingsLabel") {
                                            Text(
                                                text = "Settings",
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
                                            state = state.copy(section = 2L)
                                        } catch (x19: Throwable) {
                                            if (x19 is kotlinx.coroutines.CancellationException) {
                                                throw x19
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x19,
                                                    "ShowroomRails: element railsModalSettings: events.click",
                                                    "assign section",
                                                )
                                            }
                                        }
                                        try {
                                            state = state.copy(modalOpen = false)
                                        } catch (x20: Throwable) {
                                            if (x20 is kotlinx.coroutines.CancellationException) {
                                                throw x20
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x20,
                                                    "ShowroomRails: element railsModalSettings: events.click",
                                                    "assign modalOpen",
```
Imports: import androidx.compose.ui.graphics.vector.ImageVector; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.VerticalSlider (pickersVolume) (dsl-screen-kit-android))
DSL:
```
id: pickersVolume
element: driver
driver: m3
ref: m3.VerticalSlider
props:
  value: ${state.volume}
  steps: '9'
  topToBottom: 'false'
layout:
  height:
    base:
      unit: '"px"'
      value: '200'
children: []
slots: {}
events:
  change:
    assign:
      - path: volume
        value: ${event.value}
    routes: []
  changeFinished:
    assign:
      - path: settled
        value: ${state.settled + 1}
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomPickers.kt
import java.math.BigDecimal
...
    data class M3VerticalSliderChangeEvent (

        @SerialName(value = "value")
        val `value`: kotlin.Double

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): M3VerticalSliderChangeEvent =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of M3VerticalSliderChangeEvent: every required field at the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroM3VerticalSliderChangeEvent(): M3VerticalSliderChangeEvent =
        M3VerticalSliderChangeEvent(
        `value` = 0.0,
    )

    /**
     * 
     *
     * @param `value`
     */
    @Serializable
...
            val number = decimalOf(value) ?: fail(path, "number", kindOf(value))
...
            refuseNonFinite(value, path)
            val number = longOf(value) ?: fail(path, "integer", kindOf(value))
...
            if (boolOf(value) == null) {
                fail(path, "boolean", kindOf(value))
            }
        }

        fun check7(value: JsonElement, path: String) {
...
            if (!value.containsKey("value")) {
                fail("$path/value", "required", "absent")
            }
            value["value"]?.let { check8(it, "$path/value") }
            for (key in value.keys) {
                if (key !in setOf("value")) {
                    fail("$path/$key", "no additional property", "present")
                }
            }
        }

        fun check8(value: JsonElement, path: String) {
            if (value !is JsonObject) {
                fail(path, "object", kindOf(value))
            }
...
            value["hour"]?.let { check4(it, "$path/hour") }
            value["minute"]?.let { check4(it, "$path/minute") }
...
        private fun decimalOf(value: JsonElement): BigDecimal? =
            if (value is JsonPrimitive && value !is JsonNull && !value.isString) {
                value.content.toBigDecimalOrNull()
            } else {
                null
            }
...
                                        id = "pickersVolume",
                                        modifier = Modifier
                                            .skHostAxes(SkHostAxes(hugWidth = true)),
                                        look = HostLook(height = SkSize.Px(200f)),
                                    ) {
                                        val x1 = state.volume.toFloat()
                                        val x2 = androidx.compose.material3.rememberSliderState(
                                            value = x1,
                                            steps = 9,
                                        )
                                        x2.value = x1
                                        val x7: (JsonElement) -> Unit =
                                            latestPayloadEvent(scope) { x4 ->
                                                var error: DslErrorView<Any?>? = null
                                                var event = Schemas.zeroSchema7()
                                                try {
                                                    Validators.check1(x4, "event")
                                                    event = ktJson
                                                        .decodeFromJsonElement<Schemas.Schema7>(
                                                            x4,
                                                        )
                                                } catch (x5: Throwable) {
                                                    if (
                                                        x5 is kotlinx.coroutines.CancellationException
                                                    ) {
                                                        throw x5
                                                    }
                                                    if (error == null) {
                                                        error = catchError(
                                                            x5,
                                                            "ShowroomPickers: element pickersVolume: events.change",
                                                            "seam",
                                                        )
                                                    }
                                                }
                                                try {
                                                    state = state.copy(volume = event.`value`)
                                                } catch (x3: Throwable) {
                                                    if (
                                                        x3 is kotlinx.coroutines.CancellationException
                                                    ) {
                                                        throw x3
                                                    }
                                                    if (error == null) {
                                                        error = catchError(
                                                            x3,
                                                            "ShowroomPickers: element pickersVolume: events.change",
                                                            "assign volume",
                                                        )
                                                    }
                                                }
                                            }
                                        androidx.compose.material3.VerticalSlider(
                                            state = x2,
                                            topToBottom = false,
                                            onValueChange = { x6 ->
                                                x7(
                                                    skPayload(
                                                        M3VerticalSliderChangeEvent(
                                                            `value` = x6.toDouble(),
                                                        ),
                                                    ),
                                                )
                                            },
                                            onValueChangeFinished = latestEvent(scope) {
                                                var error: DslErrorView<Any?>? = null
                                                try {
                                                    state =
                                                        state.copy(settled = (state.settled + 1L))
                                                } catch (x8: Throwable) {
                                                    if (
                                                        x8 is kotlinx.coroutines.CancellationException
                                                    ) {
                                                        throw x8
                                                    }
                                                    if (error == null) {
                                                        error = catchError(
                                                            x8,
                                                            "ShowroomPickers: element pickersVolume: events.changeFinished",
                                                            "assign settled",
                                                        )
                                                    }
                                                }
                                            },
                                        )
                                    }
                                    Host(
...
                                        val x9 = androidx.compose.material3
...
                                        val x14: (JsonElement) -> Unit =
                                            latestPayloadEvent(scope) { x11 ->
...
                                                    Validators.check3(x11, "event")
...
                                                            x11,
...
                                                } catch (x12: Throwable) {
...
                                                        x12 is kotlinx.coroutines.CancellationException
...
                                                        throw x12
...
                                                            x12,
...
                                                } catch (x10: Throwable) {
...
                                                        x10 is kotlinx.coroutines.CancellationException
...
                                                        throw x10
...
                                                            x10,
...
                                        LaunchedEffect(x9) {
                                            snapshotFlow { x9.selectedOption }
...
                                                .collect { x13 ->
                                                x14(
...
                                                            `value` = x13.toLong(),
...
                                            state = x9,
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
                                                                } catch (x17: Throwable) {
...
                                                                        x17 is kotlinx.coroutines.CancellationException
...
                                                                        throw x17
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
                                                        val x25: (JsonElement) -> Unit =
                                                            latestPayloadEvent(scope) { x22 ->
...
                                                                    Validators.check5(x22, "event")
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
                                                                } catch (x21: Throwable) {
...
                                                                        x21 is kotlinx.coroutines.CancellationException
...
                                                                        throw x21
...
                                                                            x21,
...
                                                            onCheckedChange = { x24 ->
                                                                x25(
...
                                                                            `value` = x24,
...
                                        } catch (x26: Throwable) {
                                            if (x26 is kotlinx.coroutines.CancellationException) {
                                                throw x26
...
                                                    x26,
...
                                        } catch (x27: Throwable) {
                                            if (x27 is kotlinx.coroutines.CancellationException) {
                                                throw x27
...
                                                    x27,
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
                                                    } catch (x28: Throwable) {
...
                                                            x28 is kotlinx.coroutines.CancellationException
...
                                                            throw x28
...
                                                                x28,
...
                                                    val x31 = androidx.compose.material3
...
                                                    val x36: (JsonElement) -> Unit =
                                                        latestPayloadEvent(scope) { x33 ->
...
                                                                Validators.check7(x33, "event")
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
                                                            } catch (x32: Throwable) {
...
                                                                    x32 is kotlinx.coroutines.CancellationException
...
                                                                    throw x32
...
                                                                        x32,
...
                                                    LaunchedEffect(x31) {
                                                        snapshotFlow { x31.hour to x31.minute }
...
                                                            .collect { x35 ->
                                                            x36(
...
                                                                                    x35.first
...
                                                                                    x35.second
...
                                                        state = x31,
...
                                    } catch (x37: Throwable) {
                                        if (x37 is kotlinx.coroutines.CancellationException) {
                                            throw x37
...
                                                x37,
```
Imports: import java.math.BigDecimal; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.HostLook; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkSize; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive
##### driver.m3 (m3.ScrollField (pickersHour) (dsl-screen-kit-android))
DSL:
```
id: pickersHour
element: driver
driver: m3
ref: m3.ScrollField
props:
  itemCount: '24'
  index: ${state.hour}
  contentDescription: '"Hour"'
layout:
  width:
    base:
      unit: '"px"'
      value: '120'
  height:
    base:
      unit: '"px"'
      value: '120'
children: []
slots: {}
events:
  change:
    assign:
      - path: hour
        value: ${event.value}
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomPickers.kt
    data class M3ScrollFieldChangeEvent (

        @SerialName(value = "value")
        val `value`: kotlin.Long

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): M3ScrollFieldChangeEvent =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of M3ScrollFieldChangeEvent: every required field at the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroM3ScrollFieldChangeEvent(): M3ScrollFieldChangeEvent =
        M3ScrollFieldChangeEvent(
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
...
            if (boolOf(value) == null) {
                fail(path, "boolean", kindOf(value))
            }
        }

        fun check7(value: JsonElement, path: String) {
...
            if (!value.containsKey("value")) {
                fail("$path/value", "required", "absent")
            }
            value["value"]?.let { check8(it, "$path/value") }
            for (key in value.keys) {
                if (key !in setOf("value")) {
                    fail("$path/$key", "no additional property", "present")
                }
            }
        }

        fun check8(value: JsonElement, path: String) {
            if (value !is JsonObject) {
                fail(path, "object", kindOf(value))
            }
...
            value["hour"]?.let { check4(it, "$path/hour") }
            value["minute"]?.let { check4(it, "$path/minute") }
...
                                    Host(
                                        id = "pickersHour",
                                        modifier = Modifier
                                            .skHostAxes(SkHostAxes(hugWidth = true)),
                                        look = HostLook(
                                            width = SkSize.Px(120f),
                                            height = SkSize.Px(120f),
                                        ),
                                    ) {
                                        val x9 = androidx.compose.material3
                                            .rememberScrollFieldState(
                                            itemCount = 24,
                                            index = state.hour.toInt(),
                                        )
                                        val x14: (JsonElement) -> Unit =
                                            latestPayloadEvent(scope) { x11 ->
                                                var error: DslErrorView<Any?>? = null
                                                var event = Schemas.zeroSchema9()
                                                try {
                                                    Validators.check3(x11, "event")
                                                    event = ktJson
                                                        .decodeFromJsonElement<Schemas.Schema9>(
                                                            x11,
                                                        )
                                                } catch (x12: Throwable) {
                                                    if (
                                                        x12 is kotlinx.coroutines.CancellationException
                                                    ) {
                                                        throw x12
                                                    }
                                                    if (error == null) {
                                                        error = catchError(
                                                            x12,
                                                            "ShowroomPickers: element pickersHour: events.change",
                                                            "seam",
                                                        )
                                                    }
                                                }
                                                try {
                                                    state = state.copy(hour = event.`value`)
                                                } catch (x10: Throwable) {
                                                    if (
                                                        x10 is kotlinx.coroutines.CancellationException
                                                    ) {
                                                        throw x10
                                                    }
                                                    if (error == null) {
                                                        error = catchError(
                                                            x10,
                                                            "ShowroomPickers: element pickersHour: events.change",
                                                            "assign hour",
                                                        )
                                                    }
                                                }
                                            }
                                        LaunchedEffect(x9) {
                                            snapshotFlow { x9.selectedOption }
                                                .drop(1)
                                                .collect { x13 ->
                                                x14(
                                                    skPayload(
                                                        M3ScrollFieldChangeEvent(
                                                            `value` = x13.toLong(),
                                                        ),
                                                    ),
                                                )
                                            }
                                        }
                                        androidx.compose.material3.ScrollField(
                                            state = x9,
                                            contentDescription = "Hour",
                                        )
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
                                                                } catch (x17: Throwable) {
...
                                                                        x17 is kotlinx.coroutines.CancellationException
...
                                                                        throw x17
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
                                                        val x25: (JsonElement) -> Unit =
                                                            latestPayloadEvent(scope) { x22 ->
...
                                                                    Validators.check5(x22, "event")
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
                                                                } catch (x21: Throwable) {
...
                                                                        x21 is kotlinx.coroutines.CancellationException
...
                                                                        throw x21
...
                                                                            x21,
...
                                                            onCheckedChange = { x24 ->
                                                                x25(
...
                                                                            `value` = x24,
...
                                        } catch (x26: Throwable) {
                                            if (x26 is kotlinx.coroutines.CancellationException) {
                                                throw x26
...
                                                    x26,
...
                                        } catch (x27: Throwable) {
                                            if (x27 is kotlinx.coroutines.CancellationException) {
                                                throw x27
...
                                                    x27,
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
                                                    } catch (x28: Throwable) {
...
                                                            x28 is kotlinx.coroutines.CancellationException
...
                                                            throw x28
...
                                                                x28,
...
                                                    val x31 = androidx.compose.material3
...
                                                    val x36: (JsonElement) -> Unit =
                                                        latestPayloadEvent(scope) { x33 ->
...
                                                                Validators.check7(x33, "event")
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
                                                            } catch (x32: Throwable) {
...
                                                                    x32 is kotlinx.coroutines.CancellationException
...
                                                                    throw x32
...
                                                                        x32,
...
                                                    LaunchedEffect(x31) {
                                                        snapshotFlow { x31.hour to x31.minute }
...
                                                            .collect { x35 ->
                                                            x36(
...
                                                                                    x35.first
...
                                                                                    x35.second
...
                                                        state = x31,
...
                                    } catch (x37: Throwable) {
                                        if (x37 is kotlinx.coroutines.CancellationException) {
                                            throw x37
...
                                                x37,
```
Imports: import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.HostLook; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkSize; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonObject
##### driver.m3 (m3.DropdownMenuPopup (pickersSortMenu) (dsl-screen-kit-android))
DSL:
```
id: pickersSortMenu
element: driver
driver: m3
ref: m3.DropdownMenuPopup
props:
  expanded: ${state.menuOpen}
children:
  - id: pickersSortBy
    element: driver
    driver: m3
    ref: m3.DropdownMenuGroup
    props: {}
    children:
      - id: pickersSortByName
        element: driver
        driver: m3
        ref: m3.SelectableDropdownMenuItem
        props:
          selected: ${state.sort == "name"}
        children: []
        slots:
          text:
            id: pickersSortByNameText
            element: Text
            props:
              text: '"Name"'
        events:
          click:
            assign:
              - path: sort
                value: '"name"'
              - path: menuOpen
                value: 'false'
            routes: []
      - id: pickersSortByPrice
        element: driver
        driver: m3
        ref: m3.SelectableDropdownMenuItem
        props:
          selected: ${state.sort == "price"}
        children: []
        slots:
          text:
            id: pickersSortByPriceText
            element: Text
            props:
              text: '"Price"'
          supportingText:
            id: pickersSortByPriceHint
            element: Text
            props:
              text: '"Lowest first"'
        events:
          click:
            assign:
              - path: sort
                value: '"price"'
              - path: menuOpen
                value: 'false'
            routes: []
    slots: {}
    events: {}
  - id: pickersSortOrder
    element: driver
    driver: m3
    ref: m3.DropdownMenuGroup
    props: {}
    children:
      - id: pickersSortDescending
        element: driver
        driver: m3
        ref: m3.CheckableDropdownMenuItem
        props:
          checked: ${state.descending}
        children: []
        slots:
          text:
            id: pickersSortDescendingText
            element: Text
            props:
              text: '"Descending"'
        events:
          change:
            assign:
              - path: descending
                value: ${event.value}
            routes: []
    slots: {}
    events: {}
slots: {}
events:
  dismissRequest:
    assign:
      - path: menuOpen
        value: 'false'
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomPickers.kt
import kotlinx.serialization.json.booleanOrNull
...
    data class M3CheckableDropdownMenuItemChangeEvent (

        @SerialName(value = "value")
        val `value`: kotlin.Boolean

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): M3CheckableDropdownMenuItemChangeEvent =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of M3CheckableDropdownMenuItemChangeEvent: every required field at the
     * zero of its
     * own type, every optional field absent.
     */
    internal fun zeroM3CheckableDropdownMenuItemChangeEvent():
        M3CheckableDropdownMenuItemChangeEvent =
            M3CheckableDropdownMenuItemChangeEvent(
        `value` = false,
    )

    /**
     * 
     *
     * @param `value`
     */
    @Serializable
...
            if (boolOf(value) == null) {
                fail(path, "boolean", kindOf(value))
            }
        }

        fun check7(value: JsonElement, path: String) {
...
            if (!value.containsKey("value")) {
                fail("$path/value", "required", "absent")
            }
            value["value"]?.let { check8(it, "$path/value") }
            for (key in value.keys) {
                if (key !in setOf("value")) {
                    fail("$path/$key", "no additional property", "present")
                }
            }
        }

        fun check8(value: JsonElement, path: String) {
            if (value !is JsonObject) {
                fail(path, "object", kindOf(value))
            }
...
        private fun boolOf(value: JsonElement): Boolean? =
            if (value is JsonPrimitive && value !is JsonNull && !value.isString) {
                value.booleanOrNull
            } else {
                null
            }
...
                                    Host(
                                        id = "pickersSortMenu",
                                        modifier = Modifier
                                            .skHostAxes(SkHostAxes(hugHeight = true)),
                                    ) {
                                        androidx.compose.material3.DropdownMenuPopup(
                                            expanded = state.menuOpen,
                                            onDismissRequest = latestEvent(scope) {
                                                var error: DslErrorView<Any?>? = null
                                                try {
                                                    state = state.copy(menuOpen = false)
                                                } catch (x16: Throwable) {
                                                    if (
                                                        x16 is kotlinx.coroutines.CancellationException
                                                    ) {
                                                        throw x16
                                                    }
                                                    if (error == null) {
                                                        error = catchError(
                                                            x16,
                                                            "ShowroomPickers: element pickersSortMenu: events.dismissRequest",
                                                            "assign menuOpen",
                                                        )
                                                    }
                                                }
                                            },
                                        ) {
                                            Host(id = "pickersSortBy") {
                                                androidx.compose.material3.DropdownMenuGroup(
                                                    shapes = androidx.compose.material3.MenuDefaults
                                                        .groupShape(
                                                            index = 0,
                                                            count = 2,
                                                        ),
                                                ) {
                                                    Host(id = "pickersSortByName") {
                                                        androidx.compose.material3
                                                            .SelectableDropdownMenuItem(
                                                            shapes =
                                                                androidx.compose.material3
                                                                    .MenuDefaults
                                                                        .itemShape(
                                                                            index = 0,
                                                                            count = 2,
                                                                        ),
                                                            selected = (state.sort == "name"),
                                                            text = {
                                                                Host(id = "pickersSortByNameText") {
                                                                    Text(
                                                                        text = "Name",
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
                                                            },
                                                            onClick = latestEvent(scope) {
                                                                var error: DslErrorView<Any?>? =
                                                                    null
                                                                try {
                                                                    state =
                                                                        state.copy(sort = "name")
                                                                } catch (x17: Throwable) {
                                                                    if (
                                                                        x17 is kotlinx.coroutines.CancellationException
                                                                    ) {
                                                                        throw x17
                                                                    }
                                                                    if (error == null) {
                                                                        error = catchError(
                                                                            x17,
                                                                            "ShowroomPickers: element pickersSortByName: events.click",
                                                                            "assign sort",
                                                                        )
                                                                    }
                                                                }
                                                                try {
                                                                    state =
                                                                        state.copy(menuOpen = false)
                                                                } catch (x18: Throwable) {
                                                                    if (
                                                                        x18 is kotlinx.coroutines.CancellationException
                                                                    ) {
                                                                        throw x18
                                                                    }
                                                                    if (error == null) {
                                                                        error = catchError(
                                                                            x18,
                                                                            "ShowroomPickers: element pickersSortByName: events.click",
                                                                            "assign menuOpen",
                                                                        )
                                                                    }
                                                                }
                                                            },
                                                        )
                                                    }
                                                    Host(id = "pickersSortByPrice") {
                                                        androidx.compose.material3
                                                            .SelectableDropdownMenuItem(
                                                            shapes =
                                                                androidx.compose.material3
                                                                    .MenuDefaults
                                                                        .itemShape(
                                                                            index = 1,
                                                                            count = 2,
                                                                        ),
                                                            selected = (state.sort == "price"),
                                                            text = {
                                                                Host(
                                                                    id = "pickersSortByPriceText",
                                                                ) {
                                                                    Text(
                                                                        text = "Price",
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
                                                            },
                                                            supportingText = {
                                                                Host(
                                                                    id = "pickersSortByPriceHint",
                                                                ) {
                                                                    Text(
                                                                        text = "Lowest first",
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
                                                            },
                                                            onClick = latestEvent(scope) {
                                                                var error: DslErrorView<Any?>? =
                                                                    null
                                                                try {
                                                                    state =
                                                                        state.copy(sort = "price")
                                                                } catch (x19: Throwable) {
                                                                    if (
                                                                        x19 is kotlinx.coroutines.CancellationException
                                                                    ) {
                                                                        throw x19
                                                                    }
                                                                    if (error == null) {
                                                                        error = catchError(
                                                                            x19,
                                                                            "ShowroomPickers: element pickersSortByPrice: events.click",
                                                                            "assign sort",
                                                                        )
                                                                    }
                                                                }
                                                                try {
                                                                    state =
                                                                        state.copy(menuOpen = false)
                                                                } catch (x20: Throwable) {
                                                                    if (
                                                                        x20 is kotlinx.coroutines.CancellationException
                                                                    ) {
                                                                        throw x20
                                                                    }
                                                                    if (error == null) {
                                                                        error = catchError(
                                                                            x20,
                                                                            "ShowroomPickers: element pickersSortByPrice: events.click",
                                                                            "assign menuOpen",
                                                                        )
                                                                    }
                                                                }
                                                            },
                                                        )
                                                    }
                                                }
                                            }
                                            Host(id = "pickersSortOrder") {
                                                androidx.compose.material3.DropdownMenuGroup(
                                                    shapes = androidx.compose.material3.MenuDefaults
                                                        .groupShape(
                                                            index = 1,
                                                            count = 2,
                                                        ),
                                                ) {
                                                    Host(id = "pickersSortDescending") {
                                                        val x25: (JsonElement) -> Unit =
                                                            latestPayloadEvent(scope) { x22 ->
                                                                var error: DslErrorView<Any?>? =
                                                                    null
                                                                var event = Schemas.zeroSchema3()
                                                                try {
                                                                    Validators.check5(x22, "event")
                                                                    event = ktJson
                                                                        .decodeFromJsonElement<Schemas.Schema3>(
                                                                            x22,
                                                                        )
                                                                } catch (x23: Throwable) {
                                                                    if (
                                                                        x23 is kotlinx.coroutines.CancellationException
                                                                    ) {
                                                                        throw x23
                                                                    }
                                                                    if (error == null) {
                                                                        error = catchError(
                                                                            x23,
                                                                            "ShowroomPickers: element pickersSortDescending: events.change",
                                                                            "seam",
                                                                        )
                                                                    }
                                                                }
                                                                try {
                                                                    state = state.copy(
                                                                        descending = event.`value`,
                                                                    )
                                                                } catch (x21: Throwable) {
                                                                    if (
                                                                        x21 is kotlinx.coroutines.CancellationException
                                                                    ) {
                                                                        throw x21
                                                                    }
                                                                    if (error == null) {
                                                                        error = catchError(
                                                                            x21,
                                                                            "ShowroomPickers: element pickersSortDescending: events.change",
                                                                            "assign descending",
                                                                        )
                                                                    }
                                                                }
                                                            }
                                                        androidx.compose.material3
                                                            .CheckableDropdownMenuItem(
                                                            shapes =
                                                                androidx.compose.material3
                                                                    .MenuDefaults
                                                                        .itemShape(
                                                                            index = 0,
                                                                            count = 1,
                                                                        ),
                                                            checked = state.descending,
                                                            text = {
                                                                Host(
                                                                    id =
                                                                        "pickersSortDescendingText",
                                                                ) {
                                                                    Text(
                                                                        text = "Descending",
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
                                                            },
                                                            onCheckedChange = { x24 ->
                                                                x25(
                                                                    skPayload(
                                                                        M3CheckableDropdownMenuItemChangeEvent(
                                                                            `value` = x24,
                                                                        ),
                                                                    ),
                                                                )
                                                            },
                                                        )
                                                    }
                                                }
                                            }
                                        }
                                    }
...
                                        } catch (x26: Throwable) {
                                            if (x26 is kotlinx.coroutines.CancellationException) {
                                                throw x26
...
                                                    x26,
...
                                        } catch (x27: Throwable) {
                                            if (x27 is kotlinx.coroutines.CancellationException) {
                                                throw x27
...
                                                    x27,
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
                                                    } catch (x28: Throwable) {
...
                                                            x28 is kotlinx.coroutines.CancellationException
...
                                                            throw x28
...
                                                                x28,
...
                                                    val x31 = androidx.compose.material3
...
                                                    val x36: (JsonElement) -> Unit =
                                                        latestPayloadEvent(scope) { x33 ->
...
                                                                Validators.check7(x33, "event")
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
                                                            } catch (x32: Throwable) {
...
                                                                    x32 is kotlinx.coroutines.CancellationException
...
                                                                    throw x32
...
                                                                        x32,
...
                                                    LaunchedEffect(x31) {
                                                        snapshotFlow { x31.hour to x31.minute }
...
                                                            .collect { x35 ->
                                                            x36(
...
                                                                                    x35.first
...
                                                                                    x35.second
...
                                                        state = x31,
...
                                    } catch (x37: Throwable) {
                                        if (x37 is kotlinx.coroutines.CancellationException) {
                                            throw x37
...
                                                x37,
```
Imports: import kotlinx.serialization.json.booleanOrNull; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive
##### driver.m3 (m3.DropdownMenuGroup (pickersSortBy) (dsl-screen-kit-android))
DSL:
```
id: pickersSortBy
element: driver
driver: m3
ref: m3.DropdownMenuGroup
props: {}
children:
  - id: pickersSortByName
    element: driver
    driver: m3
    ref: m3.SelectableDropdownMenuItem
    props:
      selected: ${state.sort == "name"}
    children: []
    slots:
      text:
        id: pickersSortByNameText
        element: Text
        props:
          text: '"Name"'
    events:
      click:
        assign:
          - path: sort
            value: '"name"'
          - path: menuOpen
            value: 'false'
        routes: []
  - id: pickersSortByPrice
    element: driver
    driver: m3
    ref: m3.SelectableDropdownMenuItem
    props:
      selected: ${state.sort == "price"}
    children: []
    slots:
      text:
        id: pickersSortByPriceText
        element: Text
        props:
          text: '"Price"'
      supportingText:
        id: pickersSortByPriceHint
        element: Text
        props:
          text: '"Lowest first"'
    events:
      click:
        assign:
          - path: sort
            value: '"price"'
          - path: menuOpen
            value: 'false'
        routes: []
slots: {}
events: {}
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomPickers.kt
                                            Host(id = "pickersSortBy") {
...
                                                            count = 2,
...
                                                    Host(id = "pickersSortByName") {
                                                        androidx.compose.material3
                                                            .SelectableDropdownMenuItem(
                                                            shapes =
                                                                androidx.compose.material3
                                                                    .MenuDefaults
                                                                        .itemShape(
                                                                            index = 0,
                                                                            count = 2,
                                                                        ),
                                                            selected = (state.sort == "name"),
                                                            text = {
                                                                Host(id = "pickersSortByNameText") {
                                                                    Text(
                                                                        text = "Name",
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
                                                            },
                                                            onClick = latestEvent(scope) {
...
                                                                    state =
                                                                        state.copy(sort = "name")
                                                                } catch (x17: Throwable) {
                                                                    if (
                                                                        x17 is kotlinx.coroutines.CancellationException
                                                                    ) {
                                                                        throw x17
                                                                    }
                                                                    if (error == null) {
                                                                        error = catchError(
                                                                            x17,
                                                                            "ShowroomPickers: element pickersSortByName: events.click",
                                                                            "assign sort",
                                                                        )
                                                                    }
                                                                }
                                                                try {
                                                                    state =
                                                                        state.copy(menuOpen = false)
                                                                } catch (x18: Throwable) {
                                                                    if (
                                                                        x18 is kotlinx.coroutines.CancellationException
                                                                    ) {
                                                                        throw x18
                                                                    }
                                                                    if (error == null) {
                                                                        error = catchError(
...
                                                                            "ShowroomPickers: element pickersSortByName: events.click",
                                                                            "assign menuOpen",
...
                                                                    }
                                                                }
                                                            },
                                                        )
                                                    }
                                                    Host(id = "pickersSortByPrice") {
                                                        androidx.compose.material3
                                                            .SelectableDropdownMenuItem(
                                                            shapes =
                                                                androidx.compose.material3
                                                                    .MenuDefaults
                                                                        .itemShape(
                                                                            index = 1,
                                                                            count = 2,
                                                                        ),
                                                            selected = (state.sort == "price"),
                                                            text = {
                                                                Host(
                                                                    id = "pickersSortByPriceText",
                                                                ) {
                                                                    Text(
                                                                        text = "Price",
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
                                                            },
                                                            supportingText = {
                                                                Host(
                                                                    id = "pickersSortByPriceHint",
                                                                ) {
                                                                    Text(
                                                                        text = "Lowest first",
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
                                                            },
                                                            onClick = latestEvent(scope) {
                                                                var error: DslErrorView<Any?>? =
                                                                    null
                                                                try {
                                                                    state =
                                                                        state.copy(sort = "price")
...
                                                                            "ShowroomPickers: element pickersSortByPrice: events.click",
                                                                            "assign sort",
                                                                        )
                                                                    }
                                                                }
                                                                try {
                                                                    state =
                                                                        state.copy(menuOpen = false)
                                                                } catch (x20: Throwable) {
                                                                    if (
                                                                        x20 is kotlinx.coroutines.CancellationException
                                                                    ) {
                                                                        throw x20
                                                                    }
                                                                    if (error == null) {
                                                                        error = catchError(
                                                                            x20,
                                                                            "ShowroomPickers: element pickersSortByPrice: events.click",
                                                                            "assign menuOpen",
                                                                        )
                                                                    }
                                                                }
                                                            },
                                                        )
                                                    }
                                                }
                                            }
                                            Host(id = "pickersSortOrder") {
                                                androidx.compose.material3.DropdownMenuGroup(
                                                    shapes = androidx.compose.material3.MenuDefaults
                                                        .groupShape(
                                                            index = 1,
                                                            count = 2,
                                                        ),
                                                ) {
                                                    Host(id = "pickersSortDescending") {
                                                        val x25: (JsonElement) -> Unit =
                                                            latestPayloadEvent(scope) { x22 ->
                                                                var error: DslErrorView<Any?>? =
                                                                    null
                                                                var event = Schemas.zeroSchema3()
                                                                try {
                                                                    Validators.check5(x22, "event")
                                                                    event = ktJson
                                                                        .decodeFromJsonElement<Schemas.Schema3>(
                                                                            x22,
                                                                        )
                                                                } catch (x23: Throwable) {
                                                                    if (
                                                                        x23 is kotlinx.coroutines.CancellationException
                                                                    ) {
                                                                        throw x23
                                                                    }
                                                                    if (error == null) {
                                                                        error = catchError(
                                                                            x23,
...
                                                                } catch (x21: Throwable) {
...
                                                                        x21 is kotlinx.coroutines.CancellationException
...
                                                                        throw x21
...
                                                                            x21,
...
                                                            onCheckedChange = { x24 ->
                                                                x25(
...
                                                                            `value` = x24,
...
                                        } catch (x26: Throwable) {
                                            if (x26 is kotlinx.coroutines.CancellationException) {
                                                throw x26
...
                                                    x26,
...
                                        } catch (x27: Throwable) {
                                            if (x27 is kotlinx.coroutines.CancellationException) {
                                                throw x27
...
                                                    x27,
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
                                                    } catch (x28: Throwable) {
...
                                                            x28 is kotlinx.coroutines.CancellationException
...
                                                            throw x28
...
                                                                x28,
...
                                                    val x31 = androidx.compose.material3
...
                                                    val x36: (JsonElement) -> Unit =
                                                        latestPayloadEvent(scope) { x33 ->
...
                                                                Validators.check7(x33, "event")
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
                                                            } catch (x32: Throwable) {
...
                                                                    x32 is kotlinx.coroutines.CancellationException
...
                                                                    throw x32
...
                                                                        x32,
...
                                                    LaunchedEffect(x31) {
                                                        snapshotFlow { x31.hour to x31.minute }
...
                                                            .collect { x35 ->
                                                            x36(
...
                                                                                    x35.first
...
                                                                                    x35.second
...
                                                        state = x31,
...
                                    } catch (x37: Throwable) {
                                        if (x37 is kotlinx.coroutines.CancellationException) {
                                            throw x37
...
                                                x37,
```
Imports: import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.SelectableDropdownMenuItem (pickersSortByName) (dsl-screen-kit-android))
DSL:
```
id: pickersSortByName
element: driver
driver: m3
ref: m3.SelectableDropdownMenuItem
props:
  selected: ${state.sort == "name"}
children: []
slots:
  text:
    id: pickersSortByNameText
    element: Text
    props:
      text: '"Name"'
events:
  click:
    assign:
      - path: sort
        value: '"name"'
      - path: menuOpen
        value: 'false'
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomPickers.kt
                                                    Host(id = "pickersSortByName") {
...
                                                                            count = 2,
...
                                                            selected = (state.sort == "name"),
                                                            text = {
                                                                Host(id = "pickersSortByNameText") {
                                                                    Text(
                                                                        text = "Name",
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
                                                            },
                                                            onClick = latestEvent(scope) {
                                                                var error: DslErrorView<Any?>? =
                                                                    null
                                                                try {
                                                                    state =
                                                                        state.copy(sort = "name")
                                                                } catch (x17: Throwable) {
                                                                    if (
                                                                        x17 is kotlinx.coroutines.CancellationException
                                                                    ) {
                                                                        throw x17
                                                                    }
                                                                    if (error == null) {
                                                                        error = catchError(
                                                                            x17,
                                                                            "ShowroomPickers: element pickersSortByName: events.click",
                                                                            "assign sort",
                                                                        )
                                                                    }
                                                                }
                                                                try {
                                                                    state =
                                                                        state.copy(menuOpen = false)
                                                                } catch (x18: Throwable) {
                                                                    if (
                                                                        x18 is kotlinx.coroutines.CancellationException
                                                                    ) {
                                                                        throw x18
                                                                    }
                                                                    if (error == null) {
                                                                        error = catchError(
                                                                            x18,
                                                                            "ShowroomPickers: element pickersSortByName: events.click",
                                                                            "assign menuOpen",
                                                                        )
                                                                    }
                                                                }
                                                            },
                                                        )
                                                    }
                                                    Host(id = "pickersSortByPrice") {
                                                        androidx.compose.material3
                                                            .SelectableDropdownMenuItem(
                                                            shapes =
                                                                androidx.compose.material3
                                                                    .MenuDefaults
                                                                        .itemShape(
                                                                            index = 1,
                                                                            count = 2,
                                                                        ),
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
                                                        val x25: (JsonElement) -> Unit =
                                                            latestPayloadEvent(scope) { x22 ->
...
                                                                    Validators.check5(x22, "event")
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
                                                                } catch (x21: Throwable) {
...
                                                                        x21 is kotlinx.coroutines.CancellationException
...
                                                                        throw x21
...
                                                                            x21,
...
                                                            onCheckedChange = { x24 ->
                                                                x25(
...
                                                                            `value` = x24,
...
                                        } catch (x26: Throwable) {
                                            if (x26 is kotlinx.coroutines.CancellationException) {
                                                throw x26
...
                                                    x26,
...
                                        } catch (x27: Throwable) {
                                            if (x27 is kotlinx.coroutines.CancellationException) {
                                                throw x27
...
                                                    x27,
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
                                                    } catch (x28: Throwable) {
...
                                                            x28 is kotlinx.coroutines.CancellationException
...
                                                            throw x28
...
                                                                x28,
...
                                                    val x31 = androidx.compose.material3
...
                                                    val x36: (JsonElement) -> Unit =
                                                        latestPayloadEvent(scope) { x33 ->
...
                                                                Validators.check7(x33, "event")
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
                                                            } catch (x32: Throwable) {
...
                                                                    x32 is kotlinx.coroutines.CancellationException
...
                                                                    throw x32
...
                                                                        x32,
...
                                                    LaunchedEffect(x31) {
                                                        snapshotFlow { x31.hour to x31.minute }
...
                                                            .collect { x35 ->
                                                            x36(
...
                                                                                    x35.first
...
                                                                                    x35.second
...
                                                        state = x31,
...
                                    } catch (x37: Throwable) {
                                        if (x37 is kotlinx.coroutines.CancellationException) {
                                            throw x37
...
                                                x37,
```
Imports: import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.CheckableDropdownMenuItem (pickersSortDescending) (dsl-screen-kit-android))
DSL:
```
id: pickersSortDescending
element: driver
driver: m3
ref: m3.CheckableDropdownMenuItem
props:
  checked: ${state.descending}
children: []
slots:
  text:
    id: pickersSortDescendingText
    element: Text
    props:
      text: '"Descending"'
events:
  change:
    assign:
      - path: descending
        value: ${event.value}
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomPickers.kt
import kotlinx.serialization.json.booleanOrNull
...
    data class M3CheckableDropdownMenuItemChangeEvent (

        @SerialName(value = "value")
        val `value`: kotlin.Boolean

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): M3CheckableDropdownMenuItemChangeEvent =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of M3CheckableDropdownMenuItemChangeEvent: every required field at the
     * zero of its
     * own type, every optional field absent.
     */
    internal fun zeroM3CheckableDropdownMenuItemChangeEvent():
        M3CheckableDropdownMenuItemChangeEvent =
            M3CheckableDropdownMenuItemChangeEvent(
        `value` = false,
    )

    /**
     * 
     *
     * @param `value`
     */
    @Serializable
...
            if (boolOf(value) == null) {
                fail(path, "boolean", kindOf(value))
            }
        }

        fun check7(value: JsonElement, path: String) {
...
            if (!value.containsKey("value")) {
                fail("$path/value", "required", "absent")
            }
            value["value"]?.let { check8(it, "$path/value") }
            for (key in value.keys) {
                if (key !in setOf("value")) {
                    fail("$path/$key", "no additional property", "present")
                }
            }
        }

        fun check8(value: JsonElement, path: String) {
            if (value !is JsonObject) {
                fail(path, "object", kindOf(value))
            }
...
        private fun boolOf(value: JsonElement): Boolean? =
            if (value is JsonPrimitive && value !is JsonNull && !value.isString) {
                value.booleanOrNull
            } else {
                null
            }
...
                                                ) {
                                                    Host(id = "pickersSortDescending") {
                                                        val x25: (JsonElement) -> Unit =
                                                            latestPayloadEvent(scope) { x22 ->
                                                                var error: DslErrorView<Any?>? =
                                                                    null
                                                                var event = Schemas.zeroSchema3()
                                                                try {
                                                                    Validators.check5(x22, "event")
                                                                    event = ktJson
                                                                        .decodeFromJsonElement<Schemas.Schema3>(
                                                                            x22,
                                                                        )
                                                                } catch (x23: Throwable) {
                                                                    if (
                                                                        x23 is kotlinx.coroutines.CancellationException
                                                                    ) {
                                                                        throw x23
                                                                    }
                                                                    if (error == null) {
                                                                        error = catchError(
                                                                            x23,
                                                                            "ShowroomPickers: element pickersSortDescending: events.change",
                                                                            "seam",
                                                                        )
                                                                    }
                                                                }
                                                                try {
                                                                    state = state.copy(
                                                                        descending = event.`value`,
                                                                    )
                                                                } catch (x21: Throwable) {
                                                                    if (
                                                                        x21 is kotlinx.coroutines.CancellationException
                                                                    ) {
                                                                        throw x21
                                                                    }
                                                                    if (error == null) {
                                                                        error = catchError(
                                                                            x21,
                                                                            "ShowroomPickers: element pickersSortDescending: events.change",
                                                                            "assign descending",
                                                                        )
                                                                    }
                                                                }
                                                            }
                                                        androidx.compose.material3
                                                            .CheckableDropdownMenuItem(
                                                            shapes =
                                                                androidx.compose.material3
                                                                    .MenuDefaults
                                                                        .itemShape(
                                                                            index = 0,
                                                                            count = 1,
                                                                        ),
                                                            checked = state.descending,
                                                            text = {
                                                                Host(
                                                                    id =
                                                                        "pickersSortDescendingText",
                                                                ) {
                                                                    Text(
                                                                        text = "Descending",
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
                                                            },
                                                            onCheckedChange = { x24 ->
                                                                x25(
                                                                    skPayload(
                                                                        M3CheckableDropdownMenuItemChangeEvent(
                                                                            `value` = x24,
                                                                        ),
                                                                    ),
                                                                )
                                                            },
                                                        )
                                                    }
                                                }
...
                                        } catch (x26: Throwable) {
                                            if (x26 is kotlinx.coroutines.CancellationException) {
                                                throw x26
...
                                                    x26,
...
                                        } catch (x27: Throwable) {
                                            if (x27 is kotlinx.coroutines.CancellationException) {
                                                throw x27
...
                                                    x27,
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
                                                    } catch (x28: Throwable) {
...
                                                            x28 is kotlinx.coroutines.CancellationException
...
                                                            throw x28
...
                                                                x28,
...
                                                    val x31 = androidx.compose.material3
...
                                                    val x36: (JsonElement) -> Unit =
                                                        latestPayloadEvent(scope) { x33 ->
...
                                                                Validators.check7(x33, "event")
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
                                                            } catch (x32: Throwable) {
...
                                                                    x32 is kotlinx.coroutines.CancellationException
...
                                                                    throw x32
...
                                                                        x32,
...
                                                    LaunchedEffect(x31) {
                                                        snapshotFlow { x31.hour to x31.minute }
...
                                                            .collect { x35 ->
                                                            x36(
...
                                                                                    x35.first
...
                                                                                    x35.second
...
                                                        state = x31,
...
                                    } catch (x37: Throwable) {
                                        if (x37 is kotlinx.coroutines.CancellationException) {
                                            throw x37
...
                                                x37,
```
Imports: import kotlinx.serialization.json.booleanOrNull; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive
