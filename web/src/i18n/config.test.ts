import { describe, expect, it } from "vitest";
import { negotiate } from "./config";

describe("negotiate", () => {
  it("escolhe pela ordem e pelo peso do Accept-Language", () => {
    expect(negotiate("pt-BR,pt;q=0.9,en;q=0.8")).toBe("pt");
    expect(negotiate("en-US,en;q=0.9")).toBe("en");
    expect(negotiate("fr-FR,es;q=0.7,en;q=0.5")).toBe("es");
    expect(negotiate("en;q=0.4,es;q=0.8")).toBe("es");
  });
  it("cai no português sem cabeçalho ou sem língua conhecida", () => {
    expect(negotiate(null)).toBe("pt");
    expect(negotiate("de-DE,fr;q=0.9")).toBe("pt");
    expect(negotiate("en;q=0")).toBe("pt");
  });
});
