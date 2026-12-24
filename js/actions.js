/* reads a note and suggests commands */
"use strict";
/* ---------- quick actions: takes what the reader found in the note and guesses what comes next ---------- */
function vlActs(q){return READ.vlans(q).map(function(v){return{id:"zone-of-a-vlan",v:{vlan:v.name},l:["Zone of "+v.name,"Zona da "+v.name],kw:"zone zona"}})}
var priv=READ.priv,qUse=store.get("use")||{};
function flowName(f){return f.vl||(f.s&&f.d?f.s+(f.sport?":"+f.sport:"")+" → "+f.d:f.s||f.d||f.any)+(f.port?":"+f.port:"")+(f.group?" "+f.group:"")}
function flowActs(f){
  if(f.vl)return vlActs(f.vl);
  if(f.df&&f.df.length){var g=Object.assign({},f,{df:null});return withReal(flowActs(g),f.df,f.s&&f.d)}
  var a=f.s||f.any||f.d,two=f.s&&f.d,q=(two?f.s+(f.sport?":"+f.sport:"")+" "+f.d:a)+(f.port?":"+f.port:"")+(f.proto?" "+f.proto:"")+(f.intf?" interface "+f.intf:"")+(f.group?' group "'+f.group+'"'+(f.server?' "'+f.server+'"':""):""),A=ipActs(q);if(!A)return[];
  var tip=(f.d||a).split("/")[0],base={_ipr:50,_snf:48,_flw:46,"list-filtered-sessions":40,_url:35,"which-route-the-firewall-uses-for-an-ip":34,_png:32,"telnet-to-test-a-tcp-port":33,"filter-by-ip-or-range":22,"find-an-ip-anywhere-in-the-config":20,_trc:18,"filter-logs-by-field-before-displaying":15,"debug-ike-negotiation":10,"neighbor-details":8,"advertised-routes":6,"bgp-table":24,"ztna-endpoint":2};
  var up={vpn:{"debug-ike-negotiation":70,_png:8},bgp:{"neighbor-details":70,"advertised-routes":66,"bgp-table":40},block:{_flw:24,_ipr:18,"filter-logs-by-field-before-displaying":34},route:{"which-route-the-firewall-uses-for-an-ip":44,_trc:30},reach:{_png:44,_trc:42},arp:{"filter-by-ip-or-range":50},log:{"filter-logs-by-field-before-displaying":56}};
  return A.r.filter(function(r){
    if(two||f.any||r.id==="_url")return true;var v=r.v,isS=v.src||v.saddr||v["src-ip"]||v.value&&v.field==="srcip",isD=v.dst&&r.id!=="_png"&&r.id!=="_trc"||v.daddr||v["dst-ip"]||v.value&&v.field==="dstip";
    return f.s?!isD:!isS;
  }).map(function(r,i){
    var s=(base[r.id]||0)+(r.v.grp?20:0)-i*.4+Math.min(qUse[r.id]||0,8)*2;for(var g in f.tg)s+=(up[g]||{})[r.id]||0;
    if(!priv(tip)&&/^_(png|trc)$/.test(r.id))s+=9;if(!priv(tip)&&r.id==="filter-by-ip-or-range")s-=20;if(r.v.host)s+=3;if(/<[^>]+>/.test(actFull(r)))s-=14;
    return{r:r,s:s};
  }).sort(function(x,y){return y.s-x.s}).map(function(x){return x.r}).filter(function(r,i,A){
    /* one of each kind when the IP has no clear role, so the list is not three captures in a row */
    return two||A.findIndex(function(q){return q.id===r.id})===i});
}
/* one address: the clean copy comes first. A flow: the commands matter more, so it comes after them */
function withReal(R,df,flow){var A=realIp(df);return flow?R.slice(0,4).concat(A,R.slice(4)):A.concat(R)}
function realIp(ips){return ips.map(function(p){return{id:"_txt",v:{text:p},l:["Real IP "+p,"IP real "+p],kw:"defang refang"}})}
/* the robot shows up only for selected text, and says what it recognised in it */
(function(){
  var go=function(){var a=document.activeElement,n=a&&a.tagName==="TEXTAREA"&&nOf(a);if(n)qbSync(nEls[n.id],n)};
  document.addEventListener("selectionchange",go);["keyup","pointerup","select"].forEach(function(k){nP.addEventListener(k,function(e){if(!e.target.closest(".qb"))go()})});
  nP.addEventListener("scroll",function(e){var n=e.target.tagName==="TEXTAREA"&&nOf(e.target);if(n)qbSync(nEls[n.id],n)},true);
  /* opens on press, not on release, and does not take the selection away */
  nP.addEventListener("pointerdown",function(e){var b=e.target.closest(".qb");if(b&&!e.button){e.preventDefault();qaOpen(b)}});
  nP.addEventListener("mousedown",function(e){if(e.target.closest(".qb"))e.preventDefault()});
  nP.addEventListener("click",function(e){var b=e.target.closest(".qb");if(b&&!e.detail){qaOpen(b,true)}});
  nP.addEventListener("focusout",function(e){var x=e.relatedTarget,q=nOf(e.target)&&$(".qb",e.target.closest(".notes"));if(q&&(e.target.tagName==="TEXTAREA"&&x!==q||e.target===q&&!(x&&x.tagName==="TEXTAREA"))&&document.hasFocus()&&!(x&&x.closest(".pop,.qb,.bub"))){q.hidden=true;bubSync(q)}});
})();
function qSel(txt,a,z){
  /* a selection that cuts an IP in half still counts as the whole IP */
  var W=/[\d.\/:\[\]()]/;while(a>0&&W.test(txt[a-1])&&W.test(txt[a]))a--;while(z<txt.length&&W.test(txt[z])&&W.test(txt[z-1]))z++;
  READ.spans(txt).forEach(function(p){if(p[0]<z&&p[1]>a){a=Math.min(a,p[0]);z=Math.max(z,p[1])}});
  var S=READ.note(txt.slice(a,z));if(!S.length){
    /* only the port line was selected: it belongs to the flow written around it */
    if(/\b(ports?|portas?|sport|dport|tcp|udp|proto\w*)\b/i.test(txt.slice(a,z))&&/\d/.test(txt.slice(a,z))||READ.groups(txt.slice(a,z)).length)return READ.note(txt).filter(function(f){return f.by>=a&&f.bx<=z&&!f.vl});
    return S;
  }
  /* what surrounds it (role, port, interface, the other end) comes second */
  READ.note(txt).forEach(function(f){
    if(f.x>=z||f.y<=a)return;S.forEach(function(g){if([g.s,g.d,g.any].filter(Boolean).every(function(p){return p!==f.s&&p!==f.d&&p!==f.any}))return;for(var k in f.tg)g.tg[k]=1;if(!g.intf)g.intf=f.intf;if(!g.group){g.group=f.group;g.server=f.server}if(g.any&&S.length===1&&(f.s===g.any||f.d===g.any)){g[f.s===g.any?"s":"d"]=g.any;g.any=""}});
    var n=flowName(f);if(!S.some(function(g){return flowName(g)===n}))S.push(f);
  });
  return S;
}
function selAt(a,pos){
  var d=a.ownerDocument,m=d.createElement("div"),c=d.defaultView.getComputedStyle(a);
  ["font","letterSpacing","lineHeight","padding","border","boxSizing","tabSize"].forEach(function(k){m.style[k]=c[k]});
  m.style.cssText+=";position:absolute;visibility:hidden;left:0;top:0;white-space:pre-wrap;overflow-wrap:break-word;width:"+a.clientWidth+"px";
  m.textContent=a.value.slice(0,pos);var i=d.createElement("span");i.textContent="\u200b";m.appendChild(i);a.parentNode.appendChild(m);
  var q={x:i.offsetLeft+a.offsetLeft,y:i.offsetTop+a.offsetTop-a.scrollTop,h:i.offsetHeight||20};m.remove();return q;
}
function qbSync(bx,n){
  var b=$(".qb",bx),a=$("textarea",bx);if(!b||!a)return;var s=a.selectionStart,z=a.selectionEnd,F=z>s?qSel(a.value,s,z):[];
  if(!F.length){b.hidden=true;b._k="";bubSync(b);return}
  var key=F.map(flowName).join("|");if(b._k!==key){b._k=key;b._f=F;b.title=t("qaT")+flowName(F[0]);b.setAttribute("aria-label",b.title);
  b.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true"><use href="#u-bot"/></svg><span>'+esc(flowName(F[0]))+"</span>"}b.hidden=false;
  var p=selAt(a,z),W=a.offsetLeft+a.clientWidth,T=a.offsetTop,H=T+a.clientHeight,y=p.y+p.h+6;if(y+36>H)y=p.y-42;
  b.style.left=between(p.x-b.offsetWidth/2,a.offsetLeft+6,Math.max(a.offsetLeft+6,W-b.offsetWidth-6))+"px";b.style.top=between(y,T+4,Math.max(T+4,H-38))+"px";bubSync(b);
}
/* the sign of each action */
var QI={_url:"globe",_snf:"activity",_flw:"bug",_ipr:"shield-check","list-filtered-sessions":"link","which-route-the-firewall-uses-for-an-ip":"signpost",_png:"radar",_trc:"footprints","telnet-to-test-a-tcp-port":"plug","filter-by-ip-or-range":"ethernet-port","find-an-ip-anywhere-in-the-config":"file-search","filter-logs-by-field-before-displaying":"scroll-text","debug-ike-negotiation":"key-round","neighbor-details":"share-2","advertised-routes":"megaphone","bgp-table":"table-2","zone-of-a-vlan":"layers","ztna-endpoint":"laptop",_txt:"hash"};
/* what each action is for, in a few words */
var QD={
  _url:["Location, AS, company, provider, VPN or proxy, abuse contact. Opens ipinfo.io in another tab.","Localização, AS, empresa, provedor, VPN ou proxy, contato de abuso. Abre o ipinfo.io em outra aba."],
  _snf:["See the packets coming and going","Ver os pacotes indo e voltando"],_flw:["Route, policy and why it drops","Rota, política e por que descarta"],_ipr:["Which policy it matches","Qual política casa"],
  "list-filtered-sessions":["Open sessions and NAT","Sessões abertas e NAT"],"which-route-the-firewall-uses-for-an-ip":["Which way it goes out","Por onde sai"],_png:["Does it answer?","Responde?"],_trc:["Where it stops on the way","Onde para no caminho"],
  "telnet-to-test-a-tcp-port":["Is the TCP port open?","A porta TCP está aberta?"],"filter-by-ip-or-range":["MAC and interface","MAC e interface"],"find-an-ip-anywhere-in-the-config":["Where it is used in the config","Onde é usado na configuração"],
  "filter-logs-by-field-before-displaying":["Only the logs of this IP","Só os logs deste IP"],"debug-ike-negotiation":["Why the tunnel fails","Por que o túnel falha"],"neighbor-details":["State of the BGP neighbor","Estado do vizinho BGP"],
  "advertised-routes":["Routes sent to it","Rotas enviadas para ele"],"bgp-table":["Is it in the BGP table?","Está na tabela BGP?"],"zone-of-a-vlan":["Which zone it belongs to","A qual zona ela pertence"],"ztna-endpoint":["Endpoint seen by EMS","Endpoint visto pelo EMS"]
};
function qaOpen(b,kb){
  if(bubUp)return bubHide();
  qaDraw(b._f,0,b,kb);
}
/* one line for each action. The first line is the button itself, which stays where it was while the panel opens under it */
function qaDraw(F,i,b,kb){
  var f=F[i],show=flowActs(f).slice(0,8);
  bubShow('<svg viewBox="0 0 48 48" aria-hidden="true"><use href="#u-bot"/></svg><span>'+esc(flowName(f))+"</span>",(F.length>1?'<div class="qf">'+F.slice(0,6).map(function(g,k){return '<button data-q="'+k+'" class="'+(k===i?"on":"")+'">'+esc(flowName(g))+"</button>"}).join("")+"</div>":"")+
    show.map(function(r,k){var c=actFull(r),m=c.match(/<[^>]+>/g),z=CMD[BID[r.id]||r.id],d=QD[r.id]||z&&z.d;return '<button class="qr" data-cy="'+k+'" title="'+esc((d?d[L]+"\n\n":"")+c)+'"><i class="ai">'+ui(r.v.rep?"arrow-right-left":QI[r.id]||"square-terminal")+"</i><span>"+r.l[0]+(m?"<small>"+t("fillQ")+" "+esc(m.filter(function(q,j){return m.indexOf(q)===j}).join(" ").replace(/[<>]/g,""))+"</small>":"")+"</span>"+ui(r.id==="_url"?"ne":"copy").replace("ui","ui cp")+"</button>"}).join(""),kb);
  bubI.onclick=function(e){
    var q=e.target.closest("[data-q]"),c=e.target.closest("[data-cy]");
    if(q){if(+q.dataset.q===i)return;qaDraw(F,+q.dataset.q,b);if(!e.detail)$(".qf .on",bubI).focus({preventScroll:true});return}if(!c)return;var r=show[+c.dataset.cy];
    qUse[r.id]=(qUse[r.id]||0)+1;store.set("use",qUse);if(r.id==="_url")return runAct(r);said(actFull(r));
    $$(".qr.ok",bubI).forEach(function(o){o.classList.remove("ok");$(".cp use",o).setAttribute("href","#u-copy")});c.classList.add("ok");$(".cp use",c).setAttribute("href","#u-check");
  };
}
