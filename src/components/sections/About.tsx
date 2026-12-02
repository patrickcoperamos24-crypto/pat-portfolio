import Section from "@/components/ui/Section";
import { profile } from "@/data/profile";

export default function About() {
  return (
    <Section id="about" title="Curious first, then useful." intro="I learn by building, and I like projects that help real people.">
      <p className="lead">
        I&apos;m based in {profile.location}, studying {profile.course} at {profile.school}. Most of what I know came from
        group projects, side builds and short trainings, and I&apos;m looking for internships where I can keep learning on real systems.
      </p>
      <div className="edu">
        <div className="card">
          <span className="muted small">College, 2024 to 2028</span>
          <h3>{profile.course}</h3>
          <span className="muted">{profile.school}, currently {profile.year}</span>
        </div>
        <div className="card">
          <span className="muted small">Senior high school, 2022 to 2024</span>
          <h3>Technical Drafting (ICT)</h3>
          <span className="muted">Libon Agro-Industrial High School</span>
        </div>
      </div>
    </Section>
  );
}
