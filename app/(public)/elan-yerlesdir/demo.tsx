"use client";
import { useState } from "react";
import Link from "next/link";

export default function Submit(){
 const [step,setStep]=useState(0);
 const [kind,setKind]=useState("");
 return <section className="wrap page"><h1>Elan yerləşdir</h1><div className="panel detail-panel contact">
 <p className="demo-note">Baxış versiyası · Nümunə məlumatlardan istifadə et.</p>
 {step===0&&<form className="stack" onSubmit={event=>{event.preventDefault();setStep(1);}}>
   <h2>Hesab açma sınağı</h2>
   <label>Hesab növü<select required defaultValue=""><option value="" disabled>Seç</option><option>Ev sahibi</option><option>Agent</option></select></label>
   <button className="button dark">Nümunə hesabla davam et</button>
 </form>}
 {step===1&&<form className="stack" onSubmit={event=>{event.preventDefault();setStep(2);}}>
   <h2>Yeni elan</h2>
   <label>Elanın başlığı<input required placeholder="Məsələn, dağ mənzərəli ev" maxLength={90}/></label>
   <label>Şəhər və ya rayon<input required placeholder="Məsələn, Quba"/></label>
   <label>Kirayə növü<select required value={kind} onChange={event=>setKind(event.target.value)}><option value="" disabled>Seç</option><option value="daily">Günlük ev</option><option value="monthly">Uzunmüddətli mənzil</option></select></label>
   <label>Qiymət (₼)<input required type="number" min="1"/></label>
   <label>Otaq sayı<input required type="number" min="1"/></label>
   <label>Təsvir<textarea required rows={3}/></label>
   <button className="button dark">Yoxlamaya göndər</button>
 </form>}
 {step===2&&<div className="stack" role="status"><h2>Elan yoxlama gözləyir</h2><p>Nümunə elan göndərildi. Təsdiq gözləyən elanlar ictimai siyahıda görünmür.</p><Link className="button dark" href="/elanlar">Elanlara bax</Link></div>}
 </div></section>;
}
