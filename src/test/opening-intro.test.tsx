import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { OpeningIntro } from "@/components/hotflix/OpeningIntro";

describe("Abertura por clique", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
  });
  afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.useRealTimers(); });

  it("fica esperando no H sem iniciar o áudio ou a animação", () => {
    render(<OpeningIntro onReveal={vi.fn()} />);
    act(() => vi.advanceTimersByTime(10000));
    expect(screen.getByTestId("opening-intro")).toHaveAttribute("data-phase", "waiting");
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
  });

  it("inicia áudio e animação juntos ao clicar no H e depois revela o site", () => {
    const onReveal = vi.fn();
    render(<OpeningIntro onReveal={onReveal} />);
    fireEvent.click(screen.getByRole("button", { name: "Iniciar abertura" }));
    expect(screen.getByTestId("opening-intro")).toHaveAttribute("data-phase", "playing");
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(1);
    act(() => vi.advanceTimersByTime(5000));
    expect(onReveal).toHaveBeenCalledTimes(1);
    act(() => vi.advanceTimersByTime(900));
    expect(screen.queryByTestId("opening-intro")).not.toBeInTheDocument();
  });

  it("permite pular a abertura sem tocar áudio", () => {
    const onReveal = vi.fn();
    render(<OpeningIntro onReveal={onReveal} />);
    fireEvent.click(screen.getByRole("button", { name: "Pular abertura" }));
    expect(onReveal).toHaveBeenCalledTimes(1);
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
  });
});