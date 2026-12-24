/* Security menu: Firewall policy, VPN, Authentication, Web filter and profiles, Logging */
(window.GUIDE=window.GUIDE||[]).push({
 "id": "security",
 "t": ["Security","Segurança"],
 "c": [
  {
   "id": "firewall-policy",
   "t": ["Firewall policy","Políticas de firewall"],
   "d": ["Policies as the kernel sees them, and rule order.","Políticas como o kernel enxerga e ordem das regras."],
   "s": [
    {
     "id": "kernel-view",
     "t": ["Kernel view","Visão do kernel"],
     "c": [
      {
       "id": "policies-as-the-kernel-sees-them",
       "lv": 0,
       "t": ["Policies in the kernel","Políticas no kernel"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": [
        "Lists loaded policies with counters. `100004` is the forward policy group.",
        "Lista as políticas carregadas com contadores. `100004` é o grupo de políticas de forward."
       ],
       "x": [{"v":"","l":["diagnose firewall iprope list <group=100004>"]}],
       "e": ["`diagnose firewall iprope list 100004 | grep -A 5 \"index=956\"`","`diagnose firewall iprope list 100004 | grep -A 5 \"index=956\"`"]
      }
     ],
     "ic": "f-firewall"
    },
    {
     "id": "rule-order",
     "t": ["Rule order","Ordem das regras"],
     "c": [
      {
       "id": "move-a-rule",
       "lv": 3,
       "t": ["Move a rule","Mover uma regra"],
       "i": ["First match wins, so other traffic may start matching it.","Vale a primeira que bater, então outro tráfego pode passar a cair nela."],
       "d": ["Changes where the policy is evaluated.","Muda a posição em que a política é avaliada."],
       "x": [{"v":"","l":["config firewall policy","    move <id> before <reference-id>","end"]}],
       "e": ["`move 956 before 905`","`move 956 before 905`"]
      }
     ],
     "ic": "f-prioritize-and-reduce-risk"
    }
   ],
   "ic": "f-policy-creation"
  },
  {
   "id": "vpn",
   "t": ["VPN","VPN"],
   "d": ["IPsec site-to-site, dial-up and SSL-VPN.","IPsec site-to-site, dial-up e SSL-VPN."],
   "s": [
    {
     "id": "ipsec",
     "t": ["IPsec","IPsec"],
     "c": [
      {
       "id": "check-whether-phase-1-is-up",
       "lv": 0,
       "t": ["Phase 1 state","Estado da fase 1"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows if the tunnel's IKE SA is established.","Mostra se a SA IKE do túnel está estabelecida."],
       "x": [{"v":"","l":["diagnose vpn ike gateway list name \"<vpn-name>\""]}],
       "e": ["`diagnose vpn ike gateway list name \"VPN_DC-01\"`","`diagnose vpn ike gateway list name \"VPN_DC-01\"`"]
      },
      {
       "id": "tunnel-summary",
       "lv": 0,
       "t": ["Tunnel summary","Resumo do túnel"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows selectors up and packets in and out.","Mostra seletores ativos e pacotes de entrada e saída."],
       "x": [{"v":"","l":["get vpn ipsec tunnel summary | grep -i -f \"<vpn-name>\""]}],
       "e": ["`get vpn ipsec tunnel summary | grep -i -f \"VPN_DC-01\"`","`get vpn ipsec tunnel summary | grep -i -f \"VPN_DC-01\"`"]
      },
      {
       "id": "phase-2-sas-selectors-and-counters",
       "lv": 0,
       "t": ["Phase 2 details","Detalhes da fase 2"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows SPIs, selectors, encrypted packets and lifetime.","Mostra SPIs, seletores, pacotes cifrados e tempo de vida."],
       "x": [{"v":"","l":["diagnose vpn tunnel list name \"<vpn-name>\""]}],
       "e": ["`diagnose vpn tunnel list name \"VPN_DC-01\"`","`diagnose vpn tunnel list name \"VPN_DC-01\"`"]
      },
      {
       "id": "tunnel-count-per-vdom",
       "lv": 0,
       "t": ["Tunnel count","Total de túneis"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Counts the tunnels that are up in each VDOM.","Conta os túneis ativos em cada VDOM."],
       "x": [{"v":"","l":["diagnose vpn tunnel stat"]}],
       "e": ["Run it before and after a change to see if any tunnel dropped.","Rode antes e depois de uma mudança para ver se algum túnel caiu."]
      },
      {
       "id": "debug-ike-negotiation",
       "lv": 1,
       "t": ["Debug IKE negotiation","Debug da negociação IKE"],
       "i": ["Light with a peer filter. Without it, prints every tunnel.","Leve com filtro de peer. Sem ele, imprime todos os túneis."],
       "d": ["Shows why phase 1 or phase 2 fails with one peer.","Mostra por que a fase 1 ou a fase 2 falha com um peer."],
       "n": [
        "Fill in the peer. The local IP only helps when there is more than one WAN.",
        "Preencha o peer. O IP local só ajuda quando há mais de uma WAN."
       ],
       "x": [
        {
         "v": "7.4.1+",
         "l": [
          "diagnose debug disable",
          "diagnose debug reset",
          "diagnose vpn ike log filter clear",
          "?diagnose vpn ike log filter loc-addr4 <local-ip>",
          "?diagnose vpn ike log filter rem-addr4 <peer-ip>",
          "diagnose debug application ike -1",
          "diagnose debug console timestamp enable",
          "diagnose debug enable"
         ]
        },
        {
         "v": "< 7.4.1",
         "l": [
          "diagnose debug disable",
          "diagnose debug reset",
          "diagnose vpn ike log-filter clear",
          "?diagnose vpn ike log-filter src-addr4 <local-ip>",
          "?diagnose vpn ike log-filter dst-addr4 <peer-ip>",
          "diagnose debug application ike -1",
          "diagnose debug console timestamp enable",
          "diagnose debug enable"
         ]
        }
       ],
       "E": [
        "diagnose debug disable",
        "diagnose debug reset",
        "diagnose vpn ike log filter clear",
        "diagnose vpn ike log filter rem-addr4 203.0.113.141",
        "diagnose debug application ike -1",
        "diagnose debug console timestamp enable",
        "diagnose debug enable"
       ]
      },
      {
       "id": "flush-phase-2-sas",
       "lv": 3,
       "t": ["Reset phase 2","Reiniciar a fase 2"],
       "i": [
        "Tunnel traffic stops until it renegotiates. Without a name, every tunnel is flushed.",
        "O tráfego do túnel para até renegociar. Sem o nome, derruba todos os túneis."
       ],
       "d": ["Removes the phase 2 SAs so they renegotiate.","Remove as SAs da fase 2 para renegociar."],
       "n": [
        "On some versions it has no effect. Use the phase 1 reset instead.",
        "Em algumas versões não surte efeito. Nesse caso, use o reset da fase 1."
       ],
       "x": [{"v":"","l":["diagnose vpn tunnel flush \"<vpn-name>\""]}],
       "e": ["`diagnose vpn tunnel flush \"VPN_DC-01\"`","`diagnose vpn tunnel flush \"VPN_DC-01\"`"]
      },
      {
       "id": "reset-phase-1",
       "lv": 3,
       "t": ["Reset phase 1","Reiniciar a fase 1"],
       "i": ["The remote site is cut off until the tunnel is back.","O site remoto fica sem acesso até o túnel voltar."],
       "d": ["Drops the tunnel and negotiates from scratch.","Derruba o túnel e negocia do zero."],
       "x": [{"v":"","l":["diagnose vpn ike gateway clear name \"<vpn-name>\""]}],
       "e": ["`diagnose vpn ike gateway clear name \"VPN_DC-01\"`","`diagnose vpn ike gateway clear name \"VPN_DC-01\"`"]
      }
     ],
     "ic": "f-ipsec-vpn",
     "vd": [
      [
       "7.4.1",
       [
        "The filter is now `diagnose vpn ike log filter rem-addr4`. Before: `diagnose vpn ike log-filter dst-addr4`.",
        "O filtro agora é `diagnose vpn ike log filter rem-addr4`. Antes: `diagnose vpn ike log-filter dst-addr4`."
       ]
      ]
     ]
    },
    {
     "id": "ipsec-dial-up",
     "t": ["IPsec dial-up","IPsec dial-up"],
     "c": [
      {
       "id": "list-dial-up-instances",
       "lv": 0,
       "t": ["List connected clients","Listar clientes conectados"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": [
        "Shows one line per client. Each becomes an instance such as `VPN_RA_0`.",
        "Mostra uma linha por cliente. Cada um vira uma instância, como `VPN_RA_0`."
       ],
       "x": [{"v":"","l":["diagnose vpn tunnel dialup-list <phase1-name>"]}],
       "e": ["`diagnose vpn tunnel dialup-list \"VPN_RA\"`","`diagnose vpn tunnel dialup-list \"VPN_RA\"`"]
      },
      {
       "id": "inspect-one-client-instance",
       "lv": 0,
       "t": ["Inspect one client","Ver um cliente"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows public IP, assigned IP, user and SA state.","Mostra IP público, IP recebido, usuário e estado da SA."],
       "x": [{"v":"","l":["diagnose vpn ike gateway list name \"<instance-name>\""]}],
       "e": ["`diagnose vpn ike gateway list name \"VPN_RA_0\"`","`diagnose vpn ike gateway list name \"VPN_RA_0\"`"]
      },
      {
       "id": "debug-a-dial-up-phase-1-by-name",
       "lv": 2,
       "t": ["Debug by phase 1 name","Debug pelo nome da fase 1"],
       "i": ["Prints every client of that phase 1. Noisy at peak hours.","Imprime todos os clientes dessa fase 1. Verboso no horário de pico."],
       "d": ["Shows negotiation of clients whose public IP changes.","Mostra a negociação de clientes cujo IP público muda."],
       "x": [
        {
         "v": "7.4.1+",
         "l": [
          "diagnose debug disable",
          "diagnose debug reset",
          "diagnose vpn ike log filter clear",
          "diagnose vpn ike log filter name <phase1-name>",
          "diagnose debug application ike -1",
          "diagnose debug console timestamp enable",
          "diagnose debug enable"
         ]
        },
        {
         "v": "< 7.4.1",
         "l": [
          "diagnose debug disable",
          "diagnose debug reset",
          "diagnose vpn ike log-filter clear",
          "diagnose vpn ike log-filter name <phase1-name>",
          "diagnose debug application ike -1",
          "diagnose debug console timestamp enable",
          "diagnose debug enable"
         ]
        }
       ],
       "e": [
        "For a single client, use `diagnose vpn ike log filter rem-addr4 198.51.100.7`.",
        "Para um único cliente, use `diagnose vpn ike log filter rem-addr4 198.51.100.7`."
       ]
      },
      {
       "id": "disconnect-one-dial-up-client",
       "lv": 3,
       "t": ["Disconnect one client","Desconectar um cliente"],
       "i": [
        "The user has to reconnect. With the parent name (`VPN_RA`), everyone drops.",
        "O usuário precisa reconectar. Com o nome pai (`VPN_RA`), todos caem."
       ],
       "d": ["Drops one client instance.","Derruba a instância de um cliente."],
       "x": [{"v":"","l":["diagnose vpn ike gateway clear name \"<instance-name>\""]}],
       "e": ["`diagnose vpn ike gateway clear name \"VPN_RA_0\"`","`diagnose vpn ike gateway clear name \"VPN_RA_0\"`"]
      }
     ],
     "ic": "f-remote-access"
    },
    {
     "id": "ssl-vpn",
     "t": ["SSL-VPN","SSL-VPN"],
     "c": [
      {
       "id": "list-logged-in-users",
       "lv": 0,
       "t": ["Connected users","Usuários conectados"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Lists users and their index.","Lista os usuários e o índice de cada um."],
       "x": [{"v":"","l":["execute vpn sslvpn list"]}],
       "e": [
        "To drop one user, use the index in `execute vpn sslvpn del-tunnel <index>`.",
        "Para derrubar um usuário, use o índice em `execute vpn sslvpn del-tunnel <index>`."
       ]
      },
      {
       "id": "live-monitor",
       "lv": 0,
       "t": ["Live monitor","Monitor ao vivo"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows user, source IP, tunnel IP and duration.","Mostra usuário, IP de origem, IP do túnel e duração."],
       "x": [{"v":"","l":["get vpn ssl monitor"]}],
       "e": ["`get vpn ssl monitor | grep -i jdoe`","`get vpn ssl monitor | grep -i jdoe`"]
      },
      {
       "id": "ssl-vpn-statistics",
       "lv": 0,
       "t": ["Statistics","Estatísticas"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows current and peak users.","Mostra usuários atuais e pico."],
       "x": [{"v":"","l":["diagnose vpn ssl statistics"]}],
       "e": ["`diagnose vpn ssl statistics | grep -i max`","`diagnose vpn ssl statistics | grep -i max`"]
      },
      {
       "id": "ssl-vpn-general-debug",
       "lv": 2,
       "t": ["Login debug","Debug de login"],
       "i": ["No filter: prints every login on the firewall.","Sem filtro: imprime todos os logins do firewall."],
       "d": ["Shows how the SSL-VPN login is authenticated.","Mostra como o login da SSL-VPN é autenticado."],
       "x": [
        {
         "v": "",
         "l": [
          "diagnose debug reset",
          "?diagnose vpn ssl debug-filter src-addr4 <user-ip>",
          "diagnose debug application sslvpn -1",
          "diagnose debug application fnbamd -1",
          "diagnose debug console timestamp enable",
          "diagnose debug enable"
         ]
        }
       ],
       "e": [
        "To see one user's tunnel too, add `diagnose vpn ssl debug-filter src-addr4 198.51.100.7` and `diagnose debug application sslvpn -1`.",
        "Para ver também o túnel de um usuário, adicione `diagnose vpn ssl debug-filter src-addr4 198.51.100.7` e `diagnose debug application sslvpn -1`."
       ],
       "n": null
      },
      {
       "id": "drop-every-ssl-vpn-session",
       "lv": 4,
       "t": ["Drop every user","Derrubar todos os usuários"],
       "i": ["Every remote user drops at once.","Todos os usuários remotos caem de uma vez."],
       "d": ["Disconnects all SSL-VPN sessions.","Desconecta todas as sessões de SSL-VPN."],
       "x": [{"v":"","l":["execute vpn sslvpn del-all"]}],
       "e": [
        "Useful after changing the portal, so users reconnect with the new settings.",
        "Útil após mudar o portal, para reconectarem com a nova configuração."
       ]
      }
     ],
     "ic": "f-ssl-vpn",
     "vd": [
      [
       "7.6.3",
       [
        "No more tunnel mode, only web mode, now called Agentless VPN and not on every model.",
        "Não há mais modo túnel, só o modo web, agora chamado Agentless VPN e não em todos os modelos."
       ]
      ]
     ]
    }
   ],
   "ic": "f-vpn"
  },
  {
   "id": "authentication",
   "t": ["Authentication","Autenticação"],
   "d": ["Local users, SAML, FSSO, EMS and ZTNA.","Usuários locais, SAML, FSSO, EMS e ZTNA."],
   "s": [
    {
     "id": "local-users",
     "t": ["Users","Usuários"],
     "c": [
      {
       "id": "firewall-auth-list",
       "lv": 0,
       "t": ["Authenticated users","Usuários autenticados"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows user, IP, group and time left.","Mostra usuário, IP, grupo e tempo restante."],
       "x": [{"v":"","l":["diagnose firewall auth list"]}]
      },
      {
       "id": "local-user-and-password-debug",
       "lv": 2,
       "t": ["User login debug","Debug de login de usuário"],
       "i": ["No filter: prints every login on the firewall.","Sem filtro: imprime todos os logins do firewall."],
       "d": ["Shows why a user or password is rejected.","Mostra por que usuário ou senha são recusados."],
       "x": [
        {
         "v": "",
         "l": [
          "diagnose debug reset",
          "diagnose debug console timestamp enable",
          "diagnose debug application fnbamd -1",
          "diagnose debug application authd -1",
          "diagnose debug application sslvpn -1",
          "diagnose debug enable"
         ]
        }
       ],
       "e": [
        "Add `diagnose vpn ssl debug-filter src-addr4 198.51.100.7` to limit the SSL-VPN lines to one user.",
        "Adicione `diagnose vpn ssl debug-filter src-addr4 198.51.100.7` para limitar as linhas de SSL-VPN a um usuário."
       ]
      }
     ],
     "ic": "f-account"
    },
    {
     "id": "saml",
     "t": ["SAML","SAML"],
     "c": [
      {
       "id": "saml-authentication-debug",
       "lv": 2,
       "t": ["SAML login debug","Debug de login SAML"],
       "i": ["Verbose. Lines may carry user data.","Verboso. As linhas podem conter dados do usuário."],
       "d": ["Shows the SAML exchange for admin or portal login.","Mostra a troca SAML no login de admin ou portal."],
       "x": [
        {
         "v": "7.6+",
         "l": [
          "diagnose debug reset",
          "diagnose debug application samld -1",
          "diagnose debug application httpsd -1",
          "diagnose debug application http_authd -1",
          "diagnose debug console timestamp enable",
          "diagnose debug enable"
         ]
        },
        {
         "v": "< 7.6",
         "l": [
          "diagnose debug reset",
          "diagnose debug application samld -1",
          "diagnose debug application httpsd -1",
          "diagnose debug console timestamp enable",
          "diagnose debug enable"
         ]
        }
       ],
       "e": ["Run it, log in once and look for the `samld` lines.","Rode, faça um login e procure as linhas do `samld`."]
      },
      {
       "id": "ssl-vpn-with-saml",
       "lv": 1,
       "t": ["SSL-VPN with SAML","SSL-VPN com SAML"],
       "i": ["Light with the user filter on.","Leve com o filtro de usuário."],
       "d": ["Shows SAML and SSL-VPN together, for one user IP.","Mostra SAML e SSL-VPN juntos, para o IP de um usuário."],
       "x": [
        {
         "v": "",
         "l": [
          "diagnose debug reset",
          "diagnose vpn ssl debug-filter src-addr4 <user-ip>",
          "diagnose debug application samld -1",
          "diagnose debug application sslvpn -1",
          "diagnose debug console timestamp enable",
          "diagnose debug enable"
         ]
        }
       ],
       "e": ["`diagnose vpn ssl debug-filter src-addr4 198.51.100.7`","`diagnose vpn ssl debug-filter src-addr4 198.51.100.7`"],
       "n": null
      }
     ],
     "ic": "f-sso-indentity",
     "vd": [
      [
       "7.6",
       [
        "The GUI login goes through `http_authd` too. Before: only `httpsd`.",
        "O login na GUI também passa pelo `http_authd`. Antes: só pelo `httpsd`."
       ]
      ]
     ]
    },
    {
     "id": "fsso",
     "t": ["FSSO","FSSO"],
     "c": [
      {
       "id": "fsso-collector-status",
       "lv": 0,
       "t": ["Collector status","Status do collector"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows if each FSSO collector agent is connected.","Mostra se cada collector agent do FSSO está conectado."],
       "x": [{"v":"","l":["diagnose debug enable","diagnose debug authd fsso server-status"]}],
       "e": ["`diagnose debug authd fsso server-status | grep -i connected`","`diagnose debug authd fsso server-status | grep -i connected`"]
      }
     ],
     "ic": "f-multi-user"
    },
    {
     "id": "forticlient-ems",
     "t": ["FortiClient EMS","FortiClient EMS"],
     "c": [
      {
       "id": "verify-the-ems-certificate-and-connection",
       "lv": 0,
       "t": ["Verify the EMS connection","Validar a conexão com o EMS"],
       "i": ["None.","Nenhum."],
       "d": ["Checks the EMS certificate and reachability.","Verifica o certificado e o acesso ao EMS."],
       "x": [{"v":"","l":["execute fctems verify <ems-name>"]}],
       "e": ["`execute fctems verify EMS01`","`execute fctems verify EMS01`"]
      },
      {
       "id": "ems-connector-debug",
       "lv": 2,
       "t": ["EMS connector debug","Debug do conector EMS"],
       "i": ["Verbose while running. Traffic is untouched.","Verboso enquanto roda. O tráfego não é afetado."],
       "d": ["Shows the connection between FortiGate and EMS.","Mostra a comunicação entre FortiGate e EMS."],
       "x": [{"v":"","l":["diagnose debug application fcnacd -1","diagnose debug console timestamp enable","diagnose debug enable"]}],
       "e": ["Run it, then click **Refresh** on the EMS connector in the GUI.","Rode e depois clique em **Refresh** no conector EMS da GUI."]
      }
     ],
     "ic": "f-forticlient-ems",
     "vd": [
      [
       "7.4.2",
       [
        "Endpoints are listed with `diagnose endpoint ec-shm list`. Before: `diagnose endpoint record list`.",
        "Os endpoints são listados com `diagnose endpoint ec-shm list`. Antes: `diagnose endpoint record list`."
       ]
      ]
     ]
    },
    {
     "id": "ztna",
     "t": ["ZTNA","ZTNA"],
     "c": [
      {
       "id": "ztna-endpoint",
       "lv": 0,
       "t": ["Known endpoint","Endpoint conhecido"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": [
        "Shows what EMS told the firewall about a client, tags included.",
        "Mostra o que o EMS informou ao firewall sobre um cliente, inclusive as tags."
       ],
       "x": [{"v":"7.4.2+","l":["diagnose endpoint ec-shm list [<client-ip>]"]},{"v":"< 7.4.2","l":["diagnose endpoint record list [<client-ip>]"]}],
       "e": ["`diagnose endpoint ec-shm list 10.10.12.68`","`diagnose endpoint ec-shm list 10.10.12.68`"]
      },
      {
       "id": "ztna-tags",
       "lv": 0,
       "t": ["Tags and their IPs","Tags e seus IPs"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Lists EMS tags and the IPs and MACs resolved in each.","Lista as tags do EMS e os IPs e MACs resolvidos em cada uma."],
       "x": [{"v":"","l":["diagnose firewall dynamic list"]}]
      },
      {
       "id": "ztna-wad-debug",
       "lv": 2,
       "t": ["ZTNA access debug","Debug de acesso ZTNA"],
       "i": ["Very verbose. Keep the client filter on.","Muito verboso. Mantenha o filtro de cliente."],
       "d": ["Shows why the access proxy allows or denies one client.","Mostra por que o access proxy libera ou nega um cliente."],
       "x": [
        {
         "v": "",
         "l": [
          "diagnose debug reset",
          "diagnose wad filter clear",
          "diagnose wad filter src <client-ip>",
          "diagnose wad debug enable category all",
          "diagnose wad debug enable level verbose",
          "diagnose debug console timestamp enable",
          "diagnose debug enable"
         ]
        }
       ],
       "e": ["`diagnose wad filter src 198.51.100.7`","`diagnose wad filter src 198.51.100.7`"]
      }
     ],
     "ic": "f-forticlient-ztna",
     "vd": [
      [
       "7.4.2",
       [
        "Endpoints are listed with `diagnose endpoint ec-shm list`. Before: `diagnose endpoint record list`.",
        "Os endpoints são listados com `diagnose endpoint ec-shm list`. Antes: `diagnose endpoint record list`."
       ]
      ]
     ]
    }
   ],
   "ic": "f-identity-access"
  },
  {
   "id": "web-filter",
   "t": ["Web filter and profiles","Web filter e perfis"],
   "d": ["FortiGuard, URL filters, IPS and engine versions.","FortiGuard, filtros de URL, IPS e versões dos motores."],
   "s": [
    {
     "id": "fortiguard",
     "t": ["FortiGuard","FortiGuard"],
     "c": [
      {
       "id": "fortiguard-rating-servers-and-connectivity",
       "lv": 0,
       "t": ["FortiGuard connectivity","Conectividade com o FortiGuard"],
       "i": ["None.","Nenhum."],
       "d": [
        "Lists rating servers with response time and pings FortiGuard.",
        "Lista os servidores de categorização com tempo de resposta e pinga o FortiGuard."
       ],
       "x": [
        {
         "v": "",
         "l": ["diagnose debug rating","execute ping service.fortiguard.net","execute ping update.fortiguard.net","execute ping guard.fortinet.net"]
        }
       ],
       "e": ["`diagnose debug rating | grep -i -A 3 service`","`diagnose debug rating | grep -i -A 3 service`"]
      },
      {
       "id": "web-filter-service-status",
       "lv": 0,
       "t": ["Web filter license","Licença do web filter"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows license and service state.","Mostra a licença e o estado do serviço."],
       "x": [{"v":"","l":["get webfilter status"]}],
       "e": ["`get webfilter status | grep -i \"license\"`","`get webfilter status | grep -i \"license\"`"]
      },
      {
       "id": "update-debug",
       "lv": 3,
       "t": ["Force an update with debug","Forçar update com debug"],
       "i": ["New packages can reload the AV and IPS engines.","Pacotes novos podem recarregar os motores de AV e IPS."],
       "d": ["Downloads signatures now and shows any error.","Baixa as assinaturas na hora e mostra os erros."],
       "x": [{"v":"","l":["diagnose debug application update -1","diagnose debug enable","execute update-now"]}],
       "e": ["Look for `upd_comm` lines that end in an error.","Procure linhas `upd_comm` que terminam em erro."]
      }
     ],
     "ic": "f-fortiguard"
    },
    {
     "id": "web-filter-logs",
     "t": ["Web filter logs","Logs de web filter"],
     "c": [
      {
       "id": "web-filter-category-in-the-logs",
       "lv": 0,
       "t": ["Web filter logs","Logs de web filter"],
       "i": ["None. The filter stays on until reset or logout.","Nenhum. O filtro fica ativo até o reset ou logout."],
       "d": ["Shows only web filter entries.","Mostra só os registros de web filter."],
       "x": [{"v":"","l":["execute log filter category utm-webfilter","?execute log filter field srcip <src-ip>","execute log display"]}],
       "e": ["`execute log filter field srcip 10.10.12.68`","`execute log filter field srcip 10.10.12.68`"]
      }
     ],
     "ic": "f-infographs"
    },
    {
     "id": "url-filter",
     "t": ["URL filter","Filtro de URL"],
     "c": [
      {
       "id": "find-an-fqdn-in-firewall-objects",
       "lv": 0,
       "t": ["Find an FQDN object","Achar um objeto FQDN"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows FQDN objects that match and their IPs.","Mostra os objetos FQDN que batem e seus IPs."],
       "x": [{"v":"","l":["diagnose firewall fqdn list | grep -i -f <domain>"]}],
       "e": ["`diagnose firewall fqdn list | grep -i -f youtube`","`diagnose firewall fqdn list | grep -i -f youtube`"]
      },
      {
       "id": "show-web-filter-profiles",
       "lv": 0,
       "t": ["Show web filter profiles","Ver perfis de web filter"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows every profile, or one by name.","Mostra todos os perfis, ou um pelo nome."],
       "x": [{"v":"","l":["show webfilter profile [<profile>]"]}],
       "e": ["`show webfilter profile \"default\"`","`show webfilter profile \"default\"`"]
      },
      {
       "id": "check-the-generated-id",
       "lv": 0,
       "t": ["Show URL filter tables","Ver tabelas de filtro de URL"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows the tables and the ID given by `edit 0`.","Mostra as tabelas e o ID gerado pelo `edit 0`."],
       "x": [{"v":"","l":["show webfilter urlfilter [<id>]"]}],
       "e": ["`show webfilter urlfilter 3`","`show webfilter urlfilter 3`"]
      },
      {
       "id": "create-a-url-filter-table",
       "lv": 1,
       "t": ["Create a URL filter table","Criar tabela de filtro de URL"],
       "i": ["No effect until the table is attached to a profile.","Sem efeito até a tabela ser vinculada a um perfil."],
       "d": [
        "Creates the table with the next free ID. Use `wildcard` when the URL has `*`.",
        "Cria a tabela com o próximo ID livre. Use `wildcard` quando a URL tiver `*`."
       ],
       "x": [
        {
         "v": "",
         "l": [
          "config webfilter urlfilter",
          "    edit 0",
          "        set name \"<table-name>\"",
          "        config entries",
          "            edit 1",
          "                set url \"<url>\"",
          "                set type wildcard",
          "            next",
          "        end",
          "    next",
          "end"
         ]
        }
       ],
       "E": [
        "config webfilter urlfilter",
        "    edit 0",
        "        set name \"RAVPN-WEB\"",
        "        config entries",
        "            edit 1",
        "                set url \"*.example.com\"",
        "                set type wildcard",
        "            next",
        "            edit 2",
        "                set url \"download.example.org\"",
        "            next",
        "        end",
        "    next",
        "end"
       ]
      },
      {
       "id": "attach-the-table-to-a-profile",
       "lv": 3,
       "t": ["Attach the table to a profile","Vincular a tabela a um perfil"],
       "i": ["Takes effect at once on every policy using the profile.","Vale na hora para todas as políticas que usam o perfil."],
       "d": ["Applies the URL table to a web filter profile.","Aplica a tabela de URLs a um perfil de web filter."],
       "x": [
        {
         "v": "",
         "l": [
          "config webfilter profile",
          "    edit \"<profile>\"",
          "        config web",
          "            set urlfilter-table <table-id>",
          "        end",
          "    next",
          "end"
         ]
        }
       ],
       "e": ["`edit \"RAVPN-WEB\"` with `set urlfilter-table 3`","`edit \"RAVPN-WEB\"` com `set urlfilter-table 3`"]
      }
     ],
     "ic": "f-malicious-url"
    },
    {
     "id": "security-profile-engines",
     "t": ["Engines","Motores"],
     "c": [
      {
       "id": "av-ips-and-app-control-versions",
       "lv": 0,
       "t": ["AV, IPS and app control versions","Versões de AV, IPS e app control"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows engine and signature versions and last update.","Mostra versões de motores, assinaturas e último update."],
       "x": [{"v":"","l":["diagnose autoupdate versions"]}],
       "e": ["`diagnose autoupdate versions | grep -i -A 4 \"IPS Attack Engine\"`","`diagnose autoupdate versions | grep -i -A 4 \"IPS Attack Engine\"`"]
      },
      {
       "id": "ips-bypass",
       "lv": 3,
       "t": ["IPS bypass on/off","Ligar/desligar bypass do IPS"],
       "i": [
        "While on, traffic passes without IPS inspection. Run it again to turn it off.",
        "Enquanto ativo, o tráfego passa sem inspeção IPS. Rode de novo para desligar."
       ],
       "d": ["Toggles IPS bypass, to check if IPS is causing high CPU.","Alterna o bypass do IPS, para saber se ele causa a CPU alta."],
       "x": [{"v":"","l":["diagnose test application ipsmonitor 5"]}],
       "e": ["The output shows `bypass: enable` or `bypass: disable`.","A saída mostra `bypass: enable` ou `bypass: disable`."]
      },
      {
       "id": "ips-restart",
       "lv": 4,
       "t": ["Restart the IPS engine","Reiniciar o motor de IPS"],
       "i": ["Inspection stops while it reloads and sessions may drop.","A inspeção para enquanto recarrega e sessões podem cair."],
       "d": ["Restarts all IPS engines and the monitor.","Reinicia todos os motores de IPS e o monitor."],
       "x": [{"v":"","l":["diagnose test application ipsmonitor 99"]}]
      }
     ],
     "ic": "f-ips"
    }
   ],
   "ic": "f-web-filtering"
  },
  {
   "id": "logging",
   "t": ["Logging","Logs"],
   "d": ["Log daemon, syslog, FortiAnalyzer and filters.","Processo de log, syslog, FortiAnalyzer e filtros."],
   "s": [
    {
     "id": "log-display",
     "t": ["Log display","Exibir logs"],
     "c": [
      {
       "id": "filter-logs-by-field-before-displaying",
       "lv": 0,
       "t": ["Show logs by field","Ver logs por campo"],
       "i": ["None. The filter stays on until reset or logout.","Nenhum. O filtro fica ativo até o reset ou logout."],
       "d": ["Shows only logs where the field has that value.","Mostra só os logs em que o campo tem aquele valor."],
       "x": [{"v":"","l":["execute log filter field <field> <value>","execute log display"]}],
       "e": ["`execute log filter field dstport 443`","`execute log filter field dstport 443`"]
      },
      {
       "id": "reset-log-filters",
       "lv": 0,
       "t": ["Reset log filters","Limpar filtros de log"],
       "i": ["None.","Nenhum."],
       "d": ["Removes every log filter of this session.","Remove todos os filtros de log desta sessão."],
       "x": [{"v":"","l":["execute log filter reset"]}],
       "e": ["Run it before building a new filter.","Rode antes de montar um novo filtro."]
      }
     ],
     "ic": "f-fortiview"
    },
    {
     "id": "log-to-faz",
     "t": ["FortiGate to FortiAnalyzer","FortiGate para FortiAnalyzer"],
     "c": [
      {
       "id": "faz-test-connectivity",
       "lv": 0,
       "t": ["Test the FortiAnalyzer connection","Testar conexão com o FortiAnalyzer"],
       "i": ["None.","Nenhum."],
       "d": ["Shows if the FortiGate is registered and allowed to send logs.","Mostra se o FortiGate está registrado e autorizado a enviar logs."],
       "x": [{"v":"","l":["execute log fortianalyzer test-connectivity"]}],
       "e": ["Look for `Registration: registered` and `Connection: allow`.","Procure `Registration: registered` e `Connection: allow`."]
      },
      {
       "id": "fgtlogd-status",
       "lv": 0,
       "t": ["Log sending state","Estado do envio de logs"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": [
        "Shows if the FortiAnalyzer session is connected and accepting logs.",
        "Mostra se a sessão com o FortiAnalyzer está conectada e aceitando logs."
       ],
       "x": [{"v":"7.2.4+","l":["diagnose test application fgtlogd 1"]},{"v":"< 7.2.4","l":["diagnose test application miglogd 1"]}],
       "e": ["Look for `state=connected`.","Procure `state=connected`."]
      }
     ],
     "ic": "f-fortianalyzer-big-data",
     "vd": [
      [
       "7.2.4",
       [
        "`fgtlogd` sends to FortiAnalyzer and FortiGate Cloud. Before: `miglogd`.",
        "O `fgtlogd` envia para FortiAnalyzer e FortiGate Cloud. Antes: `miglogd`."
       ]
      ]
     ]
    },
    {
     "id": "syslog",
     "t": ["Syslog","Syslog"],
     "c": [
      {
       "id": "syslog-server-settings",
       "lv": 0,
       "t": ["Syslog settings","Configuração do syslog"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows the syslog server, port and options.","Mostra servidor, porta e opções do syslog."],
       "x": [{"v":"","l":["get log syslogd setting"]}],
       "e": ["`get log syslogd setting | grep -i server`","`get log syslogd setting | grep -i server`"]
      }
     ],
     "ic": "f-threat-feeds",
     "vd": [["7.0",["`syslogd` sends to syslog. Before: `miglogd`.","O `syslogd` envia para syslog. Antes: `miglogd`."]]]
    },
    {
     "id": "log-daemon",
     "t": ["Log daemon","Processo de log"],
     "c": [
      {
       "id": "generate-test-logs",
       "lv": 1,
       "t": ["Generate test logs","Gerar logs de teste"],
       "i": ["Creates fake entries that may raise alerts in your SIEM.","Cria registros falsos que podem gerar alerta no SIEM."],
       "d": ["Sends sample logs to every configured destination.","Envia logs de exemplo a todos os destinos configurados."],
       "x": [{"v":"","l":["diagnose log test"]}],
       "e": ["Then check the entries on syslog or FortiAnalyzer.","Depois confira os registros no syslog ou FortiAnalyzer."]
      },
      {
       "id": "logging-daemon-debug",
       "lv": 2,
       "t": ["Log daemon debug","Debug do processo de log"],
       "i": ["No filter: very verbose at a high log rate.","Sem filtro: muito verboso com alto volume de logs."],
       "d": ["Shows where each log goes: disk, FortiAnalyzer or syslog.","Mostra para onde vai cada log: disco, FortiAnalyzer ou syslog."],
       "x": [
        {
         "v": "7.2.4+",
         "l": ["diagnose debug reset","diagnose debug application fgtlogd -1","diagnose debug console timestamp enable","diagnose debug enable"]
        },
        {
         "v": "< 7.2.4",
         "l": ["diagnose debug reset","diagnose debug application miglogd -1","diagnose debug console timestamp enable","diagnose debug enable"]
        }
       ],
       "e": ["Run `diagnose log test` in another session while it is on.","Rode `diagnose log test` em outra sessão enquanto estiver ativo."],
       "n": [
        "Each process has its part: `fgtlogd` sends to FortiAnalyzer and FortiGate Cloud, `syslogd` sends to syslog, `miglogd` handles the local log. Swap the name for the one you need.",
        "Cada processo cuida de uma parte: o `fgtlogd` envia para FortiAnalyzer e FortiGate Cloud, o `syslogd` envia para syslog e o `miglogd` cuida do log local. Troque o nome pelo que precisar."
       ]
      }
     ],
     "ic": "f-management-tuning"
    }
   ],
   "ic": "f-content"
  }
 ],
 "ic": "f-security-fabric"
});
