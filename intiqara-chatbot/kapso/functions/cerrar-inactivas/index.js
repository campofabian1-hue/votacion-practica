// Cierra conversaciones de WhatsApp inactivas para que el bot vuelva a atender a ese cliente.
// IntiQara (adaptado del patrón validado en La Huerta).
// La llama Kapso con el webhook whatsapp.conversation.inactive a los 8 minutos sin mensajes
// (function pública, firmada con WEBHOOK_SECRET).
//   - Handoff, sin ejecución activa o esperando respuesta del cliente: se cierra a los 8 minutos.
//   - El bot está respondiendo (running): no se toca.
//
// Secretos: KAPSO_API_KEY (Platform API del proyecto) y WEBHOOK_SECRET (el secret_key de los webhooks).

const KAPSO_BASE = "https://api.kapso.ai/platform/v1";
const WORKFLOW_ID = "__WORKFLOW_ID__"; // lo reemplaza deploy.py con el workflow de IntiQara
const MINUTOS_TRAS_HANDOFF = 8;
const MINUTOS_PEDIDO_EN_CURSO = 8;

async function hmacHex(secreto, datos) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(secreto), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const firma = await crypto.subtle.sign("HMAC", key, enc.encode(datos));
  return [...new Uint8Array(firma)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

// Comparación de tiempo constante para no filtrar la firma esperada.
function iguales(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function estadoDelBot(env, conversationId) {
  const url = new URL(`${KAPSO_BASE}/workflows/${WORKFLOW_ID}/executions`);
  url.searchParams.set("whatsapp_conversation_id", conversationId);
  url.searchParams.set("limit", "10");
  const resp = await fetch(url, { headers: { "X-API-Key": env.KAPSO_API_KEY, Accept: "application/json" } });
  if (!resp.ok) throw new Error(`executions_${resp.status}`);
  const { data = [] } = await resp.json();
  const activa = data.find((e) => ["running", "waiting", "handoff"].includes(e.status));
  return activa ? activa.status : "sin_ejecucion_activa";
}

async function cerrar(env, conversationId) {
  const resp = await fetch(`${KAPSO_BASE}/whatsapp/conversations/${conversationId}`, {
    method: "PATCH",
    headers: { "X-API-Key": env.KAPSO_API_KEY, "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ whatsapp_conversation: { status: "ended" } })
  });
  return resp.ok;
}

function umbralPara(estado) {
  if (estado === "handoff" || estado === "sin_ejecucion_activa") return MINUTOS_TRAS_HANDOFF;
  if (estado === "waiting") return MINUTOS_PEDIDO_EN_CURSO;
  return Infinity;
}

async function handler(request, env) {
  if (!env.KAPSO_API_KEY || !env.WEBHOOK_SECRET) {
    return Response.json({ error: "missing_secrets" }, { status: 500 });
  }

  const raw = await request.text();
  const firma = (request.headers.get("x-webhook-signature") || "").replace(/^sha256=/, "");
  if (!firma || !iguales(await hmacHex(env.WEBHOOK_SECRET, raw), firma)) {
    return Response.json({ error: "firma_invalida", firma_recibida: Boolean(firma) }, { status: 401 });
  }

  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return Response.json({ error: "json_invalido" }, { status: 400 });
  }

  const eventos = Array.isArray(body.data) ? body.data : [body];
  const resultados = [];
  for (const ev of eventos) {
    const conv = ev.conversation || {};
    const minutos = Number(ev.inactivity?.minutes) || 0;
    if (!conv.id || conv.status === "ended") {
      resultados.push({ id: conv.id || null, accion: "omitida" });
      continue;
    }
    try {
      const estado = await estadoDelBot(env, conv.id);
      if (minutos >= umbralPara(estado)) {
        const ok = await cerrar(env, conv.id);
        resultados.push({ id: conv.id, estado, minutos, accion: ok ? "cerrada" : "error_al_cerrar" });
      } else {
        resultados.push({ id: conv.id, estado, minutos, accion: "sigue_abierta" });
      }
    } catch (err) {
      resultados.push({ id: conv.id, minutos, accion: "error", detalle: String(err).slice(0, 200) });
    }
  }
  return Response.json({ ok: true, resultados });
}
