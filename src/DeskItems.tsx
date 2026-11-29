import { type PointerEvent, type ReactNode, useRef, useState } from 'react';
import goldenFrog from './assets/desk/golden-frog.webp';
import taughannockFalls from './assets/desk/taughannock-falls.webp';

interface ItemProps {
  x: number;
  y: number;
  tilt: number;
  className: string;
  children: ReactNode;
}

// Loose things lying on the desktop. They can be dragged around but don't open.
function DeskItem({ x, y, tilt, className, children }: ItemProps) {
  const [pos, setPos] = useState({ x, y });
  const [held, setHeld] = useState(false);
  const start = useRef<{ px: number; py: number; x: number; y: number } | null>(null);

  const down = (e: PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = { px: e.clientX, py: e.clientY, x: pos.x, y: pos.y };
    setHeld(true);
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const s = start.current;
    if (s) setPos({ x: s.x + e.clientX - s.px, y: s.y + e.clientY - s.py });
  };
  const up = () => {
    start.current = null;
    setHeld(false);
  };

  return (
    <div
      className={`desk-item ${className}${held ? ' is-held' : ''}`}
      style={{ left: pos.x, top: pos.y, rotate: `${held ? 0 : tilt}deg` }}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
    >
      {children}
    </div>
  );
}

function Polaroid({ caption, src }: { caption: string; src: string }) {
  return (
    <>
      <span className="tape" />
      <span className="polaroid-photo">
        <img src={src} alt="" draggable={false} />
      </span>
      <span className="hand">{caption}</span>
    </>
  );
}

export function DeskItems() {
  const right = window.innerWidth;
  return (
    <div className="desk-items" aria-hidden="true">
      <DeskItem x={right - 250} y={28} tilt={3} className="sticky">
        <strong className="hand">to do</strong>
        <ul className="hand">
          <li className="done">tea</li>
          <li className="done">charge the camera</li>
          <li>find the frog again</li>
          <li>watch the birds</li>
          <li>program</li>
          <li>play games</li>
        </ul>
      </DeskItem>
      <DeskItem x={right - 330} y={250} tilt={-6} className="polaroid">
        <Polaroid caption="golden frog" src={goldenFrog} />
      </DeskItem>
      <DeskItem x={right - 190} y={300} tilt={5} className="polaroid">
        <Polaroid caption="taughannock falls" src={taughannockFalls} />
      </DeskItem>
    </div>
  );
}
