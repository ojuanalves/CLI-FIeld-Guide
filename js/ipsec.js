/* IPsec engine: from what was filled in to the commands of every side. It does not know the page */
"use strict";
/* What both sides must agree on (proposal, DH, key, IDs, selectors) comes from one place, so they cannot differ.
   Every value that changes its default between versions is written out, so an old and a new FortiOS still match.
   VPN.make(v, key) returns {sides:[{blocks:[{t, l:[[text, pair]]}], check:[...]}], miss, notes}. Lines with the same pair must match on both sides. */
var VPN=(function(){
  var OS=["7.0","7.2","7.4","7.6","8.0"];
  /* phase 1: cipher, and what goes with it. GCM and ChaCha20 are IKEv2 only and take a PRF */
  var P1={"aes256gcm":["prfsha384","prfsha256","prfsha512"],"aes128gcm":["prfsha256","prfsha384","prfsha512"],"chacha20poly1305":["prfsha256","prfsha384","prfsha512"],"aes256":["sha256","sha384","sha512","sha1"],"aes192":["sha256","sha384","sha512","sha1"],"aes128":["sha256","sha384","sha512","sha1"],"3des":["sha256","sha1","md5"]};
  var P2={"aes256gcm":[""],"aes128gcm":[""],"chacha20poly1305":[""],"aes256":["sha256","sha384","sha512","sha1"],"aes192":["sha256","sha384","sha512","sha1"],"aes128":["sha256","sha384","sha512","sha1"],"3des":["sha256","sha1","md5"]};
  var DH=["1","2","5","14","15","16","17","18","19","20","21","27","28","29","30","31","32"];
  var PQC={"512":["35","ml-kem-512"],"768":["36","ml-kem-768"],"1024":["37","ml-kem-1024"]};
  /* names such as "constructor" exist in every object: only what is in the list counts */
  var has=function(T,p){return Object.prototype.hasOwnProperty.call(T,p[0])&&T[p[0]].indexOf(p[1])>-1};
  var aead=function(c){return /gcm|poly/.test(c)};
  var weakP=function(p){return p[0]==="3des"||/^(sha1|md5)$/.test(p[1])},weakD=function(d){return +d<15||d==="27"};

  /* ---------- addresses ---------- */
  var IP=/^(25[0-5]|2[0-4]\d|1?\d?\d)(\.(25[0-5]|2[0-4]\d|1?\d?\d)){3}$/;
  var n=function(x){return x.split(".").reduce(function(a,b){return a*256+ +b},0)},s=function(x){return[24,16,8,0].map(function(k){return Math.floor(x/Math.pow(2,k))%256}).join(".")};
  var mask=function(b){return s(b?4294967296-Math.pow(2,32-b):0)};
  function bits(m){if(!IP.test(m))return -1;for(var b=0;b<=32;b++)if(mask(b)===m)return b;return -1}
  /* 10.1.0.0/24, 10.1.0.0 255.255.255.0 or a host. The host part is dropped, as FortiOS would */
  function net(x){
    var m=/^\s*([\d.]+)\s*(?:\/\s*(\d{1,2})|[\s\/]\s*([\d.]+))?\s*$/.exec(x);if(!m||!IP.test(m[1]))return null;
    var b=m[2]!==undefined?+m[2]:m[3]?bits(m[3]):32;if(b<0||b>32)return null;
    var z=Math.pow(2,32-b),a=Math.floor(n(m[1])/z)*z;return{a:a,b:b,ip:s(a),mask:mask(b),t:s(a)+"/"+b};
  }
  /* a list, by comma, semicolon or line. Wrong items are kept apart, never dropped in silence */
  function nets(x){var o=[],bad=[];String(x||"").split(/[,;\n]+/).forEach(function(q){if(!q.trim())return;var k=net(q);if(!k)bad.push(q.trim());else if(!o.some(function(y){return y.t===k.t}))o.push(k)});o.bad=bad;return o}
  var hit=function(p,q){var b=Math.min(p.b,q.b),z=Math.pow(2,32-b);return Math.floor(p.a/z)===Math.floor(q.a/z)};
  var host=function(k,i){return s(k.a+i)};

  /* ---------- writing ---------- */
  /* inside the quotes of the CLI only " and \ need care. Line breaks and control characters would become another command */
  var clean=function(x){return String(x==null?"":x).replace(/[\u0000-\u001f\u007f\u2028\u2029]/g,"").trim()};
  var q=function(x){return '"'+clean(x).replace(/[\\"]/g,"\\$&")+'"'};
  /* a value that goes without quotes can only be one word */
  var w=function(x){return clean(x).replace(/[^\w.:\/-]/g,"")};
  var or=function(x,ph){x=clean(x);return x?x:"<"+ph+">"};
  var qo=function(x,ph){x=clean(x);return x?q(x):"<"+ph+">"};
  /* the name of a tunnel is the name of an interface: 15 characters at most */
  var nameOk=function(x){return /^[^\s"'<>()#\\]{1,15}$/.test(clean(x))};

  var spokes=function(v){return v.t==="hub"?v.s.slice(1):v.t==="client"?[]:[v.s[1]]};
  var dyn=function(v,i){return i===0&&v.t!=="s2s"};
  var osn=function(x){return OS.indexOf(x.os)};
  /* what each version can do. Units the tool does not configure count as able */
  var all=function(v,f){return v.s.filter(function(x,i){return v.t!=="client"||i===0}).every(function(x,i){return(i>0&&!v.two&&v.t!=="hub")||f(osn(x),i)})};
  function can(v){
    var v2=v.ike==="2";
    return{v1:v.t==="s2s"||v.t==="dial",aead:v2,pqc:v2&&v.t!=="client"&&all(v,function(o){return o>=3}),
      auto:v2&&v.t!=="hub"&&all(v,function(o){return o>=2}),tcp:v2&&v.t!=="hub"&&all(v,function(o){return o>=2&&o<4}),
      nid:v2,sel:v.t==="s2s",tun:v.t==="s2s",route:v.t==="s2s"||v.t==="dial",two:v.t==="s2s"||v.t==="dial",fec:v.t!=="client"};
  }
  /* choices that no longer fit after a change go to the closest one that does */
  function fit(v){
    var c=can(v);if(v.ike==="1"&&!c.v1){v.ike="2";c=can(v)}
    if(!c.aead){v.p1=v.p1.filter(function(p){return !aead(p[0])});if(!v.p1.length)v.p1=[["aes256","sha256"]]}
    if(!c.pqc)v.pqc="";if(v.tr==="tcp"&&!c.tcp)v.tr=c.auto?"auto":"udp";if(v.tr==="auto"&&!c.auto)v.tr="udp";
    if(v.tr==="udp")v.fesp=0;if(!c.nid)v.nov=0;if(!c.sel)v.sel="pair";if(!c.fec)v.fe=v.fi=0;
    return c;
  }
  var prop=function(a){return a.map(function(p){return p[1]?p[0]+"-"+p[1]:p[0]}).join(" ")};

  /* ---------- one side ---------- */
  function side(v,i,key){
    var x=v.s[i],o=osn(x),d=dyn(v,i),hub=v.t==="hub",cl=v.t==="client",peer=i?v.s[0]:v.s[1],B=[],L=function(t,l){if(l.length)B.push({t:t,l:l.map(function(z){return Array.isArray(z)?z:[z]})})};
    var nm=clean(x.name)||"tunnel-name",me=nets(x.nets),him=cl?[]:hub?[].concat.apply([],v.s.map(function(z,k){return k===i?[]:nets(z.nets)})):nets(peer.nets);
    var AB="AB"[i]||"S"+i,PB=i?"A":"B",mine=me.length?me:[null],his=him.length?him:[null];
    var subnet=function(k,who){return k?k.ip+" "+k.mask:"<networks-"+who+">"},lan=function(k){return subnet(k,hub?i?"spoke"+i:"hub":AB)},rem=function(k){return subnet(k,hub?i?"others":"spokes":PB)};
    var tn=hub?net(v.tnet):null,tip=function(k){return tn&&tn.b<=30?host(tn,k+1):"<tunnel-network>"};
    var sys=[];
    if(o===4&&(v.p1.some(weakP)||v.dh.some(weakD)))sys.push("    set ike-proposal-visibility all");
    if(v.tr!=="udp"&&o>=2){if(o===4)sys.push("    set ike-tcp-service enable");sys.push(["    set ike-tcp-port "+(w(v.port)||"4500"),"port"])}
    if(sys.length)L("VPN settings",["config system settings"].concat(sys,["end"]));

    /* objects come first: the client profile and the policies point to them */
    if(v.pol||cl){
      var a=["config firewall address"];
      mine.forEach(function(k,j){a.push('    edit '+q(nm+"_local_"+(j+1)),"        set subnet "+lan(k),"    next")});
      if(cl)a.push("    edit "+q(nm+"_range"),"        set type iprange","        set start-ip "+or(w(v.c1),"first-client-ip"),"        set end-ip "+or(w(v.c2),"last-client-ip"),"    next");
      else his.forEach(function(k,j){a.push("    edit "+q(nm+"_remote_"+(j+1)),"        set subnet "+rem(k),"    next")});
      a.push("end");
      if(cl&&v.split)a.push("config firewall addrgrp","    edit "+q(nm+"_split"),"        set member "+mine.map(function(_,j){return q(nm+"_local_"+(j+1))}).join(" "),"    next","end");
      L("Addresses",a);
    }
    if(v.auth==="cert"&&!cl)L("Peer certificate",["config user peer","    edit "+q(nm+"_peer"),"        set ca "+qo(v.ca,"ca-certificate"),"    next","end"]);

    /* phase 1, in the order that the unit shows it */
    var p=["config vpn ipsec phase1-interface","    edit "+q(nm)],set=function(t,k){p.push(k?["        set "+t,k]:"        set "+t)};
    if(d)set("type dynamic");
    set("interface "+qo(x.wan,"wan-interface"));
    set("ike-version "+v.ike,"ike");
    if(v.ike==="1"&&v.t==="dial")set("mode aggressive","mode");
    set("keylife "+(w(v.life)||"86400"),"life");
    if(v.auth==="cert"&&!cl){set("authmethod signature","auth");set("certificate "+qo(x.cert,"certificate-"+AB));set("peertype peer");set("peer "+q(nm+"_peer"))}
    else if(!i&&!cl&&clean(peer.lid)&&!hub&&(v.ike==="2"||v.t==="dial")){set("peertype one");set("peerid "+q(peer.lid),"idB")}
    else if(i&&clean(peer.lid)&&!hub&&(v.ike==="2"||v.t==="dial")){set("peertype one");set("peerid "+q(peer.lid),"idA")}
    else set("peertype any");
    set("net-device "+(hub&&i?"enable":"disable"));
    if(cl)set("mode-cfg enable");
    set("proposal "+prop(v.p1),"p1");
    if(hub)set("add-route disable");else if(d&&!cl)set("add-route enable");
    if(clean(x.lid)&&!cl)set("localid "+q(x.lid),i?"idB":"idA");
    set("dpd "+v.dpd,"dpd");
    set("dhgrp "+v.dh.join(" "),"dh");
    if(v.pqc)set("addke1 "+PQC[v.pqc][o===4?1:0],"pqc");
    if(cl){set("eap enable");set("eap-identity send-request");set("authusrgrp "+qo(v.grp,"user-group"))}
    if(hub)set(i?"auto-discovery-receiver enable":"auto-discovery-sender enable");
    set("nattraversal "+v.natt,"natt");
    if(v.nov){set("network-overlay enable","nid");set("network-id "+or(w(v.nid),"network-id"),"nid")}
    if(v.fe||v.fi){if(i?v.fi:v.fe)set("fec-egress enable","fec"+(i?"i":"e"));if(i?v.fe:v.fi)set("fec-ingress enable","fec"+(i?"e":"i"))}
    /* the same choice has another name in 7.4, and 8.0 has it only for a peer with a fixed address */
    if(o>=2&&!hub&&v.ike==="2"&&!(o===4&&d))set("transport "+(v.tr==="auto"&&o===2?"udp-fallback-tcp":v.tr),"tr");
    if(v.fesp&&o>=2)set("fortinet-esp enable","fesp");
    if(cl){set("ipv4-start-ip "+or(w(v.c1),"first-client-ip"));set("ipv4-end-ip "+or(w(v.c2),"last-client-ip"));
      if(IP.test(w(v.dns)))set("ipv4-dns-server1 "+w(v.dns));else set("dns-mode auto");
      if(v.split)set("ipv4-split-include "+q(nm+"_split"))}
    if(!d)set("remote-gw "+or(w(peer.ip),i?hub?"hub-public-ip":"public-ip-A":"public-ip-B"),"gw"+PB);
    if(v.auth!=="cert"||cl)set("psksecret "+(key?q(key):"<pre-shared-key>"),"psk");
    if(v.dpd!=="disable"){set("dpd-retrycount "+(w(v.dr)||"3"));set("dpd-retryinterval "+(w(v.di)||"20"))}
    p.push("    next","end");L("Phase 1",p);

    /* phase 2: one entry for each pair of networks, in the same order on both sides */
    var P=["config vpn ipsec phase2-interface"],N=[],any="0.0.0.0 0.0.0.0";
    var two=function(src,dst,k){
      var nn=nm+"_p2"+(k?"_"+k:"");N.push(nn);P.push("    edit "+q(nn),"        set phase1name "+q(nm));
      P.push(["        set proposal "+prop(v.p2),"p2"]);
      if(v.pfs){P.push(["        set pfs enable","pfs"],["        set dhgrp "+(v.same?v.dh:v.dh2).join(" "),"dh2"]);if(v.pqc)P.push(["        set addke1 "+PQC[v.pqc][o===4?1:0],"pqc2"])}else P.push(["        set pfs disable","pfs"]);
      if(!v.replay)P.push("        set replay disable");
      if(v.auto&&!d)P.push("        set auto-negotiate enable");
      P.push(["        set keylifeseconds "+(w(v.life2)||"43200"),"life2"]);
      if(src)P.push(["        set src-subnet "+src,(i?"r":"l")+k]);if(dst)P.push(["        set dst-subnet "+dst,(i?"l":"r")+k]);
      P.push("    next")};
    if(hub||cl||v.sel==="any")two(v.sel==="any"&&!hub&&!cl?any:"",v.sel==="any"&&!hub&&!cl?any:"",0);
    else if(d)mine.forEach(function(k,j){two(lan(k),any,mine.length>1?j+1:0)});
    else{
      var A=i?his:mine,C=i?mine:his,c=0,many=A.length*C.length>1;
      A.forEach(function(g){C.forEach(function(h){c++;two(i?lan(h):lan(g),i?rem(g):rem(h),many?c:0)})});
    }
    P.push("end");L("Phase 2",P);

    /* address on the tunnel itself: needed for BGP, optional for monitoring */
    if(hub)L("Tunnel interface",["config system interface","    edit "+q(nm),"        set ip "+tip(i)+" 255.255.255.255","        set allowaccess ping","        set remote-ip "+(i?tip(0):tn&&tn.b<=30?s(tn.a+Math.pow(2,32-tn.b)-2):"<tunnel-network>")+" "+(tn?tn.mask:"<mask>"),"    next","end"]);
    else if(v.tun&&v.t==="s2s"){var tk=net(v.tnet),t1=tk&&tk.b<=30?host(tk,i?2:1):"<tunnel-network>",t2=tk&&tk.b<=30?host(tk,i?1:2):"<tunnel-network>";
      L("Tunnel interface",["config system interface","    edit "+q(nm),["        set ip "+t1+" 255.255.255.255",i?"tB":"tA"],"        set allowaccess ping",["        set remote-ip "+t2+" 255.255.255.255",i?"tA":"tB"],"    next","end"])}

    if((v.t==="s2s"||v.t==="dial")&&v.route){
      var R=["config router static"];
      his.forEach(function(k){if(!d)R.push("    edit 0","        set dst "+rem(k),"        set device "+q(nm),"    next");
        R.push("    edit 0","        set dst "+rem(k),"        set distance 254","        set blackhole enable","    next")});
      L("Routes",R.concat("end"));
    }
    if(hub){
      var as=w(v.asn)||"65000",G=["config router bgp",["    set as "+as,"as"],"    set router-id "+tip(i)];
      if(i)G.push("    config neighbor","        edit "+q(tip(0)),"            set remote-as "+as,"        next","    end");
      else G.push("    config neighbor-group","        edit "+q(nm),"            set remote-as "+as,"            set route-reflector-client enable","        next","    end","    config neighbor-range","        edit 0","            set prefix "+(tn?tn.ip+" "+tn.mask:"<tunnel-network>"),"            set neighbor-group "+q(nm),"        next","    end");
      G.push("    config network");mine.forEach(function(k){G.push("        edit 0","            set prefix "+lan(k),"        next")});G.push("    end","end");
      L("BGP",G);
    }
    if(v.pol){
      var F=["config firewall policy"],ln=qo(x.lan,"lan-interface"),loc=mine.map(function(_,j){return q(nm+"_local_"+(j+1))}).join(" "),re=cl?q(nm+"_range"):his.map(function(_,j){return q(nm+"_remote_"+(j+1))}).join(" ");
      var pol=function(sfx,si,di,sa,da,eg){F.push("    edit 0","        set name "+q(nm+sfx),"        set srcintf "+si,"        set dstintf "+di,"        set action accept","        set srcaddr "+sa,"        set dstaddr "+da,'        set schedule "always"','        set service "ALL"','        set logtraffic all');
        if(eg&&(i?v.fi:v.fe))F.push("        set fec enable");if(v.mss)F.push("        set tcp-mss-sender 1350","        set tcp-mss-receiver 1350");F.push("    next")};
      if(!cl)pol("_out",ln,q(nm),loc,re,1);pol("_in",q(nm),ln,re,loc);if(hub&&!i)pol("_spokes",q(nm),q(nm),re,re);
      L("Policies",F.concat("end"));
    }
    var first=him[0],K=[["See if phase 1 is up",["diagnose vpn ike gateway list name "+q(nm)]],["See the selectors and the traffic counters",["get vpn ipsec tunnel summary","diagnose vpn tunnel list name "+q(nm)]]];
    if(!d)K.push(["Bring phase 2 up by hand",N.slice(0,4).map(function(k){return "diagnose vpn tunnel up "+q(k)+" "+q(nm)})]);
    if(hub)K.push(["See the BGP neighbors",["get router info bgp summary"]]);
    if(first)K.push(["See the route to the other side",["get router info routing-table details "+first.ip]]);
    return{x:x,i:i,blocks:B,check:K};
  }
  /* what the person sets on FortiClient */
  function client(v,key){
    var x=v.s[0],pr=prop(v.p1);
    return[["Connection name",clean(x.name)||"<tunnel-name>"],["Remote gateway",clean(x.ip)||"<public-ip-A>"],["Authentication",key?key:"<pre-shared-key>","psk"],["IKE","Version 2"],["Mode config","On"],
      ["User authentication (EAP)","On, member of "+(clean(v.grp)||"<user-group>")],["Phase 1 proposal",pr.toUpperCase()],["Phase 1 DH group",v.dh.join(", ")],["Phase 1 key life",(w(v.life)||"86400")+" s"],["NAT traversal",v.natt==="disable"?"Off":"On"],["Dead peer detection",v.dpd==="disable"?"Off":"On"],
      ["Phase 2 proposal",prop(v.p2).toUpperCase()],["PFS",v.pfs?"On, DH "+(v.same?v.dh:v.dh2).join(", "):"Off"],["Phase 2 key life",(w(v.life2)||"43200")+" s"],["Transport",{udp:"UDP",auto:"Auto",tcp:"TCP"}[v.tr]+(v.tr==="udp"?"":", port "+(w(v.port)||"4500"))]];
  }

  /* ---------- what is still missing, and what deserves attention ---------- */
  /* a field that is wrong or empty: [field, side]. Notes: [level, id, value] */
  function check(v,key){
    var miss=[],bad=[],N=[],hub=v.t==="hub",cl=v.t==="client",need=function(k,i){miss.push([k,i])},full=function(i){return i===0||v.two||hub};
    v.s.forEach(function(x,i){
      if(cl&&i)return;var k=nets(x.nets);
      if(full(i)){if(!clean(x.name))need("name",i);else if(!nameOk(x.name))bad.push(["name",i]);if(!clean(x.wan))need("wan",i);if(v.pol&&!clean(x.lan))need("lan",i);if(v.auth==="cert"&&!cl&&!clean(x.cert))need("cert",i)}
      /* the public address matters to whoever calls this side */
      if(v.t==="s2s"||i===0){if(!clean(x.ip))need("ip",i);else if(!IP.test(clean(x.ip)))bad.push(["ip",i])}
      if(k.bad.length)bad.push(["nets",i]);else if(!k.length&&(v.sel!=="any"||v.pol||v.route)&&(v.pol||cl||hub||v.t==="dial"||v.sel!=="any"||v.route))need("nets",i);
    });
    if(v.auth==="cert"&&!cl){if(!clean(v.ca))need("ca",-1)}else if(!key)need("psk",-1);
    if(v.nov&&!/^\d+$/.test(v.nid||""))need("nid",-1);else if(v.nov&&+v.nid>255)bad.push(["nid",-1]);
    if(cl){["c1","c2"].forEach(function(k){if(!clean(v[k]))need(k,-1);else if(!IP.test(clean(v[k])))bad.push([k,-1])});if(!clean(v.grp))need("grp",-1);if(IP.test(clean(v.c1))&&IP.test(clean(v.c2))&&n(clean(v.c1))>n(clean(v.c2)))bad.push(["c2",-1]);if(clean(v.dns)&&!IP.test(clean(v.dns)))bad.push(["dns",-1])}
    if(hub||v.tun&&v.t==="s2s"){var tn=net(v.tnet);if(!clean(v.tnet))need("tnet",-1);else if(!tn||tn.b>30||hub&&Math.pow(2,32-tn.b)-3<v.s.length)bad.push(["tnet",-1])}
    if(hub&&!/^\d{1,10}$/.test(v.asn||""))bad.push(["asn",-1]);
    [["life",120,172800],["life2",120,172800],["dr",1,10],["di",1,3600],["port",1,65535]].forEach(function(r){var y=v[r[0]];if(r[0]==="port"&&v.tr==="udp"||/^d/.test(r[0])&&v.dpd==="disable")return;if(!/^\d+$/.test(y||"")||+y<r[1]||+y>r[2])bad.push([r[0],-1])});

    var S=v.s.filter(function(_,i){return !cl||!i}),K=S.map(function(x){return nets(x.nets)}),ov="";
    K.forEach(function(a,i){K.forEach(function(b,j){if(j>i)a.forEach(function(p){b.forEach(function(r){if(hit(p,r)&&!ov)ov=p.t===r.t?p.t:p.t+", "+r.t})})})});
    if(ov)N.push([4,"over",ov]);
    var ips=S.map(function(x){return clean(x.ip)}).filter(Boolean);if(v.t==="s2s"&&ips.length===2&&ips[0]===ips[1])N.push([4,"sameip",ips[0]]);
    if(hub){var nn=K.length;if(nn>1&&K.some(function(k){return k.some(function(z){return z.b===0})}))N.push([4,"zero",""])}
    if(v.t==="dial"&&K[1]&&K[1].some(function(z){return z.b===0}))N.push([4,"zero",""]);
    if(v.ike==="1")N.push([3,v.t==="dial"?"ike1a":"ike1",""]);
    var wk=v.p1.filter(weakP).concat(v.p2.filter(weakP));if(wk.length||v.dh.concat(v.pfs&&!v.same?v.dh2:[]).some(function(d){return +d<14}))N.push([3,"weak",""]);
    if(key&&key.length<20)N.push([2,"short",""]);if(key&&/\?/.test(key))N.push([4,"qm",""]);
    var os=S.map(osn),o4=os.indexOf(4)>-1;
    if(v.tr!=="udp"){if(v.port==="443")N.push([3,"p443",""]);if(os.some(function(o){return o===2}))N.push([1,"t74",""]);if(o4)N.push([1,"t80",""]);N.push([1,"tvd",""])}
    if(v.pqc){N.push([1,"pqc",""])}
    if(o4&&(v.p1.some(weakP)||v.dh.some(weakD)))N.push([1,"vis",""]);
    if(v.ike==="1"&&o4)N.push([1,"ask",""]);
    if(v.p2.some(function(p){return p[0]==="chacha20poly1305"}))N.push([1,"npu",""]);
    if(v.fe||v.fi)N.push([1,"fec",""]);
    if(hub)N.push([2,"bgp",""]);
    if(v.t==="dial"&&!clean(v.s[1].lid)&&v.auth!=="cert")N.push([2,"ids",""]);
    if(v.sel==="any"&&v.t==="s2s"&&!v.route)N.push([2,"noroute",""]);
    if(v.pol)N.push([1,"order",""]);
    return{miss:miss,bad:bad,notes:N.sort(function(a,b){return b[0]-a[0]})};
  }
  function make(v,key){
    var c=check(v,key),o=[side(v,0,key)];
    if(v.t==="hub")for(var i=1;i<v.s.length;i++)o.push(side(v,i,key));
    else if(v.t!=="client"&&v.two)o.push(side(v,1,key));
    return{sides:o,client:v.t==="client"?client(v,key):null,miss:c.miss,bad:c.bad,notes:c.notes};
  }
  var text=function(sd){return sd.blocks.map(function(b){return b.l.map(function(z){return z[0]}).join("\n")}).join("\n")};

  /* ---------- a strong key ----------
     Letters, digits and symbols that the CLI takes as they are: ? opens the help even inside quotes, and quotes and \ would need an escape */
  var AB="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789-_.~+=@%^*:,";
  function secret(len){
    var o="",lim=256-256%AB.length,b=new Uint8Array(len*2),c=(typeof crypto!=="undefined"?crypto:self.crypto);
    while(o.length<len){c.getRandomValues(b);for(var i=0;i<b.length&&o.length<len;i++)if(b[i]<lim)o+=AB.charAt(b[i]%AB.length)}
    return o;
  }
  var strength=function(k){return Math.floor(k.length*Math.log(AB.length)/Math.LN2)};

  function fresh(){return{t:"s2s",two:1,s:[one("7.6"),one("7.6")],ike:"2",auth:"psk",ca:"",p1:[["aes256gcm","prfsha384"]],dh:["20"],pqc:"",life:"86400",dpd:"on-idle",dr:"3",di:"20",natt:"enable",tr:"udp",port:"4500",fesp:0,fe:0,fi:0,nov:0,nid:"",
    p2:[["aes256gcm",""]],pfs:1,same:1,dh2:["20"],life2:"43200",auto:1,replay:1,sel:"pair",route:1,pol:1,mss:0,tun:0,tnet:"10.255.0.0/24",asn:"65000",c1:"",c2:"",dns:"",grp:"",split:1}}
  function one(os){return{os:os||"7.6",name:"",ip:"",wan:"",lan:"",nets:"",lid:"",cert:""}}
  /* what was kept in the browser may come from an older page or be edited by hand: only known fields with known values pass */
  function safe(o){
    var f=fresh();if(!o||typeof o!=="object")return f;
    var str=function(x){return typeof x==="string"?x.slice(0,2000):""},pick=function(k,a){if(a.indexOf(o[k])>-1)f[k]=o[k]},pairs=function(a,T){return Array.isArray(a)?a.filter(function(p){return Array.isArray(p)&&has(T,p)}).slice(0,4).map(function(p){return[p[0],p[1]]}):[]},grp=function(a){return Array.isArray(a)?DH.filter(function(d){return a.indexOf(d)>-1}):[]};
    pick("t",["s2s","dial","hub","client"]);pick("ike",["1","2"]);pick("auth",["psk","cert"]);pick("pqc",["","512","768","1024"]);pick("dpd",["on-idle","on-demand","disable"]);pick("natt",["enable","disable","forced"]);pick("tr",["udp","auto","tcp"]);pick("sel",["pair","any"]);
    ["two","fesp","fe","fi","nov","pfs","same","auto","replay","route","pol","mss","tun","split"].forEach(function(k){if(k in o)f[k]=o[k]?1:0});
    ["ca","life","dr","di","port","nid","life2","tnet","asn","c1","c2","dns","grp"].forEach(function(k){if(typeof o[k]==="string")f[k]=str(o[k])});
    var a=pairs(o.p1,P1);if(a.length)f.p1=a;a=pairs(o.p2,P2);if(a.length)f.p2=a;a=grp(o.dh);if(a.length)f.dh=a;a=grp(o.dh2);if(a.length)f.dh2=a;
    if(Array.isArray(o.s)&&o.s.length>1)f.s=o.s.slice(0,9).map(function(x){x=x&&typeof x==="object"?x:{};var y=one(OS.indexOf(x.os)>-1?x.os:"7.6");["name","ip","wan","lan","nets","lid","cert"].forEach(function(k){y[k]=str(x[k])});return y});
    if(f.t!=="hub")f.s=f.s.slice(0,2);fit(f);return f;
  }

  /* ---------- reading a config ----------
     Takes the output of show or show full-configuration and returns the tunnels found, ready to fill in the form */
  function tree(x){
    var r=Object.create(null),st=[r];
    String(x).replace(/\r/g,"").split("\n").forEach(function(l){
      /* a real line is short. The limit keeps a file made to be slow from freezing the page */
      l=l.trim();if(!l||l.length>4000)return;if(l.slice(-4)==="<---")l=l.slice(0,-4).trim();var m=/^(config|edit|set|unset|next|end)(?:\s+(\S.*))?$/.exec(l);if(!m)return;m[2]=m[2]||"";var c=st[st.length-1],k;
      if(m[1]==="config"||m[1]==="edit"){k=(m[1]==="edit"?"=":"")+m[2].replace(/^"(.*)"$/,"$1");if(typeof c[k]!=="object")c[k]=Object.create(null);st.push(c[k])}
      else if(m[1]==="next"||m[1]==="end"){if(st.length>1)st.pop()}
      else if(m[1]==="set"){k=/^(\S+)\s*(.*)$/.exec(m[2]);if(k)c[k[1]]=k[2]}
    });return r;
  }
  var uq=function(x){return x===undefined?"":String(x).replace(/^"(.*)"$/,"$1").replace(/\\(["\\])/g,"$1")};
  function read(x){
    var r=tree(x),p=r["vpn ipsec phase1-interface"]||{},p2=r["vpn ipsec phase2-interface"]||{},O=[];
    Object.keys(p).forEach(function(k){
      if(k.charAt(0)!=="="||typeof p[k]!=="object")return;var a=p[k],nm=k.slice(1),f=fresh(),me=f.s[0],o=f.s[1];
      var pr=function(z,T){return uq(z).split(/\s+/).map(function(y){var m=/^([a-z0-9]+?)(?:-(\w+))?$/.exec(y);return m?[m[1],m[2]||""]:["",""]}).filter(function(y){return has(T,y)}).slice(0,4)};
      me.name=nm;me.wan=uq(a.interface);me.lid=uq(a.localid);o.lid=a.peertype==="one"?uq(a.peerid):"";
      f.t=a.type==="dynamic"?a["auto-discovery-sender"]==="enable"?"hub":a["mode-cfg"]==="enable"?"client":"dial":"s2s";
      if(a["ike-version"])f.ike=a["ike-version"]==="1"?"1":"2";
      var g=pr(a.proposal,P1);if(g.length)f.p1=g;g=uq(a.dhgrp).split(/\s+/).filter(function(d){return DH.indexOf(d)>-1});if(g.length){f.dh=g;f.dh2=g}
      if(/^\d+$/.test(a.keylife||""))f.life=a.keylife;if(/^(on-idle|on-demand|disable)$/.test(a.dpd||""))f.dpd=a.dpd;if(/^\d+$/.test(a["dpd-retrycount"]||""))f.dr=a["dpd-retrycount"];if(/^\d+$/.test(a["dpd-retryinterval"]||""))f.di=a["dpd-retryinterval"];
      if(/^(enable|disable|forced)$/.test(a.nattraversal||""))f.natt=a.nattraversal;
      if(a["network-overlay"]==="enable"){f.nov=1;f.nid=uq(a["network-id"])}
      f.fe=a["fec-egress"]==="enable"?1:0;f.fi=a["fec-ingress"]==="enable"?1:0;f.fesp=a["fortinet-esp"]==="enable"?1:0;
      if(a.authmethod==="signature"){f.auth="cert";me.cert=uq(a.certificate)}
      if(IP.test(a["remote-gw"]||"")&&a["remote-gw"]!=="0.0.0.0")o.ip=a["remote-gw"];if(IP.test(a["local-gw"]||"")&&a["local-gw"]!=="0.0.0.0")me.ip=a["local-gw"];
      if(IP.test(a["ipv4-start-ip"]||"")&&f.t==="client"){f.c1=a["ipv4-start-ip"];f.c2=uq(a["ipv4-end-ip"]);f.grp=uq(a.authusrgrp)}
      /* the version shows in the names it uses */
      var t=a.transport,os=/^ml-/.test(a.addke1||"")?"8.0":a.addke1||a["auto-transport-threshold"]||t==="auto"?"7.6":t||a["fallback-tcp-threshold"]?"7.4":"";
      f.tr=t==="tcp"?"tcp":t==="auto"||t==="udp-fallback-tcp"?"auto":"udp";if(os)me.os=o.os=os;
      Object.keys(PQC).forEach(function(z){if(PQC[z].indexOf(uq(a.addke1).split(/\s+/)[0])>-1)f.pqc=z});
      var L=[],R=[],any=false,first=true,put=function(A,z){z=z&&net(z);if(!z||!z.b)return false;if(A.indexOf(z.t)<0)A.push(z.t);return true};
      Object.keys(p2).forEach(function(z){var b=p2[z];if(typeof b!=="object"||uq(b.phase1name)!==nm)return;
        if(first){first=false;g=pr(b.proposal,P2);if(g.length)f.p2=g;f.pfs=b.pfs==="disable"?0:1;g=uq(b.dhgrp).split(/\s+/).filter(function(d){return DH.indexOf(d)>-1});if(g.length){f.dh2=g;f.same=g.join()===f.dh.join()?1:0}if(/^\d+$/.test(b.keylifeseconds||""))f.life2=b.keylifeseconds;f.replay=b.replay==="disable"?0:1;f.auto=b["auto-negotiate"]==="disable"?0:1}
        if(!put(L,b["src-subnet"]))any=true;put(R,b["dst-subnet"])});
      me.nets=L.join(", ");o.nets=R.join(", ");if(any&&f.t==="s2s")f.sel="any";
      if(os)me.os=os;fit(f);O.push({name:nm,v:f,enc:/^ENC /.test(a.psksecret||"")});
    });
    return O;
  }
  return{OS:OS,P1:P1,P2:P2,DH:DH,PQC:PQC,make:make,text:text,can:can,fit:fit,fresh:fresh,one:one,safe:safe,read:read,secret:secret,strength:strength,net:net,nets:nets,isIP:function(x){return IP.test(x)},weakP:weakP,weakD:weakD,aead:aead,prop:prop,clean:clean};
})();
if(typeof module!=="undefined")module.exports=VPN;
