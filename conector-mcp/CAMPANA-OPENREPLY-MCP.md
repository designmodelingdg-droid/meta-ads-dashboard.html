# Campaña de OpenReply «MCP» · texto para el visto bueno de Dayana

**Estado (1-dic-2026):** texto aprobado (Dayana no pidió cambios). **No está creada.** Camino B: la landing es `https://mcp.dgdesignmodeling.com/conector` (Vercel, formulario propio que crea el contacto en GHL por API; ya no hay página en `funnel.dgdesignmodeling.com`). La landing da 200, pero el formulario responde «todavía no está activo» hasta que Dayana pegue `GHL_TOKEN` en Vercel. Se crea **apagada** cuando el formulario funcione de punta a punta; la enciende la sesión principal cuando salga la pieza «Comenta MCP». Sigue la plantilla de la casa
(`scripts/openreply_campanas_config.json`): exigir seguir, pregunta con dos
respuestas tocables y las 5 respuestas públicas. Botones y respuestas de 20
caracteres como máximo. Sin precios.

**Se crea solo cuando:** el servidor responda en `https://mcp.dgdesignmodeling.com/mcp`
y la landing dé 200 (ver `GUIA-MONTAJE.md`, Paso 0). Comprobado el 1-dic-2026:
ninguna campaña de OpenReply escucha hoy la palabra MCP
(`matriz-viral/fuentes/openreply/campanas.json`).

| Campo | Valor |
|---|---|
| Nombre | `MCP · Conector de guías para tu IA (dic-2026)` |
| Palabra | `MCP` |
| Variantes | `MPC` |
| Coincidencia | palabra completa (no parcial) |
| Publicación | la del reel o post que pida «Comenta MCP» (o «cualquier publicación», si Dayana lo prefiere; entonces dispararía también en posts viejos donde alguien escriba MCP) |
| Disparar también por DM | Sí, si la historia pide responder MCP |
| Exigir seguir | Sí |
| Enlace (con medición de clics) | `https://mcp.dgdesignmodeling.com/conector` |
| Botón | `Quiero el conector` (18) |

**Mensaje de «sígueme»**

> ¡Hola {username}! 👋 Antes de mandarte el conector de guías para tu IA, sígueme en @design_modeling_dg. Toca el botón cuando ya me sigas y te lo envío al instante.

Botón: `Ya te sigo ✅` · Si no sigue todavía: «Veo que aún no me sigues 👀 Sígueme y vuelve aquí, toma dos segundos.» (los de la casa)

**Mensaje directo**

> ¡Listo {username}! 🙌 Aquí tienes el conector de Design Modeling Academy: 20 guías de cálculo, BIM y planos para tu Claude o ChatGPT. Llena el formulario y en la página siguiente te damos la dirección y los pasos para pegarla. Tu agente arma el borrador y te ayuda a revisar; el plano lo firmas tú. {link}

**Pregunta y respuestas tocables**

> Cuéntame: ¿hoy usas más Claude o ChatGPT para tu trabajo? 🤖

`Uso Claude` (10) · `Uso ChatGPT` (11)

**Las 5 respuestas públicas** (las de la configuración de la casa)

1. ¡Te lo mandé por DM! 📩 Revisa tus mensajes.
2. Listo 🙌 Ya está en tu bandeja.
3. Te escribí por privado con el acceso ✅
4. ¡Ahí va! Mira tus DM 📩
5. Enviado 📨 Si no lo ves, revisa solicitudes de mensajes.

> **Para decidir:** la regla del agente dice que la respuesta pública lleve
> siempre el enlace, como red de seguridad si el DM falla. Las 5 de la casa no lo
> llevan. Si Dayana quiere seguir la regla en esta campaña, la variante sería:
> «¡Te lo mandé por DM! 📩 Si no llega: mcp.dgdesignmodeling.com/conector».

**Por qué esa pregunta:** dice qué pasos va a necesitar la persona (en ChatGPT
el conector solo está en Pro, Business y Enterprise o Edu, y en la web), así el
bot de Patricio o quien conteste sabe si ofrecer la ruta de Claude.

**Para añadirla a la configuración automática** (cuando Dayana dé el visto
bueno), el bloque para `scripts/openreply_campanas_config.json` → `palabras`:

```json
"MCP": {
  "variantes": ["MPC"],
  "recurso": "Conector MCP de guías para tu IA",
  "enlace": "https://mcp.dgdesignmodeling.com/conector",
  "boton": "Quiero el conector",
  "dm": "¡Listo {username}! 🙌 Aquí tienes el conector de Design Modeling Academy: 20 guías de cálculo, BIM y planos para tu Claude o ChatGPT. Llena el formulario y en la página siguiente te damos la dirección y los pasos para pegarla. Tu agente arma el borrador y te ayuda a revisar; el plano lo firmas tú. {link}",
  "seguir": "¡Hola {username}! 👋 Antes de mandarte el conector de guías para tu IA, sígueme en @design_modeling_dg. Toca el botón cuando ya me sigas y te lo envío al instante.",
  "pregunta": "Cuéntame: ¿hoy usas más Claude o ChatGPT para tu trabajo? 🤖",
  "respuestas": ["Uso Claude", "Uso ChatGPT"]
}
```

No lo añadí al archivo: la configuración automática crea la campaña sola al
detectar el CTA, y eso no debe pasar antes del visto bueno y del Paso 0.
