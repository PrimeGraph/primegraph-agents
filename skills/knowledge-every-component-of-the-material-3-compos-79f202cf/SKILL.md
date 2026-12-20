---
name: knowledge-every-component-of-the-material-3-compos-79f202cf
description: "Reference text the PrimeGraph agents load at their start; it is never invoked by hand."
user-invocable: false
---

## Every component of the Material 3 (Compose Material 3) driver

### driverComponent m3.Button
A filled button for the most important action of a screen.

#### Facts
Group: Actions. Children: multi. Slots: none.
Event click.

#### Fields
- enabled?: boolean = true — Whether the button is enabled; a disabled button ignores input and is d…

#### What it compiles into
##### driver.m3.Button (the m3 component m3.Button)
Kotlin / compose:
```
composable: Button (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: multi
slots: none
events: click
props: enabled
```
##### driver.m3 (m3.Button (m3Save) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomPickers.tree.children.0.children.2:
```yaml
id: pickersPickTime
element: driver
driver: m3
ref: m3.Button
props: {}
children:
  - id: pickersPickTimeLabel
    element: Text
    props:
      text: '"Pick a time"'
slots: {}
events:
  click:
    assign:
      - path: timeOpen
        value: 'true'
    routes: []
```

### driverComponent m3.ElevatedButton
A filled tonal button lifted by a shadow, for an action that must stand out from a patterned background.

#### Facts
Group: Actions. Children: multi. Slots: none.
Event click.

#### Fields
- enabled?: boolean = true — Whether the button is enabled; a disabled button ignores input and is d…

#### What it compiles into
##### driver.m3.ElevatedButton (the m3 component m3.ElevatedButton)
Kotlin / compose:
```
composable: ElevatedButton (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: multi
slots: none
events: click
props: enabled
```

### driverComponent m3.FilledTonalButton
A button filled with the secondary container color, for an important action that is not the primary one.

#### Facts
Group: Actions. Children: multi. Slots: none.
Event click.

#### Fields
- enabled?: boolean = true — Whether the button is enabled; a disabled button ignores input and is d…

#### What it compiles into
##### driver.m3.FilledTonalButton (the m3 component m3.FilledTonalButton)
Kotlin / compose:
```
composable: FilledTonalButton (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: multi
slots: none
events: click
props: enabled
```

### driverComponent m3.OutlinedButton
A button drawn with an outline, for an important action that is not the primary one.

#### Facts
Group: Actions. Children: multi. Slots: none.
Event click.

#### Fields
- enabled?: boolean = true — Whether the button is enabled; a disabled button ignores input and is d…

#### What it compiles into
##### driver.m3.OutlinedButton (the m3 component m3.OutlinedButton)
Kotlin / compose:
```
composable: OutlinedButton (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: multi
slots: none
events: click
props: enabled
```

### driverComponent m3.TextButton
A button drawn as text only, for the least prominent actions such as those of a dialog.

#### Facts
Group: Actions. Children: multi. Slots: none.
Event click.

#### Fields
- enabled?: boolean = true — Whether the button is enabled; a disabled button ignores input and is d…

#### What it compiles into
##### driver.m3.TextButton (the m3 component m3.TextButton)
Kotlin / compose:
```
composable: TextButton (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: multi
slots: none
events: click
props: enabled
```
##### driver.m3 (m3.TextButton (pickersShowVeil) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomPickers.tree.children.0.children.4.branches.0.child.slots.confirmButton:
```yaml
id: pickersTimeOk
element: driver
driver: m3
ref: m3.TextButton
props: {}
children:
  - id: pickersTimeOkLabel
    element: Text
    props:
      text: '"OK"'
slots: {}
events:
  click:
    assign:
      - path: timeOpen
        value: 'false'
    routes: []
```

### driverComponent m3.IconButton
A button drawn as its icon alone, for a compact supplementary action.

#### Facts
Group: Actions. Children: multi. Slots: none.
Event click.

#### Fields
- enabled?: boolean = true — Whether the button is enabled; a disabled button ignores input and is d…

#### What it compiles into
##### driver.m3.IconButton (the m3 component m3.IconButton)
Kotlin / compose:
```
composable: IconButton (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: multi
slots: none
events: click
props: enabled
```
##### driver.m3 (m3.IconButton (showroomTopBarBack) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomBars.tree.children.0.slots.navigationIcon:
```yaml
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
```

### driverComponent m3.FilledIconButton
An icon button filled with the primary color, for a prominent compact action.

#### Facts
Group: Actions. Children: multi. Slots: none.
Event click.

#### Fields
- enabled?: boolean = true — Whether the button is enabled; a disabled button ignores input and is d…

#### What it compiles into
##### driver.m3.FilledIconButton (the m3 component m3.FilledIconButton)
Kotlin / compose:
```
composable: FilledIconButton (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: multi
slots: none
events: click
props: enabled
```

### driverComponent m3.FilledTonalIconButton
An icon button filled with the secondary container color, between the filled and the outlined icon button in emphasis.

#### Facts
Group: Actions. Children: multi. Slots: none.
Event click.

#### Fields
- enabled?: boolean = true — Whether the button is enabled; a disabled button ignores input and is d…

#### What it compiles into
##### driver.m3.FilledTonalIconButton (the m3 component m3.FilledTonalIconButton)
Kotlin / compose:
```
composable: FilledTonalIconButton (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: multi
slots: none
events: click
props: enabled
```

### driverComponent m3.OutlinedIconButton
An icon button drawn with an outline, for a compact action of medium emphasis.

#### Facts
Group: Actions. Children: multi. Slots: none.
Event click.

#### Fields
- enabled?: boolean = true — Whether the button is enabled; a disabled button ignores input and is d…

#### What it compiles into
##### driver.m3.OutlinedIconButton (the m3 component m3.OutlinedIconButton)
Kotlin / compose:
```
composable: OutlinedIconButton (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: multi
slots: none
events: click
props: enabled
```

### driverComponent m3.IconToggleButton
An icon button that toggles between checked and unchecked, such as a favourite mark.

#### Facts
Group: Actions. Children: multi. Slots: none.
Event change.

#### Fields
- checked: boolean — Whether the button is checked.
- enabled?: boolean = true — Whether the button is enabled; a disabled button ignores input and is d…

#### What it compiles into
##### driver.m3.IconToggleButton (the m3 component m3.IconToggleButton)
Kotlin / compose:
```
composable: IconToggleButton (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: change -> onCheckedChange
children: multi
slots: none
events: change(value)
props: checked, enabled
```

### driverComponent m3.FilledIconToggleButton
A filled icon button that toggles between checked and unchecked.

#### Facts
Group: Actions. Children: multi. Slots: none.
Event change.

#### Fields
- checked: boolean — Whether the button is checked.
- enabled?: boolean = true — Whether the button is enabled; a disabled button ignores input and is d…

#### What it compiles into
##### driver.m3.FilledIconToggleButton (the m3 component m3.FilledIconToggleButton)
Kotlin / compose:
```
composable: FilledIconToggleButton (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: change -> onCheckedChange
children: multi
slots: none
events: change(value)
props: checked, enabled
```

### driverComponent m3.FilledTonalIconToggleButton
A tonal icon button that toggles between checked and unchecked.

#### Facts
Group: Actions. Children: multi. Slots: none.
Event change.

#### Fields
- checked: boolean — Whether the button is checked.
- enabled?: boolean = true — Whether the button is enabled; a disabled button ignores input and is d…

#### What it compiles into
##### driver.m3.FilledTonalIconToggleButton (the m3 component m3.FilledTonalIconToggleButton)
Kotlin / compose:
```
composable: FilledTonalIconToggleButton (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: change -> onCheckedChange
children: multi
slots: none
events: change(value)
props: checked, enabled
```

### driverComponent m3.OutlinedIconToggleButton
An outlined icon button that toggles between checked and unchecked.

#### Facts
Group: Actions. Children: multi. Slots: none.
Event change.

#### Fields
- checked: boolean — Whether the button is checked.
- enabled?: boolean = true — Whether the button is enabled; a disabled button ignores input and is d…

#### What it compiles into
##### driver.m3.OutlinedIconToggleButton (the m3 component m3.OutlinedIconToggleButton)
Kotlin / compose:
```
composable: OutlinedIconToggleButton (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: change -> onCheckedChange
children: multi
slots: none
events: change(value)
props: checked, enabled
```

### driverComponent m3.ToggleButton
A filled button that toggles between checked and unchecked, its shape morphing as it toggles.

#### Facts
Group: Actions. Children: multi. Slots: icon.
Event change.

#### Fields
- checked: boolean — Whether the button is checked.
- enabled?: boolean = true — Whether the button is enabled; a disabled button ignores input and is d…

#### What it compiles into
##### driver.m3.ToggleButton (the m3 component m3.ToggleButton)
Kotlin / compose:
```
composable: ToggleButton (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: change -> onCheckedChange
children: multi
slots: icon
events: change(value)
props: checked, enabled
```
##### driver.m3 (m3.ToggleButton (buttonsBold) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomButtons.tree.children.0.children.0:
```yaml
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

### driverComponent m3.ElevatedToggleButton
A toggle button lifted by a shadow, for a toggle that must stand out from a patterned background.

#### Facts
Group: Actions. Children: multi. Slots: icon.
Event change.

#### Fields
- checked: boolean — Whether the button is checked.
- enabled?: boolean = true — Whether the button is enabled; a disabled button ignores input and is d…

#### What it compiles into
##### driver.m3.ElevatedToggleButton (the m3 component m3.ElevatedToggleButton)
Kotlin / compose:
```
composable: ElevatedToggleButton (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: change -> onCheckedChange
children: multi
slots: icon
events: change(value)
props: checked, enabled
```
##### driver.m3 (m3.ElevatedToggleButton (buttonsItalic) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomButtons.tree.children.0.children.1:
```yaml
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

### driverComponent m3.FilledTonalToggleButton
A toggle button filled with the secondary container color, for a toggle of medium emphasis.

#### Facts
Group: Actions. Children: multi. Slots: icon.
Event change.

#### Fields
- checked: boolean — Whether the button is checked.
- enabled?: boolean = true — Whether the button is enabled; a disabled button ignores input and is d…

#### What it compiles into
##### driver.m3.FilledTonalToggleButton (the m3 component m3.FilledTonalToggleButton)
Kotlin / compose:
```
composable: FilledTonalToggleButton (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: change -> onCheckedChange
children: multi
slots: icon
events: change(value)
props: checked, enabled
```
##### driver.m3 (m3.FilledTonalToggleButton (buttonsUnderline) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomButtons.tree.children.0.children.2:
```yaml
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

### driverComponent m3.OutlinedToggleButton
A toggle button drawn with an outline, filled while it is checked.

#### Facts
Group: Actions. Children: multi. Slots: icon.
Event change.

#### Fields
- checked: boolean — Whether the button is checked.
- enabled?: boolean = true — Whether the button is enabled; a disabled button ignores input and is d…

#### What it compiles into
##### driver.m3.OutlinedToggleButton (the m3 component m3.OutlinedToggleButton)
Kotlin / compose:
```
composable: OutlinedToggleButton (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: change -> onCheckedChange
children: multi
slots: icon
events: change(value)
props: checked, enabled
```
##### driver.m3 (m3.OutlinedToggleButton (buttonsStrike) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomButtons.tree.children.0.children.3:
```yaml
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

### driverComponent m3.FloatingActionButton
A floating action button for the primary action of a screen.

#### Facts
Group: Actions. Children: multi. Slots: none.
Event click.

#### Fields
(no props)

#### What it compiles into
##### driver.m3.FloatingActionButton (the m3 component m3.FloatingActionButton)
Kotlin / compose:
```
composable: FloatingActionButton (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: multi
slots: none
events: click
props: none
```
##### driver.m3 (m3.FloatingActionButton (barsToolsFabButton) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomBars.tree.children.3.children.1.slots.floatingActionButton:
```yaml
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

### driverComponent m3.SmallFloatingActionButton
A small floating action button, for a secondary action or a compact screen.

#### Facts
Group: Actions. Children: multi. Slots: none.
Event click.

#### Fields
(no props)

#### What it compiles into
##### driver.m3.SmallFloatingActionButton (the m3 component m3.SmallFloatingActionButton)
Kotlin / compose:
```
composable: SmallFloatingActionButton (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: multi
slots: none
events: click
props: none
```
##### driver.m3 (m3.SmallFloatingActionButton (barsSideFabButton) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomBars.tree.children.4.children.1.slots.floatingActionButton:
```yaml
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

### driverComponent m3.LargeFloatingActionButton
A large floating action button, for a primary action that must dominate a large screen.

#### Facts
Group: Actions. Children: multi. Slots: none.
Event click.

#### Fields
(no props)

#### What it compiles into
##### driver.m3.LargeFloatingActionButton (the m3 component m3.LargeFloatingActionButton)
Kotlin / compose:
```
composable: LargeFloatingActionButton (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: multi
slots: none
events: click
props: none
```

### driverComponent m3.MediumFloatingActionButton
A medium floating action button, between the regular and the large one in size.

#### Facts
Group: Actions. Children: multi. Slots: none.
Event click.

#### Fields
(no props)

#### What it compiles into
##### driver.m3.MediumFloatingActionButton (the m3 component m3.MediumFloatingActionButton)
Kotlin / compose:
```
composable: MediumFloatingActionButton (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: multi
slots: none
events: click
props: none
```
##### driver.m3 (m3.MediumFloatingActionButton (buttonsMediumFab) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomButtons.tree.children.2.children.0:
```yaml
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

### driverComponent m3.ExtendedFloatingActionButton
A floating action button that carries a text label beside its icon and collapses to the icon alone.

#### Facts
Group: Actions. Children: slots. Slots: text, icon.
Event click.

#### Fields
- expanded?: boolean = true — Whether the button shows its text label; collapsed it shows the icon on…

#### What it compiles into
##### driver.m3.ExtendedFloatingActionButton (the m3 component m3.ExtendedFloatingActionButton)
Kotlin / compose:
```
composable: ExtendedFloatingActionButton (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): text, icon
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: slots
slots: text, icon
events: click
props: expanded
```

### driverComponent m3.SmallExtendedFloatingActionButton
A small extended floating action button that carries a text label beside its icon and collapses to the icon alone.

#### Facts
Group: Actions. Children: slots. Slots: text, icon.
Event click.

#### Fields
- expanded?: boolean = true — Whether the button shows its text label; collapsed it shows the icon on…

#### What it compiles into
##### driver.m3.SmallExtendedFloatingActionButton (the m3 component m3.SmallExtendedFloatingActionButton)
Kotlin / compose:
```
composable: SmallExtendedFloatingActionButton (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): text, icon
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: slots
slots: text, icon
events: click
props: expanded
```
##### driver.m3 (m3.SmallExtendedFloatingActionButton (buttonsSmallExtended) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomButtons.tree.children.2.children.1:
```yaml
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

### driverComponent m3.MediumExtendedFloatingActionButton
A medium extended floating action button that carries a text label beside its icon and collapses to the icon alone.

#### Facts
Group: Actions. Children: slots. Slots: text, icon.
Event click.

#### Fields
- expanded?: boolean = true — Whether the button shows its text label; collapsed it shows the icon on…

#### What it compiles into
##### driver.m3.MediumExtendedFloatingActionButton (the m3 component m3.MediumExtendedFloatingActionButton)
Kotlin / compose:
```
composable: MediumExtendedFloatingActionButton (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): text, icon
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: slots
slots: text, icon
events: click
props: expanded
```
##### driver.m3 (m3.MediumExtendedFloatingActionButton (buttonsMediumExtended) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomButtons.tree.children.3.children.0:
```yaml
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

### driverComponent m3.LargeExtendedFloatingActionButton
A large extended floating action button that carries a text label beside its icon and collapses to the icon alone.

#### Facts
Group: Actions. Children: slots. Slots: text, icon.
Event click.

#### Fields
- expanded?: boolean = true — Whether the button shows its text label; collapsed it shows the icon on…

#### What it compiles into
##### driver.m3.LargeExtendedFloatingActionButton (the m3 component m3.LargeExtendedFloatingActionButton)
Kotlin / compose:
```
composable: LargeExtendedFloatingActionButton (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): text, icon
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: slots
slots: text, icon
events: click
props: expanded
```
##### driver.m3 (m3.LargeExtendedFloatingActionButton (buttonsLargeExtended) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomButtons.tree.children.3.children.1:
```yaml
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

### driverComponent m3.FloatingActionButtonMenu
A floating action button that opens a menu of related actions stacked above it; its children are the menu items.

#### Facts
Group: Actions. Children: multi. Slots: button.

#### Fields
- expanded: boolean — Whether the menu is open and shows its items.
- horizontalAlignment?: enum Start|CenterHorizontally|End = "End" — Where the items line up across the width of the menu.

#### What it compiles into
##### driver.m3.FloatingActionButtonMenu (the m3 component m3.FloatingActionButtonMenu)
Kotlin / compose:
```
composable: FloatingActionButtonMenu (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): button
clickable overload only when click is handled: null
event callbacks: none
children: multi
slots: button
events: none
props: expanded, horizontalAlignment
```
##### driver.m3 (m3.FloatingActionButtonMenu (buttonsFabMenu) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomButtons.tree.children.4.children.0:
```yaml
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
# ... the rest of this piece is cut
```

### driverComponent m3.FloatingActionButtonMenuItem
One action of a floating action button menu, drawn as its icon and text.

#### Facts
Group: Actions. Children: slots. Slots: text, icon.
Event click.

#### Fields
(no props)

#### What it compiles into
##### driver.m3.FloatingActionButtonMenuItem (the m3 component m3.FloatingActionButtonMenuItem)
Kotlin / compose:
```
composable: FloatingActionButtonMenuItem (scoped function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): text, icon
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: slots
slots: text, icon
events: click
props: none
```
##### driver.m3 (m3.FloatingActionButtonMenuItem (buttonsFabMenuCamera) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomButtons.tree.children.4.children.0.children.0:
```yaml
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

### driverComponent m3.ToggleFloatingActionButton
A floating action button that toggles between checked and unchecked, morphing its shape, as the button of a floating action button menu.

#### Facts
Group: Actions. Children: multi. Slots: none.
Event change.

#### Fields
- checked: boolean — Whether the button is checked, as while its menu is open.

#### What it compiles into
##### driver.m3.ToggleFloatingActionButton (the m3 component m3.ToggleFloatingActionButton)
Kotlin / compose:
```
composable: ToggleFloatingActionButton (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: change -> onCheckedChange
children: multi
slots: none
events: change(value)
props: checked
```
##### driver.m3 (m3.ToggleFloatingActionButton (buttonsFabMenuToggle) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomButtons.tree.children.4.children.0.slots.button:
```yaml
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

### driverComponent m3.SingleChoiceSegmentedButtonRow
A row of segmented buttons of which exactly one is selected at a time.

#### Facts
Group: Actions. Children: multi. Slots: none.

#### Fields
(no props)

#### What it compiles into
##### driver.m3.SingleChoiceSegmentedButtonRow (the m3 component m3.SingleChoiceSegmentedButtonRow)
Kotlin / compose:
```
composable: SingleChoiceSegmentedButtonRow (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: none
children: multi
slots: none
events: none
props: none
```
##### driver.m3 (m3.SingleChoiceSegmentedButtonRow (m3Categories) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Home.tree.children.18.children.7:
```yaml
id: m3Categories
element: driver
driver: m3
ref: m3.SingleChoiceSegmentedButtonRow
props: {}
children:
  - id: m3CategoryAll
    events:
      click:
        assign:
          - path: category
            value: '"all"'
        routes: []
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
  - id: m3CategoryGarden
    events:
      click:
        assign:
          - path: category
            value: '"garden"'
        routes: []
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
slots: {}
```

### driverComponent m3.MultiChoiceSegmentedButtonRow
A row of segmented buttons of which any number can be checked at a time.

#### Facts
Group: Actions. Children: multi. Slots: none.

#### Fields
(no props)

#### What it compiles into
##### driver.m3.MultiChoiceSegmentedButtonRow (the m3 component m3.MultiChoiceSegmentedButtonRow)
Kotlin / compose:
```
composable: MultiChoiceSegmentedButtonRow (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: none
children: multi
slots: none
events: none
props: none
```

### driverComponent m3.SegmentedButton
One segment of a single choice segmented button row, selected when its option is chosen.

#### Facts
Group: Actions. Children: slots. Slots: icon, label.
Event click.

#### Fields
- selected: boolean — Whether the segment is the selected option of its row.
- enabled?: boolean = true — Whether the segment is enabled; a disabled segment ignores input and is…

#### What it compiles into
##### driver.m3.SegmentedButton (the m3 component m3.SegmentedButton)
Kotlin / compose:
```
composable: SegmentedButton (scoped function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): label
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: slots
slots: icon, label
events: click
props: selected, enabled
```
##### driver.m3 (m3.SegmentedButton (m3CategoryAll) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Home.tree.children.18.children.7.children.0:
```yaml
id: m3CategoryAll
events:
  click:
    assign:
      - path: category
        value: '"all"'
    routes: []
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
```

### driverComponent m3.MultiChoiceSegmentedButton
One segment of a multi choice segmented button row, checked or unchecked on its own.

#### Facts
Group: Actions. Children: slots. Slots: icon, label.
Event change.

#### Fields
- checked: boolean — Whether the segment is checked.
- enabled?: boolean = true — Whether the segment is enabled; a disabled segment ignores input and is…

#### What it compiles into
##### driver.m3.MultiChoiceSegmentedButton (the m3 component m3.MultiChoiceSegmentedButton)
Kotlin / compose:
```
composable: SegmentedButton (scoped function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): label
clickable overload only when click is handled: null
event callbacks: change -> onCheckedChange
children: slots
slots: icon, label
events: change(value)
props: checked, enabled
```

### driverComponent m3.SplitButtonLayout
A split button: a leading button for the main action beside a trailing button that opens related actions.

#### Facts
Group: Actions. Children: slots. Slots: leadingButton, trailingButton.

#### Fields
(no props)

#### What it compiles into
##### driver.m3.SplitButtonLayout (the m3 component m3.SplitButtonLayout)
Kotlin / compose:
```
composable: SplitButtonLayout (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): leadingButton, trailingButton
clickable overload only when click is handled: null
event callbacks: none
children: slots
slots: leadingButton, trailingButton
events: none
props: none
```
##### driver.m3 (m3.SplitButtonLayout (buttonsSplit) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomButtons.tree.children.1:
```yaml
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
# ... the rest of this piece is cut
```

### driverComponent m3.SplitButtonLeadingButton
The leading button of a split button, for its main action.

#### Facts
Group: Actions. Children: multi. Slots: none.
Event click.

#### Fields
- enabled?: boolean = true — Whether the button is enabled; a disabled button ignores input and is d…

#### What it compiles into
##### driver.m3.SplitButtonLeadingButton (the m3 component m3.SplitButtonLeadingButton)
Kotlin / compose:
```
composable: LeadingButton (top function of androidx.compose.material3.SplitButtonDefaults)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: multi
slots: none
events: click
props: enabled
```
##### driver.m3 (m3.SplitButtonLeadingButton (buttonsSplitSend) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomButtons.tree.children.1.slots.leadingButton:
```yaml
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

### driverComponent m3.SplitButtonTrailingButton
The trailing button of a split button, checked while the related actions it opens are shown.

#### Facts
Group: Actions. Children: multi. Slots: none.
Event change.

#### Fields
- checked: boolean — Whether the button is checked, as while its menu is open.
- enabled?: boolean = true — Whether the button is enabled; a disabled button ignores input and is d…

#### What it compiles into
##### driver.m3.SplitButtonTrailingButton (the m3 component m3.SplitButtonTrailingButton)
Kotlin / compose:
```
composable: TrailingButton (top function of androidx.compose.material3.SplitButtonDefaults)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: change -> onCheckedChange
children: multi
slots: none
events: change(value)
props: checked, enabled
```
##### driver.m3 (m3.SplitButtonTrailingButton (buttonsSplitMore) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomButtons.tree.children.1.slots.trailingButton:
```yaml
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

### driverComponent m3.Badge
A small status marker that shows a count or a dot over another component.

#### Facts
Group: Communication. Children: multi. Slots: none.

#### Fields
(no props)

#### What it compiles into
##### driver.m3.Badge (the m3 component m3.Badge)
Kotlin / compose:
```
composable: Badge (top function of androidx.compose.material3)
content: optional
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: none
children: multi
slots: none
events: none
props: none
```

### driverComponent m3.BadgedBox
A box that places a badge over the top end corner of its content, such as an icon.

#### Facts
Group: Communication. Children: multi. Slots: badge.

#### Fields
(no props)

#### What it compiles into
##### driver.m3.BadgedBox (the m3 component m3.BadgedBox)
Kotlin / compose:
```
composable: BadgedBox (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): badge
clickable overload only when click is handled: null
event callbacks: none
children: multi
slots: badge
events: none
props: none
```

### driverComponent m3.CircularProgressIndicator
A circular indicator that shows the progress of a task or that a task is running.

#### Facts
Group: Communication. Children: none. Slots: none.

#### Fields
- progress?: number — The progress between 0 and 1; null shows the indeterminate indicator th…
- strokeCap?: enum Butt|Round|Square — The shape of the ends of the indicator stroke.

#### What it compiles into
##### driver.m3.CircularProgressIndicator (the m3 component m3.CircularProgressIndicator)
Kotlin / compose:
```
composable: CircularProgressIndicator (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: none
children: none
slots: none
events: none
props: progress, strokeCap
```

### driverComponent m3.LinearProgressIndicator
A horizontal bar that shows the progress of a task or that a task is running.

#### Facts
Group: Communication. Children: none. Slots: none.

#### Fields
- progress?: number — The progress between 0 and 1; null shows the indeterminate indicator th…
- strokeCap?: enum Butt|Round|Square — The shape of the ends of the indicator stroke.

#### What it compiles into
##### driver.m3.LinearProgressIndicator (the m3 component m3.LinearProgressIndicator)
Kotlin / compose:
```
composable: LinearProgressIndicator (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: none
children: none
slots: none
events: none
props: progress, strokeCap
```
##### driver.m3 (m3.LinearProgressIndicator (m3Loading) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Home.tree.children.18.children.6:
```yaml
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

### driverComponent m3.CircularWavyProgressIndicator
A circular indicator drawn as a wave that shows the progress of a task or that a task is running.

#### Facts
Group: Communication. Children: none. Slots: none.

#### Fields
- progress?: number — The progress between 0 and 1; null shows the indeterminate indicator th…

#### What it compiles into
##### driver.m3.CircularWavyProgressIndicator (the m3 component m3.CircularWavyProgressIndicator)
Kotlin / compose:
```
composable: CircularWavyProgressIndicator (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: none
children: none
slots: none
events: none
props: progress
```
##### driver.m3 (m3.CircularWavyProgressIndicator (buttonsCircularWave) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomButtons.tree.children.6.children.0:
```yaml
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

### driverComponent m3.LinearWavyProgressIndicator
A horizontal bar drawn as a wave that shows the progress of a task or that a task is running.

#### Facts
Group: Communication. Children: none. Slots: none.

#### Fields
- progress?: number — The progress between 0 and 1; null shows the indeterminate indicator th…

#### What it compiles into
##### driver.m3.LinearWavyProgressIndicator (the m3 component m3.LinearWavyProgressIndicator)
Kotlin / compose:
```
composable: LinearWavyProgressIndicator (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: none
children: none
slots: none
events: none
props: progress
```
##### driver.m3 (m3.LinearWavyProgressIndicator (buttonsLinearWave) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomButtons.tree.children.5:
```yaml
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

### driverComponent m3.Snackbar
A brief message at the bottom of the screen about a finished process, with an optional action.

#### Facts
Group: Communication. Children: multi. Slots: action, dismissAction.

#### Fields
- actionOnNewLine?: boolean = false — Whether the action is placed on its own line below the message.

#### What it compiles into
##### driver.m3.Snackbar (the m3 component m3.Snackbar)
Kotlin / compose:
```
composable: Snackbar (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: none
children: multi
slots: action, dismissAction
events: none
props: actionOnNewLine
```

### driverComponent m3.TooltipBox
A box that shows a tooltip next to its content when the content is long pressed or hovered.

#### Facts
Group: Communication. Children: multi. Slots: tooltip.

#### Fields
- enableUserInput?: boolean = true — Whether long presses and hovers on the content show the tooltip.

#### What it compiles into
##### driver.m3.TooltipBox (the m3 component m3.TooltipBox)
Kotlin / compose:
```
composable: TooltipBox (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): tooltip
clickable overload only when click is handled: null
event callbacks: none
children: multi
slots: tooltip
events: none
props: enableUserInput
```
##### driver.m3 (m3.TooltipBox (m3Help) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at Home.tree.children.18.children.12:
```yaml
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

### driverComponent m3.PlainTooltip
A plain tooltip of a short text that names or describes the component it points at.

#### Facts
Group: Communication. Children: multi. Slots: none.

#### Fields
(no props)

#### What it compiles into
##### driver.m3.PlainTooltip (the m3 component m3.PlainTooltip)
Kotlin / compose:
```
composable: PlainTooltip (scoped function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: none
children: multi
slots: none
events: none
props: none
```
##### driver.m3 (m3.PlainTooltip (m3HelpTip) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at Home.tree.children.18.children.12.slots.tooltip:
```yaml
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

### driverComponent m3.RichTooltip
A rich tooltip with an optional title and action that explains the component it points at.

#### Facts
Group: Communication. Children: slots. Slots: title, action, text.

#### Fields
(no props)

#### What it compiles into
##### driver.m3.RichTooltip (the m3 component m3.RichTooltip)
Kotlin / compose:
```
composable: RichTooltip (scoped function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): text
clickable overload only when click is handled: null
event callbacks: none
children: slots
slots: title, action, text
events: none
props: none
```

### driverComponent m3.PullToRefreshBox
A container that refreshes its content when the user pulls it down from the top.

#### Facts
Group: Communication. Children: multi. Slots: indicator.
Event refresh.

#### Fields
- isRefreshing: boolean — Whether a refresh is running; the indicator spins while it is.
- enabled?: boolean = true — Whether pulling the content down starts a refresh; a disabled box ignor…
- threshold?: number — How far the content is pulled before letting go starts a refresh, in lo…

#### What it compiles into
##### driver.m3.PullToRefreshBox (the m3 component m3.PullToRefreshBox)
Kotlin / compose:
```
composable: PullToRefreshBox (top function of androidx.compose.material3.pulltorefresh)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: refresh -> onRefresh
children: multi
slots: indicator
events: refresh
props: isRefreshing, enabled, threshold
```
##### driver.m3 (m3.PullToRefreshBox (showroomRefresh) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at Showroom.tree.children.0.children.0:
```yaml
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
# ... the rest of this piece is cut
```

### driverComponent m3.Card
A filled card that groups content and actions about one subject. With a click handler the whole card is clickable.

#### Facts
Group: Containment. Children: multi. Slots: none.
Event click.

#### Fields
- enabled?: boolean = true — Whether the card is enabled; a disabled card ignores input and is drawn…

#### What it compiles into
##### driver.m3.Card (the m3 component m3.Card)
Kotlin / compose:
```
composable: Card (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: [object Object]
event callbacks: click -> onClick
children: multi
slots: none
events: click
props: enabled
```
##### driver.m3 (m3.Card (m3Section) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at Home.tree.children.18:
```yaml
id: m3Section
element: driver
driver: m3
ref: m3.Card
props: {}
children:
  - id: m3TopBar
    element: driver
    driver: m3
    ref: m3.TopAppBar
    props: {}
    children: []
    slots:
      title:
        id: m3TopBarTitle
        element: Text
        props:
          text: '"Material 3"'
      navigationIcon:
        id: m3TopBarMenu
        element: Icon
        props:
          icon:
            icon:
              set: '"material"'
              name: '"menu"'
      actions:
        id: m3TopBarBasket
        element: Icon
        props:
          icon:
            icon:
              set: '"material"'
              name: '"shopping_basket"'
  - id: m3Search
    element: driver
    driver: m3
    ref: m3.TextField
    props:
      value: ${state.query}
      singleLine: 'true'
    children: []
    slots:
      label:
# ... the rest of this piece is cut
```

### driverComponent m3.ElevatedCard
A card lifted by a shadow that groups content and actions about one subject. With a click handler the whole card is clickable.

#### Facts
Group: Containment. Children: multi. Slots: none.
Event click.

#### Fields
- enabled?: boolean = true — Whether the card is enabled; a disabled card ignores input and is drawn…

#### What it compiles into
##### driver.m3.ElevatedCard (the m3 component m3.ElevatedCard)
Kotlin / compose:
```
composable: ElevatedCard (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: [object Object]
event callbacks: click -> onClick
children: multi
slots: none
events: click
props: enabled
```

### driverComponent m3.OutlinedCard
A card drawn with an outline that groups content and actions about one subject. With a click handler the whole card is clickable.

#### Facts
Group: Containment. Children: multi. Slots: none.
Event click.

#### Fields
- enabled?: boolean = true — Whether the card is enabled; a disabled card ignores input and is drawn…

#### What it compiles into
##### driver.m3.OutlinedCard (the m3 component m3.OutlinedCard)
Kotlin / compose:
```
composable: OutlinedCard (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: [object Object]
event callbacks: click -> onClick
children: multi
slots: none
events: click
props: enabled
```

### driverComponent m3.ListItem
One row of a list with a headline and optional overline, supporting text and leading and trailing content. With a click or long click handler the whole row is clickable.

#### Facts
Group: Containment. Children: slots. Slots: headlineContent, overlineContent, supportingContent, leadingContent, trailingContent.
Event click.
Event longClick.

#### Fields
- enabled?: boolean = true — Whether the row is enabled; a disabled row ignores input and is drawn d…

#### What it compiles into
##### driver.m3.ListItem (the m3 component m3.ListItem)
Kotlin / compose:
```
composable: ListItem (top function of androidx.compose.material3)
slot headlineContent passed as the parameter content
content: lambda
slot parameters required (an empty lambda when unset): headlineContent
clickable overload only when click is handled: [object Object]
event callbacks: click -> onClick, longClick -> onLongClick
children: slots
slots: headlineContent, overlineContent, supportingContent, leadingContent, trailingContent
events: click, longClick
props: enabled
```
##### driver.m3 (m3.ListItem (m3Product) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at Showroom.tree.children.0.children.2:
```yaml
id: showroomTeapot
element: driver
driver: m3
ref: m3.ListItem
props:
  enabled: 'false'
children: []
slots:
  headlineContent:
    id: showroomTeapotName
    element: Text
    props:
      text: '"Teapot, sold out"'
```

### driverComponent m3.SelectableListItem
One row of a list that is selected or not, as one option of a single choice, with a headline and optional overline, supporting text and leading and trailing content.

#### Facts
Group: Containment. Children: slots. Slots: headlineContent, overlineContent, supportingContent, leadingContent, trailingContent.
Event click.
Event longClick.

#### Fields
- selected: boolean — Whether the row is the selected option.
- enabled?: boolean = true — Whether the row is enabled; a disabled row ignores input and is drawn d…

#### What it compiles into
##### driver.m3.SelectableListItem (the m3 component m3.SelectableListItem)
Kotlin / compose:
```
composable: ListItem (top function of androidx.compose.material3)
slot headlineContent passed as the parameter content
content: lambda
slot parameters required (an empty lambda when unset): headlineContent
clickable overload only when click is handled: null
event callbacks: click -> onClick, longClick -> onLongClick
children: slots
slots: headlineContent, overlineContent, supportingContent, leadingContent, trailingContent
events: click, longClick
props: selected, enabled
```
##### driver.m3 (m3.SelectableListItem (buttonsChosen) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomButtons.tree.children.7:
```yaml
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

### driverComponent m3.CheckableListItem
One row of a list that is checked or unchecked on its own, with a headline and optional overline, supporting text and leading and trailing content.

#### Facts
Group: Containment. Children: slots. Slots: headlineContent, overlineContent, supportingContent, leadingContent, trailingContent.
Event change.
Event longClick.

#### Fields
- checked: boolean — Whether the row is checked.
- enabled?: boolean = true — Whether the row is enabled; a disabled row ignores input and is drawn d…

#### What it compiles into
##### driver.m3.CheckableListItem (the m3 component m3.CheckableListItem)
Kotlin / compose:
```
composable: ListItem (top function of androidx.compose.material3)
slot headlineContent passed as the parameter content
content: lambda
slot parameters required (an empty lambda when unset): headlineContent
clickable overload only when click is handled: null
event callbacks: change -> onCheckedChange, longClick -> onLongClick
children: slots
slots: headlineContent, overlineContent, supportingContent, leadingContent, trailingContent
events: change(value), longClick
props: checked, enabled
```
##### driver.m3 (m3.CheckableListItem (buttonsTicked) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomButtons.tree.children.8:
```yaml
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

### driverComponent m3.SegmentedListItem
One row of a segmented list, a group of rows drawn as separate rounded segments shaped by their position in the group. With a click or long click handler the whole row is clickable.

#### Facts
Group: Containment. Children: slots. Slots: headlineContent, overlineContent, supportingContent, leadingContent, trailingContent.
Event click.
Event longClick.

#### Fields
- enabled?: boolean = true — Whether the row is enabled; a disabled row ignores input and is drawn d…

#### What it compiles into
##### driver.m3.SegmentedListItem (the m3 component m3.SegmentedListItem)
Kotlin / compose:
```
composable: SegmentedListItem (top function of androidx.compose.material3)
slot headlineContent passed as the parameter content
content: lambda
slot parameters required (an empty lambda when unset): headlineContent
clickable overload only when click is handled: [object Object]
event callbacks: click -> onClick, longClick -> onLongClick
children: slots
slots: headlineContent, overlineContent, supportingContent, leadingContent, trailingContent
events: click, longClick
props: enabled
```
##### driver.m3 (m3.SegmentedListItem (buttonsSegmentMug) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomButtons.tree.children.9.children.1:
```yaml
id: buttonsSegmentKettle
element: driver
driver: m3
ref: m3.SegmentedListItem
props:
  enabled: ${state.opened != ""}
children: []
slots:
  headlineContent:
    id: buttonsSegmentKettleText
    element: Text
    props:
      text: '${"Opened: " + state.opened}'
events: {}
```

### driverComponent m3.HorizontalDivider
A thin horizontal line that separates content in a list or a layout.

#### Facts
Group: Containment. Children: none. Slots: none.

#### Fields
(no props)

#### What it compiles into
##### driver.m3.HorizontalDivider (the m3 component m3.HorizontalDivider)
Kotlin / compose:
```
composable: HorizontalDivider (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: none
children: none
slots: none
events: none
props: none
```

### driverComponent m3.VerticalDivider
A thin vertical line that separates content side by side.

#### Facts
Group: Containment. Children: none. Slots: none.

#### Fields
(no props)

#### What it compiles into
##### driver.m3.VerticalDivider (the m3 component m3.VerticalDivider)
Kotlin / compose:
```
composable: VerticalDivider (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: none
children: none
slots: none
events: none
props: none
```

### driverComponent m3.AlertDialog
A dialog that interrupts the user with urgent information and asks for a decision.

#### Facts
Group: Containment. Children: slots. Slots: confirmButton, dismissButton, icon, title, text.
Event dismissRequest.

#### Fields
(no props)

#### What it compiles into
##### driver.m3.AlertDialog (the m3 component m3.AlertDialog)
Kotlin / compose:
```
composable: AlertDialog (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): confirmButton
clickable overload only when click is handled: null
event callbacks: dismissRequest -> onDismissRequest
children: slots
slots: confirmButton, dismissButton, icon, title, text
events: dismissRequest
props: none
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Home.tree.children.18.children.11.branches.0.child:
```yaml
id: m3Confirm
events:
  dismissRequest:
    assign:
      - path: showDialog
        value: 'false'
    routes: []
element: driver
driver: m3
ref: m3.AlertDialog
props: {}
children: []
slots:
  title:
    id: m3ConfirmTitle
    element: Text
    props:
      text: '"Turn off notifications?"'
  text:
    id: m3ConfirmText
    element: Text
    props:
      text: '"You will not hear about new arrivals."'
  confirmButton:
    id: m3ConfirmOk
    events:
      click:
        assign:
          - path: notify
            value: 'false'
          - path: showDialog
            value: 'false'
        routes: []
    element: driver
    driver: m3
    ref: m3.TextButton
    props: {}
    children:
      - id: m3ConfirmOkLabel
        element: Text
        props:
          text: '"Turn off"'
    slots: {}
```

### driverComponent m3.BasicAlertDialog
A dialog window without a layout of its own, which draws whatever content it is given.

#### Facts
Group: Containment. Children: multi. Slots: none.
Event dismissRequest.

#### Fields
(no props)

#### What it compiles into
##### driver.m3.BasicAlertDialog (the m3 component m3.BasicAlertDialog)
Kotlin / compose:
```
composable: BasicAlertDialog (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: dismissRequest -> onDismissRequest
children: multi
slots: none
events: dismissRequest
props: none
```

### driverComponent m3.ModalBottomSheet
A sheet that slides up from the bottom of the screen over a scrim and holds secondary content.

#### Facts
Group: Containment. Children: multi. Slots: dragHandle.
Event dismissRequest.

#### Fields
- sheetGesturesEnabled?: boolean = true — Whether dragging the sheet moves and dismisses it.

#### What it compiles into
##### driver.m3.ModalBottomSheet (the m3 component m3.ModalBottomSheet)
Kotlin / compose:
```
composable: ModalBottomSheet (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: dismissRequest -> onDismissRequest
children: multi
slots: dragHandle
events: dismissRequest
props: sheetGesturesEnabled
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Home.tree.children.18.children.11.branches.1.child:
```yaml
id: m3Sheet
events:
  dismissRequest:
    assign:
      - path: showSheet
        value: 'false'
    routes: []
element: driver
driver: m3
ref: m3.ModalBottomSheet
props: {}
children:
  - id: m3SheetText
    element: Text
    props:
      text: '"Swipe down to close the basket preview"'
slots: {}
```

### driverComponent m3.Scaffold
The layout of a screen that places a top bar, a bottom bar, a snackbar host and a floating action button around its content.

#### Facts
Group: Containment. Children: multi. Slots: topBar, bottomBar, snackbarHost, floatingActionButton.

#### Fields
- floatingActionButtonPosition?: enum Start|Center|End|EndOverlay = "End" — Where the floating action button sits along the bottom of the screen.

#### What it compiles into
##### driver.m3.Scaffold (the m3 component m3.Scaffold)
Kotlin / compose:
```
composable: Scaffold (top function of androidx.compose.material3)
content: padded
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: none
children: multi
slots: topBar, bottomBar, snackbarHost, floatingActionButton
events: none
props: floatingActionButtonPosition
```

### driverComponent m3.BottomSheetScaffold
The layout of a screen with a standard bottom sheet that peeks from the bottom edge over the content and expands when dragged up, and an optional top bar.

#### Facts
Group: Containment. Children: multi. Slots: sheetContent, sheetDragHandle, topBar.

#### Fields
- sheetPeekHeight?: number — The height of the sheet while it is partially expanded, in logical pixe…
- sheetSwipeEnabled?: boolean = true — Whether dragging the sheet expands and collapses it.

#### What it compiles into
##### driver.m3.BottomSheetScaffold (the m3 component m3.BottomSheetScaffold)
Kotlin / compose:
```
composable: BottomSheetScaffold (top function of androidx.compose.material3)
content: padded
slot parameters required (an empty lambda when unset): sheetContent
clickable overload only when click is handled: null
event callbacks: none
children: multi
slots: sheetContent, sheetDragHandle, topBar
events: none
props: sheetPeekHeight, sheetSwipeEnabled
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at Showroom.tree:
```yaml
id: showroomRoot
element: driver
driver: m3
ref: m3.BottomSheetScaffold
props:
  sheetPeekHeight: '96'
  sheetSwipeEnabled: 'true'
children:
  - id: showroomBody
    element: Column
    props:
      crossAxisAlignment: '"stretch"'
      spacing:
        base: ${theme.spacing.md}
    layout:
      padding:
        top: '16'
        right: '16'
        bottom: '16'
        left: '16'
    children:
      - id: showroomRefresh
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
# ... the rest of this piece is cut
```

### driverComponent m3.SwipeToDismissBox
A box whose content is swiped sideways to dismiss it, uncovering the background content behind it.

#### Facts
Group: Containment. Children: multi. Slots: backgroundContent.
Event dismiss.

#### Fields
- enableDismissFromStartToEnd?: boolean = true — Whether a swipe in the reading direction dismisses the content.
- enableDismissFromEndToStart?: boolean = true — Whether a swipe against the reading direction dismisses the content.
- gesturesEnabled?: boolean = true — Whether swipe gestures move the content.

#### What it compiles into
##### driver.m3.SwipeToDismissBox (the m3 component m3.SwipeToDismissBox)
Kotlin / compose:
```
composable: SwipeToDismissBox (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): backgroundContent
clickable overload only when click is handled: null
event callbacks: dismiss -> onDismiss
children: multi
slots: backgroundContent
events: dismiss(value)
props: enableDismissFromStartToEnd, enableDismissFromEndToStart, gesturesEnabled
```
##### driver.m3 (m3.SwipeToDismissBox (showroomSwipe) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at Showroom.tree.children.0.children.3:
```yaml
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

### driverComponent m3.Scrim
A layer of the scrim color over the content behind a modal surface, which can be clicked.

#### Facts
Group: Containment. Children: none. Slots: none.
Event click.

#### Fields
- contentDescription: string — The text accessibility services read for the scrim; null for none.

#### What it compiles into
##### driver.m3.Scrim (the m3 component m3.Scrim)
Kotlin / compose:
```
composable: Scrim (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: none
slots: none
events: click
props: contentDescription
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomPickers.tree.children.1.branches.0.child:
```yaml
id: pickersVeil
element: driver
driver: m3
ref: m3.Scrim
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

### driverComponent m3.Surface
A surface that draws its content on the theme container color, at the base of most components. With a click handler it is clickable.

#### Facts
Group: Containment. Children: multi. Slots: none.
Event click.

#### Fields
- enabled?: boolean = true — Whether the surface is enabled; a disabled surface ignores input and is…

#### What it compiles into
##### driver.m3.Surface (the m3 component m3.Surface)
Kotlin / compose:
```
composable: Surface (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: [object Object]
event callbacks: click -> onClick
children: multi
slots: none
events: click
props: enabled
```

### driverComponent m3.Text
A run of text drawn in the theme typography.

#### Facts
Group: Containment. Children: none. Slots: none.

#### Fields
- text: string — The text to show.
- fontStyle?: enum Normal|Italic — Whether the text is upright or italic.
- fontWeight?: enum Thin|ExtraLight|Light|Normal|Medium|SemiBold|Bold|ExtraBold|Black — The thickness of the glyphs.
- textDecoration?: enum None|Underline|LineThrough — The line drawn through or under the text.
- textAlign?: enum Left|Right|Center|Justify|Start|End — How the lines of the text align within its width.
- overflow?: enum Clip|Ellipsis|Visible = "Clip" — How text that does not fit is cut.
- softWrap?: boolean = true — Whether the text breaks into lines at soft line breaks.
- maxLines?: integer — The most lines the text takes; the overflow cuts the rest.
- minLines?: integer = 1 — The fewest lines the text takes, as blank lines when it is shorter.

#### What it compiles into
##### driver.m3.Text (the m3 component m3.Text)
Kotlin / compose:
```
composable: Text (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: none
children: none
slots: none
events: none
props: text, fontStyle, fontWeight, textDecoration, textAlign, overflow, softWrap, maxLines, minLines
```

### driverComponent m3.HorizontalMultiBrowseCarousel
A horizontal carousel that shows one large item beside smaller previews of the next ones.

#### Facts
Group: Containment. Children: multi. Slots: none.
Event change.

#### Fields
- preferredItemWidth: number — The width the large item is drawn at when the carousel has room for it,…

#### What it compiles into
##### driver.m3.HorizontalMultiBrowseCarousel (the m3 component m3.HorizontalMultiBrowseCarousel)
Kotlin / compose:
```
composable: HorizontalMultiBrowseCarousel (top function of androidx.compose.material3.carousel)
content: items
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: change -> state
children: multi
slots: none
events: change(value)
props: preferredItemWidth
```

### driverComponent m3.HorizontalUncontainedCarousel
A horizontal carousel of items of one width that scroll past the edge of the screen.

#### Facts
Group: Containment. Children: multi. Slots: none.
Event change.

#### Fields
- itemWidth: number — The width of every item, in logical pixels.

#### What it compiles into
##### driver.m3.HorizontalUncontainedCarousel (the m3 component m3.HorizontalUncontainedCarousel)
Kotlin / compose:
```
composable: HorizontalUncontainedCarousel (top function of androidx.compose.material3.carousel)
content: items
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: change -> state
children: multi
slots: none
events: change(value)
props: itemWidth
```

### driverComponent m3.HorizontalCenteredHeroCarousel
A horizontal carousel that shows one large item in its center between smaller previews of its neighbours.

#### Facts
Group: Containment. Children: multi. Slots: none.
Event change.

#### Fields
- preferredItemWidth?: number — The width the large item is drawn at when the carousel has room for it,…

#### What it compiles into
##### driver.m3.HorizontalCenteredHeroCarousel (the m3 component m3.HorizontalCenteredHeroCarousel)
Kotlin / compose:
```
composable: HorizontalCenteredHeroCarousel (top function of androidx.compose.material3.carousel)
content: items
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: change -> state
children: multi
slots: none
events: change(value)
props: preferredItemWidth
```
##### driver.m3 (m3.HorizontalCenteredHeroCarousel (showroomHero) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at Showroom.tree.children.0.children.4.child:
```yaml
id: showroomHero
element: driver
driver: m3
ref: m3.HorizontalCenteredHeroCarousel
props:
  preferredItemWidth: '240'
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

### driverComponent m3.TopAppBar
A top app bar with the screen title and an optional subtitle at the start, a navigation icon and actions.

#### Facts
Group: Navigation. Children: slots. Slots: title, subtitle, navigationIcon, actions.

#### Fields
(no props)

#### What it compiles into
##### driver.m3.TopAppBar (the m3 component m3.TopAppBar)
Kotlin / compose:
```
composable: TopAppBar (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): title
clickable overload only when click is handled: null
event callbacks: none
children: slots
slots: title, subtitle, navigationIcon, actions
events: none
props: none
```
##### driver.m3 (m3.TopAppBar (m3TopBar) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Home.tree.children.18.children.0:
```yaml
id: m3TopBar
element: driver
driver: m3
ref: m3.TopAppBar
props: {}
children: []
slots:
  title:
    id: m3TopBarTitle
    element: Text
    props:
      text: '"Material 3"'
  navigationIcon:
    id: m3TopBarMenu
    element: Icon
    props:
      icon:
        icon:
          set: '"material"'
          name: '"menu"'
  actions:
    id: m3TopBarBasket
    element: Icon
    props:
      icon:
        icon:
          set: '"material"'
          name: '"shopping_basket"'
```

### driverComponent m3.CenterAlignedTopAppBar
A top app bar with the screen title in its center, a navigation icon and actions.

#### Facts
Group: Navigation. Children: slots. Slots: title, navigationIcon, actions.

#### Fields
(no props)

#### What it compiles into
##### driver.m3.CenterAlignedTopAppBar (the m3 component m3.CenterAlignedTopAppBar)
Kotlin / compose:
```
composable: CenterAlignedTopAppBar (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): title
clickable overload only when click is handled: null
event callbacks: none
children: slots
slots: title, navigationIcon, actions
events: none
props: none
```

### driverComponent m3.MediumTopAppBar
A taller top app bar with the screen title on a second line under its navigation icon and actions.

#### Facts
Group: Navigation. Children: slots. Slots: title, navigationIcon, actions.

#### Fields
(no props)

#### What it compiles into
##### driver.m3.MediumTopAppBar (the m3 component m3.MediumTopAppBar)
Kotlin / compose:
```
composable: MediumTopAppBar (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): title
clickable overload only when click is handled: null
event callbacks: none
children: slots
slots: title, navigationIcon, actions
events: none
props: none
```

### driverComponent m3.LargeTopAppBar
The tallest top app bar, with a large screen title under its navigation icon and actions.

#### Facts
Group: Navigation. Children: slots. Slots: title, navigationIcon, actions.

#### Fields
(no props)

#### What it compiles into
##### driver.m3.LargeTopAppBar (the m3 component m3.LargeTopAppBar)
Kotlin / compose:
```
composable: LargeTopAppBar (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): title
clickable overload only when click is handled: null
event callbacks: none
children: slots
slots: title, navigationIcon, actions
events: none
props: none
```

### driverComponent m3.MediumFlexibleTopAppBar
A medium top app bar with the screen title and an optional subtitle on a second line under its navigation icon and actions.

#### Facts
Group: Navigation. Children: slots. Slots: title, subtitle, navigationIcon, actions.

#### Fields
- titleHorizontalAlignment?: enum Start|CenterHorizontally|End = "Start" — Where the title and the subtitle line up across the bar.

#### What it compiles into
##### driver.m3.MediumFlexibleTopAppBar (the m3 component m3.MediumFlexibleTopAppBar)
Kotlin / compose:
```
composable: MediumFlexibleTopAppBar (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): title
clickable overload only when click is handled: null
event callbacks: none
children: slots
slots: title, subtitle, navigationIcon, actions
events: none
props: titleHorizontalAlignment
```
##### driver.m3 (m3.MediumFlexibleTopAppBar (barsMediumTop) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomBars.tree.children.0:
```yaml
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
# ... the rest of this piece is cut
```

### driverComponent m3.LargeFlexibleTopAppBar
A large top app bar with a large screen title and an optional subtitle under its navigation icon and actions.

#### Facts
Group: Navigation. Children: slots. Slots: title, subtitle, navigationIcon, actions.

#### Fields
- titleHorizontalAlignment?: enum Start|CenterHorizontally|End = "Start" — Where the title and the subtitle line up across the bar.

#### What it compiles into
##### driver.m3.LargeFlexibleTopAppBar (the m3 component m3.LargeFlexibleTopAppBar)
Kotlin / compose:
```
composable: LargeFlexibleTopAppBar (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): title
clickable overload only when click is handled: null
event callbacks: none
children: slots
slots: title, subtitle, navigationIcon, actions
events: none
props: titleHorizontalAlignment
```
##### driver.m3 (m3.LargeFlexibleTopAppBar (barsLargeTop) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomBars.tree.children.1:
```yaml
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

### driverComponent m3.TwoRowsTopAppBar
A top app bar of two rows, its navigation icon and actions on the first and its title and optional subtitle on the second.

#### Facts
Group: Navigation. Children: slots. Slots: title, subtitle, navigationIcon, actions.

#### Fields
- titleHorizontalAlignment?: enum Start|CenterHorizontally|End = "Start" — Where the title and the subtitle line up across the bar.

#### What it compiles into
##### driver.m3.TwoRowsTopAppBar (the m3 component m3.TwoRowsTopAppBar)
Kotlin / compose:
```
composable: TwoRowsTopAppBar (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): title
clickable overload only when click is handled: null
event callbacks: none
children: slots
slots: title, subtitle, navigationIcon, actions
events: none
props: titleHorizontalAlignment
```
##### driver.m3 (m3.TwoRowsTopAppBar (barsTwoRows) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomBars.tree.children.2:
```yaml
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

### driverComponent m3.BottomAppBar
A bar at the bottom of the screen with a row of actions and an optional floating action button.

#### Facts
Group: Navigation. Children: slots. Slots: actions, floatingActionButton.

#### Fields
(no props)

#### What it compiles into
##### driver.m3.BottomAppBar (the m3 component m3.BottomAppBar)
Kotlin / compose:
```
composable: BottomAppBar (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): actions
clickable overload only when click is handled: null
event callbacks: none
children: slots
slots: actions, floatingActionButton
events: none
props: none
```

### driverComponent m3.FlexibleBottomAppBar
A bar at the bottom of the screen that lays out its children, such as actions, in a row.

#### Facts
Group: Navigation. Children: multi. Slots: none.

#### Fields
(no props)

#### What it compiles into
##### driver.m3.FlexibleBottomAppBar (the m3 component m3.FlexibleBottomAppBar)
Kotlin / compose:
```
composable: FlexibleBottomAppBar (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: none
children: multi
slots: none
events: none
props: none
```
##### driver.m3 (m3.FlexibleBottomAppBar (barsBottom) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomBars.tree.children.7:
```yaml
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

### driverComponent m3.HorizontalFloatingToolbar
A toolbar that floats over the content as a row of actions, with optional content at its start and end shown while it is expanded.

#### Facts
Group: Navigation. Children: multi. Slots: leadingContent, trailingContent.

#### Fields
- expanded: boolean — Whether the toolbar is expanded to show its leading and trailing conten…

#### What it compiles into
##### driver.m3.HorizontalFloatingToolbar (the m3 component m3.HorizontalFloatingToolbar)
Kotlin / compose:
```
composable: HorizontalFloatingToolbar (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: none
children: multi
slots: leadingContent, trailingContent
events: none
props: expanded
```
##### driver.m3 (m3.HorizontalFloatingToolbar (barsTools) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomBars.tree.children.3.children.0:
```yaml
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
# ... the rest of this piece is cut
```

### driverComponent m3.HorizontalFloatingToolbarWithFab
A horizontal floating toolbar beside a floating action button, the toolbar collapsing into the button.

#### Facts
Group: Navigation. Children: multi. Slots: floatingActionButton.

#### Fields
- expanded: boolean — Whether the toolbar is expanded beside its floating action button.
- floatingActionButtonPosition?: enum Start|End = "End" — The side of the toolbar the floating action button sits at.

#### What it compiles into
##### driver.m3.HorizontalFloatingToolbarWithFab (the m3 component m3.HorizontalFloatingToolbarWithFab)
Kotlin / compose:
```
composable: HorizontalFloatingToolbar (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): floatingActionButton
clickable overload only when click is handled: null
event callbacks: none
children: multi
slots: floatingActionButton
events: none
props: expanded, floatingActionButtonPosition
```
##### driver.m3 (m3.HorizontalFloatingToolbarWithFab (barsToolsFab) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomBars.tree.children.3.children.1:
```yaml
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
# ... the rest of this piece is cut
```

### driverComponent m3.VerticalFloatingToolbar
A toolbar that floats over the content as a column of actions, with optional content at its top and bottom shown while it is expanded.

#### Facts
Group: Navigation. Children: multi. Slots: leadingContent, trailingContent.

#### Fields
- expanded: boolean — Whether the toolbar is expanded to show its leading and trailing conten…

#### What it compiles into
##### driver.m3.VerticalFloatingToolbar (the m3 component m3.VerticalFloatingToolbar)
Kotlin / compose:
```
composable: VerticalFloatingToolbar (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: none
children: multi
slots: leadingContent, trailingContent
events: none
props: expanded
```
##### driver.m3 (m3.VerticalFloatingToolbar (barsSideTools) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomBars.tree.children.4.children.0:
```yaml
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
# ... the rest of this piece is cut
```

### driverComponent m3.VerticalFloatingToolbarWithFab
A vertical floating toolbar beside a floating action button, the toolbar collapsing into the button.

#### Facts
Group: Navigation. Children: multi. Slots: floatingActionButton.

#### Fields
- expanded: boolean — Whether the toolbar is expanded beside its floating action button.
- floatingActionButtonPosition?: enum Top|Bottom = "Bottom" — The end of the toolbar the floating action button sits at.

#### What it compiles into
##### driver.m3.VerticalFloatingToolbarWithFab (the m3 component m3.VerticalFloatingToolbarWithFab)
Kotlin / compose:
```
composable: VerticalFloatingToolbar (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): floatingActionButton
clickable overload only when click is handled: null
event callbacks: none
children: multi
slots: floatingActionButton
events: none
props: expanded, floatingActionButtonPosition
```
##### driver.m3 (m3.VerticalFloatingToolbarWithFab (barsSideFab) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomBars.tree.children.4.children.1:
```yaml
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
# ... the rest of this piece is cut
```

### driverComponent m3.NavigationBar
A bar at the bottom of the screen that switches between the top-level destinations of an app.

#### Facts
Group: Navigation. Children: multi. Slots: none.

#### Fields
(no props)

#### What it compiles into
##### driver.m3.NavigationBar (the m3 component m3.NavigationBar)
Kotlin / compose:
```
composable: NavigationBar (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: none
children: multi
slots: none
events: none
props: none
```
##### driver.m3 (m3.NavigationBar (m3Tabs) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at Home.tree.children.18.children.17:
```yaml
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
# ... the rest of this piece is cut
```

### driverComponent m3.NavigationBarItem
One destination of a navigation bar, drawn as its icon and an optional label.

#### Facts
Group: Navigation. Children: slots. Slots: icon, label.
Event click.

#### Fields
- selected: boolean — Whether the destination is the current one.
- enabled?: boolean = true — Whether the item is enabled; a disabled item ignores input and is drawn…
- alwaysShowLabel?: boolean = true — Whether the label shows also while the item is not selected.

#### What it compiles into
##### driver.m3.NavigationBarItem (the m3 component m3.NavigationBarItem)
Kotlin / compose:
```
composable: NavigationBarItem (scoped function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): icon
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: slots
slots: icon, label
events: click
props: selected, enabled, alwaysShowLabel
```
##### driver.m3 (m3.NavigationBarItem (m3TabShop) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Home.tree.children.18.children.10.children.0:
```yaml
id: m3TabShop
events:
  click:
    routes: []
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
```

### driverComponent m3.ShortNavigationBar
A short bar at the bottom of the screen that switches between the top-level destinations of an app, its items equally wide or centered.

#### Facts
Group: Navigation. Children: multi. Slots: none.

#### Fields
- arrangement?: enum EqualWeight|Centered = "EqualWeight" — Whether the items share the width of the bar equally or sit centered in…

#### What it compiles into
##### driver.m3.ShortNavigationBar (the m3 component m3.ShortNavigationBar)
Kotlin / compose:
```
composable: ShortNavigationBar (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: none
children: multi
slots: none
events: none
props: arrangement
```
##### driver.m3 (m3.ShortNavigationBar (barsShortBar) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomBars.tree.children.8:
```yaml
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
# ... the rest of this piece is cut
```

### driverComponent m3.ShortNavigationBarItem
One destination of a short navigation bar, drawn as its icon and an optional label.

#### Facts
Group: Navigation. Children: slots. Slots: icon, label.
Event click.

#### Fields
- selected: boolean — Whether the destination is the current one.
- enabled?: boolean = true — Whether the item is enabled; a disabled item ignores input and is drawn…
- iconPosition?: enum Top|Start = "Top" — Whether the icon sits above the label or at its start.

#### What it compiles into
##### driver.m3.ShortNavigationBarItem (the m3 component m3.ShortNavigationBarItem)
Kotlin / compose:
```
composable: ShortNavigationBarItem (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): icon
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: slots
slots: icon, label
events: click
props: selected, enabled, iconPosition
```
##### driver.m3 (m3.ShortNavigationBarItem (barsShortBarHome) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomBars.tree.children.8.children.1:
```yaml
id: barsShortBarSaved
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
```

### driverComponent m3.NavigationRail
A vertical rail at the side of the screen that switches between the top-level destinations of an app.

#### Facts
Group: Navigation. Children: multi. Slots: header.

#### Fields
(no props)

#### What it compiles into
##### driver.m3.NavigationRail (the m3 component m3.NavigationRail)
Kotlin / compose:
```
composable: NavigationRail (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: none
children: multi
slots: header
events: none
props: none
```

### driverComponent m3.NavigationRailItem
One destination of a navigation rail, drawn as its icon and an optional label.

#### Facts
Group: Navigation. Children: slots. Slots: icon, label.
Event click.

#### Fields
The same, word for word, as under "driverComponent m3.NavigationBarItem" above.

#### What it compiles into
##### driver.m3.NavigationRailItem (the m3 component m3.NavigationRailItem)
Kotlin / compose:
```
composable: NavigationRailItem (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): icon
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: slots
slots: icon, label
events: click
props: selected, enabled, alwaysShowLabel
```

### driverComponent m3.WideNavigationRail
A navigation rail at the side of the screen that expands from its icons into a wider column of labelled destinations.

#### Facts
Group: Navigation. Children: multi. Slots: header.
Event expandedChange.

#### Fields
- expanded: boolean — Whether the rail is expanded to show the labels of its destinations.

#### What it compiles into
##### driver.m3.WideNavigationRail (the m3 component m3.WideNavigationRail)
Kotlin / compose:
```
composable: WideNavigationRail (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: expandedChange -> state
children: multi
slots: header
events: expandedChange(value)
props: expanded
```
##### driver.m3 (m3.WideNavigationRail (railsWide) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomRails.tree.children.0:
```yaml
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
# ... the rest of this piece is cut
```

### driverComponent m3.ModalWideNavigationRail
A wide navigation rail that expands as a modal over the content behind a scrim, which collapses it when clicked.

#### Facts
Group: Navigation. Children: multi. Slots: header.
Event expandedChange.

#### Fields
- expanded: boolean — Whether the rail is expanded over the content.
- hideOnCollapse?: boolean = false — Whether the rail is hidden while it is collapsed instead of showing its…

#### What it compiles into
##### driver.m3.ModalWideNavigationRail (the m3 component m3.ModalWideNavigationRail)
Kotlin / compose:
```
composable: ModalWideNavigationRail (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: expandedChange -> state
children: multi
slots: header
events: expandedChange(value)
props: expanded, hideOnCollapse
```
##### driver.m3 (m3.ModalWideNavigationRail (railsModal) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomRails.tree.children.1:
```yaml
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
# ... the rest of this piece is cut
```

### driverComponent m3.WideNavigationRailItem
One destination of a wide navigation rail, drawn as its icon and an optional label beside or under it as the rail is expanded or collapsed.

#### Facts
Group: Navigation. Children: slots. Slots: icon, label.
Event click.

#### Fields
- selected: boolean — Whether the destination is the current one.
- railExpanded: boolean — Whether the rail holding the item is expanded, which places the label b…
- enabled?: boolean = true — Whether the item is enabled; a disabled item ignores input and is drawn…
- iconPosition?: enum Top|Start — Whether the icon sits above the label or at its start; by the rail's ex…

#### What it compiles into
##### driver.m3.WideNavigationRailItem (the m3 component m3.WideNavigationRailItem)
Kotlin / compose:
```
composable: WideNavigationRailItem (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): icon
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: slots
slots: icon, label
events: click
props: selected, railExpanded, enabled, iconPosition
```
##### driver.m3 (m3.WideNavigationRailItem (railsWideHome) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomRails.tree.children.0.children.1:
```yaml
id: railsWideOrders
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
```

### driverComponent m3.ModalNavigationDrawer
A navigation drawer that slides in over the content behind a scrim and blocks it while open.

#### Facts
Group: Navigation. Children: multi. Slots: drawerContent.
Event change.

#### Fields
- gesturesEnabled?: boolean = true — Whether swipe gestures open and close the drawer.
- initialValue?: enum Closed|Open = "Closed" — Whether the drawer starts open or closed.

#### What it compiles into
##### driver.m3.ModalNavigationDrawer (the m3 component m3.ModalNavigationDrawer)
Kotlin / compose:
```
composable: ModalNavigationDrawer (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): drawerContent
clickable overload only when click is handled: null
event callbacks: change -> state
children: multi
slots: drawerContent
events: change(value)
props: gesturesEnabled, initialValue
```

### driverComponent m3.DismissibleNavigationDrawer
A navigation drawer that pushes the content aside while open and can be swiped away.

#### Facts
Group: Navigation. Children: multi. Slots: drawerContent.
Event change.

#### Fields
- gesturesEnabled?: boolean = true — Whether swipe gestures open and close the drawer.
- initialValue?: enum Closed|Open = "Closed" — Whether the drawer starts open or closed.

#### What it compiles into
##### driver.m3.DismissibleNavigationDrawer (the m3 component m3.DismissibleNavigationDrawer)
Kotlin / compose:
```
composable: DismissibleNavigationDrawer (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): drawerContent
clickable overload only when click is handled: null
event callbacks: change -> state
children: multi
slots: drawerContent
events: change(value)
props: gesturesEnabled, initialValue
```

### driverComponent m3.PermanentNavigationDrawer
A navigation drawer that stays open beside the content, for large screens.

#### Facts
Group: Navigation. Children: multi. Slots: drawerContent.

#### Fields
(no props)

#### What it compiles into
##### driver.m3.PermanentNavigationDrawer (the m3 component m3.PermanentNavigationDrawer)
Kotlin / compose:
```
composable: PermanentNavigationDrawer (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): drawerContent
clickable overload only when click is handled: null
event callbacks: none
children: multi
slots: drawerContent
events: none
props: none
```

### driverComponent m3.ModalDrawerSheet
The sheet that holds the content of a modal navigation drawer.

#### Facts
Group: Navigation. Children: multi. Slots: none.

#### Fields
(no props)

#### What it compiles into
##### driver.m3.ModalDrawerSheet (the m3 component m3.ModalDrawerSheet)
Kotlin / compose:
```
composable: ModalDrawerSheet (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: none
children: multi
slots: none
events: none
props: none
```

### driverComponent m3.DismissibleDrawerSheet
The sheet that holds the content of a dismissible navigation drawer.

#### Facts
Group: Navigation. Children: multi. Slots: none.

#### Fields
(no props)

#### What it compiles into
##### driver.m3.DismissibleDrawerSheet (the m3 component m3.DismissibleDrawerSheet)
Kotlin / compose:
```
composable: DismissibleDrawerSheet (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: none
children: multi
slots: none
events: none
props: none
```

### driverComponent m3.PermanentDrawerSheet
The sheet that holds the content of a permanent navigation drawer.

#### Facts
Group: Navigation. Children: multi. Slots: none.

#### Fields
(no props)

#### What it compiles into
##### driver.m3.PermanentDrawerSheet (the m3 component m3.PermanentDrawerSheet)
Kotlin / compose:
```
composable: PermanentDrawerSheet (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: none
children: multi
slots: none
events: none
props: none
```

### driverComponent m3.NavigationDrawerItem
One destination of a navigation drawer, drawn as its label with an optional icon and badge.

#### Facts
Group: Navigation. Children: slots. Slots: label, icon, badge.
Event click.

#### Fields
- selected: boolean — Whether the destination is the current one.

#### What it compiles into
##### driver.m3.NavigationDrawerItem (the m3 component m3.NavigationDrawerItem)
Kotlin / compose:
```
composable: NavigationDrawerItem (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): label
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: slots
slots: label, icon, badge
events: click
props: selected
```

### driverComponent m3.TabRow
A row of tabs of equal width that switches between related views.

#### Facts
Group: Navigation. Children: multi. Slots: divider.

#### Fields
- selectedTabIndex: integer — The zero-based index of the selected tab.

#### What it compiles into
##### driver.m3.TabRow (the m3 component m3.TabRow)
Kotlin / compose:
```
composable: SecondaryTabRow (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: none
children: multi
slots: divider
events: none
props: selectedTabIndex
```
##### driver.m3 (m3.TabRow (m3Sections) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at Home.tree.children.18.children.10:
```yaml
id: m3Sections
element: driver
driver: m3
ref: m3.TabRow
props:
  selectedTabIndex: '0'
children:
  - id: m3SectionsTab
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
  - id: m3SectionsReviewsTab
    element: driver
    driver: m3
    ref: m3.Tab
    props:
      selected: 'false'
    children: []
    slots:
      text:
        id: m3SectionsReviewsTabText
        element: Text
        props:
          text: '"Reviews"'
    events:
      click:
        routes: []
slots: {}
```

### driverComponent m3.PrimaryTabRow
A row of primary tabs, placed under the top app bar, that switches between the main views of a screen.

#### Facts
Group: Navigation. Children: multi. Slots: divider.

#### Fields
- selectedTabIndex: integer — The zero-based index of the selected tab.

#### What it compiles into
##### driver.m3.PrimaryTabRow (the m3 component m3.PrimaryTabRow)
Kotlin / compose:
```
composable: PrimaryTabRow (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: none
children: multi
slots: divider
events: none
props: selectedTabIndex
```

### driverComponent m3.SecondaryTabRow
A row of secondary tabs that switches between the views within one area of content.

#### Facts
Group: Navigation. Children: multi. Slots: divider.

#### Fields
- selectedTabIndex: integer — The zero-based index of the selected tab.

#### What it compiles into
##### driver.m3.SecondaryTabRow (the m3 component m3.SecondaryTabRow)
Kotlin / compose:
```
composable: SecondaryTabRow (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: none
children: multi
slots: divider
events: none
props: selectedTabIndex
```

### driverComponent m3.ScrollableTabRow
A row of tabs that scrolls horizontally when the tabs do not fit the width.

#### Facts
Group: Navigation. Children: multi. Slots: divider.

#### Fields
- selectedTabIndex: integer — The zero-based index of the selected tab.

#### What it compiles into
##### driver.m3.ScrollableTabRow (the m3 component m3.ScrollableTabRow)
Kotlin / compose:
```
composable: SecondaryScrollableTabRow (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: none
children: multi
slots: divider
events: none
props: selectedTabIndex
```
##### driver.m3 (m3.ScrollableTabRow (m3Rooms) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at Home.tree.children.18.children.11:
```yaml
id: m3Rooms
element: driver
driver: m3
ref: m3.ScrollableTabRow
props:
  selectedTabIndex: '0'
children:
  - id: m3RoomsTab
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
  - id: m3RoomsBedroomTab
    element: driver
    driver: m3
    ref: m3.Tab
    props:
      selected: 'false'
    children: []
    slots:
      text:
        id: m3RoomsBedroomTabText
        element: Text
        props:
          text: '"Bedroom"'
    events:
      click:
        routes: []
slots: {}
```

### driverComponent m3.PrimaryScrollableTabRow
A scrollable row of primary tabs for more main views than fit the width.

#### Facts
Group: Navigation. Children: multi. Slots: divider.

#### Fields
- selectedTabIndex: integer — The zero-based index of the selected tab.

#### What it compiles into
##### driver.m3.PrimaryScrollableTabRow (the m3 component m3.PrimaryScrollableTabRow)
Kotlin / compose:
```
composable: PrimaryScrollableTabRow (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: none
children: multi
slots: divider
events: none
props: selectedTabIndex
```

### driverComponent m3.SecondaryScrollableTabRow
A scrollable row of secondary tabs for more views than fit the width.

#### Facts
Group: Navigation. Children: multi. Slots: divider.

#### Fields
- selectedTabIndex: integer — The zero-based index of the selected tab.

#### What it compiles into
##### driver.m3.SecondaryScrollableTabRow (the m3 component m3.SecondaryScrollableTabRow)
Kotlin / compose:
```
composable: SecondaryScrollableTabRow (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: none
children: multi
slots: divider
events: none
props: selectedTabIndex
```

### driverComponent m3.Tab
One tab of a tab row, drawn as its text, its icon, or both stacked.

#### Facts
Group: Navigation. Children: slots. Slots: text, icon.
Event click.

#### Fields
- selected: boolean — Whether the tab is the selected one of its row.
- enabled?: boolean = true — Whether the tab is enabled; a disabled tab ignores input and is drawn d…

#### What it compiles into
##### driver.m3.Tab (the m3 component m3.Tab)
Kotlin / compose:
```
composable: Tab (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: slots
slots: text, icon
events: click
props: selected, enabled
```
##### driver.m3 (m3.Tab (m3SectionsTab) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at Home.tree.children.18.children.11.children.0:
```yaml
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

### driverComponent m3.LeadingIconTab
One tab of a tab row with its icon placed before its text on one line.

#### Facts
Group: Navigation. Children: slots. Slots: text, icon.
Event click.

#### Fields
- selected: boolean — Whether the tab is the selected one of its row.
- enabled?: boolean = true — Whether the tab is enabled; a disabled tab ignores input and is drawn d…

#### What it compiles into
##### driver.m3.LeadingIconTab (the m3 component m3.LeadingIconTab)
Kotlin / compose:
```
composable: LeadingIconTab (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): text, icon
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: slots
slots: text, icon
events: click
props: selected, enabled
```

### driverComponent m3.SearchBar
A search field that expands to the full screen to show its suggestions and results.

#### Facts
Group: Navigation. Children: multi. Slots: inputField.
Event expandedChange.

#### Fields
- expanded: boolean — Whether the search bar is expanded to show its results.

#### What it compiles into
##### driver.m3.SearchBar (the m3 component m3.SearchBar)
Kotlin / compose:
```
composable: SearchBar (top function of androidx.compose.material3)
children drawn while expanded by: ExpandedFullScreenSearchBar, with the same state and slots
content: lambda
slot parameters required (an empty lambda when unset): inputField
clickable overload only when click is handled: null
event callbacks: expandedChange -> state
children: multi
slots: inputField
events: expandedChange(value)
props: expanded
```
##### driver.m3 (m3.SearchBar (m3FindProducts) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at Home.tree.children.18.children.7:
```yaml
id: m3FindProducts
element: driver
driver: m3
ref: m3.SearchBar
props:
  expanded: ${default(state.searchOpen, false)}
children:
  - id: m3FindProductsResult
    element: Text
    props:
      text: '"Kitchen chairs"'
slots:
  inputField:
    id: m3FindProductsField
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
      - path: searchOpen
        value: ${event.value}
    routes: []
```

### driverComponent m3.DockedSearchBar
A search field that expands in place into a panel of suggestions and results, for large screens.

#### Facts
Group: Navigation. Children: multi. Slots: inputField.
Event expandedChange.

#### Fields
- expanded: boolean — Whether the search bar is expanded to show its results.

#### What it compiles into
##### driver.m3.DockedSearchBar (the m3 component m3.DockedSearchBar)
Kotlin / compose:
```
composable: SearchBar (top function of androidx.compose.material3)
children drawn while expanded by: ExpandedDockedSearchBar, with the same state and slots
content: lambda
slot parameters required (an empty lambda when unset): inputField
clickable overload only when click is handled: null
event callbacks: expandedChange -> state
children: multi
slots: inputField
events: expandedChange(value)
props: expanded
```
##### driver.m3 (m3.DockedSearchBar (m3FindDocked) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at Home.tree.children.18.children.8:
```yaml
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

### driverComponent m3.DockedSearchBarWithGap
A search field that expands in place into a panel of suggestions and results drawn apart from it by a gap, for medium and large screens.

#### Facts
Group: Navigation. Children: multi. Slots: inputField.
Event expandedChange.

#### Fields
- expanded: boolean — Whether the search bar is expanded to show its results.

#### What it compiles into
##### driver.m3.DockedSearchBarWithGap (the m3 component m3.DockedSearchBarWithGap)
Kotlin / compose:
```
composable: SearchBar (top function of androidx.compose.material3)
children drawn while expanded by: ExpandedDockedSearchBarWithGap, with the same state and slots
content: lambda
slot parameters required (an empty lambda when unset): inputField
clickable overload only when click is handled: null
event callbacks: expandedChange -> state
children: multi
slots: inputField
events: expandedChange(value)
props: expanded
```
##### driver.m3 (m3.DockedSearchBarWithGap (barsGapSearch) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomBars.tree.children.5:
```yaml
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

### driverComponent m3.ContainedSearchBar
A search field that expands to the full screen into a contained surface holding its suggestions and results.

#### Facts
Group: Navigation. Children: multi. Slots: inputField.
Event expandedChange.

#### Fields
- expanded: boolean — Whether the search bar is expanded to show its results.

#### What it compiles into
##### driver.m3.ContainedSearchBar (the m3 component m3.ContainedSearchBar)
Kotlin / compose:
```
composable: SearchBar (top function of androidx.compose.material3)
children drawn while expanded by: ExpandedFullScreenContainedSearchBar, with the same state and slots
content: lambda
slot parameters required (an empty lambda when unset): inputField
clickable overload only when click is handled: null
event callbacks: expandedChange -> state
children: multi
slots: inputField
events: expandedChange(value)
props: expanded
```
##### driver.m3 (m3.ContainedSearchBar (barsContainedSearch) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomBars.tree.children.6:
```yaml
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

### driverComponent m3.Checkbox
A checkbox that turns one option of a list on or off.

#### Facts
Group: Selection. Children: none. Slots: none.
Event change.

#### Fields
- checked: boolean — Whether the checkbox is checked.
- enabled?: boolean = true — Whether the checkbox is enabled; a disabled checkbox ignores input and …

#### What it compiles into
##### driver.m3.Checkbox (the m3 component m3.Checkbox)
Kotlin / compose:
```
composable: Checkbox (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: change -> onCheckedChange
children: none
slots: none
events: change(value)
props: checked, enabled
```
##### driver.m3 (m3.Checkbox (m3Agree) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Home.tree.children.18.children.4:
```yaml
id: m3Agree
events:
  change:
    assign:
      - path: notify
        value: ${event.value}
    routes: []
element: driver
driver: m3
ref: m3.Checkbox
props:
  checked: ${state.notify}
children: []
slots: {}
```

### driverComponent m3.TriStateCheckbox
A checkbox with a third, indeterminate state, for a parent option whose children are partly checked.

#### Facts
Group: Selection. Children: none. Slots: none.
Event click.

#### Fields
- state: enum On|Off|Indeterminate — Whether the checkbox is checked, unchecked or indeterminate.
- enabled?: boolean = true — Whether the checkbox is enabled; a disabled checkbox ignores input and …

#### What it compiles into
##### driver.m3.TriStateCheckbox (the m3 component m3.TriStateCheckbox)
Kotlin / compose:
```
composable: TriStateCheckbox (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: none
slots: none
events: click
props: state, enabled
```

### driverComponent m3.RadioButton
A radio button that selects one option of a set in which only one can be selected.

#### Facts
Group: Selection. Children: none. Slots: none.
Event click.

#### Fields
- selected: boolean — Whether the radio button is selected.
- enabled?: boolean = true — Whether the radio button is enabled; a disabled radio button ignores in…

#### What it compiles into
##### driver.m3.RadioButton (the m3 component m3.RadioButton)
Kotlin / compose:
```
composable: RadioButton (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: none
slots: none
events: click
props: selected, enabled
```

### driverComponent m3.Switch
A switch that turns one setting on or off.

#### Facts
Group: Selection. Children: none. Slots: thumbContent.
Event change.

#### Fields
- checked: boolean — Whether the switch is on.
- enabled?: boolean = true — Whether the switch is enabled; a disabled switch ignores input and is d…

#### What it compiles into
##### driver.m3.Switch (the m3 component m3.Switch)
Kotlin / compose:
```
composable: Switch (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: change -> onCheckedChange
children: none
slots: thumbContent
events: change(value)
props: checked, enabled
```
##### driver.m3 (m3.Switch (m3Notify) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Home.tree.children.18.children.2:
```yaml
id: m3Notify
events:
  change:
    assign:
      - path: notify
        value: ${event.value}
    routes: []
element: driver
driver: m3
ref: m3.Switch
props:
  checked: ${state.notify}
children: []
slots: {}
```

### driverComponent m3.Slider
A slider that picks one value from a range by dragging its thumb along a track.

#### Facts
Group: Selection. Children: none. Slots: none.
Event change.
Event changeFinished.

#### Fields
- value: number — The current value of the slider, between 0 and 1.
- enabled?: boolean = true — Whether the slider is enabled; a disabled slider ignores input and is d…
- steps?: integer = 0 — The number of discrete stops between the ends of the track; 0 makes the…

#### What it compiles into
##### driver.m3.Slider (the m3 component m3.Slider)
Kotlin / compose:
```
composable: Slider (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: change -> onValueChange, changeFinished -> onValueChangeFinished
children: none
slots: none
events: change(value), changeFinished
props: value, enabled, steps
```
##### driver.m3 (m3.Slider (m3Volume) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Home.tree.children.18.children.3:
```yaml
id: m3Volume
events:
  change:
    assign:
      - path: volume
        value: ${event.value}
    routes: []
element: driver
driver: m3
ref: m3.Slider
props:
  value: ${state.volume}
  steps: '19'
children: []
slots: {}
```

### driverComponent m3.VerticalSlider
A vertical slider that picks one value from a range by dragging its thumb along a track.

#### Facts
Group: Selection. Children: none. Slots: none.
Event change.
Event changeFinished.

#### Fields
- value: number — The current value of the slider, between 0 and 1.
- enabled?: boolean = true — Whether the slider is enabled; a disabled slider ignores input and is d…
- steps?: integer = 0 — The number of discrete stops between the ends of the track; 0 makes the…
- topToBottom?: boolean = true — Whether the value grows from the top of the track to its bottom.

#### What it compiles into
##### driver.m3.VerticalSlider (the m3 component m3.VerticalSlider)
Kotlin / compose:
```
composable: VerticalSlider (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: change -> onValueChange, changeFinished -> onValueChangeFinished
children: none
slots: none
events: change(value), changeFinished
props: value, enabled, steps, topToBottom
```
##### driver.m3 (m3.VerticalSlider (pickersVolume) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomPickers.tree.children.0.children.0.children.0.child:
```yaml
id: pickersVolume
element: driver
driver: m3
ref: m3.VerticalSlider
props:
  value: ${state.volume}
  steps: '9'
  topToBottom: 'false'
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

### driverComponent m3.RangeSlider
A slider with two thumbs that picks a range of values between 0 and 1.

#### Facts
Group: Selection. Children: none. Slots: none.
Event change.
Event changeFinished.

#### Fields
- value: { start, endInclusive } — The selected range, from its start to its inclusive end.
- enabled?: boolean = true — Whether the slider is enabled; a disabled slider ignores input and is d…
- steps?: integer = 0 — The number of discrete stops between the ends of the track; 0 makes the…

#### What it compiles into
##### driver.m3.RangeSlider (the m3 component m3.RangeSlider)
Kotlin / compose:
```
composable: RangeSlider (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: change -> onValueChange, changeFinished -> onValueChangeFinished
children: none
slots: none
events: change(value), changeFinished
props: value, enabled, steps
```

### driverComponent m3.AssistChip
A chip that starts a smart or automated action related to the content.

#### Facts
Group: Selection. Children: slots. Slots: label, leadingIcon, trailingIcon.
Event click.

#### Fields
- enabled?: boolean = true — Whether the chip is enabled; a disabled chip ignores input and is drawn…

#### What it compiles into
##### driver.m3.AssistChip (the m3 component m3.AssistChip)
Kotlin / compose:
```
composable: AssistChip (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): label
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: slots
slots: label, leadingIcon, trailingIcon
events: click
props: enabled
```

### driverComponent m3.ElevatedAssistChip
An assist chip lifted by a shadow, for use over images or patterned backgrounds.

#### Facts
Group: Selection. Children: slots. Slots: label, leadingIcon, trailingIcon.
Event click.

#### Fields
- enabled?: boolean = true — Whether the chip is enabled; a disabled chip ignores input and is drawn…

#### What it compiles into
##### driver.m3.ElevatedAssistChip (the m3 component m3.ElevatedAssistChip)
Kotlin / compose:
```
composable: ElevatedAssistChip (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): label
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: slots
slots: label, leadingIcon, trailingIcon
events: click
props: enabled
```

### driverComponent m3.FilterChip
A chip that turns one filter of a set of options on or off.

#### Facts
Group: Selection. Children: slots. Slots: label, leadingIcon, trailingIcon.
Event click.

#### Fields
- selected: boolean — Whether the chip is selected.
- enabled?: boolean = true — Whether the chip is enabled; a disabled chip ignores input and is drawn…

#### What it compiles into
##### driver.m3.FilterChip (the m3 component m3.FilterChip)
Kotlin / compose:
```
composable: FilterChip (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): label
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: slots
slots: label, leadingIcon, trailingIcon
events: click
props: selected, enabled
```
##### driver.m3 (m3.FilterChip (m3Kitchen) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Home.tree.children.18.children.5:
```yaml
id: m3Kitchen
events:
  click:
    assign:
      - path: category
        value: '"kitchen"'
    routes: []
element: driver
driver: m3
ref: m3.FilterChip
props:
  selected: ${state.category == "kitchen"}
children: []
slots:
  label:
    id: m3KitchenLabel
    element: Text
    props:
      text: '"Kitchen"'
```

### driverComponent m3.ElevatedFilterChip
A filter chip lifted by a shadow, for use over images or patterned backgrounds.

#### Facts
Group: Selection. Children: slots. Slots: label, leadingIcon, trailingIcon.
Event click.

#### Fields
- selected: boolean — Whether the chip is selected.
- enabled?: boolean = true — Whether the chip is enabled; a disabled chip ignores input and is drawn…

#### What it compiles into
##### driver.m3.ElevatedFilterChip (the m3 component m3.ElevatedFilterChip)
Kotlin / compose:
```
composable: ElevatedFilterChip (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): label
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: slots
slots: label, leadingIcon, trailingIcon
events: click
props: selected, enabled
```

### driverComponent m3.InputChip
A chip that stands for one piece of information the user entered, such as a recipient.

#### Facts
Group: Selection. Children: slots. Slots: label, leadingIcon, avatar, trailingIcon.
Event click.

#### Fields
- selected: boolean — Whether the chip is selected.
- enabled?: boolean = true — Whether the chip is enabled; a disabled chip ignores input and is drawn…

#### What it compiles into
##### driver.m3.InputChip (the m3 component m3.InputChip)
Kotlin / compose:
```
composable: InputChip (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): label
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: slots
slots: label, leadingIcon, avatar, trailingIcon
events: click
props: selected, enabled
```

### driverComponent m3.SuggestionChip
A chip that offers a dynamically generated suggestion, such as a reply.

#### Facts
Group: Selection. Children: slots. Slots: label, icon.
Event click.

#### Fields
- enabled?: boolean = true — Whether the chip is enabled; a disabled chip ignores input and is drawn…

#### What it compiles into
##### driver.m3.SuggestionChip (the m3 component m3.SuggestionChip)
Kotlin / compose:
```
composable: SuggestionChip (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): label
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: slots
slots: label, icon
events: click
props: enabled
```

### driverComponent m3.ElevatedSuggestionChip
A suggestion chip lifted by a shadow, for use over images or patterned backgrounds.

#### Facts
Group: Selection. Children: slots. Slots: label, icon.
Event click.

#### Fields
- enabled?: boolean = true — Whether the chip is enabled; a disabled chip ignores input and is drawn…

#### What it compiles into
##### driver.m3.ElevatedSuggestionChip (the m3 component m3.ElevatedSuggestionChip)
Kotlin / compose:
```
composable: ElevatedSuggestionChip (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): label
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: slots
slots: label, icon
events: click
props: enabled
```

### driverComponent m3.DatePicker
A calendar that picks one date, with a text input mode.

#### Facts
Group: Selection. Children: slots. Slots: title, headline.
Event change.

#### Fields
- showModeToggle?: boolean = true — Whether the picker shows the button that switches between the calendar …
- initialSelectedDateMillis?: integer — The date selected when the picker opens, as UTC milliseconds since the …

#### What it compiles into
##### driver.m3.DatePicker (the m3 component m3.DatePicker)
Kotlin / compose:
```
composable: DatePicker (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: change -> state
children: slots
slots: title, headline
events: change(value)
props: showModeToggle, initialSelectedDateMillis
```
##### driver.m3 (m3.DatePicker (m3Delivery) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Home.tree.children.18.children.8:
```yaml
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

### driverComponent m3.DateRangePicker
A calendar that picks a range of dates, from a start date to an end date.

#### Facts
Group: Selection. Children: slots. Slots: title, headline.
Event change.

#### Fields
- showModeToggle?: boolean = true — Whether the picker shows the button that switches between the calendar …
- initialSelectedStartDateMillis?: integer — The start date selected when the picker opens, as UTC milliseconds sinc…
- initialSelectedEndDateMillis?: integer — The end date selected when the picker opens, as UTC milliseconds since …

#### What it compiles into
##### driver.m3.DateRangePicker (the m3 component m3.DateRangePicker)
Kotlin / compose:
```
composable: DateRangePicker (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: change -> state
children: slots
slots: title, headline
events: change(value)
props: showModeToggle, initialSelectedStartDateMillis, initialSelectedEndDateMillis
```

### driverComponent m3.DatePickerDialog
A dialog that holds a date picker with confirm and dismiss buttons.

#### Facts
Group: Selection. Children: multi. Slots: confirmButton, dismissButton.
Event dismissRequest.

#### Fields
(no props)

#### What it compiles into
##### driver.m3.DatePickerDialog (the m3 component m3.DatePickerDialog)
Kotlin / compose:
```
composable: DatePickerDialog (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): confirmButton
clickable overload only when click is handled: null
event callbacks: dismissRequest -> onDismissRequest
children: multi
slots: confirmButton, dismissButton
events: dismissRequest
props: none
```

### driverComponent m3.TimePicker
A clock dial that picks a time of day by its hour and minute.

#### Facts
Group: Selection. Children: none. Slots: none.
Event change.

#### Fields
- layoutType?: enum Horizontal|Vertical — Whether the clock dial sits beside or under the time.
- initialHour?: integer = 0 — The hour selected when the picker opens, from 0 to 23.
- initialMinute?: integer = 0 — The minute selected when the picker opens, from 0 to 59.
- is24Hour?: boolean — Whether the time reads on a 24 hour clock; the device setting when unse…

#### What it compiles into
##### driver.m3.TimePicker (the m3 component m3.TimePicker)
Kotlin / compose:
```
composable: TimePicker (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: change -> state
children: none
slots: none
events: change(value)
props: layoutType, initialHour, initialMinute, is24Hour
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomPickers.tree.children.0.children.4.branches.0.child.children.0:
```yaml
id: pickersTimeDial
element: driver
driver: m3
ref: m3.TimePicker
props:
  initialHour: ${state.hour}
  is24Hour: 'true'
children: []
slots: {}
events:
  change:
    assign:
      - path: hour
        value: ${event.value.hour}
    routes: []
```

### driverComponent m3.TimeInput
A pair of text fields that pick a time of day by its hour and minute.

#### Facts
Group: Selection. Children: none. Slots: none.
Event change.

#### Fields
- initialHour?: integer = 0 — The hour selected when the picker opens, from 0 to 23.
- initialMinute?: integer = 0 — The minute selected when the picker opens, from 0 to 59.
- is24Hour?: boolean — Whether the time reads on a 24 hour clock; the device setting when unse…

#### What it compiles into
##### driver.m3.TimeInput (the m3 component m3.TimeInput)
Kotlin / compose:
```
composable: TimeInput (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: change -> state
children: none
slots: none
events: change(value)
props: initialHour, initialMinute, is24Hour
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at Showroom.tree.children.0.children.7.branches.0.child.children.0.branches.0.child:
```yaml
id: showroomTimeInput
element: driver
driver: m3
ref: m3.TimeInput
props:
  initialHour: ${state.hour}
  initialMinute: ${state.minute}
children: []
slots: {}
events:
  change:
    assign:
      - path: hour
        value: ${event.value.hour}
      - path: minute
        value: ${event.value.minute}
    routes: []
```

### driverComponent m3.TimePickerDialog
A dialog that holds a time picker with a title, confirm and dismiss buttons.

#### Facts
Group: Selection. Children: multi. Slots: confirmButton, title, dismissButton, modeToggleButton.
Event dismissRequest.

#### Fields
(no props)

#### What it compiles into
##### driver.m3.TimePickerDialog (the m3 component m3.TimePickerDialog)
Kotlin / compose:
```
composable: TimePickerDialog (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): confirmButton, title
clickable overload only when click is handled: null
event callbacks: dismissRequest -> onDismissRequest
children: multi
slots: confirmButton, title, dismissButton, modeToggleButton
events: dismissRequest
props: none
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at Showroom.tree.children.0.children.7.branches.0.child:
```yaml
id: showroomTime
element: driver
driver: m3
ref: m3.TimePickerDialog
props: {}
children:
  - id: showroomTimeModes
    element: ConditionalBuilder
    props: {}
    branches:
      - condition: ${state.typing}
        child:
          id: showroomTimeInput
          element: driver
          driver: m3
          ref: m3.TimeInput
          props:
            initialHour: ${state.hour}
            initialMinute: ${state.minute}
          children: []
          slots: {}
          events:
            change:
              assign:
                - path: hour
                  value: ${event.value.hour}
                - path: minute
                  value: ${event.value.minute}
              routes: []
      - condition: ${state.typing == false}
        child:
          id: showroomTimeDial
          element: driver
          driver: m3
# ... the rest of this piece is cut
```

### driverComponent m3.VibrantTimePickerDialog
A dialog in the vibrant colors that holds a time picker with confirm and dismiss buttons and an optional button that switches the input mode.

#### Facts
Group: Selection. Children: multi. Slots: confirmButton, modeToggleButton, dismissButton.
Event dismissRequest.

#### Fields
(no props)

#### What it compiles into
##### driver.m3.VibrantTimePickerDialog (the m3 component m3.VibrantTimePickerDialog)
Kotlin / compose:
```
composable: VibrantTimePickerDialog (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): confirmButton
clickable overload only when click is handled: null
event callbacks: dismissRequest -> onDismissRequest
children: multi
slots: confirmButton, modeToggleButton, dismissButton
events: dismissRequest
props: none
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomPickers.tree.children.0.children.4.branches.0.child:
```yaml
id: pickersTime
element: driver
driver: m3
ref: m3.VibrantTimePickerDialog
props: {}
children:
  - id: pickersTimeDial
    element: driver
    driver: m3
    ref: m3.TimePicker
    props:
      initialHour: ${state.hour}
      is24Hour: 'true'
    children: []
    slots: {}
    events:
      change:
        assign:
          - path: hour
            value: ${event.value.hour}
        routes: []
slots:
  confirmButton:
    id: pickersTimeOk
    element: driver
    driver: m3
    ref: m3.TextButton
    props: {}
    children:
      - id: pickersTimeOkLabel
        element: Text
        props:
          text: '"OK"'
    slots: {}
    events:
      click:
        assign:
          - path: timeOpen
            value: 'false'
        routes: []
  dismissButton:
    id: pickersTimeCancel
    element: driver
    driver: m3
    ref: m3.TextButton
    props: {}
# ... the rest of this piece is cut
```

### driverComponent m3.ScrollField
A wheel of numbered options scrolled vertically to pick one, such as the hour or the minute of a time.

#### Facts
Group: Selection. Children: none. Slots: none.
Event change.

#### Fields
- itemCount: integer — The number of options, numbered from 0.
- index?: integer = 0 — The option selected when the field opens.
- contentDescription: string — The text accessibility services read for the field; null for none.
- enabled?: boolean = true — Whether the field is enabled; a disabled field ignores input and is dra…

#### What it compiles into
##### driver.m3.ScrollField (the m3 component m3.ScrollField)
Kotlin / compose:
```
composable: ScrollField (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: change -> state
children: none
slots: none
events: change(value)
props: itemCount, index, contentDescription, enabled
```
##### driver.m3 (m3.ScrollField (pickersHour) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomPickers.tree.children.0.children.0.children.1.child:
```yaml
id: pickersHour
element: driver
driver: m3
ref: m3.ScrollField
props:
  itemCount: '24'
  index: ${state.hour}
  contentDescription: '"Hour"'
children: []
slots: {}
events:
  change:
    assign:
      - path: hour
        value: ${event.value}
    routes: []
```

### driverComponent m3.DropdownMenu
A menu of choices that opens in a popup over the content.

#### Facts
Group: Selection. Children: multi. Slots: none.
Event dismissRequest.

#### Fields
- expanded: boolean — Whether the menu is open.

#### What it compiles into
##### driver.m3.DropdownMenu (the m3 component m3.DropdownMenu)
Kotlin / compose:
```
composable: DropdownMenu (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: dismissRequest -> onDismissRequest
children: multi
slots: none
events: dismissRequest
props: expanded
```

### driverComponent m3.DropdownMenuItem
One choice of a dropdown menu, drawn as its text with optional leading and trailing icons.

#### Facts
Group: Selection. Children: slots. Slots: text, leadingIcon, trailingIcon.
Event click.

#### Fields
- enabled?: boolean = true — Whether the item is enabled; a disabled item ignores input and is drawn…

#### What it compiles into
##### driver.m3.DropdownMenuItem (the m3 component m3.DropdownMenuItem)
Kotlin / compose:
```
composable: DropdownMenuItem (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): text
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: slots
slots: text, leadingIcon, trailingIcon
events: click
props: enabled
```
##### driver.m3 (m3.DropdownMenuItem (m3SortPrice) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at Home.tree.children.18.children.6.children.1.children.0:
```yaml
id: m3SortPrice
element: driver
driver: m3
ref: m3.DropdownMenuItem
props: {}
children: []
slots:
  text:
    id: m3SortPriceText
    element: Text
    props:
      text: '"Price"'
events:
  click:
    assign:
      - path: sortOpen
        value: 'false'
    routes: []
```

### driverComponent m3.SelectableDropdownMenuItem
One choice of a dropdown menu group that is selected or not, as one option of a single choice, shaped by its position in its group.

#### Facts
Group: Selection. Children: slots. Slots: text, leadingIcon, selectedLeadingIcon, trailingContent, supportingText.
Event click.

#### Fields
- selected: boolean — Whether the item is the selected option.
- enabled?: boolean = true — Whether the item is enabled; a disabled item ignores input and is drawn…

#### What it compiles into
##### driver.m3.SelectableDropdownMenuItem (the m3 component m3.SelectableDropdownMenuItem)
Kotlin / compose:
```
composable: SelectableDropdownMenuItem (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): text
clickable overload only when click is handled: null
event callbacks: click -> onClick
children: slots
slots: text, leadingIcon, selectedLeadingIcon, trailingContent, supportingText
events: click
props: selected, enabled
```
##### driver.m3 (m3.SelectableDropdownMenuItem (pickersSortByName) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomPickers.tree.children.0.children.1.children.1.children.0.children.0:
```yaml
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

### driverComponent m3.CheckableDropdownMenuItem
One choice of a dropdown menu group that is checked or unchecked on its own, shaped by its position in its group.

#### Facts
Group: Selection. Children: slots. Slots: text, leadingIcon, checkedLeadingIcon, trailingContent, supportingText.
Event change.

#### Fields
- checked: boolean — Whether the item is checked.
- enabled?: boolean = true — Whether the item is enabled; a disabled item ignores input and is drawn…

#### What it compiles into
##### driver.m3.CheckableDropdownMenuItem (the m3 component m3.CheckableDropdownMenuItem)
Kotlin / compose:
```
composable: CheckableDropdownMenuItem (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): text
clickable overload only when click is handled: null
event callbacks: change -> onCheckedChange
children: slots
slots: text, leadingIcon, checkedLeadingIcon, trailingContent, supportingText
events: change(value)
props: checked, enabled
```
##### driver.m3 (m3.CheckableDropdownMenuItem (pickersSortDescending) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomPickers.tree.children.0.children.1.children.1.children.1.children.0:
```yaml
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

### driverComponent m3.DropdownMenuGroup
A group of the items of a dropdown menu popup on a surface of its own, shaped by its position among the groups of the popup.

#### Facts
Group: Selection. Children: multi. Slots: none.

#### Fields
(no props)

#### What it compiles into
##### driver.m3.DropdownMenuGroup (the m3 component m3.DropdownMenuGroup)
Kotlin / compose:
```
composable: DropdownMenuGroup (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: none
children: multi
slots: none
events: none
props: none
```
##### driver.m3 (m3.DropdownMenuGroup (pickersSortBy) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomPickers.tree.children.0.children.1.children.1.children.1:
```yaml
id: pickersSortOrder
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
```

### driverComponent m3.DropdownMenuPopup
A menu that opens in a popup over the content and holds its items in groups.

#### Facts
Group: Selection. Children: multi. Slots: none.
Event dismissRequest.

#### Fields
- expanded: boolean — Whether the menu is open.

#### What it compiles into
##### driver.m3.DropdownMenuPopup (the m3 component m3.DropdownMenuPopup)
Kotlin / compose:
```
composable: DropdownMenuPopup (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: dismissRequest -> onDismissRequest
children: multi
slots: none
events: dismissRequest
props: expanded
```
##### driver.m3 (m3.DropdownMenuPopup (pickersSortMenu) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomPickers.tree.children.0.children.1.children.1:
```yaml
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
# ... the rest of this piece is cut
```

### driverComponent m3.ExposedDropdownMenuBox
A box that anchors an exposed dropdown menu to the text field showing the chosen value.

#### Facts
Group: Selection. Children: multi. Slots: none.
Event expandedChange.

#### Fields
- expanded: boolean — Whether the menu is open.

#### What it compiles into
##### driver.m3.ExposedDropdownMenuBox (the m3 component m3.ExposedDropdownMenuBox)
Kotlin / compose:
```
composable: ExposedDropdownMenuBox (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: expandedChange -> onExpandedChange
children: multi
slots: none
events: expandedChange(value)
props: expanded
```
##### driver.m3 (m3.ExposedDropdownMenuBox (m3Sort) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at Home.tree.children.18.children.6:
```yaml
id: m3Sort
element: driver
driver: m3
ref: m3.ExposedDropdownMenuBox
props:
  expanded: ${default(state.sortOpen, false)}
children:
  - id: m3SortChosen
    element: Text
    props:
      text: '"Sort by price"'
  - id: m3SortMenu
    element: driver
    driver: m3
    ref: m3.ExposedDropdownMenu
    props:
      expanded: ${default(state.sortOpen, false)}
    children:
      - id: m3SortPrice
        element: driver
        driver: m3
        ref: m3.DropdownMenuItem
        props: {}
        children: []
        slots:
          text:
            id: m3SortPriceText
            element: Text
            props:
              text: '"Price"'
        events:
          click:
            assign:
              - path: sortOpen
                value: 'false'
            routes: []
    slots: {}
    events:
      dismissRequest:
        assign:
# ... the rest of this piece is cut
```

### driverComponent m3.ExposedDropdownMenu
The menu of an exposed dropdown menu box, which opens under its text field.

#### Facts
Group: Selection. Children: multi. Slots: none.
Event dismissRequest.

#### Fields
- expanded: boolean — Whether the menu is open.

#### What it compiles into
##### driver.m3.ExposedDropdownMenu (the m3 component m3.ExposedDropdownMenu)
Kotlin / compose:
```
composable: ExposedDropdownMenu (scoped function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: dismissRequest -> onDismissRequest
children: multi
slots: none
events: dismissRequest
props: expanded
```
##### driver.m3 (m3.ExposedDropdownMenu (m3SortMenu) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at Home.tree.children.18.children.6.children.1:
```yaml
id: m3SortMenu
element: driver
driver: m3
ref: m3.ExposedDropdownMenu
props:
  expanded: ${default(state.sortOpen, false)}
children:
  - id: m3SortPrice
    element: driver
    driver: m3
    ref: m3.DropdownMenuItem
    props: {}
    children: []
    slots:
      text:
        id: m3SortPriceText
        element: Text
        props:
          text: '"Price"'
    events:
      click:
        assign:
          - path: sortOpen
            value: 'false'
        routes: []
slots: {}
events:
  dismissRequest:
    assign:
      - path: sortOpen
        value: 'false'
    routes: []
```

### driverComponent m3.TextField
A filled text field in which the user enters and edits text.

#### Facts
Group: Text inputs. Children: slots. Slots: label, placeholder, leadingIcon, trailingIcon, prefix, suffix, supportingText.
Event change.

#### Fields
- value: string — The text in the field.
- enabled?: boolean = true — Whether the field is enabled; a disabled field ignores input and is dra…
- readOnly?: boolean = false — Whether the text can be selected and copied but not changed.
- isError?: boolean = false — Whether the field shows its content in the error color.
- singleLine?: boolean = false — Whether the field keeps its text on one line that scrolls horizontally.
- maxLines?: integer — The most lines the field grows to before it scrolls.
- minLines?: integer = 1 — The fewest lines the field takes.

#### What it compiles into
##### driver.m3.TextField (the m3 component m3.TextField)
Kotlin / compose:
```
composable: TextField (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: change -> onValueChange
children: slots
slots: label, placeholder, leadingIcon, trailingIcon, prefix, suffix, supportingText
events: change(value)
props: value, enabled, readOnly, isError, singleLine, maxLines, minLines
```
##### driver.m3 (m3.TextField (m3Search) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at ShowroomBars.tree.children.5.slots.inputField:
```yaml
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
```

### driverComponent m3.OutlinedTextField
An outlined text field in which the user enters and edits text.

#### Facts
Group: Text inputs. Children: slots. Slots: label, placeholder, leadingIcon, trailingIcon, prefix, suffix, supportingText.
Event change.

#### Fields
The same, word for word, as under "driverComponent m3.TextField" above.

#### What it compiles into
##### driver.m3.OutlinedTextField (the m3 component m3.OutlinedTextField)
Kotlin / compose:
```
composable: OutlinedTextField (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: null
event callbacks: change -> onValueChange
children: slots
slots: label, placeholder, leadingIcon, trailingIcon, prefix, suffix, supportingText
events: change(value)
props: value, enabled, readOnly, isError, singleLine, maxLines, minLines
```
