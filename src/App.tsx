import { useCallback, useEffect, useRef, useState } from 'react';
import { appById, apps } from './apps';
import { projects } from './data/content';
import { DeskItems } from './DeskItems';
import { LeafMark } from './icons';
import { Wallpaper } from './Wallpaper';
import { Window } from './Window';
import { useWindowManager } from './wm';

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(t);
  }, []);
  return now;
}

export function App() {
  const wm = useWindowManager();
  const { open } = wm;
  const now = useClock();
  const [selected, setSelected] = useState<string | null>(null);

  const openApp = useCallback(
    (appId: string) => {
      const app = appById(appId);
      if (app) open({ id: app.id, appId: app.id, title: app.title, w: app.w, h: app.h });
    },
    [open],
  );

  const openProject = useCallback(
    (slug: string) => {
      const app = appById('project');
      const project = projects.find((p) => p.slug === slug);
      if (!app || !project) return;
      open({
        id: `project:${slug}`,
        appId: 'project',
        title: project.name,
        w: app.w,
        h: app.h,
        props: { slug },
      });
    },
    [open],
  );

  // Greet first-time visitors with the About window.
  useEffect(() => {
    openApp('about');
  }, [openApp]);

  // On a narrow screen the tab row scrolls; keep the active window's tab in view.
  const tabsRef = useRef<HTMLElement>(null);
  useEffect(() => {
    tabsRef.current?.querySelector('.tab.is-active')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [wm.activeId, wm.wins.length]);

  return (
    <div className="desktop" onPointerDown={() => setSelected(null)}>
      <header className="menubar">
        <button type="button" className="menubar-brand" onClick={() => openApp('about')}>
          <LeafMark />
          Iestin Evans
        </button>
        <nav ref={tabsRef} className="menubar-tabs" aria-label="Open windows">
          {wm.wins.map((w) => (
            <button
              key={w.id}
              type="button"
              className={`tab${w.id === wm.activeId ? ' is-active' : ''}`}
              onClick={() => (w.id === wm.activeId ? wm.minimize(w.id) : wm.focus(w.id))}
            >
              {w.title}
            </button>
          ))}
        </nav>
        <time className="menubar-clock" dateTime={now.toISOString()}>
          {now.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
          {' · '}
          {now.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })}
        </time>
      </header>

      <main className="desktop-area">
        <h1 className="sr-only">Iestin Evans — senior software developer</h1>
        <Wallpaper />
        <DeskItems />
        <ul className="icons">
          {apps
            .filter((a) => a.icon)
            .map((a, i) => (
              <li key={a.id} className={a.id === 'trash' ? 'is-trash' : undefined} style={{ rotate: `${[-2, 1.5, -1, 2.5, -1.5, 1, -2.5][i % 7]}deg` }}>
                <button
                  type="button"
                  className={`icon${selected === a.id ? ' is-selected' : ''}`}
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => {
                    setSelected(a.id);
                    openApp(a.id);
                  }}
                >
                  <span className="icon-art">{a.icon}</span>
                  <span className="icon-label">{a.title}</span>
                </button>
              </li>
            ))}
        </ul>
        <p className="desktop-hint">Click an icon to open it</p>

        {wm.wins.map((w) => {
          const app = appById(w.appId);
          if (!app) return null;
          const Body = app.component;
          return (
            <Window key={w.id} win={w} active={w.id === wm.activeId} wm={wm}>
              <Body win={w} openApp={openApp} openProject={openProject} />
            </Window>
          );
        })}
      </main>
    </div>
  );
}
