import{S as Z,_ as ie}from"./chunks/Subscribe.DO09zIoP.js";import{_ as le,v as ce,$ as de,o as R,c as B,j as o,n as ee,F as O,p as te,a as I,E as F,k as D,B as Y,N as fe,b as ue,H as pe,t as U}from"./chunks/framework.DGQkgb7p.js";import{A as H,a as he,B as me,b as ve,G as ge,c as _e,F as ye,C as be,d as xe}from"./chunks/theme.cNq4REnX.js";const Ae="/whale.webp",{sin:u,cos:_,PI:V,floor:we}=Math,ne=2*V;function S(p,e){const i=Math.min(e*(p.length-1),p.length-1.000001),t=we(i),n=i-t,l=p[Math.max(0,t-1)],c=p[t],a=p[t+1],s=p[Math.min(p.length-1,t+2)];return c+.5*n*(a-l+n*(2*l-5*c+4*a-s+n*(3*(c-a)+s-l)))}function Ee(){const p=[],e=[];let t=0;function n(a,s,d,f){for(let h=0;h<=a;h++){const m=h/a,[y,x]=f(m),A=t,w=[];for(let E=0;E<=s;E++){const v=(E/s-.5)*ne;if(w.push([_(v)*y,u(v)*x,m,v,d]),h&&E){const b=t-s-2;e.push(b,b+1,t,b,t,t-1)}t++}p.push({start:A,u:m,part:d,vertices:w,ring:h})}}n(144,96,0,a=>{const s=Math.sqrt(Math.min(1,a*22)),d=s*S([62,97,132,163,186,191,183,161,131,99,73,53,38,30,16],a);return[s*S([90,137,170,197,205,202,175,142,116,91,63,44,32,24,10],a),d]});for(const a of[-1,1])n(64,24,a,s=>[S([69,93,99,93,89,82,71,54,40,24,0],s)*(1+.038*u(19*V*s)),S([48,42,32,24,21,19,15,11,8,6,0],s)]),n(60,24,a*2,s=>[S([52,84,108,117,118,116,109,94,74,52,0],s),S([27,25,23,21,17,15,12,9,7,4,0],s)]);n(22,16,3,a=>[S([85,40,19,8,0],a),24*(1-a)]);const l=new Float32Array(t*6);for(const{start:a,vertices:s}of p)s.forEach(([,,d,f,h],m)=>l.set([d,f,Math.abs(h)],(a+m)*6+3));function c(a){const s=a*ne/8,d=2*s+.32*u(s)+.15*u(2*s),f=.85+.15*_(s),h=.09*u(s+.5),m=_(h),y=u(h);let x=0,A=0,w=0,E,v,b,G;for(const{start:se,u:r,part:g,vertices:oe,ring:X}of p){let P,T,C=0,k=0,q=0;if(g===0)w=.08-.81*r*r*r+f*(.101*u(d+.9)+.74*r*r*u(d-3.65*r)),r>0&&(x+=1318/144*_(w),A+=1318/144*u(w)),X===Math.round(144*.36)&&(E=x,v=A),X===Math.round(144*.67)&&(b=x,G=A),P=x,T=A,k=w;else if(Math.abs(g)===1){const z=.508+.037*g+.112*u(s-.8*r)+.085*u(d-.9*r+g*.55),L=.21+.082*_(s-.5*r)+.208*g,M=663*r;P=E+M*u(L)+67*r*r,T=v+32+M*_(L)*u(z)+60*u(V*r),C=g*(142+M*_(L)*_(z)),k=-.34+.1*_(d-r),q=-g*z}else if(Math.abs(g)===2){k=-.97+.4*u(d-4.4-.46*r);const z=S([-15,-15,-7,4,15,31,52,78,108,147,190],r);P=x+z*_(k),T=A+z*u(k)-58*r*r-9*g*r+26*u(d-4.3)*r*r,C=g*174*r}else P=b+87*r,T=G-96-51*r,k=-.08;const W=_(k),j=u(k),J=_(q),ae=u(q);let N=se*6;for(const[z,L]of oe){const M=g===0?0:z,re=g===0?z:g===3?L:0,$=g===3?0:L,K=T+M*j+$*W*J,Q=C+re+$*ae;l[N]=P+M*W-$*j*J,l[N+1]=K*m-Q*y,l[N+2]=K*y+Q*m,N+=6}}}return{data:l,indices:new Uint16Array(e),pose:c}}const ze=`#version 300 es
precision highp float;
in vec3 point;
in vec3 skin;
uniform float time;
uniform highp int pass;
out vec4 color;

float hash(vec2 p){
  vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float bell(float x){return exp(-x*x);}
float dots(vec2 p, float size){
  vec2 d=fract(p)-.5;
  return exp(-dot(d,d)/size);
}

void main(){
  if(pass!=0){
    float brightness=1.-smoothstep(.15,.5,length(gl_PointCoord-.5));
    float alpha=brightness*sin(3.14159265*skin.x);
    vec3 dust=mix(vec3(.035,.36,1.),vec3(.71,.96,1.),smoothstep(.77,.99,skin.y));
    if(pass==2){
      alpha*=.52*sin(3.14159265*skin.y);
      dust=vec3(.36,.69,1.);
    } else {
      alpha*=.76*smoothstep(0.,.55,skin.z);
    }
    color=vec4(dust*alpha,alpha);
    return;
  }
  vec3 n=normalize(cross(dFdx(point),dFdy(point)));
  if(n.z<0.) n=-n;
  float u=skin.x, v=skin.y;
  bool body=skin.z<.5;
  float rim=pow(1.-n.z,2.);
  float light=max(0.,dot(n, normalize(vec3(-.35,-.82,.38))));
  float glow=.129+.36*light+.74*rim+.066*sin(14.*u+3.*v);
  vec2 uv=vec2(u*115.,v*11.);
  if(!body) uv*=vec2(.45,.36);
  float flow=fract(uv.y);
  float grooves=body?smoothstep(.02,.42,v)*(1.-smoothstep(.36,.66,u)):0.;
  glow+=grooves*(.205+.21*cos(uv.y*6.283));
  glow+=.1*bell((flow-.5)*11.);
  float seed=hash(floor(uv));
  float pulse=bell(10.*sin(3.14159*(u-time/4.+floor(uv.y)*.037)));
  float spark=dots(uv,.021)*(.12+seed*.76+pulse*.8);
  vec2 fine=uv*2.3;
  spark+=dots(fine,.028)*step(.50,hash(floor(fine)))*.55;
  if(body){
    float mouth=-.15+.28*pow(max(0.,1.-u/.320),2.);
    glow-=.42*bell((v-mouth)*36.)*(1.-smoothstep(.275,.325,u));
    vec2 eye=vec2((u-.320)*60.,(v+.112)*13.);
    float d=length(eye);
    glow+=.52*bell((d-1.24)*3.)-.29*bell((d-1.)*5.);
    if(d<.8){glow=-.25; spark=.55*bell((d-.62)*6.)+1.5*bell(length(eye+vec2(.24,.22))*4.);}
  }
  vec3 base=mix(vec3(.001,.028,.26),vec3(.02,.37,.96),smoothstep(-.04,.62,glow));
  base=mix(base,vec3(.39,.87,1.),smoothstep(.45,1.1,glow));
  color=vec4(base+spark*vec3(.73,1.,1.),1.);
}
`,Ie=`#version 300 es
layout(location=0) in vec3 position;
layout(location=1) in vec3 uv;
uniform float time;
uniform int pass;
out vec3 point;
out vec3 skin;
mat2 rotate(float a) {return mat2(cos(a), sin(a), -sin(a), cos(a));}
void main(){
  float cycle=time*.78539816;
  vec3 p=position-vec3(630.,0.,0.);
  p.xz=rotate(-.52+.035*sin(cycle))*p.xz;
  p.yz=rotate(.105)*p.yz;
  p.xy=rotate(.24+.035*sin(cycle+.6))*p.xy;
  p.xy+=vec2(-133.-22.*sin(cycle),-48.-39.*cos(cycle));
  // Particles detach from the moving surface and drift into the wake.
  if(pass==1){
    float id=float(gl_VertexID);
    vec3 seed=fract(vec3(id)*vec3(.75487766,.56984029,.41931767));
    float age=fract(seed.x+cycle/3.14159265);
    float spread=(.19+.85*uv.x*uv.x)*age;
    p+=vec3(85.*seed.z,151.*(seed.y-.57),90.*seed.y)*spread;
    gl_PointSize=1.2+2.3*seed.z;
    skin=vec3(age,seed.z,seed.y);
  } else if(pass==2){
    float x=float(gl_VertexID%220)/219.;
    float z=float(gl_VertexID/220)/21.;
    p=vec3((x-.5)*1710.,414.+85.*z+43.*sin(12.*x+4.*z-cycle)+30.*sin(7.*x+cycle),-1050.);
    gl_PointSize=2.;
    skin=vec3(x,z,0.);
  } else {
    skin=uv;
  }
  point=p;
  gl_Position=vec4(p.x/863.,-p.y/575.3333,-p.z/1800.,1.);
}`;function Re(p){const e=p.getContext("webgl2",{alpha:!0,antialias:!0});if(!e)return null;const i=e.createProgram();for(const[f,h]of[[e.VERTEX_SHADER,Ie],[e.FRAGMENT_SHADER,ze]]){const m=e.createShader(f);e.shaderSource(m,h),e.compileShader(m),e.attachShader(i,m),e.deleteShader(m)}if(e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))return console.warn(e.getProgramInfoLog(i)),e.deleteProgram(i),null;e.useProgram(i),e.enable(e.DEPTH_TEST);const t=e.getUniformLocation(i,"pass"),n=e.getUniformLocation(i,"time"),{pose:l,data:c,indices:a}=Ee(),s=e.createBuffer(),d=e.createBuffer();e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,s),e.bufferData(e.ELEMENT_ARRAY_BUFFER,a,e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,d),e.bufferData(e.ARRAY_BUFFER,c.byteLength,e.DYNAMIC_DRAW);for(let f=0;f<2;f++)e.enableVertexAttribArray(f),e.vertexAttribPointer(f,3,e.FLOAT,!1,24,12*f);return{draw(f){l(f),e.viewport(0,0,p.width,p.height),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.uniform1f(n,f),e.bufferSubData(e.ARRAY_BUFFER,0,c),e.uniform1i(t,0),e.drawElements(e.TRIANGLES,a.length,e.UNSIGNED_SHORT,0),e.depthMask(!1),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.uniform1i(t,1),e.drawArrays(e.POINTS,0,c.length/6),e.uniform1i(t,2),e.drawArrays(e.POINTS,0,220*22),e.disable(e.BLEND),e.depthMask(!0)},dispose(){e.deleteBuffer(d),e.deleteBuffer(s),e.deleteProgram(i)}}}const ke={__name:"Whale",setup(p){const e=te(null),i=te(!1);let t;return ce(()=>{const n=e.value,l=matchMedia("(prefers-reduced-motion: reduce)");let c,a,s,d=1.15,f=!1,h=!1;function m(v){a=requestAnimationFrame(m),!(v-s<1e3/32)&&(s&&(d+=(v-s)/1e3),s=v,c.draw(d%8),i.value=!0)}function y(){cancelAnimationFrame(a),s=0,l.matches&&(i.value=!1),!(h||l.matches||!f||document.hidden)&&(c??(c=Re(n)),c&&(a=requestAnimationFrame(m)))}function x(v){v.preventDefault(),cancelAnimationFrame(a),h=!0,c=null,i.value=!1}function A(){h=!1,y()}const w=new ResizeObserver(([v])=>{const b=Math.min(1152,Math.ceil(v.contentRect.width*Math.min(2,devicePixelRatio)/3)*3);b&&n.width!==b&&(n.width=b,n.height=b*2/3)});w.observe(n);const E=new IntersectionObserver(([v])=>{f=v.isIntersecting,y()});E.observe(n),document.addEventListener("visibilitychange",y),l.addEventListener("change",y),n.addEventListener("webglcontextlost",x),n.addEventListener("webglcontextrestored",A),t=()=>{cancelAnimationFrame(a),E.disconnect(),w.disconnect(),document.removeEventListener("visibilitychange",y),l.removeEventListener("change",y),n.removeEventListener("webglcontextlost",x),n.removeEventListener("webglcontextrestored",A),c==null||c.dispose()}}),de(()=>t==null?void 0:t()),(n,l)=>(R(),B(O,null,[o("img",{class:ee({hidden:i.value}),fetchpriority:"high",src:Ae,width:"1536",height:"1024",alt:""},null,2),o("canvas",{ref_key:"canvas",ref:e,width:"1152",height:"768",class:ee({hidden:!i.value})},null,2)],64))}},Se=le(ke,[["__scopeId","data-v-8588a17a"]]),Fe={class:"lab"},Be={class:"hero"},Le={class:"wrap"},Me={class:"copy"},Pe={class:"actions"},Te={href:"#explore",class:"action primary"},De={class:"visual","aria-hidden":"true"},Ne={class:"sea",viewBox:"0 0 1440 126",preserveAspectRatio:"none","aria-hidden":"true"},Ue=["d"],Oe={class:"wrap sections"},Ce={id:"explore"},qe={class:"topics"},$e=["href"],Ye={class:"symbol"},He={class:"reading"},Ve={class:"section-title"},Ge={class:"all-notes",href:"/library.html"},Xe=["href"],We={__name:"Home",setup(p){const e=[[me,"AI 知识科普","从零开始，读懂大模型和 AI 原理","/notes/context.html","#306bff"],[ve,"AI 产品探索","对比热门产品，找到适合你的 AI","/notes/products.html","#7851ec"],[ge,"AI 工具导航","按场景挑选写作、绘图和办公工具","/tools.html","#009d99"],[_e,"AI 前沿动态","跟踪模型发布，读懂技术新进展","/frontier.html","#287bdc"],[ye,"AI 实战应用","跟着案例，用 AI 解决日常难题","/notes/practice.html","#db7c23"],[be,"AI 编程开发","探索编程助手、开发技巧与开源项目","/notes/code.html","#565ee3"]];return(i,t)=>(R(),B("main",Fe,[o("section",Be,[o("div",Le,[o("div",Me,[t[1]||(t[1]=o("div",{class:"eyebrow"},[o("span"),I(" DAYU AI LAB")],-1)),t[2]||(t[2]=o("h1",null,[I("大鱼"),o("span",null,"AI"),I("研究室")],-1)),t[3]||(t[3]=o("h2",null,"探索 AI 的无限可能",-1)),t[4]||(t[4]=o("p",null,[I("从知识科普到产品体验，从实用工具到真实案例，"),o("br"),I("和大鱼一起看懂 AI，用好 AI。")],-1)),o("div",Pe,[o("a",Te,[t[0]||(t[0]=I("开始探索 ",-1)),F(D(H),{size:18})]),F(Z)])]),o("div",De,[F(Se)])]),(R(),B("svg",Ne,[(R(),B(O,null,Y(18,n=>o("path",{key:n,d:`M-100 ${n*5} C235 ${140-n*4} 424 ${-18+n*8} 820 ${70+n*2} S1320 ${-25+n*6} 1540 ${58-n*2}`},null,8,Ue)),64))]))]),o("div",Oe,[o("section",Ce,[t[5]||(t[5]=o("h2",{class:"section-title"},[I("探索研究室 "),o("span",null,"EXPLORE")],-1)),o("div",qe,[(R(),B(O,null,Y(e,([n,l,c,a,s])=>o("a",{key:l,href:a,style:fe({"--accent":s})},[o("span",Ye,[(R(),ue(pe(n),{size:26,"stroke-width":1.8}))]),o("div",null,[o("h3",null,U(l),1),o("p",null,U(c),1)]),F(D(he),{class:"go",size:18})],12,$e)),64))])]),o("section",He,[o("div",null,[o("h2",Ve,[t[7]||(t[7]=I(" 最新文章 ",-1)),t[8]||(t[8]=o("span",null,"NOTES",-1)),o("a",Ge,[t[6]||(t[6]=I("全部文章 ",-1)),F(D(H),{size:16})])]),(R(!0),B(O,null,Y(D(xe).slice(0,4),n=>(R(),B("a",{class:"note",key:n.url,href:n.url},[o("small",null,U(n.category),1),o("h3",null,U(n.title),1),F(D(H),{size:18})],8,Xe))),128))]),o("aside",null,[t[9]||(t[9]=o("img",{src:ie,alt:"",width:"62",height:"62",loading:"lazy"},null,-1)),t[10]||(t[10]=o("h3",null,"你好，我是大鱼",-1)),t[11]||(t[11]=o("p",null," 我在公众号里拆解 AI 原理，试用新产品，也分享自己踩过的坑。希望每次读完，你都能带走一个可以马上试试的方法。 ",-1)),F(Z)])])])]))}},Ze=JSON.parse('{"title":"大鱼AI研究室","titleTemplate":false,"description":"","frontmatter":{"layout":"page","title":"大鱼AI研究室","titleTemplate":false},"headers":[],"relativePath":"index.md","filePath":"index.md"}'),je={name:"index.md"},et=Object.assign(je,{setup(p){return(e,i)=>(R(),B("div",null,[F(We)]))}});export{Ze as __pageData,et as default};
