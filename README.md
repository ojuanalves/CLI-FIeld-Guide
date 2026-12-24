<p align="center">
  <a href="https://ojuanalves.github.io/CLI-Assistant/"><img src="img/robot.webp" width="420" alt="CLI Assistant robot"></a>
</p>

# CLI Assistant

CLI commands for FortiGate, FortiAnalyzer, FortiManager and FortiAuthenticator, ready to copy. Each one says what it does and how much it can affect your environment, in English and Portuguese.

Live page: https://ojuanalves.github.io/CLI-Assistant/

## What is in each folder

| Folder | What it holds |
| --- | --- |
| `index.html` | The page itself: bar, robot, first notice |
| `commands/` | The commands, one file per menu, `examples.js` with the sample session of each command and `drawings.js` with the network drawings |
| `icons/` | Official Fortinet icons: `menu.js` for menus, `topics.js` for submenus and drawings |
| `css/` | Look: page, notes, drawings, first notice |
| `js/` | Behavior, one file per part: `reader.js` understands the addresses and ports you write, then search, notes, builders, robot, liquid glass |
| `js/effects/` | Easter egg, only downloaded when it is used |
| `fonts/`, `img/` | Inter and Geist Mono, the tab icon and the robot above |

There is nothing to build or install. Open `index.html` in a browser and it works, offline too.


## Disclaimer

All commands were collected from publicly available sources. This is a non-profit project.

Only run these commands on equipment you have been authorized to work on beforehand. Some of them interrupt traffic, drop sessions or tunnels, or take a whole unit offline. The author accepts no responsibility for any damage caused by running them in environments without prior authorization.

The impact levels are a reference and don't replace your own judgment or your change management process. Check the official documentation for your firmware version and test before touching production.

This project is not affiliated with or endorsed by Fortinet. Fortinet, FortiGate, FortiOS, FortiAnalyzer and FortiManager are trademarks of Fortinet, Inc.
