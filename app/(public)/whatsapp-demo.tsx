"use client";
import { useState } from "react";
import { MessageCircle } from "lucide-react";
export default function WhatsAppDemo(){
 const [shown,setShown]=useState(false);
 return <div><button type="button" className="button dark" onClick={()=>setShown(true)}><MessageCircle size={18}/> WhatsApp-la əlaqə</button>
 <p className="demo-note" role="status">{shown?"Baxış versiyasında WhatsApp söhbəti simulyasiya olunur.":"WhatsApp əlaqəsi · Nümunə"}</p></div>;
}
