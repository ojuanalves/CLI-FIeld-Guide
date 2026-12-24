/* the page of the IPsec Orchestrator: the topology, the form and the commands of each side. js/ipsec.js writes the commands */
"use strict";
var VPID="ipsec-tunnel-builder",V=VPN.safe(store.get("ipsec")),VK="",vpU={side:0,tab:0,spoke:1,open:{net:1,auth:1},eye:0,len:48,imp:0};
/* the key lives only in memory: it is never written to the storage of the browser */
var VX={
 types:[["s2s","Site to site",["Two FortiGates, each with a fixed public IP.","Dois FortiGates, cada um com IP público fixo."]],["dial","Dial-up branch",["The branch has a dynamic IP, so it is the one that calls.","A filial tem IP dinâmico, então é ela que chama."]],["hub","Hub and spoke",["ADVPN: branches meet at the hub and talk straight to each other.","ADVPN: as filiais se encontram no hub e falam direto entre si."]],["client","Remote access",["People who connect with FortiClient.","Pessoas que se conectam com o FortiClient."]]],
 sides:{s2s:["Side A","Side B"],dial:["Main site","Branch"],client:["FortiGate","FortiClient"]},
 f:{os:"FortiOS",name:"Tunnel name",wan:"Interface",ip:"Public IP",nets:"Local networks",lan:"LAN interface",lid:"Local ID",cert:"Certificate",ca:"CA of the peer",psk:"Pre-shared key",nid:"Network ID",c1:"First client IP",c2:"Last client IP",dns:"DNS server",grp:"User group",tnet:"Tunnel network",asn:"BGP AS",life:"Key lifetime",life2:"Phase 2 key lifetime",dr:"DPD retry count",di:"DPD retry interval",port:"TCP port"},
 ready:["Everything matches. Copy each side.","Tudo se encaixa. Copie cada lado."],ready1:["Ready to copy.","Pronto para copiar."],
 todo:["To fill in","Falta preencher"],wrong:["Check","Confira"],
 left:["There are empty fields. Pasted like this, the FortiGate applies only part of it.","Há campos vazios. Colado assim, o FortiGate aplica só uma parte."],
 lv:["Creates interfaces, routes and policies. Open a change request.","Cria interfaces, rotas e políticas. Abra uma GMUD."],
 dyn:["Dynamic, it calls the other side","Dinâmico, chama o outro lado"],
 pskP:["Type or generate","Digite ou gere"],pskN:["Stays in this tab only. Not saved, and left out of the notes.","Fica só nesta aba. Não é salva e não vai para as notas."],bits:["bits of strength","bits de força"],
 imP:["Paste the output of `show vpn ipsec phase1-interface` and `phase2-interface`, or a `show full-configuration` filtered by the tunnel name. It fills in the form, and the other side comes out matching.","Cole a saída de `show vpn ipsec phase1-interface` e `phase2-interface`, ou um `show full-configuration` filtrado pelo nome do túnel. O formulário é preenchido e o outro lado já sai compatível."],
 im0:["No phase 1 was found in this text.","Nenhuma fase 1 foi encontrada neste texto."],imE:["Tunnel imported. The key is encrypted in the config, so type it or generate a new one for both sides.","Túnel importado. A chave está criptografada na configuração, então digite ou gere uma nova para os dois lados."],im1:["Tunnel imported.","Túnel importado."],
 n:{
  over:["The networks overlap ({v}). Each side would answer for its own copy. Change one, or translate it with NAT.","As redes se sobrepõem ({v}). Cada lado responderia pela própria cópia. Troque uma, ou traduza com NAT."],
  sameip:["Both sides have the same public IP ({v}).","Os dois lados têm o mesmo IP público ({v})."],
  zero:["A side with 0.0.0.0/0 would pull all traffic into the tunnel. Write its real networks.","Um lado com 0.0.0.0/0 puxaria todo o tráfego para o túnel. Escreva as redes reais dele."],
  qm:["The key has a `?`. The console opens the help there and the key gets cut. Remove it.","A chave tem um `?`. O console abre a ajuda nesse ponto e a chave é cortada. Tire esse caractere."],
  ike1:["IKEv1 is only for a peer that has nothing newer.","IKEv1 é só para um peer que não tem nada mais novo."],
  ike1a:["IKEv1 with a dynamic branch needs aggressive mode, which exposes a hash of the key. Use a long random key, or IKEv2.","IKEv1 com filial dinâmica exige o modo agressivo, que expõe um hash da chave. Use uma chave longa e aleatória, ou IKEv2."],
  weak:["There is a weak algorithm (3DES, MD5, SHA1 or a DH group below 14). Keep it only for an old peer.","Há algoritmo fraco (3DES, MD5, SHA1 ou grupo DH abaixo de 14). Mantenha só para um peer antigo."],
  short:["Short key. Generate one with 32 characters or more.","Chave curta. Gere uma com 32 caracteres ou mais."],
  p443:["TCP 443 takes the place of the HTTPS administration and of the SSL VPN on that interface.","A TCP 443 ocupa o lugar da administração HTTPS e da SSL VPN nessa interface."],
  t74:["TCP transport starts at 7.4.2. There, Auto is called `udp-fallback-tcp`.","O transporte TCP começa na 7.4.2. Lá, o Auto se chama `udp-fallback-tcp`."],
  t80:["In 8.0, TCP is a service turned on for the whole VDOM, and a dial-up tunnel has no transport option.","Na 8.0, o TCP é um serviço ligado para a VDOM inteira, e o túnel dial-up não tem a opção de transporte."],
  tvd:["The TCP port is one for the whole VDOM: it changes for the other tunnels too. It is written on both sides because the default went from 4500 to 443 in 7.6.1.","A porta TCP é uma só para a VDOM inteira: muda também para os outros túneis. Ela é escrita nos dois lados porque o padrão passou de 4500 para 443 na 7.6.1."],
  pqc:["ML-KEM starts at 7.6.1. It is a number in 7.6 and a name in 8.0, and each side already gets the right one.","O ML-KEM começa na 7.6.1. É um número na 7.6 e um nome na 8.0, e cada lado já recebe o certo."],
  vis:["8.0 hides older algorithms. The commands turn on `ike-proposal-visibility all` first, for the whole VDOM.","A 8.0 esconde algoritmos mais antigos. Os comandos ligam antes o `ike-proposal-visibility all`, para a VDOM inteira."],
  ask:["8.0 asks for a `y` when it reads `set ike-version 1`. Paste that part by hand.","A 8.0 pede um `y` ao ler `set ike-version 1`. Cole essa parte à mão."],
  npu:["ChaCha20 is not accelerated by the NPU. AES-GCM is faster on hardware models.","O ChaCha20 não é acelerado pela NPU. O AES-GCM é mais rápido nos modelos físicos."],
  fec:["FEC spends bandwidth to recover lost packets. It is also turned on in the outgoing policy, as it must be since 7.0.2.","O FEC gasta banda para recuperar pacotes perdidos. Ele também é ligado na política de saída, como é preciso desde a 7.0.2."],
  bgp:["If BGP already runs on a unit, `set as` must be the AS it uses today. Check before pasting.","Se o BGP já roda em uma unidade, o `set as` precisa ser o AS que ela usa hoje. Confira antes de colar."],
  ids:["Give the branch a local ID. With more than one dial-up tunnel on the interface, it is how the main site tells them apart.","Dê um local ID à filial. Com mais de um túnel dial-up na interface, é assim que o site principal os diferencia."],
  noroute:["No route is created. Without BGP or SD-WAN the traffic will not enter the tunnel.","Nenhuma rota é criada. Sem BGP ou SD-WAN o tráfego não entra no túnel."],
  order:["The policies go to the end of the list. If a deny above them matches first, move them up.","As políticas vão para o fim da lista. Se uma negação acima casar antes, suba-as."]}
};
var vx=function(k){return VX[k][L]};
function vpSide(i){return V.t==="hub"?i?"Spoke "+i:"Hub":VX.sides[V.t][i]}
/* sides that get a column in the form */
function vpCols(){return V.t==="client"?[0]:V.t==="hub"?[0,Math.min(vpU.spoke,V.s.length-1)]:[0,1]}
function vpOuts(){return V.t==="client"?[0,1]:V.t==="hub"?V.s.map(function(_,i){return i}):V.two?[0,1]:[0]}
function vpText(i){var r=VPN.make(V,VK);if(V.t==="client"&&i)return r.client.map(function(x){return x[0]+": "+x[1]}).join("\n");return r.sides[i]?VPN.text(r.sides[i]):""}

/* ---------- the form ---------- */
function vpHTML(z){return '<article class="cmd wide" id="'+z.id+'"><div class="vp"></div></article>'}
var vpSeg=function(k,o,dis){return '<div class="seg sm" role="group" data-vg="'+k+'">'+o.map(function(x){var on=String(V[k])===x[0],d=dis&&dis(x[0]);return '<button data-v="'+x[0]+'" aria-pressed="'+on+'" class="'+(on?"on":"")+'"'+(d?' disabled title="'+esc(d)+'"':"")+">"+x[1]+"</button>"}).join("")+"</div>"};
var vpSw=function(k,lb,tip,dis){return '<label class="ck'+(dis?" dis":"")+'"'+(dis?' title="'+esc(dis)+'"':"")+'><button class="sw" role="switch" aria-checked="'+!!V[k]+'" data-vt="'+k+'" aria-label="'+esc(lb)+'"'+(dis?" disabled":"")+'></button>'+lb+(tip?ib("vp-"+tip):"")+"</label>"};
var vpIn=function(k,ph,i,x){var s=i!==undefined;return '<input '+(s?'data-vs="'+k+'" data-i="'+i+'"':'data-v="'+k+'"')+' value="'+esc(s?V.s[i][k]:V[k])+'" placeholder="'+esc(ph)+'" aria-label="'+esc((s?vpSide(i)+": ":"")+(VX.f[k]||k))+'" spellcheck="false" autocomplete="off" autocapitalize="off"'+(x||"")+">"};
function vpRow(lb,tip,h,c){return '<div class="vr'+(c?" "+c:"")+'"><div class="vl">'+lb+(tip?ib("vp-"+tip):"")+'</div><div class="vc">'+h+"</div></div>"}
/* one cell for each side, with the name of the side for narrow screens */
function vpTwo(k,tip,ph,cell){return vpRow(VX.f[k],tip,vpCols().map(function(i,n){return '<div class="vs" data-n="'+esc(vpSide(i))+'">'+(cell?cell(i,n):vpIn(k,ph[n]||ph[0],i))+"</div>"}).join(""),"two"+(k==="nets"?" lng":""))}
function vpSec(id,t,sum,h){var o=!!vpU.open[id];return '<section class="vsec'+(o?" open":"")+'" data-sec="'+id+'"><button class="vsh" data-va="sec" aria-expanded="'+o+'">'+ui("chevron-down")+"<b>"+t+"</b><span>"+sum+'</span></button><div class="vsb"><div>'+h+"</div></div></section>"}
function vpProp(k,T){
  return '<div class="vps">'+V[k].map(function(p,n){return '<div class="vpp"><select data-vp="'+k+'" data-n="'+n+'" data-w="0" aria-label="Encryption">'+Object.keys(T).filter(function(c){return k==="p2"||V.ike==="2"||!VPN.aead(c)}).map(function(c){return "<option value="+c+(c===p[0]?" selected":"")+">"+c.toUpperCase()+"</option>"}).join("")+"</select>"+(T[p[0]][0]?'<select data-vp="'+k+'" data-n="'+n+'" data-w="1" aria-label="Authentication">'+T[p[0]].map(function(a){return "<option value="+a+(a===p[1]?" selected":"")+">"+a.toUpperCase()+"</option>"}).join("")+"</select>":"")+(V[k].length>1?'<button class="mini" data-va="pdel" data-k="'+k+'" data-n="'+n+'" title="Remove" aria-label="Remove">'+ui("x")+"</button>":"")+"</div>"}).join("")+(V[k].length<4?'<button class="cb" data-va="padd" data-k="'+k+'">'+ui("plus")+"Add</button>":"")+"</div>";
}
function vpDH(k){return '<div class="vdh">'+VPN.DH.map(function(d){return '<label class="si dh'+(+d<14?" old":"")+'"><input type="checkbox" data-vd="'+k+'" value="'+d+'"'+(V[k].indexOf(d)>-1?" checked":"")+' aria-label="DH '+d+'">'+GCK+"<b>"+d+"</b></label>"}).join("")+"</div>"}
function vpForm(){
  var C=VPN.can(V),hub=V.t==="hub",cl=V.t==="client",s2=V.t==="s2s",solo=C.two&&!V.two,no=["Not in the version chosen for one of the sides","Não existe na versão escolhida para um dos lados"][L],v2=["Needs IKEv2","Exige IKEv2"][L];
  var dash='<span class="vn">-</span>',off=function(i){return solo&&i===1};
  var head='<div class="vr two vhd"><div class="vl"></div><div class="vc">'+vpCols().map(function(i,n){
    return '<div class="vs"><b class="vsn n'+n+'">'+vpSide(i)+"</b>"+
      (hub&&n?'<span class="vsp">'+V.s.slice(1).map(function(_,k){return '<button data-va="spoke" data-n="'+(k+1)+'" class="'+(k+1===i?"on":"")+'" aria-label="Spoke '+(k+1)+'">'+(k+1)+"</button>"}).join("")+(V.s.length<9?'<button data-va="sadd" title="Add a spoke" aria-label="Add a spoke">'+ui("plus")+"</button>":"")+(V.s.length>2?'<button data-va="sdel" title="Remove this spoke" aria-label="Remove this spoke">'+ui("trash-2")+"</button>":"")+"</span>":
       C.two&&n?'<button class="cb'+(solo?" pri":"")+'" data-va="two">'+(solo?ui("plus")+"Configure this side too":ui("x")+"Only "+(s2?"side A":"the main site"))+"</button>":"")+"</div>"}).join("")+"</div></div>";
  var net=head+
    vpTwo("os","os",[],function(i){return off(i)?dash:'<div class="seg sm vos" role="group" data-vo="'+i+'">'+VPN.OS.map(function(o){return '<button data-v="'+o+'" aria-pressed="'+(V.s[i].os===o)+'" class="'+(V.s[i].os===o?"on":"")+'">'+o+"</button>"}).join("")+"</div>"})+
    vpTwo("name","name",hub?["ADVPN","HUB1"]:cl?["VPN_USERS"]:["VPN_BRANCH","VPN_HQ"],function(i,n){return off(i)?dash:vpIn("name",hub?n?"HUB1":"ADVPN":cl?"VPN_USERS":n?"VPN_HQ":"VPN_BRANCH",i,' maxlength="15"')})+
    vpTwo("wan","wan",["wan1"],function(i){return off(i)?dash:vpIn("wan","wan1",i)})+
    vpTwo("ip","ip",[],function(i,n){return n&&!s2?'<span class="vn">'+vx("dyn")+"</span>":vpIn("ip",n?"198.51.100.2":"203.0.113.2",i)})+
    vpTwo("nets","nets",["10.1.0.0/24","10.2.0.0/24"])+
    (V.pol?vpTwo("lan","lan",["internal"],function(i){return off(i)?dash:vpIn("lan","internal",i)}):"")+
    (cl?vpRow("Client addresses","range",'<div class="vi">'+vpIn("c1","10.212.134.200")+'<span class="vn">to</span>'+vpIn("c2","10.212.134.210")+"</div>")+vpRow(VX.f.grp,"grp",vpIn("grp","VPN_Users"))+vpRow(VX.f.dns,"dns",vpIn("dns","optional"))+vpRow("Split tunnel","split",vpSw("split","Only the local networks go through the VPN")):"")+
    (hub?vpRow(VX.f.tnet,"tnet",vpIn("tnet","10.255.0.0/24"))+vpRow(VX.f.asn,"asn",vpIn("asn","65000",undefined,' inputmode="numeric"')):"");
  var adv=vpRow("NAT traversal","natt",vpSeg("natt",[["enable","Enable"],["disable","Disable"],["forced","Forced"]]))+
    vpRow("Dead peer detection","dpd",vpSeg("dpd",[["on-idle","On idle"],["on-demand","On demand"],["disable","Off"]])+(V.dpd==="disable"?"":'<div class="vi nar">'+vpIn("dr","3",undefined,' inputmode="numeric"')+'<span class="vn">tries, every</span>'+vpIn("di","20",undefined,' inputmode="numeric"')+'<span class="vn">s</span></div>'))+
    vpRow("Transport","tr",vpSeg("tr",[["udp","UDP"],["auto","Auto"],["tcp","TCP"]],function(o){return o==="auto"&&!C.auto||o==="tcp"&&!C.tcp?hub?["ADVPN runs only over UDP","ADVPN só roda sobre UDP"][L]:V.ike==="1"?v2:no:""})+(V.tr==="udp"?"":'<div class="vi nar"><span class="vn">port</span>'+vpIn("port","4500",undefined,' inputmode="numeric"')+"</div>"+vpSw("fesp","Fortinet encapsulation","fesp")))+
    (C.fec?vpRow("Forward error correction","fec",'<div class="vi">'+vpSw("fe",(hub?"Hub to spokes":"From A to B"))+vpSw("fi",(hub?"Spokes to hub":"From B to A"))+"</div>"):"")+
    (s2?vpRow("IP on the tunnel","tun",vpSw("tun",V.tun?"On":"Off")+(V.tun?vpIn("tnet","10.255.0.0/30"):"")):"");
  var au=(cl?"":vpRow("Method","auth",vpSeg("auth",[["psk","Pre-shared key"],["cert","Signature"]])))+
    (V.auth==="cert"&&!cl?vpTwo("cert","cert",["FGT_A_cert","FGT_B_cert"],function(i,n){return off(i)?dash:vpIn("cert",n?"FGT_B_cert":"FGT_A_cert",i)})+vpRow(VX.f.ca,"ca",vpIn("ca","CA_Cert_1")):
      vpRow(VX.f.psk,"psk",'<div class="vk"><div class="vkf"><input data-vk class="'+(vpU.eye?"":"hid")+'" value="'+esc(VK)+'" placeholder="'+vx("pskP")+'" aria-label="'+VX.f.psk+'" spellcheck="false" autocomplete="off" autocapitalize="off" data-1p-ignore data-lpignore="true"><button class="mini" data-va="eye" aria-pressed="'+!!vpU.eye+'" title="'+(vpU.eye?"Hide":"Show")+'" aria-label="'+(vpU.eye?"Hide":"Show")+'">'+ui(vpU.eye?"eye-off":"eye")+'</button><button class="mini" data-va="kcopy" title="'+t("copy")+'" aria-label="'+t("copy")+'">'+ui("copy")+'</button></div><button class="btn on" data-va="gen">'+ui("key-round")+'Generate</button><div class="seg sm" role="group" aria-label="Length">'+[32,48,64].map(function(k){return '<button data-va="len" data-n="'+k+'" class="'+(vpU.len===k?"on":"")+'" aria-pressed="'+(vpU.len===k)+'">'+k+"</button>"}).join("")+'</div></div><p class="vh"></p>'))+
    vpRow("IKE","ike",vpSeg("ike",[["1","Version 1"],["2","Version 2"]],function(o){return o==="1"&&!C.v1?v2:""}))+
    (cl?"":vpTwo("lid","lid",["optional"]))+
    vpRow("Network overlay","nov",vpSw("nov",V.nov?"On":"Off","",C.nid?"":v2)+(V.nov?vpIn("nid","1 to 255",undefined,' inputmode="numeric"'):""));
  var p1=vpRow("Encryption, authentication","prop",vpProp("p1",VPN.P1))+vpRow("Diffie-Hellman groups","dh",vpDH("dh"))+
    (cl?"":vpRow("Post-quantum ML-KEM","pqc",vpSeg("pqc",[["","Off"],["512","512"],["768","768"],["1024","1024"]],function(o){return o&&!C.pqc?V.ike==="1"?v2:no:""})))+vpRow(VX.f.life,"life",'<div class="vi nar">'+vpIn("life","86400",undefined,' inputmode="numeric"')+'<span class="vn">s</span></div>');
  var p2=(s2?vpRow("Selectors","sel",vpSeg("sel",[["pair","One per pair of networks"],["any","0.0.0.0/0 to 0.0.0.0/0"]])):"")+vpRow("Encryption, authentication","prop",vpProp("p2",VPN.P2))+
    vpRow("Perfect forward secrecy","pfs",vpSw("pfs",V.pfs?"On":"Off")+(V.pfs?vpSw("same","Same DH groups as phase 1"):""))+(V.pfs&&!V.same?vpRow("Phase 2 DH groups","dh",vpDH("dh2")):"")+
    vpRow(VX.f.life,"life2",'<div class="vi nar">'+vpIn("life2","43200",undefined,' inputmode="numeric"')+'<span class="vn">s</span></div>')+vpRow("Options","",'<div class="vi">'+vpSw("auto","Auto-negotiate","auto")+vpSw("replay","Replay detection","replay")+"</div>");
  var rt=vpRow("Create","",'<div class="vi">'+(C.route?vpSw("route","Static routes","route"):"")+vpSw("pol","Firewall policies","pol")+vpSw("mss","Limit TCP MSS to 1350","mss")+"</div>");
  return vpSec("net","Network",'',net)+vpSec("adv","Advanced network",[V.natt==="enable"?"NAT-T":V.natt==="forced"?"NAT-T forced":"No NAT-T",V.dpd==="disable"?"No DPD":"DPD "+V.dpd.replace("-"," "),{udp:"UDP",auto:"UDP with TCP fallback",tcp:"TCP"}[V.tr]].concat(V.fe||V.fi?["FEC"]:[]).join(", "),adv)+
    vpSec("auth","Authentication","IKEv"+V.ike+", "+(V.auth==="cert"&&!cl?"signature":"pre-shared key")+(V.nov?", network ID "+esc(V.nid):""),au)+vpSec("p1","Phase 1 proposal",VPN.prop(V.p1).toUpperCase().replace(/ /g,", ")+", DH "+V.dh.join(" ")+(V.pqc?", ML-KEM-"+V.pqc:""),p1)+
    vpSec("p2","Phase 2 selectors",VPN.prop(V.p2).toUpperCase().replace(/ /g,", ")+(V.pfs?", PFS":""),p2)+vpSec("rt","Routes and policies",[hub?"BGP AS "+esc(V.asn):C.route&&V.route?"Static routes":"",V.pol?"Policies":"",V.mss?"MSS 1350":""].filter(Boolean).join(", ")||"Nothing",rt);
}

/* ---------- the topology ----------
   The pipe is phase 1 and the lanes inside it are phase 2. It closes as the form is filled in, and traffic starts when both sides match */
var vpM={k:"",gap:44};
function vpMap(){
  var n=V.t==="hub"?V.s.length-1:1,c=$(".vp-m",main).clientWidth<660,W=c?380:1000,cl=V.t==="client",big=n>3,sp=big?54:c?98:112,one=n===1,H=one?c?170:166:n*sp+(big?56:c?62:52),my=one?c?72:92:H/2+(big?6:c?-6:-8),ax=c?58:262,bx=big?c?W-142:738:c?W-64:738,la=74,lb=926;
  var Y=function(k){return one?my-6:my-6+(k-(n-1)/2)*sp};
  var node=function(x,y,ic,i,lan){var sm=big&&i>0;return '<g class="vm-n'+(lan?" lan":"")+(sm?" sm":"")+'" data-vj="'+i+(lan?":nets":"")+'" tabindex="0" role="button" transform="translate('+x+" "+y+')"><g'+(sm?' transform="scale(.62)"':"")+'><rect class="vm-b" x="-31" y="-31" width="62" height="62" rx="19"/><use href="#f-'+ic+'" x="-19" y="-19" width="38" height="38"/></g><text class="t1"'+(sm?' x="29" y="-2"':' y="49"')+'></text><text class="t2"'+(sm?' x="29" y="13"':' y="64"')+'></text>'+(lan?'<text class="t2" y="77"></text>':"")+"</g>"};
  var h='<svg viewBox="0 0 '+W+" "+H+'" role="img" aria-label="Topology"><defs><linearGradient id="vmg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".25" stop-color="#fff" stop-opacity=".08"/><stop offset=".8" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".22"/></linearGradient></defs>';
  if(!c)h+='<path class="vm-l" d="M'+(la+34)+" "+(my-6)+"H"+(ax-34)+'"/>';
  for(var k=0;k<n;k++){
    var y=Y(k),x1=ax+22,x2=bx-22,ay=my-6,m=(x1+x2)/2,d="M"+x1+" "+ay+(n===1?"L"+x2+" "+(y+.01):"C"+m+" "+ay+" "+m+" "+y+" "+x2+" "+y),w=n===1?34:n<4?22:15;
    if(!c&&!cl&&!big)h+='<path class="vm-l" d="M'+(bx+34)+" "+y+"H"+(lb-34)+'"/>';
    h+='<g class="vm-t" data-k="'+(k+1)+'" data-vj="tube" style="--w:'+w+'px"><path class="gl0" d="'+d+'"/><path class="bd" pathLength="100" d="'+d+'"/><path class="in" pathLength="100" d="'+d+'"/>'+(n===1?'<rect class="sh" x="'+x1+'" y="'+(ay-w/2)+'" width="'+(x2-x1)+'" height="'+w+'" fill="url(#vmg)"/>':"")+'<path class="lane" d="'+d+'"/>'+[0,1,2,3].map(function(q){return '<circle class="pk2'+(q%2?" bk":"")+'" r="'+(n===1?4.5:3)+'" style="offset-path:path(\''+d+"');animation-delay:"+-q*.85+'s"/>'}).join("")+"</g>";
    h+=node(bx,y,cl?"forticlient-ems":"fortigate",k+1);if(!c&&!cl&&!big)h+=node(lb,y,"switching",k+1,1);
  }
  h+=node(ax,my-6,"fortigate",0);if(!c)h+=node(la,my-6,"switching",0,1);
  h+='<text class="vm-p1" x="'+(ax+bx)/2+'" y="'+(one&&!c?my-36:c?15:20)+'"></text><text class="vm-p2" x="'+(ax+bx)/2+'" y="'+(one&&!c?my+34:H-(c?8:12))+'"></text></svg>';
  $(".vp-m",main).innerHTML=h;
}
function vpMapPaint(r){
  var el=$(".vp-m",main),n=V.t==="hub"?V.s.length-1:1,key=[V.t,n,el.clientWidth<660,L].join();if(vpM.k!==key||!el.firstChild){vpM.k=key;vpMap();$$(".bd,.in",el).forEach(function(p){p.style.strokeDasharray=vpM.dash||"28 44 28"})}
  var cut=function(s,q){return s.length>q?s.slice(0,q-1)+"\u2026":s},put=function(g,a){$$("text",g).forEach(function(x,i){x.textContent=a[i]||""})};
  $$(".vm-n",el).forEach(function(g){var p=g.dataset.vj.split(":"),i=+p[0],x=V.s[i]||{},k=VPN.nets(x.nets),q=V.t==="client"&&i;
    var miss=r.miss.concat(r.bad).some(function(z){return z[1]===i&&(p[1]?/^(nets|lan)$/.test(z[0]):g.classList.contains("sm")||!/^(nets|lan)$/.test(z[0]))});g.classList.toggle("todo",miss);
    if(p[1])put(g,[x.lan?cut(VPN.clean(x.lan),16):"LAN",k[0]?k[0].t:"",k.length>2?"+"+(k.length-1)+" networks":k[1]?k[1].t:""]);
    else if(g.classList.contains("sm"))put(g,[vpSide(i),k[0]?cut(k[0].t+(k.length>1?" +"+(k.length-1):""),18):"dynamic IP"]);
    else put(g,[vpSide(i),q?V.c1?cut(V.c1,17):"":i&&V.t!=="s2s"?"dynamic IP":x.ip?cut(VPN.clean(x.ip),17):""]);
    g.setAttribute("aria-label",vpSide(i)+(p[1]?" LAN":""))});
  /* how much of the pipe is there */
  var need=0,left=0;var all=r.miss.length+r.bad.length,tot=V.t==="client"?8:V.t==="hub"?5+4*n:V.two||V.t==="hub"?11:7;need=Math.min(1,all/tot);left=all?10+need*46:0;
  var ds=all?((100-left)/2).toFixed(1)+" "+left.toFixed(1)+" "+((100-left)/2).toFixed(1):"50 0 50";
  if(vpM.dash!==ds){vpM.dash=ds;requestAnimationFrame(function(){$$(".bd,.in",el).forEach(function(p){p.style.strokeDasharray=ds})})}
  var up=!all&&!r.notes.some(function(z){return z[0]===4});if(up&&!el.classList.contains("up")&&vpM.seen)el.classList.add("lit");if(!up)el.classList.remove("lit");el.classList.toggle("up",up);vpM.seen=1;
  var c=el.clientWidth<660,A=VPN.nets(V.s[0].nets),B=V.t==="hub"?[]:VPN.nets((V.s[1]||{}).nets);
  $(".vm-p1",el).textContent=(c?"":"Phase 1:  ")+"IKEv"+V.ike+(c?", ":",  ")+VPN.prop(V.p1.slice(0,1)).toUpperCase()+(V.p1.length>1?" +"+(V.p1.length-1):"")+(c?", ":",  ")+"DH "+V.dh.slice(0,4).join(" ")+(V.pqc&&!c?",  ML-KEM-"+V.pqc:"");
  var nn=V.t==="s2s"&&V.sel==="any"?"0.0.0.0/0 \u21c4 0.0.0.0/0":V.t==="hub"?"any to any, routed by BGP":V.t==="client"?"clients to "+(A[0]?A[0].t+(A.length>1?" +"+(A.length-1):""):"the local networks"):A[0]&&B[0]?A[0].t+" \u21c4 "+B[0].t+(A.length*B.length>1?"  +"+(A.length*B.length-1):""):"";
  $(".vm-p2",el).textContent=nn?(c?"":"Phase 2:  ")+nn:"";
}

/* ---------- the commands ---------- */
var vpOld={};
function vpOut(r){
  var el=$(".vp-o",main),O=vpOuts();if(O.indexOf(vpU.side)<0)vpU.side=0;var i=vpU.side,sd=r.sides[i],cl=V.t==="client"&&i===1;
  var other={};r.sides.forEach(function(s,k){if(k!==i&&(k===0||i===0&&k===1))s.blocks.forEach(function(b){b.l.forEach(function(z){if(z[1]&&!other[z[1]])other[z[1]]=z[0].trim()})})});
  var tabs='<div class="vtabs" role="tablist">'+O.map(function(k){return '<button role="tab" aria-selected="'+(k===i)+'" data-va="side" data-n="'+k+'" class="'+(k===i?"on":"")+'">'+vpSide(k)+(V.t==="client"&&k?"":"<i>"+V.s[k].os+"</i>")+"</button>"}).join("")+"</div>";
  var hide=function(x){return VK&&!vpU.eye?x.replace(/(set psksecret ").*(")$/,function(_,a,b){return a+"\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"+b}):x},ph=function(h){return h.replace(/&lt;([^&]+)&gt;/g,'<span class="vph">&lt;$1&gt;</span>')};
  var was=vpOld[V.t+i],now={},h="";
  if(cl)h='<dl class="vcl">'+r.client.map(function(x){return "<div><dt>"+x[0]+"</dt><dd>"+(x[2]&&VK&&!vpU.eye?"\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022":ph(esc(x[1])))+"</dd></div>"}).join("")+"</dl>";
  else if(vpU.tab)h=sd.check.map(function(c){return '<div class="vb"><h4>'+c[0]+"</h4><pre>"+c[1].map(function(x){return '<span class="ol">'+hl(x,true)+"</span>"}).join("")+"</pre></div>"}).join("")+'<p class="vh2">'+["If phase 1 does not close: ","Se a fase 1 não fechar: "][L]+'<a href="#debug-ike-negotiation">'+CMD["debug-ike-negotiation"].t[0]+"</a></p>";
  else h=sd.blocks.map(function(b){return '<div class="vb"><h4>'+b.t+"</h4><pre>"+b.l.map(function(z){var x=z[0],o=z[1]&&other[z[1]];now[b.t+x]=1;return '<span class="ol'+(was&&!was[b.t+x]?" new":"")+(o?" pr":"")+'"'+(o?' title="'+esc(["The other side: ","O outro lado: "][L]+(/psksecret/.test(o)?"set psksecret":o))+'"':"")+">"+ph(hl(hide(x),true))+"</span>"}).join("")+"</pre></div>"}).join("");
  if(!cl&&!vpU.tab)vpOld[V.t+i]=now;
  var sc=$(".vbs",el),y=sc?sc.scrollTop:0;
  el.innerHTML='<div class="voh">'+tabs+(cl?"":'<div class="seg sm" role="group"><button data-va="tab" data-n="0" class="'+(vpU.tab?"":"on")+'">Config</button><button data-va="tab" data-n="1" class="'+(vpU.tab?"on":"")+'">Verify</button></div>')+'</div><div class="vbs" tabindex="0">'+h+'</div><div class="vof"><span>'+(vpU.tab||cl?meter(0):meter(3)+vx("lv"))+'</span><button class="mini" data-va="nt" title="'+t("sendN")+'" aria-label="'+t("sendN")+'">'+ui("sticky-note")+'</button><button class="btn on" data-va="copy">'+ui("copy")+"<span>"+t("copy")+" "+vpSide(i)+"</span></button></div>";
  $(".vbs",el).scrollTop=y;var tb=$(".vtabs",el),on=$(".on",tb);if(on)tb.scrollLeft=on.offsetLeft-tb.offsetLeft-(tb.clientWidth-on.offsetWidth)/2;
}
function vpShown(i){return vpU.tab&&!(V.t==="client"&&i)?VPN.make(V,VK).sides[i].check.map(function(c){return c[1].join("\n")}).join("\n"):vpText(i)}
function vpName(z){return(VX.f[z[0]]||z[0])+(z[1]>=0&&V.t!=="client"?", "+vpSide(z[1]):"")}
function vpStatus(r){
  var chip=function(z,c){return '<button class="'+c+'" data-va="jump" data-k="'+z[0]+'" data-i="'+z[1]+'">'+esc(vpName(z))+"</button>"},q=r.bad.length+r.miss.length,M=r.bad.map(function(z){return chip(z,"bad")}).concat(r.miss.map(function(z){return chip(z,"")}));
  $(".vp-s",main).innerHTML=q?"<b>"+(r.bad.length?vx("wrong"):vx("todo"))+"</b>"+M.slice(0,6).join("")+(M.length>6?"<span>+"+(M.length-6)+"</span>":""):'<b class="ok">'+ui("check")+(vpOuts().length>1?vx("ready"):vx("ready1"))+"</b>";
  $(".vp-n",main).innerHTML=r.notes.map(function(z){return '<li class="l'+(z[0]===4?4:z[0]===3?3:z[0]===2?2:0)+'">'+md(VX.n[z[1]][L].replace("{v}",z[2]))+"</li>"}).join("");
  $$("[data-vs]",main).forEach(function(i){i.classList.toggle("bad",r.bad.some(function(z){return z[0]===i.dataset.vs&&z[1]===+i.dataset.i}))});
  $$(".vp [data-v]",main).forEach(function(i){if(i.tagName==="INPUT")i.classList.toggle("bad",r.bad.some(function(z){return z[0]===i.dataset.v}))});
  var k=$(".vh",main);if(k)k.innerHTML=(VK?"<b>"+VK.length+"</b> "+["characters","caracteres"][L]+(VK===vpU.gen?", "+VPN.strength(VK)+" "+vx("bits"):"")+". ":"")+vx("pskN");
}
function vpLive(){var r=VPN.make(V,VK);vpMapPaint(r);vpStatus(r);vpOut(r)}
function vpSave(){store.set("ipsec",V);vpLive()}
/* after a choice that changes which fields exist */
function vpDraw(){
  var el=$(".vp-f",main);if(!el)return;var a=document.activeElement,s=a&&el.contains(a)?["va","vt","vs","v","vg","vo","vp","vd","n","i","k","w"].map(function(k){return a.dataset[k]!==undefined?"[data-"+k+'="'+a.dataset[k]+'"]':""}).join("")+(a.value!==undefined&&a.type==="checkbox"?'[value="'+a.value+'"]':""):"",pg=a&&a.closest("[data-vg],[data-vo]");
  el.innerHTML=vpForm();
  if(s){var f=$((pg&&!a.dataset.va?pg.dataset.vg?'[data-vg="'+pg.dataset.vg+'"] ':'[data-vo="'+pg.dataset.vo+'"] ':"")+s,el);if(f)f.focus({preventScroll:true})}
}
function vpPaint(){
  var r=$(".vp",main);if(!r)return;VPN.fit(V);vpM.k="";
  r.innerHTML='<div class="vp-ty" role="group" aria-label="Type of tunnel">'+VX.types.map(function(x){return '<button data-va="type" data-k="'+x[0]+'" aria-pressed="'+(V.t===x[0])+'" class="'+(V.t===x[0]?"on":"")+'">'+vpGlyph(x[0])+"<span><b>"+x[1]+"</b>"+x[2][L]+"</span></button>"}).join("")+
    '</div><div class="vp-mw"><div class="vp-m"></div><div class="vp-a"><button class="cb" data-va="imp" aria-expanded="'+!!vpU.imp+'">'+ui("download")+'<span>Import config</span></button><button class="cb" data-va="smp">'+ui("network")+"<span>Sample</span></button>"+(V.t==="s2s"?'<button class="cb" data-va="swap" aria-label="Swap sides" title="Swap sides">'+ui("arrow-right-left")+"<span>Swap sides</span></button>":"")+'<button class="cb" data-va="new" aria-label="Start over" title="Start over">'+ui("rotate-ccw")+"<span>Start over</span></button></div></div>"+
    '<div class="vp-i"'+(vpU.imp?"":" hidden")+'><p>'+md(vx("imP"))+'</p><textarea rows="6" spellcheck="false" aria-label="Config to import" placeholder="config vpn ipsec phase1-interface"></textarea><div class="vp-il"></div></div>'+
    '<div class="vp-s" role="status"></div><div class="vp-g"><div class="vp-f">'+vpForm()+'<ul class="vp-n"></ul></div><div class="vp-o"></div></div>';
  /* the notes stay under the form, outside of what is drawn again */
  $(".vp-g",r).insertBefore($(".vp-n",r),$(".vp-o",r));vpLive();
}
function vpGlyph(k){var d={s2s:"M9 20H31",dial:"M9 20H31",hub:"M9 20L31 8M9 20L31 20M9 20L31 32",client:"M9 20H29"}[k],e={s2s:'<rect x="29" y="15" width="10" height="10" rx="3"/>',dial:'<rect x="29" y="15" width="10" height="10" rx="3" stroke-dasharray="3 2.4"/>',hub:'<rect x="30" y="4" width="8" height="8" rx="2.6"/><rect x="30" y="16" width="8" height="8" rx="2.6"/><rect x="30" y="28" width="8" height="8" rx="2.6"/>',client:'<circle cx="34" cy="15.5" r="3.6"/><path d="M27.500 27c.6-4 3-5.600 6.500-5.600s5.900 1.600 6.500 5.600"/>'}[k];return '<svg class="vgl" viewBox="0 0 42 40" aria-hidden="true"><path class="ln" d="'+d+'"/><rect class="a" x="1" y="14" width="12" height="12" rx="3.600"/>'+e+"</svg>"}
function vpUndo(msg,old,k){toast(msg,t("undo"),function(){V=VPN.safe(JSON.parse(old));VK=k;store.set("ipsec",V);vpPaint()})}
/* addresses reserved for documentation: a sample that nobody owns */
function vpSample(){
  var f=VPN.fresh();f.t=V.t;var A=f.s[0],B=f.s[1];
  Object.assign(A,{name:{s2s:"VPN_BRANCH",dial:"DIAL_BRANCH",hub:"ADVPN",client:"VPN_USERS"}[V.t],ip:"203.0.113.2",wan:"wan1",lan:"internal",nets:"10.1.0.0/24"});Object.assign(B,{name:V.t==="hub"?"HUB1":"VPN_HQ",ip:V.t==="s2s"?"198.51.100.2":"",wan:"wan1",lan:"internal",nets:"10.2.0.0/24",lid:V.t==="dial"?"branch-01":""});
  if(V.t==="hub"){f.s.push(Object.assign(VPN.one("7.6"),{name:"HUB1",wan:"wan1",lan:"internal",nets:"10.3.0.0/24"}));f.nov=1;f.nid="10"}
  if(V.t==="client")Object.assign(f,{c1:"10.212.134.200",c2:"10.212.134.250",grp:"VPN_Users"});
  return f;
}
function vpTry(x){
  var b=$(".vp-il",main),R=VPN.read(x);if(!x.trim()){b.innerHTML="";return}
  if(!R.length){b.innerHTML="<p>"+vx("im0")+"</p>";return}
  vpU.found=R;b.innerHTML=R.map(function(z,i){return '<button class="btn" data-va="use" data-n="'+i+'">'+esc(z.name)+"<i>"+VX.types.filter(function(q){return q[0]===z.v.t})[0][1]+"</i></button>"}).join("");
}
main.addEventListener("input",function(e){
  var i=e.target,d=i.dataset;if(!i.closest(".vp"))return;
  if(i.tagName==="TEXTAREA")return vpTry(i.value);
  if(d.vk!==undefined){VK=i.value.replace(/[\u0000-\u001f\u007f]/g,"");vpLive()}
  else if(d.vs){V.s[+d.i][d.vs]=i.value;vpSave()}
  else if(d.v&&i.tagName==="INPUT"){V[d.v]=i.value.trim();vpSave()}
});
main.addEventListener("change",function(e){
  var i=e.target,d=i.dataset;if(!i.closest(".vp"))return;
  if(d.vd){var a=V[d.vd].filter(function(x){return x!==i.value});if(i.checked)a.push(i.value);if(!a.length){i.checked=true;return}V[d.vd]=VPN.DH.filter(function(x){return a.indexOf(x)>-1});vpSum();vpSave()}
  else if(d.vp){var p=V[d.vp][+d.n],T=d.vp==="p1"?VPN.P1:VPN.P2;p[+d.w]=i.value;if(d.w==="0"&&T[p[0]].indexOf(p[1])<0)p[1]=T[p[0]][0];vpDraw();vpSave()}
});
/* only the short text of the closed sections */
function vpSum(){var x=document.createElement("div");x.innerHTML=vpForm();$$(".vsh>span",$(".vp-f",main)).forEach(function(s,i){s.innerHTML=$$(".vsh>span",x)[i].innerHTML})}
function vpJump(k,i){
  if(V.t==="hub"&&i>0&&vpU.spoke!==i){vpU.spoke=i;vpDraw()}
  var q=k==="psk"?"[data-vk]":i>=0?'[data-vs="'+k+'"][data-i="'+i+'"]':'[data-v="'+k+'"]',f=$(".vp-f "+q,main);if(!f)return;
  var s=f.closest(".vsec");if(!s.classList.contains("open")){vpU.open[s.dataset.sec]=1;s.classList.add("open");$(".vsh",s).setAttribute("aria-expanded",true)}
  f.focus({preventScroll:true});var r=f.getBoundingClientRect();if(r.top<120||r.bottom>innerHeight-60)scrollTo({top:scrollY+r.top-innerHeight*.35,behavior:calm.matches?"instant":"smooth"});f.classList.remove("ping");void f.offsetWidth;f.classList.add("ping");
}
main.addEventListener("click",function(e){
  var vp=e.target.closest(".vp");if(!vp)return;
  var j=e.target.closest("[data-vj]");if(j){var p=j.dataset.vj.split(":"),r0=VPN.make(V,VK),q=r0.bad.concat(r0.miss);if(p[0]==="tube")return vpJump("psk",-1);var hit=q.filter(function(z){return z[1]===+p[0]&&(!p[1]||/^(nets|lan)$/.test(z[0]))})[0];return vpJump(hit?hit[0]:p[1]||(V.t==="client"&&+p[0]?"c1":"name"),V.t==="client"&&+p[0]?-1:+p[0])}
  var g=e.target.closest("[data-vg] button,[data-vo] button");
  if(g){var o=g.parentNode;if(o.dataset.vo)V.s[+o.dataset.vo].os=g.dataset.v;else V[o.dataset.vg]=g.dataset.v;VPN.fit(V);vpDraw();vpSave();return}
  var s=e.target.closest("[data-vt]");if(s){V[s.dataset.vt]=V[s.dataset.vt]?0:1;s.setAttribute("aria-checked",!!V[s.dataset.vt]);var k0=s.dataset.vt;setTimeout(function(){if(/^(tun|nov|pfs|same|pol)$/.test(k0))vpDraw();else vpSum()},/^(tun|nov|pfs|same|pol)$/.test(k0)&&!calm.matches?170:0);vpSave();return}
  var b=e.target.closest("[data-va]");if(!b)return;var a=b.dataset.va,n=+b.dataset.n,old=JSON.stringify(V),ok=VK;
  if(a==="sec"){var c=b.parentNode,w=!c.classList.contains("open");vpU.open[c.dataset.sec]=w;c.classList.toggle("open",w);b.setAttribute("aria-expanded",w)}
  else if(a==="type"){V.t=b.dataset.k;if(V.t!=="hub")V.s=V.s.slice(0,2);vpU.side=0;vpU.spoke=1;VPN.fit(V);store.set("ipsec",V);vpPaint();$('[data-k="'+V.t+'"]',main).focus({preventScroll:true})}
  else if(a==="two"){V.two=V.two?0:1;vpU.side=0;vpDraw();vpSave()}
  else if(a==="spoke"){vpU.spoke=n;vpU.side=n;vpDraw();vpLive()}
  else if(a==="sadd"){V.s.push(VPN.one(V.s[V.s.length-1].os));vpU.spoke=vpU.side=V.s.length-1;vpDraw();vpSave()}
  else if(a==="sdel"){V.s.splice(vpU.spoke,1);vpU.spoke=Math.max(1,vpU.spoke-1);vpU.side=0;vpDraw();vpSave();vpUndo(["Spoke removed","Spoke removido"][L],old,ok)}
  else if(a==="padd"){var k=b.dataset.k;V[k].push(k==="p1"?["aes256","sha256"]:["aes256","sha256"]);vpDraw();vpSave()}
  else if(a==="pdel"){V[b.dataset.k].splice(n,1);vpDraw();vpSave()}
  else if(a==="len"){vpU.len=n;$$('[data-va="len"]',vp).forEach(function(x){x.classList.toggle("on",x===b);x.setAttribute("aria-pressed",x===b)})}
  else if(a==="gen"){VK=vpU.gen=VPN.secret(vpU.len);$("[data-vk]",vp).value=VK;vpLive()}
  else if(a==="eye"){vpU.eye=vpU.eye?0:1;vpDraw();vpLive()}
  else if(a==="kcopy"){if(VK)clip(VK).then(function(){toast(t("copied"))})}
  else if(a==="side"){vpU.side=n;if(V.t==="hub"&&n){vpU.spoke=n;vpDraw()}vpLive();var f=$('[data-va="side"].on',vp);if(f)f.focus({preventScroll:true})}
  else if(a==="tab"){vpU.tab=n;vpLive()}
  else if(a==="jump")vpJump(b.dataset.k,+b.dataset.i);
  else if(a==="swap"){V.s.reverse();var x=V.fe;V.fe=V.fi;V.fi=x;vpDraw();vpSave()}
  else if(a==="smp"){V=vpSample();VK=vpU.gen=VPN.secret(vpU.len);store.set("ipsec",V);vpPaint();vpUndo(["Sample filled in","Exemplo preenchido"][L],old,ok)}
  else if(a==="new"){var ty=V.t;V=VPN.fresh();V.t=ty;VK="";vpU.spoke=1;vpU.side=0;store.set("ipsec",V);vpPaint();vpUndo(["Form cleared","Formulário limpo"][L],old,ok)}
  else if(a==="imp"){vpU.imp=vpU.imp?0:1;var i=$(".vp-i",vp);i.hidden=!vpU.imp;b.setAttribute("aria-expanded",!!vpU.imp);if(vpU.imp)$("textarea",i).focus()}
  else if(a==="use"){var z=vpU.found[n];V=VPN.safe(z.v);VK="";vpU.imp=0;vpU.side=0;vpU.spoke=1;store.set("ipsec",V);vpPaint();vpUndo(vx(z.enc?"imE":"im1"),old,ok)}
  else if(a==="nt")nAdd("IPsec "+vpSide(vpU.side),VK?vpShown(vpU.side).split(VK.replace(/[\\"]/g,"\\$&")).join("<pre-shared-key>").split(VK).join("<pre-shared-key>"):vpShown(vpU.side));
  else if(a==="copy"){
    var r=VPN.make(V,VK),tx=vpShown(vpU.side),go=function(){clip(tx).then(function(){var q=$('[data-va="copy"]',main);q.innerHTML=ui("check")+"<span>"+t("copied")+"</span>";setTimeout(function(){if(q.isConnected)q.innerHTML=ui("copy")+"<span>"+t("copy")+" "+vpSide(vpU.side)+"</span>"},1300)},function(){toast("Ctrl+C")})};
    if(!vpU.tab&&/<[a-z][\w-]*>/i.test(VK?tx.split(VK).join(""):tx)){var st=$(".vp-s",vp);st.classList.remove("ping");void st.offsetWidth;st.classList.add("ping");toast(vx("left"),t("anyway"),go)}else go()}
});
main.addEventListener("keydown",function(e){var g=e.target.closest&&e.target.closest(".vm-n");if(g&&(e.key==="Enter"||e.key===" ")){e.preventDefault();g.dispatchEvent(new MouseEvent("click",{bubbles:true}))}});
(function(){var k=0,w=0;addEventListener("resize",function(){clearTimeout(k);k=setTimeout(function(){var m=$(".vp-m",main);if(m&&m.clientWidth!==w){w=m.clientWidth;vpMapPaint(VPN.make(V,VK))}},120)})})();
