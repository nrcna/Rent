import { signInAdmin } from "../actions";
import { supabaseConfig } from "../../../lib/supabase";

const messages: Record<string, string> = {
  denied: "Bu hesabın idarəetmə icazəsi yoxdur.",
  invalid: "İstifadəçi adı və ya parol yanlışdır.",
  unavailable: "Giriş hazırda əlçatan deyil.",
  limited: "Çox sayda sorğu göndərilib. Bir qədər sonra yenidən yoxla.",
  expired: "Giriş linki etibarsızdır və ya müddəti bitib.",
};

export default async function AdminLogin({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const available = Boolean(supabaseConfig() && process.env.RENT_ADMIN_AUTH_EMAIL);
  return <><h1>İdarəçi girişi</h1><div className="panel detail-panel contact">
    {status && messages[status] && <p role="status">{messages[status]}</p>}
    {available ? <form action={signInAdmin} className="stack">
      <label>İstifadəçi adı<input name="username" autoComplete="username" autoCapitalize="none" maxLength={64} required/></label>
      <label>Parol<input name="password" type="password" autoComplete="current-password" maxLength={128} required/></label>
      <button className="button dark">Daxil ol</button>
    </form> : <p>Giriş hazırda əlçatan deyil.</p>}
  </div></>;
}
