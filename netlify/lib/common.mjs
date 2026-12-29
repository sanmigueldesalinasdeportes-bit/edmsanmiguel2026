// Utilidades compartidas por las funciones de renovación y de administración.
import { getStore } from "@netlify/blobs";
import crypto from "node:crypto";

/* ---------------------------------------------------------------
   Fecha límite para confirmar plaza (hora de Madrid).
   Se puede cambiar sin tocar código con la variable de entorno
   RENEWAL_DEADLINE (formato ISO, p. ej. 2027-01-15T23:59:59+01:00)
---------------------------------------------------------------- */
export const DEFAULT_DEADLINE = "2027-01-15T23:59:59+01:00";

export function getDeadline() {
  const d = new Date(process.env.RENEWAL_DEADLINE || DEFAULT_DEADLINE);
  return Number.isNaN(d.getTime()) ? new Date(DEFAULT_DEADLINE) : d;
}

/* ---------------------------------------------------------------
   Catálogo: disciplinas, grupos e importes del 2º pago.
   (Debe coincidir con public catalog de renovacion.js; lo comprueba
   scripts/check-catalog.mjs)
---------------------------------------------------------------- */
export const CATALOGO = {
  tenis: {
    nombre: "Tenis",
    concepto: "TENIS",
    general: 45,
    bonificada: 38.25,
    grupos: ["Lunes y miércoles · 18:00–19:00", "Martes y jueves · 17:00–18:00"],
  },
  padel: {
    nombre: "Pádel",
    concepto: "PADEL",
    general: 45,
    bonificada: 38.25,
    grupos: [
      "Lunes y miércoles · 16:00–17:00",
      "Lunes y miércoles · 17:00–18:00",
      "Lunes y miércoles · 19:00–20:00",
      "Martes y jueves · 18:00–19:00",
    ],
  },
  atletismo: {
    nombre: "Atletismo",
    concepto: "ATLETISMO",
    general: 45,
    bonificada: 38.25,
    grupos: ["Martes y jueves · 17:00–18:00", "Martes y jueves · 18:00–19:00"],
  },
  patinaje: {
    nombre: "Patinaje",
    concepto: "PATINAJE",
    general: 45,
    bonificada: 38.25,
    grupos: ["Sábados · 10:00–11:30", "Sábados · 11:30–13:00"],
  },
  danza: {
    nombre: "Arte y Danza",
    concepto: "ARTE Y DANZA",
    general: 90,
    bonificada: 76.5,
    grupos: [
      "Danza Kids · Martes y jueves · 17:30–18:30",
      "Danza Junior · Martes y jueves · 18:30–20:00",
      "Danza Teens · Lunes y miércoles · 18:00–19:30",
    ],
  },
};

/* ---------------------------------------------------------------
   Almacenes (Netlify Blobs)
---------------------------------------------------------------- */
export const recordsStore = () => getStore({ name: "renovaciones", consistency: "strong" });
export const filesStore = () => getStore({ name: "justificantes", consistency: "strong" });
export const guardStore = () => getStore({ name: "antiabuso", consistency: "strong" });

/* ---------------------------------------------------------------
   Respuestas
---------------------------------------------------------------- */
export function json(status, body, extra = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extra,
    },
  });
}

/* ---------------------------------------------------------------
   Anti-abuso: contador por IP (la IP se guarda solo como hash)
---------------------------------------------------------------- */
export function ipHash(req, context) {
  const ip =
    (context && context.ip) ||
    req.headers.get("x-nf-client-connection-ip") ||
    (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() ||
    "desconocida";
  return crypto.createHash("sha256").update("edm-ip:" + ip).digest("hex").slice(0, 32);
}

/** Devuelve true si todavía no se ha superado el límite. */
export async function allow(key, limit, windowMs) {
  const store = guardStore();
  const now = Date.now();
  let rec = null;
  try {
    rec = await store.get(key, { type: "json" });
  } catch {
    rec = null;
  }
  if (!rec || now - rec.t > windowMs) rec = { n: 0, t: now };
  rec.n += 1;
  try {
    await store.setJSON(key, rec);
  } catch {
    /* si falla el contador no bloqueamos al usuario */
  }
  return rec.n <= limit;
}

export async function resetGuard(key) {
  try {
    await guardStore().delete(key);
  } catch {
    /* nada */
  }
}

/* ---------------------------------------------------------------
   Sesión de administración (token firmado, sin estado en servidor)
   La contraseña vive solo en la variable de entorno ADMIN_PASSWORD.
---------------------------------------------------------------- */
export function adminConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD);
}

function signingKey() {
  return crypto
    .createHash("sha256")
    .update("edm-admin-v1:" + (process.env.ADMIN_SECRET || "") + ":" + process.env.ADMIN_PASSWORD)
    .digest();
}

export function checkPassword(input) {
  const a = crypto.createHash("sha256").update(String(input || "")).digest();
  const b = crypto.createHash("sha256").update(String(process.env.ADMIN_PASSWORD || "")).digest();
  return crypto.timingSafeEqual(a, b);
}

export function signToken(ttlMs = 8 * 3600 * 1000) {
  const payload = Buffer.from(JSON.stringify({ exp: Date.now() + ttlMs })).toString("base64url");
  const sig = crypto.createHmac("sha256", signingKey()).update(payload).digest("base64url");
  return payload + "." + sig;
}

export function verifyToken(token) {
  if (!adminConfigured() || typeof token !== "string") return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;
  const expected = crypto.createHmac("sha256", signingKey()).update(payload).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  try {
    const { exp } = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return typeof exp === "number" && exp > Date.now();
  } catch {
    return false;
  }
}

export function isAdmin(req) {
  const h = req.headers.get("authorization") || "";
  return h.startsWith("Bearer ") && verifyToken(h.slice(7));
}

/* ---------------------------------------------------------------
   Varios
---------------------------------------------------------------- */
export function clean(value, max = 200) {
  return String(value ?? "")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

/** Identifica el tipo real del archivo por sus primeros bytes. */
export function sniffFile(buf) {
  const b = new Uint8Array(buf.slice(0, 16));
  if (b[0] === 0x25 && b[1] === 0x50 && b[2] === 0x44 && b[3] === 0x46) return { ext: "pdf", mime: "application/pdf" };
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { ext: "jpg", mime: "image/jpeg" };
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return { ext: "png", mime: "image/png" };
  if (
    b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 &&
    b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50
  ) return { ext: "webp", mime: "image/webp" };
  return null;
}

export const MAX_FILE_BYTES = 4.5 * 1024 * 1024; // el límite de una función de Netlify es ~6 MB por petición

export function newRef() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.randomBytes(6);
  let s = "";
  for (const x of bytes) s += alphabet[x % alphabet.length];
  return "REN-" + s;
}
