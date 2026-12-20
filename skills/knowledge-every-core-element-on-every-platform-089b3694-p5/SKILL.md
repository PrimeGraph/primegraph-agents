---
name: knowledge-every-core-element-on-every-platform-089b3694-p5
description: "Reference text the PrimeGraph agents load at their start; it is never invoked by hand."
user-invocable: false
---

##### driver.m3 (m3.TextButton (pickersShowVeil) (dsl-screen-kit-android))
DSL:
```
id: pickersShowVeil
element: driver
driver: m3
ref: m3.TextButton
props: {}
children:
  - id: pickersShowVeilLabel
    element: Text
    props:
      text: '"Dim the screen"'
slots: {}
events:
  click:
    assign:
      - path: veil
        value: 'true'
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomPickers.kt
                                id = "pickersShowVeil",
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .skHostAxes(SkHostAxes(fillWidth = true, hugHeight = true)),
                            ) {
                                androidx.compose.material3.TextButton(
                                    onClick = latestEvent(scope) {
                                        var error: DslErrorView<Any?>? = null
                                        try {
                                            state = state.copy(veil = true)
                                        } catch (x27: Throwable) {
                                            if (x27 is kotlinx.coroutines.CancellationException) {
                                                throw x27
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x27,
                                                    "ShowroomPickers: element pickersShowVeil: events.click",
                                                    "assign veil",
                                                )
                                            }
                                        }
                                    },
                                ) {
                                    Host(id = "pickersShowVeilLabel") {
                                        Text(
                                            text = "Dim the screen",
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
Imports: import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.Scrim (pickersVeil) (dsl-screen-kit-android))
DSL:
```
id: pickersVeil
element: driver
driver: m3
ref: m3.Scrim
layout:
  visible: ${state.veil}
props:
  contentDescription: '"Close the dimmed screen"'
children: []
slots: {}
events:
  click:
    assign:
      - path: veil
        value: 'false'
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomPickers.kt
                    if (state.veil) {
                        Host(
                            id = "pickersVeil",
                            modifier = Modifier
                                .skStackChild(SkStackExpand),
                        ) {
                            androidx.compose.material3.Scrim(
                                contentDescription = "Close the dimmed screen",
                                onClick = latestEvent(scope) {
                                    var error: DslErrorView<Any?>? = null
                                    try {
                                        state = state.copy(veil = false)
                                    } catch (x37: Throwable) {
                                        if (x37 is kotlinx.coroutines.CancellationException) {
                                            throw x37
                                        }
                                        if (error == null) {
                                            error = catchError(
                                                x37,
                                                "ShowroomPickers: element pickersVeil: events.click",
                                                "assign veil",
                                            )
                                        }
                                    }
                                },
                            )
                        }
                    }
```
Imports: import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkStackExpand; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/web-shop.yaml at Home.tree.children.18.slots.divider:
```yaml
id: muiDivider
element: driver
driver: mui
ref: mui.Divider
props: {}
children: []
slots: {}
```

### element slot
Placeholder inside a component tree where the host renders the content it passes for the slot `name`; renders nothing when the host passes none. Children: none. Events: none.

#### Facts
Group: Composition. Children: none.
Slots: none. Binds a value: false.

#### Fields
- name: string — Slot name, unique within the component tree


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### element.slot (cardAction (dsl-screen-kit-web))
DSL:
```
id: cardAction
element: slot
name: action
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/components/ProductCard.tsx
import type { JSX, ReactNode } from 'react';
...
import { useLiveState } from '../app/states.tsx';
...
interface Slots {
  action?: ReactNode;
}
...
  slots: Slots;
...
  { input, callbacks, events, slots, rootHost }: Props,
...
            {slots.action}
```
Imports: import type { JSX, ReactNode } from 'react';; import { useLiveState } from '../app/states.tsx';
##### element.slot (cardAction (dsl-screen-kit-ios))
DSL:
```
id: cardAction
element: slot
name: action
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/Components/Components.ProductCard.swift
        public struct Slots {
            public let action: (() -> AnyView)?

            public init(
                action: (() -> AnyView)? = nil
            ) {
                self.action = action
            }
        }
...
        let slots: Slots
...
            slots: Slots = Slots(),
...
            self.slots = slots
...
                            slots.action?()
```
##### element.slot (cardAction (dsl-screen-kit-android))
DSL:
```
id: cardAction
element: slot
name: action
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/components/ProductCard.kt
    data class Slots(
        val action: (@Composable () -> Unit)? = null,
    )
...
        slots: Slots = Slots(),
...
                        slots.action?.invoke()
```
Imports: import androidx.compose.runtime.Composable

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at theme.components.ProductCard.tree.child.children.4:
```yaml
id: cardAction
element: slot
name: action
```
