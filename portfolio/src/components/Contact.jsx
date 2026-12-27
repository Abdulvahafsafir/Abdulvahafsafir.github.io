
import { useState } from "react";
import Ph from "./Ph";
import SectionHeading from "./SectionHeading";
import {
  GithubIcon,
  LinkedinIcon,
  MailIcon,
} from "./Icons";

import { links, personal, formEndpoint } from "../data/portfolio";

export default function Contact() {
  const [status, setStatus] = useState({
    state: "idle",
    message: "",
  });

  async function handleSubmit(e) {
    e.preventDefault();

    const form = e.currentTarget;
    const data = Object.fromEntries(
      new FormData(form).entries()
    );

    if (formEndpoint) {
      setStatus({
        state: "sending",
        message: "Sending...",
      });

      try {
        const res = await fetch(formEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(data),
        });

        if (!res.ok) throw new Error("Request failed");

        form.reset();

        setStatus({
          state: "success",
          message: "Thank you! Your message has been sent.",
        });
      } catch {
        setStatus({
          state: "error",
          message: "Something went wrong. Please email me directly.",
        });
      }

      return;
    }

    const subject = encodeURIComponent(
      data.subject || `Portfolio message from ${data.name}`
    );

    const body = encodeURIComponent(
      `${data.message}\n\nFrom: ${data.name}\nEmail: ${data.email}`
    );

    window.location.href =
      `mailto:${links.email}?subject=${subject}&body=${body}`;

    setStatus({
      state: "success",
      message: "Your email app should open with the message ready.",
    });
  }

  return (
    <section
      id="contact"
      className="section"
      aria-labelledby="contact-title"
    >
      <div className="container">

        <SectionHeading
          id="contact-title"
          eyebrow="Contact Me"
          title="Let's Connect"
          subtitle={`I am ${personal.name}, an ${personal.career}. Open to entry-level and fresher opportunities.`}
        />

        <div className="contact-grid">

          <div className="contact-info reveal">

            <a
              className="contact-item card"
              href={`mailto:${links.email}`}
            >
              <MailIcon />
              <span>
                <small>Email Address</small>
                <strong>
                  <Ph>{links.email}</Ph>
                </strong>
              </span>
            </a>

            <a
              className="contact-item card"
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedinIcon />
              <span>
                <small>LinkedIn Profile</small>
                <strong>Connect with me</strong>
              </span>
            </a>

            <a
              className="contact-item card"
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GithubIcon />
              <span>
                <small>GitHub Profile</small>
                <strong>Explore my projects</strong>
              </span>
            </a>

            <div className="card contact-item">
              <span>
                <small>Career Interest</small>
                <strong>
                  <Ph>{personal.career}</Ph>
                </strong>
              </span>
            </div>

            <div className="card contact-item">
              <span>
                <small>Location</small>
                <strong>
                  <Ph>{personal.location}</Ph>
                </strong>
              </span>
            </div>

            <div className="card contact-item">
              <span>
                <small>Qualification</small>
                <strong>
                  <Ph>{personal.qualification}</Ph>
                </strong>
              </span>
            </div>

          </div>

          <form
            className="card contact-form reveal"
            onSubmit={handleSubmit}
          >

            <label>
              Name
              <input
                type="text"
                name="name"
                autoComplete="name"
                required
                placeholder="Your name"
              />
            </label>

            <label>
              Email
              <input
                type="email"
                name="email"
                autoComplete="email"
                required
                placeholder="you@example.com"
              />
            </label>

            <label>
              Subject
              <input
                type="text"
                name="subject"
                placeholder="Job Opportunity / Collaboration"
              />
            </label>

            <label>
              Message
              <textarea
                name="message"
                rows="5"
                required
                placeholder="Write your message..."
              />
            </label>

            <button
              className="btn btn-primary"
              type="submit"
              disabled={status.state === "sending"}
            >
              {status.state === "sending"
                ? "Sending..."
                : "Send Message"}
            </button>

            <p
              className={`form-status ${status.state}`}
              role="status"
              aria-live="polite"
            >
              {status.message}
            </p>

          </form>

        </div>
      </div>
    </section>
  );
}
