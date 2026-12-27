
import { Fragment } from "react";

export default function Ph({ children }) {
  if (typeof children !== "string") return children;

  const parts = children.split(/(\[[^\]]+\])/g);

  return (
    <>
      {parts.map((part, i) =>
        /^\[[^\]]+\]$/.test(part) ? (
          <span
            className="ph"
            key={i}
            title="Placeholder - replace in portfolio.js"
          >
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </>
  );
}
