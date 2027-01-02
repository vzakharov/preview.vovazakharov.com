(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,134414,462901,283114,549453,444310,142939,e=>{"use strict";let t,a;e.s(["f",0,e=>"eye"in e],134414),e.i(211076);var r=e.i(838275);let n=(e,t,a,r)=>[e[0]*t+a[0]*r,e[1]*t+a[1]*r,e[2]*t+a[2]*r];var s=e.i(215498);e.i(99354);var i=e.i(303018),o=e.i(521714),l=e.i(195387);e.i(486414);var f=e.i(518722);e.i(372443);var d=e.i(928977),h=e.i(510695),u=e.i(571893),c=e.i(519609),m=e.i(977370);e.i(608989);var p=e.i(360922);e.i(952426);var g=e.i(492917),w=e.i(78693),v=e.i(361476),b=e.i(555249);let x=(0,b.K)("nature/shared/world/ground-wetness",`
/// The ground at \`xz\` in the world frame, \`t\` seconds into the hour: x how
/// damp it is (1 soaked), y how much of a film of water stands on it (1 a
/// mirror).
fn groundWetness(xz: vec2f, t: f32) -> vec2f {
  return vec2f(0.0);
}
`);var y=e.i(263237),S=e.i(899209);e.i(530434);let k=new Set([v.f,x,y.f,S.f]),E=(e,t,...a)=>(0,b.K)(e.id,t,...a);var L=e.i(713106),_=e.i(218812),T=e.i(544716),A=e.i(418942),R=e.i(839100),D=e.i(829809),O=e.i(347654);let z=(0,r.F)((0,r.g)(f.a.max,f.a.min,-1),.5);(0,r.g)(f.a.min,z);let N=[[1,0,0],[0,1,0],[0,0,1]].map(e=>{let[t,a,n]=(0,r.t)(e,R.K),s=Math.hypot(t,a,n),i=[t/s,a/s,n/s];return{facing:i,reach:(0,r.Y)(z,[Math.abs(i[0]),Math.abs(i[1]),Math.abs(i[2])])}}).map(({facing:e,reach:t})=>(0,b.E)([...e,t])).join(",\n  "),M=(0,b.K)("outside/cube-shadow-numbers",`
const SHADOW_CRISP = ${(0,b.W)(.003)};
const SHADOW_BEHIND = ${(0,b.W)(.05)};
/// The cube's outline as the sun sees it: the way each pair of its sides
/// faces across the rays, and how far from the cube's middle they stand.
const CUBE_OUTLINE = array<vec4f, 3>(
  ${N}
);
`),U=(0,b.K)("outside/cube-state",`
struct CubeState {
  /// x is 1 while the ladder stands at the doorway, 0 once it is gone.
  ladder: vec4f,
};

@group(0) @binding(1) var<uniform> cubeState: CubeState;
`),H=(0,b.K)("cube/widgets/outdoors/stage/lib/cube-shadow",`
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
`,D.f,M,f.o,O.$,U,R.c),I=(0,b.K)("cube/widgets/outdoors/stage/lib/scene-output",`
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
`);var G=e.i(850725),P=e.i(569872);e.i(7705);var B=e.i(864925);let F=(0,b.K)("sky/sky-shader-numbers",`
const FAR_METRES = ${(0,b.W)(m.q)};
`),W=(0,b.K)("cube/widgets/outdoors/surface/dome/lib/sky-shader",`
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
`,u.u,c.f,I,m.J,B.f,G.f,F,P.f);var C=e.i(680035),V=e.i(942815),K=e.i(980823),$=e.i(888350),q=e.i(96790);let Y=(0,b.K)("nature/shared/sand/sand-grain",`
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
`,V.f,K.f,$.f,q.f),X=(0,b.K)("nature/shared/sand/sand-material",`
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
`,x,g.f,R.c,C.f,Y,K.f,$.f,q.f);var j=e.i(981761);let Z={spokes:384,rings:500,inner:.4,growth:1.014},Q=(0,b.K)("sand/sand-mesh-numbers",`
const SAND_SPOKES = ${String(Z.spokes)}u;
/// The angle between neighbouring spokes, radians.
const SAND_SPOKE_TURN = ${(0,b.W)(2*Math.PI/Z.spokes)};
const SAND_INNER = ${(0,b.W)(Z.inner)};
const SAND_GROWTH = ${(0,b.W)(Z.growth)};
/// \`log(SAND_GROWTH)\`: a ring's spacing over its radius plus \`SAND_INNER\`.
const SAND_GROWTH_LOG = ${(0,b.W)(Math.log(Z.growth))};
`),J=(0,b.K)("cube/widgets/outdoors/surface/sand/lib/sand-shader",`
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
`,d.f,H,L.W,u.u,c.f,I,B.f,j.f,X,Q,K.f,$.f);var ee=e.i(990606);let et=["side","top","underside","reveal","stile","rung"],ea=ee.G*ee.H,er=[[0,1,2],[1,2,0],[2,0,1]];e.i(812361);var en=e.i(789137),es=e.i(393592);let ei=(0,en.D)("0"),{salt:eo}=(0,es.P)(es.F.struct({salt:es.F.uniform(0,0x80000000)}),e=>ei(`cube/shell/${e}`)),el=(0,b.K)("shell/salt",`
const SHELL_SALT = ${Math.floor(eo)}u;
`),ef=(0,b.K)("cube/widgets/outdoors/surface/shell/lib/shell-material",`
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
`,u.u,g.f,R.c,V.f,el),ed=e=>(et.indexOf(e)-.5).toFixed(1),eh=(0,b.K)("shell/shader-numbers",`
const SHELL_TOP_FROM = ${ed("top")};
const SHELL_UNDERSIDE_FROM = ${ed("underside")};
const SHELL_REVEAL_FROM = ${ed("reveal")};
const SHELL_STILE_FROM = ${ed("stile")};
const SHELL_RUNG_FROM = ${ed("rung")};
`),eu=(0,b.K)("cube/widgets/outdoors/surface/shell/lib/shell-shader",`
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
`,c.f,u.u,I,U,f.o,O.$,H,d.f,R.c,V.f,ef,el,eh),ec={seam:[c.f,g.f,d.f,h.f,L.W,A.f,H],sky:[W],skyClouds:[w.f],sand:[J],shell:[eu],sea:[p.f]},em=[E(v.f,`
fn groundHeight(xz: vec2f) -> f32 {
  return islandHeight(xz);
}

fn groundRise(xz: vec2f) -> vec2f {
  return shoreRise(xz);
}
`,L.W,A.f),E(x,`
fn groundWetness(xz: vec2f, t: f32) -> vec2f {
  return shoreWetness(xz, t);
}
`,T.f),E(y.f,`
fn seaLevel(xz: vec2f, t: f32) -> f32 {
  return waterLevel(xz, t);
}

fn shoreCusp(xz: vec2f) -> f32 {
  return cuspAt(xz);
}
`,A.f,_.f),E(S.f,`
fn sunShadow(p: vec3f) -> f32 {
  return cubeShadow(p);
}
`,H)],ep=e=>{let t,a,r,n;return`diagnostic(off, derivative_uniformity);
${t=new Map(em.map(e=>[e.id,e])),a=new Map,r=new Set,n=e=>{let s=a.get(e);if(void 0!==s)return s;if(k.has(e)){let r=t.get(e.id);if(void 0===r)throw Error(`Nothing supplies the world's ${e.id}`);let s=n(r);return a.set(e,s),s}if(r.has(e))throw Error(`${e.id} needs a slot whose supply needs it`);r.add(e);let i={...e,needs:e.needs.map(e=>n(e))};return r.delete(e),a.set(e,i),i},(0,b.a)(e.map(e=>n(e)))}`};async function eg(e){let{messages:t}=await e.getCompilationInfo(),a=t.filter(({type:e})=>"error"===e);return 0===a.length?null:a.map(({lineNum:e,linePos:t,message:a})=>`${String(e)}:${String(t)} ${a}`).join("; ")}async function ew(e,t,a){let r=e.createShaderModule({label:t,code:a}),n=await eg(r);if(null!==n)throw Error(`${t}: ${n}`);return r}e.s(["K",0,ec,"D",0,ep],462901),e.s(["f",0,ew],283114);let ev=["sky","sand","shell","sea"],eb=async({device:e,shader:t,pipeline:a})=>{let r=function(){let{spokes:e,rings:t}=Z,a=new Uint32Array((t-1)*e*6),r=0;for(let n=0;n<t-1;n+=1)for(let t=0;t<e;t+=1){let s=n*e+t,i=n*e+(t+1)%e,o=s+e,l=i+e;a.set([s,o,l,s,l,i],r),r+=6}return a}(),n=e.createBuffer({label:"sand indices",size:r.byteLength,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST});e.queue.writeBuffer(n,0,r);let s=await a({label:"sand",module:await t("sand",[J]),depth:"solid",cullMode:"none"});return{draw(e){e.setPipeline(s),e.setIndexBuffer(n,"uint32"),e.drawIndexed(r.length)},dispose(){n.destroy()}}};e.i(615666);var ex=e.i(89430),ey=e.i(124498),eS=e.i(556284),ek=e.i(796515);let eE=2*Math.PI;function eL({inverse:e,eye:t},a,r){let[n=0,s=0,i=0,o=1]=[0,1,2,3].map(t=>a*(e[t]??0)+r*(e[4+t]??0)+.5*(e[8+t]??0)+(e[12+t]??0));return[n/o-t[0],s/o-t[1],i/o-t[2]]}let e_=async({device:e,shader:t,pipeline:a})=>{let r=(0,ex.f)(e,eS.s),n=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX,buffer:{}},{binding:1,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,sampler:{}},...[2,3,4].map(e=>({binding:e,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,texture:{viewDimension:"2d-array"}}))]}),s=await a({label:"sea",module:await t("sea",ec.sea),depth:"solid",vertex:"seaVertex",fragment:"seaFragment",groups:[n],cullMode:"none"}),i=new Float32Array(4),o=e.createBuffer({size:i.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),l=function(){let e=new Uint32Array((ey.L-1)*ey.Q*6),t=ey.Q+1,a=0;for(let r=0;r<ey.L-1;r+=1)for(let n=0;n<ey.Q;n+=1){let s=r*t+n,i=s+t;e.set([s,s+1,i,s+1,i+1,i],a),a+=6}return e}(),f=e.createBuffer({size:l.byteLength,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST});e.queue.writeBuffer(f,0,l);let d=e.createBindGroup({layout:n,entries:[{binding:0,resource:{buffer:o}},{binding:1,resource:e.createSampler({addressModeU:"repeat",addressModeV:"repeat",magFilter:"linear",minFilter:"linear",mipmapFilter:"linear",maxAnisotropy:16})},{binding:2,resource:r.shift},{binding:3,resource:r.slope},{binding:4,resource:r.moment}]});return{prepare:(t,a)=>{r.run(t,a);let{yaw:n,sector:s}=function(e){let[t,,a]=eL(e,0,0),r=Math.atan2(a,t),n=0;for(let t=0;t<9;t+=1){let a=2*t/8-1;for(let[t,s]of[[-1,a],[1,a],[a,-1],[a,1]]){let[a,i,o]=eL(e,t,s);if(i>.05*Math.hypot(a,o))continue;let l=Math.atan2(o,a)-r;n=Math.max(n,Math.abs((0,ek.D)(l)))}}let s=2*n*1.15;return{yaw:r,sector:s>.7*eE?eE:s}}(a),l=s/ey.Q;i.set([Math.round(n/l)*l,s]),e.queue.writeBuffer(o,0,i)},draw:e=>{e.setPipeline(s),e.setBindGroup(1,d),e.setIndexBuffer(f,"uint32"),e.drawIndexed(l.length)},dispose:()=>{r.dispose(),o.destroy(),f.destroy()}}},eT=[3,3,2,1],eA={1:"float32",2:"float32x2",3:"float32x3"},eR=Float32Array.BYTES_PER_ELEMENT,eD="rgba16float",eO={sky:async({device:e,layout:t,group:a,shader:r,pipeline:n})=>{let s=await r("sky clouds",ec.skyClouds),i=await e.createRenderPipelineAsync({label:"sky clouds",layout:e.createPipelineLayout({bindGroupLayouts:[t]}),vertex:{module:s,entryPoint:"cloudVertex"},fragment:{module:s,entryPoint:"cloudFragment",targets:[{format:eD}]}}),o=e.createBindGroupLayout({label:"sky backdrop clouds",entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}}]}),l=e.createSampler({magFilter:"linear",minFilter:"linear"}),f=await n({label:"sky",module:await r("sky",ec.sky),depth:"backdrop",vertex:"backdropVertex",groups:[o]}),d=null;return{prepare(t,r,n){let s=t.beginRenderPass({label:"sky clouds",colorAttachments:[{view:((t,a)=>{let r=Math.max(1,Math.ceil(t.width/4/a)),n=Math.max(1,Math.ceil(t.height/4/a));if(d?.width===r&&d.height===n)return d;d?.sky.destroy();let s=e.createTexture({label:"sky clouds",size:[r,n],format:eD,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING});return d={width:r,height:n,sky:s,group:e.createBindGroup({layout:o,entries:[{binding:0,resource:s.createView()},{binding:1,resource:l}]})}})(r,n).sky.createView(),loadOp:"clear",storeOp:"store"}]});s.setPipeline(i),s.setBindGroup(0,a),s.draw(3),s.end()},draw(e){null!==d&&(e.setPipeline(f),e.setBindGroup(1,d.group),e.draw(3))},dispose(){d?.sky.destroy()}}},sand:eb,shell:async({device:e,shader:t,pipeline:a})=>{let n,s,i,o=new Float32Array([...function(){let{min:e,max:t}=f.a,[a,r]=[t[0]-e[0],t[1]-e[1]],n=[0,-r,0],s=(e,t)=>({corner:e,u:t,v:n,onFace:[0,0],kind:"side"}),i={from:f.V.min[2]-e[2],to:f.V.max[2]-e[2],head:t[1]-f.V.max[1],sill:t[1]-f.V.min[1]},o=(a,r,n,s)=>({corner:[t[0],t[1]-n,e[2]+a],u:[0,0,r-a],v:[0,n-s,0],onFace:[a,n],kind:"side"});return[s([e[0],t[1],t[2]],[0,0,-a]),s([t[0],t[1],t[2]],[-a,0,0]),s([e[0],t[1],e[2]],[a,0,0]),o(0,i.from,0,r),o(i.to,a,0,r),o(i.from,i.to,0,i.head),o(i.from,i.to,i.sill,r)]}(),...function(){let{min:e,max:t}=f.a,a=t[0]-e[0];return[{corner:[e[0],t[1],e[2]],u:[0,0,a],v:[a,0,0],onFace:[0,0],kind:"top"},{corner:[e[0],e[1],e[2]],u:[a,0,0],v:[0,0,a],onFace:[0,0],kind:"underside"}]}(),...function(){let{min:e,max:t}=f.V,[a,r]=[t[1]-e[1],t[2]-e[2]],n=[-ea,0,0],s=f.a.max[0];return[{corner:[s,e[1],e[2]],u:[0,a,0],v:n,onFace:[0,0],kind:"reveal"},{corner:[s,e[1],t[2]],u:n,v:[0,a,0],onFace:[0,0],kind:"reveal"},{corner:[s,t[1],e[2]],u:[0,0,r],v:n,onFace:[0,0],kind:"reveal"}]}(),...(n=(0,r.g)(O.l.foot,O.H,O.l.length/2),[...[-1,1].flatMap(e=>{var t,a;return t=(0,r.g)(n,O.t,e*O.l.wide/2),a=[(0,r.F)(O.H,O.l.length/2),(0,r.F)(O.t,O.l.stile.across/2),(0,r.F)(O._,O.l.stile.through/2)],er.flatMap(([e,n,s])=>[1,-1].map(i=>{let o=(0,r.g)(t,a[e],i),[l,f]=i>0?[a[n],a[s]]:[a[s],a[n]];return{corner:(0,r.g)((0,r.g)(o,l,-1),f,-1),u:(0,r.F)(l,2),v:(0,r.F)(f,2),onFace:[0,0],kind:"stile"}}))}),...O.l.rungs.flatMap(e=>{let t,a,n;return t=O.l.rung.tall/2,a=e=>{let a=e/8*2*Math.PI;return(0,r.g)((0,r.F)(O.H,t*Math.cos(a)),O._,t*Math.sin(a))},n=(0,r.g)(e,O.t,-O.l.wide/2),Array.from({length:8},(e,t)=>{let s=a(t);return{corner:(0,r.g)(n,s),u:(0,r.F)(O.t,O.l.wide),v:(0,r.g)(a(t+1),s,-1),onFace:[0,0],kind:"rung"}})})])].flatMap(e=>(function({corner:e,u:t,v:a,onFace:n,kind:s}){let[i,o,l]=(0,r.t)(t,a),f=Math.hypot(i,o,l),[d,h]=[Math.hypot(...t),Math.hypot(...a)],u=et.indexOf(s);return[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]].flatMap(([s,c])=>[...(0,r.g)((0,r.g)(e,t,s),a,c),i/f,o/f,l/f,n[0]+s*d,n[1]+c*h,u])})(e))),l=e.createBuffer({label:"shell vertices",size:o.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST});e.queue.writeBuffer(l,0,o);let d=await a({label:"shell",module:await t("shell",ec.shell),depth:"solid",buffers:[(s=0,i=eT.map((e,t)=>{let a={shaderLocation:t,offset:s,format:eA[e]};return s+=e*eR,a}),{arrayStride:9*eR,attributes:i})],cullMode:"none"});return{draw:e=>{e.setPipeline(d),e.setVertexBuffer(0,l),e.draw(o.length/9)},dispose:()=>{l.destroy()}}},sea:e_},ez=ev.filter(e=>"sea"!==e),eN=ev.filter(e=>"sea"===e);async function eM(e,{targets:t,depthFormat:a}){let r=e.createBuffer({size:4*u.c,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),n=e.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),s=[r,n],i=e.createBindGroupLayout({entries:s.map((e,t)=>({binding:t,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{}}))}),o=e.createBindGroup({layout:i,entries:s.map((e,t)=>({binding:t,resource:{buffer:e}}))}),l={device:e,layout:i,group:o,shader:async(t,a)=>ew(e,`The outdoor ${t} shader`,ep(a)),pipeline:async({label:r,module:n,depth:s,vertex:o="vertexMain",fragment:l="fragmentMain",buffers:f=[],groups:d=[],cullMode:h="back"})=>e.createRenderPipelineAsync({label:r,layout:e.createPipelineLayout({bindGroupLayouts:[i,...d]}),vertex:{module:n,entryPoint:o,buffers:f},fragment:{module:n,entryPoint:l,targets:t},primitive:{topology:"triangle-list",cullMode:h},depthStencil:{format:a,depthWriteEnabled:"solid"===s,depthCompare:"solid"===s?"greater":"always"}})},f=new Map(await Promise.all(ev.map(async e=>[e,await eO[e](l)]))),d=(e,t)=>{for(let a of(e.setBindGroup(0,o),t))f.get(a)?.draw(e)};return{prepare:(t,a,s)=>{for(let i of(e.queue.writeBuffer(r,0,(0,u.C)(a)),e.queue.writeBuffer(n,0,(({ladderGone:e})=>new Float32Array([+(!0!==e),0,0,0]))(a)),f.values()))i.prepare?.(t,a,s)},behind:e=>{d(e,ez)},over:e=>{d(e,eN)},dispose:()=>{for(let e of f.values())e.dispose();r.destroy(),n.destroy()}}}e.s(["f",0,eM],549453),e.s([],444310);let eU=24,eH=e=>Math.tan(l.A/2)*e;function eI({yaw:e,elevation:t}){let a=Math.cos(t);return[a*Math.cos(e),Math.sin(t),a*Math.sin(e)]}let eG=(e,t,a,i,{roll:o=0,far:f=eU*i,fov:d=l.A}={})=>{var h;let u,c;return(0,s.F)((h=.004*i,u=1/Math.tan(d/2),c=f-h,Float32Array.of(u/a,0,0,0,0,u,0,0,0,0,h/c,-1,0,0,h*f/c,0)),function(e,t,a=0){let s=(0,r.Z)([-t[0],-t[1],-t[2]]),i=(0,r.Z)((0,r.t)([0,1,0],s)),o=(0,r.t)(s,i),l=n(i,Math.cos(a),o,-Math.sin(a)),f=n(o,Math.cos(a),i,Math.sin(a));return Float32Array.of(l[0],f[0],s[0],0,l[1],f[1],s[1],0,l[2],f[2],s[2],0,-(0,r.Y)(l,e),-(0,r.Y)(f,e),-(0,r.Y)(s,e),1)}(t,eI(e),o))},eP=m.q/i.F,eB=(t=(0,f.f)([0,0,0]),a=e=>(0,f.f)(e).map((e,a)=>e-(t[a]??0)),Float32Array.of(...a([1,0,0]),0,...a([0,1,0]),0,...a([0,0,1]),0,...t,1));e.s(["y",0,eU,"i",0,eP,"c",0,e=>2*Math.atan(eH(e)),"X",0,eI,"$",0,({yaw:e,elevation:t})=>({yaw:(0,o.r)(e),elevation:t}),"a",0,eH,"m",0,({viewProjection:e,eye:t})=>({viewProjection:(0,s.F)(e,eB),eye:(0,f.H)(t)}),"H",0,({eye:e,yaw:t,elevation:a,roll:r},n)=>({viewProjection:eG({yaw:t,elevation:a},e,n,i.F,{roll:r,far:m.q}),eye:e}),"l",0,eG],142939)},27736,298878,464013,978886,79403,71759,548970,731019,84678,e=>{"use strict";e.i(586430);var t=e.i(442071);e.i(897960);var a=e.i(916649),r=e.i(440412);e.i(530434);var n=e.i(555249);e.i(186104);var s=e.i(959376),i=e.i(760864),o=e.i(219810);let l={arrayStride:48,stepMode:"instance",attributes:[0,1,2,3].map(e=>({shaderLocation:e,offset:12*e,format:"float32x3"}))},f=({points:e})=>1===e.length?1:Math.max(0,e.length-1),d=({origin:e,roomSide:t},a)=>(0,s.Y)(e,(0,o.f)(a,t));e.s(["V",0,l,"$",0,function(e,t){let a=0;for(let t of e)a+=f(t);let r=new Float32Array(12*a),n=new Map,s=0;for(let a of e){let{points:e,outward:o,strokeWide:l,hides:h,isOneSided:u,room:c}=a,m=(0,i.h)(c),p=n.get(m)??t(c);n.set(m,p);let g=[l/2*p.roomSide,h,+!!u];for(let t=0;t<f(a);t+=1){let a=e[t],n=e[t+1]??a;if(void 0===a||void 0===n)break;r.set([...d(p,a),...d(p,n),...o,...g],s),s+=12}}return{data:r,count:a}}],298878);var h=e.i(219323);let u=(0,n.K)("cube/pages/cube/mesh/lib/lens-stage",`
/// How many bulbs light a frame at the most.
const BULBS = 16;

struct Uniforms {
  viewProjection: mat4x4f,
  /// The eye, in its own frame.
  eye: vec4f,
  /// Seconds into the shared clock's hour, which hour, and the screen's size.
  clock: vec4f,
  /// What the outside's lens is set to: its exposure, how far the eyelids
  /// are open, 0 shut to 1, and how far indoors the eye is, 0 to 1.
  lens: vec4f,
  /// The state the eye is in: how far a drowsy one darkens the frame's
  /// corners, 0 not at all, and how absorbed it is, as a \`Lens\` has it.
  state: vec4f,
  /// A burning body's fire: where it is in the eye's frame, and in \`w\` how
  /// strong, 0 where nothing burns.
  fire: vec4f,
  /// The flame in the viewer's hand: from the eye to it, in the eye's own
  /// frame, and its strength, 0 where there is none.
  glow: vec4f,
  /// The restroom with a player's drawing up, by its column and row as a
  /// \`Surf\` has them, both below 0 where there is none, and in \`z\` the share of
  /// their light its lamps have left.
  lamps: vec4f,
  /// The bulbs of the tunnels near by, nearest first: where each is in the
  /// eye's frame, and in \`w\` the share of its full light it gives, a lamp of a
  /// station's below 0 and 0 after the last.
  bulbs: array<vec4f, BULBS>,
}

@group(0) @binding(0) var<uniform> uniforms: Uniforms;

/// \`colour\` at \`uv\`, darkened towards the corners as far as the drowsy eye
/// says: what hides the blur a turn brings in at the frame's edge.
fn vignetted(colour: vec3f, uv: vec2f) -> vec3f {
  let out = length(uv - 0.5) * 1.25;
  return colour * (1.0 - uniforms.state.x * smoothstep(0.35, 1.0, out));
}

fn lensOf(at: vec4f) -> Lens {
  var l: Lens;
  l.pixel = at.xy;
  l.size = uniforms.clock.zw;
  l.uv = at.xy / l.size;
  l.time = uniforms.clock.x;
  l.hour = u32(uniforms.clock.y);
  l.absorbed = uniforms.state.y;
  return l;
}
`,h.f);e.s(["f",0,u],464013);var c=e.i(835221);let m=[{name:"position",type:"vec3f",format:"float32x3",words:3},{name:"normal",type:"vec3f",format:"float32x3",words:3},{name:"local",type:"vec3f",format:"float32x3",words:3},{name:"tex",type:"vec2f",format:"float32x2",words:2},{name:"kind",type:"u32",format:"uint32",words:1},{name:"seed",type:"u32",format:"uint32",words:1},{name:"flags",type:"u32",format:"uint32",words:1},{name:"walls",type:"u32",format:"uint32",words:1},{name:"around",type:"u32",format:"uint32",words:1},{name:"paint",type:"u32",format:"uint32",words:1},{name:"cell",type:"u32",format:"uint32",words:1}],p=m.reduce((e,{words:t})=>e+t,0),g=e=>m.slice(0,m.findIndex(t=>t.name===e)).reduce((e,{words:t})=>e+t,0),w={arrayStride:4*p,attributes:m.map(({name:e,format:t},a)=>({shaderLocation:a,offset:4*g(e),format:t}))},v=e=>m.map(({name:t,type:a},r)=>`  @location(${String(r)})${e&&"u32"===a?" @interpolate(flat)":""} ${t}: ${a},`).join("\n"),b=(0,n.K)("pages/cube/vertex",`
struct VertexIn {
${v(!1)}
};

struct Varying {
  @builtin(position) clip: vec4f,
${v(!0)}
};

@vertex
fn vertexMain(in: VertexIn) -> Varying {
  var out: Varying;
  out.clip = uniforms.viewProjection * vec4f(in.position, 1.0);
${m.map(({name:e})=>`  out.${e} = in.${e};`).join("\n")}
  return out;
}
`,u);e.s(["F",0,b,"c",0,w,"W",0,p,"r",0,g],978886);let x=[[0,1],[1,1],[1,0],[0,0]],y=[0,1,2,0,2,3],S={position:g("position"),normal:g("normal"),local:g("local"),tex:g("tex"),kind:g("kind"),seed:g("seed"),flags:g("flags"),walls:g("walls"),around:g("around"),paint:g("paint"),cell:g("cell")};e.s(["f",0,e=>[...new Set(e.flatMap(({ranges:e})=>e.map(({n:e})=>e)))],"Q",0,function(e,t){let a=e.map(e=>({quad:e,look:t(e.room)})).toSorted((e,t)=>e.quad.room.n-t.quad.room.n||e.look.dress-t.look.dress),r=new ArrayBuffer(a.length*y.length*p*4),n=new Float32Array(r),s=new Uint32Array(r),i=[],o=0;for(let{quad:e,look:t}of a){let{corners:a,normal:r,normals:l,printed:f,room:d,surface:h,paint:u}=e,{origin:m,roomSide:g,seed:w,flags:v,wallBits:b,slantBits:k,cell:E,dress:L}=t,_=c.f.indexOf(h),T=i.at(-1),{n:A}=d;if(T?.n===A&&T.dress===L)T.count+=y.length;else{let e=o/p;i.push({n:A,dress:L,firstVertex:e,count:y.length})}for(let e of y){let[t,i,d]=a[e],[h,c,y]=l?.[e]??r,[L,T]=f?.[e]??x[e];n[o+S.position]=t,n[o+S.position+1]=i,n[o+S.position+2]=d,n[o+S.normal]=h,n[o+S.normal+1]=c,n[o+S.normal+2]=y,n[o+S.local]=(t-m[0])/g,n[o+S.local+1]=(i-m[1])/g,n[o+S.local+2]=(d-m[2])/g,n[o+S.tex]=L,n[o+S.tex+1]=T,s[o+S.kind]=_,s[o+S.seed]=w,s[o+S.flags]=v,s[o+S.walls]=b,s[o+S.around]=k,s[o+S.paint]=u??0,s[o+S.cell]=E,o+=p}}return{data:r,ranges:i}}],79403);var k=e.i(68276);e.s(["c",0,e=>(function(e,t){let a=Math.floor(t),r=t-a,n=e(a);if(0===r)return n;let s=e(a+1);return[n[0]+(s[0]-n[0])*r,n[1]+(s[1]-n[1])*r,n[2]+(s[2]-n[2])*r]})(e=>(0,r.f)(e).air,e),"N",0,(e,t)=>({board:(0,k.E)((0,k.g)(e),.12,.95),ink:t?(0,k.E)(0,0,.42):(0,k.E)(355,.7,.42),price:(0,k.E)((0,k.g)(e),.6,.18)})],71759);var E=e.i(754682);let L="rgba8unorm";e.s(["f",0,function(e,t){let a=(0,E.m)(e,L),r=e.createSampler({magFilter:"linear",minFilter:"linear",mipmapFilter:"linear",maxAnisotropy:8});return()=>{let n=new Map;return{groupOf:s=>{let{id:i}=s,o=n.get(i);if(void 0!==o)return o.group;let l=(({image:t,drawnTo:r=0})=>{let n=t(0),{width:s,height:i}=n,o=e.createTexture({size:[s,i],format:L,mipLevelCount:(0,E.X)(s,i),usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),l=(t,a)=>{e.queue.copyExternalImageToTexture({source:t},{texture:o,mipLevel:a},[t.width,t.height])};l(n,0);let f=e.createCommandEncoder();a(o).fill(f),e.queue.submit([f.finish()]);for(let e=1;e<=r;e+=1)l(t(e),e);return o})(s),f=e.createBindGroup({layout:t,entries:[{binding:0,resource:l.createView()},{binding:1,resource:r}]});return n.set(i,{texture:l,group:f}),f},keepOnly:e=>{for(let[t,{texture:a}]of n)e.has(t)||(a.destroy(),n.delete(t))},dispose:()=>{for(let{texture:e}of n.values())e.destroy();n.clear()}}}}],548970),e.s([],731019);let _=(0,n.K)("cube/pages/cube/floor/lib/floor-lens",`
@fragment
fn lensFragment(@builtin(position) at: vec4f) -> @location(0) vec4f {
  let l = lensOf(at);
  return vec4f(vignetted(themeLens(l), l.uv), 1.0);
}
`,u);var T=e.i(444151),A=e.i(606631);let R=(0,n.K)("cube/pages/cube/floor/lib/floor-stage",`
@group(1) @binding(0) var board: texture_2d<f32>;
@group(1) @binding(1) var boardSampler: sampler;

/// How far short of its square's edge a slanted wall's face is taken for the
/// next square's, in metres.
const FACE_SHORT = 0.2;

/// The square of the floor \`at\` is in, metres in its room's frame: rooms east
/// and south of the room's own.
fn squareOf(s: Surf, at: vec2f) -> vec2i {
  let off = at - 0.5 * ROOM.xz;
  let inset = 0.5 * ROOM.x - max(abs(off.x), abs(off.y));
  if (s.around == 0u || inset > FACE_SHORT) {
    return vec2i(0);
  }
  for (var side = 0u; side < 4u; side++) {
    let way = wayOut(side);
    if (!isGiven(s, way) || givenThrough(s, way) != (side ^ 2u)) {
      continue;
    }
    let corner = cutCorner(s, way);
    let facing = wayToward(corner);
    let past = dot(off, vec2f(way)) - 0.5 * ROOM.x;
    if (isSlanted(s) && dot(s.normal.xz, vec2f(facing)) > 1.2) {
      // A slanted wall's face ends a little short of the square's edge or past
      // it, and still is where the most of the wall is; in line with one of the
      // room's own, the two part at that edge.
      let isInLine = isCutAt(s, vec2i(0), corner ^ 2u);
      if (past > select(-FACE_SHORT, 0.0, isInLine)) {
        return way;
      }
    } else if (past > 0.0 && dot(off, vec2f(facing + way)) > 0.0) {
      return way;
    }
  }
  return vec2i(0);
}

fn surfOf(in: Varying) -> Surf {
  var s: Surf;
  s.kind = in.kind;
  s.normal = normalize(in.normal);
  s.walls = in.walls;
  s.around = in.around;
  let at = in.local * ROOM.x;
  s.square = squareOf(s, at.xz);
  s.p = at - vec3f(f32(s.square.x), 0.0, f32(s.square.y)) * ROOM.x;
  s.cell = (vec2u(in.cell, in.cell >> 8u) + vec2u(s.square)) & vec2u(63u);
  let wide = vec2f(s.cell) * ROOM.xz + s.p.xz;
  if (abs(s.normal.y) > 0.5) {
    s.uv = wide;
  } else if (isSlanted(s)) {
    s.uv = vec2f(alongSlant(wide, wallOf(s)) - 0.5 * SLANT_LONG, s.p.y);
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
  s.haunted = all(vec2f(s.cell) == uniforms.lamps.xy);
  s.power = select(1.0, uniforms.lamps.z, s.haunted);
  return s;
}

fn materialOf(s: Surf) -> Material {
  if (inRestroom(s)) {
    return restroomMaterial(s);
  }
  return themeMaterial(s);
}

fn lightOf(s: Surf, m: Material) -> vec3f {
  if (inRestroom(s)) {
    return restroomLight(s, m);
  }
  return themeLight(s, m);
}

/// What a burning body's fire adds to a point of \`albedo\`. Nothing shades it,
/// so past a wall it still reaches what faces it, and it dies out a little
/// over a room away.
fn firelight(in: Varying, normal: vec3f, albedo: vec3f) -> vec3f {
  let to = (uniforms.fire.xyz - in.position) * ROOM.x;
  let d2 = dot(to, to);
  let span = max(1.0 - d2 / (1.7 * ROOM.x * ROOM.x), 0.0);
  let facing = max(dot(normal, to) / sqrt(d2 + 1e-6), 0.0);
  return
    albedo
      * vec3f(2.6, 1.02, 0.2)
      * (uniforms.fire.w * facing * span * span / (0.6 + 0.35 * d2));
}

/// A match's light on something white a metre off, facing it.
const MATCHLIGHT = vec3f(1.0, 0.5, 0.18);

/// What \`m\` gives back at \`s\` of the light of the flame in the viewer's hand:
/// next to the eye, so whatever the eye sees it lights, with no shadow to be
/// seen.
fn matchlit(s: Surf, m: Material) -> vec3f {
  if (uniforms.glow.w <= 0.0) {
    return vec3f(0.0);
  }
  let to = uniforms.glow.xyz * ROOM.x - s.view * s.far;
  let d2 = dot(to, to);
  let facing = max(dot(normalize(s.normal + m.relief), to / sqrt(d2)), 0.0);
  // The hands that hold it are too close for the law that lights a room.
  return m.albedo * MATCHLIGHT * (uniforms.glow.w * facing / (0.35 + d2));
}

/// How strong a tunnel's bulb is that gives its full light, and a station's
/// lamps at the mouth of it.
const BULB_LIGHT = 16.0;
const MOUTH_LIGHT = 14.0;

/// How far the glass of a bulb reaches from its middle, in metres, with some
/// to spare.
const BULB_REACH = 0.3;

/// \`m\` as it is at \`s\`: the glass of a bulb in a tunnel shines as the bulb
/// lights what is about it, and one that gives no light is dark.
fn bulbGlass(in: Varying, s: Surf, m: Material) -> Material {
  if (s.kind != GLASS || !isByTrack(s) || all(m.emission == vec3f(0.0))) {
    return m;
  }
  var share = 0.0;
  for (var nth = 0; nth < BULBS; nth++) {
    let bulb = uniforms.bulbs[nth];
    if (bulb.w == 0.0) {
      break;
    }
    if (distance(bulb.xyz, in.position) * ROOM.x < BULB_REACH) {
      share = max(bulb.w, 0.0);
    }
  }
  var glass = m;
  glass.emission *= share;
  return glass;
}

/// What the bulbs along a tunnel and the lamps at its mouths add to \`m\` at \`s\`,
/// down by the track alone. Nothing shades them either.
fn bulblit(in: Varying, s: Surf, m: Material) -> vec3f {
  if (!isByTrack(s)) {
    return vec3f(0.0);
  }
  let normal = normalize(s.normal + m.relief);
  var sum = vec3f(0.0);
  for (var nth = 0; nth < BULBS; nth++) {
    let bulb = uniforms.bulbs[nth];
    if (bulb.w == 0.0) {
      break;
    }
    let to = (bulb.xyz - in.position) * ROOM.x;
    let d2 = dot(to, to);
    let facing = max(dot(normal, to) / sqrt(d2 + 1e-6), 0.0);
    let falls = facing / (0.5 + d2);
    let light =
      select(
        MOUTH_LIGHT * vec3f(0.88, 1.0, 0.81),
        BULB_LIGHT * vec3f(1.0, 0.56, 0.22),
        bulb.w > 0.0,
      );
    sum += light * (abs(bulb.w) * falls);
  }
  return m.albedo * sum;
}

/// What the flames and the bulbs near by and the match in hand add to \`m\` at \`s\`.
fn flamelit(in: Varying, s: Surf, m: Material) -> vec3f {
  return firelight(in, s.normal, m.albedo) + matchlit(s, m) + bulblit(in, s, m);
}

/// A point as the scene pass writes it: its light and how far off it is,
/// and its mirror, the share it shows and what the lamps would put there,
/// then the plane it reflects off and how fast the reflection blurs.
struct Scene {
  @location(0) light: vec4f,
  @location(1) mirror: vec4f,
  @location(2) plane: vec4f,
}

/// \`light\`, \`lightOf\`'s for \`s\`, with the mirror it left.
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
  var m = materialOf(s);
  if (s.kind == OWNED) {
    m = ownedMark(s, in.cell >> 16u, m);
  }
  m = bulbGlass(in, s, m);
  return sceneOf(s, lightOf(s, m) + flamelit(in, s, m));
}

/// A walker, somebody's body or a creature's, leaves the room's light and
/// distance intact behind it. The mirror target holds the walker instead,
/// tagged by a negative distance.
@fragment
fn walkerFragment(in: Varying) -> @location(1) vec4f {
  let s = surfOf(in);
  return walkerOf(in, s, materialOf(s));
}

/// What a walker made of \`m\` leaves at \`s\`.
fn walkerOf(in: Varying, s: Surf, m: Material) -> vec4f {
  return vec4f(lightOf(s, m) + flamelit(in, s, m), -s.far);
}

/// What is drawn on a board, as the paper it is drawn on.
fn drawnOn(in: Varying) -> Material {
  let drawn = textureSample(board, boardSampler, in.tex).rgb;
  return matte(pow(drawn, vec3f(2.2)));
}

/// The lettered face of a badge, on the walker who wears it.
@fragment
fn badgeFragment(in: Varying) -> @location(1) vec4f {
  let m = drawnOn(in);
  return walkerOf(in, surfOf(in), m);
}

@fragment
fn boardFragment(in: Varying) -> Scene {
  let m = drawnOn(in);
  let s = surfOf(in);
  var light = lightOf(s, m) + flamelit(in, s, m);
  if (s.kind == HELD) {
    light = max(light, 0.3 * m.albedo);
  }
  return sceneOf(s, light);
}
`,u,b,h.f,T.f,A.f);e.s(["a",0,e=>(0,a.f)((0,r.f)(1),R,e,t.f),"n",0,function(e,n=e){let{air:s}=(0,r.f)(n);return(0,a.f)({...(0,r.f)(e),air:s},R,_,t.f)}],84678),e.s([],27736)},763003,687445,689749,536177,204795,521906,916926,894301,111158,e=>{"use strict";e.i(99354);var t=e.i(303018),a=e.i(521714),r=e.i(990606);e.i(186104);var n=e.i(134414),s=e.i(142939);e.i(444310),e.i(462901),e.i(27736);var i=e.i(84678);e.i(530434);var o=e.i(555249);e.i(897960);var l=e.i(855267);e.i(731019);var f=e.i(464013);let d=(0,o.K)("cube/pages/cube/lens/lib/daylight-lens",`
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
`,f.f,l.f),h={exposure:.3,eyelids:1};e.s(["z",0,h,"b",0,()=>(0,i.a)(d)],687445),e.s(["N",0,function(e,i,o){let l=(0,n.f)(i)?0:1!==i.n?1:1-Math.min(1,function(e){let n=0,i=0;for(let o=0;o<17;o+=1)for(let l=0;l<13;l+=1){let f=.85*(2*o/16-1),d=.6*(2*l/12-1),h=.5**((f*f+d*d)/.09);i+=h,function(e,n,i){let[o,l,f]=(0,a.V)((0,s.X)({yaw:e.yaw+n,elevation:e.elevation+i}));if(o<=0)return!1;let[d,h,u]=(0,a.u)([e.u,e.eyeAbove,e.v]),c=(1-d)/o,m=(u+c*f)*r.G,p=(h+c*l)*r.G;return m>t.w.from&&m<t.w.to&&p>0&&p<t.w.height}(e,f,d)&&(n+=h)}return n/i}(i)/.07);return l+(e-l)*Math.exp(-o/(l<e?.5:6))},"d",0,(e,{exposure:t,eyelids:a}=h)=>({exposure:t,eyelids:a,indoors:e})],689749);var u=e.i(10012),c=e.i(5264),m=e.i(714286),p=e.i(175273),g=e.i(760864);e.i(937379);var w=e.i(426491);let v=e=>({...e,u:.5,v:.5,yaw:0,elevation:0,scale:1,eyeAbove:0}),b=v({n:1,x:0n,y:0n});e.s(["A",0,b,"L",0,e=>e.eyeAbove<(0,p.A)(w.$,e)?(0,m.o)(e):e,"T",0,v,"e",0,function(e,t){if(e.n===t.n){let a=BigInt(s.y),r=e=>e<=a&&e>=-a;return r(t.x-e.x)&&r(t.y-e.y)}let[a,r]=e.n<t.n?[e,t]:[t,e];return r.n-a.n==1&&(0,g.h)((0,g.m)(r))===(0,g.h)(a)}],536177);let x=[0,0,0,0];e.s(["f",0,function(e,t){let a=x,r=0;for(let{hangs:n,shines:s,room:i}of t){let{origin:t,roomSide:o}=(0,m.N)(e,i),l=t[0]+n[0]*o,f=t[1]+n[1]*o,d=t[2]+n[2]*o,h=s/(.1+Math.hypot(l-.5,f,d-.5)**2);h>r&&(r=h,a=[l,f,d,s*o])}return a}],204795);var y=e.i(68276),S=e.i(624056);e.s(["f",0,function(e,t){if(null===t)return null;let{setting:a,waterline:r,dye:n}=t,{origin:s,roomSide:i}=(0,m.N)(e,a.room),o=S.O.reduce((e,t)=>e+(a.cuts[t]?2**t:0),0);return{northWest:s,floorSide:i,dyeLight:(0,y.s)((0,y.L)(n)),waterline:r,cuts:o}}],521906),e.s(["f",0,({exposure:e,lids:t})=>({exposure:h.exposure*e,eyelids:t})],916926);let k=(1n<<6n)-1n,E=({x:e,y:t})=>[Number(e&k),Number(t&k)];e.s(["F",0,function(e){let[t,a]=E(e);return t|a<<8},"f",0,E],894301);e.s(["F",0,function(e,t){let a=e.createBuffer({size:432,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),r=e.createBindGroup({layout:t,entries:[{binding:0,resource:{buffer:a}}]});return{buffer:a,group:r}},"a",0,function({viewProjection:e,eye:t,seconds:a,hour:r,width:n,height:s,outside:i,vignette:o,absorbed:l,fire:f,handLight:d,lamps:h,bulbs:m}){let p=new Float32Array(108);for(let[g,w]of(p.set(e,0),p.set([...t,1],16),p.set([a,r,n,s],20),null!==i&&p.set([i.exposure,i.eyelids,i.indoors??0],24),p.set([o,l],28),p.set(f,32),null!==d&&p.set([...d.off,d.bright],36),p.set(null===h?[-1,-1,1]:[...E(h.room),h.left],40),(function(e,t){let{viewProjection:a,eye:r}=t,n=e.map(({light:e,word:t})=>{let[n,s,i]=e,o=Math.hypot(n-r[0],s-r[1],i-r[2]),l=(a[3]??0)*n+(a[7]??0)*s+(a[11]??0)*i+(a[15]??0),f=(0,u.j)(.2,-.3,l/Math.max(o,1e-6));return{light:e,word:t,distance:o*(1+f)}}).toSorted((e,t)=>e.distance-t.distance),s=Math.min(17,n[16]?.distance??1/0),i=9/17*s;return n.slice(0,16).flatMap(({light:e,word:a,distance:r})=>{let[n,o,l,f]=e,d=1-(0,u.C)(r,i,s),h=f<0?-d:function(e,{seconds:t,hour:a},r){let n=(0,c.f)(t,a,r,1-Math.abs(2*e-1));return e>=.5?n?.15:1:.6*!!n}(d,t,a);return 0===h?[]:[[n,o,l,h]]})})(m,{viewProjection:e,eye:t,seconds:a,hour:r}).entries()))p.set(w,44+4*g);return p}],111158),e.s([],763003)},840862,70609,e=>{"use strict";e.i(897960);var t=e.i(440412);e.i(186104);var a=e.i(250440),r=e.i(760864);e.i(845384);var n=e.i(301991),s=e.i(168850),i=e.i(585228),o=e.i(400561);e.i(937379);var l=e.i(426491);function f(e){let t=new Map,a=(a,r)=>{t.delete(a);let[n]=t.keys();void 0!==n&&t.size>=e&&t.delete(n),t.set(a,r)};return{tell:a,get:(e,r)=>{let n=t.get(e)??r();return a(e,n),n},has:e=>t.has(e),keys:()=>[...t.keys()]}}function d(e,a){let r=(0,l.x)(e,a(e));return{setting:r,stood:(0,n.f)(r,(0,t.f)(r.dress))}}e.s(["f",0,f],70609);let h=f(512);e.s(["u",0,d,"G",0,(e,t,n)=>h.get((0,r.h)(e),()=>{let{setting:r,stood:l}=d(e,t),f=(0,s.u)(r,n);return{name:(0,a.f)(e),setting:r,stood:l,find:f,pen:(0,s.G)(r,f,n),pin:(0,i.a)(r),clock:(0,o.W)(r)}}),"Z",0,()=>h.keys(),"D",0,e=>{h.tell((0,r.h)(e.setting.room),e)}],840862)},101057,10655,260525,e=>{"use strict";e.i(186104);var t=e.i(760864),a=e.i(772203);e.i(937379);var r=e.i(426491);e.i(763003);var n=e.i(142939),s=e.i(536177);let i=(0,e.i(70609).f)(32);e.s(["y",0,e=>i.has((0,t.h)(e)),"Z",0,(e,a)=>{i.tell((0,t.h)(e),a)},"Y",0,e=>i.get((0,t.h)(e),()=>(0,a.j)((0,s.T)(e),n.y,r.$))],101057);var o=e.i(990606),l=e.i(901718),f=e.i(445878),d=e.i(854195),h=e.i(446881),u=e.i(602378),c=e.i(98792);let m=[-1n,0n,1n];function p({n:e,at:{x:t,y:a}}){let r=((0,o.X)(e)-1n)/BigInt(l.M),n=e=>e>=0n&&e<=r;return m.flatMap(e=>m.map(r=>({x:t+r,y:a+e}))).filter(e=>n(e.x)&&n(e.y)).map(t=>({n:e,at:t}))}async function g(e,t){let r=await (0,d.T)(u.H,(0,a.G)(e)),n=(0,a.V)(e,r),s=await (0,d.T)(u.H,n.below);return{view:n,holeOf:e=>e.n>t?s(e):r(e)}}let w=[-2n,2n].flatMap(e=>[-2n,2n].map(t=>({east:e,south:t})));e.s(["Q",0,function(e,a,r){return[...t.A.filter(t=>(0,h.U)(e,a,t)||e.isDoor((0,c.t)(a,t))).map(e=>(0,t.n)(a,e)),...null===r?[]:[(0,d.i)(a,r)]]},"n",0,function(e,t){let a=(0,f.d)(Array.from(e,f.l)),r=(0,f.d)(a.flatMap(e=>t(e)));return(0,f.d)([...a,...a.flatMap(e=>p(e)),...r,...r.flatMap(e=>p(e))])},"D",0,e=>(0,f.d)([...(0,a.G)(e),...e.below].flatMap(({n:e,x:t,y:a})=>w.map(({east:r,south:n})=>({n:e,x:t+r,y:a+n}))).filter(({n:e,x:a,y:r})=>(0,t.C)(e,a,r)).map(e=>(0,f.l)(e))),"o",0,g],10655),e.i(845384);var v=e.i(168850),b=e.i(260896);async function x(){let e=await (0,v.e)(u.H);return(0,b.B)((0,t.h)(e.box.room)),e}let y=null,S=async()=>y??=x();e.s(["f",0,S],260525)}]);