import { certification as c } from "../data/portfolio";
import Ph from "./Ph";
import SectionHeading from "./SectionHeading";
import { AwardIcon, ExternalIcon } from "./Icons";

export default function Certification() {
  return (
    <section id="certification" className="section section-alt" aria-labelledby="certification-title">
      <div className="container">
        <SectionHeading id="certification-title" eyebrow="Course and Certification" title="Azure Data Engineering" />

        <div className="cert-grid">
          <article className="card cert-info reveal">
            <span className="pill pill-success">{c.status}</span>
            <h3>
              {c.course} &ndash; {c.provider}
            </h3>
            <p className="cert-program">{c.program}</p>

            <dl className="facts">
              <div>
                <dt>Provider</dt>
                <dd>{c.provider}</dd>
              </div>
              <div>
                <dt>Completed</dt>
                <dd>
                  <Ph>{c.completionDate}</Ph>
                </dd>
              </div>
              <div>
                <dt>Credential ID</dt>
                <dd>
                  <Ph>{c.credentialId}</Ph>
                </dd>
              </div>
            </dl>

            {c.verifyUrl ? (
              <a className="btn btn-primary" href={c.verifyUrl} target="_blank" rel="noopener noreferrer">
                Verify Certificate <ExternalIcon />
              </a>
            ) : (
              <button className="btn btn-primary" type="button" disabled title="Add verifyUrl in src/data/portfolio.js">
                Verify Certificate (coming soon)
              </button>
            )}
          </article>

          <figure className="cert-preview reveal">
            {c.preview ? (
              <img src={c.preview} alt={`${c.course} certificate preview`} loading="lazy" />
            ) : (
              <div className="cert-placeholder">
                <AwardIcon />
                <strong>Certificate preview</strong>
                <span>Add your certificate image to the public folder and set its path in src/data/portfolio.js</span>
              </div>
            )}
            <figcaption>Certificate preview</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
