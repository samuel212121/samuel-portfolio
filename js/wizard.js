// Key cursor ring, step flow and the brief wizard.
// ---- Key invitation: cursor ring, idle jingle, headline spotlight ----
const kc=$("#kc");
if(matchMedia("(hover:hover) and (pointer:fine)").matches)addEventListener("pointermove",e=>{kc.style.transform="translate("+e.clientX+"px,"+e.clientY+"px)";kc.classList.toggle("on",!!(e.target.closest&&e.target.closest(".key"))&&!current)},{passive:true});
if(!reduce){
  setInterval(()=>{
    const hb=$("#top").getBoundingClientRect();
    if(current||document.hidden||hb.top>innerHeight*.6||hb.bottom<0)return;
    const k=keys[Math.random()*keys.length|0];
    if(k.matches(":hover")||k.classList.contains("turn"))return;
    k.classList.add("jingle");setTimeout(()=>k.classList.remove("jingle"),950);
  },4200);
  const gs=[...document.querySelectorAll(".ghosts span")];
  addEventListener("pointermove",e=>gs.forEach(s=>{const r=s.getBoundingClientRect();s.style.setProperty("--mx",(e.clientX-r.left)+"px");s.style.setProperty("--my",(e.clientY-r.top)+"px")}),{passive:true});
}

// ---- Generic step flow (used by quiz and brief wizard) ----
function flow(root,label,steps,done){
  let i=0,a=[];
  const show=()=>{
    if(i>=steps.length){root.innerHTML=done(a);return}
    const s=steps[i];
    root.innerHTML='<div><p class="step">'+label+' '+(i+1)+' '+tr("of")+' '+steps.length+'</p><h3>'+s.q+'</h3><div class="opts">'+
      s.o.map((o,k)=>'<button class="opt" data-k="'+k+'">'+o[0]+'</button>').join("")+'</div></div>';
    root.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{a.push(s.o[+b.dataset.k]);i++;show()});
  };
  if(root._rs)root.removeEventListener("click",root._rs);
  root._rs=e=>{if(e.target.closest("[data-restart]")){i=0;a=[];show()}};
  root.addEventListener("click",root._rs);
  show();
}

// ---- Brief wizard: industry, goal, timeline, then WhatsApp or email ----
function initWizard(){flow($("#wizard"),tr("step"),[
 {q:tr("q1"),o:INDUSTRIES.map(d=>[LI(d).label,LI(d).label])},
 {q:tr("q2"),o:tr("goals")},
 {q:tr("q3"),o:tr("when")}
],a=>{
  const msg=tr("briefMsg")(a[0][1],a[1][1],a[2][1]);
  const wa=WHATSAPP?'<a class="go2" href="https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(msg)+'">'+tr("sendWa")+'</a>':"";
  return '<div class="res" style="--c:var(--signal)"><b>'+tr("briefT")+'</b><p>'+msg+'</p>'+wa+
    '<a class="go2'+(WHATSAPP?' ghost':'')+'" href="mailto:'+CONTACT_EMAIL+'?subject='+encodeURIComponent(tr("briefSubj")+a[0][1])+'&body='+encodeURIComponent(msg)+'">'+tr("sendMail")+'</a>'+
    '<button class="go2 ghost" data-restart>'+tr("again2")+'</button></div>';
})}
