import { useEffect, useState } from 'react';
import { Menu, Scissors, X } from 'lucide-react';
import { CONFIG } from '@/lib/config';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    { href: '#servicos', label: 'Serviços' },
    { href: '#equipe', label: 'Equipe' },
    { href: '#contato', label: 'Contato' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || menuOpen ? 'border-b border-white/10 bg-night-950/95 backdrop-blur' : 'border-b border-transparent bg-transparent'}`}>
      <div className="container-page flex h-16 items-center justify-between">
        <a href="#topo" onClick={closeMenu} className="flex min-w-0 items-center gap-2.5">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gold-500/60 text-gold-400">
            <Scissors className="h-4 w-4" />
          </span>
          <span className="truncate font-display text-2xl tracking-wide text-white">{CONFIG.nome}</span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-stone-300 transition-colors hover:text-gold-400">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#agendar" onClick={closeMenu} className="rounded-full bg-gold-500 px-4 py-2 text-sm font-semibold text-night-950 transition-all hover:bg-gold-400 sm:px-5">
            Agendar
          </a>
          <button type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-stone-200 md:hidden">
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav className="border-t border-white/10 px-5 py-4 md:hidden">
          <div className="container-page flex flex-col gap-1 px-0">
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={closeMenu} className="rounded-lg px-3 py-3 text-sm font-medium text-stone-200 hover:bg-white/5 hover:text-gold-400">
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
