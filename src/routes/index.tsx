import { createFileRoute, Link } from "@tanstack/react-router";
import { Info, Play, RotateCcw, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import markup from "@/intro/markup.html?raw";
import "@/intro/intro.css";
import meganLogo from "@/assets/catalog/megan-logo.png.asset.json";
import meganBackground from "@/assets/catalog/megan-background-short.mp4.asset.json";
import meganPoster from "@/assets/catalog/megan-background-short-poster.jpg.asset.json";
import sawHero from "@/assets/catalog/jogos-mortais.webp.asset.json";
import sawVideo from "@/assets/catalog/jogos-mortais-cena.mp4.asset.json";
import { Navbar } from "@/components/hotflix/Navbar";
import { Footer } from "@/components/hotflix/Footer";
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

type IntroPhase = "visible" | "leaving" | "done";

function Index() {
  const [introPhase, setIntroPhase] = useState<IntroPhase>("visible");
  const [introKey, setIntroKey] = useState(0);
  const [playing, setPlaying] = useState(false);

  const dismissIntro = useCallback(() => {
    setIntroPhase((phase) => phase === "visible" ? "leaving" : phase);
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setIntroPhase("done");
      return;
    }

    setIntroPhase("visible");
    const timer = window.setTimeout(dismissIntro, 5000);
    return () => window.clearTimeout(timer);
  }, [dismissIntro, introKey]);

  useEffect(() => {
    document.body.style.overflow = introPhase === "done" ? "" : "hidden";
    const exitTimer = introPhase === "leaving"
      ? window.setTimeout(() => setIntroPhase("done"), 900)
      : undefined;

    return () => {
      if (exitTimer !== undefined) window.clearTimeout(exitTimer);
      document.body.style.overflow = "";
    };
  }, [introPhase]);

  useEffect(() => {
    if (!playing) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPlaying(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [playing]);

  function replayIntro() {
    window.scrollTo({ top: 0, behavior: "instant" });
    setIntroKey((key) => key + 1);
  }

  return (
    <main className={`site-content min-h-screen bg-background text-foreground ${introPhase === "visible" ? "site-content--covered" : "site-content--revealed"}`}>
      {introPhase !== "done" && (
        <div
          className={`intro-overlay hf-intro-root fixed inset-0 z-50 ${introPhase === "leaving" ? "is-leaving" : ""}`}
          onClick={dismissIntro}
          aria-hidden={introPhase === "leaving"}
        >
          <div key={introKey} className="size-full" dangerouslySetInnerHTML={{ __html: markup }} />
          <button
            onClick={(event) => { event.stopPropagation(); dismissIntro(); }}
            className="intro-skip absolute bottom-8 right-8 rounded-sm border border-muted-foreground px-4 py-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
          >
            Pular abertura
          </button>
        </div>
      )}

      <Navbar />

      <div className="home-content">
        <section className="relative flex min-h-[78vh] items-center overflow-hidden" aria-label="Destaque: MEGAN">
          <video className="home-hero-media absolute inset-0 size-full object-cover" autoPlay loop muted playsInline poster={meganPoster.url} aria-hidden="true" data-testid="background-video">
            <source src={meganBackground.url} type="video/mp4" />
          </video>
          <div className="hero-gradient absolute inset-0" />
          <div className="hero-copy relative z-10 w-full max-w-2xl px-4 pb-24 pt-32 md:px-12">
            <img src={meganLogo.url} alt="MEGAN" className="mb-4 max-h-52 w-auto max-w-[75vw] object-contain object-left" />
            <p className="max-w-xl text-base font-medium leading-relaxed text-foreground [text-shadow:0_2px_8px_var(--background)] md:text-xl">
              Acompanhe uma jornada de um ex-CLT que largou tudo para viver do digital, depois de tentar todos os caminhos descobriu o nicho hot e hoje fatura 1K por dia com modelos de IA.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button onClick={() => setPlaying(true)} className="inline-flex items-center gap-3 rounded-sm bg-foreground px-6 py-3 text-base font-bold text-background transition-colors hover:bg-muted-foreground md:px-8 md:text-lg">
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

        <div className="relative z-20 -mt-24">
          <TopTenRow />
          <TitleRow title="Filmes lançados recentemente" items={movies.filter((item) => item.id !== "jogos-mortais").slice(0, 10)} />
          <TitleRow title="Séries lançadas recentemente" items={series.slice(0, 10)} />
          <TitleRow title="Só na HOTFLIX" items={[...series].sort((a, b) => b.match - a.match).slice(0, 8)} />
        </div>
        <Footer onReplayIntro={replayIntro} />
      </div>

      {playing && (
        <div className="motion-modal fixed inset-0 z-50 flex items-center justify-center bg-background/95 p-4 backdrop-blur-xl" role="dialog" aria-modal="true" aria-label="Reproduzindo Jogos Mortais">
          <button onClick={() => setPlaying(false)} className="absolute right-5 top-5 z-10 rounded-full bg-secondary p-2 text-secondary-foreground" aria-label="Fechar vídeo"><X size={28} /></button>
          <video className="motion-modal-panel max-h-[85vh] w-full max-w-6xl bg-background" controls autoPlay playsInline poster={sawHero.url}>
            <source src={sawVideo.url} type="video/mp4" />
            Seu navegador não suporta vídeo HTML5.
          </video>
        </div>
      )}
    </main>
  );
}
