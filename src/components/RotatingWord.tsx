"use client";

import { useEffect, useState } from "react";

type Props = {
  /** Первое слово показывается сразу и читается скринридером */
  words: string[];
  /** Пауза перед первой сменой, мс (чтобы успела пройти заставка) */
  delay?: number;
  /** Как долго слово держится на экране, мс */
  hold?: number;
};

/** Слово в заголовке, которое плавно сменяется другими. */
export default function RotatingWord({ words, delay = 5200, hold = 2600 }: Props) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let interval = 0;
    const timeout = window.setTimeout(() => {
      setIndex(1 % words.length);
      interval = window.setInterval(() => setIndex((i) => (i + 1) % words.length), hold);
    }, delay);
    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(interval);
    };
  }, [words.length, delay, hold]);

  const previous = (index - 1 + words.length) % words.length;

  return (
    <>
      <span className="sr-only">{words[0]}</span>
      <span className="rotor" aria-hidden="true">
        {words.map((word, i) => (
          <span
            key={word}
            className={`rotor-word${i === index ? " is-on" : i === previous ? " is-off" : ""}`}
          >
            {word}
          </span>
        ))}
      </span>
    </>
  );
}
