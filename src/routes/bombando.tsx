import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/hotflix/Navbar";
import { Footer } from "@/components/hotflix/Footer";
import { TopTenRow } from "@/components/hotflix/TopTenRow";
import { CatalogGrid } from "@/components/hotflix/CatalogGrid";
import { catalog } from "@/lib/catalog";

export const Route = createFileRoute("/bombando")({
  head: () => ({
    meta: [
      { title: "HOTFLIX — Bombando" },
      { name: "description", content: "Veja os títulos mais populares e o Top 10 de hoje no Brasil." },
      { property: "og:title", content: "HOTFLIX — Bombando" },
      { property: "og:description", content: "Os filmes e séries mais populares do momento." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TrendingPage,
});

function TrendingPage() {
  const popular = [...catalog].sort((a, b) => b.match - a.match).slice(0, 10);
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <div className="pt-28">
        <div className="mb-5 px-4 md:px-12">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-primary">Em alta</p>
          <h1 className="text-4xl font-bold md:text-5xl">Bombando</h1>
        </div>
        <TopTenRow />
        <section className="mx-auto max-w-[1600px] px-4 pt-8 md:px-12">
          <h2 className="mb-6 text-2xl font-semibold">Mais relevantes para você</h2>
          <CatalogGrid items={popular} />
        </section>
      </div>
      <Footer />
    </main>
  );
}
