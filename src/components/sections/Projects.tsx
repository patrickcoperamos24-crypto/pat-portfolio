import Section from "@/components/ui/Section";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <Section id="projects" title="Ideas, made real." intro="School and personal projects, from planning to deployment.">
      <div className="proj-grid">
        {projects.map((p) => (
          <article className="card proj" key={p.slug}>
            <div className="proj-shot">
              {p.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.image} alt={`${p.title} screenshot`} />
              ) : (
                p.title.charAt(0)
              )}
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
