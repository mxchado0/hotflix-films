import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/hotflix/Navbar";
import { Footer } from "@/components/hotflix/Footer";
import { CatalogGrid } from "@/components/hotflix/CatalogGrid";
import { movies } from "@/lib/catalog";

export const Route = createFileRoute("/filmes")({
  head: () => ({
    meta: [
      { title: "HOTFLIX — Filmes" },
      { name: "description", content: "Explore o catálogo de filmes de ação, comédia, drama, suspense e ficção científica." },
      { property: "og:title", content: "HOTFLIX — Filmes" },
      { property: "og:description", content: "Encontre seu próximo filme no catálogo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MoviesPage,
});

function MoviesPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <div className="mx-auto max-w-[1600px] px-4 pb-8 pt-28 md:px-12">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-primary">Catálogo</p>
            <h1 className="text-4xl font-bold md:text-5xl">Filmes</h1>
          </div>
          <span className="text-sm text-muted-foreground">{movies.length} títulos</span>
        </div>
        <CatalogGrid items={movies} />
      </div>
      <Footer />
    </main>
  );
}
