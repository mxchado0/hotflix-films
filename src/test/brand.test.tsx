import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { HotflixLogo } from "@/components/hotflix/HotflixLogo";

// The brand name is a hard rule: the site is HOTFLIX and must never say the old name.
function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((entry) => {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      return entry === "test" ? [] : sourceFiles(full);
    }
    return full.endsWith(".asset.json") ? [] : [full];
  });
}

describe("Marca HOTFLIX", () => {
  it("não deixa nenhuma página do site dizer o nome antigo", () => {
    const offenders = sourceFiles("src").filter((file) =>
      readFileSync(file, "utf8").toLowerCase().includes("netflix"),
    );

    expect(offenders).toEqual([]);
  });

  it("escreve HOTFLIX no logotipo da barra de navegação", () => {
    expect(renderToString(<HotflixLogo />)).toContain("HOTFLIX");
  });
});
