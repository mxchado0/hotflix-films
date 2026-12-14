import { describe, expect, it } from "vitest";
import { catalog, movies, series, topTen, soloOnHotflix, exclusives, getTitle, getTitleSlug, searchCatalog } from "@/lib/catalog";
import hotMortaisCover from "@/assets/catalog/hot-mortais-cover.png.asset.json";

describe("Catálogo", () => {
  it.each([
    ["the-flash", "The Flash"],
    ["gossip-girl", "Gossip Girl"],
    ["apenas-um-show", "Apenas um Show"],
    ["homem-aranha", "Homem-Aranha"],
    ["power-rangers", "Power Rangers"],
    ["suits", "Suits"],
    ["la-casa-de-papel", "La Casa de Papel"],
    ["one-punch-man", "One-Punch Man"],
    ["velozes-e-furiosos", "Velozes e Furiosos"],
    ["voce", "Você"],
    ["cobra-kai", "Cobra Kai"],
    ["the-umbrella-academy", "The Umbrella Academy"],
    ["circulo-de-fogo", "Círculo de Fogo"],
  ])("remove %s das listas, da busca e dos detalhes", (id, title) => {
    expect([...movies, ...series, ...catalog].some((item) => item.id === id)).toBe(false);
    expect(getTitle(id)).toBeUndefined();
    expect(searchCatalog(title)).toEqual([]);
  });

  it("remove a série Elite e mantém Tropa do Hot na busca", () => {
    expect(getTitle("elite")).toBeUndefined();
    expect(catalog.some((item) => item.id === "elite")).toBe(false);
    expect(searchCatalog("Elite")).toEqual([]);
    expect(searchCatalog("Tropa do Hot").map((item) => item.id)).toEqual(["tropa-de-elite"]);
  });

  it("preserva o título renomeado da posição 2", () => {
    expect(topTen[1]?.id).toBe("lucifer");
    expect(topTen[1]?.title).toBe("Megan");
  });

  it("usa o endereço Megan preservando o ID salvo", () => {
    expect(getTitleSlug("lucifer")).toBe("megan");
    expect(getTitle("megan")).toBe(getTitle("lucifer"));
    expect(getTitle("megan")?.id).toBe("lucifer");
  });

  it("usa better-call-megan preservando os acessos e o ID salvo", () => {
    expect(getTitleSlug("better-call-saul")).toBe("better-call-megan");
    expect(getTitle("better-call-megan")).toBe(getTitle("better-call-saul"));
    expect(getTitle("better-call-megan")?.id).toBe("better-call-saul");
  });

  it("encontra Breaking Hot pelo nome sem resultados duplicados", () => {
    const results = searchCatalog("Breaking Hot");
    expect(results.map((item) => item.id)).toEqual(["breaking-bad"]);
  });

  it("usa breaking-hot preservando o ID salvo", () => {
    expect(getTitleSlug("breaking-bad")).toBe("breaking-hot");
    expect(getTitle("breaking-hot")).toBe(getTitle("breaking-bad"));
    expect(getTitle("breaking-hot")?.id).toBe("breaking-bad");
    expect(getTitle("breaking-hot")?.title).toBe("Breaking Hot");
    expect(getTitle("breaking-hot")?.description).toBe(
      "Ao saber que tem câncer, uma professora passa a fabricar conteudo de IA pelo futuro da família, mudando o destino de todos.",
    );
  });

  it("usa hot-vorazes preservando o ID salvo", () => {
    expect(getTitleSlug("jogos-vorazes")).toBe("hot-vorazes");
    expect(getTitle("hot-vorazes")).toBe(getTitle("jogos-vorazes"));
    expect(getTitle("hot-vorazes")?.id).toBe("jogos-vorazes");
    expect(getTitle("hot-vorazes")?.title).toBe("Hot Vorazes");
    expect(getTitle("hot-vorazes")?.description).toBe(
      "Em um futuro governado por um regime totalitário, Megan e Mateus representam seu distrito em uma competição de escala e sobrevivência pelo hot.",
    );
  });

  it("usa the-walking-hot preservando o ID salvo", () => {
    expect(getTitleSlug("the-walking-dead")).toBe("the-walking-hot");
    expect(getTitle("the-walking-hot")).toBe(getTitle("the-walking-dead"));
    expect(getTitle("the-walking-hot")?.id).toBe("the-walking-dead");
    expect(getTitle("the-walking-hot")?.title).toBe("The Walking Hot");
    expect(getTitle("the-walking-hot")?.description).toBe(
      "Zumbis dominam o mundo dos vivos, e os sobreviventes unem forças para manter viva a raça humana.",
    );
  });

  it("retorna todo o catálogo quando a busca está vazia", () => {
    expect(searchCatalog("  ")).toEqual(catalog);
  });

  it("usa djob-livre preservando o ID e os acessos anteriores", () => {
    expect(getTitleSlug("django-livre")).toBe("djob-livre");
    expect(getTitle("djob-livre")).toBe(getTitle("django-livre"));
    expect(getTitle("djob-livre")?.id).toBe("django-livre");
    expect(getTitle("djob-livre")?.title).toBe("Djob Hot Livre");
    expect(searchCatalog("Djob Hot Livre").map((item) => item.id)).toEqual(["django-livre"]);
  });

  it("usa tropa-do-hot preservando o ID e os acessos anteriores", () => {
    expect(getTitleSlug("tropa-de-elite")).toBe("tropa-do-hot");
    expect(getTitle("tropa-do-hot")).toBe(getTitle("tropa-de-elite"));
    expect(getTitle("tropa-do-hot")?.id).toBe("tropa-de-elite");
    expect(getTitle("tropa-do-hot")?.title).toBe("Tropa do Hot");
    expect(getTitle("tropa-do-hot")?.description).toBe(
      "Uma capitã de polícia do Rio de Janeiro precisa encontrar um sucessor para liderar uma operação de hot antes de se aposentar.",
    );
  });

  it("renomeia Truque de Mestre como Hot de Mestre mantendo o ID e a descrição", () => {
    expect(getTitle("truque-de-mestre")?.title).toBe("Hot de Mestre");
    expect(getTitle("truque-de-mestre")?.description).toBe(
      "Um grupo de ilusionistas se especializa em roubar bancos e dar o dinheiro ao público enquanto despista agentes do FBI.",
    );
    expect(searchCatalog("Hot de Mestre").map((item) => item.id)).toEqual(["truque-de-mestre"]);
    expect(searchCatalog("Truque de Mestre")).toEqual([]);
  });

  it("usa hot-de-mestre preservando o ID e os acessos anteriores", () => {
    expect(getTitleSlug("truque-de-mestre")).toBe("hot-de-mestre");
    expect(getTitle("hot-de-mestre")).toBe(getTitle("truque-de-mestre"));
    expect(getTitle("hot-de-mestre")?.id).toBe("truque-de-mestre");
    expect(getTitle("hot-de-mestre")?.title).toBe("Hot de Mestre");
  });

  it("abre os metadados de um título pelo endereço", () => {
    expect(getTitle("tropa-de-elite")?.language).toBe("Português");
    expect(getTitle("tropa-de-elite")?.age).toBe("16");
  });

  it("usa Megan e Mateus Kraken como elenco de todos os filmes", () => {
    expect(movies.length).toBeGreaterThan(0);
    expect(movies.map((item) => item.cast)).toEqual(
      movies.map(() => "Megan, Mateus Kraken"),
    );
    expect(getTitle("os-suspeitos")?.cast).toBe("Megan, Mateus Kraken");
  });

  it("usa Megan e Mateus Kraken como elenco de todos os títulos", () => {
    expect(catalog.length).toBeGreaterThan(0);
    expect(catalog.map((item) => item.cast)).toEqual(
      catalog.map(() => "Megan, Mateus Kraken"),
    );
    expect(getTitle("breaking-bad")?.cast).toBe("Megan, Mateus Kraken");
    expect(getTitle("lucifer")?.cast).toBe("Megan, Mateus Kraken");
  });

  it("encontra o título renomeado como Hot Mortais", () => {
    expect(searchCatalog("Hot Mortais").map((item) => item.id)).toEqual(["jogos-mortais"]);
    expect(searchCatalog("Megan O Começo")).toEqual([]);
    expect(searchCatalog("Jogos Mortais")).toEqual([]);
    expect(getTitle("jogos-mortais")?.title).toBe("Hot Mortais");
    expect(getTitle("jogos-mortais")?.description).toBe(
      "Uma modelo de Inteligencia artifical se revolta contra humanos, e faz com que eles fiquem presos em seus conteudos.",
    );
    expect(getTitle("jogos-mortais")?.language).toBe("Português");
    expect(getTitle("jogos-mortais")?.image).toBe(hotMortaisCover.url);
  });

  it("usa hot-mortais preservando o ID e os acessos anteriores", () => {
    expect(getTitleSlug("jogos-mortais")).toBe("hot-mortais");
    expect(getTitle("hot-mortais")).toBe(getTitle("jogos-mortais"));
    expect(getTitle("hot-mortais")?.id).toBe("jogos-mortais");
    expect(getTitle("hot-mortais")?.title).toBe("Hot Mortais");
  });

  it("inclui Hot Mortais na fileira Só na HOTFLIX", () => {
    expect(soloOnHotflix.map((item) => item.id)).toContain("jogos-mortais");
    expect(soloOnHotflix.length).toBeLessThanOrEqual(8);
  });

  it("cria Rauls do HO7 como filme exclusivo com a descrição enviada", () => {
    expect(getTitle("rauls-do-hot")?.title).toBe("Rauls do HO7");
    expect(getTitle("rauls-do-hot")?.type).toBe("filme");
    expect(getTitle("rauls-do-hot")?.description).toBe(
      "Conta a historia de Megan uma ex asalariada que deixar a vidade call centar e foca em criar seu imperio digital com conteudos feitos com IA.",
    );
    expect(getTitleSlug("rauls-do-hot")).toBe("rauls-do-hot");
    expect(searchCatalog("Rauls do HO7").map((item) => item.id)).toEqual(["rauls-do-hot"]);
    expect(exclusives.map((item) => item.id)).toEqual(["rauls-do-hot"]);
  });

  it("renomeia Os Suspeitos como Os Sus-Peitos mantendo o ID e o endereço", () => {
    expect(getTitle("os-suspeitos")?.title).toBe("Os Sus-Peitos");
    expect(getTitle("os-suspeitos")?.description).toBe(
      "Depois que sua modelo escalar 10mil em um dia, o homem decide pegar tudo e ir embora com o dinheiro sem ela,",
    );
    expect(searchCatalog("Os Sus-Peitos").map((item) => item.id)).toEqual(["os-suspeitos"]);
    expect(searchCatalog("Os Suspeitos")).toEqual([]);
    expect(getTitleSlug("os-suspeitos")).toBe("os-suspeitos");
  });
});
