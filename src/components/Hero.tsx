import { Clock, MapPin } from 'lucide-react';
import { CONFIG } from '@/lib/config';
import logo from '@/assets/WhatsApp_Image_2026-12-03_at_16.16.40.jpeg';

export default function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden bg-night-950 pt-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_30%,rgba(201,162,77,0.14),transparent_34%)]" />
      <div className="container-page relative grid min-h-[calc(100vh-4rem)] items-center gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
        <div>
          <p className="mb-4 flex items-center gap-2 text-sm font-medium uppercase tracking-[0.2em] text-gold-400">
            <MapPin className="h-4 w-4" /> Varjão, Brasília - DF
          </p>
          <h1 className="max-w-2xl font-display text-6xl leading-[1.05] text-white sm:text-7xl md:text-8xl">
            {CONFIG.nome}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-300 sm:text-lg">
            {CONFIG.frase} Corte, barba e cuidados masculinos com hora marcada — agende online em poucos cliques.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#agendar" className="rounded-full bg-gold-500 px-8 py-3.5 text-center font-semibold text-night-950 transition-all hover:bg-gold-400 hover:shadow-xl hover:shadow-gold-500/25">
              Agendar horário
            </a>
            <a href="#servicos" className="rounded-full border border-white/25 px-8 py-3.5 text-center font-semibold text-white transition-colors hover:border-gold-400 hover:text-gold-400">
              Ver serviços
            </a>
          </div>
          <p className="mt-8 flex items-center gap-2 text-sm text-stone-400">
            <Clock className="h-4 w-4 text-gold-500" /> {CONFIG.horario}
          </p>
        </div>
        <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
          <div className="absolute -inset-3 rounded-[2rem] border border-gold-500/20" />
          <img src={logo} alt="Logo da Barbearia Silva" className="relative aspect-square w-full rounded-[1.75rem] object-contain shadow-2xl shadow-black/50" />
          <div className="absolute bottom-5 left-5 rounded-xl border border-white/10 bg-night-950/90 px-4 py-3 backdrop-blur">
            <p className="font-display text-2xl tracking-wide text-white">Desde 2025</p>
            <p className="text-xs text-gold-400">Tradição e estilo</p>
          </div>
        </div>
      </div>
    </section>
  );
}
