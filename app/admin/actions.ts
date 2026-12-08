"use server";

import { redirect } from "next/navigation";
import { authClient } from "../../lib/supabase";
import { requireAdmin } from "./access";

export async function signInAdmin(form: FormData) {
  const username = String(form.get("username") ?? "").trim();
  const password = String(form.get("password") ?? "");
  const email = process.env.RENT_ADMIN_AUTH_EMAIL;
  const client = await authClient();

  if (!client || !email) redirect("/justrenttadmin?status=unavailable");
  if (username !== "renttowner" || !password || password.length > 128) {
    redirect("/justrenttadmin?status=invalid");
  }

  const { error } = await client.auth.signInWithPassword({ email, password });
  if (error?.status === 429) redirect("/justrenttadmin?status=limited");
  if (error) redirect("/justrenttadmin?status=invalid");
  await requireAdmin();
  redirect("/admin");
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
