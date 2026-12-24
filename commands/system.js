/* System menu: System and status, Interfaces and hardware, Sudo (cross-VDOM), HA (high availability), Firmware upgrade */
(window.GUIDE=window.GUIDE||[]).push({
 "id": "system",
 "t": ["System","Sistema"],
 "c": [
  {
   "id": "system-status",
   "t": ["System and status","Sistema e status"],
   "d": ["Version, CPU, memory, crash logs and processes.","Versão, CPU, memória, crash logs e processos."],
   "s": [
    {
     "id": "device-info",
     "t": ["Device info","Dados do equipamento"],
     "c": [
      {
       "id": "general-status",
       "lv": 0,
       "t": ["General status","Status geral"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows firmware, serial number, VDOM mode and HA mode.","Mostra firmware, número de série, modo VDOM e modo HA."],
       "x": [{"v":"","l":["get system status"]}],
       "e": ["`get system status | grep -i version`","`get system status | grep -i version`"]
      },
      {
       "id": "performance-status",
       "lv": 0,
       "t": ["Performance status","Desempenho"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows CPU, memory, session count and uptime.","Mostra CPU, memória, total de sessões e uptime."],
       "x": [{"v":"","l":["get system performance status"]}],
       "e": ["`get system performance status | grep -i uptime`","`get system performance status | grep -i uptime`"]
      },
      {
       "id": "hardware-status",
       "lv": 0,
       "t": ["Hardware","Hardware"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows model, CPU, RAM and disk.","Mostra modelo, CPU, RAM e disco."],
       "x": [{"v":"","l":["get hardware status"]}],
       "e": ["`get hardware status | grep -i model`","`get hardware status | grep -i model`"]
      },
      {
       "id": "system-info-subtree",
       "lv": 0,
       "t": ["Runtime info","Informações em tempo real"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows logged-in admins and similar live data.","Mostra administradores logados e dados semelhantes."],
       "x": [{"v":"","l":["get system info <subcommand>"]}],
       "e": ["`get system info admin status`","`get system info admin status`"]
      },
      {
       "id": "global-settings",
       "lv": 0,
       "t": ["Global settings","Configurações globais"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows hostname, admin ports and timeouts.","Mostra hostname, portas de administração e timeouts."],
       "x": [{"v":"","l":["get system global"]}],
       "e": ["`get system global | grep -i admin`","`get system global | grep -i admin`"]
      },
      {
       "id": "tac-report",
       "lv": 1,
       "t": ["TAC report","Relatório para o TAC"],
       "i": ["Read only, but long. Raises CPU for a few minutes.","Só leitura, porém longo. Sobe a CPU por alguns minutos."],
       "d": ["Collects everything Fortinet Support asks for in a ticket.","Coleta tudo o que o suporte Fortinet pede no chamado."],
       "x": [{"v":"","l":["execute tac report"]}],
       "e": ["Turn on session logging in your terminal before running it.","Ative o log de sessão no terminal antes de rodar."]
      }
     ],
     "ic": "f-appliance"
    },
    {
     "id": "gui-settings",
     "t": ["GUI settings","Configurações da GUI"],
     "c": [
      {
       "id": "show-security-profile-groups-in-the-gui",
       "lv": 1,
       "t": ["Show profile groups in the GUI","Exibir grupos de perfis na GUI"],
       "i": ["Changes only the GUI. Traffic is untouched.","Muda só a GUI. O tráfego não é afetado."],
       "d": ["Shows the security profile group option in the policy editor.","Exibe a opção de grupo de perfis no editor de políticas."],
       "x": [{"v":"","l":["config system settings","    set gui-security-profile-group enable","end"]}],
       "e": ["To hide it again, use `set gui-security-profile-group disable`.","Para ocultar, use `set gui-security-profile-group disable`."]
      },
      {
       "id": "rename-a-certificate",
       "lv": 2,
       "t": ["Rename a certificate","Renomear um certificado"],
       "i": ["Services that point to the old name may stop working.","Serviços que apontam para o nome antigo podem parar."],
       "d": [
        "Changes the name of a certificate. The first command lists what uses it. If anything shows up, note it before renaming and check it after.",
        "Muda o nome de um certificado. O primeiro comando lista o que usa ele. Se aparecer algo, anote antes de renomear e confira depois."
       ],
       "x": [
        {
         "v": "No VDOMs",
         "l": ["diagnose vpn certificate list-usage <old-name>","config vpn certificate <type>","rename <old-name> to <new-name>","show","end"]
        },
        {"v":"Global","l":["config global","config certificate <type>","rename <old-name> to <new-name>","show","end"]}
       ],
       "e": [
        "`config vpn certificate ca`, then `rename CA_Cert_1 to FSRAO_CA_CERT`",
        "`config vpn certificate ca`, depois `rename CA_Cert_1 to FSRAO_CA_CERT`"
       ],
       "n": [
        "`<type>` is `local`, `ca`, `remote`, `crl` or `ocsp-server`. With VDOMs, use the first version inside the VDOM and `Global` for the shared certificates.",
        "`<type>` é `local`, `ca`, `remote`, `crl` ou `ocsp-server`. Com VDOMs, use a primeira versão dentro da VDOM e `Global` para os certificados compartilhados."
       ]
      }
     ],
     "ic": "f-single-pane"
    },
    {
     "id": "crash-and-error-logs",
     "t": ["Crash and error logs","Logs de crash e erro"],
     "c": [
      {
       "id": "read-the-crash-log",
       "lv": 0,
       "t": ["Read the crash log","Ler o crash log"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows daemons that crashed or restarted, with time.","Mostra processos que travaram ou reiniciaram, com horário."],
       "x": [{"v":"","l":["diagnose debug crashlog read"]}],
       "e": ["`diagnose debug crashlog read | grep -i application`","`diagnose debug crashlog read | grep -i application`"]
      },
      {
       "id": "read-the-config-error-log",
       "lv": 0,
       "t": ["Read config errors","Ler erros de configuração"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows lines rejected at boot. Check it after every upgrade.","Mostra linhas rejeitadas no boot. Confira após todo upgrade."],
       "x": [{"v":"","l":["diagnose debug config-error-log read"]}],
       "e": ["`diagnose debug config-error-log read | grep -i \"parse error\"`","`diagnose debug config-error-log read | grep -i \"parse error\"`"]
      }
     ],
     "ic": "f-root-cause-tracing"
    },
    {
     "id": "cpu-and-memory",
     "t": ["CPU and memory","CPU e memória"],
     "c": [
      {
       "id": "cpu-and-memory-summary",
       "lv": 0,
       "t": ["CPU and memory summary","Resumo de CPU e memória"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["One screen with the busiest processes.","Uma tela com os processos mais pesados."],
       "x": [{"v":"","l":["diagnose sys top-summary"]}],
       "e": ["`diagnose sys top-summary | grep -i wad`","`diagnose sys top-summary | grep -i wad`"]
      },
      {
       "id": "cpu-and-memory-per-process",
       "lv": 0,
       "t": ["Live process table","Processos ao vivo"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": [
        "Lists the running processes and refreshes on its own. Without values: every 5 seconds, 20 lines, until you quit.",
        "Lista os processos em execução e atualiza sozinho. Sem valores: a cada 5 segundos, 20 linhas, até você sair."
       ],
       "n": [
        "Keys while it runs: `p` sorts by CPU, `m` by memory, `n` by PID, `q` quits.",
        "Teclas enquanto roda: `p` ordena por CPU, `m` por memória, `n` por PID, `q` sai."
       ],
       "x": [{"v":"","l":["diagnose sys top <seconds=5> <lines=20> [<iterations>]"]}],
       "e": [
        "Up to 200 processes, every 10 s, 3 refreshes: `diagnose sys top 10 200 3`",
        "Até 200 processos, a cada 10 s, 3 atualizações: `diagnose sys top 10 200 3`"
       ]
      },
      {
       "id": "total-memory",
       "lv": 0,
       "t": ["Total memory","Memória total"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows used, free and cached memory.","Mostra memória usada, livre e em cache."],
       "x": [{"v":"","l":["get hardware memory"]}],
       "e": ["`get hardware memory | grep -i MemFree`","`get hardware memory | grep -i MemFree`"]
      },
      {
       "id": "top-memory-consumers",
       "lv": 0,
       "t": ["Top memory users","Maiores consumidores de memória"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Lists the processes using the most memory.","Lista os processos que mais usam memória."],
       "x": [{"v":"","l":["diagnose sys top-mem <count>"]}],
       "e": ["`diagnose sys top-mem 10`","`diagnose sys top-mem 10`"]
      },
      {
       "id": "memory-per-process-detailed",
       "lv": 1,
       "t": ["Memory per process, detailed","Memória por processo, em detalhe"],
       "i": ["Long output. No effect on traffic.","Saída longa. Sem efeito no tráfego."],
       "d": ["Breaks down the memory of every process.","Detalha a memória de cada processo."],
       "x": [{"v":"","l":["diagnose sys top-mem detail"]}],
       "e": ["`diagnose sys top-mem detail | grep -i ipsengine`","`diagnose sys top-mem detail | grep -i ipsengine`"]
      },
      {
       "id": "conserve-mode-state-and-thresholds",
       "lv": 0,
       "t": ["Conserve mode","Conserve mode"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows whether conserve mode is on and what triggers it.","Mostra se o conserve mode está ativo e quais limites o disparam."],
       "x": [{"v":"","l":["diagnose hardware sysinfo conserve"]}],
       "e": ["`diagnose hardware sysinfo conserve | grep -i \"conserve mode\"`","`diagnose hardware sysinfo conserve | grep -i \"conserve mode\"`"]
      },
      {
       "id": "interrupts-per-cpu",
       "lv": 0,
       "t": ["Interrupts per CPU","Interrupções por CPU"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows if one NIC is overloading a single core.","Mostra se uma interface está sobrecarregando um único núcleo."],
       "x": [{"v":"","l":["diagnose hardware sysinfo interrupts"]}],
       "e": ["`diagnose hardware sysinfo interrupts | grep -i port1`","`diagnose hardware sysinfo interrupts | grep -i port1`"]
      }
     ],
     "ic": "f-cpu"
    },
    {
     "id": "read-the-process-table",
     "t": ["Read the process table","Ler a tabela de processos"],
     "ic": "f-infographs",
     "c": [],
     "p": ["Columns of `diagnose sys top`, from left to right.","Colunas do `diagnose sys top`, da esquerda para a direita."],
     "tb": {
      "h": [["Column","What it shows","Example"],["Coluna","O que mostra","Exemplo"]],
      "r": [
       [["1","Process name","`ipsengine`"],["1","Nome do processo","`ipsengine`"]],
       [["2","Process ID (PID), used to restart it","`1834`"],["2","ID do processo (PID), usado para reiniciar","`1834`"]],
       [
        ["3","State: `S` sleeping, `R` running, `Z` zombie (crashed), `D` waiting for disk","`S`"],
        ["3","Estado: `S` ocioso, `R` em execução, `Z` zumbi (travou), `D` esperando o disco","`S`"]
       ],
       [["4","CPU use, in %","`12.4`"],["4","Uso de CPU, em %","`12.4`"]],
       [["5","Memory use, in %","`3.1`"],["5","Uso de memória, em %","`3.1`"]]
      ]
     }
    },
    {
     "id": "restarting-processes",
     "t": ["Restarting processes","Reiniciar processos"],
     "c": [
      {
       "id": "find-a-process-id",
       "lv": 0,
       "t": ["Find a process ID","Achar o ID de um processo"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Returns the PID of a daemon.","Retorna o PID de um processo."],
       "x": [{"v":"","l":["diagnose sys process pidof <process>"]}],
       "e": ["`diagnose sys process pidof fnbamd`","`diagnose sys process pidof fnbamd`"]
      },
      {
       "id": "restart-a-process-by-pid",
       "lv": 4,
       "t": ["Restart a process","Reiniciar um processo"],
       "i": [
        "The service behind it stops for a moment: login, IPS, web filter or VPN.",
        "O serviço por trás dele para por instantes: login, IPS, web filter ou VPN."
       ],
       "d": ["Kills the PID with signal 11. The watchdog starts it again.","Mata o PID com sinal 11. O watchdog sobe de novo."],
       "x": [{"v":"","l":["diagnose sys kill 11 <pid>"]}],
       "e": ["`diagnose sys kill 11 1834`","`diagnose sys kill 11 1834`"]
      },
      {
       "id": "restart-a-daemon-through-its-test-menu",
       "lv": 4,
       "t": ["Restart a daemon cleanly","Reiniciar um daemon de forma limpa"],
       "i": ["The service stops while it reloads.","O serviço para enquanto recarrega."],
       "d": ["Option `99` restarts the daemon.","A opção `99` reinicia o daemon."],
       "x": [{"v":"","l":["diagnose test application <daemon> 99"]}],
       "e": ["`diagnose test application dnsproxy 99` restarts the DNS proxy.","`diagnose test application dnsproxy 99` reinicia o DNS proxy."]
      },
      {
       "id": "restart-wad",
       "lv": 4,
       "t": ["Restart WAD (proxy)","Reiniciar o WAD (proxy)"],
       "i": ["Cuts sessions in proxy mode, explicit proxy and ZTNA.","Derruba sessões em modo proxy, proxy explícito e ZTNA."],
       "d": [
        "Restarts every WAD process and frees its memory. Common in conserve mode.",
        "Reinicia todos os processos WAD e libera memória. Comum em conserve mode."
       ],
       "x": [{"v":"","l":["diagnose test application wad 99"]}]
      },
      {
       "id": "reboot-the-unit",
       "lv": 4,
       "t": ["Reboot the unit","Reiniciar o equipamento"],
       "i": ["Everything goes offline until it boots. Last resort.","Tudo fica fora até ele subir. Último recurso."],
       "d": ["Restarts the whole firewall.","Reinicia o firewall inteiro."],
       "x": [{"v":"","l":["execute reboot"]}],
       "e": ["Answer `y` to confirm.","Responda `y` para confirmar."]
      }
     ],
     "ic": "f-real-time-insights"
    }
   ],
   "ic": "f-monitoring"
  },
  {
   "id": "interfaces-hardware",
   "t": ["Interfaces and hardware","Interfaces e hardware"],
   "d": ["Link state, IPs, errors and throughput.","Estado do link, IPs, erros e throughput."],
   "s": [
    {
     "id": "interface-status",
     "t": ["Interface status","Status das interfaces"],
     "c": [
      {
       "id": "all-interfaces",
       "lv": 0,
       "t": ["All interfaces","Todas as interfaces"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows IP, status and mode of each interface.","Mostra IP, status e modo de cada interface."],
       "x": [{"v":"","l":["get system interface"]}],
       "e": ["`get system interface | grep -i port3`","`get system interface | grep -i port3`"]
      },
      {
       "id": "interfaces-with-mtu-index-and-counters",
       "lv": 0,
       "t": ["MTU, index and counters","MTU, índice e contadores"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows the kernel view of an interface, with RX and TX.","Mostra a visão do kernel da interface, com RX e TX."],
       "x": [{"v":"","l":["diagnose netlink interface list <interface>"]}],
       "e": ["`diagnose netlink interface list port3`","`diagnose netlink interface list port3`"]
      },
      {
       "id": "all-ips-owned-by-the-firewall",
       "lv": 0,
       "t": ["All firewall IPs","Todos os IPs do firewall"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Lists every interface IP, secondaries included.","Lista todos os IPs das interfaces, inclusive secundários."],
       "x": [{"v":"","l":["diagnose ip address list"]}],
       "e": ["`diagnose ip address list | grep 10.10.100.`","`diagnose ip address list | grep 10.10.100.`"]
      },
      {
       "id": "interface-from-the-linux-side",
       "lv": 0,
       "t": ["Interface, ifconfig style","Interface no formato ifconfig"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows MAC, MTU, errors and drops of one interface.","Mostra MAC, MTU, erros e descartes de uma interface."],
       "x": [{"v":"","l":["fnsysctl ifconfig <interface>"]}],
       "e": ["`fnsysctl ifconfig port3`","`fnsysctl ifconfig port3`"]
      },
      {
       "id": "zones-and-their-members",
       "lv": 0,
       "t": ["Zones and members","Zonas e membros"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Finds text in the zone configuration.","Procura um texto na configuração de zonas."],
       "x": [{"v":"","l":["show system zone | grep <text>"]}],
       "e": ["`show system zone | grep VLAN`","`show system zone | grep VLAN`"]
      },
      {
       "id": "zone-of-a-vlan",
       "lv": 0,
       "t": ["Zone of a VLAN","Zona de uma VLAN"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows the zone that holds the VLAN, with all its interfaces.","Mostra a zona que contém a VLAN, com todas as interfaces dela."],
       "x": [{"v":"","l":["show sys zone | grep -if '<vlan>'"]}],
       "e": ["`show sys zone | grep -if 'VLAN_100'`","`show sys zone | grep -if 'VLAN_100'`"],
       "n": [
        "No result means the VLAN is in no zone, or its name is written another way.",
        "Sem resultado, a VLAN não está em nenhuma zona ou o nome está escrito de outro jeito."
       ]
      }
     ],
     "ic": "f-wan"
    },
    {
     "id": "nic-and-throughput",
     "t": ["NIC and throughput","Placa e throughput"],
     "c": [
      {
       "id": "nic-details",
       "lv": 0,
       "t": ["NIC details","Detalhes da porta"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows speed, duplex, link and physical errors.","Mostra velocidade, duplex, link e erros físicos."],
       "x": [{"v":"","l":["diagnose hardware deviceinfo nic <port>"]}],
       "e": ["`diagnose hardware deviceinfo nic lan1`","`diagnose hardware deviceinfo nic lan1`"]
      },
      {
       "id": "interface-throughput-test",
       "lv": 3,
       "t": ["Throughput test","Teste de throughput"],
       "i": ["Fills the link during the test and slows users down.","Enche o link durante o teste e deixa os usuários lentos."],
       "d": ["Runs iperf from the firewall to an iperf server.","Roda iperf do firewall até um servidor iperf."],
       "x": [{"v":"","l":["diagnose traffictest run -c <iperf-server>"]}],
       "e": ["`diagnose traffictest run -c 10.10.100.50`","`diagnose traffictest run -c 10.10.100.50`"]
      }
     ],
     "ic": "f-asic"
    },
    {
     "id": "lacp",
     "t": ["Aggregate (LACP)","Agregado (LACP)"],
     "c": [
      {
       "id": "lacp-list",
       "lv": 0,
       "t": ["List aggregates","Listar agregados"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows each aggregate with status, algorithm and LACP mode.","Mostra cada agregado com status, algoritmo e modo LACP."],
       "x": [{"v":"","l":["diagnose netlink aggregate list"]}]
      },
      {
       "id": "lacp-detail",
       "lv": 0,
       "t": ["Aggregate details","Detalhes do agregado"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows member ports and the LACP state of both sides.","Mostra as portas membro e o estado LACP dos dois lados."],
       "x": [{"v":"","l":["diagnose netlink aggregate name <aggregate>"]}],
       "e": ["`diagnose netlink aggregate name LAG_CORE`","`diagnose netlink aggregate name LAG_CORE`"]
      }
     ],
     "ic": "f-bottlenecking"
    }
   ],
   "ic": "f-cpu-chip"
  },
  {
   "id": "sudo",
   "t": ["Sudo (cross-VDOM)","Sudo (entre VDOMs)"],
   "d": ["Run a command in another VDOM without leaving yours.","Rode um comando em outra VDOM sem sair da sua."],
   "s": [
    {
     "id": "run-in-vdom",
     "t": ["Run in a VDOM","Rodar em uma VDOM"],
     "c": [
      {
       "id": "run-a-command-in-another-vdom",
       "lv": 0,
       "t": ["Run in another VDOM","Rodar em outra VDOM"],
       "i": ["`sudo` changes nothing. The impact is that of the command you run.","O `sudo` não altera nada. O impacto é o do comando executado."],
       "d": ["Runs the command in the chosen VDOM and comes back.","Executa o comando na VDOM escolhida e volta."],
       "x": [{"v":"","l":["sudo <vdom> <command>"]}],
       "e": ["`sudo BRANCHES get router info routing-table details 10.0.0.1`","`sudo BRANCHES get router info routing-table details 10.0.0.1`"]
      }
     ],
     "ic": "f-vdom"
    }
   ],
   "ic": "f-keycard"
  },
  {
   "id": "ha",
   "t": ["HA (high availability)","HA (alta disponibilidade)"],
   "d": ["Cluster state, sync and failover.","Estado do cluster, sincronismo e failover."],
   "s": [
    {
     "id": "status",
     "t": ["Status","Status"],
     "c": [
      {
       "id": "ha-status",
       "lv": 0,
       "t": ["HA status","Status do HA"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows members, roles, priorities and sync state.","Mostra membros, papéis, prioridades e sincronismo."],
       "x": [{"v":"","l":["get system ha status"]}],
       "e": ["`get system ha status | grep -i primary`","`get system ha status | grep -i primary`"]
      },
      {
       "id": "ha-state-per-virtual-cluster",
       "lv": 0,
       "t": ["State per virtual cluster","Estado por cluster virtual"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows who is primary in each virtual cluster.","Mostra quem é o primário em cada cluster virtual."],
       "x": [{"v":"","l":["diagnose sys ha dump-by vcluster"]}],
       "e": ["`diagnose sys ha dump-by vcluster | grep -i state`","`diagnose sys ha dump-by vcluster | grep -i state`"]
      },
      {
       "id": "jump-to-another-cluster-member",
       "lv": 0,
       "t": ["Open the other member's CLI","Abrir a CLI do outro membro"],
       "i": ["None. From there, commands act on that member.","Nenhum. A partir daí, os comandos valem para aquele membro."],
       "d": ["Logs in to another cluster member.","Faz login em outro membro do cluster."],
       "x": [{"v":"","l":["execute ha manage <member-id> <user>"]}],
       "e": ["`execute ha manage 0 admin`","`execute ha manage 0 admin`"]
      }
     ],
     "ic": "f-infographs"
    },
    {
     "id": "config-sync",
     "t": ["Config sync","Sincronismo"],
     "c": [
      {
       "id": "config-checksum-on-every-member",
       "lv": 0,
       "t": ["Compare checksums","Comparar checksums"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows if any member is out of sync.","Mostra se algum membro está fora de sincronismo."],
       "x": [{"v":"","l":["diagnose sys ha checksum cluster"]}],
       "e": ["`diagnose sys ha checksum cluster | grep -i all`","`diagnose sys ha checksum cluster | grep -i all`"]
      },
      {
       "id": "recalculate-checksums",
       "lv": 1,
       "t": ["Recalculate checksums","Recalcular checksums"],
       "i": ["Brief CPU use. No effect on traffic.","Uso breve de CPU. Sem efeito no tráfego."],
       "d": ["Rebuilds the checksums when they look stale.","Refaz os checksums quando parecem desatualizados."],
       "x": [{"v":"","l":["diagnose sys ha checksum recalculate"]}],
       "e": ["Then run `diagnose sys ha checksum cluster` again.","Depois rode `diagnose sys ha checksum cluster` de novo."]
      }
     ],
     "ic": "f-auto-configuration"
    },
    {
     "id": "failover-control",
     "t": ["Failover control","Controle de failover"],
     "c": [
      {
       "id": "set-node-priority",
       "lv": 3,
       "t": ["Set member priority","Definir prioridade do membro"],
       "i": ["With `override` on, it can cause a failover.","Com `override` ativo, pode causar failover."],
       "d": ["Changes the priority of one member.","Altera a prioridade de um membro."],
       "x": [{"v":"","l":["execute ha set-priority <serial> <priority>"]}],
       "e": ["`execute ha set-priority FG100FTK00000001 151`","`execute ha set-priority FG100FTK00000001 151`"]
      },
      {
       "id": "reset-ha-uptime",
       "lv": 4,
       "t": ["Force a new election","Forçar nova eleição"],
       "i": ["Can trigger a failover right away.","Pode causar failover na hora."],
       "d": ["Resets this member's HA uptime so the other can take over.","Zera o uptime de HA deste membro para o outro assumir."],
       "x": [{"v":"","l":["diagnose sys ha reset-uptime"]}],
       "e": ["Run it on the primary, with `override` off.","Rode no primário, com `override` desativado."]
      }
     ],
     "ic": "f-business-continuity"
    }
   ],
   "ic": "f-high-availability"
  },
  {
   "id": "firmware-upgrade",
   "t": ["Firmware upgrade","Upgrade de firmware"],
   "d": ["Snapshot before and after, then compare.","Colete antes e depois e compare."],
   "s": [
    {
     "id": "snapshot",
     "t": ["Snapshot","Coleta"],
     "c": [
      {
       "id": "pre-and-post-upgrade-snapshot",
       "lv": 1,
       "t": ["Pre and post snapshot","Coleta pré e pós"],
       "i": ["Read only, but long: takes a few minutes.","Só leitura, porém longa: leva alguns minutos."],
       "d": [
        "Collects system, HA, sessions, routes, licenses, SD-WAN, IPsec and BGP in one paste.",
        "Coleta sistema, HA, sessões, rotas, licenças, SD-WAN, IPsec e BGP em uma colagem só."
       ],
       "x": [
        {
         "v": "7.4.4+",
         "l": [
          "##Status -------------------------------------------------------------------------------------------",
          "get system status",
          "",
          "##Performance --------------------------------------------------------------------------------------",
          "get system performance status",
          "",
          "##Top Processes ------------------------------------------------------------------------------------",
          "diagnose sys top 5 20 3",
          "",
          "##HA Status ----------------------------------------------------------------------------------------",
          "get system ha status",
          "",
          "##Session Count ------------------------------------------------------------------------------------",
          "get system session status",
          "",
          "##Session Statistics -------------------------------------------------------------------------------",
          "diagnose sys session stat",
          "",
          "##Routing Table ------------------------------------------------------------------------------------",
          "get router info routing-table all",
          "",
          "##Physical Interfaces ------------------------------------------------------------------------------",
          "get system interface physical",
          "",
          "##FortiGuard Services ------------------------------------------------------------------------------",
          "get system fortiguard-service status",
          "",
          "##Signature Versions -------------------------------------------------------------------------------",
          "diagnose autoupdate versions",
          "",
          "##Crashlog -----------------------------------------------------------------------------------------",
          "diagnose debug crashlog read",
          "",
          "##Event Log Filter ---------------------------------------------------------------------------------",
          "execute log filter category event",
          "",
          "##Event Log Display --------------------------------------------------------------------------------",
          "execute log display",
          "",
          "##SD-WAN Health Check ------------------------------------------------------------------------------",
          "diagnose sys sdwan health-check",
          "",
          "##SD-WAN Service IPv4 ------------------------------------------------------------------------------",
          "diagnose sys sdwan service4",
          "",
          "##IPsec Tunnel Summary -----------------------------------------------------------------------------",
          "get vpn ipsec tunnel summary",
          "",
          "##IPsec Tunnel Details -----------------------------------------------------------------------------",
          "get vpn ipsec tunnel details",
          "",
          "##IPsec Tunnel List --------------------------------------------------------------------------------",
          "diagnose vpn tunnel list",
          "",
          "##IKE Gateway List ---------------------------------------------------------------------------------",
          "diagnose vpn ike gateway list",
          "",
          "##BGP Summary --------------------------------------------------------------------------------------",
          "get router info bgp summary",
          "",
          "##BGP Neighbors ------------------------------------------------------------------------------------",
          "get router info bgp neighbors"
         ]
        },
        {
         "v": "< 7.4.4",
         "l": [
          "##Status -------------------------------------------------------------------------------------------",
          "get system status",
          "",
          "##Performance --------------------------------------------------------------------------------------",
          "get system performance status",
          "",
          "##Top Processes ------------------------------------------------------------------------------------",
          "diagnose sys top 5 20 3",
          "",
          "##HA Status ----------------------------------------------------------------------------------------",
          "get system ha status",
          "",
          "##Session Count ------------------------------------------------------------------------------------",
          "get system session status",
          "",
          "##Session Statistics -------------------------------------------------------------------------------",
          "diagnose sys session stat",
          "",
          "##Routing Table ------------------------------------------------------------------------------------",
          "get router info routing-table all",
          "",
          "##Physical Interfaces ------------------------------------------------------------------------------",
          "get system interface physical",
          "",
          "##FortiGuard Services ------------------------------------------------------------------------------",
          "get system fortiguard-service status",
          "",
          "##Signature Versions -------------------------------------------------------------------------------",
          "diagnose autoupdate versions",
          "",
          "##Crashlog -----------------------------------------------------------------------------------------",
          "diagnose debug crashlog read",
          "",
          "##Event Log Filter ---------------------------------------------------------------------------------",
          "execute log filter category event",
          "",
          "##Event Log Display --------------------------------------------------------------------------------",
          "execute log display",
          "",
          "##SD-WAN Health Check ------------------------------------------------------------------------------",
          "diagnose sys sdwan health-check",
          "",
          "##SD-WAN Service IPv4 ------------------------------------------------------------------------------",
          "diagnose sys sdwan service",
          "",
          "##IPsec Tunnel Summary -----------------------------------------------------------------------------",
          "get vpn ipsec tunnel summary",
          "",
          "##IPsec Tunnel Details -----------------------------------------------------------------------------",
          "get vpn ipsec tunnel details",
          "",
          "##IPsec Tunnel List --------------------------------------------------------------------------------",
          "diagnose vpn tunnel list",
          "",
          "##IKE Gateway List ---------------------------------------------------------------------------------",
          "diagnose vpn ike gateway list",
          "",
          "##BGP Summary --------------------------------------------------------------------------------------",
          "get router info bgp summary",
          "",
          "##BGP Neighbors ------------------------------------------------------------------------------------",
          "get router info bgp neighbors"
         ]
        }
       ],
       "e": [
        "Save the output as `pre.txt` before and `post.txt` after. Then check `diagnose debug config-error-log read`.",
        "Salve a saída como `pre.txt` antes e `post.txt` depois. Em seguida confira `diagnose debug config-error-log read`."
       ]
      }
     ],
     "ic": "f-planning"
    },
    {
     "id": "firmware-partitions",
     "t": ["Firmware images","Imagens de firmware"],
     "c": [
      {
       "id": "flash-partitions",
       "lv": 0,
       "t": ["Images in flash","Imagens na flash"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows both firmware images and which one is active.","Mostra as duas imagens de firmware e qual está ativa."],
       "x": [{"v":"","l":["diagnose sys flash list"]}],
       "e": ["Check it before the upgrade: the other image is your rollback.","Confira antes do upgrade: a outra imagem é o seu rollback."]
      },
      {
       "id": "set-next-reboot",
       "lv": 4,
       "t": ["Boot the other image","Subir pela outra imagem"],
       "i": [
        "After the reboot, the unit runs that image with the config saved in it.",
        "Após o reboot, sobe com aquela imagem e a configuração salva nela."
       ],
       "d": ["Picks the firmware image used on the next boot.","Define a imagem de firmware usada no próximo boot."],
       "x": [{"v":"","l":["execute set-next-reboot <primary-or-secondary>"]}],
       "e": ["`execute set-next-reboot secondary`, then `execute reboot`","`execute set-next-reboot secondary` e depois `execute reboot`"]
      }
     ],
     "ic": "f-updated"
    }
   ],
   "ic": "f-software"
  }
 ],
 "ic": "f-fortios"
});
