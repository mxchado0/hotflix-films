import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { CatalogTitle } from "@/lib/catalog";
import { Reveal } from "./Reveal";
import { TitleCard } from "./TitleCard";

export function TitleRow({ title, items }: { title: string; items: CatalogTitle[] }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const scroll = (direction: number) => rowRef.current?.scrollBy({ left: direction * rowRef.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <Reveal>
      <section className="group/row relative mb-8">
        <h2 className="mb-3 px-4 text-lg font-semibold text-foreground md:px-12 md:text-2xl">{title}</h2>
        <div className="relative">
          <button onClick={() => scroll(-1)} className="absolute bottom-0 left-0 top-0 z-10 hidden w-10 items-center justify-center bg-background/45 text-foreground opacity-100 transition-opacity hover:bg-background/70 group-hover/row:opacity-100 group-focus-within/row:opacity-100 md:flex [@media(hover:hover)]:opacity-0" aria-label={`Voltar em ${title}`}>
            <ChevronLeft size={34} />
          </button>
          <div ref={rowRef} className="hide-scrollbar flex snap-x gap-2 overflow-x-auto scroll-smooth px-4 py-3 md:px-12">
            {items.map((item) => (
              <div key={item.id} className="w-[46vw] max-w-[310px] shrink-0 snap-start sm:w-[31vw] lg:w-[23vw] xl:w-[18.5vw]">
                <TitleCard item={item} />
              </div>
            ))}
          </div>
          <button onClick={() => scroll(1)} className="absolute bottom-0 right-0 top-0 z-10 hidden w-10 items-center justify-center bg-background/45 text-foreground opacity-100 transition-opacity hover:bg-background/70 group-hover/row:opacity-100 group-focus-within/row:opacity-100 md:flex [@media(hover:hover)]:opacity-0" aria-label={`Avançar em ${title}`}>
            <ChevronRight size={34} />
          </button>
        </div>
      </section>
    </Reveal>
  );
}
