-- Inquiry storage for the agency website.
-- Access model: the website server writes with the Supabase SECRET key (bypasses RLS).
-- The public (anon) and logged-in (authenticated) roles get NO access at all, so nobody
-- holding the publishable key can read, list, insert, update or delete inquiries.

create table if not exists public.inquiries (
  id                  uuid primary key default gen_random_uuid(),
  created_at          timestamptz not null default now(),
  status              text not null default 'new'
                        check (status in ('new', 'contacted', 'qualified', 'closed', 'spam')),
  name                text not null check (char_length(name) between 1 and 100),
  email               text not null check (char_length(email) between 3 and 254),
  phone               text check (phone is null or char_length(phone) <= 30),
  business_name       text check (business_name is null or char_length(business_name) <= 120),
  project_type        text not null check (char_length(project_type) between 1 and 50),
  budget              text check (budget is null or char_length(budget) <= 50),
  timeline            text check (timeline is null or char_length(timeline) <= 50),
  existing_website    text check (existing_website is null or char_length(existing_website) <= 300),
  requirements        text not null check (char_length(requirements) between 10 and 3000),
  privacy_accepted_at timestamptz not null default now(),
  -- HMAC-SHA256 of the visitor IP (hex). Used only for rate limiting; the raw IP is never stored.
  ip_hash             text check (ip_hash is null or char_length(ip_hash) = 64)
);

create index if not exists inquiries_ip_hash_created_at_idx
  on public.inquiries (ip_hash, created_at desc);
create index if not exists inquiries_created_at_idx
  on public.inquiries (created_at desc);

alter table public.inquiries enable row level security;

-- No policies are created on purpose: with RLS enabled and no policy, anon/authenticated are denied.
-- The explicit revoke removes Supabase's default table grants as a second layer of protection.
revoke all on table public.inquiries from anon, authenticated;
