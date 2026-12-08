import { NextResponse, type NextRequest } from "next/server";
import { authClient } from "../../../../lib/supabase";

export async function GET(request: NextRequest) {
  const origin = process.env.RENT_SITE_ORIGIN ?? request.nextUrl.origin;
  const code = request.nextUrl.searchParams.get("code");
  const client = await authClient();
  if (client && code) {
    const { error } = await client.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL("/elan-yerlesdir", origin));
  }
  return NextResponse.redirect(new URL("/hesab?status=expired", origin));
}
