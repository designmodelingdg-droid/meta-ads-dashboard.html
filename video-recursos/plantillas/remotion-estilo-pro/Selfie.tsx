// Gabriel a cámara (selfie): pauta y orgánico. Gabriel a pantalla completa, zoom en cada corte,
// gancho fijo arriba (2 líneas: blanco + naranja), subtítulos palabra por palabra a media altura,
// banda de oferta fija abajo (solo pauta) y cierre de marca. Vertical 1080×1920 y cuadrado 1080×1080.
import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BEBAS, MONT, NAVY, OR, FPS, F, clamp, Logos, Flash, fit } from "./brand";
import { pagesOf } from "./Clip";
import { SELFIES, SelfieData } from "./selfies";
import { Snow, Garland, Gifts, LogosRow, StoryCut, Vignette, findWord } from "./Xmas";
import { Cover } from "./Pro";

export const END = 1.6; // cierre de marca
export const selfieDuration = (id: string) => Math.round((SELFIES[id].dur + END) * FPS);

const clean = (w: string) => w.replace(/^[¿¡"(]+|[?!.,;:…")]+$/g, "").toUpperCase();

const Subs: React.FC<{ d: SelfieData; y: number; size: number }> = ({ d, y, size }) => {
  const f = useCurrentFrame(); const t = f / FPS;
  const pages = pagesOf(d.words);
  const pg = pages.find((p) => t >= p.s && t < p.e);
  if (!pg) return null;
  const key = d.keys ? new RegExp(d.keys) : /\d/;
  const k = spring({ frame: f - F(pg.s), fps: FPS, config: { damping: 15, stiffness: 220 } });
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top: y, display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "0 18px", transform: `scale(${0.9 + 0.1 * k})` }}>
      {pg.t.map((w, i) => (
        <span key={i} style={{ fontFamily: BEBAS, fontSize: size, lineHeight: 1.02, color: key.test(w) ? OR : "#fff",
          WebkitTextStroke: "3px #0A1624", paintOrder: "stroke fill", textShadow: "0 6px 18px rgba(0,0,0,.55)" }}>{w}</span>
      ))}
    </div>
  );
};

const Hook: React.FC<{ d: SelfieData; top: number; w: number; from?: number }> = ({ d, top, w, from = 2 }) => {
  const f = useCurrentFrame(); const t = f / FPS;
  const out = d.hookHasta ?? 4.5;
  if (t > out + 0.3) return null;
  if (f < from) return null;
  const k = spring({ frame: f - from, fps: FPS, config: { damping: 14, stiffness: 170 } });
  const o = interpolate(t, [out, out + 0.3], [1, 0], clamp);
  const size = fit(d.hook, w, 92);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center", opacity: o }}>
      <div style={{ background: "rgba(10,22,36,.82)", borderRadius: 26, padding: "16px 30px 12px", transform: `translateY(${(1 - k) * -30}px)`, textAlign: "center", boxShadow: "0 18px 40px rgba(0,0,0,.35)" }}>
        {d.hook.map((l, i) => (
          <div key={i} style={{ fontFamily: BEBAS, fontSize: size, lineHeight: 1.0, color: i === 1 ? OR : "#fff" }}>{l}</div>
        ))}
      </div>
    </div>
  );
};

const Band: React.FC<{ d: SelfieData; bottom: number }> = ({ d, bottom }) => {
  if (!d.banda) return null;
  const f = useCurrentFrame();
  const k = spring({ frame: f - 8, fps: FPS, config: { damping: 16, stiffness: 150 } });
  return (
    <div style={{ position: "absolute", left: 30, right: 30, bottom, transform: `translateY(${(1 - k) * 160}px)` }}>
      <div style={{ background: NAVY, border: `3px solid ${OR}`, borderRadius: 24, padding: "14px 22px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 18, boxShadow: "0 18px 40px rgba(0,0,0,.4)" }}>
        <div style={{ fontFamily: MONT, fontWeight: 800, color: "#fff", fontSize: 30, lineHeight: 1.15 }}>
          {d.banda.izq.map((l, i) => <div key={i} style={{ color: i === 0 ? "#fff" : "#C9D3E2", fontSize: i === 0 ? 32 : 24 }}>{l}</div>)}
        </div>
        <div style={{ textAlign: "right" }}>
          {d.banda.antes && <div style={{ fontFamily: MONT, fontWeight: 700, color: "#9FB0C8", fontSize: 24, textDecoration: "line-through" }}>{d.banda.antes}</div>}
          <div style={{ fontFamily: BEBAS, color: OR, fontSize: 72, lineHeight: 0.95 }}>{d.banda.precio}</div>
        </div>
      </div>
    </div>
  );
};

const EndCard: React.FC<{ d: SelfieData; sq: boolean; atc?: boolean }> = ({ d, sq, atc = true }) => {
  const f = useCurrentFrame(); const t = f / FPS;
  if (t < d.dur) return null;
  const k = interpolate(t, [d.dur, d.dur + 0.35], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 35%, #13305A 0%, #071A2F 60%, #05142A 100%)`, opacity: k, alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: BEBAS, color: "#fff", fontSize: sq ? 92 : 118, textAlign: "center", lineHeight: 1 }}>{d.fin[0]}<br /><span style={{ color: OR }}>{d.fin[1]}</span></div>
      <div style={{ position: "relative", width: "100%", height: 120 }}><Logos y={40} h={sq ? 62 : 76} atc={atc} /></div>
    </AbsoluteFill>
  );
};

export const Selfie: React.FC<{ id: string; sq?: boolean }> = ({ id, sq = false }) => {
  const d = SELFIES[id];
  const f = useCurrentFrame(); const t = f / FPS;
  const { height } = useVideoConfig();
  // zoom alterno en cada corte: 1.00 → 1.10 → 1.00 …, con un pequeño empuje al entrar
  const idx = d.cortes.filter((c) => t >= c).length;
  const base = idx % 2 ? 1.1 : 1.0;
  const last = d.cortes.filter((c) => t >= c).pop() ?? 0;
  const push = interpolate(t - last, [0, 0.25], [0.035, 0], clamp);
  const scale = base + push + 0.012 * (t - last);
  const vidH = sq ? 1920 * (1080 / 1080) : 1920;
  return (
    <AbsoluteFill style={{ background: "#05142A", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${scale})`, transformOrigin: `50% ${d.cara ?? 38}%` }}>
        <OffthreadVideo src={staticFile(`selfie/${d.src}`)} style={sq
          ? { position: "absolute", width: 1080, height: vidH, left: 0, top: d.sqTop ?? -40 }
          : { width: "100%", height: "100%", objectFit: "cover" }} />
      </AbsoluteFill>
      {d.xmas && <Vignette />}
      {(d.fx ?? []).filter((x) => x.kind === "story").map((x, i) => { const s0 = findWord(d.words, x.word, x.nth ?? 1); return s0 < 0 ? null : <StoryCut key={`st${i}`} at={F(s0 + (x.off ?? 0))} dur={x.dur} src={x.src!} sq={sq} />; })}
      {d.cortes.map((c, i) => <Flash key={i} at={F(c)} color="rgba(255,255,255,.55)" />)}
      {d.xmas && <Snow w={1080} h={sq ? 1080 : 1920} />}
      {d.xmas && <Garland w={1080} />}
      {(d.fx ?? []).filter((x) => x.kind === "gifts").map((x, i) => { const s0 = findWord(d.words, x.word, x.nth ?? 1); return s0 < 0 ? null : <Gifts key={`g${i}`} at={F(s0 + (x.off ?? 0))} dur={x.dur} w={1080} h={sq ? 1080 : 1920} />; })}
      {(d.fx ?? []).filter((x) => x.kind === "logos").map((x, i) => { const s0 = findWord(d.words, x.word, x.nth ?? 1); return s0 < 0 ? null : <LogosRow key={`l${i}`} at={F(s0 + (x.off ?? 0))} dur={x.dur} w={1080} y={sq ? 760 : 1330} />; })}
      <Hook d={d} top={sq ? 18 : 70} w={sq ? 700 : 940} from={id.endsWith("-feed") ? 14 : 2} />
      {!(d.fx ?? []).some((x) => { if (x.kind !== "story") return false; const s0 = findWord(d.words, x.word, x.nth ?? 1) + (x.off ?? 0); return s0 >= 0 && t >= s0 && t <= s0 + x.dur; }) && <Subs d={d} y={sq ? 700 : 1180} size={sq ? 74 : 96} />}
      <Band d={d} bottom={sq ? 26 : 150} />
      <EndCard d={d} sq={sq} atc={!id.startsWith("nav")} />
      {id.endsWith("-feed") && <Cover lines={d.hook} tag={id.startsWith("nav") ? "PROMO DE NAVIDAD · 70% OFF" : undefined} sq={sq} />}
      {height > 0 && null}
    </AbsoluteFill>
  );
};
