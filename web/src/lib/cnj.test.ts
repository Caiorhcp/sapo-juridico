import { describe, expect, it } from "vitest";
import { checkCnj, courtOf, datajudAlias, maskCnj, parseCnj } from "./cnj";

// Calcula o DV para montar casos de teste sem depender de processos reais
function withDv(n: string, year: string, j: string, tr: string, origin: string): string {
  const dv = 98 - Number(BigInt(n + year + j + tr + origin + "00") % 97n);
  return `${n}-${String(dv).padStart(2, "0")}.${year}.${j}.${tr}.${origin}`;
}

describe("parseCnj", () => {
  // Número real publicado (procedimento no CNJ, citado em migalhas.com.br)
  it("aceita número com DV correto, com ou sem pontuação", () => {
    expect(parseCnj("0003741-14.2019.2.00.0000")?.formatted).toBe("0003741-14.2019.2.00.0000");
    expect(parseCnj("00037411420192000000")?.formatted).toBe("0003741-14.2019.2.00.0000");
  });

  it("rejeita DV errado e tamanho errado", () => {
    expect(parseCnj("0003741-15.2019.2.00.0000")).toBeNull();
    expect(parseCnj("123")).toBeNull();
  });
});

describe("datajudAlias", () => {
  const alias = (j: string, tr: string) => datajudAlias(parseCnj(withDv("0001234", "2023", j, tr, "0100"))!);

  it("mapeia cada ramo da Justiça", () => {
    expect(alias("3", "00")).toBe("stj");
    expect(alias("4", "04")).toBe("trf4");
    expect(alias("5", "00")).toBe("tst");
    expect(alias("5", "02")).toBe("trt2");
    expect(alias("6", "07")).toBe("tre-dft");
    expect(alias("8", "26")).toBe("tjsp");
    expect(alias("8", "07")).toBe("tjdft");
    expect(alias("9", "13")).toBe("tjmmg");
  });

  it("sigla do tribunal pelo número", () => {
    expect(courtOf(withDv("5001234", "2023", "4", "04", "7104"))).toBe("TRF4");
    expect(courtOf(withDv("0001234", "2025", "8", "26", "0114"))).toBe("TJSP");
    expect(courtOf("0003741-14.2019.2.00.0000")).toBe("CNJ");
    expect(courtOf("123")).toBeNull();
  });

  it("STF e CNJ não estão no Datajud", () => {
    expect(alias("1", "00")).toBeNull();
    expect(alias("2", "00")).toBeNull();
  });
});

describe("checkCnj: números como as pessoas escrevem", () => {
  const ok = withDv("0001234", "2023", "8", "06", "0001"); // 0001234-DD.2023.8.06.0001

  it("completa os zeros à esquerda do sequencial", () => {
    expect(parseCnj(ok.replace(/^000/, ""))?.formatted).toBe(ok); // "1234-DD.2023.8.06.0001"
    expect(parseCnj(ok.replace(/\D/g, "").replace(/^000/, ""))?.formatted).toBe(ok); // só dígitos, sem os zeros
    expect(parseCnj(` ${ok.replace("-", " - ")} `)?.formatted).toBe(ok); // espaços em volta dos separadores
  });

  it("explica o que está errado", () => {
    const reason = (s: string) => { const r = checkCnj(s); return r.ok ? "" : r.reason; };
    expect(reason("0001234-56.2023")).toMatch(/Faltam 7 dígitos/);
    expect(reason(ok + "9")).toMatch(/1 dígitos a mais/);
    expect(reason(ok.slice(0, 8) + ((Number(ok[8]) + 1) % 10) + ok.slice(9))).toMatch(/dígito verificador/);
    expect(reason("")).toMatch(/Digite/);
  });

  it("não completa zeros de quem ainda está digitando com a máscara", () => {
    expect(checkCnj(maskCnj(ok.replace(/\D/g, "").slice(0, 19))).ok).toBe(false);
  });
});

describe("maskCnj", () => {
  it("põe os separadores enquanto digita", () => {
    expect(maskCnj("0001234")).toBe("0001234");
    expect(maskCnj("00012345")).toBe("0001234-5");
    expect(maskCnj("0001234562023806")).toBe("0001234-56.2023.8.06");
    expect(maskCnj("00012345620238060001999")).toBe("0001234-56.2023.8.06.0001");
  });

  it("normaliza o que foi colado já formatado", () => {
    const ok = withDv("0001234", "2023", "8", "06", "0001");
    expect(maskCnj(ok.replace(/^000/, ""))).toBe(ok);
  });
});
