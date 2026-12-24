/* first notice, and the impact chart */
"use strict";
/* ---------- first visit: notice to accept ---------- */
(function(){
  var de=document.documentElement,g=$(".gate");if(!de.classList.contains("gated")){g.remove();return}
  var rest=[".bar",".side","main",".nts",".rz"].map(function(s){return $(s)}),B=botDo.el,home=$(".brand"),ok=$("#b-ok");
  rest.forEach(function(e){e.inert=true});$(".gt-bot").appendChild(B);botDo.sleep();ok.focus({preventScroll:true});
  var block=function(e){if(!/^(Tab|Enter| |Arrow\w+|Page\w+|Home|End|F\d+)$/.test(e.key)&&!e.ctrlKey&&!e.metaKey)e.stopImmediatePropagation()};
  addEventListener("keydown",block,true);
  /* English first; the button in the corner switches this notice, and the page with it */
  var lb=$("#b-gl"),A=$$("article",g),pt=0;
  function lang(x){pt=x;A[0].hidden=!!x;A[1].hidden=!x;$$("h2",g).forEach(function(h,i){h.id=i===x?"gt-t":""});lb.textContent=x?"English":"Português";lb.lang=x?"en":"pt-BR";$("span",ok).textContent=x?"Segure para concordar":"Hold to agree";$(".gt-c",g).scrollTop=0;if((L?1:0)!==x)$("#b-lang").click()}
  if(L)lang(1);lb.onclick=function(){lang(1-pt)};
  /* has to be held until it fills; letting go drains it */
  var p=0,on=false,last=0,raf=0;
  function fill(n){var dt=last?Math.min(.05,(n-last)/1000):.016;last=n;p=Math.max(0,Math.min(1,p+(on?dt/1.5:-dt/.45)));ok.style.setProperty("--p",p);botDo.stir(p);
    if(p>=1)return enter();if(on||p>0)raf=requestAnimationFrame(fill);else raf=0}
  function hold(o){if(ok.disabled||on===o)return;on=o;ok.classList.toggle("on",o);if(!raf){last=0;raf=requestAnimationFrame(fill)}}
  ok.addEventListener("pointerdown",function(e){if(!e.button){try{ok.setPointerCapture(e.pointerId)}catch(x){}hold(true)}});
  ["pointerup","pointercancel","lostpointercapture","blur"].forEach(function(k){ok.addEventListener(k,function(){hold(false)})});
  ok.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();hold(true)}});ok.addEventListener("keyup",function(){hold(false)});
  ok.addEventListener("contextmenu",function(e){e.preventDefault()});
  function enter(){
    ok.disabled=true;ok.classList.add("full");store.set("ok",1);removeEventListener("keydown",block,true);botDo.wake();g.classList.add("up");
    var go=function(){
      var a=B.getBoundingClientRect();home.insertBefore(B,home.firstChild);var b=B.getBoundingClientRect();
      document.body.classList.add("fly");g.classList.add("out");rest.forEach(function(e){e.inert=e===nP&&!nP.classList.contains("open")});de.classList.remove("gated");glassSync();
      var end=function(){document.body.classList.remove("fly");g.remove();glassKick(100);dispatchEvent(new Event("entered"))};
      if(calm.matches||!B.animate)return end();
      var k=a.width/b.width,dx=a.left-b.left,dy=a.top-b.top,F=[];
      for(var i=0;i<=24;i++){var u=i/24,e=u*u*(3-2*u),s=k+(1-k)*e,lift=-Math.sin(Math.PI*u)*Math.min(70,a.top*.6);F.push({transform:"translate("+dx*(1-e)+"px,"+(dy*(1-e)+lift)+"px) rotate("+(-14*Math.sin(Math.PI*u))+"deg) scale("+s+")",transformOrigin:"0 0"})}
      B.animate(F,{duration:950,easing:"linear"}).onfinish=end;
    };
    calm.matches?go():setTimeout(go,720);
  };
})();
/* the impact chart plays once, the first time it is seen, and then stays */
(function(){
  if(calm.matches||!window.IntersectionObserver)return;
  /* then it walks through the five levels, once. A pointer over them takes the lead */
  var busy=false;
  function tour(){var i=0;(function next(){if(busy||!cur||!cur.isConnected)return;if(i>4)return light(-1);light(i++);setTimeout(next,i===5?1900:1150)})()}
  main.addEventListener("pointerover",function(e){var s=e.target.closest(".step");if(s&&e.pointerType!=="touch"){busy=true;light($$(".step",main).indexOf(s))}});
  main.addEventListener("pointerout",function(e){var s=e.target.closest(".scale");if(s&&!s.contains(e.relatedTarget))light(-1)});
  main.addEventListener("focusin",function(e){var s=e.target.closest(".step");if(s&&s.matches(":focus-visible")){busy=true;light($$(".step",main).indexOf(s))}});
  main.addEventListener("focusout",function(e){if(e.target.closest(".step"))light(-1)});
  var shut=document.documentElement.classList.contains("gated"),mo,cur=null,io=new IntersectionObserver(function(E){E.forEach(function(e){
    if(e.target!==cur||e.intersectionRatio<=.3)return;var c=e.target.classList;io.disconnect();mo.disconnect();c.remove("wait");c.add("go");setTimeout(function(){c.remove("go");glassSync();tour()},1700)})},{threshold:[0,.3,.35]});
  var on=function(){var s=$(".scale",main);if(!s||s===cur&&!shut)return;s.classList.add("wait");if(shut)return;cur=s;io.disconnect();io.observe(s)};
  /* behind the first notice it waits */
  addEventListener("entered",function(){shut=false;on()});
  mo=new MutationObserver(on);mo.observe(main,{childList:true,subtree:true});on();
})();
if(store.get("notesOpen")&&innerWidth>1020)nOpen(true,true);
