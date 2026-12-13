import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { Bell, ChevronDown, Menu, Search, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { HotflixLogo } from "@/components/hotflix/HotflixLogo";
import profile from "@/assets/catalog/perfil.webp.asset.json";
import homeLogo from "@/assets/hotflix-logo-3d.png.asset.json";

const links = [
  { to: "/", label: "Início" },
  { to: "/series", label: "Séries" },
  { to: "/filmes", label: "Filmes" },
  { to: "/bombando", label: "Bombando" },
  { to: "/minha-lista", label: "Minha lista" },
  { to: "/idiomas", label: "Navegar por idiomas" },
] as const;

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  function submitSearch(event: FormEvent) {
    event.preventDefault();
    const q = query.trim();
    if (!q) return;
    void navigate({ to: "/busca", search: { q } });
    setSearchOpen(false);
    setMenuOpen(false);
  }

  return (
    <header className={`site-navbar fixed inset-x-0 top-0 z-40 ${scrolled || menuOpen ? "site-navbar--solid" : ""}`}>
      <div className="flex h-[68px] items-center gap-5 px-4 md:px-12">
        <button className="rounded-sm p-1 text-foreground md:hidden" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <Link to="/" aria-label="HOTFLIX — Início" className="shrink-0">
          {location.pathname === "/" ? (
            <img src={homeLogo.url} alt="HOTFLIX" width={1920} height={649} fetchPriority="high" className="block h-auto w-28 object-contain md:w-36" />
          ) : (
            <HotflixLogo className="text-[34px] md:text-[38px]" />
          )}
        </Link>
        <nav className="hidden items-center gap-5 md:flex" aria-label="Navegação principal">
          {links.map((link) => {
            const active = location.pathname === link.to;
            return (
              <Link key={link.to} to={link.to} className={`nav-link text-sm ${active ? "nav-link--active text-foreground" : "text-muted-foreground"}`}>
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto flex items-center gap-3 md:gap-5">
          <form onSubmit={submitSearch} className={`search-shell flex items-center border ${searchOpen ? "absolute inset-x-4 top-[76px] border-border bg-background px-2 sm:static sm:w-64" : "w-8 border-transparent"}`}>
            <button type="button" onClick={() => setSearchOpen((open) => !open)} className="p-1 text-foreground" aria-label={searchOpen ? "Fechar busca" : "Abrir busca"}>
              {searchOpen ? <X size={20} /> : <Search size={21} />}
            </button>
            {searchOpen && (
              <input ref={searchRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Títulos, gente e gêneros" className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground" aria-label="Buscar títulos" />
            )}
          </form>
          <div className="relative hidden sm:block">
            <button className="p-1 text-foreground" onClick={() => { setNotificationsOpen((open) => !open); setProfileOpen(false); }} aria-label="Notificações" aria-expanded={notificationsOpen}>
              <Bell size={21} />
            </button>
            {notificationsOpen && (
              <div className="popover-enter absolute right-0 top-10 w-80 border-t-2 border-foreground bg-popover/95 p-4 text-popover-foreground shadow-2xl backdrop-blur-xl">
                <p className="mb-3 text-sm font-semibold">Novidades</p>
                <Link to="/titulo/$id" params={{ id: "o-ultimo-mestre-do-ar" }} onClick={() => setNotificationsOpen(false)} className="block border-b border-border pb-3 text-sm hover:text-muted-foreground">
                  Avatar: O Último Mestre do Ar chegou ao catálogo.
                </Link>
                <Link to="/titulo/$id" params={{ id: "the-flash" }} onClick={() => setNotificationsOpen(false)} className="block pt-3 text-sm hover:text-muted-foreground">
                  Assista à temporada final de The Flash.
                </Link>
              </div>
            )}
          </div>
          <div className="relative">
            <button className="flex items-center gap-1" onClick={() => { setProfileOpen((open) => !open); setNotificationsOpen(false); }} aria-label="Menu do perfil" aria-expanded={profileOpen}>
              <img src={profile.url} alt="Perfil de Mateus" className="size-8 rounded-sm object-cover" />
              <ChevronDown size={14} className={`hidden transition-transform duration-500 sm:block ${profileOpen ? "rotate-180" : ""}`} />
            </button>
            {profileOpen && (
              <div className="popover-enter absolute right-0 top-11 w-48 border border-border bg-popover/95 py-2 text-sm text-popover-foreground shadow-2xl backdrop-blur-xl">
                <p className="border-b border-border px-4 py-2 font-semibold">Mateus</p>
                <Link to="/minha-lista" onClick={() => setProfileOpen(false)} className="block px-4 py-2 hover:underline">Minha lista</Link>
                <Link to="/idiomas" onClick={() => setProfileOpen(false)} className="block px-4 py-2 hover:underline">Idiomas</Link>
              </div>
            )}
          </div>
        </div>
      </div>
      {menuOpen && (
        <nav className="menu-enter grid gap-1 border-t border-border bg-background px-4 py-4 md:hidden" aria-label="Navegação móvel">
          {links.map((link) => (
            <Link key={link.to} to={link.to} onClick={() => setMenuOpen(false)} className={`px-2 py-3 text-sm ${location.pathname === link.to ? "font-semibold text-foreground" : "text-muted-foreground"}`}>
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
