(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,465361,359372,375583,958156,e=>{"use strict";e.i(99354);var t=e.i(303018),a=e.i(786021),s=e.i(195387);e.i(186104);var r=e.i(738745),n=e.i(175273),l=e.i(98792),o=e.i(837560),i=e.i(66589),h=e.i(624056),u=e.i(760864),f=e.i(10012);let c=(e,t,a)=>(0,f.k)((0,f.C)(e,t,a));e.s(["B",0,(e,[t,a,s,r])=>c(e,t,a)*(1-c(e,s,r)),"y",0,c],359372);let d=50*Math.PI/180;function p(e,t){let a=t.u-e.u,s=t.v-e.v,r=Math.hypot(a,s);return!(r>.48)&&Math.cos(e.yaw)*a+Math.sin(e.yaw)*s>=r*Math.cos(d)}e.s(["d",0,.48,"Z",0,(e,{at:t,facing:a})=>(e.u-t.u)*a.u+(e.v-t.v)*a.v>0&&p(e,t),"H",0,p],375583);let m=Math.PI/2,w=e=>{let{n:t,x:a,y:s,isEast:r,toward:n}=e;return{n:t,x:a,y:s,isEast:r,toward:n,angle:function({openFor:e,shutAt:t}){let a=e=>m*c(e,0,.9);return null===t?a(e):a(t)*(1-c(e-t,0,.9))}(e)}};function v({x:e,y:t},a,s,r){let[n,l]=a.isEast?[1+r,s]:[s,1+r];return{u:n+Number(a.x-e),v:l+Number(a.y-t)}}let E=(e,a)=>v(e,a,t.z.middle,0);function g(e,t){let{u:a,v:s}=E(e,t);return Math.hypot(a-e.u,s-e.v)}let b=({angle:e,...t})=>({...t,openFor:.9*(0,f.e)(e/m),shutAt:null}),M=(e,{n:t,x:a,y:s})=>e.n===t&&e.x===a&&e.y===s;e.s(["M",0,m,"F",0,e=>e?.shutAt===null?w(e):null,"H",0,function(e,t,a,s){if(null===a||void 0===s)return null;let r=(0,o.S)(a),n=[a,r].find(a=>M(t,(0,i.V)(a))&&M(e,(0,i.V)((0,o.S)(a)))),l=void 0===n?null:s(n);if(void 0===n||null===l)return null;let{n:h,x:u,y:f,isEast:c}=l;return{pose:(0,i.x)(t,n,l),door:{...a,n:h,x:u,y:f,isEast:c}}},"e",0,function(e,t,a){if(null===a||0===a.angle||a.n!==e.n||g(e,a)>.2)return t;let s=b(a);return t?.shutAt===null&&(0,l.Q)(t,a)&&t.openFor>=s.openFor?t:s},"q",0,function(e,t,a,s){let r=null===e?null:function(e,t,a){if(t.n!==e.n)return null;let s=e.openFor+a;if(null!==e.shutAt)return s-e.shutAt>=.9?null:{...e,openFor:s};let r=g(t,e)>.48;return{...e,openFor:s,shutAt:r?s:null}}(e,t,s),n=null!==r&&null===r.shutAt;return null===a||n&&(0,l.Q)(r,a)?r:a},"f",0,(e,t)=>(0,r.X)(e).filter(a=>p(e,E(e,a))&&t(a)).map(e=>({...e,openFor:0,shutAt:null})),"B",0,E,"I",0,(e,{pose:t,door:a})=>null!==a&&t.n!==e.n,"t",0,M,"$",0,v,"A",0,(e,t)=>null!==t&&t.angle>0&&(0,l.Q)(e,t)?b(t):e,"u",0,function(e,t){return e?.shutAt!==null||void 0===t||t(e)?e:{...e,shutAt:e.openFor}},"n",0,e=>null===e?null:w(e)],958156);let S=e=>s.u*e,A=[[0,1]],y=[[0,.5]],x=[[.5,1]],_=[],R=[[0,a._],[1-a._,1]],O=[[0,t.z.from],[t.z.to,1]],W=(e,t,[a,s])=>e.cutsOf(t).map(({corner:e})=>{let[t,r]=(0,h.d)(e);return{a:{u:t.u+a,v:t.v+s},b:{u:r.u+a,v:r.v+s}}});function H({a:e,b:t},a){let s=t.u-e.u,r=t.v-e.v,n=Math.min(1,Math.max(0,((a.u-e.u)*s+(a.v-e.v)*r)/(s*s+r*r)));return{u:e.u+n*s,v:e.v+n*r}}function $(e){if(e>=1)return[e-1,1n];if(e>=0)return[e,0n];let t=e+1;return t<1?[t,-1n]:[0,0n]}e.s(["Z",0,.1,"o",0,H,"H",0,S,"a",0,function(e,t,a,s,f){let c=S(e.scale),d=Math.max(1,Math.ceil(Math.hypot(t,a)/(c/2))),{x:p,y:w,u:E,v:g}=e,b=e=>{let{rails:t,ledges:a}=(0,n.k)(s,e);return{ledges:a,solid:[...function(e,t){let{n:a,x:s,y:n}=e,{slants:f=h.b}=t,c=t.ajar??null,d=(e,a)=>a?t.isArch?.(e)===!0?R:_:(0,l.Q)(e,r.L.wall)||null!==c&&(0,l.Q)(e,c)?O:f.stands(e,0)?f.stands(e,1)?A:y:f.stands(e,1)?x:_,p=[...null===c||c.angle<m&&M(e,(0,i.V)(c))?[]:[function(e,t){let{hinge:a,edge:s}=(0,o.t)(t);return{a:v(e,t,a,0),b:v(e,t,...s)}}(e,c)],...W(f,e,[0,0]),...u.A.flatMap(t=>W(f,(0,u.n)(e,t),t))];for(let e of[-1,0,1]){let r=BigInt(e);for(let l of[0,1]){let o=BigInt(l-1),i={n:a,x:s+o,y:n+r,isEast:!0},h=t.isOpenEast(a,i.x,i.y);for(let[t,a]of d(i,h))p.push({a:{u:l,v:e+t},b:{u:l,v:e+a}});let u={n:a,x:s+r,y:n+o,isEast:!1},f=t.isOpenSouth(a,u.x,u.y);for(let[t,a]of d(u,f))p.push({a:{u:e+t,v:l},b:{u:e+a,v:l}})}}return p}(e,s),...t]}},{solid:L,ledges:T}=b(e);for(let r=0;r<d;r+=1){let r={u:E+t/d,v:g+a/d},l=[{segments:L,clearance:c}];if(T.length>0){let t=c*Math.min(1,-(f??(0,n.A)(s,{...e,x:p,y:w,u:E,v:g}))/.1);t>0&&l.push({segments:T,clearance:t})}({u:E,v:g}=function(e,t){let a=t.flatMap(({segments:e,clearance:t})=>e.map(e=>({segment:e,clearance:t}))),{u:s,v:r}=e;for(let e=0;e<4;e+=1){let e=!1;for(let{segment:t,clearance:n}of a){let a=H(t,{u:s,v:r}),l=Math.hypot(s-a.u,r-a.v);if(l<n&&l>0){let t=n/l;s=a.u+(s-a.u)*t,r=a.v+(r-a.v)*t,e=!0}}if(!e)break}return{u:s,v:r}}(r,l));let[o,i]=$(E),[h,u]=$(g);E=o,g=h,(0n!==i||0n!==u)&&(p+=i,w+=u,{solid:L,ledges:T}=b({...e,x:p,y:w}))}return{...e,x:p,y:w,u:E,v:g}}],465361)},796515,e=>{"use strict";let t=e=>Math.atan2(Math.sin(e),Math.cos(e)),a=2*Math.PI,s=(e,a,s)=>e+s*t(a-e);e.s(["F",0,(e,t)=>s(e,t,1),"M",0,e=>(e%a+a)%a,"D",0,t,"h",0,s])},530434,942815,e=>{"use strict";let t=(0,e.i(555249).K)("gpu/shared/shader/hash",`
fn mix32(x: u32) -> u32 {
  var h = x;
  h ^= h >> 16u;
  h *= 0x7feb352du;
  h ^= h >> 15u;
  h *= 0x846ca68bu;
  h ^= h >> 16u;
  return h;
}

/// \`a\` and \`b\` hashed into one word.
fn hashOf(a: u32, b: u32) -> u32 {
  return mix32(a ^ mix32(b + 0x9e3779b9u));
}

/// A word as a number in [0, 1).
fn unitOf(h: u32) -> f32 {
  return f32(h >> 8u) / 16777216.0;
}

/// The word of lattice cell \`cell\` under \`salt\`.
fn cellHash(cell: vec2i, salt: u32) -> u32 {
  return hashOf(hashOf(bitcast<u32>(cell.x), bitcast<u32>(cell.y)), salt);
}

/// The word of lattice point \`point\` under \`salt\` in one round of the
/// mixer: for a lattice read many times a pixel, where \`cellHash\`'s four
/// rounds a point are the whole cost.
fn pointHash(point: vec3i, salt: u32) -> u32 {
  let spread =
    bitcast<vec3u>(point) * vec3u(0x9e3779b1u, 0x85ebca77u, 0xc2b2ae3du);
  return mix32(spread.x + spread.y + spread.z + salt);
}

/// Smooth noise in [0, 1), one lattice cell per unit of \`p\`.
fn valueNoise(p: vec2f, salt: u32) -> f32 {
  return valueNoiseIn(vec2i(floor(p)), fract(p), salt);
}

/// \`valueNoise\` at the point \`f\` across lattice cell \`cell\`, for a caller
/// that counts whole cells in integers where a float would lose the fraction.
fn valueNoiseIn(cell: vec2i, f: vec2f, salt: u32) -> f32 {
  let u = f * f * (3.0 - 2.0 * f);
  let a = unitOf(cellHash(cell, salt));
  let b = unitOf(cellHash(cell + vec2i(1, 0), salt));
  let c = unitOf(cellHash(cell + vec2i(0, 1), salt));
  let d = unitOf(cellHash(cell + vec2i(1, 1), salt));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

/// \`octaves\` of valueNoise, each twice as fine and half as strong, in [0, 1).
fn fbm(p: vec2f, salt: u32, octaves: i32) -> f32 {
  var sum = 0.0;
  var weight = 0.5;
  var at = p;
  for (var octave = 0; octave < octaves; octave++) {
    sum += weight * valueNoise(at, salt + u32(octave));
    at *= 2.0;
    weight *= 0.5;
  }
  return sum / (1.0 - 2.0 * weight);
}

/// The point lattice cell \`cell\` holds, \`word\` being its \`cellHash\`.
fn cellPoint(cell: vec2i, word: u32) -> vec2f {
  return vec2f(cell) + vec2f(unitOf(word), unitOf(mix32(word)));
}

/// Cells of a unit lattice, one point in each: x is the distance to the
/// nearest point, y that point's own random number in [0, 1).
fn worley(p: vec2f, salt: u32) -> vec2f {
  let cell = vec2i(floor(p));
  var nearest = vec2f(8.0, 0.0);
  for (var dy = -1; dy <= 1; dy++) {
    for (var dx = -1; dx <= 1; dx++) {
      let other = cell + vec2i(dx, dy);
      let word = cellHash(other, salt);
      let distance = length(cellPoint(other, word) - p);
      if (distance < nearest.x) {
        nearest = vec2f(distance, unitOf(mix32(word ^ 0xa5a5a5a5u)));
      }
    }
  }
  return nearest;
}

/// How far \`p\` stands from the nearest wall between \`worley\`'s cells: 0 on
/// the web of walls, rising into each cell.
fn cellWalls(p: vec2f, salt: u32) -> f32 {
  let cell = vec2i(floor(p));
  var first = 8.0;
  var second = 8.0;
  for (var dy = -1; dy <= 1; dy++) {
    for (var dx = -1; dx <= 1; dx++) {
      let other = cell + vec2i(dx, dy);
      let distance = length(cellPoint(other, cellHash(other, salt)) - p);
      if (distance < first) {
        second = first;
        first = distance;
      } else if (distance < second) {
        second = distance;
      }
    }
  }
  return second - first;
}
`);e.s(["f",0,t],942815),e.s([],530434)},211076,555249,997953,e=>{"use strict";let t=(e,t,...a)=>({id:e,listing:t,needs:a}),a=e=>Number.isInteger(e)?e.toFixed(1):String(e);e.s(["a",0,function(e){let t=new Map,a=e=>{let s=t.get(e.id);if(void 0!==s){if(s!==e)throw Error(`Two WGSL pieces are both named ${e.id}`);return}for(let t of e.needs)a(t);t.set(e.id,e)};for(let t of e)a(t);return[...t.values()].map(({listing:e})=>e.trim()).join("\n\n")},"W",0,a,"E",0,e=>`vec${String(e.length)}f(${e.map(e=>a(e)).join(", ")})`,"K",0,t],555249);let s=t("gpu/shared/view/sight-line",`
/// The way from \`eye\` through \`uv\` on the screen, unit length; \`inverse\` takes
/// clip space back to the frame the mesh is in.
fn sightThrough(inverse: mat4x4f, eye: vec3f, uv: vec2f) -> vec3f {
  let along = inverse * vec4f(uv.x * 2.0 - 1.0, 1.0 - uv.y * 2.0, 0.5, 1.0);
  return normalize(along.xyz / along.w - eye);
}
`);e.s(["f",0,s],997953),e.s([],211076)},838275,e=>{"use strict";e.s(["t",0,(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],"Y",0,(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],"g",0,(e,t,a=1)=>[e[0]+t[0]*a,e[1]+t[1]*a,e[2]+t[2]*a],"F",0,(e,t)=>[e[0]*t,e[1]*t,e[2]*t],"Z",0,([e,t,a])=>{let s=Math.hypot(e,t,a);return[e/s,t/s,a/s]}])},82566,e=>{"use strict";var t=e.i(838275);e.s(["f",()=>t.t])},69589,e=>{"use strict";var t=e.i(838275);e.s(["f",()=>t.Y])},219810,e=>{"use strict";var t=e.i(838275);e.s(["f",()=>t.F])},908138,e=>{"use strict";var t=e.i(838275);e.s(["f",()=>t.Z])},958383,e=>{"use strict";e.s(["f",0,function(e){let t=e>>>0;return()=>{let e=t=t+0x6d2b79f5>>>0;return e=Math.imul(e^e>>>15,1|e),(((e^=e+Math.imul(e^e>>>7,61|e))^e>>>14)>>>0)/0x100000000}}])},632756,e=>{"use strict";var t=e.i(10012);let a={ground:6360,top:6460,rayleigh:{scatter:[.005802,.013558,.0331],height:8},mie:{scatter:[.04,.043,.047],absorb:[.004,.004,.0045],height:1.2,g:.8},ozone:{absorb:[65e-5,.001881,85e-6],centre:25,half:15},albedo:[.04,.05,.065]},s={width:128,height:64},r={width:8,height:24},n=a.ground,l=a.top,o=Math.sqrt(l*l-n*n),i=e=>[e(0),e(1),e(2)],h=e=>({rayleigh:Math.exp(-e/a.rayleigh.height),mie:Math.exp(-e/a.mie.height),ozone:Math.max(0,1-Math.abs(e-a.ozone.centre)/a.ozone.half)}),u=e=>{let t=h(e);return{rayleigh:i(e=>a.rayleigh.scatter[e]*t.rayleigh),mie:i(e=>a.mie.scatter[e]*t.mie)}},f=e=>{let t=h(e);return i(e=>a.rayleigh.scatter[e]*t.rayleigh+(a.mie.scatter[e]+a.mie.absorb[e])*t.mie+a.ozone.absorb[e]*t.ozone)},c=(e,t)=>-e*t+Math.sqrt(Math.max(0,e*e*(t*t-1)+l*l)),d=(e,t)=>{let a=e*e*(t*t-1)+n*n;return t<0&&a>=0?-e*t-Math.sqrt(a):null},p=(e,t)=>{let a=c(e,t)/40,s=[0,0,0];for(let r=0;r<40;r++){let l=(r+.5)*a,o=f(Math.max(0,Math.sqrt(l*l+2*e*t*l+e*e)-n));for(let e of[0,1,2])s[e]=(s[e]??0)+o[e]*a}return i(e=>s[e]??0)},m=({width:e,height:t},a)=>{let s=new Float32Array(e*t*4);for(let r=0;r<t;r++)for(let n=0;n<e;n++){let l=a(n/(e-1),r/(t-1));s.set([...l,1],(r*e+n)*4)}return{width:e,height:t,data:s}},w=(e,a,s)=>{let r=(0,t.Z)(a)*(e.width-1),n=(0,t.Z)(s)*(e.height-1),l=Math.min(Math.floor(r),e.width-2),o=Math.min(Math.floor(n),e.height-2),h=r-l,u=n-o,f=(t,a,s)=>e.data[((o+a)*e.width+l+t)*4+s]??0;return i(e=>(f(0,0,e)*(1-h)+f(1,0,e)*h)*(1-u)+(f(0,1,e)*(1-h)+f(1,1,e)*h)*u)},v=e=>{let t=null;return()=>(t??={value:e()}).value},E=v(()=>m(s,(e,t)=>{let a,s,r,h,{r:u,mu:f}=(h=(r=l-(s=Math.hypot(a=t*o,n)))+e*(a+o-r),{r:s,mu:Math.min(1,Math.max(-1,0===h?1:(o*o-a*a-h*h)/(2*s*h)))}),c=p(u,f);return i(e=>Math.exp(-c[e]))})),g=(e,t)=>{let a,s;return null!==d(e,t)?[0,0,0]:w(E(),...(a=Math.sqrt(Math.max(0,e*e-n*n)),s=l-e,[(c(e,t)-s)/(a+o-s),a/o]))},b=v(()=>{let e=p(n,1),t=i(t=>Math.exp(-e[t])),a=Math.max(...t);return i(e=>a/t[e])}),M=(e,t,a)=>Math.sqrt(Math.max(0,a*a+2*e*t*a+e*e)),S=1/(4*Math.PI),A=({r:e,mu:t,sun:a,between:s},r,l,o)=>{let h=[0,0,0],u=[1,1,1],c=0;for(let d=0;d<l;d++){let p=r*((d+1)/l)**2,m=p-c,w=c+.5*m;c=p;let v=M(e,t,w),E=f(Math.max(0,v-n)),g=i(e=>Math.exp(-E[e]*m)),b=i(e=>(u[e]??0)*(1-g[e])/Math.max(E[e],1e-9)),S=o(v,(e*a+w*s)/v,b);for(let e of[0,1,2])h[e]=(h[e]??0)+b[e]*S[e],u[e]=(u[e]??0)*g[e]}return{light:i(e=>h[e]??0),through:i(e=>u[e]??0)}},y=(e,t)=>{let a=d(e,t);return null===a?{reach:c(e,t),lands:!1}:{reach:a,lands:!0}},x=e=>{let t=g(n,e);return i(s=>a.albedo[s]*t[s]*Math.max(0,e)/Math.PI)},_=v(()=>m(r,(e,t)=>((e,t)=>{let a=[0,0,0],s=[0,0,0];for(let r=0;r<6;r++)for(let l=0;l<6;l++){let o=1-2*(r+.5)/6,h=o*t+Math.sqrt(Math.max(0,(1-o*o)*(1-t*t)))*Math.cos(Math.PI*(l+.5)/6),{reach:f,lands:c}=y(e,o),d=[0,0,0],p=A({r:e,mu:o,sun:t,between:h},f,16,(e,t,a)=>{let s=u(e-n),r=g(e,t);for(let e of[0,1,2])d[e]=(d[e]??0)+a[e]*(s.rayleigh[e]+s.mie[e]);return i(e=>(s.rayleigh[e]+s.mie[e])*r[e]*S)}),m=c?x((e*t+f*h)/n):[0,0,0];for(let e of[0,1,2])a[e]=(a[e]??0)+(p.light[e]+p.through[e]*m[e])/36,s[e]=(s[e]??0)+(d[e]??0)/36}return i(e=>(a[e]??0)/(1-Math.min(.95,s[e]??0)))})(n+.01+t*t*(l-n-.02),-.2+.7*e)));e.s(["C",0,a,"$",0,b,"G",0,f,"B",0,x,"U",0,A,"t",0,i,"A",0,y,"W",0,w,"X",0,_,"D",0,(e,a)=>[(a- -.2)/.7,Math.sqrt((0,t.Z)((e-n)/(l-n)))],"V",0,u,"i",0,g])},839100,744630,e=>{"use strict";var t=e.i(555249);e.i(211076);var a=e.i(838275),s=e.i(632756);let r=s.C.ground+.002,n=(e,t)=>{let n=(0,a.Y)(e,t),{reach:l,lands:o}=(0,s.A)(r,e[1]),i={r:r,mu:e[1],sun:t[1],between:n},h=[0,0,0],u=[0,0,0],{light:f,through:c}=(0,s.U)(i,l,32,(e,t,a)=>{let r=(0,s.V)(e-s.C.ground),n=(0,s.i)(e,t),l=(0,s.W)((0,s.X)(),...(0,s.D)(e,t));for(let e of[0,1,2])h[e]=(h[e]??0)+a[e]*r.rayleigh[e]*n[e],u[e]=(u[e]??0)+a[e]*r.mie[e]*n[e];return(0,s.t)(e=>(r.rayleigh[e]+r.mie[e])*l[e])}),d=o?(0,s.B)((r*t[1]+l*n)/s.C.ground):[0,0,0];return{rayleigh:(0,s.t)(e=>h[e]??0),mie:(0,s.t)(e=>u[e]??0),many:(0,s.t)(e=>f[e]+c[e]*d[e])}},l=(e,t)=>{var r,l;let o,i,h,u;return r=n(e,t),i=3/(16*Math.PI)*(1+(o=l=(0,a.Y)(e,t))*o),u=3/(8*Math.PI)*((1-(h=s.C.mie.g)*h)*(1+l*l))/((2+h*h)*(1+h*h-2*h*l)**1.5),(0,s.t)(e=>r.rayleigh[e]*i+r.mie[e]*u+r.many[e])},o=(e,t)=>{let a=Math.hypot(e[0],e[2]),r=[0,0,0];for(let s=0;s<8;s++){let n=Math.sqrt((s+.5)/8),o=Math.sqrt(1-n*n);for(let s=0;s<8;s++){let i=Math.PI*(s+.5)/8,h=l([o*Math.cos(i),t*n,o*Math.sin(i)],[a,e[1],0]);for(let e of[0,1,2])r[e]=(r[e]??0)+h[e]}}return(0,s.t)(e=>(r[e]??0)*Math.PI/64)},i=4*Math.PI/180,h=Math.PI/4,u=e=>{let t=(0,s.i)(r,e[1]),a=8/Math.max(...t),n=e=>(0,s.t)(t=>e[t]*a);return{white:a,sun:n(t),sky:n(o(e,1)),ground:n(o(e,-1)),horizon:n((e=>{let t=Math.hypot(e[0],e[2]),a=[0,0,0];for(let s=0;s<8;s++){let r=h+(Math.PI-h)*(s+.5)/8,n=l([Math.cos(i)*Math.cos(r),Math.sin(i),Math.cos(i)*Math.sin(r)],[t,e[1],0]);for(let e of[0,1,2])a[e]=(a[e]??0)+n[e]}return(0,s.t)(e=>(a[e]??0)*Math.PI/8)})(e))}};e.s(["w",0,r,"Q",0,l,"R",0,u,"B",0,n],744630);let f=Math.PI/180,c=9*f,d=-31*f,p=[Math.cos(c)*Math.cos(d),Math.sin(c),Math.cos(c)*Math.sin(d)],m=u(p),w=m.white,v=m.sun,E=m.sky,g=m.ground,b=m.horizon,M=(0,t.K)("outside/sun",`
const SUN_DIR = ${(0,t.E)(p)};
const SUN_LIGHT = ${(0,t.E)(v)};
const SKY_FILL = ${(0,t.E)(E)};
const GROUND_FILL = ${(0,t.E)(g)};
const HORIZON_FILL = ${(0,t.E)(b)};
`);e.s(["c",0,M,"K",0,p,"d",0,v,"N",0,w],839100)},571893,e=>{"use strict";e.i(530434);var t=e.i(555249);let a=[{name:"viewProjection",type:"mat4x4f",floats:16,doc:"World to clip."},{name:"inverse",type:"mat4x4f",floats:16,doc:"Clip to world."},{name:"eye",type:"vec4f",floats:4,doc:"The eye in the world; w is 1."},{name:"sun",type:"vec4f",floats:4,doc:"Towards the sun; w is 0."},{name:"clock",type:"vec4f",floats:4,doc:"Seconds into the hour, which hour, the screen's width and height."}],s=a.reduce((e,{floats:t})=>e+t,0),r=(0,t.K)("outside/frame",`
struct OutdoorFrame {
${a.map(({name:e,type:t,doc:a})=>`  /// ${a}
  ${e}: ${t},`).join("\n")}
};

@group(0) @binding(0) var<uniform> frame: OutdoorFrame;
`);e.s(["u",0,r,"c",0,s,"C",0,function({viewProjection:e,inverse:t,eye:r,sun:n,seconds:l,hour:o,width:i,height:h}){let u={viewProjection:e,inverse:t,eye:[...r,1],sun:[...n,0],clock:[l,o,i,h]},f=new Float32Array(s),c=0;for(let{name:e,floats:t}of a)f.set(u[e],c),c+=t;return f}])},650727,570029,e=>{"use strict";e.i(317683),e.i(675131),e.i(702239);var t=e.i(748618),a=e.i(257349),s=e.i(555249),r=e.i(687944),n=e.i(969716);e.i(530434);let l=(0,s.K)("outside/shore-wetness-numbers",`
const WAVES_BACK = ${(0,s.W)(6)};
const NEVER_WET = ${(0,s.W)(1e3)};
const DRY_SECONDS = ${(0,s.W)(28)};
const FILM_FROM = ${(0,s.W)(.4)};
const FILM_TO = ${(0,s.W)(5)};
`),o=(0,s.K)("nature/shared/shore/wetness",`
/// Seconds since a swash sheet last lay on sand \`bed\` metres over the still
/// sea, at a point whose own time is \`tau\` and whose shore keeps \`shelter\` of
/// a wave: 0 while one lies there, \`NEVER_WET\` where none of the last waves
/// reached.
fn drySince(tau: f32, bed: f32, shelter: f32) -> f32 {
  if (bed <= 0.0) {
    return 0.0;
  }
  let n = floor(turnsAt(tau));
  var dry = NEVER_WET;
  for (var back = 0.0; back < WAVES_BACK; back += 1.0) {
    let landed = crestOf(n - back);
    let since = tau - landed;
    let reach = swashReach(landed, shelter);
    // The sheet's tip passes the point going up and again coming down.
    let span = 2.0 * SEA_GRAVITY * (reach - bed);
    if (span > 0.0) {
      let launch = sqrt(2.0 * SEA_GRAVITY * reach);
      let comes = (launch - sqrt(span)) / (SEA_GRAVITY * BEACH_SLOPE);
      let leaves = (launch + sqrt(span)) / (SEA_GRAVITY * BEACH_SLOPE);
      if (since >= comes) {
        dry = min(dry, max(since - leaves, 0.0));
      }
    }
  }
  return dry;
}

/// How damp sand is \`dry\` seconds after the water left it, 1 soaked.
fn dampAfter(dry: f32) -> f32 {
  return exp(-dry / DRY_SECONDS);
}

/// How much of a film of water still stands on it, 1 a mirror.
fn filmAfter(dry: f32) -> f32 {
  return 1.0 - smoothstep(FILM_FROM, FILM_TO, dry);
}
`,l,n.f,r.f,t.f,a.U);e.s(["f",0,o],570029),e.s([],650727)},317683,675131,e=>{"use strict";e.i(530434);var t=e.i(555249),a=e.i(334461);e.i(812361);var s=e.i(789137),r=e.i(393592);let n=[[4.5,3,.07],[10,6,.1],[21,12,.12]],l=r.F.struct({longer:r.F.uniform(0,1),start:r.F.uniform(0,1)}),o=(0,s.D)(a.y),i=(0,r.P)(r.F.struct({short:l,middle:l,long:l}),e=>o(`island/sea/cusps/${e}`)),h=[i.short,i.middle,i.long].map(({longer:e,start:t},a)=>{let[s=1,r=0,l=0]=n[a]??[];return[1/(s+r*e),l,t]});e.s(["$",0,h,"O",0,e=>h.reduce((t,[s,r,n])=>t+r*Math.sin(a.o*(s*e+n)),1)],675131);let u=(0,t.K)("outside/shore-cusped",`
fn cusped(across: f32) -> f32 {
  return 1.0
    + ${h.map(([e,s,r])=>`${(0,t.W)(s)} * sin(${(0,t.W)(a.o)} * (${(0,t.W)(e)} * across + ${(0,t.W)(r)}))`).join("\n    + ")};
}
`);e.s(["f",0,u],317683)},257349,e=>{"use strict";e.i(530434);var t=e.i(555249),a=e.i(334461);let s=1/12,r=Math.sqrt(30/a.w)/s,n=[.8,1.15],l=(0,t.K)("outside/water-level-numbers",`
const SWELL_FEELS = ${(0,t.W)(30)};
const BEACH_SLOPE = ${(0,t.W)(s)};
const SHORE_SHALLOWEST = ${(0,t.W)(.3)};
const SHORE_LAG = ${(0,t.W)(r)};
const SHORE_FACING_REACH = ${(0,t.W)(4)};
const SHORE_LEE = ${(0,t.W)(.3)};
const SHOALS_FROM = ${(0,t.W)(4.55)};
const SURF_SHARE = ${(0,t.W)(.62)};
const BREAKS_FROM = ${(0,t.W)(n[0])};
const BREAKS_TO = ${(0,t.W)(n[1])};
const RUNUP_SHARE = ${(0,t.W)(.55)};
const SHEET_THICK = ${(0,t.W)(1.5)};
const SHEET_GATHERS = ${(0,t.W)(.5)};
const SHEET_REACHES = ${(0,t.W)(.6)};
const SHEET_SINKS = ${(0,t.W)(.1)};
const SHEET_SINKS_UNDER = ${(0,t.W)(.01)};
const DRY_UNDER = ${(0,t.W)(.03)};
const SHORE_ROUND = ${(0,t.W)(.012)};
`);e.s(["$",0,s,"f",0,n,"x",0,.03,"W",0,.55,"c",0,.5,"Y",0,.6,"P",0,.1,"Q",0,.01,"E",0,1.5,"Z",0,4.55,"w",0,4,"u",0,r,"L",0,.3,"U",0,l,"m",0,.012,"n",0,.3,"H",0,.62,"a",0,30])},748618,e=>{"use strict";var t=e.i(555249),a=e.i(334461),s=e.i(386004),r=e.i(687944),n=e.i(969716),l=e.i(257349);let o=(0,t.K)("nature/shared/shore/shore-level",`
/// The greater of two levels, rounded where they cross.
fn shoreOver(a: f32, b: f32) -> f32 {
  return 0.5 * (a + b + sqrt((a - b) * (a - b) + SHORE_ROUND * SHORE_ROUND));
}

/// The depth a wave is timed over where the bed stands at \`bed\`.
fn shoreDepth(bed: f32) -> f32 {
  return max(-bed, 0.0) + SHORE_SHALLOWEST;
}

/// Seconds water \`depth\` deep has held a wave back since deep water.
fn shoreDelay(depth: f32) -> f32 {
  let q = sqrt(min(depth / SWELL_FEELS, 1.0));
  return SHORE_LAG * (1.0 - q) * (1.0 - q);
}

/// How fast that delay grows as the water shallows, seconds per metre.
fn shoreSlowing(depth: f32) -> f32 {
  let q = sqrt(min(depth / SWELL_FEELS, 1.0));
  return SHORE_LAG * (1.0 - q) / sqrt(depth * SWELL_FEELS);
}

/// How squarely the waves at a point still run with the open swell: 1 on the
/// beach that faces it, −1 in the island's lee.
fn shoreFacing(along: f32, steep: f32, bed: f32) -> f32 {
  let slow = shoreSlowing(shoreDepth(bed));
  let pace = SWELL_PACE;
  let ahead = pace + slow * along;
  return
    ahead / sqrt(
      pace * pace + 2.0 * pace * slow * along + slow * slow * steep * steep,
    );
}

/// What a shore facing the swell by \`facing\` keeps of a wave's height.
fn sheltered(facing: f32) -> f32 {
  return mix(SHORE_LEE, 1.0, smoothstep(-0.6, 0.7, facing));
}

/// The open swell's amplitude, metres, on a shore keeping \`shelter\` of it.
fn swellAmplitude(tau: f32, shelter: f32) -> f32 {
  return 0.5 * SWELL_HEIGHT * shelter * setsAt(tau);
}

/// A wave of amplitude \`open\` as the shallowing bed has stood it up.
fn shoaled(open: f32, bed: f32) -> f32 {
  return open * max(1.0, pow(SHOALS_FROM / shoreDepth(bed), 0.25));
}

/// How far a wave of amplitude \`open\` has gone toward breaking, 0 to 1 and past.
fn steepness(open: f32, bed: f32) -> f32 {
  return shoaled(open, bed) / max(0.5 * SURF_SHARE * -bed, 1e-4);
}

/// How broken a wave \`steep\` toward breaking is: 0 unbroken, 1 a bore.
fn breaking(steep: f32) -> f32 {
  return smoothstep(BREAKS_FROM, BREAKS_TO, steep);
}

/// How high up the sand, metres, the wave that landed at \`landed\` runs.
fn swashReach(landed: f32, shelter: f32) -> f32 {
  return RUNUP_SHARE * SWELL_HEIGHT * shelter * setsAt(landed);
}

/// How broken the waves are over a bed at \`bed\` in a point's own time \`tau\`.
fn brokenAt(tau: f32, bed: f32, shelter: f32) -> f32 {
  return breaking(steepness(swellAmplitude(tau, shelter), bed));
}

/// The waves' surface over a bed below the still sea, metres about it.
fn surfLevel(tau: f32, bed: f32, shelter: f32) -> f32 {
  let open = swellAmplitude(tau, shelter);
  let steep = steepness(open, bed);
  let limit = 0.5 * SURF_SHARE * max(-bed, 0.0);
  let tall = min(shoaled(open, bed), limit);
  let turns = turnsAt(tau);
  let phase = turns - floor(turns);
  let shape =
    mix(peaked(phase, 0.75 * min(steep, 1.0)), bore(phase), breaking(steep));
  return tall * shape;
}

/// How deep wave \`n\`'s sheet lies on sand at \`bed\`, in a point's own time
/// \`tau\`: nothing before the wave lands or past its tongue's tip.
fn sheetDepth(n: f32, tau: f32, bed: f32, shelter: f32) -> f32 {
  let landed = crestOf(n);
  let since = tau - landed;
  let launch = sqrt(2.0 * SEA_GRAVITY * swashReach(landed, shelter));
  let up = max(bed, 0.0) / BEACH_SLOPE;
  let thin =
    launch - 0.5 * SEA_GRAVITY * BEACH_SLOPE * since - up / max(since, 1e-3);
  if (since <= 0.0 || thin <= 0.0) {
    return 0.0;
  }
  return
    SHEET_THICK
      / (9.0 * SEA_GRAVITY)
      * thin
      * thin
      * smoothstep(0.0, SHEET_GATHERS, since)
      * exp(min(bed, 0.0) / 0.25);
}

/// The sea's slow surface where the bed stands at \`bed\`, a point's \`run\`
/// metres along the swell's heading, keeping \`shelter\` of a wave and \`tongue\`
/// of that again in its swash, at \`seconds\`.
fn swellLevel(
  run: f32,
  bed: f32,
  shelter: f32,
  tongue: f32,
  seconds: f32,
) -> f32 {
  let tau = seconds - run * SWELL_PACE - shoreDelay(shoreDepth(bed));
  let thrown = shelter * tongue;
  let n = floor(turnsAt(tau));
  let sheet =
    max(sheetDepth(n, tau, bed, thrown), sheetDepth(n - 1.0, tau, bed, thrown));
  var low = bed - DRY_UNDER * smoothstep(0.0, 0.05, bed);
  if (bed < 0.0) {
    low = surfLevel(tau, bed, shelter);
  }
  if (sheet <= 0.0) {
    return low;
  }
  var top = max(bed, 0.0) + sheet;
  if (bed < 0.0) {
    top -= SHEET_SINKS * (1.0 - smoothstep(0.0, SHEET_SINKS_UNDER, sheet));
  }
  return mix(low, shoreOver(low, top), smoothstep(-SHEET_REACHES, -0.1, bed));
}
`,a.R,n.f,s.f,r.f,l.U);e.s(["f",0,o])},702239,e=>{"use strict";var t=e.i(10012),a=e.i(334461),s=e.i(257349);let r=e=>Math.max(-e,0)+s.n;function n(e){let t=Math.sqrt(Math.min(e/s.a,1));return s.u*(1-t)*(1-t)}let l=(e,t)=>e*Math.max(1,(s.Z/r(t))**.25);function o(e,r,n,l){let o=(0,a.Z)(e),i=r-o,h=Math.sqrt(2*a.w*(s.W*a.$*l*(0,a.x)(o))),u=Math.max(n,0)/s.$,f=h-.5*a.w*s.$*i-u/Math.max(i,.001);return i<=0||f<=0?0:s.E*f*f/(9*a.w)*(0,t.j)(0,s.c,i)*Math.exp(Math.min(n,0)/.25)}e.s(["V",0,e=>(0,t.h)(s.L,1,(0,t.j)(-.6,.7,e)),"k",0,n,"W",0,r,"m",0,function(e,t,n){var l;let o,i=(o=Math.sqrt(Math.min((l=r(n))/s.a,1)),s.u*(1-o)/Math.sqrt(l*s.a)),h=1/a.O;return(h+i*e)/Math.sqrt(h*h+2*h*i*e+i*i*t*t)},"i",0,function(e,i,h,u,f){let c,d,p,m,w,v,E=f-e/a.O-n(r(i)),g=h*u,b=Math.floor((0,a.N)(E)),M=Math.max(o(b,E,i,g),o(b-1,E,i,g)),S=i<0?(d=l(c=.5*a.$*h*(0,a.x)(E),i)/Math.max(-(.5*s.H*i),1e-4),p=.5*s.H*Math.max(-i,0),m=Math.min(l(c,i),p),v=(w=(0,a.N)(E))-Math.floor(w),m*(0,t.h)((0,a.e)(v,.75*Math.min(d,1)),(0,a.H)(v),(0,t.j)(s.f[0],s.f[1],d))):i-s.x*(0,t.j)(0,.05,i);if(M<=0)return S;let A=Math.max(i,0)+M-(i<0?s.P*(1-(0,t.j)(0,s.Q,M)):0);return(0,t.h)(S,.5*(S+A+Math.sqrt((S-A)*(S-A)+s.m*s.m)),(0,t.j)(-s.Y,-.1,i))}])},464455,e=>{"use strict";e.i(334461),e.i(386004),e.i(687944),e.s([])},386004,687944,e=>{"use strict";e.i(530434);var t=e.i(555249),a=e.i(334461);let s=(0,t.K)("outside/swell-course",`
const SWELL_RUNS = ${(0,t.E)(a.p)};
const SWELL_RUNS_X = ${(0,t.W)(a.p[0])};
const SWELL_RUNS_Z = ${(0,t.W)(a.p[1])};
/// Seconds the open swell takes over a metre.
const SWELL_PACE = ${(0,t.W)(1/a.O)};
`);e.s(["f",0,s],386004);let r=(0,t.K)("outside/swell-numbers",`
const SEA_GRAVITY = ${(0,t.W)(a.w)};
const SWELL_HEIGHT = ${(0,t.W)(a.$)};
const HOUR_SECONDS = ${(0,t.W)(a.Y)};
const RADIANS_A_TURN = ${(0,t.W)(a.o)};
const WAVES = ${(0,t.W)(a.a)};
const PERIOD = ${(0,t.W)(a.B)};
const BORE_FACE = ${(0,t.W)(a.n)};
const BORE_FACE_SPAN = ${(0,t.W)(1-a.n)};
const BORE_FALL = ${(0,t.W)(a.j)};
const BORE_MEAN = ${(0,t.W)(a.M)};
`);e.s(["f",0,r],687944)},969716,e=>{"use strict";var t=e.i(555249),a=e.i(334461),s=e.i(687944);let r=(0,t.K)("nature/shared/swell/swell-train",`
/// How many crests have passed a point whose own time is \`tau\` seconds.
fn turnsAt(tau: f32) -> f32 {
  return WAVES * tau / HOUR_SECONDS + swellDrift(tau);
}

/// The moment, in a point's own time, that crest \`n\` passes it.
fn crestOf(n: f32) -> f32 {
  var tau = n * PERIOD;
  for (var i = 0; i < 5; i++) {
    tau = (n - swellDrift(tau)) * PERIOD;
  }
  return tau;
}

/// A wave that has felt the bottom, at \`phase\` turns after its crest: crests
/// sharpened and troughs flattened by \`sharp\` in [0, 1), the height from crest
/// to trough staying 2 (Abreu et al. 2010, skewed with no asymmetry).
fn peaked(phase: f32, sharp: f32) -> f32 {
  let blunt = sqrt(1.0 - sharp * sharp);
  let swing = cos(RADIANS_A_TURN * phase);
  return blunt * (swing - sharp / (1.0 + blunt)) / (1.0 - sharp * swing);
}

/// A broken wave at \`phase\` turns after its front passed: highest just behind
/// the front, falling away, then the next front's steep face.
fn bore(phase: f32) -> f32 {
  let face = clamp((phase - BORE_FACE) / BORE_FACE_SPAN, 0.0, 1.0);
  let rise = face * face * (3.0 - 2.0 * face);
  let fall = exp(-BORE_FALL * phase);
  return 2.1 * (fall + (1.0 - fall) * rise - BORE_MEAN);
}
`,a.R,s.f);e.s(["f",0,r])},334461,e=>{"use strict";e.i(530434);var t=e.i(555249);e.i(812361);var a=e.i(789137),s=e.i(393592);let r=2*Math.PI,n=3600/420,l=3600/420*9.81/r,o=[Math.SQRT1_2,-Math.SQRT1_2],i=[[31,13,1],[53,17,1],[89,17,1]],h=[[19,9,.22],[37,9,.16],[61,13,.1]],u=e=>s.F.struct({cycles:s.F.pick(e),weight:s.F.uniform(.75,1.25),start:s.F.uniform(0,1)}),f=e=>s.F.struct({slow:u(e[0]?.[1]??1),middle:u(e[1]?.[1]??1),quick:u(e[2]?.[1]??1)}),c=(0,a.D)("0"),d=(0,s.P)(s.F.struct({drift:f(i),sets:f(h)}),e=>c(`island/sea/swell/${e}`));function p({slow:e,middle:t,quick:a},s,r,n){let l=[e,t,a].map(({cycles:e,weight:t,start:a},r)=>{let[n=1,,l=1]=s[r]??[];return{cycles:n+e,share:l*t,start:a}}),o=l.reduce((e,{share:t})=>e+t,0);return l.map(({cycles:e,share:t,start:a})=>[e,r*t/o*n(e),a])}let m=p(d.drift,i,.165,e=>420/(r*e)),w=p(d.sets,h,.47,()=>1),v=(e,t)=>e.reduce((e,[a,s,n])=>e+s*Math.sin(r*(a*t/3600+n)),0),E=e=>e.map(([e,a,s])=>`${(0,t.W)(a)} * sin(${(0,t.W)(r)} * fract(${(0,t.W)(e)} * tau / ${(0,t.W)(3600)} + ${(0,t.W)(s)}))`).join("\n    + "),g=(1-Math.exp(-3))/3,b=(0,t.K)("outside/swell",`
fn swellDrift(tau: f32) -> f32 {
  return ${E(m)};
}

fn setsAt(tau: f32) -> f32 {
  return 1.0
    + ${E(w)};
}
`);e.s(["n",0,.955,"j",0,3,"M",0,g,"O",0,l,"Y",0,3600,"B",0,n,"o",0,r,"w",0,9.81,"y",0,"0","$",0,.4,"p",0,o,"R",0,b,"a",0,420,"H",0,function(e){let t=Math.min(Math.max((e-.955)/(1-.955),0),1),a=Math.exp(-3*e);return 2.1*(a+t*t*(3-2*t)*(1-a)-g)},"Z",0,function(e){let t=e*n;for(let a=0;a<5;a+=1)t=(e-v(m,t))*n;return t},"e",0,function(e,t){let a=Math.sqrt(1-t*t),s=Math.cos(r*e);return a*(s-t/(1+a))/(1-t*s)},"x",0,e=>1+v(w,e),"N",0,e=>420*e/3600+v(m,e)])},595897,e=>{"use strict";var t=e.i(942815);let a=(0,e.i(555249).K)("nature/shared/water/caustics",`
/// The web of light moving water throws, 0 to 1, at \`t\` seconds.
fn caustics(p: vec2f, t: f32) -> f32 {
  let warp =
    vec2f(
      valueNoise(p * 0.9 + t * 0.15, 221u),
      valueNoise(p * 0.9 - t * 0.12 + 7.3, 222u),
    );
  let a = cellWalls(p * 2.4 + warp * 0.9, 223u);
  let b = cellWalls(p * 3.3 - warp * 0.7 + vec2f(t * 0.08, 3.1), 224u);
  let web =
    pow(1.0 - smoothstep(0.0, 0.34, a), 2.0) + pow(
      1.0 - smoothstep(0.0, 0.3, b),
      2.0,
    );
  return 0.5 * web;
}
`,t.f);e.s(["f",0,a])},7705,e=>{"use strict";e.i(595897),e.i(864925),e.i(981761),e.s([])},864925,56269,981761,e=>{"use strict";var t=e.i(555249),a=e.i(839100),s=e.i(571893);e.i(530434);let r=[.42,.063,.022],n=[.0035,.0048,.0062],l=r.map((e,t)=>e+(n[t]??0)/.0183),o=(0,t.K)("sea/water-optics",`
const ABSORB = ${(0,t.E)(r)};
const BACKSCATTER = ${(0,t.E)(n)};
const ATTENUATE = ${(0,t.E)(l)};
`);e.s(["f",0,o],56269);let i=(0,t.K)("nature/shared/water/water-light",`
/// What water returns of light meeting it head on.
const HEAD_ON = 0.0204;
/// What the water's body shows an eye inside it, of the light falling on it.
const DROWNED = vec3f(0.035, 0.13, 0.15);

/// What water reflects of light meeting it at \`cosine\`.
fn fresnel(cosine: f32) -> f32 {
  let away = 1.0 - clamp(cosine, 0.0, 1.0);
  let fifth = away * away * away * away * away;
  return HEAD_ON + (1.0 - HEAD_ON) * fifth;
}

/// What water \`depth\` metres deep keeps of light crossing it, per channel,
/// scattered light that goes on the same way counted in.
fn kept(depth: f32) -> vec3f {
  return exp(-ABSORB * max(depth, 0.0));
}
`,o);e.s(["f",0,i],981761);let h=(0,t.K)("nature/shared/water/water-body",`
/// The sun's light let in per unit of level surface.
fn sunEntering() -> vec3f {
  return SUN_LIGHT * frame.sun.y * (1.0 - fresnel(frame.sun.y));
}

/// The body in the open sun: the colour a ray running on through water
/// comes to, whatever lies at its end.
fn drownedBody() -> vec3f {
  return DROWNED * (sunEntering() + SKY_FILL);
}

/// \`colour\` seen through \`metres\` of water, whose scattering blurs a thing
/// out of sight long before it is dark.
fn throughWater(colour: vec3f, metres: f32) -> vec3f {
  let keeps = exp(-ATTENUATE * max(metres, 0.0));
  return colour * keeps + drownedBody() * (vec3f(1.0) - keeps);
}

/// The metres of the segment from \`a\` to \`b\` that lie under the still sea.
fn underStill(a: vec3f, b: vec3f) -> f32 {
  let low = min(a.y, b.y);
  let high = max(a.y, b.y);
  return clamp(-low / max(high - low, 1e-4), 0.0, 1.0) * length(b - a);
}
`,s.u,a.c,o,i);e.s(["f",0,h],864925)}]);