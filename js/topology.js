/* the example of each command: the drawing, where there is a path to draw, and the session */
"use strict";
/* ---------- topology ----------
   One drawing per command. window.TOPO.p = scenarios shared by several commands; window.TOPO.c = each command: p scenario, h highlight, plus anything it replaces.
   n nodes (i icon, r role, n name, s lines, me = where the command runs; two in a list = stacked), l links (d direction > < = -, t text, a/b interface at each end, w two cables),
   z zones [from, to, name], y who you are, o the other side, f direction of the traffic. Pairs are [English, Portuguese]. */
var TI={pc:"account",user:"remote-access",fw:"fortigate",srv:"data-center-rack",rt:"router",sw:"switching",net:"wan",isp:"wan",dns:"dns",faz:"fortianalyzer",fmg:"fortimanager",ems:"forticlient-ems",fgd:"fortiguard",idp:"sso-indentity",cpu:"cpu-chip",mem:"cpu",proc:"tools",cfg:"planning",pol:"policy-creation",log:"infographs",db:"database-protection",disk:"hard-drive",file:"content",evt:"automation-action",key:"pin-entry",ad:"ldap-ad-server"};
function topoHTML(id){
  var C=window.TOPO.c[id];if(!C)return"";
  var S=Object.assign({},window.TOPO.p[C.p],C),w=function(x){return !x?"":typeof x==="string"?x:x[L]},T=function(x){return esc(w(x))},col=function(x){return Array.isArray(x)?x:[x]};
  var N=S.n.map(col),K=S.l.map(col),H={};S.h.split(",").forEach(function(h){H[h]=1});
  var two=N.some(function(c){return c.length>1}),ls=0;N.forEach(function(c){c.forEach(function(n){ls=Math.max(ls,n.s.length)})});
  var CW=[0,300,270,205,164][N.length],W=CW*N.length,top=S.z.length?22:6,RH=92+ls*13,HH=top+RH*(two?2:1)+(two?8:0)+4;
  var X=function(i){return CW*i+CW/2},Y=function(i,j){return top+44+(two?N[i].length>1?j*(RH+8):(RH+8)/2:0)},on=function(k,i,j){return H[k+i]||H[k+i+"ab"[j]]};
  var z="",g="",o="";
  S.z.forEach(function(q){var x=CW*q[0]+5,v=CW*(q[1]-q[0]+1)-10;z+='<rect class="zn" x="'+x+'" y="1" width="'+v+'" height="'+(HH-2)+'" rx="12"/><text class="zt" x="'+(x+10)+'" y="16">'+T(q[2])+"</text>"});
  var head=function(x,y,s,c){return '<path class="ah'+c+'" d="M'+x+" "+y+"l"+(-9*s)+" -5.5v11z"+'"/>'};
  K.forEach(function(ks,i){ks.forEach(function(k,j){
    var x1=X(i)+30,x2=X(i+1)-30,y1=Y(i,j),y2=Y(i+1,j),mx=(x1+x2)/2,h=on("l",i,j)?" hit":"",r=k.d==="<"||k.d==="=",f=k.d===">"||k.d==="=";
    var a=x1+(r?7:0),b=x2-(f?7:0),ym=(y1+y2)/2;
    (k.w?[-5,5]:[0]).forEach(function(q){var d="M"+a+" "+(y1+q)+"C"+mx+" "+(y1+q)+" "+mx+" "+(y2+q)+" "+b+" "+(y2+q);g+='<path class="ln1'+(k.d==="-"?" off":"")+h+'" d="'+d+'"/>'+(k.d===">"||k.d==="<"?'<path class="ln1 way'+(k.d==="<"?" rv":"")+h+'" d="'+d+'"/>':"")});
    if(f)g+=head(x2,y2,1,h);if(r)g+=head(x1,y1,-1,h);
    var fan=y1===y2?0:N[i+1].length>1?-1:1;
    if(k.t)o+='<text class="ll'+(fan?fan<0?" e":" s":"")+h+'" x="'+(mx+fan*8)+'" y="'+(fan?ym+(j?14:-6):ym-8-(k.w?5:0))+'">'+T(k.t)+"</text>";
    if(k.a)o+='<text class="if'+(y1===y2?"":" e")+'" x="'+(y1===y2?x1+3:mx-7)+'" y="'+(y1===y2?y1+15:ym+(y2<y1?-5:13))+'">'+T(k.a)+"</text>";
    if(k.b)o+='<text class="if e" x="'+(x2-3)+'" y="'+(y2+15)+'">'+T(k.b)+"</text>";
  })});
  N.forEach(function(c,i){c.forEach(function(n,j){var x=X(i),y=Y(i,j),h=on("n",i,j),bx='x="'+(x-27)+'" y="'+(y-27)+'" width="54" height="54" rx="15"/>',rl=T(n.r),bw=w(n.r).length*6+18;
    o+='<g class="'+(n.me?"on ":"")+(h?"hn":"")+'">'+(h?'<rect class="halo" '+bx:"")+'<rect class="b" '+bx+'<use href="#f-'+TI[n.i]+'" x="'+(x-16)+'" y="'+(y-16)+'" width="32" height="32"/>'
      +(n.me?'<rect class="yb" x="'+(x-bw/2)+'" y="'+(y-46)+'" width="'+bw+'" height="16" rx="8"/><text class="yt" x="'+x+'" y="'+(y-34.3)+'">'+rl+"</text>":rl?'<text class="rl" x="'+x+'" y="'+(y-33)+'">'+rl+"</text>":"")
      +'<text class="n1" x="'+x+'" y="'+(y+43)+'">'+T(n.n)+"</text>"+n.s.map(function(s,q){return '<text class="n2" x="'+x+'" y="'+(y+57+q*13)+'">'+T(s)+"</text>"}).join("")+"</g>"})});
  var row=function(k,v,c){return v?'<div'+(c?' class="'+c+'"':"")+"><dt>"+t(k)+"</dt><dd>"+md(w(v))+"</dd></div>":""};
  return '<div class="tp"><div class="tp-s"><svg class="topo" style="--mw:'+Math.round(W*.86)+"px;--xw:"+Math.round(W*1.1)+'px" viewBox="0 0 '+W+" "+HH+'" role="img" aria-label="'+esc(plain(w(S.f)))+'">'+z+g+o+'</svg></div><dl class="tp-r">'+row("tpYou",S.y,"me")+row("tpOther",S.o)+row("tpDir",S.f)+"</dl></div>";
}
/* a terminal session: prompts are quiet, commands are coloured, and the line to look at has a mark */
var PROMPT=/^((?:FGT|FAZ|FMG|FAC)-[\w-]+(?: \([\w.-]+\))? #|\([\w.-]+\)#|\$)(?: (.*))?$/;
function sessHTML(id){
  var x=window.EX[id];if(!x)return"";
  return '<div class="ses"><p class="ses-c">'+["Sample session, shortened. Fields change with the version","Sessão de exemplo, resumida. Os campos mudam com a versão"][L]+'</p><pre>'+x.s.split("\n").map(function(l){
    var k=l.charAt(0)==="»",m;if(k)l=l.slice(1);m=PROMPT.exec(l);
    return '<span class="sl'+(k?" k":"")+(m?" in":"")+'">'+(m?'<i>'+esc(m[1])+"</i> "+hl(m[2]||"",true):esc(l)||" ")+"</span>"}).join("")+
    '</pre><p class="ses-k">'+md(x.k[L]).replace(/<code class="ic" tabindex="0" role="button">/g,"<code>")+"</p></div>";
}
function exHTML(z){
  var h=topoHTML(z.id)+sessHTML(z.id);
  return h?'<details class="ex"><summary>'+ui("chevron-down")+t("example")+'</summary><div class="ex-b">'+h+"</div></details>":"";
}
function cmdHTML(z,from){
  var own={"ping-with-options":obHTML,"traceroute-2":obHTML,"sniffer-builder":snHTML,"flow-builder":flHTML,"lookup-builder":ipHTML}[z.id];if(own)return own(z)+'<div class="cmd wide ex-w">'+exHTML(z)+"</div>";
  var imp=z.i[L]; if(z.lv===0)imp=imp.replace(/^(None|Nenhum)\.\s*/,"");
  var ex=exHTML(z);
  return '<article class="cmd" id="'+z.id+'"><div><h3>'+(from?'<span class="from">'+z.cat.t[0]+"</span>":"")+'<a href="#'+z.id+'">'+esc(z.t[0])+"</a></h3><p>"+md(z.d[L])+'</p><p class="imp">'+meter(z.lv)+md(imp)+"</p>"+(z.n?'<p class="note">'+md(z.n[L])+"</p>":"")+'</div><div class="run"><div class="box'+(z.x[0].l.length>1?" multi":"")+'" data-c="'+z.id+'">'+boxHTML(z)+"</div>"+ex+"</div></article>";
}
function repaint(z,focus){var b=$('.box[data-c="'+z.id+'"]',main);if(!b)return;b.innerHTML=boxHTML(z);if(focus){var f=$(focus,b);if(f){f.focus();if(f.select&&f.classList.contains("le"))f.setSelectionRange(f.value.length,f.value.length)}}}

function doCopy(z,force,btn){
  var r=build(z),b=$('.box[data-c="'+z.id+'"]',main);
  if(b){var w=$(".warn",b);if(w)w.remove()}
  if(r.risk&&!force){
    if(b){var d=document.createElement("div");d.className="warn";d.setAttribute("role","alert");d.innerHTML=md(r.risk)+' <button class="cb pri" data-a="force">'+t("anyway")+"</button>";$(".lines",b).after(d);var e=$$(".v",b).filter(function(i){return !i.value&&!/\(/.test(i.placeholder)})[0];if(e)e.focus()}
    return;
  }
  said(r.text,r.miss.length?t("copied")+". "+t("left")+"<code>"+esc(r.miss.join(", "))+"</code>":null);
  if(btn)btnOk(btn)
}
