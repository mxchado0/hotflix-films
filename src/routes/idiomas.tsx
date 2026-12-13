import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "@/components/hotflix/Navbar";
import { Footer } from "@/components/hotflix/Footer";
import { CatalogGrid } from "@/components/hotflix/CatalogGrid";
import { catalog } from "@/lib/catalog";

const languages = ["Todos", "Português", "Inglês", "Espanhol", "Japonês"] as const;

export const Route = createFileRoute("/idiomas")({
  head: () => ({
    meta: [
      { title: "HOTFLIX — Navegar por idiomas" },
      { name: "description", content: "Explore o catálogo de filmes e séries por idioma original." },
      { property: "og:title", content: "HOTFLIX — Navegar por idiomas" },
      { property: "og:description", content: "Encontre produções por idioma original." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LanguagesPage,
});

function LanguagesPage() {
  const [language, setLanguage] = useState<(typeof languages)[number]>("Todos");
  const items = language === "Todos" ? catalog : catalog.filter((item) => item.language === language);
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <div className="mx-auto max-w-[1600px] px-4 pb-8 pt-28 md:px-12">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-primary">Descobrir</p>
        <h1 className="text-4xl font-bold md:text-5xl">Navegar por idiomas</h1>
        <p className="mt-3 text-muted-foreground">Filtre os títulos pelo idioma original.</p>
        <div className="my-8 flex flex-wrap gap-2" role="group" aria-label="Filtrar por idioma">
          {languages.map((item) => <button key={item} onClick={() => setLanguage(item)} aria-pressed={language === item} className={`rounded-full border px-5 py-2 text-sm transition-colors ${language === item ? "border-foreground bg-foreground text-background" : "border-border text-foreground hover:bg-secondary"}`}>{item}</button>)}
        </div>
        <CatalogGrid items={items} />
      </div>
      <Footer />
    </main>
  );
}
