"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { markDoneVerified, isDone } from "@/lib/store";
import { useNotice } from "@/lib/notice";
import { TutorBubble } from "./TutorBubble";
import { BossEntranceOverlay } from "./BossEntranceOverlay";
import { LessonCelebrationOverlay } from "./LessonCelebrationOverlay";
import { Icon } from "./Icon";
import {
  PERSONAJES,
  TUTOR_BOSS,
  TUTOR_LAB,
  TUTOR_POR_CURSO,
  tutorDeMision,
  textoBoss,
  textoPista,
} from "@/lib/tutores";
import {
  LECCIONES,
  getIntro,
  getBossChecklist,
  type DialogoStep,
  type Leccion,
} from "@/data/cursos";
import { validateLesson, proofHash, type CheckResult } from "@/lib/verification";
import { starterXmlFromCode, starterXmlForBoss } from "@/lib/blockly/starter";
import { shuffleQuiz } from "@/lib/quiz";
import { ALLOW, LESSON_BLOCKS } from "@/lib/blockly/scope";

// Fichas gráficas de los bloques HTML para la guía visual en Aprende
const BLOCK_CARD_INFO: Record<string, { tag: string; nombre: string; desc: string }> = {
  bw_h: { tag: "<h1>..<h6>", nombre: "título <h1..h6>", desc: "Crea encabezados por orden de importancia." },
  bw_p: { tag: "<p>", nombre: "párrafo <p>", desc: "Agrupa oraciones en un párrafo de texto." },
  bw_comment: { tag: "<!-- -->", nombre: "comentario <!-- -->", desc: "Nota interna invisible en la página." },
  bw_text_format: { tag: "<strong> <em> <mark>", nombre: "formato <...>", desc: "Da importancia, énfasis o resaltado al texto." },
  bw_a: { tag: "<a href>", nombre: "enlace <a>", desc: "Conecta con otra URL, #sección, mailto: o tel:." },
  bw_img: { tag: "<img src alt>", nombre: "imagen <img>", desc: "Muestra una imagen con descripción alt y tamaño." },
  bw_img_asset: { tag: "<img local>", nombre: "imagen mía <img>", desc: "Inserta una imagen subida en Mis archivos." },
  bw_button: { tag: "<button>", nombre: "botón <button>", desc: "Botón interactivo con su propio id." },
  bw_input: { tag: "<label> + <input>", nombre: "campo <input>", desc: "Campo de entrada (text, email, password, date...)." },
  bw_input_valid: { tag: "<input min max>", nombre: "campo validado <input>", desc: "Valida rangos numéricos (min/max) o patrones." },
  bw_textarea: { tag: "<textarea>", nombre: "área <textarea>", desc: "Caja de texto grande de varias líneas." },
  bw_select: { tag: "<select> <option>", nombre: "desplegable <select>", desc: "Menú desplegable para elegir una opción." },
  bw_checkbox: { tag: "<input checkbox>", nombre: "casilla <checkbox>", desc: "Casilla para marcar o aceptar términos." },
  bw_list: { tag: "<ul> / <ol>", nombre: "lista <ul/ol>", desc: "Lista rápida con puntos (ul) o números (ol)." },
  bw_list_wrap: { tag: "<ul> / <ol>", nombre: "lista contenedora", desc: "Contenedor de lista para anidar sublistas." },
  bw_li: { tag: "<li>", nombre: "item <li>", desc: "Elemento individual dentro de una lista." },
  bw_table: { tag: "<table>", nombre: "tabla <table>", desc: "Tabla básica con encabezados y filas." },
  bw_table_pro: { tag: "<table> <thead> <tfoot>", nombre: "tabla pro <table>", desc: "Tabla completa con caption, colspan y tfoot." },
  bw_form: { tag: "<form>", nombre: "formulario <form>", desc: "Contenedor que envía los campos con GET o POST." },
  bw_fieldset: { tag: "<fieldset> <legend>", nombre: "grupo <fieldset>", desc: "Agrupa controles de un formulario con título." },
  bw_video: { tag: "<video controls>", nombre: "video <video>", desc: "Reproductor de video con poster, muted y loop." },
  bw_video_asset: { tag: "<video local>", nombre: "video mío <video>", desc: "Reproduce un video subido en Mis archivos." },
  bw_audio: { tag: "<audio controls>", nombre: "audio <audio>", desc: "Reproductor de sonido con controles y bucle." },
  bw_iframe: { tag: "<iframe>", nombre: "iframe <iframe>", desc: "Incrusta contenido externo (videos o mapas)." },
  bw_details: { tag: "<details> <summary>", nombre: "desplegable <details>", desc: "Acordeón que muestra u oculta información." },
  bw_sem: { tag: "<header> <main> <footer>", nombre: "sección <...>", desc: "Caja con significado semántico (header, nav, main...)." },
  bw_figure: { tag: "<figure> <figcaption>", nombre: "figura <figure>", desc: "Agrupa una imagen con su pie de foto." },
  bw_time: { tag: "<time datetime>", nombre: "fecha <time>", desc: "Marca una fecha u hora legible por máquinas." },
  bw_address: { tag: "<address>", nombre: "autor <address>", desc: "Información de contacto o autoría." },
  bw_div: { tag: "<div>", nombre: "contenedor <div>", desc: "Caja genérica de bloque para agrupar elementos." },
  bw_span: { tag: "<span>", nombre: "en línea <span>", desc: "Contenedor en línea para texto corto." },
  bw_a11y: { tag: "<div aria-label>", nombre: "caja accesible <div>", desc: "Contenedor con id, class, title y aria-label." },
  bw_br: { tag: "<br>", nombre: "salto de línea <br>", desc: "Salta al renglón siguiente (elemento vacío)." },
  bw_hr: { tag: "<hr>", nombre: "línea separadora <hr>", desc: "Dibuja una línea divisoria (elemento vacío)." },
  bw_head: { tag: "<head> <title> <meta>", nombre: "head <head>", desc: "Configura UTF-8, viewport, title, description y favicon." },
  bw_link_css: { tag: "<link rel=\"stylesheet\" href>", nombre: "enlazar hoja CSS", desc: "Conecta tu archivo estilos.css con index.html." },
  // Bloques CSS
  bw_css_color: { tag: "color / background", nombre: "color selector", desc: "Cambia el color del texto y el fondo de un selector." },
  bw_css_font: { tag: "font-size", nombre: "fuente selector", desc: "Ajusta el tamaño de letra en píxeles." },
  bw_css_box: { tag: "padding / radius", nombre: "caja selector", desc: "Aplica relleno interno, borde y esquinas redondeadas." },
  bw_css_card: { tag: ".card { ... }", nombre: "tarjeta brutal", desc: "Estiliza una tarjeta con borde grueso y sombra dura." },
  bw_css_flex: { tag: "display: flex", nombre: "centrar con flex", desc: "Centra el contenido del body en columna con Flexbox." },
  bw_css_flex2: { tag: "flex-direction / gap", nombre: "flex selector", desc: "Configura dirección, alineación y separación con Flexbox." },
  bw_css_grid3: { tag: "grid 3 col", nombre: "rejilla 3 columnas", desc: "Organiza tarjetas en 3 columnas iguales con Grid." },
  bw_css_grid: { tag: "grid-template-columns", nombre: "grid selector", desc: "Crea una cuadrícula CSS con columnas configurables." },
  bw_css_shadow: { tag: "box-shadow", nombre: "sombra dura", desc: "Añade sombra sólida a cajas y botones." },
  bw_css_gradient: { tag: "linear-gradient", nombre: "degradado", desc: "Aplica un fondo degradado lineal al documento." },
  bw_css_radial: { tag: "radial-gradient", nombre: "degradado radial", desc: "Crea un fondo con degradado circular tipo foco." },
  bw_css_badge: { tag: "position: absolute", nombre: "insignia flotante", desc: "Posiciona una etiqueta flotante sobre una tarjeta." },
  bw_css_hover: { tag: ":hover", nombre: "hover agranda", desc: "Agranda suavemente el elemento al pasar el cursor." },
  bw_css_center: { tag: "text-align: center", nombre: "centrar texto", desc: "Centra el texto del documento." },
  bw_css_animate: { tag: "@keyframes salto", nombre: "animar salto", desc: "Aplica una animación continua de salto." },
  bw_css_responsive: { tag: "@media 1 col", nombre: "responsive móvil", desc: "Adapta las cuadrículas a 1 columna en móviles." },
  bw_css_media: { tag: "@media (max-width)", nombre: "media móvil", desc: "Contenedor @media para reglas en pantallas pequeñas." },
  bw_css_dark: { tag: ":root { --bg }", nombre: "variables modo", desc: "Define variables CSS para tema claro y oscuro." },
  bw_css_transition: { tag: "transition", nombre: "transición selector", desc: "Suaviza cambios de estado con duración y propiedad." },
  bw_css_transform: { tag: "transform", nombre: "transformar selector", desc: "Escala, rota o traslada un elemento en 2D." },
  bw_css_sticky: { tag: "position: sticky", nombre: "menú fijo", desc: "Mantiene un menú pegado arriba al hacer scroll." },
  bw_css_wrap: { tag: "flex-wrap", nombre: "salto de línea", desc: "Permite que los elementos flex bajen de fila." },
  bw_css_nth: { tag: ":nth-child", nombre: "resaltar cada N", desc: "Estiliza elementos pares, impares o cada N hijos." },
  bw_css_comment: { tag: "/* ... */", nombre: "comentario CSS", desc: "Documenta tu hoja de estilos sin afectar el diseño." },
  bw_css_rule: { tag: "sel { prop: val }", nombre: "regla selector", desc: "Crea cualquier regla CSS (universal, combinadores, !important)." },
  bw_css_typography: { tag: "font-family / weight", nombre: "tipografía selector", desc: "Define fuente, grosor, cursiva, alineación y line-height." },
  bw_css_text_deco: { tag: "text-transform / spacing", nombre: "texto selector", desc: "Controla subrayado, mayúsculas y espaciado de letras." },
  bw_css_bg: { tag: "background-image/size", nombre: "fondo selector", desc: "Configura imagen/degradado, size, position y repeat." },
  bw_css_border: { tag: "border / radius", nombre: "borde selector", desc: "Personaliza grosor, estilo, color y redondeo del borde." },
  bw_css_text_shadow: { tag: "text-shadow / outline", nombre: "sombra texto", desc: "Aplica sombra al texto y contorno outline exterior." },
  bw_css_box_model: { tag: "margin / padding / box-sizing", nombre: "modelo caja", desc: "Controla margin, padding y box-sizing (border-box)." },
  bw_css_size: { tag: "width / height / max-width", nombre: "tamaño selector", desc: "Define ancho, alto y ancho máximo adaptable." },
  bw_css_display: { tag: "display", nombre: "display selector", desc: "Cambia entre block, inline, inline-block o none." },
  bw_css_position: { tag: "position / z-index", nombre: "posición selector", desc: "Posiciona con relative, absolute, fixed, sticky y z-index." },
  bw_css_overflow: { tag: "overflow / visibility", nombre: "overflow selector", desc: "Controla el desbordamiento (hidden, scroll, auto) y visibilidad." },
  bw_css_img_fit: { tag: "object-fit / aspect-ratio", nombre: "imagen adaptable", desc: "Ajusta proporciones de imágenes sin deformarlas." },
  bw_css_pseudo: { tag: ":hover / ::before", nombre: "pseudo selector", desc: "Aplica pseudoclases (:hover, :focus) o pseudoelementos." },
  bw_css_keyframes: { tag: "@keyframes + animation", nombre: "animación @keyframes", desc: "Define fotogramas clave y anima un selector." },
  bw_css_var: { tag: ":root { --var }", nombre: "variable CSS", desc: "Declara una variable personalizada --nombre en :root." },
  // Bloques JS
  bw_js_comment: { tag: "// comentario", nombre: "comentario JS", desc: "Nota interna en JavaScript ignorada al ejecutar." },
  bw_js_var: { tag: "let x = ...", nombre: "variable", desc: "Declara una variable reasignable con let." },
  bw_js_const: { tag: "const x = ...", nombre: "constante", desc: "Declara una constante que no cambia de referencia." },
  bw_js_typeof: { tag: "typeof x", nombre: "ver tipo (typeof)", desc: "Imprime en consola el tipo de dato real." },
  bw_js_op: { tag: "+ - * / === &&", nombre: "operación", desc: "Realiza cálculos aritméticos, comparaciones o lógica." },
  bw_js_log: { tag: "console.log()", nombre: "depurar ver", desc: "Muestra valores o mensajes en la Consola JS." },
  bw_js_text: { tag: "textContent", nombre: "cambiar texto id", desc: "Actualiza el texto de un elemento por su id." },
  bw_js_click: { tag: "onclick", nombre: "al click en", desc: "Cambia el texto de un botón al hacer clic." },
  bw_js_greet: { tag: "input + button", nombre: "saludar input", desc: "Lee el valor de un input y saluda al hacer clic." },
  bw_js_ifelse: { tag: "if / else", nombre: "si ... si no", desc: "Ejecuta un bloque u otro según una condición." },
  bw_js_switch: { tag: "switch / case", nombre: "switch", desc: "Elige entre múltiples casos exactos con break y default." },
  bw_js_repeat: { tag: "for (i < N)", nombre: "repetir N veces", desc: "Ciclo for que repite instrucciones N veces." },
  bw_js_while: { tag: "while (...)", nombre: "mientras", desc: "Ciclo while que se repite mientras la condición sea true." },
  bw_js_func: { tag: "function f()", nombre: "definir función", desc: "Crea una función reutilizable." },
  bw_js_func_ret: { tag: "function f(p) { return }", nombre: "función () retornar", desc: "Función con parámetros y valor de retorno." },
  bw_js_call: { tag: "f();", nombre: "llamar función", desc: "Ejecuta una función definida previamente." },
  bw_js_arr: { tag: "[a, b, c]", nombre: "lista con items", desc: "Crea un array con múltiples elementos." },
  bw_js_push: { tag: "arr.push()", nombre: "añadir a lista", desc: "Agrega un elemento al final de un array." },
  bw_js_filter: { tag: "arr.filter()", nombre: "filtrar lista", desc: "Filtra elementos de un array." },
  bw_js_obj: { tag: "{ clave: val }", nombre: "personaje datos", desc: "Crea un objeto con propiedades y valores." },
  bw_js_qs: { tag: "querySelector", nombre: "selector CSS", desc: "Selecciona cualquier elemento del DOM por selector CSS." },
  bw_js_class: { tag: "classList", nombre: "clase en id", desc: "Añade, quita o alterna clases CSS desde JS." },
  bw_js_onclick: { tag: "el.onclick", nombre: "al hacer clic", desc: "Ejecuta bloques al hacer clic en un id." },
  bw_js_dom_create: { tag: "createElement + appendChild", nombre: "crear <tag>", desc: "Crea un elemento nuevo y lo inserta en el DOM." },
  bw_js_event: { tag: "addEventListener", nombre: "addEventListener", desc: "Escucha clics, teclado, input o submit con preventDefault." },
  bw_js_validate: { tag: "onsubmit + preventDefault", nombre: "validar form", desc: "Valida correo y muestra errores sin recargar." },
  bw_js_settimeout: { tag: "setTimeout()", nombre: "después de ms", desc: "Ejecuta una acción tras esperar cierto tiempo." },
  bw_js_timer: { tag: "setInterval()", nombre: "temporizador", desc: "Cuenta regresiva periódica con setInterval." },
  bw_js_storage: { tag: "localStorage", nombre: "localStorage", desc: "Guarda, lee o borra datos persistentes en el navegador." },
  bw_js_save: { tag: "localStorage + click", nombre: "guardar récord", desc: "Contador persistente con localStorage." },
  bw_js_try: { tag: "try / catch", nombre: "intentar (try)", desc: "Captura errores en tiempo de ejecución sin romper la app." },
  bw_js_json: { tag: "JSON.stringify / parse", nombre: "JSON", desc: "Convierte objetos/arrays a texto JSON y viceversa." },
  bw_js_async: { tag: "async / await fetch", nombre: "async/await fetch", desc: "Consume una API externa de forma asíncrona." },
  bw_js_fetch: { tag: "fetch + .json()", nombre: "traer pokémon", desc: "Ejemplo de petición fetch con try/catch." },
  bw_js_code: { tag: "JS libre", nombre: "instrucción JS", desc: "Escribe cualquier expresión o línea JavaScript real." },
};
import {
  StepWizard,
  loadStep,
  loadMaxStep,
  saveStep,
  saveMaxStep,
  type Paso,
} from "./StepWizard";
import { MiniEditor } from "./MiniEditor";
import { CodeView } from "./CodeView";
import { combineSrcDoc } from "@/lib/blockly/generators";
import type { Generated } from "./BlocklyReal";

// Separa un snippet de ejemplo en html/css/js para la vista de código.
function splitExample(code: string): { html: string; css: string; js: string } {
  const css: string[] = [];
  const js: string[] = [];
  const html = code
    .replace(/<!doctype[^>]*>/gi, "")
    .replace(/<style[^>]*>([\s\S]*?)<\/style>/gi, (_m, c: string) => {
      css.push(c.trim());
      return "";
    })
    .replace(/<script[^>]*>([\s\S]*?)<\/script>/gi, (_m, c: string) => {
      js.push(c.trim());
      return "";
    })
    .trim();
  return { html, css: css.join("\n"), js: js.join("\n") };
}

export function LessonEditor({ leccion }: { leccion: Leccion }) {
  // SSR-safe: primer render siempre paso 0 / seed fijo; el avance real se hidrata en cliente.
  const [paso, setPaso] = useState<Paso>(0);
  const [max, setMax] = useState<Paso>(0);
  const [dialogIdx, setDialogIdx] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [gen, setGen] = useState<Generated>({
    html: "",
    css: "",
    js: "",
    srcDoc: "",
    count: 0,
    types: [],
    purged: [],
  });
  const [quizPassed, setQuizPassed] = useState(false);
  const [quizSeed, setQuizSeed] = useState(12345);
  const [hintIdx, setHintIdx] = useState(0);
  const [done, setDone] = useState(false);
  const [showSol, setShowSol] = useState(false);
  const [showMissionBox, setShowMissionBox] = useState(false);
  const [showObjBox, setShowObjBox] = useState(false);
  const [showBossIntro, setShowBossIntro] = useState(false);
  const [celebInfo, setCelebInfo] = useState<{
    xp: number;
    message: string;
    nextLesson: Leccion | null;
    isWorldComplete: boolean;
  } | null>(null);
  const [objToast, setObjToast] = useState<string | null>(null);
  const prevOkIdsRef = useRef<Set<string> | null>(null);
  const bubbleScrollRef = useRef<HTMLDivElement>(null);
  const { celebrate } = useNotice();
  void celebrate;

  useEffect(() => {
    // Client-only: paso, seed y progreso viven en localStorage; hidratar tras montar evita mismatch SSR.
    const savedStep = loadStep(leccion.id);
    const savedMax = loadMaxStep(leccion.id);
    const alreadyDone = isDone(leccion.id);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPaso(savedStep);
    setMax(savedMax);
    setQuizPassed(savedMax >= 3 || alreadyDone);
    setDialogIdx(0);
    setShowMissionBox(false);
    setShowObjBox(false);
    setShowBossIntro(false);
    setCelebInfo(null);
    setObjToast(null);
    prevOkIdsRef.current = null;
    setQuizSeed(Math.floor(Math.random() * 1e9));
    setDone(alreadyDone);
    setMounted(true);
  }, [leccion.id]);

  const quizMixed = useMemo(
    () => shuffleQuiz(leccion.quiz, quizSeed),
    [leccion.quiz, quizSeed],
  );
  const intro = getIntro(leccion);
  const tutorCurso = TUTOR_POR_CURSO[leccion.curso];
  const tutorData = PERSONAJES[tutorCurso];

  // Construye los globos de diálogo paso a paso (usa leccion.dialogo o deriva de intro/ejemplo)
  const dialogoSteps = useMemo<DialogoStep[]>(() => {
    if (leccion.dialogo && leccion.dialogo.length > 0) return leccion.dialogo;
    const steps: DialogoStep[] = intro.parrafos.map((p, i) => ({
      pose: i === 0 ? "wave" : i === intro.parrafos.length - 1 ? "cheer" : "think",
      texto: p,
    }));
    if (leccion.ejemplo) {
      steps.push({
        pose: "celebrate",
        texto: "Mira este ejemplo en código real antes de pasar a tu Misión:",
        codigo: leccion.ejemplo,
        nota: intro.tips[0] || "Observa cómo abren y cierran las etiquetas.",
      });
    }
    return steps;
  }, [leccion.dialogo, leccion.ejemplo, intro]);

  const safeDialogIdx = Math.min(dialogIdx, Math.max(0, dialogoSteps.length - 1));
  const currentDialog = dialogoSteps[safeDialogIdx];

  useEffect(() => {
    bubbleScrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [safeDialogIdx]);

  // En el apartado Aprende (paso === 0) la página permanece 100% estática sin scroll de ventana
  useEffect(() => {
    if (paso !== 0) return;
    const prevHtml = document.documentElement.style.overflow;
    const prevBody = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    window.scrollTo(0, 0);
    return () => {
      document.documentElement.style.overflow = prevHtml;
      document.body.style.overflow = prevBody;
    };
  }, [paso]);

  const dialogSnippet = useMemo(() => {
    const raw = currentDialog?.codigo || (safeDialogIdx === dialogoSteps.length - 1 ? leccion.ejemplo : "");
    if (!raw) return null;
    const parts = splitExample(raw);
    const cleanHtml = parts.html
      .replace(/<\/?(?:html|head|body)\b[^>]*>/gi, "")
      .trim();
    return {
      ...parts,
      preview: combineSrcDoc(cleanHtml, parts.css, parts.js),
    };
  }, [currentDialog, safeDialogIdx, dialogoSteps.length, leccion.ejemplo]);

  // Proyecto inicial en bloques (codigoInicial) y proyecto roto del Boss.
  const starterMision = useMemo(
    () => starterXmlFromCode(leccion.codigoInicial),
    [leccion.codigoInicial],
  );
  const starterBoss = useMemo(
    () => starterXmlForBoss(leccion.codigoInicial, leccion.bossCodigoRoto),
    [leccion.codigoInicial, leccion.bossCodigoRoto],
  );

  const go = (p: Paso) => {
    if (p > max && !done) return;
    setShowMissionBox(false);
    setShowObjBox(false);
    setShowBossIntro(false);
    prevOkIdsRef.current = null;
    setPaso(p);
    saveStep(leccion.id, p);
  };

  const unlock = (p: Paso) => {
    setShowMissionBox(false);
    setShowObjBox(false);
    prevOkIdsRef.current = null;
    setMax((m) => {
      const n = (Math.max(m, p) > 3 ? 3 : Math.max(m, p)) as Paso;
      saveMaxStep(leccion.id, n);
      saveStep(leccion.id, p);
      return n;
    });
    setPaso(p);
  };
  void mounted;

  const allowed = ALLOW[leccion.curso];
  const validTypes = gen.types.filter((t) => allowed.has(t));
  const forbidden = gen.types.filter((t) => !allowed.has(t));

  const misionFull = validateLesson(
    leccion,
    {
      blockTypes: gen.types,
      html: gen.html,
      css: gen.css,
      js: gen.js,
      quizPassed: true,
    },
    "mision",
  );

  const isQuizUnlocked = quizPassed || max >= 3 || done;

  const bossFull = validateLesson(
    leccion,
    {
      blockTypes: gen.types,
      html: gen.html,
      css: gen.css,
      js: gen.js,
      quizPassed: isQuizUnlocked,
    },
    "boss",
  );

  const activeChecks = paso === 3 ? bossFull.checks : misionFull.checks;

  const missionRulesOk =
    misionFull.checks.length > 0 ? misionFull.checks.every((c) => c.ok) : true;
  const missionOk =
    validTypes.length >= 1 &&
    forbidden.length === 0 &&
    gen.html.replace(/\s/g, "").length > 10 &&
    missionRulesOk;

  const bossOk = bossFull.ok;

  // Detecta cuando el usuario cumple un objetivo nuevo en Misión o Boss Final y muestra "Objetivo listo"
  useEffect(() => {
    if (paso !== 1 && paso !== 3) {
      prevOkIdsRef.current = null;
      return;
    }
    const okNow = new Set(activeChecks.filter((c) => c.ok).map((c) => c.id));
    if (prevOkIdsRef.current === null) {
      prevOkIdsRef.current = okNow;
      return;
    }
    const newlyCompleted = activeChecks.find(
      (c) => c.ok && !prevOkIdsRef.current!.has(c.id),
    );
    prevOkIdsRef.current = okNow;
    if (!newlyCompleted) return;
    setObjToast(newlyCompleted.label);
    const t = window.setTimeout(() => setObjToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [paso, activeChecks]);

  const finish = async (publish: boolean) => {
    if (!bossOk) return;
    const proof = proofHash(leccion.id, gen.types, quizSeed, leccion.xp);
    const ok = markDoneVerified(leccion.id, {
      blockTypes: gen.types,
      quizSeed,
      proof,
    });
    if (!ok) return;

    const orderCourses: readonly Leccion["curso"][] = ["html", "css", "js"];
    const orderedPath = orderCourses.flatMap((c) =>
      LECCIONES.filter((l) => l.curso === c).sort((a, b) => a.orden - b.orden),
    );
    const idx = orderedPath.findIndex((l) => l.id === leccion.id);
    const nextLesson = idx >= 0 && idx + 1 < orderedPath.length ? orderedPath[idx + 1] : null;
    const courseLessons = orderedPath.filter((l) => l.curso === leccion.curso);
    const isWorldComplete = courseLessons[courseLessons.length - 1]?.id === leccion.id;

    let message = "Tu progreso quedó guardado.";
    if (publish) {
      const slug = `${leccion.id}-${quizSeed.toString(36).slice(0, 4)}`;
      const { publishProject } = await import("@/lib/projects");
      const r = await publishProject({
        slug,
        nombre: leccion.titulo,
        html: gen.srcDoc,
        bloques: gen.types,
      });
      message = r.message;
    }

    setDone(true);
    setCelebInfo({
      xp: bossFull.xp,
      message,
      nextLesson,
      isWorldComplete,
    });
  };

  return (
    <div className="flex flex-col gap-3">
      {celebInfo && (
        <LessonCelebrationOverlay
          leccion={leccion}
          nextLesson={celebInfo.nextLesson}
          xp={celebInfo.xp}
          message={celebInfo.message}
          isWorldComplete={celebInfo.isWorldComplete}
          savePayload={{
            slug: `${leccion.id}-${quizSeed.toString(36).slice(0, 4)}`,
            nombre: leccion.titulo,
            html: gen.srcDoc,
            bloques: gen.types,
          }}
          onClose={() => setCelebInfo(null)}
        />
      )}
      {/* Encabezado de la lección reemplazado por la barra de progreso con Bloqui + iconos animados */}
      <StepWizard
        paso={paso}
        max={done ? 3 : max}
        doneLesson={done}
        onGo={go}
      />

      {/* PASO 0: APRENDE (Personaje en la esquina inferior izquierda + Globo de texto con su propio scroll) */}
      {paso === 0 && currentDialog && (
        <section className="relative flex h-[calc(100dvh-205px)] min-h-0 flex-col pb-2 pr-1.5 md:pl-[250px] lg:pl-[310px]">
          {/* IMAGEN EN LA PARTE INFERIOR IZQUIERDA DE LA PÁGINA */}
          <div className="pointer-events-none fixed bottom-0 left-2 z-10 flex flex-col items-center sm:left-6 lg:left-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={
                leccion.curso === "html"
                  ? "/blokis/web/aprende-html.png"
                  : leccion.curso === "css"
                    ? "/blokis/web/aprende-css.png"
                    : tutorData.poses[currentDialog.pose ?? "wave"]
              }
              alt={tutorData.nombre}
              className="w-36 object-contain object-bottom sm:w-48 md:w-60 lg:w-72"
            />
          </div>

          {/* GLOBO DE TEXTO EN EL ESPACIO SOBRANTE CON SU PROPIO SCROLL */}
          <div className="relative flex h-full min-h-0 flex-1 flex-col rounded-3xl border-4 border-[#1a1523] bg-white p-4 shadow-[6px_6px_0_#1a1523] md:p-6">
            {/* Pico/cola del globo apuntando al personaje en la esquina inferior izquierda */}
            <span
              aria-hidden
              className="hidden md:block absolute -left-4 bottom-14 h-7 w-7 rotate-45 border-b-4 border-l-4 border-[#1a1523] bg-white"
            />

            {/* Cabecera fija del globo */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b-2 border-[#1a1523]/10 pb-3">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="flex items-center gap-2 font-display text-lg font-extrabold text-[#1a1523] md:text-xl">
                  <Icon name="book" size={20} />
                  Aprende con {tutorData.nombre}
                </h2>
                <span
                  style={{ backgroundColor: tutorData.color }}
                  className="rounded-full border-2 border-[#1a1523] px-2.5 py-0.5 font-display text-xs font-black text-white"
                >
                  {tutorData.rol}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  {dialogoSteps.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setDialogIdx(idx)}
                      aria-label={`Diálogo ${idx + 1}`}
                      className={`h-2.5 rounded-full border border-[#1a1523] transition-all ${
                        idx === safeDialogIdx
                          ? "w-6 bg-[#FF6B35]"
                          : idx < safeDialogIdx
                            ? "w-2.5 bg-[#22C55E]"
                            : "w-2.5 bg-[#fff8ec]"
                      }`}
                    />
                  ))}
                </div>
                <span className="rounded-full border-2 border-[#1a1523] bg-[#fff8ec] px-2.5 py-0.5 text-xs font-black tabular-nums">
                  {safeDialogIdx + 1} / {dialogoSteps.length}
                </span>
              </div>
            </div>

            {/* Cuerpo del globo con su propio scroll interno */}
            <div
              ref={bubbleScrollRef}
              className="my-3 flex flex-1 flex-col gap-4 overflow-y-auto pr-1"
            >
              <div className="rounded-2xl border-2 border-[#1a1523]/15 bg-[#fff8ec] p-4">
                <p className="text-base leading-relaxed font-bold text-[#1a1523] md:text-lg">
                  {currentDialog.texto}
                </p>

                {currentDialog.nota && (
                  <p className="mt-3 flex items-start gap-2 rounded-xl border-2 border-[#1a1523]/15 bg-white px-3.5 py-2.5 text-xs font-bold text-[#3d354b] md:text-sm">
                    <Icon name="lightbulb" size={16} className="mt-0.5 shrink-0 text-[#FF6B35]" />
                    <span>{currentDialog.nota}</span>
                  </p>
                )}
              </div>

              {/* Ejemplo visual + código cuando este diálogo incluye snippet */}
              {dialogSnippet && (
                <div className="grid gap-3 lg:grid-cols-2">
                  <div className="overflow-hidden rounded-2xl border-2 border-[#1a1523] bg-[var(--background)]">
                    <div className="flex items-center gap-1.5 bg-black/5 px-3 py-1.5 text-xs font-black">
                      <Icon name="play" size={13} />
                      Así lo ve el navegador
                    </div>
                    <iframe
                      title={`Ejemplo ${leccion.titulo}`}
                      sandbox="allow-scripts"
                      srcDoc={dialogSnippet.preview}
                      className="h-[190px] w-full bg-white"
                    />
                  </div>
                  <div className="flex flex-col">
                    <div className="mb-1 flex items-center gap-1.5 text-xs font-black">
                      <Icon name="keyboard" size={13} />
                      Código HTML del ejemplo
                    </div>
                    <CodeView
                      key={`${leccion.id}-${safeDialogIdx}`}
                      html={dialogSnippet.html}
                      css={dialogSnippet.css}
                      js={dialogSnippet.js}
                      hideEmpty
                    />
                  </div>
                </div>
              )}

              {/* Guía gráfica de bloques y etiquetas de esta lección */}
              {(LESSON_BLOCKS[leccion.id]?.length ?? 0) > 0 && (
                <div className="border-t-2 border-[#1a1523]/10 pt-3">
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-black text-[#1a1523]">
                    <Icon name="bricks" size={14} className="text-[#FF6B35]" />
                    <span>Bloques que usarás hoy (búscalos en ★ Lección):</span>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {(LESSON_BLOCKS[leccion.id] ?? []).map((type) => {
                      const info = BLOCK_CARD_INFO[type];
                      if (!info) return null;
                      return (
                        <div
                          key={type}
                          className="flex flex-col gap-0.5 rounded-xl border-2 border-[#1a1523] bg-[#FFF8EC] px-3 py-2 shadow-[2px_2px_0_#1a1523]"
                        >
                          <div className="flex items-center justify-between gap-1.5">
                            <span className="rounded-md bg-[#FF6B35] px-1.5 py-0.5 font-mono text-[11px] font-black text-white">
                              {info.nombre}
                            </span>
                            <code className="font-mono text-[11px] font-black text-[#1a1523]">
                              {info.tag}
                            </code>
                          </div>
                          <p className="mt-0.5 text-xs font-medium text-[#3d354b]">
                            {info.desc}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Pie fijo del globo con botones Anterior / Siguiente */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t-2 border-[#1a1523]/10 pt-3">
              <button
                type="button"
                onClick={() => setDialogIdx((i) => Math.max(0, i - 1))}
                disabled={safeDialogIdx === 0}
                className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#1a1523] bg-white px-4 py-2 text-sm font-black disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Icon name="arrowLeft" size={16} />
                Anterior
              </button>

              {safeDialogIdx < dialogoSteps.length - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setDialogIdx((i) => Math.min(dialogoSteps.length - 1, i + 1))
                  }
                  className="brutal-btn inline-flex items-center gap-2 rounded-2xl border-3 border-[#1a1523] bg-[#FFC700] px-5 py-2.5 font-display text-base font-black text-[#1a1523]"
                >
                  Siguiente explicación
                  <Icon name="arrowRight" size={17} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => unlock(1)}
                  className="brutal-btn inline-flex items-center gap-2 rounded-2xl border-3 border-[#1a1523] bg-[#FF6B35] px-6 py-2.5 font-display text-base font-black text-[#1a1523]"
                >
                  ¡Entendido! Ir a la Misión
                  <Icon name="target" size={18} />
                </button>
              )}
            </div>
          </div>
        </section>
      )}

      {/* PASO 1: MISIÓN (Pantalla libre para bloques + botones para ver misión/objetivos + toast "Objetivo listo") */}
      {paso === 1 && (() => {
        const misionTutorId = tutorDeMision(leccion.id);
        const misionTutor = PERSONAJES[misionTutorId];
        const doneChecks = misionFull.checks.filter((c) => c.ok).length;
        const totalChecks = misionFull.checks.length;

        return (
          <div className="relative flex flex-col gap-3">
            {/* Barra compacta superior: deja toda la pantalla libre para arrastrar bloques */}
            <div className="flex flex-wrap items-center gap-2 rounded-2xl border-3 border-[#1a1523] bg-white p-2.5 shadow-[4px_4px_0_#1a1523]">
              <button
                type="button"
                onClick={() => go(0)}
                className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#1a1523] bg-[#fff8ec] px-3 py-2 text-xs font-black sm:text-sm"
              >
                <Icon name="arrowLeft" size={15} />
                Aprende
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowMissionBox((v) => !v);
                  setShowObjBox(false);
                }}
                aria-expanded={showMissionBox}
                className={`inline-flex items-center gap-2 rounded-xl border-2 border-[#1a1523] px-3.5 py-2 text-xs font-black transition-all sm:text-sm ${
                  showMissionBox
                    ? "bg-[#1a1523] text-white"
                    : "bg-[#FDF2F8] text-[#1a1523] hover:bg-[#FCE7F3]"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={misionTutor.poses.wave}
                  alt={misionTutor.nombre}
                  className="h-5 w-5 object-contain"
                />
                <span>¿Qué debo hacer? ({misionTutor.nombre})</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowObjBox((v) => !v);
                  setShowMissionBox(false);
                }}
                aria-expanded={showObjBox}
                className={`inline-flex items-center gap-1.5 rounded-xl border-2 border-[#1a1523] px-3.5 py-2 text-xs font-black transition-all sm:text-sm ${
                  showObjBox
                    ? "bg-[#1a1523] text-white"
                    : missionOk
                      ? "bg-emerald-100 text-emerald-950"
                      : "bg-[#fff8ec] text-[#1a1523]"
                }`}
              >
                <Icon name="target" size={15} />
                <span>
                  Objetivos {doneChecks}/{totalChecks}
                </span>
              </button>

              <button
                type="button"
                onClick={() => unlock(2)}
                disabled={!missionOk}
                className={`ml-auto inline-flex items-center justify-center gap-1.5 rounded-xl border-2 border-[#1a1523] px-4 py-2 text-xs font-black transition-all sm:text-sm ${
                  missionOk
                    ? "brutal-btn bg-[#FF6B35] text-[#1a1523]"
                    : "cursor-not-allowed bg-black/10 opacity-50"
                }`}
              >
                <span>{missionOk ? "¡Misión lista! Ir al Quiz" : "Completa los objetivos"}</span>
                <Icon name="check" size={15} />
              </button>
            </div>

            {/* Recuadro desplegable al hacer clic en "¿Qué debo hacer?" */}
            {showMissionBox && (
              <div className="rounded-2xl bg-white p-4">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-black text-[#1a1523]">
                    Tu misión con {misionTutor.nombre}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowMissionBox(false)}
                    className="rounded-lg bg-[#fff8ec] px-2.5 py-0.5 text-xs font-black"
                  >
                    Cerrar
                  </button>
                </div>
                <TutorBubble
                  who={misionTutorId}
                  label="Misión"
                  text={leccion.mision}
                />
                <TutorBubble
                  who={TUTOR_LAB}
                  label="Pista de Blady"
                  text={textoPista(leccion)}
                  className="mt-2"
                />
              </div>
            )}

            {/* Recuadro desplegable al hacer clic en "Objetivos" */}
            {showObjBox && (
              <div className="relative">
                <Objetivos checks={misionFull.checks} showHints />
              </div>
            )}

            {/* Aviso flotante automático cada vez que se cumple un objetivo */}
            {objToast && (
              <div
                role="status"
                aria-live="polite"
                className="animate-bw-fade-up pointer-events-none fixed right-4 bottom-4 z-50 flex items-center gap-3 rounded-2xl border-3 border-[#1a1523] bg-[#22C55E] px-4 py-3 text-white shadow-[5px_5px_0_#1a1523]"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-[#1a1523] bg-white text-[#15803d]">
                  <Icon name="check" size={18} />
                </span>
                <div>
                  <div className="font-display text-sm font-black leading-tight">
                    ¡Objetivo listo!
                  </div>
                  <div className="text-xs font-bold text-white/95">
                    {objToast}
                  </div>
                </div>
              </div>
            )}

            <MiniEditor
              key={`${leccion.id}-mision`}
              lessonId={leccion.id}
              curso={leccion.curso}
              gen={gen}
              onChange={setGen}
              showFiles={leccion.curso !== "html" || leccion.orden >= 7}
              previewTitle={leccion.id}
              starterXml={starterMision}
              instruccion={<>Misión: {leccion.mision}</>}
              estado={
                missionOk ? (
                  <>
                    <Icon name="check" size={13} className="inline -mt-0.5" /> Lista
                  </>
                ) : (
                  <>
                    <Icon name="bricks" size={13} className="inline -mt-0.5" />{" "}
                    {doneChecks}/{totalChecks}
                  </>
                )
              }
            />
          </div>
        );
      })()}

      {/* PASO 2: QUIZ (preguntas obligatorias al 100% para pasar al Boss Final) */}
      {paso === 2 && (
        <section className="w-full rounded-3xl border-4 border-[#1a1523] bg-white p-4 md:p-8 block-shadow">
          <h2 className="flex items-center gap-2 font-display text-2xl md:text-3xl font-extrabold">
            <Icon name="check" size={26} />
            Quiz de verificación ({quizMixed.length} preguntas · 100%)
          </h2>
          <TutorBubble
            who={tutorDeMision(leccion.id)}
            label="Desafío rápido"
            text={`Responde correctamente las ${quizMixed.length} preguntas para demostrar que dominaste el tema y desbloquear el Boss Final de Rocket.`}
            className="mt-3"
          />
          {mounted ? (
            <QuizHard
              key={quizSeed}
              quiz={quizMixed}
              onPass={() => {
                setQuizPassed(true);
                setShowBossIntro(true);
                unlock(3);
              }}
            />
          ) : (
            <p className="mt-2 flex items-center gap-1.5 text-sm opacity-70">
              <Icon name="hourglass" size={14} />
              Cargando quiz...
            </p>
          )}
          {quizPassed && (
            <div className="mt-3 rounded-xl border-2 border-dashed p-3 text-sm md:text-base">
              <button
                type="button"
                onClick={() => setShowSol(!showSol)}
                className="font-bold underline"
              >
                {showSol ? "Ocultar referencia" : "Ver referencia de código"}
              </button>
              {showSol && (
                <pre className="mt-2 overflow-auto rounded-xl bg-black p-3 text-xs text-green-200 md:text-sm">
                  {leccion.solucion}
                </pre>
              )}
            </div>
          )}
          <div className="mt-4 flex gap-2 rounded-2xl border-2 border-[#1a1523] bg-[var(--background)] p-2">
            <button
              type="button"
              onClick={() => go(1)}
              className="flex items-center gap-1.5 rounded-xl border-2 border-[#1a1523] bg-white px-4 py-3 text-sm font-bold md:text-base"
            >
              <Icon name="arrowLeft" size={16} />
              Volver a Misión
            </button>
            {quizPassed && (
              <button
                type="button"
                onClick={() => go(3)}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#a855f7] py-3 text-sm font-extrabold text-white md:text-lg"
              >
                Ir al Boss Final
                <Icon name="boss" size={18} />
              </button>
            )}
          </div>
        </section>
      )}

      {/* PASO 3: BOSS FINAL (Reto específico de la lección con Rocket) */}
      {paso === 3 && (() => {
        const bossTutor = PERSONAJES[TUTOR_BOSS];
        const doneChecks = bossFull.checks.filter((c) => c.ok).length;
        const totalChecks = bossFull.checks.length;
        return (
          <div className="flex flex-col gap-3">
            {showBossIntro && (
              <BossEntranceOverlay onDone={() => setShowBossIntro(false)} />
            )}
            {/* Barra compacta de acciones para dejar la pantalla libre al colocar bloques */}
            <div className="flex flex-wrap items-center gap-2 rounded-2xl border-3 border-[#1a1523] bg-white p-2.5 shadow-[4px_4px_0_#1a1523]">
              <button
                type="button"
                onClick={() => go(2)}
                className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#1a1523] bg-[#fff8ec] px-3 py-2 text-xs font-black sm:text-sm"
              >
                <Icon name="arrowLeft" size={15} />
                Quiz
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowMissionBox((v) => !v);
                  setShowObjBox(false);
                }}
                aria-expanded={showMissionBox}
                className={`inline-flex items-center gap-2 rounded-xl border-2 border-[#1a1523] px-3.5 py-2 text-xs font-black transition-all sm:text-sm ${
                  showMissionBox
                    ? "bg-[#1a1523] text-white"
                    : "bg-[#FEF2F2] text-[#1a1523] hover:bg-[#FEE2E2]"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={bossTutor.poses.wave}
                  alt={bossTutor.nombre}
                  className="h-5 w-5 object-contain"
                />
                <span>¿Qué debo hacer? ({bossTutor.nombre})</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowObjBox((v) => !v);
                  setShowMissionBox(false);
                }}
                aria-expanded={showObjBox}
                className={`inline-flex items-center gap-1.5 rounded-xl border-2 border-[#1a1523] px-3.5 py-2 text-xs font-black transition-all sm:text-sm ${
                  showObjBox
                    ? "bg-[#1a1523] text-white"
                    : bossOk
                      ? "bg-emerald-100 text-emerald-950"
                      : "bg-[#fff8ec] text-[#1a1523]"
                }`}
              >
                <Icon name="target" size={15} />
                <span>
                  Objetivos {doneChecks}/{totalChecks}
                </span>
              </button>

              <button
                type="button"
                onClick={() => finish(false)}
                disabled={!bossOk}
                className={`ml-auto inline-flex items-center justify-center gap-1.5 rounded-xl border-2 border-[#1a1523] px-4 py-2 text-xs font-black transition-all sm:text-sm ${
                  bossOk
                    ? "brutal-btn bg-[#a855f7] text-white"
                    : "cursor-not-allowed bg-black/10 opacity-50"
                }`}
              >
                <Icon name="checkCircle" size={15} />
                <span>
                  {bossOk
                    ? `Terminar +${leccion.xp} XP`
                    : "Completa el Boss"}
                </span>
              </button>
            </div>

            {/* Recuadro desplegable al hacer clic en "¿Qué debo hacer?" */}
            {showMissionBox && (
              <div className="rounded-2xl bg-white p-4">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 font-display text-sm font-black text-[#1a1523]">
                    <Icon name="boss" size={16} />
                    Boss Final — Reto de {bossTutor.nombre}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowMissionBox(false)}
                    className="rounded-lg bg-[#fff8ec] px-2.5 py-0.5 text-xs font-black"
                  >
                    Cerrar
                  </button>
                </div>
                <TutorBubble
                  who={TUTOR_BOSS}
                  label="Reto Boss"
                  text={textoBoss(leccion)}
                />
                <p className="mt-2 rounded-xl border-2 border-[#a855f7]/30 bg-[#a855f7]/10 p-3 text-sm font-bold text-[#1a1523]">
                  {leccion.boss}
                </p>
                <ul className="mt-2 ml-5 list-disc text-xs font-medium text-[#3d354b]">
                  {getBossChecklist(leccion).map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
                {!isQuizUnlocked && (
                  <p className="mt-2 flex items-center gap-1.5 text-xs font-bold text-red-600">
                    <Icon name="lock" size={14} />
                    Aprueba las 3 preguntas del Quiz primero.
                  </p>
                )}
                <div className="mt-2">
                  <button
                    type="button"
                    onClick={() =>
                      setHintIdx((i) => Math.min(i + 1, leccion.pistas.length))
                    }
                    className="flex items-center gap-1.5 text-xs font-bold underline"
                  >
                    <Icon name="lightbulb" size={14} />
                    Ver pista ({hintIdx}/{leccion.pistas.length})
                  </button>
                  {hintIdx > 0 && (
                    <ul className="mt-1 ml-5 list-disc text-xs">
                      {leccion.pistas.slice(0, hintIdx).map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}

            {/* Recuadro desplegable al hacer clic en "Objetivos" */}
            {showObjBox && (
              <div className="relative">
                <Objetivos checks={bossFull.checks} showHints />
              </div>
            )}

            {/* Aviso flotante automático cada vez que se cumple un objetivo */}
            {objToast && (
              <div
                role="status"
                aria-live="polite"
                className="animate-bw-fade-up pointer-events-none fixed right-4 bottom-4 z-50 flex items-center gap-3 rounded-2xl border-3 border-[#1a1523] bg-[#22C55E] px-4 py-3 text-white shadow-[5px_5px_0_#1a1523]"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-[#1a1523] bg-white text-[#15803d]">
                  <Icon name="check" size={18} />
                </span>
                <div>
                  <div className="font-display text-sm font-black leading-tight">
                    ¡Objetivo listo!
                  </div>
                  <div className="text-xs font-bold text-white/95">
                    {objToast}
                  </div>
                </div>
              </div>
            )}

            <MiniEditor
              key={`${leccion.id}-boss`}
              lessonId={leccion.id}
              curso={leccion.curso}
              gen={gen}
              onChange={setGen}
              showFiles={leccion.curso !== "html" || leccion.orden >= 7}
              previewTitle={leccion.id}
              starterXml={starterBoss}
              storageSuffix="boss"
              instruccion={<>Boss: {leccion.boss}</>}
              estado={
                <>
                  {bossOk ? (
                    <>
                      <Icon name="check" size={13} className="inline -mt-0.5" />{" "}
                      Verificable
                    </>
                  ) : (
                    <>
                      <Icon name="bricks" size={13} className="inline -mt-0.5" />{" "}
                      {doneChecks}/{totalChecks}
                    </>
                  )}
                </>
              }
              onPublish={() => finish(false)}
              publishLabel={`Terminar +${leccion.xp} XP`}
            />
          </div>
        );
      })()}
    </div>
  );
}

function Objetivos({
  checks,
  showHints = false,
}: {
  checks: CheckResult[];
  showHints?: boolean;
}) {
  if (!checks.length) return null;
  const done = checks.filter((c) => c.ok).length;
  const allDone = done === checks.length;
  return (
    <section
      className={`rounded-2xl p-3 ${allDone ? "bg-green-50" : "bg-white"}`}
    >
      <h3 className="flex items-center gap-2 font-display text-sm font-extrabold">
        <Icon name="target" size={16} />
        Objetivos {done}/{checks.length}
        {allDone && <Icon name="check" size={15} className="text-green-600" />}
      </h3>
      <ul className="mt-1.5 flex flex-col gap-1 text-sm">
        {checks.map((c) => (
          <li key={c.id} className="flex items-start gap-1.5">
            <Icon
              name={c.ok ? "check" : "circle"}
              size={14}
              className={`mt-0.5 shrink-0 ${c.ok ? "text-green-600" : "opacity-30"}`}
            />
            <span className={c.ok ? "line-through opacity-60" : ""}>
              {c.label}
              {!c.ok && showHints && (
                <span className="block text-xs opacity-70">{c.hint}</span>
              )}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function QuizHard({
  quiz,
  onPass,
}: {
  quiz: Leccion["quiz"];
  onPass: () => void;
}) {
  const { notify } = useNotice();
  const [ans, setAns] = useState<Record<number, number>>({});
  const [ok, setOk] = useState(false);
  const [fails, setFails] = useState(0);
  const [lockUntil, setLockUntil] = useState(0);
  const [now, setNow] = useState(0);
  useEffect(() => {
    if (!lockUntil) return;
    const t = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(t);
  }, [lockUntil]);
  if (!quiz.length) return <p className="text-sm opacity-70">Sin quiz.</p>;
  const locked = now < lockUntil;
  const answered = quiz.filter((_, i) => ans[i] !== undefined).length;
  const pct = Math.round((answered / quiz.length) * 100);
  return (
    <div className="mt-3 flex flex-col gap-3">
      <div>
        <div className="mb-1 flex justify-between text-xs font-bold md:text-sm">
          <span>
            Respondidas {answered}/{quiz.length}
          </span>
          <span>{pct}%</span>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-black/10">
          <div
            className="h-full rounded-full bg-[#FFC700] transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {quiz.map((q, i) => (
          <div
            key={i}
            className="rounded-2xl border-2 border-[#1a1523]/20 p-3 md:p-4"
          >
            <p className="text-base font-bold md:text-lg">
              {i + 1}. {q.q}
            </p>
            <div className="mt-2 grid gap-2">
              {q.opciones.map((op, j) => (
                <button
                  key={j}
                  type="button"
                  onClick={() => setAns({ ...ans, [i]: j })}
                  className={`rounded-xl border-2 px-3 py-2 text-left text-sm font-bold md:py-3 md:text-base ${ans[i] === j ? "border-[#1a1523] bg-[#FFC700]/40" : "border-black/10 hover:border-black/30"}`}
                >
                  {op}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button
        type="button"
        disabled={locked}
        onClick={() => {
          const pass = quiz.every((q, i) => ans[i] === q.correcta);
          if (pass) {
            setOk(true);
            onPass();
          } else {
            const f = fails + 1;
            setFails(f);
            const until = Date.now() + Math.min(20000, f * 5000);
            setLockUntil(until);
            setNow(Date.now());
            notify(`Aún no (intento ${f}) — repasa y reintenta`, "error");
          }
        }}
        className="rounded-2xl bg-[#1a1523] py-3 text-base font-extrabold text-white disabled:opacity-50 md:py-4 md:text-lg"
      >
        {locked
          ? `Espera ${Math.max(1, Math.ceil((lockUntil - now) / 1000))}s...`
          : "Comprobar quiz"}
      </button>
      {ok && (
        <p className="flex items-center gap-1.5 text-sm font-bold text-green-600 md:text-base">
          <Icon name="check" size={16} />
          Quiz superado — ya puedes ir al Boss Final
          <Icon name="boss" size={16} />
        </p>
      )}
    </div>
  );
}
