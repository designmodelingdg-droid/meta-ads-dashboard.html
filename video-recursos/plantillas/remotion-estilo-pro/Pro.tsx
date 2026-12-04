// Estilo «Santiago» adaptado a DMA (pedido de Dayana, 4-dic-2026): look oscuro con viñeta y grano,
// texto cinético en el pecho (frase chica en serif cursiva + palabra clave GRANDE en Bebas naranja con brillo),
// tarjetas a pantalla completa, logos/nombres con brillo cuando los nombra, checklist que se llena con ✓,
// desenfoque rápido en cada corte y banda de oferta de vidrio. Usa los mismos datos de selfies.ts.
import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, continueRender, delayRender, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { BEBAS, MONT, OR, FPS, F, clamp, Logos } from "./brand";
import { SELFIES, SelfieData } from "./selfies";
import { PORTADA_FEED, PRO, ProFx } from "./pro-data";
import { END } from "./Selfie";
import { Pizarra, Costura, Impacto, planificar, splitAmt, atW } from "./Pizarra";
import { pizarraDe } from "./pizarras";

export const SERIF = "SerifLocal";
if (typeof document !== "undefined") {
  const h = delayRender("serif");
  const ff = new FontFace(SERIF, `url(${staticFile("fonts/PlayfairDisplay-500i-latin.woff2")})`, { weight: "500", style: "italic" });
  ff.load().then((x) => { (document.fonts as any).add(x); continueRender(h); }).catch(() => continueRender(h));
}

const NIGHT = "#071425";
const GLOW = `0 0 18px rgba(232,137,58,.75), 0 0 46px rgba(232,137,58,.45)`;
export const proDuration = (id: string) => Math.round((SELFIES[id].dur + (PRO[id]?.historia ? 0.4 : END)) * FPS);

type W = { w: string; s: number; e: number };
const keyOf = (w: string) => w.replace(/^[¿¡"(]+|[?!.,;:…")]+$/g, "").toUpperCase();
const at = (ws: W[], re: string, nth = 1) => { const r = new RegExp(re, "i"); let c = 0; for (const x of ws) if (r.test(keyOf(x.w)) && ++c === nth) return x.s; return -1; };

// corrige lo que Whisper entendió mal, solo para mostrar
const fixWords = (ws: W[], fix: Record<string, string>, merge: [string[], string][] = []) => {
  let out = ws.map((x) => {
    const k = x.w.replace(/[?!.,;:…]+$/, ""); const tail = x.w.slice(k.length);
    return fix[k] !== undefined ? { ...x, w: fix[k] + tail } : x;
  });
  for (const [seq, rep] of merge) {
    const r: W[] = [];
    for (let i = 0; i < out.length; i++) {
      const okSeq = seq.every((q, j) => out[i + j] && keyOf(out[i + j].w) === q.toUpperCase());
      if (okSeq) { const lastW = out[i + seq.length - 1]; const tail = lastW.w.match(/[?!.,;:…]+$/)?.[0] ?? ""; r.push({ w: rep + tail, s: out[i].s, e: lastW.e }); i += seq.length - 1; }
      else r.push(out[i]);
    }
    out = r;
  }
  return out;
};

// frases de hasta 5 palabras, cortadas en puntuación o pausa
const phrases = (ws: W[]) => {
  const out: W[][] = []; let cur: W[] = [];
  ws.forEach((x, i) => {
    cur.push(x);
    const nx = ws[i + 1];
    if (!nx || /[.,;:?!]$/.test(x.w) || cur.length >= 5 || nx.s - x.e > 0.35) { out.push(cur); cur = []; }
  });
  return out;
};

const Kinetic: React.FC<{ words: W[]; keys: RegExp; top: number; sq: boolean; from: number; mute: (t: number) => boolean }> = ({ words, keys, top, sq, from, mute }) => {
  const f = useCurrentFrame(); const t = f / FPS;
  if (t < from || mute(t)) return null;
  const ph = phrases(words).find((p, i, arr) => t >= p[0].s - 0.05 && t < (arr[i + 1]?.[0].s ?? p[p.length - 1].e + 0.6));
  if (!ph) return null;
  let ki = ph.findIndex((x) => keys.test(keyOf(x.w)) && keyOf(x.w).length > 1);
  if (ki < 0) { const L = ph.map((x) => keyOf(x.w).length); const m = Math.max(...L); ki = m >= 6 ? L.indexOf(m) : -1; }
  const key = ki >= 0 ? ph[ki] : null;
  const lead = ki >= 0 ? ph.slice(0, ki) : ph;
  const tailW = ki >= 0 ? ph.slice(ki + 1) : [];
  const kk = key ? spring({ frame: f - F(key.s), fps: FPS, config: { damping: 13, stiffness: 190 } }) : 0;
  const big0 = sq ? 100 : 158;
  const big = key ? Math.min(big0, (sq ? 900 : 980) / (keyOf(key.w).length * 0.46)) : big0;
  return (
    <div style={{ position: "absolute", left: 50, right: 50, top, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
      <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: sq ? 36 : 50, color: "rgba(255,255,255,.92)", lineHeight: 1.15, textShadow: "0 3px 14px rgba(0,0,0,.7)", minHeight: sq ? 40 : 58 }}>
        {lead.map((x, i) => <span key={i} style={{ opacity: interpolate(t, [x.s - 0.04, x.s + 0.08], [0, 1], clamp) }}>{x.w.replace(/[.,;:]$/, "")} </span>)}
      </div>
      {key && t >= key.s - 0.02 && (
        <div style={{ fontFamily: BEBAS, fontSize: big, lineHeight: 0.95, color: OR, textShadow: `${GLOW}, 0 6px 24px rgba(0,0,0,.6)`, marginTop: 4,
          transform: `scale(${0.82 + 0.18 * kk})`, filter: `blur(${(1 - Math.min(1, kk)) * 8}px)`, opacity: Math.min(1, kk * 1.5), whiteSpace: "nowrap" }}>
          {keyOf(key.w)}
        </div>
      )}
      {tailW.length > 0 && (
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: sq ? 36 : 50, color: "rgba(255,255,255,.92)", lineHeight: 1.15, textShadow: "0 3px 14px rgba(0,0,0,.7)", marginTop: 6 }}>
          {tailW.map((x, i) => <span key={i} style={{ opacity: interpolate(t, [x.s - 0.04, x.s + 0.08], [0, 1], clamp) }}>{x.w.replace(/[.,;:]$/, "")} </span>)}
        </div>
      )}
    </div>
  );
};

const HookPro: React.FC<{ d: SelfieData; top: number; sq: boolean }> = ({ d, top, sq }) => {
  const f = useCurrentFrame(); const t = f / FPS; const out = d.hookHasta ?? 3;
  if (t > out + 0.25) return null;
  const a = spring({ frame: f - 14, fps: FPS, config: { damping: 16, stiffness: 160 } });
  const b = spring({ frame: f - 20, fps: FPS, config: { damping: 12, stiffness: 180 } });
  const o = interpolate(t, [out, out + 0.25], [1, 0], clamp);
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top, textAlign: "center", opacity: o }}>
      <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: sq ? 38 : 60, color: "#fff", opacity: a, transform: `translateY(${(1 - a) * 24}px)`, textShadow: "0 3px 16px rgba(0,0,0,.75)" }}>{d.hook[0].toLowerCase()}</div>
      <div style={{ fontFamily: BEBAS, fontSize: Math.min(sq ? 88 : 140, (sq ? 900 : 980) / (d.hook[1].length * 0.46)), lineHeight: 0.95, color: OR, textShadow: `${GLOW}, 0 6px 24px rgba(0,0,0,.6)`, transform: `scale(${0.85 + 0.15 * b})`, filter: `blur(${(1 - Math.min(1, b)) * 8}px)`, opacity: Math.min(1, b * 1.5) }}>{d.hook[1]}</div>
    </div>
  );
};

const Card: React.FC<{ fx: Extract<ProFx, { kind: "card" }>; s0: number; sq: boolean }> = ({ fx, s0, sq }) => {
  const f = useCurrentFrame(); const a = F(s0); const z = F(fx.dur);
  if (f < a || f > a + z) return null;
  const k = spring({ frame: f - a, fps: FPS, config: { damping: 14, stiffness: 170 } });
  const o = interpolate(f, [a, a + 4, a + z - 5, a + z], [0, 1, 1, 0], clamp);
  const cream = fx.tone === "cream";
  return (
    <AbsoluteFill style={{ background: cream ? "#F4EFE6" : `radial-gradient(ellipse at 50% 40%, #12305A 0%, ${NIGHT} 70%)`, opacity: o, alignItems: "center", justifyContent: "center", padding: 60 }}>
      {fx.small && <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: sq ? 46 : 58, color: cream ? "#33435C" : "#C9D4E5", marginBottom: 10, textAlign: "center" }}>{fx.small}</div>}
      <div style={{ fontFamily: BEBAS, fontSize: sq ? 190 : 230, lineHeight: 0.9, textAlign: "center", transform: `scale(${0.8 + 0.2 * k})`,
        color: cream ? "#0D1E3A" : "#fff", textShadow: cream ? "none" : "0 0 30px rgba(255,255,255,.25)" }}>
        {fx.big.split("|").map((l, i) => <div key={i} style={i === 1 || fx.big.indexOf("|") < 0 && fx.accent ? { color: OR, textShadow: cream ? "none" : GLOW } : undefined}>
          {cream && i === 1 ? <span style={{ background: OR, color: "#0D1E3A", padding: "0 18px" }}>{l}</span> : l}</div>)}
      </div>
    </AbsoluteFill>
  );
};

const GlowName: React.FC<{ fx: Extract<ProFx, { kind: "glow" }>; s0: number; top: number; sq: boolean }> = ({ fx, s0, top, sq }) => {
  const f = useCurrentFrame(); const a = F(s0); const z = F(fx.dur);
  if (f < a || f > a + z) return null;
  const k = spring({ frame: f - a, fps: FPS, config: { damping: 12, stiffness: 170 } });
  const o = interpolate(f, [a + z - 6, a + z], [1, 0], clamp);
  const side = fx.side === "left" ? { left: 40 } : { right: 40 };
  return (
    <div style={{ position: "absolute", top: top + (fx.dy ?? 0), ...side, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: o, transform: `scale(${0.6 + 0.4 * k}) rotate(${(1 - k) * -8}deg)` }}>
      {fx.img && <div style={{ width: sq ? 150 : 190, height: sq ? 150 : 190, borderRadius: 36, background: "rgba(7,20,37,.78)", border: `2px solid rgba(232,137,58,.8)`, boxShadow: `0 0 40px rgba(232,137,58,.55)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Img src={staticFile(fx.img)} style={{ width: "70%", height: "70%", objectFit: "contain" }} /></div>}
      <div style={{ fontFamily: BEBAS, fontSize: sq ? 54 : 66, color: "#fff", textShadow: `${GLOW}, 0 4px 16px rgba(0,0,0,.7)`, lineHeight: 1, textAlign: "center", maxWidth: 420 }}>{fx.label}</div>
    </div>
  );
};

const Check: React.FC<{ fx: Extract<ProFx, { kind: "check" }>; s0: number; ws: W[]; top: number; sq: boolean }> = ({ fx, s0, ws, top, sq }) => {
  const f = useCurrentFrame(); const t = f / FPS; const a = F(s0); const z = F(fx.dur);
  if (f < a || f > a + z) return null;
  const k = spring({ frame: f - a, fps: FPS, config: { damping: 16, stiffness: 160 } });
  const o = interpolate(f, [a + z - 6, a + z], [1, 0], clamp);
  return (
    <div style={{ position: "absolute", ...(sq ? { left: 24, width: 390 } : { left: 60, right: 60 }), top, opacity: o * Math.min(1, k * 1.4), transform: `translate${sq ? "X" : "Y"}(${(1 - k) * (sq ? -60 : 40)}px)` }}>
      <div style={{ background: "rgba(7,20,37,.86)", border: "1px solid rgba(255,255,255,.18)", borderRadius: 22, padding: sq ? "18px 26px" : "24px 32px", boxShadow: "0 24px 60px rgba(0,0,0,.5)" }}>
        <div style={{ fontFamily: MONT, fontWeight: 700, fontSize: sq ? 24 : 28, color: "#9FB0C8", letterSpacing: ".04em", marginBottom: 10 }}>{fx.title}</div>
        {fx.items.map((it, i) => {
          const ti = it.word ? at(ws, it.word, it.nth ?? 1) : s0 + 0.35 * (i + 1);
          const on = ti >= 0 && t >= ti;
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, padding: "6px 0", opacity: on ? 1 : 0.35 }}>
              <div style={{ width: sq ? 34 : 42, height: sq ? 34 : 42, borderRadius: 10, border: `2px solid ${on ? OR : "rgba(255,255,255,.35)"}`, background: on ? OR : "transparent", color: "#0D1E3A",
                display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONT, fontWeight: 900, fontSize: sq ? 22 : 28 }}>{on ? "✓" : ""}</div>
              <div style={{ fontFamily: BEBAS, fontSize: sq ? 40 : 62, color: "#fff", lineHeight: 1 }}>{it.t}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Logos que entran con movimiento cuando Gabriel los nombra (fila de vidrio arriba, sobre la pared)
const LogoBurst: React.FC<{ fx: Extract<ProFx, { kind: "logos" }>; s0: number; ws: W[]; top: number; sq: boolean }> = ({ fx, s0, ws, top, sq }) => {
  const f = useCurrentFrame(); const t = f / FPS; const a = F(s0); const z = F(fx.dur);
  if (f < a || f > a + z) return null;
  const o = interpolate(f, [a + z - 6, a + z], [1, 0], clamp);
  const n = fx.items.length; const size = sq ? 132 : Math.min(190, 1000 / n - 18);
  const tile = (it: typeof fx.items[number], i: number) => {
    const ti = it.word ? at(ws, it.word, it.nth ?? 1) : s0 + 0.18 * i;
    const st = F(ti >= 0 ? ti : s0 + 0.18 * i);
    if (f < st) return <div key={i} style={{ width: size, height: size }} />;
    const k = spring({ frame: f - st, fps: FPS, config: { damping: 11, stiffness: 170 } });
    const fl = Math.sin((f + i * 17) / 14) * 6;
    const dx = sq ? (i % 2 ? 1 : -1) * (1 - k) * 160 : 0;
    return (
      <div key={i} style={{ width: size, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, transform: `translate(${dx}px, ${(sq ? 0 : (1 - k) * 120) + fl}px) scale(${0.4 + 0.6 * k}) rotate(${(1 - k) * (i % 2 ? 18 : -18)}deg)`, opacity: Math.min(1, k * 1.6) }}>
        <div style={{ width: size, height: size, borderRadius: size * 0.22, background: it.bg ?? "rgba(255,255,255,.95)", border: "2px solid rgba(232,137,58,.85)", boxShadow: `0 0 34px rgba(232,137,58,.5), 0 12px 30px rgba(0,0,0,.45)`, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
          {it.img ? <Img src={staticFile(it.img)} style={{ width: it.full ? "100%" : "78%", height: it.full ? "100%" : "78%", objectFit: it.full ? "cover" : "contain" }} />
            : <div style={{ fontFamily: BEBAS, fontSize: size * 0.3, color: "#0D1E3A", textAlign: "center", lineHeight: 0.95, padding: 8 }}>{it.label}</div>}
        </div>
        {it.img && it.label && <div style={{ fontFamily: BEBAS, fontSize: sq ? 28 : 36, color: "#fff", textShadow: "0 2px 10px rgba(0,0,0,.8)", textAlign: "center", lineHeight: 1 }}>{it.label}</div>}
      </div>
    );
  };
  if (sq) {
    const col = (side: 0 | 1) => (
      <div style={{ position: "absolute", top: 150, [side ? "right" : "left"]: 34, display: "flex", flexDirection: "column", gap: 18 }}>
        {fx.items.map((it, i) => (i % 2 === side ? tile(it, i) : null))}
      </div>
    );
    return (
      <AbsoluteFill style={{ opacity: o }}>
        {fx.title && <div style={{ position: "absolute", left: 0, right: 0, top, textAlign: "center", fontFamily: BEBAS, fontSize: 40, color: "#fff", textShadow: `${GLOW}, 0 3px 12px rgba(0,0,0,.7)`, opacity: interpolate(f - a, [0, 6], [0, 1], clamp) }}>{fx.title}</div>}
        {col(0)}{col(1)}
      </AbsoluteFill>
    );
  }
  return (
    <div style={{ position: "absolute", left: 30, right: 30, top, opacity: o, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      {fx.title && <div style={{ fontFamily: BEBAS, fontSize: sq ? 44 : 54, color: "#fff", textShadow: `${GLOW}, 0 3px 12px rgba(0,0,0,.7)`, opacity: interpolate(f - a, [0, 6], [0, 1], clamp) }}>{fx.title}</div>}
      <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "nowrap" }}>
        {fx.items.map((it, i) => tile(it, i))}
      </div>
    </div>
  );
};

// Fotos inclinadas tipo tarjeta sobre fondo oscuro (títulos, certificados, clases), con título abajo
const Photos: React.FC<{ fx: Extract<ProFx, { kind: "photos" }>; s0: number; sq: boolean }> = ({ fx, s0, sq }) => {
  const f = useCurrentFrame(); const a = F(s0); const z = F(fx.dur);
  if (f < a || f > a + z) return null;
  const o = interpolate(f, [a, a + 5, a + z - 5, a + z], [0, 1, 1, 0], clamp);
  const n = fx.imgs.length; const W0 = sq ? 300 : (n > 2 ? 360 : 440); const H0 = W0 * (fx.tall ? 1.3 : 0.75);
  const rots = [-8, 5, -3, 7];
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, #12305A 0%, ${NIGHT} 72%)`, opacity: o }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: sq ? 140 : 480, height: H0 + 80, display: "flex", justifyContent: "center" }}>
        {fx.imgs.map((src, i) => {
          const k = spring({ frame: f - a - i * 5, fps: FPS, config: { damping: 13, stiffness: 150 } });
          const x = (i - (n - 1) / 2) * W0 * 0.62;
          return <Img key={i} src={staticFile(src)} style={{ position: "absolute", left: `calc(50% - ${W0 / 2}px + ${x}px)`, top: 0, width: W0, height: H0, objectFit: "cover", borderRadius: 16, border: "4px solid #fff",
            boxShadow: "0 24px 60px rgba(0,0,0,.6)", transform: `translateY(${(1 - k) * 500}px) rotate(${rots[i % 4] * k}deg) scale(${0.85 + 0.15 * k})`, opacity: Math.min(1, k * 2) }} />;
        })}
      </div>
      <div style={{ position: "absolute", left: 40, right: 40, top: (sq ? 140 : 480) + H0 + (sq ? 70 : 120), textAlign: "center" }}>
        {fx.small && <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: sq ? 40 : 52, color: "#C9D4E5" }}>{fx.small}</div>}
        <div style={{ fontFamily: BEBAS, fontSize: sq ? 84 : 108, lineHeight: 0.95, color: "#fff" }}>
          {fx.title.split("|").map((l, i) => <div key={i} style={i === 1 ? { color: OR, textShadow: GLOW } : undefined}>{l}</div>)}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Portada: los primeros cuadros del video (la toman Instagram y TikTok). Texto dentro del recorte 3:4 (y 240–1680).
export const Cover: React.FC<{ lines: string[]; tag?: string; sq: boolean; dur?: number }> = ({ lines, tag, sq, dur = 0.45 }) => {
  const f = useCurrentFrame(); const z = F(dur);
  if (f > z + 6) return null;
  const o = interpolate(f, [z, z + 6], [1, 0], clamp);
  const size = Math.min(sq ? 120 : 150, (sq ? 960 : 980) / (Math.max(...lines.map((l) => l.length)) * 0.44));
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,20,37,.15) 0%, rgba(7,20,37,.1) 35%, rgba(7,20,37,.82) 62%, rgba(7,20,37,.9) 100%)" }} />
      <div style={{ position: "absolute", left: 40, right: 40, top: sq ? 560 : 1040, textAlign: "center" }}>
        {tag && <div style={{ display: "inline-block", fontFamily: MONT, fontWeight: 800, fontSize: sq ? 26 : 32, color: "#0D1E3A", background: OR, borderRadius: 999, padding: "8px 22px", marginBottom: 16 }}>{tag}</div>}
        {lines.map((l, i) => <div key={i} style={{ fontFamily: BEBAS, fontSize: size, lineHeight: 0.95, color: i === lines.length - 1 ? OR : "#fff", textShadow: i === lines.length - 1 ? GLOW : "0 4px 18px rgba(0,0,0,.6)" }}>{l}</div>)}
      </div>
    </AbsoluteFill>
  );
};

const Glass: React.FC<{ d: SelfieData; bottom: number }> = ({ d, bottom }) => {
  if (!d.banda) return null;
  const f = useCurrentFrame();
  const k = spring({ frame: f - 10, fps: FPS, config: { damping: 18, stiffness: 140 } });
  return (
    <div style={{ position: "absolute", left: 34, right: 34, bottom, transform: `translateY(${(1 - k) * 140}px)` }}>
      <div style={{ background: "rgba(7,20,37,.72)", backdropFilter: "blur(14px)", border: "1px solid rgba(255,255,255,.2)", borderRadius: 22, padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
        <div>
          <div style={{ fontFamily: BEBAS, color: "#fff", fontSize: 44, lineHeight: 1 }}>{d.banda.izq[0]}</div>
          <div style={{ fontFamily: MONT, fontWeight: 600, color: "#B9C6DA", fontSize: 24 }}>{d.banda.izq[1]}</div>
        </div>
        <div style={{ fontFamily: BEBAS, color: OR, fontSize: 76, lineHeight: 0.9, textShadow: GLOW }}>{d.banda.precio}</div>
      </div>
    </div>
  );
};

const Grain: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: 0.07, mixBlendMode: "overlay" }}>
      <svg width="100%" height="100%"><filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={f % 12} /></filter><rect width="100%" height="100%" filter="url(#g)" /></svg>
    </AbsoluteFill>
  );
};

const EndPro: React.FC<{ d: SelfieData; sq: boolean }> = ({ d, sq }) => {
  const f = useCurrentFrame(); const t = f / FPS;
  if (t < d.dur) return null;
  const k = interpolate(t, [d.dur, d.dur + 0.3], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, #12305A 0%, ${NIGHT} 70%)`, opacity: k, alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: sq ? 46 : 58, color: "#C9D4E5" }}>{d.fin[0].toLowerCase()}</div>
      <div style={{ fontFamily: BEBAS, fontSize: sq ? 120 : 150, color: OR, textShadow: GLOW, lineHeight: 1 }}>{d.fin[1]}</div>
      <div style={{ position: "relative", width: "100%", height: 120 }}><Logos y={40} h={sq ? 62 : 76} /></div>
    </AbsoluteFill>
  );
};

// Portada de reel orgánico al estilo del feed: azul marino con cuadrícula, logo, pastilla, título grande en 3 líneas
// (la última en naranja) y Gabriel abajo, todo dentro de la franja 3:4 del perfil (y 240–1680).
export const FeedCover: React.FC<{ id: string; tag?: string; still?: boolean }> = ({ id, tag, still = false }) => {
  const f = useCurrentFrame(); const p = PORTADA_FEED[id]; const d = SELFIES[id];
  if (!p) return null;
  const DUR = 0.5; const t = f / FPS;
  if (!still && t > DUR + 0.2) return null;
  const o = still ? 1 : interpolate(t, [DUR, DUR + 0.2], [1, 0], clamp);
  const size = Math.min(160, 1000 / (Math.max(...p.lineas.map((l) => l.length)) * 0.43));
  const yT = 450, yP = yT + size * 0.92 * p.lineas.length + 30;
  return (
    <AbsoluteFill style={{ opacity: o, background: NIGHT }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: yP - 120, bottom: 0, overflow: "hidden" }}>
        <Img src={staticFile(`pro/cover-${id}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 30%" }} />
        <AbsoluteFill style={{ background: `linear-gradient(180deg, ${NIGHT} 0%, rgba(7,20,37,0) 26%, rgba(7,20,37,0) 70%, rgba(7,20,37,.85) 100%)` }} />
      </div>
      <AbsoluteFill style={{ opacity: 0.14, backgroundImage: "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)", backgroundSize: "54px 54px", height: yP - 60 }} />
      <Logos y={262} h={62} />
      {tag && <div style={{ position: "absolute", left: 0, right: 0, top: 372, textAlign: "center" }}>
        <span style={{ display: "inline-block", fontFamily: MONT, fontWeight: 800, fontSize: 30, letterSpacing: ".06em", color: "#0D1E3A", background: OR, borderRadius: 999, padding: "9px 26px" }}>{tag}</span>
      </div>}
      <div style={{ position: "absolute", left: 50, right: 50, top: yT, textAlign: "center" }}>
        {p.lineas.map((l, i) => (
          <div key={i} style={{ fontFamily: BEBAS, fontSize: size, lineHeight: 0.92, color: i === p.lineas.length - 1 ? OR : "#fff", textShadow: i === p.lineas.length - 1 ? GLOW : "0 6px 24px rgba(0,0,0,.5)" }}>{l}</div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1560, textAlign: "center" }}>
        <span style={{ display: "inline-block", fontFamily: MONT, fontWeight: 800, fontSize: 30, letterSpacing: ".08em", color: "#fff", background: "rgba(7,20,37,.85)", border: `2px solid ${OR}`, borderRadius: 999, padding: "9px 28px" }}>{p.pie}</span>
      </div>
    </AbsoluteFill>
  );
};

// Título fijo de historia: caja azul marino con borde naranja arriba (método de historias del 3-dic), entra con resorte.
const StoryTitle: React.FC<{ lines: string[]; tag?: string }> = ({ lines, tag }) => {
  const f = useCurrentFrame(); const k = spring({ frame: f - 3, fps: FPS, config: { damping: 15, stiffness: 160 } });
  const size = Math.min(92, 920 / (Math.max(...lines.map((l) => l.length)) * 0.44));
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 1180, display: "flex", flexDirection: "column", alignItems: "center", opacity: Math.min(1, k * 1.4), transform: `translateY(${(1 - k) * 30}px) scale(${0.94 + 0.06 * k})` }}>
      {tag && <div style={{ fontFamily: MONT, fontWeight: 800, fontSize: 26, letterSpacing: ".06em", color: "#0D1E3A", background: OR, borderRadius: 999, padding: "7px 20px", marginBottom: -16, zIndex: 2 }}>{tag}</div>}
      <div style={{ background: "rgba(7,20,37,.9)", border: `3px solid ${OR}`, borderRadius: 24, padding: "30px 34px 22px", boxShadow: "0 20px 50px rgba(0,0,0,.45), 0 0 30px rgba(232,137,58,.25)", textAlign: "center" }}>
        {lines.map((l, i) => <div key={i} style={{ fontFamily: BEBAS, fontSize: size, lineHeight: 0.98, color: i === lines.length - 1 ? OR : "#fff", textShadow: i === lines.length - 1 ? GLOW : "none" }}>{l}</div>)}
      </div>
    </div>
  );
};

export const Pro: React.FC<{ id: string; sq?: boolean }> = ({ id, sq = false }) => {
  const d = SELFIES[id]; const cfg = PRO[id] ?? { fx: [] };
  const f = useCurrentFrame(); const t = f / FPS;
  const ws = fixWords(d.words, cfg.fix ?? {}, cfg.merge ?? []);
  const idx = d.cortes.filter((c) => t >= c).length;
  const last = d.cortes.filter((c) => t >= c).pop() ?? -9;
  const base = idx % 2 ? 1.12 : 1.0;
  const push = interpolate(t - last, [0, 0.25], [0.04, 0], clamp);
  const blur = interpolate(t - last, [0, 0.12], [10, 0], clamp);
  const body = d.words.filter((w) => w.s >= (d.hookHasta ?? 3));
  const piz = !sq && !cfg.historia ? pizarraDe(id) : undefined;
  const finPiz = piz ? atW(ws, piz.fin, 1, (d.hookHasta ?? 3)) : -1;
  const plan = piz ? planificar(ws, piz.lams, finPiz > 0 ? finPiz - 0.05 : d.dur, (d.hookHasta ?? 3) - 0.1) : [];
  const m = piz ? splitAmt(plan, t) : 0;
  const enImpacto = (tt: number) => plan.some((x) => "impacto" in x.l && tt >= x.t0 && tt < x.t1);
  const fxs = (piz ? [] : cfg.fx).map((x) => { const r = at(body, x.word, x.nth ?? 1); return { x, s0: r < 0 ? -1 : r + (x.off ?? 0) }; }).filter((o) => o.s0 >= 0);
  const busy = (tt: number) => tt < 0.5 || fxs.some(({ x, s0 }) => (x.kind === "card" || x.kind === "check" || x.kind === "photos") && tt >= s0 && tt <= s0 + x.dur);
  const H = sq ? 1080 : 1920;
  return (
    <AbsoluteFill style={{ background: NIGHT, overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `translateY(${m * (1340 - 1920 * (d.cara ?? 38) / 100)}px) scale(${base + push + 0.01 * (t - Math.max(0, last))})`, transformOrigin: `50% ${d.cara ?? 38}%`, filter: `contrast(1.08) brightness(.9) saturate(.95)` }}>
        <OffthreadVideo src={staticFile(`selfie/${d.src}`)} style={sq ? { position: "absolute", width: 1080, height: 1920, left: 0, top: -300 } : { width: "100%", height: "100%", objectFit: "cover" }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 140% 95% at 50% 40%, rgba(7,20,37,0) 62%, rgba(7,20,37,.35) 100%)" }} />
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(7,20,37,0) 50%, rgba(7,20,37,.55) 100%)` }} />
      <Grain />
      {cfg.historia ? <StoryTitle lines={cfg.historia} tag={cfg.tag} /> : <HookPro d={d} top={sq ? 745 : 1080} sq={sq} />}
      <Kinetic words={ws} keys={new RegExp(d.keys ?? "\\d")} top={sq ? 755 : cfg.historia ? 1430 : 1090} sq={sq} from={cfg.historia ? 0.1 : (d.hookHasta ?? 3) + 0.25} mute={cfg.historia ? () => false : piz ? (tt: number) => splitAmt(plan, tt) > 0.02 || enImpacto(tt) : busy} />
      {piz && <Pizarra plan={plan} ws={ws} />}
      {piz && <Costura ws={ws} m={m} />}
      {piz && <Impacto plan={plan} />}
      {fxs.map(({ x, s0 }, i) => x.kind === "glow" ? <GlowName key={i} fx={x} s0={s0} top={sq ? 700 : 420} sq={sq} /> : null)}
      {fxs.map(({ x, s0 }, i) => x.kind === "check" ? <Check key={i} fx={x} s0={s0} ws={body} top={sq ? 470 : 1000} sq={sq} /> : null)}
      {!cfg.historia && <Glass d={d} bottom={sq ? 24 : 150} />}
      {fxs.map(({ x, s0 }, i) => x.kind === "logos" ? <LogoBurst key={i} fx={x} s0={s0} ws={body} top={sq ? 18 : 110} sq={sq} /> : null)}
      {fxs.map(({ x, s0 }, i) => x.kind === "card" ? <Card key={i} fx={x} s0={s0} sq={sq} /> : null)}
      {fxs.map(({ x, s0 }, i) => x.kind === "photos" ? <Photos key={i} fx={x} s0={s0} sq={sq} /> : null)}
      {cfg.historia ? null : !sq && PORTADA_FEED[id] ? <FeedCover id={id} tag={cfg.tag} /> : <Cover lines={cfg.portada ?? d.hook} tag={cfg.tag} sq={sq} />}
      {!cfg.historia && <EndPro d={d} sq={sq} />}
      {H < 0 && null}
    </AbsoluteFill>
  );
};
