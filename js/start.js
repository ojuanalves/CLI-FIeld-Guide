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
 "css/page.css?v=0b1d0682",
 "css/notes.css?v=0e5f9964",
 "css/topology.css?v=d7a2c603",
 "css/welcome.css?v=1c71b597"],
/* the page itself: symbols, robot, bar, first notice, and the layout that joins them */
parts:[
 "page/symbols.js?v=d0cbe45d",
 "page/robot.js?v=e60bff59",
 "page/bar.js?v=f6e40fa9",
 "page/notice.js?v=33933557",
 "page/layout.js?v=a0cce329"],
/* commands of each menu, then what makes the page work */
scripts:[
 "commands/diagnostics.js?v=ba39b70c",
 "commands/system.js?v=87c7d3fa",
 "commands/network.js?v=d2ffb627",
 "commands/security.js?v=13859314",
 "commands/management.js?v=ebaf4f14",
 "commands/automation.js?v=17bc6c33",
 "commands/drawings.js?v=6aa3e0b4",
 "commands/examples.js?v=fddd4f33",
 "js/core.js?v=bde52307",
 "icons/menu.js?v=2128bdf3",
 "js/text.js?v=d4307578",
 "js/reader.js?v=4cd3229c",
 "js/commands.js?v=ea6142bc",
 "js/topology.js?v=6366818c",
 "js/box.js?v=d4e65f01",
 "js/builders.js?v=25edd52a",
 "js/pages.js?v=8b171d22",
 "js/lookup.js?v=db2c7f55",
 "js/vault.js?v=753191cb",
 "js/notes.js?v=b3b7d25d",
 "js/bubble.js?v=da4d92dc",
 "js/actions.js?v=83ae6bdc",
 "js/marks.js?v=12dc0455",
 "js/search.js?v=1128f027",
 "js/bar.js?v=703890e1",
 "js/robot.js?v=42094071",
 "js/glass.js?v=d31d954f",
 "js/welcome.js?v=642c8abd",
 "js/idle.js?v=dbf1aa63"],
last:"icons/topics.js?v=27c56977"};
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
