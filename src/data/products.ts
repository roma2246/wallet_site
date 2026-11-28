// Мок-данные каталога. Названия, цены и описания — заглушки,
// фото — временные стоковые снимки из /public/media/photos (см. media.ts).
// Замените их реальными, когда будет готов ассортимент.

import { productPhoto } from "@/data/media";

export type Category = "wallets" | "cardholders" | "covers" | "accessories";

export type Leather = {
  name: string;
  hex: string;
};

export type Product = {
  id: string;
  name: string;
  kind: string;
  category: Category;
  price: number;
  note: string;
  /** Путь к фото в /public */
  photo: string;
  leathers: Leather[];
  /** Слова, по которым изделие находится в поиске */
  tags: string[];
  /** Пометка в углу фото */
  badge?: "Новинка" | "Хит";
};

export const categories: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "Все" },
  { id: "wallets", label: "Кошельки" },
  { id: "cardholders", label: "Картхолдеры" },
  { id: "covers", label: "Обложки" },
  { id: "accessories", label: "Аксессуары" },
];

const cognac: Leather = { name: "Коньяк", hex: "#B8763E" };
const chocolate: Leather = { name: "Шоколад", hex: "#553526" };
const black: Leather = { name: "Чёрный", hex: "#26221F" };
const natural: Leather = { name: "Натуральный", hex: "#D8B187" };

export const products: Product[] = [
  {
    id: "esil",
    name: "Есіл",
    kind: "Бифолд",
    category: "wallets",
    price: 28000,
    note: "4 кармана для карт, отделение для купюр",
    photo: productPhoto("esil"),
    leathers: [cognac, chocolate, black],
    tags: ["купюры", "карты", "классика"],
    badge: "Хит",
  },
  {
    id: "arqa",
    name: "Арқа",
    kind: "Картхолдер",
    category: "cardholders",
    price: 14000,
    note: "2 кармана, до 6 карт",
    photo: productPhoto("arqa"),
    leathers: [cognac, chocolate],
    tags: ["карты", "тонкий"],
  },
  {
    id: "nura",
    name: "Нұра",
    kind: "Двойной картхолдер",
    category: "cardholders",
    price: 17000,
    note: "Два кармана с вырезом, до 10 карт",
    photo: productPhoto("nura"),
    leathers: [chocolate, cognac, black],
    tags: ["карты", "вместительный"],
    badge: "Новинка",
  },
  {
    id: "saryarqa",
    name: "Сарыарқа",
    kind: "Вертикальный бифолд",
    category: "wallets",
    price: 32000,
    note: "6 карт, купюры в сложенном виде",
    photo: productPhoto("saryarqa"),
    leathers: [cognac, natural],
    tags: ["купюры", "карты"],
  },
  {
    id: "jol",
    name: "Жол",
    kind: "Обложка на паспорт",
    category: "covers",
    price: 18000,
    note: "Карманы для паспорта и посадочного",
    photo: productPhoto("jol"),
    leathers: [cognac, chocolate],
    tags: ["документы", "паспорт", "путешествия"],
  },
  {
    id: "tiyn",
    name: "Тиын",
    kind: "Монетница",
    category: "accessories",
    price: 12000,
    note: "Клапан на латунной кнопке",
    photo: productPhoto("tiyn"),
    leathers: [cognac, chocolate],
    tags: ["монеты", "мелочь"],
  },
  {
    id: "bir",
    name: "Бір",
    kind: "Картхолдер-мини",
    category: "cardholders",
    price: 9500,
    note: "Один карман, 4 карты",
    photo: productPhoto("bir"),
    leathers: [cognac, natural, black],
    tags: ["карты", "тонкий", "мини"],
  },
  {
    id: "dala",
    name: "Дала",
    kind: "Бифолд на заказ",
    category: "wallets",
    price: 30000,
    note: "Раскладку карманов выбираете сами",
    photo: productPhoto("dala"),
    leathers: [cognac, chocolate, black],
    tags: ["купюры", "карты", "на заказ"],
  },
  {
    id: "qujat",
    name: "Құжат",
    kind: "Обложка для документов",
    category: "covers",
    price: 21000,
    note: "Паспорт, права, техпаспорт",
    photo: productPhoto("qujat"),
    leathers: [cognac, black],
    tags: ["документы", "паспорт", "права", "авто"],
  },
  {
    id: "tumar",
    name: "Тұмар",
    kind: "Плоский картхолдер",
    category: "cardholders",
    price: 12500,
    note: "Один шов, 3 мм в толщину",
    photo: productPhoto("tumar"),
    leathers: [cognac, natural],
    tags: ["карты", "тонкий"],
    badge: "Новинка",
  },
  {
    id: "qos",
    name: "Қос",
    kind: "Пара картхолдеров",
    category: "cardholders",
    price: 24000,
    note: "Два цвета кожи в одном наборе",
    photo: productPhoto("qos"),
    leathers: [cognac, chocolate],
    tags: ["карты", "подарок", "набор"],
  },
  {
    id: "syi",
    name: "Сый",
    kind: "Подарочный набор",
    category: "accessories",
    price: 36000,
    note: "Обложка в коробке со льняным мешочком",
    photo: productPhoto("syi"),
    leathers: [cognac, chocolate],
    tags: ["подарок", "набор", "документы"],
  },
];

export const featuredIds = ["esil", "arqa", "nura"];

/** Быстрые подсказки под строкой поиска в каталоге */
export const searchHints: { label: string; test: (product: Product) => boolean }[] = [
  { label: "В подарок", test: (product) => product.tags.includes("подарок") },
  { label: "До 15 000 ₸", test: (product) => product.price <= 15000 },
  { label: "Для карт", test: (product) => product.tags.includes("карты") },
  { label: "Для документов", test: (product) => product.tags.includes("документы") },
  { label: "Тонкие", test: (product) => product.tags.includes("тонкий") },
];

export const sortOptions = [
  { id: "popular", label: "Сначала популярные" },
  { id: "new", label: "Сначала новинки" },
  { id: "cheap", label: "Сначала дешевле" },
  { id: "expensive", label: "Сначала дороже" },
] as const;

export type SortId = (typeof sortOptions)[number]["id"];

export function formatPrice(value: number) {
  return `${value.toLocaleString("ru-RU").replace(/ /g, " ")} ₸`;
}
