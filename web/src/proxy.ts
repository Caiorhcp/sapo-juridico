import { type NextRequest, NextResponse } from "next/server";
import { hasLocale, LOCALE_COOKIE, LOCALE_PATH, negotiate } from "@/i18n/config";

// Só a raiz: na primeira visita, sem escolha salva, manda para /en ou /es se o navegador preferir essas línguas.
export function proxy(request: NextRequest) {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  const locale = hasLocale(saved) ? saved : negotiate(request.headers.get("accept-language"));
  if (locale === "pt") return;
  const url = request.nextUrl.clone();
  url.pathname = LOCALE_PATH[locale];
  const response = NextResponse.redirect(url);
  response.headers.set("Vary", "Accept-Language, Cookie");
  return response;
}

export const config = { matcher: "/" };
