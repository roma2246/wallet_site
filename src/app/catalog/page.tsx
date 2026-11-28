import type { Metadata } from "next";
import CatalogGrid from "@/components/CatalogGrid";

export const metadata: Metadata = {
  title: "Каталог",
  description: "Кошельки, картхолдеры, обложки и аксессуары ручной работы. Мастерская Тігіс, Астана.",
};

export default function CatalogPage() {
  return (
    <main className="catalog wrap">
      <header className="catalog-head">
        <h1>Каталог</h1>
        <p>
          Всё шьётся небольшими партиями. Если нужного цвета нет в наличии,
          сошьём его за пять–семь дней.
        </p>
      </header>
      <CatalogGrid />
    </main>
  );
}
