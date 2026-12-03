import { Scissors } from 'lucide-react';
import { CONFIG } from '@/lib/config';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="container-page flex flex-wrap items-center justify-between gap-4 text-sm text-stone-500">
        <span className="flex items-center gap-2 font-display text-xl tracking-wide text-white">
          <Scissors className="h-4 w-4 text-gold-500" /> {CONFIG.nome}
        </span>
        <span>{CONFIG.instagram}</span>
        <span>© {new Date().getFullYear()} Todos os direitos reservados</span>
      </div>
    </footer>
  );
}
