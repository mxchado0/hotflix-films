import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { TitlePreview } from "@/components/hotflix/TitlePreview";

describe("Prévia do título", () => {
  beforeEach(() => {
    vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
  });
  afterEach(() => { cleanup(); vi.restoreAllMocks(); });

  it("tenta iniciar a prévia com som ao abrir", () => {
    render(<TitlePreview src="/preview.mp4" poster="/cover.png" title="Megan" />);
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1);
    expect((screen.getByLabelText("Prévia de Megan") as HTMLVideoElement).muted).toBe(false);
  });

  it("remove o vídeo ao terminar para revelar a capa", () => {
    render(<TitlePreview src="/preview.mp4" poster="/cover.png" title="Megan" />);
    fireEvent.ended(screen.getByLabelText("Prévia de Megan"));
    expect(screen.queryByLabelText("Prévia de Megan")).not.toBeInTheDocument();
  });

  it("mantém a prévia se o som automático for bloqueado e tenta som no próximo gesto", async () => {
    vi.mocked(HTMLMediaElement.prototype.play).mockRejectedValueOnce(new Error("NotAllowedError"));
    render(<TitlePreview src="/preview.mp4" poster="/cover.png" title="Megan" />);
    await act(async () => {});
    const video = screen.getByLabelText("Prévia de Megan") as HTMLVideoElement;
    expect(video.muted).toBe(true);
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(2);
    fireEvent.pointerDown(window);
    expect(video.muted).toBe(false);
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(3);
  });

  it("não inicia automaticamente quando o visitante reduz movimento", () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true } as MediaQueryList);
    render(<TitlePreview src="/preview.mp4" poster="/cover.png" title="Megan" />);
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Reproduzir prévia" }));
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1);
  });
});