import { skills } from "@/data/skills";

export default function TechMarquee() {
  const items = Array.from(new Set(skills.flatMap((g) => g.items)));
  const row = (hidden: boolean) =>
    items.map((s) => (
      <span className="marquee-item mono" key={`${hidden ? "b" : "a"}-${s}`} aria-hidden={hidden || undefined}>
        {s}
      </span>
    ));

  return (
    <div className="marquee" aria-label="Technologies I work with">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}