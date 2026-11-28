"use client";

import { useState } from "react";
import { flushSync } from "react-dom";
import ProductCard from "@/components/ProductCard";
import {
  categories,
  products,
  searchHints,
  sortOptions,
  type Category,
  type Product,
  type SortId,
} from "@/data/products";

type Filter = Category | "all";

function plural(n: number) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return "изделие";
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return "изделия";
  return "изделий";
}

// Приводим текст к одному виду, чтобы «есил» находил «Есіл», а «елка» — «ёлка»
const KAZAKH: Record<string, string> = {
  і: "и",
  қ: "к",
  ұ: "у",
  ү: "у",
  ә: "а",
  ө: "о",
  ң: "н",
  ғ: "г",
  һ: "х",
  ё: "е",
};
const normalize = (text: string) =>
  text
    .toLowerCase()
    .replace(/[іқұүәөңғһё]/g, (letter) => KAZAKH[letter])
    .trim();

const categoryLabel = (id: Category) => categories.find((c) => c.id === id)?.label ?? "";

function matches(product: Product, query: string) {
  const haystack = normalize(
    [
      product.name,
      product.kind,
      product.note,
      categoryLabel(product.category),
      ...product.tags,
      ...product.leathers.map((leather) => leather.name),
    ].join(" "),
  );
  return query.split(/\s+/).every((word) => haystack.includes(word));
}

function sorted(list: Product[], sort: SortId) {
  const copy = [...list];
  if (sort === "cheap") copy.sort((a, b) => a.price - b.price);
  if (sort === "expensive") copy.sort((a, b) => b.price - a.price);
  if (sort === "new")
    copy.sort((a, b) => Number(b.badge === "Новинка") - Number(a.badge === "Новинка"));
  return copy; // «популярные» — в исходном порядке
}

/** Плавная перестановка карточек там, где браузер это умеет. */
function withTransition(update: () => void) {
  if (!("startViewTransition" in document)) {
    update();
    return;
  }
  const transition = document.startViewTransition(() => flushSync(update));
  // В скрытой вкладке браузер пропускает анимацию; само обновление при этом проходит
  transition.ready.catch(() => {});
}

export default function CatalogGrid() {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortId>("popular");

  // Подсказка считается выбранной, пока в строке поиска стоит её текст
  const hint = searchHints.find((item) => item.label === query);
  const text = normalize(query);

  const visible = sorted(
    products.filter((product) => {
      if (filter !== "all" && product.category !== filter) return false;
      if (hint) return hint.test(product);
      return text === "" || matches(product, text);
    }),
    sort,
  );

  const reset = () =>
    withTransition(() => {
      setFilter("all");
      setQuery("");
    });

  return (
    <>
      <div className="search-block">
        <label className="search">
          <svg viewBox="0 0 20 20" width={18} height={18} aria-hidden="true">
            <circle cx={9} cy={9} r={5.5} fill="none" stroke="currentColor" strokeWidth={1.6} />
            <path d="m13.2 13.2 3.6 3.6" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Бифолд, паспорт, подарок…"
            aria-label="Поиск по каталогу"
            enterKeyHint="search"
          />
          {query !== "" && (
            <button
              type="button"
              className="search-clear"
              aria-label="Очистить поиск"
              onClick={() => withTransition(() => setQuery(""))}
            >
              <svg viewBox="0 0 16 16" width={14} height={14} aria-hidden="true">
                <path d="m4 4 8 8M12 4l-8 8" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" />
              </svg>
            </button>
          )}
        </label>

        <div className="hints" role="group" aria-label="Быстрый подбор">
          {searchHints.map((item) => (
            <button
              key={item.label}
              type="button"
              className="hint"
              aria-pressed={item.label === query}
              onClick={() =>
                withTransition(() => setQuery(item.label === query ? "" : item.label))
              }
            >
              <svg viewBox="0 0 16 16" width={13} height={13} aria-hidden="true">
                <path
                  d="M3.5 3v5a2 2 0 0 0 2 2h7M9.5 7l3 3-3 3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="filters">
        <div className="chips" role="group" aria-label="Категория">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              className="chip"
              aria-pressed={category.id === filter}
              onClick={() => {
                if (category.id !== filter) withTransition(() => setFilter(category.id));
              }}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="filters-side">
          <p className="filters-count" aria-live="polite">
            {visible.length} {plural(visible.length)}
          </p>
          <label className="sort">
            <span className="sr-only">Сортировка</span>
            <select
              value={sort}
              onChange={(event) => {
                const next = event.target.value as SortId;
                withTransition(() => setSort(next));
              }}
            >
              {sortOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
            <svg viewBox="0 0 12 12" width={12} height={12} aria-hidden="true">
              <path
                d="m2.5 4.5 3.5 3.5 3.5-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </label>
        </div>
      </div>

      {visible.length > 0 ? (
        <div className="grid">
          {visible.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              style={{ viewTransitionName: `card-${product.id}` }}
              eager={index < 3}
            />
          ))}
        </div>
      ) : (
        <div className="empty">
          <p>
            {query !== ""
              ? `По запросу «${query}» в этом разделе ничего нет.`
              : "В этом разделе пока ничего нет."}
          </p>
          <button type="button" className="link link-btn" onClick={reset}>
            Сбросить поиск и фильтры
          </button>
        </div>
      )}
    </>
  );
}
