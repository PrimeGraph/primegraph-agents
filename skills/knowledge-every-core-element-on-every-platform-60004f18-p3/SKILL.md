---
name: knowledge-every-core-element-on-every-platform-60004f18-p3
description: "Reference text the PrimeGraph agents load at their start; it is never invoked by hand."
user-invocable: false
---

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
