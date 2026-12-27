---
name: knowledge-every-component-of-the-mui-material-ui-f-36d9bb7f
description: "Reference text the PrimeGraph agents load at their start; it is never invoked by hand."
user-invocable: false
---

## Every component of the MUI (Material UI for React) driver

### driverComponent mui.Accordion
An expandable panel that shows a summary and reveals its details on demand.

#### Facts
Group: Surfaces. Children: multi. Slots: none.
Event change.

#### Fields
- defaultExpanded?: boolean = false — If `true`, expands the accordion by default.
- disabled?: boolean = false — If `true`, the component is disabled.
- disableGutters?: boolean = false — If `true`, it removes the margin between two expanded accordion items a…
- expanded?: boolean — If `true`, expands the accordion, otherwise collapses it.
- elevation?: integer = 1 — Shadow depth, corresponds to `dp` in the spec.
- square?: boolean = false — If `true`, rounded corners are disabled.
- variant?: enum elevation|outlined = "elevation" — The variant to use.

#### What it compiles into
##### driver.mui.Accordion (the mui component mui.Accordion)
TypeScript / react:
```
import { Accordion as MuiAccordion } from '@mui/material';
placed as the JSX element MuiAccordion; its props, event callbacks and slots are attributes
children: multi
slots: none
events: change(value)
props: defaultExpanded, disabled, disableGutters, expanded, elevation, square, variant
```

### driverComponent mui.AccordionActions
The row of actions at the bottom of an accordion.

#### Facts
Group: Surfaces. Children: multi. Slots: none.

#### Fields
- disableSpacing?: boolean = false — If `true`, the actions do not have additional margin.

#### What it compiles into
##### driver.mui.AccordionActions (the mui component mui.AccordionActions)
TypeScript / react:
```
import { AccordionActions as MuiAccordionActions } from '@mui/material';
placed as the JSX element MuiAccordionActions; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: disableSpacing
```

### driverComponent mui.AccordionDetails
The content an accordion reveals when it is expanded.

#### Facts
Group: Surfaces. Children: multi. Slots: none.

#### Fields
(no props)

#### What it compiles into
##### driver.mui.AccordionDetails (the mui component mui.AccordionDetails)
TypeScript / react:
```
import { AccordionDetails as MuiAccordionDetails } from '@mui/material';
placed as the JSX element MuiAccordionDetails; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: none
```

### driverComponent mui.AccordionSummary
The always visible header of an accordion that toggles it.

#### Facts
Group: Surfaces. Children: multi. Slots: expandIcon.
Event click.
Event focusVisible.

#### Fields
- disabled?: boolean = false — If `true`, the component is disabled.
- tabIndex?: integer = 0 — The position of the element in the keyboard focus order.
- type?: string = "button" — The HTML `type` attribute applied to `button` and `a` elements.
- centerRipple?: boolean = false — If `true`, the ripples are centered.
- disableRipple?: boolean = false — If `true`, the ripple effect is disabled.
- disableTouchRipple?: boolean = false — If `true`, the touch ripple effect is disabled.
- focusRipple?: boolean = false — If `true`, the base button will have a keyboard focus ripple.

#### What it compiles into
##### driver.mui.AccordionSummary (the mui component mui.AccordionSummary)
TypeScript / react:
```
import { AccordionSummary as MuiAccordionSummary } from '@mui/material';
placed as the JSX element MuiAccordionSummary; its props, event callbacks and slots are attributes
children: multi
slots: expandIcon
events: click, focusVisible
props: disabled, tabIndex, type, centerRipple, disableRipple, disableTouchRipple, focusRipple
```

### driverComponent mui.Alert
A short, important message that draws attention without interrupting the task.

#### Facts
Group: Feedback. Children: multi. Slots: action, icon.
Event close.

#### Fields
- closeText?: string = "Close" — Override the default label for the *close popup* icon button.
- color?: enum success|info|warning|error — The color of the component.
- severity?: enum success|info|warning|error = "success" — The severity of the alert.
- role?: string = "alert" — The ARIA role attribute of the element.
- variant?: enum outlined|filled|standard = "standard" — The variant to use.
- elevation?: integer = 1 — Shadow depth, corresponds to `dp` in the spec.
- square?: boolean = false — If `true`, rounded corners are disabled.

#### What it compiles into
##### driver.mui.Alert (the mui component mui.Alert)
TypeScript / react:
```
import { Alert as MuiAlert } from '@mui/material';
placed as the JSX element MuiAlert; its props, event callbacks and slots are attributes
children: multi
slots: action, icon
events: close
props: closeText, color, severity, role, variant, elevation, square
```

### driverComponent mui.AlertTitle
The title line of an alert.

#### Facts
Group: Feedback. Children: multi. Slots: none.

#### Fields
- align?: enum left|right|center|inherit|justify = "inherit" — Set the text-align on the component.
- color?: string — The color of the component. One of 'success', 'info', 'warning', 'error…
- gutterBottom?: boolean = false — If `true`, the text will have a bottom margin.
- noWrap?: boolean = false — If `true`, the text will not wrap, but instead will truncate with a tex…
- variant?: enum button|caption|h1|h2|h3|h4|h5|h6|inherit|subtitle1|subtitle2|body1|body2|overline = "body1" — Applies the theme typography styles.
- variantMapping?: object = {"h1":"h1","h2":"h2","h3":"h3","h4":"h4","h5":"h5","h6":"h6","subtitle1":"h6","subtitle2":"h6","body1":"p","body2":"p","inherit":"p"} — The component maps the variant prop to a range of different HTML elemen…

#### What it compiles into
##### driver.mui.AlertTitle (the mui component mui.AlertTitle)
TypeScript / react:
```
import { AlertTitle as MuiAlertTitle } from '@mui/material';
placed as the JSX element MuiAlertTitle; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: align, color, gutterBottom, noWrap, variant, variantMapping
```

### driverComponent mui.AppBar
The top bar that carries the title, navigation and actions of a screen.

#### Facts
Group: Surfaces. Children: multi. Slots: none.

#### Fields
- color?: enum inherit|default|success|info|warning|error|primary|secondary|transparent = "primary" — The color of the component.
- elevation?: integer = 4 — Shadow depth, corresponds to `dp` in the spec.
- enableColorOnDark?: boolean = false — If true, the `color` prop is applied in dark mode.
- position?: enum fixed|absolute|sticky|static|relative = "fixed" — The positioning type.
- square?: boolean = true — If `false`, rounded corners are enabled.
- variant?: enum elevation|outlined = "elevation" — The variant to use.

#### What it compiles into
##### driver.mui.AppBar (the mui component mui.AppBar)
TypeScript / react:
```
import { AppBar as MuiAppBar } from '@mui/material';
placed as the JSX element MuiAppBar; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: color, elevation, enableColorOnDark, position, square, variant
```

### driverComponent mui.Autocomplete
A text input that suggests options from a list of strings as the user types.

#### Facts
Group: Inputs. Children: slots. Slots: clearIcon, loadingText, noOptionsText, popupIcon.
Event change.
Event close.
Event highlightChange.
Event inputChange.
Event keyDown.
Event open.

#### Fields
- clearText?: string = "Clear" — Override the default text for the *clear* icon button.
- closeText?: string = "Close" — Override the default text for the *close popup* icon button.
- disabled?: boolean = false — If `true`, the component is disabled.
- disablePortal?: boolean = false — If `true`, the `Popper` content will be under the DOM hierarchy of the …
- forcePopupIcon?: enum auto|false|true = "auto" — Force the visibility display of the popup icon. The members 'true' and …
- fullWidth?: boolean = false — If `true`, the input takes up the full width of its container.
- loading?: boolean = false — If `true`, the component is in a loading state.
- limitTags?: integer = -1 — The maximum number of tags that will be visible when not focused.
- openText?: string = "Open" — Override the default text for the *open popup* icon button.
- readOnly?: boolean = false — If `true`, the component becomes readonly.
- size?: enum small|medium = "medium" — The size of the component.
- autoComplete?: boolean = false — If `true`, the portion of the selected suggestion that the user hasn't …
- autoHighlight?: boolean = false — If `true`, the first option is automatically highlighted.
- autoSelect?: boolean = false — If `true`, the value is updated when the input loses focus under one of…
- blurOnSelect?: enum mouse|touch|false|true = "false" — Control if the input should be blurred when an option is selected: - `f…
- clearOnBlur?: boolean — If `true`, the input's text is cleared on blur if no value is selected.
- clearOnEscape?: boolean = false — If `true`, clear all values when the user presses escape and the popup …
- defaultValue?: string — The default value.
- disableClearable?: boolean = false — If `true`, the input can't be cleared.
- disableCloseOnSelect?: boolean = false — If `true`, the popup won't close when a value is selected.
- disabledItemsFocusable?: boolean = false — If `true`, will allow focus on disabled items.
- disableListWrap?: boolean = false — If `true`, the list box in the popup will not wrap focus.
- filterSelectedOptions?: boolean = false — If `true`, hide the selected options from the list box.
- freeSolo?: boolean = false — If `true`, the Autocomplete is free solo, meaning that the user input i…
- handleHomeEndKeys?: boolean — If `true`, the component handles the "Home" and "End" keys when the pop…
- id?: string — This prop is used to help implement the accessibility logic.
- includeInputInList?: boolean = false — If `true`, the highlight can move to the input.
- inputValue?: string — The input value.
- open?: boolean — If `true`, the component is shown.
- openOnFocus?: boolean = false — If `true`, the popup will open on input focus.
- options: list of string — A list of options that will be shown in the Autocomplete.
- resetHighlightOnMouseLeave?: boolean = false — If `true`, clears an option highlighted by mouse movement when the mous…
- selectOnFocus?: boolean — If `true`, the input's text is selected on focus.
- value?: string — The value of the autocomplete.

#### What it compiles into
##### driver.mui.Autocomplete (the mui component mui.Autocomplete)
TypeScript / react:
```
import { Autocomplete as MuiAutocomplete } from '@mui/material';
placed as the JSX element MuiAutocomplete; its props, event callbacks and slots are attributes
children: slots
slots: clearIcon, loadingText, noOptionsText, popupIcon
events: change(value, reason), close(reason), highlightChange(value, reason), inputChange(value, reason), keyDown, open
props: clearText, closeText, disabled, disablePortal, forcePopupIcon, fullWidth, loading, limitTags, openText, readOnly, size, autoComplete, autoHighlight, autoSelect, blurOnSelect, clearOnBlur, clearOnEscape, defaultValue, disableClearable, disableCloseOnSelect, disabledItemsFocusable, disableListWrap, filterSelectedOptions, freeSolo, handleHomeEndKeys, id, includeInputInList, inputValue, open, openOnFocus, options, resetHighlightOnMouseLeave, selectOnFocus, value
```
##### driver.mui (mui.Autocomplete (muiCategory) (dsl-screen-kit-web))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/web-shop.yaml at Home.tree.children.18.children.1:
```yaml
id: muiCategory
events:
  change:
    assign:
      - path: category
        value: ${default(event.value, "all")}
    routes: []
element: driver
driver: mui
ref: mui.Autocomplete
props:
  options: '["all", "kitchen", "garden"]'
  value: ${state.category}
children: []
slots: {}
```

### driverComponent mui.Avatar
A picture, initials or icon that represents a person or an entity.

#### Facts
Group: Data display. Children: multi. Slots: none.

#### Fields
- alt?: string — Used in combination with `src` or `srcSet` to provide an alt attribute …
- sizes?: string — The `sizes` attribute for the `img` element.
- src?: string — The `src` attribute for the `img` element.
- srcSet?: string — The `srcSet` attribute for the `img` element.
- variant?: enum square|rounded|circular = "circular" — The shape of the avatar.

#### What it compiles into
##### driver.mui.Avatar (the mui component mui.Avatar)
TypeScript / react:
```
import { Avatar as MuiAvatar } from '@mui/material';
placed as the JSX element MuiAvatar; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: alt, sizes, src, srcSet, variant
```

### driverComponent mui.AvatarGroup
A stack of avatars that collapses the surplus into a count.

#### Facts
Group: Data display. Children: multi. Slots: none.

#### Fields
- max?: integer = 5 — Max avatars to show before +x.
- spacing?: string = "medium" — Spacing between avatars. One of 'small', 'medium', a number, or any val…
- total?: integer — The total number of avatars.
- variant?: enum square|rounded|circular = "circular" — The variant to use.

#### What it compiles into
##### driver.mui.AvatarGroup (the mui component mui.AvatarGroup)
TypeScript / react:
```
import { AvatarGroup as MuiAvatarGroup } from '@mui/material';
placed as the JSX element MuiAvatarGroup; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: max, spacing, total, variant
```

### driverComponent mui.Backdrop
A dimmed layer over the screen that shows the app is busy or sits behind a modal surface.

#### Facts
Group: Feedback. Children: multi. Slots: none.
Event click.

#### Fields
- open: boolean — If `true`, the component is shown.
- invisible?: boolean = false — If `true`, the backdrop is invisible.
- transitionDuration?: integer — The duration for the transition, in milliseconds.

#### What it compiles into
##### driver.mui.Backdrop (the mui component mui.Backdrop)
TypeScript / react:
```
import { Backdrop as MuiBackdrop } from '@mui/material';
placed as the JSX element MuiBackdrop; its props, event callbacks and slots are attributes
children: multi
slots: none
events: click
props: open, invisible, transitionDuration
```
##### driver.mui (mui.Backdrop (showroomBackdrop) (dsl-screen-kit-web))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-web.yaml at Showroom.tree.children.1.children.15:
```yaml
id: showroomBackdrop
element: driver
driver: mui
ref: mui.Backdrop
props:
  open: ${state.backdropOpen}
  invisible: 'false'
  transitionDuration: '200'
children:
  - id: showroomBackdropText
    element: Text
    props:
      text: '"Saving the basket"'
slots: {}
events:
  click:
    assign:
      - path: backdropOpen
        value: 'false'
    routes: []
```

### driverComponent mui.Badge
A small count or dot placed on the corner of its child.

#### Facts
Group: Data display. Children: multi. Slots: none.

#### Fields
- anchorOrigin?: { vertical, horizontal } = {"vertical":"top","horizontal":"right"} — The anchor of the badge.
- badgeContent?: string — The content rendered within the badge.
- color?: enum default|success|info|warning|error|primary|secondary = "default" — The color of the component.
- invisible?: boolean = false — If `true`, the badge is invisible.
- max?: integer = 99 — Max count to show.
- overlap?: enum circular|rectangular = "rectangular" — Wrapped shape the badge should overlap.
- showZero?: boolean = false — Controls whether the badge is hidden when `badgeContent` is zero.
- variant?: enum standard|dot = "standard" — The variant to use.

#### What it compiles into
##### driver.mui.Badge (the mui component mui.Badge)
TypeScript / react:
```
import { Badge as MuiBadge } from '@mui/material';
placed as the JSX element MuiBadge; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: anchorOrigin, badgeContent, color, invisible, max, overlap, showZero, variant
```

### driverComponent mui.BottomNavigation
A bar of three to five destinations at the bottom of the screen.

#### Facts
Group: Navigation. Children: multi. Slots: none.
Event change.

#### Fields
- showLabels?: boolean = false — If `true`, all `BottomNavigationAction`s will show their labels.
- value?: string — The value of the currently selected `BottomNavigationAction`.

#### What it compiles into
##### driver.mui.BottomNavigation (the mui component mui.BottomNavigation)
TypeScript / react:
```
import { BottomNavigation as MuiBottomNavigation } from '@mui/material';
placed as the JSX element MuiBottomNavigation; its props, event callbacks and slots are attributes
children: multi
slots: none
events: change(value)
props: showLabels, value
```

### driverComponent mui.BottomNavigationAction
One destination of a bottom navigation bar.

#### Facts
Group: Navigation. Children: slots. Slots: icon.
Event click.
Event focusVisible.

#### Fields
- label?: string — The label element.
- selected?: boolean — If `true`, the component appears selected.
- showLabel?: boolean — If `true`, the `BottomNavigationAction` will show its label.
- value?: string — You can provide your own value.
- disabled?: boolean = false — If `true`, the component is disabled.
- tabIndex?: integer = 0 — The position of the element in the keyboard focus order.
- type?: string = "button" — The HTML `type` attribute applied to `button` and `a` elements.
- centerRipple?: boolean = false — If `true`, the ripples are centered.
- disableRipple?: boolean = false — If `true`, the ripple effect is disabled.
- disableTouchRipple?: boolean = false — If `true`, the touch ripple effect is disabled.
- focusRipple?: boolean = false — If `true`, the base button will have a keyboard focus ripple.

#### What it compiles into
##### driver.mui.BottomNavigationAction (the mui component mui.BottomNavigationAction)
TypeScript / react:
```
import { BottomNavigationAction as MuiBottomNavigationAction } from '@mui/material';
placed as the JSX element MuiBottomNavigationAction; its props, event callbacks and slots are attributes
children: slots
slots: icon
events: click, focusVisible
props: label, selected, showLabel, value, disabled, tabIndex, type, centerRipple, disableRipple, disableTouchRipple, focusRipple
```

### driverComponent mui.Box
A generic container that lays out its children.

#### Facts
Group: Layout. Children: multi. Slots: none.

#### Fields
(no props)

#### What it compiles into
##### driver.mui.Box (the mui component mui.Box)
TypeScript / react:
```
import { Box as MuiBox } from '@mui/material';
placed as the JSX element MuiBox; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: none
```

### driverComponent mui.Breadcrumbs
The trail of links from the root to the current page.

#### Facts
Group: Navigation. Children: multi. Slots: separator.

#### Fields
- expandText?: string = "Show path" — Override the default label for the expand button.
- itemsAfterCollapse?: integer = 1 — If max items is exceeded, the number of items to show after the ellipsi…
- itemsBeforeCollapse?: integer = 1 — If max items is exceeded, the number of items to show before the ellips…
- maxItems?: integer = 8 — Specifies the maximum number of breadcrumbs to display.

#### What it compiles into
##### driver.mui.Breadcrumbs (the mui component mui.Breadcrumbs)
TypeScript / react:
```
import { Breadcrumbs as MuiBreadcrumbs } from '@mui/material';
placed as the JSX element MuiBreadcrumbs; its props, event callbacks and slots are attributes
children: multi
slots: separator
events: none
props: expandText, itemsAfterCollapse, itemsBeforeCollapse, maxItems
```

### driverComponent mui.Button
A button that starts an action with one click.

#### Facts
Group: Inputs. Children: multi. Slots: endIcon, loadingIndicator, startIcon.
Event click.
Event focusVisible.

#### Fields
- color?: enum inherit|success|info|warning|error|primary|secondary = "primary" — The color of the component.
- disabled?: boolean = false — If `true`, the component is disabled.
- disableElevation?: boolean = false — If `true`, no elevation is used.
- disableFocusRipple?: boolean = false — If `true`, the keyboard focus ripple is disabled.
- fullWidth?: boolean = false — If `true`, the button will take up the full width of its container.
- href?: string — The URL to link to when the button is clicked.
- loading?: boolean = null — If `true`, the loading indicator is visible and the button is disabled.
- loadingPosition?: enum center|start|end = "center" — The loading indicator can be positioned on the start, end, or the cente…
- size?: enum small|large|medium = "medium" — The size of the component.
- variant?: enum text|outlined|contained = "text" — The variant to use.
- tabIndex?: integer = 0 — The position of the element in the keyboard focus order.
- type?: string = "button" — The HTML `type` attribute applied to `button` and `a` elements.
- centerRipple?: boolean = false — If `true`, the ripples are centered.
- disableRipple?: boolean = false — If `true`, the ripple effect is disabled.
- disableTouchRipple?: boolean = false — If `true`, the touch ripple effect is disabled.
- focusRipple?: boolean = false — If `true`, the base button will have a keyboard focus ripple.

#### What it compiles into
##### driver.mui.Button (the mui component mui.Button)
TypeScript / react:
```
import { Button as MuiButton } from '@mui/material';
placed as the JSX element MuiButton; its props, event callbacks and slots are attributes
children: multi
slots: endIcon, loadingIndicator, startIcon
events: click, focusVisible
props: color, disabled, disableElevation, disableFocusRipple, fullWidth, href, loading, loadingPosition, size, variant, tabIndex, type, centerRipple, disableRipple, disableTouchRipple, focusRipple
```
##### driver.mui (mui.Button (muiSave) (dsl-screen-kit-web))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-web.yaml at Showroom.tree.children.1.children.14:
```yaml
id: showroomOpenModal
element: driver
driver: mui
ref: mui.Button
props:
  variant: '"outlined"'
children:
  - id: showroomOpenModalLabel
    element: Text
    props:
      text: '"Open the modal"'
slots: {}
events:
  click:
    assign:
      - path: modalOpen
        value: 'true'
    routes: []
```

### driverComponent mui.ButtonBase
The unstyled clickable surface every MUI button is built on, with its ripple and keyboard focus.

#### Facts
Group: Inputs. Children: multi. Slots: none.
Event click.
Event focusVisible.

#### Fields
The same, word for word, as under "driverComponent mui.AccordionSummary" above.

#### What it compiles into
##### driver.mui.ButtonBase (the mui component mui.ButtonBase)
TypeScript / react:
```
import { ButtonBase as MuiButtonBase } from '@mui/material';
placed as the JSX element MuiButtonBase; its props, event callbacks and slots are attributes
children: multi
slots: none
events: click, focusVisible
props: disabled, tabIndex, type, centerRipple, disableRipple, disableTouchRipple, focusRipple
```
##### driver.mui (mui.ButtonBase (showroomPress) (dsl-screen-kit-web))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-web.yaml at Showroom.tree.children.1.children.0:
```yaml
id: showroomPress
element: driver
driver: mui
ref: mui.ButtonBase
props:
  focusRipple: 'true'
  disabled: 'false'
children:
  - id: showroomPressLabel
    element: Text
    props:
      text: '"Show the panels"'
slots: {}
events:
  click:
    assign:
      - path: shown
        value: ${state.shown == false}
    routes: []
  focusVisible:
    assign:
      - path: phase
        value: '"focusVisible"'
    routes: []
```

### driverComponent mui.ButtonGroup
A row or column of related buttons sharing one outline.

#### Facts
Group: Inputs. Children: multi. Slots: none.

#### Fields
- color?: enum inherit|success|info|warning|error|primary|secondary = "primary" — The color of the component.
- disabled?: boolean = false — If `true`, the component is disabled.
- disableElevation?: boolean = false — If `true`, no elevation is used.
- disableFocusRipple?: boolean = false — If `true`, the button keyboard focus ripple is disabled.
- disableRipple?: boolean = false — If `true`, the button ripple effect is disabled.
- fullWidth?: boolean = false — If `true`, the buttons will take up the full width of its container.
- orientation?: enum horizontal|vertical = "horizontal" — The component orientation (layout flow direction).
- size?: enum small|large|medium = "medium" — The size of the component.
- variant?: enum text|outlined|contained = "outlined" — The variant to use.

#### What it compiles into
##### driver.mui.ButtonGroup (the mui component mui.ButtonGroup)
TypeScript / react:
```
import { ButtonGroup as MuiButtonGroup } from '@mui/material';
placed as the JSX element MuiButtonGroup; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: color, disabled, disableElevation, disableFocusRipple, disableRipple, fullWidth, orientation, size, variant
```

### driverComponent mui.Card
A surface that holds the content and actions about one subject.

#### Facts
Group: Surfaces. Children: multi. Slots: none.

#### Fields
- raised?: boolean = false — If `true`, the card will use raised styling.
- elevation?: integer = 1 — Shadow depth, corresponds to `dp` in the spec.
- square?: boolean = false — If `true`, rounded corners are disabled.
- variant?: enum elevation|outlined = "elevation" — The variant to use.

#### What it compiles into
##### driver.mui.Card (the mui component mui.Card)
TypeScript / react:
```
import { Card as MuiCard } from '@mui/material';
placed as the JSX element MuiCard; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: raised, elevation, square, variant
```
##### driver.mui (mui.Card (muiBasketCard) (dsl-screen-kit-web))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/web-shop.yaml at Home.tree.children.18.children.2:
```yaml
id: muiBasketCard
element: driver
driver: mui
ref: mui.Card
props:
  variant: '"outlined"'
children:
  - id: muiBasketHeader
    element: driver
    driver: mui
    ref: mui.CardHeader
    props:
      title: '"Basket"'
      subheader: ${string(stores.Cart.count) + " items"}
    children: []
    slots:
      avatar:
        id: muiBasketAvatar
        element: Icon
        props:
          icon:
            icon:
              set: '"material"'
              name: '"shopping_basket"'
      action:
        id: muiBasketBadge
        element: Text
        props:
          text: ${string(stores.Cart.count)}
slots: {}
```

### driverComponent mui.CardActionArea
The clickable area of a card.

#### Facts
Group: Surfaces. Children: multi. Slots: none.
Event click.
Event focusVisible.

#### Fields
The same, word for word, as under "driverComponent mui.AccordionSummary" above.

#### What it compiles into
##### driver.mui.CardActionArea (the mui component mui.CardActionArea)
TypeScript / react:
```
import { CardActionArea as MuiCardActionArea } from '@mui/material';
placed as the JSX element MuiCardActionArea; its props, event callbacks and slots are attributes
children: multi
slots: none
events: click, focusVisible
props: disabled, tabIndex, type, centerRipple, disableRipple, disableTouchRipple, focusRipple
```

### driverComponent mui.CardActions
The row of actions of a card.

#### Facts
Group: Surfaces. Children: multi. Slots: none.

#### Fields
- disableSpacing?: boolean = false — If `true`, the actions do not have additional margin.

#### What it compiles into
##### driver.mui.CardActions (the mui component mui.CardActions)
TypeScript / react:
```
import { CardActions as MuiCardActions } from '@mui/material';
placed as the JSX element MuiCardActions; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: disableSpacing
```

### driverComponent mui.CardContent
The padded content area of a card.

#### Facts
Group: Surfaces. Children: multi. Slots: none.

#### Fields
(no props)

#### What it compiles into
##### driver.mui.CardContent (the mui component mui.CardContent)
TypeScript / react:
```
import { CardContent as MuiCardContent } from '@mui/material';
placed as the JSX element MuiCardContent; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: none
```

### driverComponent mui.CardHeader
The header of a card with a title, a subheader, an avatar and an action.

#### Facts
Group: Surfaces. Children: slots. Slots: action, avatar.

#### Fields
- disableTypography?: boolean = false — If `true`, `subheader` and `title` won't be wrapped by a Typography com…
- subheader?: string — The content of the component.
- title?: string — The content of the component.

#### What it compiles into
##### driver.mui.CardHeader (the mui component mui.CardHeader)
TypeScript / react:
```
import { CardHeader as MuiCardHeader } from '@mui/material';
placed as the JSX element MuiCardHeader; its props, event callbacks and slots are attributes
children: slots
slots: action, avatar
events: none
props: disableTypography, subheader, title
```
##### driver.mui (mui.CardHeader (muiBasketHeader) (dsl-screen-kit-web))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/web-shop.yaml at Home.tree.children.18.children.2.children.0:
```yaml
id: muiBasketHeader
element: driver
driver: mui
ref: mui.CardHeader
props:
  title: '"Basket"'
  subheader: ${string(stores.Cart.count) + " items"}
children: []
slots:
  avatar:
    id: muiBasketAvatar
    element: Icon
    props:
      icon:
        icon:
          set: '"material"'
          name: '"shopping_basket"'
  action:
    id: muiBasketBadge
    element: Text
    props:
      text: ${string(stores.Cart.count)}
```

### driverComponent mui.CardMedia
The image or media area of a card.

#### Facts
Group: Surfaces. Children: multi. Slots: none.

#### Fields
- image?: string — Image to be displayed as a background image.
- src?: string — An alias for `image` property.

#### What it compiles into
##### driver.mui.CardMedia (the mui component mui.CardMedia)
TypeScript / react:
```
import { CardMedia as MuiCardMedia } from '@mui/material';
placed as the JSX element MuiCardMedia; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: image, src
```

### driverComponent mui.Checkbox
A box the user checks or unchecks.

#### Facts
Group: Inputs. Children: slots. Slots: checkedIcon, icon, indeterminateIcon.
Event change.
Event click.
Event focusVisible.

#### Fields
- checked?: boolean — If `true`, the component is checked.
- color?: enum default|success|info|warning|error|primary|secondary = "primary" — The color of the component.
- disabled?: boolean = false — If `true`, the component is disabled.
- disableRipple?: boolean = false — If `true`, the ripple effect is disabled.
- id?: string — The id of the `input` element.
- indeterminate?: boolean = false — If `true`, the component appears indeterminate.
- required?: boolean = false — If `true`, the `input` element is required.
- size?: enum small|large|medium = "medium" — The size of the component.
- value?: string — The value of the component.
- defaultChecked?: boolean — The default checked state.
- autoFocus?: boolean — If `true`, the input element is focused during the first mount.
- tabIndex?: integer = 0 — The position of the element in the keyboard focus order.
- name?: string — Name attribute of the `input` element.
- readOnly?: boolean — If `true`, the input is read-only.
- centerRipple?: boolean = false — If `true`, the ripples are centered.
- disableTouchRipple?: boolean = false — If `true`, the touch ripple effect is disabled.
- focusRipple?: boolean = false — If `true`, the base button will have a keyboard focus ripple.
- disableFocusRipple?: boolean = false — If `true`, the keyboard focus ripple is disabled.
- edge?: enum start|end|false = "false" — If given, uses a negative margin to counteract the padding on one side …

#### What it compiles into
##### driver.mui.Checkbox (the mui component mui.Checkbox)
TypeScript / react:
```
import { Checkbox as MuiCheckbox } from '@mui/material';
placed as the JSX element MuiCheckbox; its props, event callbacks and slots are attributes
children: slots
slots: checkedIcon, icon, indeterminateIcon
events: change(value), click, focusVisible
props: checked, color, disabled, disableRipple, id, indeterminate, required, size, value, defaultChecked, autoFocus, tabIndex, name, readOnly, centerRipple, disableTouchRipple, focusRipple, disableFocusRipple, edge
```

### driverComponent mui.Chip
A compact element that represents an input, an attribute or an action.

#### Facts
Group: Data display. Children: slots. Slots: avatar, deleteIcon, icon.
Event click.
Event delete.

#### Fields
- clickable?: boolean — If `true`, the chip will appear clickable, and will raise when pressed,…
- color?: enum default|success|info|warning|error|primary|secondary = "default" — The color of the component.
- disabled?: boolean = false — If `true`, the component is disabled.
- label?: string — The content of the component.
- size?: enum small|medium = "medium" — The size of the component.
- skipFocusWhenDisabled?: boolean = false — If `true`, allows the disabled chip to escape focus.
- tabIndex?: integer — The position of the element in the keyboard focus order.
- variant?: enum outlined|filled = "filled" — The variant to use.

#### What it compiles into
##### driver.mui.Chip (the mui component mui.Chip)
TypeScript / react:
```
import { Chip as MuiChip } from '@mui/material';
placed as the JSX element MuiChip; its props, event callbacks and slots are attributes
children: slots
slots: avatar, deleteIcon, icon
events: click, delete
props: clickable, color, disabled, label, size, skipFocusWhenDisabled, tabIndex, variant
```

### driverComponent mui.CircularProgress
A circular indicator of progress or of a pending wait.

#### Facts
Group: Feedback. Children: none. Slots: none.

#### Fields
- color?: enum inherit|success|info|warning|error|primary|secondary = "primary" — The color of the component.
- disableShrink?: boolean = false — If `true`, the shrink animation is disabled.
- enableTrackSlot?: boolean = false — If `true`, a track circle slot is mounted to show a subtle background f…
- max?: number = 100 — The maximum value for the progress indicator for the determinate varian…
- min?: number = 0 — The minimum value for the progress indicator for the determinate varian…
- size?: string = "40" — The size of the component.
- thickness?: number = 3.6 — The thickness of the circle.
- value?: number — The value of the progress indicator for the determinate variant.
- variant?: enum indeterminate|determinate = "indeterminate" — The variant to use.

#### What it compiles into
##### driver.mui.CircularProgress (the mui component mui.CircularProgress)
TypeScript / react:
```
import { CircularProgress as MuiCircularProgress } from '@mui/material';
placed as the JSX element MuiCircularProgress; its props, event callbacks and slots are attributes
children: none
slots: none
events: none
props: color, disableShrink, enableTrackSlot, max, min, size, thickness, value, variant
```

### driverComponent mui.Collapse
A transition that expands its content from a collapsed height or width as it comes in.

#### Facts
Group: Layout. Children: multi. Slots: none.
Event enter.
Event entering.
Event entered.
Event exit.
Event exiting.
Event exited.

#### Fields
- in?: boolean — If `true`, the component will transition in.
- orientation?: enum horizontal|vertical = "vertical" — The transition orientation.
- collapsedSize?: string = "0px" — The width (horizontal) or height (vertical) of the container when colla…
- appear?: boolean = false — Perform the enter transition when it first mounts if `in` is also `true…
- enter?: boolean = true — If `false`, the enter transition is skipped.
- exit?: boolean = true — If `false`, the exit transition is skipped.
- mountOnEnter?: boolean = false — If `true`, the content is mounted the first time the component transiti…
- unmountOnExit?: boolean = false — If `true`, the content is unmounted once the component has transitioned…
- timeout?: string — The duration for the transition, in milliseconds, or 'auto' to calculat…
- easing?: string — The transition timing function, a CSS easing such as `ease-in-out`. One…
- disablePrefersReducedMotion?: boolean = false — If `true`, the transition ignores the reduced motion setting and keeps …

#### What it compiles into
##### driver.mui.Collapse (the mui component mui.Collapse)
TypeScript / react:
```
import { Collapse as MuiCollapse } from '@mui/material';
placed as the JSX element MuiCollapse; its props, event callbacks and slots are attributes
children: multi
slots: none
events: enter, entering, entered, exit, exiting, exited
props: in, orientation, collapsedSize, appear, enter, exit, mountOnEnter, unmountOnExit, timeout, easing, disablePrefersReducedMotion
```
##### driver.mui (mui.Collapse (showroomCollapse) (dsl-screen-kit-web))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-web.yaml at Showroom.tree.children.1.children.1:
```yaml
id: showroomCollapse
element: driver
driver: mui
ref: mui.Collapse
props:
  in: ${state.shown}
  orientation: '"vertical"'
  collapsedSize: '"0px"'
  timeout: '"auto"'
  unmountOnExit: 'false'
children:
  - id: showroomCollapseText
    element: Text
    props:
      text: '"Delivery is free over USD 50"'
slots: {}
events:
  enter:
    assign:
      - path: phase
        value: '"enter"'
    routes: []
  entering:
    assign:
      - path: phase
        value: '"entering"'
    routes: []
  entered:
    assign:
      - path: phase
        value: '"entered"'
    routes: []
  exit:
    assign:
      - path: phase
        value: '"exit"'
    routes: []
  exiting:
    assign:
      - path: phase
        value: '"exiting"'
    routes: []
  exited:
    assign:
      - path: phase
        value: '"exited"'
    routes: []
```

### driverComponent mui.Container
A horizontally centered container with a maximum width.

#### Facts
Group: Layout. Children: multi. Slots: none.

#### Fields
- disableGutters?: boolean = false — If `true`, the left and right padding is removed.
- fixed?: boolean = false — Set the max-width to match the min-width of the current breakpoint.
- maxWidth?: enum xs|sm|md|lg|xl|false = "lg" — Determine the max-width of the container. The members 'true' and 'false…

#### What it compiles into
##### driver.mui.Container (the mui component mui.Container)
TypeScript / react:
```
import { Container as MuiContainer } from '@mui/material';
placed as the JSX element MuiContainer; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: disableGutters, fixed, maxWidth
```

### driverComponent mui.Dialog
A modal window that asks the user for a decision or shows critical information.

#### Facts
Group: Feedback. Children: multi. Slots: none.
Event close.
Event transitionEnter.
Event transitionExited.

#### Fields
- aria-describedby?: string — The id(s) of the element(s) that describe the dialog.
- aria-labelledby?: string — The id(s) of the element(s) that label the dialog.
- aria-modal?: boolean = true — Informs assistive technologies that the element is modal.
- fullScreen?: boolean = false — If `true`, the dialog is full-screen.
- fullWidth?: boolean = false — If `true`, the dialog stretches to `maxWidth`.
- maxWidth?: enum xs|sm|md|lg|xl|false = "sm" — Determine the max-width of the dialog. The members 'true' and 'false' s…
- open: boolean — If `true`, the component is shown.
- role?: enum dialog|alertdialog = "dialog" — The ARIA role for the dialog element.
- scroll?: enum body|paper = "paper" — Determine the container for scrolling the dialog.
- transitionDuration?: integer — The duration for the transition, in milliseconds.
- disablePortal?: boolean = false — The `children` will be under the DOM hierarchy of the parent component.
- keepMounted?: boolean = false — Always keep the children in the DOM.
- closeAfterTransition?: boolean = false — When set to true the Modal waits until a nested Transition is completed…
- disableAutoFocus?: boolean = false — If `true`, the modal will not automatically shift focus to itself when …
- disableEnforceFocus?: boolean = false — If `true`, the modal will not prevent focus from leaving the modal whil…
- disableRestoreFocus?: boolean = false — If `true`, the modal will not restore focus to previously focused eleme…
- disableScrollLock?: boolean = false — Disable the scroll lock behavior.
- hideBackdrop?: boolean = false — If `true`, the backdrop is not rendered.

#### What it compiles into
##### driver.mui.Dialog (the mui component mui.Dialog)
TypeScript / react:
```
import { Dialog as MuiDialog } from '@mui/material';
placed as the JSX element MuiDialog; its props, event callbacks and slots are attributes
children: multi
slots: none
events: close(reason), transitionEnter, transitionExited
props: aria-describedby, aria-labelledby, aria-modal, fullScreen, fullWidth, maxWidth, open, role, scroll, transitionDuration, disablePortal, keepMounted, closeAfterTransition, disableAutoFocus, disableEnforceFocus, disableRestoreFocus, disableScrollLock, hideBackdrop
```

### driverComponent mui.DialogActions
The row of actions at the bottom of a dialog.

#### Facts
Group: Feedback. Children: multi. Slots: none.

#### Fields
- disableSpacing?: boolean = false — If `true`, the actions do not have additional margin.

#### What it compiles into
##### driver.mui.DialogActions (the mui component mui.DialogActions)
TypeScript / react:
```
import { DialogActions as MuiDialogActions } from '@mui/material';
placed as the JSX element MuiDialogActions; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: disableSpacing
```

### driverComponent mui.DialogContent
The scrollable content area of a dialog.

#### Facts
Group: Feedback. Children: multi. Slots: none.

#### Fields
- dividers?: boolean = false — Display the top and bottom dividers.

#### What it compiles into
##### driver.mui.DialogContent (the mui component mui.DialogContent)
TypeScript / react:
```
import { DialogContent as MuiDialogContent } from '@mui/material';
placed as the JSX element MuiDialogContent; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: dividers
```

### driverComponent mui.DialogContentText
The body text of a dialog.

#### Facts
Group: Feedback. Children: multi. Slots: none.

#### Fields
- variant?: enum button|caption|h1|h2|h3|h4|h5|h6|inherit|subtitle1|subtitle2|body1|body2|overline = "body1" — Applies the theme typography styles.
- color?: string — The color of the component. One of 'success', 'info', 'warning', 'error…
- align?: enum left|right|center|inherit|justify = "inherit" — Set the text-align on the component.
- gutterBottom?: boolean = false — If `true`, the text will have a bottom margin.
- noWrap?: boolean = false — If `true`, the text will not wrap, but instead will truncate with a tex…
- variantMapping?: object = {"h1":"h1","h2":"h2","h3":"h3","h4":"h4","h5":"h5","h6":"h6","subtitle1":"h6","subtitle2":"h6","body1":"p","body2":"p","inherit":"p"} — The component maps the variant prop to a range of different HTML elemen…

#### What it compiles into
##### driver.mui.DialogContentText (the mui component mui.DialogContentText)
TypeScript / react:
```
import { DialogContentText as MuiDialogContentText } from '@mui/material';
placed as the JSX element MuiDialogContentText; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: variant, color, align, gutterBottom, noWrap, variantMapping
```

### driverComponent mui.DialogTitle
The title of a dialog.

#### Facts
Group: Feedback. Children: multi. Slots: none.

#### Fields
The same, word for word, as under "driverComponent mui.DialogContentText" above.

#### What it compiles into
##### driver.mui.DialogTitle (the mui component mui.DialogTitle)
TypeScript / react:
```
import { DialogTitle as MuiDialogTitle } from '@mui/material';
placed as the JSX element MuiDialogTitle; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: variant, color, align, gutterBottom, noWrap, variantMapping
```

### driverComponent mui.Divider
A thin line that separates content in lists and layouts.

#### Facts
Group: Data display. Children: multi. Slots: none.

#### Fields
- absolute?: boolean = false — Absolutely position the element.
- flexItem?: boolean = false — If `true`, a vertical divider will have the correct height when used in…
- orientation?: enum horizontal|vertical = "horizontal" — The component orientation.
- textAlign?: enum left|right|center = "center" — The text alignment.
- variant?: enum inset|middle|fullWidth = "fullWidth" — The variant to use.

#### What it compiles into
##### driver.mui.Divider (the mui component mui.Divider)
TypeScript / react:
```
import { Divider as MuiDivider } from '@mui/material';
placed as the JSX element MuiDivider; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: absolute, flexItem, orientation, textAlign, variant
```
##### driver.mui (mui.Divider (muiDivider) (dsl-screen-kit-web))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
The same, word for word, as under "element driver" above.

### driverComponent mui.Drawer
A panel that slides in from an edge of the screen.

#### Facts
Group: Navigation. Children: multi. Slots: none.
Event close.
Event transitionEnter.
Event transitionExited.

#### Fields
- anchor?: enum bottom|left|right|top = "left" — Side from which the drawer will appear.
- elevation?: integer = 16 — The elevation of the drawer.
- open?: boolean = false — If `true`, the component is shown.
- transitionDuration?: integer — The duration for the transition, in milliseconds.
- variant?: enum permanent|persistent|temporary = "temporary" — The variant to use.
- disablePortal?: boolean = false — The `children` will be under the DOM hierarchy of the parent component.
- keepMounted?: boolean = false — Always keep the children in the DOM.
- closeAfterTransition?: boolean = false — When set to true the Modal waits until a nested Transition is completed…
- disableAutoFocus?: boolean = false — If `true`, the modal will not automatically shift focus to itself when …
- disableEnforceFocus?: boolean = false — If `true`, the modal will not prevent focus from leaving the modal whil…
- disableRestoreFocus?: boolean = false — If `true`, the modal will not restore focus to previously focused eleme…
- disableScrollLock?: boolean = false — Disable the scroll lock behavior.
- hideBackdrop?: boolean = false — If `true`, the backdrop is not rendered.

#### What it compiles into
##### driver.mui.Drawer (the mui component mui.Drawer)
TypeScript / react:
```
import { Drawer as MuiDrawer } from '@mui/material';
placed as the JSX element MuiDrawer; its props, event callbacks and slots are attributes
children: multi
slots: none
events: close(reason), transitionEnter, transitionExited
props: anchor, elevation, open, transitionDuration, variant, disablePortal, keepMounted, closeAfterTransition, disableAutoFocus, disableEnforceFocus, disableRestoreFocus, disableScrollLock, hideBackdrop
```

### driverComponent mui.Fab
A floating action button for the primary action of a screen.

#### Facts
Group: Inputs. Children: multi. Slots: none.
Event click.
Event focusVisible.

#### Fields
- color?: enum inherit|default|success|info|warning|error|primary|secondary = "default" — The color of the component.
- disabled?: boolean = false — If `true`, the component is disabled.
- disableFocusRipple?: boolean = false — If `true`, the keyboard focus ripple is disabled.
- disableRipple?: boolean — If `true`, the ripple effect is disabled.
- href?: string — The URL to link to when the button is clicked.
- size?: enum small|large|medium = "large" — The size of the component.
- variant?: enum circular|extended = "circular" — The variant to use.
- tabIndex?: integer = 0 — The position of the element in the keyboard focus order.
- type?: string = "button" — The HTML `type` attribute applied to `button` and `a` elements.
- centerRipple?: boolean = false — If `true`, the ripples are centered.
- disableTouchRipple?: boolean = false — If `true`, the touch ripple effect is disabled.
- focusRipple?: boolean = false — If `true`, the base button will have a keyboard focus ripple.

#### What it compiles into
##### driver.mui.Fab (the mui component mui.Fab)
TypeScript / react:
```
import { Fab as MuiFab } from '@mui/material';
placed as the JSX element MuiFab; its props, event callbacks and slots are attributes
children: multi
slots: none
events: click, focusVisible
props: color, disabled, disableFocusRipple, disableRipple, href, size, variant, tabIndex, type, centerRipple, disableTouchRipple, focusRipple
```

### driverComponent mui.Fade
A transition that fades its one child in and out.

#### Facts
Group: Layout. Children: single. Slots: none.
Event enter.
Event entering.
Event entered.
Event exit.
Event exiting.
Event exited.

#### Fields
- in?: boolean — If `true`, the component will transition in.
- appear?: boolean = true — Perform the enter transition when it first mounts if `in` is also `true…
- enter?: boolean = true — If `false`, the enter transition is skipped.
- exit?: boolean = true — If `false`, the exit transition is skipped.
- mountOnEnter?: boolean = false — If `true`, the content is mounted the first time the component transiti…
- unmountOnExit?: boolean = false — If `true`, the content is unmounted once the component has transitioned…
- timeout?: integer — The duration for the transition, in milliseconds.
- easing?: string — The transition timing function, a CSS easing such as `ease-in-out`. One…
- disablePrefersReducedMotion?: boolean = false — If `true`, the transition ignores the reduced motion setting and keeps …

#### What it compiles into
##### driver.mui.Fade (the mui component mui.Fade)
TypeScript / react:
```
import { Fade as MuiFade } from '@mui/material';
placed as the JSX element MuiFade; its props, event callbacks and slots are attributes
children: single
slots: none
events: enter, entering, entered, exit, exiting, exited
props: in, appear, enter, exit, mountOnEnter, unmountOnExit, timeout, easing, disablePrefersReducedMotion
```
##### driver.mui (mui.Fade (showroomFade) (dsl-screen-kit-web))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-web.yaml at Showroom.tree.children.1.children.2:
```yaml
id: showroomFade
element: driver
driver: mui
ref: mui.Fade
props:
  in: ${state.shown}
  timeout: '300'
  easing: '"ease-in-out"'
children:
  - id: showroomFadeText
    element: Text
    props:
      text: '"Fades in"'
slots: {}
events:
  enter:
    assign:
      - path: phase
        value: '"enter"'
    routes: []
  entering:
    assign:
      - path: phase
        value: '"entering"'
    routes: []
  entered:
    assign:
      - path: phase
        value: '"entered"'
    routes: []
  exit:
    assign:
      - path: phase
        value: '"exit"'
    routes: []
  exiting:
    assign:
      - path: phase
        value: '"exiting"'
    routes: []
  exited:
    assign:
      - path: phase
        value: '"exited"'
    routes: []
```

### driverComponent mui.FilledInput
A text input drawn on a filled container with an underline, without a label of its own.

#### Facts
Group: Inputs. Children: none. Slots: endAdornment, startAdornment.
Event blur.
Event change.
Event focus.
Event invalid.
Event keyDown.
Event keyUp.

#### Fields
- value?: string — The `input` value.
- color?: enum primary|secondary|error|info|success|warning — The color of the component.
- margin?: enum none|dense — If `dense`, will adjust vertical spacing.
- disabled?: boolean — If `true`, the component is disabled.
- defaultValue?: string — The default value.
- autoFocus?: boolean — If `true`, the `input` element is focused during the first mount.
- id?: string — The id of the `input` element.
- aria-describedby?: string — Identifies the element (or elements) that describes the object.
- aria-label?: string — The accessible name of the element.
- name?: string — Name attribute of the `input` element.
- type?: string = "text" — Type of the `input` element.
- autoComplete?: string — This prop helps users to fill forms faster, especially on mobile device…
- placeholder?: string — The short hint displayed in the `input` before the user enters a value.
- readOnly?: boolean — It prevents the user from changing the value of the field (not from int…
- required?: boolean — If `true`, the `input` element is required.
- size?: enum small|medium — The size of the component.
- rows?: integer — Number of rows to display when multiline option is set to true.
- error?: boolean — If `true`, the `input` will indicate an error.
- fullWidth?: boolean = false — If `true`, the `input` will take up the full width of its container.
- multiline?: boolean = false — If `true`, a TextareaAutosize element is rendered.
- maxRows?: integer — Maximum number of rows to display when multiline option is set to true.
- minRows?: integer — Minimum number of rows to display when multiline option is set to true.
- disableUnderline?: boolean = false — If `true`, the `input` will not have an underline.
- hiddenLabel?: boolean = false — If `true`, the label is hidden, which increases the density of the inpu…

#### What it compiles into
##### driver.mui.FilledInput (the mui component mui.FilledInput)
TypeScript / react:
```
import { FilledInput as MuiFilledInput } from '@mui/material';
placed as the JSX element MuiFilledInput; its props, event callbacks and slots are attributes
children: none
slots: endAdornment, startAdornment
events: blur, change(value), focus, invalid, keyDown, keyUp
props: value, color, margin, disabled, defaultValue, autoFocus, id, aria-describedby, aria-label, name, type, autoComplete, placeholder, readOnly, required, size, rows, error, fullWidth, multiline, maxRows, minRows, disableUnderline, hiddenLabel
```
##### driver.mui (mui.FilledInput (showroomFilled) (dsl-screen-kit-web))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-web.yaml at Showroom.tree.children.1.children.6:
```yaml
id: showroomFilled
element: driver
driver: mui
ref: mui.FilledInput
props:
  value: ${state.note}
  placeholder: '"A filled note"'
  disableUnderline: 'false'
  hiddenLabel: 'true'
children: []
slots:
  startAdornment:
    id: showroomFilledAt
    element: driver
    driver: mui
    ref: mui.InputAdornment
    props:
      position: '"start"'
    children:
      - id: showroomFilledAtText
        element: Text
        props:
          text: '"@"'
    slots: {}
events:
  change:
    assign:
      - path: note
        value: ${event.value}
    routes: []
  blur:
    assign:
      - path: phase
        value: '"blur"'
    routes: []
  focus:
    assign:
      - path: phase
        value: '"focus"'
    routes: []
  invalid:
    assign:
      - path: phase
        value: '"invalid"'
    routes: []
  keyDown:
    assign:
      - path: phase
# ... the rest of this piece is cut
```

### driverComponent mui.FormControl
The wrapper that gives a label, an input and a helper text one shared state.

#### Facts
Group: Inputs. Children: multi. Slots: none.

#### Fields
- color?: enum success|info|warning|error|primary|secondary = "primary" — The color of the component.
- disabled?: boolean = false — If `true`, the label, input and helper text should be displayed in a di…
- error?: boolean = false — If `true`, the label is displayed in an error state.
- fullWidth?: boolean = false — If `true`, the component will take up the full width of its container.
- focused?: boolean — If `true`, the component is displayed in focused state.
- hiddenLabel?: boolean = false — If `true`, the label is hidden.
- margin?: enum none|dense|normal = "none" — If `dense` or `normal`, will adjust vertical spacing of this and contai…
- required?: boolean = false — If `true`, the label will indicate that the `input` is required.
- size?: enum small|medium = "medium" — The size of the component.
- variant?: enum outlined|filled|standard = "outlined" — The variant to use.

#### What it compiles into
##### driver.mui.FormControl (the mui component mui.FormControl)
TypeScript / react:
```
import { FormControl as MuiFormControl } from '@mui/material';
placed as the JSX element MuiFormControl; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: color, disabled, error, fullWidth, focused, hiddenLabel, margin, required, size, variant
```

### driverComponent mui.FormControlLabel
A label placed beside a checkbox, radio or switch control.

#### Facts
Group: Inputs. Children: slots. Slots: control.
Event change.

#### Fields
- checked?: boolean — If `true`, the component appears selected.
- disabled?: boolean — If `true`, the control is disabled.
- disableTypography?: boolean — If `true`, the label is rendered as it is passed without an additional …
- label: string — A text or an element to be used in an enclosing label element.
- labelPlacement?: enum bottom|top|start|end = "end" — The position of the label.
- name?: string — The name of the input element.
- required?: boolean — If `true`, the label will indicate that the `input` is required.
- value?: string — The value of the component.

#### What it compiles into
##### driver.mui.FormControlLabel (the mui component mui.FormControlLabel)
TypeScript / react:
```
import { FormControlLabel as MuiFormControlLabel } from '@mui/material';
placed as the JSX element MuiFormControlLabel; its props, event callbacks and slots are attributes
children: slots
slots: control
events: change(value)
props: checked, disabled, disableTypography, label, labelPlacement, name, required, value
```

### driverComponent mui.FormGroup
A group of selection controls laid out together.

#### Facts
Group: Inputs. Children: multi. Slots: none.

#### Fields
- row?: boolean = false — Display group of elements in a compact row.

#### What it compiles into
##### driver.mui.FormGroup (the mui component mui.FormGroup)
TypeScript / react:
```
import { FormGroup as MuiFormGroup } from '@mui/material';
placed as the JSX element MuiFormGroup; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: row
```

### driverComponent mui.FormHelperText
The helper or error text under a form input.

#### Facts
Group: Inputs. Children: multi. Slots: none.

#### Fields
- disabled?: boolean — If `true`, the helper text should be displayed in a disabled state.
- error?: boolean — If `true`, helper text should be displayed in an error state.
- filled?: boolean — If `true`, the helper text should use filled classes key.
- focused?: boolean — If `true`, the helper text should use focused classes key.
- margin?: enum dense — If `dense`, will adjust vertical spacing.
- required?: boolean — If `true`, the helper text should use required classes key.
- variant?: enum outlined|filled|standard — The variant to use.

#### What it compiles into
##### driver.mui.FormHelperText (the mui component mui.FormHelperText)
TypeScript / react:
```
import { FormHelperText as MuiFormHelperText } from '@mui/material';
placed as the JSX element MuiFormHelperText; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: disabled, error, filled, focused, margin, required, variant
```

### driverComponent mui.FormLabel
The label of a group of form controls.

#### Facts
Group: Inputs. Children: multi. Slots: none.

#### Fields
- disabled?: boolean — If `true`, the label should be displayed in a disabled state.
- error?: boolean — If `true`, the label is displayed in an error state.
- filled?: boolean — If `true`, the label should use filled classes key.
- focused?: boolean — If `true`, the input of this label is focused (used by `FormGroup` comp…
- required?: boolean — If `true`, the label will indicate that the `input` is required.

#### What it compiles into
##### driver.mui.FormLabel (the mui component mui.FormLabel)
TypeScript / react:
```
import { FormLabel as MuiFormLabel } from '@mui/material';
placed as the JSX element MuiFormLabel; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: disabled, error, filled, focused, required
```

### driverComponent mui.Grid
A responsive twelve-column grid container or item.

#### Facts
Group: Layout. Children: multi. Slots: none.

#### Fields
- columns?: integer = 12 — The number of columns.
- columnSpacing?: string — Defines the horizontal space between the type `item` components. One of…
- container?: boolean = false — If `true`, the component will have the flex *container* behavior.
- direction?: enum row|row-reverse|column|column-reverse = "row" — Defines the `flex-direction` style property for the container.
- offset?: string — Defines the offset value for the type `item` components. One of 'auto',…
- rowSpacing?: string — Defines the vertical space between the type `item` components. One of a…
- size?: string — Defines the size of the the type `item` components. One of 'auto', 'gro…
- spacing?: string = "0" — Defines the space between the type `item` components. One of a number, …
- wrap?: enum wrap|nowrap|wrap-reverse = "wrap" — Defines the `flex-wrap` style property.

#### What it compiles into
##### driver.mui.Grid (the mui component mui.Grid)
TypeScript / react:
```
import { Grid as MuiGrid } from '@mui/material';
placed as the JSX element MuiGrid; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: columns, columnSpacing, container, direction, offset, rowSpacing, size, spacing, wrap
```

### driverComponent mui.Grow
A transition that grows its one child out from its center while fading it in.

#### Facts
Group: Layout. Children: single. Slots: none.
Event enter.
Event entering.
Event entered.
Event exit.
Event exiting.
Event exited.

#### Fields
- in?: boolean — If `true`, the component will transition in.
- appear?: boolean = true — Perform the enter transition when it first mounts if `in` is also `true…
- enter?: boolean = true — If `false`, the enter transition is skipped.
- exit?: boolean = true — If `false`, the exit transition is skipped.
- mountOnEnter?: boolean = false — If `true`, the content is mounted the first time the component transiti…
- unmountOnExit?: boolean = false — If `true`, the content is unmounted once the component has transitioned…
- timeout?: string = "auto" — The duration for the transition, in milliseconds, or 'auto' to calculat…
- easing?: string — The transition timing function, a CSS easing such as `ease-in-out`. One…
- disablePrefersReducedMotion?: boolean = false — If `true`, the transition ignores the reduced motion setting and keeps …

#### What it compiles into
##### driver.mui.Grow (the mui component mui.Grow)
TypeScript / react:
```
import { Grow as MuiGrow } from '@mui/material';
placed as the JSX element MuiGrow; its props, event callbacks and slots are attributes
children: single
slots: none
events: enter, entering, entered, exit, exiting, exited
props: in, appear, enter, exit, mountOnEnter, unmountOnExit, timeout, easing, disablePrefersReducedMotion
```
##### driver.mui (mui.Grow (showroomGrow) (dsl-screen-kit-web))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-web.yaml at Showroom.tree.children.1.children.3:
```yaml
id: showroomGrow
element: driver
driver: mui
ref: mui.Grow
props:
  in: ${state.shown}
  timeout: '"auto"'
  appear: 'true'
children:
  - id: showroomGrowText
    element: Text
    props:
      text: '"Grows in"'
slots: {}
events:
  enter:
    assign:
      - path: phase
        value: '"enter"'
    routes: []
  entering:
    assign:
      - path: phase
        value: '"entering"'
    routes: []
  entered:
    assign:
      - path: phase
        value: '"entered"'
    routes: []
  exit:
    assign:
      - path: phase
        value: '"exit"'
    routes: []
  exiting:
    assign:
      - path: phase
        value: '"exiting"'
    routes: []
  exited:
    assign:
      - path: phase
        value: '"exited"'
    routes: []
```

### driverComponent mui.Icon
An icon of the Material Icons font, named by its ligature.

#### Facts
Group: Data display. Children: multi. Slots: none.

#### Fields
- baseClassName?: string = "material-icons" — The base class applied to the icon.
- color?: enum disabled|inherit|action|success|info|warning|error|primary|secondary = "inherit" — The color of the component.
- fontSize?: enum small|inherit|large|medium = "medium" — The fontSize applied to the icon.

#### What it compiles into
##### driver.mui.Icon (the mui component mui.Icon)
TypeScript / react:
```
import { Icon as MuiIcon } from '@mui/material';
placed as the JSX element MuiIcon; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: baseClassName, color, fontSize
```

### driverComponent mui.IconButton
A button that shows only an icon.

#### Facts
Group: Inputs. Children: multi. Slots: loadingIndicator.
Event click.
Event focusVisible.

#### Fields
- color?: enum inherit|default|success|info|warning|error|primary|secondary = "default" — The color of the component.
- disabled?: boolean = false — If `true`, the component is disabled.
- disableFocusRipple?: boolean = false — If `true`, the keyboard focus ripple is disabled.
- edge?: enum start|end|false = "false" — If given, uses a negative margin to counteract the padding on one side …
- loading?: boolean = null — If `true`, the loading indicator is visible and the button is disabled.
- size?: enum small|large|medium = "medium" — The size of the component.
- tabIndex?: integer = 0 — The position of the element in the keyboard focus order.
- type?: string = "button" — The HTML `type` attribute applied to `button` and `a` elements.
- centerRipple?: boolean = false — If `true`, the ripples are centered.
- disableRipple?: boolean = false — If `true`, the ripple effect is disabled.
- disableTouchRipple?: boolean = false — If `true`, the touch ripple effect is disabled.
- focusRipple?: boolean = false — If `true`, the base button will have a keyboard focus ripple.

#### What it compiles into
##### driver.mui.IconButton (the mui component mui.IconButton)
TypeScript / react:
```
import { IconButton as MuiIconButton } from '@mui/material';
placed as the JSX element MuiIconButton; its props, event callbacks and slots are attributes
children: multi
slots: loadingIndicator
events: click, focusVisible
props: color, disabled, disableFocusRipple, edge, loading, size, tabIndex, type, centerRipple, disableRipple, disableTouchRipple, focusRipple
```

### driverComponent mui.ImageList
A grid of images.

#### Facts
Group: Layout. Children: multi. Slots: none.

#### Fields
- cols?: integer = 2 — Number of columns.
- gap?: integer = 4 — The gap between items in px.
- rowHeight?: string = "auto" — The height of one row in px. One of 'auto', a number, or any value as t…
- variant?: enum standard|masonry|quilted|woven = "standard" — The variant to use.

#### What it compiles into
##### driver.mui.ImageList (the mui component mui.ImageList)
TypeScript / react:
```
import { ImageList as MuiImageList } from '@mui/material';
placed as the JSX element MuiImageList; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: cols, gap, rowHeight, variant
```

### driverComponent mui.ImageListItem
One image of an image list.

#### Facts
Group: Layout. Children: multi. Slots: none.

#### Fields
- cols?: integer = 1 — Width of the item in number of grid columns.
- rows?: integer = 1 — Height of the item in number of grid rows.

#### What it compiles into
##### driver.mui.ImageListItem (the mui component mui.ImageListItem)
TypeScript / react:
```
import { ImageListItem as MuiImageListItem } from '@mui/material';
placed as the JSX element MuiImageListItem; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: cols, rows
```

### driverComponent mui.ImageListItemBar
The title bar over or under an image list item.

#### Facts
Group: Layout. Children: slots. Slots: actionIcon, subtitle.

#### Fields
- actionPosition?: enum left|right = "right" — Position of secondary action IconButton.
- position?: enum bottom|top|below = "bottom" — Position of the title bar.
- title?: string — Title to be displayed.

#### What it compiles into
##### driver.mui.ImageListItemBar (the mui component mui.ImageListItemBar)
TypeScript / react:
```
import { ImageListItemBar as MuiImageListItemBar } from '@mui/material';
placed as the JSX element MuiImageListItemBar; its props, event callbacks and slots are attributes
children: slots
slots: actionIcon, subtitle
events: none
props: actionPosition, position, title
```

### driverComponent mui.Input
A text input drawn with an underline, without a label of its own.

#### Facts
Group: Inputs. Children: none. Slots: endAdornment, startAdornment.
Event blur.
Event change.
Event focus.
Event invalid.
Event keyDown.
Event keyUp.

#### Fields
- value?: string — The `input` value.
- color?: enum primary|secondary|error|info|success|warning — The color of the component.
- margin?: enum none|dense — If `dense`, will adjust vertical spacing.
- disabled?: boolean — If `true`, the component is disabled.
- defaultValue?: string — The default value.
- autoFocus?: boolean — If `true`, the `input` element is focused during the first mount.
- id?: string — The id of the `input` element.
- aria-describedby?: string — Identifies the element (or elements) that describes the object.
- aria-label?: string — The accessible name of the element.
- name?: string — Name attribute of the `input` element.
- type?: string = "text" — Type of the `input` element.
- autoComplete?: string — This prop helps users to fill forms faster, especially on mobile device…
- placeholder?: string — The short hint displayed in the `input` before the user enters a value.
- readOnly?: boolean — It prevents the user from changing the value of the field (not from int…
- required?: boolean — If `true`, the `input` element is required.
- size?: enum small|medium — The size of the component.
- rows?: integer — Number of rows to display when multiline option is set to true.
- error?: boolean — If `true`, the `input` will indicate an error.
- fullWidth?: boolean = false — If `true`, the `input` will take up the full width of its container.
- multiline?: boolean = false — If `true`, a TextareaAutosize element is rendered.
- maxRows?: integer — Maximum number of rows to display when multiline option is set to true.
- minRows?: integer — Minimum number of rows to display when multiline option is set to true.
- disableUnderline?: boolean = false — If `true`, the `input` will not have an underline.

#### What it compiles into
##### driver.mui.Input (the mui component mui.Input)
TypeScript / react:
```
import { Input as MuiInput } from '@mui/material';
placed as the JSX element MuiInput; its props, event callbacks and slots are attributes
children: none
slots: endAdornment, startAdornment
events: blur, change(value), focus, invalid, keyDown, keyUp
props: value, color, margin, disabled, defaultValue, autoFocus, id, aria-describedby, aria-label, name, type, autoComplete, placeholder, readOnly, required, size, rows, error, fullWidth, multiline, maxRows, minRows, disableUnderline
```
##### driver.mui (mui.Input (showroomInput) (dsl-screen-kit-web))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-web.yaml at Showroom.tree.children.1.children.7:
```yaml
id: showroomInput
element: driver
driver: mui
ref: mui.Input
props:
  value: ${state.note}
  placeholder: '"An underlined note"'
  fullWidth: 'true'
children: []
slots:
  endAdornment:
    id: showroomInputUnit
    element: driver
    driver: mui
    ref: mui.InputAdornment
    props:
      position: '"end"'
    children:
      - id: showroomInputUnitText
        element: Text
        props:
          text: '"kg"'
    slots: {}
events:
  change:
    assign:
      - path: note
        value: ${event.value}
    routes: []
  blur:
    assign:
      - path: phase
        value: '"blur"'
    routes: []
  focus:
    assign:
      - path: phase
        value: '"focus"'
    routes: []
  invalid:
    assign:
      - path: phase
        value: '"invalid"'
    routes: []
  keyDown:
    assign:
      - path: phase
        value: '"keyDown"'
    routes: []
# ... the rest of this piece is cut
```

### driverComponent mui.InputAdornment
A prefix or suffix, such as a unit or an icon, inside an input.

#### Facts
Group: Inputs. Children: multi. Slots: none.

#### Fields
- disablePointerEvents?: boolean = false — Disable pointer events on the root.
- disableTypography?: boolean = false — If children is a string then disable wrapping in a Typography component.
- position: enum start|end — The position this adornment should appear relative to the `Input`.
- variant?: enum outlined|filled|standard — The variant to use.

#### What it compiles into
##### driver.mui.InputAdornment (the mui component mui.InputAdornment)
TypeScript / react:
```
import { InputAdornment as MuiInputAdornment } from '@mui/material';
placed as the JSX element MuiInputAdornment; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: disablePointerEvents, disableTypography, position, variant
```
##### driver.mui (mui.InputAdornment (showroomFilledAt) (dsl-screen-kit-web))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-web.yaml at Showroom.tree.children.1.children.6.slots.startAdornment:
```yaml
id: showroomFilledAt
element: driver
driver: mui
ref: mui.InputAdornment
props:
  position: '"start"'
children:
  - id: showroomFilledAtText
    element: Text
    props:
      text: '"@"'
slots: {}
```

### driverComponent mui.InputBase
The unstyled text input every MUI text input is built on.

#### Facts
Group: Inputs. Children: none. Slots: endAdornment, startAdornment.
Event blur.
Event change.
Event focus.
Event invalid.
Event keyDown.
Event keyUp.

#### Fields
- value?: string — The `input` value.
- color?: enum primary|secondary|error|info|success|warning — The color of the component.
- margin?: enum none|dense — If `dense`, will adjust vertical spacing.
- disabled?: boolean — If `true`, the component is disabled.
- defaultValue?: string — The default value.
- autoFocus?: boolean — If `true`, the `input` element is focused during the first mount.
- id?: string — The id of the `input` element.
- aria-describedby?: string — Identifies the element (or elements) that describes the object.
- aria-label?: string — The accessible name of the element.
- name?: string — Name attribute of the `input` element.
- type?: string = "text" — Type of the `input` element.
- autoComplete?: string — This prop helps users to fill forms faster, especially on mobile device…
- placeholder?: string — The short hint displayed in the `input` before the user enters a value.
- readOnly?: boolean — It prevents the user from changing the value of the field (not from int…
- required?: boolean — If `true`, the `input` element is required.
- size?: enum small|medium — The size of the component.
- rows?: integer — Number of rows to display when multiline option is set to true.
- error?: boolean — If `true`, the `input` will indicate an error.
- fullWidth?: boolean = false — If `true`, the `input` will take up the full width of its container.
- multiline?: boolean = false — If `true`, a TextareaAutosize element is rendered.
- maxRows?: integer — Maximum number of rows to display when multiline option is set to true.
- minRows?: integer — Minimum number of rows to display when multiline option is set to true.

#### What it compiles into
##### driver.mui.InputBase (the mui component mui.InputBase)
TypeScript / react:
```
import { InputBase as MuiInputBase } from '@mui/material';
placed as the JSX element MuiInputBase; its props, event callbacks and slots are attributes
children: none
slots: endAdornment, startAdornment
events: blur, change(value), focus, invalid, keyDown, keyUp
props: value, color, margin, disabled, defaultValue, autoFocus, id, aria-describedby, aria-label, name, type, autoComplete, placeholder, readOnly, required, size, rows, error, fullWidth, multiline, maxRows, minRows
```
##### driver.mui (mui.InputBase (showroomBase) (dsl-screen-kit-web))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-web.yaml at Showroom.tree.children.1.children.8:
```yaml
id: showroomBase
element: driver
driver: mui
ref: mui.InputBase
props:
  value: ${state.note}
  placeholder: '"A bare note"'
  size: '"small"'
children: []
slots:
  startAdornment:
    id: showroomBaseIcon
    element: driver
    driver: mui
    ref: mui.InputAdornment
    props:
      position: '"start"'
    children:
      - id: showroomBaseIconText
        element: Text
        props:
          text: '"#"'
    slots: {}
events:
  change:
    assign:
      - path: note
        value: ${event.value}
    routes: []
  blur:
    assign:
      - path: phase
        value: '"blur"'
    routes: []
  focus:
    assign:
      - path: phase
        value: '"focus"'
    routes: []
  invalid:
    assign:
      - path: phase
        value: '"invalid"'
    routes: []
  keyDown:
    assign:
      - path: phase
        value: '"keyDown"'
    routes: []
  keyUp:
# ... the rest of this piece is cut
```

### driverComponent mui.InputLabel
The floating label of an input.

#### Facts
Group: Inputs. Children: multi. Slots: none.

#### Fields
- color?: enum success|info|warning|error|primary|secondary — The color of the component.
- disableAnimation?: boolean = false — If `true`, the transition animation is disabled.
- disabled?: boolean — If `true`, the component is disabled.
- error?: boolean — If `true`, the label is displayed in an error state.
- focused?: boolean — If `true`, the `input` of this label is focused.
- margin?: enum dense — If `dense`, will adjust vertical spacing.
- required?: boolean — if `true`, the label will indicate that the `input` is required.
- shrink?: boolean — If `true`, the label is shrunk.
- size?: enum small|medium = "medium" — The size of the component.
- variant?: enum outlined|filled|standard — The variant to use.
- filled?: boolean — If `true`, the label should use filled classes key.

#### What it compiles into
##### driver.mui.InputLabel (the mui component mui.InputLabel)
TypeScript / react:
```
import { InputLabel as MuiInputLabel } from '@mui/material';
placed as the JSX element MuiInputLabel; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: color, disableAnimation, disabled, error, focused, margin, required, shrink, size, variant, filled
```

### driverComponent mui.LinearProgress
A horizontal bar that shows progress or a pending wait.

#### Facts
Group: Feedback. Children: none. Slots: none.

#### Fields
- color?: enum inherit|success|info|warning|error|primary|secondary = "primary" — The color of the component.
- max?: number = 100 — The maximum value for the progress indicator for the determinate and bu…
- min?: number = 0 — The minimum value for the progress indicator for the determinate and bu…
- value?: number — The value of the progress indicator for the determinate and buffer vari…
- valueBuffer?: number — The value for the buffer variant.
- variant?: enum indeterminate|determinate|buffer|query = "indeterminate" — The variant to use.

#### What it compiles into
##### driver.mui.LinearProgress (the mui component mui.LinearProgress)
TypeScript / react:
```
import { LinearProgress as MuiLinearProgress } from '@mui/material';
placed as the JSX element MuiLinearProgress; its props, event callbacks and slots are attributes
children: none
slots: none
events: none
props: color, max, min, value, valueBuffer, variant
```

### driverComponent mui.Link
A text hyperlink styled by the theme typography.

#### Facts
Group: Navigation. Children: multi. Slots: none.
Event click.

#### Fields
- color?: string = "primary" — The color of the link. One of 'inherit', 'success', 'info', 'warning', …
- underline?: enum none|hover|always = "always" — Controls when the link should have an underline.
- variant?: enum button|caption|h1|h2|h3|h4|h5|h6|inherit|subtitle1|subtitle2|body1|body2|overline = "inherit" — Applies the theme typography styles.
- align?: enum left|right|center|inherit|justify = "inherit" — Set the text-align on the component.
- gutterBottom?: boolean = false — If `true`, the text will have a bottom margin.
- noWrap?: boolean = false — If `true`, the text will not wrap, but instead will truncate with a tex…
- variantMapping?: object = {"h1":"h1","h2":"h2","h3":"h3","h4":"h4","h5":"h5","h6":"h6","subtitle1":"h6","subtitle2":"h6","body1":"p","body2":"p","inherit":"p"} — The component maps the variant prop to a range of different HTML elemen…

#### What it compiles into
##### driver.mui.Link (the mui component mui.Link)
TypeScript / react:
```
import { Link as MuiLink } from '@mui/material';
placed as the JSX element MuiLink; its props, event callbacks and slots are attributes
children: multi
slots: none
events: click
props: color, underline, variant, align, gutterBottom, noWrap, variantMapping
```

### driverComponent mui.List
A vertical list of items.

#### Facts
Group: Data display. Children: multi. Slots: none.

#### Fields
- dense?: boolean = false — If `true`, compact vertical padding designed for keyboard and mouse inp…
- disablePadding?: boolean = false — If `true`, vertical padding is removed from the list.
- subheader?: string — The content of the subheader, normally `ListSubheader`.

#### What it compiles into
##### driver.mui.List (the mui component mui.List)
TypeScript / react:
```
import { List as MuiList } from '@mui/material';
placed as the JSX element MuiList; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: dense, disablePadding, subheader
```

### driverComponent mui.ListItem
One row of a list.

#### Facts
Group: Data display. Children: multi. Slots: secondaryAction.

#### Fields
- alignItems?: enum center|flex-start = "center" — Defines the `align-items` style property.
- dense?: boolean = false — If `true`, compact vertical padding designed for keyboard and mouse inp…
- disableGutters?: boolean = false — If `true`, the left and right padding is removed.
- disablePadding?: boolean = false — If `true`, all padding is removed.
- divider?: boolean = false — If `true`, a 1px light border is added to the bottom of the list item.

#### What it compiles into
##### driver.mui.ListItem (the mui component mui.ListItem)
TypeScript / react:
```
import { ListItem as MuiListItem } from '@mui/material';
placed as the JSX element MuiListItem; its props, event callbacks and slots are attributes
children: multi
slots: secondaryAction
events: none
props: alignItems, dense, disableGutters, disablePadding, divider
```

### driverComponent mui.ListItemAvatar
The leading avatar of a list item.

#### Facts
Group: Data display. Children: multi. Slots: none.

#### Fields
(no props)

#### What it compiles into
##### driver.mui.ListItemAvatar (the mui component mui.ListItemAvatar)
TypeScript / react:
```
import { ListItemAvatar as MuiListItemAvatar } from '@mui/material';
placed as the JSX element MuiListItemAvatar; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: none
```

### driverComponent mui.ListItemButton
A clickable row of a list.

#### Facts
Group: Data display. Children: multi. Slots: none.
Event click.
Event focusVisible.

#### Fields
- alignItems?: enum center|flex-start = "center" — Defines the `align-items` style property.
- autoFocus?: boolean = false — If `true`, the list item is focused during the first mount.
- dense?: boolean = false — If `true`, compact vertical padding designed for keyboard and mouse inp…
- disabled?: boolean = false — If `true`, the component is disabled.
- disableGutters?: boolean = false — If `true`, the left and right padding is removed.
- divider?: boolean = false — If `true`, a 1px light border is added to the bottom of the list item.
- selected?: boolean = false — Use to apply selected styling.
- tabIndex?: integer = 0 — The position of the element in the keyboard focus order.
- type?: string = "button" — The HTML `type` attribute applied to `button` and `a` elements.
- centerRipple?: boolean = false — If `true`, the ripples are centered.
- disableRipple?: boolean = false — If `true`, the ripple effect is disabled.
- disableTouchRipple?: boolean = false — If `true`, the touch ripple effect is disabled.
- focusRipple?: boolean = false — If `true`, the base button will have a keyboard focus ripple.

#### What it compiles into
##### driver.mui.ListItemButton (the mui component mui.ListItemButton)
TypeScript / react:
```
import { ListItemButton as MuiListItemButton } from '@mui/material';
placed as the JSX element MuiListItemButton; its props, event callbacks and slots are attributes
children: multi
slots: none
events: click, focusVisible
props: alignItems, autoFocus, dense, disabled, disableGutters, divider, selected, tabIndex, type, centerRipple, disableRipple, disableTouchRipple, focusRipple
```

### driverComponent mui.ListItemIcon
The leading icon of a list item.

#### Facts
Group: Data display. Children: multi. Slots: none.

#### Fields
(no props)

#### What it compiles into
##### driver.mui.ListItemIcon (the mui component mui.ListItemIcon)
TypeScript / react:
```
import { ListItemIcon as MuiListItemIcon } from '@mui/material';
placed as the JSX element MuiListItemIcon; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: none
```

### driverComponent mui.ListItemSecondaryAction
The trailing action of a list item.

#### Facts
Group: Data display. Children: multi. Slots: none.

#### Fields
(no props)

#### What it compiles into
##### driver.mui.ListItemSecondaryAction (the mui component mui.ListItemSecondaryAction)
TypeScript / react:
```
import { ListItemSecondaryAction as MuiListItemSecondaryAction } from '@mui/material';
placed as the JSX element MuiListItemSecondaryAction; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: none
```

### driverComponent mui.ListItemText
The primary and secondary text of a list item.

#### Facts
Group: Data display. Children: multi. Slots: none.

#### Fields
- disableTypography?: boolean = false — If `true`, the children won't be wrapped by a Typography component.
- inset?: boolean = false — If `true`, the children are indented.
- primary?: string — The main content element.
- secondary?: string — The secondary content element.

#### What it compiles into
##### driver.mui.ListItemText (the mui component mui.ListItemText)
TypeScript / react:
```
import { ListItemText as MuiListItemText } from '@mui/material';
placed as the JSX element MuiListItemText; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: disableTypography, inset, primary, secondary
```

### driverComponent mui.ListSubheader
The heading of a section of a list.

#### Facts
Group: Data display. Children: multi. Slots: none.

#### Fields
- color?: enum inherit|default|primary = "default" — The color of the component.
- disableGutters?: boolean = false — If `true`, the List Subheader will not have gutters.
- disableSticky?: boolean = false — If `true`, the List Subheader will not stick to the top during scroll.
- inset?: boolean = false — If `true`, the List Subheader is indented.

#### What it compiles into
##### driver.mui.ListSubheader (the mui component mui.ListSubheader)
TypeScript / react:
```
import { ListSubheader as MuiListSubheader } from '@mui/material';
placed as the JSX element MuiListSubheader; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: color, disableGutters, disableSticky, inset
```

### driverComponent mui.Menu
A temporary list of choices shown in a popover.

#### Facts
Group: Navigation. Children: multi. Slots: none.
Event close.
Event transitionEnter.
Event transitionExited.

#### Fields
- autoFocus?: boolean = true — If `true` (Default) will focus the `[role="menu"]` if no focusable chil…
- disableAutoFocusItem?: boolean = false — When opening the menu will not focus the active item but the `[role="me…
- open: boolean — If `true`, the component is shown.
- transitionDuration?: string = "auto" — The length of the transition in `ms`, or 'auto' One of 'auto', a number…
- variant?: enum menu|selectedMenu = "selectedMenu" — The variant to use.
- elevation?: integer = 8 — The elevation of the popover.
- transformOrigin?: { vertical, horizontal } = {"vertical":"top","horizontal":"left"} — This is the point on the popover which will attach to the anchor's orig…
- disablePortal?: boolean = false — The `children` will be under the DOM hierarchy of the parent component.
- keepMounted?: boolean = false — Always keep the children in the DOM.
- anchorOrigin?: { vertical, horizontal } = {"vertical":"top","horizontal":"left"} — This is the point on the anchor where the popover's `anchorEl` will att…
- closeAfterTransition?: boolean = false — When set to true the Modal waits until a nested Transition is completed…
- disableAutoFocus?: boolean = false — If `true`, the modal will not automatically shift focus to itself when …
- disableEnforceFocus?: boolean = false — If `true`, the modal will not prevent focus from leaving the modal whil…
- disableRestoreFocus?: boolean = false — If `true`, the modal will not restore focus to previously focused eleme…
- disableScrollLock?: boolean = false — Disable the scroll lock behavior.
- hideBackdrop?: boolean = false — If `true`, the backdrop is not rendered.
- anchorPosition?: { top, left } — This is the position that may be used to set the position of the popove…
- anchorReference?: enum none|anchorEl|anchorPosition = "anchorEl" — This determines which anchor prop to refer to when setting the position…
- marginThreshold?: integer = 16 — Specifies how close to the edge of the window the popover can appear.

#### What it compiles into
##### driver.mui.Menu (the mui component mui.Menu)
TypeScript / react:
```
import { Menu as MuiMenu } from '@mui/material';
placed as the JSX element MuiMenu; its props, event callbacks and slots are attributes
children: multi
slots: none
events: close(reason), transitionEnter, transitionExited
props: autoFocus, disableAutoFocusItem, open, transitionDuration, variant, elevation, transformOrigin, disablePortal, keepMounted, anchorOrigin, closeAfterTransition, disableAutoFocus, disableEnforceFocus, disableRestoreFocus, disableScrollLock, hideBackdrop, anchorPosition, anchorReference, marginThreshold
```

### driverComponent mui.MenuItem
One choice of a menu or a select.

#### Facts
Group: Navigation. Children: multi. Slots: none.
Event click.
Event focusVisible.

#### Fields
- autoFocus?: boolean = false — If `true`, the list item is focused during the first mount.
- dense?: boolean = false — If `true`, compact vertical padding designed for keyboard and mouse inp…
- disabled?: boolean = false — If `true`, the component is disabled.
- disableGutters?: boolean = false — If `true`, the left and right padding is removed.
- divider?: boolean = false — If `true`, a 1px light border is added to the bottom of the menu item.
- selected?: boolean = false — If `true`, the component is selected.
- tabIndex?: integer = 0 — The position of the element in the keyboard focus order.
- type?: string = "button" — The HTML `type` attribute applied to `button` and `a` elements.
- value?: string — The value the item stands for: a `Select` reads it from its items to te…
- centerRipple?: boolean = false — If `true`, the ripples are centered.
- disableRipple?: boolean = false — If `true`, the ripple effect is disabled.
- disableTouchRipple?: boolean = false — If `true`, the touch ripple effect is disabled.
- focusRipple?: boolean = false — If `true`, the base button will have a keyboard focus ripple.

#### What it compiles into
##### driver.mui.MenuItem (the mui component mui.MenuItem)
TypeScript / react:
```
import { MenuItem as MuiMenuItem } from '@mui/material';
placed as the JSX element MuiMenuItem; its props, event callbacks and slots are attributes
children: multi
slots: none
events: click, focusVisible
props: autoFocus, dense, disabled, disableGutters, divider, selected, tabIndex, type, value, centerRipple, disableRipple, disableTouchRipple, focusRipple
```
##### driver.mui (mui.MenuItem (showroomSizeSmall) (dsl-screen-kit-web))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-web.yaml at Showroom.tree.children.3.children.0.children.0:
```yaml
id: showroomSizeSmall
element: driver
driver: mui
ref: mui.MenuItem
props:
  value: '"small"'
children:
  - id: showroomSizeSmallText
    element: Text
    props:
      text: '"Small"'
slots: {}
```

### driverComponent mui.MenuList
A keyboard-navigable list of menu items without a popover.

#### Facts
Group: Navigation. Children: multi. Slots: none.

#### Fields
- autoFocus?: boolean = false — If `true`, will focus the `[role="menu"]` container and move into tab o…
- autoFocusItem?: boolean = false — If `true`, will focus the first menuitem if `variant="menu"` or selecte…
- disabledItemsFocusable?: boolean = false — If `true`, will allow focus on disabled items.
- disableListWrap?: boolean = false — If `true`, the menu items will not wrap focus.
- variant?: enum menu|selectedMenu = "selectedMenu" — The variant to use.
- subheader?: string — The content of the subheader, normally `ListSubheader`.
- dense?: boolean = false — If `true`, compact vertical padding designed for keyboard and mouse inp…
- disablePadding?: boolean = false — If `true`, vertical padding is removed from the list.

#### What it compiles into
##### driver.mui.MenuList (the mui component mui.MenuList)
TypeScript / react:
```
import { MenuList as MuiMenuList } from '@mui/material';
placed as the JSX element MuiMenuList; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: autoFocus, autoFocusItem, disabledItemsFocusable, disableListWrap, variant, subheader, dense, disablePadding
```

### driverComponent mui.MobileStepper
A compact stepper with back and next buttons for mobile screens.

#### Facts
Group: Navigation. Children: slots. Slots: backButton, nextButton.

#### Fields
- activeStep?: integer = 0 — Set the active step (zero based index).
- position?: enum bottom|top|static = "bottom" — Set the positioning type.
- steps: integer — The total steps.
- variant?: enum progress|text|dots = "dots" — The variant to use.
- elevation?: integer = 1 — Shadow depth, corresponds to `dp` in the spec.
- square?: boolean = false — If `true`, rounded corners are disabled.

#### What it compiles into
##### driver.mui.MobileStepper (the mui component mui.MobileStepper)
TypeScript / react:
```
import { MobileStepper as MuiMobileStepper } from '@mui/material';
placed as the JSX element MuiMobileStepper; its props, event callbacks and slots are attributes
children: slots
slots: backButton, nextButton
events: none
props: activeStep, position, steps, variant, elevation, square
```

### driverComponent mui.Modal
The layer every MUI dialog, drawer and menu is built on: its one child over a backdrop, holding the focus while it is open.

#### Facts
Group: Feedback. Children: single. Slots: none.
Event close.
Event transitionEnter.
Event transitionExited.

#### Fields
- open: boolean — If `true`, the component is shown.
- closeAfterTransition?: boolean = false — When set to true the Modal waits until a nested Transition is completed…
- disableAutoFocus?: boolean = false — If `true`, the modal will not automatically shift focus to itself when …
- disableEnforceFocus?: boolean = false — If `true`, the modal will not prevent focus from leaving the modal whil…
- disablePortal?: boolean = false — The `children` will be under the DOM hierarchy of the parent component.
- disableRestoreFocus?: boolean = false — If `true`, the modal will not restore focus to previously focused eleme…
- disableScrollLock?: boolean = false — Disable the scroll lock behavior.
- hideBackdrop?: boolean = false — If `true`, the backdrop is not rendered.
- keepMounted?: boolean = false — Always keep the children in the DOM.

#### What it compiles into
##### driver.mui.Modal (the mui component mui.Modal)
TypeScript / react:
```
import { Modal as MuiModal } from '@mui/material';
placed as the JSX element MuiModal; its props, event callbacks and slots are attributes
children: single
slots: none
events: close(reason), transitionEnter, transitionExited
props: open, closeAfterTransition, disableAutoFocus, disableEnforceFocus, disablePortal, disableRestoreFocus, disableScrollLock, hideBackdrop, keepMounted
```
##### driver.mui (mui.Modal (showroomModal) (dsl-screen-kit-web))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-web.yaml at Showroom.tree.children.1.children.16:
```yaml
id: showroomModal
element: driver
driver: mui
ref: mui.Modal
props:
  open: ${state.modalOpen}
  closeAfterTransition: 'false'
  keepMounted: 'false'
children:
  - id: showroomModalPaper
    element: driver
    driver: mui
    ref: mui.Paper
    props: {}
    children:
      - id: showroomModalText
        element: Text
        props:
          text: '"Press Escape or click outside to close"'
    slots: {}
slots: {}
events:
  close:
    assign:
      - path: modalOpen
        value: 'false'
      - path: closeReason
        value: ${event.reason}
    routes: []
  transitionEnter:
    assign:
      - path: phase
        value: '"transitionEnter"'
    routes: []
  transitionExited:
    assign:
      - path: phase
        value: '"transitionExited"'
    routes: []
```

### driverComponent mui.NativeSelect
A select input rendered by the browser's native select element.

#### Facts
Group: Inputs. Children: multi. Slots: endAdornment, startAdornment.
Event blur.
Event change.
Event focus.
Event invalid.
Event keyDown.
Event keyUp.

#### Fields
- value?: string — The `input` value.
- variant?: enum outlined|filled|standard — The variant to use.
- color?: enum success|info|warning|error|primary|secondary — The color of the component.
- margin?: enum none|dense — If `dense`, will adjust vertical spacing.
- disabled?: boolean — If `true`, the component is disabled.
- defaultValue?: string — The default value.
- autoFocus?: boolean — If `true`, the `input` element is focused during the first mount.
- id?: string — The id of the `input` element.
- aria-describedby?: string — Identifies the element (or elements) that describes the object.
- aria-label?: string — The accessible name of the element.
- name?: string — Name attribute of the `input` element.
- type?: string = "text" — Type of the `input` element.
- autoComplete?: string — This prop helps users to fill forms faster, especially on mobile device…
- placeholder?: string — The short hint displayed in the `input` before the user enters a value.
- readOnly?: boolean — It prevents the user from changing the value of the field (not from int…
- required?: boolean — If `true`, the `input` element is required.
- size?: enum small|medium — The size of the component.
- rows?: integer — Number of rows to display when multiline option is set to true.
- error?: boolean — If `true`, the `input` will indicate an error.
- fullWidth?: boolean = false — If `true`, the `input` will take up the full width of its container.
- multiline?: boolean = false — If `true`, a TextareaAutosize element is rendered.
- maxRows?: integer — Maximum number of rows to display when multiline option is set to true.
- minRows?: integer — Minimum number of rows to display when multiline option is set to true.
- disableUnderline?: boolean = false — If `true`, the `input` will not have an underline.
- notched?: boolean — If `true`, the outline is notched to accommodate the label.

#### What it compiles into
##### driver.mui.NativeSelect (the mui component mui.NativeSelect)
TypeScript / react:
```
import { NativeSelect as MuiNativeSelect } from '@mui/material';
placed as the JSX element MuiNativeSelect; its props, event callbacks and slots are attributes
children: multi
slots: endAdornment, startAdornment
events: blur, change(value), focus, invalid, keyDown, keyUp
props: value, variant, color, margin, disabled, defaultValue, autoFocus, id, aria-describedby, aria-label, name, type, autoComplete, placeholder, readOnly, required, size, rows, error, fullWidth, multiline, maxRows, minRows, disableUnderline, notched
```

### driverComponent mui.OutlinedInput
A text input drawn inside an outline, without a label of its own.

#### Facts
Group: Inputs. Children: none. Slots: endAdornment, startAdornment.
Event blur.
Event change.
Event focus.
Event invalid.
Event keyDown.
Event keyUp.

#### Fields
- value?: string — The `input` value.
- color?: enum primary|secondary|error|info|success|warning — The color of the component.
- margin?: enum none|dense — If `dense`, will adjust vertical spacing.
- disabled?: boolean — If `true`, the component is disabled.
- defaultValue?: string — The default value.
- autoFocus?: boolean — If `true`, the `input` element is focused during the first mount.
- id?: string — The id of the `input` element.
- aria-describedby?: string — Identifies the element (or elements) that describes the object.
- aria-label?: string — The accessible name of the element.
- name?: string — Name attribute of the `input` element.
- type?: string = "text" — Type of the `input` element.
- autoComplete?: string — This prop helps users to fill forms faster, especially on mobile device…
- placeholder?: string — The short hint displayed in the `input` before the user enters a value.
- readOnly?: boolean — It prevents the user from changing the value of the field (not from int…
- required?: boolean — If `true`, the `input` element is required.
- size?: enum small|medium — The size of the component.
- rows?: integer — Number of rows to display when multiline option is set to true.
- error?: boolean — If `true`, the `input` will indicate an error.
- fullWidth?: boolean = false — If `true`, the `input` will take up the full width of its container.
- multiline?: boolean = false — If `true`, a TextareaAutosize element is rendered.
- maxRows?: integer — Maximum number of rows to display when multiline option is set to true.
- minRows?: integer — Minimum number of rows to display when multiline option is set to true.
- label?: string — The label of the `input`, used for the layout of the outline only.
- notched?: boolean — If `true`, the outline is notched to accommodate the label.

#### What it compiles into
##### driver.mui.OutlinedInput (the mui component mui.OutlinedInput)
TypeScript / react:
```
import { OutlinedInput as MuiOutlinedInput } from '@mui/material';
placed as the JSX element MuiOutlinedInput; its props, event callbacks and slots are attributes
children: none
slots: endAdornment, startAdornment
events: blur, change(value), focus, invalid, keyDown, keyUp
props: value, color, margin, disabled, defaultValue, autoFocus, id, aria-describedby, aria-label, name, type, autoComplete, placeholder, readOnly, required, size, rows, error, fullWidth, multiline, maxRows, minRows, label, notched
```
##### driver.mui (mui.OutlinedInput (showroomOutlined) (dsl-screen-kit-web))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-web.yaml at Showroom.tree.children.1.children.9:
```yaml
id: showroomOutlined
element: driver
driver: mui
ref: mui.OutlinedInput
props:
  value: ${state.note}
  label: '"Note"'
  notched: 'true'
  multiline: 'true'
  minRows: '2'
children: []
slots:
  endAdornment:
    id: showroomOutlinedCount
    element: driver
    driver: mui
    ref: mui.InputAdornment
    props:
      position: '"end"'
    children:
      - id: showroomOutlinedCountText
        element: Text
        props:
          text: '"max 120"'
    slots: {}
events:
  change:
    assign:
      - path: note
        value: ${event.value}
    routes: []
  blur:
    assign:
      - path: phase
        value: '"blur"'
    routes: []
  focus:
    assign:
      - path: phase
        value: '"focus"'
    routes: []
  invalid:
    assign:
      - path: phase
        value: '"invalid"'
    routes: []
  keyDown:
    assign:
      - path: phase
# ... the rest of this piece is cut
```

### driverComponent mui.Pagination
A row of page buttons for moving through pages of content.

#### Facts
Group: Navigation. Children: none. Slots: none.
Event change.

#### Fields
- color?: enum standard|primary|secondary = "standard" — The active color.
- shape?: enum rounded|circular = "circular" — The shape of the pagination items.
- size?: enum small|large|medium = "medium" — The size of the component.
- variant?: enum text|outlined = "text" — The variant to use.
- boundaryCount?: integer = 1 — Number of always visible pages at the beginning and end.
- count?: integer = 1 — The total number of pages.
- defaultPage?: integer = 1 — The page selected by default when the component is uncontrolled.
- disabled?: boolean = false — If `true`, the component is disabled.
- hideNextButton?: boolean = false — If `true`, hide the next-page button.
- hidePrevButton?: boolean = false — If `true`, hide the previous-page button.
- page?: integer — The current page.
- showFirstButton?: boolean = false — If `true`, show the first-page button.
- showLastButton?: boolean = false — If `true`, show the last-page button.
- siblingCount?: integer = 1 — Number of always visible pages before and after the current page.

#### What it compiles into
##### driver.mui.Pagination (the mui component mui.Pagination)
TypeScript / react:
```
import { Pagination as MuiPagination } from '@mui/material';
placed as the JSX element MuiPagination; its props, event callbacks and slots are attributes
children: none
slots: none
events: change(value)
props: color, shape, size, variant, boundaryCount, count, defaultPage, disabled, hideNextButton, hidePrevButton, page, showFirstButton, showLastButton, siblingCount
```

### driverComponent mui.PaginationItem
One button of a pagination.

#### Facts
Group: Navigation. Children: slots. Slots: page.

#### Fields
- color?: enum standard|primary|secondary = "standard" — The active color.
- disabled?: boolean = false — If `true`, the component is disabled.
- selected?: boolean = false — If `true` the pagination item is selected.
- shape?: enum rounded|circular = "circular" — The shape of the pagination item.
- size?: enum small|large|medium = "medium" — The size of the component.
- type?: enum page|next|previous|first|last|start-ellipsis|end-ellipsis = "page" — The type of pagination item.
- variant?: enum text|outlined = "text" — The variant to use.

#### What it compiles into
##### driver.mui.PaginationItem (the mui component mui.PaginationItem)
TypeScript / react:
```
import { PaginationItem as MuiPaginationItem } from '@mui/material';
placed as the JSX element MuiPaginationItem; its props, event callbacks and slots are attributes
children: slots
slots: page
events: none
props: color, disabled, selected, shape, size, type, variant
```

### driverComponent mui.Paper
A surface with the elevation or outline of a sheet of paper.

#### Facts
Group: Surfaces. Children: multi. Slots: none.

#### Fields
- elevation?: integer = 1 — Shadow depth, corresponds to `dp` in the spec.
- square?: boolean = false — If `true`, rounded corners are disabled.
- variant?: enum elevation|outlined = "elevation" — The variant to use.

#### What it compiles into
##### driver.mui.Paper (the mui component mui.Paper)
TypeScript / react:
```
import { Paper as MuiPaper } from '@mui/material';
placed as the JSX element MuiPaper; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: elevation, square, variant
```
##### driver.mui (mui.Paper (showroomModalPaper) (dsl-screen-kit-web))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-web.yaml at Showroom.tree.children.1.children.16.children.0:
```yaml
id: showroomModalPaper
element: driver
driver: mui
ref: mui.Paper
props: {}
children:
  - id: showroomModalText
    element: Text
    props:
      text: '"Press Escape or click outside to close"'
slots: {}
```

### driverComponent mui.Popover
A floating panel anchored to a position on the screen.

#### Facts
Group: Navigation. Children: multi. Slots: none.
Event close.
Event transitionEnter.
Event transitionExited.

#### Fields
- anchorOrigin?: { vertical, horizontal } = {"vertical":"top","horizontal":"left"} — This is the point on the anchor where the popover's `anchorEl` will att…
- anchorPosition?: { top, left } — This is the position that may be used to set the position of the popove…
- anchorReference?: enum none|anchorEl|anchorPosition = "anchorEl" — This determines which anchor prop to refer to when setting the position…
- elevation?: integer = 8 — The elevation of the popover.
- marginThreshold?: integer = 16 — Specifies how close to the edge of the window the popover can appear.
- open: boolean — If `true`, the component is shown.
- transformOrigin?: { vertical, horizontal } = {"vertical":"top","horizontal":"left"} — This is the point on the popover which will attach to the anchor's orig…
- transitionDuration?: string = "auto" — Set to 'auto' to automatically calculate transition time based on heigh…
- disablePortal?: boolean = false — The `children` will be under the DOM hierarchy of the parent component.
- keepMounted?: boolean = false — Always keep the children in the DOM.
- closeAfterTransition?: boolean = false — When set to true the Modal waits until a nested Transition is completed…
- disableAutoFocus?: boolean = false — If `true`, the modal will not automatically shift focus to itself when …
- disableEnforceFocus?: boolean = false — If `true`, the modal will not prevent focus from leaving the modal whil…
- disableRestoreFocus?: boolean = false — If `true`, the modal will not restore focus to previously focused eleme…
- disableScrollLock?: boolean = false — Disable the scroll lock behavior.
- hideBackdrop?: boolean = false — If `true`, the backdrop is not rendered.

#### What it compiles into
##### driver.mui.Popover (the mui component mui.Popover)
TypeScript / react:
```
import { Popover as MuiPopover } from '@mui/material';
placed as the JSX element MuiPopover; its props, event callbacks and slots are attributes
children: multi
slots: none
events: close(reason), transitionEnter, transitionExited
props: anchorOrigin, anchorPosition, anchorReference, elevation, marginThreshold, open, transformOrigin, transitionDuration, disablePortal, keepMounted, closeAfterTransition, disableAutoFocus, disableEnforceFocus, disableRestoreFocus, disableScrollLock, hideBackdrop
```

### driverComponent mui.Radio
One option of a set of mutually exclusive options.

#### Facts
Group: Inputs. Children: slots. Slots: checkedIcon, icon.
Event change.
Event click.
Event focusVisible.

#### Fields
- color?: enum default|success|info|warning|error|primary|secondary = "primary" — The color of the component.
- disabled?: boolean = false — If `true`, the component is disabled.
- size?: enum small|medium = "medium" — The size of the component.
- defaultChecked?: boolean — The default checked state.
- autoFocus?: boolean — If `true`, the input element is focused during the first mount.
- id?: string — The id of the `input` element.
- tabIndex?: integer = 0 — The position of the element in the keyboard focus order.
- name?: string — Name attribute of the `input` element.
- value?: string — The value of the component.
- checked?: boolean — If `true`, the component is checked.
- readOnly?: boolean — If `true`, the input is read-only.
- required?: boolean = false — If `true`, the `input` element is required.
- centerRipple?: boolean = false — If `true`, the ripples are centered.
- disableRipple?: boolean = false — If `true`, the ripple effect is disabled.
- disableTouchRipple?: boolean = false — If `true`, the touch ripple effect is disabled.
- focusRipple?: boolean = false — If `true`, the base button will have a keyboard focus ripple.
- disableFocusRipple?: boolean = false — If `true`, the keyboard focus ripple is disabled.
- edge?: enum start|end|false = "false" — If given, uses a negative margin to counteract the padding on one side …

#### What it compiles into
##### driver.mui.Radio (the mui component mui.Radio)
TypeScript / react:
```
import { Radio as MuiRadio } from '@mui/material';
placed as the JSX element MuiRadio; its props, event callbacks and slots are attributes
children: slots
slots: checkedIcon, icon
events: change(value), click, focusVisible
props: color, disabled, size, defaultChecked, autoFocus, id, tabIndex, name, value, checked, readOnly, required, centerRipple, disableRipple, disableTouchRipple, focusRipple, disableFocusRipple, edge
```

### driverComponent mui.RadioGroup
The group that holds the selected value of its radio buttons.

#### Facts
Group: Inputs. Children: multi. Slots: none.
Event change.

#### Fields
- defaultValue?: string — The default value.
- name?: string — The name used to reference the value of the control.
- value?: string — Value of the selected radio button.
- row?: boolean = false — Display group of elements in a compact row.

#### What it compiles into
##### driver.mui.RadioGroup (the mui component mui.RadioGroup)
TypeScript / react:
```
import { RadioGroup as MuiRadioGroup } from '@mui/material';
placed as the JSX element MuiRadioGroup; its props, event callbacks and slots are attributes
children: multi
slots: none
events: change(value)
props: defaultValue, name, value, row
```

### driverComponent mui.Rating
A row of stars the user rates with.

#### Facts
Group: Inputs. Children: slots. Slots: emptyIcon, emptyLabelText, icon.
Event change.
Event changeActive.

#### Fields
- defaultValue?: number — The default value.
- disabled?: boolean = false — If `true`, the component is disabled.
- highlightSelectedOnly?: boolean = false — If `true`, only the selected icon will be highlighted.
- max?: integer = 5 — Maximum rating.
- name?: string — The name attribute of the radio `input` elements.
- precision?: number = 1 — The minimum increment value change allowed.
- readOnly?: boolean = false — Removes all hover effects and pointer events.
- size?: enum small|large|medium = "medium" — The size of the component.
- value?: number — The rating value.

#### What it compiles into
##### driver.mui.Rating (the mui component mui.Rating)
TypeScript / react:
```
import { Rating as MuiRating } from '@mui/material';
placed as the JSX element MuiRating; its props, event callbacks and slots are attributes
children: slots
slots: emptyIcon, emptyLabelText, icon
events: change(value), changeActive(value)
props: defaultValue, disabled, highlightSelectedOnly, max, name, precision, readOnly, size, value
```

### driverComponent mui.Select
A text field that opens a menu of options to choose one value from.

#### Facts
Group: Inputs. Children: multi. Slots: endAdornment, startAdornment.
Event blur.
Event change.
Event close.
Event focus.
Event invalid.
Event keyDown.
Event keyUp.
Event open.

#### Fields
- variant?: enum outlined|filled|standard = "outlined" — The variant to use.
- color?: enum success|info|warning|error|primary|secondary — The color of the component.
- margin?: enum none|dense — If `dense`, will adjust vertical spacing.
- disabled?: boolean — If `true`, the component is disabled.
- defaultValue?: string — The default value.
- autoFocus?: boolean — If `true`, the `input` element is focused during the first mount.
- aria-describedby?: string — Identifies the element (or elements) that describes the object.
- aria-label?: string — The accessible name of the element.
- name?: string — Name attribute of the `input` element.
- type?: string = "text" — Type of the `input` element.
- autoComplete?: string — This prop helps users to fill forms faster, especially on mobile device…
- readOnly?: boolean — It prevents the user from changing the value of the field (not from int…
- required?: boolean — If `true`, the `input` element is required.
- size?: enum small|medium — The size of the component.
- rows?: integer — Number of rows to display when multiline option is set to true.
- error?: boolean — If `true`, the `input` will indicate an error.
- fullWidth?: boolean = false — If `true`, the `input` will take up the full width of its container.
- hiddenLabel?: boolean = false — If `true`, the label is hidden.
- multiline?: boolean = false — If `true`, a TextareaAutosize element is rendered.
- maxRows?: integer — Maximum number of rows to display when multiline option is set to true.
- minRows?: integer — Minimum number of rows to display when multiline option is set to true.
- disableUnderline?: boolean = false — If `true`, the input will not have an underline.
- notched?: boolean — If `true`, the outline is notched to accommodate the label.
- autoWidth?: boolean = false — If `true`, the width of the popover will automatically be set according…
- defaultOpen?: boolean = false — If `true`, the component is initially open.
- displayEmpty?: boolean = false — If `true`, a value is displayed even if no items are selected.
- id?: string — The `id` of the wrapper element or the `select` element when `native`.
- label?: string — See OutlinedInput#label
- labelId?: string — The ID of an element that acts as an additional label.
- native?: boolean = false — If `true`, the component uses a native `select` element.
- open?: boolean — If `true`, the component is shown.
- value?: string — The `input` value.

#### What it compiles into
##### driver.mui.Select (the mui component mui.Select)
TypeScript / react:
```
import { Select as MuiSelect } from '@mui/material';
placed as the JSX element MuiSelect; its props, event callbacks and slots are attributes
children: multi
slots: endAdornment, startAdornment
events: blur, change(value), close, focus, invalid, keyDown, keyUp, open
props: variant, color, margin, disabled, defaultValue, autoFocus, aria-describedby, aria-label, name, type, autoComplete, readOnly, required, size, rows, error, fullWidth, hiddenLabel, multiline, maxRows, minRows, disableUnderline, notched, autoWidth, defaultOpen, displayEmpty, id, label, labelId, native, open, value
```
##### driver.mui (mui.Select (showroomSelect) (dsl-screen-kit-web))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-web.yaml at Showroom.tree.children.3.children.0:
```yaml
id: showroomSelect
element: driver
driver: mui
ref: mui.Select
props:
  value: ${state.size}
  fullWidth: 'true'
children:
  - id: showroomSizeSmall
    element: driver
    driver: mui
    ref: mui.MenuItem
    props:
      value: '"small"'
    children:
      - id: showroomSizeSmallText
        element: Text
        props:
          text: '"Small"'
    slots: {}
  - id: showroomSizeMedium
    element: driver
    driver: mui
    ref: mui.MenuItem
    props:
      value: '"medium"'
    children:
      - id: showroomSizeMediumText
        element: Text
        props:
          text: '"Medium"'
    slots: {}
  - id: showroomSizeLarge
    element: driver
    driver: mui
    ref: mui.MenuItem
    props:
      value: '"large"'
    children:
      - id: showroomSizeLargeText
        element: Text
        props:
          text: '"Large"'
    slots: {}
# ... the rest of this piece is cut
```

### driverComponent mui.Skeleton
A placeholder shape shown while the content loads.

#### Facts
Group: Feedback. Children: multi. Slots: none.

#### Fields
- animation?: enum pulse|wave|false = "pulse" — The animation. The members 'true' and 'false' stand for the booleans.
- height?: string — Height of the skeleton.
- variant?: enum text|rounded|circular|rectangular = "text" — The type of content that will be rendered.
- width?: string — Width of the skeleton.

#### What it compiles into
##### driver.mui.Skeleton (the mui component mui.Skeleton)
TypeScript / react:
```
import { Skeleton as MuiSkeleton } from '@mui/material';
placed as the JSX element MuiSkeleton; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: animation, height, variant, width
```

### driverComponent mui.Slide
A transition that slides its one child in from an edge of the screen.

#### Facts
Group: Layout. Children: single. Slots: none.
Event enter.
Event entering.
Event entered.
Event exit.
Event exiting.
Event exited.

#### Fields
- in?: boolean — If `true`, the component will transition in.
- direction?: enum left|right|up|down = "down" — Direction the child node will enter from.
- appear?: boolean = true — Perform the enter transition when it first mounts if `in` is also `true…
- enter?: boolean = true — If `false`, the enter transition is skipped.
- exit?: boolean = true — If `false`, the exit transition is skipped.
- mountOnEnter?: boolean = false — If `true`, the content is mounted the first time the component transiti…
- unmountOnExit?: boolean = false — If `true`, the content is unmounted once the component has transitioned…
- timeout?: integer — The duration for the transition, in milliseconds.
- easing?: string — The transition timing function, a CSS easing such as `ease-in-out`. One…
- disablePrefersReducedMotion?: boolean = false — If `true`, the transition ignores the reduced motion setting and keeps …

#### What it compiles into
##### driver.mui.Slide (the mui component mui.Slide)
TypeScript / react:
```
import { Slide as MuiSlide } from '@mui/material';
placed as the JSX element MuiSlide; its props, event callbacks and slots are attributes
children: single
slots: none
events: enter, entering, entered, exit, exiting, exited
props: in, direction, appear, enter, exit, mountOnEnter, unmountOnExit, timeout, easing, disablePrefersReducedMotion
```
##### driver.mui (mui.Slide (showroomSlide) (dsl-screen-kit-web))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-web.yaml at Showroom.tree.children.1.children.4:
```yaml
id: showroomSlide
element: driver
driver: mui
ref: mui.Slide
props:
  in: ${state.shown}
  direction: '"up"'
  timeout: '300'
  mountOnEnter: 'true'
children:
  - id: showroomSlideText
    element: Text
    props:
      text: '"Slides in"'
slots: {}
events:
  enter:
    assign:
      - path: phase
        value: '"enter"'
    routes: []
  entering:
    assign:
      - path: phase
        value: '"entering"'
    routes: []
  entered:
    assign:
      - path: phase
        value: '"entered"'
    routes: []
  exit:
    assign:
      - path: phase
        value: '"exit"'
    routes: []
  exiting:
    assign:
      - path: phase
        value: '"exiting"'
    routes: []
  exited:
    assign:
      - path: phase
        value: '"exited"'
    routes: []
```

### driverComponent mui.Slider
A track with a thumb the user drags to choose a number in a range.

#### Facts
Group: Inputs. Children: none. Slots: none.
Event change.
Event changeCommitted.

#### Fields
- aria-label?: string — The label of the slider.
- aria-labelledby?: string — The id of the element containing a label for the slider.
- aria-valuetext?: string — A string value that provides a user-friendly name for the current value…
- color?: enum success|info|warning|error|primary|secondary = "primary" — The color of the component.
- defaultValue?: number — The default value.
- disabled?: boolean = false — If `true`, the component is disabled.
- disableSwap?: boolean = false — If `true`, the active thumb doesn't swap when moving pointer over a thu…
- marks?: boolean = false — Marks indicate predetermined values to which the user can move the slid…
- max?: number = 100 — The maximum allowed value of the slider.
- min?: number = 0 — The minimum allowed value of the slider.
- name?: string — Name attribute of the hidden `input` element.
- orientation?: enum horizontal|vertical = "horizontal" — The component orientation.
- shiftStep?: number = 10 — The granularity with which the slider can step through values when usin…
- size?: enum small|medium = "medium" — The size of the slider.
- step?: number = 1 — The granularity with which the slider can step through values.
- tabIndex?: integer — Tab index attribute of the hidden `input` element.
- track?: enum normal|inverted|false = "normal" — The track presentation: - `normal` the track will render a bar represen…
- value?: number — The value of the slider.
- valueLabelDisplay?: enum off|on|auto = "off" — Controls when the value label is displayed: - `auto` the value label wi…
- valueLabelFormat?: string — The format function the value label's value.

#### What it compiles into
##### driver.mui.Slider (the mui component mui.Slider)
TypeScript / react:
```
import { Slider as MuiSlider } from '@mui/material';
placed as the JSX element MuiSlider; its props, event callbacks and slots are attributes
children: none
slots: none
events: change(value), changeCommitted(value)
props: aria-label, aria-labelledby, aria-valuetext, color, defaultValue, disabled, disableSwap, marks, max, min, name, orientation, shiftStep, size, step, tabIndex, track, value, valueLabelDisplay, valueLabelFormat
```

### driverComponent mui.Snackbar
A brief message at the edge of the screen about a completed process.

#### Facts
Group: Feedback. Children: single. Slots: action, message.
Event close.

#### Fields
- anchorOrigin?: { vertical, horizontal } = {"vertical":"bottom","horizontal":"left"} — The anchor of the `Snackbar`.
- autoHideDuration?: integer = null — The number of milliseconds to wait before automatically calling the `on…
- disableWindowBlurListener?: boolean = false — If `true`, the `autoHideDuration` timer will expire even if the window …
- open?: boolean — If `true`, the component is shown.
- resumeHideDuration?: integer — The number of milliseconds to wait before dismissing after user interac…
- transitionDuration?: integer — The duration for the transition, in milliseconds.

#### What it compiles into
##### driver.mui.Snackbar (the mui component mui.Snackbar)
TypeScript / react:
```
import { Snackbar as MuiSnackbar } from '@mui/material';
placed as the JSX element MuiSnackbar; its props, event callbacks and slots are attributes
children: single
slots: action, message
events: close(reason)
props: anchorOrigin, autoHideDuration, disableWindowBlurListener, open, resumeHideDuration, transitionDuration
```

### driverComponent mui.SnackbarContent
The message surface of a snackbar.

#### Facts
Group: Feedback. Children: slots. Slots: action, message.

#### Fields
- role?: string = "alert" — The ARIA role attribute of the element.
- elevation?: integer = 1 — Shadow depth, corresponds to `dp` in the spec.
- square?: boolean = false — If `true`, rounded corners are disabled.
- variant?: enum elevation|outlined = "elevation" — The variant to use.

#### What it compiles into
##### driver.mui.SnackbarContent (the mui component mui.SnackbarContent)
TypeScript / react:
```
import { SnackbarContent as MuiSnackbarContent } from '@mui/material';
placed as the JSX element MuiSnackbarContent; its props, event callbacks and slots are attributes
children: slots
slots: action, message
events: none
props: role, elevation, square, variant
```

### driverComponent mui.SpeedDial
A floating action button that opens a set of related actions.

#### Facts
Group: Navigation. Children: multi. Slots: icon, openIcon.
Event close.
Event open.

#### Fields
- ariaLabel: string — The aria-label of the button element.
- direction?: enum left|right|up|down = "up" — The direction the actions open relative to the floating action button.
- hidden?: boolean = false — If `true`, the SpeedDial is hidden.
- open?: boolean — If `true`, the component is shown.
- transitionDuration?: integer — The duration for the transition, in milliseconds.

#### What it compiles into
##### driver.mui.SpeedDial (the mui component mui.SpeedDial)
TypeScript / react:
```
import { SpeedDial as MuiSpeedDial } from '@mui/material';
placed as the JSX element MuiSpeedDial; its props, event callbacks and slots are attributes
children: multi
slots: icon, openIcon
events: close(reason), open(reason)
props: ariaLabel, direction, hidden, open, transitionDuration
```

### driverComponent mui.SpeedDialAction
One action of a speed dial.

#### Facts
Group: Navigation. Children: slots. Slots: icon.
Event close.
Event open.

#### Fields
- delay?: number = 0 — Adds a transition delay, to allow a series of SpeedDialActions to be an…
- title?: string — Tooltip title.
- id?: string — This prop is used to help implement the accessibility logic.
- open?: boolean — If `true`, the component is shown.
- placement?: enum bottom|left|right|top|auto|auto-start|auto-end|top-start|top-end|bottom-start|bottom-end|right-start|right-end|left-start|left-end = "bottom" — Tooltip placement.
- arrow?: boolean = false — If `true`, adds an arrow to the tooltip.
- describeChild?: boolean = false — Set to `true` if the `title` acts as an accessible description.
- disableFocusListener?: boolean = false — Do not respond to focus-visible events.
- disableHoverListener?: boolean = false — Do not respond to hover events.
- disableInteractive?: boolean = false — Makes a tooltip not interactive, i.e.
- disableTouchListener?: boolean = false — Do not respond to long press touch events.
- enterDelay?: integer = 100 — The number of milliseconds to wait before showing the tooltip.
- enterNextDelay?: integer = 0 — The number of milliseconds to wait before showing the tooltip when one …
- enterTouchDelay?: integer = 700 — The number of milliseconds a user must touch the element before showing…
- followCursor?: boolean = false — If `true`, the tooltip follow the cursor over the wrapped element.
- leaveDelay?: integer = 0 — The number of milliseconds to wait before hiding the tooltip.
- leaveTouchDelay?: integer = 1500 — The number of milliseconds after the user stops touching an element bef…

#### What it compiles into
##### driver.mui.SpeedDialAction (the mui component mui.SpeedDialAction)
TypeScript / react:
```
import { SpeedDialAction as MuiSpeedDialAction } from '@mui/material';
placed as the JSX element MuiSpeedDialAction; its props, event callbacks and slots are attributes
children: slots
slots: icon
events: close, open
props: delay, title, id, open, placement, arrow, describeChild, disableFocusListener, disableHoverListener, disableInteractive, disableTouchListener, enterDelay, enterNextDelay, enterTouchDelay, followCursor, leaveDelay, leaveTouchDelay
```

### driverComponent mui.SpeedDialIcon
The icon of a speed dial that turns when the dial opens.

#### Facts
Group: Navigation. Children: slots. Slots: icon, openIcon.

#### Fields
- open?: boolean — If `true`, the icon shows its open state.

#### What it compiles into
##### driver.mui.SpeedDialIcon (the mui component mui.SpeedDialIcon)
TypeScript / react:
```
import { SpeedDialIcon as MuiSpeedDialIcon } from '@mui/material';
placed as the JSX element MuiSpeedDialIcon; its props, event callbacks and slots are attributes
children: slots
slots: icon, openIcon
events: none
props: open
```

### driverComponent mui.Stack
A one-dimensional layout of its children with even spacing.

#### Facts
Group: Layout. Children: multi. Slots: divider.

#### Fields
- direction?: enum row|row-reverse|column|column-reverse = "column" — Defines the `flex-direction` style property.
- spacing?: string = "0" — Defines the space between immediate children. One of a number, or any v…
- useFlexGap?: boolean = false — If `true`, the CSS flexbox `gap` is used instead of applying `margin` t…

#### What it compiles into
##### driver.mui.Stack (the mui component mui.Stack)
TypeScript / react:
```
import { Stack as MuiStack } from '@mui/material';
placed as the JSX element MuiStack; its props, event callbacks and slots are attributes
children: multi
slots: divider
events: none
props: direction, spacing, useFlexGap
```
##### driver.mui (mui.Stack (muiSection) (dsl-screen-kit-web))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-web.yaml at Showroom.tree.children.1:
```yaml
id: showroomStack
element: driver
driver: mui
ref: mui.Stack
props:
  direction: '"column"'
  spacing: '"16px"'
children:
  - id: showroomPress
    element: driver
    driver: mui
    ref: mui.ButtonBase
    props:
      focusRipple: 'true'
      disabled: 'false'
    children:
      - id: showroomPressLabel
        element: Text
        props:
          text: '"Show the panels"'
    slots: {}
    events:
      click:
        assign:
          - path: shown
            value: ${state.shown == false}
        routes: []
      focusVisible:
        assign:
          - path: phase
            value: '"focusVisible"'
        routes: []
  - id: showroomCollapse
    element: driver
    driver: mui
    ref: mui.Collapse
    props:
      in: ${state.shown}
      orientation: '"vertical"'
      collapsedSize: '"0px"'
      timeout: '"auto"'
# ... the rest of this piece is cut
```

### driverComponent mui.Step
One step of a stepper.

#### Facts
Group: Navigation. Children: multi. Slots: none.

#### Fields
- active?: boolean — Sets the step as active.
- completed?: boolean — Mark the step as completed.
- disabled?: boolean — If `true`, the step is disabled, will also disable the button if `StepB…
- expanded?: boolean = false — Expand the step.
- index?: integer — The position of the step.
- last?: boolean — If `true`, the Step is displayed as rendered last.

#### What it compiles into
##### driver.mui.Step (the mui component mui.Step)
TypeScript / react:
```
import { Step as MuiStep } from '@mui/material';
placed as the JSX element MuiStep; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: active, completed, disabled, expanded, index, last
```

### driverComponent mui.StepButton
The clickable label of a step in a non-linear stepper.

#### Facts
Group: Navigation. Children: multi. Slots: icon, optional.
Event click.
Event focusVisible.

#### Fields
The same, word for word, as under "driverComponent mui.AccordionSummary" above.

#### What it compiles into
##### driver.mui.StepButton (the mui component mui.StepButton)
TypeScript / react:
```
import { StepButton as MuiStepButton } from '@mui/material';
placed as the JSX element MuiStepButton; its props, event callbacks and slots are attributes
children: multi
slots: icon, optional
events: click, focusVisible
props: disabled, tabIndex, type, centerRipple, disableRipple, disableTouchRipple, focusRipple
```

### driverComponent mui.StepConnector
The line between two steps of a stepper.

#### Facts
Group: Navigation. Children: none. Slots: none.

#### Fields
(no props)

#### What it compiles into
##### driver.mui.StepConnector (the mui component mui.StepConnector)
TypeScript / react:
```
import { StepConnector as MuiStepConnector } from '@mui/material';
placed as the JSX element MuiStepConnector; its props, event callbacks and slots are attributes
children: none
slots: none
events: none
props: none
```

### driverComponent mui.StepContent
The content of a step of a vertical stepper.

#### Facts
Group: Navigation. Children: multi. Slots: none.

#### Fields
- transitionDuration?: string = "auto" — Adjust the duration of the content expand transition. One of 'auto', a …

#### What it compiles into
##### driver.mui.StepContent (the mui component mui.StepContent)
TypeScript / react:
```
import { StepContent as MuiStepContent } from '@mui/material';
placed as the JSX element MuiStepContent; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: transitionDuration
```

### driverComponent mui.StepIcon
The numbered or completed icon of a step.

#### Facts
Group: Navigation. Children: slots. Slots: icon.

#### Fields
- active?: boolean = false — Whether this step is active.
- completed?: boolean = false — Mark the step as completed.
- error?: boolean = false — If `true`, the step is marked as failed.
- color?: enum disabled|inherit|action|success|info|warning|error|primary|secondary = "inherit" — The color of the component.
- fontSize?: enum small|inherit|large|medium = "medium" — The fontSize applied to the icon.
- shapeRendering?: string — The shape-rendering attribute.
- htmlColor?: string — Applies a color attribute to the SVG element.
- inheritViewBox?: boolean = false — If `true`, the root node will inherit the custom `component`'s viewBox …
- titleAccess?: string — Provides a human-readable title for the element that contains it.
- viewBox?: string = "0 0 24 24" — Allows you to redefine what the coordinates without units mean inside a…

#### What it compiles into
##### driver.mui.StepIcon (the mui component mui.StepIcon)
TypeScript / react:
```
import { StepIcon as MuiStepIcon } from '@mui/material';
placed as the JSX element MuiStepIcon; its props, event callbacks and slots are attributes
children: slots
slots: icon
events: none
props: active, completed, error, color, fontSize, shapeRendering, htmlColor, inheritViewBox, titleAccess, viewBox
```

### driverComponent mui.StepLabel
The label and icon of a step.

#### Facts
Group: Navigation. Children: multi. Slots: icon, optional.

#### Fields
- error?: boolean = false — If `true`, the step is marked as failed.

#### What it compiles into
##### driver.mui.StepLabel (the mui component mui.StepLabel)
TypeScript / react:
```
import { StepLabel as MuiStepLabel } from '@mui/material';
placed as the JSX element MuiStepLabel; its props, event callbacks and slots are attributes
children: multi
slots: icon, optional
events: none
props: error
```

### driverComponent mui.Stepper
The progress through a sequence of numbered steps.

#### Facts
Group: Navigation. Children: multi. Slots: connector.

#### Fields
- activeStep?: integer = 0 — Set the active step (zero based index).
- alternativeLabel?: boolean = false — If set to 'true' and orientation is horizontal, then the step label wil…
- nonLinear?: boolean = false — If set the `Stepper` will not assist in controlling steps for linear fl…
- orientation?: enum horizontal|vertical = "horizontal" — The component orientation (layout flow direction).
- elevation?: integer = 1 — Shadow depth, corresponds to `dp` in the spec.
- square?: boolean = false — If `true`, rounded corners are disabled.
- variant?: enum elevation|outlined = "elevation" — The variant to use.

#### What it compiles into
##### driver.mui.Stepper (the mui component mui.Stepper)
TypeScript / react:
```
import { Stepper as MuiStepper } from '@mui/material';
placed as the JSX element MuiStepper; its props, event callbacks and slots are attributes
children: multi
slots: connector
events: none
props: activeStep, alternativeLabel, nonLinear, orientation, elevation, square, variant
```

### driverComponent mui.SwipeableDrawer
A drawer the user opens and closes with a swipe.

#### Facts
Group: Navigation. Children: multi. Slots: none.
Event close.
Event open.
Event transitionEnter.
Event transitionExited.

#### Fields
- allowSwipeInChildren?: boolean = false — If set to true, the swipe event will open the drawer even if the user b…
- disableBackdropTransition?: boolean = false — Disable the backdrop transition.
- disableDiscovery?: boolean = false — If `true`, touching the screen near the edge of the drawer will not sli…
- disableSwipeToOpen?: boolean — If `true`, swipe to open is disabled.
- hysteresis?: number = 0.52 — Affects how far the drawer must be opened/closed to change its state.
- minFlingVelocity?: number = 450 — Defines, from which (average) velocity on, the swipe is defined as comp…
- open?: boolean = false — If `true`, the component is shown.
- swipeAreaWidth?: number = 20 — The width of the left most (or right most) area in `px` that the drawer…
- elevation?: integer = 16 — The elevation of the drawer.
- variant?: enum permanent|persistent|temporary = "temporary" — The variant to use.
- transitionDuration?: integer — The duration for the transition, in milliseconds.
- anchor?: enum bottom|left|right|top = "left" — Side from which the drawer will appear.
- disablePortal?: boolean = false — The `children` will be under the DOM hierarchy of the parent component.
- keepMounted?: boolean = false — Always keep the children in the DOM.
- closeAfterTransition?: boolean = false — When set to true the Modal waits until a nested Transition is completed…
- disableAutoFocus?: boolean = false — If `true`, the modal will not automatically shift focus to itself when …
- disableEnforceFocus?: boolean = false — If `true`, the modal will not prevent focus from leaving the modal whil…
- disableRestoreFocus?: boolean = false — If `true`, the modal will not restore focus to previously focused eleme…
- disableScrollLock?: boolean = false — Disable the scroll lock behavior.
- hideBackdrop?: boolean = false — If `true`, the backdrop is not rendered.

#### What it compiles into
##### driver.mui.SwipeableDrawer (the mui component mui.SwipeableDrawer)
TypeScript / react:
```
import { SwipeableDrawer as MuiSwipeableDrawer } from '@mui/material';
placed as the JSX element MuiSwipeableDrawer; its props, event callbacks and slots are attributes
children: multi
slots: none
events: close, open, transitionEnter, transitionExited
props: allowSwipeInChildren, disableBackdropTransition, disableDiscovery, disableSwipeToOpen, hysteresis, minFlingVelocity, open, swipeAreaWidth, elevation, variant, transitionDuration, anchor, disablePortal, keepMounted, closeAfterTransition, disableAutoFocus, disableEnforceFocus, disableRestoreFocus, disableScrollLock, hideBackdrop
```

### driverComponent mui.Switch
A toggle that turns one setting on or off.

#### Facts
Group: Inputs. Children: slots. Slots: checkedIcon, icon.
Event change.
Event click.
Event focusVisible.

#### Fields
- color?: enum default|success|info|warning|error|primary|secondary = "primary" — The color of the component.
- disabled?: boolean = false — If `true`, the component is disabled.
- size?: enum small|medium = "medium" — The size of the component.
- value?: string — The value of the component.
- defaultChecked?: boolean — The default checked state.
- autoFocus?: boolean — If `true`, the input element is focused during the first mount.
- id?: string — The id of the `input` element.
- tabIndex?: integer = 0 — The position of the element in the keyboard focus order.
- name?: string — Name attribute of the `input` element.
- type?: string — The type of the input element.
- checked?: boolean — If `true`, the component is checked.
- readOnly?: boolean — If `true`, the input is read-only.
- required?: boolean = false — If `true`, the `input` element is required.
- centerRipple?: boolean = false — If `true`, the ripples are centered.
- disableRipple?: boolean = false — If `true`, the ripple effect is disabled.
- disableTouchRipple?: boolean = false — If `true`, the touch ripple effect is disabled.
- focusRipple?: boolean = false — If `true`, the base button will have a keyboard focus ripple.
- disableFocusRipple?: boolean = false — If `true`, the keyboard focus ripple is disabled.
- edge?: enum start|end|false = "false" — If given, uses a negative margin to counteract the padding on one side …

#### What it compiles into
##### driver.mui.Switch (the mui component mui.Switch)
TypeScript / react:
```
import { Switch as MuiSwitch } from '@mui/material';
placed as the JSX element MuiSwitch; its props, event callbacks and slots are attributes
children: slots
slots: checkedIcon, icon
events: change(value), click, focusVisible
props: color, disabled, size, value, defaultChecked, autoFocus, id, tabIndex, name, type, checked, readOnly, required, centerRipple, disableRipple, disableTouchRipple, focusRipple, disableFocusRipple, edge
```

### driverComponent mui.Tab
One tab of a tab bar.

#### Facts
Group: Navigation. Children: slots. Slots: icon.
Event click.
Event focusVisible.

#### Fields
- disabled?: boolean = false — If `true`, the component is disabled.
- disableFocusRipple?: boolean = false — If `true`, the keyboard focus ripple is disabled.
- iconPosition?: enum bottom|top|start|end = "top" — The position of the icon relative to the label.
- label?: string — The label element.
- value?: string — You can provide your own value.
- wrapped?: boolean = false — Tab labels appear in a single row.
- tabIndex?: integer = 0 — The position of the element in the keyboard focus order.
- type?: string = "button" — The HTML `type` attribute applied to `button` and `a` elements.
- centerRipple?: boolean = false — If `true`, the ripples are centered.
- disableRipple?: boolean = false — If `true`, the ripple effect is disabled.
- disableTouchRipple?: boolean = false — If `true`, the touch ripple effect is disabled.
- focusRipple?: boolean = false — If `true`, the base button will have a keyboard focus ripple.

#### What it compiles into
##### driver.mui.Tab (the mui component mui.Tab)
TypeScript / react:
```
import { Tab as MuiTab } from '@mui/material';
placed as the JSX element MuiTab; its props, event callbacks and slots are attributes
children: slots
slots: icon
events: click, focusVisible
props: disabled, disableFocusRipple, iconPosition, label, value, wrapped, tabIndex, type, centerRipple, disableRipple, disableTouchRipple, focusRipple
```
##### driver.mui (mui.Tab (showroomTabHome) (dsl-screen-kit-web))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-web.yaml at Showroom.tree.children.2.children.0.children.0:
```yaml
id: showroomTabHome
element: driver
driver: mui
ref: mui.Tab
props:
  value: '"home"'
  label: '"Home"'
children: []
slots: {}
```

### driverComponent mui.Table
A table of rows and columns.

#### Facts
Group: Data display. Children: multi. Slots: none.

#### Fields
- padding?: enum checkbox|none|normal = "normal" — Allows TableCells to inherit padding of the Table.
- size?: enum small|medium = "medium" — Allows TableCells to inherit size of the Table.
- stickyHeader?: boolean = false — Set the header sticky.

#### What it compiles into
##### driver.mui.Table (the mui component mui.Table)
TypeScript / react:
```
import { Table as MuiTable } from '@mui/material';
placed as the JSX element MuiTable; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: padding, size, stickyHeader
```
##### driver.mui (mui.Table (showroomTable) (dsl-screen-kit-web))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-web.yaml at Showroom.tree.children.4.children.0:
```yaml
id: showroomTable
element: driver
driver: mui
ref: mui.Table
props:
  size: '"small"'
children:
  - id: showroomTableHead
    element: driver
    driver: mui
    ref: mui.TableHead
    props: {}
    children:
      - id: showroomTableHeadRow
        element: driver
        driver: mui
        ref: mui.TableRow
        props: {}
        children:
          - id: showroomTableHeadItem
            element: driver
            driver: mui
            ref: mui.TableCell
            props: {}
            children:
              - id: showroomTableHeadItemText
                element: Text
                props:
                  text: '"Item"'
            slots: {}
          - id: showroomTableHeadPrice
            element: driver
            driver: mui
            ref: mui.TableCell
            props: {}
            children:
# ... the rest of this piece is cut
```

### driverComponent mui.TableBody
The body rows of a table.

#### Facts
Group: Data display. Children: multi. Slots: none.

#### Fields
(no props)

#### What it compiles into
##### driver.mui.TableBody (the mui component mui.TableBody)
TypeScript / react:
```
import { TableBody as MuiTableBody } from '@mui/material';
placed as the JSX element MuiTableBody; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: none
```
##### driver.mui (mui.TableBody (showroomTableBody) (dsl-screen-kit-web))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-web.yaml at Showroom.tree.children.4.children.0.children.1:
```yaml
id: showroomTableBody
element: driver
driver: mui
ref: mui.TableBody
props: {}
children:
  - id: showroomTableMugRow
    element: driver
    driver: mui
    ref: mui.TableRow
    props: {}
    children:
      - id: showroomTableMugItem
        element: driver
        driver: mui
        ref: mui.TableCell
        props: {}
        children:
          - id: showroomTableMugItemText
            element: Text
            props:
              text: '"Mug"'
        slots: {}
      - id: showroomTableMugPrice
        element: driver
        driver: mui
        ref: mui.TableCell
        props: {}
        children:
          - id: showroomTableMugPriceText
            element: Text
            props:
              text: '"USD 12"'
        slots: {}
    slots: {}
  - id: showroomTableKettleRow
    element: driver
    driver: mui
    ref: mui.TableRow
# ... the rest of this piece is cut
```

### driverComponent mui.TableCell
One cell of a table row.

#### Facts
Group: Data display. Children: multi. Slots: none.

#### Fields
- align?: enum left|right|center|inherit|justify = "inherit" — Set the text-align on the table cell content.
- padding?: enum checkbox|none|normal — Sets the padding applied to the cell.
- scope?: string — Set scope attribute.
- size?: enum small|medium — Specify the size of the cell.
- sortDirection?: enum desc|asc|false — Set aria-sort direction. The members 'true' and 'false' stand for the b…
- variant?: enum body|footer|head — Specify the cell type.

#### What it compiles into
##### driver.mui.TableCell (the mui component mui.TableCell)
TypeScript / react:
```
import { TableCell as MuiTableCell } from '@mui/material';
placed as the JSX element MuiTableCell; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: align, padding, scope, size, sortDirection, variant
```
##### driver.mui (mui.TableCell (showroomTableHeadItem) (dsl-screen-kit-web))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-web.yaml at Showroom.tree.children.4.children.0.children.1.children.0.children.0:
```yaml
id: showroomTableMugItem
element: driver
driver: mui
ref: mui.TableCell
props: {}
children:
  - id: showroomTableMugItemText
    element: Text
    props:
      text: '"Mug"'
slots: {}
```

### driverComponent mui.TableContainer
The scrollable container of a table.

#### Facts
Group: Data display. Children: multi. Slots: none.

#### Fields
(no props)

#### What it compiles into
##### driver.mui.TableContainer (the mui component mui.TableContainer)
TypeScript / react:
```
import { TableContainer as MuiTableContainer } from '@mui/material';
placed as the JSX element MuiTableContainer; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: none
```

### driverComponent mui.TableFooter
The footer rows of a table.

#### Facts
Group: Data display. Children: multi. Slots: none.

#### Fields
(no props)

#### What it compiles into
##### driver.mui.TableFooter (the mui component mui.TableFooter)
TypeScript / react:
```
import { TableFooter as MuiTableFooter } from '@mui/material';
placed as the JSX element MuiTableFooter; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: none
```

### driverComponent mui.TableHead
The header rows of a table.

#### Facts
Group: Data display. Children: multi. Slots: none.

#### Fields
(no props)

#### What it compiles into
##### driver.mui.TableHead (the mui component mui.TableHead)
TypeScript / react:
```
import { TableHead as MuiTableHead } from '@mui/material';
placed as the JSX element MuiTableHead; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: none
```
##### driver.mui (mui.TableHead (showroomTableHead) (dsl-screen-kit-web))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-web.yaml at Showroom.tree.children.4.children.0.children.0:
```yaml
id: showroomTableHead
element: driver
driver: mui
ref: mui.TableHead
props: {}
children:
  - id: showroomTableHeadRow
    element: driver
    driver: mui
    ref: mui.TableRow
    props: {}
    children:
      - id: showroomTableHeadItem
        element: driver
        driver: mui
        ref: mui.TableCell
        props: {}
        children:
          - id: showroomTableHeadItemText
            element: Text
            props:
              text: '"Item"'
        slots: {}
      - id: showroomTableHeadPrice
        element: driver
        driver: mui
        ref: mui.TableCell
        props: {}
        children:
          - id: showroomTableHeadPriceText
            element: Text
            props:
              text: '"Price"'
        slots: {}
    slots: {}
slots: {}
```

### driverComponent mui.TablePagination
The page and rows-per-page controls of a table.

#### Facts
Group: Data display. Children: slots. Slots: labelRowsPerPage.
Event pageChange.
Event rowsPerPageChange.

#### Fields
- count: integer — The total number of rows.
- disabled?: boolean = false — If `true`, the component is disabled.
- page: integer — The zero-based index of the current page.
- rowsPerPage: integer — The number of rows per page.
- rowsPerPageOptions?: list of integer = [10,25,50,100] — Customizes the options of the rows per page select field.
- showFirstButton?: boolean = false — If `true`, show the first-page button.
- showLastButton?: boolean = false — If `true`, show the last-page button.
- variant?: enum body|footer|head — Specify the cell type.
- padding?: enum checkbox|none|normal — Sets the padding applied to the cell.
- size?: enum small|medium — Specify the size of the cell.
- align?: enum left|right|center|inherit|justify = "inherit" — Set the text-align on the table cell content.
- scope?: string — Set scope attribute.
- sortDirection?: enum desc|asc|false — Set aria-sort direction. The members 'true' and 'false' stand for the b…

#### What it compiles into
##### driver.mui.TablePagination (the mui component mui.TablePagination)
TypeScript / react:
```
import { TablePagination as MuiTablePagination } from '@mui/material';
placed as the JSX element MuiTablePagination; its props, event callbacks and slots are attributes
children: slots
slots: labelRowsPerPage
events: pageChange(value), rowsPerPageChange(value)
props: count, disabled, page, rowsPerPage, rowsPerPageOptions, showFirstButton, showLastButton, variant, padding, size, align, scope, sortDirection
```

### driverComponent mui.TableRow
One row of a table.

#### Facts
Group: Data display. Children: multi. Slots: none.

#### Fields
- hover?: boolean = false — If `true`, the table row will shade on hover.
- selected?: boolean = false — If `true`, the table row will have the selected shading.

#### What it compiles into
##### driver.mui.TableRow (the mui component mui.TableRow)
TypeScript / react:
```
import { TableRow as MuiTableRow } from '@mui/material';
placed as the JSX element MuiTableRow; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: hover, selected
```
##### driver.mui (mui.TableRow (showroomTableHeadRow) (dsl-screen-kit-web))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-web.yaml at Showroom.tree.children.4.children.0.children.1.children.0:
```yaml
id: showroomTableMugRow
element: driver
driver: mui
ref: mui.TableRow
props: {}
children:
  - id: showroomTableMugItem
    element: driver
    driver: mui
    ref: mui.TableCell
    props: {}
    children:
      - id: showroomTableMugItemText
        element: Text
        props:
          text: '"Mug"'
    slots: {}
  - id: showroomTableMugPrice
    element: driver
    driver: mui
    ref: mui.TableCell
    props: {}
    children:
      - id: showroomTableMugPriceText
        element: Text
        props:
          text: '"USD 12"'
    slots: {}
slots: {}
```

### driverComponent mui.TableSortLabel
A column header label that shows and toggles the sort direction.

#### Facts
Group: Data display. Children: multi. Slots: none.
Event click.
Event focusVisible.

#### Fields
- active?: boolean = false — If `true`, the label will have the active styling (should be true for t…
- direction?: enum desc|asc = "asc" — The current sort direction.
- hideSortIcon?: boolean = false — Hide sort icon when active is false.
- disabled?: boolean = false — If `true`, the component is disabled.
- tabIndex?: integer = 0 — The position of the element in the keyboard focus order.
- type?: string = "button" — The HTML `type` attribute applied to `button` and `a` elements.
- centerRipple?: boolean = false — If `true`, the ripples are centered.
- disableRipple?: boolean = false — If `true`, the ripple effect is disabled.
- disableTouchRipple?: boolean = false — If `true`, the touch ripple effect is disabled.
- focusRipple?: boolean = false — If `true`, the base button will have a keyboard focus ripple.

#### What it compiles into
##### driver.mui.TableSortLabel (the mui component mui.TableSortLabel)
TypeScript / react:
```
import { TableSortLabel as MuiTableSortLabel } from '@mui/material';
placed as the JSX element MuiTableSortLabel; its props, event callbacks and slots are attributes
children: multi
slots: none
events: click, focusVisible
props: active, direction, hideSortIcon, disabled, tabIndex, type, centerRipple, disableRipple, disableTouchRipple, focusRipple
```

### driverComponent mui.Tabs
A bar of tabs that switches between views.

#### Facts
Group: Navigation. Children: multi. Slots: none.
Event change.

#### Fields
- allowScrollButtonsMobile?: boolean = false — If `true`, the scroll buttons aren't forced hidden on mobile.
- aria-label?: string — The label for the Tabs as a string.
- aria-labelledby?: string — An id or list of ids separated by a space that label the Tabs.
- centered?: boolean = false — If `true`, the tabs are centered.
- indicatorColor?: enum primary|secondary = "primary" — Determines the color of the indicator.
- orientation?: enum horizontal|vertical = "horizontal" — The component orientation (layout flow direction).
- scrollButtons?: enum auto|false|true = "auto" — Determine behavior of scroll buttons when tabs are set to scroll: - `au…
- selectionFollowsFocus?: boolean — If `true` the selected tab changes on focus.
- textColor?: enum inherit|primary|secondary = "primary" — Determines the color of the `Tab`.
- value?: string — The value of the currently selected `Tab`.
- variant?: enum standard|fullWidth|scrollable = "standard" — Determines additional display behavior of the tabs: - `scrollable` will…
- visibleScrollbar?: boolean = false — If `true`, the scrollbar is visible.

#### What it compiles into
##### driver.mui.Tabs (the mui component mui.Tabs)
TypeScript / react:
```
import { Tabs as MuiTabs } from '@mui/material';
placed as the JSX element MuiTabs; its props, event callbacks and slots are attributes
children: multi
slots: none
events: change(value)
props: allowScrollButtonsMobile, aria-label, aria-labelledby, centered, indicatorColor, orientation, scrollButtons, selectionFollowsFocus, textColor, value, variant, visibleScrollbar
```
##### driver.mui (mui.Tabs (showroomTabs) (dsl-screen-kit-web))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-web.yaml at Showroom.tree.children.2.children.0:
```yaml
id: showroomTabs
element: driver
driver: mui
ref: mui.Tabs
props:
  value: ${state.tab}
  variant: '"fullWidth"'
children:
  - id: showroomTabHome
    element: driver
    driver: mui
    ref: mui.Tab
    props:
      value: '"home"'
      label: '"Home"'
    children: []
    slots: {}
  - id: showroomTabSaved
    element: driver
    driver: mui
    ref: mui.Tab
    props:
      value: '"saved"'
      label: '"Saved"'
    children: []
    slots: {}
  - id: showroomTabProfile
    element: driver
    driver: mui
    ref: mui.Tab
    props:
      value: '"profile"'
      label: '"Profile"'
    children: []
    slots: {}
slots: {}
events:
  change:
    assign:
      - path: tab
        value: ${event.value}
    routes: []
```

### driverComponent mui.TabScrollButton
The arrow button at either end of scrollable tabs that scrolls them.

#### Facts
Group: Navigation. Children: none. Slots: none.
Event click.
Event focusVisible.

#### Fields
- direction: enum left|right — The direction the button should indicate.
- orientation: enum horizontal|vertical — The component orientation (layout flow direction).
- disabled?: boolean = false — If `true`, the component is disabled.
- tabIndex?: integer = 0 — The position of the element in the keyboard focus order.
- type?: string = "button" — The HTML `type` attribute applied to `button` and `a` elements.
- centerRipple?: boolean = false — If `true`, the ripples are centered.
- disableRipple?: boolean = false — If `true`, the ripple effect is disabled.
- disableTouchRipple?: boolean = false — If `true`, the touch ripple effect is disabled.
- focusRipple?: boolean = false — If `true`, the base button will have a keyboard focus ripple.

#### What it compiles into
##### driver.mui.TabScrollButton (the mui component mui.TabScrollButton)
TypeScript / react:
```
import { TabScrollButton as MuiTabScrollButton } from '@mui/material';
placed as the JSX element MuiTabScrollButton; its props, event callbacks and slots are attributes
children: none
slots: none
events: click, focusVisible
props: direction, orientation, disabled, tabIndex, type, centerRipple, disableRipple, disableTouchRipple, focusRipple
```
##### driver.mui (mui.TabScrollButton (showroomScroll) (dsl-screen-kit-web))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-web.yaml at Showroom.tree.children.1.children.12:
```yaml
id: showroomScroll
element: driver
driver: mui
ref: mui.TabScrollButton
props:
  direction: '"left"'
  orientation: '"horizontal"'
  disabled: ${state.presses > 9}
children: []
slots: {}
events:
  click:
    assign:
      - path: presses
        value: ${state.presses + 1}
    routes: []
  focusVisible:
    assign:
      - path: phase
        value: '"focusVisible"'
    routes: []
```

### driverComponent mui.TextareaAutosize
A plain text area that grows and shrinks with its text between a minimum and a maximum of rows.

#### Facts
Group: Inputs. Children: none. Slots: none.
Event blur.
Event change.
Event focus.
Event invalid.
Event keyDown.
Event keyUp.

#### Fields
- value?: string — The text of the text area.
- defaultValue?: string — The default value.
- placeholder?: string — The short hint displayed in the text area before the user enters a valu…
- disabled?: boolean — If `true`, the text area is disabled.
- readOnly?: boolean — It prevents the user from changing the value of the text area.
- required?: boolean — If `true`, the text area is required.
- name?: string — Name attribute of the text area.
- id?: string — The id of the text area.
- autoFocus?: boolean — If `true`, the text area is focused during the first mount.
- maxRows?: integer — Maximum number of rows to display.
- minRows?: integer = 1 — Minimum number of rows to display.

#### What it compiles into
##### driver.mui.TextareaAutosize (the mui component mui.TextareaAutosize)
TypeScript / react:
```
import { TextareaAutosize as MuiTextareaAutosize } from '@mui/material';
placed as the JSX element MuiTextareaAutosize; its props, event callbacks and slots are attributes
children: none
slots: none
events: blur, change(value), focus, invalid, keyDown, keyUp
props: value, defaultValue, placeholder, disabled, readOnly, required, name, id, autoFocus, maxRows, minRows
```
##### driver.mui (mui.TextareaAutosize (showroomTextarea) (dsl-screen-kit-web))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-web.yaml at Showroom.tree.children.1.children.10:
```yaml
id: showroomTextarea
element: driver
driver: mui
ref: mui.TextareaAutosize
props:
  value: ${state.note}
  placeholder: '"A note that grows"'
  minRows: '2'
  maxRows: '6'
children: []
slots: {}
events:
  change:
    assign:
      - path: note
        value: ${event.value}
    routes: []
  blur:
    assign:
      - path: phase
        value: '"blur"'
    routes: []
  focus:
    assign:
      - path: phase
        value: '"focus"'
    routes: []
  invalid:
    assign:
      - path: phase
        value: '"invalid"'
    routes: []
  keyDown:
    assign:
      - path: phase
        value: '"keyDown"'
    routes: []
  keyUp:
    assign:
      - path: phase
        value: '"keyUp"'
    routes: []
```

### driverComponent mui.TextField
A text input with a label, a helper text and validation styling.

#### Facts
Group: Inputs. Children: multi. Slots: none.
Event blur.
Event change.
Event focus.

#### Fields
- variant?: enum outlined|filled|standard = "outlined" — The variant to use.
- autoComplete?: string — This prop helps users to fill forms faster, especially on mobile device…
- autoFocus?: boolean = false — If `true`, the `input` element is focused during the first mount.
- color?: enum success|info|warning|error|primary|secondary = "primary" — The color of the component.
- defaultValue?: string — The default value.
- disabled?: boolean = false — If `true`, the component is disabled.
- error?: boolean = false — If `true`, the label is displayed in an error state.
- fullWidth?: boolean = false — If `true`, the input will take up the full width of its container.
- helperText?: string — The helper text content.
- id?: string — The id of the `input` element.
- label?: string — The label content.
- multiline?: boolean = false — If `true`, a `textarea` element is rendered instead of an input.
- name?: string — Name attribute of the `input` element.
- placeholder?: string — The short hint displayed in the `input` before the user enters a value.
- required?: boolean = false — If `true`, the label is displayed as required and the `input` element i…
- rows?: integer — Number of rows to display when multiline option is set to true.
- maxRows?: integer — Maximum number of rows to display when multiline option is set to true.
- minRows?: integer — Minimum number of rows to display when multiline option is set to true.
- select?: boolean = false — Render a `Select` element while passing the Input element to `Select` a…
- size?: enum small|medium = "medium" — The size of the component.
- type?: string — Type of the `input` element.
- value?: string — The value of the `input` element, required for a controlled component.
- margin?: enum none|dense|normal = "none" — If `dense` or `normal`, will adjust vertical spacing of this and contai…
- focused?: boolean — If `true`, the component is displayed in focused state.
- hiddenLabel?: boolean = false — If `true`, the label is hidden.

#### What it compiles into
##### driver.mui.TextField (the mui component mui.TextField)
TypeScript / react:
```
import { TextField as MuiTextField } from '@mui/material';
placed as the JSX element MuiTextField; its props, event callbacks and slots are attributes
children: multi
slots: none
events: blur, change(value), focus
props: variant, autoComplete, autoFocus, color, defaultValue, disabled, error, fullWidth, helperText, id, label, multiline, name, placeholder, required, rows, maxRows, minRows, select, size, type, value, margin, focused, hiddenLabel
```
##### driver.mui (mui.TextField (muiSearch) (dsl-screen-kit-web))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/web-shop.yaml at Home.tree.children.18.children.0:
```yaml
id: muiSearch
events:
  change:
    assign:
      - path: query
        value: ${event.value}
    routes: []
element: driver
driver: mui
ref: mui.TextField
props:
  label: '"Search with MUI"'
  variant: '"outlined"'
  value: ${state.query}
children: []
slots: {}
```

### driverComponent mui.ToggleButton
A button that stays pressed until it is pressed again.

#### Facts
Group: Inputs. Children: multi. Slots: none.
Event change.
Event click.
Event focusVisible.

#### Fields
- color?: enum standard|success|info|warning|error|primary|secondary = "standard" — The color of the button when it is in an active state.
- disabled?: boolean = false — If `true`, the component is disabled.
- disableFocusRipple?: boolean = false — If `true`, the keyboard focus ripple is disabled.
- fullWidth?: boolean = false — If `true`, the button will take up the full width of its container.
- selected?: boolean — If `true`, the button is rendered in an active state.
- size?: enum small|large|medium = "medium" — The size of the component.
- value: string — The value to associate with the button when selected in a ToggleButtonG…
- tabIndex?: integer = 0 — The position of the element in the keyboard focus order.
- type?: string = "button" — The HTML `type` attribute applied to `button` and `a` elements.
- centerRipple?: boolean = false — If `true`, the ripples are centered.
- disableRipple?: boolean = false — If `true`, the ripple effect is disabled.
- disableTouchRipple?: boolean = false — If `true`, the touch ripple effect is disabled.
- focusRipple?: boolean = false — If `true`, the base button will have a keyboard focus ripple.

#### What it compiles into
##### driver.mui.ToggleButton (the mui component mui.ToggleButton)
TypeScript / react:
```
import { ToggleButton as MuiToggleButton } from '@mui/material';
placed as the JSX element MuiToggleButton; its props, event callbacks and slots are attributes
children: multi
slots: none
events: change(value), click(value), focusVisible
props: color, disabled, disableFocusRipple, fullWidth, selected, size, value, tabIndex, type, centerRipple, disableRipple, disableTouchRipple, focusRipple
```

### driverComponent mui.ToggleButtonGroup
A group of toggle buttons with one or several selected.

#### Facts
Group: Inputs. Children: multi. Slots: none.
Event change.

#### Fields
- color?: enum standard|success|info|warning|error|primary|secondary = "standard" — The color of the button when it is selected.
- exclusive?: boolean = false — If `true`, only allow one of the child ToggleButton values to be select…
- disabled?: boolean = false — If `true`, the component is disabled.
- fullWidth?: boolean = false — If `true`, the button group will take up the full width of its containe…
- orientation?: enum horizontal|vertical = "horizontal" — The component orientation (layout flow direction).
- size?: enum small|large|medium = "medium" — The size of the component.
- value?: string — The currently selected value within the group or an array of selected v…

#### What it compiles into
##### driver.mui.ToggleButtonGroup (the mui component mui.ToggleButtonGroup)
TypeScript / react:
```
import { ToggleButtonGroup as MuiToggleButtonGroup } from '@mui/material';
placed as the JSX element MuiToggleButtonGroup; its props, event callbacks and slots are attributes
children: multi
slots: none
events: change(value)
props: color, exclusive, disabled, fullWidth, orientation, size, value
```

### driverComponent mui.Toolbar
The row that lays out the content of an app bar.

#### Facts
Group: Surfaces. Children: multi. Slots: none.

#### Fields
- disableGutters?: boolean = false — If `true`, disables gutter padding.
- variant?: enum dense|regular = "regular" — The variant to use.

#### What it compiles into
##### driver.mui.Toolbar (the mui component mui.Toolbar)
TypeScript / react:
```
import { Toolbar as MuiToolbar } from '@mui/material';
placed as the JSX element MuiToolbar; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: disableGutters, variant
```

### driverComponent mui.Tooltip
A text label shown when the user hovers, focuses or taps its child.

#### Facts
Group: Data display. Children: single. Slots: none.
Event close.
Event open.

#### Fields
- arrow?: boolean = false — If `true`, adds an arrow to the tooltip.
- describeChild?: boolean = false — Set to `true` if the `title` acts as an accessible description.
- disableFocusListener?: boolean = false — Do not respond to focus-visible events.
- disableHoverListener?: boolean = false — Do not respond to hover events.
- disableInteractive?: boolean = false — Makes a tooltip not interactive, i.e.
- disableTouchListener?: boolean = false — Do not respond to long press touch events.
- enterDelay?: integer = 100 — The number of milliseconds to wait before showing the tooltip.
- enterNextDelay?: integer = 0 — The number of milliseconds to wait before showing the tooltip when one …
- enterTouchDelay?: integer = 700 — The number of milliseconds a user must touch the element before showing…
- followCursor?: boolean = false — If `true`, the tooltip follow the cursor over the wrapped element.
- id?: string — This prop is used to help implement the accessibility logic.
- leaveDelay?: integer = 0 — The number of milliseconds to wait before hiding the tooltip.
- leaveTouchDelay?: integer = 1500 — The number of milliseconds after the user stops touching an element bef…
- open?: boolean — If `true`, the component is shown.
- placement?: enum bottom|left|right|top|auto|auto-start|auto-end|top-start|top-end|bottom-start|bottom-end|right-start|right-end|left-start|left-end = "bottom" — Tooltip placement.
- title: string — Tooltip title.

#### What it compiles into
##### driver.mui.Tooltip (the mui component mui.Tooltip)
TypeScript / react:
```
import { Tooltip as MuiTooltip } from '@mui/material';
placed as the JSX element MuiTooltip; its props, event callbacks and slots are attributes
children: single
slots: none
events: close, open
props: arrow, describeChild, disableFocusListener, disableHoverListener, disableInteractive, disableTouchListener, enterDelay, enterNextDelay, enterTouchDelay, followCursor, id, leaveDelay, leaveTouchDelay, open, placement, title
```

### driverComponent mui.Typography
Text in one of the theme typography variants.

#### Facts
Group: Data display. Children: multi. Slots: none.

#### Fields
The same, word for word, as under "driverComponent mui.AlertTitle" above.

#### What it compiles into
##### driver.mui.Typography (the mui component mui.Typography)
TypeScript / react:
```
import { Typography as MuiTypography } from '@mui/material';
placed as the JSX element MuiTypography; its props, event callbacks and slots are attributes
children: multi
slots: none
events: none
props: align, color, gutterBottom, noWrap, variant, variantMapping
```

### driverComponent mui.Zoom
A transition that scales its one child up from its center.

#### Facts
Group: Layout. Children: single. Slots: none.
Event enter.
Event entering.
Event entered.
Event exit.
Event exiting.
Event exited.

#### Fields
The same, word for word, as under "driverComponent mui.Fade" above.

#### What it compiles into
##### driver.mui.Zoom (the mui component mui.Zoom)
TypeScript / react:
```
import { Zoom as MuiZoom } from '@mui/material';
placed as the JSX element MuiZoom; its props, event callbacks and slots are attributes
children: single
slots: none
events: enter, entering, entered, exit, exiting, exited
props: in, appear, enter, exit, mountOnEnter, unmountOnExit, timeout, easing, disablePrefersReducedMotion
```
##### driver.mui (mui.Zoom (showroomZoom) (dsl-screen-kit-web))
The same, word for word, as under "element driver" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-web.yaml at Showroom.tree.children.1.children.5:
```yaml
id: showroomZoom
element: driver
driver: mui
ref: mui.Zoom
props:
  in: ${state.shown}
  timeout: '200'
  disablePrefersReducedMotion: 'false'
children:
  - id: showroomZoomText
    element: Text
    props:
      text: '"Zooms in"'
slots: {}
events:
  enter:
    assign:
      - path: phase
        value: '"enter"'
    routes: []
  entering:
    assign:
      - path: phase
        value: '"entering"'
    routes: []
  entered:
    assign:
      - path: phase
        value: '"entered"'
    routes: []
  exit:
    assign:
      - path: phase
        value: '"exit"'
    routes: []
  exiting:
    assign:
      - path: phase
        value: '"exiting"'
    routes: []
  exited:
    assign:
      - path: phase
        value: '"exited"'
    routes: []
```
