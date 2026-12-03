import pedroPhoto from '@/assets/a677f882-c7e7-4d0d-a7bf-0372094b6a68.jpg';

export const CONFIG = {
  nome: 'Barbearia Silva',
  frase: 'Tradição, corte preciso e barba impecável.',
  whatsapp: '5561993112404',
  instagram: '@silva.barberclub',
  endereco: 'Varjão, Brasília - DF',
  horario: 'Seg a Sáb: 14h às 21h',
  intervaloMin: 30,
  diasAFrente: 21,
  servicos: [
    { id: 'corte', nome: 'Corte', desc: 'Tesoura ou máquina, finalizado com pomada.', preco: 25, dur: '20 a 30 min' },
    { id: 'barba', nome: 'Barba', desc: 'Toalha quente, navalha e hidratação.', preco: 5, dur: '30 min' },
    { id: 'combo', nome: 'Corte + Barba', desc: 'O pacote completo.', preco: 30, dur: '40 min' },
    { id: 'sobr', nome: 'Sobrancelha', desc: 'Alinhamento na navalha.', preco: 5, dur: '15 min' },
  ],
  barbeiros: [{ nome: 'Pedro', cargo: 'Barbeiro', foto: pedroPhoto }],
  depoimentos: [
    { t: 'O melhor corte que já fiz. Pontualidade e capricho de verdade.', a: 'Marcos V.' },
    { t: 'Ambiente tranquilo e agendamento sem complicação. Virei cliente fixo.', a: 'André L.' },
    { t: 'A barba ficou perfeita. Atendimento nota dez do começo ao fim.', a: 'Thiago R.' },
  ],
};

export const brl = (value: number) =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export const DN = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
export const MN = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
export const pad = (value: number) => String(value).padStart(2, '0');
export const dateKey = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const expediente: Record<number, [number, number]> = {
  1: [14, 21],
  2: [14, 21],
  3: [14, 21],
  4: [14, 21],
  5: [14, 21],
  6: [14, 21],
};

export function slotsDoDia(date: Date): string[] {
  const schedule = expediente[date.getDay()];
  if (!schedule) return [];
  const slots: string[] = [];
  for (let minutes = schedule[0] * 60; minutes + CONFIG.intervaloMin <= schedule[1] * 60; minutes += CONFIG.intervaloMin) {
    slots.push(`${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`);
  }
  return slots;
}
