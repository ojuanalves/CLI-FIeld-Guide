/* bubble of the recognised text */
"use strict";
/* ---------- the bubble of the recognised text ----------
   One piece of glass from start to end. At rest it is the button. Pressed, a drop swells out of it, stretches into the
   panel a little past its size, and settles. Closing, the panel shrinks to a drop that melts back into the button.
   The shapes are drawn by the shader; here they are only rectangles on springs. The first line never leaves its place. */
var bubE=document.createElement("div");bubE.className="bub";bubE.hidden=true;bubE.innerHTML='<div class="bc"><div class="bi"></div></div><div class="bh"></div>';document.body.appendChild(bubE);
var bubH=$(".bh",bubE),bubC=$(".bc",bubE),bubI=$(".bi",bubE),bubQ=null,bubUp=false,bubR=0,bubB=null,bubP=null,bubV=null,bubA=null,bubIn=0,bubL=null,bubOut=0;
function bubPill(){var b=bubQ;if(!b||!b.isConnected||b.hidden||!nP.classList.contains("open")||!b.closest(".notes.in"))return null;var r=b.getBoundingClientRect();return r.width?[r.left,r.top,r.right,r.bottom]:null}
/* called whenever the button may have moved, changed or gone away */
function bubSync(b){
  if(b&&b!==bubQ){if(b.hidden)return;bubStop();bubQ=b}
  var p=bubPill();if(!p){if(bubUp)return bubHide();if(!bubP&&!bubE.hidden)bubGone();return}
  if(bubP)return;if(bubOut){bubOut=0;cancelAnimationFrame(bubR);bubH.style.opacity=""}var fresh=bubE.hidden;bubH.innerHTML=bubQ.innerHTML;bubE.hidden=false;
  bubL=p;bubE.style.cssText="left:"+p[0]+"px;top:"+p[1]+"px;width:"+(p[2]-p[0])+"px;height:"+(p[3]-p[1])+"px";bubH.style.cssText="width:"+(p[2]-p[0])+"px";
  if(fresh&&!calm.matches){bubIn=performance.now();cancelAnimationFrame(bubR);bubR=requestAnimationFrame(bubFade)}
  bubRest(true);
}
function bubFade(n){var e=c01((n-bubIn)/150);if(bubP||!bubL)return;bubRest(false);if(e<1)bubR=requestAnimationFrame(bubFade)}
function bubRest(fresh){var e=bubIn?sst(0,1,(performance.now()-bubIn)/150):1,p=bubL,i=(1-e)*7;if(e>=1)bubIn=0;bubH.style.opacity=e<1?e:"";if(glassPop)glassPop("b",p,[[p[0]+i*2,p[1]+i,p[2]-p[0]-i*4,p[3]-p[1]-i*2,17]],0,fresh,undefined,e)}
/* the text is no longer selected: the button gathers into a drop, and the drop closes */
function bubGone(){
  var q=bubL,t0=0;if(bubOut)return;if(!q||calm.matches||!glassPop||!nP.classList.contains("open"))return bubStop();
  bubOut=1;bubIn=0;cancelAnimationFrame(bubR);var cx=(q[0]+q[2])/2,cy=(q[1]+q[3])/2,W=q[2]-q[0],H=q[3]-q[1],lo=bubH.style.opacity===""?1:+bubH.style.opacity;
  bubR=requestAnimationFrame(function f(n){
    if(!bubOut)return;var first=!t0;t0=t0||n;var u=(n-t0)/340;if(u>=1)return bubStop();
    var a=sst(0,.62,u),z=sst(.55,1,u),w=(W+(40-W)*a)*(1-z),h=(H+(20-H)*a)*(1-z*.9);w=Math.max(w,h*.9,2);h=Math.max(h,2);
    bubH.style.opacity=lo*(1-sst(0,.3,u));glassPop("b",q,[[cx-w/2,cy-h/2,w,h,Math.min(w,h)/2]],0,first,undefined,1-sst(.82,1,u));
    bubR=requestAnimationFrame(f);
  });
}
function bubStop(){bubOut=0;cancelAnimationFrame(bubR);bubUp=false;bubP=bubV=bubB=bubL=null;bubIn=0;bubE.hidden=true;bubE.classList.remove("on");bubI.innerHTML="";if(glassPop)glassPop("b",null,[],0)}
function bubShow(head,rows,kb){
  var p=bubPill()||bubL,was=bubUp;if(!p)return;cancelAnimationFrame(bubR);bubIn=0;
  var vw=document.documentElement.clientWidth,s=bubE.style,W=Math.max(Math.min(330,vw-16),Math.min(p[2]-p[0],vw-16));
  bubOut=0;bubE.hidden=false;bubE.classList.toggle("in",!was);bubE.classList.add("on");bubH.innerHTML=head;bubH.style.opacity="";bubI.innerHTML=rows;s.width=W+"px";s.height="auto";bubC.style.height="auto";var H=bubI.offsetHeight;bubC.style.height="";
  var l=between(was?bubB[0]:p[0],8,Math.max(8,vw-W-8)),t=between(was?bubB[1]:p[1],8,Math.max(8,innerHeight-H-8));
  bubB=[l,t,l+W,t+H];s.left=l+"px";s.top=t+"px";s.height=H+"px";bubH.style.width=W+"px";bubUp=true;bubL=p;
  if(!was){var cx=(p[0]+p[2])/2,cy=(p[1]+p[3])/2;if(!bubP)bubP=[cx-22,cy-8,cx+22,cy+8];bubV=bubV||[0,0,0,260]}
  bubV=bubV||[0,0,0,0];bubA=null;if(kb){var f=$("button",bubI);if(f)f.focus({preventScroll:true})}
  if(calm.matches){bubP=bubB.slice();return bubDraw(1,1,true)}
  bubGo(true,was);
}
function bubHide(now){if(!bubUp)return;bubUp=false;cancelAnimationFrame(bubR);if(now===true||calm.matches){bubStop();bubSync();return}bubA=null;bubV=bubV||[0,0,0,0];bubGo(false)}
/* k: how far it is from the button to the panel; a: opacity of the actions */
function bubDraw(k,a,fresh,fade){
  var P=bubP,B=bubB,q=bubL,w=Math.max(8,P[2]-P[0]),h=Math.max(8,P[3]-P[1]),m=Math.min(w,h)/2,r=m+(Math.min(15,m)-m)*sst(.35,1,k),e=sst(0,.9,k),L=[],f=fade===undefined?1:fade;
  if(k<.985&&!(fade<1))L.push([q[0],q[1],q[2]-q[0],q[3]-q[1],17]);var y=(1-sst(.5,.95,k))*Math.min(9,h/4);L.push([P[0],P[1]+y,w,h-y,r]);
  bubH.style.transform=k>=1?"":"translate("+((q[0]-B[0])*(1-e)).toFixed(2)+"px,"+((q[1]-B[1])*(1-e)).toFixed(2)+"px)";if(f<1)bubH.style.opacity=f;
  var s=bubC.style;s.opacity=a>=1?"":a;s.clipPath=k>=1?"":"inset("+[P[1]-B[1],B[2]-P[2],B[3]-P[3],P[0]-B[0]].map(function(v){return v.toFixed(1)+"px"}).join(" ")+" round "+r.toFixed(1)+"px)";
  var z=bubI.style;if(a>=1&&k>=.97)z.transform=z.filter="";else{z.transform="translate("+(((P[0]+P[2]-B[0]-B[2])/2)*.3).toFixed(1)+"px,"+((P[1]-B[1])*.5).toFixed(1)+"px) scale("+(.96+.04*Math.min(1,k)).toFixed(3)+")";z.filter=a<1?"blur("+(5*(1-a)).toFixed(1)+"px)":""}
  if(glassPop)glassPop("b",bubA||(bubA=[Math.min(q[0],B[0])-16,Math.min(q[1],B[1])-10,Math.max(q[2],B[2])+16,Math.max(q[3],B[3])+22]),L,k<=0||k>=.985?0:26*sst(0,.12,k)*(1-sst(.62,.97,k)),fresh,undefined,f);
}
function bubGo(open,was){
  var lost=!open&&!nP.classList.contains("open"),q=bubPill()||bubL;bubL=q;var cx=(q[0]+q[2])/2,cy=(q[1]+q[3])/2,drop=[cx-22,cy-8,cx+22,cy+8],B=bubB,T=open?B:lost?[B[0]+12,B[1]+6,B[2]-12,B[3]-18]:drop,K=open?[330,300,330,250]:[300,280,300,240],Z=open?.9:1,last=0,t0=0,full=(B[3]-B[1])-16;
  bubDraw(was||lost?1:c01((bubP[3]-bubP[1]-16)/full),open?was?1:0:1,true);
  bubR=requestAnimationFrame(function f(n){
    var dt=last?Math.min(.034,(n-last)/1000):.016;last=n;t0+=dt;
    for(var s=0;s<4;s++)for(var i=0;i<4;i++){bubV[i]+=((T[i]-bubP[i])*K[i]-2*Z*Math.sqrt(K[i])*bubV[i])*dt/4;bubP[i]+=bubV[i]*dt/4}
    var far=Math.max.apply(0,bubP.map(function(v,i){return Math.abs(v-T[i])})),v=Math.max.apply(0,bubV.map(Math.abs)),k=was||lost?1:c01((bubP[3]-bubP[1]-16)/full);
    if(open&&far<.25&&v<5){bubP=B.slice();bubV=null;return bubDraw(1,1)}
    if(!open&&(lost?t0>.12:far<2.5&&v<120)){bubP=bubV=null;bubE.classList.remove("on");bubI.innerHTML="";bubC.style.cssText=bubI.style.cssText="";bubH.style.cssText="";if(lost)return bubStop();return bubSync()}
    bubDraw(k,open?was?1:sst(.05,.26,t0):1-sst(0,.16,t0),false,lost?1-sst(0,.11,t0):undefined);
    bubR=requestAnimationFrame(f);
  });
}
glassHook.push(function(){if(!bubP)bubSync();else if(bubUp&&!bubV)bubDraw(1,1,true)});
document.addEventListener("pointerdown",function(e){if(bubUp&&!bubE.contains(e.target))bubHide()},true);
addEventListener("resize",function(){bubHide(true)});
bubE.addEventListener("mousedown",function(e){e.preventDefault()});
bubH.addEventListener("click",function(){bubHide()});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&bubUp&&!popUp){e.preventDefault();e.stopImmediatePropagation();var f=bubE.contains(document.activeElement);bubHide();if(f)nFocusBack()}},true);
bubE.addEventListener("keydown",function(e){var d={ArrowDown:1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();var B=$$("button",bubI),i=B.indexOf(document.activeElement);B[(i+d+B.length)%B.length].focus()});
function nFocusBack(){var n=nLast(nVis());if(n&&nEls[n.id])$("textarea",nEls[n.id]).focus({preventScroll:true})}
popE.addEventListener("click",function(e){
  var b=e.target.closest("[data-m]");if(!b)return;var m=b.dataset.m,n=nBy(b.dataset.i);if(!n)return;var at=popE.getBoundingClientRect();
  if(m==="col"){n.c=b.dataset.c;nSave();nPaint();$$("[data-m=col]",popE).forEach(function(o){o.classList.toggle("on",o===b)});return}
  if(m!=="dl"&&m!=="old")popHide();
  if(m==="dlt"||m==="dlm")nFile(n,m==="dlm");
  if(/^f[bis]$/.test(m))nFmt(n,m[1]);
  if(/^l[unh]$/.test(m))nList(n,m[1]);
  if(/^t(cut|copy|paste)$/.test(m))nText(m,n);
  if(/^(new|close|copy|dl|wipe|old)$/.test(m))nDo(m,n,b,at.left+(m==="dl"?60:0),at.top);
  if(m==="re"){n.p=n.p||nSpot(nLast(nVis()));delete n.x;nSave();drawNotes();nFocus(n)}
});
