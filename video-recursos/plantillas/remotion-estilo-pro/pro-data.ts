// Capas del estilo «Santiago» (Pro.tsx) por video. `word` es una regex sobre la palabra en mayúsculas sin puntuación.
export type LogoItem = { img?: string; label?: string; word?: string; nth?: number; bg?: string; full?: boolean };
export type ProFx =
  | { kind: "card"; word: string; nth?: number; off?: number; dur: number; big: string; small?: string; tone?: "navy" | "cream"; accent?: boolean }
  | { kind: "glow"; word: string; nth?: number; off?: number; dur: number; label: string; img?: string; side?: "left" | "right"; dy?: number }
  | { kind: "check"; word: string; nth?: number; off?: number; dur: number; title: string; items: { t: string; word?: string; nth?: number }[] }
  | { kind: "logos"; word: string; nth?: number; off?: number; dur: number; title?: string; items: LogoItem[] }
  | { kind: "photos"; word: string; nth?: number; off?: number; dur: number; imgs: string[]; title: string; small?: string; tall?: boolean };
export type ProCfg = { fx: ProFx[]; fix?: Record<string, string>; merge?: [string[], string][]; portada?: string[]; tag?: string; historia?: string[] };
// Portada estilo feed (orgánico): título en 3 líneas arriba sobre azul marino, Gabriel abajo. La última línea va en naranja.
export const PORTADA_FEED: Record<string, { lineas: string[]; pie: string }> = {
  "robot-a": { lineas: ["RATIO 1,4", "EN ROBOT", "¿CÓMO LO BAJAS?"], pie: "COMENTA ACERO" },
  "robot-b": { lineas: ["ANTES DE CAMBIAR", "TU PERFIL", "HAZ ESTAS 3 COSAS"], pie: "COMENTA ACERO" },
  "revit-a": { lineas: ["SABES REVIT…", "PERO ESO", "NO ES BIM"], pie: "ENVÍA TEST" },
  "revit-b": { lineas: ["MODELAS INCREÍBLE…", "¿Y NUNCA TE DAN", "LA COORDINACIÓN?"], pie: "ENVÍA TEST" },
  "ene-a": { lineas: ["¿TU EXCUSA", "ERA EL HORARIO?", "SE TE ACABÓ"], pie: "COMENTA TEMARIO" },
  "ene-b": { lineas: ["¿CUÁNTOS PROYECTOS", "DE ACERO VAS A", "RECHAZAR EN 2027?"], pie: "COMENTA TEMARIO" },
  "acero-1-org": { lineas: ["MÁS PERNOS", "«POR SI ACASO»", "NO ES CRITERIO"], pie: "COMENTA ACERO" },
  "acero-h2-org": { lineas: ["¿MODELAS ACERO", "Y OTRO TE HACE", "EL CÁLCULO?"], pie: "COMENTA ACERO" },
  "acero-2-org": { lineas: ["NAVES · UNIONES", "VIVIENDAS…", "DISEÑADAS POR TI"], pie: "COMENTA ACERO" },
  "acero-3-org": { lineas: ["MODELASTE", "LA NAVE COMPLETA", "¿Y LAS UNIONES?"], pie: "COMENTA ACERO" },
};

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
    { img: REVIT, label: "REVIT" }, { img: ROBOT, label: "ROBOT", word: "^ROBOESTRU" }, { img: "pro/c-advance.jpg", label: "ADVANCE STEEL", word: "^STEEL$", full: true }] },
  { kind: "photos", word: "^NAVES$", off: -0.15, dur: 1.4, imgs: ["pro/clase-robot.jpg", "pro/clase-advance.jpg", "pro/c-robot.jpg"], small: "lo que vas a calcular tú", title: "NAVES · VIVIENDAS|UNIONES" },
  { kind: "check", word: "^VIVIENDAS$", off: -0.1, dur: 3.2, title: "LO QUE VAS A CALCULAR TÚ", items: [
    { t: "NAVES INDUSTRIALES" }, { t: "VIVIENDAS", word: "^VIVIENDAS$" },
    { t: "EDIFICACIONES", word: "^EDIFICACIONES$" }, { t: "UNIONES", word: "^UNIONES$" }] },
  { kind: "card", word: "^225$", off: -0.05, dur: 2.4, small: "todo por", big: "$225|CON TUTOR IA" },
  { kind: "photos", word: "^CERTIFICACIÓN$", off: -0.05, dur: 2.0, imgs: ["pro/cert-autodesk.jpg"], small: "vas a obtener la", title: "CERTIFICACIÓN|AUTODESK" },
  { kind: "logos", word: "^REVIT$", nth: 2, off: -0.1, dur: 3.0, title: "TODO EL SECTOR AEC", items: [
    { img: REVIT, label: "REVIT" }, { img: ROBOT, label: "ROBOT", word: "^ROBOESTRU", nth: 2 }, { img: "pro/c-advance.jpg", label: "ADVANCE STEEL", word: "^STEEL$", nth: 2, full: true }, { img: "pro/autodesk-training.png", label: "AUTODESK" }] },
];
const ACERO_ORG_FX = ACERO_FX.filter((x) => !(x.kind === "card" && String((x as any).big ?? "").includes("$")));
const ACERO: ProCfg = { fix: { "guía": "IA", "Advan": "Advance", "AdBank": "Advance", "Outbound": "Advance" }, merge: [[["Roboestrutura", "de", "análisis"], "Robot Structural Analysis"], [["Roboestructura", "de", "análisis"], "Robot Structural Analysis"]], fx: ACERO_FX, tag: "ESPECIALIZACIÓN EN ACERO" };

const ROBOTCFG: ProCfg = { tag: "ROBOT · ACERO", fix: { "robo": "Robot", "0": "ACERO", "cero": "ACERO", "realizo": "realizo" }, merge: [[["hacerla", "sin", "cosas"], "hacer estas cosas"]], fx: [
  { kind: "logos", word: "^SECCIÓN$", dur: 2.2, title: "ROBOT STRUCTURAL ANALYSIS", items: [{ img: ROBOT, label: "ROBOT" }] },
  { kind: "card", word: "^INERCIA$", off: 0.3, dur: 1.1, small: "¿cambiarla por una sección de", big: "MAYOR|INERCIA?" },
  { kind: "check", word: "^VERIFICAR$", dur: 13.6, title: "ANTES DE CAMBIAR EL PERFIL, REVISA", items: [
    { t: "LONGITUD DE PANDEO", word: "^PANDEO$" }, { t: "DISTRIBUCIÓN DE PERFILES", word: "^DISTRIBUCIÓN$" }, { t: "MATERIALES, PERFILES Y CARGAS", word: "^CARGAS$" }] },
  { kind: "photos", word: "^MODELO$", off: -0.1, dur: 1.4, imgs: ["pro/clase-robot.jpg", "pro/c-robot.jpg"], small: "revisa que", title: "TU MODELO|ESTÉ BIEN EJECUTADO" },
] };
const REVITBIM: ProCfg = { tag: "REVIT ≠ BIM", fix: { "TestNivel": "TEST", "Modela": "Modelas" }, merge: [[["Modelas", "es", "increíble"], "Modelas increíble"], [["modelo", "es", "increíble"], "modelas increíble"]], fx: [
  { kind: "logos", word: "^REVIT$", dur: 2.6, title: "REVIT ES UN PROGRAMA…", items: [{ img: REVIT, label: "REVIT" }, { label: "BIM", word: "^BIM$" }] },
  { kind: "check", word: "^PARÁMETROS$", off: -0.1, dur: 2.9, title: "LO QUE LO CONVIERTE EN BIM", items: [
    { t: "PARÁMETROS", word: "^PARÁMETROS$" }, { t: "INFORMACIÓN", word: "^INFORMACIÓN$", nth: 2 }, { t: "NIVEL DE DETALLE", word: "^DETALLE$" }] },
  { kind: "card", word: "^REALMENTE$", off: 0.1, dur: 1.2, small: "eso es", big: "REALMENTE|BIM" },
  { kind: "logos", word: "^COORDINATOR$", off: -0.3, dur: 2.0, title: "DE BIM COORDINATOR A BIM MANAGER", items: [{ label: "BIM COORD." }, { label: "BIM MANAGER", word: "^MANAGER$" }] },
] };
const ENE: ProCfg = { tag: "ESPECIALIZACIÓN EN ACERO", fix: { "guía": "IA" }, merge: [[["24", "-7"], "24/7"], [["de", "Mario"], "TEMARIO"], [["a", "cero"], "Acero"]], fx: [
  { kind: "card", word: "^ONLINE$", off: -0.3, dur: 1.3, small: "a tu ritmo", big: "100 %|ONLINE" },
  { kind: "logos", word: "^DISEÑAR$", off: -0.1, dur: 3.0, title: "DISEÑAR · CALCULAR · MODELAR", items: [{ img: ROBOT, label: "ROBOT" }, { img: REVIT, label: "REVIT", word: "^CALCULAR$" }, { img: "pro/c-advance.jpg", label: "ADVANCE STEEL", word: "^MODELAR$", full: true }] },
  { kind: "card", word: "^24$", off: -0.1, dur: 1.6, small: "tutor de IA", big: "24/7|CONTIGO" },
  { kind: "card", word: "^2027$", off: 0.3, dur: 1.2, small: "en diciembre de", big: "2027…|¿LO MISMO?", tone: "cream" },
] };
export const PRO: Record<string, ProCfg> = {
  // Historias: cuadro 1 de la historia (selfie de Gabriel), título arriba en caja azul con borde naranja, sin cierre.
  "h1210": { tag: "MÁSTER BIM + IA", historia: ["NO TE FALTA REVIT…", "TE FALTA OTRA COSA"], fix: { "incluye": "incluyen" }, fx: [] },
  "h1217": { tag: "DIPLOMADO DE CÁLCULO", historia: ["¿CUÁNTAS VECES TE DEVOLVIERON", "UN CÁLCULO QUE ESTABA BIEN?"], fix: { "volvieron?": "devolvieron?", "volvieron": "devolvieron" }, fx: [] },
  "h0105": { tag: "MÁSTER BIM + IA", historia: ["EN 2027 DEJA DE SER", "EL QUE MODELA"], fix: { "el": "el" }, fx: [] },
  "robot-a": ROBOTCFG, "robot-b": ROBOTCFG, "revit-a": REVITBIM, "revit-b": REVITBIM, "ene-a": ENE, "ene-b": ENE,
  "master-1": MASTER, "master-2": MASTER, "master-3": MASTER, "master-4": MASTER, "master-5": MASTER,
  "acero-1": ACERO, "acero-2": ACERO, "acero-3": ACERO, "acero-h2": ACERO,
  "acero-1-org": { ...ACERO, fx: ACERO_ORG_FX }, "acero-2-org": { ...ACERO, fx: ACERO_ORG_FX }, "acero-3-org": { ...ACERO, fx: ACERO_ORG_FX }, "acero-h2-org": { ...ACERO, fx: ACERO_ORG_FX },
};
