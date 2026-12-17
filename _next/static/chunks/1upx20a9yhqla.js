(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,29593,e=>{e.v({canvas:"IKGSBG_canvas",close:"IKGSBG_close",corner:"IKGSBG_corner",note:"IKGSBG_note",press:"IKGSBG_press",steer:"IKGSBG_steer",steers:"IKGSBG_steers",toggle:"IKGSBG_toggle",unseen:"IKGSBG_unseen",whole:"IKGSBG_whole"})},499625,e=>{"use strict";let t,r,a,l,s,o,n,i;var f,u,c,h=e.i(990314),d=e.i(966128);e.i(186104);var m=e.i(86e3),p=e.i(231571),v=e.i(117098),g=e.i(754118);let b=e=>Math.atan2(Math.sin(e),Math.cos(e)),w=2*Math.PI,x=e=>(e%w+w)%w,y=(e,t)=>e+b(t-e);e.i(99354);var k=e.i(303018),M=e.i(799594),S=e.i(417758),R=e.i(308281),O=e.i(832839),L=e.i(10012);let A=(e,t,r)=>(0,L.k)((0,L.C)(e,t,r)),E=(e,[t,r,a,l])=>A(e,t,r)*(1-A(e,a,l)),z=50*Math.PI/180;function T(e,t){let r=t.u-e.u,a=t.v-e.v,l=Math.hypot(r,a);return!(l>.48)&&Math.cos(e.yaw)*r+Math.sin(e.yaw)*a>=l*Math.cos(z)}let N=Math.PI/2,I=e=>{let{n:t,x:r,y:a,isEast:l,toward:s}=e;return{n:t,x:r,y:a,isEast:l,toward:s,angle:function({openFor:e,shutAt:t}){let r=e=>N*A(e,0,.9);return null===t?r(e):r(t)*(1-A(e-t,0,.9))}(e)}};function F({x:e,y:t},r,a,l){let[s,o]=r.isEast?[1+l,a]:[a,1+l];return{u:s+Number(r.x-e),v:o+Number(r.y-t)}}let D=(e,t)=>F(e,t,k.z.middle,0),_=(e,{n:t,x:r,y:a})=>e.n===t&&e.x===r&&e.y===a,G=[[0,1]],C=[[0,k.z.from],[k.z.to,1]];function W(e,t){let{n:r,x:a,y:l}=e,s=t.ajar??null,o=e=>(0,S.Q)(e,M.L.wall)||null!==s&&(0,S.Q)(e,s)?C:G,n=null===s?[]:[function(e,t){let{hinge:r,edge:a}=(0,R.t)(t);return{a:F(e,t,r,0),b:F(e,t,...a)}}(e,s)];for(let e of[-1,0,1]){let s=BigInt(e);for(let i of[0,1]){let f=BigInt(i-1),u={n:r,x:a+f,y:l+s,isEast:!0};if(!t.isOpenEast(r,u.x,u.y))for(let[t,r]of o(u))n.push({a:{u:i,v:e+t},b:{u:i,v:e+r}});let c={n:r,x:a+s,y:l+f,isEast:!1};if(!t.isOpenSouth(r,c.x,c.y))for(let[t,r]of o(c))n.push({a:{u:e+t,v:i},b:{u:e+r,v:i}})}}return n}function P(e){if(e>=1)return[e-1,1n];if(e>=0)return[e,0n];let t=e+1;return t<1?[t,-1n]:[0,0n]}var H=e.i(423772),q=e.i(580111),U=e.i(789137),B=e.i(393592);let $={hands:3.3,glance:1.5,turn:!0,side:-1,moment:"first-shrink",sayAt:2.2},j=B.F.struct({room:B.F.over(B.F.key({n:B.F.int,x:B.F.big,y:B.F.big}),B.F.struct({handsChance:B.F.uniform(0,1),hands:B.F.uniform(1.6,2.4),glanceChance:B.F.uniform(0,1),glance:B.F.uniform(1.4,2),turn:B.F.pick(2),side:B.F.pick(2)}))});function K({hands:e,glance:t,turn:r,side:a},l){let s=.4+e,o=e>0,n=.4+.45*e;return{aside:t>0?.8*a*Math.sin(2*Math.PI*A(l,s,s+t)):0,toHands:o?E(l,[.4,1,s-.6,s]):0,handsUp:o?E(l,[.65,1.25,s-.75,s-.15]):0,turned:o&&r?A(l,n,n+.7):0}}var Y=e.i(318411);let X=(0,Y.k)(v.f.seed),V=(0,M.R)(X),Z=(f=v.f.seed,t=(0,B.P)(j,(0,U.D)(f)),({n:e,x:r,y:a})=>{if(1===e)return $;let{handsChance:l,hands:s,glanceChance:o,glance:n,turn:i,side:f}=t.room.at({n:e,x:r,y:a});return{hands:l<.5?s:0,glance:o<.5?n:0,turn:1===i,side:1===f?1:-1,moment:"shrink",sayAt:.4}}),Q=({running:e})=>e?.7/.28:1,J=89*Math.PI/180,ee=Math.PI/2,et=Math.PI/3,er={walk:0,strafe:0,turnKeys:0,tiltKeys:0,yawBy:0,elevationBy:0,running:!1,use:!1,answer:null,goTo:null};function ea(e,t,r){if(!(r>=0)||!Number.isFinite(r))throw RangeError(`Not a frame time: ${r}`);return{yaw:x(e.yaw+t.yawBy+t.turnKeys*ee*r),elevation:Math.min(J,Math.max(-J,e.elevation+t.elevationBy+t.tiltKeys*et*r))}}function el(e,t,r){let a=r/Math.max(1,Math.hypot(e.walk,e.strafe)),l=e.walk*a,s=e.strafe*a,o=Math.cos(t),n=Math.sin(t);return[l*o-s*n,l*n+s*o]}function es(e,t,r,a){let l=ea(e,t,r),s=t.running?.7:.28,[o,n]=el(t,l.yaw,s*e.scale*r);return function(e,t,r,a){let l=.06*e.scale,s=Math.max(1,Math.ceil(Math.hypot(t,r)/(l/2))),{x:o,y:n,u:i,v:f}=e,u=W(e,a);for(let c=0;c<s;c+=1){({u:i,v:f}=function(e,t,r){let{u:a,v:l}=e;for(let e=0;e<4;e+=1){let e=!1;for(let s of t){let t=function({a:e,b:t},r){let a=t.u-e.u,l=t.v-e.v,s=Math.min(1,Math.max(0,((r.u-e.u)*a+(r.v-e.v)*l)/(a*a+l*l)));return{u:e.u+s*a,v:e.v+s*l}}(s,{u:a,v:l}),o=Math.hypot(a-t.u,l-t.v);if(o<r&&o>0){let s=r/o;a=t.u+(a-t.u)*s,l=t.v+(l-t.v)*s,e=!0}}if(!e)break}return{u:a,v:l}}({u:i+t/s,v:f+r/s},u,l));let[c,h]=P(i),[d,m]=P(f);i=c,f=d,(0n!==h||0n!==m)&&(o+=h,n+=m,u=W({...e,x:o,y:n},a))}return{...e,x:o,y:n,u:i,v:f}}({...e,...l,eyeAbove:.32*e.scale},o,n,a)}var eo=e.i(838275),eo=eo,en=e.i(859797),ei=eo;let ef=[],eu=e=>({pose:e,act:null,pill:null,door:null,strode:0,cues:ef}),ec=e=>({...e,walk:0,strafe:0});var eh=eo;function ed({u:e,v:t,eyeAbove:r,yaw:a,elevation:l}){let s=Math.cos(l),o=[s*Math.cos(a),Math.sin(l),s*Math.sin(a)],n=[-Math.sin(a),0,Math.cos(a)];return{eye:[e,r,t],ahead:o,right:n,up:(0,eh.t)(n,o)}}let em=Math.PI/3;function ep(e,t){let[r,,a]=(0,q.f)(t).centre,[l,s]=[r-e.u,a-e.v];return{yaw:Math.atan2(s,l),away:Math.hypot(l,s)}}let ev=({asks:e})=>e?.7:.45;function eg(e){let{stage:t,actFor:r,from:a,wristTurn:l}=e;if("reaching"===t)return{from:"down",to:"shelf",gone:A(r,0,.4),pinch:A(r,.3,.5),wristTurn:0,holds:!1};if("inspecting"===t)return{from:"shelf",to:"eyes",gone:A(r,0,ev(e)),pinch:1,wristTurn:.75*Math.sin(2*Math.PI*Math.max(r-ev(e),0)/2.6),holds:!0};let s="swallowing"===t?.5:.55,o="swallowing"===t?"mouth":"shelf";return r<s?{from:a,to:o,gone:A(r,0,s),pinch:1,wristTurn:l*(1-A(r,0,.6*s)),holds:!0}:{from:o,to:"down",gone:A(r,s+.05,s+.45),pinch:1-A(r,s,s+.15),wristTurn:0,holds:!1}}let eb=(e,t,r)=>({yaw:e.yaw+(t.yaw-e.yaw)*r,elevation:e.elevation+(t.elevation-e.elevation)*r}),ew=(e,t,r)=>{let{wristTurn:a}=eg(e);return{...e,stage:t,from:r,actFor:0,wristTurn:a}};function ex(e,t,r){let{pose:a,act:l}=e,{n:s,x:o,y:n}=a,{stage:i,asks:f,actFor:u,shrinkLook:c,yaw:h,elevation:d}=l,m=u+r,p={yaw:h,elevation:d},v={...l,actFor:m},{pill:g}=e,b=ef;if("reaching"===i&&m>=.5)v=ew(l,"inspecting","shelf"),g={room:{n:s,x:o,y:n}},b=[{cue:"pill"}];else if("inspecting"===i&&m>=ev(l)){let e=f?t.answer:"yes";null!==e&&(v=ew({...l,actFor:m},"yes"===e?"swallowing":"returning","eyes"))}else if("swallowing"===i){if(u<.5&&m>=.5&&(b=[{cue:"swallow"}]),m>=1.1)return{...e,pose:{...a,...p},act:{act:"shrinking",actFor:0,shrinkLook:c,...p},cues:[{cue:"shrink"}]}}else if("returning"===i&&(u<.55&&m>=.55&&(g=null,b=[{cue:"pill"}]),m>=1))return{...e,pose:{...a,...p},act:null,pill:g,cues:b};return{...e,pose:{...a,...function(e){let{stage:t,actFor:r,aim:a,yaw:l,elevation:s}=e,o={yaw:l,elevation:s},n={...a,elevation:-.1};if("reaching"===t)return eb(o,a,A(r,0,.4));if("inspecting"===t)return eb(a,n,A(r,.05,ev(e)));if("swallowing"===t){let e=eb(n,o,A(r,0,.5)),t=E(r,[.3,.55,.75,1.1]);return{...e,elevation:e.elevation+.28*t}}return r<.55?eb(n,a,A(r,0,.8*.55)):eb(a,o,A(r,.55+.05,1))}(v)},act:v,pill:g,cues:b}}e.i(530434);var ey=e.i(555249);let ek=(0,ey.K)("cube/entities/island/height/model/island-ease",`
fn sq(v: f32) -> f32 {
  return v * v;
}

/// \`k\`-wide smooth \`max(a, 0)\`.
fn softPlus(a: f32, k: f32) -> f32 {
  return k * (max(a / k, 0.0) + log(1.0 + exp(-abs(a / k))));
}

fn softMin(a: f32, b: f32, k: f32) -> f32 {
  return a - softPlus(a - b, k);
}

fn softMax(a: f32, b: f32, k: f32) -> f32 {
  return a + softPlus(b - a, k);
}

/// A smooth step from 0 to 1 about \`v\` = 0, finite however large \`v\` is.
fn eased(v: f32) -> f32 {
  return 0.5 + 0.5 * tanh(clamp(v, -20.0, 20.0));
}
`),eM=2*Math.PI,eS=B.F.struct({reach:B.F.uniform(.18,.62),bearing:B.F.uniform(0,eM),height:B.F.uniform(-.1,.3),along:B.F.uniform(4,9),across:B.F.uniform(2.5,5)}),eR=(0,U.D)("0"),eO=(0,B.P)(B.F.struct({lobes:B.F.uniform(0,eM),bays:B.F.uniform(0,eM),cusps:B.F.uniform(0,eM),dunes:B.F.struct(Object.fromEntries(Array.from({length:9},(e,t)=>[`${t}`,eS])))}),e=>eR(`island/${e}`)),eL=[-28,24],eA=(0,ey.K)("outside/island-height-numbers",`
const ISLAND_WEST = ${(0,ey.W)(66)};
const ISLAND_EAST = ${(0,ey.W)(23)};
const ISLAND_NORTH = ${(0,ey.W)(28)};
const ISLAND_SOUTH = ${(0,ey.W)(22)};
const ISLAND_TURN = ${(0,ey.W)(8)};
const ISLAND_LOBES = ${(0,ey.W)(.05)};
const ISLAND_BAYS = ${(0,ey.W)(.03)};
const ISLAND_CUSPS = ${(0,ey.W)(.012)};
const ISLAND_CUSP_COUNT = ${(0,ey.W)(27)};
const ISLAND_LOBES_START = ${(0,ey.W)(eO.lobes)};
const ISLAND_BAYS_START = ${(0,ey.W)(eO.bays)};
const ISLAND_CUSPS_START = ${(0,ey.W)(eO.cusps)};
const ISLAND_REACH = ${(0,ey.W)(24)};
const ISLAND_SLOPE = ${(0,ey.W)(.11)};
const ISLAND_GENTLE = ${(0,ey.W)(.6)};
const ISLAND_GENTLE_X = ${(0,ey.W)(eL[0])};
const ISLAND_GENTLE_Z = ${(0,ey.W)(eL[1])};
const ISLAND_GENTLE_OVER = ${(0,ey.W)(22)};
const ISLAND_BERM = ${(0,ey.W)(.9)};
const ISLAND_LIP = ${(0,ey.W)(.09)};
const ISLAND_TERRACE = ${(0,ey.W)(1.3)};
const ISLAND_INLAND = ${(0,ey.W)(.45)};
const ISLAND_DEEP = ${(0,ey.W)(11)};
const ISLAND_DEEP_OVER = ${(0,ey.W)(70)};
const ISLAND_CREST_OVER = ${(0,ey.W)(7)};
`),eE=Object.values(eO.dunes).map(e=>{let{reach:t,bearing:r,height:a,along:l,across:s}=e,o=Math.cos(r),n=Math.sin(r);return{x:t*o*(o<0?66:23),z:t*n*(n<0?28:22),height:a,along:l,across:s}}),ez=e=>e*e,eT=(e,t)=>t*(Math.max(e/t,0)+Math.log(1+Math.exp(-Math.abs(e/t)))),eN=(e,t,r)=>e+(t-e)*r,eI=e=>.5+.5*Math.tanh(Math.min(Math.max(e,-20),20));function eF(e,t){let r,a,l=eI(e/8),s=eI(t/8),o=eN(66,23,l),n=eN(28,22,s),i=Math.atan2(t,e),f=1+.05*Math.cos(3*i+eO.lobes)+.03*Math.cos(5*i+eO.bays)+.012*Math.cos(27*i+eO.cusps),u=(ez(e/o)+ez(t/n))*f,c=24*(1-u)/(1+Math.sqrt(u+.05)),[h,d]=eL,m=.11*(1-.6*Math.exp(-(ez(e-h)+ez(t-d))/ez(22))),p=(a=(r=m*c)-eT(r-.9,.12))+eT(-1.3-a,.25),v=.09*Math.exp(-ez((m*c-.9)/.2)),g=.45*eI((c-10)/3),b=eT(-c-10,6)/70,w=p+v+g+-11*b*b/(1+b*b);for(let r of eE)w+=r.height*Math.exp(-(ez((e-r.x)/r.along)+ez((t-r.z)/r.across)));return w}let eD=1.6-eF(0,0),e_=([e,t])=>eF(e,t)+eD*Math.exp(-(ez(e)+ez(t))/ez(7)),eG=(0,ey.K)("outside/island-height",`
/// Metres over still sea level at \`xz\` of the world's ground plane, negative
/// under water.
fn islandHeight(xz: vec2f) -> f32 {
  let x = xz.x;
  let z = xz.y;
  let east = eased(x / ISLAND_TURN);
  let south = eased(z / ISLAND_TURN);
  let a = mix(ISLAND_WEST, ISLAND_EAST, east);
  let b = mix(ISLAND_NORTH, ISLAND_SOUTH, south);
  let theta = atan2(z, x);
  let wobble = 1.0
    + ISLAND_LOBES * cos(3.0 * theta + ISLAND_LOBES_START)
    + ISLAND_BAYS * cos(5.0 * theta + ISLAND_BAYS_START)
    + ISLAND_CUSPS * cos(ISLAND_CUSP_COUNT * theta + ISLAND_CUSPS_START);
  let q = (sq(x / a) + sq(z / b)) * wobble;
  let d = ISLAND_REACH * (1.0 - q) / (1.0 + sqrt(q + 0.05));
  let m = ISLAND_SLOPE * (1.0 - ISLAND_GENTLE
    * exp(-(sq(x - ISLAND_GENTLE_X) + sq(z - ISLAND_GENTLE_Z)) / sq(ISLAND_GENTLE_OVER)));
  let face = softMax(softMin(m * d, ISLAND_BERM, 0.12), -ISLAND_TERRACE, 0.25);
  let lip = ISLAND_LIP * exp(-sq((m * d - ISLAND_BERM) / 0.2));
  let inland = ISLAND_INLAND * eased((d - 10.0) / 3.0);
  let off = softPlus(-d - 10.0, 6.0) / ISLAND_DEEP_OVER;
  let deep = -ISLAND_DEEP * off * off / (1.0 + off * off);
  var h = face + lip + inland + deep;
${eE.map(e=>(({x:e,z:t,height:r,along:a,across:l})=>`  h += ${(0,ey.W)(r)} * exp(-(sq((x - ${(0,ey.W)(e)}) / ${(0,ey.W)(a)}) + sq((z - ${(0,ey.W)(t)}) / ${(0,ey.W)(l)})));`)(e)).join("\n")}
  h += ${(0,ey.W)(eD)} * exp(-(sq(x) + sq(z)) / sq(ISLAND_CREST_OVER));
  return h;
}
`,ek,eA);e.i(211076);var eC=eo,eW=e.i(795475),eP=e.i(521714),eH=e.i(990606);let eq=[0,0],eU=[eq[0]-k.F/2,e_(eq)+1.1+eH.h*k.F,eq[1]-k.F/2],eB=e=>{let[t,r,a]=(0,eP.u)(e);return[eU[0]+t*k.F,eU[1]+r*k.F,eU[2]+a*k.F]},e$=([e,t,r])=>(0,eP._)([(e-eU[0])/k.F,(t-eU[1])/k.F,(r-eU[2])/k.F]),ej={min:[eU[0],eU[1]-eH.h*k.F,eU[2]],max:[eU[0]+k.F,eU[1]+eH.h*k.F,eU[2]+k.F]},eK={min:[ej.max[0],eU[1],eU[2]+k.w.from],max:[ej.max[0],eU[1]+k.w.height,eU[2]+k.w.to]},eY=function([e,t]){let r=r=>[eq[0]+e*r,eq[1]+t*r],a=0,l=200;for(let e=0;e<40;e+=1){let e=(a+l)/2;e_(r(e))>.34?a=e:l=e}return r(a)}([-Math.SQRT1_2,Math.SQRT1_2]),eX=[eY[0],.34,eY[1]],eV=(0,ey.K)("outside/world",`
const CUBE_AT = ${(0,ey.E)(eU)};
const CUBE_METRES = ${(0,ey.W)(k.F)};
const CUBE_MIN = ${(0,ey.E)(ej.min)};
const CUBE_MAX = ${(0,ey.E)(ej.max)};
const DOORWAY_MIN = ${(0,ey.E)(eK.min)};
const DOORWAY_MAX = ${(0,ey.E)(eK.max)};

fn toWorld(c: vec3f) -> vec3f {
  return CUBE_AT + toShell(c * CUBE_METRES);
}

fn toCube(w: vec3f) -> vec3f {
  return toRoom(w - CUBE_AT) / CUBE_METRES;
}
`,eW.f),eZ=Math.atan(4),eQ={across:.032,through:.07},eJ={tall:.03,through:.03},e0=function(){let e=eU[2]+(k.w.from+k.w.to)/2,t=[ej.max[0]+eQ.through/(2*Math.sin(eZ)),eU[1]-.01,e],r=[t[0]+1,0,e];for(let a=0;a<8;a+=1){let a=e_([r[0],e])-.04;r=[t[0]+(t[1]-a)/Math.tan(eZ),a,e]}let a=Math.hypot(t[0]-r[0],t[1]-r[1]),l=Math.floor((a-.27-.2)/.29),s=a-.27-.29*l,o=Array.from({length:l+1},(e,l)=>(0,eC.g)(r,(0,eC.g)(t,r,-1),(s+.29*l)/a));return{foot:r,top:t,rungs:o,length:a,lowest:s,highest:a-.27,wide:.4,stile:eQ,rung:eJ,pitch:.29}}(),e2=(0,eC.F)((0,eC.g)(e0.top,e0.foot,-1),1/e0.length),e1=[0,0,1],e3=[e2[1],-e2[0],0],e5=(0,ey.K)("outside/ladder",`
const LADDER_FOOT = ${(0,ey.E)(e0.foot)};
const LADDER_UP = ${(0,ey.E)(e2)};
const LADDER_ACROSS = ${(0,ey.E)(e1)};
const LADDER_OUT = ${(0,ey.E)(e3)};
/// Its length, its stiles' middles apart, a stile's width across, and the
/// rungs' pitch.
const LADDER_SIZE = vec4f(${(0,ey.W)(e0.length)}, ${(0,ey.W)(.4)}, ${(0,ey.W)(eQ.across)}, ${(0,ey.W)(.29)});
/// How far up the stiles the lowest and the highest rung are, and a rung's height.
const LADDER_RUNGS = vec3f(${(0,ey.W)(e0.lowest)}, ${(0,ey.W)(e0.highest)}, ${(0,ey.W)(eJ.tall)});
`);e.i(650727);var e4=e.i(675131);e.i(464455);var e6=e.i(334461),e8=e.i(317683),e7=e.i(386004);let e9=(0,ey.K)("cube/entities/island/sea/model/shore-cusps",`
/// \`cusped\` at \`xz\` in the world frame.
fn cuspAt(xz: vec2f) -> f32 {
  return cusped(xz.x * SWELL_RUNS_Z - xz.y * SWELL_RUNS_X);
}
`,e8.f,e7.f);var te=e.i(702239),tt=e.i(257349);function tr(e){let{bed:t,shelter:r,tongue:a}=function(e){let t=e_(e),[r,a]=(([e,t])=>[(e_([e+tt.w,t])-e_([e-tt.w,t]))/(2*tt.w),(e_([e,t+tt.w])-e_([e,t-tt.w]))/(2*tt.w)])(e),l=(0,te.m)(r*e6.p[0]+a*e6.p[1],Math.hypot(r,a),t);return{bed:t,tau:0-(e[0]*e6.p[0]+e[1]*e6.p[1])/e6.O-(0,te.k)((0,te.W)(t)),towardSwell:l,shelter:(0,te.V)(l),tongue:(([e,t])=>(0,e4.O)(e*e6.p[1]-t*e6.p[0]))(e)}}(e),l=e[0]*e6.p[0]+e[1]*e6.p[1];return e=>(0,te.i)(l,t,r,a,e)}var ta=e.i(748618);let tl=(0,ey.K)("cube/entities/island/shore/level/model/water-level",`
/// The bed's rise per metre at \`xz\`, along x and z.
fn shoreRise(xz: vec2f) -> vec2f {
  let reach = SHORE_FACING_REACH;
  return
    vec2f(
      islandHeight(xz + vec2f(reach, 0.0)) - islandHeight(
        xz - vec2f(reach, 0.0),
      ),
      islandHeight(xz + vec2f(0.0, reach)) - islandHeight(
        xz - vec2f(0.0, reach),
      ),
    ) / (2.0 * reach);
}

/// The sea's slow surface at \`xz\` at time \`t\`: metres over the still sea,
/// with the swell, its surf and the swash and no wind wave.
fn waterLevel(xz: vec2f, t: f32) -> f32 {
  let bed = islandHeight(xz);
  let rise = shoreRise(xz);
  let facing = shoreFacing(dot(rise, SWELL_RUNS), length(rise), bed);
  return swellLevel(dot(xz, SWELL_RUNS), bed, sheltered(facing), cuspAt(xz), t);
}
`,eG,e9,ta.f,e7.f,tt.U);var ts=e.i(570029);let to=(0,ey.K)("cube/entities/island/shore/wetness/model/shore-wetness",`
/// Seconds since the swash last lay on the sand at \`xz\` at time \`t\`.
fn shoreDrySince(xz: vec2f, t: f32) -> f32 {
  let bed = islandHeight(xz);
  let rise = shoreRise(xz);
  let facing = shoreFacing(dot(rise, SWELL_RUNS), length(rise), bed);
  let tau = t - dot(xz, SWELL_RUNS) * SWELL_PACE - shoreDelay(shoreDepth(bed));
  return drySince(tau, bed, sheltered(facing) * cuspAt(xz));
}

/// The sand at \`xz\` at time \`t\`: x how damp it is (1 soaked), y how much of
/// a film of water stands on it (1 a mirror).
fn shoreWetness(xz: vec2f, t: f32) -> vec2f {
  let dry = shoreDrySince(xz, t);
  return vec2f(dampAfter(dry), filmAfter(dry));
}
`,eG,e9,ts.f,e7.f,ta.f,tl),tn=.32*eH.G,ti=.15*eH.G,tf=(e,[t,r],a,l,s=1)=>({...a,roll:0,scale:s,eye:[t,tu(e,t,r,l,0,s),r],strode:0,paces:0,stroke:0,cues:ef});function tu(e,t,r,a,l,s){let o=.025*Math.sin(2*Math.PI*a/2.5)+.035*Math.sin(2*Math.PI*l);return Math.max(e.height(t,r)+tn*s,e.level(t,r,a)+(.14+o)*s)}let tc=(e,[t,,r],a,l=1)=>e.level(t,r,a)+.14*l>e.height(t,r)+tn*l,th=e=>e>0?"shallows":.12>-e?"wet-sand":"sand",td={smooth:L.k,linear:e=>e,in:e=>e*e,out:e=>e*(2-e)},tm=e=>({x:e("x"),y:e("y"),z:e("z"),yaw:e("yaw"),elevation:e("elevation"),roll:e("roll"),lids:e("lids"),exposure:e("exposure")}),tp=(e,t)=>tm(r=>(function(e,t){let[r]=e;if(void 0===r)throw RangeError("A channel needs a key");let[a,l]=r;for(let[r,s,o]of e){if(t<r)return(0,L.h)(l,s,td[o??"smooth"]((0,L.C)(t,a,r)));[a,l]=[r,s]}return l})(e[r],t));function tv(e,t=[]){return{...tm(t=>{if(e[0]?.[t]===void 0)throw RangeError(`A track's first beat pins its ${t}`);return e.flatMap(e=>{let r=e[t];return void 0===r?[]:[e.ease?[e.mark,r,e.ease]:[e.mark,r]]})}),runs:Math.max(...e.map(({mark:e})=>e)),cues:t}}let tg=2*Math.PI,tb=(e,t)=>e-tg*Math.round((e-t)/tg),tw=([e,t],[r,a])=>({yaw:Math.atan2(a-t,r-e),far:Math.hypot(r-e,a-t)}),tx=({min:e,max:t})=>[(e[0]+t[0])/2,(e[2]+t[2])/2],ty={lids:1,exposure:1},tk=({eye:[e,t,r],yaw:a,elevation:l,roll:s})=>({x:e,y:t,z:r,yaw:a,elevation:l,roll:s,...ty}),tM=({x:e,y:t,z:r,yaw:a,elevation:l,roll:s})=>({eye:[e,t,r],yaw:a,elevation:l,roll:s});function tS({land:e,wake:t,cube:r}){let{at:a,seaward:l}=t,[s,o]=[Math.cos(l),Math.sin(l)],n=(t,r)=>{let[l,n]=[a[0]+t*s,a[1]+t*o];return{x:l,y:e.height(l,n)+r,z:n}},i=Math.sign(tb(tw([a[0]+ +s,a[1]+ +o],tx(r)).yaw,l)-l)||1,f={...n(0,.13),yaw:l+.3*i,elevation:.03,roll:1.1*i},u={...n(.68,.8),yaw:l,elevation:-.08};return tv([{mark:0,...f,lids:0,exposure:1.5},{mark:.6,lids:0},{mark:1.3,lids:.35},{mark:1.8,lids:0,ease:"in"},{mark:2.4,lids:0,exposure:1.5},{mark:3.4,lids:1},{mark:4.2,...f,exposure:1},{mark:5.6,...n(.18,.44),yaw:l+.15*i,elevation:-.1,roll:.35*i},{mark:7.2,...u,roll:0},{mark:8,...u},{mark:8.9,...n(1.1,1.02),elevation:-.3,ease:"in"},{mark:10.1,...n(1,tn),elevation:-.03,ease:"out"},{mark:10.9,yaw:l,elevation:-.03,roll:0}],[[1.6,{cue:"say",moment:"waking"}],[9.2,{cue:"step",strength:.35}],[9.9,{cue:"step",strength:.4}]])}let{foot:tR,top:tO,rungs:tL,wide:tA}=e0,[tE,tz]=tx(ej),tT={land:{height:(e,t)=>e_([e,t]),level:(e,t,r)=>tr([e,t])(r),solids:[ej]},wake:{at:[eX[0],eX[2]],seaward:Math.atan2(eX[2]-tz,eX[0]-tE)+.3},cube:ej,ladder:{foot:tR,top:tO,rungs:tL.map(([,e])=>e),solid:{min:[ej.max[0],tR[1],tO[2]-tA/2],max:[tR[0],tO[1],tO[2]+tA/2]}},arrival:[eK.min[0]-.9,eK.min[1]+.32*k.F,eK.min[2]+(eK.max[2]-eK.min[2])*.64]},tN=1-1e-9,tI={east:{x:1n,y:0n,sill:{u:1-1e-9}},west:{x:-1n,y:0n,sill:{u:0}},south:{x:0n,y:1n,sill:{v:1-1e-9}},north:{x:0n,y:-1n,sill:{v:0}}}[k.R.wall],tF=({x:e,y:t,z:r,yaw:a,elevation:l})=>{let[s,,o]=e$([e,t,r]),n=(0,eP.r)(a);return{n:1,x:0n,y:0n,u:Math.min(tN,(0,L.Y)(s)),v:Math.min(tN,(0,L.Y)(o)),eyeAbove:.32,scale:1,yaw:x(n),elevation:l}};function tD(e,{cube:t}){let{x:r,y:a,z:l}=e;return[r,a,l].every((e,r)=>e>(t.min[r]??1/0)&&e<(t.max[r]??-1/0))?tF(e):tM(e)}var t_=eo,eh=eo,eo=eo,t_=eo,ei=eo,eh=eo,eo=eo,tG=e.i(469976),t_=eo,eh=eo,eo=eo,t_=eo,ei=eo;let tC=[.45,.3,.25];function tW([e,t],r,a,l){let s=r*Math.PI/180;return{root:[e,t,0],aim:[Math.cos(s),Math.sin(s),0],hinge:[-Math.sin(s),Math.cos(s),0],bones:tC.map(e=>e*a),girth:l}}let tP=(0,ei.Z)([.68,.7,.2]),tH=[.6,-.5,.62],tq={root:[2.6,2.7,.3],aim:tP,hinge:(0,ei.Z)((0,eh.t)((0,en.X)(tH,(0,t_.F)(tP,-(0,eo.Y)(tH,tP))),tP)),bones:[4.2,3.4,3],girth:[1.4,.85]},tU=[tW([9.7,3.05],7,7.4,[.92,.72]),tW([10,1],2,8.2,[.95,.74]),tW([9.7,-1.05],-4,7.6,[.9,.7]),tW([9,-2.95],-11,5.9,[.78,.62]),tq],tB={curls:[[.14,.3,.2],[.17,.33,.22],[.2,.36,.24],[.23,.4,.26],[0,.22,.28]],oppose:0,sleeve:28},t$={curls:[[.75,.86,.44],[.95,1.15,.6],[1.1,1.25,.65],[1.2,1.3,.7],[.48,.5,.33]],oppose:.6,sleeve:28},tj={curls:[[1.15,1.35,.5],[1.15,1.4,.55],[1.15,1.4,.55],[.8,1,.7],[0,0,1.3]],oppose:-.9,sleeve:28},tK=[8.6,0,2.5],tY=[[-2.5,0,2.7,1.5],[-.5,0,2.9,1.45],[1.5,.1,3.7,1.6],[4.5,.1,4.2,1.5],[7.5,0,4.3,1.25],[9.6,0,4.2,.95],[10.3,0,3.9,.5],[10.5,0,3.6,.03]],tX={along:[.42,.9,1.06],arc:[.62,.88],paint:0xe9cfc6},tV=([e,t,r],[a,l,s])=>(0,en.X)((0,en.X)((0,t_.F)(e,a),(0,t_.F)(t,l)),(0,t_.F)(r,s)),tZ=([e,t,r,a])=>({centre:[e,t,0],wide:[0,r,0],thick:[0,0,a]}),tQ=[1,0,0];function tJ({root:e,aim:t,hinge:r,bones:a},l){let s=(0,eh.t)(t,r),o=e=>(0,en.X)((0,t_.F)(t,Math.cos(e)),(0,t_.F)(s,Math.sin(e))),n=[],i=e,f=0,u=0;for(let[e,t]of a.entries())u+=l[e]??0,n.push({from:i,before:f,bend:u}),i=(0,en.X)(i,(0,t_.F)(o(u),t)),f+=t;return{inward:s,wayAt:o,joints:n,tip:i,total:f}}let t0=({curls:e,oppose:t})=>e.map((e,r)=>{let a,l=tU[r];if(void 0===l)throw RangeError("A hand has five digits");return[4===r?(a=e=>{let r,a,l=(0,t_.F)(tQ,(0,eo.Y)(e,tQ));return(0,en.X)(l,(r=(0,en.T)(e,l),a=-t,(0,en.X)((0,t_.F)(r,Math.cos(a)),(0,t_.F)((0,eh.t)(tQ,r),Math.sin(a)))))},{...l,aim:a(l.aim),hinge:a(l.hinge)}):l,e]});function t2(e,t){let r=t0(e)[t];if(void 0===r)throw RangeError("A hand has five digits");let[a,l]=r,{inward:s,wayAt:o,joints:n,tip:i}=tJ(a,l),f=n.at(-1)?.bend??0,u=a.bones.at(-1)??0,c=(0,en.X)((0,t_.F)(a.aim,-Math.sin(f)),(0,t_.F)(s,Math.cos(f)));return(0,en.X)((0,en.X)(i,(0,t_.F)(o(f),-(.3*u))),(0,t_.F)(c,.86*a.girth[1]))}function t1(e,t,r,a,l){let s=e=>(0,t_.F)(tV(t,e),.002*r),o=a=>a.map(({centre:a,wide:l,thick:o})=>({centre:(0,en.X)(e,(0,t_.F)(tV(t,a),.002*r)),wide:s(l),thick:s(o)})),n=t0(l).flatMap(([e,t])=>{let{rings:r,nail:l}=function(e,t){let{aim:r,hinge:a,bones:l,girth:s}=e,{inward:o,wayAt:n,joints:i,total:f}=tJ(e,t),u=(e,t,u,c)=>{let h=i[e],d=l[e];if(void 0===h||void 0===d)throw RangeError(`A digit has no bone ${String(e)}`);let m=c??h.bend,p=(h.before+d*t)/f,v=(s[0]+(s[1]-s[0])*p)*u;return{centre:(0,en.X)(h.from,(0,t_.F)(n(h.bend),d*t)),wide:(0,t_.F)(a,v),thick:(0,t_.F)((0,en.X)((0,t_.F)(r,-Math.sin(m)),(0,t_.F)(o,Math.cos(m))),.86*v)}},c=l.length-1,h=[u(0,0,1),...i.flatMap((e,t)=>t===c?[u(t,.5,.97),u(t,.8,.94),u(t,.93,.76),u(t,1,.44),u(t,1.03,.03)]:[u(t,.5,.95),u(t+1,0,1.08,(e.bend+(i[t+1]?.bend??e.bend))/2)])],[d,m,p]=tX.along;return{rings:h,nail:[u(c,d,p),u(c,(d+m)/2,p),u(c,m,.93*p)]}}(e,t);return[...(0,tG.f)(o(r),a,{surface:"skin",sides:8}),...(0,tG.f)(o(l),a,{surface:"skin",...(0,g.O)(tX,"paint","arc"),sides:3})]});return[...(0,tG.f)(o([[-l.sleeve,0,4.4,3.6],[-12,0,3.9,3],[-3.4,0,3.6,2.5],[-3.2,0,3.85,2.75],[-1.2,0,3.85,2.75],[-.9,0,3.4,2.3],[-.8,0,2.8,1.5]].map(e=>tZ(e))),a,{surface:"fabric",sides:12}),...(0,tG.f)(o(tY.map(e=>tZ(e))),a,{surface:"skin",sides:12}),...n]}let t3={n:1,x:0n,y:0n},t5=["left","right"],t4=Math.tan(.52),t6=(e,t,r)=>({roamer:e,scene:t,...r,shot:tp(t.track,t.playedFor),cues:ef,entered:!1}),t8=(e,t,r,a)=>tf(r,[e.x,e.z],(0,g.O)(e,"yaw","elevation"),a,t),t7={asleep:!1,ladderGone:!0,sawCube:!0,gazeHeld:0},t9={cue:"say",moment:"wonder"};function re({scene:e,roamer:t,ladderGone:r},{land:a,ladder:l},s){let[o,,n]=t.eye,[i,,f]=l.foot;return null===e&&!r&&!tc(a,t.eye,s,t.scale)&&1.6>=Math.hypot(o-i,n-f)}var eh=eo,eo=eo,t_=eo,ei=eo,eh=eo,eo=eo,rt=e.i(887305),t_=eo,ei=eo;let rr=[0,.036,-.04],ra=[.045,.032,-.09],[rl,rs]=[t2(t$,0),t2(t$,4)],ro=(0,t_.F)((0,en.X)(rl,rs),.5),rn=(0,ei.Z)((0,eh.t)((0,en.T)(rs,rl),[0,0,1])),ri={down:{pill:[.05,.03,-.11],raised:!1},shelf:{pill:null,raised:!1},eyes:{pill:[.062,.006,-.014],raised:!0},mouth:{pill:[.012,0,-.026],raised:!0}},rf=(e,t,r)=>(0,en.X)(e,(0,t_.F)((0,en.T)(t,e),r));function ru(e,{eye:t,ahead:r,right:a,up:l},s,o){let n=[r,a,l],i=e=>(0,en.X)(t,(0,t_.F)(tV(n,e),o)),{pill:f,raised:u}=ri[e];return{pill:null===f?s:i(f),arm:i(u?ra:rr),palm:u?(0,t_.F)(r,-1):[0,-1,0]}}let rc=[.07,.034,-.04];var rh=e.i(241860);let rd={runsUnheld:!1,pressedAt:null};function rm(e,t){return{read:()=>{try{let r=localStorage.getItem(e);if(r===t.on)return!0;return r!==t.off&&null}catch{return null}},store:r=>{try{localStorage.setItem(e,r?t.on:t.off)}catch{}}}}let rp=rm("cube.runsUnheld",{on:"run",off:"walk"}),rv=rp.read,rg=rp.store,rb={KeyW:{axis:"walk",sign:1},KeyS:{axis:"walk",sign:-1},KeyD:{axis:"strafe",sign:1},KeyA:{axis:"strafe",sign:-1},ArrowRight:{axis:"turnKeys",sign:1},ArrowLeft:{axis:"turnKeys",sign:-1},ArrowUp:{axis:"tiltKeys",sign:1},ArrowDown:{axis:"tiltKeys",sign:-1}},rw={y:"yes",n:"no"},rx={KeyY:"yes",KeyN:"no"},ry=/^KeyG KeyO KeyT KeyO (?:Digit|Numpad)(\d) (?:Digit|Numpad)(\d)$/u,rk=new Set(["ShiftLeft","ShiftRight"]),rM=(e,{u:t,v:r})=>Math.abs(b(Math.atan2(r-e.v,t-e.u)-e.yaw));function rS(e,{shelf:t,sign:r,isDoor:a}){let l=[];if(null!==t&&function(e,t){let{yaw:r,away:a}=ep(e,t);return e.scale>=1&&a<=.2&&Math.abs(b(r-e.yaw))<=em}(e,t)){let{yaw:r}=ep(e,t);l.push({aim:{at:"pill"},off:Math.abs(b(r-e.yaw))})}for(let t of(null!==r&&((e,{at:t})=>T(e,t))(e,r)&&l.push({aim:{at:"sign"},off:rM(e,r.at)}),void 0===a?[]:(0,M.X)(e).filter(t=>T(e,D(e,t))&&a(t)).map(e=>({...e,openFor:0,shutAt:null}))))l.push({aim:{at:"door",door:t},off:rM(e,D(e,t))});return l.toSorted((e,t)=>e.off-t.off)[0]?.aim??null}var rR=e.i(269764),rO=e.i(916666);let rL=.32/.8,rA=Math.hypot(.16,Math.sqrt(1.6*rR.S)),rE=(.16+rA)/.8,rz=rO.d/2,rT=rz-.03,rN=rz+.015,rI=(e,t)=>Math.min(t+rT,Math.max(t-rT,e)),rF=e=>({n:e,x:0n,y:0n,u:.5,v:.5,eyeAbove:.32,scale:1,yaw:0,elevation:0}),rD=(e,t)=>e.n===t.n&&e.x===t.x&&e.y===t.y,r_=(e,t)=>rD(e,t)&&e.u===t.u&&e.v===t.v&&e.yaw===t.yaw&&e.elevation===t.elevation,rG="play",rC=Date.UTC(2026,10,1,12),rW="cheated_to",rP="awake";async function rH(e,t){let r=e.get(rW);if(null!==r){let e=Number(r),t=(0,p.Q)(v.f);if(!Number.isInteger(e)||e<1||e>t)throw RangeError(`?${rW}= takes a floor from 1 to ${t}`);return{pose:rF(e),hatch:null,resumable:!1,ashore:null}}if(""===t||t===rP)return{pose:rF(1),hatch:null,resumable:!0,ashore:t===rP?"awake":"asleep"};let a=await (0,m.R)(v.f,t);if(null===a)return null;let{at:l,...s}=a;return{pose:{...l,eyeAbove:.32,scale:1},...s,resumable:!0,ashore:null}}let rq=(e,t=!1)=>{globalThis.history[t?"pushState":"replaceState"](null,"",`#${e}`)},rU=()=>{rq(rP)},rB=e=>`?${rW}=${String(e)}`;e.i(144054);var r$=e.i(423270),rj=e.i(390741);e.i(380062);var rK=e.i(79205),rY=e.i(632161);let rX="cube",rV=e=>(0,rY.f)(rX,e);function rZ(e,t){(0,d.useEffect)(()=>{let r=r=>{let{code:a,repeat:l,ctrlKey:s,metaKey:o}=r;a!==e||s||o||(r.preventDefault(),l||t())};return globalThis.addEventListener("keydown",r),()=>{globalThis.removeEventListener("keydown",r)}},[e,t])}var rQ=e.i(967912);function rJ(e,t,r,a,l){let{hinge:s,edge:[o,n]}=(0,R.t)(e),i=o-s,f=a*n-l*i;if(0===f)return null;let u=((s-t)*l+r*a)/f;return u<0||u>1?null:((s-t)*n+r*i)/f}let r0=(e,{width:t,height:r})=>Math.min(96,Math.min(t,r)/Number((0,eH.X)(e))),r2=(e,t,r)=>Math.min(96,Math.max(r0(t,r),e)),r1=(e,t,r)=>({...(0,g.O)(e,"n"),anchor:(0,g.O)(e,"x","y"),at:(0,g.O)(t,"u","v"),side:r});function r3({anchor:e,at:t,side:r},{width:a,height:l},s){return{left:a/2+(Number(s.x-e.x)-t.u)*r,top:l/2+(Number(s.y-e.y)-t.v)*r,side:r}}let r5=({left:e,top:t,side:r},{width:a,height:l})=>e+r>0&&t+r>0&&e<a&&t<l,r4=e=>{let t=Math.trunc(e);return[BigInt(t),e-t]};function r6(e,t,r){let a=e.at.u-t/e.side,l=e.at.v-r/e.side;if(1024>Math.abs(a)&&1024>Math.abs(l))return{...e,at:{u:a,v:l}};let[s,o]=r4(a),[n,i]=r4(l);return{...e,anchor:{x:e.anchor.x+s,y:e.anchor.y+n},at:{u:o,v:i}}}function r8(e,t,r,a,l){let s=r2(e.side*t,e.n,r),o=a-r.width/2,n=l-r.height/2,i=s/e.side;return r6({...e,side:s},o*(1-i),n*(1-i))}let r7=["whole","out","in","centre"],r9=e=>"in"===e?1.5:1/1.5,ae=(e,t,r,a)=>r2(e*r9(t),r,a);var at=e.i(29593);let ar=(0,M.R)((0,Y.k)(v.f.seed)),aa=(e,t)=>({x:(e.x+t.x)/2,y:(e.y+t.y)/2}),al=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y),as=(e,{clientX:t,clientY:r})=>{let a=e.getBoundingClientRect();return{x:t-a.left,y:r-a.top}};function*ao({rooms:e,walked:t},r){for(let[a,l]of e)t.has(a)||(yield[l,r.seen]);for(let a of t){let t=e.get(a);void 0!==t&&(yield[t,r.floor])}}let an=new WeakMap,ai={door:({doorSeen:e})=>e,opened:({door:e})=>e,portal:({portal:e})=>e},af=[1,0,1,1],au=[0,1,1,1];function ac(e,t,r,{x:a,y:l,u:s,v:o,yaw:n},i){let{left:f,top:u,side:c}=r3(r,t,{x:a,y:l}),h=f+s*c,d=u+o*c,m=Math.max(3,c/6);e.fillStyle=i,e.beginPath(),e.arc(h,d,m,0,2*Math.PI),e.fill(),e.strokeStyle=i,e.lineWidth=Math.max(1.5,m/2),e.beginPath(),e.moveTo(h,d),e.lineTo(h+Math.cos(n)*m*2.6,d+Math.sin(n)*m*2.6),e.stroke()}var ah=e.i(820984),ad=e.i(758045),am=e.i(514287),ap=e.i(955871),av=e.i(415809),ag=e.i(38055);async function ab(e){let t=new Blob([JSON.stringify(e)]).stream().pipeThrough(new CompressionStream("gzip")),r=new Uint8Array(await new Response(t).arrayBuffer()),a="";for(let e of r)a+=String.fromCodePoint(e);return btoa(a)}async function aw(e){try{let t=Uint8Array.from(atob(e.trim()),e=>{let t=e.codePointAt(0);if(void 0===t)throw Error("An empty character in base64");return t}),r=new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"));return JSON.parse(await new Response(r).text())}catch(e){throw Error("Not a line `pack` made: copy it whole and try again",{cause:e instanceof Error?e:Error(String(e))})}}let ax="seen",ay={rooms:[],walls:[],opened:[],portals:[],walked:[]},ak=e=>(0,g.O)(e,"n","x","y","isEast"),aM=ah.z.object({world:ad.z.string(),n:am.z.number().int(),x:ad.z.string().regex(/^-?\d+$/u),y:ad.z.string().regex(/^-?\d+$/u),what:ap.z.enum(["room","east","south","east-opened","south-opened","east-portal","south-portal","walked"])}),aS=ah.z.object({[ax]:av.z.array(aM)}),aR=({x:e,y:t})=>`${String(e)}/${String(t)}`,aO=({isEast:e})=>e?"east":"south",aL=e=>`${aR(e)}/${aO(e)}`,aA=e=>e.endsWith("-portal"),aE=e=>e.endsWith("-opened");function az(e,t){let r=[],a=[],l=[],s=[],o=[];for(let{n:n,x:i,y:f,what:u}of t){if(n!==e)continue;let t={n:e,x:BigInt(i),y:BigInt(f)},c={...t,isEast:u.startsWith("east")};"room"===u?r.push(t):"walked"===u?a.push(t):aA(u)?o.push(c):aE(u)?s.push(c):l.push(c)}return{rooms:r,walls:l,opened:s,portals:o,walked:a}}let aT=rm("cube.map",{on:"on",off:"off"}),aN={whole:{code:"Semicolon",key:";"},out:{code:"Comma",key:","},in:{code:"Period",key:"."},centre:{code:"Slash",key:"/"}},aI=e=>({width:e?.clientWidth??0,height:e?.clientHeight??0});function aF({here:e,copy:t,touch:r}){let[a,l]=(0,d.useState)(!1),[s,o]=(0,d.useState)(!1),[n,i]=(0,d.useState)(!1),[f,u]=(0,d.useState)(!0),c=(0,d.useRef)(null),m=(0,d.useRef)(null),p=(0,d.useRef)(null),w=(0,d.useRef)([]),x=(0,d.useCallback)(()=>{a&&o(e=>!e)},[a]),y=(0,d.useCallback)(()=>{o(!1)},[]);rZ("KeyM",x);let M=(0,d.useMemo)(()=>{let e=e=>()=>{w.current.push(e)};return{whole:e("whole"),out:e("out"),in:e("in"),centre:e("centre")}},[]);rZ(aN.whole.code,M.whole),rZ(aN.out.code,M.out),rZ(aN.in.code,M.in),rZ(aN.centre.code,M.centre),(0,d.useEffect)(()=>{s||(p.current=null)},[s]),(0,d.useEffect)(()=>{var t;let r,a,s,n,f,h,d,x,y,M,L,A,E=(t=v.f.seed,r=new Map,a=new Set,s=!0,n=(0,ag.L)("cube-map",e=>{e.createObjectStore(ax,{keyPath:["world","n","x","y","what"]})}).then(e=>(e?.addEventListener("versionchange",()=>{e.close()}),e)),f=()=>{s=!1},n.then(e=>{void 0===e&&f()}).catch(f),h=e=>{let t=r.get(e)??{rooms:new Map,walls:new Map,opened:new Set,portals:new Set,walked:new Set};return r.set(e,t),t},d=(e,{rooms:r,walls:a,opened:l,portals:s,walked:o})=>{let n=h(e),i=[],f=({x:r,y:a},l)=>({world:t,n:e,x:String(r),y:String(a),what:l});for(let e of[...r,...o]){let t=aR(e);n.rooms.has(t)||(n.rooms.set(t,e),i.push(f(e,"room")))}for(let e of[...a,...l,...s]){let t=aL(e);n.walls.has(t)||(n.walls.set(t,e),i.push(f(e,aO(e))))}let u=(e,t,r,a)=>{e.has(t)||(e.add(t),i.push(f(r,a)))};for(let e of l)u(n.opened,aL(e),e,`${aO(e)}-opened`);for(let e of s)u(n.portals,aL(e),e,`${aO(e)}-portal`);for(let e of o)u(n.walked,aR(e),e,"walked");return i},x=async e=>{let t=await n;if(void 0===t)return[];let r=t.transaction(ax,"readonly").objectStore(ax);return av.z.array(aM).parse(await (0,ag.r)(r.getAll(e)))},y=async e=>{let r=IDBKeyRange.bound([t,e],[t,e+1],!1,!0);d(e,az(e,await x(r)))},M=async()=>{let e=await n;if(void 0===e)throw Error("This browser keeps no map, so there is none to carry");return e},L=async e=>{let t=await n;if(void 0===t)return;let r=t.transaction(ax,"readwrite").objectStore(ax);for(let t of e)r.put(t);await (0,ag.j)(r.transaction)},A=(e,t)=>{let r=d(e,t);r.length>0&&s&&L(r).catch(f)},{floor:e=>(a.has(e)||(a.add(e),y(e).catch(f)),h(e)),remember:(e,t)=>{A(e,{...ay,...t})},open:e=>{A(e.n,{...ay,opened:[ak(e)]})},discover:e=>{A(e.n,{...ay,portals:[ak(e)]})},walk:e=>{A(e.n,{...ay,walked:[(0,g.O)(e,"n","x","y")]})},remembers:()=>s,export:async()=>(await M(),ab({[ax]:await x()})),import:async e=>{let r=aS.parse(await aw(e))[ax];await M();let a=r.filter(e=>e.world===t);for(let e of new Set(a.map(e=>e.n)))d(e,az(e,a));await L(r);let l=e=>r.filter(({what:t})=>e(t)).length;return{rooms:l(e=>"room"===e),walls:l(e=>"east"===e||"south"===e),opened:l(aE),portals:l(aA),walked:l(e=>"walked"===e)}}}),z=aT.read(),T=0,N=rV({...(0,g.O)(E,"export","import"),map:()=>{let e;return e=T,z=!(z??e>=5),aT.store(z),z}}),I=new WeakMap,F=(e,t,r)=>{let a,l,s,o,n,i,f,u=e?.getContext("2d");if(null===e||null==u)return;let c=I.get(e)??(a=getComputedStyle(e),{fog:(l=e=>a.getPropertyValue(`--atlas-${e}`).trim())("fog"),floor:l("floor"),seen:l("seen"),wall:l("wall"),door:l("door"),doorSeen:l("door-seen"),portal:l("portal"),me:l("me"),walker:l("walker")});I.set(e,c),!function(e,t,r,a,{pose:l,walkers:s,sees:o},n){for(let l of(e.fillStyle=n.fog,e.clearRect(0,0,t.width,t.height),e.fillRect(0,0,t.width,t.height),r.side<3?function(e,t,r,a,l){let s=(0,eH.X)(r.n),o=r3(r,t,{x:0n,y:0n});e.strokeStyle=l.seen,e.lineWidth=1,e.strokeRect(o.left,o.top,Number(s)*r.side,Number(s)*r.side);let n=(a,l)=>{let{left:s,top:o}=r3(r,t,a),n=(l-r.side)/2;e.fillRect(Math.floor(s-n),Math.floor(o-n),l,l)};for(let[t,s]of ao(a,l))e.fillStyle=s,n(t,Math.ceil(r.side));for(let t of(e.fillStyle=l.portal,a.portals)){let e=a.walls.get(t);void 0!==e&&n(e,3)}}(e,t,r,a,n):function(e,t,r,a,l){for(let[s,o]of ao(a,l)){let a=r3(r,t,s);r5(a,t)&&(e.fillStyle=o,e.fillRect(a.left,a.top,r.side,r.side))}for(let[s,o]of(e.lineWidth=Math.max(1,r.side/10),e.lineCap="square",a.walls)){let n=r3(r,t,o),i=function(e){if(an.has(e))return an.get(e)??null;let t=(0,rQ.f)(ar,e);return an.set(e,t),t}(o);null!==i&&r5(n,t)&&function(e,t,r,a,l,s,o){let[n,i,f,u]=l?af:au,c=e=>[t+(n+(f-n)*e)*a,r+(i+(u-i)*e)*a],h=(t,r,a)=>{e.strokeStyle=a,e.beginPath(),e.moveTo(...c(t)),e.lineTo(...c(r)),e.stroke()};if("wall"===s)return h(0,1,o.wall);let{from:d,to:m}=k.z;h(0,d,o.wall),h(m,1,o.wall),h(d,m,ai[s](o))}(e,n.left,n.top,r.side,o.isEast,function(e,t,{opened:r,portals:a}){return a.has(e)?"portal":r.has(e)?"opened":t}(s,i,a),l)}}(e,t,r,a,n),s?.(r.n)??[]))o(l)&&ac(e,t,r,l,n.walker);l.n===r.n&&ac(e,t,r,l,n.me)}(u,(s=globalThis.devicePixelRatio,o=e.clientWidth,n=e.clientHeight,i=Math.max(1,Math.round(o*s)),f=Math.max(1,Math.round(n*s)),e.width!==i&&(e.width=i),e.height!==f&&(e.height=f),e.getContext("2d")?.setTransform(s,0,0,s,0,0),{width:o,height:n}),r,E.floor(r.n),t,c)},D=0,_=18,G=()=>{let t,r=e();T=r?.pose.n??0;let a=null!==r&&(t=T,z??t>=5);l(a),a||o(!1),i(!E.remembers());let s=w.current.splice(0),n=m.current;if(null!==r){let{pose:e,opened:t,epochMs:a,walkers:l}=r,{sees:o,...i}=function(e,t,{across:r,reach:a},l){let{n:s,x:o,y:n,u:i,v:f,yaw:u}=t,c=new Map,h=new Map,d=(e,t)=>{c.set(`${String(e)}/${String(t)}`,{n:s,x:o+BigInt(e),y:n+BigInt(t)})};d(0,0);let m=(t,r)=>{let u=r??a,c=Math.cos(t),m=Math.sin(t),p=c>0?1:-1,v=m>0?1:-1,g=0===c?1/0:1/Math.abs(c),b=0===m?1/0:1/Math.abs(m),w=0===c?1/0:(c>0?1-i:i)*g,x=0===m?1/0:(m>0?1-f:f)*b,y=0,k=0;for(;;){let t=w<x;if((t?w:x)>u)return!0;let a=t?{n:s,x:o+BigInt(p>0?y:y-1),y:n+BigInt(k),isEast:!0}:{n:s,x:o+BigInt(y),y:n+BigInt(v>0?k:k-1),isEast:!1},M="through";if(null!==(0,rQ.f)(e,a)&&(void 0===r&&h.set(`${String(a.x)}/${String(a.y)}/${String(a.isEast)}`,a),"short"===(M=null!==l&&(0,S.Q)(a,l)?function(e,{along:t,slope:r,run:a,secant:l},s=1/0){let o=e=>{let t=a+e*l;return t>0&&t<=s},{from:n,to:i}=R.Q;for(let e of[-R.e,0,R.e]){let a=t+r*e;if(o(e)&&(a<n||a>i))return"short"}let f=rJ(e,t,0,r,1);return null!==f&&o(f)?f*l>0?"past":"short":"through"}(l,t?{along:f+m*w-k,slope:m/c,run:w,secant:1/c}:{along:i+c*x-y,slope:c/m,run:x,secant:1/m},r):"short"))||(t?(y+=p,w+=g):(k+=v,x+=b),void 0===r&&d(y,k),"past"===M))return!1}},p=Math.max(1,Math.ceil(r/Math.min(.02,.5/a)));for(let e=0;e<=p;e++)m(u-r/2+r*e/p);return{rooms:[...c.values()],walls:[...h.values()],sees:e=>{let c,h,d;if(e.n!==s)return!1;let p=Number(e.x-o)+(e.u-i),v=Number(e.y-n)+(e.v-f),g=Math.hypot(p,v);if(0===g)return!0;if(g>a)return!1;let w=Math.atan2(v,p);return!(Math.abs(b(w-u))>r/2)&&(null===l||(c=Number(t.x-l.x)+t.u,h=Number(t.y-l.y)+t.v,null===(d=l.isEast?rJ(l,h,c-1,v,p):rJ(l,c,h-1,p,v))||!(d>0)||!(d<=1)))&&m(w,g)}}}(ar,e,r,null!==t&&null===(0,O.T)(t,a)?t:null);E.remember(e.n,i),E.walk(e),null!==t&&E.open(t),null!==t&&(0,O.c)(t)&&E.discover(t);let f=c.current,h=aI(f);for(let t of null===n?s:[])("in"===t||"out"===t)&&(_=ae(_,t,e.n,h));let d=r2(_,e.n,h),m={pose:e,sees:o,walkers:l};if(F(f,m,r1(e,e,d)),null!==n){let t=aI(n),r=(r,a)=>(function e(t,r,a,l,s){let o=t?.view.n===a.n?t:null;if("whole"===r){var n;let t,r,i;return null!==o&&null!==o.back?e(o.back,null,a,l,s):{view:(n=a.n,r=(t=(0,eH.X)(n))/2n,r1({n,x:r,y:r},{u:i=Number(t%2n)/2,v:i},r0(n,l))),followsEye:!1,back:o&&{...o,back:null}}}let i=null===o||o.followsEye,f="centre"===r?!i:i,u=f||null===o?r1(a,a,r2(o?.view.side??s,a.n,l)):o.view,c=null===r?o?.back??null:null;return"in"!==r&&"out"!==r?{view:u,followsEye:f,back:c}:{view:r8(u,r9(r),l,l.width/2,l.height/2),followsEye:f,back:c}})(r,a,e,t,28),a=r(p.current,null);for(let e of s)a=r(a,e);p.current=a,u(a.followsEye),F(n,m,a.view)}}D=requestAnimationFrame(G)};return D=requestAnimationFrame(G),()=>{cancelAnimationFrame(D),N.dispose()}},[e]);let L=(0,d.useMemo)(()=>{var e,t,r;let a,l,s;return e=()=>p.current?.view??null,t=e=>{p.current={view:e,followsEye:!1,back:null}},r=()=>aI(m.current),a=new Map,l=e=>{a.delete(e.pointerId)},s=(a,l,s)=>{let o=e();if(null===o)return;let{x:n,y:i}=as(a,s);t(r8(o,l,r(),n,i))},{pointer:{onPointerDown:e=>{e.currentTarget.setPointerCapture(e.pointerId),a.set(e.pointerId,as(e.currentTarget,e))},onPointerMove:l=>{let s=a.get(l.pointerId),o=e();if(void 0===s||null===o)return;let n=as(l.currentTarget,l),i=[...a].find(([e])=>e!==l.pointerId)?.[1];if(a.set(l.pointerId,n),void 0===i)return void t(r6(o,n.x-s.x,n.y-s.y));let f=aa(s,i),u=aa(n,i);t(r6(r8(o,al(n,i)/Math.max(1,al(s,i)),r(),u.x,u.y),u.x-f.x,u.y-f.y))},onPointerUp:l,onPointerCancel:l},bind:e=>{let t=t=>{t.preventDefault();let r=t.ctrlKey?.01:.0015;s(e,Math.exp(-t.deltaY*r),t)},r=1,a=t=>{t.preventDefault();let a=function(e){if(!("scale"in e&&"clientX"in e&&"clientY"in e))return null;let{scale:t,clientX:r,clientY:a}=e;return"number"==typeof t&&"number"==typeof r&&"number"==typeof a?{scale:t,clientX:r,clientY:a}:null}(t);if("gesturestart"===t.type||null===a){r=1;return}s(e,a.scale/r,a),r=a.scale};return e.addEventListener("wheel",t,{passive:!1}),e.addEventListener("gesturestart",a),e.addEventListener("gesturechange",a),()=>{e.removeEventListener("wheel",t),e.removeEventListener("gesturestart",a),e.removeEventListener("gesturechange",a)}}}},[]);return(0,d.useEffect)(()=>{let e=m.current;if(a&&s&&null!==e)return L.bind(e)},[L,a,s]),(0,h.jsxs)(h.Fragment,{children:[r&&a&&(0,h.jsx)("button",{type:"button",className:at.default.toggle,onClick:x,children:t.toggle}),a&&!s&&(0,h.jsxs)("div",{className:at.default.corner,children:[(0,h.jsx)("canvas",{ref:c,className:at.default.canvas,"aria-label":t.whole}),(0,h.jsx)("button",{type:"button",className:at.default.press,onClick:()=>{o(!0)},children:(0,h.jsx)("span",{className:at.default.unseen,children:t.corner})}),n&&(0,h.jsx)("p",{className:at.default.note,children:t.forgetful})]}),a&&s&&(0,h.jsxs)("dialog",{open:!0,className:at.default.whole,"aria-label":t.whole,children:[(0,h.jsx)("canvas",{ref:m,className:at.default.canvas,...L.pointer}),(0,h.jsx)("button",{type:"button",className:at.default.close,onClick:y,children:t.close}),(0,h.jsx)("div",{className:at.default.steers,children:r7.map(e=>(0,h.jsx)("button",{type:"button",className:at.default.steer,title:`${t.steer[e]} (${aN[e].key})`,"aria-pressed":"centre"===e?f:void 0,onClick:M[e],children:t.steer[e]},e))}),n&&(0,h.jsx)("p",{className:at.default.note,children:t.forgetful})]})]})}var aD=e.i(843199),a_=e.i(754448),aG=e.i(880346),aC=e.i(846800),aW=e.i(694086),aP=e.i(527835);let aH=new Intl.NumberFormat("en-US");function aq(e){if(!Number.isSafeInteger(e)||e<0)throw RangeError(`Not a count of cubles: ${e}`);return aH.format(e)}function aU(e){if(!(e>0)||!Number.isFinite(e))throw RangeError(`Not a length: ${e}`);return e>=.001?String(Number(e.toPrecision(3))):function(e){let t=Math.floor(Math.log10(e)),r=Number((e/10**t).toPrecision(3)),[a,l]=r>=10?[r/10,t+1]:[r,t];return`${String(a)} \xd7 10${l<0?"⁻":""}${String(Math.abs(l)).replaceAll(/\d/g,e=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(e)]??e)}`}(e)}let aB=(e,t,r)=>[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r],a$=(e,t)=>[aB(e,t,.25),aB(e,t,.75)];function aj(e,t=3){let r,a;if(e.length<3)return e;if(r=e[0],a=e.at(-1),e.length>2&&void 0!==r&&void 0!==a&&r[0]===a[0]&&r[1]===a[1]){let r=e.slice(0,-1);for(let e=0;e<t;e+=1)r=function(e){return e.flatMap((t,r)=>a$(t,e[(r+1)%e.length]??t))}(r);let a=r[0];return void 0===a?r:[...r,a]}let l=e;for(let e=0;e<t;e+=1)l=function(e){let t=e.slice(0,-1).flatMap((t,r)=>a$(t,e[r+1]??t)),r=e[0],a=e.at(-1);return void 0===r||void 0===a?[]:[r,...t.slice(1,-1),a]}(l);return l}let aK=(e,t)=>e.map(e=>e.map(e=>t(e))),aY=(e,t,r=0,a=0)=>aK(e,([e,l])=>[e*t+r,l*t+a]);function aX(e){let t=e.flat();if(0===t.length)return[0,0,0,0];let r=t.map(([e])=>e),a=t.map(([,e])=>e);return[Math.min(...r),Math.min(...a),Math.max(...r),Math.max(...a)]}let aV=e=>Number.parseInt(e,16)/12;function aZ(e){let t=e.startsWith("~"),r=(t?e.slice(1):e).split(" ").map(e=>[aV(e.charAt(0)),aV(e.charAt(1))]);return t?aj(r):r}let aQ=e=>({lines:e,advance:aX(e)[2]+.25}),aJ=new Map(Object.entries({A:["00 4c 80","13 73"],B:["00 0c","~0c 7c 76 06","~06 86 80 00"],C:["~89 8c 0c 00 80 83"],D:["00 0c","~0c 8c 80 00"],E:["80 00 0c 8c","06 66"],F:["00 0c 8c","06 66"],G:["~89 8c 0c 00 80 85","85 45"],H:["00 0c","80 8c","06 86"],I:["20 2c","00 40","0c 4c"],J:["~6c 60 00 03"],K:["00 0c","8c 05","37 80"],L:["0c 00 80"],M:["00 0c 46 8c 80"],N:["00 0c 80 8c"],O:["~00 80 8c 0c 00"],P:["00 0c","~0c 8c 85 05"],Q:["~00 80 8c 0c 00","53 80"],R:["00 0c","~0c 8c 85 05","45 80"],S:["~8a 8c 0c 06 86 80 00 02"],T:["4c 40","0c 8c"],U:["~0c 00 80 8c"],V:["0c 40 8c"],W:["0c 20 47 60 8c"],X:["00 8c","0c 80"],Y:["0c 46 8c","46 40"],Z:["0c 8c 00 80"],0:["~00 60 6c 0c 00"],1:["09 3c 30","00 60"],2:["~09 0c 6c 66 00","00 60"],3:["~0b 0c 6c 66 26","~26 66 60 00 01"],4:["50 5c 03 73"],5:["6c 0c 07","~07 67 60 00 01"],6:["~6b 6c 0c 00 60 66 06"],7:["0c 6c 20"],8:["~16 56 5c 1c 16","~00 60 66 06 00"],9:["~01 00 60 6c 0c 06 66"],".":["00 01"],",":["11 00"],"!":["0c 04","01 00"],"?":["~09 0c 6c 66 36 34","31 30"],":":["07 08","00 01"],";":["07 08","11 00"],"-":["06 46"],"–":["06 86"],"'":["0c 0a"],'"':["0c 0a","2c 2a"],"(":["~2c 0a 02 20"],")":["~0c 2a 22 00"],"/":["00 6c"],"+":["06 66","39 33"],"=":["04 64","08 68"],"%":["00 6c","~09 29 2c 0c 09","~40 60 63 43 40"],"&":["~80 19 1c 5c 58 04 00 50 84"],"#":["20 3c","50 6c","04 84","08 88"],$:["~6a 6c 0c 06 66 60 00 02","3c 30"],"*":["39 33","07 65","05 67"],"×":["03 69","09 63"],"~":["~05 07 37 35 65 67"],µ:["09 00","~09 03 63 69","69 63"],"→":["06 86","59 86 53"],"←":["86 06","39 06 33"],"↑":["40 4c","19 4c 79"],"↓":["4c 40","13 40 73"]}).map(([e,t])=>[e,aQ(t.map(e=>aZ(e)))])),a0=aQ(["00 60 6c 0c 00"].map(e=>aZ(e))),a2={lines:[],advance:.5},a1=[...aJ.keys()],a3=B.F.struct({hand:B.F.over(B.F.key({hand:B.F.int}),B.F.struct({slant:B.F.normal(),shake:B.F.over(B.F.key({x:B.F.int,y:B.F.int}),B.F.struct({dx:B.F.normal(),dy:B.F.normal()}))}))}),a5=(0,B.P)(a3,e=>(0,U.D)("0")(`cube/lettering/scrawl/${e}`)),a4=e=>e*e*(3-2*e),a6=B.F.struct({sort:B.F.uniform(0,1),column:B.F.pick(3),low:B.F.pick(4),high:B.F.pick(3),lean:B.F.pick(2),reach:B.F.pick(3)}),a8=B.F.struct({floor:B.F.over(B.F.key({n:B.F.int}),B.F.struct({slant:B.F.uniform(-.22,.22),round:B.F.uniform(0,1),weights:B.F.struct({stem:B.F.uniform(.3,1),bowl:B.F.uniform(.2,1),hook:B.F.uniform(.1,1),bar:B.F.uniform(.2,1),dot:B.F.uniform(0,.6)}),glyph:B.F.over(B.F.key({code:B.F.int,attempt:B.F.int}),B.F.struct({extra:B.F.pick(3),wide:B.F.pick(3),spine:a6,second:a6,third:a6,fourth:a6}))}))}),a7=(0,B.P)(a8,e=>(0,U.D)("0")(`cube/lettering/${e}`)),a9=["stem","bowl","hook","bar","dot"],le=[0,0,3,6],lt=[12,9,6],lr={stem:({stemCell:e,footCell:t,headCell:r})=>[[e,t],[e,r]],bowl:({stemCell:e,footCell:t,headCell:r,leanCell:a,round:l})=>l?aj([[e,r],[a,r],[a,t],[e,t]]):[[e,r],[a,(r+t)/2],[e,t]],hook({stemCell:e,footCell:t,headCell:r,leanCell:a,round:l,part:s}){let o=0===s.reach?t:r,n=[[e,o],[a,o],[a,o+(o===t?3:-3)]];return l?aj(n):n},bar({footCell:e,headCell:t,wide:r,part:a}){if(0!==a.lean)return[[0,e],[r,t]];let l=e+a.reach*(t-e)/2;return[[0,l],[r,l]]},dot:({leanCell:e,part:t})=>[[e,1.5+3*t.low],[e,2.5+3*t.low]]};function la(e,t,r,a){let l=e.column*r/2,s=le[e.low]??0,o=lt[e.high]??12,n=0===l?1:l===r?-1:2*e.lean-1,i=r/2*(l===r/2?1:1+e.reach/2),f=Math.min(Math.max(l+n*i,0),r);return lr[t]({stemCell:l,footCell:s,headCell:o-s>=3?o:12,leanCell:f,wide:r,round:a,part:e})}function ll(e,t,r){let a=e.glyph.at({code:t,attempt:r}),l=4+2*a.wide,s=e.round>.5,o=a.spine.sort<.6?"stem":"bowl",n=[a.second,a.third,a.fourth].slice(0,a.extra+1),i=aK([la(a.spine,o,l,s),...n.map(t=>la(t,function(e,t){let r=e*a9.reduce((e,r)=>e+t[r],0);for(let e of a9)if((r-=t[e])<0)return e;return"stem"}(t.sort,e.weights),l,s))],([e,t])=>[e/12,t/12]),f=aK(i,([t,r])=>[t+e.slant*r,r]),[u]=aX(f);return aQ(aK(f,([e,t])=>[e-u,t]))}let ls=e=>e.lines.map(e=>e.map(([e,t])=>`${e.toFixed(3)},${t.toFixed(3)}`)).join("|"),lo=a1.filter(e=>/^[\dA-Z]$/.test(e)),ln=new Map,li=e=>({storey:e,strangeness:(0,L.C)(e,8,40),looseness:(0,L.C)(e,53,66)}),lf=li(1),lu=B.F.struct({floor:B.F.over(B.F.key({n:B.F.int}),B.F.struct({swap:B.F.over(B.F.key({code:B.F.int}),B.F.uniform(0,1)),drift:B.F.over(B.F.key({code:B.F.int,piece:B.F.int}),B.F.struct({dx:B.F.normal(),dy:B.F.normal(),turn:B.F.normal()}))}))}),lc=(0,B.P)(lu,e=>(0,U.D)("0")(`cube/lettering/decay/${e}`));function lh(e,t){let r=e.toUpperCase(),a=r.codePointAt(0)??0,{storey:l,strangeness:s}=t;return function(e,t,r){let{looseness:a,storey:l}=r;if(0===a)return e;let{drift:s}=lc.floor.at({n:l}),o=Math.max(1,Math.round(8*(1-a)/.5)),n=(a>.5?e.lines.flatMap(e=>(function(e,t){let r=[];for(let a=0;a<e.length-1;a+=t)r.push(e.slice(a,a+t+1));return 0===r.length?[e]:r})(e,o)):e.lines).flatMap((e,r)=>{let{dx:l,dy:o,turn:n}=s.at({code:t,piece:r}),[i,f]=function(e){let[t,r]=[0,0];for(let[a,l]of e)t+=a,r+=l;let a=Math.max(e.length,1);return[t/a,r/a]}(e),u=.9*n*a,[c,h]=[Math.cos(u),Math.sin(u)];return aK([e],([e,t])=>{let[r,s]=[e-i,t-f];return[i+r*c-s*h+.3*l*a,f+r*h+s*c+.3*o*a]})});return{...e,lines:n}}((s>0&&lc.floor.at({n:l}).swap.at({code:a})<s?(function(e){let t=ln.get(e);if(void 0!==t)return t;let r=a7.floor.at({n:e}),a=new Set,l=new Map;for(let e of lo){let t=e.codePointAt(0)??0,s=ll(r,t,0);for(let e=1;e<6&&a.has(ls(s));e+=1)s=ll(r,t,e);a.add(ls(s)),l.set(e,s)}return ln.set(e,l),l})(l).get(r):void 0)??(""===e.trim()?a2:aJ.get(e)??aJ.get(e.toUpperCase())??a0),a,t)}function ld(e,t){let r=[],a=0;for(let l of e){let{lines:e,advance:s}=lh(l,t);r.push(...aY(e,1,a)),a+=s}return r}function lm(e,t){let r=0;for(let a of e)r+=lh(a,t).advance;return r}let lp=.5*Math.cos(Math.PI/6),lv=[lp,.5],lg=[lp,1],lb=[lp,0],lw=[0,.75],lx=[2*lp,.75],ly=[lp,.75],lk={lines:[[lg,lx,[2*lp,.25],lb,[0,.25],lw,lg],[lw,lv,lx],[lv,lb],Array.from({length:9},(e,t)=>{let r=2*Math.PI*t/8;return[ly[0]+.04*Math.cos(r),ly[1]+.04*Math.sin(r)]})],advance:2*lp+.3};function lM(e,t,{leftPixel:r,baseline:a,pixelsPerUnit:l,nibPixels:s,inkColour:o}){for(let n of(e.lineWidth=s,e.lineCap="round",e.lineJoin="round",e.strokeStyle=o,e.beginPath(),t))for(let[t,[s,o]]of n.entries()){let n=r+s*l,i=a-o*l;0===t?e.moveTo(n,i):e.lineTo(n,i)}e.stroke()}function lS(e,t,r){let a=t*Math.min(r,1-r),l=t=>{let l=(t+e/30)%12;return r-a*Math.max(-1,Math.min(l-3,9-l,1))};return[l(0),l(8),l(4)]}let lR=e=>[(e>>16&255)/255,(e>>8&255)/255,(255&e)/255],lO=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,lL=([e,t,r])=>[lO(e),lO(t),lO(r)],lA=e=>`#${(([e,t,r])=>Math.round(255*e)<<16|Math.round(255*t)<<8|Math.round(255*r))(e).toString(16).padStart(6,"0")}`;function lE(e,t,r,a=256){let l=new OffscreenCanvas(512,a),s=l.getContext("2d");if(null===s)throw Error("No 2D canvas to draw a board on");s.fillStyle=lA(r),s.fillRect(0,0,512,a),s.fillStyle=lA(t),s.fillRect(14,14,484,a-28);let o=li(e),n=(e,t,r,l,o)=>{let n=Math.min(r,428/t);lM(s,e,{leftPixel:(512-t*n)/2,baseline:a*o+n/2,pixelsPerUnit:n,nibPixels:.15*n,inkColour:lA(l)})};return{canvas:l,ink:n,write:(e,t,r,a,{lead:l,hand:s}={})=>{let i=l?.advance??0,f=aY(ld(e,o),1,i),u=void 0===s?f:function(e,t){let{slant:r,shake:a}=a5.hand.at({hand:t});return aK(e,([e,t])=>{let[l,s]=[e/.35,t/.35],[o,n]=[Math.floor(l),Math.floor(s)],[i,f]=[a4(l-o),a4(s-n)],u=(e,t)=>a.at({x:o+e,y:n+t}),[c,h,d,m]=[u(0,0),u(1,0),u(0,1),u(1,1)],p=e=>(c[e]*(1-i)+h[e]*i)*(1-f)+(d[e]*(1-i)+m[e]*i)*f;return[e+t*r*.1+.05*p("dx"),t+.05*p("dy")]})}(f,s);n([...l?.lines??[],...u],i+lm(e,o),t,r,a)}}}var lz=e.i(960860);let[lT,lN,lI,lF]=aX(lk.lines),lD=[lT-.075,-lF-.075,lI-lT+.15,lF-lN+.15].join(" "),l_=lk.lines.map(e=>e.map(([e,t])=>`${String(e)},${String(-t)}`).join(" "));function lG({label:e}){return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)("svg",{className:lz.default.cublesMark,viewBox:lD,"aria-hidden":!0,children:l_.map(e=>(0,h.jsx)("polyline",{points:e,fill:"none",stroke:"currentColor",strokeWidth:.15,strokeLinecap:"round",strokeLinejoin:"round"},e))}),(0,h.jsxs)("span",{className:lz.default.unseen,children:[e," "]})]})}function lC({sum:e,label:t}){return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(lG,{label:t}),aq(e)]})}var lW=e.i(699097);function lP({label:e,onClick:t}){return(0,h.jsxs)("button",{type:"button",className:lW.default.button,onClick:t,children:[(0,h.jsxs)("svg",{className:lW.default.g,viewBox:"0 0 48 48","aria-hidden":"true",children:[(0,h.jsx)("path",{className:lW.default.red,d:"M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"}),(0,h.jsx)("path",{className:lW.default.blue,d:"M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"}),(0,h.jsx)("path",{className:lW.default.yellow,d:"M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"}),(0,h.jsx)("path",{className:lW.default.green,d:"M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"})]}),e]})}let lH=()=>{(0,rK.F)(),location.assign(location.pathname)};function lq({account:e,copy:t,cubles:r,identity:{id:a}}){return(0,h.jsxs)(aW.Stack,{gap:"sm",children:[(0,h.jsx)(aP.Text,{size:"xl",fw:700,children:(0,h.jsx)(lC,{sum:e.wallet.balance,label:r})}),(0,h.jsx)(aP.Text,{size:"xs",c:"dimmed",children:(0,r$.f)(t.id,{id:a.slice(0,8)})}),!e.storable&&(0,h.jsx)(aP.Text,{size:"sm",c:"dimmed",children:t.unstorable}),(0,h.jsxs)(a_.Group,{justify:"space-between",children:[(0,h.jsx)(aD.f,{variant:"subtle",onClick:lH,children:t.logOut}),(0,h.jsx)(aD.f,{variant:"subtle",color:"red",onClick:rK.s,children:t.erase})]})]})}function lU({copy:e,children:t,action:r}){return(0,h.jsxs)(aW.Stack,{gap:"sm",children:[(0,h.jsx)(aP.Text,{size:"sm",children:t}),(0,h.jsxs)(a_.Group,{justify:"space-between",children:[(0,h.jsx)(aD.f,{variant:"subtle",onClick:rK.V,children:e.cancel}),r]})]})}function lB({step:e,copy:t}){switch(e.at){case"erasing":return(0,h.jsx)(lU,{copy:t,action:(0,h.jsx)(lP,{label:t.google,onClick:rK.A}),children:t.eraseWhy});case"google":return(0,h.jsx)(lU,{copy:t,children:t.waiting});case"busy":return(0,h.jsx)(aP.Text,{size:"sm",children:t.busy});case"refused":return"banned"===e.reason?(0,h.jsx)(lU,{copy:t,children:t.banned}):(0,h.jsx)(lU,{copy:t,action:(0,h.jsx)(aD.f,{onClick:rK.E,children:t.startOver}),children:t.refused});case"erased":return(0,h.jsx)(aP.Text,{size:"sm",children:t.erased});case"failed":return(0,h.jsx)(lU,{copy:t,children:(0,r$.f)(t.failed,(0,g.O)(e,"message"))});default:return e}}function l$({opened:e,account:t,copy:r,cubles:a,onClose:l}){let{identity:s,pending:o,step:n}=t,i=null===s?(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(aP.Text,{size:"sm",children:r.why}),(0,h.jsx)(lP,{label:r.google,onClick:rK.O})]}):(0,h.jsx)(lq,{account:t,copy:r,cubles:a,identity:s});return(0,h.jsx)(aG.f,{forceColorScheme:"dark",children:(0,h.jsx)(aC.f,{opened:e,onClose:()=>{"busy"!==n.at&&((0,rK.V)(),l())},title:null===s?r.titleOut:r.titleIn,closeButtonProps:{"aria-label":r.close},centered:!0,children:(0,h.jsxs)(aW.Stack,{gap:"sm",children:[null===s&&o>0&&(0,h.jsx)(aP.Text,{fw:700,children:(0,r$.f)(r.pending,{count:aq(o)})}),"idle"===n.at?i:(0,h.jsx)(lB,{step:n,copy:r})]})})})}e.i(586430);var lj=e.i(454701);let lK=["scene","mirrors","resolve","glow","lens"];function lY({passTimes:e,timing:t}){let[r,a]=(0,d.useState)(!1),[l,s]=(0,d.useState)(null);return(rZ("KeyF",(0,d.useCallback)(()=>{a(e=>!e),s(null)},[])),(0,d.useEffect)(()=>{if(!r)return;let a=0,l=performance.now(),o=0;t(!0);let n=t=>{o+=1;let r=t-l;r>=500&&(s({fps:1e3*o/r,interval:r/o,gpu:e()}),l=t,o=0),a=requestAnimationFrame(n)};return a=requestAnimationFrame(n),()=>{cancelAnimationFrame(a),t(!1)}},[r,e,t]),r)?(0,h.jsx)("p",{className:lz.default.frameRate,children:null===l?"…":(({fps:e,interval:t,gpu:r})=>{let a=`${e.toFixed(0)} fps \xb7 ${t.toFixed(1)} ms`;return null===r?a:`${a}
${(0,lj.P)(lK,r)}`})(l)}):null}function lX({balance:e,price:t,onBuy:r,copy:a}){let l=null!==e&&e>=t;return(0,h.jsxs)(h.Fragment,{children:[null!==e&&(0,h.jsx)(aP.Text,{children:(0,r$.f)(a.held,{balance:(0,h.jsx)(lC,{sum:e,label:a.cubles})})}),!l&&(0,h.jsx)(aP.Text,{size:"sm",c:"dimmed",children:null===e?a.nobody:a.short}),(0,h.jsx)(aD.f,{onClick:r,disabled:!l,children:a.buy})]})}function lV({offer:e,balance:t,onBuy:r,onClose:a,copy:l}){let s=e?.room.n??null,o=e?.sign.kind==="yours",n=null===s?0:5/2**(s-1);return(0,h.jsx)(aG.f,{forceColorScheme:"dark",children:(0,h.jsx)(aC.f,{opened:null!==s,onClose:a,title:(0,r$.f)(o?l.titleYours:l.title,{floor:s}),closeButtonProps:{"aria-label":l.close},centered:!0,children:null!==s&&(0,h.jsxs)(aW.Stack,{gap:"sm",children:[(0,h.jsx)(aP.Text,{size:"xl",fw:700,children:(0,r$.f)(o?l.paid:l.price,{price:(0,h.jsx)(lC,{sum:(0,rj.u)(s),label:l.cubles})})}),(0,h.jsx)(aP.Text,{c:"dimmed",children:(0,r$.f)(l.size,{side:aU(n),height:aU(n*eH.h)})}),!o&&(0,h.jsx)(lX,{price:(0,rj.u)(s),balance:t,onBuy:r,copy:l}),(0,h.jsx)(aP.Text,{size:"sm",c:"dimmed",children:l.demo})]})})})}var lZ=e.i(708070);function lQ({copy:e,onShown:t}){let[r,a]=(0,d.useState)(!1);return(0,d.useEffect)(()=>{let e=({pointerType:e,buttons:t})=>{"touch"===e&&0!==t&&a(!0)};return globalThis.addEventListener("pointermove",e),()=>{globalThis.removeEventListener("pointermove",e)}},[]),(0,h.jsxs)("div",{className:(0,lZ.f)(lz.default.controls,r&&lz.default.controlsGone),"aria-hidden":!0,onAnimationEnd:t,children:[(0,h.jsxs)("div",{className:lz.default.controlsHalf,children:[(0,h.jsx)("span",{className:lz.default.controlsStick}),e.walk]}),(0,h.jsxs)("div",{className:lz.default.controlsHalf,children:[(0,h.jsx)("span",{className:lz.default.controlsLook}),e.look]}),(0,h.jsx)("p",{className:lz.default.controlsUse,children:e.use})]})}let lJ=null,l0=new Set,l2=e=>{if(lJ!==e)for(let t of(lJ=e,l0))t()},l1=({pointerType:e})=>{"touch"===e?l2(!0):"mouse"===e&&l2(!1)},l3=()=>{l2(!1)},l5=e=>(0===l0.size&&(globalThis.addEventListener("pointerdown",l1,{capture:!0}),globalThis.addEventListener("keydown",l3,{capture:!0})),l0.add(e),()=>{l0.delete(e),l0.size>0||(globalThis.removeEventListener("pointerdown",l1,{capture:!0}),globalThis.removeEventListener("keydown",l3,{capture:!0}))}),l4=()=>lJ??matchMedia("(any-pointer: coarse)").matches,l6=1e3,l8=()=>rK.M;function l7(){return(0,d.useEffect)(rK.X,[]),(0,d.useSyncExternalStore)(rK.i,rK.n,l8)}let l9=e=>({hour:Math.floor(e/36e5),seconds:e%36e5/1e3});var se=eo;let st=(e,t,r,a)=>[e[0]*t+r[0]*a,e[1]*t+r[1]*a,e[2]*t+r[2]*a];var sr=e.i(215498);e.i(372443);var sa=e.i(928977),sl=e.i(510695),ss=e.i(571893),so=e.i(519609),sn=e.i(977370);e.i(608989);var si=e.i(360922);e.i(952426);var sf=e.i(492917),su=e.i(78693),sc=e.i(361476);let sh=(0,ey.K)("nature/shared/world/ground-wetness",`
/// The ground at \`xz\` in the world frame, \`t\` seconds into the hour: x how
/// damp it is (1 soaked), y how much of a film of water stands on it (1 a
/// mirror).
fn groundWetness(xz: vec2f, t: f32) -> vec2f {
  return vec2f(0.0);
}
`);var sd=e.i(263237),sm=e.i(899209);let sp=new Set([sc.f,sh,sd.f,sm.f]),sv=(e,t,...r)=>(0,ey.K)(e.id,t,...r);var sg=e.i(839100);let sb=Math.tan(.2665*Math.PI/180),sw=(0,ey.K)("sun-disc",`const SUN_SPREAD = ${(0,ey.W)(sb)};`);var sx=eo;let sy=(0,sx.F)((0,sx.g)(ej.max,ej.min,-1),.5);(0,sx.g)(ej.min,sy);let sk=[[1,0,0],[0,1,0],[0,0,1]].map(e=>{let[t,r,a]=(0,sx.t)(e,sg.K),l=Math.hypot(t,r,a),s=[t/l,r/l,a/l];return{facing:s,reach:(0,sx.Y)(sy,[Math.abs(s[0]),Math.abs(s[1]),Math.abs(s[2])])}}).map(({facing:e,reach:t})=>(0,ey.E)([...e,t])).join(",\n  "),sM=(0,ey.K)("outside/cube-shadow-numbers",`
const SHADOW_CRISP = ${(0,ey.W)(.003)};
const SHADOW_BEHIND = ${(0,ey.W)(.05)};
/// The cube's outline as the sun sees it: the way each pair of its sides
/// faces across the rays, and how far from the cube's middle they stand.
const CUBE_OUTLINE = array<vec4f, 3>(
  ${sk}
);
`),sS=(0,ey.K)("outside/cube-state",`
struct CubeState {
  /// x is 1 while the ladder stands at the doorway, 0 once it is gone.
  ladder: vec4f,
};

@group(0) @binding(1) var<uniform> cubeState: CubeState;
`),sR=(0,ey.K)("cube/widgets/outdoors/stage/lib/cube-shadow",`
/// How much of the sun the cube leaves \`p\`, the edge as wide as the sun's
/// disc makes it at the distance the shadow has run.
fn boxLight(p: vec3f) -> f32 {
  let off = p - 0.5 * (CUBE_MIN + CUBE_MAX);
  var out = -1e9;
  var back = vec3f(0.0);
  for (var i = 0; i < 3; i++) {
    let side = CUBE_OUTLINE[i];
    let across = dot(side.xyz, off);
    if (abs(across) - side.w > out) {
      out = abs(across) - side.w;
      back = -side.xyz * sign(across);
    }
  }
  // A point beside the outline is judged by the ray of the outline's edge.
  let edge = p + back * (max(out, 0.0) + 0.001);
  let a = (CUBE_MIN - edge) / SUN_DIR;
  let b = (CUBE_MAX - edge) / SUN_DIR;
  let near = min(a, b);
  let far = max(a, b);
  let enters = max(near.x, max(near.y, near.z));
  let leaves = min(far.x, min(far.y, far.z));
  let hit = leaves > max(enters, 0.0);
  let ahead = -dot(off, SUN_DIR);
  let run = select(max(ahead, 0.0), max(enters, 0.0), hit);
  let beside = select(0.0, 1.0, out > 0.0 && ahead > 0.0);
  let behind = select(beside, smoothstep(0.0, SHADOW_BEHIND, leaves), hit);
  let soft = SUN_SPREAD * run + SHADOW_CRISP;
  return 1.0 - (1.0 - smoothstep(-soft, soft, out)) * behind;
}

/// How much of the sun a bar \`half\` wide leaves a point \`off\` from its
/// middle, its edge \`soft\` wide.
fn barLight(off: f32, half: f32, soft: f32) -> f32 {
  return
    (1.0 - smoothstep(half - soft, half + soft, off)) * min(1.0, half / soft);
}

/// How much of the sun the ladder leaves \`p\`.
fn ladderLight(p: vec3f) -> f32 {
  let run = dot(LADDER_FOOT - p, LADDER_OUT) / dot(SUN_DIR, LADDER_OUT);
  let at = p + SUN_DIR * run - LADDER_FOOT;
  let up = dot(at, LADDER_UP);
  let across = abs(dot(at, LADDER_ACROSS));
  let soft = SUN_SPREAD * max(run, 0.0) + SHADOW_CRISP;
  let stiles =
    barLight(
      abs(across - 0.5 * LADDER_SIZE.y),
      0.5 * LADDER_SIZE.z,
      soft,
    ) * barLight(abs(up - 0.5 * LADDER_SIZE.x), 0.5 * LADDER_SIZE.x, soft);
  let step = clamp(up, LADDER_RUNGS.x, LADDER_RUNGS.y) - LADDER_RUNGS.x;
  let rung = LADDER_RUNGS.x + round(step / LADDER_SIZE.w) * LADDER_SIZE.w;
  let rungs =
    barLight(abs(up - rung), 0.5 * LADDER_RUNGS.z, soft) * barLight(
      across,
      0.5 * LADDER_SIZE.y,
      soft,
    );
  return
    1.0 - max(stiles, rungs) * smoothstep(
      SHADOW_BEHIND,
      3.0 * SHADOW_BEHIND,
      run,
    );
}

/// How much of the sun reaches \`p\` in the world frame: 1 in the sun, 0 in
/// the shadow of the cube and its ladder. A point on the cube's own sunlit
/// faces is in the sun; one on the ladder is not in the ladder's shadow.
/// Once the cube's state says the ladder is gone the cube casts alone.
fn cubeShadow(p: vec3f) -> f32 {
  return boxLight(p) * mix(1.0, ladderLight(p), cubeState.ladder.x);
}
`,sw,sM,eV,e5,sS,sg.c),sO=(0,ey.K)("cube/widgets/outdoors/stage/lib/scene-output",`
/// The scene pass's three targets.
struct Scene {
  /// Scene light, and metres from the eye.
  @location(0) light: vec4f,
  /// What a failed reflection shows, and the share mirrored.
  @location(1) mirror: vec4f,
  /// The plane mirrored in, and its blur per metre of reflected ray.
  @location(2) plane: vec4f,
}

/// A point showing \`light\` \`metres\` from the eye and mirroring nothing.
fn lit(light: vec3f, metres: f32) -> Scene {
  return Scene(vec4f(light, metres), vec4f(0.0), vec4f(0.0));
}
`);var sL=e.i(850725),sA=e.i(569872);e.i(7705);var sE=e.i(864925);let sz=(0,ey.K)("sky/sky-shader-numbers",`
const FAR_METRES = ${(0,ey.W)(sn.q)};
`),sT=(0,ey.K)("cube/widgets/outdoors/surface/dome/lib/sky-shader",`
@group(1) @binding(0) var skyTarget: texture_2d<f32>;
@group(1) @binding(1) var skySampler: sampler;

@fragment
fn fragmentMain(@builtin(position) position: vec4f) -> Scene {
  let dir = rayThrough(position.xy);
  let edge = length(fwidth(dir));
  let sky =
    textureSampleLevel(
      skyTarget,
      skySampler,
      position.xy / frame.clock.zw,
      0.0,
    );
  if (dir.y < 0.0) {
    let wets = max(frame.eye.y, 0.0) / -dir.y;
    if (wets < FAR_METRES) {
      let air = airThrough(wets);
      return
        lit(drownedBody() * air + sky.rgb * (vec3f(1.0) - air), SKY_METRES);
    }
  }
  return lit(sky.rgb + sunDisc(dir, edge) * sky.a, SKY_METRES);
}
`,ss.u,so.f,sO,sn.J,sE.f,sL.f,sz,sA.f);var sN=e.i(680035),sI=e.i(942815),sF=e.i(980823),sD=e.i(888350),s_=e.i(96790);let sG=(0,ey.K)("nature/shared/sand/sand-grain",`
fn squared(v: f32) -> f32 {
  return v * v;
}

/// A grain's width, metres: coarse beach sand.
const GRAIN_WIDTH = 0.0011;

/// The nearest of a unit lattice's points, one in each cell: xy from \`p\` to
/// it, zw two random numbers of its own in [0, 1).
fn nearestSpeck(p: vec2f, salt: u32) -> vec4f {
  let cell = vec2i(floor(p));
  var nearest = vec4f(8.0, 8.0, 0.0, 0.0);
  for (var dy = -1; dy <= 1; dy++) {
    for (var dx = -1; dx <= 1; dx++) {
      let other = cell + vec2i(dx, dy);
      let word = cellHash(other, salt);
      let to = vec2f(other) + vec2f(unitOf(word), unitOf(mix32(word))) - p;
      if (dot(to, to) < dot(nearest.xy, nearest.xy)) {
        nearest =
          vec4f(
            to,
            unitOf(mix32(word ^ 0xa5a5a5a5u)),
            unitOf(mix32(word ^ 0x3c3c3c3cu)),
          );
      }
    }
  }
  return nearest;
}

/// What the grains do to the sand at one pixel.
struct Grains {
  /// What the albedo is multiplied by.
  tint: vec3f,
  slope: vec2f,
}

/// The grains at \`xz\`, where a pixel covers \`px\` metres of ground: each one
/// drawn near the eye, their speckle further off.
fn sandGrains(xz: vec2f, px: f32) -> Grains {
  var tint = vec3f(1.0);
  var slope = vec2f(0.0);
  let near = 1.0 - smoothstep(0.35, 1.1, px / GRAIN_WIDTH);
  if (near > 0.0) {
    let grain = nearestSpeck(xz / GRAIN_WIDTH, SAND_SALT + 0x71u);
    let kind = grain.z;
    var own = vec3f(0.86 + 0.28 * grain.w);
    if (kind < 0.035) {
      own = vec3f(0.42, 0.37, 0.34);
    } else if (kind > 0.93) {
      own = vec3f(1.3, 1.32, 1.34);
    } else if (kind > 0.75) {
      own = vec3f(1.1, 0.99, 0.85);
    }
    let gap = 1.0 - 0.3 * smoothstep(0.3, 0.62, length(grain.xy));
    tint = mix(tint, own * gap, near);
    slope +=
      near * 0.6 * (vec2f(fract(grain.w * 57.3), fract(grain.z * 113.7)) - 0.5);
  }
  // Past single grains, the speckle of a few to a pixel, then of a handful.
  let size = max(px * 1.6, GRAIN_WIDTH);
  let level = log2(size / GRAIN_WIDTH);
  let lower = floor(level);
  let fine = GRAIN_WIDTH * exp2(lower);
  let blend = level - lower;
  let speckle =
    mix(
      noised(xz / fine, SAND_SALT + 0x73u + u32(lower)),
      noised(xz / (2.0 * fine), SAND_SALT + 0x74u + u32(lower)),
      blend,
    );
  let far = (1.0 - near) / (1.0 + 0.6 * level);
  tint *= 1.0 + far * 0.5 * (speckle.x - 0.5);
  slope += far * 0.55 * speckle.yz;
  return Grains(tint, slope);
}

/// The glint of grain faces that happen to mirror the sun to the eye: 0 where
/// none does. \`half\` is the unit vector halfway between sun and eye, \`px\` the
/// metres of ground under a pixel.
fn sandGlint(xz: vec2f, normal: vec3f, half: vec3f, px: f32) -> f32 {
  let size = max(px * 2.0, 0.0015);
  let level = log2(size);
  let lower = floor(level);
  var glint = 0.0;
  for (var step = 0; step < 2; step++) {
    let scale = exp2(lower + f32(step));
    let at = xz / scale;
    let word =
      cellHash(
        vec2i(floor(at)),
        SAND_SALT + 0x79u + u32(i32(lower) + step + 64),
      );
    let lean = 0.6 * (vec2f(unitOf(word), unitOf(mix32(word))) - 0.5);
    let facet = normalize(normal + vec3f(lean.x, 0.0, lean.y));
    let lit = smoothstep(0.996, 0.9996, dot(facet, half));
    let dot_ = 1.0 - smoothstep(0.12, 0.42, length(fract(at) - 0.5));
    let weight = select(level - lower, 1.0 - (level - lower), step == 0);
    glint +=
      weight * lit * dot_ * (0.4 + 1.6 * unitOf(mix32(word ^ 0x5bd1e995u)));
  }
  return glint;
}

/// The beach's litter at one pixel.
struct Litter {
  /// How much of the pixel it covers.
  cover: f32,
  albedo: vec3f,
  slope: vec2f,
  gloss: f32,
  /// 1 where the sun reaches the sand, 0 in a pebble's shadow.
  sun: f32,
}

/// How thickly the sea has strewn a point \`h\` metres over it: x along the
/// wrack lines high water left, y that and the thin scatter of the foreshore.
fn sandStrewn(xz: vec2f, h: f32) -> vec2f {
  // 0.44 metres over the sea is where the last high water left its line.
  let line = 0.44 + 0.12 * (noised(xz / 7.0, SAND_SALT + 0x83u).x - 0.5);
  let wrack = exp(-squared((h - line) / 0.035));
  let older = 0.35 * exp(-squared((h - line - 0.33) / 0.03));
  let shore = 0.12 * (1.0 - smoothstep(0.5, 1.1, h));
  return
    clamp(vec2f(wrack + older, wrack + older + shore), vec2f(0.0), vec2f(1.0));
}

/// A dried strand of weed seen from a point beside it.
struct Strand {
  /// Metres from the point to the strand's middle line.
  off: f32,
  /// Where along it the nearest of that line is: -1 and 1 its ends.
  along: f32,
  /// Metres across it, signed, and the unit vector that way.
  across: f32,
  side: vec2f,
  /// Its half width there, metres: it thins to a frayed point at each end.
  wide: f32,
}

/// The strand through the middle of a cell, \`to\` metres from that middle, its
/// lie, length, curl and thickness drawn from the cell's \`lot\`.
fn weedStrand(to: vec2f, lot: f32) -> Strand {
  let turn = 2.0 * SAND_PI * lot;
  let along = vec2f(cos(turn), sin(turn));
  let side = vec2f(-along.y, along.x);
  let reach = 0.012 + 0.02 * fract(lot * 41.3);
  let u = clamp(dot(to, along), -reach, reach);
  // A bend one way and a kink the other, so no two lie in the same arc.
  let curl = (fract(lot * 17.9) - 0.5) * 26.0;
  let kink = (fract(lot * 29.3) - 0.5) * 1800.0;
  let v =
    dot(to, side) - curl * (u * u - reach * reach * 0.3) - kink * u * u * u;
  let wide =
    (0.0005 + 0.0007 * fract(lot * 23.7)) * (0.2 + 0.8 * (1.0 - squared(
      u / reach,
    )));
  return Strand(length(vec2f(dot(to, along) - u, v)), u / reach, v, side, wide);
}

/// Shell fragments, a few pebbles and dried weed: sparse everywhere, gathered
/// along the wrack line.
fn sandLitter(xz: vec2f, h: f32, px: f32, sun: vec3f) -> Litter {
  var litter = Litter(0.0, vec3f(0.0), vec2f(0.0), 0.0, 1.0);
  // Past this nothing strewn on the beach is as wide as a pixel.
  if (px > 0.03) {
    return litter;
  }
  let lines = sandStrewn(xz, h);
  let strewn = lines.y;
  let edge = max(px, 0.0004);

  // Shell fragments: pale angular flakes a few millimetres across.
  if (px < 0.02) {
    let shell = nearestSpeck(xz / 0.045, SAND_SALT + 0x85u);
    if (shell.z < 0.1 + 0.85 * strewn) {
      let turn = 2.0 * SAND_PI * shell.w;
      let to = shell.xy * 0.045;
      let along = vec2f(cos(turn), sin(turn));
      let q = vec2f(dot(to, along), dot(to, vec2f(-along.y, along.x)));
      let radius = 0.0015 + 0.0045 * fract(shell.w * 31.7);
      let d = abs(q.x) + 1.7 * abs(q.y) - radius;
      let cover =
        (1.0 - smoothstep(-edge, edge, d)) * (1.0 - smoothstep(
          0.008,
          0.02,
          px,
        ));
      litter.cover = cover;
      litter.albedo =
        mix(
          vec3f(0.78, 0.74, 0.66),
          vec3f(0.62, 0.5, 0.42),
          fract(shell.w * 7.3),
        );
      litter.slope = 0.5 * along * sign(q.x);
      litter.gloss = 0.35;
    }
  }

  // Pebbles: a rounded stone and the long shadow a low sun gives it.
  let pebble = nearestSpeck(xz / 0.8, SAND_SALT + 0x89u);
  if (pebble.z < 0.03 + 0.3 * strewn) {
    let to = -pebble.xy * 0.8;
    let radius = 0.007 + 0.018 * fract(pebble.w * 13.1);
    let d = length(to);
    if (d < radius + edge) {
      let dome = sqrt(max(radius * radius - d * d, 1e-8));
      let cover =
        (1.0 - smoothstep(radius - edge, radius + edge, d)) * (1.0 - smoothstep(
          0.4,
          1.0,
          px / radius,
        ));
      let tone = 0.12 + 0.3 * fract(pebble.w * 91.7);
      litter.albedo = mix(litter.albedo, tone * vec3f(1.0, 0.95, 0.88), cover);
      litter.slope = mix(litter.slope, -0.7 * to / dome, cover);
      litter.gloss = mix(litter.gloss, 0.2, cover);
      litter.cover = max(litter.cover, cover);
    }
    let away = -normalize(sun.xz);
    let reach = 0.7 * radius * length(sun.xz) / sun.y;
    let t = clamp(dot(to, away) / reach, 0.0, 1.0);
    let off = length(to - away * reach * t) - radius * (1.0 - 0.7 * t);
    litter.sun =
      mix(
        smoothstep(-edge, edge + 0.004 * t, off),
        1.0,
        smoothstep(0.4, 1.0, px / radius),
      );
  }

  // Dried weed: dark curled strands, in clumps, along the wrack lines.
  if (px < 0.012 && lines.x > 0.03) {
    let clump =
      smoothstep(0.4, 0.62, noised(xz / 0.7, SAND_SALT + 0x8bu).x) * lines.x;
    let strand = nearestSpeck(xz / 0.03, SAND_SALT + 0x8du);
    if (strand.z < 0.9 * clump) {
      let to = -strand.xy * 0.03;
      let near = 1.0 - smoothstep(0.004, 0.012, px);
      let body = weedStrand(to, strand.w);
      // A strand thinner than a pixel covers only its share of it.
      let cover =
        (1.0 - smoothstep(body.wide, body.wide + edge, body.off))
          * min(1.0, 2.8 * body.wide / edge)
          * near;
      // Bleached straw to nearly black, and no one strand a single tone.
      let bleached = squared(fract(strand.w * 67.1));
      let tone =
        mix(
          vec3f(0.07, 0.05, 0.03),
          vec3f(0.3, 0.22, 0.11),
          bleached,
        ) * (0.8 + 0.3 * sin(9.0 * body.along + 40.0 * strand.w));
      litter.albedo = mix(litter.albedo, tone, cover);
      // Round in section, so the low sun lights one side of it.
      litter.slope =
        mix(
          litter.slope,
          -1.2 * body.side * clamp(body.across / body.wide, -1.0, 1.0),
          cover,
        );
      litter.gloss = mix(litter.gloss, 0.0, cover);
      litter.cover = max(litter.cover, cover);
      // Lying on the sand, it lays its shadow beside itself: the longer the
      // lower the sun, up to where the grains it falls across break it up.
      let toSun =
        normalize(sun.xz) * min(
          2.0 * body.wide * length(sun.xz) / sun.y,
          3.5 * body.wide + 0.001,
        );
      var shade = 0.0;
      for (var step = 1.0; step <= 3.0; step += 1.0) {
        let thrown = weedStrand(to + toSun * step / 3.0, strand.w);
        shade =
          max(
            shade,
            1.0 - smoothstep(
              thrown.wide,
              thrown.wide + edge + 0.0006 * step,
              thrown.off,
            ),
          );
      }
      litter.sun = min(litter.sun, 1.0 - 0.6 * shade * near * (1.0 - cover));
    }
  }
  return litter;
}
`,sI.f,sF.f,sD.f,s_.f),sC=(0,ey.K)("nature/shared/sand/sand-material",`
/// Metres over still water above which the sea is never asked: always dry.
const SWASH_TOP = 1.1;

/// How wet the sand is at \`xz\`, \`h\` metres over still water, at \`t\` seconds
/// into the hour: x how damp (1 soaked), y how much of a film of water still
/// stands on it (1 a mirror). The world says where its sea has lately lain;
/// the sand by the still waterline is damp whatever the waves do.
fn sandWetness(xz: vec2f, h: f32, t: f32) -> vec2f {
  if (h > SWASH_TOP) {
    return vec2f(0.0);
  }
  let shore = groundWetness(xz, t);
  return vec2f(max(shore.x, 1.0 - smoothstep(0.02, 0.2, h)), shore.y);
}

/// Sun on a rough, dusty surface that throws light back the way it came:
/// what a white face of it shows per unit of sunlight.
fn sandDiffuse(normal: vec3f, sun: vec3f, view: vec3f) -> f32 {
  let toSun = max(dot(normal, sun), 0.0);
  let toEye = max(dot(normal, view), 0.0);
  let around = dot(sun, view) - toSun * toEye;
  // At a low sun both angles graze, where the bare ratio runs away.
  let spread = select(1.0, max(max(toSun, toEye), 0.35), around > 0.0);
  let back = 0.3 * pow(max(dot(sun, view), 0.0), 6.0);
  return toSun * (max(0.75 + 0.35 * around / spread, 0.5) + back);
}

/// The sky's light on a face of the sand.
fn sandFill(normal: vec3f, sun: vec3f) -> vec3f {
  // The sky is brightest and warmest round the sun, so a face turned that way
  // stays the lighter one in shadow too; the rest of it, overhead, is bluer
  // than its mean.
  let sunward = max(dot(normal, normalize(vec3f(sun.x, 0.35, sun.z))), 0.0);
  return
    SKY_FILL * ((0.34 + 0.3 * normal.y) * vec3f(0.9, 0.96, 1.2) + 0.5
      * vec3f(1.3, 0.95, 0.62)
      * sunward);
}

/// What one pixel of sand has to be lit with.
struct SandPoint {
  /// The point in the world, and metres over still water of the shape under it.
  at: vec3f,
  h: f32,
  /// The walked-on shape's slope here.
  slope: vec2f,
  /// \`sandWetness\` here.
  wet: vec2f,
  /// Unit, from the point to the eye.
  view: vec3f,
  /// Metres of ground under a pixel: across the view and along the wind.
  px: f32,
  alongWind: f32,
  /// 1 in sun, 0 in shadow.
  sun: f32,
}

/// The light a pixel of sand sends to the eye.
fn sandLight(point: SandPoint, sun: vec3f) -> vec3f {
  let xz = point.at.xz;
  let hummocks = sandHummocks(xz, point.h);
  var slope = point.slope + hummocks.slope;

  // The ripples: drawn while a pixel resolves them, their average beyond.
  let drawn = 1.0 - smoothstep(0.2, 0.55, point.alongWind / RIPPLE_LENGTH);
  let dryness = sandDryness(point.h);
  var crest = 0.5;
  var stand = dryness * rippleSwathe(xz);
  var rippleSun = 1.0;
  if (drawn > 0.0) {
    let ripples = sandRipples(xz, point.h, sun);
    slope += drawn * ripples.relief.slope;
    crest = mix(crest, ripples.crest, drawn);
    stand = ripples.stand / RIPPLE_HEIGHT;
    rippleSun = ripples.sun;
  }
  let acrossSun = abs(dot(normalize(sun.xz), SAND_WIND));
  rippleSun = mix(1.0 - 0.42 * stand * acrossSun, rippleSun, drawn);

  var damp = 0.0;
  if (point.wet.x > 0.0) {
    damp =
      smoothstep(
        0.22,
        0.7,
        point.wet.x + 0.35 * (fbmd(xz / 0.35, SAND_SALT + 0x9bu, 3).x - 0.5),
      );
  }
  let film = point.wet.y;
  let grains = sandGrains(xz, point.px);
  let litter = sandLitter(xz, point.h, point.px, sun);
  slope += grains.slope * (1.0 - 0.6 * damp);
  slope = mix(slope, litter.slope, litter.cover);

  // Heavy dark grains gather in the troughs.
  var albedo =
    sandAlbedo(xz) * grains.tint * (1.0 - 0.16 * stand * (1.0 - crest));
  albedo = sandWetted(mix(albedo, litter.albedo, litter.cover), damp);

  let normal = normalize(vec3f(-slope.x, 1.0, -slope.y));
  let direct = SUN_LIGHT * (point.sun * rippleSun * litter.sun);
  let hollow = 1.0 - 0.16 * stand * (1.0 - crest);
  // Sunlit sand lights the shaded faces beside it, warm.
  let bounce =
    SUN_LIGHT * (point.sun * sun.y * 0.3) * DRY_SAND * (1.0 - 0.5 * normal.y);
  var light =
    albedo * (direct * sandDiffuse(normal, sun, point.view) + (sandFill(
      normal,
      sun,
    ) + bounce) * hollow);

  let half = normalize(sun + point.view);
  let dry = 1.0 - damp;
  // Dry quartz throws a broad sheen forward, toward an eye facing the sun.
  let toHalf = max(dot(normal, half), 0.0);
  let sheenLobe =
    0.09 / (SAND_PI * pow(toHalf * toHalf * (0.09 - 1.0) + 1.0, 2.0));
  let grazing = pow(1.0 - max(dot(point.view, half), 0.0), 5.0);
  light +=
    direct
      * dry
      * max(dot(normal, sun), 0.0)
      * (0.04 + 0.96 * grazing)
      * sheenLobe
      * 0.6;
  // Quartz lets a low sun through: seen against it, dry sand glows the sun's
  // colour, most where the eye grazes the ground along the sun's bearing.
  let sunward = max(-dot(normalize(point.view.xz), normalize(sun.xz)), 0.0);
  let through = pow(sunward, 1.5) * pow(1.0 - max(point.view.y, 0.0), 2.0);
  light +=
    direct
      * vec3f(0.8, 0.78, 0.5)
      * (0.17 * dry * through * (0.4 + 0.6 * crest));
  // Glints are a thing of the sand at one's feet and of the sun's own
  // bearing: further off, or to the side, a pixel holds only their average.
  let glints =
    (1.0 - smoothstep(0.0035, 0.009, point.px)) * smoothstep(
      0.55,
      0.9,
      sunward,
    );
  if (glints > 0.0) {
    let white = mix(direct, vec3f(dot(direct, vec3f(0.3, 0.5, 0.2))), 0.6);
    light +=
      white * dry * dry * 3.0 * glints * sandGlint(xz, normal, half, point.px);
  }
  light +=
    direct
      * litter.cover
      * litter.gloss
      * pow(max(dot(normal, half), 0.0), 60.0);

  // Wet sand: a sheen where it is soaked, the sky's mirror where water stands.
  if (damp > 0.0) {
    let level = point.slope + 0.3 * hummocks.slope;
    let flat = normalize(vec3f(-level.x, 1.0, -level.y));
    let lying = normalize(mix(normal, flat, 0.55 + 0.45 * film));
    // How much it mirrors goes by the lie of the sand, not of each grain.
    let facing = max(dot(flat, point.view), 0.0);
    let fresnel = 0.02 + 0.98 * pow(1.0 - facing, 5.0);
    // Even under a film the grains show through it, so the sun's mirror
    // image is a broad path of glare and not a disc.
    let rough = mix(0.24, 0.1, film);
    // Seen at a graze, the faces that would mirror the ground hide behind
    // their neighbours: what shows is the sky just over the horizon.
    let bounced = reflect(-point.view, lying);
    let mirrored =
      skyRadiance(
        normalize(vec3f(bounced.x, max(bounced.y, 0.04), bounced.z)),
        6.0 * rough,
      );
    let a2 = rough * rough * rough * rough;
    let nh = max(dot(lying, half), 0.0);
    let lobe = a2 / (SAND_PI * pow(nh * nh * (a2 - 1.0) + 1.0, 2.0));
    let glare =
      min(direct * (SAND_PI / 4.0) * lobe / max(facing, 0.05), vec3f(60.0));
    let sheen = fresnel * mix(0.9 * damp, 1.0, film);
    light =
      mix(light, mirrored, sheen) + sheen * glare * max(dot(lying, sun), 0.0);
  }
  return light;
}
`,sh,sf.f,sg.c,sN.f,sG,sF.f,sD.f,s_.f);var sW=e.i(981761);let sP={spokes:384,rings:500,inner:.4,growth:1.014},sH=(0,ey.K)("sand/sand-mesh-numbers",`
const SAND_SPOKES = ${String(sP.spokes)}u;
/// The angle between neighbouring spokes, radians.
const SAND_SPOKE_TURN = ${(0,ey.W)(2*Math.PI/sP.spokes)};
const SAND_INNER = ${(0,ey.W)(sP.inner)};
const SAND_GROWTH = ${(0,ey.W)(sP.growth)};
/// \`log(SAND_GROWTH)\`: a ring's spacing over its radius plus \`SAND_INNER\`.
const SAND_GROWTH_LOG = ${(0,ey.W)(Math.log(sP.growth))};
`),sq=(0,ey.K)("cube/widgets/outdoors/surface/sand/lib/sand-shader",`
/// Metres under still water below which the sea always covers the sand from
/// an eye over the still sea.
const SAND_SUNK = 0.9;

struct SandVertex {
  @builtin(position) clip: vec4f,
  @location(0) at: vec3f,
  /// x metres over still water of the walked-on shape, yz its slope.
  @location(1) shape: vec3f,
}

@vertex
fn vertexMain(@builtin(vertex_index) index: u32) -> SandVertex {
  let ring = f32(index / SAND_SPOKES);
  let bearing = f32(index % SAND_SPOKES) * SAND_SPOKE_TURN;
  let radius = SAND_INNER * (pow(SAND_GROWTH, ring) - 1.0);
  let xz = frame.eye.xz + radius * vec2f(cos(bearing), sin(bearing));
  let h = islandHeight(xz);
  let reach = 0.04 + 0.01 * radius;
  let slope =
    vec2f(
      islandHeight(xz + vec2f(reach, 0.0)) - h,
      islandHeight(xz + vec2f(0.0, reach)) - h,
    ) / reach;

  // The small relief lifts the mesh only where its triangles are finer than it.
  let spacing = (radius + SAND_INNER) * SAND_GROWTH_LOG;
  var lift =
    sandHummocks(xz, h).height * (1.0 - smoothstep(0.04, 0.12, spacing));
  let fine =
    1.0 - smoothstep(RIPPLE_LENGTH / 9.0, RIPPLE_LENGTH / 4.0, spacing);
  if (fine > 0.0) {
    lift += fine * sandRipples(xz, h, frame.sun.xyz).relief.height;
  }

  var out: SandVertex;
  out.at = vec3f(xz.x, h + lift, xz.y);
  out.shape = vec3f(h, slope);
  out.clip = clipOf(out.at);
  return out;
}

@fragment
fn fragmentMain(in: SandVertex) -> Scene {
  let acrossX = dpdx(in.at.xz);
  let acrossY = dpdy(in.at.xz);
  let drowned = frame.eye.y <= 0.0;
  if (in.shape.x < -SAND_SUNK && !drowned) {
    discard;
  }
  let wind = SAND_WIND;
  let toEye = frame.eye.xyz - in.at;
  let far = length(toEye);
  var point: SandPoint;
  point.at = in.at;
  point.h = in.shape.x;
  point.slope = in.shape.yz;
  // A swash sheet's edge is sharper than a triangle is small, so the sea is
  // asked at each pixel.
  point.wet = vec2f(select(0.0, 1.0, in.shape.x < 0.0));
  if (in.shape.x > -0.3 && in.shape.x < SWASH_TOP) {
    point.wet = sandWetness(in.at.xz, in.shape.x, frame.clock.x);
  }
  point.view = toEye / far;
  point.px = sqrt(length(acrossX) * length(acrossY));
  point.alongWind = abs(dot(acrossX, wind)) + abs(dot(acrossY, wind));
  // The shadow's edge rides the hummocks the mesh is too coarse to carry.
  let lifted = in.shape.x + sandHummocks(in.at.xz, in.shape.x).height;
  point.sun = cubeShadow(vec3f(in.at.x, max(in.at.y, lifted), in.at.z));
  let shown = sandLight(point, frame.sun.xyz);
  if (drowned) {
    let wetted = shown * kept(-in.at.y);
    return lit(throughWater(wetted, underStill(frame.eye.xyz, in.at)), far);
  }
  return lit(aerial(shown, -point.view, far), far);
}
`,sa.f,sR,eG,ss.u,so.f,sO,sE.f,sW.f,sC,sH,sF.f,sD.f);var sU=eo;let sB=["side","top","underside","reveal","stile","rung"],s$=eH.G*eH.H,sj=[[0,1,2],[1,2,0],[2,0,1]],sK=(0,U.D)("0"),{salt:sY}=(0,B.P)(B.F.struct({salt:B.F.uniform(0,0x80000000)}),e=>sK(`cube/shell/${e}`)),sX=(0,ey.K)("shell/salt",`
const SHELL_SALT = ${Math.floor(sY)}u;
`),sV=(0,ey.K)("cube/widgets/outdoors/surface/shell/lib/shell-material",`
const TURN = 6.2831853;
const HOUR = 3600.0;
/// What the sand shows of the evening, as a face looking down at it gathers
/// it.
const SAND_LIGHT = vec3f(0.72, 0.6, 0.44) * (SUN_LIGHT * SUN_DIR.y + SKY_FILL);

/// What a ray leaving the cube along \`dir\` shows, blurred by \`lod\`: the sky,
/// and under the horizon the sea and the sand.
fn surround(dir: vec3f, lod: f32) -> vec3f {
  let up = normalize(vec3f(dir.x, abs(dir.y) + 0.01, dir.z));
  let sky = skyRadiance(up, lod);
  let sea = sky * 0.45 + vec3f(0.02, 0.05, 0.07);
  let ground = mix(sea, SAND_LIGHT, smoothstep(0.04, 0.3, -dir.y));
  return mix(sky, ground, smoothstep(-0.01, 0.02 + 0.02 * lod, -dir.y));
}

/// \`light\` as the shell gives it back: a low sun and gold sand warm it a
/// little, where their colour taken whole would turn black and grey brown.
fn cooled(light: vec3f) -> vec3f {
  let level = dot(light, vec3f(0.2126, 0.7152, 0.0722));
  return mix(light, level * vec3f(0.95, 1.0, 1.07), 0.8);
}

struct Band {
  /// 1 in a near-black band, 0 in a grey one, between where they blur.
  dark: f32,
  /// How much of the point is the line between two bands.
  line: f32,
  /// Which band, the first 0, and how tall it is, in \`share\`.
  level: f32,
  tall: f32,
  /// 0 where bands are told apart, 1 where a pixel holds several.
  blurred: f32,
}

/// The floors as bands on a face, each half the one before: \`share\` runs from
/// 1 at the first band's start to 0, where they are too many to tell apart.
fn bandAt(share: f32, pixel: f32) -> Band {
  let r = clamp(share, 1e-5, 1.0);
  let level = floor(-log2(r));
  let size = exp2(-level);
  let tall = 0.5 * size;
  let within = (size - r) / tall;
  let blurred = smoothstep(0.3, 1.4, pixel / tall);
  let odd = level - 2.0 * floor(0.5 * level);
  // The line between two bands is 12 mm wide, a share of the cube's 5 m.
  let wide = min(0.0024, 0.1 * tall);
  let edge = min(within, 1.0 - within) * tall;
  let line = 1.0 - smoothstep(wide - pixel, wide + pixel, edge);
  return
    Band(
      mix(1.0 - odd, 0.5, blurred),
      mix(line, 0.3, blurred),
      level,
      tall,
      blurred,
    );
}

/// A sparse lattice of small lights \`cell\` metres apart at \`at\`, each
/// coming and going on a beat of its own.
fn lattice(at: vec2f, cell: f32, salt: u32, pixel: f32) -> f32 {
  let p = at / cell;
  let home = vec2i(floor(p));
  let h = cellHash(home, salt);
  let on = step(0.62, unitOf(h));
  // One in some thirty is a bright one.
  let bright = 1.0 + 6.0 * step(0.965, unitOf(mix32(h + 41u)));
  let off = fract(p) - 0.5;
  let beats = 300.0 + floor(unitOf(mix32(h + 13u)) * 600.0);
  let lit =
    0.5 + 0.5 * cos(
      TURN * (beats * frame.clock.x / HOUR + unitOf(mix32(h + 29u))),
    );
  let size = max(0.02, pixel / cell);
  return
    on
      * bright
      * lit
      * lit
      * (0.02 * 0.02)
      / (size * size)
      * (1.0 - smoothstep(0.0, size, length(off)));
}

struct Face {
  /// The point, the way its face looks, and the unit way to the eye.
  world: vec3f,
  normal: vec3f,
  toEye: vec3f,
  /// The point on its face, in metres, and that face's axes in the world.
  on: vec2f,
  along: vec3f,
  down: vec3f,
  /// How wide a pixel is there, in metres.
  pixel: f32,
  /// How much of the sun reaches it.
  sun: f32,
}

/// The light of a point of the shell's material in band \`band\`; \`depth\`
/// is how many layers of lights stand under its surface where it is black,
/// \`glance\` how much of a mirror it is seen along itself.
fn shellFace(f: Face, band: Band, depth: i32, glance: f32) -> vec3f {
  let facing = dot(f.normal, f.toEye);
  let grazing = pow(1.0 - clamp(facing, 0.0, 1.0), 5.0);
  let towards = max(dot(f.normal, SUN_DIR), 0.0);
  let sunlit = step(0.0, dot(f.normal, SUN_DIR)) * f.sun;

  // The colour of the grey, the black and the line between two bands.
  let base =
    mix(vec3f(0.012, 0.0132, 0.0152), vec3f(0.008, 0.009, 0.011), band.dark);
  let albedo = mix(base, vec3f(0.05, 0.052, 0.058), band.line);
  let fill =
    SKY_FILL * (0.5 + 0.5 * f.normal.y) + SAND_LIGHT * (0.5 - 0.5 * f.normal.y);
  let sunLight = mix(cooled(SUN_LIGHT), SUN_LIGHT, band.dark);
  var light = albedo * (sunLight * towards * f.sun + fill);

  // The mirror in it: sharp in the black, a satin blur in the grey, with a faint
  // cool sheen where a face that mirrors is seen along itself.
  let mirror = mix(0.11, 0.06, band.dark);
  let share = mirror + max(glance - mirror, 0.0) * grazing;
  let blur = mix(3.2, 0.4, band.dark);
  let film =
    vec3f(0.86, 0.97, 1.1) + 0.06 * cos(
      TURN * (vec3f(0.0, 0.33, 0.67)
        + 1.3 * (1.0 - facing)
        + 0.11 * band.level),
    );
  let tint =
    mix(
      vec3f(1.0),
      film,
      0.3 * smoothstep(0.1, 0.5, glance) * (1.0 - facing) * (1.0 - facing),
    );
  let mirrored = surround(reflect(-f.toEye, f.normal), blur);
  // Cooled in the black too: gold sand mirrored whole would turn it brown.
  light += cooled(mirrored) * share * tint;

  // The sun's own sheen on the brushed grey, drawn out down the face.
  let mid = normalize(SUN_DIR + f.toEye);
  let across = dot(mid, f.along);
  let sheen =
    pow(max(1.0 - across * across, 0.0), 400.0) * pow(
      max(dot(f.normal, mid), 0.0),
      24.0,
    );
  let skim = pow(1.0 - max(dot(mid, f.toEye), 0.0), 5.0);
  light +=
    sunLight
      * sunlit
      * (1.0 - band.dark)
      * sheen
      * (0.03 + 0.97 * skim)
      * 0.8
      * tint;

  // The lights under the black, each layer deeper and farther apart.
  let slide =
    vec2f(dot(f.toEye, f.along), dot(f.toEye, f.down)) / max(facing, 0.2);
  let metres = band.tall * 5.0;
  var under = 0.0;
  for (var layer = 0; layer < depth; layer++) {
    let deep = f32(layer + 1);
    let cell = max(0.25 * metres, 0.02) * (0.6 + 0.4 * deep);
    under +=
      lattice(
        f.on - slide * cell * (0.4 + 0.8 * f32(layer)),
        cell,
        SHELL_SALT + 71u + u32(layer),
        f.pixel,
      ) / deep;
  }
  light +=
    vec3f(0.62, 0.84, 1.0)
      * under
      * (0.6 + 0.5 * f32(depth))
      * band.dark
      * (1.0 - band.blurred)
      * (1.0 - band.line);

  // The lines' own light, a beat of it running down the floors each minute.
  let beat =
    0.5 + 0.5 * cos(TURN * (60.0 * frame.clock.x / HOUR - 0.125 * band.level));
  light += vec3f(0.5, 0.78, 1.0) * band.line * (0.45 + 1.4 * pow(beat, 6.0));
  return light;
}
`,ss.u,sf.f,sg.c,sI.f,sX),sZ=e=>(sB.indexOf(e)-.5).toFixed(1),sQ=(0,ey.K)("shell/shader-numbers",`
const SHELL_TOP_FROM = ${sZ("top")};
const SHELL_UNDERSIDE_FROM = ${sZ("underside")};
const SHELL_REVEAL_FROM = ${sZ("reveal")};
const SHELL_STILE_FROM = ${sZ("stile")};
const SHELL_RUNG_FROM = ${sZ("rung")};
`),sJ=(0,ey.K)("cube/widgets/outdoors/surface/shell/lib/shell-shader",`
/// The ladder's wood where the weather has left it brown, and where the sun
/// has bleached it silver.
const WOOD_BROWN = vec3f(0.13, 0.092, 0.06);
const WOOD_SILVER = vec3f(0.19, 0.186, 0.178);

struct ShellVertex {
  @location(0) at: vec3f,
  @location(1) facing: vec3f,
  @location(2) on: vec2f,
  @location(3) kind: f32,
}

struct ShellSeen {
  @builtin(position) clip: vec4f,
  @location(0) world: vec3f,
  @location(1) facing: vec3f,
  @location(2) on: vec2f,
  @location(3) @interpolate(flat) kind: f32,
}

@vertex
fn vertexMain(v: ShellVertex) -> ShellSeen {
  // A ladder that is gone is drawn nowhere: its triangles close to a point.
  let gone = v.kind > SHELL_STILE_FROM && cubeState.ladder.x < 0.5;
  let clip = select(clipOf(v.at), vec4f(0.0), gone);
  return ShellSeen(clip, v.at, v.facing, v.on, v.kind);
}

/// How far in from a cap's edge a point of it is: 1 at the edge, 0 at the
/// middle.
fn outward(on: vec2f) -> f32 {
  let off = abs(on / CUBE_METRES - 0.5) * 2.0;
  return max(off.x, off.y);
}

/// The ladder's wood at \`grain\`, metres along a member and round it:
/// its colour there, weathered grey-brown, the grain running along, split
/// by drying checks and carrying the odd knot. \`worn\` is how much hands
/// and feet have rubbed the place smooth and pale.
fn wood(grain: vec2f, worn: f32) -> vec3f {
  // The grain wanders a little from straight, as the tree grew.
  let wander = 0.004 * valueNoise(grain * vec2f(2.5, 9.0), SHELL_SALT + 81u);
  let fibre =
    fbm(vec2f(grain.x * 6.0, (grain.y + wander) * 330.0), SHELL_SALT + 82u, 3);
  let ring =
    0.5 + 0.5 * cos(
      TURN * ((grain.y + wander) * 95.0 + 2.0 * valueNoise(
        grain * vec2f(1.3, 40.0),
        SHELL_SALT + 83u,
      )),
    );
  let bleached = fbm(grain * vec2f(1.7, 30.0), SHELL_SALT + 84u, 3);
  let check =
    smoothstep(
      0.86,
      0.93,
      valueNoise(
        vec2f(grain.x * 3.0, (grain.y + wander) * 260.0),
        SHELL_SALT + 85u,
      ),
    ) * smoothstep(
      0.35,
      0.6,
      valueNoise(grain * vec2f(4.0, 12.0), SHELL_SALT + 86u),
    );
  let knot =
    1.0 - smoothstep(
      0.0,
      0.12,
      worley(grain * vec2f(4.5, 55.0), SHELL_SALT + 87u).x,
    );
  let silver = clamp(0.35 + 0.9 * bleached + 0.4 * worn, 0.0, 1.0);
  var colour = mix(WOOD_BROWN, WOOD_SILVER, silver);
  colour *= 0.5 + 0.45 * fibre + 0.3 * ring * (1.0 - 0.6 * worn);
  colour = mix(colour, WOOD_BROWN * 0.35, 0.8 * knot);
  return colour * (1.0 - 0.75 * check * (1.0 - worn));
}

@fragment
fn fragmentMain(s: ShellSeen) -> Scene {
  let flat = normalize(s.facing);
  var normal = flat;
  let metres = metresTo(s.world);
  let toEye = (frame.eye.xyz - s.world) / metres;
  let pixel = max(length(fwidth(s.world)), 1e-4);
  // A face seen from behind is the inside of the shell, which the rooms are.
  if (dot(flat, toEye) < 0.0) {
    discard;
  }
  var light: vec3f;

  if (s.kind > SHELL_STILE_FROM) {
    // The ladder: its grain runs up a stile and along a rung.
    let off = s.world - LADDER_FOOT;
    let up = dot(off, LADDER_UP);
    let across = dot(off, LADDER_ACROSS);
    let out = dot(off, LADDER_OUT);
    let isRung = s.kind > SHELL_RUNG_FROM;
    var grain: vec2f;
    var worn = 0.0;
    if (isRung) {
      // A rung is a round bar: lit as one, and worn where it is stepped on.
      let step = round((up - LADDER_RUNGS.x) / LADDER_SIZE.w);
      let spoke = vec2f(up - LADDER_RUNGS.x - step * LADDER_SIZE.w, out);
      normal = normalize(LADDER_UP * spoke.x + LADDER_OUT * spoke.y);
      let turn = atan2(spoke.y, spoke.x);
      grain =
        vec2f(across + 7.0 * step, 0.5 * LADDER_RUNGS.z * turn + 0.31 * step);
      worn =
        (1.0 - smoothstep(0.05, 0.16, abs(across))) * smoothstep(
          -0.3,
          0.6,
          cos(turn),
        );
    } else {
      // A stile's four faces are four cuts of one piece: each its own way
      // through the grain, the two stiles two pieces.
      let side = sign(across);
      let through = dot(abs(flat), abs(LADDER_ACROSS));
      grain =
        vec2f(
          up + 11.0 * side,
          mix(across, out, through) + 0.07 * through + 0.19 * side,
        );
      // Hands have rubbed the stiles' edges where a climber holds them.
      worn = 0.35 * smoothstep(0.5, 2.5, up) * (1.0 - through);
    }
    let albedo = wood(grain, worn);
    let sun = cubeShadow(s.world + normal * 0.004);
    let towards = max(dot(normal, SUN_DIR), 0.0);
    let fill =
      SKY_FILL * (0.5 + 0.5 * normal.y) + SAND_LIGHT * (0.5 - 0.5 * normal.y);
    // Rubbed wood takes a dull polish, which the low sun finds.
    let mid = normalize(SUN_DIR + toEye);
    let polish = 0.05 * worn * pow(max(dot(normal, mid), 0.0), 30.0);
    light =
      albedo * (SUN_LIGHT * towards * sun + fill) + SUN_LIGHT * sun * polish;
  } else {
    let sun = cubeShadow(s.world + normal * 0.004);
    var face =
      Face(
        s.world,
        normal,
        toEye,
        s.on,
        cross(vec3f(0.0, -1.0, 0.0), normal),
        vec3f(0.0, -1.0, 0.0),
        pixel,
        sun,
      );
    var band: Band;
    var depth = 2;
    var glance = 0.5;
    var bounce = vec3f(0.0);
    if (s.kind > SHELL_REVEAL_FROM) {
      // The reveal: the grey all the way through the wall.
      band = Band(0.0, 0.0, 1.0, 1.0, 0.0);
      face.along = vec3f(0.0, 0.0, 1.0);
      face.down = vec3f(-1.0, 0.0, 0.0);
    } else if (s.kind > SHELL_UNDERSIDE_FROM) {
      // The underside: the floors go on outward from its middle, over a
      // well of lights.
      let pixelShare = pixel / (0.5 * CUBE_METRES);
      band = bandAt(1.0 - outward(s.on), pixelShare);
      band.dark = mix(1.0, band.dark, 0.35);
      // Its lines are for whoever looks up at it; seen along it from the
      // beach they would run together, so only its rim is lit there.
      let rim = smoothstep(0.98, 0.988, outward(s.on));
      band.line =
        max(band.line * smoothstep(0.08, 0.35, dot(normal, toEye)), rim);
      face.along = vec3f(1.0, 0.0, 0.0);
      face.down = vec3f(0.0, 0.0, 1.0);
      depth = 5;
      // Seen from the beach it is all glance: left a mirror, it would show
      // the sand as bright as the gap under it.
      glance = 0.1;
      // Toward its edges it faces the sand the sun still reaches, which
      // lights it from below.
      bounce =
        cooled(SAND_LIGHT) * 0.035 * smoothstep(0.55, 1.0, outward(s.on));
    } else if (s.kind > SHELL_TOP_FROM) {
      // The top: the first floor's black folds over the edge, and the rest
      // halve inward to the middle.
      band = bandAt(outward(s.on), pixel / (0.5 * CUBE_METRES));
      face.along = vec3f(0.0, 0.0, 1.0);
      face.down = vec3f(1.0, 0.0, 0.0);
    } else {
      band = bandAt(1.0 - s.on.y / CUBE_METRES, pixel / CUBE_METRES);
    }
    light = shellFace(face, band, depth, glance) + bounce;
  }
  return lit(aerial(light, -toEye, metres), metres);
}
`,so.f,ss.u,sO,sS,eV,e5,sR,sa.f,sg.c,sI.f,sV,sX,sQ),s0={seam:[so.f,sf.f,sa.f,sl.f,eG,tl,sR],sky:[sT],skyClouds:[su.f],sand:[sq],shell:[sJ],sea:[si.f]},s2=[sv(sc.f,`
fn groundHeight(xz: vec2f) -> f32 {
  return islandHeight(xz);
}

fn groundRise(xz: vec2f) -> vec2f {
  return shoreRise(xz);
}
`,eG,tl),sv(sh,`
fn groundWetness(xz: vec2f, t: f32) -> vec2f {
  return shoreWetness(xz, t);
}
`,to),sv(sd.f,`
fn seaLevel(xz: vec2f, t: f32) -> f32 {
  return waterLevel(xz, t);
}

fn shoreCusp(xz: vec2f) -> f32 {
  return cuspAt(xz);
}
`,tl,e9),sv(sm.f,`
fn sunShadow(p: vec3f) -> f32 {
  return cubeShadow(p);
}
`,sR)];async function s1(e){let{messages:t}=await e.getCompilationInfo(),r=t.filter(({type:e})=>"error"===e);return 0===r.length?null:r.map(({lineNum:e,linePos:t,message:r})=>`${String(e)}:${String(t)} ${r}`).join("; ")}async function s3(e,t,r){let a=e.createShaderModule({label:t,code:r}),l=await s1(a);if(null!==l)throw Error(`${t}: ${l}`);return a}let s5=["sky","sand","shell","sea"],s4=async({device:e,shader:t,pipeline:r})=>{let a=function(){let{spokes:e,rings:t}=sP,r=new Uint32Array((t-1)*e*6),a=0;for(let l=0;l<t-1;l+=1)for(let t=0;t<e;t+=1){let s=l*e+t,o=l*e+(t+1)%e,n=s+e,i=o+e;r.set([s,n,i,s,i,o],a),a+=6}return r}(),l=e.createBuffer({label:"sand indices",size:a.byteLength,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST});e.queue.writeBuffer(l,0,a);let s=await r({label:"sand",module:await t("sand",[sq]),depth:"solid",cullMode:"none"});return{draw(e){e.setPipeline(s),e.setIndexBuffer(l,"uint32"),e.drawIndexed(a.length)},dispose(){l.destroy()}}};e.i(615666);var s6=e.i(89430),s8=e.i(124498),s7=e.i(556284);let s9=2*Math.PI;function oe({inverse:e,eye:t},r,a){let[l=0,s=0,o=0,n=1]=[0,1,2,3].map(t=>r*(e[t]??0)+a*(e[4+t]??0)+.5*(e[8+t]??0)+(e[12+t]??0));return[l/n-t[0],s/n-t[1],o/n-t[2]]}let ot=async({device:e,shader:t,pipeline:r})=>{let a=(0,s6.f)(e,s7.s),l=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX,buffer:{}},{binding:1,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,sampler:{}},...[2,3,4].map(e=>({binding:e,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,texture:{viewDimension:"2d-array"}}))]}),s=await r({label:"sea",module:await t("sea",s0.sea),depth:"solid",vertex:"seaVertex",fragment:"seaFragment",groups:[l],cullMode:"none"}),o=new Float32Array(4),n=e.createBuffer({size:o.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),i=function(){let e=new Uint32Array((s8.L-1)*s8.Q*6),t=s8.Q+1,r=0;for(let a=0;a<s8.L-1;a+=1)for(let l=0;l<s8.Q;l+=1){let s=a*t+l,o=s+t;e.set([s,s+1,o,s+1,o+1,o],r),r+=6}return e}(),f=e.createBuffer({size:i.byteLength,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST});e.queue.writeBuffer(f,0,i);let u=e.createBindGroup({layout:l,entries:[{binding:0,resource:{buffer:n}},{binding:1,resource:e.createSampler({addressModeU:"repeat",addressModeV:"repeat",magFilter:"linear",minFilter:"linear",mipmapFilter:"linear",maxAnisotropy:16})},{binding:2,resource:a.shift},{binding:3,resource:a.slope},{binding:4,resource:a.moment}]});return{prepare:(t,r)=>{a.run(t,r);let{yaw:l,sector:s}=function(e){let[t,,r]=oe(e,0,0),a=Math.atan2(r,t),l=0;for(let t=0;t<9;t+=1){let r=2*t/8-1;for(let[t,s]of[[-1,r],[1,r],[r,-1],[r,1]]){let[r,o,n]=oe(e,t,s);o>.05*Math.hypot(r,n)||(l=Math.max(l,Math.abs(b(Math.atan2(n,r)-a))))}}let s=2*l*1.15;return{yaw:a,sector:s>.7*s9?s9:s}}(r),i=s/s8.Q;o.set([Math.round(l/i)*i,s]),e.queue.writeBuffer(n,0,o)},draw:e=>{e.setPipeline(s),e.setBindGroup(1,u),e.setIndexBuffer(f,"uint32"),e.drawIndexed(i.length)},dispose:()=>{a.dispose(),n.destroy(),f.destroy()}}},or=[3,3,2,1],oa={1:"float32",2:"float32x2",3:"float32x3"},ol=Float32Array.BYTES_PER_ELEMENT,os="rgba16float",oo={sky:async({device:e,layout:t,group:r,shader:a,pipeline:l})=>{let s=await a("sky clouds",s0.skyClouds),o=await e.createRenderPipelineAsync({label:"sky clouds",layout:e.createPipelineLayout({bindGroupLayouts:[t]}),vertex:{module:s,entryPoint:"cloudVertex"},fragment:{module:s,entryPoint:"cloudFragment",targets:[{format:os}]}}),n=e.createBindGroupLayout({label:"sky backdrop clouds",entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}}]}),i=e.createSampler({magFilter:"linear",minFilter:"linear"}),f=await l({label:"sky",module:await a("sky",s0.sky),depth:"backdrop",vertex:"backdropVertex",groups:[n]}),u=null;return{prepare(t,a,l){let s=t.beginRenderPass({label:"sky clouds",colorAttachments:[{view:((t,r)=>{let a=Math.max(1,Math.ceil(t.width/4/r)),l=Math.max(1,Math.ceil(t.height/4/r));if(u?.width===a&&u.height===l)return u;u?.sky.destroy();let s=e.createTexture({label:"sky clouds",size:[a,l],format:os,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING});return u={width:a,height:l,sky:s,group:e.createBindGroup({layout:n,entries:[{binding:0,resource:s.createView()},{binding:1,resource:i}]})}})(a,l).sky.createView(),loadOp:"clear",storeOp:"store"}]});s.setPipeline(o),s.setBindGroup(0,r),s.draw(3),s.end()},draw(e){null!==u&&(e.setPipeline(f),e.setBindGroup(1,u.group),e.draw(3))},dispose(){u?.sky.destroy()}}},sand:s4,shell:async({device:e,shader:t,pipeline:r})=>{let a,l,s,o=new Float32Array([...function(){let{min:e,max:t}=ej,[r,a]=[t[0]-e[0],t[1]-e[1]],l=[0,-a,0],s=(e,t)=>({corner:e,u:t,v:l,onFace:[0,0],kind:"side"}),o={from:eK.min[2]-e[2],to:eK.max[2]-e[2],head:t[1]-eK.max[1],sill:t[1]-eK.min[1]},n=(r,a,l,s)=>({corner:[t[0],t[1]-l,e[2]+r],u:[0,0,a-r],v:[0,l-s,0],onFace:[r,l],kind:"side"});return[s([e[0],t[1],t[2]],[0,0,-r]),s([t[0],t[1],t[2]],[-r,0,0]),s([e[0],t[1],e[2]],[r,0,0]),n(0,o.from,0,a),n(o.to,r,0,a),n(o.from,o.to,0,o.head),n(o.from,o.to,o.sill,a)]}(),...function(){let{min:e,max:t}=ej,r=t[0]-e[0];return[{corner:[e[0],t[1],e[2]],u:[0,0,r],v:[r,0,0],onFace:[0,0],kind:"top"},{corner:[e[0],e[1],e[2]],u:[r,0,0],v:[0,0,r],onFace:[0,0],kind:"underside"}]}(),...function(){let{min:e,max:t}=eK,[r,a]=[t[1]-e[1],t[2]-e[2]],l=[-s$,0,0],s=ej.max[0];return[{corner:[s,e[1],e[2]],u:[0,r,0],v:l,onFace:[0,0],kind:"reveal"},{corner:[s,e[1],t[2]],u:l,v:[0,r,0],onFace:[0,0],kind:"reveal"},{corner:[s,t[1],e[2]],u:[0,0,a],v:l,onFace:[0,0],kind:"reveal"}]}(),...(a=(0,sU.g)(e0.foot,e2,e0.length/2),[...[-1,1].flatMap(e=>{var t,r;return t=(0,sU.g)(a,e1,e*e0.wide/2),r=[(0,sU.F)(e2,e0.length/2),(0,sU.F)(e1,e0.stile.across/2),(0,sU.F)(e3,e0.stile.through/2)],sj.flatMap(([e,a,l])=>[1,-1].map(s=>{let o=(0,sU.g)(t,r[e],s),[n,i]=s>0?[r[a],r[l]]:[r[l],r[a]];return{corner:(0,sU.g)((0,sU.g)(o,n,-1),i,-1),u:(0,sU.F)(n,2),v:(0,sU.F)(i,2),onFace:[0,0],kind:"stile"}}))}),...e0.rungs.flatMap(e=>{let t,r,a;return t=e0.rung.tall/2,r=e=>{let r=e/8*2*Math.PI;return(0,sU.g)((0,sU.F)(e2,t*Math.cos(r)),e3,t*Math.sin(r))},a=(0,sU.g)(e,e1,-e0.wide/2),Array.from({length:8},(e,t)=>{let l=r(t);return{corner:(0,sU.g)(a,l),u:(0,sU.F)(e1,e0.wide),v:(0,sU.g)(r(t+1),l,-1),onFace:[0,0],kind:"rung"}})})])].flatMap(e=>(function({corner:e,u:t,v:r,onFace:a,kind:l}){let[s,o,n]=(0,sU.t)(t,r),i=Math.hypot(s,o,n),[f,u]=[Math.hypot(...t),Math.hypot(...r)],c=sB.indexOf(l);return[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]].flatMap(([l,h])=>[...(0,sU.g)((0,sU.g)(e,t,l),r,h),s/i,o/i,n/i,a[0]+l*f,a[1]+h*u,c])})(e))),n=e.createBuffer({label:"shell vertices",size:o.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST});e.queue.writeBuffer(n,0,o);let i=await r({label:"shell",module:await t("shell",s0.shell),depth:"solid",buffers:[(l=0,s=or.map((e,t)=>{let r={shaderLocation:t,offset:l,format:oa[e]};return l+=e*ol,r}),{arrayStride:9*ol,attributes:s})],cullMode:"none"});return{draw:e=>{e.setPipeline(i),e.setVertexBuffer(0,n),e.draw(o.length/9)},dispose:()=>{n.destroy()}}},sea:ot},on=s5.filter(e=>"sea"!==e),oi=s5.filter(e=>"sea"===e);async function of(e,{targets:t,depthFormat:r}){let a=e.createBuffer({size:4*ss.c,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),l=e.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),s=[a,l],o=e.createBindGroupLayout({entries:s.map((e,t)=>({binding:t,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{}}))}),n=e.createBindGroup({layout:o,entries:s.map((e,t)=>({binding:t,resource:{buffer:e}}))}),i={device:e,layout:o,group:n,shader:async(t,r)=>{let a,l,s,o;return s3(e,`The outdoor ${t} shader`,`diagnostic(off, derivative_uniformity);
${(a=new Map(s2.map(e=>[e.id,e])),l=new Map,s=new Set,o=e=>{let t=l.get(e);if(void 0!==t)return t;if(sp.has(e)){let t=a.get(e.id);if(void 0===t)throw Error(`Nothing supplies the world's ${e.id}`);let r=o(t);return l.set(e,r),r}if(s.has(e))throw Error(`${e.id} needs a slot whose supply needs it`);s.add(e);let r={...e,needs:e.needs.map(e=>o(e))};return s.delete(e),l.set(e,r),r},(0,ey.a)(r.map(e=>o(e))))}`)},pipeline:async({label:a,module:l,depth:s,vertex:n="vertexMain",fragment:i="fragmentMain",buffers:f=[],groups:u=[],cullMode:c="back"})=>e.createRenderPipelineAsync({label:a,layout:e.createPipelineLayout({bindGroupLayouts:[o,...u]}),vertex:{module:l,entryPoint:n,buffers:f},fragment:{module:l,entryPoint:i,targets:t},primitive:{topology:"triangle-list",cullMode:c},depthStencil:{format:r,depthWriteEnabled:"solid"===s,depthCompare:"solid"===s?"greater":"always"}})},f=new Map(await Promise.all(s5.map(async e=>[e,await oo[e](i)]))),u=(e,t)=>{for(let r of(e.setBindGroup(0,n),t))f.get(r)?.draw(e)};return{prepare:(t,r,s)=>{for(let o of(e.queue.writeBuffer(a,0,(0,ss.C)(r)),e.queue.writeBuffer(l,0,(({ladderGone:e})=>new Float32Array([+(!0!==e),0,0,0]))(r)),f.values()))o.prepare?.(t,r,s)},behind:e=>{u(e,on)},over:e=>{u(e,oi)},dispose:()=>{for(let e of f.values())e.dispose();a.destroy(),l.destroy()}}}let ou=70*Math.PI/180,oc=24;function oh({yaw:e,elevation:t}){let r=Math.cos(t);return[r*Math.cos(e),Math.sin(t),r*Math.sin(e)]}let od=(e,t,r,a,{roll:l=0,far:s=oc*a}={})=>{var o;let n,i;return(0,sr.F)((o=.004*a,n=1/Math.tan(ou/2),i=s-o,Float32Array.of(n/r,0,0,0,0,n,0,0,0,0,o/i,-1,0,0,o*s/i,0)),function(e,t,r=0){let a=(0,se.Z)([-t[0],-t[1],-t[2]]),l=(0,se.Z)((0,se.t)([0,1,0],a)),s=(0,se.t)(a,l),o=st(l,Math.cos(r),s,-Math.sin(r)),n=st(s,Math.cos(r),l,Math.sin(r));return Float32Array.of(o[0],n[0],a[0],0,o[1],n[1],a[1],0,o[2],n[2],a[2],0,-(0,se.Y)(o,e),-(0,se.Y)(n,e),-(0,se.Y)(a,e),1)}(t,oh(e),l))},om=sn.q/k.F,op=(r=e$([0,0,0]),a=e=>e$(e).map((e,t)=>e-(r[t]??0)),Float32Array.of(...a([1,0,0]),0,...a([0,1,0]),0,...a([0,0,1]),0,...r,1)),ov=["wall","floor","owned","ceiling","trim","plate","handle","metal","wood","plastic","fabric","glass","screen","paper","foliage","rubber","skin"],og=e=>e.reduce((e,t,r)=>e|(t?1<<r:0),0),ob=`
fn flagAt(s: Surf, bit: u32) -> bool {
  return ((s.flags >> bit) & 1u) != 0u;
}

/// Whether the room's side \`side\` (0 east, 1 south, 2 west, 3 north) is a closed wall.
fn closedAt(s: Surf, side: u32) -> bool {
  return flagAt(s, side);
}

/// 1 where the room's own lamps work, 0 where they have failed.
fn litOf(s: Surf) -> f32 {
  return f32(flagAt(s, ${String(4)}u));
}

/// Whether the room's side \`side\` opens onto a room whose lamps work.
fn litBeside(s: Surf, side: u32) -> bool {
  return flagAt(s, ${String(5)}u + side);
}

/// Whether the room across corner \`corner\` (0 south-east, 1 south-west,
/// 2 north-west, 3 north-east) has working lamps and a way for their light.
fn litAcross(s: Surf, corner: u32) -> bool {
  return flagAt(s, ${String(9)}u + corner);
}

/// Whether light crosses corner \`corner\` by way of the room through side
/// \`corner\` (\`first\`), or of the one through the side after it.
fn wayAcross(s: Surf, corner: u32, first: bool) -> bool {
  return flagAt(s, ${String(13)}u + corner + select(4u, 0u, first));
}

/// Whether a wall along the line of side \`side\` ends on the room's corner
/// from outside: the room through the side after \`side\` (\`next\`), or
/// through the one before it, has its own side \`side\` closed.
fn wallBeside(s: Surf, side: u32, next: bool) -> bool {
  return flagAt(s, ${String(21)}u + side + select(4u, 0u, next));
}
`,ow=ov.map((e,t)=>`const ${e.toUpperCase()}: u32 = ${String(t)}u;`).join("\n"),ox=(0,ey.K)("core",`
${ow}

/// A room from its floor to its ceiling, in metres: x east, y up, z south.
const ROOM = vec3f(${eH.G.toFixed(1)}, ${(eH.G*eH.F).toFixed(3)}, ${eH.G.toFixed(1)});

/// Metres from a wall's west or north end to where a doorway in it may be cut,
/// and to where that cut ends. It is the same span on every wall, so what
/// clears it on all of them clears every door.
const DOORWAY_AT = ${(eH.G*k.z.from).toFixed(4)};
const DOORWAY_TO = ${(eH.G*k.z.to).toFixed(4)};

/// The middle of something \`half\` a width across, hung a \`share\` 0..1 of
/// the way along its wall from \`first\` metres to the last spot clear of a
/// doorway.
fn shortOfDoorway(first: f32, half: f32, share: f32) -> f32 {
  return mix(first, DOORWAY_AT - 0.1 - half, share);
}

/// The point being shaded, in its own room's terms.
struct Surf {
  /// One of the surface constants above.
  kind: u32,
  /// Metres from the room's north-west floor corner: x east, y up, z south.
  p: vec3f,
  /// Metres across the face: (east, south) on a floor or ceiling, (along, up)
  /// on anything upright. It runs on through neighbouring rooms, so a pattern
  /// drawn in it has no seam at a doorway.
  uv: vec2f,
  normal: vec3f,
  /// The room's own word: what its stains, wear and timing grow from.
  seed: u32,
  /// Read with the flag readers: closedAt, litOf and the rest.
  flags: u32,
  /// The room's column and row on its floor, each modulo 64.
  cell: vec2u,
  /// The face's tint, linear; black where it has none.
  paint: vec3f,
  /// From the eye to the point, unit length, and how far that is in metres.
  view: vec3f,
  far: f32,
  /// The framebuffer pixel, and the same as a 0..1 share of the screen.
  pixel: vec2f,
  screen: vec2f,
  /// Seconds into the hour of the clock every viewer shares, and which hour.
  time: f32,
  hour: u32,
};

/// Metres from the point to its room's sides, in closedAt's order: east,
/// south, west, north.
fn toSides(s: Surf) -> vec4f {
  return vec4f(ROOM.x - s.p.x, ROOM.z - s.p.z, s.p.x, s.p.z);
}

/// Metres from the point to the nearest of its room's sides, wall or not.
fn toNearestSide(s: Surf) -> f32 {
  let away = toSides(s);
  return min(min(away.x, away.y), min(away.z, away.w));
}

/// Metres along an upright face from its room's west or north end.
fn alongWall(s: Surf) -> f32 {
  return select(s.p.x, s.p.z, abs(s.normal.x) > abs(s.normal.z));
}

/// What a surface is: its colour, the light it gives off, how polished it
/// is, 0 (chalk) to 1 (a mirror), and its relief — what is added to the
/// face's normal before it is lit, zero for a flat face.
struct Material {
  albedo: vec3f,
  emission: vec3f,
  gloss: f32,
  relief: vec3f,
};

fn matte(albedo: vec3f) -> Material {
  return Material(albedo, vec3f(0.0), 0.0, vec3f(0.0));
}

fn polished(albedo: vec3f, gloss: f32) -> Material {
  return Material(albedo, vec3f(0.0), gloss, vec3f(0.0));
}

fn glowing(albedo: vec3f, emission: vec3f) -> Material {
  return Material(albedo, emission, 0.0, vec3f(0.0));
}

/// \`m\` with relief: \`height\` is the surface's height at the point in any
/// unit, and \`depth\` how many metres one unit of it stands proud. It
/// flattens with distance, where its grain is finer than a pixel.
fn embossed(s: Surf, m: Material, height: f32, depth: f32) -> Material {
  let dpx = dpdx(s.p);
  let dpy = dpdy(s.p);
  let r1 = cross(dpy, s.normal);
  let r2 = cross(s.normal, dpx);
  let det = dot(dpx, r1);
  let slope = (dpdx(height) * r1 + dpdy(height) * r2) * depth;
  let near = 1.0 / (1.0 + s.far * s.far / 150.0);
  let relief = -slope * sign(det) * near / max(abs(det), 1e-9);
  return Material(m.albedo, m.emission, m.gloss, m.relief + clamp(relief, vec3f(-2.0), vec3f(2.0)));
}

/// \`uv\` within its cell of a lattice of \`size\`, from the cell's middle.
fn repeated(uv: vec2f, size: vec2f) -> vec2f {
  return (fract(uv / size) - 0.5) * size;
}

/// \`x\` within its interval of a row of them \`size\` long, from the middle.
fn spaced(x: f32, size: f32) -> f32 {
  return (fract(x / size) - 0.5) * size;
}

/// 0 where the point's cell, on a row of them \`size\` long along its wall's
/// \`uv.x\`, overlaps the span a doorway may be cut in or runs past an end of
/// the wall; 1 elsewhere. A row whose \`size\` divides the room's has the same
/// cells counted from either end of the wall.
fn uncut(s: Surf, size: f32) -> f32 {
  let start = alongWall(s) - fract(s.uv.x / size) * size;
  let end = start + size;
  let doorway = start < DOORWAY_TO && end > DOORWAY_AT;
  // A centimetre's slack keeps a cell ending at a corner from rounding past it.
  return select(1.0, 0.0, doorway || start < -0.01 || end > ROOM.x + 0.01);
}

/// What a point mirroring its surroundings leaves for the frame to finish:
/// the share of what lies along its reflection it shows, the plane it
/// reflects off, how many metres the reflection blurs per metre it runs, and
/// \`fallback\`, the lamps' light it shows where the frame cannot see along
/// the reflection.
struct Mirror {
  strength: f32,
  normal: vec3f,
  blur: f32,
  fallback: vec3f,
};

/// The mirror of the point being shaded, none until its light says so; the
/// stage hands it on beside the point's light, and what dims that light on
/// its way to the eye dims \`strength\` with it.
var<private> mirroring: Mirror;

/// The pixel a floor's lens is asked for.
struct Lens {
  /// Its place on the screen, 0 to 1 from the top left, and in pixels.
  uv: vec2f,
  pixel: vec2f,
  /// The screen's size in pixels.
  size: vec2f,
  /// The shared clock, as a Surf has it.
  time: f32,
  hour: u32,
};

// The stage supplies what a lens looks at:
//   fn sceneAt(uv: vec2f) -> vec4f   the lit scene there, and in \`a\` how many
//                                    metres off it is
//   fn glowAt(uv: vec2f) -> vec3f    the scene's bright parts, spread wide

${ob}
`),oy=(0,ey.K)("cube/entities/theme/kit/lib/finish",`
/// 1 within \`width\` metres centred on \`at\`, 0 outside.
fn band(x: f32, at: f32, width: f32) -> f32 {
  return 1.0 - smoothstep(width * 0.5, width * 0.5 + 0.004, abs(x - at));
}

/// Painted plaster: the room's own mottling under a fine roller texture.
fn plaster(s: Surf, colour: vec3f) -> vec3f {
  let mottle = fbm(s.uv * 0.8, s.seed, 4);
  let roller = valueNoise(s.uv * 55.0, 3u);
  return colour * (0.88 + 0.16 * mottle + 0.04 * roller);
}

/// Square tiles \`size\` across with \`joint\` metres between them: x is 1 on a
/// tile and 0 in a joint, y the tile's own random number in [0, 1).
fn tiling(uv: vec2f, size: f32, joint: f32, salt: u32) -> vec2f {
  let at = uv / size;
  let f = fract(at);
  let edge = min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y)) * size;
  return
    vec2f(
      smoothstep(joint * 0.5, joint * 0.5 + 0.003, edge),
      unitOf(cellHash(vec2i(floor(at)), salt)),
    );
}

/// Carpet: pile too fine to count, worn in paths that cross rooms.
fn carpet(s: Surf, colour: vec3f) -> vec3f {
  let pile = valueNoise(s.uv * 240.0, 11u);
  let wear = fbm(s.uv * 0.45, 5u, 3);
  return colour * (0.76 + 0.3 * pile) * (0.82 + 0.3 * wear);
}

/// Damp, 0 to 1: on a wall it runs down from the ceiling in the room's own
/// streaks; on a ceiling it pools in blots.
fn damp(s: Surf) -> f32 {
  if (abs(s.normal.y) > 0.5) {
    return smoothstep(0.62, 0.8, fbm(s.uv * 0.9, s.seed ^ 0x51u, 4));
  }
  let streak = fbm(vec2f(s.uv.x * 3.0, s.uv.y * 0.25), s.seed ^ 0x52u, 3);
  let fall = smoothstep(ROOM.y - 1.6, ROOM.y, s.p.y);
  return smoothstep(0.55, 0.75, streak) * fall;
}
`,ox,sI.f),ok=(0,ey.K)("cube/entities/theme/kit/lib/scene",`
@group(1) @binding(2) var sceneTexture: texture_2d<f32>;
@group(1) @binding(3) var glowTexture: texture_2d<f32>;
@group(1) @binding(4) var lensSampler: sampler;

fn sceneAt(uv: vec2f) -> vec4f {
  return textureSampleLevel(sceneTexture, lensSampler, uv, 0.0);
}

fn glowAt(uv: vec2f) -> vec3f {
  return textureSampleLevel(glowTexture, lensSampler, uv, 0.0).rgb;
}
`),oM=(0,ey.K)("cube/entities/theme/kit/lib/grade",`
/// The colour seen through air of colour \`air\` that swallows a thing
/// \`reach\` metres off by about two thirds, and the point's mirror dimmed
/// as its light is.
fn haze(colour: vec3f, s: Surf, air: vec3f, reach: f32) -> vec3f {
  let through = exp(-s.far / reach);
  mirroring.strength *= through;
  return mix(air, colour, through);
}

/// The film's curve: scene light \`x\`, none of it negative, to the share of
/// white it prints, past 1 for the brightest.
fn filmic(x: vec3f) -> vec3f {
  return (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14);
}

/// Scene light to display colour: a filmic shoulder, then the display's gamma.
fn tonemap(colour: vec3f) -> vec3f {
  let mapped = filmic(max(colour, vec3f(0.0)));
  return pow(clamp(mapped, vec3f(0.0), vec3f(1.0)), vec3f(1.0 / 2.2));
}

/// The scene as a glass lens takes it: the frame plus \`glow\` of its bright
/// parts' spread, its red and blue pulled \`fringe\` of the way apart toward
/// the corners.
fn through(l: Lens, glow: f32, fringe: f32) -> vec3f {
  let off = (l.uv - 0.5) * fringe * dot(l.uv - 0.5, l.uv - 0.5) * 4.0;
  let scene =
    vec3f(sceneAt(l.uv + off).r, sceneAt(l.uv).g, sceneAt(l.uv - off).b);
  return scene + glowAt(l.uv) * glow;
}

/// Film grain in [-1, 1], new 24 times a second.
fn grain(l: Lens) -> f32 {
  let frame = u32(l.time * 24.0);
  let word = hashOf(hashOf(u32(l.pixel.x), u32(l.pixel.y)), frame);
  return unitOf(word) * 2.0 - 1.0;
}

/// 1 in the middle of the screen, falling to \`1 - depth\` in its corners.
fn vignette(l: Lens, depth: f32) -> f32 {
  return 1.0 - depth * smoothstep(0.25, 0.75, length(l.uv - 0.5));
}
`,ox,sI.f,ok),oS=(0,ey.K)("cube/entities/theme/kit/lib/honeycomb",`
/// How far apart a unit-wide honeycomb's rows lie: √3/2.
const HEX_ROW = 0.8660254;

/// A honeycomb of cells one unit apart: xy is the point's offset from the
/// nearest cell's middle, zw that middle.
fn honeycomb(p: vec2f) -> vec4f {
  let pitch = vec2f(1.0, 2.0 * HEX_ROW);
  let a = repeated(p, pitch);
  let shifted = p - pitch * 0.5;
  let b = repeated(shifted, pitch);
  let off = select(b, a, dot(a, a) < dot(b, b));
  return vec4f(off, p - off);
}
`,ox),oR=(0,ey.K)("cube/entities/theme/kit/lib/light",`
/// A floor's lamps: a square grid of panels in each room's ceiling.
struct Lamps {
  /// Their colour times their strength.
  colour: vec3f,
  /// The light left with every lamp off.
  ambient: vec3f,
  /// Panels along each side of the ceiling, and one panel's size in metres.
  grid: i32,
  size: vec2f,
  /// The share of rooms whose lamps stutter: lit ones dip, failed ones try
  /// to start.
  stutter: f32,
}

/// The shared clock's ticks in a second, in an hour, and in a stuttering
/// room's four-second spell.
const TICK_RATE = 12u;
const HOUR_TICKS = TICK_RATE * 3600u;
const SPELL_TICKS = TICK_RATE * 4u;

/// The lamps of the room \`by\` rooms east and south of the point's right
/// now, 0 to 1, \`lit\` being whether they work. A stuttering room's fits
/// come in four-second spells on the shared clock, so two viewers see the
/// same flash, and are rolled from its place on the floor, so every room
/// around it sees them too.
fn lampLevel(s: Surf, by: vec2i, lit: f32, stutter: f32) -> f32 {
  let place = vec2u(vec2i(s.cell) + by) & vec2u(63u);
  let word = hashOf(place.x | (place.y << 8u), 0x1au);
  if (unitOf(word) >= stutter) {
    return lit;
  }
  let tick = u32(s.time * f32(TICK_RATE)) + s.hour * HOUR_TICKS;
  if (unitOf(hashOf(word ^ 0x77u, tick / SPELL_TICKS)) >= 0.35) {
    return lit;
  }
  let fit = unitOf(hashOf(word, tick));
  return select(lit, 0.75 - 0.6 * lit, fit < 0.3);
}

/// The side a room one step away lies through: 0 east, 1 south, 2 west, 3 north.
fn sideOf(by: vec2i) -> u32 {
  return select(select(3u, 1u, by.y > 0), select(2u, 0u, by.x > 0), by.x != 0);
}

/// The corner a room one step each way lies across: 0 south-east, 1
/// south-west, 2 north-west, 3 north-east.
fn cornerOf(by: vec2i) -> u32 {
  return select(select(2u, 3u, by.x > 0), select(1u, 0u, by.x > 0), by.y > 0);
}

/// The lamps of the room \`by\` rooms away, no farther than one each way,
/// as far as any of their light can enter the point's room: nothing through
/// a closed side or across a corner with no way round it.
fn lampsBeside(s: Surf, by: vec2i, stutter: f32) -> f32 {
  var lit = litOf(s);
  if (by.x != 0 && by.y != 0) {
    let corner = cornerOf(by);
    if (!(wayAcross(s, corner, true) || wayAcross(s, corner, false))) {
      return 0.0;
    }
    lit = f32(litAcross(s, corner));
  } else if (by.x != 0 || by.y != 0) {
    let side = sideOf(by);
    if (closedAt(s, side)) {
      return 0.0;
    }
    lit = f32(litBeside(s, side));
  }
  return lampLevel(s, by, lit, stutter);
}

/// Whether light from a lamp across a corner, \`to\` away from the point,
/// gets to it: it leaves the point's room by one of the corner's two sides,
/// and that way round has to be open.
fn reachesAcross(s: Surf, by: vec2i, to: vec3f) -> bool {
  let edge = vec2f(max(by, vec2i(0))) * ROOM.xz;
  let leaves = (edge - s.p.xz) / to.xz;
  let corner = cornerOf(by);
  // Even corners' first way is through an east or west side.
  return wayAcross(s, corner, (leaves.x < leaves.y) == ((corner & 1u) == 0u));
}

/// 1 inside a lamp panel at ceiling point \`at\` (metres east and south in the
/// room), 0 outside, for \`grid\` panels a side, each \`size\` metres.
fn lampMask(at: vec2f, grid: i32, size: vec2f) -> f32 {
  return 1.0 - smoothstep(0.0, 0.03, panelEdge(at, grid, size));
}

/// \`lampMask\` blurred \`soft\` metres across, as a floor short of glass
/// mirrors it: the panel spreads into a dimmer glow holding the light it
/// had, as the frame's own blur of a panel it shows does, so the two agree
/// where one gives way to the other.
fn lampBlur(at: vec2f, grid: i32, size: vec2f, soft: f32) -> f32 {
  let half = 0.5 * max(soft, 0.03);
  let spread = size / (size + vec2f(soft));
  return
    (1.0 - smoothstep(-half, half, panelEdge(at, grid, size)))
      * spread.x
      * spread.y;
}

/// How far ceiling point \`at\` lies outside the nearest of \`grid\` panels a
/// side, each \`size\` metres: negative inside one.
fn panelEdge(at: vec2f, grid: i32, size: vec2f) -> f32 {
  let pitch = ROOM.xz / f32(grid);
  let off = repeated(at, pitch);
  let edge = abs(off) - size * 0.5;
  return max(edge.x, edge.y);
}

/// How much light a point takes from the lamps of its room and of the
/// eight around it: x what it scatters, y what it throws back at the eye as
/// a highlight, z what hangs in the air about it whichever way it faces and
/// however high it is. A lamp's light dies out a room's side away, so a point on an open edge
/// takes the same from the rooms either side of it.
fn lampReach(s: Surf, normal: vec3f, gloss: f32, lamps: Lamps) -> vec3f {
  let pitch = ROOM.xz / f32(lamps.grid);
  let power = mix(6.0, 600.0, gloss * gloss);
  // A polished floor mirrors the panels themselves, which is its highlight.
  let glinting = gloss > 0.0 && s.normal.y <= 0.9;
  var sum = vec3f(0.0);
  for (var south = -1; south <= 1; south++) {
    for (var east = -1; east <= 1; east++) {
      let by = vec2i(east, south);
      let level = lampsBeside(s, by, lamps.stutter);
      if (level <= 0.0) {
        continue;
      }
      let across = east != 0 && south != 0;
      for (var i = 0; i < lamps.grid; i++) {
        for (var j = 0; j < lamps.grid; j++) {
          let lamp =
            vec3f(
              (f32(east * lamps.grid + i) + 0.5) * pitch.x,
              ROOM.y - 0.05,
              (f32(south * lamps.grid + j) + 0.5) * pitch.y,
            );
          let to = lamp - s.p;
          let h2 = dot(to.xz, to.xz);
          let span = 1.0 - h2 * h2 / (ROOM.x * ROOM.x * ROOM.x * ROOM.x);
          if (span <= 0.0 || (across && !reachesAcross(s, by, to))) {
            continue;
          }
          let shine = level * span * span;
          let d2 = dot(to, to);
          let l = to / sqrt(d2);
          // A panel shines mostly down, and less with distance.
          let falloff = shine * (0.3 + 0.7 * max(l.y, 0.0)) / (1.0 + 0.35 * d2);
          let facing = max(dot(normal, l), 0.0);
          var glint = 0.0;
          if (glinting) {
            let half = normalize(l - s.view);
            glint =
              pow(max(dot(normal, half), 0.0), power) * (power + 8.0) / 25.0;
          }
          sum +=
            vec3f(
              facing * falloff,
              facing * glint * falloff,
              shine / (1.0 + 0.35 * h2),
            );
        }
      }
    }
  }
  return sum;
}

/// The dimming where surfaces meet: a floor or ceiling toward the walls
/// that stand on it — its room's own, and those that end on its corners from
/// the rooms beside, so the dimming runs on across an open edge — and a wall
/// toward the floor, the ceiling and the walls it joins.
fn cornerShade(s: Surf) -> f32 {
  let reach = 0.7;
  let toSide = toSides(s);
  var near = reach;
  if (abs(s.normal.y) > 0.5) {
    for (var side = 0u; side < 4u; side++) {
      if (closedAt(s, side)) {
        near = min(near, toSide[side]);
        continue;
      }
      for (var turn = 1u; turn < 4u; turn += 2u) {
        let end = (side + turn) & 3u;
        if (!closedAt(s, end) && wallBeside(s, side, turn == 1u)) {
          near = min(near, length(vec2f(toSide[side], toSide[end])));
        }
      }
    }
  } else {
    near = min(s.p.y, ROOM.y - s.p.y);
    // The walls a wall joins are the pair it does not run along.
    let first = select(0u, 1u, abs(s.normal.x) > abs(s.normal.z));
    for (var side = first; side < 4u; side += 2u) {
      if (closedAt(s, side)) {
        near = min(near, toSide[side]);
      }
    }
  }
  let dim = 1.0 - smoothstep(0.0, reach, near);
  return 1.0 - 0.45 * dim * dim;
}

/// How much brighter a panel is to look at than the room it lights.
const GLARE = 8.0;

/// What a ceiling gives off at the point: the lamps' glare inside a panel.
fn lampGlow(s: Surf, lamps: Lamps) -> vec3f {
  return
    lamps.colour * (GLARE
      * lampMask(s.p.xz, lamps.grid, lamps.size)
      * lampLevel(s, vec2i(0), litOf(s), lamps.stutter));
}

/// How much of a polished floor's relief bends what it mirrors.
const RIPPLE = 0.15;

/// How many metres a floor's reflection blurs per metre the mirrored ray
/// runs, on a floor of no gloss at all.
const BLUR = 0.15;

/// How much of the lamps' light the air about a point passes on to it.
const FILL = 0.16;

/// How many metres a moulded skin blurs what it mirrors per metre the
/// mirrored ray runs.
const SKIN_BLUR = 0.15;

/// The panels of the point's room and the rooms around as a mirror at it
/// facing \`plane\` shows them, blurred \`blur\` metres a metre.
fn panelsMirrored(s: Surf, plane: vec3f, blur: f32, lamps: Lamps) -> vec3f {
  let ray = reflect(s.view, plane);
  if (ray.y <= 0.001) {
    return vec3f(0.0);
  }
  let hit = s.p + ray * ((ROOM.y - s.p.y) / ray.y);
  // Past the rooms around, the ceiling mirrored is taken for theirs.
  let by = clamp(vec2i(floor(hit.xz / ROOM.xz)), vec2i(-1), vec2i(1));
  let soft = blur * length(hit - s.p);
  return
    lamps.colour
      * (GLARE * lampsBeside(s, by, lamps.stutter))
      * lampBlur(hit.xz, lamps.grid, lamps.size, soft);
}

/// The point lit by the lamps around it: their direct light and what the
/// air passes on, the ambient and their highlights on anything polished. A
/// polished floor is left a mirror, which the frame fills with what it shows
/// along the reflection, or, where it shows nothing there, with the panels
/// of the rooms around mirrored in it.
fn roomLight(s: Surf, m: Material, lamps: Lamps) -> vec3f {
  let normal = normalize(s.normal + m.relief);
  let reach = lampReach(s, normal, m.gloss, lamps);
  let shade = cornerShade(s);
  let light = lamps.ambient + lamps.colour * (reach.x + FILL * reach.z);
  // A polished thing mirrors more the more it is looked along.
  let along = pow(1.0 - max(dot(normal, -s.view), 0.0), 5.0);
  let mirror = m.gloss * (0.04 + 0.96 * along);
  var colour =
    m.albedo * light * shade
      + m.emission
      + lamps.colour * (reach.y * mirror * shade);
  if (s.kind == PLASTIC) {
    // Plastic is too small and too rounded for the frame to mirror in: it
    // carries the panels' own blurred image, which is its highlight.
    colour +=
      panelsMirrored(
        s,
        normal,
        SKIN_BLUR,
        lamps,
      ) * ((0.04 + 0.96 * along) * shade);
  } else if (m.gloss > 0.0 && s.normal.y > 0.9) {
    // The floor mirrors off its plane, its relief only rippling what it
    // shows: relief steep at every joint between boards would throw single
    // pixels' rays onto a panel, and the floor would sparkle.
    let plane = normalize(s.normal + RIPPLE * m.relief);
    let blur = BLUR * (1.0 - m.gloss);
    mirroring =
      Mirror(mirror, plane, blur, panelsMirrored(s, plane, blur, lamps));
  }
  return colour;
}
`,ox,sI.f),oO=(0,ey.K)("cube/entities/theme/kit/lib/luma",`
fn luma(colour: vec3f) -> f32 {
  return dot(colour, vec3f(0.2126, 0.7152, 0.0722));
}
`),oL=(0,ey.K)("cube/entities/theme/kit/lib/math",`
/// Half a turn, in radians: WGSL has no constant of its own for it.
const PI = 3.14159265;
`),oA=e=>`vec3f(${e.map(e=>e.toFixed(4)).join(", ")})`,oE=(e,t)=>`haze(${e}, s, AIR, ${t.visibility.toFixed(1)})`,oz=e=>`
fn themeLens(l: Lens) -> vec3f {
  let seen = through(l, ${e.glow.toFixed(3)}, ${e.fringe.toFixed(4)}) * ${e.exposure.toFixed(3)};
  return tonemap(seen) * vignette(l, ${e.vignette.toFixed(3)}) + grain(l) * ${e.noise.toFixed(4)};
}`,oT=(e,t)=>(0,ey.K)(`${e}/ordinary`,`
fn lamps() -> Lamps {
  return Lamps(
    ${oA(t.lamp)},
    ${oA(t.ambient)},
    ${String(t.grid)},
    vec2f(${t.panel.map(e=>e.toFixed(3)).join(", ")}),
    ${t.stutter.toFixed(3)},
  );
}

fn themeLight(s: Surf, m: Material) -> vec3f {
  return ${oE("roomLight(s, m, lamps())",t)};
}
${oz(t)}
`,oR,oM),oN=(0,ey.K)("cube/entities/theme/kit/lib/stuff",`
/// The face's paint, or \`fallback\` where it carries none.
fn painted(s: Surf, fallback: vec3f) -> vec3f {
  return select(fallback, s.paint, dot(s.paint, vec3f(1.0)) > 0.0);
}

/// A floor the viewer bought: \`m\` with a brass line inlaid round the room.
fn ownedMark(s: Surf, m: Material) -> Material {
  let line = 1.0 - smoothstep(0.02, 0.024, abs(toNearestSide(s) - 0.3));
  let brass =
    vec3f(0.62, 0.43, 0.14) * (0.85 + 0.3 * valueNoise(s.uv * 200.0, 36u));
  return
    Material(
      mix(m.albedo, brass, line),
      m.emission,
      mix(m.gloss, 0.7, line),
      m.relief,
    );
}

fn stuff(s: Surf) -> Material {
  let fine = valueNoise(s.uv * 90.0, 31u);
  switch s.kind {
    case PLATE: {
      return
        embossed(
          s,
          polished(vec3f(0.07, 0.08, 0.09) * (0.85 + 0.3 * fine), 0.45),
          fine,
          0.0006,
        );
    }
    case HANDLE: {
      return polished(painted(s, vec3f(0.5, 0.03, 0.025)), 0.6);
    }
    case METAL: {
      let brushed = valueNoise(vec2f(s.uv.x * 6.0, s.uv.y * 300.0), 32u);
      let steel = painted(s, vec3f(0.36, 0.38, 0.4)) * (0.85 + 0.2 * brushed);
      return embossed(s, polished(steel, 0.55), brushed, 0.0004);
    }
    case WOOD: {
      let grain = fbm(vec2f(s.uv.x * 40.0, s.uv.y * 1.5), 33u, 3);
      let wood = painted(s, vec3f(0.3, 0.17, 0.08)) * (0.65 + 0.55 * grain);
      return embossed(s, polished(wood, 0.25), grain, 0.0008);
    }
    case PLASTIC: {
      // Moulded smooth: without a highlight a black one is a hole in the room.
      return
        polished(painted(s, vec3f(0.5, 0.5, 0.48)) * (0.92 + 0.1 * fine), 0.6);
    }
    case FABRIC: {
      let weave = valueNoise(s.uv * 400.0, 34u);
      return matte(painted(s, vec3f(0.22, 0.24, 0.32)) * (0.75 + 0.35 * weave));
    }
    case GLASS: {
      return polished(painted(s, vec3f(0.03, 0.05, 0.06)), 0.95);
    }
    case SCREEN: {
      let frame = u32(s.time * 24.0);
      let snow =
        unitOf(hashOf(cellHash(vec2i(floor(s.uv * 160.0)), s.seed), frame));
      let lit = painted(s, vec3f(0.7, 0.75, 0.8)) * (0.25 + 0.75 * snow);
      return Material(vec3f(0.01), lit, 0.8, vec3f(0.0));
    }
    case PAPER: {
      return matte(painted(s, vec3f(0.7, 0.68, 0.6)) * (0.94 + 0.08 * fine));
    }
    case FOLIAGE: {
      let leaf = valueNoise(s.uv * 30.0, 35u);
      return matte(painted(s, vec3f(0.07, 0.22, 0.06)) * (0.6 + 0.7 * leaf));
    }
    case RUBBER: {
      return polished(painted(s, vec3f(0.02, 0.02, 0.02)), 0.15);
    }
    case SKIN: {
      return
        polished(painted(s, vec3f(0.6, 0.4, 0.3)) * (0.95 + 0.08 * fine), 0.2);
    }
    default: {
      return matte(painted(s, vec3f(0.5, 0.5, 0.48)) * (0.92 + 0.1 * fine));
    }
  }
}
`,ox,sI.f);var oI=e.i(672524);let oF={pot:{foot:.15,rim:.2,height:.36},stem:.035,lean:.02,out:.36,tall:e=>.5+.6*e,foliage:[{at:[.3,.5],radius:.2},{at:[.3,.85],radius:.34},{at:[.3,1.25],radius:.24},{at:[.3,1.55],radius:.06}],sides:6},oD=(0,B.P)(B.F.struct({outline:B.F.uniform(0,0x80000000),gaps:B.F.uniform(0,0x80000000)}),e=>(0,U.D)("0")(`cube/doorway-sun/${e}`)),o_=e=>`${String(Math.floor(e))}u`,oG=`
/// A potted plant's radius \`y\` metres up it, \`tall\` its own draw of
/// height: the pot, the stem, then the foliage's turns. 0 past either end.
fn shrubRadius(y: f32, tall: f32) -> f32 {
  if (y < 0.0) {
    return 0.0;
  }
  if (y < ${oF.pot.height.toFixed(4)}) {
    return mix(${oF.pot.foot.toFixed(4)}, ${oF.pot.rim.toFixed(4)}, y / ${oF.pot.height.toFixed(4)});
  }
${oF.foliage.map(({at:[e,t],radius:r},a)=>{let l=`${e.toFixed(4)} + ${t.toFixed(4)} * tall`,s=oF.foliage[a-1];if(void 0===s)return`  if (y < ${l}) {
    return ${(oF.stem/2).toFixed(4)};
  }`;let o=`${s.at[0].toFixed(4)} + ${s.at[1].toFixed(4)} * tall`;return`  if (y < ${l}) {
    return mix(${s.radius.toFixed(4)}, ${r.toFixed(4)}, (y - (${o})) / (${l} - (${o})));
  }`}).join("\n")}
  return 0.0;
}`,oC=(0,ey.K)("doorway-sun",`
/// The doorway in the shell's east face: its north and south jambs, metres
/// south of the face's north end, and its head over the floor; then the
/// wall's inner and outer faces, metres east.
const DOOR = vec3f(${k.w.from.toFixed(4)}, ${k.w.to.toFixed(4)}, ${k.w.height.toFixed(4)});
const DOOR_FACES = vec2f(${oI.B.toFixed(4)}, ${eH.G.toFixed(4)});

/// What the doorway shows of the evening outside, as light: sky by the sun,
/// sea and sand.
const SKY_IN = vec3f(3.4, 2.5, 1.8);

/// The most of a mirror the floor is let become, seen along itself.
const SILL_MIRROR = 0.12;

/// How much of the light on a leaf's back comes through it, and its colour.
const LEAF_THROUGH = vec3f(0.16, 0.3, 0.05);

/// How much light a metre of the room's air scatters, and how far forward.
const DUST = 0.007;
const DUST_FORWARD = 0.6;
const SHAFT_STEPS = 12;

/// How far inside the doorway a ray from \`p\` along \`dir\` crosses the plane
/// \`x\` metres east, negative outside it, and how far along the ray that is.
fn doorMargin(p: vec3f, dir: vec3f, x: f32) -> vec2f {
  let far = (x - p.x) / dir.x;
  let hit = p + dir * far;
  return vec2f(min(min(hit.z - DOOR.x, DOOR.y - hit.z), DOOR.z - hit.y), far);
}

/// The share of a beam from \`p\` along \`dir\` that leaves by the doorway,
/// \`spread\` the tangent of half its width: both faces of the wall bound it.
fn throughDoor(p: vec3f, dir: vec3f, spread: f32) -> f32 {
  if (dir.x < 1e-4) {
    return 0.0;
  }
  let outer = doorMargin(p, dir, DOOR_FACES.y);
  // A point in the wall's thickness has only the outer face ahead of it.
  let inner = select(doorMargin(p, dir, DOOR_FACES.x).x, outer.x, p.x > DOOR_FACES.x);
  let soft = max(spread * outer.y, 0.003);
  return smoothstep(-soft, soft, min(inner, outer.x));
}
${oG}

/// How much of a ray from \`p\` along \`dir\` a potted plant lets by, 1 for
/// all of it: \`shrub\` is its axis, metres east and south, and its draw of
/// height. The ray is taken where it passes the axis, so the shadow is the
/// plant's outline from the sun's side, ragged and holed where it is leaves.
fn shrubShade(p: vec3f, dir: vec3f, shrub: vec3f) -> f32 {
  let run = length(dir.xz);
  let flat = dir.xz / run;
  let to = shrub.xy - p.xz;
  let ahead = dot(to, flat);
  let aside = to.x * flat.y - to.y * flat.x;
  let y = p.y + ahead * dir.y / run;
  let radius = shrubRadius(y, shrub.z);
  if (radius <= 0.0 || ahead < -radius) {
    return 1.0;
  }
  let soft = max(SUN_SPREAD * ahead / run, 0.004);
  let leafy = step(${oF.foliage[0].at[0].toFixed(4)} + ${oF.foliage[0].at[1].toFixed(4)} * shrub.z, y);
  let at = vec2f(aside, y);
  // Six flat sides come a little inside the radius their corners stand on.
  let edge = radius * 0.93 * (1.0 - 0.32 * leafy * valueNoise(at * 15.0, ${o_(oD.outline)}));
  let cover = smoothstep(-soft, soft, edge - abs(aside))
    * smoothstep(-radius, radius, ahead);
  // Gaps between leaves, wider toward the outline, which a sun with width
  // blurs into an even thinning the farther the shadow falls.
  let thin = smoothstep(0.1, 0.95, abs(aside) / edge);
  let gaps = smoothstep(0.52, 0.74, valueNoise(at * 11.0, ${o_(oD.gaps)}));
  let sharp = 1.0 / (1.0 + soft * soft * 900.0);
  let open = leafy * thin * 0.9 * mix(0.3, gaps, sharp);
  return 1.0 - cover * (1.0 - open);
}

/// How much of the sun reaches \`p\`: through the doorway, past what stands
/// in the beam.
fn sunAt(p: vec3f) -> f32 {
  return throughDoor(p, SUN_DIR, SUN_SPREAD) * sunShade(p, SUN_DIR);
}

/// How much of a small patch's light reaches \`p\`, per square metre of the
/// patch: the patch at \`at\` facing \`facing\`, the point facing \`normal\`,
/// a little of it reaching round to faces turned just away.
fn patchLight(p: vec3f, normal: vec3f, at: vec3f, facing: vec3f) -> f32 {
  let to = at - p;
  let d2 = dot(to, to);
  let l = to * inverseSqrt(max(d2, 1e-6));
  let lands = max((dot(normal, l) + 0.25) / 1.25, 0.0);
  let leaves = max(-dot(facing, l), 0.0);
  return lands * leaves / (3.14159 * d2 + 0.6);
}

/// The doorway as a light: how much of what it shows falls on \`p\`.
fn doorLight(p: vec3f, normal: vec3f) -> f32 {
  let area = (DOOR.y - DOOR.x) * DOOR.z / 6.0;
  var sum = 0.0;
  for (var i = 0; i < 2; i++) {
    for (var j = 0; j < 3; j++) {
      let at = vec3f(
        DOOR_FACES.x,
        DOOR.z * (f32(j) + 0.5) / 3.0,
        mix(DOOR.x, DOOR.y, (f32(i) + 0.5) / 2.0),
      );
      sum += area * patchLight(p, normal, at, vec3f(-1.0, 0.0, 0.0));
    }
  }
  return sum;
}

/// The sun's light the dust between the eye and the point throws at the
/// eye: the beam as a shaft in the air, strongest looked into. It is added
/// to the point's light, so nothing is blended over anything.
fn sunShaft(s: Surf) -> vec3f {
  let view = turnedToShell(s.view);
  let eye = toShell(s.p) - view * s.far;
  var first = 0.0;
  if (eye.x > DOOR_FACES.x) {
    // An eye outside looks in through the doorway: the air begins at it.
    if (view.x >= 0.0) {
      return vec3f(0.0);
    }
    first = (DOOR_FACES.x - eye.x) / view.x;
  }
  let span = s.far - first;
  if (span <= 0.0) {
    return vec3f(0.0);
  }
  // Each pixel's steps start a different share of a step in, the same every
  // frame, so the shaft's banding becomes a still grain.
  let start = fract(52.9829189 * fract(dot(s.pixel, vec2f(0.06711056, 0.00583715))));
  var lit = 0.0;
  for (var i = 0; i < SHAFT_STEPS; i++) {
    lit += sunAt(eye + view * (first + span * (f32(i) + start) / f32(SHAFT_STEPS)));
  }
  let g = DUST_FORWARD;
  let forward = (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * dot(view, SUN_DIR), 1.5);
  return SUN_LIGHT * (DUST * 0.25 * forward * lit * span / f32(SHAFT_STEPS));
}

/// The point lit by the sun through the doorway and by nothing else that
/// shines: the beam where it falls, the doorway's sky and the beam's landing
/// places on the rest, \`ambient\` under it all, and the sun's highlight on
/// anything polished. A polished floor is left a mirror showing the doorway.
fn sunlitRoom(s: Surf, m: Material, ambient: vec3f) -> vec3f {
  let at = toShell(s.p);
  let view = turnedToShell(s.view);
  let normal = turnedToShell(normalize(s.normal + m.relief));
  let door = throughDoor(at, SUN_DIR, SUN_SPREAD);
  let sun = door * sunShade(at, SUN_DIR);
  let facing = max(dot(normal, SUN_DIR), 0.0);
  var direct = SUN_LIGHT * (facing * sun);
  if (s.kind == FOLIAGE) {
    direct += SUN_LIGHT * LEAF_THROUGH * (mix(sun, door, 0.5) * (1.0 - facing));
  }
  let fill = ambient + SKY_IN * doorLight(at, normal) + sunBounce(at, normal);
  let shade = cornerShade(s);
  // A polished thing mirrors more the more it is looked along.
  let along = pow(1.0 - max(dot(normal, -view), 0.0), 5.0);
  let floored = m.gloss > 0.0 && s.normal.y > 0.9 && s.kind != PLASTIC;
  // The doorway and the sun in it are so much brighter than the room that a
  // floor let go all the way to a mirror would show nothing of itself.
  let mirror = min(m.gloss * (0.04 + 0.96 * along), select(1.0, SILL_MIRROR, floored));
  let power = mix(6.0, 600.0, m.gloss * m.gloss);
  let half = normalize(SUN_DIR - view);
  let glint = pow(max(dot(normal, half), 0.0), power) * (power + 8.0) / 25.0;
  var colour = m.albedo * (fill * shade + direct) + m.emission
    + SUN_LIGHT * (facing * sun * glint * mirror);
  if (s.kind == PLASTIC) {
    // Plastic's highlight here is the doorway's sky, mirrored blurred, and
    // held under a mirror's: the sky is bright enough to paint a face white.
    colour += SKY_IN * throughDoor(at, reflect(view, normal), SKIN_BLUR)
      * (min(0.04 + 0.96 * along, 0.2) * shade);
  }
  if (floored) {
    let plane = normalize(s.normal + RIPPLE * m.relief);
    let blur = BLUR * (1.0 - m.gloss);
    // Where the frame cannot follow the reflection out of the doorway, the
    // floor shows the sky it opens on.
    let fallback = SKY_IN * throughDoor(at, turnedToShell(reflect(s.view, plane)), blur);
    mirroring = Mirror(mirror, plane, blur, fallback);
  }
  return colour;
}
`,ox,sI.f,oR,sg.c,sw,eW.f),oW=({shader:e,air:t},...r)=>`diagnostic(off, derivative_uniformity);

${(0,ey.a)([(0,ey.K)("air",`const AIR = ${oA(t)};`),e,oN,ox,...r])}`,oP=(0,ey.K)("cube/entities/theme/dwelling/household/lib/household",`
/// The word of the room's side \`side\` (0 east, 1 south, 2 west, 3 north).
fn sideWord(s: Surf, side: u32) -> u32 {
  return hashOf(s.seed, side + 0x5du);
}

/// The word of the wall an upright point is on: sideWord of the side it closes.
fn wallWord(s: Surf) -> u32 {
  let eastWest = select(0u, 2u, s.normal.x > 0.0);
  let northSouth = select(1u, 3u, s.normal.z > 0.0);
  return
    sideWord(
      s,
      select(northSouth, eastWest, abs(s.normal.x) > abs(s.normal.z)),
    );
}

/// How far \`p\` is outside a box \`half\` each way from the origin; negative inside.
fn boxAway(p: vec2f, half: vec2f) -> f32 {
  let d = abs(p) - half;
  return max(d.x, d.y);
}

/// 1 where \`away\` is negative, 0 past \`soft\`.
fn within(away: f32, soft: f32) -> f32 {
  return 1.0 - smoothstep(0.0, soft, away);
}

/// \`a\` modulo \`n\`, never negative.
fn wrapped(a: i32, n: i32) -> i32 {
  return ((a % n) + n) % n;
}

/// From the nearest lamp of a \`grid\`-a-side ceiling to a floor or ceiling
/// point, in metres east and south.
fn fromLamp(s: Surf, grid: i32) -> vec2f {
  let pitch = ROOM.xz / f32(grid);
  return (fract(s.p.xz / pitch) - 0.5) * pitch;
}

/// How brightly the room's own lamps burn right now, 0 to 1.
fn burning(s: Surf, lamps: Lamps) -> f32 {
  return lampLevel(s, vec2i(0), litOf(s), lamps.stutter);
}

/// A point of a half-drop repeat \`size\` across: xy from its cell's middle,
/// z the cell's own number.
fn halfDrop(uv: vec2f, size: vec2f, salt: u32) -> vec3f {
  let column = floor(uv.x / size.x);
  let v = uv.y / size.y + 0.5 * (column - 2.0 * floor(column * 0.5));
  let q = vec2f(fract(uv.x / size.x) - 0.5, fract(v) - 0.5) * size;
  return vec3f(q, unitOf(cellHash(vec2i(i32(column), i32(floor(v))), salt)));
}

/// A point on one board of a boarded face.
struct Board {
  /// Metres to the board's nearest edge.
  edge: f32,
  /// The board's own number in [0, 1).
  word: f32,
  /// Metres along and across the board, from a start of its own.
  at: vec2f,
}

/// Boards \`width\` across and \`length\` long, laid along x, each row's joints
/// where its own roll puts them.
fn boards(uv: vec2f, width: f32, length: f32, salt: u32) -> Board {
  let row = i32(floor(uv.y / width));
  let along = uv.x / length + unitOf(cellHash(vec2i(row, 0), salt));
  let local = vec2f(fract(along) * length, fract(uv.y / width) * width);
  let word = unitOf(cellHash(vec2i(i32(floor(along)), row), salt + 1u));
  let edge = min(min(local.x, length - local.x), min(local.y, width - local.y));
  return Board(edge, word, local + word * 37.0);
}

/// Blocks \`width\` across and \`ratio\` times as long, laid herringbone.
fn herringbone(uv: vec2f, width: f32, ratio: i32, salt: u32) -> Board {
  let p = uv / width;
  let i = i32(floor(p.x));
  let j = i32(floor(p.y));
  let turn = wrapped(i - j, 2 * ratio);
  var local = vec2f(f32(turn) + fract(p.x), fract(p.y));
  var id = vec2i(i - turn, j);
  if (turn >= ratio) {
    let up = 2 * ratio - 1 - turn;
    local = vec2f(f32(up) + fract(p.y), fract(p.x));
    id = vec2i(i, j - up);
  }
  let word = unitOf(cellHash(id, salt + select(0u, 1u, turn >= ratio)));
  let edge =
    min(min(local.x, f32(ratio) - local.x), min(local.y, 1.0 - local.y));
  return Board(edge * width, word, local * width + word * 37.0);
}

/// Wood's figure at a board point, 0 (the dark of a ring) to 1.
fn figure(at: vec2f, salt: u32) -> f32 {
  let wave = fbm(vec2f(at.x * 1.2, at.y * 9.0), salt, 3);
  let rings = 0.5 + 0.5 * sin(at.y * 70.0 + wave * 16.0);
  let pores = valueNoise(vec2f(at.x * 14.0, at.y * 420.0), salt + 7u);
  return 0.5 * rings + 0.3 * wave + 0.2 * pores;
}
`,ox,sI.f,oR),oH=(0,ey.K)("cube/entities/theme/dwelling/attic/config/attic",`
fn brickwork(s: Surf) -> Material {
  let y = s.p.y;
  let course = floor(y / 0.075);
  let at = vec2f(s.uv.x / 0.225 + 0.5 * fract(course * 0.5) * 2.0, y / 0.075);
  let f = fract(at);
  let edge = min(min(f.x, 1.0 - f.x) * 0.225, min(f.y, 1.0 - f.y) * 0.075);
  let face = smoothstep(0.004, 0.011, edge);
  let roll = cellHash(vec2i(floor(at)), 0x130u);
  let fired = unitOf(roll);
  let rough = fbm(s.uv * 45.0, 0x131u, 3);
  var brick =
    mix(
      vec3f(0.25, 0.07, 0.04),
      vec3f(0.12, 0.045, 0.035),
      fired * fired,
    ) * (0.7 + 0.5 * rough);
  brick = mix(brick, vec3f(0.3, 0.2, 0.1), step(0.9, unitOf(mix32(roll))));
  let lime =
    smoothstep(
      0.42,
      0.62,
      fbm(s.uv * vec2f(1.6, 2.4), s.seed ^ 0x132u, 4)
        + 0.25 * rough
        - 0.3 * smoothstep(0.3, 2.0, y),
    );
  brick =
    mix(brick, vec3f(0.44, 0.42, 0.36) * (0.8 + 0.25 * rough), 0.85 * lime);
  let soot =
    smoothstep(
      0.6,
      0.8,
      fbm(vec2f(s.uv.x * 0.9, y * 0.35), s.seed ^ 0x133u, 3),
    ) * smoothstep(0.6, ROOM.y, y);
  let mortar = vec3f(0.3, 0.27, 0.21) * (0.7 + 0.4 * rough);
  let albedo = mix(mortar, brick, face) * (1.0 - 0.75 * soot);
  return
    embossed(
      s,
      matte(albedo),
      face * (1.0 + 0.25 * rough + 0.3 * fired) + 0.2 * lime,
      0.006,
    );
}

fn dusty(s: Surf) -> Material {
  let plank = boards(s.uv, 0.19, 3.4, 0x134u);
  let grain = figure(plank.at, 0x135u);
  let gap = smoothstep(0.0, 0.006, plank.edge);
  let pine =
    mix(
      vec3f(0.14, 0.085, 0.04),
      vec3f(0.22, 0.14, 0.065),
      plank.word,
    ) * (0.55 + 0.7 * grain);
  let nail =
    within(
      length(repeated(s.uv, vec2f(0.4, 0.19)) - vec2f(0.0, 0.05)) - 0.005,
      0.003,
    );
  let walked = smoothstep(0.42, 0.6, fbm(s.uv * 0.5, 0x136u, 4));
  let fur = (1.0 - 0.85 * walked) * (0.7 + 0.3 * fbm(s.uv * 7.0, 0x137u, 3));
  var albedo = pine * mix(0.25, 1.0, gap);
  albedo = mix(albedo, vec3f(0.03, 0.025, 0.02), nail);
  albedo = mix(albedo, vec3f(0.2, 0.19, 0.17), 0.75 * fur * gap);
  let floor = polished(albedo, 0.18 * walked * gap);
  return
    embossed(
      s,
      floor,
      gap * (1.0 + 0.2 * grain) + 0.3 * fur + 0.4 * plank.word,
      0.004,
    );
}

fn raftered(s: Surf) -> Material {
  let pitch = 0.6;
  let across = spaced(s.uv.x, pitch);
  let rafter = within(abs(across) - 0.035, 0.004);
  let lath = boards(s.uv.yx, 0.12, 2.2, 0x138u);
  let felt =
    vec3f(0.035, 0.03, 0.028) * (0.6 + 0.8 * fbm(s.uv * 12.0, 0x139u, 3));
  let slat =
    mix(
      felt,
      vec3f(0.1, 0.065, 0.035) * (0.5 + 0.8 * figure(lath.at, 0x13au)),
      smoothstep(0.012, 0.02, lath.edge),
    );
  let oak =
    vec3f(0.16, 0.1, 0.05) * (0.45 + 0.8 * figure(
      vec2f(s.uv.y, across * 2.5),
      0x13bu,
    ));

  let off = fromLamp(s, 1);
  let r = length(off);
  let bulb = within(r - 0.034, 0.004);
  let holder = band(r, 0.05, 0.018);
  let on = burning(s, lamps());
  let glow = lamps().colour * (14.0 * bulb * on);
  var albedo = mix(slat, oak, rafter);
  albedo = mix(albedo, vec3f(0.03), holder);
  albedo = mix(albedo, vec3f(0.5, 0.45, 0.35), bulb);
  return
    embossed(
      s,
      glowing(albedo, glow),
      3.0 * rafter + 0.5 * smoothstep(0.0, 0.02, lath.edge) + 2.0 * holder,
      0.03,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return brickwork(s);
    }
    case FLOOR, OWNED: {
      return dusty(s);
    }
    case CEILING: {
      return raftered(s);
    }
    case TRIM: {
      return
        polished(
          vec3f(0.16, 0.1, 0.05) * (0.45 + 0.8 * figure(
            s.uv.yx * vec2f(1.0, 2.0),
            0x13bu,
          )),
          0.1,
        );
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,oy,oN,oP),oq={name:"Attic",air:lL(lR(2760210)),pillar:.018,dark:.38,sound:{footing:"hollow",hum:0,air:.3,echo:.5},decor:[{thing:"cardboard-box",perRoom:1.6},{thing:"crate",perRoom:.5},{thing:"mattress",perRoom:.3},{thing:"mannequin",perRoom:.15},{thing:"mirror",perRoom:.2},{thing:"rug",perRoom:.2},{thing:"tank",perRoom:.2},{thing:"ladder",perRoom:.2}],shader:{...oH,needs:[...oH.needs,oT("attic",{lamp:[3.6,2.3,1.05],ambient:[.006,.004,.003],grid:1,panel:[.1,.1],stutter:.12,visibility:15,exposure:1.1,glow:.3,fringe:.006,vignette:.5,noise:.026})]}},oU=(0,ey.K)("cube/entities/theme/dwelling/bathroom/config/bathroom",`
const GLAZED = 0.15;

fn glazed(s: Surf) -> Material {
  let y = s.p.y;
  let at = vec2f(s.uv.x, y);
  let pencil = band(y, 1.065, 0.03);
  let tile = tiling(at, GLAZED, 0.005, 0xc0u);
  let q = repeated(at, vec2f(GLAZED));
  let low = within(y - 1.05, 0.002);
  let gone = step(0.996, tile.y) * (1.0 - pencil);
  let mint = vec3f(0.2, 0.4, 0.33);
  let white = vec3f(0.56, 0.57, 0.53);
  let craze = worley(at * 70.0 + tile.y * 31.0, 0xc1u).x;
  var face =
    mix(white, mint, low)
      * (0.9 + 0.14 * fract(tile.y * 9.0))
      * (0.93 + 0.1 * smoothstep(0.0, 0.3, craze));
  face = mix(face, vec3f(0.012, 0.014, 0.014), pencil);
  let comb = 0.5 + 0.5 * cos(at.x * 700.0);
  let bed = vec3f(0.22, 0.2, 0.17) * (0.7 + 0.4 * comb);
  let rising = 1.0 - smoothstep(0.0, 0.5, y) + smoothstep(1.9, ROOM.y, y);
  let mould = rising * fbm(at * 5.0, s.seed ^ 0xc2u, 3);
  let grout =
    mix(
      vec3f(0.3, 0.3, 0.27),
      vec3f(0.03, 0.035, 0.025),
      clamp(1.6 * mould, 0.0, 1.0),
    );
  let seam =
    tile.x * (1.0 - pencil) + pencil * band(fract(at.x / 0.2) * 0.2, 0.1, 0.19);
  let scale =
    smoothstep(
      0.6,
      0.75,
      fbm(vec2f(at.x * 11.0, y * 0.6), s.seed ^ 0xc3u, 3),
    ) * (1.0 - smoothstep(0.2, 1.6, y));
  var albedo = mix(grout, mix(face, bed, gone), seam);
  albedo = mix(albedo, vec3f(0.42, 0.33, 0.2), 0.5 * scale);
  let pillow = seam * (1.0 - 14.0 * dot(q, q) / GLAZED) * (1.0 - gone);
  let wall = polished(albedo, 0.85 * seam * (1.0 - gone) * (1.0 - 0.6 * scale));
  return
    embossed(
      s,
      wall,
      0.5 * seam + pillow - 0.6 * gone * seam + 0.1 * gone * comb,
      0.004,
    );
}

fn mosaic(s: Surf) -> Material {
  let hex = honeycomb(s.uv / 0.05);
  let reach = max(dot(abs(hex.xy), vec2f(0.5, HEX_ROW)), abs(hex.x));
  let joint = smoothstep(0.0, 0.07, 0.5 - reach);
  let column = i32(round(hex.z * 2.0));
  let row = i32(round(hex.w / HEX_ROW));
  let dot6 =
    wrapped(column + 3 * (wrapped(row, 4) / 2), 6) == 0 && wrapped(row, 2) == 0;
  let word = unitOf(cellHash(vec2i(column, row), 0xc4u));
  let china =
    select(
      vec3f(0.5, 0.5, 0.46),
      vec3f(0.02, 0.025, 0.03),
      dot6,
    ) * (0.9 + 0.14 * word);
  let dirt = fbm(s.uv * 1.6, 0xc5u, 3);
  let grout = vec3f(0.16, 0.15, 0.12) * (0.5 + 0.7 * dirt);

  let pool = smoothstep(0.42, 0.6, fbm(s.uv * 0.6, 0xc6u, 3));
  let drip = worley(s.uv * 0.9, 0xc7u);
  let beat = fract(s.time * (0.25 + 0.2 * drip.y) + drip.y * 7.0);
  let ring =
    sin((drip.x - beat * 0.5) * 90.0)
      * within(abs(drip.x - beat * 0.5) - 0.05, 0.05)
      * (1.0 - beat);
  let floor =
    polished(
      mix(grout, china, joint) * (1.0 - 0.3 * pool),
      mix(0.55 * joint, 0.96, pool),
    );
  return
    embossed(
      s,
      floor,
      (joint + 0.5 * word) * (1.0 - pool) + 0.8 * ring * pool,
      0.002,
    );
}

fn mouldy(s: Surf) -> Material {
  let spot = worley(s.uv * 38.0, 0xc8u);
  let wet =
    clamp(
      damp(s) + smoothstep(0.6, 0.8, fbm(s.uv * 0.5, s.seed ^ 0xc9u, 4)),
      0.0,
      1.0,
    );
  let colony = within(spot.x - 0.3 * spot.y, 0.12) * wet;
  let blister = smoothstep(0.55, 0.7, fbm(s.uv * 6.0, s.seed ^ 0xcau, 3)) * wet;
  let paint = vec3f(0.5, 0.52, 0.5) * (0.92 + 0.08 * fbm(s.uv * 3.0, 0xcbu, 2));
  var albedo = mix(paint, vec3f(0.03, 0.04, 0.03), 0.85 * colony);

  let off = fromLamp(s, 2);
  let r = length(off);
  let lens = within(r - 0.13, 0.004);
  let rim = band(r, 0.15, 0.035);
  let guard = lens * max(band(off.x, 0.0, 0.012), band(off.y, 0.0, 0.012));
  let ribs = 0.8 + 0.2 * cos(r * 260.0);
  let glow =
    lamps().colour * (6.0 * lens * ribs * (1.0 - guard) * burning(s, lamps()));
  albedo = mix(albedo, vec3f(0.5, 0.52, 0.5), lens);
  albedo = mix(albedo, vec3f(0.05, 0.055, 0.06), max(rim, guard));
  let ceiling = Material(albedo, glow, 0.35 + 0.3 * wet, vec3f(0.0));
  return
    embossed(
      s,
      ceiling,
      0.4 * blister + 3.0 * rim + 2.0 * guard - 0.15 * colony,
      0.006,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return glazed(s);
    }
    case FLOOR, OWNED: {
      return mosaic(s);
    }
    case CEILING: {
      return mouldy(s);
    }
    case TRIM: {
      return
        polished(
          vec3f(0.5, 0.52, 0.5) * (0.9 + 0.1 * fbm(s.uv * 9.0, 0xcbu, 2)),
          0.6,
        );
    }
    default: {
      return stuff(s);
    }
  }
}
`,oy,oN,oP,oS,ox,sI.f),oB={name:"Bathroom",air:lL(lR(0x9aa8a4)),pillar:.02,dark:.05,sound:{footing:"wet",hum:50,air:.25,echo:2.6},decor:[{thing:"mirror",perRoom:1},{thing:"drain",perRoom:.8},{thing:"pipe",perRoom:.8},{thing:"radiator",perRoom:.3},{thing:"curtain",perRoom:.4},{thing:"wet-floor-sign",perRoom:.1},{thing:"vent",perRoom:.4}],shader:{...oU,needs:[...oU.needs,oT("bathroom",{lamp:[1.25,1.45,1.5],ambient:[.012,.015,.015],grid:2,panel:[.26,.26],stutter:.08,visibility:22,exposure:1,glow:.24,fringe:.004,vignette:.3,noise:.014})]}},o$=(0,ey.K)("cube/entities/theme/dwelling/den/config/den",`
fn lamps() -> Lamps {
  return
    Lamps(
      vec3f(4.4, 2.5, 0.95),
      vec3f(0.008, 0.005, 0.003),
      1,
      vec2f(0.3),
      0.04,
    );
}

fn panelling(s: Surf) -> Material {
  let y = s.p.y;
  let width = 0.14;
  let fx = fract(s.uv.x / width) * width;
  let word = unitOf(cellHash(vec2i(i32(floor(s.uv.x / width)), 0), 0xd0u));
  let groove = within(min(fx, width - fx) - 0.003, 0.005);
  let grain = figure(vec2f(y + word * 23.0, fx + word * 3.0), 0xd1u);
  let knot = worley(vec2f(s.uv.x * 9.0, y * 2.2) + word * 9.0, 0xd2u);
  let eye = within(knot.x - 0.07, 0.05) * step(0.8, knot.y);
  let walnut =
    mix(
      vec3f(0.075, 0.032, 0.013),
      vec3f(0.17, 0.08, 0.03),
      word,
    ) * (0.5 + 0.8 * grain);
  let rail = max(within(y - 0.12, 0.003), within(ROOM.y - 0.09 - y, 0.003));
  let handled =
    1.0 - 0.25 * band(y, 1.1, 0.5) * fbm(s.uv * 3.0, s.seed ^ 0xd3u, 3);
  var albedo =
    mix(walnut, vec3f(0.02, 0.008, 0.004), max(groove, eye) * (1.0 - rail));
  albedo = mix(albedo, vec3f(0.06, 0.026, 0.011) * (0.6 + 0.6 * grain), rail);
  let wall = polished(albedo * handled, 0.42 * (1.0 - groove));
  return
    embossed(
      s,
      wall,
      0.12 * grain - (groove + 0.5 * eye) * (1.0 - rail) + 1.5 * rail,
      0.006,
    );
}

fn shag(s: Surf) -> Material {
  let tuft = worley(s.uv * 95.0, 0xd4u);
  let lie = fbm(s.uv * 5.0, 0xd5u, 3);
  let bald = fbm(s.uv * 0.5, 0xd6u, 3);
  let orange = mix(vec3f(0.2, 0.05, 0.007), vec3f(0.27, 0.11, 0.016), lie);
  let lain = smoothstep(0.55, 0.8, bald);
  let wool =
    mix(orange, vec3f(0.12, 0.04, 0.01), lain)
      * (0.3 + 1.2 * tuft.x)
      * (0.8 + 0.4 * tuft.y);
  return
    embossed(s, matte(wool), (tuft.x + 0.5 * lie) * (1.0 - 0.7 * lain), 0.006);
}

fn beamed(s: Surf) -> Material {
  let pitch = 1.25;
  let across = spaced(s.uv.x, pitch);
  let beam = within(abs(across) - 0.08, 0.004);
  let grain = figure(vec2f(s.uv.y, across * 2.0), 0xd7u);
  let wood = vec3f(0.045, 0.02, 0.009) * (0.5 + 0.9 * grain);
  let stipple = worley(s.uv * 45.0, 0xd8u).x;
  let board =
    vec3f(0.4, 0.3, 0.16)
      * (0.82 + 0.18 * stipple)
      * (1.0 - 0.5 * damp(s))
      * (0.75 + 0.25 * fbm(s.uv * 0.9, s.seed ^ 0xd9u, 3));
  let off = fromLamp(s, 1);
  let r = length(off);
  let globe = within(r - 0.14, 0.006);
  let collar = band(r, 0.155, 0.02);
  let swirl = 0.6 + 0.4 * fbm(off * 30.0, 0xdau, 3);
  let glow =
    lamps().colour * (3.4
      * globe
      * swirl
      * (0.55 + 0.45 * within(r - 0.03, 0.09))
      * burning(s, lamps()));
  var albedo = mix(board, wood, beam);
  albedo = mix(albedo, vec3f(0.3, 0.12, 0.02), globe);
  albedo = mix(albedo, vec3f(0.3, 0.2, 0.05), collar);
  let ceiling = Material(albedo, glow, 0.3 * beam + 0.6 * collar, vec3f(0.0));
  return
    embossed(
      s,
      ceiling,
      3.0 * beam + 0.1 * stipple + 0.3 * beam * grain - 1.0 * globe,
      0.02,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return panelling(s);
    }
    case FLOOR, OWNED: {
      return shag(s);
    }
    case CEILING: {
      return beamed(s);
    }
    case TRIM: {
      return
        polished(
          vec3f(0.06, 0.026, 0.011) * (0.5 + 0.8 * figure(s.uv.yx, 0xd1u)),
          0.42,
        );
    }
    default: {
      return stuff(s);
    }
  }
}

fn themeLight(s: Surf, m: Material) -> vec3f {
  return haze(roomLight(s, m, lamps()), s, AIR, 34.0);
}

/// The frame off a worn home-video tape. Brightness keeps most of its
/// detail and colour is smeared a few hundredths of the screen to the
/// right; every line sits a little off its neighbours, far off inside a band
/// of snow that rolls up the picture, and the bottom lines tear sideways
/// where the heads switch.
fn themeLens(l: Lens) -> vec3f {
  let line = u32(l.uv.y * 262.0);
  let frame = u32(l.time * 30.0);
  let roll = 1.0 - fract(l.time * 0.045);
  let fault = within(abs(l.uv.y - roll) - 0.012, 0.035);
  let shake = unitOf(hashOf(line, frame)) - 0.5;
  let foot = smoothstep(0.955, 0.975, l.uv.y);
  let tear = foot * (0.05 + 0.03 * sin(l.time * 2.3) + 0.04 * shake);
  let uv = vec2f(l.uv.x + shake * (0.0012 + 0.03 * fault) + tear, l.uv.y);

  let sharp =
    0.5 * sceneAt(uv).rgb + 0.25 * (sceneAt(
      uv + vec2f(0.0016, 0.0),
    ).rgb + sceneAt(uv - vec2f(0.0016, 0.0)).rgb);
  var smear = vec3f(0.0);
  for (var tap = 0; tap < 6; tap++) {
    smear += sceneAt(uv - vec2f(0.0035 * f32(tap) + 0.002, 0.0)).rgb;
  }
  smear = smear / 6.0;
  let weights = vec3f(0.3, 0.59, 0.11);
  let colour =
    smear * clamp(
      dot(sharp, weights) / max(dot(smear, weights), 1e-4),
      0.0,
      3.0,
    );
  let film = tonemap((mix(sharp, colour, 0.85) + glowAt(uv) * 0.22) * 1.15);
  let luma = dot(film, weights);
  var tape =
    (vec3f(luma) + (film - vec3f(luma)) * vec3f(1.35, 1.1, 0.9)) * 0.9 + vec3f(
      0.035,
      0.03,
      0.04,
    );
  tape *= 0.94 + 0.06 * cos(l.uv.y * 262.0 * 6.2831853);
  let snow = unitOf(hashOf(hashOf(u32(l.uv.x * 420.0), line), frame));
  let dropout = step(0.997, unitOf(hashOf(line / 2u, frame))) * step(snow, 0.5);
  tape =
    mix(
      tape,
      vec3f(0.85),
      max(
        fault * step(0.72, snow),
        max(0.7 * foot * step(0.55, snow), dropout),
      ),
    );
  tape += (snow - 0.5) * 0.045;
  return tape * vignette(l, 0.3);
}
`,ox,sI.f,oy,oN,oR,oP,oM,ok),oj=lL(lR(787971)),oK=(0,ey.K)("cube/entities/theme/dwelling/drawing/config/drawing",`
const SUGAR = vec3f(0.62, 0.57, 0.45);

fn lamps() -> Lamps {
  return Lamps(vec3f(1.0), vec3f(0.0), 1, vec2f(0.4), 0.0);
}

/// \`colour\` scribbled over the paper in strokes leaning \`lean\` radians,
/// the paper's tooth showing through wherever the wax skipped.
fn wax(uv: vec2f, colour: vec3f, lean: f32, salt: u32) -> vec3f {
  let along = vec2f(cos(lean), sin(lean));
  let stroke =
    fbm(
      vec2f(dot(uv, vec2f(-along.y, along.x)) * 26.0, dot(uv, along) * 1.4),
      salt,
      3,
    );
  let tooth = valueNoise(uv * 230.0, salt + 5u);
  let cover = smoothstep(0.2, 0.55, stroke + 0.4 * tooth - 0.12);
  return mix(SUGAR, colour, cover * (0.8 + 0.2 * tooth));
}

/// A line drawn by hand along where \`away\` is nought, \`width\` thick.
fn drawn(uv: vec2f, away: f32, width: f32) -> f32 {
  let wobble = 0.012 * (fbm(uv * 4.0, 0x140u, 2) - 0.5);
  return
    band(away + wobble, 0.0, width) * (0.65 + 0.35 * valueNoise(
      uv * 230.0,
      0x141u,
    ));
}

/// How many pictures a wall carries, and the metres from one's middle to the
/// next: all of them short of where a doorway may be cut.
const PICTURES = 3.0;
const PICTURE_PITCH = DOORWAY_AT / PICTURES;

fn houseWall(s: Surf) -> Material {
  let y = s.p.y;
  let at = vec2f(alongWall(s), y);
  let slot = floor(at.x / PICTURE_PITCH);
  let x = at.x - (slot + 0.5) * PICTURE_PITCH;
  let roll = hashOf(wallWord(s), u32(slot) + 0x142u);
  let what = select(1.0, unitOf(roll), slot < PICTURES);
  let lean = 0.6 + 0.5 * unitOf(mix32(s.seed));
  var crayon = wax(s.uv, vec3f(0.6, 0.42, 0.06), lean, 0x143u);
  var ink = 0.0;

  if (what < 0.55) {
    let pane = boxAway(vec2f(x, y - 1.3), vec2f(0.36, 0.33));
    crayon =
      mix(
        crayon,
        wax(s.uv, vec3f(0.12, 0.3, 0.6), -0.5, 0x144u),
        within(pane, 0.004),
      );
    let drape = max(pane, 0.22 - abs(x) - 0.5 * (y - 1.0));
    crayon =
      mix(
        crayon,
        wax(s.uv, vec3f(0.55, 0.08, 0.1), 1.4, 0x145u),
        within(drape, 0.004) * step(what, 0.3),
      );
    let bars = min(abs(x), abs(y - 1.3));
    ink =
      max(
        drawn(s.uv, pane, 0.014),
        drawn(s.uv, bars, 0.01) * within(pane, 0.004),
      );
  } else if (what < 0.8) {
    let leaf = boxAway(vec2f(x, y - 0.8), vec2f(0.34, 0.86));
    crayon =
      mix(
        crayon,
        wax(s.uv, vec3f(0.3, 0.13, 0.04), 1.57, 0x146u),
        within(leaf, 0.004),
      );
    let knob = length(vec2f(x - 0.22, y - 0.85)) - 0.035;
    crayon = mix(crayon, vec3f(0.6, 0.5, 0.05), within(knob, 0.004));
    ink = max(drawn(s.uv, leaf, 0.014), drawn(s.uv, knob, 0.008));
  }

  let bed = floor(at.x / 0.36);
  let fx = at.x - (bed + 0.5) * 0.36;
  let tall = 0.2 + 0.22 * unitOf(hashOf(wallWord(s), u32(bed) + 0x147u));
  let stem = drawn(s.uv, abs(fx + 0.03 * sin(y * 20.0)), 0.012) * step(y, tall);
  let bloom = length(vec2f(fx, y - tall)) - 0.06;
  let petal = vec3f(0.6, 0.07, 0.1 + 0.4 * unitOf(hashOf(u32(bed), 0x148u)));
  let grass = within(y - 0.07 - abs(spaced(at.x, 0.05)), 0.004);
  crayon = mix(crayon, vec3f(0.07, 0.33, 0.06), max(stem, grass));
  crayon = mix(crayon, wax(s.uv, petal, 0.3, 0x149u), within(bloom, 0.004));
  crayon = mix(crayon, vec3f(0.62, 0.5, 0.05), within(bloom + 0.04, 0.004));
  ink = max(ink, drawn(s.uv, bloom, 0.008));
  return matte(mix(crayon, vec3f(0.03, 0.025, 0.03), ink));
}

fn planked(s: Surf) -> Material {
  let crayon = wax(s.uv, vec3f(0.42, 0.2, 0.05), 0.08, 0x14au);
  let row = (fract(s.uv.y / 0.5) - 0.5) * 0.5;
  let butt = (fract(s.uv.x / 1.7 + 0.37 * floor(s.uv.y / 0.5)) - 0.5) * 1.7;
  let ink = max(drawn(s.uv, row, 0.012), drawn(s.uv, butt, 0.01));
  return matte(mix(crayon, vec3f(0.03, 0.025, 0.03), ink));
}

fn sky(s: Surf) -> Material {
  let puff = fbm(s.uv * 0.9, s.seed ^ 0x14bu, 3) - 0.56;
  var crayon = wax(s.uv, vec3f(0.2, 0.42, 0.7), 0.9, 0x14cu);
  crayon = mix(crayon, mix(SUGAR, vec3f(0.7), 0.6), within(-puff, 0.01));
  var ink = drawn(s.uv, puff, 0.012);
  let off = fromLamp(s, 1);
  let r = length(off);
  let ray = abs(fract(atan2(off.y, off.x) * 1.9098593) - 0.5);
  let up = litOf(s);
  let disc = within(r - 0.3, 0.006);
  let rays = within(ray * r - 0.025, 0.01) * step(0.38, r) * step(r, 0.75) * up;
  let sun = mix(vec3f(0.5, 0.5, 0.56), vec3f(0.75, 0.55, 0.04), up);
  crayon = mix(crayon, wax(s.uv, sun, 0.4, 0x14du), max(disc, rays));
  let smile =
    max(
      abs(length(off - vec2f(0.0, -0.02)) - 0.16) - 0.008,
      -off.y - 0.02 + 0.09,
    );
  let eyes = length(vec2f(abs(off.x) - 0.09, off.y + 0.08)) - 0.022;
  ink =
    max(
      ink,
      max(
        drawn(s.uv, r - 0.3, 0.012),
        max(within(smile, 0.004), within(eyes, 0.004)) * up,
      ),
    );
  return matte(mix(crayon, vec3f(0.03, 0.025, 0.03), ink));
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return houseWall(s);
    }
    case FLOOR, OWNED: {
      return planked(s);
    }
    case CEILING: {
      return sky(s);
    }
    case TRIM: {
      return matte(wax(s.uv, vec3f(0.5, 0.1, 0.08), 1.5, 0x14eu));
    }
    default: {
      let made = stuff(s);
      return
        matte(
          wax(s.uv * 3.0, made.albedo * 1.6 + made.emission * 0.3, 0.7, 0x14fu),
        );
    }
  }
}

/// Nothing here is lit: a face is its crayon, by day where the suns around
/// it are up and by a blue night where they are not, the one turning into
/// the other across a room's width so no line shows at an open side.
fn themeLight(s: Surf, m: Material) -> vec3f {
  let day = smoothstep(0.0, 0.3, lampReach(s, s.normal, 0.0, lamps()).z);
  let face = 0.86 + 0.14 * abs(s.normal.y) + 0.08 * s.normal.x;
  return m.albedo * face * mix(vec3f(0.16, 0.2, 0.42), vec3f(1.0), day);
}

/// The frame as a drawing: the scene's flat colour on paper, and a black
/// wax line wherever the picture turns a corner or one thing stands in front
/// of another, redrawn six times a second by a hand that never repeats itself.
fn themeLens(l: Lens) -> vec3f {
  let take = f32(u32(l.time * 6.0) % 16u);
  let wobble =
    vec2f(
      valueNoise(l.uv * 11.0 + take * 3.1, 0x150u),
      valueNoise(l.uv * 11.0 - take * 2.3, 0x151u),
    ) - 0.5;
  let uv = l.uv + wobble * 0.007;
  let px = vec2f(l.size.y / l.size.x, 1.0) * 0.0035;
  let here = sceneAt(uv);
  let z = 1.0 / max(here.a, 0.05);
  let east = 1.0 / max(sceneAt(uv + vec2f(px.x, 0.0)).a, 0.05);
  let west = 1.0 / max(sceneAt(uv - vec2f(px.x, 0.0)).a, 0.05);
  let north = 1.0 / max(sceneAt(uv - vec2f(0.0, px.y)).a, 0.05);
  let south = 1.0 / max(sceneAt(uv + vec2f(0.0, px.y)).a, 0.05);
  let bend = (abs(east + west - 2.0 * z) + abs(north + south - 2.0 * z)) / z;
  let tooth = valueNoise(l.pixel * 0.45, 0x152u);
  let line = smoothstep(0.012, 0.035, bend) * (0.7 + 0.3 * tooth);
  let page = pow(clamp(here.rgb, vec3f(0.0), vec3f(1.0)), vec3f(1.0 / 2.2));
  let drawing = mix(page, vec3f(0.07, 0.06, 0.07), line);
  return drawing * (0.94 + 0.06 * tooth) * vignette(l, 0.18);
}
`,ox,sI.f,oy,oN,oR,oP,oM,ok),oY=lL(lR(0xd8cfb8)),oX=(0,ey.K)("cube/entities/theme/dwelling/garage/config/garage",`
/// How far \`w\` is outside the tool that hung in a pegboard bay rolled
/// \`what\`: a hammer, a spanner, a saw, or nothing at all.
fn toolAway(w: vec2f, what: f32) -> f32 {
  if (what < 0.3) {
    return
      min(
        boxAway(w + vec2f(0.0, 0.04), vec2f(0.014, 0.15)),
        boxAway(w - vec2f(0.012, 0.12), vec2f(0.065, 0.024)),
      );
  }
  if (what < 0.55) {
    let jaw =
      max(
        length(w - vec2f(0.0, 0.15)) - 0.036,
        -boxAway(w - vec2f(0.0, 0.175), vec2f(0.014, 0.03)),
      );
    return
      min(
        min(boxAway(w, vec2f(0.012, 0.14)), jaw),
        abs(length(w + vec2f(0.0, 0.15)) - 0.022) - 0.01,
      );
  }
  if (what < 0.75) {
    let blade =
      boxAway(
        vec2f(w.x - 0.04, w.y + (w.x - 0.04) * 0.14),
        vec2f(0.17, 0.05 - (w.x + 0.13) * 0.09),
      );
    return min(blade, boxAway(w + vec2f(0.17, -0.02), vec2f(0.045, 0.06)));
  }
  return 1.0;
}

fn pegboard(s: Surf) -> Material {
  let y = s.p.y;
  let along = alongWall(s);
  let wall = wallWord(s);

  let flake = worley(s.uv * vec2f(38.0, 60.0), 0x110u);
  let strand =
    mix(
      vec3f(0.3, 0.2, 0.09),
      vec3f(0.14, 0.08, 0.03),
      flake.y,
    ) * (0.75 + 0.5 * flake.x);
  let sheet = 1.0 - tiling(vec2f(s.uv.x, y + 0.1), 1.22, 0.004, 0x111u).x;
  let scuffed =
    1.0 - 0.4 * smoothstep(
      0.5,
      0.75,
      fbm(s.uv * vec2f(2.0, 5.0), s.seed ^ 0x112u, 3),
    );

  let pitch = 0.025;
  let hole =
    within(
      length((fract(vec2f(s.uv.x, y) / pitch) - 0.5) * pitch) - 0.0032,
      0.0015,
    ) / (1.0 + s.far * s.far / 12.0);
  let bay = floor(along / 0.62);
  let w = vec2f(along - (bay + 0.5) * 0.62, y - 1.62);
  let roll = hashOf(wall, u32(bay) + 0x113u);
  let away = toolAway(w, unitOf(roll));
  let kept = within(away, 0.004);
  let marker = band(away, 0.0, 0.007);
  let hook = within(length(w - vec2f(0.0, 0.31)) - 0.008, 0.003);
  let dust = 0.8 + 0.12 * fbm(s.uv * 2.0, s.seed ^ 0x114u, 3);
  var board = vec3f(0.48, 0.47, 0.42) * mix(dust, 1.04, kept);
  board = mix(board, vec3f(0.03, 0.05, 0.16), marker);
  board = mix(board, vec3f(0.012), hole);

  let low = within(y - 1.1, 0.003);
  let batten = band(y, 1.1, 0.06);
  var albedo = mix(board, strand * scuffed * (1.0 - 0.7 * sheet), low);
  albedo =
    mix(
      albedo,
      vec3f(0.22, 0.15, 0.07) * (0.6 + 0.5 * fbm(
        vec2f(s.uv.x * 3.0, y * 80.0),
        0x115u,
        3,
      )),
      batten,
    );
  albedo = mix(albedo, vec3f(0.4, 0.42, 0.44), hook * (1.0 - low));
  let gloss = mix(0.2, 0.08, low) + 0.6 * hook * (1.0 - low);
  let height =
    mix(
      -0.6 * hole + 2.0 * hook,
      0.4 * flake.x - 0.8 * sheet,
      low,
    ) + 2.5 * batten;
  return embossed(s, polished(albedo, gloss), height, 0.004);
}

fn slab(s: Surf) -> Material {
  let trowel = fbm(s.uv * 1.8 + 3.0 * fbm(s.uv * 0.4, 0x116u, 2), 0x117u, 4);
  let grit = worley(s.uv * 70.0, 0x118u);
  var concrete =
    vec3f(0.16, 0.16, 0.155) * (0.72 + 0.4 * trowel) * (0.9 + 0.15 * grit.y);
  let joint = 1.0 - tiling(s.uv, 2.5, 0.014, 0x119u).x;
  let bay = fract(s.uv.x / 2.5) * 2.5;
  let line = band(bay, 0.35, 0.1) * step(0.35, fbm(s.uv * 5.0, 0x11au, 3));
  let lane = fract(s.uv.x / 2.5 - 0.14) * 2.5;
  let tread =
    0.6 + 0.4 * step(0.5, fract(s.uv.y / 0.045 + 0.3 * sin(lane * 60.0)));
  let tyre =
    max(band(lane, 0.7, 0.19), band(lane, 2.15, 0.19))
      * tread
      * smoothstep(0.3, 0.6, fbm(s.uv * vec2f(2.0, 0.3), 0x11bu, 3));
  let spot = worley(s.uv * 0.8, s.seed ^ 0x11cu);
  let oil =
    within(spot.x - 0.16 - 0.1 * fbm(s.uv * 5.0, 0x11du, 3), 0.1) * step(
      0.72,
      spot.y,
    );
  let sheen = 0.5 + 0.5 * cos(vec3f(0.0, 2.1, 4.2) + spot.x * 22.0);
  concrete = mix(concrete, vec3f(0.42, 0.33, 0.04), 0.85 * line);
  concrete *= 1.0 - 0.55 * tyre;
  concrete =
    mix(concrete, vec3f(0.012, 0.012, 0.014) + 0.012 * sheen, 0.9 * oil);
  concrete = mix(concrete, vec3f(0.03), joint);
  let floor =
    polished(concrete, mix(0.1 + 0.15 * trowel, 0.8, oil) * (1.0 - joint));
  return
    embossed(
      s,
      floor,
      (0.5 * trowel + 0.15 * grit.x) * (1.0 - oil) - 2.0 * joint,
      0.002,
    );
}

fn boarded(s: Surf) -> Material {
  let seam = 1.0 - tiling(s.uv, 1.2, 0.05, 0x11eu).x;
  let tape = seam * (0.85 + 0.15 * fbm(s.uv * 9.0, 0x11fu, 3));
  let screw =
    within(length((fract(s.uv / 0.3) - 0.5) * 0.3) - 0.006, 0.003) * step(
      abs(fract(s.uv.x / 1.2) - 0.5),
      0.13,
    );
  let stain = smoothstep(0.5, 0.7, fbm(s.uv * 0.7, s.seed ^ 0x120u, 4));
  let ring = band(fbm(s.uv * 0.7, s.seed ^ 0x120u, 4), 0.6, 0.012);
  var paper =
    vec3f(0.3, 0.3, 0.28) * (0.9 + 0.1 * valueNoise(s.uv * 90.0, 0x121u));
  paper = mix(paper, vec3f(0.46, 0.45, 0.42), tape);
  paper = mix(paper, paper * vec3f(0.7, 0.55, 0.35), 0.6 * stain + 0.5 * ring);
  paper = mix(paper, vec3f(0.1), screw);

  let off = fromLamp(s, 1);
  let tube = within(boxAway(off, vec2f(0.75, 0.02)), 0.004);
  let batten = within(boxAway(off, vec2f(0.8, 0.05)), 0.004);
  let chain =
    max(band(off.x, 0.55, 0.008), band(off.x, -0.55, 0.008)) * step(
      abs(off.y),
      0.05,
    );
  let glow = lamps().colour * (3.0 * tube * burning(s, lamps()));
  var albedo = mix(paper, vec3f(0.46, 0.47, 0.46), batten);
  albedo = mix(albedo, vec3f(0.1), chain * (1.0 - tube));
  let ceiling = Material(albedo, glow, 0.4 * batten, vec3f(0.0));
  return
    embossed(s, ceiling, 0.4 * tape + 0.2 * screw + 4.0 * batten + tube, 0.008);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return pegboard(s);
    }
    case FLOOR, OWNED: {
      return slab(s);
    }
    case CEILING: {
      return boarded(s);
    }
    case TRIM: {
      return
        polished(
          vec3f(0.42, 0.33, 0.04)
            * (0.7 + 0.4 * fbm(s.uv * 8.0, 0x11au, 3))
            * step(0.5, fract((s.uv.x + s.uv.y) / 0.3)) + vec3f(0.02),
          0.3,
        );
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,oy,oN,oP),oV={name:"Garage",air:lL(lR(658446)),pillar:.02,dark:.2,sound:{footing:"concrete",hum:100,air:.1,echo:1.6},decor:[{thing:"cardboard-box",perRoom:1},{thing:"ladder",perRoom:.3},{thing:"barrel",perRoom:.3},{thing:"crate",perRoom:.4},{thing:"traffic-cone",perRoom:.2},{thing:"cable-reel",perRoom:.2},{thing:"socket",perRoom:.6},{thing:"fire-extinguisher",perRoom:.2}],shader:{...oX,needs:[...oX.needs,oT("garage",{lamp:[4.3,4.9,4.9],ambient:[.005,.006,.007],grid:1,panel:[1.5,.05],stutter:.25,visibility:40,exposure:1,glow:.18,fringe:.006,vignette:.45,noise:.022})]}},oZ=(0,ey.K)("cube/entities/theme/dwelling/grandmother/config/grandmother",`
fn lamps() -> Lamps {
  return
    Lamps(vec3f(4.6, 3.3, 2.0), vec3f(0.012, 0.009, 0.007), 1, vec2f(0.4), 0.0);
}

fn rosePaper(s: Surf) -> Material {
  let y = s.p.y;
  let cell = halfDrop(s.uv, vec2f(0.4, 0.5), 0xa0u);
  let q = cell.xy;
  let r = length(q);
  let turn = atan2(q.y, q.x) + cell.z * 6.0;
  let bloom = within(r - 0.12 - 0.012 * cos(turn * 5.0), 0.004);
  let petal = 0.5 + 0.5 * sin(turn * 3.0 + r * 110.0);
  let heart = within(r - 0.03, 0.012);
  let leafA =
    length((q - vec2f(0.15, -0.07)) * mat2x2f(0.8, 0.6, -1.5, 2.0)) - 0.075;
  let leafB =
    length((q + vec2f(0.14, -0.1)) * mat2x2f(0.8, -0.6, 1.5, 2.0)) - 0.075;
  let leaf = within(min(leafA, leafB), 0.004) * (1.0 - bloom);
  let bud = within(length(abs(q) - vec2f(0.2, 0.25)) - 0.026, 0.004);
  let pin = band(fract(s.uv.x / 0.02) * 0.02, 0.01, 0.002);

  var paper = vec3f(0.47, 0.4, 0.27) * (1.0 - 0.07 * pin);
  paper = mix(paper, vec3f(0.12, 0.2, 0.09) * (0.8 + 0.4 * petal), leaf);
  paper =
    mix(
      paper,
      mix(vec3f(0.42, 0.1, 0.11), vec3f(0.56, 0.27, 0.24), petal),
      bloom,
    );
  paper = mix(paper, vec3f(0.25, 0.04, 0.05), heart * bloom);
  paper = mix(paper, vec3f(0.5, 0.33, 0.12), bud);

  let wall = wallWord(s);
  let size =
    vec2f(
      0.2 + 0.25 * unitOf(mix32(wall)),
      0.16 + 0.2 * unitOf(mix32(wall ^ 0x7u)),
    );
  let middle = vec2f(shortOfDoorway(1.2, size.x + 0.03, unitOf(wall)), 1.42);
  let hung = boxAway(vec2f(alongWall(s), y) - middle, size);
  let kept = within(hung, 0.006) * step(unitOf(mix32(wall ^ 0x1fu)), 0.7);
  let smoke =
    0.62
      + 0.14 * fbm(s.uv * 1.3, s.seed ^ 0xa1u, 3)
      - 0.16 * smoothstep(0.4, ROOM.y, y);
  let outline = band(hung, 0.012, 0.02) * (1.0 - kept);
  paper *=
    mix(
      vec3f(smoke, smoke * 0.94, smoke * 0.78),
      vec3f(1.06),
      kept,
    ) * (1.0 - 0.2 * outline);
  paper = plaster(s, paper);

  let rail = band(y, 1.99, 0.045);
  let frieze = within(2.012 - y, 0.003);
  let skirting = within(y - 0.2, 0.004);
  let wood =
    vec3f(0.11, 0.05, 0.022) * (0.6 + 0.7 * fbm(
      vec2f(s.uv.x * 3.0, y * 90.0),
      0xa2u,
      3,
    ));
  var albedo = mix(paper, plaster(s, vec3f(0.42, 0.35, 0.22)), frieze);
  albedo = mix(albedo, wood, max(rail, skirting));
  let trim = max(rail, skirting);
  let lift = 0.3 * bloom * petal + 0.2 * leaf + 0.1 * pin;
  return
    embossed(
      s,
      polished(albedo, mix(0.05, 0.45, trim)),
      lift * (1.0 - trim) + 6.0 * trim,
      0.003,
    );
}

fn swirlCarpet(s: Surf) -> Material {
  let cell = halfDrop(s.uv, vec2f(0.5, 0.5), 0xa3u);
  let q = cell.xy;
  let r = length(q);
  let turn = atan2(q.y, q.x) * select(-1.0, 1.0, cell.z > 0.5);
  let arm = fract(turn / 3.14159 + r * 9.0);
  let coil = within(r - 0.2, 0.01);
  let lattice =
    within(abs(abs(q.x) + abs(q.y) - 0.27) - 0.014, 0.006) * (1.0 - coil);
  var wool = vec3f(0.075, 0.035, 0.02);
  wool = mix(wool, vec3f(0.36, 0.13, 0.025), coil * step(arm, 0.42));
  wool = mix(wool, vec3f(0.4, 0.27, 0.06), coil * step(arm, 0.14));
  wool = mix(wool, vec3f(0.13, 0.14, 0.04), lattice);
  wool = mix(wool, vec3f(0.3, 0.07, 0.03), within(r - 0.035, 0.008));
  let trodden = 0.75 + 0.35 * fbm(s.uv * 0.5, 0xa4u, 3);
  let pile = valueNoise(s.uv * 260.0, 0xa5u);
  return
    embossed(
      s,
      matte(carpet(s, wool) * trodden * 1.15),
      pile + 0.6 * coil * step(arm, 0.42),
      0.002,
    );
}

fn combed(s: Surf) -> Material {
  let p = s.uv / 0.3;
  let row = floor(p.y * 2.0);
  let upper =
    vec2f(floor(p.x - 0.5 * fract((row + 1.0) * 0.5) * 2.0 + 0.5), row + 1.0);
  let lower = vec2f(floor(p.x - 0.5 * fract(row * 0.5) * 2.0 + 0.5), row);
  let upperAt = vec2f(upper.x + fract((row + 1.0) * 0.5), upper.y * 0.5);
  let lowerAt = vec2f(lower.x + fract(row * 0.5), lower.y * 0.5);
  let near = distance(p, upperAt);
  let fan = select(distance(p, lowerAt), near, near < 0.56);
  let comb = 0.5 + 0.5 * cos(fan * 42.0);
  let off = fromLamp(s, 1);
  let r = length(off);
  let scallop = 0.2 + 0.014 * cos(atan2(off.y, off.x) * 22.0);
  let shade = within(r - scallop, 0.006);
  let tassel = band(r, scallop - 0.012, 0.016);
  let cloth = 0.6 + 0.4 * smoothstep(0.2, 0.0, r);
  let glow =
    lamps().colour
      * vec3f(1.0, 0.82, 0.7)
      * (2.6 * shade * cloth * burning(s, lamps()));
  let white =
    vec3f(0.47, 0.41, 0.29)
      * (0.9 + 0.1 * fbm(s.uv * 2.0, s.seed ^ 0xa6u, 3))
      * (1.0 - 0.5 * damp(s));
  let albedo =
    mix(
      white,
      mix(vec3f(0.5, 0.3, 0.22), vec3f(0.4, 0.26, 0.08), tassel),
      shade,
    );
  return
    embossed(
      s,
      glowing(albedo, glow),
      comb * (1.0 - shade) - 3.0 * shade,
      0.004,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return rosePaper(s);
    }
    case FLOOR, OWNED: {
      return swirlCarpet(s);
    }
    case CEILING: {
      return combed(s);
    }
    case TRIM: {
      return
        polished(
          vec3f(0.11, 0.05, 0.022) * (0.7 + 0.5 * fbm(
            vec2f(s.uv.x * 60.0, s.uv.y * 2.0),
            0xa2u,
            3,
          )),
          0.4,
        );
    }
    default: {
      return stuff(s);
    }
  }
}

fn themeLight(s: Surf, m: Material) -> vec3f {
  return haze(roomLight(s, m, lamps()), s, AIR, 40.0);
}

/// The frame as a colour print forty years in an album: out of focus by a
/// hair, its blacks gone brown and its cyan gone altogether, struck by light
/// down one edge, specked where the emulsion lifted.
fn themeLens(l: Lens) -> vec3f {
  let px = 2.2 / l.size;
  var seen = through(l, 0.34, 0.01) * 0.4;
  seen +=
    0.15 * (sceneAt(l.uv + px).rgb
      + sceneAt(l.uv - px).rgb
      + sceneAt(l.uv + vec2f(px.x, -px.y)).rgb
      + sceneAt(l.uv - vec2f(px.x, -px.y)).rgb);
  let film = tonemap(seen * 1.1);
  let luma = dot(film, vec3f(0.3, 0.59, 0.11));
  var print = mix(vec3f(luma), film, 0.88);
  print = print * vec3f(0.92, 0.84, 0.68) + vec3f(0.1, 0.065, 0.05);
  let leak = smoothstep(0.72, 1.08, l.uv.x + 0.07 * sin(l.uv.y * 5.0));
  print += vec3f(0.5, 0.17, 0.03) * leak * leak;
  let at = l.uv * vec2f(l.size.x / l.size.y, 1.0);
  let speck = worley(at * 26.0, 0xa7u);
  let lifted = step(speck.x, 0.035) * step(0.965, speck.y);
  let hair =
    band(at.x + 0.02 * sin(at.y * 9.0), 0.31, 0.0015) * step(
      0.55,
      fract(at.y * 1.7),
    );
  print = mix(print, vec3f(0.86, 0.8, 0.68), max(lifted, 0.3 * hair));
  return print * vignette(l, 0.5) + grain(l) * 0.03;
}
`,ox,sI.f,oy,oN,oR,oP,oM,ok),oQ=lL(lR(1839626)),oJ=(0,ey.K)("cube/entities/theme/dwelling/guest-room/config/guest-room",`
fn quilted(s: Surf) -> Material {
  let y = s.p.y;
  let size = 0.3;
  let a = fract((s.uv.x + y) / size) - 0.5;
  let b = fract((s.uv.x - y) / size) - 0.5;
  let pillow = pow(max(cos(a * 3.1415927) * cos(b * 3.1415927), 0.0), 0.55);
  let stud = length(vec2f(0.5 - abs(a), 0.5 - abs(b))) * size;
  let button = within(stud - 0.016, 0.003);
  let pucker =
    (0.5 + 0.5 * cos(
      atan2(0.5 - abs(b), 0.5 - abs(a)) * 16.0 + a * 9.0,
    )) * within(stud - 0.09, 0.07);
  let weave = valueNoise(vec2f(s.uv.x * 40.0, y * 900.0), 0x101u);
  let faded = 0.8 + 0.25 * fbm(s.uv * 0.9, s.seed ^ 0x102u, 3);
  let satin =
    vec3f(0.4, 0.15, 0.17)
      * (0.9 + 0.1 * weave)
      * faded
      * (0.72 + 0.28 * pillow);
  let skirting = within(y - 0.15, 0.004);
  let pelmet = within(ROOM.y - 0.1 - y, 0.004);
  let trim = max(skirting, pelmet);
  var albedo = mix(satin, satin * 0.6, button);
  albedo = mix(albedo, vec3f(0.5, 0.47, 0.42), trim);
  let wall = polished(albedo, mix(0.5 + 0.2 * pillow, 0.45, trim));
  let height =
    (pillow
      - 0.12 * pucker
      - 0.35 * button
      + 0.01 * weave) * (1.0 - trim) + 1.4 * trim;
  return embossed(s, wall, height, 0.028);
}

/// The dents a bed's four feet left in the room's carpet, 0 to 1.
fn dented(s: Surf) -> f32 {
  let middle =
    vec2f(
      1.4 + 2.2 * unitOf(s.seed ^ 0x103u),
      1.4 + 2.2 * unitOf(mix32(s.seed ^ 0x104u)),
    );
  let lengthwise = unitOf(mix32(s.seed ^ 0x105u)) > 0.5;
  let half = select(vec2f(0.45, 0.95), vec2f(0.95, 0.45), lengthwise);
  let foot = length(abs(s.p.xz - middle) - half);
  return within(foot - 0.035, 0.012);
}

fn hoovered(s: Surf) -> Material {
  let stripe = 0.36;
  let lane = floor(s.uv.y / stripe);
  let pushed = lane - 2.0 * floor(lane * 0.5);
  let seam = band(fract(s.uv.y / stripe) * stripe, 0.0, 0.01);
  let pile = valueNoise(s.uv * 220.0, 0x106u);
  let nap = fbm(vec2f(s.uv.x * 3.0, s.uv.y * 14.0), 0x107u, 3);
  let tread = smoothstep(0.6, 0.8, fbm(s.uv * 0.4, 0x108u, 3));
  let dent = dented(s);
  let cream =
    vec3f(0.5, 0.45, 0.36)
      * (0.86 + 0.14 * pushed + 0.06 * nap)
      * (1.0 - 0.1 * seam);
  let wool =
    cream * (0.8 + 0.25 * pile) * (1.0 - 0.18 * tread) * (1.0 - 0.4 * dent);
  return
    embossed(
      s,
      matte(wool),
      pile + 0.6 * pushed + 0.5 * nap - 4.0 * dent,
      0.003,
    );
}

fn pleated(s: Surf) -> Material {
  let off = fromLamp(s, 1);
  let r = length(off);
  let turn = atan2(off.y, off.x);
  let pleat = 0.5 + 0.5 * cos(turn * 40.0);
  let shade = within(r - 0.2 - 0.004 * pleat, 0.005);
  let braid = band(r, 0.19, 0.016);
  let rose = within(r - 0.34, 0.006) * (1.0 - shade);
  let leaves = 0.5 + 0.5 * cos(turn * 9.0);
  let glow =
    lamps().colour
      * vec3f(1.0, 0.72, 0.68)
      * (2.4
        * shade
        * (0.55 + 0.25 * pleat + 0.4 * within(r - 0.05, 0.1))
        * burning(s, lamps()));
  let cornice = within(toNearestSide(s) - 0.09, 0.07);
  let white = plaster(s, vec3f(0.5, 0.46, 0.43)) * (1.0 - 0.4 * damp(s));
  var albedo = mix(white, vec3f(0.5, 0.26, 0.26) * (0.7 + 0.3 * pleat), shade);
  albedo = mix(albedo, vec3f(0.42, 0.3, 0.1), braid);
  return
    embossed(
      s,
      glowing(albedo, glow),
      rose * (0.6 + 0.4 * leaves * smoothstep(0.2, 0.34, r))
        + 1.5 * cornice
        - 2.0 * shade,
      0.012,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return quilted(s);
    }
    case FLOOR, OWNED: {
      return hoovered(s);
    }
    case CEILING: {
      return pleated(s);
    }
    case TRIM: {
      return polished(plaster(s, vec3f(0.5, 0.47, 0.42)), 0.45);
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,oy,oN,oP),o0={name:"Guest room",air:lL(lR(1444876)),pillar:.016,dark:.06,sound:{footing:"soft",hum:0,air:.02,echo:.12},decor:[{thing:"bed",perRoom:.7},{thing:"wardrobe",perRoom:.6},{thing:"mirror",perRoom:.6},{thing:"curtain",perRoom:.8},{thing:"armchair",perRoom:.3},{thing:"floor-lamp",perRoom:.4},{thing:"mattress",perRoom:.15}],shader:{...oJ,needs:[...oJ.needs,oT("guest-room",{lamp:[4.3,3,2.5],ambient:[.011,.008,.008],grid:1,panel:[.4,.4],stutter:0,visibility:40,exposure:1,glow:.2,fringe:.004,vignette:.4,noise:.014})]}},o2=(0,ey.K)("cube/entities/theme/dwelling/hallway/config/hallway",`
/// Where a wall's painted doors stand, metres along it: the last centred
/// where a doorway may be cut, so a real door takes its place.
const DOORS = 4.0;
const LAST_DOOR = (DOORWAY_AT + DOORWAY_TO) * 0.5;
const FIRST_DOOR = ROOM.x - LAST_DOOR;
const DOOR_PITCH = (LAST_DOOR - FIRST_DOOR) / (DOORS - 1.0);

/// The painted door nearest \`along\` metres along its wall: its slot, and
/// metres from its middle to the point.
fn nearestDoor(along: f32) -> vec2f {
  let slot = clamp(round((along - FIRST_DOOR) / DOOR_PITCH), 0.0, DOORS - 1.0);
  return vec2f(slot, along - FIRST_DOOR - slot * DOOR_PITCH);
}

/// What comes under door \`slot\` of the wall with word \`wall\`: nothing, a
/// lamp left on, or a television.
fn underDoor(wall: u32, slot: f32, time: f32) -> vec3f {
  let word = hashOf(wall, u32(slot) + 0x9u);
  let roll = unitOf(word);
  if (roll > 0.34) {
    return vec3f(0.0);
  }
  if (roll > 0.1) {
    return vec3f(1.0, 0.56, 0.2);
  }
  let frame = unitOf(hashOf(word, u32(time * 7.0)));
  return vec3f(0.3, 0.5, 1.0) * (0.25 + 0.9 * frame);
}

fn doored(s: Surf) -> Material {
  let along = alongWall(s);
  let nearest = nearestDoor(along);
  let slot = nearest.x;
  let x = nearest.y;
  let y = s.p.y;
  let wall = wallWord(s);
  let word = hashOf(wall, u32(slot));

  let stripe = band(fract(along / 0.09) * 0.09, 0.045, 0.01);
  let ground = plaster(s, vec3f(0.03, 0.085, 0.055));
  let gold = vec3f(0.42, 0.29, 0.09);
  let yellowed =
    1.0 - 0.3 * smoothstep(1.2, ROOM.y, y) * fbm(s.uv * 1.7, s.seed ^ 0x91u, 3);
  let paper = mix(ground, gold, 0.8 * stripe) * yellowed;
  let skirting = within(y - 0.16, 0.004);
  let board = vec3f(0.42, 0.39, 0.31);

  let leaf = boxAway(vec2f(x, y - 0.5), vec2f(0.38, 1.52));
  let casing = boxAway(vec2f(x, y - 0.5), vec2f(0.455, 1.6));
  let onLeaf = within(leaf, 0.003);
  let onCasing = within(casing, 0.003);
  let column = abs(x) - 0.185;
  let panel =
    min(
      boxAway(vec2f(column, y - 1.4), vec2f(0.125, 0.5)),
      boxAway(vec2f(column, y - 0.45), vec2f(0.125, 0.27)),
    );
  let sunk = smoothstep(0.0, 0.018, -panel);
  let side = select(-1.0, 1.0, (word & 1u) == 0u);
  let knob = length(vec2f(x - side * 0.3, y - 1.0));
  let onKnob = within(knob - 0.028, 0.003);
  let rose = within(knob - 0.04, 0.003);
  let keyhole =
    within(boxAway(vec2f(x - side * 0.3, y - 0.9), vec2f(0.004, 0.012)), 0.002);

  let tint = unitOf(mix32(word));
  let cream = mix(vec3f(0.5, 0.46, 0.36), vec3f(0.44, 0.36, 0.22), tint * tint);
  let odd = unitOf(mix32(word ^ 0x33u)) > 0.93;
  let paint = select(cream, vec3f(0.16, 0.02, 0.02), odd);
  let brushed = fbm(vec2f(s.uv.x * 90.0, s.uv.y * 4.0), 0x92u, 2);
  let grime =
    1.0 - 0.35 * within(knob - 0.14, 0.12) * fbm(s.uv * 30.0, word, 2);
  let door = paint * (0.9 + 0.12 * brushed) * (1.0 - 0.18 * sunk) * grime;
  let brass = vec3f(0.5, 0.33, 0.08);

  let gap = onLeaf * within(y - 0.014, 0.003);
  let under = underDoor(wall, slot, s.time);
  var albedo = mix(paper, board, skirting);
  albedo = mix(albedo, cream * 0.92, onCasing);
  albedo = mix(albedo, door, onLeaf);
  albedo = mix(albedo, brass * 0.8, rose * onLeaf);
  albedo = mix(albedo, brass, onKnob);
  albedo = mix(albedo, vec3f(0.004), max(keyhole, gap));
  let emission = under * (2.2 * gap + 0.9 * keyhole);
  let gloss = mix(mix(0.06, 0.45, max(onCasing, skirting)), 0.8, onKnob);
  let height =
    0.6 * onCasing
      + 0.3 * skirting
      - 0.5 * onLeaf * (1.0 + sunk)
      + 2.0 * onKnob
      + 0.02 * brushed * onCasing
      + 0.03 * stripe;
  return
    embossed(s, Material(albedo, emission, gloss, vec3f(0.0)), height, 0.02);
}

/// Light from under the doors of the room's closed sides, as the floor takes it.
fn spilled(s: Surf) -> vec3f {
  let toSide = toSides(s);
  var sum = vec3f(0.0);
  for (var side = 0u; side < 4u; side++) {
    if (!closedAt(s, side) || toSide[side] > 1.2) {
      continue;
    }
    let door = nearestDoor(select(s.p.x, s.p.z, (side & 1u) == 0u));
    let away = toSide[side];
    let fan = within(abs(door.y) - 0.34 - 0.25 * away, 0.08 + 0.3 * away);
    sum +=
      underDoor(sideWord(s, side), door.x, s.time) * fan * exp(-away * 5.0);
  }
  return sum;
}

fn parquet(s: Surf) -> Material {
  let block = herringbone(s.uv, 0.09, 5, 0x93u);
  let grain = figure(block.at, 0x94u);
  let oak =
    mix(
      vec3f(0.1, 0.045, 0.018),
      vec3f(0.2, 0.1, 0.04),
      block.word,
    ) * (0.6 + 0.6 * grain);
  let joint = smoothstep(0.0, 0.003, block.edge);
  let worn = fbm(s.uv * 0.6, 0x95u, 3);
  let floor =
    Material(
      oak * mix(0.35, 1.0, joint),
      oak * spilled(s) * 1.6,
      (0.3 + 0.4 * worn) * joint,
      vec3f(0.0),
    );
  return
    embossed(
      s,
      floor,
      joint + 0.15 * grain + 2.0 * fbm(s.uv * 1.2, 0x96u, 2),
      0.0008,
    );
}

fn rosed(s: Surf) -> Material {
  let off = fromLamp(s, 1);
  let r = length(off);
  let turn = atan2(off.y, off.x);
  let petals = 0.5 + 0.5 * cos(turn * 12.0);
  let rose = within(r - 0.42 - 0.04 * petals, 0.01);
  let rings =
    rose * (0.5 + 0.5 * cos(r * 75.0)) + rose
      * 0.6
      * petals
      * smoothstep(0.2, 0.4, r);
  let coving = within(toNearestSide(s) - 0.1, 0.08);
  let white = plaster(s, vec3f(0.5, 0.47, 0.4)) * (1.0 - 0.45 * damp(s));
  let dome = within(r - 0.17, 0.006);
  let frosted = 0.75 + 0.25 * sqrt(max(1.0 - r * r / 0.03, 0.0));
  let glow = lamps().colour * (3.2 * dome * frosted * burning(s, lamps()));
  let albedo = mix(white, vec3f(0.55, 0.5, 0.4), dome);
  let lip = band(r, 0.18, 0.012);
  let ceiling =
    Material(
      mix(albedo, vec3f(0.4, 0.27, 0.08), lip),
      glow,
      0.6 * lip,
      vec3f(0.0),
    );
  return embossed(s, ceiling, rings + 1.5 * coving - 2.0 * dome, 0.012);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return doored(s);
    }
    case FLOOR, OWNED: {
      return parquet(s);
    }
    case CEILING: {
      return rosed(s);
    }
    case TRIM: {
      return polished(plaster(s, vec3f(0.46, 0.42, 0.33)), 0.4);
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,oy,oN,oP),o1={name:"Hallway",air:lL(lR(1314312)),pillar:.016,dark:.1,sound:{footing:"wood",hum:0,air:.05,echo:.7},decor:[{thing:"mirror",perRoom:.4},{thing:"radiator",perRoom:.4},{thing:"rug",perRoom:.6},{thing:"wall-clock",perRoom:.2},{thing:"socket",perRoom:.5},{thing:"potted-plant",perRoom:.2}],shader:{...o2,needs:[...o2.needs,oT("hallway",{lamp:[4.4,3.2,1.8],ambient:[.01,.008,.006],grid:1,panel:[.34,.34],stutter:.06,visibility:45,exposure:1,glow:.16,fringe:.004,vignette:.4,noise:.016})]}},o3=(0,ey.K)("cube/entities/theme/dwelling/kitchen/config/kitchen",`
const TILE = 0.15;

fn splashback(s: Surf) -> Material {
  let y = s.p.y;
  let at = vec2f(s.uv.x, y);
  let tile = tiling(at, TILE, 0.007, 0xb0u);
  let q = repeated(at, vec2f(TILE));
  let row = floor(y / TILE);
  let tiled = within(y - 9.0 * TILE, 0.002);

  let fruit = within(length(q + vec2f(0.0, 0.008)) - 0.036, 0.003);
  let dimple = within(length(q - vec2f(0.012, 0.004)) - 0.004, 0.003);
  let leaf =
    within(
      length((q - vec2f(0.02, 0.04)) * mat2x2f(0.7, 0.7, -1.6, 1.6)) - 0.022,
      0.003,
    );
  let picture = step(0.9, tile.y) * step(row, 7.5);
  let glaze =
    mix(vec3f(0.5, 0.45, 0.33), vec3f(0.46, 0.4, 0.27), fract(tile.y * 7.0));
  var face = glaze;
  face = mix(face, vec3f(0.5, 0.19, 0.02), fruit * picture);
  face = mix(face, vec3f(0.3, 0.09, 0.01), dimple * picture);
  face = mix(face, vec3f(0.08, 0.2, 0.04), leaf * picture);
  face = mix(face, vec3f(0.22, 0.09, 0.025), step(7.5, row));
  let grime = fbm(at * vec2f(9.0, 1.2), s.seed ^ 0xb1u, 3);
  let grout = vec3f(0.13, 0.11, 0.08) * (0.5 + 0.8 * grime);
  let tiles = mix(grout, face * (0.92 + 0.1 * grime), tile.x);
  let pillow = tile.x * (1.0 - 22.0 * dot(q, q) / TILE);

  let chip = worley(s.uv * 55.0, 0xb2u);
  let bump = within(chip.x - 0.22, 0.2) * step(0.45, chip.y);
  let grease =
    smoothstep(1.5, ROOM.y, y) * fbm(
      vec2f(s.uv.x * 2.5, y * 0.8),
      s.seed ^ 0xb3u,
      4,
    );
  let run =
    smoothstep(
      0.62,
      0.7,
      fbm(vec2f(s.uv.x * 14.0, y * 0.7), s.seed ^ 0xb4u, 3),
    ) * grease;
  let mustard =
    plaster(s, vec3f(0.44, 0.29, 0.055))
      * (1.0 - 0.45 * grease)
      * (1.0 - 0.3 * run);

  let wall =
    Material(
      mix(mustard, tiles, tiled),
      vec3f(0.0),
      mix(0.12 + 0.5 * grease, 0.8 * tile.x, tiled),
      vec3f(0.0),
    );
  return
    embossed(s, wall, mix(0.25 * bump + 0.1 * run, 0.5 + pillow, tiled), 0.004);
}

fn vinyl(s: Surf) -> Material {
  let size = 0.3;
  let q = repeated(s.uv, vec2f(size));
  let r = length(q);
  let roundel = within(r - 0.105, 0.003);
  let ring = band(r, 0.085, 0.014);
  let core = within(r - 0.04, 0.003);
  let corner = abs(abs(q.x) - 0.15) + abs(abs(q.y) - 0.15);
  let lozenge = within(corner - 0.05, 0.003);
  var sheet = vec3f(0.1, 0.042, 0.016);
  sheet = mix(sheet, vec3f(0.3, 0.1, 0.016), roundel);
  sheet = mix(sheet, vec3f(0.36, 0.28, 0.13), ring);
  sheet = mix(sheet, vec3f(0.1, 0.042, 0.016), core);
  sheet = mix(sheet, vec3f(0.1, 0.1, 0.03), lozenge);
  let trodden = smoothstep(0.35, 0.75, fbm(s.uv * 0.55, 0xb5u, 3));
  let scratch =
    fbm(vec2f(s.uv.x * 3.0 + s.uv.y * 2.0, s.uv.y * 60.0), 0xb6u, 2);
  let worn = mix(sheet, vec3f(0.3, 0.22, 0.13), 0.45 * trodden * scratch);
  let floor =
    polished(
      worn * (0.85 + 0.2 * valueNoise(s.uv * 170.0, 0xb7u)),
      0.6 - 0.35 * trodden,
    );
  let stipple = valueNoise(s.uv * 320.0, 0xb8u);
  return
    embossed(
      s,
      floor,
      0.03 * stipple + 0.2 * (roundel - ring) + 2.0 * fbm(s.uv * 1.4, 0xb9u, 2),
      0.0008,
    );
}

fn foamTiles(s: Surf) -> Material {
  let size = 0.3;
  let q = repeated(s.uv, vec2f(size));
  let edge = 0.15 - max(abs(q.x), abs(q.y));
  let bevel = smoothstep(0.0, 0.02, edge);
  let star = 0.5 + 0.5 * cos(atan2(q.y, q.x) * 8.0);
  let pressed =
    within(length(q) - 0.06 - 0.03 * star, 0.006) + band(
      max(abs(q.x), abs(q.y)),
      0.115,
      0.008,
    );
  let beads = worley(s.uv * 190.0, 0xbau).x;
  let nicotine = 0.7 + 0.3 * fbm(s.uv * 1.1, s.seed ^ 0xbbu, 3);
  let foam =
    vec3f(0.5, 0.47 * nicotine, 0.36 * nicotine * nicotine)
      * (0.9 + 0.12 * beads)
      * (1.0 - 0.5 * damp(s));

  let off = fromLamp(s, 2);
  let r = length(off);
  let tube = band(r, 0.15, 0.03);
  let fitting = within(r - 0.06, 0.004);
  let on = burning(s, lamps());
  let ends = 0.75 + 0.25 * smoothstep(0.0, 0.5, abs(atan2(off.y, off.x)));
  let glow =
    lamps().colour * (7.0 * tube * ends * on) + vec3f(0.5, 0.12, 0.1)
      * tube
      * (1.0 - ends)
      * 4.0
      * on;
  var albedo =
    mix(foam * mix(0.5, 1.0, bevel), vec3f(0.5, 0.48, 0.42), fitting);
  albedo = mix(albedo, vec3f(0.55), tube);
  return
    embossed(
      s,
      glowing(albedo, glow),
      bevel + 0.3 * pressed + 0.1 * beads + 2.0 * fitting + 1.5 * tube,
      0.006,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return splashback(s);
    }
    case FLOOR, OWNED: {
      return vinyl(s);
    }
    case CEILING: {
      return foamTiles(s);
    }
    case TRIM: {
      return polished(plaster(s, vec3f(0.44, 0.29, 0.055)), 0.45);
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,oy,oN,oP),o5={name:"Kitchen",air:lL(lR(1184264)),pillar:.016,dark:.08,sound:{footing:"tile",hum:100,air:.2,echo:.6},decor:[{thing:"wall-clock",perRoom:.5},{thing:"socket",perRoom:1},{thing:"bin",perRoom:.4},{thing:"radiator",perRoom:.3},{thing:"window",perRoom:.3},{thing:"curtain",perRoom:.3},{thing:"vent",perRoom:.4},{thing:"pipe",perRoom:.3}],shader:{...o3,needs:[...o3.needs,oT("kitchen",{lamp:[1.3,1.5,1.12],ambient:[.008,.01,.007],grid:2,panel:[.34,.34],stutter:.22,visibility:42,exposure:1,glow:.14,fringe:.005,vignette:.36,noise:.018})]}},o4=(0,ey.K)("cube/entities/theme/dwelling/laundry/config/laundry",`
fn blockwork(s: Surf) -> Material {
  let y = s.p.y;
  let course = floor(y / 0.2);
  let at = vec2f(s.uv.x / 0.4 + 0.5 * fract(course * 0.5) * 2.0, y / 0.2);
  let f = fract(at);
  let edge = min(min(f.x, 1.0 - f.x) * 0.4, min(f.y, 1.0 - f.y) * 0.2);
  let face = smoothstep(0.004, 0.012, edge);
  let word = unitOf(cellHash(vec2i(floor(at)), 0xe0u));
  let pit = worley(s.uv * 130.0, 0xe1u);
  let pore = within(pit.x - 0.25, 0.1) * step(0.5, pit.y);
  let low = within(y - 1.1, 0.004);
  let coat =
    mix(
      vec3f(0.48, 0.44, 0.33),
      vec3f(0.07, 0.15, 0.2),
      low,
    ) * (0.92 + 0.12 * word);
  let salt =
    (1.0 - smoothstep(0.0, 0.45, y)) * smoothstep(
      0.45,
      0.75,
      fbm(s.uv * vec2f(3.0, 6.0), s.seed ^ 0xe2u, 4),
    );
  let weep =
    smoothstep(0.66, 0.74, fbm(vec2f(s.uv.x * 9.0, y * 0.5), s.seed ^ 0xe3u, 3))
      * smoothstep(ROOM.y, 0.3, y)
      * step(0.5, unitOf(wallWord(s)));
  var albedo = coat * (1.0 - 0.45 * pore) * mix(0.7, 1.0, face);
  albedo = mix(albedo, vec3f(0.5, 0.5, 0.47), 0.8 * salt);
  albedo = mix(albedo, vec3f(0.2, 0.08, 0.025), 0.6 * weep);
  let wall = polished(albedo, (0.45 - 0.3 * pore) * (1.0 - salt) * face);
  return embossed(s, wall, face - 0.25 * pore + 0.3 * salt * pit.x, 0.005);
}

fn floorPaint(s: Surf) -> Material {
  let wear = fbm(s.uv * 0.45, 0xe4u, 4) + 0.12 * fbm(s.uv * 9.0, 0xe5u, 3);
  let bare = smoothstep(0.66, 0.72, wear);
  let grit = worley(s.uv * 60.0, 0xe6u);
  let slab =
    vec3f(0.17, 0.165, 0.15)
      * (0.8 + 0.25 * grit.y)
      * (0.85 + 0.2 * fbm(s.uv * 2.0, 0xe7u, 3));
  let red = vec3f(0.2, 0.04, 0.026) * (0.85 + 0.2 * fbm(s.uv * 30.0, 0xe8u, 2));
  let vein = abs(fbm(s.uv * 0.7, 0xe9u, 4) - 0.5);
  let crack =
    within(vein - 0.0015, 0.002) * smoothstep(
      0.45,
      0.6,
      fbm(s.uv * 0.25, 0xe9u + 9u, 2),
    );
  let joint = 1.0 - tiling(s.uv, 2.5, 0.012, 0xeau).x;
  let wet = smoothstep(0.55, 0.7, fbm(s.uv * 0.8, s.seed ^ 0xebu, 3));
  var albedo = mix(red, slab, bare);
  albedo = mix(albedo, vec3f(0.03, 0.028, 0.025), max(crack, joint));
  albedo *= 1.0 - 0.4 * wet;
  let floor =
    polished(
      albedo,
      mix(mix(0.5, 0.12, bare), 0.9, wet) * (1.0 - max(crack, joint)),
    );
  return
    embossed(
      s,
      floor,
      (0.4 * bare * grit.x
        - 0.5 * bare
        - 2.0 * max(crack, joint)) * (1.0 - wet),
      0.002,
    );
}

fn joisted(s: Surf) -> Material {
  let pitch = 0.4;
  let across = (fract(s.uv.x / pitch) - 0.5) * pitch;
  let joist = within(abs(across) - 0.024, 0.004);
  let plank = boards(s.uv.yx, 0.14, 2.6, 0xecu);
  let deck =
    vec3f(0.07, 0.045, 0.025)
      * (0.5 + 0.7 * figure(plank.at, 0xedu))
      * smoothstep(0.0, 0.006, plank.edge);
  let pine =
    vec3f(0.3, 0.2, 0.09) * (0.55 + 0.6 * figure(
      vec2f(s.uv.y, across * 3.0),
      0xeeu,
    ));
  let pipe = band(fract(s.uv.y / 2.5) * 2.5, 0.9, 0.028);
  let flex =
    band(fract(s.uv.y / 2.5) * 2.5 + 0.03 * sin(s.uv.x * 2.4), 1.7, 0.012);
  let copper =
    vec3f(0.36, 0.14, 0.05) * (0.7 + 0.5 * fbm(
      s.uv * vec2f(4.0, 60.0),
      0xefu,
      2,
    ));

  let off = fromLamp(s, 2);
  let tube = within(boxAway(off, vec2f(0.02, 0.6)), 0.004);
  let batten = within(boxAway(off, vec2f(0.045, 0.66)), 0.004);
  let glow = lamps().colour * (9.0 * tube * burning(s, lamps()));
  var albedo = mix(deck, pine, joist);
  albedo = mix(albedo, copper, pipe);
  albedo = mix(albedo, vec3f(0.42, 0.42, 0.4), flex);
  albedo = mix(albedo, vec3f(0.5, 0.5, 0.47), batten);
  let ceiling = Material(albedo, glow, 0.6 * pipe + 0.4 * batten, vec3f(0.0));
  return
    embossed(
      s,
      ceiling,
      2.5 * joist + 3.5 * pipe + 3.0 * flex + 4.0 * batten + 1.0 * tube,
      0.03,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return blockwork(s);
    }
    case FLOOR, OWNED: {
      return floorPaint(s);
    }
    case CEILING: {
      return joisted(s);
    }
    case TRIM: {
      return
        polished(
          vec3f(0.07, 0.15, 0.2) * (0.85 + 0.2 * fbm(s.uv * 12.0, 0xe1u, 2)),
          0.4,
        );
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,oy,oN,oP),o6={name:"Laundry",air:lL(lR(856080)),pillar:.02,dark:.15,sound:{footing:"concrete",hum:100,air:.55,echo:1.3},decor:[{thing:"pipe",perRoom:1.2},{thing:"drain",perRoom:.6},{thing:"tank",perRoom:.3},{thing:"cardboard-box",perRoom:.5},{thing:"bin",perRoom:.3},{thing:"socket",perRoom:.6},{thing:"ladder",perRoom:.15},{thing:"vent",perRoom:.5}],shader:{...o4,needs:[...o4.needs,oT("laundry",{lamp:[1.5,1.66,1.6],ambient:[.006,.008,.008],grid:2,panel:[.06,1.2],stutter:.2,visibility:36,exposure:1,glow:.16,fringe:.005,vignette:.42,noise:.02})]}},o8=(0,ey.K)("cube/entities/theme/dwelling/nursery/config/nursery",`
/// The moonlight of a landing somewhere, standing in for the big light.
fn lamps() -> Lamps {
  return
    Lamps(
      vec3f(0.2, 0.3, 0.6),
      vec3f(0.003, 0.005, 0.011),
      1,
      vec2f(0.26),
      0.0,
    );
}

/// A five-pointed star's edge: negative inside one \`size\` across at \`q\`.
fn starAway(q: vec2f, size: f32) -> f32 {
  let spoke = abs(cos(atan2(q.x, q.y) * 2.5));
  return length(q) - size * (0.42 + 0.58 * spoke * spoke * spoke);
}

/// A crescent's edge: negative inside one \`size\` across at \`q\`.
fn moonAway(q: vec2f, size: f32) -> f32 {
  return
    max(
      length(q) - size,
      size * 0.85 - length(q - vec2f(size * 0.45, size * 0.2)),
    );
}

/// What the turning lamp with word \`word\` throws along \`out\`, from itself
/// to the point: a star or a moon to each patch of its shade, each its own
/// colour, none straight beneath it.
fn thrown(out: vec3f, word: u32, time: f32) -> vec3f {
  let d = normalize(out);
  let around = atan2(d.z, d.x) / 6.2831853 + time * 0.012 + unitOf(word);
  let down = acos(clamp(-d.y, -1.0, 1.0)) / 1.5707963;
  let p = vec2f(around * 26.0, down * 10.0);
  let cell = vec2i(wrapped(i32(floor(p.x)), 26), i32(floor(p.y)));
  let roll = cellHash(cell, 0xf0u);
  let q =
    fract(p) - 0.5 - 0.3 * (vec2f(unitOf(roll), unitOf(mix32(roll))) - 0.5);
  let kind = unitOf(mix32(roll ^ 0x9u));
  let shape = select(starAway(q, 0.24), moonAway(q, 0.19), kind > 0.8);
  let hue = unitOf(mix32(roll ^ 0x5u));
  let warm = mix(vec3f(1.0, 0.72, 0.25), vec3f(1.0, 0.35, 0.5), step(0.6, hue));
  let colour = mix(warm, vec3f(0.3, 0.75, 1.0), step(0.85, hue));
  return
    colour
      * within(shape, 0.05)
      * step(kind, 0.92)
      * step(0.3, kind)
      * smoothstep(0.12, 0.3, down)
      * (1.0 - smoothstep(0.86, 0.97, down));
}

/// The point lit by the turning lamps of its room and the eight around it,
/// through what is open, as the kit's panels would light it.
fn nightLight(s: Surf, normal: vec3f) -> vec3f {
  var sum = vec3f(0.0);
  for (var south = -1; south <= 1; south++) {
    for (var east = -1; east <= 1; east++) {
      let by = vec2i(east, south);
      let level = lampsBeside(s, by, 0.0);
      if (level <= 0.0) {
        continue;
      }
      let lamp =
        vec3f(
          (f32(east) + 0.5) * ROOM.x,
          ROOM.y - 0.1,
          (f32(south) + 0.5) * ROOM.z,
        );
      let to = lamp - s.p;
      let h2 = dot(to.xz, to.xz);
      let span = 1.0 - h2 * h2 / (ROOM.x * ROOM.x * ROOM.x * ROOM.x);
      if
        (span <= 0.0 || (east != 0 && south != 0 && !reachesAcross(s, by, to)))
      {
        continue;
      }
      let place = vec2u(vec2i(s.cell) + by) & vec2u(63u);
      let word = hashOf(place.x | (place.y << 8u), 0xf1u);
      let d2 = dot(to, to);
      let facing = max(dot(normal, to / sqrt(d2)), 0.0);
      sum +=
        thrown(-to, word, s.time) * (level
          * span
          * span
          * (0.3 + 0.7 * facing)
          / (1.0 + 0.15 * d2));
    }
  }
  return sum;
}

fn starPaper(s: Surf) -> Material {
  let y = s.p.y;
  let cell = halfDrop(s.uv, vec2f(0.3, 0.3), 0xf2u);
  let turned =
    cell.xy * mat2x2f(
      cos(cell.z * 6.0),
      sin(cell.z * 6.0),
      -sin(cell.z * 6.0),
      cos(cell.z * 6.0),
    );
  let motif =
    within(
      select(starAway(turned, 0.05), moonAway(turned, 0.045), cell.z > 0.7),
      0.004,
    );
  let dotted = within(length(abs(cell.xy) - vec2f(0.15)) - 0.008, 0.004);
  var paper = plaster(s, vec3f(0.09, 0.15, 0.3));
  paper = mix(paper, vec3f(0.5, 0.42, 0.2), motif);
  paper = mix(paper, vec3f(0.4, 0.42, 0.45), dotted);

  let pitch = 0.2;
  let flag = floor(s.uv.x / pitch);
  let fx = fract(s.uv.x / pitch) - 0.5;
  let sag = 1.5 + 0.035 * cos(s.uv.x * 2.5132741);
  let hang = sag - y;
  let pennant =
    within(max(-hang, abs(fx) * 0.36 - (0.17 - hang) * 0.5), 0.004) * step(
      hang,
      0.17,
    );
  let string = band(y, sag + 0.004, 0.006);
  let dye = unitOf(cellHash(vec2i(i32(flag), 0), 0xf3u));
  let cloth =
    mix(
      mix(vec3f(0.45, 0.06, 0.05), vec3f(0.5, 0.36, 0.05), step(0.25, dye)),
      mix(vec3f(0.07, 0.3, 0.12), vec3f(0.42, 0.42, 0.4), step(0.75, dye)),
      step(0.5, dye),
    );
  paper = mix(paper, cloth, pennant);
  paper = mix(paper, vec3f(0.4, 0.38, 0.3), string);

  let width = 0.1;
  let groove =
    within(
      min(fract(s.uv.x / width), 1.0 - fract(s.uv.x / width)) * width - 0.003,
      0.003,
    );
  let dado = within(y - 0.86, 0.003);
  let cap = band(y, 0.88, 0.05);
  let wainscot =
    vec3f(0.42, 0.43, 0.42)
      * (1.0 - 0.6 * groove)
      * (0.9 + 0.1 * fbm(s.uv * vec2f(60.0, 3.0), 0xf4u, 2));
  let scribble =
    smoothstep(0.71, 0.73, fbm(s.uv * vec2f(5.0, 22.0), s.seed ^ 0xf5u, 4))
      * step(y, 0.8)
      * step(0.3, y);
  var albedo =
    mix(
      paper,
      mix(wainscot, vec3f(0.5, 0.1, 0.25), 0.7 * scribble),
      max(dado, cap),
    );
  let wall = polished(albedo, 0.05 + 0.35 * max(dado, cap));
  return
    embossed(
      s,
      wall,
      max(dado, cap) * (1.0 - groove) + cap + 0.2 * pennant,
      0.004,
    );
}

fn roadRug(s: Surf) -> Material {
  let size = 2.5;
  let q = (fract(s.uv / size) - 0.5) * size;
  let toEdge = vec2f(size * 0.5) - abs(q);
  let near = min(toEdge.x, toEdge.y);
  let far = max(toEdge.x, toEdge.y);
  let road = within(near - 0.2, 0.006);
  let dash =
    band(near, 0.0, 0.016) * step(0.5, fract(far / 0.24)) * step(0.3, far);
  let kerb = band(near, 0.2, 0.02);
  let island = within(length(toEdge) - 0.1, 0.006);
  let zebra =
    step(0.26, far) * step(far, 0.44) * step(0.5, fract(near / 0.08)) * road;

  let lot = 0.42;
  let cell = floor(q / lot + 0.5);
  let w = q - cell * lot;
  let roll = cellHash(vec2i(cell) + vec2i(floor(s.uv / size)) * 7, 0xf6u);
  let what = unitOf(roll);
  let tint = unitOf(mix32(roll));
  let body = within(boxAway(w + vec2f(0.0, 0.04), vec2f(0.09, 0.06)), 0.004);
  let roof = within(max(abs(w.x) * 0.8 + w.y - 0.1, 0.02 - w.y), 0.004);
  let door = within(boxAway(w + vec2f(0.0, 0.07), vec2f(0.018, 0.03)), 0.003);
  let pond = within(length(w * vec2f(1.0, 1.5)) - 0.12, 0.006);
  let tree = within(length(w) - 0.06, 0.006);
  var lawn = vec3f(0.045, 0.2, 0.05) * (0.85 + 0.3 * fbm(s.uv * 3.0, 0xf7u, 2));
  if (what < 0.4) {
    lawn =
      mix(
        lawn,
        mix(vec3f(0.5, 0.4, 0.1), vec3f(0.42, 0.42, 0.4), step(0.5, tint)),
        body,
      );
    lawn = mix(lawn, vec3f(0.4, 0.05, 0.04), roof);
    lawn = mix(lawn, vec3f(0.05, 0.03, 0.02), door);
  } else if (what < 0.6) {
    lawn = mix(lawn, vec3f(0.02, 0.1, 0.03), tree);
  } else if (what < 0.7) {
    lawn = mix(lawn, vec3f(0.06, 0.2, 0.45), pond);
  }
  var rug = mix(lawn, vec3f(0.1, 0.1, 0.11), road);
  rug = mix(rug, vec3f(0.45, 0.45, 0.42), max(dash, zebra));
  rug = mix(rug, vec3f(0.4, 0.33, 0.06), kerb * (1.0 - road));
  rug = mix(rug, vec3f(0.06, 0.24, 0.06), island);
  let pile = valueNoise(s.uv * 240.0, 0xf8u);
  return embossed(s, matte(carpet(s, rug) * 1.5), pile, 0.0015);
}

fn starred(s: Surf) -> Material {
  let stuck = worley(s.uv * 4.2, 0xf9u);
  let cell = halfDrop(s.uv, vec2f(0.37, 0.41), 0xfau);
  let sticker =
    within(
      starAway(
        cell.xy * mat2x2f(
          cos(cell.z * 9.0),
          sin(cell.z * 9.0),
          -sin(cell.z * 9.0),
          cos(cell.z * 9.0),
        ),
        0.02 + 0.03 * cell.z,
      ),
      0.004,
    )
      * step(0.45, cell.z)
      * step(0.25, stuck.x);
  let fade = 0.5 + 0.5 * sin(s.time * 0.05 + cell.z * 40.0);
  let white = plaster(s, vec3f(0.42, 0.43, 0.46)) * (1.0 - 0.4 * damp(s));
  let off = fromLamp(s, 1);
  let r = length(off);
  let turn = atan2(off.y, off.x) + s.time * 0.075;
  let dome = within(r - 0.13, 0.005);
  let hole = step(0.6, fract(turn * 2.5464791)) * band(r, 0.07, 0.04);
  let base = band(r, 0.14, 0.02);
  let glow =
    vec3f(1.0, 0.72, 0.3) * (dome
      * (0.5 + 5.0 * hole)
      * burning(s, lamps())) + vec3f(0.25, 1.0, 0.4)
      * (0.1 + 0.07 * fade)
      * sticker;
  var albedo = mix(white, vec3f(0.42, 0.5, 0.3), sticker);
  albedo = mix(albedo, vec3f(0.08, 0.1, 0.25), dome);
  albedo = mix(albedo, vec3f(0.4, 0.4, 0.42), base);
  return
    embossed(
      s,
      glowing(albedo, glow),
      0.3 * sticker + 2.0 * base - 1.0 * dome,
      0.004,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return starPaper(s);
    }
    case FLOOR, OWNED: {
      return roadRug(s);
    }
    case CEILING: {
      return starred(s);
    }
    case TRIM: {
      return polished(plaster(s, vec3f(0.42, 0.43, 0.42)), 0.4);
    }
    default: {
      return stuff(s);
    }
  }
}

fn themeLight(s: Surf, m: Material) -> vec3f {
  let normal = normalize(s.normal + m.relief);
  let lit = roomLight(s, m, lamps()) + m.albedo * nightLight(s, normal) * 1.5;
  return haze(lit, s, AIR, 30.0);
}

fn themeLens(l: Lens) -> vec3f {
  let seen = through(l, 0.3, 0.005) * 1.25;
  let night = tonemap(seen) * vec3f(0.92, 0.98, 1.08);
  return night * vignette(l, 0.5) + grain(l) * 0.028;
}
`,ox,sI.f,oy,oN,oR,oP,oM),o7=lL(lR(132107)),o9=(0,ey.K)("cube/entities/theme/dwelling/remembered/config/remembered",`
/// How far a pattern has slid at \`uv\` by now, in metres: slowly, and never
/// the same way twice in a row.
fn drift(uv: vec2f, time: f32) -> vec2f {
  let t = time * 0.02;
  return
    0.16 * (vec2f(
      fbm(uv * 0.9 + vec2f(t, -t), 0x160u, 3),
      fbm(uv * 0.9 + vec2f(-t, t * 0.7), 0x161u, 3),
    ) - 0.5);
}

/// The colour a room says its paper was.
fn recalled(seed: u32) -> vec3f {
  let roll = unitOf(mix32(seed ^ 0x162u));
  let rose = vec3f(0.42, 0.22, 0.2);
  let sage = vec3f(0.24, 0.32, 0.2);
  let blue = vec3f(0.2, 0.27, 0.38);
  let ochre = vec3f(0.44, 0.33, 0.14);
  return
    mix(
      mix(rose, sage, smoothstep(0.2, 0.3, roll)),
      mix(blue, ochre, smoothstep(0.7, 0.8, roll)),
      smoothstep(0.45, 0.55, roll),
    );
}

fn unsure(s: Surf) -> Material {
  let y = s.p.y;
  let along = alongWall(s);
  let wall = wallWord(s);
  let slid = s.uv + drift(s.uv, s.time);
  let ground = recalled(s.seed);
  let hold =
    smoothstep(0.3, 0.7, fbm(s.uv * 0.5 + s.time * 0.01, s.seed ^ 0x163u, 3));

  let cell = halfDrop(slid, vec2f(0.36, 0.44), 0x164u);
  let r = length(cell.xy);
  let turn = atan2(cell.y, cell.x);
  let lobes = 3.0 + floor(cell.z * 4.0);
  let motif =
    within(
      r - 0.1 - 0.035 * cos(turn * lobes + s.time * 0.05),
      0.012 + 0.05 * (1.0 - hold),
    );
  let stripe = 0.5 + 0.5 * cos(slid.x * 52.0);
  var paper = ground * (0.9 + 0.12 * stripe * hold);
  paper =
    mix(
      paper,
      mix(ground * 0.45, vec3f(0.5, 0.44, 0.34), cell.z),
      motif * (0.35 + 0.65 * hold),
    );
  paper = plaster(s, paper);

  let half =
    vec2f(
      0.14 + 0.18 * unitOf(mix32(wall ^ 0x165u)),
      0.18 + 0.16 * unitOf(mix32(wall ^ 0x166u)),
    );
  let middle =
    vec2f(
      shortOfDoorway(1.0, half.x, unitOf(wall)),
      1.45 + 0.3 * unitOf(mix32(wall)),
    );
  let p = vec2f(along, y) - middle;
  let frame = boxAway(p, half);
  let glass = within(frame + 0.03, 0.004);
  let face =
    exp(
      -dot(p * vec2f(1.5, 1.0), p * vec2f(1.5, 1.0)) / (half.x * half.x * 0.45),
    );
  let shoulders =
    exp(
      -dot(
        (p + vec2f(0.0, half.y)) * vec2f(0.8, 1.6),
        (p + vec2f(0.0, half.y)) * vec2f(0.8, 1.6),
      ) / (half.x * half.x),
    );
  let photo =
    mix(
      vec3f(0.05, 0.045, 0.04),
      vec3f(0.4, 0.33, 0.27),
      clamp(face + 0.6 * shoulders, 0.0, 1.0),
    );
  let hung = step(unitOf(mix32(wall ^ 0x167u)), 0.75);
  paper = mix(paper, vec3f(0.1, 0.06, 0.03), within(frame, 0.004) * hung);
  paper = mix(paper, photo, glass * hung);

  let size =
    vec2f(
      0.25 + 0.4 * unitOf(mix32(wall ^ 0x169u)),
      1.1 + 1.1 * unitOf(mix32(wall ^ 0x16au)),
    );
  let q =
    vec2f(along - shortOfDoorway(0.8, size.x, unitOf(mix32(wall ^ 0x168u))), y);
  let leaf = boxAway(q, size);
  let doorway = within(leaf, 0.004) * step(0.35, unitOf(mix32(wall ^ 0x16bu)));
  let knobAt =
    vec2f(
      (unitOf(mix32(wall ^ 0x16cu)) - 0.5) * 1.6 * size.x,
      size.y * unitOf(mix32(wall ^ 0x16du)),
    );
  let knob = within(length(q - knobAt) - 0.03, 0.004) * doorway;
  paper =
    mix(
      paper,
      vec3f(0.44, 0.41, 0.34) * (0.92 + 0.08 * fbm(
        s.uv * vec2f(60.0, 3.0),
        0x16eu,
        2,
      )),
      doorway * (1.0 - glass * hung),
    );
  paper = mix(paper, vec3f(0.45, 0.32, 0.1), knob);

  let skirt =
    0.06 + 0.42 * fbm(
      vec2f(s.uv.x * 0.5 + s.time * 0.004, 0.3),
      s.seed ^ 0x16fu,
      3,
    );
  let skirting = within(y - skirt, 0.004);
  let albedo = mix(paper, vec3f(0.42, 0.39, 0.33), skirting);
  let gloss =
    0.05 + 0.4 * max(skirting, doorway) + 0.5 * glass * hung + 0.4 * knob;
  let height =
    0.5 * skirting
      - 0.3 * doorway
      + 1.0 * knob
      + 0.5 * (within(frame, 0.004) - glass) * hung
      + 0.04 * motif * hold;
  return embossed(s, polished(albedo, min(gloss, 0.9)), height, 0.012);
}

fn halfCarpet(s: Surf) -> Material {
  let slid = s.uv + 2.0 * drift(s.uv * 0.5, s.time);
  let check = (fract(slid.x / 0.8) - 0.5) * (fract(slid.y / 0.8) - 0.5);
  let weave = smoothstep(-0.006, 0.006, check);
  let sure =
    smoothstep(0.35, 0.65, fbm(s.uv * 0.4 - s.time * 0.008, 0x170u, 3));
  let a = vec3f(0.2, 0.13, 0.08);
  let b = vec3f(0.32, 0.25, 0.16);
  let wool = mix(mix(a, b, 0.5), mix(a, b, weave), sure);
  let pile = valueNoise(s.uv * 240.0, 0x171u);
  return embossed(s, matte(carpet(s, wool) * 1.3), pile, 0.0015);
}

fn blank(s: Surf) -> Material {
  let stray =
    (vec2f(
      unitOf(s.seed ^ 0x172u),
      unitOf(mix32(s.seed ^ 0x173u)),
    ) - 0.5) * 1.4;
  let off = fromLamp(s, 1) - stray;
  let r = length(off);
  let size = 0.1 + 0.16 * unitOf(mix32(s.seed ^ 0x174u));
  let dome = within(r - size, 0.03);
  let glow = lamps().colour * (2.6 * dome * burning(s, lamps()));
  let white = plaster(s, vec3f(0.48, 0.45, 0.4)) * (1.0 - 0.3 * damp(s));
  return embossed(s, glowing(white, glow), -dome, 0.006);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return unsure(s);
    }
    case FLOOR, OWNED: {
      return halfCarpet(s);
    }
    case CEILING: {
      return blank(s);
    }
    case TRIM: {
      return polished(plaster(s, vec3f(0.42, 0.39, 0.33)), 0.3);
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,oy,oN,oP),ne={name:"Somebody’s house",air:lL(lR(5917498)),pillar:.016,dark:.14,sound:{footing:"carpet",hum:0,air:.08,echo:.9},decor:[{thing:"armchair",perRoom:.4},{thing:"bed",perRoom:.3},{thing:"wall-clock",perRoom:.3},{thing:"tv",perRoom:.2},{thing:"floor-lamp",perRoom:.3},{thing:"mirror",perRoom:.3},{thing:"staircase",perRoom:.05}],shader:{...o9,needs:[...o9.needs,oT("remembered",{lamp:[4.2,3.5,2.7],ambient:[.014,.012,.01],grid:1,panel:[.4,.4],stutter:.05,visibility:18,exposure:1.05,glow:.42,fringe:.014,vignette:.5,noise:.02})]}},nt=(0,ey.K)("cube/entities/theme/edge/pattern/lib/pattern",`
/// A colour's brightness as an eye weighs it.
fn luma(colour: vec3f) -> f32 {
  return dot(colour, vec3f(0.2126, 0.7152, 0.0722));
}

/// The pure colour at \`hue\` turns round the wheel: 0 red, a third green.
fn spectrum(hue: f32) -> vec3f {
  return
    clamp(
      abs(fract(hue + vec3f(0.0, 2.0 / 3.0, 1.0 / 3.0)) * 6.0 - 3.0) - 1.0,
      vec3f(0.0),
      vec3f(1.0),
    );
}

/// 1 on the lines of a square grid \`pitch\` metres apart, each \`width\`
/// metres wide and never thinner than a pixel, 0 between them; it fades out
/// where the grid is finer than the pixels showing it.
fn ruled(uv: vec2f, pitch: f32, width: f32) -> f32 {
  let at = uv / pitch;
  let pixel = fwidth(at);
  let off = abs(fract(at - 0.5) - 0.5);
  let half = max(vec2f(width * 0.5 / pitch), pixel * 0.6);
  let line = 1.0 - smoothstep(half, half + pixel, off);
  let fade = 1.0 - smoothstep(0.25, 0.6, max(pixel.x, pixel.y));
  return max(line.x, line.y) * fade;
}

/// 1 on one diagonal of every square of that grid, the line that makes two
/// triangles of it.
fn slashed(uv: vec2f, pitch: f32, width: f32) -> f32 {
  let at = uv / pitch;
  let across = (fract(at.x) - fract(at.y)) * 0.7071;
  let pixel = fwidth((at.x - at.y) * 0.7071);
  let half = max(width * 0.5 / pitch, pixel * 0.6);
  let fade = 1.0 - smoothstep(0.25, 0.6, pixel);
  return (1.0 - smoothstep(half, half + pixel, abs(across))) * fade;
}

/// A chequerboard of squares \`size\` metres across, 0 or 1, going to an even
/// grey where the squares are finer than a pixel.
fn chequer(uv: vec2f, size: f32) -> f32 {
  let at = uv / size;
  let pixel = max(fwidth(at), vec2f(1e-5));
  let wave = abs(fract(at * 0.5) - 0.5) * 2.0;
  let square = clamp((wave - 0.5) / pixel, vec2f(-0.5), vec2f(0.5)) * 2.0;
  let fade = 1.0 - smoothstep(0.5, 1.0, max(pixel.x, pixel.y));
  return 0.5 + 0.5 * square.x * square.y * fade;
}

/// Blocks \`size\` metres laid in running bond, every other course half a
/// block along: x the block's own number, 0 to 1, y the metres to its
/// nearest joint.
fn bonded(uv: vec2f, size: vec2f, salt: u32) -> vec2f {
  let row = floor(uv.y / size.y);
  let at =
    vec2f(uv.x / size.x + 0.5 * (row - 2.0 * floor(row * 0.5)), uv.y / size.y);
  let f = fract(at);
  let edge = min(f, 1.0 - f) * size;
  return vec2f(unitOf(cellHash(vec2i(floor(at)), salt)), min(edge.x, edge.y));
}

/// Metres across the floor a point is from the middle of its room.
fn fromMiddle(s: Surf) -> f32 {
  return length(s.p.xz - ROOM.xz * 0.5);
}
`,ox,sI.f),nr=(0,ey.K)("cube/entities/theme/edge/screen/lib/screen",`
/// Linear light, 0 to 1, as the display's own numbers.
fn shown(colour: vec3f) -> vec3f {
  return pow(clamp(colour, vec3f(0.0), vec3f(1.0)), vec3f(1.0 / 2.2));
}

fn bayerPair(at: vec2u) -> u32 {
  let x = at.x & 1u;
  let y = at.y & 1u;
  return ((x ^ y) << 1u) | y;
}

/// The 8\xd78 ordered-dither threshold of screen cell \`at\`, in (0, 1).
fn bayer(at: vec2f) -> f32 {
  let cell = vec2u(at);
  let rank =
    (bayerPair(cell) << 4u)
      | (bayerPair(cell >> vec2u(1u)) << 2u)
      | bayerPair(cell >> vec2u(2u));
  return (f32(rank) + 0.5) / 64.0;
}

/// How sharply the scene's depth bends at a pixel, across \`reach\` pixels:
/// 0 on a flat face, 1 along a crease or a silhouette.
fn creaseAt(l: Lens, reach: f32) -> f32 {
  let apart = reach / l.size;
  let here = 1.0 / sceneAt(l.uv).a;
  let east = 1.0 / sceneAt(l.uv + vec2f(apart.x, 0.0)).a;
  let west = 1.0 / sceneAt(l.uv - vec2f(apart.x, 0.0)).a;
  let south = 1.0 / sceneAt(l.uv + vec2f(0.0, apart.y)).a;
  let north = 1.0 / sceneAt(l.uv - vec2f(0.0, apart.y)).a;
  let bend = abs(east + west - 2.0 * here) + abs(south + north - 2.0 * here);
  return smoothstep(0.004, 0.012, bend / max(here, 1e-6));
}

/// A picture tube's lines down the screen, \`count\` of them: 1 on a line's
/// middle, \`1 - depth\` between two.
fn scanned(l: Lens, count: f32, depth: f32) -> f32 {
  let wave = 0.5 + 0.5 * cos(l.uv.y * count * 6.2832);
  return 1.0 - depth * (1.0 - wave);
}
`,ox,ok),na=(0,ey.K)("cube/entities/theme/edge/clear-colour/config/clear-colour",`
const CLEAR = AIR;

fn lamps() -> Lamps {
  return Lamps(vec3f(1.0), vec3f(0.06), 1, vec2f(0.8, 0.8), 0.0);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL, FLOOR, OWNED, TRIM: {
      return matte(vec3f(0.5));
    }
    case CEILING: {
      return glowing(vec3f(0.5), lampGlow(s, lamps()) * 0.05);
    }
    default: {
      return stuff(s);
    }
  }
}

/// Everything is the clear colour, lighter or darker by the light on it and
/// by what is drawn on it, and is back to the plain colour a few rooms off.
fn themeLight(s: Surf, m: Material) -> vec3f {
  let white = Material(vec3f(1.0), vec3f(0.0), 0.0, m.relief);
  let light = luma(roomLight(s, white, lamps()));
  let drawn = 0.4 + 1.2 * luma(m.albedo);
  // Each way a face can look is its own shade, so a corner shows as a step.
  let facing =
    1.0 + 0.16 * s.normal.y - 0.1 * abs(s.normal.x) + 0.04 * abs(s.normal.z);
  let shade =
    mix(0.5, 1.2, clamp(light * 0.75, 0.0, 1.0))
      * drawn
      * facing
      * cornerShade(s);
  let colour = CLEAR * shade + mix(CLEAR, vec3f(1.0), 0.6) * luma(m.emission);
  return mix(CLEAR, colour, exp(-s.far / 18.0));
}

fn themeLens(l: Lens) -> vec3f {
  let seen = shown(sceneAt(l.uv).rgb + glowAt(l.uv) * 0.3);
  return floor(seen * 28.0 + 0.5) / 28.0;
}
`,ox,nt,nr,oN,oR,ok),nl=lL(lR(6591981)),ns=(0,ey.K)("cube/entities/theme/edge/cut-paper/config/cut-paper",`
const PAPERS =
  array<vec3f, 6>(
    vec3f(0.85, 0.73, 0.49),
    vec3f(0.71, 0.055, 0.022),
    vec3f(0.81, 0.39, 0.018),
    vec3f(0.006, 0.15, 0.17),
    vec3f(0.008, 0.013, 0.064),
    vec3f(0.85, 0.32, 0.34),
  );

/// The room's paper for its face number \`face\`, 0 to 3: four different
/// papers of the six, so no two faces of a room run together.
fn paperOf(s: Surf, face: u32) -> vec3f {
  let roll = hashOf(s.seed, 0x57u);
  let spread =
    select(vec4u(0u, 2u, 3u, 5u), vec4u(0u, 1u, 3u, 4u), (roll & 64u) != 0u);
  return PAPERS[(roll + spread[face]) % 6u];
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      // The two walls that face each other across a room share a paper.
      return
        matte(paperOf(s, select(2u, 3u, abs(s.normal.x) > abs(s.normal.z))));
    }
    case FLOOR, OWNED: {
      return matte(paperOf(s, 0u));
    }
    case CEILING: {
      let disc = 1.0 - smoothstep(0.78, 0.8, fromMiddle(s));
      return matte(mix(paperOf(s, 1u), vec3f(0.97, 0.93, 0.8), disc));
    }
    case TRIM: {
      return matte(vec3f(0.012));
    }
    default: {
      return stuff(s);
    }
  }
}

fn themeLight(s: Surf, m: Material) -> vec3f {
  return m.albedo + m.emission;
}

fn themeLens(l: Lens) -> vec3f {
  let ink = max(creaseAt(l, 1.0), creaseAt(l, 2.2));
  let page = mix(sceneAt(l.uv).rgb, vec3f(0.006, 0.006, 0.012), ink);
  return shown(page) * vignette(l, 0.12) + grain(l) * 0.012;
}
`,ox,sI.f,nt,nr,oN,oM,ok),no=lL(lR(0xeee3c8)),nn=(0,ey.K)("cube/entities/theme/edge/depth-buffer/config/depth-buffer",`
fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL, FLOOR, OWNED, CEILING, TRIM: {
      return matte(vec3f(0.5));
    }
    default: {
      return stuff(s);
    }
  }
}

/// A point passes on only how bright it is, for the lens to mark what is
/// drawn on a face it would otherwise show as bare distance.
fn themeLight(s: Surf, m: Material) -> vec3f {
  return vec3f(luma(m.albedo) + luma(m.emission));
}

/// 1 on the contour at every \`every\` metres of distance \`far\`, a pixel or
/// two wide, fading where contours crowd.
fn contour(far: f32, every: f32) -> f32 {
  let at = far / every;
  let pixel = fwidth(at);
  let line =
    1.0 - smoothstep(pixel * 0.7, pixel * 1.5, abs(fract(at - 0.5) - 0.5));
  return line * (1.0 - smoothstep(0.2, 0.5, pixel));
}

fn themeLens(l: Lens) -> vec3f {
  let scene = sceneAt(l.uv);
  let near = exp(-scene.a / 7.0);
  let level = floor(near * 16.0 + 0.5) / 16.0;
  let drawn = clamp(0.55 + 0.9 * scene.r, 0.3, 1.1);
  var grey = level * drawn;
  // A contour is dark on what is near and light on what is far, so it shows on both.
  let line = max(0.45 * contour(scene.a, 1.0), contour(scene.a, 5.0));
  grey = mix(grey, select(0.0, 0.5, grey < 0.25), line);
  return
    mix(vec3f(0.0, 0.012, 0.03), vec3f(1.0, 0.98, 0.93), grey) * vignette(
      l,
      0.2,
    ) + grain(l) * 0.008;
}
`,ox,nt,oN,oM,ok),ni=(0,ey.K)("cube/entities/theme/edge/greybox/config/greybox",`
/// A measuring grid in \`tone\`: metre squares in two shades, ruled in
/// metres and quarters, a cross on every metre's corner.
fn measured(s: Surf, tone: vec3f, mark: vec3f) -> Material {
  let squares = mix(0.82, 1.0, chequer(s.uv, 1.0));
  let quarters = ruled(s.uv, 0.25, 0.004);
  let metres = ruled(s.uv, 1.0, 0.014);
  let corner = abs(fract(s.uv + 0.5) - 0.5);
  let cross =
    step(max(corner.x, corner.y), 0.09) * step(min(corner.x, corner.y), 0.012);
  let dust = 0.94 + 0.12 * fbm(s.uv * 1.7, s.seed, 3);
  var colour = tone * squares * dust;
  colour = mix(colour, tone * 1.25, 0.5 * quarters);
  colour = mix(colour, mark, max(metres * 0.85, cross));
  return polished(colour, 0.3);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      let orange = vec3f(0.62, 0.21, 0.035);
      // Every wall says how tall it is: a band at one metre, another at two.
      let rule = band(s.p.y, 1.0, 0.03) + band(s.p.y, 2.0, 0.03);
      let m = measured(s, orange, vec3f(0.9, 0.62, 0.36));
      return
        Material(
          mix(m.albedo, vec3f(0.07, 0.03, 0.01), rule),
          m.emission,
          m.gloss,
          m.relief,
        );
    }
    case FLOOR, OWNED: {
      return measured(s, vec3f(0.23, 0.235, 0.24), vec3f(0.5, 0.51, 0.52));
    }
    case CEILING: {
      let m = measured(s, vec3f(0.4, 0.4, 0.4), vec3f(0.62, 0.62, 0.62));
      return Material(m.albedo, lampGlow(s, lamps()), 0.0, m.relief);
    }
    case TRIM: {
      let stripe = step(0.5, fract((s.uv.x + s.uv.y) * 4.0));
      return
        polished(
          mix(vec3f(0.03, 0.03, 0.03), vec3f(0.75, 0.56, 0.04), stripe),
          0.3,
        );
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,nt,oy,oN,oR),nf={name:"Greybox",air:lL(lR(2763565)),pillar:.03,dark:0,sound:{footing:"concrete",hum:100,air:.05,echo:1.1},decor:[{thing:"crate",perRoom:.8},{thing:"mannequin",perRoom:.3},{thing:"traffic-cone",perRoom:.3},{thing:"ladder",perRoom:.15},{thing:"staircase",perRoom:.1}],shader:{...ni,needs:[...ni.needs,oT("greybox",{lamp:[1.35,1.35,1.35],ambient:[.02,.02,.02],grid:2,panel:[1,1],stutter:0,visibility:60,exposure:1,glow:.1,fringe:.003,vignette:.3,noise:.01})]}},nu=(0,ey.K)("cube/entities/theme/edge/home/lib/carpet",`
const NIGHT = vec3f(0.008, 0.01, 0.03);
const WOOL = vec3f(0.6, 0.48, 0.3);

// What a carpet's field is dyed: madder twice, since most were red.
const GROUNDS =
  array<vec3f, 6>(
    vec3f(0.3, 0.012, 0.01),
    vec3f(0.3, 0.012, 0.01),
    vec3f(0.13, 0.006, 0.014),
    vec3f(0.1, 0.03, 0.012),
    vec3f(0.008, 0.012, 0.06),
    vec3f(0.012, 0.06, 0.03),
  );

const DYES =
  array<vec3f, 5>(
    vec3f(0.5, 0.27, 0.03),
    vec3f(0.6, 0.15, 0.02),
    vec3f(0.008, 0.01, 0.03),
    vec3f(0.03, 0.13, 0.04),
    vec3f(0.1, 0.24, 0.38),
  );

/// One of the dyes carpet \`roll\` was woven with: neighbouring numbers are
/// always different dyes.
fn dye(i: u32, roll: u32) -> vec3f {
  return DYES[(i + (roll >> 12u)) % 5u];
}

/// The colour at knot \`knot\` of a carpet \`size\` knots, woven the same in
/// all four quarters as the factories wove them: a narrow border, a wide
/// one, a field, a medallion or three in the middle, sometimes a quarter of
/// one in each corner. Which of each, and in what dyes, is \`roll\`'s to say,
/// so no two carpets in the building are the same.
fn woven(knot: vec2i, size: vec2i, roll: u32) -> vec3f {
  let half = size / 2;
  let a = abs(knot - half);
  let gap = half - a;
  let inward = min(gap.x, gap.y);
  let run = select(a.x, a.y, gap.x < gap.y);
  let ground = GROUNDS[roll % 6u];
  let other = GROUNDS[(roll + 3u) % 6u];
  let slant = (a.x + a.y) % 12;
  let counter = ((a.x - a.y) % 12 + 12) % 12;

  if (inward < 2) {
    return NIGHT;
  }
  if (inward < 7) {
    let deep = inward - 2;
    switch (roll >> 3u) % 3u {
      case 0u: {
        return select(WOOL, ground, (slant % 6) < 3);
      }
      case 1u: {
        return select(dye(0u, roll), ground, abs(run % 10 - 5) > deep);
      }
      default: {
        return select(WOOL, dye(1u, roll), (run / 3 + deep / 3) % 2 == 0);
      }
    }
  }
  if (inward < 9) {
    return NIGHT;
  }
  if (inward < 21) {
    let deep = inward - 9;
    switch (roll >> 5u) % 3u {
      case 0u: {
        let hook = (min(slant, 11 - slant) + min(counter, 11 - counter)) % 5;
        return select(select(dye(0u, roll), WOOL, hook == 2), other, hook < 2);
      }
      case 1u: {
        let petal = abs(run % 12 - 6) + abs(deep - 6);
        if (petal < 2) {
          return WOOL;
        }
        if (petal < 4) {
          return dye(0u, roll);
        }
        return select(other, dye(1u, roll), petal == 5);
      }
      default: {
        let band = (deep + abs(run % 12 - 6)) % 6;
        return select(select(WOOL, dye(1u, roll), band < 4), other, band < 2);
      }
    }
  }
  if (inward < 23) {
    return WOOL;
  }

  let inner = half - 23;
  let kind = (roll >> 7u) % 4u;
  var q = vec2i(a.x / 2, a.y);
  if (kind == 2u) {
    q = vec2i(min(a.x, abs(a.x - inner.x * 3 / 5)), a.y);
  }
  let square = max(q.x, q.y);
  let diamond = q.x + q.y;
  var out = diamond;
  var reach = inner.y - 9;
  switch kind {
    case 0u: {
      reach = inner.y - 7;
    }
    case 1u: {
      out = max(square, diamond * 7 / 10);
    }
    case 3u: {
      out = min(square, diamond * 7 / 10);
    }
    default: {}
  }
  if (out < 3) {
    return WOOL;
  }
  if (out < reach) {
    switch (out / 3) % 4 {
      case 0: {
        return other;
      }
      case 1: {
        return WOOL;
      }
      case 2: {
        return dye(0u, roll);
      }
      default: {
        return dye(1u, roll);
      }
    }
  }
  if (out < reach + 3) {
    return WOOL;
  }

  if (((roll >> 9u) & 1u) == 1u) {
    let corner = (inner.x - a.x) / 2 + inner.y - a.y;
    if (corner < 12) {
      return select(other, dye(0u, roll), (corner / 3) % 2 == 0);
    }
    if (corner < 14) {
      return WOOL;
    }
  }

  switch (roll >> 10u) % 3u {
    case 0u: {
      // Small flowers, a lattice of them, each a cross of five knots.
      let flower = abs(a.x % 10 - 5) + abs(a.y % 10 - 5);
      if (flower < 2) {
        return select(dye(0u, roll), WOOL, flower == 0);
      }
      return select(ground, NIGHT, (a.x & a.y & 7) == 7);
    }
    case 1u: {
      // A trellis, a knot of wool where its lines cross.
      if (slant == 0 && counter == 0) {
        return WOOL;
      }
      return select(ground, dye(0u, roll), slant == 0 || counter == 0);
    }
    default: {
      // Roses in staggered rows, two leaves to each.
      let row = a.y / 12;
      let c = vec2i((a.x + 8 * (row % 2)) % 16 - 8, a.y % 12 - 6);
      let rose = abs(c.x) + abs(c.y);
      if (rose < 1) {
        return WOOL;
      }
      if (rose < 3) {
        return dye(1u, roll);
      }
      return select(ground, DYES[3], rose == 4 && c.x * c.y > 0);
    }
  }
}
`),nc=(0,ey.K)("cube/entities/theme/edge/home/config/home",`
const LIME = vec3f(0.5, 0.46, 0.38);

const PAPERS =
  array<vec3f, 3>(
    vec3f(0.5, 0.36, 0.17),
    vec3f(0.3, 0.36, 0.2),
    vec3f(0.5, 0.3, 0.24),
  );

/// The wall under the carpets: striped paper of the room's own colour, a
/// tall oak skirting below it and a stepped plaster cornice under the
/// ceiling.
fn papered(s: Surf) -> Material {
  let tint = PAPERS[hashOf(s.seed, 0x67u) % 3u];
  let stripe = step(0.5, fract(s.uv.x / 0.16));
  let sprig = worley(vec2f(s.uv.x / 0.16, s.uv.y / 0.2), 97u);
  let ochre = plaster(s, tint * mix(1.0, 0.84, stripe));
  let paper =
    mix(tint * vec3f(0.6, 0.33, 0.35), ochre, smoothstep(0.1, 0.13, sprig.x));
  let skirting = 1.0 - smoothstep(0.12, 0.124, s.p.y);
  let up = s.p.y - (ROOM.y - 0.12);
  let cornice = smoothstep(0.0, 0.004, up);
  let oak =
    vec3f(0.16, 0.07, 0.025) * (0.6 + 0.6 * fbm(
      vec2f(s.uv.x * 2.0, s.uv.y * 60.0),
      98u,
      3,
    ));
  let lime = plaster(s, LIME * (0.82 + 0.06 * floor(up / 0.04)));
  let wall =
    polished(
      mix(mix(paper, oak, skirting), lime, cornice),
      mix(0.05, 0.45, skirting),
    );
  let moulded = 3.0 * skirting + 2.0 * cornice * (1.0 + floor(up / 0.04));
  return embossed(s, wall, moulded + 0.2 * fbm(s.uv * 30.0, 99u, 2), 0.004);
}

/// 1 inside the ellipse at \`middle\` with radii \`radii\`, soft at its rim.
fn daub(at: vec2f, middle: vec2f, radii: vec2f) -> f32 {
  return 1.0 - smoothstep(0.92, 1.08, length((at - middle) / radii));
}

/// The official portrait that hung where a carpet did not, of a Leader
/// nobody can name: the paint at \`at\` of the Leader \`roll\` draws, x from
/// -0.76 to 0.76 across the canvas, y from -1 at its foot to 1 at its head.
fn portrayed(at: vec2f, roll: u32) -> vec3f {
  let side = abs(at.x);
  let bald = (roll & 1u) == 1u;
  let capped = ((roll >> 1u) & 3u) == 0u;
  let whiskered = ((roll >> 3u) & 3u) != 0u;
  let bearded = ((roll >> 5u) & 3u) == 0u;
  let medals = i32((roll >> 7u) % 6u);
  let brow = 0.022 + 0.012 * f32((roll >> 10u) % 4u);
  let jaw = 0.27 + 0.02 * f32((roll >> 12u) % 4u);
  let grey = f32((roll >> 14u) % 3u) * 0.5;
  let khaki = ((roll >> 16u) & 1u) == 1u;

  let skin = vec3f(0.5, 0.3, 0.2) * (0.7 + 0.5 * smoothstep(0.4, -0.3, at.x));
  let hair = mix(vec3f(0.02, 0.015, 0.012), vec3f(0.3, 0.29, 0.27), grey);
  let cloth = select(vec3f(0.02, 0.022, 0.03), vec3f(0.1, 0.09, 0.04), khaki);
  let red = vec3f(0.4, 0.01, 0.008);
  let gilt = vec3f(0.55, 0.36, 0.06);

  // A backdrop the colour of a banner in the dark, lighter behind the head.
  var paint =
    mix(
      vec3f(0.1, 0.012, 0.01),
      vec3f(0.035, 0.03, 0.02),
      smoothstep(0.0, 1.3, length(at - vec2f(0.0, 0.2))),
    );

  paint = mix(paint, cloth, daub(at, vec2f(0.0, -1.15), vec2f(0.8, 0.62)));
  // A shirt and tie, or a tunic buttoned to the chin.
  let collar =
    (1.0 - smoothstep(0.0, 0.02, side - (at.y + 0.9) * 0.45)) * step(
      at.y,
      -0.5,
    );
  paint =
    mix(paint, select(vec3f(0.5, 0.48, 0.42), cloth * 1.6, khaki), collar);
  paint =
    mix(
      paint,
      red,
      collar * (1.0 - smoothstep(0.03, 0.05, side)) * f32(!khaki),
    );
  for (var i = 0; i < medals; i++) {
    let pin = vec2f(0.3 + 0.11 * f32(i % 3), -0.72 - 0.12 * f32(i / 3));
    paint =
      mix(paint, select(gilt, red, i % 2 == 1), daub(at, pin, vec2f(0.045)));
  }

  paint = mix(paint, skin * 0.8, daub(at, vec2f(0.0, -0.4), vec2f(0.13, 0.22)));
  paint =
    mix(
      paint,
      skin * 0.9,
      daub(at, vec2f(0.0, 0.08), vec2f(0.36, 0.14)) * step(0.27, side),
    );
  paint =
    mix(
      paint,
      skin,
      daub(
        at,
        vec2f(0.0, 0.1 - 0.1 * step(at.y, 0.1)),
        vec2f(mix(jaw, 0.3, step(0.1, at.y)), 0.42),
      ),
    );

  // Hair over the crown, or what is left of it over the ears.
  let crown =
    daub(at, vec2f(0.0, 0.2), vec2f(0.33, 0.36)) * smoothstep(
      0.3,
      0.36,
      at.y + 0.25 * side,
    );
  let fringe =
    daub(at, vec2f(0.0, 0.2), vec2f(0.33, 0.3))
      * smoothstep(0.24, 0.27, side)
      * step(0.1, at.y);
  paint = mix(paint, hair, select(crown, fringe, bald));

  paint =
    mix(
      paint,
      hair * 0.6,
      daub(
        vec2f(side, at.y),
        vec2f(0.13, 0.19 - 0.2 * (side - 0.13)),
        vec2f(0.09, brow),
      ),
    );
  paint =
    mix(
      paint,
      vec3f(0.01),
      daub(vec2f(side, at.y), vec2f(0.12, 0.11), vec2f(0.035, 0.022)),
    );
  paint =
    mix(paint, skin * 0.6, daub(at, vec2f(0.03, -0.04), vec2f(0.035, 0.12)));
  paint =
    mix(paint, skin * 0.45, daub(at, vec2f(0.0, -0.2), vec2f(0.09, 0.012)));
  if (whiskered) {
    let droop = 0.3 * f32((roll >> 3u) & 3u) - 0.3;
    paint =
      mix(
        paint,
        hair,
        daub(
          vec2f(side, at.y + droop * side),
          vec2f(0.0, -0.15),
          vec2f(0.17, 0.04),
        ),
      );
  }
  if (bearded) {
    paint =
      mix(
        paint,
        hair,
        daub(at, vec2f(0.0, -0.36), vec2f(0.12, 0.17)) * step(at.y, -0.2),
      );
  }
  if (capped) {
    paint =
      mix(paint, cloth * 1.4, daub(at, vec2f(0.0, 0.52), vec2f(0.42, 0.17)));
    paint =
      mix(
        paint,
        red,
        (1.0 - smoothstep(0.34, 0.36, side)) * step(abs(at.y - 0.39), 0.035),
      );
    paint =
      mix(paint, vec3f(0.008), daub(at, vec2f(0.0, 0.33), vec2f(0.3, 0.04)));
    paint = mix(paint, gilt, daub(at, vec2f(0.0, 0.47), vec2f(0.04)));
  }
  // Brushwork, and the dusk every such canvas went.
  return paint * (0.8 + 0.4 * valueNoise(at * vec2f(60.0, 25.0), roll));
}

/// A Leader in a gilt frame, sixty centimetres by eighty, under glass.
fn framed(s: Surf, roll: u32) -> Material {
  let at = (vec2f(alongWall(s), s.p.y) - vec2f(ROOM.x * 0.5, 1.4)) / 0.4;
  let rim = max(abs(at.x) - 0.76, abs(at.y) - 1.0);
  if (rim > 0.14) {
    return papered(s);
  }
  if (rim > 0.0) {
    let gilt = vec3f(0.55, 0.36, 0.06) * (0.6 + 0.5 * cos(rim * 90.0));
    return embossed(s, polished(gilt, 0.5), cos(rim * 90.0), 0.004);
  }
  return polished(portrayed(at, roll), 0.5);
}

fn carpeted(s: Surf) -> Material {
  // Each wall of each room has a carpet of its own, or one in eight a
  // portrait.
  let wall =
    u32(s.normal.x > 0.5)
      + 2u * u32(s.normal.z > 0.5)
      + 4u * u32(abs(s.normal.x) > abs(s.normal.z));
  let roll = hashOf(s.seed, 0x68u + wall);
  // Eighty knots to the metre, hung in the middle of the wall.
  let size =
    vec2i(
      192 + 16 * i32((roll >> 14u) % 4u),
      104 + 8 * i32((roll >> 16u) % 3u),
    );
  let at =
    (vec2f(alongWall(s), s.p.y) - vec2f(ROOM.x * 0.5, 1.3)) / (vec2f(
      size,
    ) / 80.0) + 0.5;
  if ((roll >> 20u) % 8u == 0u) {
    return framed(s, roll >> 23u);
  }
  if (min(at.x, at.y) < 0.0 || max(at.x, at.y) > 1.0) {
    return papered(s);
  }
  let knots = at * vec2f(size);
  let pile = valueNoise(knots * 2.0, 100u);
  let tuft = fract(knots) - 0.5;
  let rug =
    matte(woven(vec2i(floor(knots)), size, roll) * (0.75 + 0.35 * pile));
  return embossed(s, rug, 1.0 - dot(tuft, tuft) * 1.5 + 2.0, 0.003);
}

/// Herringbone: blocks a tenth of a metre by four tenths, each of its own
/// plank, varnished and walked dull down the middle of the room.
fn parquet(s: Surf) -> Material {
  let at = s.uv / 0.1;
  let cell = vec2i(floor(at));
  let k = ((cell.x - cell.y) % 8 + 8) % 8;
  var block = vec2i(cell.x - k, cell.y);
  var local = vec2f(at.x - f32(block.x), fract(at.y));
  if (k >= 4) {
    block = vec2i(cell.x, cell.y + k - 4);
    local = vec2f(f32(block.y) + 1.0 - at.y, fract(at.x));
  }
  let edge = min(min(local.x, 4.0 - local.x), min(local.y, 1.0 - local.y));
  let joint = smoothstep(0.0, 0.05, edge);
  let plank = unitOf(cellHash(block, 101u + u32(k >= 4)));
  let grain = fbm(vec2f(local.x * 1.5 + plank * 30.0, local.y * 14.0), 102u, 3);
  let oak =
    mix(
      vec3f(0.3, 0.14, 0.045),
      vec3f(0.46, 0.25, 0.09),
      plank,
    ) * (0.7 + 0.5 * grain);
  let worn = fbm(s.uv * 0.8, 103u, 3);
  let wood = polished(oak * mix(0.25, 1.0, joint), 0.1 + 0.2 * worn);
  return embossed(s, wood, joint, 0.0006);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return carpeted(s);
    }
    case FLOOR, OWNED: {
      return parquet(s);
    }
    case CEILING: {
      // A plaster rose round the lamp, sixteen petals to it.
      let out = fromMiddle(s);
      let off = s.p.xz - ROOM.xz * 0.5;
      let petals = 0.5 + 0.5 * cos(atan2(off.y, off.x) * 16.0);
      let rings = 0.6 + 0.4 * cos(out * 70.0);
      let rose =
        (1.0 - smoothstep(0.5, 0.56, out))
          * rings
          * mix(1.0, 0.75 + 0.25 * petals, smoothstep(0.3, 0.34, out));
      return
        embossed(
          s,
          glowing(plaster(s, LIME), lampGlow(s, lamps())),
          rose,
          0.02,
        );
    }
    // Door frames in white oil paint, coat over coat.
    case TRIM: {
      return
        polished(
          LIME * (0.9 + 0.2 * fbm(vec2f(s.uv.x * 40.0, s.uv.y * 3.0), 104u, 3)),
          0.35,
        );
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,nt,oy,oN,oR,nu),nh={name:"Home",air:lL(lR(1839112)),pillar:.02,dark:0,sound:{footing:"wood",hum:50,air:0,echo:.3},decor:[{thing:"sofa",perRoom:.8},{thing:"armchair",perRoom:.6},{thing:"floor-lamp",perRoom:.6},{thing:"tv",perRoom:.5},{thing:"bookshelf",perRoom:.6},{thing:"rug",perRoom:.5},{thing:"potted-plant",perRoom:.6},{thing:"radiator",perRoom:.4},{thing:"wall-clock",perRoom:.3}],shader:{...nc,needs:[...nc.needs,oT("home",{lamp:[2.5,1.7,.85],ambient:[.014,.008,.004],grid:1,panel:[.4,.4],stutter:0,visibility:45,exposure:1.1,glow:.22,fringe:.003,vignette:.45,noise:.014})]}},nd=(0,ey.K)("cube/entities/theme/edge/missing-texture/config/missing-texture",`
const MAGENTA = vec3f(1.0, 0.0, 0.86);

/// The placeholder in squares \`size\` metres across, giving off \`glow\` of
/// its own colour.
fn missing(s: Surf, size: f32, glow: f32) -> Material {
  let pink = chequer(s.uv, size);
  let colour = mix(vec3f(0.004), MAGENTA, pink);
  return Material(colour * 0.8, colour * glow, 0.5 * (1.0 - pink), vec3f(0.0));
}

/// 1 on the panels of this wall that found their texture.
fn loaded(s: Surf) -> f32 {
  let panel = tiling(s.uv, 1.25, 0.0, s.seed ^ 0x55u);
  return step(0.86, panel.y);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      let wall = missing(s, 0.3125, 0.22);
      let low = 1.0 - smoothstep(1.1, 1.104, s.p.y);
      let meant =
        mix(plaster(s, vec3f(0.5, 0.46, 0.36)), vec3f(0.07, 0.11, 0.05), low);
      let found = loaded(s);
      return
        Material(
          mix(wall.albedo, meant, found),
          wall.emission * (1.0 - found),
          mix(wall.gloss, 0.1 + 0.3 * low, found),
          vec3f(0.0),
        );
    }
    case FLOOR, OWNED: {
      let m = missing(s, 0.625, 0.1);
      return Material(m.albedo, m.emission, 0.75, vec3f(0.0));
    }
    case CEILING: {
      let m = missing(s, 0.625, 0.06);
      return
        Material(m.albedo, m.emission + lampGlow(s, lamps()), 0.0, vec3f(0.0));
    }
    case TRIM: {
      return missing(s, 0.078125, 0.3);
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,nt,oy,oN,oR),nm={name:"Missing texture",air:lL(lR(1311252)),pillar:.025,dark:.3,sound:{footing:"hollow",hum:0,air:.02,echo:1.4},decor:[{thing:"exit-sign",perRoom:.2},{thing:"crate",perRoom:.3},{thing:"monolith",perRoom:.1}],shader:{...nd,needs:[...nd.needs,oT("missing-texture",{lamp:[1.25,1.05,1.3],ambient:[.012,.004,.012],grid:2,panel:[.625,.625],stutter:.25,visibility:45,exposure:1,glow:.22,fringe:.006,vignette:.4,noise:.015})]}},np=(0,ey.K)("cube/entities/theme/edge/normal-map/config/normal-map",`
fn lamps() -> Lamps {
  return Lamps(vec3f(0.12), vec3f(0.0), 2, vec2f(0.8, 0.8), 0.0);
}

/// How high a brick course stands at a wall point: 1 on a brick's face, 0
/// in the mortar, the faces rough.
fn coursed(s: Surf) -> f32 {
  let brick = bonded(s.uv, vec2f(0.42, 0.15), 61u);
  return
    smoothstep(0.004, 0.02, brick.y) * (0.8 + 0.4 * brick.x) + 0.5 * fbm(
      s.uv * 9.0,
      62u,
      3,
    );
}

/// Paving stones, each a shallow pillow.
fn paved(s: Surf) -> f32 {
  let f = fract(s.uv / 0.625) - 0.5;
  let pillow = 1.0 - pow(max(abs(f.x), abs(f.y)) * 2.0, 6.0);
  return pillow + 0.35 * fbm(s.uv * 5.0, 63u, 4);
}

/// A coffered ceiling: square sinkings, stepped twice.
fn coffered(s: Surf) -> f32 {
  let f = abs(fract(s.uv / 1.25) - 0.5) * 2.0;
  let rim = max(f.x, f.y);
  return smoothstep(0.62, 0.7, rim) + smoothstep(0.84, 0.9, rim);
}

fn themeMaterial(s: Surf) -> Material {
  let blank = matte(vec3f(0.5));
  switch s.kind {
    case WALL: {
      return embossed(s, blank, coursed(s), 0.02);
    }
    case FLOOR, OWNED: {
      return embossed(s, blank, paved(s), 0.035);
    }
    case CEILING: {
      return
        embossed(
          s,
          glowing(vec3f(0.5), lampGlow(s, lamps())),
          coffered(s),
          0.06,
        );
    }
    case TRIM: {
      return embossed(s, blank, cos(s.uv.x * 160.0), 0.004);
    }
    default: {
      return stuff(s);
    }
  }
}

/// The direction the point faces as a colour, darker where something is
/// drawn on it and toward a corner, so a room still reads as a room.
fn themeLight(s: Surf, m: Material) -> vec3f {
  let facing = normalize(s.normal + m.relief) * 0.5 + 0.5;
  let drawn = 0.3 + 1.4 * luma(m.albedo);
  let shade = mix(1.0, cornerShade(s), 0.6);
  let colour = pow(facing, vec3f(2.2)) * min(drawn, 1.15) * shade + m.emission;
  return haze(colour, s, AIR, 70.0);
}

fn themeLens(l: Lens) -> vec3f {
  return shown(through(l, 0.12, 0.002)) * vignette(l, 0.25);
}
`,ox,sI.f,nt,nr,oN,oR,oM),nv=lL(lR(8421631)),ng=(e,t,r)=>(0,ey.K)(`${e}/lit`,`
fn lamps() -> Lamps {
  return ${t};
}

fn themeLight(s: Surf, m: Material) -> vec3f {
  return haze(roomLight(s, m, lamps()), s, AIR, ${r.toFixed(1)});
}
`,oR,oM),nb=(0,ey.K)("cube/entities/theme/edge/one-bit/config/one-bit",`
fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      // Frame-and-panel to shoulder height, plaster above.
      let low = 1.0 - smoothstep(1.2, 1.21, s.p.y);
      let f = abs(repeated(vec2f(s.uv.x, s.p.y), vec2f(0.8, 1.2)));
      let panel =
        smoothstep(0.0, 0.03, min(0.31 - f.x, 0.5 - f.y)) * uncut(s, 0.8);
      let rail = band(s.p.y, 1.24, 0.07);
      let colour = mix(plaster(s, vec3f(0.5, 0.5, 0.5)), vec3f(0.13), low);
      return
        embossed(
          s,
          polished(mix(colour, vec3f(0.3), rail), 0.2 * low),
          low * panel + 1.5 * rail,
          0.02,
        );
    }
    case FLOOR, OWNED: {
      let board = fract(s.uv.x / 0.14);
      let gap = smoothstep(0.0, 0.04, min(board, 1.0 - board));
      let plank = unitOf(cellHash(vec2i(i32(floor(s.uv.x / 0.14)), 0), 87u));
      let grain = fbm(vec2f(s.uv.x * 60.0, s.uv.y * 2.0), 88u, 3);
      let colour =
        vec3f(0.16)
          * (0.55 + 0.5 * plank)
          * (0.7 + 0.5 * grain)
          * mix(0.3, 1.0, gap);
      return embossed(s, polished(colour, 0.45), gap + 0.2 * grain, 0.004);
    }
    case CEILING: {
      let m =
        glowing(
          plaster(s, vec3f(0.16)) * (1.0 - 0.6 * damp(s)),
          lampGlow(s, lamps()),
        );
      return embossed(s, m, ruled(s.uv, 1.25, 0.08), 0.03);
    }
    case TRIM: {
      return polished(vec3f(0.09), 0.3);
    }
    default: {
      return stuff(s);
    }
  }
}

fn themeLens(l: Lens) -> vec3f {
  let side = max(floor(l.size.y / 400.0), 1.0);
  let cell = floor(l.pixel / side);
  var snapped = l;
  snapped.uv = (cell + 0.5) * side / l.size;
  let seen =
    luma(tonemap(sceneAt(snapped.uv).rgb * 1.5 + glowAt(snapped.uv) * 0.25));
  let paper = step(bayer(cell), smoothstep(0.1, 0.8, seen));
  // An edge is ruled in whichever of the two shows against where it runs.
  let edge = creaseAt(snapped, side);
  let dotted = mix(paper, step(seen, 0.3), edge);
  return mix(vec3f(0.055, 0.06, 0.12), vec3f(0.9, 0.88, 0.78), dotted);
}
`,ox,sI.f,nt,nr,oy,oN,oR,oM,ok),nw={name:"One bit",air:lL(lR(263174)),pillar:.03,dark:.25,sound:{footing:"wood",hum:0,air:.05,echo:1.3},decor:[{thing:"window",perRoom:.4},{thing:"bookshelf",perRoom:.4},{thing:"armchair",perRoom:.3},{thing:"wall-clock",perRoom:.3},{thing:"ladder",perRoom:.1}],shader:{...nb,needs:[...nb.needs,ng("one-bit","Lamps(vec3f(2.2), vec3f(0.004), 1, vec2f(0.3, 0.3), 0.3)",35)]}},nx=(0,ey.K)("cube/entities/theme/edge/point-cloud/config/point-cloud",`
/// How much of a returned point shows at \`s\`: points \`dense\` to the metre,
/// thinning in the room's own patches where the beam was lost. Farther off
/// than a pixel can part them they merge into a mist of the same weight.
fn returned(s: Surf, dense: f32) -> f32 {
  let at = s.uv * dense;
  let pixel = fwidth(at.x) + fwidth(at.y);
  let nearest = worley(at, 71u);
  let size = max(0.17, pixel * 0.9);
  let point =
    (1.0 - smoothstep(size * 0.5, size, nearest.x)) * (0.45 + 0.75 * nearest.y);
  let mist = smoothstep(0.35, 1.6, pixel);
  let lost = smoothstep(0.34, 0.5, fbm(s.uv * 0.7, s.seed ^ 0x59u, 3));
  return mix(point, 0.22, mist) * lost;
}

/// 1 on the rings the scanner in the room's middle swept over a floor or
/// ceiling, 0.25 between them.
fn swept(s: Surf) -> f32 {
  let out = fromMiddle(s);
  let ring = abs(fract(out * 3.0 + 0.4 * log(1.0 + out)) - 0.5);
  return mix(0.25, 1.0, 1.0 - smoothstep(0.16, 0.3, ring));
}

/// The colour of a height: violet at the floor through green to red at
/// the ceiling.
fn heightHue(s: Surf) -> vec3f {
  return spectrum(0.76 - 0.76 * clamp(s.p.y / ROOM.y, 0.0, 1.0));
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return matte(vec3f(0.5));
    }
    case FLOOR, OWNED, CEILING: {
      return matte(vec3f(0.5 * swept(s)));
    }
    case TRIM: {
      return matte(vec3f(0.8));
    }
    default: {
      return stuff(s);
    }
  }
}

/// A point shines by how well its surface sent the beam back, which is its
/// brightness; nothing lights anything.
fn themeLight(s: Surf, m: Material) -> vec3f {
  let dense = select(26.0, 34.0, abs(s.normal.y) > 0.5);
  let back = 0.25 + 1.5 * luma(m.albedo) + luma(m.emission);
  return heightHue(s) * (returned(s, dense) * back * 1.6 * exp(-s.far / 34.0));
}

fn themeLens(l: Lens) -> vec3f {
  let seen = through(l, 0.55, 0.002);
  return shown(1.0 - exp(-seen * 1.5)) * vignette(l, 0.3) + grain(l) * 0.006;
}
`,ox,sI.f,nt,nr,oN,oM),ny=(0,ey.K)("cube/entities/theme/edge/sixteen-colour/config/sixteen-colour",`
const CARD =
  array<vec3f, 16>(
    vec3f(0.0, 0.0, 0.0),
    vec3f(0.0, 0.0, 0.667),
    vec3f(0.0, 0.667, 0.0),
    vec3f(0.0, 0.667, 0.667),
    vec3f(0.667, 0.0, 0.0),
    vec3f(0.667, 0.0, 0.667),
    vec3f(0.667, 0.333, 0.0),
    vec3f(0.667, 0.667, 0.667),
    vec3f(0.333, 0.333, 0.333),
    vec3f(0.333, 0.333, 1.0),
    vec3f(0.333, 1.0, 0.333),
    vec3f(0.333, 1.0, 1.0),
    vec3f(1.0, 0.333, 0.333),
    vec3f(1.0, 0.333, 1.0),
    vec3f(1.0, 1.0, 0.333),
    vec3f(1.0, 1.0, 1.0),
  );

/// Dressed stone in courses: x the block's own number, y 1 on its face
/// and 0 in the joint.
fn ashlar(s: Surf) -> vec2f {
  let block = bonded(s.uv, vec2f(0.92, 0.46), 81u);
  return vec2f(block.x, smoothstep(0.012, 0.03, block.y));
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      let block = ashlar(s);
      let rough = fbm(s.uv * 6.0, 82u, 4);
      let stone =
        vec3f(0.1, 0.22, 0.75) * (0.6 + 0.6 * block.x) * (0.7 + 0.6 * rough);
      let moss =
        smoothstep(0.55, 0.75, fbm(s.uv * 1.6, s.seed, 3)) * (1.0 - smoothstep(
          0.2,
          1.3,
          s.p.y,
        ));
      let face = mix(stone, vec3f(0.03, 0.2, 0.05), moss);
      return
        embossed(
          s,
          matte(mix(vec3f(0.01, 0.012, 0.03), face, block.y)),
          block.y + 0.4 * rough,
          0.02,
        );
    }
    case FLOOR, OWNED: {
      let tile = tiling(s.uv, 0.625, 0.02, 83u);
      let at = vec2i(floor(s.uv / 0.625));
      let red = vec3f(0.36, 0.05, 0.03);
      let buff = vec3f(0.42, 0.26, 0.09);
      let worn = 0.7 + 0.5 * fbm(s.uv * 3.0, 84u, 3);
      let colour = mix(red, buff, f32((at.x + at.y) & 1)) * worn;
      return
        embossed(
          s,
          polished(colour * mix(0.2, 1.0, tile.x), 0.3),
          tile.x,
          0.006,
        );
    }
    case CEILING: {
      let beam = band(fract(s.uv.x / 1.25) * 1.25, 0.625, 0.22);
      let wood =
        vec3f(0.1, 0.05, 0.02) * (0.6 + 0.7 * fbm(
          vec2f(s.uv.x * 30.0, s.uv.y),
          85u,
          3,
        ));
      let m =
        glowing(
          mix(vec3f(0.14, 0.14, 0.16), wood * 3.0, beam),
          lampGlow(s, lamps()),
        );
      return embossed(s, m, beam, 0.05);
    }
    case TRIM: {
      return
        matte(vec3f(0.25, 0.25, 0.27) * (0.7 + 0.5 * fbm(s.uv * 8.0, 86u, 3)));
    }
    default: {
      return stuff(s);
    }
  }
}

fn themeLens(l: Lens) -> vec3f {
  // Three hundred and twenty dots across, whatever the screen.
  let side = l.size.x / 320.0;
  let cell = floor(l.pixel / side);
  let at = (cell + 0.5) * side / l.size;
  let wanted =
    tonemap(sceneAt(at).rgb * 0.8 + glowAt(at) * 0.2) + (bayer(
      cell,
    ) - 0.5) * 0.3;
  var best = CARD[0];
  var miss = 1e9;
  for (var index = 0; index < 16; index++) {
    let off = CARD[index] - wanted;
    let d = dot(off * vec3f(0.55, 1.0, 0.45), off);
    if (d < miss) {
      miss = d;
      best = CARD[index];
    }
  }
  return best;
}
`,ox,sI.f,nt,nr,oy,oN,oR,oM,ok),nk={name:"Sixteen colours",air:lL(lR(131594)),pillar:.035,dark:.2,sound:{footing:"concrete",hum:0,air:.1,echo:2.6},decor:[{thing:"barrel",perRoom:.8},{thing:"crate",perRoom:.6},{thing:"bench",perRoom:.2},{thing:"drain",perRoom:.2}],shader:{...ny,needs:[...ny.needs,ng("sixteen-colours","Lamps(vec3f(2.4, 2.0, 1.2), vec3f(0.01, 0.014, 0.04), 2, vec2f(0.35, 0.35), 0.4)",30)]}},nM=(0,ey.K)("cube/entities/theme/edge/static/config/static",`
/// Snow at a point, 0 to 1, in grains \`grain\` to the metre each way.
fn snow(s: Surf, grain: vec2f, salt: u32) -> f32 {
  let frame = u32(s.time * 24.0) + s.hour * 86400u;
  return unitOf(hashOf(cellHash(vec2i(floor(s.uv * grain)), salt), frame));
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      // A band of the wall loses the picture a moment at a time.
      let frame = u32(s.time * 6.0);
      let row = u32(s.p.y * 9.0);
      let lost = step(0.82, unitOf(hashOf(hashOf(row, s.seed), frame)));
      let combed = snow(s, vec2f(22.0, 130.0), 91u);
      let coarse = snow(s, vec2f(5.0, 130.0), 92u);
      return polished(vec3f(0.05 + 0.6 * mix(combed, coarse, lost)), 0.25);
    }
    case FLOOR, OWNED: {
      return
        polished(
          vec3f(
            0.03 + 0.5 * snow(s, vec2f(110.0), 93u) * snow(s, vec2f(9.0), 94u),
          ),
          0.6,
        );
    }
    case CEILING: {
      return
        glowing(
          vec3f(0.04 + 0.4 * snow(s, vec2f(28.0), 95u)),
          lampGlow(s, lamps()),
        );
    }
    case TRIM: {
      return matte(vec3f(0.02 + 0.1 * snow(s, vec2f(200.0), 96u)));
    }
    default: {
      return stuff(s);
    }
  }
}

fn themeLens(l: Lens) -> vec3f {
  let frame = u32(l.time * 24.0);
  // A few rows in a hundred are pulled sideways, new ones every eighth of a second.
  let row = u32(l.uv.y * 90.0);
  let pull = hashOf(row, frame / 3u);
  let torn =
    select(0.0, (unitOf(mix32(pull)) - 0.5) * 0.09, unitOf(pull) < 0.05);
  let at = l.uv + vec2f(torn, 0.0);
  let picture = luma(tonemap(sceneAt(at).rgb * 1.2 + glowAt(at) * 0.3));
  let ghost = luma(tonemap(sceneAt(at - vec2f(0.035, 0.0)).rgb));
  let speck =
    unitOf(hashOf(hashOf(u32(l.pixel.x * 0.5), u32(l.pixel.y * 0.5)), frame));
  // The dark bar of a set that cannot hold the picture still climbs the screen.
  let bar =
    1.0 - 0.35 * smoothstep(
      0.82,
      1.0,
      abs(fract(l.uv.y + l.time * 0.07) - 0.5) * 2.0,
    );
  let grey =
    mix(picture + 0.28 * ghost, speck, 0.3)
      * bar
      * scanned(l, l.size.y / 3.0, 0.3);
  return vec3f(0.92, 1.0, 1.06) * grey * vignette(l, 0.5);
}
`,ox,sI.f,nt,nr,oN,oR,oM,ok),nS={name:"Static",air:lL(lR(1711134)),pillar:.03,dark:.2,sound:{footing:"hollow",hum:15625,air:1,echo:.2},decor:[{thing:"tv",perRoom:1.5},{thing:"sofa",perRoom:.2},{thing:"mannequin",perRoom:.2},{thing:"payphone",perRoom:.2}],shader:{...nM,needs:[...nM.needs,ng("static","Lamps(vec3f(1.5, 1.6, 1.8), vec3f(0.02), 2, vec2f(0.4, 0.4), 0.7)",22)]}},nR=(0,ey.K)("cube/entities/theme/edge/test-card/config/test-card",`
const BARS =
  array<vec3f, 7>(
    vec3f(0.52, 0.52, 0.52),
    vec3f(0.52, 0.52, 0.0),
    vec3f(0.0, 0.52, 0.52),
    vec3f(0.0, 0.52, 0.0),
    vec3f(0.52, 0.0, 0.52),
    vec3f(0.52, 0.0, 0.0),
    vec3f(0.0, 0.0, 0.52),
  );

/// The bars as a wall carries them: seven colours, under them the same in
/// reverse with black between, and at the foot the blacks a set is tuned by.
fn bars(s: Surf) -> vec3f {
  let across = clamp(alongWall(s) / ROOM.x, 0.0, 0.9999);
  let bar = u32(across * 7.0);
  if (s.p.y > 0.78) {
    return BARS[bar];
  }
  if (s.p.y > 0.6) {
    return select(vec3f(0.004), BARS[6u - bar], (bar & 1u) == 0u);
  }
  let foot = u32(across * 28.0);
  if (foot < 5u) {
    return vec3f(0.0, 0.015, 0.07);
  }
  if (foot < 10u) {
    return vec3f(1.0);
  }
  if (foot < 15u) {
    return vec3f(0.03, 0.0, 0.1);
  }
  if (foot < 20u || foot > 23u) {
    return vec3f(0.004);
  }
  return vec3f(0.006 * f32(foot - 19u));
}

/// The floor's rows, a metre and a quarter each: grey steps up, bursts of
/// ever finer stripes, grey steps down, a fine chequer.
fn steps(s: Surf) -> vec3f {
  let row = u32(floor(s.uv.y / 1.25)) & 3u;
  let across = fract(s.uv.x / ROOM.x);
  if (row == 1u) {
    let burst = floor(across * 6.0);
    let fine = 0.32 / exp2(burst);
    return vec3f(mix(0.03, 0.6, chequer(vec2f(s.uv.x, 0.0), fine)));
  }
  if (row == 3u) {
    return vec3f(mix(0.02, 0.5, chequer(s.uv, 0.078125)));
  }
  let rise = floor(select(across, 1.0 - across, row == 2u) * 10.0) / 9.0;
  return vec3f(pow(rise, 2.2) * 0.8 + 0.004);
}

fn tube(colour: vec3f, gloss: f32) -> Material {
  return Material(colour * 0.75, colour * 0.3, gloss, vec3f(0.0));
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return tube(bars(s), 0.3);
    }
    case FLOOR, OWNED: {
      return tube(steps(s), 0.55);
    }
    case CEILING: {
      let out = fromMiddle(s);
      let circle = 1.0 - smoothstep(0.015, 0.03, abs(out - 2.2));
      let lines = max(ruled(s.uv, 0.3125, 0.008), circle);
      let card = tube(mix(vec3f(0.035), vec3f(0.6), lines), 0.0);
      return glowing(card.albedo, card.emission + lampGlow(s, lamps()));
    }
    case TRIM: {
      return tube(vec3f(mix(0.004, 0.6, step(0.5, fract(s.uv.y * 12.0)))), 0.3);
    }
    default: {
      return stuff(s);
    }
  }
}

fn themeLens(l: Lens) -> vec3f {
  // The glass bulges, so the picture does.
  let middle = l.uv - 0.5;
  let at = l.uv + middle * dot(middle, middle) * 0.14;
  let inside = step(max(abs(at.x - 0.5), abs(at.y - 0.5)), 0.5);
  // The three guns have drifted apart sideways.
  let drift = vec2f(0.0022, 0.0);
  let beam =
    vec3f(sceneAt(at + drift).r, sceneAt(at).g, sceneAt(at - drift).b) + glowAt(
      at,
    ) * 0.3;
  let mask = 0.86 + 0.14 * cos(l.pixel.x * 2.0944 + vec3f(0.0, 2.0944, 4.1888));
  let hum =
    1.0 - 0.1 * smoothstep(
      0.0,
      0.25,
      abs(fract(at.y - l.time * 0.11) - 0.5) * 2.0 - 0.6,
    );
  let picture =
    tonemap(beam * 1.15) * mask * scanned(l, l.size.y / 3.0, 0.3) * hum;
  return picture * inside * vignette(l, 0.45) + grain(l) * 0.02;
}
`,ox,nt,nr,oN,oR,oM,ok),nO={name:"Test card",air:lL(lR(329224)),pillar:.03,dark:.1,sound:{footing:"hollow",hum:1e3,air:0,echo:.6},decor:[{thing:"tv",perRoom:1},{thing:"wall-clock",perRoom:.4},{thing:"office-chair",perRoom:.3},{thing:"cable-reel",perRoom:.3}],shader:{...nR,needs:[...nR.needs,ng("test-card","Lamps(vec3f(1.1, 1.15, 1.3), vec3f(0.01), 2, vec2f(0.5, 0.5), 0.15)",40)]}},nL=(0,ey.K)("cube/entities/theme/edge/texture-test/config/texture-test",`
/// The test map in squares \`size\` metres across, \`deep\` how strongly coloured.
fn testMap(s: Surf, size: f32, deep: f32) -> Material {
  let at = s.uv / size;
  let square = vec2i(floor(at));
  let f = fract(at) - 0.5;
  // The hue walks the diagonal, so a stretched or mirrored face shows at once.
  let hue = spectrum(f32(square.x + square.y * 3) / 16.0);
  let light = f32((square.x + square.y) & 1);
  var colour = mix(vec3f(0.06), vec3f(0.42), light);
  colour = mix(colour, hue * mix(0.5, 0.95, light), deep);
  let pixel = fwidth(at.x) + fwidth(at.y);
  let ring = 1.0 - smoothstep(0.012, 0.012 + pixel, abs(length(f) - 0.32));
  let cross = 1.0 - smoothstep(0.006, 0.006 + pixel, min(abs(f.x), abs(f.y)));
  let tick =
    step(0.44, max(abs(f.x), abs(f.y))) * step(
      abs(fract(at.x * 8.0) - 0.5),
      0.12,
    );
  let near = 1.0 - smoothstep(0.08, 0.3, pixel);
  let ink = mix(vec3f(0.9), vec3f(0.02), light);
  colour = mix(colour, ink, near * max(ring, max(0.5 * cross, 0.6 * tick)));
  let seam = ruled(s.uv, size, 0.006);
  colour = mix(colour, vec3f(0.01), seam);
  let scuff = 0.9 + 0.2 * fbm(s.uv * 3.0, s.seed, 3);
  return embossed(s, polished(colour * scuff, 0.35), -seam, 0.002);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return testMap(s, 0.5, 0.8);
    }
    case FLOOR, OWNED: {
      let m = testMap(s, 1.0, 0.55);
      return Material(m.albedo, m.emission, 0.6, m.relief);
    }
    case CEILING: {
      let m = testMap(s, 1.25, 0.12);
      return Material(m.albedo, lampGlow(s, lamps()), 0.0, m.relief);
    }
    case TRIM: {
      return polished(vec3f(0.02) + 0.5 * vec3f(chequer(s.uv, 0.05)), 0.3);
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,nt,oN,oR),nA={name:"Texture test",air:lL(lR(1842210)),pillar:.025,dark:.05,sound:{footing:"hollow",hum:120,air:.05,echo:.9},decor:[{thing:"mannequin",perRoom:.4},{thing:"crate",perRoom:.4},{thing:"monolith",perRoom:.15},{thing:"mirror",perRoom:.2}],shader:{...nL,needs:[...nL.needs,oT("texture-test",{lamp:[1.3,1.32,1.4],ambient:[.015,.015,.018],grid:2,panel:[.6,.6],stutter:.05,visibility:55,exposure:1,glow:.12,fringe:.004,vignette:.35,noise:.012})]}},nE=(0,ey.K)("cube/entities/theme/edge/wireframe/config/wireframe",`
const PHOSPHOR = vec3f(0.08, 1.0, 0.38);
const HOT = vec3f(1.0, 0.72, 0.2);

/// A face as the triangles it is made of, \`pitch\` metres to a square.
fn meshed(uv: vec2f, pitch: f32) -> f32 {
  return max(ruled(uv, pitch, 0.007), 0.55 * slashed(uv, pitch, 0.005));
}

/// 1 along the line \`x\` metres from 0, drawn like the mesh's.
fn edged(x: f32) -> f32 {
  let pixel = fwidth(x);
  return 1.0 - smoothstep(0.012 + pixel * 0.6, 0.012 + pixel * 1.6, abs(x));
}

fn drawn(lines: f32, colour: vec3f) -> Material {
  return glowing(vec3f(0.0), colour * lines * 1.5);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      let edges = max(edged(s.p.y), edged(ROOM.y - s.p.y));
      return drawn(max(meshed(s.uv, ROOM.y / 4.0), edges), PHOSPHOR);
    }
    case FLOOR, OWNED: {
      return drawn(meshed(s.uv, 0.625), PHOSPHOR);
    }
    case CEILING: {
      let panel =
        lampMask(s.p.xz, 2, vec2f(1.0, 0.5)) - lampMask(
          s.p.xz,
          2,
          vec2f(0.94, 0.44),
        );
      let mesh = drawn(0.5 * meshed(s.uv, 1.25), PHOSPHOR);
      return
        glowing(
          vec3f(0.0),
          mesh.emission + HOT * (2.5 * clamp(panel, 0.0, 1.0)),
        );
    }
    case TRIM: {
      return drawn(ruled(s.uv, 0.2, 0.006), PHOSPHOR);
    }
    default: {
      let thing = stuff(s);
      return glowing(thing.albedo, thing.emission * 0.3);
    }
  }
}

/// Lines give off their own light and nothing else gives any: a thing that
/// is not a line shows as a faint glow of its own brightness.
fn themeLight(s: Surf, m: Material) -> vec3f {
  let ghost = PHOSPHOR * (0.3 * luma(m.albedo));
  return (m.emission + ghost) * exp(-s.far / 30.0);
}

fn themeLens(l: Lens) -> vec3f {
  let beam = through(l, 0.9, 0.005);
  return
    shown(1.0 - exp(-beam * 1.4))
      * scanned(l, l.size.y * 0.5, 0.12)
      * vignette(l, 0.35) + grain(l) * 0.008;
}
`,ox,nt,nr,oN,oR,oM),nz=(0,ey.K)("cube/entities/theme/laboratory/agar/config/agar",`
const GEL = vec3f(0.62, 0.3, 0.035);

/// What has grown at a point of the plate, given its \`colony\` cell: x how
/// thick it stands, 0 to 1, y how far into the colony the point is.
fn growth(uv: vec2f, colony: vec2f) -> vec2f {
  let reach = 0.1 + 0.34 * colony.y * colony.y;
  let lobed = colony.x + 0.07 * fbm(uv * 11.0, 402u, 3);
  let big = 1.0 - smoothstep(reach - 0.035, reach, lobed);
  let dot = worley(uv * 8.0, 403u);
  // Pinpoint colonies along the streaks the loop drew.
  let streak = smoothstep(0.55, 0.7, fbm(uv * vec2f(0.5, 2.6), 404u, 2));
  let small = streak * (1.0 - smoothstep(0.16, 0.24, dot.x)) * step(0.3, dot.y);
  return vec2f(max(big, 0.8 * small), clamp(1.0 - lobed / reach, 0.0, 1.0));
}

fn plate(s: Surf) -> Material {
  // x the distance to the colony's own point, y the colony's own number.
  let colony = worley(s.uv * 1.3, 401u);
  let grown = growth(s.uv, colony);
  let depth = fbm(s.uv * 0.5, 405u, 3);
  let gel = GEL * (0.55 + 0.8 * depth);
  // Some colonies clear the gel around them, and the lightbox shows through.
  let halo = step(0.7, colony.y) * (1.0 - smoothstep(0.3, 0.52, colony.x));
  let ring = 0.8 + 0.2 * sin(grown.y * 34.0);
  let kind = colony.y;
  let cream =
    mix(
      mix(vec3f(0.6, 0.55, 0.36), vec3f(0.52, 0.07, 0.05), step(0.55, kind)),
      vec3f(0.16, 0.3, 0.12),
      step(0.85, kind),
    ) * ring;
  let albedo = mix(gel * 0.25, cream, grown.x);
  let lightbox = gel * (0.75 + 0.9 * halo) * (1.0 - 0.96 * grown.x);
  let m = Material(albedo, lightbox, mix(0.45, 0.25, grown.x), vec3f(0.0));
  return embossed(s, m, grown.x * (0.5 + 0.5 * grown.y) + 0.05 * ring, 0.03);
}

/// Condensation, 0 to 1 a drop's height: beads thicker where \`much\` is high.
fn beads(uv: vec2f, much: f32, salt: u32) -> f32 {
  let drop = worley(uv * 28.0, salt);
  let radius = 0.2 + 0.25 * drop.y;
  return
    step(1.0 - much, drop.y) * sqrt(
      max(1.0 - drop.x * drop.x / (radius * radius), 0.0),
    );
}

fn dishWall(s: Surf) -> Material {
  let h = s.p.y;
  let fogged =
    smoothstep(0.3, ROOM.y, h + 0.6 * fbm(s.uv * 0.8, s.seed ^ 0x40u, 3));
  let bead = beads(s.uv, 0.25 + 0.6 * fogged, 406u);
  let run =
    smoothstep(
      0.62,
      0.7,
      fbm(vec2f(s.uv.x * 16.0, s.uv.y * 0.4), s.seed ^ 0x41u, 2),
    ) * fogged;
  // Growth climbs the wall from the gel in a fuzz.
  let climb =
    smoothstep(0.55, 0.3, h + 0.45 * fbm(s.uv * vec2f(2.0, 1.0), 407u, 4));
  let fuzz = climb * (0.6 + 0.4 * valueNoise(s.uv * 140.0, 408u));
  let plastic =
    vec3f(0.46, 0.44, 0.38) * (0.75 + 0.35 * fogged) * (1.0 - 0.35 * run);
  let albedo = mix(plastic, vec3f(0.5, 0.52, 0.4), fuzz);
  let uplit = GEL * 0.9 * exp(-h * 1.5) * (1.0 - 0.7 * fuzz);
  let wall =
    Material(
      albedo,
      uplit,
      mix(0.75, 0.1, max(fuzz, 0.6 * fogged * (1.0 - bead))),
      vec3f(0.0),
    );
  return embossed(s, wall, bead + 0.6 * fuzz - 0.3 * run, 0.005);
}

fn lid(s: Surf) -> Material {
  let bead = beads(s.uv * 0.6, 0.55, 409u);
  let film = fbm(s.uv * 1.2, s.seed ^ 0x42u, 3);
  let plastic = vec3f(0.34, 0.32, 0.27) * (0.7 + 0.5 * film);
  let m =
    Material(
      plastic,
      lampGlow(s, lamps()) * (0.6 + 0.4 * film) * (1.0 - 0.5 * bead),
      0.7 * bead,
      vec3f(0.0),
    );
  return embossed(s, m, bead, 0.012);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return dishWall(s);
    }
    case FLOOR, OWNED: {
      return plate(s);
    }
    case CEILING: {
      return lid(s);
    }
    case TRIM: {
      return polished(vec3f(0.3, 0.29, 0.25), 0.8);
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,oN,oR),nT={name:"Agar plate",air:lL(lR(1839363)),pillar:.016,dark:.1,sound:{footing:"soft",hum:60,air:.05,echo:.3},decor:[{thing:"tank",perRoom:.3},{thing:"lab-bench",perRoom:.2},{thing:"balloon",perRoom:.1},{thing:"rug",perRoom:.2}],shader:{...nz,needs:[...nz.needs,oT("agar",{lamp:[.75,.66,.46],ambient:[.02,.011,.002],grid:2,panel:[.7,.7],stutter:0,visibility:36,exposure:1.1,glow:.3,fringe:.006,vignette:.4,noise:.014})]}},nN=(0,ey.K)("cube/entities/theme/laboratory/bubble-chamber/config/bubble-chamber",`
/// Straight trails: three families of lines, each at its own slant, one
/// every ninety centimetres or none.
fn rays(uv: vec2f, salt: u32) -> f32 {
  var sum = 0.0;
  for (var family = 0u; family < 3u; family++) {
    let slant = 0.35 + 1.1 * f32(family) + 0.3 * unitOf(mix32(salt + family));
    let across = dot(uv, vec2f(-sin(slant), cos(slant))) / 0.9;
    let word = hashOf(bitcast<u32>(i32(floor(across))), salt + family);
    let at = abs(fract(across) - 0.1 - 0.8 * unitOf(word)) * 0.9;
    sum +=
      step(0.45, unitOf(mix32(word))) * (1.0 - smoothstep(0.003, 0.011, at));
  }
  return sum;
}

/// Curled trails: something light losing its way inward, one to a cell at
/// most, turning left or right.
fn curls(uv: vec2f, salt: u32) -> f32 {
  let scaled = uv / 1.4;
  let cell = vec2i(floor(scaled));
  var sum = 0.0;
  for (var dy = -1; dy <= 1; dy++) {
    for (var dx = -1; dx <= 1; dx++) {
      let other = cell + vec2i(dx, dy);
      let word = cellHash(other, salt);
      if (unitOf(mix32(word ^ 0x52u)) < 0.45) {
        continue;
      }
      let off =
        (scaled
          - vec2f(other)
          - vec2f(unitOf(word), unitOf(mix32(word)))) * 1.4;
      let r = length(off);
      let reach = 0.25 + 0.4 * unitOf(mix32(word ^ 0x99u));
      let handed = select(-1.0, 1.0, (word & 1u) == 1u);
      let pitch = 0.05 + 0.05 * r / reach;
      let turn = r / pitch - handed * atan2(off.y, off.x) / 6.2832;
      let line = 1.0 - smoothstep(0.03, 0.09, abs(fract(turn) - 0.5));
      sum += line * step(r, reach) * smoothstep(0.02, 0.06, r);
    }
  }
  return sum;
}

/// A side of the tank: the trails as strings of bubbles, the crosses the
/// cameras measure from, and the dark liquid behind.
fn tank(s: Surf, salt: u32) -> Material {
  let beaded = 0.45 + 0.55 * step(0.35, valueNoise(s.uv * 170.0, salt + 20u));
  let trail =
    clamp(rays(s.uv, salt) + curls(s.uv, salt + 7u), 0.0, 1.0) * beaded;
  let at = repeated(s.uv, vec2f(1.25));
  let fiducial =
    step(min(abs(at.x), abs(at.y)), 0.004) * step(
      max(abs(at.x), abs(at.y)),
      0.05,
    );
  let depth = fbm(s.uv * 0.7 + vec2f(0.0, s.time * 0.01), salt + 30u, 4);
  let liquid = vec3f(0.004, 0.03, 0.04) * (0.4 + 1.2 * depth);
  let stray = step(0.9965, valueNoise(s.uv * 90.0, salt + 40u));
  let glow =
    vec3f(0.75, 0.95, 1.0) * (1.5 * trail + 0.8 * stray) + vec3f(
      0.01,
      0.05,
      0.06,
    ) * depth;
  let m =
    Material(
      mix(liquid, vec3f(0.5), fiducial),
      glow * (1.0 - fiducial),
      0.75,
      vec3f(0.0),
    );
  return embossed(s, m, 0.3 * depth + trail, 0.003);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return tank(s, 521u);
    }
    case FLOOR, OWNED: {
      return tank(s, 522u);
    }
    case CEILING: {
      let m = tank(s, 523u);
      return
        Material(
          m.albedo,
          m.emission + lampGlow(s, lamps()),
          m.gloss,
          m.relief,
        );
    }
    case TRIM: {
      let bolt = tiling(s.uv, 0.12, 0.05, 524u);
      return embossed(s, polished(vec3f(0.08, 0.09, 0.1), 0.6), bolt.x, 0.004);
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,oy,oN,oR),nI={name:"Bubble chamber",air:lL(lR(1288)),pillar:.018,dark:.25,sound:{footing:"metal",hum:25,air:.15,echo:3.5},decor:[{thing:"tank",perRoom:.3},{thing:"pipe",perRoom:.6},{thing:"ladder",perRoom:.15},{thing:"cable-reel",perRoom:.2}],shader:{...nN,needs:[...nN.needs,oT("bubble-chamber",{lamp:[.75,.95,1.1],ambient:[.001,.004,.005],grid:2,panel:[.26,.26],stutter:.5,visibility:50,exposure:1.2,glow:.4,fringe:.008,vignette:.6,noise:.035})]}},nF=(0,ey.K)("cube/entities/theme/laboratory/circuit-board/config/circuit-board",`
/// Copper on the board: x is 1 on a trace or a via's ring, y on the ring
/// alone, z in the via's drilled hole. Traces run in buses, a block of board
/// to each, and change lanes on the diagonal.
fn copper(uv: vec2f, salt: u32) -> vec3f {
  let word = cellHash(vec2i(floor(uv / 1.25)), salt);
  let q = select(uv, uv.yx, (word & 1u) == 1u);
  let pitch = 0.07;
  let run = q.x / 0.62;
  let jog = floor(run) + clamp((fract(run) - 0.5) * 0.62 / pitch, 0.0, 1.0);
  let lane = q.y / pitch + jog;
  let laid = step(0.4, unitOf(hashOf(bitcast<u32>(i32(floor(lane))), word)));
  let trace = laid * (1.0 - smoothstep(0.17, 0.24, abs(fract(lane) - 0.5)));
  let via = worley(uv / 0.31, salt + 1u);
  let drilled = step(0.55, via.y);
  let ring = drilled * (1.0 - smoothstep(0.13, 0.16, via.x));
  let hole = drilled * (1.0 - smoothstep(0.05, 0.07, via.x));
  return vec3f(max(trace, ring), ring, hole);
}

const GOLD = vec3f(0.7, 0.5, 0.14);

/// The green mask, paler where \`copper\` runs under it.
fn solderMask(copper: f32) -> vec3f {
  return mix(vec3f(0.012, 0.085, 0.04), vec3f(0.03, 0.2, 0.09), copper);
}

fn streets(s: Surf) -> Material {
  let metal = copper(s.uv, 441u);
  // Silkscreen: the outline of a part never fitted, one to a cell.
  let cell = s.uv / 0.625;
  let word = cellHash(vec2i(floor(cell)), 442u);
  let size = vec2f(0.12 + 0.2 * unitOf(word), 0.1 + 0.16 * unitOf(mix32(word)));
  let box = abs(fract(cell) - 0.5) - size;
  let fitted = step(0.6, unitOf(mix32(word ^ 0x44u)));
  let outline = fitted * (1.0 - smoothstep(0.0, 0.012, abs(max(box.x, box.y))));
  let pad =
    fitted
      * step(box.y, -0.02)
      * step(abs(box.x + 0.03), 0.02)
      * step(0.3, fract(cell.y * 12.0));
  let weave = valueNoise(s.uv * 220.0, 443u);
  let mask = solderMask(metal.x) * (0.9 + 0.15 * weave);
  var albedo = mix(mask, GOLD, metal.y);
  albedo =
    mix(albedo, vec3f(0.62, 0.64, 0.6), max(outline * (1.0 - metal.y), pad));
  albedo = mix(albedo, vec3f(0.003), metal.z);
  let m =
    polished(
      albedo,
      mix(0.72, 0.85, max(metal.y, pad))
        * (1.0 - metal.z)
        * (1.0 - 0.6 * outline),
    );
  return embossed(s, m, metal.x + 2.0 * pad - 3.0 * metal.z, 0.003);
}

fn towers(s: Surf) -> Material {
  let h = s.p.y;
  let metal = copper(vec2f(s.uv.x, h), 444u);
  let mask = solderMask(metal.x);
  // Gold fingers for a skirting.
  let finger =
    (1.0 - smoothstep(0.3, 0.304, h))
      * step(0.03, h)
      * step(0.25, fract(s.uv.x / 0.09));
  // A chip to each bay, its legs along its foot and its head.
  let across = fract(s.uv.x / 1.25) * 1.25;
  let word = hashOf(bitcast<u32>(i32(floor(s.uv.x / 1.25))), s.seed ^ 0x44u);
  let half = 0.3 + 0.25 * unitOf(word);
  let top = 1.5 + 0.55 * unitOf(mix32(word));
  let box = vec2f(abs(across - 0.625) - half, max(h - top, 0.5 - h));
  let fitted = uncut(s, 1.25);
  let body = fitted * (1.0 - smoothstep(0.0, 0.006, max(box.x, box.y)));
  let leg =
    fitted
      * (1.0 - smoothstep(0.0, 0.004, box.x))
      * step(0.4, fract(across / 0.05))
      * (1.0 - smoothstep(0.0, 0.004, max(h - top - 0.06, 0.44 - h)))
      * (1.0 - body);
  // Windows: a few lit, and the lit ones change with the minute.
  let pane = vec2f(across, h) / vec2f(0.075, 0.11);
  let lit =
    hashOf(
      cellHash(vec2i(floor(pane)), word),
      u32(s.time / 60.0) / 2u + s.hour,
    );
  let glass =
    body
      * step(box.x, -0.05)
      * step(box.y, -0.08)
      * step(0.25, fract(pane.x))
      * step(0.3, fract(pane.y));
  let on = glass * step(0.86, unitOf(lit));
  let mould = valueNoise(s.uv * 150.0, 445u);
  let notch =
    body * (1.0 - smoothstep(
      0.03,
      0.035,
      length(vec2f(across - 0.625 + half - 0.08, h - top + 0.08)),
    ));
  var albedo = mix(mask, GOLD, max(metal.y * (1.0 - body), finger));
  albedo = mix(albedo, vec3f(0.022, 0.022, 0.025) * (0.8 + 0.4 * mould), body);
  albedo = mix(albedo, vec3f(0.5, 0.52, 0.5), max(leg, 0.3 * notch));
  albedo = mix(albedo, vec3f(0.004), glass);
  let warm =
    mix(
      vec3f(1.0, 0.62, 0.2),
      vec3f(0.6, 0.85, 1.0),
      step(0.8, unitOf(mix32(lit))),
    );
  let gloss = mix(0.7, 0.3, body) + 0.6 * glass + 0.5 * max(leg, finger);
  let wall =
    Material(albedo, warm * 1.6 * on, clamp(gloss, 0.0, 0.95), vec3f(0.0));
  return
    embossed(
      s,
      wall,
      metal.x * (1.0 - body) + 6.0 * body + 3.0 * leg - glass + 2.0 * finger,
      0.004,
    );
}

fn underside(s: Surf) -> Material {
  let joint = worley(s.uv / 0.1, 446u);
  let soldered = step(0.7, joint.y) * (1.0 - smoothstep(0.16, 0.22, joint.x));
  let metal = copper(s.uv, 447u);
  let mask = mix(vec3f(0.008, 0.05, 0.03), vec3f(0.02, 0.12, 0.06), metal.x);
  let m =
    Material(
      mix(mask, vec3f(0.55, 0.57, 0.56), soldered),
      lampGlow(s, lamps()),
      mix(0.5, 0.9, soldered),
      vec3f(0.0),
    );
  return
    embossed(s, m, soldered * (1.0 - joint.x * 3.0) + 0.3 * metal.x, 0.012);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return towers(s);
    }
    case FLOOR, OWNED: {
      return streets(s);
    }
    case CEILING: {
      return underside(s);
    }
    case TRIM: {
      // A capacitor: a blue sleeve with its stripe, crimped near the foot.
      let stripe = band(fract(s.uv.x / 0.3) * 0.3, 0.15, 0.05);
      let sleeve = mix(vec3f(0.02, 0.04, 0.2), vec3f(0.5, 0.52, 0.55), stripe);
      return embossed(s, polished(sleeve, 0.6), band(s.p.y, 0.25, 0.03), -0.01);
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,oy,oN,oR),nD={name:"Circuit board",air:lL(lR(133894)),pillar:.03,dark:.12,sound:{footing:"hollow",hum:180,air:.3,echo:1.1},decor:[{thing:"server-rack",perRoom:.8},{thing:"cable-reel",perRoom:.3},{thing:"monolith",perRoom:.2},{thing:"socket",perRoom:1},{thing:"vent",perRoom:.4}],shader:{...nF,needs:[...nF.needs,oT("circuit-board",{lamp:[1.3,1.5,1.2],ambient:[.003,.008,.005],grid:3,panel:[.22,.12],stutter:.1,visibility:48,exposure:1.15,glow:.3,fringe:.006,vignette:.42,noise:.016})]}},n_=(0,ey.K)("cube/entities/theme/laboratory/clean-room/config/clean-room",`
fn accessFloor(s: Surf) -> Material {
  let tile = tiling(s.uv, 0.625, 0.006, 361u);
  let at = fract(s.uv / 0.625);
  let inset = step(0.1, min(min(at.x, 1.0 - at.x), min(at.y, 1.0 - at.y)));
  // One panel in three is drilled for the air going down.
  let vented = step(0.66, tile.y) * inset;
  let near = 1.0 / (1.0 + s.far * s.far / 40.0);
  let hole = 1.0 - smoothstep(0.22, 0.3, length(fract(s.uv / 0.04) - 0.5));
  let drilled = vented * mix(0.3, hole, near);
  let speck = valueNoise(s.uv * 160.0, 362u);
  let vinyl =
    vec3f(0.5, 0.53, 0.55) * (0.93 + 0.1 * speck) * (0.95 + 0.08 * tile.y);
  let albedo =
    mix(vec3f(0.08, 0.09, 0.1), vinyl, tile.x) * (1.0 - 0.9 * drilled);
  let scuff = fbm(s.uv * 1.1, 363u, 3);
  let panel = polished(albedo, (0.8 - 0.35 * scuff) * (1.0 - drilled));
  return embossed(s, panel, tile.x - hole * vented, 0.002);
}

/// The yellow room seen through a wall's window: its lamps, and the dark
/// shapes of what stands under them.
fn yellowRoom(s: Surf, along: f32) -> vec3f {
  let lampRow = band(s.p.y, 1.68, 0.03) * step(0.3, fract(along * 2.5));
  let kit =
    step(
      s.p.y,
      1.1 + 0.45 * unitOf(
        hashOf(bitcast<u32>(i32(floor(along * 9.0))), s.seed ^ 0x24u),
      ),
    );
  let glow = 0.5 + 0.5 * fbm(vec2f(along * 2.0, s.p.y * 2.0), 364u, 3);
  return
    vec3f(1.0, 0.62, 0.04) * (0.5 * glow * (1.0 - 0.85 * kit) + 5.0 * lampRow);
}

fn cleanWall(s: Surf) -> Material {
  let h = s.p.y;
  let bay = floor(s.uv.x / 1.25);
  let across = fract(s.uv.x / 1.25) * 1.25;
  let toSeam = min(across, 1.25 - across);
  let joint = 1.0 - smoothstep(0.004, 0.009, toSeam);
  let peel = fbm(s.uv * 60.0, 365u, 2);
  let white = vec3f(0.6, 0.63, 0.64) * (0.95 + 0.06 * peel);
  // Louvres to knee height take the air back.
  let grille =
    step(0.08, h) * (1.0 - smoothstep(0.52, 0.524, h)) * step(0.1, toSeam);
  let slat = fract(h / 0.04);
  let gap = grille * (1.0 - smoothstep(0.3, 0.45, slat));
  let glazed =
    step(0.55, unitOf(hashOf(bitcast<u32>(i32(bay)), s.seed ^ 0x36u))) * uncut(
      s,
      1.25,
    );
  let pane = max(abs(across - 0.625) - 0.4, abs(h - 1.4) - 0.34);
  let window = glazed * (1.0 - smoothstep(0.0, 0.006, pane));
  let frame = glazed * (1.0 - smoothstep(0.03, 0.036, pane)) - window;
  let steel = vec3f(0.42, 0.44, 0.46);
  var albedo = mix(white, vec3f(0.07, 0.08, 0.09), max(joint, gap));
  albedo = mix(albedo, steel, max(frame, 1.0 - smoothstep(0.06, 0.064, h)));
  albedo = mix(albedo, vec3f(0.015, 0.012, 0.004), window);
  let gloss = mix(0.35 + 0.3 * frame, 0.95, window);
  let wall =
    Material(albedo, yellowRoom(s, s.uv.x) * window, gloss, vec3f(0.0));
  return
    embossed(
      s,
      wall,
      0.04 * peel + slat * grille - 2.0 * joint - 3.0 * window + 2.0 * frame,
      0.004,
    );
}

fn filterCeiling(s: Surf) -> Material {
  let tile = tiling(s.uv, 0.625, 0.03, 366u);
  let near = 1.0 / (1.0 + s.far * s.far / 30.0);
  let mesh = fract(s.uv / 0.02) - 0.5;
  let pleat = mix(0.5, smoothstep(0.1, 0.4, abs(mesh.x)), near);
  let face =
    vec3f(0.5, 0.52, 0.52) * (0.7 + 0.3 * pleat) * (0.94 + 0.06 * tile.y);
  let bar = vec3f(0.55, 0.57, 0.58);
  let ceiling =
    Material(
      mix(bar, face, tile.x),
      lampGlow(s, lamps()),
      0.4 * (1.0 - tile.x),
      vec3f(0.0),
    );
  return embossed(s, ceiling, pleat * tile.x * near - 2.0 * tile.x, 0.004);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return cleanWall(s);
    }
    case FLOOR, OWNED: {
      return accessFloor(s);
    }
    case CEILING: {
      return filterCeiling(s);
    }
    case TRIM: {
      let brushed = valueNoise(vec2f(s.uv.x * 8.0, s.uv.y * 260.0), 367u);
      return polished(vec3f(0.5, 0.52, 0.54) * (0.85 + 0.2 * brushed), 0.6);
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,oy,oN,oR),nG={name:"Clean room",air:lL(lR(0xd3e0e4)),pillar:.02,dark:0,sound:{footing:"hollow",hum:120,air:.7,echo:.5},decor:[{thing:"lab-bench",perRoom:.6},{thing:"locker",perRoom:.5},{thing:"vent",perRoom:1},{thing:"bin",perRoom:.3},{thing:"mirror",perRoom:.15}],shader:{...n_,needs:[...n_.needs,oT("clean-room",{lamp:[1.25,1.36,1.42],ambient:[.03,.034,.036],grid:3,panel:[.12,1.35],stutter:0,visibility:34,exposure:1,glow:.2,fringe:.003,vignette:.22,noise:.008})]}},nC=(0,ey.K)("cube/entities/theme/laboratory/cold-room/config/cold-room",`
/// Hoar frost, 0 to 1: needles thick where \`much\` is high.
fn frost(uv: vec2f, much: f32, salt: u32) -> f32 {
  let needles = worley(uv * 26.0, salt);
  let fern = fbm(uv * 7.0, salt + 1u, 4);
  return smoothstep(0.75, 0.35, needles.x + 1.1 * (1.0 - much) - 0.5 * fern);
}

fn treadPlate(s: Surf) -> Material {
  // Raised bars in a herringbone, one every eight centimetres.
  let cell = s.uv / 0.08;
  let at = fract(cell) - 0.5;
  let turned = f32((i32(floor(cell.x)) + i32(floor(cell.y))) & 1);
  let bar =
    mix(
      vec2f(at.x + at.y, at.x - at.y),
      vec2f(at.x - at.y, at.x + at.y),
      turned,
    );
  let raised =
    (1.0 - smoothstep(0.08, 0.14, abs(bar.x))) * (1.0 - smoothstep(
      0.4,
      0.5,
      abs(bar.y),
    ));
  let near = 1.0 / (1.0 + s.far * s.far / 50.0);
  let ice = smoothstep(0.42, 0.6, fbm(s.uv * 0.8, s.seed ^ 0x81u, 4));
  let rime = frost(s.uv, 0.25 + 0.6 * ice, 381u);
  let steel =
    vec3f(0.3, 0.33, 0.36) * (0.8 + 0.3 * valueNoise(s.uv * 120.0, 382u));
  let albedo =
    mix(
      mix(steel, vec3f(0.36, 0.46, 0.52), 0.6 * ice),
      vec3f(0.7, 0.76, 0.8),
      rime,
    );
  let plate = polished(albedo, mix(0.6, 0.92, ice) * (1.0 - 0.9 * rime));
  return
    embossed(s, plate, raised * near * (1.0 - 0.7 * ice) + 0.4 * rime, 0.004);
}

fn coldPanel(s: Surf) -> Material {
  let h = s.p.y;
  let across = fract(s.uv.x / 1.0);
  let rib = abs(fract(s.uv.x / 0.125) - 0.5);
  let ribbed = smoothstep(0.3, 0.42, rib);
  let joint = 1.0 - smoothstep(0.006, 0.012, min(across, 1.0 - across));
  let creep =
    1.0
      - h / ROOM.y
      + 0.5 * fbm(vec2f(s.uv.x * 0.7, 0.0), s.seed ^ 0x82u, 3)
      - 0.35;
  let rime = frost(s.uv, clamp(creep + 0.5 * joint, 0.0, 1.0), 383u);
  let icicle =
    smoothstep(
      0.5,
      0.9,
      fbm(vec2f(s.uv.x * 14.0, s.uv.y * 0.6), s.seed ^ 0x83u, 3),
    ) * smoothstep(1.2, ROOM.y, h);
  let enamel =
    vec3f(0.5, 0.55, 0.58) * (0.9 + 0.1 * ribbed) * (1.0 - 0.8 * joint);
  let albedo = mix(enamel, vec3f(0.72, 0.79, 0.84), max(rime, 0.7 * icicle));
  let sparkle = step(0.985, valueNoise(s.uv * 300.0, 384u)) * rime;
  let wall =
    Material(
      albedo,
      vec3f(0.0),
      mix(0.5, 0.1, rime) + 0.9 * sparkle + 0.4 * icicle,
      vec3f(0.0),
    );
  return
    embossed(s, wall, 0.6 * ribbed + 0.5 * rime + icicle - 2.0 * joint, 0.006);
}

fn rimedCeiling(s: Surf) -> Material {
  let tile = tiling(s.uv, 1.25, 0.012, 385u);
  let rime = frost(s.uv, 0.3 + 0.5 * fbm(s.uv * 0.6, s.seed ^ 0x84u, 3), 386u);
  let albedo =
    mix(vec3f(0.44, 0.49, 0.52) * tile.x, vec3f(0.7, 0.77, 0.82), rime);
  return
    embossed(
      s,
      glowing(albedo, lampGlow(s, lamps())),
      0.5 * rime + tile.x,
      0.004,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return coldPanel(s);
    }
    case FLOOR, OWNED: {
      return treadPlate(s);
    }
    case CEILING: {
      return rimedCeiling(s);
    }
    case TRIM: {
      let rime = frost(s.uv, 0.9 - s.p.y / ROOM.y, 387u);
      return
        polished(
          mix(vec3f(0.36, 0.39, 0.42), vec3f(0.72, 0.79, 0.84), rime),
          0.6 * (1.0 - rime),
        );
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,oy,oN,oR),nW={name:"Cold room",air:lL(lR(0x9ab6c6)),pillar:.02,dark:.15,sound:{footing:"metal",hum:50,air:.8,echo:.9},decor:[{thing:"crate",perRoom:1},{thing:"barrel",perRoom:.5},{thing:"tank",perRoom:.4},{thing:"locker",perRoom:.3},{thing:"pipe",perRoom:.8}],shader:{...nC,needs:[...nC.needs,oT("cold-room",{lamp:[1.5,2,2.4],ambient:[.012,.02,.028],grid:2,panel:[.9,.14],stutter:.1,visibility:21,exposure:1,glow:.3,fringe:.004,vignette:.3,noise:.014})]}},nP=(0,ey.K)("cube/entities/theme/laboratory/small-world/lib/small-world",`
/// The word of the honeycomb cell whose middle is \`middle\`.
fn combHash(middle: vec2f, salt: u32) -> u32 {
  return cellHash(vec2i(round(middle * vec2f(2.0, 1.1547005))), salt);
}

/// A ball of radius \`radius\` seen from above, \`off\` from its middle: its
/// height there, 1 at the top and 0 from its rim outward.
fn dome(off: vec2f, radius: f32) -> f32 {
  return sqrt(max(1.0 - dot(off, off) / (radius * radius), 0.0));
}

/// Cells of a unit lattice grown until they meet: x is how far the point is
/// inside its cell, 0 on the line where two meet, y and z are the cell's own
/// two random numbers in [0, 1), and w is the distance to the cell's own point.
fn shards(p: vec2f, salt: u32) -> vec4f {
  let cell = vec2i(floor(p));
  var first = 8.0;
  var second = 8.0;
  var nearest = 0u;
  for (var dy = -1; dy <= 1; dy++) {
    for (var dx = -1; dx <= 1; dx++) {
      let other = cell + vec2i(dx, dy);
      let word = cellHash(other, salt);
      let point = vec2f(other) + vec2f(unitOf(word), unitOf(mix32(word)));
      let distance = length(point - p);
      if (distance < first) {
        second = first;
        first = distance;
        nearest = word;
      } else if (distance < second) {
        second = distance;
      }
    }
  }
  return
    vec4f(
      second - first,
      unitOf(mix32(nearest ^ 0xa5a5a5a5u)),
      unitOf(mix32(nearest ^ 0x3c3c3c3cu)),
      first,
    );
}
`,sI.f),nH=(0,ey.K)("cube/entities/theme/laboratory/crystal/config/crystal",`
const INNER_LIGHT = vec3f(0.25, 0.5, 0.9);

/// A wall's own sideways direction, so a facet can be tilted in its plane.
fn alongOf(s: Surf) -> vec3f {
  return vec3f(-s.normal.z, 0.0, s.normal.x);
}

fn facets(s: Surf) -> Material {
  // Tall shards: the lattice is stretched upward.
  let shard = shards(s.uv * vec2f(2.6, 1.1), 431u);
  let seam = 1.0 - smoothstep(0.0, 0.05, shard.x);
  let tilt =
    alongOf(s) * (shard.y - 0.5) * 1.3 + vec3f(0.0, 1.0, 0.0)
      * (shard.z - 0.5)
      * 0.9;
  let veil = fbm(s.uv * 3.0 + shard.y * 30.0, 432u, 4);
  let flaw =
    1.0 - smoothstep(
      0.0,
      0.03,
      abs(fbm(s.uv * 2.0 + shard.z * 9.0, 433u, 3) - 0.5),
    );
  let body =
    mix(
      vec3f(0.12, 0.2, 0.3),
      vec3f(0.5, 0.62, 0.7),
      veil,
    ) * (0.6 + 0.6 * shard.z);
  let albedo =
    mix(
      body,
      vec3f(0.75, 0.85, 0.95),
      max(0.8 * seam, 0.5 * flaw * step(0.5, shard.y)),
    );
  // Light caught inside a shard and let out again along its seams.
  let inner = INNER_LIGHT * 0.12 * (seam + 0.6 * veil * veil);
  return Material(albedo, inner, 0.92 - 0.5 * seam, tilt);
}

fn salt(s: Surf) -> Material {
  // Hopper crystals: squares grown in steps toward their middles.
  let cell = s.uv / 0.9;
  let at = abs(fract(cell) - 0.5) * 2.0;
  let ring = max(at.x, at.y);
  let own = unitOf(cellHash(vec2i(floor(cell)), 434u));
  let steps = 3.0 + floor(own * 4.0);
  let terrace = floor(ring * steps) / steps;
  let riser = 1.0 - smoothstep(0.0, 0.05, fract(ring * steps));
  let cloud = fbm(s.uv * 2.5, 435u, 4);
  let halite =
    mix(vec3f(0.16, 0.2, 0.27), vec3f(0.3, 0.22, 0.24), own)
      * (0.55 + 0.5 * cloud)
      * (0.6 + 0.4 * terrace);
  let albedo = mix(halite, vec3f(0.55, 0.6, 0.66), 0.7 * riser);
  let slab = Material(albedo, INNER_LIGHT * 0.05 * riser, 0.88, vec3f(0.0));
  return embossed(s, slab, terrace - 0.2 * riser, 0.06);
}

fn geode(s: Surf) -> Material {
  let tooth = shards(s.uv * 4.5, 436u);
  let seam = 1.0 - smoothstep(0.0, 0.06, tooth.x);
  let amethyst =
    mix(
      vec3f(0.1, 0.03, 0.2),
      vec3f(0.45, 0.2, 0.62),
      tooth.y,
    ) * (1.3 - tooth.w);
  let glint = pow(tooth.z, 6.0);
  let m =
    Material(
      mix(amethyst, vec3f(0.6, 0.5, 0.75), seam),
      lampGlow(s, lamps()) + vec3f(0.3, 0.1, 0.6) * 0.25 * glint,
      0.85,
      vec3f(0.0),
    );
  return embossed(s, m, 1.0 - tooth.w, 0.1);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return facets(s);
    }
    case FLOOR, OWNED: {
      return salt(s);
    }
    case CEILING: {
      return geode(s);
    }
    case TRIM: {
      let veil = fbm(s.uv * vec2f(8.0, 1.5), 437u, 4);
      return
        Material(
          mix(vec3f(0.3, 0.4, 0.5), vec3f(0.7, 0.8, 0.9), veil),
          INNER_LIGHT * 0.2 * veil,
          0.95,
          vec3f(0.0),
        );
    }
    default: {
      return stuff(s);
    }
  }
}
`,sI.f,nP,ox,oN,oR),nq={name:"Crystal",air:lL(lR(328720)),pillar:.026,dark:.1,sound:{footing:"tile",hum:0,air:.05,echo:3.2},decor:[{thing:"monolith",perRoom:.5},{thing:"mirror",perRoom:.5},{thing:"crate",perRoom:.15},{thing:"staircase",perRoom:.1}],shader:{...nH,needs:[...nH.needs,oT("crystal",{lamp:[1,1.06,1.35],ambient:[.008,.01,.02],grid:3,panel:[.16,.16],stutter:0,visibility:45,exposure:1.1,glow:.35,fringe:.012,vignette:.45,noise:.012})]}},nU=(0,ey.K)("cube/entities/theme/laboratory/darkroom/config/darkroom",`
fn wetConcrete(s: Surf) -> Material {
  let grit = fbm(s.uv * 12.0, 391u, 4);
  let dip = fbm(s.uv * 0.7, s.seed ^ 0x91u, 4);
  let pool = smoothstep(0.44, 0.52, dip);
  let duck = tiling(s.uv, 0.5, 0.03, 392u).x;
  let albedo = vec3f(0.1, 0.1, 0.1) * (0.7 + 0.6 * grit) * (1.0 - 0.6 * pool);
  let slab = polished(albedo, mix(0.45, 0.98, pool));
  return embossed(s, slab, (1.0 - pool) * (grit + 0.6 * duck), 0.003);
}

/// A print on the line: paper with a picture half arrived — a horizon, and
/// something standing on it.
fn print(at: vec2f, word: u32) -> f32 {
  let horizon = 0.35 + 0.3 * unitOf(word);
  let figure =
    (1.0 - smoothstep(0.03, 0.05, abs(at.x - 0.3 - 0.4 * unitOf(mix32(word)))))
      * step(horizon, at.y)
      * step(at.y, horizon + 0.3);
  let ground = step(at.y, horizon) * (0.3 + 0.3 * fbm(at * 9.0, word, 3));
  let sky = step(horizon, at.y) * (0.75 + 0.2 * fbm(at * 4.0, word + 7u, 3));
  let developed = fbm(at * 2.0, word + 3u, 2);
  return
    mix(
      0.85,
      (ground + sky) * (1.0 - 0.8 * figure),
      smoothstep(0.2, 0.7, developed),
    );
}

fn blackout(s: Surf) -> Material {
  let h = s.p.y;
  // Heavy cloth in folds, deeper toward the hem.
  let sway = 0.5 * valueNoise(vec2f(s.uv.x * 1.3, h * 0.6), s.seed ^ 0x92u);
  let fold = sin((s.uv.x + 0.07 * sway * (1.2 - h / ROOM.y)) * 26.0);
  let nap = valueNoise(s.uv * vec2f(500.0, 160.0), 393u);
  let velvet =
    vec3f(0.035, 0.03, 0.03) * (0.6 + 0.5 * nap) * (0.75 + 0.25 * fold);
  let rail = band(h, ROOM.y - 0.08, 0.03);
  // Prints hang from a line at eye height, one every forty centimetres.
  let slot = floor(s.uv.x / 0.4);
  let word = hashOf(bitcast<u32>(i32(slot)), s.seed ^ 0x93u);
  let hung = step(0.45, unitOf(word)) * uncut(s, 0.4);
  let at = vec2f((fract(s.uv.x / 0.4) - 0.15) / 0.7, (h - 1.22) / 0.36);
  let inside =
    hung
      * step(0.0, at.x)
      * step(at.x, 1.0)
      * step(0.0, at.y)
      * step(at.y, 1.0);
  let sag = 1.62 - 0.02 * sin(fract(s.uv.x / 0.4) * 3.14159);
  let line = band(h, sag, 0.004);
  let peg = hung * band(fract(s.uv.x / 0.4), 0.5, 0.05) * band(h, 1.59, 0.05);
  var albedo = mix(velvet, vec3f(0.3, 0.3, 0.3), rail);
  albedo = mix(albedo, vec3f(0.5, 0.48, 0.42) * print(at, word), inside);
  albedo = mix(albedo, vec3f(0.4, 0.3, 0.15), max(line, peg));
  let wall = polished(albedo, 0.5 * rail + 0.35 * inside);
  return
    embossed(
      s,
      wall,
      (fold + 0.1 * nap) * (1.0 - inside) + 3.0 * peg,
      0.02 * (1.0 - inside) + 0.002,
    );
}

fn blackCeiling(s: Surf) -> Material {
  let tile = tiling(s.uv, 0.625, 0.01, 394u);
  let board =
    vec3f(0.035, 0.032, 0.03)
      * (0.7 + 0.5 * fbm(s.uv * 30.0, 395u, 3))
      * tile.x;
  // A safelight is a small glass box: bright at its bulb, dull at its rim.
  let off = repeated(s.p.xz, ROOM.xz / 2.0);
  let bulb = exp(-dot(off, off) * 90.0);
  return
    embossed(
      s,
      glowing(board, lampGlow(s, lamps()) * (0.35 + 2.0 * bulb)),
      tile.x,
      0.004,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return blackout(s);
    }
    case FLOOR, OWNED: {
      return wetConcrete(s);
    }
    case CEILING: {
      return blackCeiling(s);
    }
    case TRIM: {
      return polished(vec3f(0.03, 0.03, 0.03), 0.5);
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,oy,oN,oR),nB={name:"Darkroom",air:lL(lR(655360)),pillar:.018,dark:.2,sound:{footing:"wet",hum:0,air:.1,echo:.4},decor:[{thing:"lab-bench",perRoom:.8},{thing:"tank",perRoom:.5},{thing:"curtain",perRoom:.6},{thing:"wall-clock",perRoom:.3},{thing:"bin",perRoom:.3},{thing:"drain",perRoom:.4}],shader:{...nU,needs:[...nU.needs,oT("darkroom",{lamp:[2.6,.1,.03],ambient:[.004,5e-4,3e-4],grid:2,panel:[.3,.22],stutter:0,visibility:30,exposure:1.5,glow:.4,fringe:.007,vignette:.5,noise:.03})]}},n$=(0,ey.K)("cube/entities/theme/laboratory/figure/config/figure",`
/// Organelles as a diagram has them: beans with a zigzag inside, a nucleus
/// with its nucleolus, stacks of flattened sacs, dots.
fn organelles(s: Surf) -> Material {
  let site = shards(s.uv * 0.55, 491u);
  let cytoplasm = vec3f(0.62, 0.72, 0.5);
  var albedo = cytoplasm;
  let kind = site.y;
  let turn = site.z * 6.2832;
  let lay = vec2f(cos(turn), sin(turn));
  let along = dot(s.uv, lay);
  let squash =
    site.w * (1.0 + 0.8 * abs(sin(atan2(lay.y, lay.x) * 2.0 + site.z)));
  if (kind < 0.4) {
    // A mitochondrion: orange, its inner folds drawn as a zigzag.
    let bean = 1.0 - smoothstep(0.26, 0.262, squash);
    let fold =
      step(abs(fract(along * 6.0) - 0.5), 0.12) * (1.0 - smoothstep(
        0.17,
        0.172,
        squash,
      ));
    albedo =
      mix(
        albedo,
        mix(vec3f(0.78, 0.42, 0.14), vec3f(0.45, 0.16, 0.06), fold),
        bean,
      );
  } else if (kind < 0.6) {
    // A nucleus: violet, with one dark spot.
    let ball = 1.0 - smoothstep(0.36, 0.362, site.w);
    let spot = 1.0 - smoothstep(0.1, 0.102, site.w);
    albedo =
      mix(
        albedo,
        mix(vec3f(0.5, 0.4, 0.72), vec3f(0.22, 0.14, 0.4), spot),
        ball,
      );
  } else if (kind < 0.82) {
    // Stacked sacs: blue bars, shorter toward the edges of the stack.
    let stack =
      (1.0 - smoothstep(0.3, 0.302, site.w)) * step(
        abs(fract(along * 9.0) - 0.5),
        0.2,
      );
    albedo = mix(albedo, vec3f(0.3, 0.48, 0.72), stack);
  }
  let dotted = worley(s.uv * 9.0, 492u);
  let ribosome =
    step(0.75, dotted.y)
      * (1.0 - smoothstep(0.1, 0.11, dotted.x))
      * step(0.4, site.w);
  albedo = mix(albedo, vec3f(0.3, 0.2, 0.15), ribosome);
  return matte(albedo);
}

/// The membrane as two rows of lollipops, heads out and tails in, and above
/// it the callouts: a rule, and a box with lines for words.
fn bilayer(s: Surf) -> Material {
  let h = s.p.y;
  let across = fract(s.uv.x / 0.14) - 0.5;
  let mid = 0.85;
  let side = sign(h - mid);
  let off = abs(h - mid);
  let head =
    1.0 - smoothstep(0.052, 0.054, length(vec2f(across * 0.14, off - 0.42)));
  let tail =
    step(abs(abs(across) - 0.14), 0.035) * step(0.04, off) * step(off, 0.37);
  let ground =
    mix(vec3f(0.74, 0.8, 0.86), vec3f(0.62, 0.72, 0.5), step(side, 0.0));
  var albedo = mix(ground, vec3f(0.9, 0.84, 0.6), step(off, 0.47));
  albedo = mix(albedo, vec3f(0.35, 0.3, 0.25), tail);
  albedo =
    mix(
      albedo,
      mix(vec3f(0.82, 0.3, 0.26), vec3f(0.3, 0.42, 0.75), step(side, 0.0)),
      head,
    );
  // One callout a bay: a leader from the membrane up to a box of blank lines.
  let bay = fract(s.uv.x / 1.25) * 1.25;
  let word = hashOf(bitcast<u32>(i32(floor(s.uv.x / 1.25))), s.seed ^ 0x49u);
  let called = step(0.35, unitOf(word)) * uncut(s, 1.25);
  let leader =
    called
      * step(abs(bay - 0.3), 0.004)
      * step(1.32, h)
      * step(h, 1.7)
      * step(0.5, fract(h * 25.0));
  let box = vec2f(abs(bay - 0.62) - 0.34, abs(h - 1.85) - 0.14);
  let card = called * (1.0 - smoothstep(0.0, 0.003, max(box.x, box.y)));
  let written =
    card
      * step(box.x, -0.04)
      * step(abs(fract((h - 1.71) / 0.07) - 0.5), 0.12)
      * step(fract(bay * 3.1 + unitOf(mix32(word))), 0.8 - 0.3 * step(1.85, h));
  albedo = mix(albedo, vec3f(0.88, 0.86, 0.8), card);
  albedo = mix(albedo, vec3f(0.2, 0.18, 0.2), max(leader, written));
  return matte(albedo);
}

fn pageCeiling(s: Surf) -> Material {
  // Registration crosses, as on a printer's sheet.
  let at = repeated(s.uv, vec2f(1.25));
  let mark =
    step(min(abs(at.x), abs(at.y)), 0.006) * step(
      max(abs(at.x), abs(at.y)),
      0.09,
    );
  return
    glowing(mix(vec3f(0.8, 0.78, 0.7), vec3f(0.2), mark), lampGlow(s, lamps()));
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return bilayer(s);
    }
    case FLOOR, OWNED: {
      return organelles(s);
    }
    case CEILING: {
      return pageCeiling(s);
    }
    case TRIM: {
      return matte(vec3f(0.5, 0.4, 0.72));
    }
    default: {
      let m = stuff(s);
      return Material(m.albedo, m.emission, 0.0, vec3f(0.0));
    }
  }
}

fn lamps() -> Lamps {
  return
    Lamps(
      vec3f(0.8, 0.8, 0.76),
      vec3f(0.3, 0.3, 0.29),
      2,
      vec2f(0.5, 0.5),
      0.0,
    );
}

fn themeLight(s: Surf, m: Material) -> vec3f {
  return haze(roomLight(s, m, lamps()), s, AIR, 90.0);
}

/// The ink where the picture at \`uv\` has an edge: where what is seen
/// steps away in depth, or changes colour.
fn inkAt(l: Lens, uv: vec2f) -> f32 {
  let px = 1.2 / l.size;
  let here = sceneAt(uv);
  let east = sceneAt(uv + vec2f(px.x, 0.0));
  let west = sceneAt(uv - vec2f(px.x, 0.0));
  let south = sceneAt(uv + vec2f(0.0, px.y));
  let north = sceneAt(uv - vec2f(0.0, px.y));
  let step_ =
    abs(east.a + west.a - 2.0 * here.a) + abs(south.a + north.a - 2.0 * here.a);
  let hue = length(east.rgb - west.rgb) + length(south.rgb - north.rgb);
  return
    max(
      smoothstep(0.01, 0.04, step_ / max(here.a, 0.3)),
      smoothstep(0.1, 0.3, hue),
    );
}

/// The frame as a printed figure: each colour flattened to a few tints,
/// shade as hatching, an ink line round everything, on paper.
fn themeLens(l: Lens) -> vec3f {
  let seen = tonemap(sceneAt(l.uv).rgb * 1.1);
  let light = luma(seen);
  let tint = seen / max(light, 0.05);
  let tinted = tint * (floor(light * 5.0 + 0.5) / 5.0);
  let hatch =
    step(light, 0.42) * step(0.6, fract((l.pixel.x + l.pixel.y) / 6.0));
  let tooth =
    valueNoise(l.pixel / 2.5, 493u) * 0.05 + fbm(l.uv * 4.0, 494u, 3) * 0.06;
  let paper = vec3f(0.95, 0.92, 0.84) * (0.92 + tooth);
  let printed =
    paper * mix(tinted * 1.15, vec3f(0.35, 0.33, 0.4), 0.45 * hatch);
  let ink = inkAt(l, l.uv);
  return mix(printed, vec3f(0.07, 0.06, 0.1), ink * 0.92) * vignette(l, 0.12);
}
`,sI.f,nP,ox,oN,oR,oM,oO,ok),nj=lL(lR(0xe9e2cf)),nK=(0,ey.K)("cube/entities/theme/laboratory/fluorescence/config/fluorescence",`
const DAPI = vec3f(0.08, 0.25, 1.0);
const ACTIN = vec3f(0.1, 1.0, 0.25);
const MITO = vec3f(1.0, 0.12, 0.08);

/// A thin bright thread wherever \`field\` crosses a half.
fn thread(field: f32, width: f32) -> f32 {
  return 1.0 - smoothstep(0.0, width, abs(field - 0.5));
}

/// Cells spread flat on glass: a lit outline, a speckled nucleus, fibres
/// pulled taut across each cell its own way, engines crowding the nucleus.
fn monolayer(s: Surf) -> Material {
  let cell = shards(s.uv * 0.9, 471u);
  let turn = cell.y * 6.2832;
  let lay = dot(s.uv, vec2f(cos(turn), sin(turn)));
  let near = 1.0 / (1.0 + s.far * s.far / 80.0);
  let fibre =
    pow(
      0.5 + 0.5 * sin(lay * 70.0 + 3.0 * fbm(s.uv * 2.0, 472u, 2)),
      6.0,
    ) * near + 0.15 * (1.0 - near);
  let edge = 1.0 - smoothstep(0.0, 0.05, cell.x);
  let chromatin = fbm(s.uv * 16.0, 473u, 3);
  let nucleus =
    (1.0 - smoothstep(0.13, 0.16, cell.w)) * (0.35 + 1.3
      * chromatin
      * chromatin);
  let around =
    smoothstep(0.14, 0.2, cell.w) * (1.0 - smoothstep(0.3, 0.5, cell.w));
  let worm = thread(fbm(s.uv * 5.0, 474u, 3), 0.02) * around;
  let glow =
    DAPI * 1.6 * nucleus
      + ACTIN * (0.9 * edge + 0.35 * fibre * (1.0 - nucleus))
      + MITO * 1.4 * worm;
  return Material(vec3f(0.004), glow, 0.55, vec3f(0.0));
}

/// Nerve cells: bodies with their nuclei, and green processes wandering
/// between them, beaded red where two touch.
fn neurons(s: Surf) -> Material {
  let body = worley(s.uv * 0.8, 475u);
  let soma =
    1.0 - smoothstep(0.1, 0.2, body.x + 0.05 * fbm(s.uv * 6.0, 476u, 2));
  let nucleus = 1.0 - smoothstep(0.05, 0.08, body.x);
  let wander = fbm(s.uv * 0.9, 477u, 4);
  let process =
    thread(wander, 0.012) + 0.6 * thread(fbm(s.uv * 2.1 + 9.0, 478u, 3), 0.014);
  let bead = step(0.8, valueNoise(s.uv * 40.0, 479u)) * thread(wander, 0.03);
  let pulse = 0.75 + 0.25 * sin(s.time * 0.9 + wander * 30.0);
  let glow =
    ACTIN * (0.8 * process * pulse + 0.35 * soma)
      + DAPI * 1.5 * nucleus
      + MITO * 1.6 * bead;
  return Material(vec3f(0.004), glow, 0.2, vec3f(0.0));
}

/// Overhead, what drifted out of focus: soft blue discs.
fn outOfFocus(s: Surf) -> Material {
  let blur = worley(s.uv * 0.7, 480u);
  let disc = step(0.4, blur.y) * (1.0 - smoothstep(0.1, 0.3, blur.x)) * 0.35;
  let speck = step(0.992, valueNoise(s.uv * 60.0, 481u));
  return
    glowing(
      vec3f(0.004),
      lampGlow(s, lamps()) + DAPI * disc + ACTIN * 0.8 * speck,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return neurons(s);
    }
    case FLOOR, OWNED: {
      return monolayer(s);
    }
    case CEILING: {
      return outOfFocus(s);
    }
    case TRIM: {
      let strand =
        thread(fbm(vec2f(s.uv.x * 14.0, s.uv.y * 1.2), 482u, 3), 0.06);
      return glowing(vec3f(0.004), MITO * 0.9 * strand);
    }
    default: {
      let m = stuff(s);
      return
        Material(
          m.albedo,
          m.emission + ACTIN * 0.12 * luma(m.albedo),
          m.gloss,
          m.relief,
        );
    }
  }
}
`,sI.f,nP,ox,oN,oO,oR),nY={name:"Fluorescence",air:lL(lR(2)),pillar:.02,dark:.3,sound:{footing:"soft",hum:0,air:.05,echo:2.6},decor:[{thing:"balloon",perRoom:.2},{thing:"mannequin",perRoom:.1},{thing:"floor-lamp",perRoom:.2},{thing:"tank",perRoom:.2}],shader:{...nK,needs:[...nK.needs,oT("fluorescence",{lamp:[.22,.1,.9],ambient:[0,0,.002],grid:2,panel:[.2,.2],stutter:0,visibility:45,exposure:1.2,glow:.5,fringe:.004,vignette:.4,noise:.02})]}},nX=(0,ey.K)("cube/entities/theme/laboratory/gel/config/gel",`
const ULTRAVIOLET = vec3f(0.16, 0.03, 0.6);
const STAIN = vec3f(1.0, 0.3, 0.1);

fn transilluminator(s: Surf) -> Material {
  // Tubes forty centimetres apart under frosted glass.
  let tube = 1.0 - abs(fract(s.uv.y / 0.4) - 0.5) * 2.0;
  let frost = fbm(s.uv * 30.0, 481u, 3);
  let scratch =
    1.0 - smoothstep(
      0.0,
      0.006,
      abs(fbm(s.uv * vec2f(1.2, 14.0), 482u, 3) - 0.5),
    );
  let frame = 1.0 - tiling(s.uv, 1.25, 0.03, 483u).x;
  let glow =
    ULTRAVIOLET
      * (0.25 + 1.1 * tube * tube * tube)
      * (0.8 + 0.3 * frost)
      * (1.0 - frame);
  let m =
    Material(
      mix(vec3f(0.02, 0.01, 0.05), vec3f(0.01), frame),
      glow * (1.0 + 2.0 * scratch),
      0.8 - 0.4 * scratch,
      vec3f(0.0),
    );
  return embossed(s, m, frame - scratch, 0.002);
}

fn lanes(s: Surf) -> Material {
  let h = s.p.y;
  let lane = s.uv.x / 0.3;
  let across = fract(lane) - 0.5;
  let word = hashOf(bitcast<u32>(i32(floor(lane))), s.seed ^ 0x48u);
  let inLane = 1.0 - smoothstep(0.3, 0.36, abs(across));
  // Every fifth lane is the ladder: a band at every rung.
  let ladder = (bitcast<u32>(i32(floor(lane))) % 5u) == 0u;
  let run = (h + 0.1 * across * across) / 0.075;
  let rung = hashOf(bitcast<u32>(i32(floor(run))), word);
  let stopped =
    select(step(0.72, unitOf(rung)), f32(u32(floor(run)) % 2u), ladder);
  let thick = 0.12 + 0.3 * unitOf(mix32(rung));
  let within = step(0.3, h) * step(h, 1.95);
  let stripe =
    stopped
      * within
      * inLane
      * (1.0 - smoothstep(thick * 0.5, thick, abs(fract(run) - 0.5)));
  let smear =
    within
      * inLane
      * 0.06
      * unitOf(word)
      * (0.5 + fbm(vec2f(lane * 3.0, h * 2.0), 484u, 2));
  let well = (1.0 - smoothstep(0.3, 0.32, abs(across))) * band(h, 2.06, 0.07);
  let cloud = fbm(s.uv * 2.0, 485u, 3);
  let slab = vec3f(0.03, 0.015, 0.07) * (0.6 + 0.8 * cloud);
  let glow =
    STAIN * (2.2
      * stripe
      * (0.4 + 0.6 * unitOf(mix32(rung ^ 0x9u))) + smear) + ULTRAVIOLET
      * (0.05 + 0.2 * exp(-h * 2.0))
      * (0.6 + 0.6 * cloud);
  let wall =
    Material(
      mix(slab, vec3f(0.004), well),
      glow * (1.0 - well),
      0.7,
      vec3f(0.0),
    );
  return embossed(s, wall, cloud - 4.0 * well, 0.004);
}

fn hood(s: Surf) -> Material {
  let rib = tiling(s.uv, 0.625, 0.02, 486u);
  let black =
    vec3f(0.02, 0.016, 0.03) * (0.6 + 0.5 * fbm(s.uv * 24.0, 487u, 3)) * rib.x;
  return embossed(s, glowing(black, lampGlow(s, lamps())), rib.x, 0.006);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return lanes(s);
    }
    case FLOOR, OWNED: {
      return transilluminator(s);
    }
    case CEILING: {
      return hood(s);
    }
    case TRIM: {
      // The orange shield a reader looks through.
      return Material(vec3f(0.3, 0.1, 0.01), STAIN * 0.12, 0.9, vec3f(0.0));
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,oy,oN,oR),nV={name:"Gel",air:lL(lR(327696)),pillar:.02,dark:.15,sound:{footing:"tile",hum:150,air:.1,echo:.8},decor:[{thing:"lab-bench",perRoom:.4},{thing:"tank",perRoom:.4},{thing:"bin",perRoom:.2},{thing:"socket",perRoom:.5},{thing:"cable-reel",perRoom:.15}],shader:{...nX,needs:[...nX.needs,oT("gel",{lamp:[.35,.12,1.1],ambient:[.004,.001,.012],grid:2,panel:[.08,1.5],stutter:.12,visibility:40,exposure:1.15,glow:.45,fringe:.006,vignette:.45,noise:.02})]}},nZ=(0,ey.K)("cube/entities/theme/laboratory/incubator/config/incubator",`
/// A material that is only a temperature: 0 the coldest thing in the frame,
/// 1 the hottest.
fn warm(heat: f32) -> Material {
  return matte(vec3f(clamp(heat, 0.0, 1.0)));
}

/// 1 inside an ellipse of half-axes \`size\` about \`middle\`, soft-edged as
/// warmth is.
fn blot(at: vec2f, middle: vec2f, size: vec2f) -> f32 {
  return 1.0 - smoothstep(0.6, 1.1, length((at - middle) / size));
}

/// The warmth a walker left on the floor: one walks each row of rooms from
/// west to east, a pace every seventy centimetres, and a print fades in
/// twenty seconds.
fn footprints(s: Surf) -> f32 {
  let speed = 0.9;
  let lap = 16.0;
  let path = 2.5 + 0.9 * sin(s.uv.x * 0.45) + 0.3 * sin(s.uv.x * 1.7);
  let pace = floor(s.uv.x / 0.7);
  let foot = f32(i32(pace) & 1) * 2.0 - 1.0;
  let at = vec2f(fract(s.uv.x / 0.7) * 0.7, s.p.z - path - 0.11 * foot);
  let sole =
    blot(at, vec2f(0.4, 0.0), vec2f(0.1, 0.05)) + blot(
      at,
      vec2f(0.24, 0.0),
      vec2f(0.055, 0.04),
    );
  let walker = fract(s.time * speed / lap) * lap;
  let behind = fract((walker - (pace + 0.5) * 0.7) / lap) * lap;
  return clamp(sole, 0.0, 1.0) * exp(-behind / (speed * 20.0));
}

fn warmFloor(s: Surf) -> Material {
  let slab = 0.2 + 0.1 * fbm(s.uv * 0.6, 501u, 3);
  let joist = 0.04 * (1.0 - smoothstep(0.02, 0.06, abs(spaced(s.uv.y, 0.6))));
  return warm(slab - joist + 0.6 * footprints(s));
}

/// A hand laid flat on the wall and taken away.
fn handprint(at: vec2f) -> f32 {
  var hand = blot(at, vec2f(0.0, 0.0), vec2f(0.05, 0.055));
  for (var finger = 0; finger < 4; finger++) {
    let x = (f32(finger) - 1.5) * 0.026;
    hand +=
      blot(
        at,
        vec2f(x, 0.095 - 0.012 * abs(f32(finger) - 1.6)),
        vec2f(0.011, 0.045),
      );
  }
  hand += blot(at, vec2f(-0.065, 0.02), vec2f(0.014, 0.035));
  return clamp(hand, 0.0, 1.0);
}

fn coiledWall(s: Surf) -> Material {
  let h = s.p.y;
  let plasterHeat =
    0.24 + 0.08 * fbm(s.uv * 1.3, s.seed ^ 0x50u, 3) + 0.05 * h / ROOM.y;
  // Hot water goes in at the top run and comes back cooler along the bottom.
  let run = (h - 0.25) / 0.22;
  let coil =
    step(0.0, run) * step(run, 6.0) * exp(-pow((fract(run) - 0.5) * 9.0, 2.0));
  let spent = 0.45 + 0.4 * clamp(run / 6.0, 0.0, 1.0);
  let stud = 0.05 * exp(-pow((fract(s.uv.x / 0.6) - 0.5) * 22.0, 2.0));
  let bay = floor(s.uv.x / 1.25);
  let word = hashOf(bitcast<u32>(i32(bay)), s.seed ^ 0x51u);
  let age = fract(s.time / 90.0 + unitOf(word));
  let touched =
    step(0.7, unitOf(mix32(word)))
      * uncut(s, 1.25)
      * handprint(
        vec2f(fract(s.uv.x / 1.25) * 1.25 - 0.3 - 0.6 * unitOf(word), h - 1.3),
      )
      * (1.0 - age);
  return warm(plasterHeat + coil * spent * 0.5 - stud + 0.55 * touched);
}

fn warmCeiling(s: Surf) -> Material {
  let duct =
    0.25
      * exp(-pow((fract(s.uv.x / 2.5) - 0.5) * 9.0, 2.0))
      * (0.7 + 0.3 * sin(s.uv.y * 3.0 - s.time * 1.5));
  let m = warm(0.3 + 0.06 * fbm(s.uv * 0.9, 502u, 3) + duct);
  return glowing(m.albedo, lampGlow(s, lamps()));
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return coiledWall(s);
    }
    case FLOOR, OWNED: {
      return warmFloor(s);
    }
    case CEILING: {
      return warmCeiling(s);
    }
    case TRIM: {
      return warm(0.2);
    }
    case METAL, GLASS, PLATE: {
      return warm(0.12 + 0.5 * s.paint.r);
    }
    case SCREEN, SKIN: {
      return warm(0.85);
    }
    default: {
      let m = stuff(s);
      return warm(0.22 + 0.25 * luma(m.albedo) + luma(m.emission));
    }
  }
}

fn lamps() -> Lamps {
  return Lamps(vec3f(0.14), vec3f(0.0), 2, vec2f(1.2, 0.2), 0.0);
}

/// Heat, not light: a thing is as bright as it is warm, a little warmer
/// under a working lamp and a little cooler in a corner, and the air between
/// is as warm as the room.
fn themeLight(s: Surf, m: Material) -> vec3f {
  let reach = lampReach(s, s.normal, 0.0, lamps());
  let heat =
    m.albedo.r + 0.07 * reach.z - 0.06 * (1.0 - cornerShade(s)) + m.emission.r;
  return haze(vec3f(heat), s, vec3f(0.27), 60.0);
}

/// The iron palette of a thermal camera: black through indigo, magenta,
/// orange and yellow to white as \`heat\` goes 0 to 1.
fn iron(heat: f32) -> vec3f {
  let t = clamp(heat, 0.0, 1.0);
  var colour =
    mix(
      vec3f(0.0, 0.0, 0.03),
      vec3f(0.12, 0.0, 0.42),
      smoothstep(0.0, 0.22, t),
    );
  colour = mix(colour, vec3f(0.7, 0.05, 0.45), smoothstep(0.22, 0.45, t));
  colour = mix(colour, vec3f(1.0, 0.5, 0.04), smoothstep(0.45, 0.68, t));
  colour = mix(colour, vec3f(1.0, 0.92, 0.3), smoothstep(0.68, 0.88, t));
  return mix(colour, vec3f(1.0), smoothstep(0.88, 1.0, t));
}

/// The frame as a thermal camera shows it: few pixels, heat as the iron
/// palette, a crosshair, and the palette down the side as the key.
fn themeLens(l: Lens) -> vec3f {
  let cells = vec2f(320.0, 320.0 * l.size.y / l.size.x);
  let coarse = (floor(l.uv * cells) + 0.5) / cells;
  let heat =
    (sceneAt(coarse).r + 0.5 * glowAt(coarse).r - 0.21) * 1.9 + grain(
      l,
    ) * 0.012;
  var colour = iron(heat);
  let aspect = l.size.x / l.size.y;
  let off = (l.uv - 0.5) * vec2f(aspect, 1.0);
  let reticle =
    step(abs(length(off) - 0.03), 0.0015) + step(
      min(abs(off.x), abs(off.y)),
      0.0012,
    )
      * step(0.045, max(abs(off.x), abs(off.y)))
      * step(max(abs(off.x), abs(off.y)), 0.075);
  let key = step(abs(l.uv.x - 0.965), 0.008) * step(abs(l.uv.y - 0.5), 0.3);
  colour = mix(colour, iron(1.0 - (l.uv.y - 0.2) / 0.6), key);
  let rim =
    step(abs(l.uv.x - 0.965), 0.0095) * step(abs(l.uv.y - 0.5), 0.303) - key;
  return
    mix(colour, vec3f(0.9), clamp(reticle + rim, 0.0, 1.0)) * vignette(l, 0.2);
}
`,sI.f,ox,oN,oR,oM,oO,ok),nQ=lL(lR(2623536)),nJ=(0,ey.K)("cube/entities/theme/laboratory/membrane/config/membrane",`
/// Lipid heads \`pitch\` metres apart: x a head's height at the point, y the
/// head's own number. Each bobs to its own beat.
fn heads(s: Surf, pitch: f32, salt: u32) -> vec2f {
  let comb = honeycomb(s.uv / pitch);
  let own = unitOf(combHash(comb.zw, salt));
  let bob = 0.85 + 0.15 * sin(s.time * (0.6 + own) + own * 40.0);
  return vec2f(dome(comb.xy, 0.5) * bob, own);
}

/// A protein through the membrane: x how much of the point is protein, y
/// how deep into its pore the point is.
fn protein(uv: vec2f, salt: u32) -> vec2f {
  let site = worley(uv * 0.75, salt);
  let lumpy = site.x + 0.05 * fbm(uv * 9.0, salt + 1u, 3);
  let body = step(0.5, site.y) * (1.0 - smoothstep(0.24, 0.3, lumpy));
  let pore = step(0.72, site.y) * (1.0 - smoothstep(0.06, 0.1, lumpy));
  return vec2f(body, pore);
}

/// A protein's violet, mottled by \`lobe\`.
fn proteinViolet(lobe: f32) -> vec3f {
  return vec3f(0.2, 0.12, 0.5) * (0.5 + lobe);
}

fn leaflet(s: Surf) -> Material {
  let head = heads(s, 0.11, 411u);
  let embedded = protein(s.uv, 412u);
  let lobe = fbm(s.uv * 7.0, 413u, 3);
  let swell = 0.5 + 0.5 * sin(s.uv.x * 1.1 + s.uv.y * 0.7 + s.time * 0.35);
  let lipid =
    mix(
      vec3f(0.5, 0.13, 0.16),
      vec3f(0.72, 0.36, 0.2),
      head.y,
    ) * (0.25 + 0.75 * head.x);
  let albedo =
    mix(
      mix(lipid, proteinViolet(lobe), embedded.x),
      vec3f(0.01, 0.0, 0.02),
      embedded.y,
    );
  let glow =
    vec3f(0.5, 0.75, 1.0)
      * 0.5
      * embedded.y
      * (0.6 + 0.4 * sin(s.time * 1.7 + s.uv.x));
  let wall = Material(albedo, glow, 0.6, vec3f(0.0));
  let height =
    mix(head.x + 0.8 * swell, 1.6 + 1.2 * lobe - 3.0 * embedded.y, embedded.x);
  return embossed(s, wall, height, 0.035);
}

fn rafts(s: Surf) -> Material {
  let head = heads(s, 0.16, 414u);
  // Rafts: islands where the heads stand taller, paler and closer.
  let raft = smoothstep(0.5, 0.56, fbm(s.uv * 0.45, 415u, 3));
  let lipid =
    mix(vec3f(0.42, 0.24, 0.05), vec3f(0.6, 0.5, 0.26), raft)
      * (0.2 + 0.8 * head.x)
      * (0.8 + 0.4 * head.y);
  return embossed(s, polished(lipid, 0.75), head.x + 1.5 * raft, 0.03);
}

fn channels(s: Surf) -> Material {
  let comb = honeycomb(s.uv / 0.07);
  let tail = dome(comb.xy, 0.45);
  let pale = vec3f(0.5, 0.42, 0.2) * (0.3 + 0.7 * tail);
  // A channel is round: the panel's light through a pore.
  let pitch = ROOM.xz / 2.0;
  let off = repeated(s.p.xz, pitch);
  let r = length(off);
  let pore = 1.0 - smoothstep(0.42, 0.5, r);
  let collar = (1.0 - smoothstep(0.7, 0.78, r)) * (1.0 - pore);
  let albedo = mix(pale, proteinViolet(fbm(s.uv * 7.0, 416u, 3)), collar);
  let m = Material(albedo, lampGlow(s, lamps()) * pore, 0.5, vec3f(0.0));
  return embossed(s, m, tail * (1.0 - collar) + 4.0 * collar, 0.012);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return leaflet(s);
    }
    case FLOOR, OWNED: {
      return rafts(s);
    }
    case CEILING: {
      return channels(s);
    }
    case TRIM: {
      let lobe = fbm(s.uv * 7.0, 417u, 3);
      return embossed(s, polished(proteinViolet(lobe), 0.6), lobe, 0.03);
    }
    default: {
      return stuff(s);
    }
  }
}
`,sI.f,nP,ox,oN,oS,oR),n0={name:"Membrane",air:lL(lR(1311500)),pillar:.03,dark:.08,sound:{footing:"soft",hum:40,air:.25,echo:.6},decor:[{thing:"balloon",perRoom:.3},{thing:"pipe",perRoom:.4},{thing:"mattress",perRoom:.15},{thing:"curtain",perRoom:.2}],shader:{...nJ,needs:[...nJ.needs,oT("membrane",{lamp:[1.5,1.3,1.45],ambient:[.012,.004,.008],grid:2,panel:[1,1],stutter:0,visibility:30,exposure:1.1,glow:.28,fringe:.006,vignette:.45,noise:.014})]}},n2=(0,ey.K)("cube/entities/theme/laboratory/micrograph/config/micrograph",`
/// A diatom's shell: a sieve of pores, each a smaller sieve, between ribs.
fn sieve(s: Surf) -> Material {
  let comb = honeycomb(s.uv / 0.21);
  let pore = dome(comb.xy, 0.4);
  let fine = honeycomb(s.uv / 0.035);
  let near = 1.0 / (1.0 + s.far * s.far / 40.0);
  let pit = dome(fine.xy, 0.36) * near;
  let rib = 1.0 - smoothstep(0.05, 0.09, abs(spaced(s.uv.x, 1.25)));
  let height = (1.0 - pore) * (1.0 - 0.4 * pit) + 0.8 * rib;
  let m = matte(vec3f(0.3 + 0.35 * height));
  return embossed(s, m, height, 0.05);
}

/// A moth's wing: scales in rows like roof tiles, each finely ridged.
fn scales(s: Surf) -> Material {
  let row = s.uv.y / 0.34;
  let shift = 0.5 * f32(i32(floor(row)) & 1);
  let col = s.uv.x / 0.26 + shift;
  let at = vec2f(fract(col) - 0.5, fract(row));
  let word = cellHash(vec2i(floor(vec2f(col, row))), 461u);
  // The scale's free end is its lower one, rounded and a little ragged.
  let tip = at.y - 1.3 * at.x * at.x;
  let under = 1.0 - smoothstep(0.0, 0.02, tip);
  let near = 1.0 / (1.0 + s.far * s.far / 6.0);
  let ridge = 0.5 + 0.5 * near * sin((at.x + 0.02 * unitOf(word)) * 75.0);
  let torn = step(0.93, unitOf(word));
  let height =
    mix((1.0 - 0.7 * tip + 0.12 * ridge) * (1.0 - 0.8 * torn), 0.2, under);
  let m = matte(vec3f(0.16 + 0.3 * height + 0.1 * ridge * (1.0 - under)));
  return embossed(s, m, height, 0.06);
}

/// Grains of metal: each flat, each at its own height, cracked where they meet.
fn grains(s: Surf) -> Material {
  let piece = shards(s.uv * 2.8, 462u);
  let crack = 1.0 - smoothstep(0.0, 0.05, piece.x);
  let etched = fbm(s.uv * 30.0 + piece.y * 20.0, 463u, 3);
  let m =
    glowing(
      vec3f(0.25 + 0.3 * piece.y + 0.1 * etched) * (1.0 - 0.7 * crack),
      lampGlow(s, lamps()),
    );
  return embossed(s, m, piece.z + 0.1 * etched - crack, 0.04);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return scales(s);
    }
    case FLOOR, OWNED: {
      return sieve(s);
    }
    case CEILING: {
      return grains(s);
    }
    case TRIM: {
      // A bundle of fibres, twisted.
      let fibre = 0.5 + 0.5 * sin((s.uv.x + 0.12 * s.uv.y) * 260.0);
      return embossed(s, matte(vec3f(0.3 + 0.3 * fibre)), fibre, 0.01);
    }
    default: {
      let m = stuff(s);
      return
        Material(
          vec3f(luma(m.albedo) + 0.15),
          vec3f(luma(m.emission)),
          0.0,
          m.relief,
        );
    }
  }
}

fn lamps() -> Lamps {
  return Lamps(vec3f(0.5), vec3f(0.02), 2, vec2f(0.5, 0.5), 0.25);
}

/// An electron picture has no lamps: a face is bright for how steeply the
/// beam meets it, so every edge glows, and the room's light only says how
/// much signal the detector gets from there.
fn themeLight(s: Surf, m: Material) -> vec3f {
  let normal = normalize(s.normal + m.relief);
  let edge = 1.0 - abs(dot(normal, s.view));
  let detector = max(dot(normal, normalize(vec3f(0.35, 0.8, 0.45))), 0.0);
  let reach = lampReach(s, s.normal, 0.0, lamps());
  let gain = 0.3 + 0.7 * clamp(reach.z * 0.9, 0.0, 1.0);
  let signal =
    luma(m.albedo)
      * (0.14 + 1.2 * edge * edge + 0.4 * detector)
      * gain
      * cornerShade(s);
  return haze(vec3f(signal) + m.emission, s, AIR, 32.0);
}

/// The frame as the instrument prints it: grey, scanned line by line with
/// each line a little out of step, and a bar of data along the bottom with
/// the scale.
fn themeLens(l: Lens) -> vec3f {
  let row = u32(l.pixel.y);
  let slip = (unitOf(hashOf(row, u32(l.time * 8.0))) - 0.5) * 0.0025;
  let scanned = Lens(l.uv + vec2f(slip, 0.0), l.pixel, l.size, l.time, l.hour);
  let seen = luma(tonemap(through(scanned, 0.35, 0.0) * 1.25));
  let scan = 0.94 + 0.06 * sin(l.pixel.y * PI);
  let shot = grain(l) * 0.07 * (0.4 + seen);
  var grey = seen * scan * vignette(l, 0.25) + shot;
  let bar = step(0.925, l.uv.y);
  let rule =
    step(abs(l.uv.x - 0.82), 0.09) * step(abs(l.uv.y - 0.965), 0.004) + step(
      abs(abs(l.uv.x - 0.82) - 0.09),
      0.0012,
    ) * step(abs(l.uv.y - 0.965), 0.012);
  // Where the readings are printed: blocks the size of letters, in words.
  let glyph =
    vec2f(l.uv.x * l.size.x / (l.size.y * 0.011), (l.uv.y - 0.95) / 0.03);
  let word = floor(glyph.x / 7.0);
  let inked =
    step(0.03, l.uv.x)
      * step(l.uv.x, 0.62)
      * step(0.0, glyph.y)
      * step(glyph.y, 1.0)
      * step(0.25, fract(glyph.x))
      * step(fract(glyph.x / 7.0), 0.8)
      * step(
        0.3,
        unitOf(hashOf(u32(glyph.x), u32(word) + u32(floor(glyph.y * 5.0)))),
      )
      * step(unitOf(hashOf(u32(word), 46u)), 0.75);
  grey = mix(grey, 0.02 + 0.85 * clamp(rule + inked, 0.0, 1.0), bar);
  return vec3f(grey);
}
`,nP,oN,oR,oM,oS,oO,oL,ox,sI.f),n1={name:"Micrograph",air:lL(lR(328965)),pillar:.028,dark:.1,sound:{footing:"hollow",hum:220,air:.02,echo:.15},decor:[{thing:"monolith",perRoom:.4},{thing:"pipe",perRoom:.5},{thing:"crate",perRoom:.2},{thing:"ladder",perRoom:.15}],shader:n2},n3=(0,ey.K)("cube/entities/theme/laboratory/stained-section/config/stained-section",`
const EOSIN = vec3f(0.86, 0.36, 0.52);
const HAEMATOXYLIN = vec3f(0.22, 0.1, 0.42);
const GLASS_WHITE = vec3f(0.84, 0.8, 0.82);

/// Muscle cut along its fibres: pink bands with a fine cross-stripe, split
/// by white, their nuclei pushed to the edges.
fn muscle(s: Surf) -> Material {
  let wave =
    s.uv.y + 0.12 * sin(s.uv.x * 1.1) + 0.08 * fbm(s.uv * 0.8, 421u, 3);
  let across = fract(wave / 0.28);
  let fibre = floor(wave / 0.28);
  let split = smoothstep(0.02, 0.05, min(across, 1.0 - across));
  let stripe = 0.92 + 0.08 * sin(s.uv.x * 110.0);
  let own = unitOf(hashOf(bitcast<u32>(i32(fibre)), 422u));
  let nucleus = worley(vec2f(s.uv.x * 2.4, wave * 9.0), 423u);
  let edge = 1.0 - smoothstep(0.1, 0.2, min(across, 1.0 - across));
  let dyed = edge * (1.0 - smoothstep(0.16, 0.22, nucleus.x));
  let pink = EOSIN * (0.8 + 0.3 * own) * stripe;
  let albedo = mix(mix(GLASS_WHITE, pink, split), HAEMATOXYLIN, dyed);
  return embossed(s, polished(albedo, 0.04), split - dyed, 0.004);
}

/// Glands: rings of tall cells round a white lumen, in a field of loose pink
/// cells with one dark nucleus each.
fn glands(s: Surf) -> Material {
  let cell = shards(s.uv * 7.0, 424u);
  let gland = worley(s.uv * 0.9, 425u);
  let ring =
    (1.0 - smoothstep(0.34, 0.37, gland.x)) * smoothstep(0.18, 0.21, gland.x);
  let lumen = 1.0 - smoothstep(0.18, 0.21, gland.x);
  let border = 1.0 - smoothstep(0.0, 0.07, cell.x);
  let cytoplasm = EOSIN * (0.75 + 0.5 * cell.y) * mix(1.0, 0.75, ring);
  let dyed = (1.0 - smoothstep(0.1 + 0.08 * ring, 0.17 + 0.08 * ring, cell.w));
  var albedo = mix(cytoplasm, GLASS_WHITE, 0.7 * border);
  albedo = mix(albedo, HAEMATOXYLIN * (0.8 + 0.6 * cell.z), dyed);
  // Secretion left in the lumen takes the pink weakly.
  let secretion = 0.25 * fbm(s.uv * 6.0, 426u, 3);
  albedo = mix(albedo, mix(GLASS_WHITE, EOSIN, secretion), lumen);
  return
    embossed(
      s,
      polished(albedo, 0.25),
      0.5 * dyed - border - 2.0 * lumen,
      0.004,
    );
}

/// Fat: every cell an empty white bubble in a thin pink wall.
fn fat(s: Surf) -> Material {
  let cell = shards(s.uv * 2.2, 427u);
  let wall = 1.0 - smoothstep(0.02, 0.06, cell.x);
  let dyed =
    wall
      * step(0.75, cell.y)
      * (1.0 - smoothstep(0.0, 0.5, abs(cell.w - 0.45) * 8.0));
  let albedo = mix(mix(GLASS_WHITE, EOSIN, wall), HAEMATOXYLIN, dyed);
  return embossed(s, glowing(albedo, lampGlow(s, lamps())), wall, 0.004);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return glands(s);
    }
    case FLOOR, OWNED: {
      return muscle(s);
    }
    case CEILING: {
      return fat(s);
    }
    case TRIM: {
      // Cartilage: blue-violet, its cells in pairs.
      let nest = worley(s.uv * 9.0, 428u);
      return
        matte(
          mix(
            vec3f(0.5, 0.48, 0.75),
            HAEMATOXYLIN,
            1.0 - smoothstep(0.12, 0.2, nest.x),
          ),
        );
    }
    default: {
      return stuff(s);
    }
  }
}

fn lamps() -> Lamps {
  return
    Lamps(
      vec3f(0.95, 0.95, 0.92),
      vec3f(0.1, 0.09, 0.095),
      2,
      vec2f(1.1, 1.1),
      0.0,
    );
}

/// Light comes through a slide, not onto it: the dyes hold their colour in
/// the corners a lamp would leave dark.
fn themeLight(s: Surf, m: Material) -> vec3f {
  let lit = roomLight(s, m, lamps());
  return haze(mix(lit, m.albedo * 0.9, 0.35), s, AIR, 70.0);
}

/// The frame as an eyepiece gives it: a round field with a hard stop,
/// colours parting toward its rim, dust on the glass and the pointer.
fn themeLens(l: Lens) -> vec3f {
  let aspect = l.size.x / l.size.y;
  let off = (l.uv - 0.5) * vec2f(aspect, 1.0);
  let r = length(off);
  let seen = tonemap(through(l, 0.1, 0.035));
  let mote = worley(off * 5.0, 429u);
  let dust =
    step(0.8, mote.y) * (1.0 - smoothstep(0.0, 0.012, abs(mote.x - 0.06)));
  let pointer =
    step(0.12, off.x) * step(abs(off.y + 0.06 * (off.x - 0.02)), 0.002);
  let stop = 1.0 - smoothstep(0.585, 0.6, r);
  let field =
    seen
      * (1.0 - 0.3 * smoothstep(0.25, 0.6, r))
      * (1.0 - 0.18 * dust)
      * (1.0 - 0.9 * pointer);
  return field * stop + grain(l) * 0.01;
}
`,sI.f,nP,ox,oN,oR,oM),n5=lL(lR(0xf4eaee)),n4=(0,ey.K)("cube/entities/theme/laboratory/tunnelling-scan/config/tunnelling-scan",`
/// The instrument's colour for a height, 0 the lowest: black, rust, orange,
/// straw, white.
fn scanColour(height: f32) -> vec3f {
  let t = clamp(height, 0.0, 1.0);
  let low =
    mix(
      vec3f(0.01, 0.003, 0.0),
      vec3f(0.45, 0.13, 0.01),
      smoothstep(0.0, 0.4, t),
    );
  let high =
    mix(vec3f(0.85, 0.5, 0.08), vec3f(0.95, 0.9, 0.7), smoothstep(0.7, 1.0, t));
  return mix(low, high, smoothstep(0.35, 0.75, t));
}

/// Atoms \`pitch\` metres apart: x an atom's height at the point; y is 1
/// where one is missing and 2 where a stray one sits on top.
fn lattice(uv: vec2f, pitch: f32, salt: u32) -> vec2f {
  let comb = honeycomb(uv / pitch);
  let own = unitOf(combHash(comb.zw, salt));
  let odd = select(select(0.0, 1.0, own > 0.985), 2.0, own < 0.006);
  return vec2f(dome(comb.xy, 0.58), odd);
}

/// Terraces: the level the surface stands at, in flat steps from -0.5 to
/// about 1.3.
fn terraces(uv: vec2f, salt: u32) -> f32 {
  return floor(fbm(uv * 0.22, salt, 3) * 9.0) / 9.0 * 2.0 - 0.5;
}

/// What the atom at a point adds to the height: \`swell\` for one in its
/// place, nothing for a missing one, more for a stray on top.
fn atomHeight(atom: vec2f, swell: f32) -> f32 {
  let vacancy = step(0.5, atom.y) * step(atom.y, 1.5);
  return swell * atom.x * (1.0 - vacancy) + 0.3 * step(1.5, atom.y) * atom.x;
}

fn scanned(s: Surf, height: f32, depth: f32) -> Material {
  return embossed(s, polished(scanColour(height), 0.45), height, depth);
}

fn corral(s: Surf) -> Material {
  let atom = lattice(s.uv, 0.13, 511u);
  let level = terraces(s.uv, 512u);
  // A ring of forty-eight atoms set down one at a time, in half the rooms.
  let off = s.p.xz - ROOM.xz * 0.5;
  let r = length(off);
  let fenced = step(0.5, unitOf(hashOf(s.seed, 0x51u)));
  let post = fract(atan2(off.y, off.x) * 48.0 / 6.2832) - 0.5;
  let fence =
    fenced * (1.0 - smoothstep(
      0.03,
      0.09,
      length(vec2f(post * 0.2, r - 1.55)),
    ));
  let ripple =
    fenced * step(r, 1.5) * 0.16 * cos(r * 21.0) * (0.4 + 0.6 * exp(-r));
  let height =
    0.28
      + 0.4 * level * (1.0 - fenced * step(r, 1.75))
      + atomHeight(atom, 0.14)
      + ripple
      + 0.55 * fence;
  return scanned(s, height, 0.06);
}

fn stepEdges(s: Surf) -> Material {
  let atom = lattice(s.uv, 0.11, 513u);
  let level = terraces(s.uv * vec2f(1.0, 2.2), 514u);
  // Each scan line is read a little high or low of the last.
  let row = bitcast<u32>(i32(floor(s.p.y / 0.018)));
  let line = (unitOf(hashOf(row, 0x52u)) - 0.5) * 0.05;
  let streak = step(0.97, unitOf(hashOf(row, s.seed))) * 0.25;
  let height = 0.3 + 0.45 * level + atomHeight(atom, 0.16) + line + streak;
  return scanned(s, height, 0.05);
}

fn tip(s: Surf) -> Material {
  let cell = s.uv / 0.19;
  let atom = dome(fract(cell) - 0.5, 0.56);
  let m = scanned(s, 0.12 + 0.22 * atom, 0.05);
  // The tip itself: one atom, right above the middle of the room.
  let off = s.p.xz - ROOM.xz * 0.5;
  let point = 1.0 - smoothstep(0.11, 0.17, length(off));
  return Material(m.albedo, lampGlow(s, lamps()) * point, m.gloss, m.relief);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return stepEdges(s);
    }
    case FLOOR, OWNED: {
      return corral(s);
    }
    case CEILING: {
      return tip(s);
    }
    case TRIM: {
      let atom = lattice(s.uv, 0.09, 515u);
      return scanned(s, 0.55 + 0.3 * atom.x, 0.04);
    }
    default: {
      return stuff(s);
    }
  }
}
`,sI.f,nP,ox,oN,oS,oR),n6={name:"Tunnelling scan",air:lL(lR(656128)),pillar:.024,dark:.1,sound:{footing:"metal",hum:30,air:.02,echo:1.4},decor:[{thing:"monolith",perRoom:.4},{thing:"balloon",perRoom:.15},{thing:"staircase",perRoom:.15},{thing:"barrel",perRoom:.2}],shader:{...n4,needs:[...n4.needs,oT("tunnelling-scan",{lamp:[2.1,1.75,1.3],ambient:[.012,.006,.002],grid:1,panel:[.34,.34],stutter:0,visibility:38,exposure:1.15,glow:.3,fringe:.005,vignette:.45,noise:.022})]}},n8=(0,ey.K)("cube/entities/theme/laboratory/wafer/config/wafer",`
/// The colour a film \`thickness\` waves thick throws back, looked at
/// \`facing\` on, 1 square to it and 0 along it.
fn thinFilm(thickness: f32, facing: f32) -> vec3f {
  let phase = thickness * (0.55 + 0.45 * facing) * 6.2832;
  return 0.5 + 0.5 * cos(phase * vec3f(1.0, 1.22, 1.5) + vec3f(0.0, 0.7, 1.5));
}

fn dies(s: Surf) -> Material {
  let facing = max(dot(s.normal, -s.view), 0.0);
  let die = s.uv / vec2f(1.25, 0.625);
  let at = fract(die);
  let inset = min(min(at.x, 1.0 - at.x) * 1.25, min(at.y, 1.0 - at.y) * 0.625);
  let lane = 1.0 - smoothstep(0.012, 0.016, inset);
  let ringed = (1.0 - smoothstep(0.05, 0.054, inset)) * (1.0 - lane);
  let padRow = ringed * step(0.45, fract((at.x * 1.25 + at.y * 0.625) / 0.04));
  // A die is blocks: memory in fine stripes, logic in a grey fog of gates.
  let block = s.uv / 0.15625;
  let word = cellHash(vec2i(floor(block)), 451u);
  let kind = unitOf(word);
  let near = 1.0 / (1.0 + s.far * s.far / 60.0);
  let lines = select(s.uv.x, s.uv.y, (word & 2u) == 2u);
  let rows = 0.5 + 0.5 * near * sin(lines * 420.0);
  let gates = valueNoise(s.uv * 190.0, 452u);
  let detail = mix(rows, gates, step(0.55, kind));
  let gutter = 1.0 - tiling(s.uv, 0.15625, 0.006, 453u).x;
  let film = thinFilm(1.1 + 2.6 * kind + 0.25 * detail, facing);
  var albedo = mix(vec3f(0.3, 0.32, 0.36), film, 0.6) * (0.16 + 0.22 * detail);
  albedo = mix(albedo, vec3f(0.035, 0.04, 0.05), max(lane, gutter));
  albedo = mix(albedo, vec3f(0.6, 0.5, 0.2), padRow);
  let m = polished(albedo, 0.96 - 0.3 * max(lane, padRow));
  return
    embossed(s, m, 0.3 * detail * near - gutter - 2.0 * lane + padRow, 0.0012);
}

fn cassette(s: Surf) -> Material {
  let h = s.p.y;
  let facing = max(dot(s.normal, -s.view), 0.0);
  let slot = h / 0.05;
  let word =
    hashOf(
      bitcast<u32>(i32(floor(slot))),
      bitcast<u32>(i32(floor(s.uv.x / 1.25))) ^ s.seed,
    );
  // A bay a doorway may cut stands empty, between its posts.
  let loaded = step(0.12, unitOf(word)) * uncut(s, 1.25);
  let edge = loaded * (1.0 - smoothstep(0.1, 0.18, abs(fract(slot) - 0.5)));
  // The rack's posts, a bay apart, combed to hold the wafers.
  let across = fract(s.uv.x / 1.25) * 1.25;
  let post = 1.0 - smoothstep(0.035, 0.04, min(across, 1.25 - across));
  let comb = post * step(0.5, fract(slot + 0.5));
  let film = thinFilm(1.5 + 3.0 * unitOf(mix32(word)) + 0.4 * s.uv.x, facing);
  let bevel = 1.0 - 2.0 * abs(fract(slot) - 0.5);
  var albedo = mix(vec3f(0.006, 0.006, 0.008), film * 0.8 + 0.1, edge);
  albedo = mix(albedo, vec3f(0.5, 0.48, 0.4) * (0.7 + 0.3 * comb), post);
  let wall = polished(albedo, mix(0.2, 0.95, edge) * (1.0 - 0.6 * post));
  return embossed(s, wall, edge * bevel + 2.0 * post + comb, 0.012);
}

fn yellowCeiling(s: Surf) -> Material {
  let tile = tiling(s.uv, 0.625, 0.02, 454u);
  let near = 1.0 / (1.0 + s.far * s.far / 30.0);
  let mesh =
    mix(0.6, smoothstep(0.15, 0.3, length(fract(s.uv / 0.025) - 0.5)), near);
  let white = vec3f(0.5, 0.5, 0.48) * (0.6 + 0.4 * mesh);
  let m =
    Material(
      mix(vec3f(0.3), white, tile.x),
      lampGlow(s, lamps()),
      0.3,
      vec3f(0.0),
    );
  return embossed(s, m, tile.x + 0.3 * mesh, 0.004);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return cassette(s);
    }
    case FLOOR, OWNED: {
      return dies(s);
    }
    case CEILING: {
      return yellowCeiling(s);
    }
    case TRIM: {
      return polished(vec3f(0.5, 0.48, 0.4), 0.45);
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,oy,oN,oR),n7={name:"Wafer",air:lL(lR(1182720)),pillar:.02,dark:.05,sound:{footing:"tile",hum:120,air:.6,echo:.7},decor:[{thing:"monolith",perRoom:.3},{thing:"lab-bench",perRoom:.3},{thing:"locker",perRoom:.3},{thing:"mirror",perRoom:.3},{thing:"vent",perRoom:.5}],shader:{...n8,needs:[...n8.needs,oT("wafer",{lamp:[1.7,1.25,.22],ambient:[.012,.008,5e-4],grid:2,panel:[1.2,.55],stutter:0,visibility:55,exposure:1.05,glow:.2,fringe:.004,vignette:.35,noise:.012})]}},n9=(0,ey.K)("cube/entities/theme/laboratory/wet-lab/config/wet-lab",`
fn sealedVinyl(s: Surf) -> Material {
  let fleck = worley(s.uv * 55.0, 371u);
  let chip = 1.0 - smoothstep(0.2, 0.3, fleck.x);
  let base = vec3f(0.07, 0.2, 0.17) * (0.9 + 0.2 * fbm(s.uv * 3.0, 372u, 3));
  let flecked =
    mix(
      base,
      mix(vec3f(0.3, 0.36, 0.3), vec3f(0.02, 0.06, 0.07), step(0.5, fleck.y)),
      0.7 * chip,
    );
  // Welded seams every two metres, and water standing wherever the floor dips.
  let seam = band(fract(s.uv.x / 2.0) * 2.0, 1.0, 0.012);
  let dip = fbm(s.uv * 0.55, s.seed ^ 0x71u, 4);
  let pool = smoothstep(0.52, 0.6, dip);
  let albedo =
    mix(flecked, vec3f(0.03, 0.09, 0.08), seam) * (1.0 - 0.55 * pool);
  let ripple = valueNoise(s.uv * 9.0 + vec2f(s.time * 0.2, 0.0), 373u);
  let vinyl = polished(albedo, mix(0.35, 0.97, pool));
  return
    embossed(
      s,
      vinyl,
      (1.0 - pool) * (0.5 * chip + 6.0 * dip) + 0.012 * pool * ripple,
      0.0015,
    );
}

fn glazedWall(s: Surf) -> Material {
  let h = s.p.y;
  let tile = tiling(s.uv, 0.15, 0.005, 374u);
  let course = floor(h / 0.15);
  let tiled = 1.0 - smoothstep(1.8, 1.803, h);
  let green = step(8.5, course) * step(course, 9.5);
  let cracked = step(0.94, tile.y);
  let crack =
    cracked * (1.0 - smoothstep(
      0.0,
      0.004,
      abs(fbm(s.uv * 9.0, 375u, 3) - 0.5),
    ));
  let glaze =
    mix(
      vec3f(0.56, 0.57, 0.52),
      vec3f(0.06, 0.26, 0.17),
      green,
    ) * (0.92 + 0.1 * tile.y);
  let grout = vec3f(0.13, 0.14, 0.12);
  let above = plaster(s, vec3f(0.4, 0.43, 0.36));
  // What ran down the wall and dried: iodine, permanganate, something green.
  let run = fbm(vec2f(s.uv.x * 2.2, s.uv.y * 0.18), s.seed ^ 0x72u, 3);
  let drip =
    smoothstep(0.6, 0.72, run) * smoothstep(
      0.1,
      0.9,
      h / ROOM.y + 0.3 * valueNoise(vec2f(s.uv.x * 7.0, 0.0), 376u),
    );
  let dye =
    unitOf(hashOf(bitcast<u32>(i32(floor(s.uv.x * 0.7))), s.seed ^ 0x73u));
  let stain =
    mix(
      mix(vec3f(0.6, 0.38, 0.08), vec3f(0.4, 0.1, 0.4), step(0.4, dye)),
      vec3f(0.2, 0.45, 0.2),
      step(0.75, dye),
    );
  var albedo = mix(above, mix(grout, glaze, tile.x), tiled);
  albedo =
    mix(albedo, albedo * stain, 0.8 * drip)
      * (1.0 - 0.7 * crack)
      * (1.0 - 0.45 * damp(s));
  let wall = polished(albedo, tiled * tile.x * (0.85 - 0.5 * drip) + 0.05);
  return embossed(s, wall, tiled * (tile.x + 0.3 * tile.y) - crack, 0.003);
}

fn stainedCeiling(s: Surf) -> Material {
  let rough = fbm(s.uv * 18.0, 377u, 3);
  let ring = damp(s);
  let white = plaster(s, vec3f(0.42, 0.45, 0.4)) * (1.0 - 0.55 * ring);
  let rust =
    mix(white, white * vec3f(0.8, 0.55, 0.3), smoothstep(0.2, 0.6, ring));
  return embossed(s, glowing(rust, lampGlow(s, lamps())), rough - ring, 0.004);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return glazedWall(s);
    }
    case FLOOR, OWNED: {
      return sealedVinyl(s);
    }
    case CEILING: {
      return stainedCeiling(s);
    }
    case TRIM: {
      let tile = tiling(s.uv, 0.15, 0.005, 378u);
      return
        polished(
          mix(vec3f(0.13, 0.14, 0.12), vec3f(0.07, 0.26, 0.18), tile.x),
          0.8 * tile.x,
        );
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,oy,oN,oR),ie={name:"Wet lab",air:lL(lR(857104)),pillar:.022,dark:.06,sound:{footing:"wet",hum:100,air:.35,echo:1.9},decor:[{thing:"lab-bench",perRoom:1.2},{thing:"tank",perRoom:.4},{thing:"drain",perRoom:.7},{thing:"barrel",perRoom:.2},{thing:"pipe",perRoom:.6},{thing:"fire-extinguisher",perRoom:.2},{thing:"wet-floor-sign",perRoom:.15}],shader:{...n9,needs:[...n9.needs,oT("wet-lab",{lamp:[1.25,1.5,1.3],ambient:[.006,.01,.008],grid:2,panel:[.2,1.5],stutter:.15,visibility:42,exposure:1,glow:.16,fringe:.005,vignette:.36,noise:.016})]}},it=(0,ey.K)("cube/entities/theme/leisure/shape/lib/shape",`
/// 1 where the signed distance \`d\` is negative, softened across a pixel.
fn inside(d: f32) -> f32 {
  let soft = max(fwidth(d), 0.0015);
  return 1.0 - smoothstep(-soft, soft, d);
}

/// 1 within a line \`width\` metres wide along the zero of \`d\`.
fn stroke(d: f32, width: f32) -> f32 {
  return inside(abs(d) - width * 0.5);
}

/// The distance to a box of half-size \`half\` whose corners round by \`r\`.
fn roundBox(p: vec2f, half: vec2f, r: f32) -> f32 {
  let q = abs(p) - half + r;
  return length(max(q, vec2f(0.0))) + min(max(q.x, q.y), 0.0) - r;
}

fn spun(p: vec2f, angle: f32) -> vec2f {
  let c = cos(angle);
  let n = sin(angle);
  return vec2f(c * p.x - n * p.y, n * p.x + c * p.y);
}

/// Oblong slabs laid in courses, each course \`shift\` of a slab along from
/// the one under it: x is 1 on a slab and 0 in a joint, y the slab's own
/// random number in [0, 1).
fn slabs(uv: vec2f, size: vec2f, joint: f32, salt: u32, shift: f32) -> vec2f {
  let course = floor(uv.y / size.y);
  let at = vec2f(uv.x / size.x + fract(course * shift), uv.y / size.y);
  let f = fract(at);
  let edge = min(min(f.x, 1.0 - f.x) * size.x, min(f.y, 1.0 - f.y) * size.y);
  let soft = max(fwidth(edge), 0.002);
  return
    vec2f(
      smoothstep(joint * 0.5, joint * 0.5 + soft, edge),
      unitOf(cellHash(vec2i(floor(at)), salt)),
    );
}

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

/// One of four colours by a number in [0, 1).
fn oneOf(u: f32, a: vec3f, b: vec3f, c: vec3f, d: vec3f) -> vec3f {
  return select(select(d, c, u < 0.75), select(b, a, u < 0.25), u < 0.5);
}

/// How much of a surface's fine detail survives its distance from the eye:
/// 1 up close, falling off sooner the smaller \`reach\` is.
fn fading(s: Surf, reach: f32) -> f32 {
  return 1.0 / (1.0 + s.far * s.far / reach);
}

/// The point \`depth\` metres behind a wall that the eye sees through it:
/// x metres along the wall, running on from room to room, and y metres up.
fn behind(s: Surf, depth: f32) -> vec2f {
  let world = vec2f(s.cell) * ROOM.xz + s.p.xz;
  let eastward = abs(s.normal.z) > 0.5;
  let along = select(world.y, world.x, eastward);
  let slide = select(s.view.z, s.view.x, eastward);
  let into = max(-dot(s.view, s.normal), 0.05);
  return vec2f(along + slide / into * depth, s.p.y + s.view.y / into * depth);
}
`,ox,sI.f),ir=(0,ey.K)("cube/entities/theme/leisure/airport-gate/config/airport-gate",`
/// The apron at night as it lies along \`view\` from a point \`stand\` metres
/// east and south on the floor: a sodium glow on the horizon, the far
/// terminal's windows, taxiway lights on the ground below and a mast's
/// beacon. The eye stands seven metres over the tarmac.
fn apron(view: vec3f, stand: vec2f, t: f32) -> vec3f {
  let rise = view.y / max(length(view.xz), 1e-4);
  let turn = atan2(view.z, view.x);
  if (rise >= 0.0) {
    let sky =
      mix(
        vec3f(0.06, 0.026, 0.01),
        vec3f(0.002, 0.004, 0.012),
        smoothstep(0.0, 0.1, rise),
      );
    let pane =
      hashOf(bitcast<u32>(i32(floor(turn * 700.0))), u32(rise * 500.0));
    let far =
      step(0.8, unitOf(pane))
        * (1.0 - smoothstep(0.008, 0.02, rise))
        * step(0.003, rise);
    let mast = stroke(turn - 1.1, 0.004) * (1.0 - smoothstep(0.1, 0.102, rise));
    let lit =
      inside(length(vec2f((turn - 1.1) * 0.6, rise - 0.108)) - 0.006) * step(
        0.5,
        fract(t * 0.7),
      );
    return
      mix(sky, vec3f(0.002), mast)
        + vec3f(0.9, 0.7, 0.4) * far * 0.9
        + vec3f(3.0, 0.1, 0.05) * lit;
  }
  let ground = stand + view.xz / -view.y * 7.0;
  let away = length(ground - stand);
  let tarmac =
    vec3f(0.006, 0.007, 0.009) + vec3f(0.012, 0.006, 0.002) * exp(
      -away / 220.0,
    );
  let edge = repeated(ground, vec2f(10.0, 40.0));
  let size = 0.12 + away * 0.0045;
  let blue = inside(length(edge) - size);
  let centre = repeated(ground + vec2f(5.0, 20.0), vec2f(10.0, 40.0));
  let green = inside(length(centre) - size * 0.8);
  let paint = stroke(centre.y, 0.35) * 0.02;
  let reach = exp(-away / 260.0);
  return
    tarmac
      + vec3f(0.6, 0.45, 0.04) * paint
      + (vec3f(0.08, 0.3, 2.6) * blue + vec3f(0.1, 1.7, 0.4) * green) * reach;
}

/// Glass from the sill to the head in aluminium frames, the night outside.
fn glazed(s: Surf) -> Material {
  let h = s.p.y;
  let bay = spaced(s.uv.x, 1.25);
  let upright = 1.0 - stroke(bay, 1.25 - 0.06);
  let rails = max(band(h, 0.48, 0.05), band(h, 2.1, 0.06));
  let sill = 1.0 - smoothstep(0.1, 0.104, h);
  let head = smoothstep(2.13, 2.134, h);
  // A bay a doorway may cut is a panel of the frame's metal, not a pane.
  let frame =
    max(max(max(upright, rails), max(sill, head)), 1.0 - uncut(s, 1.25));
  let brushed = valueNoise(vec2f(s.uv.x * 240.0, h * 8.0), 262u);
  let metal =
    mix(
      vec3f(0.26, 0.27, 0.28) * (0.85 + 0.2 * brushed),
      vec3f(0.035, 0.04, 0.045),
      max(sill, head),
    );
  let smear = fbm(vec2f(s.uv.x, h) * 2.3, s.seed ^ 0x63u, 4);
  let film = vec3f(0.012, 0.014, 0.016) + 0.02 * smoothstep(0.55, 0.8, smear);
  let world = vec2f(s.cell) * ROOM.xz + s.p.xz;
  let outside = apron(s.view, world, s.time);
  let pane = Material(film, outside, 0.93, vec3f(0.0));
  let framed = polished(metal, 0.45);
  if (frame > 0.5) {
    return embossed(s, framed, 1.0, 0.03);
  }
  return pane;
}

/// A carpet in slate, flecked with short bars of teal and ochre.
fn dashed(s: Surf) -> Material {
  let size = vec2f(0.6, 0.15);
  let course = floor(s.uv.y / size.y);
  let at = vec2f(s.uv.x / size.x + fract(course * 0.37), s.uv.y / size.y);
  let word = cellHash(vec2i(floor(at)), 263u);
  let bar =
    inside(
      roundBox((fract(at) - 0.5) * size, vec2f(0.19, 0.016), 0.016),
    ) * step(0.45, unitOf(word));
  let ink =
    oneOf(
      unitOf(mix32(word)),
      vec3f(0.02, 0.17, 0.17),
      vec3f(0.33, 0.2, 0.04),
      vec3f(0.2, 0.22, 0.25),
      vec3f(0.02, 0.17, 0.17),
    );
  let pile = valueNoise(s.uv * 240.0, 11u);
  let slate = carpet(s, vec3f(0.035, 0.05, 0.075));
  return
    embossed(s, matte(mix(slate, ink * (0.7 + 0.4 * pile), bar)), pile, 0.0015);
}

/// Aluminium slats with a dark gap between each, the lamps in long slots.
fn slatted(s: Surf) -> Material {
  let slat = abs(spaced(s.uv.x, 0.1));
  let gap = 1.0 - smoothstep(0.006, 0.01, 0.05 - slat);
  let brushed = valueNoise(vec2f(s.uv.x * 20.0, s.uv.y * 300.0), 264u);
  let white = vec3f(0.42, 0.43, 0.44) * (0.85 + 0.2 * brushed);
  let ceiling =
    Material(
      mix(white, vec3f(0.01), gap),
      lampGlow(s, lamps()),
      0.45 * (1.0 - gap),
      vec3f(0.0),
    );
  return embossed(s, ceiling, 1.0 - gap, 0.012);
}

/// A steel column carrying a yellow board at its head with no number on it.
fn numbered(s: Surf) -> Material {
  let board = band(s.p.y, 1.98, 0.3);
  let brushed = valueNoise(vec2f(s.uv.x * 300.0, s.p.y * 5.0), 265u);
  let steel = vec3f(0.33, 0.34, 0.35) * (0.8 + 0.3 * brushed);
  let post =
    Material(
      mix(steel, vec3f(0.6, 0.45, 0.02), board),
      vec3f(0.5, 0.36, 0.02) * board,
      mix(0.6, 0.3, board),
      vec3f(0.0),
    );
  return embossed(s, post, board, 0.01);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return glazed(s);
    }
    case FLOOR, OWNED: {
      return dashed(s);
    }
    case CEILING: {
      return slatted(s);
    }
    case TRIM: {
      return numbered(s);
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,oy,oN,it,oR),ia={name:"Gate",air:lL(lR(856085)),pillar:.03,dark:.15,sound:{footing:"carpet",hum:400,air:.5,echo:1.2},decor:[{thing:"bench",perRoom:2.2},{thing:"bin",perRoom:.5},{thing:"vending-machine",perRoom:.3},{thing:"payphone",perRoom:.2},{thing:"potted-plant",perRoom:.4},{thing:"tv",perRoom:.3},{thing:"wall-clock",perRoom:.2},{thing:"socket",perRoom:.6}],shader:{...ir,needs:[...ir.needs,oT("airport-gate",{lamp:[1.2,1.25,1.3],ambient:[.008,.01,.014],grid:2,panel:[.18,1.8],stutter:.03,visibility:60,exposure:1.1,glow:.22,fringe:.005,vignette:.38,noise:.016})]}},il=(0,ey.K)("cube/entities/theme/leisure/aquarium-tunnel/config/aquarium-tunnel",`
/// The fish of one layer of a shoal over \`at\` in the water: 0 clear, 1 a
/// fish. Each row swims its own way at its own pace, \`size\` metres long.
fn shoal(at: vec2f, size: f32, t: f32, salt: u32) -> f32 {
  let depth = size * 2.2;
  let berth = size * 4.5;
  let lane = floor(at.y / depth);
  let word = hashOf(bitcast<u32>(i32(lane)), salt);
  let way = select(-1.0, 1.0, unitOf(word) < 0.5);
  let swum = at.x - way * t * size * (0.5 + 1.2 * unitOf(mix32(word)));
  let slot = swum / berth;
  let fish = hashOf(bitcast<u32>(i32(floor(slot))), word);
  let bob = 0.25 * size * sin(t * 1.3 + unitOf(fish) * 40.0);
  var p = vec2f(spaced(swum, berth), spaced(at.y, depth) + bob);
  p.x *= way;
  let trunk = inside(length(vec2f(p.x, p.y * 2.5)) - size * 0.5);
  let fin =
    step(-size * 0.95, p.x)
      * step(p.x, -size * 0.4)
      * inside(abs(p.y) - (-size * 0.38 - p.x) * 0.75);
  return max(trunk, fin) * step(0.4, unitOf(mix32(fish)));
}

/// The tank as seen through a wall: blue going dark with depth, shafts of
/// light leaning through it, two layers of shoal, the great one at the back
/// and the specks that drift down past the glass.
fn tank(s: Surf) -> vec3f {
  let t = s.time;
  let back = behind(s, 9.0);
  let mid = behind(s, 3.0);
  let front = behind(s, 0.5);
  let blue =
    mix(
      vec3f(0.002, 0.014, 0.05),
      vec3f(0.02, 0.22, 0.32),
      smoothstep(-2.0, 5.0, back.y),
    );
  let lean = (back.x + back.y * 0.45) * 0.55;
  let shaft =
    smoothstep(0.5, 0.9, valueNoise(vec2f(lean, t * 0.04), 350u)) * smoothstep(
      -1.0,
      3.5,
      back.y,
    );
  var water = blue * (1.0 + 1.6 * shaft);
  let great =
    repeated(vec2f(back.x - t * 0.3, back.y - 1.6), vec2f(53.0, 200.0));
  let whale =
    max(
      inside(length(vec2f(great.x, great.y * 4.0)) - 4.2),
      inside(abs(great.y) - (great.x - 3.6) * 0.6)
        * step(3.6, great.x)
        * step(great.x, 5.6),
    );
  water = mix(water, vec3f(0.001, 0.006, 0.02), 0.82 * whale);
  water =
    mix(water, blue * 0.35, 0.7 * shoal(back * 0.6 + 40.0, 0.11, t, 351u));
  water =
    mix(water, vec3f(0.002, 0.012, 0.03), 0.9 * shoal(mid, 0.34, t, 352u));
  let speck =
    worley((front + vec2f(0.02 * sin(t * 0.3), t * 0.03)) * 16.0, 353u);
  water +=
    vec3f(0.1, 0.22, 0.25)
      * inside(speck.x / 16.0 - 0.003)
      * step(0.82, speck.y);
  return water;
}

/// Acrylic from a black plinth to a black head, the tank beyond it.
fn windowed(s: Surf) -> Material {
  let h = s.p.y;
  let plinth = 1.0 - smoothstep(0.34, 0.344, h);
  let head = smoothstep(2.16, 2.164, h);
  let joint = stroke(spaced(s.uv.x, 2.5), 0.012);
  if (max(plinth, head) > 0.5) {
    let rock = fbm(vec2f(s.uv.x, h) * 9.0, 354u, 4);
    return
      embossed(
        s,
        polished(vec3f(0.012, 0.014, 0.018) * (0.5 + rock), 0.2),
        rock,
        0.01,
      );
  }
  let scuffed =
    0.006 + 0.02 * smoothstep(
      0.6,
      0.85,
      fbm(vec2f(s.uv.x, h) * 3.0, s.seed ^ 0x55u, 4),
    );
  return
    Material(
      vec3f(scuffed + 0.05 * joint),
      tank(s) * (1.0 - 0.5 * joint),
      0.93,
      vec3f(0.0),
    );
}

/// The water's surface from under it: its bright web, and where the lamp
/// is, the sun.
fn surfaced(s: Surf) -> Material {
  let web = caustics(s.uv * 0.8, s.time);
  let p = s.p.xz - ROOM.xz * 0.5;
  let sun = exp(-dot(p, p) / 0.9) * lampLevel(s, vec2i(0), litOf(s), 0.05);
  let swell = 0.5 + fbm(s.uv * 0.5 + s.time * 0.03, 355u, 3);
  let glow =
    (vec3f(0.004, 0.035, 0.06) + vec3f(
      0.02,
      0.13,
      0.17,
    ) * web) * swell + lamps().colour * (0.75 * sun * (0.5 + web));
  return Material(vec3f(0.01, 0.02, 0.03), glow, 0.0, vec3f(0.0));
}

/// A carpet the colour of deep water, the surface's light moving over it.
fn lapped(s: Surf) -> Material {
  let pile = valueNoise(s.uv * 240.0, 11u);
  let wave = 0.5 + 0.5 * sin(s.uv.x * 9.0 + 2.5 * sin(s.uv.y * 3.1));
  let navy =
    carpet(
      s,
      mix(
        vec3f(0.012, 0.03, 0.07),
        vec3f(0.015, 0.06, 0.1),
        smoothstep(0.75, 0.8, wave),
      ),
    );
  let thrown =
    vec3f(0.005, 0.035, 0.045)
      * caustics(s.uv * 0.7 + 3.0, s.time)
      * (0.6 + 0.6 * pile);
  return embossed(s, glowing(navy, thrown), pile, 0.0015);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return windowed(s);
    }
    case FLOOR, OWNED: {
      return lapped(s);
    }
    case CEILING: {
      return surfaced(s);
    }
    case TRIM: {
      return polished(vec3f(0.012, 0.014, 0.018), 0.5);
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,oy,oN,it,oR),is={name:"Aquarium tunnel",air:lL(lR(133650)),pillar:.02,dark:.12,sound:{footing:"carpet",hum:50,air:.25,echo:1.4},decor:[{thing:"bench",perRoom:.8},{thing:"tank",perRoom:.3},{thing:"potted-plant",perRoom:.2},{thing:"bin",perRoom:.2},{thing:"exit-sign",perRoom:.3},{thing:"balloon",perRoom:.1},{thing:"wet-floor-sign",perRoom:.15}],shader:{...il,needs:[...il.needs,oT("aquarium-tunnel",{lamp:[.5,1.5,1.9],ambient:[.004,.012,.018],grid:1,panel:[1.2,1.2],stutter:.05,visibility:40,exposure:1.2,glow:.3,fringe:.006,vignette:.45,noise:.018})]}},io=(0,ey.K)("cube/entities/theme/leisure/arcade/config/arcade",`
fn lamps() -> Lamps {
  return
    Lamps(
      vec3f(0.75, 0.42, 1.5),
      vec3f(0.012, 0.004, 0.022),
      2,
      vec2f(0.34, 0.34),
      0.12,
    );
}

fn neon(u: f32) -> vec3f {
  return
    oneOf(
      u,
      vec3f(1.0, 0.04, 0.55),
      vec3f(0.03, 0.75, 1.0),
      vec3f(1.0, 0.8, 0.06),
      vec3f(0.25, 1.0, 0.15),
    );
}

/// The carpet's shapes: a squiggle, a triangle, a ring or a zigzag to a
/// cell, each turned its own way.
fn confetti(s: Surf) -> Material {
  let size = 0.42;
  let word = cellHash(vec2i(floor(s.uv / size)), 225u);
  let p = spun(repeated(s.uv, vec2f(size)), unitOf(word) * 6.2832);
  let which = unitOf(mix32(word)) * 4.0;
  var d = abs(length(p) - 0.07) - 0.011;
  if (which < 1.0) {
    d = max(abs(p.y - 0.03 * sin(p.x * 48.0)) - 0.011, abs(p.x) - 0.15);
  } else if (which < 2.0) {
    d = abs(max(abs(p.x) * 0.866 + p.y * 0.5, -p.y) - 0.065) - 0.009;
  } else if (which < 3.0) {
    d =
      max(
        abs(p.y - (abs(fract(p.x * 11.0) - 0.5) - 0.25) * 0.11) - 0.011,
        abs(p.x) - 0.15,
      );
  }
  let fleck = worley(s.uv * 11.0, 226u);
  let speck = inside(fleck.x / 11.0 - 0.011) * step(0.55, fleck.y);
  let ink = max(inside(d), speck);
  let colour =
    neon(
      select(
        unitOf(mix32(word ^ 0x5u)),
        fleck.y * 2.2 - 1.2,
        speck > inside(d),
      ),
    );
  let pile = valueNoise(s.uv * 240.0, 11u);
  let ground = carpet(s, vec3f(0.012, 0.011, 0.045));
  let dyed = mix(ground, colour * (0.3 + 0.2 * pile), ink);
  return embossed(s, glowing(dyed, colour * (0.07 * ink)), pile, 0.0015);
}

/// A carpeted wall with a tube of neon along its head and its foot, each
/// length of tube its own: lit, dead or trying.
fn tubed(s: Surf) -> Material {
  let h = s.p.y;
  let rib = valueNoise(vec2f(s.uv.x * 170.0, h * 6.0), 227u);
  let cloth = vec3f(0.02, 0.011, 0.04) * (0.6 + 0.6 * rib);
  let run = 1.25;
  let word = hashOf(bitcast<u32>(i32(floor(s.uv.x / run))), 228u);
  let luck = unitOf(word);
  let trying = step(0.35, unitOf(hashOf(word, u32(s.time * 9.0))));
  // No tube is hung where a doorway may cut one.
  let live =
    select(select(1.0, trying, luck < 0.2), 0.0, luck < 0.08) * uncut(s, run);
  // A tube stops short of its holders at either end.
  let held = step(0.04, run * 0.5 - abs(spaced(s.uv.x, run)));
  let pink = vec3f(1.0, 0.05, 0.5);
  let cyan = vec3f(0.03, 0.7, 1.0);
  let head = band(h, 1.95, 0.022) * held;
  let foot = band(h, 0.2, 0.022) * held;
  let wash = pink * exp(-abs(h - 1.95) * 6.0) + cyan * exp(-abs(h - 0.2) * 6.0);
  let glow = (pink * head + cyan * foot) * 5.0 + (cloth + 0.012) * wash * 2.4;
  return
    embossed(s, Material(cloth, glow * live, 0.05, vec3f(0.0)), rib, 0.002);
}

/// Black tiles with points of fibre-optic light let into them.
fn starred(s: Surf) -> Material {
  let tile = tiling(s.uv, 0.625, 0.02, 4u);
  let black = vec3f(0.018, 0.016, 0.03) * (0.7 + 0.3 * tile.y);
  let point = worley(s.uv * 13.0, 229u);
  let twinkle =
    0.6 + 0.4 * sin(s.time * (1.0 + 3.0 * point.y) + point.y * 40.0);
  let star = inside(point.x / 13.0 - 0.004) * step(0.78, point.y) * twinkle;
  let glow = lampGlow(s, lamps()) + neon(point.y * 4.5 - 3.5) * (1.6 * star);
  return
    embossed(
      s,
      glowing(mix(vec3f(0.05, 0.045, 0.07), black, tile.x), glow),
      tile.x,
      0.006,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return tubed(s);
    }
    case FLOOR, OWNED: {
      return confetti(s);
    }
    case CEILING: {
      return starred(s);
    }
    case TRIM: {
      return polished(vec3f(0.02, 0.02, 0.03), 0.6);
    }
    default: {
      return stuff(s);
    }
  }
}

fn themeLight(s: Surf, m: Material) -> vec3f {
  return haze(roomLight(s, m, lamps()), s, AIR, 30.0);
}

/// The frame on a picture tube: its glass bowed, its lines and its triads
/// of phosphor showing, a brighter bar rolling down it.
fn themeLens(l: Lens) -> vec3f {
  let off = l.uv - 0.5;
  let bowed = l.uv + off * dot(off, off) * 0.14;
  let tube = Lens(bowed, l.pixel, l.size, l.time, l.hour);
  let seen = through(tube, 0.5, 0.012) * 2.2;
  let line = 0.78 + 0.22 * cos(l.pixel.y * 2.0944);
  let triad = u32(l.pixel.x) % 3u;
  let mask =
    vec3f(
      select(0.78, 1.12, triad == 0u),
      select(0.78, 1.12, triad == 1u),
      select(0.78, 1.12, triad == 2u),
    );
  let roll =
    1.0 + 0.07 * smoothstep(
      0.08,
      0.0,
      abs(fract(l.uv.y - l.time * 0.11) - 0.5),
    );
  let edge = roundBox(bowed - 0.5, vec2f(0.5), 0.03);
  let glass = 1.0 - smoothstep(-0.012, 0.0, edge);
  return
    (tonemap(seen) * line * mask * roll * vignette(l, 0.45) + grain(
      l,
    ) * 0.03) * glass;
}
`,ox,sI.f,oy,oN,oR,oM,it),ii=lL(lR(525330)),iu=(0,ey.K)("cube/entities/theme/leisure/ball-pit/config/ball-pit",`
fn primary(u: f32) -> vec3f {
  return
    oneOf(
      u,
      vec3f(0.55, 0.03, 0.03),
      vec3f(0.03, 0.14, 0.5),
      vec3f(0.62, 0.45, 0.03),
      vec3f(0.04, 0.36, 0.08),
    );
}

/// A ball's width and its radius, metres.
const BALL = 0.075;
const BALL_RADIUS = 0.039;

/// How far under the floor's plane the heap's top lies at a point, metres:
/// slow dunes, the same for everyone standing there.
fn dune(p: vec2f) -> f32 {
  return
    0.04 * (2.0
      + sin(p.x * 1.7 + 1.9 * sin(p.y * 0.8))
      + sin(p.y * 2.3 + 1.3 * sin(p.x * 1.1)));
}

/// The ball of one cell of one layer of the heap: its centre under the
/// floor's plane, and in \`w\` its own number, 0 to 1. The lower layer sits
/// in the gaps of the upper.
fn ballOf(cell: vec2i, layer: u32) -> vec4f {
  let word = cellHash(cell, 330u + layer);
  let shift = vec2f(f32(word & 0xffffu), f32(word >> 16u)) / 65535.0 - 0.5;
  let at = (vec2f(cell) + 0.5 + 0.5 * f32(layer) + 0.34 * shift) * BALL;
  let down =
    BALL_RADIUS + dune(at) + 0.035 * unitOf(mix32(word)) + 0.05 * f32(layer);
  return vec4f(at.x, -down, at.y, unitOf(word));
}

struct Nearest {
  gap: f32,
  ball: vec4f,
}

/// The ball nearest a point of the heap, and the gap to its skin.
fn nearest(p: vec3f) -> Nearest {
  var best = Nearest(1.0, vec4f(0.0));
  for (var layer = 0u; layer < 2u; layer++) {
    let first = vec2i(floor(p.xz / BALL - 0.5 * f32(layer) - 0.5));
    for (var k = 0; k < 4; k++) {
      let ball = ballOf(first + vec2i(k & 1, k >> 1), layer);
      let gap = length(p - ball.xyz) - BALL_RADIUS;
      if (gap < best.gap) {
        best = Nearest(gap, ball);
      }
    }
  }
  return best;
}

/// Plastic balls a hand across, heaped: the eye's ray is followed under
/// the floor's plane to the ball it lands on, so each is round, hides the
/// ones behind it and lies at its own height.
fn balls(s: Surf) -> Material {
  var p = vec3f(s.uv.x, 0.0, s.uv.y);
  var found = nearest(p);
  for (var i = 0; i < 12; i++) {
    if (found.gap < 0.002 || p.y < -0.3) {
      break;
    }
    p += s.view * found.gap;
    found = nearest(p);
  }
  let round = normalize(p - found.ball.xyz);
  let near = fading(s, 120.0);
  let pit =
    mix(0.22, 1.0, smoothstep(-0.26, -0.03, p.y)) * (0.62 + 0.38 * clamp(
      round.y,
      0.0,
      1.0,
    ));
  let landed = 1.0 - smoothstep(0.004, 0.03, found.gap);
  let plastic = primary(found.ball.w) * pit * mix(0.3, 1.0, landed);
  let heap = mix(vec3f(0.3, 0.24, 0.15) * pit, plastic, mix(0.45, 1.0, near));
  let normal = normalize(mix(s.normal, round, landed * mix(0.35, 1.0, near)));
  return Material(heap, vec3f(0.0), 0.3 * near * landed, normal - s.normal);
}

/// Vinyl pads to the waist, each quilted and its own colour; above them a
/// yellow wall with big dots on it behind a black net.
fn netted(s: Surf) -> Material {
  let h = s.p.y;
  if (h < 1.0) {
    let size = vec2f(0.625, 0.5);
    let at = vec2f(s.uv.x, h) / size;
    let f = abs(fract(at) - 0.5) * 2.0;
    let pillow = pow((1.0 - pow(f.x, 4.0)) * (1.0 - pow(f.y, 4.0)), 0.5);
    let button = smoothstep(0.03, 0.012, length((fract(at) - 0.5) * size));
    let sheen = valueNoise(vec2f(s.uv.x, h) * 180.0, 332u);
    let vinyl =
      primary(unitOf(cellHash(vec2i(floor(at)), 333u)))
        * (0.45 + 0.6 * pillow)
        * (0.93 + 0.1 * sheen);
    return embossed(s, polished(vinyl, 0.4), pillow - 0.4 * button, 0.03);
  }
  let rail = max(band(h, 1.04, 0.08), band(h, 2.2, 0.2));
  let row = floor((h - 1.1) / 0.5);
  let cell = vec2f(s.uv.x + 0.45 * row, h - 1.1) / vec2f(0.9, 0.5);
  let spot = inside(length((fract(cell) - 0.5) * vec2f(0.9, 0.5)) - 0.17);
  let word = cellHash(vec2i(floor(cell)), 334u);
  let wall = mix(plaster(s, vec3f(0.6, 0.5, 0.2)), primary(unitOf(word)), spot);
  let mesh = spun(vec2f(s.uv.x, h), 0.7854);
  let cord = repeated(mesh, vec2f(0.055));
  let net = max(stroke(cord.x, 0.007), stroke(cord.y, 0.007));
  let behind = mix(wall * 0.8, vec3f(0.012), net);
  let padded =
    vec3f(0.03, 0.12, 0.45) * (0.8 + 0.3 * valueNoise(
      vec2f(s.uv.x * 4.0, h * 120.0),
      335u,
    ));
  return
    embossed(
      s,
      polished(mix(behind, padded, rail), 0.1 + 0.3 * rail),
      net + 6.0 * rail,
      0.004,
    );
}

/// White tiles scattered with painted dots, the lamps flush in them.
fn dotted(s: Surf) -> Material {
  let tile = tiling(s.uv, 0.625, 0.012, 4u);
  let spot = worley(s.uv * 2.2, 336u);
  let dot = inside(spot.x / 2.2 - 0.05 - 0.07 * spot.y) * step(0.35, spot.y);
  let white = vec3f(0.56, 0.55, 0.5) * (0.92 + 0.08 * tile.y);
  let painted = mix(white, primary(spot.y * 1.5 - 0.5) * 1.2, dot);
  return
    embossed(
      s,
      glowing(mix(vec3f(0.3), painted, tile.x), lampGlow(s, lamps())),
      tile.x,
      0.005,
    );
}

/// A post wrapped in foam, ringed blue and green.
fn wrapped(s: Surf) -> Material {
  let ring = step(0.5, fract(s.p.y / 0.5));
  let seam = band(fract(s.p.y / 0.25) * 0.25, 0.125, 0.01);
  let foam =
    mix(
      vec3f(0.03, 0.14, 0.5),
      vec3f(0.04, 0.36, 0.08),
      ring,
    ) * (1.0 - 0.5 * seam);
  return embossed(s, polished(foam, 0.35), 1.0 - seam, 0.01);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return netted(s);
    }
    case FLOOR, OWNED: {
      return balls(s);
    }
    case CEILING: {
      return dotted(s);
    }
    case TRIM: {
      return wrapped(s);
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,oy,oN,it,oR),ic={name:"Ball pit",air:lL(lR(1709072)),pillar:.035,dark:.02,sound:{footing:"hollow",hum:100,air:.1,echo:.4},decor:[{thing:"slide",perRoom:.9},{thing:"balloon",perRoom:.8},{thing:"mattress",perRoom:.5},{thing:"ladder",perRoom:.4},{thing:"bench",perRoom:.2},{thing:"wall-clock",perRoom:.1},{thing:"mannequin",perRoom:.05}],shader:{...iu,needs:[...iu.needs,oT("ball-pit",{lamp:[1.15,1.08,.94],ambient:[.014,.013,.011],grid:2,panel:[.625,.625],stutter:0,visibility:60,exposure:1.05,glow:.14,fringe:.004,vignette:.3,noise:.012})]}},ih=(0,ey.K)("cube/entities/theme/leisure/casino/config/casino",`
/// A carpet of ribbons that never run straight, a rosette where they would
/// cross, in purple, teal, crimson and gold.
fn swirled(s: Surf) -> Material {
  let warp =
    vec2f(fbm(s.uv * 0.9, 340u, 3), fbm(s.uv * 0.9 + 5.0, 341u, 3)) - 0.5;
  let p = s.uv + warp * 1.3;
  let ribbon = sin(p.x * 8.0 + 3.0 * sin(p.y * 2.3));
  let edge = 1.0 - smoothstep(0.08, 0.16, abs(abs(ribbon) - 0.55));
  let leaf = repeated(p, vec2f(0.4, 0.3));
  let sprig =
    inside(length(vec2f(leaf.x, leaf.y * 2.2)) - 0.07) * step(abs(ribbon), 0.4);
  let rose = repeated(s.uv, vec2f(1.25));
  let r = length(rose);
  let a = atan2(rose.y, rose.x);
  let petal = r - (0.22 + 0.07 * cos(a * 8.0));
  let pile = valueNoise(s.uv * 240.0, 11u);
  var colour =
    mix(
      vec3f(0.07, 0.012, 0.1),
      vec3f(0.015, 0.14, 0.14),
      step(0.55, abs(ribbon)),
    );
  colour = mix(colour, vec3f(0.4, 0.24, 0.03), max(edge, sprig));
  colour = mix(colour, vec3f(0.3, 0.012, 0.03), inside(petal));
  colour =
    mix(
      colour,
      vec3f(0.4, 0.24, 0.03),
      max(stroke(petal, 0.03), inside(r - 0.06)),
    );
  let worn = 0.55 + 0.25 * fbm(s.uv * 0.45, 5u, 3);
  return embossed(s, matte(colour * (0.72 + 0.4 * pile) * worn), pile, 0.0015);
}

/// How bright the bulb at \`at\` metres from its row is: one in four lit,
/// the lit one moving \`way\` along the row.
fn bulbs(along: f32, up: f32, way: i32, time: f32, salt: u32) -> f32 {
  let pitch = 0.14;
  let index = i32(floor(along / pitch));
  let turn = ((index * way + i32(time * 7.0)) % 4 + 4) % 4;
  let dead = step(unitOf(hashOf(bitcast<u32>(index), salt)), 0.06);
  let bulb = inside(length(vec2f(spaced(along, pitch), up)) - 0.026);
  return bulb * mix(select(0.12, 1.0, turn == 0), 0.0, dead);
}

/// Burgundy lacquer in gilt frames over a dark dado, and a row of bulbs at
/// the head of the wall and at the waist, chasing opposite ways.
fn gilded(s: Surf) -> Material {
  let h = s.p.y;
  let bay = spaced(s.uv.x, 1.25);
  let upper = vec2f(bay, h - 1.52);
  let lower = vec2f(bay, h - 0.5);
  let frame =
    max(
      stroke(roundBox(upper, vec2f(0.5, 0.42), 0.06), 0.03),
      stroke(roundBox(lower, vec2f(0.5, 0.3), 0.0), 0.025),
    ) * uncut(s, 1.25);
  let sheen = fbm(vec2f(s.uv.x, h) * 3.0, 342u, 3);
  let lacquer =
    mix(
      vec3f(0.1, 0.008, 0.018),
      vec3f(0.03, 0.006, 0.01),
      1.0 - smoothstep(0.92, 0.924, h),
    ) * (0.8 + 0.4 * sheen);
  let gilt =
    vec3f(0.5, 0.31, 0.06) * (0.7 + 0.5 * valueNoise(
      vec2f(s.uv.x, h) * 80.0,
      343u,
    ));
  let rail =
    max(max(band(h, 0.95, 0.1), band(h, 2.14, 0.12)), band(h, 0.05, 0.1));
  let lit =
    bulbs(s.uv.x, h - 2.14, 1, s.time, 344u) + bulbs(
      s.uv.x + 0.07,
      h - 0.95,
      -1,
      s.time,
      345u,
    );
  let warm = vec3f(1.0, 0.62, 0.22);
  let halo = exp(-abs(h - 2.14) * 9.0) + exp(-abs(h - 0.95) * 9.0);
  let albedo = mix(mix(lacquer, gilt, frame), gilt * 0.5, rail);
  let wall =
    Material(
      albedo,
      warm * (7.0 * lit) + albedo * warm * (0.8 * halo),
      mix(0.75, 0.55, max(frame, rail)),
      vec3f(0.0),
    );
  return embossed(s, wall, 2.0 * frame + 3.0 * rail + 0.1 * sheen, 0.005);
}

/// Squares of gold mirror in dark beading, a downlight in every third.
fn mirrored(s: Surf) -> Material {
  let pane = tiling(s.uv, 0.625, 0.03, 346u);
  let ripple = fbm(s.uv * 3.0 + pane.y * 20.0, 347u, 3);
  let q = repeated(s.uv, vec2f(0.625));
  let lozenge = stroke(abs(q.x) + abs(q.y) - 0.2, 0.012);
  let boss = inside(length(q) - 0.035);
  let gold =
    vec3f(0.2, 0.12, 0.025)
      * (0.6 + 0.6 * ripple)
      * (1.0 + 1.2 * max(lozenge, boss));
  let ceiling =
    Material(
      mix(vec3f(0.02, 0.012, 0.01), gold, pane.x),
      lampGlow(s, lamps()),
      0.6 * pane.x,
      vec3f(0.0),
    );
  return
    embossed(
      s,
      ceiling,
      pane.x + 0.6 * ripple + 2.0 * max(lozenge, boss),
      0.006,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return gilded(s);
    }
    case FLOOR, OWNED: {
      return swirled(s);
    }
    case CEILING: {
      return mirrored(s);
    }
    case TRIM: {
      let flute = 0.5 + 0.5 * cos(s.uv.x * 126.0);
      return
        embossed(
          s,
          polished(vec3f(0.035, 0.008, 0.012) * (0.6 + 0.6 * flute), 0.8),
          flute,
          0.004,
        );
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,oy,oN,it,oR),id={name:"Gaming floor",air:lL(lR(1050120)),pillar:.03,dark:.02,sound:{footing:"carpet",hum:60,air:.2,echo:.5},decor:[{thing:"arcade-cabinet",perRoom:2},{thing:"armchair",perRoom:.8},{thing:"potted-plant",perRoom:.4},{thing:"floor-lamp",perRoom:.3},{thing:"mirror",perRoom:.4},{thing:"bin",perRoom:.2},{thing:"payphone",perRoom:.15}],shader:{...ih,needs:[...ih.needs,oT("casino",{lamp:[.75,.5,.26],ambient:[.008,.004,.004],grid:3,panel:[.2,.2],stutter:0,visibility:45,exposure:1.2,glow:.32,fringe:.006,vignette:.42,noise:.018})]}},im=(0,ey.K)("cube/entities/theme/leisure/cinema-corridor/config/cinema-corridor",`
/// Deep red pile woven with gold rings that overlap, a gold lozenge in the
/// middle of each.
fn ringed(s: Surf) -> Material {
  let pitch = vec2f(0.3);
  let a = repeated(s.uv, pitch);
  let b = repeated(s.uv + 0.15, pitch);
  let rings =
    max(stroke(length(a) - 0.142, 0.01), stroke(length(b) - 0.142, 0.01));
  let lozenge = inside(abs(b.x) + abs(b.y) - 0.035);
  let pile = valueNoise(s.uv * 240.0, 11u);
  let red = carpet(s, vec3f(0.1, 0.008, 0.012));
  let gold =
    vec3f(0.22, 0.12, 0.02)
      * (0.6 + 0.5 * pile)
      * (0.8 + 0.3 * fbm(s.uv * 0.45, 5u, 3));
  let woven = mix(red, gold, max(rings, lozenge));
  return embossed(s, matte(woven), pile + 0.6 * max(rings, lozenge), 0.002);
}

/// Where the wall lights hang: metres along from either end of a wall, far
/// enough in that the one beside a doorway clears its frame, and metres up.
const SCONCE = vec2f(ROOM.x - DOORWAY_AT + 0.3, 1.7);

/// The wash a wall light at \`at\` throws up and down the wall, 0 to 1.
fn sconceWash(at: vec2f) -> f32 {
  let spread = 0.06 + 0.3 * abs(at.y);
  return exp(-at.x * at.x / (spread * spread)) * exp(-abs(at.y) * 1.7);
}

/// Pleated velvet over a walnut dado with a brass rail, a wall light either
/// end of the wall and a strip of light where it meets the carpet.
fn draped(s: Surf) -> Material {
  let h = s.p.y;
  let fold = 0.5 + 0.5 * sin(s.uv.x * 57.0 + 1.4 * sin(h * 1.3 + s.uv.x * 3.0));
  let nap = valueNoise(vec2f(s.uv.x * 300.0, h * 40.0), 253u);
  let velvet =
    vec3f(0.09, 0.007, 0.016) * (0.3 + 0.8 * fold) * (0.8 + 0.35 * nap);
  let grain = fbm(vec2f(s.uv.x * 3.0, h * 60.0), 254u, 3);
  let walnut = vec3f(0.09, 0.04, 0.018) * (0.6 + 0.7 * grain);
  let dado = 1.0 - smoothstep(0.85, 0.854, h);
  let rail = band(h, 0.87, 0.035);
  let brass = vec3f(0.55, 0.36, 0.08);
  let strip = band(h, 0.045, 0.014);
  let warm = vec3f(1.0, 0.55, 0.2);
  let run = alongWall(s);
  let near = vec2f(abs(min(run, ROOM.x - run) - SCONCE.x), h - SCONCE.y);
  let shade = inside(roundBox(near, vec2f(0.06, 0.09), 0.02));
  var albedo = mix(mix(velvet, walnut, dado), brass, max(rail, shade));
  let wash = sconceWash(near) * 3.0 + exp(-max(h - 0.045, 0.0) * 9.0) * 1.2;
  let glow = warm * (5.0 * strip + 2.5 * shade) + albedo * warm * wash;
  let wall =
    Material(albedo, glow, mix(mix(0.02, 0.45, dado), 0.8, rail), vec3f(0.0));
  return
    embossed(
      s,
      wall,
      mix(fold * 4.0, 1.0 + grain * 0.2, dado) + 3.0 * rail + 12.0 * shade,
      0.004,
    );
}

/// Black acoustic tiles, a small downlight let into each third of the room.
fn blacked(s: Surf) -> Material {
  let tile = tiling(s.uv, 0.625, 0.012, 4u);
  let felt = valueNoise(s.uv * 90.0, 255u);
  let black =
    vec3f(0.022, 0.018, 0.017) * (0.7 + 0.5 * felt) * (0.9 + 0.1 * tile.y);
  return
    embossed(
      s,
      glowing(mix(vec3f(0.008), black, tile.x), lampGlow(s, lamps())),
      tile.x + 0.3 * felt,
      0.004,
    );
}

fn fluted(s: Surf) -> Material {
  let flute = 0.5 + 0.5 * cos(s.uv.x * 157.0);
  let cap = band(s.p.y, 0.1, 0.2) + band(s.p.y, ROOM.y - 0.1, 0.2);
  let brass = vec3f(0.3, 0.17, 0.035) * (0.4 + 0.7 * flute);
  return
    embossed(s, polished(brass, 0.75), flute * (1.0 - cap) + 2.0 * cap, 0.004);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return draped(s);
    }
    case FLOOR, OWNED: {
      return ringed(s);
    }
    case CEILING: {
      return blacked(s);
    }
    case TRIM: {
      return fluted(s);
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,oy,oN,it,oR),ip={name:"Cinema corridor",air:lL(lR(787716)),pillar:.03,dark:.08,sound:{footing:"carpet",hum:50,air:.1,echo:.35},decor:[{thing:"curtain",perRoom:.8},{thing:"exit-sign",perRoom:.5},{thing:"armchair",perRoom:.4},{thing:"bin",perRoom:.3},{thing:"vending-machine",perRoom:.15},{thing:"floor-lamp",perRoom:.15}],shader:{...im,needs:[...im.needs,oT("cinema-corridor",{lamp:[.55,.32,.15],ambient:[.006,.003,.002],grid:3,panel:[.13,.13],stutter:.05,visibility:40,exposure:1.25,glow:.3,fringe:.005,vignette:.45,noise:.022})]}},iv=(0,ey.K)("cube/entities/theme/leisure/glow-golf/config/glow-golf",`
const KERB_ORANGE = vec3f(1.0, 0.3, 0.02);
const UNLIT_BLACK = vec3f(0.006, 0.005, 0.012);

fn lamps() -> Lamps {
  return
    Lamps(
      vec3f(0.34, 0.1, 1.1),
      vec3f(0.004, 0.002, 0.012),
      2,
      vec2f(0.1, 1.2),
      0.05,
    );
}

fn dayglo(u: f32) -> vec3f {
  return
    oneOf(
      u,
      vec3f(1.0, 0.05, 0.5),
      vec3f(0.05, 0.8, 1.0),
      vec3f(1.0, 0.75, 0.03),
      vec3f(0.35, 1.0, 0.1),
    );
}

/// Turf: a fairway winding between orange kerbs, a cup in it now and then
/// with a white ring round it, rough either side.
fn turf(s: Surf) -> Material {
  let blade = valueNoise(s.uv * 300.0, 321u);
  let lie = fbm(s.uv * 0.4, 322u, 3) - 0.5;
  let fairway = inside(abs(lie) - 0.05);
  let kerb = stroke(abs(lie) - 0.058, 0.012);
  let spot = worley(s.uv * 0.45, 323u);
  let cup = inside(spot.x / 0.45 - 0.054) * fairway;
  let ring = stroke(spot.x / 0.45 - 0.16, 0.02) * fairway;
  var colour =
    mix(
      vec3f(0.012, 0.016, 0.03),
      vec3f(0.07, 0.5, 0.08),
      fairway,
    ) * (0.6 + 0.6 * blade);
  colour = mix(colour, KERB_ORANGE, kerb);
  colour = mix(colour, vec3f(0.6, 0.62, 0.7), ring);
  colour = mix(colour, vec3f(0.0), cup);
  return embossed(s, matte(colour), blade + 6.0 * kerb - 8.0 * cup, 0.002);
}

/// One thing of the night sky, painted about the middle of its cell.
fn body(p: vec2f, which: f32) -> f32 {
  let r = length(p);
  let a = atan2(p.y, p.x);
  if (which < 1.0) {
    let ringed =
      stroke(
        length(vec2f(p.x + p.y * 0.3, (p.y - p.x * 0.3) * 3.2)) - 0.33,
        0.035,
      );
    return
      max(
        inside(r - 0.19) * (0.55 + 0.45 * step(
          0.0,
          sin(p.y * 46.0 + 2.0 * p.x),
        )),
        ringed,
      );
  }
  if (which < 2.0) {
    return inside(r - (0.07 + 0.09 * pow(abs(cos(a * 2.5)), 3.0)));
  }
  if (which < 3.0) {
    return
      stroke(fract(log(max(r, 0.01)) * 1.3 + a / 6.2832) - 0.5, 0.3) * inside(
        r - 0.3,
      ) + inside(r - 0.04);
  }
  if (which < 4.0) {
    return
      inside(r - 0.18) * (1.0 - inside(length(p - vec2f(0.08, 0.04)) - 0.16));
  }
  let tail =
    inside(abs(p.y + p.x * 0.4) - 0.045 * smoothstep(0.35, -0.1, p.x))
      * step(-0.1, p.x)
      * step(p.x, 0.35);
  return max(inside(length(p + vec2f(0.1, -0.04)) - 0.06), 0.6 * tail);
}

/// A black wall with planets, stars, galaxies, moons and comets on it, and
/// a spatter of small stars between.
fn cosmos(s: Surf) -> Material {
  let size = vec2f(1.25, 1.1);
  let at = vec2f(s.uv.x, s.p.y + 0.2) / size;
  let word = cellHash(vec2i(floor(at)), 324u);
  let p = spun((fract(at) - 0.5) * size, (unitOf(word) - 0.5) * 0.9);
  let shape =
    body(p, unitOf(mix32(word)) * 6.0)
      * step(unitOf(mix32(word)), 0.84)
      * uncut(s, size.x);
  let star = worley(vec2f(s.uv.x, s.p.y) * 14.0, 325u);
  let spatter =
    inside(star.x / 14.0 - 0.003 - 0.007 * star.y * star.y) * step(
      0.72,
      star.y,
    );
  let brush = 0.75 + 0.35 * valueNoise(vec2f(s.uv.x, s.p.y) * 60.0, 326u);
  let paint =
    dayglo(unitOf(mix32(word ^ 0x11u))) * shape * brush + dayglo(
      star.y * 3.0 - 2.0,
    )
      * spatter
      * (1.0 - shape);
  let kerb = band(s.p.y, 0.06, 0.12);
  return polished(mix(UNLIT_BLACK + 0.6 * paint, KERB_ORANGE, kerb), 0.1);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return cosmos(s);
    }
    case FLOOR, OWNED: {
      return turf(s);
    }
    case CEILING: {
      let star = worley(s.uv * 10.0, 327u);
      let spatter =
        inside(star.x / 10.0 - 0.004 - 0.008 * star.y * star.y) * step(
          0.8,
          star.y,
        );
      return
        glowing(
          UNLIT_BLACK + 0.6 * dayglo(star.y * 4.0 - 3.0) * spatter,
          lampGlow(s, lamps()),
        );
    }
    case TRIM: {
      let stripe = step(0.5, fract(s.p.y / 0.3));
      return polished(mix(vec3f(0.01), KERB_ORANGE, stripe), 0.3);
    }
    default: {
      return stuff(s);
    }
  }
}

/// The room under black light: what little the tubes show of it, and every
/// vivid paint shining back far more than it was given.
fn themeLight(s: Surf, m: Material) -> vec3f {
  let lit = roomLight(s, m, lamps());
  let reach = lampReach(s, normalize(s.normal + m.relief), 0.0, lamps());
  let top = max(m.albedo.r, max(m.albedo.g, m.albedo.b));
  let vivid =
    (top - min(m.albedo.r, min(m.albedo.g, m.albedo.b))) / max(top, 0.001);
  let shine =
    m.albedo * (vivid
      * vivid
      * (reach.x + 0.5 * reach.z)
      * 2.6
      * cornerShade(s));
  return haze(lit + shine, s, AIR, 45.0);
}

fn themeLens(l: Lens) -> vec3f {
  let seen = through(l, 0.45, 0.007) * 1.5;
  return tonemap(seen) * vignette(l, 0.45) + grain(l) * 0.02;
}
`,ox,sI.f,oy,oN,oR,oM,it),ig=lL(lR(328206)),ib=(0,ey.K)("cube/entities/theme/leisure/gymnasium/config/gymnasium",`
/// Maple strip under varnish, and over it the courts of several games,
/// every room marked out the same.
fn court(s: Surf) -> Material {
  let board = slabs(s.uv.yx, vec2f(1.4, 0.057), 0.0012, 231u, 0.37);
  let grain = fbm(vec2f(s.uv.y * 3.0, s.uv.x * 90.0) + board.y * 30.0, 232u, 3);
  let near = fading(s, 50.0);
  let maple =
    vec3f(0.5, 0.32, 0.15)
      * (0.82 + 0.22 * board.y)
      * (0.8 + 0.3 * mix(0.5, grain, near));
  let q = fract(s.uv / ROOM.xz) * ROOM.xz;
  let white =
    max(
      stroke(q.x - 0.5, 0.05),
      stroke(length(q - vec2f(2.5, 2.5)) - 0.9, 0.05),
    );
  let red =
    max(
      stroke(length(q - vec2f(2.5, 2.5)) - 1.8, 0.05),
      stroke(q.y - 2.5, 0.05),
    );
  let arc = min(length(q - vec2f(2.5, 0.0)), length(q - vec2f(2.5, 5.0))) - 2.2;
  let yellow = max(stroke(arc, 0.04), stroke(q.x - 3.9, 0.04));
  let blue =
    max(
      stroke(roundBox(q - vec2f(2.5, 4.3), vec2f(0.9, 0.7), 0.0), 0.05),
      stroke(q.y - 1.2, 0.05),
    );
  let green = stroke(roundBox(q - vec2f(1.6, 2.5), vec2f(1.3, 2.2), 0.0), 0.04);
  let worn = 0.55 + 0.45 * fbm(s.uv * 1.1, 233u, 3);
  var colour = mix(maple, vec3f(0.03, 0.2, 0.08), green * worn);
  colour = mix(colour, vec3f(0.03, 0.09, 0.33), blue * worn);
  colour = mix(colour, vec3f(0.55, 0.42, 0.04), yellow * worn);
  colour = mix(colour, vec3f(0.42, 0.03, 0.025), red * worn);
  colour = mix(colour, vec3f(0.6, 0.6, 0.56), white * worn);
  let scuff = smoothstep(0.55, 0.8, fbm(s.uv * 1.7, 234u, 3));
  // Joints and grain finer than a pixel would shimmer: they fade with distance.
  let joint = mix(1.0, board.x, near);
  let floor = polished(colour * mix(0.45, 1.0, joint), 0.06 - 0.03 * scuff);
  return
    embossed(
      s,
      floor,
      2.0 * fbm(s.uv * 2.4, 235u, 3) + 0.3 * fbm(s.uv * 11.0, 230u, 2),
      0.003,
    );
}

/// Pine boards to shoulder height under a rail, painted block above.
fn boarded(s: Surf) -> Material {
  let h = s.p.y;
  let plank = slabs(vec2f(h, s.uv.x), vec2f(4.0, 0.09), 0.003, 236u, 0.0);
  let grain = fbm(vec2f(s.uv.x * 70.0, h * 2.0) + plank.y * 20.0, 237u, 3);
  let knot =
    smoothstep(0.045, 0.0, worley(vec2f(s.uv.x * 6.0, h * 1.5), 238u).x);
  let pine =
    vec3f(0.47, 0.27, 0.09)
      * (0.8 + 0.25 * plank.y)
      * (0.72 + 0.4 * grain)
      * (1.0 - 0.6 * knot);
  let block = slabs(s.uv, vec2f(0.4, 0.2), 0.012, 239u, 0.5);
  let pores = valueNoise(s.uv * 120.0, 240u);
  let paint =
    plaster(s, vec3f(0.5, 0.52, 0.4))
      * (0.9 + 0.1 * pores)
      * mix(0.7, 1.0, block.x);
  let low = 1.0 - smoothstep(1.4, 1.404, h);
  let rail = band(h, 1.43, 0.07);
  let skirt = 1.0 - smoothstep(0.12, 0.124, h);
  let wood =
    mix(
      pine * mix(0.4, 1.0, plank.x),
      vec3f(0.16, 0.08, 0.03) * (0.7 + 0.5 * grain),
      max(rail, skirt),
    );
  let wall =
    polished(mix(paint, wood, max(low, rail)), mix(0.3, 0.6, max(low, rail)));
  let height =
    mix(
      block.x + 0.15 * pores,
      plank.x + 0.3 * grain + 3.0 * max(rail, skirt),
      max(low, rail),
    );
  return embossed(s, wall, height, 0.003);
}

/// Wood-wool panels between steel purlins, the lamps behind wire.
fn caged(s: Surf) -> Material {
  let panel = tiling(s.uv, 1.25, 0.02, 241u);
  let strand = worley(s.uv * vec2f(60.0, 22.0), 242u).x;
  let wool =
    vec3f(0.5, 0.47, 0.38) * (0.6 + 0.5 * strand) * (0.92 + 0.08 * panel.y);
  let purlin = band(fract(s.uv.x / 2.5) * 2.5, 1.25, 0.14);
  let steel = vec3f(0.1, 0.16, 0.2);
  let wire = repeated(s.uv, vec2f(0.07));
  let cage = 1.0 - 0.75 * max(stroke(wire.x, 0.008), stroke(wire.y, 0.008));
  let albedo =
    mix(mix(vec3f(0.1), wool, panel.x), steel, purlin) * (1.0 - 0.25 * damp(s));
  let ceiling =
    Material(albedo, lampGlow(s, lamps()) * cage, 0.4 * purlin, vec3f(0.0));
  return
    embossed(
      s,
      ceiling,
      0.4 * strand * (1.0 - purlin) + panel.x - 3.0 * purlin,
      0.006,
    );
}

/// A post padded in blue to above head height.
fn padded(s: Surf) -> Material {
  let pad = 1.0 - smoothstep(1.8, 1.804, s.p.y);
  let seam = band(fract(s.p.y / 0.6) * 0.6, 0.3, 0.008);
  let vinyl =
    vec3f(0.03, 0.1, 0.32)
      * (0.9 + 0.2 * valueNoise(s.uv * 150.0, 243u))
      * (1.0 - 0.5 * seam);
  let post =
    polished(mix(vec3f(0.3, 0.31, 0.3), vinyl, pad), mix(0.5, 0.35, pad));
  return embossed(s, post, pad * (1.0 - seam), 0.006);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return boarded(s);
    }
    case FLOOR, OWNED: {
      return court(s);
    }
    case CEILING: {
      return caged(s);
    }
    case TRIM: {
      return padded(s);
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,oy,oN,it,oR),iw={name:"Gymnasium",air:lL(lR(1446411)),pillar:.03,dark:.03,sound:{footing:"wood",hum:100,air:.12,echo:2.6},decor:[{thing:"bench",perRoom:1},{thing:"chair-stack",perRoom:.5},{thing:"ladder",perRoom:.3},{thing:"traffic-cone",perRoom:.8},{thing:"mattress",perRoom:.4},{thing:"wall-clock",perRoom:.2},{thing:"fire-extinguisher",perRoom:.2}],shader:{...ib,needs:[...ib.needs,oT("gymnasium",{lamp:[1.55,1.42,1.15],ambient:[.012,.011,.009],grid:2,panel:[.7,.7],stutter:.04,visibility:60,exposure:1,glow:.12,fringe:.004,vignette:.32,noise:.012})]}},ix=(0,ey.K)("cube/entities/theme/leisure/ice-rink/config/ice-rink",`
/// The arcs skates leave: each lattice cell a turn round its own point.
fn cut(uv: vec2f, scale: f32, salt: u32) -> f32 {
  let turn = worley(uv * scale, salt);
  return stroke(turn.x / scale - (0.12 + 0.3 * turn.y) / scale, 0.004);
}

/// Ice over the lines of a hockey rink, clouded where it froze fast and
/// scored where it was skated.
fn ice(s: Surf) -> Material {
  let q = fract(s.uv / ROOM.xz) * ROOM.xz;
  let mid = q - ROOM.xz * 0.5;
  let goalmouth =
    min(length(q - vec2f(2.5, 0.0)), length(q - vec2f(2.5, 5.0))) - 0.95;
  let red =
    max(
      max(stroke(mid.x, 0.3), stroke(length(mid) - 1.5, 0.06)),
      stroke(goalmouth, 0.05),
    );
  let blue = max(stroke(q.y - 4.1, 0.3), inside(length(mid) - 0.16));
  let crease = inside(goalmouth);
  let frost = fbm(s.uv * 1.3, 303u, 4);
  let clear = vec3f(0.5, 0.58, 0.62) * (0.8 + 0.35 * frost);
  var colour = mix(clear, vec3f(0.3, 0.5, 0.66), 0.5 * crease);
  colour = mix(colour, vec3f(0.03, 0.1, 0.45), 0.8 * blue);
  colour = mix(colour, vec3f(0.5, 0.03, 0.04), 0.8 * red);
  let cuts =
    max(
      max(cut(s.uv, 0.9, 304u), cut(s.uv + 3.3, 1.7, 305u)),
      cut(s.uv + 7.1, 0.45, 306u),
    );
  let snow = smoothstep(0.55, 0.9, fbm(s.uv * 3.0, 307u, 3));
  let scored =
    mix(colour, vec3f(0.66, 0.7, 0.72), max(0.75 * cuts, 0.5 * snow));
  let sheet = polished(scored, 0.72 * (1.0 - 0.6 * snow) * (1.0 - 0.7 * cuts));
  return
    embossed(
      s,
      sheet,
      2.0 * fbm(s.uv * 2.2, 308u, 3) - 0.6 * cuts + 0.5 * snow,
      0.003,
    );
}

/// Rows of seats in the dark, as far behind the glass as \`at\` was taken.
fn seats(at: vec2f) -> vec3f {
  let row = floor((at.y - 0.4) / 0.42);
  let seat =
    vec2f(fract(at.x / 0.5) - 0.5, fract((at.y - 0.4) / 0.42) - 0.45) * vec2f(
      0.5,
      0.42,
    );
  let back = inside(roundBox(seat, vec2f(0.2, 0.15), 0.06)) * step(0.0, row);
  let word =
    hashOf(bitcast<u32>(i32(floor(at.x / 0.5))), bitcast<u32>(i32(row)));
  let shell =
    mix(
      vec3f(0.012, 0.02, 0.06),
      vec3f(0.05, 0.012, 0.012),
      step(0.93, unitOf(word)),
    );
  return shell * back * exp(-max(row, 0.0) * 0.22);
}

/// White boards with a yellow kick plate and a blue rail, blocks of colour
/// where the sponsors went, and above the rail glass onto the stands.
fn boards(s: Surf) -> Material {
  let h = s.p.y;
  let bay = 2.5;
  let along = fract(s.uv.x / bay) * bay;
  let word = hashOf(bitcast<u32>(i32(floor(s.uv.x / bay))), 309u);
  if (h > 1.13) {
    let post = 1.0 - stroke(spaced(s.uv.x, 1.25), 1.21);
    let haze =
      0.012 + 0.03 * smoothstep(
        0.5,
        0.8,
        fbm(vec2f(s.uv.x, h) * 2.0, s.seed ^ 0x31u, 4),
      );
    let pane =
      Material(vec3f(haze), seats(behind(s, 3.0)) * 2.0, 0.94, vec3f(0.0));
    let metal = polished(vec3f(0.3, 0.31, 0.32), 0.5);
    if (post > 0.5) {
      return embossed(s, metal, 1.0, 0.02);
    }
    return pane;
  }
  let scuff = worley(vec2f(s.uv.x, h) * 7.0, 310u);
  let puck =
    smoothstep(0.03, 0.0, abs(scuff.x - 0.2))
      * step(0.6, scuff.y)
      * exp(-h / 0.5);
  let white =
    vec3f(0.6, 0.61, 0.6) * (0.92 + 0.08 * valueNoise(
      vec2f(s.uv.x * 3.0, h * 90.0),
      311u,
    ));
  let advert =
    inside(roundBox(vec2f(along - bay * 0.5, h - 0.63), vec2f(0.85, 0.27), 0.0))
      * step(0.4, unitOf(word))
      * uncut(s, bay);
  let ground =
    oneOf(
      unitOf(mix32(word)),
      vec3f(0.45, 0.03, 0.03),
      vec3f(0.03, 0.12, 0.4),
      vec3f(0.55, 0.42, 0.03),
      vec3f(0.03, 0.25, 0.12),
    );
  let emblem =
    max(
      inside(length(vec2f(along - bay * 0.5 + 0.5, h - 0.63)) - 0.14),
      inside(
        roundBox(
          vec2f(along - bay * 0.5 - 0.2, h - 0.63),
          vec2f(0.35, 0.05),
          0.0,
        ),
      ),
    );
  var colour = mix(white, mix(ground, vec3f(0.6), emblem), advert);
  colour = mix(colour, vec3f(0.015), 0.8 * puck);
  let seam = stroke(along - 0.002, 0.008);
  let kick = 1.0 - smoothstep(0.2, 0.204, h);
  let rail = smoothstep(1.06, 1.064, h);
  colour =
    mix(
      mix(colour, vec3f(0.6, 0.44, 0.03), kick),
      vec3f(0.03, 0.09, 0.34),
      rail,
    ) * (1.0 - 0.6 * seam);
  return
    embossed(
      s,
      polished(colour, 0.4 + 0.2 * rail),
      2.0 * rail + kick - seam - 0.5 * puck,
      0.006,
    );
}

/// A dark steel deck on trusses, the lamps hung in the squares between.
fn trussed(s: Surf) -> Material {
  let rib = smoothstep(0.25, 0.4, abs(fract(s.uv.y / 0.18) - 0.5));
  let web = repeated(s.uv, vec2f(2.5));
  let chord = max(stroke(web.x, 0.1), stroke(web.y, 0.1));
  let lace = stroke(abs(web.x) - abs(web.y), 0.03) * (1.0 - chord);
  let deck = vec3f(0.035, 0.045, 0.06) * (0.6 + 0.5 * rib);
  let steel = vec3f(0.11, 0.12, 0.13);
  let ceiling =
    glowing(mix(deck, steel, max(chord, lace)), lampGlow(s, lamps()));
  return embossed(s, ceiling, rib - 4.0 * chord - 2.0 * lace, 0.012);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return boards(s);
    }
    case FLOOR, OWNED: {
      return ice(s);
    }
    case CEILING: {
      return trussed(s);
    }
    case TRIM: {
      let pad = band(s.p.y, 0.6, 1.2);
      return
        polished(mix(vec3f(0.5, 0.5, 0.5), vec3f(0.45, 0.03, 0.03), pad), 0.4);
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,oy,oN,it,oR),iy={name:"Ice rink",air:lL(lR(2502196)),pillar:.02,dark:.05,sound:{footing:"tile",hum:120,air:.4,echo:2.8},decor:[{thing:"bench",perRoom:.8},{thing:"traffic-cone",perRoom:.6},{thing:"wall-clock",perRoom:.2},{thing:"bin",perRoom:.2},{thing:"wet-floor-sign",perRoom:.2},{thing:"vending-machine",perRoom:.1}],shader:{...ix,needs:[...ix.needs,oT("ice-rink",{lamp:[1.2,1.33,1.46],ambient:[.012,.015,.018],grid:2,panel:[.45,.45],stutter:.02,visibility:34,exposure:1,glow:.22,fringe:.004,vignette:.3,noise:.012})]}},ik=(0,ey.K)("cube/entities/theme/leisure/indoor-pool/config/indoor-pool",`
fn lamps() -> Lamps {
  return
    Lamps(
      vec3f(1.05, 1.22, 1.22),
      vec3f(0.008, 0.013, 0.014),
      2,
      vec2f(1.0, 1.0),
      0.05,
    );
}

/// The water's height at a point of its surface, 0 to about 1.5.
fn ripple(p: vec2f, t: f32) -> f32 {
  return
    fbm(p * 1.5 + vec2f(t * 0.21, t * 0.13), 211u, 3) + 0.5 * fbm(
      p * 4.3 - vec2f(t * 0.3, -t * 0.17),
      215u,
      2,
    );
}

/// The pool's floor seen through a hand's depth of moving water.
fn water(s: Surf) -> Material {
  let depth = 0.3;
  let bent = refract(s.view, vec3f(0.0, 1.0, 0.0), 0.75);
  let sink = max(-bent.y, 0.2);
  let wobble =
    vec2f(
      valueNoise(s.uv * 5.0 + s.time * 0.4, 216u),
      valueNoise(s.uv * 5.0 - s.time * 0.35, 217u),
    ) - 0.5;
  let at = s.uv + bent.xz / sink * depth + wobble * 0.05;
  let tile = tiling(at, 0.1, 0.008, 212u);
  let lane = band(fract(at.x / 2.5) * 2.5, 1.25, 0.2);
  let pale = vec3f(0.5, 0.63, 0.62) * (0.9 + 0.1 * tile.y);
  let laid =
    mix(
      vec3f(0.2, 0.26, 0.27),
      mix(pale, vec3f(0.015, 0.04, 0.11), lane),
      tile.x,
    );
  let lit = laid * (0.7 + 1.3 * caustics(at, s.time));
  let seen = lit * exp(-(depth / sink) * vec3f(1.5, 0.3, 0.22));
  return embossed(s, polished(seen, 0.92), ripple(s.uv, s.time), 0.022);
}

fn tiled(s: Surf, size: f32) -> Material {
  let tile = tiling(s.uv, size, 0.006, 213u);
  let h = s.p.y;
  let upright = abs(s.normal.y) < 0.5;
  let stripe = select(0.0, band(h, 1.25, 0.2) + band(h, 0.05, 0.1), upright);
  let white = vec3f(0.6, 0.65, 0.63) * (0.88 + 0.12 * tile.y);
  let blue = vec3f(0.025, 0.15, 0.3) * (0.7 + 0.5 * tile.y);
  let scale =
    select(
      0.0,
      exp(-h / 0.14) * fbm(vec2f(s.uv.x * 6.0, h * 2.0), 214u, 3),
      upright,
    );
  let grout = vec3f(0.3, 0.33, 0.31) * (1.0 - 0.6 * damp(s));
  let glazed =
    mix(
      mix(white, blue, clamp(stripe, 0.0, 1.0)),
      vec3f(0.45, 0.4, 0.28),
      0.7 * scale,
    );
  let wall = polished(mix(grout, glazed, tile.x), 0.8 * tile.x * (1.0 - scale));
  return embossed(s, wall, tile.x * (1.0 + 0.4 * tile.y), 0.002);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL, TRIM: {
      return tiled(s, 0.1);
    }
    case FLOOR, OWNED: {
      return water(s);
    }
    case CEILING: {
      let m = tiled(s, 0.2);
      return Material(m.albedo, lampGlow(s, lamps()), m.gloss * 0.4, m.relief);
    }
    default: {
      return stuff(s);
    }
  }
}

fn themeLight(s: Surf, m: Material) -> vec3f {
  var colour = roomLight(s, m, lamps());
  if (s.kind == WALL || s.kind == TRIM || s.kind == CEILING) {
    let up = s.kind == CEILING;
    let air = lampReach(s, s.normal, 0.0, lamps()).z;
    let at = select(vec2f(s.uv.x, s.p.y * 1.4), s.uv * 0.8, up);
    let fall = select(exp(-s.p.y / 0.9), 0.22, up);
    colour +=
      m.albedo * lamps().colour * (air * fall * 0.55 * caustics(at, s.time));
  }
  return haze(colour, s, AIR, 32.0);
}

fn themeLens(l: Lens) -> vec3f {
  let seen = through(l, 0.2, 0.005) * 1.05;
  return tonemap(seen) * vignette(l, 0.3) + grain(l) * 0.012;
}
`,ox,sI.f,oy,oN,oR,oM,it),iM=lL(lR(1715246)),iS=(0,ey.K)("cube/entities/theme/leisure/mall-atrium/config/mall-atrium",`
fn stone(uv: vec2f, own: f32) -> vec3f {
  let cloud = fbm(uv * 1.3 + own * 17.0, 246u, 3);
  let vein =
    1.0 - smoothstep(
      0.0,
      0.07,
      abs(fbm(uv * 2.2 + cloud * 1.6 + own * 31.0, 247u, 4) - 0.5),
    );
  return
    mix(
      vec3f(0.56, 0.5, 0.4) * (0.86 + 0.2 * cloud),
      vec3f(0.27, 0.19, 0.12),
      0.65 * vein,
    );
}

/// Cream marble in big squares, a green diamond let in where four meet, a
/// red granite border round every room.
fn marbled(s: Surf) -> Material {
  let size = 0.8;
  let tile = tiling(s.uv, size, 0.004, 245u);
  let corner = repeated(s.uv + size * 0.5, vec2f(size));
  let diamond = inside(abs(corner.x) + abs(corner.y) - 0.11);
  let speckle = fbm(s.uv * 9.0, 248u, 3);
  let green = vec3f(0.015, 0.075, 0.05) * (0.6 + 0.8 * speckle);
  let q = fract(s.uv / ROOM.xz) * ROOM.xz;
  let border = stroke(roundBox(q - 2.5, vec2f(2.1), 0.0), 0.18);
  let red = vec3f(0.22, 0.06, 0.04) * (0.6 + 0.8 * worley(s.uv * 60.0, 250u).x);
  let laid = mix(mix(stone(s.uv, tile.y), green, diamond), red, border);
  let wear = fbm(s.uv * 0.8, 244u, 3);
  let floor = polished(laid * mix(0.45, 1.0, tile.x), 0.07 - 0.03 * wear);
  return
    embossed(s, floor, 2.0 * fbm(s.uv * 2.2, 243u, 3) + 0.4 * tile.y, 0.003);
}

/// A row of shops: stone piers, a steel shutter down between each pair and
/// a lit sign box over it with nothing on it.
fn shuttered(s: Surf) -> Material {
  let h = s.p.y;
  let bay = 2.5;
  let along = fract(s.uv.x / bay) * bay;
  let word = hashOf(bitcast<u32>(i32(floor(s.uv.x / bay))), 249u);
  // A bay a doorway may cut is walled up in the piers' stone, shop and sign
  // and all.
  let pier =
    max(
      1.0 - smoothstep(0.16, 0.164, min(along, bay - along)),
      1.0 - uncut(s, bay),
    );
  let fascia = smoothstep(1.9, 1.904, h);
  let rib = sin(fract(h / 0.075) * 3.1416);
  let brushed = valueNoise(vec2f(s.uv.x * 5.0, h * 260.0), 251u);
  let slot = repeated(vec2f(s.uv.x, h), vec2f(0.045, 0.075));
  let punched =
    inside(roundBox(slot, vec2f(0.014, 0.006), 0.005)) * band(h, 1.25, 0.55);
  let foot = 1.0 - smoothstep(0.07, 0.074, h);
  let steel =
    vec3f(0.36, 0.38, 0.39) * (0.45 + 0.6 * rib) * (0.88 + 0.16 * brushed);
  let open = unitOf(word) < 0.2;
  let shop = select(vec3f(0.0), vec3f(1.6, 1.25, 0.8), open);
  let luck = unitOf(mix32(word));
  let trying = step(0.4, unitOf(hashOf(word, u32(s.time * 11.0))));
  let live = select(select(1.0, trying, luck < 0.22), 0.0, luck < 0.1);
  let tint =
    oneOf(
      unitOf(mix32(word ^ 0x9u)),
      vec3f(1.0, 0.82, 0.74),
      vec3f(0.7, 0.95, 1.0),
      vec3f(1.0, 0.95, 0.6),
      vec3f(0.78, 1.0, 0.8),
    );
  let signBox =
    roundBox(vec2f(along - bay * 0.5, h - 2.1), vec2f(1.0, 0.13), 0.0);
  let frame = max(stroke(signBox, 0.025), 1.0 - inside(signBox));
  let tubes = 0.75 + 0.25 * cos((along - bay * 0.5) * 9.0);
  let sign = tint * (1.5 * tubes * live * (1.0 - frame));
  var albedo =
    mix(mix(steel, vec3f(0.12, 0.125, 0.13), foot), vec3f(0.01), punched);
  var glow = shop * punched;
  var gloss = 0.5;
  var height = rib - punched + 2.0 * foot;
  if (fascia > 0.5) {
    albedo = mix(tint * 0.5, vec3f(0.05, 0.05, 0.055), frame);
    glow = sign;
    gloss = 0.6;
    height = 6.0 * frame + 3.0;
  }
  if (pier > 0.5) {
    albedo =
      stone(vec2f(s.uv.x, h) * 0.8, f32(word & 7u)) * mix(
        1.0,
        0.55,
        band(h, 1.9, 0.05) + foot,
      );
    glow = vec3f(0.0);
    gloss = 0.7;
    height = 8.0;
  }
  return embossed(s, Material(albedo, glow, gloss, vec3f(0.0)), height, 0.004);
}

/// White plaster stepping up to a skylight, its glazing bars across a sky
/// that is the same flat white in every room.
fn skylit(s: Surf) -> Material {
  let d = roundBox(s.p.xz - ROOM.xz * 0.5, vec2f(1.3), 0.0);
  let step1 = smoothstep(0.0, 0.02, d);
  let step2 = smoothstep(0.3, 0.32, d);
  let white =
    plaster(s, vec3f(0.56, 0.55, 0.5))
      * (0.72 + 0.14 * step1 + 0.14 * step2)
      * (1.0 - 0.3 * damp(s));
  let bar = repeated(s.p.xz - ROOM.xz * 0.5, vec2f(0.65));
  let bars = max(stroke(bar.x, 0.035), stroke(bar.y, 0.035));
  let sky = 0.55 + 0.6 * fbm(s.uv * 0.7, 252u, 4);
  let ceiling =
    glowing(
      mix(white, vec3f(0.3), bars * (1.0 - step1)),
      lampGlow(s, lamps())
        * vec3f(0.8, 0.92, 1.08)
        * (0.028 * sky * (1.0 - 0.9 * bars)),
    );
  return embossed(s, ceiling, step1 + step2, 0.04);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return shuttered(s);
    }
    case FLOOR, OWNED: {
      return marbled(s);
    }
    case CEILING: {
      return skylit(s);
    }
    case TRIM: {
      return polished(stone(s.uv * 0.8, 3.0), 0.7);
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,oy,oN,it,oR),iR={name:"Mall atrium",air:lL(lR(1710102)),pillar:.04,dark:.02,sound:{footing:"tile",hum:60,air:.3,echo:3},decor:[{thing:"potted-plant",perRoom:1.4},{thing:"bench",perRoom:.8},{thing:"bin",perRoom:.5},{thing:"mannequin",perRoom:.3},{thing:"vending-machine",perRoom:.2},{thing:"payphone",perRoom:.15},{thing:"wet-floor-sign",perRoom:.2},{thing:"shopping-cart",perRoom:.15}],shader:{...iS,needs:[...iS.needs,oT("mall-atrium",{lamp:[2.1,2.2,2.35],ambient:[.014,.014,.015],grid:1,panel:[2.6,2.6],stutter:0,visibility:80,exposure:1,glow:.16,fringe:.004,vignette:.3,noise:.012})]}},iO=(0,ey.K)("cube/entities/theme/leisure/metro-platform/config/metro-platform",`
/// Granite flags, and across every room the blistered yellow strip and the
/// white line of a platform's edge.
fn edged(s: Surf) -> Material {
  let flag = tiling(s.uv, 0.6, 0.005, 312u);
  let speck = worley(s.uv * 150.0, 313u);
  let granite =
    vec3f(0.19, 0.19, 0.2) * (0.6 + 0.9 * speck.x) * (0.88 + 0.14 * flag.y);
  let q = fract(s.uv.y / ROOM.z) * ROOM.z;
  let strip = band(q, 0.62, 0.4);
  let dome = repeated(s.uv, vec2f(0.05));
  let blister = smoothstep(0.02, 0.008, length(dome)) * strip;
  let worn = 0.55 + 0.45 * fbm(s.uv * vec2f(0.7, 3.0), 314u, 3);
  let line = band(q, 0.24, 0.08);
  let gum = smoothstep(0.02, 0.012, worley(s.uv * 2.5, 315u).x / 2.5);
  var colour =
    mix(
      granite * mix(0.45, 1.0, flag.x),
      vec3f(0.58, 0.42, 0.03) * (0.8 + 0.25 * blister),
      strip * worn,
    );
  colour = mix(colour, vec3f(0.55, 0.55, 0.52), line * worn);
  colour = mix(colour, vec3f(0.03), 0.8 * gum);
  let floor = polished(colour, 0.05 - 0.03 * strip);
  return
    embossed(
      s,
      floor,
      flag.x + 2.0 * blister + 1.5 * fbm(s.uv * 2.0, 316u, 3),
      0.002,
    );
}

/// What is left on a bill board: \`at\` is metres from the board's middle.
fn bills(at: vec2f, salt: u32) -> vec3f {
  let under = fbm(at * 2.4, salt, 4);
  let over = fbm(at * 3.1 + 9.0, salt ^ 0x5u, 4);
  let ink =
    oneOf(
      unitOf(mix32(salt)),
      vec3f(0.36, 0.14, 0.13),
      vec3f(0.14, 0.22, 0.33),
      vec3f(0.4, 0.33, 0.12),
      vec3f(0.15, 0.27, 0.17),
    );
  let ply =
    vec3f(0.16, 0.1, 0.05) * (0.7 + 0.5 * fbm(
      vec2f(at.x * 30.0, at.y * 2.0),
      salt ^ 0x6u,
      3,
    ));
  let lining =
    vec3f(0.5, 0.47, 0.38) * (0.85 + 0.2 * fbm(at * 14.0, salt ^ 0x7u, 3));
  // Where a sheet tore, the white of its back shows along the tear.
  let bill =
    mix(
      vec3f(0.6, 0.59, 0.55),
      ink * (0.7 + 0.6 * over),
      smoothstep(0.5, 0.53, over),
    );
  let pasted = mix(ply, lining, smoothstep(0.36, 0.38, under));
  return
    mix(
      pasted,
      bill,
      smoothstep(0.46, 0.48, over) * smoothstep(0.36, 0.38, under),
    );
}

/// Cream tiles over a maroon dado, soot down from the head of the wall, a
/// red enamel frieze of blank name plates, and a bill board at the west or
/// north end, the end no doorway is cut beside.
fn enamelled(s: Surf) -> Material {
  let h = s.p.y;
  let tile = slabs(s.uv, vec2f(0.2, 0.1), 0.004, 317u, 0.5);
  let craze = 1.0 - 0.25 * smoothstep(0.05, 0.0, cellWalls(s.uv * 40.0, 318u));
  let dado = 1.0 - smoothstep(0.9, 0.904, h);
  let nosing = band(h, 0.925, 0.05);
  let glaze =
    mix(vec3f(0.5, 0.47, 0.35), vec3f(0.13, 0.028, 0.025), dado)
      * (0.85 + 0.2 * tile.y)
      * craze;
  let soot =
    smoothstep(
      0.3,
      0.8,
      fbm(vec2f(s.uv.x * 2.5, h * 0.4), s.seed ^ 0x19u, 4),
    ) * smoothstep(0.9, 2.3, h);
  var colour =
    mix(
      vec3f(0.12, 0.115, 0.1),
      mix(glaze, vec3f(0.01), nosing),
      tile.x,
    ) * (1.0 - 0.65 * soot);
  var gloss = 0.7 * tile.x * (1.0 - 0.7 * soot);
  var height = tile.x;
  let frieze = smoothstep(2.06, 2.064, h);
  let plate =
    inside(
      roundBox(vec2f(spaced(s.uv.x, 2.5), h - 2.18), vec2f(0.7, 0.075), 0.075),
    );
  if (frieze > 0.5) {
    colour =
      mix(
        vec3f(0.42, 0.02, 0.025),
        vec3f(0.6, 0.59, 0.54),
        plate,
      ) * (1.0 - 0.5 * soot);
    gloss = 0.75;
    height = 3.0 + plate;
  }
  let run = alongWall(s);
  let board = vec2f(run - 0.85, h - 1.45);
  let rim = roundBox(board, vec2f(0.55, 0.5), 0.0);
  if (rim < 0.0) {
    colour =
      mix(
        bills(vec2f(run, h), s.seed),
        vec3f(0.02),
        1.0 - inside(rim + 0.03),
      ) * (1.0 - 0.4 * soot);
    gloss = 0.08;
    height = 4.0 - 2.0 * inside(rim + 0.03);
  }
  return embossed(s, polished(colour, gloss), height, 0.004);
}

/// A black soffit carrying its cables along the platform, tubes between.
fn cabled(s: Surf) -> Material {
  let q = fract(s.uv.y / 1.25) * 1.25;
  let cable =
    max(max(band(q, 0.2, 0.05), band(q, 0.29, 0.035)), band(q, 0.36, 0.05));
  let tray = band(q, 0.28, 0.3);
  let dust = fbm(s.uv * 5.0, 319u, 3);
  let soffit = vec3f(0.11, 0.105, 0.09) * (0.6 + 0.6 * dust);
  let run = mix(mix(soffit, vec3f(0.2, 0.2, 0.2), tray), vec3f(0.02), cable);
  return
    embossed(
      s,
      glowing(run * (1.0 - 0.4 * damp(s)), lampGlow(s, lamps())),
      -tray - 2.0 * cable + 0.2 * dust,
      0.02,
    );
}

/// A cast-iron column in dark green, riveted, with a cream head.
fn riveted(s: Surf) -> Material {
  let head = smoothstep(1.8, 1.804, s.p.y);
  let dot = repeated(vec2f(s.uv.x, s.p.y), vec2f(0.08, 0.3));
  let rivet = smoothstep(0.016, 0.01, length(dot));
  let chip = step(0.8, fbm(s.uv * 8.0, 320u, 3));
  let paint = mix(vec3f(0.02, 0.085, 0.05), vec3f(0.48, 0.45, 0.34), head);
  let iron = mix(paint, vec3f(0.07, 0.035, 0.02), chip * (1.0 - head));
  return
    embossed(
      s,
      polished(iron, 0.5 * (1.0 - chip)),
      rivet + band(s.p.y, 1.8, 0.06) - 0.3 * chip,
      0.006,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return enamelled(s);
    }
    case FLOOR, OWNED: {
      return edged(s);
    }
    case CEILING: {
      return cabled(s);
    }
    case TRIM: {
      return riveted(s);
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,oy,oN,it,oR),iL={name:"Platform",air:lL(lR(921355)),pillar:.035,dark:.06,sound:{footing:"tile",hum:100,air:.7,echo:3.2},decor:[{thing:"bench",perRoom:1},{thing:"bin",perRoom:.5},{thing:"wall-clock",perRoom:.3},{thing:"payphone",perRoom:.2},{thing:"vending-machine",perRoom:.2},{thing:"exit-sign",perRoom:.3},{thing:"pipe",perRoom:.4},{thing:"fire-extinguisher",perRoom:.2}],shader:{...iO,needs:[...iO.needs,oT("metro-platform",{lamp:[1.25,1.42,1.15],ambient:[.02,.023,.018],grid:2,panel:[1.5,.12],stutter:.1,visibility:45,exposure:1.1,glow:.18,fringe:.006,vignette:.42,noise:.02})]}},iA=(0,ey.K)("cube/entities/theme/leisure/painted-sky/config/painted-sky",`
fn lamps() -> Lamps {
  return
    Lamps(
      vec3f(2.7, 2.4, 1.8),
      vec3f(0.07, 0.075, 0.085),
      1,
      vec2f(0.8, 0.8),
      0.0,
    );
}

/// A painter's clouds over \`at\`, 0 (sky) to 1 (the thick of one).
fn paintedCloud(at: vec2f, salt: u32) -> f32 {
  return smoothstep(0.58, 0.64, fbm(at, salt, 4));
}

/// Sky from a pale horizon up, cumulus at head height, two ranges of hills
/// with flowers on the nearer, all of it in emulsion that chips at the foot.
fn mural(s: Surf) -> Material {
  let h = s.p.y;
  let x = s.uv.x;
  let sky =
    mix(
      vec3f(0.5, 0.62, 0.68),
      vec3f(0.08, 0.26, 0.6),
      smoothstep(0.4, 2.3, h),
    );
  let puff = fbm(vec2f(x * 0.8, h * 1.9), 290u, 4) - 0.45 * abs(h - 1.6);
  let cloud = smoothstep(0.38, 0.43, puff);
  let lit =
    mix(
      vec3f(0.42, 0.44, 0.56),
      vec3f(0.74, 0.73, 0.68),
      smoothstep(0.38, 0.62, puff + 0.25 * (h - 1.6)),
    );
  let far = 0.72 + 0.1 * sin(x * 0.8 + 2.0) + 0.05 * sin(x * 2.3);
  let near = 0.42 + 0.13 * sin(x * 1.3) + 0.07 * sin(x * 3.1 + 1.0);
  let bloom = worley(vec2f(x, h) * 9.0, 291u);
  let flower =
    inside(bloom.x / 9.0 - 0.016)
      * step(0.5, bloom.y)
      * inside(h - near + 0.04);
  let petal =
    oneOf(
      bloom.y * 2.0 - 1.0,
      vec3f(0.6, 0.05, 0.04),
      vec3f(0.65, 0.5, 0.04),
      vec3f(0.7, 0.68, 0.62),
      vec3f(0.5, 0.1, 0.4),
    );
  var colour = mix(sky, lit, cloud);
  colour = mix(colour, vec3f(0.1, 0.27, 0.22), inside(h - far));
  colour =
    mix(
      colour,
      vec3f(0.12, 0.36, 0.06) * (0.8 + 0.4 * smoothstep(near - 0.3, near, h)),
      inside(h - near),
    );
  colour = mix(colour, petal, flower);
  let brush = valueNoise(vec2f(x * 14.0, h * 130.0), 292u);
  let chipped =
    step(
      0.9,
      fbm(vec2f(x, h) * 6.0, s.seed ^ 0x93u, 3) + 0.22 * exp(-h / 0.35),
    );
  let coat =
    mix(colour * (0.9 + 0.14 * brush), vec3f(0.36, 0.35, 0.32), chipped);
  return
    embossed(
      s,
      polished(coat, 0.14 * (1.0 - chipped)),
      0.5 * brush - chipped,
      0.002,
    );
}

/// More sky overhead, and round every lamp a sun with its rays painted on.
fn sunned(s: Surf) -> Material {
  let p = s.p.xz - ROOM.xz * 0.5;
  let r = length(p);
  let disc = inside(r - 0.42);
  let wave = 0.06 * sin(atan2(p.y, p.x) * 3.0 + f32(s.seed & 7u));
  let ray =
    step(0.5, fract(atan2(p.y, p.x) * 14.0 / 6.2832))
      * inside(r - 0.98 - wave)
      * (1.0 - inside(r - 0.5));
  let cloud = paintedCloud(s.uv * 0.7, 294u);
  let sky = mix(vec3f(0.07, 0.22, 0.55), vec3f(0.7, 0.7, 0.68), 0.9 * cloud);
  let brush = valueNoise(s.uv * vec2f(120.0, 14.0), 295u);
  let paint = mix(sky, vec3f(0.72, 0.52, 0.04), ray) * (0.9 + 0.14 * brush);
  let level = lampLevel(s, vec2i(0), litOf(s), 0.0);
  return
    embossed(
      s,
      glowing(paint, lamps().colour * (2.2 * disc * level)),
      0.5 * brush,
      0.002,
    );
}

/// Poured rubber crumb: terracotta, with a blue river, green banks and
/// yellow stepping stones laid into it.
fn crumbed(s: Surf) -> Material {
  let crumb = worley(s.uv * 95.0, 296u);
  let lie = fbm(s.uv * 0.33, 297u, 3);
  let river = stroke(lie - 0.5, 0.07);
  let bank = smoothstep(0.64, 0.645, lie);
  let stone = worley(s.uv * 1.1, 298u);
  let step_ = inside(stone.x / 1.1 - 0.16) * step(0.55, stone.y);
  var colour = vec3f(0.3, 0.07, 0.04);
  colour = mix(colour, vec3f(0.05, 0.25, 0.07), bank);
  colour = mix(colour, vec3f(0.03, 0.13, 0.42), river);
  colour = mix(colour, vec3f(0.62, 0.45, 0.03), step_);
  let fleck = mix(0.7, 1.25, crumb.y) * (0.7 + 0.5 * crumb.x);
  return embossed(s, matte(colour * fleck), crumb.x, 0.002);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return mural(s);
    }
    case FLOOR, OWNED: {
      return crumbed(s);
    }
    case CEILING: {
      return sunned(s);
    }
    case TRIM: {
      let stripe = step(0.5, fract((s.p.y + s.uv.x * 0.6) / 0.4));
      return
        polished(
          mix(vec3f(0.6, 0.45, 0.03), vec3f(0.5, 0.04, 0.03), stripe),
          0.55,
        );
    }
    default: {
      return stuff(s);
    }
  }
}

fn themeLight(s: Surf, m: Material) -> vec3f {
  return haze(roomLight(s, m, lamps()), s, AIR, 70.0);
}

/// How sharply the scene's depth breaks at \`uv\`: 0 across a flat face, 1
/// at an outline or a fold.
fn outline(uv: vec2f, by: vec2f) -> f32 {
  let here = 1.0 / max(sceneAt(uv).a, 0.05);
  let east = 1.0 / max(sceneAt(uv + vec2f(by.x, 0.0)).a, 0.05);
  let west = 1.0 / max(sceneAt(uv - vec2f(by.x, 0.0)).a, 0.05);
  let south = 1.0 / max(sceneAt(uv + vec2f(0.0, by.y)).a, 0.05);
  let north = 1.0 / max(sceneAt(uv - vec2f(0.0, by.y)).a, 0.05);
  let bend = abs(east + west - 2.0 * here) + abs(south + north - 2.0 * here);
  return smoothstep(0.012, 0.05, bend / here);
}

/// The frame as a picture book prints it: flat washes in a few steps of
/// light, an ink line round every thing, the paper showing through.
fn themeLens(l: Lens) -> vec3f {
  let seen = tonemap((sceneAt(l.uv).rgb + glowAt(l.uv) * 0.1) * 1.05);
  let light = max(dot(seen, vec3f(0.3, 0.59, 0.11)), 0.02);
  let stepped = (floor(light * 7.0) + 0.5) / 7.0;
  let wash = mix(seen, seen * (stepped / light), 0.7);
  let wobble =
    (vec2f(
      valueNoise(l.pixel * 0.03, 299u),
      valueNoise(l.pixel * 0.03, 300u),
    ) - 0.5) * 3.0;
  let ink = outline(l.uv + wobble / l.size, 1.6 / l.size);
  let tooth =
    0.93
      + 0.07 * valueNoise(l.pixel * 0.7, 301u)
      + 0.03 * valueNoise(l.pixel * 0.05, 302u);
  return
    mix(wash, vec3f(0.07, 0.05, 0.1), 0.88 * ink) * tooth * vignette(l, 0.18);
}
`,ox,sI.f,oN,oR,oM,it,ok),iE=lL(lR(1844272)),iz=(0,ey.K)("cube/entities/theme/leisure/supermarket/config/supermarket",`
/// Waxed vinyl tiles, a red line down every aisle and the grey of trolley
/// wheels along it.
fn waxed(s: Surf) -> Material {
  let tile = tiling(s.uv, 0.3, 0.002, 255u);
  let speck = valueNoise(s.uv * 170.0, 256u);
  let odd = step(0.8, tile.y);
  let pale =
    mix(
      vec3f(0.52, 0.52, 0.46),
      vec3f(0.4, 0.43, 0.42),
      odd,
    ) * (0.9 + 0.12 * speck);
  let line = stroke(fract(s.uv.y / ROOM.z) * ROOM.z - 2.5, 0.1);
  let wheels =
    smoothstep(0.45, 0.75, fbm(vec2f(s.uv.x * 0.3, s.uv.y * 5.0), 257u, 3));
  let laid =
    mix(
      pale,
      vec3f(0.42, 0.03, 0.025),
      line * (0.6 + 0.4 * speck),
    ) * (1.0 - 0.3 * wheels);
  let near = fading(s, 80.0);
  let floor =
    polished(
      laid * (0.72 * mix(1.0, mix(0.6, 1.0, tile.x), near)),
      0.08 - 0.05 * wheels,
    );
  return
    embossed(s, floor, 2.0 * fbm(s.uv * 2.6, 258u, 3) + 0.3 * tile.y, 0.003);
}

/// A product's colour by its number in [0, 1): most loud, some white.
fn branded(u: f32) -> vec3f {
  let loud = 0.5 + 0.5 * cos(6.2832 * (u * 7.0 + vec3f(0.0, 0.33, 0.67)));
  return
    mix(
      loud * loud * 0.75 + 0.02,
      vec3f(0.6, 0.58, 0.5),
      step(0.8, fract(u * 13.0)),
    );
}

/// Five shelves of goods from the plinth to above head height: packets in
/// facings of one kind, gaps where something sold, a price rail under each.
fn shelved(s: Surf) -> Material {
  let h = s.p.y;
  let pitch = 0.36;
  let level = floor((h - 0.15) / pitch);
  let y = h - 0.15 - level * pitch;
  let tier = u32(max(level, 0.0)) + 1u;
  let width = 0.065 + 0.1 * unitOf(hashOf(tier, 259u));
  let slot = s.uv.x / width;
  let word = hashOf(bitcast<u32>(i32(floor(slot))), tier * 977u);
  let facing = hashOf(bitcast<u32>(i32(floor(slot / 6.0))), tier * 613u);
  let tall = 0.17 + 0.13 * unitOf(mix32(facing));
  let x = (fract(slot) - 0.5) * width;
  let sold =
    unitOf(word) < 0.1 + 0.25 * step(0.85, unitOf(mix32(facing ^ 0x3u)));
  let packet =
    inside(
      roundBox(
        vec2f(x, y - 0.03 - tall * 0.5),
        vec2f(width * 0.5 - 0.004, tall * 0.5),
        0.006,
      ),
    );
  let stocked = packet * f32(!sold);
  let colour = branded(unitOf(facing));
  let label = band(y, 0.03 + tall * 0.55, tall * 0.3);
  let mark =
    inside(length(vec2f(x, y - 0.03 - tall * 0.55)) - min(width, tall) * 0.16);
  let print =
    mix(
      mix(colour, vec3f(0.62, 0.6, 0.52), label),
      branded(unitOf(facing) + 0.37),
      mark,
    );
  let depth =
    vec3f(0.035, 0.036, 0.04) * (0.25 + 0.75 * smoothstep(pitch, 0.05, y));
  let rail = 1.0 - smoothstep(0.028, 0.03, y);
  let tag =
    inside(roundBox(vec2f(x, y - 0.014), vec2f(0.022, 0.009), 0.0)) * rail;
  let offer = step(0.9, unitOf(mix32(word)));
  let ticket =
    mix(vec3f(0.6, 0.6, 0.56), vec3f(0.65, 0.5, 0.03), offer) * (1.0 - 0.6
      * step(0.5, fract(x * 260.0))
      * step(abs(x), 0.014));
  let edge = mix(vec3f(0.45, 0.46, 0.46), ticket, tag);
  var albedo = mix(mix(depth, print, stocked), edge, rail);
  var gloss = mix(0.05, 0.4, stocked);
  var height = 3.0 * stocked + 5.0 * rail;
  if (h < 0.15) {
    albedo = vec3f(0.05, 0.05, 0.055);
    gloss = 0.3;
    height = 4.0;
  } else if (h > 1.95) {
    let red = band(h, 2.1, 0.12);
    albedo =
      mix(plaster(s, vec3f(0.55, 0.55, 0.52)), vec3f(0.45, 0.03, 0.025), red);
    gloss = 0.15;
    height = 6.0;
  }
  return embossed(s, polished(albedo, gloss), height, 0.006);
}

/// A white steel deck in ribs, the tubes hung under it in long lines.
fn decked(s: Surf) -> Material {
  let rib = smoothstep(0.25, 0.4, abs(fract(s.uv.x / 0.15) - 0.5));
  let dust = fbm(s.uv * 3.0, 260u, 3);
  let white = vec3f(0.5, 0.51, 0.5) * (0.93 + 0.06 * rib) * (0.85 + 0.2 * dust);
  return
    embossed(
      s,
      glowing(white * (1.0 - 0.3 * damp(s)), lampGlow(s, lamps())),
      rib,
      0.003,
    );
}

/// A white post, its foot in a guard of black and yellow.
fn guarded(s: Surf) -> Material {
  let guard = 1.0 - smoothstep(0.9, 0.904, s.p.y);
  let slash = step(0.5, fract((s.uv.x + s.p.y) / 0.24));
  let chipped = step(0.72, fbm(s.uv * 9.0, 261u, 3)) * guard;
  let warning = mix(vec3f(0.62, 0.45, 0.02), vec3f(0.02), slash);
  let post =
    mix(
      plaster(s, vec3f(0.5, 0.5, 0.48)),
      mix(warning, vec3f(0.3, 0.3, 0.3), chipped),
      guard,
    );
  return
    embossed(
      s,
      polished(post, 0.2 + 0.3 * guard),
      3.0 * guard - chipped,
      0.003,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return shelved(s);
    }
    case FLOOR, OWNED: {
      return waxed(s);
    }
    case CEILING: {
      return decked(s);
    }
    case TRIM: {
      return guarded(s);
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,oy,oN,it,oR),iT={name:"Supermarket, 3 am",air:lL(lR(1184790)),pillar:.03,dark:.05,sound:{footing:"tile",hum:120,air:.45,echo:1.1},decor:[{thing:"shopping-cart",perRoom:1.2},{thing:"cardboard-box",perRoom:.9},{thing:"wet-floor-sign",perRoom:.3},{thing:"crate",perRoom:.4},{thing:"bin",perRoom:.2},{thing:"ladder",perRoom:.15},{thing:"exit-sign",perRoom:.15},{thing:"balloon",perRoom:.1}],shader:{...iz,needs:[...iz.needs,oT("supermarket",{lamp:[1.02,1.15,1.25],ambient:[.012,.014,.016],grid:2,panel:[.16,2.2],stutter:.12,visibility:55,exposure:1.05,glow:.14,fringe:.005,vignette:.3,noise:.014})]}},iN=(0,ey.K)("cube/entities/theme/leisure/underpass/config/underpass",`
/// Concrete flags, and the water lying wherever they have sunk.
fn puddled(s: Surf) -> Material {
  let flag = slabs(s.uv, vec2f(0.9, 0.6), 0.014, 270u, 0.5);
  let grit = valueNoise(s.uv * 130.0, 271u);
  let stain = fbm(s.uv * 0.9, 272u, 4);
  let concrete =
    vec3f(0.2, 0.19, 0.17)
      * (0.7 + 0.25 * flag.y + 0.2 * grit)
      * (0.65 + 0.6 * stain);
  let sunk = fbm(s.uv * 0.5, 273u, 4);
  let pool = smoothstep(0.5, 0.58, sunk + 0.06 * flag.y);
  let soaked = smoothstep(0.38, 0.5, sunk);
  let laid = concrete * mix(0.35, 1.0, flag.x) * (1.0 - 0.45 * soaked);
  let floor =
    polished(
      mix(laid, laid * 0.35, pool),
      mix(0.1 + 0.25 * soaked, 0.96, pool),
    );
  let ripple = fbm(s.uv * 3.0 + s.time * 0.05, 274u, 2);
  return
    embossed(
      s,
      floor,
      mix(1.5 * flag.x + 0.5 * grit + 3.0 * stain, 0.25 * ripple, pool),
      0.004,
    );
}

/// Sprayed lines, 0 to 1: the paths a can took over the wall.
fn sprayed(at: vec2f, salt: u32) -> f32 {
  let path = fbm(at, salt, 3) - 0.5;
  return 1.0 - smoothstep(0.008, 0.028, abs(path));
}

/// Glazed tiles in courses, a green band at the waist and the foot, grime
/// down from the ceiling, tiles gone here and there, and a tag to a wall.
fn grimed(s: Surf) -> Material {
  let h = s.p.y;
  let tile = slabs(s.uv, vec2f(0.15, 0.075), 0.005, 275u, 0.5);
  let green =
    clamp(band(h, 1.2, 0.15) + (1.0 - smoothstep(0.3, 0.304, h)), 0.0, 1.0);
  let glaze =
    mix(
      vec3f(0.47, 0.42, 0.28),
      vec3f(0.03, 0.12, 0.07),
      green,
    ) * (0.85 + 0.2 * tile.y);
  let run = fbm(vec2f(s.uv.x * 3.0, h * 0.35), s.seed ^ 0x76u, 4);
  let grime =
    clamp(
      smoothstep(0.35, 0.8, run) * smoothstep(0.4, 2.3, h) + 0.5 * exp(
        -h / 0.25,
      ),
      0.0,
      1.0,
    );
  let gone =
    step(0.86, tile.y) * smoothstep(
      0.5,
      0.6,
      fbm(s.uv * 0.8, s.seed ^ 0x77u, 3),
    );
  let sand = valueNoise(s.uv * 90.0, 276u);
  let mortar = vec3f(0.17, 0.16, 0.14) * (0.7 + 0.5 * sand);
  let spot = vec2f(s.uv.x, h);
  let area =
    smoothstep(0.5, 0.62, fbm(spot * 0.45, s.seed ^ 0x78u, 2)) * band(
      h,
      1.2,
      1.3,
    );
  let tag =
    max(
      sprayed(spot * 1.5, s.seed ^ 0x79u),
      sprayed(spot * 3.4 + 9.0, s.seed ^ 0x7au),
    ) * area;
  let can =
    oneOf(
      unitOf(mix32(s.seed ^ 0x7bu)),
      vec3f(0.015),
      vec3f(0.4, 0.02, 0.02),
      vec3f(0.5, 0.5, 0.52),
      vec3f(0.03, 0.1, 0.4),
    );
  let dirty = mix(glaze, glaze * vec3f(0.3, 0.22, 0.12), grime);
  let faced = mix(mix(mortar, dirty, tile.x), mortar, gone);
  let wall =
    polished(
      mix(faced, can, 0.85 * tag),
      0.75 * tile.x * (1.0 - gone) * (1.0 - 0.8 * grime) * (1.0 - tag),
    );
  return embossed(s, wall, tile.x * (1.0 - gone) + 0.2 * sand * gone, 0.004);
}

/// Concrete that still shows the boards it was poured against, rust under
/// the lamp and lime where the joints leak.
fn boardMarked(s: Surf) -> Material {
  let plank = slabs(s.uv, vec2f(2.4, 0.14), 0.006, 277u, 0.5);
  let grain = fbm(vec2f(s.uv.x * 1.5, s.uv.y * 55.0) + plank.y * 9.0, 278u, 3);
  let lime =
    smoothstep(
      0.6,
      0.85,
      fbm(vec2f(s.uv.x * 0.6, s.uv.y * 5.0), 279u, 4),
    ) * (1.0 - plank.x * 0.6);
  let grey =
    vec3f(0.15, 0.15, 0.15) * (0.85 + 0.15 * plank.y) * (0.88 + 0.16 * grain);
  let poured =
    mix(
      grey * mix(0.5, 1.0, plank.x),
      vec3f(0.4, 0.38, 0.32),
      0.6 * lime,
    ) * (1.0 - 0.6 * damp(s));
  return
    embossed(
      s,
      glowing(poured, lampGlow(s, lamps())),
      plank.x + 0.6 * grain + lime,
      0.006,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return grimed(s);
    }
    case FLOOR, OWNED: {
      return puddled(s);
    }
    case CEILING: {
      return boardMarked(s);
    }
    case TRIM: {
      let rust =
        smoothstep(0.5, 0.75, fbm(vec2f(s.uv.x * 8.0, s.p.y * 1.2), 280u, 4));
      let foot = 1.0 - smoothstep(0.3, 0.304, s.p.y);
      let post = mix(vec3f(0.19, 0.18, 0.16), vec3f(0.03, 0.1, 0.06), foot);
      return
        embossed(
          s,
          polished(mix(post, vec3f(0.2, 0.07, 0.02), 0.7 * rust), 0.15),
          rust,
          0.003,
        );
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,oy,oN,it,oR),iI={name:"Underpass",air:lL(lR(1839109)),pillar:.035,dark:.2,sound:{footing:"wet",hum:100,air:.55,echo:2.4},decor:[{thing:"drain",perRoom:.8},{thing:"pipe",perRoom:.8},{thing:"bin",perRoom:.3},{thing:"traffic-cone",perRoom:.3},{thing:"shopping-cart",perRoom:.2},{thing:"cardboard-box",perRoom:.5},{thing:"mattress",perRoom:.15},{thing:"payphone",perRoom:.1}],shader:{...iN,needs:[...iN.needs,oT("underpass",{lamp:[3.4,1.75,.42],ambient:[.008,.004,.001],grid:1,panel:[.5,.22],stutter:.3,visibility:24,exposure:1.15,glow:.3,fringe:.007,vignette:.5,noise:.03})]}},iF=(0,ey.K)("cube/entities/theme/workplace/stencil/lib/stencil",`
/// Whether a wall, read from inside its room, runs from its east or south
/// end rather than its west or north.
fn readsBackward(s: Surf) -> bool {
  return s.normal.z - s.normal.x < 0.0;
}

/// Metres along a wall from its left end, as someone in its room facing it
/// reads it: unlike \`s.uv.x\` it is never mirrored and starts at the corner.
fn wallAlong(s: Surf) -> f32 {
  let right = vec2f(s.normal.z, -s.normal.x);
  return dot(s.p.xz, right) + select(0.0, ROOM.x, readsBackward(s));
}

/// \`wallAlong\` from the left edge of a mark \`wide\` metres across, set
/// \`inset\` metres in from its wall's west or north end, which no doorway is
/// cut beside: it reads the right way round on every wall, at the left end
/// of some and the right end of others.
fn markAlong(s: Surf, inset: f32, wide: f32) -> f32 {
  return wallAlong(s) - select(inset, ROOM.x - inset - wide, readsBackward(s));
}

/// Metres from a floor's point to the nearest closed wall of its room; 9
/// in a room with none.
fn wallInset(s: Surf) -> f32 {
  let toSide = toSides(s);
  var inset = 9.0;
  for (var side = 0u; side < 4u; side++) {
    if (closedAt(s, side)) {
      inset = min(inset, toSide[side]);
    }
  }
  return inset;
}

/// How far \`p\` is from the stroke between \`a\` and \`b\`.
fn strokeTo(p: vec2f, a: vec2f, b: vec2f) -> f32 {
  let along = clamp(dot(p - a, b - a) / dot(b - a, b - a), 0.0, 1.0);
  return length(p - mix(a, b, along));
}

/// 1 on the paint of digit \`n\` stencilled into the box x 0..1, y 0..2 (y
/// up), 0 off it: seven strokes with the stencil's bridges between them.
fn stencilDigit(p: vec2f, n: u32) -> f32 {
  if (p.x < -0.2 || p.x > 1.2 || p.y < -0.2 || p.y > 2.2) {
    return 0.0;
  }
  // Strokes lit per digit: top, the right pair, bottom, the left pair, middle.
  var lit =
    array<u32, 10>(
      0x3fu,
      0x06u,
      0x5bu,
      0x4fu,
      0x66u,
      0x6du,
      0x7du,
      0x07u,
      0x7fu,
      0x6fu,
    );
  var starts =
    array<vec2f, 7>(
      vec2f(0.0, 2.0),
      vec2f(1.0, 2.0),
      vec2f(1.0, 1.0),
      vec2f(0.0, 0.0),
      vec2f(0.0, 0.0),
      vec2f(0.0, 1.0),
      vec2f(0.0, 1.0),
    );
  var ends =
    array<vec2f, 7>(
      vec2f(1.0, 2.0),
      vec2f(1.0, 1.0),
      vec2f(1.0, 0.0),
      vec2f(1.0, 0.0),
      vec2f(0.0, 1.0),
      vec2f(0.0, 2.0),
      vec2f(1.0, 1.0),
    );
  let strokes = lit[n % 10u];
  var near = 9.0;
  for (var i = 0u; i < 7u; i++) {
    if (((strokes >> i) & 1u) == 0u) {
      continue;
    }
    let bridge = normalize(ends[i] - starts[i]) * 0.16;
    near = min(near, strokeTo(p, starts[i] + bridge, ends[i] - bridge));
  }
  let soft = clamp(fwidth(p.x), 0.002, 0.2);
  return 1.0 - smoothstep(0.1 - soft, 0.1 + soft, near);
}

/// 1 on every other stripe of a slanted hazard band, stripes \`pitch\` apart.
fn hazard(at: vec2f, pitch: f32) -> f32 {
  let stripe = fract((at.x + at.y) / pitch);
  let soft = clamp(fwidth(at.x + at.y) / pitch, 0.002, 0.5);
  return
    smoothstep(0.5 - soft, 0.5 + soft, stripe) * (1.0 - smoothstep(
      1.0 - soft,
      1.0,
      stripe,
    ));
}
`,ox),iD=(0,ey.K)("cube/entities/theme/workplace/conference-hotel/config/conference-hotel",`
fn lamps() -> Lamps {
  return
    Lamps(
      vec3f(1.5, 1.02, 0.56),
      vec3f(0.006, 0.004, 0.002),
      2,
      vec2f(0.2, 0.2),
      0.04,
    );
}

/// Where the wall lights hang: metres along from either end of a wall, far
/// enough in that the one beside a doorway clears its frame, and metres up.
const SCONCE = vec2f(ROOM.x - DOORWAY_AT + 0.35, 1.66);

/// From the nearer wall light to the point on its wall: x along, y up.
fn fromSconce(s: Surf) -> vec2f {
  let along = wallAlong(s);
  return vec2f(min(along, ROOM.x - along) - SCONCE.x, s.p.y - SCONCE.y);
}

/// The wall lights' glow on what stands before them, a door and its frame
/// among it: the two lights of each closed wall, each a lamp a shade's depth
/// off its wall, falling off with distance and with the slant it is met at.
fn sconceGlow(s: Surf, normal: vec3f) -> f32 {
  let ends = vec2f(SCONCE.x, ROOM.x - SCONCE.x);
  let off = 0.15;
  var glow = 0.0;
  for (var side = 0u; side < 4u; side++) {
    if (!closedAt(s, side)) {
      continue;
    }
    for (var end = 0u; end < 2u; end++) {
      let a = ends[end];
      var lamp = vec3f(ROOM.x - off, SCONCE.y, a);
      if (side == 1u) {
        lamp = vec3f(a, SCONCE.y, ROOM.z - off);
      } else if (side == 2u) {
        lamp = vec3f(off, SCONCE.y, a);
      } else if (side == 3u) {
        lamp = vec3f(a, SCONCE.y, off);
      }
      let to = lamp - s.p;
      let far = length(to);
      glow += max(dot(normal, to / far), 0.0) / (1.0 + 5.0 * far * far);
    }
  }
  return glow;
}

fn woven(s: Surf) -> Material {
  // Tufts blur every edge of the pattern by a tuft.
  let tuft = valueNoise(s.uv * 110.0, 141u);
  let q = s.uv / 0.9;
  let c = fract(q) - 0.5;
  let r = length(c) + 0.012 * (tuft - 0.5);
  let a = atan2(c.y, c.x);
  let k = fract(q + 0.5) - 0.5;
  let rk = length(k) + 0.012 * (tuft - 0.5);
  let ak = atan2(k.y, k.x);
  let soft = clamp(fwidth(q.x) + fwidth(q.y), 0.004, 0.2);

  let vine =
    sin(q.x * 12.566 + 1.6 * sin(q.y * 12.566)) * sin(
      q.y * 12.566 + 1.6 * sin(q.x * 12.566),
    );
  let scroll = smoothstep(-soft * 6.0, soft * 6.0, vine - 0.25);
  let rosette = 1.0 - smoothstep(-soft, soft, r - 0.25 - 0.07 * cos(a * 8.0));
  let heart =
    1.0 - smoothstep(-soft, soft, r - 0.1 - 0.03 * cos(a * 8.0 + 3.1416));
  let ring =
    1.0 - smoothstep(
      0.016 - soft,
      0.016 + soft,
      abs(r - 0.4 - 0.015 * cos(a * 16.0)),
    );
  let knot = 1.0 - smoothstep(-soft, soft, rk - 0.09 - 0.05 * cos(ak * 4.0));
  let trellis =
    1.0 - smoothstep(
      0.012 - soft,
      0.012 + soft,
      abs(abs(k.x) + abs(k.y) - 0.27),
    );

  let wine = vec3f(0.1, 0.012, 0.022);
  let navy = vec3f(0.016, 0.02, 0.06);
  let gold = vec3f(0.3, 0.19, 0.055);
  let teal = vec3f(0.012, 0.075, 0.075);
  let cream = vec3f(0.33, 0.27, 0.17);
  var yarn = mix(wine, navy, scroll);
  yarn = mix(yarn, cream, max(ring, trellis));
  yarn = mix(yarn, gold, max(rosette, knot));
  yarn = mix(yarn, teal, heart);

  // Along every wall there is, a border: navy between two gold lines.
  let inset = wallInset(s);
  let border = 1.0 - smoothstep(0.42, 0.43, inset);
  let lines =
    clamp(band(inset, 0.42, 0.035) + band(inset, 0.3, 0.02), 0.0, 1.0);
  yarn = mix(mix(yarn, navy, border), gold, lines);

  let trodden = fbm(s.uv * 0.5, 142u, 3);
  let pile = yarn * (0.66 + 0.5 * tuft) * (0.8 + 0.35 * trodden);
  return embossed(s, matte(pile), tuft + 0.4 * (rosette + ring), 0.002);
}

/// 1 on a damask's figure, 0 on its ground: a leafed spade in every cell
/// of a half-drop lattice.
fn damask(at: vec2f) -> f32 {
  let column = floor(at.x);
  let c =
    vec2f(
      abs(fract(at.x) - 0.5),
      fract(at.y + 0.5 * (column - 2.0 * floor(column * 0.5))) - 0.5,
    );
  let soft = clamp(fwidth(at.x) + fwidth(at.y), 0.004, 0.25);
  let lift = c.y + 0.5;
  let spade =
    0.34
      * pow(sin(3.1416 * lift), 0.7)
      * (0.55 + 0.45 * sin(3.1416 * lift * 1.5));
  let leafed = sin(c.x * 34.0 - c.y * 16.0) * sin(c.y * 30.0 + c.x * 9.0);
  let body =
    smoothstep(-soft, soft, spade - c.x) * smoothstep(
      -soft * 4.0,
      soft * 4.0,
      leafed + 0.45,
    );
  let stem = 1.0 - smoothstep(0.012 - soft, 0.012 + soft, c.x);
  let bud =
    1.0 - smoothstep(
      -soft,
      soft,
      length(vec2f(c.x, c.y - 0.42) * vec2f(1.0, 0.7)) - 0.05,
    );
  return clamp(max(body, max(stem * step(0.0, c.y), bud)), 0.0, 1.0);
}

fn papered(s: Surf) -> Material {
  let h = s.p.y;
  let along = wallAlong(s);
  let fine = valueNoise(s.uv * 150.0, 143u);
  let age = fbm(s.uv * 0.6, s.seed ^ 0x90u, 4);

  // Paper: a satin figure on a matt ground, with the seams of its drops.
  let figure = damask(vec2f(along / 0.44, h / 0.62));
  let drop = 1.0 - smoothstep(0.0, 0.004, abs(spaced(along, 0.53)));
  let ground =
    vec3f(0.4, 0.29, 0.13) * (0.82 + 0.3 * age) * (0.95 + 0.08 * fine);
  let paper =
    mix(ground, ground * vec3f(0.74, 0.66, 0.52), figure)
      * (1.0 - 0.25 * drop)
      * (1.0 - 0.4 * damp(s));

  // Mahogany below the rail: a raised panel to every five-eighths of a metre,
  // and plain board where a doorway may cut one.
  let x = fract(along / 0.625) * 0.625;
  let edge = min(min(x, 0.625 - x) - 0.075, min(h - 0.2, 0.86 - h));
  let panelled = uncut(s, 0.625);
  let field =
    panelled
      * smoothstep(0.0, 0.03, edge)
      * (1.0 - 0.35 * smoothstep(0.03, 0.06, edge));
  let groove = panelled * (1.0 - smoothstep(0.0, 0.006, abs(edge)));
  let grain =
    fbm(vec2f(along * 50.0 + floor(along / 0.625) * 7.0, h * 1.3), 144u, 3);
  let wood =
    vec3f(0.15, 0.045, 0.022) * (0.55 + 0.75 * grain) * (1.0 - 0.6 * groove);
  let low = 1.0 - smoothstep(0.93, 0.934, h);
  let rail = band(h, 0.96, 0.07);
  let skirting = 1.0 - smoothstep(0.13, 0.134, h);

  // Plaster cornice over it all, two beads and a cove.
  let high = smoothstep(2.1, 2.104, h);
  let cove = smoothstep(2.1, 2.3, h);
  let beads = band(h, 2.125, 0.03) + band(h, 2.19, 0.02);
  let plasterwork = vec3f(0.5, 0.44, 0.33) * (0.85 + 0.2 * age);

  // The wall light: a brass plate and a frosted half-shade.
  let off = fromSconce(s);
  let plate =
    (1.0 - smoothstep(0.045, 0.05, abs(off.x))) * band(off.y, -0.1, 0.24);
  let shade =
    1.0 - smoothstep(
      0.0,
      0.008,
      length(
        vec2f(off.x, max(off.y, 0.0) * 0.6 + min(off.y, 0.0) * 1.3),
      ) - 0.085,
    );
  let brass = vec3f(0.5, 0.32, 0.08) * (0.7 + 0.4 * fine);
  let ribbed = 0.8 + 0.2 * cos(off.x * 6.2832 / 0.014);
  let glow =
    vec3f(2.6, 1.55, 0.6) * (shade
      * ribbed
      * (1.0 - smoothstep(-0.02, 0.12, off.y) * 0.5));

  var albedo = mix(mix(paper, wood, low), plasterwork, high);
  albedo =
    mix(
      albedo,
      vec3f(0.12, 0.035, 0.018) * (0.6 + 0.6 * grain),
      clamp(rail + skirting, 0.0, 1.0),
    );
  albedo = mix(mix(albedo, brass, plate), vec3f(0.5, 0.45, 0.35), shade);
  let gloss =
    mix(
      mix(mix(0.04 + 0.3 * figure, 0.55, low), 0.1, high),
      0.75,
      plate * (1.0 - shade),
    );
  let height =
    mix(0.1 * figure, field - 0.5 * groove + 0.1 * grain, low)
      + 1.5 * rail * (1.0 - smoothstep(0.0, 0.035, abs(h - 0.96)))
      + skirting
      + high * (1.5 * cove + 0.6 * beads)
      + 2.0 * plate
      + 6.0 * shade;
  return embossed(s, Material(albedo, glow, gloss, vec3f(0.0)), height, 0.006);
}

fn coffered(s: Surf) -> Material {
  let c = repeated(s.p.xz, vec2f(2.5));
  let d = max(abs(c.x), abs(c.y));
  let r = length(c);
  let age = fbm(s.uv * 0.9, s.seed ^ 0x91u, 4);
  // A beam between coffers, stepped down to each in two mouldings.
  let beam = smoothstep(1.0, 1.035, d);
  let step1 = smoothstep(0.84, 0.875, d);
  let gilt = band(d, 0.935, 0.03);
  let rose = band(r, 0.3, 0.035) + band(r, 0.2, 0.012);
  let cream =
    vec3f(0.5, 0.43, 0.31)
      * (0.8 + 0.25 * age)
      * (1.0 - 0.12 * step1 - 0.1 * beam);
  let can = 1.0 - smoothstep(0.1, 0.108, r);
  let trim = band(r, 0.125, 0.035);
  let level = lampLevel(s, vec2i(0), litOf(s), lamps().stutter);
  let glow = lamps().colour * (GLARE * can * level);
  var albedo =
    mix(cream, vec3f(0.42, 0.3, 0.12), 0.6 * gilt) * (1.0 - 0.5 * damp(s));
  albedo = mix(albedo, vec3f(0.5, 0.48, 0.42), trim);
  let height = -(0.55 * step1 + 0.45 * beam) + 0.06 * rose + 0.03 * age;
  return
    embossed(
      s,
      Material(albedo, glow, 0.25 * gilt + 0.4 * trim, vec3f(0.0)),
      height,
      0.3,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return papered(s);
    }
    case FLOOR, OWNED: {
      return woven(s);
    }
    case CEILING: {
      return coffered(s);
    }
    case TRIM: {
      // A column cased in the wainscot's mahogany, plaster above.
      let grain = fbm(vec2f(s.uv.x * 50.0, s.p.y * 1.3), 145u, 3);
      let wood = vec3f(0.15, 0.045, 0.022) * (0.55 + 0.75 * grain);
      let low = 1.0 - smoothstep(0.93, 0.934, s.p.y);
      let plasterwork =
        vec3f(0.5, 0.44, 0.33) * (0.9 + 0.15 * fbm(s.uv * 2.0, 146u, 3));
      return polished(mix(plasterwork, wood, low), mix(0.08, 0.55, low));
    }
    default: {
      return stuff(s);
    }
  }
}

fn themeLight(s: Surf, m: Material) -> vec3f {
  var colour = roomLight(s, m, lamps());
  if (s.kind == WALL) {
    // A wall light washes its own wall, up and down from the shade.
    let off = fromSconce(s);
    let spread = 0.16 + 0.55 * abs(off.y);
    let wash =
      exp(-off.x * off.x / (spread * spread)) / (1.0 + 7.0 * off.y * off.y);
    colour += m.albedo * vec3f(1.3, 0.78, 0.3) * (wash * cornerShade(s));
  } else {
    colour += m.albedo * vec3f(1.3, 0.78, 0.3) * sconceGlow(s, s.normal);
  }
  return haze(colour, s, AIR, 42.0);
}

fn themeLens(l: Lens) -> vec3f {
  let seen = through(l, 0.2, 0.005) * 1.1;
  return
    tonemap(seen) * vec3f(1.03, 1.0, 0.94) * vignette(l, 0.42) + grain(
      l,
    ) * 0.016;
}
`,ox,sI.f,oy,oN,iF,oR,oM),i_=lL(lR(1708040)),iG=(0,ey.K)("cube/entities/theme/workplace/open-plan/config/open-plan",`
fn carpetTiles(s: Surf) -> Material {
  let tile = tiling(s.uv, 0.5, 0.004, 21u);
  let at = vec2i(floor(s.uv / 0.5));
  let turned = f32((at.x + at.y) & 1);
  let blue =
    vec3f(0.045, 0.075, 0.115) * (0.85 + 0.25 * turned) * (0.9 + 0.2 * tile.y);
  let pile = valueNoise(s.uv * 240.0, 11u);
  return
    embossed(
      s,
      matte(carpet(s, blue) * mix(0.55, 1.0, tile.x)),
      pile + tile.x,
      0.0015,
    );
}

fn papered(s: Surf) -> Material {
  let stripe = band(fract(s.uv.x / 0.12) * 0.12, 0.06, 0.012);
  let sage = plaster(s, vec3f(0.3, 0.37, 0.25)) * (1.0 - 0.22 * stripe);
  let stained = mix(sage, sage * vec3f(0.6, 0.5, 0.3), damp(s));
  let skirting = 1.0 - smoothstep(0.1, 0.104, s.p.y);
  let wall =
    polished(
      mix(stained, vec3f(0.025, 0.025, 0.025), skirting),
      mix(0.08, 0.5, skirting),
    );
  let weave = valueNoise(s.uv * vec2f(260.0, 90.0), 22u);
  return embossed(s, wall, stripe + 0.3 * weave + 4.0 * skirting, 0.0012);
}

fn gridCeiling(s: Surf) -> Material {
  let tile = tiling(s.uv, 0.625, 0.024, 4u);
  let fleck = fbm(s.uv * 40.0, 6u, 2);
  let white = vec3f(0.5, 0.51, 0.46) * (0.85 + 0.2 * fleck);
  let bar = vec3f(0.42, 0.42, 0.4);
  let albedo = mix(bar, white, tile.x) * (1.0 - 0.55 * damp(s));
  let ceiling =
    Material(albedo, lampGlow(s, lamps()), 0.3 * (1.0 - tile.x), vec3f(0.0));
  return embossed(s, ceiling, 0.3 * fleck - tile.x, 0.008);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return papered(s);
    }
    case FLOOR, OWNED: {
      return carpetTiles(s);
    }
    case CEILING: {
      return gridCeiling(s);
    }
    case TRIM: {
      return polished(plaster(s, vec3f(0.36, 0.36, 0.33)), 0.2);
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,oy,oN,oR),iC={name:"Open plan",air:lL(lR(1053455)),pillar:.03,dark:0,sound:{footing:"carpet",hum:120,air:.3,echo:.5},decor:[{thing:"desk",perRoom:1.2},{thing:"office-chair",perRoom:1.5},{thing:"cubicle-screen",perRoom:.8},{thing:"filing-cabinet",perRoom:.5},{thing:"water-cooler",perRoom:.25},{thing:"copier",perRoom:.25},{thing:"bin",perRoom:.5},{thing:"vent",perRoom:.5}],shader:{...iG,needs:[...iG.needs,oT("open-plan",{lamp:[1.2,1.34,1.22],ambient:[.009,.011,.01],grid:2,panel:[.6,1.2],stutter:0,visibility:45,exposure:1,glow:.12,fringe:.005,vignette:.35,noise:.016})]}},iW=(0,ey.K)("cube/entities/theme/workplace/parking-level/config/parking-level",`
/// 1 on an arrow painted along x, a metre and a bit long, pointing east.
fn arrowMark(at: vec2f) -> f32 {
  let soft = clamp(fwidth(at.x) + fwidth(at.y), 0.003, 0.2);
  let shaft =
    (1.0 - smoothstep(0.07, 0.07 + soft, abs(at.y)))
      * smoothstep(-0.6 - soft, -0.6, at.x)
      * (1.0 - smoothstep(0.1, 0.1 + soft, at.x));
  let head =
    (1.0 - smoothstep(0.0, soft, abs(at.y) - (0.6 - at.x) * 0.48)) * smoothstep(
      0.1 - soft,
      0.1,
      at.x,
    );
  return clamp(shaft + head, 0.0, 1.0);
}

fn tarmac(s: Surf) -> Material {
  let stones = valueNoise(s.uv * 150.0, 91u);
  let patchy = fbm(s.uv * 0.55, 92u, 4);
  let ground =
    vec3f(0.07, 0.07, 0.074) * (0.65 + 0.5 * stones) * (0.7 + 0.6 * patchy);

  // Two bays a room against its north side, the lane along its south.
  let depth = 3.3;
  let bay = i32(floor(s.p.x / 2.5));
  let toLine = abs(fract(s.p.x / 2.5 + 0.5) - 0.5) * 2.5;
  let soft = clamp(fwidth(s.p.x) + fwidth(s.p.z), 0.003, 0.3);
  let sides =
    (1.0 - smoothstep(0.05, 0.05 + soft, toLine)) * (1.0 - smoothstep(
      depth,
      depth + soft,
      s.p.z,
    ));
  let wear = smoothstep(0.3, 0.55, fbm(s.uv * 4.0, 93u, 3) + 0.3 * stones);
  let white = sides * wear;

  let cell = vec2i(s.cell);
  let count = u32(cell.x * 2 + bay + cell.y * 34);
  let middle = (f32(bay) + 0.5) * 2.5;
  // Read from the lane, looking north.
  let figure = vec2f(s.p.x - middle + 0.3, 3.1 - s.p.z) / 0.22;
  let digits =
    stencilDigit(figure, (count / 10u) % 10u) + stencilDigit(
      figure - vec2f(1.6, 0.0),
      count,
    );
  let turned = select(1.0, -1.0, (hashOf(u32(cell.y), 0x94u) & 1u) == 0u);
  let arrow = arrowMark(vec2f((s.p.x - 2.5) * turned, s.p.z - 4.15));
  let yellow = clamp(digits + arrow, 0.0, 1.0) * wear;

  // What cars left: a dark pool in most bays, rubber along the lane.
  let dripAt = vec2f(s.p.x - middle, s.p.z - 1.5) / vec2f(0.5, 0.8);
  let dripping = step(0.35, unitOf(hashOf(count, s.seed)));
  let oil =
    dripping * smoothstep(
      1.2,
      0.2,
      length(dripAt) + 0.9 * fbm(s.uv * 2.5, 95u, 3),
    );
  let tyres =
    smoothstep(
      0.55,
      0.75,
      fbm(vec2f(s.uv.x * 0.35, s.uv.y * 9.0), 96u, 3),
    ) * smoothstep(depth - 0.2, depth + 0.4, s.p.z);
  let wet = smoothstep(0.56, 0.62, fbm(s.uv * 0.38, 97u, 2));

  var albedo = mix(ground, vec3f(0.5, 0.49, 0.45), 0.8 * white);
  albedo = mix(albedo, vec3f(0.55, 0.36, 0.03), 0.8 * yellow);
  albedo *= (1.0 - 0.7 * oil) * (1.0 - 0.5 * tyres) * (1.0 - 0.45 * wet);
  let gloss = max(max(0.1 + 0.15 * patchy, 0.6 * oil), 0.93 * wet);
  return
    embossed(
      s,
      polished(albedo, gloss),
      (0.4 * stones + 0.6 * patchy)
        * (1.0 - oil)
        * (1.0 - smoothstep(0.46, 0.58, fbm(s.uv * 0.38, 97u, 2))),
      0.0015,
    );
}

fn levelWall(s: Surf) -> Material {
  let h = s.p.y;
  let along = wallAlong(s);
  let pour = fbm(s.uv * 0.8, s.seed ^ 0xa1u, 4);
  let pores = valueNoise(s.uv * 70.0, 0xa2u);
  let joint = min(abs(fract(s.uv.x / 1.25 + 0.5) - 0.5) * 1.25, abs(h - 1.2));
  let groove = 1.0 - smoothstep(0.004, 0.014, joint);
  let paint =
    vec3f(0.42, 0.4, 0.35) * (0.72 + 0.4 * pour) * (0.94 + 0.08 * pores);

  let stripe = smoothstep(1.3, 1.304, h) * (1.0 - smoothstep(1.8, 1.804, h));
  let blue = vec3f(0.035, 0.11, 0.36) * (0.8 + 0.35 * pour);
  let flaked = smoothstep(0.35, 0.5, fbm(s.uv * 6.0, 0xa3u, 3) + 0.2 * pores);
  let figure =
    stencilDigit(vec2f(markAlong(s, 0.55, 0.19), h - 1.36) / 0.19, 5u) * flaked;
  let chevrons = (1.0 - smoothstep(0.34, 0.344, h)) * flaked;
  let warning =
    mix(vec3f(0.02), vec3f(0.55, 0.38, 0.03), hazard(vec2f(along, h), 0.36));

  // Exhaust browns a wall from the top; bumpers black it at their height;
  // salts weep white out of its joints.
  let soot = smoothstep(0.9, 2.3, h) * (0.35 + 0.4 * pour);
  let smear = fbm(vec2f(s.uv.x * 1.4, h * 26.0), 0xa4u, 3);
  let bumped = band(h, 0.52, 0.16) * smoothstep(0.45, 0.7, smear);
  let run = fbm(vec2f(s.uv.x * 5.0, h * 0.5), s.seed ^ 0xa5u, 3);
  let salts =
    smoothstep(0.6, 0.78, run) * smoothstep(1.25, 0.2, h) * (1.0 - chevrons);

  var albedo = mix(paint, blue, stripe);
  albedo = mix(albedo, vec3f(0.5, 0.49, 0.45), 0.85 * figure);
  albedo = mix(albedo, warning, chevrons);
  albedo = mix(albedo, vec3f(0.5, 0.48, 0.44), 0.55 * salts);
  albedo *= (1.0 - 0.5 * groove) * (1.0 - soot) * (1.0 - 0.8 * bumped);
  let wall = polished(albedo, 0.05 + 0.25 * stripe + 0.3 * chevrons);
  return
    embossed(
      s,
      wall,
      0.3 * pores + 0.5 * pour - 2.0 * groove + 0.4 * salts,
      0.003,
    );
}

fn ribbedDeck(s: Surf) -> Material {
  // Precast ribs a metre and a quarter apart, the tubes hung between them.
  let rib = abs(spaced(s.p.x, 1.25));
  let web = 1.0 - smoothstep(0.06, 0.2, rib);
  let mottle = fbm(s.uv * 1.6, 0xa6u, 4);
  let concrete =
    vec3f(0.27, 0.26, 0.235)
      * (0.6 + 0.5 * mottle)
      * (0.4 + 0.6 * web)
      * (1.0 - 0.6 * damp(s));
  // A sprinkler main under the ribs, and the conduit that feeds the tubes.
  let main = (s.p.z - 2.5) / 0.04;
  let pipe = 1.0 - smoothstep(0.9, 1.0, abs(main));
  let round = sqrt(max(1.0 - main * main, 0.0));
  let coupling = band(fract(s.uv.x / 2.5) * 2.5, 1.25, 0.1);
  let red =
    vec3f(0.13, 0.014, 0.011) * (0.25 + 0.75 * round) * (1.0 - 0.3 * coupling);
  let feed = (s.p.z - 1.25) / 0.016;
  let conduit = (1.0 - smoothstep(0.8, 1.0, abs(feed))) * (1.0 - web);
  let glow = lampGlow(s, lamps());
  var albedo =
    mix(
      concrete,
      vec3f(0.3, 0.31, 0.32) * (0.4 + 0.6 * sqrt(max(1.0 - feed * feed, 0.0))),
      conduit,
    );
  albedo = mix(albedo, red, pipe);
  let deck = Material(albedo, glow, 0.35 * pipe, vec3f(0.0));
  return embossed(s, deck, web * (1.0 - pipe) + 0.04 * mottle, 0.5);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return levelWall(s);
    }
    case FLOOR, OWNED: {
      return tarmac(s);
    }
    case CEILING: {
      return ribbedDeck(s);
    }
    case TRIM: {
      // A column wears the level's colours where a bumper would find it.
      let pour = fbm(s.uv * vec2f(5.0, 1.0), 0xa7u, 4);
      let concrete = vec3f(0.36, 0.35, 0.31) * (0.6 + 0.5 * pour);
      let guard = 1.0 - smoothstep(0.9, 0.904, s.p.y);
      let stripes =
        mix(
          vec3f(0.02),
          vec3f(0.55, 0.38, 0.03),
          hazard(vec2f(s.uv.x, s.p.y), 0.3),
        );
      let ring = band(s.p.y, 1.55, 0.5);
      let dressed =
        mix(
          mix(concrete, vec3f(0.035, 0.11, 0.36), ring),
          stripes,
          guard * step(0.3, pour),
        );
      return polished(dressed, 0.25 * max(guard, ring));
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,oy,oN,iF,oR),iP={name:"Parking level",air:lL(lR(1314054)),pillar:.045,dark:.22,sound:{footing:"concrete",hum:120,air:.4,echo:3.8},decor:[{thing:"traffic-cone",perRoom:.5},{thing:"shopping-cart",perRoom:.15},{thing:"pipe",perRoom:.6},{thing:"drain",perRoom:.5},{thing:"exit-sign",perRoom:.3},{thing:"fire-extinguisher",perRoom:.3},{thing:"barrel",perRoom:.1},{thing:"payphone",perRoom:.05}],shader:{...iW,needs:[...iW.needs,oT("parking-level",{lamp:[1.75,1.1,.48],ambient:[.012,.008,.004],grid:2,panel:[.12,1.3],stutter:.25,visibility:30,exposure:1.05,glow:.22,fringe:.006,vignette:.45,noise:.024})]}},iH=(0,ey.K)("cube/entities/theme/workplace/reception/config/reception",`
fn terrazzo(s: Surf) -> Material {
  let chips = worley(s.uv * 34.0, 7u);
  let chip = 1.0 - smoothstep(0.24, 0.3, chips.x);
  let pale = vec3f(0.5, 0.46, 0.38);
  let dark = vec3f(0.06, 0.05, 0.045);
  let rust = vec3f(0.3, 0.12, 0.07);
  let tone =
    mix(mix(pale, dark, step(0.5, chips.y)), rust, step(0.88, chips.y));
  let ground =
    vec3f(0.2, 0.18, 0.155) * (0.9 + 0.2 * valueNoise(s.uv * 7.0, 8u));
  let strip = tiling(s.uv, 1.25, 0.012, 9u).x;
  let brass = vec3f(0.5, 0.34, 0.1);
  let worn = fbm(s.uv * 0.7, 10u, 3);
  let floor =
    polished(mix(brass, mix(ground, tone, chip), strip), 0.55 + 0.35 * worn);
  return embossed(s, floor, fbm(s.uv * 2.5, 11u, 3), 0.004);
}

fn panelled(s: Surf) -> Material {
  let h = s.p.y;
  let rough = fbm(s.uv * 22.0, 12u, 3);
  let cream = plaster(s, vec3f(0.52, 0.47, 0.36));
  let green = vec3f(0.035, 0.1, 0.07) * (0.92 + 0.16 * rough);
  let oak =
    vec3f(0.2, 0.1, 0.045) * (0.6 + 0.6 * fbm(
      vec2f(s.uv.x * 2.0, h * 70.0),
      13u,
      3,
    ));
  let dado = 1.0 - smoothstep(0.98, 0.984, h);
  let rail = clamp(band(h, 1.02, 0.08) + band(h, 0.06, 0.12), 0.0, 1.0);
  let albedo = mix(mix(cream, green, dado), oak, rail);
  let wall = polished(albedo, mix(mix(0.04, 0.4, dado), 0.5, rail));
  return embossed(s, wall, rough * 0.15 + rail, 0.012);
}

fn tiled(s: Surf) -> Material {
  let tile = tiling(s.uv, 0.625, 0.016, 4u);
  let pin = step(0.72, valueNoise(s.uv * 110.0, 5u));
  let white =
    vec3f(0.58, 0.56, 0.5) * (0.93 + 0.07 * tile.y) * (1.0 - 0.3 * pin);
  let albedo =
    mix(vec3f(0.16, 0.155, 0.14), white, tile.x) * (1.0 - 0.5 * damp(s));
  // The panels are off: milky diffusers, a shade duller than the tiles.
  let panel = lampMask(s.p.xz, 2, vec2f(1.2));
  let prisms = 0.92 + 0.08 * tiling(s.uv, 0.012, 0.004, 6u).x;
  let ceiling =
    polished(
      mix(albedo, vec3f(0.33, 0.34, 0.33) * prisms, panel),
      0.45 * panel,
    );
  return embossed(s, ceiling, (tile.x - 0.2 * pin) * (1.0 - panel), 0.006);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return panelled(s);
    }
    case FLOOR, OWNED: {
      return terrazzo(s);
    }
    case CEILING: {
      return tiled(s);
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,oy,oN,oR),iq={name:"Reception",air:lL(lR(1512463)),pillar:.03,dark:0,sound:{footing:"tile",hum:100,air:.15,echo:1.6},decor:[{thing:"potted-plant",perRoom:2},{thing:"bench",perRoom:1},{thing:"wall-clock",perRoom:1},{thing:"notice-board",perRoom:1}],shader:{...iH,needs:[...iH.needs,(u={ambient:[.022,.02,.019],shrubs:[{at:[4.415,.4252],draw:.9588},{at:[.441,.585],draw:.8749}],boxes:[{min:[.1,0,3.42],max:[.5,.42,3.47]},{min:[.09,.42,2.075],max:[.21,.46,3.575]},{min:[.23,.42,2.075],max:[.35,.46,3.575]},{min:[.37,.42,2.075],max:[.49,.46,3.575]},{min:[.07,.58,2.075],max:[.1,.68,3.575]},{min:[.07,.74,2.075],max:[.1,.84,3.575]},{min:[.1,.42,3.42],max:[.14,.86,3.47]}],floor:[.27,.24,.2],walls:[.26,.26,.19],visibility:70,exposure:1.5,glow:.14,fringe:.004,vignette:.3,noise:.012},l=(0,oI.I)(sg.K).map(({middle:e,facing:t,flux:r})=>{let a=t[1]>.5?u.floor:u.walls,l=[a[0]*r*sg.d[0],a[1]*r*sg.d[1],a[2]*r*sg.d[2]];return`Bounce(${oA(e)}, ${oA(t)}, ${oA(l)})`}),s=u.shrubs.map(({at:[e,t],draw:r})=>{let[a,,l]=(0,eP.u)([e,0,t],eH.G);return`vec3f(${a.toFixed(4)}, ${l.toFixed(4)}, ${r.toFixed(4)})`}),n=(o=u.boxes.map(({min:e,max:t})=>`Slab(${oA(e)}, ${oA(t)})`)).length>0?o:["Slab(vec3f(-9.0), vec3f(-9.0))"],(0,ey.K)("reception/sunlit",`
/// A part of a thing standing in the beam, as the box it fills.
struct Slab {
  low: vec3f,
  high: vec3f,
};

const SLABS = array<Slab, ${String(n.length)}>(
  ${n.join(",\n  ")},
);

/// How far a ray runs through a box before its shadow begins: a point on
/// a part's own face, its box a hair off the face, sees none of it.
const SLAB_BIAS = 0.003;

/// How much of a ray from \`p\` along \`dir\` passes \`slab\`, its edge
/// softening as the sun's width has it the farther the box. Only the run
/// through the box ahead of \`p\` counts, so a part's faces toward the sun
/// lie in no shadow of its own and those away from it in all of it.
fn slabShade(p: vec3f, dir: vec3f, slab: Slab) -> f32 {
  let a = (slab.low - p) / dir;
  let b = (slab.high - p) / dir;
  let near = min(a, b);
  let far = max(a, b);
  let enters = max(max(near.x, max(near.y, near.z)), 0.0);
  let leaves = min(far.x, min(far.y, far.z));
  let soft = 0.01 + SUN_SPREAD * enters;
  return 1.0 - smoothstep(0.0, soft, leaves - enters - SLAB_BIAS);
}

const SHRUBS = array<vec3f, ${String(s.length)}>(${s.join(", ")});

fn sunShade(p: vec3f, dir: vec3f) -> f32 {
  var shade = 1.0;
  for (var i = 0; i < ${String(s.length)}; i++) {
    shade *= shrubShade(p, dir, SHRUBS[i]);
  }
  for (var i = 0; i < ${String(n.length)}; i++) {
    shade *= slabShade(p, dir, SLABS[i]);
  }
  return shade;
}

/// A place the beam lands: where, the way it faces, and the light it
/// throws back times its size.
struct Bounce {
  at: vec3f,
  facing: vec3f,
  light: vec3f,
};

const BOUNCES = array<Bounce, ${String(l.length)}>(
  ${l.join(",\n  ")},
);

fn sunBounce(p: vec3f, normal: vec3f) -> vec3f {
  var sum = vec3f(0.0);
  for (var i = 0; i < ${String(l.length)}; i++) {
    let bounce = BOUNCES[i];
    sum += bounce.light * patchLight(p, normal, bounce.at, bounce.facing);
  }
  return sum;
}

fn themeLight(s: Surf, m: Material) -> vec3f {
  return ${oE(`sunlitRoom(s, m, ${oA(u.ambient)})`,u)} + sunShaft(s);
}
${oz(u)}
`,oC,oM))]}},iU=(0,ey.K)("cube/entities/theme/workplace/school-corridor/config/school-corridor",`
fn lino(s: Surf) -> Material {
  let tile = tiling(s.uv, 0.3, 0.003, 41u);
  let at = vec2i(floor(s.uv / 0.3));
  let cream = vec3f(0.36, 0.32, 0.23);
  let red = vec3f(0.2, 0.035, 0.025);
  let marble = 0.8 + 0.3 * fbm(s.uv * 14.0 + tile.y * 40.0, 42u, 3);
  let scuff = 1.0 - 0.35 * smoothstep(0.5, 0.8, fbm(s.uv * 1.3, 43u, 3));
  let colour = mix(cream, red, f32((at.x + at.y) & 1)) * marble * scuff;
  let floor = polished(colour * mix(0.5, 1.0, tile.x), 0.8 * scuff);
  return embossed(s, floor, tile.x + 2.0 * fbm(s.uv * 1.8, 48u, 3), 0.0025);
}

fn twoTone(s: Surf) -> Material {
  let h = s.p.y;
  let roller = fbm(s.uv * 26.0, 44u, 3);
  let upper = plaster(s, vec3f(0.44, 0.42, 0.31));
  let teal = vec3f(0.025, 0.14, 0.14) * (0.92 + 0.12 * roller);
  let chipped =
    step(
      0.9,
      fbm(s.uv * 5.0, s.seed ^ 0x45u, 3) + 0.25 * valueNoise(s.uv * 60.0, 46u),
    );
  let low = 1.0 - smoothstep(1.35, 1.354, h);
  let lower = mix(teal, vec3f(0.36, 0.34, 0.29), chipped);
  let painted = mix(upper, lower, low);
  let albedo = mix(painted, vec3f(0.012, 0.04, 0.04), band(h, 1.35, 0.03));
  let stained = mix(albedo, albedo * vec3f(0.55, 0.5, 0.35), damp(s));
  let wall = polished(stained, 0.05 + 0.55 * low * (1.0 - chipped));
  return embossed(s, wall, 0.4 * roller - chipped * low, 0.003);
}

fn peeling(s: Surf) -> Material {
  let crack = worley(s.uv * 2.2, s.seed ^ 0x47u);
  let peel = smoothstep(0.03, 0.0, abs(crack.x - 0.42)) * step(0.6, crack.y);
  let white =
    plaster(s, vec3f(0.44, 0.44, 0.4))
      * (1.0 - 0.5 * peel)
      * (1.0 - 0.6 * damp(s));
  return embossed(s, glowing(white, lampGlow(s, lamps())), -peel, 0.01);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return twoTone(s);
    }
    case FLOOR, OWNED: {
      return lino(s);
    }
    case CEILING: {
      return peeling(s);
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,oy,oN,oR),iB={name:"School corridor",air:lL(lR(725010)),pillar:.025,dark:.12,sound:{footing:"tile",hum:100,air:.1,echo:2.2},decor:[{thing:"locker",perRoom:1.5},{thing:"bench",perRoom:.4},{thing:"radiator",perRoom:.5},{thing:"notice-board",perRoom:.4},{thing:"wet-floor-sign",perRoom:.1},{thing:"exit-sign",perRoom:.15}],shader:{...iU,needs:[...iU.needs,oT("school-corridor",{lamp:[1.3,1.44,1.52],ambient:[.006,.008,.01],grid:2,panel:[.16,1.4],stutter:.3,visibility:38,exposure:1,glow:.16,fringe:.006,vignette:.4,noise:.02})]}},i$=(0,ey.K)("cube/entities/theme/workplace/server-floor/config/server-floor",`
fn lamps() -> Lamps {
  return
    Lamps(
      vec3f(0.3, 0.45, 0.72),
      vec3f(0.003, 0.005, 0.01),
      2,
      vec2f(0.08, 1.5),
      0.1,
    );
}

/// The cold air under the floor, breathing: what its light is times.
fn underfloor(s: Surf) -> vec3f {
  let breath = 0.8 + 0.2 * sin(s.time * 0.9 + f32(s.cell.x + s.cell.y) * 0.7);
  return vec3f(0.03, 0.16, 0.55) * breath;
}

fn racks(s: Surf) -> Material {
  let h = s.p.y;
  let along = wallAlong(s);
  let fine = valueNoise(s.uv * 120.0, 131u);
  // Over the racks, and where a doorway may cut one in place of the rack: the
  // dark, and a yellow trough of fibre.
  if (h > 2.02 || uncut(s, 0.625) < 0.5) {
    let trough = band(h, 2.14, 0.12);
    let clip = band(fract(along / 0.625) * 0.625, 0.3125, 0.03);
    let yellow =
      vec3f(0.5, 0.36, 0.02) * (0.8 + 0.3 * fine) * (1.0 - 0.6 * clip);
    return
      embossed(
        s,
        polished(mix(vec3f(0.01, 0.011, 0.013), yellow, trough), 0.35 * trough),
        trough,
        0.02,
      );
  }
  let bay = along / 0.625;
  let x = fract(bay);
  let side = u32(s.normal.x * 2.0 + 3.0) + 8u * u32(s.normal.z * 2.0 + 3.0);
  let rack = hashOf(s.seed, u32(bay) + 64u * side);
  let frame =
    1.0 - smoothstep(
      0.022,
      0.028,
      min(min(x, 1.0 - x) * 0.625, min(h - 0.06, 2.02 - h)),
    );
  let grip = band(x, 0.9, 0.025) * band(h, 1.05, 0.22);

  // Behind the door's mesh, a unit to every 4.45 cm, most of them filled.
  let unit = i32(floor(h / 0.0445));
  let word = hashOf(rack, u32(unit));
  let filled = unitOf(word) < 0.72 && unitOf(rack) < 0.9;
  let lip = smoothstep(0.0, 0.006, fract(h / 0.0445) * 0.0445);
  let face =
    select(
      vec3f(0.006),
      vec3f(0.035, 0.037, 0.04) * (0.6 + 0.8 * unitOf(mix32(word))),
      filled,
    );
  let mesh =
    0.55 + 0.45 * smoothstep(
      0.2,
      0.4,
      length(fract(vec2f(along, h) / 0.009) - 0.5),
    );
  let near = 1.0 - smoothstep(0.004, 0.02, fwidth(along) + fwidth(h));
  var albedo = face * lip * mix(0.78, mesh, near);

  // Its lamps: sixteen places across, a few lit, each to its own beat.
  let place = vec2i(i32(floor(x * 16.0)), unit);
  let led = hashOf(word, u32(place.x));
  let beat = u32(s.time * (1.0 + 7.0 * unitOf(mix32(led)))) + s.hour;
  let on = unitOf(hashOf(led, beat)) < select(0.55, 1.0, (led & 3u) == 0u);
  let dot = (fract(vec2f(x * 16.0, h / 0.0445)) - 0.5) * vec2f(0.039, 0.0445);
  let lamp = 1.0 - smoothstep(0.004, 0.008, length(dot));
  let kind = unitOf(mix32(led ^ 0x51u));
  let hue =
    select(
      select(vec3f(0.1, 1.0, 0.25), vec3f(1.0, 0.5, 0.05), kind > 0.7),
      vec3f(0.15, 0.4, 1.0),
      kind > 0.86,
    );
  let alarm = (led & 0xffu) == 7u;
  let lit = filled && unitOf(led) < 0.16 && x > 0.12 && x < 0.84 && on;
  // Lamps smaller than a pixel go out rather than sparkle.
  let shown =
    f32(lit)
      * lamp
      * (1.0 - smoothstep(0.01, 0.035, fwidth(along) + fwidth(h)));
  let glow = select(hue, vec3f(1.0, 0.03, 0.02), alarm) * (5.0 * shown);

  albedo =
    mix(
      mix(albedo, vec3f(0.012, 0.012, 0.014), frame),
      vec3f(0.2, 0.21, 0.22),
      grip,
    );
  let door =
    Material(
      albedo * (0.85 + 0.3 * fine),
      glow,
      0.25 + 0.4 * frame + 0.3 * grip,
      vec3f(0.0),
    );
  return embossed(s, door, frame + 2.0 * grip - 0.5 * (1.0 - lip), 0.004);
}

fn accessFloor(s: Surf) -> Material {
  let tile = tiling(s.uv, 0.625, 0.007, 132u);
  let chips = worley(s.uv * 60.0, 133u);
  let scratch =
    smoothstep(
      0.7,
      0.85,
      fbm(
        vec2f(s.uv.x * 3.0 + s.uv.y * 2.0, s.uv.y * 60.0 - s.uv.x * 40.0),
        134u,
        3,
      ),
    );
  let laminate =
    vec3f(0.17, 0.175, 0.185)
      * (0.8 + 0.1 * tile.y + 0.25 * step(0.3, chips.x) * chips.y)
      * (1.0 - 0.25 * scratch);
  let cold = underfloor(s);
  // One tile in seven is a grille; one in a hundred was lifted and never put back.
  let grille = step(tile.y, 0.14);
  let lifted = step(0.99, tile.y);
  let hole = 1.0 - smoothstep(0.26, 0.36, length(fract(s.uv / 0.03125) - 0.5));
  let near = 1.0 - smoothstep(0.012, 0.05, fwidth(s.uv.x) + fwidth(s.uv.y));
  let open = max(grille * mix(0.35, hole, near), lifted) * tile.x;
  let albedo = mix(vec3f(0.01), laminate, tile.x) * (1.0 - open);
  let depth = fbm(s.uv * 3.0, 135u, 3);
  let glow =
    cold
      * open
      * mix(0.9, 0.25 + 0.5 * depth, lifted) + cold * (0.5 * (1.0 - tile.x));
  let floorTile =
    Material(albedo, glow, 0.62 * tile.x * (1.0 - open), vec3f(0.0));
  return
    embossed(
      s,
      floorTile,
      tile.x * (1.0 + 0.3 * tile.y) - open - 0.2 * scratch,
      0.003,
    );
}

fn cableTrays(s: Surf) -> Material {
  let dust = fbm(s.uv * 2.0, 136u, 3);
  var albedo = vec3f(0.016, 0.018, 0.024) * (0.6 + 0.8 * dust);
  var height = 0.0;
  // A ladder tray down the middle, and what lies in it.
  let across = s.p.x - 2.5;
  let within = 1.0 - smoothstep(0.2, 0.204, abs(across));
  let strand = floor(across / 0.024);
  let word = cellHash(vec2i(i32(strand), i32(s.cell.x)), 137u);
  let sag = 0.012 * sin(s.uv.y * 2.3 + unitOf(word) * 6.0);
  let core = abs(fract((across + sag) / 0.024) - 0.5) * 2.0;
  let kind = unitOf(mix32(word));
  let jacket =
    select(
      select(vec3f(0.02, 0.02, 0.024), vec3f(0.02, 0.06, 0.22), kind > 0.6),
      vec3f(0.4, 0.3, 0.02),
      kind > 0.85,
    );
  let cable = jacket * 0.5 * (0.25 + 0.75 * sqrt(max(1.0 - core * core, 0.0)));
  let rung = band(fract(s.uv.y / 0.3) * 0.3, 0.15, 0.03);
  let rail = band(abs(across), 0.2, 0.025);
  let steel = vec3f(0.22, 0.23, 0.24);
  let ladder = clamp(rail + rung * within, 0.0, 1.0);
  albedo = mix(mix(albedo, cable, within), steel * (0.7 + 0.5 * dust), ladder);
  height = mix(height, 0.5 + 0.3 * (1.0 - core), within) + ladder;
  return
    embossed(
      s,
      Material(albedo, lampGlow(s, lamps()), 0.2 * within, vec3f(0.0)),
      height,
      0.03,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return racks(s);
    }
    case FLOOR, OWNED: {
      return accessFloor(s);
    }
    case CEILING: {
      return cableTrays(s);
    }
    case TRIM: {
      return
        polished(
          vec3f(0.2, 0.21, 0.22) * (0.8 + 0.3 * valueNoise(s.uv * 90.0, 138u)),
          0.3,
        );
    }
    default: {
      return stuff(s);
    }
  }
}

fn themeLight(s: Surf, m: Material) -> vec3f {
  var colour = roomLight(s, m, lamps());
  let normal = normalize(s.normal + m.relief);
  // The floor's glow reaches whatever stands on it, less the higher it is,
  // and the racks' lamps wash the floor at their feet.
  let rising =
    (0.35 + 0.65 * max(-normal.y, 0.0))
      * exp(-s.p.y / 0.55)
      * step(normal.y, 0.5);
  colour += m.albedo * underfloor(s) * (1.2 * rising);
  if (s.normal.y > 0.5) {
    let toSide = toSides(s);
    var wash = 0.0;
    for (var side = 0u; side < 4u; side++) {
      if (closedAt(s, side)) {
        wash += exp(-toSide[side] / 0.45);
      }
    }
    let flicker =
      0.75 + 0.25 * valueNoise(vec2f(s.time * 3.0, f32(s.seed & 255u)), 139u);
    colour += m.albedo * vec3f(0.02, 0.11, 0.05) * (wash * flicker);
  }
  return haze(colour, s, AIR, 24.0);
}

fn themeLens(l: Lens) -> vec3f {
  let seen = through(l, 0.34, 0.008) * 1.35;
  // The shutter rolls against the lamps' flicker: a dim bar climbs the frame.
  let bar = 0.93 + 0.07 * sin((l.uv.y * 2.5 + l.time * 0.6) * 6.2832);
  let graded = tonemap(seen * bar) * vec3f(0.92, 1.0, 1.1);
  let line = 0.985 + 0.015 * sin(l.pixel.y * 3.1416);
  return graded * line * vignette(l, 0.5) + grain(l) * 0.03;
}
`,ox,sI.f,oy,oN,iF,oR,oM),ij=lL(lR(198416)),iK=(0,ey.K)("cube/entities/theme/workplace/service-corridor/config/service-corridor",`
fn blockwork(s: Surf) -> Material {
  let h = s.p.y;
  let row = floor(h / 0.2);
  let at = vec2f(s.uv.x / 0.4 + 0.5 * (row - 2.0 * floor(row * 0.5)), h / 0.2);
  let f = fract(at);
  let joint = min(min(f.x, 1.0 - f.x) * 0.4, min(f.y, 1.0 - f.y) * 0.2);
  let mortar = 1.0 - smoothstep(0.003, 0.013, joint);
  let block = unitOf(cellHash(vec2i(floor(at)), 101u));
  let pores = valueNoise(s.uv * 130.0, 102u);
  let pits = smoothstep(0.78, 0.86, valueNoise(s.uv * 90.0, 103u));
  let grime = fbm(s.uv * 0.9, s.seed ^ 0x68u, 4);

  let low = 1.0 - smoothstep(0.98, 0.984, h);
  let white = vec3f(0.5, 0.5, 0.45) * (0.8 + 0.1 * block + 0.2 * grime);
  let grey = vec3f(0.15, 0.17, 0.17) * (0.85 + 0.1 * block + 0.2 * grime);
  // Trolleys take the paint off below the rail, down to the block.
  let gouge = fbm(vec2f(s.uv.x * 1.1, h * 22.0), 104u, 3);
  let scraped =
    low
      * smoothstep(0.58, 0.66, gouge + 0.12 * pores)
      * smoothstep(0.12, 0.35, h);
  let bare = vec3f(0.3, 0.29, 0.27) * (0.8 + 0.3 * pores);
  // Hands and shoulders grey the white at their height.
  let handled =
    band(h, 1.35, 0.5) * smoothstep(
      0.4,
      0.75,
      fbm(vec2f(s.uv.x * 0.8, h * 3.0), 105u, 3),
    );
  var albedo =
    mix(mix(white * (1.0 - 0.3 * handled), grey, low), bare, scraped);
  albedo *= (1.0 - 0.35 * mortar) * (1.0 - 0.25 * pits) * (1.0 - 0.5 * damp(s));

  // A rubber rail takes what the trolleys would give the wall.
  let rail = band(h, 0.9, 0.16);
  let lip = 1.0 - smoothstep(0.0, 0.08, abs(h - 0.9));
  let nicked =
    smoothstep(0.6, 0.8, fbm(vec2f(s.uv.x * 3.0, h * 40.0), 106u, 3));
  let rubber = vec3f(0.018, 0.018, 0.02) * (1.0 + 2.0 * nicked);
  let skirt = 1.0 - smoothstep(0.1, 0.104, h);
  albedo = mix(mix(albedo, rubber, rail), vec3f(0.02), skirt);

  let wall =
    polished(
      albedo,
      mix(0.12 + 0.3 * low * (1.0 - scraped), 0.3, max(rail, skirt)),
    );
  let height =
    (0.15 * pores - mortar - 0.5 * pits - 0.6 * scraped) * (1.0 - rail)
      + 6.0 * rail * lip
      + 2.0 * skirt;
  return embossed(s, wall, height, 0.004);
}

fn epoxy(s: Surf) -> Material {
  let flow = fbm(s.uv * 1.1, 111u, 4);
  let fleck = valueNoise(s.uv * 170.0, 112u);
  let red = vec3f(0.27, 0.045, 0.03) * (0.75 + 0.4 * flow);
  // Worn down to the slab where everything turns.
  let bared =
    smoothstep(
      0.7,
      0.74,
      fbm(s.uv * 0.45, 113u, 4) + 0.08 * fbm(s.uv * 9.0, 117u, 3),
    );
  let slab =
    vec3f(0.17, 0.17, 0.16) * (0.85 + 0.2 * fleck) * (0.8 + 0.4 * flow);
  // Wheels leave rubber both ways.
  let east =
    smoothstep(0.62, 0.8, fbm(vec2f(s.uv.x * 0.25, s.uv.y * 16.0), 114u, 3));
  let south =
    smoothstep(0.66, 0.82, fbm(vec2f(s.uv.x * 16.0, s.uv.y * 0.25), 115u, 3));
  let tracked = 1.0 - 0.55 * max(east, south);

  // A yellow line keeps trolleys off every wall there is.
  let line =
    band(wallInset(s), 0.4, 0.09) * smoothstep(
      0.3,
      0.5,
      fbm(s.uv * 3.0, 116u, 3) + 0.2 * fleck,
    );
  let cut = 1.0 - smoothstep(0.004, 0.012, toNearestSide(s));

  var albedo =
    mix(mix(red, slab, bared), vec3f(0.55, 0.4, 0.03), line * (1.0 - bared));
  albedo *= tracked * (1.0 - 0.7 * cut);
  let gloss = mix(0.88, 0.25, bared) * (0.75 + 0.25 * tracked);
  return
    embossed(
      s,
      polished(albedo, gloss),
      2.0 * flow - 3.0 * cut - bared * (1.0 + 0.3 * fleck),
      0.0015,
    );
}

fn openDeck(s: Surf) -> Material {
  // Steel decking sprayed black, flutes running south.
  let flute = smoothstep(0.25, 0.75, 0.5 + 0.5 * cos(s.uv.x * 6.2832 / 0.22));
  let spray = valueNoise(s.uv * 60.0, 121u);
  var albedo = vec3f(0.022, 0.022, 0.024) * (0.6 + 0.5 * flute + 0.4 * spray);
  var height = 0.25 * flute;
  var gloss = 0.1;

  // The air duct, galvanised, down the middle; its seams and hangers.
  let across = s.p.z - 2.5;
  let duct = 1.0 - smoothstep(0.36, 0.365, abs(across));
  let spangle = worley(s.uv * 45.0, 122u);
  let seam = band(fract(s.uv.x / 1.25) * 1.25, 0.625, 0.03);
  let zinc =
    vec3f(0.3, 0.32, 0.33) * (0.85 + 0.15 * spangle.y) * (1.0 - 0.5 * seam);
  albedo = mix(albedo, zinc, duct);
  gloss = mix(gloss, 0.5, duct);
  height =
    mix(
      height,
      1.0 + 0.15 * seam + 0.05 * spangle.y,
      1.0 - smoothstep(0.3, 0.37, abs(across)),
    );

  // Three conduits and a sprinkler line keep it company.
  let run = s.p.z - 0.55;
  for (var i = 0; i < 3; i++) {
    let off = (run - f32(i) * 0.07) / 0.02;
    let tube = 1.0 - smoothstep(0.85, 1.0, abs(off));
    let round = sqrt(max(1.0 - off * off, 0.0));
    albedo = mix(albedo, vec3f(0.28, 0.29, 0.3) * (0.3 + 0.7 * round), tube);
    height = mix(height, 0.3 + 0.3 * round, tube);
  }
  let main = (s.p.z - 4.45) / 0.04;
  let pipe = 1.0 - smoothstep(0.9, 1.0, abs(main));
  let body = sqrt(max(1.0 - main * main, 0.0));
  albedo = mix(albedo, vec3f(0.42, 0.04, 0.03) * (0.3 + 0.7 * body), pipe);
  gloss = mix(gloss, 0.4, pipe);
  height = mix(height, 0.4 + 0.4 * body, pipe);

  return
    embossed(
      s,
      Material(albedo, lampGlow(s, lamps()), gloss, vec3f(0.0)),
      height,
      0.12,
    );
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return blockwork(s);
    }
    case FLOOR, OWNED: {
      return epoxy(s);
    }
    case CEILING: {
      return openDeck(s);
    }
    case TRIM: {
      // A steel corner guard to the rail's height, bare paint above.
      let guard = 1.0 - smoothstep(1.2, 1.204, s.p.y);
      let brushed = valueNoise(vec2f(s.uv.x * 8.0, s.p.y * 260.0), 123u);
      let steel = vec3f(0.34, 0.35, 0.36) * (0.75 + 0.3 * brushed);
      let paint =
        vec3f(0.5, 0.5, 0.45) * (0.85 + 0.2 * fbm(s.uv * 3.0, 124u, 3));
      return polished(mix(paint, steel, guard), mix(0.1, 0.6, guard));
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,oy,oN,iF,oR),iY={name:"Service corridor",air:lL(lR(1053202)),pillar:.02,dark:.06,sound:{footing:"concrete",hum:100,air:.6,echo:1.8},decor:[{thing:"crate",perRoom:.5},{thing:"cardboard-box",perRoom:.8},{thing:"shopping-cart",perRoom:.2},{thing:"bin",perRoom:.4},{thing:"fire-extinguisher",perRoom:.3},{thing:"vent",perRoom:.4},{thing:"wet-floor-sign",perRoom:.15},{thing:"mannequin",perRoom:.04},{thing:"ladder",perRoom:.08}],shader:{...iK,needs:[...iK.needs,oT("service-corridor",{lamp:[1.25,1.45,1.3],ambient:[.007,.009,.008],grid:2,panel:[2.36,.09],stutter:.06,visibility:55,exposure:1,glow:.18,fringe:.005,vignette:.38,noise:.016})]}},iX=(0,ey.K)("cube/entities/theme/workplace/stairwell/config/stairwell",`
fn studded(s: Surf) -> Material {
  let at = s.uv / 0.05;
  // Studs finer than a pixel are left out rather than left to shimmer.
  let fine = 1.0 - smoothstep(0.3, 1.1, fwidth(at.x) + fwidth(at.y));
  let stud = (1.0 - smoothstep(0.24, 0.33, length(fract(at) - 0.5))) * fine;
  let grime = fbm(s.uv * 0.9, 61u, 4);
  let dust = smoothstep(0.35, 0.8, fbm(s.uv * 3.1, 62u, 4));
  let rubber =
    vec3f(0.03, 0.042, 0.04) * (0.7 + 0.6 * grime) * (1.0 + 0.9 * stud);
  let trodden =
    mix(rubber, vec3f(0.12, 0.115, 0.1), 0.3 * dust * (1.0 - 0.6 * stud));
  // Every room's edge is a step's edge: a ribbed yellow nosing, worn through.
  let edge = toNearestSide(s);
  let worn = smoothstep(0.38, 0.5, fbm(s.uv * 5.0, 63u, 3));
  let rib = 0.5 + 0.5 * cos(edge * 6.2832 / 0.014);
  let nosing = band(edge, 0.085, 0.09) * worn;
  let yellow = vec3f(0.5, 0.36, 0.03) * (0.55 + 0.45 * rib);
  let floor = polished(mix(trodden, yellow, nosing), mix(0.28, 0.08, dust));
  return embossed(s, floor, stud + 0.4 * nosing * rib + 0.6 * grime, 0.004);
}

fn boardMarked(s: Surf) -> Material {
  let h = s.p.y;
  let board = h / 0.14;
  let row = i32(floor(board));
  let plank = vec2i(i32(floor(s.uv.x / 2.4 + f32(row) * 0.37)), row);
  let tone = unitOf(cellHash(plank, 71u));
  let grain = fbm(vec2f(s.uv.x * 2.5 + tone * 9.0, h * 80.0), 72u, 3);
  let seam = smoothstep(0.0, 0.07, min(fract(board), 1.0 - fract(board)));
  let pour = fbm(s.uv * 0.7, s.seed ^ 0x73u, 4);
  let raw =
    vec3f(0.2, 0.2, 0.185)
      * (0.6 + 0.2 * tone + 0.22 * grain + 0.4 * pour)
      * (0.82 + 0.18 * seam);
  // The formwork's tie holes, plugged and stained below.
  let tie = vec2f(spaced(s.uv.x, 1.2), spaced(h - 0.3, 0.7));
  let hole = 1.0 - smoothstep(0.016, 0.026, length(tie));
  let weep =
    (1.0 - smoothstep(0.0, 0.03, abs(tie.x)))
      * smoothstep(0.0, -0.3, tie.y)
      * step(tie.y, 0.0);
  let concrete =
    raw * (1.0 - 0.75 * hole) * (1.0 - 0.3 * weep) * (1.0 - 0.45 * damp(s));

  let low = 1.0 - smoothstep(1.1, 1.104, h);
  let roller = fbm(s.uv * 20.0, 74u, 3);
  let chipped =
    step(
      0.84,
      fbm(s.uv * 4.0, s.seed ^ 0x75u, 3) + 0.22 * valueNoise(s.uv * 50.0, 76u),
    );
  let scuffed =
    1.0 - 0.4
      * smoothstep(0.5, 0.2, h)
      * fbm(vec2f(s.uv.x * 1.5, h * 30.0), 77u, 3);
  let grey = vec3f(0.11, 0.15, 0.16) * (0.9 + 0.2 * roller) * scuffed;
  let dado = mix(grey, concrete, chipped);
  let red = vec3f(0.36, 0.03, 0.02) * (0.85 + 0.3 * roller);
  let line = band(h, 1.15, 0.06) * (1.0 - chipped);

  // The floor's number, at the wall's west or north end, where no notice
  // hangs; now and then a room is sure it is some other floor.
  let roll = hashOf(s.seed, 0x78u);
  let number = select(4u, (roll >> 4u) % 10u, roll % 9u == 0u);
  let fade = smoothstep(0.3, 0.5, fbm(s.uv * 9.0, 79u, 3) + 0.25 * grain);
  let figure =
    stencilDigit(
      vec2f(markAlong(s, 0.6, 0.32), h - 1.36) / 0.32,
      number,
    ) * fade;

  let albedo =
    mix(
      mix(mix(concrete, dado, low), red, line),
      vec3f(0.025, 0.025, 0.03),
      0.85 * figure,
    );
  let wall = polished(albedo, 0.03 + 0.5 * low * (1.0 - chipped) + 0.3 * line);
  let height =
    0.5 * seam + 0.25 * grain - 1.5 * hole + low * (0.5 * roller - chipped);
  return embossed(s, wall, height, 0.004);
}

fn soffit(s: Surf) -> Material {
  // The flight above from below: long treads, short risers.
  let ramp = fract(s.uv.y / 0.3);
  let riser = smoothstep(0.76, 0.8, ramp);
  let saw = select(ramp / 0.78, (1.0 - ramp) / 0.22, ramp > 0.78);
  let off = s.p.xz - ROOM.xz * 0.5;
  let r = length(off);
  // The lamp sits on a flat pad cast into the flight.
  let pad = smoothstep(0.24, 0.4, r);
  let mottle = fbm(s.uv * 3.0, 81u, 4);
  let concrete =
    vec3f(0.21, 0.21, 0.195)
      * (0.65 + 0.5 * mottle)
      * (1.0 - 0.4 * riser * pad)
      * (1.0 - 0.55 * damp(s));
  let glass = 1.0 - smoothstep(0.15, 0.165, r);
  let bezel = band(r, 0.19, 0.045);
  let cage =
    clamp(
      band(off.x, 0.0, 0.014) + band(off.y, 0.0, 0.014) + band(r, 0.085, 0.014),
      0.0,
      1.0,
    );
  let prism = 0.75 + 0.25 * cos(r * 6.2832 / 0.022);
  let level = lampLevel(s, vec2i(0), litOf(s), lamps().stutter);
  let glow =
    lamps().colour * (GLARE * glass * (1.0 - 0.85 * cage) * prism * level);
  let albedo =
    mix(
      mix(concrete, vec3f(0.3, 0.32, 0.28), glass),
      vec3f(0.015),
      clamp(bezel + cage * glass, 0.0, 1.0),
    );
  return embossed(s, glowing(albedo, glow), saw * pad + 0.05 * mottle, 0.16);
}

fn themeMaterial(s: Surf) -> Material {
  switch s.kind {
    case WALL: {
      return boardMarked(s);
    }
    case FLOOR, OWNED: {
      return studded(s);
    }
    case CEILING: {
      return soffit(s);
    }
    case TRIM: {
      let pour = fbm(s.uv * vec2f(6.0, 1.2), 82u, 4);
      return matte(vec3f(0.3, 0.3, 0.28) * (0.65 + 0.5 * pour));
    }
    default: {
      return stuff(s);
    }
  }
}
`,ox,sI.f,oy,oN,iF,oR),iV=[[iq,oV,oq,o6,iT,o5,o0,oB,{name:"Den",air:oj,pillar:.016,dark:.1,sound:{footing:"soft",hum:0,air:.04,echo:.2},decor:[{thing:"sofa",perRoom:.8},{thing:"armchair",perRoom:.6},{thing:"tv",perRoom:.6},{thing:"bookshelf",perRoom:.5},{thing:"floor-lamp",perRoom:.4},{thing:"rug",perRoom:.3},{thing:"cardboard-box",perRoom:.2}],shader:o$},nW,nO],[iC,{name:"Stairwell landing",air:lL(lR(790541)),pillar:.035,dark:.14,sound:{footing:"concrete",hum:50,air:.3,echo:3.4},decor:[{thing:"staircase",perRoom:.35},{thing:"pipe",perRoom:.8},{thing:"fire-extinguisher",perRoom:.4},{thing:"exit-sign",perRoom:.5},{thing:"bin",perRoom:.1},{thing:"traffic-cone",perRoom:.05}],shader:{...iX,needs:[...iX.needs,oT("stairwell",{lamp:[2.1,2.4,1.9],ambient:[.006,.008,.006],grid:1,panel:[.3,.3],stutter:.2,visibility:30,exposure:1.1,glow:.2,fringe:.006,vignette:.45,noise:.022})]}},iP,iL,{name:"Conference hotel",air:i_,pillar:.04,dark:.3,sound:{footing:"carpet",hum:60,air:.25,echo:.4},decor:[{thing:"chair-stack",perRoom:.8},{thing:"potted-plant",perRoom:.6},{thing:"armchair",perRoom:.4},{thing:"mirror",perRoom:.3},{thing:"water-cooler",perRoom:.15},{thing:"whiteboard",perRoom:.15},{thing:"curtain",perRoom:.3},{thing:"payphone",perRoom:.1},{thing:"exit-sign",perRoom:.2}],shader:iD},ia,{name:"Server floor",air:ij,pillar:.02,dark:.4,sound:{footing:"hollow",hum:180,air:.9,echo:.5},decor:[{thing:"server-rack",perRoom:1.6},{thing:"cable-reel",perRoom:.2},{thing:"vent",perRoom:.6},{thing:"crate",perRoom:.15},{thing:"fire-extinguisher",perRoom:.3},{thing:"office-chair",perRoom:.08},{thing:"ladder",perRoom:.06},{thing:"monolith",perRoom:.02}],shader:i$},nf,nA,{name:"Normals",air:nv,pillar:.03,dark:0,sound:{footing:"tile",hum:0,air:.1,echo:1.2},decor:[{thing:"monolith",perRoom:.3},{thing:"barrel",perRoom:.4},{thing:"bench",perRoom:.3},{thing:"staircase",perRoom:.1}],shader:np},{name:"Point cloud",air:[0,0,0],pillar:.03,dark:0,sound:{footing:"hollow",hum:0,air:.02,echo:3},decor:[{thing:"mannequin",perRoom:.4},{thing:"ladder",perRoom:.2},{thing:"chair-stack",perRoom:.3},{thing:"potted-plant",perRoom:.3},{thing:"staircase",perRoom:.1}],shader:nx}],[iB,{name:"Playground under a painted sky",air:iE,pillar:.02,dark:.03,sound:{footing:"soft",hum:0,air:.1,echo:.9},decor:[{thing:"slide",perRoom:.7},{thing:"balloon",perRoom:.6},{thing:"bench",perRoom:.5},{thing:"traffic-cone",perRoom:.3},{thing:"ladder",perRoom:.3},{thing:"potted-plant",perRoom:.4},{thing:"bin",perRoom:.2}],shader:iA},{name:"My house",air:oY,pillar:.018,dark:.1,sound:{footing:"hollow",hum:0,air:.02,echo:.15},decor:[{thing:"bed",perRoom:.3},{thing:"sofa",perRoom:.3},{thing:"tv",perRoom:.3},{thing:"potted-plant",perRoom:.5},{thing:"balloon",perRoom:.4},{thing:"armchair",perRoom:.3},{thing:"bookshelf",perRoom:.2}],shader:oK},{name:"Nursery, night",air:o7,pillar:.016,dark:.12,sound:{footing:"carpet",hum:0,air:.02,echo:.25},decor:[{thing:"bed",perRoom:.8},{thing:"wardrobe",perRoom:.5},{thing:"bookshelf",perRoom:.4},{thing:"balloon",perRoom:.3},{thing:"curtain",perRoom:.5},{thing:"window",perRoom:.4},{thing:"slide",perRoom:.08},{thing:"cardboard-box",perRoom:.3}],shader:o8},iI,ic,iw,iR,iy,{name:"Grandmother’s",air:oQ,pillar:.016,dark:.06,sound:{footing:"carpet",hum:0,air:.03,echo:.3},decor:[{thing:"armchair",perRoom:1},{thing:"sofa",perRoom:.4},{thing:"floor-lamp",perRoom:.5},{thing:"tv",perRoom:.3},{thing:"wall-clock",perRoom:.4},{thing:"bookshelf",perRoom:.3},{thing:"curtain",perRoom:.5},{thing:"potted-plant",perRoom:.5}],shader:oZ},{name:"Fig. 49",air:nj,pillar:.022,dark:0,sound:{footing:"hollow",hum:0,air:.02,echo:.1},decor:[{thing:"whiteboard",perRoom:.4},{thing:"desk",perRoom:.3},{thing:"bookshelf",perRoom:.3},{thing:"ladder",perRoom:.1}],shader:n$}],[{name:"Indoor pool",air:iM,pillar:.035,dark:.04,sound:{footing:"wet",hum:50,air:.35,echo:3.4},decor:[{thing:"pool-ladder",perRoom:.6},{thing:"drain",perRoom:.5},{thing:"bench",perRoom:.3},{thing:"wet-floor-sign",perRoom:.2},{thing:"potted-plant",perRoom:.3},{thing:"wall-clock",perRoom:.15},{thing:"locker",perRoom:.2}],shader:ik},{name:"Arcade",air:ii,pillar:.025,dark:.1,sound:{footing:"carpet",hum:60,air:.15,echo:.6},decor:[{thing:"arcade-cabinet",perRoom:2.4},{thing:"vending-machine",perRoom:.4},{thing:"chair-stack",perRoom:.2},{thing:"bin",perRoom:.3},{thing:"exit-sign",perRoom:.2},{thing:"payphone",perRoom:.15},{thing:"socket",perRoom:.6}],shader:io},ip,{name:"Glow golf",air:ig,pillar:.02,dark:0,sound:{footing:"carpet",hum:60,air:.15,echo:.5},decor:[{thing:"traffic-cone",perRoom:.6},{thing:"barrel",perRoom:.5},{thing:"monolith",perRoom:.2},{thing:"balloon",perRoom:.4},{thing:"bench",perRoom:.3},{thing:"bin",perRoom:.2},{thing:"exit-sign",perRoom:.3}],shader:iv},is,nB,nq,nD,{name:"Flat fields",air:no,pillar:.035,dark:0,sound:{footing:"soft",hum:0,air:0,echo:.2},decor:[{thing:"armchair",perRoom:.4},{thing:"potted-plant",perRoom:.5},{thing:"floor-lamp",perRoom:.3},{thing:"balloon",perRoom:.2}],shader:ns},id,nk],[nG,n7,ie,nT,nV,nY,n1,n0,{name:"Stained section",air:n5,pillar:.02,dark:0,sound:{footing:"soft",hum:0,air:.1,echo:.2},decor:[{thing:"lab-bench",perRoom:.3},{thing:"mannequin",perRoom:.08},{thing:"mirror",perRoom:.2},{thing:"bin",perRoom:.1}],shader:n3},n6,nI],[iY,ne,{name:"Incubator",air:nQ,pillar:.022,dark:.1,sound:{footing:"carpet",hum:60,air:.45,echo:.3},decor:[{thing:"radiator",perRoom:.8},{thing:"tank",perRoom:.3},{thing:"bed",perRoom:.15},{thing:"pipe",perRoom:.5},{thing:"vent",perRoom:.5},{thing:"office-chair",perRoom:.2}],shader:nZ},nm,{name:"Wireframe",air:[0,0,0],pillar:.03,dark:0,sound:{footing:"hollow",hum:60,air:0,echo:2.4},decor:[{thing:"monolith",perRoom:.3},{thing:"crate",perRoom:.5},{thing:"staircase",perRoom:.15},{thing:"arcade-cabinet",perRoom:.1}],shader:nE},{name:"Depth buffer",air:[0,0,0],pillar:.04,dark:0,sound:{footing:"soft",hum:0,air:.3,echo:.1},decor:[{thing:"monolith",perRoom:.4},{thing:"mannequin",perRoom:.3},{thing:"bench",perRoom:.3},{thing:"barrel",perRoom:.3},{thing:"staircase",perRoom:.1}],shader:nn},nh,nw,nS,{name:"Clear colour",air:nl,pillar:.02,dark:.15,sound:{footing:"soft",hum:0,air:0,echo:4},decor:[{thing:"bench",perRoom:.2},{thing:"balloon",perRoom:.15}],shader:na},o1]],iZ=Object.fromEntries(iV.flatMap((e,t)=>e.map((e,r)=>[1+t+iV.length*r,e])));function iQ(e){let t=iZ[e];if(void 0===t)throw RangeError(`floor ${String(e)} has no theme`);return t}let iJ=(0,ey.K)("cube/pages/cube/lib/lens-stage",`
struct Uniforms {
  viewProjection: mat4x4f,
  /// The eye, in its own frame.
  eye: vec4f,
  /// Seconds into the shared clock's hour, which hour, and the screen's size.
  clock: vec4f,
  /// What the outside's lens is set to: its exposure, how far the eyelids
  /// are open, 0 shut to 1, and how far indoors the eye is, 0 to 1.
  lens: vec4f,
  /// How far the drowsy eye darkens the frame's corners, 0 not at all.
  drowsy: vec4f,
}

@group(0) @binding(0) var<uniform> uniforms: Uniforms;

/// \`colour\` at \`uv\`, darkened towards the corners as far as the drowsy eye
/// says: what hides the blur a turn brings in at the frame's edge.
fn vignetted(colour: vec3f, uv: vec2f) -> vec3f {
  let out = length(uv - 0.5) * 1.25;
  return colour * (1.0 - uniforms.drowsy.x * smoothstep(0.35, 1.0, out));
}

fn lensOf(at: vec4f) -> Lens {
  var l: Lens;
  l.pixel = at.xy;
  l.size = uniforms.clock.zw;
  l.uv = at.xy / l.size;
  l.time = uniforms.clock.x;
  l.hour = u32(uniforms.clock.y);
  return l;
}
`,ox),i0=(0,ey.K)("cube/pages/cube/lib/daylight-lens",`
/// How far the film parts red from blue, as \`through\` takes it: a quarter
/// of a pixel at the frame's lower edge, where the outdoors is sparks and
/// grain a pixel wide that a wider parting would colour.
const FRINGE = 0.0005;

/// Where the outside's film leaves the room's curve, in exposed light, and
/// how slowly it nears white past there: daylight runs from sunlit sand to a
/// sky forty times brighter beside the sun, and the room's shoulder prints
/// all of that range white.
const KNEE = 1.0;
const TAIL = 0.6;

/// Exposed light to display colour: the room's film up to \`KNEE\`, then a
/// tail that keeps telling brighter from bright up to the sun's disc.
fn daylightFilm(colour: vec3f) -> vec3f {
  let x = max(colour, vec3f(0.0));
  let knee = vec3f(KNEE);
  let top = filmic(knee);
  let tail = 1.0 - (1.0 - top) * pow(knee / max(x, knee), vec3f(TAIL));
  return pow(select(filmic(min(x, knee)), tail, x > knee), vec3f(1.0 / 2.2));
}

/// How much of the pixel at \`uv\` shows between eyelids \`open\` of the way open.
fn betweenLids(uv: vec2f, open: f32) -> f32 {
  let across = uv.x - 0.5;
  let gap = open * (0.76 - 0.9 * across * across);
  let soft = 0.02 + 0.14 * (1.0 - open);
  return 1.0 - smoothstep(gap - soft, gap + soft * 0.25, abs(uv.y - 0.5));
}

@fragment
fn lensFragment(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let l = lensOf(at);
  let film = daylightFilm(through(l, 0.03, FRINGE) * uniforms.lens.x);
  let seen = mix(film, themeLens(l), uniforms.lens.z);
  return vec4f(vignetted(seen, l.uv) * betweenLids(l.uv, uniforms.lens.y), 1.0);
}
`,iJ,oM);var i2=e.i(442071);let i1=(0,ey.K)("cube/pages/cube/lib/floor-lens",`
@fragment
fn lensFragment(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let l = lensOf(at);
  return vec4f(vignetted(themeLens(l), l.uv), 1.0);
}
`,iJ),i3=[{name:"position",type:"vec3f",format:"float32x3",words:3},{name:"normal",type:"vec3f",format:"float32x3",words:3},{name:"local",type:"vec3f",format:"float32x3",words:3},{name:"tex",type:"vec2f",format:"float32x2",words:2},{name:"kind",type:"u32",format:"uint32",words:1},{name:"seed",type:"u32",format:"uint32",words:1},{name:"flags",type:"u32",format:"uint32",words:1},{name:"paint",type:"u32",format:"uint32",words:1},{name:"cell",type:"u32",format:"uint32",words:1}],i5=i3.reduce((e,{words:t})=>e+t,0),i4=e=>i3.slice(0,i3.findIndex(t=>t.name===e)).reduce((e,{words:t})=>e+t,0),i6={arrayStride:4*i5,attributes:i3.map(({name:e,format:t},r)=>({shaderLocation:r,offset:4*i4(e),format:t}))},i8=e=>i3.map(({name:t,type:r},a)=>`  @location(${String(a)})${e&&"u32"===r?" @interpolate(flat)":""} ${t}: ${r},`).join("\n"),i7=(0,ey.K)("pages/cube/vertex",`
struct VertexIn {
${i8(!1)}
};

struct Varying {
  @builtin(position) clip: vec4f,
${i8(!0)}
};

@vertex
fn vertexMain(in: VertexIn) -> Varying {
  var out: Varying;
  out.clip = uniforms.viewProjection * vec4f(in.position, 1.0);
${i3.map(({name:e})=>`  out.${e} = in.${e};`).join("\n")}
  return out;
}
`,iJ),i9=(0,ey.K)("cube/pages/cube/lib/floor-stage",`
@group(1) @binding(0) var board: texture_2d<f32>;
@group(1) @binding(1) var boardSampler: sampler;

fn surfOf(in: Varying) -> Surf {
  var s: Surf;
  s.kind = in.kind;
  s.normal = normalize(in.normal);
  s.p = in.local * ROOM.x;
  s.cell = vec2u(in.cell, in.cell >> 8u) & vec2u(63u);
  let wide = vec2f(s.cell) * ROOM.xz + s.p.xz;
  if (abs(s.normal.y) > 0.5) {
    s.uv = wide;
  } else if (abs(s.normal.x) > abs(s.normal.z)) {
    s.uv = vec2f(wide.y, s.p.y);
  } else {
    s.uv = vec2f(wide.x, s.p.y);
  }
  s.seed = in.seed;
  s.flags = in.flags;
  let paint =
    vec3f(
      vec3u(in.paint >> 16u, in.paint >> 8u, in.paint) & vec3u(255u),
    ) / 255.0;
  s.paint = pow(paint, vec3f(2.2));
  let to = in.position - uniforms.eye.xyz;
  s.far = length(to) * ROOM.x;
  s.view = normalize(to);
  s.pixel = in.clip.xy;
  s.screen = in.clip.xy / uniforms.clock.zw;
  s.time = uniforms.clock.x;
  s.hour = u32(uniforms.clock.y);
  return s;
}

/// A point as the scene pass writes it: its light and how far off it is,
/// and its mirror, the share it shows and what the lamps would put there,
/// then the plane it reflects off and how fast the reflection blurs.
struct Scene {
  @location(0) light: vec4f,
  @location(1) mirror: vec4f,
  @location(2) plane: vec4f,
}

/// \`light\`, the theme's for \`s\`, with the mirror it left.
fn sceneOf(s: Surf, light: vec3f) -> Scene {
  return
    Scene(
      vec4f(light, s.far),
      vec4f(mirroring.fallback, mirroring.strength),
      vec4f(mirroring.normal, mirroring.blur),
    );
}

@fragment
fn fragmentMain(in: Varying) -> Scene {
  let s = surfOf(in);
  var m = themeMaterial(s);
  if (s.kind == OWNED) {
    m = ownedMark(s, m);
  }
  return sceneOf(s, themeLight(s, m));
}

/// A walker leaves the room's light and distance intact behind it. The
/// mirror target holds the walker instead, tagged by a negative distance.
@fragment
fn walkerFragment(in: Varying) -> @location(1) vec4f {
  let s = surfOf(in);
  return vec4f(themeLight(s, themeMaterial(s)), -s.far);
}

@fragment
fn boardFragment(in: Varying) -> Scene {
  let drawn = textureSample(board, boardSampler, in.tex).rgb;
  let s = surfOf(in);
  let m = matte(pow(drawn, vec3f(2.2)));
  return sceneOf(s, themeLight(s, m));
}
`,iJ,i7,ox,oN);function fe(e,t=e){let{air:r}=iQ(t);return oW({...iQ(e),air:r},i9,i1,i2.f)}let ft={exposure:.3,eyelids:1};function fr(e,t,r){var a;let l="eye"in(a=t)?0:1!==a.n?1:1-Math.min(1,function(e){let t=0,r=0;for(let a=0;a<17;a+=1)for(let l=0;l<13;l+=1){let s=.85*(2*a/16-1),o=.6*(2*l/12-1),n=.5**((s*s+o*o)/.09);r+=n,function(e,t,r){let[a,l,s]=(0,eP.V)(oh({yaw:e.yaw+t,elevation:e.elevation+r}));if(a<=0)return!1;let[o,n,i]=(0,eP.u)([e.u,e.eyeAbove,e.v]),f=(1-o)/a,u=(i+f*s)*eH.G,c=(n+f*l)*eH.G;return u>k.w.from&&u<k.w.to&&c>0&&c<k.w.height}(e,s,o)&&(t+=n)}return t/r}(a)/.07);return l+(e-l)*Math.exp(-r/(l<e?.5:6))}let fa=(e,{exposure:t,eyelids:r}=ft)=>({exposure:t,eyelids:r,indoors:e});var fl=e.i(736589),t_=eo,ei=eo;function fs(e,t){return e[Math.floor(t*e.length)]??e[0]}var t_=eo;let fo=[0,1,2,3],fn={0:{base:[1,0,0],along:[0,0,1],into:[-1,0,0]},1:{base:[1,0,1],along:[-1,0,0],into:[0,0,-1]},2:{base:[0,0,1],along:[0,0,-1],into:[1,0,0]},3:{base:[0,0,0],along:[1,0,0],into:[0,0,1]}},fi=e=>fo[(e+2)%4]??e,ff=e=>fo[(e+1)%4]??e,fu=({closed:e},t)=>e[t]?eH.H:0,fc=(e,t,r,a)=>{let l=fn[e];return(0,en.X)((0,en.X)((0,en.X)(l.base,(0,t_.F)(l.along,t)),(0,t_.F)(en.w,r)),(0,t_.F)(l.into,a))},fh=(e,t,r,a,l)=>fc(t,r,a,fu(e,t)+l),fd=({closed:e})=>fo.filter(t=>e[t]),fm=({closed:e})=>fo.filter(t=>!e[t]),fp=(e,t)=>e[Math.floor(t*e.length)]??null,fv=({closed:e})=>fo.filter(t=>e[t]&&e[ff(t)]);var eh=eo,eo=eo,t_=eo,ei=eo;let fg=(e,t)=>(([e,t,r])=>Math.hypot(e,t,r))((0,en.T)(t,e)),fb=(e,t,r)=>(0,en.X)(e,(0,t_.F)((0,en.T)(t,e),r)),fw=(e,t,r)=>(0,en.X)((0,t_.F)(e,Math.cos(r)),(0,t_.F)(t,Math.sin(r)));function fx(e,t){let r=Math.cos(t),a=Math.sin(t);return t=>(0,en.X)((0,en.X)((0,t_.F)(t,r),(0,t_.F)((0,eh.t)(e,t),a)),(0,t_.F)(e,(0,eo.Y)(e,t)*(1-r)))}let fy=(...e)=>t=>{let r=t;for(let t of e)r=t(r);return r},fk=e=>[Math.cos(e),0,Math.sin(e)],fM=(e,t)=>Math.atan2(t[2]-e[2],t[0]-e[0]);function fS(e,t,[r,a,l],s,{stuff:o,tint:n}){let i=s([r,0,0]),f=s([0,a,0]),u=s([0,0,l]),c=(0,en.T)(t,(0,t_.F)((0,en.X)((0,en.X)(i,f),u),.5));return(0,en.e)(c,[i,f,u],e,o,n)}let fR=[en.w,[1,0,0],[0,0,1]];function fO(e,[t,r],[a,l],s,{stuff:o,tint:n}){let i=(0,en.T)(r,t),f=(0,ei.Z)(i),u=[s,...fR].map(e=>(0,en.T)(e,(0,t_.F)(f,(0,eo.Y)(e,f)))).find(e=>(([e,t,r])=>Math.hypot(e,t,r))(e)>.001);if(void 0===u)return[];let c=(0,ei.Z)(u),h=(0,eh.t)(c,f),d=(0,en.T)(t,(0,en.X)((0,t_.F)(c,a/2),(0,t_.F)(h,l/2)));return(0,en.e)(d,[(0,t_.F)(c,a),i,(0,t_.F)(h,l)],e,o,n)}let fL=Object.freeze([]),fA=Object.freeze([]),fE=Object.freeze({quads:fL,sounds:fA}),fz=(e,t=fA)=>0===e.length&&0===t.length?fE:{quads:e,sounds:t};function fT({sinceEpoch:e,age:t},r,a,l,[s,o]){return t>=s&&t<s+o?[{cue:r,source:a,loudness:l,sinceEpoch:e+s}]:[]}let fN={armSwing:0,splayed:.06};function fI(e,t,r,a,{arms:l,headTurn:s,bowed:o,stride:n=0},{clothes:i,flesh:f}){let u,c=fk(r),h=fk(r+Math.PI/2),d=(0,t_.F)(en.w,-1),m=(0,en.X)(t,(0,t_.F)(en.w,.48*a)),p=fw(en.w,c,o),v=(0,en.X)(m,(0,t_.F)(p,.34*a)),g=.1*a;return[...[-1,1].flatMap(r=>{let l=(0,t_.F)(h,.075*r*a);return fO(e,[(0,en.X)((0,en.X)(t,l),(0,t_.F)(c,-r*n*a)),(0,en.X)(m,l)],[g,g],h,i)}),...fO(e,[m,v],[.3*a,.14*a],h,i),...l.flatMap((t,r)=>{let l=(0,t_.F)(h,0===r?-1:1),s=(0,en.X)((0,en.X)(v,(0,t_.F)(p,-.04*a)),(0,t_.F)(l,.19*a)),o="toward"in t?(0,ei.Z)((0,en.T)(t.toward,s)):fw(fw(d,c,t.armSwing),l,t.splayed);return fO(e,[s,(0,en.X)(s,(0,t_.F)(o,.36*a))],[.08*a,.08*a],c,i)}),...fS(e,(0,en.X)(v,(0,t_.F)(p,.1*a)),[.13*a,.14*a,.12*a],(u=r+s,fx(en.w,-u)),f)]}let fF={clothes:{stuff:"fabric",tint:1447450},flesh:{stuff:"fabric",tint:1972758}},fD={clothes:{stuff:"plastic",tint:0xd8d2c4},flesh:{stuff:"plastic",tint:0xd8d2c4}};var eh=eo,t_=eo,ei=eo;let f_=[5913122,8027256,3033658,0xc8c2b0],fG=.125,fC={stuff:"skin",tint:4866630},fW={brief:{every:40,chance:1/16},lingering:{every:600,chance:1/12}},fP={wall:e=>fd(e).length>0,opening:e=>fm(e).length>0,corner:e=>fv(e).length>0},fH={ball:{pace:"brief",scare:!1,weight:[5,2],lastsFor:[7,7]},paper:{pace:"brief",scare:!1,weight:[5,3],lastsFor:[12,12]},cat:{pace:"brief",scare:!1,weight:[4,1],lastsFor:[14,14]},phone:{pace:"brief",scare:!1,weight:[3,3],lastsFor:[20,20]},knock:{pace:"brief",scare:!1,weight:[2,4],lastsFor:[5,5],needs:"wall"},footsteps:{pace:"brief",scare:!1,weight:[3,3],lastsFor:[6,6],needs:"opening"},door:{pace:"brief",scare:!1,weight:[3,3],lastsFor:[18,18],needs:"wall"},figure:{pace:"brief",scare:!0,weight:[1.2,3],lastsFor:[6,12]},shadow:{pace:"brief",scare:!0,weight:[1,2.5],lastsFor:[12,16]},hand:{pace:"brief",scare:!0,weight:[.8,2.5],lastsFor:[7,9],needs:"opening"},unfolding:{pace:"brief",scare:!0,weight:[.5,2],lastsFor:[16,16]},corner:{pace:"brief",scare:!0,weight:[0,4],since:30,lastsFor:[20,20],needs:"corner"},balloon:{pace:"lingering",scare:!1,weight:[5,2],lastsFor:[150,240]},chairs:{pace:"lingering",scare:!1,weight:[2,4],lastsFor:[150,240]},mannequin:{pace:"lingering",scare:!0,weight:[1.5,4],lastsFor:[180,300]}},fq=e=>fH[e],fU=Object.keys(fH).filter(e=>e in fH),fB=[0xc81e28,0xe0b81a,1991360,0xe6e2d6,2792010],f$=[.042,.052,.042],fj={stuff:"fabric",tint:0xe0dcd0},fK=Math.PI/4,fY={stuff:"plastic",tint:0x9a5a2a},fX={stuff:"metal"};var eh=eo,t_=eo;let fV=[0xc0281e,0xd9a41c,1989300,0xe8e4d8],fZ=Math.PI/4,fQ=[.042,4e-4,.06],fJ=[789518,0xb05a1c,5921374,0xd8d4cc];function f0(e,t){let{setting:r,chance:a}=e,l=fp(fm(r),a(t))??fs(fo,a(t));return fh(r,l,.42+.16*a(t,1),0,.07)}let f2={brief:0,lingering:1},f1=B.F.struct({phase:B.F.uniform(0,1),live:B.F.over(B.F.key({pace:B.F.int,beat:B.F.int}),B.F.uniform(0,1)),draw:B.F.over(B.F.key({pace:B.F.int,beat:B.F.int,turn:B.F.int}),B.F.over(B.F.key(["kind","start","lasts","side","way","spot","u","v","yaw","paint","hold","raise","spread","head","lean"]),B.F.uniform(0,1)))}),f3=new Map;function f5({grain:e,closed:t},r){let a=fo.reduce((e,r)=>2*e+Number(t[r]),0),l=(128*e+r)*2**fo.length+a,s=f3.get(l);if(void 0!==s)return s;f3.size>=4096&&f3.clear();let o={rolled:(0,B.P)(f1,(0,U.D)(String(e))),beats:{brief:{beat:0/0,plan:null},lingering:{beat:0/0,plan:null}}};return f3.set(l,o),o}var t_=eo;let f4=[.014,.034],f6=[9051930,0xc8c0a8,1184276],f8={ball:e=>{var t,r,a,l;let s,o,{setting:n,age:i,lastsFor:f,chance:u}=e,c=function({setting:e,chance:t}){let r=t=>Number(!e.closed[t])+Number(!e.closed[fi(t)]),a=Math.max(...fo.map(e=>r(e)));return fp(fo.filter(e=>r(e)===a),t("side"))??0}(e),h=fi(c),d=fh(n,c,.42+.16*u("spot"),.022,.022),m=1-fu(n,c)-fu(n,h)-.044,p=n.closed[h],v=.7*f,g=.12*Math.sin(Math.PI*(0,L.C)(i,v,f))*!!p,b=m*(p?(0,L.C)(i,0,v)-g:i/f),{into:w}=fn[c];return fz((t=n.room,r=(0,en.X)(d,(0,t_.F)(w,b)),a=fx((0,eh.t)(en.w,w),b/.022),l={stuff:"rubber",tint:fs(fV,u("paint"))},o=[s=.044/Math.sqrt(3),s,s],[a,fy(fx([1,0,0],fZ),fx(en.w,fZ),a),fy(fx([0,0,1],fZ),fx([1,0,0],fZ),a)].flatMap(e=>fS(t,r,o,e,l))),p?fT(e,"thud",(0,en.X)(d,(0,t_.F)(w,m)),.35,[v,.4]):[])},paper:e=>{let{setting:t,age:r,lastsFor:a,chance:l}=e,s=r/a*3,o=(0,L.k)(s%1*2.2),n=(Math.floor(s)+o)/3,i=[.42+.16*l("u"),0,.2+.6*l("v")],f=[.42+.16*l("spot"),0,.2+.6*l("way")],u=.002+.008*Math.sin(Math.PI*o),c=(0,en.X)(fb(i,f,n),(0,t_.F)(en.w,u)),h=2*Math.PI*l("yaw")+2.5*n;return fz(fS(t.room,c,fQ,fx(en.w,-h),{stuff:"paper"}),Array.from({length:3},(t,r)=>fT(e,"rustle",c,.2,[r*a/3,1.2])).flat())},cat:e=>{let{setting:t,age:r,lastsFor:a,chance:l}=e,s=f0(e,"side"),o=f0(e,"way"),n=[.42+.16*l("u"),0,.42+.16*l("v")],i=fg(s,n)/.2,f=a-fg(n,o)/.2,u=fM(s,n),c=fM(n,o),h=(0,L.k)((0,L.C)(r,i,i+.6))*(1-(0,L.k)((0,L.C)(r,f-1.2,f-.6))),d=r<i?{at:fb(s,n,r/i),facingYaw:u,sat:0,trod:.2*r}:r<f?{at:n,facingYaw:(0,L.h)(u,c,(0,L.k)((0,L.C)(r,f-.6,f))),sat:h,trod:0}:{at:fb(n,o,(0,L.C)(r,f,a)),facingYaw:c,sat:0,trod:(r-f)*.2};return fz(function(e,{at:t,facingYaw:r,sat:a,trod:l},s,o){let n,i=fk(r),f=fk(r+Math.PI/2),u=(0,en.X)((0,en.X)(t,(0,t_.F)(i,(0,L.h)(-.035,-.018,a))),(0,t_.F)(en.w,(0,L.h)(.04,.022,a))),c=(0,en.X)((0,en.X)(t,(0,t_.F)(i,(0,L.h)(.035,.015,a))),(0,t_.F)(en.w,(0,L.h)(.04,.062,a))),h=(n=r+s*a,fx(en.w,-n)),d=(0,en.X)(c,(0,en.X)((0,t_.F)(i,.012),(0,t_.F)(en.w,.018))),m=[-1,1].flatMap(t=>fS(e,(0,en.X)(d,h([0,.016,.009*t])),[.006,.01,.006],h,o)),p=.012*(1-a)*Math.sin(90*l),v=[c,u].flatMap((t,r)=>[-1,1].flatMap(a=>{let l=(0,en.X)(t,(0,t_.F)(f,.01*a)),s=p*a*(0===r?1:-1);return fO(e,[[l[0]+i[0]*s,.003,l[2]+i[2]*s],l],[.008,.008],f,o)})),g=.012*Math.sin(40*l),b=fb((0,en.X)(u,(0,en.X)((0,en.X)((0,t_.F)(i,-.02),(0,t_.F)(en.w,.05)),(0,t_.F)(f,g))),[u[0]-.05*i[0]+.02*f[0],.006,u[2]-.05*i[2]+.02*f[2]],a);return[...fO(e,[u,c],[.03,.03],f,o),...fS(e,d,[.026,.024,.028],h,o),...m,...v,...fO(e,[u,b],[.007,.007],f,o)]}(t.room,d,2.4*(l("head")-.5),{stuff:"fabric",tint:fs(fJ,l("paint"))}),.4>l("hold")?fT(e,"mew",n,.3,[i+2,.7]):[])},phone:e=>{let t,{setting:r,age:a,lastsFor:l,chance:s}=e,o={stuff:"plastic",tint:fs(f6,s("paint"))},n=[.42+.16*s("u"),0,.42+.16*s("v")],i=(t=2*Math.PI*s("yaw"),fx(en.w,-t)),f=Math.floor((l-2)/3),u=a%3<1.3&&a<3*f?.0015*Math.sin(60*a):0;return fz([...fS(r.room,(0,en.X)(n,[0,.006,0]),[.04,.012,.03],i,o),...fS(r.room,(0,en.X)(n,[u,.017+Math.abs(u),0]),[.012,.008,.045],i,o)],Array.from({length:f},(t,r)=>fT(e,"ring",n,.7,[3*r,1.3])).flat())},knock:e=>{let{setting:t,n:r,chance:a}=e,l=fp(fd(t),a("side"));if(null===l)return fE;let s=fh(t,l,.15+.7*a("spot"),.22,0);return fz(fL,Array.from({length:r>=20?7:3},(t,r)=>fT(e,"knock",s,.5,[.45*r,.3])).flat())},footsteps:e=>{let{setting:t,lastsFor:r,chance:a}=e,l=fp(fm(t),a("side"));return null===l?fE:fz(fL,fT(e,"steps",fh(t,l,.5,0,.05),.5,[0,r]))},door:e=>{let{setting:t,age:r,chance:a}=e,l=fp(fd(t),a("side"));if(null===l)return fE;let{along:s,into:o}=fn[l],{room:n}=t,i=function({setting:e,chance:t},r){let{base:a,along:l}=fn[r],[s,,o]=l,n=[.22,.78];if(null===e.hole)return fs(n,t("spot"));let{u:i,v:f}=(0,p.H)(e.hole);return(i-a[0])*s+(f-a[2])*o<.5?n[1]:n[0]}(e,l)-.08,f=(e,r,a)=>fh(t,l,i+e,r,a),u=fw(s,o,fG*((0,L.k)((0,L.C)(r,4,6))-(0,L.C)(r,12,12.4))*(1+.04*Math.sin(9*r))),c=(0,eh.t)(u,en.w),h=f(0,0,.003),d=fs(f_,a("paint")),m=e=>(0,en.e)(f(e,0,0),[(0,t_.F)(s,.012),[0,.4+.012,0],(0,t_.F)(o,.01)],n,"trim");return fz([(0,en.O)(f(0,0,8e-4),(0,t_.F)(s,.16),[0,.4,0],n,"fabric",65793),...m(-.012),...m(.16),...(0,en.e)(f(0,.4,0),[(0,t_.F)(s,.16),[0,.012,0],(0,t_.F)(o,.01)],n,"trim"),...(0,en.e)(h,[(0,t_.F)(u,.16),[0,.396,0],(0,t_.F)(c,.006)],n,"wood",d),...(0,en.e)((0,en.X)((0,en.X)(h,(0,t_.F)(u,.82*.16)),(0,en.X)([0,.2,0],(0,t_.F)(c,.006))),[(0,t_.F)(u,.02),[0,.006,0],(0,t_.F)(c,.008)],n,"metal")],[...fT(e,"creak",h,.3,[4,2]),...fT(e,"thud",h,.5,[12.3,.4])])},figure:({setting:e,age:t,chance:r})=>{let a=fp(fd(e),r("side"))??fs(fo,r("side")),l=.35*(.94+.12*r("spot")),s=fh(e,a,.42+.16*r("u"),0,.09);return fz(fI(e.room,s,(e=>{let{into:t}=fn[e];return Math.atan2(-t[2],-t[0])})(a),l,{arms:[fN,fN],headTurn:.12*Math.sin(.7*t),bowed:.02*Math.sin(.9*t)},fF))},shadow:({setting:e,age:t,lastsFor:r,chance:a})=>{let l=fs(fo,a("side")),{along:s,into:o}=fn[l],n=.42+.16*a("spot"),i=.15+.3*t/r,f=(0,L.k)((0,L.C)(t,.45*r,.6*r)),u=([t,r],[a,f])=>(0,en.O)(fc(l,n+a,.0015,i+t),(0,t_.F)(o,r-t),(0,t_.F)(s,f-a),e.room,"fabric",65793);return fz([u([0,.13],[-.016,-.003]),u([0,.13],[.003,.016]),u([.13,.235],[-.022,.022]),u([.245,.29],[-.013,.013]),u([.12,.22],[-.036,-.026]),u([(0,L.h)(.12,.2,f),.22],[.026,.036]),...f>0?[u([.2,.215],[.022,.022+.09*f])]:[]])},hand:e=>{let{setting:t,n:r,age:a,lastsFor:l,chance:s}=e,o=fp(fm(t),s("side"));if(null===o)return fE;let{along:n,into:i}=fn[o],f=r>=30,u=f?.03:.018,c=.2+.1*s("spot"),[h,d]=f4,m=.5>s("way")?h:1-d,p=l-1.5;return fz(Array.from({length:f?6:4},(e,r)=>{let l=(0,L.k)((0,L.C)(a,.15*r,1.2+.15*r)),f=.0015*Math.sin(5*a+r),v=(u*(.85+.15*s("raise",r))+f)*l*(1-(0,L.k)((0,L.C)(a,p,p+.5)));return v>5e-4?(0,en.e)(fc(o,m,c+.006*r,0),[(0,t_.F)(n,d-h),[0,.0045,0],(0,t_.F)(i,v)],t.room,"skin",0xb8a89a):[]}).flat(),fT(e,"scrape",fc(o,m,c,0),.15,[p,.5]))},unfolding:e=>{let{setting:t,age:r,chance:a}=e,l=fk(2*Math.PI*a("yaw")),s=(0,t_.F)(en.w,-1),o=(0,L.k)((0,L.C)(r,0,6))-(0,L.C)(r,12,13),n=.06*Math.sin(.8*r),i=[.3+.4*a("u"),eH.F-.007,.3+.4*a("v")],f=(e,t)=>(0,t_.F)(fw(s,l,e),t),u=[i];for(let e=0;e<5;e+=1){let t=(0,L.k)((0,L.C)(5*o,e,e+1)),r=(e%2==0?1:-1)*1.48,a=u.at(-1)??i;u.push((0,en.X)(a,f(r*(1-t)+n*t,.068)))}let c=(0,eh.t)(l,en.w),h=u.at(-1)??i,d=(0,L.k)((0,L.C)(o,.9,1))*(.5+.2*Math.sin(1.3*r));return fz([...u.slice(1).flatMap((e,r)=>fO(t.room,[u[r]??i,e],[.012,.008],c,fC)),...d>0?[-1,0,1].flatMap(e=>fO(t.room,[h,(0,en.X)(h,f(n+e*d,.03))],[.004,.004],c,fC)):[]],[...fT(e,"creak",i,.4,[0,6]),...fT(e,"scrape",i,.5,[12,1])])},corner:e=>{let{setting:t,age:r,chance:a}=e,l=fp(fv(t),a("side"));if(null===l)return fE;let s=ff(l),o=(0,L.k)((0,L.C)(r,2,10))-(0,L.C)(r,17,17.5);if(o<=0)return fE;let{room:n}=t,i=fn[l].into,f=fn[s].into,u=eH.F-8e-4,c=(0,en.X)(fc(l,1,u,eH.H+8e-4),(0,t_.F)(f,eH.H+8e-4)),h=(0,en.X)((0,en.X)(i,f),[0,-1,0]),d=(0,en.X)(c,(0,t_.F)(h,.06)),m=1+.03*Math.sin(11*r),p=(e,t,r)=>(0,en.O)(e,t,r,n,"fabric",65793),v=[0,.12,0];return fz([p(fh(t,l,1-eH.H-.12,u-.12,4e-4),(0,t_.F)(fn[l].along,.12),v),p(fh(t,s,eH.H,u-.12,4e-4),(0,t_.F)(fn[s].along,.12),v),p((0,en.T)(c,(0,t_.F)((0,en.X)(i,f),4e-4)),(0,t_.F)(i,.12),(0,t_.F)(f,.12)),...fS(n,(0,en.X)(d,(0,t_.F)(h,.05*o*m)),[.12,.12,.12],fx((0,ei.Z)((0,en.T)(i,f)),.2*o),{stuff:"wall"})],[...fT(e,"creak",d,.5,[2,8]),...fT(e,"thud",d,.7,[17.4,.5])])},balloon:e=>{let{setting:t,age:r,lastsFor:a,chance:l}=e,{room:s}=t,o={stuff:"rubber",tint:fs(fB,l("paint"))},n=[.25+.5*l("u")+.03*Math.sin(.11*r),eH.F-.042-.003*(1+Math.sin(.9*r)),.25+.5*l("v")+.03*Math.cos(.07*r)],i=(0,en.X)(n,[0,-.03,0]),f=r-(a-.6);if(f>=0){let t=Math.max(.003,i[1]-2.5*f*f);return fz(fO(s,[[i[0],t,i[2]],[i[0]+.12,t,i[2]]],[.002,.002],en.w,fj),fT(e,"pop",n,.8,[a-.6,.3]))}let u=.01*Math.sin(.6*r);return fz([...[fx(en.w,.05*r),fy(fx(en.w,fK),fx(en.w,.05*r)),fy(fx([1,0,0],fK),fx(en.w,.05*r))].flatMap(e=>fS(s,n,f$,e,o)),...fO(s,[i,(0,en.X)(i,[u,-.12,u/2])],[.002,.002],[1,0,0],fj)])},chairs:e=>{let{setting:t,age:r,chance:a}=e,l=[a("u"),0,a("v")],s=8+10*a("hold"),o=(0,L.k)((0,L.C)(r,s,s+2.5)),n=2*Math.PI*a("yaw");return fz(Array.from({length:5},(e,r)=>{var s;let i,f,u,c=n+(r+.5*a("spread",r))*2*Math.PI/5,h=(0,L.h)(.17,.22,a("raise",r)),d=[.5+h*Math.cos(c),0,.5+h*Math.sin(c)],m=2*Math.PI*a("head",r);return s=t.room,i=(0,L.h)(m,y(m,fM(d,l)),o),f=fx(en.w,-i),[...(u=(e,t,r)=>fS(s,(0,en.X)(d,f(e)),t,f,r))([0,.086,0],[.09,.008,.09],fY),...u([-.041,.135,0],[.008,.09,.09],fY),...[-1,1].flatMap(e=>[-1,1].flatMap(t=>u([.038*e,.041,.038*t],[.008,.082,.008],fX)))]}).flat(),fT(e,"scrape",[.5,0,.5],.6,[s,2.5]))},mannequin:({setting:e,age:t,chance:r,portalNear:a})=>{let l=a(e.room);if(void 0===l)return fE;let s=Math.floor(t/60),o=e=>({armSwing:2.6*r("raise",2*s+e),splayed:1.2*r("spread",2*s+e)}),n=[(0,L.h)(.217,.783,r("u")),.004,.42+.16*r("v")],i=null===l?null:(0,fl.U)(e.room,l);return fz([(0,en.O)([n[0]-.04,.004,n[2]-.04],[0,0,.08],[.08,0,0],e.room,"metal"),...fI(e.room,n,null===i?2*Math.PI*r("yaw"):fM(n,i),.35,{arms:[o(0),null===i?o(1):{toward:i}],headTurn:null===i?2.4*(r("head",s)-.5):0,bowed:.3*(r("lean",s)-.5)},fD)])}},f7=Object.keys(fW).filter(e=>e in fW);var f9=e.i(961820);let ue=e=>({...e,u:.5,v:.5,yaw:0,elevation:0,scale:1,eyeAbove:0}),ut=ue({n:1,x:0n,y:0n}),ur=e=>e.eyeAbove<0?(0,rR.o)(e):e,ua=e=>[...new Set(e.flatMap(({ranges:e})=>e.map(({n:e})=>e)))],ul=[[0,1],[1,1],[1,0],[0,0]],us=[0,1,2,0,2,3],uo={position:i4("position"),normal:i4("normal"),local:i4("local"),tex:i4("tex"),kind:i4("kind"),seed:i4("seed"),flags:i4("flags"),paint:i4("paint"),cell:i4("cell")};function un(e,t){let r=e.toSorted((e,t)=>e.room.n-t.room.n),a=new ArrayBuffer(r.length*us.length*i5*4),l=new Float32Array(a),s=new Uint32Array(a),o=[],n=0;for(let{corners:e,normal:a,normals:i,room:f,surface:u,paint:c}of r){let{origin:r,roomSide:h,seed:d,flags:m,cell:p}=t(f),v=ov.indexOf(u),g=o.at(-1),{n:b}=f;for(let t of(g?.n===b?g.count+=us.length:o.push({n:b,firstVertex:n/i5,count:us.length}),us)){let[o,f,u]=e[t];l.set([o,f,u],n+uo.position),l.set(i?.[t]??a,n+uo.normal),l.set([(o-r[0])/h,(f-r[1])/h,(u-r[2])/h],n+uo.local),l.set(ul[t],n+uo.tex),s[n+uo.kind]=v,s[n+uo.seed]=d,s[n+uo.flags]=m,s[n+uo.paint]=c??0,s[n+uo.cell]=p,n+=i5}}return{data:a,ranges:o}}let ui=(e,t)=>({board:lS(137.508*e%360,.12,.95),ink:t?lS(150,.6,.3):lS(355,.7,.42),price:lS(137.508*e%360,.6,.18)});var uf=e.i(572195),uu=e.i(772496),uc=e.i(408755),uh=e.i(107628),ud=e.i(235218),eh=eo,t_=eo,ei=eo;let um=e=>(0,t_.F)(e,1/eH.G),up=([e,t,r])=>[e,-r,t],uv=e=>e.map(([e,t,r,a])=>[up(e),up(t),up(r),up(a)]),ug=(e,t)=>e[Math.floor(t*e.length)]??e[0],ub=[6974010,0xa87a2a,5913130,2775642,8006192,6974064],uw=e=>Math.min(255,e+24),ux=e=>uw(e>>16)<<16|uw(e>>8&255)<<8|uw(255&e),uy=(e,t)=>({block:r},a)=>{let l=ug(ub,a(0)),s=(e-.4)/t;return[r([0,.1,0],[e,.3,.9],"fabric",l),r([0,.4,0],[e,.45,.25],"fabric",l),r([-e/2+.1,.4,.25],[.2,.2,.65],"fabric",l),r([e/2-.1,.4,.25],[.2,.2,.65],"fabric",l),...Array.from({length:t},(e,a)=>r([(a-(t-1)/2)*s,.4,.25],[s-.02,.12,.62],"fabric",ux(l))),r([0,0,.06],[e-.1,.1,.06],"wood",4861980),r([0,0,.78],[e-.1,.1,.06],"wood",4861980)].flat()},uk={sofa:{build:uy(1.9,2)},armchair:{build:uy(.95,1),cornered:!0},"floor-lamp":{cornered:!0,gap:[.03,.12],build:({prism:e,beam:t},r)=>[e([0,0,.23],.16,.03,"metal",1447706),t([0,.03,.23],[0,1.4,.23],.025,"metal",0xb09a60),e([0,1.36,.23],.21,.3,"paper",0xf0dcb0,{top:.13,lid:ug([0xf0dcb0,0xfff4d0],r(0))})].flat()},tv:{build:({block:e,panel:t,beam:r})=>[e([0,0,0],[1.1,.45,.42],"wood",4861980),e([0,.45,.02],[.72,.56,.38],"plastic",2762274),t([-.32,.51,.401],[.48,0,0],[0,.42,0],"screen",0xc8d4e0),t([.2,.51,.401],[.12,0,0],[0,.42,0],"rubber",1447706),e([.26,.82,.4],[.05,.05,.02],"metal",0xb0b0a8),e([.26,.72,.4],[.05,.05,.02],"metal",0xb0b0a8),r([0,1.01,.2],[-.3,1.45,.16],.012,"metal",0xb0b0a8),r([0,1.01,.2],[.3,1.45,.16],.012,"metal",0xb0b0a8)].flat()},bed:{build:({block:e},t)=>{let r=ug([8006192,2767466,5925434,0xa88a3a,9079440],t(0));return[e([0,0,0],[1,.88,.06],"wood",4861980),e([0,0,.1],[.84,.15,1.85],"wood",1447706),e([0,.15,.06],[.96,.2,1.96],"wood",4861980),e([0,.35,.08],[.9,.17,1.9],"fabric",0xd8d2c0),e([0,.52,.12],[.6,.1,.36],"fabric",0xeeeae0),e([0,.5,.62],[.94,.045,1.38],"fabric",r)].flat()}},mattress:{gap:[.02,.3],build:({slab:e,panel:t},r)=>.45>r(0)?[e([-.45,0,.4],[[.9,0,0],[0,1.86,-.38],[0,.04,.19]],"fabric",0xd8d2c0),...[.15,.4,.65,.9].map(e=>t([-.45,1.86*e+.041,.4+-.38*e+.191],[.9,0,0],[0,.05,-.0102],"fabric",8030880))].flat():[e([-.45,0,0],[[.9,0,0],[0,.19,0],[0,0,1.9]],"fabric",0xd8d2c0),...[.2,.6,1,1.4,1.8].map(e=>t([-.45,.191,e],[.9,0,0],[0,0,-.05],"fabric",8030880))].flat()},wardrobe:{build:({block:e,panel:t,slab:r},a)=>{let l=ug([4861980,6965802,2761244],a(0)),s=.4>a(1),o=(e,r,a)=>t([e,.08,.601],[.57,0,0],[0,1.86,0],r,a);return[e([0,0,0],[1.2,2,.6],"wood",l),e([0,2,0],[1.26,.05,.63],"wood",l),o(.01,"wood",ux(l)),e([.07,1,.6],[.02,.14,.03],"metal",0xb09a60),...s?[o(-.58,"rubber",328966),r([-.58,.08,.6],[[.5132548483410257,0,.24793035444340122],[0,1.86,0],[-.008699310682224605,0,.018008942047053538]],"wood",ux(l))]:[o(-.58,"wood",ux(l)),e([-.07,1,.6],[.02,.14,.03],"metal",0xb09a60)]].flat()}},bookshelf:{build:({block:e,panel:t},r)=>{let a=[8006186,2771562,3824186,0xa88a4a,4864602,0xc8c0a8];return[e([0,0,0],[.9,1.9,.3],"wood",5913634),...Array.from({length:5},(e,l)=>{let s=.1+.36*l;return[t([-.41,s,.301],[.82,0,0],[0,.32,0],"rubber",526086),...[0,1,2].map(e=>t([-.4+.27*e+.04*r(6*l+e),s,.302],[.12+.1*r(6*l+e+3),0,0],[0,.2+.09*r(40+3*l+e),0],"paper",ug(a,r(60+3*l+e))))].flat()})].flat()}},rug:{gap:[.2,.6],turn:.3,build:({panel:e},t)=>{let r=ug([8003364,2046554,5921338,9071162],t(0)),a=(t,r,a)=>e([-.8+t,r,1.1-t],[1.6-2*t,0,0],[0,0,-(1.1-2*t)],"fabric",a);return[a(0,.008,0xd8c8a0),a(.07,.009,r),a(.2,.01,0xd8c8a0),a(.24,.011,r),a(.42,.012,ux(r))].flat()}}},uM=[0xd02020,0xe8b010,2121928,2134080,0xd050a0],uS={desk:{build:({block:e,panel:t},r)=>{let a=.5>r(0)?1:-1;return[e([0,.7,0],[1.4,.03,.7],"wood",0xb89868),e([-.67,0,.02],[.03,.7,.64],"metal",9080710),e([.67,0,.02],[.03,.7,.64],"metal",9080710),e([0,.3,.02],[1.31,.38,.02],"metal",9080710),e([.44*a,.12,.1],[.4,.58,.56],"metal",0x9a9f96),e([-(.2*a),.73,.2],[.07,.1,.07],"plastic",1842464),e([-(.2*a),.83,.2],[.5,.33,.04],"plastic",1842464),t([-(.2*a)-.23,.85,.241],[.46,0,0],[0,.29,0],"screen",0x9ab8d8),e([-(.2*a),.73,.42],[.4,.02,.13],"plastic",0xd8d8d0)].flat()}},"office-chair":{gap:[.15,.7],turn:Math.PI,build:({block:e},t)=>{let r=ug([2763828,2046554,5906212],t(0));return[e([0,.04,.27],[.6,.04,.06],"plastic",1842464),e([0,.04,0],[.06,.04,.6],"plastic",1842464),e([0,.08,.27],[.06,.34,.06],"metal",9080710),e([0,.42,.07],[.48,.07,.46],"fabric",r),e([0,.55,.07],[.44,.5,.06],"fabric",r),e([-.26,.62,.15],[.05,.03,.3],"plastic",1842464),e([.26,.62,.15],[.05,.03,.3],"plastic",1842464),e([-.26,.49,.28],[.04,.13,.04],"plastic",1842464),e([.26,.49,.28],[.04,.13,.04],"plastic",1842464)].flat()}},"filing-cabinet":{build:({block:e,panel:t},r)=>{let a=ug([9080710,7305834,0xa8a088],r(0));return[e([0,0,0],[.47,1.32,.62],"metal",a),...[0,1,2,3].flatMap(l=>{let s=.04+.32*l,o=l===Math.floor(8*r(1))?.12:.006;return[o>.1?e([0,s,.62],[.43,.29,o],"metal",a):t([-.215,s,.62+o],[.43,0,0],[0,.29,0],"metal",0xb0b4aa),e([0,s+.19,.62+o],[.13,.02,.02],"metal",1842464)]})].flat()}},"water-cooler":{cornered:!0,build:({block:e,panel:t,prism:r})=>[e([0,0,0],[.32,.95,.32],"plastic",0xd8d8d0),r([0,1,.16],.135,.36,"glass",5937872,{top:.12}),r([0,.95,.16],.05,.05,"glass",5937872,{lid:null}),t([-.11,.52,.321],[.22,0,0],[0,.26,0],"rubber",1842464),e([-.05,.68,.32],[.03,.05,.035],"plastic",0xc02020),e([.05,.68,.32],[.03,.05,.035],"plastic",2117824),e([0,.52,.32],[.22,.02,.07],"plastic",0x9a9a94)].flat()},copier:{build:({block:e,panel:t})=>[e([0,0,0],[.6,.6,.6],"plastic",0x9a9a94),e([0,.6,0],[.66,.3,.62],"plastic",0xd8d8d0),e([0,.9,.04],[.6,.07,.44],"plastic",0xb4b4ac),e([.1,.9,.5],[.42,.03,.12],"plastic",1842464),t([.02,.931,.6],[.14,0,0],[0,0,-.08],"screen",8048800),e([-.45,.68,.14],[.24,.02,.36],"plastic",0xb4b4ac),t([-.55,.701,.46],[.2,0,0],[0,0,-.29],"paper",0xf0f0ea),t([-.28,.2,.601],[.56,0,0],[0,.015,0],"rubber",1842464),t([-.28,.4,.601],[.56,0,0],[0,.015,0],"rubber",1842464)].flat()},whiteboard:{build:({block:e,panel:t},r)=>{let a=ug([1714810,8002074,1727018],r(0));return[e([0,1,0],[1.2,.9,.02],"metal",0xb8b8b0),t([-.57,1.03,.021],[1.14,0,0],[0,.84,0],"plastic",0xf2f2ee),e([0,.98,0],[.8,.02,.06],"metal",0xb8b8b0),e([-.2,1,.02],[.12,.02,.02],"plastic",0xc02020),e([.05,1,.02],[.12,.02,.02],"plastic",2113696),...[0,1,2,3].map(e=>t([-.48+.2*r(2+e),1.72-.14*e,.022],[.3+.5*r(6+e),0,0],[0,.012,0],"plastic",a)),t([.1,1.15,.022],[.3,.22,0],[0,.012,0],"plastic",a)].flat()}},"cubicle-screen":{build:({block:e,panel:t},r)=>[e([0,.08,0],[.05,1.4,1.4],"fabric",ug([7043722,8026730,9071194],r(0))),e([0,1.48,0],[.06,.03,1.42],"metal",9080710),e([0,0,1.4],[.06,1.51,.04],"metal",9080710),e([0,0,.2],[.34,.03,.06],"metal",9080710),e([0,0,1.1],[.34,.03,.06],"metal",9080710),t([.026,1,.75],[0,0,-.21],[0,.3,0],"paper",0xf0eee0),t([.026,.95,1.05],[0,0,-.2],[0,.2,0],"paper",0xf0e070),t([-.026,1.05,.5],[0,0,.3],[0,.21,0],"paper",0xe8e8e0)].flat()},bin:{gap:[.02,.2],cornered:!0,build:({block:e,prism:t},r)=>[t([0,0,.17],.13,.32,"plastic",3816512,{top:.16,lid:657930}),....6>r(0)?e([.03,.3,.12],[.12,.06,.1],"paper",0xe8e6dc):[]].flat()},"server-rack":{build:({block:e,panel:t},r)=>[e([0,0,0],[.6,2,1],"metal",1447706),t([-.26,.06,1.001],[.52,0,0],[0,1.88,0],"glass",790548),...Array.from({length:9},(e,a)=>t([-.22,.2+.19*a,1.002],[.1+.34*r(a),0,0],[0,.014,0],"screen",.25>r(20+a)?0xff9020:3211120)),e([0,.9,1],[.03,.2,.03],"metal",9080710)].flat()},"wall-clock":{build:({disc:e,beam:t,panel:r},a)=>{let l=12*a(0),s=(e,r,a)=>t([0,2,.05],[Math.sin(2*e*Math.PI)*r,2+Math.cos(2*e*Math.PI)*r,.05],a,"plastic",1447706);return[e([0,2,0],.17,.04,"plastic",1447706,{lid:0xf0efe8}),...[0,1,2,3].map(e=>{let[t,a]=[[0,.13],[.13,0],[0,-.13],[-.13,0]][e]??[0,0];return r([t-.01,2+a-.01,.041],[.02,0,0],[0,.02,0],"plastic",1447706)}),s(l/12,.08,.016),s(l%1,.12,.01)].flat()}},"notice-board":{build:({block:e,panel:t},r)=>[e([0,1.1,0],[1,.7,.025],"wood",9071176),t([-.47,1.13,.026],[.94,0,0],[0,.64,0],"paper",0xa87848),...Array.from({length:7},(e,a)=>{let l=.1+.12*r(a),s=.1+.16*r(10+a),o=(r(20+a)-.5)*.05;return t([-.44+a%4*.22+.04*r(30+a),1.16+.3*(a<4)+.04*r(40+a),.028],[l,o,0],[-o,s,0],"paper",ug([0xf0eee4,0xf0eee4,0xf2e070,0xf0b0b8,0xb0d8f0],r(50+a)))})].flat()},"exit-sign":{build:({block:e,panel:t})=>{let r=(e,r,a,l)=>t([e,2.14+r,.051],[a,0,0],[0,l,0],"screen",0xd0ffe0),a=(e,r)=>t([e,2.14,.051],[.02,0,0],[r,.1,0],"screen",0xd0ffe0);return[e([0,2.1,0],[.46,.18,.05],"plastic",944688),r(-.19,0,.02,.1),r(-.17,0,.05,.02),r(-.17,.04,.04,.02),r(-.17,.08,.05,.02),a(-.09,.06),a(-.03,-.06),r(.03,0,.02,.1),r(.11,0,.02,.1),r(.08,.08,.08,.02)].flat()}},vent:{build:({block:e,panel:t})=>[e([0,.18,0],[.5,.32,.015],"metal",0xc4c4bc),...Array.from({length:6},(e,r)=>t([-.22,.215+.045*r,.016],[.44,0,0],[0,.025,0],"rubber",657930))].flat()},radiator:{build:({block:e})=>[...Array.from({length:8},(t,r)=>e([-.42+.12*r,.15,.03],[.09,.6,.09],"metal",0xe6e4da)),e([.55,.17,.05],[.14,.05,.05],"metal",0xb8bcc0)].flat()},socket:{build:({block:e,panel:t})=>[e([0,.28,0],[.16,.09,.012],"plastic",0xe6e4da),...[-.055,-.025,.025,.055].map(e=>t([e-.006,.31,.013],[.012,0,0],[0,.03,0],"rubber",657930))].flat()},"fire-extinguisher":{build:({block:e,prism:t,panel:r,beam:a})=>[e([0,.55,0],[.12,.04,.03],"metal",1447706),t([0,.3,.1],.08,.45,"metal",0xc01410),e([0,.75,.07],[.05,.05,.06],"metal",0xc01410),e([0,.8,.05],[.07,.05,.12],"plastic",1447706),a([.04,.8,.1],[.11,.45,.1],.025,"rubber",1447706),r([-.03,.45,.176],[.06,0,0],[0,.16,0],"paper",0xf0eee4)].flat()},payphone:{build:({block:e,panel:t,beam:r})=>[e([-.27,.9,0],[.02,.95,.3],"plastic",0x9aa8b0),e([.27,.9,0],[.02,.95,.3],"plastic",0x9aa8b0),e([0,1.85,0],[.56,.1,.32],"plastic",2050714),e([0,1.05,0],[.3,.5,.15],"metal",2763824),e([-.09,1.2,.15],[.06,.26,.05],"plastic",789516),r([-.09,1.2,.17],[.02,.92,.12],.015,"metal",0xb8bcc0),t([0,1.2,.151],[.1,0,0],[0,.13,0],"metal",0xb8bcc0),t([0,1.4,.151],[.1,0,0],[0,.04,0],"screen",6344832),t([.02,1.08,.151],[.06,0,0],[0,.05,0],"rubber",1447706)].flat()},pipe:{cornered:!0,build:({block:e,prism:t,disc:r},a)=>{let l=ug([8027256,9058842,3828298],a(0));return[t([-.07,0,.1],.055,2.3,"metal",l,{sides:6,lid:null}),t([.08,0,.07],.03,2.3,"metal",0xb0a890,{sides:6,lid:null}),e([0,.5,0],[.26,.04,.05],"metal",1447706),e([0,1.8,0],[.26,.04,.05],"metal",1447706),t([-.07,1.36,.1],.07,.05,"metal",l,{sides:6}),r([-.07,1.1,.16],.09,.02,"metal",0xc02018),e([-.07,1.085,.1],[.03,.03,.07],"metal",1447706)].flat()}},mirror:{build:({block:e,panel:t})=>[e([0,.95,0],[.6,.92,.02],"wood",3811868),t([-.27,.98,.021],[.54,0,0],[0,.86,0],"glass",0x9aacb4),e([0,.88,0],[.5,.02,.1],"wood",3811868)].flat()},window:{build:({block:e,panel:t},r)=>[t([-.5,.9,.01],[1,0,0],[0,1.1,0],"glass",ug([791588,4864592,0xa8b4b8],r(0))),e([0,.86,0],[1.14,.04,.11],"wood",0xe6e4da),e([0,2,0],[1.1,.05,.05],"wood",0xe6e4da),e([-.525,.9,0],[.05,1.1,.05],"wood",0xe6e4da),e([.525,.9,0],[.05,1.1,.05],"wood",0xe6e4da),e([0,.9,0],[.04,1.1,.035],"wood",0xe6e4da),e([0,1.5,0],[1,.04,.035],"wood",0xe6e4da)].flat()},curtain:{build:({block:e,panel:t},r)=>{let a=ug([0xb08a2a,6954794,5925450,0xc8c0b0],r(0)),l=e=>[-.6+1.2*e/12,e%2==0?.03:.09];return[e([0,2.17,.02],[1.3,.03,.03],"metal",0xb8bcc0),...Array.from({length:12},(e,r)=>{let[s,o]=l(r),[n,i]=l(r+1);return t([s,.08,o],[n-s,0,i-o],[0,2.09,0],"fabric",a)})].flat()}},"potted-plant":{cornered:!0,gap:[.02,.1],build:({prism:e,beam:t},r)=>{let{pot:a,stem:l,lean:s,out:o,foliage:n,sides:i}=oF,f=oF.tall(r(0)),u=ug([2779690,3832368,2054714],r(1));return[e([0,0,o],a.foot,a.height,"plastic",0x9a5030,{top:a.rim,lid:2759184}),t([0,a.height,o],[s,a.height+f,o],l,"wood",4861980),...n.slice(1).map((t,r)=>{let a=n[r]??t,l=(([e,t],r)=>e+t*r)(a.at,f);return e([0===r?0:s,l,o],a.radius,(([e,t],r)=>e+t*r)(t.at,f)-l,"foliage",u,{sides:i,top:t.radius})})].flat()}},"cardboard-box":{gap:[.02,.4],turn:.5,build:({block:e,panel:t},r)=>{let a=(r,a,l,s)=>[...e([r,a,l],[s,.7*s,.8*s],"paper",0xa8824e),...t([r-.03,a+.7*s+.001,l+.8*s],[.06,0,0],[0,0,-(.8*s)],"paper",0xd8c490),...t([r-.03,a+.45*s,l+.8*s+.001],[.06,0,0],[0,.25*s,0],"paper",0xd8c490)];return[a(0,0,0,.55),.5>r(0)?a(.05,.385,.03,.4):[],.35>r(1)?a(.52,0,.06,.38):[]].flat()}},bench:{build:({block:e},t)=>{let r=ug([9067056,6978138,0x9a8a6a],t(0));return[...[.02,.16,.3].map(t=>e([0,.42,t],[1.5,.04,.12],"wood",r)),e([0,.58,0],[1.5,.1,.03],"wood",r),e([0,.74,0],[1.5,.1,.03],"wood",r),...[-.62,.62].flatMap(t=>[e([t,0,.03],[.05,.42,.4],"metal",1447706),e([t,.42,.03],[.05,.44,.04],"metal",1447706)])].flat()}},locker:{build:({block:e,panel:t},r)=>{let a=ug([5925498,5929562,0xa89a78,0xb05a2a,8026744],r(0)),l=Math.floor(6*r(1));return[e([0,0,0],[.92,1.8,.45],"metal",a),...[-.3,0,.3].flatMap((r,s)=>[t([r-.14,.08,.451],[.28,0,0],[0,1.68,0],"metal",s===l?657932:0xc8c8c0),...s===l?[e([r-.14,.08,.45],[.015,1.68,.27],"metal",a)]:[t([r-.1,1.5,.452],[.2,0,0],[0,.02,0],"rubber",1447706),t([r-.1,1.44,.452],[.2,0,0],[0,.02,0],"rubber",1447706),e([r+.1,.9,.45],[.02,.1,.03],"metal",1447706)]])].flat()}},"vending-machine":{build:({block:e,panel:t},r)=>[e([0,0,0],[.9,1.83,.8],"plastic",ug([0xb01c1c,1850010,1866314,0xd8d4c8],r(0))),t([-.39,.55,.801],[.56,0,0],[0,1.15,0],"screen",0xffeec8),...Array.from({length:12},(e,a)=>t([-.36+a%4*.135,.62+.36*Math.floor(a/4),.802],[.09,0,0],[0,.2,0],"plastic",ug([0xc03020,2121920,0xd0a020,3182656,8401040],r(1+a)))),t([-.39,.2,.801],[.56,0,0],[0,.22,0],"rubber",1447706),t([.23,.9,.801],[.14,0,0],[0,.3,0],"metal",0xb0b4b8),t([.24,1.3,.801],[.12,0,0],[0,.06,0],"screen",0xff6030)].flat()},"wet-floor-sign":{gap:[.25,.6],turn:Math.PI,build:({slab:e,panel:t})=>[0,1].flatMap(r=>{let a=0===r?1:-1,l=.2+.16*a,s=.2+.015*a,o=(e,r,o)=>t([-a*(.15-o),.62*e,l+e*(s-l)+.004*a],[a*(.3-2*o),0,0],[0,(r-e)*.62,(r-e)*(s-l)],"plastic",1447706);return[e([-.15,0,1===a?l-.012:l],[[.3,0,0],[0,.62,s-l],[0,0,.012]],"plastic",0xf2c200),o(.25,.6,.06),o(.7,.8,.11)].flat()})},"traffic-cone":{gap:[.1,.6],turn:.8,build:({block:e,prism:t})=>[e([0,0,0],[.36,.03,.36],"rubber",0xe85010),t([0,.03,.18],.13,.5,"plastic",0xf05a10,{top:.03}),t([0,.25,.18],.086,.1,"plastic",0xf0f0e8,{top:.066,lid:null})].flat()},ladder:{cornered:!0,build:({beam:e,block:t})=>[...[-.2,.2].map(t=>e([t,.03,.62],[t,2.1,.03],.05,"metal",0xb0b4b8)),...Array.from({length:6},(e,r)=>{let a=(r+.7)/6.6;return t([0,2.1*a,.62+-.59*a-.02],[.36,.03,.04],"metal",0xb0b4b8)})].flat()},...uk,"shopping-cart":{gap:[.1,.6],turn:1.2,build:({block:e,panel:t,beam:r})=>[e([0,.5,.12],[.5,.42,.8],"metal",0xc0c4c8),t([-.22,.921,.9],[.44,0,0],[0,0,-.76],"rubber",789518),...[.62,.76].flatMap(e=>[t([.251,e,.9],[0,0,-.76],[0,.03,0],"rubber",1447706),t([-.251,e,.14],[0,0,.76],[0,.03,0],"rubber",1447706)]),e([0,1,0],[.56,.04,.04],"plastic",0xc02020),r([-.23,.12,.2],[-.23,1,.03],.03,"metal",0xc0c4c8),r([.23,.12,.2],[.23,1,.03],.03,"metal",0xc0c4c8),e([0,.1,.12],[.44,.03,.82],"metal",0xc0c4c8),e([0,0,.16],[.46,.1,.08],"rubber",1447706),e([0,0,.82],[.46,.1,.08],"rubber",1447706)].flat()},"arcade-cabinet":{build:({block:e,panel:t,beam:r},a)=>{let l=ug([1317434,1710620,3806266,1325610],a(0)),s=ug(uM,a(1));return[e([0,0,0],[.66,.9,.75],"wood",l),e([0,.9,0],[.66,.75,.42],"wood",l),e([0,.9,.42],[.66,.07,.4],"wood",2763310),e([0,1.65,0],[.66,.2,.52],"wood",l),t([-.27,1.02,.421],[.54,0,0],[0,.48,0],"screen",ug(uM,a(2))),t([-.3,1.68,.521],[.6,0,0],[0,.14,0],"screen",s),r([-.15,.97,.6],[-.15,1.05,.6],.02,"metal",0xc0c4c8),e([-.15,1.05,.58],[.045,.045,.045],"plastic",0xd02020),...[.02,.1,.18].map((e,r)=>t([e,.971,.66],[.045,0,0],[0,0,-.045],"plastic",ug(uM,(r+1)/5))),t([-.12,.3,.751],[.24,0,0],[0,.3,0],"metal",2763310),t([-.06,.44,.752],[.04,0,0],[0,.06,0],"screen",0xff7020),t([.02,.44,.752],[.04,0,0],[0,.06,0],"screen",0xff7020),t([.331,.3,.7],[0,0,-.6],[0,.12,0],"plastic",s),t([-.331,.3,.1],[0,0,.6],[0,.12,0],"plastic",s)].flat()}},"chair-stack":{cornered:!0,build:({block:e,beam:t,slab:r},a)=>{let l=ug([0xd06020,2775706,9079428,0x9a2a2a],a(0)),s=.45+3*.1;return[...Array.from({length:4},(t,r)=>e([0,.45+.1*r,.06+.035*r],[.46,.03,.44],"plastic",l)),r([-.22,.48,.03],[[.44,0,0],[0,s-.45+.42,.125],[0,-.01,.03]],"plastic",l),...[-.2,.2].flatMap(e=>[t([e,.02,.04],[e,s,.2],.025,"metal",0xc0c4c8),t([e,0,.56],[e,s,.56],.025,"metal",0xc0c4c8)])].flat()}},slide:{build:({block:e,slab:t},r)=>{let a=ug(uM,r(0)),l=ug([2775706,2783802,9079428],r(1)),s=[0,-.92,1.75];return[e([-.27,0,.02],[.04,1.6,.6],"metal",l),e([.27,0,.02],[.04,1.6,.6],"metal",l),e([0,1.05,.02],[.5,.05,.6],"metal",l),...[.3,.6].map(t=>e([-.34,t,.1],[.1,.03,.44],"metal",l)),t([-.25,1.06,.62],[[.5,0,0],[0,.035,.018],s],"plastic",a),t([-.25,1.09,.62],[[.03,0,0],[0,.11,.057],s],"plastic",a),t([.22,1.09,.62],[[.03,0,0],[0,.11,.057],s],"plastic",a),e([0,0,2.3],[.44,.14,.05],"metal",l)].flat()}},"pool-ladder":{build:({beam:e,block:t})=>[...[-.24,.24].flatMap(t=>[e([t,0,.5],[t,.85,.5],.04,"metal",0xc0c4c8),e([t,.85,.5],[t,1.02,.36],.04,"metal",0xc0c4c8),e([t,1.02,.36],[t,1.02,.02],.04,"metal",0xc0c4c8)]),...[.2,.45,.7].map(e=>t([0,e,.45],[.48,.03,.1],"plastic",0xe8e8e0))].flat()},balloon:{gap:[.1,.6],build:({prism:e,block:t,beam:r},a)=>{let l=ug(uM,a(0)),s=(a(1)-.5)*.2;return[e([0,2,.15],.05,.1,"rubber",l,{sides:6,top:.14,lid:null}),e([0,2.1,.15],.14,.09,"rubber",l,{sides:6,lid:null}),e([0,2.19,.15],.14,.11,"rubber",l,{sides:6,top:.06}),t([0,1.97,.135],[.03,.03,.03],"rubber",l),r([0,1.97,.15],[s,.95,.15],.008,"paper",0xf0f0ea)].flat()}},mannequin:{gap:[.05,.5],turn:.7,build:({block:e,prism:t,beam:r},a)=>{let l=ug([0xd8cdbf,0xc8b8a8,0xe8e4dc,2763308],a(0)),s=a(1),o=[.3+.25*s,.82+.9*s,.2+(a(2)-.3)*.3];return[t([0,0,.2],.2,.025,"metal",0xc0c4c8),e([-.09,.025,.13],[.13,.85,.14],"plastic",l),e([.09,.025,.13],[.13,.85,.14],"plastic",l),e([0,.875,.11],[.36,.58,.19],"plastic",l),e([0,1.455,.16],[.09,.08,.09],"plastic",l),e([0,1.535,.11],[.16,.22,.19],"plastic",l),r([-.22,1.42,.2],[-.25,.82,.22],.09,"plastic",l),r([.22,1.42,.2],o,.09,"plastic",l)].flat()}},"lab-bench":{build:({block:e,panel:t,prism:r,beam:a},l)=>{let s=[3194976,3174608,0xd09020,0xc03080];return[e([0,0,.06],[1.7,.1,.6],"plastic",1447706),e([0,.1,.03],[1.76,.76,.68],"wood",0xa8b4b8),e([0,.86,0],[1.8,.04,.75],"rubber",789518),...[-.585,0,.585].map(e=>t([e-.27,.14,.711],[.54,0,0],[0,.68,0],"wood",0xc0ccd0)),...[-.4,-.22].map((e,t)=>r([e,.9,.4],.07,.17,"glass",ug(s,l(t)),{sides:6,top:.02})),e([-.7,.9,.3],[.16,.03,.22],"metal",1447706),a([-.7,.93,.34],[-.7,1.2,.38],.05,"metal",0xd8d8d0),a([-.7,1.02,.44],[-.7,1.3,.5],.04,"metal",1447706)].flat()}},tank:{build:({block:e,panel:t},r)=>{let a=ug([2050618,2771546,4868639],r(0)),l=-.3+.5*r(1);return[e([0,0,0],[1,.6,.5],"metal",9080722),e([0,.6,.02],[.96,.62,.46],"glass",a),e([0,1.22,0],[1,.04,.5],"metal",1447706),e([0,.58,0],[1,.04,.5],"metal",1447706),t([l,.8,.481],[.1,.03,0],[-.02,.3,0],"skin",0xc8c0a8),t([l+.03,1.08,.481],[.12,0,0],[0,.09,0],"skin",0xc8c0a8),t([l+.3,.7,.481],[.02,0,0],[0,.02,0],"glass",0xa8c8c0),t([l+.32,.86,.481],[.03,0,0],[0,.03,0],"glass",0xa8c8c0),t([l+.29,1.04,.481],[.02,0,0],[0,.02,0],"glass",0xa8c8c0)].flat()}},barrel:{gap:[.02,.3],cornered:!0,build:({prism:e,block:t,panel:r},a)=>{let l=ug([2050682,9058842,0xd0a010,2775610],a(0));return[e([0,0,.3],.29,.88,"metal",l,{lid:3816510}),e([0,.28,.3],.3,.03,"metal",l,{lid:null}),e([0,.58,.3],.3,.03,"metal",l,{lid:null}),t([.12,.88,.26],[.06,.02,.06],"metal",1447706),r([-.09,.36,.572],[.18,0,0],[0,.18,0],"paper",0xf0d020)].flat()}},crate:{gap:[.02,.3],turn:.4,build:({block:e,panel:t})=>[e([0,0,0],[.8,.8,.8],"wood",0xb08a58),t([-.4,0,.801],[.1,0,0],[.7,.8,0],"wood",9070652),t([-.4,0,.802],[.8,0,0],[0,.1,0],"wood",9070652),t([-.4,.7,.802],[.8,0,0],[0,.1,0],"wood",9070652),t([.401,0,.8],[0,0,-.1],[0,.8,-.7],"wood",9070652),t([.402,0,.8],[0,0,-.8],[0,.1,0],"wood",9070652),t([.402,.7,.8],[0,0,-.8],[0,.1,0],"wood",9070652),t([-.401,0,0],[0,0,.1],[0,.8,.7],"wood",9070652),t([-.402,0,0],[0,0,.8],[0,.1,0],"wood",9070652),t([-.402,.7,0],[0,0,.8],[0,.1,0],"wood",9070652),t([-.4,.801,.8],[.1,0,0],[.7,0,-.8],"wood",9070652),t([-.15,.3,.803],[.3,0,0],[0,.05,0],"rubber",1447706)].flat()},drain:{gap:[.3,.8],build:({panel:e},t)=>{let[r,a,l]=.5>t(0)?[.32,.32,5]:[1.2,.18,12];return[e([-r/2,.006,a],[r,0,0],[0,0,-a],"metal",5921882),...Array.from({length:l},(t,s)=>e([-r/2+.03+s*(r-.06)/l,.007,a-.03],[(r-.06)/l*.55,0,0],[0,0,-(a-.06)],"rubber",263172))].flat()}},"cable-reel":{gap:[.02,.3],build:({disc:e,panel:t})=>[e([0,.5,0],.5,.05,"wood",0xb08a58),e([0,.5,.05],.31,.5,"rubber",921104,{lid:null}),e([0,.5,.55],.5,.05,"wood",0xb08a58),t([-.07,.43,.601],[.14,0,0],[0,.14,0],"rubber",328965),...[[-.25,0],[.25,0],[0,-.25],[0,.25]].map(([e=0,r=0])=>t([e-.02,.48+r,.601],[.04,0,0],[0,.04,0],"metal",9080722))].flat()},monolith:{gap:[.3,.7],build:({block:e})=>e([0,0,0],[1,2.25,.25],"glass",263173)},staircase:{build:({panel:e,beam:t})=>[...Array.from({length:10},(t,r)=>{let a=(r+1)*.2,l=(10-r)*.24;return[e([-.45,a,l],[.9,0,0],[0,0,-.24],"plastic",9210500),e([-.45,a-.2,l],[.9,0,0],[0,.2,0],"plastic",9210500),e([.45,0,l],[0,0,-.24],[0,a,0],"plastic",9210500),e([-.45,0,l-.24],[0,0,.24],[0,a,0],"plastic",9210500)].flat()}),t([.45-.03,1.05,2.4],[.45-.03,2.25,.3],.04,"metal",9080722),t([.45-.03,.2,2.38],[.45-.03,1.05,2.38],.04,"metal",9080722)].flat()}},uR=(e,t)=>([r,a,l])=>{let[s,o]=[r-t,l-t];return 0===e?[r,a,l]:1===e?[t-o,a,t+s]:2===e?[t-s,a,t-o]:[t+o,a,t-s]},uO={from:.18,to:.42,least:1/3,most:2/3};function uL(e){let t=e.flatMap(e=>e.corners),r=e=>t.map(t=>t[e]);return{least:[Math.min(...r(0)),Math.min(...r(1)),Math.min(...r(2))],most:[Math.max(...r(0)),Math.max(...r(1)),Math.max(...r(2))]}}let uA=(e,t,r=0)=>[0,1,2].every(a=>e.least[a]<t.most[a]+r&&t.least[a]<e.most[a]+r),uE=(e,t)=>[0,1,2].every(r=>e.least[r]>t.least[r]-1e-9&&e.most[r]<t.most[r]+1e-9),uz=({least:e})=>e[1]>1e-6,uT=({least:e,most:t})=>uD(e[0],e[2],t[0],t[2]),uN=(e,t)=>uz(e)!==uz(t)&&uA(uT(e),uT(t),.06),uI=(e,t)=>!t.some(t=>uA(e,t,-1e-9)),uF={least:[eH.H,0,eH.H],most:[1-eH.H,eH.F,1-eH.H]};function uD(e,t,r,a){return{least:[e,0,t],most:[r,eH.F,a]}}function u_(e){let t=k.R.from/eH.G-.03,r=k.R.to/eH.G+.03;return({east:uD(.75,t,1,r),south:uD(t,.75,r,1),west:uD(0,t,.25,r),north:uD(t,0,r,.25)})[e]}let uG=["east","south","west","north"],uC=B.F.uniform(0,1),uW=B.F.struct({thing:B.F.over(B.F.key(["desk","office-chair","filing-cabinet","water-cooler","copier","whiteboard","cubicle-screen","bin","server-rack","potted-plant","wall-clock","notice-board","exit-sign","vent","radiator","socket","fire-extinguisher","cardboard-box","bench","locker","vending-machine","payphone","wet-floor-sign","traffic-cone","ladder","pipe","mirror","window","curtain","sofa","armchair","floor-lamp","tv","bed","mattress","wardrobe","bookshelf","rug","shopping-cart","arcade-cabinet","chair-stack","slide","pool-ladder","balloon","mannequin","lab-bench","tank","barrel","crate","drain","cable-reel","monolith","staircase"]),B.F.struct({extra:uC,item:B.F.over(B.F.key({i:B.F.int}),B.F.struct({look:B.F.over(B.F.key({k:B.F.int}),uC),turn:B.F.uniform(-1,1),gap:uC,spot:B.F.over(B.F.key({t:B.F.int}),B.F.struct({side:uC,along:uC,end:uC}))}))}))}),uP=(e,t,r)=>e.map(e=>{let[a,l,s,o]=e.corners;return{...e,corners:[t(a),t(l),t(s),t(o)],normal:r(e.normal)}}),uH=[1,2,3,0],uq=[3,0,1,2],uU=e=>[e(0),e(1),e(2),e(3)],uB=(1n<<6n)-1n;var u$=e.i(268062);let uj=["SOME DOORS ARE","MORE EQUAL","THAN OTHERS"],uK=lS(32,.42,.58),uY=lS(24,.45,.32),uX=lS(20,.25,.12),uV=.286-.011,uZ={low:[.014,.062375],high:[.346,.286-.011-.007-.005]},uQ=uZ.high[0]-uZ.low[0],uJ=uZ.high[1]-uZ.low[1],u0=(e,t,r)=>[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r],u2=e=>1.6/2**(e-1),u1=e=>2**(e-1)/eH.G,u3=[["M",1],["CM",.01],["MM",.001],["µM",1e-6],["NM",1e-9],["PM",1e-12],["FM",1e-15],["AM",1e-18],["ZM",1e-21],["YM",1e-24]],u5=e=>String(Number(e.toPrecision(2)));function u4(e){let[t,r]=u3.find(([,t])=>e>=.9995*t)??u3.at(-1)??["M",1];return`${u5(e/r)} ${t}`}let u6=2*Math.PI,u8=(...e)=>{let[t]=e;return void 0===t?[]:aj([...e,t])};function u7(e,t,r,a,l,s){let o=Math.max(4,Math.ceil(28*Math.abs(s-l)));return Array.from({length:o+1},(n,i)=>{let f=(l+(s-l)*i/o)*u6;return[e+r*Math.cos(f),t+a*Math.sin(f)]})}let u9=(e,t,r,a=r)=>u7(e,t,r,a,0,1),ce=(e,t,r,a)=>Array.from({length:a},(l,s)=>u7(e,t,r,r,s/a,(s+.5)/a)),ct=(e,t,r,a)=>[e+r*Math.cos(a*u6),t+r*Math.sin(a*u6)],cr=(e,t,r,a,l,s=0)=>Array.from({length:l},(o,n)=>{let i=s+n/l;return[ct(e,t,r,i),ct(e,t,a,i)]}),ca=(e,t,r,a,l=0)=>Array.from({length:a+1},(s,o)=>ct(e,t,r,l+o/a)),cl=(e,t,r=.012)=>[[e,t],[e,t+r]];function cs(e,t,r,a){let[l,s]=[t[0]-e[0],t[1]-e[1]],o=Math.hypot(l,s)||1,n=Math.ceil(16*r);return Array.from({length:n+1},(t,i)=>{let f=i/n,u=a*Math.sin(f*r*u6);return[e[0]+l*f-s/o*u,e[1]+s*f+l/o*u]})}let co=(e,t,r,a,l=1)=>Array.from({length:a},(s,o)=>ct(e,t,r*((o+.5)/a)**(l/2),.381966*o)),cn=(e,t,r,a,l=lf)=>aY(ld(e,l),a,t,r),ci=(e,t,r,a,l)=>Array.from({length:73},(s,o)=>{let n=o/72;return ct(e,t,r*(1+l*Math.sin(n*a*u6)),n)}),cf=[u8([0,.2],[.2,.4],[.7,.38],[1,.22],[.8,.02],[.25,0]),...u7(.5,.2,.47,.18,0,1).map((e,t)=>((...e)=>e)(e,u7(.5,.2,.53,.24,0,1)[t]??e)),u9(.55,.2,.12,.07),u9(.66,.26,.03),((...e)=>aj(e))([.42,.34],[.36,.2],[.44,.12]),...cr(.2,.2,.02,.06,6),...cr(.84,.18,.02,.06,6)],cu=[u9(.5,.5,.38),u9(.5,.5,.43),...cr(.5,.5,.45,.5,44),u9(.56,.55,.1),cl(.58,.56)],cc=[u9(.5,.5,.38),...cr(.5,.5,.38,.5,26),u9(.5,.66,.06,.04),u9(.36,.42,.04,.06),u9(.64,.42,.04,.06)],ch=[ci(.5,.5,.46,5,.1),u9(.5,.52,.17),cl(.52,.54),...[.14,.3,.47,.62,.8].flatMap((e,t)=>{let r;return r=1.1+t%3*.25,[((...e)=>e)(ct(.5,.5,.46,e),ct(.5,.5,r,e+.01)),((...e)=>e)(ct(.5,.5,.6*r,e+.006),ct(.5,.5,.95*r,e+.06)),((...e)=>e)(ct(.5,.5,.75*r,e+.008),ct(.5,.5,1.05*r,e-.04))]}),((...e)=>e)([.96,.5],[2.4,.46],[3.6,.56])],cd=[ci(.5,.5,.46,7,.06),u9(.36,.56,.13,.11),u9(.56,.62,.12,.1),u9(.64,.42,.11,.12),((...e)=>e)([.46,.6],[.48,.62]),((...e)=>e)([.62,.53],[.63,.55]),...co(.5,.5,.4,16).map(([e,t])=>cl(e,t,.008))],cm=[u9(.5,.5,.5),u9(.5,.5,.22),u7(.5,.5,.36,.36,.55,.8),u7(.5,.5,.29,.29,.58,.77)],cp=[u9(.42,.42,.42,.38),u9(.86,.72,.14,.13),u9(.34,.48,.12),u9(.56,.32,.15,.13),u7(.16,.2,.05,.05,0,.5),u7(.5,.74,.05,.05,.5,1)],cv=[u8([0,.18],[0,.36],[1,.36],[1,0],[0,0]),cs([.02,.2],[-1.3,.45],3.5,.06),cs([.02,.16],[-1.4,.1],3.5,.06),cs([.04,.1],[-1.2,-.25],3,.06),cs([.25,.18],[.75,.18],3.5,.07),...[.15,.3,.45,.6,.75,.9].flatMap(e=>[((...e)=>e)([e,.36],[e+.02,.43]),((...e)=>e)([e-.03,0],[e-.05,-.07])])],cg=[cs([-1.25,.3],[2.25,.3],3.5,.26),((...e)=>e)([-1.25,.3],[2.25,.3]),((...e)=>e)([0,.72],[1,.72]),((...e)=>e)([0,.66],[0,.78]),((...e)=>e)([1,.66],[1,.78])],cb=[ca(.5,.5,.34,6,1/12),ca(.5,.5,.26,6,1/12),...cr(.5,.5,.36,.5,54),...cr(.5,.5,.02,.1,5,.05)],cw=[((...e)=>e)([.3,1],[.42,.9],[.42,.7],[.3,.6],[.18,.7],[.18,.9],[.3,1]),((...e)=>e)([.24,.58],[.36,.58]),((...e)=>e)([.26,.58],[.26,.2],[.34,.2],[.34,.58]),...[.26,.32,.38,.44,.5].map(e=>((...e)=>e)([.26,e],[.34,e])),((...e)=>e)([.2,.2],[.4,.2],[.38,.16],[.22,.16],[.2,.2]),((...e)=>e)([.3,.16],[.3,.1]),((...e)=>e)([.22,.18],[.06,.36],[0,0]),((...e)=>e)([.38,.18],[.54,.36],[.6,0]),((...e)=>e)([.24,.17],[.14,.3],[.12,0]),((...e)=>e)([.36,.17],[.46,.3],[.48,0])],cx=[u9(.5,.5,.38),...cr(.5,.5,.38,.47,28),...Array.from({length:28},(e,t)=>{let r=t/28;return t%3==0?((...e)=>e)(ct(.5,.5,.47,r-.008),ct(.5,.5,.47,r+.008)):u9(...ct(.5,.5,.485,r),.015)}),...co(.5,.5,.26,8).map(([e,t],r)=>cs([e-.06,t],[e+.06,t+r%2*.04],1.5,.02))],cy=[ca(.5,.5,.5,6,1/12),ca(.5,.5,.26,3,.25),...[.25,7/12,11/12].flatMap(e=>[((...e)=>e)(ct(.5,.5,.26,e),ct(.5,.5,.5,e)),((...e)=>e)(ct(.5,.5,.26,e),ct(.5,.5,.5,e+1/6)),((...e)=>e)(ct(.5,.5,.26,e),ct(.5,.5,.5,e-1/6))])],ck=(e,t)=>{let r=1-2*e-.02;return[u9(.2,1-e,.8*e,e),((...e)=>aj(e))([.05,t+.04],[.07,r],[.33,r],[.35,t+.04]),((...e)=>e)([.12,r-.08],[.13,t]),((...e)=>e)([.28,r-.08],[.27,t]),((...e)=>e)([.13,t],[.14,.01],[.19,.01],[.2,t-.05],[.21,.01],[.26,.01],[.27,t])]},cM=ck(.07,.47),cS=ck(.12,.36),cR=[u9(.45,.33,.27,.12),u9(.8,.42,.1,.09),((...e)=>e)([.73,.48],[.75,.58],[.8,.51]),((...e)=>e)([.82,.51],[.87,.58],[.88,.47]),((...e)=>aj(e))([.19,.36],[.05,.4],[.02,.58],[.1,.6]),((...e)=>e)([.27,.24],[.26,.02],[.31,.02]),((...e)=>e)([.36,.22],[.36,.02],[.41,.02]),((...e)=>e)([.58,.22],[.58,.02],[.63,.02]),((...e)=>e)([.67,.25],[.68,.02],[.73,.02]),cl(.83,.44),((...e)=>e)([.88,.4],[.98,.43]),((...e)=>e)([.88,.39],[.98,.37])],cO=[((...e)=>aj(e))([.04,.06],[.02,.5],[.7,.62],[.8,.22]),((...e)=>e)([.8,.22],[.99,.12],[.82,.06]),((...e)=>e)([.06,.06],[.84,.06]),...cr(.42,.1,.24,.36,15,.04).slice(0,7),...cr(.42,.1,.33,.46,19,.03).slice(0,9),cl(.86,.17),((...e)=>e)([.25,.06],[.25,.01],[.3,.01]),((...e)=>e)([.65,.06],[.65,.01],[.7,.01])],cL=[u8([.1,.2],[.3,.5],[.7,.47],[1,.18],[.7,.04],[.2,.04]),u9(.72,.43,.09,.1),cl(.86,.25),((...e)=>aj(e))([.12,.16],[-.2,.08],[-.4,.3],[-.7,.2]),((...e)=>e)([.95,.17],[1.08,.24]),((...e)=>e)([.95,.15],[1.09,.13]),((...e)=>e)([.35,.07],[.33,.01],[.4,.01]),((...e)=>e)([.75,.08],[.76,.01],[.83,.01])],cA=[Array.from({length:Math.ceil(24*2.6)+1},(e,t)=>{let r=t/(24*2.6);return ct(.42,.34,.27+-.25*r,.6-2.6*r)}),((...e)=>aj(e))([.08,.06],[.6,.02],[.86,.04],[.95,.3]),((...e)=>aj(e))([.95,.3],[.9,.36],[.72,.2],[.68,.22]),((...e)=>e)([.03,.02],[.9,.02]),((...e)=>e)([.92,.32],[.99,.5]),((...e)=>e)([.87,.31],[.88,.5])],cE=[((...e)=>aj(e))([.7,.07],[.12,.07],[.12,.21],[1,.21],[1,0],[0,0],[0,.28],[.8,.28])],cz=[u9(.3,.3,.26,.16),((...e)=>e)([.2,.16],[.2,.44]),((...e)=>e)([.32,.14],[.32,.46]),((...e)=>e)([.44,.17],[.44,.43]),u9(.66,.32,.13),u9(.87,.3,.09,.1),u8([.62,.44],[.5,.74],[.2,.74],[.3,.55]),u8([.68,.45],[.74,.68],[.52,.8],[.56,.6]),((...e)=>e)([.92,.38],[.97,.52],[1,.5]),((...e)=>e)([.6,.21],[.55,.08],[.5,.02]),((...e)=>e)([.68,.19],[.68,.08],[.72,.02]),((...e)=>e)([.76,.22],[.82,.1],[.88,.04]),((...e)=>e)([.04,.3],[0,.29])],cT=(e,t,r)=>((...e)=>e)(e,t,r),cN=[u9(.2,.27,.18,.12),u9(.5,.26,.13,.07),u9(.78,.29,.1,.09),cT([.42,.21],[.3,.14],[.22,0]),cT([.5,.19],[.5,.1],[.46,0]),cT([.58,.21],[.68,.12],[.74,0]),cT([.42,.31],[.3,.44],[.2,.42]),cT([.58,.31],[.66,.46],[.74,.44]),((...e)=>e)([.85,.35],[.93,.47],[1,.42]),((...e)=>e)([.82,.37],[.86,.5],[.93,.5])],cI=[u9(.3,.25,.22,.12),((...e)=>e)([.22,.14],[.22,.36]),((...e)=>e)([.34,.13],[.34,.37]),u9(.6,.3,.13,.12),u9(.82,.3,.09,.1),u9(.85,.33,.05,.06),u8([.62,.4],[.3,.64],[0,.52],[.3,.4]),cT([.54,.2],[.46,.1],[.4,0]),cT([.62,.18],[.64,.08],[.6,0]),cT([.68,.2],[.78,.1],[.84,0]),((...e)=>e)([.9,.36],[.96,.42])],cF=[u8([.15,.32],[.3,.66],[.7,.7],[.92,.46],[.8,.24],[.4,.2]),((...e)=>e)([.36,.26],[.34,.62]),((...e)=>e)([.5,.24],[.5,.66]),((...e)=>e)([.64,.25],[.66,.64]),cT([.42,.24],[.16,.14],[.5,.03]),((...e)=>e)([.5,.03],[.62,0]),cT([.6,.24],[.56,.12],[.7,.04]),cT([.74,.25],[.78,.14],[.9,.08]),cl(.82,.44),((...e)=>e)([.9,.4],[1,.36])],cD=[u8([.04,.32],[.1,.52],[.5,.56],[.86,.52],[.98,.36],[.9,.2],[.5,.16],[.1,.18]),u7(.28,.36,.04,.17,-.25,.25),u7(.5,.36,.04,.19,-.25,.25),u7(.72,.36,.04,.17,-.25,.25),...[.14,.36,.58,.8].flatMap(e=>[((...e)=>aj(e))([e,.2],[e-.02,.03],[e+.1,.03],[e+.1,.19]),((...e)=>e)([e+.02,.05],[e,0]),((...e)=>e)([e+.06,.05],[e+.08,0])]),u9(.975,.35,.025,.04),cl(.9,.42)],c_=[u9(.5,.4,.34,.28),u7(.5,.52,.3,.1,.55,.95),...[.05,.15,.35,.45,.55,.65,.85,.95].map(e=>cT(ct(.5,.4,.29,e),ct(.5,.4,.42,e+.02),ct(.5,.4,.5,e-.02))),((...e)=>e)([.82,.44],[.92,.5]),((...e)=>e)([.82,.36],[.92,.32]),...cr(.5,.4,.3,.36,9,.02).slice(0,4)],cG=[u8([.1,.5],[.05,.9],[.5,1.02],[.9,.9],[.86,.5],[.5,.4]),u8([.14,.32],[.12,.06],[.5,-.02],[.82,.08],[.8,.32]),cs([-.8,.38],[1.7,.38],9,.025),((...e)=>aj(e))([.5,.56],[.44,.8],[.6,.9],[.56,1.1],[.7,1.3])],cC=[((...e)=>e)([.45,0],[.45,.45],[.1,.95]),((...e)=>e)([.55,0],[.55,.45],[.9,.95]),((...e)=>e)([.33,.5],[.02,.9]),((...e)=>e)([.67,.5],[.98,.9]),((...e)=>e)([.45,.4],[.55,.4]),((...e)=>e)([.45,.33],[.55,.33]),((...e)=>e)([.28,.69],[.21,.65]),((...e)=>e)([.72,.69],[.79,.65])],cW=(e,t,r)=>[u8(ct(e,t,.25,r),ct(e,t,.29,r+.2),ct(e,t,.24,r+.42),ct(e,t,.3,r+.62),ct(e,t,.25,r+.82)),cs(ct(e,t,.16,r+.1),ct(e,t,.16,r+.4),4,.02),cs(ct(e,t,.14,r+.6),ct(e,t,.17,r+.9),4,.02),ca(e,t,.04,4,r)],cP=[...cW(.29,.71,.1),...cW(.71,.71,.35),...cW(.29,.29,.6),...cW(.71,.29,.85)],cH=1/3.4,cq=(e,t)=>[e,cH*(1+Math.cos((e+t)*u6))],cU=[...[0,.4].map(e=>Array.from({length:129},(t,r)=>cq(r/32-1.5,e))),...Array.from({length:40},(e,t)=>{let r=(t+.5)/10-1.5;return[cq(r,0),cq(r,.4)]})],cB=(e,t,r=.05)=>{let a=Math.hypot(t[0]-e[0],t[1]-e[1])||1,[l,s]=[(t[0]-e[0])/a,(t[1]-e[1])/a];return[[e[0]+l*r,e[1]+s*r],[t[0]-l*r,t[1]-s*r]]},c$=[0,1,2,3,4,5].map(e=>ct(.5,.5,.27,e/6)),cj=[...c$.flatMap((e,t)=>{let r=c$[(t+1)%6]??e,a=ct(.5,.5,.45,t/6+.02);return[u9(...e,.05),cB(e,r),...1===t?[]:[cB(e,a,.045),u9(...a,.04)]]}),...cn("O",.6,.78,.07)],cK=[u9(.5,.5,.5),ca(.5,.5,.17,5,.25),...[0,1,2,3,4].flatMap(e=>{let t=.25+e/5,r=ct(.5,.5,.31,t),a=ct(.5,.5,.42,t+.055),l=ct(.5,.5,.42,t-.055);return[((...e)=>e)(ct(.5,.5,.17,t),r),((...e)=>e)(a,r,l),((...e)=>e)(a,ct(.5,.5,.42,t+.145)),((...e)=>e)(a,ct(.5,.5,.5,t+.07)),((...e)=>e)(l,ct(.5,.5,.5,t-.07))]})],cY=[u9(.5,.42,.3),u9(.2,.68,.19),u9(.8,.68,.19),...cn("O",.45,.36,.12),...cn("H",.16,.63,.1),...cn("H",.76,.63,.1)],cX=e=>[u9(.5,.5,.03),...e.flatMap((t,r)=>{let a=.5*(r+1)/e.length-.03;return[u9(.5,.5,a),...Array.from({length:t},(e,r)=>u9(...ct(.5,.5,a,.07+r/t),.022))]})],cV=cX([2,4]),cZ=cX([2]),cQ=[...co(.5,.5,.5,260,2.6).map(([e,t])=>cl(e,t,.006)),u9(.5,.5,.012)],cJ=co(.5,.5,.5,14).map(([e,t])=>cl(e,t,.006)),c0=[cs([-1.25,.3],[2.25,.3],3.5,.18),cs([-1.25,.3],[2.25,.3],3.5,-.18),((...e)=>e)([0,.66],[1,.66]),((...e)=>e)([0,.6],[0,.72]),((...e)=>e)([1,.6],[1,.72])],c2=(e,t)=>{let r=.5/Math.sqrt(e)/1.05;return co(.5,.5,.5-r,e).flatMap(([a,l],s)=>{let o=s%Math.max(Math.round(e/t),1)==0;return[u9(a,l,r),...o?[((...e)=>e)([a-r/2,l],[a+r/2,l]),((...e)=>e)([a,l-r/2],[a,l+r/2])]:[]]})},c1=c2(60,24),c3=c2(12,6),c5=c2(4,2),c4=[ct(.5,.5,.24,.25),ct(.5,.5,.24,7/12),ct(.5,.5,.24,11/12)],c6=[...ce(.5,.5,.5,30),...c4.flatMap((e,t)=>{let r=c4[(t+1)%3]??e;return[u9(...e,.07),cs(e,r,5,.03).slice(14,-14)]}),...cn("U",.47,.71,.06),...cn("U",.265,.35,.06),...cn("D",.68,.35,.06)],c8=[cl(.5,.5,.01),...ce(.5,.5,.5,24)],c7=(e,t)=>"function"==typeof e?e(t):e,c9=[.5,.5],he=[.5,.7];function ht(e){let[t,r,a,l]=aX(c7(e,1));return[a-t,l-r]}let hr=(e,t,r,a,l=c9,s=ht(a))=>({name:e,metres:t,measured:r,sketch:a,focus:l,body:s}),ha=(e,t,r,a)=>({name:e,metres:t,unsizedNote:r,sketch:a,focus:c9,body:c9}),hl=[.5,.4],hs=[1,.6],ho=[hr("A GROWN-UP",1.7,"TALL",cM,[.2,.86]),hr("A TODDLER",.85,"TALL",cS,[.2,.8]),hr("A CAT",.46,"LONG",cR,[.7,.36]),hr("A HEDGEHOG",.22,"LONG",cO,[.6,.25]),hr("A MOUSE",.09,"LONG WITHOUT ITS TAIL",cL,[.6,.25],[1,.5]),hr("A GARDEN SNAIL",.045,"LONG",cA,[.5,.3]),hr("A PAPERCLIP",.03,"LONG",cE,[.5,.14]),hr("A HONEYBEE",.013,"LONG",cz,[.6,.38]),hr("AN ANT",.006,"LONG",cN,[.6,.27]),hr("A FRUIT FLY",.003,"LONG",cI,[.6,.3]),hr("A FLEA",.002,"LONG",cF,[.6,.35]),hr("A WATER BEAR",7e-4,"LONG",cD,[.6,.3]),hr("A DUST MITE",35e-5,"LONG",c_,[.5,.4]),hr("A PARAMECIUM",2e-4,"LONG",cf,[.5,.2]),hr("A HUMAN EGG CELL",1e-4,"ACROSS",cu,he),hr("A GRAIN OF POLLEN",4e-5,"ACROSS",cc,he),hr("A NERVE CELL",2e-5,"ACROSS ITS BODY",ch,c9,[1,1]),hr("A WHITE BLOOD CELL",12e-6,"ACROSS",cd,he),hr("A RED BLOOD CELL",65e-7,"ACROSS",cm,he),hr("A YEAST CELL",3e-6,"LONG WITH ITS BUD",cp,[.6,.6]),hr("A BACTERIUM",2e-6,"LONG WITHOUT ITS TAILS",cv,[.4,.18],[1,.36]),hr("A WAVE OF RED LIGHT",7e-7,"FROM CREST TO CREST",cg,hl,hs),hr("A GIANT VIRUS",4e-7,"ACROSS",cb,he),hr("A VIRUS THAT PREYS ON BACTERIA",2e-7,"TALL",cw,[.3,.3]),hr("A FLU VIRUS",1e-7,"ACROSS",cx,he),hr("A POLIO VIRUS",3e-8,"ACROSS",cy,he),hr("A RIBOSOME",25e-9,"TALL",cG,[.5,.45],[.9,1]),hr("AN ANTIBODY",12e-9,"TALL",cC,[.5,.62]),hr("A PROTEIN: HAEMOGLOBIN",6e-9,"ACROSS",cP,he),hr("DNA",34e-10,"TO ONE TURN",cU,[.5,.3],[1,.6]),hr("A MOLECULE OF SUGAR",9e-10,"ACROSS",cj),hr("A CAGE OF 60 CARBON ATOMS",71e-11,"ACROSS",cK,he),hr("A MOLECULE OF WATER",28e-11,"ACROSS",cY,[.5,.55]),hr("A CARBON ATOM",15e-11,"ACROSS",cV,he),hr("A HYDROGEN ATOM",106e-12,"ACROSS",cQ),hr("A HELIUM ATOM",62e-12,"ACROSS",cZ,[.72,.6]),ha("THE INSIDE OF AN ATOM",2e-11,"NEARLY ALL OF IT IS EMPTY. NOTHING HERE IS YOUR SIZE.",cJ),hr("AN X-RAY",1e-11,"FROM CREST TO CREST",c0,hl,hs),hr("A WAVE OF LIGHT AS HEAVY AS AN ELECTRON",243e-14,"FROM CREST TO CREST",c0,hl,hs),hr("A GAMMA RAY",1e-12,"FROM CREST TO CREST",c0,hl,hs),hr("THE NUCLEUS OF A URANIUM ATOM",15e-15,"ACROSS",c1,he),hr("THE NUCLEUS OF A CARBON ATOM",55e-16,"ACROSS",c3,he),hr("THE NUCLEUS OF A HELIUM ATOM",34e-16,"ACROSS",c5,he),hr("A PROTON",17e-16,"ACROSS",c6,he),ha("THE INSIDE OF A PROTON",1e-16,"QUARKS COME AND GO. NONE OF THEM HAS A SIZE.",e=>co(.5,.5,.46,Math.max(3,21-3*(e-52))).flatMap(([t,r],a)=>{let l=ct(t,r,.11,.137*a+.21*e);return[u9(t,r,.022),u9(...l,.022),cs([t,r],l,3,.014).slice(9,-9)]})),hr("A QUARK",86e-20,"ACROSS AT THE MOST, IF IT HAS A SIZE",c8,he),ha("?",1e-19,"NOTHING IS KNOWN TO BE YOUR SIZE.",e=>cn("?",.25,0,1,li(e)))];function hn(e,t){let r=Math.abs(Math.log(e.metres/u2(t)));if(void 0===e.measured)return r;let a=e.metres*u1(t);return r+ +Math.log(Math.max(e.body[0]*a/uQ,e.body[1]*a/uJ,1))}function hi(e){let t={cost:1/0,path:[]};for(let r of e)r.cost<t.cost&&(t=r);return t}let hf=function(){let e=ho.map((e,t)=>t),t=e.map(e=>({cost:hn(ho[e]??ha("",1,"",[]),1),path:[e]}));for(let r=2;r<=66;r+=1){let a=t;t=e.map(e=>{let t=hi(a.slice(0,e+1).map((t,r)=>({...t,cost:t.cost+.6*(r===e)}))),l=ho[e];return{cost:t.cost+(void 0===l?0:hn(l,r)),path:[...t.path,e]}})}return hi(t).path}(),hu=e=>lS(137.508*e%360,.3,.17),hc=e=>lS(137.508*e%360,.14,.46),hh=.36-.028;function hd(e,t,r,a,l="left"){let s=lm(e,t)*r,o=Math.min(1,hh/s);return aY(ld(e,t),r*o,"left"===l?.014:.346-s*o,a)}function hm([e,t],r,a,l){return t-e<=l-a?(a+l)/2-(e+t)/2:Math.min(Math.max((a+l)/2-r,l-t),a-e)}let hp={width:.36,height:.3,hungAt:.27};function hv(e,t,r,a,l){let{board:s,ink:o,price:n}=ui(e,t),{canvas:i,write:f}=lE(e,s,o);return f(r.toUpperCase(),60,o,.36),f(a,50,n,.7,{lead:l}),i}let hg=(0,Y.k)(v.f.seed),hb=(0,M.R)(hg),hw=(0,ud.f)(v.f.seed),hx=e=>iQ(e).pillar,hy=(e,t)=>un(e.map(e=>({...e,surface:"paper"})),t);async function hk(e,t,r,a,l=null,s=!1){var o;let n,i,f,u,c,h,d=(0,f9.j)(e,oc,(0,M.I)(hb,s?null:a)),m=null===l?d:function(e,{near:t,above:r,...a}){let l=t.filter(t=>(0,O.D)(e,t)),s=new Set(l.map(e=>(0,H.h)((0,f9.m)(e))));return{...a,near:l,above:r.filter(e=>s.has((0,H.h)(e)))}}(l,d),g=await (0,p.T)(v.f,(0,f9.G)(m)),b=(0,f9.V)(m,g),w=await (0,p.T)(v.f,b.below),x=t=>t.n>e.n?w(t):g(t),y=(0,rj.e)(hb,r,b,x),L=new Map(y.filter(({room:t})=>t.n===e.n).map(({room:e,sign:t})=>[(0,H.h)(e),t])),A=e=>r.has((0,H.h)(e)),E=y.flatMap(({room:t,sign:r})=>(0,rj.E)(r,t,(0,rR.N)(e,t))),z=(n=new Map,i=e=>hw.room.at(e).lamp>=iQ(e.n).dark,f=new Map,u=e=>{let t=(0,H.h)(e),r=f.get(t)??(0,uu.Q)(hb,e);return f.set(t,r),r},t=>{let r,a,l,s,o,f,c=(0,H.h)(t),h=n.get(c)??{...(0,rR.N)(e,t),seed:hw.room.at(t).grain,flags:function({closed:e,lampsOn:t,litBeside:r,litAcross:a,waysAcross:[l,s],wallsBeside:[o,n]}){return(og(e)|16*!!t|og(r)<<5|og(a)<<9|og(l)<<13|og(s)<<17|og(o)<<21|og(n)<<25)>>>0}((r=u(t),a=e=>(0,f9.n)(t,f9.A[e]),l=(e,t)=>!r[e]&&!u(a(e))[t],s=uU(e=>l(e,uH[e])),o=uU(e=>l(uH[e],e)),f=(e,t)=>{let r=a(e);return(0,H.C)(r.n,r.x,r.y)&&u(r)[t]},{closed:r,lampsOn:i(t),litBeside:uU(e=>!r[e]&&i(a(e))),litAcross:uU(e=>(s[e]||o[e])&&i((0,f9.n)(a(e),f9.A[uH[e]]))),waysAcross:[s,o],wallsBeside:[uU(e=>f(uH[e],e)),uU(e=>f(uq[e],e))]})),cell:(({x:e,y:t})=>Number(e&uB)|Number(t&uB)<<8)(t)};return n.set(c,h),h}),T=e=>hy(e,z),N=[...b.near,...b.below].map(e=>(0,uu.C)(hb,hw,e,x(e))),I=N.flatMap(t=>(0,uu.n)((function(e,t){let r=(0,B.P)(uW,(0,U.D)(String(e.grain))),a=function(e){let{hole:t,closed:r,doors:a,room:l}=e,s=(e,t,r)=>uD(e-r,t-r,e+r,t+r),o=function({hole:e,closed:t,doors:r}){if(null===e)return null;let{u:a,v:l}=(0,p.H)(e),s=e=>t[e]&&!r[e];return s(2*(0===e.qx))?[e.qx,l]:s(0===e.qy?3:1)?[a,e.qy]:[e.qx,e.qy]}(e);return[...r.map((e,t)=>(function({least:e,most:t},r){let[a,l]=[uR(r,.5)(e),uR(r,.5)(t)],s=e=>[e(a[0],l[0]),e(a[1],l[1]),e(a[2],l[2])];return{least:s(Math.min),most:s(Math.max)}})(e?{least:[1-eH.H-.1,uO.from,uO.least],most:[1,uO.to,uO.most]}:uD(.75,0,1,1),t)),...null===t?[]:[s((0,p.H)(t).u,(0,p.H)(t).v,rO.d/2+.15)],...null===o?[]:[s(o[0],o[1],.15)],...uG.filter((e,t)=>!0===a[t]).map(e=>u_(e)),...1===l.n?[u_(k.R.wall)]:[]]}(e),l=[],s=[],o=0;for(let{thing:n,perRoom:i}of t){let t=uS[n],f=r.thing.at(n),u=Math.floor(i)+ +(f.extra<i%1);for(let r=0;r<u;r+=1){let i=f.item.at({i:r}),u=function(e,t,r){var a;let l,s,o,n=t.build((a=e.room,l=(e,t,r)=>e.map(([e,l,s,o])=>({corners:[um(e),um(l),um(s),um(o)],normal:(0,ei.Z)((0,eh.t)((0,en.T)(l,e),(0,en.T)(o,e))),room:a,surface:t,...void 0===r?{}:{paint:r}})),s=(e,[t,r,l],s,o)=>(0,en.e)(um(e),[um(t),um(r),um(l)],a,s,o),o=(e,t,r,a,s,o,n)=>{let{around:i,end:f}=function([e,t,r],a,l,{sides:s=8,top:o=a}){let n=(t,a)=>Array.from({length:s},(l,o)=>{let n=(o+.5)*2*Math.PI/s;return[e+t*Math.sin(n),a,r+t*Math.cos(n)]}),i=n(a,t),f=n(o,t+l),u=(a,l)=>a[l%s]??[e,t,r];return{around:i.map((e,t)=>[e,u(i,t+1),u(f,t+1),u(f,t)]),end:Array.from({length:s/2-1},(e,t)=>[u(f,t),u(f,t+1),u(f,s-2-t),u(f,s-1-t)])}}(t,r,a,n);return[...l(e(i),s,o),...null===n.lid?[]:l(e(f),s,n.lid??o)]},{panel:(e,t,r,l,s)=>[(0,en.O)(um(e),um(t),um(r),a,l,s)],slab:s,block:([e,t,r],[a,l,o],n,i)=>s([e-a/2,t,r],[[a,0,0],[0,l,0],[0,0,o]],n,i),beam:(e,t,r,a,l)=>{let o=(0,en.T)(t,e),n=(0,eh.t)(en.w,o),i=1e-9>Math.hypot(...n)?[1,0,0]:(0,ei.Z)(n),f=(0,eh.t)((0,ei.Z)(o),i);return s((0,en.T)(e,(0,t_.F)((0,en.X)(i,f),r/2)),[(0,t_.F)(i,r),(0,t_.F)(f,r),o],a,l)},prism:(e,t,r,a,l,s={})=>o(e=>e,e,t,r,a,l,s),disc:([e,t,r],a,l,s,n,i={})=>o(uv,[e,r,-t],a,l,s,n,i)}),e=>r.look.at({k:e})),i=void 0===t.gap&&void 0===t.turn,f=(e=>{let[t,r]=[Math.cos(e),Math.sin(e)];return([e,a,l])=>[e*t+l*r,a,l*t-e*r]})((t.turn??0)*r.turn),[u,c]=t.gap??[0,0];return{quads:uP(n.filter(({corners:e,normal:t})=>{let r=r=>t[r]<-.99&&e.every(e=>e[r]<1e-9);return!(r(1)||i&&r(2))}),f,f),off:.002+(u+r.gap*(c-u))/eH.G}}(e,t,i);if(!(o+u.quads.length>250))for(let r=0;r<6;r+=1){let f=function({closed:e},{quads:t,off:r},a,l,s){let o=e.flatMap((e,t)=>e?[t]:[]),n=o[Math.floor(l.side*o.length)];if(void 0===n)return null;let i=t=>!0===e[(n+t)%4],f=e=>i(e)?.045:.25,u=uL(t),c=u.most[0]-u.least[0],[h,d]=[f(3),1-f(1)-c],m=t.filter(e=>{let{least:t,most:r}=uL([e]);return r[1]>uO.from+1e-9&&t[1]<uO.to-1e-9}),p=0===m.length?null:uL(m),v=(null===p?[[h,d]]:[[h,Math.min(d,uO.least-(p.most[0]-u.least[0]))],[Math.max(h,uO.most-(p.least[0]-u.least[0])),d]]).filter(([e,t])=>e<=t),g=[...i(3)?[v.at(0)?.[0]]:[],...i(1)?[v.at(-1)?.[1]]:[]],b=g[Math.floor(l.end*g.length)],w=a&&s<2&&void 0!==b?b:function(e,t){let r=t*e.reduce((e,[t,r])=>e+r-t,0);for(let[t,a]of e){if(r<=a-t)return t+r;r-=a-t}return e.at(-1)?.[1]??null}(v,l.along);if(null===w)return null;let x=uR(n,.5);return uP(t,([e,t,a])=>x([1-eH.H-r-(a-u.least[2]),t,w+(e-u.least[0])]),([e,t,r])=>uR(n,0)([-r,t,e]))}(e,u,!0===t.cornered,i.spot.at({t:r}),r);if(null===f)continue;let c=uL(f);if(uE(c,uF)&&f.every(e=>uI(uL([e]),a))&&!l.some(e=>uA(c,e,.004)||uN(c,e))){l.push(c),s.push({thing:n,quads:f}),o+=f.length;break}}}}return s})(t,iQ(t.room.n).decor).map(({quads:e})=>e).flat(),(0,rR.N)(e,t.room)));return{faces:t=>{var r;return un((r=[...(0,rO.A)(hg,e,b,x,t,A,hx,a),...E,...I],null===l?r:r.filter(({corners:e})=>e.some(([e,,t])=>(0,O.v)(l,e,t)>R.e+1e-4))),z)},stood:t=>un([...Map.groupBy(t,({room:e})=>(0,H.h)(e)).values()].flatMap(t=>void 0===t[0]?[]:(0,uu.n)(t,(0,rR.N)(e,t[0].room))),z),boards:[...function(e,t,{signs:r,sold:a},l){return[...Map.groupBy(t,({room:e,sign:t})=>`${t.kind}/${String(e.n)}`)].flatMap(([t,s])=>{let[o]=s;if(void 0===o)return[];let{n}=o.room,{kind:i}=o.sign;return[{id:t,image:"yours"===i?()=>hv(n,!0,r[i],a):()=>hv(n,!1,r[i],aq((0,rj.u)(n)),lk),scenery:hy(s.flatMap(({room:t,sign:r})=>(0,rj.h)(r,t,(0,rR.N)(e,t))),l)}]})}(e,y,t,z),...(c=(0,uc.I)(hb,b,x),[...Map.groupBy(c,({room:e})=>e.n)].map(([t,r])=>({id:`poster/${String(t)}`,image:()=>(function(e){let t=new OffscreenCanvas(1024,Math.round(1024/.36*.3)),r=t.getContext("2d");if(null===r)throw Error("No 2D canvas to paint a poster on");var a=function(e){var t;let r,a,l,s,o=function(e){let t=ho[hf[Math.min(Math.max(e,1),66)-1]??0];if(void 0===t)throw Error(`No poster for floor ${e}`);return t}(e),n=li(e),[i="",f=""]=function(e,t){var r;let{name:a,metres:l,measured:s,unsizedNote:o}=e;return void 0===s?[a,o??""]:[a,`${u4(l)} ${s}. ${(r=l/u2(t))>1.25?`${u5(r)} TIMES YOUR SIZE`:r<.8?`${u5(1/r)} TIMES SMALLER THAN YOU`:"YOUR SIZE"}.`]}(o,e),u=[[.014,uV-.007],[.346,uV-.007]];return[{part:"paper",sheetWide:.36,sheetTall:.3,tint:lS(137.508*e%360,.16,.9)},{part:"title",strokes:[...hd("ACTUAL SIZE",lf,.011,uV),...hd(`YOU: ${u4(u2(e))}`,lf,.011,uV,"right"),u],nibWide:.011*.12,tint:hc(e)},function(e,t){let{low:r,high:a}=uZ,l=c7(e.sketch,t),[s,o,n,i]=aX(l),f=Math.min(uQ/(n-s),uJ/(i-o)),u=void 0===e.measured?.8*f:e.metres*u1(t),c=[hm([s*u,n*u],e.focus[0]*u,r[0],a[0]),hm([o*u,i*u],e.focus[1]*u,r[1],a[1])],h=Math.max(n-s,i-o)*u;return{part:"drawing",strokes:function(e,t){let r=[];for(let a of e){let e=[];for(let[l,s]of(r.push(e),a.slice(0,-1).entries())){let o=a[l+1]??s,[n,i]=function(e,t,{low:r,high:a}){let[l,s]=[0,1];for(let o of[0,1]){let n=e[o],i=t[o]-n;if(0===i){if(n<r[o]||n>a[o])return null}else{let[e,t]=[(r[o]-n)/i,(a[o]-n)/i].toSorted((e,t)=>e-t);if((l=Math.max(l,e??0))>(s=Math.min(s,t??1)))return null}}return[l,s]}(s,o,t)??[1,0];(n>0||n>i)&&e.length>0&&(e=[],r.push(e)),n<=i&&(0===e.length&&e.push(u0(s,o,n)),e.push(u0(s,o,i)),i<1&&(e=[],r.push(e)))}}return r.filter(e=>e.length>1)}(aY(l,u,...c),uZ),nibWide:Math.min(Math.max(h/60,25e-5),.0015),tint:hu(t)}}(o,e),{part:"ruler",strokes:(t=.12/u1(e),r=10**Math.floor(Math.log10(t)),l=(a=([5,2,1].find(e=>e*r<=1.000001*t)??1)*r)*u1(e),s=[0,1,2,3,4,5].map(e=>{let t=.014+l*e/5;return[[t,.047375],[t,.047375+(e%5==0?.005:.0025)]]}),[[[.014,.047375],[.014+l,.047375]],...s,...aY(ld(u4(a),lf),.007,.014+l+.007,.047375)]),nibWide:84e-5,tint:hc(e)},{part:"caption",strokes:[...hd(i,n,.0085,.014+.0085*1.75),...hd(f,n,.0085,.014)],nibWide:.00102,tint:hu(e)}]}(e),l=1024/.36;let s=0;for(let e of a)"paper"===e.part?(s=e.sheetTall,r.fillStyle=lA(e.tint),r.fillRect(0,0,e.sheetWide*l,e.sheetTall*l)):lM(r,e.strokes,{leftPixel:0,baseline:s*l,pixelsPerUnit:l,nibPixels:e.nibWide*l,inkColour:lA(e.tint)});return t})(t),scenery:hy(r.flatMap(({room:t,mount:r})=>(0,uf.f)(r,hp,t,(0,rR.N)(e,t))),z)}))),...function(e,t,r,a){let l=(0,u$.q)(e,r),[s]=l;if(void 0===s)return[];let{n:o}=s.room;return[{id:`hint/${String(o)}`,image:()=>(function(e){let{board:t,price:r}=ui(e,!1),{canvas:a,write:l}=lE(e,r,t,362);for(let[e,r]of uj.entries())l(r,33,t,.26+.24*e);return a})(o),scenery:a(l.flatMap(e=>(0,u$.G)(e,(0,rR.N)(t,e.room))))}]}(hg,e,b,T)],plaques:(o=(0,uh.T)(hg,b),h=null,t=>{let r,a,l,s,n=Math.floor(t/1e3);return h?.second!==n&&(h={second:n,plaques:(r=1e3*n,s=[...l=Map.groupBy(a=o.flatMap(e=>{let t,a,l=(0,O.U)(e,r,hg);if(null===l)return[];let{until:s}=l;return[{plaque:e,when:null===s?"BACK SHORTLY":`BACK IN ${a=Math.floor((t=Math.max(0,Math.ceil((s-r)/1e3)))/60),`${String(a)}:${String(t%60).padStart(2,"0")}`}`,...(0,uh.Q)(e)}]}),({plaque:{n:e,hand:t},when:r})=>`plaque/${String(e)}/${String(t)}/${r}`)].flatMap(([t,r])=>{let[a]=r;if(void 0===a)return[];let{plaque:{n:l,hand:s},when:o}=a;return[{id:t,image:()=>(function(e,t,r){let{canvas:a,write:l}=lE(e,uK,uY,192);return l("CLOSED FOR MAINTENANCE",40,uX,.36,{hand:t}),l(r,46,uX,.7,{hand:t}),a})(l,s,o),scenery:T(r.flatMap(({plank:t})=>(0,uu.n)([t],(0,rR.N)(e,t.room))))}]}),{key:[...l.keys()].join(" "),boards:s,cords:a.flatMap(({cords:e})=>e)})}),h.plaques}),leaf:e=>null===a?[]:(0,R.K)(a,null!==e&&(0,S.Q)(e,a)?e:{...a,angle:0}),signOf:e=>L.get((0,H.h)(e))??null,settings:N,rooms:new Map([...b.near,...b.below,...b.above].map(e=>[(0,H.h)(e),e]))}}let hM=({isEast:e,toward:t,...r})=>`${(0,H.h)(r)}${e?"e":"s"}${String(t)}`;var hS=e.i(801236),hR=e.i(718367);let hO="near",hL=ad.z.string().regex(/^-?\d+$/u),hA=ah.z.object({world:ad.z.string(),reach:am.z.number().int(),n:am.z.number().int(),x:hL,y:hL,wall:ah.z.object({x:hL,y:hL,isEast:hS.z.boolean()}).nullable()}),hE=({x:e,y:t})=>({x:String(e),y:String(t)}),hz={high:1,medium:.75,low:.5},hT={high:"medium",medium:"low",low:"high"},hN="KeyQ";e.i(351558);var hI=e.i(716062),hF=e.i(804785),hD=e.i(763051),h_=e.i(765754);e.i(690356);var hG=e.i(683042);function hC({viewProjection:e,eye:t,seconds:r,hour:a,width:l,height:s,outside:o,vignette:n}){let i=new Float32Array(32);return i.set(e,0),i.set([...t,1],16),i.set([r,a,l,s],20),null!==o&&i.set([o.exposure,o.eyelids,o.indoors??0],24),i.set([n],28),i}function hW(e,t){let r=e.createBuffer({size:128,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),a=e.createBindGroup({layout:t,entries:[{binding:0,resource:{buffer:r}}]});return{buffer:r,group:a}}function hP(e,{data:t,ranges:r},a){if(0===t.byteLength)return null;let l=e.createBuffer({size:t.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST});return e.queue.writeBuffer(l,0,t),{buffer:l,runs:r.map(e=>({...e,pipeline:a(e.n)}))}}function hH(e,{buffer:t,runs:r}){for(let{pipeline:a,firstVertex:l,count:s}of(e.setVertexBuffer(0,t),r))e.setPipeline(a),e.draw(s,1,l)}var hq=e.i(754682),hU=h_,hB=e.i(997953);let h$=(0,ey.K)("ui/reflection-numbers",`
const SIGHT = ${String(sn.b)};
`),hj=(0,ey.K)("cube/pages/cube/ui/reflection-pass",`
struct View {
  viewProjection: mat4x4f,
  /// From clip space back to the frame the mesh is in.
  inverse: mat4x4f,
  /// The eye, and how many metres one unit of the frame is.
  eye: vec4f,
  /// The screen in pixels, focal length (zero without walkers), top blur level.
  size: vec4f,
}

@group(0) @binding(0) var<uniform> view: View;
@group(0) @binding(1) var scene: texture_2d<f32>;
@group(0) @binding(2) var mirror: texture_2d<f32>;
@group(0) @binding(3) var plane: texture_2d<f32>;
@group(0) @binding(4) var blurSampler: sampler;

/// Steps of the walk, and halvings that close in on what it passed behind.
const STEPS = 24;
const CLOSING = 6;
/// How many times its own length the walk's last halving may lie behind a
/// face it met: a face seen edge-on hides much depth in one pixel.
const SLANT = 8.0;
/// The longest walk, in metres.
const REACH = 14.0;
/// How far behind what the scene shows the walk may be, past its own step,
/// and still be taken for having struck it, in metres.
const THICK = 0.4;
/// The share of a distance the scene's half-float depth cannot tell apart.
const BLUNT = 0.004;
/// Pixels the walk goes before anything can hide it.
const LEAVING = 2.0;
/// What \`behind\` says of a point off the screen.
const OFF = -1e9;
/// Levels below the one a blur that wide would pick: a level is a box, and
/// a box blurs harder than an edge spread that wide.
const SHARPEN = 1.0;
/// Samples along the blur's long side, and the longest it runs, as a share
/// of the screen's height.
const TAPS = 5;
const LONGEST = 0.15;

/// Where \`p\` lands on the screen, 0 to 1 from the top left; z is 0 for a
/// point behind the eye.
fn onScreen(p: vec3f) -> vec3f {
  let clip = view.viewProjection * vec4f(p, 1.0);
  if (clip.w <= 1e-5) {
    return vec3f(0.0);
  }
  let ndc = clip.xy / clip.w;
  return vec3f(ndc.x * 0.5 + 0.5, 0.5 - ndc.y * 0.5, 1.0);
}

/// Metres from the eye to what the scene shows at \`texel\`, \`SIGHT\` where
/// it holds infinity or no number, which would spread through every sum.
fn metresAt(texel: vec2i) -> f32 {
  let metres = textureLoad(scene, texel, 0).a;
  return select(SIGHT, metres, metres < SIGHT);
}

fn onFrame(texel: vec2i) -> vec2i {
  return clamp(texel, vec2i(0), vec2i(view.size.xy) - 1);
}

/// Where the point \`t\` units along the walk lands, and how many metres it
/// lies behind what the scene shows there, past what the scene's depth can
/// tell apart: negative in front, \`OFF\` off the screen. Within \`LEAVING\`
/// pixels of \`origin\`, where the walk set out, it is always in front: a
/// pixel of a floor seen along its length spans more depth than the walk's
/// first steps climb, so the floor there would hide the walk from itself.
fn behind(
  start: vec3f,
  ray: vec3f,
  t: f32,
  origin: vec2f,
  stepMetres: f32,
) -> vec4f {
  let q = start + ray * t;
  let at = onScreen(q);
  if (at.z == 0.0 || any(at.xy < vec2f(0.0)) || any(at.xy > vec2f(1.0))) {
    return vec4f(at.xy, OFF, 0.0);
  }
  if (length((at.xy - origin) * view.size.xy) < LEAVING) {
    return vec4f(at.xy, -1.0, 0.0);
  }
  let far = length(q - view.eye.xyz) * view.eye.w;
  let texel = onFrame(vec2i(at.xy * view.size.xy));
  // A walker closer to the eye than this step can hide a room on screen
  // while the reflected ray passes behind them.
  if (view.size.z > 0.0) {
    let walker = -textureLoad(mirror, texel, 0).a;
    if (walker > 0.0 && far - walker <= stepMetres + 0.02) {
      return vec4f(at.xy, far - walker, -1.0);
    }
  }
  let shown = metresAt(texel);
  return vec4f(at.xy, far - shown - (BLUNT * shown + 0.01), 1.0);
}

/// The walk from \`start\`, seen at \`origin\`, along \`ray\`: where on the
/// screen it struck, how many units it ran (negative for a walker), and
/// how far to trust it, 0 where it struck nothing.
fn walk(start: vec3f, ray: vec3f, origin: vec2f) -> vec4f {
  let reach = REACH / view.eye.w;
  var before = 0.0;
  for (var i = 1; i <= STEPS; i++) {
    // Steps lengthen with the walk: short beside the surface it leaves, as
    // long as a far wall's detail on the screen at its end.
    let share = f32(i) / f32(STEPS);
    let t = reach * share * share;
    let stepMetres = (t - before) * view.eye.w;
    let out = behind(start, ray, t, origin, stepMetres);
    if (out.z == OFF) {
      return vec4f(0.0);
    }
    if (out.z > 0.0) {
      var near = before;
      var far = t;
      var hit = out;
      for (var k = 0; k < CLOSING; k++) {
        let mid = 0.5 * (near + far);
        let probe = behind(start, ray, mid, origin, stepMetres);
        if (probe.z > 0.0) {
          far = mid;
          hit = probe;
        } else {
          near = mid;
        }
      }
      // Closed in on a face it met, the walk ends just behind it; still far
      // behind what is shown, it passed behind something standing in front.
      if (hit.z > (far - near) * view.eye.w * SLANT + THICK) {
        return vec4f(0.0);
      }
      let at = hit.xy;
      let edge = min(min(at.x, 1.0 - at.x), min(at.y, 1.0 - at.y));
      let trust =
        smoothstep(0.0, 0.08, edge) * (1.0 - smoothstep(0.6, 1.0, far / reach));
      return vec4f(at, hit.w * far, trust);
    }
    before = t;
  }
  return vec4f(0.0);
}

/// The way from the eye through \`uv\` on the screen, unit length.
fn sightAt(uv: vec2f) -> vec3f {
  return sightThrough(view.inverse, view.eye.xyz, uv);
}

/// What the scene shows at \`texel\`, as a point of the frame.
fn shownAt(texel: vec2i) -> vec3f {
  let at = onFrame(texel);
  let uv = (vec2f(at) + 0.5) / view.size.xy;
  return view.eye.xyz + sightAt(uv) * (metresAt(at) / view.eye.w);
}

/// Metres the face shown at \`texel\` runs across one pixel along \`axis\`,
/// taken toward the neighbour on the same face, the nearer of the two.
fn stride(texel: vec2i, axis: vec2i) -> f32 {
  let p = shownAt(texel);
  let ahead = length(shownAt(texel + axis) - p);
  let back = length(shownAt(texel - axis) - p);
  return max(min(ahead, back) * view.eye.w, 1e-4);
}

/// The scene at \`uv\` blurred \`soft\` metres across the face it shows there,
/// as a rough mirror shows it: a face seen aslant blurs along its slant in
/// fewer pixels than across, so the blur is a level as sharp as its short
/// side, drawn out by taps along its long one.
fn blurred(uv: vec2f, soft: f32) -> vec3f {
  let texel = vec2i(uv * view.size.xy);
  let spread =
    soft / vec2f(stride(texel, vec2i(1, 0)), stride(texel, vec2i(0, 1)));
  let short = min(spread.x, spread.y);
  let long = min(max(spread.x, spread.y), LONGEST * view.size.y);
  // No sharper than the gap between taps, so they run together.
  let level =
    clamp(
      log2(max(max(short, long / f32(TAPS)), 1.0)) - SHARPEN,
      0.0,
      view.size.w,
    );
  let way =
    select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), spread.x > spread.y)
      * long
      / view.size.xy;
  var sum = vec3f(0.0);
  for (var j = 0; j < TAPS; j++) {
    let off = (f32(j) / f32(TAPS - 1) - 0.5) * way;
    sum += textureSampleLevel(scene, blurSampler, uv + off, level).rgb;
  }
  return sum / f32(TAPS);
}

/// Only the room has blur levels. A tap outside the walker sees that room.
fn walkerLight(uv: vec2f, soft: f32, room: vec3f) -> vec3f {
  let pixel = uv * view.size.xy;
  let centre = textureLoad(mirror, onFrame(vec2i(pixel)), 0);
  let radius = 0.25 * soft * view.size.y * view.size.z / -centre.a;
  if (radius < 0.5) {
    return centre.rgb;
  }
  var sum = centre.rgb;
  const neighbours = 4;
  let axes =
    array<vec2f, neighbours>(
      vec2f(1, 0),
      vec2f(-1, 0),
      vec2f(0, 1),
      vec2f(0, -1),
    );
  for (var i = 0; i < neighbours; i++) {
    let at = vec2i(pixel + axes[i] * radius);
    let sample = textureLoad(mirror, onFrame(at), 0);
    sum += select(room, sample.rgb, sample.a < 0.0);
  }
  return sum / f32(neighbours + 1);
}

@fragment
fn reflectionMain(@builtin(position) pixel: vec4f) -> @location(0) vec4f {
  let texel = vec2i(pixel.xy);
  let lit = textureLoad(scene, texel, 0);
  let left = textureLoad(mirror, texel, 0);
  if (left.a < 0.0) {
    return vec4f(left.rgb, -left.a);
  }
  if (left.a == 0.0) {
    return lit;
  }
  let facing = textureLoad(plane, texel, 0);
  let uv = pixel.xy / view.size.xy;
  let sight = sightAt(uv);
  let start = view.eye.xyz + sight * (metresAt(texel) / view.eye.w);
  let struck = walk(start, reflect(sight, normalize(facing.xyz)), uv);
  var shown = left.rgb;
  if (struck.w > 0.0) {
    let soft = facing.w * abs(struck.z) * view.eye.w;
    var reflected = blurred(struck.xy, soft);
    if (struck.z < 0.0) {
      reflected = walkerLight(struck.xy, soft, reflected);
    }
    shown = mix(left.rgb, reflected, struck.w);
  }
  return vec4f(lit.rgb + left.a * shown, lit.a);
}
`,h$,hB.f),hK=(0,ey.a)([hj,i2.f]),hY=["rgba16float","rgba16float"];function hX(e){let t,r=(0,hq.f)(e,hD.s),a=(t=e.createShaderModule({code:hK}),e.createRenderPipeline({layout:"auto",vertex:{module:t,entryPoint:"coverVertex"},fragment:{module:t,entryPoint:"reflectionMain",targets:[{format:hD.s}]}})),l=e.createSampler({magFilter:"linear",minFilter:"linear",mipmapFilter:"linear"}),s=e.createBuffer({size:160,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),o=null,n=(t,r,a,l=1)=>e.createTexture({size:[t,r],format:a,mipLevelCount:l,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING});return{attachments:(t,i,f)=>{let{chain:u,mirror:c,plane:h}=((t,i)=>{if(o?.width===t&&o.height===i)return o;for(let e of o?.textures??[])e.destroy();let f=Math.min(6,Math.floor(Math.log2(Math.max(t,i)))+1),u=n(t,i,hD.s,f),[c,h]=hY,d=n(t,i,c),m=n(t,i,h),p=n(t,i,hD.s),v=d.createView(),g=m.createView();return o={width:t,height:i,textures:[u,d,m,p],chain:r(u),mirror:v,plane:g,lit:p.createView(),reflecting:e.createBindGroup({layout:a.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:s}},{binding:1,resource:u.createView()},{binding:2,resource:v},{binding:3,resource:g},{binding:4,resource:l}]})}})(t,i),[d]=u.levels;if(void 0===d)throw Error("The scene has no levels");let m={r:0,g:0,b:0,a:0};return[{view:d,clearValue:f},{view:c,clearValue:m},{view:h,clearValue:m}].map(e=>({...e,loadOp:"clear",storeOp:"store"}))},run:(t,{viewProjection:r,eye:l},n,i,f=hU.y)=>{if(null===o)throw Error("No scene was drawn to reflect");let{width:u,height:c,chain:h,reflecting:d,lit:m}=o,p=Math.hypot(r[1]??0,r[5]??0,r[9]??0),v=new Float32Array(40);return v.set(r,0),v.set((0,sr.T)(r),16),v.set([...l,eH.G],32),v.set([u,c,n?p:0,h.levels.length-1],36),e.queue.writeBuffer(s,0,v),h.fill(t,f),(0,hF.f)(t,a,[d],m,{stamp:i,scissored:{repeat:f,width:u,height:c}}),m},dispose:()=>{for(let e of o?.textures??[])e.destroy();s.destroy()}}}let hV=[hD.s,...hY].map(e=>({format:e})),hZ=(e,t)=>`${String(e)}/${String(t)}`,hQ=(0,ey.K)("cube/pages/cube/ui/portal-pass",`
struct Doorway {
  viewProjection: mat4x4f,
}

@group(0) @binding(0) var<uniform> doorway: Doorway;
@group(0) @binding(1) var beyond: texture_2d<f32>;

@vertex
fn doorwayVertex(@location(0) corner: vec3f) -> @builtin(position) vec4f {
  return doorway.viewProjection * vec4f(corner, 1.0);
}

struct Laid {
  @location(0) light: vec4f,
  @location(1) mirror: vec4f,
  @location(2) plane: vec4f,
}

@fragment
fn doorwayMain(@builtin(position) at: vec4f) -> Laid {
  return Laid(textureLoad(beyond, vec2i(at.xy), 0), vec4f(0.0), vec4f(0.0));
}
`);function hJ(e,{reflection:t,depth:r,clear:[a,l,s],size:o,stamp:n},i){return(0,h_.x)(e,{colorAttachments:t.attachments(o.width,o.height,{r:a,g:l,b:s,a:1e4}),depthStencilAttachment:{view:r.of(o),depthClearValue:0,depthLoadOp:"clear",depthStoreOp:"discard"},...void 0===n?{}:{timestampWrites:n}},i,o)}let h0=(0,ey.K)("cube/pages/cube/ui/underlay",`
struct Underlay {
  viewProjection: mat4x4f,
  /// From clip space back to the frame the mesh is in.
  inverse: mat4x4f,
  /// The eye, and how many metres one unit of the frame is.
  eye: vec4f,
  /// The frame in pixels.
  size: vec4f,
}

@group(0) @binding(0) var<uniform> underlay: Underlay;
@group(0) @binding(1) var outside: texture_2d<f32>;

struct Laid {
  @location(0) light: vec4f,
  @location(1) mirror: vec4f,
  @location(2) plane: vec4f,
  @builtin(frag_depth) depth: f32,
}

@fragment
fn underlayMain(@builtin(position) at: vec4f) -> Laid {
  let seen = textureLoad(outside, vec2i(at.xy), 0);
  let uv = at.xy / underlay.size.xy;
  let sight = sightThrough(underlay.inverse, underlay.eye.xyz, uv);
  let shown = underlay.eye.xyz + sight * (seen.a / underlay.eye.w);
  let clip = underlay.viewProjection * vec4f(shown, 1.0);
  // Where sight ends is the far plane: 0, the clip depth being reversed.
  let near = seen.a < SIGHT && clip.w > 0.0;
  let depth = select(0.0, clamp(clip.z / clip.w, 0.0, 1.0), near);
  return Laid(seen, vec4f(0.0), vec4f(0.0), depth);
}
`,h$,hB.f);async function h2(e,t){let r=await e.lost;"destroyed"!==r.reason&&t(Error(`WebGPU device lost: ${r.message}`))}async function h1(e,t,r){var a,l;let s,o,n,i,f,u,c,h,d,m,p,v,b,w,x,y,k,M,S,R,O,L,A,E,z,T,N,I,F;if(!("gpu"in navigator))return null;let D=await navigator.gpu.requestAdapter();if(null===D)return null;let _=D.features.has("timestamp-query"),G=await D.requestDevice({requiredFeatures:_?["timestamp-query"]:[]});h2(G,r).catch(e=>{r((0,rh.a)(e))});let C=_?(0,lj.F)(G,lK,r):null,W=e.getContext("webgpu");if(null===W)return null;let P=navigator.gpu.getPreferredCanvasFormat();W.configure({device:G,format:P,alphaMode:"opaque"});let{layouts:H,prepare:q,outsideLens:U,of:B}=(s={uniform:G.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{}}]}),board:G.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}}]}),lens:G.createBindGroupLayout({entries:[{binding:2,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:4,visibility:GPUShaderStage.FRAGMENT,sampler:{}}]})},o=G.createPipelineLayout({bindGroupLayouts:[s.uniform,s.lens]}),n=G.createPipelineLayout({bindGroupLayouts:[s.uniform]}),i=G.createPipelineLayout({bindGroupLayouts:[s.uniform,s.board]}),f=async e=>G.createRenderPipelineAsync({layout:o,vertex:{module:e,entryPoint:"coverVertex"},fragment:{module:e,entryPoint:"lensFragment",targets:[{format:P}]}}),u=async()=>f(await s3(G,"The outside lens's shader",oW(iQ(1),i9,i0,i2.f))),c=null,h=new Map,d=new Map,m=async(e,r)=>{let a=await s3(G,r===e?`Floor ${String(e)}'s shader`:`Floor ${String(e)}'s shader in floor ${String(r)}'s air`,t(e,r)),l=async(e,t,r=hV)=>G.createRenderPipelineAsync({layout:e,vertex:{module:a,entryPoint:"vertexMain",buffers:[i6]},fragment:{module:a,entryPoint:t,targets:r},primitive:{topology:"triangle-list",cullMode:"back"},depthStencil:{format:hD.V,depthWriteEnabled:!0,depthCompare:"greater"}}),[s,o,u,c]=await Promise.all([l(n,"fragmentMain"),l(n,"walkerFragment",hV.map((e,t)=>1===t?e:{...e,writeMask:0})),l(i,"boardFragment"),f(a)]),h={faces:s,walkers:o,boards:u,lens:c};return d.set(hZ(e,r),h),h},{layouts:s,outsideLens:async()=>c??=u(),prepare:async(e,t)=>{await Promise.all(e.map(async e=>{let r=hZ(e,t??e),a=h.get(r)??m(e,t??e);return h.set(r,a),a}))},of:(e,t=e)=>{let r=d.get(hZ(e,t));if(void 0===r)throw Error(`Floor ${String(e)} is drawn in floor ${String(t)}'s air before it was prepared`);return r}}),$=(p=null,v=null,b=async()=>{let[e,t]=await Promise.all([of(G,{targets:hV,depthFormat:hD.V}),U()]);p={layers:e,lens:t}},{prepare:async()=>v??=b(),made:()=>{if(null===p)throw Error("The outside is drawn before it was prepared");return p},dispose:()=>{p?.layers.dispose()}}),j=hW(G,H.uniform),K=hW(G,H.uniform),Y=G.createSampler({magFilter:"linear",minFilter:"linear"}),X=(e,t)=>hP(G,e,e=>B(e)[t]),V=null,Z=null,Q=null,J=[],ee=(0,hI.f)(G),et=hX(G),er=hX(G),ea=(0,hD.q)(G),el=(0,hD.q)(G),es=(w=G.createShaderModule({code:(0,ey.a)([h0,i2.f])}),x=G.createRenderPipeline({layout:"auto",vertex:{module:w,entryPoint:"coverVertex"},fragment:{module:w,entryPoint:"underlayMain",targets:hV},depthStencil:{format:hD.V,depthWriteEnabled:!0,depthCompare:"always"}}),y=G.createBuffer({size:160,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),k=new Map,{draw:(e,t,{viewProjection:r,eye:a},{width:l,height:s})=>{let o=new Float32Array(40);o.set(r,0),o.set((0,sr.T)(r),16),o.set([...a,eH.G],32),o.set([l,s],36),G.queue.writeBuffer(y,0,o),e.setPipeline(x),e.setBindGroup(0,(e=>{let t=k.get(e);if(void 0!==t)return t;k.size>=2&&k.clear();let r=G.createBindGroup({layout:x.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:y}},{binding:1,resource:e}]});return k.set(e,r),r})(t)),e.draw(3)},dispose:()=>{y.destroy(),k.clear()}}),eo=(a=H.uniform,M=hX(G),S=(0,hD.q)(G),R=hW(G,a),O=G.createShaderModule({code:(0,ey.a)([hQ])}),L=G.createRenderPipeline({layout:"auto",vertex:{module:O,entryPoint:"doorwayVertex",buffers:[{arrayStride:12,attributes:[{shaderLocation:0,offset:0,format:"float32x3"}]}]},fragment:{module:O,entryPoint:"doorwayMain",targets:hV},primitive:{topology:"triangle-list",cullMode:"none"},depthStencil:{format:hD.V,depthWriteEnabled:!0,depthCompare:"greater"}}),A=G.createBuffer({size:64,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),E=G.createBuffer({size:72,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}),z=null,T=null,N=null,I=1,{upload:(e,t)=>{I=t;let r=null===e?null:hP(G,e,e=>B(e,t).faces);z?.buffer.destroy(),z=r},shoot:(e,t,{uniforms:r,group:a,...l})=>{if(null===z)return null;G.queue.writeBuffer(R.buffer,0,r);let s=hP(G,t.door,e=>B(e).faces);T?.buffer.destroy(),T=s;let o=hJ(e,{...l,reflection:M,depth:S},h_.y);return o.setBindGroup(0,R.group),hH(o,z),N?.buffer.destroy(),N=null===t.moving?null:hP(G,t.moving,e=>B(e,I).walkers),null!==T&&(o.setBindGroup(0,a),hH(o,T)),null!==N&&(o.setBindGroup(0,R.group),hH(o,N)),o.end(),M.run(e,t.seen,null!==N)},lay:(e,t,r,a)=>{G.queue.writeBuffer(A,0,Float32Array.from(r)),G.queue.writeBuffer(E,0,a),e.setPipeline(L),e.setBindGroup(0,G.createBindGroup({layout:L.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:A}},{binding:1,resource:t}]})),e.setVertexBuffer(0,E),e.draw(6)},dispose:()=>{z?.buffer.destroy(),T?.buffer.destroy(),N?.buffer.destroy(),M.dispose(),S.dispose(),R.buffer.destroy(),A.destroy(),E.destroy()}}),en=(0,hG.f)(G,{unitMetres:eH.G,skyMetres:sn.b,consoleName:rX,drowsiness:1}),ei=rV({build:()=>"04d4a78e"}),ef=(l=H.board,F=new Map,{groupOf:({id:e,image:t})=>{let r=F.get(e);if(void 0!==r)return r.group;let a=t(),s=G.createTexture({size:[a.width,a.height],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT});G.queue.copyExternalImageToTexture({source:a},{texture:s},[a.width,a.height]);let o=G.createBindGroup({layout:l,entries:[{binding:0,resource:s.createView()},{binding:1,resource:Y}]});return F.set(e,{texture:s,group:o}),o},keepOnly:e=>{for(let[t,{texture:r}]of F)e.has(t)||(r.destroy(),F.delete(t))},dispose:()=>{for(let{texture:e}of F.values())e.destroy();F.clear()}}),eu=(e,t)=>{for(let r of(e.setBindGroup(0,t),null!==V&&hH(e,V),null!==Z&&hH(e,Z),J))e.setBindGroup(1,r.group),hH(e,r);null!==Q&&hH(e,Q)};return{adapter:`${D.info.vendor} ${D.info.architecture}`.trim(),prepare:q,upload:e=>{let t=X(e,"faces");V?.buffer.destroy(),V=t},uploadMoving:(e,t)=>{let r=X(e,"faces");Z?.buffer.destroy(),Z=r,Q?.buffer.destroy(),Q=X(t,"walkers")},uploadBeyond:eo.upload,uploadBoards:e=>{let t=e.flatMap(e=>{let t=X(e.scenery,"boards");return null===t?[]:[{...t,group:ef.groupOf(e)}]});for(let{buffer:e}of J)e.destroy();J=t,ef.keepOnly(new Set(e.map(({id:e})=>e)))},prepareOutside:$.prepare,draw:({viewProjection:t,eye:r,clear:a,lens:l,outdoors:s,detail:o,waking:n,through:i,seconds:f,hour:u})=>{let c=(0,g.O)(e,"width","height"),h=null===s?null:n?"all":"outside",d=en.lowPass(c,h),m=d??c,p=e=>d?.shift(e)??e,v="number"==typeof l,b={seconds:f,hour:u,outside:v?null:l};G.queue.writeBuffer(j.buffer,0,hC({...b,...c,viewProjection:t,eye:r,vignette:en.vignette()}));let w={viewProjection:p(t),eye:r};null!==d&&G.queue.writeBuffer(K.buffer,0,hC({...b,...d,...w,vignette:0}));let x=(null===d?j:K).group,y=en.repeats(),k=C?.stamping()===!0?C:null,M=G.createCommandEncoder(),S=null===s?null:$.made().layers;if(null!==s){let e=p(s.viewProjection);S?.prepare(M,{...s,viewProjection:e,inverse:(0,sr.T)(e),sun:sg.K,seconds:f,hour:u,...m},null===d?o:o/d.share)}let R=null===i||null!==d?null:eo.shoot(M,i,{uniforms:hC({...b,...c,...i.seen,vignette:0}),clear:a,size:c,...(0,g.O)(j,"group")}),O=d?.drawing==="outside",L={reflection:et,depth:ea,clear:a,size:m};(0,h_.V)(y,e=>{let t=k?.stamp("scene",!0),r=hJ(M,{...L,stamp:t},e);S?.behind(r),O||eu(r,x),null!==i&&null!==R&&eo.lay(r,R,w.viewProjection,i.opening),S?.over(r),r.end()});let A=(0,h_.V)(y,e=>et.run(M,w,null!==Q,k?.stamp("mirrors"),e)),E={viewProjection:t,eye:r},z=null===d?A:en.resolve(M,A,E,k?.stamp("resolve")),T={reflection:er,depth:el,size:c},N=O?(0,h_.V)(y,e=>{let t=hJ(M,{...T,clear:a},e);return es.draw(t,z,E,c),eu(t,j.group),t.end(),er.run(M,E,null!==Q,void 0,e)}):z,I=(0,h_.V)(y,e=>ee.run(M,N,c.width,c.height,e)),F=G.createBindGroup({layout:H.lens,entries:[{binding:2,resource:N},{binding:3,resource:I},{binding:4,resource:Y}]}),D=W.getCurrentTexture().createView();(0,h_.V)(y,e=>{(0,hF.f)(M,v?B(l).lens:$.made().lens,[j.group,F],D,{stamp:k?.stamp("lens",!0),scissored:{repeat:e,...c}})}),k?.copy(M,null===d?["resolve"]:[]),G.queue.submit([M.finish()]),k?.read()},drawn:async()=>G.queue.onSubmittedWorkDone(),...(0,lj.m)(C),dispose:()=>{for(let{buffer:e}of(C?.dispose(),$.dispose(),V?.buffer.destroy(),Z?.buffer.destroy(),ea.dispose(),Q?.buffer.destroy(),el.dispose(),et.dispose(),er.dispose(),es.dispose(),eo.dispose(),en.dispose(),ei.dispose(),ee.dispose(),j.buffer.destroy(),K.buffer.destroy(),J))e.destroy();ef.dispose(),G.destroy()}}}let h3=()=>null;function h5(e){let t=e>>>0;return t^=t>>>16,t=Math.imul(t,0x7feb352d)>>>0,t^=t>>>15,t=Math.imul(t,0x846ca68b)>>>0,(t^=t>>>16)>>>0}let h4=2*Math.PI;function h6(e){let t=0;return()=>2*((h5((e^h5((t+=1)+0x9e3779b9))>>>0)>>>8)/0x1000000)-1}let h8=e=>(e()+1)/2;function h7(e,t){let r=0,a=0,l=-1,s=0;return(o,n,i)=>{n!==l&&(l=n,s=Math.tan(Math.PI*Math.min(n,.45*t)/t));let f=1/i,u=1/(1+s*(s+f)),c=s*u,h=o-a,d=u*r+c*h,m=a+c*r+s*c*h;return(r=2*d-r,a=2*m-a,"low"===e)?m:"band"===e?f*d:o-f*d-m}}let h9=(e,t)=>e<0?0:Math.exp(-6.9*e/t),de=e=>e<=0||e>=1?0:Math.sin(Math.PI*e)**2,dt=(e,t)=>Math.max(1,Math.round(e*t));function dr(e,t,r){let a=dt(e,t),l=Math.max(1,Math.min(a,Math.round(.004*t))),s=new Float32Array(a);for(let e=0;e<a;e+=1)s[e]=Math.tanh(r(e/t,e))*Math.min(1,(a-1-e)/l);return s}let da=({hz:e,dies:t,force:r},a,l=1)=>a<0?0:r*Math.sin(h4*e*l*a)*h9(a,t),dl={carpet:{seconds:.16,thump:{hz:70,dies:.05,force:.5},scuff:{hz:900,dies:.07,force:.4,resonance:.7,sweep:0},click:0,modes:[]},tile:{seconds:.14,thump:{hz:110,dies:.03,force:.35},scuff:{hz:3200,dies:.03,force:.5,resonance:1.2,sweep:0},click:.5,modes:[{hz:1900,dies:.03,force:.15}]},concrete:{seconds:.16,thump:{hz:90,dies:.04,force:.55},scuff:{hz:1800,dies:.05,force:.5,resonance:.8,sweep:0},click:.25,modes:[]},wood:{seconds:.24,thump:{hz:140,dies:.06,force:.55},scuff:{hz:1200,dies:.04,force:.3,resonance:1,sweep:0},click:.2,modes:[{hz:310,dies:.09,force:.35},{hz:540,dies:.06,force:.2}]},metal:{seconds:.7,thump:{hz:120,dies:.04,force:.3},scuff:{hz:2500,dies:.03,force:.25,resonance:1,sweep:0},click:.4,modes:[{hz:523,dies:.5,force:.3},{hz:1187,dies:.35,force:.22},{hz:1931,dies:.25,force:.15},{hz:2764,dies:.18,force:.1}]},wet:{seconds:.26,thump:{hz:80,dies:.04,force:.35},scuff:{hz:1100,dies:.14,force:.7,resonance:2.5,sweep:1.4},click:0,modes:[]},soft:{seconds:.22,thump:{hz:55,dies:.09,force:.6},scuff:{hz:400,dies:.1,force:.25,resonance:.7,sweep:0},click:0,modes:[]},hollow:{seconds:.5,thump:{hz:75,dies:.16,force:.7},scuff:{hz:1e3,dies:.04,force:.25,resonance:.8,sweep:0},click:.1,modes:[{hz:150,dies:.22,force:.4},{hz:226,dies:.16,force:.2}]},sand:{seconds:.3,thump:{hz:46,dies:.07,force:.4},scuff:{hz:2600,dies:.16,force:.55,resonance:.5,sweep:-.9},click:0,modes:[]},"wet-sand":{seconds:.28,thump:{hz:62,dies:.06,force:.55},scuff:{hz:1500,dies:.12,force:.5,resonance:1.4,sweep:.8},click:0,modes:[]},shallows:{seconds:.45,thump:{hz:70,dies:.05,force:.3},scuff:{hz:1900,dies:.3,force:.8,resonance:.6,sweep:-.7},click:0,modes:[]}},ds=e=>dl[e].seconds;function dn(e,t,r,a){let{seconds:l,thump:s,scuff:o,click:n,modes:i}=dl[e],f=h6(r),u=1+.08*f(),c=i.map(()=>u*(1+.02*f())),h=.3+.7*(0,L.Y)(t),d=h7("band",a);return dr(l,a,e=>{let t=d(f(),o.hz*u*2**(o.sweep*e/o.dies),o.resonance)*Math.min(1,e/5e-4)*h9(e,o.dies)*o.force,r=i.reduce((t,r,a)=>t+da(r,e,c[a]),0),a=f()*Math.min(1,e/5e-4)*h9(e,.004)*n*h;return h*(da(s,e,u)+2*t+r+a)})}let di=[620,1080],df={hz:48,dies:.18,force:.9},du=[{hz:2350,dies:.03,force:.5},{hz:3900,dies:.022,force:.35},{hz:6100,dies:.015,force:.2}],dc=[{hz:190,dies:.06,force:.7},{hz:420,dies:.035,force:.35}],dh={aluminium:{seconds:.55,modes:[{hz:286,dies:.16,force:.3},{hz:742,dies:.4,force:.34},{hz:1388,dies:.34,force:.26},{hz:2217,dies:.26,force:.18},{hz:3470,dies:.16,force:.1}],rattle:{hz:3100,dies:.09,force:.5,resonance:1.2}},wood:{seconds:.32,modes:[{hz:212,dies:.07,force:.5},{hz:498,dies:.05,force:.34},{hz:1130,dies:.03,force:.16}],rattle:{hz:1300,dies:.07,force:.35,resonance:2.5}}},dd={hand:{push:.55,weight:{hz:150,dies:.03,force:.15},pitch:1.12},foot:{push:1,weight:{hz:78,dies:.07,force:.6},pitch:1}};function dm(e,t,r){let a=r.u-e.u,l=r.v-e.v,s=Math.hypot(a,l);return 0===s?{rightward:0,roomsAway:s}:{rightward:(l*Math.cos(t)-a*Math.sin(t))/s,roomsAway:s}}let dp=new Set(["step","jump","landing","breath","grunt","swallow"]),dv={step:.55,jump:.4,landing:.8,pill:.45,swallow:.5,rung:.6,splash:.7,breath:.35,grunt:.5,shrink:.6};function dg(e,t,r){let a=dt(e,t),l=new Float32Array(a),s=0;return{rate:t,seconds:e,samples:l,render:e=>{let t=Math.min(a,s+e);for(;s<t;s+=1)l[s]=r(s,a);return s===a}}}function db(e,t,r,a){let l=dt(e,r),s=dt(t,r),o=new Float32Array(l+s),n=new Float32Array(l),i=0;return{rate:r,seconds:e,samples:n,render:e=>{if(i===o.length)return!0;let t=Math.min(o.length,i+e);for(;i<t;i+=1)o[i]=a(i,l);return!(i<o.length)&&((()=>{let e=0;for(let t=0;t<l;t+=1){let r=o[t]??0,a=t/s,i=a<1?Math.sqrt(a)*r+Math.sqrt(1-a)*(o[l+t]??0):r;n[t]=i,e+=i*i}let t=.2/Math.sqrt(e/l||1);for(let e=0;e<l;e+=1)n[e]=Math.tanh((n[e]??0)*t)})(),!0)}}}let dw=Array.from({length:6},(e,t)=>Math.sin(Math.PI*t/6)),dx=Array.from({length:6},(e,t)=>Math.cos(Math.PI*t/6)),dy=Array.from({length:6},(e,t)=>2**(-.4*t));function dk({tuned:e,throb:t,weight:r},a,l,s){let o=s?a:1-a,n=(s?1:-1)*h4*l*22*e*2**o/Math.LN2,i=Math.PI*t*a*l,f=2*Math.cos(i)*2**(-.4*o),u=Math.sin(Math.PI*o/6),c=Math.cos(Math.PI*o/6),h=0;for(let e=0;e<6;e+=1){let t=(dw[e]??0)*c+(dx[e]??0)*u;h+=t*t*(dy[e]??0)*Math.sin(n*2**e+i)}return r*f*h}let dM=[36,36.5],dS=([e,t],r,a)=>[e+a*Math.cos(r),t+a*Math.sin(r)],dR=(e,t)=>(e(t+.1)-e(t-.1))/.2;function dO(e,t){let r=Array.from({length:12},(r,a)=>e(t+.1-.2*a));return Array.from({length:11},(e,t)=>((r[t]??0)-(r[t+1]??0))/.2)}let dL={breaking:1.6,running:.5,draining:1.8};function dA({swing:e},t,r){let a=t/e.atShore,l=r/e.overBar;return{breaking:(0,L.Y)(l)**2,running:(0,L.Y)(a),draining:(0,L.Y)(-a)}}let dE=B.F.uniform(0,1),dz=B.F.struct({gusts:B.F.struct({a:dE,b:dE,c:dE,d:dE,e:dE}),wash:B.F.struct({left:dE,right:dE})}),dT=(0,U.D)("0"),dN=(0,B.P)(dz,e=>dT(`cube/sound/weather/${e}`)),dI=dN.wash,dF=[{turns:23,starts:dN.gusts.a,weight:1},{turns:41,starts:dN.gusts.b,weight:.9},{turns:73,starts:dN.gusts.c,weight:.7},{turns:127,starts:dN.gusts.d,weight:.5},{turns:211,starts:dN.gusts.e,weight:.3}],dD=dF.reduce((e,{weight:t})=>e+t,0),d_=["roar","hiss","fizz","wash","wind","buffet","hum","under"],dG={breaking:11,running:7,draining:4},dC=k.F/2;function dW(e,t,r){e.leftEar+=t*(1-r)/2,e.rightEar+=t*(1+r)/2}let dP=({leftEar:e,rightEar:t},r)=>({leftEar:Math.min(1,r*Math.sqrt(e)),rightEar:Math.min(1,r*Math.sqrt(t))}),dH=e=>({leftEar:e,rightEar:e});function dq(e,t,r){let{at:a,gaze:l}=t,s=function({coast:e},{at:t,gaze:r},a){let l={breaking:{leftEar:0,rightEar:0},running:{leftEar:.02,rightEar:.02},draining:{leftEar:0,rightEar:0}},s={u:t[0],v:t[1]};for(let t of e.shore){let o=function(e,t,r){let a=dO(t.water.shore,r),l=dO(t.water.breaks,r),s=dA(e,a[0]??0,l[0]??0);for(let t=1;t<=10;t+=1){let r=.2*t,o=dA(e,a[t]??0,l[t]??0);for(let e of["breaking","running","draining"])s[e]=Math.max(s[e],o[e]*Math.exp(-3*r/dL[e]))}return s}(e,t,a);for(let e of["breaking","running","draining"]){let[a,n]="breaking"===e?t.breaks:t.shore,{rightward:i,roomsAway:f}=dm(s,r,{u:a,v:n});dW(l[e],o[e]/(1+(f/dG[e])**2),i*(0,L.Y)(f/3))}}return l}(e,t,r),o={u:a[0],v:a[1]},n=Math.abs(a[0]-e.cube[0]),i=Math.abs(a[1]-e.cube[1]),f=Math.hypot(Math.max(0,n-dC),Math.max(0,i-dC)),u=(0,L.Y)((dC-Math.max(n,i))/1.2),c=dm(o,l,{u:e.cube[0],v:e.cube[1]}),h={leftEar:0,rightEar:0};dW(h,1/(1+(f/3.5)**2),.85*c.rightward*(0,L.Y)(c.roomsAway/(2*dC)));let d=function(e){let t=e/3600,r=0;for(let{turns:e,starts:a,weight:l}of dF)r+=l*Math.sin(h4*(e*t+a));return(0,L.Y)((r/dD+.12)/.62)**2}(r),m=dm(o,l,{u:a[0]+-.8,v:a[1]+.6}).rightward,p=(.5+.5*d)**1.5*(1-.5*u),v=(.2+.8*d)*(1-.7*u),g=e=>1+.15*Math.sin(h4*(17*r/3600+e));return{layers:{roar:dP(s.breaking,.84),hiss:dP(s.running,.95),fizz:dP(s.draining,.8),wash:{leftEar:.08*g(dI.left),rightEar:.08*g(dI.right)},wind:{leftEar:.16*p*(1-.25*m),rightEar:.16*p*(1+.25*m)},buffet:{leftEar:.3*v*(.3+.7*Math.max(0,-m)),rightEar:.3*v*(.3+.7*Math.max(0,m))},hum:dP(h,.62),under:dH(.35*u)},muffle:2e4,humMuffle:2e4}}let dU={roar:16e3,hiss:32e3,fizz:32e3,wash:24e3,wind:24e3,buffet:8e3,hum:8e3,under:8e3},dB={roar:function(e,t){let r=h6(e),a=h6(e+1),l=h7("low",t),s=h7("band",t),o=h7("band",t),n=h7("low",t);return db(12,1,t,()=>{let e=r();return(.4+2.4*n(Math.abs(a()),5,.7))*(1.6*l(e,620,.6)+.8*s(e,170,.8))+.9*o(e,58,1.1)})},hiss:function(e,t){let r=h6(e),a=h6(e+1),l=h7("high",t),s=h7("low",t),o=h7("low",t);return db(10,1,t,()=>(.5+1.6*o(Math.abs(a()),45,.7))*s(l(r(),1700,.7),8500,.7))},fizz:function(e,t){let r=h6(e),a=h6(e+1),l=h7("band",t),s=h7("high",t),o=Math.exp(-6.9/(.004*t)),n=new Float64Array(12),i=new Float64Array(12),f=new Float64Array(12),u=0;return db(9,1,t,()=>{let e=r();h8(a)<900/t&&(i[u]=2400*4**h8(a)/t,f[u]=.3+.7*h8(a),n[u]=0,u=(u+1)%12);let c=0;for(let e=0;e<12;e+=1){let t=f[e]??0;n[e]=(n[e]??0)+(i[e]??0),c+=t*Math.sin(h4*(n[e]??0)),f[e]=t*o}return c+.1*s(e,5200,.7)+.35*l(e,430,.9)})},wash:function(e,t){let r=h6(e),a=h4*h8(r),l=h7("low",t),s=h7("low",t),o=h7("low",t);return db(20,2,t,(e,t)=>{let n=r();return(1+.22*Math.sin(2*h4*e/t+a))*(l(n,240,.5)+.6*s(n,1100,.5)+.2*o(n,3600,.5))})},wind:function(e,t){let r=h6(e),a=[h4*h8(r),h4*h8(r)],l=h7("band",t),s=h7("low",t),o=h7("high",t);return db(15,1.5,t,(e,t)=>{let n=r(),i=h4*e/t,f=.45*Math.sin(i+a[0])+.25*Math.sin(3*i+a[1]);return 1.2*l(n,480*2**f,1.3)+.35*s(n,170,.6)+.05*o(n,3200,.7)})},buffet:function(e,t){let r=h6(e),a=h6(e+1),l=h7("low",t),s=h7("low",t);return db(8,1,t,()=>Math.max(0,5*s(Math.abs(a()),7,.9)-1.4)*l(r(),110,.9))}},d$=e=>[e,e],dj=new Set(["roar","hiss","fizz","wash","wind","buffet"]),dK=Math.SQRT1_2,dY=[(ej.min[0]+ej.max[0])/2,(ej.min[2]+ej.max[2])/2],dX={coast:(i=function({islandHeight:e,waterAt:t},r,a=16){let l=[];for(let s=0;s<a;s+=1){let o,n,i=2*Math.PI*s/a;for(let t=0;t<=200;t+=.5){let a=e(dS(r,i,t));if(void 0===o){a<=0&&t>0&&(o=t);continue}if(a<=-.6||t-o>=25){n=t;break}}if(void 0!==o){let e={shore:dS(r,i,o),breaks:dS(r,i,n??o)};l.push({...e,water:{shore:t(e.shore),breaks:t(e.breaks)}})}}return l}(c={islandHeight:e_,waterAt:tr},dY,32),{sea:c,shore:i,swing:function(e){let t={atShore:1e-6,overBar:1e-6};for(let{water:r}of e)for(let e=0;e<240;e+=.5)t.atShore=Math.max(t.atShore,Math.abs(dR(r.shore,e))),t.overBar=Math.max(t.overBar,dR(r.breaks,e));return t}(i)}),cube:dY},dV={footing:"sand",hum:0,air:0,echo:.12},dZ=[ej.max[0],ej.min[2]+(k.w.from+k.w.to)/2];var dQ=e.i(377160);let dJ=(0,U.D)("0");function d0(e,t,r){let a=e.createBuffer(t.length,t[0]?.length??1,r);for(let[e,r]of t.entries())a.getChannelData(e).set(r);return a}let d2=new WeakMap;function d1(e,t,r,a){let l=new AudioBufferSourceNode(e,{buffer:t,loop:!0}),s=new GainNode(e,{gain:r});for(let e of(l.connect(s),a))s.connect(e);return l.start(),l}function d3({context:e},t,r){let a=e.currentTime;t.level.gain.setValueAtTime(t.level.gain.value,a),t.level.gain.linearRampToValueAtTime(r,a+1)}let d5=B.F.uniform(0,1);function d4(e){let t=(0,U.D)(String(Math.abs(Math.trunc(e))));return e=>d5.decode(t(`voice/${e}`))}let d6=(e,t)=>r=>e(`${t}/${r}`),d8=(e,t)=>e[Math.floor(t*e.length)]??e[0],d7=(e,t,r)=>e+Math.floor(r*(t-e+1)),d9=["iy","ih","eh","ae","aa","ao","uh","uw","ah","ax","er","ey","ay","ow","aw","oy","w","y","r","l","m","n","ng","f","v","th","dh","s","z","sh","zh","hh","p","b","t","d","k","g","ch","jh","pau"],me=(e,t,r,a,l)=>({manner:"vowel",voiced:!0,formants:[e,t,r],millis:a,...l&&{glide:l}}),mt=[240,900,2200],mr=[240,1700,2700],ma=[240,2e3,2600],ml=[240,2200,2450],ms=(e,t)=>({manner:e,voiced:t}),mo={core:4e3,width:5e3},mn={core:4500,width:4500},mi={core:6e3,width:2600},mf={core:2700,width:1300},mu={core:1100,width:2200},mc={core:4300,width:2600},mh={core:2100,width:1e3},md={iy:me(270,2290,3010,120),ih:me(390,1990,2550,90),eh:me(530,1840,2480,100),ae:me(660,1720,2410,130),aa:me(730,1090,2440,130),ao:me(570,840,2410,130),uh:me(440,1020,2240,90),uw:me(300,870,2240,120),ah:me(640,1190,2390,100),ax:me(500,1500,2500,60),er:me(490,1350,1690,120),ey:me(480,1900,2500,170,[330,2200,2700]),ay:me(730,1200,2500,180,[400,2e3,2600]),ow:me(540,1e3,2400,170,[380,800,2300]),aw:me(730,1250,2500,180,[430,900,2300]),oy:me(550,850,2400,180,[380,2e3,2600]),w:{...ms("approximant",!0),formants:[290,610,2150],millis:65},y:{...ms("approximant",!0),formants:[260,2070,3020],millis:60},r:{...ms("approximant",!0),formants:[310,1060,1380],millis:70},l:{...ms("approximant",!0),formants:[310,1050,2880],millis:65},m:{...ms("nasal",!0),formants:[250,900,2200],millis:75},n:{...ms("nasal",!0),formants:[250,1700,2700],millis:70},ng:{...ms("nasal",!0),formants:[250,2200,2450],millis:80},f:{...ms("fricative",!1),formants:mt,millis:95,hissing:{...mo,loudness:.22}},v:{...ms("fricative",!0),formants:mt,millis:65,hissing:{...mo,loudness:.12}},th:{...ms("fricative",!1),formants:mr,millis:90,hissing:{...mn,loudness:.18}},dh:{...ms("fricative",!0),formants:mr,millis:50,hissing:{...mn,loudness:.08}},s:{...ms("fricative",!1),formants:mr,millis:110,hissing:{...mi,loudness:1}},z:{...ms("fricative",!0),formants:mr,millis:80,hissing:{...mi,loudness:.6}},sh:{...ms("fricative",!1),formants:ma,millis:115,hissing:{...mf,loudness:.9}},zh:{...ms("fricative",!0),formants:ma,millis:80,hissing:{...mf,loudness:.5}},hh:{...ms("breath",!1),formants:[500,1500,2500],millis:70},p:{...ms("stop",!1),formants:mt,millis:60,hissing:{...mu,loudness:.5}},b:{...ms("stop",!0),formants:mt,millis:55,hissing:{...mu,loudness:.35}},t:{...ms("stop",!1),formants:mr,millis:50,hissing:{...mc,loudness:.9}},d:{...ms("stop",!0),formants:mr,millis:45,hissing:{...mc,loudness:.6}},k:{...ms("stop",!1),formants:ml,millis:55,hissing:{...mh,loudness:.9}},g:{...ms("stop",!0),formants:ml,millis:50,hissing:{...mh,loudness:.6}},ch:{...ms("affricate",!1),formants:ma,millis:40,hissing:{...mf,loudness:.9}},jh:{...ms("affricate",!0),formants:ma,millis:35,hissing:{...mf,loudness:.55}},pau:{...ms("pause",!1),formants:[500,1500,2500],millis:180}},mm=e=>"vowel"===md[e].manner,mp=d9.filter(e=>mm(e)),mv=d9.filter(e=>!mm(e)&&"pau"!==e),mg=[["tion",["sh","ax","n"]],["ough",["ow"]],["igh",["ay"]],["tch",["ch"]],["th",["th"]],["sh",["sh"]],["ch",["ch"]],["ph",["f"]],["wh",["w"]],["ck",["k"]],["ng",["ng"]],["qu",["k","w"]],["ee",["iy"]],["ea",["iy"]],["oo",["uw"]],["ou",["aw"]],["ow",["ow"]],["oi",["oy"]],["oy",["oy"]],["ai",["ey"]],["ay",["ey"]],["au",["ao"]],["aw",["ao"]],["ar",["aa","r"]],["or",["ao","r"]],["er",["er"]],["ir",["er"]],["ur",["er"]],["ce",["s","eh"]],["ci",["s","ih"]],["a",["ae"]],["b",["b"]],["c",["k"]],["d",["d"]],["e",["eh"]],["f",["f"]],["g",["g"]],["h",["hh"]],["i",["ih"]],["j",["jh"]],["k",["k"]],["l",["l"]],["m",["m"]],["n",["n"]],["o",["aa"]],["p",["p"]],["q",["k"]],["r",["r"]],["s",["s"]],["t",["t"]],["u",["ah"]],["v",["v"]],["w",["w"]],["x",["k","s"]],["y",["iy"]],["z",["z"]]],mb={a:"ey",e:"iy",i:"ay",o:"ow",u:"uw"},mw=/^(?<head>[a-z]*)(?<vowel>[aeiou])(?<last>[^aeiouwy])e$/,mx=(e,t)=>mg.find(([r])=>e.startsWith(r,t));function my(e){let t=[],r=+!!e.startsWith("y");for(1===r&&t.push("y");r<e.length;){let a=mx(e,r);a&&t.push(...a[1]),r+=a?a[0].length:1}return t.filter((e,r)=>mm(e)||e!==t[r-1])}let mk={iy:"ee",ih:"i",eh:"e",ae:"a",aa:"ah",ao:"aw",uh:"u",uw:"oo",ah:"u",ax:"a",er:"ur",ey:"ay",ay:"ai",ow:"o",aw:"ow",oy:"oi",w:"w",y:"y",r:"r",l:"l",m:"m",n:"n",ng:"ng",f:"f",v:"v",th:"th",dh:"dh",s:"s",z:"z",sh:"sh",zh:"zh",hh:"h",p:"p",b:"b",t:"t",d:"d",k:"k",g:"g",ch:"ch",jh:"j",pau:""},mM=e=>e.map(({phone:e})=>mk[e]).join(""),mS={a:"ax",again:"ax g eh1 n",ah:"aa1",all:"ao1 l",am:"ae m",and:"ae n d",anyone:"eh1 n iy w ah n",are:"aa r",attention:"ax t eh1 n sh ax n",back:"b ae1 k",before:"b ih f ao1 r",below:"b ih l ow1",body:"b aa1 d iy",building:"b ih1 l d ih ng",built:"b ih1 l t",carpet:"k aa1 r p ax t",chairs:"ch eh1 r z",cleaning:"k l iy1 n ih ng",closed:"k l ow1 z d",closing:"k l ow1 z ih ng",come:"k ah1 m",course:"k ao1 r s",deep:"d iy1 p",desk:"d eh1 s k",do:"d uw1",does:"d ah z",door:"d ao1 r",doors:"d ao1 r z",down:"d aw1 n",eight:"ey1 t",everyone:"eh1 v r iy w ah n",feed:"f iy1 d",fine:"f ay1 n",five:"f ay1 v",floor:"f l ao1 r",for:"f ao r",four:"f ao1 r",front:"f r ah1 n t",go:"g ow1",goes:"g ow1 z",going:"g ow1 ih ng",ha:"hh aa1",hatch:"hh ae1 ch",have:"hh ae1 v",hello:"hh ax l ow1",here:"hh iy1 r",how:"hh aw1",huh:"hh ah1",hup:"hh ah1 p",i:"ay1",in:"ih n",is:"ih z",it:"ih t",kept:"k eh1 p t",la:"l aa1",left:"l eh1 f t",lift:"l ih1 f t",light:"l ay1 t",loo:"l uw1",lost:"l ao1 s t",me:"m iy1",mind:"m ay1 n d",mm:"m m m",more:"m ao1 r",must:"m ah1 s t",next:"n eh1 k s t",nice:"n ay1 s",nine:"n ay1 n",no:"n ow1",not:"n aa1 t",now:"n aw1",of:"ax v",oh:"ow1",okay:"ow k ey1",on:"aa1 n",one:"w ah1 n",oof:"uw1 f",or:"ao r",order:"ao1 r d er",out:"aw1 t",ow:"aw1",owner:"ow1 n er",please:"p l iy1 z",progress:"p r aa1 g r eh s",quiet:"k w ay1 ax t",right:"r ay1 t",room:"r uw1 m",same:"s ey1 m",seriously:"s iy1 r iy ax s l iy",seven:"s eh1 v ax n",six:"s ih1 k s",size:"s ay1 z",small:"s m ao1 l",smaller:"s m ao1 l er",so:"s ow1",someone:"s ah1 m w ah n",staff:"s t ae1 f",stay:"s t ey1",still:"s t ih1 l",sure:"sh uh1 r",thank:"th ae1 ng k",thanks:"th ae1 ng k s",that:"dh ae1 t",the:"dh ax",there:"dh eh1 r",things:"th ih1 ng z",this:"dh ih1 s",three:"th r iy1",to:"t uw",two:"t uw1",visitors:"v ih1 z ih t er z",waiting:"w ey1 t ih ng",was:"w ah z",way:"w ey1",we:"w iy",what:"w ah1 t",where:"w eh1 r",who:"hh uw1",why:"w ay1",will:"w ih l",wtf:"w ah1 t dh ax f ah1 k",yeah:"y ae1",you:"y uw1",zero:"z iy1 r ow"};function mR(e){let t,r,a=mS[e.toLowerCase()];return{spelling:e,sounds:void 0===a?(r=(t=function(e){let t=mw.exec(e)?.groups;if(!t)return my(e);let{head:r="",vowel:a="",last:l=""}=t;return[...my(r),mb[a]??"ax",...my(l)]}(e.toLowerCase().replaceAll(/[^a-z]/g,""))).findIndex(e=>mm(e)),t.map((e,t)=>t===r?{phone:e,stress:!0}:{phone:e})):a.split(" ").map(e=>{let t=e.endsWith("1"),r=t?e.slice(0,-1):e;if(!d9.includes(r))throw Error(`Not a phone: ${e}`);return t?{phone:r,stress:t}:{phone:r}})}}let mO={phone:"pau"},mL={announcement:["attention please","this floor is now closed","please go down to the next floor","you are now smaller","visitors please stay the same size","this lift is out of order","thank you for waiting","will the owner of a small body please come back for it","cleaning in progress","all staff please come to the front desk","there is no floor below this one","the doors are closing","have a nice way down","please do not feed the chairs","the building thanks you"],hello:["hello?","hello? anyone?","is someone there?","hello, hello?","where is everyone?","who left the light on?"]},mA=["zero","one","two","three","four","five","six","seven","eight","nine"],mE={iy:["ih","ey"],ih:["iy","eh"],eh:["ih","ae"],ae:["eh","aa"],aa:["ae","ao"],ao:["aa","ow"],uh:["uw","ah"],uw:["uh","ow"],ah:["aa","ax"],ax:["ah","ih"],er:["ax","ah"],ey:["iy","ay"],ay:["oy","ey"],ow:["uw","aw"],aw:["ow","aa"],oy:["ay","ow"]},mz={p:"b",b:"p",t:"d",d:"t",k:"g",g:"k",s:"sh",sh:"s",z:"zh",zh:"z",f:"th",th:"f",v:"dh",dh:"v",l:"r",r:"l",m:"n",n:"ng",w:"v",ch:"jh",jh:"ch"},mT=(e,t,r)=>e.map(e=>({phone:e,rank:t(`has/${e}`)})).toSorted((e,t)=>e.rank-t.rank).slice(0,r).map(({phone:e})=>e),mN=["first","last","penult"],mI=(e,t)=>e[Math.floor(t*e.length)]??"ax",mF=new Set(["w","y","r","l"]),mD=e=>e,m_=(e,t,r=.08)=>({phone:"hh",beats:e,loud:t,ease:r}),mG=(e,[t,r],a,l={})=>({phone:e,note:t,slide:r,beats:a,...l}),mC=e=>({text:"ugh…",phones:[mG("ah",[2,-2],.5,{ease:.08}),mG("ax",[-2,-7-2*e("depth")],1.1+e("long"),{ease:.25}),m_(1.1,.6,.3)]}),mW=e=>({text:"(sigh)",phones:[m_(.4,.5,.15),m_(1.3+e("long"),.9,.35)]}),mP=()=>({text:"(exhale)",phones:[m_(.7,.5,.2)]}),mH=()=>({text:"hm.",phones:[m_(.12,.5,.03),mG("m",[1,-4],.7,{ease:.1})]}),mq=()=>({text:"hm?",phones:[mG("m",[-1,6],.55,{ease:.06})]}),mU=e=>{let t=d7(2,5,e("count")),r=.3>e("asks"),a=d7(0,3,e("from")),l=Array.from({length:t},(l,s)=>{let o=s===t-1,n=o?r?6:-5:d7(-2,2,e(`turn/${s}`)),i=a;return a+=o?n:Math.round(n/2),[mG("m",[i,i],.14,{loud:.7}),mG("ax",[i,i+n],o?.5:.28,{loud:.6,ease:.04})]}).flat();return{text:`${Array.from({length:t},()=>"hm").join("-")}${r?"?":"…"}`,phones:l}},mB=[mq,e=>{let t=d7(1,2,e("count"));return{text:Array.from({length:t},()=>"heh").join(" "),phones:Array.from({length:t},(e,t)=>[m_(.2,.9,.02),mG("eh",[3-3*t,1-3*t],.22,{loud:.8})]).flat()}},mC,()=>({text:"pff",phones:[{phone:"p"},{phone:"f",beats:1,loud:1.6,ease:.15}]}),e=>({text:"tsk",phones:[{phone:"t"},{phone:"s",beats:.1},{phone:"pau",beats:.4},...mW(e).phones]}),mH,mW,e=>({text:"mm",phones:[mG("m",[-2,-6],.9+e("long"),{loud:.8,ease:.2})]}),mP],m$=[()=>({text:"oof",phones:[mG("uh",[4,-3],.3),{phone:"f",beats:.6,loud:1.4,ease:.1}]}),()=>({text:"hup",phones:[m_(.12,.8,.02),mG("ah",[5,2],.2),{phone:"p"}]}),()=>({text:"mf",phones:[mG("m",[2,-2],.3),{phone:"f",beats:.35,loud:1.3,ease:.06}]}),()=>({text:"ah",phones:[mG("aa",[3,-4],.35,{ease:.05}),m_(.4,.4,.12)]}),mP],mj=[mU,mU,mU,mH,mq,mW],mK=({text:e,phones:t})=>({text:e,phones:t,tune:"flat"}),mY=/^(?<letters>[^!,.?]*)(?<mark>[!,.?]*)$/;function mX(e,t){let r=e.map(({word:e,mark:t})=>e.spelling+t).join(" ");return{text:r,phones:e.flatMap(({word:t,rest:r},a)=>r&&a<e.length-1?[...t.sounds,mO]:t.sounds),tune:t??(r.endsWith("?")?"rise":"fall")}}let mV=(e,t)=>{let r=function(e){let t,r,a,l,s,o,n,i,f;if(e<=8)return mD;let u=d4(e),c=Math.min(1,(e-8)/12),h=(t=new Map([...mp,...mv].map(e=>{let t;return[e,(t=mE[e])?u(`drift/${e}`)<c?d8(t,u(`drift/${e}/to`)):e:u(`bend/${e}`)<.45*c?mz[e]??e:e]})),r=e=>t.get(e)??e,e=>{let t=e.sounds.map(e=>({...e,phone:r(e.phone)}));return t.every(({phone:t},r)=>t===e.sounds[r]?.phone)?e:{spelling:mM(t),sounds:t}});if(e<20)return h;let d=(a=mT(mv,u,d7(6,11,u("consonants"))),l=mT(mp,u,d7(3,6,u("vowels"))),s=.55+.4*u("onset"),o=.1+.5*u("coda"),n=.4*u("cluster"),i=d8(mN,u("lean")),f=a.filter(e=>mF.has(e)),e=>{let t=e.sounds.filter(({phone:e})=>mm(e)),r=Math.max(1,t.length),c={first:0,last:r-1,penult:Math.max(0,r-2)},h=d6(u,`coin/${e.spelling.toLowerCase()}`),d=Array.from({length:r},(e,r)=>{var u,d;let m,p,{note:v,beats:g}=t[r]??{};return u=d6(h,String(r)),d={phone:mI(l,h(`${r}/v`)),...r===c[i]&&{stress:!0},...void 0!==v&&{note:v},...void 0!==g&&{beats:g}},p=(m=u("onset")<s?mI(a,u("c")):void 0)&&!mF.has(m)&&f.length>0&&u("cluster")<n?mI(f,u("cc")):void 0,[...m?[{phone:m}]:[],...p?[{phone:p}]:[],d,...u("coda")<o?[{phone:mI(a,u("k"))}]:[]]}).flat();return{spelling:mM(d),sounds:d}}),m=.5+.5*(e-20)/5;return e=>u(`coins/${e.spelling.toLowerCase()}`)<m?d(e):h(e)}(t);return e.map(e=>({...e,word:r(e.word)}))},mZ=e=>(t,r)=>((e,t=1)=>mX(mV(e.split(/\s+/).filter(Boolean).map(e=>{let{letters:t=e,mark:r=""}=mY.exec(e)?.groups??{};return{word:mR(t),mark:r,rest:""!==r}}),t),void 0))(d8(mL[e],r("line")),t),mQ=(e,t,r)=>({...e,sounds:e.sounds.map(e=>mm(e.phone)?{...e,note:t,beats:r}:e)}),mJ=[0,2,4,7,9,12,14],m0=[[2,1],[1,1,1],[1,2],[3]],m2=[-2,-1,-1,0,1,1,2],m1={waking:(e,t)=>mK({text:"mmh… ugh…",phones:[m_(.5,.35,.2),mG("m",[-3,-1],.6+.4*t("hum"),{loud:.6,ease:.2}),mG("ax",[-1,-5],.7,{loud:.8,ease:.15}),mG("ah",[-4,-9-2*t("depth")],1.2+t("long"),{ease:.3}),m_(1.3,.5,.35)]}),wonder:(e,t)=>mK(mq()),"first-shrink":(e,t)=>mK({text:"huh? huh?!",phones:[m_(.2,.7,.03),mG("ah",[-1,8],.55),m_(.5,.35,.12),{phone:"pau",beats:.5},m_(.15,.8,.03),mG("ah",[3,13],.65),m_(.6,.4,.15)]}),"second-shrink":(e,t)=>mK(mC(t)),shrink:(e,t)=>{var r;let a,l;return r=t("which"),a=Math.min(4,mB.length),l=Math.round(Math.min(1,Math.max(0,(e-3)/30))*(mB.length-a)),mK((mB[l+Math.floor(r*a)]??mB[0])(t))},landing:(e,t)=>mK(d8(m$,t("which"))(t)),mutter:(e,t)=>mK(d8(mj,t("which"))(t)),announcement:(e,t)=>({...mZ("announcement")(e,t),chime:!0}),numbers:function(e,t){return mX(mV(Array.from({length:5},(e,r)=>({word:mR(d8(mA,t(`digit/${r}`))),mark:"",rest:!0})),e),"flat")},hello:mZ("hello"),laugh:function(e,t){return mX(Array.from({length:d7(3,6,t("count"))},(e,r)=>({word:mQ(mR("ha"),8-2*r+d7(-1,1,t(`step/${r}`)),.35),mark:"",rest:!1})),"flat")},lullaby:function(e,t){let r=[0,1].flatMap(e=>d8(m0,t(`bar/${e}`))),a=d7(2,4,t("from"));return mX(mV(r.map((e,r)=>{let l=d8(m2,t(`step/${r}`));return a=Math.min(mJ.length-1,Math.max(0,a+l)),{word:mQ(mR(.6>t(`syllable/${r}`)?"la":"loo"),mJ[a]??0,e),mark:"",rest:!1}}),e),"flat")}};function m3(e){let t=1,r=0,a=0,l=0,s=0;return{tune:(l,s)=>{let o=l<.47*e;a=o?-Math.exp(-2*Math.PI*s/e):0,t=1-(r=o?2*Math.exp(-Math.PI*s/e)*Math.cos(2*Math.PI*l/e):0)-a},run:e=>{let o=t*e+r*l+a*s;return s=l,l=o,o}}}function m5(e,t){let r=0,a=1;return l=>((r+=l*a/e)>=1&&(r-=Math.floor(r),a=t()),r)}let m4={throat:function({voice:e,sampling:t,random:r,hush:a}){let l=1,s=0,o=m5(t,()=>(l=1+.06*e.unsteady*r(),1+.012*e.unsteady*r())),n=1-Math.exp(-2*Math.PI*5e3*(1-.7*e.airy)/t);return(t,i,f)=>{let u=o(t);s+=n*((u<.4?.16/.4*Math.sin(Math.PI*u/.4):u<.56?-Math.sin(Math.PI/2*((u-.4)/.16)):0)*l-s);let c=u<.56?e.airy:.3*e.airy;return s*i+r()*a*.18*(f+c*i)}},whisper:({random:e,hush:t})=>(r,a,l)=>e()*t*.288*(a+l),buzz:function({sampling:e,random:t,hush:r}){let a=m5(e,()=>1);return(e,l,s)=>(.1>a(e)?1:-.1/.9)*.5*l+t()*r*.18*s}},m6=[[.083,.34],[.147,.22],[.231,.13]],m8=(e,t)=>1-Math.exp(-2*Math.PI*e/t),m7=[659.3,523.3],m9={voicing:0,breath:0,hiss:0,damp:1,melt:0},pe=e=>e?.manner==="vowel"||e?.manner==="approximant",pt=new Set([md.k,md.g]),pr=(e,t)=>(r,a)=>[{...m9,...e,seconds:a,ramp:t}],pa=(e,t)=>({...m9,voicing:.18*!!e.voiced,damp:4,seconds:t,ramp:.008}),pl=(e,t,r,a,l)=>{let s=((e,{after:t})=>pt.has(e)&&t&&pe(t)?{core:Math.min(2800,Math.max(1300,1.1*t.formants[1])),width:900}:e.hissing)(e,t);return{...m9,hiss:e.hissing?.loudness??0,voicing:e.voiced?l:0,seconds:r,ramp:a,...s&&{band:s}}},ps={vowel:pr({voicing:1},.012),approximant:pr({voicing:.8},.012),nasal:pr({voicing:.8,damp:14},.006),breath:pr({breath:.8,damp:1.6},.015),pause:pr({},.01),fricative:(e,t,r)=>[{...pl(e,r,t,.012,.4),damp:e.voiced?1.5:1}],stop:(e,t,r)=>[pa(e,t),pl(e,r,e.voiced?.008:.012,.002,.3),...e.voiced?[]:[(({before:e,after:t})=>{let r=pe(t),a=e===md.s;return{...m9,breath:r?.7:.35,damp:1.6,seconds:r&&!a?.04:.02,ramp:.006}})(r)]],affricate:(e,t,r)=>[pa(e,t),pl(e,r,e.voiced?.055:.075,.004,.3)]},po=e=>e.reduce((e,{seconds:t})=>e+t,0),pn=e=>({...m9,seconds:e,ramp:.01}),pi=[430,800,2700],pf=[470,1270,1600],pu=e=>e?.spec.manner==="nasal";function pc(e,t){let r=[],a=0;for(let{band:l,seconds:s}of e)l&&r.push([a,t(l)],[a+s,t(l)]),a+=s;return r}function ph(e,t,r){let a=new Float32Array(t).fill(e[0]?.[1]??r),l=0;for(let s=0;s<t;s+=1){let t=.001*s;for(;l<e.length&&(e[l]?.[0]??0)<=t;)l+=1;let[o,n]=e[l-1]??e[0]??[0,r],[i,f]=e[l]??[o,n];a[s]=i>o?n+(f-n)*(t-o)/(i-o):n}return a}let pd={f1:0,f2:1,f3:2},pm=[70,100,150],pp=[[3500,250],[4500,300]],pv=[12.7,7.1,4.7],pg=e=>Math.sqrt(e/16e3);function pb({sampling:e,random:t}){let r,a,l,s,o,n,i,f=pg(e),u=(r=0,a=0,l=0,s=0,o=0,n=0,i=0,{tune:(t,s)=>{let o=Math.min(t,.47*e),n=Math.exp(-Math.PI*s/e);r=(1-n*n)/2,a=2*n*Math.cos(2*Math.PI*o/e),l=-n*n},run:e=>{let t=r*(e-o)+a*n+l*i;return o=s,s=e,i=n,n=t,t}});return{tune:e=>{u.tune(e("hissCentre"),e("hissWidth"))},run:e=>1.25*u.run(t()*f*e)}}let pw=[1,.6,.35];function px(e,t){let r=1-2*Math.PI*40/t,a=0,l=0,s=0;for(let[t,o]of e.entries())l=o-a+r*l,a=o,e[t]=l,s=Math.max(s,Math.abs(l));return s>0?e.map(e=>.9*e/s):e}let py=["visitor","building","somewhere"],pk=["buzz","whistle","whisper","whistle"],pM=(e,t,r)=>e+(t-e)*r,pS={child:{hertz:[265,340],tract:[1.3,1.45]},woman:{hertz:[185,245],tract:[1.13,1.22]},man:{hertz:[88,135],tract:[.92,1.02]}},pR=["child","woman","man"],pO=(0,U.D)(v.f.seed),pL=async()=>new Promise(e=>{requestAnimationFrame(()=>{e()})});var pA=e.i(414680),pE=e.i(305651);let pz=(0,U.D)(v.f.seed);function pT(e,{n:t,x:r,y:a},l,s=1){for(let o=-l;o<s+l;o+=1)for(let n=-l;n<s+l;n+=1){let l={n:t,x:r+BigInt(o),y:a+BigInt(n)};(0,H.C)(t,l.x,l.y)&&e.set((0,H.h)(l),l)}}function pN({from:e,to:t,receivedAt:r},a){let l=(0,L.Y)((a-r)/100);return 1===l?t:{...t,u:(0,L.h)(e.u,t.u,l),v:(0,L.h)(e.v,t.v,l),yaw:e.yaw+l*b(t.yaw-e.yaw),eyeAbove:(0,L.h)(e.eyeAbove,t.eyeAbove,l),scale:(0,L.h)(e.scale,t.scale,l)}}let pI=new Map;function pF({canvas:t,unsupported:r,floor:a,nowhere:l,ways:s,pill:o,door:n,offer:i,account:f,tapped:u,controls:c,atlas:w,paused:x,onMenu:M}){var E;let z,T,N=(0,d.useRef)(null),[F,G]=(0,d.useState)(null),[C,W]=(0,d.useState)(!1),[P,U]=(0,d.useState)(!1),[B,$]=(0,d.useState)(null),[j,J]=(0,d.useState)(null),[ee,et]=(0,d.useState)(!1),[em,ev]=(0,d.useState)(null),[eb,ew]=(0,d.useState)(null),ey=(0,d.useSyncExternalStore)(l5,l4,()=>!1),[ek,eM]=(0,d.useState)(!1),[eS,eR]=(0,d.useState)(!1),eO=(0,d.useRef)(!1),[eL,eA]=(0,d.useState)(null),[eE,ez]=(0,d.useState)(!1),eT=(E=()=>{eO.current=!0,ez(!0)},z=l7(),T=(0,d.useRef)(E),(0,d.useEffect)(()=>{T.current=E}),(0,d.useEffect)(()=>{let e=rV({giveCubles:(e=l6)=>{let t=(0,rK.b)(e);return T.current(),t??"The cubles wait for you: sign in."},account:()=>{T.current()}});return()=>{e.dispose()}},[]),z),{identity:eN,wallet:{holdings:eI,balance:eF}}=eT,eD=(0,d.useRef)(eI),e_=(0,d.useRef)(null),[eG,eC]=(0,d.useState)(0),eW=(0,d.useCallback)(()=>e_.current?.passTimes()??null,[]),eq=(0,d.useCallback)(e=>{e_.current?.timing(e)},[]),eU=(0,d.useCallback)(()=>e_.current?.here()??null,[]);if(null!==F)throw F;let ej=(0,d.useRef)(x),eK=(0,d.useRef)(M);(0,d.useEffect)(()=>{ej.current=x,eK.current=M}),(0,d.useEffect)(()=>{let e=e=>{"Escape"!==e.key||e.repeat||null!==document.pointerLockElement||eO.current||ej.current||eK.current()};return globalThis.addEventListener("keydown",e),()=>{globalThis.removeEventListener("keydown",e)}},[]),(0,d.useEffect)(()=>{eD.current=eI,e_.current?.refresh()},[eI]);let eY=(e,t)=>(0,h.jsx)("button",{type:"button",className:lz.default.key,onClick:()=>{e_.current?.answer(e)},children:t});if((0,d.useEffect)(()=>{let t=N.current;if(null===t)return;let r=new URLSearchParams(globalThis.location.search),a=!0;rH(r,globalThis.location.hash.slice(1)).then(l=>{if(a){if(null===l)return void U(!0);e_.current=function(t,{pose:r,resumable:a,ashore:l,...s},o,n,{setFloor:i,setFailure:f,setMissing:u,setInReach:c,setDoor:h,setWay:d,setPill:w,setFree:x,open:M,offering:E}){var z;let T,N,F,G,C,W,P,U,B,$,j,J,ee,et,em,ev,eb,ew,ey,ek,eM,eS,eR,eO,eL,eA,eE,ez,eT,eN,eI,eF,eD,e_,eG,eC,eW,eq,eU,ej,eK,eY,eX,eV,eZ,eQ,eJ,e0,e2,e1,e5=o?null:(T=new Set,N=new Set,G=null===(F=rv())?rd:{...rd,runsUnheld:F},C=null!==F,W=0,P=0,U=!1,B=null,$=null,j=[],J=null,ee=null,et=0,em=0,ev=!1,eb=!1,ew=e=>{if(!(eb="touch"===e.pointerType))return;let{pointerId:r,clientX:a,clientY:l,timeStamp:s}=e,o={id:r,x:a,y:l,landed:s,strayed:0},{left:n,width:i}=t.getBoundingClientRect();if(a<n+i/2){if(null!==J)return;J={...o,dx:0,dy:0}}else{if(null!==ee)return;ee=o}t.setPointerCapture(r)},ey=e=>{let{pointerId:t,clientX:r,clientY:a}=e;J?.id===t?(J.dx=r-J.x,J.dy=a-J.y,J.strayed=Math.max(J.strayed,Math.hypot(J.dx,J.dy))):ee?.id===t&&(et+=(r-ee.x)*.006,em-=(a-ee.y)*.006,ee.strayed+=Math.hypot(r-ee.x,a-ee.y),ee.x=r,ee.y=a)},ek=e=>{let{pointerId:t,timeStamp:r,type:a}=e,l=J?.id===t?J:ee?.id===t?ee:null;null===l||("pointerup"===a&&r-l.landed<300&&l.strayed<12&&(ev=!0),l===J?J=null:ee=null)},t.addEventListener("pointerdown",ew),t.addEventListener("pointermove",ey),t.addEventListener("pointerup",ek),t.addEventListener("pointercancel",ek),eM={read(){let e=null===J?0:Math.hypot(J.dx,J.dy),t=Math.max(56,e),r={walk:null===J?0:-J.dy/t,strafe:null===J?0:J.dx/t,running:e>100,yawBy:et,elevationBy:em,use:ev};return et=0,em=0,ev=!1,r},touching:()=>eb,dispose(){t.removeEventListener("pointerdown",ew),t.removeEventListener("pointermove",ey),t.removeEventListener("pointerup",ek),t.removeEventListener("pointercancel",ek)}},eS=()=>{document.pointerLockElement===t||eM.touching()||Promise.resolve(t.requestPointerLock()).catch(e=>{f((0,rh.a)(e))})},eR=e=>{document.pointerLockElement===t&&(W+=.0025*e.movementX,P-=.0025*e.movementY)},eO=e=>{var t,r;let a,{code:l,key:s,type:o,ctrlKey:n,metaKey:i,repeat:f,target:u,timeStamp:c}=e,h=u instanceof HTMLElement&&(u.isContentEditable||u instanceof HTMLTextAreaElement||u instanceof HTMLSelectElement||u instanceof HTMLInputElement&&!["button","checkbox","radio","range","reset","submit"].includes(u.type))||n||i;if("keydown"===o&&!f&&!h){j=[...j,l].slice(-6);let e=ry.exec(j.join(" "));null!==e&&($=Number(`${e[1]??""}${e[2]??""}`),j=[])}if("keydown"!==o||f||h||(B=(t=s,r=l,a=t.toLowerCase(),(/^[a-z]$/u.test(a)?Object.hasOwn(rw,a)?rw[a]:null:Object.hasOwn(rx,r)?rx[r]:null)??B)),"KeyE"===l&&"keydown"===o&&!f){if(h)return;e.preventDefault(),U=!0;return}if(rk.has(l)){if("keyup"===o?N.delete(l):N.add(l),"keydown"===o&&!f&&!h){let e=function(e,t){let{runsUnheld:r,pressedAt:a}=e;return null!==a&&t-a<=.3?{runsUnheld:!r,pressedAt:null}:{runsUnheld:r,pressedAt:t}}(G,c/1e3);e.runsUnheld!==G.runsUnheld&&rg(e.runsUnheld),G=e,C=!0}return}!Object.hasOwn(rb,l)||("keyup"===o?T.delete(l):h||(e.preventDefault(),T.add(l)))},eL=()=>{T.clear(),N.clear()},t.addEventListener("click",eS),document.addEventListener("mousemove",eR),globalThis.addEventListener("keydown",eO),globalThis.addEventListener("keyup",eO),globalThis.addEventListener("blur",eL),{read(){let{walk:e,strafe:t,yawBy:r,elevationBy:a,running:l,use:s}=eM.read(),o={walk:e,strafe:t,turnKeys:0,tiltKeys:0,yawBy:W+r,elevationBy:P+a,running:l||G.runsUnheld!==N.size>0,use:U||s,answer:B,goTo:$};for(let e of T){let{axis:t,sign:r}=rb[e];o[t]+=r}return W=0,P=0,U=!1,B=null,$=null,o},shifted:()=>C,say:e=>{B=e},dispose(){eM.dispose(),t.removeEventListener("click",eS),document.removeEventListener("mousemove",eR),globalThis.removeEventListener("keydown",eO),globalThis.removeEventListener("keyup",eO),globalThis.removeEventListener("blur",eL),document.pointerLockElement===t&&document.exitPointerLock()}}),e4=null===e5?null:(eA=function(){let e,t,r,a,l,s=1,o=0;function n(){if(void 0===e||void 0===t)return;let r=e.place;void 0!==r&&function(e,t){d3(e,t,0);let[r]=t.loops;for(let a of(r?.addEventListener("ended",()=>{t.level.disconnect()}),t.loops))a.stop(e.context.currentTime+1)}(e,r),e.place=function({context:e,master:t},r){let a=e.sampleRate,l=new GainNode(e,{gain:0});l.connect(t);let s=new ConvolverNode(e,{buffer:d0(e,["left","right"].map(e=>(function(e,t,r){let a=Math.max(.08,e),l=h6(t),s=dt(a,r),o=h7("low",r),n=new Float32Array(s),i=0,f=0;for(let e=0;e<s;e+=1){let t=e/s;e%64==0&&(f=800+9e3*Math.exp(-3*t));let r=o(l(),f,.7)*h9(t,1);n[e]=r,i+=r*r}let u=Math.min(s-1,.06*(1+a)*r);for(let e=0;e<6;e+=1){let t=Math.floor(h8(l)*u),r=(n[t]??0)+(0>l()?-1:1)/(2+e);i+=r*r-(n[t]??0)**2,n[t]=r}let c=1/Math.sqrt(i);return n.map(e=>e*c)})(r.echo,dJ(`echo/${r.echo}/${e}`),a)),a)}),o=new GainNode(e,{gain:2.5});s.connect(o).connect(l);let n=new GainNode(e,{gain:.5});n.connect(s);let i=[d1(e,(0,dQ.f)(d2,e,()=>d0(e,[function(e,t){let r=h6(e),a=dt(4,t),l=dt(.5,t),s=h7("low",t),o=h7("band",t),n=new Float32Array(a+l);for(let e=0;e<n.length;e+=1){let t=r(),l=1+.25*Math.sin(h4*e/a);n[e]=l*(.5*s(t,900,.6)+.8*o(t,320,.9))}let i=new Float32Array(a);for(let e=0;e<a;e+=1){let t=n[e]??0,r=e/l,s=r<1?Math.sqrt(r)*t+Math.sqrt(1-r)*(n[a+e]??0):t;i[e]=Math.tanh(s)}return i}(dJ("air"),e.sampleRate)],e.sampleRate)),.16*r.air,[l,n])];return r.hum>0&&i.push(d1(e,d0(e,[function(e,t,r){if(!(e>0))return new Float32Array(1);let a=h6(t),l=Math.max(1,Math.round(2*e)),s=dt(l/e,r),o=Array.from({length:Math.max(1,Math.min(40,Math.floor(5e3/e)))},(t,r)=>{let l=r+1,s=1+4*Math.exp(-(((l*e-2800)/900)**2));return{k:l,level:(1===l?1:(l%2==1?.5:.3)/l**.9)*s*(.4+.6*h8(a)),phase:h4*h8(a)}}),n=o.reduce((e,{level:t})=>e+t,0),i=Float64Array.from({length:4096},(e,t)=>o.reduce((e,{k:r,level:a,phase:l})=>e+a*Math.sin(r*h4*t/4096+l),0)),f=new Float32Array(s);for(let e=0;e<s;e+=1){let t=l*e/s%1*4096,r=Math.floor(t),a=i[r]??0,o=a+(t-r)*((i[(r+1)%4096]??0)-a),u=1+.06*Math.sin(3*h4*e/s);f[e]=.6/n*u*o}return f}(r.hum,dJ(`hum/${r.hum}`),a)],a),.05,[l,n])),{send:s,level:l,loops:i}}(e,t),d3(e,e.place,1)}function i(t,r,{loudness:a=1,stereo:l=0,reverb:s=0,spatial:o},n=1,f=0){let u;if(e?.context.state!=="running")return;let{context:c,master:h,place:d}=e,m=new AudioBufferSourceNode(c,{buffer:d0(c,[t],r),playbackRate:n});if(void 0===o)u=m.connect(new StereoPannerNode(c,{pan:l}));else{let[e,t,r]=o.position;u=(o.muffled?m.connect(new BiquadFilterNode(c,{type:"lowpass",frequency:1200,Q:-3})):m).connect(new PannerNode(c,{panningModel:"HRTF",rolloffFactor:0,positionX:e,positionY:t,positionZ:r}))}let p=new GainNode(c,{gain:a});u.connect(p).connect(h);let v=new GainNode(c,{gain:a*s});void 0!==d&&u.connect(v).connect(d.send),m.addEventListener("ended",()=>{p.disconnect(),v.disconnect()}),m.start(0,f*n)}return{unlock(){if(void 0===e){if("u"<typeof AudioContext)return;let t=new AudioContext,r=new GainNode(t,{gain:.8});r.connect(new DynamicsCompressorNode(t,{threshold:-14,knee:12,ratio:4,attack:.004,release:.2})).connect(t.destination),e={context:t,master:r,place:void 0},n()}e.context.resume().catch(reportError)},setPlace(e,r){let a;s=r;let l=void 0===t||(a=t).hum!==e.hum||a.air!==e.air||a.echo!==e.echo;t=e,l&&n()},cue(r,a=0){if(e?.context.state!=="running"||void 0===t)return;let l="seed"in r?r.seed:dJ(`${r.kind}/${o+=1}`),n=e.context.sampleRate,{playbackRate:f,...u}=function(e,t){if("from"in e){let r="footfall"===e.kind?e.scale:1,a="footfall"===e.kind?e.spatial:void 0,{rightward:l,roomsAway:s}=e.from;return{loudness:(0,L.Y)(e.loud)*Math.sqrt(r)/(1+(s/.6)**2),stereo:l*(0,L.Y)(s/.3),reverb:(0,L.Y)(.35+.5*s),playbackRate:"footfall"===e.kind?(r/t)**-.35:1,...void 0===a?{}:{spatial:a}}}let r=dp.has(e.kind)?Math.min(1,Math.max(.25,t)):1;return{loudness:dv[e.kind]*Math.sqrt(r),stereo:0,reverb:.3,playbackRate:r**-.35}}(r,s);i(function(e,t,r,a){var l,s,o;switch(e.kind){case"step":case"footfall":return dn(e.footing,e.strength,r,a);case"jump":let n,i,f;return n=h6(r),i=h7("band",a),f=h7("band",a),dr(.22,a,e=>{let t=e/.22;return 1.2*(i(n(),1700-800*t,1.4)*de(t/.6))+.8*(f(n(),500+900*t,.8)*de(t))});case"landing":let u,c,h,d,m;return l=e.speed,c=[dn(t,u=(0,L.Y)(l/1),r,a),dn(t,.85*u,r+1,a)],h=h6(r+2),d=h7("band",a),m=Math.round(.028*a),dr(Math.max(ds(t)+.028,.3),a,(e,t)=>{let r=c.reduce((e,r,a)=>e+(r[t-a*m]??0),0),a=u*u*d(h(),1200,1)*de((e-.03)/.22);return r+u*da(df,e)+a});case"pill":let p,v,g,b,w,x;return v=1+.08*(p=h6(r))(),g=.07*(1+.2*p()),b=h7("band",a),w=h7("band",a),x=(e,t)=>t*(du.reduce((t,r)=>t+da(r,e,v),0)+.5*p()*h9(e,.003)),dr(g+.12,a,e=>.6*b(p(),3400,.8)*de(e/g)+.5*w(p()*h9(e,.004),420*v,5)+x(e,.6)+x(e-g,1));case"swallow":let y,k,M,S,R,O,A;return k=1+.1*(y=h6(r))(),M=.09+.02*y(),S=h7("band",a),R=h7("band",a),O=h7("band",a),A=0,dr(.62,a,e=>{let t=1.5*S(y(),2100*k,4)*h9(e,.012),r=(e-M)/.17,l=k*(230+520*(2*r-1)**2+260*r);return A+=l/a,t+de(r)**.7*(.9*Math.sin(h4*A)+R(y(),2.2*l,6))+.5*O(y(),1500,1)*de((e-.34)/.28)});case"rung":return function(e,t,r,a){let{seconds:l,modes:s,rattle:o}=dh[e],{push:n,weight:i,pitch:f}=dd[t],u=h6(r),c=f*(1+.05*u()),h=s.map(()=>.55+.45*Math.abs(u())),d=h7("band",a),m=.02+.015*Math.abs(u());return dr(l,a,e=>n*(s.reduce((t,r,a)=>t+(h[a]??1)*da(r,e,c),0)+.5*u()*h9(e,.006)+o.force*d(u(),o.hz*c,o.resonance)*h9(e-m,o.dies)+da(i,e)))}(e.ladder,e.limb,r,a);case"splash":let E,z,T,N,I,F,D;return s=e.strength,E=(0,L.Y)(s),z=h6(r),T=.45+.75*E,N=Array.from({length:Math.round(4+14*E)},()=>({closes:.03+(T-.12)*h8(z)**1.6,hz:(520+2400*h8(z)**2)*(1.3-.5*E),force:.12+.3*h8(z),dies:.045})),I=h7("low",a),F=h7("band",a),D=h7("high",a),dr(T,a,e=>{let t=e/T,r=2.2*E*I(z(),260-90*E,.9)*h9(e,.07),a=(.5+.9*E)*F(z(),(2600-900*E)*2**(-1.6*t),.6)*de(.12+.88*t)**.5*h9(e,1.4*T),l=.35*D(z(),4200,.7)*de((t-.15)/.85),s=0;for(let{closes:t,hz:r,force:a,dies:l}of N){let o=e-t;o<0||o>2*l||(s+=a*Math.sin(r*(1+4*o)*h4*o)*h9(o,l))}return(.3+.7*E)*(r+a+l+s)});case"breath":let _,G,C,W,P;return o=e.effort,_=(0,L.Y)(o),C=(2.6-1.4*_)*(1+.08*(G=h6(r))()),W=.12+.5*_,P=h7("band",a),dr(C,a,e=>{let t=e/C,r=de(t/.42);return W*(.7*r+de((t-.48)/.52))*3*P(G(),r>0?2300-500*_:1400-400*_,1.1)});case"grunt":let H,q,U,B,$;return q=105*(1+.12*(H=h6(r))()),U=.26*(1+.15*H()),B=di.map(()=>h7("band",a)),$=0,dr(U,a,e=>{let t=e/U,r=($+=q*(1-.3*t)/a)%1*2-1+.3*H(),l=B.reduce((e,t,a)=>e+t(r,di[a]??0,5),0);return 1.6*de(.08+.92*t)**.6*l});case"shrink":let j,K,Y,X,V;return K=98*(1+.04*(j=h6(r))()),Y=h7("band",a),X=[0,0,0],V=(e,t)=>{let r=(X[e]??0)+t/a;return X[e]=r,Math.sin(h4*r)},dr(3,a,e=>{let t=e/3,r=K*2**t,a=.6+.4*V(2,4+12*t*t),l=V(0,r)+.8*V(1,r*Math.SQRT2*1.01),s=Y(j(),400*8**t,4)*t,o=Math.sin(41*h4*e);return de(t)**.6*(.3*a*l+.9*s+.3*o)});case"ring":let Z;return Z=1+.06*h6(r)(),dr(1.25,a,e=>{let t=e%.65,r=e<1.1?Math.min(1,t/.005,Math.max(0,(.45-t)/.02)):0,a=Math.sin(440*h4*Z*e)+Math.sin(480*h4*Z*e)+.4*Math.sin(1760*h4*Z*e);return .3*r*(.6+.4*Math.sin(20*h4*e))*a});case"knock":let Q,J,ee;return J=1+.1*(Q=h6(r))(),dr(.17*(ee=Array.from({length:2+Math.floor(3*h8(Q))},(e,t)=>.17*t+.02*Q()+.02)).length+.15,a,e=>ee.reduce((t,r)=>t+dc.reduce((t,a)=>t+da(a,e-r,J),0)+.3*Q()*h9(e-r,.004),0));case"thud":let et,er,ea,el;return er=52*(1+.15*(et=h6(r))()),ea=h7("low",a),el=0,dr(.7,a,e=>.9*(Math.sin(h4*(el+=er*(.6+.4*h9(e,.2))/a))*h9(e,.4))+1.5*ea(et(),220,.7)*h9(e,.12));case"steps":let es,eo,en,ei;return es=h6(r),eo=Array.from({length:6},(e,l)=>({at:Math.round((.52*l+.03*es()+.03)*a),samples:dn(t,.6-.08*l,r+1+l,a)})),en=h7("low",a),dr(ei=3.12+ds(t),a,(e,t)=>{let r=e/ei;return 2*(1-.8*r)*en(eo.reduce((e,{at:r,samples:a})=>e+(a[t-r]??0),0),6e3*.12**r,.7)});case"creak":let ef,eu,ec,eh,ed,em;return eu=1+.2*(ef=h6(r))(),ec=h7("band",a),eh=h7("band",a),ed=0,em=0,dr(1.6,a,e=>{let t=e/1.6;em+=(ef()-em)*(8/a),ed+=(22+30*t+60*em)/a;let r=+(ed%1<.08);ed%=1;let l=ec(r,720*eu,9)+.6*eh(r,1650*eu,12);return 1.8*de(t)**.5*l});case"rustle":let ep,ev,eg;return ep=h6(r),ev=Array.from({length:26},()=>({at:1.2*(.5+Math.asin(2*h8(ep)-1)/Math.PI*.9),force:.4+.6*h8(ep)})),eg=h7("high",a),dr(1.25,a,e=>{let t=ev.reduce((t,{at:r,force:a})=>t+a*h9(e-r,.025),0);return 1.6*eg(ep()*t,2800,.8)});case"pop":let eb,ew,ex;return ew=70*(1+.2*(eb=h6(r))()),ex=h7("low",a),dr(.35,a,e=>{let t=ex(eb(),5200*h9(e,.05)+300,.7),r=Math.sin(h4*ew*e)*h9(e,.12);return 3*t*h9(e,.06)+.8*r});case"mew":let ey,ek,eM,eS,eR;return ek=1+.12*(ey=h6(r))(),eM=h7("band",a),eS=h7("band",a),eR=0,dr(.7,a,e=>{let t=e/.7,r=ek*(520+300*Math.sin(Math.PI*Math.min(1,1.4*t))),l=2*(eR=(eR+r/a)%1)-1+.08*ey(),s=1-.6*t,o=eM(l,900+500*s,6)+.7*eS(l,2200+900*s,8);return 1.4*de(t)**.5*o});case"scrape":let eO,eL,eA,eE;return eL=1+.15*(eO=h6(r))(),eA=h7("band",a),eE=h7("low",a),dr(.9,a,e=>{let t=e/.9,r=.55+.45*Math.sin(h4*(17+6*t)*e)**2,a=eO();return de(t)**.4*r*(2.4*eA(a,520*eL,2.5)+3*eE(a,140,.9))});default:throw TypeError(`Not a cue: ${String(e)}`)}}(r,t.footing,l,n),n,u,f,a)},setOutside(t,s){var o,n,i,f,u,c;if(null===t){l?.stop(),l=void 0;return}if(void 0===r){let e,t,l,s,f,u;i=r={roar:(e=e=>[dB[e](dJ(`${e}/left`),dU[e]),dB[e](dJ(`${e}/right`),dU[e])])("roar"),hiss:e("hiss"),fizz:e("fizz"),wash:e("wash"),wind:e("wind"),buffet:e("buffet"),hum:d$((o=dU.hum,t=[{tuned:1,throb:.25,weight:.33},{tuned:(1+Math.sqrt(5))/2,throb:.35,weight:.18}],dg(120,o,(e,r)=>{let a=e/r,l=0;for(let e of t)l+=dk(e,a,120,!1);return l}))),under:d$((n=dU.under,l={tuned:1.5,throb:.2,weight:.13},dg(60,n,(e,t)=>{let r=e/t,a=60*r,s=0;for(let e of dM)s+=.2*Math.sin(h4*e*a);return dk(l,r,60,!0)+s})))},f=d_.flatMap(e=>i[e]),(u=()=>{let e=performance.now()+4;for(;f.length>0&&performance.now()<e;)(f[0]?.render(8192)??!0)&&f.shift();s=f.length>0?setTimeout(u):void 0})(),a=()=>{clearTimeout(s)}}if(e?.context.state==="running"){let a,o,n,i;(l??=(f=e.context,u=e.master,c=r,(a=new GainNode(f,{gain:0})).connect(u),a.gain.setTargetAtTime(1,f.currentTime,.5),(o=new BiquadFilterNode(f,{type:"lowpass",frequency:2e4,Q:dK})).connect(a),(n=new BiquadFilterNode(f,{type:"lowpass",frequency:2e4,Q:2.5})).connect(a),i=new Map,{set:(e,t)=>{let r=f.currentTime;for(let l of(o.frequency.setTargetAtTime(e.muffle,r,.05),n.frequency.setTargetAtTime(e.humMuffle,r,.05),d_)){let s=i.get(l);if(void 0===s){if(void 0===(s=function(e,t){let r=c[e];if(!r.every(e=>e.render(0)))return;let l=new GainNode(f,{gain:0});l.gain.setTargetAtTime(1,f.currentTime,.5);let s="hum"===e?n:a;l.connect(dj.has(e)?o:s);let i=new ChannelMergerNode(f,{numberOfInputs:2});i.connect(l);let u=[],h=(e,r)=>{let a=new GainNode(f,{gain:0});a.connect(i,0,e);let l=f.createBuffer(1,r.samples.length,r.rate);l.getChannelData(0).set(r.samples);let s=new AudioBufferSourceNode(f,{buffer:l,loop:!0});return s.connect(a),s.start(0,t%r.seconds),u.push(s),a};return{sources:u,ears:[h(0,r[0]),h(1,r[1])]}}(l,t)))continue;i.set(l,s)}let{leftEar:u,rightEar:h}=e.layers[l];for(let[e,t]of[u,h].entries()){let a=s.ears[e]?.gain;void 0!==a&&a.setTargetAtTime(t,r,t<a.value?.07:.06)}}},stop:()=>{let e=f.currentTime;for(let{sources:t}of(a.gain.setTargetAtTime(0,e,.5),i.values()))for(let r of t)r.stop(e+1.5);setTimeout(()=>{a.disconnect()},1500)}})).set(t,s)}},play(e,t,r={}){i(e,t,r)},dispose(){a?.(),e?.context.close().catch(reportError),e=void 0}}}(),eE=()=>{eA.unlock()},t.addEventListener("pointerdown",eE),globalThis.addEventListener("keydown",eE),ez=new Map,eT=-1/0,eN=!1,eI=(e,t)=>{var r,a;let l,s,o,n,i,{n:f,x:u,y:c}="eye"in t?ut:t,{grain:h}=hw.room.at({n:f,x:u,y:c}),d=m1[e](f,d6(d4(h),`${f}/${e}`));eA.play((o=function(e,t){var r,a;let l,s,o,n,i,f,u,c,h,d,m,p,v,g,b=(r=t.tempo,s=(l=e.phones.map(({phone:e})=>md[e])).findLastIndex(({manner:e})=>"vowel"===e),o=.02,i=(n=e.phones.map((e,t)=>{let a=l[t]??md.pau,n=function(e,t,r,a){if(void 0!==e.beats)return .45*e.beats;if("vowel"!==t.manner){let e="approximant"===t.manner&&!pe(a);return t.millis/1e3*(r?1.15:1)*(e?1.6:1)}let l=!0===e.stress?1.2:.85;return t.millis/1e3*l*(r?1.35:1)}(e,a,-1!==s&&t>=s,l[t+1])/r,{loud:i=1,ease:f=0}=e,u=ps[a.manner](a,n,{before:l[t-1],after:l[t+1]}).map(e=>({...e,voicing:e.voicing*i,breath:e.breath*i,hiss:e.hiss*i,melt:f})),c=o;return o+=po(u),{sound:e,spec:a,starts:c,pieces:u}})).flatMap(e=>e.pieces),c=Math.ceil((u=po(f=[pn(.02),...i,pn(Math.max(.06,2*(i.at(-1)?.melt??0)))]))/.001),h=(e,r)=>{var a;return ph((a=pd[e],n.flatMap((e,t)=>{let r=function(e,t){let r=e[t]?.spec;if(!r||"breath"===r.manner||"pause"===r.manner)return;let a=e[t+1]?.spec;if(r===md.l&&!pe(a))return pi;if(r===md.r&&!pe(a))return pf;if(pe(r))return r.formants;let l=e[t-1]?.spec,s=pe(a)?a?.formants:pe(l)?l?.glide??l?.formants:void 0,[o,n,i]=r.formants;return s?[o,n+.4*(s[1]-n),i+.4*(s[2]-i)]:r.formants}(n,t);if(!r)return[];let l=po(e.pieces),s=t=>e.starts+t*l,[o,i]=function(e,t,r){let a=e[t];if(!a)return[0,1];let{spec:l,pieces:s}=a,o=0===r;if(pe(l))return[o&&pu(e[t-1])?.08:.3,o&&pu(e[t+1])?.92:.72];if("nasal"===l.manner&&o)return[.03,.97];let[n,i]=s;if("stop"===l.manner&&n&&i){let e=po(s);return[.1*n.seconds/e,(n.seconds+i.seconds)/e]}return[.15,.85]}(n,t,a),{glide:f}=e.spec;return f?[[s(Math.min(o,.2)),r[a]],[s(.45),r[a]],[s(Math.max(i,.9)),f[a]]]:[[s(o),r[a]],[s(i),r[a]]]})).map(([e,r])=>[e,r*t.tract]),c,r*t.tract)},d=(e,t)=>ph(function(e,t){let r=[],a=0;for(let[l,s]of e.entries()){let o=e[l-1];if(o){let e=Math.min(Math.max(Math.min(s.ramp,o.ramp),s.melt,o.melt),s.seconds/2,o.seconds/2);r.push([a-e,t(o)],[a+e,t(s)])}a+=s.seconds}return r}(f,e),c,t),{ticks:c,curves:{f1:h("f1",500),f2:h("f2",1500),f3:h("f3",2500),damp:d(e=>e.damp,1),voicing:d(e=>e.voicing,0),breath:d(e=>e.breath,0),hiss:d(e=>e.hiss,0),hissCentre:ph(pc(f,e=>e.core),c,3e3),hissWidth:ph(pc(f,e=>e.width),c,2e3),semitones:ph((a=t.lilt,m="flat"===e.tune?0:a,p=n.findLastIndex(({spec:e})=>"vowel"===e.manner),n.flatMap(({sound:t,spec:r,starts:a,pieces:l},s)=>{let o=po(l);if(void 0!==t.note)return[[a,t.note],[a+o,t.slide??t.note]];if("vowel"!==r.manner)return[];let n=m*(1.5+-(a/u*4)+2.5*(!0===t.stress));return s!==p?[[a+o/2,n]]:"rise"===e.tune?[[a+.2*o,n-m],[a+o,n+7*Math.max(m,.5)]]:[[a+.3*o,n],[a+o,n-4*m]]})),c,0)}}),w=(e,t)=>{let r=Math.min(b.ticks-1,Math.floor(t)),a=b.curves[e],l=a[r]??0;return l+((a[r+1]??l)-l)*(t-r)},x=new Float32Array(Math.round(.001*b.ticks*32e3)),y=(v=Math.floor(0x100000000*d4(t.seed)(`utter/${e.text}`))>>>0||1,()=>(v^=v<<13,v^=v>>>17,((v^=v<<5)>>>0)/0x80000000-1)),k="whistle"===(g={voice:t,sampling:32e3,random:y}).voice.source?function(e){let{sampling:t}=e,r=pb(e),a=[0,0,0],l=[0,0,0];return{shape:e=>{l=[e("f1"),e("f2"),e("f3")].map(e=>2*Math.PI*Math.min(e,t/2)/t),r.tune(e)},sound:(e,t,s)=>{let o=0;for(let[e,t]of pw.entries()){let r=(a[e]??0)+(l[e]??0);a[e]=r,o+=t*Math.sin(r)}return .5*o*(e+.6*t)+r.run(s)}}}(g):function(e,t){let{voice:r,sampling:a}=t,l=m4[e]({...t,hush:pg(a)}),s=pm.map(()=>m3(a)),o=pp.map(([e,t])=>{let l=m3(a);return l.tune(e*r.tract,t),l}),n=pb(t),i=r.hertz;return{shape:(e,t)=>{let a=[e("f1"),e("f2"),e("f3")],l=1+2*e("breath");for(let[t,r]of s.entries()){let s=(pm[t]??100)*(0===t?l:e("damp"));r.tune(a[t]??0,s)}n.tune(e);let o=pv.reduce((e,r)=>e+Math.sin(2*Math.PI*r*t),0);i=r.hertz*2**(e("semitones")/12)*(1+.012*r.unsteady*o/pv.length)},sound:(e,t,r)=>{let a=l(i,e,t);for(let e of s)a=e.run(a);for(let e of o)a=e.run(a);return a+n.run(r)}}}(g.voice.source,g),M=32,S=-1;for(let e=0;e<x.length;e+=1){let t=e/M,r=Math.floor(t);r!==S&&(k.shape(e=>w(e,r),.001*r),S=r),x[e]=k.sound(w("voicing",t),w("breath",t),w("hiss",t))}return px(x,32e3)}(d,(r="visitor",s=d4(l=f+1e3*py.indexOf(r)),a={...f>49?{source:d8(pk,s("source")),hertz:pM(45,420,s("pitch")**2),tract:pM(.6,1.7,s("tract")),tempo:pM(.6,1.2,s("pace")),airy:pM(0,.6,s("breath")),lilt:pM(0,.4,s("lilt")),unsteady:0}:({visitor:()=>{let e;return{source:"throat",hertz:pM(124,108,e=Math.min(1,(f-1)/39)),tract:1,tempo:pM(1,.82,e),airy:pM(.55,.8,e),lilt:1,unsteady:1}},building:()=>{let e;return{source:"throat",hertz:pM(105,190,e=s("pitch")),tract:pM(.97,1.14,e),tempo:pM(.86,.98,s("pace")),airy:.1,lilt:pM(.45,.8,s("lilt")),unsteady:.3}},somewhere:()=>((e,t)=>{let{hertz:r,tract:a}=pS[d8(pR,t("throat"))],l=t("pitch");return{source:e>=24&&.25>t("whisper")?"whisper":"throat",hertz:pM(r[0],r[1],l),tract:pM(a[0],a[1],l),tempo:pM(.78,1.05,t("pace")),airy:pM(.1,.5,t("breath")),lilt:pM(.5,1,t("lilt")),unsteady:1}})(f,s)})[r](),piped:false,seed:l})),n=!0===d.chime?function(e){let t=new Float32Array(Math.round((.42*m7.length+.38+.35)*32e3));for(let[r,a]of m7.entries()){let l=a*e/150,s=Math.round(.42*r*32e3);for(let e=s;e<t.length;e+=1){let r=(e-s)/32e3,a=2*Math.PI*l*r,o=Math.sin(a)+.3*Math.sin(2.76*a);t[e]=(t[e]??0)+.5*o*Math.exp(-r/(.38/3))}}return t}(a.hertz):new Float32Array(0),(i=new Float32Array(n.length+o.length)).set(n.map(e=>.5*e),0),i.set(o,n.length),a.piped?px(function(e){let t=new Float32Array(e.length+Math.round(14400)),r=m8(380,32e3),a=m8(3200,32e3),l=[0,0],s=[0,0],o=e.map(e=>{let t=e;for(let e of[0,1])l[e]=(l[e]??0)+r*(t-(l[e]??0)),t-=l[e]??0,s[e]=(s[e]??0)+a*(t-(s[e]??0)),t=s[e]??0;return t}),n=0;for(let e of o)n=Math.max(n,Math.abs(e));if(0===n)return t;for(let[e,r]of o.entries()){let a=Math.tanh(2.2*r/n);for(let[r,l]of(t[e]=(t[e]??0)+a,m6)){let s=e+Math.round(32e3*r);t[s]=(t[s]??0)+l*a}}return t}(i),32e3):i),32e3)},{footfall:e=>{eA.cue(e)},body:(e,t)=>{let{sound:r,scale:a}=function(e){if("eye"in e)return{sound:dV,scale:1};let{sound:t}=iQ(e.n);return{sound:t,...(0,g.O)(e,"scale")}}(t);for(let l of(eA.setPlace(r,a),e)){let e=function(e,t){if("say"===e.cue)return null;if("step"===e.cue){let{strength:r,ground:a}=e;return{kind:"step",strength:r,footing:a??t.footing}}if("rung"===e.cue)return{kind:"rung",...(0,g.O)(e,"limb"),ladder:"wood"};if("splash"===e.cue)return{kind:"splash",...(0,g.O)(e,"strength")};if("landing"===e.cue){let{speed:t}=e;return{kind:"landing",speed:t}}return{kind:e.cue}}(l,r);if(null!==e&&eA.cue(e),"say"!==l.cue)continue;let{moment:a}=l;eI("shrink"===a&&eN?"second-shrink":a,t),("first-shrink"===a||"shrink"===a)&&(eN="first-shrink"===a)}},outside:(e,t)=>{let r=performance.now();if(r-eT<50)return;eT=r;let{seconds:a}=l9(t);eA.setOutside(function(e,t,r){if("eye"in t){let{eye:a,yaw:l}=t;return dq(e,{at:[a[0],a[2]],gaze:l},r)}return t.n>4?null:function({layers:e},{floorsBelow:t}){let r,a=t>0?.25*.5**(t-1)*Math.hypot(e.hum.leftEar,e.hum.rightEar):0;return{layers:{...{roar:(r=()=>dH(0))("roar"),hiss:r(),fizz:r(),wash:r(),wind:r(),buffet:r(),hum:r(),under:r()},hum:dH(a/Math.SQRT2)},muffle:50,humMuffle:t>0?2e4:50}}(dq(e,{at:dZ,gaze:0},r),{floorsBelow:t.n-1})}(dX,e,a),a)},rooms:(e,t,r)=>{let a=r/1e3;for(let[e,t]of ez)a-t>60&&ez.delete(e);for(let{room:r,cue:l,source:s,loudness:o,sinceEpoch:n}of e){if(r.n!==t.n)continue;let e=`${(0,H.h)(r)}/${l}/${String(n)}`;if(ez.has(e))continue;ez.set(e,n);let i={u:Number(r.x-t.x)+s[0],v:Number(r.y-t.y)+s[2]};eA.cue({kind:l,seed:pO(e),from:dm(t,t.yaw,i),loud:o},Math.max(0,a-n))}},dispose:()=>{t.removeEventListener("pointerdown",eE),globalThis.removeEventListener("keydown",eE),eA.dispose()}}),e6=null===e4?null:(z=e4.footfall,eF=new Map,eD=null,e_=0,eG=1e3,eC=0,eW=0,eq=null,eU=pI,ej=pI,eK=pI,eY=pI,eX=!0,eV=null,eZ=0,eQ=()=>{let e=eD;eD=null,e?.close(),eF.clear(),eV=null},eJ=()=>{eQ(),e_=performance.now()+eG,eG=Math.min(2*eG,3e4)},e0=()=>{document.hidden&&eQ()},document.addEventListener("visibilitychange",e0),globalThis.addEventListener("pagehide",eQ),{leave:eQ,view:(e,t=pI)=>{(eK!==e||eY!==t)&&(eX=!0),eK=e,eY=t},move:e=>{let t=ur(e.pose);if(t.n<pE.u){null!==eD&&eQ();return}if(eq?.n!==t.n&&t.n<pE.J&&eF.clear(),eq=t,document.hidden)return;let r=performance.now();if(null===eD){r>=e_&&(e=>{try{let t=new WebSocket(`${pA.f.replace(/^http/,"ws")}${pE.w.path}`);eD=t,eC=e,eW=e,t.addEventListener("close",()=>{eD===t&&eJ()}),t.addEventListener("message",({data:e})=>{if(eD!==t||"string"!=typeof e)return;if(e===pE.w.pong){eW=performance.now(),eG=1e3;return}let{id:r,pose:a,step:l}=pE.i.parse(JSON.parse(e)),s=null===a?void 0:eU.get(a.room)??ej.get(a.room);if(null===a||void 0===s)return void eF.delete(r);let o={...s,...a};if(eU.has(a.room)?eF.set(r,function(e,t,r){let a={from:t,to:t,receivedAt:r,strideSwing:0};if(e?.to.n!==t.n)return a;let l=pN(e,r),s=Number(l.x-t.x)+l.u,o=Number(l.y-t.y)+l.v,n=Math.hypot(s-t.u,o-t.v)/t.scale;return n>.25?a:{from:{...l,u:s,v:o},to:t,receivedAt:r,strideSwing:(0,L.Y)(n/.035)}}(eF.get(r),o,performance.now())):eF.delete(r),void 0!==l&&null!==eq){let e=function(e,t,r,a){let l=t.n!==e.n;if(Math.min(t.n,e.n)<pE.u||Math.abs(t.n-e.n)>1||!l&&e.n<pE.J)return null;let{origin:[s,o,n],roomSide:i}=(0,rR.N)(e,t),f=s+t.u*i,u=n+t.v*i,c=dm(e,e.yaw,{u:f,v:u}),h=o-e.eyeAbove,d=l?Math.hypot(c.roomsAway,h):c.roomsAway;if(d>=3)return null;let m=(f-e.u)*Math.cos(e.yaw)+(u-e.v)*Math.sin(e.yaw),p=Math.sin(e.elevation),v=Math.cos(e.elevation),{footing:g}=iQ(t.n).sound;return{kind:"footfall",strength:r,footing:g,scale:t.scale*i,seed:pz(a),from:{...c,roomsAway:d},loud:l?.32:.55,spatial:{position:[c.rightward*c.roomsAway,h*v-m*p,-m*v-h*p],muffled:l}}}(eq,o,l.strength,`${r}/${String(l.count)}`);null!==e&&z(e)}})}catch{eJ()}})(r);return}if(r-eW>2e4)return void eJ();if(eD.readyState!==WebSocket.OPEN)return;r-eC>=1e4&&(eD.send(pE.w.ping),eC=r);let{n:a,u:l,v:s,yaw:o,eyeAbove:n,scale:i}=t,f=e.cues.find(e=>"step"===e.cue)?.strength,u=(0,H.h)(t),c=eX||u!==eV?.room;if(!c&&void 0===f&&(a<pE.J||r-eZ<100||eV?.u===l&&eV.v===s&&eV.yaw===o&&eV.eyeAbove===n&&eV.scale===i))return;let h={pose:{room:u,u:l,v:s,yaw:o,eyeAbove:n,scale:i},step:f};c&&(eU=function({n:e,x:t,y:r},a,l){let s=new Map;if(e<pE.J)return s;for(let[e,t]of[...a,...l??[]])t.n>=pE.J&&s.set(e,t);return pT(s,{n:e,x:t,y:r},3),s}(t,eK,eY),ej=function(e,t){let r=new Map;if(e.n<pE.u)return r;for(let a of(e.n>pE.u&&pT(r,(0,f9.m)(e),2),e.n<Y.L&&pT(r,{n:e.n+1,x:2n*e.x,y:2n*e.y},6,2),t.keys()))r.delete(a);return r}(t,eU),h.watch=[...eU.keys()],h.listen=[...ej.keys()],eX=!1),eD.send(JSON.stringify(h)),eV=h.pose,eZ=r},positions:e=>(function*(e,t,r){for(let a of e)a.to.n===t&&(yield pN(a,r))})(eF.values(),e,performance.now()),draw:(e,t,r)=>{let a=[],l=performance.now();for(let s of eF.values())e.has(s.to.room)&&t.has(s.to.n)&&a.push(...function(e,t,r){var a;let l=pN(e,t),{u:s,v:o,eyeAbove:n,scale:i,yaw:f}=l,u=(0,L.Y)(2-(t-e.receivedAt)/100),c=Math.sin(6*r)*e.strideSwing*u;return a=[s,n-.32*i,o],fI(l,a,f,.35*i,{arms:[{...fN,armSwing:-.5*c},{...fN,armSwing:.5*c}],stride:.19*c,bowed:.02+.012*Math.sin(2*r),headTurn:.04*Math.sin(r)},fD)}(s,l,r));return a},dispose:()=>{document.removeEventListener("visibilitychange",e0),globalThis.removeEventListener("pagehide",eQ),eQ()}}),e8=(e2=new Map,e1=new Set,e=>{let t=(0,H.h)(e),r=e2.get(t);if(void 0!==r)return r;if(!e1.has(t)){e1.add(t);let{n:r,x:a,y:l}=e;(0,p.k)(v.f,r,a,l).then(e=>{let s;e2.set(t,e&&(s={n:r,x:a,y:l},{quarter:e,shelf:(0,q.o)(X,s,e),shrinkLook:Z(s)}))}).catch(f)}return null}),e7=null!==e5&&a,e9=()=>(function(e,{hatch:t,fell:r=e},a,l,s){let o=e,n={hatch:t,fell:r},i=!1,f=null,u=null,c=0,h=0;return(e,t,r,d=!1)=>{c+=r;let{n:m,x:p,y:v}=e;if(d&&(o=m,i=!0),!t)return;if(m===o+1)o=m,n={hatch:{x:p,y:v},fell:m};else if(m!==o)return void s(Error(`Floor ${String(m)} was not landed on from ${String(o)}`));let g=(({n:e,x:t,y:r,u:a,v:l,yaw:s,elevation:o})=>({n:e,x:t,y:r,u:a,v:l,yaw:s,elevation:o}))(e),b=null!==u&&!r_(g,u);if(u=g,null!==f&&(r_(g,f)||rD(g,f)&&b&&c<.5))return;f=g,c=0;let w=h+=1,{fell:x,...y}=n;a({...y,...x===m?{}:{fell:x},at:g}).then(e=>{w===h&&(l(e,i),i=!1)}).catch(s)}})(r.n,s,async e=>(0,m.o)(v.f,e),rq,f),te=e7&&null===l?e9():null,tt=null===l||null===e5?null:("asleep"===l?function(e,t){let{land:r,wake:a}=e;return t6(tf(r,a.at,{yaw:a.seaward,elevation:0},t),{track:tS(e),playedFor:0,into:"island"},{asleep:!0,ladderGone:!1,sawCube:!1,gazeHeld:0})}:function(e,t){let r=tS(e);return((e,{land:t},r,a)=>{let l=t8(e,1,t,r);return{roamer:l,scene:null,asleep:!1,ladderGone:a,sawCube:a,gazeHeld:0,shot:tk(l),cues:ef,entered:!1}})(tp(r,r.runs),e,t,!1)})(tT,l9(Date.now()).seconds),tr=null===tt,ta=+(null===tt),tl=[],ts=!1,to=e=>{e instanceof KeyboardEvent&&e.code===hN||(ts=!0)};tt?.asleep===!0&&(globalThis.addEventListener("keydown",to),t.addEventListener("pointerdown",to,{once:!0}));let td=eu(r),tg="unseen",tR=null,tO=0,tL=(e,t,r)=>{i(e.n),c(r?.at==="sign"&&null!==t?t.kind:null),h(r?.at==="door")},tA=(e,r)=>{let{n:a,x:l,y:s}=e;M({room:{n:a,x:l,y:s},sign:r}),document.pointerLockElement===t&&document.exitPointerLock()},tE=()=>{i(null),c(null),h(!1)},tz=function({reach:e,unreach:t,offer:r}){let a=rC,l=null,s=!1;return{now:()=>a,onFrame:(a,o,n)=>{if(s)t();else{let t=n(a),s=rS(a,{shelf:null,sign:t});e(a,t,s),null!==l&&s?.at==="sign"&&null!==t&&r(a,t)}return l?.resolve(),l=null,{pose:a,taken:null,moving:[]}},install:({ready:e,setPose:t,setEye:r,adapter:o},n)=>{Object.assign(globalThis,{__cubePlay:{ready:e,setPose:async(...e)=>(s=!1,t(...e)),setEye:async(...e)=>(s=!0,r(...e)),setPill:async e=>{n(e),await pL(),await pL()},adapter:o,setClock:e=>{a=e},press:async()=>(l??=Promise.withResolvers()).promise}})}}}({reach:tL,unreach:tE,offer:tA}),tN=()=>null===e5?tz.now():Date.now(),tG={...V,beyond:e=>(0,O.T)(e,tN())},{isDoor:tC}=tG,tW=(e,t,r)=>rS(e,{shelf:t?.shelf??null,sign:r,isDoor:tC}),tP=(e,t)=>{let{pose:r,door:a}=e;e6?.move(e),ta=fr(ta,r,t);let l={pose:r,ladderGone:tr,taken:(({pill:e})=>e)(e),moving:function({pose:e,act:t}){return t?.act==="taking"?function(e,t){let r,a,l,{n:s,x:o,y:n,scale:i}=e,f={n:s,x:o,y:n},{from:u,to:c,gone:h,pinch:d,wristTurn:m,holds:p}=eg(t),v=(0,q.f)(t.shelf),g=ed(e),[b,w]=[ru(u,g,v.centre,i),ru(c,g,v.centre,i)],x=rf(b.pill,w.pill,h),y=rf(b.arm,w.arm,h),k=(0,ei.Z)((0,en.T)(x,y)),M=rf(b.palm,w.palm,h),S=(r=(0,ei.Z)((0,en.T)(M,(0,t_.F)(k,(0,eo.Y)(M,k)))),(0,en.X)((0,t_.F)(r,Math.cos(m)),(0,t_.F)((0,eh.t)(k,r),Math.sin(m)))),R=[k,(0,eh.t)(k,S),S],O=(0,en.T)(x,(0,t_.F)(tV(R,ro),.002*i)),L=Math.hypot(...(0,en.T)(O,y))/(.002*i),E=t1(O,R,i,f,{...(a=(e,t)=>e*(1-d)+t*d,{curls:[(l=e=>tB.curls[e].map((t,r)=>a(t,t$.curls[e][r]??t)))(0),l(1),l(2),l(3),l(4)],oppose:a(tB.oppose,t$.oppose),sleeve:a(tB.sleeve,t$.sleeve)}),sleeve:L});if(!p)return E;let z=tV(R,rn),T=(0,t_.F)(v.axis,0>(0,eo.Y)(v.axis,z)?-1:1),N="shelf"===u?A(h,0,.35):"shelf"===c?1-A(h,.65,1):1;return[...E,...(0,rt.x)(x,(0,ei.Z)(rf(T,z,N)),1,f)]}(e,t):t?.act==="shrinking"?function(e,t,r){let{handsUp:a,turned:l}=K(t,r);if(a<=0)return[];let{n:s,x:o,y:n,scale:i}=e,{eye:f,ahead:u,right:c,up:h}=ed(e),[d,m,p]=rc;return[1,-1].flatMap(e=>{let t=[u,(0,t_.F)(c,e),h],r=(0,en.X)(f,(0,t_.F)(tV(t,[d,m,p-(1-a)*.09]),i)),v=(0,ei.Z)(tV(t,[.9,-.3,.45])),g=t[1],b=(0,ei.Z)((0,en.X)(g,(0,t_.F)(v,-(0,eo.Y)(g,v)))),w=(0,eh.t)(v,b),x=0>(0,eo.Y)(w,u)?w:(0,t_.F)(w,-1),y=l*Math.PI,[k,M]=[Math.cos(y),Math.sin(y)];return t1(r,[v,(0,en.X)((0,t_.F)(b,k),(0,t_.F)(x,M)),(0,en.X)((0,t_.F)(x,k),(0,t_.F)(b,-M))],i,{n:s,x:o,y:n},tB)})}(e,t.shrinkLook,t.actFor):[]}(e),door:null===a?null:I(a)};return 1===r.n?{...l,lens:fa(ta)}:l},tH=function(t,{start:r,others:a,copy:l,bought:s,onFrame:o,onHeard:n,now:i,onError:f,onUnsupported:u}){var c;let h,d,m,p,g,b,w,x,y,M,S,A,E,z,T,N=r,I=null,F=[],D=null,_=null,G=[],C=null,W=null,P=null,q=null,U=null,B={},$={},j=!1,K=null,X=(0,lj.A)(()=>K),V=0,Z=()=>null!==D&&null!==(0,O.T)(D,i()),Q=e=>`${(0,H.h)(e)}#${String(V)}#${null===D?"":`${(0,H.h)(D)}${String(D.isEast)}${Z()?">":""}`}`,J=null,ee="",et=null,er=null,ea=0,el=performance.now(),es=!1,eo=Promise.withResolvers(),{hinted:en,...ei}=(h="high",d=null,m="high",globalThis.addEventListener("keydown",p=({code:e,repeat:t,ctrlKey:r,metaKey:a})=>{e!==hN||t||r||a||(h=hT[h],d=performance.now())}),{ratioFor:e=>{let t,r;return t=m=e?h:"high",r=globalThis.devicePixelRatio,hz[t]*r},detail:()=>hz[m],hinted:e=>{let t;return null!==d&&performance.now()-d<2e3?(t=h,`quality-${t}`):e},dispose:()=>{globalThis.removeEventListener("keydown",p)}}),ef=function({copy:e,bought:t,onError:r,renderer:a}){let l=null,s=null,o=Promise.resolve(),n=async(r,o,n)=>{let i=ue((0,O.V)(n)),f=await hk(i,e,t(),null,n),u=f.faces(null),c=ua([u]);await Promise.all([a()?.prepare(c,o.n),a()?.prepare([n.n])]),s===r&&(a()?.uploadBeyond(u,o.n),l={key:r,way:o,far:n,mesh:f,floors:new Set(c)})};return{through:({door:e,leaf:t,at:a,frame:i,mesh:f,epochMs:u,others:c,seconds:h,...d})=>{if(e?.n!==i.n)return null;let m=(0,O.b)(e,a),p=(0,O.T)(m,u);if(null===p)return null;let v=`${hM(m)}>${hM(p)}`;if(l?.key!==v&&s!==v&&(s=v,o=n(v,m,p).catch(r)),null===l||hM(l.way)!==hM(m))return null;let g=(0,O.G)(i,m,l.far),{mesh:b,floors:w}=l,{rooms:x}=b,y=c?.draw(x,w,h)??[];return{rooms:x,moving:0===y.length?null:b.stood(y),seen:function({from:e,to:t,turn:r},{viewProjection:a,eye:l}){let s=Math.cos(r),o=Math.sin(r),n=t.u-(s*e.u-o*e.v),i=t.v-(o*e.u+s*e.v),f=Float32Array.of(s,0,o,0,0,1,0,0,-o,0,s,0,n,0,i,1),[u,c,h]=l,d=[u-n,c,h-i];return{viewProjection:(0,sr.F)(a,f),eye:[s*d[0]+o*d[2],c,-o*d[0]+s*d[2]]}}(g,d),opening:function({u:e,v:t},{isEast:r,toward:a}){let l=(k.z.to-k.z.from)/2,s=a*R.e,o=(a,l)=>r?[e+s,l,t+a]:[e+a,l,t+s],{height:n}=k.z,[i,f,u,c]=[o(-l,0),o(l,0),o(l,n),o(-l,n)],h=[i,f,u,i,u,c].flat();if(18!==h.length)throw Error("A doorway opening is two triangles");return Float32Array.from(h)}(g.to,m),door:f.stood([...(0,R.g)(e),...t])}},settled:async()=>o}}({copy:l,bought:s,onError:f,renderer:()=>es?null:K}),eu=(c=v.f.seed,g=`${c} ${(0,hR.v)((0,Y.k)(c))}`,b=new Map,w=new Set,x=null,y=!0,M=(0,ag.L)("cube-portals-near",e=>{e.createObjectStore(hO,{keyPath:["world","reach","n","x","y"]})}).then(e=>(e?.addEventListener("versionchange",()=>{e.close()}),e)),S=async()=>y?M:void 0,A=()=>{y=!1},E=async e=>{let t=await S();if(void 0===t)return;let r=t.transaction(hO,"readonly").objectStore(hO);return(0,ag.r)(r.get((e=>{let{x:t,y:r}=hE(e);return[g,5,e.n,t,r]})(e)))},z=async(e,t)=>{let r=await S();if(void 0===r)return;let a=r.transaction(hO,"readwrite").objectStore(hO),{n:l}=e,s={world:g,reach:5,n:l,...hE(e),wall:null===t?null:(({isEast:e,...t})=>({...hE(t),isEast:e}))(t)};a.put(s),await (0,ag.j)(a.transaction)},T=async t=>{let r=await E(t).catch(A);if(void 0===r){let r;return void(x??=((r=e.r(123567)(Worker,{type:"module"})).addEventListener("message",e=>{let t=e.data;"failed"in t?f(Error(`portal search: ${t.failed}`)):(b.set((0,H.h)(t.room),t.wall),z(t.room,t.wall).catch(A))}),r.addEventListener("error",e=>{f(Error(`portal search: ${e.message}`))}),r)).postMessage({room:t,seed:c,reach:5},[])}let{wall:a}=hA.parse(r);b.set((0,H.h)(t),null===a?null:(({n:e},{x:t,y:r,isEast:a})=>({n:e,x:BigInt(t),y:BigInt(r),isEast:a}))(t,a))},{near:e=>{let t=(0,H.h)(e);return b.has(t)||w.has(t)||(w.add(t),T(e).catch(e=>{f((0,rh.a)(e))})),b.get(t)},dispose:()=>{x?.terminate()}}),ec=()=>null===I?"":(0,H.h)(I.room),eh=async(e,t,r)=>{let a=await hk(e,l,s(),r,null,Z()),o=ec(),n=a.faces(I),i=[...ua([n,...a.boards.map(e=>e.scenery)]),e.n];await Promise.all([K?.prepare(i),1===e.n?K?.prepareOutside():null]),es||null===K||(K.upload(n),et=null,ee=o,J={key:t,pose:e,mesh:a,lenses:new Set(i)})},ed=e=>{let t=Q(e);if(er?.key!==t){let r=eh(e,t,D);r.catch(f),er={key:t,done:r}}return er},em=()=>{if(null===K)return;let e=P??W,r=null===e?ur(N):ut;if(J?.key!==Q(r)&&ed(r),null===J||!function(e,t){if(e.n===t.n){let r=BigInt(oc),a=e=>e<=r&&e>=-r;return a(t.x-e.x)&&a(t.y-e.y)}let[r,a]=e.n<t.n?[e,t]:[t,e];return a.n-r.n==1&&(0,H.h)((0,f9.m)(a))===(0,H.h)(r)}(J.pose,r))return;let l=1===J.pose.n;if(null!==e&&!l)return;ec()!==ee&&(K.upload(J.mesh.faces(I)),ee=ec());let{lenses:s,mesh:o}=J,f=i(),u=l9(f),{seconds:c}=u,h=o.plaques(f);h.key!==et&&(K.uploadBoards([...o.boards,...h.boards]),et=h.key);let{quads:d,heard:m}=function({settings:e},t,r){let a=[],l=[];for(let s of e){let{room:e}=s,o=function(e,t,r,a){let l=(({hour:e,seconds:t})=>3600*e+t)(r),s=f7.flatMap(r=>{let s=function(e,t,r,a){let l=f5(e,t),s=Math.floor(a/fW[r].every+l.rolled.phase),o=l.beats[r];o.beat!==s&&(o.beat=s,o.plan=function({rolled:e},t,r,a,l){let{every:s,chance:o}=fW[a];if(e.live.at({pace:f2[a],beat:l})>=o)return null;let n=function(e,t,r,a){let{rolled:l}=f5(e,t);return(e,t=0)=>l.draw.at({pace:f2[r],beat:a,turn:t}).at(e)}(t,r,a,l),i=function(e,t,r,a){let l=fU.filter(t=>fH[t].pace===e).filter(e=>(function(e,t){let{needs:r}=fq(e);return void 0===r||fP[r](t)})(e,t)).map(e=>({kind:e,weight:function(e,t){let{weight:r,since:a=1}=fq(e);if(t<a)return 0;let[l,s]=r;return(0,L.h)(l,s,Math.min(1,(t-a)/(Y.L-a)))}(e,r)})),s=a*l.reduce((e,{weight:t})=>e+t,0);for(let{kind:e,weight:t}of l)if((s-=t)<0)return e;return null}(a,t,r,n("kind"));if(null===i)return null;let f=function(e,t){let[r,a]=fq(e).lastsFor;return(0,L.h)(r,a,t)}(i,n("lasts"));return{kind:i,lastsFor:f,sinceEpoch:(l-e.phase)*s+n("start")*(s-f),chance:n}}(l,e,t,r,s));let{plan:n}=o;return null!==n&&a>=n.sinceEpoch&&a<n.sinceEpoch+n.lastsFor?n:null}(e,t,r,l);if(null===s)return[];let{kind:o,sinceEpoch:n,lastsFor:i,chance:f}=s;return[f8[o]({setting:e,n:t,sinceEpoch:n,lastsFor:i,age:l-n,chance:f,portalNear:a})].filter(e=>e!==fE)}),[o,...n]=s;return void 0===o?fE:0===n.length?o:{quads:s.flatMap(({quads:e})=>e),sounds:s.flatMap(({sounds:e})=>e)}}(s,e.n,t,r);for(let t of(a.push(...o.quads),o.sounds))l.push({...t,room:e})}return{quads:a,heard:l}}(o,u,eu.near);n(m,e?.outside??N);let p=o.leaf(D),v=a?.draw(o.rooms,s,c)??[],g=[...F,...p,...G,...d,...h.cords].filter(({room:e})=>s.has(e.n)),b=g.length>0||v.length>0;(b||j)&&(K.uploadMoving(o.stood(g),o.stood(v)),j=b);let{width:w,height:x}=t,{eye:y,side:M}=null===e?(0,rR._)(J.pose,r):{eye:e$(e.outside.eye),side:1},S=M*r.scale,R=r.n-Math.log2(r.scale),O=l&&(null!==e||1===r.n),A={viewProjection:od(null===e?r:(({yaw:e,elevation:t})=>({yaw:(0,eP.r)(e),elevation:t}))(e.outside),y,w/x,S,O?{roll:e?.outside.roll,far:om}:{}),eye:y},E={...A,door:D,leaf:p,at:r,frame:J.pose,mesh:o},z=null===e?ef.through({...E,epochMs:f,others:a,seconds:c}):null;a?.view(o.rooms,z?.rooms),K.draw({...A,through:z,clear:function(e,t){let r=Math.floor(t),a=t-r,l=e(r);if(0===a)return l;let s=e(r+1);return[l[0]+(s[0]-l[0])*a,l[1]+(s[1]-l[1])*a,l[2]+(s[2]-l[2])*a]}(e=>iQ(e).air,R),detail:ei.detail(),waking:null!==e,lens:e?.lens??(O?U??q:null)??(s.has(r.n)?r.n:J.pose.n),outdoors:O?{...null===e?(({viewProjection:e,eye:t})=>({viewProjection:(0,sr.F)(e,op),eye:eB(t)}))(A):(({eye:e,yaw:t,elevation:r,roll:a},l)=>({viewProjection:od({yaw:t,elevation:r},e,l,k.F,{roll:a,far:sn.q}),eye:e}))(e.outside,w/x),...null===P?B:$}:null,...u}),eo.resolve()},ep=()=>{let e=ei.ratioFor(null!==P||null!==W||1===ur(N).n),r=Math.max(1,Math.round(t.clientWidth*e)),a=Math.max(1,Math.round(t.clientHeight*e));t.width!==r&&(t.width=r),t.height!==a&&(t.height=a)},ev=e=>{let t=Math.min((e-el)/1e3,.1);el=e;let{outside:r,lens:a,ladderGone:l,...s}=o(N,t,J?.mesh.signOf??h3);({pose:N,taken:I,moving:F}=s),D=s.door??_,I??=C,B={ladderGone:l},q=a??null,W=void 0===r?null:{outside:r,lens:a??ft},ep(),em(),ea=requestAnimationFrame(ev)};(async()=>{let e=await h1(t,fe,f);es?e?.dispose():null===e?u():(K=e,X.settle(K),ea=requestAnimationFrame(ev))})().catch(e=>{f((0,rh.a)(e))});let eg=async e=>{await ed(e).done,ep(),em(),await ef.settled(),em(),await K?.drawn()};return{ready:async()=>eo.promise,setPose:async(e,{moving:t=[],lens:r=null,taken:a=null,door:l=null}={})=>{await eo.promise,N=e,_=l,D=l,G=t,C=a,I=a,P=null,U=r,await eg(ur(e))},setEye:async(e,t=ft,{moving:r=[],...a}={})=>{await eo.promise,P={outside:e,lens:t},G=r,$=a,U=null,await eg(ut)},here:()=>{if(null!==P||null!==W||null===J)return null;let e=2*Math.atan(Math.tan(ou/2)*(t.width/t.height)),r=oc*N.scale;return{pose:N,across:e,reach:r,opened:D,epochMs:i(),walkers:a?.positions}},adapter:()=>K?.adapter??"none",...X.timed,hinted:en,refresh:()=>{V+=1},dispose:()=>{es=!0,cancelAnimationFrame(ea),ei.dispose(),eu.dispose(),K?.dispose()}}}(t,{others:e6,start:r,...n,onFrame:null===e5?tz.onFrame:(e,t,r)=>{var a,l,s;let o=e5.read(),n=E()?er:o;if(null!==tt){let r=((e,t,r)=>{let{seconds:a}=l9(tN()),l=function(e,t,r,a,l,s){let{scene:o,roamer:n,ladderGone:i,asleep:f,sawCube:u,gazeHeld:c}=e;if(f&&!s)return{...e,cues:ef};let h={asleep:!1,ladderGone:i,sawCube:u,gazeHeld:0};if(null!==o){let{track:e,playedFor:t,into:s}=o,i=t+r,f=tp(e,i),u=(({cues:e,runs:t},r,a)=>e.filter(([e])=>e>=r&&(e<a||a>=t)).map(([,e])=>e))(e,t,i).map(e=>(function(e,{x:t,y:r,z:a},l,s,o){return"step"!==e.cue||void 0!==e.ground?e:r-s.height(t,a)>(tn+.3)*l?e:{...e,ground:th(s.level(t,a,o)-s.height(t,a))}})(e,f,n.scale,l.land,a)),c=i>=e.runs;return{roamer:c?{...n,...tM(f),strode:0,paces:0,stroke:0,cues:u}:n,scene:c?null:{...o,playedFor:i},...h,shot:f,cues:u,entered:c&&"island"!==s}}let d={...e,...h,entered:!1};if(t.use&&re(d,l,a)){var m,p,v;let e,t,r;return t6(n,{track:(m=tk(n),e=tp(p=function({land:e,ladder:t,arrival:r,cube:a}){let{foot:l,top:s,rungs:o}=t,{yaw:n,far:i}=tw([l[0],l[2]],[s[0],s[2]]),[f,u]=[Math.cos(n),Math.sin(n)],c=[l[0]-.5*f,l[2]-.5*u],h=o.map((e,t)=>{let r=e+1.5,a=Math.min((r-s[1])/(s[1]-l[1])*i-.2,-.1),o=t%2==0?1:-1;return{mark:.5+.56*(t+1),x:s[0]+a*f-.035*o*u,y:r,z:s[2]+a*u+.035*o*f,roll:.025*o}}),d=.5+.56*(o.length+1),m=n+.87*(Math.sign(tb(tw([l[0],l[2]],tx(a)).yaw,n)-n)||1),[p,v,g]=r;return tv([{mark:0,x:c[0],y:e.height(...c)+tn,z:c[1],yaw:n,elevation:0,roll:0,...ty},{mark:.5,yaw:n,elevation:.3,exposure:1},...h,{mark:.5+(d-.5)*.7,yaw:m},{mark:d-1.12,elevation:.2},{mark:d,x:s[0]-.1*f,y:s[1]+tn-.12,z:s[2]-.1*u,yaw:n,elevation:0,roll:0,exposure:1},{mark:d+1.5,x:p,y:v,z:g,yaw:n,elevation:0},{mark:d+2.3}],[...o.flatMap((e,t)=>{let r=.5+.56*t;return[[r+.196,{cue:"rung",limb:"hand"}],[r+.85*.56,{cue:"rung",limb:"foot"}]]}),[d-.1,{cue:"step",strength:.5}],[d+.9,{cue:"step",strength:.4}]])}(l),0),t=tb(m.yaw,e.yaw),v=tv([{mark:0,...m,yaw:t},{mark:.8,...e}]),r=v.runs,{...tm(e=>{let t;return[...v[e],...(t=p[e],t.map(([e,...t])=>[e+r,...t]))]}),runs:r+p.runs,cues:[...v.cues,...p.cues.map(([e,t])=>[e+r,t])]}),playedFor:0,into:"cube"},h)}let g=function(e,t,r,a,l){let{scale:s,eye:[o,n,i],paces:f}=e,u=ea(e,t,r),c=(e,t)=>l.level(e,t,a)-l.height(e,t),h=t.running?.7:.28,d=(0,L.h)(h,.7*.32,(0,L.k)((0,L.C)(c(o,i),0,1.3*s)))*eH.G*s,m=.7*eH.G*s,[p,v]=el(t,u.yaw,d*r),[g,b]=function(e,t,r,a){let l=[e,t];for(let e of[0,1])for(let{min:[e,,t],max:[s,,o]}of r){let[r,n]=l,i=Math.min(s,Math.max(e,r)),f=Math.min(o,Math.max(t,n)),[u,c]=[r-i,n-f],h=Math.hypot(u,c);if(h>=a)continue;if(h>0){let e=a/h;l=[i+u*e,f+c*e];continue}let d=[[r-e,[e-a,n]],[s-r,[s+a,n]],[n-t,[r,t-a]],[o-n,[r,o+a]]],m=d[0];for(let e of d)e[0]<m[0]&&(m=e);[,l]=m}return l}(o+p,i+v,l.solids,.3*s),w=Math.hypot(g-o,b-i),x=tc(l,[g,n,b],a,s),y=e.stroke+(x?w/(1.5*s):0),k=tu(l,g,b,a,y,s),M=(0,L.h)(n,k,1-Math.exp(-r/.12)),S=e.strode+w,R=(x?1.5:ti*Q(t))*s,O=S>=R&&r>0,A=c(g,b),E=r>0?Math.min(1,w/r/m):0,z=x?{cue:"splash",strength:.25+.5*E}:A>.25*s?{cue:"splash",strength:(0,L.h)(.2,.7,E)}:{cue:"step",strength:E,ground:th(A)};return{...u,roll:0,scale:s,eye:[g,M,b],strode:O?S%R:S,paces:f+ +!!O,stroke:y,cues:O?[z]:ef}}(n,t,r,a,(({land:e,ladder:t},r)=>r?e:{...e,solids:[...e.solids,t.solid]})(l,i)),w=Math.hypot(b(g.yaw-n.yaw),g.elevation-n.elevation)<=.1*r?c+r:0,x=!u&&w>=.4&&function({eye:[e,t,r],yaw:a,elevation:l},{min:s,max:o}){let[n,i]=[Math.cos(a),Math.sin(a)],[f,u]=[Math.cos(l),Math.sin(l)];return[s[0],o[0]].every(a=>[s[1],o[1]].every(l=>[s[2],o[2]].every(s=>{let[o,c,h]=[a-e,l-t,s-r],d=o*n+h*i,m=d*f+c*u;return m>0&&Math.abs(-o*i+h*n)<=t4*m&&Math.abs(c*f-d*u)<=t4*m})))}(g,l.cube);return{...d,roamer:g,shot:tk(g),gazeHeld:w,sawCube:u||x,cues:x?[...g.cues,t9]:g.cues}}(e,t,r,a,tT,ts),{cues:s,shot:o,entered:n,asleep:i}=l;if(e4?.body(s,tM(o)),n){tt=null,tl=[];let e=tF(o);if(null!==tR){let{u:t,v:r,yaw:a,elevation:l}=e,s={...tR,pose:{...tR.pose,u:t,v:r,yaw:a,elevation:l}};return tR=null,s}return tr=!0,e7&&(te??=e9()),eu(e)}return null!==e.scene&&null===l.scene&&!l.ladderGone&&e7&&rU(),tt=l,tl=(({scene:e,shot:{x:t,y:r,z:a},roamer:{scale:l}},{ladder:s,cube:o})=>e?.into==="cube"&&t>o.max[0]?function(e,{foot:t,top:r,rungs:a},l){let[,s,o]=e,n=(0,eP.m)((0,t_.F)(e3,-1));return t5.flatMap((i,f)=>{var u,c;let h,d,m,p,v,[g]=a.filter((e,t)=>t%2===f).toSorted((e,t)=>Math.abs(e-s)-Math.abs(t-s)),b="left"===i?1:-1;if(void 0===g)return[];let w=(g-t[1])/(r[1]-t[1]),x=[t[0]+(r[0]-t[0])*w,g,t[2]+.11*b*l],y=[e[0],s-.22*l,o+.19*b*l];return Math.hypot(x[0]-y[0],x[1]-y[1])>.7*l?[]:(u=e$(x),c=e$(y),h=(0,ei.Z)((0,en.T)(u,c)),d=(0,ei.Z)((0,en.T)(n,(0,t_.F)(h,(0,eo.Y)(n,h)))),m="right"===i?(0,eh.t)(h,d):(0,eh.t)(d,h),p=[h,m,d],t1(v=(0,en.T)(u,(0,t_.F)(tV(p,tK),.002*l)),p,l,t3,{...tj,sleeve:Math.hypot(...(0,en.T)(v,c))/(.002*l)}))})}([t,r,a],s,l):[])(l,tT),tE(),w(null),x(!i&&null===l.scene),d(i?"wake":(({scene:e})=>e?.into==="sill"&&e.playedFor>=1)(l)?"gone":re(l,tT,a)?"climb":null),null})(tt,n,t);if(null===r){e6?.leave();let{shot:r}=tt;return ta=fr(ta,tD(r,tT),t),{pose:e,taken:null,moving:tl,outside:tM(r),lens:fa(ta,(({exposure:e,lids:t})=>({exposure:ft.exposure*e,eyelids:t}))(r)),ladderGone:tr}}return tP(td=r,t)}let i=e8(e),f=r(e),u=n.use&&tW(e,i,f)?.at==="sign"?f:null;td=function(e,t,r,a,l,s=null){var o,n,i;let f,u,{isDoor:c,beyond:h}=a,d={...e,door:(o=e.door,o?.shutAt!==null||void 0===c||c(o)?o:{...o,shutAt:o.openFor})},{pose:m,act:v,door:b}=d,w=t.use?rS(m,{shelf:l?.shelf??null,sign:s,isDoor:c}):null,x=function(e,t){let{pose:r,act:a,pill:l}=e;return null===l||a?.act==="taking"||null!==t&&function(e,t){let{eye:r,ahead:a}=ed(e),l=(0,ei.Z)((0,en.T)((0,q.f)(t).centre,r));return(0,eo.Y)(a,l)>.3153223623952687}(r,t.shelf)?e:{...e,pill:null}}(function(e,t,r,a,l,s){let{pose:o,act:n}=e;return n?.act==="taking"?ex({...e,act:n},t,r):n?.act==="shrinking"?function(e,t,r,a){let{pose:l,act:s}=e,{shrinkLook:o,actFor:n,yaw:i,elevation:f}=s,u=n+r,c=(({hands:e,glance:t})=>e+t>0?.4+e+t:0)(o),h=es(n<c?{...l,yaw:i,elevation:f}:l,ec(t),r,a),d=u<c?(({aside:e,toHands:t},r,a)=>({yaw:r+e,elevation:a+(-1-a)*t}))(K(o,u),i,f):(0,g.O)(h,"yaw","elevation"),{sayAt:m,moment:p}=o,v=2**-A(u,0,2),b=u>=Math.max(2,c);return{...e,pose:{...l,...d,scale:v,eyeAbove:.32*v},act:b?null:{...s,actFor:u},cues:n<m&&u>=m?[{cue:"say",moment:p}]:ef}}({...e,act:n},t,r,a):n?.act==="falling"?function(e,t,r,a){var l,s;let o,{pose:n,act:i}=e,f=i.actFor+r,u=es(n,ec(t),r,a);if(f>=rE){let e;return{...eu((e={...u,...i.to},{...(0,rR.o)(e),scale:1,eyeAbove:.32})),act:{act:"landing",actFor:0},cues:[{cue:"landing",speed:rA/.5},{cue:"say",moment:"landing"}]}}return{...e,pose:{...u,...(l=i.from,s=i.to,o=A(f,0,rL),{u:l.u+(s.u-l.u)*o,v:l.v+(s.v-l.v)*o}),eyeAbove:Math.max(-rR.S,.16*f-.4*f*f)+.32*n.scale},act:{...i,actFor:f},cues:ef}}({...e,act:n},t,r,a):null===n&&null!==t.goTo&&t.goTo>=1&&t.goTo<=Y.L?eu({...rF(t.goTo),...(0,g.O)(o,"yaw","elevation")}):null===n&&s?.at==="pill"&&null!==l?ex(function(e,t){let{pose:r}=e,{n:a,yaw:l,elevation:s,eyeAbove:o}=r,[,n]=(0,q.f)(t.shelf).centre,i=ep(r,t.shelf);return{...e,act:{act:"taking",stage:"reaching",actFor:0,asks:1===a,...t,yaw:l,elevation:s,aim:{yaw:y(l,i.yaw),elevation:Math.atan2(n-o,i.away)},from:"down",wristTurn:0},cues:ef}}(e,l),t,r):function(e,t,r,a,l){var s,o;let n,{pose:i,act:f}=e,u=es(i,t,r,a),c=(f?.actFor??0)+r,h=null!==f&&c<.5,d=h?{...u,eyeAbove:.32*(1-.3*Math.sin(Math.PI*Math.min(1,Math.max(0,c/.5))**.6))}:u,m=Math.hypot(Number(d.x-i.x)+d.u-i.u,Number(d.y-i.y)+d.v-i.v)/i.scale,v=e.strode+m,b=.15*Q(t),w=v>=b&&r>0,x=w?[{cue:"step",strength:Math.min(1,m/r/.7)}]:ef,y={...e,pose:d,strode:w?v%b:v};if(h)return{...y,act:{act:"landing",actFor:c},cues:x};if(d.scale<1&&null!==l&&(s=l.quarter,n=(0,p.H)(s),Math.abs(d.u-n.u)<rN&&Math.abs(d.v-n.v)<rN)){let e,t=(0,g.O)(d,"u","v");return{...y,act:{act:"falling",actFor:0,from:t,to:(o=l.quarter,e=(0,p.H)(o),{u:rI(t.u,e.u),v:rI(t.v,e.v)})},cues:[...x,{cue:"jump"}]}}return{...y,act:null,cues:x}}(e,t,r,a,l)}(d,t,r,{...a,ajar:b?.shutAt===null?I(b):null},l,w),l),k=function(e,t,r,a){if(null===r||void 0===a)return null;let l=(0,R.S)(r),s=[r,l].find(r=>_(t,(0,O.V)(r))&&_(e,(0,O.V)((0,R.S)(r)))),o=void 0===s?null:a(s);if(void 0===s||null===o)return null;let{n,x:i,y:f,isEast:u}=o;return{pose:(0,O.x)(t,s,o),door:{...r,n,x:i,y:f,isEast:u}}}(m,x.pose,x.door,h),M=null===k?x:{...x,...k},L=null===v&&null===M.act&&w?.at==="door"?w.door:null;return{...M,door:(n=M.door,i=M.pose,u=null!==(f=null===n?null:function(e,t,r){if(t.n!==e.n)return null;let a=e.openFor+r;if(null!==e.shutAt)return a-e.shutAt>=.9?null:{...e,openFor:a};let{u:l,v:s}=D(t,e),o=Math.hypot(l-t.u,s-t.v)>.48;return{...e,openFor:a,shutAt:o?a:null}}(n,i,r))&&null===f.shutAt,null===L||u&&(0,S.Q)(f,L)?f:L)}}({...td,pose:e},n,t,tG,i,f);let c=((e,{pose:t,door:r})=>null!==r&&t.n!==e.n)(e,td);c&&null===te&&(a=td.pose.n,globalThis.history.pushState(null,"",rB(a)));let h=(({n:e,x:t,y:r})=>1===e&&t===tI.x&&r===tI.y)(td.pose);h&&(td={...td,pose:{...td.pose,x:0n,y:0n,...tI.sill}});let{pose:m,cues:v}=td;e4?.body(v,m);let k=(({act:e})=>null===e)(td);n.goTo===m.n&&m.n!==e.n&&(e7=!1,te=null,l=m.n,globalThis.history.replaceState(null,"",rB(l)));let M=r(m),z=tW(m,i,M);tL(m,M,z),null!==u&&k&&tA(e,u),w((({act:e})=>e?.act==="taking"&&e.asks&&"inspecting"===e.stage&&e.actFor>=.7)(s=td)?"ask":(({act:e})=>null===e)(s)&&z?.at==="pill"?"take":null),x(!0);let T=m.n>=3&&!e5.shifted()&&tO<6;if(T&&(tO+=t),d(T?"run":null),"seen"===tg&&0===n.walk&&0===n.strafe&&(tg="free"),h&&"seen"!==tg){let e=(({u:e,v:t,eyeAbove:r,yaw:a,elevation:l})=>{let[s,o,n]=eB([e,r,t]);return{x:s,y:o,z:n,yaw:(0,eP.j)(a),elevation:l,roll:0,...ty}})(m),t=l9(tN()).seconds;if("unseen"===tg){let r;tR=td,tg="seen",r=m.scale,tt=t6(t8(e,r,tT.land,t),{track:function(e,t,{cube:r,ladder:a}){let l=r.max[0]+.25*t,s=e.y-.1*t,[o,n,i]=a.foot,{yaw:f,far:u}=tw([l,e.z],[o,i]),c={x:l,y:s,yaw:tb(f,e.yaw),elevation:Math.atan2(n-s,u)};return tv([{mark:0,...e,roll:0},{mark:.7,...c},{mark:1.9,...c},{mark:3.2,...(0,g.O)(e,"y","yaw","elevation"),x:r.max[0]-.5*t}],[[1.3,{cue:"say",moment:"wonder"}]])}(e,r,tT),playedFor:0,into:"sill"},t7)}else{let r;r=m.scale,tt=t6(t8(e,r,tT.land,t),{track:function(e,t,{land:r,cube:a}){let l=a.max[0]+.5*t,s=tn*t,o=r.height(l,e.z)+s,{y:n}=e,i=Math.sqrt(2*Math.max(0,n-o)/9.8),f=.2+i;return tv([{mark:0,...e,roll:0},{mark:.2,x:a.max[0]+.15*t,y:n},{mark:f,x:l,exposure:1,ease:"linear"},{mark:f,y:o,ease:"in"},{mark:f+.12,y:o-.3*s,ease:"out"},{mark:f+.55,y:o}],[[f,{cue:"landing",speed:9.8*i/eH.G}]])}(e,r,tT),playedFor:0,into:"island"},t7)}}return te?.(m,k,t,c),tP(td,t)},onHeard:(e,t)=>{let r=tN();e4?.outside(null===tt?t:tD(tt.shot,tT),r),null===tt&&e4?.rooms(e,td.pose,r)},now:tN,onError:f,onUnsupported:()=>{u(!0)}});return o&&tz.install(tH,w),{...tH,answer:e=>{e5?.say(e)},dispose:()=>{e5?.dispose(),globalThis.removeEventListener("keydown",to),t.removeEventListener("pointerdown",to),e6?.dispose(),e4?.dispose(),tH.dispose()}}}(t,l,r.has(rG),{copy:i,bought:()=>eD.current},{setFloor:$,setFailure:G,setMissing:W,setInReach:J,setDoor:et,setWay:e=>{ev(e_.current?.hinted(e)??e)},setPill:ew,setFree:eR,open:e=>{eO.current=!0,eA(e)},offering:()=>eO.current||ej.current})}}).catch(G);let l=()=>{eC(e=>e+1)};return globalThis.addEventListener("popstate",l),()=>{a=!1,globalThis.removeEventListener("popstate",l),e_.current?.dispose(),e_.current=null}},[i,eG]),P)return(0,h.jsx)("p",{className:lz.default.notice,children:l});if(C)return(0,h.jsx)("p",{className:lz.default.notice,children:r});let eX=ey?{ways:{...s,...u.ways,run:""},pill:{...o,...u.pill},door:{...n,...u.door},offer:{...i,...u.offer},atlas:{...w,...u.atlas}}:{ways:s,pill:o,door:n,offer:i,atlas:w},eV="yours"===j?eX.offer.hintYours:null===j?ee?eX.door.open:null===em?"":eX.ways[em]:eX.offer.hint;return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)("canvas",{ref:N,className:lz.default.cube,"aria-label":t,tabIndex:0}),null!==B&&(0,h.jsx)("p",{className:lz.default.floor,"aria-live":"polite",children:(0,r$.f)(a,{floor:B})}),ey&&eS&&!x&&(0,h.jsx)("button",{type:"button",className:lz.default.menu,onClick:M,children:u.menu}),(0,h.jsx)(lY,{passTimes:eW,timing:eq}),(0,h.jsx)(aF,{here:eU,touch:ey,copy:eX.atlas}),(0,h.jsx)("p",{className:lz.default.hint,"aria-live":"polite",children:"ask"===eb?(0,r$.f)(eX.pill.ask,{yes:eY("yes",ey?u.answers.yes:"Y"),no:eY("no",ey?u.answers.no:"N")}):null===eb?null===eL?eV:"":eX.pill[eb]}),ey&&!ek&&eS&&(0,h.jsx)(lQ,{copy:c,onShown:()=>{eM(!0)}}),(0,h.jsx)(lV,{offer:eL,balance:null===eN?null:eF,onBuy:()=>{if(null===eL)return;let{room:e,sign:t}=eL,{at:r,facing:a,onPost:l}=t;(0,rK.$)((0,H.h)(e),{at:r,facing:a,onPost:l},(0,rj.u)(e.n)),eA({room:e,sign:{...t,kind:"yours"}})},onClose:()=>{eO.current=!1,eA(null)},copy:i}),(0,h.jsx)(l$,{opened:eE,account:eT,copy:f,...(0,g.O)(i,"cubles"),onClose:()=>{eO.current=!1,ez(!1)}})]})}var pD=e.i(383592);e.i(815692);var p_=e.i(549975),pG=e.i(959552);function pC({menu:e,account:t,offer:{cubles:r},copyrightYears:a,onStart:l,onResume:s}){let o=l7(),{identity:n,step:i}=o,[f,u]=(0,d.useState)(!1),c=(0,d.useRef)(null);(0,d.useEffect)(()=>{if(void 0===s)return;let e=e=>{if("Escape"!==e.key||e.repeat)return;let{target:t}=e;t instanceof Element&&null!==t.closest('dialog, [role="dialog"]')||s()};return globalThis.addEventListener("keydown",e),()=>{globalThis.removeEventListener("keydown",e)}},[s]);let m=(e,t)=>(0,h.jsx)("button",{type:"button",className:pG.default.item,onClick:t,children:e});return(0,h.jsxs)("main",{className:(0,lZ.f)(pG.default.menu,void 0!==s&&pG.default.over),children:[(0,h.jsx)("h1",{className:pG.default.title,children:e.title}),(0,h.jsxs)("nav",{className:pG.default.items,children:[void 0===s?(0,h.jsxs)(h.Fragment,{children:[null!==n&&m(e.continue,()=>{l(!0)}),m(e.play,()=>{l(!1)})]}):m(e.continue,s),null!==n&&m(e.account,()=>{u(!0)})]}),null===n&&(0,h.jsxs)("section",{className:pG.default.signIn,children:[(0,h.jsx)("p",{children:t.why}),(0,h.jsx)(lP,{label:t.google,onClick:rK.O})]}),(0,h.jsx)(l$,{opened:f||"idle"!==i.at,account:o,copy:t,cubles:r,onClose:()=>{u(!1)}}),(0,h.jsx)("button",{type:"button",className:pG.default.quiet,onClick:()=>{c.current?.showModal()},children:e.about}),(0,h.jsx)("dialog",{ref:c,className:pG.default.about,"aria-label":e.about,children:(0,h.jsxs)("div",{className:pG.default.aboutBody,children:[(0,h.jsx)("h2",{children:e.about}),e.aboutText.map(e=>(0,h.jsx)("p",{children:e},e)),(0,h.jsx)("form",{method:"dialog",children:(0,h.jsx)("button",{type:"submit",className:pG.default.item,children:e.close})})]})}),(0,h.jsxs)("footer",{className:pG.default.foot,children:[(0,h.jsx)(pD.default,{href:"/legal/privacy",children:e.privacy}),(0,h.jsx)("a",{href:p_.a,children:(0,r$.f)(e.credit,{years:a})})]})]})}let pW=e=>(globalThis.addEventListener("hashchange",e),()=>{globalThis.removeEventListener("hashchange",e)}),pP=()=>{let e,t;return e=new URLSearchParams(globalThis.location.search),t=globalThis.location.hash.slice(1),e.has(rG)||e.has(rW)||""!==t},pH=()=>!1;e.s(["CubeStart",0,function(e){let t=(0,d.useSyncExternalStore)(pW,pP,pH),[r,a]=(0,d.useState)(!1),[l,s]=(0,d.useState)(!1),o=e=>{e&&rU(),a(!0)};return t||r?(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(pF,{...e,paused:l,onMenu:()=>{s(!0)}}),l&&(0,h.jsx)(pC,{...e,onStart:o,onResume:()=>{s(!1)}})]}):(0,h.jsx)(pC,{...e,onStart:o})}],499625)},960860,e=>{e.v({controls:"_8YLbsG_controls","controls-fade":"_8YLbsG_controls-fade",controlsGone:"_8YLbsG_controlsGone",controlsHalf:"_8YLbsG_controlsHalf",controlsLook:"_8YLbsG_controlsLook",controlsStick:"_8YLbsG_controlsStick",controlsUse:"_8YLbsG_controlsUse",cube:"_8YLbsG_cube",cublesMark:"_8YLbsG_cublesMark",floor:"_8YLbsG_floor",frameRate:"_8YLbsG_frameRate",hint:"_8YLbsG_hint",key:"_8YLbsG_key",menu:"_8YLbsG_menu",notice:"_8YLbsG_notice",unseen:"_8YLbsG_unseen"})},699097,e=>{e.v({blue:"_5-QDXq_blue",button:"_5-QDXq_button",g:"_5-QDXq_g",green:"_5-QDXq_green",red:"_5-QDXq_red",yellow:"_5-QDXq_yellow"})},123567,e=>{e.v(e.r(510914).f("static/chunks/turbopack-worker-1hrsqshz0gfey.js",["static/chunks/3e_vd7pxu_d_h.js","static/chunks/11j6kcj44cbz9.js","static/chunks/3fm81uwf1phxm.js","static/chunks/turbopack-1xtqxw7ko4y3f.js","static/chunks/turbopack-077hmtqrhcoji.js"]))},959552,e=>{e.v({about:"yN3KYW_about",aboutBody:"yN3KYW_aboutBody",foot:"yN3KYW_foot",item:"yN3KYW_item",items:"yN3KYW_items",menu:"yN3KYW_menu",over:"yN3KYW_over",quiet:"yN3KYW_quiet",signIn:"yN3KYW_signIn",title:"yN3KYW_title"})}]);