import { heroStats, profile } from "../data/portfolio";
import useTyping from "../hooks/useTyping";
import profileImg from "../assets/profile.png";
import { DownloadIcon, MailIcon } from "./Icons";

export default function Hero() {
  const typed = useTyping(profile.typingPhrases);

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-glow hero-glow-a" aria-hidden="true" />
      <div className="hero-glow hero-glow-b" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hello reveal">Hello, I'm</p>
          <h1 id="hero-title" className="reveal">
            {profile.name}
          </h1>
          <p className="typing reveal" aria-label={profile.role}>
            <span aria-hidden="true">{typed}</span>
            <span className="caret" aria-hidden="true" />
          </p>
          <p className="hero-tagline reveal">{profile.tagline}</p>
<div className="hero-cta reveal">
  <a
    className="btn btn-primary"
    href="public/Abdulvahafsafir_resume.pdf"
    download="Abdul_Vahaf_Safir_Resume.pdf"
  >
    <DownloadIcon /> Download Resume
  </a>

  <a
    className="btn btn-outline"
    href="mailto:abdulvahafsafir@gmail.com"
  >
    <MailIcon /> Contact Me
  </a>
</div>

          <ul className="hero-stats reveal">
            {heroStats.map((s) => (
              <li key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-visual reveal">
          <div className="avatar-ring">
            <img
              src={profileImg}
              alt="Portrait of Abdul Vahaf Safir M. working on a laptop"
              width="420"
              height="420"
              fetchPriority="high"
            />
          </div>
          <span className="float-chip chip-1">Azure</span>
          <span className="float-chip chip-2">PySpark</span>
          <span className="float-chip chip-3">SQL</span>
          <span className="float-chip chip-4">Python</span>
          <span className="float-chip chip-5">Data Engineering</span>
        </div>
      </div>

      <a href="#about" className="scroll-hint" aria-label="Scroll to About section">
        <span />
      </a>
    </section>
  );
}
