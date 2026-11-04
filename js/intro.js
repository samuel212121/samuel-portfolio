// Eagle intro (10s nudge, auto-release at 40s) and the served-website scene.
// ---- Intro timeline: eagle arrives, then the website is served ----
(function(){
  const I=$("#intro"),s1=$("#s1"),s2=$("#s2"),eg=$("#eagle"),sun=$(".sun"),WS=[...document.querySelectorAll(".words .w")],biz=$("#biz"),clo=$("#cloche"),scr=$("#scr"),skip=$("#skip"),pull=$("#pull");
  const END=10.6,LIFT=8.4,cl=x=>Math.max(0,Math.min(1,x)),eo=x=>1-Math.pow(1-x,3),ei=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
  const DIRS=[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]];
  INDUSTRIES.forEach((d,i)=>{
    const li=document.createElement("li"),b=document.createElement("button");
    b.dataset.slug=d.slug;b.dataset.n=i+1;
    b.onclick=()=>{const r=b.getBoundingClientRect();open(d.slug,r.left+r.width/2,r.top+r.height/2,true)};
    li.appendChild(b);biz.appendChild(li);
  });
  let dx=[],dy=[],T=0,ended=false,released=false,held=false,raf=0,hold=0,auto=0,t0=performance.now();
  function measure(){
    WS.forEach(w=>w.style.transform="none");
    const R=I.getBoundingClientRect();
    WS.forEach((w,i)=>{const r=w.getBoundingClientRect();dx[i]=R.width/2-(r.left+r.width/2);dy[i]=R.height*.3-(r.top-R.top+r.height/2)});
  }
  function render(t){
    T=t;
    const p=eo(cl(t/2.6)),e=cl((t-4.7)/.8);
    eg.style.transform="translate(-50%,-50%) translate3d(0,"+(-(1-p)*28+Math.sin(performance.now()/600)*1.2).toFixed(2)+"vh,"+(-3200*(1-p)+e*1100).toFixed(0)+"px) rotateX("+((1-p)*40).toFixed(1)+"deg)";
    eg.style.opacity=1-e*e;sun.style.opacity=p*(1-e);
    WS.forEach((w,i)=>{
      const q=eo(cl((t-.8-.3*i)/1.3));
      w.style.transform="translate3d("+((1-q)*dx[i]-e*160).toFixed(1)+"px,"+((1-q)*dy[i]).toFixed(1)+"px,0) scale("+(.25+.75*q).toFixed(3)+")";
      w.style.opacity=q*(1-e);w.style.filter=q<.98?"blur("+((1-q)*10).toFixed(1)+"px)":"none";
    });
    s1.style.opacity=1-cl((t-5.2)/.6);s1.style.visibility=t>5.9?"hidden":"visible";
    s2.style.opacity=cl((t-5.3)/.6);I.classList.toggle("on2",t>5.8);
    [...biz.children].forEach((li,i)=>{
      const q=eo(cl((t-5.5-.32*i)/.9)),k=1-q,d=DIRS[i];
      li.style.opacity=q;
      li.style.transform="translate3d("+(d[0]*k*420).toFixed(0)+"px,"+(d[1]*k*260).toFixed(0)+"px,"+(-k*500).toFixed(0)+"px) rotateY("+(d[0]*k*80).toFixed(1)+"deg) rotateX("+(-d[1]*k*70).toFixed(1)+"deg)";
    });
    const L=ei(cl((t-LIFT)/1.2));
    clo.style.transform="translate("+(L*70).toFixed(1)+"px,"+(-L*210).toFixed(1)+"px) rotate("+(L*14).toFixed(1)+"deg)";
    scr.style.opacity=cl((t-LIFT-.7)/.8);
    s2.classList.toggle("steam",t>LIFT+.4);
  }
  function done(){ended=true;introLabels()}
  const HOLD=3.9;
  function release(){
    if(released||ended||T<2.8)return;
    released=true;clearTimeout(hold);clearTimeout(auto);
    s1.classList.add("off");s1.classList.remove("nudge");pull.classList.remove("show");
    t0=performance.now()-HOLD*1000;
  }
  function tick(n){
    let t=(n-t0)/1000;
    if(!released&&t>=HOLD){t=HOLD;t0=n-HOLD*1000;if(!held){held=true;pull.classList.add("show");hold=setTimeout(()=>s1.classList.add("nudge"),10000);auto=setTimeout(release,(40-HOLD)*1000)}}
    render(Math.min(t,END));
    if(t<END)raf=requestAnimationFrame(tick);else done();
  }
  function replay(){
    clearTimeout(hold);clearTimeout(auto);cancelAnimationFrame(raf);
    released=ended=held=false;
    s1.classList.remove("off","nudge");pull.classList.remove("show");introLabels();
    scrollTo(0,0);t0=performance.now();render(0);raf=requestAnimationFrame(tick);
  }
  skip.onclick=()=>{if(ended)$("#top").scrollIntoView({behavior:reduce?"auto":"smooth"});else{released=true;clearTimeout(hold);clearTimeout(auto);s1.classList.add("off");pull.classList.remove("show");t0=performance.now()-END*1000}};
  document.querySelectorAll(".again").forEach(b=>b.onclick=replay);
  window.introLabels=()=>{skip.textContent=tr(ended?"scroll":"skip");pull.textContent=tr(matchMedia("(pointer:coarse)").matches?"pullTouch":"pull")};introLabels();
  measure();
  if(reduce){released=true;render(END);done()}else{render(0);raf=requestAnimationFrame(tick);
    eg.addEventListener("click",release);pull.onclick=release;
    addEventListener("pointermove",e=>{I.style.setProperty("--ry",((e.clientX/innerWidth-.5)*12).toFixed(1));I.style.setProperty("--rx",(-(e.clientY/innerHeight-.5)*8).toFixed(1))},{passive:true})}
  addEventListener("resize",()=>{measure();render(T)});
  document.fonts&&document.fonts.ready.then(()=>{measure();render(T)});
  new ResizeObserver(()=>dispatchEvent(new Event("resize"))).observe(I);
})();
