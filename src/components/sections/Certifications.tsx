import Section from "@/components/ui/Section";
import { certifications } from "@/data/certifications";

export default function Certifications() {
  return (
    <Section id="certifications" title="Learning never stops." intro="Trainings and courses I've completed.">
      <div className="cert-list">
        {certifications.map((c) => (
          <article className="card cert" key={c.title}>
            <div className="cert-meta">
              <div>{c.date}</div>
              <div>{c.hours} hours</div>
            </div>
            <div>
              <h3>{c.title}</h3>
              <span className="muted small">{c.issuer}</span>
              <p>{c.note}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
