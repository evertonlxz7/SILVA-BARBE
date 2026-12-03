import { CONFIG, brl } from '@/lib/config';

export default function Services() {
  return (
    <section id="servicos" className="py-24">
      <div className="container-page">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold-500">
          Serviços
        </p>
        <h2 className="mt-3 font-display text-5xl text-white sm:text-6xl">
          Escolha e reserve em segundos
        </h2>
        <p className="mt-4 max-w-lg text-stone-400">
          Preços claros, tempo respeitado.
        </p>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CONFIG.servicos.map((s) => (
            <article
              key={s.id}
              className="group flex flex-col rounded-2xl border border-white/10 bg-night-900 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/50 hover:shadow-xl hover:shadow-black/40"
            >
              <h3 className="font-display text-3xl tracking-wide text-white">
                {s.nome}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-400">{s.desc}</p>
              <div className="mt-6 flex items-end justify-between border-t border-white/10 pt-4">
                <span className="font-display text-2xl text-gold-400">{brl(s.preco)}</span>
                <span className="text-xs text-stone-500">{s.dur}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
