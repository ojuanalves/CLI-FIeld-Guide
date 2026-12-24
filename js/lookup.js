/* iprope lookup form */
"use strict";
/* ---------- policy lookup ---------- */
var glassPills=function(){},glassKick=function(){},glassSync=function(){},glassRest=function(){},glassMove=function(){},glassGoal=null,calm=matchMedia("(prefers-reduced-motion:reduce)");
var c01=function(x){return x<0?0:x>1?1:x},sst=function(a,b,x){x=c01((x-a)/(b-a));return x*x*(3-2*x)};
function ipHTML(z){
  var f=function(k,ph){return '<label class="f">'+t(k)+ib("ip-"+k)+'<input data-k="'+k+'" value="'+esc(ipv[k]||"")+'" placeholder="'+ph+'" spellcheck="false" autocomplete="off" autocapitalize="off"></label>'};
  return '<article class="cmd wide" id="'+z.id+'"><div class="snf ipr"><div class="ipr-g">'+f("src","10.10.14.139")+f("sport","0")+'<button class="swap" data-i="swap" title="'+t("swap")+'" aria-label="'+t("swap")+'">'+ui("arrow-right-left")+"</button>"+f("dst","203.0.113.32")+f("dport","443")+f("intf","port3")+f("grp","VPN_Users")+f("srv",t("optional"))+'</div><div class="ipr-f"><div class="seg" role="group" aria-label="'+t("proto")+'">'+[["6","TCP"],["17","UDP"],["1","ICMP"],["47","GRE"],["50","ESP"]].map(function(p){return '<button data-p="'+p[0]+'" aria-pressed="'+(ipv.proto===p[0])+'" class="'+(ipv.proto===p[0]?"on":"")+'">'+p[1]+"</button>"}).join("")+'</div>'+ib("ip-proto")+'<p class="note">'+t("ipZ")+" "+t("ipN")+'</p></div><div class="sn-o"><div class="out"><code></code><button class="mini" data-i="res" title="'+t("reset")+'" aria-label="'+t("reset")+'">'+ui("rotate-ccw")+'</button><button class="mini" data-i="nt" title="'+t("sendN")+'" aria-label="'+t("sendN")+'">'+ui("sticky-note")+'</button><button class="btn on" data-i="copy">'+ui("copy")+t("copy")+"</button></div></div></div></article>";
}
function ipText(){var noPort=!/^(6|17)$/.test(ipv.proto);return["diagnose firewall iprope lookup",ipv.src||"<src-ip>",ipv.sport||"0",ipv.dst||"<dst-ip>",ipv.dport||(noPort?"0":"<dst-port>"),ipv.proto,ipv.intf||"<src-interface>"].join(" ")+(ipv.grp?' policy group "'+ipQ(ipv.grp)+'"'+(ipv.srv?' "'+ipQ(ipv.srv)+'"':""):"")}
function ipQ(x){return x.replace(/[\\"]/g,"\\$&")}
function paintIpr(){var ipr=$(".ipr",main);if(!ipr)return;$(".out code",ipr).innerHTML=hl(ipText(),true).replace(/&lt;([^&]+)&gt;/g,'<span style="color:var(--field-tx)">&lt;$1&gt;</span>');$$("[data-k]",ipr).forEach(function(i){var k=i.dataset.k,v=i.value.trim();i.classList.toggle("bad",!!v&&(/^(src|dst)$/.test(k)?!IPV.test(v):/port$/.test(k)?!/^\d+$/.test(v)||+v>65535:/^(grp|srv)$/.test(k)?false:/\s/.test(v)));if(k==="srv")i.closest(".f").classList.toggle("off",!ipv.grp)})}
function ipRedraw(){var a=$("#lookup-builder",main);if(a)a.outerHTML=ipHTML(CMD["lookup-builder"]);paintIpr()}
function ipCopy(){var x=ipText(),m=(x.match(/<[^>]+>/g)||[]).map(function(s){return s.slice(1,-1)});said(x,m.length?t("copied")+". "+t("left")+"<code>"+m.join(", ")+"</code>":null)}
main.addEventListener("input",function(e){if(e.target.dataset.k&&e.target.closest(".ipr")){ipv[e.target.dataset.k]=e.target.value.replace(/[\n\r]/g,"").trim();store.set("iprope",ipv);paintIpr()}});
main.addEventListener("keydown",function(e){if(e.key==="Enter"&&e.target.dataset.k&&e.target.closest(".ipr"))ipCopy()});
main.addEventListener("click",function(e){
  if(!e.target.closest(".ipr"))return;var p=e.target.closest("[data-p]"),i=e.target.closest("[data-i]");
  if(p)ipv.proto=p.dataset.p;
  else if(!i)return;
  else if(i.dataset.i==="copy"){ipCopy();return}
  else if(i.dataset.i==="nt"){nAdd("Iprope lookup",ipText());return}
  else if(i.dataset.i==="swap"){var s=ipv.src;ipv.src=ipv.dst;ipv.dst=s}
  else ipv={proto:"6"};
  store.set("iprope",ipv);ipRedraw();var b=$(p?'[data-p="'+p.dataset.p+'"]':'[data-i="'+i.dataset.i+'"]',main);if(b)b.focus();
});
