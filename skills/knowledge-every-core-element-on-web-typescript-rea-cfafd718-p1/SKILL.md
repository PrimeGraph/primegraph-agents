---
name: knowledge-every-core-element-on-web-typescript-rea-cfafd718-p1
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
 * @interface MuiSearchChangeEvent
 */
interface MuiSearchChangeEvent {
  /**
   * @type {string}
   * @memberof MuiSearchChangeEvent
   */
  value: string;
}

function MuiSearchChangeEventFromJSON(json: any): MuiSearchChangeEvent {
  return MuiSearchChangeEventFromJSONTyped(json, false);
}

function MuiSearchChangeEventFromJSONTyped(json: any, ignoreDiscriminator: boolean): MuiSearchChangeEvent {
  if (json == null) {
    return json;
  }
  return {
    'value': json['value'],
  };
}

function MuiSearchChangeEventToJSON(value?: MuiSearchChangeEvent | null): any {
  return MuiSearchChangeEventToJSONTyped(value, false);
}

function MuiSearchChangeEventToJSONTyped(
  value?: MuiSearchChangeEvent | null,
  ignoreDiscriminator: boolean = false,
): any {
  if (value == null) {
    return value;
  }

  return {
    'value': value['value'],
  };
}

const schemaOfMuiSearchChangeEvent: import('zod').ZodType = z.lazy(() =>
  z.object({ value: z.string() }).strict(),
);

/**
 * Validate a JSON payload against the MuiSearchChangeEvent schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function MuiSearchChangeEventValidate(json: any): MuiSearchChangeEvent {
  schemaOfMuiSearchChangeEvent.parse(json);
  return MuiSearchChangeEventFromJSON(json);
}

/**
 * Check whether a value satisfies the MuiSearchChangeEvent schema.
 */
function instanceOfMuiSearchChangeEvent(value: any): value is MuiSearchChangeEvent {
  return schemaOfMuiSearchChangeEvent.safeParse(value).success;
}

/**
 * The zero value of MuiSearchChangeEvent: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfMuiSearchChangeEvent(): MuiSearchChangeEvent {
  return {
    value: "",
  };
}

/**
 * @export
 * @interface MuiTextFieldChangeEvent
 */
interface MuiTextFieldChangeEvent {
  /**
   * @type {string}
   * @memberof MuiTextFieldChangeEvent
   */
  value: string;
}

function MuiTextFieldChangeEventFromJSON(json: any): MuiTextFieldChangeEvent {
  return MuiTextFieldChangeEventFromJSONTyped(json, false);
}

function MuiTextFieldChangeEventFromJSONTyped(json: any, ignoreDiscriminator: boolean): MuiTextFieldChangeEvent {
  if (json == null) {
    return json;
  }
  return {
    'value': json['value'],
  };
}

function MuiTextFieldChangeEventToJSON(value?: MuiTextFieldChangeEvent | null): any {
  return MuiTextFieldChangeEventToJSONTyped(value, false);
}

function MuiTextFieldChangeEventToJSONTyped(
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
 * @interface MuiCategoryChangeEvent
 */
interface MuiCategoryChangeEvent {
  /**
   * @type {string}
   * @memberof MuiCategoryChangeEvent
   */
  value: string | null;
  /**
   * @type {'createOption' | 'selectOption' | 'removeOption' | 'clear' | 'blur'}
   * @memberof MuiCategoryChangeEvent
   */
  reason: 'createOption' | 'selectOption' | 'removeOption' | 'clear' | 'blur';
}

function MuiCategoryChangeEventFromJSON(json: any): MuiCategoryChangeEvent {
  return MuiCategoryChangeEventFromJSONTyped(json, false);
}

function MuiCategoryChangeEventFromJSONTyped(json: any, ignoreDiscriminator: boolean): MuiCategoryChangeEvent {
  if (json == null) {
    return json;
  }
  return {
    'value': json['value'],
    'reason': json['reason'],
  };
}

function MuiCategoryChangeEventToJSON(value?: MuiCategoryChangeEvent | null): any {
  return MuiCategoryChangeEventToJSONTyped(value, false);
}

function MuiCategoryChangeEventToJSONTyped(
  value?: MuiCategoryChangeEvent | null,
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

const schemaOfMuiCategoryChangeEvent: import('zod').ZodType = z.lazy(() =>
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
 * Validate a JSON payload against the MuiCategoryChangeEvent schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function MuiCategoryChangeEventValidate(json: any): MuiCategoryChangeEvent {
  schemaOfMuiCategoryChangeEvent.parse(json);
  return MuiCategoryChangeEventFromJSON(json);
}

/**
 * Check whether a value satisfies the MuiCategoryChangeEvent schema.
 */
function instanceOfMuiCategoryChangeEvent(value: any): value is MuiCategoryChangeEvent {
  return schemaOfMuiCategoryChangeEvent.safeParse(value).success;
}

/**
 * The zero value of MuiCategoryChangeEvent: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfMuiCategoryChangeEvent(): MuiCategoryChangeEvent {
  return {
    value: null,
    reason: "createOption",
  };
}

/**
 * @export
 * @interface MuiAutocompleteChangeEvent
 */
interface MuiAutocompleteChangeEvent {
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

function MuiAutocompleteChangeEventFromJSON(json: any): MuiAutocompleteChangeEvent {
  return MuiAutocompleteChangeEventFromJSONTyped(json, false);
}

function MuiAutocompleteChangeEventFromJSONTyped(json: any, ignoreDiscriminator: boolean): MuiAutocompleteChangeEvent {
  if (json == null) {
    return json;
  }
  return {
    'value': json['value'],
    'reason': json['reason'],
  };
}

function MuiAutocompleteChangeEventToJSON(value?: MuiAutocompleteChangeEvent | null): any {
  return MuiAutocompleteChangeEventToJSONTyped(value, false);
}

function MuiAutocompleteChangeEventToJSONTyped(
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
                    onChange={((x5) => async (x6: { target: { value: MuiTextFieldChangeEvent['value'] } }) => {
                      await x5(MuiTextFieldChangeEventToJSON({ value: x6.target.value }));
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
                        let event = zeroOfMuiSearchChangeEvent();
                        try {
                          event = MuiSearchChangeEventFromJSON(
                            runtime.validateSchema(schemaOfMuiSearchChangeEvent, x2, 'event'),
                          );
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
                    onChange={((x8) => async (x9: unknown, x10: MuiAutocompleteChangeEvent['value'], x11: MuiAutocompleteChangeEvent['reason']) => {
                      await x8(MuiAutocompleteChangeEventToJSON({ value: x10, reason: x11 }));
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
                        let event = zeroOfMuiCategoryChangeEvent();
                        try {
                          event = MuiCategoryChangeEventFromJSON(
                            runtime.validateSchema(schemaOfMuiCategoryChangeEvent, x2, 'event'),
                          );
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
 * @interface MuiSearchChangeEvent
 */
interface MuiSearchChangeEvent {
  /**
   * @type {string}
   * @memberof MuiSearchChangeEvent
   */
  value: string;
}

function MuiSearchChangeEventFromJSON(json: any): MuiSearchChangeEvent {
  return MuiSearchChangeEventFromJSONTyped(json, false);
}

function MuiSearchChangeEventFromJSONTyped(json: any, ignoreDiscriminator: boolean): MuiSearchChangeEvent {
  if (json == null) {
    return json;
  }
  return {
    'value': json['value'],
  };
}

function MuiSearchChangeEventToJSON(value?: MuiSearchChangeEvent | null): any {
  return MuiSearchChangeEventToJSONTyped(value, false);
}

function MuiSearchChangeEventToJSONTyped(
  value?: MuiSearchChangeEvent | null,
  ignoreDiscriminator: boolean = false,
): any {
  if (value == null) {
    return value;
  }

  return {
    'value': value['value'],
  };
}

const schemaOfMuiSearchChangeEvent: import('zod').ZodType = z.lazy(() =>
  z.object({ value: z.string() }).strict(),
);

/**
 * Validate a JSON payload against the MuiSearchChangeEvent schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function MuiSearchChangeEventValidate(json: any): MuiSearchChangeEvent {
  schemaOfMuiSearchChangeEvent.parse(json);
  return MuiSearchChangeEventFromJSON(json);
}

/**
 * Check whether a value satisfies the MuiSearchChangeEvent schema.
 */
function instanceOfMuiSearchChangeEvent(value: any): value is MuiSearchChangeEvent {
  return schemaOfMuiSearchChangeEvent.safeParse(value).success;
}

/**
 * The zero value of MuiSearchChangeEvent: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfMuiSearchChangeEvent(): MuiSearchChangeEvent {
  return {
    value: "",
  };
}

/**
 * @export
 * @interface MuiTextFieldChangeEvent
 */
interface MuiTextFieldChangeEvent {
  /**
   * @type {string}
   * @memberof MuiTextFieldChangeEvent
   */
  value: string;
}

function MuiTextFieldChangeEventFromJSON(json: any): MuiTextFieldChangeEvent {
  return MuiTextFieldChangeEventFromJSONTyped(json, false);
}

function MuiTextFieldChangeEventFromJSONTyped(json: any, ignoreDiscriminator: boolean): MuiTextFieldChangeEvent {
  if (json == null) {
    return json;
  }
  return {
    'value': json['value'],
  };
}

function MuiTextFieldChangeEventToJSON(value?: MuiTextFieldChangeEvent | null): any {
  return MuiTextFieldChangeEventToJSONTyped(value, false);
}

function MuiTextFieldChangeEventToJSONTyped(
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
                    onChange={((x5) => async (x6: { target: { value: MuiTextFieldChangeEvent['value'] } }) => {
                      await x5(MuiTextFieldChangeEventToJSON({ value: x6.target.value }));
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
                        let event = zeroOfMuiSearchChangeEvent();
                        try {
                          event = MuiSearchChangeEventFromJSON(
                            runtime.validateSchema(schemaOfMuiSearchChangeEvent, x2, 'event'),
                          );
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
                    onChange={((x8) => async (x9: unknown, x10: MuiAutocompleteChangeEvent['value'], x11: MuiAutocompleteChangeEvent['reason']) => {
                      await x8(MuiAutocompleteChangeEventToJSON({ value: x10, reason: x11 }));
```
Imports: import { default as x1 } from '../../../assets/Logo-6856ef8d.png?url';; import { Host } from '../elements/Host.tsx';; import { default as x3 } from '../../../assets/Hero-16affadf.lottie?url';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { Autocomplete as MuiAutocomplete, Button as MuiButton, Card as MuiCard, CardHeader as MuiCardHeader, Divider as MuiDivider, Stack as MuiStack, TextField as MuiTextField } from '@mui/material';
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
 * @interface MuiCategoryChangeEvent
 */
interface MuiCategoryChangeEvent {
  /**
   * @type {string}
   * @memberof MuiCategoryChangeEvent
   */
  value: string | null;
  /**
   * @type {'createOption' | 'selectOption' | 'removeOption' | 'clear' | 'blur'}
   * @memberof MuiCategoryChangeEvent
   */
  reason: 'createOption' | 'selectOption' | 'removeOption' | 'clear' | 'blur';
}

function MuiCategoryChangeEventFromJSON(json: any): MuiCategoryChangeEvent {
  return MuiCategoryChangeEventFromJSONTyped(json, false);
}

function MuiCategoryChangeEventFromJSONTyped(json: any, ignoreDiscriminator: boolean): MuiCategoryChangeEvent {
  if (json == null) {
    return json;
  }
  return {
    'value': json['value'],
    'reason': json['reason'],
  };
}

function MuiCategoryChangeEventToJSON(value?: MuiCategoryChangeEvent | null): any {
  return MuiCategoryChangeEventToJSONTyped(value, false);
}

function MuiCategoryChangeEventToJSONTyped(
  value?: MuiCategoryChangeEvent | null,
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

const schemaOfMuiCategoryChangeEvent: import('zod').ZodType = z.lazy(() =>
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
 * Validate a JSON payload against the MuiCategoryChangeEvent schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function MuiCategoryChangeEventValidate(json: any): MuiCategoryChangeEvent {
  schemaOfMuiCategoryChangeEvent.parse(json);
  return MuiCategoryChangeEventFromJSON(json);
}

/**
 * Check whether a value satisfies the MuiCategoryChangeEvent schema.
 */
function instanceOfMuiCategoryChangeEvent(value: any): value is MuiCategoryChangeEvent {
  return schemaOfMuiCategoryChangeEvent.safeParse(value).success;
}

/**
 * The zero value of MuiCategoryChangeEvent: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfMuiCategoryChangeEvent(): MuiCategoryChangeEvent {
  return {
    value: null,
    reason: "createOption",
  };
}

/**
 * @export
 * @interface MuiAutocompleteChangeEvent
 */
interface MuiAutocompleteChangeEvent {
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

function MuiAutocompleteChangeEventFromJSON(json: any): MuiAutocompleteChangeEvent {
  return MuiAutocompleteChangeEventFromJSONTyped(json, false);
}

function MuiAutocompleteChangeEventFromJSONTyped(json: any, ignoreDiscriminator: boolean): MuiAutocompleteChangeEvent {
  if (json == null) {
    return json;
  }
  return {
    'value': json['value'],
    'reason': json['reason'],
  };
}

function MuiAutocompleteChangeEventToJSON(value?: MuiAutocompleteChangeEvent | null): any {
  return MuiAutocompleteChangeEventToJSONTyped(value, false);
}

function MuiAutocompleteChangeEventToJSONTyped(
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
                    onChange={((x8) => async (x9: unknown, x10: MuiAutocompleteChangeEvent['value'], x11: MuiAutocompleteChangeEvent['reason']) => {
                      await x8(MuiAutocompleteChangeEventToJSON({ value: x10, reason: x11 }));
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
                        let event = zeroOfMuiCategoryChangeEvent();
                        try {
                          event = MuiCategoryChangeEventFromJSON(
                            runtime.validateSchema(schemaOfMuiCategoryChangeEvent, x2, 'event'),
                          );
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
export function ProductCard({ input, callbacks, events, slots, rootHost }: Props): JSX.Element {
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
