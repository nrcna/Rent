import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, House, MapPin, MessageCircle } from "lucide-react";
import { labels, photoUrl } from "../../data";
import { loadListing, unavailableRanges } from "../../public-listings";
import WhatsAppDemo from "../../whatsapp-demo";

export default async function Detail({params}:{params:Promise<{id:string}>}) {
 const {id}=await params;
 const item=await loadListing(id);
 if(!item) notFound();
 const formatter = new Intl.DateTimeFormat("az-AZ",{dateStyle:"medium",timeZone:"UTC"});
 const dates = unavailableRanges(item).map(range => range.map(date => formatter.format(new Date(date))));
 return <article className="wrap page"><Link className="back" href="/elanlar"><ArrowLeft size={17}/> Elanlara qayıt</Link>
 <h1>{item.title}</h1><p className="location"><MapPin size={17}/>{item.place} · {labels[item.kind]}</p>
 <div className="detail-grid">{item.photo ? <img className="detail-photo" src={photoUrl(item.photo,1200)} alt={item.title}/> :
 <div className="detail-photo grid place-items-center bg-slate-100"><House size={54} aria-label="Foto mövcud deyil"/></div>}
 <div className="panel detail-panel"><h2>{item.price} ₼ <small>/ {item.kind==="daily"?"gün":"ay"}</small></h2><p>{item.rooms} otaq · {item.area} m²</p>
 {item.description && <p>{item.description}</p>}
 {item.kind==="daily" && <section><h3>Boş tarixlər</h3>{dates.length ? <>
   <p>Aşağıdakı giriş və çıxış tarixləri arasında ev doludur. Göstərilən çıxış günündən başlayaraq yenidən boşdur.</p>
   <ul>{dates.map(([from,to])=><li key={from}>{from} – {to}</li>)}</ul>
 </> : <p>Dolu tarix qeyd olunmayıb.</p>}</section>}
 {item.whatsapp ? <a className="button dark" href={"https://wa.me/"+item.whatsapp}><MessageCircle size={18}/> WhatsApp-la əlaqə</a> : <WhatsAppDemo/>}
 </div></div></article>;
}
