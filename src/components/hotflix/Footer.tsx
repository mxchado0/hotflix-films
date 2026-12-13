import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

const columns = [
  ["Audiodescrição", "Central de ajuda", "Cartão pré-pago", "Imprensa"],
  ["Relações com investidores", "Carreiras", "Termos de uso", "Privacidade"],
  ["Avisos legais", "Preferências de cookies", "Informações corporativas", "Entre em contato"],
];

export function Footer({ onReplayIntro }: { onReplayIntro?: () => void }) {
  return (
    <footer className="mx-auto max-w-5xl px-8 pb-12 pt-20 text-muted-foreground md:px-4">
      <div className="mb-6 flex gap-6">
        <a href="https://www.facebook.com/hotflixbrasil" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook className="size-5 transition-colors hover:text-foreground" /></a>
        <a href="https://www.instagram.com/hotflixbrasil" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram className="size-5 transition-colors hover:text-foreground" /></a>
        <a href="https://twitter.com/hotflixbrasil" target="_blank" rel="noreferrer" aria-label="Twitter"><Twitter className="size-5 transition-colors hover:text-foreground" /></a>
        <a href="https://www.youtube.com/hotflixbrasil" target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube className="size-6 transition-colors hover:text-foreground" /></a>
      </div>
      <div className="grid grid-cols-2 gap-x-6 gap-y-4 text-xs sm:grid-cols-3 md:grid-cols-4">
        {columns.flat().map((label) => (
          <a key={label} href="https://help.hotflix.com/pt/" target="_blank" rel="noreferrer" className="hover:underline">{label}</a>
        ))}
        {onReplayIntro && <button onClick={onReplayIntro} className="text-left hover:underline">Ver abertura novamente</button>}
      </div>
      <button className="mt-8 border border-muted-foreground px-3 py-2 text-xs transition-colors hover:text-foreground">Código de serviço</button>
      <p className="mt-6 text-[11px]">© 1997–2026 HOTFLIX, Inc. Recriação educacional de interface.</p>
    </footer>
  );
}
