import { redirect } from "next/navigation";
import { authClient } from "../../../lib/supabase";
import { signOutPublisher } from "../hesab/actions";
import { submitListing } from "./actions";
import Demo from "./demo";

const notices: Record<string, string> = {
  invalid: "Elan məlumatlarını və tarixləri yoxla.",
  failed: "Elan göndərilmədi. Bir qədər sonra yenidən cəhd et.",
  submitted: "Elan yoxlamaya göndərildi.",
};

export default async function SubmitPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const client = await authClient();
  if (!client) return <Demo/>;
  const { data: { user } } = await client.auth.getUser();
  if (!user) redirect("/hesab");
  const { status } = await searchParams;
  const { data: listings, error } = await client.from("rent_listings")
    .select("id,title,status,review_reason").eq("owner_id", user.id)
    .order("created_at", { ascending: false }).limit(30);
  const states: Record<string, string> = {pending:"Yoxlama gözləyir",published:"Yayımdadır",rejected:"Rədd edilib",unpublished:"Yayımdan çıxarılıb"};
  return <section className="wrap page">
    <div className="section-heading"><h1>Elan yerləşdir</h1><form action={signOutPublisher}><button className="button dark">Çıxış</button></form></div>
    <div className="panel detail-panel contact">
      {status && notices[status] && <p role="status">{notices[status]}</p>}
      <form className="stack" action={submitListing}>
        <label>Hesab növü<select name="publisher" required><option value="owner">Ev sahibi</option><option value="agent">Agent</option></select></label>
        <label>Elanın başlığı<input name="title" maxLength={90} required/></label>
        <label>Şəhər və ya rayon<input name="location" maxLength={120} required/></label>
        <label>Kirayə növü<select name="kind" required><option value="daily">Günlük ev</option><option value="monthly">Uzunmüddətli mənzil</option></select></label>
        <label>Qiymət (₼)<input name="price" type="number" min="0.01" max="99999999.99" step="0.01" required/></label>
        <label>Otaq sayı<input name="rooms" type="number" min="1" max="99" required/></label>
        <label>Sahə (m²)<input name="area" type="number" min="1" required/></label>
        <label>Elana əlavə olunacaq WhatsApp nömrəsi<input name="whatsapp" inputMode="tel" pattern="[1-9][0-9]{7,14}" placeholder="994XXXXXXXXX" required/></label>
        <label>Təsvir<textarea name="description" maxLength={3000} rows={4} required/></label>
        <fieldset className="stack"><legend>Günlük ev üçün dolu tarixlər (istəyə bağlı)</legend>
          <label>Başlanğıc<input name="start" type="date"/></label>
          <label>Çıxış<input name="end" type="date"/></label>
        </fieldset>
        <button className="button dark">Yoxlamaya göndər</button>
      </form>
    </div>
    <section className="section stack"><h2>Elanlarım</h2>
      {error ? <p>Elanlarını yükləmək mümkün olmadı.</p> : !listings.length ? <p>Hələ elan göndərməmisən.</p> :
        listings.map(listing => <article key={listing.id} className="panel detail-panel contact">
          <h3>{listing.title}</h3><p>{states[listing.status]}</p>
          {listing.review_reason && <p>{listing.review_reason}</p>}
        </article>)}
    </section>
  </section>;
}
