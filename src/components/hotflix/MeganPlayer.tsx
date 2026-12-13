import { Maximize, Minimize, Pause, Play, Volume2, VolumeX, X } from "lucide-react";
import { useEffect, useRef, useState, type RefObject } from "react";
import type Player from "@vimeo/player";

function timeLabel(value: number) {
  const seconds = Math.max(0, Math.floor(value));
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

export function MeganPlayer({ onClose, containerRef }: { onClose: () => void; containerRef: RefObject<HTMLDivElement | null> }) {
  const closeButton = useRef<HTMLButtonElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const playerRef = useRef<Player | null>(null);
  const [paused, setPaused] = useState(true);
  const [volume, setVolume] = useState(1);
  const [seconds, setSeconds] = useState(0);
  const [duration, setDuration] = useState(0);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    let active = true;
    const timeout = window.setTimeout(() => {
      if (active) setError("O Vimeo não respondeu. Confira se o vídeo permite reprodução neste site.");
    }, 12000);
    void import("@vimeo/player").then(({ default: VimeoPlayer }) => {
      if (!active || !iframeRef.current) return;
      const player = new VimeoPlayer(iframeRef.current);
      playerRef.current = player;
      player.on("timeupdate", (data) => { if (active) { setSeconds(data.seconds); setDuration(data.duration); } });
      player.on("play", () => { if (active) setPaused(false); });
      player.on("pause", () => { if (active) setPaused(true); });
      player.on("ended", () => { if (active) setPaused(true); });
      player.on("volumechange", (data) => { if (active) setVolume(data.volume); });
      player.on("error", () => { if (active) setError("O Vimeo não conseguiu reproduzir este vídeo. Confira as permissões do vídeo."); });
      return player.ready().then(async () => {
        window.clearTimeout(timeout);
        if (!active) return;
        setReady(true);
        setError("");
        const length = await player.getDuration();
        if (active) setDuration(length);
        await player.play();
      });
    }).catch(() => { if (active) setError("Não foi possível iniciar o vídeo. Tente reproduzir novamente."); });
    return () => {
      active = false;
      window.clearTimeout(timeout);
      void playerRef.current?.destroy().catch(() => {});
      playerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    const onFullscreenChange = () => setFullscreen(document.fullscreenElement === containerRef.current);
    document.addEventListener("fullscreenchange", onFullscreenChange);
    onFullscreenChange();
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("fullscreenchange", onFullscreenChange);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [onClose, containerRef]);

  function togglePlayback() {
    const player = playerRef.current;
    if (!player) return;
    void (paused ? player.play() : player.pause()).then(() => setError("")).catch(() => setError("Não foi possível reproduzir o vídeo. Confira as permissões no Vimeo."));
  }

  function toggleFullscreen() {
    if (document.fullscreenElement === containerRef.current) {
      void document.exitFullscreen().catch(() => {});
    } else if (containerRef.current?.requestFullscreen) {
      void containerRef.current.requestFullscreen().catch(() => {});
    }
  }

  return (
    <div ref={containerRef} className="fixed inset-0 z-50 bg-background text-foreground" role="dialog" aria-modal="true" aria-label="Reproduzindo Megan O Começo">
      <button ref={closeButton} onClick={onClose} className="absolute right-5 top-5 z-10 rounded-full bg-secondary p-2 text-secondary-foreground" aria-label="Fechar vídeo"><X size={28} /></button>
      <div className="absolute inset-0">
        <iframe
          ref={iframeRef}
          src="https://player.vimeo.com/video/1254895633?autopause=0&player_id=0&app_id=58479&autoplay=1&controls=0&title=0&byline=0&portrait=0"
          title="Megan O Começo — vídeo"
          allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
        />
      </div>
      {error && <p role="alert" className="absolute inset-x-6 top-24 z-10 mx-auto max-w-lg rounded-sm bg-background/90 p-4 text-center text-sm">{error}</p>}
      {!ready && !error && <p role="status" className="absolute inset-x-0 top-1/2 text-center text-sm text-muted-foreground">Carregando vídeo…</p>}
      <div className="absolute inset-x-0 bottom-0 z-10 bg-linear-to-t from-background via-background/90 to-transparent px-4 pb-4 pt-10 md:px-6">
        <input type="range" min={0} max={duration || 1} step={0.1} value={seconds} disabled={!ready || duration <= 0} aria-label="Progresso do vídeo" onChange={(event) => { const value = Number(event.target.value); void playerRef.current?.setCurrentTime(value).catch(() => {}); }} className="mb-3 block h-1 w-full accent-primary" />
        <div className="flex items-center gap-4">
          <button disabled={!ready} onClick={togglePlayback} aria-label={paused ? "Reproduzir vídeo" : "Pausar vídeo"} className="p-2 disabled:opacity-50">{paused ? <Play size={23} className="fill-current" /> : <Pause size={23} className="fill-current" />}</button>
          <button disabled={!ready} onClick={() => { void playerRef.current?.setVolume(volume > 0 ? 0 : 1).catch(() => {}); }} aria-label={volume > 0 ? "Silenciar vídeo" : "Ativar áudio do vídeo"} className="p-2 disabled:opacity-50">{volume > 0 ? <Volume2 size={23} /> : <VolumeX size={23} />}</button>
          <input type="range" min={0} max={1} step={0.05} value={volume} disabled={!ready} aria-label="Volume do vídeo" onChange={(event) => { void playerRef.current?.setVolume(Number(event.target.value)).catch(() => {}); }} className="hidden h-1 w-20 accent-foreground sm:block" />
          <span className="text-xs tabular-nums md:text-sm">{timeLabel(seconds)} / {timeLabel(duration)}</span>
          <button onClick={toggleFullscreen} aria-label={fullscreen ? "Sair da tela cheia" : "Entrar em tela cheia"} className="ml-auto p-2">{fullscreen ? <Minimize size={23} /> : <Maximize size={23} />}</button>
        </div>
      </div>
    </div>
  );
}