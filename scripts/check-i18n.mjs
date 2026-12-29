// Comprueba que todas las claves data-i18n de los HTML existen en el diccionario (ES y EN).
import fs from "node:fs";
import vm from "node:vm";

const read = (f) => fs.readFileSync(new URL("../" + f, import.meta.url), "utf8");

// Diccionario principal
const main = read("i18n.js");
const dictSrc = main.match(/var DICT = (\{[\s\S]*?\n  \});/)[1];
const DICT = vm.runInNewContext("(" + dictSrc + ")");
// Extras
const ctx = { window: {} };
vm.runInNewContext(read("i18n.ren.js"), ctx);
Object.assign(DICT, ctx.window.EDM_DICT_EXTRA);

let bad = 0;
const used = new Set();
for (const f of ["index.html", "renovacion.html"]) {
  for (const m of read(f).matchAll(/data-i18n="([^"]+)"/g)) {
    used.add(m[1]);
    const e = DICT[m[1]];
    if (!e) { console.error(f, "clave sin traducción:", m[1]); bad++; }
    else if (!e.es || !e.en) { console.error(f, "falta idioma en:", m[1]); bad++; }
  }
}
// claves usadas desde JS
for (const f of ["renovacion.js", "site.js"]) {
  for (const m of read(f).matchAll(/\bT\("([a-z0-9_.]+)"/gi)) { used.add(m[1]); if (!DICT[m[1]]) { console.error(f, "clave JS sin traducción:", m[1]); bad++; } }
}
const unused = Object.keys(DICT).filter((k) => !used.has(k));
console.log(bad ? `❌ ${bad} problemas` : `✅ i18n coherente (${used.size} claves usadas)`);
if (unused.length) console.log("ℹ️ Definidas pero no usadas por data-i18n/T():", unused.join(", "));
process.exit(bad ? 1 : 0);
