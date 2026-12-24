/* Automation menu: Automation stitch, REST API */
(window.GUIDE=window.GUIDE||[]).push({
 "id": "automation",
 "t": ["Automation","Automação"],
 "c": [
  {
   "id": "automation-stitch",
   "t": ["Automation stitch","Automation stitch"],
   "d": ["Find out why a stitch doesn't fire.","Descubra por que um stitch não dispara."],
   "s": [
    {
     "id": "stitch-debug",
     "t": ["Stitch debug","Debug do stitch"],
     "c": [
      {
       "id": "debug-a-stitch-that-doesnt-fire",
       "lv": 2,
       "t": ["Debug a stitch","Debug de um stitch"],
       "i": ["Verbose while running. Traffic is untouched.","Verboso enquanto roda. O tráfego não é afetado."],
       "d": ["Shows if the trigger matched and what the action returned.","Mostra se o gatilho bateu e o que a ação retornou."],
       "x": [{"v":"","l":["diagnose debug reset","diagnose debug application autod -1","diagnose debug enable"]}],
       "e": ["Run it, then cause the event, such as an admin login.","Rode e depois provoque o evento, como um login de admin."]
      }
     ],
     "ic": "f-automation-action"
    }
   ],
   "ic": "f-fabric-automation"
  },
  {
   "id": "rest-api",
   "t": ["REST API","REST API"],
   "d": ["Calls made from a browser logged in to the GUI.","Chamadas feitas pelo navegador já logado na GUI."],
   "s": [
    {
     "id": "ipsec-psk",
     "t": ["IPsec key","Chave IPsec"],
     "c": [
      {
       "id": "show-an-ipsec-psk-in-plain-text",
       "lv": 3,
       "t": ["Show an IPsec PSK","Ver a PSK de um IPsec"],
       "i": [
        "Exposes the key in plain text. Keep it out of tickets and chats, and clear the browser history.",
        "Expõe a chave em texto puro. Não cole em chamado ou chat e limpe o histórico do navegador."
       ],
       "d": [
        "Returns the phase 1 with the key decoded. Needs a GUI login in the same browser.",
        "Retorna a fase 1 com a chave decodificada. Exige login na GUI no mesmo navegador."
       ],
       "x": [{"v":"URL","l":["https://<firewall-ip>:<admin-port>/api/v2/cmdb/vpn.ipsec/phase1-interface/<vpn-name>?plain-text-password=1"]}],
       "e": [
        "`https://192.168.1.99:443/api/v2/cmdb/vpn.ipsec/phase1-interface/VPN_DC-01?plain-text-password=1`",
        "`https://192.168.1.99:443/api/v2/cmdb/vpn.ipsec/phase1-interface/VPN_DC-01?plain-text-password=1`"
       ]
      }
     ],
     "ic": "f-pin-entry"
    }
   ],
   "ic": "f-api"
  }
 ],
 "ic": "f-optimization"
});
