// The eight industry cards: their text and animated scenes.
/* ===== Industry cards: real content + one animated scene each ===== */
const CONTENT={
 furniture:{h:"Every piece looks as good online as in your showroom.",
  build:["Product catalogue with large galleries for every bed, chair and sofa","Room-style layouts so buyers can picture the piece at home","Custom order request form: size, wood and fabric","Order tracking and delivery updates"],
  get:["The finished website, built end to end","Order requests that reach your phone directly","Pages written so people searching for furniture find you"],
  wa:"I want a website for my furniture business.",cd:"3.1s"},
 restaurant:{h:"Menu, booking and map, in every guest's pocket.",
  build:["Menu pages that load fast on any phone","Online table booking","Google Maps listing and reviews","Photo gallery of your dishes and your space"],
  get:["The finished website, built end to end","Bookings that reach your phone directly","Pages written so hungry people find you first"],
  wa:"I want a website for my restaurant.",cd:"3.3s"},
 health:{h:"Patients find you, trust you, and book without calling.",
  build:["Services and doctor profiles","Online appointment booking","Location, opening hours and Google Maps listing","Clear contact and emergency details"],
  get:["The finished website, built end to end","Appointment requests that reach your phone","Calm, clear pages written for worried patients"],
  wa:"I want a website for my clinic.",cd:"2.6s"},
 school:{h:"Let parents see your school before they visit it.",
  build:["Admissions, fees and application pages","News, events and term calendar","Staff, classes and facilities pages","Parent portal and results access"],
  get:["The finished website, built end to end","Admission enquiries that reach your phone","Fees and dates parents can find in seconds"],
  wa:"I want a website for my school.",cd:"3.7s"},
 corporate:{h:"A company website that wins the first impression.",
  build:["Company profile, services and sector pages","Projects, team and client references","Downloadable brochures and company profile","Quote and tender request forms"],
  get:["The finished website, built end to end","Quote requests that reach your phone","A professional look that backs up your reputation"],
  wa:"I want a corporate website.",cd:"3.3s"},
 cars:{h:"Every car gets its own page that sells it.",
  build:["One page per car with photo gallery and specs","Inventory filters by make, price and type","Enquiry and test-drive booking","Financing and trade-in forms"],
  get:["The finished website, built end to end","Test-drive requests that reach your phone","Listings that show everything the buyer asks first"],
  wa:"I want a website for my car dealership.",cd:"2.9s"},
 backend:{h:"The engine behind your business, not another spreadsheet.",
  build:["APIs and secure login","Admin dashboards for orders and customers","Payments and booking systems","Content management you can edit yourself"],
  get:["Working systems, built and tested end to end","One place for orders, payments and customers","An admin panel your team can actually use"],
  wa:"I need a backend system for my business.",cd:"3.1s"},
 other:{h:"Your business is not a template. Neither is your website.",
  build:["A site planned around your customers","Custom features for how you work","Content written in your voice","A clear next step on every page"],
  get:["The finished website, built end to end","Features shaped around your business","A shape of its own, drawn for you"],
  wa:"I want a website for my business.",cd:"3.5s"}
};

const SCENES={
furniture:()=>`<svg viewBox="0 0 480 360" role="img" aria-label="A bed and a chair slide into a room and a lamp switches on">
<defs><radialGradient id="lg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd98a" stop-opacity=".8"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient></defs>
<rect width="480" height="360" fill="#241c16"/><rect y="262" width="480" height="98" fill="#33271d"/><rect y="258" width="480" height="5" fill="#4a392a"/>
<g><rect x="262" y="40" width="96" height="110" rx="4" fill="#0f1a2b" stroke="#5a4330" stroke-width="6"/><path d="M310 40v110M262 95h96" stroke="#5a4330" stroke-width="4"/><circle cx="334" cy="70" r="11" fill="#f4e9c8"/><circle cx="339" cy="67" r="10" fill="#0f1a2b"/></g>
<g class="aF" style="--d:.2s"><rect x="62" y="64" width="84" height="56" rx="3" fill="none" class="sa" stroke-width="3"/><path d="M70 112l22-26 16 18 12-10 18 18z" class="fa" opacity=".5"/></g>
<ellipse cx="200" cy="314" rx="195" ry="26" class="fa" opacity=".16"/>
<circle class="aF" style="--d:2.3s;--t:.9s" cx="440" cy="196" r="130" fill="url(#lg)"/>
<g class="aL" style="--d:.2s;--t:1.1s"><rect x="36" y="160" width="14" height="124" rx="4" fill="#5a4330"/><rect x="36" y="240" width="204" height="22" rx="4" fill="#5a4330"/><rect x="50" y="212" width="190" height="32" rx="9" fill="#EFE6D8"/><rect x="118" y="206" width="122" height="38" rx="9" class="fa"/><path d="M130 214h100M130 226h100" stroke="#00000030" stroke-width="3"/><ellipse cx="88" cy="206" rx="30" ry="14" fill="#fff" opacity=".92"/><rect x="42" y="262" width="10" height="22" fill="#3a2a1c"/><rect x="226" y="262" width="10" height="22" fill="#3a2a1c"/></g>
<g class="aR" style="--d:.8s;--t:1.1s"><g class="chair"><rect x="300" y="170" width="14" height="82" rx="5" fill="#5a4330"/><path d="M304 182h8M304 196h8M304 210h8" stroke="#00000040" stroke-width="3"/><rect x="298" y="236" width="70" height="18" rx="6" class="fa"/><rect x="298" y="250" width="70" height="8" rx="3" fill="#5a4330"/><rect x="304" y="258" width="8" height="30" fill="#3a2a1c"/><rect x="354" y="258" width="8" height="30" fill="#3a2a1c"/></g></g>
<rect x="437" y="204" width="6" height="84" fill="#3a2a1c"/><ellipse cx="440" cy="288" rx="22" ry="6" fill="#3a2a1c"/>
<path class="aLit" d="M416 206L428 160H452L464 206Z" fill="#F2D28B"/>
</svg>`,

restaurant:()=>`<svg viewBox="0 0 480 360" role="img" aria-label="Dishes roll across a table, steam rises and a bell dings">
<defs><radialGradient id="pg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffb84a" stop-opacity=".55"/><stop offset="1" stop-color="#ffb84a" stop-opacity="0"/></radialGradient></defs>
<rect width="480" height="360" fill="#1d100a"/>
<g stroke="#6a5a4c" stroke-width="2"><path d="M90 0v46M240 0v46M390 0v46"/></g>
<g fill="#2b180e"><path d="M70 74L80 46H100L110 74Z"/><path d="M220 74L230 46H250L260 74Z"/><path d="M370 74L380 46H400L410 74Z"/></g>
<g class="aF" style="--d:.2s;--t:1s"><circle cx="90" cy="96" r="70" fill="url(#pg)"/><circle cx="240" cy="96" r="70" fill="url(#pg)"/><circle cx="390" cy="96" r="70" fill="url(#pg)"/></g>
<rect y="262" width="480" height="16" fill="#6b4426"/><rect y="278" width="480" height="82" fill="#2b180e"/>
<g class="aRoll" style="--d:.3s"><ellipse cx="90" cy="257" rx="58" ry="9" fill="#f4efe6"/><ellipse cx="90" cy="255" rx="42" ry="5.5" fill="#e4dccf"/><ellipse cx="82" cy="247" rx="22" ry="10" fill="#7a3220"/><path d="M68 247l30-4M70 252l28-4" stroke="#4d1f12" stroke-width="2"/><circle cx="112" cy="248" r="8" fill="#3f8f3f"/><circle cx="120" cy="250" r="6" fill="#52a84f"/><circle cx="96" cy="237" r="6" class="fa"/></g>
<g class="aRoll" style="--d:.8s"><path d="M176 234H256Q252 262 216 262Q180 262 176 234Z" fill="#f4efe6"/><ellipse cx="216" cy="234" rx="40" ry="6" class="fa"/><circle cx="206" cy="233" r="4" fill="#3f8f3f"/><circle cx="224" cy="235" r="3.5" fill="#ffd9a0"/></g>
<g class="aRoll" style="--d:1.3s"><ellipse cx="330" cy="257" rx="54" ry="8" fill="#d9d0c0"/><ellipse cx="330" cy="248" rx="30" ry="13" fill="#9b5a2a"/><circle cx="318" cy="240" r="5" fill="#c9833f"/><g class="cloche"><path d="M284 254A46 42 0 0 1 376 254Z" fill="#E9B94A"/><path d="M296 244A36 32 0 0 1 322 218" stroke="#fff" stroke-opacity=".45" stroke-width="5" stroke-linecap="round" fill="none"/><circle cx="330" cy="208" r="6" fill="#E9B94A"/></g></g>
<g class="stm" style="--d:2s"><path d="M80 226q-7-9 0-18q7-9 0-18"/></g><g class="stm" style="--d:2.7s"><path d="M100 224q-7-9 0-18q7-9 0-18"/></g><g class="stm" style="--d:2.3s"><path d="M216 218q-7-9 0-18q7-9 0-18"/></g><g class="stm" style="--d:3s"><path d="M232 220q-7-9 0-18q7-9 0-18"/></g>
<g class="aF" style="--d:2.1s"><ellipse cx="430" cy="262" rx="26" ry="4" fill="#1a0e08"/><g class="ding"><path d="M408 260A22 22 0 0 1 452 260Z" fill="#E9B94A"/><rect x="426" y="232" width="8" height="6" rx="2" fill="#c8963a"/><circle cx="430" cy="230" r="4" fill="#E9B94A"/></g></g>
<g class="aPing" style="--d:2.7s" stroke="#ffd9a0" stroke-width="3" stroke-linecap="round" fill="none"><path d="M458 232q8 8 0 18"/><path d="M402 232q-8 8 0 18"/></g>
<text class="aF" style="--d:2.7s" x="430" y="206" text-anchor="middle" font-family="Fraunces,serif" font-style="italic" font-weight="600" font-size="20" fill="#E9B94A">${tr("ding")}</text>
</svg>`,

health:()=>`<svg viewBox="0 0 480 360" role="img" aria-label="A doctor waves while medical items float and a heartbeat line draws">
<rect width="480" height="360" fill="#dff1ed"/><circle cx="380" cy="90" r="150" fill="#fff" opacity=".35"/>
<g class="aU" style="--d:.2s;--t:1.2s"><g transform="translate(125 0)">
<rect x="-62" y="204" width="14" height="88" rx="7" fill="#fff" stroke="#c4ddd7" stroke-width="3"/><circle cx="-55" cy="296" r="8" fill="#f0c8a0"/>
<path d="M-50 345V232Q-50 187 0 187Q50 187 50 232V345Z" fill="#fff" stroke="#c4ddd7" stroke-width="3"/>
<rect x="-8" y="170" width="16" height="20" fill="#e8b98f"/>
<path d="M-15 190L0 218L15 190Z" class="fa"/><path d="M26 238v18M17 247h18" stroke="#0E9F8E" stroke-width="5" stroke-linecap="round"/>
<path d="M-20 190C-34 232-10 258 0 258C10 258 34 232 20 190" stroke="#10322E" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="0" cy="264" r="7" fill="#10322E"/>
<circle cx="0" cy="150" r="28" fill="#f0c8a0"/><path d="M-29 148Q-29 118 0 118Q29 118 29 148Q15 130 -2 132Q-18 134 -29 148Z" fill="#2b2320"/>
<circle cx="-10" cy="153" r="2.6" fill="#2b2320"/><circle cx="10" cy="153" r="2.6" fill="#2b2320"/><path d="M-9 164Q0 173 9 164" stroke="#2b2320" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<g class="wave"><rect x="44" y="126" width="14" height="84" rx="7" fill="#fff" stroke="#c4ddd7" stroke-width="3"/><circle cx="51" cy="120" r="9" fill="#f0c8a0"/></g>
</g></g>
<g transform="translate(300 62)"><g class="aS" style="--d:1s"><g class="flt" style="--d:0s"><path d="M-9 -22h18v13h13v18h-13v13h-18v-13h-13v-18h13z" class="fa"/></g></g></g>
<g transform="translate(400 82)"><g class="aS" style="--d:1.3s"><g class="flt" style="--d:.8s"><g transform="rotate(35)"><path d="M-20 -14H0V14H-20A14 14 0 0 1-20 -14Z" class="fa" stroke="#0E9F8E" stroke-width="2"/><path d="M0 -14H20A14 14 0 0 1 20 14H0Z" fill="#fff" stroke="#0E9F8E" stroke-width="2"/></g></g></g></g>
<g transform="translate(322 178)"><g class="aS" style="--d:1.6s"><g class="flt" style="--d:1.4s"><rect x="-18" y="-10" width="36" height="52" rx="7" fill="#f6c453"/><rect x="-14" y="-24" width="28" height="16" rx="3" fill="#10322E"/><rect x="-12" y="8" width="24" height="22" rx="3" fill="#fff"/><path d="M0 12v14M-7 19h14" stroke="#0E9F8E" stroke-width="3"/></g></g></g>
<g transform="translate(414 168)"><g class="aS" style="--d:1.9s"><g class="flt" style="--d:2s"><path d="M-26 -30V0Q-26 24 0 24Q26 24 26 0V-30M0 24V44Q0 62 22 62" stroke="#10322E" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="-26" cy="-32" r="4" fill="#10322E"/><circle cx="26" cy="-32" r="4" fill="#10322E"/><circle cx="22" cy="62" r="9" fill="#10322E" stroke="#0E9F8E" stroke-width="3"/></g></g></g>
<g class="aF" style="--d:.8s"><rect x="256" y="268" width="206" height="74" rx="12" fill="#0b2a26"/><path d="M256 300H462M256 322H462M300 268V342M350 268V342M400 268V342" stroke="#14463f" stroke-width="1"/>
<path class="ecg" pathLength="1" d="M266 307H312l8-24 10 46 9-36 6 14H370l8-24 10 46 9-36 6 14H462" stroke="#2ee6c8" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
</svg>`,

school:()=>`<svg viewBox="0 0 480 360" role="img" aria-label="Books stack up, a pencil writes and a graduation cap lands on top">
<rect width="480" height="360" fill="#fdecc0"/><rect y="290" width="480" height="70" fill="#e8b565"/><rect y="288" width="480" height="5" fill="#d29a46"/>
<circle cx="430" cy="52" r="26" fill="#ffd23a"/><g stroke="#ffd23a" stroke-width="4" stroke-linecap="round"><path d="M430 8v10M430 86v10M386 52h10M464 52h10M399 21l7 7M454 76l7 7M461 21l-7 7M406 76l-7 7"/></g>
<g class="aD" style="--d:.2s"><rect x="50" y="262" width="130" height="28" rx="4" fill="#E8590C"/><rect x="170" y="266" width="8" height="20" fill="#fff" opacity=".7"/><rect x="62" y="262" width="6" height="28" fill="#00000025"/></g>
<g class="aD" style="--d:.7s"><rect x="58" y="234" width="114" height="28" rx="4" fill="#1B2A41"/><rect x="162" y="238" width="8" height="20" fill="#fff" opacity=".7"/><rect x="70" y="234" width="6" height="28" fill="#ffffff25"/></g>
<g class="aD" style="--d:1.2s"><rect x="54" y="206" width="122" height="28" rx="4" fill="#2e9e6b"/><rect x="166" y="210" width="8" height="20" fill="#fff" opacity=".7"/><rect x="66" y="206" width="6" height="28" fill="#00000025"/></g>
<g class="aD" style="--d:1.7s"><rect x="64" y="178" width="102" height="28" rx="4" fill="#e8b020"/><rect x="156" y="182" width="8" height="20" fill="#fff" opacity=".7"/><rect x="76" y="178" width="6" height="28" fill="#00000025"/></g>
<g class="aF" style="--d:2.2s"><g transform="translate(115 146)"><g class="toss"><path d="M-44 0L0 -18L44 0L0 18Z" fill="#1B2A41"/><path d="M-24 10V28Q0 40 24 28V10L0 20Z" fill="#26385a"/><path d="M0 0L34 4V26" stroke="#E8590C" stroke-width="3" fill="none"/><circle cx="34" cy="28" r="4" fill="#E8590C"/></g></g></g>
<rect x="246" y="120" width="206" height="156" rx="8" fill="#fff" stroke="#e0cfa0" stroke-width="3"/><path d="M258 160H440M258 190H440M258 220H440M258 250H440" stroke="#cfe0f2" stroke-width="2"/><path d="M276 120v156" stroke="#f1a3a3" stroke-width="2"/>
<path class="draw" style="--d:1.8s;--t:2.6s" pathLength="1" d="M290 215l10-14 10 14 10-14 10 14 10-14 10 14 10-14 10 14 10-14 10 14 10-14 10 14 10-14 10 14" stroke="#1B2A41" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<g transform="translate(290 215)"><g class="pn"><g transform="rotate(25)"><path d="M0 0L-6 -16H6Z" fill="#e8c28a"/><path d="M0 0L-1.8 -5H1.8Z" fill="#1B2A41"/><rect x="-6" y="-70" width="12" height="54" fill="#ffd23a"/><rect x="-6" y="-80" width="12" height="10" fill="#aab"/><rect x="-6" y="-92" width="12" height="12" rx="3" fill="#f08aa0"/></g></g></g>
</svg>`,

corporate:()=>{const B=[[20,44,130],[68,36,176],[108,50,110],[162,38,210],[204,46,150],[250,30,100]];
 const bld=B.map((b,i)=>{let w="";const top=300-b[2];for(let y=top+14;y<286;y+=22)for(let x=8;x<b[1]-10;x+=14)w+=`<rect x="${b[0]+x}" y="${y}" width="6" height="9" fill="#3D7BFF" opacity=".55"/>`;
  return `<g class="aY" style="--d:${(.3+i*.2).toFixed(2)}s"><rect x="${b[0]}" y="${300-b[2]}" width="${b[1]}" height="${b[2]}" fill="#16264a" stroke="#27407a" stroke-width="1.5"/>${w}</g>`}).join("");
 const H=[30,52,70,98,126],bars=H.map((h,i)=>`<rect class="aY" style="--d:${(1.5+i*.2).toFixed(2)}s" x="${306+i*34}" y="${210-h}" width="22" height="${h}" rx="4" fill="#3D7BFF" opacity="${(.5+i*.12).toFixed(2)}"/>`).join("");
 return `<svg viewBox="0 0 480 360" role="img" aria-label="Skyline buildings rise one by one and a growth chart climbs">
<defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1424"/><stop offset="1" stop-color="#14264a"/></linearGradient></defs>
<rect width="480" height="360" fill="url(#cg)"/><rect y="300" width="480" height="60" fill="#0a101d"/>${bld}
<rect x="290" y="56" width="176" height="176" rx="12" fill="#0e1b36" stroke="#3D7BFF" stroke-opacity=".5"/><text class="aF" style="--d:1.2s" x="306" y="84" font-family="Space Grotesk,sans-serif" font-weight="700" font-size="14" fill="#EAF0FA">${tr("growth")}</text><path d="M300 210H456" stroke="#27407a" stroke-width="2"/>${bars}
<path class="draw" style="--d:2.7s;--t:1.2s" pathLength="1" d="M317 180L351 158L385 140L419 112L453 86" stroke="#9ec1ff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle class="aS" style="--d:3.8s" cx="453" cy="86" r="6" fill="#9ec1ff"/>
</svg>`},

cars:()=>`<svg viewBox="0 0 480 360" role="img" aria-label="A car drives in, its headlights turn on and a price tag swings">
<defs><linearGradient id="bm" x1="0" x2="1"><stop offset="0" stop-color="#fff6a8" stop-opacity=".6"/><stop offset="1" stop-color="#fff6a8" stop-opacity="0"/></linearGradient></defs>
<rect width="480" height="360" fill="#08080a"/><rect y="270" width="480" height="90" fill="#141418"/><rect y="268" width="480" height="3" fill="#2a2a30"/>
<path class="road" d="M0 318H480" stroke="#555" stroke-width="4" stroke-dasharray="28 18"/>
<g class="aSwing" style="--d:.4s"><path d="M396 0V44" stroke="#888" stroke-width="2"/><rect x="364" y="44" width="64" height="44" rx="7" fill="#E5FF3D"/><circle cx="396" cy="53" r="3.2" fill="#08080a"/><text x="396" y="68" text-anchor="middle" font-family="Unbounded,sans-serif" font-weight="800" font-size="9" fill="#08080a">${tr("priceA")}</text><text x="396" y="80" text-anchor="middle" font-family="Unbounded,sans-serif" font-weight="800" font-size="10" fill="#08080a">${tr("priceB")}</text></g>
<g class="aDrive"><polygon class="beam aF" style="--d:2.3s;--t:.7s" points="266,248 480,196 480,300" fill="url(#bm)"/>
<path d="M56 252Q56 240 68 238L96 232L120 210Q128 204 140 204H196Q208 204 218 214L238 236L258 242Q268 246 268 256V266H56Z" fill="#E5FF3D"/>
<path d="M128 213H160V235H104Z" fill="#1a2230"/><path d="M168 213H196Q202 213 207 219L224 235H168Z" fill="#1a2230"/><path d="M164 236V262" stroke="#00000040" stroke-width="2"/>
<rect x="54" y="246" width="7" height="11" rx="2" fill="#e5322d"/><ellipse class="carlamp" cx="263" cy="250" rx="6" ry="5" fill="#fff6c0"/>
<g><circle cx="104" cy="268" r="25" fill="#08080a"/><g class="spin"><circle cx="104" cy="268" r="20" fill="#16161a" stroke="#333" stroke-width="4"/><circle cx="104" cy="268" r="10" fill="#bdbdc4"/><path d="M104 258v20M94 268h20" stroke="#6a6a72" stroke-width="3"/></g></g>
<g><circle cx="222" cy="268" r="25" fill="#08080a"/><g class="spin"><circle cx="222" cy="268" r="20" fill="#16161a" stroke="#333" stroke-width="4"/><circle cx="222" cy="268" r="10" fill="#bdbdc4"/><path d="M222 258v20M212 268h20" stroke="#6a6a72" stroke-width="3"/></g></g>
</g></svg>`,

backend:()=>{const L=[[82,"$ POST /api/booking","#CFFFE3"],[100,"201 Created","#3DFF8F"],[124,"$ GET /api/orders","#CFFFE3"],[142,"200 OK","#3DFF8F"],[166,"$ POST /api/payments","#CFFFE3"],[184,"200 OK","#3DFF8F"]];
 const txt=L.map((l,i)=>`<text x="30" y="${l[0]}" font-family="JetBrains Mono,monospace" font-size="12" fill="${l[2]}">${l[1]}</text><rect class="cv" style="--d:${(.5+i*.55).toFixed(2)}s" x="24" y="${l[0]-13}" width="216" height="18" fill="#04100a"/>`).join("");
 const srv=[40,100,160].map((y,i)=>`<g class="aF" style="--d:${(.3+i*.2).toFixed(1)}s"><rect x="350" y="${y}" width="112" height="46" rx="8" fill="#0b1d14" stroke="#3DFF8F" stroke-opacity=".55"/><circle class="led" style="--d:${i*.4}s" cx="368" cy="${y+23}" r="4.5" fill="#3DFF8F"/><circle class="led" style="--d:${i*.4+.5}s" cx="384" cy="${y+23}" r="4.5" fill="#FFB020"/><path d="M404 ${y+16}h44M404 ${y+30}h44" stroke="#1f4a33" stroke-width="3" stroke-linecap="round"/></g>
 <path d="M248 ${y+23}H350" stroke="#1d3b2a" stroke-width="2" stroke-dasharray="4 5"/><circle class="pkt" style="--d:${(1+i*.5).toFixed(1)}s" cx="250" cy="${y+23}" r="4" fill="#3DFF8F"/><circle class="pkt" style="--d:${(1.8+i*.5).toFixed(1)}s" cx="250" cy="${y+23}" r="3" fill="#CFFFE3"/>`).join("");
 const chips=["login","payments","booking","admin"].map((c,i)=>`<g class="aU" style="--d:${(1.6+i*.2).toFixed(1)}s"><rect x="${18+i*58}" y="256" width="52" height="24" rx="12" fill="none" stroke="#3DFF8F" stroke-opacity=".6"/><text x="${44+i*58}" y="272" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.5" fill="#CFFFE3">${c}</text></g>`).join("");
 return `<svg viewBox="0 0 480 360" role="img" aria-label="A terminal types API calls, server lights blink and data packets flow">
<rect width="480" height="360" fill="#06100b"/>
<rect x="18" y="28" width="230" height="204" rx="10" fill="#04100a" stroke="#3DFF8F" stroke-opacity=".5"/><circle cx="36" cy="44" r="4" fill="#e5322d"/><circle cx="50" cy="44" r="4" fill="#ffb020"/><circle cx="64" cy="44" r="4" fill="#3dff8f"/><path d="M18 56H248" stroke="#14301f"/>
${txt}<text x="30" y="212" font-family="JetBrains Mono,monospace" font-size="12" fill="#CFFFE3">$ <tspan class="blk">_</tspan></text>
${srv}
<path d="M406 206V262" stroke="#1d3b2a" stroke-width="2" stroke-dasharray="4 5"/><circle class="pkv" cx="406" cy="208" r="4" fill="#3DFF8F"/>
<g class="aF" style="--d:1s"><path d="M372 282V316A34 9 0 0 0 440 316V282" fill="#0b1d14" stroke="#3DFF8F" stroke-opacity=".6"/><ellipse cx="406" cy="282" rx="34" ry="9" fill="#12301f" stroke="#3DFF8F" stroke-opacity=".6"/><text x="406" y="304" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10" fill="#3DFF8F">DB</text></g>
${chips}</svg>`},

other:()=>`<svg viewBox="0 0 480 360" role="img" aria-label="A blank key draws a custom shape around itself">
<rect width="480" height="360" fill="#0B0B0F"/>
<g><circle class="rot" cx="240" cy="180" r="128" fill="none" stroke="#F4EFE6" stroke-opacity=".25" stroke-width="2" stroke-dasharray="4 10"/></g>
<g class="orb"><circle cx="240" cy="52" r="6" class="fa"/><circle cx="351" cy="244" r="5" fill="#F4EFE6"/><circle cx="129" cy="244" r="4" class="fa"/></g>
<path class="draw" style="--d:.3s;--t:3s" pathLength="1" d="M240 26C346 18 436 92 426 190C416 290 326 338 240 330C148 336 56 290 56 190C56 96 140 34 240 26Z" stroke="#FF4A1C" stroke-width="4" fill="none" stroke-linecap="round"/>
<use class="keyf" href="#k" x="205" y="82" width="70" height="198" style="color:#FF4A1C"/>
<g class="aS" style="--d:2.8s" stroke="#F4EFE6" stroke-width="3" stroke-linecap="round"><path d="M92 70v16M84 78h16"/><path d="M392 280v14M385 287h14"/></g>
<g class="aS" style="--d:3.1s" stroke="#FF4A1C" stroke-width="3" stroke-linecap="round"><path d="M396 80v14M389 87h14"/><path d="M86 284v12M80 290h12"/></g>
<text class="aF" style="--d:2.6s" x="240" y="352" text-anchor="middle" font-family="Instrument Serif,serif" font-style="italic" font-size="20" fill="#F4EFE6">${tr("shape")}</text>
</svg>`
};

function render(d0){
  const d=LI(d0),t=d.theme,c=LC(d.slug),am=LANG==="am";
  chapter.style.cssText="--bg:"+t.bg+";--fg:"+t.fg+";--accent:"+t.accent+";--font:"+(am?"'Noto Sans Ethiopic'":t.font);
  const wa="https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(am?"ሰላም ሳሙኤል፣ የ"+d.label+" ንግድ አለኝ። "+c.wa:"Hi Samuel, I run a "+d.label+" business. "+c.wa);
  const em=CONTACT_EMAIL?'<a class="go ghostc" href="mailto:'+CONTACT_EMAIL+'?subject='+encodeURIComponent((am?"የድረ-ገጽ ጥያቄ፦ ":"Website enquiry: ")+d.label)+'&body='+encodeURIComponent(c.wa)+'">'+tr("emailBtn")+'</a>':"";
  chapter.innerHTML=
   '<div class="in"><h1 class="ch-title"><i>'+tr("websitesFor")+'</i>'+d.label+'</h1>'+
   '<p class="ch-lede">'+c.lede+'</p>'+
   '<p class="ch-problem">'+d.problem+'</p>'+
   '<div class="cols"><div><h2 class="hd">'+c.h+'</h2>'+
   '<h2>'+tr("build")+'</h2><ul>'+c.build.map(x=>"<li>"+x+"</li>").join("")+'</ul>'+
   '<h2>'+tr("get")+'</h2><ul>'+c.get.map(x=>"<li>"+x+"</li>").join("")+'</ul>'+
   '<div class="chips">'+tr("inc").map(x=>"<span>"+x+"</span>").join("")+'</div></div>'+
   '<div class="sc-wrap"><div class="scene" id="scene" role="button" tabindex="0" aria-label="'+tr("replay")+'">'+SCENES[d0.slug]()+'<span class="rp">'+tr("replay")+'</span></div>'+
   '<p class="note">'+tr("note")+'</p></div></div>'+
   '<div class="cta-row" style="--cd:'+CONTENT[d0.slug].cd+'"><a class="go" href="tel:+'+WHATSAPP+'" data-call="I want a '+d0.label+' website">'+tr("callBtn")+'</a>'+
   '<a class="go ghostc" href="'+wa+'" target="_blank" rel="noopener">'+tr("waBtn")+'</a>'+em+'</div></div>';
  const sc=chapter.querySelector("#scene"),replay=()=>{const s=sc.querySelector("svg");if(s)s.outerHTML=SCENES[d0.slug]()};
  sc.addEventListener("click",replay);
  sc.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();replay()}});
  chapter.scrollTop=0;
}

let current=null;
function open(slug,x,y,fromClick){
  const d=INDUSTRIES.find(i=>i.slug===slug);
  if(!d||current===slug)return;
  current=slug;
  render(d);
  chapter.classList.add("open");document.body.classList.add("copen");
  document.body.style.overflow="hidden";
  if(fromClick&&location.hash!=="#"+slug)history.pushState(null,"","#"+slug);
  if(!reduce&&x!=null){
    chapter.animate([{clipPath:"inset(0 "+(innerWidth-x)+"px 0 "+x+"px)"},{clipPath:"inset(0 0 0 0)"}],{duration:800,easing:"cubic-bezier(.7,0,.2,1)"});
    const s=document.createElement("div");s.className="seam";s.style.left=x+"px";document.body.appendChild(s);
    s.animate([{opacity:1,transform:"scaleX(1)"},{opacity:0,transform:"scaleX(30)"}],{duration:800,easing:"ease-out"}).onfinish=()=>s.remove();
  }
  back.focus({preventScroll:true});
}
function close(){
  if(!current)return;
  const done=()=>{document.querySelectorAll(".key.turn").forEach(k=>k.classList.remove("turn"));chapter.getAnimations().forEach(a=>a.cancel());chapter.classList.remove("open");document.body.classList.remove("copen");document.body.style.overflow="";current=null};
  if(!reduce){
    const x=innerWidth/2;
    chapter.animate([{clipPath:"inset(0 0 0 0)"},{clipPath:"inset(0 "+x+"px 0 "+x+"px)"}],
      {duration:500,easing:"cubic-bezier(.7,0,.2,1)",fill:"forwards"}).onfinish=done;
  }else done();
}
back.addEventListener("click",()=>{if(!current)return;history.replaceState(null,"",location.pathname+location.search);close()});
addEventListener("keydown",e=>{if(e.key==="Escape")back.click()});
function route(){
  const h=location.hash.slice(1);
  if(h==="work"){if(current)close();openWork();return}
  if(workOpen)closeWork();
  if(INDUSTRIES.some(i=>i.slug===h))open(h);
  else if(current)close();
}
