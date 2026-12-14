import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

export function TitlePreview({ src, poster, title, active }: { src: string; poster: string; title: string; active: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [failed, setFailed] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    if (!active) { video.pause(); return undefined; }
    let disposed = false;
    const retryWithSound = (event: Event) => {
      if (disposed || video.ended || (event.target instanceof Element && event.target.closest("a"))) return;
      video.muted = false;
      setMuted(false);
      void video.play().catch(() => {});
      removeListeners();
    };
    const removeListeners = () => {
      window.removeEventListener("pointerdown", retryWithSound, true);
      window.removeEventListener("keydown", retryWithSound, true);
    };
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.muted = false;
      video.volume = 1;
      void video.play().catch(() => {
        if (disposed || video.ended) return;
        video.muted = true;
        setMuted(true);
        void video.play().catch(() => {});
        window.addEventListener("pointerdown", retryWithSound, true);
        window.addEventListener("keydown", retryWithSound, true);
      });
    }
    return () => {
      disposed = true;
      removeListeners();
      video.pause();
    };
  }, [active]);

  if (!active || failed || finished) return null;

  return (
    <>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        aria-label={`Prévia de ${title}`}
        muted={muted}
        playsInline
        preload="metadata"
        className="absolute inset-0 size-full object-cover"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => { setPlaying(false); setFinished(true); }}
        onError={() => setFailed(true)}
      />
      <div className="absolute right-4 top-28 z-20 flex gap-2 md:right-12">
        <button
          type="button"
          aria-label={playing ? "Pausar prévia" : "Reproduzir prévia"}
          className="rounded-full border border-foreground/60 bg-background/70 p-3 text-foreground hover:bg-background"
          onClick={() => {
            const video = videoRef.current;
            if (!video) return;
            if (video.paused) {
              if (video.ended) video.currentTime = 0;
              void video.play().catch(() => {});
            } else video.pause();
          }}
        >
          {playing ? <Pause size={20} /> : <Play size={20} />}
        </button>
        <button
          type="button"
          aria-label={muted ? "Ativar som da prévia" : "Silenciar prévia"}
          className="rounded-full border border-foreground/60 bg-background/70 p-3 text-foreground hover:bg-background"
          onClick={() => {
            const video = videoRef.current;
            if (!video) return;
            video.muted = !muted;
            setMuted(!muted);
          }}
        >
          {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
      </div>
    </>
  );
}