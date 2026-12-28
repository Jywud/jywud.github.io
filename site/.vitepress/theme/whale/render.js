import { createModel } from './model.js';
import fragment from './skin.glsl?raw';

const vertex = `#version 300 es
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
}`;

export function renderer(canvas) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, src] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment]
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn(gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  const pass = gl.getUniformLocation(program, 'pass');
  const time = gl.getUniformLocation(program, 'time');
  const { pose, data, indices } = createModel();
  const index = gl.createBuffer(),
    buffer = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, index);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);
  for (let i = 0; i < 2; i++) {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 24, 12 * i);
  }
  return {
    draw(t) {
      pose(t);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(time, t);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, data);
      gl.uniform1i(pass, 0);
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
      gl.depthMask(false);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.uniform1i(pass, 1);
      gl.drawArrays(gl.POINTS, 0, data.length / 6);
      gl.uniform1i(pass, 2);
      gl.drawArrays(gl.POINTS, 0, 220 * 22);
      gl.disable(gl.BLEND);
      gl.depthMask(true);
    },
    dispose() {
      gl.deleteBuffer(buffer);
      gl.deleteBuffer(index);
      gl.deleteProgram(program);
    }
  };
}
