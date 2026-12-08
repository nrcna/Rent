import Link from "next/link";
import { Cards } from "../components";
import { loadListings, unavailableRanges } from "../public-listings";
import { isRentalDate } from "../../../lib/rental-date";
type Params = Record<string,string|string[]|undefined>;

export default async function Listings({searchParams}:{searchParams:Promise<Params>}) {
 const params=await searchParams;
 const read=(key:string)=>typeof params[key]==="string"?params[key] as string:"";
 const place=read("yer").trim();
 const kind=read("nov");
 const min=read("min"), max=read("max"), rooms=read("otaq");
 const start=read("giris"), end=read("cixis");
 const dateError=Boolean((start || end) && (!isRentalDate(start) || !isRentalDate(end) || start >= end));
 const priceError=[min,max].some(value=>value!=="" && (!Number.isFinite(Number(value)) || Number(value)<0))
   || Boolean(min && max && Number(min)>Number(max));
 const roomsError=Boolean(rooms && (!Number.isInteger(Number(rooms)) || Number(rooms)<1 || Number(rooms)>99));
 const error=dateError?"Giriş və çıxış tarixlərini seç. Çıxış tarixi girişdən sonra olmalıdır.":
   priceError?"Qiymət aralığını yoxla.":roomsError?"Otaq sayı 1 ilə 99 arasında olmalıdır.":"";
 const listings = error ? [] : await loadListings();
 const items=listings.filter(item=>{
   if(place && !item.place.toLocaleLowerCase("az").includes(place.toLocaleLowerCase("az"))) return false;
   if((kind==="daily" || kind==="monthly") && item.kind!==kind) return false;
   if((min && item.price<Number(min)) || (max && item.price>Number(max)) || (rooms && item.rooms!==Number(rooms))) return false;
   if(!start || !end) return true;
   return item.kind==="daily" && unavailableRanges(item).every(([from, to])=>end<=from || start>=to);
 });
 return <section className="wrap page"><h1>Kirayə elanları</h1>
 <form action="/elanlar" className="filters">
  <label>Şəhər və ya rayon<input name="yer" defaultValue={place} placeholder="Məsələn, Bakı"/></label>
  <label>Kirayə növü<select name="nov" defaultValue={kind}><option value="">Bütün növlər</option><option value="daily">Günlük evlər</option><option value="monthly">Uzunmüddətli mənzillər</option></select></label>
  <label>Min. qiymət (₼)<input type="number" name="min" min="0" step="0.01" defaultValue={min}/></label>
  <label>Maks. qiymət (₼)<input type="number" name="max" min="0" step="0.01" defaultValue={max}/></label>
  <label>Otaq sayı<input type="number" name="otaq" min="1" max="99" placeholder="Hamısı" defaultValue={rooms}/></label>
  <fieldset><legend>Günlük evlər üçün tarixlər</legend><label>Giriş<input type="date" name="giris" defaultValue={start}/></label><label>Çıxış<input type="date" name="cixis" defaultValue={end}/></label></fieldset>
  <div className="filter-actions"><button className="button dark">Nəticələri göstər</button><Link href="/elanlar">Təmizlə</Link></div>
 </form>
 {error ? <p className="notice" role="alert">{error}</p> : <>
 <p className="result-count">{items.length} elan</p>{items.length?<Cards items={items}/>:<p className="notice">Bu axtarışa uyğun elan tapılmadı. Filtrləri dəyişib yenidən yoxla.</p>}</>}
 </section>;
}
