---
name: knowledge-every-core-element-on-every-platform-9389ab26-p2
description: "Reference text the PrimeGraph agents load at their start; it is never invoked by hand."
user-invocable: false
---

### element driver
A component of the UI driver catalog bound to the graph (`mui.Button`, `m3.Card`), validated against the catalog entry: props against its property schema, `events` keys against its events, children against its arity.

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
  spacing: '"2"'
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
              <MuiStack
                direction="column"
                spacing="2"
                divider={(
                  <Host
                    id={"muiDivider"}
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
                    <MuiDivider />
                  </Host>
                )}
              >
                <Host
                  id={"muiSearch"}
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
                  <MuiTextField
                    label="Search with MUI"
                    variant="outlined"
                    value={state.query}
                    onChange={((x5) => async (x6: { target: { value: Schemas.MuiTextFieldChangeEvent['value'] } }) => {
                      await x5(Schemas.MuiTextFieldChangeEventToJSON({ value: x6.target.value }));
                    })(latestHandler(
                      latestHandlers,
                      "Home: element muiSearch: events.change",
                      async (x2: unknown) => {
                        let state: State = liveState.get();
                        const setState = (next: State | ((prev: State) => State)): void => {
                          state = typeof next === 'function' ? next(state) : next;
                          liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                        };
                        let error: DslErrorView<any> | null = null;
                        let event = Schemas.zeroOfSchema1();
                        try {
                          event = Schemas.Schema1FromJSON(runtime.validateSchema(Schemas.schemaOfSchema1, x2, 'event'));
                        } catch (x3) {
                          if (error === null) {
                            error = catchError(x3, "Home: element muiSearch: events.change", "seam");
                          }
                        }
                        try {
                          setState((prev) => ({ ...prev, query: event.value }));
                        } catch (x1) {
                          if (error === null) {
                            error = catchError(x1, "Home: element muiSearch: events.change", "assign query");
                          }
                        }
                      },
                    ))}
                  />
                </Host>
                <Host
                  id={"muiCategory"}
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
                  <MuiAutocomplete
                    options={["all", "kitchen", "garden"]}
                    value={state.category}
                    renderInput={(x7) => <MuiTextField {...x7} />}
                    onChange={((x8) => async (x9: unknown, x10: Schemas.MuiAutocompleteChangeEvent['value'], x11: Schemas.MuiAutocompleteChangeEvent['reason']) => {
                      await x8(Schemas.MuiAutocompleteChangeEventToJSON({ value: x10, reason: x11 }));
                    })(latestHandler(
                      latestHandlers,
                      "Home: element muiCategory: events.change",
                      async (x2: unknown) => {
                        let state: State = liveState.get();
                        const setState = (next: State | ((prev: State) => State)): void => {
                          state = typeof next === 'function' ? next(state) : next;
                          liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                        };
                        let error: DslErrorView<any> | null = null;
                        let event = Schemas.zeroOfSchema4();
                        try {
                          event = Schemas.Schema4FromJSON(runtime.validateSchema(Schemas.schemaOfSchema4, x2, 'event'));
                        } catch (x3) {
                          if (error === null) {
                            error = catchError(x3, "Home: element muiCategory: events.change", "seam");
                          }
                        }
                        try {
                          setState((prev) => ({ ...prev, category: (event.value ?? "all") }));
                        } catch (x1) {
                          if (error === null) {
                            error = catchError(x1, "Home: element muiCategory: events.change", "assign category");
                          }
                        }
                      },
                    ))}
                  />
                </Host>
                <Host
                  id={"muiBasketCard"}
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
                  <MuiCard variant="outlined">
                    <Host
                      id={"muiBasketHeader"}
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
                                flexShrink: 0,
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
                                flexShrink: 0,
                              }
                            }
                          >
                            <Icon icon={{ icon: { set: "material", name: "shopping_basket" }, size: 24, color: null }} />
                          </Host>
                        )}
                      />
                    </Host>
                  </MuiCard>
                </Host>
                <Host
                  id={"muiSave"}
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
                          setState((prev) => ({ ...prev, showSnack: true }));
                        } catch (x1) {
                          if (error === null) {
                            error = catchError(x1, "Home: element muiSave: events.click", "assign showSnack");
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
                          flexShrink: 0,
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
                </Host>
              </MuiStack>
```
Imports: import { Autocomplete as MuiAutocomplete, Button as MuiButton, Card as MuiCard, CardHeader as MuiCardHeader, Divider as MuiDivider, Stack as MuiStack, TextField as MuiTextField } from '@mui/material';; import { default as x1 } from '../../../assets/Logo-6856ef8d.png?url';; import { Host } from '../elements/Host.tsx';; import { Text as TextElement } from '../elements/Text.tsx';; import { Icon } from '../elements/Icon.tsx';; import { Stack } from '../elements/Stack.tsx';; import { default as x3 } from '../../../assets/Hero-16affadf.lottie?url';; import { TextField } from '../elements/TextField.tsx';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { Button } from '../elements/Button.tsx';; import { Card } from '../elements/Card.tsx';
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
                  id={"muiSearch"}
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
                  <MuiTextField
                    label="Search with MUI"
                    variant="outlined"
                    value={state.query}
                    onChange={((x5) => async (x6: { target: { value: Schemas.MuiTextFieldChangeEvent['value'] } }) => {
                      await x5(Schemas.MuiTextFieldChangeEventToJSON({ value: x6.target.value }));
                    })(latestHandler(
                      latestHandlers,
                      "Home: element muiSearch: events.change",
                      async (x2: unknown) => {
                        let state: State = liveState.get();
                        const setState = (next: State | ((prev: State) => State)): void => {
                          state = typeof next === 'function' ? next(state) : next;
                          liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                        };
                        let error: DslErrorView<any> | null = null;
                        let event = Schemas.zeroOfSchema1();
                        try {
                          event = Schemas.Schema1FromJSON(runtime.validateSchema(Schemas.schemaOfSchema1, x2, 'event'));
                        } catch (x3) {
                          if (error === null) {
                            error = catchError(x3, "Home: element muiSearch: events.change", "seam");
                          }
                        }
                        try {
                          setState((prev) => ({ ...prev, query: event.value }));
                        } catch (x1) {
                          if (error === null) {
                            error = catchError(x1, "Home: element muiSearch: events.change", "assign query");
                          }
                        }
                      },
                    ))}
                  />
                </Host>
                <Host
...
                    renderInput={(x7) => <MuiTextField {...x7} />}
                    onChange={((x8) => async (x9: unknown, x10: Schemas.MuiAutocompleteChangeEvent['value'], x11: Schemas.MuiAutocompleteChangeEvent['reason']) => {
                      await x8(Schemas.MuiAutocompleteChangeEventToJSON({ value: x10, reason: x11 }));
```
Imports: import { default as x1 } from '../../../assets/Logo-6856ef8d.png?url';; import { Host } from '../elements/Host.tsx';; import { default as x3 } from '../../../assets/Hero-16affadf.lottie?url';; import { runtime } from '../../../runtime/index.ts';; import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { Autocomplete as MuiAutocomplete, Button as MuiButton, Card as MuiCard, CardHeader as MuiCardHeader, Divider as MuiDivider, Stack as MuiStack, TextField as MuiTextField } from '@mui/material';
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
                </Host>
                <Host
                  id={"muiCategory"}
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
                  <MuiAutocomplete
                    options={["all", "kitchen", "garden"]}
                    value={state.category}
                    renderInput={(x7) => <MuiTextField {...x7} />}
                    onChange={((x8) => async (x9: unknown, x10: Schemas.MuiAutocompleteChangeEvent['value'], x11: Schemas.MuiAutocompleteChangeEvent['reason']) => {
                      await x8(Schemas.MuiAutocompleteChangeEventToJSON({ value: x10, reason: x11 }));
                    })(latestHandler(
                      latestHandlers,
                      "Home: element muiCategory: events.change",
                      async (x2: unknown) => {
                        let state: State = liveState.get();
                        const setState = (next: State | ((prev: State) => State)): void => {
                          state = typeof next === 'function' ? next(state) : next;
                          liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                        };
                        let error: DslErrorView<any> | null = null;
                        let event = Schemas.zeroOfSchema4();
                        try {
                          event = Schemas.Schema4FromJSON(runtime.validateSchema(Schemas.schemaOfSchema4, x2, 'event'));
                        } catch (x3) {
                          if (error === null) {
                            error = catchError(x3, "Home: element muiCategory: events.change", "seam");
                          }
                        }
                        try {
                          setState((prev) => ({ ...prev, category: (event.value ?? "all") }));
                        } catch (x1) {
                          if (error === null) {
                            error = catchError(x1, "Home: element muiCategory: events.change", "assign category");
```
Imports: import { Autocomplete as MuiAutocomplete, Button as MuiButton, Card as MuiCard, CardHeader as MuiCardHeader, Divider as MuiDivider, Stack as MuiStack, TextField as MuiTextField } from '@mui/material';; import { default as x1 } from '../../../assets/Logo-6856ef8d.png?url';; import { Host } from '../elements/Host.tsx';; import { default as x3 } from '../../../assets/Hero-16affadf.lottie?url';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';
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
                </Host>
                <Host
                  id={"muiBasketCard"}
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
                  <MuiCard variant="outlined">
                    <Host
                      id={"muiBasketHeader"}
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
                                flexShrink: 0,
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
                                flexShrink: 0,
                              }
                            }
                          >
                            <Icon icon={{ icon: { set: "material", name: "shopping_basket" }, size: 24, color: null }} />
                          </Host>
                        )}
                      />
                    </Host>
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
                    <Host
                      id={"muiBasketHeader"}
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
                                flexShrink: 0,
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
                                flexShrink: 0,
                              }
                            }
                          >
                            <Icon icon={{ icon: { set: "material", name: "shopping_basket" }, size: 24, color: null }} />
                          </Host>
                        )}
                      />
                    </Host>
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
                </Host>
                <Host
                  id={"muiSave"}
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
                          setState((prev) => ({ ...prev, showSnack: true }));
                        } catch (x1) {
                          if (error === null) {
                            error = catchError(x1, "Home: element muiSave: events.click", "assign showSnack");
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
                          flexShrink: 0,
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
              <MuiStack
                direction="column"
                spacing="2"
                divider={(
                  <Host
                    id={"muiDivider"}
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
                    <MuiDivider />
                  </Host>
                )}
              >
```
Imports: import { Autocomplete as MuiAutocomplete, Button as MuiButton, Card as MuiCard, CardHeader as MuiCardHeader, Divider as MuiDivider, Stack as MuiStack, TextField as MuiTextField } from '@mui/material';; import { Host } from '../elements/Host.tsx';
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
  - id: m3Rooms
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
    /**
     * 
     *
     * @param `value`
     */
    @Serializable

    data class Schema7 (

        @SerialName(value = "value")
        val `value`: kotlin.Double

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): Schema7 =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of Schema7: every required field at the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroSchema7(): Schema7 = Schema7(`value` = 0.0)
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
                                Host(id = "m3TopBar") {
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
                                }
                                Host(id = "m3Search") {
                                    val x41: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x38 ->
                                            var error: DslErrorView<Any?>? = null
                                            var event = Schemas.zeroSchema5()
                                            try {
                                                Validators.check2(x38, "event")
                                                event = ktJson
                                                    .decodeFromJsonElement<Schemas.Schema5>(
                                                        x38,
                                                    )
                                            } catch (x39: Throwable) {
                                                if (
                                                    x39 is kotlinx.coroutines.CancellationException
                                                ) {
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
                                                if (
                                                    x37 is kotlinx.coroutines.CancellationException
                                                ) {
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
                                }
                                Host(id = "m3Notify") {
                                    val x46: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x43 ->
                                            var error: DslErrorView<Any?>? = null
                                            var event = Schemas.zeroSchema3()
                                            try {
                                                Validators.check8(x43, "event")
                                                event = ktJson
                                                    .decodeFromJsonElement<Schemas.Schema3>(
                                                        x43,
                                                    )
                                            } catch (x44: Throwable) {
                                                if (
                                                    x44 is kotlinx.coroutines.CancellationException
                                                ) {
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
                                                if (
                                                    x42 is kotlinx.coroutines.CancellationException
                                                ) {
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
                                }
                                Host(id = "m3Volume") {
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
                                                event = ktJson
                                                    .decodeFromJsonElement<Schemas.Schema7>(
                                                        x50,
                                                    )
                                            } catch (x51: Throwable) {
                                                if (
                                                    x51 is kotlinx.coroutines.CancellationException
                                                ) {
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
                                                if (
                                                    x49 is kotlinx.coroutines.CancellationException
                                                ) {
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
                                }
                                Host(id = "m3Agree") {
                                    val x58: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x55 ->
                                            var error: DslErrorView<Any?>? = null
                                            var event = Schemas.zeroSchema3()
                                            try {
                                                Validators.check8(x55, "event")
                                                event = ktJson
                                                    .decodeFromJsonElement<Schemas.Schema3>(
                                                        x55,
                                                    )
                                            } catch (x56: Throwable) {
                                                if (
                                                    x56 is kotlinx.coroutines.CancellationException
                                                ) {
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
                                                if (
                                                    x54 is kotlinx.coroutines.CancellationException
                                                ) {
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
                                }
                                Host(id = "m3Kitchen") {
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
                                                if (
                                                    x59 is kotlinx.coroutines.CancellationException
                                                ) {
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
                                }
                                Host(id = "m3Sort") {
                                    val x64: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x61 ->
                                            var error: DslErrorView<Any?>? = null
                                            var event = Schemas.zeroSchema3()
                                            try {
                                                Validators.check8(x61, "event")
                                                event = ktJson
                                                    .decodeFromJsonElement<Schemas.Schema3>(
                                                        x61,
                                                    )
                                            } catch (x62: Throwable) {
                                                if (
                                                    x62 is kotlinx.coroutines.CancellationException
                                                ) {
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
                                                if (
                                                    x60 is kotlinx.coroutines.CancellationException
                                                ) {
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
                                        Host(id = "m3SortMenu") {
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
                                                Host(id = "m3SortPrice") {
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
                                        }
                                    }
                                }
                                Host(id = "m3FindProducts") {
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
                                                event = ktJson
                                                    .decodeFromJsonElement<Schemas.Schema3>(
                                                        x70,
                                                    )
                                            } catch (x71: Throwable) {
                                                if (
                                                    x71 is kotlinx.coroutines.CancellationException
                                                ) {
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
                                                if (
                                                    x69 is kotlinx.coroutines.CancellationException
                                                ) {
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
                                        Host(id = "m3FindProductsField") {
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
                                                    x78(
                                                        skPayload(
                                                            M3TextFieldChangeEvent(`value` = x77),
                                                        ),
                                                    )
                                                },
                                            )
                                        }
                                    }
                                    androidx.compose.material3.SearchBar(
                                        state = x68,
                                        inputField = x79,
                                    )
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
                                }
                                Host(id = "m3FindDocked") {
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
                                                event = ktJson
                                                    .decodeFromJsonElement<Schemas.Schema3>(
                                                        x83,
                                                    )
                                            } catch (x84: Throwable) {
                                                if (
                                                    x84 is kotlinx.coroutines.CancellationException
                                                ) {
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
                                                if (
                                                    x82 is kotlinx.coroutines.CancellationException
                                                ) {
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
                                    androidx.compose.material3.SearchBar(
                                        state = x81,
                                        inputField = x87,
                                    )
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
                                }
                                Host(id = "m3Product") {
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
                                }
                                Host(id = "m3Sections") {
                                    androidx.compose.material3.SecondaryTabRow(
                                        selectedTabIndex = 0,
                                        tabs = {
                                            Host(id = "m3SectionsTab") {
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
                                                    onClick = {},
                                                )
                                            }
                                        },
                                    )
                                }
                                Host(id = "m3Rooms") {
                                    androidx.compose.material3.SecondaryScrollableTabRow(
                                        selectedTabIndex = 0,
                                        tabs = {
                                            Host(id = "m3RoomsTab") {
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
                                                    onClick = {},
                                                )
                                            }
                                        },
                                    )
                                }
                                Host(id = "m3Help") {
                                    androidx.compose.material3.TooltipBox(
                                        positionProvider =
                                            androidx.compose.material3.TooltipDefaults
                                                .rememberTooltipPositionProvider(
                                            androidx.compose.material3.TooltipAnchorPosition.Above,
                                        ),
                                        state = androidx.compose.material3.rememberTooltipState(),
                                        tooltip = {
                                            Host(id = "m3HelpTip") {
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
                                }
                                Host(id = "m3Loading") {
                                    androidx.compose.material3.LinearProgressIndicator(
                                        progress = {
                                            (Runtime.numberDiv(state.volume, 100.0)).toFloat()
                                        },
                                        strokeCap = androidx.compose.ui.graphics.StrokeCap.Round,
                                    )
                                }
                                Host(id = "m3Categories") {
                                    androidx.compose.material3.SingleChoiceSegmentedButtonRow() {
                                        Host(id = "m3CategoryAll") {
                                            SegmentedButton(
                                                shape =
                                                    androidx.compose.material3
                                                        .SegmentedButtonDefaults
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
                                        }
                                        Host(id = "m3CategoryGarden") {
                                            SegmentedButton(
                                                shape =
                                                    androidx.compose.material3
                                                        .SegmentedButtonDefaults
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
                                    }
                                }
                                Host(id = "m3Delivery") {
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
                                }
                                Host(id = "m3Save") {
                                    androidx.compose.material3.Button(
                                        enabled = (state.notify == false),
                                        onClick = latestEvent(scope) {
                                            var error: DslErrorView<Any?>? = null
                                            try {
                                                state = state.copy(showSnack = true)
                                            } catch (x90: Throwable) {
                                                if (
                                                    x90 is kotlinx.coroutines.CancellationException
                                                ) {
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
                                }
                                Host(id = "m3Tabs") {
                                    androidx.compose.material3.NavigationBar() {
                                        Host(id = "m3TabShop") {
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
                                                            iconColor =
                                                                parseColor(colors.primaryText),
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
                                                },
                                                onClick = {},
                                            )
                                        }
                                        Host(id = "m3TabSettings") {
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
                                                            iconColor =
                                                                parseColor(colors.primaryText),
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
                                    }
                                }
                                Host(id = "m3Overlays") {
                                    ConditionalBuilder() {
                                        if ((state.showDialog && state.notify)) {
                                            Host(id = "m3Confirm") {
                                                androidx.compose.material3.AlertDialog(
                                                    confirmButton = {
                                                        Host(id = "m3ConfirmOk") {
                                                            androidx.compose.material3.TextButton(
                                                                onClick = latestEvent(scope) {
                                                                    var error: DslErrorView<Any?>? =
                                                                        null
                                                                    try {
                                                                        state = state.copy(
                                                                            notify = false,
                                                                        )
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
                                                                            fontFamily =
                                                                                "Nunito Sans",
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
                                                                        animationCurve =
                                                                            "easeInAndOut",
                                                                    )
                                                                }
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
```
Imports: import java.math.MathContext; import java.math.RoundingMode; import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.Runtime; import androidx.compose.ui.graphics.vector.ImageVector; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import androidx.compose.material3.ExposedDropdownMenu; import androidx.compose.material3.NavigationBarItem; import androidx.compose.material3.PlainTooltip; import androidx.compose.material3.SegmentedButton; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.numberDiv; import kotlinx.coroutines.flow.drop; import androidx.compose.runtime.Composable; import androidx.compose.ui.Modifier; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.NavigationTarget; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.NavigationTransition; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.ConditionalBuilder; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkHostAxes; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonObject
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
                                Host(id = "m3TopBar") {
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
                                }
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
                                Host(id = "m3Search") {
...
                                            var event = Schemas.zeroSchema5()
...
                                                Validators.check2(x38, "event")
...
                                                    .decodeFromJsonElement<Schemas.Schema5>(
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
                                }
                                Host(id = "m3Notify") {
                                    val x46: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x43 ->
                                            var error: DslErrorView<Any?>? = null
                                            var event = Schemas.zeroSchema3()
                                            try {
                                                Validators.check8(x43, "event")
                                                event = ktJson
                                                    .decodeFromJsonElement<Schemas.Schema3>(
                                                        x43,
                                                    )
                                            } catch (x44: Throwable) {
                                                if (
                                                    x44 is kotlinx.coroutines.CancellationException
                                                ) {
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
                                                if (
                                                    x42 is kotlinx.coroutines.CancellationException
                                                ) {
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
                                Host(id = "m3Notify") {
                                    val x46: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x43 ->
                                            var error: DslErrorView<Any?>? = null
                                            var event = Schemas.zeroSchema3()
                                            try {
                                                Validators.check8(x43, "event")
                                                event = ktJson
                                                    .decodeFromJsonElement<Schemas.Schema3>(
                                                        x43,
                                                    )
                                            } catch (x44: Throwable) {
                                                if (
                                                    x44 is kotlinx.coroutines.CancellationException
                                                ) {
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
                                                if (
                                                    x42 is kotlinx.coroutines.CancellationException
                                                ) {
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
                                }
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
Imports: import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.json.JsonElement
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
    /**
     * 
     *
     * @param `value`
     */
    @Serializable

    data class Schema7 (

        @SerialName(value = "value")
        val `value`: kotlin.Double

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): Schema7 =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of Schema7: every required field at the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroSchema7(): Schema7 = Schema7(`value` = 0.0)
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
                                Host(id = "m3Volume") {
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
                                                    .decodeFromJsonElement<Schemas.Schema7>(
                                                        x50,
...
                                            } catch (x51: Throwable) {
                                                if (
                                                    x51 is kotlinx.coroutines.CancellationException
                                                ) {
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
                                }
                                Host(id = "m3Agree") {
                                    val x58: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x55 ->
                                            var error: DslErrorView<Any?>? = null
                                            var event = Schemas.zeroSchema3()
                                            try {
                                                Validators.check8(x55, "event")
                                                event = ktJson
                                                    .decodeFromJsonElement<Schemas.Schema3>(
                                                        x55,
                                                    )
                                            } catch (x56: Throwable) {
                                                if (
                                                    x56 is kotlinx.coroutines.CancellationException
                                                ) {
                                                    throw x56
                                                }
                                                if (error == null) {
                                                    error = catchError(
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
Imports: import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonObject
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
                                Host(id = "m3Agree") {
                                    val x58: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x55 ->
                                            var error: DslErrorView<Any?>? = null
                                            var event = Schemas.zeroSchema3()
                                            try {
                                                Validators.check8(x55, "event")
                                                event = ktJson
                                                    .decodeFromJsonElement<Schemas.Schema3>(
                                                        x55,
                                                    )
                                            } catch (x56: Throwable) {
                                                if (
                                                    x56 is kotlinx.coroutines.CancellationException
                                                ) {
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
                                                if (
                                                    x54 is kotlinx.coroutines.CancellationException
                                                ) {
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
                                }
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
Imports: import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.core.runtime.integralJson; import com.github.primegraph.core.runtime.ktJson; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.schemas.Schemas; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.json.JsonElement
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
                                Host(id = "m3Kitchen") {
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
                                                if (
                                                    x59 is kotlinx.coroutines.CancellationException
                                                ) {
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
                                }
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
Imports: import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.json.JsonElement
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
                                Host(id = "m3Sort") {
                                    val x64: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x61 ->
                                            var error: DslErrorView<Any?>? = null
                                            var event = Schemas.zeroSchema3()
                                            try {
                                                Validators.check8(x61, "event")
                                                event = ktJson
                                                    .decodeFromJsonElement<Schemas.Schema3>(
                                                        x61,
                                                    )
                                            } catch (x62: Throwable) {
                                                if (
                                                    x62 is kotlinx.coroutines.CancellationException
                                                ) {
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
                                                if (
                                                    x60 is kotlinx.coroutines.CancellationException
                                                ) {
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
                                        Host(id = "m3SortMenu") {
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
                                                Host(id = "m3SortPrice") {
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
                                        }
                                    }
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
                                        Host(id = "m3SortMenu") {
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
                                                Host(id = "m3SortPrice") {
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
Imports: import androidx.compose.material3.ExposedDropdownMenu; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.json.JsonElement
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
                                                Host(id = "m3SortPrice") {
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
Imports: import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.snapshotFlow; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor; import kotlinx.serialization.json.JsonElement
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
                                Host(id = "m3FindProducts") {
...
                                                        "Home: element m3FindProducts: events.expandedChange",
...
                                                        "Home: element m3FindProducts: events.expandedChange",
...
                                                    M3SearchBarExpandedChangeEvent(
...
                                    val x79: @Composable () -> Unit = {
                                        Host(id = "m3FindProductsField") {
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
                                                    x78(
                                                        skPayload(
                                                            M3TextFieldChangeEvent(`value` = x77),
                                                        ),
                                                    )
                                                },
                                            )
                                        }
                                    }
                                    androidx.compose.material3.SearchBar(
                                        state = x68,
                                        inputField = x79,
                                    )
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
                                }
                                Host(id = "m3FindDocked") {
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
                                                event = ktJson
                                                    .decodeFromJsonElement<Schemas.Schema3>(
                                                        x83,
                                                    )
                                            } catch (x84: Throwable) {
                                                if (
                                                    x84 is kotlinx.coroutines.CancellationException
                                                ) {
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
                                                if (
                                                    x82 is kotlinx.coroutines.CancellationException
                                                ) {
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
                                Host(id = "m3FindDocked") {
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
                                                event = ktJson
                                                    .decodeFromJsonElement<Schemas.Schema3>(
                                                        x83,
                                                    )
                                            } catch (x84: Throwable) {
                                                if (
                                                    x84 is kotlinx.coroutines.CancellationException
                                                ) {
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
                                                if (
                                                    x82 is kotlinx.coroutines.CancellationException
                                                ) {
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
                                    androidx.compose.material3.SearchBar(
                                        state = x81,
                                        inputField = x87,
                                    )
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
                                Host(id = "m3Product") {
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
                                }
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
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
                                Host(id = "m3Sections") {
                                    androidx.compose.material3.SecondaryTabRow(
                                        selectedTabIndex = 0,
                                        tabs = {
                                            Host(id = "m3SectionsTab") {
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
                                                    onClick = {},
                                                )
                                            }
                                        },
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
                                        tabs = {
                                            Host(id = "m3SectionsTab") {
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
                                                    onClick = {},
                                                )
                                            }
                                        },
```
Imports: import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor
##### driver.m3 (m3.ScrollableTabRow (m3Rooms) (dsl-screen-kit-android))
DSL:
```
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
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
                                Host(id = "m3Rooms") {
                                    androidx.compose.material3.SecondaryScrollableTabRow(
                                        selectedTabIndex = 0,
                                        tabs = {
                                            Host(id = "m3RoomsTab") {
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
                                                    onClick = {},
                                                )
                                            }
                                        },
                                    )
                                }
```
Imports: import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor
##### driver.m3 (m3.TooltipBox (m3Help) (dsl-screen-kit-android))
DSL:
```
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
Kotlin / compose:
```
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
        "material:help" -> glyphMaterialHelp
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
import androidx.compose.material3.PlainTooltip
...
                                }
                                Host(id = "m3Help") {
                                    androidx.compose.material3.TooltipBox(
                                        positionProvider =
                                            androidx.compose.material3.TooltipDefaults
                                                .rememberTooltipPositionProvider(
                                            androidx.compose.material3.TooltipAnchorPosition.Above,
                                        ),
                                        state = androidx.compose.material3.rememberTooltipState(),
                                        tooltip = {
                                            Host(id = "m3HelpTip") {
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
```
Imports: import androidx.compose.ui.graphics.vector.ImageVector; import androidx.compose.material3.PlainTooltip; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor
##### driver.m3 (m3.PlainTooltip (m3HelpTip) (dsl-screen-kit-android))
DSL:
```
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
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
import androidx.compose.material3.PlainTooltip
...
                                        tooltip = {
                                            Host(id = "m3HelpTip") {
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
                                        },
```
Imports: import androidx.compose.material3.PlainTooltip; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor
##### driver.m3 (m3.LinearProgressIndicator (m3Loading) (dsl-screen-kit-android))
DSL:
```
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
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
import com.github.primegraph.core.runtime.Runtime
...
import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.numberDiv
...
                                }
                                Host(id = "m3Loading") {
                                    androidx.compose.material3.LinearProgressIndicator(
                                        progress = {
                                            (Runtime.numberDiv(state.volume, 100.0)).toFloat()
                                        },
                                        strokeCap = androidx.compose.ui.graphics.StrokeCap.Round,
                                    )
```
Imports: import java.math.MathContext; import java.math.RoundingMode; import com.github.primegraph.core.runtime.DslError; import com.github.primegraph.core.runtime.DslThrow; import com.github.primegraph.core.runtime.Runtime; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.numberDiv; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host
Runtime helpers: Runtime, kt, numberDiv
##### driver.m3 (m3.SingleChoiceSegmentedButtonRow (m3Categories) (dsl-screen-kit-android))
DSL:
```
id: m3Categories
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
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
import androidx.compose.material3.SegmentedButton
...
                                Host(id = "m3Categories") {
                                    androidx.compose.material3.SingleChoiceSegmentedButtonRow() {
                                        Host(id = "m3CategoryAll") {
                                            SegmentedButton(
                                                shape =
                                                    androidx.compose.material3
                                                        .SegmentedButtonDefaults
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
                                        }
                                        Host(id = "m3CategoryGarden") {
                                            SegmentedButton(
                                                shape =
                                                    androidx.compose.material3
                                                        .SegmentedButtonDefaults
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
                                    }
                                }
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
Imports: import androidx.compose.material3.SegmentedButton; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor
##### driver.m3 (m3.SegmentedButton (m3CategoryAll) (dsl-screen-kit-android))
DSL:
```
id: m3CategoryAll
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
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
                                        Host(id = "m3CategoryAll") {
...
                                                                count = 2,
...
                                                selected = (state.category == "all"),
...
                                                    Host(id = "m3CategoryAllLabel") {
...
                                                            text = "All",
...
                                                        state = state.copy(category = "all")
...
                                                                "Home: element m3CategoryAll: events.click",
                                                                "assign category",
                                                            )
                                                        }
                                                    }
                                                },
                                            )
                                        }
                                        Host(id = "m3CategoryGarden") {
                                            SegmentedButton(
                                                shape =
                                                    androidx.compose.material3
                                                        .SegmentedButtonDefaults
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
Imports: import androidx.compose.material3.SegmentedButton; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor
##### driver.m3 (m3.DatePicker (m3Delivery) (dsl-screen-kit-android))
DSL:
```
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
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
                                Host(id = "m3Delivery") {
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
                                }
```
Imports: import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor
##### driver.m3 (m3.Button (m3Save) (dsl-screen-kit-android))
DSL:
```
id: m3Save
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
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
                                Host(id = "m3Save") {
                                    androidx.compose.material3.Button(
                                        enabled = (state.notify == false),
                                        onClick = latestEvent(scope) {
                                            var error: DslErrorView<Any?>? = null
                                            try {
                                                state = state.copy(showSnack = true)
                                            } catch (x90: Throwable) {
                                                if (
                                                    x90 is kotlinx.coroutines.CancellationException
                                                ) {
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
                                }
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
Imports: import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor
##### driver.m3 (m3.NavigationBar (m3Tabs) (dsl-screen-kit-android))
DSL:
```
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
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/elements/Icons.kt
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
        "material:storefront" -> glyphMaterialStorefront
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
import androidx.compose.material3.NavigationBarItem
...
                                Host(id = "m3Tabs") {
                                    androidx.compose.material3.NavigationBar() {
                                        Host(id = "m3TabShop") {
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
                                                            iconColor =
                                                                parseColor(colors.primaryText),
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
                                                },
                                                onClick = {},
                                            )
                                        }
                                        Host(id = "m3TabSettings") {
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
                                                            iconColor =
                                                                parseColor(colors.primaryText),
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
                                    }
                                }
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
Imports: import androidx.compose.ui.graphics.vector.ImageVector; import androidx.compose.material3.NavigationBarItem; import com.github.primegraph.core.runtime.DslErrorView; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.NavigationTarget; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.NavigationTransition; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor
##### driver.m3 (m3.NavigationBarItem (m3TabShop) (dsl-screen-kit-android))
DSL:
```
id: m3TabShop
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
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/elements/Icons.kt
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
        "material:storefront" -> glyphMaterialStorefront
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
                                        Host(id = "m3TabShop") {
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
                                                            iconColor =
                                                                parseColor(colors.primaryText),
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
                                                },
                                                onClick = {},
                                            )
                                        }
```
Imports: import androidx.compose.ui.graphics.vector.ImageVector; import androidx.compose.material3.NavigationBarItem; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Host; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Icon; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconRef; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkIconStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.SkTextStyle; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.Text; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor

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

