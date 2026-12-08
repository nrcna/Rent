import { requireAdmin } from "./access";
import { moderate, signOutAdmin } from "./actions";

const states = [
  { value: "pending", label: "Gözləyən" },
  { value: "published", label: "Yayımdakı" },
  { value: "rejected", label: "Rədd edilmiş" },
];
const notices: Record<string, string> = {
  updated: "Elanın statusu yeniləndi.",
  failed: "Elan dəyişdirilə bilmədi. Cari vəziyyəti yoxla və yenidən cəhd et.",
  reason: "Rədd səbəbini yaz.",
  invalid: "Əməliyyat məlumatı düzgün deyil.",
};

export default async function Admin({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const client = await requireAdmin();
  const { status } = await searchParams;
  const [rows, ...counts] = await Promise.all([
    client.from("rent_listings").select("id,title,location,description,price,status,review_reason")
      .in("status", states.map(({ value }) => value)).order("created_at", { ascending: false }).limit(100),
    ...states.map(({ value }) => client.from("rent_listings").select("id", { count: "exact", head: true }).eq("status", value)),
  ]);
  return <>
    <div className="section-heading"><h1>Elanların idarə edilməsi</h1>
      <form action={signOutAdmin}><button className="button dark">Çıxış</button></form>
    </div>
    <div className="cards">{states.map(({ value, label }, index) => <div className="panel detail-panel" key={value}>
      <h2>{counts[index].count ?? "—"}</h2><p>{label}</p>
    </div>)}</div>
    {status && notices[status] && <p className="notice" role="status">{notices[status]}</p>}
    {rows.error ? <p className="notice">Elanlar yüklənmədi.</p> : !rows.data.length ? <p className="notice">Hazırda baxılacaq elan yoxdur.</p> :
    <section className="section stack" aria-label="Elanlar">{rows.data.map(row => <article className="panel detail-panel" key={row.id}>
      <h2>{row.title}</h2>
      <p>{row.location} · {row.price} ₼ · {states.find(state => state.value === row.status)?.label}</p>
      <p>{row.description}</p>
      {row.review_reason && <p>{row.review_reason}</p>}
      {row.status !== "rejected" && <form action={moderate} className="stack">
        <input type="hidden" name="id" value={row.id}/>
        {row.status === "pending" ? <>
          <button className="button dark" name="decision" value="published">Təsdiqlə</button>
          <label>Rədd səbəbi<textarea name="reason" maxLength={1000} rows={2}/></label>
          <button className="button dark" name="decision" value="rejected">Rədd et</button>
        </> : <button className="button dark" name="decision" value="unpublished">Yayımdan çıxar</button>}
      </form>}
    </article>)}</section>}
  </>;
}
