/* the session shown in each example: what was typed and what comes back, then one line on how to read it [English, Portuguese].
   A line that starts with » is the one to look at. Names and addresses are fictional, output is shortened */
window.EX={};
(function(){
function E(id,en,pt,s){EX[id]={s:s.replace(/^\n|\n$/g,""),k:[en,pt]}}

/* ---------- diagnostics ---------- */
E("stop-debug","Nothing is printed. The lines stop scrolling at once.","Nada é impresso. As linhas param de rolar na hora.",`
ike V=root:0:VPN_DC-01:12: sent IKE msg (R_U_THERE): 198.51.100.1:500->203.0.113.141:500
ike V=root:0: comes 203.0.113.141:500->198.51.100.1:500, ifindex=5
FGT-SP # diagnose debug disable
FGT-SP # diagnose debug reset
FGT-SP #`);
E("stop-the-debug-flow","Type it even while lines are scrolling: the FortiGate still reads what you type.","Digite mesmo com as linhas rolando: o FortiGate continua lendo o que você digita.",`
id=65308 trace_id=100 func=resolve_ip_tuple_fast line=6030 msg="Find an existing session, id-0a1b2c3d, original direction"
FGT-SP # diagnose debug flow trace stop
FGT-SP # diagnose debug disable
FGT-SP #`);
E("flow-builder","`Denied by forward policy check (policy 0)`: no rule matched. When it passes, the last line says `Allowed by Policy-12`.","`Denied by forward policy check (policy 0)`: nenhuma regra casou. Quando passa, a última linha diz `Allowed by Policy-12`.",`
FGT-SP # diagnose debug flow filter saddr 10.10.14.139
FGT-SP # diagnose debug flow filter dport 443
FGT-SP # diagnose debug flow trace start 10
FGT-SP # diagnose debug enable
id=65308 trace_id=1 func=print_pkt_detail msg="vd-root:0 received a packet(proto=6, 10.10.14.139:52144->203.0.113.32:443) from port3. flag [S], seq 1183592049"
id=65308 trace_id=1 func=init_ip_session_common msg="allocate a new session-0a1b2c3d"
id=65308 trace_id=1 func=__vf_ip_route_input_rcu msg="find a route: flag=00000000 gw-198.51.100.254 via wan1"
»id=65308 trace_id=1 func=fw_forward_handler msg="Denied by forward policy check (policy 0)"`);
E("lookup-builder","The number is the ID of the rule that will handle the traffic. `0` is the implicit deny.","O número é o ID da regra que vai tratar o tráfego. `0` é a negação implícita.",`
FGT-SP # diagnose firewall iprope lookup 10.10.14.139 51000 203.0.113.32 443 6 port3
»<src [10.10.14.139-51000] dst [203.0.113.32-443] proto 6 dev port3> matches policy id: 12`);
E("sniffer-builder","The packet enters port3 and leaves wan1, but no `syn ack` comes back: the problem is after the FortiGate.","O pacote entra pela port3 e sai pela wan1, mas não volta nenhum `syn ack`: o problema está depois do FortiGate.",`
FGT-SP # diagnose sniffer packet any "host 203.0.113.32 and port 443" 4 0 l
interfaces=[any]
filters=[host 203.0.113.32 and port 443]
2026-12-24 10:12:01.482913 port3 in 10.10.14.139.52144 -> 203.0.113.32.443: syn 1183592049
»2026-12-24 10:12:01.483102 wan1 out 198.51.100.1.52144 -> 203.0.113.32.443: syn 1183592049
2026-12-24 10:12:02.491377 port3 in 10.10.14.139.52144 -> 203.0.113.32.443: syn 1183592049
^C
3 packets received by filter
0 packets dropped by kernel`);
E("list-filtered-sessions","`proto_state=01` is an established TCP session, `policy_id` is the rule in use and `act=snat` shows the NAT.","`proto_state=01` é sessão TCP estabelecida, `policy_id` é a regra em uso e `act=snat` mostra o NAT.",`
FGT-SP # diagnose sys session filter clear
FGT-SP # diagnose sys session filter src 10.10.14.139
FGT-SP # diagnose sys session filter dport 443
FGT-SP # diagnose sys session list
»session info: proto=6 proto_state=01 duration=48 expire=3591 timeout=3600
origin-shaper=
state=log may_dirty npu f00
statistic(bytes/packets/allow_err): org=4182/21/1 reply=38911/34/1 tuples=2
hook=post dir=org act=snat 10.10.14.139:52144->203.0.113.32:443(198.51.100.1:52144)
hook=pre dir=reply act=dnat 203.0.113.32:443->198.51.100.1:52144(10.10.14.139:52144)
misc=0 policy_id=12 pol_uuid_idx=15754 auth_info=0 chk_client_info=0 vd=0
total session 1`);
E("list-active-sessions","On a busy unit the full list never ends. Count first, and use a filter.","Em um equipamento movimentado, a lista completa não acaba. Conte antes e use um filtro.",`
FGT-SP # diagnose sys session list | grep -c "session info"
»18342`);
E("session-statistics","`clash` climbing means NAT ports are colliding. `memory_tension_drop` above zero means sessions dropped for lack of memory.","`clash` subindo é colisão de portas no NAT. `memory_tension_drop` acima de zero é sessão descartada por falta de memória.",`
FGT-SP # diagnose sys session stat
misc info:       session_count=18342 setup_rate=212 exp_count=14 reflect_count=0
»        clash=0 memory_tension_drop=0 ephemeral=0/65536 removeable=0
delete=0, flush=2, dev_down=0/0 ses_walkers=0
firewall error stat:
error1=00000000
error2=00000000`);
E("delete-one-session-by-id","The ID is the `serial` field of the session list.","O ID é o campo `serial` da lista de sessões.",`
FGT-SP # diagnose sys session list | grep serial
»serial=0a1b2c3d tos=ff/ff app_list=0 app=0 url_cat=0
FGT-SP # diagnose sys session delete 0a1b2c3d
FGT-SP # diagnose sys session list | grep serial
FGT-SP #`);
E("filter-by-source-ip-then-clear","Read the filter before the last line. If it's empty, `clear` drops every session.","Leia o filtro antes da última linha. Se ele estiver vazio, o `clear` derruba todas as sessões.",`
FGT-SP # diagnose sys session filter clear
FGT-SP # diagnose sys session filter src 10.3.79.165 10.3.79.185
FGT-SP # diagnose sys session filter
session filter:
        vd: any
        proto: any
»        source ip: 10.3.79.165-10.3.79.185
        dest ip: any
FGT-SP # diagnose sys session clear`);
E("filter-by-destination-ip-then-clear","Read the filter before the last line. If it's empty, `clear` drops every session.","Leia o filtro antes da última linha. Se ele estiver vazio, o `clear` derruba todas as sessões.",`
FGT-SP # diagnose sys session filter clear
FGT-SP # diagnose sys session filter dst 10.3.79.165 10.3.79.185
FGT-SP # diagnose sys session filter
session filter:
        vd: any
        proto: any
        source ip: any
»        dest ip: 10.3.79.165-10.3.79.185
FGT-SP # diagnose sys session clear`);
E("clear-all-sessions","The count falls and climbs back as users reconnect. Your own SSH may drop too.","A contagem cai e volta a subir conforme os usuários reconectam. Seu próprio SSH também pode cair.",`
FGT-SP # diagnose sys session stat | grep session_count
misc info:       session_count=18342 setup_rate=212 exp_count=14 reflect_count=0
FGT-SP # diagnose sys session clear
FGT-SP # diagnose sys session stat | grep session_count
»misc info:       session_count=641 setup_rate=388 exp_count=0 reflect_count=0`);
E("ping-with-options","One lost packet in 100 and an average of 11 ms. The options stay set for this login until you reset them.","Um pacote perdido em 100 e média de 11 ms. As opções continuam valendo neste login até você limpar.",`
FGT-SP # execute ping-options reset
FGT-SP # execute ping-options repeat-count 100
FGT-SP # execute ping-options data-size 1400
FGT-SP # execute ping 8.8.8.8
PING 8.8.8.8 (8.8.8.8): 1400 data bytes
1408 bytes from 8.8.8.8: icmp_seq=0 ttl=117 time=10.9 ms
1408 bytes from 8.8.8.8: icmp_seq=1 ttl=117 time=11.2 ms
...
--- 8.8.8.8 ping statistics ---
»100 packets transmitted, 99 packets received, 1% packet loss
round-trip min/avg/max = 10.4/11.0/19.7 ms`);
E("find-the-path-mtu","1472 fails and 1372 passes. 1372 + 28 of header = a path MTU of 1400.","1472 falha e 1372 passa. 1372 + 28 de cabeçalho = MTU de 1400 no caminho.",`
FGT-SP # execute ping-options df-bit yes
FGT-SP # execute ping-options data-size 1472
FGT-SP # execute ping 8.8.8.8
PING 8.8.8.8 (8.8.8.8): 1472 data bytes
»5 packets transmitted, 0 packets received, 100% packet loss
FGT-SP # execute ping-options data-size 1372
FGT-SP # execute ping 8.8.8.8
PING 8.8.8.8 (8.8.8.8): 1372 data bytes
1380 bytes from 8.8.8.8: icmp_seq=0 ttl=117 time=10.8 ms
»5 packets transmitted, 5 packets received, 0% packet loss`);
E("ping-following-sd-wan","The ping leaves by the member that the SD-WAN rule picked, not by the default route.","O ping sai pelo membro que a regra de SD-WAN escolheu, não pela rota padrão.",`
FGT-SP # execute ping-options reset
FGT-SP # execute ping-options use-sdwan yes
FGT-SP # execute ping-options source 10.10.100.232
FGT-SP # execute ping 8.8.8.8
PING 8.8.8.8 (8.8.8.8): 56 data bytes
»64 bytes from 8.8.8.8: icmp_seq=0 ttl=117 time=12.1 ms
5 packets transmitted, 5 packets received, 0% packet loss`);
E("view-ping-options","A leftover source or interface here explains a ping that fails for no clear reason.","Uma origem ou interface esquecida aqui explica um ping que falha sem motivo aparente.",`
FGT-SP # execute ping-options view-settings
Ping Options:
        Repeat Count: 5
        Data Size: 56
        Timeout: 2
        Interval: 1
»        Interface: auto
        TTL: 64
        TOS: 0
        DF bit: unset
        Source Address: 10.10.100.232
        Pattern:
        Validate Reply: no`);
E("back-to-defaults","The source is back to `auto`.","A origem voltou para `auto`.",`
FGT-SP # execute ping-options reset
FGT-SP # execute ping-options view-settings | grep Source
»        Source Address: auto`);
E("traceroute-2","The path stops after hop 2. A `* * *` in the middle with answers after it is only a router that stays quiet.","O caminho para depois do salto 2. Um `* * *` no meio, com respostas depois, é só um roteador que não responde.",`
FGT-SP # execute traceroute 8.8.8.8
traceroute to 8.8.8.8 (8.8.8.8), 32 hops max, 3 probe packets per hop, 84 byte packets
 1  192.0.2.1  0.912 ms  0.774 ms  0.801 ms
 2  198.51.100.9  8.114 ms  7.982 ms  8.207 ms
» 3  * * *
 4  * * *`);
E("telnet-to-test-a-tcp-port","`Connected` means the port is open. `Connection refused`: the server answered, but nothing listens there. Time out: something is blocking.","`Connected` é porta aberta. `Connection refused`: o servidor respondeu, mas nada escuta ali. Sem resposta: algo está bloqueando.",`
FGT-SP # execute telnet 10.10.100.232 22
Trying 10.10.100.232...
»Connected to 10.10.100.232.
SSH-2.0-OpenSSH_9.6`);

/* ---------- system ---------- */
E("general-status","Version, serial and HA role in one place. It's the first thing support asks for.","Versão, serial e papel no HA em um só lugar. É a primeira coisa que o suporte pede.",`
FGT-SP # get system status
»Version: FortiGate-100F v7.4.8,build2795,250523 (GA.M)
Serial-Number: FG100FTK00000001
BIOS version: 05000012
Log hard disk: Not available
Hostname: FGT-SP
Operation Mode: NAT
Current virtual domain: root
Virtual domain configuration: disable
Current HA mode: a-p, primary
Branch point: 2795
System time: Thu Dec 24 10:12:01 2026`);
E("performance-status","One core at 97% while the others rest: a single process or a single flow is stuck on it.","Um núcleo a 97% com os outros folgados: um único processo ou fluxo está preso nele.",`
FGT-SP # get system performance status
CPU states: 14% user 3% system 0% nice 82% idle 0% iowait 0% irq 1% softirq
CPU0 states: 2% user 1% system 0% nice 97% idle 0% iowait 0% irq 0% softirq
»CPU1 states: 93% user 4% system 0% nice 3% idle 0% iowait 0% irq 0% softirq
CPU2 states: 1% user 1% system 0% nice 98% idle 0% iowait 0% irq 0% softirq
Memory: 3712000k total, 2115840k used (57.0%), 1262080k free (34.0%), 334080k freeable (9.0%)
Average network usage: 412380 / 398114 kbps in 1 minute, 388210 / 371905 kbps in 10 minutes
Average sessions: 18342 sessions in 1 minute, 17990 sessions in 10 minutes
Average session setup rate: 212 sessions per second in last 1 minute
Uptime: 48 days,  3 hours,  12 minutes`);
E("hardware-status","The ASIC line tells which offload features the unit has.","A linha do ASIC diz quais recursos de offload o equipamento tem.",`
FGT-SP # get hardware status
Model name: FortiGate-100F
»ASIC version: SOC4
CPU: ARMv8
Number of CPUs: 8
RAM: 3625 MB
EMMC: 3662 MB(MLC) /dev/mmcblk0
Hard disk: not available
USB Flash: not available
Network Card chipset: FortiASIC NP6XLITE Adapter (rev.)`);
E("system-info-subtree","Another administrator is logged in. Talk to them before you change anything.","Há outro administrador conectado. Fale com ele antes de mudar qualquer coisa.",`
FGT-SP # get system info admin status
Index  User name   Login type   From
0      admin       ssh          10.10.99.10
»1      bia         https        10.10.99.11`);
E("global-settings","Shows on which ports the GUI and SSH answer.","Mostra em quais portas a GUI e o SSH respondem.",`
FGT-SP # get system global | grep admin
admin-concurrent    : enable
admin-lockout-duration: 60
admin-lockout-threshold: 3
»admin-sport         : 8443
admin-ssh-port      : 22
admintimeout        : 30`);
E("tac-report","It runs hundreds of commands and prints for several minutes. Save the terminal output to a file first.","Roda centenas de comandos e imprime por vários minutos. Antes, salve a saída do terminal em um arquivo.",`
FGT-SP # execute tac report
»------------------ get system status ------------------
Version: FortiGate-100F v7.4.8,build2795,250523 (GA.M)
Serial-Number: FG100FTK00000001
...
------------------ get system performance status ------------------
CPU states: 14% user 3% system 0% nice 82% idle 0% iowait 0% irq 1% softirq
...`);
E("show-security-profile-groups-in-the-gui","Reload the GUI page: **Profile Groups** shows up under Security Profiles.","Recarregue a página da GUI: **Profile Groups** aparece em Security Profiles.",`
FGT-SP # config system settings
FGT-SP (settings) # set gui-security-profile-group enable
FGT-SP (settings) # end
FGT-SP # show system settings | grep profile-group
»    set gui-security-profile-group enable`);
E("rename-a-certificate","The new name shows in `edit`. Whatever used the certificate keeps pointing to it.","O nome novo aparece no `edit`. O que usava o certificado continua apontando para ele.",`
FGT-SP # config vpn certificate ca
FGT-SP (ca) # rename CA_Cert_1 to FSRAO_CA_CERT
FGT-SP (ca) # show
config vpn certificate ca
»    edit "FSRAO_CA_CERT"
        set ca "-----BEGIN CERTIFICATE-----
...
FGT-SP (ca) # end`);
E("read-the-crash-log","The process and the signal are what support needs. `conserve=on` lines are lack of memory, not a crash.","O processo e o sinal são o que o suporte precisa. Linhas com `conserve=on` são falta de memória, não travamento.",`
FGT-SP # diagnose debug crashlog read
1: 2026-12-20 03:14:07 <00341> firmware FortiGate-100F v7.4.8,build2795b2795,250523 (GA.M) (Release)
»2: 2026-12-20 03:14:07 <00341> application ipsengine
»3: 2026-12-20 03:14:07 <00341> *** signal 11 (Segmentation fault) received ***
...
41: 2026-12-22 14:22:36 service=kernel conserve=on total="3625 MB" used="3191 MB" red="3190 MB"
42: 2026-12-22 14:22:36 green="2972 MB" msg="Kernel enters memory conserve mode"`);
E("read-the-config-error-log","This line of the old config was not accepted by the new version. After the `@` comes where it was.","Esta linha da configuração antiga não foi aceita pela versão nova. Depois do `@` vem onde ela estava.",`
FGT-SP # diagnose debug config-error-log read
»>>>  "set" "cache-mem-percent" "1" @ global.webfilter.fortiguard:command parse error (error -61)`);
E("cpu-and-memory-summary","Processes with the same name come added up. Only on 6.2 and earlier. On newer versions use `diagnose sys top`.","Processos com o mesmo nome vêm somados. Só até a 6.2. Nas versões mais novas, use `diagnose sys top`.",`
FGT-SP # diagnose sys top-summary
   CPU [|||||                                   ]  12.8%
   Mem [|||||||||||||||||||||                   ]  54.0%  1100M/2012M
   Processes: 20 (running=1 sleeping=106)

   PID      RSS  ^CPU% MEM%   FDS     TIME+  NAME
»* 187     312M    9.4 15.5   412  12:44.10  ipsengine [x4]
  203      122M    1.9  6.1   188  03:02.51  wad [x3]
  142       46M    0.0  2.3    42  00:44.53  miglogd [x2]`);
E("cpu-and-memory-per-process","Columns: name, PID, state, CPU %, memory %, core. ipsengine is taking 72% of core 4.","Colunas: nome, PID, estado, CPU %, memória %, núcleo. O ipsengine está usando 72% do núcleo 4.",`
FGT-SP # diagnose sys top 5 20
Run Time:  48 days, 3 hours and 12 minutes
14U, 0N, 3S, 82I, 0WA, 0HI, 1SI, 0ST; 3625T, 1232F
»       ipsengine      341      R <    72.4     6.1    4
             wad      290      S       3.8     4.7    1
         miglogd      245      S       1.9     1.4    2
          httpsd      193      S       0.9     1.2    1
        dnsproxy      263      S       0.0     1.1    0
          newcli    17671      R       0.9     0.5    3
q`);
E("total-memory","`MemFree` low with `Cached` high is normal. Look at `MemAvailable`.","`MemFree` baixo com `Cached` alto é normal. Olhe o `MemAvailable`.",`
FGT-SP # get hardware memory
MemTotal:        3712000 kB
MemFree:         1262080 kB
»MemAvailable:    1596160 kB
Buffers:           48212 kB
Cached:           684410 kB
Active:           932748 kB`);
E("top-memory-consumers","Name, PID and memory of each one. The last line adds them up.","Nome, PID e memória de cada um. A última linha soma todos.",`
FGT-SP # diagnose sys top-mem 5
»node (212): 74713kB
ipsengine (341): 53110kB
ipsengine (342): 52333kB
wad (290): 50907kB
ipshelper (207): 31483kB
Top-5 memory used: 262546kB`);
E("memory-per-process-detailed","Run it twice, some minutes apart. A process that only grows is a leak suspect.","Rode duas vezes, com alguns minutos de intervalo. Processo que só cresce é suspeito de vazamento.",`
FGT-SP # diagnose sys top-mem detail | grep wad
»wad (290): 50907kB
FGT-SP # diagnose sys top-mem detail | grep wad
»wad (290): 61240kB`);
E("conserve-mode-state-and-thresholds","Conserve mode starts at the red line (88%) and only ends below the green one (82%).","O conserve mode começa na linha red (88%) e só termina abaixo da green (82%).",`
FGT-SP # diagnose hardware sysinfo conserve
»memory conserve mode:                                    on
total RAM:                                          3625 MB
memory used:                                        3214 MB   88% of total RAM
memory freeable:                                     181 MB    5% of total RAM
memory used + freeable threshold extreme:           3443 MB   95% of total RAM
memory used threshold red:                          3190 MB   88% of total RAM
memory used threshold green:                        2972 MB   82% of total RAM`);
E("interrupts-per-cpu","port1 lands almost entirely on CPU1. Run it twice and compare which column grows.","A port1 cai quase toda na CPU1. Rode duas vezes e compare qual coluna cresce.",`
FGT-SP # diagnose hardware sysinfo interrupts
            CPU0       CPU1       CPU2       CPU3
» 64:      10422   98213377        911       1204   GICv3  np6xlite-port1
 65:   24110982       8821   23981120       1177   GICv3  np6xlite-port2
 66:        412        398        407        401   GICv3  mmc0`);
E("find-a-process-id","Each number is one running copy of the process.","Cada número é uma cópia do processo em execução.",`
FGT-SP # diagnose sys process pidof wad
290
291
»1834`);
E("restart-a-process-by-pid","The PID changed: the process was born again. Signal 11 also leaves an entry in the crash log.","O PID mudou: o processo nasceu de novo. O sinal 11 também deixa um registro no crash log.",`
FGT-SP # diagnose sys process pidof fnbamd
1834
FGT-SP # diagnose sys kill 11 1834
FGT-SP # diagnose sys process pidof fnbamd
»20417`);
E("restart-a-daemon-through-its-test-menu","Same check: a new PID proves that it restarted.","Mesma conferência: um PID novo prova que ele reiniciou.",`
FGT-SP # diagnose sys process pidof dnsproxy
263
FGT-SP # diagnose test application dnsproxy 99
FGT-SP # diagnose sys process pidof dnsproxy
»20466`);
E("restart-wad","Proxied connections (deep inspection, ZTNA, explicit proxy) drop and users reconnect.","As conexões que passam por proxy (deep inspection, ZTNA, proxy explícito) caem e os usuários reconectam.",`
FGT-SP # diagnose sys process pidof wad
290
FGT-SP # diagnose test application wad 99
FGT-SP # diagnose sys process pidof wad
»20502`);
E("reboot-the-unit","Your SSH drops as soon as you answer `y`. Once back, the uptime confirms the reboot.","Seu SSH cai assim que você responde `y`. Na volta, o uptime confirma o reinício.",`
FGT-SP # execute reboot
This operation will reboot the system !
»Do you want to continue? (y/n)y

Connection to FGT-SP closed.

$ ssh admin@FGT-SP
FGT-SP # get system performance status | grep Uptime
»Uptime: 0 days,  0 hours,  4 minutes`);
E("all-interfaces","One block per interface, with mode, IP and status.","Um bloco por interface, com modo, IP e status.",`
FGT-SP # get system interface
== [ wan1 ]
name: wan1   mode: static    ip: 198.51.100.1 255.255.255.0   status: up    type: physical
== [ port3 ]
name: port3   mode: static    ip: 10.10.14.1 255.255.255.0   status: up    type: physical
== [ port4 ]
»name: port4   mode: static    ip: 0.0.0.0 0.0.0.0   status: down    type: physical`);
E("interfaces-with-mtu-index-and-counters","`rxe` and `txe` are errors, `rxd` and `txd` are drops. Debugs show the interface by this `index`.","`rxe` e `txe` são erros, `rxd` e `txd` são descartes. Os debugs mostram a interface por este `index`.",`
FGT-SP # diagnose netlink interface list port3
if=port3 family=00 type=1 index=9 mtu=1500 link=0 master=0
ref=32 state=start present fw_flags=0 flags=up broadcast run multicast
Qdisc=mq hw_addr=04:d5:90:6f:7b:46 broadcast_addr=ff:ff:ff:ff:ff:ff
»stat: rxp=98213377 txp=101882914 rxb=71120443812 txb=88214410934 rxe=0 txe=0 rxd=0 txd=0 mc=41220 collision=0`);
E("all-ips-owned-by-the-firewall","Every address the FortiGate holds, including tunnel and internal ones.","Todos os endereços que o FortiGate tem, incluindo túneis e internos.",`
FGT-SP # diagnose ip address list
IP=198.51.100.1->198.51.100.1/255.255.255.0 index=5 devname=wan1
»IP=10.10.14.1->10.10.14.1/255.255.255.0 index=9 devname=port3
IP=10.10.100.1->10.10.100.1/255.255.255.0 index=14 devname=VLAN_100
IP=127.0.0.1->127.0.0.1/255.0.0.0 index=17 devname=root`);
E("interface-from-the-linux-side","A quick look at errors, drops and MTU in the usual Linux layout.","Uma olhada rápida em erros, descartes e MTU no formato de sempre do Linux.",`
FGT-SP # fnsysctl ifconfig port3
port3   Link encap:Ethernet  HWaddr 04:D5:90:6F:7B:46
        inet addr:10.10.14.1  Bcast:10.10.14.255  Mask:255.255.255.0
        UP BROADCAST RUNNING MULTICAST  MTU:1500  Metric:1
»        RX packets:98213377 errors:0 dropped:0 overruns:0 frame:0
        TX packets:101882914 errors:0 dropped:0 overruns:0 carrier:0`);
E("zones-and-their-members","Rules must use the zone. Its member interfaces can't be picked on their own.","As regras precisam usar a zona. As interfaces membro não podem ser escolhidas sozinhas.",`
FGT-SP # show system zone
config system zone
»    edit "LAN"
        set intrazone allow
        set interface "VLAN_10" "VLAN_20"
    next
end`);
E("zone-of-a-vlan","`<---` marks the match, and the `edit` above it is the zone.","`<---` marca o que foi achado, e o `edit` logo acima é a zona.",`
FGT-SP # show sys zone | grep -if 'VLAN_100'
config system zone
»    edit "SERVERS"
        set interface "VLAN_100" "VLAN_110" <---
    next
end`);
E("nic-details","Speed 100 or half duplex where 1000 full is expected: bad cable or negotiation. CRC errors: bad cable or transceiver.","Velocidade 100 ou half duplex onde se espera 1000 full: cabo ruim ou negociação. Erros de CRC: cabo ou transceiver ruim.",`
FGT-SP # diagnose hardware deviceinfo nic port3
Current_HWaddr    04:d5:90:6f:7b:46
Permanent_HWaddr  04:d5:90:6f:7b:46
State             up
Link              up
»Speed             100
»Duplex            half
Rx_Packets        98213377
Tx_Packets        101882914
Rx_CRC_Errors     1842`);
E("interface-throughput-test","About 940 Mbits/sec is the real ceiling of a gigabit link.","Cerca de 940 Mbits/sec é o teto real de um link gigabit.",`
FGT-SP # diagnose traffictest client-intf port3
FGT-SP # diagnose traffictest run -c 10.10.100.50
Connecting to host 10.10.100.50, port 5201
[ ID] Interval           Transfer     Bitrate         Retr
[  9]   0.00-1.00   sec   112 MBytes   941 Mbits/sec    0
[  9]   1.00-2.00   sec   112 MBytes   940 Mbits/sec    0
...
»[  9]   0.00-10.00  sec  1.09 GBytes   940 Mbits/sec    2   sender`);
E("lacp-list","The name listed here is what the detailed command takes.","O nome listado aqui é o que o comando detalhado recebe.",`
FGT-SP # diagnose netlink aggregate list
List of 802.3ad link aggregation interfaces:
» 1  name LAG_CORE         status up   algorithm L4    lacp-mode active`);
E("lacp-detail","`ASAIEE` on both sides is healthy. port2 ends in `DD`: it isn't carrying traffic.","`ASAIEE` dos dois lados é saudável. A port2 termina em `DD`: ela não está passando tráfego.",`
FGT-SP # diagnose netlink aggregate name LAG_CORE
LACP flags: (A|P)(S|F)(A|I)(I|O)(E|D)(E|D)
status: up
npu: y
ports: 2
member: port1
  link status: up
  LACP state: established
  actor state: ASAIEE
  partner state: ASAIEE
  aggregator ID: 1
member: port2
  link status: up
  LACP state: negotiating
»  actor state: ASAIDD
»  partner state: ASIODD
  aggregator ID: 2`);
E("run-a-command-in-another-vdom","You get the answer of BRANCHES and stay in root.","Você recebe a resposta da BRANCHES e continua na root.",`
FGT-SP (root) # sudo BRANCHES get router info routing-table details 10.0.0.1

Routing table for VRF=0
Routing entry for 10.0.0.0/24
»  Known via "connected", distance 0, metric 0, best
  * is directly connected, port7

FGT-SP (root) #`);
E("ha-status","`in-sync` on both units, plus the reason why this one is the primary.","`in-sync` nas duas unidades, mais o motivo de esta ser a primária.",`
FGT-SP-1 # get system ha status
HA Health Status: OK
Model: FortiGate-100F
Mode: HA A-P
Cluster Uptime: 48 days 3:12:41
Primary selected using:
    <2026/11/06 07:01:20> vcluster-1: FG100FTK00000001 is selected as the primary because its uptime is larger than peer member FG100FTK00000002.
ses_pickup: enable
override: disable
Configuration Status:
»    FG100FTK00000001(updated 2 seconds ago): in-sync
»    FG100FTK00000002(updated 1 seconds ago): in-sync
Primary     : FGT-SP-1, FG100FTK00000001, HA cluster index = 0
Secondary   : FGT-SP-2, FG100FTK00000002, HA cluster index = 1`);
E("ha-state-per-virtual-cluster","`2(work)` is the unit passing traffic and `3(standby)` is the one waiting.","`2(work)` é a unidade que passa tráfego e `3(standby)` é a que espera.",`
FGT-SP-1 # diagnose sys ha dump-by vcluster
            HA information.
vcluster_nr=1
»vcluster-1: start_time=1793948480(2026-11-06 07:01:20), state/o/chg_time=2(work)/2(work)/1793948483(2026-11-06 07:01:23)
        pingsvr_flip_timeout/expire=3600s/0s
        'FG100FTK00000001': ha_prio/o=0/0, link_failure=0, pingsvr_failure=0, uptime/reset_cnt=91/0
        'FG100FTK00000002': ha_prio/o=1/1, link_failure=0, pingsvr_failure=0, uptime/reset_cnt=0/0`);
E("jump-to-another-cluster-member","The prompt changes to the other unit. `exit` brings you back.","O prompt muda para a outra unidade. `exit` traz você de volta.",`
FGT-SP-1 # execute ha manage ?
<id>    please input peer box index.
<1>     Subsidiary unit FG100FTK00000002
FGT-SP-1 # execute ha manage 1 admin
admin@169.254.0.2's password:
»FGT-SP-2 #`);
E("config-checksum-on-every-member","`all` differs, and so does `root`: the difference is in that VDOM.","O `all` está diferente, e o `root` também: a diferença está nessa VDOM.",`
FGT-SP-1 # diagnose sys ha checksum cluster
================== FG100FTK00000001 ==================
is_manage_primary()=1, is_root_primary()=1
checksum
global: 7e 06 79 02 65 a9 ea e3 68 58 73 c2 33 d0 16 f1
»root: 43 2c ee 2c f1 b3 b2 13 ff 37 34 5e 86 11 dc bf
all: c5 90 ed 22 24 3e 96 06 44 35 b6 63 7c 84 88 d5
================== FG100FTK00000002 ==================
is_manage_primary()=0, is_root_primary()=0
checksum
global: 7e 06 79 02 65 a9 ea e3 68 58 73 c2 33 d0 16 f1
»root: 9c 7d 58 9f 81 4b b7 4e ed 2a c3 02 34 b4 7c 63
all: 1f a2 77 0d 5b c4 91 38 e0 62 aa 17 f9 4d 20 8e`);
E("recalculate-checksums","It prints nothing. Compare the units again a few seconds later.","Não imprime nada. Compare as unidades de novo alguns segundos depois.",`
FGT-SP-1 # diagnose sys ha checksum recalculate
FGT-SP-1 # diagnose sys ha checksum cluster | grep all
»all: c5 90 ed 22 24 3e 96 06 44 35 b6 63 7c 84 88 d5
»all: c5 90 ed 22 24 3e 96 06 44 35 b6 63 7c 84 88 d5`);
E("set-node-priority","The higher priority wins, but with `override` off the uptime is compared first.","Vence a prioridade maior, mas com o `override` desligado o uptime é comparado antes.",`
FGT-SP-1 # execute ha set-priority FG100FTK00000002 151
FGT-SP-1 # execute ha manage 1 admin
FGT-SP-2 # get system ha | grep priority
»priority            : 151`);
E("reset-ha-uptime","The primary gives up its place, and the other unit takes over in seconds.","A primária abre mão do posto, e a outra unidade assume em segundos.",`
FGT-SP-1 # diagnose sys ha reset-uptime
FGT-SP-1 # get system ha status | grep ary
Secondary   : FGT-SP-1, FG100FTK00000001, HA cluster index = 0
»Primary     : FGT-SP-2, FG100FTK00000002, HA cluster index = 1`);
E("pre-and-post-upgrade-snapshot","Compare the two files. Here a route is gone and a tunnel didn't come back.","Compare os dois arquivos. Aqui uma rota sumiu e um túnel não voltou.",`
$ diff pre.txt post.txt
< Version: FortiGate-100F v7.4.7,build2731,250120 (GA.M)
> Version: FortiGate-100F v7.4.8,build2795,250523 (GA.M)
»< B       10.10.0.0/16 [20/0] via 10.2.0.250 (recursive is directly connected, VPN_DC-01), 5d02h11m
»< 'VPN_DC-01' 203.0.113.141:0  selectors(total,up): 1/1  rx(pkt,err): 48213/0  tx(pkt,err): 51877/2
»> 'VPN_DC-01' 203.0.113.141:0  selectors(total,up): 1/0  rx(pkt,err): 0/0  tx(pkt,err): 0/14`);
E("flash-partitions","Partition 1 is running and partition 2 keeps the previous version, ready for a rollback.","A partição 1 está em uso e a 2 guarda a versão anterior, pronta para voltar.",`
FGT-SP # diagnose sys flash list
Partition  Image                                     TotalSize(KB)  Used(KB)  Use%  Active
»1          FG100F-7.04-FW-build2795-250523                 253871    145707   57%  Yes
2          FG100F-7.04-FW-build2731-250120                 253871    139996   55%  No
3          EXDB-1.00000                                   3021708     76532    3%  No
Image build at May 23 2025 21:14:06 for b2795`);
E("set-next-reboot","Nothing changes until the reboot. It then starts on the old version, with the config saved with it.","Nada muda até reiniciar. Aí ele sobe na versão antiga, com a configuração salva junto com ela.",`
FGT-SP # execute set-next-reboot secondary
»Default image is changed to image# 2.
FGT-SP # execute reboot
This operation will reboot the system !
Do you want to continue? (y/n)y`);

/* ---------- network ---------- */
E("which-route-the-firewall-uses-for-an-ip","The line with `*` is the next hop in use: 10.1.1.1 through port1.","A linha com `*` é o próximo salto em uso: 10.1.1.1 pela port1.",`
FGT-SP # get router info routing-table details 192.168.1.99

Routing table for VRF=0
Routing entry for 192.168.1.0/24
  Known via "static", distance 10, metric 0, best
»  * vrf 0 10.1.1.1, via port1`);
E("active-routing-table-rib","The letter is the origin of the route, and `[10/0]` is distance and metric.","A letra é a origem da rota, e `[10/0]` é distância e métrica.",`
FGT-SP # get router info routing-table all
Codes: K - kernel, C - connected, S - static, R - RIP, B - BGP
       O - OSPF, IA - OSPF inter area, * - candidate default

Routing table for VRF=0
»S*      0.0.0.0/0 [10/0] via 198.51.100.254, wan1, [1/0]
B       10.10.0.0/16 [20/0] via 10.2.0.250 (recursive is directly connected, VPN_DC-01), 5d02h11m
C       10.10.14.0/24 is directly connected, port3
O       10.20.8.0/24 [110/2] via 10.20.0.2, port4, 02:14:33
S       192.168.1.0/24 [10/0] via 10.1.1.1, port1, [1/0]`);
E("routing-database-including-inactive-routes","`*>` is in use. The route through port2 is known but loses: distance 20 against 10.","`*>` está em uso. A rota pela port2 é conhecida, mas perde: distância 20 contra 10.",`
FGT-SP # get router info routing-table database
       > - selected route, * - FIB route, p - stale info

Routing table for VRF=0
S    *> 192.168.1.0/24 [10/0] via 10.1.1.1, port1, [1/0]
»S       192.168.1.0/24 [20/0] via 10.1.2.1, port2, [1/0]`);
E("kernel-forwarding-table-fib","This is what really forwards. A route in the RIB but not here is a problem.","É isto que de fato encaminha. Rota que está na RIB e não está aqui é problema.",`
FGT-SP # get router info kernel | grep 192.168.1.
»tab=254 vf=0 scope=0 type=1 proto=11 prio=1 0.0.0.0/0.0.0.0/0->192.168.1.0/24 pref=0.0.0.0 gwy=10.1.1.1 dev=7(port1)`);
E("static-routes-in-the-rib","Only active static routes show up. One that is configured but missing has its interface or link monitor down.","Só aparecem as estáticas ativas. Se uma está configurada e falta aqui, a interface ou o link monitor dela caiu.",`
FGT-SP # get router info routing-table static

Routing table for VRF=0
S*      0.0.0.0/0 [10/0] via 198.51.100.254, wan1, [1/0]
»S       192.168.1.0/24 [10/0] via 10.1.1.1, port1, [1/0]`);
E("static-route-config","The configured side of the route: destination, gateway, interface and distance.","O lado configurado da rota: destino, gateway, interface e distância.",`
FGT-SP # show router static 5
config router static
    edit 5
        set dst 192.168.1.0 255.255.255.0
»        set gateway 10.1.1.1
        set device "port1"
        set comment "SRV-APP by MPLS"
    next
end`);
E("policy-routes-including-sd-wan-rules","`vwl_service` marks an SD-WAN rule. These entries win over the routing table.","`vwl_service` marca uma regra de SD-WAN. Estas entradas vencem a tabela de rotas.",`
FGT-SP # diagnose firewall proute list
list route policy info(vf=root):

»id=2131755009(0x7f110001) vwl_service=1(VOICE) vwl_mbr_seq=1 2 dscp_tag=0xfc 0xfc flags=0x0 tos=0x00 tos_mask=0x00 protocol=17 iif=0(any)
path(2): oif=7(port1), oif=8(port2)
source(1): 10.10.14.0-10.10.14.255
destination(1): 0.0.0.0-255.255.255.255
hit_count=48210 last_used=2026-12-24 10:12:01`);
E("neighbor-summary","A number in the last column is healthy: prefixes received. `Active` or `Connect` means the session is down.","Um número na última coluna é saudável: prefixos recebidos. `Active` ou `Connect` é sessão caída.",`
FGT-SP # get router info bgp summary

VRF 0 BGP router identifier 10.2.0.249, local AS number 65001
BGP table version is 12

Neighbor    V         AS MsgRcvd MsgSent   TblVer  InQ OutQ Up/Down  State/PfxRcd
10.2.0.250  4      65002    8412    8407       12    0    0 5d02h11m       14
»10.2.0.251  4      65003       0      38        0    0    0    never Active`);
E("neighbor-details","The last reset reason tells why the session dropped.","O motivo do último reset diz por que a sessão caiu.",`
FGT-SP # get router info bgp neighbors 10.2.0.250
BGP neighbor is 10.2.0.250, remote AS 65002, local AS 65001, external link
»  BGP state = Established, up for 5d02h11m
  Last read 00:00:12, hold time is 180, keepalive interval is 60 seconds
  14 accepted prefixes, 14 prefixes in rib
  3 announced prefixes
  Connections established 2; dropped 1
»  Last reset 5d02h12m, due to BGP Notification received`);
E("advertised-routes","Your network missing from this list means the neighbor never heard of it.","Se a sua rede não está nesta lista, o vizinho nunca soube dela.",`
FGT-SP # get router info bgp neighbors 10.2.0.250 advertised-routes
VRF 0 BGP table version is 12, local router ID is 10.2.0.249
   Network          Next Hop            Metric LocPrf Weight RouteTag Path
»*> 10.1.0.0/24      10.2.0.249                         32768        0 i <-/->
*> 10.10.14.0/24    10.2.0.249                         32768        0 i <-/->

Total number of prefixes 2`);
E("received-routes","What the neighbor sent, before your filters. It needs `soft-reconfiguration` on the neighbor.","O que o vizinho mandou, antes dos seus filtros. Precisa de `soft-reconfiguration` ligado no vizinho.",`
FGT-SP # get router info bgp neighbors 10.2.0.250 received-routes
VRF 0 BGP table version is 12, local router ID is 10.2.0.249
   Network          Next Hop            Metric LocPrf Weight RouteTag Path
»*> 10.10.0.0/16     10.2.0.250                             0        0 65002 i <-/->
*> 10.40.0.0/16     10.2.0.250                             0        0 65002 65010 i <-/->`);
E("bgp-table","Two paths to the same network. `best` is the one installed.","Dois caminhos para a mesma rede. O `best` é o instalado.",`
FGT-SP # get router info bgp network 10.10.0.0/16
VRF 0 BGP routing table entry for 10.10.0.0/16
Paths: (2 available, best #1, table Default-IP-Routing-Table)
  65002
    10.2.0.250 from 10.2.0.250 (10.2.0.250)
»      Origin IGP localpref 200, valid, external, best
  65003 65002
    10.2.0.251 from 10.2.0.251 (10.2.0.251)
      Origin IGP localpref 100, valid, external`);
E("soft-clear-inbound","The session stays up (same uptime), and the new filter takes effect: 14 prefixes became 9.","A sessão continua de pé (mesmo uptime), e o filtro novo passa a valer: 14 prefixos viraram 9.",`
FGT-SP # get router info bgp summary | grep 10.2.0.250
10.2.0.250  4      65002    8412    8407       12    0    0 5d02h11m       14
FGT-SP # execute router clear bgp ip 10.2.0.250 soft in
FGT-SP # get router info bgp summary | grep 10.2.0.250
»10.2.0.250  4      65002    8419    8411       13    0    0 5d02h12m        9`);
E("neighbors-and-adjacency-state","`Full` is healthy. Stuck in `ExStart` is almost always a different MTU on each side.","`Full` é saudável. Parado em `ExStart` quase sempre é MTU diferente em cada lado.",`
FGT-SP # get router info ospf neighbor
OSPF process 0, VRF 0:
Neighbor ID     Pri   State           Dead Time   Address         Interface
10.20.0.2         1   Full/DR         00:00:36    10.20.0.2       port4
»10.20.1.2         1   ExStart/BDR     00:00:33    10.20.1.2       port5`);
E("lsdb-summary","One Router entry per OSPF router in the area. A missing one isn't being heard.","Uma entrada Router para cada roteador OSPF da área. Se falta algum, ele não está sendo ouvido.",`
FGT-SP # get router info ospf database brief

            OSPF Router with ID (10.20.0.1) (Process ID 0, VRF 0)

                Router Link States (Area 0.0.0.0)

Link ID         ADV Router      Age  Seq#       CkSum  Flag Link count
10.20.0.1       10.20.0.1        412 80000a11 0x3c1f 0031 2
»10.20.0.2       10.20.0.2        388 800009fe 0x91d4 0012 3`);
E("ospf-routes-in-the-rib","`[110/2]` is distance and cost. The time is how long the route has been there.","`[110/2]` é distância e custo. O tempo é há quanto a rota está ali.",`
FGT-SP # get router info routing-table ospf

Routing table for VRF=0
»O       10.20.8.0/24 [110/2] via 10.20.0.2, port4, 02:14:33
O IA    10.30.0.0/16 [110/12] via 10.20.0.2, port4, 02:14:33`);
E("full-arp-table","`00:00:00:00:00:00` means the FortiGate asked and nobody answered.","`00:00:00:00:00:00` quer dizer que o FortiGate perguntou e ninguém respondeu.",`
FGT-SP # get system arp
Address           Age(min)   Hardware Addr      Interface
10.10.100.50      0          00:0c:29:4f:1a:22  VLAN_100
10.10.14.139      1          d4:81:d7:2c:09:e1  port3
198.51.100.254    0          00:09:0f:09:00:03  wan1
»10.10.100.77      0          00:00:00:00:00:00  VLAN_100`);
E("filter-by-ip-or-range","Two different IPs with the same MAC may be a router, a cluster or an IP conflict.","Dois IPs diferentes com o mesmo MAC podem ser um roteador, um cluster ou conflito de IP.",`
FGT-SP # get system arp | grep 10.10.100.
»10.10.100.50      0          00:0c:29:4f:1a:22  VLAN_100
»10.10.100.51      2          00:0c:29:4f:1a:22  VLAN_100`);
E("find-an-ip-anywhere-in-the-config","`<---` marks the match. Here the IP is in an address object and in a VIP.","`<---` marca o que foi achado. Aqui o IP está em um objeto de endereço e em um VIP.",`
FGT-SP # show | grep -f 10.10.100.232
config firewall address
    edit "SRV-LINUX"
»        set subnet 10.10.100.232 255.255.255.255 <---
    next
end
config firewall vip
    edit "VIP_SSH"
»        set mappedip "10.10.100.232" <---
    next
end`);
E("find-text-in-the-whole-config","It shows the whole block around the match, so you see which object it belongs to.","Mostra o bloco inteiro em volta do que achou, então você vê de qual objeto é.",`
FGT-SP # show full | grep -if 'SUBNETS_BLACKHOLE'
config router static
    edit 12
        set status enable
        set blackhole enable
»        set dstaddr "SUBNETS_BLACKHOLE" <---
    next
end`);
E("ips-the-firewall-answers-for","These IPs belong to VIPs and IP pools, not to an interface, but the FortiGate answers ARP for them.","Estes IPs são de VIPs e IP pools, não de uma interface, mas o FortiGate responde ARP por eles.",`
FGT-SP # diagnose firewall iplist list
list iplist info:(vf=root)
»dev=5(wan1) type=vip ip=203.0.113.50-203.0.113.50
dev=0(any) type=ippool ip=203.0.113.60-203.0.113.60`);
E("central-snat-table","The first entry that matches wins, from top to bottom.","Vence a primeira entrada que casar, de cima para baixo.",`
FGT-SP # show firewall central-snat-map 3
config firewall central-snat-map
    edit 3
        set srcintf "port3"
        set dstintf "wan1"
        set orig-addr "LAN_10.10.14.0"
        set dst-addr "all"
»        set nat-ippool "POOL_INTERNET"
    next
end`);
E("virtual-ips-dnat-2","Who reaches 203.0.113.50 on 443 lands on 10.10.100.50. It still needs a rule that uses the VIP.","Quem acessa 203.0.113.50 na 443 cai em 10.10.100.50. Ainda precisa de uma regra que use o VIP.",`
FGT-SP # show firewall vip "VIP_WEB_443"
config firewall vip
    edit "VIP_WEB_443"
»        set extip 203.0.113.50
»        set mappedip "10.10.100.50"
        set extintf "wan1"
        set portforward enable
        set extport 443
        set mappedport 443
    next
end`);
E("ip-pools-and-their-type","`overload` shares one IP by ports. `one-to-one` runs out when the IPs run out.","`overload` divide um IP por portas. `one-to-one` esgota quando acabam os IPs.",`
FGT-SP # diagnose firewall ippool-all list
vdom:root owns 2 ippool(s)
»name:POOL_INTERNET
type:overload
nat-ip-range:203.0.113.60-203.0.113.60
name:POOL_PARTNER
type:one-to-one
nat-ip-range:203.0.113.70-203.0.113.79`);
E("sessions-per-ip-pool","One IP handles around 60 thousand ports per destination. Close to that, add IPs to the pool.","Um IP dá conta de cerca de 60 mil portas por destino. Perto disso, some IPs ao pool.",`
FGT-SP # diagnose firewall ippool-all stats "POOL_INTERNET"
name: POOL_INTERNET
type: overload
startip: 203.0.113.60
endip: 203.0.113.60
»total ses: 14210
tcp ses: 11902
udp ses: 2281
other ses: 27`);
E("dns-servers-in-use","The servers the FortiGate itself uses, for FQDN objects and FortiGuard.","Os servidores que o próprio FortiGate usa, para objetos FQDN e FortiGuard.",`
FGT-SP # show system dns
config system dns
»    set primary 96.45.45.45
    set secondary 96.45.46.46
    set protocol dot
    set server-hostname "globalsdns.fortinet.net"
end`);
E("test-name-resolution","The IP in parentheses proves that DNS worked, even if the ping gets no answer.","O IP entre parênteses prova que o DNS funcionou, mesmo que o ping não tenha resposta.",`
FGT-SP # execute ping update.fortiguard.net
»PING update.fortiguard.net (208.184.237.66): 56 data bytes
64 bytes from 208.184.237.66: icmp_seq=0 ttl=52 time=112.4 ms

FGT-SP # execute ping srv-old.example.com
»Unable to resolve hostname.`);
E("fqdn-address-cache","`num=0` is an FQDN with no IP: the rule that uses it matches nothing.","`num=0` é um FQDN sem IP: a regra que o usa não casa com nada.",`
FGT-SP # diagnose test application dnsproxy 6
worker idx: 0
vfid=0 name=login.microsoftonline.com ver=IPv4 wait_list=0 timer=28 min_ttl=20 cache_ttl=0 slot=-1 num=2 wildcard=0
         20.190.151.7 (ttl=60:14:14) 20.190.151.68 (ttl=60:14:14)
»vfid=0 name=srv-old.example.com ver=IPv4 wait_list=0 timer=0 min_ttl=0 cache_ttl=0 slot=-1 num=0 wildcard=0`);
E("dns-proxy-debug","The question leaves and the answer comes back. A question with no answer line is a server that doesn't reply.","A pergunta sai e a resposta volta. Pergunta sem linha de resposta é servidor que não responde.",`
FGT-SP # diagnose debug application dnsproxy -1
FGT-SP # diagnose debug console timestamp enable
FGT-SP # diagnose debug enable
2026-12-24 10:12:01 [worker 0] dns_local_lookup_common()-2553: vfid=0, real_vfid=0, qname=www.fortinet.com, qtype=1, qclass=1
2026-12-24 10:12:01 [worker 0] dns_find_best_server()-602: found server: 96.45.45.45 (vfid=0 vrf=0)
»2026-12-24 10:12:01 [worker 0] dns_query_handle_response()-2871: vfid=0 real_vfid=0 vrf=0 id=0x006b domain=www.fortinet.com pktlen=212`);
E("dns-proxy-test-menu","Without a number it prints the menu. `1` clears the cache.","Sem número ele mostra o menu. O `1` limpa o cache.",`
FGT-SP # diagnose test application dnsproxy
worker idx: 0
»1. Clear DNS cache
2. Show stats
3. Dump DNS setting
4. Reload FQDN
5. Requery FQDN
6. Dump FQDN
7. Dump DNS cache
...
FGT-SP # diagnose test application dnsproxy 1`);
E("dhcp-server-debug","The four steps in order: DISCOVER, OFFER, REQUEST, ACK. If it stops at the OFFER, the client isn't receiving it.","Os quatro passos em ordem: DISCOVER, OFFER, REQUEST, ACK. Se parar no OFFER, o cliente não está recebendo.",`
FGT-SP # diagnose debug application dhcps -1
FGT-SP # diagnose debug enable
»[note]DHCPDISCOVER from d4:81:d7:2c:09:e1 via port3(ethernet)
[debug]deled ip 10.10.14.139 mac d4:81:d7:2c:09:e1 in vd root
[note]DHCPOFFER on 10.10.14.139 to d4:81:d7:2c:09:e1 via port3(ethernet)
[note]DHCPREQUEST for 10.10.14.139 from d4:81:d7:2c:09:e1 via port3(ethernet)
»[note]DHCPACK on 10.10.14.139 to d4:81:d7:2c:09:e1 via port3(ethernet)`);
E("stop-the-debug","Nothing is printed. The debug lines stop.","Nada é impresso. As linhas do debug param.",`
[note]DHCPACK on 10.10.14.139 to d4:81:d7:2c:09:e1 via port3(ethernet)
FGT-SP # diagnose debug reset
FGT-SP # diagnose debug disable
FGT-SP #`);
E("sd-wan-members","The number in parentheses is the `Seq_num` that the other SD-WAN commands show.","O número entre parênteses é o `Seq_num` que os outros comandos de SD-WAN mostram.",`
FGT-SP # diagnose sys sdwan member
»Member(1): interface: port1, flags=0x0 , gateway: 10.1.1.1, priority: 1 1024, weight: 0
Member(2): interface: port2, flags=0x0 , gateway: 10.1.2.1, priority: 1 1024, weight: 0`);
E("sd-wan-health-checks","`sla_map=0x0` on port2: it's alive, but out of the SLA because of the 80 ms.","`sla_map=0x0` na port2: ela está viva, mas fora do SLA por causa dos 80 ms.",`
FGT-SP # diagnose sys sdwan health-check "Default_DNS"
Health Check(Default_DNS):
Seq(1 port1): state(alive), packet-loss(0.000%) latency(12.114), jitter(0.412) sla_map=0x1
»Seq(2 port2): state(alive), packet-loss(0.000%) latency(80.207), jitter(6.265) sla_map=0x0`);
E("sd-wan-rules-and-the-member-each-one-picked","The member with `selected` is the one carrying the traffic of this rule.","O membro com `selected` é o que leva o tráfego desta regra.",`
FGT-SP # diagnose sys sdwan service4 1
Service(1): Address Mode(IPV4) flags=0x200
  Gen(5), TOS(0x0/0x0), Protocol(0: 1->65535), Mode(sla)
  Members(2):
»    1: Seq_num(1 port1), alive, sla(0x1), cfg_order(0), selected
    2: Seq_num(2 port2), alive, sla(0x0), cfg_order(1), selected
  Src address(1):
        10.10.14.0-10.10.14.255
  Dst address(1):
        0.0.0.0-255.255.255.255`);
E("link-monitor-state","`die` or `dead` takes the static routes of that interface out of the table.","`die` ou `dead` tira da tabela as rotas estáticas daquela interface.",`
FGT-SP # diagnose sys link-monitor status ProbeMPLS
»Link Monitor: ProbeMPLS, Status: alive, Server num(1), HA state: local(alive), shared(alive)
Flags=0x1 init, Create time: Fri Nov  6 07:02:11 2026
Source interface: port1 (7)
Gateway: 10.1.1.1
Interval: 500 ms
  Peer: 8.8.8.8(8.8.8.8)
        Route: 10.1.1.2->8.8.8.8/32, gwy(10.1.1.1)
        protocol: ping, state: alive
                Latency(Min/Max/Avg): 10.211/12.585/11.362 ms
                Packet lost: 0.000%
                Fail Times(0/5)`);
E("create-a-link-monitor-probe","It starts probing as soon as you type `end`.","Ele começa a testar assim que você digita `end`.",`
FGT-SP # config system link-monitor
FGT-SP (link-monitor) # edit "ProbeMPLS"
new entry 'ProbeMPLS' added
FGT-SP (ProbeMPLS) # set srcintf port1
FGT-SP (ProbeMPLS) # set gateway-ip 10.1.1.1
FGT-SP (ProbeMPLS) # set server 8.8.8.8
FGT-SP (ProbeMPLS) # end
FGT-SP # diagnose sys link-monitor status ProbeMPLS | grep Status
»Link Monitor: ProbeMPLS, Status: alive, Server num(1), HA state: local(alive), shared(alive)`);

/* ---------- security ---------- */
E("policies-as-the-kernel-sees-them","The real IPs and ports behind the names of the objects. If the IP isn't here, the rule doesn't match it.","Os IPs e portas reais por trás dos nomes dos objetos. Se o IP não está aqui, a regra não casa com ele.",`
FGT-SP # diagnose firewall iprope list 100004 | grep -A 14 "index=12 "
policy index=12 uuid_idx=15754 action=accept
flag (8010008): redir nat master use_src pol_stats
schedule(always)
group=00100004 av=00004e20 au=00000000 split=00000000
zone(1): 9 -> zone(1): 5
»source(1): 10.10.14.0-10.10.14.255, uuid_idx=15631
dest(1): 0.0.0.0-255.255.255.255, uuid_idx=15601
service(1):
»        [6:0x0:0/(1,65535)->(443,443)] flags:0 helper:auto`);
E("move-a-rule","The IDs don't change, only the order. The new order counts for new sessions at once.","Os IDs não mudam, só a ordem. A ordem nova vale na hora para as sessões novas.",`
FGT-SP # show firewall policy | grep edit
    edit 12
    edit 905
    edit 956
FGT-SP # config firewall policy
FGT-SP (policy) # move 956 before 905
FGT-SP (policy) # end
FGT-SP # show firewall policy | grep edit
    edit 12
»    edit 956
    edit 905`);
E("check-whether-phase-1-is-up","`status: established` and `created 1/1  established 1/1` is phase 1 up.","`status: established` e `created 1/1  established 1/1` é fase 1 de pé.",`
FGT-SP # diagnose vpn ike gateway list name "VPN_DC-01"

vd: root/0
name: VPN_DC-01
version: 2
interface: wan1 5
addr: 198.51.100.1:500 -> 203.0.113.141:500
created: 4313s ago
»IKE SA: created 1/1  established 1/1  time 10/10/10 ms
IPsec SA: created 1/1  established 1/1  time 0/0/0 ms

  id/spi: 92 5639f7f8a5dc54c0/809a6c9bbd266a4b
  direction: initiator
»  status: established 4313-4313s ago = 10ms
  proposal: aes256-sha256
  lifetime/rekey: 86400/81786
  DPD sent/recv: 00000000/00000000`);
E("tunnel-summary","`1/1` is one selector, and it's up. Only `tx` climbing means the other side isn't answering.","`1/1` é um seletor, e ele está de pé. Só o `tx` subindo quer dizer que o outro lado não responde.",`
FGT-SP # get vpn ipsec tunnel summary | grep -i -f "VPN_DC-01"
»'VPN_DC-01' 203.0.113.141:0  selectors(total,up): 1/1  rx(pkt,err): 48213/0  tx(pkt,err): 51877/2`);
E("phase-2-sas-selectors-and-counters","`sa=1` is phase 2 up, and `sa=0` is down. `src` and `dst` must be mirrored on the other side.","`sa=1` é fase 2 de pé, e `sa=0` é caída. `src` e `dst` precisam estar espelhados do outro lado.",`
FGT-SP # diagnose vpn tunnel list name "VPN_DC-01"
list ipsec tunnel by names in vd 0
------------------------------------------------------
name=VPN_DC-01 ver=2 serial=2 198.51.100.1:0->203.0.113.141:0 tun_id=203.0.113.141 dst_mtu=1500 dpd-link=on
bound_if=5 lgwy=static/1 tun=intf mode=auto/1 encap=none/552 options[0228]=npu frag-rfc run_state=0
stat: rxp=48213 txp=51877 rxb=31882014 txb=28114210
dpd: mode=on-demand on=1 idle=20000ms retry=3 count=0 seqno=0
»proxyid=VPN_DC-01_P2 proto=0 sa=1 ref=3 serial=1
»  src: 0:10.1.0.0/255.255.255.0:0
»  dst: 0:10.2.0.0/255.255.255.0:0
  SA:  ref=6 options=10226 type=00 soft=0 mtu=1438 expire=38611/0B replaywin=2048`);
E("tunnel-count-per-vdom","Write down the number before the change and compare after it.","Anote o número antes da mudança e compare depois.",`
FGT-SP # diagnose vpn tunnel stat
»dev=3 tunnel=3 proxyid=3 sa=3 conc=0 up=3`);
E("debug-ike-negotiation","`no SA proposal chosen`: encryption, hash or DH group differ between the two sides.","`no SA proposal chosen`: criptografia, hash ou grupo DH diferentes entre os dois lados.",`
FGT-SP # diagnose vpn ike log filter rem-addr4 203.0.113.141
FGT-SP # diagnose debug application ike -1
FGT-SP # diagnose debug console timestamp enable
FGT-SP # diagnose debug enable
2026-12-24 10:12:01 ike V=root:0: comes 203.0.113.141:500->198.51.100.1:500, ifindex=5, vrf=0, len=464
2026-12-24 10:12:01 ike V=root:0:VPN_DC-01:41: incoming proposal:
2026-12-24 10:12:01 ike V=root:0:VPN_DC-01:41:   type=ENCR, val=AES_CBC (key_len = 128)
2026-12-24 10:12:01 ike V=root:0:VPN_DC-01:41: my proposal:
2026-12-24 10:12:01 ike V=root:0:VPN_DC-01:41:   type=ENCR, val=AES_CBC (key_len = 256)
»2026-12-24 10:12:01 ike V=root:0:VPN_DC-01:41: no SA proposal chosen`);
E("flush-phase-2-sas","Phase 2 falls and comes back with the next packet. Phase 1 stays up.","A fase 2 cai e volta com o próximo pacote. A fase 1 continua de pé.",`
FGT-SP # diagnose vpn tunnel flush "VPN_DC-01"
FGT-SP # get vpn ipsec tunnel summary | grep "VPN_DC-01"
»'VPN_DC-01' 203.0.113.141:0  selectors(total,up): 1/0  rx(pkt,err): 48213/0  tx(pkt,err): 51877/2
FGT-SP # get vpn ipsec tunnel summary | grep "VPN_DC-01"
»'VPN_DC-01' 203.0.113.141:0  selectors(total,up): 1/1  rx(pkt,err): 48216/0  tx(pkt,err): 51881/2`);
E("reset-phase-1","A small `created` proves that phase 1 was negotiated again.","Um `created` pequeno prova que a fase 1 foi negociada de novo.",`
FGT-SP # diagnose vpn ike gateway list name "VPN_DC-01" | grep created:
created: 4313s ago
FGT-SP # diagnose vpn ike gateway clear name "VPN_DC-01"
FGT-SP # diagnose vpn ike gateway list name "VPN_DC-01" | grep created:
»created: 3s ago`);
E("list-dial-up-instances","Each connected client gets the phase 1 name plus a number. That is the name the next commands take.","Cada cliente conectado recebe o nome da fase 1 mais um número. É esse nome que os próximos comandos recebem.",`
FGT-SP # diagnose vpn tunnel dialup-list VPN_RA
»name=VPN_RA_0 ver=2 198.51.100.1:4500->198.51.100.7:4500
name=VPN_RA_1 ver=2 198.51.100.1:4500->192.0.2.44:4500`);
E("inspect-one-client-instance","The user, the assigned IP and how long the client has been connected.","O usuário, o IP entregue e há quanto tempo o cliente está conectado.",`
FGT-SP # diagnose vpn ike gateway list name "VPN_RA_0"

vd: root/0
name: VPN_RA_0
version: 2
interface: wan1 5
addr: 198.51.100.1:4500 -> 198.51.100.7:4500
created: 1013s ago
»eap-user: jdoe
»assigned IPv4 address: 10.212.134.200/255.255.255.255
IKE SA: created 1/1  established 1/1  time 190/190/190 ms
IPsec SA: created 1/1  established 1/1  time 0/0/0 ms`);
E("debug-a-dial-up-phase-1-by-name","Phase 1 is fine and the login fails: the problem is user, password or group.","A fase 1 está certa e o login falha: o problema é usuário, senha ou grupo.",`
FGT-SP # diagnose vpn ike log filter name VPN_RA
FGT-SP # diagnose debug application ike -1
FGT-SP # diagnose debug console timestamp enable
FGT-SP # diagnose debug enable
2026-12-24 10:12:01 ike V=root:0:VPN_RA:58: responder received AUTH msg
2026-12-24 10:12:01 ike V=root:0:VPN_RA:58: responder preparing EAP identity request
2026-12-24 10:12:02 ike V=root:0:VPN_RA:58: received EAP message
»2026-12-24 10:12:02 ike V=root:0:VPN_RA:58 EAP 1284713 result FNBAM_DENIED
2026-12-24 10:12:02 ike V=root:0:VPN_RA:58: EAP failed for user "jdoe"`);
E("disconnect-one-dial-up-client","Only that client falls. The others stay connected.","Só aquele cliente cai. Os outros continuam conectados.",`
FGT-SP # diagnose vpn ike gateway clear name "VPN_RA_0"
FGT-SP # get vpn ipsec tunnel summary | grep VPN_RA
»'VPN_RA_1' 192.0.2.44:4500  selectors(total,up): 1/1  rx(pkt,err): 8812/0  tx(pkt,err): 9120/0`);
E("list-logged-in-users","The `Index` is what you use to drop one user.","O `Index` é o que você usa para derrubar um usuário.",`
FGT-SP # execute vpn sslvpn list
SSL-VPN Login Users:
 Index   User    Group     Auth Type   Timeout   From           HTTP in/out   HTTPS in/out
»0       jdoe    GRP_VPN   1(1)        296       198.51.100.7   0/0           0/0

SSL-VPN sessions:
 Index   User    Group     Source IP      Duration   I/O Bytes          Tunnel/Dest IP
»0       jdoe    GRP_VPN   198.51.100.7   3012       3838502/11077721   10.212.134.200

FGT-SP # execute vpn sslvpn del-tunnel 0`);
E("live-monitor","The same list, handy to filter by user or by IP.","A mesma lista, prática para filtrar por usuário ou por IP.",`
FGT-SP # get vpn ssl monitor | grep jdoe
» 0       jdoe    GRP_VPN   1(1)        292       198.51.100.7   0/0           0/0
 0       jdoe    GRP_VPN   198.51.100.7   3016       3840112/11080934   10.212.134.200`);
E("ssl-vpn-statistics","`Max number of users` is the peak since the last reboot, not the limit of the unit.","`Max number of users` é o pico desde o último reinício, não o limite do equipamento.",`
FGT-SP # diagnose vpn ssl statistics
SSLVPN statistics (root):
------------------
Memory unit:               1
System total memory:       3801088000
SSLVPN memory margin:      380108800
SSLVPN state:              normal

»Max number of users:       47
Max number of tunnels:     45
Max number of connections: 118

Current number of users:   12`);
E("ssl-vpn-general-debug","`auth_rsp_data.result=1` is a refused login. The user exists, so check the password and the group.","`auth_rsp_data.result=1` é login recusado. O usuário existe, então confira a senha e o grupo.",`
FGT-SP # diagnose vpn ssl debug-filter src-addr4 198.51.100.7
FGT-SP # diagnose debug application sslvpn -1
FGT-SP # diagnose debug application fnbamd -1
FGT-SP # diagnose debug enable
[751:root:15]allocSSLConn:310 sconn 0x7f8c2a3000 (0:root)
[751:root:15]SSL state:SSLv3/TLS read client hello (198.51.100.7)
[751:root:15]rmt_logincheck_cb_handler:1283 user 'jdoe' has a matched local entry.
[751:root:15]two factor check for jdoe: off
»[751:root:15]fam_auth_proc_resp:1369 fnbam_auth_update_result return: 1 (denied)
[751:root:15]login_failed:405 user[jdoe],auth_type=1 failed [sslvpn_login_permission_denied]`);
E("drop-every-ssl-vpn-session","Everyone falls at once. FortiClient with auto-connect comes back on its own.","Todos caem de uma vez. O FortiClient com conexão automática volta sozinho.",`
FGT-SP # execute vpn sslvpn del-all
FGT-SP # execute vpn sslvpn list
SSL-VPN Login Users:
»
SSL-VPN sessions:`);
E("firewall-auth-list","Who the FortiGate thinks is at each IP, and in which group.","Quem o FortiGate acha que está em cada IP, e em qual grupo.",`
FGT-SP # diagnose firewall auth list

»10.10.14.139, jdoe
        type: fsso, id: 0, duration: 1174, idled: 4
        flag(814): hard fsso no_idle
        server: FSSO_CORP
        packets: in 8210 out 7922, bytes: in 7213340 out 1120983
        group_id: 3 33554433
»        group_name: GRP_INTERNET CORP/DOMAIN USERS

----- 1 listed, 0 filtered ------`);
E("local-user-and-password-debug","The LDAP server answered and denied. If it said `timeout`, the problem would be reaching the server.","O servidor LDAP respondeu e negou. Se dissesse `timeout`, o problema seria chegar até o servidor.",`
FGT-SP # diagnose debug application fnbamd -1
FGT-SP # diagnose debug enable
[1932] handle_req-Rcvd auth req 1284713 for jdoe in GRP_VPN opt=00200421 prot=11
[466] __compose_group_list_from_req-Group 'GRP_VPN', type 1
[1116] fnbamd_ldap_init-search filter is: sAMAccountName=jdoe
[1717] fnbamd_ldap_init-search base is: dc=corp,dc=example,dc=com
[517] __ldap_connect-tcps_connect(10.10.100.20) is established.
»[2965] fnbamd_ldap_result-Result for ldap svr 10.10.100.20(LDAP-CORP) is denied
»[216] fnbamd_comm_send_result-Sending result 1 (nid 0) for req 1284713, len=2128`);
E("saml-authentication-debug","The user signed in at the IdP, but the answer has no attribute that the FortiGate expects as the user name.","O usuário entrou no IdP, mas a resposta não traz o atributo que o FortiGate espera como nome de usuário.",`
FGT-SP # diagnose debug application samld -1
FGT-SP # diagnose debug application httpsd -1
FGT-SP # diagnose debug enable
samld_send_common_reply [91]:     Attr: 10, 95, 'http://schemas.microsoft.com/identity/claims/displayname' 'John Doe'
samld_send_common_reply [91]:     Attr: 11, 32, 'https://sts.windows.net/00000000-0000/'
samld_send_common_reply [120]: Sent resp: 5521, pid=313, job_id=2114.
»__samld_sp_login_resp [872]: Fail to process response message. ret=440(The profile cannot verify a signature on the message)`);
E("ssl-vpn-with-saml","The SAML answer is good, but the group doesn't match any SSL-VPN rule.","A resposta SAML está certa, mas o grupo não casa com nenhuma regra de SSL-VPN.",`
FGT-SP # diagnose vpn ssl debug-filter src-addr4 198.51.100.7
FGT-SP # diagnose debug application samld -1
FGT-SP # diagnose debug application sslvpn -1
FGT-SP # diagnose debug enable
samld_send_common_reply [91]:     Attr: 10, 22, 'username' 'jdoe@example.com'
samld_send_common_reply [91]:     Attr: 10, 48, 'group' '7d1f0c2e-0000-0000-0000-000000000000'
[751:root:21]fsv_saml_login_response:483 Got saml username: jdoe@example.com.
»[751:root:21]fsv_saml_login_resp_cb:166 SAML group mismatch.`);
E("fsso-collector-status","`connected` is the link with the collector. It doesn't prove that the logons are arriving.","`connected` é a ligação com o collector. Não prova que os logons estão chegando.",`
FGT-SP # diagnose debug enable
FGT-SP # diagnose debug authd fsso server-status

Server Name                          Connection Status     Version               Address
-----------                          -----------------     -------               -------
»FSSO_CORP                            connected             FSSO 5.0.0325         10.10.100.21`);
E("verify-the-ems-certificate-and-connection","If it shows a certificate and asks to confirm, compare the serial with the EMS before accepting.","Se mostrar um certificado e pedir confirmação, compare o serial com o do EMS antes de aceitar.",`
FGT-SP # execute fctems verify EMS01
»Server certificate already verified.
FGT-SP # diagnose endpoint fctems test-connectivity EMS01
»Connection test was successful:`);
E("ems-connector-debug","`auth failure` is the FortiGate still not authorized in the EMS, under Fabric Devices.","`auth failure` é o FortiGate ainda não autorizado no EMS, em Fabric Devices.",`
FGT-SP # diagnose debug application fcnacd -1
FGT-SP # diagnose debug console timestamp enable
FGT-SP # diagnose debug enable
2026-12-24 10:12:01 [ec_ems_context_submit_work:414] Call submitted successfully.
        obj-id: 0, desc: REST API to get EMS Serial Number., entry: api/v1/system/serial_number.
»2026-12-24 10:12:01 [ec_daemon_submit_ems_call:42] EMS01: auth failure`);
E("ztna-endpoint","The endpoint is known and online. The EMS serial must be the one your rules use.","O endpoint é conhecido e está online. O serial do EMS precisa ser o que as suas regras usam.",`
FGT-SP # diagnose endpoint ec-shm list 10.10.12.68
Record 0:
                IP Address = 10.10.12.68
                MAC Address = d4:81:d7:2c:09:e1
                VDOM = root (0)
                EMS serial number: FCTEMS0000109188
                Quarantined: no
»                Online status: online
»                Registration status: registered`);
E("ztna-tags","The client's IP has to be under the tag that the rule asks for.","O IP do cliente precisa estar embaixo da tag que a regra pede.",`
FGT-SP # diagnose firewall dynamic list
List all dynamic addresses:
FCTEMS0000109188_all_registered_clients: ID(51)
        ADDR(10.10.12.68)
        ADDR(10.10.12.71)
»FCTEMS0000109188_COMPLIANT: ID(78)
»        ADDR(10.10.12.71)`);
E("ztna-wad-debug","Policy 0 is a denial: the client's tags don't match the ZTNA rule.","Policy 0 é negação: as tags do cliente não casam com a regra ZTNA.",`
FGT-SP # diagnose wad filter src 198.51.100.7
FGT-SP # diagnose wad debug enable category all
FGT-SP # diagnose wad debug enable level verbose
FGT-SP # diagnose debug enable
[V][p:290][s:48210][r:1] wad_vs_proxy_match_vhost: matched vhost(_def_virtual_host_)
[V][p:290][s:48210][r:1] wad_vs_proxy_match_gwy: matched gwy(1:https)
»[V][p:290][s:48210][r:1] wad_http_req_policy_set: match policy-id=0`);
E("fortiguard-rating-servers-and-connectivity","Low `RTT` and `Curr Lost` at zero are healthy. `F` in the flags is a server that failed.","`RTT` baixo e `Curr Lost` zerado são saudáveis. `F` nas flags é servidor que falhou.",`
FGT-SP # diagnose debug rating
Locale       : english

Service      : Web-filter
Status       : Enable
License      : Contract

Num. of servers : 2
Protocol        : https
Port            : 443
Anycast         : Enable

-=- Server List (Thu Dec 24 10:12:01 2026) -=-

IP                Weight    RTT Flags  TZ   FortiGuard-requests  Curr Lost  Total Lost
»173.243.140.16         0     14 DI      0                18422          0          12
12.34.97.18           20    131 F      -5                   41         41          41`);
E("web-filter-service-status","`License: Expired` makes every category lookup fail.","`License: Expired` faz toda consulta de categoria falhar.",`
FGT-SP # get webfilter status | grep -i "service\\|status\\|license"
Service      : Web-filter
Status       : Enable
»License      : Contract`);
E("update-debug","It connects and installs. An error right after `Trying FDS` is a blocked port 443 or DNS.","Ele conecta e instala. Erro logo depois de `Trying FDS` é porta 443 bloqueada ou DNS.",`
FGT-SP # diagnose debug application update -1
FGT-SP # diagnose debug enable
FGT-SP # execute update-now
upd_daemon[1948]-Received update now request
do_update[688]-Starting now UPDATE (final try)
upd_comm_connect_fds[457]-Trying FDS 173.243.140.6:443
[116] __ssl_cert_ctx_load: Added cert /etc/cert/factory/root_Fortinet_Factory.cer
»upd_install_pkg[1413]-FLDB002 is up-to-date
»do_update[719]-UPDATE successful`);
E("web-filter-category-in-the-logs","`catdesc` is the category and `profile` is the web filter that decided.","`catdesc` é a categoria e `profile` é o web filter que decidiu.",`
FGT-SP # execute log filter category utm-webfilter
FGT-SP # execute log filter field srcip 10.10.12.68
FGT-SP # execute log display
312 logs found.
10 logs returned.

»1: date=2026-12-24 time=10:11:52 logid="0316013056" type="utm" subtype="webfilter" eventtype="ftgd_blk" level="warning" policyid=12 srcip=10.10.12.68 dstip=142.250.219.14 hostname="www.youtube.com" profile="CORP-WEB" action="blocked" msg="URL belongs to a denied category in policy" catdesc="Streaming Media and Download"`);
E("find-an-fqdn-in-firewall-objects","The IPs in `ADDR` are the ones the rule uses now.","Os IPs em `ADDR` são os que a regra usa agora.",`
FGT-SP # diagnose firewall fqdn list | grep -i -f youtube
List all FQDN:
»*.youtube.com: ID(48) ADDR(142.250.219.14) ADDR(142.250.219.46)
www.youtube.com: ID(49) ADDR(142.250.219.14)`);
E("show-web-filter-profiles","Each `edit` is a category number. `block` is explicit, and what isn't listed follows the default.","Cada `edit` é o número de uma categoria. `block` é explícito, e o que não está na lista segue o padrão.",`
FGT-SP # show webfilter profile "CORP-WEB"
config webfilter profile
    edit "CORP-WEB"
        config web
»            set urlfilter-table 3
        end
        config ftgd-wf
            config filters
                edit 1
                    set category 25
»                    set action block
                next
            end
        end
    next
end`);
E("check-the-generated-id","`edit 0` created the table with the next free number: 3.","O `edit 0` criou a tabela com o próximo número livre: 3.",`
FGT-SP # show webfilter urlfilter
config webfilter urlfilter
»    edit 3
        set name "RAVPN-WEB"
        config entries
            edit 1
                set url "*.example.com"
                set type wildcard
            next
        end
    next
end`);
E("create-a-url-filter-table","Without `set action`, the entry blocks. Use `exempt` or `allow` to release a site.","Sem `set action`, a entrada bloqueia. Use `exempt` ou `allow` para liberar um site.",`
FGT-SP # config webfilter urlfilter
FGT-SP (urlfilter) # edit 0
new entry '0' added
FGT-SP (0) # set name "RAVPN-WEB"
FGT-SP (0) # config entries
FGT-SP (entries) # edit 1
new entry '1' added
FGT-SP (1) # set url "*.example.com"
FGT-SP (1) # set type wildcard
»FGT-SP (1) # set action block
FGT-SP (1) # next
FGT-SP (entries) # end
FGT-SP (0) # next
FGT-SP (urlfilter) # end`);
E("attach-the-table-to-a-profile","The table only counts after it's in a profile, and the profile in a rule.","A tabela só vale depois de estar em um perfil, e o perfil em uma regra.",`
FGT-SP # config webfilter profile
FGT-SP (profile) # edit "RAVPN-WEB"
FGT-SP (RAVPN-WEB) # config web
»FGT-SP (web) # set urlfilter-table 3
FGT-SP (web) # end
FGT-SP (RAVPN-WEB) # next
FGT-SP (profile) # end`);
E("av-ips-and-app-control-versions","Look at the contract date and the result of the last attempt.","Olhe a data do contrato e o resultado da última tentativa.",`
FGT-SP # diagnose autoupdate versions | grep -A 6 "IPS Attack Engine"
IPS Attack Engine
---------
Version: 7.00579 signed
»Contract Expiry Date: Tue Jun 30 2027
Last Updated using manual update on Fri May 23 21:14:00 2025
Last Update Attempt: Thu Dec 24 09:40:12 2026
»Result: No Updates`);
E("ips-bypass","It's a switch: each run flips the state. Leave it on `disable` when you finish.","É um interruptor: cada execução inverte o estado. Deixe em `disable` quando terminar.",`
FGT-SP # diagnose test application ipsmonitor 5
»bypass: enable
FGT-SP # diagnose test application ipsmonitor 5
»bypass: disable`);
E("ips-restart","The PIDs change, and inspection resumes in seconds.","Os PIDs mudam, e a inspeção volta em segundos.",`
FGT-SP # diagnose sys process pidof ipsengine
341
342
FGT-SP # diagnose test application ipsmonitor 99
FGT-SP # diagnose sys process pidof ipsengine
»20611
»20612`);

/* ---------- management ---------- */
E("filter-logs-by-field-before-displaying","`policyid=0` with `action=\"deny\"` is the implicit deny.","`policyid=0` com `action=\"deny\"` é a negação implícita.",`
FGT-SP # execute log filter category traffic
FGT-SP # execute log filter field dstport 443
FGT-SP # execute log display
1842 logs found.
10 logs returned.

»1: date=2026-12-24 time=10:12:01 logid="0000000013" type="traffic" subtype="forward" level="notice" srcip=10.10.14.139 srcport=52144 srcintf="port3" dstip=203.0.113.32 dstport=443 dstintf="wan1" policyid=0 proto=6 action="deny" service="HTTPS"`);
E("reset-log-filters","An old filter is the usual reason for `0 logs found`.","Um filtro antigo é o motivo mais comum de `0 logs found`.",`
FGT-SP # execute log display
»0 logs found.
FGT-SP # execute log filter reset
FGT-SP # execute log display
»48213 logs found.
10 logs returned.`);
E("faz-test-connectivity","`registered` and `allow` are healthy. `unregistered` still has to be authorized on the FortiAnalyzer.","`registered` e `allow` são saudáveis. `unregistered` ainda precisa ser autorizado no FortiAnalyzer.",`
FGT-SP # execute log fortianalyzer test-connectivity
FortiAnalyzer Host Name: FAZ-01
FortiAnalyzer Adom Name: root
FortiGate Device ID: FG100FTK00000001
»Registration: registered
»Connection: allow
Adom Disk Space (Used/Allocated): 26318669B/53687091200B
Log: Tx & Rx (2 logs received since 10:11:40 12/24/26)
IPS Packet Log: Tx & Rx
Content Archive: Tx & Rx
Quarantine: Tx & Rx`);
E("fgtlogd-status","`state=connected` and `Log is allowed` mean the logs are going out.","`state=connected` e `Log is allowed` querem dizer que os logs estão saindo.",`
FGT-SP # diagnose test application fgtlogd 1
faz: global , enabled
»        server=10.10.100.40, realtime=3, ssl=1, state=connected
»        server_log_status=Log is allowed.,
        src=, mgmt_name=FGh_Log_root_10.10.100.40, reliable=0, sni_prefix_type=none
        server: global, id=0, ready=1, name=10.10.100.40 addr=10.10.100.40:514
        oftp-state=connected`);
E("syslog-server-settings","Check the server, the port and the source IP the server will see.","Confira o servidor, a porta e o IP de origem que o servidor vai ver.",`
FGT-SP # get log syslogd setting
status              : enable
»server              : 10.10.100.60
mode                : udp
»port                : 514
facility            : local7
source-ip           :
format              : default`);
E("generate-test-logs","One log of each kind goes to every enabled destination.","Um log de cada tipo vai para todos os destinos ligados.",`
FGT-SP # diagnose log test
»generating a system event message with level - warning
generating an infected virus message with level - warning
generating a blocked virus message with level - warning
generating a URL block message with level - warning
generating a DLP message with level - warning
generating an IPS log message
generating an application control message with level - information
generating an allowed traffic message with level - notice`);
E("logging-daemon-debug","Each `_send_queue_item` is a batch of logs leaving.","Cada `_send_queue_item` é um lote de logs saindo.",`
FGT-SP # diagnose debug application fgtlogd -1
FGT-SP # diagnose debug console timestamp enable
FGT-SP # diagnose debug enable
<2026> __on_connect()-1620: oftp is ready.
»<2026> __on_connect()-1621: status connected for global-faz.
<2026> _send_queue_item()-555: type=3, cat=0, logcount=1, len=1037
<2026> _send_queue_item()-555: type=3, cat=0, logcount=1, len=1033`);
E("faz-connected-devices","A device missing from this list isn't connected now, even if the GUI still shows it.","Equipamento que não está nesta lista não está conectado agora, mesmo que a GUI ainda mostre.",`
FAZ-01 # diagnose test application oftpd 3
DEVICE              HOSTNAME        IP              UPTIME      IDLE
»FG100FTK00000001    FGT-SP          10.10.99.1      5d02h11m    1s
FG100FTK00000007    FGT-RJ          10.30.0.1       5d02h10m    3s`);
E("faz-lograte","Logs per second. Zero in the three averages: nobody is sending.","Logs por segundo. Zero nas três médias: ninguém está enviando.",`
FAZ-01 # diagnose fortilogd lograte
»last 5 seconds: 412.6, last 30 seconds: 398.1, last 60 seconds: 401.7`);
E("faz-lograte-device","FGT-RJ went quiet in the last hour. The daily average shows that it used to send.","O FGT-RJ ficou mudo na última hora. A média do dia mostra que ele enviava.",`
FAZ-01 # diagnose fortilogd lograte-device
Logs per second
Totals                    Last Hour       Day      Week
-------------------------------------------------------
        FG100FTK00000001:    398.12    371.40    366.91
»        FG100FTK00000007:      0.00     22.18     24.03`);
E("faz-lograte-adom","The same rate, by ADOM.","A mesma taxa, por ADOM.",`
FAZ-01 # diagnose fortilogd lograte-adom root
                                        Logs Per Second
               Adom Name       Last 5sec      Last 30sec      Last 60sec
--------------------------------------------------------------------------
»                    root          412.60          398.10          401.70`);
E("faz-rebuild-status","Run it again after a while to work out how long is left.","Rode de novo depois de um tempo para calcular quanto falta.",`
FAZ-01 # diagnose sql status rebuild-db
»Rebuilding log SQL database has been processed 40%.`);
E("faz-migrate-status","While a migration is running, don't start a rebuild.","Enquanto houver migração em andamento, não comece um rebuild.",`
FAZ-01 # diagnose sql status migrate-db
»Migrating log SQL database has been processed 72%.`);
E("faz-sqllogd-file","Two runs with a minute between them. The file changed, so it's moving.","Duas execuções com um minuto de intervalo. O arquivo mudou, então está andando.",`
FAZ-01 # diagnose test application sqllogd 4 | grep tlog
»FG100FTK00000001 root tlog.1798085400.log.gz
FAZ-01 # diagnose test application sqllogd 4 | grep tlog
»FG100FTK00000001 root tlog.1798086000.log.gz`);
E("faz-db-size","Compare with the ADOM quota. Close to it, the oldest logs leave the database.","Compare com a cota do ADOM. Perto dela, os logs mais antigos saem do banco.",`
FAZ-01 # diagnose sql show db-size
»Total DB Size: 335.1GB`);
E("faz-sql-process","The same query running for a long time is what is holding the others.","A mesma consulta rodando há muito tempo é o que está segurando as outras.",`
FAZ-01 # diagnose sql process list
pid    state    duration   query
»2114   active   00:41:12   SELECT ... FROM "FGT-tlog" ...
2290   idle     00:00:03`);
E("faz-rebuild-start-time","Only logs after this date go into the database. The older ones stay archived on disk.","Só os logs depois desta data entram no banco. Os mais antigos continuam arquivados no disco.",`
FAZ-01 # config system sql
(sql)# set start-time 00:00 2026/09/01
»Important: This command will set sql database start time to 00:00 2026/Sep/01!
Do you want to continue? (y/n)y
(sql)# end`);
E("faz-rebuild-adom","No reboot. The logs of this ADOM come back gradually. Not available on 7.6.","Sem reinício. Os logs deste ADOM voltam aos poucos. Não existe na 7.6.",`
FAZ-01 # execute sql-local rebuild-adom root
Rebuild log SQL database of ADOM 'root' has been requested.
This operation will remove the log SQL database for ADOM 'root' and rebuild from log data.
Do you want to continue? (y/n)y
»Request to rebuild ADOM 'root' submitted successfully.
FAZ-01 # diagnose sql status rebuild-adom
»root             percent: 52% bg-rebuild:Yes start:"Thu 2026_12_24 10:12:01"`);
E("faz-rebuild-metadb","It rebuilds only the metadata, not the logs. Much faster than rebuild-db.","Refaz só os metadados, não os logs. Bem mais rápido que o rebuild-db.",`
FAZ-01 # execute sql-local rebuild-metadb
»Do you want to continue? (y/n)y`);
E("faz-rebuild-db","The FortiAnalyzer reboots, and only then the rebuild starts. Until 100%, FortiView and reports are incomplete.","O FortiAnalyzer reinicia, e só então o rebuild começa. Até 100%, FortiView e relatórios ficam incompletos.",`
FAZ-01 # execute sql-local rebuild-db
Rebuild the entire log SQL database has been requested.
»This operation will remove the log SQL database and rebuild from log data.
»This operation will also reboot the device.
Do you want to continue? (y/n)y

FAZ-01 # diagnose sql status rebuild-db
Rebuilding log SQL database has been processed 5%.`);
E("faz-partitions","The data disk must be listed. If it's missing, the unit isn't seeing the disk.","O disco de dados precisa estar na lista. Se faltar, o equipamento não está enxergando o disco.",`
FAZ-01 # diagnose system print partitions
major minor  #blocks    name    fstype
 254     0    4199424   vda
 254     1    1048576   vda1    ext3
»254    16   83886080   vdb`);
E("faz-klog","`I/O error` or `EXT4-fs error` point to the disk. Open a ticket before a rebuild.","`I/O error` ou `EXT4-fs error` apontam para o disco. Abra um chamado antes de um rebuild.",`
FAZ-01 # diagnose debug klog
<6>EXT4-fs (dm-0): mounted filesystem with ordered data mode
»<3>end_request: I/O error, dev sdb, sector 1953525168
»<2>EXT4-fs error (device dm-0): ext4_find_entry:1455: inode #2: comm sqllogd: reading directory lblock 0`);
E("faz-fsck","It reboots and checks the disk before starting. On a large disk this takes hours.","Ele reinicia e verifica o disco antes de subir. Em disco grande isso leva horas.",`
FAZ-01 # diagnose system fsck harddisk
This operation will check and repair the file system, then reboot the system.
»Do you want to continue? (y/n)y`);
E("fmg-status-on-fgt","`Handshake` with `Unknown` is the FortiGate waiting for authorization on the FortiManager.","`Handshake` com `Unknown` é o FortiGate esperando autorização no FortiManager.",`
FGT-SP # diagnose fdsm central-mgmt-status
»Connection status: Up
»Registration status: Registered
Serial: FMG-VM0000000001`);
E("fmg-port-541","Port open. Without `Connected`, look for a firewall or route in between.","Porta aberta. Sem o `Connected`, procure um firewall ou uma rota no caminho.",`
FGT-SP # execute telnet 10.10.100.50 541
Trying 10.10.100.50...
»Connected to 10.10.100.50.`);
E("fgfmd-debug","`reply 200` is the FortiManager accepting the FortiGate.","`reply 200` é o FortiManager aceitando o FortiGate.",`
FGT-SP # diagnose debug application fgfmd -1
FGT-SP # diagnose debug enable
FGFMs: Create session 0x1a2b3c4d.
FGFMs: [__chg_by_fgfm_msg] set keepalive_interval: 120
FGFMs: client:send:
get auth
serialno=FG100FTK00000001
hostname=FGT-SP
FGFMs: client:
»reply 200
request=auth
serialno=FMG-VM0000000001`);
E("dvm-device-list","`conn: up` is the tunnel. `conf: out of sync` is a change made on the FortiGate that the FortiManager doesn't have.","`conn: up` é o túnel. `conf: out of sync` é mudança feita no FortiGate que o FortiManager não tem.",`
FMG-01 # diagnose dvm device list
--- There are currently 2 devices/vdoms managed ---

TYPE            OID    SN                HA  IP          NAME            ADOM  IPS  FIRMWARE
fmgfaz-managed  223    FG100FTK00000011  -   10.41.0.1   FGT-BRANCH-01   root       7.0 MR4 (2795)
»        |- STATUS: dev-db: modified; conf: in sync; cond: pending; dm: retrieved; conn: up
        |- vdom:[3]root flags:0 adom:root pkg:[imported]BRANCHES
fmgfaz-managed  231    FG100FTK00000012  -   10.42.0.1   FGT-BRANCH-02   root       7.0 MR4 (2795)
»        |- STATUS: dev-db: not modified; conf: out of sync; cond: unknown; dm: autoupdated; conn: down
        |- vdom:[3]root flags:0 adom:root pkg:[imported]BRANCHES
--- End device list ---`);
E("reclaim-tunnel","The FortiManager calls the FortiGate back. In a few seconds `conn` should be `up`.","O FortiManager chama o FortiGate de volta. Em alguns segundos o `conn` deve ficar `up`.",`
FMG-01 # execute fgfm reclaim-dev-tunnel FGT-BRANCH-01
FMG-01 # diagnose dvm device list FGT-BRANCH-01 | grep STATUS
»        |- STATUS: dev-db: not modified; conf: in sync; cond: OK; dm: retrieved; conn: up`);
E("fgfmsd-debug","The FortiManager side of the same conversation, for one device only.","O lado do FortiManager da mesma conversa, só de um equipamento.",`
FMG-01 # diagnose debug application fgfmsd 255 FGT-BRANCH-01
FMG-01 # diagnose debug timestamp enable
FMG-01 # diagnose debug enable
2026-12-24 10:12:01 FGFMs(FGT-BRANCH-01-10.41.0.1): server:
get auth
serialno=FG100FTK00000011
hostname=FGT-BRANCH-01
2026-12-24 10:12:01 FGFMs(FGT-BRANCH-01-10.41.0.1): server:send:
»reply 200
request=auth`);

E("fac-ldap-user-filter","One entry back is the right user. An empty list: wrong name, or the user is outside the Base DN of the LDAP server.","Um registro de volta é o usuário certo. Lista vazia: nome errado, ou o usuário está fora do Base DN do servidor LDAP.",`
(&(objectCategory=Person)(sAMAccountName=ppaiva))

»CN=ppaiva,OU=Users,DC=corp,DC=example,DC=com
    sAMAccountName: ppaiva
    mail: ppaiva@example.com`);
E("fac-authentication-restart","Test a real login 2 minutes later, from the FortiGate itself.","Teste um login real 2 minutos depois, direto do FortiGate.",`
FAC-01 # diagnose authentication restart

FGT-SP # diagnose test authserver radius FAC-01 pap ppaiva ********
»authenticate 'ppaiva' against 'pap' succeeded, server=primary assigned_rad_session_id=1284713 session_timeout=0 secs!`);
E("fac-web-restart","The SSH session doesn't fall. Reload the GUI after about a minute.","A sessão SSH não cai. Recarregue a GUI depois de cerca de um minuto.",`
FAC-01 # diagnose web restart

$ curl -kI https://10.10.100.35/
»HTTP/1.1 302 Found`);

/* ---------- automation ---------- */
E("debug-a-stitch-that-doesnt-fire","The stitch fired and ran its script. If nothing appears after the event, the trigger didn't match.","O stitch disparou e rodou o script. Se nada aparece depois do evento, o gatilho não casou.",`
FGT-SP # diagnose debug reset
FGT-SP # diagnose debug application autod -1
FGT-SP # diagnose debug enable
FGT-SP # diagnose automation test ADMIN-LOGIN
»automation test is done. stitch:ADMIN-LOGIN
2026-12-24 10:12:01 __cli_script_close()-121: cli script:
autod.6
output:
»########## script name: autod.6, offset: 354##########`);
E("show-an-ipsec-psk-in-plain-text","Opened in the browser where you're logged in to the GUI. The key is in `psksecret`.","Aberto no navegador em que você está logado na GUI. A chave está em `psksecret`.",`
https://192.168.1.99:443/api/v2/cmdb/vpn.ipsec/phase1-interface/VPN_DC-01?plain-text-password=1

{
  "http_method":"GET",
  "results":[
    {
      "name":"VPN_DC-01",
      "interface":"wan1",
      "remote-gw":"203.0.113.141",
»      "psksecret":"example-key-only"
    }
  ],
  "status":"success"
}`);
})();
