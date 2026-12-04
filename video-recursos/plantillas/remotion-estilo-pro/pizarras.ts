// Láminas de la pizarra explicativa por reel orgánico. Cada elemento aparece en la palabra («at», regex sobre la palabra en MAYÚSCULAS).
// Coordenadas sobre la pizarra de 1080×960; nada de texto por debajo de y≈880 (lo tapa la costura).
import type { Lamina, Pt } from "./Pizarra";

const CU = "#D78631", NAVY = "#0D1E3A", RED = "#E5252A", GRIS = "#8A8371";
const circ = (cx: number, cy: number, r: number, n = 28): Pt[] => Array.from({ length: n + 1 }, (_, i) => [cx + r * Math.cos((i / n) * Math.PI * 2), cy + r * Math.sin((i / n) * Math.PI * 2)] as Pt);
// perfil I (sección transversal): ancho b, alto h, ala tf, alma tw
const perfilI = (cx: number, cy: number, b: number, h: number, tf: number, tw: number): Pt[] => {
  const x0 = cx - b / 2, x1 = cx + b / 2, y0 = cy - h / 2, y1 = cy + h / 2, a0 = cx - tw / 2, a1 = cx + tw / 2;
  return [[x0, y0], [x1, y0], [x1, y0 + tf], [a1, y0 + tf], [a1, y1 - tf], [x1, y1 - tf], [x1, y1], [x0, y1], [x0, y1 - tf], [a0, y1 - tf], [a0, y0 + tf], [x0, y0 + tf], [x0, y0]];
};
// columna articulada-articulada pandeada: media onda senoidal (K = 1), máximo desplazamiento a media altura
const pandeo = (x: number, yTop: number, yBot: number, amp: number): Pt[] => Array.from({ length: 21 }, (_, i) => { const y = yTop + ((yBot - yTop) * i) / 20; return [x + amp * Math.sin((Math.PI * i) / 20), y] as Pt; });

export const PIZARRAS: Record<string, { fin: string; lams: Lamina[] }> = {
  robot: {
    fin: "^CUÁL$",
    lams: [
      { desde: "^(COLOR|COSAS)$", titulo: "RATIO DEMANDA / CAPACIDAD", els: [
        { k: "bar", x: 150, y: 330, w: 780, h: 90, val: 1.4, max: 1.6, lim: 1.0, dl: 0.05 },
        { k: "txt", x: 150, y: 440, t: "0", size: 44, color: GRIS },
        { k: "txt", x: 637, y: 450, w: 300, align: "center", t: "1,00 = LÍMITE", size: 46, color: NAVY, dl: 0.5 },
        { k: "txt", x: 600, y: 238, t: "D/C = 1,40", size: 76, color: RED, dl: 0.9 },
        { k: "loop", cx: 832, cy: 375, rx: 95, ry: 75, dl: 1.1 },
        { k: "txt", x: 540, y: 600, w: 960, align: "center", t: "¿Y AHORA QUÉ HAGO?", size: 84, color: NAVY, at: "^SOLUCIONARLO$" },
      ] },
      { desde: "^ALUMNO$", titulo: "EL PRIMER IMPULSO", els: [
        { k: "path", pts: perfilI(270, 470, 130, 170, 20, 14), w: 6, fill: "#D9D3C2", at: "^SECCIÓN$" },
        { k: "txt", x: 270, y: 590, w: 360, align: "center", t: "SECCIÓN ACTUAL", size: 46, at: "^SECCIÓN$" },
        { k: "arrow", a: [390, 470], b: [590, 470], at: "^CAMBIAR$", color: CU, w: 8 },
        { k: "path", pts: perfilI(790, 470, 220, 300, 30, 20), w: 6, fill: "#F0C79A", at: "^MAYOR$" },
        { k: "txt", x: 790, y: 650, w: 360, align: "center", t: "MÁS INERCIA", size: 56, color: CU, at: "^INERCIA$" },
        { k: "loop", cx: 490, cy: 470, rx: 130, ry: 70, at: "^ANTES$" },
        { k: "txt", x: 540, y: 760, w: 960, align: "center", t: "¿ANTES DE ESO… QUÉ REVISAS?", size: 64, color: RED, at: "^ANTES$" },
      ] },
      { desde: "^LONGITUD$", titulo: "1 · LONGITUD DE PANDEO", els: [
        { k: "arrow", a: [420, 190], b: [420, 280], color: RED, w: 8, dl: 0.05 },
        { k: "txt", x: 440, y: 190, t: "P", size: 58, color: RED, dl: 0.1 },
        { k: "path", pts: [[380, 240], [420, 290], [460, 240], [380, 240]], w: 5, dl: 0.1 },
        { k: "path", pts: [[380, 880], [420, 830], [460, 880], [380, 880]], w: 5, dl: 0.1 },
        { k: "path", pts: [[420, 290], [420, 830]], dash: true, color: GRIS, w: 4, dl: 0.15 },
        { k: "path", pts: pandeo(420, 290, 830, 80), w: 8, d: 0.6, at: "^PANDEO$" },
        { k: "path", pts: [[300, 290], [300, 830]], w: 3, color: NAVY, dl: 0.3 },
        { k: "txt", x: 262, y: 530, t: "L", size: 56, color: NAVY, dl: 0.35 },
        { k: "txt", x: 600, y: 420, t: "LK = K · L", size: 96, color: NAVY, at: "^PANDEO$", dl: 0.3 },
        { k: "txt", x: 600, y: 540, t: "articulada en los dos extremos\nK = 1", size: 34, font: "m", color: GRIS, w: 440, at: "^PANDEO$", dl: 0.7 },
      ] },
      { desde: "^DISTRIBUCIÓN$", titulo: "2 · DISTRIBUCIÓN DE PERFILES", els: [
        { k: "path", pts: [[160, 860], [920, 860]], w: 4, color: GRIS, dl: 0.05 },
        { k: "path", pts: [[260, 860], [260, 420]], w: 9, dl: 0.1 },
        { k: "path", pts: [[820, 860], [820, 420]], w: 9, dl: 0.2 },
        { k: "path", pts: [[260, 420], [540, 300], [820, 420]], w: 9, dl: 0.3 },
        { k: "txt", x: 90, y: 600, t: "COLUMNA", size: 46, color: NAVY, w: 170, dl: 0.5 },
        { k: "txt", x: 300, y: 280, t: "VIGA", size: 46, color: NAVY, w: 160, dl: 0.6 },
        { k: "loop", cx: 400, cy: 360, rx: 120, ry: 60, at: "^PERFILES$" },
        { k: "txt", x: 540, y: 560, w: 520, align: "center", t: "¿CADA PERFIL\nDONDE DEBE IR?", size: 66, color: RED, at: "^USANDO$" },
      ] },
      { desde: "^MODELANDO$", titulo: "3 · LO QUE MODELASTE", els: [
        { k: "check", x: 200, y: 280, t: "MATERIALES", ok: true, at: "^MATERIALES$" },
        { k: "check", x: 200, y: 420, t: "PROPIEDADES DE LOS PERFILES", ok: true, at: "^PERFILES$" },
        { k: "check", x: 200, y: 560, t: "CARGAS", ok: true, at: "^CARGAS$" },
        { k: "txt", x: 540, y: 720, w: 960, align: "center", t: "¿ESTÁ BIEN DEFINIDO?", size: 72, color: NAVY, at: "^DECIR$" },
      ] },
      { desde: "^REVISAR$", impacto: "REVISA\nTU MODELO", dur: 2.0 },
    ],
  },
  revit: {
    fin: "^QUIERES$",
    lams: [
      { desde: "^PROGRAMA$", titulo: "REVIT ≠ BIM", els: [
        { k: "img", src: "pro/revit-ico.png", x: 110, y: 300, w: 230, h: 230, label: "UN PROGRAMA", at: "^PROGRAMA$" },
        { k: "txt", x: 380, y: 330, t: "+", size: 160, color: NAVY, at: "^INGRESAS$" },
        { k: "rect", x: 480, y: 340, w: 300, h: 160, color: NAVY, fill: "#FFFFFF", at: "^INFORMACIÓN$" },
        { k: "txt", x: 630, y: 395, w: 300, align: "center", t: "INFORMACIÓN", size: 56, color: NAVY, at: "^INFORMACIÓN$" },
        { k: "txt", x: 800, y: 330, t: "= BIM", size: 160, color: CU, at: "^INFORMACIÓN$", dl: 0.5 },
        { k: "txt", x: 540, y: 640, w: 960, align: "center", t: "Revit modela. BIM es lo que el modelo SABE.", size: 38, font: "m", color: GRIS, at: "^NECESITA$" },
      ] },
      { desde: "^ESPECIALISTA$", titulo: "CADA ROL, SU INFORMACIÓN", els: [
        { k: "rect", x: 390, y: 450, w: 300, h: 150, color: NAVY, fill: "#FFFFFF", dl: 0.05 },
        { k: "txt", x: 540, y: 495, w: 300, align: "center", t: "MODELO", size: 64, color: NAVY, dl: 0.1 },
        { k: "rect", x: 50, y: 250, w: 330, h: 100, color: CU, fill: "#FBE7D2", dl: 0.3 },
        { k: "txt", x: 215, y: 278, w: 330, align: "center", t: "ARQUITECTURA", size: 50, dl: 0.35 },
        { k: "arrow", a: [300, 355], b: [420, 450], color: CU, dl: 0.45 },
        { k: "rect", x: 700, y: 250, w: 330, h: 100, color: CU, fill: "#FBE7D2", dl: 0.6 },
        { k: "txt", x: 865, y: 278, w: 330, align: "center", t: "ESTRUCTURAS", size: 50, dl: 0.65 },
        { k: "arrow", a: [780, 355], b: [660, 450], color: CU, dl: 0.75 },
        { k: "rect", x: 50, y: 700, w: 330, h: 100, color: CU, fill: "#FBE7D2", at: "^ROL$" },
        { k: "txt", x: 215, y: 728, w: 330, align: "center", t: "INSTALACIONES", size: 50, at: "^ROL$" },
        { k: "arrow", a: [300, 695], b: [420, 600], color: CU, at: "^ROL$" },
        { k: "rect", x: 700, y: 700, w: 330, h: 100, color: CU, fill: "#FBE7D2", at: "^PROFESIONAL$" },
        { k: "txt", x: 865, y: 728, w: 330, align: "center", t: "COORDINACIÓN", size: 50, at: "^PROFESIONAL$" },
        { k: "arrow", a: [780, 695], b: [660, 600], color: CU, at: "^PROFESIONAL$" },
      ] },
      { desde: "^PARÁMETROS$", titulo: "¿QUÉ LE PIDES AL MODELO?", els: [
        { k: "check", x: 200, y: 260, t: "QUÉ PARÁMETROS", ok: true, at: "^PARÁMETROS$" },
        { k: "check", x: 200, y: 390, t: "QUÉ INFORMACIÓN", ok: true, at: "^INFORMACIÓN$" },
        { k: "check", x: 200, y: 520, t: "QUÉ NIVEL DE DETALLE", ok: true, at: "^NIVEL$" },
        ...[100, 200, 300, 400, 500].flatMap((n, i) => [
          { k: "rect" as const, x: 130 + i * 168, y: 690, w: 140, h: 100, color: i === 2 ? CU : NAVY, fill: i === 2 ? "#FBE7D2" : "#FFFFFF", at: "^DETALLE$", dl: 0.08 * i },
          { k: "txt" as const, x: 200 + i * 168, y: 705, w: 140, align: "center" as const, t: `LOD\n${n}`, size: 36, color: NAVY, at: "^DETALLE$", dl: 0.08 * i + 0.05 },
        ]),
      ] },
      { desde: "^REALMENTE$", impacto: "ESO ES\nBIM", dur: 1.2 },
      { desde: "INCREÍBLE", titulo: "MODELAR NO ES COORDINAR", els: [
        { k: "check", x: 200, y: 290, t: "MODELO IMPECABLE", ok: true, dl: 0.1 },
        { k: "check", x: 200, y: 440, t: "LA INFORMACIÓN QUE SE NECESITA", ok: false, at: "^INFORMACIÓN$", size: 52 },
        { k: "check", x: 200, y: 590, t: "TE SIENTAN A COORDINAR", ok: false, at: "^COORDINAR$" },
      ] },
      { desde: "^CONOCIMIENTO$", titulo: "EL CAMINO", els: [
        { k: "path", pts: [[120, 860], [120, 720], [380, 720], [380, 580], [640, 580], [640, 440], [920, 440]], w: 8, d: 0.7, dl: 0.05 },
        { k: "txt", x: 135, y: 640, t: "MODELADOR", size: 56, color: NAVY, dl: 0.3, w: 260 },
        { k: "txt", x: 392, y: 455, t: "BIM\nCOORDINATOR", size: 50, color: NAVY, at: "^COORDINATOR$", w: 320 },
        { k: "txt", x: 655, y: 310, t: "BIM\nMANAGER", size: 66, color: CU, at: "^MANAGER$", w: 360 },
        { k: "arrow", a: [190, 560], b: [560, 300], color: CU, w: 8, at: "^ESCALAR$" },
      ] },
    ],
  },
  acero: {
    fin: "^TOCA$",
    lams: [
      { desde: "^MUCHOS$", titulo: "MODELAR ≠ DISEÑAR", els: [
        { k: "path", pts: [[540, 250], [540, 640]], w: 3, color: GRIS, dl: 0.05 },
        { k: "img", src: "pro/revit-ico.png", x: 150, y: 240, w: 190, h: 190, label: "REVIT", at: "^REVIT$" },
        { k: "txt", x: 245, y: 500, w: 420, align: "center", t: "MUCHOS\nMODELAN", size: 76, color: NAVY, at: "^MODELAN$" },
        { k: "img", src: "pro/robot-ico.png", x: 585, y: 240, w: 170, h: 170, label: "ROBOT", at: "^ROBOT" },
        { k: "img", src: "pro/c-advance.jpg", x: 820, y: 240, w: 170, h: 170, label: "ADVANCE STEEL", at: "^STEEL$" },
        { k: "txt", x: 790, y: 500, w: 420, align: "center", t: "POCOS\nDISEÑAN", size: 76, color: CU, at: "^POCOS$" },
        { k: "loop", cx: 790, cy: 545, rx: 200, ry: 120, at: "^DISEÑAR$" },
        { k: "txt", x: 540, y: 730, w: 960, align: "center", t: "Modelar en Revit no es calcular la estructura.", size: 36, font: "m", color: GRIS, at: "^ESTRUCTURAS$" },
      ] },
      { desde: "^LIBERTAD$", titulo: "LIBERTAD PROFESIONAL", els: [
        { k: "path", pts: circ(260, 360, 55), w: 7, color: CU, dl: 0.05 },
        { k: "path", pts: [[260, 415], [260, 590]], w: 7, dl: 0.15 },
        { k: "path", pts: [[180, 480], [340, 480]], w: 7, dl: 0.2 },
        { k: "path", pts: [[260, 590], [200, 710], [260, 590], [320, 710]], w: 7, dl: 0.25 },
        { k: "txt", x: 260, y: 735, w: 240, align: "center", t: "TÚ", size: 80, color: CU, dl: 0.35 },
        { k: "arrow", a: [380, 470], b: [620, 470], color: GRIS, w: 7, at: "^DEPENDER$" },
        { k: "rect", x: 640, y: 380, w: 360, h: 180, color: GRIS, fill: "#FFFFFF", at: "^DEPENDER$" },
        { k: "txt", x: 820, y: 420, w: 360, align: "center", t: "OTRO\nCALCULISTA", size: 52, color: GRIS, at: "^DEPENDER$" },
        { k: "path", pts: [[660, 395], [985, 545]], w: 10, color: RED, at: "^OTROS$" },
        { k: "path", pts: [[985, 395], [660, 545]], w: 10, color: RED, at: "^OTROS$", dl: 0.12 },
        { k: "txt", x: 820, y: 620, w: 420, align: "center", t: "TU CÁLCULO", size: 64, color: NAVY, at: "^PROFESIONALES$" },
      ] },
      { desde: "^CALCULAR$", titulo: "LO QUE VAS A CALCULAR TÚ", els: [
        { k: "path", pts: [[520, 640], [1020, 640]], w: 4, color: GRIS, dl: 0.05 },
        { k: "path", pts: [[570, 640], [570, 430], [780, 300], [990, 430], [990, 640]], w: 8, d: 0.6, at: "^NAVES?$" },
        { k: "check", x: 70, y: 250, t: "NAVES INDUSTRIALES", ok: true, size: 50, at: "^NAVES?$" },
        { k: "check", x: 70, y: 370, t: "VIVIENDAS", ok: true, size: 50, at: "^VIVIENDAS$" },
        { k: "check", x: 70, y: 490, t: "EDIFICACIONES", ok: true, size: 50, at: "^EDIFICACIONES$" },
        { k: "check", x: 70, y: 610, t: "UNIONES", ok: true, size: 50, at: "^UNIONES$" },
        { k: "rect", x: 548, y: 408, w: 44, h: 44, color: CU, fill: "#F0C79A", at: "^UNIONES$" },
        { k: "loop", cx: 570, cy: 430, rx: 70, ry: 60, at: "^UNIONES$", dl: 0.2 },
        { k: "txt", x: 780, y: 690, w: 520, align: "center", t: "+ MUCHO MÁS", size: 64, color: CU, at: "^MÁS$" },
      ] },
      { desde: "^CERTIFICACIÓN$", titulo: "CERTIFICACIÓN INTERNACIONAL", els: [
        { k: "img", src: "pro/cert-autodesk.jpg", x: 70, y: 250, w: 420, h: 300, label: "CERTIFICACIÓN AUTODESK", at: "^CERTIFICACIÓN$" },
        { k: "txt", x: 790, y: 245, w: 440, align: "center", t: "TODO EL SECTOR AEC", size: 54, color: NAVY, at: "^AEC$" },
        { k: "rect", x: 580, y: 320, w: 420, h: 100, color: CU, fill: "#FBE7D2", at: "^REVIT$" },
        { k: "txt", x: 790, y: 348, w: 420, align: "center", t: "REVIT", size: 56, at: "^REVIT$" },
        { k: "rect", x: 580, y: 450, w: 420, h: 100, color: CU, fill: "#FBE7D2", at: "^ROBOT" },
        { k: "txt", x: 790, y: 478, w: 420, align: "center", t: "ROBOT STRUCTURAL", size: 56, at: "^ROBOT" },
        { k: "rect", x: 580, y: 580, w: 420, h: 100, color: CU, fill: "#FBE7D2", at: "^STEEL$" },
        { k: "txt", x: 790, y: 608, w: 420, align: "center", t: "ADVANCE STEEL", size: 56, at: "^STEEL$" },
      ] },
    ],
  },
  ene: {
    fin: "^ASÍ$",
    lams: [
      { desde: "^EXCUSA$", titulo: "LAS EXCUSAS DE SIEMPRE", els: [
        { k: "check", x: 160, y: 290, t: "NO TENGO TIEMPO", ok: false, at: "^TIEMPO$" },
        { k: "check", x: 160, y: 440, t: "NO ME CUADRAN LOS HORARIOS", ok: false, at: "^HORARIOS$" },
        { k: "check", x: 160, y: 590, t: "NO PUEDO VER LAS CLASES", ok: false, at: "^CLASES$" },
      ] },
      { desde: "^METODOLOGÍA$", titulo: "LA SOLUCIÓN", els: [
        { k: "path", pts: circ(260, 520, 150), w: 7, d: 0.5, dl: 0.05 },
        { k: "path", pts: [[260, 520], [260, 410]], w: 8, dl: 0.4 },
        { k: "path", pts: [[260, 520], [345, 565]], w: 8, color: CU, dl: 0.5 },
        { k: "txt", x: 470, y: 380, t: "100 % ONLINE", size: 120, color: NAVY, at: "^ONLINE$", w: 600 },
        { k: "txt", x: 470, y: 520, t: "A TU RITMO", size: 120, color: CU, at: "^RITMO$", w: 600 },
      ] },
      { desde: "^DISEÑAR$", titulo: "DISEÑAR · CALCULAR · MODELAR", els: [
        { k: "img", src: "pro/robot-ico.png", x: 80, y: 290, w: 240, h: 240, label: "ROBOT", at: "^DISEÑAR$" },
        { k: "img", src: "pro/revit-ico.png", x: 420, y: 290, w: 240, h: 240, label: "REVIT", at: "^CALCULAR$" },
        { k: "img", src: "pro/c-advance.jpg", x: 760, y: 290, w: 240, h: 240, label: "ADVANCE STEEL", at: "^MODELAR$" },
        { k: "txt", x: 540, y: 690, w: 960, align: "center", t: "CUALQUIER ESTRUCTURA DE ACERO", size: 76, color: NAVY, at: "^CUALQUIER$" },
      ] },
      { desde: "^TUTOR$", titulo: "TUTOR DE IA", els: [
        { k: "rect", x: 140, y: 330, w: 220, h: 170, color: NAVY, fill: "#FFFFFF", dl: 0.05 },
        { k: "path", pts: circ(210, 405, 18, 14), w: 6, color: CU, dl: 0.2 },
        { k: "path", pts: circ(290, 405, 18, 14), w: 6, color: CU, dl: 0.25 },
        { k: "path", pts: [[250, 330], [250, 280]], w: 6, dl: 0.3 },
        { k: "path", pts: circ(250, 270, 12, 12), w: 6, color: RED, dl: 0.35 },
        { k: "rect", x: 160, y: 520, w: 180, h: 150, color: NAVY, dl: 0.4 },
        { k: "rect", x: 470, y: 300, w: 460, h: 110, color: GRIS, fill: "#FFFFFF", at: "^ACOMPAÑAR$" },
        { k: "txt", x: 700, y: 330, w: 460, align: "center", t: "TU PREGUNTA…", size: 50, color: GRIS, at: "^ACOMPAÑAR$" },
        { k: "rect", x: 520, y: 450, w: 460, h: 110, color: CU, fill: "#FBE7D2", at: "^ACOMPAÑAR$", dl: 0.4 },
        { k: "txt", x: 750, y: 480, w: 460, align: "center", t: "…RESPUESTA AL MOMENTO", size: 50, color: NAVY, at: "^ACOMPAÑAR$", dl: 0.45 },
        { k: "txt", x: 470, y: 620, t: "24/7", size: 190, color: CU, at: "^24", w: 560 },
      ] },
      { desde: "^2027$", impacto: "¿LO MISMO\nEN 2027?", dur: 2.1 },
    ],
  },
};
export const pizarraDe = (id: string) => id.startsWith("acero") && id.endsWith("-org") ? PIZARRAS.acero : id.startsWith("robot") ? PIZARRAS.robot : id.startsWith("revit") ? PIZARRAS.revit : id.startsWith("ene") ? PIZARRAS.ene : undefined;
