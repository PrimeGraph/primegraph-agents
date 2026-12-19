---
name: knowledge-every-core-element-on-android-kotlin-jet-4dffa0ec-p3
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
