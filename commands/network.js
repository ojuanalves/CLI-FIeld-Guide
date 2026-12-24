/* Network menu: Routing, ARP, NAT, DNS, DHCP, SD-WAN and link monitor */
(window.GUIDE=window.GUIDE||[]).push({
 "id": "network",
 "t": ["Network","Rede"],
 "c": [
  {
   "id": "routing",
   "t": ["Routing","Roteamento"],
   "d": ["Which path the firewall picks, and why.","Qual caminho o firewall escolhe, e por quê."],
   "s": [
    {
     "id": "route-lookup",
     "t": ["Route lookup","Consulta de rota"],
     "c": [
      {
       "id": "which-route-the-firewall-uses-for-an-ip",
       "lv": 0,
       "t": ["Route used for an IP","Rota usada para um IP"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows next hop, interface and distance for the IP.","Mostra próximo salto, interface e distância para o IP."],
       "n": ["Policy routes and SD-WAN rules are checked before this table.","Policy routes e regras de SD-WAN são avaliadas antes desta tabela."],
       "x": [{"v":"","l":["get router info routing-table details <ip>"]}],
       "e": ["`get router info routing-table details 192.168.1.99`","`get router info routing-table details 192.168.1.99`"]
      },
      {
       "id": "active-routing-table-rib",
       "lv": 0,
       "t": ["Active routes (RIB)","Rotas ativas (RIB)"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Lists every active route.","Lista todas as rotas ativas."],
       "x": [{"v":"","l":["get router info routing-table all"]}],
       "e": ["`get router info routing-table all | grep 0.0.0.0/0`","`get router info routing-table all | grep 0.0.0.0/0`"]
      },
      {
       "id": "routing-database-including-inactive-routes",
       "lv": 0,
       "t": ["All routes, inactive included","Todas as rotas, inclusive inativas"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows routes that were learned but not chosen.","Mostra rotas aprendidas que não foram escolhidas."],
       "x": [{"v":"","l":["get router info routing-table database"]}],
       "e": ["`get router info routing-table database | grep -i inactive`","`get router info routing-table database | grep -i inactive`"]
      },
      {
       "id": "kernel-forwarding-table-fib",
       "lv": 0,
       "t": ["Kernel table (FIB)","Tabela do kernel (FIB)"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows what the kernel uses to forward packets.","Mostra o que o kernel usa para encaminhar pacotes."],
       "x": [{"v":"","l":["get router info kernel"]}],
       "e": ["`get router info kernel | grep 10.10.100.`","`get router info kernel | grep 10.10.100.`"]
      }
     ],
     "ic": "f-investigate"
    },
    {
     "id": "static",
     "t": ["Static","Estáticas"],
     "c": [
      {
       "id": "static-routes-in-the-rib",
       "lv": 0,
       "t": ["Active static routes","Rotas estáticas ativas"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Lists only static routes in use.","Lista só as rotas estáticas em uso."],
       "x": [{"v":"","l":["get router info routing-table static"]}],
       "e": ["`get router info routing-table static | grep port1`","`get router info routing-table static | grep port1`"]
      },
      {
       "id": "static-route-config",
       "lv": 0,
       "t": ["Static route config","Configuração das estáticas"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows configured static routes, or one by ID.","Mostra as rotas estáticas configuradas, ou uma pelo ID."],
       "x": [{"v":"","l":["show router static [<id>]"]}],
       "e": ["`show router static 5`","`show router static 5`"]
      }
     ],
     "ic": "f-dart-board"
    },
    {
     "id": "policy-routes",
     "t": ["Policy routes","Policy routes"],
     "c": [
      {
       "id": "policy-routes-including-sd-wan-rules",
       "lv": 0,
       "t": ["Policy routes and SD-WAN rules","Policy routes e regras de SD-WAN"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Lists them in the order the kernel checks.","Lista na ordem em que o kernel avalia."],
       "x": [{"v":"","l":["diagnose firewall proute list"]}],
       "e": ["`diagnose firewall proute list | grep -i -A 10 port1`","`diagnose firewall proute list | grep -i -A 10 port1`"]
      }
     ],
     "ic": "f-traffic-shaping"
    },
    {
     "id": "bgp",
     "t": ["BGP","BGP"],
     "c": [
      {
       "id": "neighbor-summary",
       "lv": 0,
       "t": ["Neighbor summary","Resumo dos vizinhos"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows state, uptime and prefix count of each neighbor.","Mostra estado, uptime e total de prefixos de cada vizinho."],
       "x": [{"v":"","l":["get router info bgp summary"]}],
       "e": ["`get router info bgp summary | grep 10.2.0.250`","`get router info bgp summary | grep 10.2.0.250`"]
      },
      {
       "id": "neighbor-details",
       "lv": 0,
       "t": ["Neighbor details","Detalhes do vizinho"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows state, timers and negotiated capabilities.","Mostra estado, timers e capacidades negociadas."],
       "x": [{"v":"","l":["get router info bgp neighbors [<neighbor-ip>]"]}],
       "e": ["`get router info bgp neighbors 10.2.0.250`","`get router info bgp neighbors 10.2.0.250`"]
      },
      {
       "id": "advertised-routes",
       "lv": 0,
       "t": ["Advertised routes","Rotas anunciadas"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows the prefixes sent to the neighbor.","Mostra os prefixos enviados ao vizinho."],
       "x": [{"v":"","l":["get router info bgp neighbors <neighbor-ip> advertised-routes"]}],
       "e": ["`get router info bgp neighbors 10.2.0.250 advertised-routes`","`get router info bgp neighbors 10.2.0.250 advertised-routes`"]
      },
      {
       "id": "received-routes",
       "lv": 0,
       "t": ["Received routes","Rotas recebidas"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows prefixes received, before inbound filters.","Mostra os prefixos recebidos, antes dos filtros de entrada."],
       "n": ["Needs `set soft-reconfiguration enable` on the neighbor.","Exige `set soft-reconfiguration enable` no vizinho."],
       "x": [{"v":"","l":["get router info bgp neighbors <neighbor-ip> received-routes"]}],
       "e": ["`get router info bgp neighbors 10.2.0.250 received-routes`","`get router info bgp neighbors 10.2.0.250 received-routes`"]
      },
      {
       "id": "bgp-table",
       "lv": 0,
       "t": ["BGP table","Tabela BGP"],
       "i": ["None. Long output with full routing.","Nenhum. Saída longa com full routing."],
       "d": ["Shows every path, not only the best one.","Mostra todos os caminhos, não só o melhor."],
       "x": [{"v":"","l":["get router info bgp network [<prefix>]"]}],
       "e": ["`get router info bgp network 10.10.0.0/16`","`get router info bgp network 10.10.0.0/16`"]
      },
      {
       "id": "soft-clear-inbound",
       "lv": 2,
       "t": ["Relearn neighbor routes","Reaprender rotas do vizinho"],
       "i": ["Reprocesses routes. Paths may change if a filter changed.","Reprocessa rotas. O caminho pode mudar se algum filtro mudou."],
       "d": ["Asks for the routes again without dropping the session.","Pede as rotas de novo sem derrubar a sessão."],
       "x": [{"v":"","l":["execute router clear bgp ip <neighbor-ip> soft in"]}],
       "e": ["`execute router clear bgp ip 10.2.0.250 soft in`","`execute router clear bgp ip 10.2.0.250 soft in`"]
      }
     ],
     "ic": "f-extended-fabric-ecosystem"
    },
    {
     "id": "ospf",
     "t": ["OSPF","OSPF"],
     "c": [
      {
       "id": "neighbors-and-adjacency-state",
       "lv": 0,
       "t": ["OSPF neighbors","Vizinhos OSPF"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows each neighbor and its state. `Full` is healthy.","Mostra cada vizinho e seu estado. `Full` é o normal."],
       "x": [{"v":"","l":["get router info ospf neighbor"]}],
       "e": ["`get router info ospf neighbor | grep -i full`","`get router info ospf neighbor | grep -i full`"]
      },
      {
       "id": "lsdb-summary",
       "lv": 0,
       "t": ["OSPF database","Base OSPF"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows the link-state database, one line per LSA.","Mostra a base de link-state, uma linha por LSA."],
       "x": [{"v":"","l":["get router info ospf database brief"]}],
       "e": ["`get router info ospf database brief | grep -i router`","`get router info ospf database brief | grep -i router`"]
      },
      {
       "id": "ospf-routes-in-the-rib",
       "lv": 0,
       "t": ["Active OSPF routes","Rotas OSPF ativas"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Lists only the routes learned by OSPF.","Lista só as rotas aprendidas por OSPF."],
       "x": [{"v":"","l":["get router info routing-table ospf"]}],
       "e": ["`get router info routing-table ospf | grep 10.20.`","`get router info routing-table ospf | grep 10.20.`"]
      }
     ],
     "ic": "f-orchestration"
    }
   ],
   "ic": "f-router"
  },
  {
   "id": "arp",
   "t": ["ARP","ARP"],
   "d": ["Match IPs to MACs, and find an IP in the config.","Relacione IP e MAC, e ache um IP na configuração."],
   "s": [
    {
     "id": "arp-table",
     "t": ["ARP table","Tabela ARP"],
     "c": [
      {
       "id": "full-arp-table",
       "lv": 0,
       "t": ["Full ARP table","Tabela ARP completa"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows IP, MAC and interface.","Mostra IP, MAC e interface."],
       "x": [{"v":"","l":["get system arp"]}],
       "e": ["`get system arp | grep -i port3`","`get system arp | grep -i port3`"]
      },
      {
       "id": "filter-by-ip-or-range",
       "lv": 0,
       "t": ["ARP of one IP","ARP de um IP"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows the MAC and interface of the IP or prefix.","Mostra o MAC e a interface do IP ou prefixo."],
       "x": [{"v":"","l":["get system arp | grep <ip-or-prefix>"]}],
       "e": ["`get system arp | grep 10.10.100.`","`get system arp | grep 10.10.100.`"]
      }
     ],
     "ic": "f-data-center-rack"
    },
    {
     "id": "find-in-config",
     "t": ["Find in config","Achar na configuração"],
     "c": [
      {
       "id": "find-an-ip-anywhere-in-the-config",
       "lv": 1,
       "t": ["Find an IP in the config","Achar um IP na configuração"],
       "i": ["Read only. Reads the whole config, slow on large units.","Só leitura. Varre toda a configuração, lento em equipamentos grandes."],
       "d": ["Prints every config block that contains the IP.","Imprime cada bloco de configuração que contém o IP."],
       "x": [{"v":"","l":["show | grep -f <ip>"]}],
       "e": ["`show | grep -f 10.10.100.232`","`show | grep -f 10.10.100.232`"]
      },
      {
       "id": "find-text-in-the-whole-config",
       "lv": 1,
       "t": ["Find any text in the config","Achar qualquer texto na configuração"],
       "i": ["Long output on a big configuration.","Saída longa em uma configuração grande."],
       "d": [
        "Searches the whole configuration, defaults included, and shows the block where the text is.",
        "Procura em toda a configuração, inclusive nos valores padrão, e mostra o bloco onde o texto está."
       ],
       "x": [{"v":"","l":["show full | grep -if '<text>'"]}],
       "e": ["`show full | grep -if 'SUBNETS_BLACKHOLE'`","`show full | grep -if 'SUBNETS_BLACKHOLE'`"],
       "n": [
        "With VDOMs, it covers only the VDOM you are in. Run it again in `config global` and in each VDOM.",
        "Com VDOMs, cobre só o VDOM em que você está. Rode de novo no `config global` e em cada VDOM."
       ]
      }
     ],
     "ic": "f-content-inspection"
    }
   ],
   "ic": "f-vlan"
  },
  {
   "id": "nat",
   "t": ["NAT","NAT"],
   "d": ["Source NAT, virtual IPs and IP pools.","NAT de origem, IPs virtuais e IP pools."],
   "s": [
    {
     "id": "owned-ips",
     "t": ["IPs answered","IPs atendidos"],
     "c": [
      {
       "id": "ips-the-firewall-answers-for",
       "lv": 0,
       "t": ["IPs the firewall answers for","IPs que o firewall responde"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Lists IPs owned through VIPs and IP pools (proxy ARP).","Lista os IPs assumidos por VIPs e IP pools (proxy ARP)."],
       "x": [{"v":"","l":["diagnose firewall iplist list"]}],
       "e": ["`diagnose firewall iplist list | grep 203.0.113.`","`diagnose firewall iplist list | grep 203.0.113.`"]
      }
     ],
     "ic": "f-asset-discovery"
    },
    {
     "id": "central-snat",
     "t": ["Central SNAT","Central SNAT"],
     "c": [
      {
       "id": "central-snat-table",
       "lv": 0,
       "t": ["Central SNAT rules","Regras de Central SNAT"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows the source NAT rules when central NAT is on.","Mostra as regras de NAT de origem quando o central NAT está ativo."],
       "x": [{"v":"","l":["show firewall central-snat-map [<id>]"]}],
       "e": ["`show firewall central-snat-map 3`","`show firewall central-snat-map 3`"]
      }
     ],
     "ic": "f-migrate"
    },
    {
     "id": "virtual-ips-dnat",
     "t": ["Virtual IPs (DNAT)","IPs virtuais (DNAT)"],
     "c": [
      {
       "id": "virtual-ips-dnat-2",
       "lv": 0,
       "t": ["Virtual IPs","IPs virtuais"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows every VIP, or one by name.","Mostra todos os VIPs, ou um pelo nome."],
       "x": [{"v":"","l":["show firewall vip [<name>]"]}],
       "e": ["`show firewall vip \"VIP_WEB_443\"`","`show firewall vip \"VIP_WEB_443\"`"]
      }
     ],
     "ic": "f-server-load-balancing"
    },
    {
     "id": "ip-pools",
     "t": ["IP pools","IP pools"],
     "c": [
      {
       "id": "ip-pools-and-their-type",
       "lv": 0,
       "t": ["IP pools and type","IP pools e tipo"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows each pool and if it is overload, one-to-one or PBA.","Mostra cada pool e se é overload, one-to-one ou PBA."],
       "x": [{"v":"","l":["diagnose firewall ippool-all list"]}],
       "e": ["`diagnose firewall ippool-all list | grep -i overload`","`diagnose firewall ippool-all list | grep -i overload`"]
      },
      {
       "id": "sessions-per-ip-pool",
       "lv": 0,
       "t": ["IP pool usage","Uso do IP pool"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows sessions per pool. Helps spot port exhaustion.","Mostra sessões por pool. Ajuda a achar esgotamento de portas."],
       "x": [{"v":"","l":["diagnose firewall ippool-all stats [<pool>]"]}],
       "e": ["`diagnose firewall ippool-all stats \"POOL_INTERNET\"`","`diagnose firewall ippool-all stats \"POOL_INTERNET\"`"]
      }
     ],
     "ic": "f-segmentation"
    }
   ],
   "ic": "f-switching"
  },
  {
   "id": "dns",
   "t": ["DNS","DNS"],
   "d": ["Resolver settings, lookups and the DNS proxy.","Servidores DNS, resolução e DNS proxy."],
   "s": [
    {
     "id": "resolution",
     "t": ["Resolution","Resolução"],
     "c": [
      {
       "id": "dns-servers-in-use",
       "lv": 0,
       "t": ["DNS servers in use","Servidores DNS em uso"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows the DNS servers configured on the firewall.","Mostra os servidores DNS configurados no firewall."],
       "x": [{"v":"","l":["show system dns"]}],
       "e": ["`show system dns | grep primary`","`show system dns | grep primary`"]
      },
      {
       "id": "test-name-resolution",
       "lv": 0,
       "t": ["Resolve a name","Resolver um nome"],
       "i": ["None.","Nenhum."],
       "d": ["The first line of the ping shows the resolved IP.","A primeira linha do ping mostra o IP resolvido."],
       "n": ["FortiGate has no `nslookup`.","O FortiGate não tem `nslookup`."],
       "x": [{"v":"","l":["execute ping <fqdn>"]}],
       "e": ["`execute ping update.fortiguard.net`","`execute ping update.fortiguard.net`"]
      }
     ],
     "ic": "f-url"
    },
    {
     "id": "dns-proxy",
     "t": ["DNS proxy","DNS proxy"],
     "c": [
      {
       "id": "fqdn-address-cache",
       "lv": 0,
       "t": ["FQDN object cache","Cache dos objetos FQDN"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows the IPs behind each FQDN object.","Mostra os IPs por trás de cada objeto FQDN."],
       "x": [{"v":"","l":["diagnose test application dnsproxy 6"]}],
       "e": ["`diagnose test application dnsproxy 6 | grep -i microsoft`","`diagnose test application dnsproxy 6 | grep -i microsoft`"]
      },
      {
       "id": "dns-proxy-debug",
       "lv": 2,
       "t": ["DNS proxy debug","Debug do DNS proxy"],
       "i": ["No client filter: noisy and CPU heavy on a busy DNS server.","Sem filtro por cliente: verboso e pesado em DNS movimentado."],
       "d": ["Shows each DNS query and its answer.","Mostra cada consulta DNS e a resposta."],
       "x": [{"v":"","l":["diagnose debug application dnsproxy -1","diagnose debug console timestamp enable","diagnose debug enable"]}],
       "e": ["Run it, then `execute ping www.fortinet.com` in another session.","Rode e depois faça `execute ping www.fortinet.com` em outra sessão."]
      },
      {
       "id": "dns-proxy-test-menu",
       "lv": 2,
       "t": ["DNS proxy test menu","Menu de teste do DNS proxy"],
       "i": ["Depends on the option: `1` clears the cache, `99` restarts the service.","Depende da opção: `1` limpa o cache, `99` reinicia o serviço."],
       "d": ["Runs one option of the DNS proxy menu.","Executa uma opção do menu do DNS proxy."],
       "x": [{"v":"","l":["diagnose test application dnsproxy <option>"]}],
       "e": ["`diagnose test application dnsproxy 1` clears the DNS cache.","`diagnose test application dnsproxy 1` limpa o cache de DNS."]
      }
     ],
     "ic": "f-web-gateway-generic"
    }
   ],
   "ic": "f-dns"
  },
  {
   "id": "dhcp",
   "t": ["DHCP","DHCP"],
   "d": ["See why a client gets no lease.","Descubra por que o cliente não recebe IP."],
   "s": [
    {
     "id": "dhcp-server",
     "t": ["Server debug","Debug do servidor"],
     "c": [
      {
       "id": "dhcp-server-debug",
       "lv": 2,
       "t": ["DHCP server debug","Debug do servidor DHCP"],
       "i": ["Prints every client at once. Noisy on large networks.","Imprime todos os clientes de uma vez. Verboso em redes grandes."],
       "d": ["Shows the DISCOVER, OFFER, REQUEST and ACK exchange.","Mostra a troca de DISCOVER, OFFER, REQUEST e ACK."],
       "x": [{"v":"","l":["diagnose debug reset","diagnose debug application dhcps -1","diagnose debug enable"]}],
       "e": ["Run it, then `ipconfig /renew` on the client.","Rode e depois faça `ipconfig /renew` no cliente."]
      },
      {
       "id": "stop-the-debug",
       "lv": 0,
       "t": ["Stop the DHCP debug","Parar o debug de DHCP"],
       "i": ["None.","Nenhum."],
       "d": ["Turns the debug off.","Desliga o debug."],
       "x": [{"v":"","l":["diagnose debug reset","diagnose debug disable"]}]
      }
     ],
     "ic": "f-fndn"
    }
   ],
   "ic": "f-lan-wan-optimization"
  },
  {
   "id": "sd-wan",
   "t": ["SD-WAN and link monitor","SD-WAN e link monitor"],
   "d": ["Link health, rules and the member in use.","Saúde dos links, regras e membro em uso."],
   "s": [
    {
     "id": "sd-wan",
     "t": ["SD-WAN","SD-WAN"],
     "c": [
      {
       "id": "sd-wan-members",
       "lv": 0,
       "t": ["SD-WAN members","Membros do SD-WAN"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows interface, gateway, status and priority.","Mostra interface, gateway, status e prioridade."],
       "x": [{"v":"","l":["diagnose sys sdwan member"]}],
       "e": ["`diagnose sys sdwan member | grep -i port1`","`diagnose sys sdwan member | grep -i port1`"]
      },
      {
       "id": "sd-wan-health-checks",
       "lv": 0,
       "t": ["Health checks","Health checks"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows latency, jitter and loss of each member.","Mostra latência, jitter e perda de cada membro."],
       "x": [{"v":"","l":["diagnose sys sdwan health-check [<name>]"]}],
       "e": ["`diagnose sys sdwan health-check \"Default_DNS\"`","`diagnose sys sdwan health-check \"Default_DNS\"`"]
      },
      {
       "id": "sd-wan-rules-and-the-member-each-one-picked",
       "lv": 0,
       "t": ["Rules and chosen member","Regras e membro escolhido"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows each rule and the link it is using now.","Mostra cada regra e o link em uso agora."],
       "x": [{"v":"7.4.4+","l":["diagnose sys sdwan service4 [<rule-id>]"]},{"v":"< 7.4.4","l":["diagnose sys sdwan service [<rule-id>]"]}],
       "e": ["`diagnose sys sdwan service4 1`","`diagnose sys sdwan service4 1`"]
      }
     ],
     "ic": "f-sd-wan",
     "vd": [
      [
       "7.4.4",
       [
        "Rules are split into `service4` and `service6`. Before: `diagnose sys sdwan service`.",
        "As regras se dividem em `service4` e `service6`. Antes: `diagnose sys sdwan service`."
       ]
      ]
     ]
    },
    {
     "id": "link-monitor",
     "t": ["Link monitor","Link monitor"],
     "c": [
      {
       "id": "link-monitor-state",
       "lv": 0,
       "t": ["Link monitor state","Estado do link monitor"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows probe status, latency and loss.","Mostra status, latência e perda do probe."],
       "x": [{"v":"","l":["diagnose sys link-monitor status [<probe-name>]"]}],
       "e": ["`diagnose sys link-monitor status ProbeMPLS`","`diagnose sys link-monitor status ProbeMPLS`"]
      },
      {
       "id": "create-a-link-monitor-probe",
       "lv": 3,
       "t": ["Create a probe","Criar um probe"],
       "i": [
        "If the target does not answer, traffic leaves that link. Test it first.",
        "Se o destino não responder, o tráfego sai desse link. Teste antes."
       ],
       "d": ["Tests a target through the next hop and removes the route if it fails.","Testa um destino pelo próximo salto e remove a rota se falhar."],
       "x": [
        {
         "v": "",
         "l": [
          "config system link-monitor",
          "    edit \"<probe-name>\"",
          "        set srcintf <interface>",
          "        set gateway-ip <next-hop-ip>",
          "        set server <target-ip>",
          "    next",
          "end"
         ]
        }
       ]
      }
     ],
     "ic": "f-sd-wan-monitoring"
    }
   ],
   "ic": "f-secure-sd-wan"
  }
 ],
 "ic": "f-network-security"
});
