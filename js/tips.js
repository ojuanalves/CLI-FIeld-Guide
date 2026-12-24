/* the small i beside each option, and what it explains */
"use strict";
/* [English, Portuguese]. The first letters say which form it belongs to: sn sniffer, fl debug flow, pg ping, tr traceroute, ip iprope, sp snapshot */
var TIPS={
"sn-src":["Only packets that **leave** this address. The replies come from the other side, so they do not show unless **Include replies** is on.","Só pacotes que **saem** deste endereço. As respostas vêm do outro lado, então não aparecem sem o **Include replies**."],
"sn-dst":["Only packets going **to** this address or network.","Só pacotes que vão **para** este endereço ou rede."],
"sn-host":["The address on either side, as source or destination. Shows both directions, so it is the easiest one to start with.","O endereço em qualquer lado, origem ou destino. Mostra os dois sentidos, por isso é o mais fácil para começar."],
"sn-port":["TCP or UDP port. The buttons say if it is the source port, the destination port or either one. A range works: 8000-8100.","Porta TCP ou UDP. Os botões dizem se é a de origem, a de destino ou qualquer uma. Aceita faixa: 8000-8100."],
"sn-proto":["Keeps one protocol. ICMP is ping. ESP is the encrypted part of an IPsec tunnel.","Fica com um protocolo só. ICMP é o ping. ESP é a parte criptografada de um túnel IPsec."],
"sn-svc":["Type the service name and it becomes the right ports. DNS turns into port 53 on UDP and TCP.","Digite o nome do serviço e ele vira as portas certas. DNS vira porta 53 em UDP e TCP."],
"sn-flag":["Moments of a TCP connection. SYN is who tries to open. RST is who refuses or cuts. A SYN with no answer means the other side is silent or blocked.","Momentos de uma conexão TCP. SYN é quem tenta abrir. RST é quem recusa ou corta. SYN sem resposta quer dizer que o outro lado está mudo ou bloqueado."],
"sn-vlan":["Packets with this VLAN tag. Capture on the physical port: on the VLAN interface the tag is already gone.","Pacotes com esta tag de VLAN. Capture na porta física: na interface VLAN a tag já saiu."],
"sn-mac":["Traffic of one network card, whatever its IP. It needs a specific interface.","Tráfego de uma placa de rede, seja qual for o IP. Exige uma interface específica."],
"sn-raw":["A filter written by hand, in tcpdump format, joined to the others with `and`.","Um filtro escrito à mão, no formato do tcpdump, somado aos outros com `and`."],
"sn-rep":["Also catches the way back. If the request shows and the reply does not, the problem is beyond the firewall.","Captura também a volta. Se o pedido aparece e a resposta não, o problema está depois do firewall."],
"sn-ssh":["Leaves out port 22. Without this, your own SSH session fills the screen.","Deixa de fora a porta 22. Sem isso, a sua própria sessão SSH enche a tela."],
"sn-ifc":["Where to listen. `any` covers all of them and shows the packet coming in and going out. On ports with NPU, offloaded sessions may not appear.","Onde escutar. `any` cobre todas e mostra o pacote entrando e saindo. Em portas com NPU, sessões aceleradas podem não aparecer."],
"sn-lvl":["How much of each packet to print. **4** shows the interface name and is enough to see where it goes. **6** prints everything, to convert to Wireshark.","Quanto mostrar de cada pacote. **4** traz o nome da interface e basta para ver por onde ele passa. **6** imprime tudo, para converter para o Wireshark."],
"sn-ts":["The time on each line. **Relative** counts from the first packet. **Local** uses the firewall clock, which helps to match with logs. **UTC** is universal time.","A hora em cada linha. **Relative** conta desde o primeiro pacote. **Local** usa o relógio do firewall e ajuda a cruzar com os logs. **UTC** é a hora universal."],
"sn-cnt":["Stops by itself after this many packets. 0 or empty runs until `Ctrl+C`.","Para sozinho depois desta quantidade de pacotes. 0 ou vazio roda até o `Ctrl+C`."],
"fl-saddr":["Who starts the traffic. Use the address before NAT.","Quem inicia o tráfego. Use o endereço antes do NAT."],
"fl-daddr":["Where the client is going. If there is a VIP, use the public address, the one the packet carries when it comes in.","Para onde o cliente vai. Se houver VIP, use o endereço público, o que o pacote traz ao entrar."],
"fl-addr":["The address on either side. Shows both directions. Two addresses with a comma show only the traffic between them.","O endereço em qualquer lado. Mostra os dois sentidos. Dois endereços com vírgula mostram só o tráfego entre eles."],
"fl-dport":["Port of the service being accessed, such as 443.","Porta do serviço acessado, como 443."],
"fl-sport":["Port the client opened. It changes with each connection, so it is seldom useful.","Porta que o cliente abriu. Muda a cada conexão, então raramente ajuda."],
"fl-port":["The port on either side, to see request and reply together.","A porta em qualquer lado, para ver pedido e resposta juntos."],
"fl-proto":["Name or number: tcp 6, udp 17, icmp 1, gre 47, esp 50.","Nome ou número: tcp 6, udp 17, icmp 1, gre 47, esp 50."],
"fl-vd":["Only this VDOM. Useful when the same address exists in more than one.","Só esta VDOM. Útil quando o mesmo endereço existe em mais de uma."],
"fl-cnt":["How many packets to trace before it stops. Empty uses 9999. Use a small number on a busy firewall.","Quantos pacotes rastrear antes de parar. Vazio usa 9999. Em firewall movimentado, use um número baixo."],
"fl-fn":["Shows the internal function behind each line, such as `fw_forward_handler`. It is what you search for in the Fortinet KB.","Mostra a função interna de cada linha, como `fw_forward_handler`. É o que se procura na KB da Fortinet."],
"fl-ip":["Shows each policy that was tried and why it did or did not match. Turn it on when the doubt is which policy is used.","Mostra cada política testada e por que casou ou não. Ligue quando a dúvida for qual política está em uso."],
"fl-ts":["Puts date and time on each line, to match with logs and with the test.","Coloca data e hora em cada linha, para cruzar com os logs e com o teste."],
"pg-to":["IP or name to reach. If the IP answers and the name does not, the problem is DNS.","IP ou nome a alcançar. Se o IP responde e o nome não, o problema é DNS."],
"pg-source":["Address the ping leaves with. It has to be an IP of the firewall. Use the LAN IP to test a VPN: without it the ping goes out with the WAN one and does not enter the tunnel.","Endereço com que o ping sai. Precisa ser um IP do firewall. Use o IP da LAN para testar uma VPN: sem isso ele sai com o da WAN e não entra no túnel."],
"pg-interface":["Forces the way out, whatever the route says. Good to test each internet link.","Força a saída, não importa a rota. Bom para testar cada link de internet."],
"pg-repeat-count":["How many to send. The default is 5. Use 100 or more to measure loss.","Quantos enviar. O padrão é 5. Use 100 ou mais para medir perda."],
"pg-data-size":["Bytes of data in each ping. Add 28 of header: 1472 makes a packet of 1500.","Bytes de dados em cada ping. Some 28 de cabeçalho: 1472 dá um pacote de 1500."],
"vp-os":["Each side can run its own version. The commands change with it: transport, post-quantum names, defaults.","Cada lado pode ter a sua versão. Os comandos mudam com ela: transporte, nomes do pós-quântico, padrões."],
"vp-name":["The name of the phase 1 and of the interface it creates. Up to 15 characters, no spaces.","O nome da fase 1 e da interface que ela cria. Até 15 caracteres, sem espaços."],
"vp-wan":["The interface that faces the internet, where the tunnel leaves.","A interface voltada para a internet, por onde o túnel sai."],
"vp-ip":["The public address of that side. If there is NAT in front of it, write the address the internet sees.","O endereço público daquele lado. Se houver NAT na frente, escreva o endereço que a internet vê."],
"vp-nets":["Networks behind each side, separated by commas: `10.1.0.0/24, 10.1.1.0/24`. A mask such as `255.255.255.0` works too. They become the selectors, the routes and the policies.","Redes atrás de cada lado, separadas por vírgula: `10.1.0.0/24, 10.1.1.0/24`. Máscara como `255.255.255.0` também serve. Viram os seletores, as rotas e as políticas."],
"vp-lan":["The internal interface, used in the policies.","A interface interna, usada nas políticas."],
"vp-range":["Range handed out to who connects. It must not exist anywhere else in your network.","Faixa entregue a quem se conecta. Ela não pode existir em outro ponto da sua rede."],
"vp-grp":["Firewall user group allowed to connect. It must already exist.","Grupo de usuários do firewall autorizado a conectar. Ele já precisa existir."],
"vp-dns":["DNS the client uses while connected. Empty uses the DNS of the FortiGate.","DNS que o cliente usa enquanto conectado. Vazio usa o DNS do FortiGate."],
"vp-split":["On: only the local networks go through the VPN. Off: all the traffic of the client does.","Ligado: só as redes locais passam pela VPN. Desligado: todo o tráfego do cliente passa."],
"vp-tnet":["Network used inside the tunnel. The hub, or side A, takes the first address and the others follow.","Rede usada dentro do túnel. O hub, ou o lado A, fica com o primeiro endereço e os outros seguem."],
"vp-asn":["The same private AS for the hub and the spokes (iBGP). The hub is the route reflector.","O mesmo AS privado para o hub e os spokes (iBGP). O hub é o route reflector."],
"vp-natt":["Puts ESP inside UDP 4500 when there is NAT on the way. Forced does it always, which helps when a carrier drops ESP.","Coloca o ESP dentro do UDP 4500 quando há NAT no caminho. Forçado faz isso sempre, útil quando a operadora descarta ESP."],
"vp-dpd":["Finds out that the other side died. On idle keeps testing even without traffic, On demand only when there is something to send.","Descobre que o outro lado caiu. On idle testa mesmo sem tráfego, On demand só quando há algo a enviar."],
"vp-tr":["UDP is the normal way. Auto tries UDP and falls to TCP when it is blocked. TCP is slower, use it only when the network demands it.","UDP é o normal. Auto tenta UDP e passa para TCP quando ele está bloqueado. TCP é mais lento, use só quando a rede obrigar."],
"vp-fesp":["Hides ESP behind a TCP header so it passes through firewalls that check it. FortiGate on both sides only.","Esconde o ESP atrás de um cabeçalho TCP para passar por firewalls que o inspecionam. Só com FortiGate nos dois lados."],
"vp-fec":["Sends extra packets so the other side rebuilds the ones that were lost. For links with loss and little latency tolerance, such as voice.","Envia pacotes extras para o outro lado reconstruir os que se perderam. Para links com perda e pouca tolerância a atraso, como voz."],
"vp-tun":["Gives an address to each end of the tunnel. Needed for BGP or OSPF over it, and useful for a ping between the ends.","Dá um endereço a cada ponta do túnel. É preciso para BGP ou OSPF sobre ele, e útil para um ping entre as pontas."],
"vp-auth":["Pre-shared key is one secret for both sides. Signature uses certificates, one per side.","Pre-shared key é um segredo igual nos dois lados. Signature usa certificados, um por lado."],
"vp-cert":["Name of the local certificate already imported on that side.","Nome do certificado local já importado naquele lado."],
"vp-ca":["Name of the CA that signed the certificate of the peer, imported on both sides.","Nome da CA que assinou o certificado do peer, importada nos dois lados."],
"vp-psk":["Made by the random generator of the browser. It avoids look-alike characters and `?`, which opens the help of the console.","Criada pelo gerador aleatório do navegador. Evita caracteres parecidos e o `?`, que abre a ajuda do console."],
"vp-ike":["Version 2 closes faster, supports more and is the safe choice. Use version 1 only with a peer that has nothing else.","A versão 2 fecha mais rápido, suporta mais e é a escolha segura. Use a versão 1 só com um peer que não tem outra."],
"vp-lid":["How a side introduces itself. The other side is set to accept only that ID.","Como um lado se apresenta. O outro lado é configurado para aceitar só esse ID."],
"vp-nov":["Tells apart several tunnels between the same two addresses. The ID must be equal on both sides.","Diferencia vários túneis entre os mesmos dois endereços. O ID precisa ser igual nos dois lados."],
"vp-prop":["The first pair both sides have in common is used. One strong pair is enough: every extra one is a weaker way in.","O primeiro par em comum entre os lados é usado. Um par forte basta: cada extra é uma entrada mais fraca."],
"vp-dh":["Groups that create the keys. 20 and 21 are elliptic curves, strong and fast. Below 14 is broken.","Grupos que criam as chaves. 20 e 21 são curvas elípticas, fortes e rápidas. Abaixo de 14 está quebrado."],
"vp-pqc":["A second key exchange that a future quantum computer cannot undo. Needs IKEv2 and 7.6.1 or later on both sides.","Uma segunda troca de chaves que um computador quântico futuro não desfaz. Exige IKEv2 e 7.6.1 ou mais nova nos dois lados."],
"vp-life":["Time until phase 1 is negotiated again. From 120 to 172800 seconds.","Tempo até a fase 1 ser negociada de novo. De 120 a 172800 segundos."],
"vp-life2":["Time until the keys that protect the traffic are changed.","Tempo até a troca das chaves que protegem o tráfego."],
"vp-sel":["What each phase 2 carries. One per pair is precise and works with any peer. 0.0.0.0/0 needs one phase 2 only and leaves the choice to the routes.","O que cada fase 2 transporta. Uma por par é precisa e funciona com qualquer peer. 0.0.0.0/0 usa uma só fase 2 e deixa a escolha para as rotas."],
"vp-pfs":["Each new phase 2 key is created from zero. If one leaks, the others stay safe.","Cada chave nova da fase 2 é criada do zero. Se uma vazar, as outras continuam seguras."],
"vp-auto":["Opens the tunnel and keeps it up without waiting for traffic.","Abre o túnel e o mantém no ar sem esperar tráfego."],
"vp-replay":["Drops packets that someone captured and sent again. Turn it off only if the path reorders packets a lot.","Descarta pacotes que alguém capturou e reenviou. Desligue só se o caminho embaralhar muito os pacotes."],
"vp-route":["Routes to the networks of the other side through the tunnel, plus a blackhole so the traffic does not leak to the internet when it is down.","Rotas para as redes do outro lado pelo túnel, mais uma blackhole para o tráfego não vazar para a internet quando ele cair."],
"vp-pol":["One policy out and one in, only between the networks above, with log. Add the security profiles you use.","Uma política de saída e uma de entrada, só entre as redes acima, com log. Adicione os perfis de segurança que você usa."],
"vp-mss":["Avoids fragmented packets: pages that hang while the ping works.","Evita pacotes fragmentados: páginas que travam enquanto o ping funciona."],
"pg-interval":["Seconds between one ping and the next.","Segundos entre um ping e o próximo."],
"pg-timeout":["Seconds to wait for the reply before counting it as lost. Raise it on satellite or saturated links.","Segundos de espera pela resposta antes de contar como perdido. Aumente em link de satélite ou saturado."],
"pg-ttl":["How many routers the packet can cross before it is dropped.","Quantos roteadores o pacote pode atravessar antes de ser descartado."],
"pg-tos":["Marks the packet with a priority, to check if QoS treats it differently on the way.","Marca o pacote com uma prioridade, para ver se o QoS trata diferente no caminho."],
"pg-pattern":["Fills the ping with this sequence, in hex. Helps to find the packet in a capture, or a link that corrupts data.","Preenche o ping com esta sequência, em hexa. Ajuda a achar o pacote na captura ou um link que corrompe dados."],
"pg-vrf":["Routing table to use, when the interfaces are split into VRFs. 0 is the default.","Tabela de rotas a usar, quando as interfaces estão separadas em VRFs. 0 é a padrão."],
"pg-df-bit":["Forbids splitting the packet. If it is larger than the path allows, it is lost. With **Size in bytes**, this finds the MTU.","Proíbe dividir o pacote. Se for maior do que o caminho aceita, ele se perde. Junto com **Size in bytes**, serve para achar o MTU."],
"pg-use-sdwan":["Chooses the link by the SD-WAN rules, as user traffic does. Off, it follows only the routing table.","Escolhe o link pelas regras de SD-WAN, como o tráfego dos usuários. Desligado, segue só a tabela de rotas."],
"pg-adaptive-ping":["Sends the next one as soon as the reply arrives, without waiting for the interval. Faster for many pings.","Envia o próximo assim que a resposta chega, sem esperar o intervalo. Mais rápido para muitos pings."],
"pg-validate-reply":["Checks if the data that came back is the same that was sent. Points to a link that corrupts packets.","Confere se os dados que voltaram são os mesmos que saíram. Aponta link que corrompe pacotes."],
"pg-rs":["Starts from the default values. Without it, options from an earlier test stay on and change the result.","Começa dos valores padrão. Sem isso, opções de um teste anterior continuam valendo e mudam o resultado."],
"pg-vw":["Prints the options in use before the test, so the result is recorded with them.","Imprime as opções em uso antes do teste, para o resultado ficar registrado com elas."],
"tr-device":["Interface the traceroute leaves through.","Interface por onde o traceroute sai."],
"tr-queries":["Tries at each hop. The default is 3. More tries show if the loss at a hop is constant.","Tentativas em cada salto. O padrão é 3. Mais tentativas mostram se a perda naquele salto é constante."],
"ip-src":["IP of who starts the connection, before NAT.","IP de quem inicia a conexão, antes do NAT."],
"ip-sport":["Port on the client side. 0 is fine: policies rarely look at it.","Porta do lado do cliente. 0 serve: as políticas raramente olham para ela."],
"ip-dst":["Where the connection goes. For a VIP, use the public IP.","Para onde vai a conexão. Para um VIP, use o IP público."],
"ip-dport":["Port of the service, such as 443.","Porta do serviço, como 443."],
"ip-intf":["Interface where the packet comes in. It has to be the real one, or the policy found will be another.","Interface por onde o pacote entra. Precisa ser a real, senão a política encontrada será outra."],
"ip-grp":["The user group of the FortiGate, as written in the policy. Without it, policies that ask for a group do not match, and the answer can be the wrong policy.","O grupo de usuários do FortiGate, como está na política. Sem ele, políticas que pedem grupo não casam, e a resposta pode ser a política errada."],
"ip-srv":["The name of the LDAP server object, only when the group comes from it. Optional.","O nome do objeto de servidor LDAP, só quando o grupo vem dele. Opcional."],
"ip-proto":["The policy depends on it: the same port on TCP and UDP can match different policies.","A política depende dele: a mesma porta em TCP e UDP pode casar com políticas diferentes."],
"sp-ver":["The version the firewall is on when you run it. It changes the SD-WAN rules command. After the upgrade, set it to the new one.","A versão em que o firewall está quando você roda. Muda o comando das regras de SD-WAN. Depois do upgrade, ajuste para a nova."],
"sp-stg":["Writes BEFORE or AFTER on the first line, so the two files are never mixed up. The checks have to be the same in both.","Escreve BEFORE ou AFTER na primeira linha, para nunca confundir os dois arquivos. As verificações precisam ser as mesmas nos dois."],
"sp-pg":["Without this, a long output stops at `--More--` and the next commands of the paste are lost. It is a config change: it sets the console to `standard` and goes back to `more` at the end. If your SSH client already handles it, leave it off.","Sem isso, uma saída longa para no `--More--` e os próximos comandos da colagem se perdem. É uma mudança de configuração: põe o console em `standard` e volta para `more` no fim. Se o seu cliente SSH já resolve isso, deixe desligado."]
};
TIPS["tr-to"]=TIPS["pg-to"];TIPS["tr-source"]=TIPS["pg-source"];TIPS["tr-use-sdwan"]=TIPS["pg-use-sdwan"];TIPS["tr-rs"]=TIPS["pg-rs"];TIPS["tr-vw"]=TIPS["pg-vw"];
function ib(k){return TIPS[k]?'<button type="button" class="ib" data-tip="'+k+'" aria-label="'+["What it means","O que significa"][L]+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 11v6.500M12 6.700v.1"/></svg></button>':""}
(function(){
  var e=document.createElement("div"),cur=null,tm=0;e.className="itip";e.id="itip";e.setAttribute("role","tooltip");document.body.appendChild(e);
  function show(b){
    clearTimeout(tm);if(cur&&cur!==b)cur.removeAttribute("aria-describedby");cur=b;b.setAttribute("aria-describedby","itip");
    e.innerHTML=md(TIPS[b.dataset.tip][L]).replace(/<code class="ic" tabindex="0" role="button">/g,"<code>");
    var r=b.getBoundingClientRect(),vw=document.documentElement.clientWidth,w=e.offsetWidth,h=e.offsetHeight,up=r.bottom+h+16>innerHeight;
    e.style.left=between(r.left+r.width/2-Math.min(34,w/2),8,Math.max(8,vw-w-8))+"px";e.style.top=(up?r.top-h-9:r.bottom+9)+"px";e.classList.toggle("up",up);e.classList.add("in");
  }
  function hide(){clearTimeout(tm);if(cur)cur.removeAttribute("aria-describedby");cur=null;e.classList.remove("in")}
  main.addEventListener("pointerover",function(v){var b=v.target.closest(".ib");if(!b||v.pointerType==="touch")return;clearTimeout(tm);if(cur)show(b);else tm=setTimeout(function(){show(b)},110)});
  main.addEventListener("pointerout",function(v){if(v.target.closest(".ib")&&v.pointerType!=="touch"){clearTimeout(tm);tm=setTimeout(hide,90)}});
  main.addEventListener("focusin",function(v){var b=v.target.closest(".ib");if(b&&b.matches(":focus-visible"))show(b)});
  main.addEventListener("focusout",function(v){if(v.target.closest(".ib"))hide()});
  /* it sits inside labels: a press on it must not turn the option on */
  main.addEventListener("click",function(v){var b=v.target.closest(".ib");if(!b)return;v.preventDefault();v.stopPropagation();if(cur===b&&e.classList.contains("in")&&!matchMedia("(hover:hover)").matches)hide();else show(b)},true);
  addEventListener("scroll",hide,{passive:true});document.addEventListener("pointerdown",function(v){if(cur&&!v.target.closest(".ib"))hide()},true);
  document.addEventListener("keydown",function(v){if(v.key==="Escape"&&cur){hide();v.stopPropagation()}},true);
})();
