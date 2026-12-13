import { X } from "lucide-react";
import { useEffect, useRef } from "react";

export function MeganPlayer({ onClose }: { onClose: () => void }) {
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    closeButton.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [onClose]);

  return (
    <div className="motion-modal fixed inset-0 z-50 flex items-center justify-center bg-background/95 p-4 backdrop-blur-xl" role="dialog" aria-modal="true" aria-label="Reproduzindo Megan O Começo">
      <button ref={closeButton} onClick={onClose} className="absolute right-5 top-5 z-10 rounded-full bg-secondary p-2 text-secondary-foreground" aria-label="Fechar vídeo"><X size={28} /></button>
      <div className="motion-modal-panel relative aspect-video w-full max-w-6xl bg-background" style={{ maxWidth: "min(72rem, 151.11vh)" }}>
        <iframe
          src="https://player.vimeo.com/video/1254895633?autopause=0&player_id=0&app_id=58479&autoplay=1"
          title="Megan O Começo — vídeo"
          allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
        />
      </div>
    </div>
  );
}