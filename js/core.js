// Shared helpers, the key wall and contact links.
const $=s=>document.querySelector(s);
const wall=$("#wall"),chapter=$("#chapter"),back=$("#back");
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;

// Key wall: restaurant key glows (first chapter built end to end)
INDUSTRIES.forEach(d=>{
  const b=document.createElement("button");
  b.className="key";b.style.setProperty("--d",(-INDUSTRIES.indexOf(d)*.7)+"s");
  b.setAttribute("role","listitem");
  b.dataset.slug=d.slug;
  b.innerHTML='<span class="sw"><svg viewBox="0 0 60 170" aria-hidden="true"><use href="#k"/></svg></span><span class="lb"><b></b><u></u></span>';
  b.onmouseenter=b.onfocus=()=>{$("#keyhint").textContent=LI(d).tag};
  b.onmouseleave=b.onblur=()=>{$("#keyhint").textContent=tr("keyhint")};
  b.addEventListener("click",()=>{
    if(b.classList.contains("turn"))return;
    const r=b.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/3;
    b.classList.add("turn");
    setTimeout(()=>open(d.slug,x,y,true),reduce?0:550);
  });
  wall.appendChild(b);
});

function contactHref(subject){
  const s=encodeURIComponent(subject);
  return WHATSAPP?"https://wa.me/"+WHATSAPP+"?text="+s:"mailto:"+CONTACT_EMAIL+"?subject="+s;
}
$("#contactTop").href="tel:+"+WHATSAPP;$("#contactTop").dataset.call="I have a website enquiry";
