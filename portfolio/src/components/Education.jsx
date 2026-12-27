
import Ph from "./Ph";
import SectionHeading from "./SectionHeading";

const education = [
  {
    period: "2024 – 2026",
    degree: "M.Sc. Computer Science and Information Technology",
    institution: "Jain University",
    grade: "Completed",
    points: [
      "Completed postgraduate studies in Computer Science and Information Technology.",
      "Developed knowledge of programming, databases, and software technologies.",
      "Built a strong foundation for pursuing a career in Azure Data Engineering.",
    ],
  },
  {
    period: "2021 – 2024",
    degree: "B.Sc. Computer Science",
    institution: "SRM Arts and Science College, Trichy",
    grade: "Completed",
    points: [
      "Studied core computer science concepts and programming fundamentals.",
      "Gained knowledge of database management and software development.",
    ],
  },
  {
    period: "2019 – 2021",
    degree: "Higher Secondary Certificate (HSC)",
    institution: "St. Joseph's College Higher Secondary School",
    grade: "Completed",
    points: [
      "Completed higher secondary education under the Tamil Nadu State Board.",
    ],
  },
  {
    period: "2019",
    degree: "Secondary School Leaving Certificate (SSLC)",
    institution: "St. Joseph's College Higher Secondary School",
    grade: "Completed",
    points: [
      "Completed secondary education under the Tamil Nadu State Board.",
    ],
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="section section-alt"
      aria-labelledby="education-title"
    >
      <div className="container">
        <SectionHeading
          id="education-title"
          eyebrow="Education"
          title="My Academic Journey"
        />

        <div className="timeline">
          {education.map((e) => (
            <article
              className="timeline-item card reveal"
              key={e.degree}
            >
              <span className="timeline-dot" aria-hidden="true" />

              <p className="meta">
                <Ph>{e.period}</Ph>
              </p>

              <h3>{e.degree}</h3>

              <p className="muted">
                <Ph>{e.institution}</Ph>
                {" · "}
                Grade: <Ph>{e.grade}</Ph>
              </p>

              <ul className="bullets">
                {e.points.map((p) => (
                  <li key={p}>
                    <Ph>{p}</Ph>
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
