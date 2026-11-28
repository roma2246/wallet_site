import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <p>© 2026 Тігіс. Кошельки ручной работы, Астана</p>
        <ul>
          <li>
            <Link href="/catalog">Каталог</Link>
          </li>
          <li>
            <a href="#">Instagram</a>
          </li>
          <li>
            <a href="#">WhatsApp</a>
          </li>
          <li>
            <a href="#">2ГИС</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
