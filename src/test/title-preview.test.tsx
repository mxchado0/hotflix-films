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
    render(<TitlePreview active={true} src="/preview.mp4" poster="/cover.png" title="Megan" />);
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1);
    expect((screen.getByLabelText("Prévia de Megan") as HTMLVideoElement).muted).toBe(false);
  });

  it("remove o vídeo ao terminar para revelar a capa", () => {
    render(<TitlePreview active={true} src="/preview.mp4" poster="/cover.png" title="Megan" />);
    fireEvent.ended(screen.getByLabelText("Prévia de Megan"));
    expect(screen.queryByLabelText("Prévia de Megan")).not.toBeInTheDocument();
  });

  it("mantém a prévia se o som automático for bloqueado e tenta som no próximo gesto", async () => {
    vi.mocked(HTMLMediaElement.prototype.play).mockRejectedValueOnce(new Error("NotAllowedError"));
    render(<TitlePreview active={true} src="/preview.mp4" poster="/cover.png" title="Megan" />);
    await act(async () => {});
    const video = screen.getByLabelText("Prévia de Megan") as HTMLVideoElement;
    expect(video.muted).toBe(true);
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(2);
    fireEvent.pointerDown(window);
    expect(video.muted).toBe(false);
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(3);
  });

  it("não monta nem toca fora da página do título", () => {
    render(<TitlePreview active={false} src="/preview.mp4" poster="/cover.png" title="Megan" />);
    expect(screen.queryByLabelText("Prévia de Megan")).not.toBeInTheDocument();
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
  });

  it("para ao sair do título e não reinicia em cliques de outras páginas", async () => {
    vi.mocked(HTMLMediaElement.prototype.play).mockRejectedValueOnce(new Error("NotAllowedError"));
    const { rerender } = render(<TitlePreview active={true} src="/preview.mp4" poster="/cover.png" title="Megan" />);
    await act(async () => {});
    rerender(<TitlePreview active={false} src="/preview.mp4" poster="/cover.png" title="Megan" />);
    expect(HTMLMediaElement.prototype.pause).toHaveBeenCalled();
    fireEvent.pointerDown(window);
    fireEvent.keyDown(window);
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(2);
    expect(screen.queryByLabelText("Prévia de Megan")).not.toBeInTheDocument();
  });

  it("ignora rejeição de autoplay que chega depois de sair da página", async () => {
    let rejectPlayback: (reason: Error) => void = () => {};
    vi.mocked(HTMLMediaElement.prototype.play).mockImplementationOnce(() => new Promise<void>((_, reject) => { rejectPlayback = reject; }));
    const { unmount } = render(<TitlePreview active={true} src="/preview.mp4" poster="/cover.png" title="Megan" />);
    unmount();
    await act(async () => { rejectPlayback(new Error("AbortError")); });
    fireEvent.pointerDown(window);
    fireEvent.keyDown(window);
    expect(HTMLMediaElement.prototype.pause).toHaveBeenCalledTimes(1);
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1);
  });

  it("não usa o clique de navegação para reiniciar o áudio bloqueado", async () => {
    vi.mocked(HTMLMediaElement.prototype.play).mockRejectedValueOnce(new Error("NotAllowedError"));
    render(<><a href="/series">Voltar ao catálogo</a><TitlePreview active={true} src="/preview.mp4" poster="/cover.png" title="Megan" /></>);
    await act(async () => {});
    fireEvent.pointerDown(screen.getByRole("link", { name: "Voltar ao catálogo" }));
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(2);
  });

  it("não inicia automaticamente quando o visitante reduz movimento", () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true } as MediaQueryList);
    render(<TitlePreview active={true} src="/preview.mp4" poster="/cover.png" title="Megan" />);
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Reproduzir prévia" }));
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1);
  });
});