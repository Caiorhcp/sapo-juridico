import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, Source_Serif_4 } from "next/font/google";
import { AUTHOR_URL, SITE_URL } from "@/lib/site";
import "./globals.css";

// Mesmas fontes do projeto Prumo: Inter no texto, Source Serif 4 nos títulos
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const sourceSerif = Source_Serif_4({ variable: "--font-source-serif", subsets: ["latin"] });

/** Metadados comuns às três raízes (pt, en, es); cada página completa com título, descrição e canônica. */
export const BASE_METADATA: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "S.A.P.O.",
  authors: [{ name: "Caio Gonçalves", url: AUTHOR_URL }],
  creator: "Caio Gonçalves",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};

export const VIEWPORT: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4efe4" },
    { media: "(prefers-color-scheme: dark)", color: "#121816" },
  ],
};

// Roda antes da primeira pintura: tema salvo ou, sem escolha, o do sistema. Evita piscar o tema errado.
const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

/** <html> de cada layout raiz: há um por idioma (grupos (pt), (en), (es)) para o atributo lang sair certo no HTML estático. */
export function RootHtml({ lang, children }: { lang: string; children: ReactNode }) {
  return (
    <html
      lang={lang}
      data-theme="light"
      suppressHydrationWarning
      className={`${inter.variable} ${sourceSerif.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
