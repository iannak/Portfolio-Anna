import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { SITE_URL, ui, type Lang } from "../content";
import "../globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

export function metadataFor(lang: Lang): Metadata {
  const title = `Anna Karolina Franz | ${ui.role[lang]}`;
  const path = lang === "pt" ? "/" : "/en";
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description: ui.description[lang],
    alternates: { canonical: path, languages: { "pt-BR": "/", en: "/en" } },
    openGraph: {
      title,
      description: ui.description[lang],
      url: path,
      type: "website",
      locale: lang === "pt" ? "pt_BR" : "en_US",
      images: [{ url: "/anna-karolina-franz.jpg", width: 400, height: 400, alt: "Anna Karolina Franz" }],
    },
  };
}

export default function RootDocument({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang === "pt" ? "pt-BR" : "en"} className={geist.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Aplica o tema salvo antes da primeira pintura, para a tela não piscar */}
        <script dangerouslySetInnerHTML={{ __html: `try{if(localStorage.getItem("theme")==="dark")document.documentElement.dataset.theme="dark"}catch{}` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
