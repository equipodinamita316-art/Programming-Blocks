# BLOCKWEB — Notas de agente (handoff entre computadoras)

Plataforma web educativa (ES) para aprender HTML, CSS y JS programando con
bloques estilo Scratch + previsualización/publicación estilo WordPress +
certificado PDF con QR verificable.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4
- Blockly 13 (editor de bloques real, 75 bloques custom ES)
- Supabase (Postgres + Auth + Storage) vía `@supabase/supabase-js` + `@supabase/ssr`
- Certificados: `qrcode` + verificación por RPC `verify_cert`

## Estructura clave

- `src/app/` — `page.tsx` (landing), `dashboard/` (mapa juego), `aprender/[curso]/[leccionId]/` (wizard 5 pasos), `playground/` (Blockly libre), `proyectos/`, `examen/final`, `verify/[code]`, `p/[slug]`, `login/`, `auth/callback/`
- `src/components/` — `LessonEditor.tsx` (wizard), `LessonGate.tsx` (candado secuencia), `MiniEditor.tsx` (VS Code-like), `BlocklyReal.tsx`, `AssetPanel.tsx`, `FilesModal.tsx`, `PreviewModal.tsx`, `StepWizard.tsx`, `AppShell.tsx`
- `src/lib/` — `storage.ts` (scopes locales por usuario), `store.ts` (progreso/XP + nube), `verification.ts`, `quiz.ts`, `exam.ts` (retos y notas del examen), `assets.ts` (IndexedDB + data URLs), `projects.ts` (publicar), `notice.tsx` (toasts/celebración/peligro), `supabase/` (client/server/session), `blockly/` (blocks, generators, scope, toolbox); `src/proxy.ts` (login obligatorio)
- `src/data/cursos.ts` — 30 lecciones (10 HTML + 10 CSS + 10 JS) con dificultad Facil/Media/Dificil/Boss
- `supabase/schema.sql` — fuente de verdad del schema (re-ejecutable: usa `drop policy if exists`)

## Variables de entorno (NO commitear valores)

```
NEXT_PUBLIC_SUPABASE_URL=https://<ref>.supabase.co   # sin "/" final, sin sufijos
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_...     # la PUBLICABLE, jamás la secreta
NEXT_PUBLIC_APP_URL=http://localhost:3000            # luego https://blockweb.com
```

`.env.local` (gitignorado) las tiene. `.env.example` es solo plantilla vacía.

## Estado actual

### v1.5 — CERRADA (2026-10-16)
Todo verificado con `npm run build` + `npm run lint` verdes (0 errores).
- **Cursos y camino:** 30 lecciones (10 HTML + 10 CSS + 10 JS) con dificultad Facil/Media/Dificil/Boss; wizard 5 pasos con candado (Aprende→Misión→Lab→Quiz→Boss); dashboard serpiente continua de 30 círculos con banderas por curso + ficha (título, dificultad, XP, empezar); secuencia total (CSS exige HTML, JS exige CSS; lección N exige anteriores) + `LessonGate` anti-URL directa; lección con una sola salida (tira de enfoque → dashboard).
- **Editor bloques:** Blockly real, 42+ bloques ES con alcance por curso (HTML solo-HTML, CSS HTML+CSS, JS todo) + bloques semánticos (`bw_sem`) y de assets (`bw_img_asset`/`bw_video_asset`); generadores HTML/CSS/JS; toolbox filtrada por pestaña (`displayFamily`); anti-zombie en inyección + `svgResize` por `ResizeObserver`; barrido de scrollbar huérfana del flyout; toolbox/scrollbar contenidos en su recuadro; purga de bloques prohibidos.
- **Playground unificado:** un solo editor con toggle 🧱 Bloques / ⌨️ Código (bloques mandan al volver, con modal peligro); `AssetPanel`/`FilesModal` (IndexedDB local, subida 5MB, copy ID/URL); medios servidos como **data URLs** (los `blob:` no cargan en iframes sandbox opacos); preview en `PreviewModal` grande (z-100001, por encima de Blockly); publicar usa el modo activo.
- **Quiz:** paso 3 a pantalla completa (grid 2 col, progreso, barra sticky); aleatorio con seed, 100%, delay anti-spam, solución oculta hasta aprobar.
- **Examen final 3 fases** (gate 100% + 3 Boss): banco 60 preguntas (28 peso doble), Ronda 1 quiz 25q/90%/20min, Ronda 2 reto bloques 90%/15min con imagen subida, Ronda 3 proyecto publicable 90%; nota 40/30/30, +500 XP, medalla por intentos, fases guardadas.
- **Certificado:** PDF/impresión + QR a `/verify/[code]` (RPC `verify_cert` en nube, fallback local); examen exige sesión + elegibilidad.
- **Diseño:** SOLO modo claro (fondo crema `#fff8ec`, sin toggle ni clases `dark` — grep `dark` = 0 en `src`); mundo neobrutalista (bordes gruesos + `block-shadow`, detector impeccable limpio salvo borde estructural aceptado).
- **UI shell:** sidebar fijo independiente (fixed + scroll propio + margen compensado, cierre manual/Esc, botón Entrar para invitados); modo enfoque en lecciones/examen (tira mínima + salir); avisos con diseño (`lib/notice.tsx`: toasts + celebración + peligro; regla eslint `no-alert`).
- **Nube:** Supabase Auth email+Google (login obligatorio vía proxy; `/login`, callback, sesión global, merge local→nube); publish con `user_id` + assets a Storage; RLS + trigger `handle_new_user`; `supabase/schema.sql` re-ejecutable. Bucket `assets` público. Conexión, tablas, RPC y bucket verificados por script.
- ⏳ **Último pendiente operativo:** probar login Google end-to-end en navegador (`/login` → Google → dashboard + fila en `profiles`).

### v2.0 — EN CURSO
- **Fase 1 — Iconos únicos (HECHA):** `src/components/Icon.tsx` (`<Icon name size>`) + `blockIcons.ts` (SVG data-URI en bloques). Emoji de UI/content limpiados; se mantienen los ilustrativos aprobados (grupos 5-7). Bloqui conserva su cara original. Commits `179eb7f`, `01d8982`, `cd08da3`.
- **Fase A — Motor de bloques (HECHA, `8c6f805`):** `generators.ts` recursivo (anida `input_statement`), `generateFromBlocks(getTopBlocks(true))`, `BASE_CSS` en `combineSrcDoc` (sin estilos inline), 16 bloques nuevos. Pestaña "Código generado" (`CodeView`+`hl`) en `MiniEditor`.
- **Fase B — Verificador declarativo (HECHA, `6bb0fce`):** `src/lib/lessonRules.ts` (motor data-only, 2-4 objetivos por lección sobre tags/props JS/CSS); `validateLesson` devuelve `checks`; checklist "Objetivos" en `LessonEditor`. Bloques añadidos para cerrar huecos: `bw_head`, `bw_progress`, `bw_css_sticky`, `bw_js_obj`.
- **Fase C — Starter en bloques (HECHA):** `src/lib/blockly/starter.ts` convierte `codigoInicial`/`bossCodigoRoto` (HTML) a XML de bloques; MiniEditor/BlocklyReal aceptan `starterXml` + `storageSuffix`; el Boss arranca con su propio workspace "roto".
- **Fase D — Cobertura total de bloques (HECHA):** cerrados los huecos que impedían completar misiones. `bw_form` ahora es **contenedor** (`input_statement`); `bw_input` gana `label`+`tipo`(tel/date/color)+`obligatorio` y emite `<label for>`; nuevos `bw_select` y `bw_checkbox`; `id` opcional en `bw_h`/`bw_p`/`bw_div` (js-2/4/5/7/8/9); `bw_table` emite `<th scope="col">`; `bw_head` gana favicon. `starter.ts` convierte formularios a contenedor, asocia `<label for>` a su control y conserva ids. Reglas `html-6`/`html-7` endurecidas; soluciones incompletas corregidas (html-3 tabla, html-10 lista, css-5 sticky, css-10 hover). Verificado con script (reglas de las 30 + XML de starters + round-trip bloques→código) y `build`/`lint` verdes.
- **Fase E — Editor de código unificado (HECHA):** `CodeView` (`src/components/CodeView.tsx`) extraído de `MiniEditor` y compartido. Acepta `editable` + `onChange` (textarea transparente superpuesta al `<pre>` resaltado, scroll sincronizado) para el Playground; `MiniEditor` lo usa en solo-lectura. Playground (pestaña Código) ahora usa las mismas 3 pestañas (`index.html`/`estilos.css`/`logica.js`) con resaltado en vivo y edición; estado `{html,css,js}` en lugar de un `<textarea>` único.
- **Fase F — UI del Playground = lecciones (HECHA):** nueva `src/components/EditorTabBar.tsx` (barra VS Code con pestañas + botón Archivos + contador) compartida por `MiniEditor` y Playground. El Playground ahora usa pestañas `index / estilos / lógica / código` (bloques filtrados por lenguaje con un workspace único persistente; `código` = `CodeView` editable). `scope.ts` gana `getDisplayToolboxAny(family)` y `BlocklyReal` aplica `displayFamily` también sin `curso` (y al inyectar, así el toolbox inicial coincide con la pestaña activa). Se conserva el aviso "código manual" y el diálogo de descarte al salir de `código`.
- **Fase G — Contenido: lecciones (HECHA):** el tipo `Leccion` gana `pasos?: string[]` y `ejemplo?: string` (snippet autocontenido). El paso **Aprende** (`LessonEditor`) se rediseñó: párrafos propios + **lista numerada de pasos** + **preview en vivo** del `ejemplo` (iframe `sandbox="allow-scripts"`, `combineSrcDoc`) + **código del ejemplo** con `CodeView` (`hideEmpty`); se eliminaron la imagen `placehold.co` y el `Diagrama` SVG genérico. Cursos **HTML (1-10)**, **CSS (1-10)** y **JS (1-10)** con `intro`/`pasos`/`ejemplo`/`labDecision`/`bossChecklist` propios (~3 párrafos + 3-5 pasos + 3 tips); las 30 lecciones tienen `ejemplo`. Se corrigió la `solucion` rota de `js-8`. Los `ejemplo` de JS que usan `localStorage` (`js-6`/`js-10`) lo envuelven en `try/catch` porque el iframe de preview es sandbox sin same-origin.
- **Fase H — Identidad visual: assets + favicon (HECHA, corregida):** los PNG de `/home/edrowina/Imágenes/BLOKIS` traen perfil ICC **HDR Rec.2020 / PQ (ST 2084)**; al reprocesarlos se perdía el perfil y los colores salían apagados. Regla: **copiar los originales tal cual** (bytes, ICC y resolución intactos) a `public/blokis/` → `bloqui.png`, `blady.png`, `rocket.png`, `baggy.png`, `blilie.png`, `beny.png` (fuente de los tutores). **No** se usan como logo/mascota de la app: `Bloqui` y `AppShell` se revirtieron a la caja amarilla `◕‿◕`; `BloquiMark.tsx` eliminado. El favicon es **solo para la pestaña del navegador** (`src/app/favicon.ico` + `src/app/icon.png`), generado desde `favicon.png` con **conversión real ICC→sRGB** (Rec.2020/PQ → dorado `#E1B815`); sin `apple-icon`, sin `public/icon-*.png` y `manifest` con `icons: []`.
- **Fase I — Tutores con diálogos (HECHA):** `src/lib/tutores.ts` define los 6 personajes (Bloqui, Blady, Rocket, Baggy, Blilie, Beny) con nombre, color, rol y avatar; `src/components/TutorBubble.tsx` muestra avatar + bocadillo neobrutalista. Reparto por curso: **Blady=HTML, Baggy=CSS, Rocket=JS**, **Beny=Boss** y **Bloqui=guía general**. Aparecen en **Aprende** (intro), **Lab** (pista = `pistas[0]`) y **Boss** (ánimo); se pueden sobreescribir por lección con `Leccion.tutor {intro,pista,boss}`. Assets web optimizados (sRGB, ~50 KB c/u) en `public/blokis/web/`; los originales siguen intactos en `public/blokis/`.
- **Fase J — Starter de JS en bloques (HECHA):** `starter.ts` ahora convierte también `<script>` (y JS suelto sin etiqueta, como en algunos Boss) a bloques de lógica: `let/const/var` literales → `bw_js_var`, objetos → `bw_js_obj`, `function` → `bw_js_func`, `id.onclick` → `bw_js_onclick`, `if(...)` → `bw_js_ifelse`, `textContent='literal'` → `bw_js_text`, `console.log` → `bw_js_log`. Los bugs del Boss quedan visibles en los campos (`p>100`, `puntos=10`, `boton`). Arrays/`forEach`/`onsubmit`/`fetch` se ignoran a propósito (no hay bloque fiel y no queremos regalar la solución). `starterXmlForBoss` combina el HTML de `codigoInicial` + el JS roto cuando el Boss solo trae script. `bw_js_var` genera números/booleanos sin comillas.
- **Fase K — Bloques "Extra" (HECHA):** el catálogo pasa de 65 a 75 bloques. HTML: `bw_table_pro` (colspan + tfoot en una tabla configurable) y `bw_fieldset` (fieldset + legend contenedor); `bw_video` gana `poster` y `bw_head` gana `og:title`. CSS: `bw_css_wrap` (flex-wrap), `bw_css_nth` (nth-child) y `bw_css_radial` (radial-gradient). JS: `bw_js_arr` (crear array), `bw_js_push` (push), `bw_js_filter` (filter), `bw_js_class` (classList add/remove/toggle) y `bw_js_qs` (querySelector). Todos con entradas en `toolbox.ts` y `scope.ts`. Verificado con workspace headless de Blockly (HTML/CSS/JS generados correctos) + `build`/`lint` verdes.
- **Fase L — `middleware`→`proxy` (HECHA):** `src/middleware.ts` renombrado a `src/proxy.ts` y función `middleware`→`proxy` (Next 16). Sin warning de deprecación en build. Verificado: `/`, `/login` y `/verify/*` dan 200; `/dashboard` sin sesión redirige 307 a `/login?next=%2Fdashboard`.
- **Fase M — Base sólida, Fases 1-2 (HECHA; migración aplicada):**
  - `supabase/migrations/20261027_base_solida.sql`: seed 3 cursos + 30 lecciones, RLS de catálogo/proyectos/storage, `examen_resultados`, `reportes_proyectos`, `visibilidad`/`updated_at`, certificado único y RPC `issue_cert()` (30 lecciones + 3 Boss + f1/f2/f3 ≥90). `schema.sql` documenta ejecutarla después.
  - `store.ts`: `xpForDone`, `mergeLocalToCloud` baja+sube, no marca éxito si falla, XP = máximo local/nube/real, flag `merged-v3` dentro del scope del usuario, errores visibles; `saveExamCloud`/`getExamCloud` multi-dispositivo; `issueCertCloud` por RPC; `getCloudCerts`; `deleteProjectLocal`.
  - `projects.ts`: assets en `<uid>/<slug>/`, `visibilidad` (`unlisted` por defecto), caché local tras publicar, `fetchMyProjects`/`fetchMyProjectSlugs`, borrar/privacidad propios, reportes, `fetchSharedProject` solo `publicado=true`.
  - UI: `/proyectos` nube+local con borrar/privacidad; `/certificado` nube+local; examen guarda fases en `examen_resultados`, hidrata desde nube, emite certificado solo por RPC, exige nube si está configurada; login con reset, consentimiento legal y errores; `/auth/reset`; callback con `next` seguro.
  - Legal/trust: `/privacidad`, `/terminos`, `/cookies`, `/contacto`, `/cuenta` (exportar datos + solicitud de borrado), footer; `/p/[slug]` público, `noindex` y reporte; landing sin “localhost”; cabeceras de seguridad; `README` real.
  - Fix: `/p/[slug]` solo usa la plantilla si el slug coincide exacto; los clones (`portafolio-xxxx`) pasan por `LocalView`/nube. `awardExam` acepta `force` tras emitir el certificado para no perder los +500 XP en multi-dispositivo.
  - Verificado: `npm run build` + `npm run lint` verdes; `/`, `/login`, `/privacidad`, `/terminos`, `/cookies`, `/contacto`, `/p/demo`, `/auth/reset` 200; `/dashboard` y `/proyectos` 307 a login; cabeceras presentes.
  - `scripts/check-supabase.mjs` + `npm run check:supabase` comprueba catálogo, columnas/tablas nuevas y RPC. **Verde** tras aplicar `20261027_base_solida.sql`.
- **Fase N — Aislamiento local por usuario (HECHA):** `src/lib/storage.ts` usa `bw:u:<uid>:*` y `bw:g:*`; `SessionProvider` fija el scope antes de `loading=false`; `AppShell` bloquea rutas privadas hasta resolver sesión y remonta el contenido por `user.id`. Progreso, XP, proyectos, certificados, examen, Blockly, pasos y assets usan claves scoped. `mergeLocalToCloud` solo fusiona el scope de la sesión activa. Las claves antiguas (`bw-*`) **no se importan solas**: `LegacyImportBanner` exige escribir el email, las mueve/borra y fuerza un merge (`merged-v3` se limpia) para que el progreso adoptado suba a la nube. `getActiveScope`/`scopedKeys` limitan la exportación de `/cuenta`. Verificado `build` + `lint` verdes, `check:supabase` verde y prueba de scopes en Node (otra cuenta no lee las claves de la primera).
- **Pendiente operativo:** probar login Google; probar dos dispositivos/RLS/Storage y aislamiento A/B/C; resetear la cuenta de prueba contaminada; sustituir `contacto@blockweb.com`; revisión legal; despliegue.
- **Roadmap restante:** QA E2E, observabilidad/CI, moderación/admin y despliegue.
- **Regla de datos locales:** nunca leer/escribir `localStorage` directo para datos de usuario; usar `src/lib/storage.ts` (scope por uid). Las únicas claves globales permitidas son `bw-active-scope`, `bw-legacy-status` y eventos (`bw-*`).
- **Nota de integridad:** `issue_cert` impide el insert directo de certificados, pero el progreso y los slugs de proyectos se suben desde el cliente. Un usuario con consola podría falsear lecciones/Boss; para anti-fraude real habría que validar proofs/resultados en servidor (fase futura).

## Comandos

```bash
npm run dev             # http://localhost:3000
npm run build
npm run lint
npm run check:supabase  # requiere .env.local y la migración aplicada
```

## Reglas del repo

- Idioma UI: español. Diseño: Bloqui + colores por lenguaje (HTML #FF6B35, CSS #2563EB, JS #FFC700).
- No commitear `.env.local` (cubierto por `.gitignore` vía `.env*`).
- `supabase/schema.sql` debe seguir siendo re-ejecutable (drops antes de creates).
