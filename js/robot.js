/* robot */
"use strict";
/* ---------- robot: eyes lead, head follows, everything drifts; nothing is a fixed clip ---------- */
var botDo={};
(function(){
var B=$(".bot");if(!B)return;var P=function(c){return $("."+c,B)},R=Math.random,rnd=function(a,b){return a+R()*(b-a)},sg=function(){return R()<.5?-1:1},lim=function(v,a){return v<-a?-a:v>a?a:v};
var el={};"all face eyes el er al ar sl sr earl earr shade glow hl hr kr".split(" ").forEach(function(c){el[c]=P(c)});
/* critically damped channels with a softened target, so moves ease in as well as out */
var C={y:0,p:0,r:0,h:0,z:1,gx:0,gy:0,L:1,R:1,o:1,K:1100,x0:150,y0:690,r0:0,s0:0,x1:580,y1:690,r1:0,s1:0,F:0,a0:236,b0:552,a1:496,b1:552},S={};for(var k in C)S[k]={v:C[k],s:0,m:C[k],t:C[k],w:7};
S.gx.w=S.gy.w=30;"x0 y0 r0 s0 x1 y1 r1 s1 F".split(" ").forEach(function(k){S[k].w=17});S.K.w=15;S.a0.w=S.a1.w=26;S.b0.w=S.b1.w=38;S.L.w=S.R.w=11;S.o.w=8;S.h.w=11;
function step1(c,h){c.m+=(c.t-c.m)*Math.min(1,c.w*2.2*h);c.s+=((c.m-c.v)*c.w*c.w-2*c.w*c.s)*h;c.v+=c.s*h}
var A=[{a:0,s:0,k:92,d:3.4},{a:0,s:0,k:78,d:3}],T=R()*100,hold=0,wait=600,plan=[],lastB="",osc={y:0,p:0,f:0,t:9},ph=[R()*9,R()*9,R()*9,R()*9,R()*9],mic=500,mx=0,my=0,mouse=null;
var mode="",mt=0,droop=0;
var bl={t:9,c:.075,o:.17,n:rnd(900,2600)},wk={t:9,e:0,d:.42};
function n(i,f){return Math.sin(T*f+ph[i])*.6+Math.sin(T*f*1.73+ph[i]*2.1)*.4}
function blink(){if(bl.t>bl.c+bl.o){bl.t=0;bl.c=rnd(.06,.09);bl.o=rnd(.13,.24)}}
/* look at a point; e = how much of it the head does */
function look(x,y,e,o){o=o||{};var far=Math.abs(x-S.gx.t)+Math.abs(y-S.gy.t),w=rnd(4.6,7.6);
  S.gx.t=x;S.gy.t=y;S.y.t=x*e;S.p.t=y*e;S.y.w=S.p.w=w;S.r.w=w*rnd(.7,1);S.z.w=w*.8;
  S.r.t=o.r==null?x*rnd(0,4.5)+rnd(-2.5,2.5):o.r;S.z.t=o.z||1;S.L.t=o.L||1;S.R.t=o.R||1;S.o.t=o.o||1;S.h.t=o.h==null?(mode==="type"?-34:0):o.h;
  if(far>.7&&R()<.6)blink()}
function pt(){if(mouse&&performance.now()-mouse.t<4000&&R()<.45){var r=B.getBoundingClientRect();return[lim((mouse.x-r.left-r.width/2)/420,1),lim(-(mouse.y-r.top-r.height/2)/420,.8)]}
  var a=rnd(0,6.28),d=.35+.65*Math.sqrt(R());return[Math.cos(a)*d,Math.sin(a)*d*.75]}
function kick(i,v){A[i].s+=v}
var lite=function(){return document.documentElement.dataset.theme==="light"};
/* one paw at a time: 0 is the left one on the screen, 1 the right one */
function paw(k,x,y,r,s,w){S["x"+k].t=x;S["y"+k].t=y;S["r"+k].t=r||0;S["s"+k].t=s==null?1:s;["x","y","r"].forEach(function(q){S[q+k].w=w||15})}
function down(){hands(OFF,0);S.K.t=1100;B.classList.remove("edge")}
/* the same small move back and forth, n times */
function sway(n,ms,f){for(var i=0;i<n;i++)(function(i){plan.push([ms,function(){f(i%2?-1:1,i)}])})(i)}
var DO={
 look:[6,function(){var q=pt();look(q[0],q[1],rnd(.6,.9));return rnd(900,3000)}],
 glance:[3.4,function(){var q=pt(),x=S.gx.t,y=S.gy.t;look(q[0],q[1]*.7,.12,{r:S.r.t});plan.push([rnd(500,1300),function(){look(x*.5,y*.5,.6)}]);return rnd(380,1000)}],
 rest:[2.6,function(){look(rnd(-.12,.12),rnd(-.1,.1),.7);return rnd(1400,3800)}],
 tilt:[2,function(){var s=sg(),b=rnd(1.12,1.3);look(s*rnd(.1,.45),rnd(0,.3),.6,{r:s*rnd(8,14),L:s<0?b:.98,R:s>0?b:.98});return rnd(1300,2800)}],
 study:[1.4,function(){var x=rnd(-.4,.4),z=rnd(1.05,1.1),i=2+Math.floor(R()*3),o={z:z,L:1.14,R:1.14,r:rnd(-4,4)};look(x,-.2,.7,o);while(i--)plan.push([rnd(260,700),function(){S.gx.t=x+rnd(-.5,.5);S.gy.t=rnd(-.35,.15)}]);return rnd(600,1000)}],
 follow:[1.2,function(){var s=sg(),i=0,y=rnd(-.3,.5);look(-s*.8,y,.7);for(;i<6;i++)(function(i){plan.push([rnd(130,210),function(){var x=-s*.8+s*1.6*(i+1)/6;S.gx.t=x;S.gy.t=y+Math.sin(i)*.15;S.y.t=x*.75}])})(i);return rnd(500,900)}],
 nod:[.7,function(){osc={y:0,p:rnd(.2,.34),f:rnd(8.5,11),t:0};return rnd(1000,1600)}],
 no:[.4,function(){osc={y:rnd(.2,.32),p:0,f:rnd(9,11.5),t:0};return rnd(1000,1600)}],
 smile:[1,function(){look(rnd(-.3,.3),.12,.7,{L:1.08,R:1.08,o:.52,r:rnd(-6,6)});S.h.s-=rnd(90,150);return rnd(900,1700)}],
 wink:[.5,function(){look(rnd(.1,.4),.1,.7,{r:rnd(3,7)});wk={t:-.25,e:R()<.7?1:0,d:rnd(.34,.5)};return rnd(1000,1700)}],
 perk:[.7,function(){var q=pt();kick(0,-rnd(60,130));kick(1,rnd(60,130));look(q[0]*.9,.25,.85,{L:1.2,R:1.2});S.h.s-=60;return rnd(800,1700)}],
 twitch:[1,function(){kick(R()<.5?0:1,sg()*rnd(50,120));return rnd(500,1400)}],
 /* longer ones, with the paws */
 wave:[.7,function(){look(0,.05,.7,{L:1.08,R:1.08,o:.62,r:5});paw(1,742,300,38,1);S.h.s-=120;sway(6,170,function(d){S.r1.t=38+d*20;S.x1.t=742+d*16});plan.push([300,function(){down();look(0,0,.6)}]);return 330}],
 scratch:[.7,function(){look(.35,.45,.6,{r:-7,L:1.05,R:.9});paw(0,176,168,28,.95);sway(9,105,function(d){S.x0.t=176+d*24;S.y0.t=168-d*9;kick(0,d*46)});plan.push([350,function(){down();blink();look(0,.1,.6)}]);return 380}],
 think:[.7,function(){look(.55,.55,.55,{r:7,R:1.1,L:.94});paw(1,452,566,-12,.86);sway(5,340,function(d){S.y1.t=566+d*9;S.gx.t=.55-.2*d});plan.push([700,function(){down();look(0,.2,.8,{L:1.24,R:1.24});kick(0,-110);kick(1,110);S.h.s-=170}]);return 700}],
 stretch:[.5,function(){look(0,.4,.8,{o:.09,z:1.06});paw(0,-14,300,-42,1,8);paw(1,747,300,42,1,8);kick(0,-70);kick(1,70);plan.push([950,function(){S.p.t=.62;S.z.t=1.09}],[420,function(){down();S.z.t=1;S.p.t=-.12;S.h.s+=130;S.o.t=.4}],[500,function(){blink();look(0,0,.6)}]);return 260}],
 yawn:[.5,function(){look(-.1,.42,.8,{o:.1,r:-6,z:1.04});S.o.w=4;paw(0,330,512,18,.92,11);plan.push([1050,function(){S.z.t=1.075;S.p.t=.62}],[380,function(){S.o.w=9;S.o.t=.55;S.z.t=1;S.p.t=-.1;down()}],[420,function(){blink();S.o.t=1}]);return 420}],
 hop:[.6,function(){look(rnd(-.3,.3),.2,.7,{L:1.12,R:1.12,o:.7});plan.push([330,function(){S.h.s-=430;kick(0,-140);kick(1,140)}],[330,function(){S.h.s-=330;S.r.t=sg()*7}],[420,function(){S.h.s-=200;S.r.t=0}]);return 130}],
 dance:[.6,function(){look(0,.1,.6,{o:.56,L:1.06,R:1.06});sway(9,235,function(d,i){S.r.t=d*10;S.y.t=d*.22;S.gx.t=d*.3;S.h.s-=125;kick(0,d*60);kick(1,d*60);if(i%4<2){paw(0,8,430-d*70,-30,.9);paw(1,725,430+d*70,30,.9)}});plan.push([420,function(){down();S.r.t=0;look(0,0,.6);blink()}]);return 200}],
 hide:[.45,function(){S.K.t=600;B.classList.add("edge");look(0,0,.4,{h:360});paw(0,206,610,0,.92);paw(1,526,610,0,.92);plan.push([620,function(){look(-.8,.2,.3,{h:176,L:1.12,R:1.12})}],[620,function(){look(.8,.2,.3,{h:176,L:1.12,R:1.12})}],[420,function(){look(0,-.2,.3,{h:360})}],[900,function(){down();look(0,.2,.7,{L:1.26,R:1.26});S.h.s-=720;kick(0,-170);kick(1,170)}]);return 700}],
 /* only with the dark glasses on */
 push:[2,function(){look(rnd(-.1,.1),-.15,.6,{r:-3});paw(1,404,452,-22,.84);plan.push([170,function(){S.y1.t=392;S.p.t=.2;S.h.s-=60}],[430,function(){S.y1.t=386}],[500,function(){down();look(sg()*.4,.1,.7,{r:sg()*5})}]);return 330},lite],
 wipe:[5,function(){look(-.1,-.2,.7,{o:.35,r:4});paw(1,560,176,64,.95);plan.push([380,function(){paw(1,190,166,64,.95,8);S.r.t=-7}],[190,function(){S.x1.t=90;S.y1.t=300}],[260,function(){heat=Math.min(heat,46);D3.forEach(function(d){d.t=d.t>0&&d.t<1?1:d.t});S.r1.t=10}],[700,function(){down();S.h.s+=70;look(0,-.25,.7,{o:.6})}]);return 420},function(){return lite()&&heat>62}],
 fan:[4,function(){look(.3,.3,.6,{o:.45,r:6});paw(1,712,356,24,1);sway(10,105,function(d){S.r1.t=24+d*24;S.x1.t=712+d*22;kick(1,d*30)});plan.push([400,function(){down();S.h.s+=50;look(0,-.2,.6,{o:.8})}]);return 330},function(){return lite()&&heat>46}],
 doze:[.4,function(){look(rnd(-.25,.25),-.35,.8,{o:.5,r:rnd(-4,4)});S.o.w=2.6;S.p.w=2;plan.push([rnd(900,1700),function(){S.o.t=.24;S.p.t=-.6}],[rnd(1100,2000),function(){S.o.w=8;look(sg()*.5,.2,.8,{L:1.15,R:1.15});kick(0,-90);kick(1,90);blink()}]);return 1000}]
},names=Object.keys(DO),heat=0;
function next(){if(plan.length){var q=plan.shift();q[1]();return q[0]}
  var k,x,O=names.filter(function(k){return !DO[k][2]||DO[k][2]()}),sum=O.reduce(function(s,k){return s+DO[k][0]},0);do{x=R()*sum;for(var i=0;i<O.length;i++){k=O[i];x-=DO[k][0];if(x<=0)break}}while(k===lastB&&k!=="look");lastB=k;return DO[k][1]()}
function f(v){return v.toFixed(2)}
function stem(e,b,a,x){var r=a*Math.PI/180,tx=x+Math.sin(r)*250,ty=300-Math.cos(r)*250;e.setAttribute("d","M"+x+" 310Q"+x+" "+f(300-130)+" "+f(tx)+" "+f(ty));b.setAttribute("transform","translate("+f(tx-x)+" "+f(ty-50)+")")}
function draw(){
  var e=osc.t<3?Math.exp(-osc.t*(osc.k||2.6))*Math.sin(osc.t*osc.f)*Math.min(1,osc.t*6):0;
  var y=S.y.v+n(0,.55)*.055+osc.y*e*1.6,p=S.p.v+n(1,.47)*.05-osc.p*e*1.6,r=S.r.v+n(2,.38)*1.3,h=S.h.v+Math.sin(T*1.7)*4+n(3,.6)*2,z=S.z.v+Math.sin(T*1.7+.6)*.004;
  if(mode==="sleep")h+=Math.sin(T*1.15)*9;
  var sy=Math.sin(lim(y,1.2)),sp=Math.sin(lim(p,1.2)),ex=lim((S.gx.v+mx-S.y.v)*46,30),ey=lim(-(S.gy.v+my-S.p.v)*40,24);
  el.all.setAttribute("transform","translate("+f(sy*20)+" "+f(-sp*13+h)+") rotate("+f(r+sy*3)+" 366 540) translate(366 400) scale("+f(z*(1-Math.abs(sy)*.012))+" "+f(z)+") translate(-366 -400)");
  el.face.setAttribute("transform","translate("+f(366+sy*70)+" "+f(360-sp*52)+") scale("+f(1-sy*sy*.12)+" "+f(1-sp*sp*.1)+") translate(-366 -360)");
  el.eyes.setAttribute("transform","translate("+f(sy*22+ex)+" "+f(-sp*20+ey)+")");
  var b=bl.t<bl.c?1-bl.t/bl.c:sst(0,bl.o,bl.t-bl.c),w=wk.t>0&&wk.t<wk.d?1-sst(0,.09,wk.t)+sst(wk.d-.16,wk.d,wk.t):1;
  var eye=function(n,x,s,l,far){l=Math.max(.09,Math.min(1,l)*s);n.setAttribute("transform","translate("+x+" "+f(360+(1-Math.min(1,l))*7)+") scale("+f(s*far*(1+(1-Math.min(1,l))*.1))+" "+f(l)+") translate(-"+x+" -360)")};
  eye(el.el,280,S.L.v,S.o.v*b*(wk.e?1:w),1+sy*.07);eye(el.er,450,S.R.v,S.o.v*b*(wk.e?w:1),1-sy*.07);
  var fx=S.F.v*sy*92,fy=S.F.v*(h-sp*65);
  [[el.hl,"0"],[el.hr,"1"]].forEach(function(q){var k=q[1],z=S["s"+k].v;z=z<.1?0:z;q[0].setAttribute("transform","translate("+f(S["x"+k].v+fx)+" "+f(S["y"+k].v+fy)+") rotate("+f(S["r"+k].v)+") scale("+f((k==="1"?-1:1)*z)+" "+f(z)+")")});
  if(mode==="type"||mode0){
    /* arms leave the body, bend at the elbow and end in the paws */
    [["a0","b0",112,-1],["a1","b1",620,1]].forEach(function(q,i){
      var px=S[q[0]].v,py=S[q[1]].v,ax=q[2]+sy*20,ay=462-sp*13+h,cx=(ax+px)/2+q[3]*(92-Math.abs(px-366)*.12),cy=Math.max(ay,py)+4,d="M"+f(ax)+" "+f(ay)+"Q"+f(cx)+" "+f(cy)+" "+f(px+q[3]*18)+" "+f(py-14);
      PW[i][0].setAttribute("d",d);PW[i][1].setAttribute("d",d);PW[i][2].setAttribute("transform","translate("+f(px)+" "+f(py)+") rotate("+f(q[3]*-7+S[q[0]].s*.012)+") scale("+q[3]*-1+" 1)")})}
  el.kr.setAttribute("height",f(700+S.K.v));
  stem(el.sl,el.al,A[0].a,67);stem(el.sr,el.ar,A[1].a,668);
  el.earl.setAttribute("transform","translate("+f(-sy*(sy<0?24:15))+" "+f(sp*10)+")");el.earr.setAttribute("transform","translate("+f(-sy*(sy>0?24:15))+" "+f(sp*10)+")");
  el.shade.setAttribute("opacity",f(c01(.42+sy*.4-sp*.4)));el.glow.setAttribute("transform","translate("+f(-sy*26)+" "+f(sp*12+Math.abs(r)*.5)+") rotate("+f(-r*.45)+" 366 360)");
}
/* the glasses go where the paw that holds them goes */
var SH=$(".shades",B),wear=0,D3=$$(".dr",B).map(function(e,i){return{e:e,t:-1,w:i,i:i}});
function glasses(){
  if(!wear)return;var dx=S.x1.v-562,dy=S.y1.v-404;SH.style.cssText="transition:none;opacity:"+f(1-sst(190,330,dy))+";transform:translate("+f(dx)+"px,"+f(dy)+"px) rotate("+f(lim(dx*.05+dy*.07,26))+"deg)"}
/* light for a while is hot: drops grow on the forehead, run down the side and fall */
var DP=[[588,226,652,452],[142,232,82,456],[478,172,628,300]];
function sweat(dt){
  if(lite()&&mode!=="sleep"&&mood<2)heat+=dt;else if(!lite())heat=0;
  var n=heat>105?3:heat>58?2:heat>26?1:0;
  D3.forEach(function(d,i){
    if(d.t<0){d.w-=dt;if(i<n&&d.w<=0)d.t=0;return}
    d.t+=dt/2.7;if(!lite()&&d.t<.8)d.t=d.t<.25?1:.8;if(d.t>=1||mood>1){d.t=-1;d.w=rnd(1.2,3.4);d.e.setAttribute("opacity",0);return}
    var u=d.t,g=sst(0,.3,u),k=sst(.26,.8,u),z=c01((u-.8)/.2),q=DP[i],x=q[0]+(q[2]-q[0])*Math.sin(k*1.57),y=q[1]+(q[3]-q[1])*k*k+z*z*190;
    d.e.setAttribute("opacity",f(1-z*z));d.e.setAttribute("transform","translate("+f(x)+" "+f(y)+") scale("+f(g*(1-k*.12)*(i===2?.8:1))+" "+f(g*(1+z*.35)*(i===2?.8:1))+")")});
}
var last=0;
var still=false;
function tick(now){
  if(still)return;requestAnimationFrame(tick);
  var dt=Math.min(.05,(now-last)/1000||0);last=now;if(!dt)return;T+=dt;
  if(!hold){wait-=dt*1000;if(wait<=0)wait=next()}else if(MODE[mode]&&!mood){mt-=dt*1000;if(mt<=0)mt=MODE[mode]()}
  mic-=dt*1000;if(mic<=0){mic=rnd(350,1700);mx=rnd(-.09,.09);my=rnd(-.07,.07)}
  for(var i=0,h=dt/3;i<3;i++){
    var a=S.y.s,b=S.r.s,c=S.h.s;for(var k in S)step1(S[k],h);
    var push=-(S.y.s-a)*13-(S.r.s-b)*.5,up=(S.h.s-c)*.16,wind=n(4,.9)*26;
    A.forEach(function(q,i){q.s+=((-S.r.v*.4+droop*(i?1:-1)-q.a)*q.k-q.s*q.d+wind*(i?1:.8))*h+push+(i?up:-up);q.a=lim(q.a+q.s*h,30)});
  }
  osc.t+=dt;bl.t+=dt;wk.t+=dt;bl.n-=dt*1000;if(mode!=="sleep"&&bl.n<=0){blink();bl.n=R()<.16?rnd(260,420):900+Math.pow(R(),1.6)*5200}
  sweat(dt);draw();glasses();
}
var mood=0,taps=0,tapT=0,moodT=0,buzz=0;
/* the red tone leaves slowly */
function redOff(){var c=document.body.classList;if(!c.contains("redden"))return;c.remove("redden");c.add("unred");setTimeout(function(){c.remove("unred")},1700)}
/* the anger leaves: it is dizzy, eyes shut. It slows down, blinks, and is itself again */
function ache(){
  mood=3;clearInterval(buzz);home();B.classList.remove("hell","mad");B.classList.add("ache");redOff();S.h.t=0;S.o.w=16;S.o.t=S.o.v=S.o.m=.07;S.L.t=S.R.t=.94;S.gx.t=S.gy.t=0;S.y.t=0;S.p.t=-.18;S.r.w=7;var i=0;
  osc={y:.62,p:.06,f:13,t:0,k:1.7};droop=9;S.r.t=9;
  buzz=setInterval(function(){i++;S.r.t=[-8,6,-4,2,0][i-1]||0},270);
  moodT=setTimeout(function(){S.o.w=5;S.o.t=.45;S.p.t=-.1;droop=4;
    moodT=setTimeout(function(){blink();S.o.w=9;S.o.t=1;S.L.t=S.R.t=1.1;S.p.t=.12;droop=0;kick(0,-60);kick(1,60);B.classList.remove("ache");
      moodT=setTimeout(calmDown,700)},620)},1150);
}
function calmDown(){droop=0;clearTimeout(moodT);clearInterval(buzz);mood=taps=0;B.classList.remove("mad","hell","flat","ache");home();redOff();S.o.t=1;S.L.t=S.R.t=1;free()}
/* a press goes back to the overview. Only quick presses, one right after the other, make it angry */
B.addEventListener("click",function(e){
  e.preventDefault();if(mood>1||mode==="sleep")return;var now=performance.now();taps=now-tapT<480?taps+1:1;tapT=now;
  /* asked for at the third quick press; ready before the tenth */
  if(taps===3){need("js/effects/devil.css?v=0c774e1d");if(!calm.matches)need("js/effects/devil.js?v=e78efb2f").then(function(){Fire.prepare()},function(){})}
  if(taps===1)go("overview");if(taps<3){if(mode)enter("");S.h.s-=230;kick(0,-90);kick(1,90);return}
  if(mode)enter("");cut();mood=1;grab();B.classList.add("mad");
  S.o.w=16;S.o.t=.62-taps*.025;S.L.t=S.R.t=1;S.r.t=(taps%2?-1:1)*(3+taps*.6);osc={y:.12+taps*.03,p:0,f:24+taps,t:0};
  clearTimeout(moodT);
  if(taps<10){moodT=setTimeout(calmDown,1500);return}
  /* on a slow connection it stays angry until the fire arrives, three seconds at most */
  mood=2;var since=now;(function wait(){
    var st=calm.matches?-1:window.Fire?Fire.state():0;if(st===0&&performance.now()-since<3000){moodT=setTimeout(wait,60);return}
    devil(st===1);
  })();
});
/* red, horns out, much bigger, and shaking. It stands on a layer of its own, over the red tone, so it keeps its colours.
   Without the fire (or when the system asks for less motion) the flames are the drawn ones */
var lair=null;
function home(){if(!lair)return;var l=lair;lair=null;l.gap.replaceWith(B);B.style.cssText="";l.link.classList.remove("hot");l.box.remove();if(window.Fire)Fire.stop()}
function devil(fire){
  mood=2;var r=B.getBoundingClientRect(),box=document.createElement("div"),gap=document.createElement("i"),link=B.closest(".brand"),K=2.75,cx=Math.max(92,r.left+r.width/2+44),cy=Math.max(118,r.top+r.height/2+78);
  box.className="lair";gap.style.cssText="flex:none;width:"+r.width+"px;height:"+r.height+"px";B.replaceWith(gap);box.appendChild(B);document.body.appendChild(box);lair={box:box,gap:gap,link:link};link.classList.add("hot");
  B.style.cssText="position:absolute;margin:0;left:"+r.left+"px;top:"+r.top+"px;width:"+r.width+"px;height:"+r.height+"px;--to:translate("+(cx-r.left-r.width/2)+"px,"+(cy-r.top-r.height/2)+"px) scale("+K+")";void B.getBoundingClientRect();
  B.classList.remove("mad");B.classList.add("hell");B.classList.toggle("flat",!fire);document.body.classList.add("redden");
  if(fire)Fire.start(box,{x:cx,y:cy,w:r.width*K});
  S.h.s-=420;S.o.t=.85;S.r.t=0;S.L.t=S.R.t=1.15;S.gx.t=S.gy.t=S.y.t=0;kick(0,-150);kick(1,150);
  buzz=setInterval(function(){osc={y:rnd(.08,.2),p:rnd(0,.1),f:rnd(24,34),t:0}},520);
  moodT=setTimeout(function(){if(window.Fire)Fire.end();clearInterval(buzz);osc={y:.4,p:0,f:15,t:0,k:.9};moodT=setTimeout(function(){B.classList.add("back");B.classList.remove("hell","flat");redOff();moodT=setTimeout(function(){B.classList.remove("back");ache()},620)},900)},8000);
}
/* where the hands rest: hidden, over the eyes, or holding the edge it hides behind */
function grab(){hold=1;plan=[];S.o.w=8;if(!mode)down()}
function hands(a,F){["x0","y0","r0","s0","x1","y1","r1","s1"].forEach(function(k,i){S[k].t=a[i]});S.F.t=F?1:0}
var OFF=[150,690,0,0,580,690,0,0],EYES=[258,372,9,1.06,472,372,-9,1.06];
var kEl=$$(".tkb .k",B),PW=[0,1].map(function(i){var g=$(".p"+i,B);return[$(".q0",g),$(".q1",g),$(".q2",g)]}),mode0=true,lastK=1;
var ROW=[546,574,602];
function rest(){S.a0.t=236;S.a1.t=496;S.b0.t=S.b1.t=538}
/* one key: the paw slides over it, comes down, and lifts again. The eyes go with it */
function press(k,ent){
  var a=S["a"+k],b=S["b"+k],row=ent?1:R()<.16?2:R()<.55?0:1,l=kEl.filter(function(e){var x=+e.dataset.x;return +e.dataset.r===row&&(ent?x>560:row===2?x>200&&x<540:k?x>380&&x<575:x>140&&x<352)}),e=l[Math.floor(R()*l.length)];if(!e)return;
  var x=row===2?(k?430:302):+e.dataset.x,y=ROW[row];a.t=x;b.t=y-24;S["b"+(1-k)].t=540;S.gx.t=lim((x-366)/300,.7);S.y.t=S.gx.t*.4;
  setTimeout(function(){if(mode!=="type")return;b.t=y+(ent?8:3);S.h.s+=ent?42:13},58);
  setTimeout(function(){e.classList.add("on")},92);setTimeout(function(){e.classList.remove("on");if(mode==="type")b.t=y-20},ent?230:165);
}
/* a small script: each step starts at its own time. Anything else the robot has to do cuts it short */
var SQ=[];
function seq(a){SQ.forEach(clearTimeout);SQ=[];hold=1;plan=[];var t=0;a.forEach(function(q){t+=q[0];SQ.push(setTimeout(q[1],t))});SQ.push(setTimeout(function(){SQ=[];if(!mode)free()},t+900))}
function cut(){SQ.forEach(clearTimeout);SQ=[];wear=0;SH.style.cssText="";B.classList.remove("bare","irk")}
var keys=0,ent=false,phase=0,qLen=0;
var typT=-1e5,MODE={
 /* searching: it holds the keyboard ready and waits. Each letter you type is a key it presses, then it looks at what was found */
 type:function(){
   if(ent){ent=false;keys=0;phase=1;press(1,true);return 420}
   if(keys>0){keys--;phase=1;lastK=R()<.82?1-lastK:lastK;press(lastK);return keys?88:130}
   if(phase===1){phase=2;rest();look(rnd(.7,.95),rnd(.05,.25),.6,{r:rnd(1,6),L:1.12,R:1.12});return rnd(900,1500)}
   rest();var q=R(),x=rnd(.65,.95);
   if(phase===0){phase=2;look(x,.18,.6,{L:1.12,R:1.12,r:3});return 1300}
   if(q<.28){look(x,rnd(0,.25),.55,{r:rnd(-2,6)});return rnd(1300,2600)}
   if(q<.46){look(0,.04,.7,{r:sg()*rnd(4,9),L:1.06,R:1.06});blink();return rnd(1100,2000)}
   /* drums on the edge of the keyboard, without pressing anything */
   if(q<.68){var k=R()<.5?0:1;[0,130,260,520,650,780].forEach(function(d,i){setTimeout(function(){if(mode==="type"&&phase===2&&!keys)S["b"+k].t=i%3===1?544:526},d)});setTimeout(function(){if(mode==="type"&&phase===2)rest()},900);look(x*.8,.1,.4);return 1500}
   if(q<.84){look(-.05,-.6,.5);[-16,16,0].forEach(function(d,i){setTimeout(function(){if(mode==="type"&&phase===2&&!keys){S.a0.t=236+d;S.a1.t=496+d}},i*150)});setTimeout(function(){if(mode==="type"&&phase===2)look(x,.15,.6)},700);return 1700}
   S.h.s-=70;look(x,.2,.6,{L:1.2,R:1.2});kick(0,-60);kick(1,60);return rnd(1000,1700)},
 /* asleep it still breathes, twitches an antenna or nods deeper */
 sleep:function(){var q=R();if(q<.5)kick(R()<.5?0:1,sg()*rnd(40,95));else if(q<.75){S.p.s-=1.1;S.h.s+=36}else S.r.s+=sg()*16;return rnd(2600,6400)},
 /* notes are private: eyes covered. While you write it can't help itself and keeps trying to look */
 cover:function(){
   var busy=performance.now()-typT<2600,q=R();
   if(plan===1){plan=[];hands(EYES,1);S.x0.w=S.x1.w=S.y0.w=S.y1.w=24;look(rnd(-.15,.15),-.1,.7,{r:rnd(-5,5)});if(busy&&R()<.4)osc={y:.16,p:0,f:19,t:0};return busy?rnd(650,1500):rnd(2400,5200)}
   plan=1;S.x0.w=S.x1.w=S.y0.w=S.y1.w=18;var l=EYES.slice(),tx=rnd(.55,1),ty=rnd(-.35,-.05);
   if(q<.36){l[4]=560;l[5]=505;l[6]=-38;hands(l,1);look(tx,ty,.35,{L:1.18,R:1.18,r:rnd(2,8)})}
   else if(q<.44){hands(EYES,1);look(0,-.1,.6);osc={y:.24,p:0,f:12,t:0}}
   else if(q<.62){l[0]=170;l[1]=505;l[2]=38;hands(l,1);look(tx,ty,.35,{L:1.18,R:1.18,r:rnd(-8,-2)})}
   else if(q<.86){l[0]=236;l[4]=496;l[1]=l[5]=512;hands(l,1);look(tx*.9,ty,.3,{L:1.22,R:1.22,h:-14});if(R()<.5)blink()}
   else{l[0]=168;l[4]=562;l[1]=l[5]=430;l[2]=26;l[6]=-26;hands(l,1);look(tx,ty,.4,{L:.8,R:.8,o:.7})}
   return busy?rnd(620,1150):rnd(700,1200)}
};
function enter(m){cut();mode=m;hold=1;plan=[];S.K.t=1100;B.classList.remove("edge");S.o.w=8;S.r.w=7;droop=0;B.classList.toggle("zz",m==="sleep");B.classList.toggle("typing",m==="type");
  "x0 y0 r0 x1 y1 r1".split(" ").forEach(function(k){S[k].w=m==="type"?34:17});
  if(!m||m==="sleep")hands(OFF,0);
  if(m==="type"){hands(OFF,0);rest();look(0,-.6,.5);keys=phase=0;ent=false;mt=560}
  if(m==="cover"){hands(EYES,1);look(0,-.1,.7,{r:-3});kick(0,-50);kick(1,50);mt=2600}
  if(m==="sleep"){droop=11;look(-.12,-.42,.9,{o:.01,r:8});S.p.w=S.r.w=3;mt=4000}
  if(!m){S.h.t=0;S.L.t=S.R.t=1;S.o.t=1;free()}}
botDo={el:B,
 sleep:function(){enter("sleep");for(var k in S){S[k].v=S[k].m=S[k].t}draw()},
 wake:function(){enter("");hold=1;S.o.w=16;look(0,.2,.8,{L:1.28,R:1.28,r:0});S.h.s-=420;kick(0,-160);kick(1,160);setTimeout(function(){osc={y:.24,p:0,f:15,t:0}},260);setTimeout(function(){if(!mode){hold=1;free()}},1500)},
 type:function(o){if(mood||mode==="sleep")return;if(o){if(mode!=="type")enter("type")}else if(mode==="type")enter("")},
 /* held awake little by little while the button fills */
 stir:function(p){if(mode!=="sleep")return;S.o.w=14;S.o.t=.01+p*.5;droop=11*(1-p);S.p.t=-.38+p*.3;S.r.t=8*(1-p)},
 cover:function(o){if(mood||mode==="sleep")return;if(o){if(mode!=="cover")enter("cover")}else if(mode==="cover")enter("")},
 /* light: the glare annoys it for a while. It shades its eyes with a paw, grumbles, and in the end brings the dark glasses
    and puts them on by hand. Dark: it takes them off, relieved */
 theme:function(x){if(mood||mode==="sleep")return;enter("");cut();heat=0;hold=1;
   if(calm.matches)return;
   if(x==="dark"){
     wear=1;["x","y","r","s"].forEach(function(k,i){S[k+1].v=S[k+1].m=[562,404,0,1][i];S[k+1].s=0});paw(1,562,404,0,1);SH.style.cssText="transition:none;opacity:1;transform:none";look(0,-.05,.6,{r:-2});
     seq([[260,function(){paw(1,664,560,8,1,11);look(.5,-.35,.5,{L:1.1,R:1.1,o:.7})}],[420,function(){paw(1,690,980,10,1,14)}],[460,function(){wear=0;SH.style.cssText="transition:none";setTimeout(function(){if(!wear)SH.style.cssText=""},60);down();S.o.w=9;look(.05,.2,.8,{L:1.18,R:1.18,r:4});blink()}],[700,function(){S.h.s-=140;look(0,.1,.7,{o:.6,L:1.06,R:1.06,r:-4})}]]);return}
   B.classList.add("irk","bare");S.o.w=18;look(0,-.12,.8,{o:.2,r:-5,L:.95,R:.95});osc={y:.24,p:0,f:17,t:0};S.h.s+=120;
   seq([[520,function(){paw(0,262,226,74,.98);look(-.5,-.2,.6,{o:.3,r:-8})}],
     [850,function(){look(.55,-.15,.6,{o:.26,r:6});S.x0.t=300}],
     [800,function(){look(-.2,.3,.6,{o:.16,r:-6});S.x0.t=250;S.h.s+=90}],
     [650,function(){osc={y:.3,p:0,f:15,t:0,k:1.6};S.h.s-=190;kick(0,-120);kick(1,120)}],
     [900,function(){look(.1,-.3,.7,{o:.22,r:4});paw(0,150,690,20,0);S.p.s-=1.4}],
     [500,function(){B.classList.remove("bare");wear=1;["x","y"].forEach(function(k,i){S[k+1].v=S[k+1].m=[700,900][i];S[k+1].s=0});S.s1.v=S.s1.m=1;paw(1,668,560,6,1,10);look(.6,-.4,.5,{o:.34,r:5});glasses()}],
     [760,function(){paw(1,562,404,0,1,10);look(0,-.05,.6,{o:.2,r:0})}],
     [640,function(){wear=0;SH.style.cssText="";S.h.s+=80;osc={y:0,p:.16,f:14,t:0};B.classList.remove("irk");S.o.t=1}],
     [240,function(){paw(1,404,440,-22,.84)}],
     [260,function(){S.y1.t=388;S.p.t=.24;S.r.t=6}],
     [520,function(){down();look(.25,.2,.8,{r:7,L:1.05,R:1.05});kick(0,-70);kick(1,70);S.h.s-=120}]])}
};
draw();mode0=false;if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
function free(){if(mood||mode||SQ.length)return;hold=0;plan=[];wait=rnd(150,500);S.r.w=7}
var br=$(".brand");br.addEventListener("pointermove",function(e){if(mode||SQ.length)return;var r=B.getBoundingClientRect();if(!hold)grab();if(mood){S.gx.t=0;S.gy.t=0;return}S.gx.t=lim((e.clientX-r.left-r.width/2)/60,1);S.gy.t=lim(-(e.clientY-r.top-r.height/2)/30,1);S.y.t=S.gx.t*.8;S.p.t=S.gy.t*.8;S.L.t=S.R.t=1.12});
br.addEventListener("pointerleave",free);br.addEventListener("pointerdown",function(){if(mode)return;if(mood){S.h.s-=160;return}S.h.s-=330;kick(0,-120);kick(1,120);S.L.t=S.R.t=1.25;setTimeout(function(){S.L.t=S.R.t=1.1},260)});
requestAnimationFrame(tick);
botDo.still=function(x){if(x===still)return;still=x;if(!x){last=performance.now();requestAnimationFrame(tick)}};
Q.addEventListener("focus",function(){qLen=Q.value.length;botDo.type(true)});Q.addEventListener("blur",function(){botDo.type(false)});
Q.addEventListener("input",function(){var n=Q.value.length,d=Math.abs(n-qLen)||1;qLen=n;if(mode!=="type")return;if(phase!==1)look(0,-.6,.5);keys=Math.min(5,keys+d);phase=1;mt=Math.min(mt,20)});
Q.addEventListener("keydown",function(e){if(e.key==="Enter"&&mode==="type"){ent=true;mt=Math.min(mt,20)}});
nP.addEventListener("input",function(){typT=performance.now();if(mode==="cover"&&plan!==1)mt=Math.min(mt,rnd(350,1100))});
nP.addEventListener("focusin",function(e){if(e.target.tagName==="TEXTAREA")botDo.cover(true)});nP.addEventListener("focusout",function(e){if(e.target.tagName==="TEXTAREA")botDo.cover(false)});
})();

theme(store.get("theme")||"dark");
nP.inert=true;
all();
