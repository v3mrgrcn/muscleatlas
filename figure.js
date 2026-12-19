// Egzersiz mini animasyonları: iki poz arasında gidip gelen çubuk figür (SVG).
const L = { T: 42, N: 13, UA: 21, FA: 19, TH: 26, SH: 25, FT: 10 };
const R = Math.PI / 180;
const dir = a => [Math.cos(a * R), Math.sin(a * R)];
const add = (p, v, k = 1) => [p[0] + v[0] * k, p[1] + v[1] * k];

function ik(P, Q, a, b, s) {
  const dx = Q[0] - P[0], dy = Q[1] - P[1];
  let d = Math.hypot(dx, dy);
  d = Math.min(Math.max(d, Math.abs(a - b) + 0.01), a + b - 0.01);
  const base = Math.atan2(dy, dx) / R;
  const c = Math.min(1, Math.max(-1, (a * a + d * d - b * b) / (2 * a * d)));
  const J = add(P, dir(base + s * Math.acos(c) / R), a);
  const E = add(J, dir(Math.atan2(Q[1] - J[1], Q[0] - J[0]) / R), b);
  return [J, E];
}

function lerpPose(A, B, u) {
  const o = {};
  for (const k in A) {
    const x = A[k], y = B[k];
    if (y === undefined || k === 'eb' || k === 'kb' || k === 'eb2' || k === 'kb2') o[k] = x;
    else if (Array.isArray(x)) o[k] = x.map((v, i) => v + (y[i] - v) * u);
    else o[k] = x + (y - x) * u;
  }
  return o;
}

function solve(p) {
  const hip = p.hip, t = p.t;
  const sh = add(hip, dir(t), L.T * (p.tl || 1));
  const head = add(sh, dir(t + (p.ho || 0)), L.N);
  const arm = (w, s) => { const [e, h] = ik(sh, w, L.UA, L.FA, s); return { e, h }; };
  const leg = (a, s, ft) => { const [k, an] = ik(hip, a, L.TH, L.SH, s); return { k, an, toe: add(an, dir(ft || 0), L.FT) }; };
  return {
    hip, sh, head,
    arm1: arm(p.w, p.eb ?? 1), arm2: arm(p.w2 || p.w, p.eb2 ?? p.eb ?? 1),
    leg1: leg(p.a, p.kb ?? -1, p.ft), leg2: leg(p.a2 || p.a, p.kb2 ?? p.kb ?? -1, p.ft2 ?? p.ft)
  };
}

const f = n => n.toFixed(1);
const line = (a, b, cls) => `<line class="${cls}" x1="${f(a[0])}" y1="${f(a[1])}" x2="${f(b[0])}" y2="${f(b[1])}"/>`;

function holdSvg(type, h) {
  if (type === 'db' || type === 'db1') return `<circle class="eq" cx="${f(h[0])}" cy="${f(h[1])}" r="${type === 'db1' ? 7 : 5.5}"/>`;
  if (type === 'kb') return `<path class="eqh" d="M${f(h[0] - 4)} ${f(h[1] + 6)} Q${f(h[0])} ${f(h[1] - 4)} ${f(h[0] + 4)} ${f(h[1] + 6)}"/><circle class="eq" cx="${f(h[0])}" cy="${f(h[1] + 11)}" r="7"/>`;
  if (type === 'kbc') return `<circle class="eq" cx="${f(h[0] + 2)}" cy="${f(h[1] + 4)}" r="7"/>`;
  return '';
}

export function frame(ex, u) {
  const p = lerpPose(ex.A, ex.B, u);
  const s = solve(p);
  const hl = new Set(ex.hl || []);
  const c = k => (hl.has(k) ? 'seg hl' : 'seg');
  const off = v => [v[0] + 4, v[1] - 2];
  let out = '';
  if (ex.g.includes('mat')) out += `<rect class="mat" x="18" y="151" width="164" height="4" rx="2"/>`;
  if (p.ball) out += `<circle class="ball" cx="${f(p.ball[0])}" cy="${f(p.ball[1])}" r="${f(p.ball[2])}"/>`;
  // uzak taraf (soluk)
  const far = (arm, leg) => {
    let g = '<g class="far">';
    g += line(off(s.hip), off(leg.k), c('th')) + line(off(leg.k), off(leg.an), c('sh')) + line(off(leg.an), off(leg.toe), 'seg');
    g += line(off(s.sh), off(arm.e), c('ua')) + line(off(arm.e), off(arm.h), c('fa'));
    return g + '</g>';
  };
  out += far(s.arm2, s.leg2);
  if (ex.band && p.band) {
    out += line(p.band, off(s.arm2.h), 'band') + line(p.band, s.arm1.h, 'band');
  }
  // gövde ve baş
  out += line(s.hip, s.sh, c('torso'));
  out += `<circle class="head" cx="${f(s.head[0])}" cy="${f(s.head[1])}" r="7.5"/>`;
  if (hl.has('hip')) out += `<circle class="hlj" cx="${f(s.hip[0])}" cy="${f(s.hip[1])}" r="6"/>`;
  // yakın taraf
  const L1 = s.leg1, A1 = s.arm1;
  out += line(s.hip, L1.k, c('th')) + line(L1.k, L1.an, c('sh')) + line(L1.an, L1.toe, 'seg');
  out += line(s.sh, A1.e, c('ua')) + line(A1.e, A1.h, c('fa'));
  if (ex.hold) out += holdSvg(ex.hold, off(s.arm2.h)) + holdSvg(ex.hold, A1.h);
  return out;
}

// 0..1 döngüsü: A'da bekle → B'ye git → B'de bekle → A'ya dön
export function phase(ms, period = 3200) {
  const x = (ms % period) / period;
  const e = v => 0.5 - 0.5 * Math.cos(Math.PI * v);
  if (x < 0.1) return 0;
  if (x < 0.45) return e((x - 0.1) / 0.35);
  if (x < 0.6) return 1;
  if (x < 0.95) return 1 - e((x - 0.6) / 0.35);
  return 0;
}
