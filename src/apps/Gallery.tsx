import { useEffect, useMemo, useState } from 'react';
import { type Photo, loadPhotos } from '../data/photos';

// Sample entries have no image, so they get a soft gradient tile.
const tints = ['#8b9d77', '#a67c52', '#7aa0a8', '#c98b6b', '#6f8f72', '#b9a36a'];
function tint(photo: Photo) {
  const n = [...photo.id].reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
  return {
    background: `linear-gradient(135deg, ${tints[n % tints.length]}, ${tints[(n + 2) % tints.length]})`,
  };
}

export function Gallery() {
  const [photos, setPhotos] = useState<Photo[] | null>(null);
  const [sample, setSample] = useState(false);
  const [active, setActive] = useState<string[]>([]);
  const [selected, setSelected] = useState<Photo | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadPhotos().then((result) => {
      if (cancelled) return;
      setPhotos(result.photos);
      setSample(result.sample);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Tags come from the photos themselves, most used first.
  const tags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of photos ?? []) for (const t of p.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [photos]);

  if (!photos) return <p className="muted">Loading photos…</p>;

  const toggle = (tag: string) =>
    setActive((list) => (list.includes(tag) ? list.filter((t) => t !== tag) : [...list, tag]));

  if (selected) {
    return (
      <div className="gallery-detail">
        <button type="button" className="btn" onClick={() => setSelected(null)}>
          ← All photos
        </button>
        {selected.full ? (
          <img
            className="gallery-photo"
            src={selected.full}
            alt={selected.title}
            width={selected.width}
            height={selected.height}
          />
        ) : (
          <div className="gallery-photo is-sample" style={tint(selected)} role="img" aria-label={selected.title} />
        )}
        <h3>{selected.title}</h3>
        {selected.description && <p className="muted">{selected.description}</p>}
        <p className="tags">
          {selected.tags.map((t) => (
            <button
              key={t}
              type="button"
              className="chip"
              onClick={() => {
                setActive([t]);
                setSelected(null);
              }}
            >
              {t}
            </button>
          ))}
        </p>
      </div>
    );
  }

  // A photo must carry every selected tag.
  const shown = photos.filter((p) => active.every((t) => p.tags.includes(t)));

  return (
    <div className="gallery">
      <div className="chips" role="group" aria-label="Filter photos by tag">
        <button
          type="button"
          className={`chip${active.length === 0 ? ' is-on' : ''}`}
          aria-pressed={active.length === 0}
          onClick={() => setActive([])}
        >
          all <span className="chip-count">{photos.length}</span>
        </button>
        {tags.map(([tag, count]) => (
          <button
            key={tag}
            type="button"
            className={`chip${active.includes(tag) ? ' is-on' : ''}`}
            aria-pressed={active.includes(tag)}
            onClick={() => toggle(tag)}
          >
            {tag} <span className="chip-count">{count}</span>
          </button>
        ))}
      </div>
      {sample && <p className="muted gallery-note">Sample entries. The real photos are on their way.</p>}
      {shown.length === 0 ? (
        <p className="muted">No photos carry all of those tags.</p>
      ) : (
        <ul className="gallery-grid">
          {shown.map((photo) => (
            <li key={photo.id}>
              <button type="button" className="thumb" onClick={() => setSelected(photo)}>
                {photo.thumb ? (
                  <img className="thumb-img" src={photo.thumb} alt="" loading="lazy" />
                ) : (
                  <span className="thumb-img" style={tint(photo)} />
                )}
                <span className="thumb-title">{photo.title}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
