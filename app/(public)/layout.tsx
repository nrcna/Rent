import Link from "next/link";
import { House, Plus } from "lucide-react";
import { supabaseConfig } from "../../lib/supabase";

const links = [["/","Ana səhifə"],["/elanlar","Elanlar"],["/elaqe","Əlaqə"]];
export default function Layout({children}:{children:React.ReactNode}) {
  return <>
    <header><div className="wrap header-inner">
      <Link className="brand" href="/"><span><House size={19}/></span>Just Rentt<span className="sr-only"> ana səhifə</span></Link>
      <nav aria-label="Əsas menyu">{links.map(([href,label])=><Link key={href} href={href}>{label}</Link>)}</nav>
      <Link className="button dark add" href="/elan-yerlesdir"><Plus size={17}/> Elan yerləşdir</Link>
    </div></header>
    <main>{children}</main>
    <footer><div className="wrap footer-inner">
      <Link className="brand" href="/"><span><House size={19}/></span>Just Rentt</Link>
      <nav aria-label="Alt menyu">{links.map(([href,label])=><Link key={href} href={href}>{label}</Link>)}</nav>
      {!supabaseConfig() && <span>Baxış versiyası · Nümunə elanlar</span>}
    </div></footer>
  </>;
}
