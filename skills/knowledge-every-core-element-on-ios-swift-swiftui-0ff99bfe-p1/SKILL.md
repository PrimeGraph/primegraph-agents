---
name: knowledge-every-core-element-on-ios-swift-swiftui-0ff99bfe-p1
description: "Reference text the PrimeGraph agents load at their start; it is never invoked by hand."
user-invocable: false
---

### element RatingBar
Shows or collects a rating as a row of icons; bind writes the rating. Children: none. Supports `bind` to a `state` field. Events: change `{ value }`.

#### Facts
Group: Form. Children: none.
Slots: none. Binds a value: true.
Event change on web, ios, android: {"type":"object","required":["value"],"properties":{"value":{"type":"number"}}}

#### Fields
- interactive?: boolean — Lets the user change the rating; default true
- initialValue?: number — Rating shown when the element is not bound, the fixed rating when not interactive; absent is 0
- itemCount?: number — Number of icons; default 5
- itemSize?: number — Icon size; default 24
- icon?: { set, name } — Rating icon; default the Material `star_rounded` icon
- ratedColor?: color — Color of rated icons; default: the platform theme color of this part
- unratedColor?: color — Color of unrated icons; default: the platform theme color of this part
- itemPadding?: { top?, right?, bottom?, left? } — Spacing around each icon; default 0 on every side
- axis?: enum horizontal|vertical — Layout axis; default horizontal
- allowHalf?: boolean — Allows half ratings; default false
- starLabel? (nullable): text — Accessible name of each star, `{value}` standing for its number; null names the first ten stars as MUI does in the app language and a later one by its number; default null

##### ScreenKitIconRef - spelled out above, at its first use.

##### ScreenKitEdgeInsets - spelled out above, at its first use.

#### What it compiles into
##### element.RatingBar (the kit component an element of the kind is drawn by)
Swift / swiftui:
```
struct RatingBar: View {
    var interactive: Bool
    var initialValue: CGFloat?
    var itemCount: CGFloat
    var itemSize: CGFloat
    var icon: SkIconRef
    var ratedColor: Color
    var unratedColor: Color
    var itemPadding: SkInsets
    var axis: String
    var allowHalf: Bool
    var starLabel: String?
    var value: Double? = nil
    var onValueChange: ((Double) -> Void)? = nil
    var onChange: ((Data) -> Void)? = nil

    @State var local: Double? = nil

    @Environment(\.locale) var locale

    /// Rates `next`, writing it to the bound field and raising `change` with it.
    func rate(_ next: Double) {
        local = next
        onValueChange?(next)
        onChange?(skPayload(RatingBarChangeEvent(value: next)))
    }
```
Imports: import Foundation; import SwiftUI
Runtime helpers: Icons, Fields

#### Rules the validators hold it to
The same, word for word, as under "element Calendar" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.3.children.7:
```yaml
id: formRating
bind: rating
element: RatingBar
props:
  itemCount: '5'
  itemSize: '28'
  allowHalf: 'true'
```

### element PinCode
A PIN or one-time code input of up to eight cells; bind writes the code. Children: none. Supports `bind` to a `state` field. Events: change `{ value }`, complete `{ value }`, focus, blur.

#### Facts
Group: Form. Children: none.
Slots: none. Binds a value: true.
Error look: on while `error` is true or `errorText` is a non-empty text; with `error` left out and `errorText` empty or left out the element shows no error. Set either only for an error message the contract states; never bind `errorText` to a state the contract does not state.
Event change on web, ios, android: {"type":"object","required":["value"],"properties":{"value":{"type":"string"}}}
Event complete on web, ios, android: {"type":"object","required":["value"],"properties":{"value":{"type":"string"}}}
Event focus on web, ios, android
Event blur on web, ios, android

#### Fields
- length: integer — Number of cells, 1..8; the editor's initial value is 4
- keyboardType?: enum none|text|decimal|numeric|tel|search|email|url — Soft keyboard type; visiblePassword allows letters; default number
- animation?: enum none|scale|slide|fade — Animation of an entered character; default scale
- animationCurve? (nullable): enum linear|easeIn|easeOut|easeInAndOut|easeInBack|easeOutBack|easeInAndOutBack|gentle|quick|bouncy|slow — Animation curve; null for the platform default
- animationDuration?: number — Animation duration in milliseconds; default 150
- obscure?: boolean — Obscures the entered characters; default false
- obscuringCharacter?: text — Character drawn for obscured input; default `•`
- blinkWhenObscuring?: boolean — Shows a character briefly before obscuring it; default false
- blinkDuration?: number — How long a character shows before obscuring, in milliseconds; default 500
- hintCharacter? (nullable): text — Character shown in empty cells; null for none
- hintStyle? (nullable): { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Text style of the hint character; null draws it in textStyle at 40 percent opacity; default null
- cellLabel? (nullable): text — Accessible name of each cell, `{position}` standing for its position from one and `{length}` for the number of cells; null for none; default null
- autofocus?: boolean — Takes focus when the screen opens; default false
- autofill?: boolean — Accepts one-time codes from autofill; default true
- readOnly?: boolean — Prevents editing; default false
- hapticFeedback?: boolean — Plays haptic feedback on input; default false
- alignment?: enum start|end|center|spaceBetween|spaceAround|spaceEvenly — Placement of the cells; default spaceBetween
- fieldShape?: enum box|circle|underline — Cell shape; default box
- fieldWidth?: number — Cell width; default 44
- fieldHeight?: number — Cell height; default 44
- radius?: number — Box only: cell corner radius; default 12
- borderWidth?: number — Cell stroke width; default 2
- activeColor?: color — Stroke of filled cells; default: the platform theme color of this part
- inactiveColor?: color — Stroke of empty cells; default: the platform theme color of this part
- selectedColor?: color — Stroke of the current cell; default: the platform theme color of this part
- backgroundColor? (nullable): color — Background behind the cells; null is transparent
- enableFill?: boolean — Fills the cells with the fill colors; default false
- activeFillColor?: color — Fill only: fill of filled cells; default: the platform theme color of this part
- inactiveFillColor?: color — Fill only: fill of empty cells; default: the platform theme color of this part
- selectedFillColor?: color — Fill only: fill of the current cell; default: the platform theme color of this part
- errorBorderColor?: color — Cell stroke in the error state; default `${theme.colors.error}`
- errorBorderWidth?: number — Cell stroke width in the error state; default 2
- errorTextHeight?: number — Space reserved under the cells for the error text; default 16
- showCursor?: boolean — Shows the cursor; default true
- cursorColor?: color — Cursor color; default: the platform theme color of this part
- textStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Entered character text style; default: the platform text style of this part
- error?: boolean — Draws the element in its error state while true, for an error without a message; a non-empty `errorText` puts it in the error state too; default false
- errorText? (nullable): text — Text shown under the element; a non-empty text puts the element in its error state, an empty one or null shows none; default none
- errorStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Style of the error text; default: 12 pixels at line height 1.66 in errorBorderColor

##### ScreenKitTextStyle - spelled out above, at its first use.

##### ScreenKitShadow - spelled out above, at its first use.

#### What it compiles into
##### element.PinCode (the kit component an element of the kind is drawn by)
Swift / swiftui:
```
struct PinCode: View {
    var length: CGFloat
    var keyboardType: String
    var animation: String
    var animationCurve: String
    var animationDuration: CGFloat
    var obscure: Bool
    var obscuringCharacter: String
    var blinkWhenObscuring: Bool
    var blinkDuration: CGFloat
    var hintCharacter: String?
    var hintStyle: SkTextStyle?
    var cellLabel: String?
    var autofocus: Bool
    var autofill: Bool
    var readOnly: Bool
    var hapticFeedback: Bool
    var alignment: String
    var fieldShape: String
    var fieldWidth: CGFloat
    var fieldHeight: CGFloat
    var radius: CGFloat
    var borderWidth: CGFloat
    var colors: SkPinColors
    var backgroundColor: Color?
    var enableFill: Bool
    var showCursor: Bool
    var cursorColor: Color
    var textStyle: SkTextStyle
    var errorBorderColor: Color
    var errorBorderWidth: CGFloat
    var errorTextHeight: CGFloat
    var error: Bool
    var errorText: String?
    var errorStyle: SkTextStyle?
    var value: String? = nil
    var onValueChange: ((String) -> Void)? = nil
    var onChange: ((Data) -> Void)? = nil
    var onComplete: ((Data) -> Void)? = nil
    var onFocus: (() -> Void)? = nil
    var onBlur: (() -> Void)? = nil

    @Environment(\.skForced) var forced

    @State var local = ""

    @State var revealed: Int? = nil

    @State var taps = 0

    @FocusState var focused: Bool

    /// Keeps the first `count` typed characters, raising `change` and, once every cell is
    /// filled, `complete`; with `blinkWhenObscuring` the character typed last shows until the
    /// blink duration passes.
    func write(_ typed: String, count: Int) {
        let next = String(typed.prefix(count))
        let code = value ?? local
        if next != code && hapticFeedback {
            taps += 1
        }
        revealed =
            obscure && blinkWhenObscuring && next.count > code.count ? next.count - 1 : nil
        local = next
        onValueChange?(next)
        onChange?(skPayload(PinCodeChangeEvent(value: next)))
        if next.count == count {
            onComplete?(skPayload(PinCodeCompleteEvent(value: next)))
        }
    }
```
Imports: import Foundation; import SwiftUI
Runtime helpers: Fields, Typography, Errors

#### Rules the validators hold it to
The same, word for word, as under "element Calendar" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.3.children.8:
```yaml
id: formPin
bind: pin
element: PinCode
props:
  length: '4'
  keyboardType: '"numeric"'
  obscure: 'true'
```

### element CountController
Increments and decrements a number; bind writes the count. Children: none. Supports `bind` to a `state` field. Events: countChange `{ count }`.

#### Facts
Group: Form. Children: none.
Slots: none. Binds a value: true.
Event countChange on web, ios, android: {"type":"object","required":["count"],"properties":{"count":{"type":"number"}}}

#### Fields
- initialValue?: number — Count when the element is not bound; absent is 0
- step?: number — Increment and decrement step; default 1
- min (nullable): number — Lowest count; null for no limit
- max (nullable): number — Highest count; null for no limit
- decrementIcon?: { icon, size?, color? } — Decrement icon; default: the platform icon of this part
- incrementIcon?: { icon, size?, color? } — Increment icon; default: the platform icon of this part
- decrementLabel? (nullable): text — Accessible name of the minus button; no platform names it, so null leaves it unnamed; default null
- incrementLabel? (nullable): text — Accessible name of the plus button; no platform names it, so null leaves it unnamed; default null
- disabledIconColor?: color — Icon color when the limit is reached; default: the platform theme color of this part
- textStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Count text style; default: the platform text style of this part
- decoration?: { shape?, fills?, fillStyle?, strokes?, strokeStyle?, radius?, cornerSmoothing?, effects?, effectStyle? } — Shape, fill, border, gradient and shadows of the controller; default: the platform styling of the element
- elevation?: number — Elevation; default 0
- shadowColor? (nullable): color — Color of the elevation shadow; null uses the platform default

##### ScreenKitIconStyle - spelled out above, at its first use.

##### ScreenKitIconRef - spelled out above, at its first use.

##### ScreenKitTextStyle - spelled out above, at its first use.

##### ScreenKitShadow - spelled out above, at its first use.

##### ScreenKitDecoration - spelled out above, at its first use.

##### ScreenKitSolidPaint - spelled out above, at its first use.

##### ScreenKitGradientPaint - spelled out above, at its first use.

##### ScreenKitLinearGradient - spelled out above, at its first use.

##### ScreenKitGradientStop - One color stop of a gradient
- color: ScreenKitColor, required - Stop color
- position: ScreenKitNumber, required - Stop position along the gradient, 0..1

##### ScreenKitRadialGradient - spelled out above, at its first use.

##### ScreenKitAlignment - spelled out above, at its first use.

##### ScreenKitAngularGradient - spelled out above, at its first use.

##### ScreenKitDiamondGradient - spelled out above, at its first use.

##### ScreenKitImagePaint - spelled out above, at its first use.

##### ScreenKitAssetMediaSource - spelled out above, at its first use.

##### ScreenKitUrlMediaSource - spelled out above, at its first use.

##### ScreenKitRect - spelled out above, at its first use.

##### ScreenKitImageFilters - spelled out above, at its first use.

##### ScreenKitVideoPaint - spelled out above, at its first use.

##### ScreenKitStroke - spelled out above, at its first use.

##### ScreenKitEdgeInsets - spelled out above, at its first use.

##### ScreenKitCornerRadius - spelled out above, at its first use.

##### ScreenKitDropShadowEffect - spelled out above, at its first use.

##### ScreenKitInnerShadowEffect - spelled out above, at its first use.

##### ScreenKitLayerBlurEffect - spelled out above, at its first use.

##### ScreenKitBackgroundBlurEffect - spelled out above, at its first use.

#### What it compiles into
##### element.CountController (the kit component an element of the kind is drawn by)
Swift / swiftui:
```
struct CountController: View {
    var initialValue: CGFloat?
    var step: CGFloat
    var min: CGFloat?
    var max: CGFloat?
    var decrementIcon: SkIconStyle?
    var incrementIcon: SkIconStyle?
    var decrementLabel: String?
    var incrementLabel: String?
    var disabledIconColor: Color
    var textStyle: SkTextStyle
    var value: Double? = nil
    var onValueChange: ((Double) -> Void)? = nil
    var onCountChange: ((Data) -> Void)? = nil

    @State var local: Double? = nil

    /// Moves the count to `next`, writing it and raising `countChange` with it.
    func write(_ next: Double) {
        local = next
        onValueChange?(next)
        onCountChange?(skPayload(CountControllerCountChangeEvent(count: next)))
    }
```
Imports: import Foundation; import SwiftUI
Runtime helpers: Fields, Typography, Icons

#### Rules the validators hold it to
The same, word for word, as under "element Calendar" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.3.children.9:
```yaml
id: formQuantity
bind: quantity
element: CountController
props:
  step: '1'
  min: '1'
  max: '10'
```

### element ChoiceGroup
A list or grid of selectable options bound to one state field: each option is a box with a label and optionally a description, a trailing text, a badge, an emoji or an icon; a tap selects it, and with multiSelect toggles it. bind writes the selected value (a list when multiSelect). Children: none. Supports `bind` to a `state` field. Events: change `{ value, values }`.

#### Facts
The same, word for word, as under "element ChoiceChips" above.

#### Fields
- items: kind: options|source — The options listed, static or read from an expression
- multiSelect?: boolean — Lets several options be selected; a tap toggles one; default false
- allowDeselect?: boolean — Single selection only: a tap on the selected option clears it; default false
- disabled?: boolean — Disables every option; default false
- disabledOpacity?: number — Opacity of the options while disabled, 0 to 1; default 0.45
- layout?: enum list|grid — One option per row, or a grid; default list
- columns?: responsiveNumber — Grid only: options per row; default 2
- spacing?: number — Gap between options in logical pixels; default 12
- contentAlignment?: enum start|center|end — Placement of the option content across the option; default start
- indicator?: enum none|check|radio|checkbox — The selection mark of an option; default none
- indicatorPosition?: enum start|end — List only: the side of the option the selection mark sits on; default end
- equalHeights?: boolean — Gives every option the height of the tallest one, so the rows and tiles line up; default false
- indicatorSize? (nullable): number — Side of the selection mark in logical pixels; null draws a check box at 22 and a radio or check mark at 26
- indicatorColor?: color — Color of the selection mark; default `${theme.colors.primary}`
- unselectedIndicatorColor?: color — Ring of the radio and checkbox marks of an option not selected; default `rgba(128, 128, 128, 0.45)`
- indicatorCheckColor?: color — Check inside the filled checkbox mark of a selected option; default `#FFFFFF`
- optionStyle?: { decoration?, padding?, minHeight?, labelStyle?, descriptionStyle?, trailingStyle?, trailingCaptionStyle?, emojiSize?, imageSize?, imageRadius? } — Look of an option that is not selected; default: every field at its default
- selectedStyle?: { decoration?, padding?, minHeight?, labelStyle?, descriptionStyle?, trailingStyle?, trailingCaptionStyle?, emojiSize?, imageSize?, imageRadius? } — Look of a selected option; default: every field at its default
- badgeColor?: color — Fill of an option badge; default `${theme.colors.primary}`
- badgeTextStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Badge text style; default: the platform text style of this part
- error?: boolean — Draws the element in its error state while true, for an error without a message; a non-empty `errorText` puts it in the error state too; default false
- errorText? (nullable): text — Text shown under the element; a non-empty text puts the element in its error state, an empty one or null shows none; default none
- errorStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Style of the error text; default: 12 pixels at line height 1.66 in `${theme.colors.error}`

##### ScreenKitStaticChoiceItems - Static choice options, in the order they are shown
- kind: one of "options", required - Choice items kind
- options: ScreenKitChoiceOptionsList, required - The options, in display order; at least one, no two with the same value

##### ScreenKitChoiceOption - One option of a choice group
- value: ScreenKitText, required - Option value, the string written to the bound field and sent in events
- label: ScreenKitText, required - Main text of the option
- description: ScreenKitText, optional, nullable: true - Secondary text under the label; null for none
- trailing: ScreenKitText, optional, nullable: true - Text at the end of the option, such as a price; null for none
- trailingCaption: ScreenKitText, optional, nullable: true - Small text under the trailing text, such as a price per week; null for none
- badge: ScreenKitText, optional, nullable: true - Short tag over the top edge of the option; null for none
- image: ScreenKitMediaSource, optional, nullable: true - Picture shown before the label in a list, or above it in a grid, in place of the emoji and the icon; null for none
- emoji: ScreenKitText, optional, nullable: true - Emoji shown before the label in a list, or large above it in a grid; null for none
- icon: ScreenKitIconRef, optional, nullable: true - Icon shown before the label; null for none
- disabled: ScreenKitBoolean, optional - Disables this option; default false

##### ScreenKitAssetMediaSource - spelled out above, at its first use.

##### ScreenKitUrlMediaSource - spelled out above, at its first use.

##### ScreenKitIconRef - spelled out above, at its first use.

##### ScreenKitSourceChoiceItems - Choice options read at runtime from an expression
- kind: one of "source", required - Choice items kind
- expression: string, required - `${...}` expression evaluating to a list of option objects `{ value, label, description?, trailing?, trailingCaption?, badge?, emoji? }`

##### ScreenKitChoiceOptionStyle - The look of a choice option in one selection state
- decoration: ScreenKitDecoration, optional - Fill, border, corner radii and shadows of the option; default: the platform styling of the element
- padding: ScreenKitEdgeInsets, optional - Spacing inside the option; default 16 on every side
- minHeight: ScreenKitNumber, optional - Lowest height of the option in logical pixels; default 56
- labelStyle: ScreenKitTextStyle, optional - Label text style; default: the platform text style of this part
- descriptionStyle: ScreenKitTextStyle, optional - Description text style; default: the platform text style of this part
- trailingStyle: ScreenKitTextStyle, optional - Trailing text style; default: the platform text style of this part
- trailingCaptionStyle: ScreenKitTextStyle, optional - Trailing caption text style; default: the platform text style of this part
- emojiSize: ScreenKitNumber, optional - Emoji size in logical pixels; default 22 in a list and 40 in a grid
- imageSize: ScreenKitNumber, optional - Height of the option picture in logical pixels, its width following the picture; default 40 in a list and 96 in a grid
- imageRadius: ScreenKitCornerRadius, optional - Corner radii of the option picture; default 0

##### ScreenKitDecoration - spelled out above, at its first use.

##### ScreenKitSolidPaint - spelled out above, at its first use.

##### ScreenKitGradientPaint - spelled out above, at its first use.

##### ScreenKitLinearGradient - spelled out above, at its first use.

##### ScreenKitGradientStop - One color stop of a gradient
- color: ScreenKitColor, required - Stop color
- position: ScreenKitNumber, required - Stop position along the gradient, 0..1

##### ScreenKitRadialGradient - spelled out above, at its first use.

##### ScreenKitAlignment - spelled out above, at its first use.

##### ScreenKitAngularGradient - spelled out above, at its first use.

##### ScreenKitDiamondGradient - spelled out above, at its first use.

##### ScreenKitImagePaint - spelled out above, at its first use.

##### ScreenKitRect - spelled out above, at its first use.

##### ScreenKitImageFilters - spelled out above, at its first use.

##### ScreenKitVideoPaint - spelled out above, at its first use.

##### ScreenKitStroke - spelled out above, at its first use.

##### ScreenKitEdgeInsets - spelled out above, at its first use.

##### ScreenKitCornerRadius - spelled out above, at its first use.

##### ScreenKitDropShadowEffect - spelled out above, at its first use.

##### ScreenKitInnerShadowEffect - spelled out above, at its first use.

##### ScreenKitLayerBlurEffect - spelled out above, at its first use.

##### ScreenKitBackgroundBlurEffect - spelled out above, at its first use.

##### ScreenKitTextStyle - spelled out above, at its first use.

##### ScreenKitShadow - spelled out above, at its first use.

#### What it compiles into
##### element.ChoiceGroup (the kit component an element of the kind is drawn by)
Swift / swiftui:
```
struct ChoiceGroup: View {
    var error: Bool
    var errorText: String?
    var errorStyle: SkTextStyle?
    var errorColor: Color
    var options: [SkChoiceOption]
    var multiSelect: Bool
    var allowDeselect: Bool
    var disabled: Bool
    var disabledOpacity: CGFloat
    var layout: String
    var columns: CGFloat
    var spacing: CGFloat
    var contentAlignment: String
    var indicator: String
    var indicatorPosition: String
    var equalHeights: Bool
    var indicatorSize: CGFloat?
    var indicatorColor: Color
    var unselectedIndicatorColor: Color
    var indicatorCheckColor: Color
    var badgeColor: Color
    var badgeTextStyle: SkTextStyle
    var optionStyle: SkOptionLook
    var selectedStyle: SkOptionLook
    var value: String? = nil
    var onValueChange: ((String) -> Void)? = nil
    var values: [String]? = nil
    var onValuesChange: (([String]) -> Void)? = nil
    var onChange: ((Data) -> Void)? = nil

    @State var local: [String]? = nil

    /// The selection: the bound field's, else the own one.
    var selected: [String] {
        values ?? value.map { skSelection($0) } ?? local ?? []
    }

    /// Selects `picked` (or toggles it under `multiSelect`), writing the selection and raising
    /// `change` with it and every selected value.
    func select(_ picked: String) {
        let next = skNextSelection(
            selected,
            picked,
            multiple: multiSelect,
            allowDeselect: allowDeselect
        )
        local = next
        onValuesChange?(next)
        onValueChange?(next.first ?? "")
        let ordered = options.map(\.value).filter { item in next.contains(item) }
        onChange?(skPayload(ChoiceGroupChangeEvent(value: picked, values: ordered)))
    }
```
Imports: import Foundation; import SwiftUI
Runtime helpers: Fields, Typography, Icons, Errors

#### Rules the validators hold it to
The same, word for word, as under "element DropDown" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.3.children.10:
```yaml
id: formColor
bind: color
element: ChoiceGroup
props:
  items:
    kind: options
    options:
      - value: '"indigo"'
        label: '"Indigo"'
        description: '"The shop colour"'
      - value: '"teal"'
        label: '"Teal"'
        description: '"Calm and fresh"'
  layout: '"list"'
  indicator: '"radio"'
```

### element WheelPicker
One or several scrolling wheels side by side, such as a number and a unit; each column snaps to the item in the selection band and writes its value to its own `state` field. Children: none. Events: change `{ column, value }`.

#### Facts
Group: Form. Children: none.
Slots: none. Binds a value: false.
Event change on web, ios, android: {"type":"object","required":["column","value"],"properties":{"column":{"description":"0-based index of the column that settled on a new item","type":"integer"},"value":{"description":"The value of the item, the number of a range column written as text","type":"string"}}}

#### Fields
- columns: list of { bind, items, loop?, flex? } — The wheels, left to right
- itemHeight?: number — Height of one item in logical pixels; default 44
- visibleItems?: number — Items shown at once, the selected one in the middle; an odd number; default 5
- spacing?: number — Gap between the columns in logical pixels; default 12
- textStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Text style of the items around the selection; default: the platform text style of this part
- selectedTextStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Text style of the selected item; default: the platform text style of this part
- selectionDecoration?: { shape?, fills?, fillStyle?, strokes?, strokeStyle?, radius?, cornerSmoothing?, effects?, effectStyle? } — Fill, border and corner radii of the selection band of each column; default: the platform styling of the element
- fadeExtent?: number — Share of the height of each wheel faded out at its top and at its bottom, 0 to 0.5; default 0.3
- disabled?: boolean — Disables every column; default false
- disabledOpacity?: number — Opacity of the wheels while disabled, 0 to 1; default 1
- separator?: text — Text between neighbouring columns, such as `":"` for a time or `"/"` for a date; absent for none
- separatorStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Separator text style; default: the selected text style

##### ScreenKitWheelColumn - One wheel of a wheel picker
- bind: string, required - Path of the `state` field the column reads its selection from and writes it to, e.g. `weight`; a number for range items, a string for options and source items
- items: ScreenKitWheelItems, required - What the wheel lists
- loop: ScreenKitBoolean, optional - Wraps around after the last item; default false
- flex: ScreenKitNumber, optional - Share of the width the column takes against the other columns; default 1

##### ScreenKitRangeWheelItems - Numbers from min to max by step; the selection is written as a number
- kind: one of "range", required - Wheel items kind
- min: ScreenKitNumber, required - First number
- max: ScreenKitNumber, required - Last number, reached when the step divides the run
- step: ScreenKitNumber, optional - Distance between two numbers, above 0; default 1
- suffix: ScreenKitText, optional, nullable: true - Text drawn after every number, such as a unit; null for none

##### ScreenKitStaticOptionItems - spelled out above, at its first use.

##### ScreenKitOption - spelled out above, at its first use.

##### ScreenKitIconRef - spelled out above, at its first use.

##### ScreenKitSourceOptionItems - spelled out above, at its first use.

##### ScreenKitTextStyle - spelled out above, at its first use.

##### ScreenKitShadow - spelled out above, at its first use.

##### ScreenKitDecoration - spelled out above, at its first use.

##### ScreenKitSolidPaint - spelled out above, at its first use.

##### ScreenKitGradientPaint - spelled out above, at its first use.

##### ScreenKitLinearGradient - spelled out above, at its first use.

##### ScreenKitGradientStop - One color stop of a gradient
- color: ScreenKitColor, required - Stop color
- position: ScreenKitNumber, required - Stop position along the gradient, 0..1

##### ScreenKitRadialGradient - spelled out above, at its first use.

##### ScreenKitAlignment - spelled out above, at its first use.

##### ScreenKitAngularGradient - spelled out above, at its first use.

##### ScreenKitDiamondGradient - spelled out above, at its first use.

##### ScreenKitImagePaint - spelled out above, at its first use.

##### ScreenKitAssetMediaSource - spelled out above, at its first use.

##### ScreenKitUrlMediaSource - spelled out above, at its first use.

##### ScreenKitRect - spelled out above, at its first use.

##### ScreenKitImageFilters - spelled out above, at its first use.

##### ScreenKitVideoPaint - spelled out above, at its first use.

##### ScreenKitStroke - spelled out above, at its first use.

##### ScreenKitEdgeInsets - spelled out above, at its first use.

##### ScreenKitCornerRadius - spelled out above, at its first use.

##### ScreenKitDropShadowEffect - spelled out above, at its first use.

##### ScreenKitInnerShadowEffect - spelled out above, at its first use.

##### ScreenKitLayerBlurEffect - spelled out above, at its first use.

##### ScreenKitBackgroundBlurEffect - spelled out above, at its first use.

#### What it compiles into
##### element.WheelPicker (the kit component an element of the kind is drawn by)
Swift / swiftui:
```
struct WheelPicker: View {
    var columns: [SkWheelColumn]
    var itemHeight: CGFloat
    var visibleItems: CGFloat
    var spacing: CGFloat
    var textStyle: SkTextStyle
    var selectedTextStyle: SkTextStyle
    var selectionDecoration: SkDecoration
    var fadeExtent: CGFloat
    var disabled: Bool
    var disabledOpacity: CGFloat
    var separator: String?
    var separatorStyle: SkTextStyle?
    var onChange: ((Data) -> Void)? = nil

    /// Writes the item a wheel settled on to its bound field and raises `change` with it.
    private func settle(column: SkWheelColumn, index: Int, item: SkWheelItem) {
        switch column {
        case let .range(range):
            range.onValueChange?(item.number ?? 0)
        case let .options(options):
            options.onValueChange?(item.text)
        }
        onChange?(skPayload(WheelPickerChangeEvent(column: Int64(index), value: item.text)))
    }
```
Imports: import Foundation; import SwiftUI
Runtime helpers: Fields, Typography

#### Rules the validators hold it to
- Refused with "Add a column": A WheelPicker has at least one column; a numeric column steps by a number above 0.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.3.children.11:
```yaml
id: formTime
element: WheelPicker
props:
  columns:
    - bind: hour
      items:
        kind: range
        min: '0'
        max: '23'
        step: '1'
      loop: 'true'
    - bind: minute
      items:
        kind: range
        min: '0'
        max: '59'
        step: '5'
        suffix: '" min"'
      loop: 'true'
  visibleItems: '3'
```

### element DrawingPad
A freehand drawing pad, such as for a signature or a sketch. Children: none. Events: change `{ isEmpty }`.

#### Facts
Group: Form. Children: none.
Slots: none. Binds a value: false.
Event change on web, ios, android: {"type":"object","required":["isEmpty"],"properties":{"isEmpty":{"type":"boolean"}}}

#### Fields
- penColor?: color — Stroke color; default `#000000`
- penStrokeWidth?: number — Stroke width; default 2
- backgroundColor?: color — Pad background; default: the platform theme color of this part
- exportBackgroundColor?: color — Background of the exported image; default: the platform theme color of this part


#### What it compiles into
##### element.DrawingPad (the kit component an element of the kind is drawn by)
Swift / swiftui:
```
struct DrawingPad: View {
    var penColor: Color
    var penStrokeWidth: CGFloat
    var backgroundColor: Color
    var onChange: ((Data) -> Void)? = nil

    @State var strokes: [[CGPoint]] = []

    @State var current: [CGPoint] = []
```
Imports: import Foundation; import SwiftUI

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Home.tree.children.11:
```yaml
id: signature
layout:
  height:
    base:
      unit: '"px"'
      value: '160'
element: DrawingPad
props:
  penColor: '"#14181B"'
  penStrokeWidth: '3'
```

### element component
An instance of a component of this graph or of a ScreenKit dependency, used through the component's interface alone: its input, its callbacks, its events and the slots its tree declares. The `events` keys are the events the component declares, each handler receiving the declared payload as `event`. Children: the component slots (`slots`), keyed by the slot names the component tree declares.

#### Facts
Group: Composition. Children: slots.
Slots: none. Binds a value: false.

#### Fields
- ref: string — The component, `#/Name` in this graph or `versionId.yaml#/Name` in a direct ScreenKit dependency
- input: string — `${...}` expression giving the component input; it must satisfy the component input type
- callbacks: map of string — Component callback names wired to callbacks in scope (screen callbacks, `state.set`, `stores.<Name>.set`)
- slots: map of {  } — Content placed into the slots the component exposes; empty for none

##### ScreenKitElement - One element of a screen or component tree, discriminated by `element`: a core element by name, a component instance, a driver catalog component or a component slot
One of: ScreenKitRowElement, ScreenKitColumnElement, ScreenKitStackElement, ScreenKitFlexElement, ScreenKitWrapElement, ScreenKitContainerElement, ScreenKitCardElement, ScreenKitListViewElement, ScreenKitGridViewElement, ScreenKitStaggeredViewElement, ScreenKitListTileElement, ScreenKitPageViewElement, ScreenKitTabBarElement, ScreenKitCarouselElement, ScreenKitSwipeableStackElement, ScreenKitExpandableElement, ScreenKitFlippableCardElement, ScreenKitDataTableElement, ScreenKitDividerElement, ScreenKitVerticalDividerElement, ScreenKitSpacerElement, ScreenKitSafeAreaElement, ScreenKitAspectRatioElement, ScreenKitInteractiveViewerElement, ScreenKitStickyHeaderElement, ScreenKitScaffoldElement, ScreenKitConditionalBuilderElement, ScreenKitTextElement, ScreenKitRichTextElement, ScreenKitImageElement, ScreenKitCircleImageElement, ScreenKitIconElement, ScreenKitVectorElement, ScreenKitIconButtonElement, ScreenKitToggleIconElement, ScreenKitButtonElement, ScreenKitBadgeElement, ScreenKitBarcodeElement, ScreenKitBlurElement, ScreenKitCalendarElement, ScreenKitChartElement, ScreenKitDraggableElement, ScreenKitDragTargetElement, ScreenKitMarkdownElement, ScreenKitMediaDisplayElement, ScreenKitMouseRegionElement, ScreenKitProgressBarElement, ScreenKitTooltipElement, ScreenKitTransformElement, ScreenKitWebViewElement, ScreenKitAdBannerElement, ScreenKitLottieAnimationElement, ScreenKitRiveAnimationElement, ScreenKitAudioPlayerElement, ScreenKitVideoPlayerElement, ScreenKitPdfViewerElement, ScreenKitMapElement, ScreenKitStaticMapElement, ScreenKitPlacePickerElement, ScreenKitTimerElement, ScreenKitAppBarElement, ScreenKitFloatingActionButtonElement, ScreenKitDrawerElement, ScreenKitEndDrawerElement, ScreenKitNavBarElement, ScreenKitBottomSheetElement, ScreenKitDialogElement, ScreenKitSnackBarElement, ScreenKitTextFieldElement, ScreenKitDropDownElement, ScreenKitLanguageSelectorElement, ScreenKitRadioButtonElement, ScreenKitCheckboxElement, ScreenKitCheckboxListTileElement, ScreenKitCheckboxGroupElement, ScreenKitSwitchElement, ScreenKitSwitchListTileElement, ScreenKitChoiceChipsElement, ScreenKitSliderElement, ScreenKitRatingBarElement, ScreenKitPinCodeElement, ScreenKitCountControllerElement, ScreenKitChoiceGroupElement, ScreenKitWheelPickerElement, ScreenKitDrawingPadElement, ScreenKitComponentElement, ScreenKitDriverElement, ScreenKitSlotElement


#### What it compiles into
##### element.component (heroRibbon (dsl-screen-kit-ios))
DSL:
```
id: heroRibbon
element: component
ref: '#/Ribbon'
input: '${{ "label": "Sale", "size": { "base": 24, "tablet": 32 } }}'
callbacks: {}
slots: {}
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/Screens/Screens.Home.swift
                                    id: "heroRibbon",
                                    placement: SkPlacement(
                                        stack: SkStackPlacement(alignment: SkAlignment(x: 0, y: 0))
                                    ),
                                    contains: true
                                ) {
                                    DslScreenKitIosScreenKit::Components.Ribbon(
                                        input: DslScreenKitIosScreenKit::Components.Ribbon.Input(
                                            label: "Sale",
                                            size: DslScreenKitIosScreenKit::Components.Ribbon
                                                .InputSize(
                                                    base: 24.0,
                                                    tablet: 32.0
                                                )
                                        ),
                                        callbacks:
                                            DslScreenKitIosScreenKit::Components.Ribbon.Callbacks(),
                                        events: DslScreenKitIosScreenKit::Components.Ribbon.Events()
                                    )
                                }
                                Host(
```

#### Rules the validators hold it to
- Refused with "Component "#/ProductCard" is not in the theme of the graph": `ref` is `#/Name` of a component of the graph's theme (`list_theme_entries`) or `<versionId>.yaml#/Name` of one of a direct ScreenKit dependency's theme.
- Refused with "ProductCard exposes no slot footer": `slots` fills only the slots the component or the driver entry declares, by name.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-default-theme-android.yaml at theme.templates.Loading.value.tree.slots.body.children.0.children.0.children.0:
```yaml
id: chatArt
element: component
ref: '#/ChatArt'
input: ${void}
callbacks: {}
slots: {}
```

### element driver
A component of the UI driver catalog bound to the graph (`mui.Button`, `m3.Card`), validated against the catalog entry: props against its property schema, `events` keys against its events, children against its arity. It carries only what the catalog entry declares; size, placement and visibility come from a core element or the driver's own box component around it.

#### Facts
Group: Composition. Children: multi.
Slots: none. Binds a value: false.

#### Fields
- driver: enum mui|m3 — Driver catalog; must equal the driver of the graph version
- ref: string — Catalog entry, `<driver>.<Component>`, e.g. `mui.Button`
- slots: map of {  } — Named children for slotted catalog components; empty otherwise

##### ScreenKitElement - spelled out above, at its first use.

#### What it compiles into
Each placement shows one driver component.
Not emitted for Swift / swiftui: the emitter emits it only for TypeScript / react, Kotlin / compose.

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

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at theme.components.ProductCard.tree.child.children.4:
```yaml
id: cardAction
element: slot
name: action
```
