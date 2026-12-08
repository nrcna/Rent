import Link from "next/link";
import { ArrowUpRight, BedDouble, House, MapPin, Maximize, Search } from "lucide-react";
import { type Listing, labels, photoUrl } from "./data";

export function Cards({items}:{items:Listing[]}) {
 return <div className="cards">{items.map(item=><Link className="card" key={item.id} href={"/elanlar/"+item.id}>
   <div className="card-photo">{item.photo ? <img src={photoUrl(item.photo)} alt={item.title}/> :
     <div className="grid h-full place-items-center"><House size={38} aria-label="Foto mövcud deyil"/></div>}<span>{labels[item.kind]}</span></div>
   <div className="card-body"><p className="location"><MapPin size={15}/>{item.place}</p>
   <h3>{item.title}</h3><p className="facts"><span><BedDouble size={16}/>{item.rooms} otaq</span><span><Maximize size={15}/>{item.area} m²</span></p>
   <div className="card-bottom"><div><strong>{item.price} ₼</strong> <small>/ {item.kind==="daily"?"gün":"ay"}</small></div><ArrowUpRight size={19}/></div></div>
 </Link>)}</div>;
}

export function QuickSearch() {
 return <form className="quick" action="/elanlar">
   <label>Yer<input name="yer" placeholder="Şəhər və ya rayon"/></label>
   <label>Kirayə növü<select name="nov"><option value="">Bütün növlər</option><option value="daily">Günlük evlər</option><option value="monthly">Uzunmüddətli mənzillər</option></select></label>
   <button className="button dark"><Search size={18}/> Axtar</button>
 </form>;
}
