import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { OpeningIntro } from "@/components/hotflix/OpeningIntro";

describe("Abertura automática", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
  });
  afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.useRealTimers(); });

  it("começa sem pedir clique no H", () => {
    render(<OpeningIntro onReveal={vi.fn()} />);
    expect(screen.getByTestId("opening-intro")).toHaveAttribute("data-phase", "playing");
    expect(screen.queryByRole("button", { name: "Iniciar abertura" })).not.toBeInTheDocument();
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1);
    const audio = screen.getByTestId("opening-audio") as HTMLAudioElement;
    expect(audio.muted).toBe(false);
    expect(audio.volume).toBe(1);
  });

  it("solicita áudio automaticamente e depois revela o site", () => {
    const onReveal = vi.fn();
    render(<OpeningIntro onReveal={onReveal} />);
    expect(screen.getByTestId("opening-intro")).toHaveAttribute("data-phase", "playing");
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1);
    act(() => vi.advanceTimersByTime(5000));
    expect(onReveal).toHaveBeenCalledTimes(1);
    act(() => vi.advanceTimersByTime(900));
    expect(screen.queryByTestId("opening-intro")).not.toBeInTheDocument();
  });

  it("para o áudio ao pular a abertura", () => {
    const onReveal = vi.fn();
    render(<OpeningIntro onReveal={onReveal} />);
    fireEvent.click(screen.getByRole("button", { name: "Pular abertura" }));
    expect(onReveal).toHaveBeenCalledTimes(1);
    expect(HTMLMediaElement.prototype.pause).toHaveBeenCalled();
  });

  it("continua a animação quando o navegador bloqueia o som", async () => {
    vi.mocked(HTMLMediaElement.prototype.play).mockRejectedValue(new Error("NotAllowedError"));
    render(<OpeningIntro onReveal={vi.fn()} />);
    await act(async () => {});
    expect(screen.getByTestId("opening-intro")).toHaveAttribute("data-phase", "playing");
    expect(screen.queryByRole("button", { name: "Ativar som" })).not.toBeInTheDocument();
  });
});