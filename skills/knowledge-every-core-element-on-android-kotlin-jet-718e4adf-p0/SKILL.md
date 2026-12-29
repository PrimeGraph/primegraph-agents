---
name: knowledge-every-core-element-on-android-kotlin-jet-718e4adf-p0
description: "Reference text the PrimeGraph agents load at their start; it is never invoked by hand."
user-invocable: false
---

## Every core element on Android (Kotlin, Jetpack Compose)

### element Row
Lays its children out horizontally. Children: many (`children`). Events: tap, doubleTap, longPress.

#### Facts
Group: Layout. Children: multi.
Slots: none. Binds a value: false.
Event tap on web, ios, android
Event doubleTap on web, ios, android
Event longPress on web, ios, android

#### Fields
- mainAxisAlignment?: enum start|end|center|spaceBetween|spaceAround|spaceEvenly — Distribution of free space along the main axis; default start
- crossAxisAlignment?: enum start|end|center|stretch|baseline — Alignment of the children on the cross axis; default center
- mainAxisSize?: enum max|min — Whether the element takes all main-axis space or hugs its children; default max
- spacing?: responsiveNumber — Gap between consecutive children in logical pixels, responsive; default 0
- startSpacing?: number — Extra space before the first child; default 0
- endSpacing?: number — Extra space after the last child; default 0
- scrollable?: boolean — Wraps the children in a scroll view along the main axis; default false
- wrap?: boolean — Starts a new line of children when a line is full, the Figma auto layout wrap; default false
- runSpacing?: number — Wrap only: gap between two lines of children; default 0
- runAlignment?: enum start|end|center|spaceBetween|spaceAround|spaceEvenly — Wrap only: placement of the lines on the cross axis; default start
- reverseZIndex?: boolean — Paints earlier children above later ones, the Figma "first on top" canvas stacking; default false


#### What it compiles into
##### element.Row (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun Row(
    mainAxisAlignment: String,
    crossAxisAlignment: String,
    spacing: Float,
    startSpacing: Float,
    endSpacing: Float,
    scrollable: Boolean,
    reverseZIndex: Boolean,
    wrap: Boolean,
    runSpacing: Float,
    runAlignment: String,
    content: @Composable () -> Unit,
) {
```
Imports: import androidx.compose.foundation.horizontalScroll; import androidx.compose.foundation.layout.ExperimentalLayoutApi; import androidx.compose.foundation.layout.FlowRow; import androidx.compose.foundation.layout.IntrinsicSize; import androidx.compose.foundation.layout.height; import androidx.compose.foundation.layout.padding; import androidx.compose.foundation.rememberScrollState; import androidx.compose.runtime.Composable; import androidx.compose.runtime.CompositionLocalProvider; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.unit.dp
Runtime helpers: Linear

#### Rules the validators hold it to
- Refused with "Only multi-child elements repeat": `repeat` is `{ items: '${…a list…}', item: product, index: i, key: null, maxItems: null }`: `item` and `index` are distinct plain variable names, `maxItems` a whole number.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-elements-android.yaml at ElLayout2.tree.children.1.children.1:
```yaml
id: spacerRow
element: Row
props: {}
children:
  - id: spacerStart
    element: Text
    props:
      text: '"Start"'
  - id: spacerFlex
    element: Spacer
    props:
      flex: '1'
  - id: spacerEnd
    element: Text
    props:
      text: '"End"'
```

### element Column
Lays its children out vertically. Children: many (`children`). Events: tap, doubleTap, longPress.

#### Facts
Group: Layout. Children: multi.
Slots: none. Binds a value: false.
Event tap on web, ios, android
Event doubleTap on web, ios, android
Event longPress on web, ios, android

#### Fields
- mainAxisAlignment?: enum start|end|center|spaceBetween|spaceAround|spaceEvenly — Distribution of free space along the main axis; default start
- crossAxisAlignment?: enum start|end|center|stretch|baseline — Alignment of the children on the cross axis; default center
- mainAxisSize?: enum max|min — Whether the element takes all main-axis space or hugs its children; default max
- spacing?: responsiveNumber — Gap between consecutive children in logical pixels, responsive; default 0
- startSpacing?: number — Extra space before the first child; default 0
- endSpacing?: number — Extra space after the last child; default 0
- scrollable?: boolean — Wraps the children in a scroll view along the main axis; default false
- reverseZIndex?: boolean — Paints earlier children above later ones, the Figma "first on top" canvas stacking; default false


#### What it compiles into
##### element.Column (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun Column(
    mainAxisAlignment: String,
    crossAxisAlignment: String,
    spacing: Float,
    startSpacing: Float,
    endSpacing: Float,
    scrollable: Boolean,
    reverseZIndex: Boolean,
    content: @Composable () -> Unit,
) {
```
Imports: import androidx.compose.foundation.layout.padding; import androidx.compose.foundation.rememberScrollState; import androidx.compose.foundation.verticalScroll; import androidx.compose.runtime.Composable; import androidx.compose.runtime.CompositionLocalProvider; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.unit.dp
Runtime helpers: Linear

#### Rules the validators hold it to
The same, word for word, as under "element Row" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-ios-plain.yaml at Home.tree.children.11.children.2:
```yaml
id: codes
element: Column
props:
  spacing:
    base: ${theme.spacing.sm}
children:
  - id: shopCode
    element: Barcode
    props:
      kind: '"qrCode"'
      value: '"https://primegraph.ai"'
```

### element Stack
Layers its children on top of each other, the first child at the bottom; each child is positioned by its layout alignment. Children: many (`children`). Events: tap, doubleTap, longPress.

#### Facts
Group: Layout. Children: multi.
Slots: none. Binds a value: false.
Event tap on web, ios, android
Event doubleTap on web, ios, android
Event longPress on web, ios, android

#### Fields
- alignment?: { x, y } — Alignment of children that set no alignment of their own; default (0, 0)
- fit?: enum loose|expand|passthrough — How children without a size are sized; default loose

##### ScreenKitAlignment - A position within a box: x from -1 (left) to 1 (right), y from -1 (top) to 1 (bottom); (0, 0) is the center. Values outside [-1, 1] place the content outside the box
- x: ScreenKitNumber, required - Horizontal position, -1..1
- y: ScreenKitNumber, required - Vertical position, -1..1


#### What it compiles into
##### element.Stack (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun Stack(
    content: @Composable () -> Unit,
) {
```
Imports: import androidx.compose.runtime.Composable; import androidx.compose.runtime.CompositionLocalProvider; import androidx.compose.ui.Modifier; import androidx.compose.ui.layout.Layout; import androidx.compose.ui.layout.Placeable; import androidx.compose.ui.layout.layoutId; import androidx.compose.ui.unit.Constraints; import androidx.compose.ui.unit.Density; import androidx.compose.ui.unit.dp; import kotlin.math.max; import kotlin.math.roundToInt

#### Rules the validators hold it to
The same, word for word, as under "element Row" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-ios-plain.yaml at Home.tree.children.5:
```yaml
id: hero
element: Stack
props:
  alignment:
    x: '0'
    'y': '0'
layout:
  height:
    base:
      unit: '"px"'
      value: '160'
children:
  - id: heroCaption
    element: Text
    props:
      text: '"New arrivals"'
      style:
        style: ${theme.typography.headlineSmall}
        color: ${theme.colors.secondaryBackground}
    layout:
      alignment:
        x: '0'
        'y': '1'
```

### element Flex
A Row or a Column whose axis is chosen by a condition. Children: many (`children`). Events: tap, doubleTap, longPress.

#### Facts
Group: Layout. Children: multi.
Slots: none. Binds a value: false.
Event tap on web, ios, android
Event doubleTap on web, ios, android
Event longPress on web, ios, android

#### Fields
- horizontal?: boolean — True lays the children out as a Row, false as a Column; default true
- mainAxisAlignment?: enum start|end|center|spaceBetween|spaceAround|spaceEvenly — Distribution of free space along the main axis; default start
- crossAxisAlignment?: enum start|end|center|stretch|baseline — Alignment of the children on the cross axis; default center
- mainAxisSize?: enum max|min — Whether the element takes all main-axis space or hugs its children; default max
- spacing?: responsiveNumber — Gap between consecutive children in logical pixels, responsive; default 0
- startSpacing?: number — Extra space before the first child; default 0
- endSpacing?: number — Extra space after the last child; default 0
- scrollable?: boolean — Wraps the children in a scroll view along the main axis; default false
- reverseZIndex?: boolean — Paints earlier children above later ones, the Figma "first on top" canvas stacking; default false


#### What it compiles into
##### element.Flex (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun Flex(
    mainAxisAlignment: String,
    crossAxisAlignment: String,
    spacing: Float,
    startSpacing: Float,
    endSpacing: Float,
    scrollable: Boolean,
    reverseZIndex: Boolean,
    horizontal: Boolean,
    content: @Composable () -> Unit,
) {
```
Imports: import androidx.compose.foundation.horizontalScroll; import androidx.compose.foundation.layout.padding; import androidx.compose.foundation.rememberScrollState; import androidx.compose.foundation.verticalScroll; import androidx.compose.runtime.Composable; import androidx.compose.runtime.CompositionLocalProvider; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.unit.dp
Runtime helpers: Linear

#### Rules the validators hold it to
The same, word for word, as under "element Row" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.0.children.1:
```yaml
id: layoutFlex
element: Flex
props:
  horizontal: 'true'
  mainAxisAlignment: '"spaceBetween"'
  crossAxisAlignment: '"center"'
  spacing:
    base: ${theme.spacing.sm}
children:
  - id: layoutFlexLeft
    element: Text
    props:
      text: '"Flex start"'
  - id: layoutFlexSpacer
    element: Spacer
    props:
      flex: '1'
  - id: layoutFlexRight
    element: Text
    props:
      text: '"Flex end"'
```

### element Wrap
Lays its children out in runs along an axis, starting a new run when a run is full. Children: many (`children`). Events: none.

#### Facts
Group: Layout. Children: multi.
Slots: none. Binds a value: false.

#### Fields
- direction?: enum horizontal|vertical — Main axis of the runs; default horizontal
- spacing?: number — Gap between children within a run; default 0
- runSpacing?: number — Gap between runs; default 0
- alignment?: enum start|end|center|spaceBetween|spaceAround|spaceEvenly — Placement of children within a run; default start
- runAlignment?: enum start|end|center|spaceBetween|spaceAround|spaceEvenly — Placement of the runs on the cross axis; default start
- crossAxisAlignment?: enum start|end|center — Alignment of children within a run on the cross axis; default start
- verticalDirection?: enum down|up — Direction runs grow in; default down


#### What it compiles into
##### element.Wrap (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun Wrap(
    direction: String,
    spacing: Float,
    runSpacing: Float,
    alignment: String,
    runAlignment: String,
    crossAxisAlignment: String,
    verticalDirection: String,
    content: @Composable () -> Unit,
) {
```
Imports: import androidx.compose.foundation.layout.ExperimentalLayoutApi; import androidx.compose.foundation.layout.FlowColumn; import androidx.compose.foundation.layout.FlowRow; import androidx.compose.runtime.Composable; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.unit.dp

#### Rules the validators hold it to
The same, word for word, as under "element Row" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.0.children.2:
```yaml
id: layoutWrap
element: Wrap
props:
  direction: '"horizontal"'
  spacing: '8'
  runSpacing: '8'
children:
  - id: layoutWrapMugs
    element: Text
    props:
      text: '"Mugs"'
  - id: layoutWrapKettles
    element: Text
    props:
      text: '"Kettles"'
  - id: layoutWrapTeapots
    element: Text
    props:
      text: '"Teapots"'
```

### element Container
A box with size, decoration and one child. Children: one (`child`). Events: tap, doubleTap, longPress, contextMenu `{ x, y }`, press `{ x, y }`, release `{ x, y }`, hoverEnter, hoverExit, appear, disappear.

#### Facts
Group: Layout. Children: single.
Slots: none. Binds a value: false.
Event tap on web, ios, android
Event doubleTap on web, ios, android
Event longPress on web, ios, android
Event contextMenu on web, ios, android: {"type":"object","required":["x","y"],"properties":{"x":{"type":"number"},"y":{"type":"number"}}}
Event press on web, ios, android: {"type":"object","required":["x","y"],"properties":{"x":{"type":"number"},"y":{"type":"number"}}}
Event release on web, ios, android: {"type":"object","required":["x","y"],"properties":{"x":{"type":"number"},"y":{"type":"number"}}}
Event hoverEnter on web, ios, android
Event hoverExit on web, ios, android
Event appear on web, ios, android
Event disappear on web, ios, android

#### Fields
- decoration?: { shape?, fills?, fillStyle?, strokes?, strokeStyle?, radius?, cornerSmoothing?, effects?, effectStyle? } — Shape, fill, border, shadows and background image; default: the platform styling of the element
- childAlignment? (nullable): { x, y } — Alignment of the child within the box; null sizes the box to the child when no size is set
- safeArea?: boolean — Keeps the content out of notches, status and navigation bars; default false
- implicitAnimation? (nullable): { duration?, curve? } — Animates changes of size and decoration; null disables it

##### ScreenKitDecoration - Box decoration of container-like elements, the box styling of a Figma frame: shape, fills, stroke, corner radii and effects, each either inline or taken from a theme style
- shape: ScreenKitShapeValue, optional - Box shape; a circle ignores the corner radii; default rectangle
- fills: ScreenKitPaintsList, optional - Background paints, painted bottom to top; default none (transparent)
- fillStyle: string, optional - Name of a theme paint style (`theme.styles.paints`) used instead of `fills`; default none
- strokes: ScreenKitStroke, optional - Stroke along the outline; default none
- strokeStyle: string, optional - Name of a theme paint style used instead of the paints of `strokes`; default none
- radius: ScreenKitCornerRadius, optional - Corner radii; default 0
- cornerSmoothing: ScreenKitNumber, optional - Smoothing of the rounded corners towards a continuous curve (iOS squircle), 0..1; default 0
- effects: ScreenKitEffectsList, optional - Shadows and blurs, drawn in order; default none
- effectStyle: string, optional - Name of a theme effect style (`theme.styles.effects`) used instead of `effects`; default none

##### ScreenKitSolidPaint - A solid color paint
- kind: one of "solid", required - Paint kind
- color: ScreenKitColor, required - Paint color
- opacity: ScreenKitNumber, optional - Opacity of the paint, 0..1, multiplied into the color's own alpha; default 1
- visible: ScreenKitBoolean, optional - Whether the paint is painted; default true
- blendMode: ScreenKitBlendModeValue, optional - How the paint blends with the paints below it; default normal

##### ScreenKitGradientPaint - A gradient paint
- kind: one of "gradient", required - Paint kind
- gradient: ScreenKitGradient, required - The gradient
- opacity: ScreenKitNumber, optional - Opacity of the paint, 0..1, multiplied into every stop; default 1
- visible: ScreenKitBoolean, optional - Whether the paint is painted; default true
- blendMode: ScreenKitBlendModeValue, optional - How the paint blends with the paints below it; default normal

##### ScreenKitLinearGradient - A linear gradient across the whole box along a direction; the gradient line spans the box from corner to corner the way CSS draws it, so a stop outside 0..1 lies beyond the box
- kind: one of "linear", required - Gradient kind
- angle: ScreenKitNumber, required - Direction in degrees, clockwise; 0 runs left to right, 90 top to bottom
- stops: ScreenKitGradientStopsList, required - Color stops, at least two, in increasing position

##### ScreenKitGradientStop - One color stop of a gradient
- color: ScreenKitColor, required - Stop color
- position: ScreenKitNumber, required - Stop position along the gradient, 0..1

##### ScreenKitRadialGradient - An elliptical gradient from a center outwards; position 1 lies on the ellipse of the two radii
- kind: one of "radial", required - Gradient kind
- center: ScreenKitAlignment, required - Center of the gradient
- radiusX: ScreenKitNumber, required - Horizontal radius, a fraction of the box width; 0.5 reaches the sides from a centered gradient
- radiusY: ScreenKitNumber, required - Vertical radius, a fraction of the box height; 0.5 reaches the top and the bottom from a centered gradient
- stops: ScreenKitGradientStopsList, required - Color stops, at least two, in increasing position

##### ScreenKitAlignment - spelled out above, at its first use.

##### ScreenKitAngularGradient - A conic gradient sweeping once around a center, clockwise; position 0 and 1 meet at the start direction
- kind: one of "angular", required - Gradient kind
- center: ScreenKitAlignment, required - Center of the sweep
- angle: ScreenKitNumber, required - Direction the sweep starts from, in degrees clockwise; 0 points right, 90 points down
- stops: ScreenKitGradientStopsList, required - Color stops, at least two, in increasing position

##### ScreenKitDiamondGradient - A gradient spreading from a center in a diamond; position 1 lies on the diamond whose corners are the two radii away from the center
- kind: one of "diamond", required - Gradient kind
- center: ScreenKitAlignment, required - Center of the diamond
- radiusX: ScreenKitNumber, required - Horizontal half-diagonal, a fraction of the box width
- radiusY: ScreenKitNumber, required - Vertical half-diagonal, a fraction of the box height
- stops: ScreenKitGradientStopsList, required - Color stops, at least two, in increasing position

##### ScreenKitImagePaint - An image paint
- kind: one of "image", required - Paint kind
- source: ScreenKitMediaSource, required - Image source
- scaleMode: ScreenKitImageScaleModeValue, optional - How the image fills the box; default fill
- alignment: ScreenKitAlignment, optional - Fill and fit only: the focal point of the image, the point kept in view when it is cropped by fill or placed by fit; default (0, 0), the center
- cropRect: ScreenKitRect, optional, nullable: true - Crop only: the part of the image stretched over the box, in fractions of the image; null shows the whole image
- tileScale: ScreenKitNumber, optional - Tile only: scale of one tile relative to the image's own size; default 1
- rotation: ScreenKitNumber, optional - Rotation of the image in degrees, clockwise, in quarter turns; default 0
- filters: ScreenKitImageFilters, optional - Color adjustments of the image; default none
- opacity: ScreenKitNumber, optional - Opacity of the paint, 0..1; default 1
- visible: ScreenKitBoolean, optional - Whether the paint is painted; default true
- blendMode: ScreenKitBlendModeValue, optional - How the paint blends with the paints below it; default normal

##### ScreenKitAssetMediaSource - Media loaded from a project asset; the emit copies the asset into the package
- kind: one of "asset", required - Media source kind
- assetId: string, required - Identifier of the project asset
- darkAssetId: string, optional, nullable: true - Asset used in dark mode; null uses `assetId` in both modes

##### ScreenKitUrlMediaSource - Media loaded from a URL at runtime
- kind: one of "url", required - Media source kind
- url: ScreenKitText, required - Absolute URL (RFC 3986), a JSON string literal or a `${...}` DSL expression

##### ScreenKitRect - A rectangle in fractions of a box: `x` and `y` from 0 (left, top) to 1 (right, bottom), `width` and `height` from 0 to 1
- x: ScreenKitNumber, required - Left edge, a fraction of the box width
- y: ScreenKitNumber, required - Top edge, a fraction of the box height
- width: ScreenKitNumber, required - Width, a fraction of the box width
- height: ScreenKitNumber, required - Height, a fraction of the box height

##### ScreenKitImageFilters - Color adjustments of an image paint, the Figma image filters; each runs from -1 to 1 and 0 leaves the image as it is
- exposure: ScreenKitNumber, optional - Brightens (positive) or darkens (negative) the image; default 0
- contrast: ScreenKitNumber, optional - Raises or lowers the contrast; default 0
- saturation: ScreenKitNumber, optional - Raises the saturation, or desaturates down to grey at -1; default 0
- temperature: ScreenKitNumber, optional - Warms (positive) or cools (negative) the colors; default 0
- tint: ScreenKitNumber, optional - Shifts the colors towards magenta (positive) or green (negative); default 0
- highlights: ScreenKitNumber, optional - Brightens or darkens the light areas; default 0
- shadows: ScreenKitNumber, optional - Brightens or darkens the dark areas; default 0

##### ScreenKitVideoPaint - A video paint: a muted looping clip filling the box the way an image paint does, under the content and the paints above it. The poster shows until the video plays and wherever it cannot play
- kind: one of "video", required - Paint kind
- source: ScreenKitMediaSource, required - Video source
- poster: ScreenKitMediaSource, optional, nullable: true - Image shown before the video plays and while it is stopped; null for none
- scaleMode: ScreenKitImageScaleModeValue, optional - How the video fills the box; default fill
- alignment: ScreenKitAlignment, optional - Fill and fit only: the focal point of the video, the point kept in view when it is cropped by fill or placed by fit; default (0, 0), the center
- cropRect: ScreenKitRect, optional, nullable: true - Crop only: the part of the video stretched over the box, in fractions of the video; null shows the whole video
- tileScale: ScreenKitNumber, optional - Tile only: scale of one tile relative to the video's own size; default 1
- autoplay: ScreenKitBoolean, optional - Starts playing when shown; default true. An autoplaying video always plays muted, the way iOS, Android and the browsers allow it
- loop: ScreenKitBoolean, optional - Restarts at the end; default true
- muted: ScreenKitBoolean, optional - Plays without sound; default true
- filters: ScreenKitImageFilters, optional - Color adjustments of the video; default none
- opacity: ScreenKitNumber, optional - Opacity of the paint, 0..1; default 1
- visible: ScreenKitBoolean, optional - Whether the paint is painted; default true
- blendMode: ScreenKitBlendModeValue, optional - How the paint blends with the paints below it; default normal

##### ScreenKitStroke - The stroke of a box or a vector, the way Figma strokes a layer: paints drawn along the outline with one weight (or one weight per side of a box), aligned inside, on or outside the outline, solid or dashed, with caps and joins. A stroke draws over the content and takes no room unless `includedInLayout` says so
- paints: ScreenKitPaintsList, required - Paints of the stroke, painted bottom to top
- weight: ScreenKitNumber, optional - Stroke weight in logical pixels; default 1
- sideWeights: ScreenKitEdgeInsets, optional, nullable: true - Boxes only: a weight per side, replacing `weight`; null strokes every side with `weight`
- align: ScreenKitStrokeAlignValue, optional - Where the stroke sits relative to the outline; default inside
- dashes: ScreenKitNumbersList, optional - Dash pattern, alternating dash and gap lengths in logical pixels; empty draws a solid stroke; default empty
- cap: ScreenKitStrokeCapValue, optional - Vectors only: decoration of the open ends of a path; default none
- join: ScreenKitStrokeJoinValue, optional - Vectors only: shape of the corners of a path; default miter
- includedInLayout: ScreenKitBoolean, optional - Boxes only: the stroke takes room inside the box like padding, the Figma strokesIncludedInLayout; default false

##### ScreenKitEdgeInsets - Spacing on four sides in logical pixels, used for padding, margins and other insets; 0 means none
- top: ScreenKitNumber, optional - Top spacing; default 0
- right: ScreenKitNumber, optional - Right spacing; default 0
- bottom: ScreenKitNumber, optional - Bottom spacing; default 0
- left: ScreenKitNumber, optional - Left spacing; default 0

##### ScreenKitCornerRadius - Corner radii in logical pixels; 0 is a square corner
- topLeft: ScreenKitNumber, optional - TopLeft radius; default 0
- topRight: ScreenKitNumber, optional - TopRight radius; default 0
- bottomRight: ScreenKitNumber, optional - BottomRight radius; default 0
- bottomLeft: ScreenKitNumber, optional - BottomLeft radius; default 0

##### ScreenKitDropShadowEffect - A shadow cast outside the layer
- kind: one of "dropShadow", required - Effect kind
- color: ScreenKitColor, required - Shadow color, usually translucent, e.g. `#00000033`
- x: ScreenKitNumber, required - Horizontal offset in logical pixels, positive to the right
- y: ScreenKitNumber, required - Vertical offset in logical pixels, positive downwards
- blur: ScreenKitNumber, required - Blur radius in logical pixels
- spread: ScreenKitNumber, required - Spread in logical pixels; grows (positive) or shrinks the shadow
- visible: ScreenKitBoolean, optional - Whether the effect is drawn; default true
- blendMode: ScreenKitBlendModeValue, optional - How the shadow blends with what is below it; default normal
- showBehind: ScreenKitBoolean, optional - Shows the shadow through the translucent parts of the layer too; default false, the shadow is cut out under the layer

##### ScreenKitInnerShadowEffect - A shadow cast inside the layer, over its fills and under its content
- kind: one of "innerShadow", required - Effect kind
- color: ScreenKitColor, required - Shadow color
- x: ScreenKitNumber, required - Horizontal offset in logical pixels, positive to the right
- y: ScreenKitNumber, required - Vertical offset in logical pixels, positive downwards
- blur: ScreenKitNumber, required - Blur radius in logical pixels
- spread: ScreenKitNumber, required - Spread in logical pixels
- visible: ScreenKitBoolean, optional - Whether the effect is drawn; default true
- blendMode: ScreenKitBlendModeValue, optional - How the shadow blends with what is below it; default normal

##### ScreenKitLayerBlurEffect - Blurs the layer itself, its content included
- kind: one of "layerBlur", required - Effect kind
- radius: ScreenKitNumber, required - Blur radius in logical pixels, the Figma blur value
- visible: ScreenKitBoolean, optional - Whether the effect is drawn; default true

##### ScreenKitBackgroundBlurEffect - Blurs what is painted behind the layer where it shows through the layer's translucent fills
- kind: one of "backgroundBlur", required - Effect kind
- radius: ScreenKitNumber, required - Blur radius in logical pixels, the Figma blur value
- visible: ScreenKitBoolean, optional - Whether the effect is drawn; default true

##### ScreenKitImplicitAnimation - Animates changes of an element's own properties (size, color, decoration, text style)
- duration: ScreenKitInteger, optional - Duration in milliseconds; default 300
- curve: ScreenKitCurveValue, optional - Easing curve; default easeInAndOut


#### What it compiles into
##### element.Container (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun Container(
    childAlignment: Alignment?,
    safeArea: Boolean,
    animationDuration: Int?,
    content: @Composable BoxScope.() -> Unit,
) {
```
Imports: import androidx.compose.animation.animateContentSize; import androidx.compose.animation.core.tween; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.BoxScope; import androidx.compose.foundation.layout.WindowInsets; import androidx.compose.foundation.layout.safeDrawing; import androidx.compose.foundation.layout.windowInsetsPadding; import androidx.compose.runtime.Composable; import androidx.compose.runtime.CompositionLocalProvider; import androidx.compose.ui.Alignment; import androidx.compose.ui.BiasAlignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.unit.dp

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-elements-android.yaml at ElTabs1.tree.children.0.children.1.children.1:
```yaml
id: tabBarTopPage1
element: Container
props:
  childAlignment:
    x: '0'
    'y': '0'
child:
  id: tabBarTopPage1Label
  element: Text
  props:
    text: '"Details page"'
```

### element Card
A material surface with elevation, rounded corners and one child. Children: one (`child`). Events: tap, doubleTap, longPress, appear, disappear.

#### Facts
Group: Layout. Children: single.
Slots: none. Binds a value: false.
Event tap on web, ios, android
Event doubleTap on web, ios, android
Event longPress on web, ios, android
Event appear on web, ios, android
Event disappear on web, ios, android

#### Fields
- decoration?: { shape?, fills?, fillStyle?, strokes?, strokeStyle?, radius?, cornerSmoothing?, effects?, effectStyle? } — Fill, border and corner radii of the surface; default a solid `${theme.colors.secondaryBackground}` fill
- elevation?: number — Elevation shadow depth; 0 is flat; default 2
- shadowColor? (nullable): color — Color of the elevation shadow; null uses the platform default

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
##### element.Card (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun Card(
    content: @Composable BoxScope.() -> Unit,
) {
```
Imports: import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.BoxScope; import androidx.compose.runtime.Composable; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.unit.dp

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android-plain.yaml at Home.tree.children.9:
```yaml
id: guideCard
element: Card
props:
  elevation: '1'
child:
  id: guidePdf
  element: PdfViewer
  props:
    source:
      kind: asset
      assetId: skGuidePdf
    initialPage: '1'
  layout:
    height:
      base:
        unit: '"px"'
        value: '320'
```

### element ListView
A lazily rendered scrolling list; usually combined with repeat. Children: many (`children`). Events: scroll `{ offset, maxExtent }`, scrollStart `{ offset }`, scrollEnd `{ offset }`, scrollDirectionChange `{ direction }`, refresh, pageChange `{ pageIndex, pageSize }`, reorder `{ oldIndex, newIndex }`.

#### Facts
Group: Layout. Children: multi.
Slots: none. Binds a value: false.
Event scroll on web, ios, android: {"type":"object","required":["offset","maxExtent"],"properties":{"offset":{"type":"number"},"maxExtent":{"type":"number"}}}
Event scrollStart on web, ios, android: {"type":"object","required":["offset"],"properties":{"offset":{"type":"number"}}}
Event scrollEnd on web, ios, android: {"type":"object","required":["offset"],"properties":{"offset":{"type":"number"}}}
Event scrollDirectionChange on web, ios, android: {"type":"object","required":["direction"],"properties":{"direction":{"type":"string","enum":["towardsStart","towardsEnd"]}}}
Event refresh on web, ios, android
Event pageChange on web, ios, android: {"type":"object","required":["pageIndex","pageSize"],"properties":{"pageIndex":{"type":"integer"},"pageSize":{"type":"integer"}}}
Event reorder on web, ios, android: {"type":"object","required":["oldIndex","newIndex"],"properties":{"oldIndex":{"type":"integer"},"newIndex":{"type":"integer"}}}

#### Fields
- axis?: enum horizontal|vertical — Scroll axis; default vertical
- shrinkWrap?: boolean — Sizes the list to its content instead of taking all main-axis space; default false
- reverse?: boolean — Lays the children out from the end of the main axis; default false
- physics?: enum platform|bouncing|clamping|never|alwaysScrollable — Scroll physics; `never` disables user scrolling so the list scrolls with its parent; default platform
- pullToRefresh?: boolean — Enables pull to refresh; the element emits refresh and keeps the indicator until the handler completes; default false
- infiniteScroll? (nullable): { pageSize?, threshold? } — Infinite scroll paging; null disables it
- spacing?: number — Gap between consecutive items; default 0
- startSpacing?: number — Extra space before the first item; default 0
- endSpacing?: number — Extra space after the last item; default 0
- startAtEnd?: boolean — Starts scrolled to the end without reversing the order; default false
- reorderable?: boolean — Lets the user reorder the items by dragging; requires repeat; default false

##### ScreenKitInfiniteScroll - Infinite scroll paging of a list: when the user nears the end, the element emits pageChange with the next page index so a handler can append the next page to the repeated list
- pageSize: ScreenKitInteger, optional - Items per page; default 25
- threshold: ScreenKitInteger, optional - How many items before the end the next page is requested; default 5


#### What it compiles into
##### element.ListView (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun ListView(
    vertical: Boolean,
    physics: String,
    pullToRefresh: Boolean,
    refreshLook: SkRefreshLook,
    paging: SkPaging?,
    reverse: Boolean,
    spacing: Float,
    startSpacing: Float,
    endSpacing: Float,
    startAtEnd: Boolean,
    reorderable: Boolean,
    lazy: Boolean = true,
    onScroll: ((JsonElement) -> Unit)? = null,
    onScrollStart: ((JsonElement) -> Unit)? = null,
    onScrollEnd: ((JsonElement) -> Unit)? = null,
    onScrollDirectionChange: ((JsonElement) -> Unit)? = null,
    onRefresh: (suspend () -> Unit)? = null,
    onPageChange: ((JsonElement) -> Unit)? = null,
    onReorder: ((JsonElement) -> Unit)? = null,
    content: SkItems.() -> Unit,
) {
```
Imports: import androidx.compose.foundation.layout.PaddingValues; import androidx.compose.foundation.lazy.LazyColumn; import androidx.compose.foundation.lazy.LazyRow; import androidx.compose.foundation.lazy.rememberLazyListState; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.unit.dp; import com.github.primegraph.core.runtime.*; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Scrolling

#### Rules the validators hold it to
The same, word for word, as under "element Row" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-elements-android.yaml at ElLists1.tree.children.2.children.1:
```yaml
id: listTiles
element: ListView
props:
  shrinkWrap: 'true'
  physics: '"never"'
children:
  - id: listTile0
    element: ListTile
    props:
      title: '"Inbox"'
      leadingIcon:
        icon:
          set: '"material"'
          name: '"inbox"'
    slots: {}
  - id: listTile1
    element: ListTile
    props:
      title: '"Starred"'
      leadingIcon:
        icon:
          set: '"material"'
          name: '"star"'
    slots: {}
  - id: listTile2
    element: ListTile
    props:
      title: '"Sent"'
      leadingIcon:
        icon:
          set: '"material"'
          name: '"send"'
    slots: {}
```

### element GridView
A lazily rendered scrolling grid with a fixed number of columns. Children: many (`children`). Events: scroll `{ offset, maxExtent }`, scrollStart `{ offset }`, scrollEnd `{ offset }`, scrollDirectionChange `{ direction }`, refresh, pageChange `{ pageIndex, pageSize }`.

#### Facts
Group: Layout. Children: multi.
Slots: none. Binds a value: false.
Event scroll on web, ios, android: {"type":"object","required":["offset","maxExtent"],"properties":{"offset":{"type":"number"},"maxExtent":{"type":"number"}}}
Event scrollStart on web, ios, android: {"type":"object","required":["offset"],"properties":{"offset":{"type":"number"}}}
Event scrollEnd on web, ios, android: {"type":"object","required":["offset"],"properties":{"offset":{"type":"number"}}}
Event scrollDirectionChange on web, ios, android: {"type":"object","required":["direction"],"properties":{"direction":{"type":"string","enum":["towardsStart","towardsEnd"]}}}
Event refresh on web, ios, android
Event pageChange on web, ios, android: {"type":"object","required":["pageIndex","pageSize"],"properties":{"pageIndex":{"type":"integer"},"pageSize":{"type":"integer"}}}

#### Fields
- axis?: enum horizontal|vertical — Scroll axis; default vertical
- shrinkWrap?: boolean — Sizes the list to its content instead of taking all main-axis space; default false
- reverse?: boolean — Lays the children out from the end of the main axis; default false
- physics?: enum platform|bouncing|clamping|never|alwaysScrollable — Scroll physics; `never` disables user scrolling so the list scrolls with its parent; default platform
- pullToRefresh?: boolean — Enables pull to refresh; the element emits refresh and keeps the indicator until the handler completes; default false
- infiniteScroll? (nullable): { pageSize?, threshold? } — Infinite scroll paging; null disables it
- crossAxisCount?: responsiveNumber — Number of columns (rows for a horizontal grid), responsive; default 2
- mainAxisSpacing?: number — Gap between items along the scroll axis; default 10
- crossAxisSpacing?: number — Gap between items across the scroll axis; default 10
- childAspectRatio?: number — Width to height ratio of every cell; default 1

##### ScreenKitInfiniteScroll - spelled out above, at its first use.

#### What it compiles into
##### element.GridView (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun GridView(
    vertical: Boolean,
    physics: String,
    pullToRefresh: Boolean,
    refreshLook: SkRefreshLook,
    paging: SkPaging?,
    reverse: Boolean,
    crossAxisCount: Float,
    mainAxisSpacing: Float,
    crossAxisSpacing: Float,
    childAspectRatio: Float,
    lazy: Boolean = true,
    onScroll: ((JsonElement) -> Unit)? = null,
    onScrollStart: ((JsonElement) -> Unit)? = null,
    onScrollEnd: ((JsonElement) -> Unit)? = null,
    onScrollDirectionChange: ((JsonElement) -> Unit)? = null,
    onRefresh: (suspend () -> Unit)? = null,
    onPageChange: ((JsonElement) -> Unit)? = null,
    content: SkItems.() -> Unit,
) {
```
Imports: import androidx.compose.foundation.layout.Arrangement; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.aspectRatio; import androidx.compose.foundation.lazy.grid.GridCells; import androidx.compose.foundation.lazy.grid.LazyHorizontalGrid; import androidx.compose.foundation.lazy.grid.LazyVerticalGrid; import androidx.compose.foundation.lazy.grid.rememberLazyGridState; import androidx.compose.runtime.Composable; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.clipToBounds; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.unit.dp; import com.github.primegraph.core.runtime.*; import kotlin.math.roundToInt; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Scrolling

#### Rules the validators hold it to
The same, word for word, as under "element Row" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.0.children.4:
```yaml
id: layoutGrid
element: GridView
props:
  axis: '"vertical"'
  shrinkWrap: 'true'
  physics: '"never"'
  crossAxisCount:
    base: '2'
    tablet: '3'
  mainAxisSpacing: '8'
  crossAxisSpacing: '8'
  childAspectRatio: '2'
children:
  - id: layoutGridMug
    element: Text
    props:
      text: '"Mug"'
  - id: layoutGridKettle
    element: Text
    props:
      text: '"Kettle"'
  - id: layoutGridTeapot
    element: Text
    props:
      text: '"Teapot"'
  - id: layoutGridCup
    element: Text
    props:
      text: '"Cup"'
```

### element StaggeredView
A lazily rendered masonry grid whose items keep their own size along the scroll axis. Children: many (`children`). Events: scroll `{ offset, maxExtent }`, scrollStart `{ offset }`, scrollEnd `{ offset }`, scrollDirectionChange `{ direction }`, refresh, pageChange `{ pageIndex, pageSize }`.

#### Facts
The same, word for word, as under "element GridView" above.

#### Fields
- axis?: enum horizontal|vertical — Scroll axis; default vertical
- shrinkWrap?: boolean — Sizes the list to its content instead of taking all main-axis space; default false
- reverse?: boolean — Lays the children out from the end of the main axis; default false
- physics?: enum platform|bouncing|clamping|never|alwaysScrollable — Scroll physics; `never` disables user scrolling so the list scrolls with its parent; default platform
- pullToRefresh?: boolean — Enables pull to refresh; the element emits refresh and keeps the indicator until the handler completes; default false
- infiniteScroll? (nullable): { pageSize?, threshold? } — Infinite scroll paging; null disables it
- crossAxisCount?: responsiveNumber — Number of columns (rows for a horizontal grid), responsive; default 2
- mainAxisSpacing?: number — Gap between items along the scroll axis; default 10
- crossAxisSpacing?: number — Gap between items across the scroll axis; default 10

##### ScreenKitInfiniteScroll - spelled out above, at its first use.

#### What it compiles into
##### element.StaggeredView (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun StaggeredView(
    vertical: Boolean,
    physics: String,
    pullToRefresh: Boolean,
    refreshLook: SkRefreshLook,
    paging: SkPaging?,
    reverse: Boolean,
    crossAxisCount: Float,
    mainAxisSpacing: Float,
    crossAxisSpacing: Float,
    lazy: Boolean = true,
    onScroll: ((JsonElement) -> Unit)? = null,
    onScrollStart: ((JsonElement) -> Unit)? = null,
    onScrollEnd: ((JsonElement) -> Unit)? = null,
    onScrollDirectionChange: ((JsonElement) -> Unit)? = null,
    onRefresh: (suspend () -> Unit)? = null,
    onPageChange: ((JsonElement) -> Unit)? = null,
    content: SkItems.() -> Unit,
) {
```
Imports: import androidx.compose.foundation.layout.Arrangement; import androidx.compose.foundation.lazy.staggeredgrid.LazyHorizontalStaggeredGrid; import androidx.compose.foundation.lazy.staggeredgrid.LazyVerticalStaggeredGrid; import androidx.compose.foundation.lazy.staggeredgrid.StaggeredGridCells; import androidx.compose.foundation.lazy.staggeredgrid.rememberLazyStaggeredGridState; import androidx.compose.runtime.Composable; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.unit.dp; import com.github.primegraph.core.runtime.*; import kotlin.math.roundToInt; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Scrolling

#### Rules the validators hold it to
The same, word for word, as under "element Row" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.0.children.5:
```yaml
id: layoutStaggered
element: StaggeredView
props:
  axis: '"vertical"'
  shrinkWrap: 'true'
  physics: '"never"'
  crossAxisCount:
    base: '2'
  mainAxisSpacing: '8'
  crossAxisSpacing: '8'
children:
  - id: layoutStaggeredShort
    element: Text
    props:
      text: '"Short"'
  - id: layoutStaggeredLong
    element: Text
    props:
      text: '"A longer note that takes two lines in its column"'
  - id: layoutStaggeredMedium
    element: Text
    props:
      text: '"Medium length"'
```

### element ListTile
A standard list row with a title, a subtitle and leading and trailing content; a slot, when present, replaces the matching text or icon prop. Slots: `leading` content before the title; `title` title content; `subtitle` content below the title; `trailing` content after the title; `actions` swipe actions revealed when slidable is true. Events: tap, doubleTap, longPress, appear, disappear.

#### Facts
Group: Layout. Children: slots.
Slots: leading, title, subtitle, trailing, actions. Binds a value: false.
Event tap on web, ios, android
Event doubleTap on web, ios, android
Event longPress on web, ios, android
Event appear on web, ios, android
Event disappear on web, ios, android

#### Fields
- title? (nullable): text — Title text; null when the title slot is used
- subtitle? (nullable): text — Subtitle text; null for none
- titleStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Title text style; default: the platform text style of this part
- subtitleStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Subtitle text style; default: the platform text style of this part
- leadingIcon? (nullable): { icon, size?, color? } — Leading icon; null for none
- trailingIcon? (nullable): { icon, size?, color? } — Trailing icon; null for none
- tileColor? (nullable): color — Background color; null is transparent
- dense?: boolean — Uses the compact height; default false
- contentPadding?: { top?, right?, bottom?, left? } — Spacing around the tile content; default 0 on every side
- radius?: { topLeft?, topRight?, bottomRight?, bottomLeft? } — Corner radii of the tile; default 0
- slidable?: boolean — Reveals the actions slot when the tile is swiped towards the start; default false

##### ScreenKitTextStyle - Inline text style. `style` names the theme typography style it starts from; every other field overrides that style, and an absent field inherits from the referenced theme style (or from the platform style of the element when `style` is absent). `{ style: "${theme.typography.titleMedium}" }` is the minimal form
- style: string, optional - Theme typography style as an expression, e.g. `${theme.typography.bodyMedium}` or a custom style name
- fontFamily: ScreenKitText, optional - Font family; one family name: a family of the theme fonts, a system family of the graph's platform (graph themes only), or a Google Fonts family; Google and theme families are packed as files on every platform
- fontSize: ScreenKitResponsiveNumber, optional - Font size in logical pixels, responsive
- fontWeight: ScreenKitNumber, optional - Font weight on the numeric scale of CSS Fonts and the OpenType usWeightClass, 1 to 1000: 400 regular, 700 bold
- fontStyle: ScreenKitFontStyleValue, optional - Normal or italic
- letterSpacing: ScreenKitNumber, optional - Letter spacing in logical pixels
- lineHeight: ScreenKitNumber, optional - Line height as a multiplier of the font size, e.g. 1.5
- color: ScreenKitColor, optional - Text color
- decoration: ScreenKitTextDecorationValue, optional - Underline, line-through or overline
- textAlign: ScreenKitTextAlignValue, optional - Horizontal alignment of the text
- shadows: ScreenKitShadowsList, optional - Text shadows, painted in order; default none
- textCase: ScreenKitTextCaseValue, optional - Case transformation of the text; absent keeps the referenced style's
- decorationColor: ScreenKitColor, optional - Color of the decoration line; absent draws it in the text color
- decorationStyle: ScreenKitTextDecorationStyleValue, optional - Line style of the decoration; absent draws a solid line
- decorationThickness: ScreenKitNumber, optional - Thickness of the decoration line in logical pixels; absent takes the font's own
- decorationOffset: ScreenKitNumber, optional - Distance of an underline from the baseline in logical pixels; absent takes the font's own
- paragraphSpacing: ScreenKitNumber, optional - Extra space after every paragraph in logical pixels; absent keeps the referenced style's
- paragraphIndent: ScreenKitNumber, optional - Indent of the first line of every paragraph in logical pixels; absent keeps the referenced style's
- fontFeatures: ScreenKitFontFeaturesDictionary, optional - OpenType features switched on or off, keyed by their four-letter tag (`liga`, `tnum`, `ss01`, ...), merged over the referenced style's; absent keeps the font's own

##### ScreenKitShadow - A drop shadow
- color: ScreenKitColor, required - Shadow color, usually translucent, e.g. `#00000033`
- x: ScreenKitNumber, required - Horizontal offset in logical pixels, positive to the right
- y: ScreenKitNumber, required - Vertical offset in logical pixels, positive downwards
- blur: ScreenKitNumber, required - Blur radius in logical pixels
- spread: ScreenKitNumber, required - Spread radius in logical pixels

##### ScreenKitIconStyle - An icon with its size and color
- icon: ScreenKitIconRef, required - The icon
- size: ScreenKitNumber, optional - Icon size in logical pixels; default 24
- color: ScreenKitColor, optional - Icon color; default `${theme.colors.primaryText}`

##### ScreenKitIconRef - A reference to an icon of an icon set
- set: ScreenKitIconSetValue, required - Icon set the icon is picked from
- name: ScreenKitText, required - Icon name within the set as a JSON string literal such as `"home"` (Material), `"heart"` (FontAwesome) or a theme custom icon name, or a `${...}` DSL expression evaluating to one

##### ScreenKitEdgeInsets - spelled out above, at its first use.

##### ScreenKitCornerRadius - spelled out above, at its first use.

#### What it compiles into
##### element.ListTile (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun ListTile(
    title: String?,
    subtitle: String?,
    titleStyle: SkTextStyle,
    subtitleStyle: SkTextStyle,
    leadingIcon: SkIconStyle?,
    trailingIcon: SkIconStyle?,
    tileColor: Color?,
    dense: Boolean,
    contentPadding: SkInsets,
    radius: SkCorners,
    slidable: Boolean,
    leading: (@Composable () -> Unit)? = null,
        titleSlot: (@Composable () -> Unit)? = null,
        subtitleSlot: (@Composable () -> Unit)? = null,
        trailing: (@Composable () -> Unit)? = null,
        actions: (@Composable () -> Unit)? = null,
) {
```
Imports: import androidx.compose.foundation.background; import androidx.compose.foundation.horizontalScroll; import androidx.compose.foundation.layout.Arrangement; import androidx.compose.foundation.layout.Column; import androidx.compose.foundation.layout.Row; import androidx.compose.foundation.layout.fillMaxWidth; import androidx.compose.foundation.layout.heightIn; import androidx.compose.foundation.layout.padding; import androidx.compose.foundation.rememberScrollState; import androidx.compose.runtime.Composable; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.clip; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.unit.dp
Runtime helpers: Icons, Typography

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-elements-android.yaml at ElLists1.tree.children.2.children.1.children.2:
```yaml
id: listTile2
element: ListTile
props:
  title: '"Sent"'
  leadingIcon:
    icon:
      set: '"material"'
      name: '"send"'
slots: {}
```

### element PageView
Swipeable full-size pages, one child per page, with an optional dot indicator, advancing on their own with autoplay; bind writes the index of the current page and moves to the page the state field holds. Without loop, running forward past the last page (the autoplay delay elapsing on it, or a swipe, wheel scroll or arrow key forward on it) emits complete, where the author routes on. Children: many (`children`). Supports `bind` to a `state` field. Events: pageChange `{ index }`, complete `{ index }`.

#### Facts
Group: Layout. Children: multi.
Slots: none. Binds a value: true.
Event pageChange on web, ios, android: {"type":"object","required":["index"],"properties":{"index":{"type":"integer"}}}
Event complete on web, ios, android: {"type":"object","required":["index"],"properties":{"index":{"description":"Index of the last page, the one the pages ran forward past","type":"integer"}}}

#### Fields
- axis?: enum horizontal|vertical — Swipe axis; default horizontal
- initialPage?: number — 0-based index of the page shown first; default 0
- allowSwipe?: boolean — Lets the user swipe between pages; default true
- keepAlive?: boolean — Keeps the state of pages that are scrolled out of view; default false
- autoplay?: boolean — Advances the pages on a timer; a swipe restarts the wait; default false
- autoplayDelay?: number — Time a page stays before the next one in milliseconds; default 3000
- autoplayDuration?: number — Duration of the page transition in milliseconds; default 400
- loop?: boolean — Goes back to the first page after the last one; without it, moving on from the last page emits complete instead; default false
- indicator?: { show?, alignment?, padding?, activeColor?, inactiveColor?, dotWidth?, dotHeight?, expansionFactor?, spacing?, radius?, outline?, outlineWidth? } — Dot indicator; default: every field at its default

##### ScreenKitPageIndicator - Dot indicator of a page view
- show: ScreenKitBoolean, optional - Whether the indicator is shown; default true
- alignment: ScreenKitAlignment, optional - Position of the indicator over the pages; default (0, 1)
- padding: ScreenKitEdgeInsets, optional - Spacing around the indicator; default 0 on every side
- activeColor: ScreenKitColor, optional - Color of the dot of the current page; default: the platform theme color of this part
- inactiveColor: ScreenKitColor, optional - Color of the other dots; default: the platform theme color of this part
- dotWidth: ScreenKitNumber, optional - Dot width in logical pixels; default 8
- dotHeight: ScreenKitNumber, optional - Dot height in logical pixels; default 8
- expansionFactor: ScreenKitNumber, optional - Width multiplier of the current dot; default 3
- spacing: ScreenKitNumber, optional - Gap between dots in logical pixels; default 8
- radius: ScreenKitNumber, optional - Dot corner radius in logical pixels; default 16
- outline: ScreenKitBoolean, optional - Draws inactive dots as outlines; default false
- outlineWidth: ScreenKitNumber, optional - Width of the outline of an inactive dot, drawn inside it; default 1

##### ScreenKitAlignment - spelled out above, at its first use.

##### ScreenKitEdgeInsets - spelled out above, at its first use.

#### What it compiles into
##### element.PageView (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun PageView(
    vertical: Boolean,
    initialPage: Float,
    allowSwipe: Boolean,
    keepAlive: Boolean,
    autoplay: Boolean,
    autoplayDelay: Float,
    loop: Boolean,
    indicator: SkPageIndicator?,
    rows: List<List<@Composable () -> Unit>>,
    value: Long? = null,
    onValueChange: ((Long) -> Unit)? = null,
    onPageChange: ((JsonElement) -> Unit)? = null,
    onComplete: ((JsonElement) -> Unit)? = null,
) {
```
Imports: import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.fillMaxSize; import androidx.compose.foundation.pager.HorizontalPager; import androidx.compose.foundation.pager.VerticalPager; import androidx.compose.foundation.pager.rememberPagerState; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.rememberCoroutineScope; import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.unit.dp; import com.github.primegraph.core.runtime.*; import kotlinx.coroutines.delay; import kotlinx.coroutines.launch; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Paging

#### Rules the validators hold it to
- Refused with "TextField writes a string; state.age is integer": `bind` names one of the state fields the element data lists, of the type the element writes; a Calendar in range selection binds an object `{ start, end }` of two strings.
- Refused with "Only multi-child elements repeat": `repeat` is `{ items: '${…a list…}', item: product, index: i, key: null, maxItems: null }`: `item` and `index` are distinct plain variable names, `maxItems` a whole number.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.0.children.7:
```yaml
id: layoutPages
layout:
  height:
    base:
      unit: '"px"'
      value: '120'
bind: page
element: PageView
props:
  axis: '"horizontal"'
  allowSwipe: 'true'
  indicator:
    show: 'true'
    activeColor: ${theme.colors.primary}
    inactiveColor: ${theme.colors.alternate}
children:
  - id: layoutPageOne
    element: Text
    props:
      text: '"First page"'
  - id: layoutPageTwo
    element: Text
    props:
      text: '"Second page"'
```

### element TabBar
Tabs with one page each; `tabs[i]` labels the page `children[i]`. Children: many (`children`). Events: pageChange `{ index }`.

#### Facts
Group: Layout. Children: multi.
Slots: none. Binds a value: false.
Event pageChange on web, ios, android: {"type":"object","required":["index"],"properties":{"index":{"type":"integer"}}}

#### Fields
- tabs: list of { label, icon? } — Tabs, paired with the children by index
- initialIndex?: number — 0-based index of the tab selected first; default 0
- position?: enum top|bottom — Where the tab bar sits relative to the pages; default top
- scrollable?: boolean — Makes the tab bar scroll horizontally instead of dividing the width; default false
- alignment?: enum start|center|fill — Horizontal placement of the tabs within the bar; default fill
- margin?: { top?, right?, bottom?, left? } — Spacing around the tab bar; default 0 on every side
- allowSwipe?: boolean — Lets the user swipe between pages; default true
- keepAlive?: boolean — Keeps the state of pages that are not selected; default false
- style?: enum indicator|button|toggleButton — Tab bar style; default indicator
- selectedColor?: color — Label and icon color of the selected tab; default: the platform theme color of this part
- unselectedColor?: color — Label and icon color of the unselected tabs; default: the platform theme color of this part
- labelPadding?: { top?, right?, bottom?, left? } — Spacing around each tab label; default 0 on every side
- labelStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Label text style; default: the platform text style of this part
- unselectedLabelStyle? (nullable): { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Label text style of the unselected tabs; null uses labelStyle
- indicatorColor?: color — Indicator style only: indicator color; default: the platform theme color of this part
- indicatorWeight?: number — Indicator style only: indicator thickness in logical pixels; default 3
- iconSize?: number — Size of the tab icons; default 24
- tabMinHeight?: number — Minimum height of a tab and of the tab row, the label padding included; default 46
- buttonStyle? (nullable): { fillColor?, idleFillColor?, borderColor?, idleBorderColor?, dividerColor?, borderWidth?, radius?, elevation?, margin? } — Styling of the button and toggleButton styles; null for the indicator style

##### ScreenKitTab - One tab of a tab bar; a tab with an empty label shows the icon only
- label: ScreenKitText, required - Tab label
- icon: ScreenKitIconRef, optional, nullable: true - Tab icon; null for none

##### ScreenKitIconRef - spelled out above, at its first use.

##### ScreenKitEdgeInsets - spelled out above, at its first use.

##### ScreenKitTextStyle - spelled out above, at its first use.

##### ScreenKitShadow - spelled out above, at its first use.

##### ScreenKitTabBarButtonStyle - Tab styling of the button and toggleButton tab bar styles
- fillColor: ScreenKitColor, optional - Fill of the selected tab; default: the platform theme color of this part
- idleFillColor: ScreenKitColor, optional - Fill of the unselected tabs; default: the platform theme color of this part
- borderColor: ScreenKitColor, optional - Border of the selected tab; default: the platform theme color of this part
- idleBorderColor: ScreenKitColor, optional - Border of the unselected tabs; button style only; default: the platform theme color of this part
- dividerColor: ScreenKitColor, optional - Divider between tabs; toggleButton style only; default: the platform theme color of this part
- borderWidth: ScreenKitNumber, optional - Border width in logical pixels; default 1
- radius: ScreenKitCornerRadius, optional - Tab corner radii; button style only; default 0
- elevation: ScreenKitNumber, optional - Tab elevation; default 0
- margin: ScreenKitEdgeInsets, optional - Spacing around each tab button; default 0 on every side

##### ScreenKitCornerRadius - spelled out above, at its first use.

#### What it compiles into
##### element.TabBar (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun TabBar(
    tabs: List<SkTab>,
    initialIndex: Float,
    position: String,
    scrollable: Boolean,
    alignment: String,
    margin: SkInsets,
    allowSwipe: Boolean,
    keepAlive: Boolean,
    tabStyle: String,
    selectedColor: Color,
    ownSelectedColor: Boolean,
    onFillColor: Color,
    unselectedColor: Color,
    labelPadding: SkInsets,
    labelStyle: SkTextStyle,
    unselectedLabelStyle: SkTextStyle?,
    indicatorColor: Color,
    indicatorWeight: Float,
    iconSize: Float,
    tabMinHeight: Float,
    buttonLook: SkTabButton,
    rows: List<List<@Composable () -> Unit>>,
    onPageChange: ((JsonElement) -> Unit)? = null,
) {
```
Imports: import androidx.compose.foundation.background; import androidx.compose.foundation.border; import androidx.compose.foundation.clickable; import androidx.compose.foundation.gestures.detectHorizontalDragGestures; import androidx.compose.foundation.horizontalScroll; import androidx.compose.foundation.layout.Arrangement; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.Column; import androidx.compose.foundation.layout.Row; import androidx.compose.foundation.layout.fillMaxWidth; import androidx.compose.foundation.layout.heightIn; import androidx.compose.foundation.layout.padding; import androidx.compose.foundation.rememberScrollState; import androidx.compose.runtime.Composable; import androidx.compose.runtime.getValue; import androidx.compose.runtime.key; import androidx.compose.runtime.mutableStateListOf; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.remember; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.setValue; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.drawBehind; import androidx.compose.ui.geometry.Offset; import androidx.compose.ui.geometry.Size; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.input.pointer.pointerInput; import androidx.compose.ui.layout.Layout; import androidx.compose.ui.unit.dp; import com.github.primegraph.core.runtime.*; import kotlin.math.abs; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Icons, Linear, Typography

#### Rules the validators hold it to
The same, word for word, as under "element Row" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Home.tree.children.8:
```yaml
id: insights
layout:
  height:
    base:
      unit: '"px"'
      value: '360'
element: TabBar
props:
  tabs:
    - label: '"Prices"'
      icon:
        set: '"material"'
        name: '"show_chart"'
    - label: '"Calendar"'
      icon:
        set: '"material"'
        name: '"event"'
    - label: '"Codes"'
  initialIndex: '0'
  position: '"top"'
children:
  - id: priceChart
    element: Chart
    props:
      kind: bar
      series:
        - legend: '"Prices"'
          data: ${state.items}
          x: ${item.name}
          'y': ${item.price}
          fills:
            - kind: solid
              color: ${theme.colors.primary}
          curved: 'false'
          preventOvershooting: 'false'
          showDots: 'false'
  - id: deliveryCalendar
    element: Calendar
    props:
      selection: '"single"'
      style: '"modern"'
# ... the rest of this piece is cut
```

### element Carousel
A sequence of slides shown in a limited area, one child per slide, with optional autoplay; bind writes the index of the current slide and moves to the slide the state field holds. Children: many (`children`). Supports `bind` to a `state` field. Events: pageChange `{ index }`.

#### Facts
Group: Layout. Children: multi.
Slots: none. Binds a value: true.
Event pageChange on web, ios, android: {"type":"object","required":["index"],"properties":{"index":{"type":"integer"}}}

#### Fields
- axis?: enum horizontal|vertical — Scroll axis; default horizontal
- initialPage?: number — 0-based index of the slide shown first; default 1
- loop?: boolean — Wraps around after the last slide; default true
- centerItems?: boolean — Centers each slide in its viewport; default true
- viewportFraction?: number — Fraction of the viewport one slide takes, 0..1; default 0.5
- itemExtent? (nullable): number — Width of one slide in logical pixels (its height on a vertical axis); null sizes the slides by viewportFraction
- shrinkFactor?: number — Scale of the slides next to the current one, 0..1; default 0.25
- autoplay?: boolean — Advances the slides automatically; default false
- autoplayDuration?: number — Duration of the slide transition in milliseconds; default 800
- autoplayDelay?: number — Time a slide stays before the next one in milliseconds; default 1000
- indicator? (nullable): { show?, alignment?, padding?, activeColor?, inactiveColor?, dotWidth?, dotHeight?, expansionFactor?, spacing?, radius?, outline?, outlineWidth? } — Dot indicator of the current slide; null for none
- arrows? (nullable): { previous, next, size?, decoration?, inset?, previousLabel?, nextLabel? } — Previous and next arrows over the slides; null for none

##### ScreenKitPageIndicator - spelled out above, at its first use.

##### ScreenKitAlignment - spelled out above, at its first use.

##### ScreenKitEdgeInsets - spelled out above, at its first use.

##### ScreenKitCarouselArrows - The previous and next arrows of a carousel, each an icon on a box, vertically centred at the start and the end of the slides
- previous: ScreenKitIconStyle, required - Icon of the previous arrow
- next: ScreenKitIconStyle, required - Icon of the next arrow
- size: ScreenKitNumber, optional - Width and height of each arrow's box in logical pixels; default 40
- decoration: ScreenKitDecoration, optional - Box styling of each arrow; absent is a transparent box
- inset: ScreenKitNumber, optional - Distance of the arrows from the edges of the slides in logical pixels; default 8
- previousLabel: ScreenKitText, optional, nullable: true - Accessible name of the previous arrow; null leaves it unnamed; default null
- nextLabel: ScreenKitText, optional, nullable: true - Accessible name of the next arrow; null leaves it unnamed; default null

##### ScreenKitIconStyle - spelled out above, at its first use.

##### ScreenKitIconRef - spelled out above, at its first use.

##### ScreenKitDecoration - spelled out above, at its first use.

##### ScreenKitSolidPaint - spelled out above, at its first use.

##### ScreenKitGradientPaint - spelled out above, at its first use.

##### ScreenKitLinearGradient - spelled out above, at its first use.

##### ScreenKitGradientStop - One color stop of a gradient
- color: ScreenKitColor, required - Stop color
- position: ScreenKitNumber, required - Stop position along the gradient, 0..1

##### ScreenKitRadialGradient - spelled out above, at its first use.

##### ScreenKitAngularGradient - spelled out above, at its first use.

##### ScreenKitDiamondGradient - spelled out above, at its first use.

##### ScreenKitImagePaint - spelled out above, at its first use.

##### ScreenKitAssetMediaSource - spelled out above, at its first use.

##### ScreenKitUrlMediaSource - spelled out above, at its first use.

##### ScreenKitRect - spelled out above, at its first use.

##### ScreenKitImageFilters - spelled out above, at its first use.

##### ScreenKitVideoPaint - spelled out above, at its first use.

##### ScreenKitStroke - spelled out above, at its first use.

##### ScreenKitCornerRadius - spelled out above, at its first use.

##### ScreenKitDropShadowEffect - spelled out above, at its first use.

##### ScreenKitInnerShadowEffect - spelled out above, at its first use.

##### ScreenKitLayerBlurEffect - spelled out above, at its first use.

##### ScreenKitBackgroundBlurEffect - spelled out above, at its first use.

#### What it compiles into
##### element.Carousel (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun Carousel(
    vertical: Boolean,
    initialPage: Float,
    loop: Boolean,
    centerItems: Boolean,
    viewportFraction: Float,
    itemExtent: Float?,
    shrinkFactor: Float,
    autoplay: Boolean,
    autoplayDuration: Float,
    autoplayDelay: Float,
    indicator: SkPageIndicator?,
    arrows: SkCarouselArrows?,
    rows: List<List<@Composable () -> Unit>>,
    value: Long? = null,
    onValueChange: ((Long) -> Unit)? = null,
    onPageChange: ((JsonElement) -> Unit)? = null,
) {
```
Imports: import androidx.compose.animation.core.tween; import androidx.compose.foundation.clickable; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.BoxWithConstraints; import androidx.compose.foundation.layout.PaddingValues; import androidx.compose.foundation.layout.fillMaxSize; import androidx.compose.foundation.layout.padding; import androidx.compose.foundation.layout.size; import androidx.compose.foundation.pager.HorizontalPager; import androidx.compose.foundation.pager.PageSize; import androidx.compose.foundation.pager.VerticalPager; import androidx.compose.foundation.pager.rememberPagerState; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.rememberCoroutineScope; import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.drawWithContent; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.drawscope.scale; import androidx.compose.ui.graphics.graphicsLayer; import androidx.compose.ui.semantics.Role; import androidx.compose.ui.semantics.contentDescription; import androidx.compose.ui.semantics.semantics; import androidx.compose.ui.unit.dp; import com.github.primegraph.core.runtime.*; import kotlin.math.abs; import kotlinx.coroutines.delay; import kotlinx.coroutines.launch; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Paging, Icons

#### Rules the validators hold it to
The same, word for word, as under "element PageView" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.0.children.8:
```yaml
id: layoutCarousel
layout:
  height:
    base:
      unit: '"px"'
      value: '140'
bind: slide
element: Carousel
props:
  axis: '"horizontal"'
  loop: 'true'
  centerItems: 'true'
  viewportFraction: '0.8'
  autoplay: 'false'
children:
  - id: layoutSlideMug
    element: Image
    props:
      source:
        kind: url
        url: '"https://example.com/mug.png"'
      fit: '"cover"'
  - id: layoutSlideKettle
    element: Image
    props:
      source:
        kind: url
        url: '"https://example.com/kettle.png"'
      fit: '"cover"'
```

### element SwipeableStack
A stack of cards the user swipes away one by one, one child per card. Children: many (`children`). Events: swipe `{ index, direction }`, swipeLeft `{ index }`, swipeRight `{ index }`, swipeUp `{ index }`, swipeDown `{ index }`.

#### Facts
Group: Layout. Children: multi.
Slots: none. Binds a value: false.
Event swipe on web, ios, android: {"type":"object","required":["index","direction"],"properties":{"index":{"type":"integer"},"direction":{"type":"string","enum":["left","right","up","down"]}}}
Event swipeLeft on web, ios, android: {"type":"object","required":["index"],"properties":{"index":{"type":"integer"}}}
Event swipeRight on web, ios, android: {"type":"object","required":["index"],"properties":{"index":{"type":"integer"}}}
Event swipeUp on web, ios, android: {"type":"object","required":["index"],"properties":{"index":{"type":"integer"}}}
Event swipeDown on web, ios, android: {"type":"object","required":["index"],"properties":{"index":{"type":"integer"}}}

#### Fields
- initialIndex?: number — 0-based index of the card on top first; default 0
- loop?: boolean — Starts over after the last card; default true
- direction?: enum all|left|right|up|down|horizontal|vertical — Allowed swipe directions; default all
- displayCount?: number — Number of cards visible in the stack; default 3
- nextCardScale?: number — Scale of the card below the top one, 0..1; default 0.9
- threshold?: number — Fraction of the width a swipe must travel to complete, 0..1; default 0.5
- maxAngle?: number — Maximum rotation of a card while swiping, in degrees; default 30
- backCardOffsetX?: number — Horizontal offset of the cards below the top one; default 0
- backCardOffsetY?: number — Vertical offset of the cards below the top one; default 40
- cardPadding?: { top?, right?, bottom?, left? } — Spacing around each card; default 0 on every side

##### ScreenKitEdgeInsets - spelled out above, at its first use.

#### What it compiles into
##### element.SwipeableStack (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun SwipeableStack(
    initialIndex: Float,
    loop: Boolean,
    direction: String,
    displayCount: Float,
    nextCardScale: Float,
    threshold: Float,
    maxAngle: Float,
    backCardOffsetX: Float,
    backCardOffsetY: Float,
    cardPadding: SkInsets,
    rows: List<List<@Composable () -> Unit>>,
    onSwipe: ((JsonElement) -> Unit)? = null,
    onSwipeLeft: ((JsonElement) -> Unit)? = null,
    onSwipeRight: ((JsonElement) -> Unit)? = null,
    onSwipeUp: ((JsonElement) -> Unit)? = null,
    onSwipeDown: ((JsonElement) -> Unit)? = null,
) {
```
Imports: import androidx.compose.animation.core.Animatable; import androidx.compose.animation.core.VectorConverter; import androidx.compose.foundation.gestures.detectDragGestures; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.BoxWithConstraints; import androidx.compose.foundation.layout.padding; import androidx.compose.runtime.Composable; import androidx.compose.runtime.getValue; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.remember; import androidx.compose.runtime.rememberCoroutineScope; import androidx.compose.runtime.setValue; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.drawWithContent; import androidx.compose.ui.geometry.Offset; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.drawscope.scale; import androidx.compose.ui.graphics.drawscope.translate; import androidx.compose.ui.graphics.graphicsLayer; import androidx.compose.ui.input.pointer.pointerInput; import androidx.compose.ui.unit.dp; import androidx.compose.ui.zIndex; import com.github.primegraph.core.runtime.*; import kotlin.math.abs; import kotlin.math.pow; import kotlinx.coroutines.launch; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement

#### Rules the validators hold it to
The same, word for word, as under "element Row" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.0.children.9:
```yaml
id: layoutSwipe
layout:
  height:
    base:
      unit: '"px"'
      value: '120'
element: SwipeableStack
props:
  loop: 'true'
  direction: '"horizontal"'
  displayCount: '2'
children:
  - id: layoutSwipeLike
    element: Text
    props:
      text: '"Swipe right to like"'
  - id: layoutSwipeSkip
    element: Text
    props:
      text: '"Swipe left to skip"'
```

### element Expandable
A header that toggles between a collapsed and an expanded view. Slots: `header` always visible header; `collapsed` content shown while collapsed; `expanded` content shown while expanded. Events: toggle `{ expanded }`.

#### Facts
Group: Layout. Children: slots.
Slots: header, collapsed, expanded. Binds a value: false.
Event toggle on web, ios, android: {"type":"object","required":["expanded"],"properties":{"expanded":{"type":"boolean"}}}

#### Fields
- initiallyExpanded?: boolean — Starts expanded; default false
- tapHeaderToExpand?: boolean — Tapping the header toggles the element; default true
- tapBodyToExpand?: boolean — Tapping the collapsed view expands it; default false
- tapBodyToCollapse?: boolean — Tapping the expanded view collapses it; default false
- icon? (nullable): { icon, size?, color? } — Expand icon, rotated when expanded; null hides it
- headerAlignment?: enum start|center|end — Horizontal alignment of the header; default start
- backgroundColor? (nullable): color — Background color; null is transparent
- animationDuration?: number — Expand and collapse duration in milliseconds; default 300

##### ScreenKitIconStyle - spelled out above, at its first use.

##### ScreenKitIconRef - spelled out above, at its first use.

#### What it compiles into
##### element.Expandable (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun Expandable(
    initiallyExpanded: Boolean,
    tapHeaderToExpand: Boolean,
    tapBodyToExpand: Boolean,
    tapBodyToCollapse: Boolean,
    headerAlignment: String,
    animationDuration: Float,
    backgroundColor: Color?,
    icon: SkIconStyle?,
    onToggle: ((JsonElement) -> Unit)? = null,
    header: (@Composable () -> Unit)? = null,
        collapsed: (@Composable () -> Unit)? = null,
        expanded: (@Composable () -> Unit)? = null,
) {
```
Imports: import androidx.compose.animation.animateContentSize; import androidx.compose.animation.core.tween; import androidx.compose.foundation.background; import androidx.compose.foundation.clickable; import androidx.compose.foundation.layout.Arrangement; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.Column; import androidx.compose.foundation.layout.Row; import androidx.compose.foundation.layout.fillMaxWidth; import androidx.compose.runtime.Composable; import androidx.compose.runtime.getValue; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.remember; import androidx.compose.runtime.setValue; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.rotate; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.unit.dp; import com.github.primegraph.core.runtime.*; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Icons

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.0.children.10:
```yaml
id: layoutExpandable
element: Expandable
props:
  initiallyExpanded: 'false'
  tapHeaderToExpand: 'true'
slots:
  header:
    id: layoutExpandableHeader
    element: Text
    props:
      text: '"Delivery details"'
      style:
        style: ${theme.typography.titleSmall}
  collapsed:
    id: layoutExpandableCollapsed
    element: Text
    props:
      text: '"Tap to read more"'
  expanded:
    id: layoutExpandableExpanded
    element: Text
    props:
      text: '"Orders ship within two working days."'
```

### element FlippableCard
A two-sided card that flips between its front and its back. Slots: `front` front side; `back` back side. Events: toggle `{ flipped }`.

#### Facts
Group: Layout. Children: slots.
Slots: front, back. Binds a value: false.
Event toggle on web, ios, android: {"type":"object","required":["flipped"],"properties":{"flipped":{"type":"boolean"}}}

#### Fields
- direction?: enum horizontal|vertical — Flip axis; default horizontal
- duration?: number — Flip animation duration in milliseconds; default 400
- flipOnTap?: boolean — Tapping the card flips it; default true
- flipped?: boolean — Shows the back side; bind it to state to flip from a handler; default false


#### What it compiles into
##### element.FlippableCard (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun FlippableCard(
    direction: String,
    duration: Float,
    flipOnTap: Boolean,
    flipped: Boolean,
    onToggle: ((JsonElement) -> Unit)? = null,
    front: (@Composable () -> Unit)? = null,
        back: (@Composable () -> Unit)? = null,
) {
```
Imports: import androidx.compose.animation.core.animateFloatAsState; import androidx.compose.animation.core.tween; import androidx.compose.foundation.clickable; import androidx.compose.foundation.interaction.MutableInteractionSource; import androidx.compose.foundation.layout.Box; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.getValue; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.remember; import androidx.compose.runtime.setValue; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.graphicsLayer; import androidx.compose.ui.unit.dp; import com.github.primegraph.core.runtime.*; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.0.children.11:
```yaml
id: layoutFlip
layout:
  height:
    base:
      unit: '"px"'
      value: '80'
element: FlippableCard
props:
  direction: '"horizontal"'
  duration: '400'
  flipOnTap: 'true'
slots:
  front:
    id: layoutFlipFront
    element: Text
    props:
      text: '"Gift card"'
  back:
    id: layoutFlipBack
    element: Text
    props:
      text: '"Code GIFT-2026"'
```

### element DataTable
A table with sortable columns, row selection and pagination. Rows come from repeat; the children are the cells of one row, one per column, rendered once per item. Children: many (`children`). Events: sort `{ columnIndex, ascending }`, pageChange `{ rowIndex }`, select `{ rows }`.

#### Facts
Group: Layout. Children: multi.
Slots: none. Binds a value: false.
Event sort on web, ios, android: {"type":"object","required":["columnIndex","ascending"],"properties":{"columnIndex":{"type":"integer"},"ascending":{"type":"boolean"}}}
Event pageChange on web, ios, android: {"type":"object","required":["rowIndex"],"properties":{"rowIndex":{"type":"integer"}}}
Event select on web, ios, android: {"type":"object","required":["rows"],"properties":{"rows":{"type":"array","items":{"type":"integer"}}}}

#### Fields
- columns: list of { label, labelStyle, sortable, numeric, width? } — Columns, paired with the cell children by index
- paginated?: boolean — Splits the rows into pages with a paginator; default true
- rowsPerPage?: number — Rows per page when paginated; default 10
- hidePaginator?: boolean — Hides the paginator controls; default false
- showFirstLastButtons?: boolean — Shows the first and last page buttons; default true
- paginatorLabel? (nullable): text — Text of the paginator, where `{from}` and `{to}` are the numbers of the first and last row shown, `{count}` the number of rows, `{page}` the page shown and `{pages}` the number of pages, such as `"{from}–{to} of {count}"`; null writes the range in the app language; default null
- paginatorTextStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Paginator text style; unset, the text is 14 on a line of 20 in the primary text color
- paginatorIconColor?: color — Color of the page buttons; unset, they follow the color mode of the theme
- paginatorDisabledIconColor?: color — Color of a page button that leads nowhere, on the first or the last page; unset, it follows the color mode of the theme
- firstPageLabel? (nullable): text — Accessible name of the first page button; null names it in the app language; default null
- previousPageLabel? (nullable): text — Accessible name of the previous page button; null names it in the app language; default null
- nextPageLabel? (nullable): text — Accessible name of the next page button; null names it in the app language; default null
- lastPageLabel? (nullable): text — Accessible name of the last page button; null names it in the app language; default null
- firstPageIcon?: { set, name } — Glyph of the first page button; default: the Material `first_page` icon
- previousPageIcon?: { set, name } — Glyph of the previous page button; default: the Material `chevron_left` icon
- nextPageIcon?: { set, name } — Glyph of the next page button; default: the Material `chevron_right` icon
- lastPageIcon?: { set, name } — Glyph of the last page button; default: the Material `last_page` icon
- selectable?: boolean — Adds a checkbox column for row selection; default false
- sortColumnIndex? (nullable): number — Column the rows are initially sorted by; null for unsorted
- sortAscending?: boolean — Initial sort direction; default true
- headerRowHeight?: number — Header row height in logical pixels; default 56
- dataRowHeight?: number — Data row height in logical pixels; default 48
- columnSpacing?: number — Horizontal gap between columns; default 20
- minWidth? (nullable): number — Minimum table width; the table scrolls horizontally when narrower; null for none
- headerRowColor? (nullable): color — Header row background; null is transparent
- rowColor? (nullable): color — Data row background; null is transparent
- alternateRowColor? (nullable): color — Background of every second data row; null uses rowColor
- sortIconColor?: color — Color of the sort arrow; default: the platform theme color of this part
- sortIconSize?: number — Side of the sort arrow of a header in logical pixels; default 18
- checkboxSize?: number — Side of a selection check box in logical pixels; default 18
- radius?: { topLeft?, topRight?, bottomRight?, bottomLeft? } — Corner radii of the table; default 0
- hideDefaultDividers?: boolean — Hides the platform row dividers; default false
- horizontalDivider? (nullable): { color?, thickness? } — Line between rows; null for none
- verticalDivider? (nullable): { color?, thickness? } — Line between columns; null for none
- checkboxSelectedFillColor?: color — Selection checkbox fill when checked; default: the platform theme color of this part
- checkboxUnselectedFillColor?: color — Selection checkbox fill when unchecked; default: the platform theme color of this part
- checkboxSelectedBorderColor?: color — Selection checkbox border when checked; default: the platform theme color of this part
- checkboxUnselectedBorderColor?: color — Selection checkbox border when unchecked; default: the platform theme color of this part
- checkColor?: color — Selection checkbox check mark color; default: the platform theme color of this part

##### ScreenKitDataTableColumn - One column of a data table
- label: ScreenKitText, required - Header label
- labelStyle: ScreenKitTextStyle, required - Header label text style
- sortable: ScreenKitBoolean, required - Tapping the header emits sort for this column
- numeric: ScreenKitBoolean, required - Right-aligns the header and the cells
- width: ScreenKitDimension, optional, nullable: true - Column width; null sizes to the content

##### ScreenKitTextStyle - spelled out above, at its first use.

##### ScreenKitShadow - spelled out above, at its first use.

##### ScreenKitIconRef - spelled out above, at its first use.

##### ScreenKitCornerRadius - spelled out above, at its first use.

##### ScreenKitDividerLine - A divider line drawn between table rows or columns
- color: ScreenKitColor, optional - Line color; default: the platform theme color of this part
- thickness: ScreenKitNumber, optional - Line thickness in logical pixels; default 1


#### What it compiles into
##### element.DataTable (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun DataTable(
    columns: List<SkTableColumn>,
    paginated: Boolean,
    rowsPerPage: Float,
    hidePaginator: Boolean,
    showFirstLastButtons: Boolean,
    selectable: Boolean,
    sortColumnIndex: Float?,
    sortAscending: Boolean,
    headerRowHeight: Float,
    dataRowHeight: Float,
    columnSpacing: Float,
    minWidth: Float?,
    headerRowColor: Color?,
    rowColor: Color?,
    alternateRowColor: Color?,
    sortIconColor: Color,
    sortIconSize: Float,
    checkboxSize: Float,
    paginatorLabel: String?,
    paginatorTextStyle: SkTextStyle?,
    paginatorIconColor: Color?,
    paginatorDisabledIconColor: Color,
    firstPageLabel: String?,
    previousPageLabel: String?,
    nextPageLabel: String?,
    lastPageLabel: String?,
    firstPageIcon: SkIconRef,
    previousPageIcon: SkIconRef,
    nextPageIcon: SkIconRef,
    lastPageIcon: SkIconRef,
    pagerColor: Color,
    pagerActionColor: Color,
    radius: SkCorners,
    hideDefaultDividers: Boolean,
    horizontalDivider: SkTableLine?,
    verticalDivider: SkTableLine?,
    checkbox: SkTableCheckbox,
    rows: List<List<@Composable () -> Unit>>,
    onSort: ((JsonElement) -> Unit)? = null,
    onPageChange: ((JsonElement) -> Unit)? = null,
    onSelect: ((JsonElement) -> Unit)? = null,
) {
```
Imports: import android.icu.text.NumberFormat; import android.icu.util.ULocale; import androidx.compose.foundation.Canvas; import androidx.compose.foundation.background; import androidx.compose.foundation.clickable; import androidx.compose.foundation.horizontalScroll; import androidx.compose.foundation.layout.Arrangement; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.Column; import androidx.compose.foundation.layout.Row; import androidx.compose.foundation.layout.Spacer; import androidx.compose.foundation.layout.fillMaxWidth; import androidx.compose.foundation.layout.height; import androidx.compose.foundation.layout.padding; import androidx.compose.foundation.layout.size; import androidx.compose.foundation.layout.width; import androidx.compose.foundation.rememberScrollState; import androidx.compose.foundation.text.BasicText; import androidx.compose.runtime.Composable; import androidx.compose.runtime.getValue; import androidx.compose.runtime.mutableStateListOf; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.remember; import androidx.compose.runtime.setValue; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.alpha; import androidx.compose.ui.draw.clip; import androidx.compose.ui.draw.drawBehind; import androidx.compose.ui.draw.rotate; import androidx.compose.ui.geometry.CornerRadius; import androidx.compose.ui.geometry.Offset; import androidx.compose.ui.geometry.Size; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.Path; import androidx.compose.ui.graphics.drawscope.Stroke; import androidx.compose.ui.layout.Layout; import androidx.compose.ui.layout.layout; import androidx.compose.ui.platform.LocalConfiguration; import androidx.compose.ui.semantics.Role; import androidx.compose.ui.semantics.contentDescription; import androidx.compose.ui.semantics.semantics; import androidx.compose.ui.text.TextStyle; import androidx.compose.ui.unit.Constraints; import androidx.compose.ui.unit.dp; import androidx.compose.ui.unit.sp; import com.github.primegraph.core.runtime.*; import java.util.Locale; import kotlin.math.roundToInt; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Icons, Typography

#### Rules the validators hold it to
The same, word for word, as under "element Row" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.0.children.12:
```yaml
id: layoutTable
repeat:
  items: ${stores.Cart.productIds}
  item: productId
  index: productRow
element: DataTable
props:
  columns:
    - label: '"Product"'
      labelStyle:
        style: ${theme.typography.labelLarge}
      sortable: 'false'
      numeric: 'false'
    - label: '"Code"'
      labelStyle:
        style: ${theme.typography.labelLarge}
      sortable: 'false'
      numeric: 'false'
  paginated: 'false'
children:
  - id: layoutTableName
    element: Text
    props:
      text: ${productId}
  - id: layoutTableCode
    element: Text
    props:
      text: ${"#" + productId}
```

### element Divider
A thin horizontal line. Children: none. Events: none.

#### Facts
Group: Layout. Children: none.
Slots: none. Binds a value: false.

#### Fields
- style?: enum solid|dotted|dashed|dashDotted — Line style; default solid
- color?: color — Line color; default `${theme.colors.alternate}`
- thickness?: number — Line thickness in logical pixels; default 1
- indent?: number — Empty space before the line; default 0
- endIndent?: number — Empty space after the line; default 0
- dashes?: list of number — Dash pattern, alternating dash and gap lengths in logical pixels, in place of the one of the style; empty follows the style: dots one thickness long and apart, dashes three long and two apart, dash-dot drawn as dashes; default empty


#### What it compiles into
##### element.Divider (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun Divider(
    thickness: Float,
    lineStyle: String,
    color: Color,
    indent: Float,
    endIndent: Float,
    dashes: List<Float>,
) {
```
Imports: import androidx.compose.foundation.Canvas; import androidx.compose.foundation.layout.fillMaxHeight; import androidx.compose.foundation.layout.fillMaxWidth; import androidx.compose.foundation.layout.height; import androidx.compose.foundation.layout.padding; import androidx.compose.foundation.layout.width; import androidx.compose.runtime.Composable; import androidx.compose.ui.Modifier; import androidx.compose.ui.geometry.Offset; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.PathEffect; import androidx.compose.ui.unit.dp

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-elements-android.yaml at ElLayout2.tree.children.2.children.1:
```yaml
id: dividerDefault
element: Divider
props: {}
```

### element VerticalDivider
A thin vertical line. Children: none. Events: none.

#### Facts
Group: Layout. Children: none.
Slots: none. Binds a value: false.

#### Fields
- style?: enum solid|dotted|dashed|dashDotted — Line style; default solid
- color?: color — Line color; default `${theme.colors.alternate}`
- thickness?: number — Line thickness in logical pixels; default 1
- indent?: number — Empty space above the line; default 0
- endIndent?: number — Empty space below the line; default 0
- dashes?: list of number — Dash pattern, alternating dash and gap lengths in logical pixels, in place of the one of the style; empty follows the style: dots one thickness long and apart, dashes three long and two apart, dash-dot drawn as dashes; default empty


#### What it compiles into
##### element.VerticalDivider (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun VerticalDivider(
    thickness: Float,
    lineStyle: String,
    color: Color,
    indent: Float,
    endIndent: Float,
    dashes: List<Float>,
) {
```
Imports: import androidx.compose.foundation.Canvas; import androidx.compose.foundation.layout.fillMaxHeight; import androidx.compose.foundation.layout.fillMaxWidth; import androidx.compose.foundation.layout.height; import androidx.compose.foundation.layout.padding; import androidx.compose.foundation.layout.width; import androidx.compose.runtime.Composable; import androidx.compose.ui.Modifier; import androidx.compose.ui.geometry.Offset; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.PathEffect; import androidx.compose.ui.unit.dp

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-elements-android.yaml at ElLayout2.tree.children.6.children.1.children.1:
```yaml
id: verticalDividerDefault
element: VerticalDivider
props: {}
```

### element Spacer
Takes the free main-axis space of a Row, Column or Flex. Children: none. Events: none.

#### Facts
Group: Layout. Children: none.
Slots: none. Binds a value: false.

#### Fields
- flex?: integer — Share of the free space, a positive integer; default 1


#### What it compiles into
##### element.Spacer (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun Spacer() {
    ComposeSpacer(Modifier)
}

```
Imports: import androidx.compose.foundation.layout.Spacer as ComposeSpacer; import androidx.compose.runtime.Composable; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.unit.dp

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-elements-android.yaml at ElLayout2.tree.children.1.children.1.children.1:
```yaml
id: spacerFlex
element: Spacer
props:
  flex: '1'
```

### element SafeArea
Insets its child away from notches, rounded corners and the system bars. Children: one (`child`). Events: none.

#### Facts
Group: Layout. Children: single.
Slots: none. Binds a value: false.

#### Fields
- top?: boolean — Avoids the top inset; default true
- bottom?: boolean — Avoids the bottom inset; default true
- left?: boolean — Avoids the left inset; default true
- right?: boolean — Avoids the right inset; default true
- minimum?: { top?, right?, bottom?, left? } — Minimum padding applied even where the inset is smaller; default 0 on every side

##### ScreenKitEdgeInsets - spelled out above, at its first use.

#### What it compiles into
##### element.SafeArea (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun SafeArea(
    top: Boolean,
    bottom: Boolean,
    left: Boolean,
    right: Boolean,
    minimum: SkInsets,
    content: @Composable BoxScope.() -> Unit,
) {
```
Imports: import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.BoxScope; import androidx.compose.foundation.layout.WindowInsets; import androidx.compose.foundation.layout.WindowInsetsSides; import androidx.compose.foundation.layout.only; import androidx.compose.foundation.layout.safeDrawing; import androidx.compose.foundation.layout.union; import androidx.compose.foundation.layout.windowInsetsPadding; import androidx.compose.runtime.Composable; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.unit.dp

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.0.children.16:
```yaml
id: layoutSafeArea
element: SafeArea
props:
  top: 'false'
  bottom: 'true'
child:
  id: layoutSafeAreaText
  element: Text
  props:
    text: '"Kept clear of the system bars"'
```

### element AspectRatio
Sizes its child to a width to height ratio; ignored when the parent fixes both dimensions. Children: one (`child`). Events: none.

#### Facts
Group: Layout. Children: single.
Slots: none. Binds a value: false.

#### Fields
- preset?: enum r1x1|r4x3|r3x2|r16x9|r9x16|r3x4|r2x3|r4x5|r5x4|r21x9|custom — Ratio preset; default r16x9
- ratio? (nullable): number — Width divided by height when preset is custom; null for the other presets


#### What it compiles into
##### element.AspectRatio (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun AspectRatio(
    ratio: Float,
    content: @Composable BoxScope.() -> Unit,
) {
```
Imports: import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.BoxScope; import androidx.compose.foundation.layout.aspectRatio; import androidx.compose.runtime.Composable; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.clipToBounds; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.unit.dp

#### Rules the validators hold it to
- Refused with "A custom aspect ratio takes a ratio above 0": An aspect ratio is a preset with no `ratio`, or `"custom"` with a `ratio` above 0.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android-plain.yaml at Gallery.tree.slots.body.children.0.children.17:
```yaml
id: layoutAspect
element: AspectRatio
props:
  preset: '"r16x9"'
child:
  id: layoutAspectImage
  element: Image
  props:
    source:
      kind: asset
      assetId: skLogo
    fit: '"contain"'
```

### element InteractiveViewer
Lets the user zoom its child with a pinch (the wheel on the web) and pan it with a drag, inside its own box, which the zoom never resizes. Children: one (`child`). Events: interactionEnd `{ scale }`.

#### Facts
Group: Layout. Children: single.
Slots: none. Binds a value: false.
Event interactionEnd on web, ios, android: {"type":"object","required":["scale"],"properties":{"scale":{"description":"The zoom of the child when the gesture ended, 1 its laid out size","type":"number"}}}

#### Fields
- minScale?: number — Smallest zoom of the child, 1 its laid out size; default 1
- maxScale?: number — Largest zoom of the child; default 3
- panEnabled?: boolean — Lets the user pan the zoomed child; default true
- scaleEnabled?: boolean — Lets the user zoom the child; default true
- clip?: boolean — Clips the zoomed child to the box of the element; default true


#### What it compiles into
##### element.InteractiveViewer (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun InteractiveViewer(
    minScale: Float,
    maxScale: Float,
    panEnabled: Boolean,
    scaleEnabled: Boolean,
    clip: Boolean,
    onInteractionEnd: ((JsonElement) -> Unit)? = null,
    content: @Composable () -> Unit,
) {
```
Imports: import androidx.compose.foundation.gestures.awaitEachGesture; import androidx.compose.foundation.gestures.awaitFirstDown; import androidx.compose.foundation.gestures.calculateCentroid; import androidx.compose.foundation.gestures.calculateCentroidSize; import androidx.compose.foundation.gestures.calculatePan; import androidx.compose.foundation.gestures.calculateZoom; import androidx.compose.foundation.layout.Box; import androidx.compose.runtime.Composable; import androidx.compose.runtime.getValue; import androidx.compose.runtime.mutableFloatStateOf; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.remember; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.setValue; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.clipToBounds; import androidx.compose.ui.geometry.Offset; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.graphicsLayer; import androidx.compose.ui.input.pointer.pointerInput; import androidx.compose.ui.unit.IntSize; import androidx.compose.ui.unit.dp; import com.github.primegraph.core.runtime.*; import kotlin.math.abs; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-elements-android.yaml at ElImageExpand2.tree.child.children.1:
```yaml
id: expandedViewer
element: InteractiveViewer
props:
  maxScale: '4'
child:
  id: expandedImage
  layout:
    height:
      base:
        unit: '"px"'
        value: '520'
  element: Image
  props:
    source:
      kind: asset
      assetId: skLogo
    fit: '"contain"'
```

### element StickyHeader
A header that stays pinned while its content scrolls under it inside a primary scroll view. Slots: `header` pinned header; `content` scrolling content. Events: none.

#### Facts
Group: Layout. Children: slots.
Slots: header, content. Binds a value: false.

#### Fields
- overlapHeaders?: boolean — Draws the content under the header instead of below it; default false


#### What it compiles into
##### element.StickyHeader (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun StickyHeader(
    overlapHeaders: Boolean,
    header: (@Composable () -> Unit)? = null,
        content: (@Composable () -> Unit)? = null,
) {
```
Imports: import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.Column; import androidx.compose.foundation.layout.fillMaxWidth; import androidx.compose.runtime.Composable; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.unit.dp

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.0.children.18:
```yaml
id: layoutSticky
element: StickyHeader
props:
  overlapHeaders: 'false'
slots:
  header:
    id: layoutStickyHeader
    element: Text
    props:
      text: '"Kitchen"'
      style:
        style: ${theme.typography.titleMedium}
  content:
    id: layoutStickyContent
    element: Column
    props:
      spacing:
        base: ${theme.spacing.xs}
    children:
      - id: layoutStickyMug
        element: Text
        props:
          text: '"Mug"'
      - id: layoutStickyKettle
        element: Text
        props:
          text: '"Kettle"'
```

### element Scaffold
The frame of a screen: a header pinned to the top, a body that takes the height left and scrolls on its own, and a footer pinned to the bottom. Slots: `leading` header content at the start, such as a back button; `center` header content in the middle, such as a title or a progress bar; `trailing` header content at the end, such as a text action; `body` the content; `footer` the pinned actions and fine print. The header shows when any of its slots is filled, the footer when its slot is. Events: none.

#### Facts
Group: Layout. Children: slots.
Slots: leading, center, trailing, body, footer. Binds a value: false.

#### Fields
- backgroundColor? (nullable): color — Fill behind the header, body and footer; null keeps the screen background
- decoration? (nullable): { shape?, fills?, fillStyle?, strokes?, strokeStyle?, radius?, cornerSmoothing?, effects?, effectStyle? } — Fills, stroke and effects of the whole screen frame over the background color, under the header, body and footer: an image or a video background with an overlay paint above it; null for none
- safeArea?: boolean — Keeps the header and the footer clear of the device insets; default true
- contentMaxWidth? (nullable): responsiveNumber — Widest the header row, the body content and the footer grow, centered on wider screens; null for the full width
- headerHeight?: number — Height of the header row in logical pixels; default 72
- headerDecoration?: { shape?, fills?, fillStyle?, strokes?, strokeStyle?, radius?, cornerSmoothing?, effects?, effectStyle? } — Fill, border and shadows of the header; default transparent
- headerBlur?: number — Blur of the content seen through the header, in logical pixels; default 0
- headerScrolledDecoration? (nullable): { shape?, fills?, fillStyle?, strokes?, strokeStyle?, radius?, cornerSmoothing?, effects?, effectStyle? } — Fill, stroke and effects the header takes once the body has scrolled `headerScrolledOffset` under it, the way a navigation bar turns opaque over scrolled content, so header controls drawn for a hero stay legible over the content below; null keeps `headerDecoration` throughout
- headerScrolledOffset?: number — How far the body scrolls, in logical pixels, before the header takes `headerScrolledDecoration`; default 0
- headerOverlay?: boolean — Runs the body under the header, so the header floats over it; default false
- headerPadding?: { top?, right?, bottom?, left? } — Spacing inside the header; default: 16 on top, left and right, 0 at the bottom
- headerSpacing?: number — Gap between the leading, center and trailing content; default 16
- bodyAlignment?: enum start|end|center|spaceBetween|spaceAround|spaceEvenly — Placement of the body content along the height left to it; default center
- bodyScrollable?: boolean — Scrolls the body when its content is taller than the space; default true
- bodyPadding?: { top?, right?, bottom?, left? } — Spacing around the body content; default: 16 on top and at the bottom, 32 left and right
- footerDecoration?: { shape?, fills?, fillStyle?, strokes?, strokeStyle?, radius?, cornerSmoothing?, effects?, effectStyle? } — Fill, border and shadows of the footer; default transparent
- footerPadding?: { top?, right?, bottom?, left? } — Spacing inside the footer; default 16 on every side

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
##### element.Scaffold (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun Scaffold(
    safeArea: Boolean,
    contentMaxWidth: Float?,
    headerHeight: Float,
    headerScrolledOffset: Float,
    headerOverlay: Boolean,
    headerPadding: SkInsets,
    headerSpacing: Float,
    headerDecoration: SkDecoration?,
    headerScrolledDecoration: SkDecoration?,
    bodyAlignment: String,
    bodyScrollable: Boolean,
    bodyPadding: SkInsets,
    footerPadding: SkInsets,
    footerDecoration: SkDecoration?,
    leading: (@Composable () -> Unit)? = null,
        center: (@Composable () -> Unit)? = null,
        trailing: (@Composable () -> Unit)? = null,
        body: (@Composable () -> Unit)? = null,
        footer: (@Composable () -> Unit)? = null,
) {
```
Imports: import androidx.compose.foundation.layout.Arrangement; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.Column; import androidx.compose.foundation.layout.Row; import androidx.compose.foundation.layout.WindowInsets; import androidx.compose.foundation.layout.fillMaxHeight; import androidx.compose.foundation.layout.fillMaxWidth; import androidx.compose.foundation.layout.height; import androidx.compose.foundation.layout.padding; import androidx.compose.foundation.layout.safeDrawing; import androidx.compose.foundation.layout.widthIn; import androidx.compose.foundation.layout.windowInsetsPadding; import androidx.compose.foundation.rememberScrollState; import androidx.compose.foundation.verticalScroll; import androidx.compose.runtime.Composable; import androidx.compose.runtime.derivedStateOf; import androidx.compose.runtime.getValue; import androidx.compose.runtime.remember; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.unit.dp

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-default-theme-android.yaml at theme.templates.VideoWelcome.value.tree:
```yaml
id: screen
element: Scaffold
props:
  backgroundColor: ${theme.colors.primary}
  decoration:
    fills:
      - kind: gradient
        gradient:
          kind: linear
          angle: '45'
          stops:
            - color: ${theme.colors.primary}
              position: '0'
            - color: ${theme.colors.accent1}
              position: '1'
      - kind: video
        source:
          kind: url
          url: '"https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"'
        poster: null
        scaleMode: '"fill"'
        alignment:
          x: '0'
          'y': '0'
        autoplay: 'true'
        loop: 'true'
        muted: 'true'
      - kind: gradient
        gradient:
          kind: linear
          angle: '90'
          stops:
            - color: '"#1B103D00"'
              position: '0.35'
# ... the rest of this piece is cut
```

### element ConditionalBuilder
Renders the child of the first branch whose condition is true; a branch without a condition is the else branch and must be last. The branches carry the subtrees. Children: the branch children (`branches`). Events: none.

#### Facts
Group: Layout. Children: branches.
Slots: none. Binds a value: false.

#### Fields
- previewBranch? (nullable): rawInteger — Editor only: index of the branch rendered on the canvas; null evaluates the conditions


#### What it compiles into
##### element.ConditionalBuilder (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun ConditionalBuilder(
    content: @Composable BoxScope.() -> Unit,
) {
```
Imports: import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.BoxScope; import androidx.compose.runtime.Composable; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.unit.dp

#### Rules the validators hold it to
- Refused with "The branch without a condition is the else branch and must be last": Every branch but the last has a `condition`; `previewBranch` is a zero-based index of an existing branch.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Home.tree.children.12:
```yaml
id: basketSummary
element: ConditionalBuilder
props: {}
branches:
  - condition: ${stores.Cart.count > 0}
    child:
      id: basketFilled
      element: Text
      props:
        text: ${string(stores.Cart.count) + " items in the basket"}
  - child:
      id: basketEmpty
      element: Text
      props:
        text: '"The basket is empty"'
```

### element Text
Single-style text. Children: none. Events: tap, doubleTap, longPress.

#### Facts
Group: Base. Children: none.
Slots: none. Binds a value: false.
Event tap on web, ios, android
Event doubleTap on web, ios, android
Event longPress on web, ios, android

#### Fields
- text: text — Displayed text
- style?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Text style; default: the platform text style of this part
- maxLines? (nullable): number — Maximum number of lines; null for unlimited
- overflow?: enum clip|ellipsis|fade|visible — How text beyond maxLines or the bounds is shown; default clip
- softWrap?: boolean — Breaks lines at the element width; default true
- autoSize?: boolean — Shrinks the font size to fit the bounds; needs a parent with both width and height; default false
- minFontSize? (nullable): number — Auto size only: smallest font size; null for the platform minimum
- maxCharacters? (nullable): number — Truncates the text to this many characters; null for no limit
- selectable?: boolean — Lets the user select and copy the text; default false
- numberFormat? (nullable): { format?, decimalSeparator?, pattern?, locale?, currency? } — Formats a numeric text value; null renders the value as is
- dateFormat? (nullable): text — Formats a date or date-time text value with an ICU date pattern or skeleton such as `yMMMd`; null renders ISO 8601
- gradient? (nullable): kind: linear|radial|angular|diamond — Paints the text with a gradient instead of the style color; disables autoSize and maxLines; null for none
- implicitAnimation? (nullable): { duration?, curve? } — Animates text style changes; null disables it
- verticalAlign?: enum top|center|bottom — Placement of the text in a box taller than the text; default top

##### ScreenKitTextStyle - spelled out above, at its first use.

##### ScreenKitShadow - spelled out above, at its first use.

##### ScreenKitNumberFormatting - Formatting of a numeric value rendered as text
- format: ScreenKitNumberFormatValue, optional - Number format; default decimal
- decimalSeparator: ScreenKitDecimalSeparatorValue, optional - Decimal format only: decimal separator; automatic follows the locale; default automatic
- pattern: ScreenKitText, optional - Custom format only: an ICU number pattern such as `###,###.##`; absent for the other formats
- locale: ScreenKitText, optional - BCP 47 language tag such as `"en-US"`; absent uses the app locale
- currency: ScreenKitText, optional, nullable: true - ISO 4217 currency code such as `"USD"`: renders the value as an amount in that currency, with its minor units and the symbol the locale gives it; null for a plain number

##### ScreenKitLinearGradient - spelled out above, at its first use.

##### ScreenKitGradientStop - One color stop of a gradient
- color: ScreenKitColor, required - Stop color
- position: ScreenKitNumber, required - Stop position along the gradient, 0..1

##### ScreenKitRadialGradient - spelled out above, at its first use.

##### ScreenKitAlignment - spelled out above, at its first use.

##### ScreenKitAngularGradient - spelled out above, at its first use.

##### ScreenKitDiamondGradient - spelled out above, at its first use.

##### ScreenKitImplicitAnimation - spelled out above, at its first use.

#### What it compiles into
##### element.Text (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun Text(
    text: Any?,
    style: SkTextStyle,
    paragraphSpacing: Float,
    maxLines: Float?,
    overflow: String,
    softWrap: Boolean,
    autoSize: Boolean,
    minFontSize: Float?,
    maxCharacters: Float?,
    selectable: Boolean,
    numberFormat: SkNumberFormat?,
    dateFormat: String?,
    gradient: SkPaint?,
    verticalAlign: String,
    animationDuration: Int?,
    animationCurve: String,
) {
```
Imports: import androidx.compose.animation.animateColorAsState; import androidx.compose.animation.core.animateFloatAsState; import androidx.compose.animation.core.tween; import androidx.compose.foundation.layout.Arrangement; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.Column; import androidx.compose.foundation.layout.IntrinsicSize; import androidx.compose.foundation.layout.fillMaxWidth; import androidx.compose.foundation.layout.width; import androidx.compose.foundation.text.BasicText; import androidx.compose.foundation.text.TextAutoSize; import androidx.compose.foundation.text.selection.SelectionContainer; import androidx.compose.runtime.Composable; import androidx.compose.runtime.getValue; import androidx.compose.runtime.remember; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.drawWithContent; import androidx.compose.ui.graphics.BlendMode; import androidx.compose.ui.graphics.Brush; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.CompositingStrategy; import androidx.compose.ui.graphics.graphicsLayer; import androidx.compose.ui.layout.layout; import androidx.compose.ui.text.style.TextOverflow; import androidx.compose.ui.unit.dp; import androidx.compose.ui.unit.sp; import kotlin.math.max; import kotlin.math.roundToInt
Runtime helpers: Typography, Formats, Easing

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-elements-android.yaml at ElLayout2.tree.children.1.children.1.children.2:
```yaml
id: spacerEnd
element: Text
props:
  text: '"End"'
```

### element RichText
Text made of spans, each with its own style. Children: none. Events: tap, doubleTap, longPress.

#### Facts
Group: Base. Children: none.
Slots: none. Binds a value: false.
Event tap on web, ios, android
Event doubleTap on web, ios, android
Event longPress on web, ios, android

#### Fields
- spans: list of { text, style, link?, mode? } — Spans in reading order
- textAlign?: enum start|end|left|right|center|justify — Horizontal alignment; default start
- maxLines? (nullable): number — Maximum number of lines; null for unlimited
- overflow?: enum clip|ellipsis|fade|visible — How text beyond maxLines or the bounds is shown; default clip
- selectable?: boolean — Lets the user select and copy the text; default false
- verticalAlign?: enum top|center|bottom — Placement of the text in a box taller than the text; default top
- paragraphs?: list of { listType?, indentation? } — List markers and indentation of the paragraphs, by paragraph index: the text of the spans joined and split at line breaks; a paragraph past the end of the list is plain; default every paragraph plain
- bulletText?: text — Marker of an unordered paragraph; default `•`
- orderedMarkerText?: text — Marker of an ordered paragraph, `{number}` standing for its number in the run of its level; default `{number}.`

##### ScreenKitRichTextSpan - One span of a rich text
- text: ScreenKitText, required - Span text
- style: ScreenKitTextStyle, required - Span text style
- link: ScreenKitText, optional, nullable: true - URL the span opens when tapped, drawn as a link; null for plain text
- mode: ScreenKitLinkModeValue, optional - Where the link opens; default self

##### ScreenKitTextStyle - spelled out above, at its first use.

##### ScreenKitShadow - spelled out above, at its first use.

##### ScreenKitTextParagraph - List marker and indentation of one paragraph of a rich text
- listType: ScreenKitListTypeValue, optional - List marker of the paragraph; default none
- indentation: ScreenKitInteger, optional - Nesting level of the paragraph, 0 for the outermost; default 0


#### What it compiles into
##### element.RichText (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun RichText(
    spans: List<SkRichSpan>,
    paragraphs: List<SkRichParagraph>,
    bulletText: String,
    orderedMarkerText: String,
    baseStyle: SkTextStyle,
    textAlign: String,
    maxLines: Float?,
    overflow: String,
    selectable: Boolean,
    verticalAlign: String,
) {
```
Imports: import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.Column; import androidx.compose.foundation.layout.IntrinsicSize; import androidx.compose.foundation.layout.Row; import androidx.compose.foundation.layout.Spacer; import androidx.compose.foundation.layout.fillMaxWidth; import androidx.compose.foundation.layout.padding; import androidx.compose.foundation.layout.width; import androidx.compose.foundation.text.BasicText; import androidx.compose.foundation.text.selection.SelectionContainer; import androidx.compose.runtime.Composable; import androidx.compose.runtime.remember; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.drawWithContent; import androidx.compose.ui.graphics.BlendMode; import androidx.compose.ui.graphics.Brush; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.CompositingStrategy; import androidx.compose.ui.graphics.graphicsLayer; import androidx.compose.ui.layout.layout; import androidx.compose.ui.text.AnnotatedString; import androidx.compose.ui.text.LinkAnnotation; import androidx.compose.ui.text.TextStyle; import androidx.compose.ui.text.buildAnnotatedString; import androidx.compose.ui.text.style.TextAlign; import androidx.compose.ui.text.style.TextOverflow; import androidx.compose.ui.text.withLink; import androidx.compose.ui.text.withStyle; import androidx.compose.ui.unit.dp; import androidx.compose.ui.unit.sp; import kotlin.math.max; import kotlin.math.roundToInt
Runtime helpers: Typography, Formats

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.1.children.1:
```yaml
id: baseRichText
element: RichText
props:
  spans:
    - text: '"Free delivery "'
      style:
        style: ${theme.typography.bodyMedium}
    - text: '"over USD 50"'
      style:
        style: ${theme.typography.bodyMedium}
        fontWeight: '700'
        color: ${theme.colors.primary}
  textAlign: '"start"'
```

### element Image
An image from an asset or a URL. Children: none. Events: tap, doubleTap, longPress, load, error `{ message }`, appear, disappear.

#### Facts
Group: Base. Children: none.
Slots: none. Binds a value: false.
Event tap on web, ios, android
Event doubleTap on web, ios, android
Event longPress on web, ios, android
Event load on web, ios, android
Event error on web, ios, android: {"type":"object","properties":{"message":{"type":"string"}}}
Event appear on web, ios, android
Event disappear on web, ios, android

#### Fields
- source: kind: asset|url — Image source
- fit?: enum fill|contain|cover|none|scale-down — How the image is fitted into the bounds; default cover
- alignment?: { x, y } — Alignment of the image within the bounds; default (0, 0)
- aspectRatio? (nullable): { preset, ratio? } — Constrained proportions of the image box; null sizes it by its layout alone
- radius?: { topLeft?, topRight?, bottomRight?, bottomLeft? } — Corner radii; default 0
- cached?: boolean — Caches a URL image on the device; default false
- fadeInDuration?: number — Fade-in duration of a loaded image in milliseconds; default 0
- errorSource? (nullable): kind: asset|url — Image shown when loading fails; null shows nothing
- heroTag? (nullable): text — Shared-element transition tag matching an image on the next screen; null for none

##### ScreenKitAssetMediaSource - spelled out above, at its first use.

##### ScreenKitUrlMediaSource - spelled out above, at its first use.

##### ScreenKitAlignment - spelled out above, at its first use.

##### ScreenKitAspectLock - Constrained proportions of a media box, the Figma aspect ratio lock: the box keeps its width divided by its height at the ratio, its height following its width
- preset: ScreenKitAspectRatioPresetValue, required - Ratio preset; custom takes the ratio
- ratio: ScreenKitNumber, optional, nullable: true - Width divided by height when the preset is custom; null for the other presets

##### ScreenKitCornerRadius - spelled out above, at its first use.

#### What it compiles into
##### element.Image (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun Image(
    source: SkImage?,
    errorSource: SkImage?,
    fit: String,
    alignment: Alignment,
    fadeInDuration: Float,
    cached: Boolean,
    radius: SkCorners,
    aspectRatio: Float?,
    onLoad: (() -> Unit)? = null,
    onError: ((JsonElement) -> Unit)? = null,
) {
```
Imports: import androidx.compose.animation.core.animateFloatAsState; import androidx.compose.animation.core.tween; import androidx.compose.foundation.Image; import androidx.compose.foundation.layout.Box; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.getValue; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.remember; import androidx.compose.runtime.setValue; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.alpha; import androidx.compose.ui.draw.clip; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.Shape; import androidx.compose.ui.unit.dp; import com.github.primegraph.core.runtime.*; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Media

#### Rules the validators hold it to
- Refused with "A custom aspect ratio takes a ratio above 0": An aspect ratio is a preset with no `ratio`, or `"custom"` with a `ratio` above 0.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android-plain.yaml at Gallery.tree.slots.body.children.2.children.1.slots.leading:
```yaml
id: pageAppBarLogo
element: Image
props:
  source:
    kind: asset
    assetId: skLogo
  fit: '"contain"'
```

### element CircleImage
An image clipped to a circle; the layout width is the diameter. Children: none. Events: tap, doubleTap, longPress, load, error `{ message }`.

#### Facts
Group: Base. Children: none.
Slots: none. Binds a value: false.
Event tap on web, ios, android
Event doubleTap on web, ios, android
Event longPress on web, ios, android
Event load on web, ios, android
Event error on web, ios, android: {"type":"object","properties":{"message":{"type":"string"}}}

#### Fields
- source: kind: asset|url — Image source
- fit?: enum fill|contain|cover|none|scale-down — How the image is fitted into the circle; default cover
- alignment?: { x, y } — Alignment of the image within the circle; default (0, 0)
- cached?: boolean — Caches a URL image on the device; default false
- fadeInDuration?: number — Fade-in duration of a loaded image in milliseconds; default 0
- errorSource? (nullable): kind: asset|url — Image shown when loading fails; null shows nothing
- heroTag? (nullable): text — Shared-element transition tag; null for none

##### ScreenKitAssetMediaSource - spelled out above, at its first use.

##### ScreenKitUrlMediaSource - spelled out above, at its first use.

##### ScreenKitAlignment - spelled out above, at its first use.

#### What it compiles into
##### element.CircleImage (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun CircleImage(
    source: SkImage?,
    errorSource: SkImage?,
    fit: String,
    alignment: Alignment,
    fadeInDuration: Float,
    cached: Boolean,
    onLoad: (() -> Unit)? = null,
    onError: ((JsonElement) -> Unit)? = null,
) {
```
Imports: import androidx.compose.animation.core.animateFloatAsState; import androidx.compose.animation.core.tween; import androidx.compose.foundation.Image; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.aspectRatio; import androidx.compose.foundation.shape.CircleShape; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.getValue; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.remember; import androidx.compose.runtime.setValue; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.alpha; import androidx.compose.ui.draw.clip; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.Shape; import androidx.compose.ui.unit.dp; import com.github.primegraph.core.runtime.*; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Media

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android-plain.yaml at Gallery.tree.slots.body.children.1.children.2.children.0:
```yaml
id: baseAvatar
element: CircleImage
props:
  source:
    kind: asset
    assetId: skLogo
  fit: '"cover"'
layout:
  width:
    base:
      unit: '"px"'
      value: '48'
  height:
    base:
      unit: '"px"'
      value: '48'
```

### element Icon
An icon from the Material, FontAwesome or a custom icon set. Children: none. Events: tap, doubleTap, longPress.

#### Facts
Group: Base. Children: none.
Slots: none. Binds a value: false.
Event tap on web, ios, android
Event doubleTap on web, ios, android
Event longPress on web, ios, android

#### Fields
- icon: { icon, size?, color? } — Icon, size and color

##### ScreenKitIconStyle - spelled out above, at its first use.

##### ScreenKitIconRef - spelled out above, at its first use.

#### What it compiles into
##### element.Icon (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun Icon(
    icon: SkIconStyle?,
    iconColor: Color,
) {
```
Imports: import androidx.compose.runtime.Composable; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.unit.dp
Runtime helpers: Icons

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android.yaml at Home.tree.children.18.children.12.children.0:
```yaml
id: m3HelpIcon
element: Icon
props:
  icon:
    icon:
      set: '"material"'
      name: '"help"'
```

### element Vector
A vector shape, the Figma vector, boolean operation, star, polygon, ellipse, line and arrow: SVG path data in the coordinate space of a view box, scaled to the element's size and painted with fills, a stroke and effects. Children: none. Events: tap, doubleTap, longPress, hoverEnter, hoverExit, appear, disappear.

#### Facts
Group: Base. Children: none.
Slots: none. Binds a value: false.
Event tap on web, ios, android
Event doubleTap on web, ios, android
Event longPress on web, ios, android
Event hoverEnter on web, ios, android
Event hoverExit on web, ios, android
Event appear on web, ios, android
Event disappear on web, ios, android

#### Fields
- paths: list of { data, windingRule? } — The paths of the shape, painted together; a boolean operation is the paths of its result
- viewBox: { width, height } — Size of the coordinate space the paths are written in, the Figma layer size
- keepAspectRatio?: boolean — Scales the shape uniformly and centers it; default false, the shape stretches to the element's size the way a Figma vector follows its constraints
- fills?: list of kind: solid|gradient|image|video — Paints inside the paths, painted bottom to top; default none
- fillStyle?: string — Name of a theme paint style used instead of `fills`; default none
- strokes?: { paints, weight?, sideWeights?, align?, dashes?, cap?, join?, includedInLayout? } — Stroke along the paths; default none
- strokeStyle?: string — Name of a theme paint style used instead of the paints of `strokes`; default none
- effects?: list of kind: dropShadow|innerShadow|layerBlur|backgroundBlur — Shadows and blurs following the painted shape, drawn in order; default none
- effectStyle?: string — Name of a theme effect style used instead of `effects`; default none

##### ScreenKitVectorPath - One path of a vector shape
- data: ScreenKitText, required - SVG path data (the `d` attribute) in the view box coordinates, e.g. `"M0 0L24 12L0 24Z"`
- windingRule: ScreenKitWindingRuleValue, optional - Which areas of a self-intersecting path are filled; default nonzero

##### ScreenKitSize - A width and a height in logical pixels
- width: ScreenKitNumber, required - Width in logical pixels
- height: ScreenKitNumber, required - Height in logical pixels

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

##### ScreenKitDropShadowEffect - spelled out above, at its first use.

##### ScreenKitInnerShadowEffect - spelled out above, at its first use.

##### ScreenKitLayerBlurEffect - spelled out above, at its first use.

##### ScreenKitBackgroundBlurEffect - spelled out above, at its first use.

#### What it compiles into
##### element.Vector (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun Vector(
    look: SkVectorLook,
) {
```
Imports: import android.graphics.BlurMaskFilter; import androidx.compose.foundation.Canvas; import androidx.compose.foundation.layout.size; import androidx.compose.runtime.Composable; import androidx.compose.runtime.remember; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.BlurredEdgeTreatment; import androidx.compose.ui.draw.blur; import androidx.compose.ui.graphics.ClipOp; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.Matrix; import androidx.compose.ui.graphics.Path; import androidx.compose.ui.graphics.PathEffect; import androidx.compose.ui.graphics.PathFillType; import androidx.compose.ui.graphics.StrokeCap; import androidx.compose.ui.graphics.StrokeJoin; import androidx.compose.ui.graphics.asAndroidPath; import androidx.compose.ui.graphics.drawscope.DrawScope; import androidx.compose.ui.graphics.drawscope.Stroke; import androidx.compose.ui.graphics.drawscope.clipPath; import androidx.compose.ui.graphics.drawscope.drawIntoCanvas; import androidx.compose.ui.graphics.nativeCanvas; import androidx.compose.ui.graphics.toArgb; import androidx.compose.ui.graphics.vector.PathParser; import androidx.compose.ui.unit.dp

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.1.children.2.children.1:
```yaml
id: baseStar
layout:
  width:
    base:
      unit: '"px"'
      value: '24'
  height:
    base:
      unit: '"px"'
      value: '24'
element: Vector
props:
  paths:
    - data: >-
        "M12 2L14.94 8.26L21.51 9.27L16.76 14.14L17.88 21L12 17.77L6.12 21L7.24 14.14L2.49 9.27L9.06
        8.26Z"
      windingRule: '"nonzero"'
  viewBox:
    width: '24'
    height: '24'
  fills:
    - kind: solid
      color: ${theme.colors.warning}
```

### element IconButton
A tappable icon with button styling. Children: none. Events: tap, doubleTap, longPress.

#### Facts
Group: Base. Children: none.
Slots: none. Binds a value: false.
Event tap on web, ios, android
Event doubleTap on web, ios, android
Event longPress on web, ios, android

#### Fields
- icon: { icon, size?, color? } — Icon, size and color
- decoration?: { shape?, fills?, fillStyle?, strokes?, strokeStyle?, radius?, cornerSmoothing?, effects?, effectStyle? } — Button shape, fill, border and shadows; default: the platform styling of the element
- buttonSize?: number — Diameter of the button in logical pixels; default 40
- disabled?: boolean — Disables the button; default false
- loading?: boolean — Shows a progress indicator in place of the content and ignores taps while true; the button keeps its size; default false
- loadingIndicatorSize?: number — Diameter of the loading indicator shown while loading; default 16
- loadingIndicatorThickness?: number — Ring weight of the loading indicator shown while loading; default 2
- disabledStyle? (nullable): { decoration?, textColor?, iconColor?, elevation? } — Styling while disabled; null uses the platform default
- hoverStyle? (nullable): { decoration?, textColor?, iconColor?, elevation? } — Styling while hovered; null for no change
- shadowColor? (nullable): color — Color of the shadow a state style with an elevation casts; null uses the platform default
- tooltip? (nullable): text — Tooltip shown on hover and long press; null for none

##### ScreenKitIconStyle - spelled out above, at its first use.

##### ScreenKitIconRef - spelled out above, at its first use.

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

##### ScreenKitButtonStateStyle - Overrides applied to a button in one interaction state; a null field keeps the default styling
- decoration: ScreenKitDecoration, optional - Decoration in this state
- textColor: ScreenKitColor, optional - Label color in this state
- iconColor: ScreenKitColor, optional - Icon color in this state
- elevation: ScreenKitNumber, optional - Elevation in this state


#### What it compiles into
##### element.IconButton (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun IconButton(
    icon: SkIconStyle?,
    buttonSize: Float,
    disabled: Boolean,
    disabledStyle: SkStateLook?,
    hoverStyle: SkStateLook?,
    loading: Boolean,
    loadingIndicatorSize: Float,
    loadingIndicatorThickness: Float,
    tooltip: String?,
    iconColor: Color,
    shadowColor: Color?,
) {
```
Imports: import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.size; import androidx.compose.foundation.shape.CircleShape; import androidx.compose.runtime.Composable; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.alpha; import androidx.compose.ui.draw.clip; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.semantics.contentDescription; import androidx.compose.ui.semantics.semantics; import androidx.compose.ui.unit.dp
Runtime helpers: Icons, Controls, Progress

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-elements-android.yaml at ElScaffold1.tree.slots.trailing:
```yaml
id: scaffoldMenu
element: IconButton
props:
  icon:
    icon:
      set: '"material"'
      name: '"menu"'
```

### element ToggleIcon
An icon that switches between an on and an off icon; the value is an expression, usually a state field, and the toggle handler updates it. Children: none. Events: toggle `{ value }`.

#### Facts
Group: Base. Children: none.
Slots: none. Binds a value: false.
Event toggle on web, ios, android: {"type":"object","required":["value"],"properties":{"value":{"type":"boolean"}}}

#### Fields
- value: boolean — Whether the on icon is shown
- onIcon: { icon, size?, color? } — Icon shown when the value is true
- offIcon: { icon, size?, color? } — Icon shown when the value is false

##### ScreenKitIconStyle - spelled out above, at its first use.

##### ScreenKitIconRef - spelled out above, at its first use.

#### What it compiles into
##### element.ToggleIcon (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun ToggleIcon(
    value: Boolean,
    onIcon: SkIconStyle?,
    offIcon: SkIconStyle?,
    iconColor: Color,
    onToggle: ((JsonElement) -> Unit)? = null,
) {
```
Imports: import androidx.compose.foundation.clickable; import androidx.compose.foundation.layout.Box; import androidx.compose.runtime.Composable; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.semantics.Role; import androidx.compose.ui.semantics.selected; import androidx.compose.ui.semantics.semantics; import androidx.compose.ui.unit.dp; import com.github.primegraph.core.runtime.*; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Icons

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.1.children.2.children.4:
```yaml
id: baseLike
events:
  toggle:
    assign:
      - path: liked
        value: ${state.liked == false}
    routes: []
element: ToggleIcon
props:
  value: ${state.liked}
  onIcon:
    icon:
      set: '"material"'
      name: '"favorite"'
    color: ${theme.colors.error}
  offIcon:
    icon:
      set: '"material"'
      name: '"favorite_border"'
```

### element Button
A button with a label and an optional icon. Children: none. Events: tap, doubleTap, longPress.

#### Facts
Group: Base. Children: none.
Slots: none. Binds a value: false.
Event tap on web, ios, android
Event doubleTap on web, ios, android
Event longPress on web, ios, android

#### Fields
- text: text — Label
- textStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Label text style; default: the platform text style of this part
- icon? (nullable): { icon, size?, color? } — Icon shown next to the label; null for none
- iconPosition?: enum start|end — Side of the label the icon is on; default start
- iconSpacing?: number — Gap between icon and label; default 8
- variant?: enum filled|outlined|text|elevated|tonal — Button variant; default filled
- decoration?: { shape?, fills?, fillStyle?, strokes?, strokeStyle?, radius?, cornerSmoothing?, effects?, effectStyle? } — Button shape, fill, border and shadows; default: the platform styling of the element
- padding?: { top?, right?, bottom?, left? } — Spacing between the button edge and the label; default 0 on every side
- elevation?: number — Elevation shadow depth; default 0
- shadowColor? (nullable): color — Color of the elevation shadow; null uses the platform default
- disabled?: boolean — Disables the button; default false
- loading?: boolean — Shows a progress indicator in place of the content and ignores taps while true; the button keeps its size; default false
- loadingIndicatorSize?: number — Diameter of the loading indicator shown while loading; default 16
- loadingIndicatorThickness?: number — Ring weight of the loading indicator shown while loading; default 2
- disabledStyle? (nullable): { decoration?, textColor?, iconColor?, elevation? } — Styling while disabled; null uses the platform default
- hoverStyle? (nullable): { decoration?, textColor?, iconColor?, elevation? } — Styling while hovered; null for no change

##### ScreenKitTextStyle - spelled out above, at its first use.

##### ScreenKitShadow - spelled out above, at its first use.

##### ScreenKitIconStyle - spelled out above, at its first use.

##### ScreenKitIconRef - spelled out above, at its first use.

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

##### ScreenKitButtonStateStyle - spelled out above, at its first use.

#### What it compiles into
##### element.Button (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun Button(
    text: Any?,
    textStyle: SkTextStyle,
    ownLabelColor: Boolean,
    icon: SkIconStyle?,
    iconPosition: String,
    iconSpacing: Float,
    variant: String,
    decorated: Boolean,
    outline: SkCorners?,
    padding: SkInsets,
    elevation: Float,
    shadowColor: Color?,
    disabled: Boolean,
    disabledStyle: SkStateLook?,
    hoverStyle: SkStateLook?,
    loading: Boolean,
    loadingIndicatorSize: Float,
    loadingIndicatorThickness: Float,
    colors: SkButtonColors,
) {
```
Imports: import androidx.compose.foundation.background; import androidx.compose.foundation.border; import androidx.compose.foundation.layout.Arrangement; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.Row; import androidx.compose.foundation.layout.defaultMinSize; import androidx.compose.foundation.layout.padding; import androidx.compose.foundation.shape.RoundedCornerShape; import androidx.compose.runtime.Composable; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.alpha; import androidx.compose.ui.draw.clip; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.unit.dp
Runtime helpers: Icons, Typography, Controls, Formats, Progress

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Home.tree.children.7.children.0.slots.action:
```yaml
id: productAdd
element: Button
props:
  text: '"Add"'
  variant: '"tonal"'
```

### element Badge
A small indicator over its child, typically a count. Slots: `child` the element the badge decorates; `badge` custom badge content replacing the text. Events: none.

#### Facts
Group: Base. Children: slots.
Slots: child, badge. Binds a value: false.

#### Fields
- text?: text — Badge text; absent draws a dot, or the badge slot when present
- textStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Badge text style; default: the platform text style of this part
- show?: boolean — Whether the badge is shown; default true
- decoration?: { shape?, fills?, fillStyle?, strokes?, strokeStyle?, radius?, cornerSmoothing?, effects?, effectStyle? } — Box styling of the badge: its paints, stroke, corner radius and effects; default a pill filled with the primary color
- elevation?: number — Elevation; 0 for none; default 2
- shadowColor? (nullable): color — Color of the elevation shadow; null uses the platform default
- position?: enum topStart|topCenter|topEnd|centerStart|centerEnd|bottomStart|bottomCenter|bottomEnd — Anchor point of the child the badge is centred on: a corner, the middle of an edge; default topEnd
- padding?: { top?, right?, bottom?, left? } — Spacing inside the badge; default 0 on every side
- animate?: boolean — Animates the badge when the text changes; default true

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
##### element.Badge (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun Badge(
    text: Any?,
    textStyle: SkTextStyle,
    textColor: Color?,
    contrastColor: Color,
    show: Boolean,
    decoration: SkDecoration,
    elevation: Float,
    shadowColor: Color?,
    position: String,
    padding: SkInsets,
    animate: Boolean,
    child: (@Composable () -> Unit)? = null,
        badge: (@Composable () -> Unit)? = null,
) {
```
Imports: import androidx.compose.animation.AnimatedContent; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.defaultMinSize; import androidx.compose.foundation.layout.padding; import androidx.compose.foundation.layout.size; import androidx.compose.runtime.Composable; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.layout.Layout; import androidx.compose.ui.unit.Constraints; import androidx.compose.ui.unit.dp; import kotlin.math.roundToInt
Runtime helpers: Typography, Formats

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.1.children.2.children.6:
```yaml
id: baseBadge
element: Badge
props:
  text: ${string(stores.Cart.count)}
  show: ${stores.Cart.count > 0}
  position: '"topEnd"'
slots:
  child:
    id: baseBadgeIcon
    element: Icon
    props:
      icon:
        icon:
          set: '"material"'
          name: '"shopping_cart"'
```

### element Barcode
A one- or two-dimensional barcode or QR code. Children: none. Events: none.

#### Facts
Group: Base. Children: none.
Slots: none. Binds a value: false.

#### Fields
- kind?: enum itf16|itf14|ean13|ean8|ean5|ean2|isbn|code39|code93|upcA|upcE|code128|gs1_128|telepen|codabar|itf|rm4scc|qrCode|pdf417|dataMatrix|aztec — Symbology; default qrCode
- value: text — Encoded data
- foregroundColor?: color — Bar color; default: the platform theme color of this part
- backgroundColor?: color — Background color; default: the platform theme color of this part
- showText?: boolean — One-dimensional kinds only: prints the value under the bars; default true
- textStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Style of the printed value; default: the platform text style of this part

##### ScreenKitTextStyle - spelled out above, at its first use.

##### ScreenKitShadow - spelled out above, at its first use.

#### What it compiles into
##### element.Barcode (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun Barcode(
    kind: String,
    value: Any?,
    foregroundColor: Color,
    backgroundColor: Color,
    showText: Boolean,
    textStyle: SkTextStyle,
) {
```
Imports: package com.google.zxing:core; import android.graphics.Bitmap; import androidx.compose.foundation.Image; import androidx.compose.foundation.background; import androidx.compose.foundation.layout.Arrangement; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.Column; import androidx.compose.foundation.layout.aspectRatio; import androidx.compose.foundation.layout.fillMaxWidth; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.remember; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.FilterQuality; import androidx.compose.ui.graphics.ImageBitmap; import androidx.compose.ui.graphics.asImageBitmap; import androidx.compose.ui.graphics.toArgb; import androidx.compose.ui.layout.ContentScale; import androidx.compose.ui.unit.dp; import com.google.zxing.BarcodeFormat; import com.google.zxing.EncodeHintType; import com.google.zxing.MultiFormatWriter; import com.google.zxing.WriterException; import kotlin.math.roundToInt
Runtime helpers: Media, Typography, Formats

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Home.tree.children.8.children.2.children.0:
```yaml
id: shopCode
element: Barcode
props:
  kind: '"qrCode"'
  value: '"https://primegraph.ai"'
```

### element Blur
Blurs its child, or the content behind it when backdrop is true. Children: one (`child`). Events: none.

#### Facts
Group: Base. Children: single.
Slots: none. Binds a value: false.

#### Fields
- sigmaX?: number — Horizontal blur sigma; default 5
- sigmaY?: number — Vertical blur sigma; default 5
- backdrop?: boolean — Blurs what is painted behind the element instead of the child; default true
- enabled?: boolean — Applies the blur; default true
- clipShape? (nullable): enum rectangle|circle — Clips the blurred area to a shape; null does not clip
- radius?: { topLeft?, topRight?, bottomRight?, bottomLeft? } — Rectangle clip only: corner radii; default 0

##### ScreenKitCornerRadius - spelled out above, at its first use.

#### What it compiles into
##### element.Blur (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun Blur(
    sigmaX: Float,
    sigmaY: Float,
    backdrop: Boolean,
    enabled: Boolean,
    clipShape: String?,
    radius: SkCorners,
    content: @Composable () -> Unit,
) {
```
Imports: import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.shape.CircleShape; import androidx.compose.runtime.Composable; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.BlurredEdgeTreatment; import androidx.compose.ui.draw.blur; import androidx.compose.ui.draw.clip; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.unit.dp

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-elements-android.yaml at ElEffects1.tree.children.0.children.1:
```yaml
id: blurImage
element: Blur
props:
  sigmaX: '6'
  sigmaY: '6'
  enabled: 'true'
child:
  id: blurImageSource
  layout:
    height:
      base:
        unit: '"px"'
        value: '100'
  element: Image
  props:
    source:
      kind: asset
      assetId: skLogo
    fit: '"cover"'
```

### element Calendar
A month or week calendar for picking a date or a date range. Children: none. Supports `bind` to a `state` field. Events: dateSelect `{ start, end }`.

#### Facts
Group: Base. Children: none.
Slots: none. Binds a value: true.
Event dateSelect on web, ios, android: {"type":"object","required":["start","end"],"properties":{"start":{"type":"string","format":"date"},"end":{"type":"string","format":"date"}}}

#### Fields
- selection?: enum single|range — Selection mode; default single
- style?: enum modern|material — Visual style; default modern
- initialDate? (nullable): text — Single selection: ISO 8601 date initially selected; null selects nothing
- initialRangeStart? (nullable): text — Range selection: ISO 8601 start date; null selects nothing
- initialRangeEnd? (nullable): text — Range selection: ISO 8601 end date; null selects nothing
- minDate? (nullable): text — Earliest selectable ISO 8601 date; null for no limit
- maxDate? (nullable): text — Latest selectable ISO 8601 date; null for no limit
- color?: color — Accent color of the selection; default: the platform theme color of this part
- iconColor?: color — Color of the navigation icons; default: the platform theme color of this part
- weekView?: boolean — Shows one week instead of a month; default false
- startOnMonday?: boolean — Weeks start on Monday instead of Sunday; default false
- rowHeight?: number — Height of a week row; default 48
- header?: enum label|dropdown — Month header style; default label
- monthsShown?: number — Number of months shown at once; default 1
- cellRadius?: number — Corner radius of the day cells; default 8
- showOutsideDays?: boolean — Shows days of the adjacent months; default true
- fixedWeeks?: boolean — Always shows six weeks; default false
- showWeekNumbers?: boolean — Shows ISO week numbers; default false
- showNavigation?: boolean — Shows the previous and next buttons; default true
- markedDates? (nullable): string — `${...}` expression evaluating to a list of ISO 8601 dates to mark; null for none
- marker?: enum none|dot|check — The mark a marked day carries beside its marked text style, a dot or a check; default none
- markerColor?: color — Color of the marked day mark; default `${theme.colors.primary}`
- markerCheckColor?: color — Color of the check inside the `check` mark; default #FFFFFF
- rangeColor?: color — Fill of the days inside a selected range; default: the accent color at 18% opacity
- todayBorderWidth?: number — Width of the ring around today while it is not selected; default 1
- previousIcon?: { icon, size?, color? } — Icon of the button paging back; default: the Material `chevron_left` icon at 24 in the icon color
- nextIcon?: { icon, size?, color? } — Icon of the button paging forward; default: the Material `chevron_right` icon at 24 in the icon color
- previousLabel? (nullable): text — Accessible name of the button paging back; null names it as MUI's date pickers name the previous month in the app language, and leaves it unnamed in the week view; default null
- nextLabel? (nullable): text — Accessible name of the button paging forward; null names it as MUI's date pickers name the next month in the app language, and leaves it unnamed in the week view; default null
- headerDecoration?: { shape?, fills?, fillStyle?, strokes?, strokeStyle?, radius?, cornerSmoothing?, effects?, effectStyle? } — Box styling of the month header and the weekday row; absent for none
- titleStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Month title text style; default: the platform text style of this part
- dayOfWeekStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Weekday header text style; default: the platform text style of this part
- dateStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Day text style; default: the platform text style of this part
- selectedDateStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Selected day text style; default: the platform text style of this part
- rangeStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Text style of days inside a selected range; default: the platform text style of this part
- todayStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Today text style; default: the platform text style of this part
- pastDateStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Text style of the days before today; absent keeps the date style
- weekendStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Text style of Saturdays and Sundays; absent keeps the date style
- weekendDayOfWeekStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Text style of the weekend names in the weekday row; absent keeps the weekday style
- markedDateStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Marked day text style; default: the platform text style of this part
- inactiveDateStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Text style of days outside the month or the selectable range; default: the platform text style of this part

##### ScreenKitIconStyle - spelled out above, at its first use.

##### ScreenKitIconRef - spelled out above, at its first use.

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

##### ScreenKitTextStyle - spelled out above, at its first use.

##### ScreenKitShadow - spelled out above, at its first use.

#### What it compiles into
##### element.Calendar (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun Calendar(
    rangeSelection: Boolean,
    material: Boolean,
    initialDate: String?,
    initialRangeStart: String?,
    initialRangeEnd: String?,
    minDate: String?,
    maxDate: String?,
    color: Color,
    iconColor: Color,
    weekView: Boolean,
    startOnMonday: Boolean,
    rowHeight: Float,
    dropdown: Boolean,
    monthsShown: Float,
    cellRadius: Float,
    showOutsideDays: Boolean,
    fixedWeeks: Boolean,
    showWeekNumbers: Boolean,
    showNavigation: Boolean,
    markedDates: List<Any?>?,
    marker: String,
    markerColor: Color,
    markerCheckColor: Color,
    rangeColor: Color?,
    todayBorderWidth: Float,
    previousIcon: SkIconStyle,
    nextIcon: SkIconStyle,
    previousLabel: String?,
    nextLabel: String?,
    headerDecoration: SkDecoration,
    titleStyle: SkTextStyle,
    dayOfWeekStyle: SkTextStyle,
    dateStyle: SkTextStyle,
    selectedDateStyle: SkTextStyle,
    rangeStyle: SkTextStyle,
    todayStyle: SkTextStyle,
    markedDateStyle: SkTextStyle,
    inactiveDateStyle: SkTextStyle,
    pastDateStyle: SkTextStyle?,
    weekendStyle: SkTextStyle?,
    weekendDayOfWeekStyle: SkTextStyle?,
    value: String? = null,
    onValueChange: ((String) -> Unit)? = null,
    rangeValue: SkDateRange? = null,
    onRangeChange: ((SkDateRange) -> Unit)? = null,
    onDateSelect: ((JsonElement) -> Unit)? = null,
) {
```
Imports: import android.text.format.DateFormat; import androidx.compose.foundation.Canvas; import androidx.compose.foundation.background; import androidx.compose.foundation.border; import androidx.compose.foundation.clickable; import androidx.compose.foundation.layout.Arrangement; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.BoxScope; import androidx.compose.foundation.layout.Column; import androidx.compose.foundation.layout.Row; import androidx.compose.foundation.layout.RowScope; import androidx.compose.foundation.layout.Spacer; import androidx.compose.foundation.layout.fillMaxWidth; import androidx.compose.foundation.layout.height; import androidx.compose.foundation.layout.heightIn; import androidx.compose.foundation.layout.padding; import androidx.compose.foundation.layout.size; import androidx.compose.foundation.layout.width; import androidx.compose.foundation.shape.CircleShape; import androidx.compose.foundation.shape.RoundedCornerShape; import androidx.compose.runtime.Composable; import androidx.compose.runtime.getValue; import androidx.compose.runtime.mutableIntStateOf; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.remember; import androidx.compose.runtime.setValue; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.clip; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.Path; import androidx.compose.ui.graphics.Shape; import androidx.compose.ui.graphics.StrokeCap; import androidx.compose.ui.graphics.StrokeJoin; import androidx.compose.ui.graphics.drawscope.Stroke; import androidx.compose.ui.platform.LocalConfiguration; import androidx.compose.ui.semantics.Role; import androidx.compose.ui.semantics.contentDescription; import androidx.compose.ui.semantics.semantics; import androidx.compose.ui.unit.dp; import com.github.primegraph.core.runtime.*; import java.time.DayOfWeek; import java.time.LocalDate; import java.time.OffsetDateTime; import java.time.YearMonth; import java.time.ZoneOffset; import java.time.format.DateTimeFormatter; import java.time.format.DateTimeParseException; import java.time.format.TextStyle as DateTextStyle; import java.time.temporal.ChronoUnit; import java.time.temporal.WeekFields; import java.util.Locale; import kotlin.math.roundToInt; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Fields, Icons, Typography

#### Rules the validators hold it to
- Refused with "TextField writes a string; state.age is integer": `bind` names one of the state fields the element data lists, of the type the element writes; a Calendar in range selection binds an object `{ start, end }` of two strings.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Home.tree.children.8.children.1:
```yaml
id: deliveryCalendar
element: Calendar
props:
  selection: '"single"'
  style: '"modern"'
  initialDate: '"2026-01-15"'
```

### element Chart
A line, area, bar, pie or donut chart over one or more data series, painted with paints and strokes, with point markers, goal lines and an animated reveal. Children: none. Events: none.

#### Facts
Group: Base. Children: none.
Slots: none. Binds a value: false.

#### Fields
- kind?: enum line|bar|pie — Chart kind; default line
- series: list of { legend, data, x?, y?, fills, stroke?, curved, preventOvershooting, showDots, dotSize?, markers? } — Data series
- fills?: list of kind: solid|gradient|image|video — Paints behind the chart, bottom to top; empty is transparent
- showGrid?: boolean — Line and bar only: draws grid lines; default true
- plotStroke? (nullable): { paints, weight?, sideWeights?, align?, dashes?, cap?, join?, includedInLayout? } — Stroke around the plot area; null for none
- showTooltip?: boolean — Shows the value of the touched point; default true
- tooltipBackgroundColor?: color — Tooltip background; default: the platform theme color of this part
- tooltipDecoration?: { shape?, fills?, fillStyle?, strokes?, strokeStyle?, radius?, cornerSmoothing?, effects?, effectStyle? } — Box styling of the tooltip in place of its background; absent draws the tooltip background at radius 6 with MUI's elevation 2 shadow
- tooltipTextStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Tooltip text style; default: the theme bodySmall style
- tooltipText?: text — Tooltip text, `{label}` standing for the x label and `{values}` for the values under the pointer joined by the value separator; default `{label}: {values}`
- tooltipValueSeparator?: text — Text joining the values of the series in the tooltip; default ` · `
- tooltipPadding?: { top?, right?, bottom?, left? } — Spacing between the tooltip edge and its text; default: 4 above and below the text and 8 beside it
- xAxis?: { title?, titleStyle?, showLabels?, labelInterval?, labelStyle?, labelFormat?, min?, max?, lineStroke?, gridStroke? } — Line and bar only: x axis; default: every field at its default
- yAxis?: { title?, titleStyle?, showLabels?, labelInterval?, labelStyle?, labelFormat?, min?, max?, lineStroke?, gridStroke? } — Line and bar only: y axis; default: every field at its default
- targets?: list of { value, label?, labelStyle?, stroke? } — Line and bar only: goal lines across the plot; empty for none
- legend? (nullable): { alignment?, textStyle?, decoration?, padding?, indicatorSize?, indicatorRadius?, width? } — Legend; null hides it
- bar? (nullable): { barWidth?, groupSpacing?, barSpacing?, stacked?, alignment?, radius? } — Bar only: bar styling; null for the other kinds
- pie? (nullable): { radius?, sectionFills?, sectionStroke?, donutHoleRadius?, holeFills?, centerText?, centerTextStyle?, sectionSpacing?, startAngle?, sectionLabel?, sectionLabelStyle?, sectionLabelPosition?, sectionLabelFormat? } — Pie only: pie and donut styling; null for the other kinds
- reveal? (nullable): { duration?, delay?, curve? } — Draws the chart in when it appears: lines draw from the start, bars grow, a pie sweeps; null shows it at once

##### ScreenKitChartSeries - One data series of a chart. `data` evaluates to a list; `x` and `y` are evaluated per list item with the item in scope as `item`. Line charts draw the stroke through the points and paint the fills under the line, an area chart; bar charts paint each bar with the fills and the stroke around it; pie charts read x (section label), y (section value) and paint the sections with the pie options
- legend: ScreenKitText, required - Series name shown in the legend
- data: string, required - `${...}` expression evaluating to the list of data items
- x: string, optional, nullable: true - `${...}` expression over `item` giving the x value, bar label or pie section label; null uses the item index
- y: string, optional, nullable: true - `${...}` expression over `item` giving the value; null when the items are numbers
- fills: ScreenKitPaintsList, required - Line: paints of the area under the line, empty for a bare line, a gradient fading to transparent for an area chart; bar: paints of each bar
- stroke: ScreenKitStroke, optional, nullable: true - Line: the line itself, its paints, weight and dashes; bar: the stroke around each bar; null draws no line or no bar stroke
- curved: ScreenKitBoolean, required - Line only: smooth curve through the points; the editor's initial value is false
- preventOvershooting: ScreenKitBoolean, required - Line only: keeps a curved line within the data range; the editor's initial value is false
- showDots: ScreenKitBoolean, required - Line only: draws the data points; the editor's initial value is false
- dotSize: ScreenKitNumber, optional - Line only: diameter of the dots `showDots` draws in logical pixels; default 6
- markers: ScreenKitChartMarkersList, optional - Line and bar only: highlighted points with labels; empty for none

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

##### ScreenKitChartMarker - A highlighted point of a series, such as today or the goal: a dot of paints with a label badge above it
- index: ScreenKitInteger, required - The point it marks, by position in the data; negative counts from the end, -1 the last
- label: ScreenKitText, optional - Text of the badge, such as `"Today"`; absent draws the dot alone
- labelStyle: ScreenKitTextStyle, optional - Badge text style; default: the platform text style of this part
- badge: ScreenKitDecoration, optional - Box styling of the badge; absent is a primary pill
- badgePadding: ScreenKitEdgeInsets, optional - Spacing between the badge edge and its text; default: 3 above and below the text and 8 beside it
- size: ScreenKitNumber, optional - Dot diameter in logical pixels; default 12
- fills: ScreenKitPaintsList, optional - Paints of the dot; empty takes the series stroke paints
- stroke: ScreenKitStroke, optional, nullable: true - Stroke around the dot; null for none

##### ScreenKitTextStyle - spelled out above, at its first use.

##### ScreenKitShadow - spelled out above, at its first use.

##### ScreenKitDecoration - spelled out above, at its first use.

##### ScreenKitCornerRadius - spelled out above, at its first use.

##### ScreenKitDropShadowEffect - spelled out above, at its first use.

##### ScreenKitInnerShadowEffect - spelled out above, at its first use.

##### ScreenKitLayerBlurEffect - spelled out above, at its first use.

##### ScreenKitBackgroundBlurEffect - spelled out above, at its first use.

##### ScreenKitChartAxis - One axis of a line or bar chart
- title: ScreenKitText, optional - Axis title; absent for none
- titleStyle: ScreenKitTextStyle, optional - Axis title text style; default: the platform text style of this part
- showLabels: ScreenKitBoolean, optional - Shows the tick labels; default true
- labelInterval: ScreenKitNumber, optional - Value distance between tick labels; absent chooses automatically
- labelStyle: ScreenKitTextStyle, optional - Tick label text style; default: the platform text style of this part
- labelFormat: ScreenKitNumberFormatting, optional - Number formatting of the tick labels; absent renders the raw value
- min: ScreenKitNumber, optional - Lower bound of the axis; absent fits the data
- max: ScreenKitNumber, optional - Upper bound of the axis; absent fits the data
- lineStroke: ScreenKitStroke, optional - Stroke of the axis line; absent draws none
- gridStroke: ScreenKitStroke, optional - Stroke of the grid lines at this axis's ticks, drawn while showGrid is on; default a thin line of the alternate color

##### ScreenKitNumberFormatting - spelled out above, at its first use.

##### ScreenKitChartTarget - A goal line across the plot of a line or bar chart at one value of the y axis
- value: ScreenKitNumber, required - The y value the line marks
- label: ScreenKitText, optional - Text at the end of the line, such as `"Goal"`; absent for none
- labelStyle: ScreenKitTextStyle, optional - Label text style; default: the platform text style of this part
- stroke: ScreenKitStroke, optional - Stroke of the line; default a dashed line of the secondary text color

##### ScreenKitChartLegend - Legend of a chart
- alignment: ScreenKitAlignment, optional - Position of the legend over the chart area; default (1, -1)
- textStyle: ScreenKitTextStyle, optional - Legend text style; default: the platform text style of this part
- decoration: ScreenKitDecoration, optional - Box styling of the legend; absent is a transparent box without a stroke
- padding: ScreenKitEdgeInsets, optional - Spacing inside the legend; default 0 on every side
- indicatorSize: ScreenKitNumber, optional - Size of the series indicator; default 12
- indicatorRadius: ScreenKitCornerRadius, optional - Corner radii of the series indicator; default 2
- width: ScreenKitNumber, optional - Legend width; absent sizes to the content

##### ScreenKitBarChartOptions - Styling shared by all bars of a bar chart
- barWidth: ScreenKitNumber, optional - Bar width in logical pixels; default 8
- groupSpacing: ScreenKitNumber, optional - Gap between bar groups; default 16
- barSpacing: ScreenKitNumber, optional - Gap between the bars of one group; default 4
- stacked: ScreenKitBoolean, optional - Stacks the series of a group instead of placing them side by side; default false
- alignment: ScreenKitMainAxisAlignmentValue, optional - Distribution of the groups along the x axis; default spaceAround
- radius: ScreenKitCornerRadius, optional - Corner radii of each bar; default 0

##### ScreenKitPieChartOptions - Styling of a pie or donut chart
- radius: ScreenKitNumber, optional - Pie radius in logical pixels; default 100
- sectionFills: ScreenKitPaintsList, optional - One paint per section, used in order and repeated; empty takes the theme's primary, secondary, tertiary and accent colors
- sectionStroke: ScreenKitStroke, optional, nullable: true - Stroke around each section; null for none
- donutHoleRadius: ScreenKitNumber, optional - Radius of the center hole; 0 draws a full pie; default 0
- holeFills: ScreenKitPaintsList, optional - Paints of the center hole; empty leaves it transparent
- centerText: ScreenKitText, optional - Text in the middle of the donut, such as the total; absent for none
- centerTextStyle: ScreenKitTextStyle, optional - Center text style; default: the platform text style of this part
- sectionSpacing: ScreenKitNumber, optional - Gap between sections; default 0
- startAngle: ScreenKitNumber, optional - Angle of the first section in degrees, 0 at the right; default 0
- sectionLabel: ScreenKitChartLabelKindValue, optional - Label shown on each section; default none
- sectionLabelStyle: ScreenKitTextStyle, optional - Section label text style; default: the platform text style of this part
- sectionLabelPosition: ScreenKitNumber, optional - Distance of the label from the center as a fraction of the radius, 0..1; default 0.5
- sectionLabelFormat: ScreenKitNumberFormatting, optional - Number formatting of value labels; absent renders the raw value

##### ScreenKitChartReveal - How a chart draws itself in when it appears
- duration: ScreenKitInteger, optional - Time the reveal takes in milliseconds; default 900
- delay: ScreenKitInteger, optional - Time before the reveal starts in milliseconds; default 0
- curve: ScreenKitCurveValue, optional - Easing of the reveal; default easeOut


#### What it compiles into
##### element.Chart (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun Chart(
    kind: String,
    series: List<SkChartSeries>,
    fills: List<SkPaint>,
    showGrid: Boolean,
    plotStroke: SkChartStroke?,
    showTooltip: Boolean,
    tooltipBackgroundColor: Color,
    tooltipDecoration: SkDecoration?,
    tooltipTextStyle: SkTextStyle,
    tooltipText: String,
    tooltipValueSeparator: String,
    tooltipPadding: SkInsets,
    xAxis: SkChartAxis,
    yAxis: SkChartAxis,
    targets: List<SkChartTarget>,
    legend: SkChartLegend?,
    bar: SkChartBar,
    pie: SkChartPie,
    reveal: SkChartReveal?,
) {
```
Imports: import androidx.compose.animation.core.Animatable; import androidx.compose.animation.core.Easing; import androidx.compose.animation.core.LinearEasing; import androidx.compose.animation.core.animateFloatAsState; import androidx.compose.animation.core.tween; import androidx.compose.foundation.Canvas; import androidx.compose.foundation.gestures.awaitEachGesture; import androidx.compose.foundation.gestures.awaitFirstDown; import androidx.compose.foundation.layout.Arrangement; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.BoxWithConstraints; import androidx.compose.foundation.layout.Column; import androidx.compose.foundation.layout.Row; import androidx.compose.foundation.layout.fillMaxWidth; import androidx.compose.foundation.layout.padding; import androidx.compose.foundation.layout.size; import androidx.compose.foundation.layout.width; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.getValue; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.remember; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.setValue; import androidx.compose.ui.Alignment; import androidx.compose.ui.BiasAlignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.clip; import androidx.compose.ui.geometry.CornerRadius; import androidx.compose.ui.geometry.Offset; import androidx.compose.ui.geometry.Rect; import androidx.compose.ui.geometry.Size; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.Paint; import androidx.compose.ui.graphics.Path; import androidx.compose.ui.graphics.PathEffect; import androidx.compose.ui.graphics.RectangleShape; import androidx.compose.ui.graphics.StrokeCap; import androidx.compose.ui.graphics.StrokeJoin; import androidx.compose.ui.graphics.drawscope.DrawScope; import androidx.compose.ui.graphics.drawscope.Stroke; import androidx.compose.ui.graphics.drawscope.clipRect; import androidx.compose.ui.graphics.drawscope.withTransform; import androidx.compose.ui.input.pointer.pointerInput; import androidx.compose.ui.platform.LocalDensity; import androidx.compose.ui.text.TextMeasurer; import androidx.compose.ui.text.TextStyle; import androidx.compose.ui.text.drawText; import androidx.compose.ui.text.rememberTextMeasurer; import androidx.compose.ui.unit.dp; import kotlin.math.abs; import kotlin.math.ceil; import kotlin.math.cos; import kotlin.math.floor; import kotlin.math.log10; import kotlin.math.pow; import kotlin.math.roundToInt; import kotlin.math.sin
Runtime helpers: Typography, Formats

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Home.tree.children.8.children.0:
```yaml
id: priceChart
element: Chart
props:
  kind: bar
  series:
    - legend: '"Prices"'
      data: ${state.items}
      x: ${item.name}
      'y': ${item.price}
      fills:
        - kind: solid
          color: ${theme.colors.primary}
      curved: 'false'
      preventOvershooting: 'false'
      showDots: 'false'
```

### element Draggable
Makes its child draggable onto a DragTarget that accepts the same data type; the child needs an explicit width and height. Children: one (`child`). Events: dragStart `{ x, y }`, dragUpdate `{ x, y }`, dragEnd `{ x, y, accepted }`, dragCancel.

#### Facts
Group: Base. Children: single.
Slots: none. Binds a value: false.
Event dragStart on web, ios, android: {"type":"object","required":["x","y"],"properties":{"x":{"type":"number"},"y":{"type":"number"}}}
Event dragUpdate on web, ios, android: {"type":"object","required":["x","y"],"properties":{"x":{"type":"number"},"y":{"type":"number"}}}
Event dragEnd on web, ios, android: {"type":"object","required":["x","y","accepted"],"properties":{"x":{"type":"number"},"y":{"type":"number"},"accepted":{"type":"boolean"}}}
Event dragCancel on web, ios, android

#### Fields
- data: string — `${...}` expression giving the dragged value
- dataType: {  } — Type of the dragged value; a DragTarget accepts the drag when its dataType matches
- axis? (nullable): enum horizontal|vertical — Restricts dragging to one axis; null drags freely
- feedbackOpacity?: number — Opacity of the dragged copy; default 0.8
- childWhenDraggingOpacity?: number — Opacity of the child left in place while dragging; default 0.3

##### LogicTypeRef - A reference to a type — external, inline, or void
One of: LogicExternalTypeRef, LogicInternalTypeRef, LogicVoidTypeRef


#### What it compiles into
##### element.Draggable (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun Draggable(
    data: Any?,
    dataType: String,
    axis: String?,
    feedbackOpacity: Float,
    childWhenDraggingOpacity: Float,
    onDragStart: ((JsonElement) -> Unit)? = null,
    onDragUpdate: ((JsonElement) -> Unit)? = null,
    onDragEnd: ((JsonElement) -> Unit)? = null,
    onDragCancel: (() -> Unit)? = null,
    content: @Composable () -> Unit,
) {
```
Imports: import androidx.compose.foundation.gestures.detectDragGestures; import androidx.compose.foundation.layout.Box; import androidx.compose.runtime.Composable; import androidx.compose.runtime.getValue; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.remember; import androidx.compose.runtime.setValue; import androidx.compose.ui.Modifier; import androidx.compose.ui.geometry.Offset; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.graphicsLayer; import androidx.compose.ui.input.pointer.pointerInput; import androidx.compose.ui.layout.onGloballyPositioned; import androidx.compose.ui.layout.positionInWindow; import androidx.compose.ui.platform.LocalDensity; import androidx.compose.ui.unit.IntOffset; import androidx.compose.ui.unit.dp; import androidx.compose.ui.window.Popup; import com.github.primegraph.core.runtime.*; import kotlin.math.roundToInt; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Dragging

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.1.children.4.children.0:
```yaml
id: baseDraggable
element: Draggable
props:
  data: '"p1"'
  dataType:
    kind: internal
    schema:
      type: string
  feedbackOpacity: '0.8'
child:
  id: baseDraggableText
  element: Text
  props:
    text: '"Drag the mug"'
```

### element DragTarget
A drop zone for Draggable elements whose dataType matches. Children: one (`child`). Events: dragEnter `{ data }`, dragExit `{ data }`, drop `{ data }`.

#### Facts
Group: Base. Children: single.
Slots: none. Binds a value: false.
Event dragEnter on web, ios, android: {"type":"object","required":["data"],"properties":{"data":{}}}
Event dragExit on web, ios, android: {"type":"object","required":["data"],"properties":{"data":{}}}
Event drop on web, ios, android: {"type":"object","required":["data"],"properties":{"data":{}}}

#### Fields
- dataType: {  } — Type of the accepted value
- highlightColor?: color — Color of the outline drawn while a drag is over; default `${theme.colors.primary}`
- highlightWidth?: number — Width of the outline drawn while a drag is over; default 2
- highlightDashes?: list of number — Dash pattern of the outline drawn while a drag is over, alternating dash and gap lengths; empty draws it solid; default 6, 4

##### LogicTypeRef - A reference to a type — external, inline, or void
One of: LogicExternalTypeRef, LogicInternalTypeRef, LogicVoidTypeRef


#### What it compiles into
##### element.DragTarget (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun DragTarget(
    dataType: String,
    highlightColor: Color,
    highlightWidth: Float,
    highlightDashes: List<Float>,
    onDragEnter: ((JsonElement) -> Unit)? = null,
    onDragExit: ((JsonElement) -> Unit)? = null,
    onDrop: ((JsonElement) -> Unit)? = null,
    content: @Composable () -> Unit,
) {
```
Imports: import androidx.compose.foundation.layout.Box; import androidx.compose.runtime.Composable; import androidx.compose.runtime.DisposableEffect; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.getValue; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.remember; import androidx.compose.runtime.setValue; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.drawWithContent; import androidx.compose.ui.geometry.Offset; import androidx.compose.ui.geometry.Rect; import androidx.compose.ui.geometry.Size; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.PathEffect; import androidx.compose.ui.graphics.drawscope.Stroke; import androidx.compose.ui.layout.boundsInWindow; import androidx.compose.ui.layout.onGloballyPositioned; import androidx.compose.ui.unit.dp; import com.github.primegraph.core.runtime.*; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Dragging

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.1.children.4.children.1:
```yaml
id: baseDropTarget
element: DragTarget
props:
  dataType:
    kind: internal
    schema:
      type: string
child:
  id: baseDropTargetText
  element: Text
  props:
    text: '"Drop it in the basket"'
```

### element Markdown
Renders Markdown. Children: none. Events: none.

#### Facts
Group: Base. Children: none.
Slots: none. Binds a value: false.

#### Fields
- data: text — Markdown source
- selectable?: boolean — Lets the user select and copy the text; default false
- textStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Base text style; headings scale from the theme typography; default: the platform text style of this part
- linkColor?: color — Color of links; default: the platform theme color of this part
- quoteBarColor?: color — Color of the bar beside a block quote; default: the text color at 30% opacity
- quoteBarWidth?: number — Width of the bar beside a block quote; default 3
- ruleColor?: color — Color of a thematic break; default: the text color at 30% opacity
- ruleThickness?: number — Thickness of a thematic break; default 1
- codeBackgroundColor?: color — Fill behind a code block; default: the text color at 8% opacity
- codeTextStyle? (nullable): { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Text style of inline code and code blocks; null draws the base text style in the platform monospaced font; default null
- bulletText?: text — Marker of an item of a bullet list; default `•`
- orderedMarkerText?: text — Marker of an item of a numbered list, `{number}` standing for its number in the list; default `{number}.`

##### ScreenKitTextStyle - spelled out above, at its first use.

##### ScreenKitShadow - spelled out above, at its first use.

#### What it compiles into
##### element.Markdown (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun Markdown(
    data: String?,
    selectable: Boolean,
    textStyle: SkTextStyle,
    linkColor: Color,
    headings: List<SkTextStyle>,
    quoteBarColor: Color?,
    quoteBarWidth: Float,
    ruleColor: Color?,
    ruleThickness: Float,
    codeBackgroundColor: Color?,
    codeTextStyle: SkTextStyle?,
    bulletText: String,
    orderedMarkerText: String,
) {
```
Imports: package org.commonmark:commonmark; import androidx.compose.foundation.background; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.Column; import androidx.compose.foundation.layout.IntrinsicSize; import androidx.compose.foundation.layout.Row; import androidx.compose.foundation.layout.Spacer; import androidx.compose.foundation.layout.fillMaxHeight; import androidx.compose.foundation.layout.fillMaxWidth; import androidx.compose.foundation.layout.height; import androidx.compose.foundation.layout.padding; import androidx.compose.foundation.layout.width; import androidx.compose.foundation.text.selection.SelectionContainer; import androidx.compose.runtime.Composable; import androidx.compose.runtime.remember; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.text.AnnotatedString; import androidx.compose.ui.text.LinkAnnotation; import androidx.compose.ui.text.SpanStyle; import androidx.compose.ui.text.TextStyle; import androidx.compose.ui.text.buildAnnotatedString; import androidx.compose.ui.text.font.FontFamily; import androidx.compose.ui.text.font.FontStyle; import androidx.compose.ui.text.font.FontWeight; import androidx.compose.ui.text.style.TextAlign; import androidx.compose.ui.text.withLink; import androidx.compose.ui.text.withStyle; import androidx.compose.ui.unit.dp; import org.commonmark.node.BlockQuote; import org.commonmark.node.BulletList; import org.commonmark.node.Code; import org.commonmark.node.Emphasis; import org.commonmark.node.FencedCodeBlock; import org.commonmark.node.HardLineBreak; import org.commonmark.node.Heading; import org.commonmark.node.IndentedCodeBlock; import org.commonmark.node.Link; import org.commonmark.node.ListBlock; import org.commonmark.node.ListItem; import org.commonmark.node.Node; import org.commonmark.node.OrderedList; import org.commonmark.node.Paragraph; import org.commonmark.node.SoftLineBreak; import org.commonmark.node.StrongEmphasis; import org.commonmark.node.Text as MarkdownText; import org.commonmark.node.ThematicBreak; import org.commonmark.parser.Parser
Runtime helpers: Typography

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Home.tree.children.8.children.2.children.1:
```yaml
id: guideIntro
element: Markdown
props:
  data: '"# Guide\n\nRead the **shop guide** below."'
```

### element MediaDisplay
Displays an image or a video, chosen by the media type of the source. Children: none. Events: load, error `{ message }`, play, pause, ended.

#### Facts
Group: Base. Children: none.
Slots: none. Binds a value: false.
Event load on web, ios, android
Event error on web, ios, android: {"type":"object","properties":{"message":{"type":"string"}}}
Event play on web, ios, android
Event pause on web, ios, android
Event ended on web, ios, android

#### Fields
- source: kind: asset|url — Media source
- fit?: enum fill|contain|cover|none|scale-down — How the image or the video is fitted into the bounds; default cover
- alignment?: { x, y } — Alignment of the media within the bounds; default (0, 0)
- aspectRatio? (nullable): { preset, ratio? } — Constrained proportions of the media box; null sizes it by its layout alone
- poster? (nullable): kind: asset|url — Video only: image shown before the video plays; null for none
- radius?: { topLeft?, topRight?, bottomRight?, bottomLeft? } — Corner radii; default 0
- autoplay?: boolean — Video only: starts playing when shown; default false
- loop?: boolean — Video only: restarts at the end; default false
- muted?: boolean — Video only: plays without sound; default false, always muted while autoplaying
- showControls?: boolean — Video only: shows the playback controls; default true
- allowFullScreen?: boolean — Video only: allows full screen playback; default true
- controlIconColor?: color — Video only: color of the play, pause and full screen glyphs; default #FFFFFF
- controlIconSize?: number — Video only: size of the glyphs of the controls; default 24
- controlBarColor?: color — Video only: color of the bar the controls sit on; default #00000066
- activeTrackColor?: color — Video only: played part of the track of the controls; default #FFFFFF
- inactiveTrackColor?: color — Video only: remaining part of the track of the controls; default #FFFFFF66
- trackThickness?: number — Video only: height of the track of the controls; default 4
- letterboxColor?: color — Video only: color behind the video where it leaves its box, shown with a poster and in full screen; default #000000
- playLabel? (nullable): text — Video only: accessible name of the play button; null leaves the platform's own name, none where it has none; default null
- pauseLabel? (nullable): text — Video only: accessible name of the pause button; null leaves the platform's own name, none where it has none; default null
- fullScreenLabel? (nullable): text — Video only: accessible name of the full screen button; null leaves the platform's own name, none where it has none; default null
- exitFullScreenLabel? (nullable): text — Video only: accessible name of the full screen button while the video shows full screen; null leaves the platform's own name, none where it has none; default null

##### ScreenKitAssetMediaSource - spelled out above, at its first use.

##### ScreenKitUrlMediaSource - spelled out above, at its first use.

##### ScreenKitAlignment - spelled out above, at its first use.

##### ScreenKitAspectLock - spelled out above, at its first use.

##### ScreenKitCornerRadius - spelled out above, at its first use.

#### What it compiles into
##### element.MediaDisplay (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun MediaDisplay(
    source: SkImage?,
    poster: SkImage?,
    fit: String,
    alignment: Alignment,
    aspectRatio: Float?,
    radius: SkCorners,
    autoplay: Boolean,
    loop: Boolean,
    muted: Boolean,
    showControls: Boolean,
    allowFullScreen: Boolean,
    controlIconColor: Color,
    controlIconSize: Float,
    controlBarColor: Color,
    activeTrackColor: Color,
    inactiveTrackColor: Color,
    trackThickness: Float,
    letterboxColor: Color,
    playLabel: String?,
    pauseLabel: String?,
    fullScreenLabel: String?,
    exitFullScreenLabel: String?,
    onLoad: (() -> Unit)? = null,
    onError: ((JsonElement) -> Unit)? = null,
    onPlay: (() -> Unit)? = null,
    onPause: (() -> Unit)? = null,
    onEnded: (() -> Unit)? = null,
) {
```
Imports: package androidx.media3:media3-exoplayer; package androidx.media3:media3-ui-compose; import androidx.compose.foundation.Image; import androidx.compose.foundation.layout.Box; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.clip; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.unit.dp; import com.github.primegraph.core.runtime.*; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Media, Typography

#### Rules the validators hold it to
- Refused with "A custom aspect ratio takes a ratio above 0": An aspect ratio is a preset with no `ratio`, or `"custom"` with a `ratio` above 0.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.1.children.5:
```yaml
id: baseMediaDisplay
layout:
  height:
    base:
      unit: '"px"'
      value: '120'
element: MediaDisplay
props:
  source:
    kind: url
    url: '"https://example.com/promo.mp4"'
  fit: '"cover"'
  autoplay: 'true'
  loop: 'true'
  muted: 'true'
```

### element MouseRegion
Reports the pointer entering and leaving its child. Children: one (`child`). Events: hoverEnter, hoverExit.

#### Facts
Group: Base. Children: single.
Slots: none. Binds a value: false.
Event hoverEnter on web, ios, android
Event hoverExit on web, ios, android

#### Fields
- cursor?: enum default|pointer|text|not-allowed|grab|grabbing|move|wait|progress|help|crosshair|zoom-in|zoom-out|col-resize|row-resize|none — Cursor shown over the child; default basic


#### What it compiles into
##### element.MouseRegion (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun MouseRegion(
    cursor: String,
    content: @Composable () -> Unit,
) {
```
Imports: import androidx.compose.foundation.layout.Box; import androidx.compose.runtime.Composable; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.input.pointer.PointerIcon; import androidx.compose.ui.input.pointer.pointerHoverIcon; import androidx.compose.ui.unit.dp

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.1.children.6:
```yaml
id: baseHover
element: MouseRegion
props:
  cursor: '"pointer"'
child:
  id: baseHoverText
  element: Text
  props:
    text: '"Point at me"'
```

### element ProgressBar
A circular or linear progress indicator for a value from 0 to 1, drawn as one bar or as sections: the value fills the sections in order, each section with its own paints, its own duration when the bar runs on its own, and its own content, `children[i]` shown while the value is inside `sections[i]`; a thumb can ride at the value and the value can show as a percentage. Children: many (`children`). Events: sectionChange `{ index }`, complete.

#### Facts
Group: Base. Children: multi.
Slots: none. Binds a value: false.
Event sectionChange on web, ios, android: {"type":"object","required":["index"],"properties":{"index":{"description":"Index of the section the value entered","type":"integer"}}}
Event complete on web, ios, android

#### Fields
- shape?: enum circular|linear — Indicator shape; default circular
- value: number — Progress, 0..1; a step indicator of N equal sections shows step i (from 1) with i / N. With autoplay it is where the run starts
- indeterminate?: boolean — Draws a busy indicator that keeps moving instead of the value (a spinning arc or a sliding bar); default false
- autoplay?: boolean — Fills from the value to 1 by itself, each section taking its own duration, raising sectionChange as it enters a section and complete at the end; default false
- animate?: boolean — Animates value changes; default true
- animationDuration?: number — Time a value change takes to fill in milliseconds; default 300
- animationCurve?: enum linear|easeIn|easeOut|easeInAndOut|easeInBack|easeOutBack|easeInAndOutBack|gentle|quick|bouncy|slow — Easing of a value change; default easeInAndOut
- fills?: list of kind: solid|gradient|image|video — Paints of the filled part, bottom to top, so a gradient or an image fills the bar; default the primary color
- activeFills?: list of kind: solid|gradient|image|video — Paints of the section the value is in, when it differs from the done sections; absent paints it with the fills
- trackFills?: list of kind: solid|gradient|image|video — Paints of the unfilled track, bottom to top; default the alternate color
- thickness?: number — Thickness of the filled part in logical pixels; default 8
- trackThickness?: number — Thickness of the track in logical pixels; absent is the thickness
- startAngle?: number — Circular only: start angle in degrees, 0 at the top; default 0
- endRadius?: number — Corner radius of the ends of the bar and of every segment (linear) or round ends of the arcs when above 0 (circular); default 0
- sections?: list of { end, duration?, fills?, trackFills? } — The sections the bar is split into, in order, each ending where the next starts; empty draws one undivided bar
- segmentGap?: number — Gap between the sections in logical pixels (linear) or degrees (circular); above 0 draws each section as its own segment, the stepped bar; default 0
- contentPosition?: enum above|below — Where the content of the current section shows; default above
- contentSpacing?: number — Gap between the content and the bar in logical pixels; default 16
- indicatorSize?: number — Diameter of a circular indicator or length of a linear one in logical pixels, so the content beside it keeps the element's size; absent fills the element
- thumb? (nullable): { icon?, image?, size, fills?, strokes?, offset?, label?, labelStyle? } — A marker riding at the value; null for none
- text? (nullable): text — Text in the middle of the indicator; null for none or for the percentage label
- percentLabel?: boolean — With a null text, labels the indicator with the value as a whole percentage such as `42%`; default false
- textStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Text style of the label; default: the platform text style of this part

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

##### ScreenKitProgressSection - One section of a progress bar: the part of the 0..1 run from the end of the previous section to `end`
- end: ScreenKitNumber, required - Where the section ends, above the end of the previous section and at most 1
- duration: ScreenKitInteger, optional - Time the section takes to fill when the bar runs on its own, in milliseconds; default 1000
- fills: ScreenKitPaintsList, optional - Paints of the section once filled; absent takes the bar's fills
- trackFills: ScreenKitPaintsList, optional - Paints of the section while unfilled; absent takes the bar's track fills

##### ScreenKitProgressThumb - A marker riding at the value of a progress bar: an icon or an image on a disc of paints, with an optional label beside it such as the percentage
- icon: ScreenKitIconStyle, optional, nullable: true - Icon drawn in the thumb; null for none
- image: ScreenKitMediaSource, optional, nullable: true - Image drawn in the thumb, clipped to its disc; null for none
- size: ScreenKitNumber, required - Diameter of the thumb in logical pixels
- fills: ScreenKitPaintsList, optional - Paints of the thumb's disc; empty for none
- strokes: ScreenKitStroke, optional, nullable: true - Stroke around the thumb's disc; null for none
- offset: ScreenKitNumber, optional - Shift of the thumb across the bar in logical pixels, negative above (linear) or inside (circular); default 0
- label: ScreenKitText, optional, nullable: true - Text beside the thumb, such as `${string(math.round(state.progress * 100)) + "%"}`; null for none
- labelStyle: ScreenKitTextStyle, optional - Text style of the label; default: the platform text style of this part

##### ScreenKitIconStyle - spelled out above, at its first use.

##### ScreenKitIconRef - spelled out above, at its first use.

##### ScreenKitStroke - spelled out above, at its first use.

##### ScreenKitEdgeInsets - spelled out above, at its first use.

##### ScreenKitTextStyle - spelled out above, at its first use.

##### ScreenKitShadow - spelled out above, at its first use.

#### What it compiles into
##### element.ProgressBar (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun ProgressBar(
    shape: String,
    value: Float?,
    indeterminate: Boolean,
    autoplay: Boolean,
    animate: Boolean,
    animationDuration: Float,
    animationCurve: String,
    fills: List<SkPaint>,
    activeFills: List<SkPaint>?,
    trackFills: List<SkPaint>,
    thickness: Float,
    trackThickness: Float?,
    startAngle: Float,
    endRadius: Float,
    sections: List<SkProgressSection>,
    segmentGap: Float,
    contentPosition: String,
    contentSpacing: Float,
    indicatorSize: Float?,
    thumb: SkProgressThumb?,
    text: Any?,
    percentLabel: Boolean,
    textStyle: SkTextStyle,
    rows: List<List<@Composable () -> Unit>>,
    onSectionChange: ((JsonElement) -> Unit)? = null,
    onComplete: (() -> Unit)? = null,
) {
```
Imports: import androidx.compose.animation.core.FastOutSlowInEasing; import androidx.compose.animation.core.LinearEasing; import androidx.compose.animation.core.animateFloat; import androidx.compose.animation.core.animateFloatAsState; import androidx.compose.animation.core.infiniteRepeatable; import androidx.compose.animation.core.rememberInfiniteTransition; import androidx.compose.animation.core.snap; import androidx.compose.animation.core.tween; import androidx.compose.foundation.Canvas; import androidx.compose.foundation.Image; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.BoxScope; import androidx.compose.foundation.layout.aspectRatio; import androidx.compose.foundation.layout.defaultMinSize; import androidx.compose.foundation.layout.fillMaxWidth; import androidx.compose.foundation.layout.height; import androidx.compose.foundation.layout.offset; import androidx.compose.foundation.layout.size; import androidx.compose.foundation.layout.width; import androidx.compose.foundation.layout.wrapContentHeight; import androidx.compose.foundation.layout.wrapContentSize; import androidx.compose.foundation.shape.CircleShape; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.getValue; import androidx.compose.runtime.mutableFloatStateOf; import androidx.compose.runtime.mutableIntStateOf; import androidx.compose.runtime.remember; import androidx.compose.runtime.setValue; import androidx.compose.runtime.withFrameMillis; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.clip; import androidx.compose.ui.geometry.CornerRadius; import androidx.compose.ui.geometry.Offset; import androidx.compose.ui.geometry.Size; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.drawscope.DrawScope; import androidx.compose.ui.graphics.drawscope.clipRect; import androidx.compose.ui.graphics.graphicsLayer; import androidx.compose.ui.layout.ContentScale; import androidx.compose.ui.layout.Layout; import androidx.compose.ui.layout.onSizeChanged; import androidx.compose.ui.platform.LocalDensity; import androidx.compose.ui.unit.IntOffset; import androidx.compose.ui.unit.dp; import com.github.primegraph.core.runtime.*; import kotlin.math.cos; import kotlin.math.roundToInt; import kotlin.math.sin; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Icons, Typography, Formats, Easing, Progress

#### Rules the validators hold it to
- Refused with "Only multi-child elements repeat": `repeat` is `{ items: '${…a list…}', item: product, index: i, key: null, maxItems: null }`: `item` and `index` are distinct plain variable names, `maxItems` a whole number.
- Refused with "Progress is between 0 and 1": `value` is 0 to 1; section ends rise and the last is 1, with one child per section; `segmentGap` and durations are 0 or more; a thumb has a size above 0 and an icon or image.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.1.children.7:
```yaml
id: baseProgress
element: ProgressBar
props:
  shape: '"linear"'
  value: '0.6'
  thickness: '8'
  percentLabel: 'true'
children: []
```

### element Tooltip
A message or custom content shown next to its child on hover, tap or long press. Slots: `child` the element the tooltip is attached to; `content` custom tooltip content replacing the message. Events: none.

#### Facts
Group: Base. Children: slots.
Slots: child, content. Binds a value: false.

#### Fields
- message (nullable): text — Tooltip text; null when the content slot is used
- textStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Text style of the message; default: the platform text style of this part
- trigger?: enum tap|longPress|hover — What opens the tooltip; default tap
- showOnFocus?: boolean — Also opens when the child gets keyboard focus; default false
- direction?: enum below|above|left|right — Preferred side of the child; default below
- tailWidth?: number — Width of the tail base; default 16
- tailLength?: number — Length of the tail; default 8
- backgroundColor?: color — Tooltip background; default: the platform theme color of this part
- offset?: number — Distance from the child; default 8
- radius?: { topLeft?, topRight?, bottomRight?, bottomLeft? } — Corner radii; default 0
- elevation?: number — Elevation; default 4
- shadowColor? (nullable): color — Color of the elevation shadow; null uses the platform default
- padding?: { top?, right?, bottom?, left? } — Spacing inside the tooltip; default 0 on every side
- waitDuration?: number — Hover delay before showing, in milliseconds; default 0
- showDuration?: number — Time the tooltip stays after the trigger ends, in milliseconds; default 0

##### ScreenKitTextStyle - spelled out above, at its first use.

##### ScreenKitShadow - spelled out above, at its first use.

##### ScreenKitCornerRadius - spelled out above, at its first use.

##### ScreenKitEdgeInsets - spelled out above, at its first use.

#### What it compiles into
##### element.Tooltip (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun Tooltip(
    message: Any?,
    textStyle: SkTextStyle,
    textColor: Color?,
    contrastColor: Color,
    trigger: String,
    showOnFocus: Boolean,
    direction: String,
    tailWidth: Float,
    tailLength: Float,
    backgroundColor: Color,
    offset: Float,
    radius: SkCorners,
    elevation: Float,
    shadowColor: Color?,
    padding: SkInsets,
    waitDuration: Float,
    showDuration: Float,
    child: (@Composable () -> Unit)? = null,
        content: (@Composable () -> Unit)? = null,
) {
```
Imports: import androidx.compose.foundation.background; import androidx.compose.foundation.gestures.awaitEachGesture; import androidx.compose.foundation.gestures.awaitFirstDown; import androidx.compose.foundation.gestures.waitForUpOrCancellation; import androidx.compose.foundation.hoverable; import androidx.compose.foundation.interaction.MutableInteractionSource; import androidx.compose.foundation.interaction.collectIsHoveredAsState; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.padding; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.getValue; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.remember; import androidx.compose.runtime.rememberCoroutineScope; import androidx.compose.runtime.setValue; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.drawBehind; import androidx.compose.ui.focus.onFocusChanged; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.Path; import androidx.compose.ui.graphics.drawscope.DrawScope; import androidx.compose.ui.input.pointer.pointerInput; import androidx.compose.ui.platform.LocalDensity; import androidx.compose.ui.unit.IntOffset; import androidx.compose.ui.unit.IntRect; import androidx.compose.ui.unit.IntSize; import androidx.compose.ui.unit.LayoutDirection; import androidx.compose.ui.unit.dp; import androidx.compose.ui.window.Popup; import androidx.compose.ui.window.PopupPositionProvider; import androidx.compose.ui.window.PopupProperties; import kotlinx.coroutines.Job; import kotlinx.coroutines.delay; import kotlinx.coroutines.launch
Runtime helpers: Typography, Formats

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.1.children.8:
```yaml
id: baseTooltip
element: Tooltip
props:
  message: '"Prices include tax"'
  trigger: '"longPress"'
  direction: '"above"'
slots:
  child:
    id: baseTooltipIcon
    element: Icon
    props:
      icon:
        icon:
          set: '"material"'
          name: '"info"'
```

### element Transform
Skews, scales, rotates or translates its child without affecting layout. Children: one (`child`). Events: none.

#### Facts
Group: Base. Children: single.
Slots: none. Binds a value: false.

#### Fields
- kind?: enum skew|scale|rotate|translate — Transform kind; default skew
- skewX?: number — Skew only: horizontal skew in radians; default 0
- skewY?: number — Skew only: vertical skew in radians; default 0
- scaleX?: number — Scale only: horizontal factor; default 1
- scaleY?: number — Scale only: vertical factor; default 1
- rotate?: number — Rotate only: angle in degrees; default 0
- translateX?: number — Translate only: horizontal offset; default 0
- translateY?: number — Translate only: vertical offset; default 0
- origin?: { x, y } — Point the transform is applied around; default (0, 0)

##### ScreenKitAlignment - spelled out above, at its first use.

#### What it compiles into
##### element.Transform (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun Transform(
    transform: SkTransform,
    originX: Float,
    originY: Float,
    content: @Composable () -> Unit,
) {
```
Imports: import androidx.compose.foundation.layout.Box; import androidx.compose.runtime.Composable; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.drawWithContent; import androidx.compose.ui.geometry.Offset; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.Matrix; import androidx.compose.ui.graphics.drawscope.withTransform; import androidx.compose.ui.unit.dp; import kotlin.math.tan

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.1.children.9:
```yaml
id: baseTransform
element: Transform
props:
  kind: rotate
  rotate: '8'
child:
  id: baseTransformText
  element: Text
  props:
    text: '"Sale"'
    style:
      style: ${theme.typography.titleLarge}
      color: ${theme.colors.error}
```

### element WebView
Shows a web page or inline HTML. Children: none. Events: load `{ url }`, error `{ message }`.

#### Facts
Group: Base. Children: none.
Slots: none. Binds a value: false.
Event load on web, ios, android: {"type":"object","required":["url"],"properties":{"url":{"type":"string"}}}
Event error on ios, android: {"type":"object","properties":{"message":{"type":"string"}}}

#### Fields
- url (nullable): text — Absolute page URL (RFC 3986); null when html is set
- html? (nullable): text — Inline HTML content; null when url is set
- bypassDomainRestrictions?: boolean — Web only: loads pages that forbid framing through a proxy; default false
- verticalScroll?: boolean — Forces vertical scrolling inside the page; default false
- horizontalScroll?: boolean — Forces horizontal scrolling inside the page; default false
- javascriptEnabled?: boolean — Runs JavaScript in the page; default true


#### What it compiles into
##### element.WebView (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun WebView(
    url: String?,
    html: String?,
    javascriptEnabled: Boolean,
    onLoad: ((JsonElement) -> Unit)? = null,
    onError: ((JsonElement) -> Unit)? = null,
) {
```
Imports: import android.webkit.WebResourceError; import android.webkit.WebResourceRequest; import android.webkit.WebView; import android.webkit.WebViewClient; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.fillMaxWidth; import androidx.compose.foundation.layout.heightIn; import androidx.compose.runtime.Composable; import androidx.compose.runtime.getValue; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.unit.dp; import androidx.compose.ui.viewinterop.AndroidView; import com.github.primegraph.core.runtime.*; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-elements-android.yaml at ElMedia3.tree.children.2.children.1:
```yaml
id: webViewBlank
layout:
  height:
    base:
      unit: '"px"'
      value: '80'
element: WebView
props:
  url: '"about:blank"'
  javascriptEnabled: 'false'
```

### element AdBanner
Shows a banner ad in its box: a Google Mobile Ads banner on iOS and Android, an AdSense unit on the web. With both dimensions fixed the banner is that size, otherwise an adaptive banner of the element's width. Children: none. Events: load, error `{ message }`, open, close.

#### Facts
Group: Base. Children: none.
Slots: none. Binds a value: false.
Event load on web, ios, android
Event error on web, ios, android: {"type":"object","properties":{"message":{"type":"string"}}}
Event open on ios, android
Event close on ios, android

#### Fields
- showsTestAd?: boolean — Requests test ads, the platform test ad units on iOS and Android and the test mode of the unit on the web; default false
- iosAdUnitId? (nullable): text — iOS only, the Google Mobile Ads ad unit id; null with test ads
- androidAdUnitId? (nullable): text — Android only, the Google Mobile Ads ad unit id; null with test ads
- webAdClient? (nullable): text — Web only, the AdSense publisher id such as `"ca-pub-0000000000000000"`; null on the other platforms
- webAdSlot? (nullable): text — Web only, the AdSense ad unit slot id; null on the other platforms


#### What it compiles into
##### element.AdBanner (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun AdBanner(
    showsTestAd: Boolean,
    adUnitId: String?,
    onLoad: (() -> Unit)? = null,
    onError: ((JsonElement) -> Unit)? = null,
    onOpen: (() -> Unit)? = null,
    onClose: (() -> Unit)? = null,
) {
```
Imports: package com.google.android.gms:play-services-ads; import android.content.Context; import androidx.compose.foundation.layout.BoxWithConstraints; import androidx.compose.foundation.layout.fillMaxSize; import androidx.compose.foundation.layout.height; import androidx.compose.foundation.layout.width; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.getValue; import androidx.compose.runtime.key; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.platform.LocalContext; import androidx.compose.ui.platform.LocalDensity; import androidx.compose.ui.platform.LocalWindowInfo; import androidx.compose.ui.unit.dp; import androidx.compose.ui.viewinterop.AndroidView; import com.github.primegraph.core.runtime.*; import com.github.primegraph.shop.Shop.BuildConfig; import com.google.android.gms.ads.AdListener; import com.google.android.gms.ads.AdRequest; import com.google.android.gms.ads.AdSize; import com.google.android.gms.ads.AdView; import com.google.android.gms.ads.LoadAdError; import com.google.android.gms.ads.MobileAds; import java.util.concurrent.atomic.AtomicBoolean; import kotlin.math.roundToInt; import kotlinx.coroutines.Dispatchers; import kotlinx.coroutines.withContext; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-elements-android.yaml at ElAds1.tree.children.1.children.1:
```yaml
id: adBannerEmpty
layout:
  width:
    base:
      unit: '"px"'
      value: '300'
  height:
    base:
      unit: '"px"'
      value: '250'
element: AdBanner
props: {}
```

### element LottieAnimation
Plays a Lottie JSON animation. Children: none. Events: tap, doubleTap, longPress, load, animationEnd.

#### Facts
Group: Base. Children: none.
Slots: none. Binds a value: false.
Event tap on web, ios, android
Event doubleTap on web, ios, android
Event longPress on web, ios, android
Event load on web, ios, android
Event animationEnd on web, ios, android

#### Fields
- source: kind: asset|url — Animation source
- autoplay?: boolean — Starts playing when shown; default true
- playback?: enum once|loop|boomerang — Playback mode; default loop
- frameRate? (nullable): number — Frames per second the player draws, where it can: every player draws either the file's own frames or one frame per display refresh, so null or a rate at most the file's draws the file's frames and a higher rate draws a frame per refresh
- fit?: enum fill|contain|cover|none|scale-down — How the animation is fitted; default contain
- alignment?: { x, y } — Alignment of the animation within the bounds; default (0, 0)
- aspectRatio? (nullable): { preset, ratio? } — Constrained proportions of the animation box; null sizes it by its layout alone

##### ScreenKitAssetMediaSource - spelled out above, at its first use.

##### ScreenKitUrlMediaSource - spelled out above, at its first use.

##### ScreenKitAlignment - spelled out above, at its first use.

##### ScreenKitAspectLock - spelled out above, at its first use.

#### What it compiles into
##### element.LottieAnimation (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun LottieAnimation(
    source: SkImage?,
    autoplay: Boolean,
    playback: String,
    frameRate: Float?,
    fit: String,
    alignment: Alignment,
    aspectRatio: Float?,
    onLoad: (() -> Unit)? = null,
    onAnimationEnd: (() -> Unit)? = null,
) {
```
Imports: package com.airbnb.android:lottie-compose; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.remember; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.platform.LocalContext; import androidx.compose.ui.unit.dp; import com.airbnb.lottie.LottieCompositionFactory; import com.airbnb.lottie.compose.LottieAnimation as LottieView; import com.airbnb.lottie.compose.LottieCompositionSpec; import com.airbnb.lottie.compose.LottieConstants; import com.airbnb.lottie.compose.animateLottieCompositionAsState; import com.airbnb.lottie.compose.rememberLottieComposition
Runtime helpers: Media

#### Rules the validators hold it to
- Refused with "A custom aspect ratio takes a ratio above 0": An aspect ratio is a preset with no `ratio`, or `"custom"` with a `ratio` above 0.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Home.tree.children.2.children.0:
```yaml
id: heroAnimation
element: LottieAnimation
props:
  source:
    kind: asset
    assetId: assets/hero
  playback: '"loop"'
  fit: '"contain"'
```

### element RiveAnimation
Plays a Rive animation. Children: none. Events: tap, doubleTap, longPress, load, animationEnd.

#### Facts
The same, word for word, as under "element LottieAnimation" above.

#### Fields
- source: kind: asset|url — Rive file source
- artboard? (nullable): text — Artboard name; null uses the default artboard
- animations?: list of text — Animation names played together; empty plays the default animation
- stateMachine? (nullable): text — State machine name; null for none
- autoplay?: boolean — Starts playing when shown; default true
- playback?: enum once|continuous — Playback mode; default once
- fit?: enum fill|contain|cover|none|scale-down — How the animation is fitted; default contain
- alignment?: { x, y } — Alignment of the animation within the bounds; default (0, 0)
- aspectRatio? (nullable): { preset, ratio? } — Constrained proportions of the animation box; null sizes it by its layout alone

##### ScreenKitAssetMediaSource - spelled out above, at its first use.

##### ScreenKitUrlMediaSource - spelled out above, at its first use.

##### ScreenKitAlignment - spelled out above, at its first use.

##### ScreenKitAspectLock - spelled out above, at its first use.

#### What it compiles into
##### element.RiveAnimation (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun RiveAnimation(
    source: SkImage?,
    artboard: String?,
    stateMachine: String?,
    autoplay: Boolean,
    fit: String,
    alignX: Float,
    alignY: Float,
    aspectRatio: Float?,
    onLoad: (() -> Unit)? = null,
    onAnimationEnd: (() -> Unit)? = null,
) {
```
Imports: package app.rive:rive-android; import android.content.Context; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.fillMaxSize; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.getValue; import androidx.compose.runtime.key; import androidx.compose.runtime.produceState; import androidx.compose.runtime.remember; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.platform.LocalContext; import androidx.compose.ui.unit.dp; import app.rive.Alignment as RiveAlignment; import app.rive.Fit; import app.rive.Result as RiveResult; import app.rive.Rive; import app.rive.RiveFile; import app.rive.RiveFileSource; import app.rive.rememberArtboardResult; import app.rive.rememberRiveFile; import app.rive.rememberRiveWorkerOrNull; import app.rive.rememberStateMachineResult; import app.rive.runtime.kotlin.core.Rive as RiveRuntime; import kotlin.math.roundToInt
Runtime helpers: Media

#### Rules the validators hold it to
- Refused with "A custom aspect ratio takes a ratio above 0": An aspect ratio is a preset with no `ratio`, or `"custom"` with a `ratio` above 0.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.1.children.11:
```yaml
id: baseRive
layout:
  height:
    base:
      unit: '"px"'
      value: '120'
element: RiveAnimation
props:
  source:
    kind: url
    url: '"https://example.com/basket.riv"'
  autoplay: 'true'
  fit: '"contain"'
```

### element AudioPlayer
An audio playback tile with title, play button and progress track. Children: none. Events: play, pause, ended, error `{ message }`.

#### Facts
Group: Base. Children: none.
Slots: none. Binds a value: false.
Event play on web, ios, android
Event pause on web, ios, android
Event ended on web, ios, android
Event error on web, ios, android: {"type":"object","properties":{"message":{"type":"string"}}}

#### Fields
- source: kind: asset|url — Audio source
- title? (nullable): text — Track title; null for none
- autoplay?: boolean — Starts playing when shown; default false
- pauseOnNavigate?: boolean — Pauses when another screen is pushed on top; default true
- playInBackground?: enum enabled|pauseAndRestore|pause — Behaviour when the app goes to the background; default pauseAndRestore
- fillColor?: color — Tile background; default: the platform theme color of this part
- playbackButtonColor?: color — Play and pause button color; default: the platform theme color of this part
- activeTrackColor?: color — Played part of the track; default: the platform theme color of this part
- inactiveTrackColor?: color — Remaining part of the track; default: the platform theme color of this part
- elevation?: number — Tile elevation; default 4
- titleStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Title text style; default: the platform text style of this part
- durationStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Playback time text style; default: the platform text style of this part
- shadowColor? (nullable): color — Color of the tile shadow; null uses the platform default
- radius?: { topLeft?, topRight?, bottomRight?, bottomLeft? } — Corner radii of the tile; default 12
- buttonSize?: number — Size of the round play button; default 40
- buttonBorderWidth?: number — Width of the ring around the play button; default 2
- iconSize?: number — Size of the play and pause glyphs; default 24
- trackThickness?: number — Height of the progress track; default 4
- durationLabel?: text — Playback time, where `{position}` and `{duration}` are the times written as m:ss; default `{position} / {duration}`
- playLabel? (nullable): text — Accessible name of the play button; null leaves the platform's own name, none where it has none; default null
- pauseLabel? (nullable): text — Accessible name of the pause button; null leaves the platform's own name, none where it has none; default null

##### ScreenKitAssetMediaSource - spelled out above, at its first use.

##### ScreenKitUrlMediaSource - spelled out above, at its first use.

##### ScreenKitTextStyle - spelled out above, at its first use.

##### ScreenKitShadow - spelled out above, at its first use.

##### ScreenKitCornerRadius - spelled out above, at its first use.

#### What it compiles into
##### element.AudioPlayer (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun AudioPlayer(
    source: SkImage?,
    title: String?,
    autoplay: Boolean,
    pauseOnNavigate: Boolean,
    playInBackground: String,
    fillColor: Color,
    playbackButtonColor: Color,
    activeTrackColor: Color,
    inactiveTrackColor: Color,
    elevation: Float,
    titleStyle: SkTextStyle,
    durationStyle: SkTextStyle,
    shadowColor: Color?,
    radius: SkCorners,
    buttonSize: Float,
    buttonBorderWidth: Float,
    iconSize: Float,
    trackThickness: Float,
    durationLabel: String,
    playLabel: String?,
    pauseLabel: String?,
    onPlay: (() -> Unit)? = null,
    onPause: (() -> Unit)? = null,
    onEnded: (() -> Unit)? = null,
    onError: ((JsonElement) -> Unit)? = null,
) {
```
Imports: package androidx.media3:media3-exoplayer; import androidx.activity.compose.LocalActivity; import androidx.compose.foundation.background; import androidx.compose.foundation.border; import androidx.compose.foundation.layout.Arrangement; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.Column; import androidx.compose.foundation.layout.Row; import androidx.compose.foundation.layout.fillMaxWidth; import androidx.compose.foundation.layout.padding; import androidx.compose.foundation.layout.size; import androidx.compose.foundation.shape.CircleShape; import androidx.compose.runtime.Composable; import androidx.compose.runtime.DisposableEffect; import androidx.compose.runtime.getValue; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.clip; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.unit.dp; import androidx.lifecycle.Lifecycle; import androidx.lifecycle.LifecycleEventObserver; import androidx.lifecycle.LifecycleOwner; import androidx.lifecycle.ProcessLifecycleOwner; import androidx.lifecycle.compose.LifecycleEventEffect; import com.github.primegraph.core.runtime.*; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Media, Typography

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.1.children.12:
```yaml
id: baseAudio
element: AudioPlayer
props:
  source:
    kind: url
    url: '"https://example.com/jingle.mp3"'
  title: '"Shop jingle"'
  autoplay: 'false'
```

### element VideoPlayer
Plays a video. Children: none. Events: play, pause, ended, error `{ message }`.

#### Facts
The same, word for word, as under "element AudioPlayer" above.

#### Fields
- source: kind: asset|url — Video source
- poster? (nullable): kind: asset|url — Image shown before the video plays; null shows the first frame
- fit?: enum fill|contain|cover|none|scale-down — How the video is fitted into the player; default contain
- alignment?: { x, y } — Alignment of the video within the player; default (0, 0)
- aspectRatio? (nullable): { preset, ratio? } — Constrained proportions of the player box; null sizes it by its layout alone
- radius?: { topLeft?, topRight?, bottomRight?, bottomLeft? } — Corner radii the video is clipped to; default 0
- autoplay?: boolean — Starts playing when shown; default false
- loop?: boolean — Restarts at the end; default false
- muted?: boolean — Starts muted; default false
- showControls?: boolean — Shows the playback controls; default true
- allowFullScreen?: boolean — Allows full screen playback; default true
- playbackSpeedMenu?: boolean — Shows the playback speed menu; default false
- playbackSpeeds?: list of number — Speeds the playback speed menu offers, 1 the normal speed, in the order listed; default 0.5, 0.75, 1, 1.25, 1.5 and 2
- playbackSpeedLabel?: text — Name of a speed in the playback speed menu, where `{speed}` is its number written in the app language; default `{speed}x`
- lazyLoad?: boolean — Loads the video only when it is first played instead of when the screen opens; default false
- pauseOnNavigate?: boolean — Pauses when another screen is pushed on top; default true
- controlIconColor?: color — Color of the play, pause and full screen glyphs; default #FFFFFF
- controlIconSize?: number — Size of the glyphs of the controls; default 24
- controlBarColor?: color — Color of the bar the controls sit on over the video; default #00000066
- activeTrackColor?: color — Played part of the track of the controls; default #FFFFFF
- inactiveTrackColor?: color — Remaining part of the track of the controls; default #FFFFFF66
- trackThickness?: number — Height of the track of the controls; default 4
- letterboxColor?: color — Color behind the video where it leaves its box, shown with a poster and in full screen; default #000000
- playbackSpeedLabelStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Text style of the speed the speed menu button shows and of the speeds the menu lists; default: size 13, weight 600, #FFFFFF
- playbackSpeedMenuDecoration?: { shape?, fills?, fillStyle?, strokes?, strokeStyle?, radius?, cornerSmoothing?, effects?, effectStyle? } — Box of the open playback speed menu; default a #000000E6 fill
- playLabel? (nullable): text — Accessible name of the play button; null leaves the platform's own name, none where it has none; default null
- pauseLabel? (nullable): text — Accessible name of the pause button; null leaves the platform's own name, none where it has none; default null
- fullScreenLabel? (nullable): text — Accessible name of the full screen button; null leaves the platform's own name, none where it has none; default null
- exitFullScreenLabel? (nullable): text — Accessible name of the full screen button while the video shows full screen; null leaves the platform's own name, none where it has none; default null

##### ScreenKitAssetMediaSource - spelled out above, at its first use.

##### ScreenKitUrlMediaSource - spelled out above, at its first use.

##### ScreenKitAlignment - spelled out above, at its first use.

##### ScreenKitAspectLock - spelled out above, at its first use.

##### ScreenKitCornerRadius - spelled out above, at its first use.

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

##### ScreenKitAngularGradient - spelled out above, at its first use.

##### ScreenKitDiamondGradient - spelled out above, at its first use.

##### ScreenKitImagePaint - spelled out above, at its first use.

##### ScreenKitRect - spelled out above, at its first use.

##### ScreenKitImageFilters - spelled out above, at its first use.

##### ScreenKitVideoPaint - spelled out above, at its first use.

##### ScreenKitStroke - spelled out above, at its first use.

##### ScreenKitEdgeInsets - spelled out above, at its first use.

##### ScreenKitDropShadowEffect - spelled out above, at its first use.

##### ScreenKitInnerShadowEffect - spelled out above, at its first use.

##### ScreenKitLayerBlurEffect - spelled out above, at its first use.

##### ScreenKitBackgroundBlurEffect - spelled out above, at its first use.

#### What it compiles into
##### element.VideoPlayer (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun VideoPlayer(
    source: SkImage?,
    poster: SkImage?,
    fit: String,
    alignment: Alignment,
    aspectRatio: Float?,
    radius: SkCorners,
    autoplay: Boolean,
    loop: Boolean,
    muted: Boolean,
    showControls: Boolean,
    allowFullScreen: Boolean,
    controlIconColor: Color,
    controlIconSize: Float,
    controlBarColor: Color,
    activeTrackColor: Color,
    inactiveTrackColor: Color,
    trackThickness: Float,
    letterboxColor: Color,
    playLabel: String?,
    pauseLabel: String?,
    fullScreenLabel: String?,
    exitFullScreenLabel: String?,
    playbackSpeedMenu: Boolean,
    playbackSpeeds: List<Float>,
    playbackSpeedLabel: String,
    playbackSpeedLabelStyle: SkTextStyle,
    playbackSpeedMenuDecoration: SkDecoration,
    lazyLoad: Boolean,
    pauseOnNavigate: Boolean,
    onPlay: (() -> Unit)? = null,
    onPause: (() -> Unit)? = null,
    onEnded: (() -> Unit)? = null,
    onError: ((JsonElement) -> Unit)? = null,
) {
```
Imports: package androidx.media3:media3-exoplayer; package androidx.media3:media3-ui-compose; import androidx.activity.compose.LocalActivity; import androidx.compose.runtime.Composable; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.clip; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.unit.dp; import androidx.lifecycle.Lifecycle; import androidx.lifecycle.LifecycleOwner; import androidx.lifecycle.compose.LifecycleEventEffect; import com.github.primegraph.core.runtime.*; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Media, Typography

#### Rules the validators hold it to
- Refused with "A custom aspect ratio takes a ratio above 0": An aspect ratio is a preset with no `ratio`, or `"custom"` with a `ratio` above 0.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.1.children.13:
```yaml
id: baseVideo
layout:
  height:
    base:
      unit: '"px"'
      value: '180'
element: VideoPlayer
props:
  source:
    kind: url
    url: '"https://example.com/unboxing.mp4"'
  autoplay: 'false'
  showControls: 'true'
```

### element PdfViewer
Shows a PDF document. Children: none. Events: load `{ pageCount }`, error `{ message }`, pageChange `{ page }`.

#### Facts
Group: Base. Children: none.
Slots: none. Binds a value: false.
Event load on web, ios, android: {"type":"object","required":["pageCount"],"properties":{"pageCount":{"type":"integer"}}}
Event error on web, ios, android: {"type":"object","properties":{"message":{"type":"string"}}}
Event pageChange on web, ios, android: {"type":"object","required":["page"],"properties":{"page":{"type":"integer"}}}

#### Fields
- source: kind: asset|url — Document source
- horizontalScroll?: boolean — Pages scroll horizontally instead of vertically; default false
- useProxy?: boolean — Web only: loads URL documents through a CORS proxy; default true
- proxyUrl? (nullable): text — Web only: custom proxy URL prefix; null uses the default proxy
- initialPage?: number — 1-based page shown first; default 1

##### ScreenKitAssetMediaSource - spelled out above, at its first use.

##### ScreenKitUrlMediaSource - spelled out above, at its first use.

#### What it compiles into
##### element.PdfViewer (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun PdfViewer(
    source: SkImage?,
    horizontalScroll: Boolean,
    initialPage: Float,
    onLoad: ((JsonElement) -> Unit)? = null,
    onError: ((JsonElement) -> Unit)? = null,
    onPageChange: ((JsonElement) -> Unit)? = null,
) {
```
Imports: import android.content.Context; import android.graphics.Bitmap; import android.graphics.pdf.PdfRenderer; import android.os.ParcelFileDescriptor; import androidx.compose.foundation.Image; import androidx.compose.foundation.layout.Arrangement; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.BoxWithConstraints; import androidx.compose.foundation.layout.Column; import androidx.compose.foundation.layout.Row; import androidx.compose.foundation.layout.fillMaxWidth; import androidx.compose.foundation.layout.heightIn; import androidx.compose.foundation.layout.size; import androidx.compose.foundation.lazy.LazyColumn; import androidx.compose.foundation.lazy.LazyListState; import androidx.compose.foundation.lazy.LazyRow; import androidx.compose.foundation.lazy.items; import androidx.compose.foundation.lazy.rememberLazyListState; import androidx.compose.runtime.Composable; import androidx.compose.runtime.DisposableEffect; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.getValue; import androidx.compose.runtime.produceState; import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.ImageBitmap; import androidx.compose.ui.graphics.asImageBitmap; import androidx.compose.ui.platform.LocalContext; import androidx.compose.ui.unit.dp; import com.github.primegraph.core.runtime.*; import java.io.IOException; import kotlin.math.roundToInt; import kotlinx.coroutines.Dispatchers; import kotlinx.coroutines.flow.distinctUntilChanged; import kotlinx.coroutines.flow.drop; import kotlinx.coroutines.sync.Mutex; import kotlinx.coroutines.sync.withLock; import kotlinx.coroutines.withContext; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Media

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android-plain.yaml at Home.tree.children.9.child:
```yaml
id: guidePdf
element: PdfViewer
props:
  source:
    kind: asset
    assetId: skGuidePdf
  initialPage: '1'
layout:
  height:
    base:
      unit: '"px"'
      value: '320'
```

### element Map
An interactive map with markers. Children: none. Events: markerTap `{ markerId }`.

#### Facts
Group: Base. Children: none.
Slots: none. Binds a value: false.
Event markerTap on web, ios, android: {"type":"object","required":["markerId"],"properties":{"markerId":{"type":"string"}}}

#### Fields
- initialLocation: { latitude, longitude } — Center of the map when shown
- mapType?: enum roadmap|terrain|hybrid|satellite — Tile type; default roadmap
- style? (nullable): text — Provider map style JSON; null for the default style
- initialZoom?: number — Zoom level when shown; default 12
- markers? (nullable): string — `${...}` expression evaluating to a list of markers `{ id, latitude, longitude, title? }`; null for none
- markerColor?: color — Default marker color; default: the platform theme color of this part
- markerIcon? (nullable): kind: asset|url — Marker image; null uses the default pin
- centerOnMarkerTap?: boolean — Centers the map on a tapped marker; default true
- interactive?: boolean — Lets the user pan the map; default true
- zoomEnabled?: boolean — Lets the user zoom the map; default true
- showZoomButtons?: boolean — Shows the zoom buttons; default true
- gesturePreference?: boolean — The map takes gestures before an enclosing scroll view; default false
- showUserLocation?: boolean — Shows the device location; needs the location permission; default false
- showCompass?: boolean — Shows the compass; default false
- showToolbar?: boolean — Shows the map toolbar; default false
- showTraffic?: boolean — Shows the traffic layer; default false
- markerGlyphColor?: color — Web only: color of the glyph in the default pin, the native pins being the Maps SDKs'; default #FFFFFF
- userLocationColor?: color — Web only: color of the device location dot the web draws as the native Maps SDKs draw theirs; default #4285F4
- userLocationSize?: number — Web only: diameter of the device location dot inside its ring; default 16
- userLocationRingColor?: color — Web only: color of the ring around the device location dot; default #FFFFFF
- userLocationRingWidth?: number — Web only: width of the ring around the device location dot; default 2
- userLocationShadowColor?: color — Web only: color of the hairline that sets the device location dot off the map; default #00000033
- markerIconSize?: number — Side of the square a marker image is fitted into, its aspect kept; default 32
- zoomButtonColor?: color — iOS only: color of the zoom glyphs the iOS kit draws, the iOS Maps SDK drawing no zoom buttons; default #666666
- zoomButtonBackgroundColor?: color — iOS only: fill of each zoom button; default #FFFFFF
- zoomButtonsDecoration?: { shape?, fills?, fillStyle?, strokes?, strokeStyle?, radius?, cornerSmoothing?, effects?, effectStyle? } — iOS only: box styling of the zoom buttons, seen between and around them; default a fill of black at 12% opacity at radius 2
- zoomInLabel? (nullable): text — iOS only: accessible name of the zoom in button; null leaves it unnamed; default null
- zoomOutLabel? (nullable): text — iOS only: accessible name of the zoom out button; null leaves it unnamed; default null

##### ScreenKitLatLng - A geographic coordinate
- latitude: ScreenKitNumber, required - Latitude in degrees, -90..90
- longitude: ScreenKitNumber, required - Longitude in degrees, -180..180

##### ScreenKitAssetMediaSource - spelled out above, at its first use.

##### ScreenKitUrlMediaSource - spelled out above, at its first use.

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

#### What it compiles into
##### element.Map (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun Map(
    latitude: Float,
    longitude: Float,
    zoom: Float,
    mapType: String,
    style: String?,
    markers: List<SkMapMarker>?,
    markerColor: Color,
    markerIcon: SkImage?,
    markerIconSize: Float,
    centerOnMarkerTap: Boolean,
    interactive: Boolean,
    zoomEnabled: Boolean,
    showZoomButtons: Boolean,
    showUserLocation: Boolean,
    showCompass: Boolean,
    showToolbar: Boolean,
    showTraffic: Boolean,
    onMarkerTap: ((JsonElement) -> Unit)? = null,
) {
```
Imports: package com.google.android.gms:play-services-maps; package com.google.maps.android:maps-compose; import android.Manifest; import android.content.Context; import android.content.pm.PackageManager; import android.graphics.Bitmap; import android.graphics.Paint; import android.graphics.RectF; import androidx.compose.foundation.layout.fillMaxWidth; import androidx.compose.foundation.layout.heightIn; import androidx.compose.runtime.Composable; import androidx.compose.runtime.key; import androidx.compose.runtime.remember; import androidx.compose.runtime.rememberCoroutineScope; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.asAndroidBitmap; import androidx.compose.ui.graphics.toArgb; import androidx.compose.ui.platform.LocalContext; import androidx.compose.ui.platform.LocalDensity; import androidx.compose.ui.text.TextStyle; import androidx.compose.ui.unit.dp; import androidx.compose.ui.unit.sp; import com.github.primegraph.core.runtime.*; import com.github.primegraph.shop.Shop.BuildConfig; import com.google.android.gms.maps.CameraUpdateFactory; import com.google.android.gms.maps.model.BitmapDescriptor; import com.google.android.gms.maps.model.BitmapDescriptorFactory; import com.google.android.gms.maps.model.CameraPosition; import com.google.android.gms.maps.model.LatLng; import com.google.android.gms.maps.model.MapStyleOptions; import com.google.maps.android.compose.GoogleMap; import com.google.maps.android.compose.MapProperties; import com.google.maps.android.compose.MapType; import com.google.maps.android.compose.MapUiSettings; import com.google.maps.android.compose.Marker; import com.google.maps.android.compose.MarkerState; import com.google.maps.android.compose.rememberCameraPositionState; import kotlin.math.roundToInt; import kotlinx.coroutines.launch; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.SerializationException; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.contentOrNull; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.doubleOrNull; import kotlinx.serialization.json.encodeToJsonElement
Runtime helpers: Media

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Home.tree.children.10:
```yaml
id: storeMap
layout:
  height:
    base:
      unit: '"px"'
      value: '240'
element: Map
props:
  initialLocation:
    latitude: '52.37'
    longitude: '4.89'
  initialZoom: '12'
```

### element StaticMap
A non-interactive map image rendered by a static maps API. Children: none. Events: tap, doubleTap, longPress.

#### Facts
Group: Base. Children: none.
Slots: none. Binds a value: false.
Event tap on web, ios, android
Event doubleTap on web, ios, android
Event longPress on web, ios, android

#### Fields
- apiKey: text — Maps provider API key, usually a project variable expression
- location: { latitude, longitude } — Center of the map
- style?: enum light|dark|outdoor|street|satellite|detailedSatellite — Map style; default street
- zoom?: number — Zoom level, 0 shows the whole world; default 12
- markerColor? (nullable): color — Color of the center marker; null hides the marker
- markerUrl? (nullable): text — Image URL of a custom marker; null uses the default marker
- cached?: boolean — Caches the rendered image; default true
- fit?: enum fill|contain|cover|none|scale-down — How the image is fitted; default cover
- landColor? (nullable): color — Color of the land, and of the label outlines of the dark style; null keeps the color of the style (`#F5F5F5` light, `#242F3E` dark, Google's own otherwise); default null
- labelColor? (nullable): color — Color of the label text; null keeps the color of the style (`#616161` light, `#746855` dark, Google's own otherwise); default null
- roadColor? (nullable): color — Color of the roads; null keeps the color of the style (`#FFFFFF` light, `#38414E` dark, Google's own otherwise); default null
- waterColor? (nullable): color — Color of the water; null keeps the color of the style (`#C9C9C9` light, `#17263C` dark, Google's own otherwise); default null

##### ScreenKitLatLng - A geographic coordinate
- latitude: ScreenKitNumber, required - Latitude in degrees, -90..90
- longitude: ScreenKitNumber, required - Longitude in degrees, -180..180


#### What it compiles into
##### element.StaticMap (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun StaticMap(
    apiKey: String?,
    latitude: Float,
    longitude: Float,
    mapStyle: String,
    zoom: Float,
    markerColor: Color?,
    markerUrl: String?,
    cached: Boolean,
    fit: String,
    landColor: Color?,
    labelColor: Color?,
    roadColor: Color?,
    waterColor: Color?,
) {
```
Imports: import androidx.compose.foundation.Image; import androidx.compose.foundation.layout.BoxWithConstraints; import androidx.compose.foundation.layout.fillMaxWidth; import androidx.compose.foundation.layout.heightIn; import androidx.compose.runtime.Composable; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.toArgb; import androidx.compose.ui.unit.dp; import com.github.primegraph.shop.Shop.BuildConfig; import java.net.URLEncoder; import kotlin.math.roundToInt
Runtime helpers: Media

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.1.children.14:
```yaml
id: baseStaticMap
layout:
  height:
    base:
      unit: '"px"'
      value: '140'
element: StaticMap
props:
  apiKey: '"static-map-demo-key"'
  location:
    latitude: '52.37'
    longitude: '4.89'
  zoom: '13'
```

### element PlacePicker
A button that opens place autocomplete and returns the picked place. Children: none. Events: select `{ place }`.

#### Facts
Group: Base. Children: none.
Slots: none. Binds a value: false.
Event select on web, ios, android: {"type":"object","required":["place"],"properties":{"place":{"type":"object","required":["name","address","latitude","longitude","city","state","country","zipCode"],"properties":{"name":{"type":"string"},"address":{"type":"string"},"latitude":{"type":"number"},"longitude":{"type":"number"},"city":{"type":"string"},"state":{"type":"string"},"country":{"type":"string"},"zipCode":{"type":"string"}}}}}

#### Fields
- text?: text — Button label; default `Select Location`
- textStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Label text style; default: the platform text style of this part
- icon? (nullable): { icon, size?, color? } — Icon next to the label; null for none
- decoration?: { shape?, fills?, fillStyle?, strokes?, strokeStyle?, radius?, cornerSmoothing?, effects?, effectStyle? } — Button shape, fill, border and shadows; default: the platform styling of the element
- padding?: { top?, right?, bottom?, left? } — Spacing between the button edge and the label; default 0 on every side
- title? (nullable): text — Title of the search dialog a tap opens; null draws none; default: the button label
- titleStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Text style of the search dialog title; default: the theme titleLarge style
- searchHint? (nullable): text — Text shown in the empty search field; null for none; default null
- searchStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Text style of the typed query; default: the theme bodyLarge style
- searchHintStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Text style of the search hint; default: the theme bodyLarge style in the secondary text color
- resultTitleStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Text style of the name of a found place; default: the theme bodyLarge style
- resultSubtitleStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Text style of the address of a found place; default: the theme bodyMedium style in the secondary text color
- barrierColor?: color — Color of the scrim behind the search dialog; default `#00000080`
- dialogBackgroundColor?: color — Background of the search dialog; default: the platform theme color of this part
- dialogRadius?: { topLeft?, topRight?, bottomRight?, bottomLeft? } — Corner radii of the search dialog; default 4
- dialogElevation?: number — Elevation of the search dialog; default 24
- dialogShadowColor? (nullable): color — Color of the shadow of the search dialog; null uses the platform default

##### ScreenKitTextStyle - spelled out above, at its first use.

##### ScreenKitShadow - spelled out above, at its first use.

##### ScreenKitIconStyle - spelled out above, at its first use.

##### ScreenKitIconRef - spelled out above, at its first use.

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
##### element.PlacePicker (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun PlacePicker(
    text: String?,
    textStyle: SkTextStyle,
    icon: SkIconStyle?,
    surface: Color?,
    padding: SkInsets,
    title: String?,
    searchHint: String?,
    titleStyle: SkTextStyle,
    searchStyle: SkTextStyle,
    searchHintStyle: SkTextStyle,
    resultTitleStyle: SkTextStyle,
    resultSubtitleStyle: SkTextStyle,
    attributionColor: Color,
    barrierColor: Color,
    dialogBackgroundColor: Color,
    dialogRadius: SkCorners,
    dialogElevation: Float,
    dialogShadowColor: Color?,
    onSelect: ((JsonElement) -> Unit)? = null,
) {
```
Imports: package com.google.android.libraries.places:places; import androidx.compose.foundation.background; import androidx.compose.foundation.clickable; import androidx.compose.foundation.layout.Arrangement; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.Column; import androidx.compose.foundation.layout.Row; import androidx.compose.foundation.layout.defaultMinSize; import androidx.compose.foundation.layout.fillMaxWidth; import androidx.compose.foundation.layout.heightIn; import androidx.compose.foundation.layout.padding; import androidx.compose.foundation.layout.widthIn; import androidx.compose.foundation.rememberScrollState; import androidx.compose.foundation.shape.RoundedCornerShape; import androidx.compose.foundation.text.BasicText; import androidx.compose.foundation.text.BasicTextField; import androidx.compose.foundation.text.input.TextFieldLineLimits; import androidx.compose.foundation.text.input.TextFieldState; import androidx.compose.foundation.verticalScroll; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.getValue; import androidx.compose.runtime.key; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.remember; import androidx.compose.runtime.setValue; import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.clip; import androidx.compose.ui.focus.FocusRequester; import androidx.compose.ui.focus.focusRequester; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.SolidColor; import androidx.compose.ui.graphics.takeOrElse; import androidx.compose.ui.platform.LocalContext; import androidx.compose.ui.text.TextStyle; import androidx.compose.ui.unit.dp; import androidx.compose.ui.unit.sp; import com.github.primegraph.core.runtime.*; import com.github.primegraph.shop.Shop.BuildConfig; import com.google.android.libraries.places.api.Places; import com.google.android.libraries.places.api.model.AutocompleteSessionToken; import com.google.android.libraries.places.api.model.Place; import com.google.android.libraries.places.api.net.FetchPlaceRequest; import com.google.android.libraries.places.api.net.FindAutocompletePredictionsRequest; import com.google.android.libraries.places.api.net.PlacesClient; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Icons, Overlay, Typography

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.1.children.15:
```yaml
id: basePlace
element: PlacePicker
props:
  text: '"Pick a pickup point"'
  icon:
    icon:
      set: '"material"'
      name: '"place"'
```

### element Timer
A countdown or count-up timer rendered as text, or drawing nothing with no format; it ticks every update interval. Children: none. Events: timerEnd, tick `{ elapsed, remaining }`.

#### Facts
Group: Base. Children: none.
Slots: none. Binds a value: false.
Event timerEnd on web, ios, android
Event tick on web, ios, android: {"type":"object","required":["elapsed","remaining"],"properties":{"elapsed":{"description":"Milliseconds run since the timer started, pauses excluded","type":"integer"},"remaining":{"description":"Milliseconds left of a countdown; 0 for a count-up","type":"integer"}}}

#### Fields
- direction?: enum countdown|countup — Counting direction; default countdown
- initialMillis: number — Start value in milliseconds; the editor's initial value is 10000
- updateInterval?: number — Interval of the tick event and of the refresh of the displayed value in milliseconds; default 1000
- autoStart?: boolean — Starts when shown; default true
- running?: boolean — Runs while true and pauses while false; default true
- format? (nullable): text — Display pattern built from `dd` (days), `HH`, `mm`, `ss` and `SSS`, the largest unit present carrying the overflow, such as `dd:HH:mm:ss` or `mm:ss`; null draws nothing, the timer only ticks; default `HH:mm:ss`
- textStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Text style; default: the platform text style of this part

##### ScreenKitTextStyle - spelled out above, at its first use.

##### ScreenKitShadow - spelled out above, at its first use.

#### What it compiles into
##### element.Timer (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun Timer(
    initialMillis: Float,
    countdown: Boolean,
    running: Boolean,
    updateInterval: Float,
    format: String?,
    textStyle: SkTextStyle,
    onTimerEnd: (() -> Unit)? = null,
    onTick: ((JsonElement) -> Unit)? = null,
) {
```
Imports: import android.os.SystemClock; import androidx.compose.foundation.text.BasicText; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.getValue; import androidx.compose.runtime.key; import androidx.compose.runtime.mutableLongStateOf; import androidx.compose.runtime.remember; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.setValue; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.unit.dp; import com.github.primegraph.core.runtime.*; import kotlinx.coroutines.delay; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Typography

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.1.children.16:
```yaml
id: baseTimer
element: Timer
props:
  direction: '"countdown"'
  initialMillis: '600000'
  autoStart: 'true'
```

### element AppBar
The top bar of a screen with leading, title and actions content. Slots: `leading` content before the title, replacing the back button; `title` title content; `actions` content after the title, usually a Row of icon buttons. Events: none.

#### Facts
Group: Page. Children: slots.
Slots: leading, title, actions. Binds a value: false.

#### Fields
- height?: number — Bar height in logical pixels; default 56
- elevation?: number — Elevation; default 2
- backgroundColor?: color — Bar color; default `${theme.colors.primary}`
- foregroundColor? (nullable): color — Default color of icons and text in the bar; null derives it from the background
- centerTitle?: boolean — Centers the title; default false
- showBackButton?: boolean — Shows the platform back button when the screen can go back and the leading slot is empty; default true
- titleSpacing?: number — Gap between the leading content and the title; default 16
- shadowColor? (nullable): color — Color of the elevation shadow; null uses the platform default
- backIcon?: { icon, size?, color? } — Icon of the back button; default: the Material `arrow_back` icon at 24 in the foreground color
- backButtonLabel? (nullable): text — Accessible name of the back button; null leaves it unnamed; default null

##### ScreenKitIconStyle - spelled out above, at its first use.

##### ScreenKitIconRef - spelled out above, at its first use.

#### What it compiles into
##### element.AppBar (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun AppBar(
    height: Float,
    elevation: Float,
    shadowColor: Color?,
    backgroundColor: Color,
    foregroundColor: Color?,
    centerTitle: Boolean,
    showBackButton: Boolean,
    titleSpacing: Float,
    backIcon: SkIconStyle,
    backButtonLabel: String?,
    leading: (@Composable () -> Unit)? = null,
        title: (@Composable () -> Unit)? = null,
        actions: (@Composable () -> Unit)? = null,
) {
```
Imports: import androidx.activity.compose.LocalOnBackPressedDispatcherOwner; import androidx.compose.foundation.background; import androidx.compose.foundation.clickable; import androidx.compose.foundation.layout.Arrangement; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.fillMaxWidth; import androidx.compose.foundation.layout.height; import androidx.compose.foundation.layout.padding; import androidx.compose.foundation.layout.size; import androidx.compose.runtime.Composable; import androidx.compose.runtime.CompositionLocalProvider; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.RectangleShape; import androidx.compose.ui.semantics.Role; import androidx.compose.ui.semantics.contentDescription; import androidx.compose.ui.semantics.semantics; import androidx.compose.ui.unit.dp
Runtime helpers: Icons, Linear

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-android-plain.yaml at Gallery.tree.slots.body.children.2.children.1:
```yaml
id: pageAppBar
element: AppBar
props:
  centerTitle: 'true'
  elevation: '0'
slots:
  leading:
    id: pageAppBarLogo
    element: Image
    props:
      source:
        kind: asset
        assetId: skLogo
      fit: '"contain"'
  title:
    id: pageAppBarTitle
    element: Text
    props:
      text: '"Shop"'
  actions:
    id: pageAppBarSearch
    element: Icon
    props:
      icon:
        icon:
          set: '"material"'
          name: '"search"'
```

### element FloatingActionButton
The primary action button floating over the screen content. Children: none. Events: tap.

#### Facts
Group: Page. Children: none.
Slots: none. Binds a value: false.
Event tap on web, ios, android

#### Fields
- variant?: enum regular|extended — Regular is icon only, extended adds the label; default regular
- icon: { icon, size?, color? } — Icon
- label? (nullable): text — Extended only: label; null for the regular variant
- labelStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Label text style; default: the platform text style of this part
- backgroundColor?: color — Button color; default `${theme.colors.primary}`
- elevation?: number — Elevation; default 6
- shadowColor? (nullable): color — Color of the elevation shadow; null uses the platform default
- radius?: { topLeft?, topRight?, bottomRight?, bottomLeft? } — Corner radii; default 0

##### ScreenKitIconStyle - spelled out above, at its first use.

##### ScreenKitIconRef - spelled out above, at its first use.

##### ScreenKitTextStyle - spelled out above, at its first use.

##### ScreenKitShadow - spelled out above, at its first use.

##### ScreenKitCornerRadius - spelled out above, at its first use.

#### What it compiles into
##### element.FloatingActionButton (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun FloatingActionButton(
    extended: Boolean,
    icon: SkIconStyle?,
    label: String?,
    labelStyle: SkTextStyle,
    backgroundColor: Color,
    elevation: Float,
    shadowColor: Color?,
    radius: SkCorners,
    onTap: (() -> Unit)? = null,
) {
```
Imports: import androidx.compose.foundation.background; import androidx.compose.foundation.clickable; import androidx.compose.foundation.layout.Arrangement; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.Row; import androidx.compose.foundation.layout.fillMaxSize; import androidx.compose.foundation.layout.height; import androidx.compose.foundation.layout.padding; import androidx.compose.foundation.layout.size; import androidx.compose.foundation.layout.widthIn; import androidx.compose.runtime.Composable; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.unit.dp
Runtime helpers: Icons, Overlay, Typography

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-elements-android.yaml at ElButtons3.tree.children.2.children.1:
```yaml
id: fabRegular
element: FloatingActionButton
props:
  variant: '"regular"'
  icon:
    icon:
      set: '"material"'
      name: '"add"'
```

### element Drawer
A panel that slides in from the start edge; shown while open is true. Children: one (`child`). Events: dismiss.

#### Facts
Group: Page. Children: single.
Slots: none. Binds a value: false.
Event dismiss on web, ios, android

#### Fields
- open: boolean — Shows the drawer while true; bind it to state and reset it on dismiss
- width?: number — Drawer width in logical pixels; default 304
- backgroundColor?: color — Drawer background; default: the platform theme color of this part
- elevation?: number — Elevation; default 16
- shadowColor? (nullable): color — Color of the elevation shadow; null uses the platform default
- barrierColor?: color — Color of the scrim over the screen; default `#0000008A`


#### What it compiles into
##### element.Drawer (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun Drawer(
    open: Boolean,
    width: Float,
    backgroundColor: Color,
    elevation: Float,
    shadowColor: Color?,
    barrierColor: Color,
    onDismiss: (() -> Unit)? = null,
    content: @Composable BoxScope.() -> Unit,
) {
```
Imports: import androidx.compose.foundation.background; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.BoxScope; import androidx.compose.foundation.layout.fillMaxHeight; import androidx.compose.foundation.layout.width; import androidx.compose.runtime.Composable; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.RectangleShape; import androidx.compose.ui.unit.dp
Runtime helpers: Overlay

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.2.children.4:
```yaml
id: pageDrawer
events:
  dismiss:
    assign:
      - path: drawerOpen
        value: 'false'
    routes: []
element: Drawer
props:
  open: ${state.drawerOpen}
  width: '280'
child:
  id: pageDrawerMenu
  layout:
    padding:
      top: '24'
      right: '16'
      bottom: '24'
      left: '16'
  element: Column
  props:
    spacing:
      base: ${theme.spacing.sm}
  children:
    - id: pageDrawerTitle
      element: Text
      props:
        text: '"Menu"'
        style:
          style: ${theme.typography.titleLarge}
    - id: pageDrawerHome
      element: Text
      props:
        text: '"Home"'
```

### element EndDrawer
A panel that slides in from the end edge; shown while open is true. Children: one (`child`). Events: dismiss.

#### Facts
Group: Page. Children: single.
Slots: none. Binds a value: false.
Event dismiss on web, ios, android

#### Fields
The same, word for word, as under "element Drawer" above.

#### What it compiles into
##### element.EndDrawer (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun EndDrawer(
    open: Boolean,
    width: Float,
    backgroundColor: Color,
    elevation: Float,
    shadowColor: Color?,
    barrierColor: Color,
    onDismiss: (() -> Unit)? = null,
    content: @Composable BoxScope.() -> Unit,
) {
```
Imports: import androidx.compose.foundation.background; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.BoxScope; import androidx.compose.foundation.layout.fillMaxHeight; import androidx.compose.foundation.layout.width; import androidx.compose.runtime.Composable; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.RectangleShape; import androidx.compose.ui.unit.dp
Runtime helpers: Overlay

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.2.children.5:
```yaml
id: pageEndDrawer
events:
  dismiss:
    assign:
      - path: endDrawerOpen
        value: 'false'
    routes: []
element: EndDrawer
props:
  open: ${state.endDrawerOpen}
  width: '280'
child:
  id: pageEndDrawerText
  element: Text
  props:
    text: '"Filter by price"'
```

### element NavBar
The bottom navigation bar; each item opens a screen. Children: none. Events: pageChange `{ index }`.

#### Facts
Group: Page. Children: none.
Slots: none. Binds a value: false.
Event pageChange on web, ios, android: {"type":"object","required":["index"],"properties":{"index":{"type":"integer"}}}

#### Fields
- style?: enum platformDefault|rounded|floating — Bar style; default platformDefault
- items: list of { label, icon, selectedIcon?, screen } — Items, two to five
- currentIndex? (nullable): number — Index of the highlighted item; null highlights the item of the current screen
- backgroundColor?: color — Bar color; default: the platform theme color of this part
- selectedColor?: color — Icon and label color of the selected item; default: the platform theme color of this part
- unselectedColor?: color — Icon and label color of the other items; default: the platform theme color of this part
- selectedBackgroundColor? (nullable): color — Rounded and floating only: background of the selected item; null for none
- showSelectedLabels?: boolean — Shows the label of the selected item; default true
- showUnselectedLabels?: boolean — Shows the labels of the other items; default true
- iconSize?: number — Icon size; default 24
- labelStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Label text style; default: the platform text style of this part
- elevation?: number — Elevation; default 8
- shadowColor? (nullable): color — Color of the elevation shadow; null uses the platform default
- border? (nullable): { color?, width?, style?, radius? } — Rounded and floating only: border of the bar or the selected item; null for none
- width? (nullable): number — Floating only: bar width; null for the full width
- buttonPadding?: { top?, right?, bottom?, left? } — Spacing inside each item; default 0 on every side
- buttonMargin?: { top?, right?, bottom?, left? } — Spacing around each item; default 0 on every side
- iconTextGap?: number — Rounded only: gap between the icon and the label; default 8
- animationDuration?: number — Rounded only: selection animation duration in milliseconds; default 500
- hapticFeedback?: boolean — Plays haptic feedback on selection; default false

##### ScreenKitNavBarItem - One item of a navigation bar
- label: ScreenKitText, required - Item label
- icon: ScreenKitIconRef, required - Item icon
- selectedIcon: ScreenKitIconRef, optional, nullable: true - Icon shown while the item is selected; null uses icon
- screen: string, required - Screen the item opens, `#/Name` or `versionId.yaml#/Name`; it must take no required input

##### ScreenKitIconRef - spelled out above, at its first use.

##### ScreenKitTextStyle - spelled out above, at its first use.

##### ScreenKitShadow - spelled out above, at its first use.

##### ScreenKitBorder - A stroke around a box with per-corner radius
- color: ScreenKitColor, optional - Stroke color; default `${theme.colors.alternate}`
- width: ScreenKitNumber, optional - Stroke width in logical pixels; 0 draws no stroke but keeps the radius; default 1
- style: ScreenKitBorderStyleValue, optional - Stroke line style; default solid
- radius: ScreenKitCornerRadius, optional - Corner radii; default 0

##### ScreenKitCornerRadius - spelled out above, at its first use.

##### ScreenKitEdgeInsets - spelled out above, at its first use.

#### What it compiles into
##### element.NavBar (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun NavBar(
    navStyle: String,
    items: List<SkNavItem>,
    currentIndex: Int?,
    backgroundColor: Color,
    selectedColor: Color,
    unselectedColor: Color,
    selectedBackgroundColor: Color?,
    showSelectedLabels: Boolean,
    showUnselectedLabels: Boolean,
    iconSize: Float,
    labelStyle: SkTextStyle,
    elevation: Float,
    shadowColor: Color?,
    border: SkNavBorder?,
    width: Float?,
    buttonPadding: SkInsets,
    buttonMargin: SkInsets,
    iconTextGap: Float,
    hapticFeedback: Boolean,
    onPageChange: ((JsonElement) -> Unit)? = null,
) {
```
Imports: import androidx.compose.foundation.background; import androidx.compose.foundation.border; import androidx.compose.foundation.clickable; import androidx.compose.foundation.layout.Arrangement; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.Column; import androidx.compose.foundation.layout.Row; import androidx.compose.foundation.layout.WindowInsets; import androidx.compose.foundation.layout.fillMaxWidth; import androidx.compose.foundation.layout.heightIn; import androidx.compose.foundation.layout.navigationBars; import androidx.compose.foundation.layout.padding; import androidx.compose.foundation.layout.width; import androidx.compose.foundation.layout.windowInsetsPadding; import androidx.compose.foundation.shape.RoundedCornerShape; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.getValue; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.remember; import androidx.compose.runtime.setValue; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.hapticfeedback.HapticFeedbackType; import androidx.compose.ui.platform.LocalHapticFeedback; import androidx.compose.ui.unit.dp; import com.github.primegraph.core.runtime.*; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Icons, Typography

#### Rules the validators hold it to
- Refused with "A NavBar item opens #/Profile with no input, but #/Profile requires an input": A NavBar item opens a screen whose input is `void`.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.footer:
```yaml
id: galleryNav
element: NavBar
props:
  items:
    - label: '"Shop"'
      icon:
        set: '"material"'
        name: '"home"'
      screen: '#/Home'
    - label: '"Gallery"'
      icon:
        set: '"material"'
        name: '"widgets"'
      screen: '#/Gallery'
    - label: '"Settings"'
      icon:
        set: '"material"'
        name: '"settings"'
      screen: '#/Settings'
  currentIndex: '1'
```

### element BottomSheet
A sheet sliding up from the bottom over the screen; shown while open is true. Children: one (`child`). Events: dismiss `{ result }`.

#### Facts
Group: Page. Children: single.
Slots: none. Binds a value: false.
Event dismiss on web, ios, android: {"type":"object","required":["result"],"properties":{"result":{}}}

#### Fields
- open: boolean — Shows the sheet while true; bind it to state and reset it on dismiss
- height? (nullable): number — Sheet height; null sizes to the content
- backgroundColor?: color — Sheet background; default: the platform theme color of this part
- barrierColor?: color — Color of the scrim over the screen; default `#00000080`
- modal?: boolean — Blocks interaction with the screen behind; default true
- dismissible?: boolean — Tapping the scrim dismisses the sheet; default true
- dragEnabled?: boolean — The sheet can be dragged down to dismiss; default true
- showDragHandle?: boolean — Shows a drag handle on top of the sheet; default false
- dragHandleColor?: color — Color of the drag handle; default: the secondary text color at 40% opacity
- radius?: { topLeft?, topRight?, bottomRight?, bottomLeft? } — Corner radii of the sheet; default 0

##### ScreenKitCornerRadius - spelled out above, at its first use.

#### What it compiles into
##### element.BottomSheet (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun BottomSheet(
    open: Boolean,
    height: Float?,
    backgroundColor: Color,
    barrierColor: Color,
    modal: Boolean,
    dismissible: Boolean,
    dragEnabled: Boolean,
    showDragHandle: Boolean,
    handleColor: Color,
    radius: SkCorners,
    onDismiss: ((JsonElement) -> Unit)? = null,
    content: @Composable BoxScope.() -> Unit,
) {
```
Imports: import androidx.compose.foundation.background; import androidx.compose.foundation.gestures.detectVerticalDragGestures; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.BoxScope; import androidx.compose.foundation.layout.Column; import androidx.compose.foundation.layout.fillMaxHeight; import androidx.compose.foundation.layout.fillMaxWidth; import androidx.compose.foundation.layout.height; import androidx.compose.foundation.layout.padding; import androidx.compose.foundation.layout.size; import androidx.compose.foundation.layout.width; import androidx.compose.foundation.shape.RoundedCornerShape; import androidx.compose.runtime.Composable; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.clip; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.input.pointer.pointerInput; import androidx.compose.ui.unit.dp; import com.github.primegraph.core.runtime.*; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Overlay

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.2.children.6:
```yaml
id: pageSheet
events:
  dismiss:
    assign:
      - path: sheetOpen
        value: 'false'
    routes: []
element: BottomSheet
props:
  open: ${state.sheetOpen}
  height: '240'
  showDragHandle: 'true'
child:
  id: pageSheetText
  element: Text
  props:
    text: '"Mug, USD 12.50"'
```

### element Dialog
A dialog over the screen; shown while open is true. Informational and confirm dialogs are built from title and message, a custom dialog renders its child. Children: one (`child`). Events: dismiss `{ result }`.

#### Facts
Group: Page. Children: single.
Slots: none. Binds a value: false.
Event dismiss on web, ios, android: {"type":"object","required":["result"],"properties":{"result":{}}}

#### Fields
- open: boolean — Shows the dialog while true; bind it to state and reset it on dismiss
- kind?: enum informational|confirm|custom — Dialog kind; default informational
- title? (nullable): text — Informational and confirm: title; null for none
- message? (nullable): text — Informational and confirm: message; null for none
- confirmText?: text — Confirm only: confirm button label; no confirm button without one
- dismissText?: text — Informational and confirm: dismiss button label; no dismiss button without one
- width? (nullable): number — Custom only: dialog width; null sizes to the child
- height? (nullable): number — Custom only: dialog height; null sizes to the child
- backgroundColor?: color — Dialog background; default: the platform theme color of this part
- barrierColor?: color — Color of the scrim over the screen; default `#00000080`
- modal?: boolean — Blocks interaction with the screen behind; default true
- dismissible?: boolean — Tapping the scrim dismisses the dialog; default true
- alignment?: { x, y } — Custom only: position of the dialog on the screen; default (0, 0)
- radius?: { topLeft?, topRight?, bottomRight?, bottomLeft? } — Corner radii; default 0
- elevation?: number — Elevation; default 6
- shadowColor? (nullable): color — Color of the elevation shadow; null uses the platform default
- titleStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Informational and confirm: title text style; default: the platform text style of this part
- messageStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Informational and confirm: message text style; default: the platform text style of this part
- buttonStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Informational and confirm: text style of the button labels; default: the platform text style of this part

##### ScreenKitAlignment - spelled out above, at its first use.

##### ScreenKitCornerRadius - spelled out above, at its first use.

##### ScreenKitTextStyle - spelled out above, at its first use.

##### ScreenKitShadow - spelled out above, at its first use.

#### What it compiles into
##### element.Dialog (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun Dialog(
    open: Boolean,
    kind: String,
    title: String?,
    message: String?,
    confirmText: String?,
    dismissText: String?,
    width: Float?,
    height: Float?,
    backgroundColor: Color,
    barrierColor: Color,
    modal: Boolean,
    dismissible: Boolean,
    alignment: Alignment,
    radius: SkCorners,
    elevation: Float,
    shadowColor: Color?,
    titleStyle: SkTextStyle,
    messageStyle: SkTextStyle,
    buttonStyle: SkTextStyle,
    onDismiss: ((JsonElement) -> Unit)? = null,
    content: @Composable BoxScope.() -> Unit,
) {
```
Imports: import androidx.compose.foundation.background; import androidx.compose.foundation.clickable; import androidx.compose.foundation.layout.Arrangement; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.BoxScope; import androidx.compose.foundation.layout.Column; import androidx.compose.foundation.layout.Row; import androidx.compose.foundation.layout.fillMaxHeight; import androidx.compose.foundation.layout.fillMaxWidth; import androidx.compose.foundation.layout.height; import androidx.compose.foundation.layout.padding; import androidx.compose.foundation.layout.width; import androidx.compose.foundation.layout.widthIn; import androidx.compose.runtime.Composable; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.clip; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.unit.dp; import com.github.primegraph.core.runtime.*; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Overlay, Typography

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-elements-android.yaml at ElDialog1.tree.children.1:
```yaml
id: dialogInformational
element: Dialog
props:
  open: 'true'
  kind: informational
  title: '"Heads up"'
  message: '"Your basket is kept on this device."'
```

### element SnackBar
A brief message at the bottom of the screen with an optional action; shown while open is true. Children: none. Events: dismiss `{ result }`.

#### Facts
Group: Page. Children: none.
Slots: none. Binds a value: false.
Event dismiss on web, ios, android: {"type":"object","required":["result"],"properties":{"result":{"type":"string","enum":["action","timeout","dismissed"]}}}

#### Fields
- open: boolean — Shows the snack bar while true; bind it to state and reset it on dismiss
- message: text — Message
- textStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Message text style; default: the platform text style of this part
- actionLabel? (nullable): text — Action button label; null for no action
- actionColor?: color — Action button color; default: the platform theme color of this part
- duration?: number — Display time in milliseconds; default 4000
- backgroundColor?: color — Snack bar background; default: the platform theme color of this part
- showCloseIcon?: boolean — Shows a close button; default false
- closeIcon?: { icon, size?, color? } — Icon of the close button; default: the Material `close` icon at 20 in the secondary text color
- closeButtonLabel? (nullable): text — Accessible name of the close button; null names it in the app language; default null
- elevation?: number — Elevation; default 6
- shadowColor? (nullable): color — Color of the elevation shadow; null uses the platform default
- radius?: { topLeft?, topRight?, bottomRight?, bottomLeft? } — Corner radii; default 4

##### ScreenKitTextStyle - spelled out above, at its first use.

##### ScreenKitShadow - spelled out above, at its first use.

##### ScreenKitIconStyle - spelled out above, at its first use.

##### ScreenKitIconRef - spelled out above, at its first use.

##### ScreenKitCornerRadius - spelled out above, at its first use.

#### What it compiles into
##### element.SnackBar (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun SnackBar(
    open: Boolean,
    message: String?,
    textStyle: SkTextStyle,
    actionLabel: String?,
    actionColor: Color,
    duration: Float,
    backgroundColor: Color,
    showCloseIcon: Boolean,
    closeColor: Color,
    closeIcon: SkIconStyle,
    closeButtonLabel: String?,
    elevation: Float,
    shadowColor: Color?,
    radius: SkCorners,
    onDismiss: ((JsonElement) -> Unit)? = null,
) {
```
Imports: import androidx.compose.foundation.background; import androidx.compose.foundation.clickable; import androidx.compose.foundation.layout.Arrangement; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.Row; import androidx.compose.foundation.layout.fillMaxWidth; import androidx.compose.foundation.layout.padding; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.platform.LocalConfiguration; import androidx.compose.ui.semantics.Role; import androidx.compose.ui.semantics.contentDescription; import androidx.compose.ui.semantics.semantics; import androidx.compose.ui.unit.dp; import com.github.primegraph.core.runtime.*; import kotlinx.coroutines.delay; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Fields, Icons, Overlay, Typography

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Home.tree.children.17:
```yaml
id: savedSnack
events:
  dismiss:
    assign:
      - path: showSnack
        value: 'false'
    routes: []
element: SnackBar
props:
  open: ${state.showSnack}
  message: '"Welcome back"'
  duration: '3000'
```

### element TextField
A text input; bind writes the text to a state field. Children: none. Supports `bind` to a `state` field. Events: change `{ value }`, submit `{ value }`, focus, blur, keyPress `{ key }`.

#### Facts
Group: Form. Children: none.
Slots: none. Binds a value: true.
Error look: on while `error` is true or `errorText` is a non-empty text; with `error` left out and `errorText` empty or left out the element shows no error. Set either only for an error message the contract states; never bind `errorText` to a state the contract does not state.
Event change on web, ios, android: {"type":"object","required":["value"],"properties":{"value":{"type":"string"}}}
Event submit on web, ios, android: {"type":"object","required":["value"],"properties":{"value":{"type":"string"}}}
Event focus on web, ios, android
Event blur on web, ios, android
Event keyPress on web, ios, android: {"type":"object","required":["key"],"properties":{"key":{"type":"string"}}}

#### Fields
- initialValue?: text — Text shown first when the element is not bound; absent for empty
- label? (nullable): text — Floating label; null for none
- labelStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Label text style; default: the platform text style of this part
- alignLabelWithHint?: boolean — Aligns the label with the hint in multiline inputs; default false
- hint? (nullable): text — Placeholder shown while empty; null for none
- hintStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Hint text style; default: the platform text style of this part
- textStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Input text style; default: the platform text style of this part
- textAlign?: enum start|end|left|right|center|justify — Input text alignment; default start
- minLines?: number — Minimum visible lines; default 1
- maxLines? (nullable): number — Maximum visible lines; null grows without limit; default 1
- inputDecoration?: { borderType?, decoration?, focusedBorderColor?, errorBorderColor?, focusedErrorBorderColor?, disabledBorderColor?, contentPadding?, dense? } — Box and stroke of the input; default: every field at its default
- errorStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Error text style; default: bodySmall in `${theme.colors.error}`
- leadingIcon? (nullable): { icon, size?, color? } — Icon before the text; null for none
- trailingIcon? (nullable): { icon, size?, color? } — Icon after the text; null for none
- password?: boolean — Obscures the text; default false
- passwordToggleIcon? (nullable): { icon, size?, color? } — Password only: icon that reveals the text; null for no toggle
- clearIcon? (nullable): { icon, size?, color? } — Icon that clears the text; null for none
- clearLabel? (nullable): text — Accessible name of the clear icon; null names it as MUI does in the app language; default null
- revealPasswordLabel? (nullable): text — Accessible name of the password toggle while the text is hidden; null for none; default null
- hidePasswordLabel? (nullable): text — Accessible name of the password toggle while the text is shown; null for none; default null
- autofocus?: boolean — Takes focus when the screen opens; default false
- readOnly?: boolean — Prevents editing while keeping selection; default false
- disabled?: boolean — Disables the input; default false
- disabledOpacity?: number — Opacity of the input and its label while disabled, 0 to 1; default 0.38
- interactiveSelection?: boolean — Allows selecting and copying the text; default true
- cursorColor?: color — Cursor color; default: the platform theme color of this part
- keyboardType?: enum none|text|decimal|numeric|tel|search|email|url — Soft keyboard type; default text
- capitalization?: enum none|sentences|words|characters — Automatic capitalization; default none
- submitType?: enum enter|done|go|next|previous|search|send — Action key of the soft keyboard; default done
- autofillHint?: enum off|name|honorific-prefix|given-name|additional-name|family-name|honorific-suffix|nickname|username|new-password|current-password|one-time-code|organization-title|organization|street-address|address-line1|address-line2|address-line3|address-level4|address-level3|address-level2|address-level1|country|country-name|postal-code|cc-name|cc-given-name|cc-additional-name|cc-family-name|cc-number|cc-exp|cc-exp-month|cc-exp-year|cc-csc|cc-type|transaction-currency|transaction-amount|language|bday|bday-day|bday-month|bday-year|sex|url|photo|tel|tel-country-code|tel-national|tel-area-code|tel-local|tel-extension|email|impp — Autofill hint; default none
- autocomplete? (nullable): { options?, height?, elevation?, shadowColor?, backgroundColor?, highlightColor?, optionStyle?, matchStyle? } — Suggestions shown while typing; null for none
- mask? (nullable): text — Input mask where `#` is a digit and `A` a letter, e.g. `#### #### #### ####`; null for none
- allowedCharacters? (nullable): text — Regular expression matching one allowed character, e.g. `[0-9A-Za-z]`; other characters are dropped; null allows all
- maxLength? (nullable): number — Maximum number of characters; null for no limit
- enforceMaxLength?: boolean — Stops input at maxLength instead of only reporting it; default true
- hideMaxLengthCounter?: boolean — Hides the character counter; default false
- counterStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Text style of the character counter; default: 12 pixels at line height 1.66, 0.4 pixels apart, in `${theme.colors.secondaryText}`
- changeDelay?: number — Debounce of the change event in milliseconds; 0 fires on every keystroke; default 0
- error?: boolean — Draws the element in its error state while true, for an error without a message; a non-empty `errorText` puts it in the error state too; default false
- errorText? (nullable): text — Text shown under the element; a non-empty text puts the element in its error state, an empty one or null shows none; default none

##### ScreenKitTextStyle - spelled out above, at its first use.

##### ScreenKitShadow - spelled out above, at its first use.

##### ScreenKitInputDecoration - Decoration of a text input: the box (fill, stroke, radii, shadows) plus the state colors of the stroke
- borderType: ScreenKitInputBorderTypeValue, optional - Outline draws the whole stroke, underline only the bottom line; default outline
- decoration: ScreenKitDecoration, optional - Fill, enabled stroke, corner radii and shadows of the input box; default: the platform styling of the element
- focusedBorderColor: ScreenKitColor, optional - Stroke color while focused; default: the platform theme color of this part
- errorBorderColor: ScreenKitColor, optional - Stroke color in the error state; default `${theme.colors.error}`
- focusedErrorBorderColor: ScreenKitColor, optional - Stroke color while focused in the error state; default `${theme.colors.error}`
- disabledBorderColor: ScreenKitColor, optional - Stroke color while disabled; absent uses the enabled stroke
- contentPadding: ScreenKitEdgeInsets, optional - Spacing between the stroke and the content (the text and the icons); default 16 on every side
- dense: ScreenKitBoolean, optional - Uses the compact height; default false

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

##### ScreenKitIconStyle - spelled out above, at its first use.

##### ScreenKitIconRef - spelled out above, at its first use.

##### ScreenKitAutocomplete - Autocomplete suggestions of a text field
- options: string, optional - `${...}` expression evaluating to the list of suggestion strings
- height: ScreenKitNumber, optional - Maximum height of the suggestion list; default 200
- elevation: ScreenKitNumber, optional - Suggestion list elevation; default 4
- shadowColor: ScreenKitColor, optional, nullable: true - Color of the suggestion list shadow; null uses the platform default
- backgroundColor: ScreenKitColor, optional - Suggestion list background; default: the platform theme color of this part
- highlightColor: ScreenKitColor, optional - Background of the highlighted suggestion; default: the platform theme color of this part
- optionStyle: ScreenKitTextStyle, optional - Suggestion text style; default: the platform text style of this part
- matchStyle: ScreenKitTextStyle, optional - Text style of the part of a suggestion that matches the input; default: the platform text style of this part


#### What it compiles into
##### element.TextField (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun TextField(
    initialValue: String,
    label: String?,
    labelStyle: SkTextStyle,
    alignLabelWithHint: Boolean,
    hint: String?,
    hintStyle: SkTextStyle,
    textStyle: SkTextStyle,
    textAlign: String,
    minLines: Float,
    maxLines: Float?,
    leadingIcon: SkIconStyle?,
    trailingIcon: SkIconStyle?,
    passwordToggleIcon: SkIconStyle?,
    clearIcon: SkIconStyle?,
    clearLabel: String?,
    revealPasswordLabel: String?,
    hidePasswordLabel: String?,
    decoration: SkFieldDecoration,
    password: Boolean,
    autofocus: Boolean,
    readOnly: Boolean,
    disabled: Boolean,
    disabledOpacity: Float,
    cursorColor: Color,
    keyboardType: String,
    capitalization: String,
    submitType: String,
    autofillHint: String,
    mask: String?,
    allowedCharacters: String?,
    maxLength: Float?,
    enforceMaxLength: Boolean,
    hideMaxLengthCounter: Boolean,
    changeDelay: Float,
    counterStyle: SkTextStyle?,
    counterColor: Color,
    suggestions: SkSuggestions?,
    error: Boolean,
    errorText: String?,
    errorStyle: SkTextStyle,
    value: String? = null,
    onValueChange: ((String) -> Unit)? = null,
    onChange: ((JsonElement) -> Unit)? = null,
    onSubmit: ((JsonElement) -> Unit)? = null,
    onFocus: (() -> Unit)? = null,
    onBlur: (() -> Unit)? = null,
    onKeyPress: ((JsonElement) -> Unit)? = null,
) {
```
Imports: import androidx.compose.animation.core.animateFloatAsState; import androidx.compose.animation.core.tween; import androidx.compose.foundation.background; import androidx.compose.foundation.clickable; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.Column; import androidx.compose.foundation.layout.PaddingValues; import androidx.compose.foundation.layout.Row; import androidx.compose.foundation.layout.fillMaxWidth; import androidx.compose.foundation.layout.heightIn; import androidx.compose.foundation.layout.padding; import androidx.compose.foundation.rememberScrollState; import androidx.compose.foundation.shape.RoundedCornerShape; import androidx.compose.foundation.text.BasicSecureTextField; import androidx.compose.foundation.text.BasicTextField; import androidx.compose.foundation.text.KeyboardOptions; import androidx.compose.foundation.text.input.InputTransformation; import androidx.compose.foundation.text.input.KeyboardActionHandler; import androidx.compose.foundation.text.input.OutputTransformation; import androidx.compose.foundation.text.input.TextFieldBuffer; import androidx.compose.foundation.text.input.TextFieldDecorator; import androidx.compose.foundation.text.input.TextFieldLineLimits; import androidx.compose.foundation.text.input.TextFieldState; import androidx.compose.foundation.text.input.TextObfuscationMode; import androidx.compose.foundation.text.input.delete; import androidx.compose.foundation.text.input.insert; import androidx.compose.foundation.text.input.setTextAndPlaceCursorAtEnd; import androidx.compose.foundation.verticalScroll; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.getValue; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.remember; import androidx.compose.runtime.rememberCoroutineScope; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.setValue; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.autofill.ContentType; import androidx.compose.ui.draw.alpha; import androidx.compose.ui.draw.drawBehind; import androidx.compose.ui.focus.FocusRequester; import androidx.compose.ui.focus.focusRequester; import androidx.compose.ui.focus.onFocusChanged; import androidx.compose.ui.geometry.Offset; import androidx.compose.ui.graphics.ClipOp; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.Shape; import androidx.compose.ui.graphics.SolidColor; import androidx.compose.ui.graphics.TransformOrigin; import androidx.compose.ui.graphics.drawOutline; import androidx.compose.ui.graphics.drawscope.Stroke; import androidx.compose.ui.graphics.drawscope.clipRect; import androidx.compose.ui.graphics.graphicsLayer; import androidx.compose.ui.input.key.Key; import androidx.compose.ui.input.key.KeyEvent; import androidx.compose.ui.input.key.KeyEventType; import androidx.compose.ui.input.key.key; import androidx.compose.ui.input.key.onPreviewKeyEvent; import androidx.compose.ui.input.key.type; import androidx.compose.ui.input.key.utf16CodePoint; import androidx.compose.ui.layout.layout; import androidx.compose.ui.layout.onSizeChanged; import androidx.compose.ui.platform.LocalConfiguration; import androidx.compose.ui.semantics.contentDescription; import androidx.compose.ui.semantics.contentType; import androidx.compose.ui.semantics.semantics; import androidx.compose.ui.text.AnnotatedString; import androidx.compose.ui.text.TextLayoutResult; import androidx.compose.ui.text.TextStyle; import androidx.compose.ui.text.input.ImeAction; import androidx.compose.ui.text.input.KeyboardCapitalization; import androidx.compose.ui.text.input.KeyboardType; import androidx.compose.ui.text.rememberTextMeasurer; import androidx.compose.ui.text.style.TextAlign; import androidx.compose.ui.unit.Density; import androidx.compose.ui.unit.IntOffset; import androidx.compose.ui.unit.dp; import androidx.compose.ui.unit.sp; import androidx.compose.ui.window.Popup; import androidx.compose.ui.window.PopupProperties; import com.github.primegraph.core.runtime.*; import java.util.regex.PatternSyntaxException; import kotlin.math.roundToInt; import kotlinx.coroutines.Job; import kotlinx.coroutines.delay; import kotlinx.coroutines.launch; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Fields, Typography, Icons, Errors

#### Rules the validators hold it to
The same, word for word, as under "element Calendar" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-elements-android.yaml at ElSelects2.tree.children.2.children.1:
```yaml
id: textFieldNext
element: TextField
props:
  hint: '"Second"'
```

### element DropDown
Selects one or several options from a menu; bind writes the selected value (a list when multiSelect). Children: none. Supports `bind` to a `state` field. Events: change `{ value, values }`, focus, blur.

#### Facts
Group: Form. Children: none.
Slots: none. Binds a value: true.
Error look: on while `error` is true or `errorText` is a non-empty text; with `error` left out and `errorText` empty or left out the element shows no error. Set either only for an error message the contract states; never bind `errorText` to a state the contract does not state.
Event change on web, ios, android: {"type":"object","required":["value","values"],"properties":{"value":{"description":"The value of the option just selected or, when multiSelect is true, just toggled","type":"string"},"values":{"description":"Every selected option value, in option order; the one value without multiSelect","type":"array","items":{"type":"string"}}}}
Event focus on web, ios, android
Event blur on web, ios, android

#### Fields
- items: kind: options|source — The options listed, static or read from an expression
- initialValue?: text — Value selected first when the element is not bound; must match an option; absent shows the hint
- hint? (nullable): text — Text shown while nothing is selected; null for none
- hintStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Hint text style; default: the platform text style of this part
- textStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Selected value and option text style; default: the platform text style of this part
- searchable?: boolean — Adds a search field to the menu; default false
- searchHint? (nullable): text — Searchable only: search field placeholder; null for none
- searchStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Searchable only: search text style; default: the platform text style of this part
- multiSelect?: boolean — Allows selecting several options; default false
- disabled?: boolean — Disables the dropdown; default false
- disabledOpacity?: number — Opacity of the closed box while disabled, 0 to 1; default 0.38
- decoration?: { shape?, fills?, fillStyle?, strokes?, strokeStyle?, radius?, cornerSmoothing?, effects?, effectStyle? } — Paints, stroke and corner radii of the closed dropdown; default a field-coloured box with an alternate-coloured stroke and medium corners
- contentPadding?: { top?, right?, bottom?, left? } — Spacing inside the closed dropdown; default 12 on every side
- hideUnderline?: boolean — Hides the platform underline; default true
- icon?: { icon, size?, color? } — Dropdown arrow icon; default: the platform icon of this part
- openLabel? (nullable): text — Accessible name of the arrow while the menu is closed; null names it as MUI does in the app language; default null
- closeLabel? (nullable): text — Accessible name of the arrow while the menu is open; null names it as MUI does in the app language; default null
- menuElevation?: number — Menu elevation; default 2
- menuShadowColor? (nullable): color — Color of the shadow of the open menu; null uses the platform default
- menuRadius?: { topLeft?, topRight?, bottomRight?, bottomLeft? } — Corner radii of the open menu; default 4
- selectedOptionColor?: color — Background of a selected option in the open menu; default: the theme primary color at 8% opacity
- underlineColor?: color — Underline of the closed box while hideUnderline is false and the field is valid; default `rgba(0, 0, 0, 0.42)`
- searchBorderColor?: color — Outline of the search field of a searchable menu; default `rgba(0, 0, 0, 0.23)`
- chipDecoration?: { shape?, fills?, fillStyle?, strokes?, strokeStyle?, radius?, cornerSmoothing?, effects?, effectStyle? } — Fill, border and corner radii of the chip of a selected value under multiSelect; default a `rgba(0, 0, 0, 0.08)` fill rounded by 16
- chipTextStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Text style of the chip of a selected value under multiSelect; default: textStyle at 13 pixels
- menuColor? (nullable): color — Menu background; null uses the decoration fill
- menuMaxHeight? (nullable): number — Maximum menu height; null for the platform default
- fixPosition?: boolean — Opens the menu below the dropdown instead of over it; default false
- error?: boolean — Draws the element in its error state while true, for an error without a message; a non-empty `errorText` puts it in the error state too; default false
- errorText? (nullable): text — Text shown under the element; a non-empty text puts the element in its error state, an empty one or null shows none; default none
- errorStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Style of the error text; default: 12 pixels at line height 1.66 in `${theme.colors.error}`

##### ScreenKitStaticOptionItems - Static options, in the order they are shown
- kind: one of "options", required - Option items kind
- options: ScreenKitOptionsList, required - The options, in display order; at least one, no two with the same value

##### ScreenKitOption - One selectable option of a form element
- value: ScreenKitText, required - Option value, the string written to the bound field and sent in events
- label: ScreenKitText, optional, nullable: true - Displayed label; null displays the value
- icon: ScreenKitIconRef, optional, nullable: true - Icon shown with the option, used by chips; null for none

##### ScreenKitIconRef - spelled out above, at its first use.

##### ScreenKitSourceOptionItems - Options read at runtime from an expression
- kind: one of "source", required - Option items kind
- expression: string, required - `${...}` expression evaluating to a list of option objects `{ value, label?, icon? }`; a wheel draws no icon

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

##### ScreenKitIconStyle - spelled out above, at its first use.

#### What it compiles into
##### element.DropDown (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun DropDown(
    error: Boolean,
    errorText: String?,
    errorStyle: SkTextStyle?,
    errorColor: Color,
    options: List<SkOption>,
    initialValue: Any?,
    hint: String?,
    hintStyle: SkTextStyle,
    textStyle: SkTextStyle,
    searchable: Boolean,
    searchHint: String?,
    searchStyle: SkTextStyle,
    multiSelect: Boolean,
    disabled: Boolean,
    disabledOpacity: Float,
    openLabel: String?,
    closeLabel: String?,
    contentPadding: SkInsets,
    hideUnderline: Boolean,
    icon: SkIconStyle?,
    menuElevation: Float,
    menuShadowColor: Color?,
    menuColor: Color?,
    menuFill: List<SkPaint>,
    menuMaxHeight: Float?,
    fixPosition: Boolean,
    selectedTint: Color,
    menuRadius: SkCorners,
    selectedOptionColor: Color?,
    underlineColor: Color,
    searchBorderColor: Color,
    chipDecoration: SkDecoration,
    chipTextStyle: SkTextStyle?,
    value: String? = null,
    onValueChange: ((String) -> Unit)? = null,
    values: List<String>? = null,
    onValuesChange: ((List<String>) -> Unit)? = null,
    onChange: ((JsonElement) -> Unit)? = null,
    onFocus: (() -> Unit)? = null,
    onBlur: (() -> Unit)? = null,
) {
```
Imports: import androidx.compose.foundation.background; import androidx.compose.foundation.border; import androidx.compose.foundation.clickable; import androidx.compose.foundation.focusable; import androidx.compose.foundation.layout.Arrangement; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.Column; import androidx.compose.foundation.layout.ExperimentalLayoutApi; import androidx.compose.foundation.layout.FlowRow; import androidx.compose.foundation.layout.Row; import androidx.compose.foundation.layout.fillMaxWidth; import androidx.compose.foundation.layout.height; import androidx.compose.foundation.layout.heightIn; import androidx.compose.foundation.layout.padding; import androidx.compose.foundation.layout.width; import androidx.compose.foundation.rememberScrollState; import androidx.compose.foundation.shape.RoundedCornerShape; import androidx.compose.foundation.text.BasicTextField; import androidx.compose.foundation.text.input.TextFieldDecorator; import androidx.compose.foundation.text.input.TextFieldLineLimits; import androidx.compose.foundation.text.input.TextFieldState; import androidx.compose.foundation.verticalScroll; import androidx.compose.runtime.Composable; import androidx.compose.runtime.getValue; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.remember; import androidx.compose.runtime.setValue; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.alpha; import androidx.compose.ui.draw.drawBehind; import androidx.compose.ui.focus.FocusRequester; import androidx.compose.ui.focus.focusRequester; import androidx.compose.ui.focus.onFocusChanged; import androidx.compose.ui.geometry.Offset; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.layout.onSizeChanged; import androidx.compose.ui.platform.LocalConfiguration; import androidx.compose.ui.platform.LocalDensity; import androidx.compose.ui.platform.LocalFocusManager; import androidx.compose.ui.semantics.contentDescription; import androidx.compose.ui.semantics.semantics; import androidx.compose.ui.unit.Dp; import androidx.compose.ui.unit.IntOffset; import androidx.compose.ui.unit.IntSize; import androidx.compose.ui.unit.dp; import androidx.compose.ui.window.Popup; import androidx.compose.ui.window.PopupProperties; import com.github.primegraph.core.runtime.*; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Fields, Typography, Icons, Errors

#### Rules the validators hold it to
- Refused with "TextField writes a string; state.age is integer": `bind` names one of the state fields the element data lists, of the type the element writes; a Calendar in range selection binds an object `{ start, end }` of two strings.
- Refused with "Option values repeat: red": `items` lists at least one option, each with a distinct `value`, or is a `${…}` source.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Home.tree.children.4:
```yaml
id: category
bind: category
element: DropDown
props:
  items:
    kind: options
    options:
      - value: '"all"'
        label: '"All"'
      - value: '"kitchen"'
        label: '"Kitchen"'
      - value: '"garden"'
        label: '"Garden"'
```

### element LanguageSelector
Selects one language from a menu, each shown by its flag and its name; bind writes the selected BCP 47 language tag. It changes no locale itself. Children: none. Supports `bind` to a `state` field. Events: change `{ value }`.

#### Facts
Group: Form. Children: none.
Slots: none. Binds a value: true.
Event change on web, ios, android: {"type":"object","required":["value"],"properties":{"value":{"description":"The BCP 47 language tag of the selected option","type":"string"}}}

#### Fields
- items: kind: options|source — The languages listed, each option value a BCP 47 language tag such as `"en"` or `"pt-BR"`; an option without a label shows the name the platform gives the language
- initialValue?: text — Language tag selected first when the element is not bound; must match an option; absent shows the hint
- hint? (nullable): text — Text shown while nothing is selected; null for none
- hintStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Hint text style; default the platform text style of this part
- textStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Selected language and option text style; default the platform text style of this part
- displayLocale? (nullable): text — BCP 47 language tag the language names are written in; null writes each language in its own
- hideFlags?: boolean — Hides the flags, leaving the names; default false
- flagSize?: number — Size of a flag in logical pixels; default 24
- flagTextGap?: number — Space between a flag and its name in logical pixels; default 8
- disabled?: boolean — Disables the selector; default false
- disabledOpacity?: number — Opacity of the closed box while disabled, 0 to 1; default 0.38
- decoration?: { shape?, fills?, fillStyle?, strokes?, strokeStyle?, radius?, cornerSmoothing?, effects?, effectStyle? } — Paints, stroke and corner radii of the closed selector; default a field-coloured box with an alternate-coloured stroke and medium corners
- contentPadding?: { top?, right?, bottom?, left? } — Spacing inside the closed selector; default 12 on every side
- icon?: { icon, size?, color? } — Dropdown arrow icon; default the platform icon of this part
- openLabel? (nullable): text — Accessible name of the arrow while the menu is closed; null names it as MUI does in the app language; default null
- closeLabel? (nullable): text — Accessible name of the arrow while the menu is open; null names it as MUI does in the app language; default null
- menuElevation?: number — Menu elevation; default 2
- menuShadowColor? (nullable): color — Color of the shadow of the open menu; null uses the platform default
- menuRadius?: { topLeft?, topRight?, bottomRight?, bottomLeft? } — Corner radii of the open menu; default 4
- selectedOptionColor?: color — Background of a selected option in the open menu; default: the theme primary color at 8% opacity
- menuColor? (nullable): color — Menu background; null uses the decoration fill
- menuMaxHeight? (nullable): number — Maximum menu height; null for the platform default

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

##### ScreenKitIconStyle - spelled out above, at its first use.

#### What it compiles into
##### element.LanguageSelector (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun LanguageSelector(
    options: List<SkLanguageOption>,
    initialValue: Any?,
    hint: String?,
    hintStyle: SkTextStyle,
    textStyle: SkTextStyle,
    displayLocale: String?,
    hideFlags: Boolean,
    flagSize: Float,
    flagTextGap: Float,
    disabled: Boolean,
    disabledOpacity: Float,
    openLabel: String?,
    closeLabel: String?,
    contentPadding: SkInsets,
    icon: SkIconStyle?,
    menuElevation: Float,
    menuShadowColor: Color?,
    menuColor: Color?,
    menuFill: List<SkPaint>,
    menuMaxHeight: Float?,
    selectedTint: Color,
    menuRadius: SkCorners,
    selectedOptionColor: Color?,
    value: String? = null,
    onValueChange: ((String) -> Unit)? = null,
    onChange: ((JsonElement) -> Unit)? = null,
) {
```
Imports: import android.icu.util.ULocale; import androidx.compose.foundation.background; import androidx.compose.foundation.clickable; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.Column; import androidx.compose.foundation.layout.Row; import androidx.compose.foundation.layout.Spacer; import androidx.compose.foundation.layout.fillMaxWidth; import androidx.compose.foundation.layout.heightIn; import androidx.compose.foundation.layout.padding; import androidx.compose.foundation.layout.size; import androidx.compose.foundation.layout.width; import androidx.compose.foundation.layout.wrapContentSize; import androidx.compose.foundation.rememberScrollState; import androidx.compose.foundation.shape.RoundedCornerShape; import androidx.compose.foundation.text.BasicText; import androidx.compose.foundation.verticalScroll; import androidx.compose.runtime.Composable; import androidx.compose.runtime.getValue; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.remember; import androidx.compose.runtime.setValue; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.alpha; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.layout.onSizeChanged; import androidx.compose.ui.platform.LocalConfiguration; import androidx.compose.ui.platform.LocalDensity; import androidx.compose.ui.semantics.contentDescription; import androidx.compose.ui.semantics.semantics; import androidx.compose.ui.text.TextStyle; import androidx.compose.ui.unit.Dp; import androidx.compose.ui.unit.IntOffset; import androidx.compose.ui.unit.IntSize; import androidx.compose.ui.unit.dp; import androidx.compose.ui.window.Popup; import androidx.compose.ui.window.PopupProperties; import com.github.primegraph.core.runtime.*; import java.util.Locale; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Fields, Typography, Icons

#### Rules the validators hold it to
The same, word for word, as under "element DropDown" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-elements-android.yaml at ElLanguages1.tree.children.0.children.1:
```yaml
id: languageDefault
element: LanguageSelector
props:
  items:
    kind: options
    options:
      - value: '"en"'
      - value: '"de"'
      - value: '"fr"'
  initialValue: '"en"'
```

### element RadioButton
Selects one option from a list of radio buttons; bind writes the selected value. Children: none. Supports `bind` to a `state` field. Events: change `{ value }`.

#### Facts
Group: Form. Children: none.
Slots: none. Binds a value: true.
Error look: on while `error` is true or `errorText` is a non-empty text; with `error` left out and `errorText` empty or left out the element shows no error. Set either only for an error message the contract states; never bind `errorText` to a state the contract does not state.
Event change on web, ios, android: {"type":"object","required":["value"],"properties":{"value":{"type":"string"}}}

#### Fields
- items: kind: options|source — The options listed, static or read from an expression
- initialValue?: text — Value selected first when the element is not bound; absent selects nothing
- textStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Option text style; default: the platform text style of this part
- selectedTextStyle? (nullable): { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Text style of the selected option; null uses textStyle
- optionHeight?: number — Height of each option row; default 25
- axis?: enum horizontal|vertical — Layout axis of the options; default vertical
- alignment?: enum start|end|center|spaceBetween|spaceAround|spaceEvenly — Placement of the options along the axis; the space values apply to the horizontal axis only; default start
- radioPosition?: enum left|right — Side of the label the radio sits on; default left
- selectedColor?: color — Radio color when selected; default: the platform theme color of this part
- unselectedColor?: color — Radio color when not selected; default: the platform theme color of this part
- radioSize?: number — Side of each radio in logical pixels; default 20
- radioBorderWidth? (nullable): number — Stroke width of the radio ring; null strokes a twelfth of radioSize; default null
- disabled?: boolean — Disables the radio buttons; default false
- disabledOpacity?: number — Opacity of the options while disabled, 0 to 1; default 0.5
- error?: boolean — Draws the element in its error state while true, for an error without a message; a non-empty `errorText` puts it in the error state too; default false
- errorText? (nullable): text — Text shown under the element; a non-empty text puts the element in its error state, an empty one or null shows none; default none
- errorStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Style of the error text; default: 12 pixels at line height 1.66 in `${theme.colors.error}`

##### ScreenKitStaticOptionItems - spelled out above, at its first use.

##### ScreenKitOption - spelled out above, at its first use.

##### ScreenKitIconRef - spelled out above, at its first use.

##### ScreenKitSourceOptionItems - spelled out above, at its first use.

##### ScreenKitTextStyle - spelled out above, at its first use.

##### ScreenKitShadow - spelled out above, at its first use.

#### What it compiles into
##### element.RadioButton (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun RadioButton(
    error: Boolean,
    errorText: String?,
    errorStyle: SkTextStyle?,
    errorColor: Color,
    options: List<SkOption>,
    initialValue: String?,
    textStyle: SkTextStyle,
    selectedTextStyle: SkTextStyle?,
    optionHeight: Float,
    axis: String,
    alignment: String,
    radioPosition: String,
    selectedColor: Color,
    unselectedColor: Color,
    radioSize: Float,
    radioBorderWidth: Float?,
    disabled: Boolean,
    disabledOpacity: Float,
    value: String? = null,
    onValueChange: ((String) -> Unit)? = null,
    onChange: ((JsonElement) -> Unit)? = null,
) {
```
Imports: import androidx.compose.foundation.Canvas; import androidx.compose.foundation.layout.Arrangement; import androidx.compose.foundation.layout.Column; import androidx.compose.foundation.layout.ExperimentalLayoutApi; import androidx.compose.foundation.layout.FlowRow; import androidx.compose.foundation.layout.Row; import androidx.compose.foundation.layout.height; import androidx.compose.foundation.layout.padding; import androidx.compose.foundation.layout.size; import androidx.compose.foundation.selection.selectable; import androidx.compose.foundation.selection.selectableGroup; import androidx.compose.runtime.Composable; import androidx.compose.runtime.getValue; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.remember; import androidx.compose.runtime.setValue; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.alpha; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.drawscope.Stroke; import androidx.compose.ui.semantics.Role; import androidx.compose.ui.unit.dp; import com.github.primegraph.core.runtime.*; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Fields, Typography, Errors

#### Rules the validators hold it to
The same, word for word, as under "element DropDown" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.3.children.1:
```yaml
id: formPlan
bind: plan
element: RadioButton
props:
  items:
    kind: options
    options:
      - value: '"monthly"'
        label: '"Monthly"'
      - value: '"yearly"'
        label: '"Yearly"'
  axis: '"horizontal"'
```

### element Checkbox
A single checkbox; bind writes the boolean value. Children: none. Supports `bind` to a `state` field. Events: change `{ value }`.

#### Facts
Group: Form. Children: none.
Slots: none. Binds a value: true.
Event change on web, ios, android: {"type":"object","required":["value"],"properties":{"value":{"type":"boolean"}}}

#### Fields
- initialValue?: boolean — Value when the element is not bound; absent is false
- checkedColor?: color — Fill when checked; default: the platform theme color of this part
- uncheckedColor?: color — Border when unchecked; default: the platform theme color of this part
- checkColor?: color — Check mark color; default: the platform theme color of this part
- size?: number — Side of the check box in logical pixels; default 18
- radius?: { topLeft?, topRight?, bottomRight?, bottomLeft? } — Corner radii of the box; default 0
- circular?: boolean — Draws a round check box; default false
- borderWidth?: number — Stroke width of the box; default 2
- disabled?: boolean — Disables the checkbox; default false
- disabledOpacity?: number — Opacity of the check box while disabled, 0 to 1; default 0.5
- disabledCheckColor? (nullable): color — Check mark color while disabled; null uses checkColor

##### ScreenKitCornerRadius - spelled out above, at its first use.

#### What it compiles into
##### element.Checkbox (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun Checkbox(
    initialValue: Boolean,
    checkedColor: Color,
    uncheckedColor: Color,
    checkColor: Color,
    disabledCheckColor: Color?,
    size: Float,
    radius: SkCorners,
    circular: Boolean,
    borderWidth: Float,
    disabled: Boolean,
    disabledOpacity: Float,
    value: Boolean? = null,
    onValueChange: ((Boolean) -> Unit)? = null,
    onChange: ((JsonElement) -> Unit)? = null,
) {
```
Imports: import androidx.compose.foundation.shape.CircleShape; import androidx.compose.runtime.Composable; import androidx.compose.runtime.getValue; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.remember; import androidx.compose.runtime.setValue; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.unit.dp; import com.github.primegraph.core.runtime.*; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Fields

#### Rules the validators hold it to
The same, word for word, as under "element Calendar" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.3.children.2:
```yaml
id: formAgree
bind: agreed
element: Checkbox
props:
  checkedColor: ${theme.colors.primary}
```

### element CheckboxListTile
A checkbox with a title and a subtitle; bind writes the boolean value. Children: none. Supports `bind` to a `state` field. Events: change `{ value }`.

#### Facts
Group: Form. Children: none.
Slots: none. Binds a value: true.
Event change on web, ios, android: {"type":"object","required":["value"],"properties":{"value":{"type":"boolean"}}}

#### Fields
- initialValue?: boolean — Value when the element is not bound; absent is false
- title: text — Title text
- subtitle? (nullable): text — Subtitle text; null for none
- titleStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Title text style; default: the platform text style of this part
- subtitleStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Subtitle text style; default: the platform text style of this part
- controlPosition?: enum left|right — Side the checkbox sits on; default right
- checkedColor?: color — Fill when checked; default: the platform theme color of this part
- uncheckedColor?: color — Border when unchecked; default: the platform theme color of this part
- checkColor?: color — Check mark color; default: the platform theme color of this part
- checkboxSize?: number — Side of the check box in logical pixels; default 18
- checkboxRadius?: { topLeft?, topRight?, bottomRight?, bottomLeft? } — Corner radii of the check box; default 0
- checkboxBorderWidth?: number — Stroke width of the check box; default 2
- tileColor? (nullable): color — Tile background; null is transparent
- dense?: boolean — Uses the compact height; default false
- contentPadding?: { top?, right?, bottom?, left? } — Spacing around the tile content; default 0 on every side
- disabled?: boolean — Disables the tile; default false
- disabledOpacity?: number — Opacity of the tile while disabled, 0 to 1; default 0.5

##### ScreenKitTextStyle - spelled out above, at its first use.

##### ScreenKitShadow - spelled out above, at its first use.

##### ScreenKitCornerRadius - spelled out above, at its first use.

##### ScreenKitEdgeInsets - spelled out above, at its first use.

#### What it compiles into
##### element.CheckboxListTile (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun CheckboxListTile(
    initialValue: Boolean,
    title: String?,
    subtitle: String?,
    titleStyle: SkTextStyle,
    subtitleStyle: SkTextStyle,
    controlPosition: String,
    checkedColor: Color,
    uncheckedColor: Color,
    checkColor: Color,
    checkboxSize: Float,
    checkboxRadius: SkCorners,
    checkboxBorderWidth: Float,
    tileColor: Color?,
    dense: Boolean,
    contentPadding: SkInsets,
    disabled: Boolean,
    disabledOpacity: Float,
    value: Boolean? = null,
    onValueChange: ((Boolean) -> Unit)? = null,
    onChange: ((JsonElement) -> Unit)? = null,
) {
```
Imports: import androidx.compose.foundation.background; import androidx.compose.foundation.layout.defaultMinSize; import androidx.compose.foundation.layout.padding; import androidx.compose.runtime.Composable; import androidx.compose.runtime.getValue; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.remember; import androidx.compose.runtime.setValue; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.alpha; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.unit.dp; import com.github.primegraph.core.runtime.*; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Fields, Typography

#### Rules the validators hold it to
The same, word for word, as under "element Calendar" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.3.children.3:
```yaml
id: formExpress
bind: express
element: CheckboxListTile
props:
  title: '"Express delivery"'
  subtitle: '"Arrives tomorrow"'
```

### element CheckboxGroup
Selects several options from a list of checkboxes; bind writes the list of selected values. Children: none. Supports `bind` to a `state` field. Events: change `{ value }`.

#### Facts
Group: Form. Children: none.
Slots: none. Binds a value: true.
Error look: on while `error` is true or `errorText` is a non-empty text; with `error` left out and `errorText` empty or left out the element shows no error. Set either only for an error message the contract states; never bind `errorText` to a state the contract does not state.
Event change on web, ios, android: {"type":"object","required":["value"],"properties":{"value":{"type":"array","items":{"type":"string"}}}}

#### Fields
- items: kind: options|source — The options listed, static or read from an expression
- initialValue?: string — `${...}` expression evaluating to the list of values selected first when the element is not bound; absent selects nothing
- textStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Option text style; default: the platform text style of this part
- itemPadding?: { top?, right?, bottom?, left? } — Spacing around each option; default 0 on every side
- activeColor?: color — Fill of a checked box; default: the platform theme color of this part
- checkColor?: color — Check mark color; default: the platform theme color of this part
- checkBorderColor?: color — Border of an unchecked box; default: the platform theme color of this part
- radius?: { topLeft?, topRight?, bottomRight?, bottomLeft? } — Corner radii of each box; default 0
- checkboxSize?: number — Side of the check box in logical pixels; default 18
- checkboxBorderWidth?: number — Stroke width of each check box; default 2
- disabled?: boolean — Disables the group; default false
- disabledOpacity?: number — Opacity of the check boxes while disabled, 0 to 1; default 0.5
- error?: boolean — Draws the element in its error state while true, for an error without a message; a non-empty `errorText` puts it in the error state too; default false
- errorText? (nullable): text — Text shown under the element; a non-empty text puts the element in its error state, an empty one or null shows none; default none
- errorStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Style of the error text; default: 12 pixels at line height 1.66 in `${theme.colors.error}`

##### ScreenKitStaticOptionItems - spelled out above, at its first use.

##### ScreenKitOption - spelled out above, at its first use.

##### ScreenKitIconRef - spelled out above, at its first use.

##### ScreenKitSourceOptionItems - spelled out above, at its first use.

##### ScreenKitTextStyle - spelled out above, at its first use.

##### ScreenKitShadow - spelled out above, at its first use.

##### ScreenKitEdgeInsets - spelled out above, at its first use.

##### ScreenKitCornerRadius - spelled out above, at its first use.

#### What it compiles into
##### element.CheckboxGroup (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun CheckboxGroup(
    error: Boolean,
    errorText: String?,
    errorStyle: SkTextStyle?,
    errorColor: Color,
    options: List<SkOption>,
    initialValue: List<String>,
    textStyle: SkTextStyle,
    itemPadding: SkInsets,
    activeColor: Color,
    checkColor: Color,
    checkBorderColor: Color,
    radius: SkCorners,
    checkboxSize: Float,
    checkboxBorderWidth: Float,
    disabled: Boolean,
    disabledOpacity: Float,
    value: List<String>? = null,
    onValueChange: ((List<String>) -> Unit)? = null,
    onChange: ((JsonElement) -> Unit)? = null,
) {
```
Imports: import androidx.compose.foundation.layout.Arrangement; import androidx.compose.foundation.layout.Column; import androidx.compose.foundation.layout.Row; import androidx.compose.foundation.layout.padding; import androidx.compose.runtime.Composable; import androidx.compose.runtime.getValue; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.remember; import androidx.compose.runtime.setValue; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.unit.dp; import com.github.primegraph.core.runtime.*; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Fields, Typography, Icons, Errors

#### Rules the validators hold it to
The same, word for word, as under "element DropDown" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.3.children.4:
```yaml
id: formFlavours
bind: flavours
element: CheckboxGroup
props:
  items:
    kind: options
    options:
      - value: '"mint"'
        label: '"Mint"'
      - value: '"lemon"'
        label: '"Lemon"'
      - value: '"berry"'
        label: '"Berry"'
```

### element Switch
An on/off switch; bind writes the boolean value. Children: none. Supports `bind` to a `state` field. Events: change `{ value }`.

#### Facts
Group: Form. Children: none.
Slots: none. Binds a value: true.
Event change on web, ios, android: {"type":"object","required":["value"],"properties":{"value":{"type":"boolean"}}}

#### Fields
- initialValue?: boolean — Value when the element is not bound; absent is false
- activeColor?: color — Thumb color when on; default: the platform theme color of this part
- activeTrackColor?: color — Track color when on; default: the platform theme color of this part
- inactiveThumbColor?: color — Thumb color when off; default: the platform theme color of this part
- inactiveTrackColor?: color — Track color when off; default: the platform theme color of this part
- trackWidth?: number — Width of the track in logical pixels; default 34
- trackHeight?: number — Height of the track in logical pixels, rounded by half of it; default 14
- thumbSize?: number — Side of the thumb in logical pixels; default 20
- disabled?: boolean — Disables the switch; default false
- disabledOpacity?: number — Opacity of the switch while disabled with no disabled color set, 0 to 1; default 0.5
- disabledActiveColor? (nullable): color — Thumb color when on and disabled; null dims activeColor
- disabledActiveTrackColor? (nullable): color — Track color when on and disabled; null dims activeTrackColor
- disabledInactiveThumbColor? (nullable): color — Thumb color when off and disabled; null dims inactiveThumbColor
- disabledInactiveTrackColor? (nullable): color — Track color when off and disabled; null dims inactiveTrackColor


#### What it compiles into
##### element.Switch (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun Switch(
    initialValue: Boolean,
    colors: SkSwitchColors,
    disabledActiveColor: Color?,
    disabledActiveTrackColor: Color?,
    disabledInactiveThumbColor: Color?,
    disabledInactiveTrackColor: Color?,
    size: SkSwitchSize,
    disabled: Boolean,
    disabledOpacity: Float,
    value: Boolean? = null,
    onValueChange: ((Boolean) -> Unit)? = null,
    onChange: ((JsonElement) -> Unit)? = null,
) {
```
Imports: import androidx.compose.runtime.Composable; import androidx.compose.runtime.getValue; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.remember; import androidx.compose.runtime.setValue; import androidx.compose.ui.Modifier; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.unit.dp; import com.github.primegraph.core.runtime.*; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Fields

#### Rules the validators hold it to
The same, word for word, as under "element Calendar" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Settings.tree.children.1:
```yaml
id: settingsNews
element: Switch
props:
  initialValue: 'false'
```

### element SwitchListTile
A switch with a title and a subtitle; bind writes the boolean value. Children: none. Supports `bind` to a `state` field. Events: change `{ value }`.

#### Facts
Group: Form. Children: none.
Slots: none. Binds a value: true.
Event change on web, ios, android: {"type":"object","required":["value"],"properties":{"value":{"type":"boolean"}}}

#### Fields
- initialValue?: boolean — Value when the element is not bound; default false
- title: text — Title text
- subtitle? (nullable): text — Subtitle text; null for none
- titleStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Title text style; default: the platform text style of this part
- subtitleStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Subtitle text style; default: the platform text style of this part
- controlPosition?: enum left|right — Side the switch sits on; default right
- activeColor?: color — Thumb color when on; default: the platform theme color of this part
- activeTrackColor?: color — Track color when on; default: the platform theme color of this part
- inactiveThumbColor?: color — Thumb color when off; default: the platform theme color of this part
- inactiveTrackColor?: color — Track color when off; default: the platform theme color of this part
- trackWidth?: number — Width of the track in logical pixels; default 34
- trackHeight?: number — Height of the track in logical pixels, rounded by half of it; default 14
- thumbSize?: number — Side of the thumb in logical pixels; default 20
- tileColor? (nullable): color — Tile background; null is transparent
- dense?: boolean — Uses the compact height; default false
- contentPadding?: { top?, right?, bottom?, left? } — Spacing around the tile content; default 0 on every side
- disabled?: boolean — Disables the tile; default false
- disabledOpacity?: number — Opacity of the tile while disabled, 0 to 1; default 0.5

##### ScreenKitTextStyle - spelled out above, at its first use.

##### ScreenKitShadow - spelled out above, at its first use.

##### ScreenKitEdgeInsets - spelled out above, at its first use.

#### What it compiles into
##### element.SwitchListTile (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun SwitchListTile(
    initialValue: Boolean,
    title: String?,
    subtitle: String?,
    titleStyle: SkTextStyle,
    subtitleStyle: SkTextStyle,
    controlPosition: String,
    colors: SkSwitchColors,
    size: SkSwitchSize,
    tileColor: Color?,
    dense: Boolean,
    contentPadding: SkInsets,
    disabled: Boolean,
    disabledOpacity: Float,
    value: Boolean? = null,
    onValueChange: ((Boolean) -> Unit)? = null,
    onChange: ((JsonElement) -> Unit)? = null,
) {
```
Imports: import androidx.compose.foundation.background; import androidx.compose.foundation.layout.defaultMinSize; import androidx.compose.foundation.layout.padding; import androidx.compose.runtime.Composable; import androidx.compose.runtime.getValue; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.remember; import androidx.compose.runtime.setValue; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.alpha; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.unit.dp; import com.github.primegraph.core.runtime.*; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Fields, Typography

#### Rules the validators hold it to
The same, word for word, as under "element Calendar" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.3.children.5:
```yaml
id: formNewsletter
bind: newsletter
element: SwitchListTile
props:
  title: '"Newsletter"'
  subtitle: '"One email a week"'
```

### element ChoiceChips
Selects one or several options shown as chips; bind writes the selected value (a list when multiSelect). Children: none. Supports `bind` to a `state` field. Events: change `{ value, values }`.

#### Facts
Group: Form. Children: none.
Slots: none. Binds a value: true.
Error look: on while `error` is true or `errorText` is a non-empty text; with `error` left out and `errorText` empty or left out the element shows no error. Set either only for an error message the contract states; never bind `errorText` to a state the contract does not state.
Event change on web, ios, android: {"type":"object","required":["value","values"],"properties":{"value":{"description":"The value of the option just selected or, when multiSelect is true, just toggled","type":"string"},"values":{"description":"Every selected option value, in option order; the one value without multiSelect","type":"array","items":{"type":"string"}}}}

#### Fields
- items: kind: options|source — The options listed, static or read from an expression
- initialValue?: text — Value selected first when the element is not bound, or with multiSelect a `${...}` expression evaluating to a list; absent selects nothing
- multiSelect?: boolean — Allows selecting several chips; default false
- disabled?: boolean — Disables the chips; default false
- disabledOpacity?: number — Opacity of the chips while disabled, 0 to 1; default 0.38
- chipSpacing?: number — Horizontal gap between chips; default 8
- rowSpacing?: number — Vertical gap between rows of chips; default 8
- alignment?: enum start|end|center|spaceBetween|spaceAround|spaceEvenly — Placement of the chips within a row; default start
- selectedStyle?: { color?, iconColor?, iconSize?, elevation?, border?, labelPadding?, textStyle? } — Styling of selected chips; default: every field at its default
- unselectedStyle?: { color?, iconColor?, iconSize?, elevation?, border?, labelPadding?, textStyle? } — Styling of unselected chips; default: every field at its default
- shadowColor? (nullable): color — Color of the shadow a chip style with an elevation casts; null uses the platform default
- error?: boolean — Draws the element in its error state while true, for an error without a message; a non-empty `errorText` puts it in the error state too; default false
- errorText? (nullable): text — Text shown under the element; a non-empty text puts the element in its error state, an empty one or null shows none; default none
- errorStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Style of the error text; default: 12 pixels at line height 1.66 in `${theme.colors.error}`

##### ScreenKitStaticOptionItems - spelled out above, at its first use.

##### ScreenKitOption - spelled out above, at its first use.

##### ScreenKitIconRef - spelled out above, at its first use.

##### ScreenKitSourceOptionItems - spelled out above, at its first use.

##### ScreenKitChipStyle - Styling of a chip in one selection state
- color: ScreenKitColor, optional - Chip background; default: the platform theme color of this part
- iconColor: ScreenKitColor, optional - Icon color; default: the platform theme color of this part
- iconSize: ScreenKitNumber, optional - Icon size; default 18
- elevation: ScreenKitNumber, optional - Elevation; default 0
- border: ScreenKitBorder, optional - Stroke and corner radii; default: every field at its default
- labelPadding: ScreenKitEdgeInsets, optional - Spacing around the label; default 0 on every side
- textStyle: ScreenKitTextStyle, optional - Label text style; default: the platform text style of this part

##### ScreenKitBorder - spelled out above, at its first use.

##### ScreenKitCornerRadius - spelled out above, at its first use.

##### ScreenKitEdgeInsets - spelled out above, at its first use.

##### ScreenKitTextStyle - spelled out above, at its first use.

##### ScreenKitShadow - spelled out above, at its first use.

#### What it compiles into
##### element.ChoiceChips (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun ChoiceChips(
    error: Boolean,
    errorText: String?,
    errorStyle: SkTextStyle?,
    errorColor: Color,
    options: List<SkOption>,
    initialValue: Any?,
    multiSelect: Boolean,
    disabled: Boolean,
    disabledOpacity: Float,
    chipSpacing: Float,
    rowSpacing: Float,
    alignment: String,
    selectedStyle: SkChipLook,
    unselectedStyle: SkChipLook,
    shadowColor: Color?,
    value: String? = null,
    onValueChange: ((String) -> Unit)? = null,
    values: List<String>? = null,
    onValuesChange: ((List<String>) -> Unit)? = null,
    onChange: ((JsonElement) -> Unit)? = null,
) {
```
Imports: import androidx.compose.foundation.background; import androidx.compose.foundation.border; import androidx.compose.foundation.layout.Arrangement; import androidx.compose.foundation.layout.Column; import androidx.compose.foundation.layout.ExperimentalLayoutApi; import androidx.compose.foundation.layout.FlowRow; import androidx.compose.foundation.layout.Row; import androidx.compose.foundation.layout.defaultMinSize; import androidx.compose.foundation.layout.padding; import androidx.compose.foundation.selection.toggleable; import androidx.compose.foundation.shape.RoundedCornerShape; import androidx.compose.runtime.Composable; import androidx.compose.runtime.getValue; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.remember; import androidx.compose.runtime.setValue; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.draw.alpha; import androidx.compose.ui.draw.clip; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.semantics.Role; import androidx.compose.ui.unit.dp; import com.github.primegraph.core.runtime.*; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Fields, Typography, Icons, Errors

#### Rules the validators hold it to
The same, word for word, as under "element DropDown" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Gallery.tree.slots.body.children.3.children.6:
```yaml
id: formSize
bind: size
element: ChoiceChips
props:
  items:
    kind: options
    options:
      - value: '"s"'
        label: '"Small"'
      - value: '"m"'
        label: '"Medium"'
      - value: '"l"'
        label: '"Large"'
        icon:
          set: '"material"'
          name: '"star"'
  chipSpacing: '8'
```

### element Slider
Selects a number in a range; bind writes the number. Children: none. Supports `bind` to a `state` field. Events: change `{ value }`.

#### Facts
Group: Form. Children: none.
Slots: none. Binds a value: true.
Event change on web, ios, android: {"type":"object","required":["value"],"properties":{"value":{"type":"number"}}}

#### Fields
- min: number — Minimum value; the editor's initial value is 0
- max: number — Maximum value; the editor's initial value is 10
- initialValue?: number — Value when the element is not bound; absent is min
- step? (nullable): number — Step size; null is continuous
- divisions? (nullable): number — Number of discrete intervals between min and max, overriding step; null derives them from step
- activeColor?: color — Track color up to the thumb; default: the platform theme color of this part
- inactiveColor?: color — Track color after the thumb; default: the platform theme color of this part
- thumbColor? (nullable): color — Thumb color; null uses activeColor
- disabledColor?: color — Color of the track up to the thumb, the marks and the thumb while disabled; default `#BDBDBD`
- trackHeight?: number — Thickness of the track in logical pixels; default 4
- thumbSize?: number — Diameter of the thumb in logical pixels; default 20
- showValue?: boolean — Shows the value label while dragging; default false
- roundValue?: boolean — Rounds the value to decimalPlaces; default false
- decimalPlaces?: number — Digits after the decimal point when rounding; default 0
- disabled?: boolean — Disables the slider; default false
- valueLabelDecoration?: { shape?, fills?, fillStyle?, strokes?, strokeStyle?, radius?, cornerSmoothing?, effects?, effectStyle? } — Fill, border and corner radii of the value label shown while dragging; default a `#757575` fill rounded by 2
- valueLabelStyle?: { style?, fontFamily?, fontSize?, fontWeight?, fontStyle?, letterSpacing?, lineHeight?, color?, decoration?, textAlign?, shadows?, textCase?, decorationColor?, decorationStyle?, decorationThickness?, decorationOffset?, paragraphSpacing?, paragraphIndent?, fontFeatures? } — Text style of the value label shown while dragging; default: 12 pixels at line height 1.43 in white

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

##### ScreenKitTextStyle - spelled out above, at its first use.

##### ScreenKitShadow - spelled out above, at its first use.

#### What it compiles into
##### element.Slider (the kit component an element of the kind is drawn by)
Kotlin / compose:
```
fun Slider(
    min: Float,
    max: Float,
    initialValue: Float?,
    step: Float?,
    divisions: Float?,
    activeColor: Color,
    inactiveColor: Color,
    thumbColor: Color?,
    disabledColor: Color,
    trackHeight: Float,
    thumbSize: Float,
    showValue: Boolean,
    roundValue: Boolean,
    decimalPlaces: Float,
    disabled: Boolean,
    valueLabelDecoration: SkDecoration,
    valueLabelStyle: SkTextStyle?,
    value: Double? = null,
    onValueChange: ((Double) -> Unit)? = null,
    onChange: ((JsonElement) -> Unit)? = null,
) {
```
Imports: import androidx.compose.foundation.Canvas; import androidx.compose.foundation.background; import androidx.compose.foundation.gestures.awaitEachGesture; import androidx.compose.foundation.gestures.awaitFirstDown; import androidx.compose.foundation.gestures.drag; import androidx.compose.foundation.layout.Box; import androidx.compose.foundation.layout.BoxWithConstraints; import androidx.compose.foundation.layout.fillMaxWidth; import androidx.compose.foundation.layout.height; import androidx.compose.foundation.layout.offset; import androidx.compose.foundation.layout.padding; import androidx.compose.foundation.layout.size; import androidx.compose.foundation.shape.CircleShape; import androidx.compose.foundation.text.BasicText; import androidx.compose.runtime.Composable; import androidx.compose.runtime.getValue; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.remember; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.setValue; import androidx.compose.ui.Alignment; import androidx.compose.ui.Modifier; import androidx.compose.ui.geometry.Offset; import androidx.compose.ui.graphics.Color; import androidx.compose.ui.graphics.StrokeCap; import androidx.compose.ui.input.pointer.pointerInput; import androidx.compose.ui.layout.layout; import androidx.compose.ui.text.TextStyle; import androidx.compose.ui.unit.IntOffset; import androidx.compose.ui.unit.dp; import androidx.compose.ui.unit.sp; import com.github.primegraph.core.runtime.*; import kotlin.math.roundToInt; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Fields, Formats

#### Rules the validators hold it to
The same, word for word, as under "element Calendar" above.

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at Home.tree.children.6:
```yaml
id: volume
bind: volume
element: Slider
props:
  min: '0'
  max: '100'
  step: '5'
```

