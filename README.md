<p align="center">
  <a href="https://ojuanalves.github.io/CLI-Assistant/"><img src="img/robot.webp" width="420" alt="CLI Assistant robot"></a>
</p>

# CLI Assistant

A FortiGate is dropping traffic, somebody is waiting on the call, and you know the command exists but not how it's written. This page is for that moment.

It has about 170 troubleshooting commands for FortiGate, FortiAnalyzer, FortiManager and FortiAuthenticator. You fill in the IP, copy, paste. The explanations come in English or Portuguese.

**Open it here: https://ojuanalves.github.io/CLI-Assistant/**

## Read the impact scale first

Some of these commands only read information. Others drop every session on the box. They can look almost the same when you're in a hurry, so each one is marked with a level:

| Level | What can happen | When to run it |
| --- | --- | --- |
| None | It only reads | Any time |
| Low | Long output, or a filtered capture | Any time, and stop it when you're done |
| Medium | Uses CPU | Outside peak hours |
| High | Cuts a flow, a user or a tunnel | With a change request |
| Outage | Takes down a service or the whole unit | In a maintenance window |

## Finding things

Type what you remember. Short forms work (`di sys top`), and so do most typos.

You can also paste addresses straight into the search. `10.50.60.10 192.168.99.100 5443 VLAN_10` gives you the iprope lookup, the sniffer and the debug flow already filled in, because it reads the last number as the destination port and `VLAN_10` as the interface. It copes with lines copied from a sniffer or a log, and with addresses typed badly.

Every command has a sample session, so you know what the output should look like and which line matters. If traffic crosses more than one device, there's a small drawing of the path too.

## Notes

There's a notepad for the ticket you're working on. Select an IP inside a note and it offers the commands for that address.

Notes stay encrypted in your own browser. The page has no server behind it and no tracking. The only thing that leaves is a Whois lookup, which opens ipinfo.io in another tab if you click it.

## Running your own copy

Download the folder and open `index.html`. It works offline and there's nothing to install.

If you want to change something, the commands are in `commands/`, one file per menu. The sample sessions are in `commands/examples.js` and the drawings in `commands/drawings.js`. The code that reads addresses and ports is `js/reader.js`. The rest of `js/` and `css/` is the page itself.

## Before you blame the page

The commands come from public sources, and this is a non-profit project. Firmware versions differ, so check Fortinet's documentation for yours and test before you touch production.

Only run them on equipment you've been authorized to work on. Some interrupt traffic or take a unit offline, and the author isn't responsible for damage caused by running them without that authorization. The levels above are a reference. They don't replace your judgment or your change process.

This project isn't affiliated with or endorsed by Fortinet. Fortinet, FortiGate, FortiOS, FortiAnalyzer, FortiManager and FortiAuthenticator are trademarks of Fortinet, Inc.
