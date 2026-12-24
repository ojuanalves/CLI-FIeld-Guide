/* notes */
"use strict";
/* ---------- notes: each one is its own panel on the page ---------- */
var nP=$(".nts"),nB=$("#b-notes"),N={v:2,l:[]},nState="wait",nEls={},nTop=1;
/* the only colours offered; the first one used is yellow */
var NC=[["blue","#017aff"],["purple","#953d96"],["pink","#f74f9e"],["red","#e0383e"],["orange","#f7831c"],["yellow","#fec725"],["green","#61ba46"],["gray","#989898"]];
function nTint(c,dark){var h=(NC.filter(function(x){return x[0]===c})[0]||NC[5])[1],a=[1,3,5].map(function(i){return parseInt(h.substr(i,2),16)}),b=dark?[12,17,21]:[255,255,255],k=dark?.29:.5;return "rgb("+a.map(function(v,i){return Math.round(v*k+b[i]*(1-k))}).join(",")+")"}
function nHex(c){return(NC.filter(function(x){return x[0]===c})[0]||NC[5])[1]}
function nPaint(){N.l.forEach(function(n){var e=nEls[n.id];if(e)e.style.setProperty("--note",nTint(n.c,document.documentElement.dataset.theme!=="light"))});glassNote()}
function nNew(o){return Object.assign({t:"",id:Math.random().toString(36).slice(2,10)},o)}
function nBy(id){return N.l.filter(function(n){return n.id===id})[0]}
function nOf(x){var e=x&&x.closest&&x.closest(".notes");return e?nBy(e.dataset.id):null}
function nVis(){return N.l.filter(function(n){return !n.x})}
function nLast(l){return l.slice().sort(function(a,b){return(b.z||0)-(a.z||0)})[0]}
function nName(n){var x=n.t.split("\n").filter(function(q){return q.trim()})[0];return x&&x.trim().replace(/^(#+|[-•*]|\d+[.)])\s+/,"").slice(0,60)||t("note")}
function nHTML(){
  var mb=function(x,k,ic){return '<button class="mini" data-x="'+x+'" title="'+t(k)+'" aria-label="'+t(k)+'">'+ui(ic)+"</button>"};
  return '<div class="nt"><div>'+mb("close","shutN","x")+mb("new","newN","plus")+mb("old","oldN","rotate-ccw")+'</div><b class="nn" role="button" tabindex="0" aria-description="'+t("mvN")+'"></b><div>'+mb("copy","copy","copy")+mb("dl","dlN","download")+'</div></div><div class="ne"><div class="nw" aria-hidden="true"><div class="ns"></div></div><div class="nv" aria-hidden="true"></div><textarea spellcheck="false" aria-label="'+t("note")+'" placeholder="'+t("np")+'"></textarea><button class="qb" hidden></button></div><div class="nk" aria-hidden="true"><i></i></div><div class="nz"></div>';
}
/* makes the page match the list of notes */
function drawNotes(again){
  var V=nVis(),old=N.l.some(function(n){return n.x});
  Object.keys(nEls).forEach(function(id){var e=nEls[id];if(V.some(function(n){return n.id===id}))return;delete nEls[id];e.classList.remove("in");e.inert=true;glassKick(220);setTimeout(function(){e.remove();glassKick(0)},190)});
  V.forEach(function(n){
    var e=nEls[n.id],fresh=!e;
    if(fresh){e=nEls[n.id]=document.createElement("aside");e.className="notes";e.dataset.id=n.id;nP.appendChild(e)}
    if(fresh||again){var a=$("textarea",e),s=a&&[a.selectionStart,a.selectionEnd,a===document.activeElement];e.innerHTML=nHTML();a=$("textarea",e);a.value=n.t;nView(n);if(s&&s[2]){a.focus({preventScroll:true});a.setSelectionRange(s[0],s[1])}}
    $(".nn",e).textContent=$(".nn",e).title=nName(n);e.setAttribute("aria-label",nName(n));$('[data-x="old"]',e).disabled=!old;
    e.style.setProperty("--note",nTint(n.c,document.documentElement.dataset.theme!=="light"));e.style.zIndex=n.z||0;nTop=Math.max(nTop,n.z||0);
    nPlace(n);if(fresh){void e.offsetWidth;e.classList.add("in");glassKick(420)}
  });
  nMsg();bubSync();
}
/* the padlock beside Notes says where they are kept */
var lkB=$("#b-lock"),lkT=document.createElement("div");lkT.className="ltip";lkT.id="ltip";lkT.setAttribute("role","tooltip");document.body.appendChild(lkT);
function nMsg(){var bad=!storeOk,k=bad?"nosave":nState==="plain"?"savedP":"lockT";lkB.classList.toggle("bad",bad||nState==="plain");lkT.textContent=t(k);lkB.setAttribute("aria-label",t(k))}
function lkShow(o){if(o){nMsg();var r=lkB.getBoundingClientRect(),vw=document.documentElement.clientWidth;lkT.style.top=r.bottom+11+"px";lkT.style.left=between(r.left+r.width/2-lkT.offsetWidth/2,8,Math.max(8,vw-lkT.offsetWidth-8))+"px"}lkT.classList.toggle("in",o)}
[["mouseenter",1],["focus",1],["click",1],["mouseleave",0],["blur",0]].forEach(function(q){lkB.addEventListener(q[0],function(){lkShow(!!q[1])})});nMsg();
/* saving: one write at a time, always ending with the newest text */
var nDirty=false,nBusy=false,nSeen=false;
function nSave(){nDirty=true;if(!nBusy)nFlush()}
async function nFlush(){
  if(nState==="wait")return;nBusy=true;
  /* the page opened without finding saved notes: look again before the first write, never write over them */
  if(!nSeen&&nState==="sealed"){nSeen=true;var v=store.get("vault");if(v)try{var o=nGood(await Vault.open(v));if(o){N.l=o.l.concat(N.l);drawNotes()}}catch(e){}}
  while(nDirty){nDirty=false;
    if(nState==="plain"){store.set("notes",N);continue}
    try{var x=await Vault.seal(N);store.set("vault",x)}catch(e){nState="plain";nDirty=true}
  }
  nBusy=false;
}
/* notes saved when there were tabs: the open tab stays open, the others wait in "Closed notes" */
function nGood(x){
  if(!x||!Array.isArray(x.l))return null;x.l=x.l.filter(function(n){return n&&typeof n==="object"&&typeof n.t==="string"});if(!x.l.length)return null;
  if(x.v!==2){var on=x.l[x.a]||x.l[0];x.l=x.l.filter(function(n){return n===on||n.t.trim()});x.l.forEach(function(n){if(n!==on)n.x=1;else delete n.x;delete n.auto});delete x.a;x.v=2}
  x.l.forEach(function(n){if(!n.id)n.id=nNew().id;if(n.p&&n.p.w===350)n.p.w=430});return x;
}
(async function(){
  var raw=store.get("notes"),old=nGood(raw),v=store.get("vault"),typed=N;
  try{
    /* nothing saved yet: the page comes first */
    if(!v&&!raw)await new Promise(function(ok){setTimeout(ok,600)});
    await Vault.init();
    if(v){nSeen=true;try{old=nGood(await Vault.open(v))||old}catch(e){store.set("vault.lost",v);setTimeout(function(){toast(t("lost"))},900)}}
    if(old)N=old;nState="sealed";
    /* first run with encryption: only erase the readable copy after reading the sealed one back */
    if(raw){nSeen=true;var x=await Vault.seal(N);if(store.set("vault",x)&&JSON.stringify(await Vault.open(store.get("vault")))===JSON.stringify(N))store.del("notes")}
  }catch(e){if(old)N=old;nState="plain"}
  if(typed!==N&&typed.l.length)N.l=N.l.concat(typed.l),nDirty=true;
  if(nP.classList.contains("open"))nOpen(true,!nWant);if(nDirty)nFlush();
})();
addEventListener("storage",async function(e){
  if(e.key!==NS+"vault"||!e.newValue||nState!=="sealed"||nP.contains(document.activeElement))return;
  try{N=nGood(await Vault.open(JSON.parse(e.newValue)))||N;if(nP.classList.contains("open"))drawNotes(true)}catch(x){}
});
var nWant=false;
function nFocus(n){var e=n&&nEls[n.id];if(!e)return;nRaise(n);var a=$("textarea",e);a.focus({preventScroll:true});a.setSelectionRange(a.value.length,a.value.length)}
function nRaise(n){if(n.z===nTop&&nTop>1)return;n.z=++nTop;var e=nEls[n.id];if(e)e.style.zIndex=n.z;glassKick(0)}
function nOpen(o,quiet){
  if(!o)popHide();nP.classList.toggle("open",o);if(!o)bubSync();nP.inert=!o;nB.setAttribute("aria-expanded",o);store.set("notesOpen",o);nWant=o&&!quiet;
  if(o&&nState!=="wait"){
    if(!nVis().length){var c=nLast(N.l);if(c)delete c.x;else N.l.push(nNew())}
    drawNotes();if(!quiet)nFocus(nLast(nVis()));
  }
  glassKick(420);
}
/* how much larger the page is drawn on this screen (--z in css/page.css) */
function zoomZ(){return parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--z"))||1}
/* where a note goes: beside the one it came from, or a step away when there is no room */
function nSpot(from){
  var vw=document.documentElement.clientWidth,top=nBar(),p={r:14,t:top,w:Math.round(430*zoomZ()),h:Math.round(320*zoomZ())};
  if(from&&from.p){var f=from.p;p={r:f.r+f.w+12,t:f.t,w:f.w,h:f.h};if(p.r+p.w>vw-8)p={r:Math.max(8,f.r-26),t:f.t+34,w:f.w,h:f.h}}
  for(var i=0;i<12&&nVis().some(function(n){return n.p&&Math.abs(n.p.r-p.r)<18&&Math.abs(n.p.t-p.t)<18});i++){p.r+=26;p.t+=30}
  return p;
}
function nMake(text,from){var n=nNew({t:text||"",c:from&&from.c,p:nSpot(from)});N.l.push(n);nSave();if(nP.classList.contains("open")){drawNotes();nFocus(n)}else nOpen(true);return n}
/* a command becomes a note, ready to edit */
function nAdd(title,text){
  var x="# "+title+"\n"+text+"\n",cur=nLast(nVis());
  if(cur&&!cur.t.trim()){cur.t=x;delete cur.m;nSave();if(nEls[cur.id]){$("textarea",nEls[cur.id]).value=x;nView(cur)}nOpen(true)}else{var n=nMake(x,cur);n.z=++nTop;nOpen(true)}
  toast(t("toN")+": <code>"+esc(title)+"</code>");
}
function nDrop(n){if(n.t.trim())n.x=1;else N.l.splice(N.l.indexOf(n),1);nSave();popHide();if(nVis().length)drawNotes();else{nOpen(false);drawNotes();nB.focus()}}
/* position: distance from the right edge and from the top, so it stays put when the window changes */
function nBar(){return $(".bar").getBoundingClientRect().bottom+10}
function nPlace(n){
  var e=nEls[n.id],q=n.p||(n.p=nSpot()),vw=document.documentElement.clientWidth,vh=innerHeight,top=nBar(),w=between(q.w,Math.min(270,vw-16),vw-16),h=between(q.h,180,Math.max(180,vh-top-10));
  var r=between(q.r,8,Math.max(8,vw-w-8)),y=between(q.t,top,Math.max(top,vh-h-10));
  if(e){e.style.width=w+"px";e.style.height=h+"px";e.style.right=r+"px";e.style.top=y+"px"}glassKick(80);return{r:r,t:y,w:w,h:h};
}
addEventListener("resize",function(){nVis().forEach(nPlace)});
nP.addEventListener("transitionend",function(){glassKick(60)});
new MutationObserver(nPaint).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
nP.addEventListener("pointerdown",function(e){
  var n=nOf(e.target);if(!n)return;nRaise(n);if(e.button||e.target.closest(".mini,.qb"))return;
  var el=nEls[n.id],size=e.target.closest(".nz");if(!size&&!e.target.closest(".nt"))return;
  var o=nPlace(n),x=e.clientX,y=e.clientY,on=false,id=e.pointerId;if(size){e.preventDefault();nFold(el,38)}
  function mv(m){
    if(m.pointerId!==id)return;var dx=m.clientX-x,dy=m.clientY-y;if(!on){if(Math.abs(dx)+Math.abs(dy)<4)return;on=true;el.classList.add("mv");popHide();bubHide()}
    if(size){var w=between(o.w+dx,270,o.w+o.r-8);n.p={r:o.r-(w-o.w),t:o.t,w:w,h:between(o.h+dy,180,innerHeight-o.t-10)}}else n.p={r:o.r-dx,t:o.t+dy,w:o.w,h:o.h};
    nPlace(n);if(size)nView(n);
  }
  function up(m){
    if(m.pointerId!==id)return;removeEventListener("pointermove",mv);removeEventListener("pointerup",up);removeEventListener("pointercancel",up);el.classList.remove("mv");if(size)nFold(el,0);
    if(on){n.p=nPlace(n);nSave()}
  }
  addEventListener("pointermove",mv);addEventListener("pointerup",up);addEventListener("pointercancel",up);
});
/* outline of a sheet with the corner gone. Where the crease meets each edge the turn is round, like the other corners.
   X, Y: the corner; f: size of the fold; R: how far the shape goes to the right and down; O: where it starts */
function foldPath(X,Y,f,R,O){var q=Math.min(12,f*.42),k=q*.707,n=function(v){return v.toFixed(2)};
  return 'path("M'+O+" "+O+"H"+n(X+1)+"V"+n(Y-f-q)+"Q"+n(X+.4)+" "+n(Y-f)+" "+n(X-k)+" "+n(Y-f+k)+"L"+n(X-f+k)+" "+n(Y-k)+"Q"+n(X-f)+" "+n(Y+.4)+" "+n(X-f-q)+" "+n(Y+1)+"H"+O+'Z")'}
/* the corner is a small spring: it folds in when held, and lies flat again when let go */
function nFold(e,to){
  e._ft=to;if(calm.matches||e._fr)return;var last=0,v=e._fold||0,s=0;
  e._fr=requestAnimationFrame(function f(now){
    var dt=last?Math.min(.034,(now-last)/1000):.016;last=now;
    for(var i=0;i<4;i++){s+=((e._ft-v)*300-2*.72*17.3*s)*dt/4;v+=s*dt/4;if(v<0){v=0;s=0}}
    var done=Math.abs(e._ft-v)<.15&&Math.abs(s)<4;if(done)v=e._ft;
    e._fold=v;e.style.setProperty("--f",v.toFixed(2)+"px");
    var k=$(".nk i",e),q=Math.min(12,v*.42),d=q*.707,r=Math.min(12,v*.5);if(k)k.style.clipPath='path("M'+r+" 0H"+(v-q)+"Q"+v+" 0 "+(v-d)+" "+d+"L"+d+" "+(v-d)+"Q0 "+v+" 0 "+(v-q)+"V"+r+"Q0 0 "+r+' 0Z")';
    if(!e.classList.contains("lq"))e.style.clipPath=v>.4?foldPath(e.offsetWidth,e.offsetHeight,v,0,-1):"";else e.style.clipPath="";e.classList.toggle("fold",v>.4);glassKick(0);
    e._fr=done||!e.isConnected?0:requestAnimationFrame(f)});
}
nP.addEventListener("keydown",function(e){
  var n=nOf(e.target),d={ArrowLeft:[-16,0],ArrowRight:[16,0],ArrowUp:[0,-16],ArrowDown:[0,16]}[e.key];if(!n||!d||!e.target.closest(".nn"))return;
  e.preventDefault();var o=nPlace(n);n.p={r:o.r-d[0],t:o.t+d[1],w:o.w,h:o.h};n.p=nPlace(n);nSave();
});
nB.onclick=function(){nOpen(!nP.classList.contains("open"))};
nP.addEventListener("input",function(e){var n=nOf(e.target);if(!n||e.target.tagName!=="TEXTAREA")return;nMarks(n,e.target.value);n.t=e.target.value;nView(n);$(".nn",nEls[n.id]).textContent=$(".nn",nEls[n.id]).title=nName(n);nSave();qbSync(nEls[n.id],n)});
/* the buttons on the note and the menu do the same things */
function nDo(y,n,x,px,py){
  if(y==="new")nMake("",n);
  if(y==="close")nDrop(n);
  if(y==="copy")said(n.t||" ");
  if(y==="dl")popShow('<button data-m="dlt" data-i="'+n.id+'">'+ui("file-text")+t("dlT")+'</button><button data-m="dlm" data-i="'+n.id+'">'+ui("hash")+t("dlM")+"</button>",px-60,py,"mn",x&&x.isConnected&&x.closest(".notes")?x:null);
  /* closed notes stay in the list until it is emptied */
  if(y==="wipe"){var gone=N.l.filter(function(q){return q.x});N.l=N.l.filter(function(q){return !q.x});nSave();drawNotes();toast(t("wiped"),t("undo"),function(){N.l=N.l.concat(gone);nSave();drawNotes()})}
  if(y==="old"){popShow('<p>'+t("oldN")+"</p>"+N.l.map(function(q){return q.x?'<button data-m="re" data-i="'+q.id+'">'+esc(nName(q))+"</button>":""}).join("")+'<button class="wp" data-m="wipe" data-i="'+n.id+'">'+ui("trash-2")+t("wipe")+"</button>",px,py,"mn",x&&x.isConnected&&x.closest(".notes")?x:null)}
}
function nFile(n,md){var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([md?nMd(n):n.t],{type:md?"text/markdown":"text/plain"}));a.download=(nName(n).replace(/[^\w.-]+/g,"_").replace(/^[_.]+|[_.]+$/g,"")||"note")+(md?".md":".txt");a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},1e3)}
/* ---------- bold, italic, strikethrough ----------
   The text stays plain in the field; the marks are ranges beside it: [from, to, "b" | "i" | "s"].
   They are drawn by a layer behind the field. In a monospaced font bold is as wide as regular, so both layers line up. */
function nMarks(n,now){
  if(!n.m||!n.m.length)return;var old=n.t,p=0,q=0,A=old.length,Z=now.length;while(p<A&&p<Z&&old[p]===now[p])p++;while(q<A-p&&q<Z-p&&old[A-1-q]===now[Z-1-q])q++;
  var end=A-q,ins=Z-q-p,d=Z-A,nl=now[p]==="\n";
  n.m=n.m.map(function(k){var a=k[0],z=k[1];a=a<p?a:a>=end?a+d:p+ins;z=z<p||z===p&&end===p&&nl?z:z>=end?z+d:p;return[a,z,k[2]]}).filter(function(k){return k[1]>k[0]});
}
function nCut(n){var P=[0,n.t.length];(n.m||[]).forEach(function(k){P.push(k[0],k[1])});return P.filter(function(v,i){return v>=0&&v<=n.t.length&&P.indexOf(v)===i}).sort(function(a,b){return a-b})}
function nOn(n,a){return(n.m||[]).filter(function(k){return k[0]<=a&&k[1]>a}).map(function(k){return k[2]}).filter(function(k,i,A){return A.indexOf(k)===i}).sort()}
function nView(n){
  var e=nEls[n.id];if(!e)return;if(window.markSync)markSync();var v=$(".nv",e),a=$("textarea",e),on=!!(n.m&&n.m.length);e.classList.toggle("fmt",on);if(!on){v.textContent="";return}
  var P=nCut(n),h="";for(var i=0;i<P.length-1;i++){var K=nOn(n,P[i]),x=esc(n.t.slice(P[i],P[i+1]));h+=K.length?'<span class="'+K.map(function(k){return"f-"+k}).join(" ")+'">'+x+"</span>":x}
  v.innerHTML=h+"\u200b";v.style.width=a.clientWidth+"px";v.scrollTop=a.scrollTop;
}
function nFmt(n,k){
  var e=nEls[n.id],a=$("textarea",e),s=a.selectionStart,z=a.selectionEnd,T=n.t;
  if(s===z){while(s>0&&/\S/.test(T[s-1]))s--;while(z<T.length&&/\S/.test(T[z]))z++;if(s===z)return}
  var M=n.m||[],all=true;for(var i=s;i<z;i++)if(/\S/.test(T[i])&&!M.some(function(m){return m[2]===k&&m[0]<=i&&m[1]>i})){all=false;break}
  var R=[];M.forEach(function(m){if(m[2]!==k||m[1]<=s&&all||m[0]>=z&&all)return void R.push(m);if(all){if(m[0]<s)R.push([m[0],s,k]);if(m[1]>z)R.push([z,m[1],k])}else R.push(m)});
  if(!all){var lo=s,hi=z;R=R.filter(function(m){if(m[2]!==k||m[1]<lo||m[0]>hi)return true;lo=Math.min(lo,m[0]);hi=Math.max(hi,m[1]);return false});R.push([lo,hi,k])}
  n.m=R;nSave();nView(n);a.focus({preventScroll:true});
}
/* markdown: marks can't cross a line or start with a space */
function nMd(n){
  var S={b:"**",i:"*",s:"~~"},P=nCut(n),out="";
  for(var i=0;i<P.length-1;i++){var K=nOn(n,P[i]),o=K.map(function(k){return S[k]}).join(""),c=K.slice().reverse().map(function(k){return S[k]}).join("");
    out+=n.t.slice(P[i],P[i+1]).split("\n").map(function(l,q){var m=l.match(q||!P[i]||n.t[P[i]-1]==="\n"?/^(\s*(?:(?:[•*-]|\d+[.)])\s+)?)([\s\S]*?)(\s*)$/:/^(\s*)([\s\S]*?)(\s*)$/);return o&&m[2]?m[1]+o+m[2]+c+m[3]:l}).join("\n")}
  return out.replace(/^(\s*)• /gm,"$1- ");
}
/* ---------- lists: they are plain text, so they survive copying anywhere ----------
   Enter goes on with the next item, Enter on an empty item leaves the list, Tab changes the level */
var LI=/^([ \t]*)([-•*]|(\d{1,3})([.)]))( +)/;
function nPut(a,x,z,v){a.setSelectionRange(x,z);if(x===z&&!v)return;if(!document.execCommand(v?"insertText":"delete",false,v)){a.setRangeText(v,x,z,"end");a.dispatchEvent(new Event("input",{bubbles:true}))}}
function nLine(v,p){var x=v.lastIndexOf("\n",p-1)+1,z=v.indexOf("\n",p);return[x,z<0?v.length:z]}
/* puts the numbers of the list around the caret back in order, each level on its own count */
function nNum(a){
  var s=a.selectionStart,z=a.selectionEnd,x=nLine(a.value,s)[0],C={},c=0,first=true;
  while(x>0){var U=nLine(a.value,x-1);if(!LI.test(a.value.slice(U[0],U[1])))break;x=U[0]}
  for(;x<=a.value.length&&c<400;c++){
    var L=nLine(a.value,x),m=a.value.slice(L[0],L[1]).match(LI);if(!m)break;var o=m[1].length;for(var k in C)if(+k>o)delete C[k];
    if(m[3]){C[o]=o in C?C[o]+1:first?+m[3]:1;var w=String(C[o]),at=L[0]+o;if(w!==m[3]){nPut(a,at,at+m[3].length,w);var d=w.length-m[3].length;if(s>at)s+=d;if(z>at)z+=d;L[1]+=d}}else delete C[o];
    first=false;x=L[1]+1}
  a.setSelectionRange(s,z);
}
function nList(n,k){
  var a=$("textarea",nEls[n.id]),s=a.selectionStart,z=a.selectionEnd;a.focus({preventScroll:true});if(z>s&&a.value[z-1]==="\n")z--;
  var x=nLine(a.value,s)[0],e=nLine(a.value,z)[1],R=[],p=x;while(p<=e){var L=nLine(a.value,p);R.push(L);p=L[1]+1}
  var kind=function(m){return !m?"":m[3]?"n":m[2]==="-"?"h":"u"},T=R.map(function(L){return a.value.slice(L[0],L[1])}),full=T.some(function(q){return q.trim()}),off=T.every(function(q){return !q.trim()&&full||kind(q.match(LI))===k}),c=0,d=0,D=[];
  T.forEach(function(q,i){if(!q.trim()&&full){D.push(null);return}var m=q.match(LI),o=(m?m[1]:q.match(/^[ \t]*/)[0]).length;c++;D.push([R[i][0]+o,R[i][0]+(m?m[0].length:o),off?"":k==="n"?c+". ":k==="h"?"- ":"• "])});
  for(var i=D.length-1;i>=0;i--)if(D[i]){nPut(a,D[i][0],D[i][1],D[i][2]);d+=D[i][2].length-(D[i][1]-D[i][0])}
  if(s===z)a.setSelectionRange(Math.max(x,s+d),Math.max(x,s+d));else a.setSelectionRange(x,e+d);
}
nP.addEventListener("keydown",function(e){
  var a=e.target;if(a.tagName!=="TEXTAREA"||e.isComposing||e.altKey)return;var n=nOf(a),v=a.value,s=a.selectionStart,z=a.selectionEnd;
  if((e.ctrlKey||e.metaKey)&&e.shiftKey){var k={Digit7:"n",Digit8:"u",Digit9:"h"}[e.code];if(k){e.preventDefault();nList(n,k)}return}
  if(e.ctrlKey||e.metaKey)return;
  var L=nLine(v,s),m=v.slice(L[0],L[1]).match(LI);
  if(e.key===" "&&s===z&&/^[ \t]*\*$/.test(v.slice(L[0],s))){e.preventDefault();nPut(a,s-1,s,"• ");return}
  if(!m)return;
  if(e.key==="Enter"&&!e.shiftKey&&s===z&&s>=L[0]+m[0].length){
    e.preventDefault();
    if(!v.slice(L[0]+m[0].length,L[1]).trim()){nPut(a,L[0],L[1],"");return}
    nPut(a,s,s,"\n"+m[1]+(m[3]?(+m[3]+1)+m[4]:m[2])+m[5]);nNum(a);a.blur();a.focus({preventScroll:true});
  }
  if(e.key==="Tab"){
    var B=v.slice(L[0]).match(/^ */)[0].length;if(e.shiftKey&&!B)return;e.preventDefault();
    var e1=nLine(v,z)[1],Q=[],p=L[0],d=0,f=0;while(p<=e1){Q.push(p);p=nLine(v,p)[1]+1}
    for(var i=Q.length-1;i>=0;i--){var w=Math.min(3,v.slice(Q[i]).match(/^ */)[0].length),g=e.shiftKey?-w:3;if(g>0)nPut(a,Q[i],Q[i],"   ");else if(w)nPut(a,Q[i],Q[i]+w,"");d+=g;if(!i)f=g}
    a.setSelectionRange(Math.max(L[0],s+f),Math.max(L[0],z+d));nNum(a);
  }
});
nP.addEventListener("scroll",function(e){if(e.target.tagName==="TEXTAREA"){var v=e.target.previousElementSibling;v.scrollTop=e.target.scrollTop}},true);
nP.addEventListener("keydown",function(e){
  if(e.target.tagName!=="TEXTAREA"||!(e.ctrlKey||e.metaKey)||e.altKey)return;var c=e.key.toLowerCase(),k=e.shiftKey?(c==="x"?"s":""):{b:"b",i:"i"}[c];if(!k)return;e.preventDefault();nFmt(nOf(e.target),k);
});
/* right click on the text: format, cut, copy, paste. Shift keeps the browser's own menu */
nP.addEventListener("mousedown",function(e){var a=e.target;if(e.button===2&&a.tagName==="TEXTAREA"&&a.selectionEnd>a.selectionStart&&!e.shiftKey)e.preventDefault()});
nP.addEventListener("contextmenu",function(e){
  var n=nOf(e.target);if(!n||e.target.tagName!=="TEXTAREA"||e.shiftKey||e.pointerType==="touch")return;e.preventDefault();
  var a=e.target,i='data-i="'+n.id+'"',sel=a.selectionEnd>a.selectionStart,at=sel?nOn(n,a.selectionStart):[],f=function(k,l,x){return '<button data-m="f'+k+'" '+i+' class="'+(at.indexOf(k)>-1?"on":"")+'" title="'+t(l)+'" aria-label="'+t(l)+'"><'+k+">"+x+"</"+k+"></button>"};
  popShow('<div class="fr">'+f("b","bold","B")+f("i","ital","I")+f("s","strk","S")+'</div><div class="fr">'+[["u","lsU"],["n","lsN"],["h","lsH"]].map(function(q){return '<button data-m="l'+q[0]+'" '+i+' title="'+t(q[1])+'" aria-label="'+t(q[1])+'">'+ui("ls"+q[0])+"</button>"}).join("")+'</div><button data-m="tcut" '+i+(sel?"":" disabled")+">"+t("cut")+"<kbd>Ctrl X</kbd></button><button data-m=\"tcopy\" "+i+(sel?"":" disabled")+">"+t("copy")+"<kbd>Ctrl C</kbd></button><button data-m=\"tpaste\" "+i+">"+t("paste")+"<kbd>Ctrl V</kbd></button>",e.clientX+2,e.clientY+2,"mn tx",{x:e.clientX,y:e.clientY});
});
function nText(m,n){
  var a=$("textarea",nEls[n.id]),x=n.t.slice(a.selectionStart,a.selectionEnd),put=function(v){a.focus({preventScroll:true});if(!document.execCommand(v?"insertText":"delete",false,v)){a.setRangeText(v,a.selectionStart,a.selectionEnd,"end");a.dispatchEvent(new Event("input",{bubbles:true}))}};
  if(m==="tcopy"){said(x);a.focus({preventScroll:true})}
  if(m==="tcut"){clip(x);put("")}
  if(m==="tpaste"){a.focus({preventScroll:true});var no=function(){toast(t("noClip"))};if(navigator.clipboard&&navigator.clipboard.readText)navigator.clipboard.readText().then(function(v){if(v)put(v)},no);else no()}
}
nP.addEventListener("click",function(e){
  var x=e.target.closest("[data-x]"),n=nOf(e.target);if(!x||!n)return;var r=x.getBoundingClientRect();nDo(x.dataset.x,n,x,r.left,r.bottom+6);
});
/* right click on the top or bottom bar: the same buttons, plus the colour */
nP.addEventListener("contextmenu",function(e){
  var b=e.target.closest(".nt"),n=nOf(e.target);if(!b||!n)return;e.preventDefault();var c=n.c||"yellow",i='data-i="'+n.id+'"',old=N.l.some(function(q){return q.x});
  popShow([["new","newN","plus"],["copy","copy","copy"],["dl","dlN","download"]].concat(old?[["old","oldN","rotate-ccw"]]:[],[["close","shutN","x"]]).map(function(q){return '<button data-m="'+q[0]+'" '+i+">"+ui(q[2])+t(q[1])+"</button>"}).join("")+'<div class="cs" role="group" aria-label="'+t("colN")+'">'+NC.map(function(q){return '<button data-m="col" '+i+' data-c="'+q[0]+'" class="'+(q[0]===c?"on":"")+'" style="--k:'+q[1]+'" title="'+q[0]+'" aria-label="'+q[0]+'"></button>'}).join("")+"</div>",e.clientX+2,e.clientY+2,"mn",{x:e.clientX,y:e.clientY});
});
/* small floating menu, shared by the title menu and the quick actions */
var popE=document.createElement("div");popE.className="pop";popE.hidden=true;popE.tabIndex=-1;document.body.appendChild(popE);
/* Menus (right click, download, closed notes): they just appear in place, on a sheet of the same glass as the notes */
var popUp=false,popT=0,popKb=false,popBox=null;
var popArea=null,popR=0;
function popShow(h,x,y,cls){
  var was=popUp&&!calm.matches,from=popBox,old=was&&$(".pin:not(.gone)",popE);clearTimeout(popT);cancelAnimationFrame(popR);popArea=null;
  popE.className="pop"+(cls?" "+cls:"")+(popUp?" now":"");popE.innerHTML='<div class="pin">'+h+"</div>";popE.hidden=false;popUp=true;
  popE.style.cssText="";var w=popE.offsetWidth,q=popE.offsetHeight,vw=document.documentElement.clientWidth;
  popBox=[between(x,8,Math.max(8,vw-w-8)),between(y,8,Math.max(8,innerHeight-q-8)),w,q];
  if(!/\btx\b/.test(cls||"")||popKb)popE.focus({preventScroll:true});popKb=false;
  if(was)return popTurn(from,popBox,old);
  popPut();popGlass(1);
}
function popPut(){popE.style.left=popBox[0]+"px";popE.style.top=popBox[1]+"px"}
/* the open menu becomes the next one: same sheet, new shape, and the contents trade places inside it */
function popTurn(A,B,old){
  var pin=$(".pin",popE),t0=0,s=popE.style;pin.style.width=B[2]+"px";old.className="pin gone";old.style.cssText="width:"+A[2]+"px";popE.appendChild(old);
  var x=Math.min(A[0],B[0]),y=Math.min(A[1],B[1]);popArea=[x,y,Math.max(A[0]+A[2],B[0]+B[2])-x,Math.max(A[1]+A[3],B[1]+B[3])-y];popBox=A.slice();
  (function f(n){
    if(!popUp)return;t0=t0||n;var u=c01((n-t0)/360),e=1-Math.pow(1-u,3.4),o=c01(u/.42),i=c01((u-.16)/.6);i=i*(2-i);
    popBox=A.map(function(v,k){return v+(B[k]-v)*e});popPut();s.width=popBox[2]+"px";s.height=popBox[3]+"px";
    old.style.opacity=1-o;old.style.transform="translateX("+(-16*o).toFixed(1)+"px)";old.style.filter="blur("+(3*o).toFixed(1)+"px)";
    pin.style.opacity=i;pin.style.transform="translateX("+(18*(1-i)).toFixed(1)+"px)";pin.style.filter=i<1?"blur("+(3*(1-i)).toFixed(1)+"px)":"";
    if(u<1){popGlass(0,u>0);popR=requestAnimationFrame(f)}else{old.remove();pin.style.cssText=s.width=s.height="";popArea=null;popBox=B;popGlass(0)}
  })(performance.now());
}
function popGlass(a,keep){if(glassPop)glassPop("m",popUp&&(popArea||popBox),popUp?[popBox.concat(13)]:[],0,!keep,a)}
function popHide(now){if(!popUp)return;popUp=false;clearTimeout(popT);cancelAnimationFrame(popR);popArea=null;if(now===true||calm.matches){popE.hidden=true;popGlass();return}popE.classList.add("bye");if(glassPop)glassPop("m",null,null,0,false,-1);popT=setTimeout(function(){popE.hidden=true;popGlass()},120)}
glassHook.push(function(){if(popUp&&!popArea)popGlass()});
document.addEventListener("pointerdown",function(e){if(popUp&&!popE.contains(e.target))popHide()},true);
addEventListener("resize",function(){popHide(true)});
popE.addEventListener("mousedown",function(e){if(/\btx\b/.test(popE.className))e.preventDefault()});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&popUp){e.preventDefault();e.stopImmediatePropagation();popHide();nFocusBack()}},true);
popE.addEventListener("keydown",function(e){
  if(e.key==="Escape"){e.stopPropagation();popHide();nFocusBack()}
  var d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();var B=$$("button",popE),i=B.indexOf(document.activeElement);B[(i+d+B.length)%B.length].focus();
});
