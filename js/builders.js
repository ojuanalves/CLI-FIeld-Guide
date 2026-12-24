/* forms that build a command: sniffer, debug flow, ping, traceroute */
"use strict";
/* ---------- packet sniffer builder ---------- */
var SX={
 clrd:["Fields cleared","Campos limpos"],
 fil:["Filters","Filtros"], filP:["Turn on only what you need. Lists work: 10.1.1.1, 10.1.1.2","Ative só o que precisar. Aceita lista: 10.1.1.1, 10.1.1.2"], cap:["Capture","Captura"],
 src:["Source","Origem"], dst:["Destination","Destino"], host:["Any side","Qualquer lado"], port:["Port","Porta"], proto:["Protocol","Protocolo"], svc:["Service or port","Serviço ou porta"], svP:["8443, udp 500, DNS","8443, udp 500, DNS"], both:["TCP and UDP","TCP e UDP"], flag:["TCP flag","Flag TCP"], vlan:["VLAN ID","VLAN ID"], mac:["MAC address","Endereço MAC"], raw:["Custom expression","Expressão livre"],
 is:["is","é"], not:["is not","não é"], notT:["Switch between is and is not","Alternar entre é e não é"],
 pAny:["Either","Ambas"], pSrc:["Source","Origem"], pDst:["Dest.","Destino"],
 rep:["Include replies","Incluir a resposta"], ssh:["Ignore SSH (port 22)","Ignorar SSH (porta 22)"],
 ifc:["Interface","Interface"], lvl:["Level","Nível"], cnt:["Packets (0 = no limit)","Pacotes (0 = sem limite)"], ts:["Time","Horário"], t0:["Relative","Relativo"], tl:["Local","Local"], ta:["UTC","UTC"],
 l1:["Packet header","Cabeçalho do pacote"], l2:["Header and IP data","Cabeçalho e dados IP"], l3:["Header and Ethernet data","Cabeçalho e dados Ethernet"], l4:["Header with interface name","Cabeçalho com nome da interface"], l5:["Header, IP data and interface name","Cabeçalho, dados IP e nome da interface"], l6:["Everything, ready to convert for Wireshark","Tudo, pronto para converter no Wireshark"],
 wNone:["No filter: captures all traffic on the interface.","Sem filtro: captura todo o tráfego da interface."],
 wL2:["MAC filter needs a specific interface. It fails with `any`.","Filtro por MAC exige uma interface específica. Com `any` dá erro."],
 wVl:["For VLAN, use the physical port. On the VLAN interface the tag is already gone.","Para VLAN, use a porta física. Na interface VLAN a tag já foi removida."],
 wBad:["Check the fields in red.","Confira os campos em vermelho."],
 wFl:["TCP flags match IPv4 only.","Flags TCP só valem para IPv4."],
 i1:["Light CPU load while running. `Ctrl+C` stops it.","Carga leve de CPU enquanto roda. `Ctrl+C` encerra."],
 i2:["Broad or heavy output: uses more CPU. Narrow the filter or set a packet limit.","Saída ampla ou pesada: usa mais CPU. Restrinja o filtro ou limite os pacotes."],
 sum:["Shows ","Mostra "]
};
var sx=function(k){return SX[k][/^(filP|w[A-Z]\w*|i[12])$/.test(k)?L:0]};
var PRO=[["tcp","TCP"],["udp","UDP"],["icmp","ICMP"],["esp","ESP"],["proto 47","GRE"],["arp","ARP"],["proto 89","OSPF"],["ip6","IPv6"]];
var SVC=[["DNS","udp 53, tcp 53","udp port 53 or tcp port 53"],["HTTPS","tcp 443","tcp port 443"],["HTTP","tcp 80","tcp port 80"],["DHCP","udp 67, udp 68","udp port 67 or udp port 68"],["IPsec","udp 500, udp 4500, esp","udp port 500 or udp port 4500 or esp"],["RADIUS","udp 1812, udp 1813","udp port 1812 or udp port 1813"],["LDAP","tcp 389","tcp port 389"],["LDAPS","tcp 636","tcp port 636"],["Kerberos","88","port 88"],["SMB","tcp 445","tcp port 445"],["RDP","tcp 3389","tcp port 3389"],["SSH","tcp 22","tcp port 22"],["Telnet","tcp 23","tcp port 23"],["SMTP","tcp 25, tcp 587","tcp port 25 or tcp port 587"],["Syslog","514","port 514"],["FortiAnalyzer","514","port 514"],["FortiManager","tcp 541","tcp port 541"],["FSSO","tcp 8000","tcp port 8000"],["EMS","tcp 8013","tcp port 8013"],["CAPWAP","udp 5246, udp 5247","udp port 5246 or udp port 5247"],["SNMP","udp 161, udp 162","udp port 161 or udp port 162"],["NTP","udp 123","udp port 123"],["SIP","5060","port 5060"],["BGP","tcp 179","tcp port 179"],["VXLAN","udp 4789","udp port 4789"],["SQL Server","tcp 1433","tcp port 1433"],["MySQL","tcp 3306","tcp port 3306"],["PostgreSQL","tcp 5432","tcp port 5432"]];
function svTok(x){
  x=x.trim();var l=x.toLowerCase(),m;
  for(var i=0;i<SVC.length;i++)if(SVC[i][0].toLowerCase()===l)return SVC[i][2];
  m=l.match(/^(?:(tcp|udp)\s*[\/: ]?\s*)?(\d+)(?:\s*-\s*(\d+))?(?:\s*[\/ ]\s*(tcp|udp))?$/);
  if(!m||+m[2]>65535||(m[3]&&(+m[3]>65535||+m[3]<+m[2])))return null;
  var p=m[1]||m[4];return (p?p+" ":"")+(m[3]?"portrange "+m[2]+"-"+m[3]:"port "+m[2]);
}
var svL=function(v){return v.split(/[,;]+/).map(function(x){return x.trim()}).filter(Boolean)};
function svExpr(v){return svL(v).map(svTok).filter(Boolean).join(" or ")}
var FLG=[["tcp[13] & 2 != 0","SYN"],["tcp[tcpflags] & tcp-syn != 0 and tcp[tcpflags] & tcp-ack == 0",["SYN only (new session)","Só SYN (sessão nova)"]],["tcp[13] & 4 != 0","RST"],["tcp[tcpflags] & (tcp-syn|tcp-fin) != 0",["SYN or FIN (start and end)","SYN ou FIN (início e fim)"]]];
var SF=["src","dst","host","port","proto","svc","flag","vlan","mac","raw"];
function snNew(){return{f:{},pd:"any",rep:0,ssh:0,ifc:"",lvl:"4",cnt:"",ts:"l"}}
var SN=store.get("sniffer");if(!SN||!SN.f)SN=snNew();
if(SN.f.svc&&/ port /.test(SN.f.svc.v||"")){var o0=SVC.filter(function(s){return s[2]===SN.f.svc.v})[0];if(o0)SN.f.svc.v=o0[0];else delete SN.f.svc}
var LIST=function(v){return v.split(/[\s,;]+/).filter(Boolean)};
var isNet=function(x){var p=x.split("/");return p.length===2&&IPV.test(p[0])&&/^\d+$/.test(p[1])&&+p[1]<33};
var isV6=function(x){return x.indexOf(":")>-1&&/^[0-9a-f:]+(\/\d{1,3})?$/i.test(x)};
function snBad(k,v){
  if(!v)return false;
  if(k==="src"||k==="dst"||k==="host")return LIST(v).some(function(x){return !IPV.test(x)&&!isNet(x)&&!isV6(x)});
  if(k==="port")return LIST(v).some(function(x){return !/^\d+(-\d+)?$/.test(x)||x.split("-").some(function(n){return +n>65535})});
  if(k==="svc")return svL(v).some(function(x){return !svTok(x)});
  if(k==="vlan")return !/^\d+$/.test(v)||+v>4094;
  if(k==="mac")return !/^([0-9a-f]{2}[:-]){5}[0-9a-f]{2}$/i.test(v);
  if(k==="raw")return /"/.test(v);
  if(k==="cnt")return !/^\d+$/.test(v);
  if(k==="ifc")return /\s/.test(v);
  return false;
}
function snOn(s,k){var f=s.f[k];return f&&f.on&&f.v&&f.v.trim()?f:null}
function snExpr(s){
  var P=[],g=function(a){return a.length>1?"("+a.join(" or ")+")":a[0]},n=function(f,x){return f.n?"not "+x:x};
  var paren=function(x){return / (or|and) /.test(x)?"("+x+")":x};
  var ad=function(f,d){return n(f,g(LIST(f.v).map(function(x){return (d?d+" ":"")+(x.indexOf("/")>-1?"net ":"host ")+x})))};
  var pt=function(f,d){return n(f,g(LIST(f.v).map(function(x){return (d?d+" ":"")+(x.indexOf("-")>-1?"portrange ":"port ")+x})))};
  var S=snOn(s,"src"),D=snOn(s,"dst"),H=snOn(s,"host"),O=snOn(s,"port"),x;
  if(x=snOn(s,"vlan"))P.push(n(x,"vlan "+x.v.trim()));
  if(x=snOn(s,"mac"))P.push(n(x,"ether host "+x.v.trim().replace(/-/g,":").toLowerCase()));
  var dirP=O&&s.pd!=="any";
  if(s.rep&&(S||D)){
    if(!dirP&&(!S||!D)){x=S||D;P.push(ad(x,""))}
    else if(!dirP&&!S.n&&!D.n){P.push(ad(S,""));P.push(ad(D,""))}
    else{
      var fw=[],rv=[];if(S){fw.push(ad(S,"src"));rv.push(ad(S,"dst"))}if(D){fw.push(ad(D,"dst"));rv.push(ad(D,"src"))}
      if(dirP){fw.push(pt(O,s.pd));rv.push(pt(O,s.pd==="src"?"dst":"src"))}
      P.push("(("+fw.join(" and ")+") or ("+rv.join(" and ")+"))");
    }
  }else{if(S)P.push(ad(S,"src"));if(D)P.push(ad(D,"dst"))}
  if(H)P.push(ad(H,""));
  if(x=snOn(s,"proto"))P.push(n(x,x.v));
  if(O&&!(dirP&&s.rep&&(S||D)))P.push(pt(O,s.pd==="any"?"":s.pd));
  if((x=snOn(s,"svc"))&&svExpr(x.v)){var sv=svExpr(x.v);P.push(n(x,x.n&&/ or /.test(sv)?"("+sv+")":paren(sv)))}
  ["flag","raw"].forEach(function(k){if(x=snOn(s,k))P.push(n(x,x.n&&/ /.test(x.v.trim())?"("+x.v.trim()+")":paren(x.v.trim())))});
  if(s.ssh)P.push("not port 22");
  if(P.length===1&&/^\(.*\)$/.test(P[0])&&P[0].slice(1,-1).indexOf("(")<0)P[0]=P[0].slice(1,-1);
  return P.join(" and ");
}
function snCmd(s){var e=snExpr(s),c=s.cnt||(s.ts?"0":"");return "diagnose sniffer packet "+(s.ifc.trim()||"any")+" "+(e?'"'+e+'"':"none")+" "+s.lvl+(c?" "+c:"")+(s.ts?" "+s.ts:"")}
function snLv(s){var e=snExpr(s);return !e||((!s.cnt||s.cnt==="0")&&+s.lvl%3!==1&&true)?2:1}
function snWarn(s){
  var w=[],any=!s.ifc.trim()||s.ifc.trim()==="any";
  if(SF.some(function(k){var f=snOn(s,k);return f&&snBad(k,f.v.trim())})||snBad("cnt",s.cnt)||snBad("ifc",s.ifc))w.push("wBad");
  if(!snExpr(s))w.push("wNone");if(snOn(s,"mac")&&any)w.push("wL2");if(snOn(s,"vlan"))w.push("wVl");if(snOn(s,"flag"))w.push("wFl");
  return w;
}
var tx=function(x){return typeof x==="string"?x:x[0]};
function snHTML(z){
  var fld=function(k,ph,opts,extra){
    var f=SN.f[k]||{},inp=opts?'<select data-sf="'+k+'" aria-label="'+sx(k)+'"><option value="">-</option>'+opts.map(function(o){return '<option value="'+esc(o[0])+'"'+(f.v===o[0]?" selected":"")+">"+esc(tx(o[1]))+"</option>"}).join("")+"</select>"
      :'<input data-sf="'+k+'" value="'+esc(f.v||"")+'" placeholder="'+esc(ph)+'" aria-label="'+sx(k)+'" spellcheck="false" autocomplete="off" autocapitalize="off">';
    return '<div class="sf'+(f.on?" on":"")+(k==="raw"?" w2":k==="svc"?" svc":"")+'" data-k="'+k+'"><div class="sf-h"><button class="sw" role="switch" aria-checked="'+!!f.on+'" data-s="on" aria-label="'+sx(k)+'"></button><span>'+sx(k)+'</span>'+ib("sn-"+k)+'<button class="neg'+(f.n?" n":"")+'" data-s="neg" title="'+sx("notT")+'" aria-label="'+sx("notT")+'"><i>'+sx("is")+"</i><i>"+sx("not")+"</i></button></div>"+(extra?'<div class="sf-r">'+inp+extra+"</div>":inp)+(k==="svc"?'<div class="sug" hidden></div>':"")+"</div>";
  };
  var seg=function(k,o){return '<div class="seg sm" data-g="'+k+'">'+o.map(function(x){return '<button data-v="'+x[0]+'" aria-pressed="'+(SN[k]===x[0])+'" class="'+(SN[k]===x[0]?"on":"")+'"'+(x[2]?' title="'+x[2]+'"':"")+">"+x[1]+"</button>"}).join("")+"</div>"};
  var chk=function(k){return '<label class="ck"><button class="sw" role="switch" aria-checked="'+!!SN[k]+'" data-s="'+k+'" aria-label="'+sx(k)+'"></button>'+sx(k)+ib("sn-"+k)+"</label>"};
  return '<article class="cmd wide" id="'+z.id+'"><div class="snf sn"><div class="sn-t"><h3>'+sx("fil")+"</h3><p>"+sx("filP")+'</p></div><div class="sfs">'+
    fld("src","10.10.14.139")+fld("dst","203.0.113.0/24")+fld("host","10.10.14.139")+
    fld("port","443, 8000-8100",null,seg("pd",[["any",sx("pAny")],["src",sx("pSrc")],["dst",sx("pDst")]]))+
    fld("proto","",PRO)+fld("svc",sx("svP"))+fld("flag","",FLG)+fld("vlan","120")+fld("mac","00:09:0f:aa:bb:cc")+fld("raw","net 10.0.0.0/8 and greater 1400")+
    '<div class="cks">'+chk("rep")+chk("ssh")+'</div></div><div class="sn-t"><h3>'+sx("cap")+'</h3></div><div class="sfc"><label class="f">'+sx("ifc")+ib("sn-ifc")+'<input data-so="ifc" value="'+esc(SN.ifc)+'" placeholder="any" spellcheck="false" autocomplete="off"></label><div class="f lvw"><span>'+sx("lvl")+": <b></b>"+ib("sn-lvl")+"</span>"+seg("lvl",[1,2,3,4,5,6].map(function(i){return[String(i),i,sx("l"+i)]}))+'</div><div class="f"><span>'+sx("ts")+ib("sn-ts")+"</span>"+seg("ts",[["",sx("t0")],["l",sx("tl")],["a",sx("ta")]])+'</div><label class="f">'+sx("cnt")+ib("sn-cnt")+'<input data-so="cnt" value="'+esc(SN.cnt)+'" placeholder="0" inputmode="numeric" autocomplete="off"></label></div><div class="sn-o"><div class="sn-i"></div><div class="out"><code></code>'+outBtns("data-s")+"</div></div></div></article>";
}
function snPaint(){
  var r=$(".snf.sn",main);if(!r)return;
  var lv=snLv(SN),w=snWarn(SN);
  $(".out code",r).innerHTML=hl(snCmd(SN),true);
  $(".lvw b",r).textContent=sx("l"+SN.lvl);
  $(".sn-i",r).innerHTML=meter(lv)+"<span>"+md(w.length?w.map(sx).join(" "):sx("i"+lv))+"</span>";$(".sn-i",r).classList.toggle("wn",!!w.length);
  $$("[data-sf]",r).forEach(function(i){i.classList.toggle("bad",i.tagName==="INPUT"&&snBad(i.dataset.sf,i.value.trim()))});
  $$("[data-so]",r).forEach(function(i){i.classList.toggle("bad",snBad(i.dataset.so,i.value.trim()))});
}
function snSave(){store.set("sniffer",SN);snPaint()}
function snRedraw(){var a=$("#sniffer-builder",main);if(a){a.outerHTML=snHTML(CMD["sniffer-builder"]);snPaint()}}
function snEdit(e){
  var i=e.target,k=i.dataset&&i.dataset.sf;
  if(i.dataset&&i.dataset.so){SN[i.dataset.so]=i.value.trim();snSave();return}
  if(!k)return;
  var f=SN.f[k]||(SN.f[k]={}),b=i.closest(".sf");f.v=i.value;f.on=!!i.value.trim();b.classList.toggle("on",f.on);$(".sw",b).setAttribute("aria-checked",f.on);snSave();
}
main.addEventListener("input",snEdit);main.addEventListener("change",function(e){if(e.target.tagName==="SELECT")snEdit(e)});
main.addEventListener("keydown",function(e){if(e.key==="Enter"&&e.target.matches(".sn input")){e.preventDefault();$('[data-s="copy"]',main).click()}});
main.addEventListener("click",function(e){
  var r=e.target.closest(".snf.sn");if(!r)return;
  var g=e.target.closest(".seg button");
  if(g){var q=g.parentNode;SN[q.dataset.g]=g.dataset.v;$$("button",q).forEach(function(b){b.classList.toggle("on",b===g);b.setAttribute("aria-pressed",b===g)});snSave();return}
  var b=e.target.closest("[data-s]");if(!b)return;
  var s=b.dataset.s,fb=b.closest(".sf"),k=fb&&fb.dataset.k,f=k&&(SN.f[k]||(SN.f[k]={}));
  if(s==="on"){f.on=!f.on;fb.classList.toggle("on",f.on);b.setAttribute("aria-checked",f.on);if(f.on&&!f.v)$("[data-sf]",fb).focus();snSave()}
  else if(s==="neg"){f.n=f.n?0:1;b.classList.toggle("n",!!f.n);snSave()}
  else if(s==="rep"||s==="ssh"){SN[s]=SN[s]?0:1;b.setAttribute("aria-checked",!!SN[s]);snSave()}
  else if(s==="reset"){var old=JSON.stringify(SN);SN=snNew();store.set("sniffer",SN);snRedraw();toast(sx("clrd"),t("undo"),function(){SN=JSON.parse(old);store.set("sniffer",SN);snRedraw()})}
  else if(s==="nt")nAdd(CMD["sniffer-builder"].t[0],snCmd(SN));
  else if(s==="copy"){said(snCmd(SN));b.innerHTML=ui("check")+"<span>"+t("copied")+"</span>";setTimeout(function(){b.innerHTML=ui("copy")+"<span>"+t("copy")+"</span>"},1300)}
});
/* suggestions: complete the item being typed, never forced */
var sgI=-1;
function sgDraw(i){
  var bx=$(".sug",i.closest(".sf")),ps=i.value.split(/[,;]/),q=ps[ps.length-1].trim().toLowerCase(),done=ps.slice(0,-1).map(function(x){return x.trim().toLowerCase()}),R=[],m=q.match(/^(\d+(?:-\d+)?)$/);
  if(m)R=[[m[1],sx("both")],["tcp "+m[1],"TCP"],["udp "+m[1],"UDP"]];
  R=R.concat(SVC.filter(function(s){return done.indexOf(s[0].toLowerCase())<0&&s[0].toLowerCase()!==q&&(!q||s[0].toLowerCase().indexOf(q)>-1||s[1].split(/[ ,]+/).some(function(w){return w.indexOf(q)===0})||s[1].indexOf(q)===0)}).map(function(s){return[s[0],s[1]]}));
  sgI=-1;bx.innerHTML=R.map(function(x){return '<button type="button" tabindex="-1" data-v="'+esc(x[0])+'">'+esc(x[0])+"<span>"+esc(x[1])+"</span></button>"}).join("");bx.hidden=!R.length;
}
function sgHide(){var b=$(".sug",main);if(b)b.hidden=true;sgI=-1}
function sgPick(v){var i=$('[data-sf="svc"]',main),ps=i.value.split(/[,;]/);ps[ps.length-1]=v;i.value=ps.map(function(x){return x.trim()}).filter(Boolean).join(", ");i.dispatchEvent(new Event("input",{bubbles:true}));sgHide();i.focus()}
main.addEventListener("focusin",function(e){if(e.target.dataset.sf==="svc"&&!e.target.value)sgDraw(e.target)});
main.addEventListener("input",function(e){if(e.target.dataset.sf==="svc")sgDraw(e.target)});
main.addEventListener("focusout",function(e){if(e.target.dataset.sf==="svc")sgHide()});
main.addEventListener("mousedown",function(e){var b=e.target.closest(".sug button");if(b){e.preventDefault();sgPick(b.dataset.v)}else if(e.target.closest(".sug"))e.preventDefault()});
main.addEventListener("keydown",function(e){
  if(e.target.dataset.sf!=="svc")return;var bx=$(".sug",main),B=$$("button",bx);
  if(e.key==="Escape"&&!bx.hidden){e.stopPropagation();sgHide()}
  else if((e.key==="ArrowDown"||e.key==="ArrowUp")&&B.length){e.preventDefault();if(bx.hidden){bx.hidden=false}sgI=(sgI+(e.key==="ArrowDown"?1:-1)+B.length)%B.length;B.forEach(function(b,i){b.classList.toggle("on",i===sgI)});B[sgI].scrollIntoView({block:"nearest"})}
  else if(e.key==="Enter"&&!bx.hidden&&sgI>-1){e.preventDefault();e.stopImmediatePropagation();sgPick(B[sgI].dataset.v)}
},true);
function snFrom(v){var s=snNew();["src","dst","host","port","mac"].forEach(function(k){if(v[k])s.f[k]={on:true,v:v[k]}});if(v.proto)s.f.proto={on:true,v:v.proto==="gre"?"proto 47":v.proto};if(v.pd)s.pd=v.pd;if(v.rep)s.rep=1;if(v.keep)s.ifc=SN.ifc;if(v.ifc)s.ifc=v.ifc;return s}

/* ---------- debug flow builder ---------- */
var FX={
 vd:["VDOM","VDOM"], proto:["Protocol","Protocolo"], addr:["Any side","Qualquer lado"], saddr:["Source","Origem"], daddr:["Destination","Destino"], port:["Port, any side","Porta, qualquer lado"], sport:["Source port","Porta de origem"], dport:["Destination port","Porta de destino"],
 filP:["Turn on only what you need. Accepts range or network: 10.1.1.1-10.1.1.9, 10.1.1.0/24","Ative só o que precisar. Aceita faixa ou rede: 10.1.1.1-10.1.1.9, 10.1.1.0/24"],
 tr:["Trace","Trace"], cnt:["Packets to trace","Pacotes a rastrear"], fn:["Function names","Nomes das funções"], ip:["Policy check (iprope)","Checagem de política (iprope)"], ts:["Timestamp","Horário"],
 w0:["No filter filled in. This will print all traffic.","Nenhum filtro preenchido. Isso vai imprimir todo o tráfego."],
 w1:["No IP in the filter: every client that matches is printed, which can spike the CPU.","Sem IP no filtro: imprime todos os clientes que baterem e pode estourar a CPU."],
 wb:["Check the fields in red.","Confira os campos em vermelho."],
 wv:["IPv6 filters don't take the VDOM name, so it was left out.","Filtros IPv6 não aceitam o nome da VDOM, então ele ficou de fora."],
 ok:["Uses CPU for every packet printed. Run Stop debug when done.","Consome CPU a cada pacote impresso. Rode o Parar debug ao terminar."]
};
var fx=function(k){return FX[k][/^(filP|w.|ok)$/.test(k)?L:0]};
var FK=["vd","proto","addr","saddr","daddr","port","sport","dport"],PN={icmp:1,tcp:6,udp:17,gre:47,esp:50,ah:51,icmpv6:58,ospf:89,sctp:132};
function flNew(){return{f:{},fn:1,ip:1,ts:1,cnt:""}}
var FL=store.get("flow");if(!FL||!FL.f)FL=flNew();
var ip2n=function(x){return x.split(".").reduce(function(a,b){return a*256+ +b},0)},n2ip=function(n){return[24,16,8,0].map(function(s){return Math.floor(n/Math.pow(2,s))%256}).join(".")};
/* turns what was typed into the CLI value, or null when it is not valid */
function flVal(k,v){
  v=v.trim();var m,a,b;
  if(k==="vd")return /^\S+$/.test(v)?v:null;
  if(k==="proto"){var n=v.toLowerCase();return n in PN?String(PN[n]):/^\d+$/.test(v)&&+v<256?v:null}
  if(/port/.test(k)){m=v.match(/^(\d+)(?:\s*[- ]\s*(\d+))?$/);if(!m||+m[1]>65535||(m[2]&&+m[2]>65535))return null;return m[2]?Math.min(m[1],m[2])+" "+Math.max(m[1],m[2]):m[1]}
  if(IPV.test(v)||isV6(v)&&v.indexOf("/")<0)return v;
  if(isNet(v)){a=v.split("/");var s=Math.pow(2,32-a[1]);b=Math.floor(ip2n(a[0])/s)*s;return s===1?a[0]:n2ip(b)+" "+n2ip(b+s-1)}
  m=v.match(/^([\d.]+)\s*(-|,| )\s*([\d.]+)$/);if(!m||!IPV.test(m[1])||!IPV.test(m[3]))return null;
  if(m[2]===","){return k==="addr"?m[1]+" "+m[3]+" and":null}
  a=ip2n(m[1]);b=ip2n(m[3]);return n2ip(Math.min(a,b))+" "+n2ip(Math.max(a,b));
}
function flOn(s,k){var f=s.f[k];return f&&f.on&&f.v&&f.v.trim()?f:null}
function flV6(s){return["addr","saddr","daddr"].some(function(k){var f=flOn(s,k);return f&&isV6(f.v.trim())})}
function flText(s){
  var six=flV6(s)?"6":"",F="diagnose debug flow filter"+six,o=["diagnose debug disable","diagnose debug flow trace stop",F+" clear"],neg=[];
  FK.forEach(function(k){var f=flOn(s,k),v=f&&flVal(k,f.v);if(!v||(k==="vd"&&six))return;var c=k==="vd"?"vd-name":k;o.push(F+" "+c+" "+v);if(f.n)neg.push(F+" negate "+(k==="vd"?"vd":k))});
  o=o.concat(neg);
  if(s.fn)o.push("diagnose debug flow show function-name enable");if(s.ip)o.push("diagnose debug flow show iprope enable");if(s.ts)o.push("diagnose debug console timestamp enable");
  return o.concat(["diagnose debug flow trace start"+six+" "+(/^\d+$/.test(s.cnt)?s.cnt:"9999"),"diagnose debug enable"]).join("\n");
}
function flState(s){
  var act=FK.filter(function(k){var f=flOn(s,k);return f&&flVal(k,f.v)&&k!=="vd"&&!f.n}),ip=act.some(function(k){return /addr/.test(k)}),bad=FK.some(function(k){var f=flOn(s,k);return f&&!flVal(k,f.v)})||(s.cnt&&!/^\d+$/.test(s.cnt)),w=[];
  if(bad)w.push("wb");if(!act.length)w.push("w0");else if(!ip)w.push("w1");if(flV6(s)&&flOn(s,"vd"))w.push("wv");
  return{lv:ip?2:3,w:w,risk:!act.length};
}
function flHTML(z){
  var fld=function(k,ph){var f=FL.f[k]||{};return '<div class="sf'+(f.on?" on":"")+'" data-k="'+k+'"><div class="sf-h"><button class="sw" role="switch" aria-checked="'+!!f.on+'" data-w="on" aria-label="'+fx(k)+'"></button><span>'+fx(k)+'</span>'+ib("fl-"+k)+'<button class="neg'+(f.n?" n":"")+'" data-w="neg" title="'+sx("notT")+'" aria-label="'+sx("notT")+'"><i>'+sx("is")+"</i><i>"+sx("not")+'</i></button></div><input data-ff="'+k+'"'+(k==="proto"?' list="fl-p"':"")+' value="'+esc(f.v||"")+'" placeholder="'+esc(ph)+'" aria-label="'+fx(k)+'" spellcheck="false" autocomplete="off" autocapitalize="off"></div>'};
  var chk=function(k){return '<label class="ck"><button class="sw" role="switch" aria-checked="'+!!FL[k]+'" data-w="'+k+'" aria-label="'+fx(k)+'"></button>'+fx(k)+ib("fl-"+k)+"</label>"};
  return '<article class="cmd wide" id="'+z.id+'"><div class="snf flw"><datalist id="fl-p">'+Object.keys(PN).map(function(k){return "<option value="+k+">"+PN[k]+"</option>"}).join("")+'</datalist><div class="sn-t"><h3>'+sx("fil")+"</h3><p>"+fx("filP")+'</p></div><div class="sfs">'+
    fld("saddr","10.10.14.139")+fld("daddr","203.0.113.32")+fld("addr","10.10.14.139, 8.8.8.8")+fld("dport","443")+fld("sport","5060")+fld("port","8000-8100")+fld("proto","tcp, udp, 1")+fld("vd","root")+
    '</div><div class="sn-t"><h3>'+fx("tr")+'</h3></div><div class="flo"><label class="f">'+fx("cnt")+ib("fl-cnt")+'<input data-fo="cnt" value="'+esc(FL.cnt)+'" placeholder="9999" inputmode="numeric" autocomplete="off"></label>'+chk("fn")+chk("ip")+chk("ts")+'</div><div class="sn-o"><div class="sn-i"></div><div class="out ml"><code></code><div>'+outBtns("data-w")+"</div></div></div></div></article>";
}
var flArm=0;
function flPaint(){
  var r=$(".flw",main);if(!r)return;var s=flState(FL),i=$(".sn-i",r);
  $(".out code",r).innerHTML=flText(FL).split("\n").map(function(x){return hl(x,true)}).join("\n");
  i.innerHTML=meter(s.lv)+"<span>"+(s.w.length?s.w.map(fx).join(" "):fx("ok"))+(flArm?' <button class="cb pri" data-w="force">'+t("anyway")+"</button>":"")+"</span>";i.classList.toggle("wn",!!s.w.length);
  $$("[data-ff]",r).forEach(function(e){e.classList.toggle("bad",!!e.value.trim()&&!flVal(e.dataset.ff,e.value))});
  var c=$("[data-fo]",r);c.classList.toggle("bad",!!c.value&&!/^\d+$/.test(c.value));
}
function flSave(){flArm=0;store.set("flow",FL);flPaint()}
function flRedraw(){var a=$("#flow-builder",main);if(a){a.outerHTML=flHTML(CMD["flow-builder"]);flPaint()}}
main.addEventListener("input",function(e){
  var i=e.target,k=i.dataset.ff;if(i.dataset.fo){FL.cnt=i.value.trim();flSave();return}if(!k)return;
  var f=FL.f[k]||(FL.f[k]={}),b=i.closest(".sf");f.v=i.value;f.on=!!i.value.trim();b.classList.toggle("on",f.on);$(".sw",b).setAttribute("aria-checked",f.on);flSave();
});
main.addEventListener("keydown",function(e){if(e.key==="Enter"&&e.target.matches(".flw input")){e.preventDefault();$('[data-w="copy"]',main).click()}});
main.addEventListener("click",function(e){
  var b=e.target.closest("[data-w]");if(!b)return;
  var s=b.dataset.w,fb=b.closest(".sf"),k=fb&&fb.dataset.k,f=k&&(FL.f[k]||(FL.f[k]={}));
  if(s==="on"){f.on=!f.on;fb.classList.toggle("on",f.on);b.setAttribute("aria-checked",f.on);if(f.on&&!f.v)$("input",fb).focus();flSave()}
  else if(s==="neg"){f.n=f.n?0:1;b.classList.toggle("n",!!f.n);flSave()}
  else if(s==="fn"||s==="ip"||s==="ts"){FL[s]=FL[s]?0:1;b.setAttribute("aria-checked",!!FL[s]);flSave()}
  else if(s==="reset"){var old=JSON.stringify(FL);FL=flNew();flArm=0;store.set("flow",FL);flRedraw();toast(sx("clrd"),t("undo"),function(){FL=JSON.parse(old);store.set("flow",FL);flRedraw()})}
  else if(s==="nt")nAdd("Debug flow",flText(FL));
  else if(s==="copy"||s==="force"){
    if(s==="copy"&&flState(FL).risk&&!flArm){flArm=1;flPaint();return}
    said(flText(FL));flArm=0;flPaint();var c=$('.flw [data-w="copy"]',main);c.innerHTML=ui("check")+"<span>"+t("copied")+"</span>";setTimeout(function(){c.innerHTML=ui("copy")+"<span>"+t("copy")+"</span>"},1300);
  }
});
function flFrom(v){var s=flNew();["addr","saddr","daddr","sport","dport","proto"].forEach(function(k){if(v[k])s.f[k]={on:true,v:v[k]}});if(v.keep){s.fn=FL.fn;s.ip=FL.ip;s.ts=FL.ts;s.cnt=FL.cnt}return s}

/* ---------- ping and traceroute builders ---------- */
var BID={_snf:"sniffer-builder",_flw:"flow-builder",_ipr:"lookup-builder",_png:"ping-with-options",_trc:"traceroute-2",_txt:"find-an-ip-anywhere-in-the-config"};
var num=function(a,b){return function(v){return /^\d+$/.test(v)&&+v>=a&&+v<=b}},ipOk=function(v){return IPV.test(v)},word=function(v){return /^[\w.\-\/]+$/.test(v)};
/* [option, label, placeholder, check or list] ; tg: switches [option, label, value when on] */
var OB={
 _png:{id:"ping-with-options",st:"ping",cmd:"ping",f:[
   ["source",["Source IP"],"10.10.100.232",ipOk],["interface",["Interface"],"wan1",word],["repeat-count",["Packets"],"5",num(1,2147483647)],["data-size",["Size in bytes"],"56",num(0,65507)],
   ["interval",["Interval, seconds"],"1",num(1,2147483647)],["timeout",["Timeout, seconds"],"2",num(0,2147483647)],["ttl",["TTL"],"64",num(1,255)],["tos",["TOS"],"",["default","lowcost","lowdelay","reliability","throughput"]],["pattern",["Pattern, hex"],"00ffaabb",function(v){return /^([0-9a-f]{2})+$/i.test(v)}],["vrf",["VRF"],"0",num(0,511)]],
   tg:[["df-bit",["Don't fragment"],"yes"],["use-sdwan",["Follow SD-WAN rules"],"yes"],["adaptive-ping",["Adaptive ping"],"enable"],["validate-reply",["Validate reply"],"yes"]]},
 _trc:{id:"traceroute-2",st:"trace",cmd:"traceroute",f:[
   ["source",["Source IP"],"10.10.100.232",ipOk],["device",["Interface"],"wan1",word],["queries",["Queries per hop"],"3",num(1,10)]],tg:[["use-sdwan",["Follow SD-WAN rules"],"yes"]]}
};
var OBT={to:["Target","Destino"],opt:["Options","Opções"],optP:["Turn on only what you need. The rest stays at the FortiGate default.","Ative só o que precisar. O resto fica no padrão do FortiGate."],out:["Output","Saída"],rs:["Reset first"],vw:["Show settings"],
 ok:["Read only. The options stay set until reset or logout.","Só leitura. As opções ficam gravadas até o reset ou logout."],bad:["Check the fields in red.","Confira os campos em vermelho."],v6:["For IPv6 use `execute ping6` or `execute tracert6`.","Para IPv6, use `execute ping6` ou `execute tracert6`."],mtu:["The MTU test needs a size close to the limit: 1472 + 28 = 1500.","O teste de MTU precisa de um tamanho perto do limite: 1472 + 28 = 1500."]};
function obNew(){return{to:"",f:{},g:{},rs:1,vw:0}}
Object.keys(OB).forEach(function(k){var o=OB[k];o.k=k;o.s=store.get(o.st);if(!o.s||!o.s.f)o.s=obNew()});
var obBy=function(id){return OB[Object.keys(OB).filter(function(k){return OB[k].id===id})[0]]};
function obOk(o,q,v){v=v.trim();return !v||(Array.isArray(q[3])?q[3].indexOf(v)>-1:q[3](v))}
function obText(o,s){
  s=s||o.s;var p="execute "+o.cmd+"-options ",L0=[];if(s.rs)L0.push(p+"reset");
  o.f.forEach(function(q){var f=s.f[q[0]];if(f&&f.on&&f.v&&obOk(o,q,f.v))L0.push(p+q[0]+" "+f.v.trim())});
  o.tg.forEach(function(q){if(s.g[q[0]])L0.push(p+q[0]+" "+q[2])});
  if(s.vw)L0.push(p+"view-settings");
  return L0.concat("execute "+o.cmd+" "+(s.to.trim()||"<ip-or-fqdn>")).join("\n");
}
function obHTML(z){
  var o=obBy(z.id),s=o.s,P=o.k==="_png"?"pg-":"tr-",x=function(k){return OBT[k][L]||OBT[k][0]};
  var fld=function(q){var f=s.f[q[0]]||{},inp=Array.isArray(q[3])?'<select data-of="'+q[0]+'" aria-label="'+q[1][0]+'"><option value="">-</option>'+q[3].map(function(v){return "<option"+(f.v===v?" selected":"")+">"+v+"</option>"}).join("")+"</select>":'<input data-of="'+q[0]+'" value="'+esc(f.v||"")+'" placeholder="'+q[2]+'" aria-label="'+q[1][0]+'" spellcheck="false" autocomplete="off" autocapitalize="off">';
    return '<div class="sf'+(f.on?" on":"")+'" data-k="'+q[0]+'"><div class="sf-h"><button class="sw" role="switch" aria-checked="'+!!f.on+'" data-o="on" aria-label="'+q[1][0]+'"></button><span>'+q[1][0]+"</span>"+ib(P+q[0])+"</div>"+inp+"</div>"};
  var chk=function(k,l,on){return '<label class="ck"><button class="sw" role="switch" aria-checked="'+!!on+'" data-o="'+k+'" aria-label="'+esc(l)+'"></button>'+esc(l)+ib(P+k.replace("g:",""))+"</label>"};
  return '<article class="cmd wide" id="'+z.id+'"><div class="snf obx" data-ob="'+o.k+'"><div class="ob-to"><label class="f"><span>'+OBT.to[0]+ib(P+"to")+'</span><input data-ot value="'+esc(s.to)+'" placeholder="8.8.8.8, fortinet.com" spellcheck="false" autocomplete="off" autocapitalize="off"></label></div><div class="sn-t"><h3>'+OBT.opt[0]+"</h3><p>"+x("optP")+'</p></div><div class="sfs">'+o.f.map(fld).join("")+'</div><div class="flo tight">'+o.tg.map(function(q){return chk("g:"+q[0],q[1][0],s.g[q[0]])}).join("")+chk("rs",OBT.rs[0],s.rs)+chk("vw",OBT.vw[0],s.vw)+'</div><div class="sn-o"><div class="sn-i"></div><div class="out ml"><code></code><div>'+outBtns("data-o")+"</div></div></div></div></article>";
}
function outBtns(a){return '<button class="mini" '+a+'="reset" title="'+t("reset")+'" aria-label="'+t("reset")+'">'+ui("rotate-ccw")+'</button><button class="mini" '+a+'="nt" title="'+t("sendN")+'" aria-label="'+t("sendN")+'">'+ui("sticky-note")+'</button><button class="btn on" '+a+'="copy">'+ui("copy")+"<span>"+t("copy")+"</span></button>"}
function obPaint(){
  $$(".obx",main).forEach(function(r){
    var o=OB[r.dataset.ob],s=o.s,bad=false,to=$("[data-ot]",r),v=s.to.trim(),six=isV6(v),w="ok";
    $$("[data-of]",r).forEach(function(i){var q=o.f.filter(function(q){return q[0]===i.dataset.of})[0],b=!obOk(o,q,i.value);i.classList.toggle("bad",b);if(b&&(s.f[q[0]]||{}).on)bad=true});
    var tb=!!v&&!IPV.test(v)&&!/^(?=.*[a-z])[\w.-]+$/i.test(v);to.classList.toggle("bad",tb);
    if(tb||bad)w="bad";if(six)w="v6";else if(w==="ok"&&s.g["df-bit"]&&!((s.f["data-size"]||{}).on))w="mtu";
    $(".out code",r).innerHTML=obText(o).split("\n").map(function(x){return hl(x,true)}).join("\n").replace(/&lt;([^&]+)&gt;/g,'<span style="color:var(--field-tx)">&lt;$1&gt;</span>');
    $(".sn-i",r).innerHTML=meter(0)+"<span>"+md(OBT[w][L])+"</span>";$(".sn-i",r).classList.toggle("wn",w!=="ok");
  });
}
function obRedraw(o){var a=document.getElementById(o.id);if(a&&main.contains(a)){a.outerHTML=obHTML(CMD[o.id]);obPaint()}}
function obFrom(v){var s=obNew();s.to=v.dst||"";if(v.src)s.f.source={on:true,v:v.src};return s}
main.addEventListener("input",obEdit);main.addEventListener("change",function(e){if(e.target.tagName==="SELECT")obEdit(e)});
function obEdit(e){
  var i=e.target,r=i.closest(".obx");if(!r)return;var o=OB[r.dataset.ob],s=o.s;
  if("ot" in i.dataset)s.to=i.value;else if(i.dataset.of){var f=s.f[i.dataset.of]||(s.f[i.dataset.of]={}),b=i.closest(".sf");f.v=i.value;f.on=!!i.value.trim();b.classList.toggle("on",f.on);$(".sw",b).setAttribute("aria-checked",f.on)}else return;
  store.set(o.st,s);obPaint();
}
main.addEventListener("keydown",function(e){var r=e.target.closest(".obx");if(r&&e.key==="Enter"&&e.target.tagName==="INPUT"){e.preventDefault();$('[data-o="copy"]',r).click()}});
main.addEventListener("click",function(e){
  var b=e.target.closest("[data-o]"),r=b&&b.closest(".obx");if(!r)return;
  var o=OB[r.dataset.ob],s=o.s,a=b.dataset.o,fb=b.closest(".sf");
  if(a==="on"){var f=s.f[fb.dataset.k]||(s.f[fb.dataset.k]={});f.on=!f.on;fb.classList.toggle("on",f.on);b.setAttribute("aria-checked",f.on);if(f.on&&!f.v)$("[data-of]",fb).focus()}
  else if(a==="rs"||a==="vw"){s[a]=s[a]?0:1;b.setAttribute("aria-checked",!!s[a])}
  else if(a.slice(0,2)==="g:"){var k=a.slice(2);s.g[k]=s.g[k]?0:1;b.setAttribute("aria-checked",!!s.g[k])}
  else if(a==="reset"){var old=s;o.s=obNew();store.set(o.st,o.s);obRedraw(o);toast(sx("clrd"),t("undo"),function(){o.s=old;store.set(o.st,old);obRedraw(o)});return}
  else if(a==="nt"){nAdd(CMD[o.id].t[0]+(s.to?" "+s.to.trim():""),obText(o));return}
  else if(a==="copy"){said(obText(o),s.to.trim()?null:t("copied")+". "+t("left")+"<code>ip-or-fqdn</code>");btnOk(b);return}
  store.set(o.st,s);obPaint();
});
function btnOk(b){b.innerHTML=ui("check")+"<span>"+t("copied")+"</span>";setTimeout(function(){b.innerHTML=ui("copy")+"<span>"+t("copy")+"</span>"},1300)}
