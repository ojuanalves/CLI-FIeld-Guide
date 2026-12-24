/* robot */
"use strict";
/* ---------- robot: eyes lead, head follows, everything drifts; nothing is a fixed clip ---------- */
var botDo={};
(function(){
var B=$(".bot");if(!B)return;var P=function(c){return $("."+c,B)},R=Math.random,rnd=function(a,b){return a+R()*(b-a)},sg=function(){return R()<.5?-1:1},lim=function(v,a){return v<-a?-a:v>a?a:v};
var el={};"all face eyes el er al ar sl sr earl earr shade glow kr".split(" ").forEach(function(c){el[c]=P(c)});
/* critically damped channels with a softened target, so moves ease in as well as out */
var C={y:0,p:0,r:0,h:0,z:1,gx:0,gy:0,L:1,R:1,o:1,K:1100,x0:150,y0:690,r0:0,s0:0,x1:580,y1:690,r1:0,s1:0,F:0,a0:236,b0:552,a1:496,b1:552,T:0,n0:.5,n1:.5,i0:.5,i1:.5,u0:1,u1:1},S={};for(var k in C)S[k]={v:C[k],s:0,m:C[k],t:C[k],w:7};
S.gx.w=S.gy.w=30;"x0 y0 r0 s0 x1 y1 r1 s1 F".split(" ").forEach(function(k){S[k].w=17});S.K.w=15;S.a0.w=S.a1.w=26;S.b0.w=S.b1.w=38;S.T.w=13;"n0 n1 i0 i1 u0 u1".split(" ").forEach(function(k){S[k].w=16});S.L.w=S.R.w=11;S.o.w=8;S.h.w=11;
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
/* one hand at a time: 0 is the left one on the screen, 1 the right one. r: 0 is fingers up, clockwise.
   g is the shape: o open, m relaxed, f closed, p only the index finger. u: 1 thumb inwards, -1 outwards */
var SHAPE={o:[1,1],m:[.45,.45],f:[0,0],p:[0,1]};
function paw(k,x,y,r,s,w,g,u){S["x"+k].t=x;S["y"+k].t=y;S["r"+k].t=r||0;S["s"+k].t=s==null?1:s;["x","y","r"].forEach(function(q){S[q+k].w=w||14});S["y"+k].w*=.86;shape(k,g,u)}
function shape(k,g,u){g=SHAPE[g||"m"];S["n"+k].t=g[0];S["i"+k].t=g[1];S["u"+k].t=u||1}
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
 wave:[.7,function(){look(.1,.05,.7,{L:1.08,R:1.08,o:.62,r:5});paw(1,752,262,14,1,13,"o");S.h.s-=120;sway(6,175,function(d){S.r1.t=16+d*24;S.x1.t=752+d*30;S.y1.t=262+(d>0?10:0)});plan.push([260,function(){shape(1,"m");down();look(0,0,.6)}]);return 380}],
 scratch:[.7,function(){look(.35,.45,.6,{r:-7,L:1.05,R:.9});paw(0,150,150,112,.95,13,"o");S.y0.w=19;S.x0.w=10;S.x0.m=S.x0.v=20;sway(9,105,function(d){S.x0.t=158+d*20;S.y0.t=148-d*7;S.n0.t=S.i0.t=d>0?1:.55;kick(0,d*46)});plan.push([320,function(){down();blink();look(0,.1,.6)}]);return 430}],
 think:[.7,function(){look(.55,.55,.55,{r:7,R:1.1,L:.94});paw(1,470,556,-24,.92,12,"p");sway(5,340,function(d){S.i1.t=d>0?1:.62;S.r1.t=-24+d*4;S.gx.t=.55-.2*d});plan.push([620,function(){paw(1,744,250,8,1,15,"p");look(.1,.25,.8,{L:1.24,R:1.24});kick(0,-110);kick(1,110);S.h.s-=170}],[640,function(){down();look(0,.1,.6)}]);return 700}],
 stretch:[.5,function(){look(0,.4,.8,{o:.09,z:1.05});paw(0,-6,196,-20,1,7,"f");paw(1,739,196,20,1,7,"f");kick(0,-70);kick(1,70);plan.push([720,function(){S.p.t=.62;S.z.t=1.08;S.y0.t=S.y1.t=128;S.x0.t=-34;S.x1.t=767;shape(0,"o");shape(1,"o")}],[620,function(){down();S.z.t=1;S.p.t=-.12;S.h.s+=130;S.o.t=.4}],[500,function(){blink();look(0,0,.6)}]);return 260}],
 yawn:[.5,function(){look(-.1,.42,.8,{o:.1,r:-6,z:1.04});S.o.w=4;paw(0,318,508,58,1.02,10,"m",-1);sway(4,250,function(d){S.r0.t=58+d*5;S.x0.t=318+d*6});plan.push([120,function(){S.z.t=1.075;S.p.t=.62}],[380,function(){S.o.w=9;S.o.t=.55;S.z.t=1;S.p.t=-.1;down()}],[420,function(){blink();S.o.t=1}]);return 420}],
 hop:[.6,function(){look(rnd(-.3,.3),.2,.7,{L:1.12,R:1.12,o:.7});plan.push([330,function(){S.h.s-=430;kick(0,-140);kick(1,140)}],[330,function(){S.h.s-=330;S.r.t=sg()*7}],[420,function(){S.h.s-=200;S.r.t=0}]);return 130}],
 dance:[.6,function(){look(0,.1,.6,{o:.56,L:1.06,R:1.06});sway(10,235,function(d,i){S.r.t=d*10;S.y.t=d*.22;S.gx.t=d*.3;S.h.s-=125;kick(0,d*60);kick(1,d*60);paw(0,4,d>0?300:470,d>0?-8:-64,.95,16,i%4<2?"f":"o");paw(1,729,d>0?470:300,d>0?64:8,.95,16,i%4<2?"f":"o")});plan.push([380,function(){down();S.r.t=0;look(0,0,.6);blink()}]);return 200}],
 cheer:[.5,function(){look(0,.2,.7,{L:1.14,R:1.14,o:.6});S.h.s+=90;paw(0,60,520,-10,.9,15,"f");paw(1,673,520,10,.9,15,"f");plan.push([230,function(){S.h.s-=420;paw(0,-8,190,-22,1,17,"o");paw(1,741,190,22,1,17,"o");kick(0,-140);kick(1,140)}],[330,function(){S.h.s-=260;S.r0.t=-6;S.r1.t=6}],[230,function(){S.r0.t=-26;S.r1.t=26}],[420,function(){down();look(0,0,.6)}]);return 190}],
 hide:[.45,function(){S.K.t=600;B.classList.add("edge");look(0,0,.4,{h:360});paw(0,206,588,176,.92,14,"m",-1);paw(1,526,588,184,.92,14,"m",-1);plan.push([620,function(){look(-.8,.2,.3,{h:176,L:1.12,R:1.12})}],[620,function(){look(.8,.2,.3,{h:176,L:1.12,R:1.12})}],[420,function(){look(0,-.2,.3,{h:360})}],[900,function(){down();look(0,.2,.7,{L:1.26,R:1.26});S.h.s-=720;kick(0,-170);kick(1,170)}]);return 700}],
 /* only with the dark glasses on */
 push:[2,function(){look(rnd(-.1,.1),-.15,.6,{r:-3});paw(1,446,470,-36,.9,14,"p");plan.push([190,function(){S.x1.t=434;S.y1.t=414;S.p.t=.2;S.h.s-=60}],[430,function(){S.y1.t=406}],[420,function(){down();look(sg()*.4,.1,.7,{r:sg()*5})}]);return 360},lite],
 wipe:[5,function(){look(-.1,-.2,.7,{o:.35,r:4});paw(1,560,196,-74,1,13,"m");plan.push([360,function(){paw(1,250,176,-86,1,8,"m");S.r.t=-7}],[330,function(){heat=Math.min(heat,46);D3.forEach(function(d){d.t=d.t>0&&d.t<1?1:d.t});paw(1,756,330,64,1,17,"o")}],[420,function(){down();S.h.s+=70;look(0,-.25,.7,{o:.6})}]);return 460},function(){return lite()&&heat>62}],
 fan:[4,function(){look(.3,.3,.6,{o:.45,r:6});paw(1,716,318,-16,1,14,"o");sway(12,100,function(d){S.r1.t=-16+d*26;S.x1.t=716+d*20;kick(1,d*30)});plan.push([360,function(){down();S.h.s+=50;look(0,-.2,.6,{o:.8})}]);return 380},function(){return lite()&&heat>46}],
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
  /* the shoulder is a point of the body, so it goes through the same moves */
  var ra=(r+sy*3)*Math.PI/180,co=Math.cos(ra),si=Math.sin(ra);
  LM.forEach(function(q,i){var d=i?1:-1,X=(366+d*270-sy*16-366)*z,Y=400+86*z-540;limb(q,i,d,366+X*co-Y*si+sy*20,540+X*si+Y*co-sp*13+h,fx,fy)});
  el.kr.setAttribute("height",f(700+S.K.v));
  stem(el.sl,el.al,A[0].a,67);stem(el.sr,el.ar,A[1].a,668);
  el.earl.setAttribute("transform","translate("+f(-sy*(sy<0?24:15))+" "+f(sp*10)+")");el.earr.setAttribute("transform","translate("+f(-sy*(sy>0?24:15))+" "+f(sp*10)+")");
  el.shade.setAttribute("opacity",f(c01(.42+sy*.4-sp*.4)));el.glow.setAttribute("transform","translate("+f(-sy*26)+" "+f(sp*12+Math.abs(r)*.5)+") rotate("+f(-r*.45)+" 366 360)");
}
/* one arm for everything. It slides out of the side of the body, bends at the elbow (the free length pushes the curve
   out and down) and ends at the wrist, so the hand never comes loose. Resting, it is inside the body and not drawn */
function limb(q,i,d,ax,ay,fx,fy){
  var m=S.T.v<.004?0:S.T.v,mx=function(a,b){return a+(b-a)*m},g=function(k){return S[k+i].v},s=mx(g("s"),.84);
  if(s<.05){if(q.on){q.on=0;q.g.style.display=q.b.style.display="none"}return}if(!q.on){q.on=1;q.g.style.display=q.b.style.display=""}
  var k=Math.min(1,s*1.15),x=mx(g("x")+fx,g("a")),y=mx(g("y")+fy,g("b")-8),r=mx(g("r"),180+d*12+S["a"+i].s*.01),u=mx(g("u"),-1),n=mx(g("n"),.4),e=mx(g("i"),.55);
  x=ax+(x-ax)*Math.min(1,s*1.3);y=ay+(y-ay)*Math.min(1,s*1.3);
  var a=r*Math.PI/180,wx=x-Math.sin(a)*46*s,wy=y+Math.cos(a)*46*s,cx=wx-ax,cy=wy-ay,l=Math.hypot(cx,cy)||1;cx/=l;cy/=l;
  var dot=d*.8*cx+.6*cy,free=Math.min(l*.42,Math.max(l*.13,Math.sqrt(Math.max(0,350*350-l*l))*.36))*k,ex=(ax+wx)/2+(d*.8-dot*cx)*free,ey=(ay+wy)/2+(.6-dot*cy)*free+1;
  var D="M"+f(ax)+" "+f(ay)+"Q"+f(ex)+" "+f(ey)+" "+f(wx)+" "+f(wy);
  q.t.forEach(function(p,j){p.setAttribute("d",D);p.setAttribute("stroke-width",f([50,38,8][j]*k))});q.t[2].setAttribute("transform","translate(-7 -8)");
  /* a hand out of the body has its arm coming from behind it; over the body it comes out of a socket */
  var bk=B.classList.contains("edge")?0:d*(x-366)>(q.w?292:318)&&d*(ex-366)>200?1:0;if(bk!==q.w){q.w=bk;(bk?BK:q.g).insertBefore(q.b,bk?null:q.h);q.k.style.display=bk?"none":""}
  if(!bk)q.k.setAttribute("transform","translate("+f(ax)+" "+f(ay)+") scale("+f(k)+")");
  q.h.setAttribute("transform","translate("+f(x)+" "+f(y)+") rotate("+f(r)+") scale("+f((i?-1:1)*u*s)+" "+f(s)+")");
  var F=[fing(-30,n),fing(0,(n+e)/2>e?n:n*.5+e*.5),fing(28,e),"M22 8L"+f(62)+" "+f(-4)];
  if(e-n>.3){F[1]=fing(0,n);F[2]=fing(6,e)}
  q.p.forEach(function(o){F.forEach(function(v,j){o[j].setAttribute("d",v)})})}
/* a finger slides in and out of the palm */
function fing(a,e){a*=Math.PI/180;var l=36+e*48;return"M0 0L"+f(Math.sin(a)*l)+" "+f(-Math.cos(a)*l)}
/* the glasses go where the paw that holds them goes */
var SH=$(".shades",B),wear=0,D3=$$(".dr",B).map(function(e,i){return{e:e,t:-1,w:i,i:i}});
function glasses(){
  if(!wear)return;var dx=S.x1.v-562,dy=S.y1.v-404;SH.style.cssText="transition:none;opacity:"+f(1-sst(150,225,dy))+";transform:translate("+f(dx)+"px,"+f(dy)+"px) rotate("+f(lim(dx*.05+dy*.07,26))+"deg)"}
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
function hands(a,F){["x0","y0","r0","s0","x1","y1","r1","s1"].forEach(function(k,i){S[k].t=a[i]});S.F.t=F?1:0;S.T.t=0;[0,1].forEach(function(k){if(a!==OFF)shape(k,"o",-1)})}
var OFF=[96,486,0,0,636,486,0,0],EYES=[262,392,24,1.24,470,392,-24,1.24];
var BK=$(".bk",B),LM=$$(".lm",B).map(function(g){var c=$(".hd",g).children;return{g:g,on:0,t:$$(".tb path",g),b:$(".tb",g),k:$(".sk",g),w:0,h:$(".hd",g),p:[$$("path",c[0]),$$("path",c[1])]}}),kEl=$$(".tkb .k",B),lastK=1;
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
   if(q<.36){l[4]=566;l[5]=486;l[6]=-8;hands(l,1);look(tx,ty,.35,{L:1.18,R:1.18,r:rnd(2,8)})}
   else if(q<.44){hands(EYES,1);look(0,-.1,.6);osc={y:.24,p:0,f:12,t:0}}
   else if(q<.62){l[0]=166;l[1]=486;l[2]=8;hands(l,1);look(tx,ty,.35,{L:1.18,R:1.18,r:rnd(-8,-2)})}
   else if(q<.86){l[0]=246;l[4]=486;l[1]=l[5]=506;l[2]=10;l[6]=-10;hands(l,1);look(tx*.9,ty,.3,{L:1.22,R:1.22,h:-14});if(R()<.5)blink()}
   else{l[0]=176;l[4]=556;l[1]=l[5]=424;l[2]=-12;l[6]=12;hands(l,1);look(tx,ty,.4,{L:.8,R:.8,o:.7})}
   return busy?rnd(620,1150):rnd(700,1200)}
};
function enter(m){cut();mode=m;hold=1;plan=[];S.K.t=1100;B.classList.remove("edge");S.o.w=8;S.r.w=7;droop=0;B.classList.toggle("zz",m==="sleep");B.classList.toggle("typing",m==="type");
  "x0 y0 r0 x1 y1 r1".split(" ").forEach(function(k){S[k].w=m==="type"?34:17});
  if(!m||m==="sleep")hands(OFF,0);
  if(m==="type"){hands(OFF,0);S.T.t=1;rest();look(0,-.6,.5);keys=phase=0;ent=false;mt=560}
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
     wear=1;["x","y","r","s"].forEach(function(k,i){S[k+1].v=S[k+1].m=[562,404,0,1][i];S[k+1].s=0});paw(1,562,404,-34,1,14,"f");["r","n","i","u"].forEach(function(k){S[k+1].v=S[k+1].m=S[k+1].t});SH.style.cssText="transition:none;opacity:1;transform:none";look(0,-.05,.6,{r:-2});
     seq([[260,function(){paw(1,676,500,16,1,11,"f");look(.5,-.35,.5,{L:1.1,R:1.1,o:.7})}],[420,function(){paw(1,700,664,150,.9,14,"f")}],[460,function(){wear=0;SH.style.cssText="transition:none";setTimeout(function(){if(!wear)SH.style.cssText=""},60);down();S.o.w=9;look(.05,.2,.8,{L:1.18,R:1.18,r:4});blink()}],[700,function(){S.h.s-=140;look(0,.1,.7,{o:.6,L:1.06,R:1.06,r:-4})}]]);return}
   B.classList.add("irk","bare");S.o.w=18;look(0,-.12,.8,{o:.2,r:-5,L:.95,R:.95});osc={y:.24,p:0,f:17,t:0};S.h.s+=120;
   seq([[520,function(){paw(0,214,250,82,1.06,13,"m",-1);look(-.5,-.2,.6,{o:.3,r:-8})}],
     [850,function(){look(.55,-.15,.6,{o:.26,r:6});S.x0.t=246;S.r0.t=88}],
     [800,function(){look(-.2,.3,.6,{o:.16,r:-6});S.x0.t=206;S.y0.t=270;S.r0.t=78;S.h.s+=90}],
     [650,function(){osc={y:.3,p:0,f:15,t:0,k:1.6};S.h.s-=190;kick(0,-120);kick(1,120)}],
     [900,function(){look(.1,-.3,.7,{o:.22,r:4});paw(0,96,486,20,0);S.p.s-=1.4}],
     [500,function(){B.classList.remove("bare");wear=1;["x","y"].forEach(function(k,i){S[k+1].v=S[k+1].m=[690,600][i];S[k+1].s=0});paw(1,706,668,150,.95,14,"o");look(.6,-.4,.5,{o:.34,r:5});glasses()}],
     [420,function(){paw(1,690,500,10,1,11,"f")}],
     [460,function(){paw(1,562,404,-34,1,10,"f");look(0,-.05,.6,{o:.2,r:0})}],
     [640,function(){wear=0;SH.style.cssText="";S.h.s+=80;osc={y:0,p:.16,f:14,t:0};B.classList.remove("irk");S.o.t=1}],
     [240,function(){paw(1,446,468,-36,.9,14,"p")}],
     [260,function(){S.x1.t=434;S.y1.t=408;S.p.t=.24;S.r.t=6}],
     [520,function(){down();look(.25,.2,.8,{r:7,L:1.05,R:1.05});kick(0,-70);kick(1,70);S.h.s-=120}]])}
};
draw();if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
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
