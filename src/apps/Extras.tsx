// Small desktop files that add character: a notes file and the trash.

import { useState } from 'react';

export function Notes() {
  return (
    <pre className="notes hand">
      {`field notes
-----------

- best light is the hour after sunrise.
  nobody tells the animals this.

- a squirrel will pose for exactly
  as long as it takes to find focus.

- the rarest bird always shows up
  while the camera is in the bag.

- frogs do not take direction.
  frogs do not care about my portfolio.

- "it's just a rock" is not a thing
  you say to me on a hike. sit down.
  this will take a while.

- tea first. then the bug report.

- the code worked the first time.
  i no longer trust it.

- will drive four hours for dinner.
  will talk about it for the four
  hours home.

- the stars were out last night.
  so was the cloud. the cloud won.

- this site is the fourth one.
  the other three are in the trash.

- if something here is broken,
  it's a feature of the wilderness.`}
    </pre>
  );
}

const old = [
  { name: 'blurry-bird-0001.jpg … blurry-bird-0847.jpg', note: '847 items. The bird was there a second ago.' },
  { name: 'coffee.exe', note: 'Uninstalled. Replaced by tea.' },
  { name: 'lens-cap.png', note: 'Missing since 2022. Last seen in a coat pocket.' },
  { name: 'final_v2_FINAL_actually-final.psd', note: 'It was not final.' },
  { name: 'bigfoot.jpg', note: 'Out of focus, as tradition demands.' },
  { name: 'squirrel-leaving-frame.jpg', note: '63 copies.' },
  { name: 'semicolon;', note: 'Found on line 214 after three hours.' },
  { name: 'node_modules', note: 'Too heavy to lift. Left where it fell.' },
  { name: 'works-on-my-machine.cert', note: 'Expired on deploy.' },
  { name: 'todo-2019.txt', note: 'Still to do.' },
  { name: 'iestin.com-v1', note: 'A terminal-themed desktop. One commit, 2021.' },
  { name: 'iestin.com-v2', note: 'Started as a static page in 2018, rebuilt in React in 2023.' },
  { name: 'iestin.com-v3', note: 'Particles and a text carousel. 2023 to 2024.' },
  { name: 'good-intentions.txt', note: '0 bytes.' },
];

const refusals = [
  "Can't empty the trash. Some of this is load-bearing.",
  'Still no. The blurry birds have sentimental value.',
  'The frog has been consulted. The frog says no.',
];

export function Trash() {
  const [tries, setTries] = useState(0);
  return (
    <div className="prose">
      <div className="trash-head">
        <p className="eyebrow">Trash · {old.length} items</p>
        <button type="button" className="btn" onClick={() => setTries((n) => n + 1)}>
          Empty trash
        </button>
      </div>
      {tries > 0 && (
        <p className="trash-refusal" role="status">
          {refusals[Math.min(tries, refusals.length) - 1]}
        </p>
      )}
      <ul className="trash-list">
        {old.map((f) => (
          <li key={f.name}>
            <strong>{f.name}</strong>
            <span className="muted">{f.note}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
