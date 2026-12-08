"use server";

import { redirect } from "next/navigation";
import { authClient } from "../../lib/supabase";
import { requireAdmin } from "./access";

export async function requestAdminLink(form: FormData) {
  const email = String(form.get("email") ?? "").trim();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) redirect("/admin/login?status=invalid");
  const client = await authClient();
  const origin = process.env.RENT_SITE_ORIGIN;
  if (!client || !origin) redirect("/admin/login?status=unavailable");
  const response = await client.auth.signInWithOtp({
    email,
    options: { shouldCreateUser: false, emailRedirectTo: new URL("/admin/callback", origin).href },
  });
  if (response.error?.status === 429) redirect("/admin/login?status=limited");
  redirect("/admin/login?status=sent");
}

export async function moderate(form: FormData) {
  const client = await requireAdmin();
  const id = String(form.get("id") ?? "");
  const action = String(form.get("decision") ?? "");
  const reason = String(form.get("reason") ?? "").trim();
  if (!/^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(id)) redirect("/admin?status=invalid");
  const state = action === "published" || action === "rejected" ? "pending" : "published";
  if (!["published", "rejected", "unpublished"].includes(action)) redirect("/admin?status=invalid");
  if (action === "rejected" && (!reason || reason.length > 1000)) redirect("/admin?status=reason");
  const { data, error } = await client.from("rent_listings").update({
    status: action,
    review_reason: action === "rejected" ? reason : null,
    published_at: action === "published" ? new Date().toISOString() : null,
  }).eq("id", id).eq("status", state).select("id").maybeSingle();
  redirect(error || !data ? "/admin?status=failed" : "/admin?status=updated");
}

export async function signOutAdmin() {
  const client = await requireAdmin();
  await client.auth.signOut();
  redirect("/admin/login");
}
