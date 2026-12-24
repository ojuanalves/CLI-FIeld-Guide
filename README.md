<p align="center">
  <a href="https://ojuanalves.github.io/CLI-Assistant/"><img src="img/robot.webp" width="420" alt="CLI Assistant robot"></a>
</p>

# CLI Assistant

CLI troubleshooting reference for FortiGate, FortiAnalyzer, FortiManager and FortiAuthenticator. It has about 170 commands, each with editable parameters, an impact level, a sample session and, when traffic crosses more than one device, a topology of the path. Descriptions are in English and Portuguese.

**https://ojuanalves.github.io/CLI-Assistant/**

## Impact scale

Every command is classified by its effect on the environment. Check the level before running it.

| Level | Effect | When to run |
| --- | --- | --- |
| None | Read only | Any time |
| Low | Filtered capture, long output, or a setting that doesn't touch traffic | Any time, stop when done |
| Medium | Broad debug or refresh, uses CPU | Outside peak hours |
| High | Cuts a flow, a user or a tunnel, or changes what traffic matches | Change request |
| Outage | Takes down a service or the whole unit | Maintenance window |

## Coverage

| Menu | Topics |
| --- | --- |
| Tools | IPsec Orchestrator |
| Diagnostics | Debug flow, iprope lookup, packet sniffer, sessions, ping and traceroute |
| System | Status, interfaces and hardware, sudo, HA, upgrade snapshot and compare, firmware upgrade |
| Network | Routing (static, BGP, OSPF), ARP, NAT, DNS, DHCP, SD-WAN |
| Security | Firewall policy, IPsec and SSL VPN, authentication (LDAP, SAML, FSSO, EMS, ZTNA), web filter, logging |
| Management | FortiAnalyzer, FortiManager, FortiAuthenticator |
| Automation | Automation stitches, REST API |

## IPsec Orchestrator

Generates the CLI configuration of an IPsec tunnel for both ends from one form. Values that must match (proposal, DH, key, IDs, selectors) come from a single field.

| Item | Supported |
| --- | --- |
| Topologies | Site to site, dial-up, hub and spoke with ADVPN and BGP, FortiClient |
| FortiOS | 7.0, 7.2, 7.4, 7.6 and 8.0, chosen per side |
| Output | Addresses, phase 1, phase 2, routes, policies, BGP, and the commands to verify the tunnel |
| Import | Output of `show vpn ipsec phase1-interface` and `phase2-interface` |

Pre-shared keys are generated with `crypto.getRandomValues`. The key stays in memory and is never written to browser storage or to the notes.

## Search

The search accepts command names, abbreviations (`di sys top`), keywords and addresses. Addresses are parsed into a flow:

| Input | Parsed as |
| --- | --- |
| `10.50.60.10 192.168.99.100 5443 VLAN_10` | source, destination, destination port, interface |
| `10.50.60.10 192.168.99.100 51000 5443 6 VLAN_10` | source, destination, source port, destination port, protocol, interface |
| `10.50.60.10:51000 -> 192.168.99.100:443` | debug flow and session list format |
| `10.50.60.10.51000 -> 192.168.99.100.443` | sniffer format |
| `srcip=... srcport=... dstip=... dstport=...` | log format |
| `10.50.60.10 8.8.8.8 443 group VPN_Users` | flow with user group, for iprope lookup |

The result is a set of filled-in commands: iprope lookup, sniffer, debug flow, session filter and route lookup. Defanged addresses (`10[.]50[.]60[.]10`) are also accepted.

## Notes and privacy

- Notes are stored in the browser (`localStorage`), encrypted with AES-256-GCM. The key is protected with ML-KEM-1024 and HKDF.
- Selecting an address in a note offers the same commands as the search.
- There is no backend and no telemetry. The content security policy sets `connect-src 'none'`.
- The only external request is a Whois lookup on ipinfo.io, opened in a new tab when you select it.

## Repository structure

| Path | Content |
| --- | --- |
| `commands/` | Commands, one file per menu, plus `examples.js` (sample sessions) and `drawings.js` (topologies) |
| `index.html` | Entry point required by GitHub Pages. It only calls `js/start.js` |
| `js/start.js` | List of every file the page loads |
| `page/` | Page markup: bar, robot, symbols and first notice |
| `js/ipsec.js` | IPsec configuration generator and importer |
| `js/reader.js` | Parser for addresses, ports, protocols and interfaces |
| `js/`, `css/` | Interface |
| `icons/` | Fortinet icons |

Plain HTML, CSS and JavaScript, with no build step and no dependencies.

## Disclaimer

The commands were collected from public sources. Syntax and output vary by firmware version, so check the official documentation for yours and test before using them in production.

Run them only on equipment you are authorized to work on. Some interrupt traffic, drop sessions or tunnels, or take a unit offline. The author accepts no responsibility for damage caused by running them without authorization. The impact levels are a reference and don't replace your own judgment or your change management process.

This is a non-profit project, not affiliated with or endorsed by Fortinet. Fortinet, FortiGate, FortiOS, FortiAnalyzer, FortiManager and FortiAuthenticator are trademarks of Fortinet, Inc.
