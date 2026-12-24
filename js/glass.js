/* liquid glass */
"use strict";
/* ---------- liquid glass ----------
   1. The page elements behind the glass are redrawn (text, boxes, icons) into a texture, at their exact position.
   2. A shader bends that texture through each shape: refraction and mirrored rim that follow the curve.
   One layer for the capsules of the bar, and one per panel (search results, note), so a panel on top
   covers the ones below instead of sharing the same sheet of glass. Panels are more opaque.
   Without WebGL the CSS blur stays. */
(function(){
var snaps=[],blocks=[],icons={},raf=0,until=0,dead=false,colors={},root=document.documentElement;
if(matchMedia("(prefers-reduced-transparency:reduce)").matches)return;
var VS="attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
var FS=["#ifdef GL_FRAGMENT_PRECISION_HIGH","precision highp float;","#else","precision mediump float;","#endif",
"uniform sampler2D T;uniform sampler2D S;uniform vec2 R;uniform float D;uniform vec4 P[6];uniform float C[6];uniform float J;uniform float M;uniform vec3 B;uniform vec3 G;uniform float K;uniform float O;uniform float Z;",
"vec3 tx(vec2 p){return texture2D(T,clamp(p,vec2(.5),R-.5)/R).rgb;}",
"vec3 ts(vec2 p){return texture2D(S,clamp(p,vec2(2.),R-2.)/R).rgb;}",
"vec3 page(vec2 p,float r){vec3 c=tx(p)*2.;float q=r*.707;c+=tx(p+vec2(r,0.))+tx(p-vec2(r,0.))+tx(p+vec2(0.,r))+tx(p-vec2(0.,r))+tx(p+vec2(q,q))+tx(p-vec2(q,q))+tx(p+vec2(q,-q))+tx(p+vec2(-q,q));return c*.1;}",
"vec3 soft(vec2 p){float r=5.;float q=3.6;vec3 c=ts(p)*2.;c+=ts(p+vec2(r,0.))+ts(p-vec2(r,0.))+ts(p+vec2(0.,r))+ts(p-vec2(0.,r))+ts(p+vec2(q,q))+ts(p-vec2(q,q))+ts(p+vec2(q,-q))+ts(p+vec2(-q,q));return c*.1;}",
"float bx(vec2 p,vec4 q,float r){vec2 a=abs(p-q.xy-q.zw*.5)-q.zw*.5+r;return length(max(a,0.))+min(max(a.x,a.y),0.)-r;}",
/* union of all shapes; J > 0 melts neighbours together like liquid */
"float sc(vec2 p){float d=999.;for(int i=0;i<6;i++){if(P[i].z<1.)continue;float e=bx(p,P[i],C[i]);if(J>.5){float m=max(J-abs(d-e),0.)/J;d=min(d,e)-m*m*J*.25;}else d=min(d,e);}return d;}",
"void main(){vec2 p=vec2(gl_FragCoord.x,R.y*D-gl_FragCoord.y)/D;float d=-sc(p);if(d<-.6){float a=Z>.5?(1.-smoothstep(-6.,26.,sc(p-vec2(0.,9.))))*mix(.1,.24,K):0.;gl_FragColor=vec4(0.,0.,0.,a);return;}",
"float h=21.;float top=0.;float bd=999.;for(int i=0;i<6;i++){if(P[i].z<1.)continue;float e=bx(p,P[i],C[i]);if(e<bd){bd=e;top=P[i].y;}}",
"vec2 n=vec2(0.,1.);if(d<h){vec2 g=vec2(sc(p+vec2(.6,0.))-sc(p-vec2(.6,0.)),sc(p+vec2(0.,.6))-sc(p-vec2(0.,.6)));if(length(g)>.01)n=normalize(g);}",
/* flat centre passes the page through 1:1; the rim folds it back at the same scale, so text is mirrored, not stretched */
"float b=h*.78;float t=clamp(1.-d/b,0.,1.);float e=1.-sqrt(max(0.,1.-t*t));float r0=h*.4;float u=d-r0;float sd=r0+sqrt(u*u+1.7)*(u<0.?1.12:1.);float bend=d<h?sd-d:0.;if(Z>.5){bend*=.3;e*=.3;}",
"float bl=mix(1.9,.95,smoothstep(h*.35,h*.8,d));",
"vec2 s=p-n*bend;vec3 c=page(s,bl);",
"float ca=.7*e;c.r=mix(c.r,page(s+n*ca,bl).r,.85);c.b=mix(c.b,page(s-n*ca,bl).b,.85);",
"if(M>.5){c=mix(c,soft(s),mix(.85,1.,smoothstep(h*.2,h*.7,d)));}else{float f=smoothstep(top-6.,top+h*1.3,s.y);c=mix(B,c,mix(.3,1.,f));}",
/* what is just outside, mirrored on the rim */
"float w=pow(t,3.)*(Z>.5?.1:.42);vec2 o=p+n*d*2.;c=mix(c,M>.5?soft(o):page(o,1.6),w);",
"float y=dot(c,vec3(.3,.59,.11));c=mix(vec3(y),c,1.22);",
"c=mix(c,G,mix(Z>.5?O*.86:min(O,.18+M*.14+step(.95,O)*.5),O,smoothstep(h*.12,h*.72,d)));",
"vec2 L=vec2(-.5,-.866);float k=max(dot(n,L),0.);float k2=max(dot(n,-L),0.);float ln=smoothstep(1.5,.2,abs(d-.75));",
"float sp=(pow(k,2.)*.5+pow(k2,3.)*.34+.12)*ln+pow(t,5.)*(k*.13+k2*.09);if(Z>.5)sp=((pow(k,2.)*.16+pow(k2,3.)*.07+.085)*ln)*mix(.8,1.,K);",
"if(K>.5){c+=sp*.8;}else{c=mix(c,vec3(1.),clamp(sp*1.3,0.,1.));c-=vec3(.16,.13,.11)*smoothstep(1.1,.0,abs(d-.2));}",
"float al=clamp(d+.5,0.,1.);gl_FragColor=vec4(clamp(c,0.,1.)*al,al);}"].join("\n");
function sh(gl,k,s){var o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o)||"shader");return o}
function fail(e){dead=true;root.classList.remove("glass-on");if(e&&window.console)console.warn("glass",e.message||e)}
function Layer(cv,panel,tint,op,over){
  var gl=cv.getContext("webgl",{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:"low-power"});if(!gl)throw new Error("no webgl");
  var U={},off=document.createElement("canvas"),cx=off.getContext("2d"),sm=document.createElement("canvas"),sx2=sm.getContext("2d"),X=0,Y=0,W=0,H=0,D=0,shown=false,fx="";
  function tex(u){gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]].forEach(function(x){gl.texParameteri(gl.TEXTURE_2D,x[0],x[1])})}
  this.init=function(){
    var pr=gl.createProgram();gl.attachShader(pr,sh(gl,gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl,gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error("link");gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);var at=gl.getAttribLocation(pr,"a");gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);
    tex(0);tex(1);["T","S","R","D","P","C","J","M","B","G","K","O","Z"].forEach(function(k){U[k]=gl.getUniformLocation(pr,k)});gl.uniform1i(U.T,0);gl.uniform1i(U.S,1);D=0;
  };
  /* b: x,y,w,h of the area; list: [x,y,w,h,radius]; k: melting */
  this.draw=function(b,L,k,keep){
    la=[b,L,k];
    if(!L.length){if(shown){cv.style.visibility="hidden";shown=false}return}
    var d=Math.min(window.devicePixelRatio||1,panel?2:3),x=Math.floor(b[0]),y=Math.floor(b[1]),w=Math.ceil(b[2]),h=Math.ceil(b[3]);
    if(w!==W||h!==H||d!==D){W=w;H=h;D=d;[off,cv].forEach(function(c){c.width=Math.round(W*D);c.height=Math.round(H*D)});sm.width=Math.max(1,Math.round(W/3));sm.height=Math.max(1,Math.round(H/3));cv.style.width=W+"px";cv.style.height=H+"px";gl.viewport(0,0,cv.width,cv.height)}
    if(x!==X||y!==Y||!shown){X=x;Y=y;cv.style.transform="translate("+X+"px,"+Y+"px)"}
    if(keep!==true||fx!==X+" "+Y+" "+W+" "+H+" "+D){fx=X+" "+Y+" "+W+" "+H+" "+D;
    paint(cx,scrollY,X,Y,W,H,D,panel);if(over)over(cx,X,Y,W,H,D);
    gl.activeTexture(gl.TEXTURE0);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,off);
    if(panel){sx2.imageSmoothingQuality="high";sx2.drawImage(off,0,0,sm.width,sm.height);gl.activeTexture(gl.TEXTURE1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,sm)}}
    var P=new Float32Array(24),C=new Float32Array(6);L.slice(0,6).forEach(function(p,i){P.set([p[0]-X,p[1]-Y,p[2],p[3]],i*4);C[i]=Math.min(p[4],p[2]/2,p[3]/2)});
    gl.uniform2f(U.R,W,H);gl.uniform1f(U.D,D);gl.uniform4fv(U.P,P);gl.uniform1fv(U.C,C);gl.uniform1f(U.J,k||0);gl.uniform1f(U.M,panel?1:0);gl.uniform3fv(U.B,colors.b);gl.uniform3fv(U.G,colors[tint||"g"]);gl.uniform1f(U.K,colors.dark?1:0);gl.uniform1f(U.O,op||(tint?.965:panel?.84:.74));gl.uniform1f(U.Z,op?1:0);
    gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
    /* only the part with glass, and its shadow, is worked out */
    var bx0=W,by0=H,bx1=0,by1=0;L.forEach(function(p){bx0=Math.min(bx0,p[0]-X);by0=Math.min(by0,p[1]-Y);bx1=Math.max(bx1,p[0]-X+p[2]);by1=Math.max(by1,p[1]-Y+p[3])});
    var m=op?44:2,sx=Math.max(0,Math.floor((bx0-m)*D)),sy=Math.max(0,Math.floor((H-by1-m)*D));gl.enable(gl.SCISSOR_TEST);gl.scissor(sx,sy,Math.max(0,Math.ceil((bx1+m)*D)-sx),Math.max(0,Math.ceil((H-by0+m)*D)-sy));gl.drawArrays(gl.TRIANGLES,0,3);gl.disable(gl.SCISSOR_TEST);
    if(!shown){cv.style.visibility="visible";shown=true}
  };
  this.init();var me=this,la=null,lose=gl.getExtension("WEBGL_lose_context"),out=false;
  /* give the graphics memory back, and take it again */
  this.release=function(){if(out||!lose)return;
    /* still on the screen: a plain picture of it stays in its place */
    if(shown&&!document.hidden&&la)try{me.draw(la[0],la[1],la[2],true);var s=document.createElement("canvas");s.width=cv.width;s.height=cv.height;s.getContext("2d").drawImage(cv,0,0);s.className=cv.className;s.style.cssText=cv.style.cssText;s.setAttribute("aria-hidden","true");cv.parentNode.insertBefore(s,cv);snaps.push(s)}catch(x){}
    /* a canvas that lost its context can show up as a white block */
    out=true;cv.style.visibility="hidden";lose.loseContext();[off,cv,sm].forEach(function(c){c.width=c.height=1});W=H=D=0;fx="";shown=false};
  this.restore=function(){if(!out)return false;out=false;lose.restoreContext();return true};
  cv.addEventListener("webglcontextlost",function(e){e.preventDefault();if(!out)fail("context lost")});
  cv.addEventListener("webglcontextrestored",function(){try{me.init();dead=false;root.classList.add("glass-on");measure()}catch(e){fail(e)}});
}
var A,ZR,ZN=[];try{A=new Layer($("canvas.gl"),false);ZR=new Layer($("canvas.gr"),true);0}catch(e){fail(e);return}
root.classList.add("glass-on");

/* --- display list, one block per command / section, built only when it gets near the top --- */
function collect(){
  blocks=[];var y=scrollY;
  $$(".ph,.sec>h2,.sec-p,.cmd,.scale,.dir,.tbl,.hidden-l",main).forEach(function(e){var r=e.getBoundingClientRect();if(r.height)blocks.push({e:e,a:r.top+y,b:r.bottom+y,l:null})});
  /* the sidebar does not scroll with the page */
  sb=innerWidth>1020?{e:side,y:y,t:side.scrollTop,l:null}:null;
}
var sb=null;
var clear=function(c){return !c||c==="transparent"||/, 0\)$|\/ 0\)$/.test(c)};
function list(root){
  var out=[],Y=scrollY,rg=document.createRange();
  (function walk(e,op){
    if(e.nodeType===3){
      if(!/\S/.test(e.data))return;
      var cs=getComputedStyle(e.parentNode),re=/\S+/g,m,font=cs.fontStyle+" "+cs.fontWeight+" "+cs.fontSize+" "+cs.fontFamily;
      while((m=re.exec(e.data))){rg.setStart(e,m.index);rg.setEnd(e,m.index+m[0].length);var rs=rg.getClientRects();
        if(rs.length===1){var r=rs[0];if(r.width)out.push({k:1,s:m[0],f:font,c:cs.color,x:r.left,y:r.top+Y,w:r.width,h:r.height,o:op})}
        else if(rs.length>1){for(var i=m.index;i<m.index+m[0].length;i++){rg.setStart(e,i);rg.setEnd(e,i+1);var q=rg.getBoundingClientRect();if(q.width)out.push({k:1,s:e.data[i],f:font,c:cs.color,x:q.left,y:q.top+Y,w:q.width,h:q.height,o:op})}}}
      return;
    }
    if(e.nodeType!==1)return;
    var cs=getComputedStyle(e);if(cs.display==="none"||cs.visibility==="hidden")return;
    op*=+cs.opacity;if(op<.03)return;
    var r=e.getBoundingClientRect(),tag=e.tagName.toLowerCase();
    if(tag==="svg"){if(e.classList.contains("topo")){var kz=r.width/e.viewBox.baseVal.width;$$(".zn,.b,.yb,use,text:not(.pt)",e).forEach(function(q){var b=q.getBoundingClientRect(),c=getComputedStyle(q);if(!b.width)return;if(q.tagName==="use")out.push({k:2,id:q.getAttribute("href").slice(1),c:c.color,l:c.getPropertyValue("--ib"),x:b.left,y:b.top+Y,w:b.width,h:b.height,a:0,o:op});else if(q.tagName==="text")out.push({k:1,s:q.textContent,f:c.fontWeight+" "+parseFloat(c.fontSize)*kz+"px "+c.fontFamily,c:c.fill,x:b.left,y:b.top+Y,w:b.width,h:b.height,o:op});else out.push({k:0,x:b.left,y:b.top+Y,w:b.width,h:b.height,r:Math.min(15*kz,b.height/2),b:c.fill,bw:[1,1,1,1],bc:[c.stroke,c.stroke,c.stroke,c.stroke],o:op})});return}var u=$("use",e);if(u&&r.width){var tf=cs.transform,an=0;if(tf&&tf!=="none"){var mm=tf.match(/matrix\(([^,]+),([^,]+)/);if(mm)an=Math.atan2(+mm[2],+mm[1])}out.push({k:2,id:u.getAttribute("href").slice(1),c:cs.color,l:cs.getPropertyValue("--ib"),x:r.left,y:r.top+Y,w:r.width,h:r.height,a:an,o:op})}return}
    if(cs.display!=="contents"&&r.width&&r.height){
      var bw=[cs.borderTopWidth,cs.borderRightWidth,cs.borderBottomWidth,cs.borderLeftWidth].map(parseFloat),bc=[cs.borderTopColor,cs.borderRightColor,cs.borderBottomColor,cs.borderLeftColor],hasB=bw.some(function(w,i){return w&&!clear(bc[i])});
      if(!clear(cs.backgroundColor)||hasB)out.push({k:0,x:r.left,y:r.top+Y,w:r.width,h:r.height,r:Math.min(parseFloat(cs.borderTopLeftRadius)||0,r.height/2,r.width/2),b:clear(cs.backgroundColor)?"":cs.backgroundColor,bw:hasB?bw:null,bc:bc,o:op});
      if(cs.textDecorationLine==="underline"&&tag!=="a")out.push({k:0,x:r.left,y:r.bottom+Y-2,w:r.width,h:1,r:0,b:cs.textDecorationColor,o:op});
    }
    if(tag==="input"||tag==="select"){
      var tv=tag==="select"?(e.selectedOptions[0]||{}).textContent:e.value||e.placeholder;
      if(tv)out.push({k:1,s:tv,f:cs.fontWeight+" "+cs.fontSize+" "+cs.fontFamily,c:cs.color,x:r.left+parseFloat(cs.paddingLeft)+parseFloat(cs.borderLeftWidth),y:r.top+Y,w:0,h:r.height,o:op*(e.value?1:.6)});return}
    /* a closed example still has a size, but it is not on the screen */
    if(tag==="details"&&!e.open){walk($("summary",e),op);return}
    for(var n=e.firstChild;n;n=n.nextSibling)walk(n,op);
  })(root,1);
  return out;
}
function icon(id,c,l){
  l=id.indexOf("f-")?"":l;var k=id+c+l,o=icons[k];if(o)return o.ok?o.i:null;
  var s=document.getElementById(id);if(!s)return null;o=icons[k]={ok:false,i:new Image()};
  var ln=id.indexOf("u-")===0;
  o.i.onload=function(){o.ok=true;kick(0)};
  o.i.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="192" height="192" viewBox="'+s.getAttribute("viewBox")+'" style="color:'+c+'"'+(ln?' fill="none" stroke="'+c+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"':"")+">"+(l?"<style>[fill=currentColor]{stroke:currentColor;stroke-width:"+l+";stroke-linejoin:round}</style>":"")+s.innerHTML+"</svg>");
  return null;
}
function rr(cx,x,y,w,h,r){cx.beginPath();if(r<.5){cx.rect(x,y,w,h);return}cx.moveTo(x+r,y);cx.arcTo(x+w,y,x+w,y+h,r);cx.arcTo(x+w,y+h,x,y+h,r);cx.arcTo(x,y+h,x,y,r);cx.arcTo(x,y,x+w,y,r);cx.closePath()}
function paint(cx,sy,ox,oy,W,H,D,panel){
  sy+=oy;cx.setTransform(D,0,0,D,-ox*D,0);cx.globalAlpha=1;cx.fillStyle=colors.bg;cx.fillRect(ox,0,W,H);
  if(colors.sw>ox){cx.fillStyle=colors.side;cx.fillRect(ox,0,colors.sw-ox,H)}
  cx.textBaseline="alphabetic";cx.imageSmoothingQuality="high";
  for(var i=0;i<blocks.length;i++){
    var b=blocks[i];if(b.b<sy-20||b.a>sy+H+20)continue;if(!b.l)b.l=list(b.e);
    items(cx,b.l,sy,ox,W,H);
  }
  if(panel&&sb&&colors.sw>ox){
    if(!sb.l){sb.y=scrollY;sb.t=side.scrollTop;sb.l=list(side).filter(function(o){return o.w<colors.sw-2||o.k})}
    cx.save();cx.beginPath();cx.rect(ox,66-oy,colors.sw-ox,innerHeight);cx.clip();items(cx,sb.l,sb.y+oy+side.scrollTop-sb.t,ox,W,H);cx.restore();
  }
  cx.globalAlpha=1;
}
function items(cx,l,sy,ox,W,H){
    for(var j=0;j<l.length;j++){
      var o=l[j],y=o.y-sy;if(y>H||y+o.h<0||o.x>ox+W||o.x+o.w<ox-1&&o.w)continue;cx.globalAlpha=o.o;
      if(o.k===1){
        if(cx.font!==o.f0){cx.font=o.f;o.f0=cx.font}cx.fillStyle=o.c;
        if(o.as===undefined){var m=cx.measureText(o.s),A=m.fontBoundingBoxAscent,Z=m.fontBoundingBoxDescent;if(!A){var fs=parseFloat((o.f.match(/([\d.]+)px/)||[0,13])[1]);A=fs*.97;Z=fs*.24}o.as=(o.h-(A+Z))/2+A;o.sx=o.w&&m.width?o.w/m.width:1}
        if(Math.abs(o.sx-1)>.004){cx.save();cx.translate(o.x,y+o.as);cx.scale(o.sx,1);cx.fillText(o.s,0,0);cx.restore()}else cx.fillText(o.s,o.x,y+o.as);
      }else if(o.k===2){var im=icon(o.id,o.c,o.l);if(im){if(o.a){cx.save();cx.translate(o.x+o.w/2,y+o.h/2);cx.rotate(o.a);cx.drawImage(im,-o.w/2,-o.h/2,o.w,o.h);cx.restore()}else cx.drawImage(im,o.x,y,o.w,o.h)}}
      else{
        if(o.b){rr(cx,o.x,y,o.w,o.h,o.r);cx.fillStyle=o.b;cx.fill()}
        if(o.bw){var w=o.bw;if(w[0]&&w[0]===w[1]&&w[1]===w[2]&&w[2]===w[3]){rr(cx,o.x+w[0]/2,y+w[0]/2,o.w-w[0],o.h-w[0],Math.max(0,o.r-w[0]/2));cx.strokeStyle=o.bc[0];cx.lineWidth=w[0];cx.stroke()}
          else{if(w[0]){cx.fillStyle=o.bc[0];cx.fillRect(o.x,y,o.w,w[0])}if(w[2]){cx.fillStyle=o.bc[2];cx.fillRect(o.x,y+o.h-w[2],o.w,w[2])}if(w[3]){cx.fillStyle=o.bc[3];cx.fillRect(o.x,y,w[3],o.h)}}}
      }
    }
}
function rgb(c){var t=document.createElement("canvas");t.width=t.height=1;var q=t.getContext("2d");q.fillStyle=c;q.fillRect(0,0,1,1);var d=q.getImageData(0,0,1,1).data;return[d[0]/255,d[1]/255,d[2]/255]}
var pills=[],pb=null;
function measure(){
  var st=getComputedStyle(root),dark=root.dataset.theme!=="light",sd=side.getBoundingClientRect();
  colors={bg:st.getPropertyValue("--bg").trim(),side:st.getPropertyValue("--side-bg").trim(),sw:innerWidth>1020?Math.max(0,sd.right):0,dark:dark};colors.b=rgb(colors.bg);colors.g=dark?[.115,.155,.185]:[1,1,1];
  pillsNow();collect();kick(0);
}
function pillsNow(){
  pills=$$(".pill").filter(function(p){return innerWidth<=1020||!p.classList.contains("p-brand")}).map(function(p){var r=p.getBoundingClientRect();return[r.left,r.top,r.width,r.height,r.height/2]}).filter(function(p){return p[2]>1});
  /* in steps, so the field can grow taller without a new canvas */
  pb=[0,0,root.clientWidth,Math.ceil((pills.reduce(function(m,p){return Math.max(m,p[1]+p[3])},0)+36)/16)*16];
}
/* area to draw for a panel, with room for the rim; clipped to the window */
function area(l,t,r,b){var vw=root.clientWidth,x=Math.max(0,l-26),y=Math.max(0,t-26);return[x,y,Math.max(1,Math.min(vw,r+26)-x),Math.max(1,Math.min(innerHeight,b+26)-y)]}
var room=null,moveTo=0,still=false,moveY=0,moveN=0;
/* for this long only shapes move: the picture of the page behind them stays as it is */
glassMove=function(ms){moveTo=performance.now()+ms;moveY=scrollY;moveN=0;kick(ms)};
function panels(){
  var q=box.hidden?null:boxRect();
  if(q){
    /* room for where it is going, taken once: a canvas that changes size every frame is what makes an opening stutter */
    var g=glassGoal,b=[Math.min(q[0],g?g[0]-8:q[0]),q[1],Math.max(q[0]+q[2],g?g[0]+g[1]+8:0),Math.max(q[1]+q[3],room?0:q[1]+Math.min(Math.max(600,innerHeight*.76),innerHeight-84)+8)];
    room=room?[Math.min(room[0],b[0]),Math.min(room[1],b[1]),Math.max(room[2],b[2]),Math.max(room[3],b[3])]:b;ZR.draw(area(room[0],room[1],room[2],room[3]),[[q[0],q[1],q[2],q[3],21]],0,still)}
  else{room=null;ZR.draw(0,[])}
  /* notes: the ones on top get the glass first, the rest keep the CSS blur */
  var E=$$(".notes",nP).sort(function(a,b){return b.style.zIndex-a.style.zIndex}).slice(0,5);
  ZN.forEach(function(z){if(z.e&&(E.indexOf(z.e)<0||!z.e.isConnected)){z.e.classList.remove("lq");z.e=null;z.l.draw(0,[]);z.c.remove()}});
  E.forEach(function(e){
    var z=ZN.filter(function(q){return q.e===e})[0]||ZN.filter(function(q){return !q.e})[0];
    if(!z){var c=document.createElement("canvas");c.className="gl2 gn";c.setAttribute("aria-hidden","true");nP.insertBefore(c,e);try{z={c:c,l:new Layer(c,true,"n")}}catch(x){c.remove();return}ZN.push(z)}
    if(z.e!==e){z.e=e;nP.insertBefore(z.c,e);e.classList.add("lq")}
    var cs=getComputedStyle(e);if(cs.visibility==="hidden"){z.l.draw(0,[]);return}
    var k=cs.getPropertyValue("--note").trim();if(z.k!==k){z.k=k;z.n=rgb(k)}colors.n=z.n;
    var m=e.getBoundingClientRect();z.c.style.zIndex=e.style.zIndex;z.c.style.opacity=cs.opacity;var a=area(m.left,m.top,m.right,m.bottom),fo=e._fold||0,X=m.right-a[0],Y=m.bottom-a[1];
    /* the folded corner is no longer there */
    z.c.style.clipPath=fo>.4?"polygon(0 0,"+a[2]+"px 0,"+a[2]+"px "+(Y-fo)+"px,"+X+"px "+(Y-fo)+"px,"+(X-fo)+"px "+Y+"px,"+(X-fo)+"px "+a[3]+"px,0 "+a[3]+"px)":"";
    z.l.draw(a,[[m.left,m.top,m.width,m.height,13]]);
  });
}
/* what the menus and the bubble have behind them: the page, and the notes on top of it, text included */
function noteList(e,n){
  var a=$("textarea",e),v=$(".nv",e),m=e.getBoundingClientRect(),k=[n.t.length,n.t.slice(0,4000),(n.m||[]).join(),m.left,m.top,m.width,m.height,a.scrollTop,n.c,colors.dark,scrollY].join("|");if(e._gk===k)return e._gl;
  if(!(n.m&&n.m.length)){v.textContent=n.t+"\\u200b";v.style.width=a.clientWidth+"px";v.scrollTop=a.scrollTop}
  var q=$(".qb",e),h=q.hidden;q.hidden=true;e._gl=list(e);q.hidden=h;e._gk=k;nView(n);return e._gl}
function under(cx,X,Y,W,H,D){
  if(!nP.classList.contains("open"))return;cx.setTransform(D,0,0,D,-X*D,0);
  nVis().sort(function(a,b){return(a.z||0)-(b.z||0)}).forEach(function(n){var e=nEls[n.id];if(!e)return;var m=e.getBoundingClientRect();if(m.right<X||m.left>X+W||m.bottom<Y||m.top>Y+H)return;
    cx.save();rr(cx,m.left,m.top-Y,m.width,m.height,13);cx.clip();cx.globalAlpha=.965;cx.fillStyle=getComputedStyle(e).getPropertyValue("--note");cx.fillRect(m.left,m.top-Y,m.width,m.height);items(cx,noteList(e,n),scrollY+Y,X,W,H);cx.restore();cx.globalAlpha=1})}
var GP={};
function gpMake(id){var c=document.createElement("canvas");c.className="gl2 gp "+id;c.setAttribute("aria-hidden","true");document.body.insertBefore(c,id==="m"?popE:bubE);return GP[id]={c:c,l:new Layer(c,true,null,id==="m"?.86:.84,under)}}
/* id: m menu, b bubble; q: left, top, width, height for a menu, edges for the bubble; fresh: what is behind may have changed; an: 1 comes in, -1 goes out */
glassPop=function(id,q,L,k,fresh,an,al){
  if(dead||!colors.b)return;try{var g=GP[id]||gpMake(id);
  if(an!==undefined){g.c.classList.toggle("in",an===1);g.c.classList.toggle("bye",an===-1)}if(!L)return;if(!L.length){g.l.draw(0,[]);g.c.classList.remove("in","bye");return}
  var b=id==="m"?[q[0],q[1],q[0]+q[2],q[1]+q[3]]:q,x=Math.max(0,b[0]-40),y=Math.max(0,b[1]-34);g.c.style.opacity=al===undefined||al>=1?"":al;if(id==="m")g.c.style.transformOrigin=q[0]+q[2]/2+"px "+(q[1]+q[3]/2)+"px";
  g.l.draw([x,y,Math.max(1,Math.min(root.clientWidth,b[2]+40)-x),Math.max(1,Math.min(innerHeight,b[3]+44)-y)],L,k,!fresh)}catch(e){fail(e)}};
function frame(now){
  raf=0;if(dead||!pb||!colors.b)return;
  still=now<moveTo&&scrollY===moveY&&moveN++>0;
  try{A.draw(pb,pills,0,still);panels();glassHook.forEach(function(f){f()})}catch(e){fail(e);return}
  if(snaps.length){snaps.forEach(function(s){s.remove()});snaps=[]}
  if(now<until)raf=requestAnimationFrame(frame);
}
function kick(ms,now){until=Math.max(until,performance.now()+(ms||0));if(now){cancelAnimationFrame(raf);raf=0;frame(now);return}if(!raf)raf=requestAnimationFrame(frame)}
glassKick=kick;
glassNote=function(){kick(0)};
var pU=0,pR=0;glassPills=function(ms){pU=performance.now()+ms;if(!pR)pR=requestAnimationFrame(function f(n){pR=0;if(!pb)return;pillsNow();kick(0,n);if(n<pU)pR=requestAnimationFrame(f)})};
glassSync=function(){measure();kick(0,performance.now())};
side.addEventListener("scroll",function(){kick(180)},{passive:true});side.addEventListener("transitionend",function(){if(sb)sb.l=null;kick(0)});
new MutationObserver(function(){if(sb)sb.l=null;kick(0)}).observe(side,{childList:true,subtree:true,attributes:true,attributeFilter:["class","hidden"]});
var mt=0;function soon(ms){clearTimeout(mt);mt=setTimeout(function(){var w=moveTo-performance.now();if(w>0)soon(w+30);else measure()},typeof ms==="number"?ms:60)}
addEventListener("scroll",function(){kick(180)},{passive:true});
addEventListener("resize",function(){room=null;glassGoal=null;soon()});main.addEventListener("input",soon);main.addEventListener("toggle",soon,true);main.addEventListener("scroll",soon,true);
new MutationObserver(function(){soon(30)}).observe(main,{childList:true,subtree:true});
new MutationObserver(function(){soon(20)}).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme","lang"]});
if(window.ResizeObserver){var ro=new ResizeObserver(function(){soon(20)});$$(".pill").forEach(function(p){ro.observe(p)});var ro2=new ResizeObserver(function(){kick(0)});[box,nP].forEach(function(p){ro2.observe(p)})}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){soon(0)});
soon(0);
/* called by js/idle.js when nobody is there */
var rested=false;
glassRest=function(x){
  if(x===rested)return;rested=x;
  if(x){if(dead){rested=false;return}dead=true;cancelAnimationFrame(raf);raf=0;clearTimeout(mt);ZN.forEach(function(z){if(z.e&&document.hidden)z.e.classList.remove("lq");colors.n=z.n;z.l.release();z.c.remove()});ZN=[];for(var k in GP){GP[k].l.release();GP[k].c.remove()}GP={};A.release();ZR.release();blocks=[];icons={};if(sb)sb.l=null;pb=null}
  else{ZR.restore();if(!A.restore()){dead=false;soon(0)}}
};
})();

/* small screens: open the example already on the highlighted part of the drawing */
main.addEventListener("toggle",function(e){var s=e.target.open&&$(".tp-s",e.target);if(!s||s.scrollWidth<=s.clientWidth)return;var a=s.getBoundingClientRect(),q=$$(".hn .b,.ll.hit,.ln1.hit,.on .b",s).map(function(x){return x.getBoundingClientRect()}),l=Math.min.apply(0,q.map(function(x){return x.left})),r=Math.max.apply(0,q.map(function(x){return x.right}));s.scrollLeft+=(l+r)/2-a.left-a.width/2},true);
