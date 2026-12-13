import { createFileRoute, Link } from "@tanstack/react-router";
import { Info, Play, RotateCcw } from "lucide-react";
import { useCallback, useState } from "react";
import { MeganPlayer } from "@/components/hotflix/MeganPlayer";
import { useMeganPlayback } from "@/hooks/use-megan-playback";
import { OpeningIntro } from "@/components/hotflix/OpeningIntro";
import { useOpeningVisit } from "@/hooks/use-opening-visit";
import meganLogo from "@/assets/catalog/megan-logo.png.asset.json";
import meganBackground from "@/assets/catalog/megan-background-short.mp4.asset.json";
import meganPoster from "@/assets/catalog/megan-background-short-poster.jpg.asset.json";
import { Navbar } from "@/components/hotflix/Navbar";
import { TitleRow } from "@/components/hotflix/TitleRow";
import { TopTenRow } from "@/components/hotflix/TopTenRow";
import { movies, series } from "@/lib/catalog";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HOTFLIX — Início" },
      { name: "description", content: "Assista a filmes e séries, descubra os títulos mais populares e monte sua lista." },
      { property: "og:title", content: "HOTFLIX — Início" },
      { property: "og:description", content: "Explore filmes, séries e os títulos que estão bombando." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  const { entered, markEntered } = useOpeningVisit();
  const [showIntro, setShowIntro] = useState(!entered);
  const [introCovered, setIntroCovered] = useState(!entered);
  const [introKey, setIntroKey] = useState(0);
  const { playing, containerRef, openPlayer, closePlayer } = useMeganPlayback();

  const revealSite = useCallback(() => {
    markEntered();
    setIntroCovered(false);
  }, [markEntered]);


  function replayIntro() {
    window.scrollTo({ top: 0, behavior: "instant" });
    setShowIntro(true);
    setIntroCovered(true);
    setIntroKey((key) => key + 1);
  }

  return (
    <main className={`site-content min-h-screen bg-background text-foreground ${introCovered ? "site-content--covered" : "site-content--revealed"}`}>
      {showIntro && <OpeningIntro key={introKey} onReveal={revealSite} />}

      <Navbar />

      <div className="home-content">
        <section className="relative flex min-h-[78vh] items-center overflow-hidden" aria-label="Destaque: Megan O Começo">
          <video className="home-hero-media absolute inset-0 size-full object-cover" autoPlay loop muted playsInline poster={meganPoster.url} aria-hidden="true" data-testid="background-video">
            <source src={meganBackground.url} type="video/mp4" />
          </video>
          <div className="hero-gradient absolute inset-0" />
          <div className="hero-copy relative z-10 w-full max-w-2xl px-4 pb-32 pt-32 md:px-12 md:pb-24">
            <img src={meganLogo.url} alt="Megan O Começo" className="mb-4 max-h-52 w-auto max-w-[75vw] object-contain object-left" />
            <p className="mb-4 text-xl font-semibold uppercase tracking-widest md:text-2xl">O Começo</p>
            <p className="max-w-xl text-base font-medium leading-relaxed text-foreground [text-shadow:0_2px_8px_var(--background)] md:text-xl">
              Acompanhe uma jornada de um ex-CLT que largou tudo para viver do digital, depois de tentar todos os caminhos descobriu o nicho hot e hoje fatura 1K por dia com modelos de IA.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button onClick={openPlayer} className="inline-flex items-center gap-3 rounded-sm bg-foreground px-6 py-3 text-base font-bold text-background transition-colors hover:bg-muted-foreground md:px-8 md:text-lg">
                <Play className="fill-current" size={24} /> Assistir
              </button>
              <Link to="/titulo/$id" params={{ id: "jogos-mortais" }} className="inline-flex items-center gap-3 rounded-sm bg-secondary/80 px-6 py-3 text-base font-bold text-secondary-foreground backdrop-blur-sm transition-colors hover:bg-secondary md:px-8 md:text-lg">
                <Info size={25} /> Mais informações
              </Link>
            </div>
          </div>
          <div className="absolute bottom-32 right-0 z-10 hidden items-center gap-4 md:flex">
            <button onClick={replayIntro} className="rounded-full border border-muted-foreground p-2 text-muted-foreground transition-colors hover:text-foreground" aria-label="Ver abertura novamente"><RotateCcw size={19} /></button>
            <span className="border-l-2 border-foreground bg-secondary/60 py-1 pl-3 pr-10 text-sm">18</span>
          </div>
        </section>

        <div className="relative z-20 -mt-16 md:-mt-24">
          <TopTenRow />
          <TitleRow title="Filmes lançados recentemente" items={movies.filter((item) => item.id !== "jogos-mortais").slice(0, 10)} />
          <TitleRow title="Séries lançadas recentemente" items={series.slice(0, 10)} />
          <TitleRow title="Só na HOTFLIX" items={[...series].sort((a, b) => b.match - a.match).slice(0, 8)} />
        </div>
      </div>

      {playing && <MeganPlayer onClose={closePlayer} containerRef={containerRef} />}
    </main>
  );
}
