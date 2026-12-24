/* clicks and typing inside a command box */
"use strict";
/* ---------- code box events ---------- */
var main=$("#main .wrap");
main.addEventListener("click",function(e){
  var ic=e.target.closest("code.ic");if(ic){said(ic.textContent);return}
  var un=e.target.closest("[data-unhide]");if(un){hiddenC=hiddenC.filter(function(x){return x!==un.dataset.unhide});store.set("hiddenCmds",hiddenC);location.hash=un.dataset.unhide;return}
  var a=e.target.closest("[data-a]"),b=e.target.closest(".box");if(!a||!b)return;
  var z=CMD[b.dataset.c],act=a.dataset.a;
  if(act==="copy")doCopy(z,false,a);
  else if(act==="force")doCopy(z,true);
  else if(act==="ver"){ver[z.id]=+a.dataset.i;store.set("ver",ver);repaint(z)}
  else if(act==="nt")nAdd(z.t[0],build(z).text);
  else if(act==="res"){setLines(z,null);delete vals[z.id];store.set("vals",vals);repaint(z)}
});
main.addEventListener("keydown",function(e){
  var z=e.target.closest(".box")&&CMD[e.target.closest(".box").dataset.c];
  if(e.target.classList.contains("v")&&e.key==="Enter"){e.preventDefault();doCopy(z,false,$('[data-a="copy"]',e.target.closest(".box")))}
  else if((e.key==="Enter"||e.key===" ")&&e.target.matches("code.ic")){e.preventDefault();said(e.target.textContent)}
});
main.addEventListener("input",function(e){
  var i=e.target;if(!i.classList.contains("v"))return;
  var b=i.closest(".box"),z=CMD[b.dataset.c],n=i.dataset.n,v=i.value.trim();
  var o=vals[z.id]||(vals[z.id]={});if(v)o[n]=v;else delete o[n];if(!Object.keys(o).length)delete vals[z.id];store.set("vals",vals);
  $$('.v',b).forEach(function(q){if(q.dataset.n!==n)return;if(q!==i)q.value=v;q.style.width="calc("+Math.max((q.value||q.placeholder).length,3)+"ch + 14px)";q.classList.toggle("bad",bad(n,v))});
  $$(".ln",b).forEach(function(r){var l=lines(z)[+r.dataset.i],d=$(".t",r);if(l&&d)d.classList.toggle("skip-l",isSkip(z,l))});
  var w=$(".warn",b);if(w)w.remove();
});
