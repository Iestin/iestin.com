import { type KeyboardEvent, type PointerEvent, useEffect, useRef, useState } from 'react';

// Shutterbug: animals wander into the clearing. Frame them in the viewfinder and
// press the shutter. Rarer animals are worth more and leave sooner. Three levels,
// each with a points target to reach before the next one opens.

interface Species {
  emoji: string;
  name: string;
  points: number;
  /** How long it stays on screen, in ms. */
  life: number;
  /** Relative chance of appearing. */
  weight: number;
  /** How it moves in the levels where animals move. */
  pattern: Pattern;
  /** Birds can be anywhere; everything else stays on the ground. */
  flies: boolean;
}

/**
 * straight: a steady line. zigzag: darts side to side along its path. arc: a curved swoop.
 * hop: moves in bursts with pauses between. circle: loops around a spot.
 */
type Pattern = 'straight' | 'zigzag' | 'arc' | 'hop' | 'circle';

const SPECIES: Species[] = [
  { emoji: '🐦', name: 'Songbird', points: 10, life: 1500, weight: 5, pattern: 'arc', flies: true },
  { emoji: '🐿️', name: 'Squirrel', points: 10, life: 1500, weight: 5, pattern: 'zigzag', flies: false },
  { emoji: '🦆', name: 'Duck', points: 15, life: 1300, weight: 4, pattern: 'straight', flies: true },
  { emoji: '🐇', name: 'Rabbit', points: 20, life: 1100, weight: 4, pattern: 'hop', flies: false },
  { emoji: '🦔', name: 'Hedgehog', points: 25, life: 1050, weight: 3, pattern: 'straight', flies: false },
  { emoji: '🦌', name: 'Deer', points: 40, life: 900, weight: 2, pattern: 'hop', flies: false },
  { emoji: '🦊', name: 'Fox', points: 60, life: 750, weight: 2, pattern: 'zigzag', flies: false },
  { emoji: '🦉', name: 'Owl', points: 100, life: 600, weight: 1, pattern: 'circle', flies: true },
];
const TOTAL_WEIGHT = SPECIES.reduce((sum, s) => sum + s.weight, 0);

interface Level {
  name: string;
  blurb: string;
  /** Points needed in this level to move on. */
  target: number;
  /** How far an animal travels while on screen, in px: [min, max]. */
  move: [number, number];
  /** Dark field; only the area around the viewfinder is lit. */
  night: boolean;
  /** Multiplier on how long each animal stays on screen. */
  stay: number;
}

const LEVELS: Level[] = [
  { name: 'Morning walk', blurb: 'Animals stay where they appear.', target: 500, move: [0, 0], night: false, stay: 1.3 },
  {
    name: 'On the move',
    blurb: 'Animals wander while you frame them.',
    target: 750,
    move: [70, 150],
    night: false,
    stay: 1.6,
  },
  {
    name: 'Night shift',
    blurb: 'It is dark and they move faster. You can only see what is near your viewfinder.',
    target: 1000,
    move: [120, 220],
    night: true,
    stay: 1.6,
  },
];

const ROUND_SECONDS = 30;
// One roll of film per level: every press of the shutter uses a frame, hit or miss.
const FILM = Math.floor(ROUND_SECONDS / 2);
const SPAWN_MIN_MS = 220;
const SPAWN_MAX_MS = 480;
const SHUTTER_COOLDOWN_MS = 350;
const CRITTER_SIZE = 48;
// The sky is the top part of the field (it matches the background in styles.css).
const SKY = 0.38;
const KEY_STEP = 28;
const BEST_KEY = 'shutterbug-best-total';

interface Critter {
  id: number;
  species: Species;
  /** Starting position of the top-left corner, as a percentage of the field. */
  x: number;
  y: number;
  /** The straight-line journey it makes over its life, in px. Zero when it stays put. */
  dx: number;
  dy: number;
  /** Sideways swing for zigzag and arc, or loop radius for circle, in px. */
  swing: number;
  /** Starting angle for circle, in radians. */
  angle: number;
  /** Time on screen, in ms. */
  life: number;
  born: number;
}

interface Pop {
  id: number;
  x: number;
  y: number;
  text: string;
  miss: boolean;
}

interface Point {
  x: number;
  y: number;
}

type Phase = 'idle' | 'playing' | 'cleared' | 'over';

function pickSpecies(): Species {
  let roll = Math.random() * TOTAL_WEIGHT;
  for (const s of SPECIES) {
    roll -= s.weight;
    if (roll < 0) return s;
  }
  return SPECIES[0];
}

/**
 * Top-left corner of an animal at time `now`, in field pixels. Drawing and hit-testing
 * both use this, so a photo catches the animal where it is seen.
 */
function positionOf(c: Critter, now: number, width: number, height: number): Point {
  const startX = (c.x / 100) * width;
  const startY = (c.y / 100) * height;
  if (c.dx === 0 && c.dy === 0) return { x: startX, y: startY };

  const t = Math.max(0, Math.min(1, (now - c.born) / c.life));
  const length = Math.hypot(c.dx, c.dy) || 1;
  // Unit vector at right angles to the direction of travel.
  const sideX = -c.dy / length;
  const sideY = c.dx / length;
  let x = startX;
  let y = startY;

  switch (c.species.pattern) {
    case 'straight':
      x += c.dx * t;
      y += c.dy * t;
      break;
    case 'zigzag': {
      const sway = Math.sin(t * Math.PI * 5) * c.swing;
      x += c.dx * t + sideX * sway;
      y += c.dy * t + sideY * sway;
      break;
    }
    case 'arc': {
      const bulge = Math.sin(t * Math.PI) * c.swing;
      x += c.dx * t + sideX * bulge;
      y += c.dy * t + sideY * bulge;
      break;
    }
    case 'hop': {
      // Three bursts: move during the first half of each third, then pause.
      const hops = 3;
      const whole = Math.floor(t * hops);
      const part = Math.min(1, (t * hops - whole) * 2);
      const eased = part * part * (3 - 2 * part);
      const along = Math.min(1, (whole + eased) / hops);
      x += c.dx * along;
      y += c.dy * along;
      // A little vertical bounce while it is in the air.
      y -= Math.sin(part * Math.PI) * 10;
      break;
    }
    case 'circle': {
      const turn = c.angle + t * Math.PI * 2.5;
      x += (Math.cos(turn) - Math.cos(c.angle)) * c.swing;
      y += (Math.sin(turn) - Math.sin(c.angle)) * c.swing;
      break;
    }
  }

  return {
    x: Math.max(0, Math.min(x, width - CRITTER_SIZE)),
    y: Math.max(ceilingFor(c.species, height), Math.min(y, height - CRITTER_SIZE)),
  };
}

/** The highest a species may sit, as a top-left y in px: the horizon for land animals. */
function ceilingFor(species: Species, height: number) {
  return species.flies ? 0 : SKY * height - CRITTER_SIZE * 0.25;
}

function readBest() {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    return 0;
  }
}

const touch = window.matchMedia('(pointer: coarse)').matches;
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function Game() {
  const [phase, setPhase] = useState<Phase>('idle');
  const [levelIndex, setLevelIndex] = useState(0);
  const [levelScore, setLevelScore] = useState(0);
  const [bankedScore, setBankedScore] = useState(0);
  const [photos, setPhotos] = useState(0);
  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS);
  const [film, setFilm] = useState(FILM);
  const [filmOut, setFilmOut] = useState(false);
  const [critters, setCritters] = useState<Critter[]>([]);
  const [pops, setPops] = useState<Pop[]>([]);
  const [finder, setFinder] = useState<Point>({ x: 0, y: 0 });
  const [flash, setFlash] = useState(0);
  const [best, setBest] = useState(readBest);

  const fieldRef = useRef<HTMLDivElement>(null);
  const finderRef = useRef<HTMLDivElement>(null);
  const crittersRef = useRef<Critter[]>([]);
  const critterEls = useRef(new Map<number, HTMLSpanElement>());
  const finderPos = useRef<Point>({ x: 0, y: 0 });
  const readyAt = useRef(0);
  const filmLeft = useRef(FILM);
  const nextId = useRef(1);
  const timers = useRef(new Set<ReturnType<typeof setTimeout>>());

  crittersRef.current = critters;
  const level = LEVELS[levelIndex];
  const total = bankedScore + levelScore;
  const passed = levelScore >= level.target;
  const lastLevel = levelIndex === LEVELS.length - 1;

  const later = (fn: () => void, ms: number) => {
    const t = setTimeout(() => {
      timers.current.delete(t);
      fn();
    }, ms);
    timers.current.add(t);
  };

  // Clock and spawner.
  useEffect(() => {
    if (phase !== 'playing') return;
    const pending = timers.current;
    const { move, stay } = LEVELS[levelIndex];
    const [minMove, maxMove] = move;
    const still = maxMove === 0 || reducedMotion();
    const tick = setInterval(() => setTimeLeft((t) => t - 1), 1000);

    const spawn = () => {
      const species = pickSpecies();
      const field = fieldRef.current;
      const x = 4 + Math.random() * 82;
      // Land animals appear on the grass; birds can be in the sky or on the ground.
      const top = species.flies ? 6 : SKY * 100;
      const y = top + Math.random() * (80 - top);
      let dx = 0;
      let dy = 0;
      if (!still && field) {
        // Head for a random spot on the field, but only travel a level-dependent distance.
        const startX = (x / 100) * field.clientWidth;
        const startY = (y / 100) * field.clientHeight;
        const towardX = Math.random() * (field.clientWidth - CRITTER_SIZE) - startX;
        const ceiling = ceilingFor(species, field.clientHeight);
        const towardY =
          ceiling + Math.random() * (field.clientHeight - CRITTER_SIZE - ceiling) - startY;
        const length = Math.hypot(towardX, towardY) || 1;
        const distance = Math.min(length, minMove + Math.random() * (maxMove - minMove));
        dx = (towardX / length) * distance;
        dy = (towardY / length) * distance;
      }
      const life = species.life * stay;
      const critter: Critter = {
        id: nextId.current++,
        species,
        x,
        y,
        dx,
        dy,
        swing: species.pattern === 'circle' ? 28 + Math.random() * 22 : 16 + Math.random() * 26,
        angle: Math.random() * Math.PI * 2,
        life,
        born: performance.now(),
      };
      setCritters((list) => [...list, critter]);
      later(() => setCritters((list) => list.filter((c) => c.id !== critter.id)), life);
      later(spawn, SPAWN_MIN_MS + Math.random() * (SPAWN_MAX_MS - SPAWN_MIN_MS));
    };
    later(spawn, 300);

    return () => {
      clearInterval(tick);
      pending.forEach(clearTimeout);
      pending.clear();
    };
    // `later` only touches refs, so it is safe to leave out of the dependencies.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, levelIndex]);

  // Move the animals. Positions are written straight to the elements each frame, so the
  // whole game doesn't re-render sixty times a second.
  useEffect(() => {
    if (phase !== 'playing' || LEVELS[levelIndex].move[1] === 0 || reducedMotion()) return;
    let frame = 0;
    const step = () => {
      const field = fieldRef.current;
      if (field) {
        const now = performance.now();
        for (const c of crittersRef.current) {
          const el = critterEls.current.get(c.id);
          if (!el) continue;
          const p = positionOf(c, now, field.clientWidth, field.clientHeight);
          el.style.left = `${p.x}px`;
          el.style.top = `${p.y}px`;
        }
      }
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [phase, levelIndex]);

  // End of a level: out of time or out of film.
  useEffect(() => {
    if (phase !== 'playing' || !(timeLeft <= 0 || filmOut)) return;
    setCritters([]);
    setPops([]);
    if (passed && !lastLevel) {
      setPhase('cleared');
      return;
    }
    setPhase('over');
    if (total > best) {
      setBest(total);
      try {
        localStorage.setItem(BEST_KEY, String(total));
      } catch {
        // Storage unavailable; the best score just won't persist.
      }
    }
  }, [phase, timeLeft, filmOut, passed, lastLevel, total, best]);

  const moveFinder = (p: Point) => {
    finderPos.current = p;
    setFinder(p);
  };

  const beginLevel = (index: number) => {
    setLevelIndex(index);
    setLevelScore(0);
    setTimeLeft(ROUND_SECONDS);
    setFilm(FILM);
    setFilmOut(false);
    filmLeft.current = FILM;
    setCritters([]);
    setPops([]);
    readyAt.current = 0;
    const field = fieldRef.current;
    if (field) moveFinder({ x: field.clientWidth / 2, y: field.clientHeight / 2 });
    setPhase('playing');
    // Let the keyboard drive the viewfinder straight away.
    requestAnimationFrame(() => fieldRef.current?.focus({ preventScroll: true }));
  };

  const startGame = () => {
    setBankedScore(0);
    setPhotos(0);
    beginLevel(0);
  };

  const nextLevel = () => {
    setBankedScore(total);
    beginLevel(levelIndex + 1);
  };

  const addPop = (at: Point, text: string, miss: boolean) => {
    const pop: Pop = { id: nextId.current++, x: at.x, y: at.y, text, miss };
    setPops((list) => [...list, pop]);
    later(() => setPops((list) => list.filter((p) => p.id !== pop.id)), 700);
  };

  /** Press the shutter with the viewfinder centered on `at` (field pixels). */
  const shoot = (at: Point) => {
    const field = fieldRef.current;
    const frame = finderRef.current;
    if (phase !== 'playing' || !field || !frame) return;
    const now = performance.now();
    if (now < readyAt.current || filmLeft.current <= 0) return;
    readyAt.current = now + SHUTTER_COOLDOWN_MS;
    setFlash((n) => n + 1);

    // Every shot costs a frame, even an empty one. The level ends when the roll runs out,
    // after a moment so the last result can be seen.
    filmLeft.current -= 1;
    setFilm(filmLeft.current);
    if (filmLeft.current === 0) later(() => setFilmOut(true), 650);

    const halfW = frame.offsetWidth / 2;
    const halfH = frame.offsetHeight / 2;
    const caught = crittersRef.current.filter((c) => {
      const p = positionOf(c, now, field.clientWidth, field.clientHeight);
      const cx = p.x + CRITTER_SIZE / 2;
      const cy = p.y + CRITTER_SIZE / 2;
      return Math.abs(cx - at.x) <= halfW && Math.abs(cy - at.y) <= halfH;
    });

    if (caught.length === 0) {
      addPop(at, 'Missed', true);
      return;
    }

    // Getting several animals in one frame is worth a bonus.
    const bonus = caught.length >= 3 ? 2 : caught.length === 2 ? 1.5 : 1;
    const points = Math.round(caught.reduce((sum, c) => sum + c.species.points, 0) * bonus);
    const ids = new Set(caught.map((c) => c.id));
    setCritters((list) => list.filter((c) => !ids.has(c.id)));
    setLevelScore((s) => s + points);
    setPhotos((n) => n + caught.length);
    addPop(at, bonus > 1 ? `+${points} (×${bonus})` : `+${points}`, false);
  };

  const pointFromEvent = (e: PointerEvent<HTMLDivElement>): Point => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (phase !== 'playing') return;
    const field = e.currentTarget;
    const p = finderPos.current;
    const moves: Record<string, Point> = {
      ArrowLeft: { x: p.x - KEY_STEP, y: p.y },
      ArrowRight: { x: p.x + KEY_STEP, y: p.y },
      ArrowUp: { x: p.x, y: p.y - KEY_STEP },
      ArrowDown: { x: p.x, y: p.y + KEY_STEP },
    };
    if (e.key in moves) {
      e.preventDefault();
      const next = moves[e.key];
      moveFinder({
        x: Math.max(0, Math.min(next.x, field.clientWidth)),
        y: Math.max(0, Math.min(next.y, field.clientHeight)),
      });
    } else if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      shoot(p);
    }
  };

  const playing = phase === 'playing';
  const night = playing && level.night;
  const upcoming = LEVELS[Math.min(levelIndex + 1, LEVELS.length - 1)];

  let heading = 'Shutterbug';
  let message =
    `Frame animals in the viewfinder and ${touch ? 'tap' : 'click'} to take the photo. Each level gives you ${ROUND_SECONDS} seconds and ${FILM} frames of film, and a miss still uses a frame. ` +
    'Rarer animals are worth more and leave sooner. Catch several in one frame for a bonus.';
  let action = 'Start';
  let onAction = startGame;
  if (phase === 'cleared') {
    heading = `Level ${levelIndex + 1} cleared`;
    message = `${levelScore} points, ${total} in total. Next is level ${levelIndex + 2}, ${upcoming.name}: ${upcoming.blurb} You need ${upcoming.target} points.`;
    action = 'Next level';
    onAction = nextLevel;
  } else if (phase === 'over') {
    const animals = `${photos} ${photos === 1 ? 'animal' : 'animals'}`;
    if (passed && lastLevel) {
      heading = `All levels cleared: ${total} points`;
      message = `You photographed ${animals} across ${LEVELS.length} levels.`;
    } else {
      heading = `${total} points`;
      message = `Level ${levelIndex + 1} needed ${level.target} points and you scored ${levelScore}. You photographed ${animals} in total.`;
    }
    action = 'Play again';
  }

  return (
    <div className="game">
      <div className="game-hud">
        <span>Level {levelIndex + 1}</span>
        <span className={passed ? 'is-passed' : undefined}>
          Score: {levelScore}/{level.target}
        </span>
        <span>Film: {film}</span>
        <span>Time: {Math.max(0, timeLeft)}s</span>
        <span>Best: {best}</span>
      </div>
      <div
        ref={fieldRef}
        className={`game-field${playing ? ' is-playing' : ''}${night ? ' is-night' : ''}`}
        tabIndex={playing ? 0 : -1}
        role={playing ? 'application' : undefined}
        aria-label={
          playing ? 'Clearing. Arrow keys move the viewfinder, Space takes a photo.' : undefined
        }
        onPointerMove={playing ? (e) => moveFinder(pointFromEvent(e)) : undefined}
        onPointerDown={
          playing
            ? (e) => {
                const p = pointFromEvent(e);
                moveFinder(p);
                shoot(p);
              }
            : undefined
        }
        onKeyDown={onKeyDown}
      >
        {playing ? (
          <>
            {critters.map((c) => (
              <span
                key={c.id}
                ref={(el) => {
                  if (el) critterEls.current.set(c.id, el);
                  else critterEls.current.delete(c.id);
                }}
                className="critter"
                style={{ left: `${c.x}%`, top: `${c.y}%`, animationDuration: `${c.life}ms` }}
                aria-hidden="true"
              >
                {c.species.emoji}
              </span>
            ))}
            {night && (
              <div
                className="game-dark"
                style={{ '--lx': `${finder.x}px`, '--ly': `${finder.y}px` } as React.CSSProperties}
                aria-hidden="true"
              />
            )}
            {pops.map((p) => (
              <span
                key={p.id}
                className={`game-pop${p.miss ? ' is-miss' : ''}`}
                style={{ left: p.x, top: p.y }}
              >
                {p.text}
              </span>
            ))}
            <div
              ref={finderRef}
              className="viewfinder"
              style={{ left: finder.x, top: finder.y }}
              aria-hidden="true"
            >
              <i />
              <i />
              <i />
              <i />
            </div>
            {flash > 0 && <div key={flash} className="game-flash" aria-hidden="true" />}
          </>
        ) : (
          <div className="game-card">
            <h3>{heading}</h3>
            <p>{message}</p>
            {phase === 'idle' && (
              <ul className="game-legend" aria-label="Points per animal">
                {SPECIES.map((s) => (
                  <li key={s.name} title={s.name}>
                    <span aria-hidden="true">{s.emoji}</span>
                    <span className="sr-only">{s.name}: </span>
                    {s.points}
                  </li>
                ))}
              </ul>
            )}
            <button type="button" className="btn btn-primary" onClick={onAction}>
              {action}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
