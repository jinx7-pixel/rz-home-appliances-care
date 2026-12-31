// ARC, the RZ Fixer robot, as the website's helper. One canvas, one small model, that moves to the empty ".arc-slot" in view:
// top of the page: waves and says hello | an opened service card: thinks about that appliance | an opened question: thinks, then points at the answer |
// the booking form: thinks when an appliance is picked, cheers when the request is in | the "site is offline" screen: sleeps.
// At the top of the page ARC can be picked up and dropped anywhere in that section: from below ARC flies home on two shoe flames, from above ARC comes down on a parachute.
// Once a visit, when the page opens at the top, the ring under ARC opens: ARC looks out, right and left, pulls itself up on both hands, puts one foot on the rim, then the other, jumps up and says hello.
// A mouse over a service card, or a tap on it, calls ARC to that card.
// ARC only listens to the page. It never changes a value, a link or the sending of the form, and the page works the same without this file.
// For a few days round New Year a scene of its own plays at the top: newyear.js, loaded only then.
// Raw WebGL2, no library. Loaded after the page; until it is ready, or where 3D can't run, a still picture stands in.
{
const here = document.currentScript.src.replace(/[^/]*$/, ''), {sin, cos, abs, exp, min, max, hypot, PI} = Math;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const make = (tag, cls, inside) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...inside || []); return e; };
const cv = make('canvas'), img = make('img'), box = make('div', '', [img, cv]), think = make('span', 'arc-think'), hi = make('span', 'arc-hello'), zz = make('span', 'arc-zz', ['z', 'z', 'Z'].map(z => make('i', '', [z]))), grip = make('span', 'arc-grip'), sky = make('div'), gate = make('span', 'arc-gate'), beam = make('span', 'arc-beam');
document.documentElement.dataset.arc = 'on'; box.id = 'arc'; sky.id = 'arc-sky'; sky.setAttribute('aria-hidden', 'true'); cv.hidden = true; img.alt = ''; img.width = img.height = 250; hi.innerHTML = 'Hi! I’m ARC.<br>Need a repair?';

// ---------- New Year: which scene, and from when to when (the visitor's own clock)
const show_ = document.documentElement.dataset.arcShow ?? (d => d >= new Date(2026, 11, 31) && d < new Date(2027, 0, 6) ? 'repair' : '')(new Date()); let fest = null;

// ---------- the faces, in the model's own units
const EX = .325, EY = 2.100, BLUE = '#66cfff', AMBER = '#ff941c', FX0 = -.68, FY0 = 1.66, FW = 1.36, FH = .90;
function paintFace(name) {
  const c = document.createElement('canvas'); c.width = 544; c.height = 360; const g = c.getContext('2d'); g.setTransform(400, 0, 0, -400, -FX0 * 400, (FY0 + FH) * 400);
  const oval = (color, x, y, a, b, t = 0) => { g.fillStyle = color; g.beginPath(); g.ellipse(x, y, a, b, t, 0, 7); g.fill(); };
  const moon = (x, y, s, color) => { g.fillStyle = g.strokeStyle = color; g.lineWidth = .026 * s; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x - .148 * s, y - .062 * s); g.bezierCurveTo(x - .095 * s, y + .108 * s, x + .095 * s, y + .108 * s, x + .148 * s, y - .062 * s); g.bezierCurveTo(x + .085 * s, y + .030 * s, x - .085 * s, y + .030 * s, x - .148 * s, y - .062 * s); g.closePath(); g.fill(); g.stroke(); };
  for (const s of [-1, 1]) { const x = s * EX;
    if (name === 'think') { oval(BLUE, x + .045, EY + .045, .100, .112); oval('rgba(215,245,255,.75)', x + .065, EY + .075, .045, .050); }      // looking up at the thought; big round eyes read better at this size
    else if (name === 'sleep') { g.strokeStyle = BLUE; g.lineWidth = .046; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - .125, EY + .004); g.quadraticCurveTo(x, EY - .085, x + .125, EY + .004); g.stroke(); }
    else { const k = name === 'excited' ? 1.12 : 1.04, y = EY + (name === 'excited' ? .035 : .01); moon(x, y, k, BLUE); for (const q of [.92, .85, .78, .70, .62]) moon(x, y + (1 - q) * .05, k * q, 'rgba(205,242,255,.26)'); }
    oval(AMBER, s * .478, 1.925, .060, .036, s * .38); }
  if (name === 'excited') { g.fillStyle = '#ff6a42'; g.beginPath(); g.moveTo(-.125, 1.955); g.quadraticCurveTo(0, 1.925, .125, 1.955); g.bezierCurveTo(.120, 1.800, -.120, 1.800, -.125, 1.955); g.fill(); }
  return c;
}
function paintRZ() { // the letters on the chest, drawn as strokes so that no font is needed
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), k = 256 / .56; g.setTransform(k, 0, 0, -k, .28 * k, 1.56 * k); g.beginPath(); g.rect(-.28, 1.217, .56, .163); g.clip(); g.transform(1, 0, .20, 1, -.264, 0);
  g.strokeStyle = BLUE; g.lineWidth = .040; g.miterLimit = 3; const line = (...p) => { g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); };
  line([-.112, 1.205], [-.112, 1.362], [-.060, 1.362]); line([-.112, 1.292], [-.060, 1.292]); line([-.076, 1.302], [-.024, 1.205]); line([.030, 1.362], [.122, 1.362], [.036, 1.235], [.134, 1.235]); g.beginPath(); g.arc(-.062, 1.327, .035, -PI / 2, PI / 2); g.stroke(); return c;
}

// ---------- the surface, as on ARC's own page. The material number travels with each corner:
// 0 white armour, 1 dark armour, 2 scarf, 3 orange light, 4 cyan light, 5 face glass, 6 chest glass, 7 cape, 8 crystal, 9 crystal edge, 10 orange trim, 11 dark joints
const VERT = `
attribute vec3 position, normal; attribute vec2 am; uniform mat4 model; uniform float flip, squash; uniform vec3 flow, cam; uniform float legs, sit, climb; uniform mat4 thigh, shin, foot; uniform vec4 lens; uniform float rise; varying vec3 vP, vN, vW; varying float vA, vM;
void main(){ vec3 p=position*3.2, n=normal; p.x*=flip; n.x*=flip; vP=p; vA=am.x; vM=floor(am.y*255.+.5);
  if(flow.z>0.){ float k=clamp((1.5-p.y)/1.1,0.,1.); k*=k; p.x+=flow.x*k; p.z+=(flow.y+sin(p.x*5.+flow.z*2.1-p.y*3.)*.022)*k; }     // the cape swings from the collar
  if(legs>.5){ float a=sit*1.32*(1.-smoothstep(.60,.90,p.y)), c=cos(a), s=sin(a); vec2 q=p.yz-vec2(.78,.02); p.yz=vec2(.78,.02)+vec2(q.x*c+q.y*s,q.y*c-q.x*s); n.yz=vec2(n.y*c+n.z*s,n.z*c-n.y*s); }      // sitting: the legs turn forward at the hip
  if(climb>.5){ vec4 q=vec4(p,1.); float a=(1.-smoothstep(.58,.86,p.y))*smoothstep(.0,.12,abs(p.x)), b=1.-smoothstep(.34,.50,p.y), c=1.-smoothstep(.13,.21,p.y);      // climbing: hip, knee and a foot that stays flat
    p=mix(mix(mix(p,(thigh*q).xyz,a),(shin*q).xyz,b),(foot*q).xyz,c); n=mix(mix(mix(n,mat3(thigh)*n,a),mat3(shin)*n,b),n,c); }
  if(climb<-.5){ float a=1.-smoothstep(.79,.89,p.y); p=mix(p,(foot*vec4(p,1.)).xyz,a); n=mix(n,mat3(foot)*n,a); }      // a hand on the rim bends at the wrist
  vec4 w=model*vec4(p,1.); w.y*=1.-squash; w.xz*=1.+squash*.4; vW=w.xyz; vN=mat3(model)*n;
  vec3 r=w.xyz-cam, e=vec3(r.x,r.y*lens.y-r.z*lens.x,r.y*lens.x+r.z*lens.y); gl_Position=vec4(e.x*lens.z,e.y*lens.w-rise*e.z,-e.z*1.0408-1.0204,-e.z); }`;
const FRAG = `
precision highp float; varying vec3 vP, vN, vW; varying float vA, vM; uniform sampler2D face, rz; uniform float lid, lift, pulse, burn, deep; uniform vec4 hole; uniform vec2 ground; uniform vec3 cam;
vec4 part(vec2 p,vec2 c,vec2 h,float k){ vec2 d=p-c; d.y/=max(k,.05); if(abs(d.x)>h.x||d.y>h.y||d.y<-.13) return vec4(0.); vec2 q=c+d; return texture2D(face,vec2((q.x-(${FX0}))/${FW},(q.y-${FY0})/${FH.toFixed(2)})); }
vec3 lin(vec3 c){ return c*c*(c*.25+.75); }
vec3 eye(vec2 p,vec2 c,float up){ vec4 e=part(p,c+vec2(0.,up*.6),vec2(.23,.20),max(lid,.24)); vec2 d=p-c-vec2(0.,up-.010); d.y-=d.x*d.x*1.7-.018; float s=smoothstep(.16,.44,lid);      // closed: one soft line, a little curved, always thick enough to see
  return mix(vec3(.52,.88,1.)*(1.-smoothstep(.024,.036,length(vec2(max(abs(d.x)-.118,0.),d.y)))),e.rgb,s); }
vec3 room(vec3 r){ vec3 c=mix(vec3(.012,.018,.050),vec3(.050,.070,.150),smoothstep(-.6,.7,r.y));                                       // what the gloss reflects
  c+=vec3(1.05,1.02,1.15)*smoothstep(.58,.80,r.y)*smoothstep(-.75,-.05,r.z+r.y*.5)*.95; c+=vec3(.30,.50,1.)*smoothstep(.10,.0,abs(abs(r.x)-.86))*smoothstep(-.55,.1,r.y)*smoothstep(.95,.5,r.y)*.80;
  c+=vec3(1.,.48,.14)*smoothstep(.22,.0,abs(r.y+.42))*smoothstep(.2,.8,r.x)*.45; return c; }
void main(){
  if(deep>0.&&vW.y<ground.x-ground.y*vW.z){ vec2 q=(gl_FragCoord.xy-hole.xy)/max(hole.zw,.01); if(dot(q,q)>1.) discard; }      // coming up through the ring: below the floor ARC shows only inside the opening
  float m=floor(vM+.5); vec3 n=normalize(vN), v=normalize(cam-vW); float nv=clamp(dot(n,v),0.,1.); vec3 glow=vec3(0.), base=vec3(.70,.67,.76); float coat=.9, f0=.045;
  if(m==1.){ base=vec3(.034,.034,.050); coat=.75; f0=.06; } else if(m==2.){ base=vec3(.040,.036,.044); coat=.10; } else if(m==11.){ base=vec3(.018,.018,.026); coat=.42; }
  else if(m==3.){ base=vec3(.10,.03,.004); glow=vec3(1.05,.385,.020)*(.90+.10*pulse)*(.48+.40*nv); coat=.3; }
  else if(m==4.){ base=vec3(.01,.05,.08); glow=vec3(.075,.52,1.02)*(.95+.12*pulse); coat=.3; }
  else if(m==10.){ base=vec3(.42,.135,.010); glow=vec3(1.,.345,.020)*.62; coat=.2; }
  else if(m==5.||m==6.){ base=vec3(.0015,.002,.004); coat=.30; }
  else if(m==7.){ base=vec3(.034,.030,.042); coat=.05; }
  else if(m>=12.){ base=m==12.?vec3(.74,.71,.88):vec3(.150,.095,.80); coat=.06; if(dot(n,v)<0.){ n=-n; nv=clamp(dot(n,v),0.,1.); base*=.62; } }      // the parachute: white and the site's violet, darker inside
  if(m==5.){ vec2 p=vP.xy; vec4 e=vec4(eye(p,vec2(-${EX},${EY.toFixed(3)}),lift)+eye(p,vec2(${EX},${EY.toFixed(3)}),lift),1.); if(p.y<1.967) e=texture2D(face,vec2((p.x-(${FX0}))/${FW},(p.y-${FY0})/${FH.toFixed(2)})); glow=lin(e.rgb)*1.2+vec3(.0,.006,.018)*smoothstep(2.0,1.70,p.y); }
  if(m==6.){ vec4 e=texture2D(rz,vec2((vP.x+.28)/.56,(vP.y-1.)/.56)); glow=lin(e.rgb)*(1.2+.12*pulse)+vec3(.0,.035,.075)*smoothstep(.22,.0,length((vP.xy-vec2(0.,1.30))*vec2(1.,1.3))); }
  if(m==8.||m==9.){ vec3 q=vec3(abs(vP.x),vP.yz); float t=clamp(dot(q-vec3(.80,2.36,-.46),vec3(.375,.44,-.70))/.80,0.,1.); vec3 c=mix(vec3(.62,.60,.86),vec3(.030,.42,.96),smoothstep(.05,.42,t)); c=mix(c,vec3(.06,.46,1.),smoothstep(.0,.10,2.33-q.y));
    if(m==9.) c=vec3(.42,.80,1.)*1.12; glow=c*(.72+.10*pulse); base=vec3(.05,.25,.4); coat=.8; }
  float ao=vA, up=n.y*.5+.5; vec3 L=normalize(vec3(-.32,.72,.62)); float d=clamp((dot(n,L)+.30)/1.30,0.,1.); d*=d;
  vec3 col=base*(mix(vec3(.085,.070,.170),vec3(.27,.28,.43),up)*mix(.10,1.,ao)+vec3(.90,.84,.86)*d*mix(.18,1.,smoothstep(.15,.80,ao)));
  col+=base*vec3(1.,.42,.16)*clamp(dot(n,normalize(vec3(.62,-.42,.42))),0.,1.)*ao*.62; col+=base*vec3(.28,.30,1.)*(clamp(dot(n,normalize(vec3(-.8,-.1,-.5))),0.,1.)*.42+clamp(-n.y,0.,1.)*exp(-vW.y*1.6)*.9)*ao;
  float fr=f0+(1.-f0)*pow(1.-nv,5.); vec3 r=reflect(-v,n); float open=mix(.12,1.,smoothstep(.2,.8,ao)); col+=room(r)*fr*coat*open*2.1+vec3(1.,.98,1.)*pow(max(dot(r,L),0.),m==0.?90.:140.)*coat*open*(m==0.?.55:.40);
  col+=mix(vec3(.13,.55,1.),vec3(.45,.34,1.),smoothstep(-.3,.6,vW.x))*pow(1.-nv,3.2)*(m==0.?1.35:(m==7.||m==2.?.30:(m==11.?1.1:.60)))*mix(.15,1.,ao);      // lit edges, blue to the site's violet
  col+=(base+.03)*vec3(3.2,1.25,.25)*burn*(.55-.45*n.y)*exp(-max(vP.y,0.)*2.2);                // the flames light the shoes and legs
  col+=(base+.05)*vec3(.20,.85,1.9)*deep*(.62-.38*n.y)*exp(-max(vW.y,0.)*1.5)*1.5; col=mix(col,vec3(.02,.20,.55),deep*smoothstep(.02,-.26,vW.y-ground.x+ground.y*vW.z)*.72);      // the light out of the opening
  col+=glow; col=col*(1.+col*.10)/(1.+col*.30); gl_FragColor=vec4(pow(max(col*1.15,0.),vec3(1./2.2)),1.); }`;

// the fire under a shoe: one flat card, the flame is noise that streams down and narrows
const FIRE_V = `
attribute vec2 position; uniform mat4 model; uniform vec3 cam; uniform vec4 lens; uniform float rise, power, foot; varying vec2 q;
void main(){ q=position; vec3 w=(model*vec4(foot+position.x*.40,.10-position.y*(.35+1.75*power),.05,1.)).xyz, r=w-cam, e=vec3(r.x,r.y*lens.y-r.z*lens.x,r.y*lens.x+r.z*lens.y); gl_Position=vec4(e.x*lens.z,e.y*lens.w-rise*e.z,-e.z*1.0408-1.0204,-e.z); }`;
const FIRE_F = `
precision highp float; varying vec2 q; uniform float time, power, foot;
float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y); }
void main(){ float y=q.y, t=time*1.0+foot*7.; float a=n(vec2(q.x*2.6+foot*9.,y*3.2-t*7.)), b=n(vec2(q.x*6.-3.,y*7.-t*11.)); float x=q.x+(a-.5)*.75*y;
  float wide=mix(.44,.10,y)*(1.+.35*sin(y*3.1416)), body=1.-smoothstep(wide*.35,wide,abs(x)), end=1.-smoothstep(.45,1.,y+(b-.5)*.55); float f=body*end*(.75+.5*a)*min(1.,power*2.5);
  float hot=clamp(f*1.5-y*.95,0.,1.); vec3 c=mix(vec3(1.,.16,.02),vec3(1.,.55,.06),smoothstep(.10,.65,f-y*.25)); c=mix(c,vec3(1.,.95,.70),smoothstep(.45,.95,hot)); c=mix(c,vec3(.45,.75,1.),.65*(1.-smoothstep(.0,.13,y))*smoothstep(.2,.8,body));
  float k=smoothstep(.03,.38,f); gl_FragColor=vec4(c*k,k*.92); }`;

// ---------- small matrix and turn helpers (column order, as WebGL wants; a turn is x y z w)
const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o; }, all = (...m) => m.reduce(mul);
const move = (x, y, z) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1];
const mat = ([x, y, z, w]) => [1 - 2 * (y * y + z * z), 2 * (x * y + z * w), 2 * (x * z - y * w), 0, 2 * (x * y - z * w), 1 - 2 * (x * x + z * z), 2 * (y * z + x * w), 0, 2 * (x * z + y * w), 2 * (y * z - x * w), 1 - 2 * (x * x + y * y), 0, 0, 0, 0, 1];
const unit = (v) => { const l = hypot(...v) || 1; return v.map(x => x / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], sub = (a, b) => a.map((v, i) => v - b[i]);
const qmul = ([a, b, c, d], [e, f, g, h]) => [a * h + d * e + b * g - c * f, b * h + d * f + c * e - a * g, c * h + d * g + a * f - b * e, d * h - a * e - b * f - c * g], inv = ([x, y, z, w]) => [-x, -y, -z, w], about = (i, a) => { const q = [0, 0, 0, cos(a / 2)]; q[i] = sin(a / 2); return q; };
const between = (a, b) => unit([...cross(a, b), a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + 1]);
function basis(d, n) { const x = unit(d), z = unit(cross(x, n)), y = cross(z, x), t = x[0] + y[1] + z[2]; // the turn that brings the axes to x, y, z
  if (t > 0) { const s = .5 / Math.sqrt(t + 1); return [(y[2] - z[1]) * s, (z[0] - x[2]) * s, (x[1] - y[0]) * s, .25 / s]; }
  if (x[0] > y[1] && x[0] > z[2]) { const s = 2 * Math.sqrt(1 + x[0] - y[1] - z[2]); return [.25 * s, (y[0] + x[1]) / s, (z[0] + x[2]) / s, (y[2] - z[1]) / s]; }
  if (y[1] > z[2]) { const s = 2 * Math.sqrt(1 + y[1] - x[0] - z[2]); return [(y[0] + x[1]) / s, .25 * s, (z[1] + y[2]) / s, (z[0] - x[2]) / s]; }
  const s = 2 * Math.sqrt(1 + z[2] - x[0] - y[1]); return [(z[0] + x[2]) / s, (z[1] + y[2]) / s, .25 * s, (x[1] - y[0]) / s]; }
const glide = (a, b, k) => { const s = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3] < 0 ? -1 : 1; return unit(a.map((v, i) => v + (b[i] * s - v) * k)); };

// ---------- model
const NECK = 1.62, HALF = 1.62, DIST = 9, LEAN = 4 * PI / 180, MID = 1.50, cam = [0, MID + sin(LEAN) * DIST, cos(LEAN) * DIST];      // the picture shows HALF units up, down, left and right of MID
const WIDE = 2, UPPER = .75, LOWER = .70, TALL = 1 + UPPER + LOWER;                                                                 // in the air the canvas is larger than ARC's box, with room for the parachute and the fire
let P = null, F = null, V = {}, G = null, U = {}, parts = {}, tex = {}, mesh = null, SH, EL, WR, up0, fo0, POSE;
function parachute() {                                        // eight panels, white and violet, puffed between their seams, and the lines down to ARC's back
  const out = [], put = (v, n, m, ao) => out.push(v[0] / 3.2, v[1] / 3.2, v[2] / 3.2, ...n, ao, m / 255), R = 1.62, RIM = 3.72, TOP = 1.12;
  const at = (i, u, w) => { const a = (i + u) * PI / 4 + PI / 8, d = w * PI * .5, puff = 1 + .07 * sin(u * PI) * sin(d), r = R * sin(d) * puff; return [cos(a) * r, RIM + TOP * cos(d) + .13 * sin(u * PI) * w ** 5, sin(a) * r]; };
  for (let i = 0; i < 8; i++) for (let a = 0; a < 4; a++) for (let b = 0; b < 6; b++) { const q = [[a, b], [a + 1, b], [a, b + 1], [a, b + 1], [a + 1, b], [a + 1, b + 1]];
    for (const [x, y] of q) { const u = x / 4, w = y / 6, v = at(i, u, w), e = .02, n = unit(cross(sub(at(i, u, min(1, w + e)), at(i, u, max(.001, w - e))), sub(at(i, u + e, max(w, .02)), at(i, u - e, max(w, .02))))), up = v[1] - RIM + .3, s = n[0] * v[0] + n[1] * up + n[2] * v[2] < 0 ? -1 : 1; put(v, n.map(k => k * s), i % 2 ? 13 : 12, .55 + .45 * sin(u * PI)); } }
  const line = (a, b, w) => { for (const o of [[w, 0, 0], [0, 0, w]]) { const c = (p, k) => p.map((v, j) => v + o[j] * k); for (const v of [c(a, 1), c(a, -1), c(b, 1), c(b, 1), c(a, -1), c(b, -1)]) put(v, [0, .3, 1], 12, 1); } };
  for (let i = 0; i < 8; i++) { const v = at(i, 0, 1); line(v, [v[0] < 0 ? -.40 : .40, 2.92, -.12], .014); } for (const s of [-.40, .40]) line([s, 2.92, -.12], [s, 1.5, -.32], .022); return out;
}
function spanner() {                                          // lies in the right hand in line with the forearm, open end outward; the left hand gets its mirror picture
  const {el, wr} = mesh.joints, d = unit(sub(wr, el)), b = unit(cross([-1, -.1, 0], d)), n = cross(d, b), o = wr.map((v, i) => v + d[i] * .10), out = [], at = (x, y, z) => o.map((v, i) => v + b[i] * x + d[i] * y + n[i] * z), T = .045;
  const tri = (ps, nn, m) => ps.forEach(p => out.push(...p.map(v => v / 3.2), ...nn, 1, m / 255)), quad = (a, b, c, e, nn, m) => tri([a, b, c, c, b, e], nn, m), dir = (x, y, z) => b.map((v, i) => v * x + d[i] * y + n[i] * z);
  const bar = (w, y0, y1, m) => { for (const z of [T, -T]) quad(at(-w, y0, z), at(w, y0, z), at(-w, y1, z), at(w, y1, z), dir(0, 0, Math.sign(z)), m); for (const x of [w, -w]) quad(at(x, y0, T), at(x, y0, -T), at(x, y1, T), at(x, y1, -T), dir(Math.sign(x), 0, 0), m); };
  bar(.062, -.20, .36, 10); bar(.055, .36, .50, 0); const R = .19, r = .088, C = .62, G0 = .52, K = 14;      // the handle, and the open jaw
  for (let i = 0; i < K; i++) { const p = (k, q, z) => { const a = PI / 2 + G0 + (2 * PI - 2 * G0) * k / K; return at(cos(a) * q, C + sin(a) * q, z); }, m = (k) => PI / 2 + G0 + (2 * PI - 2 * G0) * k / K; for (const z of [T, -T]) quad(p(i, r, z), p(i, R, z), p(i + 1, r, z), p(i + 1, R, z), dir(0, 0, Math.sign(z)), 0); quad(p(i, R, T), p(i, R, -T), p(i + 1, R, T), p(i + 1, R, -T), dir(cos(m(i + .5)), sin(m(i + .5)), 0), 0); quad(p(i, r, T), p(i, r, -T), p(i + 1, r, T), p(i + 1, r, -T), dir(-cos(m(i + .5)), -sin(m(i + .5)), 0), 0); }
  return out;
}
function setup() {
  G = cv.getContext('webgl2', {alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'low-power'}); if (!G) return false;
  const build = (vert, frag) => { const p = G.createProgram(); for (const [t, s] of [[G.VERTEX_SHADER, vert], [G.FRAGMENT_SHADER, frag]]) { const h = G.createShader(t); G.shaderSource(h, s); G.compileShader(h); G.attachShader(p, h); }
    ['position', 'normal', 'am'].forEach((n, i) => G.bindAttribLocation(p, i, n)); G.linkProgram(p); if (!G.getProgramParameter(p, G.LINK_STATUS)) throw new Error('ARC shader ' + G.getProgramInfoLog(p)); return p; };
  F = build(FIRE_V, FIRE_F); for (const n of ['model', 'cam', 'lens', 'rise', 'power', 'foot', 'time']) V[n] = G.getUniformLocation(F, n);
  const p = P = build(VERT, FRAG); G.useProgram(p);
  for (const n of ['model', 'flip', 'squash', 'flow', 'legs', 'sit', 'cam', 'lens', 'face', 'rz', 'lid', 'lift', 'pulse', 'rise', 'burn', 'deep', 'hole', 'ground', 'climb', 'thigh', 'shin', 'foot']) U[n] = G.getUniformLocation(p, n);
  for (const k of ['head', 'body', 'cape', 'upper', 'fore']) { const m = mesh[k], bin = Uint8Array.from(atob(m.b), c => c.charCodeAt(0)), v = m.v, vao = G.createVertexArray(); G.bindVertexArray(vao); G.bindBuffer(G.ARRAY_BUFFER, G.createBuffer()); G.bufferData(G.ARRAY_BUFFER, bin.subarray(0, v * 11), G.STATIC_DRAW);
    [[3, G.SHORT, 0], [3, G.BYTE, 6], [2, G.UNSIGNED_BYTE, 9]].forEach(([n, type, at], i) => { G.vertexAttribPointer(i, n, type, true, 0, v * at); G.enableVertexAttribArray(i); });
    G.bindBuffer(G.ELEMENT_ARRAY_BUFFER, G.createBuffer()); G.bufferData(G.ELEMENT_ARRAY_BUFFER, bin.subarray(v * 11 + v % 2), G.STATIC_DRAW); parts[k] = {vao, n: m.t * 3}; }
  const loose = (name, sizes, data) => { const vao = G.createVertexArray(), all = sizes.reduce((a, b) => a + b); G.bindVertexArray(vao); G.bindBuffer(G.ARRAY_BUFFER, G.createBuffer()); G.bufferData(G.ARRAY_BUFFER, new Float32Array(data), G.STATIC_DRAW); let at = 0; sizes.forEach((n, i) => { G.vertexAttribPointer(i, n, G.FLOAT, false, all * 4, at * 4); G.enableVertexAttribArray(i); at += n; }); parts[name] = {vao, n: data.length / all}; };
  loose('fire', [2], [-1, 0, 1, 0, -1, 1, -1, 1, 1, 0, 1, 1]); loose('chute', [3, 3, 2], parachute()); if (show_ || 'arcShow' in page) loose('tool', [3, 3, 2], spanner());
  G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL, true); G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  const put = (src) => { const t = G.createTexture(); G.bindTexture(G.TEXTURE_2D, t); G.texImage2D(G.TEXTURE_2D, 0, G.RGBA, G.RGBA, G.UNSIGNED_BYTE, src); G.generateMipmap(G.TEXTURE_2D); G.texParameteri(G.TEXTURE_2D, G.TEXTURE_MIN_FILTER, G.LINEAR_MIPMAP_LINEAR); for (const w of [G.TEXTURE_WRAP_S, G.TEXTURE_WRAP_T]) G.texParameteri(G.TEXTURE_2D, w, G.CLAMP_TO_EDGE); return t; };
  for (const k of ['happy', 'think', 'excited', 'sleep']) tex[k] = put(paintFace(k)); G.activeTexture(G.TEXTURE1); put(paintRZ()); G.activeTexture(G.TEXTURE0); G.uniform1i(U.face, 0); G.uniform1i(U.rz, 1);
  G.enable(G.DEPTH_TEST); G.enable(G.CULL_FACE); G.clearColor(0, 0, 0, 0);
  const J = mesh.joints; SH = J.sh; EL = J.el; WR = J.wr; up0 = unit(sub(EL, SH)); fo0 = inv(basis(sub(WR, EL), [-1, -.1, 0]));
  // a pose: which way the upper arm points, which way the forearm points, which way the palm looks (for the arm on the right of the picture)
  POSE = (u, f, n) => { const a = between(up0, unit(u)); return [a, qmul(inv(a), qmul(basis(f, n), fo0))]; }; return true;
}

// ---------- state: every number eases towards what ARC is doing now
let act = null, face = 'happy', lid = 1, clock = 0, wave = 0, hop = 0, hopV = 0, sq = 0, sqV = 0, sway = 0, tilt = 0, nod = 0, turn = 0; const REST = [[0, 0, 0, 1], [0, 0, 0, 1]], arms = [1, -1].map(s => ({s, a: REST[0], b: REST[1]}));
// the eyelids: "swap" shuts and opens the eyes when the face changes, "shut" is how many seconds a blink has been going (-1: none). Each has its own clock, so neither can cut the other short
let swap = 1, shut = -1, next = 2, twin = false; const soft = (x) => { x = max(0, min(1, x)); return x * x * (3 - 2 * x); };
const blinkLid = () => shut < 0 ? 1 : shut < .09 ? 1 - soft(shut / .09) : shut < .14 ? 0 : soft((shut - .14) / .14);      // down, a moment closed, up
const base = () => spot?.dataset.arc === 'offline' ? 'sleep' : 'happy', faceOf = (k) => ({point: 'happy', awake: 'happy', held: 'think', fly: 'excited', chute: 'happy', home: 'happy', show: fest?.face})[k] || k;
const want = () => air?.k || act?.k || base(), busy = () => !!air || !!act || wave > 0 || hop > 0 || lid < 1 || shut >= 0 || face !== faceOf(want()) || settle > 0 || !!door; let settle = 0;
let air = null, roll = 0, burn = 0, open = 0, bend = 0;      // in the air: how far ARC leans, how strong the fire is, how far the parachute is open, how far the legs hang forward
function step(real) {
  const dt = min(.05, real), go = (a, b, k) => calm ? b : a + (b - a) * (1 - exp(-dt * k)), k = want(), j = k === 'show' ? fest.as : k, m = calm ? 0 : 1; clock += dt; wave = max(0, wave - real); settle = max(0, settle - real); if (act && (act.left -= real) <= 0) done();
  for (const a of arms) { let p = REST, q = 9; const right = a.s > 0;
    if (door && door.t < 4.46) { if (door.t > 4.22) { p = POSE([.90, .34, .24], [.60, .76, .20], [-.1, 0, 1]); q = 16; } else if (door.t > 3.5) { p = POSE([.95, -.10, .22], [.88, .22, .30], [.1, -.5, 1]); q = 9; } }      // after the hands let go of the rim (hang() holds them there): arms out for balance, then up in the jump
    else if (wave > 0) { if (right) { const r = sin(clock * 11) * m; p = POSE([.97, .06, .22], [.52 + r * .30, .84 - r * .14, .16], [-.10, 0, 1]); q = 13; } }
    else if (j === 'mend') { if (!right) { const r = fest.swing, w = fest.reach; p = POSE([.62 + r * .12, .55 * w - .3 * (1 - w) - r * .10, .42], [.50 + r * .42, .92 * w - r * .30, .12], [.12, 0, 1]); q = 20; } else p = POSE([.62, -.74, .16], [.12, -.80, .50], [-1, .1, 0]); }
    else if (j === 'excited') { const r = sin(clock * 13 + a.s) * m; p = POSE([.93, .10, .28], [.52 + r * .10, .84, .16], [-.1, 0, 1]); q = 12; }
    else if (k === 'held') { const r = sin(clock * 9 + a.s) * m; p = POSE([.90, .22 + r * .10, .30], [.62, .74 + r * .14, .24], [-.1, 0, 1]); q = 14; }
    else if (j === 'fly') p = POSE([.80, -.56, .12], [.46, -.86, .20], [.1, -.3, 1]);
    else if (k === 'chute') { const r = sin(clock * 3 + a.s) * m; p = POSE([.88, .36, .20], [.40, .90 + r * .06, .16], [-.1, 0, 1]); }
    else if (k === 'point' && !right) p = POSE([.96, -.16 + sin(clock * 5) * .05 * m, .30], [.97, -.04 + sin(clock * 5) * .08 * m, .16], [0, .3, 1]);
    else if (k === 'sleep') p = POSE([.50, -.80, .34], [-.10, -.62, .78], [-1, .1, 0]);
    else if (k === 'think' && right) p = POSE([0, -.25, .97], [-.42, .60, .68], [-.35, .1, -1]);
    const w = calm ? 1 : 1 - exp(-dt * q); a.a = glide(a.a, p[0], w); a.b = glide(a.b, p[1], w); }
  tilt = go(tilt, k === 'sleep' ? .16 : k === 'think' ? .09 : k === 'point' ? -.05 : wave > 0 ? .05 : 0, 5); nod = go(nod, k === 'sleep' ? .24 : k === 'think' ? -.05 : k === 'show' ? fest.nod : 0, k === 'sleep' ? 2.5 : 5); turn = go(turn, k === 'show' ? fest.turn : k === 'sleep' ? .05 : k === 'think' || k === 'point' ? -.20 : spot?.dataset.look === 'left' ? -.16 : 0, 5); sway = go(sway, j === 'excited' ? sin(clock * 9) * .09 : 0, 6);
  const f = door?.t < 3 ? 'think' : faceOf(k); if (f !== face && shut >= 0) { if (shut >= .09 && shut < .14) face = f; }      // a face change during a blink happens while the eyes are closed
  else if (f !== face) { swap -= dt * 11; if (swap <= 0 || calm) { face = f; swap = calm ? 1 : 0; } } else swap = min(1, swap + dt * 8);
  if (shut >= 0) { shut += dt; if (shut >= .28) { shut = -1; twin = !twin && Math.random() < .15; next = twin ? .12 : 2 + Math.random() * 3.2; } }      // a slow phone gets a slower blink, never a skipped one
  else if (!calm && face !== 'sleep' && (next -= dt) <= 0 && swap === 1) shut = 0;
  if (door) rise(min(.2, real)); lid = min(soft(swap), blinkLid());
  bend = go(bend, k === 'held' ? .26 + sin(clock * 5) * .10 : k === 'chute' ? .34 + sin(clock * 2.2) * .08 : 0, 7); if (air) soar(min(.12, real)); else { roll = go(roll, 0, 9); burn = go(burn, 0, 9); }
  if (calm) return;
  if (hop > 0 || hopV > 0) { hopV -= 9 * dt; hop += hopV * dt; if (hop <= 0) { hop = 0; sqV += min(1.8, -hopV * 1.2); hopV = k === 'excited' && act?.left > .5 ? 1.25 : 0; } }
  for (let i = 0; i < 2; i++) { sqV += (-sq * 190 - sqV * 13) * dt / 2; sq += sqV * dt / 2; }
}
function draw() {
  const m = calm ? 0 : 1, t = clock, sit = spot?.dataset.arc === 'offline' ? 1 : 0, yaw = turn * .5 + sin(t * .6) * .06 * m * (1 - sit) + sit * .42;
  const pivot = open > .01 ? 4.1 : 1.6, wide = air ? 1 / WIDE : 1, tall = air ? 1 / TALL : 1, lens = [sin(LEAN), cos(LEAN), DIST / HALF * wide, DIST / HALF * tall], rise = air ? (LOWER - UPPER) * tall : 0;
  const up = door ? [move(0, door.y, door.z), [door.s, 0, 0, 0, 0, door.s, 0, 0, 0, 0, door.s, 0, 0, 0, 0, 1]] : [], root = all(...up, move(0, pivot, 0), mat(about(2, roll + (door?.lean || 0))), move(0, -pivot + max(0, hop) - sit * .36, 0), mat(about(1, yaw)), mat(about(0, sit * sin(t * 1.3) * .012 * m)));
  const head = all(root, move(0, NECK, 0), mat(about(0, nod + sin(t * 1.15) * .012 * m)), mat(about(1, turn + (door?.look || 0) - sit * .20 + sin(t * .7) * .03 * m)), mat(about(2, tilt + sin(t * .9) * .012 * m - sway)), move(0, -NECK, 0));
  G.viewport(0, 0, cv.width, cv.height); G.clear(G.COLOR_BUFFER_BIT | G.DEPTH_BUFFER_BIT); G.bindTexture(G.TEXTURE_2D, tex[face]);
  G.uniform3fv(U.cam, cam); G.uniform4f(U.lens, ...lens); G.uniform1f(U.rise, rise); G.uniform1f(U.burn, burn * (.85 + .15 * sin(t * 31) * m)); G.uniform1f(U.lid, lid); G.uniform1f(U.lift, face === 'excited' ? .025 : 0); G.uniform1f(U.pulse, calm ? .5 : sin(t * 2.4) * .5 + .5); G.uniform1f(U.squash, max(-.06, min(.10, sq * .09 + sin(t * 2.1) * .004 * m)));
  G.uniform1f(U.sit, max(sit, bend)); G.uniform1f(U.deep, door ? door.light : 0); if (door) G.uniform4f(U.hole, cv.width / 2, cv.height * (.035 + .030 * door.wide + door.lift), cv.width * (.26 + .14 * door.wide) * door.open, cv.height * (.045 + .015 * door.wide) * door.open); if (door) G.uniform2f(U.ground, ...ground(door.wide)); G.uniform1f(U.climb, 0);
  const part = (k, s, model) => { G.uniform1f(U.flip, s); G.uniform1f(U.legs, k === 'body' ? 1 : 0); G.frontFace(s > 0 ? G.CCW : G.CW); G.uniformMatrix4fv(U.model, false, model); G.bindVertexArray(parts[k].vao); if (k === 'chute' || k === 'tool') G.drawArrays(G.TRIANGLES, 0, parts[k].n); else G.drawElements(G.TRIANGLES, parts[k].n, G.UNSIGNED_SHORT, 0); };
  const bent = door ? arms.map(a => hang(a, root)) : [];
  for (const [i, {s, a, b}] of arms.entries()) { const M = ([x, y, z]) => [x * s, y, z], [sx, sy, sz] = M(SH), [ex, ey, ez] = M(EL), side = ([x, y, z, w]) => mat([x, y * s, z * s, w]);
    G.uniform3f(U.flow, 0, 0, 0); part('head', s, head); if (door) { const L = leg(s, root); for (const n of ['thigh', 'shin', 'foot']) G.uniformMatrix4fv(U[n], false, L[n]); G.uniform1f(U.climb, 1); } part('body', s, root); G.uniform1f(U.climb, 0); const shoulder = all(root, move(sx, sy, sz), side(a), mat(about(2, s * sin(t * 1.7) * .014 * m))); part('upper', s, mul(shoulder, move(-sx, -sy, -sz))); if (bent[i]) { G.uniformMatrix4fv(U.foot, false, bent[i]); G.uniform1f(U.climb, -1); } part('fore', s, all(shoulder, move(ex - sx, ey - sy, ez - sz), side(b), move(-ex, -ey, -ez))); G.uniform1f(U.climb, 0);
    if (s < 0 && parts.tool && fest?.tool > .01) { const q = fest.tool, [wx, wy, wz] = M(WR); G.disable(G.CULL_FACE); part('tool', s, all(shoulder, move(ex - sx, ey - sy, ez - sz), side(b), move(wx - ex, wy - ey, wz - ez), [q, 0, 0, 0, 0, q, 0, 0, 0, 0, q, 0, 0, 0, 0, 1], move(-wx, -wy, -wz))); G.enable(G.CULL_FACE); }
    G.uniform3f(U.flow, sway * .8 + sin(t * 1.3) * .012 * m, hopV * .03 + sin(t * 1.7) * .012 * m, m ? t + .001 : .001); part('cape', s, root); }
  if (open > .01) { G.disable(G.CULL_FACE); G.uniform3f(U.flow, 0, 0, 0); const w = .12 + .88 * open, y = .55 + .45 * open; part('chute', 1, all(root, move(0, 2.9 * (1 - y), 0), [w, 0, 0, 0, 0, y, 0, 0, 0, 0, w, 0, 0, 0, 0, 1])); G.enable(G.CULL_FACE); }
  if (burn > .02) { G.useProgram(F); G.disable(G.CULL_FACE); G.enable(G.BLEND); G.blendFunc(G.ONE, G.ONE_MINUS_SRC_ALPHA); G.depthMask(false); G.uniformMatrix4fv(V.model, false, root); G.uniform3fv(V.cam, cam); G.uniform4f(V.lens, ...lens); G.uniform1f(V.rise, rise); G.uniform1f(V.power, burn); G.uniform1f(V.time, t); G.bindVertexArray(parts.fire.vao);
    for (const x of [-.30, .30]) { G.uniform1f(V.foot, x); G.drawArrays(G.TRIANGLES, 0, 6); } G.depthMask(true); G.disable(G.BLEND); G.enable(G.CULL_FACE); G.useProgram(P); }
}

// ---------- drawing only while ARC is on screen, and standing still while the customer types
let raf = 0, nap = 0, last = 0, seen = false, dpr = min(devicePixelRatio || 1, 2.5), slow = 0;
const typing = () => { const e = document.activeElement; return !!e && /^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName); };
function size() { const w = Math.round(box.clientWidth * dpr * (air ? WIDE : 1)), h = Math.round(box.clientWidth * dpr * (air ? TALL : 1)); if (w && (cv.width !== w || cv.height !== h)) { cv.width = w; cv.height = h; } if (G && w) draw(); }
function tick(t) { raf = 0; const gap = t - last, b = busy(); if (gap >= (b ? 12 : 30)) { last = t; step(gap / 1000); draw(); mood(); if (gap > 45 && gap < 400 && dpr > 1.25 && ++slow > 40) { slow = 0; dpr = max(1.25, dpr - .5); size(); } }
  if (!busy() && (calm || typing())) { if (!calm) nap = setTimeout(() => { shut = 0; play(); }, max(50, next * 1000)); return; } raf = requestAnimationFrame(tick); }
function play() { clearTimeout(nap); if (!seen || !G || document.hidden) { cancelAnimationFrame(raf); raf = 0; } else if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }
function mood() { const k = !air && ((wave > 0 && !act) || act?.k === 'awake') ? 'hello' : want(); if (box.dataset.mood !== k) box.dataset.mood = k; if (cv.hidden) { const src = here + ({held: 'think', fly: 'excited', chute: 'excited', home: 'happy', show: fest?.face}[k] || k) + '.webp'; if (img.src !== src) img.src = src; } }
function begin() { try { if (!setup()) { G = null; return; } cv.hidden = false; img.hidden = true; size(); play(); } catch (e) { console.warn(e); fail(); } }
function fail() { G = null; closeDoor(); play(); cv.hidden = true; img.hidden = false; mood(); }
cv.addEventListener('webglcontextlost', e => { e.preventDefault(); fail(); }); cv.addEventListener('webglcontextrestored', begin);
document.addEventListener('visibilitychange', play); document.addEventListener('focusout', () => setTimeout(play, 50));
new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; play(); }).observe(box);

// ---------- what ARC does
let timer = 0, talk = 0, then = null;
function done() { act = null; clearTimeout(timer); think.classList.remove('on'); settle = .8; const f = then; then = null; f?.(); mood(); watch(); }
function start(k, secs, after) { clearTimeout(timer); then = after; act = {k, left: secs}; wave = 0; mood(); if (!G) timer = setTimeout(done, secs * 1000); play(); }      // without 3D the picture changes on a clock of its own
function greet(secs = 2.4) { wave = secs; settle = secs + .8; if (!calm) hopV = 1.2; mood(); if (!G) { clearTimeout(timer); timer = setTimeout(() => { wave = 0; mood(); }, secs * 1000); } play(); }
function hello(rising) { if (air || (door && rising !== true) || spot?.dataset.arc !== 'home') return; if (fest?.quiet()) return greet(); clearTimeout(talk); hi.classList.add('on'); talk = setTimeout(() => hi.classList.remove('on'), 5200); greet(); }
const icons = {wash: 1, fridge: 2, refrig: 2, ac: 3, micro: 4, tv: 5, led: 5}, iconFor = (name) => { const n = name.toLowerCase(), k = Object.keys(icons).find(k => n.startsWith(k)); return k && document.querySelector(`.rz-service-card:nth-child(${icons[k]}) .rz-service-icon svg`)?.cloneNode(true); };
function ponder(name) { const i = iconFor(name); think.replaceChildren(...i ? [i] : []); think.classList.toggle('on', !!i); start('think', 3); }
function cheer() { if (!calm) hopV = 1.4; start('excited', 3.2, () => greet(1.8)); }
box.addEventListener('click', () => { if (air) return; next = min(next, .3); const at = spot?.dataset.arc; if (at === 'home') hello(); else if (at === 'offline') { if (!act) { start('awake', 3); wave = 2.4; } } else if (!act) greet(); });

// ---------- where ARC is: the empty slot in view
let spot = null, moving = 0, chosen = null; const slots = () => [...document.querySelectorAll('.arc-slot')];
const fits = (s) => { if (!s || !s.isConnected || !s.offsetHeight) return false; const r = s.getBoundingClientRect(); return r.top > 40 && r.bottom < innerHeight + 20; };
// a box under the mouse whose lower part is below the screen: ARC stands at its top, beside the number, instead of leaving it
let over = null; const seat = (s) => {
  if (fits(s)) return true; if (!s || !over?.contains(s) || innerWidth < 768) return false;
  s.classList.toggle('high'); if (fits(s)) return true; s.classList.toggle('high'); return false;
};
// coming up out of the ring: the ring wakes and widens, its middle opens, ARC's head comes up in blue light, looks right and left, both hands take hold of the rim and pull ARC up, one foot steps on the rim, then the other, and ARC jumps; the ring shuts and ARC lands on it. Five seconds, once a visit
let door = null, late = 0; const page = document.documentElement.dataset, KEY = 'rz-arc-in';
const came = () => { try { if (sessionStorage.getItem(KEY)) return true; } catch {} return !!page.arcIn; }, mark = () => { page.arcIn = '1'; try { sessionStorage.setItem(KEY, '1'); } catch {} };
function closeDoor() { clearTimeout(late); box.classList.remove('wait'); if (!door) return; door = null; box.classList.remove('door'); for (const k of ['--open', '--wide', '--beam', '--lift']) box.style.removeProperty(k); img.removeAttribute('style'); gate.remove(); beam.remove(); }
function enter() { mark(); told = true; closeDoor(); door = {t: -.25, wait: 0, z: 0, lift: 0, look: 0, lean: 0, hands: [0, 0], drawn: G?.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE, 0)}; box.prepend(beam, gate); box.classList.add('door'); rise(0); size(); play(); if (!G) { let was = performance.now(); const f = (t) => { if (!door || G) return; rise(min(.2, max(0, t - was) / 1000)); was = t; requestAnimationFrame(f); }; requestAnimationFrame(f); } }
// the floor as the ring shows it: its height under ARC and how it falls towards the viewer
const ground = (w) => { const a = .26 + .14 * w, b = .045 + .015 * w; return [(b - .01 + .015 * w + door.lift) * 2 * HALF - .1202, Math.tan(Math.asin(b / a) - LEAN)]; };
const world = (r, p) => [0, 1, 2].map(i => r[i] * p[0] + r[4 + i] * p[1] + r[8 + i] * p[2] + r[12 + i]), local = (r, w) => { const v = w.map((x, i) => x - r[12 + i]), k = r[0] ** 2 + r[1] ** 2 + r[2] ** 2; return [0, 1, 2].map(i => (r[i * 4] * v[0] + r[i * 4 + 1] * v[1] + r[i * 4 + 2] * v[2]) / k); };
const onRim = (turn, side) => { const [g0, g1] = ground(door.wide), R = (.26 + .14 * door.wide) * 2 * HALF, z = R * cos(turn); return [R * sin(turn) * side, g0 - g1 * z, z]; };
function reach(H, A, L1, L2, pole) {                          // a hip or shoulder at H, a foot or hand that wants to be at A: where the knee or elbow is, and where the end really gets to
  const v = sub(A, H), D = max(.12, min(hypot(...v), (L1 + L2) * .9995)), u = unit(v), a = (L1 * L1 - L2 * L2 + D * D) / (2 * D), h = Math.sqrt(max(0, L1 * L1 - a * a)), dot = pole[0] * u[0] + pole[1] * u[1] + pole[2] * u[2], n = unit(pole.map((x, i) => x - u[i] * dot));
  return [H.map((x, i) => x + u[i] * a + n[i] * h), H.map((x, i) => x + u[i] * D)]; }
function leg(side, root) {                                    // the turns of thigh, shin and foot, so that the foot stands where door.feet says
  const H = [.30 * side, .78, .02], K0 = [.30 * side, .42, .06], A0 = [.30 * side, .12, .05], F = door.feet[side > 0 ? 0 : 1], rim = onRim(.33, side), w = world(root, [.30 * side, 0, .05]).map((x, i) => x + (rim[i] - x) * F.on); w[0] += F.up * .3 * side; w[1] += F.up; w[2] += F.up * .5;      // on the way up the foot swings out and forward, clear of the body
  const to = local(root, w); to[1] += .12; const [K, A] = reach(H, to, hypot(...sub(K0, H)), hypot(...sub(A0, K0)), [.06 * side, .35, 1]);
  const bone = (from, to, was, now) => all(move(...to), mat(between(unit(was), unit(now))), move(...from.map(x => -x))); return {thigh: bone(H, H, sub(K0, H), sub(K, H)), shin: bone(K0, K, sub(A0, K0), sub(A, K)), foot: move(...sub(A, A0))};
}
function hang(arm, root) {                                    // the same for an arm whose hand holds the rim: sets the arm and gives back the turn of the hand at the wrist
  const d = door, s = arm.s, g = d.hands[s > 0 ? 0 : 1]; if (g > .001 && !d.free) { const a = 1.32, out = [sin(a) * s, -.10, cos(a)], k = d.s, hold = onRim(a, s).map((x, i) => x - out[i] * .11 * k + (i === 1 ? .055 * k : 0)), from = world(root, [WR[0] * s, WR[1], WR[2]]), w = from.map((x, i) => x + (hold[i] - x) * g); w[1] += .30 * sin(PI * g);
    const to = local(root, w); to[0] *= s; const [E, W] = reach(SH, to, hypot(...sub(EL, SH)), hypot(...sub(WR, EL)), [.8, .30, -.5]), f = sub(W, E); [arm.a, arm.b] = POSE(sub(E, SH), f, [-.8, -.6, 0]);
    arm.hand = qmul(inv(qmul(arm.a, arm.b)), qmul(basis(out.map((x, i) => i ? x : x * s), [0, -1, 0]), fo0)); }
  const h = g > .001 && arm.hand ? glide([0, 0, 0, 1], arm.hand, d.free ? g * (1 - d.free) : g) : null; return h && all(move(WR[0] * s, WR[1], WR[2]), mat([h[0], h[1] * s, h[2] * s, h[3]]), move(-WR[0] * s, -WR[1], -WR[2]));
}
function rise(dt) {                                           // one step of it. y: how high ARC stands, s: ARC's size, smaller while the wings pass the ring, hands: how far each hand is on the rim, free: they let go, feet: how far each foot is on the rim (on) and how high it is lifted (up)
  const d = door; if (d.drawn && G) { const at = G.clientWaitSync(d.drawn, G.SYNC_FLUSH_COMMANDS_BIT, 0); if (at === G.TIMEOUT_EXPIRED && (d.wait += dt) < 3) dt = 0; else { G.deleteSync(d.drawn); d.drawn = null; dt = 0; } }      // the phone is still getting the model ready to draw: the ring waits, so ARC never jerks
  const t = d.t += dt, on = (a, b) => soft((t - a) / (b - a)), fly = max(0, min(1, (t - 4.28) / .42));
  d.wide = on(0, .42) - 1.14 * on(1.96, 2.26) + .14 * on(4.31, 4.57); d.open = on(.16, .50) * (1 - on(4.31, 4.57)); d.light = max(.001, on(.2, .5) * (1 - .45 * on(2.0, 2.4)) * (1 - on(4.31, 4.61)));
  d.lift = .026 * on(1.96, 2.26) * (1 - on(4.31, 4.57)); d.hands = [on(2.08, 2.42), on(2.20, 2.54)]; d.free = on(3.50, 3.72); d.feet = [[3.04, 3.48], [3.52, 3.94]].map(([a, b]) => { const u = max(0, min(1, (t - a) / (b - a))); return {on: soft(u) * (1 - on(4.28, 4.50)), up: .30 * sin(PI * soft(u))}; });
  d.y = -2.55 + 1.37 * on(.42, 1.0) - .05 * on(2.44, 2.58) + .45 * on(2.58, 3.04) + .28 * on(3.46, 3.90) + .26 * on(3.88, 4.16) - .08 * on(4.16, 4.28) + .084 * on(1.96, 2.26); if (fly) d.y = -.24 * (1 - fly) + 4 * .32 * fly * (1 - fly); d.s = .78 + .14 * on(2.58, 3.04) + .08 * on(3.9, 4.4);
  d.z = (.10 * on(2.5, 2.9) + .25 * on(3.06, 3.48)) * (1 - fly); d.look = .62 * on(1.02, 1.30) - 1.24 * on(1.46, 1.76) + .62 * on(1.92, 2.18); d.lean = .05 * on(3.02, 3.24) - .13 * on(3.44, 3.68) + .08 * on(3.90, 4.10);
  if (t > 3.46 && !d.one) { d.one = true; sqV += .5; } if (t > 3.92 && !d.two) { d.two = true; sqV += .5; }
  if (t < .98) swap = 0; const css = box.style; css.setProperty('--open', d.open.toFixed(3)); css.setProperty('--wide', d.wide.toFixed(3)); css.setProperty('--beam', d.light.toFixed(3)); css.setProperty('--lift', (d.lift * 100).toFixed(2) + '%');
  if (!G) { const p = -d.y / 3.24 * 100; img.style.transform = `translateY(${p.toFixed(1)}%) scale(${d.s.toFixed(3)}) rotate(${(d.look * 9 - d.lean * 40).toFixed(1)}deg)`; img.style.clipPath = d.y >= 0 ? '' : `inset(0 0 ${max(0, 4 + (p - .5) / d.s).toFixed(1)}% 0)`; }      // without 3D the picture looks out, tips right and left, and jumps up
  if (!d.told && t > 4.46) { d.told = true; if (!fest?.due()) hello(true); hopV = 0; } if (t >= 4.71) { closeDoor(); if (G) sqV = max(sqV, 1.9); settle = .8; }
}
function touchDown() { if (!air) return; air = grab = null; open = burn = 0; box.classList.remove('air', 'stay'); spot?.classList.remove('stay'); box.removeAttribute('style'); box.remove(); sky.remove(); }
function place(s) { zz.remove(); touchDown(); closeDoor(); spot?.classList.remove('away'); spot = s; for (const x of slots()) if (x !== s) x.classList.remove('here', 'high');
  box.classList.remove('off'); s.append(box, think); if (s.dataset.arc === 'home') { s.append(hi, grip); fest?.hang(s); } if (s.dataset.arc === 'offline') s.append(zz); size(); play(); }
function go(s, after, again) { if (s === spot && box.isConnected && !moving && !again) return after?.(); fest?.cut(); clearTimeout(moving); closeDoor(); clearTimeout(talk); hi.classList.remove('on'); think.classList.remove('on'); act = null; then = null; wave = 0; clearTimeout(timer); mood();
  const swap = () => { place(s); box.classList.add('off'); moving = setTimeout(() => { moving = 0; box.classList.remove('off'); if (!calm) sqV = 1.6; settle = .8; mood(); play(); after?.(); watch(); }, 40); }; box.classList.add('off'); moving = setTimeout(swap, spot && fits(spot) && !calm ? 150 : 0); }
function choose() {                                          // stay while the place is in view; the booking form comes before the top of the page
  const seenNow = slots().filter(fits), kind = fits(spot) ? spot.dataset.arc : ''; if (seat(chosen)) return chosen;
  if (kind && kind !== 'home') return spot; if (kind) return seenNow.find(s => s.dataset.arc === 'booking') || spot; return seenNow[0]; }
let queued = 0; const watch = () => { queued ||= requestAnimationFrame(() => { queued = 0; if (moving || (air && (air.k === 'held' || fits(spot)))) return; const was = chosen?.classList.contains('high'), s = choose(); if (s && (s !== spot || (s === chosen && was !== s.classList.contains('high')))) go(s, null, true); }); };
addEventListener('scroll', watch, {passive: true}); addEventListener('resize', () => { if (spot) { size(); watch(); } });

// ---------- picking ARC up at the top of the page, and the way home. x and y are screen pixels from ARC's own place
const ease = (x) => { x = max(0, min(1, x)); return x * x * x * (x * (x * 6 - 15) + 10); }; let grab = null, dragged = false;
function limits() { const h = spot.getBoundingClientRect(), hero = (spot.closest('.rz-hero') || spot.parentElement).getBoundingClientRect(), w = h.width; return {w, left: h.left + scrollX, top: h.top + scrollY, x0: 2 - h.left, x1: document.documentElement.clientWidth - w - 2 - h.left, y0: 4 - h.top, y1: min(hero.bottom, innerHeight) - w - h.top, end: hero.bottom + scrollY}; }
function show(l = limits()) { const s = box.style; s.width = s.height = l.w + 'px'; s.translate = (l.left + air.x).toFixed(1) + 'px ' + (l.top + air.y).toFixed(1) + 'px'; s.scale = air.small ? (1 - .22 * air.small).toFixed(3) : ''; }
function liftOff() { closeDoor(); const l = limits(); clearTimeout(moving); moving = 0; clearTimeout(timer); clearTimeout(talk); hi.classList.remove('on'); act = null; then = null; wave = 0; air = {k: 'held', x: 0, y: 0, t: 0, vx: 0, small: 0}; spot.classList.add('away'); sky.style.height = l.end + 60 + 'px'; box.classList.add('air'); show(l); document.body.append(sky); sky.append(box); size(); mood(); play(); }
function press(e) { if (e.button || grab || spot?.dataset.arc !== 'home') return; const l = limits(); grab = {id: e.pointerId, el: e.currentTarget, px: e.clientX, py: e.clientY, x: air?.x || 0, y: air?.y || 0}; dragged = !!air; e.currentTarget.setPointerCapture(e.pointerId); if (air && air.k !== 'show') { air.k = 'held'; air.to = [air.x, air.y]; mood(); play(); } }
function drag(e) { if (grab?.id !== e.pointerId) return; const dx = e.clientX - grab.px, dy = e.clientY - grab.py; if (air?.k === 'show') { if (hypot(dx, dy) < 7) return; fest.cut(); for (const x of [spot, box]) x.classList.remove('stay'); air.k = 'held'; grab.x = air.x - dx; grab.y = air.y - dy; mood(); } if (!air) { if (hypot(dx, dy) < 7 || spot?.dataset.arc !== 'home') return; dragged = true; fest?.cut(); liftOff(); } const l = limits(); air.to = [max(l.x0, min(l.x1, grab.x + dx)), max(l.y0, min(l.y1, grab.y + dy))]; if (!G) { [air.x, air.y] = air.to; show(l); } else play(); }
function drop(e) { if (grab?.id !== e.pointerId) return; grab = null; if (!air || air.k === 'show') return; const far = hypot(air.x, air.y); air.t = 0; air.from = [air.x, air.y]; air.v = 0;
  if (calm) { box.classList.add('off'); setTimeout(() => { if (air) { place(spot); mood(); watch(); } }, 180); return; }
  if (!G) { box.style.transition = 'translate .7s cubic-bezier(.4, 0, .2, 1)'; air.k = far < 16 ? 'home' : air.y > 0 ? 'fly' : 'chute'; mood(); air.x = air.y = 0; show(); setTimeout(() => { if (air && air.k !== 'held') { place(spot); mood(); watch(); } }, 720); return; }
  air.k = far < 16 ? 'home' : air.y >= 0 ? 'fly' : 'chute'; air.time = air.k === 'home' ? .22 : air.k === 'fly' ? min(2.1, .85 + far / 480) : min(4.2, 2 + -air.y / 80 + abs(air.x) / 420); mood(); play(); }
function soar(dt) {                                           // one step of the way through the air
  const l = limits(), a = air, ox = a.x, go = (v, to, k) => v + (to - v) * (1 - exp(-dt * k)); a.t += dt;
  if (a.k === 'show') { burn = a.fire || 0; roll = go(roll, a.tip || 0, 10); return show(l); }      // newyear.js says where
  if (a.k === 'held') { if (a.to) { a.x = go(a.x, a.to[0], 30); a.y = go(a.y, a.to[1], 30); } burn = go(burn, 0, 12); open = go(open, 0, 14); a.small = go(a.small, 0, 10); }
  else if (a.k === 'home') { const u = ease(a.t / a.time); a.x = a.from[0] * (1 - u); a.y = a.from[1] * (1 - u); if (a.t >= a.time) return landed(.8); }
  else if (a.k === 'fly') { const lit = .32, u = ease((a.t - lit) / a.time), w = 1 - u, [x, y] = a.from, down = soft((a.t - lit - a.time) / .42); open = go(open, 0, 14); a.small = go(a.small, 0, 10);      // the shoes light, ARC rises, bends home, stops a little above the place and sets down
    burn = a.t < lit ? soft(a.t / lit) * .7 : (1 - down) * (.72 + .28 * sin(min(1, (a.t - lit) / a.time) * PI)); a.x = w * w * x + 2 * w * u * x * .85; a.y = w * w * y + 2 * w * u * y * .2 - u * u * 13 * (1 - down) + (a.t < lit ? sin(a.t * 70) * .8 : 0); if (down >= 1) return landed(1.9); }
  else { const u = max(0, min(1, (a.t - .2) / a.time)), [x, y] = a.from, o = a.t / .42; a.landed ||= u >= 1; burn = go(burn, 0, 12);      // the parachute pops open, ARC swings down, touches the place, the parachute folds
    if (!a.landed) { open = o < 1 ? max(open, 1 + 2.4 * (min(1, o) - 1) ** 3 + 1.4 * (min(1, o) - 1) ** 2) : 1; a.x = x * (1 - soft(u)) + sin(a.t * 2.3) * 9 * (1 - u) * min(1, a.t * 2); a.y = y * (1 - u) + 5 * sin(min(1, a.t / .4) * PI); a.small = soft(a.t / .5) * (1 - soft((u - .55) / .45)); roll = sin(a.t * 2.3 + .5) * .17 * (1 - u * .8) * min(1, a.t * 2); }
    else { if (!a.down) { a.down = a.t; sqV = 1.7; } a.x = a.y = a.small = 0; open = 1 - soft((a.t - a.down) / .42); roll = go(roll, 0, 12); if (open <= .01) return landed(0); } }
  a.vx = go(a.vx, (a.x - ox) / max(dt, .004), 14); if (a.k !== 'chute') roll = go(roll, max(-.5, min(.5, a.vx * (a.k === 'held' ? .0011 : -.0011))), 10); show(l);
}
function landed(bump) { sqV = max(sqV, bump); settle = .8; place(spot); mood(); watch(); }
for (const el of [grip, box]) { el.addEventListener('pointerdown', press); el.addEventListener('pointermove', drag); el.addEventListener('pointerup', drop); el.addEventListener('pointercancel', drop); el.addEventListener('mousedown', e => { if (spot?.dataset.arc === 'home') e.preventDefault(); }); }
grip.addEventListener('click', e => { e.stopPropagation(); if (!dragged) box.click(); });

// ---------- listening to the page
const later = (f) => setTimeout(f, 30);                       // the page's own code has finished with the tap by then
document.addEventListener('click', e => { const card = e.target.closest?.('.rz-service-card'); if (!card || box.contains(e.target) || e.target.closest('a')) return;
  const toggled = !!e.target.closest('.rz-service-details-toggle'); if (card === over && !toggled) return; later(() => visit(card, toggled)); });
// a service card calls ARC: a mouse over it, or a tap anywhere on it. A closed card on a phone keeps a small place in its lower right corner
let calling = 0; function visit(card, again) { const s = card.querySelector('.arc-slot'); if (!s || air?.k === 'held') return; const same = s === spot && !moving; s.classList.add('here'); if (s !== spot) s.classList.remove('high'); seat(s); chosen = s; go(s, () => { if (!same || !again || card.dataset.expanded === 'true') ponder(card.querySelector('.rz-service-title').textContent.trim()); }, again); }
document.addEventListener('pointerover', e => { if (e.pointerType === 'touch') return; const card = e.target.closest?.('.rz-service-card') || null; if (card === over) return; over = card; clearTimeout(calling); if (card) calling = setTimeout(() => visit(card), 90); });
document.addEventListener('click', e => { const item = e.target.closest?.('.rz-faq-question')?.closest('.rz-faq-item'); if (!item) return;
  later(() => { const s = item.querySelector('[data-state=open] .arc-slot') || (item.querySelector('.rz-faq-question[data-state=open]') && item.querySelector('.arc-slot')); if (s) { chosen = s; go(s, () => start('think', 1.5, () => start('point', 4.2))); } else { chosen = null; watch(); } }); });
document.addEventListener('change', e => { if (e.target.name !== 'service' || !e.target.closest('.rz-booking-form')) return; const s = e.target.closest('.rz-booking-form').querySelector('.arc-slot'), name = e.target.value; if (s) later(() => go(s, () => ponder(name))); });
let received = false; new MutationObserver(() => { const r = document.querySelector('.rz-booking-receipt'); if (!!r !== received) { received = !!r; const s = document.querySelector('.rz-booking-form .arc-slot'); if (r && s) later(() => go(s, cheer)); }
  if (!spot || !spot.isConnected) { fest?.cut(); touchDown(); spot = null; act = null; then = null; wave = 0; think.classList.remove('on'); hi.classList.remove('on'); if (slots().length) first(); } }).observe(document.body, {childList: true, subtree: true});

// ---------- start: first the page, then the model. Nothing here holds the page up
let told = false; function first() { const s = choose() || slots()[0]; if (!s) return; settle = .8; place(s); mood();
  if (s.dataset.arc === 'home' && !calm && !came()) { if (ready) enter(); else { box.classList.add('wait'); late = setTimeout(() => { mark(); closeDoor(); }, 5000); } }      // until the model is here only the ring shows; if that takes too long, the picture stands there as before
  else if (ready && !told && s.dataset.arc === 'home') { told = true; if (!fest?.due()) setTimeout(hello, 700); } }
let ready = false;
// what newyear.js may do with ARC: borrow ARC when ARC stands at the top with nothing to do, move ARC about, and give ARC back
const kit = {box, sky, hi, calm, hello: () => hello(), flying: () => air?.k === 'show', jump: (v) => { if (!calm) hopV = v; }, bump: (v) => { if (!calm) sqV += v; }, land: () => { if (air?.k === 'show') landed(1.2); },
  free: () => ready && told && !door && !air && !act && !grab && !moving && wave <= 0 && !box.classList.contains('wait') && spot?.dataset.arc === 'home' && fits(spot),
  lift: (stay) => { liftOff(); air.k = 'show'; if (stay) { box.classList.add('stay'); spot.classList.add('stay'); } mood(); return true; }, put: (a) => { if (air?.k !== 'show') return; Object.assign(air, a); if (!G) show(); mood(); }};
const festival = (kind) => { fest?.gone(); fest = null; if (!kind) return; const t = document.createElement('script'), on = () => { fest = window.arcNewYear(kind, kit); if (spot?.dataset.arc === 'home') fest.hang(spot); }; if (window.arcNewYear) return on(); t.src = here + 'newyear.js'; t.onload = on; document.head.append(t); };
festival(show_); addEventListener('arc-show', (e) => festival(e.detail));      // the event is only sent by the test page's buttons
first();
new Promise((ok, no) => { const get = () => (window.requestIdleCallback || setTimeout)(() => { const t = document.createElement('script'); t.src = here + 'mesh.js'; t.onload = () => ok(window.arcMesh); t.onerror = () => no(new Error('ARC model')); document.head.append(t); }); document.readyState === 'complete' ? get() : addEventListener('load', get); })
  .then(m => { mesh = m; begin(); }).catch(e => console.warn(e)).then(() => { ready = true; first(); });
}
