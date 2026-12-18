---
name: knowledge-every-component-of-the-material-3-compos-1b2efcd8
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
clickable overload only when click is handled: false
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
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Home.tree.children.18.children.9:
```yaml
id: m3Save
events:
  click:
    assign:
      - path: showSnack
        value: 'true'
    routes: []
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
event callbacks: click -> onClick
children: multi
slots: none
events: click
props: enabled
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Home.tree.children.18.children.11.branches.0.child.slots.confirmButton:
```yaml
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
clickable overload only when click is handled: false
event callbacks: click -> onClick
children: multi
slots: none
events: click
props: enabled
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
event callbacks: change -> onCheckedChange
children: multi
slots: none
events: change(value)
props: checked, enabled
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
clickable overload only when click is handled: false
event callbacks: click -> onClick
children: multi
slots: none
events: click
props: none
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
clickable overload only when click is handled: false
event callbacks: click -> onClick
children: multi
slots: none
events: click
props: none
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
clickable overload only when click is handled: false
event callbacks: click -> onClick
children: multi
slots: none
events: click
props: none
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
clickable overload only when click is handled: false
event callbacks: click -> onClick
children: slots
slots: text, icon
events: click
props: expanded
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
event callbacks: change -> onCheckedChange
children: slots
slots: icon, label
events: change(value)
props: checked, enabled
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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

#### What it compiles into
##### driver.m3.PullToRefreshBox (the m3 component m3.PullToRefreshBox)
Kotlin / compose:
```
composable: PullToRefreshBox (top function of androidx.compose.material3.pulltorefresh)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: false
event callbacks: refresh -> onRefresh
children: multi
slots: indicator
events: refresh
props: isRefreshing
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
clickable overload only when click is handled: true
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
clickable overload only when click is handled: true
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
clickable overload only when click is handled: true
event callbacks: click -> onClick
children: multi
slots: none
events: click
props: enabled
```

### driverComponent m3.ListItem
One row of a list with a headline and optional overline, supporting text and leading and trailing content.

#### Facts
Group: Containment. Children: slots. Slots: headlineContent, overlineContent, supportingContent, leadingContent, trailingContent.

#### Fields
(no props)

#### What it compiles into
##### driver.m3.ListItem (the m3 component m3.ListItem)
Kotlin / compose:
```
composable: ListItem (top function of androidx.compose.material3)
slot headlineContent passed as the parameter content
content: lambda
slot parameters required (an empty lambda when unset): headlineContent
clickable overload only when click is handled: false
event callbacks: none
children: slots
slots: headlineContent, overlineContent, supportingContent, leadingContent, trailingContent
events: none
props: none
```
##### driver.m3 (m3.ListItem (m3Product) (dsl-screen-kit-android))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at Home.tree.children.18.children.9:
```yaml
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
(no props)

#### What it compiles into
##### driver.m3.ModalBottomSheet (the m3 component m3.ModalBottomSheet)
Kotlin / compose:
```
composable: ModalBottomSheet (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): none
clickable overload only when click is handled: false
event callbacks: dismissRequest -> onDismissRequest
children: multi
slots: dragHandle
events: dismissRequest
props: none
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
clickable overload only when click is handled: false
event callbacks: none
children: multi
slots: topBar, bottomBar, snackbarHost, floatingActionButton
events: none
props: floatingActionButtonPosition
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
clickable overload only when click is handled: true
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
event callbacks: change -> state
children: multi
slots: none
events: change(value)
props: itemWidth
```

### driverComponent m3.TopAppBar
A top app bar with the screen title at the start, a navigation icon and actions.

#### Facts
Group: Navigation. Children: slots. Slots: title, navigationIcon, actions.

#### Fields
(no props)

#### What it compiles into
##### driver.m3.TopAppBar (the m3 component m3.TopAppBar)
Kotlin / compose:
```
composable: TopAppBar (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): title
clickable overload only when click is handled: false
event callbacks: none
children: slots
slots: title, navigationIcon, actions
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
event callbacks: none
children: slots
slots: title, navigationIcon, actions
events: none
props: none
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
clickable overload only when click is handled: false
event callbacks: none
children: slots
slots: actions, floatingActionButton
events: none
props: none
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
event callbacks: click -> onClick
children: slots
slots: icon, label
events: click
props: selected, enabled, alwaysShowLabel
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
event callbacks: click -> onClick
children: slots
slots: label, icon, badge
events: click
props: selected
```

### driverComponent m3.TabRow
A row of tabs of equal width that switches between related views.

#### Facts
Group: Navigation. Children: slots. Slots: tabs, divider.

#### Fields
- selectedTabIndex: integer — The zero-based index of the selected tab.

#### What it compiles into
##### driver.m3.TabRow (the m3 component m3.TabRow)
Kotlin / compose:
```
composable: SecondaryTabRow (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): tabs
clickable overload only when click is handled: false
event callbacks: none
children: slots
slots: tabs, divider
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

### driverComponent m3.PrimaryTabRow
A row of primary tabs, placed under the top app bar, that switches between the main views of a screen.

#### Facts
Group: Navigation. Children: slots. Slots: tabs, divider.

#### Fields
- selectedTabIndex: integer — The zero-based index of the selected tab.

#### What it compiles into
##### driver.m3.PrimaryTabRow (the m3 component m3.PrimaryTabRow)
Kotlin / compose:
```
composable: PrimaryTabRow (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): tabs
clickable overload only when click is handled: false
event callbacks: none
children: slots
slots: tabs, divider
events: none
props: selectedTabIndex
```

### driverComponent m3.SecondaryTabRow
A row of secondary tabs that switches between the views within one area of content.

#### Facts
Group: Navigation. Children: slots. Slots: tabs, divider.

#### Fields
- selectedTabIndex: integer — The zero-based index of the selected tab.

#### What it compiles into
##### driver.m3.SecondaryTabRow (the m3 component m3.SecondaryTabRow)
Kotlin / compose:
```
composable: SecondaryTabRow (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): tabs
clickable overload only when click is handled: false
event callbacks: none
children: slots
slots: tabs, divider
events: none
props: selectedTabIndex
```

### driverComponent m3.ScrollableTabRow
A row of tabs that scrolls horizontally when the tabs do not fit the width.

#### Facts
Group: Navigation. Children: slots. Slots: tabs, divider.

#### Fields
- selectedTabIndex: integer — The zero-based index of the selected tab.

#### What it compiles into
##### driver.m3.ScrollableTabRow (the m3 component m3.ScrollableTabRow)
Kotlin / compose:
```
composable: SecondaryScrollableTabRow (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): tabs
clickable overload only when click is handled: false
event callbacks: none
children: slots
slots: tabs, divider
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

### driverComponent m3.PrimaryScrollableTabRow
A scrollable row of primary tabs for more main views than fit the width.

#### Facts
Group: Navigation. Children: slots. Slots: tabs, divider.

#### Fields
- selectedTabIndex: integer — The zero-based index of the selected tab.

#### What it compiles into
##### driver.m3.PrimaryScrollableTabRow (the m3 component m3.PrimaryScrollableTabRow)
Kotlin / compose:
```
composable: PrimaryScrollableTabRow (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): tabs
clickable overload only when click is handled: false
event callbacks: none
children: slots
slots: tabs, divider
events: none
props: selectedTabIndex
```

### driverComponent m3.SecondaryScrollableTabRow
A scrollable row of secondary tabs for more views than fit the width.

#### Facts
Group: Navigation. Children: slots. Slots: tabs, divider.

#### Fields
- selectedTabIndex: integer — The zero-based index of the selected tab.

#### What it compiles into
##### driver.m3.SecondaryScrollableTabRow (the m3 component m3.SecondaryScrollableTabRow)
Kotlin / compose:
```
composable: SecondaryScrollableTabRow (top function of androidx.compose.material3)
content: lambda
slot parameters required (an empty lambda when unset): tabs
clickable overload only when click is handled: false
event callbacks: none
children: slots
slots: tabs, divider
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
clickable overload only when click is handled: false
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
From shared/dsl/showcase/dsl-screen-kit-android.yaml at Home.tree.children.18.children.11.slots.tabs:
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
event callbacks: change -> state
children: none
slots: none
events: change(value)
props: layoutType, initialHour, initialMinute, is24Hour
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
clickable overload only when click is handled: false
event callbacks: change -> state
children: none
slots: none
events: change(value)
props: initialHour, initialMinute, is24Hour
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
clickable overload only when click is handled: false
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
From shared/dsl/showcase/dsl-screen-kit-android.yaml at Home.tree.children.18.children.7.slots.inputField:
```yaml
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
clickable overload only when click is handled: false
event callbacks: change -> onValueChange
children: slots
slots: label, placeholder, leadingIcon, trailingIcon, prefix, suffix, supportingText
events: change(value)
props: value, enabled, readOnly, isError, singleLine, maxLines, minLines
```
