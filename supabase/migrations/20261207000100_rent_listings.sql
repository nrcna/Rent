begin;

create table public.rent_admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

alter table public.rent_admins enable row level security;
revoke all on public.rent_admins from public, anon, authenticated;
grant select on public.rent_admins to authenticated;

create policy "Admin can verify own membership"
  on public.rent_admins for select to authenticated
  using (user_id = (select auth.uid()));

create table public.rent_listings (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  publisher_type text not null check (publisher_type in ('owner', 'agent')),
  title text not null check (char_length(btrim(title)) between 1 and 90),
  location text not null check (char_length(btrim(location)) between 1 and 120),
  description text not null check (char_length(btrim(description)) between 1 and 3000),
  kind text not null check (kind in ('daily', 'monthly')),
  price numeric(10,2) not null check (price > 0 and price <> 'NaN'::numeric),
  rooms smallint not null check (rooms between 1 and 99),
  area integer not null check (area > 0),
  whatsapp_number text not null check (whatsapp_number ~ '^[1-9][0-9]{7,14}$'),
  unavailable_dates datemultirange not null default '{}'::datemultirange,
  status text not null default 'pending'
    check (status in ('pending', 'published', 'rejected', 'unpublished')),
  review_reason text check (char_length(btrim(review_reason)) between 1 and 1000),
  created_at timestamptz not null default now(),
  published_at timestamptz,
  check ((status = 'rejected') = (review_reason is not null)),
  check ((status = 'published') = (published_at is not null)),
  check (kind = 'daily' or isempty(unavailable_dates))
);

create index rent_listings_owner_idx on public.rent_listings (owner_id);
create index rent_listings_status_idx on public.rent_listings (status, created_at desc);
create index rent_listings_public_idx on public.rent_listings (published_at desc)
  where status = 'published';

alter table public.rent_listings enable row level security;
revoke all on public.rent_listings from public, anon, authenticated;
grant select on public.rent_listings to authenticated;
grant insert (publisher_type, title, location, description, kind, price, rooms,
              area, whatsapp_number, unavailable_dates)
  on public.rent_listings to authenticated;
grant update (status, review_reason, published_at) on public.rent_listings to authenticated;

create policy "Owner or admin can read submissions"
  on public.rent_listings for select to authenticated
  using (owner_id = (select auth.uid()) or exists (select 1 from public.rent_admins));

create policy "Owner can submit pending listings"
  on public.rent_listings for insert to authenticated
  with check (owner_id = (select auth.uid()) and status = 'pending');

create policy "Admin can moderate listings"
  on public.rent_listings for update to authenticated
  using (exists (select 1 from public.rent_admins))
  with check (exists (select 1 from public.rent_admins));

-- The public projection exposes only fields needed to display published listings.
create view public.rent_public_listings with (security_barrier = true) as
select id, title, location, description, kind, price, rooms, area,
       whatsapp_number, unavailable_dates, published_at
from public.rent_listings
where status = 'published';

revoke all on public.rent_public_listings from public, anon, authenticated;
grant select on public.rent_public_listings to anon, authenticated;

commit;
