import { useState } from "react";

// Shows a technology logo; falls back to a letter badge if there is no icon or it fails to load.
export default function SkillIcon({ skill }) {
  const [failed, setFailed] = useState(false);

  if (!skill.icon || failed) {
    return (
      <span className="skill-badge" aria-hidden="true">
        {skill.name.replace(/[^A-Za-z]/g, "").slice(0, 2)}
      </span>
    );
  }

  return (
    <img
      className={`skill-img${skill.invertInDark ? " invert-dark" : ""}`}
      src={skill.icon}
      alt=""
      loading="lazy"
      width="26"
      height="26"
      onError={() => setFailed(true)}
    />
  );
}
