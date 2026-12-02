import Section from "@/components/ui/Section";
import { profile } from "@/data/profile";

export default function Contact() {
  return (
    <>
      <Section id="contact" title="Have an idea? Let's build it." intro="I'm open to internships, capstone collaborations and friendly conversations.">
        <div className="card">
          <div className="contact-list">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={`tel:${profile.phone}`}>{profile.phone}</a>
            <span className="muted">{profile.location}</span>
          </div>
          <div className="socials">
            <a className="btn" href={`mailto:${profile.email}`}>Send an email</a>
            <a className="btn ghost" href={profile.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="btn ghost" href={profile.links.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
            <a className="btn ghost" href={profile.links.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
        </div>
      </Section>
      <footer className="footer">
        <div className="wrap">
          © {new Date().getFullYear()} {profile.name}. Built with Next.js.
        </div>
      </footer>
    </>
  );
}
