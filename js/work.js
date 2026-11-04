// Work page: edit the WORKS list below to add your real projects and links.
// ---- Work: curved 3D carousel + in-page preview ----
// To add a real project: put its link in "url" below. While "url" is empty, the Visit site button does nothing.
const WORKS=[
 {slug:"restaurant",title:"Project 01",type:"Restaurant website",blurb:"A sample project. Your real work and link replace this card.",built:["Menu pages","Online table booking","Maps listing"],url:""},
 {slug:"furniture",title:"Project 02",type:"Furniture catalogue",blurb:"A sample project. Your real work and link replace this card.",built:["Product galleries","Custom order form","Order tracking"],url:""},
 {slug:"health",title:"Project 03",type:"Clinic website",blurb:"A sample project. Your real work and link replace this card.",built:["Doctor profiles","Appointment booking","Maps listing"],url:""},
 {slug:"school",title:"Project 04",type:"School website",blurb:"A sample project. Your real work and link replace this card.",built:["Admissions and fees","Events calendar","Parent portal"],url:""},
 {slug:"corporate",title:"Project 05",type:"Corporate website",blurb:"A sample project. Your real work and link replace this card.",built:["Services pages","Project references","Quote requests"],url:""},
 {slug:"cars",title:"Project 06",type:"Car dealership",blurb:"A sample project. Your real work and link replace this card.",built:["Inventory filters","Test-drive booking","Financing forms"],url:""},
 {slug:"backend",title:"Project 07",type:"Booking system",blurb:"A sample project. Your real work and link replace this card.",built:["API and login","Admin dashboard","Payments"],url:""},
 {slug:"other",title:"Project 08",type:"Custom website",blurb:"A sample project. Your real work and link replace this card.",built:["Planned around customers","Custom features","SEO"],url:""}
];
const work=$("#work"),ring=$("#wring"),wstage=$("#wstage"),wprev=$("#wprev");
let prevIdx=-1,workOpen=false,rot=0,vel=0,dragging=false,lx=0,moved=0,pause=0,lastT=0,wraf=0,wPrevOv="";
const isSample=w=>w.blurb===I18N.en.blurb,wType=w=>LANG==="am"&&isSample(w)?AM.works[w.slug].type:w.type,wBuilt=w=>LANG==="am"&&isSample(w)?AM.works[w.slug].built:w.built,wTitle=(w,i)=>LANG==="am"&&isSample(w)?tr("projectWord")+" 0"+(i+1):w.title,wBlurb=w=>LANG==="am"&&isSample(w)?tr("blurb"):w.blurb;
function wmock(w,big){
  const d=LI(INDUSTRIES.find(i=>i.slug===w.slug)),t=d.theme;
  return '<div class="wm'+(big?' big':'')+'" style="--bg:'+t.bg+';--fg:'+t.fg+';--accent:'+t.accent+';--font:'+t.font+'"><div class="wtb"><i></i><i></i><i></i></div><div class="wpg"><small>'+wType(w)+'</small><h4>'+d.tag+'</h4><span class="wbtn">'+tr("getStarted")+'</span><div class="ln"></div><div class="ln" style="width:70%"></div><div class="ln" style="width:85%"></div></div></div>';
}
let cards=[];
function buildWork(){ring.innerHTML="";cards=WORKS.map((w,i)=>{
  const b=document.createElement("button");b.className="wc";b.type="button";
  b.setAttribute("aria-label",wTitle(w,i)+", "+wType(w));
  b.innerHTML=wmock(w,false)+'<span class="wlab">0'+(i+1)+' · '+wType(w)+'</span>';
  b.addEventListener("click",()=>{if(moved<6)openPrev(i)});
  ring.appendChild(b);return b;
});if(workOpen)layoutRing()}
buildWork();
const STEP=360/WORKS.length;
function layoutRing(){
  const cw=parseFloat(getComputedStyle(wstage).getPropertyValue("--cw"))||250,R=cw*1.5;
  ring.style.transform="translateZ("+R+"px)";
  cards.forEach((c,i)=>{
    const a=i*STEP+rot,n=((a%360)+540)%360-180,ab=Math.abs(n);
    c.style.transform="rotateY("+a.toFixed(2)+"deg) translateZ("+(-R)+"px)";
    const o=ab<78?1:Math.max(0,1-(ab-78)/26);
    c.style.opacity=o.toFixed(2);c.style.pointerEvents=ab<80?"auto":"none";c.style.visibility=o>0?"visible":"hidden";
  });
}
function wtick(t){
  const dt=Math.min(.05,(t-lastT)/1000||0);lastT=t;
  if(!dragging){
    if(Math.abs(vel)>.01){rot+=vel*dt;vel*=Math.pow(.04,dt)}
    else if(!reduce&&t>pause&&!wprev.classList.contains("open"))rot-=7*dt;
  }
  layoutRing();
  if(workOpen)wraf=requestAnimationFrame(wtick);
}
wstage.addEventListener("pointerdown",e=>{dragging=true;lx=e.clientX;moved=0;vel=0});
addEventListener("pointermove",e=>{
  if(!dragging)return;const dx=e.clientX-lx;lx=e.clientX;moved+=Math.abs(dx);
  rot-=dx*.28;vel=-dx*.28*60;pause=performance.now()+2500;
});
addEventListener("pointerup",()=>{if(dragging){dragging=false;pause=performance.now()+2500;setTimeout(()=>{moved=0},0)}});
addEventListener("pointercancel",()=>{dragging=false});
wstage.addEventListener("wheel",e=>{if(!workOpen)return;rot+=(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)*.12;pause=performance.now()+2500},{passive:true});
function openWork(){
  if(workOpen)return;workOpen=true;
  wPrevOv=document.body.style.overflow;document.body.style.overflow="hidden";
  work.classList.add("open");document.body.classList.add("wopen");work.setAttribute("aria-hidden","false");
  layoutRing();lastT=performance.now();cancelAnimationFrame(wraf);wraf=requestAnimationFrame(wtick);
  $("#wback").focus({preventScroll:true});
}
function closeWork(){
  if(!workOpen)return;workOpen=false;closePrev();cancelAnimationFrame(wraf);
  work.classList.remove("open");document.body.classList.remove("wopen");work.setAttribute("aria-hidden","true");document.body.style.overflow=wPrevOv;
}
$("#wback").addEventListener("click",()=>{history.replaceState(null,"",location.pathname+location.search);closeWork()});
function openPrev(i){
  const w=WORKS[i];prevIdx=i;
  const visit=w.url?'<a class="go2" href="'+w.url+'" target="_blank" rel="noopener">'+tr("visit")+'</a>':'<a class="go2" href="#" data-empty>'+tr("visit")+'</a>';
  wprev.innerHTML='<div class="wp" role="dialog" aria-modal="true" aria-label="'+wTitle(w,i)+'"><button class="wx" id="wx" aria-label="'+tr("pClose")+'">✕</button>'+
    '<div class="wbig">'+wmock(w,true)+'</div><div><p class="wtype">'+wType(w)+'</p><h3>'+wTitle(w,i)+'</h3><p>'+wBlurb(w)+'</p>'+
    '<ul>'+wBuilt(w).map(x=>"<li>"+x+"</li>").join("")+'</ul>'+visit+
    '<a class="go2 ghost" href="#" data-call="I want a project like '+w.title+' ('+w.type+')">'+tr("startLike")+'</a></div></div>';
  wprev.classList.add("open");
  const ve=wprev.querySelector("[data-empty]");if(ve)ve.onclick=e=>e.preventDefault();
  $("#wx").onclick=closePrev;$("#wx").focus({preventScroll:true});
}
function closePrev(){wprev.classList.remove("open");prevIdx=-1}
wprev.addEventListener("click",e=>{if(e.target===wprev)closePrev()});
addEventListener("keydown",e=>{
  if(!workOpen||ph.classList.contains("open"))return;
  if(e.key==="Escape"){if(wprev.classList.contains("open"))closePrev();else $("#wback").click()}
  else if(e.key==="ArrowRight"){rot-=STEP;pause=performance.now()+2500}
  else if(e.key==="ArrowLeft"){rot+=STEP;pause=performance.now()+2500}
});
addEventListener("resize",()=>{if(workOpen)layoutRing()});
