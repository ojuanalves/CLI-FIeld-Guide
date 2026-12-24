/* Management menu: FortiAnalyzer, FortiManager */
(window.GUIDE=window.GUIDE||[]).push({
 "id": "management",
 "t": ["Management","Gerência"],
 "c": [
  {
   "id": "fortianalyzer",
   "t": ["FortiAnalyzer","FortiAnalyzer"],
   "d": ["Run on the FortiAnalyzer: logs received, database and disk.","Rode no FortiAnalyzer: logs recebidos, banco e disco."],
   "s": [
    {
     "id": "faz-receiving",
     "t": ["Logs received","Logs recebidos"],
     "c": [
      {
       "id": "faz-connected-devices",
       "lv": 0,
       "t": ["Devices sending logs","Equipamentos enviando logs"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Lists each connected device with IP and serial number.","Lista cada equipamento conectado, com IP e número de série."],
       "x": [{"v":"","l":["diagnose test application oftpd 3"]}],
       "e": [
        "After a reboot, wait 10 to 15 minutes before trusting the GUI status.",
        "Após um reboot, espere de 10 a 15 minutos para confiar no status da GUI."
       ]
      },
      {
       "id": "faz-lograte",
       "lv": 0,
       "t": ["Log rate now","Taxa de logs agora"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows logs per second over the last 5, 30 and 60 seconds.","Mostra logs por segundo nos últimos 5, 30 e 60 segundos."],
       "x": [{"v":"","l":["diagnose fortilogd lograte"]}],
       "e": ["If it stays at `0`, no device is sending logs.","Se ficar em `0`, nenhum equipamento está enviando logs."]
      },
      {
       "id": "faz-lograte-device",
       "lv": 0,
       "t": ["Log rate per device","Taxa de logs por equipamento"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows the average per device for the last hour, day and week.","Mostra a média por equipamento na última hora, dia e semana."],
       "x": [{"v":"","l":["diagnose fortilogd lograte-device [<device-serial>]"]}]
      },
      {
       "id": "faz-lograte-adom",
       "lv": 0,
       "t": ["Log rate per ADOM","Taxa de logs por ADOM"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows which ADOM generates most logs.","Mostra qual ADOM gera mais logs."],
       "x": [{"v":"","l":["diagnose fortilogd lograte-adom <adom>"]}],
       "e": ["`diagnose fortilogd lograte-adom root`","`diagnose fortilogd lograte-adom root`"]
      }
     ],
     "ic": "f-fortianalyzer-collector"
    },
    {
     "id": "faz-database",
     "t": ["Database rebuild","Rebuild do banco"],
     "c": [
      {
       "id": "faz-rebuild-status",
       "lv": 0,
       "t": ["Rebuild progress","Progresso do rebuild"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows the percentage, or the date it finished.","Mostra o percentual ou a data em que terminou."],
       "x": [{"v":"","l":["diagnose sql status rebuild-db"]}],
       "e": ["If it returns an error, use `diagnose sql status sqlplugind`.","Se der erro, use `diagnose sql status sqlplugind`."]
      },
      {
       "id": "faz-migrate-status",
       "lv": 0,
       "t": ["Migration after upgrade (7.6+)","Migração após upgrade (7.6+)"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows if the database is still being converted after the upgrade.","Mostra se o banco ainda está sendo convertido após o upgrade."],
       "x": [{"v":"","l":["diagnose sql status migrate-db"]}],
       "e": ["Check it before deciding on a rebuild.","Confira antes de decidir por um rebuild."]
      },
      {
       "id": "faz-sqllogd-file",
       "lv": 0,
       "t": ["Log file being processed","Arquivo de log em processamento"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows the file being inserted now. Repeat to see if it moves.","Mostra o arquivo sendo inserido agora. Repita para ver se avança."],
       "x": [{"v":"","l":["diagnose test application sqllogd 4"]}],
       "e": ["If the same file never changes, it is stuck.","Se o arquivo nunca muda, ele está travado."]
      },
      {
       "id": "faz-db-size",
       "lv": 0,
       "t": ["Database size","Tamanho do banco"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows if the database is growing. Run it a few minutes apart.","Mostra se o banco está crescendo. Rode com alguns minutos de intervalo."],
       "x": [{"v":"","l":["diagnose sql show db-size"]}]
      },
      {
       "id": "faz-sql-process",
       "lv": 0,
       "t": ["Active SQL processes","Processos SQL ativos"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Lists running queries. Helps when reports or Log View hang.","Lista as consultas em execução. Ajuda quando relatórios ou Log View travam."],
       "x": [{"v":"","l":["diagnose sql process list"]}]
      },
      {
       "id": "faz-rebuild-start-time",
       "lv": 3,
       "t": ["Limit the rebuild period","Limitar o período do rebuild"],
       "i": ["Older logs stay on disk but leave Log View and reports.","Logs mais antigos ficam no disco, mas saem do Log View e dos relatórios."],
       "d": ["Rebuilds only from this date on, so it ends sooner.","Refaz só a partir desta data, para terminar antes."],
       "x": [{"v":"","l":["config system sql","    set start-time <hh:mm> <yyyy/mm/dd>","end"]}],
       "e": ["`set start-time 00:00 2026/09/01`","`set start-time 00:00 2026/09/01`"]
      },
      {
       "id": "faz-rebuild-adom",
       "lv": 3,
       "t": ["Rebuild one ADOM (before 7.6)","Rebuild de um ADOM (antes da 7.6)"],
       "i": ["Log View and reports of that ADOM stay incomplete until it ends.","Log View e relatórios desse ADOM ficam incompletos até terminar."],
       "d": ["Recreates the database of a single ADOM, without a reboot.","Recria o banco de um único ADOM, sem reboot."],
       "n": ["Not available from 7.6 on.","Não existe a partir da 7.6."],
       "x": [{"v":"","l":["execute sql-local rebuild-adom <adom>"]}],
       "e": ["Follow it with `diagnose sql status rebuild-adom`.","Acompanhe com `diagnose sql status rebuild-adom`."]
      },
      {
       "id": "faz-rebuild-metadb",
       "lv": 3,
       "t": ["Rebuild the metadata database","Rebuild do banco de metadados"],
       "i": ["Lighter than a full rebuild. Still run it off-peak.","Mais leve que o rebuild completo. Ainda assim, rode fora do pico."],
       "d": ["Recreates only the metadata database (7.6+).","Recria só o banco de metadados (7.6+)."],
       "x": [{"v":"","l":["execute sql-local rebuild-metadb"]}]
      },
      {
       "id": "faz-rebuild-db",
       "lv": 4,
       "t": ["Rebuild the whole database","Rebuild do banco inteiro"],
       "i": [
        "Reboots the FortiAnalyzer. Log View, FortiView and reports stay limited for hours or days.",
        "Reinicia o FortiAnalyzer. Log View, FortiView e relatórios ficam limitados por horas ou dias."
       ],
       "d": ["Recreates the SQL database of every ADOM from the log files.","Recria o banco SQL de todos os ADOMs a partir dos arquivos de log."],
       "x": [{"v":"","l":["execute sql-local rebuild-db"]}],
       "e": ["After the reboot, follow it with `diagnose sql status rebuild-db`.","Após o reboot, acompanhe com `diagnose sql status rebuild-db`."]
      }
     ],
     "p": [
      "Use a rebuild when logs arrive but don't show in Log View. It keeps the log files and recreates only the SQL database. Back up first.",
      "Use o rebuild quando os logs chegam mas não aparecem no Log View. Ele mantém os arquivos de log e recria só o banco SQL. Faça backup antes."
     ],
     "ic": "f-database-protection"
    },
    {
     "id": "faz-disk",
     "t": ["Disk","Disco"],
     "c": [
      {
       "id": "faz-partitions",
       "lv": 0,
       "t": ["Disks and partitions","Discos e partições"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows disks, volumes and their sizes.","Mostra discos, volumes e seus tamanhos."],
       "x": [{"v":"","l":["diagnose system print partitions"]}]
      },
      {
       "id": "faz-klog",
       "lv": 0,
       "t": ["Kernel log","Log do kernel"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": [
        "Shows disk I/O errors. Check it when logs stop being written.",
        "Mostra erros de I/O de disco. Confira quando os logs param de ser gravados."
       ],
       "x": [{"v":"","l":["diagnose debug klog"]}]
      },
      {
       "id": "faz-fsck",
       "lv": 4,
       "t": ["Check and repair the disk","Verificar e reparar o disco"],
       "i": [
        "Takes the FortiAnalyzer out of use during the check. Take a snapshot first.",
        "Tira o FortiAnalyzer de uso durante a verificação. Faça snapshot antes."
       ],
       "d": ["Runs a file system check on the log disk.","Faz a verificação do sistema de arquivos no disco de logs."],
       "x": [{"v":"","l":["diagnose system fsck harddisk"]}]
      }
     ],
     "ic": "f-hard-drive"
    }
   ],
   "ic": "f-fortianalyzer"
  },
  {
   "id": "fortimanager",
   "t": ["FortiManager","FortiManager"],
   "d": ["FortiGate registration, tunnel and status.","Registro, túnel e status dos FortiGates."],
   "s": [
    {
     "id": "fmg-from-fortigate",
     "t": ["On the FortiGate","No FortiGate"],
     "c": [
      {
       "id": "fmg-status-on-fgt",
       "lv": 0,
       "t": ["Link with FortiManager","Conexão com o FortiManager"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows if the FortiGate is connected and registered.","Mostra se o FortiGate está conectado e registrado."],
       "x": [{"v":"","l":["diagnose fdsm central-mgmt-status"]}],
       "e": [
        "Healthy: `Connection status: Up` and `Registration status: Registered`.",
        "Normal: `Connection status: Up` e `Registration status: Registered`."
       ]
      },
      {
       "id": "fmg-port-541",
       "lv": 0,
       "t": ["Test port 541","Testar a porta 541"],
       "i": ["None.","Nenhum."],
       "d": ["Checks if the FortiManager answers on the management port.","Verifica se o FortiManager responde na porta de gerência."],
       "x": [{"v":"","l":["execute telnet <fmg-ip> 541"]}],
       "e": ["`execute telnet 10.10.100.50 541`","`execute telnet 10.10.100.50 541`"]
      },
      {
       "id": "fgfmd-debug",
       "lv": 2,
       "t": ["FortiGate side debug","Debug no lado do FortiGate"],
       "i": ["Verbose while running. Traffic is untouched.","Verboso enquanto roda. O tráfego não é afetado."],
       "d": ["Shows why the tunnel to FortiManager does not come up.","Mostra por que o túnel com o FortiManager não sobe."],
       "x": [
        {"v":"","l":["diagnose debug reset","diagnose debug application fgfmd -1","diagnose debug console timestamp enable","diagnose debug enable"]}
       ]
      }
     ],
     "ic": "f-fortigate"
    },
    {
     "id": "fmg-on-fmg",
     "t": ["On the FortiManager","No FortiManager"],
     "c": [
      {
       "id": "dvm-device-list",
       "lv": 0,
       "t": ["Managed devices","Equipamentos gerenciados"],
       "i": ["None. Read only.","Nenhum. Só leitura."],
       "d": ["Shows each device with IP, connection and sync state.","Mostra cada equipamento com IP, conexão e sincronismo."],
       "x": [{"v":"","l":["diagnose dvm device list"]}]
      },
      {
       "id": "reclaim-tunnel",
       "lv": 2,
       "t": ["Reopen the device tunnel","Reabrir o túnel do equipamento"],
       "i": ["Affects only management. User traffic is untouched.","Afeta só a gerência. O tráfego dos usuários não muda."],
       "d": ["Asks the FortiGate to open the management tunnel again.","Pede ao FortiGate para reabrir o túnel de gerência."],
       "x": [{"v":"","l":["execute fgfm reclaim-dev-tunnel <device-name>"]}],
       "e": ["`execute fgfm reclaim-dev-tunnel FGT-BRANCH-01`","`execute fgfm reclaim-dev-tunnel FGT-BRANCH-01`"]
      },
      {
       "id": "fgfmsd-debug",
       "lv": 2,
       "t": ["FortiManager side debug","Debug no lado do FortiManager"],
       "i": ["Verbose while running. Filter by device name.","Verboso enquanto roda. Filtre pelo nome do equipamento."],
       "d": ["Shows the connection of one device.","Mostra a conexão de um equipamento."],
       "x": [
        {
         "v": "",
         "l": ["diagnose debug reset","diagnose debug application fgfmsd 255 <device-name>","diagnose debug timestamp enable","diagnose debug enable"]
        }
       ]
      }
     ],
     "ic": "f-fortimanager"
    }
   ],
   "ic": "f-fortimanager"
  },
  {
   "id": "fortiauthenticator",
   "t": ["FortiAuthenticator","FortiAuthenticator"],
   "d": ["Find an LDAP user and restart the services.","Encontrar um usuário no LDAP e reiniciar os serviços."],
   "s": [
    {
     "id": "fac-ldap",
     "t": ["LDAP users","Usuários do LDAP"],
     "c": [
      {
       "id": "fac-ldap-user-filter",
       "lv": 0,
       "t": ["Find a user in LDAP","Encontrar um usuário no LDAP"],
       "i": ["None. It only searches.","Nenhum. Só pesquisa."],
       "d": [
        "Filter for the GUI, not a CLI command. Paste it in the filter field of **Authentication > User Management > Remote Users > Import**, or in a **Remote User Sync Rule**.",
        "Filtro para a GUI, não é comando de CLI. Cole no campo de filtro em **Authentication > User Management > Remote Users > Import**, ou em uma **Remote User Sync Rule**."
       ],
       "x": [{"v":"","l":["(&(objectCategory=Person)(sAMAccountName=<username>))"]}],
       "n": [
        "`*` works as a wildcard: `sAMAccountName=ppa*` brings everyone who starts with ppa.",
        "`*` funciona como coringa: `sAMAccountName=ppa*` traz todos que começam com ppa."
       ]
      }
     ],
     "ic": "f-ldap-ad-server"
    },
    {
     "id": "fac-restart",
     "t": ["Restart services","Reiniciar serviços"],
     "c": [
      {
       "id": "fac-authentication-restart",
       "lv": 4,
       "t": ["Restart authentication","Reiniciar a autenticação"],
       "i": [
        "No login that depends on the FortiAuthenticator works during the restart, usually 1 to 2 minutes.",
        "Nenhum login que depende do FortiAuthenticator funciona durante o reinício, normalmente de 1 a 2 minutos."
       ],
       "d": ["Restarts the RADIUS service, which handles every authentication.","Reinicia o serviço RADIUS, que trata todas as autenticações."],
       "x": [{"v":"","l":["diagnose authentication restart"]}]
      },
      {
       "id": "fac-web-restart",
       "lv": 3,
       "t": ["Restart the GUI","Reiniciar a GUI"],
       "i": [
        "Cuts admin logins, SAML and the portals until it is back. RADIUS keeps answering.",
        "Derruba o login de admin, o SAML e os portais até voltar. O RADIUS continua respondendo."
       ],
       "d": ["Restarts the web services. Use it when the GUI hangs and the CLI still answers.","Reinicia os serviços web. Use quando a GUI trava e a CLI ainda responde."],
       "x": [{"v":"","l":["diagnose web restart"]}]
      }
     ],
     "ic": "f-needs-update"
    }
   ],
   "ic": "f-2fa"
  }
 ],
 "ic": "f-central-management"
});
