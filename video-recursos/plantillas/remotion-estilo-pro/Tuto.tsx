// Tutorial corto desde una clase grabada: «la cámara sigue el cursor».
// Vertical 1080×1920: arriba la etiqueta y el gancho, al centro la pantalla de la clase con zoom que sigue
// la acción (datos de seguir_cursor.py), abajo los subtítulos palabra por palabra, portada al inicio y cierre de marca.
import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { BEBAS, MONT, OR, FPS, F, clamp, Logos } from "./brand";
import { SERIF, Cover } from "./Pro";
import { TUTOS, TutoData } from "./tutos";

const NIGHT = "#071425";
const GLOW = `0 0 18px rgba(232,137,58,.75), 0 0 46px rgba(232,137,58,.45)`;
export const TEND = 1.8;
export const tutoDuration = (id: string) => Math.round((TUTOS[id].dur + TEND) * FPS);
const keyOf = (w: string) => w.replace(/^[¿¡"(]+|[?!.,;:…")]+$/g, "").toUpperCase();

const PX = 0, PY = 0, PW = 1080, PH = 1920; // página completa, como el reel de referencia

const Screen: React.FC<{ d: TutoData }> = ({ d }) => {
  const f = useCurrentFrame();
  const c = d.cam.c[Math.min(d.cam.c.length - 1, f)] ?? [0.5, 0.5, 1.4];
  const base = PH / d.cam.h;
  const S = base * Math.min(1.2, Math.max(1, c[2] / 1.6));
  const vw = d.cam.w * S, vh = d.cam.h * S;
  const tx = Math.min(0, Math.max(PW - vw, PW / 2 - c[0] * vw));
  const ty = Math.min(0, Math.max(PH - vh, PH / 2 - c[1] * vh));
  const rx = c[0] * vw + tx, ry = c[1] * vh + ty;
  const pulse = 0.5 + 0.5 * Math.sin(f / 6);
  return (
    <div style={{ position: "absolute", left: PX, top: PY, width: PW, height: PH, overflow: "hidden", background: "#000" }}>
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
    <div style={{ position: "absolute", left: 40, right: 40, top: 1560, display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "0 16px", transform: `scale(${0.92 + 0.08 * k})` }}>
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

// Portada al estilo del feed: fondo azul marino con plano, logo arriba, pastilla, título grande (acento en naranja),
// captura real de la clase en tarjeta y pastilla abajo. Todo dentro de la franja 3:4 del perfil (y 240–1680).
export const TutoPortada: React.FC<{ d: TutoData; still?: boolean }> = ({ d, still = false }) => {
  const f = useCurrentFrame(); const p = d.portada;
  if (!p) return null;
  const DUR = 0.5; const t = f / FPS;
  if (!still && t > DUR + 0.2) return null;
  const o = still ? 1 : interpolate(t, [DUR, DUR + 0.2], [1, 0], clamp);
  const size = Math.min(170, 1000 / (Math.max(...p.lineas.map((l) => l.length)) * 0.43));
  return (
    <AbsoluteFill style={{ opacity: o, background: `radial-gradient(ellipse 120% 80% at 50% 35%, #143A6B 0%, ${NIGHT} 70%)` }}>
      <AbsoluteFill style={{ opacity: 0.16, backgroundImage: "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)", backgroundSize: "54px 54px" }} />
      <Logos y={262} h={62} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 372, textAlign: "center" }}>
        <span style={{ display: "inline-block", fontFamily: MONT, fontWeight: 800, fontSize: 30, letterSpacing: ".06em", color: "#0D1E3A", background: OR, borderRadius: 999, padding: "9px 26px" }}>{p.pill}</span>
      </div>
      <div style={{ position: "absolute", left: 50, right: 50, top: 450, textAlign: "center" }}>
        {p.lineas.map((l, i) => (
          <div key={i} style={{ fontFamily: BEBAS, fontSize: size, lineHeight: 0.92, color: i === p.acento ? OR : "#fff", textShadow: i === p.acento ? GLOW : "0 6px 24px rgba(0,0,0,.5)" }}>{l}</div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 70, width: 940, top: 450 + size * 0.92 * p.lineas.length + 50, height: 500, borderRadius: 26, overflow: "hidden", border: `3px solid ${OR}`, boxShadow: "0 30px 70px rgba(0,0,0,.6), 0 0 40px rgba(232,137,58,.3)", transform: "rotate(-1.5deg)", background: "#fff" }}>
        <Img src={staticFile(p.img)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: p.pos, transform: `scale(${p.zoom})`, transformOrigin: p.pos }} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1560, textAlign: "center" }}>
        <span style={{ display: "inline-block", fontFamily: MONT, fontWeight: 800, fontSize: 28, letterSpacing: ".08em", color: "#fff", background: "rgba(7,20,37,.85)", border: `2px solid ${OR}`, borderRadius: 999, padding: "9px 26px" }}>{p.pie}</span>
      </div>
    </AbsoluteFill>
  );
};

export const Tuto: React.FC<{ id: string }> = ({ id }) => {
  const d = TUTOS[id];
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 30%, #12305A 0%, ${NIGHT} 75%)` }}>
      <Screen d={d} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,20,37,.92) 0%, rgba(7,20,37,.55) 14%, rgba(7,20,37,0) 24%, rgba(7,20,37,0) 70%, rgba(7,20,37,.6) 80%, rgba(7,20,37,.92) 100%)" }} />
      <Top d={d} />
      <Subs d={d} />
      <End d={d} />
      {d.portada ? <TutoPortada d={d} /> : <Cover lines={d.hook} tag={d.tag} sq={false} />}
    </AbsoluteFill>
  );
};
