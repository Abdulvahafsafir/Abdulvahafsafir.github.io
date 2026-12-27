import { useEffect, useState } from "react";

// Types a phrase, pauses, deletes it, then moves to the next phrase.
export default function useTyping(phrases, { typeMs = 70, deleteMs = 35, pauseMs = 1600 } = {}) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    // Respect visitors who prefer reduced motion: show the first phrase, no animation.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(phrases[0]);
      return;
    }

    const current = phrases[index % phrases.length];
    let delay = deleting ? deleteMs : typeMs;

    if (!deleting && text === current) delay = pauseMs;

    const timer = setTimeout(() => {
      if (!deleting && text === current) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      } else {
        setText(
          deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1)
        );
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, index, phrases, typeMs, deleteMs, pauseMs]);

  return text;
}
