import { visibleLoop, fitCanvas, prefersReduced } from "./_core.js";

const vertex = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const common = [
"precision mediump float;",
"uniform vec2 res,mouse;uniform float t,inten,grain;uniform vec3 c1,c2,c3;",
"float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}",
"float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}",
"float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.02+vec2(1.7,9.2);a*=.5;}return s;}",
"vec3 finish(vec3 col,vec2 fc){col=1.-exp(-col*1.25);col+=(h(fc+fract(t)*91.7)-.5)*grain;return col;}"
].join("\n");
const shaders = {
  aurora: common + [
    "float cloud(vec2 p){return fbm(p*.72)+.42*fbm(p*1.55+vec2(3.1,-2.4));}",
    "void main(){",
    "vec2 uv=gl_FragCoord.xy/res;float asp=res.x/res.y;vec2 p=(uv-.5)*vec2(asp,1.);",
    "float tt=t*.055;vec2 flow=vec2(tt*.22,-tt*.13);",
    "float broad=cloud(p*1.45+flow);",
    "vec2 warp=vec2(fbm(p*1.8+flow+vec2(1.7,4.2)),fbm(p*1.8-flow+vec2(8.1,2.3)));",
    "vec2 warped=p+(warp-.5)*.72;",
    "float field=cloud(warped*2.15+flow*.7);",
    "float detail=fbm(warped*4.1-flow*1.8);",
    "float pockets=smoothstep(.34,.78,broad*.48+field*.62);",
    "float wisps=pow(clamp(field*.72+detail*.28,0.,1.),1.65);",
    "float darkCut=smoothstep(.43,.68,broad*.58+field*.42);",
    "vec2 m=(mouse-.5)*vec2(asp,1.);m.y=-m.y;",
    "float md=length(p-m);float ripple=sin(md*23.-t*1.7)*exp(-md*2.5);",
    "float hover=exp(-md*2.8);",
    "warped+=normalize(p-m+vec2(.0001))*(ripple*.012+hover*.018);",
    "float moving=cloud(warped*2.15+flow*.7);",
    "float purple=smoothstep(.36,.78,moving*.7+detail*.3);",
    "float haze=pow(clamp(moving*.68+broad*.32,0.,1.),1.35);",
    "float glow=purple*(.38+haze*.92)+wisps*.13;",
    "glow*=.58+darkCut*.62;",
    "vec3 deep=vec3(.006,.005,.012);",
    "vec3 violet=mix(c1,c2,smoothstep(.25,.82,detail));",
    "vec3 col=deep+violet*glow*.92;",
    "col+=c2*pow(purple,2.4)*.16;",
    "col+=c1*max(ripple,0.)*hover*.035;",
    "col*=inten*1.55;",
    "col=1.-exp(-col*1.65);",
    "col+=(h(gl_FragCoord.xy+fract(t)*91.7)-.5)*grain;",
    "gl_FragColor=vec4(col,1.);",
    "}"
  ].join("\n"),
  beams: common + [
    "void main(){vec2 uv=gl_FragCoord.xy/res;float asp=res.x/res.y;vec2 src=vec2(.5+(mouse.x-.5)*.25,1.18);",
    "vec2 d=(uv-src)*vec2(asp,1.);float dist=length(d);float a=atan(d.x,-d.y);float b=0.;",
    "for(int i=0;i<9;i++){float fi=float(i);float ang=(fi-4.)*.17+sin(t*.18+fi*1.7)*.07;float w=.028+.03*fract(fi*.618);",
    "float da=a-ang;float core=exp(-da*da/(w*w));float shim=.55+.45*sin(t*.6+fi*2.3)*sin(t*.37+fi);b+=core*shim*(.5+.5*fract(fi*.37+.3));}",
    "float nz=fbm(vec2(a*14.,dist*3.2-t*.25));b*=.55+.9*nz;float fall=exp(-dist*1.55);float haze=fbm(d*2.1+vec2(0.,-t*.05))*exp(-dist*1.1)*.5;",
    "vec3 col=mix(c1,c3,clamp(b*.6,0.,1.))*b*fall*1.7+mix(c1,c2,.4)*haze*.5;",
    "float mg=exp(-dot(uv-mouse,uv-mouse)*14.)*.25;col+=c2*mg*.4;col*=inten;gl_FragColor=vec4(finish(col,gl_FragCoord.xy),1.);}"
  ].join("\n")
};
const rgb = (hex) => { const n = parseInt(hex.replace("#", ""), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };

export function createAuroraBg(host, options = {}) {
  const o = { variant: "aurora", color: "#8B5CF6", color2: "#A78BFA", accent: "#ff4fa3", intensity: .75, grain: .045, speed: .7, scale: .5, fps: 30, pointer: true, ...options };
  host.classList.add("ab");
  const reduced = prefersReduced();
  const canvas = document.createElement("canvas");
  canvas.className = "ab-canvas";
  canvas.setAttribute("aria-hidden", "true");
  host.prepend(canvas);
  let gl = canvas.getContext("webgl", { antialias: false, alpha: false, depth: false, powerPreference: "low-power" });
  let program, uniforms = {}, ready = false, dead = false, variant = o.variant, mx = .5, my = .5, tx = .5, ty = .5, accumulator = 0;
  const fallback = () => { dead = true; host.classList.add("ab-fallback"); host.classList.remove("ab-ready"); canvas.remove(); };
  if (!gl) { fallback(); return { destroy() {}, setVariant() {}, get fallback() { return true; } }; }
  const shader = (type, source) => { const s = gl.createShader(type); gl.shaderSource(s, source); gl.compileShader(s); return s; };
  const build = (v) => {
    const p = gl.createProgram();
    gl.attachShader(p, shader(gl.VERTEX_SHADER, vertex));
    gl.attachShader(p, shader(gl.FRAGMENT_SHADER, shaders[v]));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.warn("[aurora-bg]", gl.getProgramInfoLog(p)); gl.deleteProgram(p); return false; }
    if (program) gl.deleteProgram(program);
    program = p; gl.useProgram(program);
    const buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    ["res","mouse","t","inten","grain","c1","c2","c3"].forEach((key) => uniforms[key] = gl.getUniformLocation(program, key));
    gl.uniform3f(uniforms.c1, ...rgb(o.color)); gl.uniform3f(uniforms.c2, ...rgb(o.color2)); gl.uniform3f(uniforms.c3, ...rgb(o.accent));
    gl.uniform1f(uniforms.inten, o.intensity); gl.uniform1f(uniforms.grain, o.grain);
    variant = v; ready = true; return true;
  };
  const fit = fitCanvas(canvas, { scale: o.scale, onResize: () => draw(0, 3, true) });
  function draw(dt, time, force = false) {
    if (!ready || dead) return;
    accumulator += dt;
    if (!force && accumulator < 1 / o.fps) return;
    accumulator = 0;
    mx += (tx - mx) * .08; my += (ty - my) * .08;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uniforms.res, canvas.width, canvas.height);
    gl.uniform2f(uniforms.mouse, mx, my);
    gl.uniform1f(uniforms.t, time * o.speed + 7);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!host.classList.contains("ab-ready")) host.classList.add("ab-ready");
  }
  if (!build(variant)) { fallback(); fit.destroy(); return { destroy() {}, setVariant() {}, get fallback() { return true; } }; }
  const move = (event) => { tx = event.clientX / innerWidth; ty = event.clientY / innerHeight; };
  if (o.pointer && !reduced) addEventListener("pointermove", move, { passive: true });
  const loop = visibleLoop(host, (dt, time) => draw(dt, time));
  if (reduced) { draw(.1, 3, true); loop.pause(); }
  return {
    canvas,
    get fallback() { return dead || host.classList.contains("ab-fallback"); },
    setVariant(next) { if (next !== variant && shaders[next]) { if (build(next)) draw(0, 3, true); } },
    pause: loop.pause,
    resume: loop.resume,
    destroy() { if (dead) return; dead = true; loop.destroy(); fit.destroy(); removeEventListener("pointermove", move); gl.getExtension("WEBGL_lose_context")?.loseContext(); canvas.remove(); host.classList.remove("ab","ab-ready","ab-fallback"); }
  };
}
