/* burning skull: ten quick presses on the robot. Loaded at the third press, gone when it ends */
"use strict";
/* The skull and the fire were made beforehand (a 3D model and a fluid simulation) and come as pictures, in skull-frames.js and
   fire-frames.js. Here they are only put together: the flames lean with the head, light it, and pass in front of the jaw. */
var Hell=(function(){
  var W=190,H=150,CX=95,CY=60,FW=50,FH=95,TN=17,JN=5,pre=null,on=null,rnd=function(a,b){return a+Math.random()*(b-a)};
  var FS=["precision highp float;uniform sampler2D T;uniform sampler2D B;uniform vec2 R;uniform float t,Y,J,A,I,K,X;",
  "float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}",
  "float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}",
  "vec4 fr(vec2 q,float y,float j){return texture2D(T,vec2((y+clamp(q.x,.01,.99))/TN,(j+clamp(q.y,.01,.99))/JN));}",
  "vec2 loc(vec2 p){p-=vec2(CX,CY);float c=cos(A),s=sin(A);p=vec2(c*p.x+s*p.y,-s*p.x+c*p.y);return p/vec2(FW,FH)+.5;}",
  "float box(vec2 q){return step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.);}",
  "vec4 skull(vec2 p){vec2 q=loc(p);float y0=floor(Y),j0=floor(J),fy=smoothstep(.2,.8,Y-y0),fj=smoothstep(.2,.8,J-j0),y1=min(y0+1.,TN-1.),j1=min(j0+1.,JN-1.);return mix(mix(fr(q,y0,j0),fr(q,y1,j0),fy),mix(fr(q,y0,j1),fr(q,y1,j1),fy),fj)*box(q);}",
  "float sil(vec2 p){vec2 q=loc(p);return fr(q,floor(Y+.5),floor(J+.5)).a*box(q);}",
  /* one moment of the fire, between two of its pictures */
  "float f1(vec2 q,float k){k=mod(k,64.);return texture2D(B,(vec2(mod(k,8.),floor(k/8.))+q)/8.).r;}",
  "float fire(vec2 p,float k){vec2 q=(p+vec2(1.,0.))/vec2(192.,152.);q=clamp(q,.004,.996);float a=floor(k);return mix(f1(q,a),f1(q,a+1.),k-a);}",
  /* the air drags the flames behind the head: nothing at the chin, more the higher they are */
  "vec2 bend(vec2 p){float u=clamp((CY+45.-p.y)/105.,0.,1.);p.x+=X*u*u*34.+sin(A)*(CY-p.y)*.8*(1.-u*.5);p.x+=(n(vec2(p.y*.05,t*3.))-.5)*5.*u;return p;}",
  "vec3 heat(float v){return vec3(smoothstep(.03,.40,v),smoothstep(.20,.86,v)*.86,smoothstep(.60,1.05,v)*.62);}",
  "void main(){vec2 p=vec2(gl_FragCoord.x/R.x*W0,(1.-gl_FragCoord.y/R.y)*H0),q=bend(p);float fl=.88+.12*sin(t*23.)*sin(t*9.7),k=t*30.;",
  /* catching fire and dying down: the cooler gas goes first */
  "float cut=(1.-min(I,1.))*(.75+.5*n(q*.09+vec2(0.,t*4.))),amp=.35+.65*min(I,1.4);",
  "float v=clamp(fire(q,k)*amp*1.06-cut,0.,1.2),w=clamp(fire(vec2(2.*CX-q.x,q.y+3.),k*.83+29.)*amp*.8-cut,0.,1.);v=max(v,w*.82);",
  "vec3 c=heat(v);float a=smoothstep(.02,.34,v);",
  "float d=length((p-vec2(CX,CY-8.))/vec2(1.,1.15));float gl=exp(-d*d/1500.)*.30*min(I,1.3)*fl;",
  "vec4 o=vec4(c*a,a);o.rgb+=vec3(1.,.22,.03)*gl*(1.-a);o.a=max(o.a,gl*.55);",
  /* the skull, lit by the flames next to it */
  "vec4 s=skull(p)*K;float L=fire(bend(p+vec2(-9.,-4.)),k),Q=fire(bend(p+vec2(9.,-4.)),k);float rl=clamp(1.-sil(p+vec2(-3.,-2.5)),0.,1.),rr=clamp(1.-sil(p+vec2(3.,-2.5)),0.,1.);s.rgb+=s.a*vec3(1.,.40,.08)*(rl*(.25+L)+rr*(.25+Q))*.55*min(I,1.2);s.rgb*=.90+.16*fl;",
  "o=s+o*(1.-s.a);",
  /* a few tongues in front of the jaw, so it sits inside the fire */
  "float z=clamp(fire(vec2(2.*CX-q.x,q.y+34.)+vec2((n(vec2(p.y*.06,t*2.))-.5)*16.,0.),k*.9+11.)*amp-cut-.12,0.,1.)*smoothstep(CY+4.,CY+34.,p.y)*smoothstep(CY+54.,CY+38.,p.y);float zc=smoothstep(.05,.5,z)*.62;o.rgb=o.rgb*(1.-zc*.7)+heat(z)*zc;o.a=max(o.a,zc);",
  /* sparks: they rise in curls and leave a short trail */
  "for(int i=0;i<12;i++){float m=float(i),sp=.40+h(vec2(m,1.))*.55,l0=t*sp+h(vec2(m,2.)),l=fract(l0),b=floor(l0);vec2 e=vec2(CX+(h(vec2(m,b))-.5)*66.+sin(l*8.+m)*(4.+6.*l)+X*l*26.,CY+26.-l*(74.+h(vec2(b,m))*44.));vec2 r=(p-e)*vec2(1.,.55);float g=smoothstep(1.25*(1.-l*.55),.15,length(r))*(1.-l)*min(I,1.);o.rgb+=vec3(1.,.66,.25)*g;o.a=max(o.a,g);}",
  "float ed=smoothstep(0.,12.,p.x)*smoothstep(0.,12.,W0-p.x)*smoothstep(0.,4.,p.y)*smoothstep(0.,10.,H0-p.y);gl_FragColor=vec4(min(o.rgb,vec3(1.)),clamp(o.a,0.,1.))*ed;}"].join("\n").replace(/W0/g,W+".").replace(/H0/g,H+".").replace(/\bCX\b/g,CX+".").replace(/\bCY\b/g,CY+".").replace(/\bFW\b/g,FW+".").replace(/\bFH\b/g,FH+".").replace(/\bTN\b/g,TN+".").replace(/\bJN\b/g,JN+".");
  function kill(o){o.c.remove();var x=o.g&&o.g.getExtension("WEBGL_lose_context");if(x)x.loseContext()}
  /* asked for at the third quick press; ready long before the tenth */
  function prepare(){
    if(pre||on)return;var o=pre={ok:0},c=o.c=document.createElement("canvas"),g=o.g=c.getContext("webgl",{alpha:true,premultipliedAlpha:true,antialias:false}),im=[new Image(),new Image()],left=2;c.className="h-fire";c.setAttribute("aria-hidden","true");if(!g){o.ok=-1;return}
    var x=g.getExtension("KHR_parallel_shader_compile"),p=o.p=g.createProgram();[[g.VERTEX_SHADER,"attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"],[g.FRAGMENT_SHADER,FS]].forEach(function(q){var s=g.createShader(q[0]);g.shaderSource(s,q[1]);g.compileShader(s);g.attachShader(p,s)});g.linkProgram(p);
    var f=function(){if(pre!==o||left)return;if(x&&!g.getProgramParameter(p,x.COMPLETION_STATUS_KHR))return void setTimeout(f,40);
      if(!g.getProgramParameter(p,g.LINK_STATUS)){console.warn("fire",g.getProgramInfoLog(p));o.ok=-1;return}
      g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);var l=g.getAttribLocation(p,"a");g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
      g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);im.forEach(function(m,i){g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,g.createTexture());var k=i?g.LUMINANCE:g.RGBA;g.texImage2D(g.TEXTURE_2D,0,k,k,g.UNSIGNED_BYTE,m);[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]].forEach(function(q){g.texParameteri(g.TEXTURE_2D,q[0],q[1])});g.uniform1i(g.getUniformLocation(p,i?"B":"T"),i)});
      o.u={};"R t Y J A I K X".split(" ").forEach(function(k){o.u[k]=g.getUniformLocation(p,k)});c.width=c.height=1;g.viewport(0,0,1,1);g.drawArrays(g.TRIANGLES,0,3);o.ok=1};
    im.forEach(function(m){m.onload=function(){left--;(m.decode?m.decode():Promise.resolve()).then(f,f)};m.onerror=function(){o.ok=-1}});
    Promise.all([need("js/effects/skull-frames.js?v=01900011"),need("js/effects/fire-frames.js?v=287e260a")]).then(function(){im[0].src=window.SKULL;im[1].src=window.FIRE},function(){o.ok=-1});
    o.t0=setTimeout(function(){if(pre===o){pre=null;kill(o)}},60000);
  }
  var sm=function(a,b,x){x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
  /* at: where the head goes; back: called when the robot has to be underneath, already shaking */
  function start(at,back){
    var o=pre;if(!o||o.ok!==1)return false;stop();pre=null;clearTimeout(o.t0);on=o;var d=Math.min(window.devicePixelRatio||1,2);
    o.c.width=W*d;o.c.height=H*d;o.c.style.cssText="width:"+W+"px;height:"+H+"px;left:"+(at.x-CX)+"px;top:"+(at.y-CY)+"px";o.g.viewport(0,0,o.c.width,o.c.height);o.back=back;
    o.t=0;o.seed=rnd(0,40);o.y=0;o.a=0;o.j=0;o.ty=0;o.ta=0;o.tj=.3;o.n=.7;o.w=9;o.x=0;document.body.appendChild(o.c);
    var last=0;o.raf=requestAnimationFrame(function f(n){if(on!==o)return;var dt=last?Math.min(.05,(n-last)/1000):.016;last=n;if(step(o,dt))o.raf=requestAnimationFrame(f)});return true;
  }
  var E=7.4;
  function step(o,dt){
    o.t+=dt;var t=o.t,g=o.g,u=o.u,py=o.y;
    if(t<E){
      /* long stillness, then the neck snaps */
      o.n-=dt;if(o.n<0){var q=Math.random();o.w=q<.6?30:5;if(q<.6){o.ta=rnd(-.3,.3);o.ty=rnd(-.55,.55)}else{o.ty=rnd(-.15,.25);o.ta=rnd(-.09,.09)}o.tj=Math.random()<.45?rnd(.7,1):rnd(.03,.35);o.n=rnd(.35,1.2)}
      var e=1-Math.exp(-dt*o.w);o.y+=(o.ty-o.y)*e;o.a+=(o.ta-o.a)*e;o.j+=(o.tj-o.j)*(1-Math.exp(-dt*7));
    }else{
      /* in pain: shakes its head, mouth open, and the fire goes out */
      var s=t-E,am=sm(0,.25,s)*.58,ph=s*13;o.y+=(Math.sin(ph)*am-o.y)*(1-Math.exp(-dt*26));o.a+=(Math.sin(ph*.5+.6)*.2*sm(0,.3,s)-o.a)*(1-Math.exp(-dt*18));o.j+=((s<.95?1:.1)-o.j)*(1-Math.exp(-dt*9));
      if(s>1.05&&o.back){var b=o.back;o.back=null;b(ph)}
    }
    o.x+=((o.y-py)/Math.max(dt,.004)*-.16-o.x)*(1-Math.exp(-dt*7));
    var I=sm(0,.35,t)*(1+.7*Math.exp(-Math.pow((t-.42)/.22,2)))*(1-sm(E+.35,E+1.75,t)),K=sm(.12,.42,t)*(1-sm(E+1.05,E+1.6,t));
    g.uniform2f(u.R,o.c.width,o.c.height);g.uniform1f(u.t,t+o.seed);g.uniform1f(u.Y,Math.max(0,Math.min(TN-1,8+o.y/.075)));g.uniform1f(u.J,Math.max(0,Math.min(JN-1,o.j*(JN-1))));g.uniform1f(u.A,o.a);g.uniform1f(u.I,I);g.uniform1f(u.K,K);g.uniform1f(u.X,Math.max(-1.2,Math.min(1.2,o.x)));g.drawArrays(g.TRIANGLES,0,3);
    if(t>E+1.85){stop();return false}return true;
  }
  function stop(){var o=on;if(!o)return;on=null;cancelAnimationFrame(o.raf);kill(o)}
  return{prepare:prepare,start:start,stop:stop,state:function(){return pre?pre.ok:0},step:function(dt){if(on){cancelAnimationFrame(on.raf);step(on,dt)}}};
})();
