import {
  AlertTriangle, ArrowRight, BookMarked, CalendarClock, Check, ChevronDown, ClipboardList, CloudOff, Cpu, ExternalLink,
  FileStack, FileText, Globe, Landmark, Layers, Lock, ScanText, Server, ShieldCheck, Sparkles, Timer,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { en } from "@/i18n/en";
import { es } from "@/i18n/es";
import { HTML_LANG, LANGUAGE_ALTERNATES, type Locale, LOCALE_PATH, OG_LOCALE } from "@/i18n/config";
import { pt } from "@/i18n/pt";
import { absolute, AUTHOR_URL, REPO_URL } from "@/lib/site";
import { LanguageFloat } from "./language-float";
import { ThemeToggle } from "./theme-toggle";

const DICTIONARIES = { pt, en, es };

// Números de ml/metrics.json e da Tabela 2 de Luz de Araujo et al. (LREC 2020)
const BENCHMARK = [
  { macro: 78.2, weighted: 94.7 },
  { macro: 76.3, weighted: 94.3 },
  { macro: 75.8, weighted: 94.7 },
];
const PER_CLASS = [88.4, 81.1, 74.6, 71.2, 56.8, 97.4];

const FEATURE_ICONS = [ClipboardList, CalendarClock, FileStack, FileText, Layers, ShieldCheck, BookMarked, Sparkles, ScanText, Landmark, ExternalLink, CloudOff];
const PROBLEM_ICONS = [FileText, Timer, Lock];

const DATAJUD_URL = "https://datajud-wiki.cnj.jus.br/api-publica/";
const VICTOR_URL = "https://aclanthology.org/2020.lrec-1.181/";
const SAMPLE = "/analisar?exemplo=1";

export function landingMetadata(lang: Locale): Metadata {
  const d = DICTIONARIES[lang].meta;
  const url = LOCALE_PATH[lang];
  return {
    title: { absolute: d.title },
    description: d.description,
    keywords: d.keywords,
    alternates: { canonical: url, languages: LANGUAGE_ALTERNATES },
    openGraph: {
      type: "website", siteName: "S.A.P.O.", url, locale: OG_LOCALE[lang], title: d.title, description: d.description,
      alternateLocale: Object.values(OG_LOCALE).filter((l) => l !== OG_LOCALE[lang]),
    },
    twitter: { card: "summary_large_image", title: d.title, description: d.description },
  };
}

// O lucide 1.x não traz marcas; o símbolo do GitHub vai desenhado aqui.
function GithubMark() {
  return (
    <svg viewBox="0 0 16 16" className="size-4" fill="currentColor" aria-hidden>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

function Kicker({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] ${light ? "text-[#e9c27a]" : "text-gold"}`}>
      <span className={`h-px w-6 ${light ? "bg-[#e9c27a]" : "bg-gold-bright"}`} aria-hidden />
      {children}
    </p>
  );
}

const btnPrimary =
  "group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3.5 text-sm font-semibold text-on-accent shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
const btnSecondary =
  "inline-flex items-center justify-center gap-2 rounded-full border border-line bg-card px-5 py-3.5 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-accent/60";

export function Landing({ lang }: { lang: Locale }) {
  const d = DICTIONARIES[lang];
  const num = (n: number) => n.toLocaleString(HTML_LANG[lang], { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const home = absolute(LOCALE_PATH[lang]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite", "@id": absolute("/#site"), url: absolute("/"), name: "S.A.P.O.",
        alternateName: "Sistema de Análise de Peças Offline", inLanguage: ["pt-BR", "en", "es"],
      },
      {
        "@type": "SoftwareApplication", "@id": absolute("/#app"), name: "S.A.P.O.",
        alternateName: "Sistema de Análise de Peças Offline", description: d.meta.appDescription,
        url: absolute("/analisar"), applicationCategory: "BusinessApplication", applicationSubCategory: "LegalService",
        operatingSystem: "Web", inLanguage: "pt-BR", isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
        featureList: d.features.items.map((f) => f.title),
        screenshot: absolute("/img/ficha-claro.webp"), license: "https://opensource.org/licenses/MIT",
        codeRepository: REPO_URL, sameAs: [REPO_URL],
        author: { "@type": "Person", name: "Caio Gonçalves", url: AUTHOR_URL, sameAs: ["https://github.com/Caiorhcp"] },
      },
      {
        "@type": "FAQPage", "@id": `${home}#perguntas`, inLanguage: HTML_LANG[lang],
        mainEntity: d.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <>
      <a href="#conteudo" className="sr-only z-[60] rounded-lg bg-accent px-4 py-2 text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        {d.nav.skip}
      </a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <header className="sticky top-0 z-40 border-b border-line/70 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 sm:px-6">
          <a href={LOCALE_PATH[lang]} aria-label={d.nav.home} className="flex items-center gap-2.5">
            <Image src="/logo.svg" alt="" width={38} height={32} unoptimized className="dark:rounded-md dark:bg-[#f4efe4] dark:p-0.5" />
            <span className="font-display text-xl font-semibold tracking-tight">S.A.P.O.</span>
          </a>
          <nav aria-label="Seções" className="ml-6 hidden items-center gap-6 text-sm text-muted lg:flex">
            {d.nav.sections.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="transition-colors hover:text-foreground">{s.label}</a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <ThemeToggle />
            <Link href="/analisar" className="hidden rounded-full bg-accent px-4 py-2 text-sm font-semibold text-on-accent transition hover:opacity-90 sm:inline-flex">
              {d.nav.cta}
            </Link>
          </div>
        </div>
      </header>

      <main id="conteudo" className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden" aria-labelledby="titulo">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_85%_10%,color-mix(in_oklab,var(--accent)_16%,transparent),transparent),radial-gradient(40%_40%_at_0%_100%,color-mix(in_oklab,var(--gold-bright)_14%,transparent),transparent)]" />
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-12 pb-20 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:pt-20 lg:pb-28">
            <div>
              <p className="rise inline-flex items-center gap-2 rounded-full border border-line bg-card/70 px-3 py-1.5 text-xs font-medium text-muted">
                <Lock className="size-3.5 text-accent" aria-hidden /> {d.hero.badge}
              </p>
              <h1 id="titulo" className="rise mt-6 font-display text-4xl leading-[1.06] font-semibold tracking-tight text-balance sm:text-5xl lg:text-[3.35rem]" style={{ "--d": "80ms" } as React.CSSProperties}>
                {d.hero.h1}
              </h1>
              <p className="rise mt-6 max-w-xl text-lg leading-relaxed text-muted text-pretty" style={{ "--d": "160ms" } as React.CSSProperties}>
                {d.hero.lead}
              </p>
              <div className="rise mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={{ "--d": "240ms" } as React.CSSProperties}>
                <Link href="/analisar" className={btnPrimary}>
                  {d.hero.ctaPrimary} <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </Link>
                <Link href={SAMPLE} className={btnSecondary}>{d.hero.ctaSample}</Link>
              </div>
              <div className="rise mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm" style={{ "--d": "300ms" } as React.CSSProperties}>
                <a href={REPO_URL} className="inline-flex items-center gap-1.5 font-medium text-accent underline-offset-4 hover:underline">
                  <GithubMark /> {d.hero.ctaGithub}
                </a>
                {d.hero.langNote && (
                  <span className="inline-flex items-start gap-1.5 text-muted"><Globe className="mt-0.5 size-4 shrink-0" aria-hidden /> {d.hero.langNote}</span>
                )}
              </div>
              <ul className="rise mt-8 grid gap-2 border-t border-line pt-6 text-sm sm:grid-cols-3" style={{ "--d": "360ms" } as React.CSSProperties}>
                {d.hero.trust.map((t) => (
                  <li key={t} className="flex items-start gap-2"><Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden /> {t}</li>
                ))}
              </ul>
            </div>

            <figure className="relative mx-auto w-full max-w-xl lg:max-w-none">
              <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rotate-2 rounded-2xl border border-line bg-surface" />
              <div aria-hidden className="absolute inset-0 -translate-x-2 translate-y-1.5 -rotate-1 rounded-2xl border border-line bg-card/70" />
              <div className="relative overflow-hidden rounded-2xl border border-line bg-card shadow-2xl shadow-black/10">
                <div className="flex items-center gap-1.5 border-b border-line bg-surface px-4 py-2.5" aria-hidden>
                  <span className="size-2.5 rounded-full bg-line" /><span className="size-2.5 rounded-full bg-line" /><span className="size-2.5 rounded-full bg-line" />
                  <span className="ml-3 truncate rounded-md bg-card px-3 py-0.5 text-[11px] text-muted">sapo-juridico.vercel.app/analisar</span>
                </div>
                <Image src="/img/ficha-claro.webp" alt={d.hero.imageAlt} width={1200} height={838} preload
                  sizes="(min-width: 1024px) 560px, (min-width: 640px) 576px, 100vw" className="block h-auto w-full dark:hidden" />
                <Image src="/img/ficha-escuro.webp" alt={d.hero.imageAlt} width={1200} height={838} loading="eager"
                  sizes="(min-width: 1024px) 560px, (min-width: 640px) 576px, 100vw" className="hidden h-auto w-full dark:block" />
              </div>
              <p className="float absolute -bottom-5 left-3 inline-flex items-center gap-2 rounded-full border border-line bg-card px-3.5 py-2 text-xs font-semibold shadow-lg sm:-left-6" aria-hidden>
                <CalendarClock className="size-4 text-gold" /> {d.hero.chipDeadline}
              </p>
              <p className="float absolute -top-4 right-3 inline-flex items-center gap-2 rounded-full border border-line bg-card px-3.5 py-2 text-xs font-semibold shadow-lg sm:-right-5" style={{ animationDelay: "-3s" }} aria-hidden>
                <ShieldCheck className="size-4 text-accent" /> {d.hero.chipPrivacy}
              </p>
            </figure>
          </div>
        </section>

        {/* Problema */}
        <section className="border-y border-line bg-card" aria-labelledby="problema">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[0.9fr_1.6fr] lg:py-24">
            <div className="reveal">
              <Kicker>{d.problem.kicker}</Kicker>
              <h2 id="problema" className="font-display text-3xl leading-tight font-semibold text-balance sm:text-4xl">{d.problem.title}</h2>
            </div>
            <ol className="grid gap-8 sm:grid-cols-3">
              {d.problem.items.map((item, i) => {
                const Icon = PROBLEM_ICONS[i];
                return (
                  <li key={item.title} className="reveal border-t-2 border-gold-bright pt-5">
                    <span className="flex items-center justify-between">
                      <span className="font-display text-3xl text-gold" aria-hidden>0{i + 1}</span>
                      <Icon className="size-5 text-muted" aria-hidden />
                    </span>
                    <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* Recursos */}
        <section id="recursos" className="scroll-mt-20" aria-labelledby="recursos-titulo">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
            <div className="reveal max-w-2xl">
              <Kicker>{d.features.kicker}</Kicker>
              <h2 id="recursos-titulo" className="font-display text-3xl leading-tight font-semibold text-balance sm:text-4xl">{d.features.title}</h2>
              <p className="mt-4 text-lg text-muted">{d.features.lead}</p>
            </div>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {d.features.items.map((f, i) => {
                const Icon = FEATURE_ICONS[i];
                return (
                  <li key={f.title} className="reveal group rounded-2xl border border-line bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-black/5">
                    <span className="grid size-11 place-items-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-on-accent">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <h3 className="mt-5 font-semibold">{f.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Privacidade */}
        <section id="privacidade" className="scroll-mt-16 bg-[#1f5f63] text-[#f4efe4] dark:bg-[#16302f]" aria-labelledby="privacidade-titulo">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-28">
            <div className="reveal">
              <Kicker light>{d.privacy.kicker}</Kicker>
              <h2 id="privacidade-titulo" className="font-display text-3xl leading-tight font-semibold text-balance sm:text-5xl">{d.privacy.title}</h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-[#f4efe4]/80">{d.privacy.lead}</p>
            </div>
            <div className="reveal grid gap-4">
              <div className="rounded-2xl border border-white/15 bg-white/[0.07] p-6">
                <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[#e9c27a]">
                  <Cpu className="size-4" aria-hidden /> {d.privacy.deviceTitle}
                </p>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {d.privacy.device.map((t) => (
                    <li key={t} className="flex items-start gap-2 text-sm"><Check className="mt-0.5 size-4 shrink-0 text-[#e9c27a]" aria-hidden /> {t}</li>
                  ))}
                </ul>
              </div>
              <div className="ml-6 flex items-center gap-3 text-xs text-[#f4efe4]/70" aria-hidden>
                <span className="h-8 w-px border-l border-dashed border-white/40" />
              </div>
              <div className="rounded-2xl border border-dashed border-white/25 p-6">
                <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[#f4efe4]/80">
                  <Server className="size-4" aria-hidden /> {d.privacy.serverTitle}
                </p>
                <ul className="mt-4 grid gap-2.5">
                  {d.privacy.server.map((t) => (
                    <li key={t} className="flex items-start gap-2 text-sm text-[#f4efe4]/85"><ArrowRight className="mt-0.5 size-4 shrink-0" aria-hidden /> {t}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Como funciona */}
        <section id="como-funciona" className="scroll-mt-16" aria-labelledby="como-titulo">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
            <div className="reveal text-center">
              <Kicker>{d.how.kicker}</Kicker>
              <h2 id="como-titulo" className="font-display text-3xl font-semibold sm:text-4xl">{d.how.title}</h2>
            </div>
            <ol className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
              <span aria-hidden className="absolute top-7 right-[16%] left-[16%] hidden h-px bg-gradient-to-r from-transparent via-line to-transparent md:block" />
              {d.how.steps.map((s, i) => (
                <li key={s.title} className="reveal relative text-center">
                  <span className="relative mx-auto grid size-14 place-items-center rounded-full border border-line bg-card font-display text-2xl font-semibold text-accent shadow-sm">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                  <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted">{s.text}</p>
                </li>
              ))}
            </ol>
            <div className="reveal mt-12 flex justify-center">
              <Link href="/analisar" className={btnPrimary}>
                {d.hero.ctaPrimary} <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </div>
          </div>
        </section>

        {/* Modelo e resultados */}
        <section id="modelo" className="scroll-mt-16 border-y border-line bg-card" aria-labelledby="modelo-titulo">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-28">
            <div className="reveal">
              <Kicker>{d.model.kicker}</Kicker>
              <h2 id="modelo-titulo" className="font-display text-3xl leading-tight font-semibold text-balance sm:text-4xl">{d.model.title}</h2>
              <p className="mt-5 leading-relaxed text-muted">{d.model.lead}</p>
              <div className="mt-8 rounded-2xl border border-line bg-background p-5">
                <h3 className="font-semibold">{d.model.priorTitle}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{d.model.prior}</p>
              </div>
            </div>
            <div className="reveal">
              <div className="overflow-x-auto rounded-2xl border border-line bg-background">
                <table className="w-full text-sm">
                  <caption className="px-5 pt-5 text-left text-xs leading-relaxed text-muted">{d.model.caption}</caption>
                  <thead>
                    <tr className="border-b border-line text-left text-muted">
                      <th scope="col" className="px-5 py-3 font-medium">{d.model.cols.model}</th>
                      <th scope="col" className="px-3 py-3 text-right font-medium">{d.model.cols.macro}</th>
                      <th scope="col" className="px-5 py-3 text-right font-medium">{d.model.cols.weighted}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {BENCHMARK.map((b, i) => (
                      <tr key={i} className={`border-b border-line last:border-0 ${i === 0 ? "bg-accent/10 font-semibold" : ""}`}>
                        <th scope="row" className="px-5 py-3.5 text-left font-[inherit]">{d.model.rows[i]}</th>
                        <td className={`px-3 py-3.5 text-right tabular-nums ${i === 0 ? "font-display text-xl text-accent" : ""}`}>{num(b.macro)}</td>
                        <td className="px-5 py-3.5 text-right tabular-nums">{num(b.weighted)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <h3 className="mt-8 text-sm font-semibold uppercase tracking-wider text-muted">{d.model.perClassTitle}</h3>
              <ul className="mt-4 space-y-3">
                {PER_CLASS.map((v, i) => (
                  <li key={i} className="grid grid-cols-[minmax(0,10rem)_1fr_3rem] items-center gap-3 text-sm sm:grid-cols-[12rem_1fr_3rem]">
                    <span className="truncate" title={d.model.perClass[i]}>{d.model.perClass[i]}</span>
                    <span className="h-2 overflow-hidden rounded-full bg-surface" aria-hidden>
                      <span className={`block h-full rounded-full ${v < 60 ? "bg-gold-bright" : "bg-accent"}`} style={{ width: `${v}%` }} />
                    </span>
                    <span className="text-right tabular-nums">{num(v)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Limitações */}
        <section aria-labelledby="limites-titulo">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
            <div className="reveal max-w-2xl">
              <Kicker>{d.limits.kicker}</Kicker>
              <h2 id="limites-titulo" className="font-display text-3xl font-semibold sm:text-4xl">{d.limits.title}</h2>
            </div>
            <ul className="mt-10 grid gap-x-10 gap-y-5 md:grid-cols-2">
              {d.limits.items.map((t) => (
                <li key={t} className="reveal flex gap-3 border-l-2 border-gold-bright/70 pl-4 text-sm leading-relaxed">
                  <AlertTriangle className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden /> {t}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Perguntas */}
        <section id="perguntas" className="scroll-mt-16 border-t border-line" aria-labelledby="perguntas-titulo">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[0.8fr_1.6fr] lg:py-28">
            <div className="reveal">
              <Kicker>{d.faq.kicker}</Kicker>
              <h2 id="perguntas-titulo" className="font-display text-3xl font-semibold sm:text-4xl">{d.faq.title}</h2>
            </div>
            <div className="divide-y divide-line border-y border-line">
              {d.faq.items.map((f) => (
                <details key={f.q} className="reveal group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold [&::-webkit-details-marker]:hidden">
                    <h3>{f.q}</h3>
                    <ChevronDown className="size-5 shrink-0 text-muted transition-transform duration-300 group-open:rotate-180" aria-hidden />
                  </summary>
                  <p className="-mt-1 pb-5 text-sm leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Chamada final */}
        <section className="px-4 pb-20 sm:px-6 lg:pb-28" aria-labelledby="cta-titulo">
          <div className="reveal relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-[#1f5f63] px-6 py-14 text-center text-[#f4efe4] sm:px-12 lg:py-20 dark:bg-[#16302f]">
            <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-[#c8962e]/25 blur-3xl" />
            <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-16 size-72 rounded-full bg-white/10 blur-3xl" />
            <Image src="/logo.svg" alt="" width={72} height={60} unoptimized className="relative mx-auto rounded-xl bg-[#f4efe4] p-1.5" />
            <h2 id="cta-titulo" className="relative mt-6 font-display text-3xl font-semibold text-balance sm:text-5xl">{d.cta.title}</h2>
            <p className="relative mx-auto mt-4 max-w-xl text-lg text-[#f4efe4]/80">{d.cta.text}</p>
            <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/analisar" className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#f4efe4] px-6 py-3.5 text-sm font-semibold text-[#17211f] transition hover:-translate-y-0.5 hover:shadow-lg">
                {d.hero.ctaPrimary} <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </Link>
              <Link href={SAMPLE} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-sm font-semibold transition hover:bg-white/10">
                {d.hero.ctaSample}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-card">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 pb-24 text-sm sm:px-6 md:grid-cols-[1.2fr_1fr_1.4fr]">
          <div>
            <p className="flex items-center gap-2.5">
              <Image src="/logo.svg" alt="" width={34} height={28} unoptimized className="dark:rounded-md dark:bg-[#f4efe4] dark:p-0.5" />
              <span className="font-display text-lg font-semibold">S.A.P.O.</span>
            </p>
            <p className="mt-2 text-muted">{d.footer.tagline}</p>
            <p className="mt-4">
              {d.footer.madeBy}{" "}
              <a href={AUTHOR_URL} className="font-semibold text-accent underline-offset-4 hover:underline">Caio Gonçalves</a>
            </p>
            <p className="mt-1 text-xs text-muted">{d.footer.notAdvice}</p>
          </div>
          <ul className="space-y-2">
            <li><Link href="/analisar" className="underline-offset-4 hover:underline">{d.footer.tool}</Link></li>
            <li><a href={REPO_URL} className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline"><GithubMark /> {d.footer.code}</a></li>
            <li><a href={`${REPO_URL}/blob/main/LICENSE`} className="underline-offset-4 hover:underline">{d.footer.license}</a></li>
          </ul>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">{d.footer.sources}</p>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-muted">
              {/* Atribuição exigida pela Portaria CNJ 374/2026 para quem usa a API Pública do Datajud */}
              <li><a href={DATAJUD_URL} className="underline-offset-4 hover:underline">Fonte: API Pública do Datajud, CNJ</a></li>
              <li>
                <a href={VICTOR_URL} className="underline-offset-4 hover:underline">{d.footer.victor}</a>.{" "}
                Luz de Araujo, P. H.; de Campos, T. E.; Braz, F. A.; da Silva, N. C. <cite>VICTOR: a Dataset for Brazilian Legal Documents Classification</cite>. LREC 2020, p. 1449–1458.
              </li>
            </ul>
          </div>
        </div>
      </footer>

      <LanguageFloat lang={lang} label={d.nav.language} />
    </>
  );
}
