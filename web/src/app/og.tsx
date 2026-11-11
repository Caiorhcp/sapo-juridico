import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { en } from "@/i18n/en";
import { es } from "@/i18n/es";
import { pt } from "@/i18n/pt";
import type { Locale } from "@/i18n/config";

export const OG_SIZE = { width: 1200, height: 630 };
const META = { pt: pt.meta, en: en.meta, es: es.meta };
export const OG_ALT = { pt: pt.meta.ogTitle, en: en.meta.ogTitle, es: es.meta.ogTitle };

// Lida na geração estática (build), não no navegador
const LOGO = `data:image/svg+xml;base64,${readFileSync(join(process.cwd(), "public/logo.svg")).toString("base64")}`;

/** Imagem de compartilhamento nas cores do S.A.P.O.: papel, petróleo e ocre. */
export function ogImage(lang: Locale) {
  const m = META[lang];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f4efe4", color: "#17211f" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, padding: "64px 72px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO} width={120} height={100} alt="" />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 56, fontWeight: 700, letterSpacing: -1 }}>S.A.P.O.</span>
              <span style={{ fontSize: 24, color: "#8a5a14" }}>{m.ogKicker.replace(/^S\.A\.P\.O\. · /, "")}</span>
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 64, lineHeight: 1.08, letterSpacing: -1.5, maxWidth: 980, color: "#1f5f63", fontWeight: 700 }}>
            {m.ogTitle}
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 26, color: "#5f6963" }}>
            <span>{m.ogFooter}</span>
            <span style={{ display: "flex", width: 120, height: 10, background: "#c8962e" }} />
          </div>
        </div>
        <div style={{ display: "flex", width: 28, background: "#1f5f63" }} />
      </div>
    ),
    OG_SIZE,
  );
}
