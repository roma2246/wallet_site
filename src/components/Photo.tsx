"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  /** Путь к файлу в /public */
  src: string;
  alt: string;
  /** Ширина картинки на разных экранах — для выбора подходящего размера */
  sizes: string;
  className?: string;
  /** Грузить сразу, не дожидаясь прокрутки (для первого экрана) */
  eager?: boolean;
};

/** Фото, заполняющее родителя (родителю нужен position: relative). Плавно проявляется после загрузки. */
export default function Photo({ src, alt, sizes, className = "", eager = false }: Props) {
  const [loaded, setLoaded] = useState(false);

  return (
    <Image
      src={src}
      alt={alt}
      sizes={sizes}
      className={`photo${loaded ? " is-loaded" : ""} ${className}`.trim()}
      loading={eager ? "eager" : "lazy"}
      onLoad={() => setLoaded(true)}
      fill
    />
  );
}
