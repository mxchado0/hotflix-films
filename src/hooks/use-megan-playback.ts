import { useCallback, useRef, useState } from "react";
import { flushSync } from "react-dom";

export function useMeganPlayback() {
  const [playing, setPlaying] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const openPlayer = useCallback(() => {
    flushSync(() => setPlaying(true));
    const container = containerRef.current;
    if (container?.requestFullscreen) void container.requestFullscreen().catch(() => {});
  }, []);
  const closePlayer = useCallback(() => {
    if (document.fullscreenElement === containerRef.current && document.exitFullscreen) {
      void document.exitFullscreen().catch(() => {});
    }
    setPlaying(false);
  }, []);
  return { playing, containerRef, openPlayer, closePlayer };
}