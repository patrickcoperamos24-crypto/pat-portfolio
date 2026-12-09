import Section from "@/components/ui/Section";
import { projects } from "@/data/projects";

const css = `
.proj-shot { position: relative; overflow: hidden; }
.proj-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: top; }
.proj-badge { position: absolute; left: 1rem; bottom: 1rem; width: 3.6rem; height: 3.6rem; padding: 0.5rem; border-radius: 0.9rem;
  background: #fff; box-shadow: 0 8px 20px -6px rgba(0, 0, 0, 0.5); display: grid; place-items: center; }
.proj-badge.center { position: static; width: 6rem; height: 6rem; padding: 0.8rem; border-radius: 1.3rem; }
.proj-badge img { max-width: 100%; max-height: 100%; object-fit: contain; }
`;

export default function Projects() {
  return (
    <Section id="projects" title="Ideas, made real." intro="School and personal projects, from planning to deployment.">
      <style>{css}</style>
      <div className="proj-grid">
        {projects.map((p) => (
          <article className="card proj" key={p.slug}>
            <div className="proj-shot">
              {p.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="proj-img" src={p.image} alt={`${p.title} screenshot`} />
              )}
              {p.logo && (
                <span className={p.image ? "proj-badge" : "proj-badge center"}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.logo} alt={`${p.title} logo`} />
                </span>
              )}
              {!p.image && !p.logo && p.title.charAt(0)}
            </div>
            <div className="proj-body">
              <span className="status mono">{p.status}</span>
              <h3>{p.title}</h3>
              <p className="muted" style={{ margin: 0 }}>{p.summary}</p>
              <div className="chips">
                {p.tags.map((t) => (
                  <span className="chip small" key={t}>{t}</span>
                ))}
              </div>
              <div className="proj-links">
                {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer">Live site</a>}
                {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer">Source code</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}