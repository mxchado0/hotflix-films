import { useCallback, useEffect, useRef, useState } from "react";
import markup from "@/intro/markup.html?raw";
import "@/intro/intro.css";
import openingAudio from "@/assets/hotflix-opening.mp3.asset.json";

export function OpeningIntro({ onReveal }: { onReveal: () => void }) {
  const [phase, setPhase] = useState<"waiting" | "playing" | "leaving" | "done">("waiting");
  const audioRef = useRef<HTMLAudioElement>(null);
  const started = useRef(false);

  const dismiss = useCallback(() => {
    audioRef.current?.pause();
    setPhase((current) => current === "done" ? current : "leaving");
    onReveal();
  }, [onReveal]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done");
      onReveal();
    }
    const audio = audioRef.current;
    return () => { audio?.pause(); };
  }, [onReveal]);

  useEffect(() => {
    if (phase === "done") return;
    document.body.style.overflow = "hidden";
    const timer = phase === "playing"
      ? window.setTimeout(dismiss, 5000)
      : phase === "leaving"
        ? window.setTimeout(() => setPhase("done"), 900)
        : undefined;
    return () => {
      if (timer !== undefined) window.clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [phase, dismiss]);

  function start() {
    if (started.current) return;
    started.current = true;
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = 0;
      void audio.play().catch(() => {
        // A failed audio load must not prevent entry into the site.
      });
    }
    setPhase("playing");
  }

  if (phase === "done") return null;
  return (
    <div className={`intro-overlay hf-intro-root fixed inset-0 z-50 ${phase === "leaving" ? "is-leaving" : ""}`} aria-hidden={phase === "leaving"} data-testid="opening-intro" data-phase={phase}>
      <audio ref={audioRef} src={openingAudio.url} preload="auto" data-testid="opening-audio" />
      {phase === "waiting" ? (
        <div className="intro-start-screen">
          <button className="intro-start-button" onClick={start} aria-label="Iniciar abertura">
            <span className="intro-static-h" aria-hidden="true"><span /><span /><span /></span>
          </button>
          <p className="intro-start-hint">Clique no H para começar</p>
        </div>
      ) : (
        <div className="size-full" dangerouslySetInnerHTML={{ __html: markup }} />
      )}
      <button onClick={dismiss} className="intro-skip absolute bottom-8 right-8 rounded-sm border border-muted-foreground px-4 py-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground">
        Pular abertura
      </button>
    </div>
  );
}