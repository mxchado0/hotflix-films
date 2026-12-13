import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/hotflix/Navbar";
import { Footer } from "@/components/hotflix/Footer";
import { CatalogGrid } from "@/components/hotflix/CatalogGrid";
import { series } from "@/lib/catalog";

export const Route = createFileRoute("/series")({
  head: () => ({
    meta: [
      { title: "HOTFLIX — Séries" },
      { name: "description", content: "Explore séries dramáticas, comédias, animes e produções de suspense." },
      { property: "og:title", content: "HOTFLIX — Séries" },
      { property: "og:description", content: "Descubra sua próxima série favorita." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SeriesPage,
});

function SeriesPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <div className="mx-auto max-w-[1600px] px-4 pb-8 pt-28 md:px-12">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-primary">Catálogo</p>
            <h1 className="text-4xl font-bold md:text-5xl">Séries</h1>
          </div>
          <span className="text-sm text-muted-foreground">{series.length} títulos</span>
        </div>
        <CatalogGrid items={series} />
      </div>
      <Footer />
    </main>
  );
}
