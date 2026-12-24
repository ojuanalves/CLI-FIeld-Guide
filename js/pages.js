/* pages and side menu */
"use strict";
/* ---------- views ---------- */
var view=null,ipv=kept("iprope",{src:"",sport:"",dst:"",dport:"",intf:"",grp:"",srv:"",proto:"6"});
var vis=function(z){return hiddenC.indexOf(z.id)<0};
/* the line inside each bar is the network while the command runs: still, a ripple, busy, cut, and gone */
function wave(i){var p=["M0 20H200","M0 20H36q4-7 8 0t8 0H136q4-7 8 0t8 0H200","M0 20q8.3-20 16.7 0t16.700 0 16.600 0 16.700 0 16.700 0 16.600 0 16.700 0 16.700 0 16.600 0 16.700 0 16.700 0 16.600 0","M0 20H10L15 6 21 35 27 13 31 20H44L49 3 56 37 62 20H78L82 11 87 27 91 20H110L115 6 121 35 127 13 131 20H144L149 3 156 37 162 20H178L182 11 187 27 191 20H200","M0 20H6L11 4 17 36 23 8 28 32 33 14 37 20H100H106L111 4 117 36 123 8 128 32 133 14 137 20H200"][i];return '<svg viewBox="0 0 200 40" preserveAspectRatio="none"><path vector-effect="non-scaling-stroke" d="'+p+'"/></svg>'}
/* how a level is written next to a command, with a real one */
var SMP=["get system status","diagnose sniffer packet any 'host 10.10.14.139' 4 0 l","diagnose debug flow trace start 100",'diagnose vpn ike gateway clear name "VPN_DC-01"',"execute reboot"];
function sample(i){return '<span class="pop1">'+meter(i)+"</span><code class=\"pop1\">"+esc(SMP[i])+"</code>"}
function light(i){var s=$(".scale",main),m=$(".sm",main);if(!s||!m)return;$$(".step",s).forEach(function(e,k){e.classList.toggle("lit",k===i)});if(i<0)return void s.removeAttribute("data-on");s.dataset.on=i;if(m._i!==i){m._i=i;m.innerHTML=sample(i)}}
function home(){
  var h='<header class="ph"><div><h1>CLI Assistant</h1><p class="lead">'+t("lead")+"</p></div></header>";
  h+='<section class="sec key" id="impact-scale"><h2>'+fi(X.impact)+t("scale")+'</h2><p class="sec-p">'+md(t("scaleP"))+'</p><div class="scale">';
  LV.forEach(function(l,i){var n=ALL.filter(function(z){return z.lv===i&&z.id!==VPID}).length;h+='<a class="step l'+i+'" href="#impact-'+i+'"><span class="stair" aria-hidden="true"><i style="--n:'+i+'">'+wave(i)+'</i></span><strong>'+l.n[0]+'</strong><span class="wt">'+l.d[L]+'</span><span class="when">'+l.w[L]+'</span><span class="n">'+n+" "+t("cmds")+"</span></a>"});
  h+='</div><p class="smp"><span>'+t("scaleE")+'</span><span class="sm">'+sample(4)+'</span></p></section><section class="sec"><h2 style="margin-bottom:20px">'+fi(X.home)+t("cats")+"</h2>";
  G.forEach(function(g){h+='<div class="dir"><h3>'+fi(g.ic)+g.t[0]+"</h3><div>"+g.c.map(function(c){return '<a href="#cat-'+c.id+'">'+fi(c.ic)+"<span><b>"+c.t[0]+"</b>"+c.d[L]+"</span></a>"}).join("")+"</div></div>"});
  h+='<div class="dir"><h3>'+t("ref")+"</h3><div>"+REF.map(function(x){return '<a class="nofi" href="'+x[1]+'" target="_blank" rel="noopener"><span><b>'+x[0]+ui("ne")+"</b>"+x[3][L]+"</span></a>"}).join("")+"</div></div>";
  h+="</section>";
  if(hiddenC.length)h+='<section class="sec"><h2>'+t("hiddenT")+'</h2><p class="sec-p">'+t("hiddenP")+'</p><div class="hidden-l">'+hiddenC.filter(function(i){return CMD[i]}).map(function(i){return '<button class="btn" data-unhide="'+i+'">'+ui("eye")+esc(CMD[i].t[0])+"</button>"}).join("")+"</div></section>";
  return h;
}
function tbl(b){var h='<div class="tbl"><table><thead><tr>'+b.h[L].map(function(c){return "<th>"+md(c)+"</th>"}).join("")+"</tr></thead><tbody>";b.r.forEach(function(r){h+="<tr>"+r[L].map(function(c){return "<td>"+md(c)+"</td>"}).join("")+"</tr>"});return h+"</tbody></table></div>"}
function catV(c){
  var h='<header class="ph">'+fi(c.ic)+"<div><h1>"+c.t[0]+'</h1><p class="lead">'+c.d[L]+"</p></div></header>";
  c.s.forEach(function(s){
    var cs=s.c.filter(vis);if(s.c.length&&!cs.length)return;
    h+='<section class="sec"><h2 id="'+c.id+"--"+s.id+'">'+fi(s.ic)+s.t[0]+"</h2>"+(s.vd?s.vd.map(function(v){return '<div class="vd"><b>'+(v[0]==="New"?t("vNow"):v[0]+"+")+"</b><p>"+md(v[1][L])+"</p></div>"}).join(""):"")+(s.p&&!s.tb?'<p class="sec-p">'+md(s.p[L])+"</p>":"")+cs.map(function(z){return cmdHTML(z)}).join("")+(s.tb?tbl(s.tb):"")+(s.p&&s.tb?'<p class="sec-p">'+md(s.p[L])+"</p>":"")+"</section>";
  });
  return h;
}
function levelV(i){var l=LV[i];return '<header class="ph">'+fi(X.impact)+'<div class="l'+i+'"><h1>'+t("level")+": "+l.n[0]+'</h1><p class="lead">'+l.d[L]+" "+l.w[L]+".</p></div></header><section class=\"sec\">"+ALL.filter(function(z){return z.lv===i&&vis(z)&&z.id!==VPID}).map(function(z){return cmdHTML(z,true)}).join("")+"</section>"}

var OLDS={};"by-host by-host-unlimited-absolute-timestamp by-host-with-payload host-and-protocol-icmp between-two-hosts single-host combined-filters syntax-and-verbosity sniffer-by-source sniffer-by-destination sniffer-host-port sniffer-networks".split(" ").forEach(function(x){OLDS[x]="sniffer-builder"});OLDS["debug-by-version"]="flow-builder";OLDS["simple-ping"]=OLDS["ping-from-a-specific-source"]="ping-with-options";OLDS["traceroute-from-a-specific-source"]="traceroute-2";OLDS["port-only-flow-with-iprope"]=OLDS["by-port"]=OLDS["by-address"]="flow-builder";
function resolve(h){
  if(!h||h==="overview")return{v:"home"};
  if(h==="impact-scale")return{v:"home",at:h};
  if(/^impact-[0-4]$/.test(h))return{v:h};
  if(Object.prototype.hasOwnProperty.call(OLDS,h))h=OLDS[h];
  if(CMD[h]){var z=CMD[h];if(!vis(z)){hiddenC=hiddenC.filter(function(x){return x!==h});store.set("hiddenCmds",hiddenC);view=null}return{v:view==="impact-"+z.lv?view:"cat-"+z.cat.id,at:h,fl:1}}
  var m=h.match(/^cat-(.+)$/);if(m&&CAT[m[1]])return{v:h};
  m=h.match(/^(.+)--(.+)$/);if(m&&CAT[m[1]])return{v:"cat-"+m[1],at:h};
  if(SEC[h])return{v:"cat-"+SEC[h].cat.id,at:SEC[h].cat.id+"--"+h};
  return{v:"home"};
}
/* where the page stops: titles in the middle of the screen, commands too when they fit */
var spyAt=null;
function seat(el,soft){
  var r=el.getBoundingClientRect(),h=r.height,H=innerHeight,top=$(".bar").getBoundingClientRect().bottom+30,y=h<H-top-90?Math.max(top,(H-h)/2):top;
  scrollTo({top:Math.max(0,scrollY+r.top-y),behavior:soft&&!matchMedia("(prefers-reduced-motion:reduce)").matches?"smooth":"instant"});
}
["wheel","touchmove"].forEach(function(k){addEventListener(k,function(){spyAt=null},{passive:true})});
addEventListener("keydown",function(e){if(/^(Page|Home|End|Arrow(Up|Down))/.test(e.key))spyAt=null},true);
function render(force){
  var h="";try{h=decodeURIComponent(location.hash.slice(1))}catch(e){}
  var r=resolve(h),y=window.scrollY;
  var same=r.v===view;spyAt=null;main.classList.toggle("cat",/^cat/.test(r.v));
  if(r.v!==view||force){
    view=r.v;
    main.innerHTML=view==="home"?home():/^impact/.test(view)?levelV(+view.slice(7)):catV(CAT[view.slice(4)]);
    var c=CAT[view.slice(4)];document.title=(view==="home"?"":(c?c.t[0]:LV[+view.slice(7)].n[0])+" | ")+"CLI Assistant";
  }
  snPaint();flPaint();paintIpr();obPaint();snapPaint();vpPaint();
  if(force)window.scrollTo(0,y);
  else if(r.at){var el=document.getElementById(r.at);if(el){spyAt=el.tagName==="H2"?el.id:null;seat(el,same);if(r.fl||el.tagName==="H2"){el.classList.remove("flash");void el.offsetWidth;el.classList.add("flash")}}}
  else window.scrollTo(0,0);
  navState();document.body.classList.remove("nav-open");
}
window.addEventListener("hashchange",function(){render()});
function go(h){if(location.hash==="#"+h)render();else location.hash=h}

/* ---------- side nav ---------- */
var side=$(".side"),shut=list("shut");
function drawNav(){
  var h='<ul><li><a class="nav" data-v="home" href="#overview">'+fi(X.overview)+"<span>"+t("overview")+"</span></a></li></ul>";
  G.forEach(function(g){var o=shut.indexOf(g.id)<0;
    h+='<button class="g-h" data-g="'+g.id+'" aria-expanded="'+o+'">'+g.t[0]+ui("chevron-down")+'</button><div class="grp'+(o?" open":"")+'"><ul>';
    g.c.forEach(function(c){var m=c.s.length>1,id="cat-"+c.id;
      h+='<li><div class="it'+(m?" has":"")+'"><a class="nav" data-v="'+id+'" href="#'+id+'">'+fi(c.ic)+"<span>"+c.t[0]+"</span></a>"+(m?'<button class="tw" data-tw="'+id+'" aria-expanded="false" aria-label="'+esc(c.t[0])+": "+t("subm")+'" title="'+t("subm")+'">'+ui("chevron-down")+"</button>":"")+"</div>"+(m?'<div class="sub" data-s="'+id+'"><ul>'+c.s.map(function(s){return '<li><a href="#'+c.id+"--"+s.id+'">'+fi(s.ic)+"<span>"+s.t[0]+"</span></a></li>"}).join("")+'<i class="dot"></i></ul></div>':"")+"</li>"});
    h+="</ul></div>";
  });
  var ro=shut.indexOf("reference")<0;h+='<button class="g-h" data-g="reference" aria-expanded="'+ro+'">'+t("ref")+ui("chevron-down")+'</button><div class="grp'+(ro?" open":"")+'"><ul>'+REF.map(function(x){return '<li><a class="nav" href="'+x[1]+'" target="_blank" rel="noopener"><span>'+x[0]+'</span><svg class="ui xt" aria-hidden="true"><use href="#u-ne"/></svg></a></li>'}).join("")+"</ul></div>";
  side.innerHTML=h;
}
var opn={};
function sideFade(){side.style.setProperty("--fd",Math.min(side.scrollTop,46).toFixed(0)+"px")}side.addEventListener("scroll",sideFade,{passive:true});
/* the full name on hover, only when it was cut */
side.addEventListener("mouseover",function(e){var a=e.target.closest(".nav,.sub a"),b=a&&$("span",a);if(b){if(b.scrollWidth>b.clientWidth)a.title=b.textContent;else a.removeAttribute("title")}});

function subs(){$$(".sub",side).forEach(function(s){var k=s.dataset.s,o=k in opn?opn[k]:k===view;s.classList.toggle("open",o);$('[data-tw="'+k+'"]',side).setAttribute("aria-expanded",o)})}
side.addEventListener("click",function(e){
  /* the same address again: the browser would do nothing */
  var sm=e.target.closest('a[href^="#"]');if(sm&&sm.getAttribute("href")===location.hash&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();render()}
  var w=e.target.closest(".tw");if(w){opn[w.dataset.tw]=w.getAttribute("aria-expanded")!=="true";subs();spy();return}var b=e.target.closest(".g-h");if(!b)return;var o=b.getAttribute("aria-expanded")==="true";b.setAttribute("aria-expanded",!o);b.nextElementSibling.classList.toggle("open",!o);shut=shut.filter(function(x){return x!==b.dataset.g});if(o)shut.push(b.dataset.g);store.set("shut",shut)});
var navV=null;
function navState(){
  $$(".nav",side).forEach(function(a){var on=!!a.dataset.v&&(a.dataset.v===view||a.dataset.v==="home"&&/^impact/.test(view));a.classList.toggle("on",on);if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  if(view!==navV){delete opn[view];navV=view}subs();
  var a=$(".nav.on",side);if(a){var ul=a.closest(".grp");if(ul&&!ul.classList.contains("open")){ul.classList.add("open");ul.previousElementSibling.setAttribute("aria-expanded","true")}var r=a.getBoundingClientRect();if(r.top<80||r.bottom>innerHeight-120)side.scrollTop+=r.top-innerHeight/3}
  spy();
}
function spy(){
  if(!/^cat/.test(view||""))return;var cur=null,hs=$$("h2[id]",main);
  hs.forEach(function(h){if(h.getBoundingClientRect().top<innerHeight*(scrollY>60?.52:.3))cur=h.id});if(!cur&&hs[0])cur=hs[0].id;if(spyAt&&document.getElementById(spyAt))cur=spyAt;else
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-4&&hs.length&&scrollY>0&&hs[hs.length-1].getBoundingClientRect().top<innerHeight*.7)cur=hs[hs.length-1].id;
  $$(".sub.open a",side).forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+cur)});
  $$(".sub",side).forEach(function(s){var a=$("a.on",s),d=$(".dot",s),k=s.dataset.s===view&&!!a;d.classList.toggle("in",k);if(k)d.style.setProperty("--y",a.offsetTop+a.offsetHeight/2+"px")});
}
var sT=0;addEventListener("scroll",function(){if(!sT)sT=requestAnimationFrame(function(){sT=0;spy()})},{passive:true});
$(".skip").addEventListener("click",function(e){e.preventDefault();main.focus()});
