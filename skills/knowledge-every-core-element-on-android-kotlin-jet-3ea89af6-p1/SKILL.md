---
name: knowledge-every-core-element-on-android-kotlin-jet-3ea89af6-p1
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
                                                ktJson.decodeFromJsonElement<Schemas.Schema5>(x38)
                                        } catch (x39: Throwable) {
                                            if (x39 is kotlinx.coroutines.CancellationException) {
                                                throw x39
...
                                                    x39,
...
                                        } catch (x37: Throwable) {
                                            if (x37 is kotlinx.coroutines.CancellationException) {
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
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x43)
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
                                                ktJson.decodeFromJsonElement<Schemas.Schema7>(x50)
                                        } catch (x51: Throwable) {
                                            if (x51 is kotlinx.coroutines.CancellationException) {
                                                throw x51
...
                                                    x51,
...
                                        } catch (x49: Throwable) {
                                            if (x49 is kotlinx.coroutines.CancellationException) {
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
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x55)
                                        } catch (x56: Throwable) {
                                            if (x56 is kotlinx.coroutines.CancellationException) {
                                                throw x56
...
                                                    x56,
...
                                        } catch (x54: Throwable) {
                                            if (x54 is kotlinx.coroutines.CancellationException) {
                                                throw x54
...
                                                    x54,
...
                                    onCheckedChange = { x57 ->
                                        x58(skPayload(M3CheckboxChangeEvent(`value` = x57)))
...
                                        } catch (x59: Throwable) {
                                            if (x59 is kotlinx.coroutines.CancellationException) {
                                                throw x59
...
                                                    x59,
...
                                val x64: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x61 ->
...
                                            Validators.check8(x61, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x61)
                                        } catch (x62: Throwable) {
                                            if (x62 is kotlinx.coroutines.CancellationException) {
                                                throw x62
...
                                                    x62,
...
                                        } catch (x60: Throwable) {
                                            if (x60 is kotlinx.coroutines.CancellationException) {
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
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x70)
                                        } catch (x71: Throwable) {
                                            if (x71 is kotlinx.coroutines.CancellationException) {
                                                throw x71
...
                                                    x71,
...
                                        } catch (x69: Throwable) {
                                            if (x69 is kotlinx.coroutines.CancellationException) {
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
                                            x78(skPayload(M3TextFieldChangeEvent(`value` = x77)))
...
                                androidx.compose.material3.SearchBar(state = x68, inputField = x79)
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
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x83)
                                        } catch (x84: Throwable) {
                                            if (x84 is kotlinx.coroutines.CancellationException) {
                                                throw x84
...
                                                    x84,
...
                                        } catch (x82: Throwable) {
                                            if (x82 is kotlinx.coroutines.CancellationException) {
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
                                androidx.compose.material3.SearchBar(state = x81, inputField = x87)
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
                                            if (x90 is kotlinx.coroutines.CancellationException) {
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
Imports: import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.components.ProductCardSizeCompact as DslScreenKitAndroidScreenKitProductCardSizeCompact; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Product as DslScreenKitAndroidScreenKitProduct; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.NavigationTarget; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.NavigationTransition; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Button; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkButtonColors; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkInsets; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.json.JsonElement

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
##### driver.m3 (m3.Card (m3Section) (dsl-screen-kit-android))
DSL:
```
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
        id: m3SearchLabel
        element: Text
        props:
          text: '"Search with M3"'
    events:
      change:
        assign:
          - path: query
            value: ${event.value}
        routes: []
  - id: m3Notify
    element: driver
    driver: m3
    ref: m3.Switch
    props:
      checked: ${state.notify}
    children: []
    slots: {}
    events:
      change:
        assign:
          - path: notify
            value: ${event.value}
        routes: []
  - id: m3Volume
    element: driver
    driver: m3
    ref: m3.Slider
    props:
      value: ${state.volume}
      steps: '19'
    children: []
    slots: {}
    events:
      change:
        assign:
          - path: volume
            value: ${event.value}
        routes: []
  - id: m3Agree
    element: driver
    driver: m3
    ref: m3.Checkbox
    props:
      checked: ${state.notify}
    children: []
    slots: {}
    events:
      change:
        assign:
          - path: notify
            value: ${event.value}
        routes: []
  - id: m3Kitchen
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
    events:
      click:
        assign:
          - path: category
            value: '"kitchen"'
        routes: []
  - id: m3Sort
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
              - path: sortOpen
                value: 'false'
            routes: []
    slots: {}
    events:
      expandedChange:
        assign:
          - path: sortOpen
            value: ${event.value}
        routes: []
  - id: m3FindProducts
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
  - id: m3FindDocked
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
  - id: m3Product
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
  - id: m3Sections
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
  - id: m3Rooms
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
  - id: m3Help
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
  - id: m3Loading
    element: driver
    driver: m3
    ref: m3.LinearProgressIndicator
    props:
      progress: ${state.volume / 100}
      strokeCap: '"Round"'
    children: []
    slots: {}
  - id: m3Categories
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
  - id: m3Delivery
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
  - id: m3Save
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
  - id: m3Tabs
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
  - id: m3Overlays
    element: ConditionalBuilder
    props: {}
    branches:
      - condition: ${state.showDialog and state.notify}
        child:
          id: m3Confirm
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
              events:
                click:
                  assign:
                    - path: notify
                      value: 'false'
                    - path: showDialog
                      value: 'false'
                  routes: []
          events:
            dismissRequest:
              assign:
                - path: showDialog
                  value: 'false'
              routes: []
      - condition: ${state.showSheet}
        child:
          id: m3Sheet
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
          events:
            dismissRequest:
              assign:
                - path: showSheet
                  value: 'false'
              routes: []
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
private val glyphMaterialShoppingBasket: ImageVector by lazy {
    skGlyph(
        24f,
        24f,
        SkGlyphPath("m17.21 9-4.38-6.56c-.19-.28-.51-.42-.83-.42s-.64.14-.83.43L6.79 9H2c-.55" +
            " 0-1 .45-1 1 0 .09.01.18.04.27l2.54 9.27c.23.84 1 1.46 1.92 1.46h13c.92 " +
            "0 1.69-.62 1.93-1.46l2.54-9.27L23 10c0-.55-.45-1-1-1zM9 9l3-4.4L15 9zm3 " +
            "8c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2"),
    )
}
...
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
        "material:help" -> glyphMaterialHelp
...
        "material:shopping_basket" -> glyphMaterialShoppingBasket
...
        "material:storefront" -> glyphMaterialStorefront
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/schemas/Schemas.kt
        val `value`: kotlin.Double
...
    internal fun zeroSchema7(): Schema7 = Schema7(`value` = 0.0)
...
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
        val `value`: Schemas.Schema11
...
    internal fun zeroSchema10(): Schema10 = Schema10(`value` = Schemas.zeroSchema11())
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
import androidx.compose.material3.ExposedDropdownMenu
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.PlainTooltip
import androidx.compose.material3.SegmentedButton
...
import androidx.compose.runtime.LaunchedEffect
...
import androidx.compose.runtime.snapshotFlow
...
import com.github.primegraph.core.runtime.Runtime
...
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload
...
import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.numberDiv
...
import kotlinx.coroutines.flow.drop
...
    /**
     * 
     *
     * @param `value`
     */
    @Serializable

    data class M3TextFieldChangeEvent (

        @SerialName(value = "value")
        val `value`: kotlin.String

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): M3TextFieldChangeEvent =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of M3TextFieldChangeEvent: every required field at the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroM3TextFieldChangeEvent(): M3TextFieldChangeEvent = M3TextFieldChangeEvent(
        `value` = "",
    )

    /**
     * 
     *
     * @param `value`
     */
    @Serializable

    data class M3SwitchChangeEvent (

        @SerialName(value = "value")
        val `value`: kotlin.Boolean

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): M3SwitchChangeEvent =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of M3SwitchChangeEvent: every required field at the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroM3SwitchChangeEvent(): M3SwitchChangeEvent =
        M3SwitchChangeEvent(`value` = false)

    /**
     * 
     *
     * @param `value`
     */
    @Serializable

    data class M3SliderChangeEvent (

        @SerialName(value = "value")
        val `value`: kotlin.Double

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): M3SliderChangeEvent =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of M3SliderChangeEvent: every required field at the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroM3SliderChangeEvent(): M3SliderChangeEvent = M3SliderChangeEvent(`value` = 0.0)

    /**
     * 
     *
     * @param `value`
     */
    @Serializable

    data class M3CheckboxChangeEvent (

        @SerialName(value = "value")
        val `value`: kotlin.Boolean

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): M3CheckboxChangeEvent =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of M3CheckboxChangeEvent: every required field at the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroM3CheckboxChangeEvent(): M3CheckboxChangeEvent = M3CheckboxChangeEvent(
        `value` = false,
    )

    /**
     * 
     *
     * @param `value`
     */
    @Serializable

    data class M3ExposedDropdownMenuBoxExpandedChangeEvent (

        @SerialName(value = "value")
        val `value`: kotlin.Boolean

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): M3ExposedDropdownMenuBoxExpandedChangeEvent =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of M3ExposedDropdownMenuBoxExpandedChangeEvent: every required field at
     * the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroM3ExposedDropdownMenuBoxExpandedChangeEvent():
        M3ExposedDropdownMenuBoxExpandedChangeEvent =
            M3ExposedDropdownMenuBoxExpandedChangeEvent(
        `value` = false,
    )

    /**
     * 
     *
     * @param `value`
     */
    @Serializable

    data class M3SearchBarExpandedChangeEvent (

        @SerialName(value = "value")
        val `value`: kotlin.Boolean

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): M3SearchBarExpandedChangeEvent =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of M3SearchBarExpandedChangeEvent: every required field at the zero of
     * its
     * own type, every optional field absent.
     */
    internal fun zeroM3SearchBarExpandedChangeEvent(): M3SearchBarExpandedChangeEvent =
        M3SearchBarExpandedChangeEvent(
        `value` = false,
    )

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
        fun check8(value: JsonElement, path: String) {
            if (value !is JsonObject) {
                fail(path, "object", kindOf(value))
            }
            if (!value.containsKey("value")) {
                fail("$path/value", "required", "absent")
            }
            value["value"]?.let { check3(it, "$path/value") }
            for (key in value.keys) {
                if (key !in setOf("value")) {
                    fail("$path/$key", "no additional property", "present")
                }
            }
        }

        fun check9(value: JsonElement, path: String) {
            if (value !is JsonObject) {
                fail(path, "object", kindOf(value))
            }
            if (!value.containsKey("value")) {
                fail("$path/value", "required", "absent")
            }
            value["value"]?.let { check4(it, "$path/value") }
            for (key in value.keys) {
                if (key !in setOf("value")) {
                    fail("$path/$key", "no additional property", "present")
                }
            }
        }
...
                            }
                        }
                        Host(
                            id = "m3Section",
                            modifier = Modifier
                                .fillMaxWidth()
                                .skHostAxes(SkHostAxes(fillWidth = true, hugHeight = true)),
                        ) {
                            androidx.compose.material3.Card() {
                                androidx.compose.material3.TopAppBar(
                                    title = {
                                        Host(id = "m3TopBarTitle") {
                                            Text(
                                                text = "Material 3",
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
                                        Host(id = "m3TopBarMenu") {
                                            Icon(
                                                icon = SkIconStyle(
                                                    SkIconRef("material", "menu"),
                                                    24f,
                                                    null,
                                                ),
                                                iconColor = parseColor(colors.primaryText),
                                            )
                                        }
                                    },
                                    actions = {
                                        Host(id = "m3TopBarBasket") {
                                            Icon(
                                                icon = SkIconStyle(
                                                    SkIconRef("material", "shopping_basket"),
                                                    24f,
                                                    null,
                                                ),
                                                iconColor = parseColor(colors.primaryText),
                                            )
                                        }
                                    },
                                )
                                val x41: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x38 ->
                                        var error: DslErrorView<Any?>? = null
                                        var event = Schemas.zeroSchema5()
                                        try {
                                            Validators.check2(x38, "event")
                                            event =
                                                ktJson.decodeFromJsonElement<Schemas.Schema5>(x38)
                                        } catch (x39: Throwable) {
                                            if (x39 is kotlinx.coroutines.CancellationException) {
                                                throw x39
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x39,
                                                    "Home: element m3Search: events.change",
                                                    "seam",
                                                )
                                            }
                                        }
                                        try {
                                            state = state.copy(query = event.`value`)
                                        } catch (x37: Throwable) {
                                            if (x37 is kotlinx.coroutines.CancellationException) {
                                                throw x37
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x37,
                                                    "Home: element m3Search: events.change",
                                                    "assign query",
                                                )
                                            }
                                        }
                                    }
                                androidx.compose.material3.TextField(
                                    value = state.query,
                                    singleLine = true,
                                    label = {
                                        Host(id = "m3SearchLabel") {
                                            Text(
                                                text = "Search with M3",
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
                                    onValueChange = { x40 ->
                                        x41(skPayload(M3TextFieldChangeEvent(`value` = x40)))
                                    },
                                )
                                val x46: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x43 ->
                                        var error: DslErrorView<Any?>? = null
                                        var event = Schemas.zeroSchema3()
                                        try {
                                            Validators.check8(x43, "event")
                                            event =
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x43)
                                        } catch (x44: Throwable) {
                                            if (x44 is kotlinx.coroutines.CancellationException) {
                                                throw x44
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x44,
                                                    "Home: element m3Notify: events.change",
                                                    "seam",
                                                )
                                            }
                                        }
                                        try {
                                            state = state.copy(notify = event.`value`)
                                        } catch (x42: Throwable) {
                                            if (x42 is kotlinx.coroutines.CancellationException) {
                                                throw x42
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x42,
                                                    "Home: element m3Notify: events.change",
                                                    "assign notify",
                                                )
                                            }
                                        }
                                    }
                                androidx.compose.material3.Switch(
                                    checked = state.notify,
                                    onCheckedChange = { x45 ->
                                        x46(skPayload(M3SwitchChangeEvent(`value` = x45)))
                                    },
                                )
                                val x47 = state.volume.toFloat()
                                val x48 = androidx.compose.material3.rememberSliderState(
                                    value = x47,
                                    steps = 19,
                                )
                                x48.value = x47
                                val x53: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x50 ->
                                        var error: DslErrorView<Any?>? = null
                                        var event = Schemas.zeroSchema7()
                                        try {
                                            Validators.check9(x50, "event")
                                            event =
                                                ktJson.decodeFromJsonElement<Schemas.Schema7>(x50)
                                        } catch (x51: Throwable) {
                                            if (x51 is kotlinx.coroutines.CancellationException) {
                                                throw x51
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x51,
                                                    "Home: element m3Volume: events.change",
                                                    "seam",
                                                )
                                            }
                                        }
                                        try {
                                            state = state.copy(volume = event.`value`)
                                        } catch (x49: Throwable) {
                                            if (x49 is kotlinx.coroutines.CancellationException) {
                                                throw x49
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x49,
                                                    "Home: element m3Volume: events.change",
                                                    "assign volume",
                                                )
                                            }
                                        }
                                    }
                                androidx.compose.material3.Slider(
                                    state = x48,
                                    onValueChange = { x52 ->
                                        x53(
                                            skPayload(
                                                M3SliderChangeEvent(`value` = x52.toDouble()),
                                            ),
                                        )
                                    },
                                )
                                val x58: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x55 ->
                                        var error: DslErrorView<Any?>? = null
                                        var event = Schemas.zeroSchema3()
                                        try {
                                            Validators.check8(x55, "event")
                                            event =
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x55)
                                        } catch (x56: Throwable) {
                                            if (x56 is kotlinx.coroutines.CancellationException) {
                                                throw x56
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x56,
                                                    "Home: element m3Agree: events.change",
                                                    "seam",
                                                )
                                            }
                                        }
                                        try {
                                            state = state.copy(notify = event.`value`)
                                        } catch (x54: Throwable) {
                                            if (x54 is kotlinx.coroutines.CancellationException) {
                                                throw x54
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x54,
                                                    "Home: element m3Agree: events.change",
                                                    "assign notify",
                                                )
                                            }
                                        }
                                    }
                                androidx.compose.material3.Checkbox(
                                    checked = state.notify,
                                    onCheckedChange = { x57 ->
                                        x58(skPayload(M3CheckboxChangeEvent(`value` = x57)))
                                    },
                                )
                                androidx.compose.material3.FilterChip(
                                    selected = (state.category == "kitchen"),
                                    label = {
                                        Host(id = "m3KitchenLabel") {
                                            Text(
                                                text = "Kitchen",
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
                                            state = state.copy(category = "kitchen")
                                        } catch (x59: Throwable) {
                                            if (x59 is kotlinx.coroutines.CancellationException) {
                                                throw x59
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x59,
                                                    "Home: element m3Kitchen: events.click",
                                                    "assign category",
                                                )
                                            }
                                        }
                                    },
                                )
                                val x64: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x61 ->
                                        var error: DslErrorView<Any?>? = null
                                        var event = Schemas.zeroSchema3()
                                        try {
                                            Validators.check8(x61, "event")
                                            event =
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x61)
                                        } catch (x62: Throwable) {
                                            if (x62 is kotlinx.coroutines.CancellationException) {
                                                throw x62
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x62,
                                                    "Home: element m3Sort: events.expandedChange",
                                                    "seam",
                                                )
                                            }
                                        }
                                        try {
                                            state = state.copy(sortOpen = event.`value`)
                                        } catch (x60: Throwable) {
                                            if (x60 is kotlinx.coroutines.CancellationException) {
                                                throw x60
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x60,
                                                    "Home: element m3Sort: events.expandedChange",
                                                    "assign sortOpen",
                                                )
                                            }
                                        }
                                    }
                                androidx.compose.material3.ExposedDropdownMenuBox(
                                    expanded = (state.sortOpen ?: false),
                                    onExpandedChange = { x63 ->
                                        x64(
                                            skPayload(
                                                M3ExposedDropdownMenuBoxExpandedChangeEvent(
                                                    `value` = x63,
                                                ),
                                            ),
                                        )
                                    },
                                ) {
                                    Host(id = "m3SortChosen") {
                                        Text(
                                            text = "Sort by price",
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
                                    ExposedDropdownMenu(
                                        expanded = (state.sortOpen ?: false),
                                        onDismissRequest = latestEvent(scope) {
                                            var error: DslErrorView<Any?>? = null
                                            try {
                                                state = state.copy(sortOpen = false)
                                            } catch (x65: Throwable) {
                                                if (
                                                    x65 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x65
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x65,
                                                        "Home: element m3SortMenu: events.dismissRequest",
                                                        "assign sortOpen",
                                                    )
                                                }
                                            }
                                        },
                                    ) {
                                        androidx.compose.material3.DropdownMenuItem(
                                            text = {
                                                Host(id = "m3SortPriceText") {
                                                    Text(
                                                        text = "Price",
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
                                                    state = state.copy(sortOpen = false)
                                                } catch (x66: Throwable) {
                                                    if (
                                                        x66 is kotlinx.coroutines.CancellationException
                                                    ) {
                                                        throw x66
                                                    }
                                                    if (error == null) {
                                                        error = catchError(
                                                            x66,
                                                            "Home: element m3SortPrice: events.click",
                                                            "assign sortOpen",
                                                        )
                                                    }
                                                }
                                            },
                                        )
                                    }
                                }
                                val x67 = (state.searchOpen ?: false)
                                val x68 = androidx.compose.material3.rememberSearchBarState(
                                    initialValue = if (x67) {
                                        androidx.compose.material3.SearchBarValue.Expanded
                                    } else {
                                        androidx.compose.material3.SearchBarValue.Collapsed
                                    },
                                )
                                LaunchedEffect(x67) {
                                    if (x67) {
                                        x68.animateToExpanded()
                                    } else {
                                        x68.animateToCollapsed()
                                    }
                                }
                                val x73: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x70 ->
                                        var error: DslErrorView<Any?>? = null
                                        var event = Schemas.zeroSchema3()
                                        try {
                                            Validators.check8(x70, "event")
                                            event =
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x70)
                                        } catch (x71: Throwable) {
                                            if (x71 is kotlinx.coroutines.CancellationException) {
                                                throw x71
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x71,
                                                    "Home: element m3FindProducts: events.expandedChange",
                                                    "seam",
                                                )
                                            }
                                        }
                                        try {
                                            state = state.copy(searchOpen = event.`value`)
                                        } catch (x69: Throwable) {
                                            if (x69 is kotlinx.coroutines.CancellationException) {
                                                throw x69
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x69,
                                                    "Home: element m3FindProducts: events.expandedChange",
                                                    "assign searchOpen",
                                                )
                                            }
                                        }
                                    }
                                LaunchedEffect(x68) {
                                    snapshotFlow { x68.currentValue }.drop(1).collect { x72 ->
                                        x73(
                                            skPayload(
                                                M3SearchBarExpandedChangeEvent(
                                                    `value` =
                                                        x72 == androidx.compose.material3.SearchBarValue.Expanded,
                                                ),
                                            ),
                                        )
                                    }
                                }
                                val x79: @Composable () -> Unit = {
                                    val x78: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x75 ->
                                            var error: DslErrorView<Any?>? = null
                                            var event = Schemas.zeroSchema5()
                                            try {
                                                Validators.check2(x75, "event")
                                                event = ktJson
                                                    .decodeFromJsonElement<Schemas.Schema5>(
                                                        x75,
                                                    )
                                            } catch (x76: Throwable) {
                                                if (
                                                    x76 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x76
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x76,
                                                        "Home: element m3FindProductsField: events.change",
                                                        "seam",
                                                    )
                                                }
                                            }
                                            try {
                                                state = state.copy(query = event.`value`)
                                            } catch (x74: Throwable) {
                                                if (
                                                    x74 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x74
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x74,
                                                        "Home: element m3FindProductsField: events.change",
                                                        "assign query",
                                                    )
                                                }
                                            }
                                        }
                                    androidx.compose.material3.TextField(
                                        value = state.query,
                                        singleLine = true,
                                        onValueChange = { x77 ->
                                            x78(skPayload(M3TextFieldChangeEvent(`value` = x77)))
                                        },
                                    )
                                }
                                androidx.compose.material3.SearchBar(state = x68, inputField = x79)
                                androidx.compose.material3.ExpandedFullScreenSearchBar(
                                    state = x68,
                                    inputField = x79,
                                ) {
                                    Host(id = "m3FindProductsResult") {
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
                                            event =
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x83)
                                        } catch (x84: Throwable) {
                                            if (x84 is kotlinx.coroutines.CancellationException) {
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
                                            if (x82 is kotlinx.coroutines.CancellationException) {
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
                                androidx.compose.material3.SearchBar(state = x81, inputField = x87)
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
                                androidx.compose.material3.SecondaryTabRow(selectedTabIndex = 0) {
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
                                        onClick = {},
                                    )
                                    androidx.compose.material3.Tab(
                                        selected = false,
                                        text = {
                                            Host(id = "m3SectionsReviewsTabText") {
                                                Text(
                                                    text = "Reviews",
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
                                        onClick = {},
                                    )
                                }
                                androidx.compose.material3.SecondaryScrollableTabRow(
                                    selectedTabIndex = 0,
                                ) {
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
                                        onClick = {},
                                    )
                                    androidx.compose.material3.Tab(
                                        selected = false,
                                        text = {
                                            Host(id = "m3RoomsBedroomTabText") {
                                                Text(
                                                    text = "Bedroom",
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
                                        onClick = {},
                                    )
                                }
                                androidx.compose.material3.TooltipBox(
                                    positionProvider = androidx.compose.material3.TooltipDefaults
                                        .rememberTooltipPositionProvider(
                                        androidx.compose.material3.TooltipAnchorPosition.Above,
                                    ),
                                    state = androidx.compose.material3.rememberTooltipState(),
                                    tooltip = {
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
                                androidx.compose.material3.LinearProgressIndicator(
                                    progress = {
                                        (Runtime.numberDiv(state.volume, 100.0)).toFloat()
                                    },
                                    strokeCap = androidx.compose.ui.graphics.StrokeCap.Round,
                                )
                                androidx.compose.material3.SingleChoiceSegmentedButtonRow() {
                                    SegmentedButton(
                                        shape = androidx.compose.material3.SegmentedButtonDefaults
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
                                    SegmentedButton(
                                        shape = androidx.compose.material3.SegmentedButtonDefaults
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
                                androidx.compose.material3.Button(
                                    enabled = (state.notify == false),
                                    onClick = latestEvent(scope) {
                                        var error: DslErrorView<Any?>? = null
                                        try {
                                            state = state.copy(showSnack = true)
                                        } catch (x90: Throwable) {
                                            if (x90 is kotlinx.coroutines.CancellationException) {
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
                                androidx.compose.material3.NavigationBar() {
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
                                                    iconColor = parseColor(colors.primaryText),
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
                                        onClick = {},
                                    )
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
                                                    iconColor = parseColor(colors.primaryText),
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
                                Host(id = "m3Overlays") {
                                    ConditionalBuilder() {
                                        if ((state.showDialog && state.notify)) {
                                            Host(id = "m3Confirm") {
                                                androidx.compose.material3.AlertDialog(
                                                    confirmButton = {
                                                        androidx.compose.material3.TextButton(
                                                            onClick = latestEvent(scope) {
                                                                var error: DslErrorView<Any?>? =
                                                                    null
                                                                try {
                                                                    state =
                                                                        state.copy(notify = false)
                                                                } catch (x93: Throwable) {
                                                                    if (
                                                                        x93 is kotlinx.coroutines.CancellationException
                                                                    ) {
                                                                        throw x93
                                                                    }
                                                                    if (error == null) {
                                                                        error = catchError(
                                                                            x93,
                                                                            "Home: element m3ConfirmOk: events.click",
                                                                            "assign notify",
                                                                        )
                                                                    }
                                                                }
                                                                try {
                                                                    state = state.copy(
                                                                        showDialog = false,
                                                                    )
                                                                } catch (x94: Throwable) {
                                                                    if (
                                                                        x94 is kotlinx.coroutines.CancellationException
                                                                    ) {
                                                                        throw x94
                                                                    }
                                                                    if (error == null) {
                                                                        error = catchError(
                                                                            x94,
                                                                            "Home: element m3ConfirmOk: events.click",
                                                                            "assign showDialog",
                                                                        )
                                                                    }
                                                                }
                                                            },
                                                        ) {
                                                            Host(id = "m3ConfirmOkLabel") {
                                                                Text(
                                                                    text = "Turn off",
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
                                                        }
                                                    },
                                                    title = {
                                                        Host(id = "m3ConfirmTitle") {
                                                            Text(
                                                                text = "Turn off notifications?",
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
                                                    text = {
                                                        Host(id = "m3ConfirmText") {
                                                            Text(
                                                                text =
                                                                    "You will not hear about new arrivals.",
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
                                                    onDismissRequest = latestEvent(scope) {
                                                        var error: DslErrorView<Any?>? = null
                                                        try {
                                                            state = state.copy(showDialog = false)
                                                        } catch (x92: Throwable) {
                                                            if (
                                                                x92 is kotlinx.coroutines.CancellationException
                                                            ) {
                                                                throw x92
                                                            }
                                                            if (error == null) {
                                                                error = catchError(
                                                                    x92,
                                                                    "Home: element m3Confirm: events.dismissRequest",
                                                                    "assign showDialog",
                                                                )
                                                            }
                                                        }
                                                    },
                                                )
                                            }
                                        } else if (state.showSheet) {
                                            Host(id = "m3Sheet") {
                                                androidx.compose.material3.ModalBottomSheet(
                                                    onDismissRequest = latestEvent(scope) {
                                                        var error: DslErrorView<Any?>? = null
                                                        try {
                                                            state = state.copy(showSheet = false)
                                                        } catch (x95: Throwable) {
                                                            if (
                                                                x95 is kotlinx.coroutines.CancellationException
                                                            ) {
                                                                throw x95
                                                            }
                                                            if (error == null) {
                                                                error = catchError(
                                                                    x95,
                                                                    "Home: element m3Sheet: events.dismissRequest",
                                                                    "assign showSheet",
                                                                )
                                                            }
                                                        }
                                                    },
                                                ) {
                                                    Host(id = "m3SheetText") {
                                                        Text(
                                                            text =
                                                                "Swipe down to close the basket preview",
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
                                        }
                                    }
                                }
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Showroom.kt
                                            var event = Schemas.zeroSchema8()
...
                                                    .decodeFromJsonElement<Schemas.Schema8>(
...
                                                    var event = Schemas.zeroSchema9()
...
                                                            .decodeFromJsonElement<Schemas.Schema9>(
...
                                                                                    .zeroSchema10()
...
                                                                                    .decodeFromJsonElement<Schemas.Schema10>(
...
                                                                                    .zeroSchema10()
...
                                                                                    .decodeFromJsonElement<Schemas.Schema10>(
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomPickers.kt
                                                        var event = Schemas.zeroSchema7()
...
                                                                .decodeFromJsonElement<Schemas.Schema7>(
...
                                                        var event = Schemas.zeroSchema9()
...
                                                                .decodeFromJsonElement<Schemas.Schema9>(
...
                                                        var event = Schemas.zeroSchema10()
...
                                                                .decodeFromJsonElement<Schemas.Schema10>(
```
Imports: import java.math.MathContext; import java.math.RoundingMode; import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.Runtime; import androidx.compose.ui.graphics.vector.ImageVector; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import androidx.compose.material3.ExposedDropdownMenu; import androidx.compose.material3.NavigationBarItem; import androidx.compose.material3.PlainTooltip; import androidx.compose.material3.SegmentedButton; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.numberDiv; import kotlinx.coroutines.flow.drop; import androidx.compose.runtime.Composable; import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.NavigationTarget; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.NavigationTransition; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.ConditionalBuilder; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonObject
Runtime helpers: LaunchedEffect, Runtime, kt, numberDiv, snapshotFlow
##### driver.m3 (m3.TopAppBar (m3TopBar) (dsl-screen-kit-android))
DSL:
```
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
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/elements/Icons.kt
private val glyphMaterialShoppingBasket: ImageVector by lazy {
    skGlyph(
        24f,
        24f,
        SkGlyphPath("m17.21 9-4.38-6.56c-.19-.28-.51-.42-.83-.42s-.64.14-.83.43L6.79 9H2c-.55" +
            " 0-1 .45-1 1 0 .09.01.18.04.27l2.54 9.27c.23.84 1 1.46 1.92 1.46h13c.92 " +
            "0 1.69-.62 1.93-1.46l2.54-9.27L23 10c0-.55-.45-1-1-1zM9 9l3-4.4L15 9zm3 " +
            "8c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2"),
    )
}
...
        "material:shopping_basket" -> glyphMaterialShoppingBasket
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
                                androidx.compose.material3.TopAppBar(
                                    title = {
                                        Host(id = "m3TopBarTitle") {
                                            Text(
                                                text = "Material 3",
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
                                        Host(id = "m3TopBarMenu") {
                                            Icon(
                                                icon = SkIconStyle(
                                                    SkIconRef("material", "menu"),
                                                    24f,
                                                    null,
                                                ),
                                                iconColor = parseColor(colors.primaryText),
                                            )
                                        }
                                    },
                                    actions = {
                                        Host(id = "m3TopBarBasket") {
                                            Icon(
                                                icon = SkIconStyle(
                                                    SkIconRef("material", "shopping_basket"),
                                                    24f,
                                                    null,
                                                ),
                                                iconColor = parseColor(colors.primaryText),
                                            )
                                        }
                                    },
                                )
```
Imports: import androidx.compose.ui.graphics.vector.ImageVector; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor
##### driver.m3 (m3.TextField (m3Search) (dsl-screen-kit-android))
DSL:
```
id: m3Search
element: driver
driver: m3
ref: m3.TextField
props:
  value: ${state.query}
  singleLine: 'true'
children: []
slots:
  label:
    id: m3SearchLabel
    element: Text
    props:
      text: '"Search with M3"'
events:
  change:
    assign:
      - path: query
        value: ${event.value}
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
    data class M3TextFieldChangeEvent (

        @SerialName(value = "value")
        val `value`: kotlin.String

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): M3TextFieldChangeEvent =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of M3TextFieldChangeEvent: every required field at the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroM3TextFieldChangeEvent(): M3TextFieldChangeEvent = M3TextFieldChangeEvent(
        `value` = "",
    )

    /**
     * 
     *
     * @param `value`
     */
    @Serializable
...
                                        var event = Schemas.zeroSchema5()
...
                                            Validators.check2(x38, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema5>(x38)
...
                                                    "Home: element m3Search: events.change",
...
                                            state = state.copy(query = event.`value`)
...
                                                    "Home: element m3Search: events.change",
                                                    "assign query",
                                                )
                                            }
                                        }
                                    }
                                androidx.compose.material3.TextField(
                                    value = state.query,
                                    singleLine = true,
                                    label = {
                                        Host(id = "m3SearchLabel") {
                                            Text(
                                                text = "Search with M3",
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
                                    onValueChange = { x40 ->
                                        x41(skPayload(M3TextFieldChangeEvent(`value` = x40)))
                                    },
                                )
                                val x46: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x43 ->
                                        var error: DslErrorView<Any?>? = null
                                        var event = Schemas.zeroSchema3()
                                        try {
                                            Validators.check8(x43, "event")
                                            event =
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x43)
                                        } catch (x44: Throwable) {
                                            if (x44 is kotlinx.coroutines.CancellationException) {
                                                throw x44
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x44,
...
                                                    "seam",
                                                )
                                            }
                                        }
                                        try {
                                            state = state.copy(notify = event.`value`)
                                        } catch (x42: Throwable) {
                                            if (x42 is kotlinx.coroutines.CancellationException) {
                                                throw x42
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x42,
                                                    "Home: element m3Notify: events.change",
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
                                                ktJson.decodeFromJsonElement<Schemas.Schema7>(x50)
                                        } catch (x51: Throwable) {
                                            if (x51 is kotlinx.coroutines.CancellationException) {
                                                throw x51
...
                                                    x51,
...
                                        } catch (x49: Throwable) {
                                            if (x49 is kotlinx.coroutines.CancellationException) {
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
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x55)
                                        } catch (x56: Throwable) {
                                            if (x56 is kotlinx.coroutines.CancellationException) {
                                                throw x56
...
                                                    x56,
...
                                        } catch (x54: Throwable) {
                                            if (x54 is kotlinx.coroutines.CancellationException) {
                                                throw x54
...
                                                    x54,
...
                                    onCheckedChange = { x57 ->
                                        x58(skPayload(M3CheckboxChangeEvent(`value` = x57)))
...
                                        } catch (x59: Throwable) {
                                            if (x59 is kotlinx.coroutines.CancellationException) {
                                                throw x59
...
                                                    x59,
...
                                val x64: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x61 ->
...
                                            Validators.check8(x61, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x61)
                                        } catch (x62: Throwable) {
                                            if (x62 is kotlinx.coroutines.CancellationException) {
                                                throw x62
...
                                                    x62,
...
                                        } catch (x60: Throwable) {
                                            if (x60 is kotlinx.coroutines.CancellationException) {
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
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x70)
                                        } catch (x71: Throwable) {
                                            if (x71 is kotlinx.coroutines.CancellationException) {
                                                throw x71
...
                                                    x71,
...
                                        } catch (x69: Throwable) {
                                            if (x69 is kotlinx.coroutines.CancellationException) {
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
                                            x78(skPayload(M3TextFieldChangeEvent(`value` = x77)))
...
                                androidx.compose.material3.SearchBar(state = x68, inputField = x79)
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
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x83)
                                        } catch (x84: Throwable) {
                                            if (x84 is kotlinx.coroutines.CancellationException) {
                                                throw x84
...
                                                    x84,
...
                                        } catch (x82: Throwable) {
                                            if (x82 is kotlinx.coroutines.CancellationException) {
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
                                androidx.compose.material3.SearchBar(state = x81, inputField = x87)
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
                                            if (x90 is kotlinx.coroutines.CancellationException) {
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
##### driver.m3 (m3.Switch (m3Notify) (dsl-screen-kit-android))
DSL:
```
id: m3Notify
element: driver
driver: m3
ref: m3.Switch
props:
  checked: ${state.notify}
children: []
slots: {}
events:
  change:
    assign:
      - path: notify
        value: ${event.value}
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
    data class M3SwitchChangeEvent (

        @SerialName(value = "value")
        val `value`: kotlin.Boolean

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): M3SwitchChangeEvent =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of M3SwitchChangeEvent: every required field at the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroM3SwitchChangeEvent(): M3SwitchChangeEvent =
        M3SwitchChangeEvent(`value` = false)

    /**
     * 
     *
     * @param `value`
     */
    @Serializable
...
            value["value"]?.let { check3(it, "$path/value") }
...
            value["value"]?.let { check4(it, "$path/value") }
...
                                val x46: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x43 ->
                                        var error: DslErrorView<Any?>? = null
                                        var event = Schemas.zeroSchema3()
                                        try {
                                            Validators.check8(x43, "event")
                                            event =
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x43)
                                        } catch (x44: Throwable) {
                                            if (x44 is kotlinx.coroutines.CancellationException) {
                                                throw x44
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x44,
                                                    "Home: element m3Notify: events.change",
                                                    "seam",
                                                )
                                            }
                                        }
                                        try {
                                            state = state.copy(notify = event.`value`)
                                        } catch (x42: Throwable) {
                                            if (x42 is kotlinx.coroutines.CancellationException) {
                                                throw x42
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x42,
                                                    "Home: element m3Notify: events.change",
                                                    "assign notify",
                                                )
                                            }
                                        }
                                    }
                                androidx.compose.material3.Switch(
                                    checked = state.notify,
                                    onCheckedChange = { x45 ->
                                        x46(skPayload(M3SwitchChangeEvent(`value` = x45)))
                                    },
                                )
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
                                                ktJson.decodeFromJsonElement<Schemas.Schema7>(x50)
                                        } catch (x51: Throwable) {
                                            if (x51 is kotlinx.coroutines.CancellationException) {
                                                throw x51
...
                                                    x51,
...
                                        } catch (x49: Throwable) {
                                            if (x49 is kotlinx.coroutines.CancellationException) {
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
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x55)
                                        } catch (x56: Throwable) {
                                            if (x56 is kotlinx.coroutines.CancellationException) {
                                                throw x56
...
                                                    x56,
...
                                        } catch (x54: Throwable) {
                                            if (x54 is kotlinx.coroutines.CancellationException) {
                                                throw x54
...
                                                    x54,
...
                                    onCheckedChange = { x57 ->
                                        x58(skPayload(M3CheckboxChangeEvent(`value` = x57)))
...
                                        } catch (x59: Throwable) {
                                            if (x59 is kotlinx.coroutines.CancellationException) {
                                                throw x59
...
                                                    x59,
...
                                val x64: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x61 ->
...
                                            Validators.check8(x61, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x61)
                                        } catch (x62: Throwable) {
                                            if (x62 is kotlinx.coroutines.CancellationException) {
                                                throw x62
...
                                                    x62,
...
                                        } catch (x60: Throwable) {
                                            if (x60 is kotlinx.coroutines.CancellationException) {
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
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x70)
                                        } catch (x71: Throwable) {
                                            if (x71 is kotlinx.coroutines.CancellationException) {
                                                throw x71
...
                                                    x71,
...
                                        } catch (x69: Throwable) {
                                            if (x69 is kotlinx.coroutines.CancellationException) {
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
                                            x78(skPayload(M3TextFieldChangeEvent(`value` = x77)))
...
                                androidx.compose.material3.SearchBar(state = x68, inputField = x79)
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
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x83)
                                        } catch (x84: Throwable) {
                                            if (x84 is kotlinx.coroutines.CancellationException) {
                                                throw x84
...
                                                    x84,
...
                                        } catch (x82: Throwable) {
                                            if (x82 is kotlinx.coroutines.CancellationException) {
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
                                androidx.compose.material3.SearchBar(state = x81, inputField = x87)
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
                                            if (x90 is kotlinx.coroutines.CancellationException) {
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
Imports: import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.Slider (m3Volume) (dsl-screen-kit-android))
DSL:
```
id: m3Volume
element: driver
driver: m3
ref: m3.Slider
props:
  value: ${state.volume}
  steps: '19'
children: []
slots: {}
events:
  change:
    assign:
      - path: volume
        value: ${event.value}
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/schemas/Schemas.kt
        val `value`: kotlin.Double
...
    internal fun zeroSchema7(): Schema7 = Schema7(`value` = 0.0)
...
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
        val `value`: Schemas.Schema11
...
    internal fun zeroSchema10(): Schema10 = Schema10(`value` = Schemas.zeroSchema11())
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
    data class M3SliderChangeEvent (

        @SerialName(value = "value")
        val `value`: kotlin.Double

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): M3SliderChangeEvent =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of M3SliderChangeEvent: every required field at the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroM3SliderChangeEvent(): M3SliderChangeEvent = M3SliderChangeEvent(`value` = 0.0)

    /**
     * 
     *
     * @param `value`
     */
    @Serializable
...
        fun check9(value: JsonElement, path: String) {
            if (value !is JsonObject) {
                fail(path, "object", kindOf(value))
            }
            if (!value.containsKey("value")) {
                fail("$path/value", "required", "absent")
            }
            value["value"]?.let { check4(it, "$path/value") }
            for (key in value.keys) {
                if (key !in setOf("value")) {
                    fail("$path/$key", "no additional property", "present")
                }
            }
        }
...
                                val x47 = state.volume.toFloat()
                                val x48 = androidx.compose.material3.rememberSliderState(
                                    value = x47,
                                    steps = 19,
                                )
                                x48.value = x47
                                val x53: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x50 ->
...
                                        var event = Schemas.zeroSchema7()
...
                                            Validators.check9(x50, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema7>(x50)
                                        } catch (x51: Throwable) {
                                            if (x51 is kotlinx.coroutines.CancellationException) {
                                                throw x51
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x51,
                                                    "Home: element m3Volume: events.change",
                                                    "seam",
                                                )
                                            }
                                        }
                                        try {
                                            state = state.copy(volume = event.`value`)
...
                                                    "Home: element m3Volume: events.change",
                                                    "assign volume",
                                                )
                                            }
                                        }
                                    }
                                androidx.compose.material3.Slider(
                                    state = x48,
                                    onValueChange = { x52 ->
                                        x53(
                                            skPayload(
                                                M3SliderChangeEvent(`value` = x52.toDouble()),
                                            ),
                                        )
                                    },
                                )
                                val x58: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x55 ->
                                        var error: DslErrorView<Any?>? = null
                                        var event = Schemas.zeroSchema3()
                                        try {
                                            Validators.check8(x55, "event")
                                            event =
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x55)
                                        } catch (x56: Throwable) {
                                            if (x56 is kotlinx.coroutines.CancellationException) {
                                                throw x56
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x56,
...
                                        } catch (x54: Throwable) {
                                            if (x54 is kotlinx.coroutines.CancellationException) {
                                                throw x54
...
                                                    x54,
...
                                    onCheckedChange = { x57 ->
                                        x58(skPayload(M3CheckboxChangeEvent(`value` = x57)))
...
                                        } catch (x59: Throwable) {
                                            if (x59 is kotlinx.coroutines.CancellationException) {
                                                throw x59
...
                                                    x59,
...
                                val x64: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x61 ->
...
                                            Validators.check8(x61, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x61)
                                        } catch (x62: Throwable) {
                                            if (x62 is kotlinx.coroutines.CancellationException) {
                                                throw x62
...
                                                    x62,
...
                                        } catch (x60: Throwable) {
                                            if (x60 is kotlinx.coroutines.CancellationException) {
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
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x70)
                                        } catch (x71: Throwable) {
                                            if (x71 is kotlinx.coroutines.CancellationException) {
                                                throw x71
...
                                                    x71,
...
                                        } catch (x69: Throwable) {
                                            if (x69 is kotlinx.coroutines.CancellationException) {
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
                                            x78(skPayload(M3TextFieldChangeEvent(`value` = x77)))
...
                                androidx.compose.material3.SearchBar(state = x68, inputField = x79)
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
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x83)
                                        } catch (x84: Throwable) {
                                            if (x84 is kotlinx.coroutines.CancellationException) {
                                                throw x84
...
                                                    x84,
...
                                        } catch (x82: Throwable) {
                                            if (x82 is kotlinx.coroutines.CancellationException) {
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
                                androidx.compose.material3.SearchBar(state = x81, inputField = x87)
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
                                            if (x90 is kotlinx.coroutines.CancellationException) {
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
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Showroom.kt
                                            var event = Schemas.zeroSchema8()
...
                                                    .decodeFromJsonElement<Schemas.Schema8>(
...
                                                    var event = Schemas.zeroSchema9()
...
                                                            .decodeFromJsonElement<Schemas.Schema9>(
...
                                                                                    .zeroSchema10()
...
                                                                                    .decodeFromJsonElement<Schemas.Schema10>(
...
                                                                                    .zeroSchema10()
...
                                                                                    .decodeFromJsonElement<Schemas.Schema10>(
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/ShowroomPickers.kt
                                                        var event = Schemas.zeroSchema7()
...
                                                                .decodeFromJsonElement<Schemas.Schema7>(
...
                                                        var event = Schemas.zeroSchema9()
...
                                                                .decodeFromJsonElement<Schemas.Schema9>(
...
                                                        var event = Schemas.zeroSchema10()
...
                                                                .decodeFromJsonElement<Schemas.Schema10>(
```
Imports: import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonObject
##### driver.m3 (m3.Checkbox (m3Agree) (dsl-screen-kit-android))
DSL:
```
id: m3Agree
element: driver
driver: m3
ref: m3.Checkbox
props:
  checked: ${state.notify}
children: []
slots: {}
events:
  change:
    assign:
      - path: notify
        value: ${event.value}
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
    data class M3CheckboxChangeEvent (

        @SerialName(value = "value")
        val `value`: kotlin.Boolean

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): M3CheckboxChangeEvent =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of M3CheckboxChangeEvent: every required field at the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroM3CheckboxChangeEvent(): M3CheckboxChangeEvent = M3CheckboxChangeEvent(
        `value` = false,
    )

    /**
     * 
     *
     * @param `value`
     */
    @Serializable
...
                                val x58: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x55 ->
                                        var error: DslErrorView<Any?>? = null
                                        var event = Schemas.zeroSchema3()
                                        try {
                                            Validators.check8(x55, "event")
                                            event =
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x55)
                                        } catch (x56: Throwable) {
                                            if (x56 is kotlinx.coroutines.CancellationException) {
                                                throw x56
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x56,
                                                    "Home: element m3Agree: events.change",
                                                    "seam",
                                                )
                                            }
                                        }
                                        try {
                                            state = state.copy(notify = event.`value`)
                                        } catch (x54: Throwable) {
                                            if (x54 is kotlinx.coroutines.CancellationException) {
                                                throw x54
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x54,
                                                    "Home: element m3Agree: events.change",
                                                    "assign notify",
                                                )
                                            }
                                        }
                                    }
                                androidx.compose.material3.Checkbox(
                                    checked = state.notify,
                                    onCheckedChange = { x57 ->
                                        x58(skPayload(M3CheckboxChangeEvent(`value` = x57)))
                                    },
                                )
...
                                        } catch (x59: Throwable) {
                                            if (x59 is kotlinx.coroutines.CancellationException) {
                                                throw x59
...
                                                    x59,
...
                                val x64: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x61 ->
...
                                            Validators.check8(x61, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x61)
                                        } catch (x62: Throwable) {
                                            if (x62 is kotlinx.coroutines.CancellationException) {
                                                throw x62
...
                                                    x62,
...
                                        } catch (x60: Throwable) {
                                            if (x60 is kotlinx.coroutines.CancellationException) {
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
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x70)
                                        } catch (x71: Throwable) {
                                            if (x71 is kotlinx.coroutines.CancellationException) {
                                                throw x71
...
                                                    x71,
...
                                        } catch (x69: Throwable) {
                                            if (x69 is kotlinx.coroutines.CancellationException) {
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
                                            x78(skPayload(M3TextFieldChangeEvent(`value` = x77)))
...
                                androidx.compose.material3.SearchBar(state = x68, inputField = x79)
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
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x83)
                                        } catch (x84: Throwable) {
                                            if (x84 is kotlinx.coroutines.CancellationException) {
                                                throw x84
...
                                                    x84,
...
                                        } catch (x82: Throwable) {
                                            if (x82 is kotlinx.coroutines.CancellationException) {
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
                                androidx.compose.material3.SearchBar(state = x81, inputField = x87)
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
                                            if (x90 is kotlinx.coroutines.CancellationException) {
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
Imports: import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.FilterChip (m3Kitchen) (dsl-screen-kit-android))
DSL:
```
id: m3Kitchen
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
events:
  click:
    assign:
      - path: category
        value: '"kitchen"'
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
                                androidx.compose.material3.FilterChip(
                                    selected = (state.category == "kitchen"),
                                    label = {
                                        Host(id = "m3KitchenLabel") {
                                            Text(
                                                text = "Kitchen",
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
...
                                        try {
                                            state = state.copy(category = "kitchen")
                                        } catch (x59: Throwable) {
                                            if (x59 is kotlinx.coroutines.CancellationException) {
                                                throw x59
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x59,
                                                    "Home: element m3Kitchen: events.click",
                                                    "assign category",
                                                )
                                            }
                                        }
                                    },
                                )
                                val x64: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x61 ->
                                        var error: DslErrorView<Any?>? = null
...
                                            Validators.check8(x61, "event")
...
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x61)
                                        } catch (x62: Throwable) {
                                            if (x62 is kotlinx.coroutines.CancellationException) {
                                                throw x62
...
                                                    x62,
...
                                        } catch (x60: Throwable) {
                                            if (x60 is kotlinx.coroutines.CancellationException) {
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
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x70)
                                        } catch (x71: Throwable) {
                                            if (x71 is kotlinx.coroutines.CancellationException) {
                                                throw x71
...
                                                    x71,
...
                                        } catch (x69: Throwable) {
                                            if (x69 is kotlinx.coroutines.CancellationException) {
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
                                            x78(skPayload(M3TextFieldChangeEvent(`value` = x77)))
...
                                androidx.compose.material3.SearchBar(state = x68, inputField = x79)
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
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x83)
                                        } catch (x84: Throwable) {
                                            if (x84 is kotlinx.coroutines.CancellationException) {
                                                throw x84
...
                                                    x84,
...
                                        } catch (x82: Throwable) {
                                            if (x82 is kotlinx.coroutines.CancellationException) {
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
                                androidx.compose.material3.SearchBar(state = x81, inputField = x87)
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
                                            if (x90 is kotlinx.coroutines.CancellationException) {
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
Imports: import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.ExposedDropdownMenuBox (m3Sort) (dsl-screen-kit-android))
DSL:
```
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
          - path: sortOpen
            value: 'false'
        routes: []
slots: {}
events:
  expandedChange:
    assign:
      - path: sortOpen
        value: ${event.value}
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
import androidx.compose.material3.ExposedDropdownMenu
...
    data class M3ExposedDropdownMenuBoxExpandedChangeEvent (

        @SerialName(value = "value")
        val `value`: kotlin.Boolean

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): M3ExposedDropdownMenuBoxExpandedChangeEvent =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of M3ExposedDropdownMenuBoxExpandedChangeEvent: every required field at
     * the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroM3ExposedDropdownMenuBoxExpandedChangeEvent():
        M3ExposedDropdownMenuBoxExpandedChangeEvent =
            M3ExposedDropdownMenuBoxExpandedChangeEvent(
        `value` = false,
    )

    /**
     * 
     *
     * @param `value`
     */
    @Serializable
...
                                val x64: (JsonElement) -> Unit =
                                    latestPayloadEvent(scope) { x61 ->
                                        var error: DslErrorView<Any?>? = null
                                        var event = Schemas.zeroSchema3()
                                        try {
                                            Validators.check8(x61, "event")
                                            event =
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x61)
                                        } catch (x62: Throwable) {
                                            if (x62 is kotlinx.coroutines.CancellationException) {
                                                throw x62
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x62,
                                                    "Home: element m3Sort: events.expandedChange",
                                                    "seam",
                                                )
                                            }
                                        }
                                        try {
                                            state = state.copy(sortOpen = event.`value`)
                                        } catch (x60: Throwable) {
                                            if (x60 is kotlinx.coroutines.CancellationException) {
                                                throw x60
                                            }
                                            if (error == null) {
                                                error = catchError(
                                                    x60,
                                                    "Home: element m3Sort: events.expandedChange",
                                                    "assign sortOpen",
                                                )
                                            }
                                        }
                                    }
                                androidx.compose.material3.ExposedDropdownMenuBox(
                                    expanded = (state.sortOpen ?: false),
                                    onExpandedChange = { x63 ->
                                        x64(
                                            skPayload(
                                                M3ExposedDropdownMenuBoxExpandedChangeEvent(
                                                    `value` = x63,
                                                ),
                                            ),
                                        )
                                    },
                                ) {
                                    Host(id = "m3SortChosen") {
                                        Text(
                                            text = "Sort by price",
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
                                    ExposedDropdownMenu(
                                        expanded = (state.sortOpen ?: false),
                                        onDismissRequest = latestEvent(scope) {
                                            var error: DslErrorView<Any?>? = null
                                            try {
                                                state = state.copy(sortOpen = false)
                                            } catch (x65: Throwable) {
                                                if (
                                                    x65 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x65
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x65,
                                                        "Home: element m3SortMenu: events.dismissRequest",
                                                        "assign sortOpen",
                                                    )
                                                }
                                            }
                                        },
                                    ) {
                                        androidx.compose.material3.DropdownMenuItem(
                                            text = {
                                                Host(id = "m3SortPriceText") {
                                                    Text(
                                                        text = "Price",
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
                                                    state = state.copy(sortOpen = false)
                                                } catch (x66: Throwable) {
                                                    if (
                                                        x66 is kotlinx.coroutines.CancellationException
                                                    ) {
                                                        throw x66
                                                    }
                                                    if (error == null) {
                                                        error = catchError(
                                                            x66,
                                                            "Home: element m3SortPrice: events.click",
                                                            "assign sortOpen",
                                                        )
                                                    }
                                                }
                                            },
                                        )
                                    }
                                }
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
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x70)
                                        } catch (x71: Throwable) {
                                            if (x71 is kotlinx.coroutines.CancellationException) {
                                                throw x71
...
                                                    x71,
...
                                        } catch (x69: Throwable) {
                                            if (x69 is kotlinx.coroutines.CancellationException) {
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
                                            x78(skPayload(M3TextFieldChangeEvent(`value` = x77)))
...
                                androidx.compose.material3.SearchBar(state = x68, inputField = x79)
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
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x83)
                                        } catch (x84: Throwable) {
                                            if (x84 is kotlinx.coroutines.CancellationException) {
                                                throw x84
...
                                                    x84,
...
                                        } catch (x82: Throwable) {
                                            if (x82 is kotlinx.coroutines.CancellationException) {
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
                                androidx.compose.material3.SearchBar(state = x81, inputField = x87)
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
                                            if (x90 is kotlinx.coroutines.CancellationException) {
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
Imports: import androidx.compose.material3.ExposedDropdownMenu; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.ExposedDropdownMenu (m3SortMenu) (dsl-screen-kit-android))
DSL:
```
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
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
import androidx.compose.material3.ExposedDropdownMenu
...
                                    ExposedDropdownMenu(
                                        expanded = (state.sortOpen ?: false),
                                        onDismissRequest = latestEvent(scope) {
                                            var error: DslErrorView<Any?>? = null
                                            try {
                                                state = state.copy(sortOpen = false)
                                            } catch (x65: Throwable) {
                                                if (
                                                    x65 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x65
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x65,
                                                        "Home: element m3SortMenu: events.dismissRequest",
                                                        "assign sortOpen",
                                                    )
                                                }
                                            }
                                        },
                                    ) {
                                        androidx.compose.material3.DropdownMenuItem(
                                            text = {
                                                Host(id = "m3SortPriceText") {
                                                    Text(
                                                        text = "Price",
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
                                                    state = state.copy(sortOpen = false)
                                                } catch (x66: Throwable) {
                                                    if (
                                                        x66 is kotlinx.coroutines.CancellationException
                                                    ) {
                                                        throw x66
                                                    }
                                                    if (error == null) {
                                                        error = catchError(
                                                            x66,
                                                            "Home: element m3SortPrice: events.click",
                                                            "assign sortOpen",
                                                        )
                                                    }
                                                }
                                            },
                                        )
                                    }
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
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x70)
                                        } catch (x71: Throwable) {
                                            if (x71 is kotlinx.coroutines.CancellationException) {
                                                throw x71
...
                                                    x71,
...
                                        } catch (x69: Throwable) {
                                            if (x69 is kotlinx.coroutines.CancellationException) {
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
                                            x78(skPayload(M3TextFieldChangeEvent(`value` = x77)))
...
                                androidx.compose.material3.SearchBar(state = x68, inputField = x79)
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
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x83)
                                        } catch (x84: Throwable) {
                                            if (x84 is kotlinx.coroutines.CancellationException) {
                                                throw x84
...
                                                    x84,
...
                                        } catch (x82: Throwable) {
                                            if (x82 is kotlinx.coroutines.CancellationException) {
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
                                androidx.compose.material3.SearchBar(state = x81, inputField = x87)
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
                                            if (x90 is kotlinx.coroutines.CancellationException) {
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
Imports: import androidx.compose.material3.ExposedDropdownMenu; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.DropdownMenuItem (m3SortPrice) (dsl-screen-kit-android))
DSL:
```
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
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
                                    ) {
                                        androidx.compose.material3.DropdownMenuItem(
                                            text = {
                                                Host(id = "m3SortPriceText") {
                                                    Text(
                                                        text = "Price",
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
                                                    state = state.copy(sortOpen = false)
                                                } catch (x66: Throwable) {
                                                    if (
                                                        x66 is kotlinx.coroutines.CancellationException
                                                    ) {
                                                        throw x66
                                                    }
                                                    if (error == null) {
                                                        error = catchError(
                                                            x66,
                                                            "Home: element m3SortPrice: events.click",
                                                            "assign sortOpen",
                                                        )
                                                    }
                                                }
                                            },
                                        )
                                    }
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
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x70)
                                        } catch (x71: Throwable) {
                                            if (x71 is kotlinx.coroutines.CancellationException) {
                                                throw x71
...
                                                    x71,
...
                                        } catch (x69: Throwable) {
                                            if (x69 is kotlinx.coroutines.CancellationException) {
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
                                            x78(skPayload(M3TextFieldChangeEvent(`value` = x77)))
...
                                androidx.compose.material3.SearchBar(state = x68, inputField = x79)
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
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x83)
                                        } catch (x84: Throwable) {
                                            if (x84 is kotlinx.coroutines.CancellationException) {
                                                throw x84
...
                                                    x84,
...
                                        } catch (x82: Throwable) {
                                            if (x82 is kotlinx.coroutines.CancellationException) {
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
                                androidx.compose.material3.SearchBar(state = x81, inputField = x87)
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
                                            if (x90 is kotlinx.coroutines.CancellationException) {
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
Imports: import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.json.JsonElement
##### driver.m3 (m3.SearchBar (m3FindProducts) (dsl-screen-kit-android))
DSL:
```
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
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
    data class M3SearchBarExpandedChangeEvent (

        @SerialName(value = "value")
        val `value`: kotlin.Boolean

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): M3SearchBarExpandedChangeEvent =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of M3SearchBarExpandedChangeEvent: every required field at the zero of
     * its
     * own type, every optional field absent.
     */
    internal fun zeroM3SearchBarExpandedChangeEvent(): M3SearchBarExpandedChangeEvent =
        M3SearchBarExpandedChangeEvent(
        `value` = false,
    )

    /**
     * 
     *
     * @param `value`
     */
    @Serializable
...
                                                    "Home: element m3FindProducts: events.expandedChange",
...
                                                    "Home: element m3FindProducts: events.expandedChange",
...
                                                M3SearchBarExpandedChangeEvent(
...
                                val x79: @Composable () -> Unit = {
                                    val x78: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x75 ->
                                            var error: DslErrorView<Any?>? = null
                                            var event = Schemas.zeroSchema5()
                                            try {
                                                Validators.check2(x75, "event")
                                                event = ktJson
                                                    .decodeFromJsonElement<Schemas.Schema5>(
                                                        x75,
                                                    )
                                            } catch (x76: Throwable) {
                                                if (
                                                    x76 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x76
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x76,
                                                        "Home: element m3FindProductsField: events.change",
                                                        "seam",
                                                    )
                                                }
                                            }
                                            try {
                                                state = state.copy(query = event.`value`)
                                            } catch (x74: Throwable) {
                                                if (
                                                    x74 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x74
                                                }
                                                if (error == null) {
                                                    error = catchError(
                                                        x74,
                                                        "Home: element m3FindProductsField: events.change",
                                                        "assign query",
                                                    )
                                                }
                                            }
                                        }
                                    androidx.compose.material3.TextField(
                                        value = state.query,
                                        singleLine = true,
                                        onValueChange = { x77 ->
                                            x78(skPayload(M3TextFieldChangeEvent(`value` = x77)))
                                        },
                                    )
                                }
                                androidx.compose.material3.SearchBar(state = x68, inputField = x79)
                                androidx.compose.material3.ExpandedFullScreenSearchBar(
                                    state = x68,
                                    inputField = x79,
                                ) {
                                    Host(id = "m3FindProductsResult") {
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
                                            event =
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x83)
                                        } catch (x84: Throwable) {
                                            if (x84 is kotlinx.coroutines.CancellationException) {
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
                                            if (x82 is kotlinx.coroutines.CancellationException) {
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
...
                                androidx.compose.material3.SearchBar(state = x81, inputField = x87)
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
                                            if (x90 is kotlinx.coroutines.CancellationException) {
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
                                            event =
                                                ktJson.decodeFromJsonElement<Schemas.Schema3>(x83)
                                        } catch (x84: Throwable) {
                                            if (x84 is kotlinx.coroutines.CancellationException) {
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
                                            if (x82 is kotlinx.coroutines.CancellationException) {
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
                                androidx.compose.material3.SearchBar(state = x81, inputField = x87)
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
                                            if (x90 is kotlinx.coroutines.CancellationException) {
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
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
                                androidx.compose.material3.SecondaryTabRow(selectedTabIndex = 0) {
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
                                        onClick = {},
                                    )
                                    androidx.compose.material3.Tab(
                                        selected = false,
                                        text = {
                                            Host(id = "m3SectionsReviewsTabText") {
                                                Text(
                                                    text = "Reviews",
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
                                        onClick = {},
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
                                        onClick = {},
                                    )
                                    androidx.compose.material3.Tab(
```
Imports: import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor
