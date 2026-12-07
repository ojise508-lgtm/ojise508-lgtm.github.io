"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[147],{147:(e,t,a)=>{a.r(t),a.d(t,{default:()=>f});var c=a(9716),r=a(8279),l=a(3968),u=a(5448),i=a(7669),n=a(468),o=a(8726),v=a.n(o);let d=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,s=`
  varying vec2 vUv;
  uniform vec2 uSize;
  uniform vec2 uPointer;
  uniform vec4 uCard;
  uniform vec4 uNav;
  uniform vec4 uButton;
  uniform vec3 uRadii;
  uniform vec4 uOptics;
  uniform float uHighlight;

  float sdf(vec2 p, vec4 shape, float radius) {
    vec2 q = abs(p - shape.xy) - shape.zw + radius;
    return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - radius;
  }

  vec3 plate(vec2 p) {
    vec2 uv = clamp(p / uSize, 0.0, 1.0);
    vec3 c = mix(vec3(.975,.969,.980), vec3(.879,.880,.925), uv.x * .88 + .12 * uv.y);
    float beam = uv.x + .49 * uv.y;
    c = mix(c,vec3(.994,.982,.977),exp(-18. * pow(beam - .47,2.)) * .83);
    c = mix(c,vec3(.788,.790,.865),exp(-44. * pow(beam - .94,2.)) * .40);
    // A few widely spaced background lines show the refraction without covering the text.
    float space = clamp(uSize.x * .147, 64., 165.);
    float guide = abs(fract((p.x - p.y * .65) / space + .5) - .5) * space;
    c = mix(c,vec3(.56,.55,.70),(1. - smoothstep(.35,1.15,guide)) * .18);
    float arc = (uv.y - .72 + .27 * pow(uv.x - .25,2.)) * uSize.y;
    c = mix(c,vec3(1.),(1. - smoothstep(.2,1.6,abs(arc))) * .75);
    c = mix(c,vec3(.73,.73,.82),(1. - smoothstep(.3,1.8,abs(arc - 6.))) * .19);
    return c;
  }

  vec2 edgeNormal(vec2 p, vec4 shape, float radius) {
    vec2 q = p - shape.xy;
    vec2 inner = max(shape.zw - radius, vec2(0.0));
    vec2 delta = q - clamp(q, -inner, inner);
    return delta / max(length(delta), .001);
  }

  vec2 warp(vec2 p, vec4 shape, float radius, float d) {
    float depth = uOptics.x;
    float inward = max(-d, 0.);
    float curvature = exp(-inward / depth);
    vec2 n = edgeNormal(p,shape,radius);
    vec2 focal = (shape.xy - p) * (.021 + .088 * uOptics.y);
    vec2 bevel = n * curvature * depth * 1.02;
    return p + (focal + bevel) * uOptics.y * (1. - smoothstep(-1.7,.45,d));
  }

  float bell(float x) { return exp(-x*x); }

  vec3 transmitted(vec2 q, vec2 p, float depth) {
    vec3 c = plate(q);
    float blur = uOptics.z;
    if (blur > .1) {
      c = c * .28
        + .13 * (plate(q + vec2(blur,0.)) + plate(q - vec2(blur,0.)) + plate(q + vec2(0.,blur)) + plate(q - vec2(0.,blur)))
        + .10 * (plate(q + vec2(blur,blur)*.78) + plate(q - vec2(blur,blur)*.78));
    } else {
      vec2 chroma = (q-p) * exp(-max(0.,-depth)/9.) * .12 * uOptics.y;
      c.r = plate(q+chroma).r;
      c.b = plate(q-chroma).b;
    }
    return c;
  }

  vec3 polished(vec3 c, vec2 p, vec4 shape, float radius, float d) {
    vec2 normal = edgeNormal(p,shape,radius);
    vec2 direction = normalize(vec2(-.54,-.84));
    vec2 pull = (uPointer - p) / max(uSize.y,1.);
    float local = uPointer.x < 0. ? 0. : exp(-dot(pull,pull)*14.);
    vec2 incident = normalize(uPointer - p + vec2(.001));
    float strobed = .23 + .77 * abs(dot(normal, incident));
    float face = .5 + .5 * dot(normal,direction);
    float edge = bell((d+.59)/.72) * (.15 + .73 * face) * uHighlight;
    float reflection = bell((d+2.35)/1.2) * (.025 + face*.07 + local*strobed*.49) * uHighlight;
    float dark = bell((d+uOptics.x*.48)/1.32) * (.023 + .135*(1.-face));
    float internal = bell((d+uOptics.x*.75)/1.45) * .035 * face;
    c = mix(c,vec3(.97,.95,1.),uOptics.w);
    c = mix(c,vec3(.34,.28,.50),dark);
    c += vec3(.98,.98,1.) * internal;
    c = mix(c,vec3(1.,.995,1.),clamp(edge + reflection,0.,1.));
    return c;
  }

  void main() {
    vec2 p = vec2(vUv.x,1.-vUv.y)*uSize;
    float rn = uRadii.y;
    float rb = uRadii.z;
    float rc = uRadii.x;
    float db = sdf(p,uButton,rb);
    float dn = sdf(p,uNav,rn);
    vec2 q = p;
    if (db < .8) q = warp(q,uButton,rb,db);
    if (dn < .8) q = warp(q,uNav,rn,dn);
    vec2 throughTop = q;
    float dc = sdf(q,uCard,rc);
    if (dc < .8) q = warp(q,uCard,rc,dc);
    float nearest = min(db,min(dn,dc));
    vec3 c = nearest < .8 ? transmitted(q,p,nearest) : plate(p);
    if (dc < .8) c = mix(c,polished(c,throughTop,uCard,rc,dc),1.-smoothstep(-.65,.65,dc));
    if (dn < .8) c = mix(c,polished(c,p,uNav,rn,dn),1.-smoothstep(-.65,.65,dn));
    if (db < .8) c = mix(c,polished(c,p,uButton,rb,db),1.-smoothstep(-.65,.65,db));
    gl_FragColor = vec4(c,1.);
  }
`;function p({pointer:e,surfaces:t,preset:a}){let l=(0,u.useRef)(null),n=(0,u.useMemo)(()=>({uSize:{value:new i.I9Y(1,1)},uPointer:{value:new i.I9Y(-1,-1)},uCard:{value:new i.IUQ(-800,-800,1,1)},uNav:{value:new i.IUQ(-800,-800,1,1)},uButton:{value:new i.IUQ(-800,-800,1,1)},uRadii:{value:new i.Pq0},uOptics:{value:new i.IUQ},uHighlight:{value:0}}),[]);return(0,r.F)(({size:c})=>{if(!l.current)return;let{uniforms:r}=l.current;r.uSize.value.set(c.width,c.height);let{x:u,y:i}=e.current;r.uPointer.value.set(u*c.width,i*c.height),r.uOptics.value.set(a.bevel,a.bend,a.blur,a.tint),r.uHighlight.value=a.highlight;let[n,o,v]=t.current;n&&o&&v&&(r.uRadii.value.set(n.radius,o.radius,v.radius),r.uCard.value.set(n.x,n.y,n.width/2,n.height/2),r.uNav.value.set(o.x,o.y,o.width/2,o.height/2),r.uButton.value.set(v.x,v.y,v.width/2,v.height/2))}),(0,c.jsxs)("mesh",{frustumCulled:!1,children:[(0,c.jsx)("planeGeometry",{args:[2,2]}),(0,c.jsx)("shaderMaterial",{ref:l,uniforms:n,vertexShader:d,fragmentShader:s,toneMapped:!1,depthTest:!1})]})}function f(e){return(0,u.useEffect)(()=>{e.wake.current?.()},[e.preset,e.wake]),(0,c.jsx)("div",{className:v().canvas,"aria-hidden":"true",children:(0,c.jsxs)(l.Hl,{style:{pointerEvents:"none"},dpr:[1,1.25],frameloop:"demand",gl:{alpha:!1,antialias:!1,powerPreference:"low-power"},children:[(0,c.jsx)(n.F,{...e}),(0,c.jsx)(p,{...e})]})})}},468:(e,t,a)=>{a.d(t,{F:()=>l});var c=a(8279),r=a(5448);function l({onReady:e,onFailure:t,wake:a}){let u=(0,c.D)(e=>e.gl),i=(0,c.D)(e=>e.invalidate);return(0,r.useEffect)(()=>{let c=u.domElement,r=e=>{e.preventDefault(),t()};c.addEventListener("webglcontextlost",r),a&&(a.current=i),i();let l=requestAnimationFrame(e);return()=>{cancelAnimationFrame(l),c.removeEventListener("webglcontextlost",r),a?.current===i&&(a.current=null)}},[u,i,t,e,a]),null}}}]);