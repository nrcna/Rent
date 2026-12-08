import Link from "next/link";
import { ArrowRight, Building2, CalendarDays } from "lucide-react";
import { Cards, QuickSearch } from "./components";
import { photos, photoUrl } from "./data";
import { loadListings } from "./public-listings";

export const dynamic = "force-dynamic";

export default async function Home() {
 const listings = await loadListings(6);
 return <>
   <div className="wrap hero-shell">
    <section className="hero" style={{backgroundImage:"linear-gradient(90deg,rgba(10,24,43,.91),rgba(10,24,43,.62) 45%,rgba(10,24,43,.06) 100%),url("+photoUrl(photos[0],1800)+")"}}>
      <div className="hero-copy"><h1>Axtardığın ev<br/> <em>Just Rentt-dədir.</em></h1>
      <p>Bir neçə günlük istirahət və ya uzunmüddətli yaşayış üçün sənə uyğun evi tap.</p>
      <Link className="button light" href="/elanlar">Elanlara bax <ArrowRight size={18}/></Link></div>
    </section>
    <QuickSearch/>
   </div>
   <section className="wrap section">
    <h2>Kirayə növünü seç</h2>
    <div className="categories">
      <Link href="/elanlar?nov=daily"><span className="category-icon"><CalendarDays size={23}/></span><div><h3>Günlük evlər</h3><p>Seçdiyin tarixlərdə boş olan evlər</p></div><ArrowRight size={20}/></Link>
      <Link href="/elanlar?nov=monthly"><span className="category-icon"><Building2 size={23}/></span><div><h3>Uzunmüddətli mənzillər</h3><p>Aylıq kirayə üçün mənzillər</p></div><ArrowRight size={20}/></Link>
    </div>
   </section>
   <section className="wrap section last"><div className="section-heading"><h2>Son elanlar</h2><Link href="/elanlar">Bütün elanlar <ArrowRight size={17}/></Link></div>{listings.length ? <Cards items={listings}/> : <p className="notice">Hələ yayımlanmış elan yoxdur.</p>}</section>
 </>;
}
