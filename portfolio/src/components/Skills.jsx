import { skillCategories } from "../data/portfolio";
import SectionHeading from "./SectionHeading";
import SkillIcon from "./SkillIcon";

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading id="skills-title"
          eyebrow="Technical Skills"
          title="Tools and technologies I work with"
          subtitle="Grouped by area. Hover or tap a card to see it respond."
        />

        <div className="skills-grid">
          {skillCategories.map((cat, ci) => (
            <article
              className="card skill-card reveal"
              key={cat.title}
              style={{ "--delay": `${ci * 80}ms` }}
            >
              <h3>{cat.title}</h3>
              <p className="muted small">{cat.blurb}</p>
              <ul>
                {cat.skills.map((s, si) => (
                  <li key={s.name} style={{ "--i": si }}>
                    <SkillIcon skill={s} />
                    <span>{s.name}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
