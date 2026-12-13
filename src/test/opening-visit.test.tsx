import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { OpeningVisitProvider, useOpeningVisit } from "@/hooks/use-opening-visit";

function Home() {
  const { entered, markEntered } = useOpeningVisit();
  const [showIntro, setShowIntro] = useState(!entered);
  return <>
    {showIntro && <button onClick={() => { markEntered(); setShowIntro(false); }}>Entrar</button>}
    <button onClick={() => setShowIntro(true)}>Repetir</button>
  </>;
}

function Visit({ initialPath = "/" }: { initialPath?: string }) {
  const [path, setPath] = useState(initialPath);
  return <OpeningVisitProvider initialPath={path}>
    <button onClick={() => setPath("/filmes")}>Filmes</button>
    <button onClick={() => setPath("/")}>Início</button>
    <div key={path}>{path === "/" && <Home />}</div>
  </OpeningVisitProvider>;
}

afterEach(cleanup);
describe("Navegação sem repetir a abertura", () => {
  it("volta ao início sem abertura depois de entrar, mantendo repetição explícita", () => {
    render(<Visit />);
    fireEvent.click(screen.getByRole("button", { name: "Entrar" }));
    fireEvent.click(screen.getByRole("button", { name: "Filmes" }));
    fireEvent.click(screen.getByRole("button", { name: "Início" }));
    expect(screen.queryByRole("button", { name: "Entrar" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Repetir" }));
    expect(screen.getByRole("button", { name: "Entrar" })).toBeInTheDocument();
  });

  it("vai direto ao início quando a visita começou em outra página", () => {
    render(<Visit initialPath="/filmes" />);
    fireEvent.click(screen.getByRole("button", { name: "Início" }));
    expect(screen.queryByRole("button", { name: "Entrar" })).not.toBeInTheDocument();
  });
});