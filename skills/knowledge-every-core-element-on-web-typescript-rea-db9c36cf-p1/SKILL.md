---
name: knowledge-every-core-element-on-web-typescript-rea-db9c36cf-p1
description: "Reference text the PrimeGraph agents load at their start; it is never invoked by hand."
user-invocable: false
---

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
##### driver.mui (mui.InputAdornment (showroomFilledAt) (dsl-screen-kit-web))
DSL:
```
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
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Showroom.tsx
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
```
Imports: import { Text as TextElement } from '../elements/Text.tsx';; import { Host } from '../elements/Host.tsx';; import { Autocomplete as MuiAutocomplete, Backdrop as MuiBackdrop, Button as MuiButton, ButtonBase as MuiButtonBase, Collapse as MuiCollapse, Fade as MuiFade, FilledInput as MuiFilledInput, Grow as MuiGrow, Input as MuiInput, InputAdornment as MuiInputAdornment, InputBase as MuiInputBase, MenuItem as MuiMenuItem, Modal as MuiModal, OutlinedInput as MuiOutlinedInput, Paper as MuiPaper, Select as MuiSelect, Slide as MuiSlide, Stack as MuiStack, Tab as MuiTab, TabScrollButton as MuiTabScrollButton, Table as MuiTable, TableBody as MuiTableBody, TableCell as MuiTableCell, TableHead as MuiTableHead, TableRow as MuiTableRow, Tabs as MuiTabs, TextField as MuiTextField, TextareaAutosize as MuiTextareaAutosize, Zoom as MuiZoom } from '@mui/material';
##### driver.mui (mui.Input (showroomInput) (dsl-screen-kit-web))
DSL:
```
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
  keyUp:
    assign:
      - path: phase
        value: '"keyUp"'
    routes: []
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Showroom.tsx
  Input as MuiInput,
...
   * @interface MuiInputChangeEvent
   */
  export interface MuiInputChangeEvent {
    /**
     * @type {string}
     * @memberof MuiInputChangeEvent
     */
    value: string;
  }

  export function MuiInputChangeEventFromJSON(json: any): MuiInputChangeEvent {
    return MuiInputChangeEventFromJSONTyped(json, false);
  }

  export function MuiInputChangeEventFromJSONTyped(json: any, ignoreDiscriminator: boolean): MuiInputChangeEvent {
    if (json == null) {
      return json;
    }
    return {
      'value': json['value'],
    };
  }

  export function MuiInputChangeEventToJSON(value?: MuiInputChangeEvent | null): any {
    return MuiInputChangeEventToJSONTyped(value, false);
  }

  export function MuiInputChangeEventToJSONTyped(
    value?: MuiInputChangeEvent | null,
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
              <MuiInput
                value={state.note}
                placeholder="An underlined note"
                fullWidth={true}
                endAdornment={(
                  <MuiInputAdornment position="end">
                    <Host
                      id={"showroomInputUnitText"}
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
                        text={"kg"}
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
                  "Showroom: element showroomInput: events.blur",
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
                        error = catchError(x2, "Showroom: element showroomInput: events.blur", "assign phase");
                      }
                    }
                  },
                )}
                onChange={((x3) => async (x4: { target: { value: Schemas.MuiInputChangeEvent['value'] } }) => {
                  await x3(Schemas.MuiInputChangeEventToJSON({ value: x4.target.value }));
                })(latestHandler(
                  latestHandlers,
                  "Showroom: element showroomInput: events.change",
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
                        error = catchError(x4, "Showroom: element showroomInput: events.change", "seam");
                      }
                    }
                    try {
                      const x1 = event.value;
                      setState((prev) => ({ ...prev, note: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomInput: events.change", "assign note");
                      }
                    }
                  },
                ))}
                onFocus={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomInput: events.focus",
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
                        error = catchError(x2, "Showroom: element showroomInput: events.focus", "assign phase");
                      }
                    }
                  },
                )}
                onInvalid={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomInput: events.invalid",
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
                        error = catchError(x2, "Showroom: element showroomInput: events.invalid", "assign phase");
                      }
                    }
                  },
                )}
                onKeyDown={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomInput: events.keyDown",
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
                        error = catchError(x2, "Showroom: element showroomInput: events.keyDown", "assign phase");
                      }
                    }
                  },
                )}
                onKeyUp={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomInput: events.keyUp",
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
                        error = catchError(x2, "Showroom: element showroomInput: events.keyUp", "assign phase");
                      }
                    }
                  },
                )}
              />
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
##### driver.mui (mui.InputBase (showroomBase) (dsl-screen-kit-web))
DSL:
```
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
    assign:
      - path: phase
        value: '"keyUp"'
    routes: []
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Showroom.tsx
  InputBase as MuiInputBase,
...
   * @interface MuiInputBaseChangeEvent
   */
  export interface MuiInputBaseChangeEvent {
    /**
     * @type {string}
     * @memberof MuiInputBaseChangeEvent
     */
    value: string;
  }

  export function MuiInputBaseChangeEventFromJSON(json: any): MuiInputBaseChangeEvent {
    return MuiInputBaseChangeEventFromJSONTyped(json, false);
  }

  export function MuiInputBaseChangeEventFromJSONTyped(
    json: any,
    ignoreDiscriminator: boolean,
  ): MuiInputBaseChangeEvent {
    if (json == null) {
      return json;
    }
    return {
      'value': json['value'],
    };
  }

  export function MuiInputBaseChangeEventToJSON(value?: MuiInputBaseChangeEvent | null): any {
    return MuiInputBaseChangeEventToJSONTyped(value, false);
  }

  export function MuiInputBaseChangeEventToJSONTyped(
    value?: MuiInputBaseChangeEvent | null,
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
              <MuiInputBase
                value={state.note}
                placeholder="A bare note"
                size="small"
                startAdornment={(
                  <MuiInputAdornment position="start">
                    <Host
                      id={"showroomBaseIconText"}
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
                        text={"#"}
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
                  "Showroom: element showroomBase: events.blur",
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
                        error = catchError(x2, "Showroom: element showroomBase: events.blur", "assign phase");
                      }
                    }
                  },
                )}
                onChange={((x5) => async (x6: { target: { value: Schemas.MuiInputBaseChangeEvent['value'] } }) => {
                  await x5(Schemas.MuiInputBaseChangeEventToJSON({ value: x6.target.value }));
                })(latestHandler(
                  latestHandlers,
                  "Showroom: element showroomBase: events.change",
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
                        error = catchError(x4, "Showroom: element showroomBase: events.change", "seam");
                      }
                    }
                    try {
                      const x1 = event.value;
                      setState((prev) => ({ ...prev, note: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomBase: events.change", "assign note");
                      }
                    }
                  },
                ))}
                onFocus={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomBase: events.focus",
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
                        error = catchError(x2, "Showroom: element showroomBase: events.focus", "assign phase");
                      }
                    }
                  },
                )}
                onInvalid={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomBase: events.invalid",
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
                        error = catchError(x2, "Showroom: element showroomBase: events.invalid", "assign phase");
                      }
                    }
                  },
                )}
                onKeyDown={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomBase: events.keyDown",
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
                        error = catchError(x2, "Showroom: element showroomBase: events.keyDown", "assign phase");
                      }
                    }
                  },
                )}
                onKeyUp={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomBase: events.keyUp",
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
                        error = catchError(x2, "Showroom: element showroomBase: events.keyUp", "assign phase");
                      }
                    }
                  },
                )}
              />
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
##### driver.mui (mui.OutlinedInput (showroomOutlined) (dsl-screen-kit-web))
DSL:
```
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
  OutlinedInput as MuiOutlinedInput,
...
   * @interface MuiOutlinedInputChangeEvent
   */
  export interface MuiOutlinedInputChangeEvent {
    /**
     * @type {string}
     * @memberof MuiOutlinedInputChangeEvent
     */
    value: string;
  }

  export function MuiOutlinedInputChangeEventFromJSON(json: any): MuiOutlinedInputChangeEvent {
    return MuiOutlinedInputChangeEventFromJSONTyped(json, false);
  }

  export function MuiOutlinedInputChangeEventFromJSONTyped(
    json: any,
    ignoreDiscriminator: boolean,
  ): MuiOutlinedInputChangeEvent {
    if (json == null) {
      return json;
    }
    return {
      'value': json['value'],
    };
  }

  export function MuiOutlinedInputChangeEventToJSON(value?: MuiOutlinedInputChangeEvent | null): any {
    return MuiOutlinedInputChangeEventToJSONTyped(value, false);
  }

  export function MuiOutlinedInputChangeEventToJSONTyped(
    value?: MuiOutlinedInputChangeEvent | null,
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
              <MuiOutlinedInput
                value={state.note}
                label="Note"
                notched={true}
                multiline={true}
                minRows={2}
                endAdornment={(
                  <MuiInputAdornment position="end">
                    <Host
                      id={"showroomOutlinedCountText"}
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
                        text={"max 120"}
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
                  "Showroom: element showroomOutlined: events.blur",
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
                        error = catchError(x2, "Showroom: element showroomOutlined: events.blur", "assign phase");
                      }
                    }
                  },
                )}
                onChange={((x7) => async (x8: { target: { value: Schemas.MuiOutlinedInputChangeEvent['value'] } }) => {
                  await x7(Schemas.MuiOutlinedInputChangeEventToJSON({ value: x8.target.value }));
                })(latestHandler(
                  latestHandlers,
                  "Showroom: element showroomOutlined: events.change",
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
                        error = catchError(x4, "Showroom: element showroomOutlined: events.change", "seam");
                      }
                    }
                    try {
                      const x1 = event.value;
                      setState((prev) => ({ ...prev, note: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomOutlined: events.change", "assign note");
                      }
                    }
                  },
                ))}
                onFocus={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomOutlined: events.focus",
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
                        error = catchError(x2, "Showroom: element showroomOutlined: events.focus", "assign phase");
                      }
                    }
                  },
                )}
                onInvalid={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomOutlined: events.invalid",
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
                        error = catchError(x2, "Showroom: element showroomOutlined: events.invalid", "assign phase");
                      }
                    }
                  },
                )}
                onKeyDown={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomOutlined: events.keyDown",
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
                        error = catchError(x2, "Showroom: element showroomOutlined: events.keyDown", "assign phase");
                      }
                    }
                  },
                )}
                onKeyUp={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomOutlined: events.keyUp",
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
                        error = catchError(x2, "Showroom: element showroomOutlined: events.keyUp", "assign phase");
                      }
                    }
                  },
                )}
              />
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
##### driver.mui (mui.TextareaAutosize (showroomTextarea) (dsl-screen-kit-web))
DSL:
```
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
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Showroom.tsx
  TextareaAutosize as MuiTextareaAutosize,
...
   * @interface MuiTextareaAutosizeChangeEvent
   */
  export interface MuiTextareaAutosizeChangeEvent {
    /**
     * @type {string}
     * @memberof MuiTextareaAutosizeChangeEvent
     */
    value: string;
  }

  export function MuiTextareaAutosizeChangeEventFromJSON(json: any): MuiTextareaAutosizeChangeEvent {
    return MuiTextareaAutosizeChangeEventFromJSONTyped(json, false);
  }

  export function MuiTextareaAutosizeChangeEventFromJSONTyped(
    json: any,
    ignoreDiscriminator: boolean,
  ): MuiTextareaAutosizeChangeEvent {
    if (json == null) {
      return json;
    }
    return {
      'value': json['value'],
    };
  }

  export function MuiTextareaAutosizeChangeEventToJSON(value?: MuiTextareaAutosizeChangeEvent | null): any {
    return MuiTextareaAutosizeChangeEventToJSONTyped(value, false);
  }

  export function MuiTextareaAutosizeChangeEventToJSONTyped(
    value?: MuiTextareaAutosizeChangeEvent | null,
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
              <MuiTextareaAutosize
                value={state.note}
                placeholder="A note that grows"
                minRows={2}
                maxRows={6}
                onBlur={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomTextarea: events.blur",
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
                        error = catchError(x2, "Showroom: element showroomTextarea: events.blur", "assign phase");
                      }
                    }
                  },
                )}
                onChange={((x9) => async (x10: { target: { value: Schemas.MuiTextareaAutosizeChangeEvent['value'] } }) => {
                  await x9(Schemas.MuiTextareaAutosizeChangeEventToJSON({ value: x10.target.value }));
                })(latestHandler(
                  latestHandlers,
                  "Showroom: element showroomTextarea: events.change",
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
                        error = catchError(x4, "Showroom: element showroomTextarea: events.change", "seam");
                      }
                    }
                    try {
                      const x1 = event.value;
                      setState((prev) => ({ ...prev, note: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomTextarea: events.change", "assign note");
                      }
                    }
                  },
                ))}
                onFocus={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomTextarea: events.focus",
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
                        error = catchError(x2, "Showroom: element showroomTextarea: events.focus", "assign phase");
                      }
                    }
                  },
                )}
                onInvalid={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomTextarea: events.invalid",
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
                        error = catchError(x2, "Showroom: element showroomTextarea: events.invalid", "assign phase");
                      }
                    }
                  },
                )}
                onKeyDown={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomTextarea: events.keyDown",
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
                        error = catchError(x2, "Showroom: element showroomTextarea: events.keyDown", "assign phase");
                      }
                    }
                  },
                )}
                onKeyUp={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomTextarea: events.keyUp",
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
                        error = catchError(x2, "Showroom: element showroomTextarea: events.keyUp", "assign phase");
                      }
                    }
                  },
                )}
              />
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
Imports: import { Autocomplete as MuiAutocomplete, Backdrop as MuiBackdrop, Button as MuiButton, ButtonBase as MuiButtonBase, Collapse as MuiCollapse, Fade as MuiFade, FilledInput as MuiFilledInput, Grow as MuiGrow, Input as MuiInput, InputAdornment as MuiInputAdornment, InputBase as MuiInputBase, MenuItem as MuiMenuItem, Modal as MuiModal, OutlinedInput as MuiOutlinedInput, Paper as MuiPaper, Select as MuiSelect, Slide as MuiSlide, Stack as MuiStack, Tab as MuiTab, TabScrollButton as MuiTabScrollButton, Table as MuiTable, TableBody as MuiTableBody, TableCell as MuiTableCell, TableHead as MuiTableHead, TableRow as MuiTableRow, Tabs as MuiTabs, TextField as MuiTextField, TextareaAutosize as MuiTextareaAutosize, Zoom as MuiZoom } from '@mui/material';; import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { runtime } from '../../../runtime/index.ts';
Runtime helpers: validateSchema
##### driver.mui (mui.TabScrollButton (showroomScroll) (dsl-screen-kit-web))
DSL:
```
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
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Showroom.tsx
  TabScrollButton as MuiTabScrollButton,
...
              />
              <MuiTabScrollButton
                direction="left"
                orientation="horizontal"
                disabled={state.presses > 9}
                onClick={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomScroll: events.click",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = state.presses + 1;
                      setState((prev) => ({ ...prev, presses: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomScroll: events.click", "assign presses");
                      }
                    }
                  },
                )}
                onFocusVisible={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomScroll: events.focusVisible",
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
                        error = catchError(x2, "Showroom: element showroomScroll: events.focusVisible", "assign phase");
                      }
                    }
                  },
                )}
```
Imports: import { Autocomplete as MuiAutocomplete, Backdrop as MuiBackdrop, Button as MuiButton, ButtonBase as MuiButtonBase, Collapse as MuiCollapse, Fade as MuiFade, FilledInput as MuiFilledInput, Grow as MuiGrow, Input as MuiInput, InputAdornment as MuiInputAdornment, InputBase as MuiInputBase, MenuItem as MuiMenuItem, Modal as MuiModal, OutlinedInput as MuiOutlinedInput, Paper as MuiPaper, Select as MuiSelect, Slide as MuiSlide, Stack as MuiStack, Tab as MuiTab, TabScrollButton as MuiTabScrollButton, Table as MuiTable, TableBody as MuiTableBody, TableCell as MuiTableCell, TableHead as MuiTableHead, TableRow as MuiTableRow, Tabs as MuiTabs, TextField as MuiTextField, TextareaAutosize as MuiTextareaAutosize, Zoom as MuiZoom } from '@mui/material';; import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';
##### driver.mui (mui.Backdrop (showroomBackdrop) (dsl-screen-kit-web))
DSL:
```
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
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Showroom.tsx
  Backdrop as MuiBackdrop,
...
              <MuiBackdrop
                open={state.backdropOpen}
                invisible={false}
                transitionDuration={200}
                onClick={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomBackdrop: events.click",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = false;
                      setState((prev) => ({ ...prev, backdropOpen: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(
                          x2,
                          "Showroom: element showroomBackdrop: events.click",
                          "assign backdropOpen",
                        );
                      }
                    }
                  },
                )}
              >
                <Host
                  id={"showroomBackdropText"}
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
                    text={"Saving the basket"}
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
              </MuiBackdrop>
```
Imports: import { Autocomplete as MuiAutocomplete, Backdrop as MuiBackdrop, Button as MuiButton, ButtonBase as MuiButtonBase, Collapse as MuiCollapse, Fade as MuiFade, FilledInput as MuiFilledInput, Grow as MuiGrow, Input as MuiInput, InputAdornment as MuiInputAdornment, InputBase as MuiInputBase, MenuItem as MuiMenuItem, Modal as MuiModal, OutlinedInput as MuiOutlinedInput, Paper as MuiPaper, Select as MuiSelect, Slide as MuiSlide, Stack as MuiStack, Tab as MuiTab, TabScrollButton as MuiTabScrollButton, Table as MuiTable, TableBody as MuiTableBody, TableCell as MuiTableCell, TableHead as MuiTableHead, TableRow as MuiTableRow, Tabs as MuiTabs, TextField as MuiTextField, TextareaAutosize as MuiTextareaAutosize, Zoom as MuiZoom } from '@mui/material';; import { Text as TextElement } from '../elements/Text.tsx';; import { Host } from '../elements/Host.tsx';; import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';
##### driver.mui (mui.Modal (showroomModal) (dsl-screen-kit-web))
DSL:
```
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
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Showroom.tsx
  Modal as MuiModal,
...
  Paper as MuiPaper,
...
   * @interface Schema3
   */
  export interface Schema3 {
    /**
     * @type {'backdropClick' | 'escapeKeyDown'}
     * @memberof Schema3
     */
    reason: 'backdropClick' | 'escapeKeyDown';
  }

  export function Schema3FromJSON(json: any): Schema3 {
    return Schema3FromJSONTyped(json, false);
  }

  export function Schema3FromJSONTyped(json: any, ignoreDiscriminator: boolean): Schema3 {
    if (json == null) {
      return json;
    }
    return {
      'reason': json['reason'],
    };
  }

  export function Schema3ToJSON(value?: Schema3 | null): any {
    return Schema3ToJSONTyped(value, false);
  }

  export function Schema3ToJSONTyped(value?: Schema3 | null, ignoreDiscriminator: boolean = false): any {
    if (value == null) {
      return value;
    }

    return {
      'reason': value['reason'],
    };
  }

  export const schemaOfSchema3: import('zod').ZodType = z.lazy(() =>
    z.object({ reason: z.enum(["backdropClick", "escapeKeyDown"]) }).strict(),
  );

  /**
   * Validate a JSON payload against the Schema3 schema and convert it.
   * Throws a ZodError describing the first mismatch.
   */
  export function Schema3Validate(json: any): Schema3 {
    schemaOfSchema3.parse(json);
    return Schema3FromJSON(json);
  }

  /**
   * Check whether a value satisfies the Schema3 schema.
   */
  export function instanceOfSchema3(value: any): value is Schema3 {
    return schemaOfSchema3.safeParse(value).success;
  }

  /**
   * The zero value of Schema3: every required field at the zero of its
   * own type, every optional field absent.
   */
  export function zeroOfSchema3(): Schema3 {
    return {
      reason: "backdropClick",
    };
  }

  /**
   * @export
   * @interface MuiModalCloseEvent
   */
  export interface MuiModalCloseEvent {
    /**
     * @type {'backdropClick' | 'escapeKeyDown'}
     * @memberof MuiModalCloseEvent
     */
    reason: 'backdropClick' | 'escapeKeyDown';
  }

  export function MuiModalCloseEventFromJSON(json: any): MuiModalCloseEvent {
    return MuiModalCloseEventFromJSONTyped(json, false);
  }

  export function MuiModalCloseEventFromJSONTyped(json: any, ignoreDiscriminator: boolean): MuiModalCloseEvent {
    if (json == null) {
      return json;
    }
    return {
      'reason': json['reason'],
    };
  }

  export function MuiModalCloseEventToJSON(value?: MuiModalCloseEvent | null): any {
    return MuiModalCloseEventToJSONTyped(value, false);
  }

  export function MuiModalCloseEventToJSONTyped(
    value?: MuiModalCloseEvent | null,
    ignoreDiscriminator: boolean = false,
  ): any {
    if (value == null) {
      return value;
    }

    return {
      'reason': value['reason'],
    };
  }

  /**
   * @export
...
              <MuiModal
                open={state.modalOpen}
                closeAfterTransition={false}
                keepMounted={false}
                onClose={((x16) => async (x17: unknown, x18: Schemas.MuiModalCloseEvent['reason']) => {
                  await x16(Schemas.MuiModalCloseEventToJSON({ reason: x18 }));
                })(latestHandler(
                  latestHandlers,
                  "Showroom: element showroomModal: events.close",
                  async (x5: unknown) => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    let event = Schemas.zeroOfSchema3();
                    try {
                      event = Schemas.Schema3FromJSON(runtime.validateSchema(Schemas.schemaOfSchema3, x5, 'event'));
                    } catch (x6) {
                      if (error === null) {
                        error = catchError(x6, "Showroom: element showroomModal: events.close", "seam");
                      }
                    }
                    try {
                      const x1 = false;
                      setState((prev) => ({ ...prev, modalOpen: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(x2, "Showroom: element showroomModal: events.close", "assign modalOpen");
                      }
                    }
                    try {
                      const x3 = event.reason;
                      setState((prev) => ({ ...prev, closeReason: x3 }));
                    } catch (x4) {
                      if (error === null) {
                        error = catchError(x4, "Showroom: element showroomModal: events.close", "assign closeReason");
                      }
                    }
                  },
                ))}
                onTransitionEnter={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomModal: events.transitionEnter",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "transitionEnter";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(
                          x2,
                          "Showroom: element showroomModal: events.transitionEnter",
                          "assign phase",
                        );
                      }
                    }
                  },
                )}
                onTransitionExited={latestHandler(
                  latestHandlers,
                  "Showroom: element showroomModal: events.transitionExited",
                  async () => {
                    let state: State = liveState.get();
                    const setState = (next: State | ((prev: State) => State)): void => {
                      state = typeof next === 'function' ? next(state) : next;
                      liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                    };
                    let error: DslErrorView<any> | null = null;
                    try {
                      const x1 = "transitionExited";
                      setState((prev) => ({ ...prev, phase: x1 }));
                    } catch (x2) {
                      if (error === null) {
                        error = catchError(
                          x2,
                          "Showroom: element showroomModal: events.transitionExited",
                          "assign phase",
                        );
                      }
                    }
                  },
                )}
              >
                <MuiPaper>
                  <Host
                    id={"showroomModalText"}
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
                      text={"Press Escape or click outside to close"}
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
                </MuiPaper>
              </MuiModal>
...
                  onChange={((x19) => async (x20: unknown, x21: Schemas.MuiTabsChangeEvent['value']) => {
                    await x19(Schemas.MuiTabsChangeEventToJSON({ value: x21 }));
...
                  onChange={((x22) => async (x23: { target: { value: Schemas.MuiSelectChangeEvent['value'] } }) => {
                    await x22(Schemas.MuiSelectChangeEventToJSON({ value: x23.target.value }));
```
Imports: import { Autocomplete as MuiAutocomplete, Backdrop as MuiBackdrop, Button as MuiButton, ButtonBase as MuiButtonBase, Collapse as MuiCollapse, Fade as MuiFade, FilledInput as MuiFilledInput, Grow as MuiGrow, Input as MuiInput, InputAdornment as MuiInputAdornment, InputBase as MuiInputBase, MenuItem as MuiMenuItem, Modal as MuiModal, OutlinedInput as MuiOutlinedInput, Paper as MuiPaper, Select as MuiSelect, Slide as MuiSlide, Stack as MuiStack, Tab as MuiTab, TabScrollButton as MuiTabScrollButton, Table as MuiTable, TableBody as MuiTableBody, TableCell as MuiTableCell, TableHead as MuiTableHead, TableRow as MuiTableRow, Tabs as MuiTabs, TextField as MuiTextField, TextareaAutosize as MuiTextareaAutosize, Zoom as MuiZoom } from '@mui/material';; import { Text as TextElement } from '../elements/Text.tsx';; import { Host } from '../elements/Host.tsx';; import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';
Runtime helpers: validateSchema
##### driver.mui (mui.Paper (showroomModalPaper) (dsl-screen-kit-web))
DSL:
```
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
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Showroom.tsx
  Paper as MuiPaper,
...
              >
                <MuiPaper>
                  <Host
                    id={"showroomModalText"}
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
                      text={"Press Escape or click outside to close"}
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
                </MuiPaper>
              </MuiModal>
```
Imports: import { Autocomplete as MuiAutocomplete, Backdrop as MuiBackdrop, Button as MuiButton, ButtonBase as MuiButtonBase, Collapse as MuiCollapse, Fade as MuiFade, FilledInput as MuiFilledInput, Grow as MuiGrow, Input as MuiInput, InputAdornment as MuiInputAdornment, InputBase as MuiInputBase, MenuItem as MuiMenuItem, Modal as MuiModal, OutlinedInput as MuiOutlinedInput, Paper as MuiPaper, Select as MuiSelect, Slide as MuiSlide, Stack as MuiStack, Tab as MuiTab, TabScrollButton as MuiTabScrollButton, Table as MuiTable, TableBody as MuiTableBody, TableCell as MuiTableCell, TableHead as MuiTableHead, TableRow as MuiTableRow, Tabs as MuiTabs, TextField as MuiTextField, TextareaAutosize as MuiTextareaAutosize, Zoom as MuiZoom } from '@mui/material';; import { Text as TextElement } from '../elements/Text.tsx';; import { Host } from '../elements/Host.tsx';
##### driver.mui (mui.Tabs (showroomTabs) (dsl-screen-kit-web))
DSL:
```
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
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Showroom.tsx
  Tab as MuiTab,
...
  Tabs as MuiTabs,
...
   * @interface MuiTabsChangeEvent
   */
  export interface MuiTabsChangeEvent {
    /**
     * @type {string}
     * @memberof MuiTabsChangeEvent
     */
    value: string;
  }

  export function MuiTabsChangeEventFromJSON(json: any): MuiTabsChangeEvent {
    return MuiTabsChangeEventFromJSONTyped(json, false);
  }

  export function MuiTabsChangeEventFromJSONTyped(json: any, ignoreDiscriminator: boolean): MuiTabsChangeEvent {
    if (json == null) {
      return json;
    }
    return {
      'value': json['value'],
    };
  }

  export function MuiTabsChangeEventToJSON(value?: MuiTabsChangeEvent | null): any {
    return MuiTabsChangeEventToJSONTyped(value, false);
  }

  export function MuiTabsChangeEventToJSONTyped(
    value?: MuiTabsChangeEvent | null,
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
                id={"showroomTabs"}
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
                <MuiTabs
                  value={state.tab}
                  variant="fullWidth"
                  onChange={((x19) => async (x20: unknown, x21: Schemas.MuiTabsChangeEvent['value']) => {
                    await x19(Schemas.MuiTabsChangeEventToJSON({ value: x21 }));
                  })(latestHandler(
                    latestHandlers,
                    "Showroom: element showroomTabs: events.change",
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
                          error = catchError(x4, "Showroom: element showroomTabs: events.change", "seam");
                        }
                      }
                      try {
                        const x1 = event.value;
                        setState((prev) => ({ ...prev, tab: x1 }));
                      } catch (x2) {
                        if (error === null) {
                          error = catchError(x2, "Showroom: element showroomTabs: events.change", "assign tab");
                        }
                      }
                    },
                  ))}
                >
                  <MuiTab value="home" label="Home" />
                  <MuiTab value="saved" label="Saved" />
                  <MuiTab value="profile" label="Profile" />
                </MuiTabs>
              </Host>
              <Host
...
                  onChange={((x22) => async (x23: { target: { value: Schemas.MuiSelectChangeEvent['value'] } }) => {
                    await x22(Schemas.MuiSelectChangeEventToJSON({ value: x23.target.value }));
```
Imports: import { Autocomplete as MuiAutocomplete, Backdrop as MuiBackdrop, Button as MuiButton, ButtonBase as MuiButtonBase, Collapse as MuiCollapse, Fade as MuiFade, FilledInput as MuiFilledInput, Grow as MuiGrow, Input as MuiInput, InputAdornment as MuiInputAdornment, InputBase as MuiInputBase, MenuItem as MuiMenuItem, Modal as MuiModal, OutlinedInput as MuiOutlinedInput, Paper as MuiPaper, Select as MuiSelect, Slide as MuiSlide, Stack as MuiStack, Tab as MuiTab, TabScrollButton as MuiTabScrollButton, Table as MuiTable, TableBody as MuiTableBody, TableCell as MuiTableCell, TableHead as MuiTableHead, TableRow as MuiTableRow, Tabs as MuiTabs, TextField as MuiTextField, TextareaAutosize as MuiTextareaAutosize, Zoom as MuiZoom } from '@mui/material';; import { Host } from '../elements/Host.tsx';; import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { runtime } from '../../../runtime/index.ts';
Runtime helpers: validateSchema
##### driver.mui (mui.Tab (showroomTabHome) (dsl-screen-kit-web))
DSL:
```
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
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Showroom.tsx
                  <MuiTab value="home" label="Home" />
```
Imports: import { Autocomplete as MuiAutocomplete, Backdrop as MuiBackdrop, Button as MuiButton, ButtonBase as MuiButtonBase, Collapse as MuiCollapse, Fade as MuiFade, FilledInput as MuiFilledInput, Grow as MuiGrow, Input as MuiInput, InputAdornment as MuiInputAdornment, InputBase as MuiInputBase, MenuItem as MuiMenuItem, Modal as MuiModal, OutlinedInput as MuiOutlinedInput, Paper as MuiPaper, Select as MuiSelect, Slide as MuiSlide, Stack as MuiStack, Tab as MuiTab, TabScrollButton as MuiTabScrollButton, Table as MuiTable, TableBody as MuiTableBody, TableCell as MuiTableCell, TableHead as MuiTableHead, TableRow as MuiTableRow, Tabs as MuiTabs, TextField as MuiTextField, TextareaAutosize as MuiTextareaAutosize, Zoom as MuiZoom } from '@mui/material';
##### driver.mui (mui.Select (showroomSelect) (dsl-screen-kit-web))
DSL:
```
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
slots: {}
events:
  change:
    assign:
      - path: size
        value: ${event.value}
    routes: []
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Showroom.tsx
  MenuItem as MuiMenuItem,
...
  Select as MuiSelect,
...
  /**
   * @export
   * @interface MuiSelectChangeEvent
   */
  export interface MuiSelectChangeEvent {
    /**
     * @type {string}
     * @memberof MuiSelectChangeEvent
     */
    value: string;
  }

  export function MuiSelectChangeEventFromJSON(json: any): MuiSelectChangeEvent {
    return MuiSelectChangeEventFromJSONTyped(json, false);
  }

  export function MuiSelectChangeEventFromJSONTyped(json: any, ignoreDiscriminator: boolean): MuiSelectChangeEvent {
    if (json == null) {
      return json;
    }
    return {
      'value': json['value'],
    };
  }

  export function MuiSelectChangeEventToJSON(value?: MuiSelectChangeEvent | null): any {
    return MuiSelectChangeEventToJSONTyped(value, false);
  }

  export function MuiSelectChangeEventToJSONTyped(
    value?: MuiSelectChangeEvent | null,
    ignoreDiscriminator: boolean = false,
  ): any {
    if (value == null) {
      return value;
    }

    return {
      'value': value['value'],
    };
  }
...
              <Host
                id={"showroomSelect"}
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
                <MuiSelect
                  value={state.size}
                  fullWidth={true}
                  onChange={((x22) => async (x23: { target: { value: Schemas.MuiSelectChangeEvent['value'] } }) => {
                    await x22(Schemas.MuiSelectChangeEventToJSON({ value: x23.target.value }));
                  })(latestHandler(
                    latestHandlers,
                    "Showroom: element showroomSelect: events.change",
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
                          error = catchError(x4, "Showroom: element showroomSelect: events.change", "seam");
                        }
                      }
                      try {
                        const x1 = event.value;
                        setState((prev) => ({ ...prev, size: x1 }));
                      } catch (x2) {
                        if (error === null) {
                          error = catchError(x2, "Showroom: element showroomSelect: events.change", "assign size");
                        }
                      }
                    },
                  ))}
                >
                  <MuiMenuItem value="small">
                    <Host
                      id={"showroomSizeSmallText"}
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
                        text={"Small"}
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
                  </MuiMenuItem>
                  <MuiMenuItem value="medium">
                    <Host
                      id={"showroomSizeMediumText"}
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
                        text={"Medium"}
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
                  </MuiMenuItem>
                  <MuiMenuItem value="large">
                    <Host
                      id={"showroomSizeLargeText"}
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
                        text={"Large"}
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
                  </MuiMenuItem>
                </MuiSelect>
              </Host>
```
Imports: import { Autocomplete as MuiAutocomplete, Backdrop as MuiBackdrop, Button as MuiButton, ButtonBase as MuiButtonBase, Collapse as MuiCollapse, Fade as MuiFade, FilledInput as MuiFilledInput, Grow as MuiGrow, Input as MuiInput, InputAdornment as MuiInputAdornment, InputBase as MuiInputBase, MenuItem as MuiMenuItem, Modal as MuiModal, OutlinedInput as MuiOutlinedInput, Paper as MuiPaper, Select as MuiSelect, Slide as MuiSlide, Stack as MuiStack, Tab as MuiTab, TabScrollButton as MuiTabScrollButton, Table as MuiTable, TableBody as MuiTableBody, TableCell as MuiTableCell, TableHead as MuiTableHead, TableRow as MuiTableRow, Tabs as MuiTabs, TextField as MuiTextField, TextareaAutosize as MuiTextareaAutosize, Zoom as MuiZoom } from '@mui/material';; import { Text as TextElement } from '../elements/Text.tsx';; import { Host } from '../elements/Host.tsx';; import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { runtime } from '../../../runtime/index.ts';
Runtime helpers: validateSchema
##### driver.mui (mui.MenuItem (showroomSizeSmall) (dsl-screen-kit-web))
DSL:
```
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
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Showroom.tsx
                  <MuiMenuItem value="small">
                    <Host
                      id={"showroomSizeSmallText"}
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
                        text={"Small"}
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
                  </MuiMenuItem>
```
Imports: import { Text as TextElement } from '../elements/Text.tsx';; import { Host } from '../elements/Host.tsx';; import { Autocomplete as MuiAutocomplete, Backdrop as MuiBackdrop, Button as MuiButton, ButtonBase as MuiButtonBase, Collapse as MuiCollapse, Fade as MuiFade, FilledInput as MuiFilledInput, Grow as MuiGrow, Input as MuiInput, InputAdornment as MuiInputAdornment, InputBase as MuiInputBase, MenuItem as MuiMenuItem, Modal as MuiModal, OutlinedInput as MuiOutlinedInput, Paper as MuiPaper, Select as MuiSelect, Slide as MuiSlide, Stack as MuiStack, Tab as MuiTab, TabScrollButton as MuiTabScrollButton, Table as MuiTable, TableBody as MuiTableBody, TableCell as MuiTableCell, TableHead as MuiTableHead, TableRow as MuiTableRow, Tabs as MuiTabs, TextField as MuiTextField, TextareaAutosize as MuiTextareaAutosize, Zoom as MuiZoom } from '@mui/material';
##### driver.mui (mui.Table (showroomTable) (dsl-screen-kit-web))
DSL:
```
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
              - id: showroomTableHeadPriceText
                element: Text
                props:
                  text: '"Price"'
            slots: {}
        slots: {}
    slots: {}
  - id: showroomTableBody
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
        props: {}
        children:
          - id: showroomTableKettleItem
            element: driver
            driver: mui
            ref: mui.TableCell
            props: {}
            children:
              - id: showroomTableKettleItemText
                element: Text
                props:
                  text: '"Kettle"'
            slots: {}
          - id: showroomTableKettlePrice
            element: driver
            driver: mui
            ref: mui.TableCell
            props: {}
            children:
              - id: showroomTableKettlePriceText
                element: Text
                props:
                  text: '"USD 40"'
            slots: {}
        slots: {}
    slots: {}
slots: {}
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Showroom.tsx
  Table as MuiTable,
  TableBody as MuiTableBody,
  TableCell as MuiTableCell,
  TableHead as MuiTableHead,
  TableRow as MuiTableRow,
...
            >
              <Host
                id={"showroomTable"}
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
                <MuiTable size="small">
                  <MuiTableHead>
                    <MuiTableRow>
                      <MuiTableCell>
                        <Host
                          id={"showroomTableHeadItemText"}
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
                            text={"Item"}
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
                      </MuiTableCell>
                      <MuiTableCell>
                        <Host
                          id={"showroomTableHeadPriceText"}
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
                            text={"Price"}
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
                      </MuiTableCell>
                    </MuiTableRow>
                  </MuiTableHead>
                  <MuiTableBody>
                    <MuiTableRow>
                      <MuiTableCell>
                        <Host
                          id={"showroomTableMugItemText"}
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
                            text={"Mug"}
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
                      </MuiTableCell>
                      <MuiTableCell>
                        <Host
                          id={"showroomTableMugPriceText"}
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
                            text={"USD 12"}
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
                      </MuiTableCell>
                    </MuiTableRow>
                    <MuiTableRow>
                      <MuiTableCell>
                        <Host
                          id={"showroomTableKettleItemText"}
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
                            text={"Kettle"}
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
                      </MuiTableCell>
                      <MuiTableCell>
                        <Host
                          id={"showroomTableKettlePriceText"}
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
                            text={"USD 40"}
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
                      </MuiTableCell>
                    </MuiTableRow>
                  </MuiTableBody>
                </MuiTable>
              </Host>
            </Column>
```
Imports: import { Autocomplete as MuiAutocomplete, Backdrop as MuiBackdrop, Button as MuiButton, ButtonBase as MuiButtonBase, Collapse as MuiCollapse, Fade as MuiFade, FilledInput as MuiFilledInput, Grow as MuiGrow, Input as MuiInput, InputAdornment as MuiInputAdornment, InputBase as MuiInputBase, MenuItem as MuiMenuItem, Modal as MuiModal, OutlinedInput as MuiOutlinedInput, Paper as MuiPaper, Select as MuiSelect, Slide as MuiSlide, Stack as MuiStack, Tab as MuiTab, TabScrollButton as MuiTabScrollButton, Table as MuiTable, TableBody as MuiTableBody, TableCell as MuiTableCell, TableHead as MuiTableHead, TableRow as MuiTableRow, Tabs as MuiTabs, TextField as MuiTextField, TextareaAutosize as MuiTextareaAutosize, Zoom as MuiZoom } from '@mui/material';; import { Column } from '../elements/Column.tsx';; import { Text as TextElement } from '../elements/Text.tsx';; import { Host } from '../elements/Host.tsx';
##### driver.mui (mui.TableHead (showroomTableHead) (dsl-screen-kit-web))
DSL:
```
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
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Showroom.tsx
  TableHead as MuiTableHead,
...
                  <MuiTableHead>
                    <MuiTableRow>
                      <MuiTableCell>
                        <Host
                          id={"showroomTableHeadItemText"}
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
                            text={"Item"}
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
                      </MuiTableCell>
                      <MuiTableCell>
                        <Host
                          id={"showroomTableHeadPriceText"}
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
                            text={"Price"}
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
                      </MuiTableCell>
                    </MuiTableRow>
                  </MuiTableHead>
```
Imports: import { Autocomplete as MuiAutocomplete, Backdrop as MuiBackdrop, Button as MuiButton, ButtonBase as MuiButtonBase, Collapse as MuiCollapse, Fade as MuiFade, FilledInput as MuiFilledInput, Grow as MuiGrow, Input as MuiInput, InputAdornment as MuiInputAdornment, InputBase as MuiInputBase, MenuItem as MuiMenuItem, Modal as MuiModal, OutlinedInput as MuiOutlinedInput, Paper as MuiPaper, Select as MuiSelect, Slide as MuiSlide, Stack as MuiStack, Tab as MuiTab, TabScrollButton as MuiTabScrollButton, Table as MuiTable, TableBody as MuiTableBody, TableCell as MuiTableCell, TableHead as MuiTableHead, TableRow as MuiTableRow, Tabs as MuiTabs, TextField as MuiTextField, TextareaAutosize as MuiTextareaAutosize, Zoom as MuiZoom } from '@mui/material';; import { Text as TextElement } from '../elements/Text.tsx';; import { Host } from '../elements/Host.tsx';
##### driver.mui (mui.TableRow (showroomTableHeadRow) (dsl-screen-kit-web))
DSL:
```
id: showroomTableHeadRow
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
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Showroom.tsx
                  <MuiTableHead>
                    <MuiTableRow>
                      <MuiTableCell>
                        <Host
                          id={"showroomTableHeadItemText"}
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
                            text={"Item"}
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
                      </MuiTableCell>
                      <MuiTableCell>
                        <Host
                          id={"showroomTableHeadPriceText"}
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
                            text={"Price"}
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
                      </MuiTableCell>
                    </MuiTableRow>
                  </MuiTableHead>
```
Imports: import { Text as TextElement } from '../elements/Text.tsx';; import { Host } from '../elements/Host.tsx';; import { Autocomplete as MuiAutocomplete, Backdrop as MuiBackdrop, Button as MuiButton, ButtonBase as MuiButtonBase, Collapse as MuiCollapse, Fade as MuiFade, FilledInput as MuiFilledInput, Grow as MuiGrow, Input as MuiInput, InputAdornment as MuiInputAdornment, InputBase as MuiInputBase, MenuItem as MuiMenuItem, Modal as MuiModal, OutlinedInput as MuiOutlinedInput, Paper as MuiPaper, Select as MuiSelect, Slide as MuiSlide, Stack as MuiStack, Tab as MuiTab, TabScrollButton as MuiTabScrollButton, Table as MuiTable, TableBody as MuiTableBody, TableCell as MuiTableCell, TableHead as MuiTableHead, TableRow as MuiTableRow, Tabs as MuiTabs, TextField as MuiTextField, TextareaAutosize as MuiTextareaAutosize, Zoom as MuiZoom } from '@mui/material';
##### driver.mui (mui.TableCell (showroomTableHeadItem) (dsl-screen-kit-web))
DSL:
```
id: showroomTableHeadItem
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
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Showroom.tsx
                          id={"showroomTableHeadItemText"}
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
                            text={"Item"}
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
                      </MuiTableCell>
                      <MuiTableCell>
                        <Host
```
Imports: import { Text as TextElement } from '../elements/Text.tsx';; import { Host } from '../elements/Host.tsx';; import { Autocomplete as MuiAutocomplete, Backdrop as MuiBackdrop, Button as MuiButton, ButtonBase as MuiButtonBase, Collapse as MuiCollapse, Fade as MuiFade, FilledInput as MuiFilledInput, Grow as MuiGrow, Input as MuiInput, InputAdornment as MuiInputAdornment, InputBase as MuiInputBase, MenuItem as MuiMenuItem, Modal as MuiModal, OutlinedInput as MuiOutlinedInput, Paper as MuiPaper, Select as MuiSelect, Slide as MuiSlide, Stack as MuiStack, Tab as MuiTab, TabScrollButton as MuiTabScrollButton, Table as MuiTable, TableBody as MuiTableBody, TableCell as MuiTableCell, TableHead as MuiTableHead, TableRow as MuiTableRow, Tabs as MuiTabs, TextField as MuiTextField, TextareaAutosize as MuiTextareaAutosize, Zoom as MuiZoom } from '@mui/material';
##### driver.mui (mui.TableBody (showroomTableBody) (dsl-screen-kit-web))
DSL:
```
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
    props: {}
    children:
      - id: showroomTableKettleItem
        element: driver
        driver: mui
        ref: mui.TableCell
        props: {}
        children:
          - id: showroomTableKettleItemText
            element: Text
            props:
              text: '"Kettle"'
        slots: {}
      - id: showroomTableKettlePrice
        element: driver
        driver: mui
        ref: mui.TableCell
        props: {}
        children:
          - id: showroomTableKettlePriceText
            element: Text
            props:
              text: '"USD 40"'
        slots: {}
    slots: {}
slots: {}
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Showroom.tsx
  TableBody as MuiTableBody,
...
                  <MuiTableBody>
                    <MuiTableRow>
                      <MuiTableCell>
                        <Host
                          id={"showroomTableMugItemText"}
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
                            text={"Mug"}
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
                      </MuiTableCell>
                      <MuiTableCell>
                        <Host
                          id={"showroomTableMugPriceText"}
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
                            text={"USD 12"}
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
                      </MuiTableCell>
                    </MuiTableRow>
                    <MuiTableRow>
                      <MuiTableCell>
                        <Host
                          id={"showroomTableKettleItemText"}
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
                            text={"Kettle"}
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
                      </MuiTableCell>
                      <MuiTableCell>
                        <Host
                          id={"showroomTableKettlePriceText"}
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
                            text={"USD 40"}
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
                      </MuiTableCell>
                    </MuiTableRow>
                  </MuiTableBody>
```
Imports: import { Autocomplete as MuiAutocomplete, Backdrop as MuiBackdrop, Button as MuiButton, ButtonBase as MuiButtonBase, Collapse as MuiCollapse, Fade as MuiFade, FilledInput as MuiFilledInput, Grow as MuiGrow, Input as MuiInput, InputAdornment as MuiInputAdornment, InputBase as MuiInputBase, MenuItem as MuiMenuItem, Modal as MuiModal, OutlinedInput as MuiOutlinedInput, Paper as MuiPaper, Select as MuiSelect, Slide as MuiSlide, Stack as MuiStack, Tab as MuiTab, TabScrollButton as MuiTabScrollButton, Table as MuiTable, TableBody as MuiTableBody, TableCell as MuiTableCell, TableHead as MuiTableHead, TableRow as MuiTableRow, Tabs as MuiTabs, TextField as MuiTextField, TextareaAutosize as MuiTextareaAutosize, Zoom as MuiZoom } from '@mui/material';; import { Text as TextElement } from '../elements/Text.tsx';; import { Host } from '../elements/Host.tsx';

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
##### element.slot (cardAction (dsl-screen-kit-web))
DSL:
```
id: cardAction
element: slot
name: action
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/components/ProductCard.tsx
import type { JSX, ReactNode } from 'react';
...
import { useLiveState } from '../app/states.tsx';
...
interface Slots {
  action?: ReactNode;
}
...
  slots: Slots;
...
  { input, callbacks, events, slots, rootHost }: Props,
...
            {slots.action}
```
Imports: import type { JSX, ReactNode } from 'react';; import { useLiveState } from '../app/states.tsx';

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at theme.components.ProductCard.tree.child.children.4:
```yaml
id: cardAction
element: slot
name: action
```
