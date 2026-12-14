import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/hotflix/Navbar";
import { CatalogGrid } from "@/components/hotflix/CatalogGrid";
import { exclusives } from "@/lib/catalog";

export const Route = createFileRoute("/exclusivos")({
  head: () => ({
    meta: [
      { title: "HOTFLIX — Exclusivos HOTFLIX" },
      { name: "description", content: "Títulos exclusivos do HOTFLIX, feitos para quem assiste aqui." },
      { property: "og:title", content: "HOTFLIX — Exclusivos HOTFLIX" },
      { property: "og:description", content: "Os títulos que só existem no HOTFLIX." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ExclusivesPage,
});

function ExclusivesPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <div className="mx-auto max-w-[1600px] px-4 pb-8 pt-28 md:px-12">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-primary">Só aqui</p>
            <h1 className="text-4xl font-bold md:text-5xl">Exclusivos HOTFLIX</h1>
          </div>
          <span className="text-sm text-muted-foreground">{exclusives.length} títulos</span>
        </div>
        <CatalogGrid items={exclusives} />
      </div>
    </main>
  );
}
