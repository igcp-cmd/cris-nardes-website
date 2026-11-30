import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { Menu, Search, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const logo = `${import.meta.env.BASE_URL}hero/logo-principal.webp`;

export default function EditorialHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [, setLocation] = useLocation();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const closeMenuBtnRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setLocation(`/noticias?busca=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setSearchQuery("");
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
        setIsSearchOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
      previousFocusRef.current = document.activeElement as HTMLElement;
      // Focus initially on the close button after rendering
      requestAnimationFrame(() => {
        closeMenuBtnRef.current?.focus();
      });
    } else {
      document.body.style.overflow = "";
      // Restore focus to what opened it
      if (previousFocusRef.current) {
        previousFocusRef.current.focus();
      }
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const handleDrawerKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Tab") {
      if (!drawerRef.current) return;
      const focusableElements = drawerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusableElements.length === 0) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    }
  };

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  return (
    <>
      {/* Faixa Utilitária Desktop (Rede) */}
      <div className="hidden h-9 border-b border-slate-100 bg-white text-primary md:block">
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-start gap-7 px-8 sm:px-10">
          <Link href="/" className="font-sans text-xs font-bold uppercase tracking-widest text-primary transition-colors hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 focus-visible:ring-offset-white">INÍCIO</Link>
          <a href="/#historia" className="font-sans text-xs font-bold uppercase tracking-widest text-primary transition-colors hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 focus-visible:ring-offset-white">HISTÓRIA</a>
          <a href="/#bandeiras" className="font-sans text-xs font-bold uppercase tracking-widest text-primary transition-colors hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 focus-visible:ring-offset-white">BANDEIRAS</a>
          <Link href="/noticias" className="font-sans text-xs font-bold uppercase tracking-widest text-primary transition-colors hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 focus-visible:ring-offset-white">NOTÍCIAS</Link>
          <a href="/#apoie" className="font-sans text-xs font-bold uppercase tracking-widest text-primary transition-colors hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 focus-visible:ring-offset-white">APOIE</a>
        </div>
      </div>

      <header className="sticky top-0 z-50 w-full bg-primary text-white shadow-sm">
        <div className="relative mx-auto flex h-[60px] max-w-[1200px] items-center justify-between px-4">
          {/* Left: Menu & Logo */}
          <div className={`items-center gap-2 sm:gap-4 ${isSearchOpen ? 'hidden sm:flex' : 'flex'}`}>
            <button
              onClick={() => setIsMenuOpen(true)}
              aria-expanded={isMenuOpen}
              aria-controls="editorial-nav-menu"
              aria-label="Abrir menu"
              className="flex items-center gap-2 rounded-sm text-white transition-colors hover:text-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
            >
              <Menu className="h-6 w-6" strokeWidth={2.5} />
              <span className="mt-[2px] hidden font-sans text-sm font-bold tracking-wider sm:block">MENU</span>
            </button>
            <Link href="/" className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary" aria-label="Ir para a página inicial">
              <img src={logo} alt="Cris Nardes" className="h-4 w-auto object-contain brightness-0 invert sm:h-7" />
            </Link>
          </div>

          {/* Center: Title */}
          <div className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center justify-center ${isSearchOpen ? 'hidden sm:flex' : 'flex'}`}>
            <Link 
              href="/noticias" 
              className="rounded-sm font-sans text-[26px] font-light tracking-wide text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary md:text-[28px]"
            >
              POLÍTICA
            </Link>
          </div>

          {/* Right: Search */}
          <div className={`flex items-center justify-end z-10 ${isSearchOpen ? 'w-full sm:w-auto' : ''}`}>
            <AnimatePresence mode="wait">
              {isSearchOpen ? (
                <motion.form 
                  id="editorial-search-form"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  onSubmit={handleSearch} 
                  className="flex w-full items-center overflow-hidden rounded-[3px] bg-white text-primary focus-within:ring-2 focus-within:ring-white focus-within:ring-offset-2 focus-within:ring-offset-primary sm:w-auto"
                >
                  <label htmlFor="search-input" className="sr-only">Buscar notícias</label>
                  <div className="flex items-center py-1.5 pl-3 pr-2">
                    <Search className="h-4 w-4 text-primary/70" />
                  </div>
                  <input 
                    id="search-input"
                    ref={searchInputRef}
                    type="text" 
                    placeholder="Buscar..." 
                    className="h-9 w-full flex-1 bg-transparent text-sm text-primary placeholder:text-slate-400 focus:outline-none sm:w-[200px]"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <button type="submit" className="sr-only">Confirmar busca</button>
                  <button 
                    type="button" 
                    onClick={() => setIsSearchOpen(false)} 
                    aria-label="Fechar busca"
                    className="py-1.5 pl-2 pr-3 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:bg-white/20"
                  >
                    <X className="h-4 w-4 text-primary" />
                  </button>
                </motion.form>
              ) : (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsSearchOpen(true)}
                  aria-expanded={isSearchOpen}
                  aria-controls="editorial-search-form"
                  aria-label="Abrir busca"
                  className="flex items-center gap-2 rounded-[3px] bg-[#004bb8] px-3 py-1.5 text-white transition-colors hover:bg-[#003f9c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                >
                  <Search className="h-[22px] w-[22px]" strokeWidth={2.5} />
                  <span className="mt-[2px] hidden font-sans text-sm font-bold tracking-wider sm:block">BUSCAR</span>
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* Accessible Menu Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              aria-label="Fechar menu overlay"
              className="fixed inset-0 z-50 block h-full w-full cursor-default bg-black/60 backdrop-blur-sm focus:outline-none"
            />
            <motion.div
              id="editorial-nav-menu"
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Menu principal"
              onKeyDown={handleDrawerKeyDown}
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 top-0 z-50 flex w-[280px] max-w-[85vw] flex-col bg-white shadow-2xl"
            >
              <div className="flex h-[60px] shrink-0 items-center justify-between bg-primary px-5 text-white">
                <span className="mt-[2px] font-sans font-bold tracking-widest">MENU</span>
                <button 
                  ref={closeMenuBtnRef}
                  onClick={() => setIsMenuOpen(false)} 
                  aria-label="Fechar menu"
                  className="rounded-sm transition-colors hover:text-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                >
                  <X className="h-6 w-6" strokeWidth={2.5} />
                </button>
              </div>
              <nav className="flex flex-col overflow-y-auto p-2">
                <Link href="/" className="rounded-md px-4 py-3 font-sans text-lg font-bold text-slate-800 transition-colors hover:bg-slate-100 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" onClick={() => setIsMenuOpen(false)}>Início da Campanha</Link>
                <div className="mx-4 my-2 h-px bg-slate-100" />
                <Link href="/noticias" className="rounded-md px-4 py-3 font-sans text-lg font-bold text-slate-800 transition-colors hover:bg-slate-100 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" onClick={() => setIsMenuOpen(false)}>Todas as Notícias</Link>
                <Link href="/noticias/moro-da-selo-de-aprovacao-a-lava-jato-de-cris-nardes-no-df" className="rounded-md px-4 py-3 font-sans text-lg font-bold text-slate-800 transition-colors hover:bg-slate-100 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" onClick={() => setIsMenuOpen(false)}>Destaque: Moro e Lava Jato</Link>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
