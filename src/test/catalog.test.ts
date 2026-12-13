import { describe, expect, it } from "vitest";
import { getTitle, searchCatalog } from "@/lib/catalog";

describe("Catálogo", () => {
  it("encontra Breaking Bad pelo nome sem resultados duplicados", () => {
    const results = searchCatalog("Breaking Bad");
    expect(results.map((item) => item.id)).toEqual(["breaking-bad"]);
  });

  it("retorna todo o catálogo quando a busca está vazia", () => {
    expect(searchCatalog("  ").length).toBeGreaterThan(20);
  });

  it("abre os metadados de um título pelo endereço", () => {
    expect(getTitle("tropa-de-elite")?.language).toBe("Português");
    expect(getTitle("tropa-de-elite")?.age).toBe("16");
  });

  it("encontra o título renomeado como Megan O Começo", () => {
    expect(searchCatalog("Megan O Começo").map((item) => item.id)).toEqual(["jogos-mortais"]);
    expect(searchCatalog("Jogos Mortais")).toEqual([]);
    expect(getTitle("jogos-mortais")?.title).toBe("Megan O Começo");
  });
});
