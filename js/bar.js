/* top bar and side menu width */
"use strict";
/* ---------- bar ---------- */
$("#b-stop").onclick=function(){said("diagnose debug disable\ndiagnose debug reset",t("stopC"))};
function theme(x){document.documentElement.dataset.theme=x;$("#b-theme").innerHTML=ui(x==="dark"?"sun":"moon");var m=$('meta[name=theme-color]');if(m)m.content=getComputedStyle(document.documentElement).getPropertyValue("--bg").trim()}
$("#b-theme").onclick=function(){
  var de=document.documentElement,x=de.dataset.theme==="dark"?"light":"dark";store.set("theme",x);
  /* own transitions off while the colours swap, so the new picture (and the glass texture) is final */
  var swap=function(){de.classList.add("no-tr");theme(x);void getComputedStyle(document.body).color;glassSync();void de.offsetWidth;de.classList.remove("no-tr")};
  setTimeout(function(){botDo.theme(x)},60);
  if(calm.matches)return swap();
  if(document.startViewTransition){var b=$("#b-theme").getBoundingClientRect();de.style.setProperty("--vx",b.left+b.width/2+"px");de.style.setProperty("--vy",b.top+b.height/2+"px");document.startViewTransition(swap);return}
  de.classList.add("th-fade");theme(x);setTimeout(function(){de.classList.remove("th-fade");glassSync()},470);
};
/* ---------- sidebar width ---------- */
(function(){
  var h=$(".rz"),de=document.documentElement,raf=0;
  function now(){return Math.round(side.getBoundingClientRect().width)}
  function lim(w){return Math.round(between(w,200,Math.min(460,innerWidth*.36)))}
  function set(w){if(w)de.style.setProperty("--side","min("+w+"px,36vw)");else de.style.removeProperty("--side");h.setAttribute("aria-valuenow",now());if(!raf)raf=requestAnimationFrame(function(){raf=0;glassSync()})}
  h.setAttribute("aria-valuemin",200);h.setAttribute("aria-valuemax",460);h.setAttribute("aria-valuenow",now());
  h.addEventListener("pointerdown",function(e){if(e.button)return;e.preventDefault();var d=e.clientX-now();h.setPointerCapture(e.pointerId);h.classList.add("mv");document.body.classList.add("rs");
    function mv(m){set(lim(m.clientX-d))}
    function up(){h.removeEventListener("pointermove",mv);h.removeEventListener("pointerup",up);h.removeEventListener("pointercancel",up);h.classList.remove("mv");document.body.classList.remove("rs");store.set("side",now())}
    h.addEventListener("pointermove",mv);h.addEventListener("pointerup",up);h.addEventListener("pointercancel",up)});
  h.addEventListener("dblclick",function(){set(0);store.set("side",0)});
  h.addEventListener("keydown",function(e){var d={ArrowLeft:-16,ArrowRight:16}[e.key];if(!d)return;e.preventDefault();var w=lim(now()+d);set(w);store.set("side",w)});
})();
/* ---------- hide and show the side menu ----------
   The menu slides. The rest takes its final place at once and is carried there from where it was, so the page is laid out only one time */
var sbB=$("#b-side");
function slimT(){var o=!document.documentElement.classList.contains("slim"),k=t(o?"sideH":"sideS");sbB.title=k;sbB.setAttribute("aria-label",k);sbB.setAttribute("aria-expanded",o)}
sbB.onclick=function(){
  var de=document.documentElement,o=!de.classList.contains("slim"),E=[main,sW],at=function(e){return(e===main&&$(".ph",main)||e).getBoundingClientRect().left},A=E.map(at);
  if(o)de.style.setProperty("--sw",Math.round(side.getBoundingClientRect().width)+"px");
  de.classList.toggle("slim",o);store.set("slim",o);slimT();closeR();
  E.forEach(function(e,i){e.getAnimations().forEach(function(a){if(a.id==="slim")a.cancel()});var d=A[i]-at(e);if(!calm.matches&&Math.abs(d)>1)e.animate([{transform:"translateX("+d+"px)"},{transform:"none"}],{id:"slim",duration:360,easing:"cubic-bezier(.3,.9,.3,1)"})});
  glassPills(400);setTimeout(glassSync,390);
};
$("#b-lang").onclick=function(){L=1-L;store.set("lang",L?"pt":"en");all()};
$("#b-menu").onclick=function(){document.body.classList.toggle("nav-open")};
$(".scrim").onclick=function(){document.body.classList.remove("nav-open")};
document.addEventListener("keydown",function(e){
  var ty=/INPUT|TEXTAREA/.test(document.activeElement.tagName);
  if((e.key==="/"&&!ty)||(e.key.toLowerCase()==="k"&&(e.ctrlKey||e.metaKey))){e.preventDefault();Q.focus();Q.select()}
  else if(!ty&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key.toLowerCase()==="i"){e.preventDefault();go("cat-iprope-lookup")}
  else if(!ty&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key.toLowerCase()==="n"){e.preventDefault();nOpen(!nP.classList.contains("open"))}
  else if(e.key==="Escape"){if(nP.classList.contains("open")){nOpen(false);nB.focus()}document.body.classList.remove("nav-open")}
});
function all(){
  document.documentElement.lang=L?"pt-BR":"en-US";
  $$("[data-t]").forEach(function(e){e.textContent=t(e.dataset.t)});
  $$("[data-tt]").forEach(function(e){e.title=t(e.dataset.tt);e.setAttribute("aria-label",t(e.dataset.tt))});
  slimT();$("#b-lang").textContent=L?"BR":"EN";greet();Q.setAttribute("aria-label",t("search"));
  nB.title=t("notes")+" (N)";nB.setAttribute("aria-label",t("notes"));$("#b-stop").setAttribute("aria-label",t("stop"));
  drawNav();drawNotes();render(view!==null);if(!box.hidden)draw();
}
