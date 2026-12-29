// /api/admin/*  — panel de la Concejalía: login, listado, CSV, justificantes, estado y borrado.
import {
  adminConfigured, allow, checkPassword, filesStore, ipHash, isAdmin, json,
  recordsStore, resetGuard, signToken, getDeadline,
} from "../lib/common.mjs";

/* ---------- utilidades CSV ---------- */
function csvCell(v) {
  let s = v == null ? "" : String(v);
  // Protección contra inyección de fórmulas al abrir el CSV en Excel
  if (/^[=@\t\r]/.test(s) || /^[+\-](?![\d\s]+$)/.test(s)) s = "'" + s;
  if (/[";\n\r]/.test(s)) s = '"' + s.replace(/"/g, '""') + '"';
  return s;
}

const fmtDate = (iso) =>
  new Intl.DateTimeFormat("es-ES", {
    timeZone: "Europe/Madrid",
    day: "2-digit", month: "2-digit", year: "numeric",
    hour: "2-digit", minute: "2-digit", hour12: false,
  }).format(new Date(iso)).replace(",", "");

const eur = (n) => Number(n).toFixed(2).replace(".", ",");

const COLUMNAS = [
  ["Referencia", (r) => r.ref],
  ["Fecha de envío", (r) => fmtDate(r.createdAt)],
  ["Nombre alumno/a", (r) => r.alumnoNombre],
  ["Apellidos alumno/a", (r) => r.alumnoApellidos],
  ["Disciplina", (r) => r.disciplina],
  ["Grupo / horario", (r) => r.grupo],
  ["Tarifa", (r) => (r.tarifa === "bonificada" ? "Bonificada" : "General")],
  ["Importe (€)", (r) => eur(r.importe)],
  ["Concepto", (r) => r.concepto],
  ["Padre/madre/tutor", (r) => r.tutor],
  ["Teléfono", (r) => r.telefono],
  ["Email", (r) => r.email],
  ["Observaciones", (r) => r.observaciones],
  ["Justificante (archivo)", (r) => r.justificante?.nombre],
  ["Pago verificado", (r) => (r.estado === "verificado" ? "Sí" : "No")],
];

function toCsv(rows) {
  const head = COLUMNAS.map((c) => csvCell(c[0])).join(";");
  const body = rows.map((r) => COLUMNAS.map((c) => csvCell(c[1](r))).join(";"));
  // BOM + ; como separador: Excel en español lo abre en columnas sin asistente
  return "\uFEFF" + [head, ...body].join("\r\n") + "\r\n";
}

/* ---------- lectura de registros ---------- */
async function loadAll() {
  const store = recordsStore();
  const { blobs } = await store.list();
  const out = [];
  for (let i = 0; i < blobs.length; i += 25) {
    const chunk = await Promise.all(
      blobs.slice(i, i + 25).map((b) => store.get(b.key, { type: "json" }).catch(() => null))
    );
    out.push(...chunk.filter(Boolean));
  }
  out.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  return out;
}

function applyFilters(rows, url) {
  const disc = url.searchParams.get("disciplina");
  const estado = url.searchParams.get("estado");
  return rows.filter(
    (r) => (!disc || r.disciplinaId === disc) && (!estado || r.estado === estado)
  );
}

const REF_RE = /^REN-[A-Z0-9]{6}$/;

export default async (req, context) => {
  if (!adminConfigured()) return json(503, { error: "not_configured" });

  const url = new URL(req.url);
  const route = url.pathname.replace(/^\/api\/admin\/?/, "").replace(/\/+$/, "");

  /* ----- Login ----- */
  if (route === "login") {
    if (req.method !== "POST") return json(405, { error: "method_not_allowed" });
    const key = "login:" + ipHash(req, context);
    if (!(await allow(key, 8, 15 * 60 * 1000))) return json(429, { error: "too_many" });
    let body = {};
    try { body = await req.json(); } catch { /* vacío */ }
    if (!checkPassword(body.password)) {
      await new Promise((r) => setTimeout(r, 700));
      return json(401, { error: "bad_password" });
    }
    await resetGuard(key);
    return json(200, { token: signToken(), expiresInHours: 8, deadline: getDeadline().toISOString() });
  }

  /* ----- Todo lo demás exige sesión ----- */
  if (!isAdmin(req)) return json(401, { error: "unauthorized" });

  if (route === "list" && req.method === "GET") {
    const rows = await loadAll();
    return json(200, { rows, deadline: getDeadline().toISOString() });
  }

  if (route === "csv" && req.method === "GET") {
    const rows = applyFilters(await loadAll(), url).reverse(); // orden cronológico
    const stamp = new Date().toISOString().slice(0, 10);
    return new Response(toCsv(rows), {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="renovaciones-EDM-${stamp}.csv"`,
        "Cache-Control": "no-store",
      },
    });
  }

  if (route.startsWith("file/") && req.method === "GET") {
    const ref = route.slice(5);
    if (!REF_RE.test(ref)) return json(400, { error: "bad_ref" });
    const res = await filesStore().getWithMetadata(ref, { type: "arrayBuffer" });
    if (!res) return json(404, { error: "not_found" });
    const { data, metadata } = res;
    return new Response(data, {
      status: 200,
      headers: {
        "Content-Type": metadata?.contentType || "application/octet-stream",
        "Content-Disposition": `inline; filename="${metadata?.filename || ref}"`,
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "no-store",
      },
    });
  }

  if (route === "estado" && req.method === "POST") {
    let body = {};
    try { body = await req.json(); } catch { /* vacío */ }
    if (!REF_RE.test(body.ref || "") || !["pendiente", "verificado"].includes(body.estado)) {
      return json(400, { error: "bad_request" });
    }
    const store = recordsStore();
    const rec = await store.get(body.ref, { type: "json" });
    if (!rec) return json(404, { error: "not_found" });
    rec.estado = body.estado;
    rec.estadoActualizado = new Date().toISOString();
    await store.setJSON(body.ref, rec);
    return json(200, { ok: true, record: rec });
  }

  if (route.startsWith("item/") && req.method === "DELETE") {
    const ref = route.slice(5);
    if (!REF_RE.test(ref)) return json(400, { error: "bad_ref" });
    await recordsStore().delete(ref);
    await filesStore().delete(ref);
    return json(200, { ok: true });
  }

  return json(404, { error: "not_found" });
};

export const config = { path: "/api/admin/*" };
