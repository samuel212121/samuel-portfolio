// Light and dark mode.
// ---- Theme: dark / light ----
const root=document.documentElement,tg=$("#tg");
function setTheme(m,save){
  root.dataset.theme=m;
  tg.setAttribute("aria-checked",String(m==="light"));
  tg.setAttribute("aria-label",tr(m==="light"?"swDark":"swLight"));
  $("#tgl").textContent=tr(m==="light"?"light":"dark");
  if(save){try{localStorage.setItem("theme",m)}catch(e){}}
}
tg.onclick=()=>setTheme(root.dataset.theme==="light"?"dark":"light",true);
setTheme(root.dataset.theme==="light"?"light":"dark");

// top bar stays readable over the dark intro in both modes
const bar=$("#bar"),introEl=$("#intro");
function barTone(){bar.classList.toggle("ondark",introEl.getBoundingClientRect().bottom>70)}
addEventListener("scroll",barTone,{passive:true});addEventListener("resize",barTone);barTone();
