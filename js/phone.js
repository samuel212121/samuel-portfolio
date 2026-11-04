// The desk phone that opens from every contact button.
// ---- Desk phone: every contact button opens it ----
const ph=$("#phone"),pd=$("#pd"),psv=$("#phsvg"),NUM="0988133678",TEL="tel:+"+WHATSAPP;
let ptimers=[],opener=null,prevOv="",ctxMsg="",snd=(()=>{try{return localStorage.getItem("snd")!=="off"}catch(e){return true}})(),ac;
$("#pkeys").innerHTML=[..."123456789*0#"].map((c,i)=>{const x=175+(i%3)*45,y=300+Math.floor(i/3)*34;return '<g class="pk" data-d="'+c+'"><circle cx="'+x+'" cy="'+y+'" r="13"/><text x="'+x+'" y="'+(y+4)+'">'+c+'</text></g>'}).join("");

if(!CONTACT_EMAIL)$("#pfe").hidden=true;
function later(f,ms){ptimers.push(setTimeout(f,ms))}
function beep(){if(!snd)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==="suspended")ac.resume();const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=880;g.gain.value=.04;o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+.04)}catch(e){}}
function openPhone(ctx){
  opener=document.activeElement;prevOv=document.body.style.overflow;document.body.style.overflow="hidden";
  ctxMsg=ctx||"I have a website enquiry";
  $("#pctx").textContent=ctxText(ctxMsg);
  $("#pwa").href="https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(tr("waHi")+ctxText(ctxMsg)+tr("dot"));
  const m=INDUSTRIES.find(d=>ctxMsg.includes(d.label));if(m)$("#pfb").value=m.label;
  ph.classList.remove("done");psv.classList.remove("lift","calling");pd.textContent="";$("#pf").hidden=true;
  ph.classList.add("open");ph.setAttribute("aria-hidden","false");$("#pclose").focus();
  const fin=()=>{pd.textContent=NUM;ph.classList.add("done");psv.classList.add("lift","calling")};
  if(reduce){fin();return}
  later(()=>psv.classList.add("lift"),700);
  [...NUM].forEach((c,i)=>later(()=>{
    pd.textContent=NUM.slice(0,i+1)+"_";
    const k=psv.querySelector('.pk[data-d="'+c+'"]');k.classList.add("press");setTimeout(()=>k.classList.remove("press"),130);beep();
  },1300+i*190));
  later(()=>{fin();if(matchMedia("(pointer:coarse)").matches)later(()=>{if(ph.classList.contains("open")&&$("#pf").hidden)location.href=TEL},1800)},1300+NUM.length*190+300);
}
function closePhone(){
  ptimers.forEach(clearTimeout);ptimers=[];
  ph.classList.remove("open");ph.setAttribute("aria-hidden","true");document.body.style.overflow=prevOv;
  if(opener&&opener.focus)opener.focus();
}
document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("[data-call]");if(a){e.preventDefault();openPhone(a.dataset.call)}});
$("#pclose").onclick=closePhone;
addEventListener("keydown",e=>{
  if(!ph.classList.contains("open"))return;
  if(e.key==="Escape"){e.stopImmediatePropagation();closePhone();return}
  if(e.key==="Tab"){
    const f=[...ph.querySelectorAll("a[href],button,input,select,textarea")].filter(x=>!x.hidden&&x.getClientRects().length);
    const first=f[0],last=f[f.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  }
},true);
$("#pcopy").onclick=async()=>{const b=$("#pcopy");let t=tr("pCopied");try{await navigator.clipboard.writeText(NUM)}catch(err){t=tr("pFail")}b.textContent=t;setTimeout(()=>b.textContent=tr("pCopy"),1500)};
$("#psnd").onclick=()=>{snd=!snd;try{localStorage.setItem("snd",snd?"on":"off")}catch(e){}$("#psnd").textContent=tr(snd?"sndOn":"sndOff");beep()};
$("#pform").onclick=()=>{const f=$("#pf");f.hidden=!f.hidden;if(!f.hidden)$("#pfn").focus()};
function formMsg(){const o=$("#pfb").selectedOptions[0];return tr("formMsg")($("#pfn").value.trim(),o?o.textContent:"",$("#pfm").value.trim())}
$("#pf").onsubmit=e=>{e.preventDefault();window.open("https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(formMsg()),"_blank","noopener")};
$("#pfe").onclick=()=>{if($("#pf").reportValidity())location.href="mailto:"+CONTACT_EMAIL+"?subject="+encodeURIComponent(tr("formSubj")+$("#pfn").value.trim())+"&body="+encodeURIComponent(formMsg())};
