import crepusculo from "@/assets/catalog/crepusculo-hot-do-amanhecer-cover.png.asset.json";
import djangoLivre from "@/assets/catalog/djob-hot-livre-cover.png.asset.json";
import genteGrande from "@/assets/catalog/filme-gente-grande.webp.asset.json";
import jogosVorazes from "@/assets/catalog/hot-vorazes-cover.png.asset.json";
import osSuspeitos from "@/assets/catalog/os-suspeitos-cover.png.asset.json";
import superbad from "@/assets/catalog/filme-superbad.webp.asset.json";
import tropaDeElite from "@/assets/catalog/tropa-do-hot-cover.png.asset.json";
import truqueDeMestre from "@/assets/catalog/hot-de-mestre-cover.png.asset.json";
import betterCallSaul from "@/assets/catalog/better-call-megan-cover.png.asset.json";
import breakingBad from "@/assets/catalog/breaking-hot-cover.png.asset.json";
import elaRealCover from "@/assets/catalog/ela-real-cover.png.asset.json";
import mestreDoAr from "@/assets/catalog/avatar-ultimo-mestre-do-ar-cover.png.asset.json";
import walkingDead from "@/assets/catalog/the-walking-hot-cover.png.asset.json";
import meganCover from "@/assets/catalog/hot-mortais-cover.png.asset.json";
import top1 from "@/assets/catalog/top-one-portrait.png.asset.json";
import top2 from "@/assets/catalog/top-two-portrait.png.asset.json";
import top3 from "@/assets/catalog/top-three-portrait.png.asset.json";
import top4 from "@/assets/catalog/top-four-portrait.png.asset.json";
import top7 from "@/assets/catalog/top-7.webp.asset.json";
import raulsDoHot from "@/assets/catalog/rauls-do-hot-cover.png.asset.json";

export type TitleType = "filme" | "serie";

export interface CatalogTitle {
  id: string;
  title: string;
  type: TitleType;
  year: number;
  duration: string;
  match: number;
  age: string;
  image: string;
  poster?: string;
  description: string;
  cast: string;
  genres: string[];
  moods: string[];
  language: "Português" | "Inglês" | "Espanhol" | "Japonês";
}

export const movies: CatalogTitle[] = [
  {
    id: "os-suspeitos",
    title: "Os Sus-Peitos",
    type: "filme",
    year: 2013,
    duration: "2h33m",
    match: 81,
    age: "16",
    image: osSuspeitos.url,
    description: "Depois que sua modelo escalar 10mil em um dia, o homem decide pegar tudo e ir embora com o dinheiro sem ela,",
    cast: "Megan, Mateus Kraken",
    genres: ["Drama", "Suspense", "Mistério"],
    moods: ["Sinistro", "Psicológico", "Suspense no ar"],
    language: "Inglês",
  },
  {
    id: "truque-de-mestre",
    title: "Hot de Mestre",
    type: "filme",
    year: 2013,
    duration: "1h55m",
    match: 57,
    age: "12",
    image: truqueDeMestre.url,
    description: "Um grupo de ilusionistas se especializa em roubar bancos e dar o dinheiro ao público enquanto despista agentes do FBI.",
    cast: "Megan, Mateus Kraken",
    genres: ["Suspense", "Mistério", "Policial"],
    moods: ["Suspense no ar", "Empolgante"],
    language: "Inglês",
  },
  {
    id: "jogos-vorazes",
    title: "Hot Vorazes",
    type: "filme",
    year: 2012,
    duration: "2h22m",
    match: 78,
    age: "14",
    image: jogosVorazes.url,
    description: "Em um futuro governado por um regime totalitário, Megan e Mateus representam seu distrito em uma competição de escala e sobrevivência pelo hot.",
    cast: "Megan, Mateus Kraken",
    genres: ["Ficção científica", "Drama", "Baseado em livros"],
    moods: ["Emoções contraditórias"],
    language: "Inglês",
  },
  {
    id: "django-livre",
    title: "Djob Hot Livre",
    type: "filme",
    year: 2012,
    duration: "2h45m",
    match: 83,
    age: "16",
    image: djangoLivre.url,
    description: "Acompanhado por um caçador de recompensas, Djob viaja pelos EUA para salvar sua oferta de um cruel clonador.",
    cast: "Megan, Mateus Kraken",
    genres: ["Drama", "Faroeste"],
    moods: ["Violento"],
    language: "Inglês",
  },
  {
    id: "crepusculo",
    title: "Crepúsculo",
    type: "filme",
    year: 2008,
    duration: "2h01m",
    match: 67,
    age: "12",
    image: crepusculo.url,
    description: "Na nova escola, Megan conhece Edward, um rapaz misterioso que na verdade é um Sugador de Oferta de 108 anos.",
    cast: "Megan, Mateus Kraken",
    genres: ["Drama", "Romance", "Baseado em livros"],
    moods: ["Sinistro", "Romântico", "Suspense no ar"],
    language: "Inglês",
  },
  {
    id: "tropa-de-elite",
    title: "Tropa do Hot",
    type: "filme",
    year: 2007,
    duration: "1h55m",
    match: 83,
    age: "16",
    image: tropaDeElite.url,
    description: "Uma capitã de polícia do Rio de Janeiro precisa encontrar um sucessor para liderar uma operação de hot antes de se aposentar.",
    cast: "Megan, Mateus Kraken",
    genres: ["Brasileiro", "Drama", "Ação"],
    moods: ["Adrenalina pura", "Violento"],
    language: "Português",
  },
  {
    id: "superbad",
    title: "Superbad: É Hoje",
    type: "filme",
    year: 2007,
    duration: "1h53m",
    match: 70,
    age: "16",
    image: superbad.url,
    description: "Dois amigos tentam comprar bebida para uma festa, mas acabam se envolvendo em uma noite de aventuras malucas.",
    cast: "Megan, Mateus Kraken",
    genres: ["Comédia"],
    moods: ["Irreverente", "Trapalhadas"],
    language: "Inglês",
  },
  {
    id: "gente-grande",
    title: "Gente Grande",
    type: "filme",
    year: 2010,
    duration: "1h42m",
    match: 71,
    age: "12",
    image: genteGrande.url,
    description: "Após a morte do adorado treinador de basquete, cinco amigos de infância se reencontram em uma casa no lago.",
    cast: "Megan, Mateus Kraken",
    genres: ["Comédia"],
    moods: ["Alto astral", "Trapalhadas"],
    language: "Inglês",
  },
  {
    id: "jogos-mortais",
    title: "Hot Mortais",
    type: "filme",
    year: 0,
    duration: "Duração não informada",
    match: 91,
    age: "18",
    image: meganCover.url,
    description: "Uma modelo de Inteligencia artifical se revolta contra humanos, e faz com que eles fiquem presos em seus conteudos.",
    cast: "Megan, Mateus Kraken",
    genres: [],
    moods: [],
    language: "Português",
  },
  {
    id: "rauls-do-hot",
    title: "Rauls do HO7",
    type: "filme",
    year: 2026,
    duration: "1h48m",
    match: 95,
    age: "16",
    image: raulsDoHot.url,
    description: "Conta a historia de Megan uma ex asalariada que deixar a vidade call centar e foca em criar seu imperio digital com conteudos feitos com IA.",
    cast: "Megan, Mateus Kraken",
    genres: ["Drama", "Comédia"],
    moods: ["Empolgante"],
    language: "Português",
  },
];

export const series: CatalogTitle[] = [
  {
    id: "better-call-saul",
    title: "Better Call Saul",
    type: "serie",
    year: 2022,
    duration: "6 temporadas",
    match: 86,
    age: "16",
    image: betterCallSaul.url,
    description: "Antes de se transformar no infame Saul Goodman, o advogado de Breaking Hot era mais inocente, mas não era santo.",
    cast: "Megan, Mateus Kraken",
    genres: ["Drama", "Suspense"],
    moods: ["Excêntrico", "Realista"],
    language: "Inglês",
  },
  {
    id: "breaking-bad",
    title: "Breaking Hot",
    type: "serie",
    year: 2013,
    duration: "5 temporadas",
    match: 94,
    age: "16",
    image: breakingBad.url,
    description: "Ao saber que tem câncer, uma professora passa a fabricar conteudo de IA pelo futuro da família, mudando o destino de todos.",
    cast: "Megan, Mateus Kraken",
    genres: ["Drama", "Suspense"],
    moods: ["Violento", "Realista", "Sombrio"],
    language: "Inglês",
  },
  {
    id: "lucifer",
    title: "Megan",
    type: "serie",
    year: 2021,
    duration: "6 temporadas",
    match: 90,
    age: "14",
    image: elaRealCover.url,
    poster: top2.url,
    description: "É tão facil fazer dinheiro com HOT que parece até mentira!",
    cast: "Megan, Mateus Kraken",
    genres: ["Drama", "Policial", "Fantasia"],
    moods: ["Irreverente", "Empolgante"],
    language: "Inglês",
  },
  {
    id: "o-ultimo-mestre-do-ar",
    title: "Avatar: O Último Mestre do Ar",
    type: "serie",
    year: 2024,
    duration: "8 episódios",
    match: 99,
    age: "12",
    image: mestreDoAr.url,
    description: "Um garoto conhecido como Avatar precisa dominar os quatro poderes elementares para salvar o mundo em guerra e enfrentar um inimigo implacável.",
    cast: "Megan, Mateus Kraken",
    genres: ["Família", "Épico", "Ação e aventura"],
    moods: ["Engenhoso"],
    language: "Inglês",
  },
  {
    id: "the-walking-dead",
    title: "The Walking Hot",
    type: "serie",
    year: 2022,
    duration: "11 temporadas",
    match: 89,
    age: "16",
    image: walkingDead.url,
    description: "Zumbis dominam o mundo dos vivos, e os sobreviventes unem forças para manter viva a raça humana.",
    cast: "Megan, Mateus Kraken",
    genres: ["Drama", "Terror", "Baseada em HQ"],
    moods: ["Psicológico", "Sombrio"],
    language: "Inglês",
  },
];

const extraTopTitles: CatalogTitle[] = [
  {
    id: "luis-miguel",
    title: "Modelo Hot",
    type: "serie",
    year: 2021,
    duration: "3 temporadas",
    match: 96,
    age: "14",
    image: top1.url,
    poster: top1.url,
    description: "Aprenda a criar uma modelo com inteligência artificial, definir sua identidade e produzir conteúdo para escalar sua presença digital.",
    cast: "Megan, Mateus Kraken",
    genres: ["Drama", "Biografia", "Música"],
    moods: ["Envolvente", "Emocionante"],
    language: "Espanhol",
  },
  {
    id: "haunted-america-latina",
    title: "Haunted: América Latina",
    type: "serie",
    year: 2021,
    duration: "2 temporadas",
    match: 82,
    age: "16",
    image: top3.url,
    poster: top3.url,
    description: "Pessoas comuns relatam encontros aterrorizantes com o sobrenatural em histórias recriadas ao redor da América Latina.",
    cast: "Megan, Mateus Kraken",
    genres: ["Terror", "Documentário"],
    moods: ["Assustador", "Sombrio"],
    language: "Espanhol",
  },
  {
    id: "quem-matou-sara",
    title: "Quem Matou Sara?",
    type: "serie",
    year: 2022,
    duration: "3 temporadas",
    match: 91,
    age: "16",
    image: top4.url,
    poster: top4.url,
    description: "Após passar 18 anos na prisão por um crime que não cometeu, Álex busca vingança e tenta descobrir quem realmente matou sua irmã.",
    cast: "Megan, Mateus Kraken",
    genres: ["Drama", "Policial", "Suspense"],
    moods: ["Tenso", "Misterioso"],
    language: "Espanhol",
  },
  {
    id: "transformers-war-for-cybertron",
    title: "Transformers: War for Cybertron",
    type: "serie",
    year: 2021,
    duration: "3 partes",
    match: 84,
    age: "12",
    image: top7.url,
    poster: top7.url,
    description: "Autobots e Decepticons travam uma batalha devastadora pelo futuro de seu planeta nesta saga de animação.",
    cast: "Megan, Mateus Kraken",
    genres: ["Animação", "Ficção científica", "Ação"],
    moods: ["Épico", "Empolgante"],
    language: "Inglês",
  },
];

export const catalog = [...movies, ...series, ...extraTopTitles];

export const exclusiveIds = ["rauls-do-hot"];
export const exclusives = exclusiveIds
  .map((id) => catalog.find((item) => item.id === id)!)
  .filter(Boolean);
export const soloOnHotflix = [...series, ...movies.filter((item) => item.id === "jogos-mortais")]
  .sort((a, b) => b.match - a.match)
  .slice(0, 8);
export const topTenIds = [
  "luis-miguel",
  "lucifer",
  "haunted-america-latina",
  "quem-matou-sara",
];
export const topTen = topTenIds.map((id) => catalog.find((item) => item.id === id)!).filter(Boolean);
export const lockedTopTenCount = 4;

export function getTitle(id: string) {
  return catalog.find((item) => item.id === id || getTitleSlug(item.id) === id);
}

export function getTitleSlug(id: string) {
  if (id === "better-call-saul") return "better-call-megan";
  if (id === "breaking-bad") return "breaking-hot";
  if (id === "jogos-vorazes") return "hot-vorazes";
  if (id === "the-walking-dead") return "the-walking-hot";
  if (id === "django-livre") return "djob-livre";
  if (id === "tropa-de-elite") return "tropa-do-hot";
  if (id === "truque-de-mestre") return "hot-de-mestre";
  if (id === "jogos-mortais") return "hot-mortais";
  return id === "lucifer" ? "megan" : id;
}

export function searchCatalog(query: string) {
  const normalized = query.trim().toLocaleLowerCase("pt-BR");
  if (!normalized) return catalog;
  return catalog.filter((item) =>
    [item.title, ...item.genres, item.cast].some((value) =>
      value.toLocaleLowerCase("pt-BR").includes(normalized),
    ),
  );
}
