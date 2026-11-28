"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/catalog", label: "Каталог", always: true },
  { href: "/#process", label: "Как шьём" },
  { href: "/#materials", label: "Материалы" },
  { href: "/#contacts", label: "Контакты", always: true },
];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav${scrolled ? " is-scrolled" : ""}`}>
      <div className="wrap nav-row">
        <Link href="/" className="nav-brand" aria-label="Тігіс — на главную">
          Тігіс
        </Link>
        <nav aria-label="Основная навигация">
          <ul className="nav-links">
            {links.map((link) => (
              <li key={link.href} className={link.always ? undefined : "nav-extra"}>
                <Link
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="nav-place">Астана</p>
      </div>
    </header>
  );
}
