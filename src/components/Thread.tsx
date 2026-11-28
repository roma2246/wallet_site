"use client";

import { useEffect, useRef } from "react";

/**
 * Нить вдоль левого поля страницы: «прошивает» страницу по мере прокрутки.
 * Размещается внутри элемента с position: relative.
 */
export default function Thread() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const host = el?.parentElement;
    if (!el || !host) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let current = 0;
    let target = 0;
    let raf = 0;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      target = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - rect.top) / rect.height));
    };

    const frame = () => {
      raf = 0;
      current = reduce ? target : current + (target - current) * 0.14;
      if (Math.abs(target - current) < 0.0004) current = target;
      el.style.setProperty("--p", current.toFixed(4));
      if (current !== target) raf = requestAnimationFrame(frame);
    };

    const onScroll = () => {
      measure();
      if (!raf) raf = requestAnimationFrame(frame);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="thread" ref={ref} aria-hidden="true">
      <span className="thread-line" />
      <svg className="thread-needle" viewBox="0 0 10 46" width={10} height={46}>
        <path d="M3.4 0 H6.6 L5 46 Z" fill="#8D9299" />
        <path d="M5 3.5 V9" stroke="#fff" strokeWidth={1.2} strokeLinecap="round" />
      </svg>
    </div>
  );
}
