import Link from "next/link";
import type { CSSProperties } from "react";
import Intro from "@/components/Intro";
import LoopVideo from "@/components/LoopVideo";
import Reveal from "@/components/Reveal";
import RotatingWord from "@/components/RotatingWord";
import Thread from "@/components/Thread";
import ProductCard from "@/components/ProductCard";
import { clips, type Clip } from "@/data/media";
import { featuredIds, products } from "@/data/products";

const steps: { title: string; text: string; clip: Clip; label: string }[] = [
  {
    title: "Раскрой",
    text: "Выбираем участок шкуры без пороков и вырезаем детали ножом по лекалам.",
    clip: clips.cutting,
    label: "Мастер режет кожу ножом по линейке",
  },
  {
    title: "Разметка",
    text: "Намечаем отверстия с шагом 3,85 мм. От этого зависит, насколько ровным выйдет шов.",
    clip: clips.marking,
    label: "Мастер шилом размечает отверстия под шов",
  },
  {
    title: "Шов",
    text: "Шьём седельным швом в две иглы. Каждый стежок затягиваем руками, а не машиной.",
    clip: clips.sewing,
    label: "Мастер сшивает кожаную деталь, зажатую в швейном пони",
  },
  {
    title: "Торцы",
    text: "Шлифуем срезы, пропитываем воском и полируем до гладкости. На один кошелёк уходит до часа.",
    clip: clips.edges,
    label: "Мастер полирует торец кожаной детали",
  },
];

const materials = [
  {
    term: "Кожа",
    text: "Растительное дубление, толщина 1,2–1,6 мм. Со временем темнеет и набирает патину.",
  },
  {
    term: "Нить",
    text: "Вощёный лён 0,55 мм. Цвет нити можно выбрать при заказе.",
  },
  {
    term: "Торцы",
    text: "Воск и ручная полировка. Без краски, которая со временем трескается.",
  },
  {
    term: "Фурнитура",
    text: "Латунные кнопки без покрытия — не облезают и стареют вместе с кожей.",
  },
  {
    term: "Гарантия",
    text: "Шов чиним бесплатно, сколько бы лет ни прошло.",
  },
];

const featured = featuredIds
  .map((id) => products.find((product) => product.id === id))
  .filter((product) => product !== undefined);

export default function Home() {
  return (
    <>
      <Intro />

      <main className="home">
        <Thread />

        <section className="hero wrap">
          <p className="hero-status hero-fade">
            <span className="hero-tag">Ручная работа</span>
            <span className="hero-live">Принимаем заказы, срок от 5 дней</span>
          </p>

          <h1 className="hero-title">
            <span className="line" style={{ "--i": 0 } as CSSProperties}>
              <span>
                <RotatingWord words={["Кошельки,", "Картхолдеры,", "Обложки,"]} />
              </span>
            </span>{" "}
            <span className="line" style={{ "--i": 1 } as CSSProperties}>
              <span>сшитые вручную</span>
            </span>{" "}
            <span className="line" style={{ "--i": 2 } as CSSProperties}>
              <span>в Астане</span>
            </span>
          </h1>

          <div className="hero-row hero-fade">
            <p className="hero-lead">
              Небольшая мастерская на левом берегу. Кожа растительного дубления,
              вощёная льняная нить и седельный шов в две иглы — он не распустится,
              даже если одна нить перетрётся.
            </p>
            <div className="hero-actions">
              <Link href="/catalog" className="btn">
                Смотреть каталог
              </Link>
              <a href="#process" className="link">
                Как мы шьём
              </a>
            </div>
          </div>

          <div className="stage hero-fade">
            <LoopVideo
              className="media"
              clip={clips.shelf}
              label="Рука берёт кожаный кошелёк с полки"
              afterIntro
              pausable
            />
          </div>
        </section>

        <section className="section wrap about" id="about">
          <Reveal>
            <p className="statement">
              Один кошелёк — один мастер и около шести часов работы. Мы не
              пользуемся швейной машиной: каждое отверстие пробиваем вручную,
              каждый стежок затягиваем руками.
            </p>
          </Reveal>
        </section>

        <section className="section wrap" id="featured">
          <Reveal className="section-head">
            <h2>Из каталога</h2>
            <Link href="/catalog" className="link">
              Весь каталог
            </Link>
          </Reveal>
          <div className="grid">
            {featured.map((product, index) => (
              <Reveal key={product.id} delay={index * 110}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </section>

        <section className="section wrap" id="process">
          <Reveal className="section-head">
            <h2>Как шьётся кошелёк</h2>
            <p>Четыре этапа, все — вручную</p>
          </Reveal>
          <ol className="steps">
            {steps.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 140} className="step">
                  <div className="step-media">
                    <LoopVideo className="media" clip={step.clip} label={step.label} />
                  </div>
                  <span className="step-seam" aria-hidden="true" />
                  <span className="step-num">{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </section>

        <section className="section wrap materials" id="materials">
          <Reveal className="macro">
            <LoopVideo
              className="media"
              clip={{ ...clips.stitching, start: 20 }}
              label="Ручной седельный шов крупным планом"
            />
          </Reveal>
          <div className="materials-body">
            <Reveal>
              <h2>Из чего сделано</h2>
            </Reveal>
            <dl className="specs">
              {materials.map((item, index) => (
                <Reveal key={item.term} delay={index * 70} className="spec">
                  <dt>{item.term}</dt>
                  <dd>{item.text}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </section>

        <section className="section wrap" id="contacts">
          <Reveal className="patch">
            <div className="patch-main">
              <h2>Мастерская в Астане</h2>
              <p>
                Приходите посмотреть кожу и примерить кошелёк к руке. Шьём и на
                заказ: выберите модель, цвет кожи и нити, добавим тиснение
                инициалов. Срок — от пяти дней.
              </p>
              <a href="#" className="btn btn-light">
                Написать в WhatsApp
              </a>
            </div>
            <dl className="patch-info">
              <div>
                <dt>Адрес</dt>
                <dd>
                  ул. Кенесары, 40,
                  <br />
                  мастерская 12
                </dd>
              </div>
              <div>
                <dt>Часы работы</dt>
                <dd>
                  Пн–Сб, 11:00–19:00
                  <br />
                  Вс — по записи
                </dd>
              </div>
              <div>
                <dt>Связь</dt>
                <dd>
                  <a href="tel:+77000000000">+7 700 000 00 00</a>
                  <br />
                  <a href="#">@tigis.astana</a>
                </dd>
              </div>
            </dl>
          </Reveal>
        </section>
      </main>
    </>
  );
}
