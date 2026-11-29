import { type PointerEvent, type ReactNode, useEffect, useRef } from 'react';
import type { Win, WindowManager } from './wm';

interface Props {
  win: Win;
  active: boolean;
  wm: WindowManager;
  children: ReactNode;
}

type Drag = { kind: 'move' | 'resize'; startX: number; startY: number; a: number; b: number };

export function Window({ win, active, wm, children }: Props) {
  const drag = useRef<Drag | null>(null);
  const ref = useRef<HTMLElement>(null);

  // Move keyboard focus into a window when it becomes the active one.
  useEffect(() => {
    if (active && ref.current && !ref.current.contains(document.activeElement)) {
      ref.current.focus({ preventScroll: true });
    }
  }, [active]);

  const begin = (kind: Drag['kind']) => (e: PointerEvent<HTMLElement>) => {
    if (e.button !== 0 || win.maximized) return;
    if ((e.target as HTMLElement).closest('button')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current =
      kind === 'move'
        ? { kind, startX: e.clientX, startY: e.clientY, a: win.x, b: win.y }
        : { kind, startX: e.clientX, startY: e.clientY, a: win.w, b: win.h };
  };

  const onMove = (e: PointerEvent<HTMLElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (d.kind === 'move') wm.move(win.id, d.a + dx, d.b + dy);
    else wm.resize(win.id, d.a + dx, d.b + dy);
  };

  const end = () => {
    drag.current = null;
  };

  const titleId = `title-${win.id}`;

  return (
    <section
      ref={ref}
      className={`window${active ? ' is-active' : ''}${win.maximized ? ' is-max' : ''}`}
      style={{ left: win.x, top: win.y, width: win.w, height: win.h, zIndex: win.z }}
      hidden={win.minimized}
      role="dialog"
      aria-labelledby={titleId}
      tabIndex={-1}
      onPointerDown={() => wm.focus(win.id)}
      onKeyDown={(e) => {
        if (e.key === 'Escape') wm.close(win.id);
      }}
    >
      <header
        className="window-bar"
        onPointerDown={begin('move')}
        onPointerMove={onMove}
        onPointerUp={end}
        onPointerCancel={end}
        onDoubleClick={() => wm.toggleMax(win.id)}
      >
        <h2 id={titleId} className="window-title">
          {win.title}
        </h2>
        <div className="window-controls">
          <button type="button" aria-label="Minimise" onClick={() => wm.minimize(win.id)}>
            <svg viewBox="0 0 12 12" aria-hidden="true">
              <path d="M2 9.5h8" />
            </svg>
          </button>
          <button
            type="button"
            className="ctl-max"
            aria-label={win.maximized ? 'Restore' : 'Maximise'}
            onClick={() => wm.toggleMax(win.id)}
          >
            <svg viewBox="0 0 12 12" aria-hidden="true">
              <rect x="2.5" y="2.5" width="7" height="7" rx="1" />
            </svg>
          </button>
          <button
            type="button"
            className="ctl-close"
            aria-label="Close"
            onClick={() => wm.close(win.id)}
          >
            <svg viewBox="0 0 12 12" aria-hidden="true">
              <path d="M2.5 2.5l7 7M9.5 2.5l-7 7" />
            </svg>
          </button>
        </div>
      </header>
      <div className="window-body">{children}</div>
      <div
        className="window-resize"
        aria-hidden="true"
        onPointerDown={begin('resize')}
        onPointerMove={onMove}
        onPointerUp={end}
        onPointerCancel={end}
      />
    </section>
  );
}
