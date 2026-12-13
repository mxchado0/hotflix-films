import { useCallback, useEffect, useRef, useState } from "react";
import markup from "@/intro/markup.html?raw";
import "@/intro/intro.css";
import openingAudio from "@/assets/hotflix-opening.mp3.asset.json";

export function OpeningIntro({ onReveal }: { onReveal: () => void }) {
  const [phase, setPhase] = useState<"ready" | "playing" | "leaving" | "done">("ready");
  const [soundBlocked, setSoundBlocked] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const startedAt = useRef(0);

  const dismiss = useCallback(() => {
    audioRef.current?.pause();
    setPhase((current) => current === "done" ? current : "leaving");
    onReveal();
  }, [onReveal]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done");
      onReveal();
    } else {
      setPhase("playing");
    }
    const audio = audioRef.current;
    return () => { audio?.pause(); };
  }, [onReveal]);

  useEffect(() => {
    if (phase !== "playing") return;
    const audio = audioRef.current;
    startedAt.current = performance.now();
    let active = true;
    if (audio) {
      audio.currentTime = 0;
      void audio.play().catch(() => {
        if (active) setSoundBlocked(true);
      });
    }
    return () => { active = false; };
  }, [phase]);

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

  function enableSound() {
    const audio = audioRef.current;
    if (!audio) return;
    const elapsed = (performance.now() - startedAt.current) / 1000;
    if (Number.isFinite(audio.duration) && elapsed >= audio.duration) return;
    audio.currentTime = elapsed;
    void audio.play().then(() => setSoundBlocked(false)).catch(() => {});
  }

  if (phase === "done") return null;
  return (
    <div className={`intro-overlay hf-intro-root fixed inset-0 z-50 ${phase === "leaving" ? "is-leaving" : ""}`} aria-hidden={phase === "leaving"} data-testid="opening-intro" data-phase={phase}>
      <audio ref={audioRef} src={openingAudio.url} preload="auto" data-testid="opening-audio" />
      {phase !== "ready" && (
        <div className="size-full" dangerouslySetInnerHTML={{ __html: markup }} />
      )}
      {soundBlocked && phase === "playing" && (
        <button onClick={enableSound} className="intro-skip absolute bottom-8 left-8 rounded-sm border border-muted-foreground px-4 py-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground" title="Seu navegador bloqueou o áudio automático">
          Ativar som
        </button>
      )}
      <button onClick={dismiss} className="intro-skip absolute bottom-8 right-8 rounded-sm border border-muted-foreground px-4 py-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground">
        Pular abertura
      </button>
    </div>
  );
}