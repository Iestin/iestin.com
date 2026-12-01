import { employer, profiles, roles, skills } from '../data/content';

export function Career() {
  return (
    <div className="prose">
      <p className="eyebrow">Career</p>
      <p className="link-row">
        {profiles.map((profile) => (
          <a key={profile.url} href={profile.url} target="_blank" rel="noreferrer">
            {profile.label}
          </a>
        ))}
      </p>
      <h3>{employer}</h3>
      <ol className="timeline">
        {roles.map((role) => (
          <li key={role.title}>
            <div className="timeline-head">
              <strong>{role.title}</strong>
              <span className="muted">{role.dates}</span>
            </div>
            <ul>
              {role.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <h3>Skills</h3>
      <dl className="skills">
        {skills.map((s) => (
          <div key={s.group}>
            <dt>{s.group}</dt>
            <dd>{s.items}</dd>
          </div>
        ))}
      </dl>
      <h3>Education</h3>
      <p>BS, Computer Science · State University of New York at Fredonia · 2018</p>
    </div>
  );
}
