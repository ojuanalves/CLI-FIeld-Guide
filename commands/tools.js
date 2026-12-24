/* Tools menu: IPsec Orchestrator. The form is in js/tunnel.js and the commands in js/ipsec.js */
(window.GUIDE=window.GUIDE||[]).unshift({
 "id": "tools",
 "t": ["Tools","Ferramentas"],
 "c": [
  {
   "id": "ipsec-orchestrator",
   "t": ["IPsec Orchestrator","IPsec Orchestrator"],
   "d": [
    "Fill in one tunnel and get the commands of every side, matched to each FortiOS version.",
    "Preencha um túnel e receba os comandos de cada lado, de acordo com a versão do FortiOS."
   ],
   "s": [
    {
     "id": "ipsec-builder",
     "t": ["Build the tunnel","Montar o túnel"],
     "c": [
      {
       "id": "ipsec-tunnel-builder",
       "lv": 3,
       "t": ["IPsec tunnel builder","Montador de túnel IPsec"],
       "i": ["Creates a tunnel, routes and policies.","Cria um túnel, rotas e políticas."],
       "d": ["Site to site, dial-up, ADVPN hub and spoke, or FortiClient. Phase 1, phase 2, routes and policies for both sides.","Site to site, dial-up, hub and spoke com ADVPN ou FortiClient. Fase 1, fase 2, rotas e políticas dos dois lados."],
       "x": [{"v":"","l":["config vpn ipsec phase1-interface","config vpn ipsec phase2-interface"]}]
      }
     ],
     "ic": "f-ipsec-vpn"
    }
   ],
   "ic": "f-orchestration"
  }
 ],
 "ic": "f-auto-configuration"
});
