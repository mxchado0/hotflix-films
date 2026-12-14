import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { AnchorHTMLAttributes } from "react";
import { Navbar } from "@/components/hotflix/Navbar";

vi.mock("@tanstack/react-router", () => ({
  useLocation: () => ({ pathname: "/", searchStr: "" }),
  useNavigate: () => vi.fn(),
  Link: ({ to, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }) => <a href={to} {...props} />,
}));
afterEach(cleanup);

describe("Menus de navegação", () => {
  it("fecha o menu ao usar o logotipo, mesmo já estando no início", () => {
    render(<Navbar />);
    fireEvent.click(screen.getByRole("button", { name: "Abrir menu" }));
    expect(screen.getByRole("navigation", { name: "Navegação móvel" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("link", { name: "HOTFLIX — Início" }));
    expect(screen.queryByRole("navigation", { name: "Navegação móvel" })).not.toBeInTheDocument();
  });
  it("devolve o foco ao perfil quando Escape fecha o menu", () => {
    render(<Navbar />);
    const trigger = screen.getByRole("button", { name: "Menu do perfil" });
    fireEvent.click(trigger);
    const link = screen.getAllByRole("link", { name: "Minha lista" }).at(-1);
    link?.focus();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(trigger).toHaveFocus();
  });

  it("mostra Início, Minha lista e Exclusivos HOTFLIX na navegação principal", () => {
    render(<Navbar />);
    const nav = screen.getByRole("navigation", { name: "Navegação principal" });
    expect(within(nav).getAllByRole("link").map((link) => link.textContent)).toEqual([
      "Início",
      "Minha lista",
      "Exclusivos HOTFLIX",
    ]);

    fireEvent.click(screen.getByRole("button", { name: "Abrir menu" }));
    const mobileNav = screen.getByRole("navigation", { name: "Navegação móvel" });
    expect(within(mobileNav).getAllByRole("link").map((link) => link.textContent)).toEqual([
      "Início",
      "Minha lista",
      "Exclusivos HOTFLIX",
    ]);
  });

  it("usa Megan como nome e foto do perfil", () => {
    render(<Navbar />);
    expect(screen.getByRole("img", { name: "Perfil de Megan" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Menu do perfil" }));
    expect(screen.getByText("Megan")).toBeInTheDocument();
    expect(screen.queryByText("Mateus")).not.toBeInTheDocument();
  });

  it("oferece Comunidade Telegram e Plataforma Megan no menu do perfil", () => {
    render(<Navbar />);
    fireEvent.click(screen.getByRole("button", { name: "Menu do perfil" }));

    const telegram = screen.getByRole("link", { name: "Comunidade Telegram" });
    const plataforma = screen.getByRole("link", { name: "Plataforma Megan" });

    expect(telegram).toHaveAttribute("href", "https://t.me/+q7yAwxFvDRMxZmQx");
    expect(plataforma).toHaveAttribute("href", "https://meganhot.app/");
    expect(telegram).toHaveAttribute("target", "_blank");
    expect(plataforma).toHaveAttribute("rel", "noopener noreferrer");
  });
});
