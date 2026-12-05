// Pizarra explicativa (estilo 1 «explicativo» de estilos-reels-dma / reel-animacion-explicativa), con las letras del perfil.
// Gabriel habla; arriba baja una pizarra de papel (1080×960) y se dibuja lo que va nombrando, anclado a la palabra exacta.
// La pantalla se divide (cara en y≈1340), subtítulo de una palabra en la costura, frase de impacto a pantalla completa.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { BEBAS, MONT, CU, NAVY, RED, FPS, clamp } from "./brand";

export type Pt = [number, number];
export type El =
  | { k: "txt"; x: number; y: number; t: string; size?: number; color?: string; font?: "b" | "m"; at?: string; nth?: number; dl?: number; w?: number; align?: "left" | "center" }
  | { k: "path"; pts: Pt[]; color?: string; w?: number; at?: string; nth?: number; dl?: number; dash?: boolean; seed?: number; d?: number; fill?: string }
  | { k: "arrow"; a: Pt; b: Pt; color?: string; w?: number; at?: string; nth?: number; dl?: number }
  | { k: "rect"; x: number; y: number; w: number; h: number; color?: string; fill?: string; at?: string; nth?: number; dl?: number; seed?: number }
  | { k: "loop"; cx: number; cy: number; rx: number; ry: number; at?: string; nth?: number; dl?: number }
  | { k: "check"; x: number; y: number; t: string; ok: boolean; at?: string; nth?: number; dl?: number; size?: number }
  | { k: "img"; src: string; x: number; y: number; w: number; h: number; at?: string; nth?: number; dl?: number; rot?: number; label?: string }
  | { k: "bar"; x: number; y: number; w: number; h: number; val: number; max: number; lim: number; at?: string; nth?: number; dl?: number };
export type Lamina = { desde: string; nth?: number; titulo: string; els: El[] } | { desde: string; nth?: number; impacto: string; dur?: number };

const PAPER = "#F4F1E6", GRID = "#CFCAB8", TINTA = "#1B1B1B";
const rnd = (s: number) => { const x = Math.sin(s * 9301 + 49297) * 233280; return x - Math.floor(x); };
const hand = (pts: Pt[], seed = 1, j = 3) => { let d = `M${pts[0][0]},${pts[0][1]}`; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; d += ` Q${(x0 + x1) / 2 + (rnd(seed + i) - 0.5) * j * 2},${(y0 + y1) / 2 + (rnd(seed + i * 7) - 0.5) * j * 2} ${x1},${y1}`; } return d; };
const rectPts = (x: number, y: number, w: number, h: number): Pt[] => [[x, y], [x + w, y + 2], [x + w - 2, y + h], [x + 2, y + h - 1], [x, y - 4]];
const loopPts = (cx: number, cy: number, rx: number, ry: number, seed: number): Pt[] => { const p: Pt[] = []; for (let i = 0; i <= 26; i++) { const a = -0.5 + (i / 24) * Math.PI * 2, k = 1 + (rnd(seed + i) - 0.5) * 0.06 + i * 0.004; p.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]); } return p; };
const p01 = (t: number, t0: number, d = 0.35) => interpolate(t, [t0, t0 + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });

type W = { w: string; s: number; e: number };
const keyOf = (w: string) => w.replace(/^[¿¡"(«]+|[?!.,;:…")»]+$/g, "").toUpperCase();
export const atW = (ws: W[], re: string, nth = 1, desde = -1) => { const r = new RegExp(re, "i"); let c = 0; for (const x of ws) if (x.s >= desde && r.test(keyOf(x.w)) && ++c === nth) return x.s; return -1; };

export type Plan = { t0: number; t1: number; l: Lamina }[];
export const planificar = (ws: W[], lams: Lamina[], fin: number, desde = 0): Plan => {
  const st = lams.map((l) => ({ l, t0: atW(ws, l.desde, l.nth ?? 1, desde) - 0.08 })).filter((x) => x.t0 > 0).sort((a, b) => a.t0 - b.t0);
  return st.map((x, i) => ({ ...x, t1: "impacto" in x.l ? Math.min(x.t0 + (x.l.dur ?? 1.4), st[i + 1]?.t0 ?? fin) : (st[i + 1]?.t0 ?? fin) - 0.02 }));
};

const ElView: React.FC<{ e: El; t: number; t0: number; ws: W[]; i: number }> = ({ e, t, t0, ws, i }) => {
  const a = e.at ? atW(ws, e.at, e.nth ?? 1, t0 - 0.2) : -1;
  const s = (a > 0 ? a - 0.06 : t0 + 0.25) + (e.dl ?? 0);
  if (t < s) return null;
  const seed = ("seed" in e && e.seed) || i * 13 + 5;
  if (e.k === "txt") {
    const n = e.t.length; const d = Math.min(0.55, 0.06 + 0.03 * n); const k = p01(t, s, d);
    return <div style={{ position: "absolute", left: e.align === "center" ? e.x - (e.w ?? 900) / 2 : e.x, top: e.y, width: e.w ?? 900, textAlign: e.align ?? "left", fontFamily: e.font === "m" ? MONT : BEBAS, fontWeight: e.font === "m" ? 800 : 400, fontSize: e.size ?? 64, lineHeight: 1, color: e.color ?? TINTA, clipPath: `inset(-20% ${(1 - k) * 100}% -20% -2%)`, whiteSpace: "pre-line" }}>{e.t}</div>;
  }
  if (e.k === "img") {
    const k = p01(t, s, 0.3);
    return <div style={{ position: "absolute", left: e.x, top: e.y, width: e.w, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: k, transform: `scale(${0.7 + 0.3 * k}) rotate(${e.rot ?? 0}deg)` }}>
      <div style={{ width: e.w, height: e.h, borderRadius: 26, background: "#fff", border: `4px solid ${CU}`, boxShadow: "0 10px 24px rgba(0,0,0,.18)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}><Img src={staticFile(e.src)} style={{ width: "80%", height: "80%", objectFit: "contain" }} /></div>
      {e.label && <div style={{ fontFamily: MONT, fontWeight: 800, fontSize: 26, color: TINTA }}>{e.label}</div>}
    </div>;
  }
  if (e.k === "check") {
    const k = p01(t, s, 0.3); const sz = e.size ?? 58;
    return <div style={{ position: "absolute", left: e.x, top: e.y, display: "flex", alignItems: "center", gap: 18, opacity: Math.min(1, k * 2) }}>
      <svg width={sz} height={sz} viewBox="0 0 60 60" style={{ overflow: "visible" }}>
        <path d={hand(rectPts(4, 4, 52, 52), seed, 2)} fill="none" stroke={TINTA} strokeWidth={4} />
        <path d={e.ok ? hand([[12, 32], [26, 46], [54, 8]], seed + 3, 1.5) : hand([[10, 10], [50, 50]], seed + 3, 1.5) + " " + hand([[50, 10], [10, 50]], seed + 9, 1.5).replace("M", "M")} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} fill="none" stroke={e.ok ? CU : RED} strokeWidth={8} strokeLinecap="round" />
      </svg>
      <div style={{ fontFamily: BEBAS, fontSize: sz * 1.05, color: TINTA, clipPath: `inset(-20% ${(1 - k) * 100}% -20% -2%)` }}>{e.t}</div>
    </div>;
  }
  if (e.k === "bar") {
    const k = p01(t, s, 0.9); const fx = (v: number) => e.x + (v / e.max) * e.w; const v = e.val * k;
    const over = v > e.lim;
    return <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1080} height={960}>
      <path d={hand(rectPts(e.x, e.y, e.w, e.h), seed, 3)} fill="none" stroke={TINTA} strokeWidth={4} />
      <rect x={e.x + 4} y={e.y + 6} width={Math.max(0, fx(v) - e.x - 8)} height={e.h - 12} fill={over ? RED : CU} opacity={0.85} />
      <path d={hand([[fx(e.lim), e.y - 26], [fx(e.lim), e.y + e.h + 26]], seed + 2, 2)} stroke={NAVY} strokeWidth={5} strokeDasharray="12 8" fill="none" />
    </svg>;
  }
  // trazos: path, arrow, rect, loop
  let pts: Pt[] = []; let color = TINTA, w = 6, dash = false, fill: string | undefined, dur = 0.45, j = 3;
  if (e.k === "path") { pts = e.pts; color = e.color ?? TINTA; w = e.w ?? 6; dash = !!e.dash; fill = e.fill; dur = e.d ?? 0.45; }
  if (e.k === "rect") { pts = rectPts(e.x, e.y, e.w, e.h); color = e.color ?? TINTA; fill = e.fill; dur = 0.4; j = 4; }
  if (e.k === "loop") { pts = loopPts(e.cx, e.cy, e.rx, e.ry, seed); color = RED; w = 6; dur = 0.4; j = 2; }
  if (e.k === "arrow") { pts = [e.a, e.b]; color = e.color ?? TINTA; w = e.w ?? 6; dur = 0.3; j = 1.5; }
  const k = p01(t, s, dur);
  let head: React.ReactNode = null;
  if (e.k === "arrow") {
    const [x0, y0] = e.a, [x1, y1] = e.b; const an = Math.atan2(y1 - y0, x1 - x0), L = 26;
    const hp = [[x1 - L * Math.cos(an - 0.45), y1 - L * Math.sin(an - 0.45)], [x1, y1], [x1 - L * Math.cos(an + 0.45), y1 - L * Math.sin(an + 0.45)]];
    head = <path d={`M${hp[0][0]},${hp[0][1]} L${hp[1][0]},${hp[1][1]} L${hp[2][0]},${hp[2][1]}`} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={k > 0.95 ? 1 : 0} />;
  }
  return <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1080} height={960}>
    {fill && <path d={hand(pts, seed, j)} fill={fill} opacity={0.9 * k} stroke="none" />}
    <path d={hand(pts, seed, j)} pathLength={1} strokeDasharray={dash ? undefined : 1} strokeDashoffset={dash ? undefined : 1 - k} style={dash ? { strokeDasharray: "14 10", opacity: k } : undefined} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    {head}
  </svg>;
};

export const Pizarra: React.FC<{ plan: Plan; ws: W[] }> = ({ plan, ws }) => {
  const f = useCurrentFrame(); const t = f / FPS;
  const cur = plan.find((x) => t >= x.t0 && t < x.t1);
  if (!cur || "impacto" in cur.l) return null;
  const L = cur.l;
  const kIn = p01(t, cur.t0, 0.3), kOut = interpolate(t, [cur.t1 - 0.2, cur.t1], [0, 1], clamp);
  const prev = plan[plan.indexOf(cur) - 1];
  const contiguo = prev && !("impacto" in prev.l) && Math.abs(prev.t1 - cur.t0) < 0.15;
  const next = plan[plan.indexOf(cur) + 1];
  const sigue = next && !("impacto" in next.l) && Math.abs(next.t0 - cur.t1) < 0.15;
  const dropY = contiguo ? 0 : (1 - kIn) * -960;
  const liftY = sigue ? 0 : kOut * -960;
  const fade = sigue ? 1 - kOut : 1; const enter = contiguo ? kIn : 1;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 960, transform: `translateY(${dropY + liftY}px)`, background: PAPER, overflow: "hidden", boxShadow: "0 12px 40px rgba(0,0,0,.45)" }}>
      <AbsoluteFill style={{ backgroundImage: `linear-gradient(${GRID} 1px, transparent 1px), linear-gradient(90deg, ${GRID} 1px, transparent 1px)`, backgroundSize: "48px 48px", opacity: 0.55 }} />
      <AbsoluteFill style={{ boxShadow: "inset 0 0 120px rgba(90,85,75,.25)" }} />
      <div style={{ position: "absolute", inset: 0, opacity: fade * enter, transform: `translateY(${(1 - enter) * 30 - (sigue ? kOut * 40 : 0)}px)` }}>
        <div style={{ position: "absolute", left: 60, right: 60, top: 70, textAlign: "center", fontFamily: BEBAS, fontSize: 92, color: NAVY, lineHeight: 1, clipPath: `inset(-20% ${(1 - p01(t, cur.t0, 0.45)) * 100}% -20% -2%)` }}>{L.titulo}</div>
        <svg style={{ position: "absolute", left: 0, top: 0 }} width={1080} height={960}><path d={hand([[300, 180], [780, 184]], 77, 2)} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p01(t, cur.t0 + 0.3, 0.35)} stroke={CU} strokeWidth={8} fill="none" strokeLinecap="round" /></svg>
        {L.els.map((e, i) => <ElView key={i} e={e} t={t} t0={cur.t0} ws={ws} i={i} />)}
        <div style={{ position: "absolute", right: 34, bottom: 22, fontFamily: MONT, fontWeight: 800, fontSize: 22, letterSpacing: ".08em", color: "#8A8371" }}>DESIGN MODELING DG</div>
      </div>
    </div>
  );
};

// cuánto está dividida la pantalla (0 = Gabriel completo, 1 = pizarra arriba)
export const splitAmt = (plan: Plan, t: number) => {
  let m = 0;
  for (const x of plan) {
    if ("impacto" in x.l) continue;
    const nIn = interpolate(t, [x.t0, x.t0 + 0.32], [0, 1], clamp), nOut = interpolate(t, [x.t1 - 0.25, x.t1], [1, 0], clamp);
    const next = plan[plan.indexOf(x) + 1]; const sigue = next && !("impacto" in next.l) && Math.abs(next.t0 - x.t1) < 0.15;
    if (t >= x.t0 && t < x.t1) m = Math.max(m, Math.min(nIn, sigue ? 1 : nOut));
    const prev = plan[plan.indexOf(x) - 1]; const contiguo = prev && !("impacto" in prev.l) && Math.abs(prev.t1 - x.t0) < 0.15;
    if (contiguo && t >= x.t0 && t < x.t1) m = Math.max(m, sigue ? 1 : nOut);
  }
  return m;
};

// subtítulo de una palabra en la costura (las de ≤2 letras se juntan con la siguiente, salvo «NO»)
export const Costura: React.FC<{ ws: W[]; m: number }> = ({ ws, m }) => {
  const f = useCurrentFrame(); const t = f / FPS;
  if (m < 0.97) return null;
  const toks: { w: string; s: number; e: number }[] = [];
  for (let i = 0; i < ws.length; i++) {
    const k = keyOf(ws[i].w);
    if (k.length <= 2 && k !== "NO" && ws[i + 1] && ws[i + 1].s - ws[i].e < 0.3) { toks.push({ w: k + " " + keyOf(ws[i + 1].w), s: ws[i].s, e: ws[i + 1].e }); i++; }
    else toks.push({ w: k, s: ws[i].s, e: ws[i].e });
  }
  const c = toks.find((x, i) => t >= x.s - 0.03 && t < (toks[i + 1]?.s ?? x.e + 0.3));
  if (!c) return null;
  const k = p01(t, c.s - 0.03, 0.12);
  return <div style={{ position: "absolute", left: 0, right: 0, top: 960 - 52, display: "flex", justifyContent: "center" }}>
    <div style={{ minWidth: 560, height: 104, padding: "0 36px", background: CU, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 24px rgba(0,0,0,.35)", transform: `scale(${0.92 + 0.08 * k})` }}>
      <span style={{ fontFamily: BEBAS, fontSize: 86, color: "#fff", WebkitTextStroke: `3px ${NAVY}`, paintOrder: "stroke", letterSpacing: ".02em" }}>{c.w}</span>
    </div>
  </div>;
};

// frase de impacto a pantalla completa
export const Impacto: React.FC<{ plan: Plan }> = ({ plan }) => {
  const f = useCurrentFrame(); const t = f / FPS;
  const cur = plan.find((x) => "impacto" in x.l && t >= x.t0 && t < x.t1);
  if (!cur || !("impacto" in cur.l)) return null;
  const k = p01(t, cur.t0, 0.25); const o = interpolate(t, [cur.t1 - 0.15, cur.t1], [1, 0], clamp);
  return <div style={{ position: "absolute", left: 40, right: 40, top: 1180, textAlign: "center", opacity: o }}>
    <div style={{ fontFamily: BEBAS, fontSize: 170, lineHeight: 0.92, color: "#E8A04A", WebkitTextStroke: `5px ${NAVY}`, paintOrder: "stroke", transform: `scale(${1.35 - 0.35 * k})`, filter: `blur(${(1 - k) * 10}px)`, whiteSpace: "pre-line", textShadow: "0 10px 30px rgba(0,0,0,.5)" }}>{cur.l.impacto}</div>
  </div>;
};
