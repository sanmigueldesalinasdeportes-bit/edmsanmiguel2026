// POST /api/renovar  — recibe una renovación (2º pago) con su justificante.
import {
  CATALOGO, MAX_FILE_BYTES, allow, clean, filesStore, getDeadline, ipHash,
  json, newRef, recordsStore, sniffFile,
} from "../lib/common.mjs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?\d{9,15}$/;

export default async (req, context) => {
  if (req.method !== "POST") return json(405, { error: "method_not_allowed" });

  // 1) Plazo: el servidor es quien manda, no el reloj del visitante.
  if (Date.now() > getDeadline().getTime()) return json(410, { error: "closed" });

  // 2) Límite por IP (15 envíos/hora) para frenar abusos.
  if (!(await allow("renovar:" + ipHash(req, context), 15, 3600 * 1000))) {
    return json(429, { error: "too_many" });
  }

  let form;
  try {
    form = await req.formData();
  } catch {
    return json(400, { error: "bad_request" });
  }

  // 3) Campo trampa para bots: si viene relleno, fingimos éxito y no guardamos nada.
  if (clean(form.get("website")) !== "") return json(200, { ok: true, ref: "REN-000000" });

  // 4) Validación
  const fields = {};
  const errors = {};
  fields.alumnoNombre = clean(form.get("alumno_nombre"), 80);
  fields.alumnoApellidos = clean(form.get("alumno_apellidos"), 120);
  fields.tutor = clean(form.get("tutor_nombre"), 140);
  fields.telefono = clean(form.get("telefono"), 25).replace(/[\s.-]/g, "");
  fields.email = clean(form.get("email"), 160).toLowerCase();
  fields.observaciones = clean(form.get("observaciones"), 500);

  for (const k of ["alumnoNombre", "alumnoApellidos", "tutor"]) {
    if (fields[k].length < 2) errors[k] = "required";
  }
  if (!PHONE_RE.test(fields.telefono)) errors.telefono = "phone";
  if (!EMAIL_RE.test(fields.email)) errors.email = "email";

  const disciplinaId = clean(form.get("disciplina"), 20);
  const disc = CATALOGO[disciplinaId];
  if (!disc) errors.disciplina = "required";

  const grupo = clean(form.get("grupo"), 120);
  if (disc && !disc.grupos.includes(grupo)) errors.grupo = "required";

  const tarifa = clean(form.get("tarifa"), 20);
  if (!["general", "bonificada"].includes(tarifa)) errors.tarifa = "required";

  const ok = (v) => ["on", "true", "1", "si", "sí"].includes(clean(v, 10).toLowerCase());
  if (!ok(form.get("acepta_plazo"))) errors.aceptaPlazo = "required";
  if (!ok(form.get("acepta_datos"))) errors.aceptaDatos = "required";

  const file = form.get("justificante");
  let fileInfo = null;
  let fileBuf = null;
  if (!file || typeof file === "string" || !file.size) {
    errors.justificante = "required";
  } else if (file.size > MAX_FILE_BYTES) {
    errors.justificante = "too_big";
  } else {
    fileBuf = await file.arrayBuffer();
    fileInfo = sniffFile(fileBuf);
    if (!fileInfo) errors.justificante = "type";
  }

  if (Object.keys(errors).length) return json(422, { error: "validation", fields: errors });

  // 5) Guardado (importe calculado aquí, nunca fiado al navegador)
  const records = recordsStore();
  let ref = newRef();
  for (let i = 0; i < 5 && (await records.get(ref)); i++) ref = newRef();

  const safeName =
    clean(file.name, 80).replace(/[^A-Za-z0-9._-]/g, "_").replace(/_{2,}/g, "_") || "justificante." + fileInfo.ext;

  await filesStore().set(ref, fileBuf, {
    metadata: { filename: safeName, contentType: fileInfo.mime },
  });

  const record = {
    ref,
    createdAt: new Date().toISOString(),
    alumnoNombre: fields.alumnoNombre,
    alumnoApellidos: fields.alumnoApellidos,
    disciplinaId,
    disciplina: disc.nombre,
    grupo,
    tarifa,
    importe: disc[tarifa],
    concepto: "2º PAGO EDM " + disc.concepto,
    tutor: fields.tutor,
    telefono: fields.telefono,
    email: fields.email,
    observaciones: fields.observaciones,
    justificante: { nombre: safeName, tipo: fileInfo.mime, bytes: file.size },
    aceptaPlazo: true,
    estado: "pendiente",
    idioma: clean(form.get("idioma"), 2) === "en" ? "en" : "es",
  };
  await records.setJSON(ref, record);

  return json(200, {
    ok: true,
    ref,
    disciplina: disc.nombre,
    importe: record.importe,
    alumno: `${fields.alumnoNombre} ${fields.alumnoApellidos}`,
  });
};

export const config = { path: "/api/renovar" };
