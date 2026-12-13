import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useMeganPlayback } from "@/hooks/use-megan-playback";

function PlaybackHarness() {
  const { playing, containerRef, openPlayer, closePlayer } = useMeganPlayback();
  return <><button onClick={openPlayer}>Assistir</button>{playing && <div ref={containerRef}><button onClick={closePlayer}>Fechar</button></div>}</>;
}

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe("Tela cheia de Megan", () => {
  it("solicita tela cheia ao clicar em Assistir", () => {
    const request = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(HTMLElement.prototype, "requestFullscreen", { configurable: true, value: request });
    render(<PlaybackHarness />);
    fireEvent.click(screen.getByRole("button", { name: "Assistir" }));
    expect(request).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Fechar" }));
    expect(screen.queryByRole("button", { name: "Fechar" })).not.toBeInTheDocument();
  });

  it("mantém reprodução aberta quando o navegador recusa tela cheia", async () => {
    const request = vi.fn().mockRejectedValue(new Error("Fullscreen blocked"));
    Object.defineProperty(HTMLElement.prototype, "requestFullscreen", { configurable: true, value: request });
    render(<PlaybackHarness />);
    fireEvent.click(screen.getByRole("button", { name: "Assistir" }));
    await act(async () => {});
    expect(request).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: "Fechar" })).toBeInTheDocument();
  });
});