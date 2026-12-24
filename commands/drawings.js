/* what each example draws: scenarios shared by several commands (p) and what each command shows (c). Only commands with a path between devices have one */
window.TOPO={
 "p": {
  "lan": {
   "n": [
    {"i":"pc","r":["Client","Cliente"],"n":"PC-ANA","s":["10.10.14.139"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    {"i":"srv","r":["Server","Servidor"],"n":["Website","Site"],"s":["203.0.113.32"]}
   ],
   "l": [
    {"d":">","t":"HTTPS 443","b":"port3"},
    {"d":">","t":"HTTPS 443","a":"wan1"}
   ],
   "z": [[0,1,["Your network","Sua rede"]],[2,2,"Internet"]],
   "y": ["On **FGT-SP**, the firewall in the middle of the path.","No **FGT-SP**, o firewall no meio do caminho."],
   "o": ["**PC-ANA** behind port3 and the website behind wan1.","**PC-ANA** atrás da port3 e o site atrás da wan1."],
   "f": ["PC-ANA → port3 → FGT-SP → wan1 → website. The reply comes back the opposite way.","PC-ANA → port3 → FGT-SP → wan1 → site. A resposta volta pelo caminho inverso."]
  },
  "pol": {
   "n": [
    {"i":"pc","r":["Client","Cliente"],"n":"PC-ANA","s":["10.10.14.139"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    {"i":"pol","r":"","n":["Policies","Políticas"],"s":[["top to bottom","de cima para baixo"]]},
    {"i":"srv","r":["Server","Servidor"],"n":["Website","Site"],"s":["203.0.113.32"]}
   ],
   "l": [
    {"d":">","t":"HTTPS 443","b":"port3"},
    {"d":">","t":["match?","bate?"]},
    {"d":">","a":"wan1"}
   ],
   "z": [[1,2,["Inside FGT-SP","Dentro do FGT-SP"]],[3,3,"Internet"]],
   "y": ["On **FGT-SP**, which decides if PC-ANA may pass.","No **FGT-SP**, que decide se o PC-ANA pode passar."],
   "o": ["**PC-ANA** behind port3 and the website behind wan1.","**PC-ANA** atrás da port3 e o site atrás da wan1."],
   "f": ["PC-ANA → port3 → policies, from the top down → wan1 → website.","PC-ANA → port3 → políticas, de cima para baixo → wan1 → site."]
  },
  "ping": {
   "n": [
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    {"i":"net","r":["In between","No caminho"],"n":"Internet","s":[]},
    {"i":"srv","r":["Target","Destino"],"n":"dns.google","s":["8.8.8.8"]}
   ],
   "l": [
    {"d":">","t":"ping","a":"wan1"},
    {"d":">"}
   ],
   "z": [[0,0,["Your network","Sua rede"]],[1,2,"Internet"]],
   "y": ["On **FGT-SP**. The ping is born on the FortiGate, not on a PC.","No **FGT-SP**. O ping nasce no FortiGate, não em um PC."],
   "o": ["**8.8.8.8**, a server on the Internet.","**8.8.8.8**, um servidor na Internet."],
   "f": ["FGT-SP → wan1 → Internet → 8.8.8.8, and the reply comes back.","FGT-SP → wan1 → Internet → 8.8.8.8, e a resposta volta."]
  },
  "ports": {
   "n": [
    {"i":"sw","r":["Switch","Switch"],"n":"SW-CORE","s":[]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    {"i":"net","r":["Provider","Operadora"],"n":"Internet","s":[]}
   ],
   "l": [
    {"d":"=","b":"port3"},
    {"d":"=","a":"wan1"}
   ],
   "z": [[0,1,["Your network","Sua rede"]]],
   "y": ["On **FGT-SP**, looking at its own ports.","No **FGT-SP**, olhando as próprias portas."],
   "o": ["**SW-CORE** plugged into port3 and the provider plugged into wan1.","**SW-CORE** ligado na port3 e a operadora ligada na wan1."],
   "f": ["Traffic enters and leaves through both ports. RX is what arrives, TX is what leaves.","O tráfego entra e sai pelas duas portas. RX é o que chega, TX é o que sai."]
  },
  "lag": {
   "n": [
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["LAG_CORE"],"me":1},
    {"i":"sw","r":["Neighbor","Vizinho"],"n":"SW-CORE","s":["LACP"]}
   ],
   "l": [
    {"d":"=","t":"port1 + port2","w":1}
   ],
   "z": [],
   "y": ["On **FGT-SP**, which joins port1 and port2 into LAG_CORE.","No **FGT-SP**, que junta port1 e port2 na LAG_CORE."],
   "o": ["**SW-CORE**, which has to join the same two cables on its side.","**SW-CORE**, que precisa juntar os mesmos dois cabos do lado dele."],
   "f": ["Both sides talk LACP. Traffic is split between the two cables, in both directions.","Os dois lados conversam por LACP. O tráfego se divide entre os dois cabos, nos dois sentidos."]
  },
  "ha": {
   "n": [
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP-1","s":[["primary","primária"]],"me":1},
    {"i":"fw","r":["Cluster partner","Par do cluster"],"n":"FGT-SP-2","s":[["secondary","secundária"]]}
   ],
   "l": [
    {"d":"=","t":"heartbeat","a":"ha1","b":"ha1"}
   ],
   "z": [[0,1,["One HA cluster","Um cluster HA"]]],
   "y": ["On **FGT-SP-1**, the primary. It is the unit passing traffic.","No **FGT-SP-1**, a primária. É a unidade que passa o tráfego."],
   "o": ["**FGT-SP-2**, the secondary. It copies the config and waits.","**FGT-SP-2**, a secundária. Ela copia a configuração e espera."],
   "f": ["The two units talk to each other through the ha1 cable, both ways.","As duas unidades conversam pelo cabo ha1, nos dois sentidos."]
  },
  "bgp": {
   "n": [
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["10.2.0.249","AS 65001"],"me":1},
    {"i":"rt","r":["Neighbor","Vizinho"],"n":"R-DC","s":["10.2.0.250","AS 65002"]},
    {"i":"net","r":["Behind it","Atrás dele"],"n":["DC network","Rede do DC"],"s":["10.10.0.0/16"]}
   ],
   "l": [
    {"d":"=","t":"BGP"},
    {"d":"-"}
   ],
   "z": [[0,0,["Your side","Seu lado"]],[1,2,["Neighbor's side","Lado do vizinho"]]],
   "y": ["On **FGT-SP** (AS 65001).","No **FGT-SP** (AS 65001)."],
   "o": ["**R-DC** (10.2.0.250, AS 65002), the router you speak BGP with.","**R-DC** (10.2.0.250, AS 65002), o roteador com quem você fala BGP."],
   "f": ["Routes go both ways. In this example R-DC tells you: “10.10.0.0/16 is behind me”.","As rotas vão nos dois sentidos. Neste exemplo o R-DC avisa: “a 10.10.0.0/16 está atrás de mim”."]
  },
  "ospf": {
   "n": [
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["10.20.0.1","area 0"],"me":1},
    {"i":"rt","r":["Neighbor","Vizinho"],"n":"R-CORE","s":["10.20.0.2","area 0"]},
    {"i":"net","r":["Behind it","Atrás dele"],"n":["Branch network","Rede da filial"],"s":["10.20.8.0/24"]}
   ],
   "l": [
    {"d":"=","t":"OSPF"},
    {"d":"-"}
   ],
   "z": [[0,0,["Your side","Seu lado"]],[1,2,["Neighbor's side","Lado do vizinho"]]],
   "y": ["On **FGT-SP**, in OSPF area 0.","No **FGT-SP**, na área 0 do OSPF."],
   "o": ["**R-CORE** (10.20.0.2), a router in the same area.","**R-CORE** (10.20.0.2), um roteador da mesma área."],
   "f": ["Both announce what they know. Here R-CORE tells you how to reach 10.20.8.0/24.","Os dois anunciam o que conhecem. Aqui o R-CORE ensina como chegar na 10.20.8.0/24."]
  },
  "route": {
   "n": [
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    [{"i":"rt","r":["Active exit","Saída ativa"],"n":"Gateway 1","s":["10.1.1.1"]},{"i":"rt","r":["Backup exit","Saída reserva"],"n":"Gateway 2","s":["10.1.2.1"]}],
    {"i":"srv","r":["Destination","Destino"],"n":"SRV-APP","s":["192.168.1.99"]}
   ],
   "l": [
    [{"d":">","a":"port1"},{"d":"-","a":"port2"}],
    [{"d":">"},{"d":"-"}]
   ],
   "z": [],
   "y": ["On **FGT-SP**, which has to choose an exit.","No **FGT-SP**, que precisa escolher uma saída."],
   "o": ["**Gateway 1** and **Gateway 2**, two next hops that lead to SRV-APP.","**Gateway 1** e **Gateway 2**, dois próximos saltos que levam ao SRV-APP."],
   "f": ["FGT-SP → port1 → Gateway 1 → 192.168.1.99. Gateway 2 only takes over if the first one fails.","FGT-SP → port1 → Gateway 1 → 192.168.1.99. O Gateway 2 só assume se o primeiro falhar."]
  },
  "nat": {
   "n": [
    {"i":"pc","r":["Visitor","Visitante"],"n":["Customer","Cliente externo"],"s":["198.51.100.7"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["VIP 203.0.113.50"],"me":1},
    {"i":"srv","r":["Real server","Servidor real"],"n":"SRV-WEB","s":["10.10.100.50"]}
   ],
   "l": [
    {"d":">","t":["to 203.0.113.50","para 203.0.113.50"],"b":"wan1"},
    {"d":">","t":["to 10.10.100.50","para 10.10.100.50"],"a":"dmz"}
   ],
   "z": [[0,0,"Internet"],[1,2,["Your network","Sua rede"]]],
   "y": ["On **FGT-SP**, which owns the public IP 203.0.113.50.","No **FGT-SP**, dono do IP público 203.0.113.50."],
   "o": ["A visitor on the Internet and **SRV-WEB**, hidden behind you.","Um visitante na Internet e o **SRV-WEB**, escondido atrás de você."],
   "f": ["From outside to inside: visitor → 203.0.113.50 → FGT-SP changes the destination → 10.10.100.50.","De fora para dentro: visitante → 203.0.113.50 → FGT-SP troca o destino → 10.10.100.50."]
  },
  "snat": {
   "n": [
    {"i":"pc","r":["Client","Cliente"],"n":"PC-ANA","s":["10.10.14.139"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["POOL_INTERNET"],"me":1},
    {"i":"net","r":["Destination","Destino"],"n":"Internet","s":[["sees 203.0.113.60","vê 203.0.113.60"]]}
   ],
   "l": [
    {"d":">","t":["from 10.10.14.139","de 10.10.14.139"],"b":"port3"},
    {"d":">","t":["from 203.0.113.60","de 203.0.113.60"],"a":"wan1"}
   ],
   "z": [[0,1,["Your network","Sua rede"]]],
   "y": ["On **FGT-SP**, which swaps the private IP for a public one.","No **FGT-SP**, que troca o IP privado por um público."],
   "o": ["**PC-ANA** inside. The Internet never sees her real IP.","**PC-ANA** na rede interna. A Internet nunca vê o IP real dele."],
   "f": ["From inside to outside: PC-ANA → FGT-SP changes the source to 203.0.113.60 → Internet.","De dentro para fora: PC-ANA → FGT-SP troca a origem por 203.0.113.60 → Internet."]
  },
  "dns": {
   "n": [
    {"i":"pc","r":["Client","Cliente"],"n":"PC-ANA","s":["10.10.14.139"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["DNS proxy"],"me":1},
    {"i":"dns","r":["DNS server","Servidor DNS"],"n":"FortiGuard DNS","s":["96.45.45.45"]}
   ],
   "l": [
    {"d":">","t":"fortinet.com?","b":"port3"},
    {"d":">","t":["port 53","porta 53"],"a":"wan1"}
   ],
   "z": [[0,1,["Your network","Sua rede"]],[2,2,"Internet"]],
   "y": ["On **FGT-SP**, which answers DNS for the LAN.","No **FGT-SP**, que responde DNS para a LAN."],
   "o": ["**PC-ANA**, who asks, and **96.45.45.45**, who knows the answer.","**PC-ANA**, que pergunta, e **96.45.45.45**, que sabe a resposta."],
   "f": ["The question goes PC-ANA → FGT-SP → 96.45.45.45. The IP comes back the same way.","A pergunta vai PC-ANA → FGT-SP → 96.45.45.45. O IP volta pelo mesmo caminho."]
  },
  "dhcp": {
   "n": [
    {"i":"pc","r":["Client","Cliente"],"n":"PC-ANA","s":[["no IP yet","ainda sem IP"]]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[["DHCP server","Servidor DHCP"],"10.10.14.1"],"me":1}
   ],
   "l": [
    {"d":"=","t":["asks ⇄ offers","pede ⇄ oferece"],"b":"port3"}
   ],
   "z": [[0,1,["Your network","Sua rede"]]],
   "y": ["On **FGT-SP**, which hands out the IPs of this LAN.","No **FGT-SP**, que distribui os IPs desta LAN."],
   "o": ["**PC-ANA**, just plugged in and with no IP.","**PC-ANA**, recém-conectado e sem IP."],
   "f": ["PC-ANA asks → FGT-SP offers an IP → PC-ANA accepts → FGT-SP confirms.","PC-ANA pede → FGT-SP oferece um IP → PC-ANA aceita → FGT-SP confirma."]
  },
  "sdw": {
   "n": [
    {"i":"pc","r":["Client","Cliente"],"n":"PC-ANA","s":["10.10.14.139"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["SD-WAN"],"me":1},
    [{"i":"isp","r":"port1","n":"ISP 1","s":[["12 ms, chosen","12 ms, escolhido"]]},{"i":"isp","r":"port2","n":"ISP 2","s":[["80 ms, waiting","80 ms, em espera"]]}],
    {"i":"srv","r":["Target","Destino"],"n":"dns.google","s":["8.8.8.8"]}
   ],
   "l": [
    {"d":">","b":"port3"},
    [{"d":">"},{"d":"-"}],
    [{"d":">"},{"d":"-"}]
   ],
   "z": [[0,1,["Your network","Sua rede"]]],
   "y": ["On **FGT-SP**, with two Internet links.","No **FGT-SP**, com dois links de Internet."],
   "o": ["**ISP 1** on port1 and **ISP 2** on port2. Both reach 8.8.8.8.","**ISP 1** na port1 e **ISP 2** na port2. Os dois chegam em 8.8.8.8."],
   "f": ["PC-ANA → FGT-SP → the best link now (ISP 1) → 8.8.8.8.","PC-ANA → FGT-SP → o melhor link agora (ISP 1) → 8.8.8.8."]
  },
  "vpn": {
   "n": [
    {"i":"srv","r":["Your LAN","Sua LAN"],"n":["Office","Escritório"],"s":["10.1.0.0/24"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["198.51.100.1"],"me":1},
    {"i":"fw","r":["Neighbor","Vizinho"],"n":"FGT-DC","s":["203.0.113.141"]},
    {"i":"srv","r":["Its LAN","LAN dele"],"n":"Datacenter","s":["10.2.0.0/24"]}
   ],
   "l": [
    {"d":"="},
    {"d":"=","t":"VPN_DC-01","a":"wan1","b":"wan1"},
    {"d":"="}
   ],
   "z": [[0,1,["Your side","Seu lado"]],[2,3,["Other side","Outro lado"]]],
   "y": ["On **FGT-SP** (198.51.100.1), on your end of the tunnel.","No **FGT-SP** (198.51.100.1), na sua ponta do túnel."],
   "o": ["**FGT-DC** (203.0.113.141), the FortiGate on the other end.","**FGT-DC** (203.0.113.141), o FortiGate da outra ponta."],
   "f": ["10.1.0.0/24 ⇄ encrypted tunnel over the Internet ⇄ 10.2.0.0/24. Both ways.","10.1.0.0/24 ⇄ túnel criptografado pela Internet ⇄ 10.2.0.0/24. Nos dois sentidos."]
  },
  "dial": {
   "n": [
    {"i":"user","r":["Remote user","Usuário remoto"],"n":"jdoe","s":["198.51.100.7"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["VPN_RA"],"me":1},
    {"i":"srv","r":["Internal server","Servidor interno"],"n":"SRV-APP","s":["10.10.100.50"]}
   ],
   "l": [
    {"d":">","t":"IPsec","b":"wan1"},
    {"d":">","a":"port3"}
   ],
   "z": [[0,0,"Internet"],[1,2,["Your network","Sua rede"]]],
   "y": ["On **FGT-SP**, which receives the remote users.","No **FGT-SP**, que recebe os usuários remotos."],
   "o": ["**jdoe**, at home, coming from the public IP 198.51.100.7.","**jdoe**, em casa, vindo do IP público 198.51.100.7."],
   "f": ["From outside to inside: jdoe → IPsec tunnel → FGT-SP → SRV-APP.","De fora para dentro: jdoe → túnel IPsec → FGT-SP → SRV-APP."]
  },
  "ssl": {
   "n": [
    {"i":"user","r":["Remote user","Usuário remoto"],"n":"jdoe","s":["198.51.100.7"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["SSL-VPN"],"me":1},
    {"i":"srv","r":["Internal server","Servidor interno"],"n":"SRV-APP","s":["10.10.100.50"]}
   ],
   "l": [
    {"d":">","t":"SSL-VPN","b":"wan1"},
    {"d":">","a":"port3"}
   ],
   "z": [[0,0,"Internet"],[1,2,["Your network","Sua rede"]]],
   "y": ["On **FGT-SP**, which receives the remote users.","No **FGT-SP**, que recebe os usuários remotos."],
   "o": ["**jdoe**, at home, coming from the public IP 198.51.100.7.","**jdoe**, em casa, vindo do IP público 198.51.100.7."],
   "f": ["From outside to inside: jdoe → SSL-VPN tunnel → FGT-SP → SRV-APP.","De fora para dentro: jdoe → túnel SSL-VPN → FGT-SP → SRV-APP."]
  },
  "auth": {
   "n": [
    {"i":"user","r":["User","Usuário"],"n":"jdoe","s":["10.10.14.139"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    {"i":"srv","r":["Who knows the password","Quem sabe a senha"],"n":"LDAP / RADIUS","s":["10.10.100.20"]}
   ],
   "l": [
    {"d":">","t":"login","b":"port3"},
    {"d":"=","t":["valid?","é válido?"]}
   ],
   "z": [[0,2,["Your network","Sua rede"]]],
   "y": ["On **FGT-SP**, which asks for the login.","No **FGT-SP**, que pede o login."],
   "o": ["**jdoe**, who wants access, and the **LDAP / RADIUS** server that checks the password.","**jdoe**, que quer acesso, e o servidor **LDAP / RADIUS**, que confere a senha."],
   "f": ["jdoe → FGT-SP → server. The server answers yes or no, and FGT-SP opens or blocks.","jdoe → FGT-SP → servidor. O servidor responde sim ou não, e o FGT-SP libera ou bloqueia."]
  },
  "saml": {
   "n": [
    {"i":"user","r":["User","Usuário"],"n":"jdoe","s":["10.10.14.139"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[["SP: trusts the IdP","SP: confia no IdP"]],"me":1},
    {"i":"idp","r":"IdP","n":"Entra ID","s":[["checks password","confere a senha"]]}
   ],
   "l": [
    {"d":">","t":"login"},
    {"d":"=","t":"SAML"}
   ],
   "z": [[0,1,["Your network","Sua rede"]],[2,2,"Internet"]],
   "y": ["On **FGT-SP**, the service provider (SP). It never sees the password.","No **FGT-SP**, o provedor de serviço (SP). Ele nunca vê a senha."],
   "o": ["The **IdP** (Entra ID here), which checks who the user is.","O **IdP** (aqui, o Entra ID), que confere quem é o usuário."],
   "f": ["jdoe opens FGT-SP → is sent to the IdP to log in → comes back to FGT-SP with a signed answer.","jdoe abre o FGT-SP → é enviado ao IdP para logar → volta ao FGT-SP com uma resposta assinada."]
  },
  "fsso": {
   "n": [
    {"i":"user","r":["User","Usuário"],"n":"jdoe","s":["10.10.14.139"]},
    {"i":"srv","r":["Windows login","Login do Windows"],"n":"DC-01","s":["10.10.100.20"]},
    {"i":"srv","r":["Neighbor","Vizinho"],"n":"FSSO Collector","s":["10.10.100.21"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1}
   ],
   "l": [
    {"d":">","t":"login"},
    {"d":">","t":["who logged in","quem logou"]},
    {"d":">","t":["user = IP","usuário = IP"],"a":"TCP 8000"}
   ],
   "z": [[0,3,["Your network","Sua rede"]]],
   "y": ["On **FGT-SP**, which needs to know who is behind each IP.","No **FGT-SP**, que precisa saber quem está atrás de cada IP."],
   "o": ["The **FSSO Collector** (10.10.100.21), which tells you the logins of the domain.","O **FSSO Collector** (10.10.100.21), que informa os logins do domínio."],
   "f": ["jdoe logs in to Windows → DC-01 → Collector → FGT-SP. It is FGT-SP that opens the connection to port 8000.","jdoe loga no Windows → DC-01 → Collector → FGT-SP. Quem abre a conexão na porta 8000 é o FGT-SP."]
  },
  "ems": {
   "n": [
    {"i":"pc","r":["Client","Cliente"],"n":"FortiClient","s":["10.10.12.68"]},
    {"i":"ems","r":["Neighbor","Vizinho"],"n":"EMS01","s":["10.10.100.30"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1}
   ],
   "l": [
    {"d":">","t":"TCP 8013"},
    {"d":"=","t":"TCP 443 / 8015"}
   ],
   "z": [[0,2,["Your network","Sua rede"]]],
   "y": ["On **FGT-SP**, which asks EMS about each computer.","No **FGT-SP**, que consulta o EMS sobre cada computador."],
   "o": ["**EMS01**, the server that manages the FortiClients.","**EMS01**, o servidor que gerencia os FortiClients."],
   "f": ["FortiClient reports to EMS01. FGT-SP connects to EMS01 and receives the tags.","O FortiClient reporta ao EMS01. O FGT-SP conecta no EMS01 e recebe as tags."]
  },
  "ztna": {
   "n": [
    {"i":"pc","r":["Client","Cliente"],"n":"FortiClient","s":["10.10.12.68",["tag: compliant","tag: conforme"]]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[["ZTNA proxy","Proxy ZTNA"]],"me":1},
    {"i":"srv","r":["Protected app","App protegido"],"n":"SRV-APP","s":["10.10.100.50"]}
   ],
   "l": [
    {"d":">","t":["HTTPS + certificate","HTTPS + certificado"]},
    {"d":">","t":["only if allowed","só se permitido"]}
   ],
   "z": [[1,2,["Your network","Sua rede"]]],
   "y": ["On **FGT-SP**, the guard in front of the app.","No **FGT-SP**, o porteiro na frente do app."],
   "o": ["The computer with **FortiClient** (10.10.12.68), which wants to open SRV-APP.","O computador com **FortiClient** (10.10.12.68), que quer abrir o SRV-APP."],
   "f": ["FortiClient → FGT-SP checks certificate and tag → SRV-APP.","FortiClient → FGT-SP confere certificado e tag → SRV-APP."]
  },
  "fgd": {
   "n": [
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    {"i":"net","r":["In between","No caminho"],"n":"Internet","s":[]},
    {"i":"fgd","r":["Fortinet service","Serviço da Fortinet"],"n":"FortiGuard","s":["service.fortiguard.net"]}
   ],
   "l": [
    {"d":">","t":["asks","pergunta"],"a":"wan1"},
    {"d":"=","t":["rating, updates","categoria, updates"]}
   ],
   "z": [[0,0,["Your network","Sua rede"]],[1,2,"Internet"]],
   "y": ["On **FGT-SP**, which is the client here.","No **FGT-SP**, que aqui é o cliente."],
   "o": ["**FortiGuard**, the Fortinet cloud with categories and signatures.","**FortiGuard**, a nuvem da Fortinet com categorias e assinaturas."],
   "f": ["FGT-SP → wan1 → FortiGuard. The answer or the new signature comes back.","FGT-SP → wan1 → FortiGuard. A resposta ou a assinatura nova volta."]
  },
  "faz": {
   "n": [
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    {"i":"faz","r":["Receives the logs","Recebe os logs"],"n":"FAZ-01","s":["10.10.100.40"]}
   ],
   "l": [
    {"d":">","t":["logs, TCP 514","logs, TCP 514"]}
   ],
   "z": [[0,1,["Your network","Sua rede"]]],
   "y": ["On **FGT-SP**, which sends the logs. You are not on the FortiAnalyzer.","No **FGT-SP**, que envia os logs. Você não está no FortiAnalyzer."],
   "o": ["**FAZ-01** (10.10.100.40), the FortiAnalyzer that stores them.","**FAZ-01** (10.10.100.40), o FortiAnalyzer que guarda."],
   "f": ["FGT-SP → FAZ-01. The FortiGate always starts the connection.","FGT-SP → FAZ-01. É sempre o FortiGate que inicia a conexão."]
  },
  "fazs": {
   "n": [
    [{"i":"fw","r":["Sends logs","Envia logs"],"n":"FGT-SP","s":[]},{"i":"fw","r":["Sends logs","Envia logs"],"n":"FGT-RJ","s":[]}],
    {"i":"faz","r":["You are here","Você está aqui"],"n":"FAZ-01","s":["10.10.100.40"],"me":1}
   ],
   "l": [
    [{"d":">","t":"logs"},{"d":">","t":"logs"}]
   ],
   "z": [],
   "y": ["On **FAZ-01**, the FortiAnalyzer. This command does not exist on the FortiGate.","No **FAZ-01**, o FortiAnalyzer. Este comando não existe no FortiGate."],
   "o": ["**FGT-SP** and **FGT-RJ**, two FortiGates that send logs to you.","**FGT-SP** e **FGT-RJ**, dois FortiGates que enviam logs para você."],
   "f": ["Each FortiGate → FAZ-01.","Cada FortiGate → FAZ-01."]
  },
  "sys": {
   "n": [
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    {"i":"srv","r":["Receives the logs","Recebe os logs"],"n":"SYSLOG-01","s":["10.10.100.60"]}
   ],
   "l": [
    {"d":">","t":["logs, UDP 514","logs, UDP 514"]}
   ],
   "z": [[0,1,["Your network","Sua rede"]]],
   "y": ["On **FGT-SP**, which sends the logs.","No **FGT-SP**, que envia os logs."],
   "o": ["**SYSLOG-01** (10.10.100.60), the server that stores them.","**SYSLOG-01** (10.10.100.60), o servidor que guarda."],
   "f": ["FGT-SP → SYSLOG-01, one way only.","FGT-SP → SYSLOG-01, só nesse sentido."]
  },
  "fmg": {
   "n": [
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    {"i":"fmg","r":["Manages you","Gerencia você"],"n":"FMG-01","s":["10.10.100.50"]}
   ],
   "l": [
    {"d":"=","t":"FGFM, TCP 541"}
   ],
   "z": [[0,1,["Your network","Sua rede"]]],
   "y": ["On **FGT-SP**, the managed one.","No **FGT-SP**, o gerenciado."],
   "o": ["**FMG-01** (10.10.100.50), the FortiManager that controls it.","**FMG-01** (10.10.100.50), o FortiManager que o controla."],
   "f": ["A single tunnel on TCP 541. FMG-01 sends config, FGT-SP sends status.","Um único túnel na TCP 541. O FMG-01 envia configuração, o FGT-SP envia status."]
  },
  "fmgs": {
   "n": [
    {"i":"fmg","r":["You are here","Você está aqui"],"n":"FMG-01","s":["10.10.100.50"],"me":1},
    [{"i":"fw","r":["Managed","Gerenciado"],"n":"FGT-BRANCH-01","s":[]},{"i":"fw","r":["Managed","Gerenciado"],"n":"FGT-BRANCH-02","s":[]}]
   ],
   "l": [
    [{"d":"=","t":"TCP 541"},{"d":"=","t":"TCP 541"}]
   ],
   "z": [],
   "y": ["On **FMG-01**, the FortiManager. This command does not exist on the FortiGate.","No **FMG-01**, o FortiManager. Este comando não existe no FortiGate."],
   "o": ["**FGT-BRANCH-01** and **FGT-BRANCH-02**, the FortiGates you manage.","**FGT-BRANCH-01** e **FGT-BRANCH-02**, os FortiGates que você gerencia."],
   "f": ["FMG-01 ⇄ each branch, one tunnel for each.","FMG-01 ⇄ cada filial, um túnel para cada uma."]
  },
  "fac": {
   "n": [
    {"i":"key","r":["You are here","Você está aqui"],"n":"FAC-01","s":["10.10.100.35"],"me":1},
    {"i":"ad","r":["LDAP server","Servidor LDAP"],"n":"DC-01","s":["10.10.100.20"]}
   ],
   "l": [
    {"d":"=","t":["LDAP filter","filtro LDAP"]}
   ],
   "z": [],
   "y": ["In the **FortiAuthenticator** GUI.","Na GUI do **FortiAuthenticator**."],
   "o": ["**DC-01**, the Active Directory server.","**DC-01**, o servidor do Active Directory."],
   "f": ["FAC-01 asks → DC-01 answers with the users that match.","FAC-01 pergunta → DC-01 responde com os usuários que casam."]
  }
 },
 "c": {
  "flow-builder": {"p":"lan","h":"n1"},
  "lookup-builder": {"p":"pol","h":"n2"},
  "sniffer-builder": {"p":"lan","h":"l0,l1"},
  "list-filtered-sessions": {"p":"lan","h":"l0,l1"},
  "ping-with-options": {"p":"ping","h":"l0,n2"},
  "find-the-path-mtu": {"p":"ping","h":"n1","n":[{"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},{"i":"rt","r":["In between","No caminho"],"n":["Router","Roteador"],"s":["MTU 1400?"]},{"i":"srv","r":["Target","Destino"],"n":"dns.google","s":["8.8.8.8"]}],"l":[{"d":">","t":"1472 + 28 = 1500","a":"wan1"},{"d":">"}],"z":[],"o":["**8.8.8.8**, and the routers between you and it.","**8.8.8.8**, e os roteadores entre você e ele."],"f":["FGT-SP → each router → 8.8.8.8. With `df-bit yes` no router may split the packet.","FGT-SP → cada roteador → 8.8.8.8. Com `df-bit yes`, nenhum roteador pode dividir o pacote."]},
  "ping-following-sd-wan": {"p":"sdw","h":"n1a","n":[{"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["SD-WAN"],"me":1},[{"i":"isp","r":"port1","n":"ISP 1","s":[["12 ms, chosen","12 ms, escolhido"]]},{"i":"isp","r":"port2","n":"ISP 2","s":[["80 ms, waiting","80 ms, em espera"]]}],{"i":"srv","r":["Target","Destino"],"n":"dns.google","s":["8.8.8.8"]}],"l":[[{"d":">"},{"d":"-"}],[{"d":">"},{"d":"-"}]],"z":[],"f":["FGT-SP → the link chosen by the rule (ISP 1) → 8.8.8.8.","FGT-SP → o link escolhido pela regra (ISP 1) → 8.8.8.8."],"y":["On **FGT-SP**. The ping is born here and follows the SD-WAN rules.","No **FGT-SP**. O ping nasce aqui e segue as regras de SD-WAN."]},
  "traceroute-2": {"p":"ping","h":"n1,n2","n":[{"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},{"i":"rt","r":["Hop 1","Salto 1"],"n":"192.0.2.1","s":["1 ms"]},{"i":"rt","r":["Hop 2","Salto 2"],"n":"198.51.100.9","s":["8 ms"]},{"i":"srv","r":["Target","Destino"],"n":"dns.google","s":["8.8.8.8"]}],"l":[{"d":">","a":"wan1"},{"d":">"},{"d":">"}],"z":[],"y":["On **FGT-SP**, where the test starts.","No **FGT-SP**, onde o teste começa."],"o":["**Hop 1** and **Hop 2**, the routers on the way to the target.","**Salto 1** e **Salto 2**, os roteadores no caminho até o destino."],"f":["FGT-SP → hop 1 → hop 2 → target. Each router answers with its own IP and time.","FGT-SP → salto 1 → salto 2 → destino. Cada roteador responde com o próprio IP e tempo."]},
  "telnet-to-test-a-tcp-port": {"p":"ping","h":"n1","n":[{"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},{"i":"srv","r":["Server","Servidor"],"n":"SRV-LINUX","s":["10.10.100.232"]}],"l":[{"d":">","t":["TCP 22, open?","TCP 22, aberta?"],"a":"port3"}],"z":[[0,1,["Your network","Sua rede"]]],"y":["On **FGT-SP**, which acts as the client here.","No **FGT-SP**, que aqui faz o papel de cliente."],"o":["**SRV-LINUX** (10.10.100.232), which should be listening on port 22.","**SRV-LINUX** (10.10.100.232), que deveria escutar na porta 22."],"f":["FGT-SP → port3 → SRV-LINUX. No firewall policy applies, because the traffic starts on the FortiGate.","FGT-SP → port3 → SRV-LINUX. Nenhuma política de firewall se aplica, porque o tráfego nasce no FortiGate."]},
  "interface-throughput-test": {"p":"ports","h":"l0,l1","n":[{"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[["iperf client","cliente iperf"]],"me":1},{"i":"sw","r":["In between","No caminho"],"n":"SW-CORE","s":[]},{"i":"srv","r":["Neighbor","Vizinho"],"n":"SRV-IPERF","s":["10.10.100.50"]}],"l":[{"d":">","t":["test traffic","tráfego de teste"],"a":"port3"},{"d":">"}],"z":[[0,2,["Your network","Sua rede"]]],"y":["On **FGT-SP**, which generates the test traffic.","No **FGT-SP**, que gera o tráfego de teste."],"o":["**SRV-IPERF** (10.10.100.50), a machine running iperf as server.","**SRV-IPERF** (10.10.100.50), uma máquina com iperf no modo servidor."],"f":["FGT-SP → SW-CORE → SRV-IPERF, at full speed.","FGT-SP → SW-CORE → SRV-IPERF, na velocidade máxima."]},
  "lacp-detail": {"p":"lag","h":"l0"},
  "ha-status": {"p":"ha","h":"n0,n1"},
  "jump-to-another-cluster-member": {"p":"ha","h":"n1","l":[{"d":">","t":"login","a":"ha1","b":"ha1"}],"f":["You on FGT-SP-1 → ha1 cable → CLI of FGT-SP-2.","Você no FGT-SP-1 → cabo ha1 → CLI do FGT-SP-2."]},
  "which-route-the-firewall-uses-for-an-ip": {"p":"route","h":"n1a"},
  "neighbor-summary": {"p":"bgp","h":"n1a,n1b","n":[{"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["AS 65001"],"me":1},[{"i":"rt","r":["Neighbor","Vizinho"],"n":"R-DC","s":["10.2.0.250"]},{"i":"rt","r":["Neighbor","Vizinho"],"n":"R-CLOUD","s":["10.2.0.251"]}]],"l":[[{"d":"=","t":"BGP"},{"d":"=","t":"BGP"}]],"z":[],"o":["**R-DC** (10.2.0.250) and **R-CLOUD** (10.2.0.251), your BGP neighbors.","**R-DC** (10.2.0.250) e **R-CLOUD** (10.2.0.251), seus vizinhos BGP."],"f":["FGT-SP ⇄ each neighbor. Routes go both ways, one session for each.","FGT-SP ⇄ cada vizinho. As rotas vão nos dois sentidos, uma sessão para cada."]},
  "advertised-routes": {"p":"bgp","h":"l1","n":[{"i":"srv","r":["Behind you","Atrás de você"],"n":["Your network","Sua rede"],"s":["10.1.0.0/24"]},{"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["10.2.0.249","AS 65001"],"me":1},{"i":"rt","r":["Neighbor","Vizinho"],"n":"R-DC","s":["10.2.0.250","AS 65002"]}],"l":[{"d":"-"},{"d":">","t":["routes you send","rotas que você envia"]}],"z":[[0,1,["Your side","Seu lado"]],[2,2,["Neighbor's side","Lado do vizinho"]]],"f":["**You → neighbor.** FGT-SP tells R-DC: “to reach 10.1.0.0/24, send it to me”.","**Você → vizinho.** O FGT-SP avisa o R-DC: “para chegar na 10.1.0.0/24, mande para mim”."]},
  "received-routes": {"p":"bgp","h":"l0","l":[{"d":"<","t":["routes it sends","rotas que ele envia"]},{"d":"-"}],"f":["**Neighbor → you.** R-DC tells FGT-SP: “to reach 10.10.0.0/16, send it to me”.","**Vizinho → você.** O R-DC avisa o FGT-SP: “para chegar na 10.10.0.0/16, mande para mim”."]},
  "neighbors-and-adjacency-state": {"p":"ospf","h":"n1"},
  "virtual-ips-dnat-2": {"p":"nat","h":"n2"},
  "central-snat-table": {"p":"snat","h":"l1"},
  "test-name-resolution": {"p":"ping","h":"n1","n":[{"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},{"i":"dns","r":["DNS server","Servidor DNS"],"n":"FortiGuard DNS","s":["96.45.45.45"]},{"i":"srv","r":["Target","Destino"],"n":"FortiGuard","s":["update.fortiguard.net"]}],"l":[{"d":"=","t":["1. name → IP","1. nome → IP"],"a":"wan1"},{"d":"-"}],"z":[[0,0,["Your network","Sua rede"]],[1,2,"Internet"]],"y":["On **FGT-SP**, which needs to turn the name into an IP.","No **FGT-SP**, que precisa transformar o nome em IP."],"o":["The **DNS server**, which knows the IP, and the target itself.","O **servidor DNS**, que sabe o IP, e o próprio destino."],"f":["First FGT-SP → DNS server. Then, with the IP in hand, FGT-SP → target.","Primeiro FGT-SP → servidor DNS. Depois, com o IP em mãos, FGT-SP → destino."]},
  "dns-proxy-debug": {"p":"dns","h":"l0,l1"},
  "dhcp-server-debug": {"p":"dhcp","h":"l0"},
  "sd-wan-health-checks": {"p":"sdw","h":"l1a,l1b"},
  "sd-wan-rules-and-the-member-each-one-picked": {"p":"sdw","h":"n2a"},
  "link-monitor-state": {"p":"ping","h":"n2","n":[{"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},{"i":"rt","r":["Next hop","Próximo salto"],"n":"Gateway MPLS","s":["10.1.1.1"]},{"i":"srv","r":["Target","Destino"],"n":"dns.google","s":["8.8.8.8"]}],"l":[{"d":">","t":["probe","teste"],"a":"port1"},{"d":">"}],"z":[],"y":["On **FGT-SP**, which tests the path all the time.","No **FGT-SP**, que testa o caminho o tempo todo."],"o":["**Gateway MPLS**, the next hop, and **8.8.8.8**, the target of the test.","**Gateway MPLS**, o próximo salto, e **8.8.8.8**, o alvo do teste."],"f":["FGT-SP → port1 → gateway → 8.8.8.8, and the reply has to come back.","FGT-SP → port1 → gateway → 8.8.8.8, e a resposta precisa voltar."]},
  "create-a-link-monitor-probe": {"p":"ping","h":"l0,l1","n":[{"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},{"i":"rt","r":["Next hop","Próximo salto"],"n":"Gateway MPLS","s":["10.1.1.1"]},{"i":"srv","r":["Target","Destino"],"n":"dns.google","s":["8.8.8.8"]}],"l":[{"d":">","t":["probe","teste"],"a":"port1"},{"d":">"}],"z":[],"y":["On **FGT-SP**, which tests the path all the time.","No **FGT-SP**, que testa o caminho o tempo todo."],"o":["**Gateway MPLS**, the next hop, and **8.8.8.8**, the target of the test.","**Gateway MPLS**, o próximo salto, e **8.8.8.8**, o alvo do teste."],"f":["FGT-SP → port1 → gateway → 8.8.8.8, and the reply has to come back.","FGT-SP → port1 → gateway → 8.8.8.8, e a resposta precisa voltar."]},
  "check-whether-phase-1-is-up": {"p":"vpn","h":"n2"},
  "phase-2-sas-selectors-and-counters": {"p":"vpn","h":"n0,n3"},
  "debug-ike-negotiation": {"p":"vpn","h":"l1"},
  "list-dial-up-instances": {"p":"dial","h":"n0a,n0b","n":[[{"i":"user","r":["Remote user","Usuário remoto"],"n":"jdoe","s":["VPN_RA_0"]},{"i":"user","r":["Remote user","Usuário remoto"],"n":"msilva","s":["VPN_RA_1"]}],{"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["VPN_RA"],"me":1},{"i":"srv","r":["Internal server","Servidor interno"],"n":"SRV-APP","s":["10.10.100.50"]}],"l":[[{"d":">","t":"IPsec"},{"d":">","t":"IPsec"}],{"d":">","a":"port3"}],"z":[],"o":["**jdoe** and **msilva**. Each one gets an instance: VPN_RA_0, VPN_RA_1.","**jdoe** e **msilva**. Cada um recebe uma instância: VPN_RA_0, VPN_RA_1."]},
  "debug-a-dial-up-phase-1-by-name": {"p":"dial","h":"l0"},
  "ssl-vpn-general-debug": {"p":"ssl","h":"l1","n":[{"i":"user","r":["Remote user","Usuário remoto"],"n":"jdoe","s":["198.51.100.7"]},{"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["SSL-VPN"],"me":1},{"i":"srv","r":["Who knows the password","Quem sabe a senha"],"n":"LDAP / RADIUS","s":["10.10.100.20"]}],"l":[{"d":">","t":"login","b":"wan1"},{"d":"=","t":["valid?","é válido?"]}],"z":[[0,0,"Internet"],[1,2,["Your network","Sua rede"]]],"o":["**jdoe**, coming from the Internet, and the **LDAP / RADIUS** server that checks the password.","**jdoe**, vindo da Internet, e o servidor **LDAP / RADIUS**, que confere a senha."],"f":["jdoe → FGT-SP → LDAP / RADIUS. The answer decides if the VPN opens.","jdoe → FGT-SP → LDAP / RADIUS. A resposta decide se a VPN abre."]},
  "local-user-and-password-debug": {"p":"auth","h":"l1"},
  "saml-authentication-debug": {"p":"saml","h":"l1"},
  "ssl-vpn-with-saml": {"p":"saml","h":"l0,l1","n":[{"i":"user","r":["Remote user","Usuário remoto"],"n":"jdoe","s":["198.51.100.7"]},{"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["SSL-VPN"],"me":1},{"i":"idp","r":"IdP","n":"Entra ID","s":[["checks password","confere a senha"]]}],"l":[{"d":">","t":"SSL-VPN","b":"wan1"},{"d":"=","t":"SAML"}],"z":[[1,1,["Your network","Sua rede"]]],"o":["**jdoe** (198.51.100.7) and the **IdP**, which checks who he is.","**jdoe** (198.51.100.7) e o **IdP**, que confere quem ele é."],"f":["jdoe → FGT-SP → login at the IdP → back to FGT-SP → VPN up.","jdoe → FGT-SP → login no IdP → volta ao FGT-SP → VPN ativa."]},
  "fsso-collector-status": {"p":"fsso","h":"l2"},
  "verify-the-ems-certificate-and-connection": {"p":"ems","h":"l1"},
  "ems-connector-debug": {"p":"ems","h":"l1"},
  "ztna-wad-debug": {"p":"ztna","h":"n1","n":[{"i":"pc","r":["Client","Cliente"],"n":"FortiClient","s":["198.51.100.7",["tag: compliant","tag: conforme"]]},{"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[["ZTNA proxy","Proxy ZTNA"]],"me":1},{"i":"srv","r":["Protected app","App protegido"],"n":"SRV-APP","s":["10.10.100.50"]}],"z":[[0,0,"Internet"],[1,2,["Your network","Sua rede"]]],"o":["The computer with **FortiClient**, outside the office (198.51.100.7).","O computador com **FortiClient**, fora do escritório (198.51.100.7)."]},
  "fortiguard-rating-servers-and-connectivity": {"p":"fgd","h":"n2"},
  "update-debug": {"p":"fgd","h":"l0,l1"},
  "faz-test-connectivity": {"p":"faz","h":"l0,n1"},
  "syslog-server-settings": {"p":"sys","h":"n1"},
  "generate-test-logs": {"p":"faz","h":"n1a,n1b","n":[{"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},[{"i":"srv","r":["Receives","Recebe"],"n":"SYSLOG-01","s":["10.10.100.60"]},{"i":"faz","r":["Receives","Recebe"],"n":"FAZ-01","s":["10.10.100.40"]}]],"l":[[{"d":">","t":["test log","log de teste"]},{"d":">","t":["test log","log de teste"]}]],"z":[],"y":["On **FGT-SP**, which invents the logs.","No **FGT-SP**, que inventa os logs."],"o":["**SYSLOG-01** and **FAZ-01**, which should receive them.","**SYSLOG-01** e **FAZ-01**, que deveriam receber."],"f":["FGT-SP → each log server.","FGT-SP → cada servidor de log."]},
  "faz-connected-devices": {"p":"fazs","h":"n0a,n0b"},
  "fmg-status-on-fgt": {"p":"fmg","h":"l0,n1"},
  "fmg-port-541": {"p":"fmg","h":"l0"},
  "fgfmd-debug": {"p":"fmg","h":"n0,l0"},
  "dvm-device-list": {"p":"fmgs","h":"n1a,n1b"},
  "reclaim-tunnel": {"p":"fmgs","h":"l0a","o":["**FGT-BRANCH-01**, which lost contact with you.","**FGT-BRANCH-01**, que perdeu o contato com você."],"l":[[{"d":">","t":["reopen","reabrir"]},{"d":"=","t":"TCP 541"}]],"f":["FMG-01 → FGT-BRANCH-01. The other branch is not touched.","FMG-01 → FGT-BRANCH-01. A outra filial não é afetada."]},
  "fgfmsd-debug": {"p":"fmgs","h":"n0,l0a","o":["**FGT-BRANCH-01**, the device you filter in the debug.","**FGT-BRANCH-01**, o equipamento que você filtra no debug."]},
  "fac-ldap-user-filter": {"p":"fac","h":"l0"}
 }
};
