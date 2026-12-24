/* helpers and what is kept in this browser */
"use strict";
var G=window.GUIDE, NS="fgcli:";
var $=function(s,e){return (e||document).querySelector(s)}, $$=function(s,e){return [].slice.call((e||document).querySelectorAll(s))};
var storeOk=true;
var store={get:function(k){try{return JSON.parse(localStorage.getItem(NS+k))}catch(e){return null}},
  set:function(k,v){try{localStorage.setItem(NS+k,JSON.stringify(v));storeOk=true}catch(e){storeOk=false}return storeOk},
  del:function(k){try{localStorage.removeItem(NS+k)}catch(e){}}};
/* what was saved only comes back in the shape the page expects: same fields, same kinds. Anything else starts clean */
var kept=function(k,base){
  var o=store.get(k),own=Object.prototype.hasOwnProperty,flag=function(x){return typeof x==="boolean"||typeof x==="number"};if(!o||typeof o!=="object")return base;
  Object.keys(base).forEach(function(q){
    if(!own.call(o,q))return;var a=o[q],b=base[q];
    if(typeof b==="string"){if(typeof a==="string")base[q]=a.slice(0,2000)}else if(flag(b)){if(flag(a))base[q]=a}
    else if(a&&typeof a==="object"&&!Array.isArray(a))Object.keys(a).forEach(function(n){var v=a[n];if(n==="__proto__")return;if(flag(v))b[n]=v;else if(v&&typeof v==="object")b[n]={on:!!v.on,v:typeof v.v==="string"?v.v.slice(0,2000):"",n:!!v.n}});
  });return base},list=function(k){var o=store.get(k);return Array.isArray(o)?o.filter(function(x){return typeof x==="string"}):[]};
/* names that come from outside are looked up in objects that inherit nothing */
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var ui=function(n){return '<svg class="ui" aria-hidden="true"><use href="#u-'+n+'"/></svg>'};
var fi=function(n){return '<svg class="fi" aria-hidden="true"><use href="#'+n+'"/></svg>'};
var plain=function(s){return s.replace(/`|\*\*/g,"")};
var md=function(s){return esc(s).replace(/`([^`]+)`/g,function(_,c){return '<code class="ic" tabindex="0" role="button">'+c+"</code>"}).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>")};
/* a file that is only fetched when it is needed; asking twice loads it once */
var needed={};
function need(src){return needed[src]||(needed[src]=new Promise(function(ok,no){
  var css=/\.css/.test(src),e=document.createElement(css?"link":"script");if(css){e.rel="stylesheet";e.href=src}else e.src=src;
  e.onload=ok;e.onerror=function(){delete needed[src];no(new Error(src))};document.head.appendChild(e)}))}
/* the icon files call this */
function addIcons(o){var h="";for(var k in o)h+='<symbol id="'+k+'" viewBox="0 0 192 192">'+o[k]+"</symbol>";$(".defs defs").insertAdjacentHTML("beforeend",h);if(window.glassSync)glassSync()}
