---
name: knowledge-the-parts-of-a-screen-entries-settings-r-063886cd-p0
description: "Reference text the PrimeGraph agents load at their start; it is never invoked by hand."
user-invocable: false
---

## The parts of a screen: entries, settings, routes, handlers and state

### screen entry.web
An entry subscription of a screen; on its source it optionally runs logic, writes the state, requests permissions, then evaluates the route table, in the order of a handler; a step that fails is skipped and the first failure is kept in `error`, as for a handler A screen event of the web platform

#### Facts
Part of ScreenKitEntry.

#### Fields
##### ScreenKitWebEntrySource - A screen event of the web platform
- kind: one of "web", required
- event: ScreenKitWebScreenEvent, required

##### ScreenKitWebScreenEvent - Screen lifecycle events the web platform (React + react-router) delivers; routeOpen is subscribed through the webRoute entry source, which carries the route
Members: "routeClose", "appear", "disappear", "resume", "pause", "resize", "breakpointChange", "orientationChange", "themeChange", "localeChange", "online", "offline"


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### screen.entry.web (Home.Appear (dsl-screen-kit-web))
DSL:
```
entry:
  - name: Appear
    source:
      kind: web
      event: appear
    logic:
      call: dsl-screen-kit-web-logic.yaml#/Search
      input: '${{ "query": state.query }}'
      callbacks: {}
    assign:
      - path: showSnack
        value: 'true'
    routes: []
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/app/App.tsx
import { useEntrySubscriptions } from './entries.tsx';
...
/** Runs the platform entries inside every provider they read. */
function EntrySubscriptions(): null {
  useEntrySubscriptions();
  return null;
}
...
      <EntrySubscriptions />
--- src/screen-kit/DslScreenKitWebScreenKit/app/entries.tsx
import { catchError, enqueueEvent } from '../../../runtime/screen-kit.ts';
import type { DslErrorView } from '@primegraph/core';
import { heldState, useShownScreens } from './states.tsx';
import { useEffect, useLayoutEffect, useRef } from 'react';
import { useNavigationState } from './navigation.tsx';
import * as DslScreenKitWebLogicFrontend from '../../../frontend/DslScreenKitWebLogicFrontend/index.ts';
import type * as DslScreenKitWebModelsModels from '../../../models/DslScreenKitWebModelsModels/index.ts';
import * as DslScreenKitWebScreenKit from '../app/screens.tsx';

function useHomeAppearEntry() {
  type State = {
    userId: string;
    query: string;
    items: DslScreenKitWebModelsModels.Product[];
    category: string;
    notify: boolean;
    volume: number;
    showDialog: boolean;
    showSnack: boolean;
  };
  return () => enqueueEvent(async () => {
    const x1 = heldState<State>(DslScreenKitWebScreenKit.Home);
    let state: State = x1 !== undefined ? x1.get() : {
      userId: "",
      query: "",
      items: [],
      category: "all",
      notify: false,
      volume: 50,
      showDialog: false,
      showSnack: false,
    };
    const setState = (next: State | ((prev: State) => State)): void => {
      state = typeof next === 'function' ? next(state) : next;
      x1?.set((prev) => (typeof next === 'function' ? next(prev) : next));
    };
    let error: DslErrorView<any> | null = null;
    try {
      const x1: Parameters<typeof DslScreenKitWebLogicFrontend.Search>[0] = { "query": state.query };
      await DslScreenKitWebLogicFrontend.Search(x1);
    } catch (x2) {
      if (error === null) {
        error = catchError(x2, "Home: entry Appear", "logic");
      }
    }
    try {
      setState((prev) => ({ ...prev, showSnack: true }));
    } catch (x3) {
      if (error === null) {
        error = catchError(x3, "Home: entry Appear", "assign showSnack");
      }
    }
  });
}

/**
 * Runs every platform entry of the graph while the screen holding it is shown: a screen
 * holding its state for the entries per instance shown, once it is mounted with that state.
 */
export function useEntrySubscriptions(): void {
  const navigation = useNavigationState();
  const top = navigation.layers[navigation.layers.length - 1]?.screen;
  const base = navigation.layers[0]?.screen;
  const shown = useShownScreens();
  const x1 = useHomeAppearEntry();
  const latest = useRef({ x1 });
  useLayoutEffect(() => {
    latest.current = { x1 };
  });
  const x2 = useRef<unknown>(undefined);
  useEffect(() => {
    const x3 = top === DslScreenKitWebScreenKit.Home
      ? shown.get(DslScreenKitWebScreenKit.Home)
      : undefined;
    if (x2.current === x3) {
      return;
    }
    x2.current = x3;
    if (x3 === undefined) {
      return;
    }
    void latest.current.x1();
  }, [
    top === DslScreenKitWebScreenKit.Home
      ? shown.get(DslScreenKitWebScreenKit.Home)
      : undefined,
  ]);
}
```
Imports: import { useEntrySubscriptions } from './entries.tsx';; import { catchError, enqueueEvent } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { heldState, useShownScreens } from './states.tsx';; import { useEffect, useLayoutEffect, useRef } from 'react';; import { useNavigationState } from './navigation.tsx';; import * as DslScreenKitWebLogicFrontend from '../../../frontend/DslScreenKitWebLogicFrontend/index.ts';; import type * as DslScreenKitWebModelsModels from '../../../models/DslScreenKitWebModelsModels/index.ts';; import * as DslScreenKitWebScreenKit from '../app/screens.tsx';
##### screen.entry.web (Home.OnRouteClose (dsl-screen-kit-web))
DSL:
```
entry:
  - name: OnRouteClose
    source:
      kind: web
      event: routeClose
    logic:
      call: dsl-screen-kit-web-logic.yaml#/Search
      input: '${{ "query": state.query }}'
      callbacks: {}
    assign:
      - path: showSnack
        value: 'true'
    routes: []
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/app/entries.tsx
function useHomeOnRouteCloseEntry() {
  type State = {
    userId: string;
    query: string;
    items: DslScreenKitWebModelsModels.Product[];
    category: string;
    notify: boolean;
    volume: number;
    showDialog: boolean;
    showSnack: boolean;
  };
  return () => enqueueEvent(async () => {
    const x1 = heldState<State>(DslScreenKitWebScreenKit.Home);
    let state: State = x1 !== undefined ? x1.get() : {
      userId: "",
      query: "",
      items: [],
      category: "all",
      notify: false,
      volume: 50,
      showDialog: false,
      showSnack: false,
    };
    const setState = (next: State | ((prev: State) => State)): void => {
      state = typeof next === 'function' ? next(state) : next;
      x1?.set((prev) => (typeof next === 'function' ? next(prev) : next));
    };
    let error: DslErrorView<any> | null = null;
    try {
      const x1: Parameters<typeof DslScreenKitWebLogicFrontend.Search>[0] = { "query": state.query };
      await DslScreenKitWebLogicFrontend.Search(x1);
    } catch (x2) {
      if (error === null) {
        error = catchError(x2, "Home: entry OnRouteClose", "logic");
      }
    }
    try {
      setState((prev) => ({ ...prev, showSnack: true }));
    } catch (x3) {
      if (error === null) {
        error = catchError(x3, "Home: entry OnRouteClose", "assign showSnack");
      }
    }
  });
}
...
  const x2 = useHomeOnRouteCloseEntry();
  const latest = useRef({ x1, x2 });
...
    latest.current = { x1, x2 };
...
  const x3 = useRef<unknown>(undefined);
...
    const x4 = top === DslScreenKitWebScreenKit.Home
...
    if (x3.current === x4) {
...
    x3.current = x4;
    if (x4 === undefined) {
...
  useEffect(() => {
    if (!(base === DslScreenKitWebScreenKit.Home)) {
      return undefined;
    }
    return () => {
      void latest.current.x2();
    };
  }, [base === DslScreenKitWebScreenKit.Home]);
```
Imports: import { catchError, enqueueEvent } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { heldState, useShownScreens } from './states.tsx';; import { useEffect, useLayoutEffect, useRef } from 'react';; import * as DslScreenKitWebLogicFrontend from '../../../frontend/DslScreenKitWebLogicFrontend/index.ts';; import type * as DslScreenKitWebModelsModels from '../../../models/DslScreenKitWebModelsModels/index.ts';; import * as DslScreenKitWebScreenKit from '../app/screens.tsx';
##### screen.entry.web (Home.OnDisappear (dsl-screen-kit-web))
DSL:
```
entry:
  - name: OnDisappear
    source:
      kind: web
      event: disappear
    logic:
      call: dsl-screen-kit-web-logic.yaml#/Search
      input: '${{ "query": state.query }}'
      callbacks: {}
    assign:
      - path: showSnack
        value: 'true'
    routes: []
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/app/entries.tsx
function useHomeOnDisappearEntry() {
  type State = {
    userId: string;
    query: string;
    items: DslScreenKitWebModelsModels.Product[];
    category: string;
    notify: boolean;
    volume: number;
    showDialog: boolean;
    showSnack: boolean;
  };
  return () => enqueueEvent(async () => {
    const x1 = heldState<State>(DslScreenKitWebScreenKit.Home);
    let state: State = x1 !== undefined ? x1.get() : {
      userId: "",
      query: "",
      items: [],
      category: "all",
      notify: false,
      volume: 50,
      showDialog: false,
      showSnack: false,
    };
    const setState = (next: State | ((prev: State) => State)): void => {
      state = typeof next === 'function' ? next(state) : next;
      x1?.set((prev) => (typeof next === 'function' ? next(prev) : next));
    };
    let error: DslErrorView<any> | null = null;
    try {
      const x1: Parameters<typeof DslScreenKitWebLogicFrontend.Search>[0] = { "query": state.query };
      await DslScreenKitWebLogicFrontend.Search(x1);
    } catch (x2) {
      if (error === null) {
        error = catchError(x2, "Home: entry OnDisappear", "logic");
      }
    }
    try {
      setState((prev) => ({ ...prev, showSnack: true }));
    } catch (x3) {
      if (error === null) {
        error = catchError(x3, "Home: entry OnDisappear", "assign showSnack");
      }
    }
  });
}
...
  const x2 = useHomeOnDisappearEntry();
  const latest = useRef({ x1, x2 });
...
    latest.current = { x1, x2 };
...
  const x3 = useRef<unknown>(undefined);
...
    const x4 = top === DslScreenKitWebScreenKit.Home
...
    if (x3.current === x4) {
...
    x3.current = x4;
    if (x4 === undefined) {
...
  }, [
    top === DslScreenKitWebScreenKit.Home
      ? shown.get(DslScreenKitWebScreenKit.Home)
      : undefined,
  ]);
  useEffect(() => {
    const x5 = top === DslScreenKitWebScreenKit.Home
      ? shown.get(DslScreenKitWebScreenKit.Home)
      : undefined;
    if (x5 === undefined) {
      return undefined;
    }
    return () => {
      void latest.current.x2();
    };
```
Imports: import { catchError, enqueueEvent } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { heldState, useShownScreens } from './states.tsx';; import { useEffect, useLayoutEffect, useRef } from 'react';; import * as DslScreenKitWebLogicFrontend from '../../../frontend/DslScreenKitWebLogicFrontend/index.ts';; import type * as DslScreenKitWebModelsModels from '../../../models/DslScreenKitWebModelsModels/index.ts';; import * as DslScreenKitWebScreenKit from '../app/screens.tsx';
##### screen.entry.web (Home.OnResume (dsl-screen-kit-web))
DSL:
```
entry:
  - name: OnResume
    source:
      kind: web
      event: resume
    logic:
      call: dsl-screen-kit-web-logic.yaml#/Search
      input: '${{ "query": state.query }}'
      callbacks: {}
    assign:
      - path: showSnack
        value: 'true'
    routes: []
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/app/entries.tsx
function useHomeOnResumeEntry() {
  type State = {
    userId: string;
    query: string;
    items: DslScreenKitWebModelsModels.Product[];
    category: string;
    notify: boolean;
    volume: number;
    showDialog: boolean;
    showSnack: boolean;
  };
  return () => enqueueEvent(async () => {
    const x1 = heldState<State>(DslScreenKitWebScreenKit.Home);
    let state: State = x1 !== undefined ? x1.get() : {
      userId: "",
      query: "",
      items: [],
      category: "all",
      notify: false,
      volume: 50,
      showDialog: false,
      showSnack: false,
    };
    const setState = (next: State | ((prev: State) => State)): void => {
      state = typeof next === 'function' ? next(state) : next;
      x1?.set((prev) => (typeof next === 'function' ? next(prev) : next));
    };
    let error: DslErrorView<any> | null = null;
    try {
      const x1: Parameters<typeof DslScreenKitWebLogicFrontend.Search>[0] = { "query": state.query };
      await DslScreenKitWebLogicFrontend.Search(x1);
    } catch (x2) {
      if (error === null) {
        error = catchError(x2, "Home: entry OnResume", "logic");
      }
    }
    try {
      setState((prev) => ({ ...prev, showSnack: true }));
    } catch (x3) {
      if (error === null) {
        error = catchError(x3, "Home: entry OnResume", "assign showSnack");
      }
    }
  });
}
...
  const x2 = useHomeOnResumeEntry();
  const latest = useRef({ x1, x2 });
...
    latest.current = { x1, x2 };
...
  const x3 = useRef<unknown>(undefined);
...
    const x4 = top === DslScreenKitWebScreenKit.Home
...
    if (x3.current === x4) {
...
    x3.current = x4;
    if (x4 === undefined) {
...
  }, [
    top === DslScreenKitWebScreenKit.Home
      ? shown.get(DslScreenKitWebScreenKit.Home)
      : undefined,
  ]);
  useEffect(() => {
    const x5 = top === DslScreenKitWebScreenKit.Home
      ? shown.get(DslScreenKitWebScreenKit.Home)
      : undefined;
    if (x5 === undefined) {
      return undefined;
    }
    const listener = (): void => {
      if (document.visibilityState === 'visible') {
        void latest.current.x2();
      }
    };
    document.addEventListener('visibilitychange', listener);
    return () => document.removeEventListener('visibilitychange', listener);
```
Imports: import { catchError, enqueueEvent } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { heldState, useShownScreens } from './states.tsx';; import { useEffect, useLayoutEffect, useRef } from 'react';; import * as DslScreenKitWebLogicFrontend from '../../../frontend/DslScreenKitWebLogicFrontend/index.ts';; import type * as DslScreenKitWebModelsModels from '../../../models/DslScreenKitWebModelsModels/index.ts';; import * as DslScreenKitWebScreenKit from '../app/screens.tsx';
##### screen.entry.web (Home.OnPause (dsl-screen-kit-web))
DSL:
```
entry:
  - name: OnPause
    source:
      kind: web
      event: pause
    logic:
      call: dsl-screen-kit-web-logic.yaml#/Search
      input: '${{ "query": state.query }}'
      callbacks: {}
    assign:
      - path: showSnack
        value: 'true'
    routes: []
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/app/entries.tsx
function useHomeOnPauseEntry() {
  type State = {
    userId: string;
    query: string;
    items: DslScreenKitWebModelsModels.Product[];
    category: string;
    notify: boolean;
    volume: number;
    showDialog: boolean;
    showSnack: boolean;
  };
  return () => enqueueEvent(async () => {
    const x1 = heldState<State>(DslScreenKitWebScreenKit.Home);
    let state: State = x1 !== undefined ? x1.get() : {
      userId: "",
      query: "",
      items: [],
      category: "all",
      notify: false,
      volume: 50,
      showDialog: false,
      showSnack: false,
    };
    const setState = (next: State | ((prev: State) => State)): void => {
      state = typeof next === 'function' ? next(state) : next;
      x1?.set((prev) => (typeof next === 'function' ? next(prev) : next));
    };
    let error: DslErrorView<any> | null = null;
    try {
      const x1: Parameters<typeof DslScreenKitWebLogicFrontend.Search>[0] = { "query": state.query };
      await DslScreenKitWebLogicFrontend.Search(x1);
    } catch (x2) {
      if (error === null) {
        error = catchError(x2, "Home: entry OnPause", "logic");
      }
    }
    try {
      setState((prev) => ({ ...prev, showSnack: true }));
    } catch (x3) {
      if (error === null) {
        error = catchError(x3, "Home: entry OnPause", "assign showSnack");
      }
    }
  });
}
...
  const x2 = useHomeOnPauseEntry();
  const latest = useRef({ x1, x2 });
...
    latest.current = { x1, x2 };
...
  const x3 = useRef<unknown>(undefined);
...
    const x4 = top === DslScreenKitWebScreenKit.Home
...
    if (x3.current === x4) {
...
    x3.current = x4;
    if (x4 === undefined) {
...
  }, [
    top === DslScreenKitWebScreenKit.Home
      ? shown.get(DslScreenKitWebScreenKit.Home)
      : undefined,
  ]);
  useEffect(() => {
    const x5 = top === DslScreenKitWebScreenKit.Home
      ? shown.get(DslScreenKitWebScreenKit.Home)
      : undefined;
    if (x5 === undefined) {
      return undefined;
    }
    const listener = (): void => {
      if (document.visibilityState === 'hidden') {
        void latest.current.x2();
      }
    };
    document.addEventListener('visibilitychange', listener);
    return () => document.removeEventListener('visibilitychange', listener);
```
Imports: import { catchError, enqueueEvent } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { heldState, useShownScreens } from './states.tsx';; import { useEffect, useLayoutEffect, useRef } from 'react';; import * as DslScreenKitWebLogicFrontend from '../../../frontend/DslScreenKitWebLogicFrontend/index.ts';; import type * as DslScreenKitWebModelsModels from '../../../models/DslScreenKitWebModelsModels/index.ts';; import * as DslScreenKitWebScreenKit from '../app/screens.tsx';
##### screen.entry.web (Home.OnResize (dsl-screen-kit-web))
DSL:
```
entry:
  - name: OnResize
    source:
      kind: web
      event: resize
    logic:
      call: dsl-screen-kit-web-logic.yaml#/Search
      input: '${{ "query": state.query }}'
      callbacks: {}
    assign:
      - path: showSnack
        value: 'true'
    routes: []
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/app/entries.tsx
function useHomeOnResizeEntry() {
  type State = {
    userId: string;
    query: string;
    items: DslScreenKitWebModelsModels.Product[];
    category: string;
    notify: boolean;
    volume: number;
    showDialog: boolean;
    showSnack: boolean;
  };
  return () => enqueueEvent(async () => {
    const x1 = heldState<State>(DslScreenKitWebScreenKit.Home);
    let state: State = x1 !== undefined ? x1.get() : {
      userId: "",
      query: "",
      items: [],
      category: "all",
      notify: false,
      volume: 50,
      showDialog: false,
      showSnack: false,
    };
    const setState = (next: State | ((prev: State) => State)): void => {
      state = typeof next === 'function' ? next(state) : next;
      x1?.set((prev) => (typeof next === 'function' ? next(prev) : next));
    };
    let error: DslErrorView<any> | null = null;
    try {
      const x1: Parameters<typeof DslScreenKitWebLogicFrontend.Search>[0] = { "query": state.query };
      await DslScreenKitWebLogicFrontend.Search(x1);
    } catch (x2) {
      if (error === null) {
        error = catchError(x2, "Home: entry OnResize", "logic");
      }
    }
    try {
      setState((prev) => ({ ...prev, showSnack: true }));
    } catch (x3) {
      if (error === null) {
        error = catchError(x3, "Home: entry OnResize", "assign showSnack");
      }
    }
  });
}
...
  const x2 = useHomeOnResizeEntry();
  const latest = useRef({ x1, x2 });
...
    latest.current = { x1, x2 };
...
  const x3 = useRef<unknown>(undefined);
...
    const x4 = top === DslScreenKitWebScreenKit.Home
...
    if (x3.current === x4) {
...
    x3.current = x4;
    if (x4 === undefined) {
...
  }, [
    top === DslScreenKitWebScreenKit.Home
      ? shown.get(DslScreenKitWebScreenKit.Home)
      : undefined,
  ]);
  useEffect(() => {
    const x5 = top === DslScreenKitWebScreenKit.Home
      ? shown.get(DslScreenKitWebScreenKit.Home)
      : undefined;
    if (x5 === undefined) {
      return undefined;
    }
    const listener = (): void => {
      const frame = document.querySelector("[data-sk-app=\"frame\"]");
      if (frame !== null) {
        void latest.current.x2();
      }
    };
    window.addEventListener('resize', listener);
    return () => window.removeEventListener('resize', listener);
```
Imports: import { catchError, enqueueEvent } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { heldState, useShownScreens } from './states.tsx';; import { useEffect, useLayoutEffect, useRef } from 'react';; import * as DslScreenKitWebLogicFrontend from '../../../frontend/DslScreenKitWebLogicFrontend/index.ts';; import type * as DslScreenKitWebModelsModels from '../../../models/DslScreenKitWebModelsModels/index.ts';; import * as DslScreenKitWebScreenKit from '../app/screens.tsx';
##### screen.entry.web (Home.OnBreakpointChange (dsl-screen-kit-web))
DSL:
```
entry:
  - name: OnBreakpointChange
    source:
      kind: web
      event: breakpointChange
    logic:
      call: dsl-screen-kit-web-logic.yaml#/Search
      input: '${{ "query": state.query }}'
      callbacks: {}
    assign:
      - path: showSnack
        value: 'true'
    routes: []
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/app/entries.tsx
import { theme } from '../theme/index.tsx';
...
function useHomeOnBreakpointChangeEntry() {
  type State = {
    userId: string;
    query: string;
    items: DslScreenKitWebModelsModels.Product[];
    category: string;
    notify: boolean;
    volume: number;
    showDialog: boolean;
    showSnack: boolean;
  };
  return () => enqueueEvent(async () => {
    const x1 = heldState<State>(DslScreenKitWebScreenKit.Home);
    let state: State = x1 !== undefined ? x1.get() : {
      userId: "",
      query: "",
      items: [],
      category: "all",
      notify: false,
      volume: 50,
      showDialog: false,
      showSnack: false,
    };
    const setState = (next: State | ((prev: State) => State)): void => {
      state = typeof next === 'function' ? next(state) : next;
      x1?.set((prev) => (typeof next === 'function' ? next(prev) : next));
    };
    let error: DslErrorView<any> | null = null;
    try {
      const x1: Parameters<typeof DslScreenKitWebLogicFrontend.Search>[0] = { "query": state.query };
      await DslScreenKitWebLogicFrontend.Search(x1);
    } catch (x2) {
      if (error === null) {
        error = catchError(x2, "Home: entry OnBreakpointChange", "logic");
      }
    }
    try {
      setState((prev) => ({ ...prev, showSnack: true }));
    } catch (x3) {
      if (error === null) {
        error = catchError(x3, "Home: entry OnBreakpointChange", "assign showSnack");
      }
    }
  });
}
...
  const x2 = useHomeOnBreakpointChangeEntry();
  const latest = useRef({ x1, x2 });
...
    latest.current = { x1, x2 };
...
  const x3 = useRef<unknown>(undefined);
...
    const x4 = top === DslScreenKitWebScreenKit.Home
...
    if (x3.current === x4) {
...
    x3.current = x4;
    if (x4 === undefined) {
...
  }, [
    top === DslScreenKitWebScreenKit.Home
      ? shown.get(DslScreenKitWebScreenKit.Home)
      : undefined,
  ]);
  useEffect(() => {
    const x5 = top === DslScreenKitWebScreenKit.Home
      ? shown.get(DslScreenKitWebScreenKit.Home)
      : undefined;
    if (x5 === undefined) {
      return undefined;
    }
    const bands = ['mobile', 'tablet', 'desktop', 'wide'] as const;
    const queries = [theme.breakpoints.small, theme.breakpoints.medium, theme.breakpoints.large]
      .filter((width) => width <= 430)
      .map(
      (width) => window.matchMedia(`(min-width: ${width}px)`),
    );
    const listener = (): void => {
      const band = bands[queries.filter((query) => query.matches).length];
      void latest.current.x2();
    };
    queries.forEach((query) => query.addEventListener('change', listener));
    return () => queries.forEach((query) => query.removeEventListener('change', listener));
```
Imports: import { theme } from '../theme/index.tsx';; import { catchError, enqueueEvent } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { heldState, useShownScreens } from './states.tsx';; import { useEffect, useLayoutEffect, useRef } from 'react';; import * as DslScreenKitWebLogicFrontend from '../../../frontend/DslScreenKitWebLogicFrontend/index.ts';; import type * as DslScreenKitWebModelsModels from '../../../models/DslScreenKitWebModelsModels/index.ts';; import * as DslScreenKitWebScreenKit from '../app/screens.tsx';
##### screen.entry.web (Home.OnOrientationChange (dsl-screen-kit-web))
DSL:
```
entry:
  - name: OnOrientationChange
    source:
      kind: web
      event: orientationChange
    logic:
      call: dsl-screen-kit-web-logic.yaml#/Search
      input: '${{ "query": state.query }}'
      callbacks: {}
    assign:
      - path: showSnack
        value: 'true'
    routes: []
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/app/entries.tsx
function useHomeOnOrientationChangeEntry() {
  type State = {
    userId: string;
    query: string;
    items: DslScreenKitWebModelsModels.Product[];
    category: string;
    notify: boolean;
    volume: number;
    showDialog: boolean;
    showSnack: boolean;
  };
  return () => enqueueEvent(async () => {
    const x1 = heldState<State>(DslScreenKitWebScreenKit.Home);
    let state: State = x1 !== undefined ? x1.get() : {
      userId: "",
      query: "",
      items: [],
      category: "all",
      notify: false,
      volume: 50,
      showDialog: false,
      showSnack: false,
    };
    const setState = (next: State | ((prev: State) => State)): void => {
      state = typeof next === 'function' ? next(state) : next;
      x1?.set((prev) => (typeof next === 'function' ? next(prev) : next));
    };
    let error: DslErrorView<any> | null = null;
    try {
      const x1: Parameters<typeof DslScreenKitWebLogicFrontend.Search>[0] = { "query": state.query };
      await DslScreenKitWebLogicFrontend.Search(x1);
    } catch (x2) {
      if (error === null) {
        error = catchError(x2, "Home: entry OnOrientationChange", "logic");
      }
    }
    try {
      setState((prev) => ({ ...prev, showSnack: true }));
    } catch (x3) {
      if (error === null) {
        error = catchError(x3, "Home: entry OnOrientationChange", "assign showSnack");
      }
    }
  });
}
...
  const x2 = useHomeOnOrientationChangeEntry();
  const latest = useRef({ x1, x2 });
...
    latest.current = { x1, x2 };
...
  const x3 = useRef<unknown>(undefined);
...
    const x4 = top === DslScreenKitWebScreenKit.Home
...
    if (x3.current === x4) {
...
    x3.current = x4;
    if (x4 === undefined) {
...
  }, [
    top === DslScreenKitWebScreenKit.Home
      ? shown.get(DslScreenKitWebScreenKit.Home)
      : undefined,
  ]);
  useEffect(() => {
    const x5 = top === DslScreenKitWebScreenKit.Home
      ? shown.get(DslScreenKitWebScreenKit.Home)
      : undefined;
    if (x5 === undefined) {
      return undefined;
    }
    const listener = (): void => {
      void latest.current.x2();
    };
    screen.orientation.addEventListener('change', listener);
    return () => screen.orientation.removeEventListener('change', listener);
```
Imports: import { catchError, enqueueEvent } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { heldState, useShownScreens } from './states.tsx';; import { useEffect, useLayoutEffect, useRef } from 'react';; import * as DslScreenKitWebLogicFrontend from '../../../frontend/DslScreenKitWebLogicFrontend/index.ts';; import type * as DslScreenKitWebModelsModels from '../../../models/DslScreenKitWebModelsModels/index.ts';; import * as DslScreenKitWebScreenKit from '../app/screens.tsx';
##### screen.entry.web (Home.OnThemeChange (dsl-screen-kit-web))
DSL:
```
entry:
  - name: OnThemeChange
    source:
      kind: web
      event: themeChange
    logic:
      call: dsl-screen-kit-web-logic.yaml#/Search
      input: '${{ "query": state.query }}'
      callbacks: {}
    assign:
      - path: showSnack
        value: 'true'
    routes: []
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/app/entries.tsx
function useHomeOnThemeChangeEntry() {
  type State = {
    userId: string;
    query: string;
    items: DslScreenKitWebModelsModels.Product[];
    category: string;
    notify: boolean;
    volume: number;
    showDialog: boolean;
    showSnack: boolean;
  };
  return () => enqueueEvent(async () => {
    const x1 = heldState<State>(DslScreenKitWebScreenKit.Home);
    let state: State = x1 !== undefined ? x1.get() : {
      userId: "",
      query: "",
      items: [],
      category: "all",
      notify: false,
      volume: 50,
      showDialog: false,
      showSnack: false,
    };
    const setState = (next: State | ((prev: State) => State)): void => {
      state = typeof next === 'function' ? next(state) : next;
      x1?.set((prev) => (typeof next === 'function' ? next(prev) : next));
    };
    let error: DslErrorView<any> | null = null;
    try {
      const x1: Parameters<typeof DslScreenKitWebLogicFrontend.Search>[0] = { "query": state.query };
      await DslScreenKitWebLogicFrontend.Search(x1);
    } catch (x2) {
      if (error === null) {
        error = catchError(x2, "Home: entry OnThemeChange", "logic");
      }
    }
    try {
      setState((prev) => ({ ...prev, showSnack: true }));
    } catch (x3) {
      if (error === null) {
        error = catchError(x3, "Home: entry OnThemeChange", "assign showSnack");
      }
    }
  });
}
...
  const x2 = useHomeOnThemeChangeEntry();
  const latest = useRef({ x1, x2 });
...
    latest.current = { x1, x2 };
...
  const x3 = useRef<unknown>(undefined);
...
    const x4 = top === DslScreenKitWebScreenKit.Home
...
    if (x3.current === x4) {
...
    x3.current = x4;
    if (x4 === undefined) {
...
  }, [
    top === DslScreenKitWebScreenKit.Home
      ? shown.get(DslScreenKitWebScreenKit.Home)
      : undefined,
  ]);
  useEffect(() => {
    const x5 = top === DslScreenKitWebScreenKit.Home
      ? shown.get(DslScreenKitWebScreenKit.Home)
      : undefined;
    if (x5 === undefined) {
      return undefined;
    }
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const listener = (): void => {
      void latest.current.x2();
    };
    query.addEventListener('change', listener);
    return () => query.removeEventListener('change', listener);
```
Imports: import { catchError, enqueueEvent } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { heldState, useShownScreens } from './states.tsx';; import { useEffect, useLayoutEffect, useRef } from 'react';; import * as DslScreenKitWebLogicFrontend from '../../../frontend/DslScreenKitWebLogicFrontend/index.ts';; import type * as DslScreenKitWebModelsModels from '../../../models/DslScreenKitWebModelsModels/index.ts';; import * as DslScreenKitWebScreenKit from '../app/screens.tsx';
##### screen.entry.web (Home.OnLocaleChange (dsl-screen-kit-web))
DSL:
```
entry:
  - name: OnLocaleChange
    source:
      kind: web
      event: localeChange
    logic:
      call: dsl-screen-kit-web-logic.yaml#/Search
      input: '${{ "query": state.query }}'
      callbacks: {}
    assign:
      - path: showSnack
        value: 'true'
    routes: []
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/app/entries.tsx
function useHomeOnLocaleChangeEntry() {
  type State = {
    userId: string;
    query: string;
    items: DslScreenKitWebModelsModels.Product[];
    category: string;
    notify: boolean;
    volume: number;
    showDialog: boolean;
    showSnack: boolean;
  };
  return () => enqueueEvent(async () => {
    const x1 = heldState<State>(DslScreenKitWebScreenKit.Home);
    let state: State = x1 !== undefined ? x1.get() : {
      userId: "",
      query: "",
      items: [],
      category: "all",
      notify: false,
      volume: 50,
      showDialog: false,
      showSnack: false,
    };
    const setState = (next: State | ((prev: State) => State)): void => {
      state = typeof next === 'function' ? next(state) : next;
      x1?.set((prev) => (typeof next === 'function' ? next(prev) : next));
    };
    let error: DslErrorView<any> | null = null;
    try {
      const x1: Parameters<typeof DslScreenKitWebLogicFrontend.Search>[0] = { "query": state.query };
      await DslScreenKitWebLogicFrontend.Search(x1);
    } catch (x2) {
      if (error === null) {
        error = catchError(x2, "Home: entry OnLocaleChange", "logic");
      }
    }
    try {
      setState((prev) => ({ ...prev, showSnack: true }));
    } catch (x3) {
      if (error === null) {
        error = catchError(x3, "Home: entry OnLocaleChange", "assign showSnack");
      }
    }
  });
}
...
  const x2 = useHomeOnLocaleChangeEntry();
  const latest = useRef({ x1, x2 });
...
    latest.current = { x1, x2 };
...
  const x3 = useRef<unknown>(undefined);
...
    const x4 = top === DslScreenKitWebScreenKit.Home
...
    if (x3.current === x4) {
...
    x3.current = x4;
    if (x4 === undefined) {
...
  }, [
    top === DslScreenKitWebScreenKit.Home
      ? shown.get(DslScreenKitWebScreenKit.Home)
      : undefined,
  ]);
  useEffect(() => {
    const x5 = top === DslScreenKitWebScreenKit.Home
      ? shown.get(DslScreenKitWebScreenKit.Home)
      : undefined;
    if (x5 === undefined) {
      return undefined;
    }
    const listener = (): void => {
      void latest.current.x2();
    };
    window.addEventListener('languagechange', listener);
    return () => window.removeEventListener('languagechange', listener);
```
Imports: import { catchError, enqueueEvent } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { heldState, useShownScreens } from './states.tsx';; import { useEffect, useLayoutEffect, useRef } from 'react';; import * as DslScreenKitWebLogicFrontend from '../../../frontend/DslScreenKitWebLogicFrontend/index.ts';; import type * as DslScreenKitWebModelsModels from '../../../models/DslScreenKitWebModelsModels/index.ts';; import * as DslScreenKitWebScreenKit from '../app/screens.tsx';
##### screen.entry.web (Home.OnOnline (dsl-screen-kit-web))
DSL:
```
entry:
  - name: OnOnline
    source:
      kind: web
      event: online
    logic:
      call: dsl-screen-kit-web-logic.yaml#/Search
      input: '${{ "query": state.query }}'
      callbacks: {}
    assign:
      - path: showSnack
        value: 'true'
    routes: []
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/app/entries.tsx
function useHomeOnOnlineEntry() {
  type State = {
    userId: string;
    query: string;
    items: DslScreenKitWebModelsModels.Product[];
    category: string;
    notify: boolean;
    volume: number;
    showDialog: boolean;
    showSnack: boolean;
  };
  return () => enqueueEvent(async () => {
    const x1 = heldState<State>(DslScreenKitWebScreenKit.Home);
    let state: State = x1 !== undefined ? x1.get() : {
      userId: "",
      query: "",
      items: [],
      category: "all",
      notify: false,
      volume: 50,
      showDialog: false,
      showSnack: false,
    };
    const setState = (next: State | ((prev: State) => State)): void => {
      state = typeof next === 'function' ? next(state) : next;
      x1?.set((prev) => (typeof next === 'function' ? next(prev) : next));
    };
    let error: DslErrorView<any> | null = null;
    try {
      const x1: Parameters<typeof DslScreenKitWebLogicFrontend.Search>[0] = { "query": state.query };
      await DslScreenKitWebLogicFrontend.Search(x1);
    } catch (x2) {
      if (error === null) {
        error = catchError(x2, "Home: entry OnOnline", "logic");
      }
    }
    try {
      setState((prev) => ({ ...prev, showSnack: true }));
    } catch (x3) {
      if (error === null) {
        error = catchError(x3, "Home: entry OnOnline", "assign showSnack");
      }
    }
  });
}
...
  const x2 = useHomeOnOnlineEntry();
  const latest = useRef({ x1, x2 });
...
    latest.current = { x1, x2 };
...
  const x3 = useRef<unknown>(undefined);
...
    const x4 = top === DslScreenKitWebScreenKit.Home
...
    if (x3.current === x4) {
...
    x3.current = x4;
    if (x4 === undefined) {
...
  }, [
    top === DslScreenKitWebScreenKit.Home
      ? shown.get(DslScreenKitWebScreenKit.Home)
      : undefined,
  ]);
  useEffect(() => {
    const x5 = top === DslScreenKitWebScreenKit.Home
      ? shown.get(DslScreenKitWebScreenKit.Home)
      : undefined;
    if (x5 === undefined) {
      return undefined;
    }
    const listener = (): void => {
      void latest.current.x2();
    };
    window.addEventListener('online', listener);
    return () => window.removeEventListener('online', listener);
```
Imports: import { catchError, enqueueEvent } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { heldState, useShownScreens } from './states.tsx';; import { useEffect, useLayoutEffect, useRef } from 'react';; import * as DslScreenKitWebLogicFrontend from '../../../frontend/DslScreenKitWebLogicFrontend/index.ts';; import type * as DslScreenKitWebModelsModels from '../../../models/DslScreenKitWebModelsModels/index.ts';; import * as DslScreenKitWebScreenKit from '../app/screens.tsx';
##### screen.entry.web (Home.OnOffline (dsl-screen-kit-web))
DSL:
```
entry:
  - name: OnOffline
    source:
      kind: web
      event: offline
    logic:
      call: dsl-screen-kit-web-logic.yaml#/Search
      input: '${{ "query": state.query }}'
      callbacks: {}
    assign:
      - path: showSnack
        value: 'true'
    routes: []
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/app/entries.tsx
function useHomeOnOfflineEntry() {
  type State = {
    userId: string;
    query: string;
    items: DslScreenKitWebModelsModels.Product[];
    category: string;
    notify: boolean;
    volume: number;
    showDialog: boolean;
    showSnack: boolean;
  };
  return () => enqueueEvent(async () => {
    const x1 = heldState<State>(DslScreenKitWebScreenKit.Home);
    let state: State = x1 !== undefined ? x1.get() : {
      userId: "",
      query: "",
      items: [],
      category: "all",
      notify: false,
      volume: 50,
      showDialog: false,
      showSnack: false,
    };
    const setState = (next: State | ((prev: State) => State)): void => {
      state = typeof next === 'function' ? next(state) : next;
      x1?.set((prev) => (typeof next === 'function' ? next(prev) : next));
    };
    let error: DslErrorView<any> | null = null;
    try {
      const x1: Parameters<typeof DslScreenKitWebLogicFrontend.Search>[0] = { "query": state.query };
      await DslScreenKitWebLogicFrontend.Search(x1);
    } catch (x2) {
      if (error === null) {
        error = catchError(x2, "Home: entry OnOffline", "logic");
      }
    }
    try {
      setState((prev) => ({ ...prev, showSnack: true }));
    } catch (x3) {
      if (error === null) {
        error = catchError(x3, "Home: entry OnOffline", "assign showSnack");
      }
    }
  });
}
...
  const x2 = useHomeOnOfflineEntry();
  const latest = useRef({ x1, x2 });
...
    latest.current = { x1, x2 };
...
  const x3 = useRef<unknown>(undefined);
...
    const x4 = top === DslScreenKitWebScreenKit.Home
...
    if (x3.current === x4) {
...
    x3.current = x4;
    if (x4 === undefined) {
...
  }, [
    top === DslScreenKitWebScreenKit.Home
      ? shown.get(DslScreenKitWebScreenKit.Home)
      : undefined,
  ]);
  useEffect(() => {
    const x5 = top === DslScreenKitWebScreenKit.Home
      ? shown.get(DslScreenKitWebScreenKit.Home)
      : undefined;
    if (x5 === undefined) {
      return undefined;
    }
    const listener = (): void => {
      void latest.current.x2();
    };
    window.addEventListener('offline', listener);
    return () => window.removeEventListener('offline', listener);
```
Imports: import { catchError, enqueueEvent } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { heldState, useShownScreens } from './states.tsx';; import { useEffect, useLayoutEffect, useRef } from 'react';; import * as DslScreenKitWebLogicFrontend from '../../../frontend/DslScreenKitWebLogicFrontend/index.ts';; import type * as DslScreenKitWebModelsModels from '../../../models/DslScreenKitWebModelsModels/index.ts';; import * as DslScreenKitWebScreenKit from '../app/screens.tsx';

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/project-showcase/graphs/screen-kit/android-shop.yaml at theme.templates.Landing.value:
```yaml
kind: screen
entry: []
```

### screen entry.webRoute
An entry subscription of a screen; on its source it optionally runs logic, writes the state, requests permissions, then evaluates the route table, in the order of a handler; a step that fails is skipped and the first failure is kept in `error`, as for a handler The routeOpen screen event of the web platform, fired when the router matches the declared route and mounts the screen, including the initial load; the route is part of the subscription, so the screens of a graph are hung on one router built from these routes

#### Facts
Part of ScreenKitEntry.

#### Fields
##### ScreenKitWebRouteEntrySource - The routeOpen screen event of the web platform, fired when the router matches the declared route and mounts the screen, including the initial load; the route is part of the subscription, so the screens of a graph are hung on one router built from these routes
- kind: one of "webRoute", required
- route: ScreenKitWebRoute, required

##### ScreenKitWebRoute - A route of the web router that opens the screen; path and parameters follow the HTTP transport path spec
- path: string, required - OpenAPI path template of the route
- parameters: ScreenKitWebRouteParametersList, required


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### screen.entry.webRoute (Home.OpenHome (dsl-screen-kit-web))
DSL:
```
entry:
  - name: OpenHome
    source:
      kind: webRoute
      route:
        path: /home/{userId}
        parameters:
          - name: userId
            in: path
            required: true
            schema:
              kind: internal
              schema:
                type: string
          - name: tab
            in: query
            required: false
            schema:
              kind: internal
              schema:
                type: integer
    logic:
      call: dsl-screen-kit-web-logic.yaml#/LoadHome
      input: '${{ "userId": event.params.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/app/Router.tsx
import { useCartStore } from '../stores/Cart.tsx';
...
import * as DslScreenKitWebLogicFrontend from '../../../frontend/DslScreenKitWebLogicFrontend/index.ts';
...
function HomeOpenHomeRoute(): JSX.Element {
  const params = useParams();
  const [search] = useSearchParams();
  const location = useLocation();
  const nav = useNavigation();
  const cartStore = useCartStore();
  const handler = (event: { params: { userId: string }; query: { tab?: number }; path: string }) =>
    enqueueEvent(async () => {
    let error: DslErrorView<any> | null = null;
    let result = DslScreenKitWebLogicFrontend.LoadHome.zeroOutput();
    try {
      const x1: Parameters<typeof DslScreenKitWebLogicFrontend.LoadHome>[0] = { "userId": event.params.userId };
      result = await DslScreenKitWebLogicFrontend.LoadHome(x1, {
        setCart: async (next) => {
          cartStore.set(next);
        },
        setItems: async () => {},
      });
    } catch (x2) {
      if (error === null) {
        error = catchError(x2, "Home: entry OpenHome", "logic");
      }
    }
    let x3 = false;
    try {
      x3 = result.isGuest;
    } catch (x4) {
      if (error === null) {
        error = catchError(x4, "Home: entry OpenHome", "route 0 when");
      }
    }
    if (x3) {
      try {
        nav.open({
          screen: DslScreenKitWebScreenKit.Login,
          input: undefined,
          callbacks: {},
          presentation: "replace",
          transition: {
            kind: "fade",
            duration: 300,
            curve: "easeInAndOut",
          },
        });
      } catch (x5) {
        if (error === null) {
          error = catchError(x5, "Home: entry OpenHome", "route 0");
        }
      }
      return;
    }
  });
  const handled = useRef<string | null>(null);
  useEffect(() => {
    if (handled.current === location.key) {
      return;
    }
    handled.current = location.key;
    const x1 = params.userId;
    if (x1 === undefined) {
      throw new Error("The route /home/{userId} has no path parameter userId");
    }
    const x2 = search.get("tab");
    void handler({
      params: { userId: x1 },
      query: { ...(x2 === null ? {} : { tab: Number(x2) }) },
      path: location.pathname,
    });
  }, [location.key]);
  return <NavigationLayers />;
}
...
  { path: "/home/:userId", element: <HomeOpenHomeRoute /> },
```
Imports: import { useCartStore } from '../stores/Cart.tsx';; import * as DslScreenKitWebLogicFrontend from '../../../frontend/DslScreenKitWebLogicFrontend/index.ts';; import { catchError, enqueueEvent } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { useNavigation } from '../app/navigation.tsx';; import type { JSX } from 'react';; import { useEffect, useRef } from 'react';; import { RouterProvider, createBrowserRouter, isRouteErrorResponse, useLocation, useParams, useRouteError, useSearchParams } from 'react-router';; import { NavigationLayers, useNavigationState } from './navigation.tsx';; import * as DslScreenKitWebScreenKit from '../app/screens.tsx';

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen entry.webNotFound
An entry subscription of a screen; on its source it optionally runs logic, writes the state, requests permissions, then evaluates the route table, in the order of a handler; a step that fails is skipped and the first failure is kept in `error`, as for a handler Web only: fired when the client router matches no webRoute of the graph or of its ScreenKit dependencies; the event carries the path and the query of the unmatched URL; at most one per graph, the graph's own wins over its dependencies'

#### Facts
Part of ScreenKitEntry.

#### Fields
##### ScreenKitWebNotFoundEntrySource - Web only: fired when the client router matches no webRoute of the graph or of its ScreenKit dependencies; the event carries the path and the query of the unmatched URL; at most one per graph, the graph's own wins over its dependencies'
- kind: one of "webNotFound", required


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### screen.entry.webNotFound (Home.OnWebNotFound (dsl-screen-kit-web))
DSL:
```
entry:
  - name: OnWebNotFound
    source:
      kind: webNotFound
    logic:
      call: dsl-screen-kit-web-logic.yaml#/Search
      input: '${{ "query": state.query }}'
      callbacks: {}
    routes: []
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/app/Router.tsx
import type * as DslScreenKitWebModelsModels from '../../../models/DslScreenKitWebModelsModels/index.ts';
...
function HomeOnWebNotFoundRoute(): JSX.Element {
  const location = useLocation();
  const nav = useNavigation();
  type State = {
    userId: string;
    query: string;
    items: DslScreenKitWebModelsModels.Product[];
    category: string;
    notify: boolean;
    volume: number;
    showDialog: boolean;
    showSnack: boolean;
  };
  let state: State = {
    userId: "",
    query: "",
    items: [],
    category: "all",
    notify: false,
    volume: 50,
    showDialog: false,
    showSnack: false,
  };
  const setState = (next: State | ((prev: State) => State)): void => {
    state = typeof next === 'function' ? next(state) : next;
  };
  const handler = () => enqueueEvent(async () => {
    let error: DslErrorView<any> | null = null;
    try {
      const x1: Parameters<typeof DslScreenKitWebLogicFrontend.Search>[0] = { "query": state.query };
      await DslScreenKitWebLogicFrontend.Search(x1);
    } catch (x2) {
      if (error === null) {
        error = catchError(x2, "Home: entry OnWebNotFound", "logic");
      }
    }
    try {
      nav.open({
        screen: DslScreenKitWebScreenKit.Home,
        input: undefined,
        callbacks: {},
        presentation: "replace",
        transition: {
          kind: "platformDefault",
          duration: 300,
          curve: "easeInAndOut",
        },
      });
    } catch (x3) {
      if (error === null) {
        error = catchError(x3, "Home: entry OnWebNotFound", "route");
      }
    }
  });
  const handled = useRef<string | null>(null);
  useEffect(() => {
    if (handled.current === location.key) {
      return;
    }
    handled.current = location.key;
    void handler();
  }, [location.key]);
  return <NavigationLayers />;
}
...
  { path: '*', element: <HomeOnWebNotFoundRoute /> },
```
Imports: import type * as DslScreenKitWebModelsModels from '../../../models/DslScreenKitWebModelsModels/index.ts';; import { catchError, enqueueEvent } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { useNavigation } from '../app/navigation.tsx';; import type { JSX } from 'react';; import { useEffect, useRef } from 'react';; import { RouterProvider, createBrowserRouter, isRouteErrorResponse, useLocation, useParams, useRouteError, useSearchParams } from 'react-router';; import { NavigationLayers, useNavigationState } from './navigation.tsx';; import * as DslScreenKitWebLogicFrontend from '../../../frontend/DslScreenKitWebLogicFrontend/index.ts';; import * as DslScreenKitWebScreenKit from '../app/screens.tsx';

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen entry.ios
An entry subscription of a screen; on its source it optionally runs logic, writes the state, requests permissions, then evaluates the route table, in the order of a handler; a step that fails is skipped and the first failure is kept in `error`, as for a handler A screen event of the iOS platform

#### Facts
Part of ScreenKitEntry.

#### Fields
##### ScreenKitIosEntrySource - A screen event of the iOS platform
- kind: one of "ios", required
- event: ScreenKitIosScreenEvent, required
- uriPattern: string, optional, nullable: true - The absolute URI template a deepLink subscription answers, with `{param}` placeholders (RFC 3986 scheme and host, e.g. `myapp://orders/{id}`); the emit matches it in `.onOpenURL` and declares its scheme in the app's URL types (an https pattern in the associated domains); null for every other event
- parameters: ScreenKitWebRouteParametersList, optional, nullable: true - Path and query parameters of a deepLink subscription, declared as a web route declares them (every `{param}` of the URI template once with in path, query parameters with in query, each with a schema and a required flag); they type `event.params` and `event.query`; null for every other event

##### ScreenKitIosScreenEvent - Screen lifecycle events the iOS platform (SwiftUI) delivers
Members: "start", "appear", "disappear", "resume", "pause", "deepLink", "resize", "breakpointChange", "orientationChange", "themeChange", "localeChange", "fontScaleChange", "online", "offline", "keyboardShow", "keyboardHide", "shake", "permissionResult"

##### ScreenKitWebRouteParametersList - Path and query parameters of a web route; every path template placeholder is declared once with in path


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### screen.entry.ios (Home.Started (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: Started
    source:
      kind: ios
      event: start
    logic:
      call: dsl-screen-kit-ios-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
/// `Home`: the entry Started, subscribed to start.
struct HomeStartedEntry: ViewModifier {
    @Environment(CartStore.self) private var cartStore
    @Environment(Navigation.self) private var navigation

    func body(content: Content) -> some View {
        content
            .onAppear {
                navigation.start {
                    Runtime.handlerTask("Home: entry Started") {
                        try await run()
                    }
                }
            }
    }

    private func run() async throws {
        let state = Screens.Home.State(
            userId: "",
            query: "",
            items: [],
            category: "all",
            notify: false,
            volume: 50.0,
            showDialog: false,
            showSnack: false,
            showSheet: false,
            draft: Screens.Home.StateDraft(total: 0, counts: [1, 2], rating: nil)
        )
        var error: DslErrorView<Any?>? = nil
        var result = DslScreenKitIosLogicFrontend.LoadHome.OutputZero()
        do {
            let x1 = DslScreenKitIosLogicFrontend.LoadHome.Input(userId: state.userId)
            result = try await DslScreenKitIosLogicFrontend.LoadHome.callAsFunction(
                input: x1,
                callbacks: DslScreenKitIosLogicFrontend.LoadHome.Callbacks(
                    setItems: { _ in },
                    setCart: {
                        @MainActor value in cartStore.set(try Runtime.reshaped(value, as: CartStore.Value.self))
                    }
                )
            )
        } catch let x2 {
            if error == nil {
                error = Runtime.catchError(x2, "Home: entry Started", "logic")
            }
        }
        if result.isGuest {
            navigation.open(NavigationTarget(
                screen: "Login",
                input: Screens.Login.Input(),
                callbacks: Screens.Login.Callbacks(),
                presentation: "replace",
                transition: NavigationTransition(kind: "fade", duration: 300, curve: "easeInAndOut")
            ), from: .root)
        }
    }
}
...
        let x5 = ScreenStates.Home.entryState(
...
                x5.value
...
                x5.value = newValue
...
            let x3 = DslScreenKitIosLogicFrontend.Search.Input(query: state.query)
            _ = try await DslScreenKitIosLogicFrontend.Search.callAsFunction(input: x3)
        } catch let x4 {
...
                error = Runtime.catchError(x4, "Home: entry Appear", "logic")
...
        let x6 = ScreenStates.Home.entryState(
...
                x6.value
...
                x6.value = newValue
...
    @Environment(\.scenePhase) private var x10
...
            .onChange(of: x10) { _, x11 in
                if x11 == .active {
...
        let x9 = ScreenStates.Home.entryState(
...
            x9.value
...
            let x7 = DslScreenKitIosLogicFrontend.Search.Input(query: state.query)
            _ = try await DslScreenKitIosLogicFrontend.Search.callAsFunction(input: x7)
        } catch let x8 {
...
                error = Runtime.catchError(x8, "Home: entry Resumed", "logic")
...
    @Environment(\.scenePhase) private var x13
...
            .onChange(of: x13) { _, x14 in
                if x14 == .background {
...
        let x12 = ScreenStates.Home.entryState(
...
                x12.value
...
                x12.value = newValue
...
    @State private var x16: CGSize?
...
            .onGeometryChange(for: CGSize.self) { x17 in
                x17.size
            } action: { x18 in
                if x16 != nil {
...
                            width: Double(x18.width),
                            height: Double(x18.height)
...
                x16 = x18
...
        let x15 = ScreenStates.Home.entryState(
...
                x15.value
...
                x15.value = newValue
...
    @Environment(\.colorScheme) private var x20
...
            .onChange(of: x20) { _, x21 in
...
                        mode: x21 == .dark ? "dark" : "light"
...
        let x19 = ScreenStates.Home.entryState(
...
                x19.value
...
                x19.value = newValue
...
    @Environment(Permissions.self) private var x22
    @State private var x23: Int?
...
                x23 = x22.listen { x24 in
...
                            permission: x24.permission,
                            status: x24.status
...
                if let x23 {
                    x22.stopListening(x23)
...
            .onOpenURL { x25 in
                navigation.afterStart {
                    if let x26 = Runtime.uriPatternParams(
                        x25,
                        scheme: "myapp",
                        host: "orders",
                        segments: ["{id}"]
                    ) {
                        var x27: [String: AnyCodable] = [:]
                        x27["id"] = x26["id"].map { AnyCodable($0) }
                        Runtime.handlerTask("Home: entry OrderLink") {
                            try await runHomeOrderLinkEntry(HomeOrderLinkEvent(
                                url: x25.absoluteString,
                                params: try Runtime.reshapedField(x27),
                                query: [:]
                            ))
                        }
                        return
...
                    if let x28 = Runtime.uriPatternParams(
                        x25,
                        scheme: "myapp",
                        host: "products",
                        segments: ["{productId}"]
                    ) {
                        let x29 = Runtime.uriQueryParams(x25)
                        var x30: [String: AnyCodable] = [:]
                        x30["productId"] = x28["productId"].map { AnyCodable($0) }
                        var x31: [String: AnyCodable] = [:]
                        x31["tab"] = x29["tab"].flatMap { Int64($0) }.map { AnyCodable($0) }
                        Runtime.handlerTask("Product: entry ProductLink") {
                            try await runProductProductLinkEntry(ProductProductLinkEvent(
                                url: x25.absoluteString,
                                params: try Runtime.reshapedField(x30),
                                query: try Runtime.reshapedField(x31)
                            ))
                        }
                        return
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
        .modifier(HomeStartedEntry())
...
    static let start = "Home"
```
Runtime helpers: catchError, handlerTask, reshaped, reshapedField, uriPatternParams, uriQueryParams
##### screen.entry.ios (Home.Appear (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: Appear
    source:
      kind: ios
      event: appear
    requestPermissions:
      - photos
    logic:
      call: dsl-screen-kit-ios-logic.yaml#/Search
      input: '${{ "query": state.query }}'
      callbacks: {}
    assign:
      - path: showSnack
        value: 'true'
    routes: []
```
Swift / swiftui:
```
--- App/App/Info.plist
	<key>NSPhotoLibraryUsageDescription</key>
	<string>Pick a photo of the product you are looking for</string>
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
/// `Home`: the entry Appear, subscribed to appear.
struct HomeAppearEntry: ViewModifier {
    @Environment(Navigation.self) private var navigation
    @Environment(Permissions.self) private var permissions

    func body(content: Content) -> some View {
        content
            .onAppear {
                Runtime.handlerTask("Home: entry Appear") {
                    try await run()
                }
            }
    }

    private func run() async throws {
        let x5 = ScreenStates.Home.entryState(
            Screens.Home.State(
                userId: "",
                query: "",
                items: [],
                category: "all",
                notify: false,
                volume: 50.0,
                showDialog: false,
                showSnack: false,
                showSheet: false,
                draft: Screens.Home.StateDraft(total: 0, counts: [1, 2], rating: nil)
            )
        )
        var state: Screens.Home.State {
            get {
                x5.value
            }
            set {
                x5.value = newValue
            }
        }
        var error: DslErrorView<Any?>? = nil
        do {
            let x3 = DslScreenKitIosLogicFrontend.Search.Input(query: state.query)
            _ = try await DslScreenKitIosLogicFrontend.Search.callAsFunction(input: x3)
        } catch let x4 {
            if error == nil {
                error = Runtime.catchError(x4, "Home: entry Appear", "logic")
            }
        }
        state.showSnack = true
        permissions.request(["photos"])
    }
}
...
        let x6 = ScreenStates.Home.entryState(
...
                x6.value
...
                x6.value = newValue
...
    @Environment(\.scenePhase) private var x10
...
            .onChange(of: x10) { _, x11 in
                if x11 == .active {
...
        let x9 = ScreenStates.Home.entryState(
...
            x9.value
...
            let x7 = DslScreenKitIosLogicFrontend.Search.Input(query: state.query)
            _ = try await DslScreenKitIosLogicFrontend.Search.callAsFunction(input: x7)
        } catch let x8 {
...
                error = Runtime.catchError(x8, "Home: entry Resumed", "logic")
...
    @Environment(\.scenePhase) private var x13
...
            .onChange(of: x13) { _, x14 in
                if x14 == .background {
...
        let x12 = ScreenStates.Home.entryState(
...
                x12.value
...
                x12.value = newValue
...
    @State private var x16: CGSize?
...
            .onGeometryChange(for: CGSize.self) { x17 in
                x17.size
            } action: { x18 in
                if x16 != nil {
...
                            width: Double(x18.width),
                            height: Double(x18.height)
...
                x16 = x18
...
        let x15 = ScreenStates.Home.entryState(
...
                x15.value
...
                x15.value = newValue
...
    @Environment(\.colorScheme) private var x20
...
            .onChange(of: x20) { _, x21 in
...
                        mode: x21 == .dark ? "dark" : "light"
...
        let x19 = ScreenStates.Home.entryState(
...
                x19.value
...
                x19.value = newValue
...
    @Environment(Permissions.self) private var x22
    @State private var x23: Int?
...
                x23 = x22.listen { x24 in
...
                            permission: x24.permission,
                            status: x24.status
...
                if let x23 {
                    x22.stopListening(x23)
...
            .onOpenURL { x25 in
...
                    if let x26 = Runtime.uriPatternParams(
                        x25,
...
                        var x27: [String: AnyCodable] = [:]
                        x27["id"] = x26["id"].map { AnyCodable($0) }
...
                                url: x25.absoluteString,
                                params: try Runtime.reshapedField(x27),
...
                    if let x28 = Runtime.uriPatternParams(
                        x25,
...
                        let x29 = Runtime.uriQueryParams(x25)
                        var x30: [String: AnyCodable] = [:]
                        x30["productId"] = x28["productId"].map { AnyCodable($0) }
                        var x31: [String: AnyCodable] = [:]
                        x31["tab"] = x29["tab"].flatMap { Int64($0) }.map { AnyCodable($0) }
...
                                url: x25.absoluteString,
                                params: try Runtime.reshapedField(x30),
                                query: try Runtime.reshapedField(x31)
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
#if canImport(Photos)
import Photos
#endif
...
        case "photos":
            return await requestPhotos()
...
#else
    return "unavailable"
#endif
}

private func requestPhotos() async -> String {
#if os(iOS)
    switch await PHPhotoLibrary.requestAuthorization(for: .readWrite) {
    case .authorized:
        return "granted"
    case .limited:
        return "limited"
    case .restricted:
        return "restricted"
    default:
        return "denied"
    }
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
            .modifier(HomeAppearEntry())
```
Imports: import Photos
Runtime helpers: catchError, handlerTask, reshapedField, uriPatternParams, uriQueryParams
##### screen.entry.ios (Home.Disappear (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: Disappear
    source:
      kind: ios
      event: disappear
    assign:
      - path: showDialog
        value: 'false'
    routes: []
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
/// `Home`: the entry Disappear, subscribed to disappear.
struct HomeDisappearEntry: ViewModifier {
    @Environment(Navigation.self) private var navigation

    func body(content: Content) -> some View {
        content
            .onDisappear {
                Runtime.handlerTask("Home: entry Disappear") {
                    try await run()
                }
            }
    }

    private func run() async throws {
        let x6 = ScreenStates.Home.entryState(
            Screens.Home.State(
                userId: "",
                query: "",
                items: [],
                category: "all",
                notify: false,
                volume: 50.0,
                showDialog: false,
                showSnack: false,
                showSheet: false,
                draft: Screens.Home.StateDraft(total: 0, counts: [1, 2], rating: nil)
            )
        )
        var state: Screens.Home.State {
            get {
                x6.value
            }
            set {
                x6.value = newValue
            }
        }
        state.showDialog = false
    }
}
...
    @Environment(\.scenePhase) private var x10
...
            .onChange(of: x10) { _, x11 in
                if x11 == .active {
...
        let x9 = ScreenStates.Home.entryState(
...
            x9.value
...
            let x7 = DslScreenKitIosLogicFrontend.Search.Input(query: state.query)
            _ = try await DslScreenKitIosLogicFrontend.Search.callAsFunction(input: x7)
        } catch let x8 {
...
                error = Runtime.catchError(x8, "Home: entry Resumed", "logic")
...
    @Environment(\.scenePhase) private var x13
...
            .onChange(of: x13) { _, x14 in
                if x14 == .background {
...
        let x12 = ScreenStates.Home.entryState(
...
                x12.value
...
                x12.value = newValue
...
    @State private var x16: CGSize?
...
            .onGeometryChange(for: CGSize.self) { x17 in
                x17.size
            } action: { x18 in
                if x16 != nil {
...
                            width: Double(x18.width),
                            height: Double(x18.height)
...
                x16 = x18
...
        let x15 = ScreenStates.Home.entryState(
...
                x15.value
...
                x15.value = newValue
...
    @Environment(\.colorScheme) private var x20
...
            .onChange(of: x20) { _, x21 in
...
                        mode: x21 == .dark ? "dark" : "light"
...
        let x19 = ScreenStates.Home.entryState(
...
                x19.value
...
                x19.value = newValue
...
    @Environment(Permissions.self) private var x22
    @State private var x23: Int?
...
                x23 = x22.listen { x24 in
...
                            permission: x24.permission,
                            status: x24.status
...
                if let x23 {
                    x22.stopListening(x23)
...
            .onOpenURL { x25 in
...
                    if let x26 = Runtime.uriPatternParams(
                        x25,
...
                        var x27: [String: AnyCodable] = [:]
                        x27["id"] = x26["id"].map { AnyCodable($0) }
...
                                url: x25.absoluteString,
                                params: try Runtime.reshapedField(x27),
...
                    if let x28 = Runtime.uriPatternParams(
                        x25,
...
                        let x29 = Runtime.uriQueryParams(x25)
...
                        x30["productId"] = x28["productId"].map { AnyCodable($0) }
                        var x31: [String: AnyCodable] = [:]
                        x31["tab"] = x29["tab"].flatMap { Int64($0) }.map { AnyCodable($0) }
...
                                url: x25.absoluteString,
                                params: try Runtime.reshapedField(x30),
                                query: try Runtime.reshapedField(x31)
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
            .modifier(HomeDisappearEntry())
```
Runtime helpers: catchError, handlerTask, reshapedField, uriPatternParams, uriQueryParams
##### screen.entry.ios (Home.Resumed (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: Resumed
    source:
      kind: ios
      event: resume
    logic:
      call: dsl-screen-kit-ios-logic.yaml#/Search
      input: '${{ "query": state.query }}'
      callbacks: {}
    routes: []
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
/// `Home`: the entry Resumed, subscribed to resume.
struct HomeResumedEntry: ViewModifier {
    @Environment(Navigation.self) private var navigation
    @Environment(\.scenePhase) private var x10

    func body(content: Content) -> some View {
        content
            .onChange(of: x10) { _, x11 in
                if x11 == .active {
                    Runtime.handlerTask("Home: entry Resumed") {
                        try await run()
                    }
                }
            }
    }

    private func run() async throws {
        let x9 = ScreenStates.Home.entryState(
            Screens.Home.State(
                userId: "",
                query: "",
                items: [],
                category: "all",
                notify: false,
                volume: 50.0,
                showDialog: false,
                showSnack: false,
                showSheet: false,
                draft: Screens.Home.StateDraft(total: 0, counts: [1, 2], rating: nil)
            )
        )
        var state: Screens.Home.State {
            x9.value
        }
        var error: DslErrorView<Any?>? = nil
        do {
            let x7 = DslScreenKitIosLogicFrontend.Search.Input(query: state.query)
            _ = try await DslScreenKitIosLogicFrontend.Search.callAsFunction(input: x7)
        } catch let x8 {
            if error == nil {
                error = Runtime.catchError(x8, "Home: entry Resumed", "logic")
            }
        }
    }
}
...
    @Environment(\.scenePhase) private var x13
...
            .onChange(of: x13) { _, x14 in
                if x14 == .background {
...
        let x12 = ScreenStates.Home.entryState(
...
                x12.value
...
                x12.value = newValue
...
    @State private var x16: CGSize?
...
            .onGeometryChange(for: CGSize.self) { x17 in
                x17.size
            } action: { x18 in
                if x16 != nil {
...
                            width: Double(x18.width),
                            height: Double(x18.height)
...
                x16 = x18
...
        let x15 = ScreenStates.Home.entryState(
...
                x15.value
...
                x15.value = newValue
...
    @Environment(\.colorScheme) private var x20
...
            .onChange(of: x20) { _, x21 in
...
                        mode: x21 == .dark ? "dark" : "light"
...
        let x19 = ScreenStates.Home.entryState(
...
                x19.value
...
                x19.value = newValue
...
    @Environment(Permissions.self) private var x22
    @State private var x23: Int?
...
                x23 = x22.listen { x24 in
...
                            permission: x24.permission,
                            status: x24.status
...
                if let x23 {
                    x22.stopListening(x23)
...
            .onOpenURL { x25 in
...
                    if let x26 = Runtime.uriPatternParams(
                        x25,
...
                        var x27: [String: AnyCodable] = [:]
                        x27["id"] = x26["id"].map { AnyCodable($0) }
...
                                url: x25.absoluteString,
                                params: try Runtime.reshapedField(x27),
...
                    if let x28 = Runtime.uriPatternParams(
                        x25,
...
                        let x29 = Runtime.uriQueryParams(x25)
                        var x30: [String: AnyCodable] = [:]
                        x30["productId"] = x28["productId"].map { AnyCodable($0) }
                        var x31: [String: AnyCodable] = [:]
                        x31["tab"] = x29["tab"].flatMap { Int64($0) }.map { AnyCodable($0) }
...
                                url: x25.absoluteString,
                                params: try Runtime.reshapedField(x30),
                                query: try Runtime.reshapedField(x31)
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
            .modifier(HomeResumedEntry())
```
Runtime helpers: catchError, handlerTask, reshapedField, uriPatternParams, uriQueryParams
##### screen.entry.ios (Home.Paused (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: Paused
    source:
      kind: ios
      event: pause
    assign:
      - path: showSheet
        value: 'false'
    routes: []
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
/// `Home`: the entry Paused, subscribed to pause.
struct HomePausedEntry: ViewModifier {
    @Environment(Navigation.self) private var navigation
    @Environment(\.scenePhase) private var x13

    func body(content: Content) -> some View {
        content
            .onChange(of: x13) { _, x14 in
                if x14 == .background {
                    Runtime.handlerTask("Home: entry Paused") {
                        try await run()
                    }
                }
            }
    }

    private func run() async throws {
        let x12 = ScreenStates.Home.entryState(
            Screens.Home.State(
                userId: "",
                query: "",
                items: [],
                category: "all",
                notify: false,
                volume: 50.0,
                showDialog: false,
                showSnack: false,
                showSheet: false,
                draft: Screens.Home.StateDraft(total: 0, counts: [1, 2], rating: nil)
            )
        )
        var state: Screens.Home.State {
            get {
                x12.value
            }
            set {
                x12.value = newValue
            }
        }
        state.showSheet = false
    }
}
...
    @State private var x16: CGSize?
...
            .onGeometryChange(for: CGSize.self) { x17 in
                x17.size
            } action: { x18 in
                if x16 != nil {
...
                            width: Double(x18.width),
                            height: Double(x18.height)
...
                x16 = x18
...
        let x15 = ScreenStates.Home.entryState(
...
                x15.value
...
                x15.value = newValue
...
    @Environment(\.colorScheme) private var x20
...
            .onChange(of: x20) { _, x21 in
...
                        mode: x21 == .dark ? "dark" : "light"
...
        let x19 = ScreenStates.Home.entryState(
...
                x19.value
...
                x19.value = newValue
...
    @Environment(Permissions.self) private var x22
    @State private var x23: Int?
...
                x23 = x22.listen { x24 in
...
                            permission: x24.permission,
                            status: x24.status
...
                if let x23 {
                    x22.stopListening(x23)
...
            .onOpenURL { x25 in
...
                    if let x26 = Runtime.uriPatternParams(
                        x25,
...
                        var x27: [String: AnyCodable] = [:]
                        x27["id"] = x26["id"].map { AnyCodable($0) }
...
                                url: x25.absoluteString,
                                params: try Runtime.reshapedField(x27),
...
                    if let x28 = Runtime.uriPatternParams(
                        x25,
...
                        let x29 = Runtime.uriQueryParams(x25)
                        var x30: [String: AnyCodable] = [:]
                        x30["productId"] = x28["productId"].map { AnyCodable($0) }
                        var x31: [String: AnyCodable] = [:]
                        x31["tab"] = x29["tab"].flatMap { Int64($0) }.map { AnyCodable($0) }
...
                                url: x25.absoluteString,
                                params: try Runtime.reshapedField(x30),
                                query: try Runtime.reshapedField(x31)
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
            .modifier(HomePausedEntry())
```
Runtime helpers: handlerTask, reshapedField, uriPatternParams, uriQueryParams
##### screen.entry.ios (Home.OrderLink (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: OrderLink
    source:
      kind: ios
      event: deepLink
      uriPattern: myapp://orders/{id}
      parameters:
        - name: id
          in: path
          required: true
          schema:
            kind: internal
            schema:
              type: string
    routes:
      - target:
          kind: screen
          screen: '#/Receipt'
          input: '${{ "orderId": event.params.id }}'
          presentation: '"push"'
          transition:
            kind: '"slideLeft"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
/// The payload `Home`: OrderLink is handed.
public struct HomeOrderLinkEventParams: Codable, Hashable, Sendable {

    public var id: String

    public init(id: String) {
        self.id = id
    }

    public enum CodingKeys: String, CodingKey, CaseIterable {
        case id
    }

    // Encodable protocol methods

    public func encode(to encoder: Encoder) throws {
        var container = encoder.container(keyedBy: CodingKeys.self)
        try container.encode(id, forKey: .id)
    }
}

/// The zero value of HomeOrderLinkEventParams: every required field at the zero of its own type,
/// every optional field absent.
public func HomeOrderLinkEventParamsZero() -> HomeOrderLinkEventParams {
    return HomeOrderLinkEventParams(
        id: ""
    )
}

public struct HomeOrderLinkEvent: Codable, Hashable, Sendable {

    public var url: String
    public var params: HomeOrderLinkEventParams
    public var query: [String: AnyCodable]

    public init(url: String, params: HomeOrderLinkEventParams, query: [String: AnyCodable]) {
        self.url = url
        self.params = params
        self.query = query
    }

    public enum CodingKeys: String, CodingKey, CaseIterable {
        case url
        case params
        case query
    }

    // Encodable protocol methods

    public func encode(to encoder: Encoder) throws {
        var container = encoder.container(keyedBy: CodingKeys.self)
        try container.encode(url, forKey: .url)
        try container.encode(params, forKey: .params)
        try container.encode(query, forKey: .query)
    }
}

/// The zero value of HomeOrderLinkEvent: every required field at the zero of its own type, every
/// optional field absent.
public func HomeOrderLinkEventZero() -> HomeOrderLinkEvent {
    return HomeOrderLinkEvent(
        url: "",
        params: HomeOrderLinkEventParamsZero(),
        query: [:]
    )
}
...
                        host: "orders",
                        segments: ["{id}"]
                    ) {
                        var x27: [String: AnyCodable] = [:]
                        x27["id"] = x26["id"].map { AnyCodable($0) }
                        Runtime.handlerTask("Home: entry OrderLink") {
                            try await runHomeOrderLinkEntry(HomeOrderLinkEvent(
                                url: x25.absoluteString,
                                params: try Runtime.reshapedField(x27),
                                query: [:]
                            ))
                        }
                        return
                    }
                    if let x28 = Runtime.uriPatternParams(
                        x25,
                        scheme: "myapp",
...
                        let x29 = Runtime.uriQueryParams(x25)
                        var x30: [String: AnyCodable] = [:]
                        x30["productId"] = x28["productId"].map { AnyCodable($0) }
                        var x31: [String: AnyCodable] = [:]
                        x31["tab"] = x29["tab"].flatMap { Int64($0) }.map { AnyCodable($0) }
...
                                params: try Runtime.reshapedField(x30),
                                query: try Runtime.reshapedField(x31)
...
    }

    private func runHomeOrderLinkEntry(_ event: HomeOrderLinkEvent) async throws {
        navigation.open(NavigationTarget(
            screen: "Receipt",
            input: Screens.Receipt.Input(orderId: event.params.id),
            callbacks: Screens.Receipt.Callbacks(),
            presentation: "push",
            transition: NavigationTransition(
                kind: "slideLeft",
                duration: 300,
                curve: "easeInAndOut"
            )
        ), from: .top)
```
Runtime helpers: handlerTask, reshapedField, uriPatternParams, uriQueryParams
##### screen.entry.ios (Home.Resized (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: Resized
    source:
      kind: ios
      event: resize
    assign:
      - path: showSheet
        value: ${event.width < 600}
    routes: []
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
/// The payload `Home`: Resized is handed.
struct HomeResizedEvent: Codable, Sendable {
    public let width: Double
    public let height: Double
}

/// `Home`: the entry Resized, subscribed to resize.
struct HomeResizedEntry: ViewModifier {
    @Environment(Navigation.self) private var navigation
    @State private var x16: CGSize?

    func body(content: Content) -> some View {
        content
            .onGeometryChange(for: CGSize.self) { x17 in
                x17.size
            } action: { x18 in
                if x16 != nil {
                    Runtime.handlerTask("Home: entry Resized") {
                        try await run(HomeResizedEvent(
                            width: Double(x18.width),
                            height: Double(x18.height)
                        ))
                    }
                }
                x16 = x18
            }
    }

    private func run(_ event: HomeResizedEvent) async throws {
        let x15 = ScreenStates.Home.entryState(
            Screens.Home.State(
                userId: "",
                query: "",
                items: [],
                category: "all",
                notify: false,
                volume: 50.0,
                showDialog: false,
                showSnack: false,
                showSheet: false,
                draft: Screens.Home.StateDraft(total: 0, counts: [1, 2], rating: nil)
            )
        )
        var state: Screens.Home.State {
            get {
                x15.value
            }
            set {
                x15.value = newValue
            }
        }
        state.showSheet = (event.width < 600)
    }
}
...
    @Environment(\.colorScheme) private var x20
...
            .onChange(of: x20) { _, x21 in
...
                        mode: x21 == .dark ? "dark" : "light"
...
        let x19 = ScreenStates.Home.entryState(
...
                x19.value
...
                x19.value = newValue
...
    @Environment(Permissions.self) private var x22
    @State private var x23: Int?
...
                x23 = x22.listen { x24 in
...
                            permission: x24.permission,
                            status: x24.status
...
                if let x23 {
                    x22.stopListening(x23)
...
            .onOpenURL { x25 in
...
                    if let x26 = Runtime.uriPatternParams(
                        x25,
...
                        var x27: [String: AnyCodable] = [:]
                        x27["id"] = x26["id"].map { AnyCodable($0) }
...
                                url: x25.absoluteString,
                                params: try Runtime.reshapedField(x27),
...
                    if let x28 = Runtime.uriPatternParams(
                        x25,
...
                        let x29 = Runtime.uriQueryParams(x25)
                        var x30: [String: AnyCodable] = [:]
                        x30["productId"] = x28["productId"].map { AnyCodable($0) }
                        var x31: [String: AnyCodable] = [:]
                        x31["tab"] = x29["tab"].flatMap { Int64($0) }.map { AnyCodable($0) }
...
                                url: x25.absoluteString,
                                params: try Runtime.reshapedField(x30),
                                query: try Runtime.reshapedField(x31)
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
            .modifier(HomeResizedEntry())
```
Runtime helpers: handlerTask, reshapedField, uriPatternParams, uriQueryParams
##### screen.entry.ios (Home.ThemeChanged (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: ThemeChanged
    source:
      kind: ios
      event: themeChange
    assign:
      - path: notify
        value: ${event.mode == "dark"}
    routes: []
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
/// The payload `Home`: ThemeChanged is handed.
struct HomeThemeChangedEvent: Codable, Sendable {
    public let mode: String
}

/// `Home`: the entry ThemeChanged, subscribed to themeChange.
struct HomeThemeChangedEntry: ViewModifier {
    @Environment(Navigation.self) private var navigation
    @Environment(\.colorScheme) private var x20

    func body(content: Content) -> some View {
        content
            .onChange(of: x20) { _, x21 in
                Runtime.handlerTask("Home: entry ThemeChanged") {
                    try await run(HomeThemeChangedEvent(
                        mode: x21 == .dark ? "dark" : "light"
                    ))
                }
            }
    }

    private func run(_ event: HomeThemeChangedEvent) async throws {
        let x19 = ScreenStates.Home.entryState(
            Screens.Home.State(
                userId: "",
                query: "",
                items: [],
                category: "all",
                notify: false,
                volume: 50.0,
                showDialog: false,
                showSnack: false,
                showSheet: false,
                draft: Screens.Home.StateDraft(total: 0, counts: [1, 2], rating: nil)
            )
        )
        var state: Screens.Home.State {
            get {
                x19.value
            }
            set {
                x19.value = newValue
            }
        }
        state.notify = (event.mode == "dark")
    }
}
...
    @Environment(Permissions.self) private var x22
    @State private var x23: Int?
...
                x23 = x22.listen { x24 in
...
                            permission: x24.permission,
                            status: x24.status
...
                if let x23 {
                    x22.stopListening(x23)
...
            .onOpenURL { x25 in
...
                    if let x26 = Runtime.uriPatternParams(
                        x25,
...
                        var x27: [String: AnyCodable] = [:]
                        x27["id"] = x26["id"].map { AnyCodable($0) }
...
                                url: x25.absoluteString,
                                params: try Runtime.reshapedField(x27),
...
                    if let x28 = Runtime.uriPatternParams(
                        x25,
...
                        let x29 = Runtime.uriQueryParams(x25)
                        var x30: [String: AnyCodable] = [:]
                        x30["productId"] = x28["productId"].map { AnyCodable($0) }
                        var x31: [String: AnyCodable] = [:]
                        x31["tab"] = x29["tab"].flatMap { Int64($0) }.map { AnyCodable($0) }
...
                                url: x25.absoluteString,
                                params: try Runtime.reshapedField(x30),
                                query: try Runtime.reshapedField(x31)
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
            .modifier(HomeThemeChangedEntry())
```
Runtime helpers: handlerTask, reshapedField, uriPatternParams, uriQueryParams
##### screen.entry.ios (Home.Shaken (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: Shaken
    source:
      kind: ios
      event: shake
    routes:
      - target:
          kind: screen
          screen: '#/Filters'
          input: ${void}
          presentation: '"modal"'
```
Swift / swiftui:
```
--- Sources/Runtime/ScreenKit.swift
import Combine
...
    /// The notification a shake of the device posts.
    public static let deviceShakeNotification = Notification.Name("ScreenKitDeviceShake")

    /// Each shake of the device; nothing on a platform that reports none.
    @MainActor public static var deviceShakes: AnyPublisher<Void, Never> {
        NotificationCenter.default
            .publisher(for: deviceShakeNotification)
            .map { _ in }
            .eraseToAnyPublisher()
    }
...
#if os(iOS)
extension UIWindow {
    /// Posts a shake of the device for the ScreenKit subscriptions, then hands it on to UIKit.
    override open func motionEnded(_ motion: UIEvent.EventSubtype, with event: UIEvent?) {
        if motion == .motionShake {
            NotificationCenter.default.post(name: Runtime.deviceShakeNotification, object: nil)
        }
        super.motionEnded(motion, with: event)
    }
}
#endif
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
/// `Home`: the entry Shaken, subscribed to shake.
struct HomeShakenEntry: ViewModifier {
    @Environment(Navigation.self) private var navigation
    @Environment(\.navigationOwner) private var navigationOwner

    func body(content: Content) -> some View {
        content
            .onReceive(Runtime.deviceShakes) { _ in
                Runtime.handlerTask("Home: entry Shaken") {
                    try await run()
                }
            }
    }

    private func run() async throws {
        navigation.open(NavigationTarget(
            screen: "Filters",
            input: Screens.Filters.Input(),
            callbacks: Screens.Filters.Callbacks(),
            presentation: "modal",
            transition: NavigationTransition(
                kind: "platformDefault",
                duration: 300,
                curve: "easeInAndOut"
            )
        ), from: navigationOwner)
    }
}
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
            .modifier(HomeShakenEntry())
```
Imports: import Combine
Runtime helpers: deviceShakeNotification, deviceShakes, handlerTask
##### screen.entry.ios (Home.PermissionAnswered (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: PermissionAnswered
    source:
      kind: ios
      event: permissionResult
    routes:
      - when: ${event.status == "denied"}
        target:
          kind: screen
          screen: '#/Settings'
          input: ${void}
          presentation: '"push"'
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
/// The payload `Home`: PermissionAnswered is handed.
struct HomePermissionAnsweredEvent: Codable, Sendable {
    public let permission: String
    public let status: String
}

/// `Home`: the entry PermissionAnswered, subscribed to permissionResult.
struct HomePermissionAnsweredEntry: ViewModifier {
    @Environment(Navigation.self) private var navigation
    @Environment(\.navigationOwner) private var navigationOwner
    @Environment(Permissions.self) private var x22
    @State private var x23: Int?

    func body(content: Content) -> some View {
        content
            .onAppear {
                x23 = x22.listen { x24 in
                    Runtime.handlerTask("Home: entry PermissionAnswered") {
                        try await run(HomePermissionAnsweredEvent(
                            permission: x24.permission,
                            status: x24.status
                        ))
                    }
                }
            }
            .onDisappear {
                if let x23 {
                    x22.stopListening(x23)
                }
            }
    }

    private func run(_ event: HomePermissionAnsweredEvent) async throws {
        if (event.status == "denied") {
            navigation.open(NavigationTarget(
                screen: "Settings",
                input: Screens.Settings.Input(),
                callbacks: Screens.Settings.Callbacks(),
                presentation: "push",
                transition: NavigationTransition(
                    kind: "platformDefault",
                    duration: 300,
                    curve: "easeInAndOut"
                )
            ), from: navigationOwner)
        }
    }
}
...
            .onOpenURL { x25 in
...
                    if let x26 = Runtime.uriPatternParams(
                        x25,
...
                        var x27: [String: AnyCodable] = [:]
                        x27["id"] = x26["id"].map { AnyCodable($0) }
...
                                url: x25.absoluteString,
                                params: try Runtime.reshapedField(x27),
...
                    if let x28 = Runtime.uriPatternParams(
                        x25,
...
                        let x29 = Runtime.uriQueryParams(x25)
                        var x30: [String: AnyCodable] = [:]
                        x30["productId"] = x28["productId"].map { AnyCodable($0) }
                        var x31: [String: AnyCodable] = [:]
                        x31["tab"] = x29["tab"].flatMap { Int64($0) }.map { AnyCodable($0) }
...
                                url: x25.absoluteString,
                                params: try Runtime.reshapedField(x30),
                                query: try Runtime.reshapedField(x31)
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
            .modifier(HomePermissionAnsweredEntry())
```
Runtime helpers: handlerTask, reshapedField, uriPatternParams, uriQueryParams
##### screen.entry.ios (Home.OnBreakpointChange (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: OnBreakpointChange
    source:
      kind: ios
      event: breakpointChange
    logic:
      call: dsl-screen-kit-ios-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
/// `Home`: the entry OnBreakpointChange, subscribed to breakpointChange.
struct HomeOnBreakpointChangeEntry: ViewModifier {
    @Environment(CartStore.self) private var cartStore
    @Environment(Navigation.self) private var navigation
    @Environment(\.navigationOwner) private var navigationOwner
    @Environment(\.themeBand) private var x28

    func body(content: Content) -> some View {
        content
            .onChange(of: x28) { _, x29 in
                Runtime.handlerTask("Home: entry OnBreakpointChange") {
                    try await run()
                }
            }
    }

    private func run() async throws {
        let x27 = ScreenStates.Home.entryState(
            Screens.Home.State(
                userId: "",
                query: "",
                items: [],
                category: "all",
                notify: false,
                volume: 50.0,
                showDialog: false,
                showSnack: false,
                showSheet: false,
                draft: Screens.Home.StateDraft(total: 0, counts: [1, 2], rating: nil)
            )
        )
        var state: Screens.Home.State {
            x27.value
        }
        var error: DslErrorView<Any?>? = nil
        var result = DslScreenKitIosLogicFrontend.LoadHome.OutputZero()
        do {
            let x25 = DslScreenKitIosLogicFrontend.LoadHome.Input(userId: state.userId)
            result = try await DslScreenKitIosLogicFrontend.LoadHome.callAsFunction(
                input: x25,
                callbacks: DslScreenKitIosLogicFrontend.LoadHome.Callbacks(
                    setItems: { _ in },
                    setCart: {
                        @MainActor value in cartStore.set(try Runtime.reshaped(value, as: CartStore.Value.self))
                    }
                )
            )
        } catch let x26 {
            if error == nil {
                error = Runtime.catchError(x26, "Home: entry OnBreakpointChange", "logic")
            }
        }
        if result.isGuest {
            navigation.open(NavigationTarget(
                screen: "Login",
                input: Screens.Login.Input(),
                callbacks: Screens.Login.Callbacks(),
                presentation: "replace",
                transition: NavigationTransition(kind: "fade", duration: 300, curve: "easeInAndOut")
            ), from: navigationOwner)
        }
    }
}
...
            .onOpenURL { x30 in
...
                    if let x31 = Runtime.uriPatternParams(
                        x30,
...
                        var x32: [String: AnyCodable] = [:]
                        x32["id"] = x31["id"].map { AnyCodable($0) }
...
                                url: x30.absoluteString,
                                params: try Runtime.reshapedField(x32),
...
                    if let x33 = Runtime.uriPatternParams(
                        x30,
...
                        let x34 = Runtime.uriQueryParams(x30)
                        var x35: [String: AnyCodable] = [:]
                        x35["productId"] = x33["productId"].map { AnyCodable($0) }
                        var x36: [String: AnyCodable] = [:]
                        x36["tab"] = x34["tab"].flatMap { Int64($0) }.map { AnyCodable($0) }
...
                                url: x30.absoluteString,
                                params: try Runtime.reshapedField(x35),
                                query: try Runtime.reshapedField(x36)
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
            .modifier(HomeOnBreakpointChangeEntry())
```
Runtime helpers: catchError, handlerTask, reshaped, reshapedField, uriPatternParams, uriQueryParams
##### screen.entry.ios (Home.OnOrientationChange (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: OnOrientationChange
    source:
      kind: ios
      event: orientationChange
    logic:
      call: dsl-screen-kit-ios-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Swift / swiftui:
```
--- Sources/Runtime/ScreenKit.swift
    /// Calls `changed` with `portrait` or `landscape` at once and each time the geometry of the
    /// app's window scene changes, for as long as the returned observation is held; nil on a platform
    /// without an interface orientation.
    @MainActor public static func observeInterfaceOrientation(
        _ changed: @escaping @MainActor @Sendable (String) -> Void
    ) -> AnyObject? {
    #if os(iOS)
        let scenes = UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }
        guard let scene = scenes.first else {
            return nil
        }
        return scene.observe(\.effectiveGeometry, options: [.initial, .new]) { scene, _ in
            let landscape = scene.effectiveGeometry.interfaceOrientation.isLandscape
            Task { @MainActor in
                changed(landscape ? "landscape" : "portrait")
            }
        }
    #else
        return nil
    #endif
    }
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
/// `Home`: the entry OnOrientationChange, subscribed to orientationChange.
struct HomeOnOrientationChangeEntry: ViewModifier {
    @Environment(CartStore.self) private var cartStore
    @Environment(Navigation.self) private var navigation
    @Environment(\.navigationOwner) private var navigationOwner
    @State private var x28: AnyObject?
    @State private var x29: String?

    func body(content: Content) -> some View {
        content
            .onAppear {
                x28 = Runtime.observeInterfaceOrientation { x30 in
                    if let x29, x29 != x30 {
                        Runtime.handlerTask("Home: entry OnOrientationChange") {
                            try await run()
                        }
                    }
                    x29 = x30
                }
            }
            .onDisappear {
                x28 = nil
            }
    }

    private func run() async throws {
        let x27 = ScreenStates.Home.entryState(
            Screens.Home.State(
                userId: "",
                query: "",
                items: [],
                category: "all",
                notify: false,
                volume: 50.0,
                showDialog: false,
                showSnack: false,
                showSheet: false,
                draft: Screens.Home.StateDraft(total: 0, counts: [1, 2], rating: nil)
            )
        )
        var state: Screens.Home.State {
            x27.value
        }
        var error: DslErrorView<Any?>? = nil
        var result = DslScreenKitIosLogicFrontend.LoadHome.OutputZero()
        do {
            let x25 = DslScreenKitIosLogicFrontend.LoadHome.Input(userId: state.userId)
            result = try await DslScreenKitIosLogicFrontend.LoadHome.callAsFunction(
                input: x25,
                callbacks: DslScreenKitIosLogicFrontend.LoadHome.Callbacks(
                    setItems: { _ in },
                    setCart: {
                        @MainActor value in cartStore.set(try Runtime.reshaped(value, as: CartStore.Value.self))
                    }
                )
            )
        } catch let x26 {
            if error == nil {
                error = Runtime.catchError(x26, "Home: entry OnOrientationChange", "logic")
            }
        }
        if result.isGuest {
            navigation.open(NavigationTarget(
                screen: "Login",
                input: Screens.Login.Input(),
                callbacks: Screens.Login.Callbacks(),
                presentation: "replace",
                transition: NavigationTransition(kind: "fade", duration: 300, curve: "easeInAndOut")
            ), from: navigationOwner)
        }
    }
}
...
            .onOpenURL { x31 in
...
                    if let x32 = Runtime.uriPatternParams(
                        x31,
...
                        var x33: [String: AnyCodable] = [:]
                        x33["id"] = x32["id"].map { AnyCodable($0) }
...
                                url: x31.absoluteString,
                                params: try Runtime.reshapedField(x33),
...
                    if let x34 = Runtime.uriPatternParams(
                        x31,
...
                        let x35 = Runtime.uriQueryParams(x31)
                        var x36: [String: AnyCodable] = [:]
                        x36["productId"] = x34["productId"].map { AnyCodable($0) }
                        var x37: [String: AnyCodable] = [:]
                        x37["tab"] = x35["tab"].flatMap { Int64($0) }.map { AnyCodable($0) }
...
                                url: x31.absoluteString,
                                params: try Runtime.reshapedField(x36),
                                query: try Runtime.reshapedField(x37)
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
            .modifier(HomeOnOrientationChangeEntry())
```
Runtime helpers: catchError, handlerTask, observeInterfaceOrientation, reshaped, reshapedField, uriPatternParams, uriQueryParams
##### screen.entry.ios (Home.OnLocaleChange (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: OnLocaleChange
    source:
      kind: ios
      event: localeChange
    logic:
      call: dsl-screen-kit-ios-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
/// `Home`: the entry OnLocaleChange, subscribed to localeChange.
struct HomeOnLocaleChangeEntry: ViewModifier {
    @Environment(CartStore.self) private var cartStore
    @Environment(Navigation.self) private var navigation
    @Environment(\.navigationOwner) private var navigationOwner
    @Environment(\.locale) private var x28

    func body(content: Content) -> some View {
        content
            .onChange(of: x28) { _, x29 in
                Runtime.handlerTask("Home: entry OnLocaleChange") {
                    try await run()
                }
            }
    }

    private func run() async throws {
        let x27 = ScreenStates.Home.entryState(
            Screens.Home.State(
                userId: "",
                query: "",
                items: [],
                category: "all",
                notify: false,
                volume: 50.0,
                showDialog: false,
                showSnack: false,
                showSheet: false,
                draft: Screens.Home.StateDraft(total: 0, counts: [1, 2], rating: nil)
            )
        )
        var state: Screens.Home.State {
            x27.value
        }
        var error: DslErrorView<Any?>? = nil
        var result = DslScreenKitIosLogicFrontend.LoadHome.OutputZero()
        do {
            let x25 = DslScreenKitIosLogicFrontend.LoadHome.Input(userId: state.userId)
            result = try await DslScreenKitIosLogicFrontend.LoadHome.callAsFunction(
                input: x25,
                callbacks: DslScreenKitIosLogicFrontend.LoadHome.Callbacks(
                    setItems: { _ in },
                    setCart: {
                        @MainActor value in cartStore.set(try Runtime.reshaped(value, as: CartStore.Value.self))
                    }
                )
            )
        } catch let x26 {
            if error == nil {
                error = Runtime.catchError(x26, "Home: entry OnLocaleChange", "logic")
            }
        }
        if result.isGuest {
            navigation.open(NavigationTarget(
                screen: "Login",
                input: Screens.Login.Input(),
                callbacks: Screens.Login.Callbacks(),
                presentation: "replace",
                transition: NavigationTransition(kind: "fade", duration: 300, curve: "easeInAndOut")
            ), from: navigationOwner)
        }
    }
}
...
            .onOpenURL { x30 in
...
                    if let x31 = Runtime.uriPatternParams(
                        x30,
...
                        var x32: [String: AnyCodable] = [:]
                        x32["id"] = x31["id"].map { AnyCodable($0) }
...
                                url: x30.absoluteString,
                                params: try Runtime.reshapedField(x32),
...
                    if let x33 = Runtime.uriPatternParams(
                        x30,
...
                        let x34 = Runtime.uriQueryParams(x30)
                        var x35: [String: AnyCodable] = [:]
                        x35["productId"] = x33["productId"].map { AnyCodable($0) }
                        var x36: [String: AnyCodable] = [:]
                        x36["tab"] = x34["tab"].flatMap { Int64($0) }.map { AnyCodable($0) }
...
                                url: x30.absoluteString,
                                params: try Runtime.reshapedField(x35),
                                query: try Runtime.reshapedField(x36)
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
            .modifier(HomeOnLocaleChangeEntry())
```
Runtime helpers: catchError, handlerTask, reshaped, reshapedField, uriPatternParams, uriQueryParams
##### screen.entry.ios (Home.OnFontScaleChange (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: OnFontScaleChange
    source:
      kind: ios
      event: fontScaleChange
    logic:
      call: dsl-screen-kit-ios-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Swift / swiftui:
```
--- Sources/Runtime/ScreenKit.swift
    /// The text size the user chose as a factor of the default size; 1 on a platform without one.
    @MainActor public static func fontScale() -> Double {
    #if canImport(UIKit)
        return Double(UIFontMetrics.default.scaledValue(for: 1))
    #else
        return 1
    #endif
    }
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
/// `Home`: the entry OnFontScaleChange, subscribed to fontScaleChange.
struct HomeOnFontScaleChangeEntry: ViewModifier {
    @Environment(CartStore.self) private var cartStore
    @Environment(Navigation.self) private var navigation
    @Environment(\.navigationOwner) private var navigationOwner
    @Environment(\.dynamicTypeSize) private var x28

    func body(content: Content) -> some View {
        content
            .onChange(of: x28) { _, x29 in
                Runtime.handlerTask("Home: entry OnFontScaleChange") {
                    try await run()
                }
            }
    }

    private func run() async throws {
        let x27 = ScreenStates.Home.entryState(
            Screens.Home.State(
                userId: "",
                query: "",
                items: [],
                category: "all",
                notify: false,
                volume: 50.0,
                showDialog: false,
                showSnack: false,
                showSheet: false,
                draft: Screens.Home.StateDraft(total: 0, counts: [1, 2], rating: nil)
            )
        )
        var state: Screens.Home.State {
            x27.value
        }
        var error: DslErrorView<Any?>? = nil
        var result = DslScreenKitIosLogicFrontend.LoadHome.OutputZero()
        do {
            let x25 = DslScreenKitIosLogicFrontend.LoadHome.Input(userId: state.userId)
            result = try await DslScreenKitIosLogicFrontend.LoadHome.callAsFunction(
                input: x25,
                callbacks: DslScreenKitIosLogicFrontend.LoadHome.Callbacks(
                    setItems: { _ in },
                    setCart: {
                        @MainActor value in cartStore.set(try Runtime.reshaped(value, as: CartStore.Value.self))
                    }
                )
            )
        } catch let x26 {
            if error == nil {
                error = Runtime.catchError(x26, "Home: entry OnFontScaleChange", "logic")
            }
        }
        if result.isGuest {
            navigation.open(NavigationTarget(
                screen: "Login",
                input: Screens.Login.Input(),
                callbacks: Screens.Login.Callbacks(),
                presentation: "replace",
                transition: NavigationTransition(kind: "fade", duration: 300, curve: "easeInAndOut")
            ), from: navigationOwner)
        }
    }
}
...
            .onOpenURL { x30 in
...
                    if let x31 = Runtime.uriPatternParams(
                        x30,
...
                        var x32: [String: AnyCodable] = [:]
                        x32["id"] = x31["id"].map { AnyCodable($0) }
...
                                url: x30.absoluteString,
                                params: try Runtime.reshapedField(x32),
...
                    if let x33 = Runtime.uriPatternParams(
                        x30,
...
                        let x34 = Runtime.uriQueryParams(x30)
                        var x35: [String: AnyCodable] = [:]
                        x35["productId"] = x33["productId"].map { AnyCodable($0) }
                        var x36: [String: AnyCodable] = [:]
                        x36["tab"] = x34["tab"].flatMap { Int64($0) }.map { AnyCodable($0) }
...
                                url: x30.absoluteString,
                                params: try Runtime.reshapedField(x35),
                                query: try Runtime.reshapedField(x36)
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
            .modifier(HomeOnFontScaleChangeEntry())
```
Runtime helpers: catchError, handlerTask, reshaped, reshapedField, uriPatternParams, uriQueryParams
##### screen.entry.ios (Home.OnOnline (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: OnOnline
    source:
      kind: ios
      event: online
    logic:
      call: dsl-screen-kit-ios-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
import Network
...
/// `Home`: the entry OnOnline, subscribed to online.
struct HomeOnOnlineEntry: ViewModifier {
    @Environment(CartStore.self) private var cartStore
    @Environment(Navigation.self) private var navigation
    @Environment(\.navigationOwner) private var navigationOwner
    @State private var x28: NWPathMonitor?
    @State private var x29: Bool?

    func body(content: Content) -> some View {
        content
            .onAppear {
                let x30 = NWPathMonitor()
                x30.pathUpdateHandler = { x31 in
                    let x32 = x31.status == .satisfied
                    Task { @MainActor in
                        if let x29, x29 != x32, x32 {
                            Runtime.handlerTask("Home: entry OnOnline") {
                                try await run()
                            }
                        }
                        x29 = x32
                    }
                }
                x30.start(queue: .main)
                x28 = x30
            }
            .onDisappear {
                x28?.cancel()
                x28 = nil
            }
    }

    private func run() async throws {
        let x27 = ScreenStates.Home.entryState(
            Screens.Home.State(
                userId: "",
                query: "",
                items: [],
                category: "all",
                notify: false,
                volume: 50.0,
                showDialog: false,
                showSnack: false,
                showSheet: false,
                draft: Screens.Home.StateDraft(total: 0, counts: [1, 2], rating: nil)
            )
        )
        var state: Screens.Home.State {
            x27.value
        }
        var error: DslErrorView<Any?>? = nil
        var result = DslScreenKitIosLogicFrontend.LoadHome.OutputZero()
        do {
            let x25 = DslScreenKitIosLogicFrontend.LoadHome.Input(userId: state.userId)
            result = try await DslScreenKitIosLogicFrontend.LoadHome.callAsFunction(
                input: x25,
                callbacks: DslScreenKitIosLogicFrontend.LoadHome.Callbacks(
                    setItems: { _ in },
                    setCart: {
                        @MainActor value in cartStore.set(try Runtime.reshaped(value, as: CartStore.Value.self))
                    }
                )
            )
        } catch let x26 {
            if error == nil {
                error = Runtime.catchError(x26, "Home: entry OnOnline", "logic")
            }
        }
        if result.isGuest {
            navigation.open(NavigationTarget(
                screen: "Login",
                input: Screens.Login.Input(),
                callbacks: Screens.Login.Callbacks(),
                presentation: "replace",
                transition: NavigationTransition(kind: "fade", duration: 300, curve: "easeInAndOut")
            ), from: navigationOwner)
        }
    }
}
...
            .onOpenURL { x33 in
...
                    if let x34 = Runtime.uriPatternParams(
                        x33,
...
                        var x35: [String: AnyCodable] = [:]
                        x35["id"] = x34["id"].map { AnyCodable($0) }
...
                                url: x33.absoluteString,
                                params: try Runtime.reshapedField(x35),
...
                    if let x36 = Runtime.uriPatternParams(
                        x33,
...
                        let x37 = Runtime.uriQueryParams(x33)
                        var x38: [String: AnyCodable] = [:]
                        x38["productId"] = x36["productId"].map { AnyCodable($0) }
                        var x39: [String: AnyCodable] = [:]
                        x39["tab"] = x37["tab"].flatMap { Int64($0) }.map { AnyCodable($0) }
...
                                url: x33.absoluteString,
                                params: try Runtime.reshapedField(x38),
                                query: try Runtime.reshapedField(x39)
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
            .modifier(HomeOnOnlineEntry())
```
Imports: import Network
Runtime helpers: catchError, handlerTask, reshaped, reshapedField, uriPatternParams, uriQueryParams
##### screen.entry.ios (Home.OnOffline (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: OnOffline
    source:
      kind: ios
      event: offline
    logic:
      call: dsl-screen-kit-ios-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
import Network
...
/// `Home`: the entry OnOffline, subscribed to offline.
struct HomeOnOfflineEntry: ViewModifier {
    @Environment(CartStore.self) private var cartStore
    @Environment(Navigation.self) private var navigation
    @Environment(\.navigationOwner) private var navigationOwner
    @State private var x28: NWPathMonitor?
    @State private var x29: Bool?

    func body(content: Content) -> some View {
        content
            .onAppear {
                let x30 = NWPathMonitor()
                x30.pathUpdateHandler = { x31 in
                    let x32 = x31.status == .satisfied
                    Task { @MainActor in
                        if let x29, x29 != x32, !x32 {
                            Runtime.handlerTask("Home: entry OnOffline") {
                                try await run()
                            }
                        }
                        x29 = x32
                    }
                }
                x30.start(queue: .main)
                x28 = x30
            }
            .onDisappear {
                x28?.cancel()
                x28 = nil
            }
    }

    private func run() async throws {
        let x27 = ScreenStates.Home.entryState(
            Screens.Home.State(
                userId: "",
                query: "",
                items: [],
                category: "all",
                notify: false,
                volume: 50.0,
                showDialog: false,
                showSnack: false,
                showSheet: false,
                draft: Screens.Home.StateDraft(total: 0, counts: [1, 2], rating: nil)
            )
        )
        var state: Screens.Home.State {
            x27.value
        }
        var error: DslErrorView<Any?>? = nil
        var result = DslScreenKitIosLogicFrontend.LoadHome.OutputZero()
        do {
            let x25 = DslScreenKitIosLogicFrontend.LoadHome.Input(userId: state.userId)
            result = try await DslScreenKitIosLogicFrontend.LoadHome.callAsFunction(
                input: x25,
                callbacks: DslScreenKitIosLogicFrontend.LoadHome.Callbacks(
                    setItems: { _ in },
                    setCart: {
                        @MainActor value in cartStore.set(try Runtime.reshaped(value, as: CartStore.Value.self))
                    }
                )
            )
        } catch let x26 {
            if error == nil {
                error = Runtime.catchError(x26, "Home: entry OnOffline", "logic")
            }
        }
        if result.isGuest {
            navigation.open(NavigationTarget(
                screen: "Login",
                input: Screens.Login.Input(),
                callbacks: Screens.Login.Callbacks(),
                presentation: "replace",
                transition: NavigationTransition(kind: "fade", duration: 300, curve: "easeInAndOut")
            ), from: navigationOwner)
        }
    }
}
...
            .onOpenURL { x33 in
...
                    if let x34 = Runtime.uriPatternParams(
                        x33,
...
                        var x35: [String: AnyCodable] = [:]
                        x35["id"] = x34["id"].map { AnyCodable($0) }
...
                                url: x33.absoluteString,
                                params: try Runtime.reshapedField(x35),
...
                    if let x36 = Runtime.uriPatternParams(
                        x33,
...
                        let x37 = Runtime.uriQueryParams(x33)
                        var x38: [String: AnyCodable] = [:]
                        x38["productId"] = x36["productId"].map { AnyCodable($0) }
                        var x39: [String: AnyCodable] = [:]
                        x39["tab"] = x37["tab"].flatMap { Int64($0) }.map { AnyCodable($0) }
...
                                url: x33.absoluteString,
                                params: try Runtime.reshapedField(x38),
                                query: try Runtime.reshapedField(x39)
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
            .modifier(HomeOnOfflineEntry())
```
Imports: import Network
Runtime helpers: catchError, handlerTask, reshaped, reshapedField, uriPatternParams, uriQueryParams
##### screen.entry.ios (Home.OnKeyboardShow (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: OnKeyboardShow
    source:
      kind: ios
      event: keyboardShow
    logic:
      call: dsl-screen-kit-ios-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Swift / swiftui:
```
--- Sources/Runtime/ScreenKit.swift
    /// The height of the on-screen keyboard each time it is about to show; nothing on a platform
    /// without one.
    @MainActor public static var keyboardWillShow: AnyPublisher<Double, Never> {
    #if os(iOS)
        return NotificationCenter.default
            .publisher(for: UIResponder.keyboardWillShowNotification)
            .map { notification in
                let frame = notification.userInfo?[UIResponder.keyboardFrameEndUserInfoKey] as? CGRect
                return Double(frame?.height ?? 0)
            }
            .eraseToAnyPublisher()
    #else
        return Empty().eraseToAnyPublisher()
    #endif
    }
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
/// `Home`: the entry OnKeyboardShow, subscribed to keyboardShow.
struct HomeOnKeyboardShowEntry: ViewModifier {
    @Environment(CartStore.self) private var cartStore
    @Environment(Navigation.self) private var navigation
    @Environment(\.navigationOwner) private var navigationOwner

    func body(content: Content) -> some View {
        content
            .onReceive(Runtime.keyboardWillShow) { x28 in
                Runtime.handlerTask("Home: entry OnKeyboardShow") {
                    try await run()
                }
            }
    }

    private func run() async throws {
        let x27 = ScreenStates.Home.entryState(
            Screens.Home.State(
                userId: "",
                query: "",
                items: [],
                category: "all",
                notify: false,
                volume: 50.0,
                showDialog: false,
                showSnack: false,
                showSheet: false,
                draft: Screens.Home.StateDraft(total: 0, counts: [1, 2], rating: nil)
            )
        )
        var state: Screens.Home.State {
            x27.value
        }
        var error: DslErrorView<Any?>? = nil
        var result = DslScreenKitIosLogicFrontend.LoadHome.OutputZero()
        do {
            let x25 = DslScreenKitIosLogicFrontend.LoadHome.Input(userId: state.userId)
            result = try await DslScreenKitIosLogicFrontend.LoadHome.callAsFunction(
                input: x25,
                callbacks: DslScreenKitIosLogicFrontend.LoadHome.Callbacks(
                    setItems: { _ in },
                    setCart: {
                        @MainActor value in cartStore.set(try Runtime.reshaped(value, as: CartStore.Value.self))
                    }
                )
            )
        } catch let x26 {
            if error == nil {
                error = Runtime.catchError(x26, "Home: entry OnKeyboardShow", "logic")
            }
        }
        if result.isGuest {
            navigation.open(NavigationTarget(
                screen: "Login",
                input: Screens.Login.Input(),
                callbacks: Screens.Login.Callbacks(),
                presentation: "replace",
                transition: NavigationTransition(kind: "fade", duration: 300, curve: "easeInAndOut")
            ), from: navigationOwner)
        }
    }
}
...
            .onOpenURL { x29 in
...
                    if let x30 = Runtime.uriPatternParams(
                        x29,
...
                        var x31: [String: AnyCodable] = [:]
                        x31["id"] = x30["id"].map { AnyCodable($0) }
...
                                url: x29.absoluteString,
                                params: try Runtime.reshapedField(x31),
...
                    if let x32 = Runtime.uriPatternParams(
                        x29,
...
                        let x33 = Runtime.uriQueryParams(x29)
                        var x34: [String: AnyCodable] = [:]
                        x34["productId"] = x32["productId"].map { AnyCodable($0) }
                        var x35: [String: AnyCodable] = [:]
                        x35["tab"] = x33["tab"].flatMap { Int64($0) }.map { AnyCodable($0) }
...
                                url: x29.absoluteString,
                                params: try Runtime.reshapedField(x34),
                                query: try Runtime.reshapedField(x35)
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
            .modifier(HomeOnKeyboardShowEntry())
```
Runtime helpers: catchError, handlerTask, keyboardWillShow, reshaped, reshapedField, uriPatternParams, uriQueryParams
##### screen.entry.ios (Home.OnKeyboardHide (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: OnKeyboardHide
    source:
      kind: ios
      event: keyboardHide
    logic:
      call: dsl-screen-kit-ios-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Swift / swiftui:
```
--- Sources/Runtime/ScreenKit.swift
    /// Each time the on-screen keyboard is about to hide; nothing on a platform without one.
    @MainActor public static var keyboardWillHide: AnyPublisher<Void, Never> {
    #if os(iOS)
        return NotificationCenter.default
            .publisher(for: UIResponder.keyboardWillHideNotification)
            .map { _ in }
            .eraseToAnyPublisher()
    #else
        return Empty().eraseToAnyPublisher()
    #endif
    }
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Entries.swift
/// `Home`: the entry OnKeyboardHide, subscribed to keyboardHide.
struct HomeOnKeyboardHideEntry: ViewModifier {
    @Environment(CartStore.self) private var cartStore
    @Environment(Navigation.self) private var navigation
    @Environment(\.navigationOwner) private var navigationOwner

    func body(content: Content) -> some View {
        content
            .onReceive(Runtime.keyboardWillHide) { _ in
                Runtime.handlerTask("Home: entry OnKeyboardHide") {
                    try await run()
                }
            }
    }

    private func run() async throws {
        let x27 = ScreenStates.Home.entryState(
            Screens.Home.State(
                userId: "",
                query: "",
                items: [],
                category: "all",
                notify: false,
                volume: 50.0,
                showDialog: false,
                showSnack: false,
                showSheet: false,
                draft: Screens.Home.StateDraft(total: 0, counts: [1, 2], rating: nil)
            )
        )
        var state: Screens.Home.State {
            x27.value
        }
        var error: DslErrorView<Any?>? = nil
        var result = DslScreenKitIosLogicFrontend.LoadHome.OutputZero()
        do {
            let x25 = DslScreenKitIosLogicFrontend.LoadHome.Input(userId: state.userId)
            result = try await DslScreenKitIosLogicFrontend.LoadHome.callAsFunction(
                input: x25,
                callbacks: DslScreenKitIosLogicFrontend.LoadHome.Callbacks(
                    setItems: { _ in },
                    setCart: {
                        @MainActor value in cartStore.set(try Runtime.reshaped(value, as: CartStore.Value.self))
                    }
                )
            )
        } catch let x26 {
            if error == nil {
                error = Runtime.catchError(x26, "Home: entry OnKeyboardHide", "logic")
            }
        }
        if result.isGuest {
            navigation.open(NavigationTarget(
                screen: "Login",
                input: Screens.Login.Input(),
                callbacks: Screens.Login.Callbacks(),
                presentation: "replace",
                transition: NavigationTransition(kind: "fade", duration: 300, curve: "easeInAndOut")
            ), from: navigationOwner)
        }
    }
}
...
            .onOpenURL { x28 in
...
                    if let x29 = Runtime.uriPatternParams(
                        x28,
...
                        var x30: [String: AnyCodable] = [:]
                        x30["id"] = x29["id"].map { AnyCodable($0) }
...
                                url: x28.absoluteString,
                                params: try Runtime.reshapedField(x30),
...
                    if let x31 = Runtime.uriPatternParams(
                        x28,
...
                        let x32 = Runtime.uriQueryParams(x28)
                        var x33: [String: AnyCodable] = [:]
                        x33["productId"] = x31["productId"].map { AnyCodable($0) }
                        var x34: [String: AnyCodable] = [:]
                        x34["tab"] = x32["tab"].flatMap { Int64($0) }.map { AnyCodable($0) }
...
                                url: x28.absoluteString,
                                params: try Runtime.reshapedField(x33),
                                query: try Runtime.reshapedField(x34)
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
            .modifier(HomeOnKeyboardHideEntry())
```
Runtime helpers: catchError, handlerTask, keyboardWillHide, reshaped, reshapedField, uriPatternParams, uriQueryParams

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen entry.android
An entry subscription of a screen; on its source it optionally runs logic, writes the state, requests permissions, then evaluates the route table, in the order of a handler; a step that fails is skipped and the first failure is kept in `error`, as for a handler A screen event of the Android platform

#### Facts
Part of ScreenKitEntry.

#### Fields
##### ScreenKitAndroidEntrySource - A screen event of the Android platform
- kind: one of "android", required
- event: ScreenKitAndroidScreenEvent, required
- backMode: ScreenKitBackMode, optional, nullable: true - Behaviour of a back subscription; null for every other event
- uriPattern: string, optional, nullable: true - The absolute URI template a deepLink subscription answers, with `{param}` placeholders (RFC 3986 scheme and host, e.g. `myapp://orders/{id}`); the emit declares it as the destination's deep link and the app's intent filter; null for every other event
- parameters: ScreenKitWebRouteParametersList, optional, nullable: true - Path and query parameters of a deepLink subscription, declared as a web route declares them (every `{param}` of the URI template once with in path, query parameters with in query, each with a schema and a required flag); they type `event.params` and `event.query`; null for every other event

##### ScreenKitAndroidScreenEvent - Screen lifecycle events the Android platform (Jetpack Compose) delivers
Members: "start", "appear", "disappear", "resume", "pause", "back", "deepLink", "resize", "breakpointChange", "orientationChange", "themeChange", "localeChange", "fontScaleChange", "online", "offline", "keyboardShow", "keyboardHide", "permissionResult"

##### ScreenKitBackMode - How a back subscription behaves; intercept cancels the platform pop, notify observes it
Members: "intercept", "notify"

##### ScreenKitWebRouteParametersList - Path and query parameters of a web route; every path template placeholder is declared once with in path


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### screen.entry.android (Home.Started (dsl-screen-kit-android))
DSL:
```
entry:
  - name: Started
    source:
      kind: android
      event: start
    logic:
      call: dsl-screen-kit-android-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/App.kt
                    HomeStartedEntry()
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
import androidx.compose.runtime.DisposableEffect
...
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Login
...
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.stores.LocalCartStore
...
/** `Home`: the entry Started, subscribed to start. */
@Composable
fun HomeStartedEntry() {
    val cartStore = LocalCartStore.current
    val navigation = LocalNavigation.current
    val handler: suspend () -> Unit = {
        var state = ktJson.decodeFromJsonElement<Home.State>(
            integralJson(
                "{\"userId\":\"\",\"query\":\"\",\"items\":[],\"category\":\"all\",\"notify\":false,\"volume\":50,\"showDialog\":false,\"showSnack\":false,\"showSheet\":false,\"draft\":{\"total\":0,\"counts\":[1,2]}}",
            ),
        )
        var error: DslErrorView<Any?>? = null
        val result = try {
            val x3 = ktJson
                .decodeFromJsonElement<com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.LoadHome.Input>(
                    integralJson(jsonElementOfAny(mapOf<String, Any?>("userId" to state.userId))),
                )
            com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend
                .frontend
                    .LoadHome(
                x3,
                com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend
                    .frontend.LoadHome
                        .Callbacks(
                    setItems = { _ -> },
                    setCart = { value ->
                        cartStore.set(
                            ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(value))),
                        )
                    },
                ),
            )
        } catch (x4: Throwable) {
            if (x4 is kotlinx.coroutines.CancellationException) {
                throw x4
            }
            if (error == null) {
                error = catchError(x4, "Home: entry Started", "logic")
            }
            com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.LoadHome.zeroOutput()
        }
        when {
            try {
                result.isGuest
            } catch (x1: Throwable) {
                if (x1 is kotlinx.coroutines.CancellationException) {
                    throw x1
                }
                if (error == null) {
                    error = catchError(x1, "Home: entry Started", "route 0 when")
                }
                false
            } -> try {
                navigation.open(NavigationTarget(
                    screen = "Login",
                    input = Login.Input(),
                    callbacks = Login.Callbacks(),
                    presentation = "replace",
                    transition = NavigationTransition(
                        kind = "fade",
                        duration = (300.0).toInt(),
                        curve = "easeInAndOut",
                    ),
                ), NavigationOwner.Root)
            } catch (x2: Throwable) {
                if (x2 is kotlinx.coroutines.CancellationException) {
                    throw x2
                }
                if (error == null) {
                    error = catchError(x2, "Home: entry Started", "route 0")
                }
            }
        }
    }
    val latest = rememberUpdatedState(handler)
    var x5 by rememberSaveable { mutableStateOf(false) }
    DisposableEffect(Unit) {
        if (!x5) {
            x5 = true
            enqueueEvent(navigation.scope) {
                latest.value()
            }
        }
        onDispose {}
    }
}
...
            val x7 = ktJson
...
                x7,
...
        } catch (x8: Throwable) {
            if (x8 is kotlinx.coroutines.CancellationException) {
                throw x8
...
                error = catchError(x8, "Home: entry Appear", "logic")
...
        } catch (x6: Throwable) {
            if (x6 is kotlinx.coroutines.CancellationException) {
                throw x6
...
                error = catchError(x6, "Home: entry Appear", "assign showSnack")
...
        } catch (x9: Throwable) {
            if (x9 is kotlinx.coroutines.CancellationException) {
                throw x9
...
                error = catchError(x9, "Home: entry Back", "assign showDialog")
...
        } catch (x10: Throwable) {
            if (x10 is kotlinx.coroutines.CancellationException) {
                throw x10
...
                error = catchError(x10, "Home: entry OrderLink", "route 0")
...
    var x11 by rememberSaveable { mutableStateOf(false) }
...
        val x12 = entry.arguments?.let { x13 ->
            BundleCompat.getParcelable(x13, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x11 && x12 != null) {
            x11 = true
            val x14 = buildMap<String, Any?> {
...
                        url = x12.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x14))),
...
        } catch (x15: Throwable) {
            if (x15 is kotlinx.coroutines.CancellationException) {
                throw x15
...
                error = catchError(x15, "Home: entry Resized", "assign showSheet")
...
    val x16 = LocalDensity.current
    val x17 = LocalWindowInfo.current.containerSize
    val x18 = rememberUpdatedState(x17)
...
        snapshotFlow { x18.value }.drop(1).collect { x19 ->
...
                        width = with(x16) { x19.width.toDp().value.toDouble() },
                        height = with(x16) { x19.height.toDp().value.toDouble() },
...
            } catch (x20: Throwable) {
                if (x20 is kotlinx.coroutines.CancellationException) {
                    throw x20
...
                    error = catchError(x20, "Home: entry PermissionAnswered", "route 0 when")
...
            } catch (x21: Throwable) {
                if (x21 is kotlinx.coroutines.CancellationException) {
                    throw x21
...
                    error = catchError(x21, "Home: entry PermissionAnswered", "route 0")
...
    val x22 = LocalPermissions.current
    LaunchedEffect(x22) {
        x22.results.collect { x23 ->
...
                            it.value == x23.permission
...
                            it.value == x23.status
...
        } catch (x24: Throwable) {
            if (x24 is kotlinx.coroutines.CancellationException) {
                throw x24
...
                error = catchError(x24, "Product: entry ProductLink", "route 0")
...
    var x25 by rememberSaveable { mutableStateOf(false) }
...
        val x26 = entry.arguments?.let { x27 ->
            BundleCompat.getParcelable(x27, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x25 && x26 != null) {
            x25 = true
            val x28 = buildMap<String, Any?> {
...
            val x29 = buildMap<String, Any?> {
                x26.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x26.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x28))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x29))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
fun startDestination(): String = "Home"
```
Imports: import androidx.compose.runtime.DisposableEffect; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Login; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.stores.LocalCartStore; import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.platform.LocalDensity; import androidx.compose.ui.platform.LocalWindowInfo; import androidx.core.os.BundleCompat; import androidx.navigation.NavController; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Home; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Product; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent
Runtime helpers: DisposableEffect
##### screen.entry.android (Home.Appear (dsl-screen-kit-android))
DSL:
```
entry:
  - name: Appear
    source:
      kind: android
      event: appear
    logic:
      call: dsl-screen-kit-android-logic.yaml#/Search
      input: '${{ "query": state.query }}'
      callbacks: {}
    assign:
      - path: showSnack
        value: 'true'
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.compose.LifecycleEventEffect
...
/** `Home`: the entry Appear, subscribed to appear. */
...
fun HomeAppearEntry() {
...
            val x7 = ktJson
                .decodeFromJsonElement<com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.Search.Input>(
                    integralJson(jsonElementOfAny(mapOf<String, Any?>("query" to state.query))),
                )
            com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend
                .frontend
                    .Search(
                x7,
            )
        } catch (x8: Throwable) {
            if (x8 is kotlinx.coroutines.CancellationException) {
                throw x8
            }
            if (error == null) {
                error = catchError(x8, "Home: entry Appear", "logic")
            }
        }
        try {
            state = state.copy(showSnack = true)
...
                error = catchError(x6, "Home: entry Appear", "assign showSnack")
...
    LifecycleEventEffect(Lifecycle.Event.ON_RESUME) {
        enqueueEvent(navigation.scope) {
            latest.value()
        }
    }
}

/** `Home`: the entry Back, subscribed to back. */
@Composable
fun HomeBackEntry() {
    val navigation = LocalNavigation.current
    val handler: suspend () -> Unit = {
        var state by ScreenStates.Home.entryState(
            ktJson.decodeFromJsonElement<Home.State>(
                integralJson(
                    "{\"userId\":\"\",\"query\":\"\",\"items\":[],\"category\":\"all\",\"notify\":false,\"volume\":50,\"showDialog\":false,\"showSnack\":false,\"showSheet\":false,\"draft\":{\"total\":0,\"counts\":[1,2]}}",
                ),
            ),
        )
        var error: DslErrorView<Any?>? = null
        try {
            state = state.copy(showDialog = true)
        } catch (x9: Throwable) {
            if (x9 is kotlinx.coroutines.CancellationException) {
                throw x9
            }
            if (error == null) {
                error = catchError(x9, "Home: entry Back", "assign showDialog")
            }
        }
    }
    val latest = rememberUpdatedState(handler)
...
        } catch (x10: Throwable) {
            if (x10 is kotlinx.coroutines.CancellationException) {
                throw x10
...
                error = catchError(x10, "Home: entry OrderLink", "route 0")
...
    var x11 by rememberSaveable { mutableStateOf(false) }
...
        val x12 = entry.arguments?.let { x13 ->
            BundleCompat.getParcelable(x13, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x11 && x12 != null) {
            x11 = true
            val x14 = buildMap<String, Any?> {
...
                        url = x12.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x14))),
...
        } catch (x15: Throwable) {
            if (x15 is kotlinx.coroutines.CancellationException) {
                throw x15
...
                error = catchError(x15, "Home: entry Resized", "assign showSheet")
...
    val x16 = LocalDensity.current
    val x17 = LocalWindowInfo.current.containerSize
    val x18 = rememberUpdatedState(x17)
...
        snapshotFlow { x18.value }.drop(1).collect { x19 ->
...
                        width = with(x16) { x19.width.toDp().value.toDouble() },
                        height = with(x16) { x19.height.toDp().value.toDouble() },
...
            } catch (x20: Throwable) {
                if (x20 is kotlinx.coroutines.CancellationException) {
                    throw x20
...
                    error = catchError(x20, "Home: entry PermissionAnswered", "route 0 when")
...
            } catch (x21: Throwable) {
                if (x21 is kotlinx.coroutines.CancellationException) {
                    throw x21
...
                    error = catchError(x21, "Home: entry PermissionAnswered", "route 0")
...
    val x22 = LocalPermissions.current
    LaunchedEffect(x22) {
        x22.results.collect { x23 ->
...
                            it.value == x23.permission
...
                            it.value == x23.status
...
        } catch (x24: Throwable) {
            if (x24 is kotlinx.coroutines.CancellationException) {
                throw x24
...
                error = catchError(x24, "Product: entry ProductLink", "route 0")
...
    var x25 by rememberSaveable { mutableStateOf(false) }
...
        val x26 = entry.arguments?.let { x27 ->
            BundleCompat.getParcelable(x27, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x25 && x26 != null) {
            x25 = true
            val x28 = buildMap<String, Any?> {
...
            val x29 = buildMap<String, Any?> {
                x26.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x26.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x28))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x29))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
    HomeAppearEntry()
```
Imports: import androidx.lifecycle.Lifecycle; import androidx.lifecycle.compose.LifecycleEventEffect; import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.platform.LocalDensity; import androidx.compose.ui.platform.LocalWindowInfo; import androidx.core.os.BundleCompat; import androidx.navigation.NavController; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Home; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Product; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent
##### screen.entry.android (Home.Back (dsl-screen-kit-android))
DSL:
```
entry:
  - name: Back
    source:
      kind: android
      event: back
      backMode: intercept
    assign:
      - path: showDialog
        value: 'true'
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
import androidx.activity.compose.BackHandler
...
/** `Home`: the entry Back, subscribed to back. */
@Composable
fun HomeBackEntry() {
    val navigation = LocalNavigation.current
    val handler: suspend () -> Unit = {
        var state by ScreenStates.Home.entryState(
            ktJson.decodeFromJsonElement<Home.State>(
                integralJson(
                    "{\"userId\":\"\",\"query\":\"\",\"items\":[],\"category\":\"all\",\"notify\":false,\"volume\":50,\"showDialog\":false,\"showSnack\":false,\"showSheet\":false,\"draft\":{\"total\":0,\"counts\":[1,2]}}",
                ),
            ),
        )
        var error: DslErrorView<Any?>? = null
        try {
            state = state.copy(showDialog = true)
        } catch (x9: Throwable) {
            if (x9 is kotlinx.coroutines.CancellationException) {
                throw x9
            }
            if (error == null) {
                error = catchError(x9, "Home: entry Back", "assign showDialog")
            }
        }
    }
    val latest = rememberUpdatedState(handler)
    BackHandler(true) {
        enqueueEvent(navigation.scope) {
            latest.value()
        }
    }
}
...
        } catch (x10: Throwable) {
            if (x10 is kotlinx.coroutines.CancellationException) {
                throw x10
...
                error = catchError(x10, "Home: entry OrderLink", "route 0")
...
    var x11 by rememberSaveable { mutableStateOf(false) }
...
        val x12 = entry.arguments?.let { x13 ->
            BundleCompat.getParcelable(x13, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x11 && x12 != null) {
            x11 = true
            val x14 = buildMap<String, Any?> {
...
                        url = x12.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x14))),
...
        } catch (x15: Throwable) {
            if (x15 is kotlinx.coroutines.CancellationException) {
                throw x15
...
                error = catchError(x15, "Home: entry Resized", "assign showSheet")
...
    val x16 = LocalDensity.current
    val x17 = LocalWindowInfo.current.containerSize
    val x18 = rememberUpdatedState(x17)
...
        snapshotFlow { x18.value }.drop(1).collect { x19 ->
...
                        width = with(x16) { x19.width.toDp().value.toDouble() },
                        height = with(x16) { x19.height.toDp().value.toDouble() },
...
            } catch (x20: Throwable) {
                if (x20 is kotlinx.coroutines.CancellationException) {
                    throw x20
...
                    error = catchError(x20, "Home: entry PermissionAnswered", "route 0 when")
...
            } catch (x21: Throwable) {
                if (x21 is kotlinx.coroutines.CancellationException) {
                    throw x21
...
                    error = catchError(x21, "Home: entry PermissionAnswered", "route 0")
...
    val x22 = LocalPermissions.current
    LaunchedEffect(x22) {
        x22.results.collect { x23 ->
...
                            it.value == x23.permission
...
                            it.value == x23.status
...
        } catch (x24: Throwable) {
            if (x24 is kotlinx.coroutines.CancellationException) {
                throw x24
...
                error = catchError(x24, "Product: entry ProductLink", "route 0")
...
    var x25 by rememberSaveable { mutableStateOf(false) }
...
        val x26 = entry.arguments?.let { x27 ->
            BundleCompat.getParcelable(x27, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x25 && x26 != null) {
            x25 = true
            val x28 = buildMap<String, Any?> {
...
            val x29 = buildMap<String, Any?> {
                x26.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x26.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x28))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x29))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
    HomeBackEntry()
```
Imports: import androidx.activity.compose.BackHandler; import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.platform.LocalDensity; import androidx.compose.ui.platform.LocalWindowInfo; import androidx.core.os.BundleCompat; import androidx.navigation.NavController; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Home; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Product; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent
##### screen.entry.android (Home.OrderLink (dsl-screen-kit-android))
DSL:
```
entry:
  - name: OrderLink
    source:
      kind: android
      event: deepLink
      uriPattern: shop://orders/{id}
      parameters:
        - name: id
          in: path
          required: true
          schema:
            kind: internal
            schema:
              type: string
    routes:
      - target:
          kind: screen
          screen: '#/Receipt'
          input: '${{ "orderId": event.params.id }}'
          presentation: '"push"'
          transition:
            kind: '"slideLeft"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Kotlin / compose:
```
--- app/src/main/AndroidManifest.xml
                <data android:scheme="shop" android:host="orders" />
            </intent-filter>
            <intent-filter>
                <action android:name="android.intent.action.VIEW" />
                <category android:name="android.intent.category.DEFAULT" />
                <category android:name="android.intent.category.BROWSABLE" />
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Receipt
...
import kotlinx.serialization.Contextual
...
 * @param url The full URL that opened the app
 * @param params
 * @param query Query parameters of the URL
 */
@Serializable

data class HomeOrderLinkEvent (

    /* The full URL that opened the app */
    @SerialName(value = "url")
    val url: kotlin.String,

    @SerialName(value = "params")
    val params: HomeOrderLinkEventParams,

    /* Query parameters of the URL */
    @SerialName(value = "query")
    val query: kotlin.collections.Map<kotlin.String, @Contextual kotlin.Any?>

) {

    fun toJson(): String = ktJson.encodeToString(this)

    companion object {
        fun fromJson(text: String): HomeOrderLinkEvent =
            ktJson.decodeFromJsonElement(integralJson(text))
    }

}

/**
 * The zero value of HomeOrderLinkEvent: every required field at the zero of its
 * own type, every optional field absent.
 */
internal fun zeroHomeOrderLinkEvent(): HomeOrderLinkEvent = HomeOrderLinkEvent(
    url = "",
    params = zeroHomeOrderLinkEventParams(),
    query = emptyMap(),
)

/**
 * 
 * Path parameters of the matched URI template
 *
 * @param id
 */
@Serializable

data class HomeOrderLinkEventParams (

    @SerialName(value = "id")
    val id: kotlin.String

) {

    fun toJson(): String = ktJson.encodeToString(this)

    companion object {
        fun fromJson(text: String): HomeOrderLinkEventParams =
            ktJson.decodeFromJsonElement(integralJson(text))
    }

}

/**
 * The zero value of HomeOrderLinkEventParams: every required field at the zero of its
 * own type, every optional field absent.
 */
internal fun zeroHomeOrderLinkEventParams(): HomeOrderLinkEventParams = HomeOrderLinkEventParams(
    id = "",
)

/** `Home`: the entry OrderLink, subscribed to deepLink. */
@Composable
fun HomeOrderLinkEntry(entry: NavBackStackEntry) {
    val navigation = LocalNavigation.current
    val navigationOwner = LocalNavigationOwner.current
    val handler: suspend (HomeOrderLinkEvent) -> Unit = { event ->
        var error: DslErrorView<Any?>? = null
        try {
            navigation.open(NavigationTarget(
                screen = "Receipt",
                input = ktJson.decodeFromJsonElement<Receipt.Input>(
                    integralJson(
                        jsonElementOfAny(mapOf<String, Any?>("orderId" to event.params.id)),
                    ),
                ),
                callbacks = Receipt.Callbacks(),
                presentation = "push",
                transition = NavigationTransition(
                    kind = "slideLeft",
                    duration = (300.0).toInt(),
                    curve = "easeInAndOut",
                ),
            ), navigationOwner)
        } catch (x10: Throwable) {
            if (x10 is kotlinx.coroutines.CancellationException) {
                throw x10
            }
            if (error == null) {
                error = catchError(x10, "Home: entry OrderLink", "route 0")
            }
        }
    }
    val latest = rememberUpdatedState(handler)
    var x11 by rememberSaveable { mutableStateOf(false) }
    LaunchedEffect(entry) {
        val x12 = entry.arguments?.let { x13 ->
            BundleCompat.getParcelable(x13, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
        }?.data?.takeUnless { it.scheme == "android-app" && it.host == "androidx.navigation" }
        if (!x11 && x12 != null) {
            x11 = true
            val x14 = buildMap<String, Any?> {
                entry.arguments?.getString("id")?.let { put("id", it) }
            }
            enqueueEvent(navigation.scope) {
                latest.value(
                    HomeOrderLinkEvent(
                        url = x12.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x14))),
                        query = emptyMap(),
                    ),
                )
            }
        }
    }
}

/**
 * 
 *
...
        } catch (x15: Throwable) {
            if (x15 is kotlinx.coroutines.CancellationException) {
                throw x15
...
                error = catchError(x15, "Home: entry Resized", "assign showSheet")
...
    val x16 = LocalDensity.current
    val x17 = LocalWindowInfo.current.containerSize
    val x18 = rememberUpdatedState(x17)
...
        snapshotFlow { x18.value }.drop(1).collect { x19 ->
...
                        width = with(x16) { x19.width.toDp().value.toDouble() },
                        height = with(x16) { x19.height.toDp().value.toDouble() },
...
            } catch (x20: Throwable) {
                if (x20 is kotlinx.coroutines.CancellationException) {
                    throw x20
...
                    error = catchError(x20, "Home: entry PermissionAnswered", "route 0 when")
...
            } catch (x21: Throwable) {
                if (x21 is kotlinx.coroutines.CancellationException) {
                    throw x21
...
                    error = catchError(x21, "Home: entry PermissionAnswered", "route 0")
...
    val x22 = LocalPermissions.current
    LaunchedEffect(x22) {
        x22.results.collect { x23 ->
...
                            it.value == x23.permission
...
                            it.value == x23.status
...
        } catch (x24: Throwable) {
            if (x24 is kotlinx.coroutines.CancellationException) {
                throw x24
...
                error = catchError(x24, "Product: entry ProductLink", "route 0")
...
    var x25 by rememberSaveable { mutableStateOf(false) }
...
        val x26 = entry.arguments?.let { x27 ->
            BundleCompat.getParcelable(x27, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x25 && x26 != null) {
            x25 = true
            val x28 = buildMap<String, Any?> {
...
            val x29 = buildMap<String, Any?> {
                x26.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x26.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x28))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x29))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
                composable(
                    "Home",
                    deepLinks = listOf(navDeepLink { uriPattern = "shop://orders/{id}" }),
                ) { entry ->
...
                        HomeOrderLinkEntry(entry)
```
Imports: import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Receipt; import kotlinx.serialization.Contextual; import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.platform.LocalDensity; import androidx.compose.ui.platform.LocalWindowInfo; import androidx.core.os.BundleCompat; import androidx.navigation.NavBackStackEntry; import androidx.navigation.NavController; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Home; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Product; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import androidx.navigation.compose.composable; import androidx.navigation.navDeepLink
##### screen.entry.android (Home.Resized (dsl-screen-kit-android))
DSL:
```
entry:
  - name: Resized
    source:
      kind: android
      event: resize
    assign:
      - path: showSheet
        value: ${event.width < 600}
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
import androidx.compose.runtime.snapshotFlow
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalWindowInfo
...
import kotlinx.coroutines.flow.drop
...
 * @param width Width in logical pixels
 * @param height Height in logical pixels
 */
@Serializable

data class HomeResizedEvent (

    /* Width in logical pixels */
    @SerialName(value = "width")
    val width: kotlin.Double,

    /* Height in logical pixels */
    @SerialName(value = "height")
    val height: kotlin.Double

) {

    fun toJson(): String = ktJson.encodeToString(this)

    companion object {
        fun fromJson(text: String): HomeResizedEvent =
            ktJson.decodeFromJsonElement(integralJson(text))
    }

}

/**
 * The zero value of HomeResizedEvent: every required field at the zero of its
 * own type, every optional field absent.
 */
internal fun zeroHomeResizedEvent(): HomeResizedEvent = HomeResizedEvent(width = 0.0, height = 0.0)

/** `Home`: the entry Resized, subscribed to resize. */
@Composable
fun HomeResizedEntry() {
    val navigation = LocalNavigation.current
    val handler: suspend (HomeResizedEvent) -> Unit = { event ->
        var state by ScreenStates.Home.entryState(
            ktJson.decodeFromJsonElement<Home.State>(
                integralJson(
                    "{\"userId\":\"\",\"query\":\"\",\"items\":[],\"category\":\"all\",\"notify\":false,\"volume\":50,\"showDialog\":false,\"showSnack\":false,\"showSheet\":false,\"draft\":{\"total\":0,\"counts\":[1,2]}}",
                ),
            ),
        )
        var error: DslErrorView<Any?>? = null
        try {
            state = state.copy(showSheet = (event.width < 600L))
        } catch (x15: Throwable) {
            if (x15 is kotlinx.coroutines.CancellationException) {
                throw x15
            }
            if (error == null) {
                error = catchError(x15, "Home: entry Resized", "assign showSheet")
            }
        }
    }
    val latest = rememberUpdatedState(handler)
    val x16 = LocalDensity.current
    val x17 = LocalWindowInfo.current.containerSize
    val x18 = rememberUpdatedState(x17)
    LaunchedEffect(Unit) {
        snapshotFlow { x18.value }.drop(1).collect { x19 ->
            enqueueEvent(navigation.scope) {
                latest.value(
                    HomeResizedEvent(
                        width = with(x16) { x19.width.toDp().value.toDouble() },
                        height = with(x16) { x19.height.toDp().value.toDouble() },
                    ),
                )
            }
        }
    }
}

/**
 * 
 *
...
            } catch (x20: Throwable) {
                if (x20 is kotlinx.coroutines.CancellationException) {
                    throw x20
...
                    error = catchError(x20, "Home: entry PermissionAnswered", "route 0 when")
...
            } catch (x21: Throwable) {
                if (x21 is kotlinx.coroutines.CancellationException) {
                    throw x21
...
                    error = catchError(x21, "Home: entry PermissionAnswered", "route 0")
...
    val x22 = LocalPermissions.current
    LaunchedEffect(x22) {
        x22.results.collect { x23 ->
...
                            it.value == x23.permission
...
                            it.value == x23.status
...
        } catch (x24: Throwable) {
            if (x24 is kotlinx.coroutines.CancellationException) {
                throw x24
...
                error = catchError(x24, "Product: entry ProductLink", "route 0")
...
    var x25 by rememberSaveable { mutableStateOf(false) }
...
        val x26 = entry.arguments?.let { x27 ->
            BundleCompat.getParcelable(x27, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x25 && x26 != null) {
            x25 = true
            val x28 = buildMap<String, Any?> {
...
            val x29 = buildMap<String, Any?> {
                x26.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x26.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x28))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x29))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
    HomeResizedEntry()
```
Imports: import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.platform.LocalDensity; import androidx.compose.ui.platform.LocalWindowInfo; import kotlinx.coroutines.flow.drop; import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.core.os.BundleCompat; import androidx.navigation.NavController; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Home; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Product; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable
Runtime helpers: snapshotFlow
##### screen.entry.android (Home.PermissionAnswered (dsl-screen-kit-android))
DSL:
```
entry:
  - name: PermissionAnswered
    source:
      kind: android
      event: permissionResult
    routes:
      - when: ${event.status == "denied"}
        target:
          kind: screen
          screen: '#/Settings'
          input: ${void}
          presentation: '"push"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Settings
...
 * @param permission The requested permission
 * @param status Outcome of the request
 */
@Serializable

data class HomePermissionAnsweredEvent (

    /* The requested permission */
    @SerialName(value = "permission")
    val permission: Permission,

    /* Outcome of the request */
    @SerialName(value = "status")
    val status: Status

) {

    fun toJson(): String = ktJson.encodeToString(this)

    companion object {
        fun fromJson(text: String): HomePermissionAnsweredEvent =
            ktJson.decodeFromJsonElement(integralJson(text))
    }

    /**
     * 
     *
     * Values: CAMERA, MICROPHONE, PHOTOS, PHOTOS_ADD_ONLY, LOCATION, LOCATION_ALWAYS,
     * CONTACTS, CALENDAR, REMINDERS, NOTIFICATIONS, BLUETOOTH, TRACKING, BIOMETRICS,
     * SPEECH, MOTION, HEALTH, LOCAL_NETWORK, MEDIA_LIBRARY, ACTIVITY_RECOGNITION,
     * NEARBY_WIFI
     */
    @Serializable
    enum class Permission(val value: kotlin.String) {
        @SerialName(value = "camera") CAMERA("camera"),
        @SerialName(value = "microphone") MICROPHONE("microphone"),
        @SerialName(value = "photos") PHOTOS("photos"),
        @SerialName(value = "photosAddOnly") PHOTOS_ADD_ONLY("photosAddOnly"),
        @SerialName(value = "location") LOCATION("location"),
        @SerialName(value = "locationAlways") LOCATION_ALWAYS("locationAlways"),
        @SerialName(value = "contacts") CONTACTS("contacts"),
        @SerialName(value = "calendar") CALENDAR("calendar"),
        @SerialName(value = "reminders") REMINDERS("reminders"),
        @SerialName(value = "notifications") NOTIFICATIONS("notifications"),
        @SerialName(value = "bluetooth") BLUETOOTH("bluetooth"),
        @SerialName(value = "tracking") TRACKING("tracking"),
        @SerialName(value = "biometrics") BIOMETRICS("biometrics"),
        @SerialName(value = "speech") SPEECH("speech"),
        @SerialName(value = "motion") MOTION("motion"),
        @SerialName(value = "health") HEALTH("health"),
        @SerialName(value = "localNetwork") LOCAL_NETWORK("localNetwork"),
        @SerialName(value = "mediaLibrary") MEDIA_LIBRARY("mediaLibrary"),
        @SerialName(value = "activityRecognition") ACTIVITY_RECOGNITION("activityRecognition"),
        @SerialName(value = "nearbyWifi") NEARBY_WIFI("nearbyWifi");
    }

    /**
     * 
     *
     * Values: GRANTED, DENIED, LIMITED, RESTRICTED, UNAVAILABLE
     */
    @Serializable
    enum class Status(val value: kotlin.String) {
        @SerialName(value = "granted") GRANTED("granted"),
        @SerialName(value = "denied") DENIED("denied"),
        @SerialName(value = "limited") LIMITED("limited"),
        @SerialName(value = "restricted") RESTRICTED("restricted"),
        @SerialName(value = "unavailable") UNAVAILABLE("unavailable");
    }

}

/**
 * The zero value of HomePermissionAnsweredEvent: every required field at the zero of its
 * own type, every optional field absent.
 */
internal fun zeroHomePermissionAnsweredEvent(): HomePermissionAnsweredEvent =
    HomePermissionAnsweredEvent(
    permission = HomePermissionAnsweredEvent.Permission.CAMERA,
    status = HomePermissionAnsweredEvent.Status.GRANTED,
)

/** `Home`: the entry PermissionAnswered, subscribed to permissionResult. */
@Composable
fun HomePermissionAnsweredEntry() {
    val navigation = LocalNavigation.current
    val navigationOwner = LocalNavigationOwner.current
    val handler: suspend (HomePermissionAnsweredEvent) -> Unit = { event ->
        var error: DslErrorView<Any?>? = null
        when {
            try {
                (event.status.value == "denied")
            } catch (x20: Throwable) {
                if (x20 is kotlinx.coroutines.CancellationException) {
                    throw x20
                }
                if (error == null) {
                    error = catchError(x20, "Home: entry PermissionAnswered", "route 0 when")
                }
                false
            } -> try {
                navigation.open(NavigationTarget(
                    screen = "Settings",
                    input = Settings.Input(),
                    callbacks = Settings.Callbacks(),
                    presentation = "push",
                    transition = NavigationTransition(
                        kind = "platformDefault",
                        duration = 300,
                        curve = "easeInAndOut",
                    ),
                ), navigationOwner)
            } catch (x21: Throwable) {
                if (x21 is kotlinx.coroutines.CancellationException) {
                    throw x21
                }
                if (error == null) {
                    error = catchError(x21, "Home: entry PermissionAnswered", "route 0")
                }
            }
        }
    }
    val latest = rememberUpdatedState(handler)
    val x22 = LocalPermissions.current
    LaunchedEffect(x22) {
        x22.results.collect { x23 ->
            enqueueEvent(navigation.scope) {
                latest.value(
                    HomePermissionAnsweredEvent(
                        permission = HomePermissionAnsweredEvent.Permission.values().first {
                            it.value == x23.permission
                        },
                        status = HomePermissionAnsweredEvent.Status.values().first {
                            it.value == x23.status
                        },
                    ),
                )
            }
        }
    }
}

/**
 * 
 *
...
        } catch (x24: Throwable) {
            if (x24 is kotlinx.coroutines.CancellationException) {
                throw x24
...
                error = catchError(x24, "Product: entry ProductLink", "route 0")
...
    var x25 by rememberSaveable { mutableStateOf(false) }
...
        val x26 = entry.arguments?.let { x27 ->
            BundleCompat.getParcelable(x27, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x25 && x26 != null) {
            x25 = true
            val x28 = buildMap<String, Any?> {
...
            val x29 = buildMap<String, Any?> {
                x26.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x26.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x28))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x29))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
    HomePermissionAnsweredEntry()
```
Imports: import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Settings; import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.core.os.BundleCompat; import androidx.navigation.NavController; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Home; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Product; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable
##### screen.entry.android (Home.OnDisappear (dsl-screen-kit-android))
DSL:
```
entry:
  - name: OnDisappear
    source:
      kind: android
      event: disappear
    logic:
      call: dsl-screen-kit-android-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
/** `Home`: the entry OnDisappear, subscribed to disappear. */
@Composable
fun HomeOnDisappearEntry() {
    val cartStore = LocalCartStore.current
    val navigation = LocalNavigation.current
    val navigationOwner = LocalNavigationOwner.current
    val handler: suspend () -> Unit = {
        var state by ScreenStates.Home.entryState(
            ktJson.decodeFromJsonElement<Home.State>(
                integralJson(
                    "{\"userId\":\"\",\"query\":\"\",\"items\":[],\"category\":\"all\",\"notify\":false,\"volume\":50,\"showDialog\":false,\"showSnack\":false,\"showSheet\":false,\"draft\":{\"total\":0,\"counts\":[1,2]}}",
                ),
            ),
        )
        var error: DslErrorView<Any?>? = null
        val result = try {
            val x26 = ktJson
                .decodeFromJsonElement<com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.LoadHome.Input>(
                    integralJson(jsonElementOfAny(mapOf<String, Any?>("userId" to state.userId))),
                )
            com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend
                .frontend
                    .LoadHome(
                x26,
                com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend
                    .frontend.LoadHome
                        .Callbacks(
                    setItems = { _ -> },
                    setCart = { value ->
                        cartStore.set(
                            ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(value))),
                        )
                    },
                ),
            )
        } catch (x27: Throwable) {
            if (x27 is kotlinx.coroutines.CancellationException) {
                throw x27
            }
            if (error == null) {
                error = catchError(x27, "Home: entry OnDisappear", "logic")
            }
            com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.LoadHome.zeroOutput()
        }
        when {
            try {
                result.isGuest
            } catch (x24: Throwable) {
                if (x24 is kotlinx.coroutines.CancellationException) {
                    throw x24
                }
                if (error == null) {
                    error = catchError(x24, "Home: entry OnDisappear", "route 0 when")
                }
                false
            } -> try {
                navigation.open(NavigationTarget(
                    screen = "Login",
                    input = Login.Input(),
                    callbacks = Login.Callbacks(),
                    presentation = "replace",
                    transition = NavigationTransition(
                        kind = "fade",
                        duration = (300.0).toInt(),
                        curve = "easeInAndOut",
                    ),
                ), navigationOwner)
            } catch (x25: Throwable) {
                if (x25 is kotlinx.coroutines.CancellationException) {
                    throw x25
                }
                if (error == null) {
                    error = catchError(x25, "Home: entry OnDisappear", "route 0")
                }
            }
        }
    }
    val latest = rememberUpdatedState(handler)
    LifecycleEventEffect(Lifecycle.Event.ON_PAUSE) {
        enqueueEvent(navigation.scope) {
            latest.value()
        }
    }
}
...
        } catch (x28: Throwable) {
            if (x28 is kotlinx.coroutines.CancellationException) {
                throw x28
...
                error = catchError(x28, "Product: entry ProductLink", "route 0")
...
    var x29 by rememberSaveable { mutableStateOf(false) }
...
        val x30 = entry.arguments?.let { x31 ->
            BundleCompat.getParcelable(x31, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x29 && x30 != null) {
            x29 = true
            val x32 = buildMap<String, Any?> {
...
            val x33 = buildMap<String, Any?> {
                x30.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x30.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x32))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x33))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
    HomeOnDisappearEntry()
```
Imports: import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.core.os.BundleCompat; import androidx.lifecycle.Lifecycle; import androidx.lifecycle.compose.LifecycleEventEffect; import androidx.navigation.NavController; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Home; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Login; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Product; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.stores.LocalCartStore; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent
##### screen.entry.android (Home.OnResume (dsl-screen-kit-android))
DSL:
```
entry:
  - name: OnResume
    source:
      kind: android
      event: resume
    logic:
      call: dsl-screen-kit-android-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
import androidx.lifecycle.LifecycleEventObserver
import androidx.lifecycle.ProcessLifecycleOwner
...
/** `Home`: the entry OnResume, subscribed to resume. */
@Composable
fun HomeOnResumeEntry() {
    val cartStore = LocalCartStore.current
    val navigation = LocalNavigation.current
    val navigationOwner = LocalNavigationOwner.current
    val handler: suspend () -> Unit = {
        var state by ScreenStates.Home.entryState(
            ktJson.decodeFromJsonElement<Home.State>(
                integralJson(
                    "{\"userId\":\"\",\"query\":\"\",\"items\":[],\"category\":\"all\",\"notify\":false,\"volume\":50,\"showDialog\":false,\"showSnack\":false,\"showSheet\":false,\"draft\":{\"total\":0,\"counts\":[1,2]}}",
                ),
            ),
        )
        var error: DslErrorView<Any?>? = null
        val result = try {
            val x26 = ktJson
                .decodeFromJsonElement<com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.LoadHome.Input>(
                    integralJson(jsonElementOfAny(mapOf<String, Any?>("userId" to state.userId))),
                )
            com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend
                .frontend
                    .LoadHome(
                x26,
                com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend
                    .frontend.LoadHome
                        .Callbacks(
                    setItems = { _ -> },
                    setCart = { value ->
                        cartStore.set(
                            ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(value))),
                        )
                    },
                ),
            )
        } catch (x27: Throwable) {
            if (x27 is kotlinx.coroutines.CancellationException) {
                throw x27
            }
            if (error == null) {
                error = catchError(x27, "Home: entry OnResume", "logic")
            }
            com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.LoadHome.zeroOutput()
        }
        when {
            try {
                result.isGuest
            } catch (x24: Throwable) {
                if (x24 is kotlinx.coroutines.CancellationException) {
                    throw x24
                }
                if (error == null) {
                    error = catchError(x24, "Home: entry OnResume", "route 0 when")
                }
                false
            } -> try {
                navigation.open(NavigationTarget(
                    screen = "Login",
                    input = Login.Input(),
                    callbacks = Login.Callbacks(),
                    presentation = "replace",
                    transition = NavigationTransition(
                        kind = "fade",
                        duration = (300.0).toInt(),
                        curve = "easeInAndOut",
                    ),
                ), navigationOwner)
            } catch (x25: Throwable) {
                if (x25 is kotlinx.coroutines.CancellationException) {
                    throw x25
                }
                if (error == null) {
                    error = catchError(x25, "Home: entry OnResume", "route 0")
                }
            }
        }
    }
    val latest = rememberUpdatedState(handler)
    DisposableEffect(Unit) {
        val x28 = ProcessLifecycleOwner.get().lifecycle
        var x29 = false
        val x30 = LifecycleEventObserver { _, x31 ->
            if (x29 && x31 == Lifecycle.Event.ON_START) {
                enqueueEvent(navigation.scope) {
                    latest.value()
                }
            }
        }
        x28.addObserver(x30)
        x29 = true
        onDispose {
            x28.removeObserver(x30)
        }
    }
}
...
        } catch (x32: Throwable) {
            if (x32 is kotlinx.coroutines.CancellationException) {
                throw x32
...
                error = catchError(x32, "Product: entry ProductLink", "route 0")
...
    var x33 by rememberSaveable { mutableStateOf(false) }
...
        val x34 = entry.arguments?.let { x35 ->
            BundleCompat.getParcelable(x35, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x33 && x34 != null) {
            x33 = true
            val x36 = buildMap<String, Any?> {
...
            val x37 = buildMap<String, Any?> {
                x34.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x34.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x36))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x37))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
    HomeOnResumeEntry()
```
Imports: import androidx.lifecycle.LifecycleEventObserver; import androidx.lifecycle.ProcessLifecycleOwner; import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.DisposableEffect; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.core.os.BundleCompat; import androidx.lifecycle.Lifecycle; import androidx.navigation.NavController; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Home; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Login; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Product; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.stores.LocalCartStore; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent
##### screen.entry.android (Home.OnPause (dsl-screen-kit-android))
DSL:
```
entry:
  - name: OnPause
    source:
      kind: android
      event: pause
    logic:
      call: dsl-screen-kit-android-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
import androidx.lifecycle.LifecycleEventObserver
import androidx.lifecycle.ProcessLifecycleOwner
...
/** `Home`: the entry OnPause, subscribed to pause. */
@Composable
fun HomeOnPauseEntry() {
    val cartStore = LocalCartStore.current
    val navigation = LocalNavigation.current
    val navigationOwner = LocalNavigationOwner.current
    val handler: suspend () -> Unit = {
        var state by ScreenStates.Home.entryState(
            ktJson.decodeFromJsonElement<Home.State>(
                integralJson(
                    "{\"userId\":\"\",\"query\":\"\",\"items\":[],\"category\":\"all\",\"notify\":false,\"volume\":50,\"showDialog\":false,\"showSnack\":false,\"showSheet\":false,\"draft\":{\"total\":0,\"counts\":[1,2]}}",
                ),
            ),
        )
        var error: DslErrorView<Any?>? = null
        val result = try {
            val x26 = ktJson
                .decodeFromJsonElement<com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.LoadHome.Input>(
                    integralJson(jsonElementOfAny(mapOf<String, Any?>("userId" to state.userId))),
                )
            com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend
                .frontend
                    .LoadHome(
                x26,
                com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend
                    .frontend.LoadHome
                        .Callbacks(
                    setItems = { _ -> },
                    setCart = { value ->
                        cartStore.set(
                            ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(value))),
                        )
                    },
                ),
            )
        } catch (x27: Throwable) {
            if (x27 is kotlinx.coroutines.CancellationException) {
                throw x27
            }
            if (error == null) {
                error = catchError(x27, "Home: entry OnPause", "logic")
            }
            com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.LoadHome.zeroOutput()
        }
        when {
            try {
                result.isGuest
            } catch (x24: Throwable) {
                if (x24 is kotlinx.coroutines.CancellationException) {
                    throw x24
                }
                if (error == null) {
                    error = catchError(x24, "Home: entry OnPause", "route 0 when")
                }
                false
            } -> try {
                navigation.open(NavigationTarget(
                    screen = "Login",
                    input = Login.Input(),
                    callbacks = Login.Callbacks(),
                    presentation = "replace",
                    transition = NavigationTransition(
                        kind = "fade",
                        duration = (300.0).toInt(),
                        curve = "easeInAndOut",
                    ),
                ), navigationOwner)
            } catch (x25: Throwable) {
                if (x25 is kotlinx.coroutines.CancellationException) {
                    throw x25
                }
                if (error == null) {
                    error = catchError(x25, "Home: entry OnPause", "route 0")
                }
            }
        }
    }
    val latest = rememberUpdatedState(handler)
    DisposableEffect(Unit) {
        val x28 = ProcessLifecycleOwner.get().lifecycle
        var x29 = false
        val x30 = LifecycleEventObserver { _, x31 ->
            if (x29 && x31 == Lifecycle.Event.ON_STOP) {
                enqueueEvent(navigation.scope) {
                    latest.value()
                }
            }
        }
        x28.addObserver(x30)
        x29 = true
        onDispose {
            x28.removeObserver(x30)
        }
    }
}
...
        } catch (x32: Throwable) {
            if (x32 is kotlinx.coroutines.CancellationException) {
                throw x32
...
                error = catchError(x32, "Product: entry ProductLink", "route 0")
...
    var x33 by rememberSaveable { mutableStateOf(false) }
...
        val x34 = entry.arguments?.let { x35 ->
            BundleCompat.getParcelable(x35, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x33 && x34 != null) {
            x33 = true
            val x36 = buildMap<String, Any?> {
...
            val x37 = buildMap<String, Any?> {
                x34.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x34.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x36))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x37))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
    HomeOnPauseEntry()
```
Imports: import androidx.lifecycle.LifecycleEventObserver; import androidx.lifecycle.ProcessLifecycleOwner; import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.DisposableEffect; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.core.os.BundleCompat; import androidx.lifecycle.Lifecycle; import androidx.navigation.NavController; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Home; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Login; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Product; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.stores.LocalCartStore; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent
##### screen.entry.android (Home.OnBreakpointChange (dsl-screen-kit-android))
DSL:
```
entry:
  - name: OnBreakpointChange
    source:
      kind: android
      event: breakpointChange
    logic:
      call: dsl-screen-kit-android-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.theme.LocalThemeBand
...
/** `Home`: the entry OnBreakpointChange, subscribed to breakpointChange. */
@Composable
fun HomeOnBreakpointChangeEntry() {
    val cartStore = LocalCartStore.current
    val navigation = LocalNavigation.current
    val navigationOwner = LocalNavigationOwner.current
    val handler: suspend () -> Unit = {
        var state by ScreenStates.Home.entryState(
            ktJson.decodeFromJsonElement<Home.State>(
                integralJson(
                    "{\"userId\":\"\",\"query\":\"\",\"items\":[],\"category\":\"all\",\"notify\":false,\"volume\":50,\"showDialog\":false,\"showSnack\":false,\"showSheet\":false,\"draft\":{\"total\":0,\"counts\":[1,2]}}",
                ),
            ),
        )
        var error: DslErrorView<Any?>? = null
        val result = try {
            val x26 = ktJson
                .decodeFromJsonElement<com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.LoadHome.Input>(
                    integralJson(jsonElementOfAny(mapOf<String, Any?>("userId" to state.userId))),
                )
            com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend
                .frontend
                    .LoadHome(
                x26,
                com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend
                    .frontend.LoadHome
                        .Callbacks(
                    setItems = { _ -> },
                    setCart = { value ->
                        cartStore.set(
                            ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(value))),
                        )
                    },
                ),
            )
        } catch (x27: Throwable) {
            if (x27 is kotlinx.coroutines.CancellationException) {
                throw x27
            }
            if (error == null) {
                error = catchError(x27, "Home: entry OnBreakpointChange", "logic")
            }
            com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.LoadHome.zeroOutput()
        }
        when {
            try {
                result.isGuest
            } catch (x24: Throwable) {
                if (x24 is kotlinx.coroutines.CancellationException) {
                    throw x24
                }
                if (error == null) {
                    error = catchError(x24, "Home: entry OnBreakpointChange", "route 0 when")
                }
                false
            } -> try {
                navigation.open(NavigationTarget(
                    screen = "Login",
                    input = Login.Input(),
                    callbacks = Login.Callbacks(),
                    presentation = "replace",
                    transition = NavigationTransition(
                        kind = "fade",
                        duration = (300.0).toInt(),
                        curve = "easeInAndOut",
                    ),
                ), navigationOwner)
            } catch (x25: Throwable) {
                if (x25 is kotlinx.coroutines.CancellationException) {
                    throw x25
                }
                if (error == null) {
                    error = catchError(x25, "Home: entry OnBreakpointChange", "route 0")
                }
            }
        }
    }
    val latest = rememberUpdatedState(handler)
    val x28 = LocalThemeBand.current
    val x29 = rememberUpdatedState(x28)
    LaunchedEffect(Unit) {
        snapshotFlow { x29.value }.drop(1).collect { x30 ->
            enqueueEvent(navigation.scope) {
                latest.value()
            }
        }
    }
}
...
        } catch (x31: Throwable) {
            if (x31 is kotlinx.coroutines.CancellationException) {
                throw x31
...
                error = catchError(x31, "Product: entry ProductLink", "route 0")
...
    var x32 by rememberSaveable { mutableStateOf(false) }
...
        val x33 = entry.arguments?.let { x34 ->
            BundleCompat.getParcelable(x34, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x32 && x33 != null) {
            x32 = true
            val x35 = buildMap<String, Any?> {
...
            val x36 = buildMap<String, Any?> {
                x33.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x33.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x35))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x36))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
    HomeOnBreakpointChangeEntry()
```
Imports: import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.theme.LocalThemeBand; import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.compose.runtime.snapshotFlow; import androidx.core.os.BundleCompat; import androidx.navigation.NavController; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Home; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Login; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Product; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.stores.LocalCartStore; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent
##### screen.entry.android (Home.OnOrientationChange (dsl-screen-kit-android))
DSL:
```
entry:
  - name: OnOrientationChange
    source:
      kind: android
      event: orientationChange
    logic:
      call: dsl-screen-kit-android-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
import android.content.res.Configuration
...
import androidx.compose.ui.platform.LocalConfiguration
...
/** `Home`: the entry OnOrientationChange, subscribed to orientationChange. */
@Composable
fun HomeOnOrientationChangeEntry() {
    val cartStore = LocalCartStore.current
    val navigation = LocalNavigation.current
    val navigationOwner = LocalNavigationOwner.current
    val handler: suspend () -> Unit = {
        var state by ScreenStates.Home.entryState(
            ktJson.decodeFromJsonElement<Home.State>(
                integralJson(
                    "{\"userId\":\"\",\"query\":\"\",\"items\":[],\"category\":\"all\",\"notify\":false,\"volume\":50,\"showDialog\":false,\"showSnack\":false,\"showSheet\":false,\"draft\":{\"total\":0,\"counts\":[1,2]}}",
                ),
            ),
        )
        var error: DslErrorView<Any?>? = null
        val result = try {
            val x26 = ktJson
                .decodeFromJsonElement<com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.LoadHome.Input>(
                    integralJson(jsonElementOfAny(mapOf<String, Any?>("userId" to state.userId))),
                )
            com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend
                .frontend
                    .LoadHome(
                x26,
                com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend
                    .frontend.LoadHome
                        .Callbacks(
                    setItems = { _ -> },
                    setCart = { value ->
                        cartStore.set(
                            ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(value))),
                        )
                    },
                ),
            )
        } catch (x27: Throwable) {
            if (x27 is kotlinx.coroutines.CancellationException) {
                throw x27
            }
            if (error == null) {
                error = catchError(x27, "Home: entry OnOrientationChange", "logic")
            }
            com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.LoadHome.zeroOutput()
        }
        when {
            try {
                result.isGuest
            } catch (x24: Throwable) {
                if (x24 is kotlinx.coroutines.CancellationException) {
                    throw x24
                }
                if (error == null) {
                    error = catchError(x24, "Home: entry OnOrientationChange", "route 0 when")
                }
                false
            } -> try {
                navigation.open(NavigationTarget(
                    screen = "Login",
                    input = Login.Input(),
                    callbacks = Login.Callbacks(),
                    presentation = "replace",
                    transition = NavigationTransition(
                        kind = "fade",
                        duration = (300.0).toInt(),
                        curve = "easeInAndOut",
                    ),
                ), navigationOwner)
            } catch (x25: Throwable) {
                if (x25 is kotlinx.coroutines.CancellationException) {
                    throw x25
                }
                if (error == null) {
                    error = catchError(x25, "Home: entry OnOrientationChange", "route 0")
                }
            }
        }
    }
    val latest = rememberUpdatedState(handler)
    val x28 = LocalConfiguration.current.orientation
    val x29 = rememberUpdatedState(x28)
    LaunchedEffect(Unit) {
        snapshotFlow { x29.value }.drop(1).collect { x30 ->
            enqueueEvent(navigation.scope) {
                latest.value()
            }
        }
    }
}
...
        } catch (x31: Throwable) {
            if (x31 is kotlinx.coroutines.CancellationException) {
                throw x31
...
                error = catchError(x31, "Product: entry ProductLink", "route 0")
...
    var x32 by rememberSaveable { mutableStateOf(false) }
...
        val x33 = entry.arguments?.let { x34 ->
            BundleCompat.getParcelable(x34, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x32 && x33 != null) {
            x32 = true
            val x35 = buildMap<String, Any?> {
...
            val x36 = buildMap<String, Any?> {
                x33.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x33.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x35))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x36))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
    HomeOnOrientationChangeEntry()
```
Imports: import android.content.res.Configuration; import androidx.compose.ui.platform.LocalConfiguration; import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.compose.runtime.snapshotFlow; import androidx.core.os.BundleCompat; import androidx.navigation.NavController; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Home; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Login; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Product; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.stores.LocalCartStore; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent
##### screen.entry.android (Home.OnThemeChange (dsl-screen-kit-android))
DSL:
```
entry:
  - name: OnThemeChange
    source:
      kind: android
      event: themeChange
    logic:
      call: dsl-screen-kit-android-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.theme.LocalThemeMode
...
/** `Home`: the entry OnThemeChange, subscribed to themeChange. */
@Composable
fun HomeOnThemeChangeEntry() {
    val cartStore = LocalCartStore.current
    val navigation = LocalNavigation.current
    val navigationOwner = LocalNavigationOwner.current
    val handler: suspend () -> Unit = {
        var state by ScreenStates.Home.entryState(
            ktJson.decodeFromJsonElement<Home.State>(
                integralJson(
                    "{\"userId\":\"\",\"query\":\"\",\"items\":[],\"category\":\"all\",\"notify\":false,\"volume\":50,\"showDialog\":false,\"showSnack\":false,\"showSheet\":false,\"draft\":{\"total\":0,\"counts\":[1,2]}}",
                ),
            ),
        )
        var error: DslErrorView<Any?>? = null
        val result = try {
            val x26 = ktJson
                .decodeFromJsonElement<com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.LoadHome.Input>(
                    integralJson(jsonElementOfAny(mapOf<String, Any?>("userId" to state.userId))),
                )
            com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend
                .frontend
                    .LoadHome(
                x26,
                com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend
                    .frontend.LoadHome
                        .Callbacks(
                    setItems = { _ -> },
                    setCart = { value ->
                        cartStore.set(
                            ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(value))),
                        )
                    },
                ),
            )
        } catch (x27: Throwable) {
            if (x27 is kotlinx.coroutines.CancellationException) {
                throw x27
            }
            if (error == null) {
                error = catchError(x27, "Home: entry OnThemeChange", "logic")
            }
            com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.LoadHome.zeroOutput()
        }
        when {
            try {
                result.isGuest
            } catch (x24: Throwable) {
                if (x24 is kotlinx.coroutines.CancellationException) {
                    throw x24
                }
                if (error == null) {
                    error = catchError(x24, "Home: entry OnThemeChange", "route 0 when")
                }
                false
            } -> try {
                navigation.open(NavigationTarget(
                    screen = "Login",
                    input = Login.Input(),
                    callbacks = Login.Callbacks(),
                    presentation = "replace",
                    transition = NavigationTransition(
                        kind = "fade",
                        duration = (300.0).toInt(),
                        curve = "easeInAndOut",
                    ),
                ), navigationOwner)
            } catch (x25: Throwable) {
                if (x25 is kotlinx.coroutines.CancellationException) {
                    throw x25
                }
                if (error == null) {
                    error = catchError(x25, "Home: entry OnThemeChange", "route 0")
                }
            }
        }
    }
    val latest = rememberUpdatedState(handler)
    val x28 = LocalThemeMode.current.mode
    val x29 = rememberUpdatedState(x28)
    LaunchedEffect(Unit) {
        snapshotFlow { x29.value }.drop(1).collect { x30 ->
            enqueueEvent(navigation.scope) {
                latest.value()
            }
        }
    }
}
...
        } catch (x31: Throwable) {
            if (x31 is kotlinx.coroutines.CancellationException) {
                throw x31
...
                error = catchError(x31, "Product: entry ProductLink", "route 0")
...
    var x32 by rememberSaveable { mutableStateOf(false) }
...
        val x33 = entry.arguments?.let { x34 ->
            BundleCompat.getParcelable(x34, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x32 && x33 != null) {
            x32 = true
            val x35 = buildMap<String, Any?> {
...
            val x36 = buildMap<String, Any?> {
                x33.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x33.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x35))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x36))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
    HomeOnThemeChangeEntry()
```
Imports: import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.theme.LocalThemeMode; import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.compose.runtime.snapshotFlow; import androidx.core.os.BundleCompat; import androidx.navigation.NavController; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Home; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Login; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Product; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.stores.LocalCartStore; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent
##### screen.entry.android (Home.OnLocaleChange (dsl-screen-kit-android))
DSL:
```
entry:
  - name: OnLocaleChange
    source:
      kind: android
      event: localeChange
    logic:
      call: dsl-screen-kit-android-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
import androidx.compose.ui.platform.LocalConfiguration
...
/** `Home`: the entry OnLocaleChange, subscribed to localeChange. */
@Composable
fun HomeOnLocaleChangeEntry() {
    val cartStore = LocalCartStore.current
    val navigation = LocalNavigation.current
    val navigationOwner = LocalNavigationOwner.current
    val handler: suspend () -> Unit = {
        var state by ScreenStates.Home.entryState(
            ktJson.decodeFromJsonElement<Home.State>(
                integralJson(
                    "{\"userId\":\"\",\"query\":\"\",\"items\":[],\"category\":\"all\",\"notify\":false,\"volume\":50,\"showDialog\":false,\"showSnack\":false,\"showSheet\":false,\"draft\":{\"total\":0,\"counts\":[1,2]}}",
                ),
            ),
        )
        var error: DslErrorView<Any?>? = null
        val result = try {
            val x26 = ktJson
                .decodeFromJsonElement<com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.LoadHome.Input>(
                    integralJson(jsonElementOfAny(mapOf<String, Any?>("userId" to state.userId))),
                )
            com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend
                .frontend
                    .LoadHome(
                x26,
                com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend
                    .frontend.LoadHome
                        .Callbacks(
                    setItems = { _ -> },
                    setCart = { value ->
                        cartStore.set(
                            ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(value))),
                        )
                    },
                ),
            )
        } catch (x27: Throwable) {
            if (x27 is kotlinx.coroutines.CancellationException) {
                throw x27
            }
            if (error == null) {
                error = catchError(x27, "Home: entry OnLocaleChange", "logic")
            }
            com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.LoadHome.zeroOutput()
        }
        when {
            try {
                result.isGuest
            } catch (x24: Throwable) {
                if (x24 is kotlinx.coroutines.CancellationException) {
                    throw x24
                }
                if (error == null) {
                    error = catchError(x24, "Home: entry OnLocaleChange", "route 0 when")
                }
                false
            } -> try {
                navigation.open(NavigationTarget(
                    screen = "Login",
                    input = Login.Input(),
                    callbacks = Login.Callbacks(),
                    presentation = "replace",
                    transition = NavigationTransition(
                        kind = "fade",
                        duration = (300.0).toInt(),
                        curve = "easeInAndOut",
                    ),
                ), navigationOwner)
            } catch (x25: Throwable) {
                if (x25 is kotlinx.coroutines.CancellationException) {
                    throw x25
                }
                if (error == null) {
                    error = catchError(x25, "Home: entry OnLocaleChange", "route 0")
                }
            }
        }
    }
    val latest = rememberUpdatedState(handler)
    val x28 = LocalConfiguration.current.locales[0].toLanguageTag()
    val x29 = rememberUpdatedState(x28)
    LaunchedEffect(Unit) {
        snapshotFlow { x29.value }.drop(1).collect { x30 ->
            enqueueEvent(navigation.scope) {
                latest.value()
            }
        }
    }
}
...
        } catch (x31: Throwable) {
            if (x31 is kotlinx.coroutines.CancellationException) {
                throw x31
...
                error = catchError(x31, "Product: entry ProductLink", "route 0")
...
    var x32 by rememberSaveable { mutableStateOf(false) }
...
        val x33 = entry.arguments?.let { x34 ->
            BundleCompat.getParcelable(x34, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x32 && x33 != null) {
            x32 = true
            val x35 = buildMap<String, Any?> {
...
            val x36 = buildMap<String, Any?> {
                x33.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x33.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x35))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x36))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
    HomeOnLocaleChangeEntry()
```
Imports: import androidx.compose.ui.platform.LocalConfiguration; import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.compose.runtime.snapshotFlow; import androidx.core.os.BundleCompat; import androidx.navigation.NavController; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Home; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Login; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Product; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.stores.LocalCartStore; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent
##### screen.entry.android (Home.OnFontScaleChange (dsl-screen-kit-android))
DSL:
```
entry:
  - name: OnFontScaleChange
    source:
      kind: android
      event: fontScaleChange
    logic:
      call: dsl-screen-kit-android-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
/** `Home`: the entry OnFontScaleChange, subscribed to fontScaleChange. */
@Composable
fun HomeOnFontScaleChangeEntry() {
    val cartStore = LocalCartStore.current
    val navigation = LocalNavigation.current
    val navigationOwner = LocalNavigationOwner.current
    val handler: suspend () -> Unit = {
        var state by ScreenStates.Home.entryState(
            ktJson.decodeFromJsonElement<Home.State>(
                integralJson(
                    "{\"userId\":\"\",\"query\":\"\",\"items\":[],\"category\":\"all\",\"notify\":false,\"volume\":50,\"showDialog\":false,\"showSnack\":false,\"showSheet\":false,\"draft\":{\"total\":0,\"counts\":[1,2]}}",
                ),
            ),
        )
        var error: DslErrorView<Any?>? = null
        val result = try {
            val x26 = ktJson
                .decodeFromJsonElement<com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.LoadHome.Input>(
                    integralJson(jsonElementOfAny(mapOf<String, Any?>("userId" to state.userId))),
                )
            com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend
                .frontend
                    .LoadHome(
                x26,
                com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend
                    .frontend.LoadHome
                        .Callbacks(
                    setItems = { _ -> },
                    setCart = { value ->
                        cartStore.set(
                            ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(value))),
                        )
                    },
                ),
            )
        } catch (x27: Throwable) {
            if (x27 is kotlinx.coroutines.CancellationException) {
                throw x27
            }
            if (error == null) {
                error = catchError(x27, "Home: entry OnFontScaleChange", "logic")
            }
            com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.LoadHome.zeroOutput()
        }
        when {
            try {
                result.isGuest
            } catch (x24: Throwable) {
                if (x24 is kotlinx.coroutines.CancellationException) {
                    throw x24
                }
                if (error == null) {
                    error = catchError(x24, "Home: entry OnFontScaleChange", "route 0 when")
                }
                false
            } -> try {
                navigation.open(NavigationTarget(
                    screen = "Login",
                    input = Login.Input(),
                    callbacks = Login.Callbacks(),
                    presentation = "replace",
                    transition = NavigationTransition(
                        kind = "fade",
                        duration = (300.0).toInt(),
                        curve = "easeInAndOut",
                    ),
                ), navigationOwner)
            } catch (x25: Throwable) {
                if (x25 is kotlinx.coroutines.CancellationException) {
                    throw x25
                }
                if (error == null) {
                    error = catchError(x25, "Home: entry OnFontScaleChange", "route 0")
                }
            }
        }
    }
    val latest = rememberUpdatedState(handler)
    val x28 = LocalDensity.current.fontScale
    val x29 = rememberUpdatedState(x28)
    LaunchedEffect(Unit) {
        snapshotFlow { x29.value }.drop(1).collect { x30 ->
            enqueueEvent(navigation.scope) {
                latest.value()
            }
        }
    }
}
...
        } catch (x31: Throwable) {
            if (x31 is kotlinx.coroutines.CancellationException) {
                throw x31
...
                error = catchError(x31, "Product: entry ProductLink", "route 0")
...
    var x32 by rememberSaveable { mutableStateOf(false) }
...
        val x33 = entry.arguments?.let { x34 ->
            BundleCompat.getParcelable(x34, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x32 && x33 != null) {
            x32 = true
            val x35 = buildMap<String, Any?> {
...
            val x36 = buildMap<String, Any?> {
                x33.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x33.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x35))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x36))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
    HomeOnFontScaleChangeEntry()
```
Imports: import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.compose.runtime.snapshotFlow; import androidx.compose.ui.platform.LocalDensity; import androidx.core.os.BundleCompat; import androidx.navigation.NavController; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Home; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Login; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Product; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.stores.LocalCartStore; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent
##### screen.entry.android (Home.OnOnline (dsl-screen-kit-android))
DSL:
```
entry:
  - name: OnOnline
    source:
      kind: android
      event: online
    logic:
      call: dsl-screen-kit-android-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
import android.net.ConnectivityManager
import android.net.Network
...
import androidx.compose.ui.platform.LocalContext
...
/** `Home`: the entry OnOnline, subscribed to online. */
@Composable
fun HomeOnOnlineEntry() {
    val cartStore = LocalCartStore.current
    val navigation = LocalNavigation.current
    val navigationOwner = LocalNavigationOwner.current
    val handler: suspend () -> Unit = {
        var state by ScreenStates.Home.entryState(
            ktJson.decodeFromJsonElement<Home.State>(
                integralJson(
                    "{\"userId\":\"\",\"query\":\"\",\"items\":[],\"category\":\"all\",\"notify\":false,\"volume\":50,\"showDialog\":false,\"showSnack\":false,\"showSheet\":false,\"draft\":{\"total\":0,\"counts\":[1,2]}}",
                ),
            ),
        )
        var error: DslErrorView<Any?>? = null
        val result = try {
            val x26 = ktJson
                .decodeFromJsonElement<com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.LoadHome.Input>(
                    integralJson(jsonElementOfAny(mapOf<String, Any?>("userId" to state.userId))),
                )
            com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend
                .frontend
                    .LoadHome(
                x26,
                com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend
                    .frontend.LoadHome
                        .Callbacks(
                    setItems = { _ -> },
                    setCart = { value ->
                        cartStore.set(
                            ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(value))),
                        )
                    },
                ),
            )
        } catch (x27: Throwable) {
            if (x27 is kotlinx.coroutines.CancellationException) {
                throw x27
            }
            if (error == null) {
                error = catchError(x27, "Home: entry OnOnline", "logic")
            }
            com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.LoadHome.zeroOutput()
        }
        when {
            try {
                result.isGuest
            } catch (x24: Throwable) {
                if (x24 is kotlinx.coroutines.CancellationException) {
                    throw x24
                }
                if (error == null) {
                    error = catchError(x24, "Home: entry OnOnline", "route 0 when")
                }
                false
            } -> try {
                navigation.open(NavigationTarget(
                    screen = "Login",
                    input = Login.Input(),
                    callbacks = Login.Callbacks(),
                    presentation = "replace",
                    transition = NavigationTransition(
                        kind = "fade",
                        duration = (300.0).toInt(),
                        curve = "easeInAndOut",
                    ),
                ), navigationOwner)
            } catch (x25: Throwable) {
                if (x25 is kotlinx.coroutines.CancellationException) {
                    throw x25
                }
                if (error == null) {
                    error = catchError(x25, "Home: entry OnOnline", "route 0")
                }
            }
        }
    }
    val latest = rememberUpdatedState(handler)
    val x28 = LocalContext.current
    DisposableEffect(x28) {
        val x29 = x28.getSystemService(ConnectivityManager::class.java)
        val x30 = object : ConnectivityManager.NetworkCallback() {
            private var online = x29.activeNetwork != null

            override fun onAvailable(network: Network) {
                if (!online) {
                    online = true
                    enqueueEvent(navigation.scope) {
                        latest.value()
                    }
                }
            }

            override fun onLost(network: Network) {
                if (x29.activeNetwork == null) {
                    online = false
                }
            }
        }
        x29.registerDefaultNetworkCallback(x30)
        onDispose {
            x29.unregisterNetworkCallback(x30)
        }
    }
}
...
        } catch (x31: Throwable) {
            if (x31 is kotlinx.coroutines.CancellationException) {
                throw x31
...
                error = catchError(x31, "Product: entry ProductLink", "route 0")
...
    var x32 by rememberSaveable { mutableStateOf(false) }
...
        val x33 = entry.arguments?.let { x34 ->
            BundleCompat.getParcelable(x34, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x32 && x33 != null) {
            x32 = true
            val x35 = buildMap<String, Any?> {
...
            val x36 = buildMap<String, Any?> {
                x33.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x33.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x35))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x36))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
    HomeOnOnlineEntry()
```
Imports: import android.net.ConnectivityManager; import android.net.Network; import androidx.compose.ui.platform.LocalContext; import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.DisposableEffect; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.core.os.BundleCompat; import androidx.navigation.NavController; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Home; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Login; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Product; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.stores.LocalCartStore; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent
##### screen.entry.android (Home.OnOffline (dsl-screen-kit-android))
DSL:
```
entry:
  - name: OnOffline
    source:
      kind: android
      event: offline
    logic:
      call: dsl-screen-kit-android-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
import android.net.ConnectivityManager
import android.net.Network
...
import androidx.compose.ui.platform.LocalContext
...
/** `Home`: the entry OnOffline, subscribed to offline. */
@Composable
fun HomeOnOfflineEntry() {
    val cartStore = LocalCartStore.current
    val navigation = LocalNavigation.current
    val navigationOwner = LocalNavigationOwner.current
    val handler: suspend () -> Unit = {
        var state by ScreenStates.Home.entryState(
            ktJson.decodeFromJsonElement<Home.State>(
                integralJson(
                    "{\"userId\":\"\",\"query\":\"\",\"items\":[],\"category\":\"all\",\"notify\":false,\"volume\":50,\"showDialog\":false,\"showSnack\":false,\"showSheet\":false,\"draft\":{\"total\":0,\"counts\":[1,2]}}",
                ),
            ),
        )
        var error: DslErrorView<Any?>? = null
        val result = try {
            val x26 = ktJson
                .decodeFromJsonElement<com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.LoadHome.Input>(
                    integralJson(jsonElementOfAny(mapOf<String, Any?>("userId" to state.userId))),
                )
            com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend
                .frontend
                    .LoadHome(
                x26,
                com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend
                    .frontend.LoadHome
                        .Callbacks(
                    setItems = { _ -> },
                    setCart = { value ->
                        cartStore.set(
                            ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(value))),
                        )
                    },
                ),
            )
        } catch (x27: Throwable) {
            if (x27 is kotlinx.coroutines.CancellationException) {
                throw x27
            }
            if (error == null) {
                error = catchError(x27, "Home: entry OnOffline", "logic")
            }
            com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.LoadHome.zeroOutput()
        }
        when {
            try {
                result.isGuest
            } catch (x24: Throwable) {
                if (x24 is kotlinx.coroutines.CancellationException) {
                    throw x24
                }
                if (error == null) {
                    error = catchError(x24, "Home: entry OnOffline", "route 0 when")
                }
                false
            } -> try {
                navigation.open(NavigationTarget(
                    screen = "Login",
                    input = Login.Input(),
                    callbacks = Login.Callbacks(),
                    presentation = "replace",
                    transition = NavigationTransition(
                        kind = "fade",
                        duration = (300.0).toInt(),
                        curve = "easeInAndOut",
                    ),
                ), navigationOwner)
            } catch (x25: Throwable) {
                if (x25 is kotlinx.coroutines.CancellationException) {
                    throw x25
                }
                if (error == null) {
                    error = catchError(x25, "Home: entry OnOffline", "route 0")
                }
            }
        }
    }
    val latest = rememberUpdatedState(handler)
    val x28 = LocalContext.current
    DisposableEffect(x28) {
        val x29 = x28.getSystemService(ConnectivityManager::class.java)
        val x30 = object : ConnectivityManager.NetworkCallback() {
            private var online = x29.activeNetwork != null

            override fun onAvailable(network: Network) {
                if (!online) {
                    online = true
                }
            }

            override fun onLost(network: Network) {
                if (x29.activeNetwork == null) {
                    online = false
                    enqueueEvent(navigation.scope) {
                        latest.value()
                    }
                }
            }
        }
        x29.registerDefaultNetworkCallback(x30)
        onDispose {
            x29.unregisterNetworkCallback(x30)
        }
    }
}
...
        } catch (x31: Throwable) {
            if (x31 is kotlinx.coroutines.CancellationException) {
                throw x31
...
                error = catchError(x31, "Product: entry ProductLink", "route 0")
...
    var x32 by rememberSaveable { mutableStateOf(false) }
...
        val x33 = entry.arguments?.let { x34 ->
            BundleCompat.getParcelable(x34, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x32 && x33 != null) {
            x32 = true
            val x35 = buildMap<String, Any?> {
...
            val x36 = buildMap<String, Any?> {
                x33.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x33.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x35))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x36))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
    HomeOnOfflineEntry()
```
Imports: import android.net.ConnectivityManager; import android.net.Network; import androidx.compose.ui.platform.LocalContext; import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.DisposableEffect; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.core.os.BundleCompat; import androidx.navigation.NavController; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Home; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Login; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Product; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.stores.LocalCartStore; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent
##### screen.entry.android (Home.OnKeyboardShow (dsl-screen-kit-android))
DSL:
```
entry:
  - name: OnKeyboardShow
    source:
      kind: android
      event: keyboardShow
    logic:
      call: dsl-screen-kit-android-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
import android.view.ViewTreeObserver
...
import androidx.compose.ui.platform.LocalView
...
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
...
/** `Home`: the entry OnKeyboardShow, subscribed to keyboardShow. */
@Composable
fun HomeOnKeyboardShowEntry() {
    val cartStore = LocalCartStore.current
    val navigation = LocalNavigation.current
    val navigationOwner = LocalNavigationOwner.current
    val handler: suspend () -> Unit = {
        var state by ScreenStates.Home.entryState(
            ktJson.decodeFromJsonElement<Home.State>(
                integralJson(
                    "{\"userId\":\"\",\"query\":\"\",\"items\":[],\"category\":\"all\",\"notify\":false,\"volume\":50,\"showDialog\":false,\"showSnack\":false,\"showSheet\":false,\"draft\":{\"total\":0,\"counts\":[1,2]}}",
                ),
            ),
        )
        var error: DslErrorView<Any?>? = null
        val result = try {
            val x26 = ktJson
                .decodeFromJsonElement<com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.LoadHome.Input>(
                    integralJson(jsonElementOfAny(mapOf<String, Any?>("userId" to state.userId))),
                )
            com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend
                .frontend
                    .LoadHome(
                x26,
                com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend
                    .frontend.LoadHome
                        .Callbacks(
                    setItems = { _ -> },
                    setCart = { value ->
                        cartStore.set(
                            ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(value))),
                        )
                    },
                ),
            )
        } catch (x27: Throwable) {
            if (x27 is kotlinx.coroutines.CancellationException) {
                throw x27
            }
            if (error == null) {
                error = catchError(x27, "Home: entry OnKeyboardShow", "logic")
            }
            com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.LoadHome.zeroOutput()
        }
        when {
            try {
                result.isGuest
            } catch (x24: Throwable) {
                if (x24 is kotlinx.coroutines.CancellationException) {
                    throw x24
                }
                if (error == null) {
                    error = catchError(x24, "Home: entry OnKeyboardShow", "route 0 when")
                }
                false
            } -> try {
                navigation.open(NavigationTarget(
                    screen = "Login",
                    input = Login.Input(),
                    callbacks = Login.Callbacks(),
                    presentation = "replace",
                    transition = NavigationTransition(
                        kind = "fade",
                        duration = (300.0).toInt(),
                        curve = "easeInAndOut",
                    ),
                ), navigationOwner)
            } catch (x25: Throwable) {
                if (x25 is kotlinx.coroutines.CancellationException) {
                    throw x25
                }
                if (error == null) {
                    error = catchError(x25, "Home: entry OnKeyboardShow", "route 0")
                }
            }
        }
    }
    val latest = rememberUpdatedState(handler)
    val x28 = LocalView.current
    val x29 = LocalDensity.current
    DisposableEffect(x28) {
        var x30 =
            ViewCompat.getRootWindowInsets(x28)?.isVisible(WindowInsetsCompat.Type.ime()) == true
        val x31 = ViewTreeObserver.OnGlobalLayoutListener {
            val x32 = ViewCompat.getRootWindowInsets(x28)
            val x33 = x32?.isVisible(WindowInsetsCompat.Type.ime()) == true
            if (x33 != x30) {
                x30 = x33
                if (x33) {
                    val x34 = x32?.getInsets(WindowInsetsCompat.Type.ime())?.bottom ?: 0
                    enqueueEvent(navigation.scope) {
                        latest.value()
                    }
                }
            }
        }
        x28.viewTreeObserver.addOnGlobalLayoutListener(x31)
        onDispose {
            x28.viewTreeObserver.removeOnGlobalLayoutListener(x31)
        }
    }
}
...
        } catch (x35: Throwable) {
            if (x35 is kotlinx.coroutines.CancellationException) {
                throw x35
...
                error = catchError(x35, "Product: entry ProductLink", "route 0")
...
    var x36 by rememberSaveable { mutableStateOf(false) }
...
        val x37 = entry.arguments?.let { x38 ->
            BundleCompat.getParcelable(x38, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x36 && x37 != null) {
            x36 = true
            val x39 = buildMap<String, Any?> {
...
            val x40 = buildMap<String, Any?> {
                x37.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x37.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x39))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x40))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
    HomeOnKeyboardShowEntry()
```
Imports: import android.view.ViewTreeObserver; import androidx.compose.ui.platform.LocalView; import androidx.core.view.ViewCompat; import androidx.core.view.WindowInsetsCompat; import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.DisposableEffect; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.compose.ui.platform.LocalDensity; import androidx.core.os.BundleCompat; import androidx.navigation.NavController; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Home; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Login; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Product; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.stores.LocalCartStore; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent
##### screen.entry.android (Home.OnKeyboardHide (dsl-screen-kit-android))
DSL:
```
entry:
  - name: OnKeyboardHide
    source:
      kind: android
      event: keyboardHide
    logic:
      call: dsl-screen-kit-android-logic.yaml#/LoadHome
      input: '${{ "userId": state.userId }}'
      callbacks:
        setCart: stores.Cart.set
    routes:
      - when: ${result.isGuest}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
          transition:
            kind: '"fade"'
            duration: '300'
            curve: '"easeInAndOut"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Entries.kt
import android.view.ViewTreeObserver
...
import androidx.compose.ui.platform.LocalView
...
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
...
/** `Home`: the entry OnKeyboardHide, subscribed to keyboardHide. */
@Composable
fun HomeOnKeyboardHideEntry() {
    val cartStore = LocalCartStore.current
    val navigation = LocalNavigation.current
    val navigationOwner = LocalNavigationOwner.current
    val handler: suspend () -> Unit = {
        var state by ScreenStates.Home.entryState(
            ktJson.decodeFromJsonElement<Home.State>(
                integralJson(
                    "{\"userId\":\"\",\"query\":\"\",\"items\":[],\"category\":\"all\",\"notify\":false,\"volume\":50,\"showDialog\":false,\"showSnack\":false,\"showSheet\":false,\"draft\":{\"total\":0,\"counts\":[1,2]}}",
                ),
            ),
        )
        var error: DslErrorView<Any?>? = null
        val result = try {
            val x26 = ktJson
                .decodeFromJsonElement<com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.LoadHome.Input>(
                    integralJson(jsonElementOfAny(mapOf<String, Any?>("userId" to state.userId))),
                )
            com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend
                .frontend
                    .LoadHome(
                x26,
                com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend
                    .frontend.LoadHome
                        .Callbacks(
                    setItems = { _ -> },
                    setCart = { value ->
                        cartStore.set(
                            ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(value))),
                        )
                    },
                ),
            )
        } catch (x27: Throwable) {
            if (x27 is kotlinx.coroutines.CancellationException) {
                throw x27
            }
            if (error == null) {
                error = catchError(x27, "Home: entry OnKeyboardHide", "logic")
            }
            com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.LoadHome.zeroOutput()
        }
        when {
            try {
                result.isGuest
            } catch (x24: Throwable) {
                if (x24 is kotlinx.coroutines.CancellationException) {
                    throw x24
                }
                if (error == null) {
                    error = catchError(x24, "Home: entry OnKeyboardHide", "route 0 when")
                }
                false
            } -> try {
                navigation.open(NavigationTarget(
                    screen = "Login",
                    input = Login.Input(),
                    callbacks = Login.Callbacks(),
                    presentation = "replace",
                    transition = NavigationTransition(
                        kind = "fade",
                        duration = (300.0).toInt(),
                        curve = "easeInAndOut",
                    ),
                ), navigationOwner)
            } catch (x25: Throwable) {
                if (x25 is kotlinx.coroutines.CancellationException) {
                    throw x25
                }
                if (error == null) {
                    error = catchError(x25, "Home: entry OnKeyboardHide", "route 0")
                }
            }
        }
    }
    val latest = rememberUpdatedState(handler)
    val x28 = LocalView.current
    val x29 = LocalDensity.current
    DisposableEffect(x28) {
        var x30 =
            ViewCompat.getRootWindowInsets(x28)?.isVisible(WindowInsetsCompat.Type.ime()) == true
        val x31 = ViewTreeObserver.OnGlobalLayoutListener {
            val x32 = ViewCompat.getRootWindowInsets(x28)
            val x33 = x32?.isVisible(WindowInsetsCompat.Type.ime()) == true
            if (x33 != x30) {
                x30 = x33
                if (!x33) {
                    enqueueEvent(navigation.scope) {
                        latest.value()
                    }
                }
            }
        }
        x28.viewTreeObserver.addOnGlobalLayoutListener(x31)
        onDispose {
            x28.viewTreeObserver.removeOnGlobalLayoutListener(x31)
        }
    }
}
...
        } catch (x35: Throwable) {
            if (x35 is kotlinx.coroutines.CancellationException) {
                throw x35
...
                error = catchError(x35, "Product: entry ProductLink", "route 0")
...
    var x36 by rememberSaveable { mutableStateOf(false) }
...
        val x37 = entry.arguments?.let { x38 ->
            BundleCompat.getParcelable(x38, NavController.KEY_DEEP_LINK_INTENT, Intent::class.java)
...
        if (!x36 && x37 != null) {
            x36 = true
            val x39 = buildMap<String, Any?> {
...
            val x40 = buildMap<String, Any?> {
                x37.getQueryParameter("tab")?.toLongOrNull()?.let { put("tab", it) }
...
                        url = x37.toString(),
                        params = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x39))),
                        query = ktJson.decodeFromJsonElement(integralJson(jsonElementOfAny(x40))),
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
    HomeOnKeyboardHideEntry()
```
Imports: import android.view.ViewTreeObserver; import androidx.compose.ui.platform.LocalView; import androidx.core.view.ViewCompat; import androidx.core.view.WindowInsetsCompat; import android.content.Intent; import androidx.compose.runtime.Composable; import androidx.compose.runtime.DisposableEffect; import androidx.compose.runtime.mutableStateOf; import androidx.compose.runtime.rememberUpdatedState; import androidx.compose.runtime.saveable.rememberSaveable; import androidx.compose.ui.platform.LocalDensity; import androidx.core.os.BundleCompat; import androidx.navigation.NavController; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Home; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Login; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Product; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.stores.LocalCartStore; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen entry.transportCallback
An entry subscription of a screen; on its source it optionally runs logic, writes the state, requests permissions, then evaluates the route table, in the order of a handler; a step that fails is skipped and the first failure is kept in `error`, as for a handler A callback a frontend transport exposes; the callback payload is the event scope of the subscription

#### Facts
Part of ScreenKitEntry.

#### Fields
##### ScreenKitTransportCallbackEntrySource - A callback a frontend transport exposes; the callback payload is the event scope of the subscription
- kind: one of "transportCallback", required
- transport: string, required - Reference to a transport of a frontend dependency: versionId.yaml#/TransportName
- callback: string, required - Name of a callback the transport declares


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### screen.entry.transportCallback (Home.UserChanged (dsl-screen-kit-web))
DSL:
```
entry:
  - name: UserChanged
    source:
      kind: transportCallback
      transport: dsl-screen-kit-web-logic.yaml#/AuthListener
      callback: onUserChanged
    assign:
      - path: userId
        value: ${event.userId}
    routes:
      - when: ${event.userId == ""}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/app/App.tsx
import { TransportSubscriptions } from './transports.tsx';
...
      <TransportSubscriptions />
--- src/screen-kit/DslScreenKitWebScreenKit/app/transports.tsx
import { catchError, enqueueEvent } from '../../../runtime/screen-kit.ts';
import type { DslErrorView } from '@primegraph/core';
import { heldState } from './states.tsx';
import { useScreenNavigation } from '../app/navigation.tsx';
import { useEffect, useLayoutEffect, useRef } from 'react';
import * as DslScreenKitWebScreenKit from '../app/screens.tsx';
import type * as DslScreenKitWebModelsModels from '../../../models/DslScreenKitWebModelsModels/index.ts';
import * as DslScreenKitWebLogicFrontend from '../../../frontend/DslScreenKitWebLogicFrontend/index.ts';

function useHomeUserChangedEntry() {
  const nav = useScreenNavigation(DslScreenKitWebScreenKit.Home);
  type State = {
    userId: string;
    query: string;
    items: DslScreenKitWebModelsModels.Product[];
    category: string;
    notify: boolean;
    volume: number;
    showDialog: boolean;
    showSnack: boolean;
  };
  return (event: { userId: string }) => enqueueEvent(async () => {
    const x1 = heldState<State>(DslScreenKitWebScreenKit.Home);
    let state: State = x1 !== undefined ? x1.get() : {
      userId: "",
      query: "",
      items: [],
      category: "all",
      notify: false,
      volume: 50,
      showDialog: false,
      showSnack: false,
    };
    const setState = (next: State | ((prev: State) => State)): void => {
      state = typeof next === 'function' ? next(state) : next;
      x1?.set((prev) => (typeof next === 'function' ? next(prev) : next));
    };
    let error: DslErrorView<any> | null = null;
    try {
      setState((prev) => ({ ...prev, userId: event.userId }));
    } catch (x1) {
      if (error === null) {
        error = catchError(x1, "Home: entry UserChanged", "assign userId");
      }
    }
    let x2 = false;
    try {
      x2 = event.userId === "";
    } catch (x3) {
      if (error === null) {
        error = catchError(x3, "Home: entry UserChanged", "route 0 when");
      }
    }
    if (x2) {
      try {
        nav.open({
          screen: DslScreenKitWebScreenKit.Login,
          input: undefined,
          callbacks: {},
          presentation: "replace",
          transition: {
            kind: "platformDefault",
            duration: 300,
            curve: "easeInAndOut",
          },
        });
      } catch (x4) {
        if (error === null) {
          error = catchError(x4, "Home: entry UserChanged", "route 0");
        }
      }
      return;
    }
  });
}

/**
 * Instantiates every frontend transport an entry of the graph subscribes to, once, with the
 * subscribed callbacks running the entry handlers, and stops what they listen to when the
 * app leaves.
 */
export function TransportSubscriptions(): null {
  const x1 = useHomeUserChangedEntry();
  const latest = useRef({ x1 });
  useLayoutEffect(() => {
    latest.current = { x1 };
  });
  useEffect(() => {
    const x2 = DslScreenKitWebLogicFrontend.AuthListener(undefined, {
      onUserChanged: async (event) => {
        await latest.current.x1(event);
      },
    });
    return () => {
      for (const stop of Object.values(x2.functions)) {
        stop();
      }
    };
  }, []);
  return null;
}
```
Imports: import { TransportSubscriptions } from './transports.tsx';; import { catchError, enqueueEvent } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { heldState } from './states.tsx';; import { useScreenNavigation } from '../app/navigation.tsx';; import { useEffect, useLayoutEffect, useRef } from 'react';; import * as DslScreenKitWebScreenKit from '../app/screens.tsx';; import type * as DslScreenKitWebModelsModels from '../../../models/DslScreenKitWebModelsModels/index.ts';; import * as DslScreenKitWebLogicFrontend from '../../../frontend/DslScreenKitWebLogicFrontend/index.ts';
##### screen.entry.transportCallback (Home.UserChanged (dsl-screen-kit-ios))
DSL:
```
entry:
  - name: UserChanged
    source:
      kind: transportCallback
      transport: dsl-screen-kit-ios-logic.yaml#/AuthListener
      callback: onUserChanged
    assign:
      - path: userId
        value: ${event.userId}
    routes:
      - when: ${event.userId == ""}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Navigation.swift
    @ObservationIgnored private var subscribed = false
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/ScreenKitApp.swift
            .modifier(TransportSubscriptions())
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Transports.swift
import DslScreenKitIosLogicFrontend
import PrimeGraphCore
import Runtime
import SwiftUI

/// Instantiates every frontend transport an entry of the package subscribes to, once, with
/// the subscribed callbacks running the entry handlers, lets the app start once each is
/// instantiated, and stops what they listen to when the app leaves.
struct TransportSubscriptions: ViewModifier {
    @Environment(Navigation.self) private var navigation
    @State private var x2: [() -> Void] = []

    func body(content: Content) -> some View {
        content
            .task {
                do {
                    let x3 = try await DslScreenKitIosLogicFrontend.AuthListener.callAsFunction(
                        input: DslScreenKitIosLogicFrontend.AuthListener.Input(),
                        callbacks: DslScreenKitIosLogicFrontend.AuthListener.Callbacks(
                            onUserChanged: { @MainActor event in
                                _ = await Runtime.handlerTask(
                                    "DslScreenKitIosLogicFrontend.AuthListener.onUserChanged"
                                ) {
                                    let x1 = ScreenStates.Home.entryState(
                                        Screens.Home.State(
                                            userId: "",
                                            query: "",
                                            items: [],
                                            category: "all",
                                            notify: false,
                                            volume: 50.0,
                                            showDialog: false,
                                            showSnack: false,
                                            showSheet: false,
                                            draft: Screens.Home.StateDraft(
                                                total: 0,
                                                counts: [1, 2],
                                                rating: nil
                                            )
                                        )
                                    )
                                    var state: Screens.Home.State {
                                        get {
                                            x1.value
                                        }
                                        set {
                                            x1.value = newValue
                                        }
                                    }
                                    state.userId = event.userId
                                    if (event.userId == "") {
                                        navigation.open(NavigationTarget(
                                            screen: "Login",
                                            input: Screens.Login.Input(),
                                            callbacks: Screens.Login.Callbacks(),
                                            presentation: "replace",
                                            transition: NavigationTransition(
                                                kind: "platformDefault",
                                                duration: 300,
                                                curve: "easeInAndOut"
                                            )
                                        ), from: .screen("Home"))
                                    }
                                }.value
                            }
                        )
                    )
                    x2.append(contentsOf: x3.functions.values)
                } catch {
                    Runtime.catchError(
                        error,
                        "transport DslScreenKitIosLogicFrontend.AuthListener",
                        "start"
                    )
                }
                navigation.transportsSubscribed()
            }
            .onDisappear {
                x2.forEach { $0() }
                x2 = []
            }
    }
}
```
Imports: import DslScreenKitIosLogicFrontend; import PrimeGraphCore; import Runtime; import SwiftUI
Runtime helpers: catchError, handlerTask
##### screen.entry.transportCallback (Home.UserChanged (dsl-screen-kit-android))
DSL:
```
entry:
  - name: UserChanged
    source:
      kind: transportCallback
      transport: dsl-screen-kit-android-logic.yaml#/AuthListener
      callback: onUserChanged
    assign:
      - path: userId
        value: ${event.userId}
    routes:
      - when: ${event.userId == ""}
        target:
          kind: screen
          screen: '#/Login'
          input: ${void}
          presentation: '"replace"'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/App.kt
                    TransportSubscriptions()
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Transports.kt
package com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app

import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.setValue
import com.github.primegraph.core.runtime.*
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Home
import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Login
import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError
import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent
import kotlinx.serialization.json.decodeFromJsonElement

/**
 * Instantiates every frontend transport an entry of the package subscribes to, once, with
 * the subscribed callbacks running the entry handlers, and stops what they listen to when
 * the app leaves.
 */
@Composable
fun TransportSubscriptions() {
    val navigation = LocalNavigation.current
    DisposableEffect(Unit) {
        val x4 =
            com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend
                .frontend
                    .AuthListener(
            com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend.frontend.AuthListener.Input,
            com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidLogicFrontend
                .frontend.AuthListener
                    .Callbacks(
                onUserChanged = { event ->
                    enqueueEvent(navigation.scope) {
                        var state by ScreenStates.Home.entryState(
                            ktJson.decodeFromJsonElement<Home.State>(
                                integralJson(
                                    "{\"userId\":\"\",\"query\":\"\",\"items\":[],\"category\":\"all\",\"notify\":false,\"volume\":50,\"showDialog\":false,\"showSnack\":false,\"showSheet\":false,\"draft\":{\"total\":0,\"counts\":[1,2]}}",
                                ),
                            ),
                        )
                        var error: DslErrorView<Any?>? = null
                        try {
                            state = state.copy(userId = event.userId)
                        } catch (x1: Throwable) {
                            if (x1 is kotlinx.coroutines.CancellationException) {
                                throw x1
                            }
                            if (error == null) {
                                error = catchError(x1, "Home: entry UserChanged", "assign userId")
                            }
                        }
                        when {
                            try {
                                (event.userId == "")
                            } catch (x2: Throwable) {
                                if (x2 is kotlinx.coroutines.CancellationException) {
                                    throw x2
                                }
                                if (error == null) {
                                    error =
                                        catchError(x2, "Home: entry UserChanged", "route 0 when")
                                }
                                false
                            } -> try {
                                navigation.open(NavigationTarget(
                                    screen = "Login",
                                    input = Login.Input(),
                                    callbacks = Login.Callbacks(),
                                    presentation = "replace",
                                    transition = NavigationTransition(
                                        kind = "platformDefault",
                                        duration = 300,
                                        curve = "easeInAndOut",
                                    ),
                                ), NavigationOwner.Screen("Home"))
                            } catch (x3: Throwable) {
                                if (x3 is kotlinx.coroutines.CancellationException) {
                                    throw x3
                                }
                                if (error == null) {
                                    error = catchError(x3, "Home: entry UserChanged", "route 0")
                                }
                            }
                        }
                    }.join()
                },
            ),
        )
        onDispose {
            x4.functions.values.forEach { stop -> stop() }
        }
    }
}
```
Imports: import androidx.compose.runtime.Composable; import androidx.compose.runtime.DisposableEffect; import androidx.compose.runtime.getValue; import androidx.compose.runtime.setValue; import com.github.primegraph.core.runtime.*; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Home; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.screens.Login; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.enqueueEvent; import kotlinx.serialization.json.decodeFromJsonElement
Runtime helpers: Composable, DisposableEffect, catchError, enqueueEvent, getValue, setValue

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen entry.unhandledError
An entry subscription of a screen; on its source it optionally runs logic, writes the state, requests permissions, then evaluates the route table, in the order of a handler; a step that fails is skipped and the first failure is kept in `error`, as for a handler Every platform: an opening source; for each failure of a handler whose chain does not read `error` the app opens the screen holding the entry on top of whatever is shown, then runs the chain of the entry on that screen with the error record as the event (`code`, `payload`, `place` the handler or element it arose in, `step` the step it arose at, `time` when), so it writes the screen's state with `assign`; the screen takes no input and no route leads to it. At most one entry of the app the graph mounts subscribes. A failure inside the chain of the entry is printed and kept, never delivered again

#### Facts
Part of ScreenKitEntry.

#### Fields
##### ScreenKitUnhandledErrorEntrySource - Every platform: an opening source; for each failure of a handler whose chain does not read `error` the app opens the screen holding the entry on top of whatever is shown, then runs the chain of the entry on that screen with the error record as the event (`code`, `payload`, `place` the handler or element it arose in, `step` the step it arose at, `time` when), so it writes the screen's state with `assign`; the screen takes no input and no route leads to it. At most one entry of the app the graph mounts subscribes. A failure inside the chain of the entry is printed and kept, never delivered again
- kind: one of "unhandledError", required


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### screen.entry.unhandledError (Oops.Failed (dsl-screen-kit-web-plain))
DSL:
```
entry:
  - name: Failed
    source:
      kind: unhandledError
    logic:
      call: dsl-screen-kit-web-logic.yaml#/ReportFailure
      input: '${{ "code": event.code, "place": event.place }}'
      callbacks: {}
    assign:
      - path: code
        value: ${event.code}
      - path: details
        value: ${json.marshal(event.payload)}
    routes: []
```
TypeScript / react:
```
--- src/runtime/index.ts
export function bytesToBase64(b: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < b.length; i++) {
    binary += String.fromCharCode(b[i]);
  }
  return btoa(binary);
}
...
function jsonMarshalText(value: any): string | undefined {
  const v: any =
    value !== null && typeof value === "object" && typeof value.toJSON === "function"
      ? value.toJSON()
      : value;
  if (v instanceof Uint8Array) {
    return JSON.stringify(bytesToBase64(v));
  }
  if (Array.isArray(v)) {
    return "[" + v.map((item: any): string => jsonMarshalText(item) ?? "null").join(",") + "]";
  }
  if (v !== null && typeof v === "object") {
    const fields: string[] = [];
    for (const key of Object.keys(v).sort(textCompare)) {
      const text = jsonMarshalText(v[key]);
      if (text !== undefined) {
        fields.push(JSON.stringify(key) + ":" + text);
      }
    }
    return "{" + fields.join(",") + "}";
  }
  return JSON.stringify(v);
}

export function jsonMarshal(value: any): string {
  try {
    return jsonMarshalText(value) ?? "null";
  } catch (e) {
    logError("[dsl] json.marshal could not encode the value: " + String(e));
    return "null";
  }
}


export function logError(msg: unknown): undefined {
  console.error(msg);
  return undefined;
}
...
export function textCompare(a: string, b: string): number {
  const n = Math.min(a.length, b.length);
  for (let i = 0; i < n; i++) {
    const x = a.codePointAt(i) ?? 0;
    const y = b.codePointAt(i) ?? 0;
    if (x !== y) {
      return x - y;
    }
  }
  return a.length - b.length;
}
...
  bytesToBase64,
...
  jsonMarshal,
  logError,
  textCompare,
--- src/screen-kit/DslScreenKitWebPlainScreenKit/app/App.tsx
import { ErrorSubscriptions } from './errors.tsx';
...
      <ErrorSubscriptions />
--- src/screen-kit/DslScreenKitWebPlainScreenKit/app/errors.tsx
import { catchUndelivered, enqueueEvent, onCaughtError } from '../../../runtime/screen-kit.ts';
import type { DslErrorView } from '@primegraph/core';
import { useNavigation } from '../app/navigation.tsx';
import { runtime } from '../../../runtime/index.ts';
import { z } from 'zod';
import { heldState } from './states.tsx';
import { useEffect, useLayoutEffect, useRef } from 'react';
import * as DslScreenKitWebPlainScreenKit from '../app/screens.tsx';
import * as DslScreenKitWebLogicFrontend from '../../../frontend/DslScreenKitWebLogicFrontend/index.ts';

/**
 * @export
 * @interface UnhandledErrorEvent
 */
interface UnhandledErrorEvent {
  /**
   * The code of the error
   * @type {string}
   * @memberof UnhandledErrorEvent
   */
  code: string;
  /**
   * The payload the error was raised with, of no declared type
   * @type {any}
   * @memberof UnhandledErrorEvent
   */
  payload: any;
  /**
   * The handler or the element the error arose in
   * @type {string}
   * @memberof UnhandledErrorEvent
   */
  place: string;
  /**
   * The step of the handler it arose at: logic, assign <path>, route <n>, ...
   * @type {string}
   * @memberof UnhandledErrorEvent
   */
  step: string;
  /**
   * When the package caught it
   * @type {Date}
   * @memberof UnhandledErrorEvent
   */
  time: Date;
}

function UnhandledErrorEventFromJSON(json: any): UnhandledErrorEvent {
  return UnhandledErrorEventFromJSONTyped(json, false);
}

function UnhandledErrorEventFromJSONTyped(json: any, ignoreDiscriminator: boolean): UnhandledErrorEvent {
  if (json == null) {
    return json;
  }
  return {
    'code': json['code'],
    'payload': json['payload'],
    'place': json['place'],
    'step': json['step'],
    'time': (new Date(json['time'])),
  };
}

function UnhandledErrorEventToJSON(value?: UnhandledErrorEvent | null): any {
  return UnhandledErrorEventToJSONTyped(value, false);
}

function UnhandledErrorEventToJSONTyped(value?: UnhandledErrorEvent | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'code': value['code'],
    'payload': value['payload'],
    'place': value['place'],
    'step': value['step'],
    'time': ((value['time']).toISOString()),
  };
}

const schemaOfUnhandledErrorEvent: import('zod').ZodType = z.lazy(() =>
  z.object({
    code: z.string(),
    payload: z.unknown().refine((v) => v !== undefined, 'Required'),
    place: z.string(),
    step: z.string(),
    time: z.string().datetime({ offset: true }),
  }).strict(),
);

/**
 * Validate a JSON payload against the UnhandledErrorEvent schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function UnhandledErrorEventValidate(json: any): UnhandledErrorEvent {
  schemaOfUnhandledErrorEvent.parse(json);
  return UnhandledErrorEventFromJSON(json);
}

/**
 * Check whether a value satisfies the UnhandledErrorEvent schema.
 */
function instanceOfUnhandledErrorEvent(value: any): value is UnhandledErrorEvent {
  return schemaOfUnhandledErrorEvent.safeParse(value).success;
}

/**
 * The zero value of UnhandledErrorEvent: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfUnhandledErrorEvent(): UnhandledErrorEvent {
  return {
    code: "",
    payload: null,
    place: "",
    step: "",
    time: new Date(0),
  };
}

function useOopsFailedOpening() {
  const nav = useNavigation();
  return () => enqueueEvent(async () => {
    let error: DslErrorView<any> | null = null;
    try {
      nav.open({
        screen: DslScreenKitWebPlainScreenKit.Oops,
        input: undefined,
        callbacks: {},
        presentation: "push",
        transition: {
          kind: "platformDefault",
          duration: 300,
          curve: "easeInAndOut",
        },
      });
    } catch (x1) {
      if (error === null) {
        error = catchUndelivered(x1, "Oops: entry Failed", "route");
      }
    }
  });
}

function useOopsFailedEntry() {
  type State = { code: string; details: string };
  return (x5: unknown) => enqueueEvent(async () => {
    const x1 = heldState<State>(DslScreenKitWebPlainScreenKit.Oops);
    let state: State = x1 !== undefined ? x1.get() : {
      code: "",
      details: "",
    };
    const setState = (next: State | ((prev: State) => State)): void => {
      state = typeof next === 'function' ? next(state) : next;
      x1?.set((prev) => (typeof next === 'function' ? next(prev) : next));
    };
    let error: DslErrorView<any> | null = null;
    let event = zeroOfUnhandledErrorEvent();
    try {
      event = UnhandledErrorEventFromJSON(runtime.validateSchema(schemaOfUnhandledErrorEvent, x5, 'event'));
    } catch (x6) {
      if (error === null) {
        error = catchUndelivered(x6, "Oops: entry Failed", "seam");
      }
    }
    try {
      const x1: Parameters<typeof DslScreenKitWebLogicFrontend.ReportFailure>[0] = {
        "code": event.code,
        "place": event.place,
      };
      await DslScreenKitWebLogicFrontend.ReportFailure(x1);
    } catch (x2) {
      if (error === null) {
        error = catchUndelivered(x2, "Oops: entry Failed", "logic");
      }
    }
    try {
      setState((prev) => ({ ...prev, code: event.code }));
    } catch (x3) {
      if (error === null) {
        error = catchUndelivered(x3, "Oops: entry Failed", "assign code");
      }
    }
    try {
      setState((prev) => ({ ...prev, details: runtime.jsonMarshal(event.payload) }));
    } catch (x4) {
      if (error === null) {
        error = catchUndelivered(x4, "Oops: entry Failed", "assign details");
      }
    }
  });
}

/**
 * Opens the screen of the unhandled-error entry on top of what is shown for every error the
 * package catches while the app is mounted, then runs the chain of the entry on that
 * screen; each is an event of its own, the chain starting once the screen holds its state.
 */
export function ErrorSubscriptions(): null {
  const x1 = useOopsFailedOpening();
  const x2 = useOopsFailedEntry();
  const latest = useRef({ x1, x2 });
  useLayoutEffect(() => {
    latest.current = { x1, x2 };
  });
  useEffect(() => onCaughtError((x3) => {
    const x4 = UnhandledErrorEventToJSON({
      code: x3.error.code,
      payload: x3.error.payload ?? null,
      place: x3.place,
      step: x3.step,
      time: x3.time,
    });
    void latest.current.x1();
    void latest.current.x2(x4);
  }), []);
  return null;
}
--- src/screen-kit/DslScreenKitWebPlainScreenKit/screens/Oops.tsx
import { useHeldState } from '../app/states.tsx';
import { useNavigation } from '../app/navigation.tsx';
...
import * as DslScreenKitWebPlainScreenKit from '../app/screens.tsx';
...
  const [state, setState] = useHeldState<State>(DslScreenKitWebPlainScreenKit.Oops, {
```
Imports: import { ErrorSubscriptions } from './errors.tsx';; import { catchUndelivered, enqueueEvent, onCaughtError } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { useNavigation } from '../app/navigation.tsx';; import { runtime } from '../../../runtime/index.ts';; import { z } from 'zod';; import { heldState } from './states.tsx';; import { useEffect, useLayoutEffect, useRef } from 'react';; import * as DslScreenKitWebPlainScreenKit from '../app/screens.tsx';; import * as DslScreenKitWebLogicFrontend from '../../../frontend/DslScreenKitWebLogicFrontend/index.ts';; import { useHeldState } from '../app/states.tsx';
Runtime helpers: jsonMarshal, validateSchema
##### screen.entry.unhandledError (Oops.Failed (dsl-screen-kit-ios-plain))
DSL:
```
entry:
  - name: Failed
    source:
      kind: unhandledError
    logic:
      call: dsl-screen-kit-ios-logic.yaml#/ReportFailure
      input: '${{ "code": event.code, "place": event.place }}'
      callbacks: {}
    assign:
      - path: code
        value: ${event.code}
      - path: details
        value: ${json.marshal(event.payload)}
    routes: []
```
Swift / swiftui:
```
--- Sources/Runtime/Runtime.swift
    private struct JsonMarshalBox: Encodable {
        let value: Encodable
        func encode(to encoder: Encoder) throws {
            try value.encode(to: encoder)
        }
    }

    private static func jsonEncodedWire(_ value: Encodable) -> Any? {
        guard let x1 = try? Runtime.jsonEncoder().encode(["value": JsonMarshalBox(value: value)]),
              let x2 = try? JSONSerialization.jsonObject(with: x1),
              let x3 = (x2 as? [String: Any])?["value"] else {
            return nil
        }
        return x3
    }

    public static func jsonWireValue(_ value: Any?) -> Any {
        guard let x1 = value else {
            return NSNull()
        }
        if let x2 = x1 as? [Any] {
            return x2.map { jsonWireValue($0) }
        }
        if let x3 = x1 as? [String: Any] {
            return x3.mapValues { jsonWireValue($0) }
        }
        if let x4 = x1 as? UUID {
            return x4.uuidString.lowercased()
        }
        if let x5 = x1 as? NSNumber, !x5.doubleValue.isFinite {
            return NSNull()
        }
        if x1 is String || x1 is NSNumber {
            return x1
        }
        if let x6 = x1 as? DslJsonObjectConvertible {
            return jsonWireValue(x6.jsonObject)
        }
        if let x7 = x1 as? Encodable, let x8 = jsonEncodedWire(x7) {
            return x8
        }
        return String(describing: x1)
    }

    private static func jsonLeafText(_ value: Any) -> String? {
        if let x0 = value as? NSNumber, ["d", "f"].contains(String(cString: x0.objCType)) {
            return jsonNumberText(x0.doubleValue)
        }
        let x1: [Any] = [value]
        guard JSONSerialization.isValidJSONObject(x1),
              let x2 = try? JSONSerialization.data(
                  withJSONObject: x1,
                  options: [.withoutEscapingSlashes]
              ),
              let x3 = String(data: x2, encoding: .utf8),
              x3.count >= 2 else {
            return nil
        }
        return String(x3.dropFirst().dropLast())
    }

    private static func jsonPlacePoint(_ digits: String, _ point: Int) -> String {
        let x1 = digits.count
        if x1 <= point && point <= 21 {
            return digits + String(repeating: "0", count: point - x1)
        }
        if 0 < point && point <= 21 {
            return String(digits.prefix(point)) + "." + String(digits.dropFirst(point))
        }
        if -6 < point && point <= 0 {
            return "0." + String(repeating: "0", count: -point) + digits
        }
        let x2 = point - 1
        let x3 = x1 > 1 ? String(digits.prefix(1)) + "." + String(digits.dropFirst()) : digits
        return x3 + "e" + (x2 >= 0 ? "+" : "-") + String(abs(x2))
    }

    public static func jsonNumberText(_ value: Double) -> String {
        if value == 0 {
            return "0"
        }
        let x1 = value.magnitude.description.split(
            separator: "e",
            maxSplits: 1,
            omittingEmptySubsequences: false
        )
        let x2 = x1.count > 1 ? Int(x1[1]) ?? 0 : 0
        let x3 = x1[0].split(separator: ".", maxSplits: 1, omittingEmptySubsequences: false)
        let x4 = String(x3[0])
        let x5 = x4 + (x3.count > 1 ? String(x3[1]) : "")
        let x6 = String(x5.drop(while: { $0 == "0" }))
        let x7 = x4.count + x2 - (x5.count - x6.count)
        let x8 = String(String(x6.reversed()).drop(while: { $0 == "0" }).reversed())
        return (value < 0 ? "-" : "") + jsonPlacePoint(x8, x7)
    }

    private static func jsonText(_ value: Any) -> String? {
        if let x1 = value as? [String: Any] {
            var x2: [String] = []
            for x3 in x1.keys.sorted(by: Runtime.textPrecedes) {
                guard let x4 = jsonLeafText(x3), let x5 = jsonText(x1[x3] ?? NSNull()) else {
                    return nil
                }
                x2.append(x4 + ":" + x5)
            }
            return "{" + x2.joined(separator: ",") + "}"
        }
        if let x6 = value as? [Any] {
            var x7: [String] = []
            for x8 in x6 {
                guard let x9 = jsonText(x8) else {
                    return nil
                }
                x7.append(x9)
            }
            return "[" + x7.joined(separator: ",") + "]"
        }
        return jsonLeafText(value)
    }

    public static func jsonMarshal(_ value: Any?) -> String {
        guard let x1 = jsonText(jsonWireValue(value)) else {
            Runtime.logError("[dsl] json.marshal could not encode the value")
            return "null"
        }
        return x1
    }


    public static func logError(_ message: Any) {
        FileHandle.standardError.write(Data("\(message)\n".utf8))
    }
...
    }


    public static func textPrecedes(_ a: String, _ b: String) -> Bool {
        return a.unicodeScalars.lexicographicallyPrecedes(b.unicodeScalars)
--- Sources/ScreenKit/DslScreenKitIosPlainScreenKit/App/ErrorSubscriptions.swift
import DslScreenKitIosLogicFrontend
import Foundation
import PrimeGraphCore
import Runtime
import SwiftUI

/// Hands every error the package catches to the entries subscribed to the unhandled errors,
/// in declaration order, each as a task of its own, while the app is shown.
struct ErrorSubscriptions: ViewModifier {
    public struct UnhandledErrorEvent: Codable, Hashable, Sendable {

        // One reading of a moment, wherever the declared shape puts it: a moment
        // arrives in its own type from a store that keeps instants natively, and as
        // RFC 3339 text from a producer that wrote the same instant as text.
        // Neither is a mismatch; anything else raises.
        private struct InstantWire: Codable, Hashable {
            let value: Date

            init(_ value: Date) {
                self.value = value
            }

            init(from decoder: Decoder) throws {
                let container = try decoder.singleValueContainer()
                if let instant = try? container.decode(Date.self) {
                    self.value = instant
                    return
                }
                let text = try container.decode(String.self)
                guard let instant = Runtime.parseInstant(text) else {
                    throw DecodingError.dataCorruptedError(
                        in: container,
                        debugDescription: "expected format date-time"
                    )
                }
                self.value = instant
            }

            func encode(to encoder: Encoder) throws {
                var container = encoder.singleValueContainer()
                try container.encode(value)
            }
        }

        public var code: String
        public var payload: AnyCodable?
        public var place: String
        public var step: String
        public var time: Date

        public init(code: String, payload: AnyCodable?, place: String, step: String, time: Date) {
            self.code = code
            self.payload = payload
            self.place = place
            self.step = step
            self.time = time
        }

        public enum CodingKeys: String, CodingKey, CaseIterable {
            case code
            case payload
            case place
            case step
            case time
        }

        // Encodable protocol methods

        public func encode(to encoder: Encoder) throws {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(code, forKey: .code)
            try container.encode(payload, forKey: .payload)
            try container.encode(place, forKey: .place)
            try container.encode(step, forKey: .step)
            try container.encode(InstantWire(time), forKey: .time)
        }

        // Decodable protocol methods

        public init(from decoder: Decoder) throws {
            let container = try decoder.container(keyedBy: CodingKeys.self)
            code = try container.decode(String.self, forKey: .code)
            payload = try container.decodeIfPresent(AnyCodable.self, forKey: .payload)
            place = try container.decode(String.self, forKey: .place)
            step = try container.decode(String.self, forKey: .step)
            time = try container.decode(InstantWire.self, forKey: .time).value
        }
    }

    /// The zero value of UnhandledErrorEvent: every required field at the zero of its own type,
    /// every optional field absent.
    public static func UnhandledErrorEventZero() -> UnhandledErrorEvent {
        return UnhandledErrorEvent(
            code: "",
            payload: nil,
            place: "",
            step: "",
            time: Date(timeIntervalSince1970: 0)
        )
    }

    private static func EventPayload1Validate(_ value: Any?, _ path: String) throws {

        guard let x1 = value as? [String: Any] else {

            throw Runtime.validationError(
                path: path,
                expected: "object",
                actual: Runtime.jsonTypeName(value)
            )

        }

        if x1["code"] == nil {

            throw Runtime.validationError(
                path: path + "/code",
                expected: "required property",
                actual: "missing"
            )

        }

        if x1["payload"] == nil {

            throw Runtime.validationError(
                path: path + "/payload",
                expected: "required property",
                actual: "missing"
            )

        }

        if x1["place"] == nil {

            throw Runtime.validationError(
                path: path + "/place",
                expected: "required property",
                actual: "missing"
            )

        }

        if x1["step"] == nil {

            throw Runtime.validationError(
                path: path + "/step",
                expected: "required property",
                actual: "missing"
            )

        }

        if x1["time"] == nil {

            throw Runtime.validationError(
                path: path + "/time",
                expected: "required property",
                actual: "missing"
            )

        }

        let x3: Set<String> = [

            "code",

            "payload",

            "place",

            "step",

            "time",

        ]

        for (x2, _) in x1 where !x3.contains(x2) {

            throw Runtime.validationError(
                path: path + "/" + x2,
                expected: "no additional properties",
                actual: "unexpected property"
            )

        }

        if let x4 = x1["code"] {

            try EventPayload1Validate1(x4, path + "/code")

        }

        if let x5 = x1["place"] {

            try EventPayload1Validate2(x5, path + "/place")

        }

        if let x6 = x1["step"] {

            try EventPayload1Validate3(x6, path + "/step")

        }

        if let x7 = x1["time"] {

            try EventPayload1Validate4(x7, path + "/time")

        }

    }



    private static func EventPayload1Validate1(_ value: Any?, _ path: String) throws {

        guard (value as? String) != nil else {

            throw Runtime.validationError(
                path: path,
                expected: "string",
                actual: Runtime.jsonTypeName(value)
            )

        }

    }



    private static func EventPayload1Validate2(_ value: Any?, _ path: String) throws {

        guard (value as? String) != nil else {

            throw Runtime.validationError(
                path: path,
                expected: "string",
                actual: Runtime.jsonTypeName(value)
            )

        }

    }



    private static func EventPayload1Validate3(_ value: Any?, _ path: String) throws {

        guard (value as? String) != nil else {

            throw Runtime.validationError(
                path: path,
                expected: "string",
                actual: Runtime.jsonTypeName(value)
            )

        }

    }



    private static func EventPayload1Validate4(_ value: Any?, _ path: String) throws {

        guard let x1 = value as? String else {

            throw Runtime.validationError(
                path: path,
                expected: "string",
                actual: Runtime.jsonTypeName(value)
            )

        }

        guard Runtime.matchesFormat(x1, "date-time") else {

            throw Runtime.validationError(
                path: path,
                expected: "format date-time",
                actual: Runtime.jsonCanonical(value)
            )

        }

    }

    @Environment(Navigation.self) private var navigation
    @State private var x6: (@Sendable () -> Void)?

    func body(content: Content) -> some View {
        content
            .onAppear {
                x6 = Runtime.onCaughtError { x7 in
                    let x8 = ErrorSubscriptions.UnhandledErrorEvent(
                        code: x7.error.code,
                        payload: x7.error.payload,
                        place: x7.place,
                        step: x7.step,
                        time: x7.time
                    )
                    let x9 = (try? Runtime.jsonEncoder().encode(x8)) ?? Data()
                    Runtime.handlerTask("Oops: entry Failed") {
                        navigation.open(NavigationTarget(
                            screen: "Oops",
                            input: Screens.Oops.Input(),
                            callbacks: Screens.Oops.Callbacks(),
                            presentation: "push",
                            transition: NavigationTransition(
                                kind: "platformDefault",
                                duration: 300,
                                curve: "easeInAndOut"
                            )
                        ), from: .top)
                    }
                    Runtime.handlerTask("Oops: entry Failed") {
                        let x3 = x9
                        let x5 = ScreenStates.Oops.entryState(
                            Screens.Oops.State(code: "", details: "")
                        )
                        var state: Screens.Oops.State {
                            get {
                                x5.value
                            }
                            set {
                                x5.value = newValue
                            }
                        }
                        var error: DslErrorView<Any?>? = nil
                        var event = ErrorSubscriptions.UnhandledErrorEventZero()
                        do {
                            try ErrorSubscriptions.EventPayload1Validate(
                                JSONSerialization.jsonObject(
                                    with: x3,
                                    options: [.fragmentsAllowed]
                                ),
                                "event"
                            )
                            event = try Runtime.jsonDecoder()
                                .decode(ErrorSubscriptions.UnhandledErrorEvent.self, from: x3)
                        } catch let x4 {
                            if error == nil {
                                error = Runtime.catchUndelivered(x4, "Oops: entry Failed", "seam")
                            }
                        }
                        do {
                            let x1 = DslScreenKitIosLogicFrontend.ReportFailure.Input(
                                code: event.code,
                                place: event.place
                            )
                            _ = try await DslScreenKitIosLogicFrontend.ReportFailure.callAsFunction(
                                input: x1
                            )
                        } catch let x2 {
                            if error == nil {
                                error = Runtime.catchUndelivered(x2, "Oops: entry Failed", "logic")
                            }
                        }
                        state.code = event.code
                        state.details = Runtime.jsonMarshal(event.payload)
                    }
                }
            }
            .onDisappear {
                x6?()
                x6 = nil
            }
    }
}
--- Sources/ScreenKit/DslScreenKitIosPlainScreenKit/App/Router.swift
                .environment(\.navigationLayer, layer?.id)
--- Sources/ScreenKit/DslScreenKitIosPlainScreenKit/App/ScreenKitApp.swift
                .modifier(ErrorSubscriptions())
--- Sources/ScreenKit/DslScreenKitIosPlainScreenKit/App/ScreenStates.swift
import SwiftUI

/// The live states of the shown instances of one screen, the latest shown last.
@MainActor
final class HeldStates<Value> {
    private var shown: [(key: Int, state: Binding<Value>)] = []
    private var nextKey = 0

    /// Holds `state` as the latest shown instance; the key it answers releases it.
    func hold(_ state: Binding<Value>) -> Int {
        nextKey += 1
        shown.append((key: nextKey, state: state))
        return nextKey
    }

    func release(_ key: Int) {
        shown.removeAll { held in
            held.key == key
        }
    }

    /// The state an entry of the screen works on for one run: the live state of the latest shown
    /// instance, else a copy of `initial` no screen draws.
    func entryState(_ initial: Value) -> EntryState<Value> {
        EntryState(live: shown.last?.state, copy: initial)
    }
}

/// The state an entry works on for one run.
@MainActor
final class EntryState<Value> {
    private let live: Binding<Value>?
    private var copy: Value

    init(live: Binding<Value>?, copy: Value) {
        self.live = live
        self.copy = copy
    }

    var value: Value {
        get {
            if let live {
                return live.wrappedValue
            }
            return copy
        }
        set {
            if let live {
                live.wrappedValue = newValue
            } else {
                copy = newValue
            }
        }
    }
}

/// Holds the state of a screen in `held` from the appearance of the screen to its disappearance;
/// once held, it releases the event queue the handler that opened the screen holds.
struct HoldState<Value>: ViewModifier {
    let held: HeldStates<Value>
    let state: Binding<Value>
    @SwiftUI.State private var key = 0
    @Environment(\.navigationLayer) private var layer
    @Environment(Navigation.self) private var navigation

    func body(content: Content) -> some View {
        content
            .onAppear {
                key = held.hold(state)
                if let layer {
                    navigation.release(layer: layer)
                }
            }
            .onDisappear {
                held.release(key)
            }
    }
}

/// The live state of every screen an entry of the app reaches already shown, by the screen:
/// what the entry writes is what the screen draws.
@MainActor
enum ScreenStates {
    static let Oops = HeldStates<Screens.Oops.State>()
}
--- Sources/ScreenKit/DslScreenKitIosPlainScreenKit/Screens/Screens.Oops.swift
            .modifier(HoldState(held: ScreenStates.Oops, state: $state))
```
Imports: import DslScreenKitIosLogicFrontend; import Foundation; import PrimeGraphCore; import Runtime; import SwiftUI
Runtime helpers: catchUndelivered, handlerTask, jsonCanonical, jsonDecoder, jsonEncoder, jsonMarshal, jsonTypeName, logError, matchesFormat, onCaughtError, parseInstant, swift, textPrecedes, validationError
##### screen.entry.unhandledError (Oops.Failed (dsl-screen-kit-android-plain))
DSL:
```
entry:
  - name: Failed
    source:
      kind: unhandledError
    logic:
      call: dsl-screen-kit-android-logic.yaml#/ReportFailure
      input: '${{ "code": event.code, "place": event.place }}'
      callbacks: {}
    assign:
      - path: code
        value: ${event.code}
      - path: details
        value: ${json.marshal(event.payload)}
    routes: []
```
Kotlin / compose:
```
--- src/main/kotlin/runtime/Runtime.kt
import java.math.BigDecimal
...
fun Runtime.jsonWireValue(value: Any?): Any? = when (value) {
    is DslErrorView<*> -> kotlin.collections.mapOf(
        "code" to value.code,
        "payload" to jsonWireValue(value.payload),
    )
    is kotlin.collections.Map<*, *> ->
        value.entries.associate { (k, v) -> k.toString() to jsonWireValue(v) }
    is kotlin.collections.List<*> -> value.map { jsonWireValue(it) }
    else -> value
}

fun Runtime.jsonMarshal(value: Any?): String =
    runCatching {
        jsonText(jsonElementOfAny(jsonWireValue(value)))
    }.getOrElse {
        logError("[dsl] json.marshal could not encode the value: $it")
        "null"
    }

fun Runtime.jsonText(element: kotlinx.serialization.json.JsonElement): String =
    when (element) {
        is kotlinx.serialization.json.JsonObject -> element.entries
            .sortedWith(compareBy(textOrder()) { it.key })
            .joinToString(",", "{", "}") { (key, item) ->
                kotlinx.serialization.json.JsonPrimitive(key).toString() + ":" + jsonText(item)
            }
        is kotlinx.serialization.json.JsonArray ->
            element.joinToString(",", "[", "]") { jsonText(it) }
        is kotlinx.serialization.json.JsonPrimitive -> jsonPrimitiveText(element)
    }

fun Runtime.jsonPrimitiveText(element: kotlinx.serialization.json.JsonPrimitive): String {
    val content = element.content
    if (element.isString || element is kotlinx.serialization.json.JsonNull) {
        return element.toString()
    }
    if (content.none { it == '.' || it == 'e' || it == 'E' }) {
        return content
    }
    val number = content.toDoubleOrNull() ?: return content
    return if (number.isFinite()) jsonNumberText(number) else "null"
}

fun Runtime.jsonNumberText(value: Double): String {
    if (value == 0.0) {
        return "0"
    }
    val text = kotlin.math.abs(value).toString()
    val cut = text.indexOfFirst { it == 'E' || it == 'e' }
    val mantissa = if (cut < 0) text else text.substring(0, cut)
    val exponent = if (cut < 0) 0 else text.substring(cut + 1).toInt()
    val whole = mantissa.substringBefore('.')
    val digits = whole + mantissa.substringAfter('.', "")
    val significant = digits.trimStart('0')
    val point = whole.length + exponent - (digits.length - significant.length)
    val (shortest, shortestPoint) =
        jsonOneDigit(kotlin.math.abs(value), significant.trimEnd('0'), point)
    val sign = if (value < 0) "-" else ""
    return sign + jsonPlacePoint(shortest, shortestPoint)
}

// `Double.toString` writes at least two significant digits, so a double one
// digit already names (`5e-324`, written `4.9E-324`) is put back on that digit:
// of the one-digit neighbours that read back as the same double, the closer.
fun Runtime.jsonOneDigit(value: Double, digits: String, point: Int): Pair<String, Int> {
    if (digits.length != 2) {
        return digits to point
    }
    val low = digits.substring(0, 1).toInt()
    val candidates = listOf(
        low.toString() to point,
        if (low == 9) "1" to point + 1 else (low + 1).toString() to point,
    )
    val exact = java.math.BigDecimal(value)
    return candidates
        .map { (d, p) -> Triple(d, p, java.math.BigDecimal("0." + d).scaleByPowerOfTen(p)) }
        .filter { (_, _, decimal) -> decimal.toDouble() == value }
        .minByOrNull { (_, _, decimal) -> decimal.subtract(exact).abs() }
        ?.let { (d, p, _) -> d to p }
        ?: (digits to point)
}

fun Runtime.jsonPlacePoint(digits: String, point: Int): String {
    val count = digits.length
    return when {
        point in count..21 -> digits + "0".repeat(point - count)
        point in 1..21 -> digits.substring(0, point) + "." + digits.substring(point)
        point in -5..0 -> "0." + "0".repeat(-point) + digits
        else -> {
            val exponent = point - 1
            val head = if (count > 1) digits.substring(0, 1) + "." + digits.substring(1) else digits
            head + "e" + (if (exponent >= 0) "+" else "-") + kotlin.math.abs(exponent)
        }
    }
}

fun Runtime.logError(message: Any?) {
    System.err.println(message)
}
...
fun Runtime.textCompare(a: String, b: String): Int {
    val n = minOf(a.length, b.length)
    for (i in 0 until n) {
        val x = a.codePointAt(i)
        val y = b.codePointAt(i)
        if (x != y) {
            return x - y
        }
    }
    return a.length - b.length
}

fun Runtime.textOrder(): Comparator<String> = Comparator { a, b -> textCompare(a, b) }
--- src/main/kotlin/screen-kit/DslScreenKitAndroidPlainScreenKit/app/App.kt
                    ErrorSubscriptions()
--- src/main/kotlin/screen-kit/DslScreenKitAndroidPlainScreenKit/app/Errors.kt
package com.github.primegraph.dslscreenkitandroidplainscreenkit.DslScreenKitAndroidPlainScreenKit.screen_kit.app

import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.setValue
import com.github.primegraph.core.runtime.*
import com.github.primegraph.dslscreenkitandroidplainscreenkit.DslScreenKitAndroidPlainScreenKit.screen_kit.screens.Oops
import com.github.primegraph.dslscreenkitandroidplainscreenkit.runtime.*
import com.github.primegraph.dslscreenkitandroidplainscreenkit.runtime.catchUndelivered
import com.github.primegraph.dslscreenkitandroidplainscreenkit.runtime.enqueueEvent
import com.github.primegraph.dslscreenkitandroidplainscreenkit.runtime.onCaughtError
import java.time.OffsetDateTime
import kotlinx.serialization.Contextual
import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.decodeFromJsonElement
import kotlinx.serialization.json.encodeToJsonElement

object ErrorSubscriptions {
    /**
     * 
     *
     * @param code The code of the error
     * @param payload The payload the error was raised with, of no declared type
     * @param place The handler or the element the error arose in
     * @param step The step of the handler it arose at: logic, assign <path>, route <n>, ...
     * @param time When the package caught it
     */
    @Serializable

    data class UnhandledErrorEvent (

        /* The code of the error */
        @SerialName(value = "code")
        val code: kotlin.String,

        /* The payload the error was raised with, of no declared type */
        @Contextual @SerialName(value = "payload")
        val payload: kotlin.Any?,

        /* The handler or the element the error arose in */
        @SerialName(value = "place")
        val place: kotlin.String,

        /* The step of the handler it arose at: logic, assign <path>, route <n>, ... */
        @SerialName(value = "step")
        val step: kotlin.String,

        /* When the package caught it */
        @Contextual @SerialName(value = "time")
        val time: java.time.OffsetDateTime

    ) {

        fun toJson(): String = ktJson.encodeToString(this)

        companion object {
            fun fromJson(text: String): UnhandledErrorEvent =
                ktJson.decodeFromJsonElement(integralJson(text))
        }

    }

    /**
     * The zero value of UnhandledErrorEvent: every required field at the zero of its
     * own type, every optional field absent.
     */
    internal fun zeroUnhandledErrorEvent(): UnhandledErrorEvent = UnhandledErrorEvent(
        code = "",
        payload = null,
        place = "",
        step = "",
        time = java.time.Instant.EPOCH.atOffset(java.time.ZoneOffset.UTC),
    )

    /**
     * Asserts the JSON wire form of UnhandledErrorEvent against its declared schema. Raises a
     * VALIDATION_FAILED DslError carrying the offending path on the first mismatch.
     */
    internal fun validateUnhandledErrorEvent(value: JsonElement, path: String = "#") {
        Validators.check1(value, path)
    }

    /**
     * Reports whether the JSON wire form of UnhandledErrorEvent satisfies its declared schema.
     * Asserts exactly what [validateUnhandledErrorEvent] asserts, by calling it.
     */
    internal fun instanceOfUnhandledErrorEvent(value: JsonElement): Boolean =
        try {
            validateUnhandledErrorEvent(value)
            true
        } catch (e: DslThrow) {
            false
        }

    internal object Validators {
        fun check1(value: JsonElement, path: String) {
            if (value !is JsonObject) {
                fail(path, "object", kindOf(value))
            }
            if (!value.containsKey("code")) {
                fail("$path/code", "required", "absent")
            }
            if (!value.containsKey("payload")) {
                fail("$path/payload", "required", "absent")
            }
            if (!value.containsKey("place")) {
                fail("$path/place", "required", "absent")
            }
            if (!value.containsKey("step")) {
                fail("$path/step", "required", "absent")
            }
            if (!value.containsKey("time")) {
                fail("$path/time", "required", "absent")
            }
            value["code"]?.let { check2(it, "$path/code") }
            value["place"]?.let { check3(it, "$path/place") }
            value["step"]?.let { check4(it, "$path/step") }
            value["time"]?.let { check5(it, "$path/time") }
            for (key in value.keys) {
                if (key !in setOf("code", "payload", "place", "step", "time")) {
                    fail("$path/$key", "no additional property", "present")
                }
            }
        }

        fun check2(value: JsonElement, path: String) {
            if (value !is JsonPrimitive || !value.isString) {
                fail(path, "string", kindOf(value))
            }
        }

        fun check3(value: JsonElement, path: String) {
            if (value !is JsonPrimitive || !value.isString) {
                fail(path, "string", kindOf(value))
            }
        }

        fun check4(value: JsonElement, path: String) {
            if (value !is JsonPrimitive || !value.isString) {
                fail(path, "string", kindOf(value))
            }
        }

        fun check5(value: JsonElement, path: String) {
            if (value !is JsonPrimitive || !value.isString) {
                fail(path, "string", kindOf(value))
            }
            if (!isDateTime(value.content)) {
                fail(path, "format date-time", "string")
            }
        }

        private fun isDateTime(text: String): Boolean =
            kotlin.runCatching { OffsetDateTime.parse(text) }.isSuccess

        private fun kindOf(value: JsonElement): String = when {
            value is JsonNull -> "null"
            value is JsonObject -> "object"
            value is JsonArray -> "array"
            value is JsonPrimitive && value.isString -> "string"
            else -> "primitive"
        }

        private fun fail(path: String, expected: String, actual: String): Nothing =
            throw DslThrow(
                DslError(
                    code = "VALIDATION_FAILED",
                    payload = mapOf("path" to path, "expected" to expected, "actual" to actual),
                ),
            )

        /**
         * The enum failure, its expectation composed from the allowed member set so
         * the emitted check carries the members as a list rather than one string.
         */
        private fun failEnum(
            path: String,
            allowed: kotlin.collections.Set<String>,
            actual: String,
        ): Nothing =
            fail(path, "enum: " + allowed.joinToString("|"), actual)
    }

    /**
     * Opens the screen of the unhandled-error entry on top of what is shown for every error the
     * package catches while the app is composed, then runs the chain of the entry on that
     * screen; each is an event of its own, the chain starting once the screen holds its state.
     */
    @Composable
    operator fun invoke() {
        val navigation = LocalNavigation.current
        DisposableEffect(Unit) {
            val x8 = onCaughtError { x9 ->
                val x10 = ktJson.encodeToJsonElement(
                    UnhandledErrorEvent(
                        code = x9.error.code,
                        payload = x9.error.payload,
                        place = x9.place,
                        step = x9.step,
                        time = x9.time,
                    ),
                )
                enqueueEvent(navigation.scope) {
                    var error: DslErrorView<Any?>? = null
                    try {
                        navigation.open(NavigationTarget(
                            screen = "Oops",
                            input = Oops.Input(),
                            callbacks = Oops.Callbacks(),
                            presentation = "push",
                            transition = NavigationTransition(
                                kind = "platformDefault",
                                duration = 300,
                                curve = "easeInAndOut",
                            ),
                        ), NavigationOwner.Top)
                    } catch (x1: Throwable) {
                        if (x1 is kotlinx.coroutines.CancellationException) {
                            throw x1
                        }
                        if (error == null) {
                            error = catchUndelivered(x1, "Oops: entry Failed", "route")
                        }
                    }
                }
                enqueueEvent(navigation.scope) {
                    val x6 = x10
                    var state by ScreenStates.Oops.entryState(
                        ktJson.decodeFromJsonElement<Oops.State>(
                            integralJson("{\"code\":\"\",\"details\":\"\"}"),
                        ),
                    )
                    var error: DslErrorView<Any?>? = null
                    var event = zeroUnhandledErrorEvent()
                    try {
                        validateUnhandledErrorEvent(x6, "event")
                        event = ktJson.decodeFromJsonElement<UnhandledErrorEvent>(x6)
                    } catch (x7: Throwable) {
                        if (x7 is kotlinx.coroutines.CancellationException) {
                            throw x7
                        }
                        if (error == null) {
                            error = catchUndelivered(x7, "Oops: entry Failed", "seam")
                        }
                    }
                    try {
                        val x4 = ktJson
                            .decodeFromJsonElement<com.github.primegraph.dslscreenkitandroidplainscreenkit.DslScreenKitAndroidLogicFrontend.frontend.ReportFailure.Input>(
                                integralJson(
                                    jsonElementOfAny(
                                        mapOf<String, Any?>(
                                            "code" to event.code,
                                            "place" to event.place,
                                        ),
                                    ),
                                ),
                            )
                        com.github.primegraph.dslscreenkitandroidplainscreenkit
                            .DslScreenKitAndroidLogicFrontend.frontend
                                .ReportFailure(
                            x4,
                        )
                    } catch (x5: Throwable) {
                        if (x5 is kotlinx.coroutines.CancellationException) {
                            throw x5
                        }
                        if (error == null) {
                            error = catchUndelivered(x5, "Oops: entry Failed", "logic")
                        }
                    }
                    try {
                        state = state.copy(code = event.code)
                    } catch (x2: Throwable) {
                        if (x2 is kotlinx.coroutines.CancellationException) {
                            throw x2
                        }
                        if (error == null) {
                            error = catchUndelivered(x2, "Oops: entry Failed", "assign code")
                        }
                    }
                    try {
                        state = state.copy(details = Runtime.jsonMarshal(event.payload))
                    } catch (x3: Throwable) {
                        if (x3 is kotlinx.coroutines.CancellationException) {
                            throw x3
                        }
                        if (error == null) {
                            error = catchUndelivered(x3, "Oops: entry Failed", "assign details")
                        }
                    }
                }
            }
            onDispose { x8() }
        }
    }
}
--- src/main/kotlin/screen-kit/DslScreenKitAndroidPlainScreenKit/app/Router.kt
        CompositionLocalProvider(LocalNavigationLayer provides layer.key) {
            Oops(layer.target.input as Oops.Input, layer.target.callbacks as Oops.Callbacks)
        }
--- src/main/kotlin/screen-kit/DslScreenKitAndroidPlainScreenKit/app/ScreenStates.kt
    val Oops =
        HeldStates<com.github.primegraph.dslscreenkitandroidplainscreenkit.DslScreenKitAndroidPlainScreenKit.screen_kit.screens.Oops.State>()
--- src/main/kotlin/screen-kit/DslScreenKitAndroidPlainScreenKit/screens/Oops.kt
import com.github.primegraph.dslscreenkitandroidplainscreenkit.DslScreenKitAndroidPlainScreenKit.screen_kit.app.ScreenStates
...
import com.github.primegraph.dslscreenkitandroidplainscreenkit.DslScreenKitAndroidPlainScreenKit.screen_kit.app.rememberHeldState
...
        var state by rememberHeldState(ScreenStates.Oops) {
```
Imports: import java.math.BigDecimal; import androidx.compose.runtime.Composable; import androidx.compose.runtime.DisposableEffect; import androidx.compose.runtime.getValue; import androidx.compose.runtime.setValue; import com.github.primegraph.core.runtime.*; import com.github.primegraph.dslscreenkitandroidplainscreenkit.DslScreenKitAndroidPlainScreenKit.screen_kit.screens.Oops; import com.github.primegraph.dslscreenkitandroidplainscreenkit.runtime.*; import com.github.primegraph.dslscreenkitandroidplainscreenkit.runtime.catchUndelivered; import com.github.primegraph.dslscreenkitandroidplainscreenkit.runtime.enqueueEvent; import com.github.primegraph.dslscreenkitandroidplainscreenkit.runtime.onCaughtError; import java.time.OffsetDateTime; import kotlinx.serialization.Contextual; import kotlinx.serialization.SerialName; import kotlinx.serialization.Serializable; import kotlinx.serialization.encodeToString; import kotlinx.serialization.json.JsonArray; import kotlinx.serialization.json.JsonElement; import kotlinx.serialization.json.JsonNull; import kotlinx.serialization.json.JsonObject; import kotlinx.serialization.json.JsonPrimitive; import kotlinx.serialization.json.decodeFromJsonElement; import kotlinx.serialization.json.encodeToJsonElement; import androidx.compose.runtime.CompositionLocalProvider; import com.github.primegraph.dslscreenkitandroidplainscreenkit.DslScreenKitAndroidPlainScreenKit.screen_kit.app.ScreenStates; import com.github.primegraph.dslscreenkitandroidplainscreenkit.DslScreenKitAndroidPlainScreenKit.screen_kit.app.rememberHeldState
Runtime helpers: Composable, DisposableEffect, catchUndelivered, enqueueEvent, getValue, jsonMarshal, jsonNumberText, jsonOneDigit, jsonPlacePoint, jsonPrimitiveText, jsonText, jsonWireValue, kt, logError, onCaughtError, setValue, textCompare, textOrder

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen settings.title
Title of the screen; a JSON string literal or a `${...}` expression

#### Fields
- title: ScreenKitText, optional, nullable: true - Title of the screen; a JSON string literal or a `${...}` expression

##### ScreenKitText - Text the author sets: a JSON string literal such as `"Hello"` or a `${...}` DSL expression that evaluates to a string; bare unquoted text is not a value


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### screen.settings.title (Home.settings.title (dsl-screen-kit-web))
DSL:
```
settings:
  title: '"Shop"'
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/app/heads.tsx
import { HomeHead } from '../heads/Home.tsx';
...
  Home: HomeHead,
--- src/screen-kit/DslScreenKitWebScreenKit/heads/Home.tsx
import type { JSX } from 'react';

type Input = void;

export function HomeHead({ input }: { input: Input }): JSX.Element {
  return (
    <>
      <title>{"Shop"}</title>
    </>
  );
}
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Home.tsx
  useDocumentHead({
    language: null,
    title: "Shop",
    tags: [],
  });
```
Imports: import { HomeHead } from '../heads/Home.tsx';; import type { JSX } from 'react';; import { useDocumentHead } from '../app/document.tsx';

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-parity-android.yaml at ScrollParity:
```yaml
kind: screen
settings:
  safeArea: 'true'
  hideKeyboardOnTap: 'false'
  disableBack: 'false'
```

### screen settings.safeArea
Keeps the content inside the safe area of the device

#### Fields
- safeArea: ScreenKitBoolean, required - Keeps the content inside the safe area of the device

##### ScreenKitBoolean - A flag: `true`, `false` or a `${...}` DSL expression evaluating to a boolean


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### screen.settings.safeArea (Home.settings.safeArea (dsl-screen-kit-web))
DSL:
```
settings:
  safeArea: 'true'
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Home.tsx
      safeArea={true}
```
##### screen.settings.safeArea (Home.settings.safeArea (dsl-screen-kit-ios))
DSL:
```
settings:
  safeArea: 'true'
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/Screens/Screens.Home.swift
                safeArea: true,
```
##### screen.settings.safeArea (Home.settings.safeArea (dsl-screen-kit-android))
DSL:
```
settings:
  safeArea: 'true'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
            safeArea = true,
```

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.backgroundColor
Background color of the screen; a CSS color or a `${theme.colors.<slot>}` expression; null takes the theme background

#### Fields
- backgroundColor: ScreenKitColor, optional, nullable: true - Background color of the screen; a CSS color or a `${theme.colors.<slot>}` expression; null takes the theme background

##### ScreenKitColor - A color: a JSON string literal holding a CSS Color Level 4 color (`"#RRGGBB"`, `"#RRGGBBAA"`, `"rgb(...)"`, `"hsl(...)"`, a named color) or a `${...}` expression such as `${theme.colors.primary}`; theme colors resolve per color mode at compile time


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### screen.settings.backgroundColor (Home.settings.backgroundColor (dsl-screen-kit-web))
DSL:
```
settings:
  backgroundColor: ${theme.colors.primaryBackground}
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Home.tsx
    <SkScreen
      safeArea={true}
      background={"var(--sk-color-primaryBackground)"}
      hideKeyboardOnTap={true}
      disableBack={false}
    >
```
Imports: import { SkScreen } from '../elements/Screen.tsx';
##### screen.settings.backgroundColor (Home.settings.backgroundColor (dsl-screen-kit-ios))
DSL:
```
settings:
  backgroundColor: ${theme.colors.primaryBackground}
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/Screens/Screens.Home.swift
            .skScreen(
                safeArea: true,
                background: Runtime.parseColor(colors.primaryBackground),
                hideKeyboardOnTap: true,
                disableBack: false
            )
```
Runtime helpers: parseColor
##### screen.settings.backgroundColor (Home.settings.backgroundColor (dsl-screen-kit-android))
DSL:
```
settings:
  backgroundColor: ${theme.colors.primaryBackground}
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
            background = parseColor(colors.primaryBackground),
```
Imports: import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.parseColor

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.hideKeyboardOnTap
Hides the on-screen keyboard when the screen background is tapped

#### Fields
- hideKeyboardOnTap: ScreenKitBoolean, required - Hides the on-screen keyboard when the screen background is tapped

##### ScreenKitBoolean - A flag: `true`, `false` or a `${...}` DSL expression evaluating to a boolean


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### screen.settings.hideKeyboardOnTap (Home.settings.hideKeyboardOnTap (dsl-screen-kit-web))
DSL:
```
settings:
  hideKeyboardOnTap: 'true'
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Home.tsx
      hideKeyboardOnTap={true}
```
##### screen.settings.hideKeyboardOnTap (Home.settings.hideKeyboardOnTap (dsl-screen-kit-ios))
DSL:
```
settings:
  hideKeyboardOnTap: 'true'
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/Screens/Screens.Home.swift
                hideKeyboardOnTap: true,
```
##### screen.settings.hideKeyboardOnTap (Home.settings.hideKeyboardOnTap (dsl-screen-kit-android))
DSL:
```
settings:
  hideKeyboardOnTap: 'true'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
            hideKeyboardOnTap = true,
```

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.disableBack
Disables the platform back gesture and button on this screen

#### Fields
- disableBack: ScreenKitBoolean, required - Disables the platform back gesture and button on this screen

##### ScreenKitBoolean - A flag: `true`, `false` or a `${...}` DSL expression evaluating to a boolean


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### screen.settings.disableBack (Home.settings.disableBack (dsl-screen-kit-web))
DSL:
```
settings:
  disableBack: 'false'
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Home.tsx
      disableBack={false}
```
##### screen.settings.disableBack (Home.settings.disableBack (dsl-screen-kit-ios))
DSL:
```
settings:
  disableBack: 'false'
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/Screens/Screens.Home.swift
                disableBack: false
```
##### screen.settings.disableBack (Home.settings.disableBack (dsl-screen-kit-android))
DSL:
```
settings:
  disableBack: 'false'
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Home.kt
            disableBack = false,
```

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.permissions
Device permissions the screen declares; only iOS and Android request them, a web screen declares none

#### Fields
- permissions: ScreenKitPermissionRequestsList, optional - Device permissions the screen declares; only iOS and Android request them, a web screen declares none

##### ScreenKitPermissionRequestsList - Permissions a screen declares


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### screen.settings.permissions (Home.settings.permissions (dsl-screen-kit-ios))
DSL:
```
settings:
  permissions:
    - permission: camera
      when: onEnter
```
Swift / swiftui:
```
--- App/App/Info.plist
	<key>NSCameraUsageDescription</key>
	<string>Scan the products you want to add to the basket</string>
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
        case "camera":
            return await requestCamera()
...
private func requestCamera() async -> String {
#if os(iOS)
    let granted = await AVCaptureDevice.requestAccess(for: .video)
    return granted ? "granted" : "denied"
#else
    return "unavailable"
#endif
}
...
}

/// Requests the permissions `Home` declares on enter, each time it appears.
struct HomeEnterPermissions: ViewModifier {
    @Environment(Permissions.self) private var permissions

    func body(content: Content) -> some View {
        content
            .onAppear {
                permissions.request(["camera"])
            }
    }
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Router.swift
            .modifier(HomeEnterPermissions())
```
##### screen.settings.permissions (Home.settings.permissions microphone (dsl-screen-kit-ios))
DSL:
```
settings:
  permissions:
    - permission: microphone
      when: onEnter
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
                permissions.request(["camera", "microphone"])
```
##### screen.settings.permissions (Home.settings.permissions photos (dsl-screen-kit-ios))
DSL:
```
settings:
  permissions:
    - permission: photos
      when: onEnter
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
                permissions.request(["camera", "photos"])
```
##### screen.settings.permissions (Home.settings.permissions photosAddOnly (dsl-screen-kit-ios))
DSL:
```
settings:
  permissions:
    - permission: photosAddOnly
      when: onEnter
```
Swift / swiftui:
```
--- App/App/Info.plist
	<key>NSPhotoLibraryAddUsageDescription</key>
	<string>Scan the products you want to add to the basket</string>
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
        case "photosAddOnly":
            return await requestPhotosAddOnly()
...
private func requestPhotosAddOnly() async -> String {
#if os(iOS)
    switch await PHPhotoLibrary.requestAuthorization(for: .addOnly) {
    case .authorized:
        return "granted"
    case .limited:
        return "limited"
    case .restricted:
        return "restricted"
    default:
        return "denied"
    }
#else
    return "unavailable"
#endif
}
...
                permissions.request(["camera", "photosAddOnly"])
```
##### screen.settings.permissions (Home.settings.permissions location (dsl-screen-kit-ios))
DSL:
```
settings:
  permissions:
    - permission: location
      when: onEnter
```
Swift / swiftui:
```
--- App/App/Info.plist
	<key>NSLocationWhenInUseUsageDescription</key>
	<string>Scan the products you want to add to the basket</string>
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
#if canImport(CoreLocation)
import CoreLocation
#endif
...
        case "location":
            return await requestLocation()
...
private func requestLocation() async -> String {
#if os(iOS)
    let status = await LocationAuthorization().request(always: false)
    switch status {
    case .authorizedAlways, .authorizedWhenInUse:
        return "granted"
    case .restricted:
        return "restricted"
    default:
        return "denied"
    }
#else
    return "unavailable"
#endif
}

#if os(iOS)
/// The location authorization asked of the location manager, answered by its delegate.
@MainActor
private final class LocationAuthorization: NSObject, CLLocationManagerDelegate {
    private let manager = CLLocationManager()
    private var continuation: CheckedContinuation<CLAuthorizationStatus, Never>?

    func request(always: Bool) async -> CLAuthorizationStatus {
        guard manager.authorizationStatus == .notDetermined else {
            return manager.authorizationStatus
        }
        return await withCheckedContinuation { continuation in
            self.continuation = continuation
            manager.delegate = self
            if always {
                manager.requestAlwaysAuthorization()
            } else {
                manager.requestWhenInUseAuthorization()
            }
        }
    }

    nonisolated func locationManagerDidChangeAuthorization(_ manager: CLLocationManager) {
        let status = manager.authorizationStatus
        Task { @MainActor in
            self.resume(status)
        }
    }

    private func resume(_ status: CLAuthorizationStatus) {
        guard status != .notDetermined, let continuation else {
            return
        }
        self.continuation = nil
        continuation.resume(returning: status)
    }
}
#endif
...
                permissions.request(["camera", "location"])
```
Imports: import CoreLocation
##### screen.settings.permissions (Home.settings.permissions locationAlways (dsl-screen-kit-ios))
DSL:
```
settings:
  permissions:
    - permission: locationAlways
      when: onEnter
```
Swift / swiftui:
```
--- App/App/Info.plist
	<key>NSLocationAlwaysAndWhenInUseUsageDescription</key>
	<string>Scan the products you want to add to the basket</string>
	<key>NSLocationWhenInUseUsageDescription</key>
	<string>Scan the products you want to add to the basket</string>
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
#if canImport(CoreLocation)
import CoreLocation
#endif
...
        case "locationAlways":
            return await requestLocationAlways()
...
private func requestLocationAlways() async -> String {
#if os(iOS)
    let status = await LocationAuthorization().request(always: true)
    switch status {
    case .authorizedAlways:
        return "granted"
    case .authorizedWhenInUse:
        return "limited"
    case .restricted:
        return "restricted"
    default:
        return "denied"
    }
#else
    return "unavailable"
#endif
}

#if os(iOS)
/// The location authorization asked of the location manager, answered by its delegate.
@MainActor
private final class LocationAuthorization: NSObject, CLLocationManagerDelegate {
    private let manager = CLLocationManager()
    private var continuation: CheckedContinuation<CLAuthorizationStatus, Never>?

    func request(always: Bool) async -> CLAuthorizationStatus {
        guard manager.authorizationStatus == .notDetermined else {
            return manager.authorizationStatus
        }
        return await withCheckedContinuation { continuation in
            self.continuation = continuation
            manager.delegate = self
            if always {
                manager.requestAlwaysAuthorization()
            } else {
                manager.requestWhenInUseAuthorization()
            }
        }
    }

    nonisolated func locationManagerDidChangeAuthorization(_ manager: CLLocationManager) {
        let status = manager.authorizationStatus
        Task { @MainActor in
            self.resume(status)
        }
    }

    private func resume(_ status: CLAuthorizationStatus) {
        guard status != .notDetermined, let continuation else {
            return
        }
        self.continuation = nil
        continuation.resume(returning: status)
    }
}
#endif
...
                permissions.request(["camera", "locationAlways"])
```
Imports: import CoreLocation
##### screen.settings.permissions (Home.settings.permissions contacts (dsl-screen-kit-ios))
DSL:
```
settings:
  permissions:
    - permission: contacts
      when: onEnter
```
Swift / swiftui:
```
--- App/App/Info.plist
	<key>NSContactsUsageDescription</key>
	<string>Scan the products you want to add to the basket</string>
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
#if canImport(Contacts)
import Contacts
#endif
...
        case "contacts":
            return await requestContacts()
...
private func requestContacts() async -> String {
#if os(iOS)
    let granted = (try? await CNContactStore().requestAccess(for: .contacts)) == true
    return granted ? "granted" : "denied"
#else
    return "unavailable"
#endif
}
...
                permissions.request(["camera", "contacts"])
```
Imports: import Contacts
##### screen.settings.permissions (Home.settings.permissions calendar (dsl-screen-kit-ios))
DSL:
```
settings:
  permissions:
    - permission: calendar
      when: onEnter
```
Swift / swiftui:
```
--- App/App/Info.plist
	<key>NSCalendarsFullAccessUsageDescription</key>
	<string>Scan the products you want to add to the basket</string>
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
#if canImport(EventKit)
import EventKit
#endif
...
        case "calendar":
            return await requestCalendar()
...
private func requestCalendar() async -> String {
#if os(iOS)
    let granted = (try? await EKEventStore().requestFullAccessToEvents()) == true
    return granted ? "granted" : "denied"
#else
    return "unavailable"
#endif
}
...
                permissions.request(["camera", "calendar"])
```
Imports: import EventKit
##### screen.settings.permissions (Home.settings.permissions reminders (dsl-screen-kit-ios))
DSL:
```
settings:
  permissions:
    - permission: reminders
      when: onEnter
```
Swift / swiftui:
```
--- App/App/Info.plist
	<key>NSRemindersFullAccessUsageDescription</key>
	<string>Scan the products you want to add to the basket</string>
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
#if canImport(EventKit)
import EventKit
#endif
...
        case "reminders":
            return await requestReminders()
...
private func requestReminders() async -> String {
#if os(iOS)
    let granted = (try? await EKEventStore().requestFullAccessToReminders()) == true
    return granted ? "granted" : "denied"
#else
    return "unavailable"
#endif
}
...
                permissions.request(["camera", "reminders"])
```
Imports: import EventKit
##### screen.settings.permissions (Home.settings.permissions notifications (dsl-screen-kit-ios))
DSL:
```
settings:
  permissions:
    - permission: notifications
      when: onEnter
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
#if canImport(UserNotifications)
import UserNotifications
#endif
...
        case "notifications":
            return await requestNotifications()
...
private func requestNotifications() async -> String {
#if os(iOS)
    let granted = (try? await UNUserNotificationCenter.current()
        .requestAuthorization(options: [.alert, .badge, .sound])) ==
        true
    return granted ? "granted" : "denied"
#else
    return "unavailable"
#endif
}
...
                permissions.request(["camera", "notifications"])
```
Imports: import UserNotifications
##### screen.settings.permissions (Home.settings.permissions bluetooth (dsl-screen-kit-ios))
DSL:
```
settings:
  permissions:
    - permission: bluetooth
      when: onEnter
```
Swift / swiftui:
```
--- App/App/Info.plist
	<key>NSBluetoothAlwaysUsageDescription</key>
	<string>Scan the products you want to add to the basket</string>
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
#if canImport(CoreBluetooth)
import CoreBluetooth
#endif
...
        case "bluetooth":
            return await requestBluetooth()
...
private func requestBluetooth() async -> String {
#if os(iOS)
    switch await BluetoothAuthorization().request() {
    case .allowedAlways:
        return "granted"
    case .restricted:
        return "restricted"
    default:
        return "denied"
    }
#else
    return "unavailable"
#endif
}

#if os(iOS)
/// The Bluetooth authorization asked by starting a central manager, answered by its delegate.
@MainActor
private final class BluetoothAuthorization: NSObject, CBCentralManagerDelegate {
    private var manager: CBCentralManager?
    private var continuation: CheckedContinuation<CBManagerAuthorization, Never>?

    func request() async -> CBManagerAuthorization {
        guard CBManager.authorization == .notDetermined else {
            return CBManager.authorization
        }
        return await withCheckedContinuation { continuation in
            self.continuation = continuation
            manager = CBCentralManager(delegate: self, queue: nil)
        }
    }

    nonisolated func centralManagerDidUpdateState(_ central: CBCentralManager) {
        Task { @MainActor in
            self.resume(CBManager.authorization)
        }
    }

    private func resume(_ authorization: CBManagerAuthorization) {
        guard authorization != .notDetermined, let continuation else {
            return
        }
        self.continuation = nil
        continuation.resume(returning: authorization)
    }
}
#endif
...
                permissions.request(["camera", "bluetooth"])
```
Imports: import CoreBluetooth
##### screen.settings.permissions (Home.settings.permissions tracking (dsl-screen-kit-ios))
DSL:
```
settings:
  permissions:
    - permission: tracking
      when: onEnter
```
Swift / swiftui:
```
--- App/App/Info.plist
	<key>NSUserTrackingUsageDescription</key>
	<string>Scan the products you want to add to the basket</string>
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
#if canImport(AppTrackingTransparency)
import AppTrackingTransparency
#endif
...
        case "tracking":
            return await requestTracking()
...
private func requestTracking() async -> String {
#if os(iOS)
    switch await ATTrackingManager.requestTrackingAuthorization() {
    case .authorized:
        return "granted"
    case .restricted:
        return "restricted"
    default:
        return "denied"
    }
#else
    return "unavailable"
#endif
}
...
                permissions.request(["camera", "tracking"])
```
Imports: import AppTrackingTransparency
##### screen.settings.permissions (Home.settings.permissions biometrics (dsl-screen-kit-ios))
DSL:
```
settings:
  permissions:
    - permission: biometrics
      when: onEnter
```
Swift / swiftui:
```
--- App/App/Info.plist
	<key>NSFaceIDUsageDescription</key>
	<string>Scan the products you want to add to the basket</string>
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
#if canImport(LocalAuthentication)
import LocalAuthentication
#endif
...
        case "biometrics":
            return await requestBiometrics()
...
private func requestBiometrics() async -> String {
#if os(iOS)
    let context = LAContext()
    let policy = LAPolicy.deviceOwnerAuthenticationWithBiometrics
    guard context.canEvaluatePolicy(policy, error: nil) else {
        return "unavailable"
    }
    let granted =
        (try? await context.evaluatePolicy(
            policy,
            localizedReason: "Scan the products you want to add to the basket"
        )) ==
            true
    return granted ? "granted" : "denied"
#else
    return "unavailable"
#endif
}
...
                permissions.request(["camera", "biometrics"])
```
Imports: import LocalAuthentication
##### screen.settings.permissions (Home.settings.permissions speech (dsl-screen-kit-ios))
DSL:
```
settings:
  permissions:
    - permission: speech
      when: onEnter
```
Swift / swiftui:
```
--- App/App/Info.plist
	<key>NSSpeechRecognitionUsageDescription</key>
	<string>Scan the products you want to add to the basket</string>
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
#if canImport(Speech)
import Speech
#endif
...
        case "speech":
            return await requestSpeech()
...
private func requestSpeech() async -> String {
#if os(iOS)
    let status = await withCheckedContinuation { continuation in
        SFSpeechRecognizer.requestAuthorization { status in
            continuation.resume(returning: status)
        }
    }
    switch status {
    case .authorized:
        return "granted"
    case .restricted:
        return "restricted"
    default:
        return "denied"
    }
#else
    return "unavailable"
#endif
}
...
                permissions.request(["camera", "speech"])
```
Imports: import Speech
##### screen.settings.permissions (Home.settings.permissions motion (dsl-screen-kit-ios))
DSL:
```
settings:
  permissions:
    - permission: motion
      when: onEnter
```
Swift / swiftui:
```
--- App/App/Info.plist
	<key>NSMotionUsageDescription</key>
	<string>Scan the products you want to add to the basket</string>
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
#if canImport(CoreMotion)
import CoreMotion
#endif
...
        case "motion":
            return await requestMotion()
...
private func requestMotion() async -> String {
#if os(iOS)
    guard CMMotionActivityManager.isActivityAvailable() else {
        return "unavailable"
    }
    let manager = CMMotionActivityManager()
    let now = Date()
    await withCheckedContinuation { (continuation: CheckedContinuation<Void, Never>) in
        manager.queryActivityStarting(from: now, to: now, to: .main) { _, _ in
            continuation.resume()
        }
    }
    switch CMMotionActivityManager.authorizationStatus() {
    case .authorized:
        return "granted"
    case .restricted:
        return "restricted"
    default:
        return "denied"
    }
#else
    return "unavailable"
#endif
}
...
                permissions.request(["camera", "motion"])
```
Imports: import CoreMotion
##### screen.settings.permissions (Home.settings.permissions health (dsl-screen-kit-ios))
DSL:
```
settings:
  permissions:
    - permission: health
      when: onEnter
```
Swift / swiftui:
```
--- App/App/Info.plist
	<key>NSHealthShareUsageDescription</key>
	<string>Scan the products you want to add to the basket</string>
	<key>NSHealthUpdateUsageDescription</key>
	<string>Scan the products you want to add to the basket</string>
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
        case "health":
            return await requestHealth()
...
private func requestHealth() async -> String {
    return "unavailable"
}
...
                permissions.request(["camera", "health"])
```
##### screen.settings.permissions (Home.settings.permissions mediaLibrary (dsl-screen-kit-ios))
DSL:
```
settings:
  permissions:
    - permission: mediaLibrary
      when: onEnter
```
Swift / swiftui:
```
--- App/App/Info.plist
	<key>NSAppleMusicUsageDescription</key>
	<string>Scan the products you want to add to the basket</string>
--- Sources/ScreenKit/DslScreenKitIosScreenKit/App/Permissions.swift
#if canImport(MediaPlayer)
import MediaPlayer
#endif
...
        case "mediaLibrary":
            return await requestMediaLibrary()
...
private func requestMediaLibrary() async -> String {
#if os(iOS)
    let status = await withCheckedContinuation { continuation in
        MPMediaLibrary.requestAuthorization { status in
            continuation.resume(returning: status)
        }
    }
    switch status {
    case .authorized:
        return "granted"
    case .restricted:
        return "restricted"
    default:
        return "denied"
    }
#else
    return "unavailable"
#endif
}
...
                permissions.request(["camera", "mediaLibrary"])
```
Imports: import MediaPlayer
##### screen.settings.permissions (Home.settings.permissions (dsl-screen-kit-android))
DSL:
```
settings:
  permissions:
    - permission: camera
      when: onEnter
```
Kotlin / compose:
```
--- src/main/AndroidManifest.xml
    <uses-permission android:name="android.permission.CAMERA" />
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
import androidx.compose.runtime.LaunchedEffect
...
    "camera" to listOf(
        ManifestPermission("android.permission.CAMERA", 1, null),
    ),
...
/** Requests the permissions `Home` declares on enter, each time it opens. */
@Composable
fun HomeEnterPermissions() {
    val permissions = LocalPermissions.current
    LaunchedEffect(Unit) {
        permissions.request(listOf("camera"))
    }
}
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Router.kt
    HomeEnterPermissions()
```
Imports: import androidx.compose.runtime.LaunchedEffect; import androidx.compose.runtime.Composable
Runtime helpers: LaunchedEffect
##### screen.settings.permissions (Home.settings.permissions microphone (dsl-screen-kit-android))
DSL:
```
settings:
  permissions:
    - permission: microphone
      when: onEnter
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
        permissions.request(listOf("camera", "microphone"))
```
##### screen.settings.permissions (Home.settings.permissions photos (dsl-screen-kit-android))
DSL:
```
settings:
  permissions:
    - permission: photos
      when: onEnter
```
Kotlin / compose:
```
--- src/main/AndroidManifest.xml
    <uses-permission android:name="android.permission.READ_MEDIA_IMAGES" />
    <uses-permission android:name="android.permission.READ_MEDIA_VIDEO" />
    <uses-permission android:name="android.permission.READ_MEDIA_VISUAL_USER_SELECTED" />
    <uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" android:maxSdkVersion="32" />
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
    "photos" to listOf(
        ManifestPermission("android.permission.READ_MEDIA_IMAGES", 33, null),
        ManifestPermission("android.permission.READ_MEDIA_VIDEO", 33, null),
        ManifestPermission("android.permission.READ_MEDIA_VISUAL_USER_SELECTED", 34, null),
        ManifestPermission("android.permission.READ_EXTERNAL_STORAGE", 1, 32),
    ),
...
        permissions.request(listOf("camera", "photos"))
```
##### screen.settings.permissions (Home.settings.permissions photosAddOnly (dsl-screen-kit-android))
DSL:
```
settings:
  permissions:
    - permission: photosAddOnly
      when: onEnter
```
Kotlin / compose:
```
--- src/main/AndroidManifest.xml
    <uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" android:maxSdkVersion="28" />
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
    "photosAddOnly" to listOf(
        ManifestPermission("android.permission.WRITE_EXTERNAL_STORAGE", 1, 28),
    ),
...
        permissions.request(listOf("camera", "photosAddOnly"))
```
##### screen.settings.permissions (Home.settings.permissions location (dsl-screen-kit-android))
DSL:
```
settings:
  permissions:
    - permission: location
      when: onEnter
```
Kotlin / compose:
```
--- src/main/AndroidManifest.xml
    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
    <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
    "location" to listOf(
        ManifestPermission("android.permission.ACCESS_FINE_LOCATION", 1, null),
        ManifestPermission("android.permission.ACCESS_COARSE_LOCATION", 1, null),
    ),
...
        permissions.request(listOf("camera", "location"))
```
##### screen.settings.permissions (Home.settings.permissions locationAlways (dsl-screen-kit-android))
DSL:
```
settings:
  permissions:
    - permission: locationAlways
      when: onEnter
```
Kotlin / compose:
```
--- src/main/AndroidManifest.xml
    <uses-permission android:name="android.permission.ACCESS_BACKGROUND_LOCATION" />
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
    "locationAlways" to listOf(
        ManifestPermission("android.permission.ACCESS_BACKGROUND_LOCATION", 29, null),
    ),
...
        permissions.request(listOf("camera", "locationAlways"))
```
##### screen.settings.permissions (Home.settings.permissions contacts (dsl-screen-kit-android))
DSL:
```
settings:
  permissions:
    - permission: contacts
      when: onEnter
```
Kotlin / compose:
```
--- src/main/AndroidManifest.xml
    <uses-permission android:name="android.permission.READ_CONTACTS" />
    <uses-permission android:name="android.permission.WRITE_CONTACTS" />
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
    "contacts" to listOf(
        ManifestPermission("android.permission.READ_CONTACTS", 1, null),
        ManifestPermission("android.permission.WRITE_CONTACTS", 1, null),
    ),
...
        permissions.request(listOf("camera", "contacts"))
```
##### screen.settings.permissions (Home.settings.permissions calendar (dsl-screen-kit-android))
DSL:
```
settings:
  permissions:
    - permission: calendar
      when: onEnter
```
Kotlin / compose:
```
--- src/main/AndroidManifest.xml
    <uses-permission android:name="android.permission.READ_CALENDAR" />
    <uses-permission android:name="android.permission.WRITE_CALENDAR" />
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
    "calendar" to listOf(
        ManifestPermission("android.permission.READ_CALENDAR", 1, null),
        ManifestPermission("android.permission.WRITE_CALENDAR", 1, null),
    ),
...
        permissions.request(listOf("camera", "calendar"))
```
##### screen.settings.permissions (Home.settings.permissions notifications (dsl-screen-kit-android))
DSL:
```
settings:
  permissions:
    - permission: notifications
      when: onEnter
```
Kotlin / compose:
```
--- src/main/AndroidManifest.xml
    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
    "notifications" to listOf(
        ManifestPermission("android.permission.POST_NOTIFICATIONS", 33, null),
    ),
...
        permissions.request(listOf("camera", "notifications"))
```
##### screen.settings.permissions (Home.settings.permissions bluetooth (dsl-screen-kit-android))
DSL:
```
settings:
  permissions:
    - permission: bluetooth
      when: onEnter
```
Kotlin / compose:
```
--- src/main/AndroidManifest.xml
    <uses-permission android:name="android.permission.BLUETOOTH_SCAN" />
    <uses-permission android:name="android.permission.BLUETOOTH_CONNECT" />
    <uses-permission android:name="android.permission.BLUETOOTH" android:maxSdkVersion="30" />
    <uses-permission android:name="android.permission.BLUETOOTH_ADMIN" android:maxSdkVersion="30" />
    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" android:maxSdkVersion="30" />
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
    "bluetooth" to listOf(
        ManifestPermission("android.permission.BLUETOOTH_SCAN", 31, null),
        ManifestPermission("android.permission.BLUETOOTH_CONNECT", 31, null),
        ManifestPermission("android.permission.BLUETOOTH", 1, 30),
        ManifestPermission("android.permission.BLUETOOTH_ADMIN", 1, 30),
        ManifestPermission("android.permission.ACCESS_FINE_LOCATION", 1, 30),
    ),
...
        permissions.request(listOf("camera", "bluetooth"))
```
##### screen.settings.permissions (Home.settings.permissions biometrics (dsl-screen-kit-android))
DSL:
```
settings:
  permissions:
    - permission: biometrics
      when: onEnter
```
Kotlin / compose:
```
--- src/main/AndroidManifest.xml
    <uses-permission android:name="android.permission.USE_BIOMETRIC" />
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
    "biometrics" to listOf(
        ManifestPermission("android.permission.USE_BIOMETRIC", 28, null),
    ),
...
        permissions.request(listOf("camera", "biometrics"))
```
##### screen.settings.permissions (Home.settings.permissions speech (dsl-screen-kit-android))
DSL:
```
settings:
  permissions:
    - permission: speech
      when: onEnter
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
    "speech" to listOf(
        ManifestPermission("android.permission.RECORD_AUDIO", 1, null),
    ),
...
        permissions.request(listOf("camera", "speech"))
```
##### screen.settings.permissions (Home.settings.permissions health (dsl-screen-kit-android))
DSL:
```
settings:
  permissions:
    - permission: health
      when: onEnter
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
    "health" to emptyList(),
...
        permissions.request(listOf("camera", "health"))
```
##### screen.settings.permissions (Home.settings.permissions localNetwork (dsl-screen-kit-android))
DSL:
```
settings:
  permissions:
    - permission: localNetwork
      when: onEnter
```
Kotlin / compose:
```
--- src/main/AndroidManifest.xml
    <uses-permission android:name="android.permission.ACCESS_LOCAL_NETWORK" />
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
    "localNetwork" to listOf(
        ManifestPermission("android.permission.ACCESS_LOCAL_NETWORK", 37, null),
    ),
...
        permissions.request(listOf("camera", "localNetwork"))
```
##### screen.settings.permissions (Home.settings.permissions mediaLibrary (dsl-screen-kit-android))
DSL:
```
settings:
  permissions:
    - permission: mediaLibrary
      when: onEnter
```
Kotlin / compose:
```
--- src/main/AndroidManifest.xml
    <uses-permission android:name="android.permission.READ_MEDIA_AUDIO" />
    <uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" android:maxSdkVersion="32" />
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
    "mediaLibrary" to listOf(
        ManifestPermission("android.permission.READ_MEDIA_AUDIO", 33, null),
        ManifestPermission("android.permission.READ_EXTERNAL_STORAGE", 1, 32),
    ),
...
        permissions.request(listOf("camera", "mediaLibrary"))
```
##### screen.settings.permissions (Home.settings.permissions activityRecognition (dsl-screen-kit-android))
DSL:
```
settings:
  permissions:
    - permission: activityRecognition
      when: onEnter
```
Kotlin / compose:
```
--- src/main/AndroidManifest.xml
    <uses-permission android:name="android.permission.ACTIVITY_RECOGNITION" />
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
    "activityRecognition" to listOf(
        ManifestPermission("android.permission.ACTIVITY_RECOGNITION", 29, null),
    ),
...
        permissions.request(listOf("camera", "activityRecognition"))
```
##### screen.settings.permissions (Home.settings.permissions nearbyWifi (dsl-screen-kit-android))
DSL:
```
settings:
  permissions:
    - permission: nearbyWifi
      when: onEnter
```
Kotlin / compose:
```
--- src/main/AndroidManifest.xml
    <uses-permission android:name="android.permission.NEARBY_WIFI_DEVICES" />
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/app/Permissions.kt
    "nearbyWifi" to listOf(
        ManifestPermission("android.permission.NEARBY_WIFI_DEVICES", 33, null),
    ),
...
        permissions.request(listOf("camera", "nearbyWifi"))
```

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.description
Web only: the page description search engines and link previews show; a JSON string literal or a `${...}` expression; null for none

#### Fields
- description: ScreenKitText, optional, nullable: true - Web only: the page description search engines and link previews show; a JSON string literal or a `${...}` expression; null for none

##### ScreenKitText - Text the author sets: a JSON string literal such as `"Hello"` or a `${...}` DSL expression that evaluates to a string; bare unquoted text is not a value


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### screen.settings.description (Settings.settings.description (dsl-screen-kit-web))
DSL:
```
settings:
  description: '"Preferences of the PrimeGraph shop"'
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/heads/Settings.tsx
      <meta name="description" content={"Preferences of the PrimeGraph shop"} data-screen-kit-head="" />
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Settings.tsx
          name: 'description',
          content: "Preferences of the PrimeGraph shop",
        },
        text: null,
      },
      {
        element: 'meta',
        attributes: {
```

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.metaTags
Web only: the meta tags of the page head, such as Open Graph tags

#### Fields
- metaTags: ScreenKitMetaTagsList, optional - Web only: the meta tags of the page head, such as Open Graph tags

##### ScreenKitMetaTagsList - Meta tags of a web page head


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### screen.settings.metaTags (Login.settings.metaTags (dsl-screen-kit-web))
DSL:
```
settings:
  metaTags:
    - key: '"httpEquiv"'
      name: content-security-policy
      content: '"upgrade-insecure-requests"'
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/heads/Login.tsx
      <meta httpEquiv={"content-security-policy"} content={"upgrade-insecure-requests"} data-screen-kit-head="" />
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Login.tsx
    tags: [
      {
        element: 'meta',
        attributes: {
          'http-equiv': "content-security-policy",
          content: "upgrade-insecure-requests",
        },
        text: null,
      },
    ],
```

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.canonical
Web only: the canonical URL of the page, emitted as `<link rel="canonical">`; an absolute http or https URL as a JSON string literal or a `${...}` expression; null for none

#### Fields
- canonical: ScreenKitText, optional, nullable: true - Web only: the canonical URL of the page, emitted as `<link rel="canonical">`; an absolute http or https URL as a JSON string literal or a `${...}` expression; null for none

##### ScreenKitText - Text the author sets: a JSON string literal such as `"Hello"` or a `${...}` DSL expression that evaluates to a string; bare unquoted text is not a value


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### screen.settings.canonical (Settings.settings.canonical (dsl-screen-kit-web))
DSL:
```
settings:
  canonical: '"https://example.com/settings"'
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/heads/Settings.tsx
      <link rel="canonical" href={"https://example.com/settings"} data-screen-kit-head="" />
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Settings.tsx
          rel: 'canonical',
          href: "https://example.com/settings",
        },
        text: null,
      },
      {
        element: 'link',
        attributes: {
```

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.alternates
Web only: the language versions of the page, each emitted as `<link rel="alternate" hreflang="..." href="...">`

#### Fields
- alternates: ScreenKitAlternateLinksList, optional - Web only: the language versions of the page, each emitted as `<link rel="alternate" hreflang="..." href="...">`

##### ScreenKitAlternateLinksList - Language versions of a web page


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### screen.settings.alternates (Settings.settings.alternates (dsl-screen-kit-web))
DSL:
```
settings:
  alternates:
    - language: '"de"'
      url: '"https://example.com/de/settings"'
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/heads/Settings.tsx
      <link rel="alternate" hrefLang={"de"} href={"https://example.com/de/settings"} data-screen-kit-head="" />
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Settings.tsx
        element: 'link',
        attributes: {
          rel: 'alternate',
          hreflang: "de",
          href: "https://example.com/de/settings",
        },
        text: null,
      },
      {
```

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.language
Web only: the BCP 47 language tag of the page, `<html lang>`, in place of the language of the app while the screen is the base page; a JSON string literal or a `${...}` expression; null keeps the language of the app

#### Fields
- language: ScreenKitText, optional, nullable: true - Web only: the BCP 47 language tag of the page, `<html lang>`, in place of the language of the app while the screen is the base page; a JSON string literal or a `${...}` expression; null keeps the language of the app

##### ScreenKitText - Text the author sets: a JSON string literal such as `"Hello"` or a `${...}` DSL expression that evaluates to a string; bare unquoted text is not a value


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### screen.settings.language (Login.settings.language (dsl-screen-kit-web))
DSL:
```
settings:
  language: '"en-GB"'
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/app/heads.tsx
import { LoginLanguage } from '../languages/Login.tsx';
...
  Login: LoginLanguage,
--- src/screen-kit/DslScreenKitWebScreenKit/languages/Login.tsx
import type { JSX } from 'react';

type Input = void;

export function LoginLanguage({ input }: { input: Input }): JSX.Element {
  return (
    <>{"en-GB"}</>
  );
}
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Login.tsx
    language: "en-GB",
```
Imports: import { LoginLanguage } from '../languages/Login.tsx';; import type { JSX } from 'react';

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.structuredData
Web only: the schema.org JSON-LD of the page, emitted as `<script type="application/ld+json">`; a JSON object literal or a `${...}` expression evaluating to an object; null for none

#### Fields
- structuredData: ScreenKitJsonValue, optional, nullable: true - Web only: the schema.org JSON-LD of the page, emitted as `<script type="application/ld+json">`; a JSON object literal or a `${...}` expression evaluating to an object; null for none

##### ScreenKitJsonValue - A value of a declared type: a JSON literal of any kind (object, list, string, number, boolean or null) or a `${...}` DSL expression, both typed against the declared schema


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### screen.settings.structuredData (Settings.settings.structuredData (dsl-screen-kit-web))
DSL:
```
settings:
  structuredData: '{ "@context": "https://schema.org", "@type": "WebPage" }'
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/heads/Settings.tsx
/** Structured data as the text of its script, no `<` ending the element early. */
function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
...
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd({
        '@context': "https://schema.org",
        '@type': "WebPage",
      }) }}
        data-screen-kit-head=""
      />
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Settings.tsx
      {
        element: 'script',
        attributes: {
          type: 'application/ld+json',
        },
        text: JSON.stringify({
          '@context': "https://schema.org",
          '@type': "WebPage",
        }),
      },
```

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen route.screen
One row of a route table; the first route whose condition holds wins Navigates to a screen

#### Facts
Part of ScreenKitRoute.

#### Fields
##### ScreenKitScreenTarget - Navigates to a screen
- kind: one of "screen", required
- screen: string, required - Reference to the target screen: #/Name or versionId.yaml#/Name
- input: string, required - DSL expression forming the target screen input
- callbacks: ScreenKitCallbackWiringDictionary, optional
- presentation: ScreenKitPresentationValue, required
- transition: ScreenKitTransition, optional, nullable: true - Transition into the target screen; null takes the theme default transition

##### ScreenKitCallbackWiringDictionary - Mapping of callee callback names to expressions resolving to callbacks in scope

##### ScreenKitPresentationValue - A ScreenKitPresentation member as a JSON string literal such as `"push"`, or a `${...}` DSL expression evaluating to one

##### ScreenKitTransition - Animated transition between screens
- kind: ScreenKitTransitionKindValue, required
- duration: ScreenKitInteger, required - Duration of the transition in milliseconds
- curve: ScreenKitCurveValue, required


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### screen.route.screen (productItem.opened route 0 (dsl-screen-kit-web))
DSL:
```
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
```
Imports: import { default as x1 } from '../../../assets/Logo-6856ef8d.png?url';; import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import * as DslScreenKitWebScreenKit from '../app/screens.tsx';
##### screen.route.screen (productItem.opened route 0 (dsl-screen-kit-ios))
DSL:
```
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
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/Screens/Screens.Home.swift
                                                opened: latestHandlers.isolatedPayloadHandler(
                                                    "Home: element productItem: events.opened/\(product.id)",
                                                    "Home: element productItem: events.opened"
                                                ) { event in
                                                    navigation.open(NavigationTarget(
                                                        screen: "Product",
                                                        input: Screens.Product.Input(
                                                            productId: event.productId
                                                        ),
                                                        callbacks: Screens.Product.Callbacks(),
                                                        presentation: "push",
                                                        transition: NavigationTransition(
                                                            kind: "slideLeft",
                                                            duration: 300,
                                                            curve: "easeInAndOut"
                                                        )
                                                    ), from: navigationOwner)
                                                }
```
##### screen.route.screen (productItem.opened route 0 (dsl-screen-kit-android))
DSL:
```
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
                                            events = ProductCardSizeCompact.Events(
                                                opened = latestPayloadEvent(scope) { event ->
                                                    var error: DslErrorView<Any?>? = null
                                                    try {
                                                        navigation.open(NavigationTarget(
                                                            screen = "Product",
                                                            input = ktJson
                                                                .decodeFromJsonElement<Product.Input>(
                                                                    integralJson(
                                                                        jsonElementOfAny(
                                                                            mapOf<String, Any?>(
                                                                                "productId" to
                                                                                    event.productId,
                                                                            ),
                                                                        ),
                                                                    ),
                                                                ),
                                                            callbacks = Product.Callbacks(),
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
...
                                                val x17 = ktJson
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
                                                val x25 =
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
                                            validateInfoDialogDismissEvent(x32, "event")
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
                                            validateSavedSnackDismissEvent(x35, "event")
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
                                                validateM3SearchChangeEvent(x38, "event")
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
                                                validateM3NotifyChangeEvent(x43, "event")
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
                                    val x51: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x48 ->
...
                                                validateM3VolumeChangeEvent(x48, "event")
...
                                                        x48,
...
                                            } catch (x49: Throwable) {
...
                                                    x49 is kotlinx.coroutines.CancellationException
...
                                                    throw x49
...
                                                        x49,
...
                                            } catch (x47: Throwable) {
...
                                                    x47 is kotlinx.coroutines.CancellationException
...
                                                    throw x47
...
                                                        x47,
...
                                        onValueChange = { x50 ->
                                            x51(
...
                                                    M3SliderChangeEvent(`value` = x50.toDouble()),
...
                                    val x56: (JsonElement) -> Unit =
                                        latestPayloadEvent(scope) { x53 ->
...
                                                validateM3AgreeChangeEvent(x53, "event")
...
                                                        x53,
...
                                            } catch (x54: Throwable) {
...
                                                    x54 is kotlinx.coroutines.CancellationException
...
                                                    throw x54
...
                                                        x54,
...
                                            } catch (x52: Throwable) {
...
                                                    x52 is kotlinx.coroutines.CancellationException
...
                                                    throw x52
...
                                                        x52,
...
                                        onCheckedChange = { x55 ->
                                            x56(skPayload(M3CheckboxChangeEvent(`value` = x55)))
...
                                            } catch (x57: Throwable) {
...
                                                    x57 is kotlinx.coroutines.CancellationException
...
                                                    throw x57
...
                                                        x57,
...
                                                    } catch (x58: Throwable) {
...
                                                            x58 is kotlinx.coroutines.CancellationException
...
                                                            throw x58
...
                                                                x58,
...
                                                    } catch (x59: Throwable) {
...
                                                            x59 is kotlinx.coroutines.CancellationException
...
                                                            throw x59
...
                                                                x59,
...
                                            } catch (x60: Throwable) {
...
                                                    x60 is kotlinx.coroutines.CancellationException
...
                                                    throw x60
...
                                                        x60,
...
                                                    } catch (x61: Throwable) {
...
                                                            x61 is kotlinx.coroutines.CancellationException
...
                                                            throw x61
...
                                                                x61,
...
                                                                    } catch (x63: Throwable) {
...
                                                                            x63 is kotlinx.coroutines.CancellationException
...
                                                                            throw x63
...
                                                                                x63,
...
                                                                    } catch (x64: Throwable) {
...
                                                                            x64 is kotlinx.coroutines.CancellationException
...
                                                                            throw x64
...
                                                                                x64,
...
                                                        } catch (x62: Throwable) {
...
                                                                x62 is kotlinx.coroutines.CancellationException
...
                                                                throw x62
...
                                                                    x62,
...
                                                        } catch (x65: Throwable) {
...
                                                                x65 is kotlinx.coroutines.CancellationException
...
                                                                throw x65
...
                                                                    x65,
```
Imports: import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.NavigationTarget; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.NavigationTransition; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestPayloadEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.components.ProductCardSizeCompact; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.skPayload; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError; import kotlinx.serialization.json.JsonElement

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen route.back
One row of a route table; the first route whose condition holds wins Returns to the previous screen

#### Facts
Part of ScreenKitRoute.

#### Fields
##### ScreenKitBackTarget - Returns to the previous screen
- kind: one of "back", required
- result: string, optional, nullable: true - DSL expression forming the value handed back to the previous screen; null returns nothing


#### What it compiles into
Every target language is shown: name the graph language to read only yours.
##### screen.route.back (productBack.tap route 0 (dsl-screen-kit-web))
DSL:
```
routes:
  - target:
      kind: back
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Product.tsx
import type { EventHandlers } from '../../../runtime/screen-kit.ts';
import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';
import type { DslErrorView } from '@primegraph/core';
...
import { useNavigation } from '../app/navigation.tsx';
...
import { useLayoutEffect, useState } from 'react';
...
  const nav = useNavigation();
  const [latestHandlers] = useState<EventHandlers>(() => ({
    drawing: new Map(),
    committed: new Map(),
  }));
  latestHandlers.drawing = new Map();
  useLayoutEffect(() => {
    latestHandlers.committed = latestHandlers.drawing;
  });
...
            events={
              {
                tap: latestHandler(
                  latestHandlers,
                  "Product: element productBack: events.tap",
                  async () => {
                    let error: DslErrorView<any> | null = null;
                    try {
                      nav.back();
                    } catch (x1) {
                      if (error === null) {
                        error = catchError(x1, "Product: element productBack: events.tap", "route 0");
                      }
                    }
                  },
                ),
              }
            }
```
Imports: import type { EventHandlers } from '../../../runtime/screen-kit.ts';; import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { useNavigation } from '../app/navigation.tsx';; import { useLayoutEffect, useState } from 'react';
##### screen.route.back (productBack.tap route 0 (dsl-screen-kit-ios))
DSL:
```
routes:
  - target:
      kind: back
```
Swift / swiftui:
```
--- Sources/ScreenKit/DslScreenKitIosScreenKit/Screens/Screens.Product.swift
                        Host(
                            id: "productBack",
                            events: HostEvents(
                                onTap: latestHandlers.handler(
                                    "Product: element productBack: events.tap",
                                    "Product: element productBack: events.tap"
                                ) {
                                    navigation.back(from: navigationOwner)
                                }
                            )
                        ) {
```
##### screen.route.back (productBack.tap route 0 (dsl-screen-kit-android))
DSL:
```
routes:
  - target:
      kind: back
```
Kotlin / compose:
```
--- src/main/kotlin/screen-kit/DslScreenKitAndroidScreenKit/screens/Product.kt
                        events = HostEvents(
                            onTap = latestEvent(scope) {
                                var error: DslErrorView<Any?>? = null
                                try {
                                    navigation.back(null, navigationOwner)
                                } catch (x6: Throwable) {
                                    if (x6 is kotlinx.coroutines.CancellationException) {
                                        throw x6
                                    }
                                    if (error == null) {
                                        error = catchError(
                                            x6,
                                            "Product: element productBack: events.tap",
                                            "route 0",
                                        )
                                    }
                                }
                            },
                        ),
```
Imports: import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.app.latestEvent; import com.github.primegraph.dslscreenkitandroidscreenkit.DslScreenKitAndroidScreenKit.screen_kit.elements.HostEvents; import com.github.primegraph.dslscreenkitandroidscreenkit.runtime.catchError

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

