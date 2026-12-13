import { Link } from "@tanstack/react-router";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { topTen } from "@/lib/catalog";
import { Reveal } from "./Reveal";

export function TopTenRow() {
  const rowRef = useRef<HTMLDivElement>(null);
  const scroll = (direction: number) => rowRef.current?.scrollBy({ left: direction * rowRef.current.clientWidth * 0.75, behavior: "smooth" });

  return (
    <Reveal>
      <section className="group/row relative mb-10" id="top-10">
        <h2 className="mb-3 px-4 text-lg font-semibold text-foreground md:px-12 md:text-2xl">Brasil: top 10 hoje</h2>
        <div className="relative">
          <button onClick={() => scroll(-1)} className="absolute bottom-0 left-0 top-0 z-10 hidden w-10 items-center justify-center bg-background/45 text-foreground opacity-0 transition-opacity hover:bg-background/70 group-hover/row:opacity-100 md:flex" aria-label="Voltar no Top 10"><ChevronLeft size={34} /></button>
          <div ref={rowRef} className="hide-scrollbar flex snap-x gap-3 overflow-x-auto scroll-smooth px-4 py-4 md:px-12">
            {topTen.map((item, index) => (
              <Link key={item.id} to="/titulo/$id" params={{ id: item.id }} className="topten-link group flex w-[210px] shrink-0 snap-start items-end justify-end md:w-[260px]" aria-label={`${index + 1}º lugar: ${item.title}`}>
                <span className="top-ten-number relative -mr-5 text-[150px] font-black leading-[0.8] md:text-[190px]">{index + 1}</span>
                <img src={item.poster ?? item.image} alt={`Pôster de ${item.title}`} loading="lazy" className="topten-poster relative h-[155px] w-[108px] rounded-sm object-cover shadow-2xl md:h-[190px] md:w-[132px]" />
              </Link>
            ))}
          </div>
          <button onClick={() => scroll(1)} className="absolute bottom-0 right-0 top-0 z-10 hidden w-10 items-center justify-center bg-background/45 text-foreground opacity-0 transition-opacity hover:bg-background/70 group-hover/row:opacity-100 md:flex" aria-label="Avançar no Top 10"><ChevronRight size={34} /></button>
        </div>
      </section>
    </Reveal>
  );
}
