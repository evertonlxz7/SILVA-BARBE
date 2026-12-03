import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, CalendarDays, Check, CheckCircle2, Scissors, User } from 'lucide-react';
import { CONFIG, DN, MN, brl, dateKey, pad, slotsDoDia } from '@/lib/config';
import { fetchBookedKeys, insertBooking, isSlotFree } from '@/lib/bookings';

type Step = 0 | 1 | 2 | 3 | 4;

interface FormState {
  svc: string | null;
  bar: string;
  date: string | null;
  time: string | null;
  nome: string;
  tel: string;
}

const STEP_ICONS = [Scissors, User, CalendarDays, Check];

export default function Booking() {
  const [step, setStep] = useState<Step>(0);
  const [form, setForm] = useState<FormState>({
    svc: null,
    bar: 'Sem preferência',
    date: null,
    time: null,
    nome: '',
    tel: '',
  });
  const [booked, setBooked] = useState<Set<string> | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [err, setErr] = useState('');
  const [confirming, setConfirming] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    fetchBookedKeys()
      .then(setBooked)
      .catch(() => setLoadError(true));
  }, []);

  const days = useMemo(() => {
    const out: Date[] = [];
    const t = new Date();
    t.setHours(0, 0, 0, 0);
    for (let i = 0; i < CONFIG.diasAFrente; i++) {
      const d = new Date(t);
      d.setDate(t.getDate() + i);
      out.push(d);
    }
    return out;
  }, []);

  const selDate = form.date ? new Date(`${form.date}T00:00`) : null;
  const times = selDate ? slotsDoDia(selDate) : [];
  const svc = CONFIG.servicos.find((s) => s.id === form.svc) ?? null;

  const update = (patch: Partial<FormState>) => setForm((f) => ({ ...f, ...patch }));

  const waLink = (msg: string) =>
    `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;

  async function confirm() {
    if (!selDate || !form.time || !svc) return;
    setConfirming(true);
    setErr('');
    const res = await insertBooking({
      date: form.date!,
      time: form.time,
      barber: form.bar,
      service: svc.nome,
      customer_name: form.nome,
      customer_phone: form.tel,
    });
    if (!res.ok) {
      setErr(res.error ?? 'Erro ao reservar.');
      setConfirming(false);
      fetchBookedKeys().then(setBooked).catch(() => {});
      return;
    }
    const msg = `Olá, ${CONFIG.nome}! Quero confirmar meu agendamento:\n\nServiço: ${svc.nome}\nBarbeiro: ${form.bar}\nData: ${pad(selDate.getDate())}/${pad(selDate.getMonth() + 1)}/${selDate.getFullYear()} (${DN[selDate.getDay()]})\nHorário: ${form.time}\nNome: ${form.nome}\nWhatsApp: ${form.tel}`;
    window.open(waLink(msg), '_blank', 'noopener');
    setConfirming(false);
    setDone(true);
  }

  function next() {
    setErr('');
    if (step === 3) {
      if (form.nome.trim().length < 2) {
        setErr('Informe seu nome.');
        return;
      }
      if (form.tel.replace(/\D/g, '').length < 10) {
        setErr('Informe um WhatsApp válido com DDD.');
        return;
      }
      update({ nome: form.nome.trim(), tel: form.tel.trim() });
    }
    setStep((s) => (s + 1) as Step);
  }

  function back() {
    setErr('');
    setStep((s) => Math.max(0, s - 1) as Step);
  }

  function reset() {
    setForm({ svc: null, bar: 'Sem preferência', date: null, time: null, nome: '', tel: '' });
    setDone(false);
    setStep(0);
  }

  const navBtn =
    'rounded-full px-7 py-3 font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-40';

  const stepLabels = ['Serviço', 'Barbeiro', 'Dia e hora', 'Seus dados'];

  return (
    <section id="agendar" className="py-24">
      <div className="container-page">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold-500">
          Agendamento
        </p>
        <h2 className="mt-3 font-display text-5xl text-white sm:text-6xl">
          Agende seu horário
        </h2>
        <p className="mt-4 max-w-lg text-stone-400">
          Poucos cliques e pronto. A confirmação chega pelo WhatsApp.
        </p>

        {done ? (
          <div className="mx-auto mt-12 max-w-xl rounded-2xl border border-white/10 bg-night-900 p-10 text-center">
            <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-400" />
            <h3 className="mt-5 font-display text-4xl text-white">Horário reservado</h3>
            <p className="mt-3 text-sm leading-relaxed text-stone-400">
              {svc?.nome} com {form.bar},{' '}
              {selDate && `${DN[selDate.getDay()]} ${pad(selDate.getDate())}/${pad(selDate.getMonth() + 1)}`}{' '}
              às {form.time}. Se o WhatsApp não abriu, toque no botão abaixo para enviar a
              mensagem.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3">
              <a
                href={waLink(
                  `Olá, ${CONFIG.nome}! Confirmei meu agendamento: ${svc?.nome}, ${form.date} às ${form.time}.`,
                )}
                target="_blank"
                rel="noopener"
                className={`${navBtn} bg-gold-500 text-night-950 hover:bg-gold-400`}
              >
                Enviar no WhatsApp
              </a>
              <button onClick={reset} className="text-sm text-stone-400 underline-offset-4 hover:text-gold-400 hover:underline">
                Novo agendamento
              </button>
            </div>
          </div>
        ) : (
          <div className="mx-auto mt-12 max-w-xl">
            <ol className="mb-8 flex items-center justify-between">
              {stepLabels.map((label, i) => {
                const Icon = STEP_ICONS[i];
                const active = i === step;
                const passed = i < step;
                return (
                  <li key={label} className="flex flex-1 items-center">
                    <div className="flex flex-col items-center gap-1.5">
                      <span
                        className={`grid h-10 w-10 place-items-center rounded-full border transition-colors ${
                          active
                            ? 'border-gold-500 bg-gold-500 text-night-950'
                            : passed
                              ? 'border-gold-500/60 text-gold-400'
                              : 'border-white/15 text-stone-500'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span
                        className={`hidden text-[11px] font-medium sm:block ${
                          active ? 'text-gold-400' : 'text-stone-500'
                        }`}
                      >
                        {label}
                      </span>
                    </div>
                    {i < stepLabels.length - 1 && (
                      <span
                        className={`mx-2 h-px flex-1 ${
                          passed ? 'bg-gold-500/60' : 'bg-white/10'
                        }`}
                      />
                    )}
                  </li>
                );
              })}
            </ol>

            <div className="rounded-2xl border border-white/10 bg-night-900 p-6 sm:p-8">
              {loadError && (
                <p className="mb-6 flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
                  <AlertCircle className="h-4 w-4" /> Não foi possível carregar a agenda.
                  Verifique sua conexão e recarregue a página.
                </p>
              )}

              {step === 0 && (
                <div>
                  <h3 className="font-display text-3xl text-white">Qual serviço?</h3>
                  <div className="mt-5 grid gap-3">
                    {CONFIG.servicos.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => update({ svc: s.id })}
                        aria-pressed={form.svc === s.id}
                        className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4 text-left transition-all ${
                          form.svc === s.id
                            ? 'border-gold-500 bg-gold-500/10'
                            : 'border-white/10 hover:border-white/25'
                        }`}
                      >
                        <span>
                          <span className="block font-medium text-white">{s.nome}</span>
                          <span className="text-xs text-stone-400">{s.desc}</span>
                        </span>
                        <span className="ml-4 shrink-0 text-sm text-gold-400">
                          {brl(s.preco)} · {s.dur}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 1 && (
                <div>
                  <h3 className="font-display text-3xl text-white">Com quem?</h3>
                  <div className="mt-5 grid gap-3">
                    {['Sem preferência', ...CONFIG.barbeiros.map((b) => b.nome)].map((n) => (
                      <button
                        key={n}
                        onClick={() => update({ bar: n })}
                        aria-pressed={form.bar === n}
                        className={`rounded-xl border p-4 text-left font-medium transition-all ${
                          form.bar === n
                            ? 'border-gold-500 bg-gold-500/10 text-white'
                            : 'border-white/10 text-stone-300 hover:border-white/25'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h3 className="font-display text-3xl text-white">Escolha dia e horário</h3>
                  <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
                    {days.map((d) => {
                      const k = dateKey(d);
                      const anyFree =
                        booked !== null &&
                        slotsDoDia(d).some((t) => isSlotFree(d, t, booked));
                      return (
                        <button
                          key={k}
                          disabled={!anyFree}
                          onClick={() => update({ date: k, time: null })}
                          aria-pressed={form.date === k}
                          className={`flex w-16 shrink-0 flex-col items-center rounded-xl border py-3 transition-all ${
                            form.date === k
                              ? 'border-gold-500 bg-gold-500/10 text-white'
                              : anyFree
                                ? 'border-white/10 text-stone-300 hover:border-white/25'
                                : 'cursor-not-allowed border-white/5 text-stone-600'
                          }`}
                        >
                          <small className="text-[10px] uppercase">{DN[d.getDay()]}</small>
                          <b className="text-lg">{d.getDate()}</b>
                          <small className="text-[10px]">{MN[d.getMonth()]}</small>
                        </button>
                      );
                    })}
                  </div>

                  {selDate && (
                    <div className="mt-5 grid grid-cols-4 gap-2 sm:grid-cols-5">
                      {times.map((t) => {
                        const free = booked !== null && isSlotFree(selDate, t, booked);
                        return (
                          <button
                            key={t}
                            disabled={!free}
                            onClick={() => update({ time: t })}
                            aria-pressed={form.time === t}
                            className={`rounded-lg border py-2.5 text-sm font-medium transition-all ${
                              form.time === t
                                ? 'border-gold-500 bg-gold-500 text-night-950'
                                : free
                                  ? 'border-white/10 text-stone-300 hover:border-gold-500/50'
                                  : 'cursor-not-allowed border-white/5 text-stone-600 line-through'
                            }`}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                  )}
                  {!selDate && (
                    <p className="mt-5 text-sm text-stone-500">
                      Selecione um dia para ver os horários livres. Horários riscados já
                      estão ocupados.
                    </p>
                  )}
                </div>
              )}

              {step === 3 && (
                <div>
                  <h3 className="font-display text-3xl text-white">Seus dados</h3>
                  <label className="mt-5 block text-sm font-medium text-stone-300" htmlFor="bk-nome">
                    Nome
                  </label>
                  <input
                    id="bk-nome"
                    autoComplete="name"
                    value={form.nome}
                    onChange={(e) => update({ nome: e.target.value })}
                    placeholder="Seu nome"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-night-800 px-4 py-3 text-white placeholder:text-stone-500 focus:border-gold-500 focus:outline-none"
                  />
                  <label className="mt-4 block text-sm font-medium text-stone-300" htmlFor="bk-tel">
                    WhatsApp
                  </label>
                  <input
                    id="bk-tel"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={form.tel}
                    onChange={(e) => update({ tel: e.target.value })}
                    placeholder="(61) 99999-9999"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-night-800 px-4 py-3 text-white placeholder:text-stone-500 focus:border-gold-500 focus:outline-none"
                  />
                </div>
              )}

              {step === 4 && (
                <div>
                  <h3 className="font-display text-3xl text-white">Confirme seu agendamento</h3>
                  <dl className="mt-5 divide-y divide-white/10 rounded-xl border border-white/10">
                    {[
                      ['Serviço', svc ? `${svc.nome} (${brl(svc.preco)})` : ''],
                      ['Barbeiro', form.bar],
                      [
                        'Data',
                        selDate
                          ? `${DN[selDate.getDay()]}, ${pad(selDate.getDate())}/${pad(selDate.getMonth() + 1)}`
                          : '',
                      ],
                      ['Horário', form.time ?? ''],
                      ['Cliente', `${form.nome} · ${form.tel}`],
                    ].map(([k, v]) => (
                      <div key={k} className="flex justify-between px-4 py-3 text-sm">
                        <dt className="text-stone-400">{k}</dt>
                        <dd className="font-medium text-white">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-4 text-xs leading-relaxed text-stone-500">
                    Ao confirmar, o horário fica reservado e abrimos o WhatsApp com a
                    mensagem pronta para enviar.
                  </p>
                </div>
              )}

              {err && (
                <p className="mt-4 flex items-center gap-2 text-sm text-red-400">
                  <AlertCircle className="h-4 w-4" /> {err}
                </p>
              )}

              <div className="mt-8 flex items-center justify-between">
                {step > 0 ? (
                  <button
                    onClick={back}
                    className="rounded-full border border-white/20 px-7 py-3 font-semibold text-stone-300 transition-colors hover:border-gold-400 hover:text-gold-400"
                  >
                    Voltar
                  </button>
                ) : (
                  <span />
                )}
                {step < 4 ? (
                  <button
                    onClick={next}
                    disabled={
                      (step === 0 && !form.svc) ||
                      (step === 1 && !form.bar) ||
                      (step === 2 && !(form.date && form.time)) ||
                      booked === null
                    }
                    className={`${navBtn} bg-gold-500 text-night-950 hover:bg-gold-400`}
                  >
                    {step === 3 ? 'Revisar' : 'Continuar'}
                  </button>
                ) : (
                  <button
                    onClick={confirm}
                    disabled={confirming || booked === null}
                    className={`${navBtn} bg-emerald-500 text-night-950 hover:bg-emerald-400`}
                  >
                    {confirming ? 'Reservando...' : 'Confirmar pelo WhatsApp'}
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
