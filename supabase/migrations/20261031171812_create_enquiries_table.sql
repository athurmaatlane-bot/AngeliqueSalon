/*
# Create enquiries table (single-tenant, public submissions)

1. Purpose
   - Stores booking/enquiry form submissions from the Angelique beauty salon website.
   - The site has no sign-in, so submissions come from anonymous visitors via the
     anon-key Supabase client.

2. New Tables
   - `enquiries`
     - `id` (uuid, primary key)
     - `full_name` (text, not null) — visitor's name
     - `email` (text, not null) — visitor's email
     - `phone` (text) — visitor's phone number (optional)
     - `service` (text) — which service the visitor is interested in
     - `preferred_date` (date) — requested appointment date (optional)
     - `message` (text) — free-text additional message (optional)
     - `submitted_at` (timestamptz, default now()) — when the enquiry was made

3. Security
   - Enable RLS on `enquiries`.
   - Grant INSERT only to `anon` + `authenticated` (the form only writes).
   - No SELECT/UPDATE/DELETE grants for anon/authenticated — submissions are
     private to the business owner (read via the Supabase dashboard / service role).
   - INSERT policy allows anyone to submit (intentional public write),
     documented as such. No ownership check applies because there is no sign-in.
*/

CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text,
  service text,
  preferred_date date,
  message text,
  submitted_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;

-- Only INSERT is granted to anon/authenticated. The owner reads via dashboard/service_role.
GRANT INSERT ON enquiries TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_enquiries" ON enquiries;
CREATE POLICY "anon_insert_enquiries" ON enquiries FOR INSERT
  TO anon, authenticated WITH CHECK (true);
