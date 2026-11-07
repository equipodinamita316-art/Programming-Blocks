// Verifica el estado mínimo de Supabase tras aplicar la migración.
// Uso: npm run check:supabase
const url = (process.env.NEXT_PUBLIC_SUPABASE_URL || "").replace(/\/+$/, "");
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

if (!url || !anon) {
  console.error("Faltan NEXT_PUBLIC_SUPABASE_URL o NEXT_PUBLIC_SUPABASE_ANON_KEY.");
  console.error("Ejecuta: npm run check:supabase (lee .env.local)");
  process.exit(1);
}

const headers = { apikey: anon, Authorization: `Bearer ${anon}` };
let ok = true;

async function rest(path, init = {}) {
  const res = await fetch(`${url}/rest/v1/${path}`, { ...init, headers: { ...headers, ...(init.headers || {}) } });
  const text = await res.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {}
  return { status: res.status, json, text };
}

function check(name, condition, detail) {
  console.log(`${condition ? "OK " : "FAIL"} ${name}${detail ? ` — ${detail}` : ""}`);
  if (!condition) ok = false;
}

const cursos = await rest("cursos?select=id");
check("catálogo cursos", cursos.status === 200 && Array.isArray(cursos.json) && cursos.json.length >= 3, `status ${cursos.status}, ${Array.isArray(cursos.json) ? cursos.json.length : "?"} filas`);

const lecciones = await rest("lecciones?select=id");
check("catálogo lecciones", lecciones.status === 200 && Array.isArray(lecciones.json) && lecciones.json.length >= 30, `status ${lecciones.status}, ${Array.isArray(lecciones.json) ? lecciones.json.length : "?"} filas`);

const proyectos = await rest("proyectos_bloques?select=visibilidad&limit=1");
check("columna proyectos.visibilidad", proyectos.status === 200, `status ${proyectos.status}`);

const examen = await rest("examen_resultados?select=user_id&limit=1");
check("tabla examen_resultados", examen.status === 200, `status ${examen.status}`);

const reportes = await rest("reportes_proyectos?select=id&limit=1");
check("tabla reportes_proyectos", reportes.status === 200, `status ${reportes.status}`);

const verify = await rest("rpc/verify_cert", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ p_codigo: "BW-TEST" }),
});
check("RPC verify_cert", verify.status === 200, `status ${verify.status}`);

const issue = await rest("rpc/issue_cert", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: "{}",
});
check(
  "RPC issue_cert existe y exige sesión",
  issue.status === 400 || issue.status === 401,
  `status ${issue.status} (400/401 = correcto sin sesión)`,
);

if (!ok) {
  console.error("\nFalta aplicar supabase/migrations/20261027_base_solida.sql o revisar RLS.");
  process.exit(1);
}
console.log("\nBase de Supabase lista para las Fases 1-2.");
