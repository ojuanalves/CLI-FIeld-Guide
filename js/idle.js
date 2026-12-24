/* rest while nobody is looking, so the browser gets the processor and the graphics memory back */
"use strict";
(function(){
var root=document.documentElement,timer=0,cold=false,deep=false,seen=0;
/* 1. The window goes to the background: every animation stops where it is. The page stays as it was, and readable.
   2. Nobody comes back for a while: the glass gives its graphics memory back too, and a still picture takes its place.
   Any movement over the page, a key or a touch brings everything back, even before the window has the focus */
var HOLD=45000,HIDDEN=15000,AWAY=180000,GLANCE=5000;
function freeze(o){if(o===cold)return;cold=o;root.classList.toggle("idle",o);if(botDo.still)botDo.still(o)}
function stop(){deep=true;glassRest(true)}
function wait(ms){clearTimeout(timer);timer=setTimeout(function(){freeze(true);timer=setTimeout(stop,document.hidden?HIDDEN:HOLD)},ms)}
function wake(){if(deep){deep=false;glassRest(false)}freeze(false)}
/* with the focus it takes minutes to rest; a pointer passing over a window in the background keeps it awake for seconds */
function moved(){var n=performance.now();if(!cold&&n-seen<1000)return;seen=n;if(document.hidden)return;wake();wait(document.hasFocus()?AWAY:GLANCE)}
function check(){if(document.hidden||!document.hasFocus())wait(0);else moved()}
["pointermove","pointerdown","wheel","keydown","touchstart","scroll","resize"].forEach(function(k){addEventListener(k,moved,{passive:true,capture:true})});
["focus","pageshow"].forEach(function(k){addEventListener(k,function(){seen=0;check()})});addEventListener("blur",check);document.addEventListener("visibilitychange",function(){seen=0;check()});
check();
})();
