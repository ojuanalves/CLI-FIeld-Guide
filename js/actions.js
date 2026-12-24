/* reads a note and suggests commands */
"use strict";
/* ---------- quick actions: reads the note, finds the IPs and guesses what comes next ---------- */
var QW={
  s:/(?:^|[^a-z])(?:src|source|origem|client\w*|from|de|usuario|user|maquina|estacao|pc|host)[^a-z0-9]*(?:ip)?[^a-z0-9]*$/,
  d:/(?:(?:^|[^a-z])(?:dst|dest\w*|servidor|server|srv|to|para|pra|site|acess\w*|alvo|target)[^a-z0-9]*(?:ip)?[^a-z0-9]*|(?:->|=>|→|>|⇒)\s*)$/
},QT={
  vpn:/\b(vpn|ipsec|ike|tunel|tunnel|peer|phase ?[12]|fase ?[12])\b/, bgp:/\b(bgp|vizinho|neighbor|as ?\d{4,})\b/, block:/bloque|negad|\bdrop|\bdeny|denied|blocked|nao (acessa|conecta|abre|passa|funciona)|sem acesso|not working|can.?t (access|connect|reach)/,
  route:/\b(rota|rotas|route|routing|gateway|gw)\b/, reach:/\b(ping|icmp|lent[oa]|lentidao|perda|loss|slow|latenc\w*|instave\w*|nao responde|timeout|offline)\b/, arp:/\b(arp|mac)\b/, log:/\blogs?\b/, dns:/\bdns\b/
};
/* a bare number right after the addresses: "10.0.0.5 192.168.0.9 5443 VLAN_10". Interface and protocol may sit around it;
   any other word means that the number is something else (64 bytes, 100 ms) */
function bareTail(s){
  var o={n:[],pr:""},W=s.split("\n")[0].match(/[^\s,;|]+/g)||[];
  for(var i=0;i<W.length;i++){var w=W[i].toLowerCase();
    if(/^\d{1,5}$/.test(w)&&+w>0&&+w<65536&&o.n.length<3)o.n.push(w);
    else if(/^(tcp|udp)$/.test(w))o.pr=w;
    else if(!IFRE.test(w)&&!/^(on|via|intf|iface|interface|vlan)$/.test(w))return o.n.length>1||i&&/^[(#\/-]/.test(w)?o:{n:[],pr:""}}
  return o}
function noteRead(txt){
  var F=[];
  txt.split(/\n[ \t]*\n/).reduce(function(at,b){
    var low=fold(b).length===b.length?fold(b):b.toLowerCase(),re=/((?:\d{1,3}(?:\.|\[\.\]|\(\.\)|\[dot\])){3}\d{1,3})(\/\d{1,2})?(?::(\d{1,5}))?/gi,m,end=0,cur=null,mine=[],ps={},df={},bp="";
    while((m=re.exec(b))){
      var i=m.index,z=re.lastIndex,rw=m[1];m[1]=refang(rw);if(!IPV.test(m[1])||/^(0\.|255\.)/.test(m[1])||/[\d.]/.test(b[i-1]||"")||/^\.?\d/.test(b.slice(z)))continue;
      var gap=b.slice(end,i),pre=low.slice(Math.max(end,i-46),i),same=!/\n/.test(gap),r=QW.d.test(pre)?"d":QW.s.test(pre)?"s":"";end=z;
      var ip=m[1]+(m[2]&&m[2]!=="/32"?m[2]:"");
      if(!r&&cur&&cur.s&&!cur.d&&same&&cur.l===undefined)r="d";
      if(r==="d"&&cur&&!cur.d&&(cur.s!==ip)&&(cur.s||cur.any)){cur.d=ip;if(cur.any){cur.s=cur.any;cur.any=""}
        /* source port between the two: 10.0.0.5 51000 192.168.0.9 443 */
        var sp=same&&gap.match(/^[\s,;|]+(\d{1,5})[\s,;|]*(?:->|=>|→|⇒|>)?\s*$/);if(sp&&+sp[1]<65536&&!ps[cur.s])ps[cur.s]=sp[1]}
      else if(r==="s"&&cur&&cur.d&&!cur.s)cur.s=ip;
      else{cur={s:r==="s"?ip:"",d:r==="d"?ip:"",any:"",p:"",x:at+i};if(!r){cur.s=ip;cur.g=1}mine.push(cur)}
      if(m[3]&&+m[3]<65536)ps[ip]=m[3];if(rw!==m[1])df[ip]=m[1];cur.y=at+z;
      if(!m[3]){var bt=bareTail(b.slice(z)),bn=bt.n;
        /* two numbers after two addresses: source and destination port, unless the last one is the protocol */
        if(bn.length&&/^(6|17)$/.test(bn[bn.length-1])&&bn.length>1){bt.pr=bn.pop()==="6"?"tcp":"udp"}
        if(bn.length>1&&cur.s&&cur.d===ip&&!ps[cur.s])ps[cur.s]=bn[0];
        if(bn.length){ps[ip]=bn[bn.length>1?1:0];bp=bp||bt.pr}}
    }
    if(mine.length){
      var port="",sport="",pr="",q;
      /* "Source port: 5443" and "porta de origem 5443" are not the destination port */
      var side=function(w){var a=low.match(new RegExp("\\b(?:"+w+")[ _-]{0,2}(?:ports?|portas?)\\b\\s*[:=#-]?\\s*(\\d{1,5})\\b"))||low.match(new RegExp("\\bportas?[ _-]*(?:de |da |do )?(?:"+w+")\\b\\s*[:=#-]?\\s*(\\d{1,5})\\b"));if(!a||+a[1]>65535)return"";low=low.replace(a[0]," ");return a[1]};
      sport=side("source|src|origem|orig|client|cliente|local")||((q=low.match(/\bsport\b\s*[:=]?\s*(\d{1,5})\b/))?(low=low.replace(q[0]," "),q[1]):"");
      var dport=side("destination|dest|dst|destino|remote|remota|server|servidor");
      if(q=low.match(/\b(tcp|udp)\s*[\/: -]?\s*(\d{1,5})\b/)){pr=q[1];port=q[2]}else if(q=low.match(/\b(\d{1,5})\s*\/\s*(tcp|udp)\b/)){port=q[1];pr=q[2]}
      else if(q=low.match(/\b(?:porta|port|dport|dst ?port)\s*[:=]?\s*(\d{1,5})\b/))port=q[1];
      else if(!dport)for(var k in PORTS)if(new RegExp("\\b"+k+"\\b").test(low)){port=String(PORTS[k][0]);pr=PORTS[k][1];break}
      if(!pr&&(q=low.match(/\b(tcp|udp)\b/)))pr=q[1];pr=pr||bp;if(dport)port=dport;if(+port>65535)port="";
      q=b.match(/\b((?:port|wan|lan|dmz|vlan|internal|lag)[-_.]?\d[\w.-]*)\b/i)||b.match(/\b(?:interface|intf|iface)\s*[:=]?\s*([\w.-]*[\w])/i);
      var tg={};for(var g in QT)if(QT[g].test(low))tg[g]=1;
      mine.forEach(function(f){var two=f.s&&f.d;f.port=(two?ps[f.d]:ps[f.s||f.d||f.any])||port;f.sport=(two?ps[f.s]:"")||sport;f.df=[f.s,f.d,f.any].filter(function(p){return df[p]}).map(function(p){return df[p]});f.bx=at;f.by=at+b.length;f.proto=pr;f.intf=q?q[1]:"";f.tg=tg;
        /* a lone IP with no hint about its role */
        if(f.g&&!f.d){f.any=f.s;f.s=""}
        var k=[f.s,f.d,f.any,f.port,f.sport].join();if(!F.some(function(o){return o.k===k})){f.k=k;F.push(f)}});
    }
    return at+b.length+(txt.slice(at+b.length).match(/^\n[ \t]*\n/)||[""])[0].length;
  },0);
  /* VLAN names: VLAN_100, VLAN.20, VLAN 122 */
  var vm,vr=new RegExp(VLRE.source,"gi");while((vm=vr.exec(txt))){var vn=vlName(vm);if(vn&&!F.some(function(o){return o.vl===vn}))F.push({vl:vn,s:"",d:"",any:"",tg:{},x:vm.index,y:vr.lastIndex,k:vn})}
  return F;
}
/* a space becomes a dot, which in grep stands for any separator */
var VLRE=/\bvlan([ _.\-]*)(\d{1,4})(?!\d)/i;
function vlName(m){return +m[2]>0&&+m[2]<4095?m[0].replace(/\s+/g,"."):""}
function vlActs(q){var R=[],m,r=new RegExp(VLRE.source,"gi");while((m=r.exec(q))){var v=vlName(m);if(v&&!R.some(function(o){return o.v.vlan===v}))R.push({id:"zone-of-a-vlan",v:{vlan:v},l:["Zone of "+v,"Zona da "+v],kw:"zone zona"})}return R}
var priv=function(ip){return /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.)/.test(ip)},qUse=store.get("use")||{};
function flowName(f){return f.vl||(f.s&&f.d?f.s+(f.sport?":"+f.sport:"")+" → "+f.d:f.s||f.d||f.any)+(f.port?":"+f.port:"")}
function flowActs(f){
  if(f.vl)return vlActs(f.vl);
  if(f.df&&f.df.length){var g=Object.assign({},f,{df:null});return realIp(f.df).concat(flowActs(g))}
  var a=f.s||f.any||f.d,two=f.s&&f.d,q=(two?f.s+(f.sport?":"+f.sport:"")+" "+f.d:a)+(f.port?":"+f.port:"")+(f.proto?" "+f.proto:"")+(f.intf?" interface "+f.intf:""),A=ipActs(q);if(!A)return[];
  var tip=(f.d||a).split("/")[0],base={_ipr:50,_snf:48,_flw:46,"list-filtered-sessions":40,_url:35,"which-route-the-firewall-uses-for-an-ip":34,_png:32,"telnet-to-test-a-tcp-port":33,"filter-by-ip-or-range":22,"find-an-ip-anywhere-in-the-config":20,_trc:18,"filter-logs-by-field-before-displaying":15,"debug-ike-negotiation":10,"neighbor-details":8,"advertised-routes":6,"bgp-table":24,"ztna-endpoint":2};
  var up={vpn:{"debug-ike-negotiation":70,_png:8},bgp:{"neighbor-details":70,"advertised-routes":66,"bgp-table":40},block:{_flw:24,_ipr:18,"filter-logs-by-field-before-displaying":34},route:{"which-route-the-firewall-uses-for-an-ip":44,_trc:30},reach:{_png:44,_trc:42},arp:{"filter-by-ip-or-range":50},log:{"filter-logs-by-field-before-displaying":56}};
  return A.r.filter(function(r){
    if(two||f.any||r.id==="_url")return true;var v=r.v,isS=v.src||v.saddr||v["src-ip"]||v.value&&v.field==="srcip",isD=v.dst&&r.id!=="_png"&&r.id!=="_trc"||v.daddr||v["dst-ip"]||v.value&&v.field==="dstip";
    return f.s?!isD:!isS;
  }).map(function(r,i){
    var s=(base[r.id]||0)-i*.4+Math.min(qUse[r.id]||0,8)*2;for(var g in f.tg)s+=(up[g]||{})[r.id]||0;
    if(!priv(tip)&&/^_(png|trc)$/.test(r.id))s+=9;if(!priv(tip)&&r.id==="filter-by-ip-or-range")s-=20;if(r.v.host)s+=3;if(/<[^>]+>/.test(actFull(r)))s-=14;
    return{r:r,s:s};
  }).sort(function(x,y){return y.s-x.s}).map(function(x){return x.r}).filter(function(r,i,A){
    /* one of each kind when the IP has no clear role, so the list is not three captures in a row */
    return two||A.findIndex(function(q){return q.id===r.id})===i});
}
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
  var S=noteRead(txt.slice(a,z));if(!S.length){
    /* only the port line was selected: it belongs to the flow written around it */
    if(/\b(ports?|portas?|sport|dport|tcp|udp|proto\w*)\b/i.test(txt.slice(a,z))&&/\d/.test(txt.slice(a,z)))return noteRead(txt).filter(function(f){return f.by>=a&&f.bx<=z&&!f.vl});
    return S;
  }
  /* what surrounds it (role, port, interface, the other end) comes second */
  noteRead(txt).forEach(function(f){
    if(f.x>=z||f.y<=a)return;S.forEach(function(g){if([g.s,g.d,g.any].filter(Boolean).every(function(p){return p!==f.s&&p!==f.d&&p!==f.any}))return;for(var k in f.tg)g.tg[k]=1;if(!g.intf)g.intf=f.intf;if(g.any&&S.length===1&&(f.s===g.any||f.d===g.any)){g[f.s===g.any?"s":"d"]=g.any;g.any=""}});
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
    show.map(function(r,k){var c=actFull(r),m=c.match(/<[^>]+>/g),z=CMD[BID[r.id]||r.id],d=QD[r.id]||z&&z.d;return '<button class="qr" data-cy="'+k+'" title="'+esc((d?d[L]+"\n\n":"")+c)+'"><span>'+r.l[0]+(m?"<small>"+t("fillQ")+" "+esc(m.filter(function(q,j){return m.indexOf(q)===j}).join(" ").replace(/[<>]/g,""))+"</small>":"")+"</span>"+ui(r.id==="_url"?"ne":"copy")+"</button>"}).join(""),kb);
  bubI.onclick=function(e){
    var q=e.target.closest("[data-q]"),c=e.target.closest("[data-cy]");
    if(q)return qaDraw(F,+q.dataset.q,b);if(!c)return;var r=show[+c.dataset.cy];
    qUse[r.id]=(qUse[r.id]||0)+1;store.set("use",qUse);if(r.id==="_url")return runAct(r);said(actFull(r));
    $$(".qr.ok",bubI).forEach(function(o){o.classList.remove("ok");$(".ui",o).outerHTML=ui("copy")});c.classList.add("ok");$(".ui",c).outerHTML=ui("check");
  };
}
