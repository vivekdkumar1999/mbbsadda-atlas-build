import{I as e,Mr as t,Ra as n,Sr as r,Vr as i,Xn as a,Zi as o,_r as s,bt as c,hn as l,oa as u,oi as d,pr as f}from"./three.module-XbL0NKSY.js";var p=class extends u{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let n=new e;n.deleteAttribute(`uv`);let a=new r({side:1}),o=new r,s=new i(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let c=new f(n,a);c.position.set(-.757,13.219,.717),c.scale.set(31.713,28.305,28.591),this.add(c);let u=new l(n,o,6),d=new t;d.position.set(-10.906,2.009,1.846),d.rotation.set(0,-.195,0),d.scale.set(2.328,7.905,4.651),d.updateMatrix(),u.setMatrixAt(0,d.matrix),d.position.set(-5.607,-.754,-.758),d.rotation.set(0,.994,0),d.scale.set(1.97,1.534,3.955),d.updateMatrix(),u.setMatrixAt(1,d.matrix),d.position.set(6.167,.857,7.803),d.rotation.set(0,.561,0),d.scale.set(3.927,6.285,3.687),d.updateMatrix(),u.setMatrixAt(2,d.matrix),d.position.set(-2.017,.018,6.124),d.rotation.set(0,.333,0),d.scale.set(2.002,4.566,2.064),d.updateMatrix(),u.setMatrixAt(3,d.matrix),d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),d.updateMatrix(),u.setMatrixAt(4,d.matrix),d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),d.updateMatrix(),u.setMatrixAt(5,d.matrix),this.add(u);let p=new f(n,m(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);let h=new f(n,m(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);let g=new f(n,m(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let _=new f(n,m(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let v=new f(n,m(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,.1),this.add(v);let y=new f(n,m(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function m(e){return new s({color:0,emissive:16777215,emissiveIntensity:e})}function h(){try{let e=document.createElement(`canvas`),t=e.getContext(`webgl2`)||e.getContext(`webgl`);if(!t)return``;let n=t.getExtension(`WEBGL_debug_renderer_info`),r=String(n?t.getParameter(n.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER));return t.getExtension(`WEBGL_lose_context`)?.loseContext(),r}catch{return``}}var g=typeof navigator<`u`&&(/iPhone|iPad|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&(navigator.maxTouchPoints||0)>1);function _(){let e=new URLSearchParams(location.search),t=h(),n=window.innerWidth<760,r=e.has(`app`),i=window.devicePixelRatio||1,a=e.get(`q`);if(a===`low`||a===`med`||a===`high`)return{tier:a,gpu:t,phone:n};if(/swiftshader|llvmpipe|software|basic render|microsoft basic/i.test(t))return{tier:`low`,gpu:t,phone:n};if(g)return{tier:`med`,gpu:t,phone:n};let o=navigator.deviceMemory??4,s=navigator.hardwareConcurrency||4;if(!n)return/nvidia|geforce|rtx|gtx|radeon rx|radeon pro|apple m\d|apple gpu|arc\b|iris xe|rx \d/i.test(t)||/angle \(apple/i.test(t)?{tier:`high`,gpu:t,phone:n}:{tier:o>=8&&s>=8?`high`:`med`,gpu:t,phone:n};let c=/apple gpu|adreno \(?tm\)? ?[78]\d\d|adreno.*\b[78]\d\d\b|immortalis|mali-g[789]\d\d|xclipse/i.test(t);return r&&c&&o>=6&&i>=2?{tier:`high`,gpu:t,phone:n}:c||o>=6?{tier:`med`,gpu:t,phone:n}:{tier:`low`,gpu:t,phone:n}}function v(){let{tier:e,gpu:t,phone:n}=_(),r={tier:e,gpu:t,phone:n,exposure:1,contactShadow:e!==`low`,richMaterials:e!==`low`};return g&&!new URLSearchParams(location.search).get(`q`)?{...r,contactShadow:!1,ao:!1,aoHalfRes:!0,aoQuality:`performance`,aoRadius:.04,aoIntensity:3,msaa:0,dpr:[1,1.5],envIntensity:.6}:e===`low`?{...r,ao:!1,aoHalfRes:!0,aoQuality:`performance`,aoRadius:.04,aoIntensity:3,msaa:0,dpr:[1,1],envIntensity:.55}:e===`med`?n?{...r,ao:!1,aoHalfRes:!0,aoQuality:`low`,aoRadius:.04,aoIntensity:3,msaa:2,dpr:[1,1.5],envIntensity:.6}:{...r,ao:!1,aoHalfRes:!0,aoQuality:`performance`,aoRadius:.035,aoIntensity:3.2,msaa:2,dpr:[1,1.25],envIntensity:.6}:n?{...r,ao:!1,aoHalfRes:!0,aoQuality:`performance`,aoRadius:.035,aoIntensity:3,msaa:2,dpr:[1,1.5],envIntensity:.65}:{...r,ao:!0,aoHalfRes:!0,aoQuality:`performance`,aoRadius:.035,aoIntensity:3.2,msaa:4,dpr:[1,1.5],envIntensity:.65}}var y=typeof window>`u`?{tier:`med`,gpu:``,phone:!1,ao:!1,aoHalfRes:!0,aoQuality:`low`,aoRadius:.04,aoIntensity:3,msaa:0,dpr:[1,1],envIntensity:.6,exposure:1,contactShadow:!1,richMaterials:!0}:v();globalThis.__look=y;var b=(()=>{if(typeof window>`u`)return!1;let e=new URLSearchParams(location.search).get(`easy`);return e===`0`||e===`1`?e===`1`:window.innerWidth<760||window.matchMedia?.(`(pointer: coarse)`).matches===!0||(navigator.hardwareConcurrency||8)<=4})(),x=(typeof location<`u`?new URLSearchParams(location.search):new URLSearchParams).get(`tissue`),S=x!==`0`&&(!b||typeof location<`u`&&location.pathname.startsWith(`/bone`)),C=`/models/tex/v1/`,w=e=>e,T={myocardium:w({tile:16,n:1,r:.7,ao:.5,alb:1,sss:.16,back:.1,tint:[1,.22,.16],coat:.55,coatR:.2,fib:1}),liver:w({tile:30,n:.8,r:.6,ao:.5,alb:1,sss:.14,back:.08,tint:[.9,.2,.15],coat:.8,coatR:.12}),lung:w({tile:40,n:.5,r:.6,ao:.18,alb:.45,sss:.12,back:.06,tint:[1,.45,.4],coat:.12,coatR:.4}),kidney:w({tile:30,n:.8,r:.6,ao:.4,alb:1,sss:.14,back:.08,tint:[.9,.2,.15],coat:.8,coatR:.12}),spleen:w({tile:30,n:.9,r:.6,ao:.5,alb:1,sss:.12,back:.07,tint:[.7,.15,.3],coat:.75,coatR:.14}),intestine:w({tile:36,n:.9,r:.6,ao:.4,alb:1.1,sss:.12,back:.06,tint:[1,.4,.35],coat:.5,coatR:.18}),stomach:w({tile:40,n:.8,r:.6,ao:.4,alb:1,sss:.12,back:.06,tint:[1,.4,.35],coat:.5,coatR:.2}),stomach_inner:w({tile:60,n:1.2,r:.8,ao:.8,alb:1,sss:.15,back:.08,tint:[1,.3,.25],coat:.6,coatR:.15}),bladder:w({tile:40,n:.7,r:.6,ao:.4,alb:1,sss:.12,back:.06,tint:[1,.4,.35],coat:.6,coatR:.2}),fat:w({tile:40,n:1.1,r:.6,ao:.7,alb:1,sss:.2,back:.1,tint:[1,.75,.3],coat:.4,coatR:.25}),muscle:w({tile:40,n:.42,r:.55,ao:.55,alb:1,sss:.2,back:.08,tint:[1,.16,.12],fib:1,cav:.0016,fade:[.012,.045]}),tendon:w({tile:24,n:.5,r:.7,ao:.2,alb:.8,sss:.05,back:.02,tint:[1,.9,.8],fib:1,fade:[.012,.045]}),bone:w({tile:24,n:.55,r:.55,ao:.8,alb:1.1,sss:.06,back:.03,tint:[1,.86,.6],fib:1}),cancellous:w({tile:20,n:.9,r:.5,ao:.9,alb:1,sss:.04,back:0,tint:[1,.9,.7]}),cartilage:w({tile:40,n:.45,r:.4,ao:.25,alb:.9,sss:.4,back:.26,tint:[.62,.84,1],coat:.7,coatR:.22}),artery:w({tile:20,n:.5,r:.5,ao:.3,alb:.7,sss:.14,back:.08,tint:[1,.1,.1],coat:.9,coatR:.1,fib:1}),vein:w({tile:20,n:.45,r:.5,ao:.3,alb:.7,sss:.16,back:.12,tint:[.35,.3,1],coat:.55,coatR:.18,fib:1}),nerve:w({tile:16,n:.8,r:.5,ao:.2,alb:.8,sss:.1,back:.06,tint:[1,.9,.5],coat:.3,coatR:.3,fib:1}),ligament:w({tile:24,n:.6,r:.5,ao:.2,alb:.7,sss:.06,back:.04,tint:[.95,.97,1],fib:1}),brain:w({tile:50,n:.8,r:.6,ao:.6,alb:1,sss:.14,back:.06,tint:[1,.55,.5],coat:.3,coatR:.35})};function E(e){return/valve|orifice|hilum|bare-area|porta|papilla|sphincter/.test(e)?null:/epicardial-fat/.test(e)?`fat`:/vein|vena-cava|coronary-sinus/.test(e)?`vein`:/artery|arteries|aorta|pulmonary-trunk/.test(e)?`artery`:/bile-duct|gallbladder|renal-pelvis|ureter/.test(e)?`bladder`:/ligament/.test(e)?`ligament`:/lung/.test(e)?`lung`:/atrium|ventricle|papillary|myocard|septum/.test(e)?`myocardium`:/liver/.test(e)?`liver`:/kidney|suprarenal/.test(e)?`kidney`:/spleen/.test(e)?`spleen`:/stomach/.test(e)?`stomach`:/duoden|jejun|ileum|colon|caecum|appendix|rectum|oesophag/.test(e)?`intestine`:/bladder|prostate|ureter|uterus/.test(e)?`bladder`:/pancreas|thyroid|thymus/.test(e)?`liver`:/aort|pulmonary-trunk|vena-cava/.test(e)?`artery`:null}var D=e=>{let t=new c(new Uint8Array(e),1,1,d);return t.needsUpdate=!0,t},O={n:D([128,128,255,255]),r:D([128,255,128,255]),a:D([128,128,128,255])},k=new Map,A=null,j=null;function M(e){j=e}var N=8;function P(e){N=Math.max(1,Math.min(16,e))}var F=()=>typeof window<`u`&&(window.innerWidth<760||g),I=e=>e?.tier??(x===`lite`?`lite`:x===`hd`?`hd`:F()?`lite`:`hd`);function L(e,t){let r=`${t}/${e}`,i=k.get(r);if(i)return i;i={...O,tile:T[e].tile,ready:!1},k.set(r,i);let s=i,c=C+(t===`lite`?`lite/`:``),l=new n,u=t=>new Promise((n,r)=>l.load(`${c}${e}_${t}.webp`,n,void 0,r));return A??=fetch(C+`manifest.json`).then(e=>e.json()).then(e=>e.tissues).catch(()=>({})),Promise.all([u(`n`),u(`r`),u(`a`),A]).then(([t,n,i,c])=>{for(let e of[t,n,i])e.wrapS=e.wrapT=o,e.colorSpace=``,e.anisotropy=N,e.generateMipmaps=!0,e.minFilter=a,e.needsUpdate=!0;s.n=t,s.r=n,s.a=i,s.tile=c[e]?.tileMm??s.tile,s.ready=!0;for(let e of z.get(r)??[])e.n.value=t,e.r.value=n,e.a.value=i,e.tile.value=R(s.tile,e.scale);j?.()}).catch(()=>{}),i}var R=(e,t)=>1/(e*.001*t),z=new Map;function B(e,t,n){let r={n:{value:t.n},r:{value:t.r},a:{value:t.a},tile:{value:R(t.tile,n)},scale:n},i=z.get(e);return i||z.set(e,i=[]),i.push(r),r}var V=`vec3(0.35, 0.65, 0.7)`,H=`
vec2 tsUv(vec2 p, vec2 f) { float l = length(f); if (l < 0.2) return p; f /= l; return vec2(p.x * f.y - p.y * f.x, p.x * f.x + p.y * f.y); }
vec2 tsRotV(vec2 v, vec2 f) { float l = length(f); if (l < 0.2) return v; f /= l; return vec2(v.x * f.y + v.y * f.x, -v.x * f.x + v.y * f.y); }
vec3 tsTex(sampler2D t, vec3 p, vec3 w, vec3 f, vec3 dx, vec3 dy) {
  vec2 fx = vec2(f.z, f.y), fy = vec2(f.x, f.z), fz = vec2(f.x, f.y);
  return textureGrad(t, tsUv(p.zy, fx), tsUv(dx.zy, fx), tsUv(dy.zy, fx)).rgb * w.x
       + textureGrad(t, tsUv(p.xz, fy), tsUv(dx.xz, fy), tsUv(dy.xz, fy)).rgb * w.y
       + textureGrad(t, tsUv(p.xy, fz), tsUv(dx.xy, fz), tsUv(dy.xy, fz)).rgb * w.z;
}
// tangent-space normal -> object-space offset (xyz), triplanar
vec3 tsNrm(sampler2D t, vec3 p, vec3 w, vec3 f, vec3 dx, vec3 dy) {
  vec2 fx = vec2(f.z, f.y), fy = vec2(f.x, f.z), fz = vec2(f.x, f.y);
  vec2 nX = textureGrad(t, tsUv(p.zy, fx), tsUv(dx.zy, fx), tsUv(dy.zy, fx)).xy * 2.0 - 1.0;
  vec2 nY = textureGrad(t, tsUv(p.xz, fy), tsUv(dx.xz, fy), tsUv(dy.xz, fy)).xy * 2.0 - 1.0;
  vec2 nZ = textureGrad(t, tsUv(p.xy, fz), tsUv(dx.xy, fz), tsUv(dy.xy, fz)).xy * 2.0 - 1.0;
  vec2 dX = tsRotV(nX, fx), dY = tsRotV(nY, fy), dZ = tsRotV(nZ, fz);
  return vec3(0.0, dX.y, dX.x) * w.x + vec3(dY.x, 0.0, dY.y) * w.y + vec3(dZ.x, dZ.y, 0.0) * w.z;
}`;function U(e,t,n={}){if(!S||e.userData.tissue)return e;let r=T[t];if(!r)return e;e.userData.tissue=t;let i=I(n),a=L(t,i),o=`${i}/${t}`,s=n.tendon?L(`tendon`,i):null,c=`${i}/tendon`,l=T.tendon,u=n.scale??1,d=!!n.coords&&!!r.fib,f=!d&&!!n.axis&&!!r.fib,p=d||!f&&!!n.fibre&&!!r.fib,m=n.axis?.clone().normalize(),h=r.n*(n.normal??1),g=!!s,_=i===`lite`,v=e;r.coat!==void 0&&v.isMeshPhysicalMaterial&&(v.clearcoat=Math.max(v.clearcoat,r.coat),v.clearcoatRoughness=Math.min(v.clearcoatRoughness||r.coatR||.3,r.coatR??.3));let y=e=>e.toFixed(4),b=r.fade?`1.0 - smoothstep(${y(r.fade[0])}, ${y(r.fade[1])}, tsFoot)`:`1.0`,x=e.onBeforeCompile;e.onBeforeCompile=(i,v)=>{x?.call(e,i,v);let y=B(o,a,u);if(f&&(i.uniforms.tsAxis={value:m}),i.uniforms.tsN=y.n,i.uniforms.tsR=y.r,i.uniforms.tsA=y.a,i.uniforms.tsTile=y.tile,s){let e=B(c,s,u);i.uniforms.tsTN=e.n,i.uniforms.tsTR=e.r,i.uniforms.tsTA=e.a,i.uniforms.tsTileT=e.tile}i.vertexShader=i.vertexShader.replace(`void main() {`,`varying vec3 vTsP;
varying vec3 vTsN;
varying vec3 vTsX; varying vec3 vTsY; varying vec3 vTsZ;
${g?(i.vertexShader.includes(`attribute float aTend;`)?``:`attribute float aTend;
`)+`varying float vTsT;`:``}
${p?(i.vertexShader.includes(`attribute vec3 aFib;`)?``:`attribute vec3 aFib;
`)+`varying vec3 vTsF;`:``}
${d?`attribute vec3 aFC; attribute vec3 aFW; varying vec3 vTsC; varying vec3 vTsB;`:``}
void main() {`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
  vTsP = position; vTsN = normal;
  vTsX = normalMatrix * vec3(1.0, 0.0, 0.0); vTsY = normalMatrix * vec3(0.0, 1.0, 0.0); vTsZ = normalMatrix * vec3(0.0, 0.0, 1.0);
  ${g?`vTsT = aTend;`:``}
  ${p?`vTsF = aFib;`:``}
  ${d?`vTsC = aFC; vTsB = aFW;`:``}`),i.fragmentShader=i.fragmentShader.replace(`void main() {`,`${f?`uniform vec3 tsAxis;`:``}
uniform sampler2D tsN; uniform sampler2D tsR; uniform sampler2D tsA; uniform float tsTile;
${g?`uniform sampler2D tsTN; uniform sampler2D tsTR; uniform sampler2D tsTA; uniform float tsTileT; varying float vTsT;`:``}
varying vec3 vTsP; varying vec3 vTsN; varying vec3 vTsX; varying vec3 vTsY; varying vec3 vTsZ;
${p?`varying vec3 vTsF;`:``}
${d?`varying vec3 vTsC; varying vec3 vTsB;`:``}
${H}
void main() {`).replace(`#include <color_fragment>`,`#include <color_fragment>
  ${d?`vec3 tsFf = normalize(vTsF + 1e-6), tsFw = normalize(vTsB - tsFf * dot(vTsB, tsFf) + 1e-6), tsFs = cross(tsFf, tsFw); vec3 tsNn = normalize(vTsN); tsNn = vec3(dot(tsNn, tsFs), dot(tsNn, tsFf) * 0.6, dot(tsNn, tsFw));`:`vec3 tsNn = normalize(vTsN);`}
  vec3 tsW = pow(abs(tsNn), vec3(${(n.sharp??4).toFixed(1)}));
  tsW /= (tsW.x + tsW.y + tsW.z);
  vec3 tsO = ${d?`vTsC`:`vTsP`};
  vec3 tsP = tsO * tsTile;
  vec3 tsF = ${d?`vec3(0.0, 1.0, 0.0)`:p?`normalize(vTsF + 1e-6)`:f?`tsAxis`:`vec3(0.0, 1.0, 0.0)`};
  vec3 tsDx = dFdx(tsP), tsDy = dFdy(tsP);
  // tile footprint of one pixel: far away the fibre detail fades out instead of shimmering
  float tsFoot = max(length(tsDx), length(tsDy));
  float tsFade = ${b};
  vec3 tsAlb = tsTex(tsA, tsP, tsW, tsF, tsDx, tsDy);
  vec3 tsRo = tsTex(tsR, tsP, tsW, tsF, tsDx, tsDy);
  diffuseColor.rgb *= max(vec3(0.0), vec3(1.0) + (tsAlb - 0.5) * 2.0 * ${r.alb.toFixed(3)} * mix(0.5, 1.0, tsFade));
  diffuseColor.rgb *= mix(1.0, tsRo.g, ${r.ao.toFixed(3)} * tsFade);
  ${t===`muscle`?`diffuseColor.rgb *= vec3(0.87, 0.70, 0.68); // fresh muscle: a deep, slightly brown red`:``}
  float tsTw = 0.0;
  vec3 tsPT = vec3(0.0), tsDxT = vec3(0.0), tsDyT = vec3(0.0), tsTRo = vec3(0.5, 1.0, 0.5);
  ${g?`tsTw = smoothstep(0.15, 0.85, vTsT);
  tsPT = tsO * tsTileT; tsDxT = dFdx(tsPT); tsDyT = dFdy(tsPT);
  if (tsTw > 0.004) {
    // tendon / aponeurosis: pearly cream-white with its own silky fibre texture (replaces the muscle albedo, keeps the AO)
    vec3 tA = tsTex(tsTA, tsPT, tsW, tsF, tsDxT, tsDyT);
    ${_?``:`tsTRo = tsTex(tsTR, tsPT, tsW, tsF, tsDxT, tsDyT);`}
    vec3 tC = vec3(0.79, 0.73, 0.62) * max(vec3(0.0), vec3(1.0) + (tA - 0.5) * 2.0 * ${l.alb.toFixed(3)});
    diffuseColor.rgb = mix(diffuseColor.rgb, tC, tsTw);
  }`:``}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
  roughnessFactor = clamp(roughnessFactor * (1.0 + (tsRo.r - 0.5) * 2.0 * ${r.r.toFixed(3)}), 0.04, 1.0);
  ${g?`roughnessFactor = mix(roughnessFactor, clamp(0.4 * (1.0 + (tsTRo.r - 0.5) * 2.0 * ${l.r.toFixed(3)}), 0.1, 1.0), tsTw);`:``}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
  {
    vec3 dObj = tsNrm(tsN, tsP, tsW, tsF, tsDx, tsDy) * ${h.toFixed(3)} * tsFade;
    ${g?`if (tsTw > 0.004) {
      ${_?``:`vec3 dT = tsNrm(tsTN, tsPT, tsW, tsF, tsDxT, tsDyT) * ${(l.n*(n.normal??1)).toFixed(3)} * tsFade;
      dObj = mix(dObj, dT, tsTw);`}
    }`:``}
    ${d?`dObj = tsFs * dObj.x + tsFf * dObj.y + tsFw * dObj.z;`:``}
    vec3 dView = vTsX * dObj.x + vTsY * dObj.y + vTsZ * dObj.z;
    dView -= normal * dot(dView, normal);
    normal = normalize(normal + dView * faceDirection);
  }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
  {
    ${r.cav?`// crevices (between bellies, under the edge of a neighbour) turn a deeper, browner red; the curvature is read from the unperturbed normal
    vec3 tsDnx = dFdx(nonPerturbedNormal), tsDny = dFdy(nonPerturbedNormal);
    vec3 tsPdx = dFdx(-vViewPosition), tsPdy = dFdy(-vViewPosition);
    float tsCurv = dot(tsDnx, tsPdx) / max(dot(tsPdx, tsPdx), 1e-12) + dot(tsDny, tsPdy) / max(dot(tsPdy, tsPdy), 1e-12);
    float tsCav = clamp(-tsCurv * ${r.cav.toFixed(5)}, 0.0, 0.45) * (1.0 - tsTw * 0.8);
    diffuseColor.rgb *= mix(vec3(1.0), vec3(0.62, 0.38, 0.36), tsCav / 0.45);`:``}
    // soft subsurface look: the terminator wraps round the form, and a deeper red glows at grazing angles
    vec3 tsL = normalize(${V});
    float tsNL = dot(normal, tsL);
    float tsWrap = clamp((tsNL + 0.55) / 1.55, 0.0, 1.0) - clamp(tsNL, 0.0, 1.0);
    vec3 tsDeep = vec3(${r.tint.map(e=>e.toFixed(2)).join(`, `)});
    float tsSss = 1.0 - tsTw * 0.85;
    totalEmissiveRadiance += diffuseColor.rgb * tsDeep * max(tsWrap, 0.0) * ${r.sss.toFixed(3)} * 2.0 * tsSss;
    float tsFr = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 2.5);
    totalEmissiveRadiance += diffuseColor.rgb * tsDeep * tsFr * (0.35 + 0.65 * clamp(tsNL + 0.4, 0.0, 1.0)) * ${r.back.toFixed(3)} * tsSss;
  }`)};let C=e.customProgramCacheKey?.()??``;return e.customProgramCacheKey=()=>`${C}|ts${t}${d?`c`:p?`f`:f?`x`:``}${g?`t`:``}${_?`l`:``}${h.toFixed(2)}${n.sharp??4}`,e}export{M as a,p as c,P as i,U as n,b as o,E as r,y as s,S as t};