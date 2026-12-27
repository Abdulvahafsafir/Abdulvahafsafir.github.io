
import SectionHeading from "./SectionHeading";
import { CheckIcon } from "./Icons";

const strengths = [
  "SQL",
  "Python",
  "Microsoft Azure",
  "Azure Data Factory",
  "Azure Databricks",
  "ETL Pipelines",
  "Data Ingestion",
  "Data Transformation",
  "Data Validation",
  "Cloud Data Storage",
  "Problem Solving",
  "Debugging",
];

export default function About() {
  return (
    <section
      id="about"
      className="section"
      aria-labelledby="about-title"
    >
      <div className="container">
        <SectionHeading
          id="about-title"
          eyebrow="About Me"
          title="Aspiring Azure Data Engineer"
        />

        <div className="about-grid">
          <div className="about-text reveal">

            <p>
              Motivated and detail-oriented aspiring Azure Data Engineer
              with an M.Sc. in Computer Science and Information Technology
              from Jain University.
            </p>

            <p>
              Completed six months of hands-on training and internship
              at Intellea in Azure Data Engineering, gaining practical
              exposure to SQL, Python, Azure Data Factory, Databricks,
              and ETL pipelines.
            </p>

            <p>
              Experienced in developing real-world data engineering
              projects involving data ingestion, transformation,
              validation, and cloud-based data storage. Strong
              analytical, problem-solving, and debugging skills.
            </p>

            <div className="callout">
              <h3>Career Objective</h3>
              <p>
                Seeking an entry-level Data Engineer position where I
                can apply my technical knowledge, improve my cloud
                engineering skills, and contribute to scalable data
                solutions and business-driven analytics.
              </p>
            </div>

            <div className="callout">
              <h3>Why Azure Data Engineering?</h3>
              <p>
                I am passionate about working with data and cloud
                technologies. Azure Data Engineering gives me the
                opportunity to build ETL pipelines, transform raw data,
                manage cloud-based storage, and develop reliable
                data solutions.
              </p>
            </div>

          </div>

          <aside
            className="card strengths reveal"
            aria-label="Technical knowledge and strengths"
          >
            <h3>Technical Knowledge & Strengths</h3>

            <ul>
              {strengths.map((skill) => (
                <li key={skill}>
                  <CheckIcon />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </aside>

        </div>
      </div>
    </section>
  );
}
