create schema if not exists rent_private;

-- Synchronize the public fields in the same transaction as moderation.
create table public.rent_published_listing_data (
  id uuid primary key references public.rent_listings(id) on delete cascade,
  title text not null,
  location text not null,
  description text not null,
  kind text not null,
  price numeric(10,2) not null,
  rooms smallint not null,
  area integer not null,
  whatsapp_number text not null,
  unavailable_dates datemultirange not null,
  published_at timestamptz not null
);

alter table public.rent_published_listing_data enable row level security;
revoke all on public.rent_published_listing_data from public, anon, authenticated;
grant select on public.rent_published_listing_data to anon, authenticated;
create policy "Anyone can read published listing fields"
  on public.rent_published_listing_data for select to anon, authenticated
  using (true);

create function rent_private.sync_published_listing()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  if new.status = 'published' then
    insert into public.rent_published_listing_data (
      id, title, location, description, kind, price, rooms, area,
      whatsapp_number, unavailable_dates, published_at
    ) values (
      new.id, new.title, new.location, new.description, new.kind, new.price,
      new.rooms, new.area, new.whatsapp_number, new.unavailable_dates, new.published_at
    )
    on conflict (id) do update set
      title = excluded.title, location = excluded.location,
      description = excluded.description, kind = excluded.kind, price = excluded.price,
      rooms = excluded.rooms, area = excluded.area, whatsapp_number = excluded.whatsapp_number,
      unavailable_dates = excluded.unavailable_dates, published_at = excluded.published_at;
  elsif tg_op = 'UPDATE' then
    delete from public.rent_published_listing_data where id = new.id;
  end if;
  return new;
end;
$$;

revoke all on function rent_private.sync_published_listing() from public, anon, authenticated;

-- Block writes between the backfill and activation of the synchronization trigger.
lock table public.rent_listings in share row exclusive mode;

insert into public.rent_published_listing_data (
  id, title, location, description, kind, price, rooms, area,
  whatsapp_number, unavailable_dates, published_at
)
select id, title, location, description, kind, price, rooms, area,
       whatsapp_number, unavailable_dates, published_at
from public.rent_listings
where status = 'published';

create trigger rent_sync_published_listing
after insert or update on public.rent_listings
for each row execute function rent_private.sync_published_listing();

create or replace view public.rent_public_listings
with (security_invoker = true, security_barrier = true) as
select id, title, location, description, kind, price, rooms, area,
       whatsapp_number, unavailable_dates, published_at
from public.rent_published_listing_data;
