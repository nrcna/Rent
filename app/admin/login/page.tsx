import { requestAdminLink } from "../actions";
import { supabaseConfig } from "../../../lib/supabase";

export const metadata = { title: "justrenttadmin" };

const messages: Record<string, string> = {
  denied: "Bu hesabın idarəetmə icazəsi yoxdur.",
  invalid: "E-poçt ünvanını yoxla.",
  unavailable: "Giriş hazırda əlçatan deyil.",
  sent: "Hesab üçün giriş mümkündürsə, e-poçta birdəfəlik link göndərildi.",
  limited: "Çox sayda sorğu göndərilib. Bir qədər sonra yenidən yoxla.",
  expired: "Giriş linki etibarsızdır və ya müddəti bitib.",
};

export default async function AdminLogin({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const available = Boolean(supabaseConfig() && process.env.RENT_SITE_ORIGIN);
  return <><h1>justrenttadmin</h1><div className="panel detail-panel contact">
    {status && messages[status] && <p role="status">{messages[status]}</p>}
    {available ? <form action={requestAdminLink} className="stack">
      <label>E-poçt<input name="email" autoComplete="email" type="email" maxLength={254} required/></label>
      <button className="button dark">Giriş linki göndər</button>
    </form> : <p>Giriş hazırda əlçatan deyil.</p>}
  </div></>;
}
