import { authClient } from "../../../lib/supabase";
import { redirect } from "next/navigation";
import { accountAction } from "./actions";

const messages: Record<string, string> = {
  unavailable: "Hesab xidməti hazırda əlçatan deyil.",
  invalid: "E-poçt ünvanını və şifrəni yoxla. Şifrə ən azı 8 simvol olmalıdır.",
  limited: "Çox sayda sorğu göndərilib. Bir qədər sonra yenidən yoxla.",
  register_failed: "Qeydiyyat tamamlanmadı. Məlumatları yoxla və yenidən cəhd et.",
  check_email: "Hesabı təsdiqləmək üçün e-poçtunu yoxla.",
  login_failed: "Giriş alınmadı. Məlumatlarını yoxla.",
  expired: "Təsdiq linki etibarsızdır və ya müddəti bitib.",
};

export default async function AccountPage({searchParams}:{searchParams:Promise<{status?:string}>}) {
  const client = await authClient();
  if (client) {
    const { data: { user } } = await client.auth.getUser();
    if (user) redirect("/elan-yerlesdir");
  }
  const { status } = await searchParams;
  return <section className="wrap page"><h1>Elan hesabı</h1><div className="panel detail-panel contact">
    {status && messages[status] && <p role="status">{messages[status]}</p>}
    {client && process.env.RENT_SITE_ORIGIN ? <form className="stack" action={accountAction}>
      <label>E-poçt<input name="email" type="email" autoComplete="email" maxLength={254} required/></label>
      <label>Şifrə<input name="password" type="password" minLength={8} maxLength={128} required/></label>
      <div className="flex flex-wrap gap-3">
        <button className="button dark" name="intent" value="login">Daxil ol</button>
        <button className="button dark" name="intent" value="register">Hesab aç</button>
      </div>
    </form> : <p>Hesab xidməti hazırda əlçatan deyil.</p>}
  </div></section>;
}
