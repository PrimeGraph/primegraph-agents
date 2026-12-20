---
name: knowledge-every-core-element-on-every-platform-c6725ff8-p2
description: "Reference text the PrimeGraph agents load at their start; it is never invoked by hand."
user-invocable: false
---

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
