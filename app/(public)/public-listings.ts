import { createClient } from "@supabase/supabase-js";
import { supabaseConfig } from "../../lib/supabase";
import { listings, type Listing } from "./data";

const fields = "id,title,location,kind,price,rooms,area,description,whatsapp_number,unavailable_dates";
type PublicRow = {
  id: string; title: string; location: string; kind: Listing["kind"]; price: number;
  rooms: number; area: number; description: string; whatsapp_number: string; unavailable_dates: string;
};

function client() {
  const config = supabaseConfig();
  return config ? createClient(config.url, config.key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }) },
  }) : null;
}

function toListing(row: PublicRow): Listing {
  return {
    id: row.id, title: row.title, place: row.location, kind: row.kind, price: row.price,
    rooms: row.rooms, area: row.area, description: row.description,
    whatsapp: row.whatsapp_number, unavailable: row.unavailable_dates,
  };
}

export async function loadListings(limit?: number): Promise<Listing[]> {
  const supabase = client();
  if (!supabase) return listings.slice(0, limit ?? listings.length);
  const result = [];
  const pageSize = 200;
  for (let offset = 0; ; offset += pageSize) {
    const size = limit ? Math.min(pageSize, limit - offset) : pageSize;
    const { data, error } = await supabase.from("rent_public_listings").select(fields)
      .order("published_at", { ascending: false }).order("id").range(offset, offset + size - 1);
    if (error) throw new Error("İctimai elanlar yüklənmədi.");
    result.push(...(data as PublicRow[]).map(toListing));
    if (data.length < size || (limit && result.length >= limit)) return result;
  }
}

export async function loadListing(id: string): Promise<Listing | undefined> {
  const supabase = client();
  if (!supabase) return listings.find(item => item.id === id);
  if (!/^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(id)) return undefined;
  const { data, error } = await supabase.from("rent_public_listings").select(fields).eq("id", id).maybeSingle();
  if (error) throw new Error("Elan yüklənmədi.");
  return data ? toListing(data as PublicRow) : undefined;
}

export function unavailableRanges(item: Listing) {
  if (item.closed) return [item.closed];
  return Array.from((item.unavailable ?? "").matchAll(/\[(\d{4}-\d{2}-\d{2}),(\d{4}-\d{2}-\d{2})\)/g),
    ([, start, end]) => [start, end]);
}
