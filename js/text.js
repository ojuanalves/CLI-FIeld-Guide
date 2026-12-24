/* every text of the interface, English and Portuguese, and the reference links */
"use strict";
/* ---------- text ---------- */
var L=store.get("lang")==="pt"?1:0;
var T={
 subm:["Show or hide submenu","Mostrar ou ocultar submenu"],
 lead:["Copy-ready commands for FortiGate, FortiAnalyzer, FortiManager and FortiAuthenticator. Each one says what it does and what it does to your environment.","Comandos prontos para copiar de FortiGate, FortiAnalyzer, FortiManager e FortiAuthenticator. Cada um diz o que faz e qual o efeito no ambiente."],
 sub:["FortiOS 7.2 to 7.6","FortiOS 7.2 a 7.6"],
 search:["Search a command, symptom or IP","Busque um comando, sintoma ou IP"], hi0:["Good morning","Bom dia"], hi1:["Good afternoon","Boa tarde"], hi2:["Good evening","Boa noite"],
 sendN:["Send to notes",""], toN:["Added to notes",""], ref:["Reference",""], refP:["Official Fortinet pages. Each one opens in a new tab.","Páginas oficiais da Fortinet. Cada uma abre em uma nova aba."],
 savedP:["Saved in this browser, not encrypted","Salvo neste navegador, sem criptografia"], savedW:["Opening notes","Abrindo as notas"], sealT:["Encrypted with ML-KEM-1024 and AES-256. Nothing leaves this browser.","Criptografado com ML-KEM-1024 e AES-256. Nada sai deste navegador."],
 lockT:["Your notes stay in this browser, encrypted. No note is ever sent anywhere.","Suas notas ficam neste navegador, criptografadas. Nenhuma nota é enviada para lugar nenhum."], whoP:["Location, AS, company and provider on ipinfo.io","Localização, AS, empresa e provedor no ipinfo.io"], wipe:["Empty the list",""], wiped:["Closed notes erased","Notas fechadas apagadas"], lsU:["Bullet list",""], lsN:["Numbered list",""], lsH:["Hyphen list",""],
 lost:["The saved notes could not be decrypted. An encrypted copy was kept.","Não foi possível abrir as notas salvas. Uma cópia criptografada foi mantida."],
 shutN:["Close note","Fechar nota"], colN:["Color",""], oldN:["Closed notes",""], noPop:["The browser blocked the window. Allow pop-ups for this page.","O navegador bloqueou a janela. Permita pop-ups para esta página."], qaT:["Quick actions for ",""],
 fillQ:["fill in","preencha"], vNow:["Current","Atual"], bold:["Bold",""], ital:["Italic",""], strk:["Strikethrough",""], cut:["Cut",""], paste:["Paste",""], dlT:["Text (.txt)",""], dlM:["Markdown (.md)",""], dlN:["Download",""], noClip:["The browser did not allow reading the clipboard. Use Ctrl+V.","O navegador não permitiu ler a área de transferência. Use Ctrl+V."], whole:["Anywhere in the firewall",""], dAb:["Short form",""], dAbP:["Same command, less typing. If the CLI says it is ambiguous, type one more letter.","O mesmo comando, digitando menos. Se a CLI disser que é ambíguo, digite mais uma letra."],
 notes:["Notes","Notas"],
 theme:["Switch between light and dark theme","Alternar entre tema claro e escuro"], lang:["Mudar para português","Switch to English"],
 overview:["Overview","Visão geral"], scale:["Impact scale","Escala de impacto"],
 scaleP:["**Learn these five levels before you copy a command.** Every command here carries one. It says what can happen to the network when you press Enter. Select a level to see its commands.","**Entenda estes cinco níveis antes de copiar um comando.** Todo comando aqui traz um deles. Ele diz o que pode acontecer com a rede quando você aperta Enter. Selecione um nível para ver os comandos."],
 scaleE:["Next to a command it looks like this:","Ao lado do comando, ele aparece assim:"],
 cats:["Commands by topic","Comandos por assunto"], cmds:["commands","comandos"], cmd1:["command","comando"],
 copy:["Copy","Copiar"], copied:["Copied","Copiado"], example:["Example","Exemplo"],
 
 restore:["Restore original","Restaurar original"], 
 
 
 fill:["Fill in before copying: ","Preencha antes de copiar: "], anyway:["Copy anyway","Copiar mesmo assim"],
 clr:["No filter left in this block. `clear` will drop every session on the firewall.","Não há filtro neste bloco. O `clear` vai derrubar todas as sessões do firewall."],
 nof:["No filter filled in. This will print all traffic.","Nenhum filtro preenchido. Isso vai imprimir todo o tráfego."],
 left:["Still to fill in: ","Falta preencher: "],
 undo:["Undo","Desfazer"], 
 hiddenT:["Hidden commands","Comandos ocultos"], hiddenP:["Select one to bring it back.","Selecione um para trazer de volta."],
 best:["Best matches","Melhores resultados"], part:["Partial matches","Resultados parciais"], none:["No command found for ","Nenhum comando encontrado para "],
 noneP:["Try a shorter word or search the Fortinet KB below.","Tente uma palavra menor ou procure no KB da Fortinet abaixo."],
 kb:["Search the Fortinet KB for ","Procurar no KB da Fortinet: "], use:["Commands for ","Comandos para "],
 ipZ:["ID 0 is the implicit deny.","ID 0 é a negação implícita."],
 ipN:["Policies that require user login may not match here.","Políticas que exigem login de usuário podem não bater aqui."],
 src:["Source IP","IP de origem"], sport:["Source port","Porta origem"], dst:["Destination IP","IP de destino"], dport:["Dest. port","Porta destino"], intf:["Incoming interface","Interface de entrada"],
 grp:["User group","Grupo de usuários"], srv:["LDAP server","Servidor LDAP"],
 swap:["Swap source and destination","Inverter origem e destino"], close:["Close","Fechar"], reset:["Clear fields","Limpar campos"], proto:["Protocol","Protocolo"],
 newN:["New note","Nova nota"], note:["Note","Nota"], np:["Type anything: tickets, IPs, outputs. It is saved as you type.","Digite qualquer coisa: chamados, IPs, saídas. Salva enquanto você digita."],
 saved:["Encrypted in this browser","Criptografado neste navegador"], nosave:["This browser is blocking storage. Download the note to keep it.","O navegador está bloqueando o armazenamento. Baixe a nota para não perder."],
 dl:["Download as .txt","Baixar em .txt"], delN:["Delete note","Excluir nota"], nDel:["Note deleted","Nota excluída"], menu:["Open menu","Abrir menu"], sideH:["Hide menu","Esconder menu"], sideS:["Show menu","Mostrar menu"], optional:["optional","opcional"],
 mvN:["Move note (arrow keys work too)","Mover nota (as setas também funcionam)"], rz:["Drag to resize. Double-click to reset.","Arraste para redimensionar. Duplo clique volta ao padrão."],
 level:["Impact","Impacto"],
 hkA:["<kbd>Enter</kbd> copies, <kbd>Ctrl</kbd> shows details",""], hkB:["Hold <kbd>Ctrl</kbd> for details",""],
 dDo:["What it does",""], dHow:["How to use",""], dFx:["Effect on the environment",""], dIn:["Commands inside",""],
 dFill:["Fill in: ","Preencha: "], dEnter:["Press `Enter` to copy it and paste it in the CLI.","Aperte `Enter` para copiar e cole na CLI."], dOpen:["Open it, fill in the fields and copy.","Abra, preencha os campos e copie."],
 dRep:["Cause the problem again and read the output.","Provoque o problema de novo e leia a saída."], dStop:["When done, run `diagnose debug disable`.","Ao terminar, rode `diagnose debug disable`."], dSniff:["`Ctrl+C` ends the capture.","`Ctrl+C` encerra a captura."],
 tpYou:["You","Você"], tpOther:["Other side","Outro lado"], tpDir:["Direction","Sentido"]
};
/* names, titles and buttons stay in English; only what explains something follows the language */
var DESC={};"lead scaleP scaleE hint fill clr nof hiddenP noneP ipZ ipN np nosave noClip savedP savedW sealT lockT whoP wiped lost noPop refP dAbP hi0 hi1 hi2 lang dWhat dFill dEnter dOpen dStop dSniff dRep tpYou tpOther tpDir tpRes".split(" ").forEach(function(k){DESC[k]=1});
var t=function(k){return T[k][DESC[k]?L:0]};
var LV=[
 {n:["None","Nenhum"],d:["Read only.","Só leitura."],w:["Run at any time","Rode a qualquer hora"]},
 {n:["Low","Baixo"],d:["Filtered captures, long output, or settings that don't touch traffic.","Capturas filtradas, saídas longas ou ajustes que não afetam o tráfego."],w:["Run at any time, stop when done","Rode a qualquer hora e pare ao terminar"]},
 {n:["Medium","Médio"],d:["Broad debugs and refreshes. Uses CPU.","Debugs amplos e atualizações. Consome CPU."],w:["Avoid peak hours","Evite o horário de pico"]},
 {n:["High","Alto"],d:["Cuts a flow, user or tunnel, or changes what traffic matches.","Derruba um fluxo, usuário ou túnel, ou muda o tratamento do tráfego."],w:["Open a change request","Abra uma GMUD"]},
 {n:["Outage","Parada"],d:["Takes down a service or the whole unit.","Derruba um serviço ou o equipamento inteiro."],w:["Only in a maintenance window","Só em janela de manutenção"]}];
var meter=function(l){var s="";for(var k=0;k<5;k++)s+='<s class="'+(k<=l?"f":"")+'"></s>';return '<span class="lv l'+l+'"><i aria-hidden="true">'+s+"</i>"+LV[l].n[0]+"</span>"};

/* ---------- reference links ---------- */
var REF=[["Document Library", "https://docs.fortinet.com/product/fortigate/7.6#section-admin-guides", "f-planning", ["Administration guides, CLI reference and release notes for FortiGate", "Guias de administração, referência de CLI e release notes do FortiGate"], "docs documentation documentacao library biblioteca admin guide guia manual cli reference release notes"], ["Fortinet KB", "https://community.fortinet.com/knowledge-base", "f-guide", ["Technical and troubleshooting tips from Fortinet support", "Dicas técnicas e de troubleshooting do suporte Fortinet"], "knowledge base community artigo"], ["Upgrade Path", "https://docs.fortinet.com/upgrade-tool/fortigate", "f-updated", ["The steps between your firmware and the version you want", "Os passos entre o seu firmware e a versão desejada"], "upgrade tool firmware versao caminho"], ["FortiCloud", "https://forticloud.com", "f-central-management", ["Licenses, support tickets and cloud services", "Licenças, chamados e serviços em nuvem"], "licenca suporte ticket asset"], ["FortiGuard", "https://www.fortiguard.com/", "f-fortiguard", ["Web filter category lookup, threats and signatures", "Consulta de categoria de sites, ameaças e assinaturas"], "categoria url lookup ameaca threat"]];
var refGo=function(i){window.open(REF[i][1],"_blank","noopener")};
/* icons of the pages that have no entry in the commands files */
var X={"iprope": "f-dart-board", "overview": "f-headquarters", "impact": "f-risk-management", "home": "f-fortios", "kb": "f-fortiguard"};
