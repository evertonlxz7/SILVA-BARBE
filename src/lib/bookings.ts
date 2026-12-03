import { supabase } from './supabase';
import { CONFIG, dateKey, slotsDoDia } from './config';

export interface Booking {
  date: string;
  time: string;
  barber: string;
  service: string;
  customer_name: string;
  customer_phone: string;
}

function slotDateAt(d: Date, time: string): Date {
  const [h, m] = time.split(':').map(Number);
  const dt = new Date(d);
  dt.setHours(h, m, 0, 0);
  return dt;
}

export async function fetchBookedKeys(): Promise<Set<string>> {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const end = new Date(today);
  end.setDate(today.getDate() + CONFIG.diasAFrente + 1);

  const { data, error } = await supabase
    .from('bookings')
    .select('date, time')
    .gte('date', dateKey(today))
    .lte('date', dateKey(end));

  if (error) throw error;
  return new Set((data ?? []).map((b) => `${b.date}|${b.time}`));
}

export function isSlotFree(d: Date, time: string, bookedKeys: Set<string>): boolean {
  if (!slotsDoDia(d).includes(time)) return false;
  if (slotDateAt(d, time) <= new Date()) return false;
  return !bookedKeys.has(`${dateKey(d)}|${time}`);
}

export async function insertBooking(b: Booking): Promise<{ ok: boolean; error?: string }> {
  const { error } = await supabase.from('bookings').insert(b);
  if (error) {
    if (error.code === '23505') {
      return { ok: false, error: 'Esse horário acabou de ser reservado. Escolha outro.' };
    }
    return { ok: false, error: 'Não foi possível reservar. Tente novamente.' };
  }
  return { ok: true };
}
