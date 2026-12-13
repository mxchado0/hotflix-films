import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/hotflix/Navbar";
import { Footer } from "@/components/hotflix/Footer";
import { CatalogGrid } from "@/components/hotflix/CatalogGrid";
import { catalog } from "@/lib/catalog";
import { useMyList } from "@/hooks/use-my-list";

export const Route = createFileRoute("/minha-lista")({
  head: () => ({
    meta: [
      { title: "HOTFLIX — Minha lista" },
      { name: "description", content: "Veja os filmes e séries que você salvou para assistir depois." },
      { property: "og:title", content: "HOTFLIX — Minha lista" },
      { property: "og:description", content: "Sua seleção pessoal de filmes e séries." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MyListPage,
});

function MyListPage() {
  const { ids, ready } = useMyList();
  const items = catalog.filter((item) => ids.includes(item.id));
  return (
    <main className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <div className="mx-auto w-full max-w-[1600px] flex-1 px-4 pb-8 pt-28 md:px-12">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-primary">Sua seleção</p>
        <h1 className="mb-8 text-4xl font-bold md:text-5xl">Minha lista</h1>
        {!ready ? <p className="text-muted-foreground">Carregando sua lista…</p> : items.length > 0 ? <CatalogGrid items={items} /> : (
          <div className="flex min-h-[40vh] flex-col items-center justify-center text-center">
            <h2 className="text-2xl font-semibold">Sua lista está vazia</h2>
            <p className="mt-3 max-w-md text-muted-foreground">Adicione filmes e séries pelo botão de adição nas capas para encontrá-los aqui.</p>
            <Link to="/" className="mt-6 rounded-sm bg-foreground px-6 py-3 font-semibold text-background hover:bg-muted-foreground">Explorar catálogo</Link>
          </div>
        )}
      </div>
      <Footer />
    </main>
  );
}
