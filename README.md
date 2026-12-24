# CLI Assistant

CLI commands for FortiGate, FortiAnalyzer and FortiManager, ready to copy. Each one says what it does and how much it can affect your environment, in English and Portuguese.

Live page: https://ojuanalves.github.io/CLI-FIeld-Guide/

## What is in each folder

| Folder | What it holds |
| --- | --- |
| `index.html` | The page itself: bar, robot, first notice |
| `commands/` | The commands, one file per menu, and `drawings.js` with the drawing of each example |
| `icons/` | Official Fortinet icons: `menu.js` for menus, `topics.js` for submenus and drawings |
| `css/` | Look: page, notes, drawings, first notice |
| `js/` | Behavior, one file per part: search, notes, builders, robot, liquid glass |
| `js/effects/` | Easter egg, only downloaded when it is used |
| `fonts/`, `img/` | Inter and Geist Mono, and the tab icon |

There is nothing to build or install. Open `index.html` in a browser and it works, offline too.

`Publish on GitHub Pages.bat` sends the whole folder to this repository and waits for the site to update. `files.txt` lists what the page needs, so nothing is sent while a file is still missing.

## Disclaimer

All commands were collected from publicly available sources. This is a non-profit project.

Only run these commands on equipment you have been authorized to work on beforehand. Some of them interrupt traffic, drop sessions or tunnels, or take a whole unit offline. The author accepts no responsibility for any damage caused by running them in environments without prior authorization.

The impact levels are a reference and don't replace your own judgment or your change management process. Check the official documentation for your firmware version and test before touching production.

This project is not affiliated with or endorsed by Fortinet. Fortinet, FortiGate, FortiOS, FortiAnalyzer and FortiManager are trademarks of Fortinet, Inc.
