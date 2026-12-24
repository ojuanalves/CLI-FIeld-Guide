/* a dotted outline, almost gone, around the text a note has actions for */
"use strict";
/* The reader says where the addresses and VLANs are. A copy of the text, out of sight, says where that is on the screen.
   The outlines sit behind the text and only appear when something new is recognised: nothing keeps moving */
var markSync=(function(){
var tm=0;
/* what is on one line and belongs together (address, port, VLAN) gets one outline */
var GAP=/^[ \t:,;>→-]*(?:\d{1,5}|tcp|udp|icmp)?[ \t:,;]*$/i;
function marks(s){
  if(!s||s.length>30000)return[];var M=READ.spans(s);
  READ.note(s).forEach(function(f){if(f.vl||f.s&&f.d&&s.slice(f.x,f.y).indexOf("\n")<0)M.push([f.x,f.y])});
  return M.sort(function(a,b){return a[0]-b[0]}).reduce(function(o,m){
    var p=o[o.length-1];if(p&&(m[0]<=p[1]||GAP.test(s.slice(p[1],m[0]))))p[1]=Math.max(p[1],m[1]);else o.push(m.slice());return o},[]).map(function(m){
    var e=/^(?:[ \t]*:[ \t]*|[ \t]+)\d{1,5}(?=\s|$)/.exec(s.slice(m[1],m[1]+12));if(e&&s.slice(m[0],m[1]).match(/\d+\.\d+.*[^\d.]\d+\.\d+/))m[1]+=e[0].length;return m}).slice(0,300);
}
function place(n){
  var e=nEls[n.id];if(!e)return;var a=$("textarea",e),L=$(".ns",e),M=marks(n.t),key=a.clientWidth+"|"+getComputedStyle(a).fontSize+"|"+n.t;
  roll(e);if(L._k===key)return;L._k=key;if(!M.length){L.innerHTML="";L._o={};return}
  var d=document.createElement("div"),h="",p=0,out="",old=L._o||{},now={};d.className="nv";d.style.cssText="visibility:hidden;height:auto;width:"+a.clientWidth+"px";
  M.forEach(function(m){h+=esc(n.t.slice(p,m[0]))+"<i style=\"font-style:normal\">"+esc(n.t.slice(m[0],m[1]))+"</i>";p=m[1]});d.innerHTML=h+esc(n.t.slice(p));a.parentNode.appendChild(d);
  var b=d.getBoundingClientRect(),k=e.offsetWidth?b.width/d.offsetWidth:1;
  $$("i",d).forEach(function(i){var t=i.textContent;now[t]=1;[].forEach.call(i.getClientRects(),function(r){if(r.width>2)out+='<rect'+(old[t]?"":' class="new"')+' x="'+((r.left-b.left)/k-4).toFixed(1)+'" y="'+((r.top-b.top)/k-1.5).toFixed(1)+'" width="'+(r.width/k+8).toFixed(1)+'" height="'+(r.height/k+3).toFixed(1)+'" rx="6"/>'})});
  var H=d.offsetHeight;d.remove();L._o=now;L.innerHTML='<svg width="'+a.clientWidth+'" height="'+H+'">'+out+"</svg>";
}
function roll(e){var s=$(".ns",e);if(s)s.style.transform="translateY("+-$("textarea",e).scrollTop+"px)"}
function soon(){clearTimeout(tm);tm=setTimeout(function(){if(nP.classList.contains("open"))nVis().forEach(place)},140)}
nP.addEventListener("input",soon);nP.addEventListener("scroll",function(e){if(e.target.tagName==="TEXTAREA")roll(e.target.closest(".notes"))},true);
if(window.ResizeObserver){var ro=new ResizeObserver(soon);new MutationObserver(function(){nVis().forEach(function(n){var e=nEls[n.id];if(e&&!e._so){e._so=1;ro.observe(e)}});soon()}).observe(nP,{childList:true,attributes:true,attributeFilter:["class"]})}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(soon);soon();
return soon;
})();
