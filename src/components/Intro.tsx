"use client";

import { useEffect, useRef, useState } from "react";
import { clips } from "@/data/media";

// Заставка: в кадре — реальная съёмка ручного шва, а вокруг кадра игла
// «прошивает» рамку. Затем появляется название, и занавес уходит вверх.
// Проигрывается один раз за загрузку страницы, её можно пропустить.

let played = false;

// Рамка вокруг кадра 560×350, от середины верхней стороны по часовой стрелке
const FRAME =
  "M280 -12 H534 a38 38 0 0 1 38 38 V324 a38 38 0 0 1 -38 38 H26 a38 38 0 0 1 -38 -38 V26 a38 38 0 0 1 38 -38 H280";
const DIP_EVERY = 84; // как часто игла «ныряет», в единицах viewBox

const T = {
  stitchFrom: 300,
  stitchTo: 3300,
  name: 1900,
  leave: 3900,
};

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const easeInOut = (v: number) => 0.5 - Math.cos(Math.PI * v) / 2;

export default function Intro() {
  const [gone, setGone] = useState(played);
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const maskRef = useRef<SVGPathElement>(null);
  const needleRef = useRef<SVGGElement>(null);
  const needleBodyRef = useRef<SVGGElement>(null);
  const threadRef = useRef<SVGPathElement>(null);
  const finishRef = useRef<() => void>(() => {});

  useEffect(() => {
    const html = document.documentElement;
    const root = rootRef.current;
    const seam = maskRef.current;
    const video = videoRef.current;

    if (played || !root || !seam) {
      html.dataset.intro = "done";
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Заставка скрыта через CSS: останавливаем загрузку видео и показываем страницу
      played = true;
      if (video) {
        video.pause();
        video.removeAttribute("src");
        video.load();
      }
      html.dataset.intro = "done";
      return;
    }

    html.classList.add("intro-lock");
    if (video) {
      video.muted = true;
      video.play().catch(() => {});
    }

    const total = seam.getTotalLength();
    seam.style.strokeDasharray = `${total}`;
    seam.style.strokeDashoffset = `${total}`;

    let raf = 0;
    let timer = 0;
    let leaving = false;
    const start = performance.now();

    const finish = () => {
      if (leaving) return;
      leaving = true;
      played = true;
      cancelAnimationFrame(raf);
      root.classList.add("is-leaving");
      html.dataset.intro = "done";
      html.classList.remove("intro-lock");
      timer = window.setTimeout(() => setGone(true), 1100);
    };
    finishRef.current = finish;

    const tick = (now: number) => {
      const t = now - start;

      const sewn = easeInOut(clamp((t - T.stitchFrom) / (T.stitchTo - T.stitchFrom))) * total;
      seam.style.strokeDashoffset = `${total - sewn}`;

      const p = seam.getPointAtLength(sewn);
      const dip = ((1 - Math.cos((sewn / DIP_EVERY) * Math.PI * 2)) / 2) * 7;
      const dx = 0.5 * dip;
      const dy = -0.866 * dip;
      needleRef.current?.setAttribute("transform", `translate(${p.x} ${p.y})`);
      needleBodyRef.current?.setAttribute("transform", `translate(${dx} ${dy})`);
      threadRef.current?.setAttribute(
        "d",
        `M${25 + dx} ${-43.3 + dy} Q${52 + dx} ${-14 + dy} 0 0`,
      );
      const needleIn = clamp((t - (T.stitchFrom - 200)) / 200);
      const needleOut = clamp((t - T.stitchTo) / 180);
      needleRef.current?.setAttribute("opacity", `${needleIn * (1 - needleOut)}`);

      if (t >= T.name) root.classList.add("is-named");
      if (t >= T.leave) finish();
      else raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      html.classList.remove("intro-lock");
      html.dataset.intro = "done";
    };
  }, []);

  if (gone) return null;

  return (
    <div className="intro" ref={rootRef} role="presentation">
      <div className="intro-stage">
        <div className="intro-frame">
          <video
            ref={videoRef}
            className="intro-video"
            src={`${clips.stitching.src}#t=0.4`}
            poster={clips.stitching.poster}
            aria-hidden="true"
            preload="auto"
            autoPlay
            muted
            playsInline
          />
          <svg viewBox="-24 -24 608 398" className="intro-svg" aria-hidden="true">
            <defs>
              <mask
                id="intro-reveal"
                maskUnits="userSpaceOnUse"
                x={-24}
                y={-24}
                width={608}
                height={398}
              >
                <path
                  ref={maskRef}
                  d={FRAME}
                  fill="none"
                  stroke="#fff"
                  strokeWidth={10}
                  strokeDasharray={2000}
                  strokeDashoffset={2000}
                />
              </mask>
            </defs>
            <path d={FRAME} className="intro-stitches" mask="url(#intro-reveal)" />
            <g ref={needleRef} opacity={0}>
              <path ref={threadRef} className="intro-thread" d="M25 -43.3 Q52 -14 0 0" />
              <g ref={needleBodyRef}>
                <path d="M0 0 L24.2 -46.6 L28.4 -44.2 Z" fill="#8D9299" />
                <path
                  d="M23.4 -41.2 L25.6 -45"
                  stroke="#F2F2F0"
                  strokeWidth={1.3}
                  strokeLinecap="round"
                />
              </g>
            </g>
          </svg>
        </div>

        <p className="intro-name">
          <span>Тігіс</span>
          <small>Кошельки ручной работы, Астана</small>
        </p>
      </div>

      <button type="button" className="intro-skip" onClick={() => finishRef.current()}>
        Пропустить
      </button>
    </div>
  );
}
