import { Clock, Instagram, MapPin, MessageCircle } from 'lucide-react';
import { CONFIG } from '@/lib/config';

export default function Contact() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONFIG.endereco)}`;
  const waUrl = `https://wa.me/${CONFIG.whatsapp}`;

  return (
    <section id="contato" className="bg-night-900 py-24">
      <div className="container-page">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold-500">Contato</p>
        <h2 className="mt-3 font-display text-5xl text-white sm:text-6xl">Onde estamos</h2>
        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-[1.2fr_1fr]">
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="group flex min-h-72 flex-col justify-between rounded-2xl border border-white/10 bg-night-800 p-8 transition-colors hover:border-gold-500/50">
            <MapPin className="h-8 w-8 text-gold-400" />
            <div>
              <p className="font-display text-4xl tracking-wide text-white">{CONFIG.endereco}</p>
              <p className="mt-2 text-sm text-gold-400">Ver no Google Maps</p>
            </div>
          </a>
          <div className="flex flex-col justify-center gap-6 rounded-2xl border border-white/10 bg-night-800 p-8">
            <div>
              <p className="flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-stone-400"><Clock className="h-4 w-4 text-gold-500" /> Horário</p>
              <p className="mt-1.5 text-white">{CONFIG.horario}</p>
            </div>
            <div>
              <p className="flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-stone-400"><MessageCircle className="h-4 w-4 text-gold-500" /> WhatsApp</p>
              <a href={waUrl} target="_blank" rel="noopener noreferrer" className="mt-1.5 block text-gold-400 hover:underline">Chamar agora</a>
            </div>
            <div>
              <p className="flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-stone-400"><Instagram className="h-4 w-4 text-gold-500" /> Instagram</p>
              <a href={`https://instagram.com/${CONFIG.instagram.replace('@', '')}`} target="_blank" rel="noopener noreferrer" className="mt-1.5 block text-gold-400 hover:underline">{CONFIG.instagram}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
