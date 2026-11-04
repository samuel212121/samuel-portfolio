// Meet Samuel: the flipping photo and the big words.
// ---- Meet Samuel: photo flips ----
(function(){
  const f=$("#flip");let timer=0;
  const flip=()=>f.classList.toggle("f");
  const auto=()=>{clearInterval(timer);if(!reduce)timer=setInterval(()=>{if(!document.hidden&&!f.matches(":hover"))flip()},5200)};
  f.addEventListener("click",()=>{flip();auto()});
  f.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();flip();auto()}});
  auto();
})();


// big words fill the stage width whatever the font
(function(){
  const st=$("#mst"),ws=[...document.querySelectorAll(".mw")];
  function fit(){
    const W=st.clientWidth;if(!W)return;
    ws.forEach(w=>{
      w.style.fontSize="100px";
      const r=document.createRange();r.selectNodeContents(w);
      const tw=r.getBoundingClientRect().width||1;
      w.style.fontSize=(100*W*.94/tw).toFixed(1)+"px";
    });
  }
  fit();addEventListener("resize",fit);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
})();
