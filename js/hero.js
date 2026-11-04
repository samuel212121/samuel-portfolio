// Hero: the crowd of pawns and the orange one.
// ---- Hero: a crowd of identical pawns, one stands out ----
(function(){
  const cv=$("#field"),ctx=cv.getContext("2d"),hero=$("#top"),l1=$(".l1"),l2=$(".l2");
  l1.innerHTML=l1.textContent.split(" ").map((w,i)=>'<i style="--i:'+i+'">'+w+'</i>').join(" ");
  l2.innerHTML=[...l2.textContent].map((c,i)=>'<span style="--i:'+i+'">'+c+'</span>').join("");
  let ls=[...l2.children];
  window.heroRetext=()=>{l1.innerHTML=l1.textContent.split(" ").map((w,i)=>'<i style="--i:'+i+'">'+w+'</i>').join(" ");l2.innerHTML=[...l2.textContent].map((c,i)=>'<span style="--i:'+i+'">'+c+'</span>').join("");ls=[...l2.children]};
  let W,H,D,px=0,py=0,tx=0,ty=0,mx=-999,my=-999;const LT=()=>document.documentElement.dataset.theme==="light";
  const P=[[0,.27],[.05,.27],[.09,.19],[.15,.14],[.32,.08],[.52,.065],[.56,.14],[.61,.14],[.64,.07],[.68,.08]];
  function size(){
    D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=hero.offsetHeight;
    cv.width=W*D;cv.height=H*D;cv.style.height=H+"px";cv.style.top=hero.offsetTop+"px";ctx.setTransform(D,0,0,D,0,0);
    if(!px){px=tx=W*.6;py=ty=H*.45}
  }
  function pawn(x,y,h,lean,lit,o){
    const w=h*.27;
    ctx.save();ctx.translate(x,y);
    ctx.fillStyle=LT()?"rgba(0,0,0,.14)":"rgba(0,0,0,.5)";ctx.beginPath();ctx.ellipse(0,0,w*1.1,h*.05,0,0,7);ctx.fill();
    ctx.rotate(lean);
    const g=ctx.createLinearGradient(-w,0,w,0);
    if(o){g.addColorStop(0,"#6d1200");g.addColorStop(.3,"#ff7a4d");g.addColorStop(.55,"#ff4a1c");g.addColorStop(1,"#7a1600")}
    else{const LM=LT(),c=LM?196-lit*86:28+lit*130,f=k=>{const v=Math.max(0,Math.min(255,LM?c*(.8+.3*k):c*k))|0;return "rgb("+v+","+v+","+Math.min(255,v+6)+")"};
      g.addColorStop(0,f(.4));g.addColorStop(.3,f(1.15));g.addColorStop(.6,f(.8));g.addColorStop(1,f(.35))}
    ctx.fillStyle=g;
    const q=[];P.forEach(p=>q.push([p[1]*h,-p[0]*h]));for(let i=P.length-1;i>=0;i--)q.push([-P[i][1]*h,-P[i][0]*h]);
    ctx.beginPath();ctx.moveTo(q[0][0],q[0][1]);
    for(let i=1;i<q.length-1;i++)ctx.quadraticCurveTo(q[i][0],q[i][1],(q[i][0]+q[i+1][0])/2,(q[i][1]+q[i+1][1])/2);
    ctx.closePath();ctx.fill();
    ctx.beginPath();ctx.arc(0,-.8*h,.14*h,0,7);ctx.fill();
    ctx.restore();
  }
  function frame(t){
    if(scrollY+innerHeight>hero.offsetTop&&scrollY<hero.offsetTop+H){
      ctx.clearRect(0,0,W,H);
      px+=(tx-px)*.08;py+=(ty-py)*.08;
      const rows=9,hmax=Math.min(H*.36,300),ox=W*.72,kk=.82;
      for(let r=0;r<rows;r++){
        const k=r/(rows-1),h=hmax*(.2+.8*Math.pow(k,1.4)),yb=H*(.2+.5*Math.pow(k,1.15)),sp=h*.8;
        const off=(r%2)*sp/2-(px-W/2)*.06*(k+.2);
        for(let x=((off%sp)+sp)%sp-sp;x<W+sp;x+=sp){
          if(r>=5&&Math.abs(x-ox)<sp*.9)continue;
          const dx=px-x,g=Math.max(0,1-Math.hypot(dx,py-(yb-h*.5))/(h*3.5));
          const lean=-Math.sign(dx)*g*.2+Math.sin(t/900+x*.01+r)*.02;
          pawn(x,yb,h,lean,Math.min(1,.2+k*.35+g*.5),false);
        }
      }
      const oh=hmax*(.2+.8*Math.pow(kk,1.4))*1.15,oy=H*(.2+.5*Math.pow(kk,1.15))+Math.sin(t/700)*4;
      const gl=ctx.createRadialGradient(ox,oy-oh*.5,0,ox,oy-oh*.5,oh*1.7);
      gl.addColorStop(0,"rgba(255,74,28,"+(.38+.1*Math.sin(t/500))+")");gl.addColorStop(1,"rgba(255,74,28,0)");
      ctx.fillStyle=gl;ctx.fillRect(ox-oh*2,oy-oh*2.4,oh*4,oh*3);
      pawn(ox,oy,oh,Math.max(-.2,Math.min(.2,(px-ox)/W*.5)),1,true);
      {const cs=getComputedStyle(document.documentElement),tx=tr("pawn"),fs=Math.max(10,Math.min(13,W/90));
       ctx.font="700 "+fs+"px Inter,'Noto Sans Ethiopic',sans-serif";const tw=ctx.measureText(tx).width,pw=tw+22,ph2=fs+14,bx=ox-pw/2,by=Math.max(6,oy-oh*1.04-ph2-12);
       ctx.fillStyle=cs.getPropertyValue("--signal").trim()||"#FF4A1C";ctx.beginPath();ctx.roundRect(bx,by,pw,ph2,ph2/2);ctx.fill();
       ctx.beginPath();ctx.moveTo(ox-6,by+ph2-1);ctx.lineTo(ox+6,by+ph2-1);ctx.lineTo(ox,by+ph2+7);ctx.fill();
       ctx.fillStyle=cs.getPropertyValue("--onsig").trim()||"#0B0B0F";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(tx,ox,by+ph2/2+.5);ctx.textAlign="start";ctx.textBaseline="alphabetic"}
      const sl=ctx.createRadialGradient(px,py,0,px,py,260);
      const SL=LT()?"0,0,0":"255,255,255";sl.addColorStop(0,"rgba("+SL+",.07)");sl.addColorStop(1,"rgba("+SL+",0)");
      ctx.fillStyle=sl;ctx.fillRect(px-260,py-260,520,520);
      if(!reduce)ls.forEach(l=>{
        const r=l.getBoundingClientRect(),s=Math.max(0,1-Math.hypot(mx-(r.left+r.width/2),my-(r.top+r.height/2))/320);
        l.style.translate="0 "+(-s*16).toFixed(1)+"px";l.style.scale=(1+s*.1).toFixed(3);l.style.setProperty("--s",s.toFixed(2));
      });
    }
    if(!reduce)requestAnimationFrame(frame);
  }
  size();
  addEventListener("resize",()=>{size();if(reduce)frame(0)});
  new ResizeObserver(()=>{size();if(reduce)frame(0)}).observe(hero);
  if(!reduce)addEventListener("pointermove",e=>{tx=e.pageX;ty=e.pageY-hero.offsetTop;mx=e.clientX;my=e.clientY},{passive:true});
  requestAnimationFrame(frame);
})();
