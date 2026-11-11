// Número único de processo (Resolução CNJ 65/2008): NNNNNNN-DD.AAAA.J.TR.OOOO

const UFS = ["ac", "al", "ap", "am", "ba", "ce", "df", "es", "go", "ma", "mt", "ms", "mg", "pa", "pb", "pr", "pe", "pi",
  "rj", "rn", "rs", "ro", "rr", "sc", "se", "sp", "to"]; // ordem do código TR da Justiça Estadual (01 = AC ... 27 = TO)

export interface Cnj {
  formatted: string;
  digits: string;
  segment: string; // J
  court: string; // TR
}

// Número escrito com separadores, aceitando o sequencial sem os zeros à esquerda ("1234-56.2023.8.06.0001")
const SEGMENTED = /^\s*(\d{1,7})\s*-\s*(\d{2})\s*\.\s*(\d{4})\s*\.\s*(\d)\s*\.\s*(\d{2})\s*\.\s*(\d{4})\s*$/;

/** Os dígitos do número, completando os zeros à esquerda que costumam se perder ao copiar ou digitar. */
function toDigits(input: string): string {
  const m = SEGMENTED.exec(input);
  if (m) return m[1].padStart(7, "0") + m.slice(2).join("");
  return input.replace(/\D/g, "");
}

// ISO 7064 MOD 97-10: DD = 98 - (N AAAA J TR OOOO 00 mod 97)
const dvOf = (d: string) => 98 - Number(BigInt(d.slice(0, 7) + d.slice(9) + "00") % 97n);

export type CnjCheck = { ok: true; cnj: Cnj } | { ok: false; reason: string };

/** Valida o número e, quando não dá, diz o motivo em linguagem simples. */
export function checkCnj(input: string): CnjCheck {
  let d = toDigits(input);
  if (!d) return { ok: false, reason: "Digite o número do processo." };
  // Colado só com dígitos e sem os zeros à esquerda: completa e confere pelo dígito verificador
  if (/^[\d\s]+$/.test(input) && d.length >= 14 && d.length < 20) {
    const padded = d.padStart(20, "0");
    if (dvOf(padded) === Number(padded.slice(7, 9))) d = padded;
  }
  if (d.length < 20) return { ok: false, reason: `Faltam ${20 - d.length} dígitos: o número CNJ tem 20 (NNNNNNN-DD.AAAA.J.TR.OOOO).` };
  if (d.length > 20) return { ok: false, reason: `Há ${d.length - 20} dígitos a mais: o número CNJ tem 20. Confira se não colou outro número junto.` };
  const [n, dv, year, j, tr, origin] = [d.slice(0, 7), d.slice(7, 9), d.slice(9, 13), d[13], d.slice(14, 16), d.slice(16)];
  if (j === "0") return { ok: false, reason: "O segmento da Justiça (o J, depois do ano) não pode ser 0. Confira o número." };
  if (dvOf(d) !== Number(dv)) {
    return { ok: false, reason: `O dígito verificador (${dv}) não confere com o resto do número: algum dígito foi digitado ou copiado errado.` };
  }
  return { ok: true, cnj: { formatted: `${n}-${dv}.${year}.${j}.${tr}.${origin}`, digits: d, segment: j, court: tr } };
}

/** Aceita com ou sem pontuação; null se não for um número CNJ válido (ver `checkCnj` para o motivo). */
export function parseCnj(input: string): Cnj | null {
  const r = checkCnj(input);
  return r.ok ? r.cnj : null;
}

/** Máscara enquanto a pessoa digita: só dígitos, com os separadores do padrão CNJ. */
export function maskCnj(input: string): string {
  if (SEGMENTED.test(input)) return parseCnj(input)?.formatted ?? input.trim(); // colou já formatado
  const d = input.replace(/\D/g, "").slice(0, 20);
  const cuts: Record<number, string> = { 7: "-", 9: ".", 13: ".", 14: ".", 16: "." };
  let out = "";
  for (let i = 0; i < d.length; i++) out += (cuts[i] ?? "") + d[i];
  return out;
}

/** Sigla do tribunal pelo número ("TRF4", "TJSP", "STF"), ou null se o número for inválido. */
export function courtOf(numero: string): string | null {
  const cnj = parseCnj(numero);
  if (!cnj) return null;
  if (cnj.segment === "1") return "STF";
  if (cnj.segment === "2") return "CNJ";
  return datajudAlias(cnj)?.toUpperCase().replace("TRE-DFT", "TRE-DF") ?? null;
}

/** Alias do índice no Datajud, ou null quando o tribunal não está na API pública (ex.: STF). */
export function datajudAlias({ segment, court }: Cnj): string | null {
  const tr = Number(court);
  const uf = UFS[tr - 1];
  switch (segment) {
    case "3": return "stj";
    case "4": return tr >= 1 && tr <= 6 ? `trf${tr}` : null;
    case "5": return tr === 0 ? "tst" : tr <= 24 ? `trt${tr}` : null;
    case "6": return tr === 0 ? "tse" : uf ? `tre-${uf === "df" ? "dft" : uf}` : null;
    case "7": return tr === 0 ? "stm" : null;
    case "8": return uf ? `tj${uf === "df" ? "dft" : uf}` : null;
    case "9": return ({ 13: "tjmmg", 21: "tjmrs", 26: "tjmsp" } as Record<number, string>)[tr] ?? null;
    default: return null; // 1 = STF, 2 = CNJ
  }
}
