"use server";

import { redirect } from "next/navigation";
import { authClient } from "../../../lib/supabase";
import { isRentalDate } from "../../../lib/rental-date";

export async function submitListing(form: FormData) {
  const client = await authClient();
  if (!client) redirect("/hesab?status=unavailable");
  const { data: { user } } = await client.auth.getUser();
  if (!user) redirect("/hesab");
  const field = (name: string) => String(form.get(name) ?? "").trim();
  const title = field("title"), location = field("location"), description = field("description");
  const kind = field("kind"), publisherType = field("publisher"), whatsapp = field("whatsapp");
  const price = Number(field("price")), rooms = Number(field("rooms")), area = Number(field("area"));
  const start = field("start"), end = field("end");
  if (!title || title.length > 90 || !location || location.length > 120 || !description || description.length > 3000
    || !["daily", "monthly"].includes(kind) || !["owner", "agent"].includes(publisherType)
    || !/^[1-9][0-9]{7,14}$/.test(whatsapp) || !Number.isFinite(price) || price < 0.01 || price >= 100000000
    || !Number.isInteger(rooms) || rooms < 1 || rooms > 99 || !Number.isInteger(area) || area < 1 || area > 2147483647
    || ((start || end) && (kind !== "daily" || !isRentalDate(start) || !isRentalDate(end) || start >= end))) {
    redirect("/elan-yerlesdir?status=invalid");
  }
  const { error } = await client.from("rent_listings").insert({
    publisher_type: publisherType, title, location, description, kind, price, rooms, area, whatsapp_number: whatsapp,
    unavailable_dates: start && end ? "{[" + start + "," + end + ")}" : "{}",
  });
  redirect(error ? "/elan-yerlesdir?status=failed" : "/elan-yerlesdir?status=submitted");
}
