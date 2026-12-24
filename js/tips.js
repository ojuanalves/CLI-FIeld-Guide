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
