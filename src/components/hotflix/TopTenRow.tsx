import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { useRef } from "react";
import { ChevronLeft, ChevronRight, LockKeyhole } from "lucide-react";
import { getTitleSlug, lockedTopTenCount, topTen } from "@/lib/catalog";
import lockedCover from "@/assets/catalog/top-locked-cover.png.asset.json";
import { Reveal } from "./Reveal";

const cardClass = "flex w-[264px] shrink-0 snap-start items-end justify-end md:w-[326px]";

function NumberedPoster({ index, src, alt, overlay }: { index: number; src: string; alt: string; overlay?: ReactNode }) {
  return (
    <>
      <span className="top-ten-number relative -mr-5 text-[150px] font-black leading-[0.8] md:text-[190px]">{index + 1}</span>
      <div className="relative h-[232.5px] w-[162px] shrink-0 md:h-[285px] md:w-[198px]">
        <img src={src} alt={alt} loading="lazy" className="topten-poster relative size-full rounded-sm object-cover shadow-2xl" />
        {overlay}
      </div>
    </>
  );
}

export function TopTenRow() {
  const rowRef = useRef<HTMLDivElement>(null);
  const scroll = (direction: number) => rowRef.current?.scrollBy({ left: direction * rowRef.current.clientWidth * 0.75, behavior: "smooth" });

  return (
    <Reveal>
      <section className="group/row relative mb-10" id="top-10">
        <h2 className="mb-3 px-4 text-lg font-semibold text-foreground md:px-12 md:text-2xl">Brasil: top 10 hoje</h2>
        <div className="relative">
          <button onClick={() => scroll(-1)} className="absolute bottom-0 left-0 top-0 z-10 hidden w-10 items-center justify-center bg-background/45 text-foreground opacity-100 transition-opacity hover:bg-background/70 group-hover/row:opacity-100 group-focus-within/row:opacity-100 md:flex [@media(hover:hover)]:opacity-0" aria-label="Voltar no Top 10"><ChevronLeft size={34} /></button>
          <div ref={rowRef} className="hide-scrollbar flex snap-x gap-3 overflow-x-auto scroll-smooth px-4 py-4 md:px-12">
            {topTen.map((item, index) => (
              <Link key={item.id} to="/titulo/$id" params={{ id: getTitleSlug(item.id) }} className={`topten-link group ${cardClass}`} aria-label={`${index + 1}º lugar: ${item.title}`}>
                <NumberedPoster index={index} src={item.poster ?? item.image} alt={`Pôster de ${item.title}`} />
              </Link>
            ))}
            {Array.from({ length: lockedTopTenCount }, (_, offset) => {
              const index = topTen.length + offset;
              return (
                <button key={`locked-${index}`} type="button" disabled className={cardClass} aria-label={`${index + 1}º lugar: bloqueado`}>
                  <NumberedPoster
                    index={index}
                    src={lockedCover.url}
                    alt="Capa Modelo Hot"
                    overlay={<span className="absolute inset-0 flex items-center justify-center rounded-sm bg-background/45" aria-hidden="true"><span className="rounded-full border border-foreground/60 bg-background/80 p-3 text-foreground shadow-lg"><LockKeyhole size={30} /></span></span>}
                  />
                </button>
              );
            })}
          </div>
          <button onClick={() => scroll(1)} className="absolute bottom-0 right-0 top-0 z-10 hidden w-10 items-center justify-center bg-background/45 text-foreground opacity-100 transition-opacity hover:bg-background/70 group-hover/row:opacity-100 group-focus-within/row:opacity-100 md:flex [@media(hover:hover)]:opacity-0" aria-label="Avançar no Top 10"><ChevronRight size={34} /></button>
        </div>
      </section>
    </Reveal>
  );
}
