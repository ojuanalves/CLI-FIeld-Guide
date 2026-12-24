/* the upgrade snapshot: choose the checks, copy them in one paste, and read the two files side by side */
"use strict";
var SPID="pre-and-post-upgrade-snapshot",SPX={
 pre:["Ready-made lists","Listas prontas"],preP:["Start from one and adjust below.","Comece por uma e ajuste abaixo."],
 ver:["FortiOS running now"],stg:["Moment"],s0:["Before"],s1:["After"],pg:["No pauses in the output"],
 none:["Clear"],of:[" of "," de "],sel:[" selected"," selecionados"],
 w0:["Select at least one check.","Selecione pelo menos uma verificação."],
 ok:["Read only. Save the output as `pre.txt` before and `post.txt` after.","Só leitura. Salve a saída como `pre.txt` antes e `post.txt` depois."],
 wl:["Long output in this list: allow several minutes and log the session to a file.","Há saída longa nesta lista: reserve alguns minutos e grave a sessão em arquivo."],
 wp:["Changes the console setting and puts the default back at the end.","Muda a configuração do console e volta ao padrão no fim."],
 long:["long","longa"],
 df:["Two files of the same unit. The left one was saved before the upgrade, the right one after. Sample output, shortened.","Dois arquivos da mesma unidade. O da esquerda foi salvo antes do upgrade, o da direita depois. Saída de exemplo, resumida."],
 nx:["Next"]
};
var spx=function(k){return SPX[k][L]||SPX[k][0]};
var SPA=[],SPI={};SNAP.groups.forEach(function(g){g[1].forEach(function(q){SPA.push(q[0]);SPI[q[0]]=q})});
function spList(id){var p=SNAP.presets.filter(function(x){return x[0]===id})[0];return p[4]==="*"?SPA.slice():p[4].split(" ")}
function spNew(){return{l:spList("build"),v:0,a:0,p:0}}
var SP=store.get("snap");if(!SP||!Array.isArray(SP.l))SP=spNew();SP.l=SP.l.filter(function(x){return SPI[x]});
var spHas=function(id){return SP.l.indexOf(id)>-1};
/* the only check whose command depends on the version */
function spCmd(q){return q[0]==="sdsv"?["diagnose sys sdwan service"+(SP.v?"":"4")]:[].concat(q[2])}
function spHead(x){x="##"+x+" ";return x+new Array(Math.max(9,101-x.length)).join("-")}
function spBlocks(){
  var B=SPA.filter(spHas).map(function(id){var q=SPI[id];return[spHead(q[1])].concat(spCmd(q))});if(!B.length)return B;
  if(SP.p)B.unshift(["config system console","    set output standard","end"]);
  B.unshift([spHead(SP.a?"AFTER THE UPGRADE":"BEFORE THE UPGRADE")]);
  if(SP.p)B.push(["config system console","    set output more","end"]);
  return B;
}
function snapText(){return spBlocks().map(function(b){return b.join("\n")}).join("\n\n")}
function spOn(id){var a=spList(id);return a.length===SP.l.length&&a.every(spHas)}
var GCK='<i class="gc" aria-hidden="true"><svg viewBox="0 0 24 24"><path class="gt" d="M5.500 12.700l4.300 4.300L18.700 7.600"/><path class="gm" d="M6.500 12h11"/></svg></i>';
function snapHTML(z){
  var seg=function(k,o){return '<div class="seg sm" data-sp="'+k+'">'+o.map(function(x,i){return '<button data-v="'+i+'" aria-pressed="'+(SP[k]===i)+'" class="'+(SP[k]===i?"on":"")+'">'+x+"</button>"}).join("")+"</div>"};
  return '<article class="cmd wide" id="'+z.id+'"><div class="snf snp"><div class="sn-t"><h3>'+SPX.pre[0]+"</h3><p>"+spx("preP")+'</p></div><div class="sp-p">'+
    SNAP.presets.map(function(p){return '<button data-spp="'+p[0]+'"><b>'+p[1]+"<i></i></b>"+(p[2]?"<code>"+p[2]+"</code>":"")+"<span>"+p[3][L]+"</span></button>"}).join("")+
    '</div><div class="sp-o"><div class="f"><span>'+SPX.ver[0]+ib("sp-ver")+"</span>"+seg("v",["7.4.4+","&lt; 7.4.4"])+'</div><div class="f"><span>'+SPX.stg[0]+ib("sp-stg")+"</span>"+seg("a",[SPX.s0[0],SPX.s1[0]])+
    '</div><label class="ck"><button class="sw" role="switch" aria-checked="'+!!SP.p+'" data-sa="pg" aria-label="'+SPX.pg[0]+'"></button>'+SPX.pg[0]+ib("sp-pg")+'</label><div class="sp-n"><span></span><button class="cb" data-sa="none">'+SPX.none[0]+'</button><button class="btn on" data-sa="copy">'+ui("copy")+"<span>"+t("copy")+"</span></button></div></div>"+
    '<div class="sp-g">'+SNAP.groups.map(function(g,i){
      return '<fieldset class="sg"><legend class="sr">'+g[0]+'</legend><label class="si sh"><input type="checkbox" data-spg="'+i+'" aria-label="'+g[0]+'">'+GCK+"<b>"+g[0]+'</b><em></em></label>'+g[1].map(function(q){
        return '<label class="si"><input type="checkbox" data-spi="'+q[0]+'">'+GCK+"<span><b>"+q[1]+(q[4]?'<u>'+spx("long")+"</u>":"")+'</b><code data-spc="'+q[0]+'"></code><small>'+q[3][L]+"</small></span></label>"}).join("")+"</fieldset>"}).join("")+
    '</div><div class="sn-o"><div class="sn-i"></div><div class="out ml"><code></code><div>'+outBtns("data-sa")+"</div></div></div></div></article>";
}
function snapPaint(){
  var r=$(".snp",main);if(!r)return;var n=SP.l.length,long=SPA.some(function(i){return spHas(i)&&SPI[i][4]}),w=!n?"w0":SP.p?"wp":long?"wl":"ok";
  $$("[data-spi]",r).forEach(function(i){i.checked=spHas(i.dataset.spi)});
  $$("[data-spc]",r).forEach(function(c){c.textContent=spCmd(SPI[c.dataset.spc]).join("\n")});
  $$("[data-spg]",r).forEach(function(i){var a=SNAP.groups[+i.dataset.spg][1],k=a.filter(function(q){return spHas(q[0])}).length;i.checked=k===a.length;i.indeterminate=k>0&&k<a.length;$("em",i.parentNode).textContent=k+"/"+a.length});
  $$("[data-spp]",r).forEach(function(b){var o=spOn(b.dataset.spp);b.classList.toggle("on",o);b.setAttribute("aria-pressed",o);$("i",b).textContent=spList(b.dataset.spp).length});
  $(".sp-n>span",r).textContent=n+spx("of")+SPA.length+spx("sel");
  $(".sn-i",r).innerHTML=meter(1)+"<span>"+md(spx(w)+(w==="wp"&&long?" "+spx("wl"):""))+"</span>";$(".sn-i",r).classList.toggle("wn",w!=="ok");
  $(".out code",r).innerHTML=spBlocks().map(function(b){return '<span class="sb">'+b.map(function(x){return x.charAt(0)==="#"?'<span class="cm">'+esc(x.replace(/-{8,}$/,"------"))+"</span>":hl(x,true)}).join("\n")+"</span>"}).join("");
  $$('[data-sa="copy"]',r).forEach(function(b){b.disabled=!n});
}
function snapSave(){store.set("snap",SP);snapPaint()}
main.addEventListener("change",function(e){
  var i=e.target,g=i.dataset;if(g.spi){SP.l=i.checked?SP.l.concat(g.spi):SP.l.filter(function(x){return x!==g.spi});snapSave()}
  else if(g.spg){var a=SNAP.groups[+g.spg][1].map(function(q){return q[0]});SP.l=SP.l.filter(function(x){return a.indexOf(x)<0}).concat(i.checked?a:[]);snapSave()}
});
main.addEventListener("click",function(e){
  var r=e.target.closest(".snp");if(!r)return;
  var p=e.target.closest("[data-spp]"),s=e.target.closest("[data-sp] button"),b=e.target.closest("[data-sa]");
  if(p){SP.l=spList(p.dataset.spp);return snapSave()}
  if(s){SP[s.parentNode.dataset.sp]=+s.dataset.v;$$("button",s.parentNode).forEach(function(x){x.classList.toggle("on",x===s);x.setAttribute("aria-pressed",x===s)});return snapSave()}
  if(!b)return;var a=b.dataset.sa,old=JSON.stringify(SP);
  if(a==="pg"){SP.p=SP.p?0:1;b.setAttribute("aria-checked",!!SP.p);snapSave()}
  else if(a==="none"||a==="reset"){if(a==="none")SP.l=[];else SP=spNew();store.set("snap",SP);snapDraw();toast(sx("clrd"),t("undo"),function(){SP=JSON.parse(old);store.set("snap",SP);snapDraw()})}
  else if(a==="nt")nAdd((SP.a?"After":"Before")+" the upgrade",snapText());
  else if(a==="copy"&&SP.l.length){said(snapText(),t("copied")+": "+SP.l.length+spx("of")+SPA.length);btnOk(b)}
});
function snapDraw(){var a=document.getElementById(SPID);if(a&&main.contains(a)){a.outerHTML=snapHTML(CMD[SPID]);snapPaint()}}
/* ---------- the two files ---------- */
var dfN=1;
function dfHTML(){
  var c=SNAP.cases[dfN],side=function(k){return '<div class="df-p"><header><b>'+(k?"post.txt":"pre.txt")+"</b><span>"+(k?SPX.s1[0]+", "+c.b:SPX.s0[0]+", "+c.a)+"</span></header><pre>"+c.l.map(function(x){
    var d=Array.isArray(x),s=d?x[k]:x,m=/^\$ (.*)$/.exec(s),f=d&&x[2];
    return '<span class="sl'+(m?" in":"")+(f==="!"?k?" bad":" was":f==="~"?" chg":"")+(d&&!s?" gap":"")+'">'+(m?hl(m[1],true):esc(s)||" ")+"</span>"}).join("")+"</pre></div>"};
  return '<div class="df"><p class="ses-c">'+spx("df")+'</p><div class="df-t" role="group">'+SNAP.cases.map(function(q,i){return '<button data-df="'+i+'" aria-pressed="'+(i===dfN)+'" class="'+(i===dfN?"on":"")+'">'+q.t+"</button>"}).join("")+'</div><div class="df-b">'+side(0)+side(1)+'</div><p class="ses-k">'+md(c.r[L]).replace(/<code class="ic" tabindex="0" role="button">/g,"<code>")+"</p>"+
    (c.n.length?'<p class="df-n"><span>'+SPX.nx[0]+"</span>"+c.n.map(function(i){return '<a href="#'+i+'">'+CMD[i].t[0]+"</a>"}).join("")+"</p>":"")+"</div>";
}
main.addEventListener("click",function(e){var b=e.target.closest("[data-df]");if(!b)return;dfN=+b.dataset.df;var k=!e.detail;b.closest(".df").outerHTML=dfHTML();if(k)$('[data-df="'+dfN+'"]',main).focus({preventScroll:true})});
/* the two sides scroll together, so a line stays in front of its pair */
main.addEventListener("scroll",function(e){var p=e.target;if(p.tagName!=="PRE"||!p.closest(".df-b"))return;$$("pre",p.closest(".df-b")).forEach(function(q){if(q!==p&&Math.abs(q.scrollLeft-p.scrollLeft)>1)q.scrollLeft=p.scrollLeft})},true);
