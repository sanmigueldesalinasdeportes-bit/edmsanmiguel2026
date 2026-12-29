// Comprueba que el catálogo del navegador (renovacion.js) y el del servidor (common.mjs) coinciden.
// Uso: node scripts/check-catalog.mjs
import fs from "node:fs";
import vm from "node:vm";
import { CATALOGO } from "../netlify/lib/common.mjs";

const src = fs.readFileSync(new URL("../renovacion.js", import.meta.url), "utf8");
const m = src.match(/var CAT = (\{[\s\S]*?\n  \});/);
if (!m) { console.error("No se encuentra CAT en renovacion.js"); process.exit(1); }
const CAT = vm.runInNewContext("(" + m[1] + ")");

let bad = 0;
const ids = new Set([...Object.keys(CAT), ...Object.keys(CATALOGO)]);
for (const id of ids) {
  const a = CAT[id], b = CATALOGO[id];
  if (!a || !b) { console.error("Falta la disciplina", id); bad++; continue; }
  if (a.concepto !== b.concepto) { console.error(id, "concepto distinto", a.concepto, b.concepto); bad++; }
  if (a.general !== b.general || a.bonificada !== b.bonificada) { console.error(id, "importes distintos"); bad++; }
  const ga = a.grupos.map((g) => g.v), gb = b.grupos;
  if (JSON.stringify(ga) !== JSON.stringify(gb)) { console.error(id, "grupos distintos", ga, gb); bad++; }
}
console.log(bad ? `❌ ${bad} diferencias` : `✅ Catálogo coherente (${ids.size} disciplinas)`);
process.exit(bad ? 1 : 0);
