// Capa navideña para los videos de Gabriel a cámara: nieve, guirnalda de luces, regalos que saltan,
// la fila de logos de los programas y la historia navideña de Ester como corte a pantalla completa.
import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { BEBAS, MONT, OR, FPS, F, clamp } from "./brand";

const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

export const Snow: React.FC<{ w: number; h: number; n?: number }> = ({ w, h, n = 70 }) => {
  const f = useCurrentFrame();
  return (
    <svg width={w} height={h} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {Array.from({ length: n }).map((_, i) => {
        const r = 2 + rnd(i) * 5; const sp = 1.2 + rnd(i + 9) * 2.6; const x0 = rnd(i + 3) * w;
        const y = ((rnd(i + 5) * h + f * sp) % (h + 40)) - 20;
        const x = x0 + Math.sin((f + i * 13) / 28) * 18;
        return <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity={0.35 + rnd(i + 7) * 0.5} />;
      })}
    </svg>
  );
};

const BULBS = ["#E5252A", "#F2C14E", "#2FBF71", "#E8893A", "#58A6FF"];
export const Garland: React.FC<{ w: number; y?: number }> = ({ w, y = 0 }) => {
  const f = useCurrentFrame();
  const n = 11; const sag = 34;
  const pts = Array.from({ length: n }).map((_, i) => { const t = i / (n - 1); return { x: 20 + t * (w - 40), y: y + 18 + sag * Math.sin(Math.PI * ((t * 3) % 1)) }; });
  const d = pts.map((p, i) => (i ? `L${p.x},${p.y}` : `M${p.x},${p.y}`)).join(" ");
  return (
    <svg width={w} height={y + 120} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}>
      <path d={d} stroke="#3B2A1A" strokeWidth={3} fill="none" opacity={0.9} />
      {pts.map((p, i) => {
        const on = Math.sin(f / 6 + i * 1.7) > -0.2;
        const c = BULBS[i % BULBS.length];
        return (
          <g key={i}>
            <rect x={p.x - 5} y={p.y} width={10} height={9} fill="#6b6b6b" rx={2} />
            {on && <circle cx={p.x} cy={p.y + 24} r={22} fill={c} opacity={0.28} />}
            <ellipse cx={p.x} cy={p.y + 22} rx={9} ry={13} fill={c} opacity={on ? 1 : 0.45} />
          </g>
        );
      })}
    </svg>
  );
};

const Gift: React.FC<{ x: number; y: number; s: number; at: number; c: string; rot: number }> = ({ x, y, s, at, c, rot }) => {
  const f = useCurrentFrame();
  const k = spring({ frame: f - at, fps: FPS, config: { damping: 9, stiffness: 140 } });
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translateY(${(1 - k) * 420}px) rotate(${rot * (1 - k) + rot * 0.25}deg) scale(${0.6 + 0.4 * k})`, transformOrigin: "50% 100%" }}>
      <svg width={s} height={s} viewBox="0 0 100 100">
        <rect x="10" y="38" width="80" height="58" rx="6" fill={c} />
        <rect x="5" y="26" width="90" height="18" rx="5" fill={c} style={{ filter: "brightness(1.15)" }} />
        <rect x="44" y="26" width="12" height="70" fill="#F2C14E" />
        <path d="M50 26 C 30 2, 12 18, 50 26 C 88 18, 70 2, 50 26" fill="none" stroke="#F2C14E" strokeWidth="7" />
      </svg>
    </div>
  );
};

export const Gifts: React.FC<{ at: number; dur: number; w: number; h: number }> = ({ at, dur, w, h }) => {
  const f = useCurrentFrame();
  if (f < at || f > at + F(dur)) return null;
  const o = interpolate(f, [at + F(dur) - 8, at + F(dur)], [1, 0], clamp);
  const s = Math.round(w * 0.2);
  return (
    <AbsoluteFill style={{ opacity: o, pointerEvents: "none" }}>
      <Gift x={-10} y={h - s - (h > 1500 ? 330 : 150)} s={s} at={at} c="#E5252A" rot={-14} />
      <Gift x={s * 0.55} y={h - s * 0.8 - (h > 1500 ? 310 : 135)} s={Math.round(s * 0.8)} at={at + 4} c="#1F8A4C" rot={10} />
      <Gift x={w - s + 10} y={h - s - (h > 1500 ? 330 : 150)} s={s} at={at + 2} c="#1F8A4C" rot={14} />
      <Gift x={w - s * 1.4} y={h - s * 0.75 - (h > 1500 ? 315 : 140)} s={Math.round(s * 0.75)} at={at + 6} c="#E5252A" rot={-8} />
      <div style={{ position: "absolute", left: 40, top: h > 1500 ? h * 0.42 : h * 0.3, display: "flex" }}>
        <div style={{ transform: `scale(${spring({ frame: f - at - 6, fps: FPS, config: { damping: 8, stiffness: 160 } })}) rotate(-6deg)`, background: "#E5252A", color: "#fff", borderRadius: "50%", width: 230, height: 230, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", border: "6px solid #F2C14E", boxShadow: "0 18px 40px rgba(0,0,0,.4)" }}>
          <div style={{ fontFamily: BEBAS, fontSize: 104, lineHeight: 0.9 }}>70%</div>
          <div style={{ fontFamily: BEBAS, fontSize: 60, lineHeight: 0.9 }}>OFF</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const LogosRow: React.FC<{ at: number; dur: number; w: number; y: number }> = ({ at, dur, w, y }) => {
  const f = useCurrentFrame();
  if (f < at || f > at + F(dur)) return null;
  const k = spring({ frame: f - at, fps: FPS, config: { damping: 14, stiffness: 150 } });
  const wipe = interpolate(f - at, [4, 22], [0, 100], clamp);
  const o = interpolate(f, [at + F(dur) - 8, at + F(dur)], [1, 0], clamp);
  return (
    <div style={{ position: "absolute", left: 20, right: 20, top: y, opacity: o, transform: `translateY(${(1 - k) * 60}px)` }}>
      <div style={{ background: "rgba(8,40,24,.92)", border: `3px solid #F2C14E`, borderRadius: 22, padding: "14px 10px 10px", boxShadow: "0 18px 40px rgba(0,0,0,.45)" }}>
        <div style={{ fontFamily: MONT, fontWeight: 800, color: "#F2C14E", fontSize: 26, textAlign: "center", marginBottom: 6 }}>40 CURSOS · LOS PROGRAMAS QUE USA LA INDUSTRIA</div>
        <div style={{ clipPath: `inset(0 ${100 - wipe}% 0 0)`, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
          <Img src={staticFile("xmas/logos-a.png")} style={{ width: w - 80, height: "auto" }} />
          <Img src={staticFile("xmas/logos-b.png")} style={{ width: w - 80, height: "auto" }} />
        </div>
      </div>
    </div>
  );
};

export const StoryCut: React.FC<{ at: number; dur: number; src: string; sq?: boolean }> = ({ at, dur, src, sq = false }) => {
  const f = useCurrentFrame();
  if (f < at || f > at + F(dur)) return null;
  const k = interpolate(f - at, [0, 7], [0, 1], clamp);
  const out = interpolate(f, [at + F(dur) - 6, at + F(dur)], [1, 0], clamp);
  const z = 1.12 - 0.12 * k + 0.02 * ((f - at) / FPS);
  return (
    <AbsoluteFill style={{ opacity: Math.min(k * 1.4, 1) * out, background: "#05142A" }}>
      {sq && <Img src={staticFile(src)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "blur(28px) brightness(.55)", transform: "scale(1.15)" }} />}
      <Img src={staticFile(src)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: sq ? "contain" : "cover", transform: `scale(${sq ? 0.98 + 0.02 * k : z})`, filter: `blur(${(1 - k) * 8}px)` }} />
    </AbsoluteFill>
  );
};

export const Vignette: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none", background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(120,10,20,.28) 85%, rgba(10,60,30,.38) 100%)" }} />
);

export const keyOf = (w: string) => w.replace(/^[¿¡"(]+|[?!.,;:…")]+$/g, "").toUpperCase();
export const findWord = (words: { w: string; s: number }[], re: string, nth = 1) => {
  const r = new RegExp(re, "i"); let c = 0;
  for (const x of words) { if (r.test(keyOf(x.w))) { c++; if (c === nth) return x.s; } }
  return -1;
};
export { OR };
