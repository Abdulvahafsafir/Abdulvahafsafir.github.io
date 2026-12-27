
import { useState } from "react";
import Ph from "./Ph";
import SectionHeading from "./SectionHeading";
import { ExternalIcon, GithubIcon } from "./Icons";

const projects = [
  {
    category: "Azure Data Engineering",
    title: "End-to-End Azure Retail Sales Data Pipeline",
    description:
      "Developed an end-to-end Azure data pipeline to ingest, transform, validate, and process retail sales data using Azure cloud services.",
    technologies: [
      "Azure Data Factory",
      "Azure Data Lake Storage",
      "Azure Databricks",
      "Python",
      "SQL",
      "ETL",
    ],
    architecture: [
      "Retail Sales Source Data",
      "Azure Data Factory - Data Ingestion",
      "Azure Data Lake Storage - Raw Data",
      "Azure Databricks - Data Transformation",
      "Python & SQL - Data Validation",
      "Processed Data - Analytics Ready",
    ],
    github: "",
    demo: "",
  },
  {
    category: "Data Engineering",
    title: "Real-Time NYC Taxi Data Engineering Pipeline",
    description:
      "Designed a data engineering pipeline for processing NYC taxi trip data, implementing data cleaning, transformation, and analytical processing.",
    technologies: [
      "Python",
      "SQL",
      "Azure Databricks",
      "ETL Pipelines",
      "Data Cleaning",
      "Data Transformation",
    ],
    architecture: [
      "NYC Taxi Trip Data Source",
      "Data Ingestion",
      "Data Cleaning",
      "Data Transformation using Python & SQL",
      "Analytical Data Processing",
      "Structured Data for Analysis",
    ],
    github: "",
    demo: "",
  },
];

function LinkButton({ href, children, variant, icon }) {
  if (!href) {
    return (
      <button
        type="button"
        className={`btn btn-sm ${variant}`}
        disabled
      >
        {children} (soon)
      </button>
    );
  }

  return (
    <a
      className={`btn btn-sm ${variant}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {icon} {children}
    </a>
  );
}

function ProjectCard({ project, index }) {
  const [open, setOpen] = useState(false);
  const panelId = `project-arch-${index}`;

  return (
    <article
      className={`card project-card reveal${open ? " is-open" : ""}`}
      style={{ "--delay": `${(index % 2) * 90}ms` }}
    >
      <span className="pill pill-accent">
        {project.category}
      </span>

      <h3>{project.title}</h3>

      <p className="project-desc">
        <Ph>{project.description}</Ph>
      </p>

      <div className="tags">
        {project.technologies.map((t) => (
          <span className="tag" key={t}>
            <Ph>{t}</Ph>
          </span>
        ))}
      </div>

      <button
        type="button"
        className="arch-toggle"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? "Hide architecture" : "View architecture"}
        <span className="chev" aria-hidden="true" />
      </button>

      <div
        id={panelId}
        className="arch-panel"
        hidden={!open}
      >
        <ol className="arch-flow" aria-label="Architecture flow">
          {project.architecture.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>

      <div className="project-actions">
        <LinkButton
          href={project.github}
          variant="btn-outline"
          icon={<GithubIcon />}
        >
          GitHub
        </LinkButton>

        <LinkButton
          href={project.demo}
          variant="btn-primary"
          icon={<ExternalIcon />}
        >
          Live Demo
        </LinkButton>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="section section-alt"
      aria-labelledby="projects-title"
    >
      <div className="container">
        <SectionHeading
          id="projects-title"
          eyebrow="Projects"
          title="Azure Data Engineering Projects"
          subtitle="Explore my data engineering projects and their architecture."
        />

        <div className="projects-grid">
          {projects.map((p, i) => (
            <ProjectCard
              key={p.title}
              project={p}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
