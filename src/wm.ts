import { useCallback, useReducer } from 'react';

export interface Win {
  id: string;
  appId: string;
  title: string;
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
  minimized: boolean;
  maximized: boolean;
  props?: Record<string, string>;
}

export interface OpenRequest {
  id: string;
  appId: string;
  title: string;
  w: number;
  h: number;
  props?: Record<string, string>;
}

type Action =
  | { type: 'open'; req: OpenRequest }
  | { type: 'close'; id: string }
  | { type: 'focus'; id: string }
  | { type: 'move'; id: string; x: number; y: number }
  | { type: 'resize'; id: string; w: number; h: number }
  | { type: 'minimize'; id: string }
  | { type: 'toggleMax'; id: string };

interface State {
  wins: Win[];
  top: number;
}

export const BAR_HEIGHT = 40;
const MIN_W = 280;
const MIN_H = 180;

function patch(state: State, id: string, change: Partial<Win>): State {
  return { ...state, wins: state.wins.map((w) => (w.id === id ? { ...w, ...change } : w)) };
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'open': {
      const top = state.top + 1;
      const existing = state.wins.find((w) => w.id === action.req.id);
      if (existing) {
        return { ...patch(state, existing.id, { z: top, minimized: false }), top };
      }
      // Window coordinates are relative to the desktop area below the menu bar.
      const vw = window.innerWidth;
      const vh = window.innerHeight - BAR_HEIGHT;
      const w = Math.min(action.req.w, vw - 24);
      const h = Math.min(action.req.h, vh - 24);
      // Cascade new windows so they don't stack exactly on top of each other.
      const step = (state.wins.length % 6) * 28;
      const x = Math.max(12, Math.min((vw - w) / 2 + step - 60, vw - w - 12));
      const y = Math.max(12, Math.min((vh - h) / 2 + step - 40, vh - h - 12));
      const win: Win = { ...action.req, w, h, x, y, z: top, minimized: false, maximized: false };
      return { wins: [...state.wins, win], top };
    }
    case 'close':
      return { ...state, wins: state.wins.filter((w) => w.id !== action.id) };
    case 'focus': {
      const win = state.wins.find((w) => w.id === action.id);
      if (!win || (win.z === state.top && !win.minimized)) return state;
      const top = state.top + 1;
      return { ...patch(state, action.id, { z: top, minimized: false }), top };
    }
    case 'move': {
      // Keep the title bar reachable: never above the menu bar or fully off-screen.
      const x = Math.max(-200, Math.min(action.x, window.innerWidth - 80));
      const y = Math.max(0, Math.min(action.y, window.innerHeight - BAR_HEIGHT - 40));
      return patch(state, action.id, { x, y });
    }
    case 'resize':
      return patch(state, action.id, {
        w: Math.max(MIN_W, action.w),
        h: Math.max(MIN_H, action.h),
      });
    case 'minimize':
      return patch(state, action.id, { minimized: true });
    case 'toggleMax': {
      const win = state.wins.find((w) => w.id === action.id);
      if (!win) return state;
      return patch(state, action.id, { maximized: !win.maximized });
    }
  }
}

export function useWindowManager() {
  const [state, dispatch] = useReducer(reducer, { wins: [], top: 1 });

  const open = useCallback((req: OpenRequest) => dispatch({ type: 'open', req }), []);
  const close = useCallback((id: string) => dispatch({ type: 'close', id }), []);
  const focus = useCallback((id: string) => dispatch({ type: 'focus', id }), []);
  const move = useCallback(
    (id: string, x: number, y: number) => dispatch({ type: 'move', id, x, y }),
    [],
  );
  const resize = useCallback(
    (id: string, w: number, h: number) => dispatch({ type: 'resize', id, w, h }),
    [],
  );
  const minimize = useCallback((id: string) => dispatch({ type: 'minimize', id }), []);
  const toggleMax = useCallback((id: string) => dispatch({ type: 'toggleMax', id }), []);

  const visible = state.wins.filter((w) => !w.minimized);
  const activeId = visible.length ? visible.reduce((a, b) => (a.z > b.z ? a : b)).id : null;

  return { wins: state.wins, activeId, open, close, focus, move, resize, minimize, toggleMax };
}

export type WindowManager = ReturnType<typeof useWindowManager>;
