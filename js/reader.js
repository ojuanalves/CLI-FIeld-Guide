/* reads addresses, ports and interfaces out of free text. Used by the search and by the notes */
"use strict";
/* ---------- reader ----------
   Two steps. 1) cut() turns the text into tokens: address, number, protocol, service, interface, arrow, key, word.
   2) READ.query() (search) and READ.note() (notes) give each token its place in the flow.
   It knows nothing about the page: text in, plain objects out. Nothing leaves the browser.

   What it understands, in English and Portuguese:
     10.0.0.5 192.168.0.9 5443 VLAN_10            the number after the two addresses is the destination port
     10.0.0.5 192.168.0.9 51000 443 6 VLAN_10     source port, destination port, protocol, interface
     10.0.0.5 0 192.168.0.9 5443 6 VLAN_10        the order of iprope lookup, with or without the command in front
     10.0.0.5:51000 -> 192.168.0.9:443            debug flow and session list
     10.0.0.5.51000 -> 192.168.0.9.443            sniffer
     srcip=... srcport=... dstip=... dstport=...  logs
     origem 10.0.0.5, destino 192.168.0.9, porta 443
     grupo GG_VPN, group "VPN Users" "AD-01"      the user group, and its LDAP server
     10[.]0[.]0[.]5                               addresses written so that they are not clickable
   And what fingers do in a hurry: 10 . 0. 0 .5, 10[.0[.0[.5, 10,0,0,5, 10..0.0.5, 010.000.000.005, 1O.0.0.5, 192 168 0 10,
   10 ponto 0 ponto 0 ponto 5, 10.0.0.5 : 443, 10.0.0.5/443, 443 / tcp, tpc 443, porta443, prota 443, orgem, detsino */
var READ=(function(){
var OCT="(?:25[0-5]|2[0-4]\\d|1?\\d?\\d)",IPV=new RegExp("^"+OCT+"(?:\\."+OCT+"){3}$");
var PORTS={https:[443,"tcp"],http:[80,"tcp"],ssh:[22,"tcp"],rdp:[3389,"tcp"],smb:[445,"tcp"],ldap:[389,"tcp"],ldaps:[636,"tcp"],smtp:[25,"tcp"],ftp:[21,"tcp"],telnet:[23,"tcp"],mysql:[3306,"tcp"],mssql:[1433,"tcp"],dns:[53,"udp"],ntp:[123,"udp"],snmp:[161,"udp"],sip:[5060,"udp"],syslog:[514,"udp"],radius:[1812,"udp"]};
var PNUM={tcp:"6",udp:"17",icmp:"1",gre:"47",esp:"50"},PNAME={6:"tcp",17:"udp",1:"icmp",47:"gre",50:"esp"};
var KNOWN={};Object.keys(PORTS).forEach(function(k){KNOWN[PORTS[k][0]]=1});
/* names of interfaces. Short prefixes need the number right after them, so "srv01" is not an interface */
var IFACE=/^(?:port\d+|(?:x|s|ha|lo|vl)\d[\w.\-]*|(?:wan|lan|dmz|vlan|internal|mgmt|lag|agg|lacp|bond|loopback|npu|ppp|wwan|fortilink|eth|tun|vpn|ipsec|sdwan)(?:\d[\w.\-]*|[-_.][\w.\-]*)|wan|lan|dmz|mgmt|internal|fortilink|ssl\.\w+)$/i;
var VLAN=/\bvlan([ _.\-]*)(\d{1,4})(?!\d)/gi;

/* ---------- 1. tokens ---------- */
var STRICT=/(\d{1,3}(?:\.\d{1,3}){3})(?!\d)/y;
/* between two parts of a careless address: spaces, brackets and quotes around a dot, a repeated dot, a comma, or the word */
var JUNK="(?:[^\\S\\n]|[\\u200b-\\u200d\\u2060\\u00ad\\[\\](){}\"'`\\\\*]){0,6}",SEP=JUNK+"(?:[.\\uff0e\\u3002\\uff61\\u00b7\\u2022]{1,3}|[,;]|dot|ponto|punto)"+JUNK,PART="[\\dOolI]{1,3}";
var LOOSE=new RegExp("("+PART+"(?:"+SEP+PART+"){3})(?![\\dOolI]*\\d)","iy"),SPLIT=new RegExp(SEP,"i"),PLAIN=/(\d{1,3})([-_:]| {1,3})(\d{1,3})\2(\d{1,3})\2(\d{1,3})(?!\d|[-_:]\d)/y;
var RUN=/[\p{L}\d_][\p{L}\d_.\-\/]*/uy,NRUN=/\d[\p{L}\d_.:\-\/]*/uy,ARROW=/<[-=]+>|[⇄↔]|[-=~](?:[ \t]?[-=~])*[ \t]?>+|>+|[→⇒➔➜»]|<+[ \t]?[-=~]+|[←«]/y,HOLE=/<[\w \-]+>/y;
var flat=function(s){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")};
var okPort=function(n){return +n<65536};
/* 255.255.255.0 -> 24, anything that is not a mask -> -1 */
function bits(ip){var b=ip.split(".").map(function(o){return(+o+256).toString(2).slice(1)}).join("");return /^1+0*$/.test(b)?b.replace(/0/g,"").length:-1}

/* the address starting at i, or null: [clean address, length, was it careless] */
function address(s,i){
  var m,q,b=s.slice(Math.max(0,i-14),i);STRICT.lastIndex=LOOSE.lastIndex=PLAIN.lastIndex=i;
  if(/[\d.]$/.test(b)||/(?:^|\W)v$/i.test(b))return null;
  if((m=STRICT.exec(s))&&(q=octets(m[1].split("."))))return[q,m[0].length,q!==m[1]];
  if((m=LOOSE.exec(s))&&(q=octets(m[1].split(SPLIT)))){
    var after=s.slice(i+m[0].length);
    /* "1. 10.0.0.5" is an item of a list, and "10, 20, 30, 40" is a list of numbers */
    if(/^\s*\.\s*\d{1,3}(?!\d)/.test(after))return null;
    if(!/[.\uff0e\u3002\uff61\u00b7\u2022]|dot|ponto|punto/i.test(m[1])&&(!inside(q)||/^\s*,\s*\d/.test(after)||/,\s/.test(m[1])||/(?:vlans?|ports?|portas?|ids?)\W*$/i.test(b)))return null;
    return[q,m[0].length,true];
  }
  if((m=PLAIN.exec(s))&&(q=octets([m[1],m[3],m[4],m[5]]))&&inside(q)&&!(/^ /.test(m[2])&&m[1]==="10"))return[q,m[0].length,true];
  return null;
}
/* letters that look like digits, zeros on the left */
function octets(p){var o=p.map(function(x){return x.replace(/o/gi,"0").replace(/[li]/gi,"1").replace(/^0+(?=\d)/,"")}).join(".");return p.some(function(x){return/\d/.test(x)})&&IPV.test(o)?o:""}
var inside=function(ip){return /^(10|192\.168|172\.(1[6-9]|2\d|3[01]))\./.test(ip)};

/* words that say what comes next. r: s source, d destination. a: what the value is. w: weak, holds only for the very next thing */
var ROLE_S="src|source|origem|orig|origin|client|cliente|clients|clientes|usuario|user|maquina|estacao|pc|local|s",ROLE_D="dst|dest|destination|destino|servidor|server|srv|alvo|target|site|remote|remota|remoto|d";
var ATTR={ip:"ip",addr:"ip",addr4:"ip",address:"ip",endereco:"ip",port:"port",ports:"port",porta:"port",portas:"port",intf:"intf",iface:"intf",interface:"intf",proto:"proto",protocol:"proto",protocolo:"proto"};
var KEY=new RegExp("^(?:("+ROLE_S+")|("+ROLE_D+"))?[-_]?("+Object.keys(ATTR).join("|")+")?$"),WEAK={from:"s",de:"s",da:"s",do:"s",to:"d",para:"d",pra:"d"};
/* articles and verbs in the middle: "a porta de destino é a 443" */
var FILL=/^(o|a|os|as|e|eh|is|are|the|and|na|no|nas|nos|sera|seria|numero|number|num|n|nr|igual|equals|at|on|any)$/;
/* the usual typing mistakes. Long words accept one wrong, missing or swapped letter */
var TYPO={tpc:"tcp",ctp:"tcp",tcpp:"tcp",upd:"udp",dup:"udp",udpp:"udp",icpm:"icmp",imcp:"icmp",htps:"https",htpps:"https",hhtps:"https",htttps:"https",httsp:"https",htp:"http",htpp:"http",hhtp:"http",shh:"ssh",sssh:"ssh",rpd:"rdp",dsn:"dns",prot:"port",prt:"port",pota:"porta",poerta:"porta",scr:"src",dts:"dst"};
var LONG=["porta","portas","origem","destino","source","destination","interface","servidor","server","cliente","client","usuario","protocolo","protocol"];
function near(a,b){
  if(a===b)return true;var i=0,x=a.length,y=b.length;if(Math.abs(x-y)>1)return false;while(a[i]===b[i])i++;
  if(x===y)return a.slice(i+1)===b.slice(i+1)||a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2);
  return x>y?a.slice(i+1)===b.slice(i):a.slice(i)===b.slice(i+1);
}
function fixed(l){
  if(TYPO.hasOwnProperty(l))return TYPO[l];if(l.length<5||!/^[a-z]+$/.test(l)||keyOf(l))return l;
  return LONG.filter(function(w){return w[0]===l[0]&&near(l,w)})[0]||l;
}
function keyOf(l){
  if(WEAK.hasOwnProperty(l))return{r:WEAK[l],a:"",w:1};if(/^acess/.test(l))return{r:"d",a:"",w:1};
  if(l==="via")return{r:"",a:"intf",w:1};if(l==="s"||l==="d")return null;
  var m=KEY.exec(l);return m&&(m[1]||m[2]||m[3])?{r:m[1]?"s":m[2]?"d":"",a:m[3]?ATTR[m[3]]:""}:null;
}
function cut(s){
  var T=[],i=0,line=0,m,at=function(re){re.lastIndex=i;return re.exec(s)},put=function(k,o,n){o.k=k;o.x=i;i+=n;o.y=i;o.line=line;o.raw=s.slice(o.x,i);T.push(o);return o};
  while(i<s.length){
    var c=s[i],prev=s[i-1]||"";
    if(c==="\n"){line++;i++;continue}
    if((/\d/.test(c)||/[lI]/.test(c)&&/^[\dOolI][\dOolI]?\D/.test(s.slice(i+1,i+4))&&!/[\p{L}\d_]/u.test(prev))&&(m=address(s,i))){
      var z=i+m[1],q,u=s.slice(z),o={ip:m[0],mask:"",port:"",df:m[2]?m[0]:""},
        /* .51000 at the end is how the sniffer writes the port; below 256 only next to an arrow, or it could be a version */
        dot=/^\.(\d{1,5})(?![\d.]*\d)/.exec(u);
      if(dot&&okPort(dot[1])&&(+dot[1]>255||/^\s*(?:[-=]*>|→)/.test(u.slice(dot[0].length))||/(?:>|→)\s*$/.test(s.slice(0,i)))){o.port=dot[1];z+=dot[0].length;o.tight=1}
      else if(/^\.\d/.test(u))z=0;
      else{
        if(q=/^[ \t]*\/[ \t]*(\d{1,5})(?![\d.]|[ \t]*\/)/.exec(u)){
          if(+q[1]<33){if(q[1]!=="32")o.mask="/"+q[1];z+=q[0].length;u=s.slice(z)}else if(okPort(q[1])){o.port=q[1];z+=q[0].length;u=""}}
        if((q=/^\]?:(\d{1,5})(?![\d:]|\.\d)/.exec(u))&&okPort(q[1])){o.port=q[1];z+=q[0].length;o.tight=1}
        else if((q=/^[ \t\])]*:[ \t]*(\d{1,5})(?=[ \t]*(?:$|[\n,;)\]]|[-=]*>|→|\/|tcp|udp|\d))/i.exec(u))&&okPort(q[1])){o.port=q[1];z+=q[0].length}
      }
      if(z){put("ip",o,z-i);continue}
    }
    if(m=at(HOLE)){i+=m[0].length;continue}
    if(m=at(ARROW)){put("arrow",{back:/^(?:<[-=]+|←)$/.test(m[0])},m[0].length);continue}
    if(/[\p{L}\d_]/u.test(c)&&(m=at(/\d/.test(c)?NRUN:RUN))){
      var w=m[0],cutAt=w.search(/(?:\d{1,3}\.){3}\d/);if(cutAt>0)w=w.slice(0,cutAt);w=w.replace(/[.\-\/:]+$/,"")||w[0];word(w);continue}
    i++;
  }
  function word(w){
    var l=fixed(flat(w)),m,rest=s.slice(i+w.length);
    /* 443 / tcp, and "1." at the start of a line, which only numbers the item */
    if(/^\d{1,5}$/.test(l)&&okPort(l)&&(m=/^[ \t]*[\/\-][ \t]*(tcp|udp)\b/i.exec(rest)))return put("svc",{port:String(+l),proto:m[1].toLowerCase(),sure:1},w.length+m[0].length);
    if(/^\d{1,2}$/.test(l)&&/^[.)][ \t]/.test(rest)&&/(?:^|\n)[ \t]*$/.test(s.slice(0,i)))return i+=w.length+1;
    /* porta443, port443. port3 is an interface */
    if((m=/^(porta|ports|portas|dport|sport|port(?=\d{3}))[-_]?(\d{1,5})$/.exec(l))&&okPort(m[2])){put("key",keyOf(m[1]==="ports"?"port":m[1]),w.length-m[2].length);return put("num",{v:String(+m[2])},m[2].length)}
    if(/^\d{1,5}$/.test(l)&&okPort(l))return put("num",{v:String(+l)},w.length);
    if((m=/^(\d{1,5})\/(tcp|udp)$/.exec(l))&&okPort(m[1]))return put("svc",{port:String(+m[1]),proto:m[2],sure:1},w.length);
    if((m=/^(tcp|udp)[\/\-_]?(\d{1,5})$/.exec(l))&&okPort(m[2]))return put("svc",{port:String(+m[2]),proto:m[1],sure:1},w.length);
    if(PNUM.hasOwnProperty(l)){
      /* tcp 443, tcp:443 */
      if((m=/^[ \t]*[:=\/\-]?[ \t]*(\d{1,5})(?![\w:\/]|\.\d)/.exec(rest))&&/^(tcp|udp)$/.test(l)&&okPort(m[1])&&+m[1])return put("svc",{port:String(+m[1]),proto:l,sure:1,pair:1},w.length+m[0].length);
      return put("proto",{v:l},w.length)}
    if(PORTS.hasOwnProperty(l))return put("svc",{port:String(PORTS[l][0]),proto:PORTS[l][1],name:l},w.length);
    /* "VLAN 10" is one name */
    if(/^(vlan|wan|dmz|internal)[-_.]?$/.test(l)&&(m=/^[ \t]*([-_]?)[ \t]*(\d{1,4})(?![\d.])/.exec(rest))&&(l.indexOf("vlan")===0||+m[2]<17))return put("intf",{v:w+m[1]+m[2]},w.length+m[0].length);
    if(IFACE.test(w))return put("intf",{v:w},w.length);
    if(m=keyOf(l))return put("key",m,w.length);
    put(FILL.test(l)?"fill":"word",{v:w,l:l},w.length);
  }
  /* address followed by its mask, and the zeros and broadcasts that FortiOS prints around a session */
  var real=T.filter(function(t){return t.k==="ip"&&!/^(0|255)\./.test(t.ip)}).length;
  return T.filter(function(t,n){
    if(t.k!=="ip")return true;var p=T[n-1],b;
    if(/^255\./.test(t.ip)&&p&&p.k==="ip"&&!p.mask&&p.line===t.line&&(b=bits(t.ip))>0){if(b<32)p.mask="/"+b;return false}
    return !(real&&/^(0|255)\./.test(t.ip));
  });
}

/* ---------- user group ----------
   grupo GG_VPN, group: "VPN Users", CN=VPN Users,OU=TI,DC=acme,DC=local, and the end of iprope lookup: policy group "A" "LDAP server".
   A name with the usual prefix (GG_, GRP-, SG_) needs no word in front. The place it takes becomes spaces, so nothing else is read inside it */
var GW=/(^|[^\p{L}\d_-])(?:user[-_ ]?|ldap[-_ ]?|ad[-_ ]?)?(?:grupos?|groups?|grp|gurpo|gruop|memberof)(?![\p{L}\d_])[ \t]*(?:(?:do|de|no|in|of|the|o|ldap|ad|usuarios?|users?)[ \t]+)*[:=]?[ \t]*/giu,
  GP=/(^|[^\p{L}\d_.\-"\\])((?:GG|GRP|GRUPO|SG|GL|DL|AD|LDAP)[-_][\p{L}\d][\p{L}\d_.\-]*)/gu,
  DN=/^CN=([^,\n"]+)(?:,[ \t]*(?:CN|OU|DC|O)=[^,\n"]+)*/i,NOTG=/^(?:policy|politica|origem|destino|source|destination|ip|porta|port|id|por|para|com|sem|que|e|and|or|ou|is|was|foi|nao|not|vpn|ipsec|ssl|srcip|dstip|by|diag\w*|config)$/;
function groups(s){
  var G=[],m,w,q,o=s,hide=function(a,b){o=o.slice(0,a)+o.slice(a,b).replace(/[^\n]/g," ")+o.slice(b)};
  /* the server: a second name in quotes, or "ldap SRV" near it */
  var srv=function(at,g){var r=s.slice(at),k=/^[ \t]*,?[ \t]*(?:(?:no|on|at|in|via|do|from)[ \t]+)?(?:(?:ldap|radius|tacacs)?[-_ ]?(?:server|servidor|srv)|ldap|radius)?[ \t]*[:=]?[ \t]*(["'\u201c\u201d])([^"'\u201c\u201d\n]{1,60})["'\u201c\u201d]/i.exec(r)||/^[ \t]*,?[ \t]*(?:(?:no|on|at|in|via|do|from)[ \t]+)?(?:(?:ldap|radius|tacacs)[-_ ]?(?:server|servidor)?|(?:server|servidor)[-_ ](?:ldap|radius))[ \t]*[:=]?[ \t]*()([\p{L}][\p{L}\d_.\-]{1,60})/iu.exec(r);if(k){g.srv=k[2];g.y=at+k[0].length}};
  GW.lastIndex=0;
  while(m=GW.exec(s)){
    var a=m.index+m[1].length,b=m.index+m[0].length,r=s.slice(b),n=0;w="";
    if(q=/^(["'\u201c\u201d])([^"'\u201c\u201d\n]{1,120})["'\u201c\u201d]/.exec(r)){w=q[2];n=q[0].length}
    else if(q=DN.exec(r)){w=q[1];n=q[0].length}
    else if((q=/^[\p{L}\d][\p{L}\d_.\-@\\]*/u.exec(r))&&(q[0]=q[0].replace(/[.\-]+$/,""))&&/\p{L}/u.test(q[0])&&!NOTG.test(flat(q[0]))&&!keyOf(flat(q[0]))&&!IPV.test(q[0])){w=q[0];n=w.length}
    if(!w)continue;if(q=DN.exec(w))w=q[1];
    var g={v:w.replace(/^.*\\/,"").trim(),srv:"",x:a,y:b+n};
    srv(g.y,g);hide(g.x,g.y);G.push(g);GW.lastIndex=g.y;
  }
  GP.lastIndex=0;while(m=GP.exec(o)){var h={v:m[2].replace(/[.\-]+$/,""),srv:"",x:m.index+m[1].length,y:m.index+m[0].length};srv(h.y,h);hide(h.x,h.y);G.push(h)}
  G.sort(function(p,n){return p.x-n.x});return{s:o,g:G};
}

/* ---------- 2. meaning ---------- */
/* loose numbers after the last address: [port], [source port, port], and the protocol number at the end */
function places(N,sport){
  var o={sport:sport||"",port:"",proto:"",rest:[]};N=N.slice();
  if(N.length>1&&PNAME[N[N.length-1]]&&(N.length<4))o.proto=PNAME[N.pop()];
  if(N.length>1&&!sport)o.sport=N.shift();
  if(N.length)o.port=N.shift();o.rest=N;return o;
}
var none=function(p){return +p?String(+p):""};
/* gives a role to every address, and a port, protocol or interface to every value that has a key next to it.
   u marks what was used, so that the search can show what is left */
function roles(T){
  var r="",a="",weak=0,far=0,line=0;
  T.forEach(function(t,i){
    var p=T[i-1];
    if(t.k==="fill")return;
    if(t.k==="key"){
      if(t.line!==line&&!t.w&&t.a!=="ip")r=a="";
      /* "porta de origem", "source port": the strong word decides, the weak one only fills an empty place */
      if(t.r&&(!r||!t.w||weak)){r=t.r;weak=t.w||0}if(t.a)a=t.a;far=0;line=t.line;return}
    if(t.k==="arrow"){r=t.back?"s":"d";a="";weak=1;far=0;t.dir=1;line=t.line;return}
    if(t.k==="word"){if(a==="intf"&&t.line===line){t.k="intf";t.side=r;t.key=1;r=a="";return}
      /* "servidor SRV-APP 10.0.0.9": a name may sit between the role and the address */
      if(weak||a==="port"||++far>2||t.line!==line)r=a="";return}
    if(t.k==="ip"){t.role=r;t.arrow=!!(p&&p.k==="arrow");t.keyed=!!r&&!weak;r=a="";far=0;return}
    if(t.k==="num"){if(a==="port"){t.at=r&&!weak?r:"p";t.soft=r}else if(a==="proto"&&PNAME[t.v]){t.k="proto";t.v=PNAME[t.v];t.key=1}r=a="";return}
    if(t.k==="intf"){t.side=r;t.key=a==="intf"||!!r;r=a="";return}
    r=a="";
  });
  return T;
}
/* port, protocol and interface written with a name, in these tokens */
function attrs(T){
  var o={sport:"",port:"",proto:"",intf:""},f=function(t){return T.filter(t)[0]},q;
  /* "da porta 51000 para a porta 443" */
  var P=T.filter(function(t){return t.k==="num"&&t.at==="p"});if(P.length===2&&P[0].soft==="s"&&P[1].soft==="d"){P[0].at="s";P[1].at="d"}
  if(q=f(function(t){return t.k==="num"&&t.at==="s"}))o.sport=q.v;
  if(q=f(function(t){return t.k==="num"&&t.at==="d"})||f(function(t){return t.k==="svc"&&t.sure})||f(function(t){return t.k==="num"&&t.at==="p"})||f(function(t){return t.k==="svc"})){o.port=q.port||q.v;o.proto=q.proto||""}
  if(q=f(function(t){return t.k==="proto"}))o.proto=o.proto||q.v;
  if(q=f(function(t){return t.k==="intf"&&t.side==="s"})||f(function(t){return t.k==="intf"&&t.side!=="d"&&t.key})||f(function(t){return t.k==="intf"&&t.side!=="d"}))o.intf=q.v;
  o.any=!!(o.port||o.sport||o.proto);return o;
}
/* a captured answer (server port to a high port) is the same conversation: written from the client's side */
function reply(f){return f.tight&&f.s&&f.d&&(+f.sport<1024||KNOWN[f.sport])&&+f.sport>0&&+f.port>=1024&&!KNOWN[f.port]}

/* one line typed in the search: at most one flow, and the words that are left */
function query(q){
  var gr=groups(q),T=roles(cut(gr.s)),I=T.filter(function(t){return t.k==="ip"});if(!I.length)return null;
  var A=I[0],B=I[1],two=!!B,o=attrs(T),i1=T.indexOf(B),mid=[],end=[],words=[],flip=two&&(A.role==="d"&&!A.arrow||B.role==="s");
  T.forEach(function(t,i){
    if(t.k==="num"&&!t.at)(two&&i>T.indexOf(A)&&i<i1?mid:end).push(t.v);
    else if(t.k==="word"&&!(/^(diag\w*|firewall|lookup|policy)$/.test(t.l)&&/iprope/i.test(q)))words.push(t.v);
    else if(!two&&(t.k==="key"&&!t.w&&t.r&&!t.a||t.k==="proto"&&!/^(tcp|udp)$/.test(t.v)||t.name==="telnet"))words.push(t.raw);
  });
  if(!two){if(o.proto&&!/^(tcp|udp)$/.test(o.proto))o.proto="";if(T.some(function(t){return t.name==="telnet"})&&o.port==="23"){o.port="";o.proto=""}}
  var named=o.port,own=two?B.port:A.port,p=places(end,two&&(A.port||mid[0]||o.sport)||(!two?"-":""));
  var port=own||(T.some(function(t){return t.at||t.sure})?named:"")||p.port||named||(two?"":mid[0])||"",sport=(two?A.port||mid[0]:"")||o.sport||(p.sport==="-"?"":p.sport),proto=o.proto||p.proto;
  /* only one number, between the two addresses: "10.0.0.5 443 192.168.0.9" */
  if(two&&!port&&mid.length&&+mid[0]&&!A.port){port=mid[0];sport=o.sport}
  if(port&&port!==named&&!T.some(function(t){return t.k==="proto"||t.sure||t.pair})&&own&&!p.proto)proto=proto&&T.some(function(t){return t.name})?proto:p.proto;
  words=words.concat(mid.slice(1),p.rest);if(/^(icmp|gre|esp)$/.test(proto))port=sport="";
  if(flip){I=[B,A].concat(I.slice(2));if(A.port||B.port){port=A.port;sport=B.port}}
  return{ips:I.map(function(t){return{ip:t.ip,mask:t.mask}}),sport:none(sport),port:none(port),proto:proto,intf:o.intf,group:gr.g.length?gr.g[0].v:"",server:gr.g.length?gr.g[0].srv:"",words:words};
}

/* what the note is about, to put the right command first */
var TOPIC={
  vpn:/\b(vpn|ipsec|ike|tunel|tunnel|peer|phase ?[12]|fase ?[12])\b/, bgp:/\b(bgp|vizinho|neighbor|as ?\d{4,})\b/, block:/bloque|negad|\bdrop|\bdeny|denied|blocked|nao (acessa|conecta|abre|passa|funciona)|sem acesso|not working|can.?t (access|connect|reach)/,
  route:/\b(rota|rotas|route|routing|gateway|gw)\b/, reach:/\b(ping|icmp|lent[oa]|lentidao|perda|loss|slow|latenc\w*|instave\w*|nao responde|timeout|offline)\b/, arp:/\b(arp|mac)\b/, log:/\blogs?\b/, dns:/\bdns\b/
};
/* loose numbers right after an address. In a note, a number counts only when the rest of the line is also about the flow:
   "10.0.0.5 192.168.0.9 5443 VLAN_10" yes, "10.0.0.5 64 bytes" no */
function tail(T,i,s){
  var N=[],n=0,line=T[i].line,pr="";
  for(var j=i+1;j<T.length&&T[j].line===line;j++){var t=T[j];
    if(t.k==="num"&&!t.at&&N.length<3){N.push(t.v);n++}
    else if(t.k==="proto"){pr=t.v;n++}
    else if(t.k==="intf"||t.k==="key"&&(t.a==="intf"||t.w))n++;
    else if(t.k==="ip"||t.k==="arrow")return{N:[],pr:""};
    else return N.length>1||n&&/[(#\/\-]\s*$/.test(s.slice(T[j-1].y,t.x))?{N:N,pr:pr}:{N:[],pr:""}}
  return{N:N,pr:pr};
}
/* a whole note: one flow for each pair of addresses, plus the VLAN names */
function note(txt){
  var F=[],at=0;
  txt.split(/(\n[ \t]*\n)/).forEach(function(b,n){
    if(n%2){at+=b.length;return}
    var gr=groups(b),T=roles(cut(gr.s)),M=[],c=null,last=null;
    T.forEach(function(t,i){
      if(t.k!=="ip")return;var ip=t.ip+t.mask,r=t.role;
      if(!r&&c&&c.s&&!c.d&&last.line===t.line)r="d";
      if(r==="d"&&c&&!c.d&&c.s!==ip&&c.s){
        c.d=ip;c.g=0;c.tight=last.tight&&t.tight;
        var m=T.slice(T.indexOf(last)+1,i).filter(function(q){return q.k!=="arrow"});if(m.length===1&&m[0].k==="num"&&!m[0].at)c.mid=m[0].v;
        if(t.port)c.port=t.port}
      else if(r==="s"&&c&&c.s&&!c.d&&t.arrow&&c.g){c.d=c.s;c.port=c.sport||"";c.s=ip;c.sport=t.port;c.g=0}
      else if(r==="s"&&c&&c.d&&!c.s){c.s=ip;if(t.port)c.sport=t.port}
      else{c={s:r==="d"?"":ip,d:r==="d"?ip:"",any:"",g:!r,x:at+t.x,i:i,line:t.line,df:[]};c[r==="d"?"port":"sport"]=t.port;M.push(c)}
      if(t.df)c.df.push(t.df);c.y=at+t.y;c.end=t.line;last=t;
      if(!t.port){var q=tail(T,i,b);if(q.N.length||q.pr){c.N=q.N;c.pr=q.pr}}
    });
    if(!M.length){at+=b.length;return}
    var low=flat(b),tg={};for(var g in TOPIC)if(TOPIC[g].test(low))tg[g]=1;
    /* every flow owns the text from its first line to the next flow; what comes before the first one is for all */
    var from=M.map(function(f,k){if(k&&M[k-1].end===f.line)return f.i;for(var j=f.i;j>0&&T[j-1].line===f.line;)j--;return j});
    var own=M.map(function(f,k){return attrs(T.slice(from[k],k+1<M.length?from[k+1]:T.length))}),lead=attrs(T.slice(0,from[0])),E=M[M.length-1];
    /* one port on its own line under several flows is for all of them too */
    var foot=M.length>1&&!own.slice(0,-1).some(function(a){return a.any})&&!attrs(T.slice(from[M.length-1]).filter(function(t){return t.line<=E.end})).any?own[M.length-1]:null,
      ifs=M.map(function(f,k){return own[k].intf||lead.intf||own[M.length-1].intf||own[0].intf});
    M.forEach(function(f,k){
      var a=own[k].any?own[k]:lead.any?lead:foot||own[k],two=f.s&&f.d,p=places(f.N||[],two?f.sport||f.mid||a.sport:"-"),hand=!!(f.N&&f.N.length);
      if(!two){f.port=f.port||f.sport;f.sport=""}
      f.port=none(f.port||p.port||a.port);f.sport=none(f.sport||f.mid||(two&&p.sport!=="-"?p.sport:"")||a.sport);f.proto=(hand?p.proto||f.pr||a.proto:a.proto)||f.pr||"";
      f.intf=ifs[k];
      if(reply(f)){var s=f.s;f.s=f.d;f.d=s;s=f.sport;f.sport=f.port;f.port=s;f.intf=""}
      if(f.g&&!f.d){f.any=f.s;f.s=""}
      if(/^(icmp|gre|esp)$/.test(f.proto))f.port=f.sport="";else if(!/^(tcp|udp)$/.test(f.proto))f.proto="";
      /* the group written with this flow, or the only one of the block */
      var gx=T[from[k]]?T[from[k]].x:0,gy=k+1<M.length?T[from[k+1]].x:b.length,ls=b.lastIndexOf("\n",gx)+1,g=gr.g.filter(function(z){return z.x>=(k?ls:0)&&z.x<gy})[0]||gr.g[0];
      F.push({group:g?g.v:"",server:g?g.srv:"",s:f.s,d:f.d,any:f.any,port:f.port,sport:f.sport,proto:f.proto,intf:f.intf,tg:tg,df:f.df,x:f.x,y:f.y,bx:at,by:at+b.length,k:[f.s,f.d,f.any,f.port,f.sport].join()});
    });
    at+=b.length;
  });
  F=F.filter(function(f,i){return F.findIndex(function(o){return o.k===f.k})===i});
  vlans(txt).forEach(function(v){F.push({vl:v.name,s:"",d:"",any:"",tg:{},x:v.x,y:v.y,k:v.name})});
  return F;
}
/* VLAN_100, VLAN.20, VLAN 122. A space becomes a dot, which in grep stands for any separator */
function vlans(s){
  var R=[],m;VLAN.lastIndex=0;
  while((m=VLAN.exec(s)))if(+m[2]>0&&+m[2]<4095){var v=m[0].replace(/\s+/g,".");if(!R.some(function(o){return o.name===v}))R.push({name:v,x:m.index,y:VLAN.lastIndex})}
  return R;
}
/* where each address is */
function spans(s){var I=cut(s).filter(function(t){return t.k==="ip"}).map(function(t){return[t.x,t.y]});return I.length?I.concat(groups(s).g.map(function(g){return[g.x,g.y]})):I}
/* the same text, with every address written the right way */
function refang(s){var o="",p=0;cut(s).forEach(function(t){if(t.k!=="ip"||!t.df)return;o+=s.slice(p,t.x)+t.ip+t.mask+(t.port?":"+t.port:"");p=t.y});return o+s.slice(p)}
/* private and shared ranges; and the ones that have no owner to look up */
function priv(ip){return /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.)/.test(ip)}
function pub(ip){return !priv(ip)&&!/^(0|127|22[4-9]|23\d|24\d|25[0-5])\.|^169\.254\.|^192\.0\.[02]\.|^198\.(1[89]|51\.100)\.|^203\.0\.113\./.test(ip)}
return{query:query,note:note,vlans:vlans,groups:function(s){return groups(s).g},refang:refang,spans:spans,priv:priv,pub:pub,ip:IPV,iface:IFACE,pnum:PNUM};
})();
var IPV=READ.ip;
