#version 300 es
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
