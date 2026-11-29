import type { AppProps } from './index';

export function About({ openApp }: AppProps) {
  return (
    <div className="prose">
      <p className="eyebrow">Welcome</p>
      <h3 className="display">Hi, I'm Iestin.</h3>
      <p>
        I'm a senior software developer. I build backend systems and the interfaces on top of them,
        mostly in TypeScript on AWS.
      </p>
      <p>
        This site is a small desktop. Open an icon to look around
        <span className="fine-only">, drag the windows wherever you like,</span> and close this one
        when it's in the way.
      </p>
      <div className="button-row">
        <button type="button" className="btn btn-primary" onClick={() => openApp('career')}>
          See my career
        </button>
        <button type="button" className="btn" onClick={() => openApp('projects')}>
          Browse projects
        </button>
      </div>
      <p className="muted">
        Outside work: wildlife photography, hiking, music, good food and video games.
      </p>
    </div>
  );
}
