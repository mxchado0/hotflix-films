import { Link } from "@tanstack/react-router";
import { Check, Plus } from "lucide-react";
import { toast } from "sonner";
import { getTitleSlug, type CatalogTitle } from "@/lib/catalog";
import { useMyList } from "@/hooks/use-my-list";

export function TitleCard({ item, showMeta = false }: { item: CatalogTitle; showMeta?: boolean }) {
  const { has, toggle } = useMyList();
  const saved = has(item.id);

  return (
    <article className="motion-card group relative w-full shrink-0">
      <Link to="/titulo/$id" params={{ id: getTitleSlug(item.id) }} className="motion-card-surface block overflow-hidden rounded-sm bg-card focus:outline-none focus:ring-2 focus:ring-ring">
        <div className="relative aspect-video overflow-hidden">
          <img src={item.image} alt={`Capa de ${item.title}`} loading="lazy" className={`motion-card-image size-full object-cover ${item.id === "jogos-mortais" ? "brightness-75" : ""}`} />
          <div className="motion-card-gradient card-gradient absolute inset-0 opacity-70 group-hover:opacity-100" />
          <div className="motion-card-info absolute inset-x-0 bottom-0 p-2 opacity-100 group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:hover)]:opacity-0 sm:p-3">
            <p className="line-clamp-2 text-sm font-semibold text-foreground">{item.title}</p>
            <p className="mt-1 text-[11px] text-muted-foreground">{item.year > 0 ? `${item.year} · ` : ""}{item.duration}</p>
          </div>
        </div>
      </Link>
      <button
        onClick={() => {
          const added = toggle(item.id);
          toast.success(added ? `${item.title} foi adicionado à Minha lista` : `${item.title} foi removido da Minha lista`);
        }}
        className="motion-card-action absolute right-2 top-2 rounded-full border border-foreground/60 bg-background/75 p-1.5 text-foreground opacity-100 backdrop-blur-sm hover:bg-background focus:opacity-100 group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:hover)]:opacity-0"
        aria-label={saved ? `Remover ${item.title} da Minha lista` : `Adicionar ${item.title} à Minha lista`}
      >
        {saved ? <Check size={15} /> : <Plus size={15} />}
      </button>
      {showMeta && (
        <div className="px-1 pt-3">
          <h2 className="line-clamp-2 min-h-10 text-sm font-medium text-foreground">{item.title}</h2>
          <p className="mt-1 text-xs text-muted-foreground">{item.year > 0 ? `${item.year} · ` : ""}{item.duration}</p>
        </div>
      )}
    </article>
  );
}
