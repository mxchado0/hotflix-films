import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Navbar } from "@/components/hotflix/Navbar";
import { Footer } from "@/components/hotflix/Footer";
import { CatalogGrid } from "@/components/hotflix/CatalogGrid";
import { searchCatalog } from "@/lib/catalog";

export const Route = createFileRoute("/busca")({
  validateSearch: (search: Record<string, unknown>) => ({ q: typeof search["q"] === "string" ? search["q"] : "" }),
  head: () => ({
    meta: [
      { title: "HOTFLIX — Busca" },
      { name: "description", content: "Busque filmes, séries, gêneros e artistas no catálogo." },
      { property: "og:title", content: "HOTFLIX — Busca" },
      { property: "og:description", content: "Encontre filmes e séries no catálogo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SearchPage,
});

function SearchPage() {
  const { q } = Route.useSearch();
  const navigate = useNavigate();
  const [query, setQuery] = useState(q);
  const results = searchCatalog(q);
  function submit(event: FormEvent) {
    event.preventDefault();
    void navigate({ to: "/busca", search: { q: query.trim() } });
  }
  return (
    <main className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <div className="mx-auto w-full max-w-[1600px] flex-1 px-4 pb-8 pt-28 md:px-12">
        <h1 className="mb-6 text-3xl font-bold md:text-4xl">{q ? `Resultados para “${q}”` : "Buscar no catálogo"}</h1>
        <form onSubmit={submit} className="mb-10 flex max-w-2xl items-center border border-input bg-card px-4 focus-within:ring-2 focus-within:ring-ring">
          <Search className="text-muted-foreground" size={21} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Digite um título, gênero ou artista" className="min-w-0 flex-1 bg-transparent px-3 py-4 text-foreground outline-none placeholder:text-muted-foreground" aria-label="Termo da busca" />
          <button className="font-semibold text-foreground">Buscar</button>
        </form>
        {results.length ? <CatalogGrid items={results} /> : (
          <div className="py-16 text-center"><p className="text-xl">Nenhum título encontrado.</p><p className="mt-2 text-muted-foreground">Tente outro nome ou explore um gênero diferente.</p></div>
        )}
      </div>
      <Footer />
    </main>
  );
}
