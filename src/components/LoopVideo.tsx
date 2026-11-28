"use client";

import { useEffect, useRef, useState } from "react";
import type { Clip } from "@/data/media";

type Props = {
  clip: Clip;
  /** Что происходит в кадре — для скринридеров */
  label: string;
  className?: string;
  /** Не начинать загрузку, пока идёт заставка */
  afterIntro?: boolean;
  /** Показать кнопку «Пауза» поверх видео (родителю нужен position: relative) */
  pausable?: boolean;
};

/**
 * Беззвучное зацикленное видео. Файл подгружается, только когда блок
 * подходит к области просмотра, и ставится на паузу, когда уходит из неё.
 */
export default function LoopVideo({
  clip,
  label,
  className,
  afterIntro = false,
  pausable = false,
}: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const syncRef = useRef<() => void>(() => {});
  const stoppedRef = useRef(false);
  const [stopped, setStopped] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const html = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const narrow = window.matchMedia("(max-width: 720px)").matches;
    const url =
      (narrow && clip.srcSmall ? clip.srcSmall : clip.src) + (clip.start ? `#t=${clip.start}` : "");

    let loaded = false;
    let visible = false;

    const sync = () => {
      if (!visible) {
        video.pause();
        return;
      }
      if (afterIntro && html.dataset.intro !== "done") return;
      if (!loaded) {
        loaded = true;
        video.muted = true;
        // Без движения показываем только первый кадр
        video.preload = reduce ? "metadata" : "auto";
        video.src = url;
      }
      if (reduce || stoppedRef.current) video.pause();
      else video.play().catch(() => {});
    };
    syncRef.current = sync;

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[entries.length - 1].isIntersecting;
        sync();
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(video);

    let mo: MutationObserver | undefined;
    if (afterIntro) {
      mo = new MutationObserver(sync);
      mo.observe(html, { attributes: true, attributeFilter: ["data-intro"] });
    }

    return () => {
      io.disconnect();
      mo?.disconnect();
    };
  }, [clip, afterIntro]);

  const toggle = () => {
    stoppedRef.current = !stoppedRef.current;
    setStopped(stoppedRef.current);
    syncRef.current();
  };

  return (
    <>
      <video
        ref={ref}
        className={className}
        poster={clip.poster}
        aria-label={label}
        preload="none"
        muted
        loop
        playsInline
      />
      {pausable && (
        <button
          type="button"
          className="media-toggle"
          aria-label={stopped ? "Включить видео" : "Поставить видео на паузу"}
          onClick={toggle}
        >
          <svg viewBox="0 0 16 16" width={16} height={16} aria-hidden="true">
            {stopped ? (
              <path d="M5 3.2 12.4 8 5 12.8Z" fill="currentColor" />
            ) : (
              <path d="M4.5 3h2.4v10H4.5zM9.1 3h2.4v10H9.1z" fill="currentColor" />
            )}
          </svg>
        </button>
      )}
    </>
  );
}
