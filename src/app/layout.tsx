import type { Metadata } from "next";
import { Geologica } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import "./globals.css";

const geologica = Geologica({
  variable: "--font-geologica",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Тігіс — кошельки ручной работы, Астана",
    template: "%s — Тігіс",
  },
  description:
    "Мастерская в Астане: кошельки, картхолдеры и обложки из кожи растительного дубления, сшитые вручную седельным швом.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={geologica.variable} suppressHydrationWarning>
      <body>
        {/* Фон: два плывущих пятна света и зерно */}
        <div className="backdrop" aria-hidden="true">
          <span />
          <span />
        </div>
        <noscript>
          <style>{`.intro{display:none}.reveal,.hero-fade,.photo{opacity:1!important;transform:none!important}.line>span{transform:none!important}`}</style>
        </noscript>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
