/* index, copy and how a command is drawn */
"use strict";
/* ---------- index ---------- */
var CMD=Object.create(null),SEC=Object.create(null),CAT=Object.create(null),ALL=[];
G.forEach(function(g){g.c.forEach(function(c){CAT[c.id]=c;c.g=g;c.s.forEach(function(s){SEC[s.id]=SEC[s.id]||s;s.cat=c;s.c.forEach(function(z){CMD[z.id]=z;z.sec=s;z.cat=c;ALL.push(z)})})})});

/* ---------- toast + clipboard ---------- */
var toastEl=$(".toast"),tt;
function toast(html,act,fn){
  toastEl.innerHTML="<span>"+html+"</span>"+(act?"<button>"+act+"</button>":"");
  if(act)$("button",toastEl).onclick=function(){toastEl.classList.remove("show");fn()};
  toastEl.classList.add("show");clearTimeout(tt);tt=setTimeout(function(){toastEl.classList.remove("show")},act?6000:2000);
}
function clip(x){
  if(navigator.clipboard&&window.isSecureContext)return navigator.clipboard.writeText(x).catch(function(){return old(x)});
  return old(x);
  function old(x){return new Promise(function(ok,no){var a=document.createElement("textarea"),f=document.activeElement;a.value=x;a.style.cssText="position:fixed;opacity:0";document.body.appendChild(a);a.select();var r=document.execCommand("copy");a.remove();if(f)f.focus();r?ok():no()})}
}
function said(x,msg){var l=x.split("\n").filter(function(q){return q.trim()});return clip(x).then(function(){toast(msg||t("copied")+": <code>"+esc(l[0].slice(0,70))+(l.length>1?" +"+(l.length-1):"")+"</code>")},function(){toast("Ctrl+C")})}

/* ---------- command model ---------- */
/* values typed in the blocks, changed blocks and chosen versions, only for commands that exist and with the right kind */
var saved=function(k,fix){var o=store.get(k),r={};if(o&&typeof o==="object")Object.keys(o).forEach(function(q){var z=CMD[q.split("#")[0]],v=z&&fix(o[q],z);if(v)r[q]=v});return r};
var vals=saved("vals",function(v){var r={};if(!v||typeof v!=="object")return;Object.keys(v).forEach(function(n){if(typeof v[n]==="string"&&n!=="__proto__")r[n]=v[n]});return r}),
  edits=saved("edits",function(a){return Array.isArray(a)&&a.length&&a.every(function(x){return x&&typeof x.t==="string"})&&a}),
  ver=saved("ver",function(n,z){return z.x[n]&&+n}), hiddenC=list("hiddenCmds");
var TOK=/\[<([^<>]+)>\]|<([^<>]+)>/g;
function key(z){return z.id+"#"+(ver[z.id]||0)}
function orig(z){return z.x[ver[z.id]||0].l.map(function(x){return{t:x}})}
function lines(z){return edits[key(z)]||orig(z)}
function setLines(z,a){if(a)edits[key(z)]=a;else delete edits[key(z)];store.set("edits",edits)}
function fval(z,raw){var p=raw.split("="),v=(vals[z.id]||{})[p[0]];return v||p[1]||""}
function isSkip(z,ln){if(ln.t.charAt(0)!=="?")return false;var m,any=false;TOK.lastIndex=0;while((m=TOK.exec(ln.t)))if(!fval(z,m[1]||m[2]))any=true;return any}
function build(z){
  if(z.id===SPID)return{text:snapText(),miss:[],risk:""};if(z.id===CPID)return{text:"diff pre.txt post.txt",miss:[],risk:""};
  var out=[],miss=[],opt=0,optOn=0;
  lines(z).forEach(function(ln){
    if(ln.t.charAt(0)==="?"){opt++;if(!ln.h&&!isSkip(z,ln))optOn++}
    if(ln.h||isSkip(z,ln))return;
    var x=ln.t.replace(/^\?/,"").replace(TOK,function(_,o,r){var v=fval(z,o||r);if(v)return v;if(o)return "\u0001";var n=r.split("=")[0];if(miss.indexOf(n)<0)miss.push(n);return "<"+n+">"});
    out.push(x.replace(/ ?\u0001/g,"").replace(/\s+$/,""));
  });
  var text=out.join("\n"),risk="";
  if(/session clear/.test(text)&&!/session filter (src|dst|sport|dport|proto|policy|sintf|dintf|vd)\s+[^<\s]/.test(text)&&z.id!=="clear-all-sessions")risk=t("clr");
  else if(z.lv>=3&&miss.length)risk=t("fill")+miss.join(", ")+".";
  else if(opt&&!optOn&&z.id!=="list-filtered-sessions"&&z.id!=="web-filter-category-in-the-logs"&&z.cat.id!=="ping-traceroute")risk=t("nof");
  return{text:text,miss:miss,risk:risk};
}
function bad(n,v){
  if(!v)return false;
  if(/(^|-)ip(-[ab])?$/.test(n))return !IPV.test(v);
  if(/-net$/.test(n))return !/^[\d.]+\/\d{1,2}$/.test(v)||!IPV.test(v.split("/")[0]);
  if(/port$/.test(n)&&n!=="port")return !/^\d+$/.test(v)||+v>65535;
  return false;
}
var VERBS=/^(\s*)(diagnose|get|execute|show|config|set|unset|edit|next|end|move|sudo|fnsysctl|append|delete)\b/;
function hl(x,first){
  var o=esc(x);
  o=o.replace(/(&quot;(?:(?!&quot;).)*&quot;)|(^|\s)(-?\d+)(?=\s|$)/g,function(m,s,sp,n){return s?'<span class="str">'+s+"</span>":sp+'<span class="num">'+n+"</span>"});
  if(first)o=o.replace(VERBS,'$1<span class="kw">$2</span>');
  return o;
}
function lineHTML(z,x){
  if(/^\s*#/.test(x))return '<span class="cm">'+esc(x.replace(/-{8,}$/,"------"))+"</span>";
  var r="",i=0,m;x=x.replace(/^\?/,"");TOK.lastIndex=0;
  while((m=TOK.exec(x))){
    r+=hl(x.slice(i,m.index),i===0);i=m.index+m[0].length;
    var p=(m[1]||m[2]).split("="),n=p[0],v=(vals[z.id]||{})[n]||"",ph=p[1]||n+(m[1]?" ("+t("optional")+")":"");
    r+='<input class="v'+(bad(n,v)?" bad":"")+'" data-n="'+esc(n)+'" value="'+esc(v)+'" placeholder="'+esc(ph)+'" aria-label="'+esc(n)+'" style="width:calc('+(Math.max((v||ph).length,3))+'ch + 14px)" spellcheck="false" autocomplete="off" autocapitalize="off">';
  }
  return r+hl(x.slice(i),i===0);
}
function boxHTML(z){
  var ls=lines(z),h='<div class="box-h">';
  if(z.x.length>1)h+='<div class="vers">'+z.x.map(function(x,i){return '<button data-a="ver" data-i="'+i+'" class="'+((ver[z.id]||0)===i?"on":"")+'">'+esc(x.v)+"</button>"}).join("")+"</div>";
  h+='<span class="sp"></span><button class="cb ic" data-a="nt" title="'+t("sendN")+'" aria-label="'+t("sendN")+'">'+ui("sticky-note")+'</button><button class="cb pri" data-a="copy">'+ui("copy")+"<span>"+t("copy")+'</span></button></div><div class="lines">';
  ls.forEach(function(ln,i){
    if(ln.h)return;if(!ln.t.trim())return void(h+='<div class="ln" style="min-height:12px"></div>');
    var ind=(ln.t.replace(/^\?/,"").match(/^ */)||[""])[0].length;
    h+='<div class="ln" data-i="'+i+'"><div class="t'+(isSkip(z,ln)?" skip-l":"")+'" style="--in:'+ind+'">'+lineHTML(z,ln.t.replace(/^(\??) +/,"$1"))+"</div></div>";
  });
  h+="</div>";
  /* blocks changed in an older version of the page can still go back */
  if(edits[key(z)])h+='<div class="box-f"><button class="cb" data-a="res">'+ui("rotate-ccw")+t("restore")+"</button></div>";
  return h;
}
