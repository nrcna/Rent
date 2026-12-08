import { redirect } from "next/navigation";
import { authClient } from "../../lib/supabase";

export async function requireAdmin() {
  const client = await authClient();
  if (!client) redirect("/admin/login");
  const { data: { user } } = await client.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data, error } = await client.from("rent_admins").select("user_id").eq("user_id", user.id).maybeSingle();
  if (error || !data) redirect("/admin/login?status=denied");
  return client;
}
