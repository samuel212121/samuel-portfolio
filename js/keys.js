// Keys follow the cursor.
// ---- Keys look at the cursor and glow as it gets close ----
const keys=[...document.querySelectorAll(".key")];
function aim(px,py){
  keys.forEach(k=>{
    if(k.classList.contains("turn"))return;
    const r=k.getBoundingClientRect();
    const cx=r.left+r.width/2,cy=r.top+r.height*.6,g=Math.max(0,1-Math.hypot(px-cx,py-cy)/280);
    const rot=-Math.max(-22,Math.min(22,(px-cx)/r.width*16))*g;
    k.style.transform="rotate("+rot.toFixed(1)+"deg) translateY("+(g*10).toFixed(1)+"px) scale("+(1+g*.06).toFixed(3)+")";
    k.style.setProperty("--g",g.toFixed(2));
  });
}
if(!reduce){
  addEventListener("pointermove",e=>aim(e.clientX,e.clientY),{passive:true});
  document.documentElement.addEventListener("pointerleave",()=>keys.forEach(k=>{if(!k.classList.contains("turn")){k.style.transform="";k.style.setProperty("--g",0)}}));
}
