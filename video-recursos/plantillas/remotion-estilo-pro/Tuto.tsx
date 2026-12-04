// Tutorial corto desde una clase grabada: «la cámara sigue el cursor».
// Vertical 1080×1920: arriba la etiqueta y el gancho, al centro la pantalla de la clase con zoom que sigue
// la acción (datos de seguir_cursor.py), abajo los subtítulos palabra por palabra, portada al inicio y cierre de marca.
import React from "react";
import { AbsoluteFill, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { BEBAS, MONT, OR, FPS, F, clamp, Logos } from "./brand";
import { SERIF, Cover } from "./Pro";
import { TUTOS, TutoData } from "./tutos";

const NIGHT = "#071425";
const GLOW = `0 0 18px rgba(232,137,58,.75), 0 0 46px rgba(232,137,58,.45)`;
export const TEND = 1.8;
export const tutoDuration = (id: string) => Math.round((TUTOS[id].dur + TEND) * FPS);
const keyOf = (w: string) => w.replace(/^[¿¡"(]+|[?!.,;:…")]+$/g, "").toUpperCase();

const PX = 40, PY = 380, PW = 1000, PH = 1060;

const Screen: React.FC<{ d: TutoData }> = ({ d }) => {
  const f = useCurrentFrame();
  const c = d.cam.c[Math.min(d.cam.c.length - 1, f)] ?? [0.5, 0.5, 1.4];
  const base = PH / d.cam.h;
  const S = base * Math.max(1, c[2] / 1.25);
  const vw = d.cam.w * S, vh = d.cam.h * S;
  const tx = Math.min(0, Math.max(PW - vw, PW / 2 - c[0] * vw));
  const ty = Math.min(0, Math.max(PH - vh, PH / 2 - c[1] * vh));
  const rx = c[0] * vw + tx, ry = c[1] * vh + ty;
  const pulse = 0.5 + 0.5 * Math.sin(f / 6);
  return (
    <div style={{ position: "absolute", left: PX, top: PY, width: PW, height: PH, borderRadius: 28, overflow: "hidden", border: "2px solid rgba(232,137,58,.7)", boxShadow: "0 30px 80px rgba(0,0,0,.55), 0 0 40px rgba(232,137,58,.18)", background: "#000" }}>
      <OffthreadVideo src={staticFile(`tuto/${d.src}`)} style={{ position: "absolute", left: tx, top: ty, width: vw, height: vh }} />
      <div style={{ position: "absolute", left: rx - 46, top: ry - 46, width: 92, height: 92, borderRadius: "50%", border: `4px solid rgba(232,137,58,${0.35 + 0.4 * pulse})`, boxShadow: `0 0 ${20 + 16 * pulse}px rgba(232,137,58,.45)` }} />
    </div>
  );
};

const Top: React.FC<{ d: TutoData }> = ({ d }) => {
  const f = useCurrentFrame();
  const k = spring({ frame: f - 14, fps: FPS, config: { damping: 15, stiffness: 160 } });
  const size = Math.min(104, 980 / (Math.max(...d.hook.map((l) => l.length)) * 0.44));
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top: 70, textAlign: "center", opacity: Math.min(1, k * 1.4), transform: `translateY(${(1 - k) * -24}px)` }}>
      <div style={{ display: "inline-block", fontFamily: MONT, fontWeight: 800, fontSize: 26, color: "#0D1E3A", background: OR, borderRadius: 999, padding: "6px 18px", marginBottom: 12 }}>{d.tag}</div>
      <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 46, color: "#C9D4E5", lineHeight: 1.1 }}>{d.hook[0].toLowerCase()}</div>
      <div style={{ fontFamily: BEBAS, fontSize: size, color: OR, textShadow: GLOW, lineHeight: 0.95 }}>{d.hook[1]}</div>
    </div>
  );
};

const Subs: React.FC<{ d: TutoData }> = ({ d }) => {
  const f = useCurrentFrame(); const t = f / FPS;
  const ws = d.words; const pages: { s: number; e: number; w: typeof ws }[] = []; let cur: typeof ws = [];
  ws.forEach((x, i) => { cur.push(x); const nx = ws[i + 1]; if (!nx || cur.length >= 4 || /[.,;:?!]$/.test(x.w) || nx.s - x.e > 0.35) { pages.push({ s: cur[0].s, e: (nx?.s ?? x.e + 0.5), w: cur }); cur = []; } });
  const pg = pages.find((p) => t >= p.s - 0.03 && t < p.e);
  if (!pg) return null;
  const key = new RegExp(d.keys ?? "\\d");
  const k = spring({ frame: f - F(pg.s), fps: FPS, config: { damping: 15, stiffness: 220 } });
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top: 1500, display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "0 16px", transform: `scale(${0.92 + 0.08 * k})` }}>
      {pg.w.map((x, i) => (
        <span key={i} style={{ fontFamily: BEBAS, fontSize: 84, lineHeight: 1.02, color: key.test(keyOf(x.w)) ? OR : "#fff", opacity: t >= x.s - 0.05 ? 1 : 0.35, textShadow: key.test(keyOf(x.w)) ? GLOW : "0 4px 14px rgba(0,0,0,.6)" }}>{keyOf(x.w)}</span>
      ))}
    </div>
  );
};

const End: React.FC<{ d: TutoData }> = ({ d }) => {
  const f = useCurrentFrame(); const t = f / FPS;
  if (t < d.dur) return null;
  const k = interpolate(t, [d.dur, d.dur + 0.3], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, #12305A 0%, ${NIGHT} 70%)`, opacity: k, alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 56, color: "#C9D4E5" }}>{d.fin[0].toLowerCase()}</div>
      <div style={{ fontFamily: BEBAS, fontSize: 150, color: OR, textShadow: GLOW, lineHeight: 1 }}>{d.fin[1]}</div>
      <div style={{ position: "relative", width: "100%", height: 120 }}><Logos y={40} h={76} /></div>
    </AbsoluteFill>
  );
};

export const Tuto: React.FC<{ id: string }> = ({ id }) => {
  const d = TUTOS[id];
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 30%, #12305A 0%, ${NIGHT} 75%)` }}>
      <Top d={d} />
      <Screen d={d} />
      <Subs d={d} />
      <End d={d} />
      <Cover lines={d.hook} tag={d.tag} sq={false} />
    </AbsoluteFill>
  );
};
