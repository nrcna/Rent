import WhatsAppDemo from "../whatsapp-demo";
import { MessageCircle } from "lucide-react";
import { supabaseConfig } from "../../../lib/supabase";

export default function Contact(){
 const number = process.env.RENT_CONTACT_WHATSAPP;
 const url = number && /^[1-9][0-9]{7,14}$/.test(number) ? "https://wa.me/" + number : undefined;
 return <section className="wrap page"><h1>Əlaqə</h1><div className="panel detail-panel contact">
 <h2>Just Rentt ilə əlaqə</h2>
 {url ? <a className="button dark" href={url}><MessageCircle size={18}/> WhatsApp-la əlaqə</a> :
  supabaseConfig() ? <p>Just Rentt-in əlaqə nömrəsi hələ əlavə edilməyib. Elan sahibi ilə əlaqə üçün həmin elandakı WhatsApp düyməsindən istifadə et.</p> :
  <WhatsAppDemo/>}
 </div></section>;
}
