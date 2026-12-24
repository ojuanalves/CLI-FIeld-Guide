/* what each example draws: scenarios shared by several commands (p) and what each command shows (c) */
window.TOPO={
 "p": {
  "local": {
   "n": [
    {"i":"pc","r":["Your PC","Seu PC"],"n":"PC-ADMIN","s":["10.10.99.10"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1}
   ],
   "l": [{"d":">","t":"SSH"}],
   "z": [],
   "y": [
    "On your PC, logged in to **FGT-SP** by SSH. The command runs on the FortiGate, not on the PC.",
    "No seu PC, conectado ao **FGT-SP** por SSH. O comando roda no FortiGate, não no PC."
   ],
   "f": [
    "PC-ADMIN → FGT-SP. The FortiGate answers by itself and asks no other device.",
    "PC-ADMIN → FGT-SP. O FortiGate responde sozinho, sem consultar outro equipamento."
   ]
  },
  "cpu": {
   "n": [
    {"i":"pc","r":["Your PC","Seu PC"],"n":"PC-ADMIN","s":["10.10.99.10"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    {"i":"cpu","r":"","n":"CPU","s":[]}
   ],
   "l": [{"d":">","t":"SSH"},{"d":">"}],
   "z": [[1,2,["Inside FGT-SP","Dentro do FGT-SP"]]],
   "y": [
    "On your PC, logged in to **FGT-SP** by SSH. The command runs on the FortiGate, not on the PC.",
    "No seu PC, conectado ao **FGT-SP** por SSH. O comando roda no FortiGate, não no PC."
   ],
   "f": ["PC-ADMIN → FGT-SP → its own CPU. Nothing goes out to the network.","PC-ADMIN → FGT-SP → CPU do próprio equipamento. Nada sai para a rede."]
  },
  "mem": {
   "n": [
    {"i":"pc","r":["Your PC","Seu PC"],"n":"PC-ADMIN","s":["10.10.99.10"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    {"i":"mem","r":"","n":["Memory","Memória"],"s":[]}
   ],
   "l": [{"d":">","t":"SSH"},{"d":">"}],
   "z": [[1,2,["Inside FGT-SP","Dentro do FGT-SP"]]],
   "y": [
    "On your PC, logged in to **FGT-SP** by SSH. The command runs on the FortiGate, not on the PC.",
    "No seu PC, conectado ao **FGT-SP** por SSH. O comando roda no FortiGate, não no PC."
   ],
   "f": [
    "PC-ADMIN → FGT-SP → its own memory. Nothing goes out to the network.",
    "PC-ADMIN → FGT-SP → memory do próprio equipamento. Nada sai para a rede."
   ]
  },
  "proc": {
   "n": [
    {"i":"pc","r":["Your PC","Seu PC"],"n":"PC-ADMIN","s":["10.10.99.10"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    {"i":"proc","r":"","n":["Processes","Processos"],"s":[]}
   ],
   "l": [{"d":">","t":"SSH"},{"d":">"}],
   "z": [[1,2,["Inside FGT-SP","Dentro do FGT-SP"]]],
   "y": [
    "On your PC, logged in to **FGT-SP** by SSH. The command runs on the FortiGate, not on the PC.",
    "No seu PC, conectado ao **FGT-SP** por SSH. O comando roda no FortiGate, não no PC."
   ],
   "f": [
    "PC-ADMIN → FGT-SP → its own processes. Nothing goes out to the network.",
    "PC-ADMIN → FGT-SP → processes do próprio equipamento. Nada sai para a rede."
   ]
  },
  "cfg": {
   "n": [
    {"i":"pc","r":["Your PC","Seu PC"],"n":"PC-ADMIN","s":["10.10.99.10"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    {"i":"cfg","r":"","n":["Configuration","Configuração"],"s":[]}
   ],
   "l": [{"d":">","t":"SSH"},{"d":">"}],
   "z": [[1,2,["Inside FGT-SP","Dentro do FGT-SP"]]],
   "y": [
    "On your PC, logged in to **FGT-SP** by SSH. The command runs on the FortiGate, not on the PC.",
    "No seu PC, conectado ao **FGT-SP** por SSH. O comando roda no FortiGate, não no PC."
   ],
   "f": [
    "PC-ADMIN → FGT-SP → its own configuration. Nothing goes out to the network.",
    "PC-ADMIN → FGT-SP → configuration do próprio equipamento. Nada sai para a rede."
   ]
  },
  "lan": {
   "n": [
    {"i":"pc","r":["Client","Cliente"],"n":"PC-ANA","s":["10.10.14.139"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    {"i":"srv","r":["Server","Servidor"],"n":["Website","Site"],"s":["203.0.113.32"]}
   ],
   "l": [{"d":">","t":"HTTPS 443","b":"port3"},{"d":">","t":"HTTPS 443","a":"wan1"}],
   "z": [[0,1,["Your network","Sua rede"]],[2,2,"Internet"]],
   "y": ["On **FGT-SP**, the firewall in the middle of the path.","No **FGT-SP**, o firewall no meio do caminho."],
   "o": ["**PC-ANA** behind port3 and the website behind wan1.","**PC-ANA** atrás da port3 e o site atrás da wan1."],
   "f": [
    "PC-ANA → port3 → FGT-SP → wan1 → website. The reply comes back the opposite way.",
    "PC-ANA → port3 → FGT-SP → wan1 → site. A resposta volta pelo caminho inverso."
   ]
  },
  "pol": {
   "n": [
    {"i":"pc","r":["Client","Cliente"],"n":"PC-ANA","s":["10.10.14.139"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    {"i":"pol","r":"","n":["Policies","Políticas"],"s":[["top to bottom","de cima para baixo"]]},
    {"i":"srv","r":["Server","Servidor"],"n":["Website","Site"],"s":["203.0.113.32"]}
   ],
   "l": [{"d":">","t":"HTTPS 443","b":"port3"},{"d":">","t":["match?","bate?"]},{"d":">","a":"wan1"}],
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
   "l": [{"d":">","t":"ping","a":"wan1"},{"d":">"}],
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
   "l": [{"d":"=","b":"port3"},{"d":"=","a":"wan1"}],
   "z": [[0,1,["Your network","Sua rede"]]],
   "y": ["On **FGT-SP**, looking at its own ports.","No **FGT-SP**, olhando as próprias portas."],
   "o": ["**SW-CORE** plugged into port3 and the provider plugged into wan1.","**SW-CORE** ligado na port3 e a operadora ligada na wan1."],
   "f": [
    "Traffic enters and leaves through both ports. RX is what arrives, TX is what leaves.",
    "O tráfego entra e sai pelas duas portas. RX é o que chega, TX é o que sai."
   ]
  },
  "lag": {
   "n": [
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["LAG_CORE"],"me":1},
    {"i":"sw","r":["Neighbor","Vizinho"],"n":"SW-CORE","s":["LACP"]}
   ],
   "l": [{"d":"=","t":"port1 + port2","w":1}],
   "z": [],
   "y": ["On **FGT-SP**, which joins port1 and port2 into LAG_CORE.","No **FGT-SP**, que junta port1 e port2 na LAG_CORE."],
   "o": ["**SW-CORE**, which has to join the same two cables on its side.","**SW-CORE**, que precisa juntar os mesmos dois cabos do lado dele."],
   "f": [
    "Both sides talk LACP. Traffic is split between the two cables, in both directions.",
    "Os dois lados conversam por LACP. O tráfego se divide entre os dois cabos, nos dois sentidos."
   ]
  },
  "ha": {
   "n": [
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP-1","s":[["primary","primária"]],"me":1},
    {"i":"fw","r":["Cluster partner","Par do cluster"],"n":"FGT-SP-2","s":[["secondary","secundária"]]}
   ],
   "l": [{"d":"=","t":"heartbeat","a":"ha1","b":"ha1"}],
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
   "l": [{"d":"=","t":"BGP"},{"d":"-"}],
   "z": [[0,0,["Your side","Seu lado"]],[1,2,["Neighbor's side","Lado do vizinho"]]],
   "y": ["On **FGT-SP** (AS 65001).","No **FGT-SP** (AS 65001)."],
   "o": ["**R-DC** (10.2.0.250, AS 65002), the router you speak BGP with.","**R-DC** (10.2.0.250, AS 65002), o roteador com quem você fala BGP."],
   "f": [
    "Routes go both ways. In this example R-DC tells you: “10.10.0.0/16 is behind me”.",
    "As rotas vão nos dois sentidos. Neste exemplo o R-DC avisa: “a 10.10.0.0/16 está atrás de mim”."
   ]
  },
  "ospf": {
   "n": [
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["10.20.0.1","area 0"],"me":1},
    {"i":"rt","r":["Neighbor","Vizinho"],"n":"R-CORE","s":["10.20.0.2","area 0"]},
    {"i":"net","r":["Behind it","Atrás dele"],"n":["Branch network","Rede da filial"],"s":["10.20.8.0/24"]}
   ],
   "l": [{"d":"=","t":"OSPF"},{"d":"-"}],
   "z": [[0,0,["Your side","Seu lado"]],[1,2,["Neighbor's side","Lado do vizinho"]]],
   "y": ["On **FGT-SP**, in OSPF area 0.","No **FGT-SP**, na área 0 do OSPF."],
   "o": ["**R-CORE** (10.20.0.2), a router in the same area.","**R-CORE** (10.20.0.2), um roteador da mesma área."],
   "f": [
    "Both announce what they know. Here R-CORE tells you how to reach 10.20.8.0/24.",
    "Os dois anunciam o que conhecem. Aqui o R-CORE ensina como chegar na 10.20.8.0/24."
   ]
  },
  "route": {
   "n": [
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    [
     {"i":"rt","r":["Active exit","Saída ativa"],"n":"Gateway 1","s":["10.1.1.1"]},
     {"i":"rt","r":["Backup exit","Saída reserva"],"n":"Gateway 2","s":["10.1.2.1"]}
    ],
    {"i":"srv","r":["Destination","Destino"],"n":"SRV-APP","s":["192.168.1.99"]}
   ],
   "l": [[{"d":">","a":"port1"},{"d":"-","a":"port2"}],[{"d":">"},{"d":"-"}]],
   "z": [],
   "y": ["On **FGT-SP**, which has to choose an exit.","No **FGT-SP**, que precisa escolher uma saída."],
   "o": [
    "**Gateway 1** and **Gateway 2**, two next hops that lead to SRV-APP.",
    "**Gateway 1** e **Gateway 2**, dois próximos saltos que levam ao SRV-APP."
   ],
   "f": [
    "FGT-SP → port1 → Gateway 1 → 192.168.1.99. Gateway 2 only takes over if the first one fails.",
    "FGT-SP → port1 → Gateway 1 → 192.168.1.99. O Gateway 2 só assume se o primeiro falhar."
   ]
  },
  "arp": {
   "n": [
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["10.10.100.1"],"me":1},
    {"i":"sw","r":["Same network","Mesma rede"],"n":"SW-CORE","s":[]},
    {"i":"srv","r":["Neighbor","Vizinho"],"n":"SRV-FILES","s":["10.10.100.50","00:0c:29:4f:1a:22"]}
   ],
   "l": [{"d":">","t":["who has .50?","quem é o .50?"],"a":"port3"},{"d":"<","t":["me, here's my MAC","eu, este é meu MAC"]}],
   "z": [[0,2,"LAN 10.10.100.0/24"]],
   "y": ["On **FGT-SP**, connected to this LAN by port3.","No **FGT-SP**, ligado a essa LAN pela port3."],
   "o": ["**SRV-FILES** (10.10.100.50), a machine on the same LAN.","**SRV-FILES** (10.10.100.50), uma máquina da mesma LAN."],
   "f": [
    "FGT-SP asks the whole LAN who has the IP. SRV-FILES answers with its MAC.",
    "O FGT-SP pergunta para a LAN inteira quem tem o IP. O SRV-FILES responde com o MAC dele."
   ]
  },
  "nat": {
   "n": [
    {"i":"pc","r":["Visitor","Visitante"],"n":["Customer","Cliente externo"],"s":["198.51.100.7"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["VIP 203.0.113.50"],"me":1},
    {"i":"srv","r":["Real server","Servidor real"],"n":"SRV-WEB","s":["10.10.100.50"]}
   ],
   "l": [{"d":">","t":["to 203.0.113.50","para 203.0.113.50"],"b":"wan1"},{"d":">","t":["to 10.10.100.50","para 10.10.100.50"],"a":"dmz"}],
   "z": [[0,0,"Internet"],[1,2,["Your network","Sua rede"]]],
   "y": ["On **FGT-SP**, which owns the public IP 203.0.113.50.","No **FGT-SP**, dono do IP público 203.0.113.50."],
   "o": ["A visitor on the Internet and **SRV-WEB**, hidden behind you.","Um visitante na Internet e o **SRV-WEB**, escondido atrás de você."],
   "f": [
    "From outside to inside: visitor → 203.0.113.50 → FGT-SP changes the destination → 10.10.100.50.",
    "De fora para dentro: visitante → 203.0.113.50 → FGT-SP troca o destino → 10.10.100.50."
   ]
  },
  "snat": {
   "n": [
    {"i":"pc","r":["Client","Cliente"],"n":"PC-ANA","s":["10.10.14.139"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["POOL_INTERNET"],"me":1},
    {"i":"net","r":["Destination","Destino"],"n":"Internet","s":[["sees 203.0.113.60","vê 203.0.113.60"]]}
   ],
   "l": [{"d":">","t":["from 10.10.14.139","de 10.10.14.139"],"b":"port3"},{"d":">","t":["from 203.0.113.60","de 203.0.113.60"],"a":"wan1"}],
   "z": [[0,1,["Your network","Sua rede"]]],
   "y": ["On **FGT-SP**, which swaps the private IP for a public one.","No **FGT-SP**, que troca o IP privado por um público."],
   "o": ["**PC-ANA** inside. The Internet never sees her real IP.","**PC-ANA** na rede interna. A Internet nunca vê o IP real dele."],
   "f": [
    "From inside to outside: PC-ANA → FGT-SP changes the source to 203.0.113.60 → Internet.",
    "De dentro para fora: PC-ANA → FGT-SP troca a origem por 203.0.113.60 → Internet."
   ]
  },
  "dns": {
   "n": [
    {"i":"pc","r":["Client","Cliente"],"n":"PC-ANA","s":["10.10.14.139"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["DNS proxy"],"me":1},
    {"i":"dns","r":["DNS server","Servidor DNS"],"n":"FortiGuard DNS","s":["96.45.45.45"]}
   ],
   "l": [{"d":">","t":"fortinet.com?","b":"port3"},{"d":">","t":["port 53","porta 53"],"a":"wan1"}],
   "z": [[0,1,["Your network","Sua rede"]],[2,2,"Internet"]],
   "y": ["On **FGT-SP**, which answers DNS for the LAN.","No **FGT-SP**, que responde DNS para a LAN."],
   "o": ["**PC-ANA**, who asks, and **96.45.45.45**, who knows the answer.","**PC-ANA**, que pergunta, e **96.45.45.45**, que sabe a resposta."],
   "f": [
    "The question goes PC-ANA → FGT-SP → 96.45.45.45. The IP comes back the same way.",
    "A pergunta vai PC-ANA → FGT-SP → 96.45.45.45. O IP volta pelo mesmo caminho."
   ]
  },
  "dhcp": {
   "n": [
    {"i":"pc","r":["Client","Cliente"],"n":"PC-ANA","s":[["no IP yet","ainda sem IP"]]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[["DHCP server","Servidor DHCP"],"10.10.14.1"],"me":1}
   ],
   "l": [{"d":"=","t":["asks ⇄ offers","pede ⇄ oferece"],"b":"port3"}],
   "z": [[0,1,["Your network","Sua rede"]]],
   "y": ["On **FGT-SP**, which hands out the IPs of this LAN.","No **FGT-SP**, que distribui os IPs desta LAN."],
   "o": ["**PC-ANA**, just plugged in and with no IP.","**PC-ANA**, recém-conectado e sem IP."],
   "f": ["PC-ANA asks → FGT-SP offers an IP → PC-ANA accepts → FGT-SP confirms.","PC-ANA pede → FGT-SP oferece um IP → PC-ANA aceita → FGT-SP confirma."]
  },
  "sdw": {
   "n": [
    {"i":"pc","r":["Client","Cliente"],"n":"PC-ANA","s":["10.10.14.139"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["SD-WAN"],"me":1},
    [
     {"i":"isp","r":"port1","n":"ISP 1","s":[["12 ms, chosen","12 ms, escolhido"]]},
     {"i":"isp","r":"port2","n":"ISP 2","s":[["80 ms, waiting","80 ms, em espera"]]}
    ],
    {"i":"srv","r":["Target","Destino"],"n":"dns.google","s":["8.8.8.8"]}
   ],
   "l": [{"d":">","b":"port3"},[{"d":">"},{"d":"-"}],[{"d":">"},{"d":"-"}]],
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
   "l": [{"d":"="},{"d":"=","t":"VPN_DC-01","a":"wan1","b":"wan1"},{"d":"="}],
   "z": [[0,1,["Your side","Seu lado"]],[2,3,["Other side","Outro lado"]]],
   "y": ["On **FGT-SP** (198.51.100.1), on your end of the tunnel.","No **FGT-SP** (198.51.100.1), na sua ponta do túnel."],
   "o": ["**FGT-DC** (203.0.113.141), the FortiGate on the other end.","**FGT-DC** (203.0.113.141), o FortiGate da outra ponta."],
   "f": [
    "10.1.0.0/24 ⇄ encrypted tunnel over the Internet ⇄ 10.2.0.0/24. Both ways.",
    "10.1.0.0/24 ⇄ túnel criptografado pela Internet ⇄ 10.2.0.0/24. Nos dois sentidos."
   ]
  },
  "dial": {
   "n": [
    {"i":"user","r":["Remote user","Usuário remoto"],"n":"jdoe","s":["198.51.100.7"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["VPN_RA"],"me":1},
    {"i":"srv","r":["Internal server","Servidor interno"],"n":"SRV-APP","s":["10.10.100.50"]}
   ],
   "l": [{"d":">","t":"IPsec","b":"wan1"},{"d":">","a":"port3"}],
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
   "l": [{"d":">","t":"SSL-VPN","b":"wan1"},{"d":">","a":"port3"}],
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
   "l": [{"d":">","t":"login","b":"port3"},{"d":"=","t":["valid?","é válido?"]}],
   "z": [[0,2,["Your network","Sua rede"]]],
   "y": ["On **FGT-SP**, which asks for the login.","No **FGT-SP**, que pede o login."],
   "o": [
    "**jdoe**, who wants access, and the **LDAP / RADIUS** server that checks the password.",
    "**jdoe**, que quer acesso, e o servidor **LDAP / RADIUS**, que confere a senha."
   ],
   "f": [
    "jdoe → FGT-SP → server. The server answers yes or no, and FGT-SP opens or blocks.",
    "jdoe → FGT-SP → servidor. O servidor responde sim ou não, e o FGT-SP libera ou bloqueia."
   ]
  },
  "saml": {
   "n": [
    {"i":"user","r":["User","Usuário"],"n":"jdoe","s":["10.10.14.139"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[["SP: trusts the IdP","SP: confia no IdP"]],"me":1},
    {"i":"idp","r":"IdP","n":"Entra ID","s":[["checks password","confere a senha"]]}
   ],
   "l": [{"d":">","t":"login"},{"d":"=","t":"SAML"}],
   "z": [[0,1,["Your network","Sua rede"]],[2,2,"Internet"]],
   "y": ["On **FGT-SP**, the service provider (SP). It never sees the password.","No **FGT-SP**, o provedor de serviço (SP). Ele nunca vê a senha."],
   "o": ["The **IdP** (Entra ID here), which checks who the user is.","O **IdP** (aqui, o Entra ID), que confere quem é o usuário."],
   "f": [
    "jdoe opens FGT-SP → is sent to the IdP to log in → comes back to FGT-SP with a signed answer.",
    "jdoe abre o FGT-SP → é enviado ao IdP para logar → volta ao FGT-SP com uma resposta assinada."
   ]
  },
  "fsso": {
   "n": [
    {"i":"user","r":["User","Usuário"],"n":"jdoe","s":["10.10.14.139"]},
    {"i":"srv","r":["Windows login","Login do Windows"],"n":"DC-01","s":["10.10.100.20"]},
    {"i":"srv","r":["Neighbor","Vizinho"],"n":"FSSO Collector","s":["10.10.100.21"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1}
   ],
   "l": [{"d":">","t":"login"},{"d":">","t":["who logged in","quem logou"]},{"d":">","t":["user = IP","usuário = IP"],"a":"TCP 8000"}],
   "z": [[0,3,["Your network","Sua rede"]]],
   "y": ["On **FGT-SP**, which needs to know who is behind each IP.","No **FGT-SP**, que precisa saber quem está atrás de cada IP."],
   "o": [
    "The **FSSO Collector** (10.10.100.21), which tells you the logins of the domain.",
    "O **FSSO Collector** (10.10.100.21), que informa os logins do domínio."
   ],
   "f": [
    "jdoe logs in to Windows → DC-01 → Collector → FGT-SP. It is FGT-SP that opens the connection to port 8000.",
    "jdoe loga no Windows → DC-01 → Collector → FGT-SP. Quem abre a conexão na porta 8000 é o FGT-SP."
   ]
  },
  "ems": {
   "n": [
    {"i":"pc","r":["Client","Cliente"],"n":"FortiClient","s":["10.10.12.68"]},
    {"i":"ems","r":["Neighbor","Vizinho"],"n":"EMS01","s":["10.10.100.30"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1}
   ],
   "l": [{"d":">","t":"TCP 8013"},{"d":"=","t":"TCP 443 / 8015"}],
   "z": [[0,2,["Your network","Sua rede"]]],
   "y": ["On **FGT-SP**, which asks EMS about each computer.","No **FGT-SP**, que consulta o EMS sobre cada computador."],
   "o": ["**EMS01**, the server that manages the FortiClients.","**EMS01**, o servidor que gerencia os FortiClients."],
   "f": [
    "FortiClient reports to EMS01. FGT-SP connects to EMS01 and receives the tags.",
    "O FortiClient reporta ao EMS01. O FGT-SP conecta no EMS01 e recebe as tags."
   ]
  },
  "ztna": {
   "n": [
    {"i":"pc","r":["Client","Cliente"],"n":"FortiClient","s":["10.10.12.68",["tag: compliant","tag: conforme"]]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[["ZTNA proxy","Proxy ZTNA"]],"me":1},
    {"i":"srv","r":["Protected app","App protegido"],"n":"SRV-APP","s":["10.10.100.50"]}
   ],
   "l": [{"d":">","t":["HTTPS + certificate","HTTPS + certificado"]},{"d":">","t":["only if allowed","só se permitido"]}],
   "z": [[1,2,["Your network","Sua rede"]]],
   "y": ["On **FGT-SP**, the guard in front of the app.","No **FGT-SP**, o porteiro na frente do app."],
   "o": [
    "The computer with **FortiClient** (10.10.12.68), which wants to open SRV-APP.",
    "O computador com **FortiClient** (10.10.12.68), que quer abrir o SRV-APP."
   ],
   "f": ["FortiClient → FGT-SP checks certificate and tag → SRV-APP.","FortiClient → FGT-SP confere certificado e tag → SRV-APP."]
  },
  "fgd": {
   "n": [
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    {"i":"net","r":["In between","No caminho"],"n":"Internet","s":[]},
    {"i":"fgd","r":["Fortinet service","Serviço da Fortinet"],"n":"FortiGuard","s":["service.fortiguard.net"]}
   ],
   "l": [{"d":">","t":["asks","pergunta"],"a":"wan1"},{"d":"=","t":["rating, updates","categoria, updates"]}],
   "z": [[0,0,["Your network","Sua rede"]],[1,2,"Internet"]],
   "y": ["On **FGT-SP**, which is the client here.","No **FGT-SP**, que aqui é o cliente."],
   "o": ["**FortiGuard**, the Fortinet cloud with categories and signatures.","**FortiGuard**, a nuvem da Fortinet com categorias e assinaturas."],
   "f": ["FGT-SP → wan1 → FortiGuard. The answer or the new signature comes back.","FGT-SP → wan1 → FortiGuard. A resposta ou a assinatura nova volta."]
  },
  "web": {
   "n": [
    {"i":"pc","r":["Client","Cliente"],"n":"PC-ANA","s":["10.10.12.68"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[["Web filter","Web filter"]],"me":1},
    {"i":"net","r":["Destination","Destino"],"n":"youtube.com","s":[]}
   ],
   "l": [{"d":">","t":"HTTPS","b":"port3"},{"d":">","t":["allowed?","permitido?"],"a":"wan1"}],
   "z": [[0,1,["Your network","Sua rede"]],[2,2,"Internet"]],
   "y": ["On **FGT-SP**, which reads the site name and decides.","No **FGT-SP**, que lê o nome do site e decide."],
   "o": ["**PC-ANA** (10.10.12.68) and the site she wants to open.","**PC-ANA** (10.10.12.68) e o site que ele quer abrir."],
   "f": ["PC-ANA → FGT-SP checks the category or URL → site, or block page.","PC-ANA → FGT-SP confere a categoria ou URL → site, ou página de bloqueio."]
  },
  "ips": {
   "n": [
    {"i":"net","r":["Outside","Fora"],"n":"Internet","s":[]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["IPS"],"me":1},
    {"i":"srv","r":["Protected server","Servidor protegido"],"n":"SRV-WEB","s":["10.10.100.50"]}
   ],
   "l": [{"d":">","t":["any packet","qualquer pacote"],"b":"wan1"},{"d":">","t":["only clean ones","só os limpos"],"a":"dmz"}],
   "z": [[1,2,["Your network","Sua rede"]]],
   "y": ["On **FGT-SP**, which compares each packet with attack signatures.","No **FGT-SP**, que compara cada pacote com assinaturas de ataque."],
   "o": ["Anyone on the Internet, and **SRV-WEB** that you protect.","Qualquer um na Internet, e o **SRV-WEB** que você protege."],
   "f": ["From outside to inside: Internet → wan1 → IPS engine → SRV-WEB.","De fora para dentro: Internet → wan1 → motor de IPS → SRV-WEB."]
  },
  "faz": {
   "n": [
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    {"i":"faz","r":["Receives the logs","Recebe os logs"],"n":"FAZ-01","s":["10.10.100.40"]}
   ],
   "l": [{"d":">","t":["logs, TCP 514","logs, TCP 514"]}],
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
   "l": [[{"d":">","t":"logs"},{"d":">","t":"logs"}]],
   "z": [],
   "y": [
    "On **FAZ-01**, the FortiAnalyzer. This command does not exist on the FortiGate.",
    "No **FAZ-01**, o FortiAnalyzer. Este comando não existe no FortiGate."
   ],
   "o": ["**FGT-SP** and **FGT-RJ**, two FortiGates that send logs to you.","**FGT-SP** e **FGT-RJ**, dois FortiGates que enviam logs para você."],
   "f": ["Each FortiGate → FAZ-01.","Cada FortiGate → FAZ-01."]
  },
  "fazdb": {
   "n": [
    {"i":"fw","r":["Sends logs","Envia logs"],"n":"FGT-SP","s":[]},
    {"i":"faz","r":["You are here","Você está aqui"],"n":"FAZ-01","s":["10.10.100.40"],"me":1},
    {"i":"db","r":"","n":["SQL database","Banco SQL"],"s":[["feeds the GUI","alimenta a GUI"]]}
   ],
   "l": [{"d":">","t":"logs"},{"d":">","t":["inserts","insere"]}],
   "z": [[1,2,["Inside FAZ-01","Dentro do FAZ-01"]]],
   "y": [
    "On **FAZ-01**, the FortiAnalyzer. This command does not exist on the FortiGate.",
    "No **FAZ-01**, o FortiAnalyzer. Este comando não existe no FortiGate."
   ],
   "f": [
    "FGT-SP → FAZ-01 stores the raw log → copies it to the database, which feeds Log View and reports.",
    "FGT-SP → FAZ-01 guarda o log bruto → copia para o banco, que alimenta o Log View e os relatórios."
   ]
  },
  "fazdk": {
   "n": [
    {"i":"pc","r":["Your PC","Seu PC"],"n":"PC-ADMIN","s":["10.10.99.10"]},
    {"i":"faz","r":["You are here","Você está aqui"],"n":"FAZ-01","s":["10.10.100.40"],"me":1},
    {"i":"disk","r":"","n":["Disk","Disco"],"s":[["logs + database","logs + banco"]]}
   ],
   "l": [{"d":">","t":"SSH"},{"d":">"}],
   "z": [[1,2,["Inside FAZ-01","Dentro do FAZ-01"]]],
   "y": [
    "On **FAZ-01**, the FortiAnalyzer. This command does not exist on the FortiGate.",
    "No **FAZ-01**, o FortiAnalyzer. Este comando não existe no FortiGate."
   ],
   "f": ["PC-ADMIN → FAZ-01 → its own disk. Nothing goes out to the network.","PC-ADMIN → FAZ-01 → disco do próprio equipamento. Nada sai para a rede."]
  },
  "sys": {
   "n": [
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    {"i":"srv","r":["Receives the logs","Recebe os logs"],"n":"SYSLOG-01","s":["10.10.100.60"]}
   ],
   "l": [{"d":">","t":["logs, UDP 514","logs, UDP 514"]}],
   "z": [[0,1,["Your network","Sua rede"]]],
   "y": ["On **FGT-SP**, which sends the logs.","No **FGT-SP**, que envia os logs."],
   "o": ["**SYSLOG-01** (10.10.100.60), the server that stores them.","**SYSLOG-01** (10.10.100.60), o servidor que guarda."],
   "f": ["FGT-SP → SYSLOG-01, one way only.","FGT-SP → SYSLOG-01, só nesse sentido."]
  },
  "log": {
   "n": [
    {"i":"pc","r":["Client","Cliente"],"n":"PC-ANA","s":["10.10.12.68"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    {"i":"log","r":"","n":["Logs","Logs"],"s":[]}
   ],
   "l": [{"d":">","t":["traffic","tráfego"],"b":"port3"},{"d":">","t":["records","registra"]}],
   "z": [[1,2,["Inside FGT-SP","Dentro do FGT-SP"]]],
   "y": ["On **FGT-SP**, reading the logs it recorded.","No **FGT-SP**, lendo os logs que ele registrou."],
   "o": ["**PC-ANA** (10.10.12.68), whose traffic created the log.","**PC-ANA** (10.10.12.68), cujo tráfego gerou o log."],
   "f": ["PC-ANA's traffic → FGT-SP → log entry.","Tráfego do PC-ANA → FGT-SP → registro no log."]
  },
  "fmg": {
   "n": [
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    {"i":"fmg","r":["Manages you","Gerencia você"],"n":"FMG-01","s":["10.10.100.50"]}
   ],
   "l": [{"d":"=","t":"FGFM, TCP 541"}],
   "z": [[0,1,["Your network","Sua rede"]]],
   "y": ["On **FGT-SP**, the managed one.","No **FGT-SP**, o gerenciado."],
   "o": ["**FMG-01** (10.10.100.50), the FortiManager that controls it.","**FMG-01** (10.10.100.50), o FortiManager que o controla."],
   "f": [
    "A single tunnel on TCP 541. FMG-01 sends config, FGT-SP sends status.",
    "Um único túnel na TCP 541. O FMG-01 envia configuração, o FGT-SP envia status."
   ]
  },
  "fmgs": {
   "n": [
    {"i":"fmg","r":["You are here","Você está aqui"],"n":"FMG-01","s":["10.10.100.50"],"me":1},
    [{"i":"fw","r":["Managed","Gerenciado"],"n":"FGT-BRANCH-01","s":[]},{"i":"fw","r":["Managed","Gerenciado"],"n":"FGT-BRANCH-02","s":[]}]
   ],
   "l": [[{"d":"=","t":"TCP 541"},{"d":"=","t":"TCP 541"}]],
   "z": [],
   "y": [
    "On **FMG-01**, the FortiManager. This command does not exist on the FortiGate.",
    "No **FMG-01**, o FortiManager. Este comando não existe no FortiGate."
   ],
   "o": ["**FGT-BRANCH-01** and **FGT-BRANCH-02**, the FortiGates you manage.","**FGT-BRANCH-01** e **FGT-BRANCH-02**, os FortiGates que você gerencia."],
   "f": ["FMG-01 ⇄ each branch, one tunnel for each.","FMG-01 ⇄ cada filial, um túnel para cada uma."]
  },
  "flash": {
   "n": [
    {"i":"pc","r":["Your PC","Seu PC"],"n":"PC-ADMIN","s":["10.10.99.10"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    [{"i":"disk","r":["In use","Em uso"],"n":"primary","s":["7.4.14"]},{"i":"disk","r":["Kept","Guardada"],"n":"secondary","s":["7.4.9"]}]
   ],
   "l": [{"d":">","t":"SSH"},[{"d":">","t":"boot"},{"d":"-"}]],
   "z": [[1,2,["Inside FGT-SP","Dentro do FGT-SP"]]],
   "y": [
    "On your PC, logged in to **FGT-SP** by SSH. The command runs on the FortiGate, not on the PC.",
    "No seu PC, conectado ao **FGT-SP** por SSH. O comando roda no FortiGate, não no PC."
   ],
   "f": ["When it boots, FGT-SP loads only one of the two images.","Ao ligar, o FGT-SP carrega só uma das duas imagens."]
  }
 },
 "c": {
  "stop-debug": {"p":"cpu","h":"n2","r":["Every debug stops printing and the CPU gets room again.","Todo debug para de imprimir e a CPU volta a respirar."]},
  "stop-the-debug-flow": {
   "p": "lan",
   "h": "n1",
   "r": ["The trace of this traffic stops. Traffic itself is not touched.","O trace desse tráfego para. O tráfego em si não é afetado."]
  },
  "flow-builder": {
   "p": "lan",
   "h": "n1",
   "r": [
    "You see what the FortiGate decides for this client: route, policy, NAT, or why it dropped.",
    "Você vê o que o FortiGate decide para esse cliente: rota, política, NAT ou o motivo do descarte."
   ]
  },
  "lookup-builder": {
   "p": "pol",
   "h": "n2",
   "r": [
    "You find the policy ID this client would hit, without sending a packet.",
    "Você descobre o ID da política que esse cliente usaria, sem enviar pacote."
   ]
  },
  "sniffer-builder": {
   "p": "lan",
   "h": "l0,l1",
   "r": [
    "You see the packet arrive on port3 and leave on wan1. If it only arrives, the FortiGate kept it.",
    "Você vê o pacote chegar na port3 e sair na wan1. Se só chega, ficou no FortiGate."
   ]
  },
  "list-filtered-sessions": {
   "p": "lan",
   "h": "l0,l1",
   "r": [
    "You see the open session between this client and this server, with policy and NAT.",
    "Você vê a sessão aberta entre esse cliente e esse servidor, com política e NAT."
   ]
  },
  "list-active-sessions": {
   "p": "lan",
   "h": "n1",
   "r": [
    "You list every session crossing the FortiGate, not only this client's.",
    "Você lista todas as sessões que passam pelo FortiGate, não só as desse cliente."
   ]
  },
  "session-statistics": {"p":"lan","h":"n1","r":["You see how many sessions the FortiGate holds in total.","Você vê quantas sessões o FortiGate mantém no total."]},
  "delete-one-session-by-id": {"p":"lan","h":"l0,l1","r":["Only this session drops. The client has to open it again.","Só essa sessão cai. O cliente precisa abrir de novo."]},
  "filter-by-source-ip-then-clear": {
   "p": "lan",
   "h": "n0",
   "r": ["Every session that starts at these PCs drops.","Caem todas as sessões que saem desses PCs."],
   "n": [
    {"i":"pc","r":["Clients","Clientes"],"n":["Office PCs","PCs do escritório"],"s":["10.3.79.165",["to 10.3.79.185","a 10.3.79.185"]]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    {"i":"srv","r":["Server","Servidor"],"n":["Website","Site"],"s":["203.0.113.32"]}
   ],
   "o": ["The **PCs** from 10.3.79.165 to .185 and the website they are using.","Os **PCs** de 10.3.79.165 a .185 e o site que estão usando."],
   "f": [
    "PCs → port3 → FGT-SP → wan1 → website. The filter looks at who **starts** the connection.",
    "PCs → port3 → FGT-SP → wan1 → site. O filtro olha quem **inicia** a conexão."
   ]
  },
  "filter-by-destination-ip-then-clear": {
   "p": "lan",
   "h": "n2",
   "r": ["Every session going to these servers drops, from any client.","Caem todas as sessões para esses servidores, de qualquer cliente."],
   "n": [
    {"i":"pc","r":["Client","Cliente"],"n":"PC-ANA","s":["10.10.14.139"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    {"i":"srv","r":["Servers","Servidores"],"n":["Server farm","Servidores"],"s":["10.3.79.165",["to 10.3.79.185","a 10.3.79.185"]]}
   ],
   "l": [{"d":">","b":"port3"},{"d":">","a":"port5"}],
   "z": [[0,2,["Your network","Sua rede"]]],
   "o": [
    "The **servers** from 10.3.79.165 to .185 and whoever is connected to them.",
    "Os **servidores** de 10.3.79.165 a .185 e quem está conectado neles."
   ],
   "f": [
    "Any client → FGT-SP → servers. The filter looks at who **receives** the connection.",
    "Qualquer cliente → FGT-SP → servidores. O filtro olha quem **recebe** a conexão."
   ]
  },
  "clear-all-sessions": {
   "p": "lan",
   "h": "n0,n1,n2",
   "r": ["Every connection through the FortiGate drops at once.","Todas as conexões que passam pelo FortiGate caem de uma vez."]
  },
  "simple-ping": {"p":"ping","h":"n2","r":["You find out if the target answers and how long it takes.","Você descobre se o destino responde e em quanto tempo."]},
  "ping-from-a-specific-source": {
   "p": "ping",
   "h": "l1",
   "r": [
    "The ping leaves with the LAN IP, so you test the same path the LAN uses.",
    "O ping sai com o IP da LAN, então você testa o mesmo caminho que a LAN usa."
   ],
   "n": [
    {"i":"sw","r":["Your LAN","Sua LAN"],"n":"LAN","s":["10.10.100.0/24"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["10.10.100.232"],"me":1},
    {"i":"srv","r":["Target","Destino"],"n":"SRV-DC","s":["10.2.0.10"]}
   ],
   "l": [{"d":"-","b":"port3"},{"d":">","t":["from 10.10.100.232","de 10.10.100.232"]}],
   "z": [[0,1,["Your network","Sua rede"]]],
   "y": ["On **FGT-SP**, using its LAN IP (10.10.100.232) as the source.","No **FGT-SP**, usando o IP da LAN dele (10.10.100.232) como origem."],
   "o": ["**SRV-DC**, the target at the other end.","**SRV-DC**, o destino na outra ponta."],
   "f": [
    "FGT-SP, as if it were a LAN machine → SRV-DC. The reply has to know the way back to 10.10.100.0/24.",
    "FGT-SP, como se fosse uma máquina da LAN → SRV-DC. A resposta precisa saber voltar para a 10.10.100.0/24."
   ]
  },
  "back-to-defaults": {
   "p": "ping",
   "h": "n0",
   "r": ["The next ping goes out with no leftover source, size or count.","O próximo ping sai sem origem, tamanho ou quantidade que sobraram."]
  },
  "ping-with-options": {
   "p": "ping",
   "h": "l0,n2",
   "r": [
    "You choose how the ping leaves: source, interface, size, count, TTL or QoS mark.",
    "Você escolhe como o ping sai: origem, interface, tamanho, quantidade, TTL ou marcação de QoS."
   ]
  },
  "find-the-path-mtu": {
   "p": "ping",
   "h": "n1",
   "r": [
    "If the full-size ping fails and a smaller one passes, some hop on the way has a lower MTU.",
    "Se o ping cheio falha e um menor passa, algum salto no caminho tem MTU menor."
   ],
   "n": [
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    {"i":"rt","r":["In between","No caminho"],"n":["Router","Roteador"],"s":["MTU 1400?"]},
    {"i":"srv","r":["Target","Destino"],"n":"dns.google","s":["8.8.8.8"]}
   ],
   "l": [{"d":">","t":"1472 + 28 = 1500","a":"wan1"},{"d":">"}],
   "z": [],
   "o": ["**8.8.8.8**, and the routers between you and it.","**8.8.8.8**, e os roteadores entre você e ele."],
   "f": [
    "FGT-SP → each router → 8.8.8.8. With `df-bit yes` no router may split the packet.",
    "FGT-SP → cada roteador → 8.8.8.8. Com `df-bit yes`, nenhum roteador pode dividir o pacote."
   ]
  },
  "ping-following-sd-wan": {
   "p": "sdw",
   "h": "n1a",
   "r": [
    "The ping leaves by the link the SD-WAN rule picks, not only by the routing table.",
    "O ping sai pelo link que a regra de SD-WAN escolhe, não só pela tabela de rotas."
   ],
   "n": [
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["SD-WAN"],"me":1},
    [
     {"i":"isp","r":"port1","n":"ISP 1","s":[["12 ms, chosen","12 ms, escolhido"]]},
     {"i":"isp","r":"port2","n":"ISP 2","s":[["80 ms, waiting","80 ms, em espera"]]}
    ],
    {"i":"srv","r":["Target","Destino"],"n":"dns.google","s":["8.8.8.8"]}
   ],
   "l": [[{"d":">"},{"d":"-"}],[{"d":">"},{"d":"-"}]],
   "z": [],
   "f": ["FGT-SP → the link chosen by the rule (ISP 1) → 8.8.8.8.","FGT-SP → o link escolhido pela regra (ISP 1) → 8.8.8.8."],
   "y": ["On **FGT-SP**. The ping is born here and follows the SD-WAN rules.","No **FGT-SP**. O ping nasce aqui e segue as regras de SD-WAN."]
  },
  "view-ping-options": {
   "p": "ping",
   "h": "n0",
   "r": [
    "You see which options are still set before you trust a ping result.",
    "Você vê quais opções ainda estão gravadas antes de confiar no resultado do ping."
   ]
  },
  "traceroute-2": {
   "p": "ping",
   "h": "n1,n2",
   "r": ["You see each router on the way and where the path stops.","Você vê cada roteador do caminho e onde ele para."],
   "n": [
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    {"i":"rt","r":["Hop 1","Salto 1"],"n":"192.0.2.1","s":["1 ms"]},
    {"i":"rt","r":["Hop 2","Salto 2"],"n":"198.51.100.9","s":["8 ms"]},
    {"i":"srv","r":["Target","Destino"],"n":"dns.google","s":["8.8.8.8"]}
   ],
   "l": [{"d":">","a":"wan1"},{"d":">"},{"d":">"}],
   "z": [],
   "y": ["On **FGT-SP**, where the test starts.","No **FGT-SP**, onde o teste começa."],
   "o": ["**Hop 1** and **Hop 2**, the routers on the way to the target.","**Salto 1** e **Salto 2**, os roteadores no caminho até o destino."],
   "f": [
    "FGT-SP → hop 1 → hop 2 → target. Each router answers with its own IP and time.",
    "FGT-SP → salto 1 → salto 2 → destino. Cada roteador responde com o próprio IP e tempo."
   ]
  },
  "traceroute-from-a-specific-source": {
   "p": "ping",
   "h": "l0,n1,n2",
   "r": ["Same path, but as the LAN would walk it.","O mesmo caminho, mas como a LAN faria."],
   "n": [
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["10.10.100.232"],"me":1},
    {"i":"rt","r":["Hop 1","Salto 1"],"n":"192.0.2.1","s":["1 ms"]},
    {"i":"rt","r":["Hop 2","Salto 2"],"n":"198.51.100.9","s":["8 ms"]},
    {"i":"srv","r":["Target","Destino"],"n":"SRV-DC","s":["10.2.0.10"]}
   ],
   "l": [{"d":">","t":["from the LAN IP","com IP da LAN"]},{"d":">"},{"d":">"}],
   "z": [],
   "y": ["On **FGT-SP**, using its LAN IP (10.10.100.232) as the source.","No **FGT-SP**, usando o IP da LAN dele (10.10.100.232) como origem."],
   "o": ["**Hop 1** and **Hop 2**, the routers on the way to the target.","**Salto 1** e **Salto 2**, os roteadores no caminho até o destino."],
   "f": [
    "FGT-SP → hop 1 → hop 2 → target. Each router answers with its own IP and time.",
    "FGT-SP → salto 1 → salto 2 → destino. Cada roteador responde com o próprio IP e tempo."
   ]
  },
  "telnet-to-test-a-tcp-port": {
   "p": "ping",
   "h": "n1",
   "r": ["You find out if the server accepts the connection on that port.","Você descobre se o servidor aceita conexão nessa porta."],
   "n": [
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    {"i":"srv","r":["Server","Servidor"],"n":"SRV-LINUX","s":["10.10.100.232"]}
   ],
   "l": [{"d":">","t":["TCP 22, open?","TCP 22, aberta?"],"a":"port3"}],
   "z": [[0,1,["Your network","Sua rede"]]],
   "y": ["On **FGT-SP**, which acts as the client here.","No **FGT-SP**, que aqui faz o papel de cliente."],
   "o": ["**SRV-LINUX** (10.10.100.232), which should be listening on port 22.","**SRV-LINUX** (10.10.100.232), que deveria escutar na porta 22."],
   "f": [
    "FGT-SP → port3 → SRV-LINUX. No firewall policy applies, because the traffic starts on the FortiGate.",
    "FGT-SP → port3 → SRV-LINUX. Nenhuma política de firewall se aplica, porque o tráfego nasce no FortiGate."
   ]
  },
  "general-status": {
   "p": "local",
   "h": "n1",
   "r": ["You see model, version, serial and HA mode of this unit.","Você vê modelo, versão, serial e modo de HA deste equipamento."]
  },
  "performance-status": {"p":"cpu","h":"n2","r":["You see CPU, memory, sessions and uptime of this unit.","Você vê CPU, memória, sessões e uptime deste equipamento."]},
  "hardware-status": {"p":"cpu","h":"n1,n2","r":["You see model, CPU, memory and disk of the hardware.","Você vê modelo, CPU, memória e disco do hardware."]},
  "system-info-subtree": {
   "p": "local",
   "h": "n0a,n0b",
   "r": ["With `admin status` you see who is logged in to the FortiGate now.","Com `admin status` você vê quem está logado no FortiGate agora."],
   "n": [
    [
     {"i":"pc","r":["Your PC","Seu PC"],"n":"PC-ADMIN","s":["10.10.99.10"]},
     {"i":"pc","r":["Another admin","Outro admin"],"n":"PC-BIA","s":["10.10.99.11"]}
    ],
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1}
   ],
   "l": [[{"d":">","t":"SSH"},{"d":">","t":"HTTPS"}]],
   "z": [],
   "o": ["**PC-BIA**, another administrator logged in at the same time.","**PC-BIA**, outra administradora logada ao mesmo tempo."],
   "f": ["Both PCs → FGT-SP, by SSH or by the GUI.","Os dois PCs → FGT-SP, por SSH ou pela GUI."]
  },
  "global-settings": {"p":"cfg","h":"n2","r":["You read the settings that apply to the whole unit.","Você lê as configurações que valem para o equipamento todo."]},
  "tac-report": {
   "p": "local",
   "h": "n1",
   "r": ["You get one text output to attach to the ticket.","Você obtém uma saída de texto para anexar ao chamado."],
   "n": [
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    {"i":"file","r":"","n":["Report","Relatório"],"s":[["text output","saída em texto"]]},
    {"i":"srv","r":["Outside","Fora"],"n":["Fortinet Support","Suporte Fortinet"],"s":[]}
   ],
   "l": [{"d":">","t":["collects","coleta"]},{"d":">","t":["you attach it","você anexa"]}],
   "z": [],
   "y": [
    "On your PC, logged in to **FGT-SP** by SSH. The command runs on the FortiGate, not on the PC.",
    "No seu PC, conectado ao **FGT-SP** por SSH. O comando roda no FortiGate, não no PC."
   ],
   "o": ["**Fortinet Support**, which reads the file in your ticket.","**Suporte Fortinet**, que lê o arquivo no seu chamado."],
   "f": ["FGT-SP → text on your terminal → ticket. Nothing is sent by itself.","FGT-SP → texto no seu terminal → chamado. Nada é enviado sozinho."]
  },
  "show-security-profile-groups-in-the-gui": {
   "p": "local",
   "h": "n0",
   "r": ["A menu shows up in the GUI. Traffic is not touched.","Um menu aparece na GUI. O tráfego não é afetado."],
   "n": [
    {"i":"pc","r":["Your PC","Seu PC"],"n":["Browser","Navegador"],"s":["10.10.99.10"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1}
   ],
   "l": [{"d":">","t":["GUI, HTTPS","GUI, HTTPS"]}]
  },
  "read-the-crash-log": {"p":"proc","h":"n2","r":["You find which process crashed and when.","Você descobre qual processo caiu e quando."]},
  "read-the-config-error-log": {
   "p": "cfg",
   "h": "n2",
   "r": [
    "You find which config lines were refused after an upgrade or restore.",
    "Você descobre quais linhas da configuração foram recusadas após upgrade ou restore."
   ]
  },
  "cpu-and-memory-summary": {"p":"proc","h":"n2","r":["You see which processes use the most CPU and memory.","Você vê quais processos usam mais CPU e memória."]},
  "cpu-and-memory-per-process": {"p":"proc","h":"n2","r":["You watch the processes live, sorted by use.","Você acompanha os processos ao vivo, por consumo."]},
  "total-memory": {"p":"mem","h":"n2","r":["You see how much memory exists and how much is free.","Você vê quanta memória existe e quanta está livre."]},
  "top-memory-consumers": {"p":"mem","h":"n2","r":["You see who is filling the memory.","Você vê quem está enchendo a memória."]},
  "memory-per-process-detailed": {"p":"mem","h":"n2","r":["You see how each process splits its memory.","Você vê como cada processo divide a memória."]},
  "conserve-mode-state-and-thresholds": {
   "p": "mem",
   "h": "n2",
   "r": [
    "You see if memory passed the limit that puts the FortiGate in conserve mode.",
    "Você vê se a memória passou do limite que põe o FortiGate em conserve mode."
   ]
  },
  "interrupts-per-cpu": {
   "p": "cpu",
   "h": "n2a,n2b",
   "r": ["You see if one CPU core is doing the work of all ports.","Você vê se um núcleo da CPU está atendendo sozinho todas as portas."],
   "n": [
    [{"i":"sw","r":["Port","Porta"],"n":"port1","s":[]},{"i":"sw","r":["Port","Porta"],"n":"port2","s":[]}],
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    [{"i":"cpu","r":["Core","Núcleo"],"n":"CPU 0","s":[]},{"i":"cpu","r":["Core","Núcleo"],"n":"CPU 1","s":[]}]
   ],
   "l": [[{"d":">"},{"d":">"}],[{"d":">"},{"d":">"}]],
   "z": [],
   "y": [
    "On your PC, logged in to **FGT-SP** by SSH. The command runs on the FortiGate, not on the PC.",
    "No seu PC, conectado ao **FGT-SP** por SSH. O comando roda no FortiGate, não no PC."
   ],
   "f": [
    "Packet arrives at the port → the port calls a CPU core → the core handles it.",
    "Pacote chega na porta → a porta chama um núcleo da CPU → o núcleo trata."
   ]
  },
  "find-a-process-id": {"p":"proc","h":"n2","r":["You get the number (PID) that identifies this process.","Você obtém o número (PID) que identifica esse processo."]},
  "restart-a-process-by-pid": {
   "p": "proc",
   "h": "n2",
   "r": ["Only this process restarts. What depends on it stops for a moment.","Só esse processo reinicia. O que depende dele para por um momento."]
  },
  "restart-a-daemon-through-its-test-menu": {"p":"proc","h":"n2","r":["The process closes and comes back by itself.","O processo fecha e volta sozinho."]},
  "restart-wad": {
   "p": "lan",
   "h": "n1",
   "r": ["Connections that pass through the proxy drop and open again.","As conexões que passam pelo proxy caem e abrem de novo."],
   "n": [
    {"i":"pc","r":["Client","Cliente"],"n":"PC-ANA","s":["10.10.14.139"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[["WAD proxy","Proxy WAD"]],"me":1},
    {"i":"srv","r":["Server","Servidor"],"n":["Website","Site"],"s":["203.0.113.32"]}
   ],
   "o": ["**PC-ANA** and the website, connected through the proxy.","**PC-ANA** e o site, conectados através do proxy."]
  },
  "reboot-the-unit": {"p":"lan","h":"n1","r":["Everything that crosses the FortiGate stops until it is back.","Tudo que passa pelo FortiGate para até ele voltar."]},
  "all-interfaces": {"p":"ports","h":"l0,l1","r":["You see the IP and state of each interface.","Você vê o IP e o estado de cada interface."]},
  "interfaces-with-mtu-index-and-counters": {"p":"ports","h":"l0","r":["You see MTU, index and packet counters of port3.","Você vê MTU, índice e contadores de pacotes da port3."]},
  "all-ips-owned-by-the-firewall": {"p":"ports","h":"n1","r":["You list every IP that belongs to the FortiGate.","Você lista todos os IPs que são do FortiGate."]},
  "interface-from-the-linux-side": {
   "p": "ports",
   "h": "l0",
   "r": ["You see port3 as the system sees it, with errors and drops.","Você vê a port3 como o sistema a enxerga, com erros e descartes."]
  },
  "zones-and-their-members": {
   "p": "ports",
   "h": "n0a,n0b",
   "r": ["You find which interfaces belong to each zone.","Você descobre quais interfaces fazem parte de cada zona."],
   "n": [
    [{"i":"sw","r":["Member","Membro"],"n":"VLAN 10","s":[]},{"i":"sw","r":["Member","Membro"],"n":"VLAN 20","s":[]}],
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[["zone LAN","zona LAN"]],"me":1},
    {"i":"net","r":["Provider","Operadora"],"n":"Internet","s":[]}
   ],
   "l": [[{"d":"="},{"d":"="}],{"d":"=","a":"wan1"}],
   "z": [],
   "o": [
    "**VLAN 10** and **VLAN 20**, which the policy sees as one thing: the zone LAN.",
    "**VLAN 10** e **VLAN 20**, que a política enxerga como uma coisa só: a zona LAN."
   ],
   "f": ["Any VLAN of the zone ⇄ FGT-SP ⇄ Internet, with a single policy.","Qualquer VLAN da zona ⇄ FGT-SP ⇄ Internet, com uma única política."]
  },
  "nic-details": {
   "p": "ports",
   "h": "l0",
   "r": ["You see link, speed, duplex and errors of the physical port.","Você vê link, velocidade, duplex e erros da porta física."],
   "l": [{"d":"=","b":"lan1"},{"d":"=","a":"wan1"}],
   "o": ["**SW-CORE** plugged into the physical port lan1.","**SW-CORE** ligado na porta física lan1."]
  },
  "interface-throughput-test": {
   "p": "ports",
   "h": "l0,l1",
   "r": ["You measure how much traffic this path really carries.","Você mede quanto tráfego esse caminho realmente aguenta."],
   "n": [
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[["iperf client","cliente iperf"]],"me":1},
    {"i":"sw","r":["In between","No caminho"],"n":"SW-CORE","s":[]},
    {"i":"srv","r":["Neighbor","Vizinho"],"n":"SRV-IPERF","s":["10.10.100.50"]}
   ],
   "l": [{"d":">","t":["test traffic","tráfego de teste"],"a":"port3"},{"d":">"}],
   "z": [[0,2,["Your network","Sua rede"]]],
   "y": ["On **FGT-SP**, which generates the test traffic.","No **FGT-SP**, que gera o tráfego de teste."],
   "o": ["**SRV-IPERF** (10.10.100.50), a machine running iperf as server.","**SRV-IPERF** (10.10.100.50), uma máquina com iperf no modo servidor."],
   "f": ["FGT-SP → SW-CORE → SRV-IPERF, at full speed.","FGT-SP → SW-CORE → SRV-IPERF, na velocidade máxima."]
  },
  "lacp-list": {"p":"lag","h":"l0","r":["You see the aggregates of this FortiGate.","Você vê os agregados deste FortiGate."]},
  "lacp-detail": {
   "p": "lag",
   "h": "l0",
   "r": ["You see if each cable of the bundle is up and agreed with the switch.","Você vê se cada cabo do agregado está ativo e negociado com o switch."]
  },
  "run-a-command-in-another-vdom": {
   "p": "local",
   "h": "n2",
   "r": ["You run the command in the other VDOM without leaving yours.","Você roda o comando na outra VDOM sem sair da sua."],
   "n": [
    {"i":"pc","r":["Your PC","Seu PC"],"n":"PC-ADMIN","s":["10.10.99.10"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["VDOM root"],"me":1},
    {"i":"fw","r":["Another VDOM","Outra VDOM"],"n":"BRANCHES","s":["10.0.0.1"]}
   ],
   "l": [{"d":">","t":"SSH"},{"d":">","t":"sudo"}],
   "z": [[1,2,["Inside FGT-SP","Dentro do FGT-SP"]]],
   "y": ["On **FGT-SP**, logged in to VDOM root.","No **FGT-SP**, logado na VDOM root."],
   "o": [
    "**BRANCHES**, another VDOM on the same box, with its own routes and policies.",
    "**BRANCHES**, outra VDOM no mesmo equipamento, com rotas e políticas próprias."
   ],
   "f": ["VDOM root → BRANCHES → the answer comes back to your screen.","VDOM root → BRANCHES → a resposta volta para a sua tela."]
  },
  "ha-status": {
   "p": "ha",
   "h": "n0,n1",
   "r": ["You find which unit is primary, and if both are in sync.","Você descobre qual unidade é a primária e se as duas estão em sincronia."]
  },
  "ha-state-per-virtual-cluster": {"p":"ha","h":"n0,n1","r":["You see which unit is primary for each group of VDOMs.","Você vê qual unidade é a primária de cada grupo de VDOMs."]},
  "jump-to-another-cluster-member": {
   "p": "ha",
   "h": "n1",
   "r": ["From the primary you open the CLI of the other unit.","Da primária você abre a CLI da outra unidade."],
   "l": [{"d":">","t":"login","a":"ha1","b":"ha1"}],
   "f": ["You on FGT-SP-1 → ha1 cable → CLI of FGT-SP-2.","Você no FGT-SP-1 → cabo ha1 → CLI do FGT-SP-2."]
  },
  "config-checksum-on-every-member": {
   "p": "ha",
   "h": "n0,n1",
   "r": ["You compare both units. Equal checksums mean the same config.","Você compara as duas unidades. Checksums iguais indicam a mesma configuração."]
  },
  "recalculate-checksums": {"p":"ha","h":"l0","r":["The units compare their config again.","As unidades comparam a configuração de novo."]},
  "set-node-priority": {"p":"ha","h":"n0","r":["The unit with the higher priority tends to be the primary.","A unidade com prioridade maior tende a ser a primária."]},
  "reset-ha-uptime": {
   "p": "ha",
   "h": "n1",
   "r": ["The other unit takes over as primary.","A outra unidade assume como primária."],
   "f": ["The primary role goes from FGT-SP-1 → FGT-SP-2.","O papel de primária passa do FGT-SP-1 → FGT-SP-2."],
   "l": [{"d":">","t":["primary role","papel de primária"]}]
  },
  "pre-and-post-upgrade-snapshot": {
   "p": "local",
   "h": "n1",
   "r": ["You compare the two files and see what changed with the upgrade.","Você compara os dois arquivos e vê o que mudou com o upgrade."],
   "n": [
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[["before, 7.4.9","antes, 7.4.9"]],"me":1},
    {"i":"file","r":["On your PC","No seu PC"],"n":"pre.txt | post.txt","s":[["compare","compare"]]},
    {"i":"fw","r":["Same unit","Mesmo equipamento"],"n":"FGT-SP","s":[["after, 7.4.14","depois, 7.4.14"]]}
   ],
   "l": [{"d":">","t":"pre.txt"},{"d":"<","t":"post.txt"}],
   "z": [],
   "y": ["On **FGT-SP**, before and after its upgrade.","No **FGT-SP**, antes e depois do upgrade."],
   "f": [
    "Output before → pre.txt. Output after → post.txt. The comparison is done on your PC.",
    "Saída de antes → pre.txt. Saída de depois → post.txt. A comparação é feita no seu PC."
   ]
  },
  "flash-partitions": {"p":"flash","h":"n2a,n2b","r":["You see the image in use and the one kept for rollback.","Você vê a imagem em uso e a que ficou para rollback."]},
  "set-next-reboot": {
   "p": "flash",
   "h": "n2b",
   "r": ["The next reboot starts from the other image.","O próximo reboot sobe pela outra imagem."],
   "l": [{"d":">","t":"SSH"},[{"d":"-"},{"d":">","t":["next","próximo"]}]],
   "f": ["On the next reboot, FGT-SP loads the secondary image.","No próximo reboot, o FGT-SP carrega a imagem secondary."]
  },
  "which-route-the-firewall-uses-for-an-ip": {
   "p": "route",
   "h": "n1a",
   "r": ["You find the gateway and interface used to reach this IP.","Você descobre o gateway e a interface usados para chegar nesse IP."]
  },
  "active-routing-table-rib": {"p":"route","h":"n1a","r":["You see only the routes in use now.","Você vê só as rotas em uso agora."]},
  "routing-database-including-inactive-routes": {"p":"route","h":"n1a,n1b","r":["You also see the backup routes that are waiting.","Você também vê as rotas de backup que estão esperando."]},
  "kernel-forwarding-table-fib": {"p":"route","h":"n0","r":["You see the routes the kernel uses to forward packets.","Você vê as rotas que o kernel usa para encaminhar pacotes."]},
  "static-routes-in-the-rib": {"p":"route","h":"n1a","r":["You see the static routes that are active.","Você vê as rotas estáticas que estão ativas."]},
  "static-route-config": {
   "p": "cfg",
   "h": "n2",
   "r": ["You see the static routes as configured, active or not.","Você vê as rotas estáticas como foram configuradas, ativas ou não."]
  },
  "policy-routes-including-sd-wan-rules": {
   "p": "route",
   "h": "n1a,n1b",
   "r": ["You see the rules that choose the way out before the routing table.","Você vê as regras que escolhem a saída antes da tabela de rotas."]
  },
  "neighbor-summary": {
   "p": "bgp",
   "h": "n1a,n1b",
   "r": [
    "You see all your neighbors in one list. A number in the last column means the session is up.",
    "Você vê todos os seus vizinhos em uma lista. Um número na última coluna indica sessão ativa."
   ],
   "n": [
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["AS 65001"],"me":1},
    [{"i":"rt","r":["Neighbor","Vizinho"],"n":"R-DC","s":["10.2.0.250"]},{"i":"rt","r":["Neighbor","Vizinho"],"n":"R-CLOUD","s":["10.2.0.251"]}]
   ],
   "l": [[{"d":"=","t":"BGP"},{"d":"=","t":"BGP"}]],
   "z": [],
   "o": ["**R-DC** (10.2.0.250) and **R-CLOUD** (10.2.0.251), your BGP neighbors.","**R-DC** (10.2.0.250) e **R-CLOUD** (10.2.0.251), seus vizinhos BGP."],
   "f": [
    "FGT-SP ⇄ each neighbor. Routes go both ways, one session for each.",
    "FGT-SP ⇄ cada vizinho. As rotas vão nos dois sentidos, uma sessão para cada."
   ]
  },
  "neighbor-details": {
   "p": "bgp",
   "h": "n1",
   "r": [
    "You find who your neighbor is: its IP, its AS and the session state. `Established` means it is up.",
    "Você descobre quem é o seu vizinho: o IP, o AS e o estado da sessão. `Established` indica que está ativa."
   ]
  },
  "advertised-routes": {
   "p": "bgp",
   "h": "l1",
   "r": ["You see which networks you are telling this neighbor about.","Você vê quais redes está anunciando para esse vizinho."],
   "n": [
    {"i":"srv","r":["Behind you","Atrás de você"],"n":["Your network","Sua rede"],"s":["10.1.0.0/24"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["10.2.0.249","AS 65001"],"me":1},
    {"i":"rt","r":["Neighbor","Vizinho"],"n":"R-DC","s":["10.2.0.250","AS 65002"]}
   ],
   "l": [{"d":"-"},{"d":">","t":["routes you send","rotas que você envia"]}],
   "z": [[0,1,["Your side","Seu lado"]],[2,2,["Neighbor's side","Lado do vizinho"]]],
   "f": [
    "**You → neighbor.** FGT-SP tells R-DC: “to reach 10.1.0.0/24, send it to me”.",
    "**Você → vizinho.** O FGT-SP avisa o R-DC: “para chegar na 10.1.0.0/24, mande para mim”."
   ]
  },
  "received-routes": {
   "p": "bgp",
   "h": "l0",
   "r": ["You see which networks this neighbor sent you, before your filters.","Você vê quais redes esse vizinho enviou, antes dos seus filtros."],
   "l": [{"d":"<","t":["routes it sends","rotas que ele envia"]},{"d":"-"}],
   "f": [
    "**Neighbor → you.** R-DC tells FGT-SP: “to reach 10.10.0.0/16, send it to me”.",
    "**Vizinho → você.** O R-DC avisa o FGT-SP: “para chegar na 10.10.0.0/16, mande para mim”."
   ]
  },
  "bgp-table": {"p":"bgp","h":"n2","r":["You see the path to each network learned by BGP.","Você vê o caminho para cada rede aprendida por BGP."]},
  "soft-clear-inbound": {
   "p": "bgp",
   "h": "l0",
   "r": ["The neighbor sends its routes again and the session stays up.","O vizinho envia as rotas de novo e a sessão continua ativa."],
   "l": [{"d":"<","t":["sends again","envia de novo"]},{"d":"-"}],
   "f": ["**Neighbor → you.** You ask, and R-DC sends its routes again.","**Vizinho → você.** Você pede, e o R-DC envia as rotas de novo."]
  },
  "neighbors-and-adjacency-state": {
   "p": "ospf",
   "h": "n1",
   "r": ["You find your OSPF neighbors. `Full` means they exchanged everything.","Você descobre seus vizinhos OSPF. `Full` indica que trocaram tudo."]
  },
  "lsdb-summary": {
   "p": "ospf",
   "h": "n1,n2",
   "r": ["You see the map of the area that every router shares.","Você vê o mapa da área que todos os roteadores compartilham."]
  },
  "ospf-routes-in-the-rib": {"p":"ospf","h":"n2","r":["You see the networks learned by OSPF that are in use.","Você vê as redes aprendidas por OSPF que estão em uso."]},
  "full-arp-table": {
   "p": "arp",
   "h": "n2",
   "r": ["You see the MAC and port of every neighbor on the local network.","Você vê o MAC e a porta de cada vizinho na rede local."]
  },
  "filter-by-ip-or-range": {
   "p": "arp",
   "h": "n2",
   "r": [
    "You find the MAC and the port of this host. If nothing shows, it is not answering ARP.",
    "Você descobre o MAC e a porta desse host. Se nada aparece, ele não responde ARP."
   ]
  },
  "find-an-ip-anywhere-in-the-config": {
   "p": "cfg",
   "h": "n2",
   "r": ["You find where this IP is used: object, policy, route or VPN.","Você descobre onde esse IP é usado: objeto, política, rota ou VPN."]
  },
  "ips-the-firewall-answers-for": {
   "p": "nat",
   "h": "n1",
   "r": [
    "You see every IP the FortiGate answers for, VIPs and pools included.",
    "Você vê todos os IPs pelos quais o FortiGate responde, incluindo VIPs e pools."
   ]
  },
  "central-snat-table": {"p":"snat","h":"l1","r":["You see which public IP each client leaves with.","Você vê com qual IP público cada cliente sai."]},
  "virtual-ips-dnat-2": {"p":"nat","h":"n2","r":["You see which internal server is behind the public IP.","Você vê qual servidor interno está atrás do IP público."]},
  "ip-pools-and-their-type": {"p":"snat","h":"n1","r":["You see the public IPs reserved for outgoing traffic.","Você vê os IPs públicos reservados para o tráfego de saída."]},
  "sessions-per-ip-pool": {"p":"snat","h":"n1","r":["You see how close each pool is to running out of ports.","Você vê o quanto cada pool está perto de ficar sem portas."]},
  "dns-servers-in-use": {"p":"dns","h":"n2","r":["You see which DNS servers the FortiGate asks.","Você vê quais servidores DNS o FortiGate consulta."]},
  "test-name-resolution": {
   "p": "ping",
   "h": "n1",
   "r": ["If the name turns into an IP, DNS works, even if the ping fails.","Se o nome vira IP, o DNS funciona, mesmo que o ping falhe."],
   "n": [
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    {"i":"dns","r":["DNS server","Servidor DNS"],"n":"FortiGuard DNS","s":["96.45.45.45"]},
    {"i":"srv","r":["Target","Destino"],"n":"FortiGuard","s":["update.fortiguard.net"]}
   ],
   "l": [{"d":"=","t":["1. name → IP","1. nome → IP"],"a":"wan1"},{"d":"-"}],
   "z": [[0,0,["Your network","Sua rede"]],[1,2,"Internet"]],
   "y": ["On **FGT-SP**, which needs to turn the name into an IP.","No **FGT-SP**, que precisa transformar o nome em IP."],
   "o": ["The **DNS server**, which knows the IP, and the target itself.","O **servidor DNS**, que sabe o IP, e o próprio destino."],
   "f": [
    "First FGT-SP → DNS server. Then, with the IP in hand, FGT-SP → target.",
    "Primeiro FGT-SP → servidor DNS. Depois, com o IP em mãos, FGT-SP → destino."
   ]
  },
  "fqdn-address-cache": {
   "p": "dns",
   "h": "n1",
   "r": ["You see which IPs the FortiGate saved for each FQDN object.","Você vê quais IPs o FortiGate guardou para cada objeto FQDN."]
  },
  "dns-proxy-debug": {
   "p": "dns",
   "h": "l0,l1",
   "r": ["You follow the question and the answer of each DNS query.","Você acompanha a pergunta e a resposta de cada consulta DNS."]
  },
  "dns-proxy-test-menu": {"p":"dns","h":"n1","r":["You read or clear what the DNS proxy keeps.","Você lê ou limpa o que o DNS proxy guarda."]},
  "dhcp-server-debug": {
   "p": "dhcp",
   "h": "l0",
   "r": ["You see the client ask for an IP and what the FortiGate offers.","Você vê o cliente pedir um IP e o que o FortiGate oferece."]
  },
  "stop-the-debug": {"p":"dhcp","h":"n1","r":["The DHCP debug stops. Clients keep getting IPs.","O debug de DHCP para. Os clientes continuam recebendo IP."]},
  "sd-wan-members": {
   "p": "sdw",
   "h": "n2a,n2b",
   "r": ["You see the links that make up the SD-WAN and their gateways.","Você vê os links que formam o SD-WAN e seus gateways."]
  },
  "sd-wan-health-checks": {"p":"sdw","h":"l1a,l1b","r":["You compare loss, latency and jitter of each link.","Você compara perda, latência e jitter de cada link."]},
  "sd-wan-rules-and-the-member-each-one-picked": {"p":"sdw","h":"n2a","r":["You find which link each rule is using now.","Você descobre qual link cada regra está usando agora."]},
  "link-monitor-state": {
   "p": "ping",
   "h": "n2",
   "r": ["You see if the probe target answers. If it stops, the route is removed.","Você vê se o alvo do teste responde. Se parar, a rota é removida."],
   "n": [
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    {"i":"rt","r":["Next hop","Próximo salto"],"n":"Gateway MPLS","s":["10.1.1.1"]},
    {"i":"srv","r":["Target","Destino"],"n":"dns.google","s":["8.8.8.8"]}
   ],
   "l": [{"d":">","t":["probe","teste"],"a":"port1"},{"d":">"}],
   "z": [],
   "y": ["On **FGT-SP**, which tests the path all the time.","No **FGT-SP**, que testa o caminho o tempo todo."],
   "o": ["**Gateway MPLS**, the next hop, and **8.8.8.8**, the target of the test.","**Gateway MPLS**, o próximo salto, e **8.8.8.8**, o alvo do teste."],
   "f": ["FGT-SP → port1 → gateway → 8.8.8.8, and the reply has to come back.","FGT-SP → port1 → gateway → 8.8.8.8, e a resposta precisa voltar."]
  },
  "create-a-link-monitor-probe": {
   "p": "ping",
   "h": "l0,l1",
   "r": ["The FortiGate starts testing this path all the time.","O FortiGate passa a testar esse caminho o tempo todo."],
   "n": [
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    {"i":"rt","r":["Next hop","Próximo salto"],"n":"Gateway MPLS","s":["10.1.1.1"]},
    {"i":"srv","r":["Target","Destino"],"n":"dns.google","s":["8.8.8.8"]}
   ],
   "l": [{"d":">","t":["probe","teste"],"a":"port1"},{"d":">"}],
   "z": [],
   "y": ["On **FGT-SP**, which tests the path all the time.","No **FGT-SP**, que testa o caminho o tempo todo."],
   "o": ["**Gateway MPLS**, the next hop, and **8.8.8.8**, the target of the test.","**Gateway MPLS**, o próximo salto, e **8.8.8.8**, o alvo do teste."],
   "f": ["FGT-SP → port1 → gateway → 8.8.8.8, and the reply has to come back.","FGT-SP → port1 → gateway → 8.8.8.8, e a resposta precisa voltar."]
  },
  "policies-as-the-kernel-sees-them": {"p":"pol","h":"n2","r":["You see the policies already loaded, with the hit count.","Você vê as políticas já carregadas, com a contagem de uso."]},
  "move-a-rule": {
   "p": "pol",
   "h": "n2",
   "r": ["The first rule that matches wins, so the order changes the result.","A primeira regra que bate vence, então a ordem muda o resultado."]
  },
  "check-whether-phase-1-is-up": {
   "p": "vpn",
   "h": "n2",
   "r": ["You see if the FortiGate on the other side was authenticated (phase 1).","Você vê se o FortiGate do outro lado foi autenticado (fase 1)."]
  },
  "tunnel-summary": {
   "p": "vpn",
   "h": "l1",
   "r": ["You see if the tunnel is up and if traffic goes both ways.","Você vê se o túnel está ativo e se há tráfego nos dois sentidos."]
  },
  "phase-2-sas-selectors-and-counters": {
   "p": "vpn",
   "h": "n0,n3",
   "r": [
    "You see which networks may talk through the tunnel (phase 2) and the packet counters.",
    "Você vê quais redes podem conversar pelo túnel (fase 2) e os contadores de pacotes."
   ]
  },
  "tunnel-count-per-vdom": {
   "p": "vpn",
   "h": "l0a,l0b",
   "r": ["You count how many tunnels are up.","Você conta quantos túneis estão ativos."],
   "n": [
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["198.51.100.1"],"me":1},
    [{"i":"fw","r":["Neighbor","Vizinho"],"n":"FGT-BRANCH-01","s":[]},{"i":"fw","r":["Neighbor","Vizinho"],"n":"FGT-BRANCH-02","s":[]}]
   ],
   "l": [[{"d":"=","t":"IPsec"},{"d":"=","t":"IPsec"}]],
   "z": [],
   "y": ["On **FGT-SP**, where every tunnel ends.","No **FGT-SP**, onde todos os túneis terminam."],
   "o": ["**FGT-BRANCH-01** and **FGT-BRANCH-02**, one tunnel for each.","**FGT-BRANCH-01** e **FGT-BRANCH-02**, um túnel para cada."],
   "f": ["FGT-SP ⇄ each branch, both ways.","FGT-SP ⇄ cada filial, nos dois sentidos."]
  },
  "debug-ike-negotiation": {
   "p": "vpn",
   "h": "l1",
   "r": ["You read the negotiation between both sides and find where it fails.","Você lê a negociação entre os dois lados e descobre onde falha."]
  },
  "flush-phase-2-sas": {
   "p": "vpn",
   "h": "n0,n3",
   "r": [
    "Phase 2 drops and is negotiated again. The networks lose contact for a moment.",
    "A fase 2 cai e é negociada de novo. As redes perdem contato por um momento."
   ]
  },
  "reset-phase-1": {"p":"vpn","h":"l1","r":["The whole tunnel drops and comes up again.","O túnel inteiro cai e sobe de novo."]},
  "list-dial-up-instances": {
   "p": "dial",
   "h": "n0a,n0b",
   "r": ["You see who is connected to the dial-up VPN now.","Você vê quem está conectado na VPN dial-up agora."],
   "n": [
    [
     {"i":"user","r":["Remote user","Usuário remoto"],"n":"jdoe","s":["VPN_RA_0"]},
     {"i":"user","r":["Remote user","Usuário remoto"],"n":"msilva","s":["VPN_RA_1"]}
    ],
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["VPN_RA"],"me":1},
    {"i":"srv","r":["Internal server","Servidor interno"],"n":"SRV-APP","s":["10.10.100.50"]}
   ],
   "l": [[{"d":">","t":"IPsec"},{"d":">","t":"IPsec"}],{"d":">","a":"port3"}],
   "z": [],
   "o": [
    "**jdoe** and **msilva**. Each one gets an instance: VPN_RA_0, VPN_RA_1.",
    "**jdoe** e **msilva**. Cada um recebe uma instância: VPN_RA_0, VPN_RA_1."
   ]
  },
  "inspect-one-client-instance": {"p":"dial","h":"n0","r":["You see the tunnel details of one client.","Você vê os detalhes do túnel de um cliente."]},
  "debug-a-dial-up-phase-1-by-name": {
   "p": "dial",
   "h": "l0",
   "r": ["You read the negotiation of everyone who connects to this VPN.","Você lê a negociação de todos que conectam nessa VPN."]
  },
  "disconnect-one-dial-up-client": {"p":"dial","h":"n0","r":["Only this client drops. The others stay connected.","Só esse cliente cai. Os outros continuam conectados."]},
  "list-logged-in-users": {"p":"ssl","h":"n0","r":["You see who is connected and from which IP.","Você vê quem está conectado e de qual IP."]},
  "live-monitor": {"p":"ssl","h":"n0","r":["You see the users and tunnels open now.","Você vê os usuários e túneis abertos agora."]},
  "ssl-vpn-statistics": {"p":"ssl","h":"n1","r":["You see current and maximum users since boot.","Você vê os usuários atuais e o máximo desde o boot."]},
  "ssl-vpn-general-debug": {
   "p": "ssl",
   "h": "l1",
   "r": ["You see if the user was refused by password, group or server.","Você vê se o usuário foi recusado por senha, grupo ou servidor."],
   "n": [
    {"i":"user","r":["Remote user","Usuário remoto"],"n":"jdoe","s":["198.51.100.7"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["SSL-VPN"],"me":1},
    {"i":"srv","r":["Who knows the password","Quem sabe a senha"],"n":"LDAP / RADIUS","s":["10.10.100.20"]}
   ],
   "l": [{"d":">","t":"login","b":"wan1"},{"d":"=","t":["valid?","é válido?"]}],
   "z": [[0,0,"Internet"],[1,2,["Your network","Sua rede"]]],
   "o": [
    "**jdoe**, coming from the Internet, and the **LDAP / RADIUS** server that checks the password.",
    "**jdoe**, vindo da Internet, e o servidor **LDAP / RADIUS**, que confere a senha."
   ],
   "f": ["jdoe → FGT-SP → LDAP / RADIUS. The answer decides if the VPN opens.","jdoe → FGT-SP → LDAP / RADIUS. A resposta decide se a VPN abre."]
  },
  "drop-every-ssl-vpn-session": {"p":"ssl","h":"n0,l0","r":["Every remote user drops at once.","Todos os usuários remotos caem de uma vez."]},
  "firewall-auth-list": {"p":"auth","h":"n0","r":["You see which user is behind each IP.","Você vê qual usuário está atrás de cada IP."]},
  "local-user-and-password-debug": {"p":"auth","h":"l1","r":["You see what the authentication server answered.","Você vê o que o servidor de autenticação respondeu."]},
  "saml-authentication-debug": {"p":"saml","h":"l1","r":["You see what the IdP sent back: user, groups and errors.","Você vê o que o IdP devolveu: usuário, grupos e erros."]},
  "ssl-vpn-with-saml": {
   "p": "saml",
   "h": "l0,l1",
   "r": ["You follow one user from the VPN to the IdP and back.","Você acompanha um usuário da VPN até o IdP e a volta."],
   "n": [
    {"i":"user","r":["Remote user","Usuário remoto"],"n":"jdoe","s":["198.51.100.7"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["SSL-VPN"],"me":1},
    {"i":"idp","r":"IdP","n":"Entra ID","s":[["checks password","confere a senha"]]}
   ],
   "l": [{"d":">","t":"SSL-VPN","b":"wan1"},{"d":"=","t":"SAML"}],
   "z": [[1,1,["Your network","Sua rede"]]],
   "o": ["**jdoe** (198.51.100.7) and the **IdP**, which checks who he is.","**jdoe** (198.51.100.7) e o **IdP**, que confere quem ele é."],
   "f": ["jdoe → FGT-SP → login at the IdP → back to FGT-SP → VPN up.","jdoe → FGT-SP → login no IdP → volta ao FGT-SP → VPN ativa."]
  },
  "fsso-collector-status": {"p":"fsso","h":"l2","r":["You see if the FortiGate is connected to the collector.","Você vê se o FortiGate está conectado ao coletor."]},
  "verify-the-ems-certificate-and-connection": {"p":"ems","h":"l1","r":["You see if the FortiGate trusts the EMS certificate.","Você vê se o FortiGate confia no certificado do EMS."]},
  "ems-connector-debug": {"p":"ems","h":"l1","r":["You read the conversation between the FortiGate and the EMS.","Você lê a conversa entre o FortiGate e o EMS."]},
  "ztna-endpoint": {"p":"ztna","h":"n0","r":["You see what the FortiGate knows about this computer.","Você vê o que o FortiGate sabe sobre esse computador."]},
  "ztna-tags": {"p":"ztna","h":"l0","r":["You see which IPs carry each tag.","Você vê quais IPs têm cada tag."]},
  "ztna-wad-debug": {
   "p": "ztna",
   "h": "n1",
   "r": ["You see why the access was allowed or refused.","Você vê por que o acesso foi permitido ou recusado."],
   "n": [
    {"i":"pc","r":["Client","Cliente"],"n":"FortiClient","s":["198.51.100.7",["tag: compliant","tag: conforme"]]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[["ZTNA proxy","Proxy ZTNA"]],"me":1},
    {"i":"srv","r":["Protected app","App protegido"],"n":"SRV-APP","s":["10.10.100.50"]}
   ],
   "z": [[0,0,"Internet"],[1,2,["Your network","Sua rede"]]],
   "o": ["The computer with **FortiClient**, outside the office (198.51.100.7).","O computador com **FortiClient**, fora do escritório (198.51.100.7)."]
  },
  "fortiguard-rating-servers-and-connectivity": {
   "p": "fgd",
   "h": "n2",
   "r": ["You see if the FortiGate reaches FortiGuard and which server answers.","Você vê se o FortiGate chega no FortiGuard e qual servidor responde."]
  },
  "web-filter-service-status": {"p":"fgd","h":"n2","r":["You see if the web filter license is valid.","Você vê se a licença de web filter está válida."]},
  "update-debug": {
   "p": "fgd",
   "h": "l0,l1",
   "r": ["The FortiGate downloads signatures now and shows each step.","O FortiGate baixa as assinaturas agora e mostra cada etapa."]
  },
  "web-filter-category-in-the-logs": {
   "p": "web",
   "h": "l1",
   "r": ["You see which sites this client opened, and the category of each one.","Você vê quais sites esse cliente abriu e a categoria de cada um."]
  },
  "find-an-fqdn-in-firewall-objects": {
   "p": "cfg",
   "h": "n2",
   "r": ["You find the object that uses this name and its IPs.","Você descobre o objeto que usa esse nome e os IPs dele."],
   "n": [
    {"i":"pc","r":["Your PC","Seu PC"],"n":"PC-ADMIN","s":["10.10.99.10"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    {"i":"cfg","r":"","n":["FQDN object","Objeto FQDN"],"s":["*.youtube.com"]}
   ],
   "l": [{"d":">","t":"SSH"},{"d":">"}],
   "z": [[1,2,["Inside FGT-SP","Dentro do FGT-SP"]]],
   "f": [
    "PC-ADMIN → FGT-SP → list of FQDN objects. The site itself is not contacted.",
    "PC-ADMIN → FGT-SP → lista de objetos FQDN. O site em si não é acessado."
   ]
  },
  "show-web-filter-profiles": {"p":"web","h":"n1","r":["You see what each profile allows and blocks.","Você vê o que cada perfil permite e bloqueia."]},
  "check-the-generated-id": {"p":"web","h":"n1","r":["You get the ID that links the table to the profile.","Você obtém o ID que liga a tabela ao perfil."]},
  "create-a-url-filter-table": {
   "p": "web",
   "h": "n1",
   "r": ["The table exists, but blocks nothing until a profile uses it.","A tabela existe, mas não bloqueia nada até um perfil usá-la."],
   "n": [
    {"i":"pc","r":["Client","Cliente"],"n":"PC-ANA","s":["10.10.12.68"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["RAVPN-WEB"],"me":1},
    {"i":"net","r":["Destination","Destino"],"n":"*.example.com","s":[]}
   ],
   "o": ["**PC-ANA** and the sites on the list, such as *.example.com.","**PC-ANA** e os sites da lista, como *.example.com."]
  },
  "attach-the-table-to-a-profile": {
   "p": "web",
   "h": "n1,l1",
   "r": ["From now on this client's sites go through the table.","A partir daqui os sites desse cliente passam pela tabela."],
   "n": [
    {"i":"pc","r":["Client","Cliente"],"n":"PC-ANA","s":["10.10.12.68"]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["RAVPN-WEB"],"me":1},
    {"i":"net","r":["Destination","Destino"],"n":"*.example.com","s":[]}
   ],
   "o": ["**PC-ANA** and the sites on the list, such as *.example.com.","**PC-ANA** e os sites da lista, como *.example.com."]
  },
  "av-ips-and-app-control-versions": {"p":"fgd","h":"n0","r":["You see the version and date of each signature database.","Você vê a versão e a data de cada base de assinaturas."]},
  "ips-bypass": {"p":"ips","h":"n1","r":["With bypass on, traffic passes without IPS inspection.","Com o bypass ativo, o tráfego passa sem inspeção de IPS."]},
  "ips-restart": {
   "p": "ips",
   "h": "n1",
   "r": ["The IPS engine restarts. Inspected traffic may drop for a moment.","O motor de IPS reinicia. O tráfego inspecionado pode cair por um momento."]
  },
  "filter-logs-by-field-before-displaying": {
   "p": "log",
   "h": "n2",
   "r": ["You see only the logs that match the field, such as this client's IP.","Você vê só os logs que batem com o campo, como o IP desse cliente."]
  },
  "reset-log-filters": {"p":"log","h":"n2","r":["The next log query starts with no filter.","A próxima consulta de logs começa sem filtro."]},
  "faz-test-connectivity": {
   "p": "faz",
   "h": "l0,n1",
   "r": [
    "You see if the FortiAnalyzer accepts this FortiGate and receives its logs.",
    "Você vê se o FortiAnalyzer aceita este FortiGate e recebe os logs."
   ]
  },
  "fgtlogd-status": {"p":"faz","h":"l0","r":["You see if logs are leaving or piling up in the queue.","Você vê se os logs estão saindo ou acumulando na fila."]},
  "syslog-server-settings": {"p":"sys","h":"n1","r":["You see which server receives the logs.","Você vê qual servidor recebe os logs."]},
  "generate-test-logs": {
   "p": "faz",
   "h": "n1a,n1b",
   "r": ["Fake logs go out, so you can check they arrive.","Logs de teste são enviados para você conferir se chegam."],
   "n": [
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":[],"me":1},
    [
     {"i":"srv","r":["Receives","Recebe"],"n":"SYSLOG-01","s":["10.10.100.60"]},
     {"i":"faz","r":["Receives","Recebe"],"n":"FAZ-01","s":["10.10.100.40"]}
    ]
   ],
   "l": [[{"d":">","t":["test log","log de teste"]},{"d":">","t":["test log","log de teste"]}]],
   "z": [],
   "y": ["On **FGT-SP**, which invents the logs.","No **FGT-SP**, que inventa os logs."],
   "o": ["**SYSLOG-01** and **FAZ-01**, which should receive them.","**SYSLOG-01** e **FAZ-01**, que deveriam receber."],
   "f": ["FGT-SP → each log server.","FGT-SP → cada servidor de log."]
  },
  "logging-daemon-debug": {"p":"log","h":"n2","r":["You see the log process working, message by message.","Você vê o processo de log trabalhando, mensagem por mensagem."]},
  "faz-connected-devices": {"p":"fazs","h":"n0a,n0b","r":["You see which FortiGates are sending logs.","Você vê quais FortiGates estão enviando logs."]},
  "faz-lograte": {"p":"fazs","h":"n1","r":["You see how many logs arrive per second.","Você vê quantos logs chegam por segundo."]},
  "faz-lograte-device": {"p":"fazs","h":"l0a,l0b","r":["You find which FortiGate sends the most logs.","Você descobre qual FortiGate envia mais logs."]},
  "faz-lograte-adom": {"p":"fazs","h":"n1","r":["You see the log rate of one ADOM.","Você vê a taxa de logs de uma ADOM."]},
  "faz-rebuild-status": {"p":"fazdb","h":"n2","r":["You see how much of the database was rebuilt.","Você vê quanto do banco já foi reconstruído."]},
  "faz-migrate-status": {"p":"fazdb","h":"n2","r":["You see how far the migration after the upgrade is.","Você vê em que ponto está a migração após o upgrade."]},
  "faz-sqllogd-file": {"p":"fazdb","h":"l1","r":["You see which log file is entering the database.","Você vê qual arquivo de log está entrando no banco."]},
  "faz-db-size": {"p":"fazdb","h":"n2","r":["You see how much space the database takes.","Você vê quanto espaço o banco ocupa."]},
  "faz-sql-process": {"p":"fazdb","h":"n2","r":["You see which queries are running now.","Você vê quais consultas estão rodando agora."]},
  "faz-rebuild-start-time": {
   "p": "fazdb",
   "h": "n2",
   "r": ["Older logs stay out of the rebuild, so it ends sooner.","Os logs mais antigos ficam fora do rebuild, e ele termina antes."]
  },
  "faz-rebuild-adom": {"p":"fazdb","h":"n2","r":["Only this ADOM is rebuilt. The others keep working.","Só essa ADOM é reconstruída. As outras continuam funcionando."]},
  "faz-rebuild-metadb": {"p":"fazdb","h":"n2","r":["The index is rebuilt. The raw logs stay.","O índice é reconstruído. Os logs brutos ficam."]},
  "faz-rebuild-db": {
   "p": "fazdb",
   "h": "n2",
   "r": ["The whole database is rebuilt from the raw logs, after a reboot.","O banco inteiro é reconstruído a partir dos logs brutos, após um reboot."]
  },
  "faz-partitions": {"p":"fazdk","h":"n2","r":["You see the disks and how they are divided.","Você vê os discos e como estão divididos."]},
  "faz-klog": {"p":"fazdk","h":"n1","r":["You look for disk or hardware errors.","Você procura erros de disco ou hardware."]},
  "faz-fsck": {
   "p": "fazdk",
   "h": "n2",
   "r": [
    "The disk is checked and repaired. The unit is out of service meanwhile.",
    "O disco é verificado e reparado. O equipamento fica fora do ar nesse período."
   ]
  },
  "fmg-status-on-fgt": {"p":"fmg","h":"l0,n1","r":["You see if the FortiManager controls this FortiGate now.","Você vê se o FortiManager controla este FortiGate agora."]},
  "fmg-port-541": {"p":"fmg","h":"l0","r":["You find out if anything blocks port 541 on the way.","Você descobre se algo bloqueia a porta 541 no caminho."]},
  "fgfmd-debug": {"p":"fmg","h":"n0,l0","r":["You read the connection attempt from the FortiGate side.","Você lê a tentativa de conexão pelo lado do FortiGate."]},
  "dvm-device-list": {
   "p": "fmgs",
   "h": "n1a,n1b",
   "r": ["You see every managed FortiGate and if it is in sync.","Você vê todos os FortiGates gerenciados e se estão em sincronia."]
  },
  "reclaim-tunnel": {
   "p": "fmgs",
   "h": "l0a",
   "r": ["The tunnel with this FortiGate is opened again.","O túnel com esse FortiGate é aberto de novo."],
   "o": ["**FGT-BRANCH-01**, which lost contact with you.","**FGT-BRANCH-01**, que perdeu o contato com você."],
   "l": [[{"d":">","t":["reopen","reabrir"]},{"d":"=","t":"TCP 541"}]],
   "f": ["FMG-01 → FGT-BRANCH-01. The other branch is not touched.","FMG-01 → FGT-BRANCH-01. A outra filial não é afetada."]
  },
  "fgfmsd-debug": {
   "p": "fmgs",
   "h": "n0,l0a",
   "r": ["You read the connection attempt from the FortiManager side.","Você lê a tentativa de conexão pelo lado do FortiManager."],
   "o": ["**FGT-BRANCH-01**, the device you filter in the debug.","**FGT-BRANCH-01**, o equipamento que você filtra no debug."]
  },
  "debug-a-stitch-that-doesnt-fire": {
   "p": "local",
   "h": "n1",
   "r": ["You see if the event arrived and if the action ran.","Você vê se o evento chegou e se a ação rodou."],
   "n": [
    {"i":"evt","r":["Trigger","Gatilho"],"n":["Admin login","Login de admin"],"s":[]},
    {"i":"fw","r":["You are here","Você está aqui"],"n":"FGT-SP","s":["Automation stitch"],"me":1},
    {"i":"srv","r":["Action","Ação"],"n":["Email, script","E-mail, script"],"s":[]}
   ],
   "l": [{"d":">","t":["event","evento"]},{"d":">","t":["runs","executa"]}],
   "z": [],
   "y": ["On **FGT-SP**, which waits for the event.","No **FGT-SP**, que espera o evento."],
   "o": ["The **action**: the email server or script that should be called.","A **ação**: o servidor de e-mail ou script que deveria ser chamado."],
   "f": ["Event → stitch on FGT-SP → action.","Evento → stitch no FGT-SP → ação."]
  },
  "show-an-ipsec-psk-in-plain-text": {
   "p": "local",
   "h": "n2",
   "r": ["The key shows on the screen. Do it where nobody else can see.","A chave aparece na tela. Faça isso onde ninguém mais veja."],
   "n": [
    {"i":"pc","r":["You are here","Você está aqui"],"n":["Your browser","Seu navegador"],"s":[["logged in to the GUI","logado na GUI"]],"me":1},
    {"i":"fw","r":["Your FortiGate","Seu FortiGate"],"n":"FGT-SP","s":["192.168.1.99"]},
    {"i":"key","r":"","n":["IPsec key","Chave IPsec"],"s":["VPN_DC-01"]}
   ],
   "l": [{"d":">","t":"HTTPS 443"},{"d":">","t":["reads","lê"]}],
   "z": [[1,2,["Inside FGT-SP","Dentro do FGT-SP"]]],
   "y": [
    "In the **browser of your PC**, already logged in to the GUI. This is a URL, not a CLI command.",
    "No **navegador do seu PC**, já logado na GUI. É uma URL, não um comando de CLI."
   ],
   "o": ["**FGT-SP** (192.168.1.99), which answers through its REST API.","**FGT-SP** (192.168.1.99), que responde pela REST API."],
   "f": ["Browser → FGT-SP → key, and it comes back in plain text.","Navegador → FGT-SP → chave, e ela volta em texto puro."]
  }
 }
};
