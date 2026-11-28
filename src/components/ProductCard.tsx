import Link from "next/link";
import type { CSSProperties } from "react";
import Photo from "@/components/Photo";
import { formatPrice, type Product } from "@/data/products";

type Props = {
  product: Product;
  style?: CSSProperties;
  /** Карточка видна сразу при открытии страницы */
  eager?: boolean;
};

function colorsCount(n: number) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return `${n} цвет`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} цвета`;
  return `${n} цветов`;
}

export default function ProductCard({ product, style, eager }: Props) {
  const title = `${product.kind} «${product.name}»`;

  return (
    <article className="card" style={style}>
      <Link href="/#contacts" className="card-frame" aria-label={`Заказать: ${title}`}>
        <span className="card-shot">
          <Photo
            className="card-photo"
            src={product.photo}
            alt={title}
            sizes="(max-width: 560px) 100vw, (max-width: 960px) 50vw, 33vw"
            eager={eager}
          />
          {product.badge && <span className="card-badge">{product.badge}</span>}
          <span className="card-colors" aria-hidden="true">
            <span className="card-dots">
              {product.leathers.map((leather) => (
                <i key={leather.name} style={{ "--c": leather.hex } as CSSProperties} />
              ))}
            </span>
            {colorsCount(product.leathers.length)}
          </span>
          <span className="card-go" aria-hidden="true">
            <span className="card-go-text">Заказать</span>
            <svg viewBox="0 0 16 16" width={14} height={14}>
              <path
                d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.6}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </span>
      </Link>

      <div className="card-head">
        <h3>
          {product.name}
          <span>{product.kind}</span>
        </h3>
        <p className="card-price">{formatPrice(product.price)}</p>
      </div>
      <p className="card-note">{product.note}</p>
      <p className="sr-only">
        {product.badge ? `${product.badge}. ` : ""}
        Цвета кожи: {product.leathers.map((leather) => leather.name.toLowerCase()).join(", ")}
      </p>
    </article>
  );
}
