
import SectionHeading from "./SectionHeading";
import { CheckIcon } from "./Icons";

const training = [
  {
    duration: "6 Months",
    title: "Azure Data Engineering Training & Internship",
    company: "Intellea",
    type: "Training & Internship",
    points: [
      "Completed intensive training in Azure Data Engineering, SQL, Python, and Databricks.",
      "Gained hands-on experience in real-world data engineering projects.",
      "Worked on ETL pipelines, data transformation, and data processing.",
      "Developed practical skills in Azure cloud-based data solutions.",
    ],
    skills: [
      "SQL",
      "Python",
      "Azure Data Factory",
      "Azure Databricks",
      "ETL Pipelines",
    ],
  },
];

export default function Training() {
  return (
    <section
      id="training"
      className="section section-alt"
      aria-labelledby="training-title"
    >
      <div className="container">
        <SectionHeading
          id="training-title"
          eyebrow="Professional Experience"
          title="Training & Internship"
        />

        <div className="training-grid">
          {training.map((item) => (
            <article
              className="card training-card reveal"
              key={item.company}
            >
              <div className="training-header">
                <div>
                  <span className="meta">{item.type}</span>
                  <h3>{item.title}</h3>
                  <p className="muted">{item.company}</p>
                </div>

                <span className="training-duration">
                  {item.duration}
                </span>
              </div>

              <div className="training-divider" />

              <h4>Key Responsibilities & Learning</h4>

              <ul className="training-list">
                {item.points.map((point) => (
                  <li key={point}>
                    <CheckIcon />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              

              <h4>Technologies & Skills</h4>

              <div className="training-skills">
                {item.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
