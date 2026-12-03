import { Quote } from 'lucide-react';
import { CONFIG } from '@/lib/config';

export default function Team() {
  return (
    <section id="equipe" className="bg-night-900 py-24">
      <div className="container-page">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold-500">
          Equipe
        </p>
        <h2 className="mt-3 font-display text-5xl text-white sm:text-6xl">
          Profissionais que cuidam de cada detalhe
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CONFIG.barbeiros.map((b) => (
            <article
              key={b.nome}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-night-800"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={b.foto}
                  alt={`Barbeiro ${b.nome}`}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                />
              </div>
              <div className="p-5">
                <h3 className="font-display text-3xl tracking-wide text-white">{b.nome}</h3>
                <p className="text-sm text-gold-400">{b.cargo}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-3">
          {CONFIG.depoimentos.map((d) => (
            <figure key={d.a} className="rounded-2xl border border-white/10 bg-night-800 p-7">
              <Quote className="h-6 w-6 text-gold-500" />
              <blockquote className="mt-4 leading-relaxed text-stone-300">
                “{d.t}”
              </blockquote>
              <figcaption className="mt-4 text-sm font-medium text-gold-400">
                {d.a}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
