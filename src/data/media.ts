// Все видео и фото на сайте — ВРЕМЕННЫЕ стоковые материалы с Pexels
// (лицензия: https://www.pexels.com/license/ — бесплатно, без обязательной атрибуции).
// Файлы лежат в /public/media. На снимках чужие изделия, местами с чужим
// тиснением, поэтому перед запуском их нужно заменить собственными съёмками:
// положите свои файлы в /public/media под теми же именами или поменяйте пути здесь.
//
// Откуда взяты фото изделий (public/media/photos/<id>.jpg), автор — Gül Işık:
//   esil      https://www.pexels.com/photo/open-leather-wallet-27467357/
//   arqa      https://www.pexels.com/photo/minimalist-orange-leather-wallet-on-beige-background-37326694/
//   nura      https://www.pexels.com/photo/minimalist-brown-leather-wallet-on-neutral-background-37326704/
//   saryarqa  https://www.pexels.com/photo/two-tan-leather-wallets-with-one-open-and-one-closed-28028339/
//   jol       https://www.pexels.com/photo/elegant-leather-wallet-on-neutral-background-37326681/
//   tiyn      https://www.pexels.com/photo/glass-of-drink-and-wallets-28086454/
//   bir       https://www.pexels.com/photo/elegant-leather-wallet-27467367/
//   dala      https://www.pexels.com/photo/four-orange-leather-cards-with-four-different-designs-28028233/
//   qujat     https://www.pexels.com/photo/small-leather-card-holders-28028264/
//   tumar     https://www.pexels.com/photo/minimalist-orange-leather-cardholders-on-display-37326710/
//   qos       https://www.pexels.com/photo/orange-and-brown-leather-card-holders-28028260/
//   syi       https://www.pexels.com/photo/elegant-leather-wallet-in-gift-box-display-37326708/

export type Clip = {
  /** Основной файл */
  src: string;
  /** Облегчённая версия для узких экранов */
  srcSmall?: string;
  /** Кадр, который виден до начала воспроизведения */
  poster?: string;
  /** С какой секунды начинать */
  start?: number;
  /** Страница оригинала на Pexels */
  source: string;
};

const VIDEO = "/media/video";

export const clips = {
  /** Ручной шов крупным планом — заставка и блок «Из чего сделано» */
  stitching: {
    src: `${VIDEO}/stitching.mp4`,
    poster: `${VIDEO}/stitching.jpg`,
    source: "https://www.pexels.com/video/a-person-sewing-leather-6661923/",
  },
  /** Рука берёт кошелёк с полки — первый экран */
  shelf: {
    src: `${VIDEO}/shelf.mp4`,
    srcSmall: `${VIDEO}/shelf-small.mp4`,
    poster: `${VIDEO}/shelf.jpg`,
    start: 2,
    source: "https://www.pexels.com/video/a-person-getting-a-leather-wallet-from-a-shelf-6649435/",
  },
  cutting: {
    src: `${VIDEO}/cutting.mp4`,
    source: "https://www.pexels.com/video/cutting-a-piece-of-leather-4455868/",
  },
  marking: {
    src: `${VIDEO}/marking.mp4`,
    poster: `${VIDEO}/marking.jpg`,
    source: "https://www.pexels.com/video/person-drawing-a-pattern-6654034/",
  },
  sewing: {
    src: `${VIDEO}/sewing.mp4`,
    poster: `${VIDEO}/sewing.jpg`,
    source: "https://www.pexels.com/video/person-stitching-leather-goods-6661932/",
  },
  edges: {
    src: `${VIDEO}/edges.mp4`,
    poster: `${VIDEO}/edges.jpg`,
    source: "https://www.pexels.com/video/man-polishing-the-edge-of-the-leather-4456113/",
  },
} satisfies Record<string, Clip>;

/** Путь к фото изделия по его id. */
export const productPhoto = (id: string) => `/media/photos/${id}.jpg`;
