import type { CatalogTitle } from "@/lib/catalog";
import { Reveal } from "./Reveal";
import { TitleCard } from "./TitleCard";

export function CatalogGrid({ items }: { items: CatalogTitle[] }) {
  return (
    <Reveal>
      <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {items.map((item) => <TitleCard key={item.id} item={item} showMeta />)}
      </div>
    </Reveal>
  );
}
