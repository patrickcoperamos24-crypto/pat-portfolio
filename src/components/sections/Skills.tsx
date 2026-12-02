import Section from "@/components/ui/Section";
import { skills } from "@/data/skills";

export default function Skills() {
  return (
    <Section id="skills" title="A growing toolkit." intro="Languages, frameworks and tools I've used in school and personal projects.">
      <div className="skill-grid">
        {skills.map((g) => (
          <div className="card" key={g.group}>
            <strong>{g.group}</strong>
            <div className="chips">
              {g.items.map((s) => (
                <span className="chip" key={s}>{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
