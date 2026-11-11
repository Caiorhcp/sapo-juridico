"use client";

import { useEffect, useRef, useState } from "react";
import { HTML_LANG, type Locale, LOCALE_COOKIE, LOCALE_NAME, LOCALE_PATH, LOCALES } from "@/i18n/config";
import { Flag } from "./flag";

/** Botão redondo no canto inferior direito: abre o menu de idiomas com bandeiras. */
export function LanguageFloat({ lang, label }: { lang: Locale; label: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <div ref={ref} className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6 print:hidden">
      {open && (
        <ul id="menu-idioma" aria-label={label}
          className="pop-in absolute right-0 bottom-full mb-3 w-48 origin-bottom-right rounded-xl border border-line bg-card p-1.5 shadow-xl">
          {LOCALES.map((l) => (
            <li key={l}>
              {/* <a> e não <Link>: cada idioma tem seu layout raiz, então a troca já recarrega e abre no topo */}
              <a href={LOCALE_PATH[l]} hrefLang={HTML_LANG[l]} lang={HTML_LANG[l]}
                aria-current={l === lang ? "true" : undefined}
                onClick={() => { document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`; }}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${l === lang ? "bg-surface font-semibold" : "hover:bg-surface"}`}>
                <Flag locale={l} className="size-6 shrink-0 rounded-full ring-1 ring-line" />
                {LOCALE_NAME[l]}
              </a>
            </li>
          ))}
        </ul>
      )}
      <button type="button" onClick={() => setOpen((o) => !o)}
        aria-label={`${label}: ${LOCALE_NAME[lang]}`} aria-expanded={open} aria-controls="menu-idioma"
        className="grid size-13 place-items-center rounded-full border border-line bg-card shadow-lg transition-transform hover:scale-105 active:scale-95">
        <Flag locale={lang} className="size-8 rounded-full" />
      </button>
    </div>
  );
}
