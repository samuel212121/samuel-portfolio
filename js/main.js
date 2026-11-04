// Applies the language to the whole page, then starts the router.
// ---- Language: apply to the whole page ----
const lgb=$("#lgb");
function applyLang(){
  const L=LANG;document.documentElement.lang=L;
  document.title=tr("title");
  const md=document.querySelector('meta[name=description]');if(md)md.content=tr("meta");
  document.querySelectorAll("[data-i]").forEach(el=>{el.textContent=tr(el.dataset.i)});
  document.querySelectorAll("[data-ia]").forEach(el=>el.setAttribute("aria-label",tr(el.dataset.ia)));
  $(".lg b").textContent=tr("logo");
  $("#h1").setAttribute("aria-label",tr("h1aria"));
  $(".l1").textContent=tr("l1");$(".l2").textContent=tr("l2");$(".l3").textContent=tr("l3");
  document.querySelectorAll(".ghosts span").forEach(s=>s.textContent=tr("same"));
  if(window.heroRetext)heroRetext();
  $("#hwa").href="https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(L==="am"?"ሰላም ሳሙኤል፣ ድረ-ገጽ እፈልጋለሁ።":"Hi Samuel, I need a website for my business.");
  $("#keyhint").textContent=tr("keyhint");
  document.querySelectorAll(".key").forEach(k=>{const d=LI(INDUSTRIES.find(x=>x.slug===k.dataset.slug));
    k.setAttribute("aria-label",tr("unlockAria")+" "+d.label);k.querySelector(".lb b").textContent=d.label;k.querySelector(".lb u").textContent=tr("unlock")});
  document.querySelectorAll("#biz button").forEach(b=>{const d=LI(INDUSTRIES.find(x=>x.slug===b.dataset.slug));b.innerHTML="<em>0"+b.dataset.n+"</em>"+d.label});
  $("#sgrid").innerHTML=tr("serv").map((s,i)=>'<article class="sv"><span class="n">0'+(i+1)+'</span><h3>'+s.t.replace(/&/g,"&amp;")+'</h3><p>'+s.p+'</p><div class="sc">'+s.c.map(x=>"<span>"+x+"</span>").join("")+'</div><a class="go2" href="#" data-call="'+s.call+'">'+s.b+'</a></article>').join("");
  const sel=$("#pfb"),pv=sel.value;sel.innerHTML=INDUSTRIES.map(d=>'<option value="'+d.label+'">'+LI(d).label+'</option>').join("");if(pv)sel.value=pv;
  $("#psnd").textContent=tr(snd?"sndOn":"sndOff");$("#pcopy").textContent=tr("pCopy");
  if(ph.classList.contains("open")){$("#pctx").textContent=ctxText(ctxMsg);$("#pwa").href="https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(tr("waHi")+ctxText(ctxMsg)+tr("dot"))}
  setTheme(root.dataset.theme,false);
  lgb.textContent=L==="am"?"EN":"አማ";lgb.setAttribute("aria-label",tr("langAria"));lgb.title=L==="am"?"English":"አማርኛ";
  buildWork();if(prevIdx>=0)openPrev(prevIdx);
  initWizard();
  if(current)render(INDUSTRIES.find(i=>i.slug===current));
  if(window.introLabels)introLabels();
  dispatchEvent(new Event("resize"));
}
function setLang(l,save){LANG=l;if(save){try{localStorage.setItem("lang",l)}catch(e){}}applyLang()}
lgb.addEventListener("click",()=>setLang(LANG==="am"?"en":"am",true));
applyLang();

addEventListener("hashchange",route);
route();
