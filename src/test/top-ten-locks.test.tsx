import type { ReactNode } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TopTenRow } from "@/components/hotflix/TopTenRow";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, params, ...props }: { children: ReactNode; params: { id: string }; to: string }) => <a {...props} href={`/titulo/${params.id}`}>{children}</a>,
}));
vi.mock("@/components/hotflix/Reveal", () => ({
  Reveal: ({ children }: { children: ReactNode }) => <div>{children}</div>,
}));

describe("Posições bloqueadas do Top 10", () => {
  it.each([5, 6, 7, 8])("impede a navegação por clique e teclado na posição %i", (position) => {
    render(<TopTenRow />);
    const card = screen.getByRole("button", { name: `${position}º lugar: bloqueado` });
    expect(card).toBeDisabled();
    expect(card.closest("a")).toBeNull();
    fireEvent.click(card);
    fireEvent.keyDown(card, { key: "Enter" });
    expect(card).toBeDisabled();
  });
});