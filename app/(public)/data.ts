export type Listing = { id:string; title:string; place:string; kind:"daily"|"monthly"; price:number; rooms:number; area:number; photo?:string; closed?:[string,string]; unavailable?:string; description?:string; whatsapp?:string };
export const labels = { daily:"Günlük evlər", monthly:"Uzunmüddətli mənzillər" };
export const photos = [
"1600596542815-ffad4c1539a9","1600607687939-ce8a6c25118c","1600566753086-00f18fb6b3ea","1600607687920-4e2a09cf159d","1510798831971-661eb04b3739","1600210492486-724fe5c67fb0"
];
export const photoUrl = (photo:string, width=800) => "https://images.unsplash.com/photo-" + photo + "?auto=format&fit=crop&w=" + width + "&q=85";
export const listings:Listing[] = [
{id:"quba",title:"Dağ mənzərəli həyət evi",place:"Quba",kind:"daily",price:140,rooms:4,area:165,photo:photos[0],closed:["2026-12-24","2026-12-27"]},
{id:"yasamal",title:"İşıqlı, müasir mənzil",place:"Bakı, Yasamal",kind:"monthly",price:850,rooms:3,area:105,photo:photos[1]},
{id:"qabala",title:"Meşəyə yaxın istirahət evi",place:"Qəbələ",kind:"daily",price:185,rooms:3,area:125,photo:photos[4],closed:["2026-12-30","2027-01-04"]},
{id:"nasimi",title:"Mərkəzdə rahat mənzil",place:"Bakı, Nəsimi",kind:"monthly",price:1050,rooms:3,area:112,photo:photos[2]},
{id:"shamakhi",title:"Bağçalı müstəqil ev",place:"Şamaxı",kind:"daily",price:120,rooms:2,area:95,photo:photos[3],closed:["2026-12-19","2026-12-22"]},
{id:"khatai",title:"Geniş qonaq otaqlı mənzil",place:"Bakı, Xətai",kind:"monthly",price:750,rooms:2,area:82,photo:photos[5]}
];
