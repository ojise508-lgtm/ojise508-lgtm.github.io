"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[262],{2262:(e,t,o)=>{o.r(t),o.d(t,{default:()=>M});var i=o(2563),n=o(9363),r=o(6259),a=o(9860),s=o(2211),c=o(4925),l=o(8355),g=o(5962),f=o(4430),u=o(4218),p=o.n(u);let m=`
  varying vec2 stage;
  void main() {
    stage = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,h=`
  varying vec2 stage;
  void main() {
    vec2 p = stage;
    vec3 c = mix(vec3(.85,.825,.88), vec3(.64,.633,.718), smoothstep(-6.,6.,p.x));
    float window = p.x + p.y * .47;
    c += vec3(.12,.127,.13) * exp(-.18 * pow(window + 2.1, 2.));
    c += vec3(.048,.045,.051) * exp(-4. * abs(window + 2.55));
    float reflection = p.x - p.y * .54;
    c += vec3(.095,.088,.083) * (smoothstep(-1.71,-1.65,reflection) - smoothstep(-1.39,-1.32,reflection));
    c -= vec3(.074,.070,.084) * exp(-46. * abs(reflection - 1.42));
    float horizon = p.y + 2.25;
    c += vec3(.048,.048,.064) * (1. - smoothstep(-1.9,.1,horizon));
    c += vec3(.059,.053,.066) * exp(-8. * abs(horizon));
    vec2 pool = (p - vec2(.18,-2.26)) * vec2(.53,4.4);
    c -= vec3(.09,.083,.105) * exp(-dot(pool,pool));
    float sweep = p.y + 2.28 + p.x * .12 - .105 * p.x * p.x;
    c += vec3(.122,.102,.154) * exp(-21. * abs(sweep)) * exp(-.24 * p.x * p.x);
    gl_FragColor = vec4(c,1.);
    #include <colorspace_fragment>
  }
`,d=`
  varying vec2 stage;
  void main() {
    vec3 blush = vec3(.91, .79, .87);
    vec3 sky = vec3(.76, .85, .97);
    vec3 color = mix(blush, sky, smoothstep(-5., 5., stage.x));
    float sweep = stage.x - stage.y * .72;
    color = mix(color, vec3(.98, .95, .98), .62 * exp(-.18 * pow(sweep + .7, 2.)));
    gl_FragColor = vec4(color, 1.);
    #include <colorspace_fragment>
  }
`,v=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 view = normalize(vViewPosition);
    float surfaceFacing = abs(dot(normal, view));
    float grazing = pow(1.0 - clamp(surfaceFacing, 0.0, 1.0), 3.0);
    float softbox = pow(max(dot(reflect(-view, normal), normalize(vec3(-.65,.45,.62))), 0.0), 14.0);
    // Keep the thin rim readable against the bright stage, with no fill on the wide faces.
    outgoingLight = mix(outgoingLight, vec3(.24,.20,.32), .43 * grazing);
    outgoingLight += vec3(.19,.17,.23) * softbox * (1.0 - grazing * .5);
    #include <opaque_fragment>
  `)},x=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 view = normalize(vViewPosition);
    vec3 highlight = reflect(-view, normal);
    float facing = clamp(abs(dot(normal, view)), 0.0, 1.0);
    float rim = pow(1.0 - facing, 2.3);
    float left = pow(max(dot(highlight, normalize(vec3(-.59,.11,.80))), 0.0), 26.0);
    float right = pow(max(dot(highlight, normalize(vec3(.61,-.03,.79))), 0.0), 34.0);
    outgoingLight = mix(outgoingLight, vec3(.31,.25,.42), .53 * rim);
    outgoingLight += vec3(.22,.13,.17) * left + vec3(.14,.18,.24) * right;
    #include <opaque_fragment>
  `)},w={"liquid-glass":"/visual-lab/home-liquid-glass.glb",ribbon:"/visual-lab/M01-hero-n.glb"};function y({model:e,tilted:t,reduced:o,pointer:r,rotation:a,preset:c}){let f=(0,l.useRef)(null),u=(0,l.useRef)(0),{meshes:p}=(0,n.p)(w[e]),m="liquid-glass"===e,h=m?t?-.087:.175:-.13,d=m?.065:.04,{geometry:b,center:j,scale:M}=(0,l.useMemo)(()=>{let e=Object.values(p)[0];e.geometry.computeBoundingBox();let t=e.geometry.boundingBox;return{geometry:e.geometry,center:t.getCenter(new g.Pq0).negate(),scale:3.65/t.getSize(new g.Pq0).x}},[p]);return(0,s.F)((e,t)=>{if(!f.current)return;let i=Math.min(t,.035);o||(u.current+=i);let n=u.current,s=r.current,c=s.x<0||o?0:(s.x-.5)*.27,l=s.y<0||o?0:(s.y-.5)*.2,p=d+a.current.y+l+Math.sin(.48*n)*(m?.035:.065),v=h+a.current.x+c+Math.sin(.39*n)*(m?.055:.14);f.current.rotation.x=o?p:g.cj9.damp(f.current.rotation.x,p,4.6,i),f.current.rotation.y=o?v:g.cj9.damp(f.current.rotation.y,v,4.1,i),f.current.rotation.z=.025+.036*Math.sin(.45*n),f.current.position.y=.08+.065*Math.sin(.67*n)}),(0,i.jsx)("group",{ref:f,position:[0,.08,0],rotation:[d,h,.025],scale:M,children:(0,i.jsxs)("mesh",{position:j,children:[(0,i.jsx)("primitive",{object:b,attach:"geometry"}),(0,i.jsx)("meshPhysicalMaterial",{onBeforeCompile:m?x:v,transmission:1,ior:c.ior,roughness:c.roughness,color:c.color,attenuationColor:c.attenuationColor,attenuationDistance:c.attenuationDistance,envMapIntensity:m?1.45:1.28,thickness:c.thickness/M,dispersion:c.dispersion})]})})}function b(){let e=(0,s.D)(e=>e.camera),t=(0,s.D)(e=>e.size.width/Math.max(1,e.size.height)),o=(0,s.D)(e=>e.invalidate);return(0,l.useLayoutEffect)(()=>{e instanceof g.ubm&&(e.zoom=Math.min(1,t/1.14),e.updateProjectionMatrix(),o())},[t,e,o]),null}function j({liquidGlass:e}){return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)("mesh",{position:[0,0,-3.6],children:[(0,i.jsx)("planeGeometry",{args:[100,60]}),(0,i.jsx)("shaderMaterial",{vertexShader:m,fragmentShader:e?d:h,toneMapped:!1})]}),(0,i.jsxs)(r.OH,{resolution:256,frames:1,children:[(0,i.jsx)("color",{attach:"background",args:["#514b60"]}),(0,i.jsx)(a.O,{form:"rect",intensity:3.2,color:"#ffffff",position:[-3.2,3.3,4],target:[0,0,0],scale:[5.1,.51,1]}),(0,i.jsx)(a.O,{form:"rect",intensity:2.7,color:e?"#dbeaff":"#fff8f2",position:[3.55,.3,2],target:[0,0,0],scale:[.35,4.1,1]}),e&&(0,i.jsx)(a.O,{form:"rect",intensity:2.4,color:"#ffe1eb",position:[-2.05,.2,3.5],target:[0,0,0],scale:[.3,3.4,1]}),(0,i.jsx)(a.O,{form:"rect",intensity:2.6,color:"#e1eaff",position:[-3.5,.25,-2],target:[0,0,0],scale:[.8,4.4,1]}),(0,i.jsx)(a.O,{form:"rect",intensity:.72,color:"#ece1f4",position:[1.3,-3.2,0],target:[0,0,0],scale:[5,.92,1]}),(0,i.jsx)(a.O,{form:"rect",intensity:2.7,color:"#fdeeff",position:[2.5,1.9,-3.7],target:[0,0,0],scale:[.46,3.7,1]}),(0,i.jsx)(a.O,{form:"rect",intensity:.36,color:"#e1d8ef",position:[0,.2,5],target:[0,0,0],scale:[4.4,3,1]})]})]})}function M(e){let t=e.wake;return(0,l.useEffect)(()=>{t.current?.()},[t,e.preset,e.tilted]),(0,i.jsx)("div",{className:p().canvas,"aria-hidden":"true",children:(0,i.jsx)(c.Hl,{style:{pointerEvents:"none"},flat:!0,camera:{position:[0,0,6.3],fov:37,near:.1,far:36},dpr:[1,1.35],frameloop:e.active&&!e.reduced?"always":"demand",gl:{alpha:!1,antialias:!0,powerPreference:"default"},onCreated:({gl:e})=>{e.transmissionResolutionScale=matchMedia("(max-width: 767px), (pointer: coarse)").matches?.53:.75},children:(0,i.jsxs)(l.Suspense,{fallback:null,children:[(0,i.jsx)(b,{}),(0,i.jsx)(j,{liquidGlass:"liquid-glass"===e.model}),(0,i.jsx)(y,{...e}),(0,i.jsx)(f.F,{...e})]})})})}},4430:(e,t,o)=>{o.d(t,{F:()=>r});var i=o(2211),n=o(8355);function r({onReady:e,onFailure:t,wake:o}){let a=(0,i.D)(e=>e.gl),s=(0,i.D)(e=>e.invalidate);return(0,n.useEffect)(()=>{let i=a.domElement,n=e=>{e.preventDefault(),t()};i.addEventListener("webglcontextlost",n),o&&(o.current=s),s();let r=requestAnimationFrame(e);return()=>{cancelAnimationFrame(r),i.removeEventListener("webglcontextlost",n),o?.current===s&&(o.current=null)}},[a,s,t,e,o]),null}}}]);