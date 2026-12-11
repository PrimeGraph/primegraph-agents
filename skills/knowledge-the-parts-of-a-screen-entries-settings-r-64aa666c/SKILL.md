---
name: knowledge-the-parts-of-a-screen-entries-settings-r-64aa666c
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
Not emitted for TypeScript / react: the emitter emits it only for Swift / swiftui.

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
Not emitted for TypeScript / react: the emitter emits it only for Kotlin / compose.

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

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen settings.title
Title of the screen; a JSON string literal or a `${...}` expression

#### Fields
- title: ScreenKitText, optional, nullable: true - Title of the screen; a JSON string literal or a `${...}` expression

##### ScreenKitText - Text the author sets: a JSON string literal such as `"Hello"` or a `${...}` DSL expression that evaluates to a string; bare unquoted text is not a value


#### What it compiles into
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

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.backgroundColor
Background color of the screen; a CSS color or a `${theme.colors.<slot>}` expression; null takes the theme background

#### Fields
- backgroundColor: ScreenKitColor, optional, nullable: true - Background color of the screen; a CSS color or a `${theme.colors.<slot>}` expression; null takes the theme background

##### ScreenKitColor - A color: a JSON string literal holding a CSS Color Level 4 color (`"#RRGGBB"`, `"#RRGGBBAA"`, `"rgb(...)"`, `"hsl(...)"`, a named color) or a `${...}` expression such as `${theme.colors.primary}`; theme colors resolve per color mode at compile time


#### What it compiles into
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

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.hideKeyboardOnTap
Hides the on-screen keyboard when the screen background is tapped

#### Fields
- hideKeyboardOnTap: ScreenKitBoolean, required - Hides the on-screen keyboard when the screen background is tapped

##### ScreenKitBoolean - A flag: `true`, `false` or a `${...}` DSL expression evaluating to a boolean


#### What it compiles into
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

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.disableBack
Disables the platform back gesture and button on this screen

#### Fields
- disableBack: ScreenKitBoolean, required - Disables the platform back gesture and button on this screen

##### ScreenKitBoolean - A flag: `true`, `false` or a `${...}` DSL expression evaluating to a boolean


#### What it compiles into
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

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.permissions
Device permissions the screen declares; only iOS and Android request them, a web screen declares none

#### Fields
- permissions: ScreenKitPermissionRequestsList, optional - Device permissions the screen declares; only iOS and Android request them, a web screen declares none

##### ScreenKitPermissionRequestsList - Permissions a screen declares


#### What it compiles into
Not emitted for TypeScript / react: the emitter emits it only for Swift / swiftui, Kotlin / compose.

#### Example (technical capability)
The same, word for word, as under "screen settings.title" above.

### screen settings.description
Web only: the page description search engines and link previews show; a JSON string literal or a `${...}` expression; null for none

#### Fields
- description: ScreenKitText, optional, nullable: true - Web only: the page description search engines and link previews show; a JSON string literal or a `${...}` expression; null for none

##### ScreenKitText - Text the author sets: a JSON string literal such as `"Hello"` or a `${...}` DSL expression that evaluates to a string; bare unquoted text is not a value


#### What it compiles into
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

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen route.url
One row of a route table; the first route whose condition holds wins Opens a link outside the screen flow, like the "Open link" action of a prototype; the current screen stays where it is

#### Facts
Part of ScreenKitRoute.

#### Fields
##### ScreenKitUrlTarget - Opens a link outside the screen flow, like the "Open link" action of a prototype; the current screen stays where it is
- kind: one of "url", required
- url: ScreenKitText, required - The link to open; a JSON string literal holding an absolute URL (RFC 3986) of the http, https, mailto or tel scheme, on web also a relative URL such as `/product/5`, or a `${...}` DSL expression evaluating to a string; a url target never goes through the client router
- mode: ScreenKitLinkModeValue, required

##### ScreenKitText - Text the author sets: a JSON string literal such as `"Hello"` or a `${...}` DSL expression that evaluates to a string; bare unquoted text is not a value

##### ScreenKitLinkModeValue - A ScreenKitLinkMode member as a JSON string literal such as `"self"`, or a `${...}` DSL expression evaluating to one


#### What it compiles into
##### screen.route.url (help.tap route 0 (dsl-screen-kit-web))
DSL:
```
routes:
  - target:
      kind: url
      url: '"https://primegraph.ai/help"'
      mode: '"external"'
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Home.tsx
                  events={
                    {
                      tap: latestHandler(
                        latestHandlers,
                        "Home: element help: events.tap",
                        async () => {
                          let error: DslErrorView<any> | null = null;
                          try {
                            nav.openUrl("https://primegraph.ai/help", "external");
                          } catch (x1) {
                            if (error === null) {
                              error = catchError(x1, "Home: element help: events.tap", "route 0");
                            }
                          }
                        },
                      ),
                    }
                  }
```
Imports: import { default as x1 } from '../../../assets/Logo-6856ef8d.png?url';; import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen route.route
One row of a route table; the first route whose condition holds wins Web only: navigates the client router to a webRoute entry of a screen, named by reference rather than by URL; the router mounts the screen and runs the entry as when the URL is opened

#### Facts
Part of ScreenKitRoute.

#### Fields
##### ScreenKitRouteNavigationTarget - Web only: navigates the client router to a webRoute entry of a screen, named by reference rather than by URL; the router mounts the screen and runs the entry as when the URL is opened
- kind: one of "route", required
- screen: string, required - Reference to the screen owning the entry: #/Name or versionId.yaml#/Name
- entry: string, required - Name of the webRoute entry of that screen
- params: string, required - DSL expression forming the path and query parameters of the route


#### What it compiles into
##### screen.route.route (refresh.tap route 0 (dsl-screen-kit-web))
DSL:
```
routes:
  - when: ${result.isGuest}
    target:
      kind: route
      screen: '#/Login'
      entry: OpenLogin
      params: ${{}}
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Home.tsx
                              nav.navigate("/login");
```

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen handler.logic
Block called when the event fires; null when no logic runs

#### Fields
- logic: ScreenKitLogicCall, optional, nullable: true - Block called when the event fires; null when no logic runs

##### ScreenKitLogicCall - Call of a block of a frontend dependency, with the same shape as a transport handler
- call: string, required - Reference to a block of a frontend dependency: versionId.yaml#/BlockName; #/BlockName is not allowed because a ScreenKit graph holds no logic
- input: string, required - DSL expression forming the block input from the handler scope
- callbacks: ScreenKitCallbackWiringDictionary, required

##### ScreenKitCallbackWiringDictionary - Mapping of callee callback names to expressions resolving to callbacks in scope


#### What it compiles into
##### screen.event (search.submit (dsl-screen-kit-web))
DSL:
```
events:
  submit:
    logic:
      call: dsl-screen-kit-web-logic.yaml#/Search
      input: '${{ "query": state.query }}'
      callbacks: {}
    routes: []
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Home.tsx
import type { DslErrorView } from '@primegraph/core';
...
import * as DslScreenKitWebScreenKit from '../app/screens.tsx';
...
 * @interface SearchSubmitEvent
 */
interface SearchSubmitEvent {
  /**
   * @type {string}
   * @memberof SearchSubmitEvent
   */
  value: string;
}

function SearchSubmitEventFromJSON(json: any): SearchSubmitEvent {
  return SearchSubmitEventFromJSONTyped(json, false);
}

function SearchSubmitEventFromJSONTyped(json: any, ignoreDiscriminator: boolean): SearchSubmitEvent {
  if (json == null) {
    return json;
  }
  return {
    'value': json['value'],
  };
}

function SearchSubmitEventToJSON(value?: SearchSubmitEvent | null): any {
  return SearchSubmitEventToJSONTyped(value, false);
}

function SearchSubmitEventToJSONTyped(value?: SearchSubmitEvent | null, ignoreDiscriminator: boolean = false): any {
  if (value == null) {
    return value;
  }

  return {
    'value': value['value'],
  };
}

const schemaOfSearchSubmitEvent: import('zod').ZodType = z.lazy(() =>
  z.object({ value: z.string() }).strict(),
);

/**
 * Validate a JSON payload against the SearchSubmitEvent schema and convert it.
 * Throws a ZodError describing the first mismatch.
 */
function SearchSubmitEventValidate(json: any): SearchSubmitEvent {
  schemaOfSearchSubmitEvent.parse(json);
  return SearchSubmitEventFromJSON(json);
}

/**
 * Check whether a value satisfies the SearchSubmitEvent schema.
 */
function instanceOfSearchSubmitEvent(value: any): value is SearchSubmitEvent {
  return schemaOfSearchSubmitEvent.safeParse(value).success;
}

/**
 * The zero value of SearchSubmitEvent: every required field at the zero of its
 * own type, every optional field absent.
 */
function zeroOfSearchSubmitEvent(): SearchSubmitEvent {
  return {
    value: "",
  };
}

/**
 * @export
...
                events={
                  {
                    submit: latestHandler(
                      latestHandlers,
                      "Home: element search: events.submit",
                      async (x3: unknown) => {
                        let state: State = liveState.get();
                        const setState = (next: State | ((prev: State) => State)): void => {
                          state = typeof next === 'function' ? next(state) : next;
                          liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                        };
                        let error: DslErrorView<any> | null = null;
                        try {
                          runtime.validateSchema(schemaOfSearchSubmitEvent, x3, 'event');
                        } catch (x4) {
                          if (error === null) {
                            error = catchError(x4, "Home: element search: events.submit", "seam");
                          }
                        }
                        try {
                          const x1: Parameters<typeof DslScreenKitWebLogicFrontend.Search>[0] = {
                            "query": state.query,
                          };
                          await DslScreenKitWebLogicFrontend.Search(x1);
                        } catch (x2) {
                          if (error === null) {
                            error = catchError(x2, "Home: element search: events.submit", "logic");
                          }
                        }
                      },
                    ),
                  }
                }
```
Imports: import { default as x1 } from '../../../assets/Logo-6856ef8d.png?url';; import { default as x3 } from '../../../assets/Hero-16affadf.lottie?url';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { default as x4 } from '../../../assets/Guide-6c308e65.pdf?url';; import * as DslScreenKitWebLogicFrontend from '../../../frontend/DslScreenKitWebLogicFrontend/index.ts';; import * as DslScreenKitWebScreenKit from '../app/screens.tsx';
Runtime helpers: validateSchema

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen handler.assign
State writes applied after the logic and before the routes; empty for none

#### Fields
- assign: ScreenKitStateAssignsList, optional - State writes applied after the logic and before the routes; empty for none

##### ScreenKitStateAssignsList - State writes of a handler, applied in order; each sees the writes before it


#### What it compiles into
##### screen.assign (refresh.tap assign showSnack (dsl-screen-kit-web))
DSL:
```
assign:
  - path: showSnack
    value: 'true'
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Home.tsx
                          try {
                            setState((prev) => ({ ...prev, showSnack: true }));
                          } catch (x3) {
                            if (error === null) {
                              error = catchError(x3, "Home: element refresh: events.tap", "assign showSnack");
                            }
                          }
...
                          let x4 = false;
...
                            x4 = result.isGuest;
                          } catch (x5) {
...
                              error = catchError(x5, "Home: element refresh: events.tap", "route 0 when");
...
                          if (x4) {
...
                            } catch (x6) {
...
                                error = catchError(x6, "Home: element refresh: events.tap", "route 0");
```
Imports: import { default as x3 } from '../../../assets/Hero-16affadf.lottie?url';; import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import { default as x4 } from '../../../assets/Guide-6c308e65.pdf?url';

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen handler.animate
Element animations started after the state writes and before the routes, in order; empty for none

#### Fields
- animate: ScreenKitAnimationStart[], optional - Element animations started after the state writes and before the routes, in order; empty for none

##### ScreenKitAnimationStart - Starts one `onEvent` animation of an element of the same tree from its beginning, restarting it when it runs; the animation is named by its `name` or by its index, exactly one of the two. Inside a list a repeat generates, the target in the same item as the handler's element plays; a target the handler's element shares no item with plays in every item.
- target: string, required - Id of the element whose animation starts, in the tree that holds the handler
- animation: string, optional - Name of the animation among the target's `layout.animations`; default none, `index` names it
- index: integer, optional - 0-based position of the animation in the target's `layout.animations`; default none, `animation` names it


#### What it compiles into
##### screen.handler.animate (refresh.tap animate (dsl-screen-kit-web))
DSL:
```
animate:
  - target: favIcon
    animation: pop
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Home.tsx
import { AnimationsProvider, useAnimations } from '../elements/animations.ts';
...
  const animations = useAnimations();
...
      <AnimationsProvider value={animations}>
        <Host
          id={"homeRoot"}
          style={
            {
              position: "relative",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              minWidth: 0,
              flexShrink: 1,
              alignSelf: "stretch",
              flexGrow: 1,
              minHeight: 0,
              paddingTop: "16px",
              paddingRight: "16px",
              paddingBottom: "16px",
              paddingLeft: "16px",
            }
...
          <Column
            mainAxisAlignment={"start"}
            crossAxisAlignment={"stretch"}
            spacing={bandValue({ base: 24, mobile: 16, tablet: 16, wide: 16 }, band)}
            startSpacing={0}
            endSpacing={0}
            scrollable={true}
            reverseZIndex={false}
...
            <Host
              id={"header"}
              style={
                {
                  position: "relative",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
                  alignSelf: "stretch",
...
              }
            >
              <Row
                mainAxisAlignment={"spaceBetween"}
                crossAxisAlignment={"center"}
                spacing={8}
                startSpacing={0}
                endSpacing={0}
                scrollable={false}
                reverseZIndex={false}
                wrap={false}
                runSpacing={0}
                runAlignment={"start"}
...
                <Host
                  id={"logo"}
                  style={
...
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      flexShrink: 0,
                      width: "40px",
                      height: "40px",
...
                >
                  <ImageElement
                    source={x1}
                    errorSource={null}
                    fit={"contain"}
                    placement={{ objectPosition: "50% 50%" }}
                    fadeInDuration={0}
                    heroTag={null}
                    cached={false}
                    frame={
                      {
                        borderTopLeftRadius: "0px",
                        borderTopRightRadius: "0px",
                        borderBottomRightRadius: "0px",
                        borderBottomLeftRadius: "0px",
                      }
                    }
                  />
                </Host>
                <Host
                  id={"brandTitle"}
...
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      flexShrink: 1,
                      flexGrow: 1,
                      flexBasis: "0%",
                      minHeight: 0,
...
                >
                  <TextElement
                    text={"PrimeGraph Shop"}
                    style={
                      {
                        fontFamily: "KaTeX_Size3",
                        fontSize: bandValue({ base: "32px", mobile: "24px", tablet: "28px" }, band),
                        fontWeight: 400,
                        fontStyle: "normal",
                        letterSpacing: "0.5px",
                        lineHeight: 1.2,
                        color: "var(--sk-color-brand)",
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
                <Host
                  id={"cartIcon"}
                  style={
                    {
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      flexShrink: 0,
                    }
...
                >
                  <Icon
                    icon={
                      { icon: { set: "material", name: "shopping_cart" }, size: 24, color: "var(--sk-color-primary)" }
                    }
                  />
                </Host>
                <Host
                  id={"favIcon"}
                  style={
                    {
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      flexShrink: 0,
                    }
...
                  animations={
                    [
                      {
                        name: "skHomefavIcona0",
                        label: "pop",
                        effect: "scale",
                        trigger: "onEvent",
                        initial: true,
                        durationMs: 400,
                        delayMs: 0,
                        curve: "bouncy",
                        loop: false,
                        reverse: false,
                        from: { numbers: { scaleX: 1, scaleY: 1 }, color: null },
                        to: { numbers: { scaleX: 1.3, scaleY: 1.3 }, color: null },
                      },
                    ]
...
                >
                  <Icon
                    icon={{ icon: { set: "fontAwesome", name: "heart" }, size: 22, color: "var(--sk-color-brand)" }}
                  />
                </Host>
                <Host
                  id={"headerGlyphs"}
                  style={
...
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      flexShrink: 1,
                      flexGrow: 1,
                    }
...
                  <Row
                    mainAxisAlignment={"start"}
                    crossAxisAlignment={"center"}
                    spacing={4}
                    startSpacing={0}
                    endSpacing={0}
                    scrollable={false}
                    reverseZIndex={false}
                    wrap={false}
                    runSpacing={0}
                    runAlignment={"start"}
                  >
                    {
                      (["home", "search", "settings"]).flatMap((glyph, x2) => [
                        <Host
                          key={x2}
                          id={"headerGlyph"}
                          style={
...
                              position: "relative",
                              boxSizing: "border-box",
                              display: "flex",
                              flexDirection: "column",
                              minWidth: 0,
                              flexShrink: 0,
...
                        >
                          <Icon
                            icon={
                              {
                                icon: { set: "material", name: glyph },
                                size: 20,
                                color: "var(--sk-color-secondaryText)",
                              }
                            }
                          />
                        </Host>,
                      ])
                    }
                  </Row>
                </Host>
              </Row>
            </Host>
            <Host
              id={"welcome"}
...
                  position: "relative",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
...
            >
              <TextElement
                text={"Hello " + state.userId}
...
                    fontFamily: "Nunito",
                    fontSize: "20px",
                    fontWeight: 600,
                    fontStyle: "normal",
                    letterSpacing: "0px",
                    lineHeight: 1.2,
                    color: "var(--sk-color-primaryText)",
...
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
            <Host
              id={"hero"}
              style={
                {
                  position: "relative",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
                  height: "160px",
...
              }
            >
              <Stack>
                <Host
                  id={"heroAnimation"}
...
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      gridArea: "1 / 1",
                      justifySelf: "center",
                      alignSelf: "center",
...
                >
                  <LottieAnimation
                    source={x3}
                    autoplay={true}
                    playback={"loop"}
                    frameRate={null}
                    fit={"contain"}
                    alignment={{ x: 0, y: 0 }}
                    aspectRatio={{}}
                  />
                </Host>
                <Host
                  id={"heroCaption"}
                  style={
                    {
                      position: "absolute",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      left: "50%",
                      top: "100%",
                      transform: "translate(-50%, -100%)",
                    }
                  }
                >
                  <TextElement
                    text={"New arrivals"}
                    style={
                      {
                        fontFamily: "Nunito",
                        fontSize: "24px",
                        fontWeight: 600,
                        fontStyle: "normal",
                        letterSpacing: "0px",
                        lineHeight: 1.2,
                        color: "var(--sk-color-secondaryBackground)",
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
              </Stack>
            </Host>
            <Host
              id={"search"}
              style={
...
                  position: "relative",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
                  alignSelf: "stretch",
...
            >
              <TextField
                initialValue={""}
                label={"Search"}
                labelStyle={
                  {
                    fontFamily: "Nunito Sans",
                    fontSize: "14px",
                    fontWeight: 400,
                    fontStyle: "normal",
                    letterSpacing: "0px",
                    lineHeight: 1.5,
                    color: "var(--sk-color-primaryText)",
                  }
...
                alignLabelWithHint={false}
                hint={"Find a product"}
                hintStyle={
                  {
                    fontFamily: "Nunito Sans",
                    fontSize: "12px",
                    fontWeight: 400,
                    fontStyle: "normal",
                    letterSpacing: "0px",
                    lineHeight: 1.5,
                    color: "var(--sk-color-primaryText)",
                  }
...
                textStyle={
                  {
                    fontFamily: "Nunito Sans",
                    fontSize: "14px",
                    fontWeight: 400,
                    fontStyle: "normal",
                    letterSpacing: "0px",
                    lineHeight: 1.5,
                    color: "var(--sk-color-primaryText)",
                  }
...
                textAlign={"start"}
                minLines={1}
                maxLines={1}
                error={false}
                errorText={null}
                errorStyle={
                  {
                    fontFamily: "Nunito Sans",
                    fontSize: "12px",
                    fontWeight: 400,
                    fontStyle: "normal",
                    letterSpacing: "0px",
                    lineHeight: 1.5,
                    color: "var(--sk-color-error)",
                  }
...
                leadingIcon={null}
                trailingIcon={null}
                passwordToggleIcon={null}
                clearIcon={null}
                clearLabel={null}
                revealPasswordLabel={null}
                hidePasswordLabel={null}
                decoration={
                  {
                    borderType: "outline",
                    dense: false,
                    box: {},
                    radius: {},
                    stroke: {},
                    focusedColor: "var(--sk-color-primary)",
                    errorColor: "var(--sk-color-error)",
                    focusedErrorColor: "var(--sk-color-error)",
                    disabledColor: null,
                    padding: {
                      paddingTop: "16px",
                      paddingRight: "16px",
                      paddingBottom: "16px",
                      paddingLeft: "16px",
                    },
                  }
...
                password={false}
                autofocus={false}
                readOnly={false}
                disabled={false}
                disabledOpacity={0.38}
                interactiveSelection={true}
                cursorColor={"var(--sk-color-primary)"}
                keyboardType={"search"}
                capitalization={"none"}
                submitType={"done"}
                autofillHint={"off"}
                mask={null}
                allowedCharacters={null}
                maxLength={null}
                enforceMaxLength={true}
                hideMaxLengthCounter={false}
                counterStyle={null}
                changeDelay={0}
                suggestions={null}
                value={state.query}
                onValueChange={(x1) => {
                  try {
                    const x2 = runtime.validateSchema(z.string(), x1, 'bind');
                    setState((previous) => ({ ...previous, query: x2 }));
                  } catch (x3) {
                    catchError(x3, "Home: element search", "bind query");
                  }
                }}
                events={
                  {
                    submit: latestHandler(
                      latestHandlers,
                      "Home: element search: events.submit",
                      async (x3: unknown) => {
                        let state: State = liveState.get();
                        const setState = (next: State | ((prev: State) => State)): void => {
                          state = typeof next === 'function' ? next(state) : next;
                          liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                        };
                        let error: DslErrorView<any> | null = null;
                        try {
                          runtime.validateSchema(schemaOfSearchSubmitEvent, x3, 'event');
                        } catch (x4) {
                          if (error === null) {
                            error = catchError(x4, "Home: element search: events.submit", "seam");
                          }
...
                        try {
                          const x1: Parameters<typeof DslScreenKitWebLogicFrontend.Search>[0] = {
                            "query": state.query,
                          };
                          await DslScreenKitWebLogicFrontend.Search(x1);
                        } catch (x2) {
                          if (error === null) {
                            error = catchError(x2, "Home: element search: events.submit", "logic");
                          }
...
                      },
                    ),
                  }
...
              />
            </Host>
            <Host
              id={"category"}
              style={
...
                  position: "relative",
...
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
                  alignSelf: "stretch",
                  backgroundColor: "var(--sk-color-primaryBackground)",
...
                }
              }
              strokes={
...
                  {
                    position: "absolute",
                    pointerEvents: "none",
                    boxSizing: "border-box",
                    borderStyle: "solid",
                    borderTopLeftRadius: "12px",
                    borderTopRightRadius: "12px",
                    borderBottomRightRadius: "12px",
                    borderBottomLeftRadius: "12px",
                    top: "0px",
                    borderTopWidth: "1px",
                    right: "0px",
                    borderRightWidth: "1px",
                    bottom: "0px",
                    borderBottomWidth: "1px",
                    left: "0px",
                    borderLeftWidth: "1px",
                    borderColor: "var(--sk-color-alternate)",
                  },
...
            >
              <DropDown
                error={false}
                errorText={null}
                errorStyle={null}
                options={
                  [
                    { value: "all", label: "All", icon: null },
                    { value: "kitchen", label: "Kitchen", icon: null },
                    { value: "garden", label: "Garden", icon: null },
                  ]
...
                initialValue={null}
                hint={"Select…"}
                hintStyle={
                  {
                    fontFamily: "Nunito Sans",
                    fontSize: "14px",
                    fontWeight: 400,
                    fontStyle: "normal",
                    letterSpacing: "0px",
                    lineHeight: 1.5,
                    color: "var(--sk-color-primaryText)",
                  }
...
                textStyle={
                  {
                    fontFamily: "Nunito Sans",
                    fontSize: "14px",
                    fontWeight: 400,
                    fontStyle: "normal",
                    letterSpacing: "0px",
                    lineHeight: 1.5,
                    color: "var(--sk-color-primaryText)",
                  }
...
                searchable={false}
                searchHint={null}
                searchStyle={
                  {
                    fontFamily: "Nunito Sans",
                    fontSize: "14px",
                    fontWeight: 400,
                    fontStyle: "normal",
                    letterSpacing: "0px",
                    lineHeight: 1.5,
                    color: "var(--sk-color-primaryText)",
                  }
...
                multiSelect={false}
                disabled={false}
                disabledOpacity={0.38}
                contentPadding={
                  {
                    paddingTop: "12px",
                    paddingRight: "12px",
                    paddingBottom: "12px",
                    paddingLeft: "12px",
                  }
...
                hideUnderline={true}
                icon={
                  { icon: { set: "material", name: "arrow_drop_down" }, size: 24, color: "var(--sk-color-primaryText)" }
...
                openLabel={null}
                closeLabel={null}
                menuElevation={2}
                menuShadowColor={null}
                menuColor={null}
                menuFill={{ backgroundColor: "var(--sk-color-primaryBackground)" }}
                menuMaxHeight={null}
                menuRadius={
                  {
                    borderTopLeftRadius: "4px",
                    borderTopRightRadius: "4px",
                    borderBottomRightRadius: "4px",
                    borderBottomLeftRadius: "4px",
                  }
...
                selectedOptionColor={null}
                underlineColor={"rgba(0, 0, 0, 0.42)"}
                searchBorderColor={"rgba(0, 0, 0, 0.23)"}
                chipDecoration={
                  {
                    backgroundColor: "rgba(0, 0, 0, 0.08)",
                    borderTopLeftRadius: "16px",
                    borderTopRightRadius: "16px",
                    borderBottomRightRadius: "16px",
                    borderBottomLeftRadius: "16px",
                  }
...
                chipTextStyle={null}
                fixPosition={false}
                value={state.category}
                onValueChange={(x1) => {
                  try {
                    const x2 = runtime.validateSchema(z.string(), x1, 'bind');
                    setState((previous) => ({ ...previous, category: x2 }));
                  } catch (x3) {
                    catchError(x3, "Home: element category", "bind category");
                  }
                }}
              />
            </Host>
            <Host
              id={"notify"}
              style={
...
                  position: "relative",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
...
            >
              <Switch
                initialValue={false}
                colors={
                  {
                    activeThumb: "var(--sk-color-success)",
                    activeTrack: "var(--sk-color-primary)",
                    inactiveThumb: "var(--sk-color-secondaryText)",
                    inactiveTrack: "var(--sk-color-alternate)",
                  }
...
                disabledColors={
                  {
                    activeThumb: null,
                    activeTrack: null,
                    inactiveThumb: null,
                    inactiveTrack: null,
                  }
                }
                size={{
                  trackWidth: 34,
                  trackHeight: 14,
                  thumbSize: 20,
                }}
                disabled={false}
                disabledOpacity={0.5}
                value={state.notify}
                onValueChange={(x1) => {
                  try {
                    const x2 = runtime.validateSchema(z.boolean(), x1, 'bind');
                    setState((previous) => ({ ...previous, notify: x2 }));
                  } catch (x3) {
                    catchError(x3, "Home: element notify", "bind notify");
                  }
                }}
              />
            </Host>
            <Host
              id={"volume"}
              style={
...
                  position: "relative",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
                  alignSelf: "stretch",
...
            >
              <Slider
                min={0}
                max={100}
                initialValue={null}
                step={5}
                divisions={null}
                activeColor={"var(--sk-color-primary)"}
                inactiveColor={"var(--sk-color-alternate)"}
                thumbColor={null}
                disabledColor={"#BDBDBD"}
                trackHeight={4}
                thumbSize={20}
                showValue={false}
                roundValue={false}
                decimalPlaces={0}
                disabled={false}
                valueLabelDecoration={
                  {
                    backgroundColor: "#757575",
                    borderTopLeftRadius: "2px",
                    borderTopRightRadius: "2px",
                    borderBottomRightRadius: "2px",
                    borderBottomLeftRadius: "2px",
                  }
...
                valueLabelStyle={null}
                value={state.volume}
                onValueChange={(x1) => {
                  try {
                    const x2 = runtime.validateSchema(z.number(), x1, 'bind');
                    setState((previous) => ({ ...previous, volume: x2 }));
                  } catch (x3) {
                    catchError(x3, "Home: element volume", "bind volume");
                  }
                }}
              />
            </Host>
            <Host
              id={"productList"}
              style={
...
                  position: "relative",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
                  alignSelf: "stretch",
...
              <ListView
                vertical={true}
                physics={"never"}
                pullToRefresh={false}
                refreshLook={
                  {
                    color: "var(--sk-color-primary)",
                    background: "var(--sk-color-secondaryBackground)",
                    strokeWidth: 2.5,
                  }
                }
                paging={null}
                reverse={false}
                spacing={12}
                startSpacing={0}
                endSpacing={0}
                startAtEnd={false}
                reorderable={false}
              >
                {
                  state.items.slice(0, 20).flatMap((product, productIndex) => [
                    <Host
                      key={product.id}
                      id={"productItem"}
                      style={
...
                          position: "relative",
                          boxSizing: "border-box",
                          display: "flex",
                          flexDirection: "column",
                          minWidth: 0,
                          flexShrink: 0,
...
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
...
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
...
                                    position: "relative",
                                    boxSizing: "border-box",
                                    display: "flex",
                                    flexDirection: "column",
                                    minWidth: 0,
                                    flexShrink: 0,
...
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
...
                      />
                    </Host>,
                  ])
...
              </ListView>
            </Host>
            <Host
              id={"insights"}
              style={
...
                  position: "relative",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
                  alignSelf: "stretch",
                  height: "360px",
...
              <TabBar
                tabs={
                  [
                    { label: "Prices", icon: { set: "material", name: "show_chart" } },
                    { label: "Calendar", icon: { set: "material", name: "event" } },
                    { label: "Codes", icon: null },
                  ]
                }
                initialIndex={0}
                position={"top"}
                scrollable={false}
                alignment={"fill"}
                margin={{ marginTop: "0px", marginRight: "0px", marginBottom: "0px", marginLeft: "0px" }}
                allowSwipe={true}
                keepAlive={false}
                tabStyle={"indicator"}
                selectedColor={"var(--sk-color-primary)"}
                ownSelectedColor={false}
                unselectedColor={"var(--sk-color-secondaryText)"}
                labelPadding={
...
                    paddingTop: "0px",
                    paddingRight: "0px",
                    paddingBottom: "0px",
                    paddingLeft: "0px",
...
                labelStyle={
                  {
                    fontFamily: "Nunito Sans",
                    fontSize: "14px",
                    fontWeight: 400,
                    fontStyle: "normal",
                    letterSpacing: "0px",
                    lineHeight: 1.5,
                    color: "var(--sk-color-primaryText)",
...
                }
                unselectedLabelStyle={null}
                indicatorColor={"var(--sk-color-primary)"}
                indicatorWeight={3}
                iconSize={24}
                tabMinHeight={46}
                button={
                  {
                    fillColor: "var(--sk-color-primary)",
                    idleFillColor: "var(--sk-color-secondaryBackground)",
                    borderColor: "var(--sk-color-primary)",
                    idleBorderColor: "var(--sk-color-alternate)",
                    dividerColor: "var(--sk-color-alternate)",
                    borderWidth: 1,
                    elevation: 0,
                    radius: {},
                    margin: {},
                  }
                }
              >
                <Host
                  id={"priceChart"}
                  style={
...
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      flexShrink: 0,
...
                >
                  <Chart
                    kind={"bar"}
                    series={
                      [
                        {
                          legend: "Prices",
                          points: (state.items).map((item, index) => ({
                            label: chartLabel(item.name),
                            value: chartValue(item.price),
                          })),
                          fills: { backgroundColor: "var(--sk-color-primary)" },
                          stroke: null,
                          barFills: { backgroundColor: "var(--sk-color-primary)" },
                          swatch: { backgroundColor: "var(--sk-color-primary)" },
                          dot: { backgroundColor: "var(--sk-color-primary)" },
                          curved: false,
                          monotone: false,
                          showDots: false,
                          dotSize: 6,
                          markers: [],
                        },
                      ]
                    }
                    fills={{}}
                    showGrid={true}
                    plotStroke={null}
                    showTooltip={true}
                    tooltipBackgroundColor={"var(--sk-color-secondaryBackground)"}
                    tooltipDecoration={null}
                    tooltipTextStyle={
                      {
...
                      }
...
                    tooltipText={"{label}: {values}"}
                    tooltipValueSeparator={" · "}
                    tooltipPadding={{ padding: '4px 8px' }}
                    xAxis={
                      {
                        showLabels: true,
                        labelStyle: {
                          fontFamily: "Nunito Sans",
                          fontSize: "12px",
                          fontWeight: 400,
                          fontStyle: "normal",
                          letterSpacing: "0px",
                          lineHeight: 1.5,
                          color: "var(--sk-color-primaryText)",
                        },
                        labelFormat: null,
                        min: null,
                        max: null,
                        gridColor: "rgba(128,128,128,0.35)",
                        gridWeight: 1,
                        line: null,
                      }
                    }
                    yAxis={
                      {
                        showLabels: true,
                        labelStyle: {
                          fontFamily: "Nunito Sans",
                          fontSize: "12px",
                          fontWeight: 400,
                          fontStyle: "normal",
                          letterSpacing: "0px",
                          lineHeight: 1.5,
                          color: "var(--sk-color-primaryText)",
                        },
                        labelFormat: null,
                        min: null,
                        max: null,
                        gridColor: "rgba(128,128,128,0.35)",
                        gridWeight: 1,
                        line: null,
                      }
                    }
                    targets={[]}
                    legend={null}
                    bar={{ barWidth: 8, groupSpacing: 16, barSpacing: 4, stacked: false, radius: 0 }}
                    pie={
                      {
                        radius: 100,
                        hole: 0,
                        spacing: 0,
                        startAngle: 0,
                        labelPosition: 0.5,
                        sectionPaints: [
                          { backgroundColor: "var(--sk-color-primary)" },
                          { backgroundColor: "var(--sk-color-secondary)" },
                          { backgroundColor: "var(--sk-color-tertiary)" },
                          { backgroundColor: "var(--sk-color-accent1)" },
                          { backgroundColor: "var(--sk-color-accent2)" },
                          { backgroundColor: "var(--sk-color-accent3)" },
                          { backgroundColor: "var(--sk-color-accent4)" },
                        ],
                        sectionStroke: null,
                        holePaint: null,
                        centerText: null,
                        centerTextStyle: {
                          fontFamily: "Nunito",
                          fontSize: "20px",
                          fontWeight: 600,
                          fontStyle: "normal",
                          letterSpacing: "0px",
                          lineHeight: 1.2,
                          color: "var(--sk-color-primaryText)",
                        },
                        sectionLabel: "none",
                        sectionLabelStyle: {
                          fontFamily: "Nunito Sans",
                          fontSize: "12px",
                          fontWeight: 400,
                          fontStyle: "normal",
                          letterSpacing: "0px",
                          lineHeight: 1.5,
                          color: "var(--sk-color-primaryText)",
                        },
                        sectionLabelFormat: null,
                      }
                    }
                    reveal={null}
                  />
                </Host>
                <Host
                  id={"deliveryCalendar"}
                  style={
...
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      flexShrink: 0,
...
                >
                  <Calendar
                    range={false}
                    material={false}
                    initialDate={"2026-01-15"}
                    initialRangeStart={null}
                    initialRangeEnd={null}
                    minDate={null}
                    maxDate={null}
                    color={"var(--sk-color-primary)"}
                    iconColor={"var(--sk-color-primaryText)"}
                    weekView={false}
                    startOnMonday={false}
                    rowHeight={48}
                    dropdown={false}
                    monthsShown={1}
                    cellRadius={8}
                    showOutsideDays={true}
                    fixedWeeks={false}
                    showWeekNumbers={false}
                    showNavigation={true}
                    markedDates={null}
                    marker={"none"}
                    markerColor={"var(--sk-color-primary)"}
                    markerCheckColor={"#FFFFFF"}
                    rangeColor={null}
                    todayBorderWidth={1}
                    previousIcon={null}
                    nextIcon={null}
                    previousLabel={null}
                    nextLabel={null}
                    headerDecoration={{}}
                    titleStyle={
                      {
...
                        fontSize: "18px",
...
                      }
                    }
                    dayOfWeekStyle={
                      {
...
                      }
...
                    dateStyle={
                      {
                        fontFamily: "Nunito Sans",
                        fontSize: "14px",
                        fontWeight: 400,
                        fontStyle: "normal",
                        letterSpacing: "0px",
                        lineHeight: 1.5,
                        color: "var(--sk-color-primaryText)",
                      }
...
                    selectedDateStyle={
                      {
                        fontFamily: "Nunito Sans",
                        fontSize: "14px",
                        fontWeight: 400,
                        fontStyle: "normal",
                        letterSpacing: "0px",
                        lineHeight: 1.5,
                        color: "var(--sk-color-primaryText)",
                      }
...
                    rangeStyle={
                      {
                        fontFamily: "Nunito Sans",
                        fontSize: "14px",
                        fontWeight: 400,
                        fontStyle: "normal",
                        letterSpacing: "0px",
                        lineHeight: 1.5,
                        color: "var(--sk-color-primaryText)",
                      }
...
                    todayStyle={
...
                        fontFamily: "Nunito Sans",
                        fontSize: "14px",
                        fontWeight: 400,
                        fontStyle: "normal",
                        letterSpacing: "0px",
                        lineHeight: 1.5,
                        color: "var(--sk-color-primaryText)",
...
                    markedDateStyle={
                      {
                        fontFamily: "Nunito Sans",
                        fontSize: "14px",
                        fontWeight: 400,
                        fontStyle: "normal",
                        letterSpacing: "0px",
                        lineHeight: 1.5,
                        color: "var(--sk-color-primaryText)",
...
                    }
                    inactiveDateStyle={
...
                        fontFamily: "Nunito Sans",
                        fontSize: "14px",
                        fontWeight: 400,
                        fontStyle: "normal",
                        letterSpacing: "0px",
                        lineHeight: 1.5,
                        color: "var(--sk-color-primaryText)",
...
                    pastDateStyle={null}
                    weekendStyle={null}
                    weekendDayOfWeekStyle={null}
                  />
                </Host>
                <Host
                  id={"codes"}
                  style={
                    {
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      flexShrink: 1,
                      flexGrow: 1,
                      minHeight: 0,
                    }
                  }
                >
                  <Column
                    mainAxisAlignment={"start"}
                    crossAxisAlignment={"center"}
                    spacing={8}
                    startSpacing={0}
                    endSpacing={0}
                    scrollable={false}
                    reverseZIndex={false}
...
                    <Host
                      id={"shopCode"}
                      style={
...
                          position: "relative",
                          boxSizing: "border-box",
                          display: "flex",
                          flexDirection: "column",
                          minWidth: 0,
                          flexShrink: 0,
...
                    >
                      <Barcode
                        kind={"qrCode"}
                        value={"https://primegraph.ai"}
                        foregroundColor={"var(--sk-color-primaryText)"}
                        backgroundColor={"var(--sk-color-secondaryBackground)"}
                        showText={true}
                        textStyle={
                          {
                            fontFamily: "Nunito Sans",
                            fontSize: "12px",
                            fontWeight: 400,
...
                            lineHeight: 1.5,
...
                          }
                        }
                      />
                    </Host>
                    <Host
                      id={"guideIntro"}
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
                      <Markdown
                        data={"# Guide\n\nRead the **shop guide** below."}
                        selectable={false}
                        textStyle={
                          {
...
                            fontSize: "14px",
...
                            color: "var(--sk-color-primaryText)",
                          }
...
                        linkColor={"var(--sk-color-primary)"}
                        headings={
                          {
                            h1: {
                              fontFamily: "Nunito",
                              fontSize: "28px",
                              fontWeight: 600,
                              fontStyle: "normal",
                              letterSpacing: "0px",
                              lineHeight: 1.2,
                              color: "var(--sk-color-primaryText)",
                            },
                            h2: {
                              fontFamily: "Nunito",
                              fontSize: "24px",
                              fontWeight: 600,
                              fontStyle: "normal",
                              letterSpacing: "0px",
                              lineHeight: 1.2,
                              color: "var(--sk-color-primaryText)",
                            },
                            h3: {
                              fontFamily: "Nunito",
                              fontSize: "20px",
                              fontWeight: 600,
                              fontStyle: "normal",
                              letterSpacing: "0px",
                              lineHeight: 1.2,
                              color: "var(--sk-color-primaryText)",
                            },
                            h4: {
                              fontFamily: "Nunito",
                              fontSize: "18px",
                              fontWeight: 600,
                              fontStyle: "normal",
                              letterSpacing: "0px",
                              lineHeight: 1.2,
                              color: "var(--sk-color-primaryText)",
                            },
                            h5: {
                              fontFamily: "Nunito",
                              fontSize: "16px",
                              fontWeight: 600,
                              fontStyle: "normal",
                              letterSpacing: "0px",
                              lineHeight: 1.2,
                              color: "var(--sk-color-primaryText)",
                            },
                            h6: {
                              fontFamily: "Nunito Sans",
                              fontSize: "16px",
                              fontWeight: 400,
                              fontStyle: "normal",
                              letterSpacing: "0px",
                              lineHeight: 1.5,
                              color: "var(--sk-color-secondaryText)",
                            },
                          }
                        }
                        quoteBarColor={null}
                        quoteBarWidth={3}
                        ruleColor={null}
                        ruleThickness={1}
                        codeBackgroundColor={null}
                        codeTextStyle={null}
                        bulletText={"•"}
                        orderedMarkerText={"{number}."}
                      />
                    </Host>
                  </Column>
                </Host>
              </TabBar>
            </Host>
            <Host
              id={"guideCard"}
              style={
                {
                  position: "relative",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
                  boxShadow: "0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)",
                  backgroundColor: "var(--sk-color-secondaryBackground)",
                }
...
            >
              <Card>
                <Host
                  id={"guidePdf"}
                  style={
                    {
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      height: "320px",
                    }
...
                >
                  <PdfViewer source={x4} horizontalScroll={false} proxyUrl={null} initialPage={1} />
                </Host>
              </Card>
            </Host>
            <Host
              id={"storeMap"}
              style={
                {
                  position: "relative",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
                  height: "240px",
...
            >
              <MapElement
                location={{ lat: 52.37, lng: 4.89 }}
                zoom={12}
                mapType={"roadmap"}
                markers={null}
                markerColor={"var(--sk-color-primary)"}
                markerIcon={null}
                centerOnMarkerTap={true}
                interactive={true}
                zoomEnabled={true}
                showZoomButtons={true}
                gesturePreference={false}
                showUserLocation={false}
                showCompass={false}
                showToolbar={false}
                showTraffic={false}
                markerGlyphColor={"#FFFFFF"}
                userLocationColor={"#4285F4"}
                userLocationSize={16}
                userLocationRingColor={"#FFFFFF"}
                userLocationRingWidth={2}
                userLocationShadowColor={"#00000033"}
                markerIconSize={32}
              />
            </Host>
            <Host
              id={"signature"}
              style={
                {
                  position: "relative",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
                  alignSelf: "stretch",
                  minHeight: 0,
                  height: "160px",
                }
...
            >
              <DrawingPad
                penColor={"#14181B"}
                penStrokeWidth={3}
                backgroundColor={"var(--sk-color-secondaryBackground)"}
              />
            </Host>
            <Host
              id={"basketSummary"}
              style={
                {
                  position: "relative",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
                }
...
            >
              <ConditionalBuilder
                branches={
                  [
                    {
                      when: cartStore.value.count > 0,
                      child: (
                        <Host
                          id={"basketFilled"}
...
                              position: "relative",
                              boxSizing: "border-box",
                              display: "flex",
                              flexDirection: "column",
                              minWidth: 0,
...
                        >
                          <TextElement
                            text={String(cartStore.value.count) + " items in the basket"}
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
                      ),
                    },
                    {
                      when: true,
                      child: (
                        <Host
                          id={"basketEmpty"}
...
                              position: "relative",
                              boxSizing: "border-box",
                              display: "flex",
                              flexDirection: "column",
                              minWidth: 0,
...
                        >
                          <TextElement
                            text={"The basket is empty"}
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
                      ),
                    },
                  ]
                }
              />
            </Host>
            <Host
              id={"toneChip"}
              style={
                {
                  position: "relative",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
                  alignSelf: "stretch",
                  contain: "inline-size",
                }
...
            >
              <ToneChip
                input={{ tone: "accent", paddingTop: 6 }}
                callbacks={{}}
                events={{}}
                rootHost={{ width: "fill" }}
              />
            </Host>
            <Host
              id={"rating"}
              style={
                {
                  position: "relative",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
                }
...
            >
              <RatingBadge input={undefined} callbacks={{}} events={{}} />
            </Host>
            <Host
              id={"actions"}
              style={
                {
                  position: "relative",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
                  alignSelf: "stretch",
                }
...
              <Row
                mainAxisAlignment={"start"}
                crossAxisAlignment={"center"}
                spacing={8}
                startSpacing={0}
                endSpacing={0}
                scrollable={false}
                reverseZIndex={false}
                wrap={true}
                runSpacing={8}
                runAlignment={"start"}
              >
                <Host
                  id={"refresh"}
                  style={
                    {
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      flexShrink: 0,
                    }
...
                  events={
                    {
                      tap: latestHandler(
                        latestHandlers,
                        "Home: element refresh: events.tap",
                        async () => {
                          let state: State = liveState.get();
                          const setState = (next: State | ((prev: State) => State)): void => {
                            state = typeof next === 'function' ? next(state) : next;
                            liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
...
                          let error: DslErrorView<any> | null = null;
                          let result = DslScreenKitWebLogicFrontend.LoadHome.zeroOutput();
                          try {
                            const x1: Parameters<typeof DslScreenKitWebLogicFrontend.LoadHome>[0] = {
                              "userId": state.userId,
                            };
                            result = await DslScreenKitWebLogicFrontend.LoadHome(x1, {
                              setItems: async (next) => {
                                setState(next);
                              },
                              setCart: async (next) => {
                                cartStore.set(next);
                              },
                            });
                          } catch (x2) {
                            if (error === null) {
                              error = catchError(x2, "Home: element refresh: events.tap", "logic");
                            }
...
                          try {
                            setState((prev) => ({ ...prev, showSnack: true }));
                          } catch (x3) {
                            if (error === null) {
                              error = catchError(x3, "Home: element refresh: events.tap", "assign showSnack");
                            }
...
                          animations.restart("favIcon", "pop");
                          let x4 = false;
                          try {
                            x4 = result.isGuest;
                          } catch (x5) {
                            if (error === null) {
                              error = catchError(x5, "Home: element refresh: events.tap", "route 0 when");
                            }
...
                          if (x4) {
                            try {
                              nav.open({
                                screen: DslScreenKitWebScreenKit.Login,
                                input: undefined,
                                callbacks: {},
                                presentation: "replace",
                                transition: {
                                  kind: "fade",
                                  duration: 250,
                                  curve: "easeOut",
                                },
                              });
                            } catch (x6) {
                              if (error === null) {
                                error = catchError(x6, "Home: element refresh: events.tap", "route 0");
                              }
                            }
                            return;
                          }
                        },
                      ),
                    }
                  }
                >
                  <Button
                    text={"Refresh"}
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
                    icon={{ icon: { set: "material", name: "refresh" }, size: 24, color: null }}
                    iconPosition={"start"}
                    iconSpacing={8}
                    variant={"filled"}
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
                <Host
                  id={"openFilters"}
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
                  events={
                    {
                      tap: latestHandler(
                        latestHandlers,
                        "Home: element openFilters: events.tap",
                        async () => {
                          let error: DslErrorView<any> | null = null;
...
                              screen: DslScreenKitWebScreenKit.Filters,
...
                              presentation: "modal",
...
                                kind: "platformDefault",
                                duration: 300,
                                curve: "easeInAndOut",
...
                          } catch (x1) {
...
                              error = catchError(x1, "Home: element openFilters: events.tap", "route 0");
...
                        },
                      ),
...
                >
                  <Button
                    text={"Filters"}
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
                    variant={"outlined"}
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
                <Host
                  id={"openBasket"}
                  style={
...
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      flexShrink: 0,
...
                  events={
...
                      tap: latestHandler(
                        latestHandlers,
                        "Home: element openBasket: events.tap",
                        async () => {
                          let error: DslErrorView<any> | null = null;
                          try {
                            nav.open({
                              screen: DslScreenKitWebScreenKit.Basket,
                              input: undefined,
                              callbacks: {},
                              presentation: "sheet",
                              transition: {
                                kind: "slideUp",
                                duration: 300,
                                curve: "easeOut",
                              },
                            });
                          } catch (x1) {
                            if (error === null) {
                              error = catchError(x1, "Home: element openBasket: events.tap", "route 0");
                            }
                          }
                        },
                      ),
...
                >
                  <Button
                    text={"Basket"}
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
                    variant={"outlined"}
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
                <Host
                  id={"leave"}
                  style={
...
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      flexShrink: 0,
...
                  events={
...
                      tap: latestHandler(
                        latestHandlers,
                        "Home: element leave: events.tap",
                        async () => {
                          let error: DslErrorView<any> | null = null;
                          try {
                            nav.open({
                              screen: DslScreenKitWebScreenKit.ConfirmLeave,
                              input: {
                                message: "Leave the shop?",
                              },
                              callbacks: {},
                              presentation: "dialog",
                              transition: {
                                kind: "scale",
                                duration: 200,
                                curve: "easeOutBack",
                              },
                            });
                          } catch (x1) {
                            if (error === null) {
                              error = catchError(x1, "Home: element leave: events.tap", "route 0");
                            }
                          }
                        },
                      ),
...
                >
                  <Button
                    text={"Leave"}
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
                    variant={"text"}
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
                <Host
                  id={"pay"}
                  style={
...
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      flexShrink: 0,
...
                  events={
...
                      tap: latestHandler(
                        latestHandlers,
                        "Home: element pay: events.tap",
                        async () => {
                          let error: DslErrorView<any> | null = null;
                          let result = DslScreenKitWebLogicFrontend.Checkout.zeroOutput();
                          try {
                            const x1: Parameters<typeof DslScreenKitWebLogicFrontend.Checkout>[0] = {
                              "productIds": cartStore.value.productIds,
                            };
                            result = await DslScreenKitWebLogicFrontend.Checkout(x1);
                          } catch (x2) {
                            if (error === null) {
                              error = catchError(x2, "Home: element pay: events.tap", "logic");
                            }
                          }
                          let x3 = false;
                          try {
                            x3 = result.orderId !== "";
                          } catch (x4) {
                            if (error === null) {
                              error = catchError(x4, "Home: element pay: events.tap", "route 0 when");
                            }
                          }
                          if (x3) {
                            try {
                              nav.open({
                                screen: DslScreenKitWebScreenKit.Receipt,
                                input: { "orderId": result.orderId },
                                callbacks: {},
                                presentation: "push",
                                transition: {
                                  kind: "platformDefault",
                                  duration: 300,
                                  curve: "easeInAndOut",
                                },
                              });
                            } catch (x5) {
                              if (error === null) {
                                error = catchError(x5, "Home: element pay: events.tap", "route 0");
                              }
                            }
                            return;
                          }
                          try {
                            nav.open({
                              screen: DslScreenKitWebScreenKit.Checkout,
                              input: { "total": cartStore.value.count },
                              callbacks: {},
                              presentation: "push",
                              transition: {
                                kind: "platformDefault",
                                duration: 300,
                                curve: "easeInAndOut",
                              },
                            });
                          } catch (x6) {
                            if (error === null) {
                              error = catchError(x6, "Home: element pay: events.tap", "route 1");
                            }
                          }
                        },
                      ),
...
                >
                  <Button
                    text={"Checkout"}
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
                    variant={"elevated"}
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
                <Host
                  id={"openSettings"}
                  style={
...
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      flexShrink: 0,
...
                  events={
                    {
                      tap: latestHandler(
                        latestHandlers,
                        "Home: element openSettings: events.tap",
                        async () => {
                          let error: DslErrorView<any> | null = null;
...
                              screen: DslScreenKitWebScreenKit.Settings,
                              input: undefined,
...
                                kind: "slideLeft",
...
                          } catch (x1) {
...
                              error = catchError(x1, "Home: element openSettings: events.tap", "route 0");
...
                        },
                      ),
                    }
                  }
                >
                  <Button
                    text={"Settings"}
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
                    variant={"text"}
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
                <Host
                  id={"help"}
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
                  events={
                    {
                      tap: latestHandler(
                        latestHandlers,
                        "Home: element help: events.tap",
                        async () => {
                          let error: DslErrorView<any> | null = null;
                          try {
                            nav.openUrl("https://primegraph.ai/help", "external");
                          } catch (x1) {
                            if (error === null) {
                              error = catchError(x1, "Home: element help: events.tap", "route 0");
                            }
...
                        },
                      ),
                    }
...
                >
                  <Button
                    text={"Help"}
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
                    variant={"text"}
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
                <Host
                  id={"info"}
                  style={
...
                      position: "relative",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      flexShrink: 0,
...
                  events={
...
                      tap: latestHandler(
                        latestHandlers,
                        "Home: element info: events.tap",
                        async () => {
                          let state: State = liveState.get();
                          const setState = (next: State | ((prev: State) => State)): void => {
                            state = typeof next === 'function' ? next(state) : next;
                            liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                          };
                          let error: DslErrorView<any> | null = null;
                          try {
                            setState((prev) => ({ ...prev, showDialog: true }));
                          } catch (x1) {
                            if (error === null) {
                              error = catchError(x1, "Home: element info: events.tap", "assign showDialog");
                            }
                          }
                        },
                      ),
...
                >
                  <Button
                    text={"Info"}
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
              </Row>
            </Host>
            <Host
              id={"infoDialog"}
              style={
                {
                  position: pick({ "true": "fixed", "false": "relative" }, String(state.showDialog)),
                  boxSizing: "border-box",
                  display: pick({ "true": "flex", "false": "none" }, String(state.showDialog)),
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
                  top: pick({ "true": 0, "false": undefined }, String(state.showDialog)),
                  right: pick({ "true": 0, "false": undefined }, String(state.showDialog)),
                  bottom: pick({ "true": 0, "false": undefined }, String(state.showDialog)),
                  left: pick({ "true": 0, "false": undefined }, String(state.showDialog)),
                  zIndex: pick({ "true": 50, "false": undefined }, String(state.showDialog)),
                  pointerEvents: pick({ "true": "none", "false": undefined }, String(state.showDialog)),
                }
              }
            >
              <Dialog
                kind={"informational"}
                title={"Heads up"}
                message={"Your basket is kept on this device."}
                confirmText={null}
                dismissText={null}
                width={null}
                height={null}
                backgroundColor={"var(--sk-color-secondaryBackground)"}
                barrierColor={"#00000080"}
                modal={true}
                dismissible={true}
                placement={
...
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
...
                radius={
...
                    borderTopLeftRadius: "0px",
                    borderTopRightRadius: "0px",
                    borderBottomRightRadius: "0px",
                    borderBottomLeftRadius: "0px",
...
                elevation={6}
                shadowColor={null}
                titleStyle={
                  {
                    fontFamily: "Nunito",
                    fontSize: "24px",
                    fontWeight: 600,
                    fontStyle: "normal",
                    letterSpacing: "0px",
                    lineHeight: 1.2,
                    color: "var(--sk-color-primaryText)",
...
                }
                messageStyle={
                  {
                    fontFamily: "Nunito Sans",
                    fontSize: "14px",
                    fontWeight: 400,
                    fontStyle: "normal",
                    letterSpacing: "0px",
                    lineHeight: 1.5,
                    color: "var(--sk-color-secondaryText)",
...
                }
                buttonStyle={
...
                    fontFamily: "Nunito Sans",
                    fontSize: "16px",
                    fontWeight: 400,
                    fontStyle: "normal",
                    letterSpacing: "0px",
                    lineHeight: 1.5,
                    color: "var(--sk-color-primary)",
...
                    dismiss: latestHandler(
...
                      "Home: element infoDialog: events.dismiss",
                      async (x2: unknown) => {
                        let state: State = liveState.get();
                        const setState = (next: State | ((prev: State) => State)): void => {
                          state = typeof next === 'function' ? next(state) : next;
                          liveState.set((prev) => (typeof next === 'function' ? next(prev) : next));
                        };
...
                          runtime.validateSchema(schemaOfInfoDialogDismissEvent, x2, 'event');
                        } catch (x3) {
                          if (error === null) {
                            error = catchError(x3, "Home: element infoDialog: events.dismiss", "seam");
                          }
                        }
                        try {
                          setState((prev) => ({ ...prev, showDialog: false }));
...
                            error = catchError(x1, "Home: element infoDialog: events.dismiss", "assign showDialog");
...
              />
            </Host>
            <Host
              id={"savedSnack"}
              style={
                {
                  position: pick({ "true": "fixed", "false": "relative" }, String(state.showSnack)),
                  boxSizing: "border-box",
                  display: pick({ "true": "flex", "false": "none" }, String(state.showSnack)),
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
                  top: pick({ "true": 0, "false": undefined }, String(state.showSnack)),
                  right: pick({ "true": 0, "false": undefined }, String(state.showSnack)),
                  bottom: pick({ "true": 0, "false": undefined }, String(state.showSnack)),
                  left: pick({ "true": 0, "false": undefined }, String(state.showSnack)),
                  zIndex: pick({ "true": 50, "false": undefined }, String(state.showSnack)),
                  pointerEvents: pick({ "true": "none", "false": undefined }, String(state.showSnack)),
                }
              }
            >
              <SnackBar
                open={state.showSnack}
                message={"Welcome back"}
                textStyle={
                  {
                    fontFamily: "Nunito Sans",
                    fontSize: "14px",
                    fontWeight: 400,
                    fontStyle: "normal",
                    letterSpacing: "0px",
                    lineHeight: 1.5,
                    color: "var(--sk-color-primaryText)",
...
                }
                actionLabel={null}
                actionStyle={
                  {
                    fontFamily: "Nunito Sans",
                    fontSize: "16px",
                    fontWeight: 400,
                    fontStyle: "normal",
                    letterSpacing: "0px",
                    lineHeight: 1.5,
                    color: "var(--sk-color-secondaryText)",
...
                }
                actionColor={"var(--sk-color-primary)"}
                duration={3000}
                backgroundColor={"var(--sk-color-secondaryBackground)"}
                showCloseIcon={false}
                closeColor={"var(--sk-color-secondaryText)"}
                closeIcon={{ icon: { set: "material", name: "close" }, size: 20, color: null }}
                closeButtonLabel={null}
                elevation={6}
                shadowColor={null}
                radius={
...
                    borderTopLeftRadius: "4px",
                    borderTopRightRadius: "4px",
                    borderBottomRightRadius: "4px",
                    borderBottomLeftRadius: "4px",
...
                    dismiss: latestHandler(
...
                      "Home: element savedSnack: events.dismiss",
                      async (x2: unknown) => {
...
                          runtime.validateSchema(schemaOfSavedSnackDismissEvent, x2, 'event');
                        } catch (x3) {
                          if (error === null) {
                            error = catchError(x3, "Home: element savedSnack: events.dismiss", "seam");
                          }
                        }
                        try {
                          setState((prev) => ({ ...prev, showSnack: false }));
...
                            error = catchError(x1, "Home: element savedSnack: events.dismiss", "assign showSnack");
...
              />
            </Host>
            <Host
              id={"muiSection"}
              style={
...
                  position: "relative",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  flexShrink: 0,
...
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
...
                    }
                  >
                    <MuiDivider />
                  </Host>
                )}
              >
...
                  id={"muiSearch"}
...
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
...
                        try {
                          setState((prev) => ({ ...prev, query: event.value }));
                        } catch (x1) {
                          if (error === null) {
                            error = catchError(x1, "Home: element muiSearch: events.change", "assign query");
                          }
...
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
...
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
...
                        try {
                          setState((prev) => ({ ...prev, category: (event.value ?? "all") }));
                        } catch (x1) {
                          if (error === null) {
                            error = catchError(x1, "Home: element muiCategory: events.change", "assign category");
                          }
...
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
...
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
...
                    >
                      <MuiCardHeader
                        title="Basket"
                        subheader={String(cartStore.value.count) + " items"}
                        action={(
                          <Host
                            id={"muiBasketBadge"}
...
                                position: "relative",
                                boxSizing: "border-box",
                                display: "flex",
                                flexDirection: "column",
                                minWidth: 0,
                                flexShrink: 0,
...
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
...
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
                          setState((prev) => ({ ...prev, showSnack: true }));
                        } catch (x1) {
                          if (error === null) {
                            error = catchError(x1, "Home: element muiSave: events.click", "assign showSnack");
                          }
                        }
                      },
                    )}
...
                    <Host
                      id={"muiSaveLabel"}
...
                          position: "relative",
                          boxSizing: "border-box",
                          display: "flex",
                          flexDirection: "column",
                          minWidth: 0,
                          flexShrink: 0,
...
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
            </Host>
          </Column>
        </Host>
      </AnimationsProvider>
```
Imports: import { AnimationsProvider, useAnimations } from '../elements/animations.ts';; import { Column } from '../elements/Column.tsx';; import { Row } from '../elements/Row.tsx';; import { Image as ImageElement } from '../elements/Image.tsx';; import { default as x1 } from '../../../assets/Logo-6856ef8d.png?url';; import { Host } from '../elements/Host.tsx';; import { Text as TextElement } from '../elements/Text.tsx';; import { bandValue, pick } from '../elements/responsive.ts';; import { Icon } from '../elements/Icon.tsx';; import { Stack } from '../elements/Stack.tsx';; import { LottieAnimation } from '../elements/LottieAnimation.tsx';; import { default as x3 } from '../../../assets/Hero-16affadf.lottie?url';; import { TextField } from '../elements/TextField.tsx';; import { z } from 'zod';; import { runtime } from '../../../runtime/index.ts';; import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';; import { DropDown } from '../elements/DropDown.tsx';; import { Switch } from '../elements/Switch.tsx';; import { Slider } from '../elements/Slider.tsx';; import { ListView } from '../elements/ListView.tsx';; import { ProductCardSizeCompact } from '../components/ProductCardSizeCompact.tsx';; import { Button } from '../elements/Button.tsx';; import { TabBar } from '../elements/TabBar.tsx';; import { Chart, chartLabel, chartValue } from '../elements/Chart.tsx';; import { Calendar } from '../elements/Calendar.tsx';; import { Barcode } from '../elements/Barcode.tsx';; import { Markdown } from '../elements/Markdown.tsx';; import { Card } from '../elements/Card.tsx';; import { PdfViewer } from '../elements/PdfViewer.tsx';; import { default as x4 } from '../../../assets/Guide-6c308e65.pdf?url';; import { Map as MapElement } from '../elements/Map.tsx';; import { DrawingPad } from '../elements/DrawingPad.tsx';; import { ConditionalBuilder } from '../elements/ConditionalBuilder.tsx';; import { ToneChip } from '../components/ToneChip.tsx';; import { RatingBadge } from '../customComponents/RatingBadge.tsx';; import { Dialog } from '../elements/Dialog.tsx';; import { SnackBar } from '../elements/SnackBar.tsx';; import { Autocomplete as MuiAutocomplete, Button as MuiButton, Card as MuiCard, CardHeader as MuiCardHeader, Divider as MuiDivider, Stack as MuiStack, TextField as MuiTextField } from '@mui/material';; import * as DslScreenKitWebLogicFrontend from '../../../frontend/DslScreenKitWebLogicFrontend/index.ts';; import * as DslScreenKitWebScreenKit from '../app/screens.tsx';
Runtime helpers: validateSchema

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen handler.routes


#### Fields
- routes: ScreenKitRoutesList, required

##### ScreenKitRoutesList - Ordered route table of a handler; the first matching route wins


#### What it compiles into
##### screen.route.screen (productItem.opened route 0 (dsl-screen-kit-web))
The same, word for word, as under "screen route.screen" above.

##### screen.route.url (help.tap route 0 (dsl-screen-kit-web))
The same, word for word, as under "screen route.url" above.

##### screen.route.back (productBack.tap route 0 (dsl-screen-kit-web))
The same, word for word, as under "screen route.back" above.

##### screen.route.route (refresh.tap route 0 (dsl-screen-kit-web))
The same, word for word, as under "screen route.route" above.

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen handler.emit
Component event raised to the host; components only, null otherwise

#### Fields
- emit: ScreenKitEmit, optional, nullable: true - Component event raised to the host; components only, null otherwise

##### ScreenKitEmit - Raises one of the declared events of the enclosing component to its host
- event: string, required - Name of an event the enclosing component declares
- payload: string, required - DSL expression forming the event payload


#### What it compiles into
##### screen.handler.emit (cardRoot.tap emit (dsl-screen-kit-web))
DSL:
```
emit:
  event: opened
  payload: '${{ "productId": input.product.id }}'
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/components/ProductCard.tsx
      events={
        {
          tap: latestHandler(
            latestHandlers,
            "ProductCard: element cardRoot: events.tap",
            async () => {
              let error: DslErrorView<any> | null = null;
              try {
                events.opened({ "productId": input.product.id });
              } catch (x1) {
                if (error === null) {
                  error = catchError(x1, "ProductCard: element cardRoot: events.tap", "emit");
                }
              }
            },
          ),
        }
      }
```
Imports: import { catchError, latestHandler } from '../../../runtime/screen-kit.ts';; import type { DslErrorView } from '@primegraph/core';

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen handler.requestPermissions


#### Fields
- requestPermissions: ScreenKitPermissionsList, optional

##### ScreenKitPermissionsList - Permissions a handler requests on demand


#### What it compiles into
Not emitted for TypeScript / react: the emitter emits it only for Swift / swiftui, Kotlin / compose.

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen state
Local state of the screen; null when the screen keeps no state

#### Fields
- state: ScreenKitState, optional, nullable: true - Local state of the screen; null when the screen keeps no state

##### ScreenKitState - Local state of a screen or component; mutated only through the state.set callback sentinel, through bind on form elements and through the assign of a handler
- schema: JsonSchema, required
- initial: ScreenKitJsonValue, required - Initial value of the state; a JSON literal or a `${...}` expression over the node input and the bound stores, typed against schema

##### JsonSchema - OpenAPI 3.0.4 Schema Object (extended subset of JSON Schema Draft Wright-00)
- $ref: string, optional - Reference to another schema or component
- title: string, optional - Human-readable title of the schema
- description: string, optional - Detailed description of the schema (supports CommonMark syntax)
- type: OpenapiDataType, optional
- format: string, optional - String format (date-time, email, uuid, uri, etc.)
- default: any, optional - Default value conforming to the defined type
- multipleOf: number, optional
- maximum: number, optional
- exclusiveMaximum: number, optional
- minimum: number, optional
- exclusiveMinimum: number, optional
- maxLength: integer, optional, minimum: 0
- minLength: integer, optional, minimum: 0
- pattern: string, optional - Regular expression pattern to match (ECMA-262 dialect)
- maxItems: integer, optional, minimum: 0
- minItems: integer, optional, minimum: 0
- uniqueItems: boolean, optional
- maxProperties: integer, optional, minimum: 0
- minProperties: integer, optional, minimum: 0
- required: string[], optional - List of required property names
- enum: string[], optional - List of allowed constant values
- allOf: JsonSchema[], optional
- oneOf: JsonSchema[], optional
- anyOf: JsonSchema[], optional
- not: JsonSchema, optional
- items: JsonSchema, optional - Schema for array items
- properties: map of JsonSchema, optional - Object property definitions
- additionalProperties: boolean | JsonSchema, optional - Whether additional properties are allowed or define their schema
- nullable: boolean, optional - Allows null values for this schema
- discriminator: object, optional - Used for polymorphism support
- readOnly: boolean, optional - Marks property as read-only (for responses only)
- writeOnly: boolean, optional - Marks property as write-only (for requests only)
- xml: object, optional - Additional XML metadata
- externalDocs: object, optional - Additional external documentation
- example: any, optional - Example instance of the schema
- deprecated: boolean, optional - Indicates that this schema or property is deprecated

##### ScreenKitJsonValue - A value of a declared type: a JSON literal of any kind (object, list, string, number, boolean or null) or a `${...}` DSL expression, both typed against the declared schema


#### What it compiles into
##### screen.state (Home.state.userId2 (dsl-screen-kit-web))
DSL:
```
state:
  schema:
    properties:
      userId2:
        type: string
```
TypeScript / react:
```
--- src/screen-kit/DslScreenKitWebScreenKit/app/entries.tsx
    userId2?: string;
--- src/screen-kit/DslScreenKitWebScreenKit/app/transports.tsx
    userId2?: string;
--- src/screen-kit/DslScreenKitWebScreenKit/screens/Home.tsx
  userId2?: string;
```

#### Example (technical capability)
Technical capability — the form the product accepts; not a model of a good result.
From shared/dsl/showcase/dsl-screen-kit-default-theme-android.yaml at theme.templates.MainGoal.value:
```yaml
kind: screen
state:
  schema:
    type: object
    required:
      - goal
    properties:
      goal:
        type: string
  initial: '{"goal":""}'
```

### screen entry
An entry subscription of a screen; on its source it optionally runs logic, writes the state, requests permissions, then evaluates the route table, in the order of a handler; a step that fails is skipped and the first failure is kept in `error`, as for a handler

#### Fields
##### ScreenKitEntry - An entry subscription of a screen; on its source it optionally runs logic, writes the state, requests permissions, then evaluates the route table, in the order of a handler; a step that fails is skipped and the first failure is kept in `error`, as for a handler
- name: string, required - Name of the subscription, unique within the screen
- source: ScreenKitEntrySource, required
- logic: ScreenKitLogicCall, optional, nullable: true - Block called when the source fires; null when no logic runs
- assign: ScreenKitStateAssignsList, optional - State writes applied after the logic and before the routes; empty for none
- routes: ScreenKitRoutesList, required
- requestPermissions: ScreenKitPermissionsList, optional

##### ScreenKitEntrySource - What an entry subscribes to, discriminated by kind; a platform event of the graph platform, the web route the screen opens at, a callback of a frontend transport, or the unhandled errors of the app
One of: ScreenKitWebEntrySource, ScreenKitWebRouteEntrySource, ScreenKitWebNotFoundEntrySource, ScreenKitIosEntrySource, ScreenKitAndroidEntrySource, ScreenKitTransportCallbackEntrySource, ScreenKitUnhandledErrorEntrySource

##### ScreenKitLogicCall - spelled out above, at its first use.

##### ScreenKitStateAssignsList - State writes of a handler, applied in order; each sees the writes before it

##### ScreenKitRoutesList - Ordered route table of a handler; the first matching route wins

##### ScreenKitPermissionsList - Permissions a handler requests on demand


#### What it compiles into
##### screen.entry.webRoute (Home.OpenHome (dsl-screen-kit-web))
The same, word for word, as under "screen entry.webRoute" above.

##### screen.entry.web (Home.Appear (dsl-screen-kit-web))
The same, word for word, as under "screen entry.web" above.

##### screen.entry.transportCallback (Home.UserChanged (dsl-screen-kit-web))
The same, word for word, as under "screen entry.transportCallback" above.

##### screen.entry.web (Home.OnRouteClose (dsl-screen-kit-web))
The same, word for word, as under "screen entry.web" above.

##### screen.entry.web (Home.OnDisappear (dsl-screen-kit-web))
The same, word for word, as under "screen entry.web" above.

##### screen.entry.web (Home.OnResume (dsl-screen-kit-web))
The same, word for word, as under "screen entry.web" above.

##### screen.entry.web (Home.OnPause (dsl-screen-kit-web))
The same, word for word, as under "screen entry.web" above.

##### screen.entry.web (Home.OnResize (dsl-screen-kit-web))
The same, word for word, as under "screen entry.web" above.

##### screen.entry.web (Home.OnBreakpointChange (dsl-screen-kit-web))
The same, word for word, as under "screen entry.web" above.

##### screen.entry.web (Home.OnOrientationChange (dsl-screen-kit-web))
The same, word for word, as under "screen entry.web" above.

##### screen.entry.web (Home.OnThemeChange (dsl-screen-kit-web))
The same, word for word, as under "screen entry.web" above.

##### screen.entry.web (Home.OnLocaleChange (dsl-screen-kit-web))
The same, word for word, as under "screen entry.web" above.

##### screen.entry.web (Home.OnOnline (dsl-screen-kit-web))
The same, word for word, as under "screen entry.web" above.

##### screen.entry.web (Home.OnOffline (dsl-screen-kit-web))
The same, word for word, as under "screen entry.web" above.

##### screen.entry.webNotFound (Home.OnWebNotFound (dsl-screen-kit-web))
The same, word for word, as under "screen entry.webNotFound" above.

##### screen.entry.unhandledError (Oops.Failed (dsl-screen-kit-web-plain))
The same, word for word, as under "screen entry.unhandledError" above.

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen handler
Reaction to an event, run in this order; optionally runs logic, writes the state, starts element animations, raises a component event, requests permissions, then evaluates the route table. The payload an element hands is checked against the payload the element declares and converted into its type first, `event` holding its zero when it does not fit. No step fails the handler - a step that fails is skipped and the rest of the chain runs - and `error` is null until one fails, then the `{ code, payload }` of the first failure (`VALIDATION_FAILED` with the `path`, `expected` and `actual` of the first mismatch for a payload that does not fit, else the code the logic or a failing expression raised). The logic is handed its input unchecked, as a server hands it to a block behind its transport; `result` is its output, the zero of the declared output when it failed; a route whose condition fails is not taken

#### Fields
##### ScreenKitHandler - Reaction to an event, run in this order; optionally runs logic, writes the state, starts element animations, raises a component event, requests permissions, then evaluates the route table. The payload an element hands is checked against the payload the element declares and converted into its type first, `event` holding its zero when it does not fit. No step fails the handler - a step that fails is skipped and the rest of the chain runs - and `error` is null until one fails, then the `{ code, payload }` of the first failure (`VALIDATION_FAILED` with the `path`, `expected` and `actual` of the first mismatch for a payload that does not fit, else the code the logic or a failing expression raised). The logic is handed its input unchecked, as a server hands it to a block behind its transport; `result` is its output, the zero of the declared output when it failed; a route whose condition fails is not taken
- logic: ScreenKitLogicCall, optional, nullable: true - Block called when the event fires; null when no logic runs
- assign: ScreenKitStateAssignsList, optional - State writes applied after the logic and before the routes; empty for none
- animate: ScreenKitAnimationStart[], optional - Element animations started after the state writes and before the routes, in order; empty for none
- routes: ScreenKitRoutesList, required
- emit: ScreenKitEmit, optional, nullable: true - Component event raised to the host; components only, null otherwise
- requestPermissions: ScreenKitPermissionsList, optional

##### ScreenKitLogicCall - spelled out above, at its first use.

##### ScreenKitStateAssignsList - State writes of a handler, applied in order; each sees the writes before it

##### ScreenKitAnimationStart - spelled out above, at its first use.

##### ScreenKitRoutesList - Ordered route table of a handler; the first matching route wins

##### ScreenKitEmit - spelled out above, at its first use.

##### ScreenKitPermissionsList - Permissions a handler requests on demand


#### What it compiles into
##### screen.event (search.submit (dsl-screen-kit-web))
The same, word for word, as under "screen handler.logic" above.

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.

### screen route
One row of a route table; the first route whose condition holds wins

#### Fields
##### ScreenKitRoute - One row of a route table; the first route whose condition holds wins
- when: string, optional, nullable: true - Boolean DSL expression over input, state, stores, event, result and error; null marks the default route, which must be last
- target: ScreenKitRouteTarget, required

##### ScreenKitRouteTarget - What a matching route does, discriminated by kind
One of: ScreenKitScreenTarget, ScreenKitBackTarget, ScreenKitUrlTarget, ScreenKitRouteNavigationTarget


#### What it compiles into
##### screen.route.screen (productItem.opened route 0 (dsl-screen-kit-web))
The same, word for word, as under "screen route.screen" above.

##### screen.route.url (help.tap route 0 (dsl-screen-kit-web))
The same, word for word, as under "screen route.url" above.

##### screen.route.back (productBack.tap route 0 (dsl-screen-kit-web))
The same, word for word, as under "screen route.back" above.

##### screen.route.route (refresh.tap route 0 (dsl-screen-kit-web))
The same, word for word, as under "screen route.route" above.

#### Example (technical capability)
The same, word for word, as under "screen entry.web" above.
