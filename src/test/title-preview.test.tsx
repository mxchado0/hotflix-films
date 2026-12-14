import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { TitlePreview } from "@/components/hotflix/TitlePreview";

describe("Prévia do título", () => {
  beforeEach(() => {
    vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
  });
  afterEach(() => { cleanup(); vi.restoreAllMocks(); });

  it("inicia a prévia sem som ao abrir", () => {
    render(<TitlePreview src="/preview.mp4" poster="/cover.png" title="Megan" />);
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1);
    expect((screen.getByLabelText("Prévia de Megan") as HTMLVideoElement).muted).toBe(true);
  });

  it("não inicia automaticamente quando o visitante reduz movimento", () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true } as MediaQueryList);
    render(<TitlePreview src="/preview.mp4" poster="/cover.png" title="Megan" />);
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Reproduzir prévia" }));
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1);
  });
});