/* Diagnostics menu: Debug flow, Iprope lookup, Packet sniffer, Sessions, Ping, traceroute, telnet */
(window.GUIDE=window.GUIDE||[]).push({
 "id": "diagnostics",
 "t": ["Diagnostics","Diagnóstico"],
 "c": [
  {
   "id": "debug-flow",
   "t": ["Debug flow","Debug flow"],
   "d": [
    "Follow a packet inside the firewall: route, policy, NAT and drop reason.",
    "Acompanhe o pacote dentro do firewall: rota, política, NAT e motivo do descarte."
   ],
   "s": [
    {
     "id": "stop-debugs",
     "t": ["Stop","Parar"],
     "c": [
      {
       "id": "stop-debug",
       "lv": 0,
       "t": ["Stop any debug","Parar qualquer debug"],
       "i": ["None. Run it after every debug session.","Nenhum. Rode ao fim de todo debug."],
       "d": ["Stops console output and resets all debug levels.","Para a saída no console e zera todos os níveis de debug."],
       "x": [{"v":"","l":["diagnose debug disable","diagnose debug reset"]}],
       "e": ["Run it right after `diagnose debug application ike -1`.","Rode logo depois de um `diagnose debug application ike -1`."],
       "n": [
        "`disable` alone only silences the console: the debug keeps running until the `reset`. Without it, a debug stops by itself after 30 minutes.",
        "O `disable` sozinho só silencia a console: o debug continua rodando até o `reset`. Sem ele, o debug para sozinho depois de 30 minutos."
       ]
      },
      {
       "id": "stop-the-debug-flow",
       "lv": 0,
       "t": ["Stop the debug flow","Parar o debug flow"],
       "i": ["None. A forgotten trace keeps using CPU.","Nenhum. Trace esquecido continua consumindo CPU."],
       "d": ["Ends the packet trace and silences the console.","Encerra o trace de pacotes e silencia o console."],
       "x": [{"v":"","l":["diagnose debug flow trace stop","diagnose debug disable"]}]
      }
     ],
     "ic": "f-respond"
    },
    {
     "id": "flow-form",
     "t": ["Build the trace","Montar o trace"],
     "c": [
      {
       "id": "flow-builder",
       "lv": 2,
       "t": ["Trace one flow","Rastrear um fluxo"],
       "i": ["Uses CPU for every packet printed. Fill at least one filter.","Consome CPU a cada pacote impresso. Preencha pelo menos um filtro."],
       "d": [
        "Shows route, matched policy, NAT and drop reason for each packet.",
        "Mostra rota, política aplicada, NAT e motivo do descarte de cada pacote."
       ],
       "n": [
        "Empty filters are left out of the copy. The number after `trace start` is how many packets to trace.",
        "Filtros vazios ficam fora da cópia. O número após `trace start` é a quantidade de pacotes."
       ],
       "x": [
        {
         "v": "",
         "l": [
          "diagnose debug disable",
          "diagnose debug flow trace stop",
          "diagnose debug flow filter clear",
          "?diagnose debug flow filter vd-name <vdom>",
          "?diagnose debug flow filter proto <protocol>",
          "?diagnose debug flow filter saddr <src-ip>",
          "?diagnose debug flow filter daddr <dst-ip>",
          "?diagnose debug flow filter sport <src-port>",
          "?diagnose debug flow filter dport <dst-port>",
          "diagnose debug flow show function-name enable",
          "diagnose debug flow show iprope enable",
          "diagnose debug console timestamp enable",
          "diagnose debug flow trace start <count=9999>",
          "diagnose debug enable"
         ]
        }
       ]
      }
     ],
     "ic": "f-ip-address-management",
     "vd": [
      [
       "7.4.2",
       [
        "If `diagnose` answers `Unknown action 0`, the admin profile lacks `cli-diagnose`, off by default. Before: `system-diagnostics`.",
        "Se o `diagnose` responder `Unknown action 0`, falta o `cli-diagnose` no perfil do admin, desligado por padrão. Antes: `system-diagnostics`."
       ]
      ],
      [
       "New",
       [
        "`diagnose debug flow show console enable` is gone and no longer needed.",
        "O `diagnose debug flow show console enable` não existe mais e não faz falta."
       ]
      ]
     ]
    },
    {
     "id": "filter-reference",
     "t": ["Filter reference","Referência de filtros"],
     "c": [],
     "tb": {
      "h": [["Filter","What it filters","Example"],["Filtro","O que filtra","Exemplo"]],
      "r": [
       [
        ["`addr`","Source or destination IP, accepts a range","`filter addr 10.2.54.3 10.2.54.9`"],
        ["`addr`","IP de origem ou destino, aceita faixa","`filter addr 10.2.54.3 10.2.54.9`"]
       ],
       [["`saddr`","Source IP","`filter saddr 10.10.14.139`"],["`saddr`","IP de origem","`filter saddr 10.10.14.139`"]],
       [["`daddr`","Destination IP","`filter daddr 8.8.8.8`"],["`daddr`","IP de destino","`filter daddr 8.8.8.8`"]],
       [["`port`","Source or destination port","`filter port 5060`"],["`port`","Porta de origem ou destino","`filter port 5060`"]],
       [["`sport`","Source port","`filter sport 5060`"],["`sport`","Porta de origem","`filter sport 5060`"]],
       [["`dport`","Destination port","`filter dport 1521`"],["`dport`","Porta de destino","`filter dport 1521`"]],
       [["`proto`","Protocol: 1 ICMP, 6 TCP, 17 UDP","`filter proto 6`"],["`proto`","Protocolo: 1 ICMP, 6 TCP, 17 UDP","`filter proto 6`"]],
       [["`vd-name`","VDOM by name","`filter vd-name root`"],["`vd-name`","VDOM pelo nome","`filter vd-name root`"]],
       [["`vd`","VDOM by index","`filter vd 0`"],["`vd`","VDOM pelo índice","`filter vd 0`"]],
       [
        ["`negate`","Inverts a filter already set, so it takes no value","`filter negate saddr`"],
        ["`negate`","Inverte um filtro já definido, por isso não leva valor","`filter negate saddr`"]
       ],
       [["`clear`","Removes every filter","`filter clear`"],["`clear`","Remove todos os filtros","`filter clear`"]]
      ]
     },
     "p": [
      "Every filter goes after `diagnose debug flow`. A filter with no value removes only that one.",
      "Todo filtro vem depois de `diagnose debug flow`. Filtro sem valor remove só ele."
     ],
     "ic": "f-guide"
    }
   ],
   "ic": "f-tools"
  },
  {
   "id": "iprope-lookup",
   "t": ["Iprope lookup","Iprope lookup"],
   "d": ["Shows which policy the traffic would match, without sending a packet.","Mostra qual política o tráfego usaria, sem enviar pacote."],
   "s": [
    {
     "id": "iprope-form",
     "t": ["Check the traffic","Checar o tráfego"],
     "c": [
      {
       "id": "lookup-builder",
       "lv": 0,
       "i": ["Read only.","Só leitura."],
       "t": ["Iprope lookup","Iprope lookup"],
       "d": [
        "Shows which policy the traffic would match. ID 0 is the implicit deny.",
        "Mostra qual política o tráfego usaria. ID 0 é a negação implícita."
       ],
       "x": [{"v":"","l":["diagnose firewall iprope lookup <src-ip> <src-port> <dst-ip> <dst-port> <protocol> <interface>"]}]
      }
     ],
     "ic": "f-policy-creation"
    }
   ],
   "ic": "f-dart-board"
  },
  {
   "id": "packet-sniffer",
   "t": ["Packet sniffer","Captura de pacotes"],
   "d": ["See what really reaches and leaves each interface.","Veja o que realmente entra e sai em cada interface."],
   "s": [
    {
     "id": "sniffer-form",
     "t": ["Build the capture","Montar a captura"],
     "c": [
      {
       "id": "sniffer-builder",
       "lv": 1,
       "t": ["Packet capture","Captura de pacotes"],
       "i": ["Uses CPU while running. `Ctrl+C` stops it.","Usa CPU enquanto roda. `Ctrl+C` encerra."],
       "d": ["Shows the packets that match the filters you turn on.","Mostra os pacotes que batem com os filtros ativados."],
       "x": [{"v":"","l":["diagnose sniffer packet <interface=any> \"<filter>\" <level=4> <count=0> <time=l>"]}]
      }
     ],
     "ic": "f-application-control"
    },
    {
     "id": "sniffer-tips",
     "t": ["Nothing shows up?","Não aparece nada?"],
     "c": [],
     "tb": {
      "h": [["What happens","Why","What to do"],["O que acontece","Motivo","O que fazer"]],
      "r": [
       [
        [
         "Only the first packets show",
         "The session was offloaded to the NPU and skips the CPU",
         "For the test, `set auto-asic-offload disable` on the policy or `set npu-offload disable` on phase 1, then turn it back on"
        ],
        [
         "Só aparecem os primeiros pacotes",
         "A sessão foi para a NPU e não passa pela CPU",
         "No teste, use `set auto-asic-offload disable` na política ou `set npu-offload disable` na fase 1 e depois reative"
        ]
       ],
       [
        ["Source filter stops matching at the exit","Source NAT changed the IP","Filter by destination or port"],
        ["O filtro de origem não bate na saída","O NAT de origem trocou o IP","Filtre por destino ou porta"]
       ],
       [
        ["Only ESP shows on the WAN","IPsec traffic is encrypted there","Capture on the tunnel interface"],
        ["Só aparece ESP na WAN","O tráfego IPsec está cifrado ali","Capture na interface do túnel"]
       ],
       [
        ["Packet arrives but does not leave","The sniffer sees it before the policy decides","Use debug flow to see the reason"],
        ["O pacote chega mas não sai","O sniffer vê antes da decisão da política","Use o debug flow para ver o motivo"]
       ],
       [
        ["Nothing arrives at all","It may be dropped earlier by a DoS policy or the NPU","Check DoS policy logs"],
        ["Não chega nada","Pode ter sido descartado antes por política de DoS ou pela NPU","Confira os logs da política de DoS"]
       ]
      ]
     },
     "ic": "f-broken-troubleshooting"
    }
   ],
   "ic": "f-security-monitoring"
  },
  {
   "id": "sessions",
   "t": ["Sessions","Sessões"],
   "d": ["List, count and clear the session table.","Liste, conte e limpe a tabela de sessões."],
   "s": [
    {
     "id": "list-and-stats",
     "t": ["List and stats","Listar e contar"],
     "c": [
      {
       "id": "list-filtered-sessions",
       "lv": 0,
       "t": ["List sessions of one flow","Listar sessões de um fluxo"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows policy, NAT, interfaces and state of matching sessions.","Mostra política, NAT, interfaces e estado das sessões filtradas."],
       "n": ["Empty filters are left out of the copy.","Filtros vazios ficam fora da cópia."],
       "x": [
        {
         "v": "",
         "l": [
          "diagnose sys session filter clear",
          "?diagnose sys session filter src <src-ip>",
          "?diagnose sys session filter dst <dst-ip>",
          "?diagnose sys session filter sport <src-port>",
          "?diagnose sys session filter dport <dst-port>",
          "diagnose sys session list"
         ]
        }
       ],
       "E": [
        "diagnose sys session filter clear",
        "diagnose sys session filter src 10.10.14.139",
        "diagnose sys session filter dport 443",
        "diagnose sys session list"
       ]
      },
      {
       "id": "list-active-sessions",
       "lv": 1,
       "t": ["List all sessions","Listar todas as sessões"],
       "i": ["Very long output on a busy unit. Filter first.","Saída muito longa em equipamento carregado. Filtre antes."],
       "d": ["Prints the table using the current filter, or all of it.","Imprime a tabela com o filtro atual, ou inteira."],
       "x": [{"v":"","l":["diagnose sys session list"]}],
       "e": [
        "`diagnose sys session list | grep -c \"session info\"` counts them.",
        "`diagnose sys session list | grep -c \"session info\"` conta as sessões."
       ]
      },
      {
       "id": "session-statistics",
       "lv": 0,
       "t": ["Session statistics","Estatísticas de sessão"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": [
        "Shows totals, clashes and drops. Rising clashes point to NAT port exhaustion.",
        "Mostra totais, clashes e descartes. Clash subindo indica falta de portas de NAT."
       ],
       "x": [{"v":"","l":["diagnose sys session stat"]}],
       "e": ["`diagnose sys session stat | grep -i clash`","`diagnose sys session stat | grep -i clash`"]
      }
     ],
     "ic": "f-connections-per-sec"
    },
    {
     "id": "filter-and-clear",
     "t": ["Filter and clear","Filtrar e limpar"],
     "c": [
      {
       "id": "delete-one-session-by-id",
       "lv": 3,
       "t": ["Delete one session","Apagar uma sessão"],
       "i": ["Cuts that connection. The app has to reconnect.","Derruba essa conexão. A aplicação precisa reconectar."],
       "d": ["Removes a single session by its ID.","Remove uma única sessão pelo ID."],
       "x": [{"v":"","l":["diagnose sys session delete <session-id>"]}],
       "e": ["`diagnose sys session delete 0001a2b3`","`diagnose sys session delete 0001a2b3`"]
      },
      {
       "id": "filter-by-source-ip-then-clear",
       "lv": 3,
       "t": ["Clear sessions by source","Limpar sessões por origem"],
       "i": [
        "Cuts every connection of those sources. If the filter line fails, `clear` drops all sessions.",
        "Derruba todas as conexões dessas origens. Se a linha do filtro falhar, o `clear` derruba tudo."
       ],
       "d": ["Clears only sessions coming from the IP range.","Limpa só as sessões que saem da faixa de IP."],
       "x": [
        {
         "v": "",
         "l": [
          "diagnose sys session filter clear",
          "diagnose sys session filter src <first-ip> <last-ip>",
          "diagnose sys session filter",
          "diagnose sys session clear"
         ]
        }
       ],
       "e": ["`diagnose sys session filter src 10.3.79.165 10.3.79.185`","`diagnose sys session filter src 10.3.79.165 10.3.79.185`"]
      },
      {
       "id": "filter-by-destination-ip-then-clear",
       "lv": 3,
       "t": ["Clear sessions by destination","Limpar sessões por destino"],
       "i": [
        "Cuts every connection to those destinations. If the filter line fails, `clear` drops all sessions.",
        "Derruba todas as conexões para esses destinos. Se a linha do filtro falhar, o `clear` derruba tudo."
       ],
       "d": ["Clears only sessions going to the IP range.","Limpa só as sessões que vão para a faixa de IP."],
       "x": [
        {
         "v": "",
         "l": [
          "diagnose sys session filter clear",
          "diagnose sys session filter dst <first-ip> <last-ip>",
          "diagnose sys session filter",
          "diagnose sys session clear"
         ]
        }
       ],
       "e": ["`diagnose sys session filter dst 10.3.79.165 10.3.79.185`","`diagnose sys session filter dst 10.3.79.165 10.3.79.185`"]
      },
      {
       "id": "clear-all-sessions",
       "lv": 4,
       "t": ["Clear all sessions","Limpar todas as sessões"],
       "i": ["Without a filter, drops every connection through the firewall.","Sem filtro, derruba todas as conexões do firewall."],
       "d": ["Clears what matches the current filter. With no filter, clears everything.","Limpa o que bate com o filtro atual. Sem filtro, limpa tudo."],
       "x": [{"v":"","l":["diagnose sys session clear"]}],
       "e": ["Check the active filter first with `diagnose sys session filter`.","Confira antes o filtro ativo com `diagnose sys session filter`."]
      }
     ],
     "ic": "f-consolidation"
    }
   ],
   "ic": "f-elephant-flow"
  },
  {
   "id": "ping-traceroute",
   "t": ["Ping, traceroute, telnet","Ping, traceroute, telnet"],
   "d": ["Test reachability from the firewall itself.","Teste conectividade a partir do próprio firewall."],
   "s": [
    {
     "id": "ping",
     "t": ["Build the ping","Montar o ping"],
     "c": [
      {
       "id": "ping-with-options",
       "lv": 0,
       "t": ["Ping","Ping"],
       "i": ["None. The options stay set until reset or logout.","Nenhum. As opções ficam gravadas até o reset ou logout."],
       "d": [
        "Tests reachability from the FortiGate, with the options you choose.",
        "Testa a conectividade a partir do FortiGate, com as opções que você escolher."
       ],
       "x": [
        {
         "v": "",
         "l": [
          "execute ping-options reset",
          "?execute ping-options source <source-ip>",
          "?execute ping-options interface <interface>",
          "?execute ping-options repeat-count <count>",
          "?execute ping-options interval <seconds>",
          "?execute ping-options timeout <timeout>",
          "?execute ping-options data-size <bytes>",
          "?execute ping-options df-bit <df-yes-no>",
          "?execute ping-options ttl <ttl>",
          "?execute ping-options tos <tos>",
          "?execute ping-options pattern <hex>",
          "?execute ping-options adaptive-ping <enable-or-disable>",
          "?execute ping-options validate-reply <validate-yes-no>",
          "?execute ping-options use-sdwan <sdwan-yes-no>",
          "?execute ping-options vrf <vrf>",
          "execute ping <ip-or-fqdn>"
         ]
        }
       ],
       "e": [
        "100 pings of 1,400 bytes: `execute ping-options repeat-count 100` and `execute ping-options data-size 1400`",
        "100 pings de 1.400 bytes: `execute ping-options repeat-count 100` e `execute ping-options data-size 1400`"
       ],
       "n": [
        "The block starts with a reset, so nothing left from an earlier test gets in the way.",
        "O bloco começa com um reset, para nada de um teste anterior atrapalhar."
       ]
      }
     ],
     "ic": "f-fortimonitor"
    },
    {
     "id": "ping-options",
     "t": ["Common tests","Testes comuns"],
     "ic": "f-management-tuning",
     "c": [
      {
       "id": "find-the-path-mtu",
       "lv": 0,
       "t": ["Find the path MTU","Descobrir a MTU do caminho"],
       "i": ["None. The options stay set until reset or logout.","Nenhum. As opções ficam gravadas até o reset ou logout."],
       "d": ["Sends full-size packets that no router may fragment.","Envia pacotes cheios que nenhum roteador pode fragmentar."],
       "x": [
        {
         "v": "",
         "l": ["execute ping-options reset","execute ping-options df-bit yes","execute ping-options data-size <bytes=1472>","execute ping <ip-or-fqdn>"]
        }
       ],
       "e": [
        "1472 bytes of data + 28 of header = MTU 1500. If it fails, try `execute ping-options data-size 1400`.",
        "1472 bytes de dados + 28 de cabeçalho = MTU 1500. Se falhar, tente `execute ping-options data-size 1400`."
       ]
      },
      {
       "id": "ping-following-sd-wan",
       "lv": 0,
       "t": ["Ping through the SD-WAN rules","Ping pelas regras de SD-WAN"],
       "i": ["None. The options stay set until reset or logout.","Nenhum. As opções ficam gravadas até o reset ou logout."],
       "d": ["Lets the SD-WAN rules choose the way out of the ping.","Deixa as regras de SD-WAN escolherem a saída do ping."],
       "x": [
        {
         "v": "",
         "l": ["execute ping-options reset","execute ping-options use-sdwan yes","?execute ping-options source <source-ip>","execute ping <ip-or-fqdn>"]
        }
       ],
       "e": [
        "Set the source when the rule depends on it: `execute ping-options source 10.10.100.232`",
        "Defina a origem quando a regra depender dela: `execute ping-options source 10.10.100.232`"
       ]
      },
      {
       "id": "view-ping-options",
       "lv": 0,
       "t": ["Show the options in use","Ver as opções em uso"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows every ping option as it is now.","Mostra todas as opções de ping como estão agora."],
       "x": [{"v":"","l":["execute ping-options view-settings"]}],
       "e": [
        "If a value looks odd, clean it with `execute ping-options reset`.",
        "Se algum valor parecer estranho, limpe com `execute ping-options reset`."
       ]
      },
      {
       "id": "back-to-defaults",
       "lv": 0,
       "t": ["Reset ping options","Restaurar opções do ping"],
       "i": ["None.","Nenhum."],
       "d": ["Returns source, size and count to default.","Volta origem, tamanho e quantidade ao padrão."],
       "x": [{"v":"","l":["execute ping-options reset"]}],
       "e": ["Confirm with `execute ping-options view-settings`.","Confirme com `execute ping-options view-settings`."]
      }
     ]
    },
    {
     "id": "ping-options-reference",
     "t": ["Option reference","Referência de opções"],
     "ic": "f-guide",
     "c": [],
     "tb": {
      "h": [["Option","Values","Use it to"],["Opção","Valores","Para que serve"]],
      "r": [
       [
        ["`source`","`Auto` or an interface IP","Test from the same IP the LAN uses"],
        ["`source`","`Auto` ou o IP de uma interface","Testar com o mesmo IP que a LAN usa"]
       ],
       [["`interface`","`Auto` or an interface","Force the way out"],["`interface`","`Auto` ou uma interface","Forçar a saída"]],
       [
        ["`repeat-count`","1 to 2147483647","Run a longer test to catch loss"],
        ["`repeat-count`","1 a 2147483647","Rodar um teste mais longo para flagrar perda"]
       ],
       [["`interval`","1 to 2147483647 s","Time between two pings"],["`interval`","1 a 2147483647 s","Tempo entre dois pings"]],
       [["`timeout`","0 to 2147483647 s","How long to wait for the answer"],["`timeout`","0 a 2147483647 s","Quanto esperar pela resposta"]],
       [["`data-size`","0 to 65507 bytes","Test large packets"],["`data-size`","0 a 65507 bytes","Testar pacotes grandes"]],
       [["`df-bit`","`yes` or `no`","Forbid fragmentation, to find the MTU"],["`df-bit`","`yes` ou `no`","Proibir fragmentação, para achar a MTU"]],
       [["`ttl`","1 to 255","Limit how many hops the ping crosses"],["`ttl`","1 a 255","Limitar quantos saltos o ping atravessa"]],
       [
        ["`tos`","`default`, `lowcost`, `lowdelay`, `reliability`, `throughput`","Test how QoS treats the packet"],
        ["`tos`","`default`, `lowcost`, `lowdelay`, `reliability`, `throughput`","Testar como o QoS trata o pacote"]
       ],
       [
        ["`pattern`","Hex, such as `00ffaabb`","Choose the content of the packet"],
        ["`pattern`","Hexadecimal, como `00ffaabb`","Escolher o conteúdo do pacote"]
       ],
       [
        ["`validate-reply`","`yes` or `no`","Check that the answer came back intact"],
        ["`validate-reply`","`yes` ou `no`","Conferir se a resposta voltou intacta"]
       ],
       [
        ["`adaptive-ping`","`enable` or `disable`","Send the next ping as soon as the answer arrives"],
        ["`adaptive-ping`","`enable` ou `disable`","Enviar o próximo ping assim que a resposta chega"]
       ],
       [
        ["`use-sdwan`","`yes` or `no`","Let the SD-WAN rules pick the interface"],
        ["`use-sdwan`","`yes` ou `no`","Deixar as regras de SD-WAN escolherem a interface"]
       ],
       [
        ["`vrf`","0 to 511","Test inside a VRF. Missing in the 7.2 and 7.4 docs"],
        ["`vrf`","0 a 511","Testar dentro de uma VRF. Não consta na documentação da 7.2 e 7.4"]
       ]
      ]
     }
    },
    {
     "id": "traceroute",
     "t": ["Build the traceroute","Montar o traceroute"],
     "c": [
      {
       "id": "traceroute-2",
       "lv": 0,
       "t": ["Traceroute","Traceroute"],
       "i": ["None.","Nenhum."],
       "d": ["Shows each hop from the firewall to the target.","Mostra cada salto do firewall até o destino."],
       "x": [
        {
         "v": "",
         "l": [
          "execute traceroute-options reset",
          "?execute traceroute-options source <source-ip>",
          "?execute traceroute-options device <interface>",
          "?execute traceroute-options queries <count>",
          "?execute traceroute-options use-sdwan <sdwan-yes-no>",
          "execute traceroute <ip-or-fqdn>"
         ]
        }
       ],
       "e": ["`execute traceroute 8.8.8.8`","`execute traceroute 8.8.8.8`"]
      }
     ],
     "ic": "f-steering-policies"
    },
    {
     "id": "tcp-port-test",
     "t": ["TCP port test","Teste de porta TCP"],
     "c": [
      {
       "id": "telnet-to-test-a-tcp-port",
       "lv": 0,
       "t": ["Test a TCP port","Testar uma porta TCP"],
       "i": ["None.","Nenhum."],
       "d": ["Opens a connection to see if the port answers.","Abre uma conexão para ver se a porta responde."],
       "x": [{"v":"","l":["execute telnet <ip> <port>"]}],
       "e": ["`execute telnet 10.10.100.232 22`","`execute telnet 10.10.100.232 22`"]
      }
     ],
     "ic": "f-low-latency"
    }
   ],
   "ic": "f-underlay-monitoring-performance"
  }
 ],
 "ic": "f-troubleshooting"
});
