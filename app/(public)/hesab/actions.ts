"use server";

import { redirect } from "next/navigation";
import { authClient } from "../../../lib/supabase";

export async function accountAction(form: FormData) {
  const client = await authClient();
  const origin = process.env.RENT_SITE_ORIGIN;
  if (!client || !origin) redirect("/hesab?status=unavailable");
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 8 || password.length > 128) {
    redirect("/hesab?status=invalid");
  }

  if (form.get("intent") === "register") {
    const { error, data } = await client.auth.signUp({
      email, password, options: { emailRedirectTo: new URL("/hesab/callback", origin).href },
    });
    if (error?.status === 429) redirect("/hesab?status=limited");
    if (error) redirect("/hesab?status=register_failed");
    redirect(data.session ? "/elan-yerlesdir" : "/hesab?status=check_email");
  }
  const { error } = await client.auth.signInWithPassword({ email, password });
  if (error?.status === 429) redirect("/hesab?status=limited");
  redirect(error ? "/hesab?status=login_failed" : "/elan-yerlesdir");
}

export async function signOutPublisher() {
  const client = await authClient();
  await client?.auth.signOut();
  redirect("/hesab");
}
