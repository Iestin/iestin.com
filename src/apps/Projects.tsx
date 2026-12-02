import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { projects } from '../data/content';
import type { ProjectImage } from '../data/content';
import type { AppProps } from './index';

export function Projects({ openProject }: AppProps) {
  return (
    <div className="prose">
      <p className="eyebrow">Projects</p>
      <ul className="project-list">
        {projects.map((p) => (
          <li key={p.slug}>
            <button type="button" className="project-card" onClick={() => openProject(p.slug)}>
              <strong>{p.name}</strong>
              <span>{p.tagline}</span>
              <span className="tags">
                {p.stack.slice(0, 3).map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ProjectDetail({ win }: AppProps) {
  const project = projects.find((p) => p.slug === win.props?.slug);
  if (!project) return <p className="prose">That project could not be found.</p>;
  return (
    <div className="prose">
      <p className="eyebrow">Project</p>
      <h3 className="display">{project.name}</h3>
      <p className="lead">{project.tagline}</p>
      <p className="tags">
        {project.stack.map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
      </p>
      {project.body.map((para) => (
        <p key={para}>{para}</p>
      ))}
      {project.video && (
        <div className="project-video">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${project.video.id}`}
            title={project.video.title}
            loading="lazy"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      )}
      {project.sections?.map((section) => (
        <section key={section.title} className="project-section">
          <h4>{section.title}</h4>
          {section.paras.map((para) => (
            <p key={para}>{para}</p>
          ))}
          {section.images?.map((image) => (
            <ZoomableFigure key={image.src} image={image} />
          ))}
        </section>
      ))}
      {(project.link || project.repo) && (
        <p className="link-row">
          {project.link && (
            <a href={project.link} target="_blank" rel="noreferrer">
              {project.linkLabel ?? 'View the code'}
            </a>
          )}
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noreferrer">
              Code on GitHub
            </a>
          )}
        </p>
      )}
    </div>
  );
}

/** A write-up image that opens full size, over the whole page, when clicked. */
function ZoomableFigure({ image }: { image: ProjectImage }) {
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const closer = useRef<HTMLButtonElement>(null);

  // Move keyboard focus into the zoomed view when it opens, and back to the
  // image when it closes, so keyboard users don't lose their place.
  useEffect(() => {
    if (open) closer.current?.focus();
  }, [open]);

  const close = () => {
    setOpen(false);
    opener.current?.focus();
  };

  return (
    <figure className="project-figure">
      <button
        ref={opener}
        type="button"
        className="project-zoom"
        onClick={() => setOpen(true)}
        aria-label={`Enlarge: ${image.alt}`}
      >
        <img src={image.src} alt={image.alt} loading="lazy" />
      </button>
      <figcaption>{image.caption}</figcaption>
      {open &&
        // A portal draws the zoomed view at the top of the page instead of
        // inside the project window, so it can cover the whole screen.
        createPortal(
          <div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={image.caption}
            onClick={close}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                // React passes key presses up to the project window even
                // from a portal, and Escape there closes the window. Stop it
                // here so Escape only closes the zoomed view.
                e.stopPropagation();
                close();
              }
            }}
          >
            <img src={image.src} alt={image.alt} />
            <p className="lightbox-caption">{image.caption}</p>
            <button ref={closer} type="button" className="lightbox-close" aria-label="Close">
              ×
            </button>
          </div>,
          document.body,
        )}
    </figure>
  );
}
