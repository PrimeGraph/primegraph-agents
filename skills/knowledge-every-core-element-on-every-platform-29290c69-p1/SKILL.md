---
name: knowledge-every-core-element-on-every-platform-29290c69-p1
description: "Reference text the PrimeGraph agents load at their start; it is never invoked by hand."
user-invocable: false
---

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
Every target language is shown: name the graph language to read only yours.
##### element.Map (the kit component an element of the kind is drawn by)
TypeScript / react:
```
export interface MapProps {
  location: { lat: number; lng: number };
  zoom: number;
  mapType: string;
  markers: readonly MapMarker[] | null;
  markerColor: string;
  markerIcon: string | null;
  centerOnMarkerTap: boolean;
  interactive: boolean;
  zoomEnabled: boolean;
  showZoomButtons: boolean;
  gesturePreference: boolean;
  showUserLocation: boolean;
  showCompass: boolean;
  showToolbar: boolean;
  showTraffic: boolean;
  markerGlyphColor: string;
  userLocationColor: string;
  userLocationSize: number;
  userLocationRingColor: string;
  userLocationRingWidth: number;
  userLocationShadowColor: string;
  markerIconSize: number;
  events?: {
    markerTap?: (payload: unknown) => void;
  };
}
export function Map(props: MapProps): JSX.Element {
```
Imports: package @vis.gl/react-google-maps; import { type JSX, useEffect, useState } from 'react';; import { AdvancedMarker, APIProvider, Map as GoogleMap, Pin, useMap, useMapsLibrary } from '@vis.gl/react-google-maps';; import { MediaFrame } from './Media';
Runtime helpers: Media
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
Swift / swiftui:
```
struct Map: View {
    var latitude: CGFloat
    var longitude: CGFloat
    var zoom: CGFloat
    var mapType: String
    var style: String?
    var markers: [SkMapMarker]?
    var markerColor: Color
    var markerIcon: SkImage?
    var markerIconSize: CGFloat
    var centerOnMarkerTap: Bool
    var interactive: Bool
    var zoomEnabled: Bool
    var showZoomButtons: Bool
    var gesturePreference: Bool
    var showUserLocation: Bool
    var showCompass: Bool
    var showTraffic: Bool
    var zoomButtonColor: Color
    var zoomButtonBackgroundColor: Color
    var zoomButtonsDecoration: SkDecoration
    var zoomInLabel: String?
    var zoomOutLabel: String?
    var onMarkerTap: ((Data) -> Void)? = nil

    #if canImport(GoogleMaps)
        @State var controller = SkMapController()
        @State var icon: CGImage?

        /// A zoom button as the Maps SDKs of the other platforms draw theirs, in the colors of the
        /// props, named by them.
        @ViewBuilder
        private func zoomButton(_ symbol: String, step: Float, name: String?) -> some View {
            let button = SwiftUI.Button {
                controller.zoom(by: step)
            } label: {
                SwiftUI.Image(systemName: symbol)
                    .font(.system(size: 20, weight: .medium))
                    .foregroundStyle(zoomButtonColor)
                    .frame(width: 40, height: 40)
                    .background(zoomButtonBackgroundColor)
                    .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            if let name {
                button.accessibilityLabel(name)
            } else {
                button
            }
        }
    #else
        /// The Static Maps image of the map at a box size: its type, its markers in the marker color.
        private func staticMap(_ size: CGSize) -> SkImage {
            let places = (markers ?? []).map { marker in
                "\(marker.latitude),\(marker.longitude)"
            }
            return StaticMapRequest(
                key: mapsApiKey,
                latitude: latitude,
                longitude: longitude,
                zoom: zoom,
                maptype: mapType,
                marker: "color:" + staticMapColor(markerColor),
                places: places,
                size: size
            ).image
        }
    #endif
```
Imports: package ios-maps-sdk; import Foundation; import SwiftUI; import CoreLocation; import GoogleMaps; import UIKit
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
Every target language is shown: name the graph language to read only yours.
##### element.StaticMap (the kit component an element of the kind is drawn by)
TypeScript / react:
```
export interface StaticMapProps {
  apiKey: string | null;
  location: { lat: number; lng: number };
  mapStyle: string;
  zoom: number;
  markerColor: string | null;
  markerUrl: string | null;
  cached: boolean;
  fit: string;
  landColor: string | null;
  labelColor: string | null;
  roadColor: string | null;
  waterColor: string | null;
}
export function StaticMap(props: StaticMapProps): JSX.Element {
```
Imports: import { type CSSProperties, type JSX, useEffect, useState } from 'react';; import { cssColorChannels, MediaFrame, useBoxSize, useImageUrl } from './Media';
Runtime helpers: Media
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
Swift / swiftui:
```
struct StaticMap: View {
    var apiKey: String?
    var latitude: CGFloat
    var longitude: CGFloat
    var mapStyle: String
    var zoom: CGFloat
    var markerColor: Color?
    var markerUrl: String?
    var cached: Bool
    var fit: String
    var landColor: Color?
    var labelColor: Color?
    var roadColor: Color?
    var waterColor: Color?

    /// The Static Maps image of the place at a box size, its marker drawn as asked.
    private func image(_ size: CGSize, key: String) -> SkImage {
        let look = staticMapLook(mapStyle)
        let palette = StaticMapPalette(
            land: landColor.map(staticMapColor) ?? look.palette.land,
            labels: labelColor.map(staticMapColor) ?? look.palette.labels,
            roads: roadColor.map(staticMapColor) ?? look.palette.roads,
            water: waterColor.map(staticMapColor) ?? look.palette.water
        )
        var marker: String? = nil
        if let markerUrl {
            marker = "icon:" + markerUrl
        } else if let markerColor {
            marker = "color:" + staticMapColor(markerColor)
        }
        return StaticMapRequest(
            key: key,
            latitude: latitude,
            longitude: longitude,
            zoom: zoom,
            maptype: look.maptype,
            rules: palette.rules(outlined: mapStyle == "dark"),
            marker: marker,
            places: ["\(Double(latitude)),\(Double(longitude))"],
            size: size
        ).image
    }
```
Imports: import Foundation; import SwiftUI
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
Every target language is shown: name the graph language to read only yours.
##### element.PlacePicker (the kit component an element of the kind is drawn by)
TypeScript / react:
```
export interface PlacePickerProps {
  text: ReactNode;
  textStyle: SkStyle;
  icon: { icon: IconRef; size: number; color: string | null } | null;
  surface: CSSProperties | null;
  padding: SkStyle;
  title: ReactNode;
  titleStyle: SkStyle;
  searchHint: string | null;
  searchStyle: SkStyle;
  searchHintStyle: SkStyle;
  resultTitleStyle: SkStyle;
  resultSubtitleStyle: SkStyle;
  attributionColor: string;
  barrierColor: string;
  dialogBackgroundColor: string;
  dialogRadius: SkStyle;
  dialogElevation: number;
  dialogShadowColor: string | null;
  events?: {
    select?: (payload: unknown) => void;
  };
}
export function PlacePicker(props: PlacePickerProps): JSX.Element {
```
Imports: package @vis.gl/react-google-maps; import { type CSSProperties, type JSX, type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react';; import { APIProvider, useMapsLibrary } from '@vis.gl/react-google-maps';; import { elevationShadow } from './Elevation';; import { IconGlyph, type IconRef } from './IconGlyph';; import { Barrier } from './Overlay';; import { css, type SkStyle } from './responsive';
Runtime helpers: Elevation, IconGlyph, Overlay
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
Swift / swiftui:
```
struct PlacePicker: View {
    var text: String?
    var textStyle: SkTextStyle
    var icon: SkIconStyle?
    var surface: Color?
    var padding: SkInsets
    var title: String?
    var searchHint: String?
    var titleStyle: SkTextStyle
    var searchStyle: SkTextStyle
    var searchHintStyle: SkTextStyle
    var resultTitleStyle: SkTextStyle
    var resultSubtitleStyle: SkTextStyle
    var attributionColor: Color
    var barrierColor: Color
    var dialogBackgroundColor: Color
    var dialogRadius: SkCorners
    var dialogElevation: CGFloat
    var dialogShadowColor: Color?
    var onSelect: ((Data) -> Void)? = nil

    @State var searching = false

    /// Opens the place search where the app has its Maps key and the Places SDK, which ships for
    /// iOS alone.
    private func open() {
        #if canImport(GooglePlaces)
            searching = !mapsApiKey.isEmpty
        #endif
    }
```
Imports: package ios-places-sdk; import Foundation; import SwiftUI; import GooglePlaces; import UIKit
Runtime helpers: Fields, Icons, Overlay, Typography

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
Every target language is shown: name the graph language to read only yours.
##### element.Timer (the kit component an element of the kind is drawn by)
TypeScript / react:
```
export interface TimerProps {
  initialMillis: number;
  countdown: boolean;
  running: boolean;
  updateInterval: number;
  format: string | null;
  textStyle: SkStyle;
  events?: {
    timerEnd?: () => void;
    tick?: (payload: unknown) => void;
  };
}
export function Timer(props: TimerProps): JSX.Element {
```
Imports: import { type JSX, useEffect, useRef, useState } from 'react';; import { css, type SkStyle } from './responsive';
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
Swift / swiftui:
```
struct Timer: View {
    var initialMillis: CGFloat
    var countdown: Bool
    var running: Bool
    var updateInterval: CGFloat
    var format: String?
    var textStyle: SkTextStyle
    var onTimerEnd: (() -> Void)? = nil
    var onTick: ((Data) -> Void)? = nil

    @State var elapsed: Int64 = 0

    /// Runs the clock while it runs: every update interval the time run grows and raises `tick`;
    /// a countdown stops at its start value and raises `timerEnd`. Pausing keeps the time run.
    private func run() async {
        guard running else {
            return
        }
        let start = Int64(initialMillis)
        let clock = ContinuousClock()
        var last = clock.now
        for _ in 0 ..< Int.max {
            try? await Task.sleep(for: .milliseconds(max(16, Int64(updateInterval))))
            if Task.isCancelled {
                return
            }
            let now = clock.now
            let step = elapsed + skMillis(now - last)
            let total = countdown ? min(start, step) : step
            last = now
            elapsed = total
            let remaining = countdown ? max(0, start - total) : 0
            onTick?(skPayload(TimerTickEvent(elapsed: total, remaining: remaining)))
            if countdown && remaining == 0 {
                onTimerEnd?()
                return
            }
        }
    }
```
Imports: import Foundation; import SwiftUI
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
Every target language is shown: name the graph language to read only yours.
##### element.AppBar (the kit component an element of the kind is drawn by)
TypeScript / react:
```
export interface AppBarProps {
  height: number;
  elevation: number;
  shadowColor: string | null;
  backgroundColor: string;
  foregroundColor: string | null;
  centerTitle: boolean;
  showBackButton: boolean;
  titleSpacing: number;
  backIcon: { icon: IconRef; size: number; color: string | null } | null;
  backButtonLabel: string | null;
  slots?: { leading?: ReactNode; title?: ReactNode; actions?: ReactNode };
}
export function AppBar(props: AppBarProps): JSX.Element {
```
Imports: import { type JSX, type ReactNode } from 'react';; import { useNavigation } from '../app/navigation';; import { elevationShadow } from './Elevation';; import { IconGlyph, type IconRef } from './IconGlyph';; import { ArrowBackIcon } from './SvgIcons';
Runtime helpers: Elevation, IconGlyph, SvgIcons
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
Swift / swiftui:
```
struct AppBar: View {
    var height: CGFloat
    var elevation: CGFloat
    var shadowColor: Color?
    var backgroundColor: Color
    var foregroundColor: Color?
    var centerTitle: Bool
    var showBackButton: Bool
    var titleSpacing: CGFloat
    var backIcon: SkIconStyle
    var backButtonLabel: String?
    var leading: (() -> AnyView)? = nil
    var title: (() -> AnyView)? = nil
    var actions: (() -> AnyView)? = nil

    @Environment(\.isPresented) var isPresented

    @Environment(\.dismiss) var dismiss
```
Imports: import SwiftUI
Runtime helpers: Icons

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
Every target language is shown: name the graph language to read only yours.
##### element.FloatingActionButton (the kit component an element of the kind is drawn by)
TypeScript / react:
```
export interface FloatingActionButtonProps {
  extended: boolean;
  icon: { icon: IconRef; size: number; color: string | null } | null;
  label: ReactNode;
  labelStyle: SkStyle;
  backgroundColor: string;
  elevation: number;
  shadowColor: string | null;
  radius: SkStyle;
}
export function FloatingActionButton(props: FloatingActionButtonProps): JSX.Element {
```
Imports: import { type JSX, type ReactNode } from 'react';; import { elevationShadow } from './Elevation';; import { IconGlyph, type IconRef } from './IconGlyph';; import { css, type SkStyle } from './responsive';
Runtime helpers: Elevation, IconGlyph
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
Swift / swiftui:
```
struct FloatingActionButton: View {
    var extended: Bool
    var icon: SkIconStyle?
    var label: String?
    var labelStyle: SkTextStyle
    var backgroundColor: Color
    var elevation: CGFloat
    var shadowColor: Color?
    var radius: SkCorners
    var onTap: (() -> Void)? = nil
```
Imports: import SwiftUI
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
Every target language is shown: name the graph language to read only yours.
##### element.Drawer (the kit component an element of the kind is drawn by)
TypeScript / react:
```
export interface DrawerProps {
  width: number;
  backgroundColor: string;
  elevation: number;
  shadowColor: string | null;
  barrierColor: string;
  events?: {
    dismiss?: () => void;
  };
  children?: ReactNode;
}
export function Drawer(props: DrawerProps): JSX.Element {
```
Imports: import { type JSX, type ReactNode } from 'react';; import { elevationShadow } from './Elevation';; import { Barrier, OverlayPanel } from './Overlay';
Runtime helpers: Elevation, Overlay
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
Swift / swiftui:
```
struct Drawer<Content: View>: View {
    var open: Bool
    var width: CGFloat
    var backgroundColor: Color
    var elevation: CGFloat
    var shadowColor: Color?
    var barrierColor: Color
    var onDismiss: (() -> Void)? = nil
    @ViewBuilder var content: () -> Content
```
Imports: import SwiftUI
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
Every target language is shown: name the graph language to read only yours.
##### element.EndDrawer (the kit component an element of the kind is drawn by)
TypeScript / react:
```
export interface EndDrawerProps {
  width: number;
  backgroundColor: string;
  elevation: number;
  shadowColor: string | null;
  barrierColor: string;
  events?: {
    dismiss?: () => void;
  };
  children?: ReactNode;
}
export function EndDrawer(props: EndDrawerProps): JSX.Element {
```
Imports: import { type JSX, type ReactNode } from 'react';; import { elevationShadow } from './Elevation';; import { Barrier, OverlayPanel } from './Overlay';
Runtime helpers: Elevation, Overlay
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
Swift / swiftui:
```
struct EndDrawer<Content: View>: View {
    var open: Bool
    var width: CGFloat
    var backgroundColor: Color
    var elevation: CGFloat
    var shadowColor: Color?
    var barrierColor: Color
    var onDismiss: (() -> Void)? = nil
    @ViewBuilder var content: () -> Content
```
Imports: import SwiftUI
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
Every target language is shown: name the graph language to read only yours.
##### element.NavBar (the kit component an element of the kind is drawn by)
TypeScript / react:
```
export interface NavBarProps {
  navStyle: string;
  items: readonly NavItem[];
  currentIndex: number | null;
  backgroundColor: string;
  selectedColor: string;
  unselectedColor: string;
  selectedBackgroundColor: string | null;
  showSelectedLabels: boolean;
  showUnselectedLabels: boolean;
  iconSize: number;
  labelStyle: SkStyle;
  elevation: number;
  shadowColor: string | null;
  border: { border: string; radius: SkStyle } | null;
  width: number | null;
  buttonPadding: SkStyle;
  buttonMargin: SkStyle;
  iconTextGap: number;
  animationDuration: number;
  hapticFeedback: boolean;
  events?: {
    pageChange?: (payload: unknown) => void;
  };
}
export function NavBar(props: NavBarProps): JSX.Element {
```
Imports: import { type CSSProperties, type JSX, type ReactNode } from 'react';; import { elevationShadow } from './Elevation';; import { IconGlyph, type IconRef } from './IconGlyph';; import { css, type SkStyle } from './responsive';
Runtime helpers: Elevation, IconGlyph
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
Swift / swiftui:
```
struct NavBar: View {
    var navStyle: String
    var items: [SkNavItem]
    var currentIndex: Int?
    var backgroundColor: Color
    var selectedColor: Color
    var unselectedColor: Color
    var selectedBackgroundColor: Color?
    var showSelectedLabels: Bool
    var showUnselectedLabels: Bool
    var iconSize: CGFloat
    var labelStyle: SkTextStyle
    var elevation: CGFloat
    var shadowColor: Color?
    var border: SkNavBorder?
    var width: CGFloat?
    var buttonPadding: SkInsets
    var buttonMargin: SkInsets
    var iconTextGap: CGFloat
    var hapticFeedback: Bool
    var onPageChange: ((Data) -> Void)? = nil

    @State var selected: Int? = nil

    /// The taps that selected another item, each played as a selection feedback.

    @State var selections = 0

    /// One item: its icon over its label in the color of its state (over the color of the label
    /// style), its tile when selected.
    func item(_ index: Int, _ item: SkNavItem, active: Bool) -> some View {
        let color = active ? selectedColor : unselectedColor
        let icon = active ? item.selectedIcon ?? item.icon : item.icon
        let labelled = active ? showSelectedLabels : showUnselectedLabels
        var tinted = labelStyle
        tinted.color = color
        return VStack(spacing: navStyle == "rounded" ? iconTextGap : 4) {
            if let icon {
                SkIcon(SkIconStyle(icon: icon, size: iconSize), tint: color)
            }
            if labelled, let label = item.label {
                SkText(label, style: tinted)
            }
        }
        .padding(buttonPadding.edges)
        .background {
            if active, let selectedBackgroundColor {
                Capsule().fill(selectedBackgroundColor)
            }
        }
        .padding(buttonMargin.edges)
        .frame(maxWidth: .infinity)
        .contentShape(Rectangle())
        .onTapGesture {
            if !active {
                selections += 1
            }
            selected = index
            onPageChange?(skPayload(NavBarPageChangeEvent(index: Int64(index))))
            item.open?()
        }
    }
```
Imports: import Foundation; import SwiftUI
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
Every target language is shown: name the graph language to read only yours.
##### element.BottomSheet (the kit component an element of the kind is drawn by)
TypeScript / react:
```
export interface BottomSheetProps {
  height: number | null;
  backgroundColor: string;
  barrierColor: string;
  modal: boolean;
  dismissible: boolean;
  dragEnabled: boolean;
  showDragHandle: boolean;
  handleColor: string;
  radius: SkStyle;
  events?: {
    dismiss?: (payload: unknown) => void;
  };
  children?: ReactNode;
}
export function BottomSheet(props: BottomSheetProps): JSX.Element {
```
Imports: import { type JSX, type ReactNode, useRef } from 'react';; import { Barrier, OverlayPanel } from './Overlay';; import { css, type SkStyle } from './responsive';
Runtime helpers: Overlay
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
Swift / swiftui:
```
struct BottomSheet<Content: View>: View {
    var open: Bool
    var height: CGFloat?
    var backgroundColor: Color
    var barrierColor: Color
    var modal: Bool
    var dismissible: Bool
    var dragEnabled: Bool
    var showDragHandle: Bool
    var handleColor: Color
    var radius: SkCorners
    var onDismiss: ((Data) -> Void)? = nil
    @ViewBuilder var content: () -> Content

    /// Dismisses the sheet with no result.
    func dismiss() {
        onDismiss?(skPayload(BottomSheetDismissEvent(result: nil)))
    }
```
Imports: import Foundation; import PrimeGraphCore; import SwiftUI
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
Every target language is shown: name the graph language to read only yours.
##### element.Dialog (the kit component an element of the kind is drawn by)
TypeScript / react:
```
export interface DialogProps {
  kind: string;
  title: ReactNode;
  message: ReactNode;
  confirmText: ReactNode;
  dismissText: ReactNode;
  width: number | null;
  height: number | null;
  backgroundColor: string;
  barrierColor: string;
  modal: boolean;
  dismissible: boolean;
  placement: SkStyle;
  radius: SkStyle;
  elevation: number;
  shadowColor: string | null;
  titleStyle: SkStyle;
  messageStyle: SkStyle;
  buttonStyle: SkStyle;
  events?: {
    dismiss?: (payload: unknown) => void;
  };
  children?: ReactNode;
}
export function Dialog(props: DialogProps): JSX.Element {
```
Imports: import { type CSSProperties, type JSX, type ReactNode } from 'react';; import { elevationShadow } from './Elevation';; import { Barrier, OverlayPanel } from './Overlay';; import { css, type SkStyle } from './responsive';
Runtime helpers: Elevation, Overlay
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
Swift / swiftui:
```
struct Dialog<Content: View>: View {
    var open: Bool
    var kind: String
    var title: String?
    var message: String?
    var confirmText: String?
    var dismissText: String?
    var width: CGFloat?
    var height: CGFloat?
    var backgroundColor: Color
    var barrierColor: Color
    var modal: Bool
    var dismissible: Bool
    var alignment: SkAlignment
    var radius: SkCorners
    var elevation: CGFloat
    var shadowColor: Color?
    var titleStyle: SkTextStyle
    var messageStyle: SkTextStyle
    var buttonStyle: SkTextStyle
    var onDismiss: ((Data) -> Void)? = nil
    @ViewBuilder var content: () -> Content

    /// Closes the dialog with `result`.
    func close(_ result: Bool?) {
        onDismiss?(skPayload(DialogDismissEvent(result: result.map { AnyCodable($0) })))
    }
```
Imports: import Foundation; import PrimeGraphCore; import SwiftUI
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
Every target language is shown: name the graph language to read only yours.
##### element.SnackBar (the kit component an element of the kind is drawn by)
TypeScript / react:
```
export interface SnackBarProps {
  open: boolean;
  message: ReactNode;
  textStyle: SkStyle;
  actionLabel: ReactNode;
  actionStyle: SkStyle;
  actionColor: string;
  duration: number;
  backgroundColor: string;
  showCloseIcon: boolean;
  closeColor: string;
  closeIcon: { icon: IconRef; size: number; color: string | null } | null;
  closeButtonLabel: string | null;
  elevation: number;
  shadowColor: string | null;
  radius: SkStyle | null;
  events?: {
    dismiss?: (payload: unknown) => void;
  };
}
export function SnackBar(props: SnackBarProps): JSX.Element {
```
Imports: import { type JSX, type ReactNode, useEffect, useRef } from 'react';; import { elevationShadow } from './Elevation';; import { IconGlyph, type IconRef } from './IconGlyph';; import { localeEntry, useAppLanguage } from './Locale';; import { OverlayPanel } from './Overlay';; import { css, type SkStyle } from './responsive';; import { CloseIcon } from './SvgIcons';
Runtime helpers: Elevation, IconGlyph, Locale, Overlay, SvgIcons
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
Swift / swiftui:
```
struct SnackBar: View {
    var open: Bool
    var message: String?
    var textStyle: SkTextStyle
    var actionLabel: String?
    var actionColor: Color
    var duration: CGFloat
    var backgroundColor: Color
    var showCloseIcon: Bool
    var closeColor: Color
    var closeIcon: SkIconStyle
    var closeButtonLabel: String?
    var elevation: CGFloat
    var shadowColor: Color?
    var radius: SkCorners
    var onDismiss: ((Data) -> Void)? = nil

    @Environment(\.locale) var locale
```
Imports: import Foundation; import SwiftUI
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
Every target language is shown: name the graph language to read only yours.
##### element.TextField (the kit component an element of the kind is drawn by)
TypeScript / react:
```
export interface TextFieldProps {
  initialValue: string;
  label: ReactNode;
  labelStyle: SkStyle;
  alignLabelWithHint: boolean;
  hint: string | null;
  hintStyle: SkStyle;
  textStyle: SkStyle;
  textAlign: string;
  minLines: number;
  maxLines: number | null;
  leadingIcon: FieldIcon | null;
  trailingIcon: FieldIcon | null;
  passwordToggleIcon: FieldIcon | null;
  clearIcon: FieldIcon | null;
  clearLabel: string | null;
  revealPasswordLabel: string | null;
  hidePasswordLabel: string | null;
  decoration: TextFieldDecoration;
  password: boolean;
  autofocus: boolean;
  readOnly: boolean;
  disabled: boolean;
  disabledOpacity: number;
  interactiveSelection: boolean;
  cursorColor: string;
  keyboardType: string;
  capitalization: string;
  submitType: string;
  autofillHint: string;
  mask: string | null;
  allowedCharacters: string | null;
  maxLength: number | null;
  enforceMaxLength: boolean;
  hideMaxLengthCounter: boolean;
  counterStyle: SkStyle | null;
  changeDelay: number;
  suggestions: TextFieldSuggestions | null;
  error: boolean;
  errorText: string | null;
  errorStyle: SkStyle;
  value?: string;
  onValueChange?: (next: string) => void;
  events?: {
    change?: (payload: unknown) => void;
    submit?: (payload: unknown) => void;
    focus?: () => void;
    blur?: () => void;
    keyPress?: (payload: unknown) => void;
  };
}
export function TextField(props: TextFieldProps): JSX.Element {
```
Imports: import { type CSSProperties, type HTMLAttributes, type JSX, type ReactNode, useEffect, useId, useRef, useState } from 'react';; import { elevationShadow } from './Elevation';; import { FieldError, fieldInvalid } from './Fields';; import { IconGlyph, type IconRef } from './IconGlyph';; import { localeEntry, useAppLanguage } from './Locale';; import { css, type SkStyle } from './responsive';
Runtime helpers: Elevation, Fields, IconGlyph, Locale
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
Swift / swiftui:
```
struct TextField: View {
    var initialValue: String
    var label: String?
    var labelStyle: SkTextStyle
    var alignLabelWithHint: Bool
    var hint: String?
    var hintStyle: SkTextStyle
    var textStyle: SkTextStyle
    var textAlign: String
    var minLines: CGFloat
    var maxLines: CGFloat?
    var leadingIcon: SkIconStyle?
    var trailingIcon: SkIconStyle?
    var passwordToggleIcon: SkIconStyle?
    var clearIcon: SkIconStyle?
    var clearLabel: String?
    var revealPasswordLabel: String?
    var hidePasswordLabel: String?
    var decoration: SkFieldDecoration
    var password: Bool
    var autofocus: Bool
    var readOnly: Bool
    var disabled: Bool
    var disabledOpacity: CGFloat
    var cursorColor: Color
    var keyboardType: String
    var capitalization: String
    var submitType: String
    var autofillHint: String
    var mask: String?
    var allowedCharacters: String?
    var maxLength: CGFloat?
    var enforceMaxLength: Bool
    var hideMaxLengthCounter: Bool
    var changeDelay: CGFloat
    var counterBaseStyle: SkTextStyle
    var counterStyle: SkTextStyle?
    var suggestions: SkSuggestions?
    var error: Bool
    var errorText: String?
    var errorStyle: SkTextStyle
    var value: String? = nil
    var onValueChange: ((String) -> Void)? = nil
    var onChange: ((Data) -> Void)? = nil
    var onSubmit: ((Data) -> Void)? = nil
    var onFocus: (() -> Void)? = nil
    var onBlur: (() -> Void)? = nil
    var onKeyPress: ((Data) -> Void)? = nil

    @State var local: String? = nil

    @State var revealed = false

    @State var labelWidth: CGFloat = 0

    @State var anchor: CGFloat = 0

    @State var pending: Task<Void, Never>? = nil

    @FocusState var focused: Bool

    @State var selected: Range<Int>? = nil

    @State private var caret = SkMaskCaret()

    @State private var shownAgain = 0

    @State private var showing: Task<Void, Never>? = nil

    /// What the field keeps of a typed text: the allowed characters, the mask, the length cap.
    private var rules: SkAcceptRules {
        SkAcceptRules(
            allowedCharacters: allowedCharacters,
            mask: mask,
            maxLength: maxLength.map { Int($0.rounded()) },
            enforce: enforceMaxLength
        )
    }

    /// The text: the bound field's, else the own one, else the initial one; under a mask, masked
    /// as an edit leaves it.
    var text: String {
        let written = value ?? local ?? initialValue
        return mask == nil ? written : skAccepted(written, rules: rules)
    }

    /// Whether the input takes several lines.
    var multiline: Bool {
        maxLines == nil || (maxLines ?? 1) > 1 || minLines > 1
    }

    /// The fewest and the most lines a multiline input shows.
    var lineRange: ClosedRange<Int> {
        let lower = max(1, Int(minLines.rounded()))
        return lower...max(lower, Int((maxLines ?? 10_000).rounded()))
    }

    /// The box of the input without its stroke, which the field draws itself.
    var plainBox: SkDecoration {
        var box = decoration.box
        box.stroke = nil
        return box
    }

    /// Keeps what the rules accept of `raw`, writing it and raising `change` after the delay. The
    /// text field writing back the text it shows changes nothing and raises nothing: only an edit of the
    /// text is a change.
    func write(_ raw: String) {
        if readOnly {
            return
        }
        let next = skAccepted(raw, rules: rules)
        let changed = next != text
        local = next
        guard changed else {
            return
        }
        onValueChange?(next)
        pending?.cancel()
        guard changeDelay > 0 else {
            onChange?(skPayload(TextFieldChangeEvent(value: next)))
            return
        }
        let delay = UInt64(changeDelay * 1_000_000)
        let handler = onChange
        pending = Task { @MainActor in
            try? await Task.sleep(nanoseconds: delay)
            if !Task.isCancelled {
                handler?(skPayload(TextFieldChangeEvent(value: next)))
            }
        }
    }

    /// Shows `kept`, the text the field keeps of the edited text `raw`. SwiftUI may leave the edited
    /// text on the screen when the two differ, and always does when the kept text is the one before the
    /// edit: the view is updated with the edit, and once more when no key follows within two frames, as
    /// an update made between the keys of a burst can drop the next one.
    func show(_ kept: String, over raw: String) {
        showing?.cancel()
        guard kept != raw else {
            return
        }
        shownAgain += 1
        showing = Task { @MainActor in
            try? await Task.sleep(nanoseconds: 32_000_000)
            if !Task.isCancelled {
                shownAgain += 1
            }
        }
    }

    /// The input itself: a masked field shown as typed sets its caret with every edit where the
    /// SwiftUI text field takes a selection; a hidden password, tvOS and the systems before it
    /// rewrite the text alone.
    @ViewBuilder
    var input: some View {
        #if os(tvOS)
            swiftInput
        #else
            if let mask, !(password && !revealed) {
                if #available(iOS 18.0, macOS 15.0, visionOS 2.0, *) {
                    maskedInput(mask)
                } else {
                    swiftInput
                }
            } else {
                swiftInput
            }
        #endif
    }

    /// Makes the edit SwiftUI made of the shown text into `raw` on the typed characters: the
    /// masked text and the caret after the kept characters the edit put before it change together.
    func editMasked(_ raw: String, mask: String) {
        defer { caret.reported = false }
        caret.shown = raw
        let before = text
        guard !readOnly, raw != before else {
            show(before, over: raw)
            return
        }
        let reported = caret.reported
        let edit = skInferredEdit(
            before: before,
            after: raw,
            selected: reported ? caret.before : selected
        )
        let next = skMaskedEdit(
            SkMaskEdit(
                shown: before,
                mask: mask,
                start: edit.start,
                end: edit.end,
                inserted: skAllowedOnly(edit.inserted, allowedCharacters),
                deletion: edit.deletion,
                cap: skCap(rules)
            )
        )
        let echoed = !reported && edit.atSelection && next.shown != raw
        caret.echo =
            echoed ? SkMaskEcho(text: raw, offset: edit.start + edit.inserted.count) : nil
        selected = next.cursor..<next.cursor
        write(next.shown)
        show(next.shown, over: raw)
    }

    #if !os(tvOS)
        /// A masked field shown as typed: SwiftUI hands it every edit and every move of the caret,
        /// and it writes the masked text and the caret after the character typed last in the same
        /// state change, so the next key lands after the written characters the edit brought in.
        @available(iOS 18.0, macOS 15.0, visionOS 2.0, *)
        func maskedInput(_ mask: String) -> some View {
            caret.reported = false
            let binding = Binding(
                get: {
                    let shown = text
                    caret.shown = shown
                    return shown
                },
                set: { raw in editMasked(raw, mask: mask) }
            )
            let selection = Binding<TextSelection?>(
                get: { skSelection(selected, in: text) },
                set: { next in select(next) }
            )
            return styledInput {
                if multiline {
                    SwiftUI.TextField("", text: binding, selection: selection, axis: .vertical)
                        .lineLimit(lineRange)
                } else {
                    SwiftUI.TextField("", text: binding, selection: selection)
                }
            }
        }

        /// Keeps the selection SwiftUI reports as character positions of the shown text, the one
        /// before it until the edit it belongs to, or the next update of the view, ends; the caret
        /// SwiftUI reports for the text it edited before the field wrote the masked one is left out.
        /// The reported indices are counted in the text the field shows, which SwiftUI reports them
        /// in, and kept within the masked text.
        @available(iOS 18.0, macOS 15.0, visionOS 2.0, *)
        func select(_ next: TextSelection?) {
            let echo = caret.echo
            caret.echo = nil
            let shown = caret.shown ?? text
            var range: Range<Int>? = nil
            if let next, case let .selection(indices) = next.indices {
                let bound = text.count
                let lower = skOffset(indices.lowerBound, in: shown)
                let upper = max(lower, skOffset(indices.upperBound, in: shown))
                range = min(lower, bound)..<min(upper, bound)
                let echoed = echo.map { skOffset(indices.lowerBound, in: $0.text) == $0.offset }
                if indices.isEmpty && echoed == true {
                    return
                }
            }
            if !caret.reported {
                caret.before = selected
                caret.reported = true
            }
            selected = range
        }
    #endif

    /// The SwiftUI field: a secure field while the password is hidden, its dots drawn by the view
    /// while it is not being edited (a secure field draws nothing into a capture of the screen), else
    /// a text field. An invisible field takes no touches, so the dots span the field and hand it the
    /// focus on a tap.
    var swiftInput: some View {
        let binding = Binding(
            get: { text },
            set: { raw in
                let kept = readOnly ? text : skAccepted(raw, rules: rules)
                write(raw)
                show(kept, over: raw)
            }
        )
        return styledInput {
            if password && !revealed {
                SwiftUI.SecureField("", text: binding)
                    .opacity(focused ? 1 : 0)
                    .overlay(alignment: .leading) {
                        if !focused {
                            SwiftUI.Text(String(repeating: "•", count: text.count))
                                .frame(maxWidth: .infinity, alignment: .leading)
                                .contentShape(Rectangle())
                                .onTapGesture { focused = true }
                        }
                    }
            } else if multiline {
                SwiftUI.TextField("", text: binding, axis: .vertical)
                    .lineLimit(lineRange)
            } else {
                SwiftUI.TextField("", text: binding)
            }
        }
    }

    /// A SwiftUI input of the field in its text style, with its keyboard, focus and events.
    func styledInput<Field: View>(@ViewBuilder _ field: () -> Field) -> some View {
        _ = shownAgain
        return field()
            .textFieldStyle(.plain)
            .skInputStyle(textStyle)
            .multilineTextAlignment(skTextAlignmentOf(textAlign))
            .tint(cursorColor)
            .disabled(disabled)
            .focused($focused)
            .submitLabel(skSubmitLabel(submitType))
            .onSubmit { onSubmit?(skPayload(TextFieldSubmitEvent(value: text))) }
            .onKeyPress(phases: .down) { press in
                onKeyPress?(skPayload(TextFieldKeyPressEvent(key: skKeyName(press))))
                return .ignored
            }
            .skKeyboard(keyboardType)
            #if os(iOS)
                .textInputAutocapitalization(skCapitalization(capitalization))
                .textContentType(skContentType(autofillHint))
            #endif
    }
```
Imports: import Foundation; import SwiftUI
Runtime helpers: Fields, Typography, Icons, Overlay, Errors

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
Every target language is shown: name the graph language to read only yours.
##### element.DropDown (the kit component an element of the kind is drawn by)
TypeScript / react:
```
export interface DropDownProps<T extends string | string[] = string> {
  options: readonly FormOptionInput[];
  initialValue: string | readonly string[] | null;
  hint: string | null;
  hintStyle: SkStyle;
  textStyle: SkStyle;
  searchable: boolean;
  searchHint: string | null;
  searchStyle: SkStyle;
  multiSelect: boolean;
  disabled: boolean;
  disabledOpacity: number;
  contentPadding: SkStyle;
  hideUnderline: boolean;
  icon: MenuIcon | null;
  openLabel: string | null;
  closeLabel: string | null;
  menuElevation: number;
  menuShadowColor: string | null;
  menuColor: string | null;
  /** The fills of the decoration, the menu's background while menuColor is null. */
  menuFill: SkStyle;
  menuMaxHeight: number | null;
  menuRadius: SkStyle;
  selectedOptionColor: string | null;
  underlineColor: string;
  searchBorderColor: string;
  chipDecoration: SkStyle;
  chipTextStyle: SkStyle | null;
  fixPosition: boolean;
  value?: T;
  onValueChange?: (next: T) => void;
  events?: {
    change?: (payload: unknown) => void;
    focus?: () => void;
    blur?: () => void;
  };
  error: boolean;
  errorText: string | null;
  errorStyle: SkStyle | null;
}
export function DropDown<T extends string | string[] = string>(
  props: DropDownProps<T>,
): JSX.Element {
```
Imports: import { type CSSProperties, type JSX, type ReactNode, useCallback, useEffect, useId, useLayoutEffect, useState } from 'react';; import { elevationShadow } from './Elevation';; import { FIELD_ERROR_COLOR, FieldError, fieldInvalid } from './Fields';; import { IconGlyph, type IconRef } from './IconGlyph';; import { localeEntry, useAppLanguage } from './Locale';; import { css, type SkStyle } from './responsive';
Runtime helpers: Elevation, IconGlyph, Fields, Locale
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
Swift / swiftui:
```
struct DropDown: View {
    var error: Bool
    var errorText: String?
    var errorStyle: SkTextStyle?
    var errorColor: Color
    var options: [SkOption]
    var initialValue: [String]
    var hint: String?
    var hintStyle: SkTextStyle
    var textStyle: SkTextStyle
    var searchable: Bool
    var searchHint: String?
    var searchStyle: SkTextStyle
    var multiSelect: Bool
    var disabled: Bool
    var disabledOpacity: CGFloat
    var openLabel: String?
    var closeLabel: String?
    var contentPadding: SkInsets
    var hideUnderline: Bool
    var icon: SkIconStyle?
    var menuElevation: CGFloat
    var menuShadowColor: Color?
    var menuColor: Color?
    var menuFill: [SkPaint]
    var menuMaxHeight: CGFloat?
    var fixPosition: Bool
    var selectedTint: Color
    var menuRadius: SkCorners
    var selectedOptionColor: Color?
    var underlineColor: Color
    var searchBorderColor: Color
    var chipDecoration: SkDecoration
    var chipTextStyle: SkTextStyle?
    var value: String? = nil
    var onValueChange: ((String) -> Void)? = nil
    var values: [String]? = nil
    var onValuesChange: (([String]) -> Void)? = nil
    var onChange: ((Data) -> Void)? = nil
    var onFocus: (() -> Void)? = nil
    var onBlur: (() -> Void)? = nil

    @State var local: [String]? = nil

    /// The selection: the bound field's, else the own one, else the initial one.
    var selected: [String] {
        values ?? value.map { skSelection($0) } ?? local ?? initialValue
    }

    /// Picks `picked`, toggled under `multiSelect`: writes the selection to the bound field
    /// and raises `change` with it.
    func choose(_ picked: String) {
        let next = multiSelect ? skToggled(selected, picked) : [picked]
        local = next
        onValuesChange?(next)
        onValueChange?(next.first ?? "")
        let ordered = options.map(\.value).filter { item in next.contains(item) }
        onChange?(skPayload(DropDownChangeEvent(value: picked, values: ordered)))
    }

    @Environment(\.locale) var locale

    /// The name of the arrow: the author's while the menu is closed or open, else MUI's in the app
    /// language.
    var arrowName: String {
        let names = skLocalePackEntry(skMenuNames, fallback: skMenuNamesDefault, locale: locale)
        return open ? closeLabel ?? names.1 : openLabel ?? names.0
    }

    @State var open = false

    @State var search = ""

    @State var anchor = CGSize.zero

    @FocusState var focused: Bool

    /// Picks `option`: toggled under `multiSelect`, else chosen and the menu closed; the pick
    /// takes the focus away from the closed box, as a press on an option does on the web.
    func pick(_ option: String) {
        choose(option)
        focused = false
        if !multiSelect {
            open = false
        }
    }
```
Imports: import Foundation; import SwiftUI
Runtime helpers: Fields, Typography, Icons, Overlay, Errors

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
Every target language is shown: name the graph language to read only yours.
##### element.LanguageSelector (the kit component an element of the kind is drawn by)
TypeScript / react:
```
export interface LanguageSelectorProps {
  options: readonly FormOptionInput[];
  initialValue: string | null;
  hint: string | null;
  hintStyle: SkStyle;
  textStyle: SkStyle;
  displayLocale: string | null;
  hideFlags: boolean;
  flagSize: number;
  flagTextGap: number;
  disabled: boolean;
  disabledOpacity: number;
  contentPadding: SkStyle;
  icon: MenuIcon | null;
  openLabel: string | null;
  closeLabel: string | null;
  menuElevation: number;
  menuShadowColor: string | null;
  menuColor: string | null;
  /** The fills of the decoration, the menu's background while menuColor is null. */
  menuFill: SkStyle;
  menuMaxHeight: number | null;
  menuRadius: SkStyle;
  selectedOptionColor: string | null;
  value?: string;
  onValueChange?: (next: string) => void;
  events?: {
    change?: (payload: unknown) => void;
  };
}
export function LanguageSelector(props: LanguageSelectorProps): JSX.Element {
```
Imports: import { type JSX, type ReactNode, useCallback, useEffect, useLayoutEffect, useState } from 'react';; import { elevationShadow } from './Elevation';; import { IconGlyph, type IconRef } from './IconGlyph';; import { localeEntry, useAppLanguage } from './Locale';; import { css, type SkStyle } from './responsive';
Runtime helpers: Elevation, IconGlyph, Locale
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
Swift / swiftui:
```
struct LanguageSelector: View {
    var options: [SkLanguageOption]
    var initialValue: [String]
    var hint: String?
    var hintStyle: SkTextStyle
    var textStyle: SkTextStyle
    var displayLocale: String?
    var hideFlags: Bool
    var flagSize: CGFloat
    var flagTextGap: CGFloat
    var disabled: Bool
    var disabledOpacity: CGFloat
    var openLabel: String?
    var closeLabel: String?
    var contentPadding: SkInsets
    var icon: SkIconStyle?
    var menuElevation: CGFloat
    var menuShadowColor: Color?
    var menuColor: Color?
    var menuFill: [SkPaint]
    var menuMaxHeight: CGFloat?
    var selectedTint: Color
    var menuRadius: SkCorners
    var selectedOptionColor: Color?
    var value: String? = nil
    var onValueChange: ((String) -> Void)? = nil
    var onChange: ((Data) -> Void)? = nil

    @State var local: [String]? = nil

    @State var open = false

    @State var anchor = CGSize.zero

    @Environment(\.locale) var locale

    /// The name of the arrow: the author's while the menu is closed or open, else MUI's in the app
    /// language.
    var arrowName: String {
        let names = skLocalePackEntry(skMenuNames, fallback: skMenuNamesDefault, locale: locale)
        return open ? closeLabel ?? names.1 : openLabel ?? names.0
    }

    /// The selection: the bound field's, else the own one, else the initial one.
    var selected: [String] {
        value.map { skSelection($0) } ?? local ?? initialValue
    }

    /// Picks the language of `tag`: writes it to the bound field, raises `change` with it and
    /// closes the menu.
    func pick(_ tag: String) {
        local = [tag]
        onValueChange?(tag)
        onChange?(skPayload(LanguageSelectorChangeEvent(value: tag)))
        open = false
    }
```
Imports: import Foundation; import SwiftUI
Runtime helpers: Fields, Typography, Icons, Overlay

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
Every target language is shown: name the graph language to read only yours.
##### element.RadioButton (the kit component an element of the kind is drawn by)
TypeScript / react:
```
export interface RadioButtonProps {
  options: readonly FormOptionInput[];
  initialValue: string | null;
  textStyle: SkStyle;
  selectedTextStyle: SkStyle | null;
  optionHeight: number;
  axis: string;
  alignment: string;
  radioPosition: string;
  selectedColor: string;
  unselectedColor: string;
  radioSize: number;
  radioBorderWidth: number | null;
  disabled: boolean;
  disabledOpacity: number;
  value?: string;
  onValueChange?: (next: string) => void;
  events?: {
    change?: (payload: unknown) => void;
  };
  error: boolean;
  errorText: string | null;
  errorStyle: SkStyle | null;
}
export function RadioButton(props: RadioButtonProps): JSX.Element {
```
Imports: import { type JSX, type ReactNode, useId, useState } from 'react';; import { FieldError, fieldInvalid } from './Fields';; import { css, type SkStyle } from './responsive';
Runtime helpers: Fields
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
Swift / swiftui:
```
struct RadioButton: View {
    var error: Bool
    var errorText: String?
    var errorStyle: SkTextStyle?
    var errorColor: Color
    var options: [SkOption]
    var initialValue: String?
    var textStyle: SkTextStyle
    var selectedTextStyle: SkTextStyle?
    var optionHeight: CGFloat
    var axis: String
    var alignment: String
    var radioPosition: String
    var selectedColor: Color
    var unselectedColor: Color
    var radioSize: CGFloat
    var radioBorderWidth: CGFloat?
    var disabled: Bool
    var disabledOpacity: CGFloat
    var value: String? = nil
    var onValueChange: ((String) -> Void)? = nil
    var onChange: ((Data) -> Void)? = nil

    @State var local: String? = nil

    /// Selects `next` unless disabled or chosen, writing it and raising `change` with it.
    func select(_ next: String) {
        if disabled || next == (value ?? local ?? initialValue) {
            return
        }
        local = next
        onValueChange?(next)
        onChange?(skPayload(RadioButtonChangeEvent(value: next)))
    }
```
Imports: import Foundation; import SwiftUI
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
Every target language is shown: name the graph language to read only yours.
##### element.Checkbox (the kit component an element of the kind is drawn by)
TypeScript / react:
```
export interface CheckboxProps {
  initialValue: boolean;
  checkedColor: string;
  uncheckedColor: string;
  checkColor: string;
  disabledCheckColor: string | null;
  size: number;
  shape: SkStyle;
  circular: boolean;
  borderWidth: number;
  disabled: boolean;
  disabledOpacity: number;
  value?: boolean;
  onValueChange?: (next: boolean) => void;
  events?: {
    change?: (payload: unknown) => void;
  };
}
export function Checkbox(props: CheckboxProps): JSX.Element {
```
Imports: import { type CSSProperties, type JSX, useState } from 'react';; import { css, type SkStyle } from './responsive';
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
Swift / swiftui:
```
struct Checkbox: View {
    var initialValue: Bool
    var checkedColor: Color
    var uncheckedColor: Color
    var checkColor: Color
    var disabledCheckColor: Color?
    var size: CGFloat
    var radius: SkCorners
    var circular: Bool
    var borderWidth: CGFloat
    var disabled: Bool
    var disabledOpacity: CGFloat
    var value: Bool? = nil
    var onValueChange: ((Bool) -> Void)? = nil
    var onChange: ((Data) -> Void)? = nil

    @State var local: Bool? = nil

    /// The value: the bound field's, else the own one, else the initial one.
    var checked: Bool {
        value ?? local ?? initialValue
    }

    /// Turns the value over, writing it to the bound field and raising `change` with it.
    func toggle() {
        let next = !checked
        local = next
        onValueChange?(next)
        onChange?(skPayload(CheckboxChangeEvent(value: next)))
    }
```
Imports: import Foundation; import SwiftUI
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
Every target language is shown: name the graph language to read only yours.
##### element.CheckboxListTile (the kit component an element of the kind is drawn by)
TypeScript / react:
```
export interface CheckboxListTileProps {
  initialValue: boolean;
  title: ReactNode;
  subtitle: ReactNode;
  titleStyle: SkStyle;
  subtitleStyle: SkStyle;
  controlPosition: string;
  checkedColor: string;
  uncheckedColor: string;
  checkColor: string;
  checkboxSize: number;
  checkboxRadius: SkStyle;
  checkboxBorderWidth: number;
  tileColor: string | null;
  dense: boolean;
  contentPadding: SkStyle;
  disabled: boolean;
  disabledOpacity: number;
  value?: boolean;
  onValueChange?: (next: boolean) => void;
  events?: {
    change?: (payload: unknown) => void;
  };
}
export function CheckboxListTile(props: CheckboxListTileProps): JSX.Element {
```
Imports: import { type CSSProperties, type JSX, type ReactNode, useState } from 'react';; import { css, type SkStyle } from './responsive';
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
Swift / swiftui:
```
struct CheckboxListTile: View {
    var initialValue: Bool
    var title: String?
    var subtitle: String?
    var titleStyle: SkTextStyle
    var subtitleStyle: SkTextStyle
    var controlPosition: String
    var checkedColor: Color
    var uncheckedColor: Color
    var checkColor: Color
    var checkboxSize: CGFloat
    var checkboxRadius: SkCorners
    var checkboxBorderWidth: CGFloat
    var tileColor: Color?
    var dense: Bool
    var contentPadding: SkInsets
    var disabled: Bool
    var disabledOpacity: CGFloat
    var value: Bool? = nil
    var onValueChange: ((Bool) -> Void)? = nil
    var onChange: ((Data) -> Void)? = nil

    @State var local: Bool? = nil

    /// The value: the bound field's, else the own one, else the initial one.
    var checked: Bool {
        value ?? local ?? initialValue
    }

    /// Turns the value over, writing it to the bound field and raising `change` with it.
    func toggle() {
        let next = !checked
        local = next
        onValueChange?(next)
        onChange?(skPayload(CheckboxListTileChangeEvent(value: next)))
    }
```
Imports: import Foundation; import SwiftUI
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
Every target language is shown: name the graph language to read only yours.
##### element.CheckboxGroup (the kit component an element of the kind is drawn by)
TypeScript / react:
```
export interface CheckboxGroupProps {
  options: readonly FormOptionInput[];
  initialValue: readonly string[];
  textStyle: SkStyle;
  itemPadding: SkStyle;
  activeColor: string;
  checkColor: string;
  checkBorderColor: string;
  shape: SkStyle;
  checkboxSize: number;
  checkboxBorderWidth: number;
  disabled: boolean;
  disabledOpacity: number;
  value?: string[];
  onValueChange?: (next: string[]) => void;
  events?: {
    change?: (payload: unknown) => void;
  };
  error: boolean;
  errorText: string | null;
  errorStyle: SkStyle | null;
}
export function CheckboxGroup(props: CheckboxGroupProps): JSX.Element {
```
Imports: import { type CSSProperties, type JSX, type ReactNode, useId, useState } from 'react';; import { FieldError, fieldInvalid } from './Fields';; import { css, type SkStyle } from './responsive';
Runtime helpers: Fields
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
Swift / swiftui:
```
struct CheckboxGroup: View {
    var error: Bool
    var errorText: String?
    var errorStyle: SkTextStyle?
    var errorColor: Color
    var options: [SkOption]
    var initialValue: [String]
    var textStyle: SkTextStyle
    var itemPadding: SkInsets
    var activeColor: Color
    var checkColor: Color
    var checkBorderColor: Color
    var radius: SkCorners
    var checkboxSize: CGFloat
    var checkboxBorderWidth: CGFloat
    var disabled: Bool
    var disabledOpacity: CGFloat
    var value: [String]? = nil
    var onValueChange: (([String]) -> Void)? = nil
    var onChange: ((Data) -> Void)? = nil

    @State var local: [String]? = nil

    /// Checks or unchecks `option`, writing the selection and raising `change` with it.
    func toggle(_ option: String) {
        let next = skToggled(value ?? local ?? initialValue, option)
        local = next
        onValueChange?(next)
        onChange?(skPayload(CheckboxGroupChangeEvent(value: next)))
    }
```
Imports: import Foundation; import SwiftUI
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
Every target language is shown: name the graph language to read only yours.
##### element.Switch (the kit component an element of the kind is drawn by)
TypeScript / react:
```
export interface SwitchProps {
  initialValue: boolean;
  colors: SwitchColors;
  disabledColors: DisabledColors;
  size: SwitchSize;
  disabled: boolean;
  disabledOpacity: number;
  value?: boolean;
  onValueChange?: (next: boolean) => void;
  events?: {
    change?: (payload: unknown) => void;
  };
}
export function Switch(props: SwitchProps): JSX.Element {
```
Imports: import { type JSX, useState } from 'react';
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
Swift / swiftui:
```
struct Switch: View {
    var initialValue: Bool
    var colors: SkSwitchColors
    var disabledActiveColor: Color?
    var disabledActiveTrackColor: Color?
    var disabledInactiveThumbColor: Color?
    var disabledInactiveTrackColor: Color?
    var size: SkSwitchSize
    var disabled: Bool
    var disabledOpacity: CGFloat
    var value: Bool? = nil
    var onValueChange: ((Bool) -> Void)? = nil
    var onChange: ((Data) -> Void)? = nil

    @State var local: Bool? = nil

    /// The value: the bound field's, else the own one, else the initial one.
    var checked: Bool {
        value ?? local ?? initialValue
    }

    /// Turns the value over, writing it to the bound field and raising `change` with it.
    func toggle() {
        let next = !checked
        local = next
        onValueChange?(next)
        onChange?(skPayload(SwitchChangeEvent(value: next)))
    }
```
Imports: import Foundation; import SwiftUI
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
Every target language is shown: name the graph language to read only yours.
##### element.SwitchListTile (the kit component an element of the kind is drawn by)
TypeScript / react:
```
export interface SwitchListTileProps {
  initialValue: boolean;
  title: ReactNode;
  subtitle: ReactNode;
  titleStyle: SkStyle;
  subtitleStyle: SkStyle;
  controlPosition: string;
  colors: SwitchColors;
  size: SwitchSize;
  tileColor: string | null;
  dense: boolean;
  contentPadding: SkStyle;
  disabled: boolean;
  disabledOpacity: number;
  value?: boolean;
  onValueChange?: (next: boolean) => void;
  events?: {
    change?: (payload: unknown) => void;
  };
}
export function SwitchListTile(props: SwitchListTileProps): JSX.Element {
```
Imports: import { type CSSProperties, type JSX, type ReactNode, useState } from 'react';; import { css, type SkStyle } from './responsive';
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
Swift / swiftui:
```
struct SwitchListTile: View {
    var initialValue: Bool
    var title: String?
    var subtitle: String?
    var titleStyle: SkTextStyle
    var subtitleStyle: SkTextStyle
    var controlPosition: String
    var colors: SkSwitchColors
    var size: SkSwitchSize
    var tileColor: Color?
    var dense: Bool
    var contentPadding: SkInsets
    var disabled: Bool
    var disabledOpacity: CGFloat
    var value: Bool? = nil
    var onValueChange: ((Bool) -> Void)? = nil
    var onChange: ((Data) -> Void)? = nil

    @State var local: Bool? = nil

    /// The value: the bound field's, else the own one, else the initial one.
    var checked: Bool {
        value ?? local ?? initialValue
    }

    /// Turns the value over, writing it to the bound field and raising `change` with it.
    func toggle() {
        let next = !checked
        local = next
        onValueChange?(next)
        onChange?(skPayload(SwitchListTileChangeEvent(value: next)))
    }
```
Imports: import Foundation; import SwiftUI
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
Every target language is shown: name the graph language to read only yours.
##### element.ChoiceChips (the kit component an element of the kind is drawn by)
TypeScript / react:
```
export interface ChoiceChipsProps<T extends string | string[] = string> {
  options: readonly FormOptionInput[];
  initialValue: string | readonly string[] | null;
  multiSelect: boolean;
  disabled: boolean;
  disabledOpacity: number;
  chipSpacing: number;
  rowSpacing: number;
  alignment: string;
  selectedStyle: ChipLook;
  unselectedStyle: ChipLook;
  shadowColor: string | null;
  value?: T;
  onValueChange?: (next: T) => void;
  events?: {
    change?: (payload: unknown) => void;
  };
  error: boolean;
  errorText: string | null;
  errorStyle: SkStyle | null;
}
export function ChoiceChips<T extends string | string[] = string>(
  props: ChoiceChipsProps<T>,
): JSX.Element {
```
Imports: import { type JSX, type ReactNode, useId, useState } from 'react';; import { elevationShadow } from './Elevation';; import { FieldError, fieldInvalid } from './Fields';; import { IconGlyph } from './IconGlyph';; import { css, type SkStyle } from './responsive';
Runtime helpers: Elevation, IconGlyph, Fields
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
Swift / swiftui:
```
struct ChoiceChips: View {
    var error: Bool
    var errorText: String?
    var errorStyle: SkTextStyle?
    var errorColor: Color
    var options: [SkOption]
    var initialValue: [String]
    var multiSelect: Bool
    var disabled: Bool
    var disabledOpacity: CGFloat
    var chipSpacing: CGFloat
    var rowSpacing: CGFloat
    var alignment: String
    var selectedStyle: SkChipLook
    var unselectedStyle: SkChipLook
    var shadowColor: Color?
    var value: String? = nil
    var onValueChange: ((String) -> Void)? = nil
    var values: [String]? = nil
    var onValuesChange: (([String]) -> Void)? = nil
    var onChange: ((Data) -> Void)? = nil

    @State var local: [String]? = nil

    /// The selection: the bound field's, else the own one, else the initial one.
    var selected: [String] {
        values ?? value.map { skSelection($0) } ?? local ?? initialValue
    }

    /// Picks `picked`, toggled under `multiSelect`: writes the selection to the bound field
    /// and raises `change` with it.
    func choose(_ picked: String) {
        let next = multiSelect ? skToggled(selected, picked) : [picked]
        local = next
        onValuesChange?(next)
        onValueChange?(next.first ?? "")
        let ordered = options.map(\.value).filter { item in next.contains(item) }
        onChange?(skPayload(ChoiceChipsChangeEvent(value: picked, values: ordered)))
    }
```
Imports: import Foundation; import SwiftUI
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
Every target language is shown: name the graph language to read only yours.
##### element.Slider (the kit component an element of the kind is drawn by)
TypeScript / react:
```
export interface SliderProps {
  min: number;
  max: number;
  initialValue: number | null;
  step: number | null;
  divisions: number | null;
  activeColor: string;
  inactiveColor: string;
  thumbColor: string | null;
  disabledColor: string;
  trackHeight: number;
  thumbSize: number;
  showValue: boolean;
  roundValue: boolean;
  decimalPlaces: number;
  disabled: boolean;
  valueLabelDecoration: SkStyle;
  valueLabelStyle: SkStyle | null;
  value?: number;
  onValueChange?: (next: number) => void;
  events?: {
    change?: (payload: unknown) => void;
  };
}
export function Slider(props: SliderProps): JSX.Element {
```
Imports: import { type JSX, type PointerEvent, useState } from 'react';; import { css, type SkStyle } from './responsive';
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
Swift / swiftui:
```
struct Slider: View {
    var min: CGFloat
    var max: CGFloat
    var initialValue: CGFloat?
    var step: CGFloat?
    var divisions: CGFloat?
    var activeColor: Color
    var inactiveColor: Color
    var thumbColor: Color?
    var disabledColor: Color
    var trackHeight: CGFloat
    var thumbSize: CGFloat
    var showValue: Bool
    var roundValue: Bool
    var decimalPlaces: CGFloat
    var disabled: Bool
    var valueLabelDecoration: SkDecoration
    var valueLabelStyle: SkTextStyle?
    var value: Double? = nil
    var onValueChange: ((Double) -> Void)? = nil
    var onChange: ((Data) -> Void)? = nil

    @State var local: Double? = nil

    @State var dragging = false

    /// Moves the value to the step nearest `raw`, writing it and raising `change` with it.
    func write(_ raw: Double) {
        let low = Double(min)
        let high = Double(max)
        let current = value ?? local ?? initialValue.map { Double($0) } ?? low
        let size = skStepOf(min: low, max: high, step: step, divisions: divisions)
        let next = skSnapped(raw, min: low, max: high, step: size)
        if next != current {
            local = next
            onValueChange?(next)
            onChange?(skPayload(SliderChangeEvent(value: next)))
        }
    }
```
Imports: import Foundation; import SwiftUI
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
Every target language is shown: name the graph language to read only yours.
##### element.RatingBar (the kit component an element of the kind is drawn by)
TypeScript / react:
```
export interface RatingBarProps {
  interactive: boolean;
  initialValue: number | null;
  itemCount: number;
  itemSize: number;
  icon: IconRef;
  ratedColor: string;
  unratedColor: string;
  itemPadding: SkStyle;
  axis: string;
  allowHalf: boolean;
  starLabel: string | null;
  value?: number;
  onValueChange?: (next: number) => void;
  events?: {
    change?: (payload: unknown) => void;
  };
}
export function RatingBar(props: RatingBarProps): JSX.Element {
```
Imports: import { type JSX, type MouseEvent, useState } from 'react';; import { IconGlyph, type IconRef } from './IconGlyph';; import { localeEntry, useAppLanguage } from './Locale';; import { css, type SkStyle } from './responsive';
Runtime helpers: IconGlyph, Locale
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
Every target language is shown: name the graph language to read only yours.
##### element.PinCode (the kit component an element of the kind is drawn by)
TypeScript / react:
```
export interface PinCodeProps {
  length: number;
  keyboardType: string;
  entry: PinEntry;
  obscure: boolean;
  obscuringCharacter: string;
  blinkWhenObscuring: boolean;
  blinkDuration: number;
  hintCharacter: string | null;
  hintStyle: SkStyle | null;
  cellLabel: string | null;
  autofocus: boolean;
  autofill: boolean;
  readOnly: boolean;
  hapticFeedback: boolean;
  alignment: string;
  fieldShape: string;
  fieldWidth: number;
  fieldHeight: number;
  radius: number;
  borderWidth: number;
  colors: PinCellColors;
  backgroundColor: string | null;
  enableFill: boolean;
  showCursor: boolean;
  cursorColor: string;
  textStyle: SkStyle;
  errorBorderColor: string;
  errorBorderWidth: number;
  errorTextHeight: number;
  error: boolean;
  errorText: string | null;
  errorStyle: SkStyle | null;
  value?: string;
  onValueChange?: (next: string) => void;
  events?: {
    change?: (payload: unknown) => void;
    complete?: (payload: unknown) => void;
    focus?: () => void;
    blur?: () => void;
  };
}
export function PinCode(props: PinCodeProps): JSX.Element {
```
Imports: import { type CSSProperties, type HTMLAttributes, type JSX, useEffect, useId, useRef, useState } from 'react';; import { FieldError, fieldInvalid } from './Fields';; import { css, type SkStyle } from './responsive';
Runtime helpers: Fields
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
Every target language is shown: name the graph language to read only yours.
##### element.CountController (the kit component an element of the kind is drawn by)
TypeScript / react:
```
export interface CountControllerProps {
  initialValue: number | null;
  step: number;
  min: number | null;
  max: number | null;
  decrementIcon: CountIcon | null;
  incrementIcon: CountIcon | null;
  decrementLabel: string | null;
  incrementLabel: string | null;
  disabledIconColor: string;
  textStyle: SkStyle;
  value?: number;
  onValueChange?: (next: number) => void;
  events?: {
    countChange?: (payload: unknown) => void;
  };
}
export function CountController(props: CountControllerProps): JSX.Element {
```
Imports: import { type JSX, useState } from 'react';; import { IconGlyph, type IconRef } from './IconGlyph';; import { css, type SkStyle } from './responsive';
Runtime helpers: IconGlyph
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
Every target language is shown: name the graph language to read only yours.
##### element.ChoiceGroup (the kit component an element of the kind is drawn by)
TypeScript / react:
```
export interface ChoiceGroupProps<T extends string | string[] = string> {
  options: readonly ChoiceOptionInput[];
  multiSelect: boolean;
  allowDeselect: boolean;
  disabled: boolean;
  disabledOpacity: number;
  layout: string;
  columns: number;
  spacing: number;
  contentAlignment: string;
  indicator: string;
  indicatorPosition: string;
  equalHeights: boolean;
  indicatorSize: number | null;
  indicatorColor: string;
  unselectedIndicatorColor: string;
  indicatorCheckColor: string;
  badgeColor: string;
  badgeTextStyle: SkStyle;
  optionStyle: OptionLook;
  selectedStyle: OptionLook;
  value?: T;
  onValueChange?: (next: T) => void;
  events?: {
    change?: (payload: unknown) => void;
  };
  error: boolean;
  errorText: string | null;
  errorStyle: SkStyle | null;
}
export function ChoiceGroup<T extends string | string[] = string>(
  props: ChoiceGroupProps<T>,
): JSX.Element {
```
Imports: import { type CSSProperties, type JSX, type ReactNode, useId, useState } from 'react';; import { FieldError, fieldInvalid } from './Fields';; import { IconGlyph } from './IconGlyph';; import { css, type SkStyle } from './responsive';
Runtime helpers: IconGlyph, Fields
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
Every target language is shown: name the graph language to read only yours.
##### element.WheelPicker (the kit component an element of the kind is drawn by)
TypeScript / react:
```
export interface WheelPickerProps {
  columns: readonly WheelColumn[];
  itemHeight: number;
  visibleItems: number;
  spacing: number;
  textStyle: SkStyle;
  selectedTextStyle: SkStyle;
  selectionDecoration: SkStyle;
  fadeExtent: number;
  disabled: boolean;
  disabledOpacity: number;
  separator: ReactNode;
  separatorStyle: SkStyle | null;
  events?: {
    change?: (payload: unknown) => void;
  };
}
export function WheelPicker(props: WheelPickerProps): JSX.Element {
```
Imports: import { type CSSProperties, Fragment, type JSX, type ReactNode, useEffect, useRef, useState } from 'react';; import { css, type SkStyle } from './responsive';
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
Every target language is shown: name the graph language to read only yours.
##### element.DrawingPad (the kit component an element of the kind is drawn by)
TypeScript / react:
```
export interface DrawingPadProps {
  penColor: string;
  penStrokeWidth: number;
  backgroundColor: string;
  events?: {
    change?: (payload: unknown) => void;
  };
}
export function DrawingPad(props: DrawingPadProps): JSX.Element {
```
Imports: package signature_pad; import { type JSX, useEffect, useRef } from 'react';; import SignaturePad from 'signature_pad';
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
Every target language is shown: name the graph language to read only yours.
##### element.component (productItem (dsl-screen-kit-web))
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
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Home.tsx
import { ProductCardSizeCompact } from '../components/ProductCardSizeCompact.tsx';
import { Button } from '../elements/Button.tsx';
...
                    <Host
                      key={product.id}
                      id={"productItem"}
                      style={
                        {
                          position: "relative",
                          boxSizing: "border-box",
                          display: "flex",
                          flexDirection: "column",
                          minWidth: 0,
                          flexShrink: 0,
                        }
                      }
                    >
                      <ProductCardSizeCompact
                        input={{ "product": product }}
                        callbacks={{
                          onAdd: async (next) => {
                            cartStore.set(next);
                          },
                        }}
                        events={
                          {
                            opened: latestHandler(
                              latestHandlers,
                              `Home: element productItem: events.opened/${product.id}`,
                              async (event: { productId: string }) => {
                                let error: DslErrorView<any> | null = null;
                                try {
                                  nav.open({
                                    screen: DslScreenKitWebScreenKit.Product,
                                    input: { "productId": event.productId },
                                    callbacks: {},
                                    presentation: "push",
                                    transition: {
                                      kind: "slideLeft",
                                      duration: 300,
                                      curve: "easeInAndOut",
                                    },
                                  });
                                } catch (x1) {
                                  if (error === null) {
                                    error = catchError(x1, "Home: element productItem: events.opened", "route 0");
                                  }
                                }
                              },
                            ),
                          }
                        }
                        slots={
                          {
                            action: (
                              <Host
                                id={"productAdd"}
                                style={
                                  {
                                    position: "relative",
                                    boxSizing: "border-box",
                                    display: "flex",
                                    flexDirection: "column",
                                    minWidth: 0,
                                    flexShrink: 0,
                                  }
                                }
                              >
                                <Button
                                  text={"Add"}
                                  textStyle={
                                    {
                                      fontFamily: "Nunito",
                                      fontSize: "16px",
                                      fontWeight: 600,
                                      fontStyle: "normal",
                                      letterSpacing: "0px",
                                      lineHeight: 1.2,
                                      color: "var(--sk-color-info)",
                                    }
                                  }
                                  ownLabelColor={false}
                                  icon={null}
                                  iconPosition={"start"}
                                  iconSpacing={8}
                                  variant={"tonal"}
                                  decorated={false}
                                  padding={
                                    {
                                      paddingTop: "0px",
                                      paddingRight: "0px",
                                      paddingBottom: "0px",
                                      paddingLeft: "0px",
                                    }
                                  }
                                  elevation={0}
                                  disabled={false}
                                  loading={false}
                                  loadingIndicatorSize={16}
                                  loadingIndicatorThickness={2}
                                  disabledStyle={null}
                                  hoverStyle={null}
                                  shadowColor={null}
                                />
                              </Host>
                            ),
                          }
                        }
                      />
                    </Host>,
```
Imports: import { ProductCardSizeCompact } from '../components/ProductCardSizeCompact.tsx';; import { default as x1 } from '../../../assets/Logo-6856ef8d.png?url';; import { Host } from '../elements/Host.tsx';; import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { Button } from '../elements/Button.tsx';; import * as DslScreenKitWebScreenKit from '../app/screens.tsx';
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
Every target language is shown: name the graph language to read only yours.
Each placement shows one driver component.
##### driver.mui (mui.Stack (muiSection) (dsl-screen-kit-web))
DSL:
```
id: muiSection
element: driver
driver: mui
ref: mui.Stack
props:
  direction: '"column"'
  spacing: '"16px"'
children:
  - id: muiSearch
    element: driver
    driver: mui
    ref: mui.TextField
    props:
      label: '"Search with MUI"'
      variant: '"outlined"'
      value: ${state.query}
    children: []
    slots: {}
    events:
      change:
        assign:
          - path: query
            value: ${event.value}
        routes: []
  - id: muiCategory
    element: driver
    driver: mui
    ref: mui.Autocomplete
    props:
      options: '["all", "kitchen", "garden"]'
      value: ${state.category}
    children: []
    slots: {}
    events:
      change:
        assign:
          - path: category
            value: ${default(event.value, "all")}
        routes: []
  - id: muiBasketCard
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
  - id: muiSave
    element: driver
    driver: mui
    ref: mui.Button
    props:
      variant: '"contained"'
      disabled: ${state.notify}
    children:
      - id: muiSaveLabel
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
slots:
  divider:
    id: muiDivider
    element: driver
    driver: mui
    ref: mui.Divider
    props: {}
    children: []
    slots: {}
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Home.tsx
import {
  Autocomplete as MuiAutocomplete,
  Button as MuiButton,
  Card as MuiCard,
  CardHeader as MuiCardHeader,
  Divider as MuiDivider,
  Stack as MuiStack,
  TextField as MuiTextField,
} from '@mui/material';
...
  /**
   * @export
   * @interface MuiTextFieldChangeEvent
   */
  export interface MuiTextFieldChangeEvent {
    /**
     * @type {string}
     * @memberof MuiTextFieldChangeEvent
     */
    value: string;
  }

  export function MuiTextFieldChangeEventFromJSON(json: any): MuiTextFieldChangeEvent {
    return MuiTextFieldChangeEventFromJSONTyped(json, false);
  }

  export function MuiTextFieldChangeEventFromJSONTyped(
    json: any,
    ignoreDiscriminator: boolean,
  ): MuiTextFieldChangeEvent {
    if (json == null) {
      return json;
    }
    return {
      'value': json['value'],
    };
  }

  export function MuiTextFieldChangeEventToJSON(value?: MuiTextFieldChangeEvent | null): any {
    return MuiTextFieldChangeEventToJSONTyped(value, false);
  }

  export function MuiTextFieldChangeEventToJSONTyped(
    value?: MuiTextFieldChangeEvent | null,
    ignoreDiscriminator: boolean = false,
  ): any {
    if (value == null) {
      return value;
    }

    return {
      'value': value['value'],
    };
  }

  /**
   * @export
   * @interface Schema4
   */
  export interface Schema4 {
    /**
     * @type {string}
     * @memberof Schema4
     */
    value: string | null;
    /**
     * @type {'createOption' | 'selectOption' | 'removeOption' | 'clear' | 'blur'}
     * @memberof Schema4
     */
    reason: 'createOption' | 'selectOption' | 'removeOption' | 'clear' | 'blur';
  }

  export function Schema4FromJSON(json: any): Schema4 {
    return Schema4FromJSONTyped(json, false);
  }

  export function Schema4FromJSONTyped(json: any, ignoreDiscriminator: boolean): Schema4 {
    if (json == null) {
      return json;
    }
    return {
      'value': json['value'],
      'reason': json['reason'],
    };
  }

  export function Schema4ToJSON(value?: Schema4 | null): any {
    return Schema4ToJSONTyped(value, false);
  }

  export function Schema4ToJSONTyped(value?: Schema4 | null, ignoreDiscriminator: boolean = false): any {
    if (value == null) {
      return value;
    }

    return {
      'value': value['value'],
      'reason': value['reason'],
    };
  }

  export const schemaOfSchema4: import('zod').ZodType = z.lazy(() =>
    z.object({
      value: z.string().nullable(),
      reason: z.enum([
        "createOption",
        "selectOption",
        "removeOption",
        "clear",
        "blur",
      ]),
    }).strict(),
  );

  /**
   * Validate a JSON payload against the Schema4 schema and convert it.
   * Throws a ZodError describing the first mismatch.
   */
  export function Schema4Validate(json: any): Schema4 {
    schemaOfSchema4.parse(json);
    return Schema4FromJSON(json);
  }

  /**
   * Check whether a value satisfies the Schema4 schema.
   */
  export function instanceOfSchema4(value: any): value is Schema4 {
    return schemaOfSchema4.safeParse(value).success;
  }

  /**
   * The zero value of Schema4: every required field at the zero of its
   * own type, every optional field absent.
   */
  export function zeroOfSchema4(): Schema4 {
    return {
      value: null,
      reason: "createOption",
    };
  }

  /**
   * @export
   * @interface MuiAutocompleteChangeEvent
   */
  export interface MuiAutocompleteChangeEvent {
    /**
     * @type {string}
     * @memberof MuiAutocompleteChangeEvent
     */
    value: string | null;
    /**
     * @type {'createOption' | 'selectOption' | 'removeOption' | 'clear' | 'blur'}
     * @memberof MuiAutocompleteChangeEvent
     */
    reason: 'createOption' | 'selectOption' | 'removeOption' | 'clear' | 'blur';
  }

  export function MuiAutocompleteChangeEventFromJSON(json: any): MuiAutocompleteChangeEvent {
    return MuiAutocompleteChangeEventFromJSONTyped(json, false);
  }

  export function MuiAutocompleteChangeEventFromJSONTyped(
    json: any,
    ignoreDiscriminator: boolean,
  ): MuiAutocompleteChangeEvent {
    if (json == null) {
      return json;
    }
    return {
      'value': json['value'],
      'reason': json['reason'],
    };
  }

  export function MuiAutocompleteChangeEventToJSON(value?: MuiAutocompleteChangeEvent | null): any {
    return MuiAutocompleteChangeEventToJSONTyped(value, false);
  }

  export function MuiAutocompleteChangeEventToJSONTyped(
    value?: MuiAutocompleteChangeEvent | null,
    ignoreDiscriminator: boolean = false,
  ): any {
    if (value == null) {
      return value;
    }

    return {
      'value': value['value'],
      'reason': value['reason'],
    };
  }
...
            </Host>
            <Host
              id={"muiSection"}
              style={
                {
                  position: "relative",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
                }
              }
            >
              <MuiStack direction="column" spacing="16px" divider={<MuiDivider />}>
                <MuiTextField
                  label="Search with MUI"
                  variant="outlined"
                  value={state.query}
                  onChange={((x5) => async (x6: { target: { value: Schemas.MuiTextFieldChangeEvent['value'] } }) => {
                    await x5(Schemas.MuiTextFieldChangeEventToJSON({ value: x6.target.value }));
                  })(latestHandler(
                    latestHandlers,
                    "Home: element muiSearch: events.change",
                    async (x3: unknown) => {
                      let state: State = liveState.get();
                      const setState = (next: State | ((prev: State) => State)): void => {
                        state = typeof next === 'function' ? next(state) : next;
                        liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                      };
                      let error: DslErrorView<any> | null = null;
                      let event = Schemas.zeroOfSchema1();
                      try {
                        event = Schemas.Schema1FromJSON(runtime.validateSchema(Schemas.schemaOfSchema1, x3, 'event'));
                      } catch (x4) {
                        if (error === null) {
                          error = catchError(x4, "Home: element muiSearch: events.change", "seam");
                        }
                      }
                      try {
                        const x1 = event.value;
                        setState((prev) => ({ ...prev, query: x1 }));
                      } catch (x2) {
                        if (error === null) {
                          error = catchError(x2, "Home: element muiSearch: events.change", "assign query");
                        }
                      }
                    },
                  ))}
                />
                <MuiAutocomplete
                  options={["all", "kitchen", "garden"]}
                  value={state.category}
                  renderInput={(x7) => <MuiTextField {...x7} />}
                  onChange={((x8) => async (x9: unknown, x10: Schemas.MuiAutocompleteChangeEvent['value'], x11: Schemas.MuiAutocompleteChangeEvent['reason']) => {
                    await x8(Schemas.MuiAutocompleteChangeEventToJSON({ value: x10, reason: x11 }));
                  })(latestHandler(
                    latestHandlers,
                    "Home: element muiCategory: events.change",
                    async (x3: unknown) => {
                      let state: State = liveState.get();
                      const setState = (next: State | ((prev: State) => State)): void => {
                        state = typeof next === 'function' ? next(state) : next;
                        liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                      };
                      let error: DslErrorView<any> | null = null;
                      let event = Schemas.zeroOfSchema4();
                      try {
                        event = Schemas.Schema4FromJSON(runtime.validateSchema(Schemas.schemaOfSchema4, x3, 'event'));
                      } catch (x4) {
                        if (error === null) {
                          error = catchError(x4, "Home: element muiCategory: events.change", "seam");
                        }
                      }
                      try {
                        const x1 = (event.value ?? "all");
                        setState((prev) => ({ ...prev, category: x1 }));
                      } catch (x2) {
                        if (error === null) {
                          error = catchError(x2, "Home: element muiCategory: events.change", "assign category");
                        }
                      }
                    },
                  ))}
                />
                <MuiCard variant="outlined">
                  <MuiCardHeader
                    title="Basket"
                    subheader={String(cartStore.value.count) + " items"}
                    action={(
                      <Host
                        id={"muiBasketBadge"}
                        style={
                          {
                            position: "relative",
                            boxSizing: "border-box",
                            display: "flex",
                            flexDirection: "column",
                            minWidth: 0,
                          }
                        }
                      >
                        <TextElement
                          text={String(cartStore.value.count)}
                          style={
                            {
                              fontFamily: "Nunito Sans",
                              fontSize: "14px",
                              fontWeight: 400,
                              fontStyle: "normal",
                              letterSpacing: "0px",
                              lineHeight: 1.5,
                              color: "var(--sk-color-primaryText)",
                            }
                          }
                          paragraphSpacing={0}
                          maxLines={null}
                          overflow={"clip"}
                          softWrap={true}
                          autoSize={false}
                          minFontSize={null}
                          maxCharacters={null}
                          selectable={false}
                          numberFormat={null}
                          dateFormat={null}
                          gradient={null}
                          transition={null}
                          verticalAlign={"top"}
                        />
                      </Host>
                    )}
                    avatar={(
                      <Host
                        id={"muiBasketAvatar"}
                        style={
                          {
                            position: "relative",
                            boxSizing: "border-box",
                            display: "flex",
                            flexDirection: "column",
                            minWidth: 0,
                          }
                        }
                      >
                        <Icon icon={{ icon: { set: "material", name: "shopping_basket" }, size: 24, color: null }} />
                      </Host>
                    )}
                  />
                </MuiCard>
                <MuiButton
                  variant="contained"
                  disabled={state.notify}
                  onClick={latestHandler(
                    latestHandlers,
                    "Home: element muiSave: events.click",
                    async () => {
                      let state: State = liveState.get();
                      const setState = (next: State | ((prev: State) => State)): void => {
                        state = typeof next === 'function' ? next(state) : next;
                        liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                      };
                      let error: DslErrorView<any> | null = null;
                      try {
                        const x1 = true;
                        setState((prev) => ({ ...prev, showSnack: x1 }));
                      } catch (x2) {
                        if (error === null) {
                          error = catchError(x2, "Home: element muiSave: events.click", "assign showSnack");
                        }
                      }
                    },
                  )}
                >
                  <Host
                    id={"muiSaveLabel"}
                    style={
                      {
                        position: "relative",
                        boxSizing: "border-box",
                        display: "flex",
                        flexDirection: "column",
                        minWidth: 0,
                      }
                    }
                  >
                    <TextElement
                      text={"Save preferences"}
                      style={
                        {
                          fontFamily: "Nunito Sans",
                          fontSize: "14px",
                          fontWeight: 400,
                          fontStyle: "normal",
                          letterSpacing: "0px",
                          lineHeight: 1.5,
                          color: "var(--sk-color-primaryText)",
                        }
                      }
                      paragraphSpacing={0}
                      maxLines={null}
                      overflow={"clip"}
                      softWrap={true}
                      autoSize={false}
                      minFontSize={null}
                      maxCharacters={null}
                      selectable={false}
                      numberFormat={null}
                      dateFormat={null}
                      gradient={null}
                      transition={null}
                      verticalAlign={"top"}
                    />
                  </Host>
                </MuiButton>
              </MuiStack>
```
Imports: import { Autocomplete as MuiAutocomplete, Button as MuiButton, Card as MuiCard, CardHeader as MuiCardHeader, Divider as MuiDivider, Stack as MuiStack, TextField as MuiTextField } from '@mui/material';; import { default as x1 } from '../../../assets/Logo-6856ef8d.png?url';; import { Host } from '../elements/Host.tsx';; import { Text as TextElement } from '../elements/Text.tsx';; import { Icon } from '../elements/Icon.tsx';; import { Stack } from '../elements/Stack.tsx';; import { default as x3 } from '../../../assets/Hero-16affadf.lottie?url';; import { TextField } from '../elements/TextField.tsx';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { Button } from '../elements/Button.tsx';; import { Card } from '../elements/Card.tsx';; import { default as x4 } from '../../../assets/Guide-6c308e65.pdf?url';
Runtime helpers: validateSchema
##### driver.mui (mui.TextField (muiSearch) (dsl-screen-kit-web))
DSL:
```
id: muiSearch
element: driver
driver: mui
ref: mui.TextField
props:
  label: '"Search with MUI"'
  variant: '"outlined"'
  value: ${state.query}
children: []
slots: {}
events:
  change:
    assign:
      - path: query
        value: ${event.value}
    routes: []
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Home.tsx
   * @interface MuiTextFieldChangeEvent
   */
  export interface MuiTextFieldChangeEvent {
    /**
     * @type {string}
     * @memberof MuiTextFieldChangeEvent
     */
    value: string;
  }

  export function MuiTextFieldChangeEventFromJSON(json: any): MuiTextFieldChangeEvent {
    return MuiTextFieldChangeEventFromJSONTyped(json, false);
  }

  export function MuiTextFieldChangeEventFromJSONTyped(
    json: any,
    ignoreDiscriminator: boolean,
  ): MuiTextFieldChangeEvent {
    if (json == null) {
      return json;
    }
    return {
      'value': json['value'],
    };
  }

  export function MuiTextFieldChangeEventToJSON(value?: MuiTextFieldChangeEvent | null): any {
    return MuiTextFieldChangeEventToJSONTyped(value, false);
  }

  export function MuiTextFieldChangeEventToJSONTyped(
    value?: MuiTextFieldChangeEvent | null,
    ignoreDiscriminator: boolean = false,
  ): any {
    if (value == null) {
      return value;
    }

    return {
      'value': value['value'],
    };
  }

  /**
   * @export
...
                <MuiTextField
                  label="Search with MUI"
                  variant="outlined"
                  value={state.query}
                  onChange={((x5) => async (x6: { target: { value: Schemas.MuiTextFieldChangeEvent['value'] } }) => {
                    await x5(Schemas.MuiTextFieldChangeEventToJSON({ value: x6.target.value }));
                  })(latestHandler(
                    latestHandlers,
                    "Home: element muiSearch: events.change",
                    async (x3: unknown) => {
                      let state: State = liveState.get();
                      const setState = (next: State | ((prev: State) => State)): void => {
                        state = typeof next === 'function' ? next(state) : next;
                        liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                      };
                      let error: DslErrorView<any> | null = null;
                      let event = Schemas.zeroOfSchema1();
                      try {
                        event = Schemas.Schema1FromJSON(runtime.validateSchema(Schemas.schemaOfSchema1, x3, 'event'));
                      } catch (x4) {
                        if (error === null) {
                          error = catchError(x4, "Home: element muiSearch: events.change", "seam");
                        }
                      }
                      try {
                        const x1 = event.value;
                        setState((prev) => ({ ...prev, query: x1 }));
                      } catch (x2) {
                        if (error === null) {
                          error = catchError(x2, "Home: element muiSearch: events.change", "assign query");
                        }
                      }
                    },
                  ))}
                />
...
                  renderInput={(x7) => <MuiTextField {...x7} />}
                  onChange={((x8) => async (x9: unknown, x10: Schemas.MuiAutocompleteChangeEvent['value'], x11: Schemas.MuiAutocompleteChangeEvent['reason']) => {
                    await x8(Schemas.MuiAutocompleteChangeEventToJSON({ value: x10, reason: x11 }));
```
Imports: import { default as x1 } from '../../../assets/Logo-6856ef8d.png?url';; import { default as x3 } from '../../../assets/Hero-16affadf.lottie?url';; import { runtime } from '../../../runtime/index.ts';; import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { default as x4 } from '../../../assets/Guide-6c308e65.pdf?url';; import { Autocomplete as MuiAutocomplete, Button as MuiButton, Card as MuiCard, CardHeader as MuiCardHeader, Divider as MuiDivider, Stack as MuiStack, TextField as MuiTextField } from '@mui/material';
Runtime helpers: validateSchema
##### driver.mui (mui.Autocomplete (muiCategory) (dsl-screen-kit-web))
DSL:
```
id: muiCategory
element: driver
driver: mui
ref: mui.Autocomplete
props:
  options: '["all", "kitchen", "garden"]'
  value: ${state.category}
children: []
slots: {}
events:
  change:
    assign:
      - path: category
        value: ${default(event.value, "all")}
    routes: []
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Home.tsx
  Autocomplete as MuiAutocomplete,
...
  /**
   * @export
   * @interface Schema4
   */
  export interface Schema4 {
    /**
     * @type {string}
     * @memberof Schema4
     */
    value: string | null;
    /**
     * @type {'createOption' | 'selectOption' | 'removeOption' | 'clear' | 'blur'}
     * @memberof Schema4
     */
    reason: 'createOption' | 'selectOption' | 'removeOption' | 'clear' | 'blur';
  }

  export function Schema4FromJSON(json: any): Schema4 {
    return Schema4FromJSONTyped(json, false);
  }

  export function Schema4FromJSONTyped(json: any, ignoreDiscriminator: boolean): Schema4 {
    if (json == null) {
      return json;
    }
    return {
      'value': json['value'],
      'reason': json['reason'],
    };
  }

  export function Schema4ToJSON(value?: Schema4 | null): any {
    return Schema4ToJSONTyped(value, false);
  }

  export function Schema4ToJSONTyped(value?: Schema4 | null, ignoreDiscriminator: boolean = false): any {
    if (value == null) {
      return value;
    }

    return {
      'value': value['value'],
      'reason': value['reason'],
    };
  }

  export const schemaOfSchema4: import('zod').ZodType = z.lazy(() =>
    z.object({
      value: z.string().nullable(),
      reason: z.enum([
        "createOption",
        "selectOption",
        "removeOption",
        "clear",
        "blur",
      ]),
    }).strict(),
  );

  /**
   * Validate a JSON payload against the Schema4 schema and convert it.
   * Throws a ZodError describing the first mismatch.
   */
  export function Schema4Validate(json: any): Schema4 {
    schemaOfSchema4.parse(json);
    return Schema4FromJSON(json);
  }

  /**
   * Check whether a value satisfies the Schema4 schema.
   */
  export function instanceOfSchema4(value: any): value is Schema4 {
    return schemaOfSchema4.safeParse(value).success;
  }

  /**
   * The zero value of Schema4: every required field at the zero of its
   * own type, every optional field absent.
   */
  export function zeroOfSchema4(): Schema4 {
    return {
      value: null,
      reason: "createOption",
    };
  }

  /**
   * @export
   * @interface MuiAutocompleteChangeEvent
   */
  export interface MuiAutocompleteChangeEvent {
    /**
     * @type {string}
     * @memberof MuiAutocompleteChangeEvent
     */
    value: string | null;
    /**
     * @type {'createOption' | 'selectOption' | 'removeOption' | 'clear' | 'blur'}
     * @memberof MuiAutocompleteChangeEvent
     */
    reason: 'createOption' | 'selectOption' | 'removeOption' | 'clear' | 'blur';
  }

  export function MuiAutocompleteChangeEventFromJSON(json: any): MuiAutocompleteChangeEvent {
    return MuiAutocompleteChangeEventFromJSONTyped(json, false);
  }

  export function MuiAutocompleteChangeEventFromJSONTyped(
    json: any,
    ignoreDiscriminator: boolean,
  ): MuiAutocompleteChangeEvent {
    if (json == null) {
      return json;
    }
    return {
      'value': json['value'],
      'reason': json['reason'],
    };
  }

  export function MuiAutocompleteChangeEventToJSON(value?: MuiAutocompleteChangeEvent | null): any {
    return MuiAutocompleteChangeEventToJSONTyped(value, false);
  }

  export function MuiAutocompleteChangeEventToJSONTyped(
    value?: MuiAutocompleteChangeEvent | null,
    ignoreDiscriminator: boolean = false,
  ): any {
    if (value == null) {
      return value;
    }

    return {
      'value': value['value'],
      'reason': value['reason'],
    };
  }
...
                        }
                      }
                    },
                  ))}
                />
                <MuiAutocomplete
                  options={["all", "kitchen", "garden"]}
                  value={state.category}
                  renderInput={(x7) => <MuiTextField {...x7} />}
                  onChange={((x8) => async (x9: unknown, x10: Schemas.MuiAutocompleteChangeEvent['value'], x11: Schemas.MuiAutocompleteChangeEvent['reason']) => {
                    await x8(Schemas.MuiAutocompleteChangeEventToJSON({ value: x10, reason: x11 }));
                  })(latestHandler(
                    latestHandlers,
                    "Home: element muiCategory: events.change",
                    async (x3: unknown) => {
                      let state: State = liveState.get();
                      const setState = (next: State | ((prev: State) => State)): void => {
                        state = typeof next === 'function' ? next(state) : next;
                        liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                      };
                      let error: DslErrorView<any> | null = null;
                      let event = Schemas.zeroOfSchema4();
                      try {
                        event = Schemas.Schema4FromJSON(runtime.validateSchema(Schemas.schemaOfSchema4, x3, 'event'));
                      } catch (x4) {
                        if (error === null) {
                          error = catchError(x4, "Home: element muiCategory: events.change", "seam");
                        }
                      }
                      try {
                        const x1 = (event.value ?? "all");
                        setState((prev) => ({ ...prev, category: x1 }));
                      } catch (x2) {
                        if (error === null) {
                          error = catchError(x2, "Home: element muiCategory: events.change", "assign category");
```
Imports: import { Autocomplete as MuiAutocomplete, Button as MuiButton, Card as MuiCard, CardHeader as MuiCardHeader, Divider as MuiDivider, Stack as MuiStack, TextField as MuiTextField } from '@mui/material';; import { default as x1 } from '../../../assets/Logo-6856ef8d.png?url';; import { default as x3 } from '../../../assets/Hero-16affadf.lottie?url';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { default as x4 } from '../../../assets/Guide-6c308e65.pdf?url';
Runtime helpers: validateSchema
##### driver.mui (mui.Card (muiBasketCard) (dsl-screen-kit-web))
DSL:
```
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
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Home.tsx
  Card as MuiCard,
  CardHeader as MuiCardHeader,
...
                <MuiCard variant="outlined">
                  <MuiCardHeader
                    title="Basket"
                    subheader={String(cartStore.value.count) + " items"}
                    action={(
                      <Host
                        id={"muiBasketBadge"}
                        style={
                          {
                            position: "relative",
                            boxSizing: "border-box",
                            display: "flex",
                            flexDirection: "column",
                            minWidth: 0,
                          }
                        }
                      >
                        <TextElement
                          text={String(cartStore.value.count)}
                          style={
                            {
                              fontFamily: "Nunito Sans",
                              fontSize: "14px",
                              fontWeight: 400,
                              fontStyle: "normal",
                              letterSpacing: "0px",
                              lineHeight: 1.5,
                              color: "var(--sk-color-primaryText)",
                            }
                          }
                          paragraphSpacing={0}
                          maxLines={null}
                          overflow={"clip"}
                          softWrap={true}
                          autoSize={false}
                          minFontSize={null}
                          maxCharacters={null}
                          selectable={false}
                          numberFormat={null}
                          dateFormat={null}
                          gradient={null}
                          transition={null}
                          verticalAlign={"top"}
                        />
                      </Host>
                    )}
                    avatar={(
                      <Host
                        id={"muiBasketAvatar"}
                        style={
                          {
                            position: "relative",
                            boxSizing: "border-box",
                            display: "flex",
                            flexDirection: "column",
                            minWidth: 0,
                          }
                        }
                      >
                        <Icon icon={{ icon: { set: "material", name: "shopping_basket" }, size: 24, color: null }} />
                      </Host>
                    )}
                  />
                </MuiCard>
```
Imports: import { Autocomplete as MuiAutocomplete, Button as MuiButton, Card as MuiCard, CardHeader as MuiCardHeader, Divider as MuiDivider, Stack as MuiStack, TextField as MuiTextField } from '@mui/material';; import { Host } from '../elements/Host.tsx';; import { Text as TextElement } from '../elements/Text.tsx';; import { Icon } from '../elements/Icon.tsx';; import { Card } from '../elements/Card.tsx';
##### driver.mui (mui.CardHeader (muiBasketHeader) (dsl-screen-kit-web))
DSL:
```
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
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Home.tsx
  CardHeader as MuiCardHeader,
...
                <MuiCard variant="outlined">
                  <MuiCardHeader
                    title="Basket"
                    subheader={String(cartStore.value.count) + " items"}
                    action={(
                      <Host
                        id={"muiBasketBadge"}
                        style={
                          {
                            position: "relative",
                            boxSizing: "border-box",
                            display: "flex",
                            flexDirection: "column",
                            minWidth: 0,
                          }
                        }
                      >
                        <TextElement
                          text={String(cartStore.value.count)}
                          style={
                            {
                              fontFamily: "Nunito Sans",
                              fontSize: "14px",
                              fontWeight: 400,
                              fontStyle: "normal",
                              letterSpacing: "0px",
                              lineHeight: 1.5,
                              color: "var(--sk-color-primaryText)",
                            }
                          }
                          paragraphSpacing={0}
                          maxLines={null}
                          overflow={"clip"}
                          softWrap={true}
                          autoSize={false}
                          minFontSize={null}
                          maxCharacters={null}
                          selectable={false}
                          numberFormat={null}
                          dateFormat={null}
                          gradient={null}
                          transition={null}
                          verticalAlign={"top"}
                        />
                      </Host>
                    )}
                    avatar={(
                      <Host
                        id={"muiBasketAvatar"}
                        style={
                          {
                            position: "relative",
                            boxSizing: "border-box",
                            display: "flex",
                            flexDirection: "column",
                            minWidth: 0,
                          }
                        }
                      >
                        <Icon icon={{ icon: { set: "material", name: "shopping_basket" }, size: 24, color: null }} />
                      </Host>
                    )}
                  />
                </MuiCard>
```
Imports: import { Autocomplete as MuiAutocomplete, Button as MuiButton, Card as MuiCard, CardHeader as MuiCardHeader, Divider as MuiDivider, Stack as MuiStack, TextField as MuiTextField } from '@mui/material';; import { Host } from '../elements/Host.tsx';; import { Text as TextElement } from '../elements/Text.tsx';; import { Icon } from '../elements/Icon.tsx';
##### driver.mui (mui.Button (muiSave) (dsl-screen-kit-web))
DSL:
```
id: muiSave
element: driver
driver: mui
ref: mui.Button
props:
  variant: '"contained"'
  disabled: ${state.notify}
children:
  - id: muiSaveLabel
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
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Home.tsx
  Button as MuiButton,
...
                <MuiButton
                  variant="contained"
                  disabled={state.notify}
                  onClick={latestHandler(
                    latestHandlers,
                    "Home: element muiSave: events.click",
                    async () => {
                      let state: State = liveState.get();
                      const setState = (next: State | ((prev: State) => State)): void => {
                        state = typeof next === 'function' ? next(state) : next;
                        liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                      };
                      let error: DslErrorView<any> | null = null;
                      try {
                        const x1 = true;
                        setState((prev) => ({ ...prev, showSnack: x1 }));
                      } catch (x2) {
                        if (error === null) {
                          error = catchError(x2, "Home: element muiSave: events.click", "assign showSnack");
                        }
                      }
                    },
                  )}
                >
                  <Host
                    id={"muiSaveLabel"}
                    style={
                      {
                        position: "relative",
                        boxSizing: "border-box",
                        display: "flex",
                        flexDirection: "column",
                        minWidth: 0,
                      }
                    }
                  >
                    <TextElement
                      text={"Save preferences"}
                      style={
                        {
                          fontFamily: "Nunito Sans",
                          fontSize: "14px",
                          fontWeight: 400,
                          fontStyle: "normal",
                          letterSpacing: "0px",
                          lineHeight: 1.5,
                          color: "var(--sk-color-primaryText)",
                        }
                      }
                      paragraphSpacing={0}
                      maxLines={null}
                      overflow={"clip"}
                      softWrap={true}
                      autoSize={false}
                      minFontSize={null}
                      maxCharacters={null}
                      selectable={false}
                      numberFormat={null}
                      dateFormat={null}
                      gradient={null}
                      transition={null}
                      verticalAlign={"top"}
                    />
                  </Host>
                </MuiButton>
```
Imports: import { Autocomplete as MuiAutocomplete, Button as MuiButton, Card as MuiCard, CardHeader as MuiCardHeader, Divider as MuiDivider, Stack as MuiStack, TextField as MuiTextField } from '@mui/material';; import { default as x1 } from '../../../assets/Logo-6856ef8d.png?url';; import { Host } from '../elements/Host.tsx';; import { Text as TextElement } from '../elements/Text.tsx';; import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { Button } from '../elements/Button.tsx';
##### driver.mui (mui.Divider (muiDivider) (dsl-screen-kit-web))
DSL:
```
id: muiDivider
element: driver
driver: mui
ref: mui.Divider
props: {}
children: []
slots: {}
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Home.tsx
  Divider as MuiDivider,
...
              <MuiStack direction="column" spacing="16px" divider={<MuiDivider />}>
```
Imports: import { Autocomplete as MuiAutocomplete, Button as MuiButton, Card as MuiCard, CardHeader as MuiCardHeader, Divider as MuiDivider, Stack as MuiStack, TextField as MuiTextField } from '@mui/material';
##### driver.mui (mui.ButtonBase (showroomPress) (dsl-screen-kit-web))
DSL:
```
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
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Showroom.tsx
  ButtonBase as MuiButtonBase,
...
              <MuiButtonBase
                focusRipple={true}
                disabled={false}
                onClick={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomPress: events.click",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = state.shown === false;
                      setState((prev) => ({ ...prev, shown: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomPress: events.click", "assign shown");
                      }
                    }
                  },
                )}
                onFocusVisible={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomPress: events.focusVisible",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "focusVisible";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomPress: events.focusVisible", "assign phase");
                      }
                    }
                  },
                )}
              >
                <Host
                  id={"showroomPressLabel"}
                  style={
                    {
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                    }
                  }
                >
                  <TextElement
                    text={"Show the panels"}
                    style={
                      {
                        fontFamily: "Nunito Sans",
                        fontSize: "14px",
                        fontWeight: 400,
                        fontStyle: "normal",
                        letterSpacing: "0px",
                        lineHeight: 1.5,
                        color: "var(--sk-color-primaryText)",
                      }
                    }
                    paragraphSpacing={0}
                    maxLines={null}
                    overflow={"clip"}
                    softWrap={true}
                    autoSize={false}
                    minFontSize={null}
                    maxCharacters={null}
                    selectable={false}
                    numberFormat={null}
                    dateFormat={null}
                    gradient={null}
                    transition={null}
                    verticalAlign={"top"}
                  />
                </Host>
              </MuiButtonBase>
```
Imports: import { Autocomplete as MuiAutocomplete, Backdrop as MuiBackdrop, Button as MuiButton, ButtonBase as MuiButtonBase, Collapse as MuiCollapse, Fade as MuiFade, FilledInput as MuiFilledInput, Grow as MuiGrow, Input as MuiInput, InputAdornment as MuiInputAdornment, InputBase as MuiInputBase, MenuItem as MuiMenuItem, Modal as MuiModal, OutlinedInput as MuiOutlinedInput, Paper as MuiPaper, Select as MuiSelect, Slide as MuiSlide, Stack as MuiStack, Tab as MuiTab, TabScrollButton as MuiTabScrollButton, Table as MuiTable, TableBody as MuiTableBody, TableCell as MuiTableCell, TableHead as MuiTableHead, TableRow as MuiTableRow, Tabs as MuiTabs, TextField as MuiTextField, TextareaAutosize as MuiTextareaAutosize, Zoom as MuiZoom } from '@mui/material';; import { Text as TextElement } from '../elements/Text.tsx';; import { Host } from '../elements/Host.tsx';; import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';
##### driver.mui (mui.Collapse (showroomCollapse) (dsl-screen-kit-web))
DSL:
```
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
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Showroom.tsx
  Collapse as MuiCollapse,
...
              <MuiCollapse
                in={state.shown}
                orientation="vertical"
                collapsedSize="0px"
                timeout="auto"
                unmountOnExit={false}
                onEnter={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomCollapse: events.enter",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "enter";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomCollapse: events.enter", "assign phase");
                      }
                    }
                  },
                )}
                onEntering={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomCollapse: events.entering",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "entering";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomCollapse: events.entering", "assign phase");
                      }
                    }
                  },
                )}
                onEntered={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomCollapse: events.entered",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "entered";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomCollapse: events.entered", "assign phase");
                      }
                    }
                  },
                )}
                onExit={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomCollapse: events.exit",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "exit";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomCollapse: events.exit", "assign phase");
                      }
                    }
                  },
                )}
                onExiting={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomCollapse: events.exiting",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "exiting";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomCollapse: events.exiting", "assign phase");
                      }
                    }
                  },
                )}
                onExited={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomCollapse: events.exited",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "exited";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomCollapse: events.exited", "assign phase");
                      }
                    }
                  },
                )}
              >
                <Host
                  id={"showroomCollapseText"}
                  style={
                    {
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                    }
                  }
                >
                  <TextElement
                    text={"Delivery is free over USD 50"}
                    style={
                      {
                        fontFamily: "Nunito Sans",
                        fontSize: "14px",
                        fontWeight: 400,
                        fontStyle: "normal",
                        letterSpacing: "0px",
                        lineHeight: 1.5,
                        color: "var(--sk-color-primaryText)",
                      }
                    }
                    paragraphSpacing={0}
                    maxLines={null}
                    overflow={"clip"}
                    softWrap={true}
                    autoSize={false}
                    minFontSize={null}
                    maxCharacters={null}
                    selectable={false}
                    numberFormat={null}
                    dateFormat={null}
                    gradient={null}
                    transition={null}
                    verticalAlign={"top"}
                  />
                </Host>
              </MuiCollapse>
```
Imports: import { Autocomplete as MuiAutocomplete, Backdrop as MuiBackdrop, Button as MuiButton, ButtonBase as MuiButtonBase, Collapse as MuiCollapse, Fade as MuiFade, FilledInput as MuiFilledInput, Grow as MuiGrow, Input as MuiInput, InputAdornment as MuiInputAdornment, InputBase as MuiInputBase, MenuItem as MuiMenuItem, Modal as MuiModal, OutlinedInput as MuiOutlinedInput, Paper as MuiPaper, Select as MuiSelect, Slide as MuiSlide, Stack as MuiStack, Tab as MuiTab, TabScrollButton as MuiTabScrollButton, Table as MuiTable, TableBody as MuiTableBody, TableCell as MuiTableCell, TableHead as MuiTableHead, TableRow as MuiTableRow, Tabs as MuiTabs, TextField as MuiTextField, TextareaAutosize as MuiTextareaAutosize, Zoom as MuiZoom } from '@mui/material';; import { Text as TextElement } from '../elements/Text.tsx';; import { Host } from '../elements/Host.tsx';; import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';
##### driver.mui (mui.Fade (showroomFade) (dsl-screen-kit-web))
DSL:
```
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
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Showroom.tsx
  Fade as MuiFade,
...
              <MuiFade
                in={state.shown}
                timeout={300}
                easing="ease-in-out"
                onEnter={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomFade: events.enter",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "enter";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomFade: events.enter", "assign phase");
                      }
                    }
                  },
                )}
                onEntering={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomFade: events.entering",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "entering";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomFade: events.entering", "assign phase");
                      }
                    }
                  },
                )}
                onEntered={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomFade: events.entered",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "entered";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomFade: events.entered", "assign phase");
                      }
                    }
                  },
                )}
                onExit={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomFade: events.exit",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "exit";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomFade: events.exit", "assign phase");
                      }
                    }
                  },
                )}
                onExiting={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomFade: events.exiting",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "exiting";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomFade: events.exiting", "assign phase");
                      }
                    }
                  },
                )}
                onExited={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomFade: events.exited",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "exited";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomFade: events.exited", "assign phase");
                      }
                    }
                  },
                )}
              >
                <Host
                  id={"showroomFadeText"}
                  style={
                    {
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                    }
                  }
                >
                  <TextElement
                    text={"Fades in"}
                    style={
                      {
                        fontFamily: "Nunito Sans",
                        fontSize: "14px",
                        fontWeight: 400,
                        fontStyle: "normal",
                        letterSpacing: "0px",
                        lineHeight: 1.5,
                        color: "var(--sk-color-primaryText)",
                      }
                    }
                    paragraphSpacing={0}
                    maxLines={null}
                    overflow={"clip"}
                    softWrap={true}
                    autoSize={false}
                    minFontSize={null}
                    maxCharacters={null}
                    selectable={false}
                    numberFormat={null}
                    dateFormat={null}
                    gradient={null}
                    transition={null}
                    verticalAlign={"top"}
                  />
                </Host>
              </MuiFade>
```
Imports: import { Autocomplete as MuiAutocomplete, Backdrop as MuiBackdrop, Button as MuiButton, ButtonBase as MuiButtonBase, Collapse as MuiCollapse, Fade as MuiFade, FilledInput as MuiFilledInput, Grow as MuiGrow, Input as MuiInput, InputAdornment as MuiInputAdornment, InputBase as MuiInputBase, MenuItem as MuiMenuItem, Modal as MuiModal, OutlinedInput as MuiOutlinedInput, Paper as MuiPaper, Select as MuiSelect, Slide as MuiSlide, Stack as MuiStack, Tab as MuiTab, TabScrollButton as MuiTabScrollButton, Table as MuiTable, TableBody as MuiTableBody, TableCell as MuiTableCell, TableHead as MuiTableHead, TableRow as MuiTableRow, Tabs as MuiTabs, TextField as MuiTextField, TextareaAutosize as MuiTextareaAutosize, Zoom as MuiZoom } from '@mui/material';; import { Text as TextElement } from '../elements/Text.tsx';; import { Host } from '../elements/Host.tsx';; import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';
##### driver.mui (mui.Grow (showroomGrow) (dsl-screen-kit-web))
DSL:
```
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
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Showroom.tsx
  Grow as MuiGrow,
...
              <MuiGrow
                in={state.shown}
                timeout="auto"
                appear={true}
                onEnter={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomGrow: events.enter",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "enter";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomGrow: events.enter", "assign phase");
                      }
                    }
                  },
                )}
                onEntering={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomGrow: events.entering",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "entering";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomGrow: events.entering", "assign phase");
                      }
                    }
                  },
                )}
                onEntered={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomGrow: events.entered",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "entered";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomGrow: events.entered", "assign phase");
                      }
                    }
                  },
                )}
                onExit={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomGrow: events.exit",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "exit";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomGrow: events.exit", "assign phase");
                      }
                    }
                  },
                )}
                onExiting={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomGrow: events.exiting",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "exiting";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomGrow: events.exiting", "assign phase");
                      }
                    }
                  },
                )}
                onExited={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomGrow: events.exited",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "exited";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomGrow: events.exited", "assign phase");
                      }
                    }
                  },
                )}
              >
                <Host
                  id={"showroomGrowText"}
                  style={
                    {
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                    }
                  }
                >
                  <TextElement
                    text={"Grows in"}
                    style={
                      {
                        fontFamily: "Nunito Sans",
                        fontSize: "14px",
                        fontWeight: 400,
                        fontStyle: "normal",
                        letterSpacing: "0px",
                        lineHeight: 1.5,
                        color: "var(--sk-color-primaryText)",
                      }
                    }
                    paragraphSpacing={0}
                    maxLines={null}
                    overflow={"clip"}
                    softWrap={true}
                    autoSize={false}
                    minFontSize={null}
                    maxCharacters={null}
                    selectable={false}
                    numberFormat={null}
                    dateFormat={null}
                    gradient={null}
                    transition={null}
                    verticalAlign={"top"}
                  />
                </Host>
              </MuiGrow>
```
Imports: import { Autocomplete as MuiAutocomplete, Backdrop as MuiBackdrop, Button as MuiButton, ButtonBase as MuiButtonBase, Collapse as MuiCollapse, Fade as MuiFade, FilledInput as MuiFilledInput, Grow as MuiGrow, Input as MuiInput, InputAdornment as MuiInputAdornment, InputBase as MuiInputBase, MenuItem as MuiMenuItem, Modal as MuiModal, OutlinedInput as MuiOutlinedInput, Paper as MuiPaper, Select as MuiSelect, Slide as MuiSlide, Stack as MuiStack, Tab as MuiTab, TabScrollButton as MuiTabScrollButton, Table as MuiTable, TableBody as MuiTableBody, TableCell as MuiTableCell, TableHead as MuiTableHead, TableRow as MuiTableRow, Tabs as MuiTabs, TextField as MuiTextField, TextareaAutosize as MuiTextareaAutosize, Zoom as MuiZoom } from '@mui/material';; import { Text as TextElement } from '../elements/Text.tsx';; import { Host } from '../elements/Host.tsx';; import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';
##### driver.mui (mui.Slide (showroomSlide) (dsl-screen-kit-web))
DSL:
```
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
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Showroom.tsx
  Slide as MuiSlide,
...
              <MuiSlide
                in={state.shown}
                direction="up"
                timeout={300}
                mountOnEnter={true}
                onEnter={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomSlide: events.enter",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "enter";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomSlide: events.enter", "assign phase");
                      }
                    }
                  },
                )}
                onEntering={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomSlide: events.entering",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "entering";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomSlide: events.entering", "assign phase");
                      }
                    }
                  },
                )}
                onEntered={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomSlide: events.entered",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "entered";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomSlide: events.entered", "assign phase");
                      }
                    }
                  },
                )}
                onExit={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomSlide: events.exit",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "exit";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomSlide: events.exit", "assign phase");
                      }
                    }
                  },
                )}
                onExiting={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomSlide: events.exiting",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "exiting";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomSlide: events.exiting", "assign phase");
                      }
                    }
                  },
                )}
                onExited={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomSlide: events.exited",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "exited";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomSlide: events.exited", "assign phase");
                      }
                    }
                  },
                )}
              >
                <Host
                  id={"showroomSlideText"}
                  style={
                    {
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                    }
                  }
                >
                  <TextElement
                    text={"Slides in"}
                    style={
                      {
                        fontFamily: "Nunito Sans",
                        fontSize: "14px",
                        fontWeight: 400,
                        fontStyle: "normal",
                        letterSpacing: "0px",
                        lineHeight: 1.5,
                        color: "var(--sk-color-primaryText)",
                      }
                    }
                    paragraphSpacing={0}
                    maxLines={null}
                    overflow={"clip"}
                    softWrap={true}
                    autoSize={false}
                    minFontSize={null}
                    maxCharacters={null}
                    selectable={false}
                    numberFormat={null}
                    dateFormat={null}
                    gradient={null}
                    transition={null}
                    verticalAlign={"top"}
                  />
                </Host>
              </MuiSlide>
```
Imports: import { Autocomplete as MuiAutocomplete, Backdrop as MuiBackdrop, Button as MuiButton, ButtonBase as MuiButtonBase, Collapse as MuiCollapse, Fade as MuiFade, FilledInput as MuiFilledInput, Grow as MuiGrow, Input as MuiInput, InputAdornment as MuiInputAdornment, InputBase as MuiInputBase, MenuItem as MuiMenuItem, Modal as MuiModal, OutlinedInput as MuiOutlinedInput, Paper as MuiPaper, Select as MuiSelect, Slide as MuiSlide, Stack as MuiStack, Tab as MuiTab, TabScrollButton as MuiTabScrollButton, Table as MuiTable, TableBody as MuiTableBody, TableCell as MuiTableCell, TableHead as MuiTableHead, TableRow as MuiTableRow, Tabs as MuiTabs, TextField as MuiTextField, TextareaAutosize as MuiTextareaAutosize, Zoom as MuiZoom } from '@mui/material';; import { Text as TextElement } from '../elements/Text.tsx';; import { Host } from '../elements/Host.tsx';; import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';
##### driver.mui (mui.Zoom (showroomZoom) (dsl-screen-kit-web))
DSL:
```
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
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Showroom.tsx
  Zoom as MuiZoom,
...
              <MuiZoom
                in={state.shown}
                timeout={200}
                disablePrefersReducedMotion={false}
                onEnter={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomZoom: events.enter",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "enter";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomZoom: events.enter", "assign phase");
                      }
                    }
                  },
                )}
                onEntering={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomZoom: events.entering",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "entering";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomZoom: events.entering", "assign phase");
                      }
                    }
                  },
                )}
                onEntered={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomZoom: events.entered",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "entered";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomZoom: events.entered", "assign phase");
                      }
                    }
                  },
                )}
                onExit={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomZoom: events.exit",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "exit";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomZoom: events.exit", "assign phase");
                      }
                    }
                  },
                )}
                onExiting={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomZoom: events.exiting",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "exiting";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomZoom: events.exiting", "assign phase");
                      }
                    }
                  },
                )}
                onExited={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomZoom: events.exited",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "exited";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomZoom: events.exited", "assign phase");
                      }
                    }
                  },
                )}
              >
                <Host
                  id={"showroomZoomText"}
                  style={
                    {
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                    }
                  }
                >
                  <TextElement
                    text={"Zooms in"}
                    style={
                      {
                        fontFamily: "Nunito Sans",
                        fontSize: "14px",
                        fontWeight: 400,
                        fontStyle: "normal",
                        letterSpacing: "0px",
                        lineHeight: 1.5,
                        color: "var(--sk-color-primaryText)",
                      }
                    }
                    paragraphSpacing={0}
                    maxLines={null}
                    overflow={"clip"}
                    softWrap={true}
                    autoSize={false}
                    minFontSize={null}
                    maxCharacters={null}
                    selectable={false}
                    numberFormat={null}
                    dateFormat={null}
                    gradient={null}
                    transition={null}
                    verticalAlign={"top"}
                  />
                </Host>
              </MuiZoom>
```
Imports: import { Autocomplete as MuiAutocomplete, Backdrop as MuiBackdrop, Button as MuiButton, ButtonBase as MuiButtonBase, Collapse as MuiCollapse, Fade as MuiFade, FilledInput as MuiFilledInput, Grow as MuiGrow, Input as MuiInput, InputAdornment as MuiInputAdornment, InputBase as MuiInputBase, MenuItem as MuiMenuItem, Modal as MuiModal, OutlinedInput as MuiOutlinedInput, Paper as MuiPaper, Select as MuiSelect, Slide as MuiSlide, Stack as MuiStack, Tab as MuiTab, TabScrollButton as MuiTabScrollButton, Table as MuiTable, TableBody as MuiTableBody, TableCell as MuiTableCell, TableHead as MuiTableHead, TableRow as MuiTableRow, Tabs as MuiTabs, TextField as MuiTextField, TextareaAutosize as MuiTextareaAutosize, Zoom as MuiZoom } from '@mui/material';; import { Text as TextElement } from '../elements/Text.tsx';; import { Host } from '../elements/Host.tsx';; import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';
##### driver.mui (mui.FilledInput (showroomFilled) (dsl-screen-kit-web))
DSL:
```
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
        value: '"keyDown"'
    routes: []
  keyUp:
    assign:
      - path: phase
        value: '"keyUp"'
    routes: []
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Showroom.tsx
  FilledInput as MuiFilledInput,
...
   * @interface MuiFilledInputChangeEvent
   */
  export interface MuiFilledInputChangeEvent {
    /**
     * @type {string}
     * @memberof MuiFilledInputChangeEvent
     */
    value: string;
  }

  export function MuiFilledInputChangeEventFromJSON(json: any): MuiFilledInputChangeEvent {
    return MuiFilledInputChangeEventFromJSONTyped(json, false);
  }

  export function MuiFilledInputChangeEventFromJSONTyped(
    json: any,
    ignoreDiscriminator: boolean,
  ): MuiFilledInputChangeEvent {
    if (json == null) {
      return json;
    }
    return {
      'value': json['value'],
    };
  }

  export function MuiFilledInputChangeEventToJSON(value?: MuiFilledInputChangeEvent | null): any {
    return MuiFilledInputChangeEventToJSONTyped(value, false);
  }

  export function MuiFilledInputChangeEventToJSONTyped(
    value?: MuiFilledInputChangeEvent | null,
    ignoreDiscriminator: boolean = false,
  ): any {
    if (value == null) {
      return value;
    }

    return {
      'value': value['value'],
    };
  }

  /**
   * @export
...
              <MuiFilledInput
                value={state.note}
                placeholder="A filled note"
                disableUnderline={false}
                hiddenLabel={true}
                startAdornment={(
                  <MuiInputAdornment position="start">
                    <Host
                      id={"showroomFilledAtText"}
                      style={
                        {
                          position: "relative",
                          boxSizing: "border-box",
                          display: "flex",
                          flexDirection: "column",
                          minWidth: 0,
                        }
                      }
                    >
                      <TextElement
                        text={"@"}
                        style={
                          {
                            fontFamily: "Nunito Sans",
                            fontSize: "14px",
                            fontWeight: 400,
                            fontStyle: "normal",
                            letterSpacing: "0px",
                            lineHeight: 1.5,
                            color: "var(--sk-color-primaryText)",
                          }
                        }
                        paragraphSpacing={0}
                        maxLines={null}
                        overflow={"clip"}
                        softWrap={true}
                        autoSize={false}
                        minFontSize={null}
                        maxCharacters={null}
                        selectable={false}
                        numberFormat={null}
                        dateFormat={null}
                        gradient={null}
                        transition={null}
                        verticalAlign={"top"}
                      />
                    </Host>
                  </MuiInputAdornment>
                )}
                onBlur={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomFilled: events.blur",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "blur";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomFilled: events.blur", "assign phase");
                      }
                    }
                  },
                )}
                onChange={((x1) => async (x2: { target: { value: Schemas.MuiFilledInputChangeEvent['value'] } }) => {
                  await x1(Schemas.MuiFilledInputChangeEventToJSON({ value: x2.target.value }));
                })(latestHandler(
                  latestHandlers,
                  "Showroom: element showroomFilled: events.change",
                  async (x3: unknown) => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    let event = Schemas.zeroOfSchema1();
                    try {
                      event = Schemas.Schema1FromJSON(runtime.validateSchema(Schemas.schemaOfSchema1, x3, 'event'));
                    } catch (x4) {
                      if (error === null) {
                        error = catchError(x4, "Showroom: element showroomFilled: events.change", "seam");
                      }
                    }
                    try {
                      const x1 = event.value;
                      setState((prev) => ({ ...prev, note: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomFilled: events.change", "assign note");
                      }
                    }
                  },
                ))}
                onFocus={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomFilled: events.focus",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "focus";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomFilled: events.focus", "assign phase");
                      }
                    }
                  },
                )}
                onInvalid={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomFilled: events.invalid",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "invalid";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomFilled: events.invalid", "assign phase");
                      }
                    }
                  },
                )}
                onKeyDown={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomFilled: events.keyDown",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "keyDown";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomFilled: events.keyDown", "assign phase");
                      }
                    }
                  },
                )}
                onKeyUp={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomFilled: events.keyUp",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "keyUp";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomFilled: events.keyUp", "assign phase");
                      }
                    }
                  },
                )}
              />
...
                onChange={((x3) => async (x4: { target: { value: Schemas.MuiInputChangeEvent['value'] } }) => {
                  await x3(Schemas.MuiInputChangeEventToJSON({ value: x4.target.value }));
...
                onChange={((x5) => async (x6: { target: { value: Schemas.MuiInputBaseChangeEvent['value'] } }) => {
                  await x5(Schemas.MuiInputBaseChangeEventToJSON({ value: x6.target.value }));
...
                onChange={((x7) => async (x8: { target: { value: Schemas.MuiOutlinedInputChangeEvent['value'] } }) => {
                  await x7(Schemas.MuiOutlinedInputChangeEventToJSON({ value: x8.target.value }));
...
                onChange={((x9) => async (x10: { target: { value: Schemas.MuiTextareaAutosizeChangeEvent['value'] } }) => {
                  await x9(Schemas.MuiTextareaAutosizeChangeEventToJSON({ value: x10.target.value }));
...
                renderInput={(x11) => <MuiTextField {...x11} />}
                onInputChange={((x12) => async (x13: unknown, x14: Schemas.MuiAutocompleteInputChangeEvent['value'], x15: Schemas.MuiAutocompleteInputChangeEvent['reason']) => {
                  await x12(Schemas.MuiAutocompleteInputChangeEventToJSON({ value: x14, reason: x15 }));
...
                onClose={((x16) => async (x17: unknown, x18: Schemas.MuiModalCloseEvent['reason']) => {
                  await x16(Schemas.MuiModalCloseEventToJSON({ reason: x18 }));
...
                  onChange={((x19) => async (x20: unknown, x21: Schemas.MuiTabsChangeEvent['value']) => {
                    await x19(Schemas.MuiTabsChangeEventToJSON({ value: x21 }));
...
                  onChange={((x22) => async (x23: { target: { value: Schemas.MuiSelectChangeEvent['value'] } }) => {
                    await x22(Schemas.MuiSelectChangeEventToJSON({ value: x23.target.value }));
```
Imports: import { Autocomplete as MuiAutocomplete, Backdrop as MuiBackdrop, Button as MuiButton, ButtonBase as MuiButtonBase, Collapse as MuiCollapse, Fade as MuiFade, FilledInput as MuiFilledInput, Grow as MuiGrow, Input as MuiInput, InputAdornment as MuiInputAdornment, InputBase as MuiInputBase, MenuItem as MuiMenuItem, Modal as MuiModal, OutlinedInput as MuiOutlinedInput, Paper as MuiPaper, Select as MuiSelect, Slide as MuiSlide, Stack as MuiStack, Tab as MuiTab, TabScrollButton as MuiTabScrollButton, Table as MuiTable, TableBody as MuiTableBody, TableCell as MuiTableCell, TableHead as MuiTableHead, TableRow as MuiTableRow, Tabs as MuiTabs, TextField as MuiTextField, TextareaAutosize as MuiTextareaAutosize, Zoom as MuiZoom } from '@mui/material';; import { Text as TextElement } from '../elements/Text.tsx';; import { Host } from '../elements/Host.tsx';; import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { runtime } from '../../../runtime/index.ts';
Runtime helpers: validateSchema
