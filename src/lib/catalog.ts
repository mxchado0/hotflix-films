import circuloDeFogo from "@/assets/catalog/filme-circulo-de-fogo.webp.asset.json";
import crepusculo from "@/assets/catalog/filme-crepusculo.webp.asset.json";
import djangoLivre from "@/assets/catalog/filme-django-livre.webp.asset.json";
import genteGrande from "@/assets/catalog/filme-gente-grande.webp.asset.json";
import jogosVorazes from "@/assets/catalog/filme-jogos-vorazes.webp.asset.json";
import osSuspeitos from "@/assets/catalog/filme-os-suspeitos.webp.asset.json";
import superbad from "@/assets/catalog/filme-superbad.webp.asset.json";
import tropaDeElite from "@/assets/catalog/filme-tropa-de-elite.webp.asset.json";
import truqueDeMestre from "@/assets/catalog/filme-truque-de-mestre.webp.asset.json";
import betterCallSaul from "@/assets/catalog/serie-better-call-saul.webp.asset.json";
import breakingBad from "@/assets/catalog/serie-breaking-bad.webp.asset.json";
import lucifer from "@/assets/catalog/serie-lucifer.webp.asset.json";
import mestreDoAr from "@/assets/catalog/serie-o-ultimo-mestre-do-ar.webp.asset.json";
import walkingDead from "@/assets/catalog/serie-the-walking-dead.webp.asset.json";
import voce from "@/assets/catalog/serie-voce.webp.asset.json";
import meganCover from "@/assets/catalog/megan-o-comeco-cover.png.asset.json";
import top1 from "@/assets/catalog/top-one-portrait.png.asset.json";
import top2 from "@/assets/catalog/top-two-portrait.png.asset.json";
import top3 from "@/assets/catalog/top-three-portrait.png.asset.json";
import top4 from "@/assets/catalog/top-four-portrait.png.asset.json";
import top5 from "@/assets/catalog/top-5.webp.asset.json";
import top6 from "@/assets/catalog/top-6.webp.asset.json";
import top7 from "@/assets/catalog/top-7.webp.asset.json";
import top8 from "@/assets/catalog/top-8.webp.asset.json";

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
    id: "circulo-de-fogo",
    title: "Círculo de Fogo: A Revolta",
    type: "filme",
    year: 2018,
    duration: "1h44m",
    match: 83,
    age: "12",
    image: circuloDeFogo.url,
    description: "Jake, filho de Stacker Pentecost, se une a um velho amigo piloto e a uma jovem operadora de Jaeger para salvar a humanidade de uma nova ameaça Kaiju.",
    cast: "John Boyega, Scott Eastwood, Charlie Day",
    genres: ["Ficção científica", "Ação", "Aventura"],
    moods: ["Adrenalina pura"],
    language: "Inglês",
  },
  {
    id: "os-suspeitos",
    title: "Os Suspeitos",
    type: "filme",
    year: 2013,
    duration: "2h33m",
    match: 81,
    age: "16",
    image: osSuspeitos.url,
    description: "Depois que sua filha de seis anos e uma amiga são sequestradas, um carpinteiro de Boston decide fazer justiça com as próprias mãos.",
    cast: "Hugh Jackman, Jake Gyllenhaal, Viola Davis",
    genres: ["Drama", "Suspense", "Mistério"],
    moods: ["Sinistro", "Psicológico", "Suspense no ar"],
    language: "Inglês",
  },
  {
    id: "truque-de-mestre",
    title: "Truque de Mestre",
    type: "filme",
    year: 2013,
    duration: "1h55m",
    match: 57,
    age: "12",
    image: truqueDeMestre.url,
    description: "Um grupo de ilusionistas se especializa em roubar bancos e dar o dinheiro ao público enquanto despista agentes do FBI.",
    cast: "Jesse Eisenberg, Mark Ruffalo, Woody Harrelson",
    genres: ["Suspense", "Mistério", "Policial"],
    moods: ["Suspense no ar", "Empolgante"],
    language: "Inglês",
  },
  {
    id: "jogos-vorazes",
    title: "Jogos Vorazes",
    type: "filme",
    year: 2012,
    duration: "2h22m",
    match: 78,
    age: "14",
    image: jogosVorazes.url,
    description: "Em um futuro governado por um regime totalitário, Katniss e Peeta representam seu distrito em uma competição televisionada de sobrevivência.",
    cast: "Jennifer Lawrence, Josh Hutcherson, Liam Hemsworth",
    genres: ["Ficção científica", "Drama", "Baseado em livros"],
    moods: ["Emoções contraditórias"],
    language: "Inglês",
  },
  {
    id: "django-livre",
    title: "Django Livre",
    type: "filme",
    year: 2012,
    duration: "2h45m",
    match: 83,
    age: "16",
    image: djangoLivre.url,
    description: "Acompanhado por um caçador de recompensas, Django viaja pelos EUA para salvar sua esposa de um cruel fazendeiro.",
    cast: "Jamie Foxx, Leonardo DiCaprio, Christoph Waltz",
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
    description: "Na nova escola, Bella Swan conhece Edward, um rapaz misterioso que na verdade é um vampiro de 108 anos.",
    cast: "Kristen Stewart, Robert Pattinson, Billy Burke",
    genres: ["Drama", "Romance", "Baseado em livros"],
    moods: ["Sinistro", "Romântico", "Suspense no ar"],
    language: "Inglês",
  },
  {
    id: "tropa-de-elite",
    title: "Tropa de Elite",
    type: "filme",
    year: 2007,
    duration: "1h55m",
    match: 83,
    age: "16",
    image: tropaDeElite.url,
    description: "Um capitão de polícia do Rio de Janeiro precisa encontrar um sucessor para liderar uma perigosa missão antes de se aposentar.",
    cast: "Wagner Moura, André Ramiro, Caio Junqueira",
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
    cast: "Jonah Hill, Michael Cera, Christopher Mintz-Plasse",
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
    cast: "Adam Sandler, Kevin James, Chris Rock",
    genres: ["Comédia"],
    moods: ["Alto astral", "Trapalhadas"],
    language: "Inglês",
  },
  {
    id: "jogos-mortais",
    title: "Megan O Começo",
    type: "filme",
    year: 0,
    duration: "Duração não informada",
    match: 91,
    age: "18",
    image: meganCover.url,
    description: "Acompanhe uma jornada de um ex-CLT que largou tudo para viver do digital, depois de tentar todos os caminhos descobriu o nicho hot e hoje fatura 1K por dia com modelos de IA.",
    cast: "Não informado",
    genres: [],
    moods: [],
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
    description: "Antes de se transformar no infame Saul Goodman, o advogado de Breaking Bad era mais inocente, mas não era santo.",
    cast: "Bob Odenkirk, Jonathan Banks, Rhea Seehorn",
    genres: ["Drama", "Suspense"],
    moods: ["Excêntrico", "Realista"],
    language: "Inglês",
  },
  {
    id: "breaking-bad",
    title: "Breaking Bad",
    type: "serie",
    year: 2013,
    duration: "5 temporadas",
    match: 94,
    age: "16",
    image: breakingBad.url,
    description: "Ao saber que tem câncer, um professor passa a fabricar metanfetamina pelo futuro da família, mudando o destino de todos.",
    cast: "Bryan Cranston, Aaron Paul, Anna Gunn",
    genres: ["Drama", "Suspense"],
    moods: ["Violento", "Realista", "Sombrio"],
    language: "Inglês",
  },
  {
    id: "lucifer",
    title: "Ela é tão real que quase..",
    type: "serie",
    year: 2021,
    duration: "6 temporadas",
    match: 90,
    age: "14",
    image: lucifer.url,
    poster: top2.url,
    description: "É tão facil fazer dinheiro com HOT que parece até mentira!",
    cast: "Tom Ellis, Lauren German, Kevin Alejandro",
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
    cast: "Gordon Cormier, Kiawentiio, Ian Ousley",
    genres: ["Família", "Épico", "Ação e aventura"],
    moods: ["Engenhoso"],
    language: "Inglês",
  },
  {
    id: "the-walking-dead",
    title: "The Walking Dead",
    type: "serie",
    year: 2022,
    duration: "11 temporadas",
    match: 89,
    age: "16",
    image: walkingDead.url,
    description: "Zumbis dominam o mundo dos vivos, e os sobreviventes unem forças para manter viva a raça humana.",
    cast: "Andrew Lincoln, Steven Yeun, Norman Reedus",
    genres: ["Drama", "Terror", "Baseada em HQ"],
    moods: ["Psicológico", "Sombrio"],
    language: "Inglês",
  },
  {
    id: "voce",
    title: "Você",
    type: "serie",
    year: 2023,
    duration: "4 temporadas",
    match: 85,
    age: "18",
    image: voce.url,
    description: "Obsessivo e perigosamente charmoso, ele vai ao extremo para entrar na vida de quem o fascina.",
    cast: "Penn Badgley, Victoria Pedretti, Elizabeth Lail",
    genres: ["Drama", "Baseada em livros", "Suspense"],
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
    cast: "Diego Boneta, Óscar Jaenada, Camila Sodi",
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
    cast: "Elenco variado",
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
    cast: "Manolo Cardona, Carolina Miranda, Ginés García Millán",
    genres: ["Drama", "Policial", "Suspense"],
    moods: ["Tenso", "Misterioso"],
    language: "Espanhol",
  },
  {
    id: "cobra-kai",
    title: "Cobra Kai",
    type: "serie",
    year: 2022,
    duration: "6 temporadas",
    match: 97,
    age: "14",
    image: top5.url,
    poster: top5.url,
    description: "Décadas após o torneio que mudou suas vidas, Johnny e Daniel reacendem sua rivalidade dentro e fora do dojô.",
    cast: "Ralph Macchio, William Zabka, Xolo Maridueña",
    genres: ["Ação", "Drama", "Comédia"],
    moods: ["Empolgante", "Nostálgico"],
    language: "Inglês",
  },
  {
    id: "elite",
    title: "Elite",
    type: "serie",
    year: 2024,
    duration: "8 temporadas",
    match: 89,
    age: "16",
    image: top6.url,
    poster: top6.url,
    description: "Na escola particular mais exclusiva da Espanha, o confronto entre alunos ricos e bolsistas leva a conflitos, paixões e crimes.",
    cast: "Itzan Escamilla, Miguel Bernardeau, Arón Piper",
    genres: ["Drama", "Teen", "Suspense"],
    moods: ["Tenso", "Escandaloso"],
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
    cast: "Jake Foushee, Jason Marnocha, Joe Zieja",
    genres: ["Animação", "Ficção científica", "Ação"],
    moods: ["Épico", "Empolgante"],
    language: "Inglês",
  },
  {
    id: "the-umbrella-academy",
    title: "The Umbrella Academy",
    type: "serie",
    year: 2024,
    duration: "4 temporadas",
    match: 95,
    age: "16",
    image: top8.url,
    poster: top8.url,
    description: "Irmãos adotivos com poderes extraordinários se reencontram para desvendar a morte do pai e impedir sucessivos apocalipses.",
    cast: "Elliot Page, Tom Hopper, David Castañeda",
    genres: ["Ficção científica", "Ação", "Baseada em HQ"],
    moods: ["Excêntrico", "Empolgante"],
    language: "Inglês",
  },
];

export const catalog = [...movies, ...series, ...extraTopTitles];
export const topTenIds = [
  "luis-miguel",
  "lucifer",
  "haunted-america-latina",
  "quem-matou-sara",
  "cobra-kai",
  "elite",
  "transformers-war-for-cybertron",
  "the-umbrella-academy",
];
export const topTen = topTenIds.map((id) => catalog.find((item) => item.id === id)!).filter(Boolean);

export function getTitle(id: string) {
  return catalog.find((item) => item.id === id);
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
