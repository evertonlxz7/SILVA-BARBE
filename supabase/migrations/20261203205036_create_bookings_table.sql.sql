/*
# Create bookings table for Barbearia Silva

1. New Tables
- `bookings`
  - `id` (uuid, primary key)
  - `date` (date, not null) — appointment day, e.g. 2026-12-05
  - `time` (text, not null) — appointment time slot, e.g. "14:30"
  - `barber` (text, not null) — barber name or "Sem preferência"
  - `service` (text, not null) — service name, e.g. "Corte"
  - `customer_name` (text, not null)
  - `customer_phone` (text, not null)
  - `created_at` (timestamptz, default now())
- Unique index on (date, time, barber) so the same slot cannot be double-booked.

2. Security
- Enable RLS on `bookings`.
- Grant SELECT/INSERT to anon + authenticated (no sign-in in this app).
- Policies: anyone can read booked slots (needed to show availability);
  anyone can insert a booking; no updates or deletes from the client.
*/

CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  date date NOT NULL,
  time text NOT NULL,
  barber text NOT NULL,
  service text NOT NULL,
  customer_name text NOT NULL,
  customer_phone text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS bookings_slot_unique
  ON bookings (date, time, barber);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON bookings TO anon, authenticated;

DROP POLICY IF EXISTS "anyone can view bookings" ON bookings;
CREATE POLICY "anyone can view bookings"
ON bookings FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "anyone can create booking" ON bookings;
CREATE POLICY "anyone can create booking"
ON bookings FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(customer_name) >= 2
  AND length(customer_phone) >= 8
  AND time ~ '^[0-9]{2}:[0-9]{2}$'
  AND date >= CURRENT_DATE
);

ALTER TABLE bookings REPLICA IDENTITY FULL;
