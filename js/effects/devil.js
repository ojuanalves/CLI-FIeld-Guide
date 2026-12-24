/* fire around the angry robot: ten quick presses. Loaded at the third press, gone when it ends */
"use strict";
/* The fire is a fluid simulation made beforehand and kept as pictures (fire-frames.js). Here they are played, bent by the air,
   lit, and cut around the robot, so it burns behind him. */
var Fire=(function(){
  var W=190,H=150,CX=95,CY=79,pre=null,on=null;
  var FS=["precision highp float;uniform sampler2D B;uniform vec2 R;uniform float t,I,X;",
  "float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}",
  "float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}",
  /* one moment of the fire, between two of its pictures */
  "float f1(vec2 q,float k){k=mod(k,64.);return texture2D(B,(vec2(mod(k,8.),floor(k/8.))+q)/8.).r;}",
  "float fire(vec2 p,float k){float in_=smoothstep(0.,34.,p.y+14.*(n(vec2(p.x*.11,k*.09))-.5));vec2 q=(p+vec2(1.,0.))/vec2(192.,152.);q=clamp(q,.004,.996);float a=floor(k);return mix(f1(q,a),f1(q,a+1.),k-a)*in_;}",
  /* the air moves the tips, never the base */
  "vec2 bend(vec2 p){float u=clamp((CY+26.-p.y)/105.,0.,1.);p.x+=X*u*u*16.;p.x+=(n(vec2(p.y*.05,t*3.))-.5)*7.*u;return p;}",
  "vec3 heat(float v){return vec3(smoothstep(.03,.40,v),smoothstep(.20,.86,v)*.86,smoothstep(.60,1.05,v)*.62);}",
  /* the body of the robot, as a distance: under zero is inside */
  "float body(vec2 p){p-=vec2(CX,CY);return length(max(abs(p)-vec2(9.,1.),0.))-25.;}",
  "void main(){vec2 p=vec2(gl_FragCoord.x/R.x*W0,(1.-gl_FragCoord.y/R.y)*H0),q=bend(p);float fl=.88+.12*sin(t*23.)*sin(t*9.7),k=t*30.,sd=body(p),out_=smoothstep(-5.,1.,sd);q.x=CX+(q.x-CX)*.80;vec2 q0=q;q.y=105.-(105.-q.y)*1.22;",
  /* catching fire and dying down: the cooler gas goes first */
  "float cut=(1.-min(I,1.))*(.75+.5*n(q*.09+vec2(0.,t*4.))),amp=.35+.65*min(I,1.4);",
  "float v=clamp(fire(q,k)*amp*1.06-cut,0.,1.2),w=clamp(fire(vec2(2.*CX-q.x,q.y+3.),k*.83+29.)*amp*.8-cut,0.,1.);float cr=clamp(fire(vec2(CX+(q.x-CX)*.9+3.,q0.y-22.),k*.9+17.)*amp*1.15-cut,0.,1.1)*smoothstep(34.,16.,abs(p.x-CX))*smoothstep(CY-62.,CY-40.,p.y);v=max(max(v,w*.82),cr)*out_*smoothstep(CY+24.,CY+10.,p.y);",
  "vec3 c=heat(v);float a=smoothstep(.02,.34,v);",
  "float d=length((p-vec2(CX,CY-6.))/vec2(1.15,1.));float gl=exp(-d*d/2300.)*.32*min(I,1.3)*fl*out_;",
  "vec4 o=vec4(c*a,a);o.rgb+=vec3(1.,.22,.03)*gl*(1.-a);o.a=max(o.a,gl*.55);",
  /* the light of the flames on the edge of the body */
  "float rim=smoothstep(-9.,-1.,sd)*(1.-out_)*(.35+fire(bend(p+vec2(sign(p.x-CX)*9.,-4.)),k))*min(I,1.2)*.5;o.rgb+=vec3(1.,.45,.10)*rim;o.a=max(o.a,rim*.4);",
  /* sparks: they rise in curls and leave a short trail */
  "for(int i=0;i<14;i++){float m=float(i),sp=.40+h(vec2(m,1.))*.55,l0=t*sp+h(vec2(m,2.)),l=fract(l0),b=floor(l0);vec2 e=vec2(CX+(h(vec2(m,b))-.5)*96.+sin(l*8.+m)*(4.+6.*l)+X*l*18.,CY+24.-l*(70.+h(vec2(b,m))*44.));vec2 r=(p-e)*vec2(1.,.55);float g=smoothstep(1.1*(1.-l*.55),.15,length(r))*(1.-l)*min(I,1.);o.rgb+=vec3(1.,.66,.25)*g;o.a=max(o.a,g);}",
  "float ed=smoothstep(0.,12.,p.x)*smoothstep(0.,12.,W0-p.x)*smoothstep(0.,4.,p.y)*smoothstep(0.,10.,H0-p.y);gl_FragColor=vec4(min(o.rgb,vec3(1.)),clamp(o.a,0.,1.))*ed;}"].join("\n").replace(/W0/g,W+".").replace(/H0/g,H+".").replace(/\bCX\b/g,CX+".").replace(/\bCY\b/g,CY+".");
  function kill(o){o.c.remove();var x=o.g&&o.g.getExtension("WEBGL_lose_context");if(x)x.loseContext()}
  /* asked for at the third quick press; ready long before the tenth */
  function prepare(){
    if(pre||on)return;var o=pre={ok:0},c=o.c=document.createElement("canvas"),g=o.g=c.getContext("webgl",{alpha:true,premultipliedAlpha:true,antialias:false}),im=new Image(),left=1;c.className="h-fire";c.setAttribute("aria-hidden","true");if(!g){o.ok=-1;return}
    var x=g.getExtension("KHR_parallel_shader_compile"),p=o.p=g.createProgram();[[g.VERTEX_SHADER,"attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"],[g.FRAGMENT_SHADER,FS]].forEach(function(q){var s=g.createShader(q[0]);g.shaderSource(s,q[1]);g.compileShader(s);g.attachShader(p,s)});g.linkProgram(p);
    var f=function(){if(pre!==o||left)return;if(x&&!g.getProgramParameter(p,x.COMPLETION_STATUS_KHR))return void setTimeout(f,40);
      if(!g.getProgramParameter(p,g.LINK_STATUS)){console.warn("fire",g.getProgramInfoLog(p));o.ok=-1;return}
      g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);var l=g.getAttribLocation(p,"a");g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
      g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.LUMINANCE,g.LUMINANCE,g.UNSIGNED_BYTE,im);[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]].forEach(function(q){g.texParameteri(g.TEXTURE_2D,q[0],q[1])});
      o.u={};"R t I X".split(" ").forEach(function(k){o.u[k]=g.getUniformLocation(p,k)});c.width=c.height=1;g.viewport(0,0,1,1);g.drawArrays(g.TRIANGLES,0,3);o.ok=1};
    im.onload=function(){left=0;(im.decode?im.decode():Promise.resolve()).then(f,f)};im.onerror=function(){o.ok=-1};
    need("js/effects/fire-frames.js?v=287e260a").then(function(){im.src=window.FIRE},function(){o.ok=-1});
    o.t0=setTimeout(function(){if(pre===o){pre=null;kill(o)}},60000);
  }
  var sm=function(a,b,x){x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
  /* box: where it is drawn. at: centre and width of the robot, which is 84 wide in the units of the fire */
  function start(box,at){
    var o=pre;if(!o||o.ok!==1)return false;stop();pre=null;clearTimeout(o.t0);on=o;var d=Math.min(window.devicePixelRatio||1,2),k=at.w/84;
    o.c.width=W*k*d;o.c.height=H*k*d;o.c.style.cssText="width:"+W*k+"px;height:"+H*k+"px;left:"+(at.x-CX*k)+"px;top:"+(at.y-CY*k)+"px";o.g.viewport(0,0,o.c.width,o.c.height);o.t=0;o.out=0;o.seed=Math.random()*40;box.appendChild(o.c);
    var last=0;o.raf=requestAnimationFrame(function f(n){if(on!==o)return;var dt=last?Math.min(.05,(n-last)/1000):.016;last=n;if(step(o,dt))o.raf=requestAnimationFrame(f)});return true;
  }
  function step(o,dt){
    o.t+=dt;if(o.out)o.out+=dt;var t=o.t,g=o.g,u=o.u,I=sm(.05,.45,t)*(1+.7*Math.exp(-Math.pow((t-.5)/.22,2)))*(1-sm(.1,1.35,o.out));
    g.uniform2f(u.R,o.c.width,o.c.height);g.uniform1f(u.t,t+o.seed);g.uniform1f(u.I,I);g.uniform1f(u.X,Math.sin(t*1.3)*.5+Math.sin(t*3.1)*.3);g.drawArrays(g.TRIANGLES,0,3);
    if(o.out>1.5){stop();return false}return true;
  }
  function end(){if(on&&!on.out)on.out=.001}
  function stop(){var o=on;if(!o)return;on=null;cancelAnimationFrame(o.raf);kill(o)}
  return{prepare:prepare,start:start,end:end,stop:stop,state:function(){return pre?pre.ok:0}};
})();
