import { useCallback, useEffect, useRef, useState } from "react";
import markup from "@/intro/markup.html?raw";
import "@/intro/intro.css";
import openingAudio from "@/assets/hotflix-opening.mp3.asset.json";

export function OpeningIntro({ onReveal }: { onReveal: () => void }) {
  const [phase, setPhase] = useState<"ready" | "playing" | "leaving" | "done">("ready");
  const audioRef = useRef<HTMLAudioElement>(null);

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
    if (phase !== "playing") return undefined;
    const audio = audioRef.current;
    if (audio) {
      audio.muted = false;
      audio.volume = 1;
      audio.currentTime = 0;
      const events = ["pointerdown", "keydown", "touchstart"] as const;
      const retry = () => {
        events.forEach((e) => window.removeEventListener(e, retry, true));
        if (audio.paused) void audio.play().catch(() => {});
      };
      void audio.play().catch(() => {
        events.forEach((e) => window.addEventListener(e, retry, { capture: true, once: true }));
      });
      return () => events.forEach((e) => window.removeEventListener(e, retry, true));
    }
    return undefined;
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

  if (phase === "done") return null;
  return (
    <div className={`intro-overlay hf-intro-root fixed inset-0 z-50 ${phase === "leaving" ? "is-leaving" : ""}`} aria-hidden={phase === "leaving"} data-testid="opening-intro" data-phase={phase}>
      <audio ref={audioRef} src={openingAudio.url} preload="auto" data-testid="opening-audio" />
      {phase !== "ready" && (
        <div className="size-full" dangerouslySetInnerHTML={{ __html: markup }} />
      )}
      <button onClick={dismiss} className="intro-skip absolute bottom-8 right-8 rounded-sm border border-muted-foreground px-4 py-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground">
        Pular abertura
      </button>
    </div>
  );
}