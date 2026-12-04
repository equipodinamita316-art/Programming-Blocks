// Verificador declarativo por lección.
// Cada lección declara 2-4 objetivos comprobables sobre el código GENERADO
// (tags HTML, propiedades CSS, patrones JS) y sobre los bloques usados.
// El motor es data-only: sin funciones, fácil de testear y de ampliar.

export type CheckCtx = {
  types: string[];
  typeSet: Set<string>;
  html: string;
  css: string;
  js: string;
  count: number;
};

export type Regla = {
  id: string;
  label: string; // objetivo (positivo, se muestra al niño)
  hint: string; // pista si aún no se cumple
  anyType?: string[]; // al menos uno de estos bloques
  allType?: string[]; // todos estos bloques
  minType?: Array<[string, number]>; // conteo mínimo por bloque
  minBlocks?: number; // conteo mínimo total de bloques
  tags?: string[]; // todos estos tags presentes en el HTML
  anyTag?: string[]; // al menos uno de estos tags
  html?: string[]; // todos estos regex presentes en el HTML
  css?: string[]; // todos estos regex presentes en el CSS
  anyCss?: string[]; // al menos uno de estos regex
  js?: string[]; // todos estos regex presentes en el JS
  anyJs?: string[]; // al menos uno de estos regex
};

const tagRe = (t: string) => new RegExp(`<${t}\\b`, "i");

export function evaluarRegla(r: Regla, c: CheckCtx): boolean {
  if (r.minBlocks && c.count < r.minBlocks) return false;
  if (r.anyType && !r.anyType.some((t) => c.typeSet.has(t))) return false;
  if (r.allType && !r.allType.every((t) => c.typeSet.has(t))) return false;
  if (r.minType && !r.minType.every(([t, n]) => c.types.filter((x) => x === t).length >= n)) return false;
  if (r.tags && !r.tags.every((t) => tagRe(t).test(c.html))) return false;
  if (r.anyTag && !r.anyTag.some((t) => tagRe(t).test(c.html))) return false;
  if (r.html && !r.html.every((p) => new RegExp(p, "i").test(c.html))) return false;
  if (r.css && !r.css.every((p) => new RegExp(p, "i").test(c.css))) return false;
  if (r.anyCss && !r.anyCss.some((p) => new RegExp(p, "i").test(c.css))) return false;
  if (r.js && !r.js.every((p) => new RegExp(p, "i").test(c.js))) return false;
  if (r.anyJs && !r.anyJs.some((p) => new RegExp(p, "i").test(c.js))) return false;
  return true;
}

// Regex reutilizados
const HAS_HTTPS = 'href="https?://';
const HAS_SRC = 'src="https?://';
const EVENT = "onclick|addEventListener";

export const REGLAS: Record<string, Regla[]> = {
  // ================= HTML MISIÓN (Práctica guiada inicial · 2-3 objetivos) =================
  "html-1": [
    { id: "h1", label: "Un título principal <h1>", hint: "Arrastra el bloque 'título <h1..h6>' y déjalo en h1.", tags: ["h1"] },
    { id: "p", label: "Un párrafo <p>", hint: "Añade el bloque 'párrafo <p>' debajo del título.", tags: ["p"] },
  ],
  "html-2": [
    { id: "head", label: "Configurar <title> con el bloque 'head <head>'", hint: "Usa el bloque 'head <head>' para definir el título de la pestaña.", anyType: ["bw_head"], tags: ["title"] },
    { id: "body", label: "Un <h1> y un <p> para el <body>", hint: "Añade un título h1 y un párrafo.", tags: ["h1", "p"] },
  ],
  "html-3": [
    { id: "div", label: "Un contenedor <div> con id válido", hint: "Arrastra el bloque 'contenedor <div>' con un id como 'caja'.", tags: ["div"], html: ['<div\\s+id="[A-Za-z][A-Za-z0-9_-]*"'] },
    { id: "p_hr", label: "Un párrafo <p> y un elemento vacío (<hr> o <br>)", hint: "Mete un 'párrafo <p>' y añade 'línea separadora <hr>' o 'salto de línea <br>'.", tags: ["p"], anyTag: ["hr", "br"] },
  ],
  "html-4": [
    { id: "comment", label: "Un comentario HTML <!-- -->", hint: "Usa el bloque 'comentario <!-- -->'.", anyType: ["bw_comment"], html: ["<!--"] },
    { id: "h1_h2", label: "Encabezados <h1> y <h2> con un párrafo <p>", hint: "Añade un título en h1, otro en h2 y un párrafo.", tags: ["h1", "h2", "p"] },
  ],
  "html-5": [
    { id: "strong", label: "Texto importante con <strong>", hint: "Usa 'formato <...>' eligiendo strong.", tags: ["strong"] },
    { id: "em", label: "Énfasis con <em>", hint: "Usa otro bloque 'formato <...>' eligiendo em.", tags: ["em"] },
  ],
  "html-6": [
    { id: "ext", label: "Enlace externo con https://", hint: "Usa 'enlace <a>' con una dirección https://.", tags: ["a"], html: [HAS_HTTPS] },
    { id: "int", label: "Enlace interno a una sección (#id)", hint: "Añade otro 'enlace <a>' cuyo href empiece con # (ej: #contacto).", html: ['href="#[^"]+'] },
  ],
  "html-7": [
    { id: "img", label: "Imagen <img> con atributo alt descriptivo", hint: "Arrastra 'imagen <img>' y escribe una descripción en alt.", tags: ["img"], html: ['alt="[^"]+'] },
    { id: "size", label: "Dimensiones width y height definidas", hint: "Verifica que width y height tengan números (ej: 300 y 150).", html: ['width="[0-9]+', 'height="[0-9]+'] },
  ],
  "html-8": [
    { id: "ul", label: "Lista desordenada <ul> con elementos <li>", hint: "Usa 'lista <ul>' o 'lista contenedora <ul>'.", tags: ["ul", "li"] },
    { id: "ol", label: "Lista ordenada <ol> con elementos <li>", hint: "Añade otra lista pero eligiendo <ol>.", tags: ["ol", "li"] },
  ],
  "html-9": [
    { id: "audio", label: "Reproductor de audio <audio controls>", hint: "Arrastra el bloque 'audio <audio>'.", tags: ["audio"], html: ["controls"] },
    { id: "video", label: "Reproductor de video <video controls>", hint: "Arrastra el bloque 'video <video>'.", tags: ["video"], html: ["controls"] },
  ],
  "html-10": [
    { id: "div", label: "Un contenedor de bloque <div>", hint: "Arrastra el bloque 'contenedor <div>'.", tags: ["div"] },
    { id: "span", label: "Un contenedor en línea <span>", hint: "Arrastra el bloque 'en línea <span>'.", tags: ["span"] },
  ],
  "html-11": [
    { id: "layout", label: "Estructura básica <header>, <main> y <footer>", hint: "Usa tres bloques 'sección <...>' eligiendo header, main y footer.", tags: ["header", "main", "footer"] },
    { id: "h1", label: "Un título <h1> dentro de tu estructura", hint: "Mete un bloque 'título <h1..h6>' dentro de <header> o <main>.", tags: ["h1"] },
  ],
  "html-12": [
    { id: "article", label: "Un <article> con una <figure> (<figcaption>)", hint: "Usa 'sección <article>' y mete 'figura <figure>' dentro.", tags: ["article", "figure", "figcaption"] },
    { id: "time", label: "Fecha semántica <time>", hint: "Añade el bloque 'fecha <time>'.", tags: ["time"] },
  ],
  "html-13": [
    { id: "table", label: "Tabla <table> con <caption>, <thead> y <tbody>", hint: "Arrastra 'tabla <table>' o 'tabla pro <table>'.", tags: ["table", "caption", "thead", "tbody", "th"] },
    { id: "h1", label: "Un título <h1> presentando la tabla", hint: "Añade un bloque 'título <h1..h6>' arriba.", tags: ["h1"] },
  ],
  "html-14": [
    { id: "form", label: "Formulario <form> con action y method", hint: "Arrastra el bloque 'formulario <form>'.", tags: ["form", "button"], html: ['action="[^"]+', 'method="(GET|POST)"'] },
    { id: "input", label: "Un campo <input> con <label> dentro", hint: "Mete un bloque 'campo <input>' dentro del formulario.", tags: ["input", "label"] },
  ],
  "html-15": [
    { id: "form", label: "Formulario <form> con <label for>", hint: "Usa 'formulario <form>' y mete campos dentro.", tags: ["form", "label", "input"] },
    { id: "two", label: "Al menos 2 campos <input> (ej. text y email)", hint: "Mete 2 bloques 'campo <input>' dentro del formulario.", html: ["(<input\\b[\\s\\S]*?){2}"] },
  ],
  "html-16": [
    { id: "fieldset", label: "Grupo <fieldset> con <legend>", hint: "Arrastra 'grupo <fieldset>'.", tags: ["fieldset", "legend"] },
    { id: "controls", label: "Un desplegable <select> y un área <textarea>", hint: "Añade 'desplegable <select>' y 'área <textarea>'.", tags: ["select", "option", "textarea"] },
  ],
  "html-17": [
    { id: "form", label: "Un contenedor <form>", hint: "Arrastra el bloque 'formulario <form>'.", tags: ["form"] },
    { id: "valid", label: "Campo validado con min, max y required", hint: "Mete 'campo validado <input>' con valores en min y max.", anyType: ["bw_input_valid"], html: ['min="[^"]+', 'max="[^"]+', "required"] },
  ],
  "html-18": [
    { id: "meta", label: "Bloque 'head <head>' con UTF-8, viewport y <title>", hint: "Coloca 'head <head>' con title y description.", anyType: ["bw_head"], tags: ["title", "meta"], html: ['charset="UTF-8"', 'name="viewport"', 'name="description"'] },
    { id: "h1", label: "Un encabezado <h1> visible en la página", hint: "Añade un bloque 'título <h1..h6>' debajo.", tags: ["h1"] },
  ],
  "html-19": [
    { id: "a11y", label: "Caja accesible <div> con class, title y aria-label", hint: "Arrastra el bloque 'caja accesible <div>'.", anyType: ["bw_a11y"], html: ['class="[^"]+', 'title="[^"]+', 'aria-label="[^"]+'] },
    { id: "img", label: "Imagen <img> con texto alternativo alt", hint: "Añade una 'imagen <img>' con descripción en alt.", tags: ["img"], html: ['alt="[^"]+'] },
  ],
  "html-20": [
    { id: "head", label: "Configuración <head> con <title>", hint: "Coloca 'head <head>' al inicio.", anyType: ["bw_head"], tags: ["title"] },
    { id: "sem", label: "Esqueleto semántico <header>, <nav>, <main> y <footer>", hint: "Usa bloques 'sección <...>' para header, nav, main y footer.", tags: ["header", "nav", "main", "footer"] },
    { id: "h1", label: "Título principal <h1> del sitio", hint: "Añade un bloque 'título <h1..h6>' en h1.", tags: ["h1"] },
  ],

  // ================= CSS MISIÓN (25 lecciones · Hojas separadas index.html + estilos.css) =================
  "css-1": [
    { id: "link", label: "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)", hint: "Ve a la pestaña index.html, coloca 'enlazar hoja CSS' y escribe estilos.css.", html: ['href="estilos\\.css"'] },
    { id: "color", label: "Color y fondo para h1 en estilos.css", hint: "En estilos.css usa 'color selector' y escribe h1 en el selector.", css: ["h1\\s*\\{[^}]*color:", "h1\\s*\\{[^}]*background:"] },
    { id: "font", label: "Tamaño de fuente para p en estilos.css", hint: "En estilos.css usa 'fuente selector' y escribe p en el selector.", css: ["p\\s*\\{[^}]*font-size:"] },
  ],
  "css-2": [
    { id: "link", label: "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)", hint: "En index.html coloca el bloque 'enlazar hoja CSS' con estilos.css.", html: ['href="estilos\\.css"'] },
    { id: "comment", label: "Comentario CSS /* ... */ con texto en estilos.css", hint: "En estilos.css arrastra 'comentario CSS' y escribe una nota.", css: ["/\\*\\s*\\S[\\s\\S]*?\\*/"] },
    { id: "rule", label: "Regla CSS válida con selector, propiedad y valor", hint: "Usa 'regla selector' rellenando los 3 campos (ej. p, line-height, 1.8).", anyType: ["bw_css_rule"], css: ["(?:h1|p)\\s*\\{[^}]+:[^}]+\\}"] },
  ],
  "css-3": [
    { id: "link", label: "Conectar index.html con estilos.css (<link href=\"estilos.css\">)", hint: "En index.html coloca 'enlazar hoja CSS' con href estilos.css.", html: ['href="estilos\\.css"'] },
    { id: "card", label: "Estilo de caja para .card en estilos.css", hint: "En estilos.css usa 'caja selector' y escribe .card.", css: ["\\.card\\s*\\{[^}]*padding:"] },
    { id: "h1", label: "Color para h1 desde estilos.css", hint: "En estilos.css usa 'color selector' y escribe h1.", css: ["h1\\s*\\{[^}]*color:"] },
  ],
  "css-4": [
    { id: "cls_id", label: "Estilos para clase (.card) y para id (#titulo)", hint: "Escribe .card en un bloque y #titulo en otro dentro de estilos.css.", css: ["\\.card\\s*\\{", "#titulo\\s*\\{"] },
    { id: "comb", label: "Combinador CSS (.card > p o .card p)", hint: "Usa 'regla selector' con selector .card > p y una propiedad/valor.", css: ["\\.card\\s*>\\s*p\\s*\\{|\\.card\\s+p\\s*\\{"] },
  ],
  "css-5": [
    { id: "cascade", label: "Reglas en conflicto para p, .aviso y #ganador", hint: "Crea reglas separadas escribiendo p, .aviso y #ganador en sus selectores.", css: ["p\\s*\\{", "\\.aviso\\s*\\{", "#ganador\\s*\\{"] },
    { id: "color", label: "Colores aplicados en la cascada", hint: "Aplica color a cada uno para comprobar que gana #ganador.", css: ["color:"] },
  ],
  "css-6": [
    { id: "hex", label: "Color HEX (#...) aplicado a h1", hint: "Usa 'color selector' escribiendo h1.", css: ["h1\\s*\\{[^}]*#[0-9a-fA-F]{3,8}"] },
    { id: "alpha", label: "Color con transparencia rgba(...) o hsla(...) en .card", hint: "Usa 'regla selector' en .card con background y rgba(...) o hsla(...).", css: ["\\.card\\s*\\{[^}]*(?:rgba|hsla)\\("] },
  ],
  "css-7": [
    { id: "typo", label: "Tipografía y line-height en p", hint: "Usa 'tipografía selector' escribiendo p en el selector.", css: ["p\\s*\\{[^}]*font-family:", "line-height:"] },
    { id: "deco", label: "Formato uppercase o letter-spacing en h1", hint: "Usa 'texto selector' escribiendo h1 y eligiendo MAYÚSCULAS o espaciado.", css: ["h1\\s*\\{[^}]*(?:text-transform:\\s*uppercase|letter-spacing:\\s*[1-9])"] },
  ],
  "css-8": [
    { id: "grad", label: "Degradado en body", hint: "Usa 'degradado' o 'degradado radial'.", css: ["gradient\\("] },
    { id: "bg", label: "Fondo en .hero con background-image, size y no-repeat", hint: "Usa 'fondo selector' escribiendo .hero y un gradiente o URL.", css: ["\\.hero\\s*\\{[^}]*background-image:", "background-size:", "background-repeat:\\s*no-repeat"] },
  ],
  "css-9": [
    { id: "border", label: "Borde y esquinas redondeadas en .card", hint: "Usa 'borde selector' escribiendo .card.", css: ["\\.card\\s*\\{[^}]*border:", "border-radius:"] },
    { id: "shadow", label: "Sombra box-shadow y text-shadow en h1", hint: "Añade 'sombra dura' y 'sombra texto' escribiendo h1.", css: ["box-shadow:", "h1\\s*\\{[^}]*text-shadow:"] },
  ],
  "css-10": [
    { id: "pct", label: "Ancho relativo en % para .caja", hint: "Usa 'tamaño selector' en .caja con ancho en % (ej. 85%).", css: ["\\.caja\\s*\\{[^}]*width:\\s*\\d+%"] },
    { id: "rem", label: "Espaciado margin/padding en rem para .caja", hint: "Usa 'modelo caja' en .caja escribiendo valores en rem (ej. 1.5rem).", css: ["\\.caja\\s*\\{[^}]*\\d+(?:\\.\\d+)?rem"] },
  ],
  "css-11": [
    { id: "boxsizing", label: "box-sizing: border-box y margin/padding en .card", hint: "Usa 'modelo caja' en .card rellenando margin y padding.", css: ["\\.card\\s*\\{[^}]*margin:", "\\.card\\s*\\{[^}]*padding:", "box-sizing:\\s*border-box"] },
    { id: "border", label: "Borde visible en .card", hint: "Usa 'borde selector' escribiendo .card.", css: ["\\.card\\s*\\{[^}]*border:"] },
  ],
  "css-12": [
    { id: "maxw", label: "width y max-width en .contenedor", hint: "Usa 'tamaño selector' escribiendo .contenedor, ancho 100% y max-ancho 600px.", css: ["\\.contenedor\\s*\\{[^}]*width:", "max-width:"] },
    { id: "minh", label: "Altura mínima min-height en .contenedor", hint: "Usa 'regla selector' en .contenedor con propiedad min-height.", css: ["\\.contenedor\\s*\\{[^}]*min-height:"] },
  ],
  "css-13": [
    { id: "ib", label: "display: inline-block en .tag", hint: "Usa 'display selector' escribiendo .tag y eligiendo inline-block.", css: ["\\.tag\\s*\\{[^}]*display:\\s*inline-block"] },
    { id: "box", label: "Padding y borde en .tag", hint: "Añade 'modelo caja' y 'borde selector' para .tag.", css: ["\\.tag\\s*\\{[^}]*padding:", "\\.tag\\s*\\{[^}]*border:"] },
  ],
  "css-14": [
    { id: "rel", label: "Padre .card con position: relative", hint: "Usa 'posición selector' escribiendo .card con tipo relative.", css: ["\\.card\\s*\\{[^}]*position:\\s*relative"] },
    { id: "abs", label: "Insignia .badge con position: absolute y coordenadas", hint: "Usa 'posición selector' escribiendo .badge con absolute, top y left.", css: ["\\.badge\\s*\\{[^}]*position:\\s*absolute", "top:"] },
  ],
  "css-15": [
    { id: "size", label: "Ancho y alto limitados en .ventana", hint: "Usa 'tamaño selector' en .ventana definiendo ancho y alto (ej. 90px).", css: ["\\.ventana\\s*\\{[^}]*width:", "\\.ventana\\s*\\{[^}]*height:"] },
    { id: "ov", label: "overflow: auto o hidden en .ventana", hint: "Usa 'overflow selector' escribiendo .ventana.", css: ["\\.ventana\\s*\\{[^}]*overflow:\\s*(?:auto|hidden|scroll)"] },
  ],
  "css-16": [
    { id: "flex", label: "display: flex y gap en .galeria", hint: "Usa 'flex selector' escribiendo .galeria.", css: ["\\.galeria\\s*\\{[^}]*display:\\s*flex", "gap:"] },
    { id: "wrap", label: "flex-wrap: wrap en .galeria", hint: "Usa 'permitir salto de línea' escribiendo .galeria.", css: ["\\.galeria\\s*\\{[^}]*flex-wrap:\\s*wrap"] },
  ],
  "css-17": [
    { id: "grid", label: "display: grid y columnas en .grid", hint: "Usa 'grid selector' escribiendo .grid.", css: ["\\.grid\\s*\\{[^}]*display:\\s*grid", "grid-template-columns:"] },
    { id: "card", label: "Tarjetas .card estilizadas", hint: "Usa 'tarjeta brutal' escribiendo .card.", css: ["\\.card\\s*\\{[^}]*border:"] },
  ],
  "css-18": [
    { id: "grid", label: "Cuadrícula base en .grid", hint: "Usa 'grid selector' escribiendo .grid.", css: ["\\.grid\\s*\\{[^}]*display:\\s*grid"] },
    { id: "media", label: "Regla @media (max-width) con cambios internos", hint: "Usa 'media móvil' escribiendo 768 y mete reglas dentro.", css: ["@media\\(max-width:768px\\)\\{\\s*\\S"] },
  ],
  "css-19": [
    { id: "fit", label: "object-fit y aspect-ratio en img", hint: "Usa 'imagen adaptable' escribiendo img.", css: ["img\\s*\\{[^}]*object-fit:", "aspect-ratio:"] },
    { id: "border", label: "Borde redondeado en img", hint: "Usa 'borde selector' escribiendo img.", css: ["img\\s*\\{[^}]*border:", "border-radius:"] },
  ],
  "css-20": [
    { id: "nth", label: "Pseudoclase :nth-child en li", hint: "Usa 'resaltar cada N' escribiendo li.", css: ["li:nth-child\\("] },
    { id: "hover", label: "Estado :hover en button con propiedad y valor", hint: "Usa 'pseudo selector' escribiendo button, :hover, background y un color.", css: ["button:hover\\{[^}]+:[^}]+\\}"] },
  ],
  "css-21": [
    { id: "trans", label: "transition declarada en .card o .btn", hint: "Usa 'transición selector' escribiendo .card o .btn.", css: ["(?:\\.card|\\.btn)\\s*\\{[^}]*transition:"] },
    { id: "hover", label: "Cambio de estado en :hover", hint: "Usa 'pseudo selector' (:hover) o 'hover agranda' escribiendo el selector.", css: ["(?:\\.card|\\.btn):hover"] },
  ],
  "css-22": [
    { id: "tf", label: "Transformación 2D en .sello o .card", hint: "Usa 'transformar selector' escribiendo .sello o .card.", css: ["(?:\\.sello|\\.card)\\s*\\{[^}]*transform:"] },
    { id: "tr", label: "Transición suave en .card", hint: "Usa 'transición selector' escribiendo .card.", css: ["\\.card\\s*\\{[^}]*transition:"] },
  ],
  "css-23": [
    { id: "kf", label: "Regla @keyframes con nombre y selector", hint: "Usa 'animación @keyframes' escribiendo el nombre y el selector .card.", css: ["@keyframes\\s+[a-zA-Z0-9_-]+", "\\.card\\s*\\{[^}]*animation:"] },
    { id: "card", label: "Estilo de tarjeta en .card", hint: "Usa 'tarjeta brutal' escribiendo .card.", css: ["\\.card\\s*\\{[^}]*border:"] },
  ],
  "css-24": [
    { id: "var_decl", label: "Variable --nombre declarada en :root", hint: "Usa 'variable CSS' escribiendo nombre (ej. primario) y valor.", css: [":root\\{--[a-zA-Z0-9_-]+:[^;]+;\\}"] },
    { id: "var_use", label: "Uso de var(--nombre) en un selector", hint: "Usa 'regla selector' aplicando var(--primario).", css: ["var\\(--[a-zA-Z0-9_-]+\\)"] },
  ],
  "css-25": [
    { id: "vars", label: "Variables CSS en :root", hint: "Declara una variable con 'variable CSS'.", css: [":root\\{--[a-zA-Z0-9_-]+:"] },
    { id: "layouts", label: "Flexbox en .topbar y Grid en .grid", hint: "Usa 'flex selector' en .topbar y 'grid selector' en .grid.", css: ["\\.topbar\\s*\\{[^}]*display:flex", "\\.grid\\s*\\{[^}]*display:grid"] },
    { id: "cards", label: "Tarjetas .card estilizadas", hint: "Usa 'tarjeta brutal' en .card.", css: ["\\.card\\s*\\{[^}]*border:"] },
  ],

  // ================= JS MISIÓN (30 lecciones · 6 módulos) =================
  "js-1": [
    { id: "log", label: "Imprimir un mensaje con console.log()", hint: "Usa el bloque 'depurar ver' en logica.js y pulsa Ejecutar.", js: ["console\\.log\\("] },
    { id: "dom", label: "Cambiar el texto de #titulo", hint: "Usa 'cambiar texto id' con id titulo.", js: ["titulo", "textContent"] },
  ],
  "js-2": [
    { id: "cmt", label: "Comentario de una línea //", hint: "Usa el bloque 'comentario JS //' con una nota.", js: ["//\\s*\\S"] },
    { id: "var_log", label: "Declarar variable e imprimir con console.log()", hint: "Declara una variable y muéstrala con 'depurar ver'.", js: ["(?:let|const)\\s+\\w+", "console\\.log\\("] },
  ],
  "js-3": [
    { id: "const", label: "Declarar constante con const", hint: "Usa 'constante const' poniendo nombre y valor.", js: ["const\\s+[a-zA-Z_$]\\w*\\s*="] },
    { id: "let_log", label: "Declarar variable let e imprimir en consola", hint: "Usa 'variable' y 'depurar ver'.", js: ["let\\s+[a-zA-Z_$]\\w*\\s*=", "console\\.log\\("] },
  ],
  "js-4": [
    { id: "types", label: "Declarar String, Number y Boolean", hint: "Crea variables con texto, número y true/false.", js: ['"', "\\d+", "(?:true|false)"] },
    { id: "typeof", label: "Usar typeof en consola", hint: "Usa el bloque 'ver tipo (typeof) de'.", js: ["typeof\\s+\\w+"] },
  ],
  "js-5": [
    { id: "op", label: "Realizar una operación aritmética (+, -, *, /, %)", hint: "Usa el bloque 'operación' con dos variables o números.", js: ["(?:let|const)\\s+\\w+\\s*=[^;]*[+\\-*/%]"] },
    { id: "log", label: "Imprimir el resultado en consola", hint: "Usa 'depurar ver' para mostrar el resultado.", js: ["console\\.log\\("] },
  ],
  "js-6": [
    { id: "num", label: "Convertir entrada de texto con Number()", hint: "Usa 'instrucción JS' con Number(\"...\").", js: ["Number\\("] },
    { id: "log", label: "Mostrar el resultado con console.log()", hint: "Imprime la conversión en la Consola JS.", js: ["console\\.log\\("] },
  ],
  "js-7": [
    { id: "if", label: "Evaluar condición con if / else", hint: "Usa el bloque 'si ... hacer ... si no'.", js: ["if\\s*\\("] },
    { id: "log", label: "Imprimir resultado en consola", hint: "Pon un 'depurar ver' dentro de las ramas.", js: ["console\\.log\\("] },
  ],
  "js-8": [
    { id: "sw", label: "Estructura switch / case / break / default", hint: "Usa el bloque 'switch' escribiendo la variable a evaluar.", js: ["switch\\s*\\(", "case\\s+", "break;", "default:"] },
    { id: "log", label: "Imprimir resultado en consola", hint: "Coloca 'depurar ver' dentro de los casos.", js: ["console\\.log\\("] },
  ],
  "js-9": [
    { id: "loop", label: "Ciclo for o while en marcha", hint: "Usa 'repetir N veces' o 'mientras'.", anyJs: ["for\\s*\\(", "while\\s*\\("] },
    { id: "log", label: "Salida en consola dentro del ciclo", hint: "Imprime cada paso con console.log().", js: ["console\\.log\\("] },
  ],
  "js-10": [
    { id: "loop_if", label: "Ciclo con condicional if dentro", hint: "Combina 'repetir N veces' con 'si ... hacer'.", js: ["(?:for|while)\\s*\\(", "if\\s*\\("] },
    { id: "ctrl", label: "Uso de break o continue", hint: "Usa 'instrucción JS' escribiendo break; o continue;.", anyJs: ["break;", "continue;"] },
  ],
  "js-11": [
    { id: "fn", label: "Función declarada con return", hint: "Usa 'función () retornar' con nombre, parámetro y retorno.", js: ["function\\s+\\w+\\([^)]*\\)", "return\\s+"] },
    { id: "call", label: "Llamar la función e imprimir resultado", hint: "Imprime la llamada con console.log().", js: ["console\\.log\\("] },
  ],
  "js-12": [
    { id: "arrow", label: "Función flecha (=>) en const", hint: "Usa 'instrucción JS' (ej. const doble = (n = 2) => n * 2;).", js: ["=>"] },
    { id: "log", label: "Ejecutar e imprimir en consola", hint: "Llama tu arrow function en console.log().", js: ["console\\.log\\("] },
  ],
  "js-13": [
    { id: "arr", label: "Array creado con corchetes [ ... ]", hint: "Usa 'lista con items' poniendo nombre e items.", js: ["\\[[^\\]]+\\]"] },
    { id: "idx_len", label: "Consultar índice [0] o .length", hint: "Imprime lista[0] y lista.length con 'depurar ver'.", anyJs: ["\\[\\d+\\]", "\\.length"] },
  ],
  "js-14": [
    { id: "push", label: "Agregar elemento con push()", hint: "Usa 'añadir a lista' (push).", js: ["\\.push\\("] },
    { id: "search", label: "Buscar o filtrar (includes, indexOf o filter)", hint: "Usa 'filtrar lista' o 'instrucción JS' con includes().", anyJs: ["\\.includes\\(", "\\.indexOf\\(", "\\.filter\\("] },
  ],
  "js-15": [
    { id: "obj", label: "Objeto creado con propiedades { ... }", hint: "Usa 'personaje datos'.", js: ["\\{[^}]+:[^}]+\\}"] },
    { id: "read", label: "Leer o imprimir propiedad con punto (.)", hint: "Usa 'depurar ver' con objeto.propiedad.", js: ["[a-zA-Z_$]\\w*\\.[a-zA-Z_$]\\w*", "console\\.log\\("] },
  ],
  "js-16": [
    { id: "doc", label: "Acceder a document y cambiar #titulo", hint: "Usa 'cambiar texto id' sobre titulo.", js: ["document\\.", "textContent"] },
    { id: "log", label: "Inspeccionar el DOM en consola", hint: "Usa 'depurar ver' con document.title o similar.", js: ["console\\.log\\("] },
  ],
  "js-17": [
    { id: "qs", label: "Seleccionar con querySelector()", hint: "Usa 'selector CSS cambiar texto' (ej. .nota).", js: ["querySelector\\("] },
    { id: "qsa", label: "Seleccionar varios con querySelectorAll()", hint: "Usa 'instrucción JS' o 'depurar ver' con querySelectorAll('.item').length.", js: ["querySelectorAll\\("] },
  ],
  "js-18": [
    { id: "tc", label: "Modificar textContent de un elemento", hint: "Usa 'cambiar texto id'.", js: ["textContent\\s*="] },
    { id: "attr", label: "Cambiar atributo con setAttribute()", hint: "Usa 'instrucción JS' con setAttribute('href', ...).", js: ["setAttribute\\("] },
  ],
  "js-19": [
    { id: "click", label: "Evento de clic en #btn", hint: "Usa 'al hacer clic' en btn.", js: [EVENT] },
    { id: "cls", label: "Cambiar clase con classList", hint: "Usa 'clase en id' dentro del clic.", js: ["classList\\.(?:add|remove|toggle)"] },
  ],
  "js-20": [
    { id: "create", label: "Crear elemento con createElement()", hint: "Usa 'crear <tag> texto dentro de'.", js: ["createElement\\("] },
    { id: "append", label: "Insertar en #contenedor con appendChild()", hint: "El bloque 'crear <tag>' usa appendChild automáticamente.", js: ["appendChild\\("] },
  ],
  "js-21": [
    { id: "evt", label: "Registrar listener con addEventListener", hint: "Usa 'addEventListener en #btn evento click'.", js: ["addEventListener\\("] },
    { id: "out", label: "Actualizar #salida al ocurrir el evento", hint: "Usa 'cambiar texto id' sobre salida dentro.", js: ["textContent"] },
  ],
  "js-22": [
    { id: "sub", label: "Evento submit con preventDefault()", hint: "Usa 'addEventListener' en #f con evento submit.", js: ["preventDefault\\(\\)"] },
    { id: "val", label: "Validación con if y mensaje en #err", hint: "Usa 'si ... si no' o 'validar form' actualizando #err.", js: ["if\\s*\\(", "textContent"] },
  ],
  "js-23": [
    { id: "parent", label: "Listener único en el padre #lista", hint: "Usa 'addEventListener' sobre #lista.", js: ["lista", "addEventListener\\("] },
    { id: "target", label: "Comprobar el hijo con e.target", hint: "Dentro revisa e.target.matches o e.target.tagName.", js: ["e\\.target"] },
  ],
  "js-24": [
    { id: "date", label: "Obtener fecha/hora con new Date()", hint: "Usa 'instrucción JS' o 'depurar ver' con new Date().", js: ["new Date\\("] },
    { id: "timer", label: "Temporizador con setTimeout()", hint: "Usa 'después de ms' (setTimeout).", js: ["setTimeout\\("] },
  ],
  "js-25": [
    { id: "set", label: "Guardar en localStorage (setItem)", hint: "Usa 'localStorage guardar (setItem)'.", js: ["localStorage\\.setItem\\("] },
    { id: "get", label: "Leer de localStorage (getItem)", hint: "Usa 'localStorage leer (getItem)'.", js: ["localStorage\\.getItem\\("] },
  ],
  "js-26": [
    { id: "scopes", label: "Variables en scope global y local", hint: "Declara una variable arriba y otra dentro de una función.", js: ["(?:let|const)\\s+\\w+", "function\\s+\\w+"] },
    { id: "log", label: "Comprobar valores en consola", hint: "Imprime con console.log().", js: ["console\\.log\\("] },
  ],
  "js-27": [
    { id: "try", label: "Manejar errores con try / catch", hint: "Usa 'intentar (try) si hay error (catch)'.", js: ["try\\s*\\{", "catch\\s*\\("] },
    { id: "log", label: "Mostrar el error en consola", hint: "Imprime error.message en el catch.", js: ["console\\.(?:log|error)\\("] },
  ],
  "js-28": [
    { id: "str", label: "Convertir objeto con JSON.stringify()", hint: "Usa 'JSON a texto (stringify)'.", js: ["JSON\\.stringify\\("] },
    { id: "prs", label: "Reconstruir con JSON.parse()", hint: "Usa 'JSON a objeto (parse)'.", js: ["JSON\\.parse\\("] },
  ],
  "js-29": [
    { id: "async", label: "Petición asíncrona con async / await y fetch()", hint: "Usa 'async/await fetch'.", js: ["async", "await", "fetch\\("] },
    { id: "json", label: "Convertir respuesta con .json()", hint: "El bloque 'async/await fetch' usa await res.json().", js: ["\\.json\\(\\)"] },
  ],
  "js-30": [
    { id: "fn_evt", label: "Funciones modulares y eventos addEventListener", hint: "Declara funciones y escucha #form o #apiBtn.", js: ["function\\s+\\w+", "addEventListener\\("] },
    { id: "dom_st", label: "Creación en DOM y localStorage/fetch", hint: "Combina createElement y localStorage o fetch.", js: ["createElement\\("], anyJs: ["localStorage", "fetch\\("] },
  ],
};

// Objetivos específicos para el Boss Final (paso 3) de cada lección HTML (4-6 retos acumulativos y más exigentes)
export const REGLAS_BOSS: Record<string, Regla[]> = {
  "html-1": [
    { id: "h1", label: "Título principal <h1> del proyecto", hint: "Añade un bloque 'título <h1..h6>' en nivel h1.", tags: ["h1"] },
    { id: "h2s", label: "Al menos 2 subtítulos <h2> de sección", hint: "Añade dos bloques 'título <h1..h6>' cambiando el nivel a h2.", html: ["<h2[\\s\\S]*?<h2"] },
    { id: "p3", label: "Al menos 3 párrafos <p> explicativos", hint: "Añade tres bloques 'párrafo <p>' desarrollando tus ideas.", minType: [["bw_p", 3]] },
    { id: "total", label: "Mínimo 6 bloques HTML en tu estructura", hint: "Construye una página completa con al menos 6 bloques.", minBlocks: 6 },
  ],
  "html-2": [
    { id: "head", label: "Bloque 'head <head>' con <title> y meta description", hint: "Coloca el bloque 'head <head>' con título y descripción.", anyType: ["bw_head"], tags: ["title", "meta"], html: ['name="description"'] },
    { id: "h1", label: "Encabezado principal <h1> en el cuerpo", hint: "Añade un bloque 'título <h1..h6>' en h1.", tags: ["h1"] },
    { id: "h2s", label: "Dos subtítulos <h2> (ej. Head y Body)", hint: "Añade dos bloques 'título <h1..h6>' en nivel h2.", html: ["<h2[\\s\\S]*?<h2"] },
    { id: "p2", label: "Al menos 2 párrafos <p> documentando la anatomía", hint: "Añade al menos dos bloques 'párrafo <p>'.", minType: [["bw_p", 2]] },
  ],
  "html-3": [
    { id: "divs", label: "Al menos 2 contenedores <div> con id válido", hint: "Usa dos bloques 'contenedor <div>' y verifica que tengan un id válido.", minType: [["bw_div", 2]], html: ['<div\\s+id="[A-Za-z][A-Za-z0-9_-]*"'] },
    { id: "headings", label: "Un <h1> y un <h2> dentro de tu estructura", hint: "Incluye un título en h1 y otro en h2.", tags: ["h1", "h2"] },
    { id: "p_id", label: "Al menos 2 párrafos <p> (uno con su propio atributo id)", hint: "Añade dos bloques 'párrafo <p>' y escribe un id válido en al menos uno.", minType: [["bw_p", 2]], html: ['<p\\s+id="[A-Za-z][A-Za-z0-9_-]*"'] },
    { id: "voids", label: "Ambos elementos vacíos: <br> y <hr>", hint: "Incluye tanto 'salto de línea <br>' como 'línea separadora <hr>'.", tags: ["br", "hr"] },
  ],
  "html-4": [
    { id: "head", label: "Configuración <head> con <title> de pestaña", hint: "Coloca el bloque 'head <head>' arriba del todo.", anyType: ["bw_head"], tags: ["title"] },
    { id: "comments", label: "Al menos 2 comentarios HTML <!-- -->", hint: "Documenta dos partes de tu código con dos bloques 'comentario <!-- -->'.", minType: [["bw_comment", 2]] },
    { id: "hierarchy", label: "Jerarquía de 4 niveles: <h1>, <h2>, <h3> y <h4>", hint: "Usa bloques título en niveles h1, h2, h3 y h4.", tags: ["h1", "h2", "h3", "h4"] },
    { id: "div_p", label: "Contenedor <div> y al menos 2 párrafos <p>", hint: "Agrupa con 'contenedor <div>' y añade al menos dos párrafos.", tags: ["div"], minType: [["bw_p", 2]] },
    { id: "voids", label: "Salto de línea <br> y separador <hr>", hint: "Incluye tanto <br> como <hr>.", tags: ["br", "hr"] },
  ],
  "html-5": [
    { id: "h1_com", label: "Título <h1> y comentario <!-- -->", hint: "Añade un título h1 y un bloque 'comentario <!-- -->'.", tags: ["h1"], anyType: ["bw_comment"] },
    { id: "sem", label: "Importancia <strong> y énfasis <em>", hint: "Usa dos bloques 'formato <...>' con strong y em.", tags: ["strong", "em"] },
    { id: "edit", label: "Edición y resaltado: <del>, <ins> y <mark>", hint: "Añade bloques 'formato <...>' con del, ins y mark.", tags: ["del", "ins", "mark"] },
    { id: "sci", label: "Fórmula o nota con <sub> o <sup> y <small>", hint: "Usa 'formato <...>' con sub o sup, y otro con small.", tags: ["small"], anyTag: ["sub", "sup"] },
  ],
  "html-6": [
    { id: "ext2", label: "2 enlaces externos https:// con target=\"_blank\"", hint: "Crea dos bloques 'enlace <a>' con https:// y elige 'nueva pestaña (_blank)'.", html: ['target="_blank"[\\s\\S]*?target="_blank"'] },
    { id: "anchor", label: "Enlace interno #id y un título con ese atributo id", hint: "Ponle id a un título (ej. id='pie') y crea un enlace con href='#pie'.", html: ['href="#[^"]+', '<h[1-6]\\s+id="[^"]+'] },
    { id: "mailto", label: "Enlace de correo mailto:", hint: "Añade un 'enlace <a>' con href='mailto:...'.", html: ['href="mailto:'] },
    { id: "tel", label: "Enlace telefónico tel: y separador <hr>", hint: "Añade un 'enlace <a>' con href='tel:...' y una línea <hr>.", tags: ["hr"], html: ['href="tel:'] },
  ],
  "html-7": [
    { id: "imgs3", label: "Galería con al menos 3 imágenes <img>", hint: "Coloca tres bloques de imagen ('imagen <img>' o 'imagen mía <img>').", html: ["(<img\\b[\\s\\S]*?){3}"] },
    { id: "alt_size", label: "Atributo alt y dimensiones width/height definidas", hint: "Verifica que tus imágenes tengan descripción alt, width y height.", html: ['alt="[^"]+', 'width="[0-9]+', 'height="[0-9]+'] },
    { id: "div_h", label: "Contenedor <div> con <h1> y subtítulo <h2>", hint: "Organiza la galería con 'contenedor <div>', un h1 y un h2.", tags: ["div", "h1", "h2"] },
    { id: "credit", label: "Enlace <a> de créditos o fuente", hint: "Añade un bloque 'enlace <a>' debajo de las imágenes.", tags: ["a"] },
  ],
  "html-8": [
    { id: "head_h1", label: "<head>, título <h1> y formato semántico (<strong>/<mark>)", hint: "Usa 'head <head>', un título h1 y un bloque 'formato <...>'.", anyType: ["bw_head"], tags: ["h1"], anyTag: ["strong", "em", "mark"] },
    { id: "img_link", label: "Imagen con alt y enlace externo con target=\"_blank\"", hint: "Incluye una 'imagen <img>' con alt y un 'enlace <a>' en nueva pestaña.", tags: ["img", "a"], html: ['alt="[^"]+', 'target="_blank"'] },
    { id: "ol_start", label: "Lista ordenada <ol> con atributo start definido", hint: "Usa 'lista contenedora <ol>' y escribe un número en start (ej: 1).", tags: ["ol"], html: ['<ol\\s+start="[0-9]+'] },
    { id: "nested_ul", label: "Lista <ul> y al menos 4 elementos <li> en total", hint: "Combina listas <ol> y <ul> (puedes anidar una dentro de un item <li>) con al menos 4 items.", tags: ["ul", "ol"], html: ["(<li\\b[\\s\\S]*?){4}"] },
  ],
  "html-9": [
    { id: "h1_div", label: "Título <h1> y contenedor <div> del estudio", hint: "Crea un título h1 y un bloque 'contenedor <div>'.", tags: ["h1", "div"] },
    { id: "audio_loop", label: "Audio <audio> con controls y loop activado", hint: "Usa 'audio <audio>' con la casilla loop marcada.", tags: ["audio"], html: ["controls", "loop"] },
    { id: "video_pro", label: "Video <video> con poster y muted activado", hint: "Usa 'video <video>' con URL en poster y casilla muted marcada.", tags: ["video"], html: ["controls", 'poster="[^"]+', "muted"] },
    { id: "iframe_p", label: "Iframe <iframe> externo y párrafo <p> descriptivo", hint: "Añade 'iframe <iframe>' y un bloque 'párrafo <p>'.", tags: ["iframe", "p"], html: [HAS_SRC] },
  ],
  "html-10": [
    { id: "divs4", label: "Al menos 4 contenedores <div> (1 padre y 3 tarjetas)", hint: "Usa un 'contenedor <div>' principal y mete tres 'contenedor <div>' dentro.", minType: [["bw_div", 4]] },
    { id: "spans3", label: "Al menos 3 etiquetas <span> en línea", hint: "Añade tres bloques 'en línea <span>' en tus tarjetas.", minType: [["bw_span", 3]] },
    { id: "content", label: "Encabezados <h2>, párrafos <p> y separador <hr>", hint: "Completa las tarjetas con títulos h2, párrafos y una línea <hr>.", tags: ["h2", "p", "hr"] },
    { id: "fmt", label: "Texto resaltado con <strong> o <mark>", hint: "Añade un bloque 'formato <...>' con strong o mark.", anyTag: ["strong", "mark", "em"] },
  ],
  "html-11": [
    { id: "layout", label: "Las 4 regiones: <header>, <nav>, <main> y <footer>", hint: "Usa bloques 'sección <...>' para header, nav, main y footer.", tags: ["header", "nav", "main", "footer"] },
    { id: "nav2", label: "Al menos 2 enlaces <a> de navegación", hint: "Mete dos bloques 'enlace <a>' dentro de <nav>.", minType: [["bw_a", 2]] },
    { id: "sec2", label: "Al menos 2 secciones <section> dentro de <main>", hint: "Añade dos bloques 'sección <section>' dentro de <main>.", html: ["<section[\\s\\S]*?<section"] },
    { id: "content", label: "Encabezados <h1>, <h2>, párrafo <p> y una lista", hint: "Incluye h1, h2, párrafo y una lista (<ul> u <ol>).", tags: ["h1", "h2", "p"], anyTag: ["ul", "ol"] },
  ],
  "html-12": [
    { id: "regions", label: "<header>, <main>, <article>, <aside> y <footer>", hint: "Construye las 5 regiones con bloques 'sección <...>'.", tags: ["header", "main", "article", "aside", "footer"] },
    { id: "fig", label: "<figure> con <img> y <figcaption>", hint: "Añade el bloque 'figura <figure>' dentro del artículo.", tags: ["figure", "img", "figcaption"] },
    { id: "details2", label: "Al menos 2 bloques desplegables <details>/<summary>", hint: "Añade dos bloques 'desplegable <details>' para preguntas frecuentes.", minType: [["bw_details", 2]] },
    { id: "meta_sem", label: "Fecha <time>, autor <address> y formato <strong>/<mark>", hint: "Incluye 'fecha <time>', 'autor <address>' y un bloque 'formato <...>'.", tags: ["time", "address"], anyTag: ["strong", "mark", "em"] },
  ],
  "html-13": [
    { id: "sem", label: "Maqueta semántica (<header>, <main>, <article>, <aside>, <footer>)", hint: "Usa bloques 'sección <...>' para organizar el reporte.", tags: ["header", "main", "article", "aside", "footer"] },
    { id: "table_pro", label: "Tabla pro con <caption>, <thead>, <tbody>, colspan y <tfoot>", hint: "Usa 'tabla pro <table>' con todos sus campos completos.", tags: ["table", "caption", "thead", "tbody", "th", "tfoot"], html: ['colspan="'] },
    { id: "table2", label: "Una segunda tabla <table> o una <figure> comparativa", hint: "Añade otra 'tabla <table>' o un bloque 'figura <figure>'.", anyType: ["bw_table", "bw_figure"], html: ["(<table[\\s\\S]*?<table|<figure)"] },
    { id: "time_addr", label: "Fecha del reporte <time> y autor <address>", hint: "Incluye los bloques 'fecha <time>' y 'autor <address>'.", tags: ["time", "address"] },
  ],
  "html-14": [
    { id: "sem", label: "Secciones <header> y <main> con título <h1>", hint: "Envuelve tu página con <header>, <main> y un título h1.", tags: ["header", "main", "h1"] },
    { id: "forms2", label: "2 formularios <form> separados (uno GET y otro POST)", hint: "Usa dos bloques 'formulario <form>': uno en GET y otro en POST.", minType: [["bw_form", 2]], html: ['method="GET"', 'method="POST"'] },
    { id: "action", label: "Atributo action definido en ambos formularios", hint: "Asegúrate de que el campo action no esté vacío.", html: ['action="[^"]+[\\s\\S]*?action="[^"]+'] },
    { id: "inputs3", label: "Al menos 3 campos <input> con <label for>", hint: "Reparte al menos 3 bloques 'campo <input>' dentro de los formularios.", html: ["(<input\\b[\\s\\S]*?){3}"] },
  ],
  "html-15": [
    { id: "form", label: "Formulario <form> con <label for> y atributo name", hint: "Mete todos los controles dentro de 'formulario <form>'.", tags: ["form", "label", "input"], html: ['for="', 'name="'] },
    { id: "basic_types", label: "Campos type=\"text\", type=\"email\" y type=\"password\"", hint: "Configura tres 'campo <input>' en text, email y password.", html: ['type="text"', 'type="email"', 'type="password"'] },
    { id: "num_date", label: "Un campo numérico (number/range) y uno de fecha/hora (date/time)", hint: "Añade un input en number (o range) y otro en date (o time).", html: ['type="(number|range)"', 'type="(date|time)"'] },
    { id: "six_inputs", label: "Mínimo 6 campos <input> en total (ej. añade checkbox, tel o file)", hint: "Completa al menos 6 campos <input> en tu formulario.", html: ["(<input\\b[\\s\\S]*?){6}"] },
  ],
  "html-16": [
    { id: "form_h1", label: "Título <h1> y contenedor <form>", hint: "Añade un título h1 y un bloque 'formulario <form>'.", tags: ["h1", "form"] },
    { id: "fieldsets2", label: "Al menos 2 grupos <fieldset> con su <legend>", hint: "Mete dos bloques 'grupo <fieldset>' dentro del formulario.", minType: [["bw_fieldset", 2]], tags: ["fieldset", "legend"] },
    { id: "selects2", label: "Al menos 2 desplegables <select> con opciones <option>", hint: "Usa dos bloques 'desplegable <select>' para distintas categorías.", minType: [["bw_select", 2]], tags: ["select", "option"] },
    { id: "area_chk", label: "Área <textarea>, casilla <checkbox> y botón adicional", hint: "Incluye 'área <textarea>', 'casilla <checkbox>' y otro control o botón.", tags: ["textarea"], html: ['type="checkbox"'] },
  ],
  "html-17": [
    { id: "sem_form", label: "<main> con <form method=\"POST\"> y 2 grupos <fieldset>", hint: "Crea <main>, mete un formulario POST y dos bloques 'grupo <fieldset>'.", tags: ["main", "form", "fieldset", "legend"], minType: [["bw_fieldset", 2]], html: ['method="POST"'] },
    { id: "auth", label: "Campos obligatorios type=\"email\" y type=\"password\"", hint: "Añade dos 'campo <input>' (email y password) con required.", html: ['type="email"', 'type="password"', "required"] },
    { id: "valid_minmax", label: "Campo validado numérico con min y max", hint: "Usa 'campo validado <input>' con min y max.", anyType: ["bw_input_valid"], html: ['min="[^"]+', 'max="[^"]+'] },
    { id: "valid_pattern", label: "Campo validado con expresión regular pattern definida", hint: "Añade otro 'campo validado <input>' (tipo text o tel) y escribe un patrón en pattern (ej: [A-Za-z0-9]{4,10}).", html: ['pattern="[^"]+'] },
    { id: "extras", label: "<select>, <textarea> y casilla <checkbox> obligatoria", hint: "Completa el formulario con desplegable, área de texto y casilla required.", tags: ["select", "textarea"], html: ['type="checkbox"'] },
  ],
  "html-18": [
    { id: "meta_full", label: "UTF-8, viewport, <title>, description y keywords en <head>", hint: "Rellena title, description y keywords en el bloque 'head <head>'.", anyType: ["bw_head"], tags: ["title", "meta"], html: ['charset="UTF-8"', 'name="viewport"', 'name="description"', 'name="keywords"'] },
    { id: "icon", label: "Favicon configurado (<link rel=\"icon\">)", hint: "Verifica que el campo favicon del bloque 'head <head>' tenga un archivo (ej. favicon.png).", html: ['rel="icon"'] },
    { id: "sem", label: "Arquitectura <header>, <nav>, <main>, <article> y <footer>", hint: "Construye la estructura completa con bloques 'sección <...>'.", tags: ["header", "nav", "main", "article", "footer"] },
    { id: "rich", label: "Figura <figure>, fecha <time> y autor <address>", hint: "Añade 'figura <figure>', 'fecha <time>' y 'autor <address>'.", tags: ["figure", "time", "address"] },
  ],
  "html-19": [
    { id: "sem", label: "Regiones semánticas <header>, <nav>, <main> y <footer>", hint: "Organiza la página con bloques 'sección <...>'.", tags: ["header", "nav", "main", "footer"] },
    { id: "a11y2", label: "Al menos 2 bloques 'caja accesible <div>' con aria-label", hint: "Usa dos bloques 'caja accesible <div>' con class, title y aria-label.", minType: [["bw_a11y", 2]], html: ['class="[^"]+', 'title="[^"]+', 'aria-label="[^"]+'] },
    { id: "headings", label: "Jerarquía estricta de 3 niveles: <h1>, <h2> y <h3>", hint: "Añade encabezados en orden h1, h2 y h3.", tags: ["h1", "h2", "h3"] },
    { id: "img_table", label: "Imagen con alt descriptivo y tabla accesible con <th scope=\"col\">", hint: "Incluye 'imagen <img>' con alt y 'tabla <table>'.", tags: ["img", "table", "th"], html: ['alt="[^"]+', 'scope="col"'] },
    { id: "form_a11y", label: "Formulario accesible con <fieldset>, <legend> y <label for>", hint: "Añade un formulario con 'grupo <fieldset>' y un 'campo <input>'.", tags: ["form", "fieldset", "legend", "label", "input"] },
  ],
  "html-20": [
    { id: "head", label: "Cabecera <head> completa (UTF-8, viewport, title, description, keywords, favicon)", hint: "Coloca 'head <head>' completo al inicio.", anyType: ["bw_head"], tags: ["title", "meta"], html: ['name="description"', 'rel="icon"'] },
    { id: "sem", label: "Arquitectura completa: <header>, <nav> (con <a>), <main>, <section>, <article>, <aside>, <footer>", hint: "Usa bloques 'sección <...>' para todas las regiones y enlaces <a> en <nav>.", tags: ["header", "nav", "main", "section", "article", "aside", "footer", "a"] },
    { id: "text_rich", label: "Jerarquía <h1>-<h2>-<h3>, comentario <!-- --> y formatos (<strong>/<mark>)", hint: "Incluye h1, h2, h3, un comentario y bloques 'formato <...>'.", tags: ["h1", "h2", "h3"], anyType: ["bw_comment"], anyTag: ["strong", "mark", "em"] },
    { id: "media", label: "Multimedia: <figure> (con <img> y <figcaption>) + <video> o <audio>", hint: "Añade 'figura <figure>' y un bloque 'video <video>' o 'audio <audio>'.", tags: ["figure", "img", "figcaption"], anyTag: ["video", "audio"] },
    { id: "data", label: "Datos estructurados: una lista (<ul>/<ol>) y una 'tabla pro <table>' (con colspan y tfoot)", hint: "Incluye una lista y una 'tabla pro <table>'.", anyTag: ["ul", "ol"], tags: ["table", "thead", "tfoot"], html: ['colspan="'] },
    { id: "form_footer", label: "Formulario con <fieldset>, <input required>, <select>, <textarea> + <address> y <time>", hint: "Añade el formulario completo y cierra con 'autor <address>' y 'fecha <time>'.", tags: ["form", "fieldset", "input", "select", "textarea", "address", "time"], html: ["required"] },
  ],

  // ================= CSS BOSS FINAL (25 lecciones · Hojas separadas + enlace obligatorio + selectores estrictos) =================
  "css-1": [
    { id: "link", label: "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)", hint: "En index.html coloca 'enlazar hoja CSS' con href estilos.css.", html: ['href="estilos\\.css"'] },
    { id: "h1c", label: "Color y fondo en h1", hint: "En estilos.css usa 'color selector' escribiendo h1.", css: ["h1\\s*\\{[^}]*color:", "h1\\s*\\{[^}]*background:"] },
    { id: "pc", label: "Color y fondo diferente en p", hint: "En estilos.css usa otro 'color selector' escribiendo p.", css: ["p\\s*\\{[^}]*color:", "p\\s*\\{[^}]*background:"] },
    { id: "fonts", label: "Tamaño de fuente en h1 y en p", hint: "Usa dos bloques 'fuente selector': uno con h1 y otro con p.", css: ["h1\\s*\\{[^}]*font-size:", "p\\s*\\{[^}]*font-size:"] },
    { id: "center", label: "Texto centrado en toda la página", hint: "Añade el bloque 'centrar texto' en estilos.css.", css: ["text-align:\\s*center"] },
  ],
  "css-2": [
    { id: "link", label: "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)", hint: "En index.html coloca 'enlazar hoja CSS' con estilos.css.", html: ['href="estilos\\.css"'] },
    { id: "comments2", label: "Mínimo 2 comentarios CSS /* ... */ con texto", hint: "Añade 2 bloques 'comentario CSS' con texto en estilos.css.", minType: [["bw_css_comment", 2]], css: ["/\\*\\s*\\S[\\s\\S]*?\\*/"] },
    { id: "rules2", label: "Al menos 2 reglas personalizadas completas con 'regla selector'", hint: "Usa 2 bloques 'regla selector' rellenando selector, propiedad y valor.", minType: [["bw_css_rule", 2]] },
    { id: "color", label: "Color aplicado en h1", hint: "Usa 'color selector' escribiendo h1.", css: ["h1\\s*\\{[^}]*color:"] },
    { id: "fonts", label: "Tamaño de fuente en h1 y en p", hint: "Usa 'fuente selector' para h1 y para p.", css: ["h1\\s*\\{[^}]*font-size:", "p\\s*\\{[^}]*font-size:"] },
  ],
  "css-3": [
    { id: "link", label: "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)", hint: "En index.html coloca 'enlazar hoja CSS' con estilos.css.", html: ['href="estilos\\.css"'] },
    { id: "card", label: "Estilo de caja en .card", hint: "Usa 'caja selector' escribiendo .card.", css: ["\\.card\\s*\\{[^}]*padding:"] },
    { id: "h1", label: "Color y tamaño en h1", hint: "Usa 'color selector' y 'fuente selector' escribiendo h1.", css: ["h1\\s*\\{[^}]*color:", "h1\\s*\\{[^}]*font-size:"] },
    { id: "p", label: "Regla de estilo para p", hint: "Estiliza el selector p.", css: ["p\\s*\\{[^}]+\\}"] },
    { id: "body", label: "Regla de estilo para body", hint: "Aplica una regla al selector body.", css: ["body\\s*\\{[^}]+\\}"] },
  ],
  "css-4": [
    { id: "link", label: "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)", hint: "En index.html coloca 'enlazar hoja CSS' con estilos.css.", html: ['href="estilos\\.css"'] },
    { id: "univ", label: "Selector universal (*)", hint: "Usa 'regla selector' escribiendo * en selector.", css: ["\\*\\s*\\{[^}]+\\}"] },
    { id: "group", label: "Selector agrupado con coma (ej. h1, h2 o h2, p)", hint: "Escribe dos selectores separados por coma.", css: ["[a-z0-9.#_-]+\\s*,\\s*[a-z0-9.#_-]+\\s*\\{"] },
    { id: "id_cls", label: "Selector de id (#titulo) y de clase (.card)", hint: "Crea reglas tanto para #titulo como para .card.", css: ["#titulo\\s*\\{", "\\.card\\s*\\{"] },
    { id: "comb", label: "Combinador (.card > p o h2 + p)", hint: "Usa un combinador > o + en 'regla selector'.", css: ["(?:>|\\+)"] },
  ],
  "css-5": [
    { id: "link", label: "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)", hint: "En index.html coloca 'enlazar hoja CSS' con estilos.css.", html: ['href="estilos\\.css"'] },
    { id: "body", label: "Herencia definida en body", hint: "Estiliza body en estilos.css.", css: ["body\\s*\\{[^}]+\\}"] },
    { id: "p_aviso", label: "Reglas para p y para .aviso", hint: "Estiliza tanto p como .aviso.", css: ["p\\s*\\{", "\\.aviso\\s*\\{"] },
    { id: "id", label: "Regla de mayor especificidad para #ganador", hint: "Estiliza #ganador.", css: ["#ganador\\s*\\{"] },
    { id: "imp", label: "Declaración con !important", hint: "En 'regla selector' incluye !important en el valor.", css: ["!important"] },
  ],
  "css-6": [
    { id: "link", label: "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)", hint: "En index.html coloca 'enlazar hoja CSS' con estilos.css.", html: ['href="estilos\\.css"'] },
    { id: "hex", label: "Color HEX (#...) en h1", hint: "Usa 'color selector' escribiendo h1.", css: ["h1\\s*\\{[^}]*#[0-9a-fA-F]{3,8}"] },
    { id: "rgba", label: "Color rgba(...) en .card", hint: "Usa 'regla selector' en .card con rgba(...).", css: ["\\.card\\s*\\{[^}]*rgba\\("] },
    { id: "hsl", label: "Color hsl(...) o hsla(...) en p", hint: "Usa 'regla selector' en p con hsl(...) o hsla(...).", css: ["p\\s*\\{[^}]*hsla?\\("] },
    { id: "grad", label: "Fondo degradado en body", hint: "Añade 'degradado' o 'fondo selector' con gradiente.", css: ["gradient\\("] },
  ],
  "css-7": [
    { id: "link", label: "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)", hint: "En index.html coloca 'enlazar hoja CSS' con estilos.css.", html: ['href="estilos\\.css"'] },
    { id: "h1", label: "h1 en MAYÚSCULAS (uppercase), letter-spacing y font-size", hint: "Usa 'texto selector' y 'fuente selector' escribiendo h1.", css: ["h1\\s*\\{[^}]*text-transform:\\s*uppercase", "h1\\s*\\{[^}]*font-size:"] },
    { id: "h2i", label: "h2 en cursiva (font-style: italic)", hint: "Usa 'tipografía selector' escribiendo h2 y eligiendo cursiva.", css: ["h2\\s*\\{[^}]*font-style:\\s*italic"] },
    { id: "p", label: "p con tipografía y line-height", hint: "Usa 'tipografía selector' escribiendo p.", css: ["p\\s*\\{[^}]*font-family:", "line-height:"] },
    { id: "a", label: "Enlace a sin subrayado (text-decoration: none)", hint: "Usa 'texto selector' escribiendo a con decorar: ninguna.", css: ["a\\s*\\{[^}]*text-decoration:\\s*none"] },
  ],
  "css-8": [
    { id: "link", label: "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)", hint: "En index.html coloca 'enlazar hoja CSS' con estilos.css.", html: ['href="estilos\\.css"'] },
    { id: "rad", label: "Degradado radial en body", hint: "Usa 'degradado radial'.", css: ["radial-gradient\\("] },
    { id: "img", label: "background-image, cover y no-repeat en .hero", hint: "Usa 'fondo selector' escribiendo .hero y un gradiente/URL.", css: ["\\.hero\\s*\\{[^}]*background-image:", "background-size:\\s*cover", "background-repeat:\\s*no-repeat"] },
    { id: "txt", label: "Color legible aplicado en h1 y p", hint: "Usa 'color selector' para h1 y para p.", css: ["h1\\s*\\{[^}]*color:", "p\\s*\\{[^}]*color:"] },
  ],
  "css-9": [
    { id: "link", label: "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)", hint: "En index.html coloca 'enlazar hoja CSS' con estilos.css.", html: ['href="estilos\\.css"'] },
    { id: "card", label: "Borde personalizado en .card", hint: "Usa 'borde selector' escribiendo .card.", css: ["\\.card\\s*\\{[^}]*border:"] },
    { id: "pill", label: "Botón con border-radius: 999px", hint: "Usa 'borde selector' en button o .btn con radio 999px.", css: ["(?:button|\\.btn)\\s*\\{[^}]*border-radius:\\s*999px"] },
    { id: "bsh", label: "box-shadow aplicado", hint: "Añade 'sombra dura' o 'tarjeta brutal'.", css: ["box-shadow:"] },
    { id: "tsh", label: "text-shadow y outline en h1", hint: "Usa 'sombra texto' en h1 eligiendo un outline.", css: ["h1\\s*\\{[^}]*text-shadow:", "outline:"] },
  ],
  "css-10": [
    { id: "link", label: "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)", hint: "En index.html coloca 'enlazar hoja CSS' con estilos.css.", html: ['href="estilos\\.css"'] },
    { id: "vp", label: "Unidad de viewport (vh o vw) en .hero", hint: "Usa 'tamaño selector' en .hero con 60vh.", css: ["\\.hero\\s*\\{[^}]*(?:vh|vw)"] },
    { id: "pct", label: "Ancho en porcentaje (%) en .caja", hint: "Usa 'tamaño selector' en .caja con %.", css: ["\\.caja\\s*\\{[^}]*width:\\s*\\d+%"] },
    { id: "rem", label: "Padding y margin en rem en .caja", hint: "Usa 'modelo caja' en .caja con valores en rem.", css: ["\\.caja\\s*\\{[^}]*rem"] },
    { id: "em", label: "Tipografía con rem o em en h1", hint: "En 'regla selector' pon h1, font-size y 2.2rem.", css: ["h1\\s*\\{[^}]*font-size:[^;]*(?:rem|em)"] },
  ],
  "css-11": [
    { id: "link", label: "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)", hint: "En index.html coloca 'enlazar hoja CSS' con estilos.css.", html: ['href="estilos\\.css"'] },
    { id: "univ", label: "box-sizing: border-box en *", hint: "Usa 'regla selector' con *, box-sizing y border-box.", css: ["\\*\\s*\\{[^}]*box-sizing:\\s*border-box"] },
    { id: "mp", label: "margin y padding en .card", hint: "Usa 'modelo caja' en .card rellenando margin y padding.", css: ["\\.card\\s*\\{[^}]*margin:", "\\.card\\s*\\{[^}]*padding:"] },
    { id: "brd", label: "Borde definido en .card", hint: "Usa 'borde selector' en .card.", css: ["\\.card\\s*\\{[^}]*border:"] },
    { id: "btn", label: "Padding propio en button", hint: "Usa 'modelo caja' o 'caja selector' en button.", css: ["button\\s*\\{[^}]*padding:"] },
  ],
  "css-12": [
    { id: "link", label: "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)", hint: "En index.html coloca 'enlazar hoja CSS' con estilos.css.", html: ['href="estilos\\.css"'] },
    { id: "wmax", label: "width y max-width en .contenedor", hint: "Usa 'tamaño selector' en .contenedor con width y max-width.", css: ["\\.contenedor\\s*\\{[^}]*width:", "\\.contenedor\\s*\\{[^}]*max-width:"] },
    { id: "auto", label: "Centrado horizontal con margin auto en .contenedor", hint: "Usa 'modelo caja' en .contenedor con margin: 1rem auto.", css: ["\\.contenedor\\s*\\{[^}]*margin:[^;]*auto"] },
    { id: "minh", label: "min-height aplicado en .contenedor", hint: "Usa 'regla selector' en .contenedor con min-height.", css: ["\\.contenedor\\s*\\{[^}]*min-height:"] },
    { id: "brd", label: "Borde en .contenedor", hint: "Añade 'borde selector' en .contenedor.", css: ["\\.contenedor\\s*\\{[^}]*border:"] },
  ],
  "css-13": [
    { id: "link", label: "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)", hint: "En index.html coloca 'enlazar hoja CSS' con estilos.css.", html: ['href="estilos\\.css"'] },
    { id: "ib", label: "display: inline-block en .tag", hint: "Usa 'display selector' en .tag con inline-block.", css: ["\\.tag\\s*\\{[^}]*display:\\s*inline-block"] },
    { id: "pad", label: "Padding y borde en .tag", hint: "Añade 'modelo caja' y 'borde selector' en .tag.", css: ["\\.tag\\s*\\{[^}]*padding:", "\\.tag\\s*\\{[^}]*border:"] },
    { id: "blk", label: "display: block en span", hint: "Usa 'display selector' en span con block.", css: ["span\\s*\\{[^}]*display:\\s*block"] },
    { id: "none", label: "display: none en .oculto", hint: "Usa 'display selector' en .oculto con none.", css: ["\\.oculto\\s*\\{[^}]*display:\\s*none"] },
  ],
  "css-14": [
    { id: "link", label: "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)", hint: "En index.html coloca 'enlazar hoja CSS' con estilos.css.", html: ['href="estilos\\.css"'] },
    { id: "st", label: "nav con position: sticky y top", hint: "Usa 'menú fijo' escribiendo nav.", css: ["nav\\s*\\{[^}]*position:\\s*sticky", "top:"] },
    { id: "rel", label: ".card con position: relative", hint: "Usa 'posición selector' escribiendo .card con relative.", css: ["\\.card\\s*\\{[^}]*position:\\s*relative"] },
    { id: "abs", label: ".badge con position: absolute, top y left", hint: "Usa 'posición selector' en .badge con absolute, top y left.", css: ["\\.badge\\s*\\{[^}]*position:\\s*absolute", "top:", "left:"] },
    { id: "sty", label: "Color y fondo en .badge", hint: "Usa 'color selector' en .badge.", css: ["\\.badge\\s*\\{[^}]*background:"] },
  ],
  "css-15": [
    { id: "link", label: "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)", hint: "En index.html coloca 'enlazar hoja CSS' con estilos.css.", html: ['href="estilos\\.css"'] },
    { id: "dim", label: "Ancho y alto fijos en .ventana", hint: "Usa 'tamaño selector' en .ventana con width y height.", css: ["\\.ventana\\s*\\{[^}]*width:", "\\.ventana\\s*\\{[^}]*height:"] },
    { id: "ov", label: "overflow: auto o hidden en .ventana", hint: "Usa 'overflow selector' en .ventana.", css: ["\\.ventana\\s*\\{[^}]*overflow:\\s*(?:auto|hidden|scroll)"] },
    { id: "z2", label: "z-index configurado en .capa1 y .capa2", hint: "Usa dos bloques 'posición selector' en .capa1 y .capa2 con z-index.", css: ["\\.capa1\\s*\\{[^}]*z-index:", "\\.capa2\\s*\\{[^}]*z-index:"] },
    { id: "vis", label: "visibility: hidden en .fantasma", hint: "Usa 'overflow selector' en .fantasma con visibility: hidden.", css: ["\\.fantasma\\s*\\{[^}]*visibility:\\s*hidden"] },
  ],
  "css-16": [
    { id: "link", label: "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)", hint: "En index.html coloca 'enlazar hoja CSS' con estilos.css.", html: ['href="estilos\\.css"'] },
    { id: "bar", label: ".barra con display: flex y space-between", hint: "Usa 'flex selector' en .barra con eje space-between.", css: ["\\.barra\\s*\\{[^}]*display:\\s*flex", "space-between"] },
    { id: "gal", label: ".galeria con display: flex, gap y flex-wrap: wrap", hint: "Usa 'flex selector' y 'permitir salto de línea' en .galeria.", css: ["\\.galeria\\s*\\{[^}]*display:\\s*flex", "\\.galeria\\s*\\{[^}]*flex-wrap:\\s*wrap"] },
    { id: "card", label: "Tarjetas .card estilizadas", hint: "Usa 'tarjeta brutal' escribiendo .card.", css: ["\\.card\\s*\\{[^}]*border:"] },
    { id: "grow", label: "Propiedad flex-grow o align-self aplicada", hint: "Usa 'regla selector' con flex-grow o align-self.", anyCss: ["flex-grow:", "align-self:"] },
  ],
  "css-17": [
    { id: "link", label: "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)", hint: "En index.html coloca 'enlazar hoja CSS' con estilos.css.", html: ['href="estilos\\.css"'] },
    { id: "grid", label: "display: grid, columnas y gap en .grid", hint: "Usa 'grid selector' escribiendo .grid.", css: ["\\.grid\\s*\\{[^}]*display:\\s*grid", "grid-template-columns:", "gap:"] },
    { id: "span", label: ".destacado con grid-column: span 2", hint: "Usa 'regla selector' en .destacado con grid-column y span 2.", css: ["\\.destacado\\s*\\{[^}]*grid-column:\\s*span\\s*2"] },
    { id: "rows", label: "grid-template-rows definido en .grid", hint: "Usa 'regla selector' en .grid con grid-template-rows.", css: ["grid-template-rows:"] },
    { id: "card", label: "Tarjetas .card estilizadas", hint: "Usa 'tarjeta brutal' escribiendo .card.", css: ["\\.card\\s*\\{[^}]*border:"] },
  ],
  "css-18": [
    { id: "link", label: "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)", hint: "En index.html coloca 'enlazar hoja CSS' con estilos.css.", html: ['href="estilos\\.css"'] },
    { id: "base", label: "Diseño base en .grid y .card", hint: "Usa 'grid selector' en .grid y 'tarjeta brutal' en .card.", css: ["\\.grid\\s*\\{[^}]*display:\\s*grid", "\\.card\\s*\\{"] },
    { id: "m2", label: "Al menos 2 reglas @media (ej. 768px y 480px)", hint: "Usa dos bloques 'media móvil' con anchos 768 y 480.", minType: [["bw_css_media", 2]], css: ["@media\\(max-width:768px\\)", "@media\\(max-width:480px\\)"] },
    { id: "h1", label: "Cambio de tamaño en h1 dentro de @media", hint: "Mete un 'fuente selector' para h1 dentro de 'media móvil'.", css: ["@media\\([^)]+\\)\\{[\\s\\S]*h1\\{font-size:"] },
  ],
  "css-19": [
    { id: "link", label: "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)", hint: "En index.html coloca 'enlazar hoja CSS' con estilos.css.", html: ['href="estilos\\.css"'] },
    { id: "gal", label: ".galeria organizada con Grid", hint: "Usa 'grid selector' escribiendo .galeria.", css: ["\\.galeria\\s*\\{[^}]*display:\\s*grid"] },
    { id: "fit", label: "object-fit y aspect-ratio en img", hint: "Usa 'imagen adaptable' escribiendo img.", css: ["img\\s*\\{[^}]*object-fit:", "aspect-ratio:"] },
    { id: "brd", label: "Borde y esquinas redondeadas en img", hint: "Usa 'borde selector' escribiendo img.", css: ["img\\s*\\{[^}]*border:", "border-radius:"] },
    { id: "resp", label: "Regla @media móvil o object-position", hint: "Añade 'media móvil' (768) o 'regla selector' con object-position.", anyCss: ["@media\\(max-width:", "object-position:"] },
  ],
  "css-20": [
    { id: "link", label: "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)", hint: "En index.html coloca 'enlazar hoja CSS' con estilos.css.", html: ['href="estilos\\.css"'] },
    { id: "nth", label: ":nth-child aplicado en li", hint: "Usa 'resaltar cada N' escribiendo li.", css: ["li:nth-child\\("] },
    { id: "hov_act", label: ":hover y :active en button", hint: "Usa dos bloques 'pseudo selector' en button (:hover y :active).", css: ["button:hover\\{", "button:active\\{"] },
    { id: "foc", label: ":focus en input", hint: "Usa 'pseudo selector' en input con :focus.", css: ["input:focus\\{"] },
    { id: "pe", label: "Pseudoelemento ::before o ::after", hint: "Usa 'pseudo selector' eligiendo ::before o ::after.", css: ["::(?:before|after)\\{"] },
  ],
  "css-21": [
    { id: "link", label: "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)", hint: "En index.html coloca 'enlazar hoja CSS' con estilos.css.", html: ['href="estilos\\.css"'] },
    { id: "c_tr", label: "transition y :hover en .card", hint: "Usa 'transición selector' y ':hover' en .card.", css: ["\\.card\\s*\\{[^}]*transition:", "\\.card:hover"] },
    { id: "b_tr", label: "transition y :hover en .btn", hint: "Usa 'transición selector' y ':hover' en .btn.", css: ["\\.btn\\s*\\{[^}]*transition:", "\\.btn:hover"] },
    { id: "del", label: "transition-delay o timing-function personalizado", hint: "Usa 'regla selector' con transition-delay o transition-timing-function.", anyCss: ["transition-delay:", "transition-timing-function:"] },
  ],
  "css-22": [
    { id: "link", label: "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)", hint: "En index.html coloca 'enlazar hoja CSS' con estilos.css.", html: ['href="estilos\\.css"'] },
    { id: "sello", label: "Transformación rotate en .sello", hint: "Usa 'transformar selector' en .sello con rotar.", css: ["\\.sello\\s*\\{[^}]*transform:\\s*rotate"] },
    { id: "orig", label: "transform-origin definido en .sello", hint: "Usa 'regla selector' en .sello con transform-origin.", css: ["\\.sello\\s*\\{[^}]*transform-origin:"] },
    { id: "hov", label: "Efecto transform en .card:hover", hint: "Usa 'pseudo selector' en .card (:hover) con transform.", css: ["\\.card:hover\\s*\\{[^}]*transform:"] },
    { id: "tr", label: "Transición suave en .card", hint: "Usa 'transición selector' en .card.", css: ["\\.card\\s*\\{[^}]*transition:"] },
  ],
  "css-23": [
    { id: "link", label: "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)", hint: "En index.html coloca 'enlazar hoja CSS' con estilos.css.", html: ['href="estilos\\.css"'] },
    { id: "kf2", label: "Mínimo 2 animaciones @keyframes con nombre propio", hint: "Usa 2 bloques 'animación @keyframes' con nombres distintos.", minType: [["bw_css_keyframes", 2]], css: ["@keyframes"] },
    { id: "card", label: "Animación aplicada en .card", hint: "Asigna una animación al selector .card.", css: ["\\.card\\s*\\{[^}]*animation:"] },
    { id: "inf", label: "Animación continua (infinite) en .estrella", hint: "Asigna una animación infinite al selector .estrella.", css: ["\\.estrella\\s*\\{[^}]*animation:[^;]*infinite"] },
    { id: "fill", label: "animation-fill-mode o animation-delay configurado", hint: "Usa 'regla selector' con animation-fill-mode: forwards.", anyCss: ["animation-fill-mode:", "animation-delay:"] },
  ],
  "css-24": [
    { id: "link", label: "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)", hint: "En index.html coloca 'enlazar hoja CSS' con estilos.css.", html: ['href="estilos\\.css"'] },
    { id: "vars2", label: "Mínimo 2 variables CSS declaradas en :root", hint: "Usa 2 bloques 'variable CSS' con nombre y valor.", minType: [["bw_css_var", 2]], css: [":root\\{--[a-zA-Z0-9_-]+:"] },
    { id: "use2", label: "Uso de var(--...) en al menos 2 reglas", hint: "Aplica var(--...) en dos bloques 'regla selector'.", minType: [["bw_css_rule", 2]], css: ["var\\(--"] },
    { id: "fn", label: "Función fluida clamp() o calc() aplicada", hint: "En 'regla selector' usa clamp(...) o calc(...).", css: ["(?:clamp|calc)\\("] },
    { id: "org", label: "Hoja organizada con comentario CSS /* ... */", hint: "Añade un bloque 'comentario CSS' con texto.", css: ["/\\*\\s*\\S[\\s\\S]*?\\*/"] },
  ],
  "css-25": [
    { id: "link", label: "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)", hint: "En index.html coloca 'enlazar hoja CSS' con estilos.css.", html: ['href="estilos\\.css"'] },
    { id: "vars", label: "Variables CSS en :root y var(--...)", hint: "Declara variables con 'variable CSS' y aplícalas con var(--...).", css: [":root\\{--", "var\\(--"] },
    { id: "nav", label: "Barra .topbar con Flexbox y position: sticky", hint: "Usa 'flex selector' y 'menú fijo' en .topbar.", css: ["\\.topbar\\s*\\{[^}]*display:flex", "\\.topbar\\s*\\{[^}]*position:sticky"] },
    { id: "grid", label: "Catálogo .grid con CSS Grid + tarjetas .card", hint: "Usa 'grid selector' en .grid y 'tarjeta brutal' en .card.", css: ["\\.grid\\s*\\{[^}]*display:grid", "\\.card\\s*\\{[^}]*border:"] },
    { id: "img", label: "Imágenes adaptables (object-fit / aspect-ratio)", hint: "Usa 'imagen adaptable' sobre img.", css: ["img\\s*\\{[^}]*object-fit:", "aspect-ratio:"] },
    { id: "fx_media", label: ":hover + transition, @keyframes y @media móvil", hint: "Añade transición + :hover, una animación @keyframes y 'media móvil' (768).", css: ["transition:", ":hover", "@keyframes", "@media\\(max-width:"] },
  ],

  // ================= JS BOSS FINAL (30 lecciones · Retos exigentes y acumulativos) =================
  "js-1": [
    { id: "log2", label: "Mínimo 2 mensajes con console.log()", hint: "Usa 2 bloques 'depurar ver' con distintos mensajes.", minType: [["bw_js_log", 2]], js: ["console\\.log\\("] },
    { id: "dom", label: "Cambiar el texto de #titulo", hint: "Usa 'cambiar texto id' sobre titulo.", js: ["titulo", "textContent"] },
    { id: "click", label: "Interacción al hacer clic en #magia", hint: "Usa 'al click en' con id magia.", js: ["magia", EVENT] },
  ],
  "js-2": [
    { id: "cmt2", label: "Mínimo 2 comentarios // documentando secciones", hint: "Usa 2 bloques 'comentario JS //'.", minType: [["bw_js_comment", 2]], js: ["//\\s*\\S"] },
    { id: "vars2", label: "Al menos 2 variables declaradas", hint: "Declara 2 variables antes de imprimirlas.", js: ["(?:let|const)\\s+\\w+[\\s\\S]*?(?:let|const)\\s+\\w+"] },
    { id: "log2", label: "Mínimo 2 salidas en console.log()", hint: "Usa 2 bloques 'depurar ver'.", minType: [["bw_js_log", 2]] },
  ],
  "js-3": [
    { id: "c2", label: "Mínimo 2 constantes const", hint: "Usa 2 bloques 'constante const'.", minType: [["bw_js_const", 2]], js: ["const\\s+\\w+"] },
    { id: "l2", label: "Mínimo 2 variables let", hint: "Usa 2 bloques 'variable'.", minType: [["bw_js_var", 2]], js: ["let\\s+\\w+"] },
    { id: "reas", label: "Reasignación de una variable let", hint: "Usa 'instrucción JS' para cambiar el valor de una variable let (ej. monedas = 50;).", js: ["(?:^|\\n)\\s*[a-zA-Z_$]\\w*\\s*=[^=]"] },
    { id: "log", label: "Impresión en console.log()", hint: "Imprime en consola con 'depurar ver'.", js: ["console\\.log\\("] },
  ],
  "js-4": [
    { id: "snb", label: "Variables String, Number y Boolean", hint: "Declara texto, número y true/false.", js: ['"', "\\d+", "(?:true|false)"] },
    { id: "nu", label: "Declaración con null y undefined", hint: "Usa 'instrucción JS' para declarar una variable con null y otra sin valor (undefined).", js: ["=\\s*null", "let\\s+\\w+\\s*;"] },
    { id: "to3", label: "Mínimo 3 comprobaciones con typeof", hint: "Usa 3 bloques 'ver tipo (typeof) de'.", minType: [["bw_js_typeof", 3]], js: ["typeof\\s+"] },
  ],
  "js-5": [
    { id: "vars", label: "2 variables numéricas declaradas", hint: "Crea 2 variables con números.", js: ["(?:let|const)\\s+\\w+\\s*=\\s*\\d+[\\s\\S]*?(?:let|const)\\s+\\w+\\s*=\\s*\\d+"] },
    { id: "ops3", label: "Mínimo 3 operaciones aritméticas (+, -, *, /, %)", hint: "Usa 3 bloques 'operación' con operadores aritméticos.", minType: [["bw_js_op", 3]] },
    { id: "cmp", label: "Igualdad estricta (===) o lógica (&& / ||)", hint: "Añade un bloque 'operación' usando ===, !==, && o ||.", js: ["(?:===|!==|&&|\\|\\|)"] },
    { id: "log", label: "Resultados impresos con console.log()", hint: "Imprime los resultados en consola.", js: ["console\\.log\\("] },
  ],
  "js-6": [
    { id: "num", label: "Conversión explícita con Number()", hint: "Usa 'instrucción JS' con Number(...).", js: ["Number\\("] },
    { id: "str", label: "Conversión explícita con String()", hint: "Usa 'instrucción JS' con String(...).", js: ["String\\("] },
    { id: "greet", label: "Interacción conectada con #nom, #b y #t", hint: "Usa 'saludar input' con nom, t y b.", js: ["nom", "onclick"] },
    { id: "log", label: "Salida verificada con console.log()", hint: "Imprime con 'depurar ver'.", js: ["console\\.log\\("] },
  ],
  "js-7": [
    { id: "ifs", label: "Estructura if / else if / else (o anidado)", hint: "Anida un 'si ... si no' dentro de otro.", js: ["if\\s*\\([\\s\\S]*?if\\s*\\("] },
    { id: "cmp", label: "Comparaciones con >= y ===", hint: "Usa >= y === en tus condiciones.", js: [">=", "==="] },
    { id: "out", label: "Salida en console.log() y en #res", hint: "Imprime en consola y actualiza #res con 'cambiar texto id'.", js: ["console\\.log\\(", "res", "textContent"] },
  ],
  "js-8": [
    { id: "sw", label: "Estructura switch con case y break", hint: "Usa el bloque 'switch' con variable, case y break.", js: ["switch\\s*\\(", "case\\s+", "break;"] },
    { id: "def", label: "Rama default configurada", hint: "Coloca un bloque dentro de 'por defecto' en switch.", js: ["default:\\s*\\S"] },
    { id: "ter", label: "Operador ternario (? :) usado", hint: "En 'instrucción JS' escribe un ternario: let msg = ... ? ... : ...;", js: ["\\?[^:]+:"] },
    { id: "log", label: "Resultados impresos en consola", hint: "Imprime ambos resultados con console.log().", js: ["console\\.log\\("] },
  ],
  "js-9": [
    { id: "for", label: "Ciclo for implementado", hint: "Usa 'repetir N veces'.", js: ["for\\s*\\("] },
    { id: "while", label: "Ciclo while con actualización de contador", hint: "Usa 'mientras' y actualiza la variable dentro (ej. c++;).", js: ["while\\s*\\(", "(?:\\+\\+|--|\\+=|-=)"] },
    { id: "log", label: "Salida acumulada en console.log()", hint: "Imprime el resultado final en consola.", js: ["console\\.log\\("] },
  ],
  "js-10": [
    { id: "var", label: "Número secreto y variable de puntos/intentos", hint: "Declara secreto y puntos.", js: ["(?:let|const)\\s+\\w+[\\s\\S]*?(?:let|const)\\s+\\w+"] },
    { id: "loop", label: "Ciclo con condicional de pistas", hint: "Combina ciclo for/while con condicionales if.", js: ["(?:for|while)\\s*\\(", "if\\s*\\("] },
    { id: "brk", label: "Uso de break al encontrar el secreto", hint: "Usa 'instrucción JS' con break;.", js: ["break;"] },
    { id: "cnt", label: "Uso de continue y salida final en consola", hint: "Añade continue; y muestra el resultado con console.log().", js: ["continue;", "console\\.log\\("] },
  ],
  "js-11": [
    { id: "fn2", label: "Mínimo 2 funciones declaradas con parámetros", hint: "Usa 2 bloques 'función () retornar' con parámetros.", minType: [["bw_js_func_ret", 2]], js: ["function\\s+\\w+\\([^)]+\\)"] },
    { id: "ret", label: "Uso de return devolviendo valores en ambas", hint: "Rellena el campo retornar en ambas funciones.", js: ["return\\s+[\\s\\S]*?return\\s+"] },
    { id: "call", label: "Llamadas con argumentos y console.log()", hint: "Imprime el resultado en consola.", js: ["console\\.log\\("] },
  ],
  "js-12": [
    { id: "decl", label: "Function declaration clásica", hint: "Usa 'función () retornar' o 'definir función'.", js: ["function\\s+\\w+\\("] },
    { id: "expr", label: "Function expression o anónima en const", hint: "En 'instrucción JS' escribe: const f = function(x) { ... };", js: ["const\\s+\\w+\\s*=\\s*function\\s*\\("] },
    { id: "arr", label: "Arrow function (=>) con parámetro predeterminado (=)", hint: "En 'instrucción JS' escribe: const g = (n = 2) => n * 2;", js: ["=\\s*[^=>]+\\)\\s*=>|=>"] },
    { id: "defp", label: "Parámetro predeterminado (= valor)", hint: "Incluye un parámetro con valor por defecto (ej. n = 2).", js: ["\\([^)]*=\\s*[^=][^)]*\\)"] },
  ],
  "js-13": [
    { id: "arr", label: "Array creado con corchetes", hint: "Usa 'lista con items'.", js: ["\\[[^\\]]+\\]"] },
    { id: "mod", label: "Modificación directa por índice (ej. lista[1] = ...)", hint: "En 'instrucción JS' cambia un índice.", js: ["\\w+\\[\\d+\\]\\s*="] },
    { id: "len", label: "Lectura con .length", hint: "Usa .length en consola o en el for.", js: ["\\.length"] },
    { id: "loop", label: "Recorrido con ciclo for imprimiendo cada elemento", hint: "Usa un for y console.log().", js: ["for\\s*\\(", "console\\.log\\("] },
  ],
  "js-14": [
    { id: "push", label: "push() aplicado", hint: "Usa 'añadir a lista' (push).", js: ["\\.push\\("] },
    { id: "pop", label: "pop() o shift() aplicado", hint: "En 'instrucción JS' llama .pop() o .shift().", anyJs: ["\\.pop\\(", "\\.shift\\("] },
    { id: "inc", label: "Búsqueda con includes() o indexOf()", hint: "Usa .includes() o .indexOf().", anyJs: ["\\.includes\\(", "\\.indexOf\\("] },
    { id: "slc", label: "Corte con slice() o splice() y consola", hint: "Usa .slice() o .splice() e imprime con console.log().", anyJs: ["\\.slice\\(", "\\.splice\\("], js: ["console\\.log\\("] },
  ],
  "js-15": [
    { id: "arr_obj", label: "Array con objetos de tareas ({ ... })", hint: "Declara un array que contenga objetos.", js: ["\\[[^\\]]*\\{[^}]+\\}"] },
    { id: "fn", label: "Función para agregar tarea al array", hint: "Crea una función que haga .push({...}).", js: ["function\\s+\\w+", "\\.push\\("] },
    { id: "mod", label: "Modificación de propiedad de un objeto", hint: "Cambia una propiedad (ej. tareas[0].hecha = true;).", js: ["\\.[a-zA-Z_$]\\w*\\s*="] },
    { id: "log", label: "Listado impreso en consola", hint: "Imprime las tareas con console.log().", js: ["console\\.log\\("] },
  ],
  "js-16": [
    { id: "doc", label: "Lectura de propiedad de document en consola", hint: "Usa 'depurar ver' con document.title o document.body.children.length.", js: ["console\\.log\\([^)]*document\\."] },
    { id: "t1", label: "Actualización de #titulo desde JS", hint: "Usa 'cambiar texto id' sobre titulo.", js: ["titulo", "textContent"] },
    { id: "t2", label: "Actualización de #desc desde JS", hint: "Usa otro 'cambiar texto id' sobre desc.", js: ["desc", "textContent"] },
  ],
  "js-17": [
    { id: "id", label: "Uso de getElementById()", hint: "Usa 'cambiar texto id' sobre cabecera.", js: ["getElementById\\("] },
    { id: "qs", label: "Uso de querySelector()", hint: "Usa 'selector CSS cambiar texto' sobre .nota.", js: ["querySelector\\("] },
    { id: "qsa", label: "Uso de querySelectorAll() con forEach", hint: "Usa 'instrucción JS' con querySelectorAll('.item').forEach(...).", js: ["querySelectorAll\\(", "forEach\\("] },
  ],
  "js-18": [
    { id: "tc", label: "textContent aplicado en #titulo", hint: "Usa 'cambiar texto id' sobre titulo.", js: ["titulo", "textContent"] },
    { id: "ih", label: "innerHTML con etiqueta HTML en #caja", hint: "En 'instrucción JS': document.getElementById('caja').innerHTML = '<strong>...</strong>';", js: ["innerHTML\\s*=", "<\\w+>"] },
    { id: "ga", label: "Lectura con getAttribute()", hint: "Usa getAttribute('href') en consola.", js: ["getAttribute\\("] },
    { id: "sa", label: "Actualización con setAttribute()", hint: "Usa setAttribute('href', ...) en #enlace.", js: ["setAttribute\\("] },
  ],
  "js-19": [
    { id: "clk", label: "Conectado a un clic en #btn", hint: "Usa 'al hacer clic' en btn.", js: ["btn", EVENT] },
    { id: "cls", label: "Uso de classList.toggle() o add()/remove()", hint: "Usa 'clase en id' sobre caja.", js: ["classList\\.(?:toggle|add|remove)"] },
    { id: "sty", label: "Modificación directa con .style", hint: "Usa el.style.backgroundColor o .style.color en 'instrucción JS'.", js: ["\\.style\\."] },
    { id: "cnt", label: "Comprobación con classList.contains()", hint: "Imprime classList.contains('activo') en consola.", js: ["classList\\.contains\\("] },
  ],
  "js-20": [
    { id: "ce", label: "Creación dinámica con createElement()", hint: "Usa 'crear <tag>' dentro de #agregar.", js: ["createElement\\("] },
    { id: "ap", label: "Inserción con appendChild() o append()", hint: "Inserta dentro de #contenedor.", anyJs: ["appendChild\\(", "\\.append\\("] },
    { id: "btns", label: "Botones #agregar y #borrar conectados", hint: "Usa dos 'al hacer clic' para agregar y borrar.", js: ["agregar", "borrar"] },
    { id: "rem", label: "Eliminación usando .remove() en un elemento", hint: "Dentro de #borrar llama .remove().", js: ["\\.remove\\("] },
  ],
  "js-21": [
    { id: "e1", label: "addEventListener('click', ...) en #btn", hint: "Usa 'addEventListener' en #btn con evento click.", js: ["btn", "addEventListener\\([\"']click[\"']"] },
    { id: "e2", label: "Segundo addEventListener ('keydown' o 'input') en #campo", hint: "Usa 'addEventListener' en #campo con keydown o input.", js: ["campo", "addEventListener\\([\"'](?:keydown|input)[\"']"] },
    { id: "obj", label: "Lectura del objeto evento (e.key o e.target)", hint: "Lee e.key o e.target.value dentro del segundo listener.", anyJs: ["e\\.key", "e\\.target"] },
    { id: "out", label: "Actualización visible en #salida", hint: "Actualiza #salida en los eventos.", js: ["salida", "textContent"] },
  ],
  "js-22": [
    { id: "sub", label: "Evento submit con e.preventDefault()", hint: "Usa 'addEventListener' en #f con evento submit.", js: ["addEventListener\\([\"']submit[\"']|onsubmit", "preventDefault\\(\\)"] },
    { id: "em", label: "Validación del campo correo (#e)", hint: "Comprueba que #e incluya '@'.", js: ["includes\\([\"']@[\"']\\)"] },
    { id: "pw", label: "Validación de longitud en contraseña (#p)", hint: "Comprueba .length >= 4 en #p.", js: ["\\.length\\s*>="] },
    { id: "err", label: "Mensajes dinámicos en #err", hint: "Pinta el resultado en #err con textContent.", js: ["err", "textContent"] },
  ],
  "js-23": [
    { id: "par", label: "Listener único en el contenedor padre #lista", hint: "Usa 'addEventListener' sobre #lista.", js: ["lista", "addEventListener\\("] },
    { id: "tgt", label: "Comprobación de e.target (.matches o tagName)", hint: "Verifica e.target dentro del listener.", js: ["e\\.target\\.(?:matches|tagName|closest)"] },
    { id: "adv", label: "Uso de CustomEvent + dispatchEvent o stopPropagation()", hint: "Usa new CustomEvent(...) + dispatchEvent() o e.stopPropagation().", anyJs: ["CustomEvent", "stopPropagation\\(\\)"] },
    { id: "out", label: "Actualización de #elegido y log en consola", hint: "Actualiza #elegido y llama a console.log().", js: ["elegido", "console\\.log\\("] },
  ],
  "js-24": [
    { id: "dt", label: "Uso de new Date() para fecha u hora", hint: "Usa new Date() y pinta en #reloj.", js: ["new Date\\("] },
    { id: "st", label: "Temporizador único con setTimeout()", hint: "Usa 'después de ms' (setTimeout).", js: ["setTimeout\\("] },
    { id: "si", label: "Intervalo repetitivo con setInterval()", hint: "Usa setInterval() para actualizar #reloj.", js: ["setInterval\\("] },
    { id: "ci", label: "Detención limpia con clearInterval()", hint: "En el clic de #parar llama clearInterval().", js: ["clearInterval\\("] },
  ],
  "js-25": [
    { id: "sg", label: "Uso de localStorage.setItem() y getItem()", hint: "Usa 'localStorage guardar' y 'localStorage leer'.", js: ["localStorage\\.setItem\\(", "localStorage\\.getItem\\("] },
    { id: "jsn", label: "Conversión con JSON.stringify() y JSON.parse()", hint: "Usa bloques 'JSON' (stringify y parse).", js: ["JSON\\.stringify\\(", "JSON\\.parse\\("] },
    { id: "del", label: "Eliminación con removeItem() o filtro", hint: "Usa 'localStorage borrar (removeItem)' o filter().", anyJs: ["removeItem\\(", "\\.filter\\("] },
    { id: "dom", label: "Interacción conectada a #nota / #guardar", hint: "Conecta #guardar o lee #nota.", anyJs: ["guardar", "nota"] },
  ],
  "js-26": [
    { id: "glb", label: "Variable en scope global", hint: "Declara una const/let fuera de funciones.", js: ["(?:const|let)\\s+\\w+"] },
    { id: "blk", label: "Variable con scope de bloque ({ })", hint: "Declara let/const dentro de un if o bloque { }.", js: ["\\{[^}]*(?:let|const)\\s+\\w+"] },
    { id: "clo", label: "Función que retorna otra función (closure)", hint: "Dentro de una función retorna function() o () => ...", js: ["return\\s+(?:function|\\([^)]*\\)\\s*=>)"] },
    { id: "log", label: "Ejecución en consola demostrando que recuerda el estado", hint: "Llama al closure 2 veces en console.log().", js: ["console\\.log\\("] },
  ],
  "js-27": [
    { id: "tc", label: "Bloque try / catch implementado", hint: "Usa 'intentar (try) si hay error (catch)'.", js: ["try\\s*\\{", "catch\\s*\\("] },
    { id: "thr", label: "Error personalizado lanzado con throw new Error()", hint: "Usa 'instrucción JS' con throw new Error('...').", js: ["throw\\s+new\\s+Error\\("] },
    { id: "fin", label: "Bloque finally ejecutado", hint: "Añade un bloque finally { ... }.", js: ["finally\\s*\\{"] },
    { id: "out", label: "Mensaje capturado en consola y en #estado", hint: "Imprime error.message y actualiza #estado.", js: ["console\\.(?:log|error)\\(", "estado"] },
  ],
  "js-28": [
    { id: "ao", label: "Objeto o array de objetos creado", hint: "Crea un objeto o array de objetos.", js: ["\\{[^}]+:"] },
    { id: "str", label: "Serialización con JSON.stringify()", hint: "Usa 'JSON a texto (stringify)'.", js: ["JSON\\.stringify\\("] },
    { id: "prs", label: "Reconstrucción con JSON.parse() dentro de try/catch", hint: "Usa 'JSON a objeto (parse)' dentro de 'intentar (try)'.", js: ["try\\s*\\{", "JSON\\.parse\\("] },
    { id: "out", label: "Dato mostrado en #salida y consola", hint: "Actualiza #salida e imprime en consola.", js: ["salida", "console\\.log\\("] },
  ],
  "js-29": [
    { id: "asy", label: "Función asíncrona con async / await", hint: "Usa 'async/await fetch' o función async.", js: ["async", "await"] },
    { id: "ftc", label: "Llamada fetch() con .json()", hint: "Usa fetch(...) y await res.json().", js: ["fetch\\(", "\\.json\\(\\)"] },
    { id: "try", label: "Manejo de errores con try / catch", hint: "Envuelve la petición en try/catch.", js: ["try\\s*\\{", "catch\\s*\\("] },
    { id: "dom", label: "Conectado al botón #go y pintado en #out", hint: "Escucha #go y actualiza #out.", js: ["go", "out"] },
  ],
  "js-30": [
    { id: "fn", label: "Constantes y funciones modulares reutilizables", hint: "Declara constantes y funciones de ayuda.", js: ["const\\s+\\w+", "function\\s+\\w+"] },
    { id: "frm", label: "Evento submit en #form con preventDefault()", hint: "Usa 'addEventListener' en #form con submit.", js: ["form", "submit", "preventDefault\\(\\)"] },
    { id: "dom", label: "Creación dinámica en el DOM (#tablero)", hint: "Usa 'crear <div/p>' dentro de #tablero.", js: ["tablero", "createElement\\("] },
    { id: "st", label: "Almacenamiento persistente (localStorage + JSON)", hint: "Guarda en localStorage usando JSON.stringify/parse.", js: ["localStorage", "JSON\\."] },
    { id: "api", label: "Consumo de API con async/await + fetch() + try/catch en #apiBtn", hint: "Conecta #apiBtn a una petición fetch asíncrona.", js: ["apiBtn", "async", "await", "fetch\\(", "try\\s*\\{"] },
  ],
};

export function reglasDe(leccionId: string, mode: "mision" | "boss" = "mision"): Regla[] {
  if (mode === "boss" && REGLAS_BOSS[leccionId]) {
    return REGLAS_BOSS[leccionId];
  }
  return REGLAS[leccionId] ?? [];
}
