---
name: knowledge-every-core-element-on-android-kotlin-jet-0c208492-p1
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
Kotlin / compose:
```
fun RatingBar(
    interactive: Boolean,
    initialValue: Float?,
    itemCount: Float,
    itemSize: Float,
    icon: SkIconRef,
    ratedColor: Color,
    unratedColor: Color,
    itemPadding: SkInsets,
    axis: String,
    allowHalf: Boolean,
    starLabel: String?,
    value: Double? = null,
    onValueChange: ((Double) -> Unit)? = null,
    onChange: ((JsonElement) -> Unit)? = null,
) {
```
Imports: import androidx.compose.foundation.gestures.detectTapGestures; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.Column; import androidx.compose.foundation.layout.Row; import androidx.compose.foundation.layout.padding; import androidx.compose.runtime.Composable; import androidx.compose.runtime.getValue; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.remember; import androidx.compose.runtime.setValue; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.drawWithContent; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.drawscope.clipRect; import androidx.compose.ui.input.pointer.pointerInput; import androidx.compose.ui.platform.LocalConfiguration; import androidx.compose.ui.semantics.contentDescription; import androidx.compose.ui.semantics.semantics; import androidx.compose.ui.unit.dp; import com.github.primegraph.core.runtime.*; import kotlin.math.roundToInt; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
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
Kotlin / compose:
```
fun PinCode(
    length: Float,
    keyboardType: String,
    animation: String,
    animationCurve: String,
    animationDuration: Float,
    obscure: Boolean,
    obscuringCharacter: String,
    blinkWhenObscuring: Boolean,
    blinkDuration: Float,
    hintCharacter: String?,
    hintStyle: SkTextStyle?,
    cellLabel: String?,
    autofocus: Boolean,
    autofill: Boolean,
    readOnly: Boolean,
    hapticFeedback: Boolean,
    alignment: String,
    fieldShape: String,
    fieldWidth: Float,
    fieldHeight: Float,
    radius: Float,
    borderWidth: Float,
    colors: SkPinColors,
    backgroundColor: Color?,
    enableFill: Boolean,
    showCursor: Boolean,
    cursorColor: Color,
    textStyle: SkTextStyle,
    errorBorderColor: Color,
    errorBorderWidth: Float,
    errorTextHeight: Float,
    error: Boolean,
    errorText: String?,
    errorStyle: SkTextStyle?,
    value: String? = null,
    onValueChange: ((String) -> Unit)? = null,
    onChange: ((JsonElement) -> Unit)? = null,
    onComplete: ((JsonElement) -> Unit)? = null,
    onFocus: (() -> Unit)? = null,
    onBlur: (() -> Unit)? = null,
) {
```
Imports: import androidx.compose.animation.core.Animatable; import androidx.compose.animation.core.AnimationSpec; import androidx.compose.animation.core.CubicBezierEasing; import androidx.compose.animation.core.spring; import androidx.compose.animation.core.tween; import androidx.compose.foundation.background; import androidx.compose.foundation.border; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.Row; import androidx.compose.foundation.layout.height; import androidx.compose.foundation.layout.size; import androidx.compose.foundation.layout.width; import androidx.compose.foundation.shape.CircleShape; import androidx.compose.foundation.shape.RoundedCornerShape; import androidx.compose.foundation.text.BasicTextField; import androidx.compose.foundation.text.KeyboardOptions; import androidx.compose.foundation.text.input.InputTransformation; import androidx.compose.foundation.text.input.TextFieldBuffer; import androidx.compose.foundation.text.input.TextFieldDecorator; import androidx.compose.foundation.text.input.TextFieldLineLimits; import androidx.compose.foundation.text.input.TextFieldState; import androidx.compose.foundation.text.input.delete; import androidx.compose.foundation.text.input.setTextAndPlaceCursorAtEnd; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.getValue; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.remember; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.setValue; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.autofill.ContentType; import androidx.compose.ui.draw.alpha; import androidx.compose.ui.draw.drawBehind; import androidx.compose.ui.focus.FocusRequester; import androidx.compose.ui.focus.focusRequester; import androidx.compose.ui.focus.onFocusChanged; import androidx.compose.ui.geometry.Offset; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.graphicsLayer; import androidx.compose.ui.hapticfeedback.HapticFeedbackType; import androidx.compose.ui.layout.Layout; import androidx.compose.ui.platform.LocalHapticFeedback; import androidx.compose.ui.semantics.contentDescription; import androidx.compose.ui.semantics.contentType; import androidx.compose.ui.semantics.semantics; import androidx.compose.ui.unit.Constraints; import androidx.compose.ui.unit.dp; import com.github.primegraph.core.runtime.*; import kotlin.math.roundToInt; import kotlin.math.roundToLong; import kotlinx.coroutines.delay; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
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
Kotlin / compose:
```
fun CountController(
    initialValue: Float?,
    step: Float,
    min: Float?,
    max: Float?,
    decrementIcon: SkIconStyle?,
    incrementIcon: SkIconStyle?,
    decrementLabel: String?,
    incrementLabel: String?,
    disabledIconColor: Color,
    textStyle: SkTextStyle,
    value: Double? = null,
    onValueChange: ((Double) -> Unit)? = null,
    onCountChange: ((JsonElement) -> Unit)? = null,
) {
```
Imports: import androidx.compose.foundation.clickable; import androidx.compose.foundation.layout.Arrangement; import androidx.compose.foundation.layout.Row; import androidx.compose.foundation.layout.padding; import androidx.compose.runtime.Composable; import androidx.compose.runtime.getValue; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.remember; import androidx.compose.runtime.setValue; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.semantics.Role; import androidx.compose.ui.semantics.contentDescription; import androidx.compose.ui.semantics.semantics; import androidx.compose.ui.unit.dp; import com.github.primegraph.core.runtime.*; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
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
Kotlin / compose:
```
fun ChoiceGroup(
    error: Boolean,
    errorText: String?,
    errorStyle: SkTextStyle?,
    errorColor: Color,
    options: List<SkChoiceOption>,
    multiSelect: Boolean,
    allowDeselect: Boolean,
    disabled: Boolean,
    disabledOpacity: Float,
    layout: String,
    columns: Float,
    spacing: Float,
    contentAlignment: String,
    indicator: String,
    indicatorPosition: String,
    equalHeights: Boolean,
    indicatorSize: Float?,
    indicatorColor: Color,
    unselectedIndicatorColor: Color,
    indicatorCheckColor: Color,
    badgeColor: Color,
    badgeTextStyle: SkTextStyle,
    optionStyle: SkOptionLook,
    selectedStyle: SkOptionLook,
    value: String? = null,
    onValueChange: ((String) -> Unit)? = null,
    values: List<String>? = null,
    onValuesChange: ((List<String>) -> Unit)? = null,
    onChange: ((JsonElement) -> Unit)? = null,
) {
```
Imports: import androidx.compose.foundation.Canvas; import androidx.compose.foundation.Image; import androidx.compose.foundation.background; import androidx.compose.foundation.border; import androidx.compose.foundation.layout.Arrangement; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.BoxScope; import androidx.compose.foundation.layout.Column; import androidx.compose.foundation.layout.IntrinsicSize; import androidx.compose.foundation.layout.Row; import androidx.compose.foundation.layout.Spacer; import androidx.compose.foundation.layout.defaultMinSize; import androidx.compose.foundation.layout.fillMaxHeight; import androidx.compose.foundation.layout.fillMaxWidth; import androidx.compose.foundation.layout.height; import androidx.compose.foundation.layout.padding; import androidx.compose.foundation.layout.size; import androidx.compose.foundation.layout.wrapContentHeight; import androidx.compose.foundation.selection.selectable; import androidx.compose.foundation.shape.CircleShape; import androidx.compose.foundation.shape.RoundedCornerShape; import androidx.compose.foundation.text.BasicText; import androidx.compose.runtime.Composable; import androidx.compose.runtime.getValue; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.remember; import androidx.compose.runtime.setValue; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.alpha; import androidx.compose.ui.draw.clip; import androidx.compose.ui.geometry.Offset; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.StrokeCap; import androidx.compose.ui.graphics.StrokeJoin; import androidx.compose.ui.graphics.drawscope.Stroke; import androidx.compose.ui.graphics.drawscope.scale; import androidx.compose.ui.graphics.vector.PathParser; import androidx.compose.ui.layout.ContentScale; import androidx.compose.ui.layout.layout; import androidx.compose.ui.text.TextStyle; import androidx.compose.ui.unit.dp; import androidx.compose.ui.unit.sp; import com.github.primegraph.core.runtime.*; import kotlin.math.roundToInt; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.decodeFromJsonElement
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
Kotlin / compose:
```
fun WheelPicker(
    columns: List<SkWheelColumn>,
    itemHeight: Float,
    visibleItems: Float,
    spacing: Float,
    textStyle: SkTextStyle,
    selectedTextStyle: SkTextStyle,
    selectionDecoration: SkDecoration,
    fadeExtent: Float,
    disabled: Boolean,
    disabledOpacity: Float,
    separator: String?,
    separatorStyle: SkTextStyle?,
    onChange: ((JsonElement) -> Unit)? = null,
) {
```
Imports: import androidx.compose.foundation.gestures.snapping.rememberSnapFlingBehavior; import androidx.compose.foundation.layout.Arrangement; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.PaddingValues; import androidx.compose.foundation.layout.Row; import androidx.compose.foundation.layout.RowScope; import androidx.compose.foundation.layout.fillMaxWidth; import androidx.compose.foundation.layout.height; import androidx.compose.foundation.layout.offset; import androidx.compose.foundation.lazy.LazyColumn; import androidx.compose.foundation.lazy.itemsIndexed; import androidx.compose.foundation.lazy.rememberLazyListState; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.getValue; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.remember; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.setValue; import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.alpha; import androidx.compose.ui.draw.drawWithContent; import androidx.compose.ui.graphics.BlendMode; import androidx.compose.ui.graphics.Brush; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.CompositingStrategy; import androidx.compose.ui.graphics.graphicsLayer; import androidx.compose.ui.unit.dp; import com.github.primegraph.core.runtime.*; import kotlin.math.roundToInt; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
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
Kotlin / compose:
```
fun DrawingPad(
    penColor: Color,
    penStrokeWidth: Float,
    backgroundColor: Color,
    onChange: ((JsonElement) -> Unit)? = null,
) {
```
Imports: import androidx.compose.foundation.Canvas; import androidx.compose.foundation.background; import androidx.compose.foundation.gestures.detectDragGestures; import androidx.compose.foundation.layout.fillMaxSize; import androidx.compose.foundation.layout.heightIn; import androidx.compose.runtime.Composable; import androidx.compose.runtime.getValue; import androidx.compose.runtime.mutableStateListOf; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.remember; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.setValue; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.clipToBounds; import androidx.compose.ui.geometry.Offset; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.Path; import androidx.compose.ui.graphics.StrokeCap; import androidx.compose.ui.graphics.StrokeJoin; import androidx.compose.ui.graphics.drawscope.Stroke; import androidx.compose.ui.input.pointer.pointerInput; import androidx.compose.ui.unit.dp; import com.github.primegraph.core.runtime.*; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement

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
##### element.component (productItem (dsl-screen-kit-android))
DSL:
```
id: productItem
element: component
ref: '#/ProductCardSizeCompact'
input: '${{ "product": product }}'
callbacks:
  onAdd: stores.Cart.set
slots:
  action:
    id: productAdd
    element: Button
    props:
      text: '"Add"'
      variant: '"tonal"'
events:
  opened:
    routes:
      - target:
          kind: screen
          screen: '#/Product'
          input: '${{ "productId": event.productId }}'
          presentation: '"push"'
          transition:
            kind: '"slideLeft"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.components.ProductCardSizeCompact as DslScreenKitAndroidScreenKitProductCardSizeCompact
...
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Product as DslScreenKitAndroidScreenKitProduct
...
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
                                            ),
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
                                                            ),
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
                                                    }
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
                                                        )
                                                    }
                                                },
                                            ),
                                        )
                                    }
                                }
...
                                                val x17 = DslScreenKitAndroidLogicFrontendLoadHome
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
                                            } catch (x14: Throwable) {
...
                                                    x14 is kotlinx.coroutines.CancellationException
...
                                                    throw x14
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
                                                } catch (x16: Throwable) {
...
                                                        x16 is kotlinx.coroutines.CancellationException
...
                                                        throw x16
...
                                                            x16,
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
                                            } catch (x21: Throwable) {
...
                                                    x21 is kotlinx.coroutines.CancellationException
...
                                                    throw x21
...
                                                        x21,
...
                                                val x25 = DslScreenKitAndroidLogicFrontendCheckout
...
                                                    x25,
...
                                            } catch (x26: Throwable) {
...
                                                    x26 is kotlinx.coroutines.CancellationException
...
                                                    throw x26
...
                                                        x26,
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
                                            } catch (x27: Throwable) {
...
                                                    x27 is kotlinx.coroutines.CancellationException
...
                                                    throw x27
...
                                                        x27,
...
                                            } catch (x28: Throwable) {
...
                                                    x28 is kotlinx.coroutines.CancellationException
...
                                                    throw x28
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
                                            } catch (x30: Throwable) {
...
                                                    x30 is kotlinx.coroutines.CancellationException
...
                                                    throw x30
...
                                                        x30,
...
                                    onDismiss = latestPayloadEvent(scope) { x32 ->
...
                                            Validators.check5(x32, "event")
                                        } catch (x33: Throwable) {
                                            if (x33 is kotlinx.coroutines.CancellationException) {
                                                throw x33
...
                                                    x33,
...
                                        } catch (x31: Throwable) {
                                            if (x31 is kotlinx.coroutines.CancellationException) {
                                                throw x31
...
                                                    x31,
...
                                    onDismiss = latestPayloadEvent(scope) { x35 ->
...
                                            Validators.check6(x35, "event")
                                        } catch (x36: Throwable) {
                                            if (x36 is kotlinx.coroutines.CancellationException) {
                                                throw x36
...
                                                    x36,
...
                                        } catch (x34: Throwable) {
                                            if (x34 is kotlinx.coroutines.CancellationException) {
                                                throw x34
...
                                                    x34,
...
                                    val x41: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x38 ->
...
                                                Validators.check2(x38, "event")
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
                                            } catch (x37: Throwable) {
...
                                                    x37 is kotlinx.coroutines.CancellationException
...
                                                    throw x37
...
                                                        x37,
...
                                        onValueChange = { x40 ->
                                            x41(skPayload(M3TextFieldChangeEvent(`value` = x40)))
...
                                    val x46: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x43 ->
...
                                                Validators.check8(x43, "event")
...
                                                        x43,
...
                                            } catch (x44: Throwable) {
...
                                                    x44 is kotlinx.coroutines.CancellationException
...
                                                    throw x44
...
                                                        x44,
...
                                            } catch (x42: Throwable) {
...
                                                    x42 is kotlinx.coroutines.CancellationException
...
                                                    throw x42
...
                                                        x42,
...
                                        onCheckedChange = { x45 ->
                                            x46(skPayload(M3SwitchChangeEvent(`value` = x45)))
...
                                    val x47 = state.volume.toFloat()
                                    val x48 = androidx.compose.material3.rememberSliderState(
                                        value = x47,
...
                                    x48.value = x47
                                    val x53: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x50 ->
...
                                                Validators.check9(x50, "event")
...
                                                        x50,
...
                                            } catch (x51: Throwable) {
...
                                                    x51 is kotlinx.coroutines.CancellationException
...
                                                    throw x51
...
                                                        x51,
...
                                            } catch (x49: Throwable) {
...
                                                    x49 is kotlinx.coroutines.CancellationException
...
                                                    throw x49
...
                                                        x49,
...
                                        state = x48,
                                        onValueChange = { x52 ->
                                            x53(
...
                                                    M3SliderChangeEvent(`value` = x52.toDouble()),
...
                                    val x58: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x55 ->
...
                                                Validators.check8(x55, "event")
...
                                                        x55,
...
                                            } catch (x56: Throwable) {
...
                                                    x56 is kotlinx.coroutines.CancellationException
...
                                                    throw x56
...
                                                        x56,
...
                                            } catch (x54: Throwable) {
...
                                                    x54 is kotlinx.coroutines.CancellationException
...
                                                    throw x54
...
                                                        x54,
...
                                        onCheckedChange = { x57 ->
                                            x58(skPayload(M3CheckboxChangeEvent(`value` = x57)))
...
                                            } catch (x59: Throwable) {
...
                                                    x59 is kotlinx.coroutines.CancellationException
...
                                                    throw x59
...
                                                        x59,
...
                                    val x64: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x61 ->
...
                                                Validators.check8(x61, "event")
...
                                                        x61,
...
                                            } catch (x62: Throwable) {
...
                                                    x62 is kotlinx.coroutines.CancellationException
...
                                                    throw x62
...
                                                        x62,
...
                                            } catch (x60: Throwable) {
...
                                                    x60 is kotlinx.coroutines.CancellationException
...
                                                    throw x60
...
                                                        x60,
...
                                        onExpandedChange = { x63 ->
                                            x64(
...
                                                        `value` = x63,
...
                                                    } catch (x65: Throwable) {
...
                                                            x65 is kotlinx.coroutines.CancellationException
...
                                                            throw x65
...
                                                                x65,
...
                                                            } catch (x66: Throwable) {
...
                                                                    x66 is kotlinx.coroutines.CancellationException
...
                                                                    throw x66
...
                                                                        x66,
...
                                    val x67 = (state.searchOpen ?: false)
                                    val x68 = androidx.compose.material3.rememberSearchBarState(
                                        initialValue = if (x67) {
...
                                    LaunchedEffect(x67) {
                                        if (x67) {
                                            x68.animateToExpanded()
...
                                            x68.animateToCollapsed()
...
                                    val x73: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x70 ->
...
                                                Validators.check8(x70, "event")
...
                                                        x70,
...
                                            } catch (x71: Throwable) {
...
                                                    x71 is kotlinx.coroutines.CancellationException
...
                                                    throw x71
...
                                                        x71,
...
                                            } catch (x69: Throwable) {
...
                                                    x69 is kotlinx.coroutines.CancellationException
...
                                                    throw x69
...
                                                        x69,
...
                                    LaunchedEffect(x68) {
                                        snapshotFlow { x68.currentValue }.drop(1).collect { x72 ->
                                            x73(
...
                                                            x72 == androidx.compose.material3.SearchBarValue.Expanded,
...
                                    val x79: @Composable () -> Unit = {
...
                                            val x78: (JsonElement) -> Unit =
                                                latestPayloadEvent(scope) { x75 ->
...
                                                        Validators.check2(x75, "event")
...
                                                                x75,
...
                                                    } catch (x76: Throwable) {
...
                                                            x76 is kotlinx.coroutines.CancellationException
...
                                                            throw x76
...
                                                                x76,
...
                                                    } catch (x74: Throwable) {
...
                                                            x74 is kotlinx.coroutines.CancellationException
...
                                                            throw x74
...
                                                                x74,
...
                                                onValueChange = { x77 ->
                                                    x78(
...
                                                            M3TextFieldChangeEvent(`value` = x77),
...
                                        state = x68,
                                        inputField = x79,
...
                                        state = x68,
                                        inputField = x79,
...
                                    val x80 = (state.searchOpen ?: false)
                                    val x81 = androidx.compose.material3.rememberSearchBarState(
                                        initialValue = if (x80) {
...
                                    LaunchedEffect(x80) {
                                        if (x80) {
                                            x81.animateToExpanded()
...
                                            x81.animateToCollapsed()
...
                                    val x86: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x83 ->
...
                                                Validators.check8(x83, "event")
...
                                                        x83,
...
                                            } catch (x84: Throwable) {
...
                                                    x84 is kotlinx.coroutines.CancellationException
...
                                                    throw x84
...
                                                        x84,
...
                                            } catch (x82: Throwable) {
...
                                                    x82 is kotlinx.coroutines.CancellationException
...
                                                    throw x82
...
                                                        x82,
...
                                    LaunchedEffect(x81) {
                                        snapshotFlow { x81.currentValue }.drop(1).collect { x85 ->
                                            x86(
...
                                                            x85 == androidx.compose.material3.SearchBarValue.Expanded,
...
                                    val x87: @Composable () -> Unit = {
...
                                        state = x81,
                                        inputField = x87,
...
                                        state = x81,
                                        inputField = x87,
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
Imports: import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.components.ProductCardSizeCompact as DslScreenKitAndroidScreenKitProductCardSizeCompact; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Product as DslScreenKitAndroidScreenKitProduct; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.NavigationTarget; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.NavigationTransition; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Button; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkButtonColors; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkInsets; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.json.JsonElement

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

