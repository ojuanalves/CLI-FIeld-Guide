/* the only file that index.html calls. It lists what makes the page and loads it from the folders, in this order.
   The ?v= of each file is its version: a file that changes gets a new address, so an update never mixes old and new */
var PAGE={
fonts:[
 "fonts/helvetica-400.woff2?v=93b25e72",
 "fonts/helvetica-500.woff2?v=d8327073",
 "fonts/helvetica-700.woff2?v=64b0f490",
 "fonts/geist-mono.woff2?v=684ad5b5"],
styles:[
 "css/fonts.css?v=ea49fdf4",
 "css/page.css?v=4152e9a3",
 "css/notes.css?v=fa321b7a",
 "css/topology.css?v=d7a2c603",
 "css/welcome.css?v=1c71b597"],
/* the page itself: symbols, robot, bar, first notice, and the layout that joins them */
parts:[
 "page/symbols.js?v=3803cabd",
 "page/robot.js?v=e60bff59",
 "page/bar.js?v=f6e40fa9",
 "page/notice.js?v=33933557",
 "page/layout.js?v=a0cce329"],
/* commands of each menu, then what makes the page work */
scripts:[
 "commands/diagnostics.js?v=ba39b70c",
 "commands/system.js?v=39d7f2fa",
 "commands/network.js?v=d2ffb627",
 "commands/security.js?v=13859314",
 "commands/management.js?v=ebaf4f14",
 "commands/automation.js?v=17bc6c33",
 "commands/snapshot.js?v=03794bbf",
 "commands/drawings.js?v=6aa3e0b4",
 "commands/examples.js?v=2e3dd0c7",
 "js/core.js?v=bde52307",
 "icons/menu.js?v=b00c9aac",
 "js/text.js?v=d4307578",
 "js/reader.js?v=4cd3229c",
 "js/commands.js?v=9f9315f8",
 "js/topology.js?v=152efd1a",
 "js/box.js?v=d4e65f01",
 "js/tips.js?v=1a642cb4",
 "js/builders.js?v=9f82ad7f",
 "js/snapshot.js?v=1271ab12",
 "js/compare.js?v=b531b887",
 "js/pages.js?v=6a039dc1",
 "js/lookup.js?v=d0e46dce",
 "js/vault.js?v=753191cb",
 "js/notes.js?v=d0afc0bc",
 "js/bubble.js?v=c5106089",
 "js/actions.js?v=83ae6bdc",
 "js/marks.js?v=12dc0455",
 "js/search.js?v=0264508b",
 "js/bar.js?v=703890e1",
 "js/robot.js?v=42094071",
 "js/glass.js?v=a4b7400b",
 "js/welcome.js?v=642c8abd",
 "js/idle.js?v=dbf1aa63"],
last:"icons/topics.js?v=3ae6547f"};
/* theme, menu width and first notice are settled before anything is drawn */
try{document.documentElement.dataset.theme=JSON.parse(localStorage.getItem("fgcli:theme"))||"dark";var w=+JSON.parse(localStorage.getItem("fgcli:side"));if(w)["--side","--sw"].forEach(function(k){document.documentElement.style.setProperty(k,"min("+w+"px,36vw)")});if(JSON.parse(localStorage.getItem("fgcli:slim")))document.documentElement.classList.add("slim")}catch(e){}
try{if(!localStorage.getItem("fgcli:ok"))document.documentElement.classList.add("gated")}catch(e){document.documentElement.classList.add("gated")}
/* what is seen comes first, the rest arrives while it is being drawn */
document.write(
  PAGE.styles.map(function(f){return '<link rel="stylesheet" href="'+f+'">'}).join("")+
  PAGE.fonts.map(function(f){return '<link rel="preload" href="'+f+'" as="font" type="font/woff2" crossorigin>'}).join("")+
  PAGE.parts.concat(PAGE.scripts).map(function(f){return '<link rel="preload" href="'+f+'" as="script">'}).join("")+"</head><body>"+
  PAGE.parts.map(function(f){return '<script src="'+f+'"><\/script>'}).join("")+
  PAGE.scripts.map(function(f){return '<script defer src="'+f+'"><\/script>'}).join("")+
  '<script defer fetchpriority="low" src="'+PAGE.last+'"><\/script>');
