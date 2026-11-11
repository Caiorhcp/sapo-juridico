"use client";

import { AlertTriangle, CheckCircle2, FileDown, Loader2, Search, Upload } from "lucide-react";
import { useEffect, useState } from "react";
import { checkCnj, courtOf, maskCnj } from "@/lib/cnj";
import type { Instance } from "@/lib/datajud";
import { CourtLink, goToUpload } from "./court-link";
import {
  daysBetween, describeMovement, humanDuration, milestoneOf, parseDatajudDate, redistributions, type Milestone,
} from "@/lib/movements";

const STALE_DAYS = 90; // sem movimentação há mais que isso, e sem baixa: vale olhar
const lastMove = (p: Instance) => parseDatajudDate(p.movements[0]?.date ?? null)?.getTime() ?? 0;

/** `moved`: outra instância do mesmo processo movimentou depois desta (ex.: subiu para a Turma Recursal). */
function InstanceCard({ p, moved }: { p: Instance; moved: boolean }) {
  const [onlyMilestones, setOnlyMilestones] = useState(false);
  const now = new Date();
  const moves = p.movements.map((m) => ({ ...m, milestone: milestoneOf(m.name, m.code) }));
  const filed = parseDatajudDate(p.filedAt);
  const last = parseDatajudDate(moves[0]?.date ?? null);
  const idle = last ? daysBetween(last, now) : null;
  // Encerramento mais recente (a lista vem da mais nova para a mais antiga)
  const closing = moves.find((m) => m.milestone === "Baixa / arquivamento" || m.milestone === "Trânsito em julgado");
  const closed = !!closing;
  const stale = idle !== null && idle > STALE_DAYS && !closed && !moved;
  // O órgão do cabeçalho do Datajud pode estar desatualizado; o da última movimentação é o atual
  const currentBody = moves.find((m) => m.body)?.body ?? p.body;
  const redists = redistributions(moves);
  const after = closing && moves[0] !== closing ? moves[0] : null; // houve movimentação depois do arquivamento
  const situation = closing
    ? `${closing.milestone === "Trânsito em julgado" ? "Trânsito em julgado" : "Arquivado / baixado"} em ${fmtDate(closing.date)}`
    : moved ? "Remetido a outra instância" : "Em andamento";
  // Data mais recente de cada marco (a lista já vem da mais nova para a mais antiga)
  const milestones = new Map<Milestone, string>();
  for (const m of moves) if (m.milestone && !milestones.has(m.milestone)) milestones.set(m.milestone, m.date);
  const shown = onlyMilestones ? moves.filter((m) => m.milestone) : moves;

  return (
    <article className="rounded-xl border border-line bg-card p-5 text-sm">
      <header className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h4 className="font-display text-base font-semibold">{p.className || "Classe não informada"}</h4>
        <span className="text-muted">{p.court} · {p.degree}</span>
      </header>

      <div className="mb-4 grid gap-3 sm:grid-cols-3">
        <Stat label="Tramitando há" value={filed ? humanDuration(daysBetween(filed, now)) : "—"} />
        <Stat label="Última movimentação" value={idle !== null ? `há ${humanDuration(idle)}` : "—"} warn={stale} />
        <Stat label="Situação" value={situation} />
      </div>
      {stale && (
        <p className="mb-4 flex items-center gap-2 rounded-lg bg-surface p-2 text-gold">
          <AlertTriangle className="size-4 shrink-0" aria-hidden /> Sem movimentação há mais de {STALE_DAYS} dias.
        </p>
      )}
      {after && (
        <p className="mb-4 rounded-lg bg-surface p-2 text-muted">
          Houve movimentação depois do encerramento ({describeMovement(after)}, em {fmtDate(after.date)}); confira se houve desarquivamento.
        </p>
      )}

      <dl className="grid gap-x-6 gap-y-1 sm:grid-cols-[9rem_1fr]">
        <dt className="text-muted">Órgão julgador atual</dt><dd>{currentBody || "—"}</dd>
        {redists.length > 0 && (
          <>
            <dt className="text-muted">Redistribuições</dt>
            <dd>{redists.map((r) => `${fmtDate(r.date)}: de ${r.from} para ${r.to}`).join("; ")}</dd>
          </>
        )}
        <dt className="text-muted">Assuntos</dt><dd>{p.subjects.join(" · ") || "—"}</dd>
        <dt className="text-muted">Ajuizamento</dt><dd>{fmtDate(p.filedAt)}</dd>
        <dt className="text-muted">Sistema</dt><dd>{p.system ?? "—"}</dd>
      </dl>

      {milestones.size > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {[...milestones].map(([name, date]) => (
            <span key={name} className="rounded-full bg-accent/10 px-2.5 py-1 text-xs text-accent">
              <strong>{name}</strong> · {fmtDate(date)}
            </span>
          ))}
        </div>
      )}

      {moves.length > 0 && (
        <details className="mt-4">
          <summary className="cursor-pointer text-muted">Linha do tempo ({moves.length} movimentações)</summary>
          <label className="mt-2 flex items-center gap-2 text-muted">
            <input type="checkbox" checked={onlyMilestones} onChange={(e) => setOnlyMilestones(e.target.checked)} />
            Só marcos processuais
          </label>
          <ol className="mt-2 space-y-1 border-l-2 border-line pl-3">
            {shown.map((m, k) => (
              <li key={k} className="grid grid-cols-[6.5rem_1fr] gap-2">
                <span className="tabular-nums text-muted">{fmtDate(m.date)}</span>
                <span>
                  <span className={m.milestone ? "font-semibold" : undefined}>{describeMovement(m)}</span>
                  {m.body && m.body !== currentBody && <span className="text-muted"> · {m.body}</span>}
                </span>
              </li>
            ))}
          </ol>
        </details>
      )}
    </article>
  );
}

function Stat({ label, value, warn }: { label: string; value: string; warn?: boolean }) {
  return (
    <div className="rounded-lg bg-surface p-3">
      <p className="text-xs uppercase tracking-wide text-muted">{label}</p>
      <p className={`mt-1 font-semibold ${warn ? "text-gold" : ""}`}>{value}</p>
    </div>
  );
}

type State =
  | { status: "idle" }
  | { status: "busy"; attempt: number }
  | { status: "done"; numero: string; instances: Instance[] }
  | { status: "error"; msg: string; limited?: boolean; numero?: string };

// Limite de consultas (429), lentidão (504) e instabilidade (502) do Datajud: o caminho é analisar os autos em PDF
const LIMITED = new Set([429, 502, 504]);

const fmtDate = (iso: string | null) => parseDatajudDate(iso)?.toLocaleDateString("pt-BR", { timeZone: "UTC" }) ?? "—";

async function request(numero: string): Promise<{ status: number; data: { error?: string; numero?: string; instances?: Instance[] } }> {
  const res = await fetch("/api/processo", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ numero }),
  });
  // Se a função estoura o tempo, a Vercel responde com uma página, não com JSON
  const data = await res.json().catch(() => ({}));
  return { status: res.status, data };
}

/** Consulta com uma segunda tentativa automática quando o Datajud demora: a busca repetida costuma voltar mais rápido. */
async function lookup(numero: string, onRetry: () => void): Promise<State> {
  try {
    let r = await request(numero);
    if (r.status === 504) {
      onRetry();
      r = await request(numero);
    }
    if (r.status >= 200 && r.status < 300 && r.data.instances) {
      return { status: "done", numero: r.data.numero!, instances: r.data.instances };
    }
    const msg = r.data.error
      ?? (r.status === 504 ? "O Datajud não respondeu a tempo, nem na segunda tentativa: a API do CNJ está lenta neste momento." : `Erro inesperado na consulta (${r.status}).`);
    return { status: "error", msg, limited: LIMITED.has(r.status), numero };
  } catch {
    return {
      status: "error",
      msg: navigator.onLine
        ? "Sem conexão com o servidor."
        : "Você está offline. A análise de documentos funciona sem internet, mas a consulta ao Datajud precisa de conexão.",
    };
  }
}

/** Segundos desde que a tentativa começou, para a espera não parecer travada. Remonta a cada tentativa (key). */
function Elapsed({ attempt }: { attempt: number }) {
  const [s, setS] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setS((n) => n + 1), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <p className="flex items-center gap-2 text-sm text-muted">
      <Loader2 className="size-4 animate-spin" aria-hidden />
      {attempt > 1 ? "O Datajud demorou; tentando de novo" : "Consultando o Datajud"} · {s} s
      <span className="hidden sm:inline">(a API do CNJ costuma levar de 30 s a 1 min)</span>
    </p>
  );
}

/**
 * `initial` vem de um número CNJ encontrado no documento; a consulta dispara sozinha.
 * `onResult` entrega o andamento ao analisador para entrar no relatório em PDF.
 */
export function ProcessLookup({ initial = "", onResult, onReport }: {
  initial?: string;
  onResult: (numero: string, instances: Instance[]) => void;
  onReport: (numero: string) => void;
}) {
  const [value, setValue] = useState(initial ? maskCnj(initial) : "");
  const [state, setState] = useState<State>(initial ? { status: "busy", attempt: 1 } : { status: "idle" });
  const check = checkCnj(value);
  const digits = value.replace(/\D/g, "").length;
  const retrying = () => setState({ status: "busy", attempt: 2 });

  const finish = (s: State) => {
    setState(s);
    if (s.status === "done") onResult(s.numero, s.instances);
  };

  useEffect(() => {
    if (initial) lookup(initial, retrying).then(finish);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- consulta só quando o número pedido muda
  }, [initial]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!check.ok) return;
    setValue(check.cnj.formatted);
    setState({ status: "busy", attempt: 1 });
    finish(await lookup(check.cnj.formatted, retrying));
  }

  return (
    <div className="space-y-4">
      <form onSubmit={submit} className="flex flex-wrap gap-2">
        <label htmlFor="cnj" className="sr-only">Número do processo (CNJ)</label>
        <input id="cnj" value={value} onChange={(e) => setValue(maskCnj(e.target.value))} inputMode="numeric"
          placeholder="0000000-00.0000.0.00.0000" aria-describedby="cnj-ajuda" autoComplete="off" spellCheck={false}
          className="min-w-0 flex-1 rounded-lg border border-line bg-surface px-3 py-2 font-mono text-sm outline-none focus:border-accent" />
        <button type="submit" disabled={state.status === "busy" || !check.ok}
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-on-accent disabled:opacity-40">
          {state.status === "busy" ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Search className="size-4" aria-hidden />}
          Consultar
        </button>
      </form>
      {/* Retorno enquanto digita: o que falta, o que está errado, ou de qual tribunal é o número */}
      <p id="cnj-ajuda" className={`-mt-2 flex items-start gap-1.5 text-xs ${check.ok ? "text-accent" : digits >= 20 ? "text-gold" : "text-muted"}`}>
        {check.ok ? (
          <>
            <CheckCircle2 className="mt-px size-3.5 shrink-0" aria-hidden />
            Número válido · {courtOf(check.cnj.formatted) ?? "tribunal"} · ajuizado em {check.cnj.formatted.slice(11, 15)}
          </>
        ) : value ? check.reason : "Cole ou digite o número; os pontos e o traço entram sozinhos."}
      </p>

      <div aria-live="polite">
        {state.status === "busy" && <Elapsed key={state.attempt} attempt={state.attempt} />}
        {state.status === "error" && (
          <div role="alert" className="rounded-lg border border-line bg-surface p-3 text-sm">
            <p className={state.limited ? "font-semibold text-gold" : undefined}>{state.msg}</p>
            {state.limited && (
              <>
                <p className="mt-2">
                  O melhor caminho é baixar os autos manualmente no sistema do tribunal (PJe, eproc, e-SAJ, Projudi…) e
                  adicionar os PDFs aqui no S.A.P.O. para a varredura completa: partes, dispositivo, prazos, valores e
                  relatório em PDF, tudo processado no seu navegador.
                </p>
                <div className="mt-3 flex flex-wrap items-start gap-2">
                  <button type="button" onClick={goToUpload}
                    className="inline-flex items-center gap-2 rounded-lg bg-accent px-3 py-1.5 text-sm font-medium text-on-accent">
                    <Upload className="size-4" aria-hidden /> Adicionar os autos em PDF
                  </button>
                  {state.numero && <CourtLink numero={state.numero} />}
                </div>
              </>
            )}
          </div>
        )}
        {state.status === "done" && (
          <div className="space-y-4">
            {state.instances.map((p, i) => (
              <InstanceCard key={i} p={p}
                moved={state.instances.some((o) => lastMove(o) > lastMove(p))} />
            ))}
            <div className="rounded-lg border border-line p-3 text-sm">
              <p className="mb-2 text-muted">
                O Datajud traz só o andamento. Para analisar as peças (partes, dispositivo, prazos), baixe os autos no
                tribunal e adicione o PDF aqui.
              </p>
              <CourtLink numero={state.numero} />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-muted">
                Fonte: API Pública do Datajud (CNJ). Atualizado em {fmtDate(state.instances[0].updatedAt)}.
              </p>
              <button type="button" onClick={() => onReport(state.numero)}
                className="inline-flex items-center gap-2 rounded-lg border border-line px-3 py-1.5 text-sm hover:bg-surface">
                <FileDown className="size-4" aria-hidden /> Relatório do andamento (PDF)
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
