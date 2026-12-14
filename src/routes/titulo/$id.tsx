import { createFileRoute, Link, notFound, redirect, useLocation } from "@tanstack/react-router";
import { ArrowLeft, Check, Play, Plus } from "lucide-react";
import { toast } from "sonner";
import { useMeganPlayback } from "@/hooks/use-megan-playback";
import { MeganPlayer } from "@/components/hotflix/MeganPlayer";
import { TitlePreview } from "@/components/hotflix/TitlePreview";
import { Navbar } from "@/components/hotflix/Navbar";
import { TitleRow } from "@/components/hotflix/TitleRow";
import { catalog, getTitle, getTitleSlug } from "@/lib/catalog";
import { useMyList } from "@/hooks/use-my-list";
import luisMiguelCover from "@/assets/catalog/modelo-hot-details-couple.png.asset.json";
import meganCover from "@/assets/catalog/megan-details-final.png.asset.json";
import hauntedCover from "@/assets/catalog/haunted-details-money.png.asset.json";
import saraCover from "@/assets/catalog/sara-details-trio.png.asset.json";
import meganPreview from "@/assets/catalog/megan-preview.mp4.asset.json";
import betterCallPreview from "@/assets/catalog/better-call-megan-preview.mp4.asset.json";
import breakingHotPreview from "@/assets/catalog/breaking-hot-preview.mp4.asset.json";
import hotVorazesPreview from "@/assets/catalog/hot-vorazes-preview.mp4.asset.json";
import theWalkingHotPreview from "@/assets/catalog/the-walking-hot-preview.mp4.asset.json";
import crepusculoPreview from "@/assets/catalog/crepusculo-preview.mp4.asset.json";
import djobLivrePreview from "@/assets/catalog/djob-livre-preview.mp4.asset.json";
import tropaDoHotPreview from "@/assets/catalog/tropa-do-hot-preview.mp4.asset.json";
import hotDeMestrePreview from "@/assets/catalog/hot-de-mestre-preview.mp4.asset.json";
import hotMortaisPreview from "@/assets/catalog/hot-mortais-preview.mp4.asset.json";
import osSusPeitosPreview from "@/assets/catalog/os-sus-peitos-preview.mp4.asset.json";
import raulsDoHotCover from "@/assets/catalog/rauls-do-hot-details-cover.png.asset.json";

const titlePreviews: Record<string, string> = {
  "lucifer": meganPreview.url,
  "better-call-saul": betterCallPreview.url,
  "breaking-bad": breakingHotPreview.url,
  "jogos-vorazes": hotVorazesPreview.url,
  "the-walking-dead": theWalkingHotPreview.url,
  "crepusculo": crepusculoPreview.url,
  "django-livre": djobLivrePreview.url,
  "tropa-de-elite": tropaDoHotPreview.url,
  "truque-de-mestre": hotDeMestrePreview.url,
  "jogos-mortais": hotMortaisPreview.url,
  "os-suspeitos": osSusPeitosPreview.url,
};

const detailsCovers: Record<string, string> = {
  "luis-miguel": luisMiguelCover.url,
  "lucifer": meganCover.url,
  "haunted-america-latina": hauntedCover.url,
  "quem-matou-sara": saraCover.url,
  "rauls-do-hot": raulsDoHotCover.url,
};

export const Route = createFileRoute("/titulo/$id")({
  loader: ({ params }) => {
    const canonicalId = getTitleSlug(params.id);
    if (params.id !== canonicalId) throw redirect({ to: "/titulo/$id", params: { id: canonicalId }, statusCode: 301 });
    if (!getTitle(params.id)) throw notFound();
  },
  head: ({ params }) => {
    const item = getTitle(params.id);
    const title = item ? `HOTFLIX — ${item.title}` : "HOTFLIX — Título";
    const description = item?.description ?? "Detalhes do título no catálogo HOTFLIX.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "video.movie" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: TitleDetailsPage,
});

function TitleDetailsPage() {
  const { id } = Route.useParams();
  const pathname = useLocation({ select: (location) => location.pathname });
  const { playing, containerRef, openPlayer, closePlayer } = useMeganPlayback();
  const item = getTitle(id)!;
  const { has, toggle } = useMyList();
  const saved = has(item.id);
  const related = catalog.filter((candidate) => candidate.type === item.type && candidate.id !== item.id).slice(0, 10);
  const preview = titlePreviews[item.id];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <section className="relative flex min-h-[88vh] items-end overflow-hidden">
        <img src={detailsCovers[item.id] ?? item.image} alt={`Cena de ${item.title}`} fetchPriority="high" width={1365} height={768} className="absolute inset-0 size-full object-cover" />
        {preview && <TitlePreview key={item.id} active={pathname === `/titulo/${getTitleSlug(item.id)}`} src={preview} poster={detailsCovers[item.id] ?? item.image} title={item.title} />}
        <div className="details-gradient pointer-events-none absolute inset-0" />
        <div className="relative z-10 w-full max-w-4xl px-4 pb-24 pt-36 md:px-12">
          <Link to={item.type === "filme" ? "/filmes" : "/series"} className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft size={17} /> Voltar ao catálogo</Link>
          <h1 className="max-w-3xl text-4xl font-black leading-tight [text-shadow:0_3px_12px_var(--background)] md:text-6xl">{item.title}</h1>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm md:text-base">
            <span className="font-semibold text-success">{item.match}% relevante</span>
            {item.year > 0 && <span>{item.year}</span>}<span>{item.duration}</span><span className="border border-muted-foreground px-1.5 text-xs">HD</span><span className="border border-muted-foreground px-2 py-0.5">{item.age}</span>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <button onClick={() => item.id === "jogos-mortais" ? openPlayer() : toast.info("O vídeo deste título não está incluído neste catálogo de demonstração.")} className="inline-flex items-center gap-2 rounded-sm bg-foreground px-7 py-3 font-bold text-background hover:bg-muted-foreground"><Play className="fill-current" size={21} /> Assistir</button>
            <button onClick={() => { const added = toggle(item.id); toast.success(added ? "Adicionado à Minha lista" : "Removido da Minha lista"); }} className="inline-flex items-center gap-2 rounded-sm bg-secondary/85 px-6 py-3 font-semibold text-secondary-foreground hover:bg-secondary">{saved ? <Check size={21} /> : <Plus size={21} />} {saved ? "Na minha lista" : "Minha lista"}</button>
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-[1400px] gap-10 px-4 pb-16 pt-20 md:grid-cols-[1.7fr_1fr] md:px-12">
        <div>
          <h2 className="mb-3 text-xl font-semibold">Sobre {item.title}</h2>
          <p className="text-lg leading-relaxed text-foreground">{item.description}</p>
          <p className="mt-5 text-sm text-muted-foreground"><span className="text-foreground">Idioma original:</span> {item.language}</p>
        </div>
        <div className="space-y-4 text-sm leading-relaxed">
          <p><span className="text-muted-foreground">Elenco:</span> {item.cast}</p>
          {item.genres.length > 0 && <p><span className="text-muted-foreground">Gêneros:</span> {item.genres.join(", ")}</p>}
          {item.moods.length > 0 && <p><span className="text-muted-foreground">Cenas e momentos:</span> {item.moods.join(", ")}</p>}
          <p><span className="text-muted-foreground">Classificação etária:</span> {item.age} anos</p>
        </div>
      </section>
      <TitleRow title="Títulos semelhantes" items={related} />
      {playing && <MeganPlayer onClose={closePlayer} containerRef={containerRef} />}
    </main>
  );
}
