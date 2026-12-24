/* the only file that index.html calls. It lists what makes the page and loads it from the folders, in this order.
   The ?v= of each file is its version: a file that changes gets a new address, so an update never mixes old and new */
var PAGE={
fonts:[
 "fonts/inter.woff2?v=2c295d99",
 "fonts/geist-mono.woff2?v=684ad5b5"],
styles:[
 "css/fonts.css?v=3661c72a",
 "css/page.css?v=9e519f67",
 "css/notes.css?v=fea12606",
 "css/topology.css?v=e19ba5a7",
 "css/welcome.css?v=1c71b597"],
/* the page itself: symbols, robot, bar, first notice, and the layout that joins them */
parts:[
 "page/symbols.js?v=2ea3f4fc",
 "page/robot.js?v=71cc4313",
 "page/bar.js?v=75fd3efa",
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
 "js/topology.js?v=abde06e6",
 "js/box.js?v=d4e65f01",
 "js/builders.js?v=25edd52a",
 "js/pages.js?v=8b171d22",
 "js/lookup.js?v=db2c7f55",
 "js/vault.js?v=753191cb",
 "js/notes.js?v=853874ff",
 "js/bubble.js?v=477ebe43",
 "js/actions.js?v=4ebb68da",
 "js/search.js?v=4a6bd657",
 "js/bar.js?v=703890e1",
 "js/robot.js?v=7a1ebca0",
 "js/glass.js?v=587d4224",
 "js/welcome.js?v=642c8abd",
 "js/idle.js?v=3237284c"],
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
