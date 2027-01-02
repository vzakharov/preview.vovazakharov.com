(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,858270,946413,e=>{"use strict";e.i(414680);var t=e.i(93699),n=e.i(754118),r=e.i(587136);let a={taken:new Set,sold:new Map,mannequins:new Map,sheets:new Map,pens:new Set,drawings:new Map},s=e=>t=>t.about===e;e.s(["n",0,a,"e",0,function(e){let n=[...e.values()];return{taken:new Set(n.filter(s("find")).map(({room:e})=>e)),sold:new Map(n.filter(s("room")).map(({room:e,seq:t,owner:n})=>[e,{seq:t,owner:n}])),mannequins:new Map(n.filter(s("mannequin")).map(({room:e,beat:t})=>[e,t])),sheets:new Map(n.filter(s("haunted-sheet")).map(({room:e,beat:t})=>[e,t])),pens:new Set(n.filter(s("pen")).map(({room:e})=>e)),drawings:new Map(n.filter(s("drawing")).map(({room:e,receipt:n,fate:r,redrawn:a,creature:s})=>[e,{pinnedAt:n.at,by:n.by===t.e?void 0:n.by,fate:r,redrawn:a,creature:s}]))}},"Q",0,({pinnedAt:e,redrawn:t})=>t??e,"z",0,({sold:e,drawings:t})=>n=>e.has(n)||t.has(n),"R",0,function(e,a){let o=[...e.values()],i=o.filter(s("player")).find(e=>e.player===a);return{balance:i?.balance??0,reserved:o.filter(s("drawing")).filter(({receipt:e})=>e.by===a).reduce((e,{reserved:t})=>e+t,0),matchboxes:i?.matchboxes??[],pens:i?.pens??[],sheets:i?.hauntedSheets??[],cubons:i?.cubons??[],holdings:new Set(o.filter(s("room")).filter(({owner:e})=>e===a).map(({room:e})=>e)),deeds:function(e,a){let s=new Map;for(let o of e){let e=function(e,a){if("scores"===e.about){let t=(0,r.h)(e.machine);return e.best.some(e=>e.player===a)&&null!==t?[t,(0,n.O)(e,"about","machine","text")]:null}return"drawing"!==e.about||(0,t.r)(e)!==a?null:[e.room,(0,n.O)(e,"about")]}(o,a);if(null===e)continue;let[i,l]=e;s.set(i,[...s.get(i)??[],l])}return s}(o,a)}}],946413),e.s([],858270)},465361,359372,375583,958156,e=>{"use strict";e.i(99354);var t=e.i(303018),n=e.i(786021),r=e.i(195387);e.i(186104);var a=e.i(738745),s=e.i(175273),o=e.i(98792),i=e.i(837560),l=e.i(66589),u=e.i(624056),h=e.i(760864),c=e.i(10012);let f=(e,t,n)=>(0,c.k)((0,c.C)(e,t,n));e.s(["B",0,(e,[t,n,r,a])=>f(e,t,n)*(1-f(e,r,a)),"y",0,f],359372);let d=50*Math.PI/180;function p(e,t){let n=t.u-e.u,r=t.v-e.v,a=Math.hypot(n,r);return!(a>.48)&&Math.cos(e.yaw)*n+Math.sin(e.yaw)*r>=a*Math.cos(d)}e.s(["d",0,.48,"Z",0,(e,{at:t,facing:n})=>(e.u-t.u)*n.u+(e.v-t.v)*n.v>0&&p(e,t),"H",0,p],375583);let w=Math.PI/2,m=e=>{let{n:t,x:n,y:r,isEast:a,toward:s}=e;return{n:t,x:n,y:r,isEast:a,toward:s,angle:function({openFor:e,shutAt:t}){let n=e=>w*f(e,0,.9);return null===t?n(e):n(t)*(1-f(e-t,0,.9))}(e)}};function v({x:e,y:t},n,r,a){let[s,o]=n.isEast?[1+a,r]:[r,1+a];return{u:s+Number(n.x-e),v:o+Number(n.y-t)}}let b=(e,n)=>v(e,n,t.z.middle,0);function g(e,t){let{u:n,v:r}=b(e,t);return Math.hypot(n-e.u,r-e.v)}let y=({angle:e,...t})=>({...t,openFor:.9*(0,c.e)(e/w),shutAt:null}),E=(e,{n:t,x:n,y:r})=>e.n===t&&e.x===n&&e.y===r;e.s(["M",0,w,"F",0,e=>e?.shutAt===null?m(e):null,"H",0,function(e,t,n,r){if(null===n||void 0===r)return null;let a=(0,i.S)(n),s=[n,a].find(n=>E(t,(0,l.V)(n))&&E(e,(0,l.V)((0,i.S)(n)))),o=void 0===s?null:r(s);if(void 0===s||null===o)return null;let{n:u,x:h,y:c,isEast:f}=o;return{pose:(0,l.x)(t,s,o),door:{...n,n:u,x:h,y:c,isEast:f}}},"e",0,function(e,t,n){if(null===n||0===n.angle||n.n!==e.n||g(e,n)>.2)return t;let r=y(n);return t?.shutAt===null&&(0,o.Q)(t,n)&&t.openFor>=r.openFor?t:r},"q",0,function(e,t,n,r){let a=null===e?null:function(e,t,n){if(t.n!==e.n)return null;let r=e.openFor+n;if(null!==e.shutAt)return r-e.shutAt>=.9?null:{...e,openFor:r};let a=g(t,e)>.48;return{...e,openFor:r,shutAt:a?r:null}}(e,t,r),s=null!==a&&null===a.shutAt;return null===n||s&&(0,o.Q)(a,n)?a:n},"f",0,(e,t)=>(0,a.X)(e).filter(n=>p(e,b(e,n))&&t(n)).map(e=>({...e,openFor:0,shutAt:null})),"B",0,b,"I",0,(e,{pose:t,door:n})=>null!==n&&t.n!==e.n,"t",0,E,"$",0,v,"A",0,(e,t)=>null!==t&&t.angle>0&&(0,o.Q)(e,t)?y(t):e,"u",0,function(e,t){return e?.shutAt!==null||void 0===t||t(e)?e:{...e,shutAt:e.openFor}},"n",0,e=>null===e?null:m(e)],958156);let M=e=>r.u*e,S=[[0,1]],x=[[0,.5]],A=[[.5,1]],O=[],_=[[0,n._],[1-n._,1]],R=[[0,t.z.from],[t.z.to,1]],W=(e,t,[n,r])=>e.cutsOf(t).map(({corner:e})=>{let[t,a]=(0,u.d)(e);return{a:{u:t.u+n,v:t.v+r},b:{u:a.u+n,v:a.v+r}}});function $({a:e,b:t},n){let r=t.u-e.u,a=t.v-e.v,s=Math.min(1,Math.max(0,((n.u-e.u)*r+(n.v-e.v)*a)/(r*r+a*a)));return{u:e.u+s*r,v:e.v+s*a}}function H(e){if(e>=1)return[e-1,1n];if(e>=0)return[e,0n];let t=e+1;return t<1?[t,-1n]:[0,0n]}e.s(["Z",0,.1,"o",0,$,"H",0,M,"a",0,function(e,t,n,r,c){let f=M(e.scale),d=Math.max(1,Math.ceil(Math.hypot(t,n)/(f/2))),{x:p,y:m,u:b,v:g}=e,y=e=>{let{rails:t,ledges:n}=(0,s.k)(r,e);return{ledges:n,solid:[...function(e,t){let{n,x:r,y:s}=e,{slants:c=u.b}=t,f=t.ajar??null,d=(e,n)=>n?t.isArch?.(e)===!0?_:O:(0,o.Q)(e,a.L.wall)||null!==f&&(0,o.Q)(e,f)?R:c.stands(e,0)?c.stands(e,1)?S:x:c.stands(e,1)?A:O,p=[...null===f||f.angle<w&&E(e,(0,l.V)(f))?[]:[function(e,t){let{hinge:n,edge:r}=(0,i.t)(t);return{a:v(e,t,n,0),b:v(e,t,...r)}}(e,f)],...W(c,e,[0,0]),...h.A.flatMap(t=>W(c,(0,h.n)(e,t),t))];for(let e of[-1,0,1]){let a=BigInt(e);for(let o of[0,1]){let i=BigInt(o-1),l={n,x:r+i,y:s+a,isEast:!0},u=t.isOpenEast(n,l.x,l.y);for(let[t,n]of d(l,u))p.push({a:{u:o,v:e+t},b:{u:o,v:e+n}});let h={n,x:r+a,y:s+i,isEast:!1},c=t.isOpenSouth(n,h.x,h.y);for(let[t,n]of d(h,c))p.push({a:{u:e+t,v:o},b:{u:e+n,v:o}})}}return p}(e,r),...t]}},{solid:L,ledges:T}=y(e);for(let a=0;a<d;a+=1){let a={u:b+t/d,v:g+n/d},o=[{segments:L,clearance:f}];if(T.length>0){let t=f*Math.min(1,-(c??(0,s.A)(r,{...e,x:p,y:m,u:b,v:g}))/.1);t>0&&o.push({segments:T,clearance:t})}({u:b,v:g}=function(e,t){let n=t.flatMap(({segments:e,clearance:t})=>e.map(e=>({segment:e,clearance:t}))),{u:r,v:a}=e;for(let e=0;e<4;e+=1){let e=!1;for(let{segment:t,clearance:s}of n){let n=$(t,{u:r,v:a}),o=Math.hypot(r-n.u,a-n.v);if(o<s&&o>0){let t=s/o;r=n.u+(r-n.u)*t,a=n.v+(a-n.v)*t,e=!0}}if(!e)break}return{u:r,v:a}}(a,o));let[i,l]=H(b),[u,h]=H(g);b=i,g=u,(0n!==l||0n!==h)&&(p+=l,m+=h,{solid:L,ledges:T}=y({...e,x:p,y:m}))}return{...e,x:p,y:m,u:b,v:g}}],465361)},172401,58776,378989,963741,e=>{"use strict";let t,n,r,a,s,o,i,l,u,h,c,f;var d,p=e.i(415809),w=e.i(599565),w=w,m=e.i(38055),v=e.i(758045),b=e.i(891889),g=e.i(514287),y=e.i(955871),E=e.i(801236);let M=v.z.string().regex(/^-?\d+$/u),S=b.z.strictObject({world:v.z.string(),n:g.z.number().int(),x:M,y:M,what:y.z.enum(["room","east","south","east-opened","south-opened","east-portal","south-portal","east-crossed","south-crossed","walked"])}),x=b.z.strictObject({at:g.z.number()}),A=x.extend({name:y.z.enum(["map","run","voices"]),on:E.z.boolean().nullable()}),O=x.extend({player:v.z.string(),on:E.z.boolean()}),_=b.z.strictObject({switches:p.z.array(A).default([]),voices:p.z.array(O).default([])}).extend({seen:p.z.array(S).default([])}),R={seen:[],switches:[],voices:[]},W={seen:["world","n","x","y","what"],switches:["name"],voices:["player"]},$=(e,t)=>t.map(t=>e[t]);function H(e,t,n,r=()=>!1){let a=e=>$(e,n).join("/"),s=new Map(t.map(e=>[a(e),e]));return e.filter(e=>{let t=s.get(a(e));return void 0===t||r(e,t)})}let L=({at:e},t)=>e>t.at,T=(e,t)=>({seen:H(t.seen,e.seen,W.seen),switches:H(t.switches,e.switches,W.switches,L),voices:H(t.voices,e.voices,W.voices,L)}),k=(e,t)=>({...e,switches:H(e.switches,t.switches,W.switches),voices:H(e.voices,t.voices,W.voices)}),N=e=>Object.values(e).every(e=>0===e.length);e.s(["m",0,R,"y",0,W,"N",0,N,"Q",0,_,"O",0,$,"p",0,k,"M",0,T,"P",0,S,"b",0,function(e,t){let{seen:n,switches:r,voices:a}=k(e,t);return{seen:[...n,...t.seen],switches:[...r,...t.switches],voices:[...a,...t.voices]}}],58776);let I=Object.keys(W);async function D(){let e=await (0,m.L)("cube-kept",e=>{for(let[t,n]of Object.entries(W))e.objectStoreNames.contains(t)||e.createObjectStore(t,{keyPath:["owner",...n]})},I.length);return e?.addEventListener("versionchange",()=>{e.close()}),e}let F=e=>IDBKeyRange.bound(e,[...e,[]]);async function P(e,t){return p.z.array(w.looseObject({})).parse(await (0,m.r)(e.getAll(t))).map(e=>Object.fromEntries(Object.entries(e).filter(([e])=>"owner"!==e)))}async function j(e,t){let n=F([t]),r=await Promise.all(I.map(async t=>[t,await P(e.objectStore(t),n)]));return _.parse(Object.fromEntries(r))}let B=async(e,t)=>j(e.transaction(I,"readonly"),t);async function q(e,t,n,r){let a=e.transaction("seen","readonly").objectStore("seen");return _.parse({seen:await P(a,F([t,n,r]))}).seen}function C(e,t,n){for(let[r,a]of Object.entries(n)){let n=e.objectStore(r);for(let e of a)n.put({owner:t,...e})}}function U(e,t,n){let{seen:r,switches:a,voices:s}=W;for(let[o,i]of Object.entries({seen:n.seen.map(e=>$(e,r)),switches:n.switches.map(e=>$(e,a)),voices:n.voices.map(e=>$(e,s))})){let n=e.objectStore(o);for(let e of i)n.delete([t,...e])}}async function K(e,t,n){let r=e.transaction(I,"readwrite");C(r,t,n),await (0,m.j)(r)}async function z(e,t,n){let r=e.transaction(I,"readwrite"),a=await j(r,t),s=T(a,n);return N(s)||(C(r,t,s),await (0,m.j)(r)),{held:a,gained:s}}async function Y(e,t){let n=await D();if(void 0===n)return null;try{return await z(n,e,t)}finally{n.close()}}async function G(e,t){let n=e.transaction(I,"readwrite"),[r,a]=await Promise.all([j(n,""),j(n,t)]);N(r)||(C(n,t,T(a,r)),U(n,"",r),await (0,m.j)(n))}async function V(e,t,n){let r=e.transaction(I,"readwrite"),a=T(n,await j(r,t));U(r,t,k(n,a)),await (0,m.j)(r)}e.s(["U",0,"","Z",0,V,"a",0,G,"Q",0,z,"o",0,Y,"w",0,D,"x",0,K,"q",0,B,"p",0,q],378989);let Z="cube-map",Q="seen",X=[{name:"map",key:"cube.map",on:"on",off:"off"},{name:"run",key:"cube.runsUnheld",on:"run",off:"walk"}];async function J(e){if(!(await indexedDB.databases()).some(({name:e})=>e===Z))return;let t=await (0,m.L)(Z,e=>{e.createObjectStore(Q)});if(void 0===t)return;let n=t.transaction(Q,"readonly"),r=p.z.array(S).parse(await (0,m.r)(n.objectStore(Q).getAll()));await e({...R,seen:r});let a=t.transaction(Q,"readwrite");a.objectStore(Q).clear(),await (0,m.j)(a),t.close(),indexedDB.deleteDatabase(Z)}async function ee(e){let t=[];for(let{name:e,key:n,on:r,off:a}of X){let s=localStorage.getItem(n);(s===r||s===a)&&t.push({name:e,on:s===r,at:0})}if(0!==t.length)for(let{key:n}of(await e({...R,switches:t}),X))localStorage.removeItem(n)}async function et(e){await ee(e),await J(e)}let en=(d=e=>{reportError(e)},t=null,n=!1,r=Promise.withResolvers(),a=new Map,s=new Map,o=!1,i=new Set,l=e=>{for(let t of i)t(e)},u=e=>{let t=T({...R,switches:[...a.values()],voices:[...s.values()]},{...R,...e});for(let e of t.switches)a.set(e.name,e);for(let e of t.voices)s.set(e.player,e)},h=async(e,n)=>{let r=e&&await B(e,n);t===n&&(void 0!==r&&u(r),l("joined"))},c=async e=>{let t=await D();if(void 0!==t)return await et(async n=>{await z(t,e,n)}).catch(d),t},f=async e=>{if(n)return;let a=t,s=await r.promise;if(void 0===s)return;let o=null===a||""===a?t:a;null!==o&&(await K(s,o,e),o===t&&l("wrote"))},{belongTo:async e=>{let n=e??"",i=t;if(i!==n){t=n,o=!1,null===i?c(n).then(r.resolve,r.reject):""!==i&&(a.clear(),s.clear(),l("left"));try{let e=await r.promise;""===i&&void 0!==e&&await G(e,n),await h(e,n)}finally{t===n&&(o=!0)}}},keeps:async()=>await r.promise!==void 0,floor:async(e,n)=>{let a=await r.promise;return void 0===a||null===t?[]:q(a,t,e,n)},map:async()=>{let e=await r.promise;return void 0===e||null===t?[]:(await B(e,t)).seen},see:async e=>f({...R,seen:[...e]}),isOn:e=>a.get(e)?.on??null,set:(e,t)=>{let n={name:e,on:t,at:Date.now()};a.set(e,n),f({...R,switches:[n]}).catch(d)},hears:e=>o&&a.get("voices")?.on!==!1&&s.get(e)?.on!==!1,hear:(e,t)=>{let n={player:e,on:t,at:Date.now()};s.set(e,n),f({...R,voices:[n]}).catch(d)},all:async e=>{let t=await r.promise;return void 0===t?null:B(t,e)},gain:(e,n)=>{e===t&&(u(n),l("joined"))},drop:async(e,t)=>{let n=await r.promise;void 0!==n&&await V(n,e,t)},finish:()=>{n=!0},subscribe:e=>(i.add(e),()=>{i.delete(e)})});e.s(["f",0,en],963741),e.s([],172401)},796515,e=>{"use strict";let t=e=>Math.atan2(Math.sin(e),Math.cos(e)),n=2*Math.PI,r=(e,n,r)=>e+r*t(n-e);e.s(["F",0,(e,t)=>r(e,t,1),"M",0,e=>(e%n+n)%n,"D",0,t,"h",0,r])},506737,429859,e=>{"use strict";var t=e.i(241860);e.s(["f",0,function(e){let n=Promise.resolve(),r=[],a=new MessageChannel;a.port1.start();let s=async()=>{let{promise:e,resolve:t}=Promise.withResolvers();return a.port1.addEventListener("message",()=>{t()},{once:!0}),a.port2.postMessage(null,[]),e},o=async n=>{try{let{answer:t,transfer:r}=await e(n);postMessage(t,{transfer:r})}catch(e){postMessage({failed:(0,t.a)(e).message})}},i=async()=>{let e=r.findIndex(({isUrgent:e})=>e),[t]=r.splice(Math.max(e,0),1);void 0!==t&&(await o(t.question),await s())};addEventListener("message",({data:e})=>{r.push(e),n=n.then(i)})}],429859),e.s([],506737)},812361,789137,393592,784055,e=>{"use strict";let t=[0x9747b28c,0x5bd1e995],n=(e,t)=>e<<t|e>>>32-t,r=e=>Math.imul(n(Math.imul(e,0xcc9e2d51),15),0x1b873593),a=(e,t)=>Math.imul(n(e^r(t),13),5)+0xe6546b64>>>0;function s(e,t){let n=e^t;return n^=n>>>16,n=Math.imul(n,0x85ebca6b),n^=n>>>13,n=Math.imul(n,0xc2b2ae35),(n^=n>>>16)>>>0}function o(e,t,n,o){let i=e=>n[e]??0,l=-4&o,u=e;for(let e=0;e<l;e+=4)u=a(u,i(e)|i(e+1)<<8|i(e+2)<<16|i(e+3)<<24);let h=0;for(let e=o-1;e>=l;e-=1)h=h<<8|i(e);return o>l&&(u^=r(h)),s(u,t+o)}let i=/^(?:0|[1-9]\d*)$/,l=e=>i.test(e);function u(e){if(!l(e))throw Error(`Not a world number: ${JSON.stringify(e)}`)}function h(e){let n=Uint8Array.from(e,e=>e.codePointAt(0)??0),[r,s]=t.map(e=>o(e>>>0,0,n,n.length));return a(a(0,r??0),s??0)}function c(e){u(e);let t=h(e);return e=>s(a(t,e),12)}e.s(["f",0,u,"_",0,l,"D",0,function(e){u(e);let t=h(e),n=new TextEncoder,r=new Uint8Array(64);return e=>{3*e.length>r.length&&(r=new Uint8Array(3*e.length));let{written:a}=n.encodeInto(e,r);return o(t,8,r,a)}},"Q",0,c],789137);let f=(e,t)=>e.reduceRight((e,n)=>e*t+n,0),d=[3.3871328727963665,133.14166789178438,1971.5909503065513,13731.69376550946,45921.95393154987,67265.7709270087,33430.57558358813,2509.0809287301227],p=[1,42.31333070160091,687.1870074920579,5394.196021424751,21213.794301586597,39307.89580009271,28729.085735721943,5226.495278852854],w=[1.4234371107496835,4.630337846156546,5.769497221460691,3.6478483247632045,1.2704582524523684,.2417807251774506,.022723844989269184,7745450142783414e-19],m=[1,2.053191626637759,1.6763848301838038,.6897673349851,.14810397642748008,.015198666563616457,5475938084995345e-19,10507500716444169e-25],v=[6.657904643501103,5.463784911164114,1.7848265399172913,.29656057182850487,.026532189526576124,.0012426609473880784,27115555687434876e-21,20103343992922881e-23],b=[1,.599832206555888,.1369298809227358,.014875361290850615,7868691311456133e-19,18463183175100548e-21,1421511758316446e-22,20442631033899397e-31],g=e=>(function(e){let t,n=e-.5;if(.425>=Math.abs(n)){let e=.180625-n*n;return n*f(d,e)/f(p,e)}let r=Math.sqrt(-Math.log(Math.min(e,1-e)));return r<=5?(r-=1.6,t=f(w,r)/f(m,r)):(r-=5,t=f(v,r)/f(b,r)),n<0?-t:t})((e+.5)/0x100000000),y=e=>({kind:"leaf",decode:e}),E={struct:e=>({kind:"struct",fields:e}),uniform:(e,t)=>y(n=>{let r,a;return r=n,(a=e)+(r+.5)/0x100000000*(t-a)}),normal:()=>y(g),word:()=>y(e=>e),table:({slots:e,slotOf:t,segmentsAt:n},r)=>({kind:"table",leaf:r,slots:e,segmentsAt:n,lookup:e=>({values:e,at:n=>e[t(n)]??0/0})}),pick:e=>{if(!Number.isInteger(e)||e<1||e>2097152)throw Error(`Cannot pick among ${e}`);return y(t=>Math.floor(t*e/0x100000000))},wide:()=>({kind:"wide"}),over:(e,t)=>({kind:"over",key:e,of:t}),key:function(e){if(Array.isArray(e))return{segments:t=>{if(!e.includes(t))throw Error(`Not a key of [${e.join(", ")}]: ${t}`);return t}};let t=Object.entries(e);return{segments:e=>t.map(([t,n])=>n(e[t])).join("/")}},int:e=>{if("number"!=typeof e||!Number.isSafeInteger(e))throw TypeError(`Not a safe integer: ${String(e)}`);return String(e)},big:e=>{if("bigint"!=typeof e)throw TypeError(`Not a bigint: ${String(e)}`);return e.toString()}},M=(e,t)=>""===e?t:`${e}/${t}`;e.s(["F",0,E,"P",0,function(e,t){return function e(t,n,r){if("leaf"===t.kind)return t.decode(r(n));if("wide"===t.kind)return BigInt(r(M(n,"0")))<<32n|BigInt(r(M(n,"1")));if("over"===t.kind){let{key:a,of:s}=t;return{at:t=>e(s,M(n,a.segments(t)),r)}}if("table"===t.kind){let{slots:e,segmentsAt:a,leaf:s,lookup:o}=t,i=new Float64Array(e);for(let t=0;t<e;t+=1)i[t]=s.decode(r(M(n,a(t))));return o(i)}return Object.fromEntries(Object.entries(t.fields).map(([t,a])=>[t,e(a,M(n,t),r)]))}(e,"",t)}],393592);let S=E.uniform(0,1),x=e=>c(String(e>>>0)),A={seed:0,hash:x(0)};e.s(["f",0,function(e,t){return e!==A.seed&&(A={seed:e,hash:x(e)}),S.decode(A.hash(t))}],784055),e.s([],812361)},530434,942815,e=>{"use strict";let t=(0,e.i(555249).K)("gpu/shared/shader/hash",`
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
`);e.s(["f",0,t],942815),e.s([],530434)},211076,555249,997953,e=>{"use strict";let t=(e,t,...n)=>({id:e,listing:t,needs:n}),n=e=>Number.isInteger(e)?e.toFixed(1):String(e);e.s(["a",0,function(e){let t=new Map,n=e=>{let r=t.get(e.id);if(void 0!==r){if(r!==e)throw Error(`Two WGSL pieces are both named ${e.id}`);return}for(let t of e.needs)n(t);t.set(e.id,e)};for(let t of e)n(t);return[...t.values()].map(({listing:e})=>e.trim()).join("\n\n")},"W",0,n,"E",0,e=>`vec${String(e.length)}f(${e.map(e=>n(e)).join(", ")})`,"K",0,t],555249);let r=t("gpu/shared/view/sight-line",`
/// The way from \`eye\` through \`uv\` on the screen, unit length; \`inverse\` takes
/// clip space back to the frame the mesh is in.
fn sightThrough(inverse: mat4x4f, eye: vec3f, uv: vec2f) -> vec3f {
  let along = inverse * vec4f(uv.x * 2.0 - 1.0, 1.0 - uv.y * 2.0, 0.5, 1.0);
  return normalize(along.xyz / along.w - eye);
}
`);e.s(["f",0,r],997953),e.s([],211076)},838275,e=>{"use strict";e.s(["t",0,(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],"Y",0,(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],"g",0,(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],"F",0,(e,t)=>[e[0]*t,e[1]*t,e[2]*t],"Z",0,([e,t,n])=>{let r=Math.hypot(e,t,n);return[e/r,t/r,n/r]}])},82566,e=>{"use strict";var t=e.i(838275);e.s(["f",()=>t.t])},69589,e=>{"use strict";var t=e.i(838275);e.s(["f",()=>t.Y])},219810,e=>{"use strict";var t=e.i(838275);e.s(["f",()=>t.F])},908138,e=>{"use strict";var t=e.i(838275);e.s(["f",()=>t.Z])},241860,e=>{"use strict";function t(e){return class extends Error{constructor(t,n){super(t,n),this.name=e}}}let n=t("NonErrorThrown");function r(e){return e instanceof Error?e:new n(String(e),{cause:e})}e.s(["a",0,r,"M",0,t,"t",0,function(e){return{cause:r(e)}}])},958383,e=>{"use strict";e.s(["f",0,function(e){let t=e>>>0;return()=>{let e=t=t+0x6d2b79f5>>>0;return e=Math.imul(e^e>>>15,1|e),(((e^=e+Math.imul(e^e>>>7,61|e))^e>>>14)>>>0)/0x100000000}}])},632756,e=>{"use strict";var t=e.i(10012);let n={ground:6360,top:6460,rayleigh:{scatter:[.005802,.013558,.0331],height:8},mie:{scatter:[.04,.043,.047],absorb:[.004,.004,.0045],height:1.2,g:.8},ozone:{absorb:[65e-5,.001881,85e-6],centre:25,half:15},albedo:[.04,.05,.065]},r={width:128,height:64},a={width:8,height:24},s=n.ground,o=n.top,i=Math.sqrt(o*o-s*s),l=e=>[e(0),e(1),e(2)],u=e=>({rayleigh:Math.exp(-e/n.rayleigh.height),mie:Math.exp(-e/n.mie.height),ozone:Math.max(0,1-Math.abs(e-n.ozone.centre)/n.ozone.half)}),h=e=>{let t=u(e);return{rayleigh:l(e=>n.rayleigh.scatter[e]*t.rayleigh),mie:l(e=>n.mie.scatter[e]*t.mie)}},c=e=>{let t=u(e);return l(e=>n.rayleigh.scatter[e]*t.rayleigh+(n.mie.scatter[e]+n.mie.absorb[e])*t.mie+n.ozone.absorb[e]*t.ozone)},f=(e,t)=>-e*t+Math.sqrt(Math.max(0,e*e*(t*t-1)+o*o)),d=(e,t)=>{let n=e*e*(t*t-1)+s*s;return t<0&&n>=0?-e*t-Math.sqrt(n):null},p=(e,t)=>{let n=f(e,t)/40,r=[0,0,0];for(let a=0;a<40;a++){let o=(a+.5)*n,i=c(Math.max(0,Math.sqrt(o*o+2*e*t*o+e*e)-s));for(let e of[0,1,2])r[e]=(r[e]??0)+i[e]*n}return l(e=>r[e]??0)},w=({width:e,height:t},n)=>{let r=new Float32Array(e*t*4);for(let a=0;a<t;a++)for(let s=0;s<e;s++){let o=n(s/(e-1),a/(t-1));r.set([...o,1],(a*e+s)*4)}return{width:e,height:t,data:r}},m=(e,n,r)=>{let a=(0,t.Z)(n)*(e.width-1),s=(0,t.Z)(r)*(e.height-1),o=Math.min(Math.floor(a),e.width-2),i=Math.min(Math.floor(s),e.height-2),u=a-o,h=s-i,c=(t,n,r)=>e.data[((i+n)*e.width+o+t)*4+r]??0;return l(e=>(c(0,0,e)*(1-u)+c(1,0,e)*u)*(1-h)+(c(0,1,e)*(1-u)+c(1,1,e)*u)*h)},v=e=>{let t=null;return()=>(t??={value:e()}).value},b=v(()=>w(r,(e,t)=>{let n,r,a,u,{r:h,mu:c}=(u=(a=o-(r=Math.hypot(n=t*i,s)))+e*(n+i-a),{r,mu:Math.min(1,Math.max(-1,0===u?1:(i*i-n*n-u*u)/(2*r*u)))}),f=p(h,c);return l(e=>Math.exp(-f[e]))})),g=(e,t)=>{let n,r;return null!==d(e,t)?[0,0,0]:m(b(),...(n=Math.sqrt(Math.max(0,e*e-s*s)),r=o-e,[(f(e,t)-r)/(n+i-r),n/i]))},y=v(()=>{let e=p(s,1),t=l(t=>Math.exp(-e[t])),n=Math.max(...t);return l(e=>n/t[e])}),E=(e,t,n)=>Math.sqrt(Math.max(0,n*n+2*e*t*n+e*e)),M=1/(4*Math.PI),S=({r:e,mu:t,sun:n,between:r},a,o,i)=>{let u=[0,0,0],h=[1,1,1],f=0;for(let d=0;d<o;d++){let p=a*((d+1)/o)**2,w=p-f,m=f+.5*w;f=p;let v=E(e,t,m),b=c(Math.max(0,v-s)),g=l(e=>Math.exp(-b[e]*w)),y=l(e=>(h[e]??0)*(1-g[e])/Math.max(b[e],1e-9)),M=i(v,(e*n+m*r)/v,y);for(let e of[0,1,2])u[e]=(u[e]??0)+y[e]*M[e],h[e]=(h[e]??0)*g[e]}return{light:l(e=>u[e]??0),through:l(e=>h[e]??0)}},x=(e,t)=>{let n=d(e,t);return null===n?{reach:f(e,t),lands:!1}:{reach:n,lands:!0}},A=e=>{let t=g(s,e);return l(r=>n.albedo[r]*t[r]*Math.max(0,e)/Math.PI)},O=v(()=>w(a,(e,t)=>((e,t)=>{let n=[0,0,0],r=[0,0,0];for(let a=0;a<6;a++)for(let o=0;o<6;o++){let i=1-2*(a+.5)/6,u=i*t+Math.sqrt(Math.max(0,(1-i*i)*(1-t*t)))*Math.cos(Math.PI*(o+.5)/6),{reach:c,lands:f}=x(e,i),d=[0,0,0],p=S({r:e,mu:i,sun:t,between:u},c,16,(e,t,n)=>{let r=h(e-s),a=g(e,t);for(let e of[0,1,2])d[e]=(d[e]??0)+n[e]*(r.rayleigh[e]+r.mie[e]);return l(e=>(r.rayleigh[e]+r.mie[e])*a[e]*M)}),w=f?A((e*t+c*u)/s):[0,0,0];for(let e of[0,1,2])n[e]=(n[e]??0)+(p.light[e]+p.through[e]*w[e])/36,r[e]=(r[e]??0)+(d[e]??0)/36}return l(e=>(n[e]??0)/(1-Math.min(.95,r[e]??0)))})(s+.01+t*t*(o-s-.02),-.2+.7*e)));e.s(["C",0,n,"$",0,y,"G",0,c,"B",0,A,"U",0,S,"t",0,l,"A",0,x,"W",0,m,"X",0,O,"D",0,(e,n)=>[(n- -.2)/.7,Math.sqrt((0,t.Z)((e-s)/(o-s)))],"V",0,h,"i",0,g])},839100,744630,e=>{"use strict";var t=e.i(555249);e.i(211076);var n=e.i(838275),r=e.i(632756);let a=r.C.ground+.002,s=(e,t)=>{let s=(0,n.Y)(e,t),{reach:o,lands:i}=(0,r.A)(a,e[1]),l={r:a,mu:e[1],sun:t[1],between:s},u=[0,0,0],h=[0,0,0],{light:c,through:f}=(0,r.U)(l,o,32,(e,t,n)=>{let a=(0,r.V)(e-r.C.ground),s=(0,r.i)(e,t),o=(0,r.W)((0,r.X)(),...(0,r.D)(e,t));for(let e of[0,1,2])u[e]=(u[e]??0)+n[e]*a.rayleigh[e]*s[e],h[e]=(h[e]??0)+n[e]*a.mie[e]*s[e];return(0,r.t)(e=>(a.rayleigh[e]+a.mie[e])*o[e])}),d=i?(0,r.B)((a*t[1]+o*s)/r.C.ground):[0,0,0];return{rayleigh:(0,r.t)(e=>u[e]??0),mie:(0,r.t)(e=>h[e]??0),many:(0,r.t)(e=>c[e]+f[e]*d[e])}},o=(e,t)=>{var a,o;let i,l,u,h;return a=s(e,t),l=3/(16*Math.PI)*(1+(i=o=(0,n.Y)(e,t))*i),h=3/(8*Math.PI)*((1-(u=r.C.mie.g)*u)*(1+o*o))/((2+u*u)*(1+u*u-2*u*o)**1.5),(0,r.t)(e=>a.rayleigh[e]*l+a.mie[e]*h+a.many[e])},i=(e,t)=>{let n=Math.hypot(e[0],e[2]),a=[0,0,0];for(let r=0;r<8;r++){let s=Math.sqrt((r+.5)/8),i=Math.sqrt(1-s*s);for(let r=0;r<8;r++){let l=Math.PI*(r+.5)/8,u=o([i*Math.cos(l),t*s,i*Math.sin(l)],[n,e[1],0]);for(let e of[0,1,2])a[e]=(a[e]??0)+u[e]}}return(0,r.t)(e=>(a[e]??0)*Math.PI/64)},l=4*Math.PI/180,u=Math.PI/4,h=e=>{let t=(0,r.i)(a,e[1]),n=8/Math.max(...t),s=e=>(0,r.t)(t=>e[t]*n);return{white:n,sun:s(t),sky:s(i(e,1)),ground:s(i(e,-1)),horizon:s((e=>{let t=Math.hypot(e[0],e[2]),n=[0,0,0];for(let r=0;r<8;r++){let a=u+(Math.PI-u)*(r+.5)/8,s=o([Math.cos(l)*Math.cos(a),Math.sin(l),Math.cos(l)*Math.sin(a)],[t,e[1],0]);for(let e of[0,1,2])n[e]=(n[e]??0)+s[e]}return(0,r.t)(e=>(n[e]??0)*Math.PI/8)})(e))}};e.s(["w",0,a,"Q",0,o,"R",0,h,"B",0,s],744630);let c=Math.PI/180,f=9*c,d=-31*c,p=[Math.cos(f)*Math.cos(d),Math.sin(f),Math.cos(f)*Math.sin(d)],w=h(p),m=w.white,v=w.sun,b=w.sky,g=w.ground,y=w.horizon,E=(0,t.K)("outside/sun",`
const SUN_DIR = ${(0,t.E)(p)};
const SUN_LIGHT = ${(0,t.E)(v)};
const SKY_FILL = ${(0,t.E)(b)};
const GROUND_FILL = ${(0,t.E)(g)};
const HORIZON_FILL = ${(0,t.E)(y)};
`);e.s(["c",0,E,"K",0,p,"d",0,v,"N",0,m],839100)},571893,e=>{"use strict";e.i(530434);var t=e.i(555249);let n=[{name:"viewProjection",type:"mat4x4f",floats:16,doc:"World to clip."},{name:"inverse",type:"mat4x4f",floats:16,doc:"Clip to world."},{name:"eye",type:"vec4f",floats:4,doc:"The eye in the world; w is 1."},{name:"sun",type:"vec4f",floats:4,doc:"Towards the sun; w is 0."},{name:"clock",type:"vec4f",floats:4,doc:"Seconds into the hour, which hour, the screen's width and height."}],r=n.reduce((e,{floats:t})=>e+t,0),a=(0,t.K)("outside/frame",`
struct OutdoorFrame {
${n.map(({name:e,type:t,doc:n})=>`  /// ${n}
  ${e}: ${t},`).join("\n")}
};

@group(0) @binding(0) var<uniform> frame: OutdoorFrame;
`);e.s(["u",0,a,"c",0,r,"C",0,function({viewProjection:e,inverse:t,eye:a,sun:s,seconds:o,hour:i,width:l,height:u}){let h={viewProjection:e,inverse:t,eye:[...a,1],sun:[...s,0],clock:[o,i,l,u]},c=new Float32Array(r),f=0;for(let{name:e,floats:t}of n)c.set(h[e],f),f+=t;return c}])},650727,570029,e=>{"use strict";e.i(317683),e.i(675131),e.i(702239);var t=e.i(748618),n=e.i(257349),r=e.i(555249),a=e.i(687944),s=e.i(969716);e.i(530434);let o=(0,r.K)("outside/shore-wetness-numbers",`
const WAVES_BACK = ${(0,r.W)(6)};
const NEVER_WET = ${(0,r.W)(1e3)};
const DRY_SECONDS = ${(0,r.W)(28)};
const FILM_FROM = ${(0,r.W)(.4)};
const FILM_TO = ${(0,r.W)(5)};
`),i=(0,r.K)("nature/shared/shore/wetness",`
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
`,o,s.f,a.f,t.f,n.U);e.s(["f",0,i],570029),e.s([],650727)},317683,675131,e=>{"use strict";e.i(530434);var t=e.i(555249),n=e.i(334461);e.i(812361);var r=e.i(789137),a=e.i(393592);let s=[[4.5,3,.07],[10,6,.1],[21,12,.12]],o=a.F.struct({longer:a.F.uniform(0,1),start:a.F.uniform(0,1)}),i=(0,r.D)(n.y),l=(0,a.P)(a.F.struct({short:o,middle:o,long:o}),e=>i(`island/sea/cusps/${e}`)),u=[l.short,l.middle,l.long].map(({longer:e,start:t},n)=>{let[r=1,a=0,o=0]=s[n]??[];return[1/(r+a*e),o,t]});e.s(["$",0,u,"O",0,e=>u.reduce((t,[r,a,s])=>t+a*Math.sin(n.o*(r*e+s)),1)],675131);let h=(0,t.K)("outside/shore-cusped",`
fn cusped(across: f32) -> f32 {
  return 1.0
    + ${u.map(([e,r,a])=>`${(0,t.W)(r)} * sin(${(0,t.W)(n.o)} * (${(0,t.W)(e)} * across + ${(0,t.W)(a)}))`).join("\n    + ")};
}
`);e.s(["f",0,h],317683)},257349,e=>{"use strict";e.i(530434);var t=e.i(555249),n=e.i(334461);let r=1/12,a=Math.sqrt(30/n.w)/r,s=[.8,1.15],o=(0,t.K)("outside/water-level-numbers",`
const SWELL_FEELS = ${(0,t.W)(30)};
const BEACH_SLOPE = ${(0,t.W)(r)};
const SHORE_SHALLOWEST = ${(0,t.W)(.3)};
const SHORE_LAG = ${(0,t.W)(a)};
const SHORE_FACING_REACH = ${(0,t.W)(4)};
const SHORE_LEE = ${(0,t.W)(.3)};
const SHOALS_FROM = ${(0,t.W)(4.55)};
const SURF_SHARE = ${(0,t.W)(.62)};
const BREAKS_FROM = ${(0,t.W)(s[0])};
const BREAKS_TO = ${(0,t.W)(s[1])};
const RUNUP_SHARE = ${(0,t.W)(.55)};
const SHEET_THICK = ${(0,t.W)(1.5)};
const SHEET_GATHERS = ${(0,t.W)(.5)};
const SHEET_REACHES = ${(0,t.W)(.6)};
const SHEET_SINKS = ${(0,t.W)(.1)};
const SHEET_SINKS_UNDER = ${(0,t.W)(.01)};
const DRY_UNDER = ${(0,t.W)(.03)};
const SHORE_ROUND = ${(0,t.W)(.012)};
`);e.s(["$",0,r,"f",0,s,"x",0,.03,"W",0,.55,"c",0,.5,"Y",0,.6,"P",0,.1,"Q",0,.01,"E",0,1.5,"Z",0,4.55,"w",0,4,"u",0,a,"L",0,.3,"U",0,o,"m",0,.012,"n",0,.3,"H",0,.62,"a",0,30])},748618,e=>{"use strict";var t=e.i(555249),n=e.i(334461),r=e.i(386004),a=e.i(687944),s=e.i(969716),o=e.i(257349);let i=(0,t.K)("nature/shared/shore/shore-level",`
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
`,n.R,s.f,r.f,a.f,o.U);e.s(["f",0,i])},702239,e=>{"use strict";var t=e.i(10012),n=e.i(334461),r=e.i(257349);let a=e=>Math.max(-e,0)+r.n;function s(e){let t=Math.sqrt(Math.min(e/r.a,1));return r.u*(1-t)*(1-t)}let o=(e,t)=>e*Math.max(1,(r.Z/a(t))**.25);function i(e,a,s,o){let i=(0,n.Z)(e),l=a-i,u=Math.sqrt(2*n.w*(r.W*n.$*o*(0,n.x)(i))),h=Math.max(s,0)/r.$,c=u-.5*n.w*r.$*l-h/Math.max(l,.001);return l<=0||c<=0?0:r.E*c*c/(9*n.w)*(0,t.j)(0,r.c,l)*Math.exp(Math.min(s,0)/.25)}e.s(["V",0,e=>(0,t.h)(r.L,1,(0,t.j)(-.6,.7,e)),"k",0,s,"W",0,a,"m",0,function(e,t,s){var o;let i,l=(i=Math.sqrt(Math.min((o=a(s))/r.a,1)),r.u*(1-i)/Math.sqrt(o*r.a)),u=1/n.O;return(u+l*e)/Math.sqrt(u*u+2*u*l*e+l*l*t*t)},"i",0,function(e,l,u,h,c){let f,d,p,w,m,v,b=c-e/n.O-s(a(l)),g=u*h,y=Math.floor((0,n.N)(b)),E=Math.max(i(y,b,l,g),i(y-1,b,l,g)),M=l<0?(d=o(f=.5*n.$*u*(0,n.x)(b),l)/Math.max(-(.5*r.H*l),1e-4),p=.5*r.H*Math.max(-l,0),w=Math.min(o(f,l),p),v=(m=(0,n.N)(b))-Math.floor(m),w*(0,t.h)((0,n.e)(v,.75*Math.min(d,1)),(0,n.H)(v),(0,t.j)(r.f[0],r.f[1],d))):l-r.x*(0,t.j)(0,.05,l);if(E<=0)return M;let S=Math.max(l,0)+E-(l<0?r.P*(1-(0,t.j)(0,r.Q,E)):0);return(0,t.h)(M,.5*(M+S+Math.sqrt((M-S)*(M-S)+r.m*r.m)),(0,t.j)(-r.Y,-.1,l))}])},464455,e=>{"use strict";e.i(334461),e.i(386004),e.i(687944),e.s([])},386004,687944,e=>{"use strict";e.i(530434);var t=e.i(555249),n=e.i(334461);let r=(0,t.K)("outside/swell-course",`
const SWELL_RUNS = ${(0,t.E)(n.p)};
const SWELL_RUNS_X = ${(0,t.W)(n.p[0])};
const SWELL_RUNS_Z = ${(0,t.W)(n.p[1])};
/// Seconds the open swell takes over a metre.
const SWELL_PACE = ${(0,t.W)(1/n.O)};
`);e.s(["f",0,r],386004);let a=(0,t.K)("outside/swell-numbers",`
const SEA_GRAVITY = ${(0,t.W)(n.w)};
const SWELL_HEIGHT = ${(0,t.W)(n.$)};
const HOUR_SECONDS = ${(0,t.W)(n.Y)};
const RADIANS_A_TURN = ${(0,t.W)(n.o)};
const WAVES = ${(0,t.W)(n.a)};
const PERIOD = ${(0,t.W)(n.B)};
const BORE_FACE = ${(0,t.W)(n.n)};
const BORE_FACE_SPAN = ${(0,t.W)(1-n.n)};
const BORE_FALL = ${(0,t.W)(n.j)};
const BORE_MEAN = ${(0,t.W)(n.M)};
`);e.s(["f",0,a],687944)},969716,e=>{"use strict";var t=e.i(555249),n=e.i(334461),r=e.i(687944);let a=(0,t.K)("nature/shared/swell/swell-train",`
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
`,n.R,r.f);e.s(["f",0,a])},334461,e=>{"use strict";e.i(530434);var t=e.i(555249);e.i(812361);var n=e.i(789137),r=e.i(393592);let a=2*Math.PI,s=3600/420,o=3600/420*9.81/a,i=[Math.SQRT1_2,-Math.SQRT1_2],l=[[31,13,1],[53,17,1],[89,17,1]],u=[[19,9,.22],[37,9,.16],[61,13,.1]],h=e=>r.F.struct({cycles:r.F.pick(e),weight:r.F.uniform(.75,1.25),start:r.F.uniform(0,1)}),c=e=>r.F.struct({slow:h(e[0]?.[1]??1),middle:h(e[1]?.[1]??1),quick:h(e[2]?.[1]??1)}),f=(0,n.D)("0"),d=(0,r.P)(r.F.struct({drift:c(l),sets:c(u)}),e=>f(`island/sea/swell/${e}`));function p({slow:e,middle:t,quick:n},r,a,s){let o=[e,t,n].map(({cycles:e,weight:t,start:n},a)=>{let[s=1,,o=1]=r[a]??[];return{cycles:s+e,share:o*t,start:n}}),i=o.reduce((e,{share:t})=>e+t,0);return o.map(({cycles:e,share:t,start:n})=>[e,a*t/i*s(e),n])}let w=p(d.drift,l,.165,e=>420/(a*e)),m=p(d.sets,u,.47,()=>1),v=(e,t)=>e.reduce((e,[n,r,s])=>e+r*Math.sin(a*(n*t/3600+s)),0),b=e=>e.map(([e,n,r])=>`${(0,t.W)(n)} * sin(${(0,t.W)(a)} * fract(${(0,t.W)(e)} * tau / ${(0,t.W)(3600)} + ${(0,t.W)(r)}))`).join("\n    + "),g=(1-Math.exp(-3))/3,y=(0,t.K)("outside/swell",`
fn swellDrift(tau: f32) -> f32 {
  return ${b(w)};
}

fn setsAt(tau: f32) -> f32 {
  return 1.0
    + ${b(m)};
}
`);e.s(["n",0,.955,"j",0,3,"M",0,g,"O",0,o,"Y",0,3600,"B",0,s,"o",0,a,"w",0,9.81,"y",0,"0","$",0,.4,"p",0,i,"R",0,y,"a",0,420,"H",0,function(e){let t=Math.min(Math.max((e-.955)/(1-.955),0),1),n=Math.exp(-3*e);return 2.1*(n+t*t*(3-2*t)*(1-n)-g)},"Z",0,function(e){let t=e*s;for(let n=0;n<5;n+=1)t=(e-v(w,t))*s;return t},"e",0,function(e,t){let n=Math.sqrt(1-t*t),r=Math.cos(a*e);return n*(r-t/(1+n))/(1-t*r)},"x",0,e=>1+v(m,e),"N",0,e=>420*e/3600+v(w,e)])},595897,e=>{"use strict";var t=e.i(942815);let n=(0,e.i(555249).K)("nature/shared/water/caustics",`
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
`,t.f);e.s(["f",0,n])},7705,e=>{"use strict";e.i(595897),e.i(864925),e.i(981761),e.s([])},864925,56269,981761,e=>{"use strict";var t=e.i(555249),n=e.i(839100),r=e.i(571893);e.i(530434);let a=[.42,.063,.022],s=[.0035,.0048,.0062],o=a.map((e,t)=>e+(s[t]??0)/.0183),i=(0,t.K)("sea/water-optics",`
const ABSORB = ${(0,t.E)(a)};
const BACKSCATTER = ${(0,t.E)(s)};
const ATTENUATE = ${(0,t.E)(o)};
`);e.s(["f",0,i],56269);let l=(0,t.K)("nature/shared/water/water-light",`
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
`,i);e.s(["f",0,l],981761);let u=(0,t.K)("nature/shared/water/water-body",`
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
`,r.u,n.c,i,l);e.s(["f",0,u],864925)},10012,e=>{"use strict";let t=(e,t,n)=>Math.min(n,Math.max(t,e)),n=e=>t(e,0,1),r=(e,t,r)=>n((e-t)/(r-t)),a=e=>{let t=n(e);return t*t*(3-2*t)};e.s(["Y",0,(e,t,r,s=1.2)=>a(n((e-t)/s))*a(n((r-e)/s)),"O",0,t,"Z",0,n,"h",0,(e,t,n)=>e+(t-e)*n,"C",0,r,"k",0,a,"j",0,(e,t,n)=>a(r(n,e,t)),"e",0,e=>.5-Math.sin(Math.asin(1-2*n(e))/3)])},38055,e=>{"use strict";async function t(e){return new Promise((t,n)=>{e.addEventListener("success",()=>{t(e.result)}),e.addEventListener("error",()=>{n(e.error??Error("IndexedDB request failed"))})})}async function n(e){return new Promise((t,n)=>{e.addEventListener("complete",()=>{t()});let r=()=>{n(e.error??Error("IndexedDB write aborted"))};e.addEventListener("error",r),e.addEventListener("abort",r)})}async function r(e,t,n=1){let a,s;try{a=globalThis.indexedDB.open(e,n)}catch{return}a.addEventListener("upgradeneeded",()=>{t(a.result)});let o=!1,i=new Promise(e=>{a.addEventListener("success",()=>{o?a.result.close():e(a.result)}),a.addEventListener("error",()=>{e(void 0)})}),l=new Promise(e=>{s=setTimeout(()=>{e(void 0)},2e3)}),u=await Promise.race([i,l]);return clearTimeout(s),void 0===u&&(o=!0),u}e.s(["r",0,t,"j",0,n,"L",0,r])}]);