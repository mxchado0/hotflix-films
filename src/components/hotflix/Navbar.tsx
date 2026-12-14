import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { Bell, ChevronDown, ExternalLink, Menu, Search, Send, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { HotflixLogo } from "@/components/hotflix/HotflixLogo";
import profile from "@/assets/catalog/perfil-megan.png.asset.json";

const links = [
  { to: "/", label: "Início" },
  { to: "/minha-lista", label: "Minha lista" },
  { to: "/exclusivos", label: "Exclusivos HOTFLIX" },
] as const;

const profileLinks = [
  { href: "https://t.me/+q7yAwxFvDRMxZmQx", label: "Comunidade Telegram", icon: Send },
  { href: "https://meganhot.app/", label: "Plataforma Megan", icon: ExternalLink },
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
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const profileButtonRef = useRef<HTMLButtonElement>(null);
  const notificationsButtonRef = useRef<HTMLButtonElement>(null);

  function closeMenus() {
    setSearchOpen(false);
    setMenuOpen(false);
    setNotificationsOpen(false);
    setProfileOpen(false);
  }

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) closeMenus();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (searchOpen) searchRef.current?.closest("form")?.querySelector("button")?.focus();
        else if (menuOpen) menuButtonRef.current?.focus();
        else if (profileOpen) profileButtonRef.current?.focus();
        else if (notificationsOpen) notificationsButtonRef.current?.focus();
        closeMenus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [searchOpen, menuOpen, profileOpen, notificationsOpen]);

  useEffect(() => {
    closeMenus();
  }, [location.pathname, location.searchStr]);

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
    <header ref={headerRef} onClickCapture={(event) => { if (event.target instanceof Element && event.target.closest("a")) closeMenus(); }} className={`site-navbar fixed inset-x-0 top-0 z-40 ${scrolled || menuOpen || searchOpen || notificationsOpen || profileOpen ? "site-navbar--solid" : ""}`}>
      <div className="flex h-[68px] items-center gap-3 px-4 md:px-12 lg:gap-5">
        <button ref={menuButtonRef} className="shrink-0 rounded-sm p-1 text-foreground lg:hidden" onClick={() => { setMenuOpen((open) => !open); setSearchOpen(false); setProfileOpen(false); setNotificationsOpen(false); }} aria-expanded={menuOpen} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <Link to="/" aria-label="HOTFLIX — Início" className="shrink-0">
          <HotflixLogo className="text-[34px] md:text-[38px]" />
        </Link>
        <nav className="hidden shrink-0 items-center gap-5 lg:flex" aria-label="Navegação principal">
          {links.map((link) => {
            const active = location.pathname === link.to;
            return (
              <Link key={link.to} to={link.to} className={`nav-link whitespace-nowrap text-sm ${active ? "nav-link--active text-foreground" : "text-muted-foreground"}`}>
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-3 md:gap-5">
          <form onSubmit={submitSearch} className={`search-shell flex items-center border ${searchOpen ? "absolute inset-x-4 top-[76px] border-border bg-background px-2 shadow-lg xl:static xl:w-64" : "w-8 border-transparent"}`}>
            <button type="button" onClick={() => { setSearchOpen((open) => !open); setMenuOpen(false); setNotificationsOpen(false); setProfileOpen(false); }} className="shrink-0 p-1 text-foreground" aria-expanded={searchOpen} aria-label={searchOpen ? "Fechar busca" : "Abrir busca"}>
              {searchOpen ? <X size={20} /> : <Search size={21} />}
            </button>
            {searchOpen && (
              <input ref={searchRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Títulos, gente e gêneros" className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground" aria-label="Buscar títulos" />
            )}
          </form>
          <div className="relative hidden sm:block">
            <button ref={notificationsButtonRef} className="p-1 text-foreground" onClick={() => { setNotificationsOpen((open) => !open); setProfileOpen(false); setSearchOpen(false); setMenuOpen(false); }} aria-label="Notificações" aria-expanded={notificationsOpen}>
              <Bell size={21} />
            </button>
            {notificationsOpen && (
              <div className="popover-enter absolute right-0 top-10 w-80 border-t-2 border-foreground bg-popover/95 p-4 text-popover-foreground shadow-2xl backdrop-blur-xl">
                <p className="mb-3 text-sm font-semibold">Novidades</p>
                <Link to="/titulo/$id" params={{ id: "o-ultimo-mestre-do-ar" }} onClick={() => setNotificationsOpen(false)} className="block border-b border-border pb-3 text-sm hover:text-muted-foreground">
                  Avatar: O Último Mestre do Ar chegou ao catálogo.
                </Link>
              </div>
            )}
          </div>
          <div className="relative">
            <button ref={profileButtonRef} className="flex items-center gap-1" onClick={() => { setProfileOpen((open) => !open); setNotificationsOpen(false); setSearchOpen(false); setMenuOpen(false); }} aria-label="Menu do perfil" aria-expanded={profileOpen}>
              <img src={profile.url} alt="Perfil de Megan" className="size-8 rounded-sm object-cover" />
              <ChevronDown size={14} className={`hidden transition-transform duration-500 sm:block ${profileOpen ? "rotate-180" : ""}`} />
            </button>
            {profileOpen && (
              <div className="popover-enter absolute right-0 top-11 w-56 border border-border bg-popover/95 py-2 text-sm text-popover-foreground shadow-2xl backdrop-blur-xl">
                <p className="border-b border-border px-4 py-2 font-semibold">Megan</p>
                <Link to="/minha-lista" onClick={() => setProfileOpen(false)} className="block px-4 py-2 hover:underline">Minha lista</Link>
                <div className="mt-1 border-t border-border pt-1">
                  {profileLinks.map(({ href, label, icon: Icon }) => (
                    <a
                      key={href}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 hover:underline"
                    >
                      <Icon size={15} className="shrink-0" />
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {menuOpen && (
        <nav className="menu-enter grid max-h-[calc(100dvh-68px)] gap-1 overflow-y-auto border-t border-border bg-background px-4 py-4 lg:hidden" aria-label="Navegação móvel">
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
