/* search */
"use strict";
/* ---------- search ---------- */
var fold=function(s){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")};
var sq=function(s){return s.replace(/[^a-z0-9]/g,"")};
var KW={"ping-traceroute":"icmp latency latencia conectividade mtu ping-options","iprope-lookup":"regra rule match policy politica","packet-sniffer":"capture captura tcpdump pcap","sessions":"sessao conexao connection table tabela","ping-traceroute":"icmp latency latencia conectividade","vpn":"tunnel tunel ipsec ike","fortianalyzer":"faz log analyzer rebuild banco sql","fortiauthenticator":"fac authenticator ldap radius usuario user filtro filter ad token 2fa reiniciar resetar restart gui web","fortimanager":"fmg manager gerencia fgfm","logging":"log syslog faz","ha":"cluster failover","authentication":"login user usuario ldap radius ems ztna","web-filter":"url categoria category fortiguard ips utm","interfaces-hardware":"porta link sfp lacp","system-status":"cpu memory memoria conserve reboot","firmware-upgrade":"update versao version rollback","routing":"rota route bgp ospf","nat":"vip dnat snat ippool","debug-flow":"trace policy drop"};
var KC={"ping-with-options":"ping size tamanho repeat count quantidade ttl tos qos source origem interface interval timeout pattern vrf df-bit","find-the-path-mtu":"mtu fragment fragmentacao df-bit mss tamanho","ping-following-sd-wan":"sdwan sd-wan ping","view-ping-options":"ping options ver","sniffer-builder":"sniffer source origem destination destino porta port icmp ping payload wireshark pcap rede network vlan mac syn rst dns dhcp radius ldap sip syslog ntp bgp ospf ipsec verbose nivel level timestamp horario","flow-builder":"bloqueado blocked bloqueio nao passa not passing acesso access negado denied dropped","port-only-flow-with-iprope":"bloqueado blocked","cpu-and-memory-summary":"lento lentidao slow slowness travando high cpu alta alto","cpu-and-memory-per-process":"lento lentidao slow high cpu alta alto","conserve-mode-state-and-thresholds":"memoria alta memory high cheia full travando","top-memory-consumers":"memoria alta memory high","ips-bypass":"cpu alta high lentidao slow","performance-status":"lento lentidao slow cpu alta high","nic-details":"lento lentidao slow crc erro error perda loss","sd-wan-health-checks":"lento lentidao slow internet perda loss instavel unstable","debug-ike-negotiation":"tunel tunnel vpn caiu caida down nao sobe","check-whether-phase-1-is-up":"tunel tunnel vpn caiu caida down","tunnel-summary":"tunel tunnel vpn caiu caida down","dhcp-server-debug":"sem ip no lease nao recebe","faz-connected-devices":"sem logs missing sumiram","faz-lograte":"sem logs missing sumiram","faz-rebuild-status":"sem logs missing","faz-test-connectivity":"sem logs missing nao envia","fqdn-address-cache":"resolve","test-name-resolution":"nslookup dig dns resolve","ha-status":"sync sincronismo fora out","session-statistics":"nat port exhaustion esgotamento porta","read-the-crash-log":"travou reiniciou sozinho rebooted","ztna-wad-debug":"negado denied bloqueado blocked","fortiguard-rating-servers-and-connectivity":"site bloqueado rating error"};
var DOC=[];
function doc(kind,o,url,ic,ti,de,cmds,ctx,kw){
  var d={k:kind,o:o,u:url,ic:ic,ti:ti,de:de,cm:cmds||[],ctx:ctx};
  d.fT=ti.map(fold);d.fD=fold(de.join(" "));d.fC=d.cm.map(function(x){return fold(x)});d.fX=fold((ctx||[]).join(" ")+" "+(kw||"")+" "+(o.id||"").replace(/-/g," "));
  d.sT=d.fT.map(sq);d.sC=d.fC.map(sq);d.all=d.fT.join(" ")+" "+d.fC.join(" ")+" "+d.fX+" "+d.fD;
  d.w=d.all.split(/[^a-z0-9]+/).filter(function(w,i,a){return w.length>2&&a.indexOf(w)===i});DOC.push(d);
}
var cl=function(x){return x.replace(/^\?/,"").replace(/\[?<([^<>=]+)(?:=([^>]+))?>\]?/g,function(_,n,d){return d||"<"+n+">"}).trim()};
G.forEach(function(g){g.c.forEach(function(c){
  doc("cat",c,"cat-"+c.id,c.ic,c.t,c.d,[],g.t,KW[c.id]);
  c.s.forEach(function(s){if(s.c.length!==1)doc("sec",s,c.id+"--"+s.id,s.ic,s.t,c.t,[],c.t);
    s.c.forEach(function(z){doc("cmd",z,z.id,c.ic,z.t,z.d.map(plain),z.x.reduce(function(a,x){return a.concat(x.l)},[]).filter(function(x){return x.trim()&&x.charAt(0)!=="#"}).map(cl),c.t.concat(s.t),(KW[c.id]||"")+" "+(KC[z.id]||""))})})})});
REF.forEach(function(x,i){doc("ref",{id:"ref-"+i},i,x[2],[x[0],x[0]],x[3],[],["Reference","Reference"],x[4]+" link site")});
doc("scale",{id:"impact"},"impact-scale",X.impact,T.scale,T.scaleP,[],["",""],"level nivel risk risco");
var STOP=/^(the|a|an|of|to|for|in|on|and|or|with|from|how|de|do|da|dos|das|o|os|as|um|uma|para|por|com|no|na|em|e|como|ver|tshoot|troubleshoot|troubleshooting|command|comando|fortigate|fortios)$/;
function dist(a,b,mx){
  if(Math.abs(a.length-b.length)>mx)return 9;var p=[],c,pp,i,j;for(j=0;j<=b.length;j++)p[j]=j;
  for(i=1;i<=a.length;i++){c=[i];var lo=i;for(j=1;j<=b.length;j++){c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));if(pp&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])c[j]=Math.min(c[j],pp[j-2]+1);lo=Math.min(lo,c[j])}if(lo>mx)return 9;pp=p;p=c}
  return p[b.length];
}
function find(q){
  q=fold(q).trim().replace(/\s+/g," ");if(!q)return{a:[],b:[]};
  var qs=sq(q),tk=q.split(" "),tk2=tk.filter(function(x){return !STOP.test(x)});if(!tk2.length)tk2=tk;
  var A=[],B=[];
  DOC.forEach(function(d){
    var s=0;
    d.fT.forEach(function(x){if(x===q)s=Math.max(s,1000);else if(x.indexOf(q)===0)s=Math.max(s,860);else if(x.indexOf(q)>0)s=Math.max(s,q.length>2?740:300)});
    d.fC.forEach(function(x,i){var b=x===q?960:x.indexOf(q)===0?800:x.indexOf(q)>0?640:0;if(b)s=Math.max(s,b-Math.min(i,20)*4-Math.max(0,Math.min(x.length-q.length,80)-24)*.8-(d.fC.length>8?60:0))});
    /* short forms too: "di de di" is diagnose debug disable */
    if(!s&&tk.length>1)d.fC.forEach(function(x){var w=x.split(" ");if(w.length>=tk.length&&tk.every(function(k,i){return w[i].indexOf(k)===0}))s=Math.max(s,870-(w.length-tk.length)*30)});
    if(!s&&qs.length>3){d.sT.forEach(function(x){if(x.indexOf(qs)>-1)s=Math.max(s,x.indexOf(qs)?520:590)});d.sC.forEach(function(x,i){var p=x.indexOf(qs);if(p>-1)s=Math.max(s,(p?500:600)-Math.min(i,20)*4-Math.max(0,Math.min(x.length-qs.length,80)-24)*.8-(d.sC.length>8?60:0))})}
    var hit=0,sc=0;
    tk2.forEach(function(k){
      var v=0,ks=sq(k);
      if(d.fT.some(function(x){return x.indexOf(k)>-1}))v=5;else if(d.fC.some(function(x){return x.indexOf(k)>-1}))v=4;else if(d.fX.indexOf(k)>-1)v=3;else if(d.fD.indexOf(k)>-1)v=2;
      if(!v&&ks.length>4&&(d.sT.concat(d.sC)).some(function(x){return x.indexOf(ks)>-1}))v=3;
      if(v){hit++;sc+=v;return}
      if(ks.length>3){var mx=ks.length>6?2:1,f=0;for(var i=0;i<d.w.length&&!f;i++){var w=d.w[i];if(w[0]===ks[0]&&(dist(ks,w,mx)<=mx||(w.length>ks.length&&dist(ks,w.slice(0,ks.length),1)<=1)))f=1.2;else if(w.length>4&&ks.indexOf(w)===0)f=.8}if(f){hit+=.6;sc+=f}}
    });
    if(!s&&hit>=tk2.length)s=330+sc*10/tk2.length;
    if(s){if(d.k==="cat")s+=45;A.push([s,d])}
    else if(hit>=Math.max(.6,tk2.length*.45))B.push([sc/tk2.length*20+hit/tk2.length*100+(d.k==="cat"?6:0),d]);
  });
  var by=function(a,b){return b[0]-a[0]};A.sort(by);B.sort(by);
  return{a:A.slice(0,24).map(function(x){return x[1]}),b:A.length>7?[]:B.slice(0,A.length?5:10).map(function(x){return x[1]}),k:tk2};
}
/* IP in the query: ready-made commands */
var ipRe=/(?:^|[\s"'(,;=])((?:\d{1,3}\.){3}\d{1,3})(\/\d{1,2})?(?::(\d{1,5}))?(?=$|[\s"'),;])/g;
/* understands: <src> [src port] <dst> [port] [tcp|443/tcp|https] [interface], in any reasonable order */
var PORTS={https:[443,"tcp"],http:[80,"tcp"],ssh:[22,"tcp"],rdp:[3389,"tcp"],smb:[445,"tcp"],ldap:[389,"tcp"],ldaps:[636,"tcp"],smtp:[25,"tcp"],ftp:[21,"tcp"],telnet:[23,"tcp"],mysql:[3306,"tcp"],mssql:[1433,"tcp"],dns:[53,"udp"],ntp:[123,"udp"],snmp:[161,"udp"],sip:[5060,"udp"],syslog:[514,"udp"],radius:[1812,"udp"]};
var PNUM={tcp:"6",udp:"17",icmp:"1",gre:"47",esp:"50"},PNAME={6:"tcp",17:"udp",1:"icmp",47:"gre",50:"esp"};
var IFRE=/^(?:port\d+|(?:wan|lan|dmz|vlan|internal|mgmt|ha|x|s|lag|agg|lacp|bond|loopback|lo|npu|ppp|wwan|fortilink|eth|vl|tun|vpn|ipsec|sdwan)[-_.]?\w*\d[\w.\-]*|wan|lan|dmz|mgmt|internal|fortilink|ssl\.\w+)$/i;
var S={src:"source origem",source:"source origem",origem:"source origem",dst:"destination destino",dest:"destination destino",destino:"destination destino",destination:"destination destino"};
var refang=function(q){return q.replace(/(\d)\s*(?:\[\.\]|\(\.\)|\{\.\}|\[dot\]|\(dot\))\s*(?=\d)/gi,"$1.")};
function ipActs(q){
  var ips=[],sport="",port="",proto="",intf="",words=[],nums=[],seen=0,force=false,flip=false;
  q=q.replace(/\bdiag\w*\s+firewall\s+iprope\s+lookup\b/i," iprope ").replace(/\b(vlan)\s+(\d{1,4})\b/i,"$1$2").replace(/(:\d{1,5})\/(tcp|udp)\b/gi,"$1 $2").replace(ipRe,function(_,ip,mask,p){if(!IPV.test(ip))return _;ips.push({ip:ip,mask:mask||"",p:p||""});return " \u0001 "});
  if(!ips.length)return null;
  var two=ips.length>1;
  q.split(/[\s,;"'()]+/).filter(Boolean).forEach(function(k){
    var l=k.toLowerCase(),m;
    if(k==="\u0001"){seen++;force=false;return}
    if(force&&!/^\d+$/.test(k)){intf=k;force=false;return}
    if(/^(interface|intf|iface|via)$/.test(l)){force=true;return}
    if(!seen&&two&&S[l]===S.dst){flip=true;return}
    if(two&&S[l])return;
    if(/^(e|and|to|para|->|=>|→|>|-|port|porta|any)$/.test(l))return;
    if(m=l.match(/^(tcp|udp)[\/:]?(\d{1,5})$/)||l.match(/^(\d{1,5})\/(tcp|udp)$/)){var a=/\d/.test(m[1])?[m[2],m[1]]:[m[1],m[2]];if(+a[1]<65536){proto=a[0];nums.push([a[1],seen]);return}}
    if(/^\d{1,5}$/.test(k)&&+k<65536){nums.push([k,seen]);return}
    if(l in PNUM&&(two||l==="tcp"||l==="udp")){proto=l;return}
    if(PORTS.hasOwnProperty(l)&&(two||l!=="telnet")){port=String(PORTS[l][0]);proto=proto||PORTS[l][1];return}
    if(!intf&&IFRE.test(k)){intf=k;return}
    words.push(k);
  });
  if(force)words.push("interface");
  var A=two?nums.filter(function(n){return n[1]===1}):[],B=nums.filter(function(n){return A.indexOf(n)<0}).map(function(n){return n[0]});
  if(two&&ips[1].p){sport=ips[0].p;port=ips[1].p}else if(two&&ips[0].p)sport=ips[0].p;else if(ips[0].p)port=ips[0].p;
  if(A.length){if(B.length||port)sport=sport||A[0][0];else port=A[0][0]}
  if(!port&&B.length)port=B.shift();
  if(!proto&&B.length&&PNAME[B[0]])proto=PNAME[B.shift()];
  words=words.concat(B);if(+sport===0)sport="";if(+port===0)port="";if(/icmp|gre|esp/.test(proto))port=sport="";
  if(flip)ips=[ips[1],ips[0]].concat(ips.slice(2));
  var a=ips[0].ip,b=two&&ips[1].ip,net=ips[0].mask&&ips[0].mask!=="/32",R=[],P=port?{"dst-port":port}:{},rest=words.join(" ");
  var kwOf=function(r){return fold(r.l.join(" ")+" "+r.kw+" "+actCmd(r)+" "+(CMD[BID[r.id]||r.id]?CMD[BID[r.id]||r.id].cat.t.join(" "):""))};
  var fill=function(){R=[];
  var add=function(id,v,en,pt,kw){
    if(id==="_snf"){if(intf)v.ifc=intf;if(proto)v.proto=proto}
    if(id==="_flw"){if(proto)v.proto=proto;if(sport&&v.saddr)v.sport=sport}
    if(id==="_ipr"){if(intf)v.intf=intf;if(proto)v.proto=PNUM[proto];if(sport&&v.src)v.sport=sport}
    R.push({id:id,v:v,l:[en,pt],kw:kw||""})},mix=function(x){return Object.assign({},x,P)};
  if(net){
    var n1=a+ips[0].mask;
    if(b&&ips[1].mask)add("_snf",{src:n1,dst:b+ips[1].mask,rep:1},"Sniffer between the networks","Captura entre as redes","sniffer");
    else{add("_snf",{src:n1},"Sniffer as source","Captura como origem","sniffer");add("_snf",{dst:n1},"Sniffer as destination","Captura como destino","sniffer")}
    add("bgp-table",{prefix:n1},"Prefix in BGP","Prefixo no BGP","route rota");
    add("which-route-the-firewall-uses-for-an-ip",{ip:a},"Router info","Rota usada","routing");
    add("find-an-ip-anywhere-in-the-config",{ip:a},"Find in the config","Achar na configuração","config objeto object");
  }else if(b){
    add("_snf",Object.assign({src:a,dst:b},port?{port:port}:sport?{port:sport,pd:"src"}:{}),"Sniffer source to destination","Captura, origem para destino","sniffer");
    add("_snf",{src:a,dst:b,port:port||sport,rep:1},"Sniffer both ways","Captura entre os dois","sniffer");
    add("_flw",{saddr:a,daddr:b,dport:port},"Debug flow source to destination","Debug flow, origem para destino","flow");
    add("_ipr",{src:a,dst:b,dport:port},"Iprope lookup source to destination","Iprope lookup, origem para destino","iprope policy politica lookup");
    add("list-filtered-sessions",mix(Object.assign({"src-ip":a,"dst-ip":b},sport?{"src-port":sport}:{})),"Sessions source to destination","Sessões, origem para destino","session sessao");
    add("which-route-the-firewall-uses-for-an-ip",{ip:b},"Router info to destination","Rota até o destino","routing");
    [a,b].forEach(function(p,i){if(pubIp(p)&&(!i||p!==a))add("_url",{ip:p},"Whois "+p,"Whois "+p,"whois who is quem dono owner asn as isp provedor provider geo location localizacao pais country cidade city abuse ipinfo")});
    add("debug-ike-negotiation",{"local-ip":a,"peer-ip":b},"IKE debug local to peer","Debug IKE, local para peer","vpn ipsec");
  }else{
    add("_snf",{host:a,port:port},"Sniffer any direction","Captura, qualquer sentido","sniffer");
    add("_snf",{src:a,port:port},"Sniffer as source","Captura como origem","sniffer");
    add("_snf",{dst:a,port:port},"Sniffer as destination","Captura como destino","sniffer");
    if(pubIp(a))add("_url",{ip:a},"Whois "+a,"Whois "+a,"whois who is quem dono owner asn as isp provedor provider geo location localizacao pais country cidade city abuse ipinfo");
    add("_flw",{saddr:a,dport:port},"Debug flow as source","Debug flow como origem","flow");
    add("_flw",{daddr:a,dport:port},"Debug flow as destination","Debug flow como destino","flow");
    add("_ipr",{src:a},"Iprope lookup as source","Iprope lookup como origem","iprope policy politica lookup");
    add("_ipr",{dst:a,dport:port},"Iprope lookup as destination","Iprope lookup como destino","iprope policy politica lookup");
    add("list-filtered-sessions",mix({"src-ip":a}),"Sessions as source","Sessões como origem","session sessao");
    add("list-filtered-sessions",mix({"dst-ip":a}),"Sessions as destination","Sessões como destino","session sessao");
    add("which-route-the-firewall-uses-for-an-ip",{ip:a},"Router info","Rota usada","routing");
    add("filter-by-ip-or-range",{"ip-or-prefix":a},"ARP entry","MAC e interface (ARP)","arp");
    add("find-an-ip-anywhere-in-the-config",{ip:a},"Find in the config","Achar na configuração","config objeto object");
    add("_png",{dst:a},"Ping","Ping","icmp");
    add("_trc",{dst:a},"Traceroute","Traceroute","");
    if(port)add("telnet-to-test-a-tcp-port",{ip:a,port:port},"Test the TCP port","Testar a porta TCP","telnet");
    add("filter-logs-by-field-before-displaying",{field:"srcip",value:a},"Logs as source","Logs como origem","log");
    add("filter-logs-by-field-before-displaying",{field:"dstip",value:a},"Logs as destination","Logs como destino","log");
    add("debug-ike-negotiation",{"peer-ip":a},"IKE debug with this peer","Debug IKE com este peer","vpn ipsec tunel tunnel");
    add("neighbor-details",{"neighbor-ip":a},"BGP neighbor","Vizinho BGP","bgp");
    add("advertised-routes",{"neighbor-ip":a},"Routes advertised to it (BGP)","Rotas anunciadas a ele (BGP)","bgp");
    add("ztna-endpoint",{"client-ip":a},"ZTNA endpoint","Endpoint ZTNA","ems");
  }
  /* source, destination and interface are all iprope needs, so it goes first */
  if(b&&!net&&intf)R.sort(function(x,y){return(y.id==="_ipr")-(x.id==="_ipr")});
  };
  fill();
  var hit=function(k){return R.some(function(r){var h=kwOf(r);return h.indexOf(fold(k))>-1})};
  /* a leftover name that is no known word: with two IPs it can only be the interface */
  if(!intf&&words.length){var w=words.filter(function(k){return /[a-z]/i.test(k)&&!STOP.test(fold(k))&&!S[fold(k)]&&!hit(k)&&(/[\d_\-.]/.test(k)||two)&&!find(k).a.length})[0];if(w){intf=w;words=words.filter(function(k){return k!==w});rest=words.join(" ");fill()}}
  var ks=fold(rest).split(/\s+/).filter(function(k){return k&&!STOP.test(k)});
  if(ks.length){
    var F=R.filter(function(r){var h=kwOf(r);return ks.every(function(k){if(S[k])return S[k].split(" ").some(function(x){return fold(r.l.join(" ")).indexOf(x)>-1});return h.indexOf(k)>-1||sq(h).indexOf(sq(k))>-1})});
    if(F.length)R=F;
  }
  var lab=ips.slice(0,2).map(function(x,i){var p=i||!two?port:sport;return x.ip+x.mask+(p?":"+p:"")}).join(" → ")+(proto?" "+proto.toUpperCase():"")+(intf?" · "+intf:"");
  return{r:R,ip:lab,rest:rest};
}
/* a MAC, a host name or an interface alone also becomes commands */
function moreActs(q){
  var R=[],add=function(id,v,en,pt){if(BID[id]||CMD[id])R.push({id:id,v:v,l:[en,pt],kw:""})};
  if(/^([0-9a-f]{2}[:-]){5}[0-9a-f]{2}$/i.test(q)){
    var m=q.replace(/-/g,":").toLowerCase();
    add("_snf",{mac:m},"Capture this MAC","Capturar este MAC");add("filter-by-ip-or-range",{"ip-or-prefix":m},"IP of this MAC (ARP)","IP deste MAC (ARP)");q=m;
  }else if(/^(https?:\/\/)?([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}(\/\S*)?$/i.test(q)&&!/^ssl\./i.test(q)){
    q=q.replace(/^https?:\/\//i,"").replace(/\/.*$/,"").toLowerCase();
    add("test-name-resolution",{fqdn:q},"Test name resolution","Testar resolução de nome");add("_png",{dst:q},"Ping","Ping");add("_trc",{dst:q},"Traceroute","Traceroute");add("find-an-fqdn-in-firewall-objects",{domain:q},"Find in FQDN objects","Achar nos objetos FQDN");
  }else if(/\d/.test(q)&&q.length>3&&IFRE.test(q)){
    add("_snf",{ifc:q},"Capture on this interface","Captura nesta interface");add("interfaces-with-mtu-index-and-counters",{interface:q},"MTU and counters","MTU e contadores");
    if(/^(port|wan|x|s|lan|dmz|internal|mgmt|ha)\d+$/i.test(q))add("nic-details",{port:q},"Link, speed and errors","Link, velocidade e erros");
  }
  return R.length?{r:R,ip:q,rest:R[0].v.ifc?q:""}:null;
}
/* private, shared, loopback, documentation and multicast ranges have no owner to look up */
function pubIp(ip){return !priv(ip)&&!/^(0|127|22[4-9]|23\d|24\d|25[0-5])\.|^169\.254\.|^192\.0\.[02]\.|^198\.(1[89]|51\.100)\.|^203\.0\.113\./.test(ip)}
function actFull(r){
  if(r.id==="_url")return "https://ipinfo.io/"+r.v.ip;
  if(r.id==="_txt")return r.v.text;
  if(OB[r.id])return obText(OB[r.id],obFrom(r.v));
  if(r.id==="_snf")return snCmd(snFrom(r.v));if(r.id==="_flw")return flText(flFrom(r.v));
  if(r.id==="_ipr"){var s=ipv;ipv=Object.assign({proto:"6"},r.v);var x=ipText();ipv=s;return x}
  var z=CMD[r.id],v=vals[z.id],e=edits[key(z)];vals[z.id]=r.v;delete edits[key(z)];var o=build(z).text;if(v)vals[z.id]=v;else delete vals[z.id];if(e)edits[key(z)]=e;return o;
}
function actCmd(r){var l=actFull(r).split("\n"),k=Object.keys(r.v).map(function(q){return typeof r.v[q]==="string"?r.v[q]:""}).filter(Boolean);return l.filter(function(x){return k.some(function(q){return x.indexOf(q)>-1})}).join("; ")||l[0]}
function runAct(r){
  if(r.id==="_txt"){said(r.v.text);return}
  if(r.id==="_url"){window.open(actFull(r),"_blank","noopener,noreferrer");return}
  if(OB[r.id]){var o=OB[r.id];o.s=obFrom(r.v);store.set(o.st,o.s);if(view==="cat-ping-traceroute")obRedraw(o);go(o.id);return}
  if(r.id==="_flw"){FL=flFrom(Object.assign({keep:1},r.v));flArm=0;store.set("flow",FL);if(view==="cat-debug-flow")flRedraw();go("flow-builder");return}
  if(r.id==="_snf"){SN=snFrom(Object.assign({keep:1},r.v));store.set("sniffer",SN);if(view==="cat-packet-sniffer")snRedraw();go("sniffer-builder");return}
  if(r.id==="_ipr"){ipv=Object.assign({proto:"6"},ipv.intf?{intf:ipv.intf}:{},r.v);store.set("iprope",ipv);ipRedraw();go("lookup-builder");return}
  var z=CMD[r.id];vals[z.id]=Object.assign({},r.v);store.set("vals",vals);
  var ls=lines(z),names=Object.keys(r.v),ok=names.every(function(n){return ls.some(function(l){return !l.h&&(l.t.indexOf("<"+n+">")>-1||l.t.indexOf("<"+n+"=")>-1)})});
  if(!ok)setLines(z,null);
  var same=location.hash==="#"+z.id;if(view==="cat-"+z.cat.id||same)repaint(z);go(z.id);
}
var Q=$("#q"),box=$(".results"),rows=[],sel=0;
function kbURL(q){return "https://community.fortinet.com/p/search-result?searchString="+encodeURIComponent(q).replace(/%20/g,"+")+"&activeType=articles&from=0&sortby=_score&orderBy=desc&pageNo=1&aggregations=%5B%7B%22type%22%3A%22_type%22%2C%22filter%22%3A%5B%22articles%22%5D%7D%5D&uid=5512175b-3809-11f1-94e2-0242ac120016&resultsPerPage=10&exactPhrase=&withOneOrMore=&withoutTheWords=&pageSize=10&language=en&suCaseCreate=false"}
function mark(s,ks){if(!ks||!ks.length)return esc(s);var f=fold(s);if(f.length!==s.length)return esc(s);var on=[];ks.forEach(function(k){if(k.length<2)return;var i=-1;while((i=f.indexOf(k,i+1))>-1)for(var j=0;j<k.length;j++)on[i+j]=1});var o="",m=false;for(var i=0;i<s.length;i++){if(!!on[i]!==m){o+=m?"</mark>":"<mark>";m=!m}o+=esc(s[i])}return o+(m?"</mark>":"")}
function bestLine(d,ks){if(!d.cm.length)return"";var qs=sq(fold(Q.value));var b=0,bi=0;d.fC.forEach(function(x,i){var s=ks.reduce(function(a,k){return a+(x.indexOf(k)>-1?1:0)},0);if(qs.length>3&&d.sC[i].indexOf(qs)>-1)s+=5;if(s>b){b=s;bi=i}});return d.cm[bi]}
function docRow(d,ks){
  var cm=bestLine(d,ks),i=rows.push({go:function(){d.k==="ref"?refGo(d.u):go(d.u)},z:d.k==="cmd"?d.o:null,d:d,ti:d.ti[0]})-1;
  return '<div class="r" role="option" id="r'+i+'" data-r="'+i+'">'+fi(d.ic)+"<div><b>"+mark(d.ti[0],ks)+'</b><span class="w">'+(d.k==="cmd"?esc(d.ctx[0]):d.k==="sec"?esc(d.de[0]):d.k==="ref"?t("ref"):"")+'</span><span class="c"'+(cm?"":' style="font-family:var(--sans);font-size:13.5px"')+">"+(cm?mark(cm,ks):d.k==="sec"?"":mark(plain(d.de[L]),ks))+'</span></div><div class="rs">'+(d.k==="cmd"?meter(d.o.lv):d.k==="ref"?ui("external-link"):"")+"</div></div>";
}
function draw(){
  var raw=Q.value.trim(),q=refang(raw);if(!q){closeR();return}kbNav=0;
  rows=[];sel=0;var h="",ac=ipActs(q)||moreActs(q),vl=vlActs(q);if(vl.length){if(ac)ac.r=/\d\.\d+\.\d/.test(q)?ac.r.concat(vl):vl.concat(ac.r);else ac={r:vl,ip:vl.map(function(r){return r.v.vlan}).join(", "),rest:q.replace(new RegExp(VLRE.source,"gi")," ").replace(/[\/,;]+/g," ").trim()}}if(q!==raw&&ac)ac.r=realIp((q.match(/(?:\d{1,3}\.){3}\d{1,3}/g)||[]).filter(function(p,i,A){return IPV.test(p)&&raw.indexOf(p)<0&&A.indexOf(p)===i})).concat(ac.r);var txt=ac?ac.rest:q;
  var rowOf=function(r){
    if(r.id==="_url"){var j=rows.push({go:function(){runAct(r)},ti:r.l[0],d:{k:"ref",o:{},de:QD._url}})-1;h+='<div class="r" role="option" id="r'+j+'" data-r="'+j+'">'+fi("f-ip-address-management")+"<div><b>"+r.l[0]+'</b><span class="c" style="font-family:var(--sans);font-size:13px">'+t("whoP")+'</span></div><div class="rs">'+ui("external-link")+"</div></div>";return}
    var i=rows.push({go:function(){runAct(r)},cp:function(){var x=actFull(r),m=(x.match(/<[^<>]+>/g)||[]).map(function(q){return q.slice(1,-1)}).filter(function(q,i,a){return a.indexOf(q)===i});said(x,m.length?t("copied")+". "+t("left")+"<code>"+esc(m.join(", "))+"</code>":null)},full:function(){return actFull(r)},ti:r.l[0]})-1,z=rows[i].z=CMD[BID[r.id]||r.id],c=esc(actCmd(r));var vs=Object.keys(r.v).filter(function(k){return typeof r.v[k]==="string"&&r.v[k].length>1}).map(function(k){return esc(r.v[k]).replace(/[.*+?^${}()|[\]\\]/g,"\\$&")});if(vs.length)c=c.replace(new RegExp("(^|[^\\w.])("+vs.join("|")+")(?![\\w.]|-\\w)","g"),'$1<span class="ip">$2</span>');
      h+='<div class="r" role="option" id="r'+i+'" data-r="'+i+'">'+fi(z.cat.ic)+"<div><b>"+r.l[0]+'</b><span class="c">'+c+'</span></div><div class="rs">'+meter(z.lv)+'<button class="mini" data-cp="'+i+'" tabindex="-1" title="'+t("copy")+'" aria-label="'+t("copy")+'">'+ui("copy")+"</button></div></div>"};
  if(ac){
    h+='<div class="r-h">'+"<span>"+t("use")+esc(ac.ip)+'</span><span class="hk">'+t("hkA")+"</span></div>";
    ac.r.forEach(rowOf);
  }
  if(txt){
    var f=find(txt);
    var hk=ac?"":'<span class="hk">'+t("hkB")+"</span>";if(f.a.length)h+='<div class="r-h"><span>'+t("best")+"</span>"+hk+"</div>"+f.a.map(function(d){return docRow(d,f.k)}).join("");
    if(f.b.length)h+='<div class="r-h"><span>'+t("part")+"</span>"+(f.a.length?"":hk)+"</div>"+f.b.map(function(d){return docRow(d,f.k)}).join("");
  }
  /* always there and always last: looks for the text in the whole configuration */
  h+='<div class="r-h"><span>'+t("whole")+"</span></div>";rowOf({id:"find-text-in-the-whole-config",v:{text:q.replace(/'/g,".")},l:["Find in the whole config","Achar em toda a configuração"],kw:""});
  var u=kbURL(q),ki=rows.push({go:function(){window.open(u,"_blank","noopener")}})-1;
  box.innerHTML='<div class="r-main"><div class="r-list" role="listbox" id="rl">'+h+'</div><a class="kb" data-r="'+ki+'" id="r'+ki+'" href="'+esc(u)+'" target="_blank" rel="noopener">'+fi(X.kb)+"<span>"+t("kb")+"<b>"+esc(q)+"</b></span>"+ui("external-link")+'</a></div><aside class="r-det" hidden></aside>';
  box.hidden=false;Q.setAttribute("aria-expanded","true");pick(0,true);glassKick(0);
}
var det=false,detT=0,detW=0;
function detShow(o){clearTimeout(detT);detT=0;if(o===det)return;det=o;if(!box.hidden||!o)detPaint();glassKick(80)}
function detPaint(){
  if(!det&&!box.classList.contains("det"))return;
  var a=$(".r-det",box),r=rows[sel];if(!a)return;var on=det&&!!r&&!!(r.z||r.d);
  var w=$(".search").getBoundingClientRect(),vw=document.documentElement.clientWidth,ext=Math.min(380,vw-28-w.width),side=ext>=270;
  box.classList.toggle("det",on);box.classList.toggle("low",on&&!side);a.hidden=!on;
  box.style.setProperty("--rw",w.width-2+"px");
  /* grows to both sides, so it stays centred over the search */
  var W=on&&side?w.width+ext:w.width,X=on&&side?between(w.left+w.width/2-W/2,14,vw-14-W)-w.left:0;
  if(box.style.width!==W+"px"||box.style.left!==X+"px"){if(!box.style.width){box.style.width=w.width+"px";box.style.left="0px";void box.offsetWidth}box.style.width=W+"px";box.style.left=X+"px";glassKick(300);clearTimeout(detW);if(!on)detW=setTimeout(function(){if(!det){box.style.width=box.style.left=""}},260)}
  if(on){a.innerHTML=detHTML(r);a.scrollTop=0}
}
/* ---------- short form of a command ----------
   FortiOS accepts any word cut down to what is still unambiguous. Each entry is "path:word=short"; words without an entry stay whole. */
var AB={};("|:diagnose=di execute=exe show=sh config=conf|diagnose:debug=de firewall=fire sniffer=sni hardware=hard netlink=netl endpoint=endp autoupdate=autou traffictest=traf"+
"|diagnose debug:application=app disable=di enable=en reset=res console=cons crashlog=crash config-error-log=config rating=rat|diagnose debug console:timestamp=time|diagnose debug console timestamp:enable=en|diagnose debug timestamp:enable=en"+
"|diagnose debug flow:show=sh trace=tr|diagnose debug flow filter:clear=cl|diagnose debug flow show:console=cons function-name=func iprope=ip|diagnose debug flow show console:enable=en|diagnose debug flow show function-name:enable=en|diagnose debug flow show iprope:enable=en"+
"|diagnose sniffer:packet=pack|diagnose sys:process=proc top-summary=top-s|diagnose sys session:clear=cl filter=fil|diagnose sys session filter:clear=cl|diagnose sys sdwan:health-check=health member=mem|diagnose sys ha:checksum=check reset-uptime=reset-u|diagnose sys ha checksum:cluster=cl recalculate=rec"+
"|diagnose firewall:dynamic=dyn|diagnose firewall iprope:lookup=look|diagnose hardware:deviceinfo=dev sysinfo=sys|diagnose hardware sysinfo:conserve=cons interrupts=int|diagnose netlink:aggregate=agg interface=int"+
"|diagnose vpn:tunnel=tun|diagnose vpn ike:gateway=gate|diagnose vpn ike gateway:clear=cl|diagnose vpn ike log:filter=fil|diagnose vpn ike log filter:clear=cl|diagnose vpn ike log-filter:clear=cl|diagnose vpn ssl:statistics=stat debug-filter=debug-f|diagnose vpn tunnel:dialup-list=dia"+
"|diagnose test:application=app|diagnose wad:debug=deb|diagnose wad debug:enable=en|diagnose wad debug enable:category=cat level=lev|diagnose wad filter:clear=cl|diagnose ip:address=addr|diagnose endpoint:record=rec"+
"|get:system=sys router=rou hardware=hard webfilter=webf|get system:status=stat performance=perf global=glo|get system performance:status=stat|get system session:status=stat|get system ha:status=stat|get system fortiguard-service:status=stat|get hardware:status=stat memory=mem"+
"|get router info:routing-table=rout|get router info routing-table:database=data details=det static=stat|get router info bgp:summary=sum neighbors=nei|get router info ospf:neighbor=nei database=data|get router info ospf database:brief=bri|get vpn ipsec:tunnel=tun|get vpn ipsec tunnel:summary=sum details=det|get vpn ssl:monitor=mon"+
"|execute:router=rou ping-options=ping-o traceroute-options=traceroute-o update-now=update-n|execute log:display=dis filter=fil|execute log filter:category=cat field=fie reset=res|execute ha:manage=man set-priority=set-p|execute vpn:sslvpn=ssl|execute tac:report=rep|execute router:clear=cl"+
"|execute ping-options:adaptive-ping=adap data-size=data df-bit=df interface=interf interval=interv pattern=patt repeat-count=rep reset=res source=sou timeout=time use-sdwan=use validate-reply=val view-settings=view|execute traceroute-options:device=dev queries=que reset=res source=sou use-sdwan=use view-settings=view"+
"|show:firewall=firew webfilter=webf|show firewall:central-snat-map=central|show webfilter:profile=prof urlfilter=url").split("|").slice(1).forEach(function(x){var i=x.indexOf(":"),o=AB[x.slice(0,i)]={};x.slice(i+1).split(" ").forEach(function(p){var q=p.split("=");o[q[0]]=q[1]})});
function abbr(l){
  if(!/^(diagnose|get|execute|show) /.test(l))return l;var path="",off=false;
  return l.split(" ").map(function(w){if(off||/^["|<]/.test(w)){off=true;return w}var o=(AB[path]||{})[w];path=path?path+" "+w:w;return o||w}).join(" ");
}
/* FortiAnalyzer and FortiManager have another command tree */
function abbrOf(z,x){if(!z||/^forti(analyzer|manager)$/.test(z.cat.id))return"";var o=x.split("\n").filter(function(l){return l.trim()&&l[0]!=="#"}),s=o.map(abbr);return s.join()===o.join()?"":s.slice(0,18).join("\n")}
function detHTML(r){
  var z=r.z,H=function(k){return"<h5>"+t(k)+"</h5>"},h="<h4>"+esc(r.ti)+"</h4>";
  if(!z){var c=r.d.o,l=(c.s?c.s.reduce(function(a,q){return a.concat(q.c)},[]):c.c||[]).filter(vis);return h+(r.d.k==="cat"||r.d.k==="scale"||r.d.k==="ref"?H("dDo")+"<p>"+md(r.d.de[L])+"</p>":"")+(l.length?H("dIn")+"<ul>"+l.slice(0,14).map(function(q){return"<li>"+esc(q.t[0])+" "+meter(q.lv)+"</li>"}).join("")+"</ul>":"")}
  var x=r.full?r.full():{"sniffer-builder":function(){return snCmd(SN)},"flow-builder":function(){return flText(FL)},"lookup-builder":ipText}[z.id]?{"sniffer-builder":function(){return snCmd(SN)},"flow-builder":function(){return flText(FL)},"lookup-builder":ipText}[z.id]():obBy(z.id)?obText(obBy(z.id)):build(z).text,ab=abbrOf(z,x),st=[],m=(x.match(/<[^<>]+>/g)||[]).filter(function(q,i,a){return a.indexOf(q)===i}),im=z.i[L].replace(/^(None|Nenhum)\.\s*/,"");
  if(r.full){if(m.length)st.push(t("dFill")+m.map(function(q){return"`"+q.slice(1,-1)+"`"}).join(", ")+".");st.push(t("dEnter"))}else st.push(t("dOpen"));
  if(/sniffer packet/.test(x))st.push(t("dSniff"));else if(/debug enable/.test(x))st.push(t("dRep"),t("dStop"));
  if(z.n)st.push(z.n[L]);
  return h+H("dDo")+"<p>"+md(z.d[L])+"</p>"+H("dHow")+"<ol>"+st.map(function(q){return"<li>"+md(q)+"</li>"}).join("")+"</ol>"+(ab?H("dAb")+'<pre class="ab">'+esc(ab)+'</pre><p class="abh">'+md(t("dAbP"))+"</p>":"")+H("dFx")+meter(z.lv)+"<p>"+md((im&&im!==LV[z.lv].d[L]?im+" ":"")+LV[z.lv].d[L]+" "+LV[z.lv].w[L]+".")+"</p><pre>"+x.split("\n").slice(0,18).map(function(q){return hl(q,true)}).join("\n")+"</pre>";
}
addEventListener("keydown",function(e){
  if(e.key!=="Control"){if(detT){clearTimeout(detT);detT=0}return}
  if(!box.hidden&&!det&&!detT)detT=setTimeout(function(){detShow(true)},130);
});
addEventListener("keyup",function(e){if(e.key==="Control")detShow(false)});
addEventListener("blur",function(){detShow(false)});
function closeR(){box.hidden=true;kbNav=0;where();clearTimeout(detW);box.style.width=box.style.left="";detShow(false);glassKick(0);Q.setAttribute("aria-expanded","false");Q.removeAttribute("aria-activedescendant")}
var kbNav=0;
function where(){var w=$(".wh"),r=kbNav&&!box.hidden&&$(".sel",box);w.hidden=!r;if(r)w.innerHTML="<b>"+(r.classList.contains("kb")?"Fortinet KB":esc(($("b",r)||{}).textContent||""))+"</b><i>"+(sel+1)+"/"+rows.length+"</i>"}
function pick(i,still){sel=i;$$("[data-r]",box).forEach(function(r){var on=+r.dataset.r===i;r.classList.toggle("sel",on);if(on){Q.setAttribute("aria-activedescendant",r.id);if(!still){var l=$(".r-list",box);if(l.contains(r)){var A=r.getBoundingClientRect(),Z=l.getBoundingClientRect();if(A.top<Z.top+8)l.scrollTop-=Z.top+8-A.top;else if(A.bottom>Z.bottom-8)l.scrollTop+=A.bottom-Z.bottom+8}else l.scrollTop=1e6}}});detPaint();where()}
Q.addEventListener("input",draw);
/* small at rest, full size while in use */
var sW=$(".search");
function sBig(o){if(sW.classList.contains("big")===o)return;sW.classList.toggle("big",o);glassPills(360)}
Q.addEventListener("input",function(){sBig(!!Q.value)});
Q.addEventListener("focus",function(){if(Q.value.trim()){sBig(true);draw()}});
Q.addEventListener("blur",function(){setTimeout(function(){if(document.activeElement!==Q&&box.hidden)sBig(false)},60)});
document.addEventListener("focusin",function(){if(document.activeElement!==Q&&box.hidden)sBig(false)});
function greet(){var x=new Date().getHours();Q.placeholder=t(x>=5&&x<12?"hi0":x>=12&&x<18?"hi1":"hi2")}setInterval(function(){if(!document.hidden)greet()},60000);document.addEventListener("visibilitychange",function(){if(!document.hidden)greet()});
Q.addEventListener("keydown",function(e){
  if(e.key==="Escape"){e.stopPropagation();if(box.hidden)Q.blur();closeR();return}
  if(box.hidden)return;
  if(/^Arrow(Up|Down)$/.test(e.key))kbNav=1;
  if(e.key==="ArrowDown"){e.preventDefault();pick((sel+1)%rows.length)}
  else if(e.key==="ArrowUp"){e.preventDefault();pick((sel-1+rows.length)%rows.length)}
  else if(e.key==="Enter"){e.preventDefault();var r=rows[sel];closeR();if(r.cp)r.cp();else{Q.blur();r.go()}}
});
box.addEventListener("mousemove",function(e){var r=e.target.closest("[data-r]");if(r&&+r.dataset.r!==sel)pick(+r.dataset.r,true)});
box.addEventListener("click",function(e){var c=e.target.closest("[data-cp]");if(c){rows[+c.dataset.cp].cp();return}var r=e.target.closest(".r");if(r){closeR();rows[+r.dataset.r].go()}else if(e.target.closest(".kb"))closeR()});
document.addEventListener("mousedown",function(e){if(!e.target.closest(".search")){closeR();if(document.activeElement!==Q)sBig(false)}});
/* Ctrl + wheel while searching scrolls what is under the pointer. Without this the browser zooms the page */
addEventListener("wheel",function(e){
  if(!e.ctrlKey||box.hidden&&!e.target.closest(".search"))return;e.preventDefault();
  var b=e.target.closest(".r-list,.r-det")||(box.contains(e.target)||e.target.closest(".search"))&&$(".r-list",box);if(box.hidden||!b)b=document.scrollingElement;
  var d=e.deltaY*(e.deltaMode===1?33:e.deltaMode===2?b.clientHeight:1),now=performance.now(),w=b._w;
  if(Math.abs(d)<50||matchMedia("(prefers-reduced-motion:reduce)").matches){b._w=null;b.scrollTop+=d;return}
  var y=Math.max(0,Math.min(b.scrollHeight-b.clientHeight,(w&&now-w[1]<260?w[0]:b.scrollTop)+d));b._w=[y,now];b.scrollTo({top:y,behavior:"smooth"});
},{passive:false});
