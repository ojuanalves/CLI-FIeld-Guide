/* helpers and what is kept in this browser */
"use strict";
var G=window.GUIDE, NS="fgcli:";
var $=function(s,e){return (e||document).querySelector(s)}, $$=function(s,e){return [].slice.call((e||document).querySelectorAll(s))};
var storeOk=true;
var store={get:function(k){try{return JSON.parse(localStorage.getItem(NS+k))}catch(e){return null}},
  set:function(k,v){try{localStorage.setItem(NS+k,JSON.stringify(v));storeOk=true}catch(e){storeOk=false}return storeOk},
  del:function(k){try{localStorage.removeItem(NS+k)}catch(e){}}};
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
