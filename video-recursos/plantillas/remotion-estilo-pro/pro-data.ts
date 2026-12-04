// Capas del estilo «Santiago» (Pro.tsx) por video. `word` es una regex sobre la palabra en mayúsculas sin puntuación.
export type LogoItem = { img?: string; label?: string; word?: string; nth?: number; bg?: string; full?: boolean };
export type ProFx =
  | { kind: "card"; word: string; nth?: number; off?: number; dur: number; big: string; small?: string; tone?: "navy" | "cream"; accent?: boolean }
  | { kind: "glow"; word: string; nth?: number; off?: number; dur: number; label: string; img?: string; side?: "left" | "right"; dy?: number }
  | { kind: "check"; word: string; nth?: number; off?: number; dur: number; title: string; items: { t: string; word?: string; nth?: number }[] }
  | { kind: "logos"; word: string; nth?: number; off?: number; dur: number; title?: string; items: LogoItem[] }
  | { kind: "photos"; word: string; nth?: number; off?: number; dur: number; imgs: string[]; title: string; small?: string; tall?: boolean };
export type ProCfg = { fx: ProFx[]; fix?: Record<string, string>; merge?: [string[], string][]; portada?: string[]; tag?: string };

const REVIT = "pro/revit-ico.png", ROBOT = "pro/robot-ico.png", NAVIS = "pro/navis-ico.png";
const MASTER_FX: ProFx[] = [
  { kind: "card", word: "^NOTICIA$", off: 0.25, dur: 1.0, small: "si sabes modelar…", big: "TE TENGO|UNA NOTICIA", tone: "cream" },
  { kind: "logos", word: "^COORDINAR$", off: -0.1, dur: 2.6, title: "COORDINAR · GESTIONAR · LIDERAR", items: [
    { img: REVIT, label: "REVIT" }, { img: NAVIS, label: "NAVISWORKS", word: "^GESTIONAR$" }, { img: "pro/autodesk-partner.png", label: "AUTODESK", word: "^TRABAJAR$" }] },
  { kind: "logos", word: "^PLATAFORMAS$", dur: 2.4, title: "PLATAFORMAS MULTIDISCIPLINARIAS", items: [
    { img: REVIT, label: "REVIT" }, { img: NAVIS, label: "NAVISWORKS" }, { img: ROBOT, label: "ROBOT" }, { label: "BIM|IA".replace("|", " + ") }] },
  { kind: "check", word: "^CUATRO$", dur: 6.0, title: "MÁSTER BIM + IA · 4 BLOQUES", items: [
    { t: "BIM COORDINATOR", word: "^COORDINATOR$" }, { t: "BIM PROFESSIONAL", word: "^PROFESSIONAL$" },
    { t: "BIM + IA", word: "^MAGÍA$" }, { t: "BIM MANAGER", word: "^MANAGER$" }] },
  { kind: "card", word: "^100$", off: -0.1, dur: 1.5, small: "a tu ritmo", big: "100 %|ONLINE" },
  { kind: "photos", word: "^CERTIFICACIONES$", off: -0.05, dur: 1.9, imgs: ["pro/cert-autodesk.jpg", "pro/micro1.jpeg", "pro/micro2.jpeg"], small: "con", title: "CERTIFICACIONES|INTERNACIONALES" },
  { kind: "logos", word: "^ESTADOS$", off: -0.15, dur: 2.8, title: "TÍTULOS UNIVERSITARIOS · EE. UU. Y ESPAÑA", items: [
    { img: "pro/sabal.png", word: "^ESTADOS$" }, { img: "pro/iste.png", word: "^ESPAÑA$" }, { img: "pro/qualitas.png", word: "^ESPAÑA$" }, { img: "pro/autodesk-training.png", word: "^MICRO$" }] },
];
const MASTER: ProCfg = { fix: { "guía": "IA", "Magía": "+ IA", "ayenda": "agenda", "autoress": "universidades" }, fx: MASTER_FX, tag: "MÁSTER BIM + IA" };
const ACERO_FX: ProFx[] = [
  { kind: "logos", word: "^REVIT$", off: -0.1, dur: 6.2, title: "LOS PROGRAMAS QUE VAS A DOMINAR", items: [
    { img: REVIT, label: "REVIT" }, { img: ROBOT, label: "ROBOT", word: "^ROBOESTRUTURA$" }, { img: "pro/c-advance.jpg", label: "ADVANCE STEEL", word: "^STEEL$", full: true }] },
  { kind: "photos", word: "^NAVES$", off: -0.15, dur: 1.4, imgs: ["pro/clase-robot.jpg", "pro/clase-advance.jpg", "pro/c-robot.jpg"], small: "lo que vas a calcular tú", title: "NAVES · VIVIENDAS|UNIONES" },
  { kind: "check", word: "^VIVIENDAS$", off: -0.1, dur: 3.2, title: "LO QUE VAS A CALCULAR TÚ", items: [
    { t: "NAVES INDUSTRIALES" }, { t: "VIVIENDAS", word: "^VIVIENDAS$" },
    { t: "EDIFICACIONES", word: "^EDIFICACIONES$" }, { t: "UNIONES", word: "^UNIONES$" }] },
  { kind: "card", word: "^225$", off: -0.05, dur: 2.4, small: "todo por", big: "$225|CON TUTOR IA" },
  { kind: "photos", word: "^CERTIFICACIÓN$", off: -0.05, dur: 2.0, imgs: ["pro/cert-autodesk.jpg"], small: "vas a obtener la", title: "CERTIFICACIÓN|AUTODESK" },
  { kind: "logos", word: "^REVIT$", nth: 2, off: -0.1, dur: 3.0, title: "TODO EL SECTOR AEC", items: [
    { img: REVIT, label: "REVIT" }, { img: ROBOT, label: "ROBOT", word: "^ROBOESTRUTURA$", nth: 2 }, { img: "pro/c-advance.jpg", label: "ADVANCE STEEL", word: "^STEEL$", nth: 2, full: true }, { img: "pro/autodesk-training.png", label: "AUTODESK" }] },
];
const ACERO: ProCfg = { fix: { "guía": "IA", "Advan": "Advance" }, merge: [[["Roboestrutura", "de", "análisis"], "Robot Structural Analysis"]], fx: ACERO_FX, tag: "ESPECIALIZACIÓN EN ACERO" };
export const PRO: Record<string, ProCfg> = {
  "master-1": MASTER, "master-2": MASTER, "master-3": MASTER, "master-4": MASTER, "master-5": MASTER,
  "acero-1": ACERO, "acero-2": ACERO, "acero-3": ACERO, "acero-h2": ACERO,
};
