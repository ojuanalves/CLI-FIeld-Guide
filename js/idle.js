/* rest while nobody is looking, so the browser gets the processor and the graphics memory back */
"use strict";
(function(){
var root=document.documentElement,timer=0;
/* window without focus: the robot and every animation stop where they are. The page stays readable.
   Tab hidden for 15 seconds: the glass also gives its graphics memory back, and takes it again on return */
function check(){
  var away=document.hidden,rest=away||!document.hasFocus();
  root.classList.toggle("idle",rest);if(botDo.still)botDo.still(rest);
  clearTimeout(timer);if(away)timer=setTimeout(function(){if(document.hidden)glassRest(true)},15000);else glassRest(false);
}
document.addEventListener("visibilitychange",check);addEventListener("focus",check);addEventListener("blur",check);addEventListener("pageshow",check);
check();
})();
