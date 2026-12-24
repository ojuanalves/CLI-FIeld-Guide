/* compares the two files of an upgrade snapshot and says only what got worse */
"use strict";
/* 1. cmpParse splits a file by command, from the prompt, the command alone on a line, or the ## titles of the snapshot.
   2. each check in CK reads its own output into something comparable. Version, uptime, clocks and counters are left out on purpose.
   3. a finding is [level, title, before, after, [why EN, why PT], next command]. Level 2 is critical, 1 is worth a look.
   Files are read here in the browser. Nothing is sent or kept. */
var CPID="compare-snapshots",CP={f:[null,null],r:null};
var CX={
 pre:["Before the upgrade"],post:["After the upgrade"],drop:["Drop the file here, or select it","Solte o arquivo aqui, ou selecione"],paste:["You can also paste the text with Ctrl+V","Também dá para colar o texto com Ctrl+V"],
 priv:["The files are read in this browser. They are not sent or saved.","Os arquivos são lidos neste navegador. Não são enviados nem salvos."],
 sw:["Swap the two files","Trocar os dois arquivos"],smp:["Try with a sample"],clr:["Clear"],rm:["Remove file","Remover arquivo"],
 crit:["Critical"],look:["Worth a look"],chk:["Checks compared"],
 sum4:["Something that worked before the upgrade is not the same now. Affected: {a}. Details below.","Algo que funcionava antes do upgrade não está igual agora. Afetado: {a}. Detalhes abaixo."],
 sum2:["What was up is still up. A few values changed and deserve a quick look.","O que estava no ar continua no ar. Alguns valores mudaram e merecem uma olhada."],
 sum0:["The files have commands in common, but none that this page analyzes.","Os arquivos têm comandos em comum, mas nenhum que esta página analisa."],
 noneP:["In the checks compared, nothing that was up in the first file is down in the second.","Nas verificações comparadas, nada que estava no ar no primeiro arquivo caiu no segundo."],
 left:["Left out because they always change: version, build, uptime, clocks, counters and sessions still climbing back. Policies and objects are compared only when both files have the whole config.","Ficaram de fora porque sempre mudam: versão, build, uptime, horários, contadores e sessões ainda voltando a subir. Políticas e objetos só são comparados quando os dois arquivos têm a configuração inteira."],
 cmp:["checks compared","verificações comparadas"],only:["Not in both files, so not compared: ","Não estão nos dois arquivos, então não foram comparadas: "],
 raw:["In both files, but this page does not analyze them: ","Estão nos dois arquivos, mas esta página não analisa: "],
 bad0:["No known command was found in this file. Save the whole session, with the commands and their output.","Nenhum comando conhecido foi encontrado neste arquivo. Salve a sessão inteira, com os comandos e as saídas."],
 bad1:["The two files have no command in common.","Os dois arquivos não têm nenhum comando em comum."],
 soon:["The second file was saved only {m} min after the boot. Tunnels, routes and sessions may still be coming up: run it again before deciding.","O segundo arquivo foi salvo só {m} min depois do boot. Túneis, rotas e sessões podem ainda estar subindo: rode de novo antes de decidir."],
 inv:["The files looked swapped, so they were put in order.","Os arquivos pareciam trocados, então foram colocados em ordem."],
 cp:["Copy report"],gone:["(not there)","(não aparece)"],big:["This file is larger than 40 MB.","Este arquivo tem mais de 40 MB."]
};
var cx=function(k){return CX[k][L]||CX[k][0]};
/* ---------- reading a file ---------- */
var CKC=SPA.reduce(function(o,id){[].concat(id==="sdsv"?["diagnose sys sdwan service4"]:SPI[id][2]).forEach(function(c){if(c!=="execute log filter category event")o.push([id,c.split(" ")])});return o},[]);
/* section names used by other snapshot scripts */
var CKT={"status":"status","performance":"perf","ha status":"ha","ha checksum":"hasum","session count":"sesc","routing table":"rt","physical interfaces":"phys","signature versions":"ver","crashlog":"crash","sd-wan health check":"sdhc","sd-wan service ipv4":"sdsv","ipsec tunnel summary":"ipsum","ipsec tunnel list":"iplist","ike gateway list":"ike","bgp summary":"bgp","bgp neighbors":"bgpn"};
function cmpCmd(x){
  var w=x.trim().split(/\s+/),best=null;if(!/^(get|diag|exec|show)/.test(w[0]))return null;
  CKC.forEach(function(q){var c=q[1];if(w.length>=c.length&&c.every(function(k,i){return w[i].length>1&&k.indexOf(w[i])===0||k===w[i]})&&(!best||c.length>best[1].length))best=q});
  return best&&best[0];
}
function cmpParse(raw){
  var S={},cur="",host="",T={};SPA.forEach(function(i){T[SPI[i][1].toLowerCase()]=i});Object.assign(T,CKT);
  raw=raw.replace(/\x1b\[[0-9;?]*[A-Za-z]/g,"").replace(/--More--\s*/g,"").replace(/[^\n]\x08/g,"").replace(/[\x08\x07]/g,"").replace(/\r+\n/g,"\n").replace(/\r/g,"\n");
  var stage=/##\s*BEFORE THE UPGRADE/.test(raw)?"pre":/##\s*AFTER THE UPGRADE/.test(raw)?"post":"";
  raw.split("\n").forEach(function(l){
    var m=/^\s*([\w.\-]*(?: \([^)]*\)){0,2}) ?[#$] ?(.*)$/.exec(l),x=m?m[2]:l,h=/^\s*#+\s*(.+?)\s*-{4,}\s*$/.exec(x)||/^\s*##\s*(.+?)\s*-{4,}\s*$/.exec(l);
    if(h){cur=T[h[1].toLowerCase()]||"";return}
    if(m&&/^\s*(get|diag|exec|show|config|end|exit|next|edit|set)/.test(x)||!m&&/^(get|diagnose|execute|show) [\w -]+$/.test(l)&&cmpCmd(l)){cur=cmpCmd(x)||"";if(m&&m[1]&&!host)host=m[1].replace(/ \(.*/,"");if(cur)S[cur]=S[cur]||"";return}
    if(m&&m[1]&&!x.trim()&&m[1]===host)return;
    if(cur)S[cur]=(S[cur]||"")+l+"\n";
  });
  var st=S.status||"",up=/Uptime:\s*(\d+) days?,\s*(\d+) hours?,\s*(\d+) minutes?/.exec(S.perf||"");
  return{s:S,host:(/Hostname:\s*(\S+)/.exec(st)||[])[1]||host,ver:(/Version:\s*\S+ v?([\d.]+),build(\d+)/.exec(st)||[]).slice(1),up:up?+up[1]*1440+ +up[2]*60+ +up[3]:null,stage:stage};
}
/* ---------- the checks ---------- */
var CW={
 ph1:["Phase 1 does not close. See if the peer answers on UDP 500 and 4500, then compare proposal and key.","A fase 1 não fecha. Veja se o peer responde em UDP 500 e 4500 e depois compare proposta e chave."],
 ph2:["Phase 1 is up and phase 2 is not. Compare networks, proposal and PFS of phase 2 on both ends.","A fase 1 está no ar e a fase 2 não. Compare redes, proposta e PFS da fase 2 nas duas pontas."],
 vpn:["The tunnel did not come back. Start with phase 1.","O túnel não voltou. Comece pela fase 1."],
 sel:["Part of the networks of this tunnel did not come back. It may only need traffic to start.","Parte das redes deste túnel não voltou. Às vezes só falta tráfego para iniciar."],
 dial:["Remote user or dial-up site that has not reconnected yet.","Usuário remoto ou site dial-up que ainda não reconectou."],
 def:["Without the default route there is no way out to the internet.","Sem a rota padrão não há saída para a internet."],
 rt:["These networks are no longer reachable by this path. See the link, tunnel or neighbor they came from.","Estas redes deixaram de ser alcançadas por este caminho. Veja o link, túnel ou vizinho de onde vinham."],
 rtc:["The traffic to these networks now takes another path. Confirm that it is the right one.","O tráfego para estas redes agora vai por outro caminho. Confirme se é o certo."],
 nb:["The neighbor is down, so its routes are gone. Test the path to it first.","O vizinho caiu, e as rotas dele sumiram. Teste primeiro o caminho até ele."],
 pfx:["The neighbor is up, but the number of routes it sends changed. It may still be loading, or a filter changed.","O vizinho está no ar, mas a quantidade de rotas que ele manda mudou. Pode ainda estar carregando, ou um filtro mudou."],
 rtn:["This path did not exist before and can pull traffic. Confirm that it is expected.","Este caminho não existia antes e pode atrair tráfego. Confirme se é esperado."],
 ipp:["The tunnel negotiated different parameters. Compare them with the other end.","O túnel negociou parâmetros diferentes. Compare com a outra ponta."],
 port:["The port lost link. Check cable, transceiver and the switch on the other side.","A porta perdeu link. Verifique cabo, transceiver e o switch do outro lado."],
 spd:["The port negotiated less than before. Set the same speed on both ends or change the cable.","A porta negociou menos que antes. Fixe a mesma velocidade nas duas pontas ou troque o cabo."],
 ipc:["The address of the interface changed.","O endereço da interface mudou."],
 cfg:["The new version refused this line, so that setting is no longer in the config. Redo it by hand.","A versão nova recusou esta linha, então esse ajuste não está mais na configuração. Refaça à mão."],
 obj:["This object was in the config and is not there anymore.","Este objeto estava na configuração e não está mais."],
 val:["Values that changed between the two versions. A changed default can change behavior.","Valores que mudaram entre as duas versões. Um padrão alterado pode mudar o comportamento."],
 has:["The members do not have the same config. Wait a few minutes; if it stays, recalculate the checksum on both.","Os membros não têm a mesma configuração. Espere alguns minutos; se continuar, recalcule o checksum nos dois."],
 ham:["A member left the cluster. There is no redundancy now.","Um membro saiu do cluster. Agora não há redundância."],
 hao:["HA is not working as before. See the state of each member.","O HA não está como antes. Veja o estado de cada membro."],
 hap:["The primary is another member now. Normal after an HA upgrade, unless override should have brought it back.","O primário agora é outro membro. Normal depois de um upgrade em HA, a não ser que o override devesse trazê-lo de volta."],
 mem:["The new version uses more memory. Close to the limit, the unit enters conserve mode and drops traffic.","A versão nova usa mais memória. Perto do limite, a unidade entra em conserve mode e derruba tráfego."],
 cpu:["The CPU is much busier than before. See the heaviest processes.","A CPU está bem mais ocupada que antes. Veja os processos mais pesados."],
 con:["The unit is protecting its memory and may refuse new sessions.","A unidade está protegendo a memória e pode recusar sessões novas."],
 cra:["This process crashed after the first file was saved. Look for it in the known issues of the new version.","Este processo travou depois do primeiro arquivo. Procure por ele nos known issues da versão nova."],
 sw:["The link is out of SD-WAN, and its rules use another one.","O link está fora do SD-WAN, e as regras dele usam outro."],
 swl:["The link is up, but losing packets.","O link está no ar, mas perdendo pacotes."],
 swr:["The rule now sends the traffic through another link.","A regra agora manda o tráfego por outro link."],
 svc:["It was connected before the upgrade and is not now.","Estava conectado antes do upgrade e agora não está."],
 fl:["If all switches are gone, see if the FortiLink interface survived the upgrade in the config errors.","Se todos os switches sumiram, veja nos erros de configuração se a interface FortiLink sobreviveu ao upgrade."],
 lic:["The contract does not show as valid. Run `execute update-now` and check again.","O contrato não aparece como válido. Rode `execute update-now` e confira de novo."],
 sig:["The database is older than before. The new image brings its own: run `execute update-now`.","A base está mais antiga que antes. A imagem nova traz a dela: rode `execute update-now`."],
 ntp:["The clock is not in sync. It affects certificates, tokens and logs.","O relógio não está sincronizado. Afeta certificados, tokens e logs."],
 dsk:["The log disk is not available anymore. Local logs and reports stop.","O disco de log não está mais disponível. Logs e relatórios locais param."],
 sen:["Hardware alarm that was not there before.","Alarme de hardware que não existia antes."],
 ses:["Far fewer sessions than before, more than an hour after the boot. Some users may be without access.","Bem menos sessões que antes, mais de uma hora depois do boot. Pode haver usuários sem acesso."],
 unk:["The new version does not accept this command.","A versão nova não aceita este comando."],
 unit:["The files are from different units. In HA, save both from the same member.","Os arquivos são de unidades diferentes. Em HA, salve os dois do mesmo membro."],
 vd:["This mode changed with the upgrade.","Este modo mudou com o upgrade."]
};
function cmpRun(P,Q){
  var F=[],p=P.s,q=Q.s,G=cx("gone"),has=function(k){return p[k]!==undefined&&q[k]!==undefined&&p[k].trim()!==""},add=function(l,t,a,b,w,n){F.push([l,t,a===undefined||a===""?G:a,b===undefined||b===""?G:b,CW[w],n||""])};
  /* every match of a pattern, as an object */
  var map=function(x,re,f){var o={},m;re.lastIndex=0;while((m=re.exec(x))){var k=f(m);if(k)o[k[0]]=k[1]}return o},kv=function(x,k){var m=new RegExp("^\\s*"+k+"\\s*:\\s*(.*?)\\s*$","mi").exec(x||"");return m?m[1]:""};
  /* up in the first file, not in the second */
  var lost=function(A,B,ok,t,w,n,l){Object.keys(A).forEach(function(k){if(ok(A[k])&&!(k in B&&ok(B[k])))add(l||2,t+" "+k,A[k],B[k],w,n)})};
  Object.keys(p).forEach(function(k){if(q[k]&&/(Unknown action|command parse error|Command fail)/i.test(q[k].slice(0,300))&&!/(Unknown action|command parse error|Command fail)/i.test(p[k].slice(0,300))){add(1,SPI[k][1],spCmd(SPI[k])[0],q[k].trim().split("\n")[0],"unk");delete q[k]}});
  if(has("status")){
    var a=p.status,b=q.status,s=[kv(a,"Serial-Number"),kv(b,"Serial-Number")],h=[kv(a,"Current HA mode"),kv(b,"Current HA mode")];
    if(s[0]&&s[1]&&s[0]!==s[1])add(1,"Serial number",s[0],s[1],"unit");
    if(h[0]&&h[1]&&h[0].split(",")[0]!==h[1].split(",")[0])add(2,"HA mode",h[0],h[1],"hao","read-the-config-error-log");
    [["License Status","lic"],["Virtual domain configuration","vd"],["Log hard disk","dsk"],["Operation Mode","vd"]].forEach(function(z){var x=kv(a,z[0]),y=kv(b,z[0]);if(x&&y&&x!==y&&!(z[1]==="lic"&&/^valid/i.test(y))&&!(z[1]==="dsk"&&/^available/i.test(y)))add(2,z[0],x,y,z[1])});
  }
  var up=Q.up;
  if(has("perf")){
    var me=function(x){var m=/Memory:.*?used \(([\d.]+)%\)/.exec(x);return m?+m[1]:null},ci=function(x){var m=/CPU states:.*?(\d+)% idle/.exec(x);return m?+m[1]:null},se=function(x){var m=/Average sessions:\s*(\d+)/.exec(x);return m?+m[1]:null},m0=me(p.perf),m1=me(q.perf),c0=ci(p.perf),c1=ci(q.perf),s0=se(p.perf),s1=se(q.perf);
    if(m0!==null&&m1!==null&&m1-m0>=10&&m1>=55||m1>=80&&m1>m0)add(m1>=80?2:1,"Memory in use",m0+"%",m1+"%","mem","top-memory-consumers");
    if(c0!==null&&c1!==null&&c0-c1>=30)add(c1<20?2:1,"CPU idle",c0+"%",c1+"%","cpu","cpu-and-memory-per-process");
    if(up>60&&s0>200&&s1!==null&&s1<s0*.3)add(1,"Sessions",s0+"",s1+"","ses");
  }else if(has("sesc")){var n0=(/:\s*(\d+)/.exec(p.sesc)||[])[1],n1=(/:\s*(\d+)/.exec(q.sesc)||[])[1];if(up>60&&+n0>200&&+n1<n0*.3)add(1,"Sessions",n0,n1,"ses")}
  if(has("conserve")){var cm=[kv(p.conserve,"memory conserve mode"),kv(q.conserve,"memory conserve mode")];if(/^on/i.test(cm[1])&&!/^on/i.test(cm[0]))add(2,"Conserve mode",cm[0],cm[1],"con","conserve-mode-state-and-thresholds")}
  if(q.cfgerr!==undefined&&p.cfgerr!==undefined){var old={};p.cfgerr.split("\n").forEach(function(l){old[l.trim()]=1});var nw=q.cfgerr.split("\n").map(function(l){return l.trim()}).filter(function(l,i,A){return /^>>>/.test(l)&&!old[l]&&A.indexOf(l)===i}),sets=nw.filter(function(l){return /"(set|edit)"/.test(l)});if(!sets.length)sets=nw;
    if(sets.length)add(2,sets.length===1?"Config line refused":sets.length+" config lines refused","",sets.slice(0,12).join("\n")+(sets.length>12?"\n+"+(sets.length-12):""),"cfg","read-the-config-error-log")}
  if(has("crash")||q.crash&&p.crash!==undefined){
    var cr=function(x){var o={},app="";x.split("\n").forEach(function(l){var d=/\d{4}-\d\d-\d\d \d\d:\d\d:\d\d/.exec(l),m=/application (\S+)/.exec(l);if(m)app=m[1];if(d&&/kernel panic/i.test(l))o[d[0]+" kernel"]="kernel (panic)";if(d&&/conserve=on|enters? .*conserve mode/i.test(l))o[d[0]+" conserve"]="conserve";var g=/signal (\d+)/.exec(l);if(g&&/^(4|6|7|8|11)$/.test(g[1])&&app&&d)o[d[0]+" "+app]=app});return o},k0=cr(p.crash),k1=cr(q.crash),N={},last={};
    Object.keys(k1).forEach(function(k){if(!k0[k]){N[k1[k]]=(N[k1[k]]||0)+1;last[k1[k]]=k.slice(0,19)}});Object.keys(N).forEach(function(k){add(2,k==="conserve"?"Entered conserve mode":"Crash of "+k,"",N[k]+"x, "+last[k], k==="conserve"?"con":"cra","read-the-crash-log")})}
  if(has("ntp")){var nt=[/synchronized:\s*(\w+)/i.exec(p.ntp),/synchronized:\s*(\w+)/i.exec(q.ntp)];if(nt[0]&&nt[1]&&/^yes/i.test(nt[0][1])&&/^no/i.test(nt[1][1]))add(1,"Clock in sync",nt[0][1],nt[1][1],"ntp")}
  if(has("sensor")){var al=function(x){return map(x,/^\s*\d+\s+(.+?)\s{2,}.*alarm=(\d)/gm,function(m){return[m[1],m[2]]})},A0=al(p.sensor),A1=al(q.sensor);Object.keys(A1).forEach(function(k){if(A1[k]==="1"&&A0[k]!=="1")add(2,"Sensor "+k,"alarm=0","alarm=1","sen")})}
  /* HA */
  if(has("ha")){
    var hh=[kv(p.ha,"HA Health Status"),kv(q.ha,"HA Health Status")],mb=function(x){return map(x,/^\s*(\S+?)\(updated[^)]*\):\s*(\S+)/gm,function(m){return[m[1],m[2]]})},b0=mb(p.ha),b1=mb(q.ha),md0=kv(p.ha,"Mode"),md1=kv(q.ha,"Mode"),pr=function(x){var m=/^Primary\s*:\s*([^,\s]+)/m.exec(x);return m?m[1]:""};
    if(md0&&md1&&md0!==md1&&!F.some(function(f){return f[1]==="HA mode"}))add(2,"HA mode",md0,md1,"hao","read-the-config-error-log");
    if(/^ok/i.test(hh[0])&&hh[1]&&!/^ok/i.test(hh[1]))add(2,"HA health",hh[0],hh[1],"hao");
    Object.keys(b0).forEach(function(k){if(!(k in b1))add(2,"HA member "+k,b0[k],"","ham");else if(b0[k]==="in-sync"&&b1[k]!=="in-sync")add(2,"HA member "+k,b0[k],b1[k],"has","recalculate-checksums")});
    if(pr(p.ha)&&pr(q.ha)&&pr(p.ha)!==pr(q.ha))add(1,"HA primary",pr(p.ha),pr(q.ha),"hap");
  }
  if(has("hasum")){
    var hs=function(x){var o={},sn="",z="";x.split("\n").forEach(function(l){var m=/=+ (\S+) =+/.exec(l);if(m){sn=m[1];o[sn]={};z="";return}if(/^(debugzone|checksum)\s*$/.test(l.trim())){z=l.trim();return}m=/^\s*([\w.\-]+):\s*((?:[0-9a-f]{2} ?){16})/.exec(l);if(m&&sn)o[sn][(z==="debugzone"?"debugzone ":"")+m[1]]=m[2].trim()});return o},H0=hs(p.hasum),H1=hs(q.hasum),K=Object.keys(H1),same=function(H){var k=Object.keys(H),R=[];if(k.length>1)Object.keys(H[k[0]]).forEach(function(s){if(s!=="all"&&s.indexOf("debugzone")&&k.some(function(m){return H[m][s]!==H[k[0]][s]}))R.push(s)});return R};
    var d0=same(H0),d1=same(H1).filter(function(s){return d0.indexOf(s)<0});if(d1.length&&!F.some(function(f){return f[4]===CW.has}))add(2,"HA config checksum: "+d1.join(", "),"equal",K.map(function(m){return m+"  "+H1[m][d1[0]].slice(0,23)+" ..."}).join("\n"),"has","recalculate-checksums");
    Object.keys(H0).forEach(function(k){if(!H1[k]&&!F.some(function(f){return f[1].indexOf(k)>-1}))add(2,"HA member "+k,"in the cluster","","ham")});
  }
  /* ports and links */
  if(has("phys")){
    var po=function(x){var o={},c=null;x.split("\n").forEach(function(l){var m=/==\s*\[\s*(\S+?)\s*\]/.exec(l);if(m){c=o[m[1]]={};return}if(!c)return;m=/^\s*(ip|status|speed):\s*(.*?)\s*$/.exec(l);if(m)c[m[1]]=m[2]});return o},O0=po(p.phys),O1=po(q.phys),bps=function(x){var m=/(\d+)\s*Mbps/i.exec(x||"");return m?+m[1]:0};
    Object.keys(O0).forEach(function(k){var x=O0[k],y=O1[k];if(x.status!=="up")return;if(!y||y.status!=="up")return add(2,"Port "+k,"up, "+(x.speed||""),y?y.status:"","port","nic-details");
      if(bps(y.speed)<bps(x.speed)||/full/i.test(x.speed)&&/half/i.test(y.speed))add(2,"Speed of "+k,x.speed,y.speed,"spd","nic-details");
      if(x.ip&&y.ip&&x.ip!==y.ip)add(/^0\.0\.0\.0/.test(y.ip)?2:1,"IP of "+k,x.ip,y.ip,"ipc")})}
  if(has("agg")){var ag=function(x){return map(x,/name (\S+)\s+status (\S+)/g,function(m){return[m[1],m[2]]})};lost(ag(p.agg),ag(q.agg),function(v){return v==="up"},"Aggregate","port")}
  if(has("linkmon")){var lm=function(x){return map(x,/Link Monitor:\s*([^,\n]+),\s*Status:\s*(\w+)/g,function(m){return[m[1],m[2]]})};lost(lm(p.linkmon),lm(q.linkmon),function(v){return v==="alive"},"Link monitor","sw")}
  /* routes */
  ["rt","rt6"].forEach(function(k){
    if(!has(k))return;var rr=function(x){var o={},c="";x.split("\n").forEach(function(l){var m=/^([A-Z][\w*> ]{0,7}?)\s+([\da-f.:]+\/\d+)(.*)$/.exec(l),r=l;if(m&&!/^Codes/.test(l)){c=m[2];o[c]=o[c]||{t:m[1].replace(/[*> ]+/g," ").trim(),v:[]};r=m[3]}else if(!c||!/^\s+(\[|via|\*)/.test(l)){if(!/^\s*$/.test(l)&&!m)c="";return}
        r=r.replace(/^.*?(?=via |is directly connected)/,"").replace(/,\s*(\d+w)?(\d+d)?\d+h(\d+m)?(?=,|\s|$)|,\s*\d\d:\d\d:\d\d(?=,|\s|$)/g,"").replace(/,?\s*\[[\d\/, ]+\]\s*$/,"").replace(/\(recursive (?:is directly connected, |via )(\S+?)(?: tunnel \S+?)?\)/,", $1").replace(/^via (\S+) tunnel \S+/,"$1").replace(/^is directly connected, /,"").replace(/^via /,"").replace(/\s+,/g,",").replace(/,?\s*$/,"");if(o[c].v.indexOf(r)<0)o[c].v.push(r)});return o},R0=rr(p[k]),R1=rr(q[k]),L0={},C0=[];
    if(!Object.keys(R0).length)return;
    Object.keys(R0).forEach(function(n){var x=R0[n],y=R1[n],z=x.v.slice().sort().join(" | ");if(!y){if(n==="0.0.0.0/0"||n==="::/0")add(2,"Default route",z,"","def","which-route-the-firewall-uses-for-an-ip");else(L0["["+x.t+"] "+z]=L0["["+x.t+"] "+z]||[]).push(n)}
      else{var w=y.v.slice().sort().join(" | ");if(z!==w){if(n==="0.0.0.0/0")add(1,"Default route",z,w,"rtc","which-route-the-firewall-uses-for-an-ip");else C0.push([n,z,w])}}});
    Object.keys(L0).forEach(function(g){var a=L0[g];add(2,a.length===1?"Route "+a[0]:a.length+" routes",a.slice(0,8).join("\n")+(a.length>8?"\n+"+(a.length-8):"")+"\n"+g,"","rt","which-route-the-firewall-uses-for-an-ip")});
    var N0=Object.keys(R1).filter(function(n){return!R0[n]});if(N0.length)add(2,N0.length===1?"New route "+N0[0]:N0.length+" new routes","",N0.slice(0,8).map(function(n){return n+"  ["+R1[n].t+"] "+R1[n].v.join(" | ")}).join("\n")+(N0.length>8?"\n+"+(N0.length-8):""),"rtn","which-route-the-firewall-uses-for-an-ip");
    if(C0.length)add(1,C0.length===1?"Path to "+C0[0][0]:"Path of "+C0.length+" routes",C0.slice(0,8).map(function(c){return c[0]+"  "+c[1]}).join("\n"),C0.slice(0,8).map(function(c){return c[0]+"  "+c[2]}).join("\n"),"rtc","which-route-the-firewall-uses-for-an-ip")});
  if(has("bgp")){var bg=function(x){return map(x,/^\s*([\d.]+\.[\d]+|[0-9a-f]*:[0-9a-f:]+)\s+4\s+(\d+).*?(\S+)\s*$/gm,function(m){return[m[1],m[3]]})},B0=bg(p.bgp),B1=bg(q.bgp);Object.keys(B0).forEach(function(k){if(!/^\d+$/.test(B0[k]))return;if(!/^\d+$/.test(B1[k]||""))add(2,"BGP neighbor "+k,B0[k]+" prefixes",B1[k],"nb","neighbor-details");else if(B1[k]!==B0[k])add(+B1[k]<+B0[k]?2:1,"BGP neighbor "+k,B0[k]+" prefixes",B1[k]+" prefixes","pfx","neighbor-details")})}
  else if(has("bgpn")){var bn=function(x){return map(x,/BGP neighbor is ([^,\s]+)[\s\S]*?BGP state = (\w+)/g,function(m){return[m[1],m[2]]})};lost(bn(p.bgpn),bn(q.bgpn),function(v){return v==="Established"},"BGP neighbor","nb","neighbor-details")}
  if(has("ospf")){var os=function(x){return map(x,/^\s*([\d.]+)\s+\d+\s+([\w-]+)\/\s*\S*/gm,function(m){return[m[1],m[2]]})};lost(os(p.ospf),os(q.ospf),function(v){return /^(Full|2-Way)$/.test(v)},"OSPF neighbor","nb")}
  /* SD-WAN */
  if(has("sdhc")){var sd=function(x){var o={},h="";x.split("\n").forEach(function(l){var m=/Health Check\((.+?)\)/.exec(l);if(m)h=m[1];m=/Seq\(\d+ ([^)]+)\):\s*state\((\w+)\)(?:.*?packet-loss\(([\d.]+)%\))?/.exec(l);if(m)o[m[1]+" ("+h+")"]=m[2]+(m[3]?", loss "+(+m[3])+"%":"")});return o},W0=sd(p.sdhc),W1=sd(q.sdhc);lost(W0,W1,function(v){return /^alive/.test(v)},"SD-WAN link","sw","sd-wan-health-checks");
    Object.keys(W0).forEach(function(k){var x=/loss ([\d.]+)/.exec(W0[k]),y=/^alive.*loss ([\d.]+)/.exec(W1[k]||"");if(x&&y&&y[1]-x[1]>=3&&(up===null||up>=20))add(1,"SD-WAN link "+k,W0[k],W1[k],"swl","sd-wan-health-checks")})}
  if(has("sdsv")){var sv=function(x){var o={},c="";x.split("\n").forEach(function(l){var m=/Service\((\d+)\)/.exec(l);if(m){c=m[1];o[c]=[];return}m=/Seq_num\(\d+ ([^)\s]+)[^)]*\).*\bselected\b/.exec(l);if(m&&c)o[c].push(m[1])});return o},V0=sv(p.sdsv),V1=sv(q.sdsv);Object.keys(V0).forEach(function(k){var x=V0[k].join(", "),y=(V1[k]||[]).join(", ");if(!V1[k]||x&&!y)add(2,"SD-WAN rule "+k,x||"in use",y,"swr","sd-wan-health-checks");else if(x!==y)add(1,"SD-WAN rule "+k,x,y,"swr")})}
  if(has("sdm")){var sm=function(x){return map(x,/Member\(\d+\): interface:\s*([^,\s]+)/g,function(m){return[m[1],"member"]})};lost(sm(p.sdm),sm(q.sdm),function(){return true},"SD-WAN member","sw")}
  /* tunnels: the summary says which, phase 1 and the selectors say why */
  var ik=function(x){var o={};(x||"").split(/^\s*vd: /m).forEach(function(b){var n=/^\s*name:\s*(\S+)/m.exec(b),s=/status:\s*(established|connecting)/.exec(b),i=/IPsec SA: created \d+\/\d+\s*(established)?/.exec(b);if(n)o[n[1]]=s?s[1]:o[n[1]]||"";if(n&&i&&!i[1]&&s&&s[1]==="established")o[n[1]]="established, no phase 2"});if(!Object.keys(o).length&&/status:\s*(established|connecting)/.test(x||""))o["*"]=/status:\s*(\w+)/.exec(x)[1];return o},I0=ik(p.ike),I1=ik(q.ike);
  var pj=function(x){var o={},n="";(x||"").split("\n").forEach(function(l){var m=/^\s*name=(\S+)/.exec(l);if(m)n=m[1];m=/proxyid=(\S+).*?\bsa=(\d+)/.exec(l);if(m)o[(n?n+" / ":"")+m[1]]="sa="+m[2]});return o},J0=pj(p.iplist),J1=pj(q.iplist),done={};
  if(has("ipsum")){var ip=function(x){return map(x,/^\s*'([^']+)'.*?selectors\(total,up\):\s*(\d+)\/(\d+)/gm,function(m){return[m[1],[+m[2],+m[3]]]})},T0=ip(p.ipsum),T1=ip(q.ipsum);
    Object.keys(T0).forEach(function(k){var x=T0[k],y=T1[k];if(!x[1]||y&&y[1]>=x[1])return;done[k]=1;var g=I1[k]||I1["*"]||"",dead=Object.keys(J0).filter(function(j){return j.indexOf(k+" / ")===0&&J0[j]!=="sa=0"&&J1[j]==="sa=0"}).map(function(j){return j.split(" / ")[1]});
      if(/_\d+$/.test(k)&&!y)return add(1,"IPsec "+k,x[1]+" of "+x[0]+" up","","dial");
      add(2,"IPsec "+k,x[1]+" of "+x[0]+" up",y?y[1]+" of "+y[0]+" up"+(g?"\nphase 1 "+g:"")+(dead.length?"\ndown: "+dead.join(", "):""):"",y&&y[1]?"sel":/^conn/.test(g)?"ph1":/^est/.test(g)?"ph2":"vpn","debug-ike-negotiation")})}
  Object.keys(I0).forEach(function(k){if(k==="*"||done[k]||!/^est/.test(I0[k])||p.ike===undefined||q.ike===undefined)return;if(!I1[k])done[k]=1,add(/_\d+$/.test(k)?1:2,"IPsec "+k,I0[k],"",/_\d+$/.test(k)?"dial":"vpn","debug-ike-negotiation");else if(/^conn/.test(I1[k]))done[k]=1,add(2,"IPsec "+k,I0[k],I1[k],"ph1","debug-ike-negotiation")});
  if(has("iplist"))Object.keys(J0).forEach(function(k){var n=k.split(" / ")[0];if(!done[n]&&J0[k]!=="sa=0"&&J1[k]==="sa=0")add(2,"IPsec "+k,J0[k],J1[k],"ph2","debug-ike-negotiation")});
  /* negotiated parameters. Direction, NAT-T port, SPI and counters change on every rekey, so they are not read */
  if(has("ike")){var iv=function(x){var o={};x.split(/^\s*vd: /m).forEach(function(b){var n=/^\s*name:\s*(\S+)/m.exec(b),d=/^\s*addr:\s*\S+ -> ([\d.a-f:]+?)(?::\d+)?\s*$/m.exec(b),i=/^\s*interface:\s*(\S+)/m.exec(b),r=/^\s*proposal:\s*(\S+)/m.exec(b),v=/^\s*version:\s*(\d)/m.exec(b);if(n&&r)o[n[1]]=["IKEv"+(v?v[1]:"?"),r[1],d?d[1]:"",i?i[1]:""].join("  ")});return o},X0=iv(p.ike),X1=iv(q.ike);Object.keys(X0).forEach(function(k){if(X1[k]&&X0[k]!==X1[k]&&!done[k]&&!/_\d+$/.test(k))add(2,"IPsec "+k+", phase 1",X0[k],X1[k],"ipp","debug-ike-negotiation")})}
  if(has("iplist")){var se2=function(x){var o={},n="",c="";x.split("\n").forEach(function(l){var m=/^\s*name=(\S+)/.exec(l);if(m)n=m[1];m=/proxyid=(\S+)/.exec(l);if(m){c=n+" / "+m[1];o[c]=[]}m=/^\s*(src|dst):\s*(\S.*?)\s*$/.exec(l);if(m&&o[c])o[c].push(m[1]+" "+m[2])});return o},Q0=se2(p.iplist),Q1=se2(q.iplist);Object.keys(Q0).forEach(function(k){if(Q1[k]&&Q0[k].join("\n")!==Q1[k].join("\n")&&!/_\d+ \//.test(k))add(2,"IPsec "+k,Q0[k].join("\n"),Q1[k].join("\n"),"ipp","debug-ike-negotiation")})}
  /* services that this unit talks to */
  if(has("fsso")){var fs=function(x){return map(x,/^\s*(\S+)\s+(connected|disconnected|waiting\S*|not connected)\b.*$/gmi,function(m){return[m[1],m[2]]})};lost(fs(p.fsso),fs(q.fsso),function(v){return /^connected/i.test(v)},"FSSO collector","svc")}
  if(has("ems")){var em=function(x){return map(x,/name:\s*(\S+)[\s\S]*?Websocket status:\s*(\w+)/g,function(m){return[m[1],m[2]]})};lost(em(p.ems),em(q.ems),function(v){return v==="connected"},"EMS","svc")}
  if(has("fmg"))[["Connection status",/^up/i],["Registration status",/^registered/i]].forEach(function(z){var x=kv(p.fmg,z[0]),y=kv(q.fmg,z[0]);if(z[1].test(x)&&!z[1].test(y))add(2,"FortiManager: "+z[0].toLowerCase(),x,y,"svc")});
  if(has("faz"))[["Registration",/^registered/i],["Connection",/^allow/i]].forEach(function(z){var x=kv(p.faz,z[0]),y=kv(q.faz,z[0]);if(z[1].test(x)&&!z[1].test(y))add(2,"FortiAnalyzer: "+z[0].toLowerCase(),x,y||q.faz.trim().split("\n")[0],"svc")});
  if(has("fsw")){var fw=function(x){return map(x,/^\s*(S\w{9,})\s+.*?((?:Un)?[Aa]uthorized\/\w+|Discovered\/\w+)/gm,function(m){return[m[1],m[2]]})};lost(fw(p.fsw),fw(q.fsw),function(v){return /^Authorized\/Up/.test(v)},"FortiSwitch","fl","read-the-config-error-log")}
  if(has("fap")){var fa=function(x){return map(x,/WTP:\s*(\S+)[\s\S]*?(?:connection-state|Connection State)\s*:\s*(\S+)/g,function(m){return[m[1],m[2]]})};lost(fa(p.fap),fa(q.fap),function(v){return /^connected/i.test(v)},"FortiAP","svc")}
  if(has("ver")){
    var vr=function(x){var o={},c="",pv="";x.split("\n").forEach(function(l){if(/^-{3,}\s*$/.test(l)){c=pv;o[c]={};return}pv=l.trim();var m=/^Version:\s*([\d.]+)/.exec(l);if(m&&c)o[c].v=m[1];m=/^Contract Expiry Date:\s*(.*?)\s*$/.exec(l);if(m&&c)o[c].e=m[1]});return o},Y0=vr(p.ver),Y1=vr(q.ver),num=function(v){return(v||"0").split(".").reduce(function(a,b){return a*1e6+ +b},0)},older=[],lic=[];
    Object.keys(Y0).forEach(function(k){var x=Y0[k],y=Y1[k];if(!y)return;if(x.v&&y.v&&num(y.v)<num(x.v)&&!/engine/i.test(k))older.push([k,x.v,y.v]);if(x.e&&!/^n\/a/i.test(x.e)&&/^n\/a/i.test(y.e||""))lic.push([k,x.e,y.e])});
    var tb=function(a,i){return a.slice(0,8).map(function(r){return r[0]+"  "+r[i]}).join("\n")};if(lic.length)add(2,"FortiGuard contracts",tb(lic,1),tb(lic,2),"lic");if(older.length)add(1,"Signature databases",tb(older,1),tb(older,2),"sig")}
  if(has("rating")){var ra=[kv(p.rating,"License"),kv(q.rating,"License")];if(/contract/i.test(ra[0])&&!/contract/i.test(ra[1]))add(2,"Web filter license",ra[0],ra[1],"lic")}
  /* the whole config: objects that left, and values that changed. New options of the new version are not a problem */
  if(has("full")){
    var cf=function(x){var o={},s=[];x.split("\n").forEach(function(l){var m=/^\s*(config|edit|set|next|end)\b\s*(.*?)\s*$/.exec(l);if(!m)return;if(m[1]==="config")s.push(m[2]);else if(m[1]==="edit"){s.push("edit "+m[2]);o[s.join(" > ")]="\u0000"}else if(m[1]==="next"){while(s.length&&!/^edit /.test(s[s.length-1]))s.pop();s.pop()}else if(m[1]==="end"){if(/^edit /.test(s[s.length-1]||""))s.pop();s.pop()}else{var i=m[2].indexOf(" "),k=i<0?m[2]:m[2].slice(0,i);if(!/^(uuid|snmp-index|last-updated?|password|passwd|psksecret|private-key|certificate|secret)$/.test(k)&&!/ENC /.test(m[2]))o[s.join(" > ")+" > "+k]=i<0?"":m[2].slice(i+1)}});return o},Z0=cf(p.full),Z1=cf(q.full),go=[],ch=[];
    Object.keys(Z0).forEach(function(k){if(Z0[k]==="\u0000"){if(!(k in Z1)&&!go.some(function(g){return k.indexOf(g+" > ")===0}))go.push(k)}else if(k in Z1&&Z1[k]!==Z0[k])ch.push([k,Z0[k],Z1[k]])});
    var imp=go.filter(function(k){return /^(firewall (policy|vip|address|addrgrp|ippool|service)|vpn|router|system (interface|sdwan|ha|vdom|zone|dhcp|admin)|user|switch-controller|wireless)/.test(k)});
    if(imp.length)add(2,imp.length===1?"Object gone from the config":imp.length+" objects gone from the config",imp.slice(0,12).join("\n")+(imp.length>12?"\n+"+(imp.length-12):""),"","obj","read-the-config-error-log");
    if(ch.length)add(1,ch.length+" config values changed",ch.slice(0,14).map(function(c){return c[0]+" "+c[1]}).join("\n")+(ch.length>14?"\n+"+(ch.length-14):""),ch.slice(0,14).map(function(c){return c[0]+" "+c[2]}).join("\n"),"val");
  }
  F.sort(function(a,b){return b[0]-a[0]});
  var both=SPA.filter(function(k){return p[k]!==undefined&&q[k]!==undefined}),one=SPA.filter(function(k){return(p[k]!==undefined)!==(q[k]!==undefined)});
  /* what is in both files and has a check above. The rest is listed, so nobody takes silence for approval */
  var CK=" status perf sesc conserve cfgerr crash ntp sensor ha hasum phys agg linkmon rt rt6 bgp bgpn ospf sdhc sdsv sdm ipsum ike iplist fsso ems fmg faz fsw fap ver rating full ",ok=function(k){return CK.indexOf(" "+k+" ")>-1};
  return{F:F,both:both.filter(ok),raw:both.filter(function(k){return!ok(k)}),one:one};
}
/* ---------- the form ---------- */
/* area, checks that feed it, titles that belong to it. The first that matches wins, System takes the rest */
var CPA=[["HA","ha hasum",/^HA /],["Config","cfgerr full",/config/i],["Ports","phys agg",/^(Port|Speed of|IP of|Aggregate) /],["Routing","rt rt6 bgp bgpn ospf",/route|^Path (to|of)|^BGP|^OSPF/i],["SD-WAN","sdhc sdsv sdm linkmon",/^SD-WAN|^Link monitor/],["VPN","ipsum ike iplist",/^IPsec/],["Services","fsso ems fmg faz fsw fap ver rating",/^(FSSO|EMS|Forti|Signature|Web filter)/],["System","status perf sesc conserve crash ntp sensor",/./]];
function cmpArea(f){return CPA.filter(function(z){return z[2].test(f[1])})[0][0]}
function cmpHTML(z){return '<article class="cmd wide" id="'+z.id+'"><div class="snf cpx">'+cmpIn()+"</div></article>"}
function cmpIn(){
  var zone=function(i){var f=CP.f[i];return '<div class="cz'+(f?f.o&&!Object.keys(f.o.s).length?" bad":" has":"")+'" data-cz="'+i+'"><input type="file" accept=".txt,.log,.conf,text/plain" aria-label="'+cx(i?"post":"pre")+'"><b>'+cx(i?"post":"pre")+"</b>"+(f?'<code>'+esc(f.n)+"</code><span>"+(Object.keys(f.o.s).length?(f.o.host?esc(f.o.host)+", ":"")+(f.o.ver.length?"v"+f.o.ver[0]+" build "+f.o.ver[1]+", ":"")+Object.keys(f.o.s).length+" "+t("cmds"):cx("bad0"))+'</span><button class="mini" data-cp="rm" title="'+cx("rm")+'" aria-label="'+cx("rm")+'">'+ui("x")+"</button>":ui("file-text")+"<span>"+cx("drop")+"</span>")+"</div>"};
  return '<div class="cz-w">'+zone(0)+'<button class="swap" data-cp="sw" title="'+cx("sw")+'" aria-label="'+cx("sw")+'">'+ui("arrow-right-left")+"</button>"+zone(1)+'</div><div class="cp-b"><span>'+ui("lock")+cx("priv")+" "+cx("paste")+'.</span><button class="cb" data-cp="smp">'+CX.smp[0]+"</button>"+(CP.f[0]||CP.f[1]?'<button class="cb" data-cp="clr">'+CX.clr[0]+"</button>":"")+"</div>"+cmpOut();
}
function cmpOut(){
  var A=CP.f[0],B=CP.f[1];if(!A||!B||!Object.keys(A.o.s).length||!Object.keys(B.o.s).length)return"";
  var R=CP.r;if(!R.both.length&&!R.raw.length)return '<div class="cp-r"><p class="cp-n">'+cx("bad1")+"</p></div>";
  var C=R.F.filter(function(f){return f[0]===2}),W=R.F.filter(function(f){return f[0]===1}),vs=function(o){return o.ver.length?"v"+o.ver[0]:"-"};
  var row=function(f){var a=f[2]===cx("gone"),b=f[3]===cx("gone");return '<li class="fd l'+(f[0]===2?4:2)+'" data-ar="'+cmpArea(f)+'"><h4>'+esc(f[1])+'</h4><div class="fd-c"><pre class="was'+(a?" nil":"")+'">'+esc(f[2])+'</pre><pre class="bad'+(b?" nil":"")+'">'+esc(f[3])+"</pre></div><p>"+md(f[4][L])+(f[5]&&CMD[f[5]]?' <a href="#'+f[5]+'">'+CMD[f[5]].t[0]+"</a>":"")+"</p></li>"};
  /* the summary: verdict, counts, and one chip for each area that was in both files */
  var ar=CPA.map(function(z){var f=R.F.filter(function(q){return cmpArea(q)===z[0]});return{n:z[0],c:f.filter(function(q){return q[0]===2}).length,w:f.filter(function(q){return q[0]===1}).length,on:f.length||z[1].split(" ").some(function(k){return R.both.indexOf(k)>-1})}}).filter(function(z){return z.on}),
   hit=ar.filter(function(z){return z.c}),lv=!R.both.length?0:C.length?4:W.length?2:1,n=C.length+W.length,
   head=!lv?"Nothing to compare":lv===4?(C.length===1?"1 critical difference":C.length+" critical differences"):lv===2?"Nothing critical, "+W.length+" to check":"All good",
   names=hit.map(function(z){return z.n}).join(", "),
   say=!lv?cx("sum0"):lv===4?cx("sum4").replace("{a}",names):lv===2?cx("sum2"):cx("noneP");
  return '<div class="cp-r"><section class="cp-s l'+(lv||1)+(lv?"":" off")+'" aria-live="polite"><i class="cp-o">'+ui(lv===1?"check":lv?"alert":"minus")+'</i><div class="cp-t"><strong>'+head+"</strong><p>"+esc(say)+"</p></div>"+
    '<div class="cp-k"><span><b'+(C.length?' class="l4"':"")+">"+C.length+"</b>"+CX.crit[0]+'</span><span><b'+(W.length?' class="l2"':"")+">"+W.length+"</b>"+CX.look[0]+'</span><span><b>'+R.both.length+"</b>"+CX.chk[0]+"</span></div>"+
    '<div class="cp-a">'+ar.map(function(z){var l=z.c?4:z.w?2:1,x=ui(l===1?"check":l===4?"x":"minus")+z.n+(z.c+z.w?"<b>"+(z.c+z.w)+"</b>":"");return l===1?'<span class="l1">'+x+"</span>":'<button class="l'+l+'" data-cp="go" data-ar="'+z.n+'">'+x+"</button>"}).join("")+"</div>"+
    '<div class="cp-h"><span>'+(A.o.host||B.o.host?esc(B.o.host||A.o.host)+", ":"")+vs(A.o)+" \u2192 "+vs(B.o)+"</span>"+(n?'<button class="mini" data-cp="nt" title="'+t("sendN")+'" aria-label="'+t("sendN")+'">'+ui("sticky-note")+'</button><button class="btn on" data-cp="copy">'+ui("copy")+"<span>"+CX.cp[0]+"</span></button>":"")+"</div></section>"+
    (CP.inv?'<p class="cp-n">'+cx("inv")+"</p>":"")+(B.o.up!==null&&B.o.up<20&&R.F.length?'<p class="cp-n warnl">'+cx("soon").replace("{m}",B.o.up)+"</p>":"")+
    (C.length?'<h3 class="cp-d">'+CX.crit[0]+'</h3><ul class="fds">'+C.map(row).join("")+"</ul>":"")+
    (W.length?'<details class="cp-w"><summary>'+ui("chevron-down")+CX.look[0]+" ("+W.length+')</summary><ul class="fds">'+W.map(row).join("")+"</ul></details>":"")+
    '<p class="cp-f">'+cx("left")+(R.raw.length?" "+cx("raw")+R.raw.map(function(k){return SPI[k][1]}).join(", ")+".":"")+(R.one.length?" "+cx("only")+R.one.map(function(k){return SPI[k][1]}).join(", ")+".":"")+"</p></div>";
}
function cmpText(){var o=CP.f.map(function(f){return f.o}),N=["","Worth a look","Critical"],l=0;return "# Upgrade compare: "+(o[1].host||"")+" "+o.map(function(x){return x.ver.length?"v"+x.ver[0]+" build "+x.ver[1]:"-"}).join(" -> ")+"\n"+CP.r.F.map(function(f){var h=f[0]!==l?"\n## "+N[f[0]]+"\n":"";l=f[0];return h+"\n"+f[1]+"\n  before: "+f[2].replace(/\n/g,"\n          ")+"\n  after:  "+f[3].replace(/\n/g,"\n          ")+"\n  "+plain(f[4][L])}).join("\n")+"\n"}
function cmpDraw(){
  var A=CP.f[0],B=CP.f[1];CP.inv=false;CP.r=null;
  if(A&&B){
    /* in the wrong order: the titles, the build, or the uptime say so */
    var a=A.o,b=B.o,v=function(o){return o.ver.length?+o.ver[0].split(".").map(function(n){return("00"+n).slice(-3)}).join("")*1e5+ +o.ver[1]:0};
    if(!CP.keep&&(a.stage==="post"&&b.stage==="pre"||!(a.stage&&b.stage)&&v(a)&&v(b)&&v(a)>v(b))){CP.f=[B,A];CP.inv=true}
    CP.r=cmpRun(cmpCopy(CP.f[0].o),cmpCopy(CP.f[1].o));
  }
  var r=$(".cpx",main);if(r)r.innerHTML=cmpIn();
}
function cmpCopy(o){return Object.assign({},o,{s:Object.assign({},o.s)})}
function cmpSet(i,n,x){CP.f[i]={n:n,o:cmpParse(x)};CP.keep=false}
/* PowerShell saves in UTF-16, PuTTY in one byte for each letter */
function cmpRead(f){return new Promise(function(ok,no){if(f.size>4e7)return no(cx("big"));var r=new FileReader();r.onload=function(){var u=new Uint8Array(r.result),e=u[0]===255&&u[1]===254?"utf-16le":u[0]===254&&u[1]===255?"utf-16be":"utf-8";ok(new TextDecoder(e).decode(u))};r.onerror=function(){no(f.name)};r.readAsArrayBuffer(f)})}
function cmpFiles(l,i){l=[].slice.call(l,0,2);if(!l.length)return;Promise.all(l.map(cmpRead)).then(function(x){if(l.length===2){cmpSet(0,l[0].name,x[0]);cmpSet(1,l[1].name,x[1])}else cmpSet(i,l[0].name,x[0]);cmpDraw()},function(e){toast(esc(String(e)))})}
main.addEventListener("change",function(e){var z=e.target.type==="file"&&e.target.closest("[data-cz]");if(z)cmpFiles(e.target.files,+z.dataset.cz)});
["dragenter","dragover"].forEach(function(k){main.addEventListener(k,function(e){var c=e.target.closest(".cpx");if(!c||!e.dataTransfer)return;e.preventDefault();var z=e.target.closest("[data-cz]");$$(".cz",c).forEach(function(q){q.classList.toggle("over",q===z)})})});
main.addEventListener("dragleave",function(e){var z=e.target.closest("[data-cz]");if(z&&!z.contains(e.relatedTarget))z.classList.remove("over")});
main.addEventListener("drop",function(e){var c=e.target.closest(".cpx");if(!c)return;e.preventDefault();var z=e.target.closest("[data-cz]");cmpFiles(e.dataTransfer.files,z?+z.dataset.cz:CP.f[0]?1:0)});
/* pasted text goes to the box under the pointer or with the focus, then to the first empty one */
document.addEventListener("paste",function(e){if(!$(".cpx",main)||/^(TEXTAREA|INPUT)$/.test(e.target.tagName)&&e.target.type!=="file")return;var x=e.clipboardData.getData("text");if(x.length<40)return;var z=$(".cz:hover",main)||e.target.closest&&e.target.closest("[data-cz]"),i=z?+z.dataset.cz:CP.f[0]?1:0;e.preventDefault();cmpSet(i,i?"post":"pre",x);cmpDraw()});
main.addEventListener("click",function(e){
  var b=e.target.closest("[data-cp]");if(!b)return;var a=b.dataset.cp;
  if(a==="go"){var q=$$('.fd[data-ar="'+b.dataset.ar+'"]',main),d=q[0]&&q[0].closest("details");if(d)d.open=true;if(q[0]){q[0].scrollIntoView({block:"center",behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});q.forEach(function(x){x.classList.remove("ping");void x.offsetWidth;x.classList.add("ping")})}}
  else if(a==="rm"){CP.f[+b.closest("[data-cz]").dataset.cz]=null;cmpDraw()}
  else if(a==="clr"){CP.f=[null,null];cmpDraw()}
  else if(a==="sw"){CP.f.reverse();CP.keep=true;cmpDraw()}
  else if(a==="nt")nAdd("Upgrade compare",cmpText());
  else if(a==="copy"){said(cmpText(),t("copied"));b.innerHTML=ui("check")+"<span>"+t("copied")+"</span>";setTimeout(function(){b.innerHTML=ui("copy")+"<span>"+CX.cp[0]+"</span>"},1300)}
  else if(a==="smp"){var s=function(k){return SNAP.sample.map(function(i){return SNAP.cases[i].l.map(function(l){return Array.isArray(l)?l[k]:l}).join("\n")}).join("\n")};cmpSet(0,"pre.txt",s(0));cmpSet(1,"post.txt",s(1));cmpDraw()}
});
