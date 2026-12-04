import type { Leccion } from "./cursos";

export const CSS_LECCIONES: Leccion[] = [
  // ==================== MÓDULO 1. FUNDAMENTOS DE CSS ====================
  {
    id: "css-1",
    curso: "css",
    orden: 1,
    modulo: 1,
    moduloTitulo: "Módulo 1 · Fundamentos de CSS",
    titulo: "Introducción a CSS",
    dificultad: "Facil",
    xp: 25,
    concepto: "CSS da color, tamaño y presentación visual a la estructura HTML.",
    intro: {
      parrafos: [
        "Si HTML es el esqueleto y los ladrillos de tu página web, CSS (Cascading Style Sheets) es la pintura, la tipografía y el diseño visual que el navegador aplica encima.",
        "El navegador lee primero el documento HTML para construir el árbol de elementos y luego interpreta las reglas de la hoja de estilos CSS para decidir de qué color, tamaño y posición se dibuja cada etiqueta.",
        "Gracias a CSS puedes separar el contenido (HTML) de su apariencia (CSS), cambiando todo el diseño de un sitio desde una sola hoja de estilos.",
        "En un flujo profesional trabajamos con dos archivos separados: en la pestaña 'index.html' vive la estructura HTML con el bloque <link rel=\"stylesheet\" href=\"estilos.css\">, y en la pestaña 'estilos.css' construyes tus reglas CSS en una hoja limpia e independiente."
      ],
      tips: [
        "Abre la pestaña 'estilos' arriba del editor para usar los bloques azules de CSS.",
        "Tu HTML ya viene listo como base; concéntrate en aplicar estilos sobre las etiquetas existentes.",
        "Pulsa el botón del ojo en la barra del editor para ver en vivo cómo cambia la página."
      ]
    },
    pasos: [
      "Ve a la pestaña 'estilos' del editor.",
      "Arrastra el bloque 'color selector' y escribe h1 como selector.",
      "Elige un color para el texto y otro para el fondo."
    ],
    ejemplo: "<h1>Hola CSS</h1>\n<p>El estilo separa diseño y estructura.</p>\n<style>\nh1 { color: #FF6B35; background: #1a1523; padding: 12px; border-radius: 12px; }\np { font-size: 18px; }\n</style>",
    mision: "En la pestaña 'estilos', aplica color y fondo al título h1 y ajusta el tamaño de letra del párrafo p.",
    codigoInicial: "<h1>Mi primera página con CSS</h1>\n<p>HTML construye la estructura y CSS le da vida visual.</p>",
    bossCodigoRoto: "<h1>Mi primera página con CSS</h1>\n<p>HTML construye la estructura y CSS le da vida visual.</p>",
    solucion: "<h1>Mi primera página con CSS</h1>\n<p>HTML construye la estructura y CSS le da vida visual.</p>\n<style>\nh1 { color: #ff6b35; background: #1a1523; padding: 12px; border-radius: 12px; }\np { font-size: 24px; }\n</style>",
    labLibre: ["bw_css_color", "bw_css_font", "bw_css_center"],
    boss: "Reto Boss de Rocket: Estiliza una portada completa aplicando color y fondo tanto a h1 como a p, cambia sus tamaños de fuente y centra el texto de toda la página.",
    bossChecklist: [
      "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)",
      "Color y fondo en h1",
      "Color y fondo diferente en p",
      "Tamaño de fuente en h1 y p",
      "Texto centrado con 'centrar texto'"
    ],
    pistas: [
      "Usa dos bloques 'color selector': uno para h1 y otro para p.",
      "Añade dos bloques 'fuente selector' y un bloque 'centrar texto'."
    ],
    quiz: [
      { q: "¿Qué función cumple CSS frente a HTML?", opciones: ["Define la presentación visual y diseño del HTML", "Reemplaza las etiquetas HTML en el servidor", "Crea bases de datos locales"], correcta: 0 },
      { q: "¿Qué significa la sigla CSS?", opciones: ["Cascading Style Sheets", "Creative Syntax System", "Code Structure Source"], correcta: 0 },
      { q: "¿Cómo interpreta el navegador una página con CSS?", opciones: ["Lee el HTML y aplica encima las reglas de estilo CSS", "Ignora el HTML si existe CSS", "Convierte el CSS en etiquetas <table>"], correcta: 0 },
      { q: "¿Qué ocurre si escribes reglas en `estilos.css` pero olvidas poner `<link rel=\"stylesheet\" href=\"estilos.css\">` en `index.html`?", opciones: ["El navegador muestra el HTML sin ninguno de los estilos de `estilos.css`", "El navegador busca automáticamente todos los archivos .css de la computadora", "La página da error 404 y no muestra el texto"], correcta: 0 },
      { q: "¿En qué pestaña del editor debes colocar el bloque `enlazar hoja CSS <link>`?", opciones: ["En `index.html`, porque `<link>` es una etiqueta HTML que conecta la hoja externa", "Dentro de `estilos.css` al final del archivo", "No hace falta conectar los archivos"], correcta: 0 }
    ]
  },
  {
    id: "css-2",
    curso: "css",
    orden: 2,
    modulo: 1,
    moduloTitulo: "Módulo 1 · Fundamentos de CSS",
    titulo: "Sintaxis y estructura de CSS",
    dificultad: "Facil",
    xp: 25,
    concepto: "Regla CSS: selector { propiedad: valor; } y comentarios /* ... */.",
    intro: {
      parrafos: [
        "Cada regla CSS tiene una estructura exacta: un selector (a qué etiqueta afecta) seguido de llaves { } que encierran declaraciones formadas por propiedad: valor; separadas por punto y coma.",
        "Un error muy común al escribir CSS a mano es olvidar los dos puntos (:), el punto y coma (;) al final de la declaración o cerrar mal una llave }. Los bloques evitan esos errores de sintaxis mientras aprendes su estructura.",
        "También puedes escribir comentarios con /* texto */ para documentar secciones de tu hoja de estilos; el navegador los ignora por completo.",
        "En un flujo profesional trabajamos con dos archivos separados: en la pestaña 'index.html' vive la estructura HTML con el bloque <link rel=\"stylesheet\" href=\"estilos.css\">, y en la pestaña 'estilos.css' construyes tus reglas CSS en una hoja limpia e independiente."
      ],
      tips: [
        "Selector = qué elemento; Propiedad = qué característica; Valor = cómo se verá.",
        "Los comentarios en CSS siempre van entre /* y */, nunca con <!-- -->.",
        "Usa el bloque 'regla selector' para practicar cualquier pareja propiedad: valor."
      ]
    },
    pasos: [
      "Agrega un comentario CSS /* Encabezado */ al inicio.",
      "Usa 'regla selector' para aplicar una propiedad y valor sobre h1 o p.",
      "Combínalo con un bloque 'color selector'."
    ],
    ejemplo: "<h1>Sintaxis CSS</h1>\n<p>Cada declaración termina en punto y coma.</p>\n<style>\n/* Regla principal */\nh1 { letter-spacing: 2px; color: #2563EB; background: #FFF8EC; }\n</style>",
    mision: "Documenta tu hoja con un comentario CSS /* ... */ y crea una regla CSS válida usando 'regla selector' sobre p o h1.",
    codigoInicial: "<h1>Reglas y declaraciones</h1>\n<p>Selector, llaves, propiedad y valor forman la sintaxis CSS.</p>",
    bossCodigoRoto: "<h1>Reglas y declaraciones</h1>\n<p>Selector, llaves, propiedad y valor forman la sintaxis CSS.</p>",
    solucion: "<h1>Reglas y declaraciones</h1>\n<p>Selector, llaves, propiedad y valor forman la sintaxis CSS.</p>\n<style>\n/* Regla de ejemplo */\nh1 { color: #2563EB; background: #fff8ec; }\np { line-height: 1.8; }\n</style>",
    labLibre: ["bw_css_comment", "bw_css_rule", "bw_css_color", "bw_css_font"],
    boss: "Reto Boss de Rocket: Documenta dos secciones distintas con comentarios CSS /* ... */, escribe al menos 2 reglas con 'regla selector' (por ejemplo line-height y letter-spacing) y estiliza h1 y p con color y tamaño.",
    bossChecklist: [
      "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)",
      "Mínimo 2 comentarios CSS /* ... */",
      "Al menos 2 reglas personalizadas con 'regla selector'",
      "Color aplicado en h1",
      "Tamaño de fuente en h1 y p"
    ],
    pistas: [
      "Coloca un comentario arriba de las reglas de títulos y otro arriba de párrafos.",
      "En 'regla selector' prueba selector: p, propiedad: line-height, valor: 1.8."
    ],
    quiz: [
      { q: "¿Cómo se escribe correctamente un comentario en CSS?", opciones: ["/* comentario */", "// comentario", "<!-- comentario -->"], correcta: 0 },
      { q: "En la regla `p { color: blue; }`, ¿qué es `color`?", opciones: ["La propiedad", "El selector", "El valor"], correcta: 0 },
      { q: "¿Qué carácter separa cada declaración dentro de las llaves { }?", opciones: ["Punto y coma (;)", "Coma (,)", "Dos puntos (:)"], correcta: 0 },
      { q: "¿Qué pasa si en una regla CSS olvidas escribir el selector antes de las llaves `{ color: red; }`?", opciones: ["La regla es inválida y el navegador la ignora porque no sabe a qué elemento aplicarla", "Se aplica automáticamente al `<body>`", "Se aplica solo al primer `<h1>`"], correcta: 0 },
      { q: "¿Cuál de estas reglas tiene la sintaxis CSS 100% correcta?", opciones: ["`h1 { color: #ff6b35; font-size: 32px; }`", "`h1 ( color = #ff6b35, font-size = 32px )`", "`<h1 style: color=#ff6b35>`"], correcta: 0 }
    ]
  },
  {
    id: "css-3",
    curso: "css",
    orden: 3,
    modulo: 1,
    moduloTitulo: "Módulo 1 · Fundamentos de CSS",
    titulo: "Formas de aplicar CSS",
    dificultad: "Facil",
    xp: 25,
    concepto: "CSS en línea (style=''), CSS interno (<style>) y CSS externo (<link rel='stylesheet'>).",
    intro: {
      parrafos: [
        "Existen tres formas de conectar CSS con HTML: en línea mediante el atributo style='' en una etiqueta, interno dentro de la etiqueta <style> en el <head>, y externo en un archivo .css separado enlazado con <link rel='stylesheet' href='estilos.css'>.",
        "El CSS externo es la forma profesional porque permite reutilizar la misma hoja de estilos en decenas de páginas HTML y mantener el proyecto ordenado.",
        "En Blockweb, todo lo que armas en la pestaña 'estilos' simula tu hoja de estilos externa conectada automáticamente al documento HTML.",
        "En un flujo profesional trabajamos con dos archivos separados: en la pestaña 'index.html' vive la estructura HTML con el bloque <link rel=\"stylesheet\" href=\"estilos.css\">, y en la pestaña 'estilos.css' construyes tus reglas CSS en una hoja limpia e independiente."
      ],
      tips: [
        "Evita abusar del CSS en línea porque dificulta mantener páginas grandes.",
        "En la pestaña 'código' puedes ver el CSS separado exactamente como un archivo estilos.css.",
        "Prueba estilizar varios elementos desde la pestaña 'estilos' para notar lo limpio que queda el HTML."
      ]
    },
    pasos: [
      "Revisa la estructura HTML en 'index' (sin atributos style sucios).",
      "En 'estilos', aplica color y caja al contenedor .card y al título h1.",
      "Verifica en 'código' cómo HTML y CSS conviven separados."
    ],
    ejemplo: "<div class=\"card\">\n  <h1>Hoja Externa</h1>\n  <p>HTML y CSS separados.</p>\n</div>\n<style>\n.card { padding: 16px; border: 3px solid #1a1523; border-radius: 12px; background: white; }\nh1 { color: #2563EB; }\n</style>",
    mision: "Estiliza desde la hoja externa (pestaña 'estilos') el título h1 y la caja .card sin ensuciar el HTML.",
    codigoInicial: "<div class=\"card\">\n  <h1>Proyecto ordenado</h1>\n  <p>Mantén tu HTML limpio y pon el diseño en la hoja de estilos.</p>\n</div>",
    bossCodigoRoto: "<div class=\"card\">\n  <h1>Proyecto ordenado</h1>\n  <p>Mantén tu HTML limpio y pon el diseño en la hoja de estilos.</p>\n</div>",
    solucion: "<div class=\"card\">\n  <h1>Proyecto ordenado</h1>\n  <p>Mantén tu HTML limpio y pon el diseño en la hoja de estilos.</p>\n</div>\n<style>\n.card { padding: 16px; border: 3px solid #1a1523; border-radius: 12px; background: white; }\nh1 { color: #ff6b35; background: #1a1523; padding: 12px; border-radius: 12px; }\n</style>",
    labLibre: ["bw_css_color", "bw_css_font", "bw_css_box", "bw_css_rule"],
    boss: "Reto Boss de Rocket: Organiza una tarjeta completa desde CSS externo: estiliza .card con caja y fondo blanco, h1 con color/tamaño, p con color propio y añade una regla extra en body.",
    bossChecklist: [
      "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)",
      "Estilo de caja en .card",
      "Color y tamaño en h1",
      "Regla de color o fuente en p",
      "Regla de estilo en body"
    ],
    pistas: [
      "Usa el selector body en 'regla selector' o 'color selector' para dar fondo al documento.",
      "Estiliza .card con 'caja selector' y h1/p con sus propios bloques."
    ],
    quiz: [
      { q: "¿Cuál etiqueta HTML enlaza una hoja de estilos CSS externa?", opciones: ["<link rel=\"stylesheet\" href=\"estilos.css\">", "<style src=\"estilos.css\">", "<css href=\"estilos.css\">"], correcta: 0 },
      { q: "¿Por qué se prefiere CSS externo en proyectos reales?", opciones: ["Reutiliza estilos en múltiples páginas y separa HTML de diseño", "Es obligatorio para que funcione <h1>", "Evita tener que usar selectores"], correcta: 0 },
      { q: "¿Dónde se coloca la etiqueta <style> cuando usas CSS interno?", opciones: ["Dentro de <head>", "Dentro de <footer>", "Fuera de <html>"], correcta: 0 },
      { q: "¿Qué atributo de `<link>` indica al navegador la ruta del archivo CSS externo?", opciones: ["`href=\"estilos.css\"`", "`src=\"estilos.css\"`", "`url=\"estilos.css\"`"], correcta: 0 },
      { q: "¿Qué desventaja principal tiene el CSS en línea (`style=\"...\"`) frente a un archivo externo `estilos.css`?", opciones: ["Mezcla estructura con diseño y obliga a repetir estilos etiqueta por etiqueta", "No funciona en teléfonos móviles", "Solo permite usar colores en blanco y negro"], correcta: 0 }
    ]
  },
  {
    id: "css-4",
    curso: "css",
    orden: 4,
    modulo: 1,
    moduloTitulo: "Módulo 1 · Fundamentos de CSS",
    titulo: "Selectores CSS y combinadores",
    dificultad: "Media",
    xp: 35,
    concepto: "Selectores de etiqueta, .clase, #id, universal (*), agrupados (h1, h2) y combinadores (.card > p).",
    intro: {
      parrafos: [
        "Los selectores indican con precisión qué elementos HTML recibirán estilo: por etiqueta (p), por clase reutilizable (.destacado), por identificador único (#principal) o universal (*) para todos.",
        "También puedes agrupar selectores separados por coma (h1, h2) para darles el mismo estilo sin repetir código.",
        "Los combinadores afinan aún más la puntería: descendiente (.card p), hijo directo (.card > p) o hermano adyacente (h1 + p).",
        "En un flujo profesional trabajamos con dos archivos separados: en la pestaña 'index.html' vive la estructura HTML con el bloque <link rel=\"stylesheet\" href=\"estilos.css\">, y en la pestaña 'estilos.css' construyes tus reglas CSS en una hoja limpia e independiente."
      ],
      tips: [
        "Las clases llevan punto (.card) y se pueden repetir; los ids llevan numeral (#hero) y son únicos.",
        "Un selector agrupado como 'h1, h2' aplica la regla a ambos encabezados a la vez.",
        "El selector '.card > p' solo afecta a los <p> que son hijos directos de .card."
      ]
    },
    pasos: [
      "Usa un selector de clase (.card) y un selector de id (#titulo) en 'estilos'.",
      "Crea una regla con combinador (.card > p o .card p) usando 'regla selector'."
    ],
    ejemplo: "<div class=\"card\">\n  <h2 id=\"titulo\">Selectores</h2>\n  <p>Este párrafo es hijo directo de .card.</p>\n</div>\n<style>\n#titulo { color: #FF6B35; }\n.card > p { color: #2563EB; }\n</style>",
    mision: "Aplica estilos usando al menos un selector de clase (.card), un selector de id (#titulo) y un combinador (.card > p).",
    codigoInicial: "<link rel=\"stylesheet\" href=\"estilos.css\" />\n<div class=\"card\">\n  <h2 id=\"titulo\">Guía de Selectores</h2>\n  <p>Primer párrafo dentro de la tarjeta.</p>\n  <section><p>Párrafo anidado en section.</p></section>\n</div>",
    bossCodigoRoto: "<div class=\"card\">\n  <h2 id=\"titulo\">Guía de Selectores</h2>\n  <p>Primer párrafo dentro de la tarjeta.</p>\n  <section><p>Párrafo anidado en section.</p></section>\n</div>",
    solucion: "<div class=\"card\">\n  <h2 id=\"titulo\">Guía de Selectores</h2>\n  <p>Primer párrafo dentro de la tarjeta.</p>\n  <section><p>Párrafo anidado en section.</p></section>\n</div>\n<style>\n#titulo { color: #ff6b35; background: #1a1523; padding: 12px; border-radius: 12px; }\n.card { padding: 16px; border: 3px solid #1a1523; border-radius: 12px; background: white; }\n.card > p { font-weight: 700; }\n</style>",
    labLibre: ["bw_css_rule", "bw_css_color", "bw_css_font", "bw_css_box"],
    boss: "Reto Boss de Rocket: Demuestra dominio total de selectores usando en la misma hoja: selector universal (*), selector agrupado (h1, h2 o h2, p), selector de id (#titulo), selector de clase (.card) y combinador (.card > p o h2 + p).",
    bossChecklist: [
      "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)",
      "Selector universal (*)",
      "Selector agrupado con coma (ej. h1, h2)",
      "Selector de id (#titulo)",
      "Selector de clase (.card)",
      "Combinador (.card > p o h2 + p)"
    ],
    pistas: [
      "Usa 'regla selector' con selector: * , propiedad: box-sizing , valor: border-box.",
      "Usa 'regla selector' con selector: .card > p , propiedad: color , valor: #2563EB."
    ],
    quiz: [
      { q: "¿Qué selecciona la regla `.card > p`?", opciones: ["Solo los <p> que son hijos directos de .card", "Todos los <p> de toda la página", "Solo el primer <p> fuera de .card"], correcta: 0 },
      { q: "¿Cuál selector apunta a TODOS los elementos del documento?", opciones: ["*", "all", "body > *"], correcta: 0 },
      { q: "¿Cómo seleccionas dos etiquetas distintas en una sola regla CSS?", opciones: ["Separadas por coma: h1, h2", "Separadas por más: h1 + h2", "Separadas por punto: h1.h2"], correcta: 0 },
      { q: "¿Cuál es la diferencia entre `.card p` (espacio) y `.card > p` (mayor que)?", opciones: ["`.card p` selecciona cualquier `<p>` descendiente en cualquier nivel; `.card > p` solo hijos directos", "Son idénticos en todos los casos", "`.card > p` selecciona los párrafos que están fuera de `.card`"], correcta: 0 },
      { q: "¿Qué selecciona el combinador de hermano adyacente `h2 + p`?", opciones: ["Únicamente el primer `<p>` que va inmediatamente después de un `<h2>`", "Todos los `<p>` y todos los `<h2>` del documento", "Los `<h2>` que están dentro de un `<p>`"], correcta: 0 }
    ]
  },
  {
    id: "css-5",
    curso: "css",
    orden: 5,
    modulo: 1,
    moduloTitulo: "Módulo 1 · Fundamentos de CSS",
    titulo: "Cascada, herencia y especificidad",
    dificultad: "Media",
    xp: 40,
    concepto: "Orden de cascada, herencia de texto y jerarquía de especificidad (etiqueta < clase < id < !important).",
    intro: {
      parrafos: [
        "Cuando dos reglas CSS compiten por el mismo elemento, el navegador decide cuál gana siguiendo tres criterios: origen/importancia (!important), especificidad del selector y orden en la cascada (la última regla empatada gana).",
        "La jerarquía de especificidad de menor a mayor es: selector de etiqueta (p = 1), selector de clase (.aviso = 10) y selector de id (#especial = 100).",
        "Algunas propiedades de texto (como color o font-family) se heredan de padres a hijos automáticamente; otras de caja (como border o padding) no se heredan.",
        "En un flujo profesional trabajamos con dos archivos separados: en la pestaña 'index.html' vive la estructura HTML con el bloque <link rel=\"stylesheet\" href=\"estilos.css\">, y en la pestaña 'estilos.css' construyes tus reglas CSS en una hoja limpia e independiente."
      ],
      tips: [
        "Un #id siempre vence a una .clase, y una .clase siempre vence a una etiqueta.",
        "Reserva !important solo para emergencias porque rompe la cascada natural.",
        "Si dos selectores tienen el mismo peso, gana el que aparece más abajo."
      ]
    },
    pasos: [
      "Define una regla general en body o p para probar la herencia.",
      "Sobrescribe el color de un elemento concreto usando una clase (.aviso) y luego un id (#ganador)."
    ],
    ejemplo: "<p>Hereda de body</p>\n<p class=\"aviso\" id=\"ganador\">Gana el #id por especificidad</p>\n<style>\nbody { color: #3d354b; }\n.aviso { color: #2563EB; }\n#ganador { color: #FF6B35; }\n</style>",
    mision: "Demuestra la jerarquía de especificidad creando reglas en conflicto para p, .aviso y #ganador.",
    codigoInicial: "<link rel=\"stylesheet\" href=\"estilos.css\" />\n<p>Párrafo base que hereda estilos.</p>\n<p class=\"aviso\">Párrafo con clase .aviso.</p>\n<p class=\"aviso\" id=\"ganador\">Párrafo con .aviso y #ganador.</p>",
    bossCodigoRoto: "<p>Párrafo base que hereda estilos.</p>\n<p class=\"aviso\">Párrafo con clase .aviso.</p>\n<p class=\"aviso\" id=\"ganador\">Párrafo con .aviso y #ganador.</p>",
    solucion: "<p>Párrafo base que hereda estilos.</p>\n<p class=\"aviso\">Párrafo con clase .aviso.</p>\n<p class=\"aviso\" id=\"ganador\">Párrafo con .aviso y #ganador.</p>\n<style>\np { color: #3d354b; }\n.aviso { color: #2563EB; background: #dbeafe; padding: 12px; border-radius: 12px; }\n#ganador { color: #ff6b35; background: #1a1523; padding: 12px; border-radius: 12px; }\n</style>",
    labLibre: ["bw_css_rule", "bw_css_color", "bw_css_font"],
    boss: "Reto Boss de Rocket: Configura herencia en body (font-family o color), sobrescribe con selectores p, .aviso y #ganador en orden de especificidad, y añade una regla con !important para resolver un conflicto forzado.",
    bossChecklist: [
      "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)",
      "Herencia definida en body",
      "Regla para selector de etiqueta p",
      "Regla más específica para .aviso",
      "Regla para #ganador",
      "Uso controlado de !important en una declaración"
    ],
    pistas: [
      "En 'regla selector' puedes escribir valor: #22C55E !important para aplicar importancia máxima.",
      "Recuerda: #id (100) > .clase (10) > etiqueta (1)."
    ],
    quiz: [
      { q: "Si un <p class=\"nota\" id=\"uno\"> tiene reglas para p, .nota y #uno, ¿cuál gana?", opciones: ["#uno (selector de ID)", ".nota (selector de clase)", "p (selector de etiqueta)"], correcta: 0 },
      { q: "Cuando dos selectores tienen exactamente la misma especificidad, ¿qué regla aplica?", opciones: ["La que aparece más abajo en el CSS (cascada)", "La primera que se escribió arriba", "Ninguna, se anulan"], correcta: 0 },
      { q: "¿Cuál de estas propiedades SÍ se hereda normalmente de padres a hijos?", opciones: ["color y font-family", "border y margin", "padding y width"], correcta: 0 },
      { q: "Ordena de MENOR a MAYOR especificidad: `#hero`, `p`, `.destacado`", opciones: ["`p` < `.destacado` < `#hero`", "`.destacado` < `p` < `#hero`", "`#hero` < `.destacado` < `p`"], correcta: 0 },
      { q: "¿Por qué se considera mala práctica abusar de `!important` en toda tu hoja CSS?", opciones: ["Porque rompe la cascada natural y vuelve muy difícil sobrescribir estilos después", "Porque hace que el archivo `.css` pese el doble", "Porque desactiva los colores HEX"], correcta: 0 }
    ]
  },

  // ==================== MÓDULO 2. ESTILOS Y PROPIEDADES VISUALES ====================
  {
    id: "css-6",
    curso: "css",
    orden: 6,
    modulo: 2,
    moduloTitulo: "Módulo 2 · Estilos y Propiedades Visuales",
    titulo: "Colores y transparencias en CSS",
    dificultad: "Facil",
    xp: 35,
    concepto: "Colores por nombre, HEX (#FF6B35), RGB/RGBA y HSL/HSLA con transparencia.",
    intro: {
      parrafos: [
        "En CSS puedes expresar colores de varias formas: por nombre (tomato, navy), en hexadecimal HEX (#FF6B35), en RGB/RGBA (rgb(255, 107, 53), rgba(26, 21, 35, 0.8)) y en HSL/HSLA (matiz, saturación y luminosidad).",
        "Los formatos RGBA y HSLA agregan un cuarto valor alfa entre 0 (invisible) y 1 (sólido) para crear capas translúcidas muy usadas en tarjetas y avisos.",
        "También existe la propiedad opacity (de 0 a 1) que vuelve semitransparente a todo un elemento y su contenido.",
        "En un flujo profesional trabajamos con dos archivos separados: en la pestaña 'index.html' vive la estructura HTML con el bloque <link rel=\"stylesheet\" href=\"estilos.css\">, y en la pestaña 'estilos.css' construyes tus reglas CSS en una hoja limpia e independiente."
      ],
      tips: [
        "HEX usa pares hexadecimales para Rojo, Verde y Azul: #RRGGBB.",
        "RGBA permite transparencia solo en el fondo sin afectar la nitidez del texto.",
        "Cuida siempre el contraste entre el color del texto y el del fondo para que se lea bien."
      ]
    },
    pasos: [
      "Aplica un color HEX con 'color selector' en h1.",
      "Usa 'regla selector' para probar un color rgba(...) o hsla(...) en .card o p."
    ],
    ejemplo: "<div class=\"card\">\n  <h1>Paleta RGBA y HEX</h1>\n  <p>Transparencia controlada.</p>\n</div>\n<style>\nh1 { color: #FF6B35; }\n.card { background: rgba(37, 99, 235, 0.12); }\n</style>",
    mision: "Combina al menos un color HEX y un color con transparencia rgba() o hsla() usando 'color selector' y 'regla selector'.",
    codigoInicial: "<link rel=\"stylesheet\" href=\"estilos.css\" />\n<div class=\"card\">\n  <h1>Laboratorio de Color</h1>\n  <p>Experimenta con HEX, RGB, RGBA y HSL.</p>\n</div>",
    bossCodigoRoto: "<div class=\"card\">\n  <h1>Laboratorio de Color</h1>\n  <p>Experimenta con HEX, RGB, RGBA y HSL.</p>\n</div>",
    solucion: "<div class=\"card\">\n  <h1>Laboratorio de Color</h1>\n  <p>Experimenta con HEX, RGB, RGBA y HSL.</p>\n</div>\n<style>\nh1 { color: #ff6b35; background: #1a1523; padding: 12px; border-radius: 12px; }\n.card { background: rgba(255, 199, 0, 0.25); }\n</style>",
    labLibre: ["bw_css_color", "bw_css_rule", "bw_css_gradient", "bw_css_bg"],
    boss: "Reto Boss de Rocket: Diseña una paleta completa usando los 4 formatos de color: HEX en h1, rgba(...) en .card, hsl(...) o hsla(...) en p y un degradado de fondo en body.",
    bossChecklist: [
      "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)",
      "Color HEX (#...) aplicado a h1",
      "Color con transparencia rgba(...) en .card",
      "Color hsl(...) o hsla(...) en p",
      "Fondo degradado en body"
    ],
    pistas: [
      "Usa 'regla selector' con selector: p , propiedad: color , valor: hsl(221, 83%, 53%).",
      "Usa 'regla selector' con selector: .card , propiedad: background , valor: rgba(255, 107, 53, 0.18)."
    ],
    quiz: [
      { q: "¿Qué representa el cuarto parámetro en `rgba(26, 21, 35, 0.5)`?", opciones: ["La opacidad/transparencia (de 0 a 1)", "El brillo del borde", "La saturación del color"], correcta: 0 },
      { q: "¿Qué significa cada letra en `hsl(200, 80%, 50%)`?", opciones: ["Hue (matiz), Saturation (saturación), Lightness (luminosidad)", "Height, Size, Line", "Hex, Shade, Level"], correcta: 0 },
      { q: "¿Cuál es un formato hexadecimal (HEX) válido?", opciones: ["#FF6B35", "hex(255,0,0)", "#GG1234"], correcta: 0 },
      { q: "¿Qué diferencia hay entre aplicar `background: rgba(0,0,0,0.5)` y `opacity: 0.5` a una tarjeta?", opciones: ["`rgba` solo hace semitransparente el fondo; `opacity` vuelve transparente toda la tarjeta incluyendo su texto", "`opacity` solo afecta al borde", "No existe ninguna diferencia"], correcta: 0 },
      { q: "En el color `#00FF00`, ¿qué canal tiene el valor máximo (`FF`)?", opciones: ["El canal Verde (Green)", "El canal Rojo (Red)", "El canal Azul (Blue)"], correcta: 0 }
    ]
  },
  {
    id: "css-7",
    curso: "css",
    orden: 7,
    modulo: 2,
    moduloTitulo: "Módulo 2 · Estilos y Propiedades Visuales",
    titulo: "Tipografía y formato de texto",
    dificultad: "Facil",
    xp: 35,
    concepto: "font-family, font-size, font-weight, font-style, line-height, text-align, text-transform y letter-spacing.",
    intro: {
      parrafos: [
        "La tipografía define la personalidad y legibilidad de tu web. Con font-family eliges la familia tipográfica (sans-serif, serif o monospace), con font-size su tamaño y con font-weight su grosor.",
        "Para que los párrafos se lean sin cansar la vista, line-height controla el interlineado entre renglones (1.5 a 1.8 suele ser ideal) y text-align alinea el texto.",
        "Propiedades como text-transform (uppercase, capitalize), text-decoration (underline, none) y letter-spacing pulen títulos, botones y etiquetas.",
        "En un flujo profesional trabajamos con dos archivos separados: en la pestaña 'index.html' vive la estructura HTML con el bloque <link rel=\"stylesheet\" href=\"estilos.css\">, y en la pestaña 'estilos.css' construyes tus reglas CSS en una hoja limpia e independiente."
      ],
      tips: [
        "Incluye siempre una familia genérica de respaldo al final, como sans-serif.",
        "Combina 'tipografía selector' con 'texto selector' para controlar todo el formato de texto.",
        "En títulos en mayúsculas, añadir letter-spacing: 2px los hace lucir mucho más limpios."
      ]
    },
    pasos: [
      "Usa 'tipografía selector' en p para fijar familia, peso, alineación y line-height.",
      "Usa 'texto selector' en h1 para transformarlo a MAYÚSCULAS con espaciado de letras."
    ],
    ejemplo: "<h1>Editorial Web</h1>\n<p>Una buena tipografía mejora la lectura y ordena la jerarquía visual.</p>\n<style>\nh1 { text-transform: uppercase; letter-spacing: 2px; text-align: center; }\np { font-family: Georgia, serif; font-size: 18px; line-height: 1.6; }\n</style>",
    mision: "Personaliza la tipografía de p con 'tipografía selector' y el formato de h1 con 'texto selector'.",
    codigoInicial: "<link rel=\"stylesheet\" href=\"estilos.css\" />\n<h1>Revista Digital</h1>\n<p>El interlineado y la familia tipográfica cambian por completo la experiencia de lectura.</p>",
    bossCodigoRoto: "<h1>Revista Digital</h1>\n<p>El interlineado y la familia tipográfica cambian por completo la experiencia de lectura.</p>",
    solucion: "<h1>Revista Digital</h1>\n<p>El interlineado y la familia tipográfica cambian por completo la experiencia de lectura.</p>\n<style>\nh1 { text-decoration: underline; text-transform: uppercase; letter-spacing: 2px; }\np { font-family: Georgia, serif; font-weight: 400; font-style: normal; text-align: justify; line-height: 1.6; }\n</style>",
    labLibre: ["bw_css_typography", "bw_css_text_deco", "bw_css_font", "bw_css_center"],
    boss: "Reto Boss de Rocket: Maqueta un artículo editorial completo: título h1 en mayúsculas con letter-spacing y tamaño grande, subtítulo h2 en cursiva (italic), párrafo p con fuente serif justificada y un enlace a sin subrayado (text-decoration: none).",
    bossChecklist: [
      "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)",
      "h1 con text-transform y letter-spacing",
      "Tamaño de fuente en h1",
      "h2 con font-style: italic",
      "p con tipografía y line-height",
      "Enlace a con text-decoration: none"
    ],
    pistas: [
      "En 'tipografía selector' para h2 elige estilo: cursiva (italic).",
      "En 'texto selector' para a elige decorar: ninguna (none)."
    ],
    quiz: [
      { q: "¿Qué propiedad controla el espacio vertical entre líneas de un párrafo?", opciones: ["line-height", "letter-spacing", "word-indent"], correcta: 0 },
      { q: "¿Cómo quitas el subrayado por defecto de un enlace <a>?", opciones: ["text-decoration: none;", "text-transform: none;", "font-style: normal;"], correcta: 0 },
      { q: "¿Qué hace `text-transform: uppercase;`?", opciones: ["Muestra todo el texto en MAYÚSCULAS", "Aumenta el grosor de la letra", "Alinea el texto a la derecha"], correcta: 0 },
      { q: "¿Por qué se escribe una lista de fuentes como `font-family: 'Space Grotesk', system-ui, sans-serif`?", opciones: ["Como lista de respaldo (fallback): si falla la primera, el navegador usa la siguiente disponible", "Para que cada palabra del párrafo use una fuente distinta", "Para cargar tres hojas CSS al mismo tiempo"], correcta: 0 },
      { q: "¿Qué valor de `font-weight` equivale al texto en negrita estándar (`bold`)?", opciones: ["`700`", "`100`", "`400`"], correcta: 0 }
    ]
  },
  {
    id: "css-8",
    curso: "css",
    orden: 8,
    modulo: 2,
    moduloTitulo: "Módulo 2 · Estilos y Propiedades Visuales",
    titulo: "Fondos en CSS",
    dificultad: "Media",
    xp: 40,
    concepto: "background-color, background-image, degradados lineales/radiales, background-size, position y repeat.",
    intro: {
      parrafos: [
        "Los fondos dan atmósfera a toda la página o a secciones concretas. Puedes usar colores sólidos (background-color), degradados (linear-gradient, radial-gradient) o imágenes con url(...).",
        "Cuando usas una imagen o patrón como background-image, conviene controlar cómo se ajusta con background-size (cover para cubrir todo el espacio, contain para que quepa entera), background-position (center) y background-repeat (no-repeat).",
        "Incluso puedes combinar múltiples capas de fondo o superponer degradados semitransparentes sobre una imagen.",
        "En un flujo profesional trabajamos con dos archivos separados: en la pestaña 'index.html' vive la estructura HTML con el bloque <link rel=\"stylesheet\" href=\"estilos.css\">, y en la pestaña 'estilos.css' construyes tus reglas CSS en una hoja limpia e independiente."
      ],
      tips: [
        "background-size: cover rellena todo el contenedor recortando lo sobrante sin deformar.",
        "Usa el bloque 'fondo selector' para configurar imagen/gradiente, tamaño, posición y repetición en un paso.",
        "Prueba también 'degradado radial' para crear efectos de foco de luz."
      ]
    },
    pasos: [
      "Aplica un degradado en body con 'degradado' o 'degradado radial'.",
      "Configura un fondo en .hero o .card usando 'fondo selector' con size cover y no-repeat."
    ],
    ejemplo: "<section class=\"hero\">\n  <h1>Fondos CSS</h1>\n</section>\n<style>\nbody { background: radial-gradient(circle, #FFC700, #FF6B35); }\n.hero { background-image: linear-gradient(135deg, #1a1523, #2563EB); background-size: cover; background-position: center; background-repeat: no-repeat; color: white; padding: 24px; }\n</style>",
    mision: "Aplica un degradado en body y configura un fondo personalizado en .hero usando 'fondo selector'.",
    codigoInicial: "<link rel=\"stylesheet\" href=\"estilos.css\" />\n<section class=\"hero\">\n  <h1>Portada con Fondo</h1>\n  <p>Controla tamaño, posición y repetición.</p>\n</section>",
    bossCodigoRoto: "<section class=\"hero\">\n  <h1>Portada con Fondo</h1>\n  <p>Controla tamaño, posición y repetición.</p>\n</section>",
    solucion: "<section class=\"hero\">\n  <h1>Portada con Fondo</h1>\n  <p>Controla tamaño, posición y repetición.</p>\n</section>\n<style>\nbody { background: radial-gradient(circle, #ffc700, #ff6b35); }\n.hero { background-image: linear-gradient(135deg,#fff8ec,#fde68a); background-size: cover; background-position: center; background-repeat: no-repeat; }\n</style>",
    labLibre: ["bw_css_bg", "bw_css_gradient", "bw_css_radial", "bw_css_color"],
    boss: "Reto Boss de Rocket: Crea un escenario visual con degradado radial en body, una sección .hero con background-image, background-size: cover, background-position: center y background-repeat: no-repeat, además de color legible en h1 y p.",
    bossChecklist: [
      "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)",
      "Degradado radial en body",
      "background-image en .hero",
      "background-size y background-position configurados",
      "background-repeat: no-repeat",
      "Texto legible con color en h1 y p"
    ],
    pistas: [
      "El bloque 'fondo selector' genera automáticamente background-image, size, position y repeat.",
      "Añade 'color selector' para h1 o p si el fondo es oscuro."
    ],
    quiz: [
      { q: "¿Qué valor de `background-size` hace que la imagen cubra todo el contenedor sin deformarse?", opciones: ["cover", "repeat", "stretch"], correcta: 0 },
      { q: "¿Cómo evitas que una imagen de fondo pequeña se repita como mosaico?", opciones: ["background-repeat: no-repeat;", "background-attachment: fixed;", "background-position: top;"], correcta: 0 },
      { q: "¿Cuál función crea un fondo que irradia desde el centro en círculo?", opciones: ["radial-gradient(...)", "linear-gradient(...)", "circle-fill(...)"], correcta: 0 },
      { q: "¿Qué diferencia hay entre `background-size: cover` y `background-size: contain`?", opciones: ["`cover` llena todo el contenedor (recortando si es necesario); `contain` ajusta toda la imagen sin recortarla", "`contain` deforma la imagen y `cover` la repite en mosaico", "`cover` solo sirve para degradados"], correcta: 0 },
      { q: "¿Qué propiedad centra una imagen de fondo tanto horizontal como verticalmente?", opciones: ["`background-position: center;`", "`background-repeat: space;`", "`background-origin: border-box;`"], correcta: 0 }
    ]
  },
  {
    id: "css-9",
    curso: "css",
    orden: 9,
    modulo: 2,
    moduloTitulo: "Módulo 2 · Estilos y Propiedades Visuales",
    titulo: "Bordes, esquinas y sombras",
    dificultad: "Media",
    xp: 40,
    concepto: "border-width, border-style, border-color, border-radius, outline, box-shadow y text-shadow.",
    intro: {
      parrafos: [
        "Los bordes delimitan visualmente tus cajas usando grosor, estilo (solid, dashed, dotted, double) y color. Con border-radius redondeas las esquinas desde unos píxeles hasta un círculo perfecto (999px o 50%).",
        "La propiedad outline dibuja un contorno exterior alrededor del borde sin ocupar espacio ni mover la caja, muy útil para accesibilidad y estados de foco.",
        "Las sombras (box-shadow para cajas y text-shadow para textos) añaden profundidad o el clásico estilo gráfico neobrutalista de bloques sólidos.",
        "En un flujo profesional trabajamos con dos archivos separados: en la pestaña 'index.html' vive la estructura HTML con el bloque <link rel=\"stylesheet\" href=\"estilos.css\">, y en la pestaña 'estilos.css' construyes tus reglas CSS en una hoja limpia e independiente."
      ],
      tips: [
        "box-shadow recibe desplazamiento X, desplazamiento Y, desenfoque (blur) y color.",
        "Una sombra con desenfoque 0px crea un contorno sólido estilo cómic.",
        "Combina 'borde selector' con 'sombra dura' y 'sombra texto' para lograr tarjetas llamativas."
      ]
    },
    pasos: [
      "Personaliza el borde y radio de .card con 'borde selector'.",
      "Agrega 'sombra dura' y 'sombra texto' sobre h1."
    ],
    ejemplo: "<div class=\"card\">\n  <h1>Bordes y Sombras</h1>\n  <p>Estilo gráfico con relieve.</p>\n</div>\n<style>\n.card { border: 4px solid #1a1523; border-radius: 20px; box-shadow: 4px 4px 0 #1a1523; padding: 16px; }\nh1 { text-shadow: 3px 3px 0 #FF6B35; }\n</style>",
    mision: "Aplica un borde personalizado con border-radius en .card, añade box-shadow y pon text-shadow en h1.",
    codigoInicial: "<link rel=\"stylesheet\" href=\"estilos.css\" />\n<div class=\"card\">\n  <h1>Tarjeta Destacada</h1>\n  <p>Combina bordes sólidos, esquinas suaves y sombras.</p>\n</div>",
    bossCodigoRoto: "<div class=\"card\">\n  <h1>Tarjeta Destacada</h1>\n  <p>Combina bordes sólidos, esquinas suaves y sombras.</p>\n</div>",
    solucion: "<div class=\"card\">\n  <h1>Tarjeta Destacada</h1>\n  <p>Combina bordes sólidos, esquinas suaves y sombras.</p>\n</div>\n<style>\n.card { border: 4px solid #1a1523; border-radius: 20px; }\ndiv,button,.card { box-shadow: 4px 4px 0 #1a1523; }\nh1 { text-shadow: 3px 3px 0 #ff6b35; }\n</style>",
    labLibre: ["bw_css_border", "bw_css_shadow", "bw_css_text_shadow", "bw_css_card"],
    boss: "Reto Boss de Rocket: Construye una tarjeta de premio con borde dashed o double en .card y esquinas redondeadas, botón .btn con borde redondeado tipo píldora (999px), box-shadow, y título h1 con text-shadow y outline.",
    bossChecklist: [
      "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)",
      "Borde personalizado en .card",
      "Botón o etiqueta con border-radius 999px",
      "box-shadow aplicado",
      "text-shadow y outline en h1"
    ],
    pistas: [
      "En 'borde selector' para button elige radio 999px para hacer un botón píldora.",
      "En 'sombra texto' selecciona un outline distinto de 'sin outline'."
    ],
    quiz: [
      { q: "¿Cuál es la diferencia principal entre `border` y `outline`?", opciones: ["outline se dibuja por fuera del borde y no ocupa espacio en el tamaño de la caja", "border solo funciona en botones", "outline redondea automáticamente las esquinas"], correcta: 0 },
      { q: "¿Qué propiedad aplica sombra a las letras de un título?", opciones: ["text-shadow", "box-shadow", "font-shadow"], correcta: 0 },
      { q: "¿Qué valor de `border-radius` convierte un cuadrado en un círculo o píldora?", opciones: ["50% o 999px", "0px", "10px dashed"], correcta: 0 },
      { q: "En `box-shadow: 4px 6px 0px #1a1523`, ¿qué indican `4px`, `6px` y `0px`?", opciones: ["Desplazamiento horizontal (4px), vertical (6px) y desenfoque nulo (0px = sombra dura)", "Grosor de los 3 bordes de la caja", "Radio de las esquinas superior, central e inferior"], correcta: 0 },
      { q: "¿Qué propiedad separa el contorno `outline` del borde real del elemento?", opciones: ["`outline-offset`", "`border-spacing`", "`margin-outline`"], correcta: 0 }
    ]
  },
  {
    id: "css-10",
    curso: "css",
    orden: 10,
    modulo: 2,
    moduloTitulo: "Módulo 2 · Estilos y Propiedades Visuales",
    titulo: "Unidades de medida en CSS",
    dificultad: "Media",
    xp: 45,
    concepto: "Unidades absolutas (px) frente a relativas (%, em, rem, vw, vh, vmin, vmax).",
    intro: {
      parrafos: [
        "En CSS hay unidades absolutas como los píxeles (px) y unidades relativas que se adaptan automáticamente: porcentaje (%) respecto al padre, em respecto al tamaño de fuente del padre y rem respecto al tamaño raíz (<html>).",
        "Para diseños que dependen del tamaño de la pantalla existen las unidades de viewport: vw (1% del ancho de la ventana), vh (1% de la altura), vmin (1% del lado menor) y vmax.",
        "Usar rem para tipografías y % o vw/vh para contenedores hace que tu interfaz escale con elegancia en cualquier pantalla.",
        "En un flujo profesional trabajamos con dos archivos separados: en la pestaña 'index.html' vive la estructura HTML con el bloque <link rel=\"stylesheet\" href=\"estilos.css\">, y en la pestaña 'estilos.css' construyes tus reglas CSS en una hoja limpia e independiente."
      ],
      tips: [
        "1rem equivale normalmente a 16px si no se cambia el font-size de html.",
        "Usa % o vw para anchos flexibles en lugar de píxeles rígidos.",
        "En 'modelo caja' y 'tamaño selector' puedes escribir cualquier unidad como 2rem, 80% o 50vh."
      ]
    },
    pasos: [
      "Configura el ancho de .caja en % usando 'tamaño selector'.",
      "Define margin y padding en rem con 'modelo caja'."
    ],
    ejemplo: "<div class=\"caja\">\n  <h1>Unidades Relativas</h1>\n  <p>80% de ancho y 1.5rem de relleno.</p>\n</div>\n<style>\n.caja { width: 80%; max-width: 600px; margin: 1.5rem auto; padding: 1.5rem; }\n</style>",
    mision: "Usa unidades relativas (%) en el ancho de .caja y (rem) en su padding/margin.",
    codigoInicial: "<link rel=\"stylesheet\" href=\"estilos.css\" />\n<div class=\"caja\">\n  <h1>Escala Adaptable</h1>\n  <p>Combina px, %, rem y vh en tus diseños.</p>\n</div>",
    bossCodigoRoto: "<div class=\"caja\">\n  <h1>Escala Adaptable</h1>\n  <p>Combina px, %, rem y vh en tus diseños.</p>\n</div>",
    solucion: "<div class=\"caja\">\n  <h1>Escala Adaptable</h1>\n  <p>Combina px, %, rem y vh en tus diseños.</p>\n</div>\n<style>\n.caja { width: 85%; height: auto; max-width: 600px; }\n.caja { margin: 2rem auto; padding: 1.5rem; box-sizing: border-box; }\n</style>",
    labLibre: ["bw_css_size", "bw_css_box_model", "bw_css_rule", "bw_css_border"],
    boss: "Reto Boss de Rocket: Crea una sección .hero que ocupe el 60vh de alto mínimo o height, un contenedor .caja con ancho 85% y relleno en rem, y una regla de tamaño tipográfico en rem o em para h1.",
    bossChecklist: [
      "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)",
      "Uso de unidad de viewport (vh o vw) en .hero",
      "Ancho en porcentaje (%) en .caja",
      "Padding o margin en rem",
      "Tipografía con rem o em en h1"
    ],
    pistas: [
      "En 'tamaño selector' para .hero escribe alto: 60vh.",
      "En 'regla selector' puedes poner selector: h1 , propiedad: font-size , valor: 2.2rem."
    ],
    quiz: [
      { q: "¿Respecto a qué elemento calcula su tamaño la unidad `rem`?", opciones: ["Al elemento raíz <html>", "Al elemento padre inmediato", "Al ancho total del monitor"], correcta: 0 },
      { q: "¿Qué significa `50vh`?", opciones: ["50% de la altura visible de la ventana (viewport)", "50 píxeles verticales", "50% del ancho del párrafo"], correcta: 0 },
      { q: "¿Cuál unidad es absoluta y no escala con la fuente del usuario?", opciones: ["px", "rem", "em"], correcta: 0 },
      { q: "Si `<html>` tiene `font-size: 16px`, ¿a cuántos píxeles equivale `2rem`?", opciones: ["`32px`", "`20px`", "`18px`"], correcta: 0 },
      { q: "¿Qué diferencia hay entre `em` y `rem`?", opciones: ["`rem` siempre se basa en la raíz `<html>`; `em` depende del tamaño de fuente del contenedor padre", "`em` es una unidad absoluta en milímetros", "`rem` solo funciona en márgenes"], correcta: 0 }
    ]
  },

  // ==================== MÓDULO 3. MODELO DE CAJAS Y DISTRIBUCIÓN ====================
  {
    id: "css-11",
    curso: "css",
    orden: 11,
    modulo: 3,
    moduloTitulo: "Módulo 3 · Modelo de Cajas y Distribución",
    titulo: "Modelo de cajas (Box Model)",
    dificultad: "Media",
    xp: 45,
    concepto: "Content, padding, border, margin y cómo box-sizing: border-box simplifica el cálculo.",
    intro: {
      parrafos: [
        "Todo elemento HTML en CSS se comporta como una caja rectangular formada de adentro hacia afuera por cuatro capas: contenido (content), relleno interno (padding), borde (border) y margen exterior (margin).",
        "Padding empuja el contenido hacia adentro (se ve el fondo de la caja), mientras que margin separa la caja de sus vecinas por fuera.",
        "Por defecto CSS usa content-box (el padding y border se suman al width). Al cambiar a box-sizing: border-box, el padding y el borde quedan incluidos dentro del ancho total, evitando desbordamientos.",
        "En un flujo profesional trabajamos con dos archivos separados: en la pestaña 'index.html' vive la estructura HTML con el bloque <link rel=\"stylesheet\" href=\"estilos.css\">, y en la pestaña 'estilos.css' construyes tus reglas CSS en una hoja limpia e independiente."
      ],
      tips: [
        "Usa box-sizing: border-box en el selector * como buena práctica en todos tus proyectos.",
        "margin: 1rem auto centra horizontalmente una caja con ancho definido.",
        "Usa el bloque 'modelo caja' para controlar margin, padding y box-sizing juntos."
      ]
    },
    pasos: [
      "Aplica box-sizing: border-box a * o a .card.",
      "Añade margin, padding y border a .card."
    ],
    ejemplo: "<div class=\"card\">\n  <h2>Box Model</h2>\n  <p>Padding interno + borde + margin externo.</p>\n</div>\n<style>\n* { box-sizing: border-box; }\n.card { margin: 1.5rem auto; padding: 1.5rem; border: 3px solid #1a1523; }\n</style>",
    mision: "Configura el modelo de cajas de .card con margin, padding, border y box-sizing: border-box.",
    codigoInicial: "<link rel=\"stylesheet\" href=\"estilos.css\" />\n<div class=\"card\">\n  <h2>Caja 1</h2>\n  <p>Observa el espacio interior (padding) y exterior (margin).</p>\n</div>\n<div class=\"card\">\n  <h2>Caja 2</h2>\n  <p>Ambas cajas mantienen su ancho exacto con border-box.</p>\n</div>",
    bossCodigoRoto: "<div class=\"card\">\n  <h2>Caja 1</h2>\n  <p>Observa el espacio interior (padding) y exterior (margin).</p>\n</div>\n<div class=\"card\">\n  <h2>Caja 2</h2>\n  <p>Ambas cajas mantienen su ancho exacto con border-box.</p>\n</div>",
    solucion: "<div class=\"card\">\n  <h2>Caja 1</h2>\n  <p>Observa el espacio interior (padding) y exterior (margin).</p>\n</div>\n<div class=\"card\">\n  <h2>Caja 2</h2>\n  <p>Ambas cajas mantienen su ancho exacto con border-box.</p>\n</div>\n<style>\n* { box-sizing: border-box; }\n.card { margin: 1rem auto; padding: 1.5rem; box-sizing: border-box; }\n.card { border: 3px solid #1a1523; border-radius: 12px; }\n</style>",
    labLibre: ["bw_css_box_model", "bw_css_border", "bw_css_box", "bw_css_rule"],
    boss: "Reto Boss de Rocket: Resetea box-sizing: border-box en el selector universal *, separa dos tarjetas .card con margin y padding distinto, añade borde a .card y un padding extra al botón interno.",
    bossChecklist: [
      "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)",
      "box-sizing: border-box aplicado en *",
      "margin y padding configurados en .card",
      "Borde definido en .card",
      "Padding propio en button o .btn"
    ],
    pistas: [
      "Usa 'regla selector' con selector: * , propiedad: box-sizing , valor: border-box.",
      "Usa otro bloque 'modelo caja' o 'caja selector' para button."
    ],
    quiz: [
      { q: "¿Cuál es la diferencia entre `padding` y `margin`?", opciones: ["padding es espacio interior (entre contenido y borde); margin es espacio exterior", "margin lleva color de fondo y padding es transparente", "Son exactamente lo mismo"], correcta: 0 },
      { q: "¿Qué ventaja tiene `box-sizing: border-box`?", opciones: ["Incluye padding y border dentro del width/height declarado", "Elimina los márgenes de la página", "Hace que la caja sea invisible"], correcta: 0 },
      { q: "En el Box Model, ¿qué capa rodea directamente al contenido?", opciones: ["padding", "margin", "outline"], correcta: 0 },
      { q: "Si una caja tiene `width: 200px`, `padding: 20px` y `border: 4px solid` con `box-sizing: content-box`, ¿cuál es su ancho total real?", opciones: ["`248px` (200 + 20×2 + 4×2)", "`200px` exactos", "`152px`"], correcta: 0 },
      { q: "Con `box-sizing: border-box`, si declaras `width: 200px` y `padding: 20px`, ¿cuánto mide el ancho total exterior de la caja?", opciones: ["`200px` exactos (el padding se descuenta hacia adentro)", "`240px`", "`220px`"], correcta: 0 }
    ]
  },
  {
    id: "css-12",
    curso: "css",
    orden: 12,
    modulo: 3,
    moduloTitulo: "Módulo 3 · Modelo de Cajas y Distribución",
    titulo: "Dimensiones y tamaños",
    dificultad: "Media",
    xp: 45,
    concepto: "width, height, min-width, max-width, min-height y max-height para controlar contenedores.",
    intro: {
      parrafos: [
        "Además de width y height fijos, CSS ofrece límites inteligentes: max-width y min-width evitan que una caja se estire demasiado en monitores grandes o se aplaste en teléfonos.",
        "De igual modo, min-height garantiza una altura mínima elegante aunque haya poco texto, permitiendo que la caja crezca si llega más contenido sin cortarlo.",
        "Un patrón clásico en diseño web es combinar width: 100% con max-width: 720px y margin: 0 auto para centrar el contenido principal.",
        "En un flujo profesional trabajamos con dos archivos separados: en la pestaña 'index.html' vive la estructura HTML con el bloque <link rel=\"stylesheet\" href=\"estilos.css\">, y en la pestaña 'estilos.css' construyes tus reglas CSS en una hoja limpia e independiente."
      ],
      tips: [
        "Prefiere max-width antes que un width fijo en píxeles para evitar scroll horizontal en móviles.",
        "Usa min-height en lugar de height fijo cuando el texto pueda crecer.",
        "El bloque 'tamaño selector' te deja fijar width, height y max-width al instante."
      ]
    },
    pasos: [
      "Limita el ancho del contenedor .contenedor con width: 100% y max-width.",
      "Fija un alto mínimo (min-height) con 'regla selector' o alto en .caja."
    ],
    ejemplo: "<div class=\"contenedor\">\n  <h2>Ancho Controlado</h2>\n  <p>Nunca supera los 500px ni se sale de pantalla.</p>\n</div>\n<style>\n.contenedor { width: 100%; max-width: 500px; min-height: 180px; margin: 0 auto; border: 3px solid #1a1523; padding: 16px; }\n</style>",
    mision: "Controla las dimensiones de .contenedor usando width, max-width y min-height.",
    codigoInicial: "<link rel=\"stylesheet\" href=\"estilos.css\" />\n<div class=\"contenedor\">\n  <h2>Panel Principal</h2>\n  <p>Este contenedor debe adaptarse sin romper el ancho de la pantalla.</p>\n</div>",
    bossCodigoRoto: "<div class=\"contenedor\">\n  <h2>Panel Principal</h2>\n  <p>Este contenedor debe adaptarse sin romper el ancho de la pantalla.</p>\n</div>",
    solucion: "<div class=\"contenedor\">\n  <h2>Panel Principal</h2>\n  <p>Este contenedor debe adaptarse sin romper el ancho de la pantalla.</p>\n</div>\n<style>\n.contenedor { width: 100%; height: auto; max-width: 600px; }\n.contenedor { min-height: 200px; }\n.contenedor { border: 3px solid #1a1523; border-radius: 12px; }\n</style>",
    labLibre: ["bw_css_size", "bw_css_rule", "bw_css_box_model", "bw_css_border"],
    boss: "Reto Boss de Rocket: Maqueta un panel .contenedor centrado (width: 100%, max-width: 680px, margin: 1rem auto) con dos tarjetas internas que respeten min-height y max-width propios y tengan borde visible.",
    bossChecklist: [
      "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)",
      "width y max-width en .contenedor",
      "Centrado horizontal con margin",
      "min-height aplicado",
      "Borde y relleno en .card o .contenedor"
    ],
    pistas: [
      "Usa 'tamaño selector' para width y max-width, y 'regla selector' para min-height: 180px.",
      "Con 'modelo caja' pon margin: 1rem auto."
    ],
    quiz: [
      { q: "¿Cuál combinación evita que una caja se desborde en móviles pero limite su ancho en escritorio?", opciones: ["width: 100%; max-width: 700px;", "width: 700px; min-width: 700px;", "height: 100%;"], correcta: 0 },
      { q: "¿Para qué sirve `min-height: 200px` frente a `height: 200px`?", opciones: ["Mide al menos 200px pero puede crecer si hay más contenido", "Corta el texto que pase de 200px", "Reduce la altura a la mitad"], correcta: 0 },
      { q: "¿Qué ocurre si un texto largo está dentro de un div con `height: 60px` fijo?", opciones: ["Puede desbordarse por abajo fuera de la caja", "Se vuelve invisible automáticamente", "Se ajusta el tamaño de letra solo"], correcta: 0 },
      { q: "¿Cómo centras horizontalmente un contenedor de bloque que tiene `max-width: 600px`?", opciones: ["Con `margin: 0 auto;` (o `margin: 1rem auto;`)", "Con `text-align: center;` en el `<body>`", "Con `min-height: auto;`"], correcta: 0 },
      { q: "¿Qué hace `min-width: 280px` en una tarjeta?", opciones: ["Impide que la tarjeta se encoja a menos de 280px de ancho", "Obliga a que mida siempre 280px máximo", "Recorta el alto a 280px"], correcta: 0 }
    ]
  },
  {
    id: "css-13",
    curso: "css",
    orden: 13,
    modulo: 3,
    moduloTitulo: "Módulo 3 · Modelo de Cajas y Distribución",
    titulo: "Propiedad Display",
    dificultad: "Media",
    xp: 45,
    concepto: "Comportamiento block, inline, inline-block y none para controlar el flujo de los elementos.",
    intro: {
      parrafos: [
        "Cada etiqueta HTML nace con un display por defecto: los elementos block (<div>, <p>, <h1>) ocupan todo el ancho disponible y saltan de línea; los inline (<span>, <a>) solo miden lo que ocupa su contenido y van uno junto al otro.",
        "Los elementos inline ignoran width, height y márgenes verticales. Si quieres que vayan en la misma línea PERO acepten ancho, alto y padding completo, usa display: inline-block.",
        "Por su parte, display: none oculta completamente el elemento y libera el espacio que ocupaba en la página.",
        "En un flujo profesional trabajamos con dos archivos separados: en la pestaña 'index.html' vive la estructura HTML con el bloque <link rel=\"stylesheet\" href=\"estilos.css\">, y en la pestaña 'estilos.css' construyes tus reglas CSS en una hoja limpia e independiente."
      ],
      tips: [
        "Usa display: inline-block para hacer botones o enlaces de menú uno al lado del otro con padding.",
        "Usa display: inline para poner elementos de una lista <li> en fila horizontal.",
        "Con el bloque 'display selector' puedes cambiar cualquier etiqueta al instante."
      ]
    },
    pasos: [
      "Convierte los enlaces o etiquetas .tag a display: inline-block.",
      "Ajusta su relleno y borde para ver que ya aceptan dimensiones."
    ],
    ejemplo: "<nav>\n  <a class=\"tag\" href=\"#\">Inicio</a>\n  <a class=\"tag\" href=\"#\">Cursos</a>\n</nav>\n<style>\n.tag { display: inline-block; padding: 10px 16px; border: 2px solid #1a1523; }\n</style>",
    mision: "Transforma los enlaces .tag en botones horizontales con display: inline-block y dales padding y borde.",
    codigoInicial: "<link rel=\"stylesheet\" href=\"estilos.css\" />\n<nav>\n  <a class=\"tag\" href=\"#\">HTML</a>\n  <a class=\"tag\" href=\"#\">CSS</a>\n  <a class=\"tag\" href=\"#\">JS</a>\n</nav>\n<p class=\"oculto\">Este aviso debe ocultarse con display: none.</p>",
    bossCodigoRoto: "<nav>\n  <a class=\"tag\" href=\"#\">HTML</a>\n  <a class=\"tag\" href=\"#\">CSS</a>\n  <a class=\"tag\" href=\"#\">JS</a>\n</nav>\n<p class=\"oculto\">Este aviso debe ocultarse con display: none.</p>",
    solucion: "<nav>\n  <a class=\"tag\" href=\"#\">HTML</a>\n  <a class=\"tag\" href=\"#\">CSS</a>\n  <a class=\"tag\" href=\"#\">JS</a>\n</nav>\n<p class=\"oculto\">Este aviso debe ocultarse con display: none.</p>\n<style>\n.tag { display: inline-block; }\n.tag { margin: 4px; padding: 10px 16px; box-sizing: border-box; }\n.tag { border: 2px solid #1a1523; border-radius: 12px; }\n.oculto { display: none; }\n</style>",
    labLibre: ["bw_css_display", "bw_css_box_model", "bw_css_border", "bw_css_size"],
    boss: "Reto Boss de Rocket: Crea una barra de etiquetas donde .tag tenga display: inline-block con ancho/relleno y borde, convierte un <span> en display: block para que ocupe su propia fila, y oculta el elemento .oculto con display: none.",
    bossChecklist: [
      "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)",
      "display: inline-block en .tag",
      "Padding y borde en .tag",
      "display: block en un elemento inline (ej. span)",
      "display: none en .oculto"
    ],
    pistas: [
      "Usa tres bloques 'display selector': uno para .tag (inline-block), uno para span (block) y otro para .oculto (none).",
      "Añade 'borde selector' y 'modelo caja' a .tag."
    ],
    quiz: [
      { q: "¿Cuál valor de `display` permite poner elementos en fila horizontal Y aceptar width, height y padding vertical?", opciones: ["inline-block", "inline", "static"], correcta: 0 },
      { q: "¿Qué sucede cuando aplicas `display: none` a un elemento?", opciones: ["Desaparece visualmente y no ocupa espacio en el diseño", "Se vuelve transparente pero sigue ocupando espacio", "Se mueve al final del <body>"], correcta: 0 },
      { q: "¿Qué comportamiento tiene por defecto una etiqueta `<span>`?", opciones: ["inline", "block", "grid"], correcta: 0 },
      { q: "¿Por qué a un `<span>` con `display: inline` no le hace efecto `width: 200px`?", opciones: ["Porque los elementos `inline` puros ajustan su tamaño únicamente a su texto e ignoran `width` y `height`", "Porque `<span>` no acepta clases CSS", "Porque falta ponerle `!important`"], correcta: 0 },
      { q: "¿Qué elementos HTML tienen `display: block` por naturaleza?", opciones: ["`<div>`, `<p>`, `<h1>`, `<section>`", "`<span>`, `<a>`, `<strong>`, `<em>`", "`<img>`, `<input>`"], correcta: 0 }
    ]
  },
  {
    id: "css-14",
    curso: "css",
    orden: 14,
    modulo: 3,
    moduloTitulo: "Módulo 3 · Modelo de Cajas y Distribución",
    titulo: "Posicionamiento en CSS",
    dificultad: "Media",
    xp: 50,
    concepto: "position: static, relative, absolute, fixed, sticky y coordenadas top, right, bottom, left.",
    intro: {
      parrafos: [
        "La propiedad position decide cómo se ubica un elemento respecto al flujo normal: static (por defecto), relative (se mueve respecto a su lugar original sin soltar su hueco) y absolute (flota libre respecto a su ancestro posicionado más cercano).",
        "Un truco fundamental es poner position: relative al contenedor padre (.card) y position: absolute al hijo (.badge) para anclar una etiqueta en la esquina de la tarjeta.",
        "También existen fixed (fijo respecto a la ventana aunque hagas scroll) y sticky (se comporta normal hasta llegar a top: 0px y se queda pegado al hacer scroll).",
        "En un flujo profesional trabajamos con dos archivos separados: en la pestaña 'index.html' vive la estructura HTML con el bloque <link rel=\"stylesheet\" href=\"estilos.css\">, y en la pestaña 'estilos.css' construyes tus reglas CSS en una hoja limpia e independiente."
      ],
      tips: [
        "Si un elemento absolute no tiene un padre con position: relative, se posicionará respecto a toda la página.",
        "Las coordenadas top, right, bottom y left solo funcionan cuando position NO es static.",
        "Usa 'posición selector' o 'menú fijo' para practicar cada tipo de posicionamiento."
      ]
    },
    pasos: [
      "Da position: relative al padre .card.",
      "Posiciona la etiqueta .badge con position: absolute usando 'posición selector' o 'insignia flotante'."
    ],
    ejemplo: "<div class=\"card\">\n  <span class=\"badge\">NUEVO</span>\n  <h2>Producto</h2>\n</div>\n<style>\n.card { position: relative; padding: 24px; border: 3px solid #1a1523; }\n.badge { position: absolute; top: -10px; right: 12px; background: #FF6B35; color: white; padding: 4px 10px; }\n</style>",
    mision: "Ancla una etiqueta .badge dentro de .card combinando position: relative en el padre y position: absolute en .badge.",
    codigoInicial: "<link rel=\"stylesheet\" href=\"estilos.css\" />\n<nav>Menú pegajoso superior</nav>\n<div class=\"card\">\n  <span class=\"badge\">TOP</span>\n  <h2>Tarjeta Posicionada</h2>\n  <p>El padre usa relative para contener al badge absolute.</p>\n</div>",
    bossCodigoRoto: "<nav>Menú pegajoso superior</nav>\n<div class=\"card\">\n  <span class=\"badge\">TOP</span>\n  <h2>Tarjeta Posicionada</h2>\n  <p>El padre usa relative para contener al badge absolute.</p>\n</div>",
    solucion: "<nav>Menú pegajoso superior</nav>\n<div class=\"card\">\n  <span class=\"badge\">TOP</span>\n  <h2>Tarjeta Posicionada</h2>\n  <p>El padre usa relative para contener al badge absolute.</p>\n</div>\n<style>\nnav { position: sticky; top: 0px; z-index: 10; }\n.card { position: relative; top: 0px; left: 0px; z-index: 1; }\n.badge { position: absolute; top: -10px; left: 12px; z-index: 20; }\n</style>",
    labLibre: ["bw_css_position", "bw_css_sticky", "bw_css_badge", "bw_css_card"],
    boss: "Reto Boss de Rocket: Combina tres modos de posicionamiento en la misma escena: nav con position: sticky en top: 0, .card con position: relative y estilo de tarjeta, y .badge con position: absolute y color llamativo encima de la esquina.",
    bossChecklist: [
      "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)",
      "nav con position: sticky y top",
      ".card con position: relative",
      ".badge con position: absolute y coordenadas",
      "Estilo visual legible en .card y .badge"
    ],
    pistas: [
      "Usa 'menú fijo' para nav, 'posición selector' (relative) para .card y 'posición selector' (absolute) o 'insignia flotante' para .badge.",
      "Añade 'color selector' a .badge para que resalte."
    ],
    quiz: [
      { q: "¿Qué debes poner al contenedor padre para que un hijo `position: absolute` se posicione dentro de él?", opciones: ["position: relative;", "display: inline;", "overflow: visible;"], correcta: 0 },
      { q: "¿Qué hace `position: sticky; top: 0;`?", opciones: ["Se desplaza normal hasta llegar arriba de la ventana y ahí se queda pegado", "Desaparece al hacer scroll", "Flota fijo en el centro aunque no hagas scroll"], correcta: 0 },
      { q: "¿Respecto a qué se fija un elemento con `position: fixed`?", opciones: ["A la ventana del navegador (viewport)", "Al último párrafo", "Al ancho de su borde"], correcta: 0 },
      { q: "¿Qué ocurre con el espacio original de un elemento cuando le aplicas `position: absolute`?", opciones: ["Sale del flujo normal y deja de ocupar espacio para sus hermanos", "Duplica su tamaño original", "Empuja a todos los párrafos hacia abajo"], correcta: 0 },
      { q: "¿Por qué una barra superior con `position: sticky; top: 0;` necesita `z-index` alto?", opciones: ["Para que al hacer scroll el resto de tarjetas pasen por debajo de la barra y no la tapen", "Para cambiar el color del texto automáticamente", "Para activar Flexbox"], correcta: 0 }
    ]
  },
  {
    id: "css-15",
    curso: "css",
    orden: 15,
    modulo: 3,
    moduloTitulo: "Módulo 3 · Modelo de Cajas y Distribución",
    titulo: "Overflow, visibilidad y superposición",
    dificultad: "Media",
    xp: 50,
    concepto: "overflow (visible, hidden, scroll, auto), z-index para apilar capas y visibility vs display.",
    intro: {
      parrafos: [
        "Cuando el contenido supera las dimensiones de una caja, la propiedad overflow decide qué ocurre: visible (se sale), hidden (recorta lo que sobra), scroll (muestra barras siempre) o auto (muestra barras solo si hace falta).",
        "Para controlar qué caja queda arriba cuando dos elementos posicionados se superponen, usamos z-index: un número mayor coloca la capa más al frente.",
        "También existe visibility: hidden, que oculta el elemento PERO conserva su hueco vacío, a diferencia de display: none que elimina el hueco.",
        "En un flujo profesional trabajamos con dos archivos separados: en la pestaña 'index.html' vive la estructura HTML con el bloque <link rel=\"stylesheet\" href=\"estilos.css\">, y en la pestaña 'estilos.css' construyes tus reglas CSS en una hoja limpia e independiente."
      ],
      tips: [
        "z-index solo funciona en elementos con position distinto de static (o hijos flex/grid).",
        "overflow: hidden es muy usado en tarjetas con imágenes redondeadas para que la imagen no se salga de las esquinas.",
        "Usa 'overflow selector' y 'posición selector' para dominar capas y desbordamiento."
      ]
    },
    pasos: [
      "Da un tamaño fijo a .ventana y aplica overflow: auto o hidden.",
      "Usa z-index en 'posición selector' para controlar qué capa queda encima."
    ],
    ejemplo: "<div class=\"ventana\">\n  <p>Contenido largo dentro de una caja con altura limitada para probar el scroll automático.</p>\n</div>\n<style>\n.ventana { width: 260px; height: 90px; overflow: auto; border: 3px solid #1a1523; padding: 10px; }\n</style>",
    mision: "Controla el desbordamiento de .ventana con tamaño limitado y overflow: auto o hidden.",
    codigoInicial: "<link rel=\"stylesheet\" href=\"estilos.css\" />\n<div class=\"ventana\">\n  <p>Texto extenso de prueba para comprobar cómo overflow controla el desbordamiento cuando la caja tiene una altura reducida y no cabe todo el contenido de golpe.</p>\n</div>\n<div class=\"capa1\">Capa 1</div>\n<div class=\"capa2\">Capa 2</div>",
    bossCodigoRoto: "<div class=\"ventana\">\n  <p>Texto extenso de prueba para comprobar cómo overflow controla el desbordamiento cuando la caja tiene una altura reducida y no cabe todo el contenido de golpe.</p>\n</div>\n<div class=\"capa1\">Capa 1</div>\n<div class=\"capa2\">Capa 2</div>",
    solucion: "<div class=\"ventana\">\n  <p>Texto extenso de prueba para comprobar cómo overflow controla el desbordamiento cuando la caja tiene una altura reducida y no cabe todo el contenido de golpe.</p>\n</div>\n<div class=\"capa1\">Capa 1</div>\n<div class=\"capa2\">Capa 2</div>\n<style>\n.ventana { width: 280px; height: 90px; max-width: 100%; }\n.ventana { overflow: auto; visibility: visible; }\n.ventana { border: 3px solid #1a1523; border-radius: 12px; }\n</style>",
    labLibre: ["bw_css_overflow", "bw_css_position", "bw_css_size", "bw_css_border"],
    boss: "Reto Boss de Rocket: Configura una caja .ventana con altura fija (ej. 90px), borde y overflow: auto; además posiciona .capa1 y .capa2 superpuestas con distintos z-index (ej. 10 y 30) y oculta .fantasma con visibility: hidden.",
    bossChecklist: [
      "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)",
      "Dimensiones fijas en .ventana",
      "overflow: auto o hidden aplicado",
      "z-index configurado en al menos dos capas",
      "visibility: hidden aplicado a .fantasma"
    ],
    pistas: [
      "En 'overflow selector' para .fantasma elige visibility: hidden.",
      "En 'posición selector' cambia el campo z-index a 10 en una capa y 30 en la otra."
    ],
    quiz: [
      { q: "¿Qué diferencia hay entre `visibility: hidden` y `display: none`?", opciones: ["visibility: hidden oculta el elemento pero conserva su espacio vacío", "display: none solo funciona en imágenes", "visibility: hidden elimina la etiqueta del HTML"], correcta: 0 },
      { q: "¿Qué valor de `overflow` muestra barra de desplazamiento únicamente cuando el contenido no cabe?", opciones: ["auto", "visible", "hidden"], correcta: 0 },
      { q: "¿Qué requisito necesita `z-index` para funcionar en elementos normales?", opciones: ["Tener position distinto de static (relative, absolute, fixed o sticky)", "Tener border-radius", "Estar dentro de <table>"], correcta: 0 },
      { q: "¿Qué diferencia hay entre `overflow: scroll` y `overflow: auto`?", opciones: ["`scroll` muestra las barras siempre aunque sobre espacio; `auto` solo las muestra cuando el contenido se desborda", "`auto` recorta el texto sin permitir bajar", "`scroll` oculta el contenedor"], correcta: 0 },
      { q: "Si `.capa1` tiene `z-index: 10` y `.capa2` tiene `z-index: 30` (ambas posicionadas), ¿cuál se ve encima?", opciones: ["`.capa2` porque 30 es mayor que 10", "`.capa1` porque 10 va primero", "Ninguna, se borran mutuamente"], correcta: 0 }
    ]
  },

  // ==================== MÓDULO 4. DISEÑO MODERNO Y RESPONSIVE DESIGN ====================
  {
    id: "css-16",
    curso: "css",
    orden: 16,
    modulo: 4,
    moduloTitulo: "Módulo 4 · Diseño Moderno y Responsive Design",
    titulo: "Flexbox",
    dificultad: "Media",
    xp: 50,
    concepto: "display: flex, flex-direction, justify-content, align-items, flex-wrap, gap y orden en 1 dimensión.",
    intro: {
      parrafos: [
        "Flexbox (display: flex) organiza elementos en una sola dirección: fila (row) o columna (column). El padre se convierte en contenedor flexible y sus hijos directos en elementos flexibles.",
        "Con justify-content alineas en el eje principal (inicio, centro, space-between, space-around) y con align-items en el eje cruzado. La propiedad gap separa los hijos limpiamente sin márgenes incómodos.",
        "Si hay muchas tarjetas y no caben en una línea, flex-wrap: wrap permite que bajen automáticamente a la siguiente fila.",
        "En un flujo profesional trabajamos con dos archivos separados: en la pestaña 'index.html' vive la estructura HTML con el bloque <link rel=\"stylesheet\" href=\"estilos.css\">, y en la pestaña 'estilos.css' construyes tus reglas CSS en una hoja limpia e independiente."
      ],
      tips: [
        "justify-content: space-between es perfecto para barras de navegación (logo a la izquierda, links a la derecha).",
        "Usa 'flex selector' para elegir selector, dirección, ejes y gap en un solo bloque.",
        "Añade 'permitir salto de línea' cuando tengas varias tarjetas dentro de un contenedor flex."
      ]
    },
    pasos: [
      "Aplica 'flex selector' sobre .fila o .galeria en fila (row) con gap.",
      "Activa flex-wrap: wrap con el bloque 'permitir salto de línea'."
    ],
    ejemplo: "<div class=\"galeria\">\n  <div class=\"card\">1</div>\n  <div class=\"card\">2</div>\n  <div class=\"card\">3</div>\n</div>\n<style>\n.galeria { display: flex; flex-direction: row; justify-content: center; align-items: center; gap: 16px; flex-wrap: wrap; }\n</style>",
    mision: "Distribuye las tarjetas de .galeria usando 'flex selector' con gap y activa flex-wrap: wrap.",
    codigoInicial: "<link rel=\"stylesheet\" href=\"estilos.css\" />\n<header class=\"barra\">\n  <strong>MI WEB</strong>\n  <nav><a href=\"#\">Inicio</a> <a href=\"#\">Contacto</a></nav>\n</header>\n<div class=\"galeria\">\n  <div class=\"card\">Tarjeta A</div>\n  <div class=\"card\">Tarjeta B</div>\n  <div class=\"card\">Tarjeta C</div>\n</div>",
    bossCodigoRoto: "<header class=\"barra\">\n  <strong>MI WEB</strong>\n  <nav><a href=\"#\">Inicio</a> <a href=\"#\">Contacto</a></nav>\n</header>\n<div class=\"galeria\">\n  <div class=\"card\">Tarjeta A</div>\n  <div class=\"card\">Tarjeta B</div>\n  <div class=\"card\">Tarjeta C</div>\n</div>",
    solucion: "<header class=\"barra\">\n  <strong>MI WEB</strong>\n  <nav><a href=\"#\">Inicio</a> <a href=\"#\">Contacto</a></nav>\n</header>\n<div class=\"galeria\">\n  <div class=\"card\">Tarjeta A</div>\n  <div class=\"card\">Tarjeta B</div>\n  <div class=\"card\">Tarjeta C</div>\n</div>\n<style>\n.galeria { display: flex; flex-direction: row; justify-content: center; align-items: center; gap: 16px; }\n.galeria { display: flex; flex-wrap: wrap; gap: 12px; }\n.card { background: white; border: 4px solid #1a1523; border-radius: 16px; padding: 24px; box-shadow: 6px 6px 0 #1a1523; }\n</style>",
    labLibre: ["bw_css_flex2", "bw_css_wrap", "bw_css_card", "bw_css_flex"],
    boss: "Reto Boss de Rocket: Maqueta una cabecera .barra con flex en fila y justify-content: space-between, una .galeria con flex, gap y flex-wrap: wrap, tarjetas .card estilizadas y una regla flex-grow o align-self para destacar una tarjeta.",
    bossChecklist: [
      "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)",
      ".barra con display: flex y space-between",
      ".galeria con display: flex y gap",
      "flex-wrap: wrap activado en .galeria",
      "Tarjetas .card estilizadas",
      "Propiedad flex-grow o align-self aplicada"
    ],
    pistas: [
      "En 'flex selector' elige eje: extremos (space-between) para .barra.",
      "Usa 'regla selector' con selector: .card:first-child , propiedad: flex-grow , valor: 1."
    ],
    quiz: [
      { q: "¿Qué propiedad de Flexbox separa los hijos sin tener que poner margin a cada uno?", opciones: ["gap", "padding", "flex-flow"], correcta: 0 },
      { q: "¿Para qué sirve `flex-wrap: wrap`?", opciones: ["Permite que los elementos bajen a la siguiente línea si no caben", "Centra los textos verticalmente", "Invierte el orden de las columnas"], correcta: 0 },
      { q: "En `flex-direction: row`, ¿qué eje controla `justify-content`?", opciones: ["El eje horizontal (principal)", "El eje vertical únicamente", "El eje Z"], correcta: 0 },
      { q: "Si cambias `flex-direction: column`, ¿qué dirección pasa a controlar `justify-content`?", opciones: ["La dirección vertical (de arriba hacia abajo)", "Sigue controlando la horizontal", "Desactiva `align-items`"], correcta: 0 },
      { q: "¿Qué hace `flex-grow: 1` en un elemento hijo dentro de un contenedor Flex?", opciones: ["Le permite crecer para aprovechar el espacio libre sobrante de la fila", "Lo hace el doble de alto que la ventana", "Lo saca del contenedor Flex"], correcta: 0 }
    ]
  },
  {
    id: "css-17",
    curso: "css",
    orden: 17,
    modulo: 4,
    moduloTitulo: "Módulo 4 · Diseño Moderno y Responsive Design",
    titulo: "CSS Grid",
    dificultad: "Dificil",
    xp: 55,
    concepto: "display: grid, grid-template-columns, repeat(), minmax(), fr, grid-column y áreas.",
    intro: {
      parrafos: [
        "Mientras Flexbox brilla en 1 dimensión (fila o columna), CSS Grid domina las cuadrículas en 2 dimensiones (filas Y columnas al mismo tiempo).",
        "Con grid-template-columns: repeat(3, 1fr) divides el espacio en 3 fracciones iguales (fr). También puedes usar repeat(auto-fit, minmax(220px, 1fr)) para que las columnas se adapten solas.",
        "Cada hijo puede expandirse varias celdas usando grid-column: span 2 o ubicarse en áreas nombradas con grid-template-areas.",
        "En un flujo profesional trabajamos con dos archivos separados: en la pestaña 'index.html' vive la estructura HTML con el bloque <link rel=\"stylesheet\" href=\"estilos.css\">, y en la pestaña 'estilos.css' construyes tus reglas CSS en una hoja limpia e independiente."
      ],
      tips: [
        "La unidad fr representa una fracción del espacio libre disponible en el Grid.",
        "Usa 'grid selector' para crear rápidamente cuadrículas de 2, 3 o 4 columnas.",
        "Combina 'regla selector' con grid-column: span 2 para destacar una tarjeta grande."
      ]
    },
    pasos: [
      "Aplica 'grid selector' a .grid con 3 columnas y gap.",
      "Estiliza los ítems .card para ver la cuadrícula claramente."
    ],
    ejemplo: "<div class=\"grid\">\n  <div class=\"card\">1</div>\n  <div class=\"card\">2</div>\n  <div class=\"card\">3</div>\n</div>\n<style>\n.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }\n.card { background: white; border: 3px solid #1a1523; padding: 16px; }\n</style>",
    mision: "Organiza las tarjetas de .grid en columnas iguales usando 'grid selector' y estiliza .card.",
    codigoInicial: "<link rel=\"stylesheet\" href=\"estilos.css\" />\n<div class=\"grid\">\n  <div class=\"card destacado\">Panel Principal</div>\n  <div class=\"card\">Métrica A</div>\n  <div class=\"card\">Métrica B</div>\n  <div class=\"card\">Métrica C</div>\n</div>",
    bossCodigoRoto: "<div class=\"grid\">\n  <div class=\"card destacado\">Panel Principal</div>\n  <div class=\"card\">Métrica A</div>\n  <div class=\"card\">Métrica B</div>\n  <div class=\"card\">Métrica C</div>\n</div>",
    solucion: "<div class=\"grid\">\n  <div class=\"card destacado\">Panel Principal</div>\n  <div class=\"card\">Métrica A</div>\n  <div class=\"card\">Métrica B</div>\n  <div class=\"card\">Métrica C</div>\n</div>\n<style>\n.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }\n.card { background: white; border: 4px solid #1a1523; border-radius: 16px; padding: 24px; box-shadow: 6px 6px 0 #1a1523; }\n</style>",
    labLibre: ["bw_css_grid", "bw_css_grid3", "bw_css_rule", "bw_css_card"],
    boss: "Reto Boss de Rocket: Construye un dashboard Grid en .grid con repeat/minmax (o 3 columnas) y gap, haz que .destacado ocupe 2 columnas (grid-column: span 2), define grid-template-rows y estiliza todas las tarjetas .card.",
    bossChecklist: [
      "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)",
      "display: grid y grid-template-columns en .grid",
      "Separación con gap",
      ".destacado con grid-column: span 2",
      "grid-template-rows definido",
      "Tarjetas .card estilizadas"
    ],
    pistas: [
      "En 'regla selector' pon selector: .destacado , propiedad: grid-column , valor: span 2.",
      "Puedes usar grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)) en 'regla selector'."
    ],
    quiz: [
      { q: "¿Qué significa la unidad `1fr` en CSS Grid?", opciones: ["Una fracción del espacio disponible en la cuadrícula", "Un frame de animación", "100 píxeles fijos"], correcta: 0 },
      { q: "¿Cuál es la principal diferencia entre Flexbox y CSS Grid?", opciones: ["Flexbox trabaja en 1 dimensión (fila o columna) y Grid en 2 dimensiones (filas y columnas)", "Grid solo sirve para textos", "Flexbox no soporta la propiedad gap"], correcta: 0 },
      { q: "¿Qué hace `grid-column: span 2` en un elemento hijo?", opciones: ["Hace que el elemento ocupe el ancho de 2 columnas", "Divide la columna en 2 filas", "Oculta la segunda columna"], correcta: 0 },
      { q: "¿Qué logra `grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))`?", opciones: ["Crea tantas columnas de mínimo 200px como quepan y las estira en partes iguales sin usar media queries", "Crea siempre 200 columnas de 1px", "Fija una sola columna estática"], correcta: 0 },
      { q: "Si tienes una cuadrícula de 3 columnas (`repeat(3, 1fr)`), ¿cómo haces que la primera tarjeta ocupe las dos primeras columnas?", opciones: ["Aplicando `grid-column: span 2;` a esa tarjeta", "Aplicando `flex-wrap: wrap;`", "Poniendo `width: 200%;`"], correcta: 0 }
    ]
  },
  {
    id: "css-18",
    curso: "css",
    orden: 18,
    modulo: 4,
    moduloTitulo: "Módulo 4 · Diseño Moderno y Responsive Design",
    titulo: "Responsive Design y Media Queries",
    dificultad: "Dificil",
    xp: 55,
    concepto: "Regla @media, breakpoints para móviles/tablets/escritorio y enfoque Mobile First.",
    intro: {
      parrafos: [
        "El diseño responsive logra que una misma web se vea impecable en un teléfono pequeño, una tablet y un monitor ancho. Para ello combinamos unidades flexibles con Media Queries (@media).",
        "Una media query como @media (max-width: 768px) { ... } aplica reglas especiales únicamente cuando la pantalla mide 768px o menos, por ejemplo pasando una rejilla de 3 columnas a 1 columna.",
        "En Mobile First diseñamos primero para móvil (1 columna) y luego ampliamos con @media (min-width: 768px) conforme crece la pantalla.",
        "En un flujo profesional trabajamos con dos archivos separados: en la pestaña 'index.html' vive la estructura HTML con el bloque <link rel=\"stylesheet\" href=\"estilos.css\">, y en la pestaña 'estilos.css' construyes tus reglas CSS en una hoja limpia e independiente."
      ],
      tips: [
        "Usa el bloque contenedor 'media móvil' y mete dentro las reglas CSS que deben cambiar en pantalla pequeña.",
        "Puntos de quiebre (breakpoints) típicos: 640px (móvil), 768px (tablet) y 1024px (escritorio).",
        "Prueba tu diseño en el modal del ojo cambiando entre Desktop y Móvil."
      ]
    },
    pasos: [
      "Crea una cuadrícula de 3 columnas en .grid.",
      "Usa el bloque 'media móvil' (768px) y mete dentro reglas para cambiar .grid a 1 columna o ajustar h1."
    ],
    ejemplo: "<div class=\"grid\">\n  <div class=\"card\">1</div>\n  <div class=\"card\">2</div>\n  <div class=\"card\">3</div>\n</div>\n<style>\n.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }\n@media (max-width: 768px) {\n  .grid { grid-template-columns: 1fr; }\n}\n</style>",
    mision: "Construye una rejilla .grid que tenga varias columnas en escritorio y cambie dentro de una regla @media móvil.",
    codigoInicial: "<link rel=\"stylesheet\" href=\"estilos.css\" />\n<header><h1>Sitio Adaptable</h1></header>\n<div class=\"grid\">\n  <div class=\"card\">Bloque 1</div>\n  <div class=\"card\">Bloque 2</div>\n  <div class=\"card\">Bloque 3</div>\n</div>",
    bossCodigoRoto: "<header><h1>Sitio Adaptable</h1></header>\n<div class=\"grid\">\n  <div class=\"card\">Bloque 1</div>\n  <div class=\"card\">Bloque 2</div>\n  <div class=\"card\">Bloque 3</div>\n</div>",
    solucion: "<header><h1>Sitio Adaptable</h1></header>\n<div class=\"grid\">\n  <div class=\"card\">Bloque 1</div>\n  <div class=\"card\">Bloque 2</div>\n  <div class=\"card\">Bloque 3</div>\n</div>\n<style>\n.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }\n.card { background: white; border: 4px solid #1a1523; border-radius: 16px; padding: 24px; box-shadow: 6px 6px 0 #1a1523; }\n@media (max-width: 768px) {\n  .grid { grid-template-columns: 1fr; }\n  h1 { font-size: 24px; }\n}\n</style>",
    labLibre: ["bw_css_media", "bw_css_responsive", "bw_css_grid", "bw_css_flex2", "bw_css_card"],
    boss: "Reto Boss de Rocket: Diseña una página multi-dispositivo: .grid de 3 columnas + tarjetas .card en escritorio, un bloque @media (max-width: 768px) que reduzca h1 y pase .grid a 1 columna, y un segundo @media (max-width: 480px) que ajuste el padding de body.",
    bossChecklist: [
      "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)",
      "Diseño base en .grid y .card",
      "Primer @media hasta 768px con reglas dentro",
      "Segundo @media hasta 480px para móviles pequeños",
      "Cambio de tamaño en h1 dentro de @media"
    ],
    pistas: [
      "Arrastra dos bloques 'media móvil': uno con 768 y otro con 480.",
      "Dentro del bloque @media puedes meter 'regla selector', 'fuente selector' o 'tamaño selector'."
    ],
    quiz: [
      { q: "¿Cuándo se aplican las reglas dentro de `@media (max-width: 768px)`?", opciones: ["Cuando el ancho de la pantalla es de 768px o menor", "Solo en monitores mayores a 768px", "Únicamente al imprimir la página"], correcta: 0 },
      { q: "¿En qué consiste el enfoque `Mobile First`?", opciones: ["Diseñar primero la versión móvil y añadir mejoras con min-width para pantallas grandes", "Bloquear el acceso desde computadoras", "Usar solo píxeles fijos"], correcta: 0 },
      { q: "¿Qué es un breakpoint en Responsive Design?", opciones: ["El ancho de pantalla donde cambia el diseño mediante una media query", "Un error de sintaxis CSS", "El borde inferior de una imagen"], correcta: 0 },
      { q: "¿Qué etiqueta en el `<head>` del HTML es indispensable para que las `@media` queries funcionen a escala real en teléfonos?", opciones: ["`<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">`", "`<meta charset=\"UTF-8\">`", "`<title>Responsive</title>`"], correcta: 0 },
      { q: "Si tienes `@media (max-width: 768px)` y `@media (max-width: 480px)`, ¿en qué orden deben ir en `estilos.css`?", opciones: ["Primero `768px` y debajo `480px`, para que en pantallas de 400px gane la regla más específica de `480px`", "Primero `480px` y después `768px`", "El orden en CSS nunca importa"], correcta: 0 }
    ]
  },
  {
    id: "css-19",
    curso: "css",
    orden: 19,
    modulo: 4,
    moduloTitulo: "Módulo 4 · Diseño Moderno y Responsive Design",
    titulo: "Imágenes y elementos adaptables",
    dificultad: "Media",
    xp: 45,
    concepto: "max-width: 100%, height: auto, object-fit (cover/contain) y aspect-ratio para multimedia sin deformaciones.",
    intro: {
      parrafos: [
        "Una imagen gigante con ancho fijo puede romper toda la maquetación en teléfonos. La regla de oro es max-width: 100%; height: auto; para que nunca sobrepase a su contenedor.",
        "Cuando todas las fotos de una galería deben medir exactamente igual sin aplastarse ni estirarse, combinamos aspect-ratio (ej. 16 / 9 o 1 / 1) con object-fit: cover.",
        "object-fit: cover recorta los bordes sobrantes conservando las proporciones, mientras que object-fit: contain muestra toda la imagen completa dentro del marco.",
        "En un flujo profesional trabajamos con dos archivos separados: en la pestaña 'index.html' vive la estructura HTML con el bloque <link rel=\"stylesheet\" href=\"estilos.css\">, y en la pestaña 'estilos.css' construyes tus reglas CSS en una hoja limpia e independiente."
      ],
      tips: [
        "Usa el bloque 'imagen adaptable' para aplicar max-width: 100%, object-fit y aspect-ratio en un clic.",
        "Combina overflow: hidden con border-radius en la tarjeta contenedora para redondear fotos.",
        "Puedes ajustar el encuadre con object-position: center o top."
      ]
    },
    pasos: [
      "Aplica 'imagen adaptable' sobre img eligiendo object-fit: cover y proporción 16/9.",
      "Añade borde o radio a las imágenes."
    ],
    ejemplo: "<img src=\"https://picsum.photos/seed/css19/600/350\" alt=\"Paisaje\" />\n<style>\nimg { max-width: 100%; height: auto; object-fit: cover; aspect-ratio: 16 / 9; border: 3px solid #1a1523; border-radius: 16px; }\n</style>",
    mision: "Haz que todas las imágenes img sean adaptables y mantengan proporción fija usando 'imagen adaptable'.",
    codigoInicial: "<link rel=\"stylesheet\" href=\"estilos.css\" />\n<div class=\"galeria\">\n  <img src=\"https://picsum.photos/seed/a1/600/400\" alt=\"Foto 1\" />\n  <img src=\"https://picsum.photos/seed/a2/400/600\" alt=\"Foto 2\" />\n</div>",
    bossCodigoRoto: "<div class=\"galeria\">\n  <img src=\"https://picsum.photos/seed/a1/600/400\" alt=\"Foto 1\" />\n  <img src=\"https://picsum.photos/seed/a2/400/600\" alt=\"Foto 2\" />\n</div>",
    solucion: "<div class=\"galeria\">\n  <img src=\"https://picsum.photos/seed/a1/600/400\" alt=\"Foto 1\" />\n  <img src=\"https://picsum.photos/seed/a2/400/600\" alt=\"Foto 2\" />\n</div>\n<style>\n.galeria { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }\nimg { max-width: 100%; height: auto; object-fit: cover; aspect-ratio: 16 / 9; }\nimg { border: 3px solid #1a1523; border-radius: 12px; }\n</style>",
    labLibre: ["bw_css_img_fit", "bw_css_grid", "bw_css_border", "bw_css_rule"],
    boss: "Reto Boss de Rocket: Maqueta una galería adaptable en .galeria con Grid (2 o 3 columnas), aplica 'imagen adaptable' con object-fit: cover y aspect-ratio a img, añade borde redondeado a las fotos y añade object-position: center (o @media a 1 columna en móvil).",
    bossChecklist: [
      "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)",
      ".galeria organizada con Grid",
      "object-fit y aspect-ratio en img",
      "max-width: 100% para evitar desbordamiento",
      "Borde y esquinas redondeadas en img",
      "Regla responsive @media o object-position"
    ],
    pistas: [
      "Usa 'imagen adaptable' + 'borde selector' sobre img.",
      "Añade 'media móvil' para que .galeria pase a 1 columna en teléfono."
    ],
    quiz: [
      { q: "¿Qué evita que una imagen se deforme cuando le impones un `aspect-ratio` distinto al original?", opciones: ["object-fit: cover;", "display: block;", "margin: auto;"], correcta: 0 },
      { q: "¿Para qué sirve `max-width: 100%; height: auto;` en las imágenes?", opciones: ["Evita que superen el ancho de su contenedor manteniendo su proporción", "Las duplica en alta definición", "Convierte el PNG en SVG"], correcta: 0 },
      { q: "¿Qué hace `aspect-ratio: 1 / 1`?", opciones: ["Mantiene una proporción cuadrada perfecta (mismo ancho que alto)", "Oculta la mitad de la foto", "Fija el ancho en 1px"], correcta: 0 },
      { q: "¿Qué diferencia visual hay entre `object-fit: cover` y `object-fit: fill` en una foto con `aspect-ratio: 1 / 1`?", opciones: ["`cover` mantiene la proporción recortando los lados; `fill` aplasta o estira la foto deformándola", "`fill` pone la foto en blanco y negro", "Son exactamente iguales"], correcta: 0 },
      { q: "¿Para qué sirve `object-position: top center` junto con `object-fit: cover`?", opciones: ["Para priorizar la parte superior de la foto (ej. evitar cortar cabezas en retratos) al recortar", "Para mover la etiqueta `<img>` arriba del `<h1>`", "Para girar la imagen 90 grados"], correcta: 0 }
    ]
  },
  {
    id: "css-20",
    curso: "css",
    orden: 20,
    modulo: 4,
    moduloTitulo: "Módulo 4 · Diseño Moderno y Responsive Design",
    titulo: "Pseudoclases y pseudoelementos",
    dificultad: "Dificil",
    xp: 55,
    concepto: "Pseudoclases de estado y posición (:hover, :focus, :active, :nth-child) y pseudoelementos (::before, ::after, ::placeholder).",
    intro: {
      parrafos: [
        "Las pseudoclases (con un solo :) seleccionan un estado especial o posición de un elemento real: :hover al pasar el ratón, :focus al escribir en un input, :active al presionar o :nth-child(even) para filas alternas.",
        "Los pseudoelementos (con doble ::) crean o estilizan partes virtuales que no existen como etiquetas en el HTML: ::before y ::after insertan contenido decorativo con content: '', y ::first-letter estiliza la letra capital.",
        "Combinarlos hace que botones, listas y formularios respondan visualmente al usuario sin escribir una sola línea de JavaScript.",
        "En un flujo profesional trabajamos con dos archivos separados: en la pestaña 'index.html' vive la estructura HTML con el bloque <link rel=\"stylesheet\" href=\"estilos.css\">, y en la pestaña 'estilos.css' construyes tus reglas CSS en una hoja limpia e independiente."
      ],
      tips: [
        "Una pseudoclase usa un dos puntos (:hover); un pseudoelemento usa dos (::before).",
        "::before y ::after necesitan la propiedad content para mostrarse en pantalla.",
        "Usa 'pseudo selector' y 'resaltar cada N' para crear interacciones en segundos."
      ]
    },
    pasos: [
      "Usa 'pseudo selector' en button con :hover para cambiar su color de fondo.",
      "Usa 'resaltar cada N' en li para colorear filas pares o impares."
    ],
    ejemplo: "<ul>\n  <li>Elemento 1</li>\n  <li>Elemento 2</li>\n  <li>Elemento 3</li>\n</ul>\n<button>Pasa el cursor</button>\n<style>\nli:nth-child(odd) { background: #FFC700; }\nbutton:hover { background: #FF6B35; }\n</style>",
    mision: "Estiliza una lista con :nth-child y un botón interactivo con :hover usando los bloques de pseudoclases.",
    codigoInicial: "<link rel=\"stylesheet\" href=\"estilos.css\" />\n<ul>\n  <li>Paso 1: Selectores</li>\n  <li>Paso 2: Estados</li>\n  <li>Paso 3: Pseudoelementos</li>\n</ul>\n<input placeholder=\"Escribe tu nombre\" />\n<button>Enviar</button>",
    bossCodigoRoto: "<ul>\n  <li>Paso 1: Selectores</li>\n  <li>Paso 2: Estados</li>\n  <li>Paso 3: Pseudoelementos</li>\n</ul>\n<input placeholder=\"Escribe tu nombre\" />\n<button>Enviar</button>",
    solucion: "<ul>\n  <li>Paso 1: Selectores</li>\n  <li>Paso 2: Estados</li>\n  <li>Paso 3: Pseudoelementos</li>\n</ul>\n<input placeholder=\"Escribe tu nombre\" />\n<button>Enviar</button>\n<style>\nli:nth-child(odd) { background: #ffc700; }\nbutton:hover { background: #ff6b35; }\ninput:focus { background: #dbeafe; }\n</style>",
    labLibre: ["bw_css_pseudo", "bw_css_nth", "bw_css_hover", "bw_css_border"],
    boss: "Reto Boss de Rocket: Crea una interfaz interactiva completa con pseudoclases y pseudoelementos: :nth-child en li, :hover y :active en button, :focus en input, y un pseudoelemento ::before o ::after en h1 o li.",
    bossChecklist: [
      "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)",
      ":nth-child aplicado en li",
      ":hover en button",
      ":focus en input",
      ":active en button",
      "Pseudoelemento ::before o ::after"
    ],
    pistas: [
      "En 'pseudo selector' elige ::before en el desplegable para insertar una estrella decorativa automática.",
      "Añade otro 'pseudo selector' para input con estado :focus."
    ],
    quiz: [
      { q: "¿Cuál es la sintaxis correcta para un pseudoelemento frente a una pseudoclase?", opciones: ["Pseudoelemento lleva :: (::before) y pseudoclase lleva : (:hover)", "Ambos llevan siempre ###", "Pseudoclase lleva :: y pseudoelemento lleva ."], correcta: 0 },
      { q: "¿Qué propiedad es obligatoria para que `::before` o `::after` aparezcan?", opciones: ["content", "display", "z-index"], correcta: 0 },
      { q: "¿Cuándo se activa la pseudoclase `:focus` en un `<input>`?", opciones: ["Cuando el usuario hace clic o navega con Tab dentro del campo para escribir", "Cuando el ratón sale de la pantalla", "Solo cuando el campo está deshabilitado"], correcta: 0 },
      { q: "¿Qué selecciona `:nth-child(even)` frente a `:nth-child(odd)`?", opciones: ["`even` selecciona los hijos en posición par (2, 4, 6...) y `odd` los impares (1, 3, 5...)", "`even` selecciona el primero y `odd` el último", "`even` solo aplica a enlaces"], correcta: 0 },
      { q: "¿Cuál pseudoclase se activa en el instante exacto en que el usuario mantiene presionado el clic sobre un botón?", opciones: ["`:active`", "`:visited`", "`:checked`"], correcta: 0 }
    ]
  },

  // ==================== MÓDULO 5. CSS AVANZADO Y PROFESIONAL ====================
  {
    id: "css-21",
    curso: "css",
    orden: 21,
    modulo: 5,
    moduloTitulo: "Módulo 5 · CSS Avanzado y Profesional",
    titulo: "Transiciones CSS",
    dificultad: "Media",
    xp: 50,
    concepto: "transition, transition-property, duration, timing-function y delay para suavizar cambios de estado.",
    intro: {
      parrafos: [
        "Sin transiciones, cuando un botón cambia de color o tamaño en :hover el cambio ocurre de golpe en un instante. La propiedad transition interpola suavemente entre el estado inicial y el nuevo.",
        "Puedes controlar qué propiedad animar (transition-property: all, transform, background), cuánto dura (transition-duration: 0.3s), la curva de aceleración (ease, ease-in-out) y un retardo (transition-delay).",
        "Regla clave: la propiedad transition se coloca siempre en el estado base (.card o button), no dentro de :hover, para que también sea suave al salir el cursor.",
        "En un flujo profesional trabajamos con dos archivos separados: en la pestaña 'index.html' vive la estructura HTML con el bloque <link rel=\"stylesheet\" href=\"estilos.css\">, y en la pestaña 'estilos.css' construyes tus reglas CSS en una hoja limpia e independiente."
      ],
      tips: [
        "Duraciones entre 0.15s y 0.35s se sienten rápidas y profesionales en botones y tarjetas.",
        "Evita animar propiedades pesadas como width/height; prefiere transform y opacity.",
        "Combina 'transición selector' con 'pseudo selector' (:hover) o 'hover agranda'."
      ]
    },
    pasos: [
      "Aplica 'transición selector' sobre .card o button.",
      "Agrega un cambio de estado en :hover para probar la suavidad."
    ],
    ejemplo: "<button class=\"btn\">Pasa por encima</button>\n<style>\n.btn { background: #FFC700; padding: 14px 24px; border: 3px solid #1a1523; transition: all .3s ease; }\n.btn:hover { background: #FF6B35; }\n</style>",
    mision: "Suaviza los cambios de estado de .card o button agregando transition y un estado :hover.",
    codigoInicial: "<link rel=\"stylesheet\" href=\"estilos.css\" />\n<div class=\"card\">\n  <h2>Tarjeta Interactiva</h2>\n  <p>Pasa el cursor encima para ver la transición suave.</p>\n  <button class=\"btn\">Acción</button>\n</div>",
    bossCodigoRoto: "<div class=\"card\">\n  <h2>Tarjeta Interactiva</h2>\n  <p>Pasa el cursor encima para ver la transición suave.</p>\n  <button class=\"btn\">Acción</button>\n</div>",
    solucion: "<div class=\"card\">\n  <h2>Tarjeta Interactiva</h2>\n  <p>Pasa el cursor encima para ver la transición suave.</p>\n  <button class=\"btn\">Acción</button>\n</div>\n<style>\n.card { background: white; border: 4px solid #1a1523; border-radius: 16px; padding: 24px; box-shadow: 6px 6px 0 #1a1523; }\n.card { transition: all .3s ease; }\n.card:hover { transform: scale(1.05); }\n.btn { transition: background .2s ease; }\n.btn:hover { background: #ffc700; }\n</style>",
    labLibre: ["bw_css_transition", "bw_css_pseudo", "bw_css_hover", "bw_css_card"],
    boss: "Reto Boss de Rocket: Crea micro-interacciones suaves: pon transition en .card y en .btn, haz que .card crezca suavemente en :hover, cambia el color de .btn en :hover y añade transition-delay en una regla extra.",
    bossChecklist: [
      "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)",
      "transition configurado en .card",
      "Efecto :hover en .card",
      "transition configurado en .btn",
      "Efecto :hover en .btn",
      "transition-delay o timing-function personalizado"
    ],
    pistas: [
      "Usa 'regla selector' con selector: .btn , propiedad: transition-delay , valor: 0.05s.",
      "Recuerda poner la transición en el estado normal (.btn), no solo en .btn:hover."
    ],
    quiz: [
      { q: "¿Dónde se debe declarar la propiedad `transition` para que funcione suave al entrar y al salir?", opciones: ["En el selector base (ej. `.btn`), no dentro de `:hover`", "Únicamente dentro de `:hover`", "Dentro de `@keyframes`"], correcta: 0 },
      { q: "¿Qué define `transition-timing-function`?", opciones: ["La curva de aceleración/velocidad de la transición (ej. ease, linear)", "El color final del botón", "Cuántas veces se repite en bucle"], correcta: 0 },
      { q: "¿Qué rango de duración se recomienda para botones interactivos?", opciones: ["Entre 0.15s y 0.35s", "Entre 5s y 10s", "0ms siempre"], correcta: 0 },
      { q: "¿Por qué es mejor animar `transform` y `opacity` en una `transition` en lugar de `width`, `height` o `top`?", opciones: ["Porque `transform` y `opacity` no obligan al navegador a recalcular el layout de toda la página (reflow)", "Porque `width` no es una propiedad CSS válida", "Porque `opacity` cambia la fuente del texto"], correcta: 0 },
      { q: "¿Qué hace `transition-delay: 0.1s`?", opciones: ["Espera 0.1 segundos antes de iniciar la transición", "Hace que la transición dure 0.1 segundos en total", "Repite la transición 10 veces"], correcta: 0 }
    ]
  },
  {
    id: "css-22",
    curso: "css",
    orden: 22,
    modulo: 5,
    moduloTitulo: "Módulo 5 · CSS Avanzado y Profesional",
    titulo: "Transformaciones CSS",
    dificultad: "Media",
    xp: 50,
    concepto: "transform: translate(), rotate(), scale(), skew(), transform-origin y combinación 2D/3D.",
    intro: {
      parrafos: [
        "La propiedad transform mueve, rota, escala o inclina un elemento sin empujar ni desacomodar a los elementos vecinos en el flujo de la página.",
        "Las funciones 2D principales son translate(x, y) para desplazar, rotate(deg) para girar, scale(n) para agrandar/encoger y skew(deg) para inclinar.",
        "También puedes cambiar el punto de giro con transform-origin (por ejemplo top left) o combinar varias transformaciones en una sola línea: transform: translateY(-6px) rotate(-2deg) scale(1.04).",
        "En un flujo profesional trabajamos con dos archivos separados: en la pestaña 'index.html' vive la estructura HTML con el bloque <link rel=\"stylesheet\" href=\"estilos.css\">, y en la pestaña 'estilos.css' construyes tus reglas CSS en una hoja limpia e independiente."
      ],
      tips: [
        "transform es acelerado por GPU, por lo que anima súper fluido a 60 FPS.",
        "Usa 'transformar selector' para probar scale, rotate y translate.",
        "Combina transform dentro de :hover con transition para tarjetas que flotan al pasar el cursor."
      ]
    },
    pasos: [
      "Aplica 'transformar selector' a .card o .sello.",
      "Suaviza el efecto con 'transición selector'."
    ],
    ejemplo: "<div class=\"card\">\n  <span class=\"sello\">PRO</span>\n  <h2>Transformaciones 2D</h2>\n</div>\n<style>\n.card { transition: transform .3s ease; border: 3px solid #1a1523; padding: 20px; }\n.sello { display: inline-block; transform: rotate(-6deg); background: #FFC700; padding: 4px 10px; }\n</style>",
    mision: "Transforma .sello o .card con rotate/scale usando 'transformar selector' y añade una transición.",
    codigoInicial: "<link rel=\"stylesheet\" href=\"estilos.css\" />\n<div class=\"card\">\n  <span class=\"sello\">OFERTA</span>\n  <h2>Tarjeta Dinámica</h2>\n  <p>Rota, escala y traslada elementos sin romper el layout.</p>\n</div>",
    bossCodigoRoto: "<div class=\"card\">\n  <span class=\"sello\">OFERTA</span>\n  <h2>Tarjeta Dinámica</h2>\n  <p>Rota, escala y traslada elementos sin romper el layout.</p>\n</div>",
    solucion: "<div class=\"card\">\n  <span class=\"sello\">OFERTA</span>\n  <h2>Tarjeta Dinámica</h2>\n  <p>Rota, escala y traslada elementos sin romper el layout.</p>\n</div>\n<style>\n.sello { display: inline-block; }\n.sello { transform: rotate(-3deg); }\n.card { background: white; border: 4px solid #1a1523; border-radius: 16px; padding: 24px; box-shadow: 6px 6px 0 #1a1523; }\n.card { transition: transform .2s ease; }\n.card:hover { transform: translateY(-6px); }\n</style>",
    labLibre: ["bw_css_transform", "bw_css_transition", "bw_css_pseudo", "bw_css_rule", "bw_css_card"],
    boss: "Reto Boss de Rocket: Estiliza una tarjeta .card con transición suave y efecto combinado en :hover (ej. translateY(-6px) scale(1.04)), rota el .sello con rotate y fija su transform-origin.",
    bossChecklist: [
      "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)",
      "Transformación rotate en .sello",
      "transform-origin definido",
      "Efecto transform en .card:hover",
      "Transición suave en .card"
    ],
    pistas: [
      "Usa 'pseudo selector' con selector: .card , estado: :hover , propiedad: transform , valor: translateY(-6px) scale(1.04).",
      "En 'regla selector' pon selector: .sello , propiedad: transform-origin , valor: top left."
    ],
    quiz: [
      { q: "¿Cuál ventaja tiene mover un elemento con `transform: translateX(20px)` en vez de `margin-left`?", opciones: ["No empuja ni recalcula la posición de los elementos vecinos", "Cambia el color del borde", "Solo funciona en imágenes"], correcta: 0 },
      { q: "¿Qué propiedad cambia el punto desde el cual gira o escala un elemento?", opciones: ["transform-origin", "transform-center", "rotate-point"], correcta: 0 },
      { q: "¿Qué hace `transform: scale(1.2)`?", opciones: ["Aumenta visualmente el tamaño del elemento en un 20%", "Rota el elemento 12 grados", "Lo mueve 1.2 píxeles arriba"], correcta: 0 },
      { q: "Si escribes dos bloques separados `.card { transform: rotate(5deg); }` y abajo `.card { transform: scale(1.1); }`, ¿qué pasa?", opciones: ["La segunda regla sobrescribe a la primera; para combinarlas deben ir juntas: `transform: rotate(5deg) scale(1.1);`", "Se suman automáticamente sin sobrescribirse", "Da error y no aplica ninguna"], correcta: 0 },
      { q: "¿Hacia dónde mueve un elemento `transform: translateY(-8px)`?", opciones: ["8 píxeles hacia arriba", "8 píxeles hacia abajo", "8 píxeles a la izquierda"], correcta: 0 }
    ]
  },
  {
    id: "css-23",
    curso: "css",
    orden: 23,
    modulo: 5,
    moduloTitulo: "Módulo 5 · CSS Avanzado y Profesional",
    titulo: "Animaciones CSS (@keyframes)",
    dificultad: "Dificil",
    xp: 55,
    concepto: "Regla @keyframes, animation-name, duration, iteration-count, direction, fill-mode y accesibilidad.",
    intro: {
      parrafos: [
        "A diferencia de las transiciones (que requieren un cambio de estado como :hover), las animaciones CSS se ejecutan por sí solas en varios pasos definidos dentro de @keyframes.",
        "Cada @keyframes define fotogramas (0%, 50%, 100% o from / to) y se conecta a un selector con animation-name, animation-duration, animation-iteration-count (infinite o un número) y animation-fill-mode (forwards para quedarse en el estado final).",
        "Por rendimiento y accesibilidad, anima principalmente transform y opacity, y respeta prefers-reduced-motion cuando el usuario prefiere menos movimiento.",
        "En un flujo profesional trabajamos con dos archivos separados: en la pestaña 'index.html' vive la estructura HTML con el bloque <link rel=\"stylesheet\" href=\"estilos.css\">, y en la pestaña 'estilos.css' construyes tus reglas CSS en una hoja limpia e independiente."
      ],
      tips: [
        "Usa el bloque 'animación @keyframes' para crear el @keyframes y conectarlo en un paso.",
        "animation-fill-mode: forwards mantiene el estado final de una animación de entrada.",
        "Prueba crear una entrada suave (slide) para el título y un flotado continuo (float) para una insignia."
      ]
    },
    pasos: [
      "Añade el bloque 'animación @keyframes' sobre .card o h1.",
      "Elige duración, repeticiones y efecto."
    ],
    ejemplo: "<div class=\"card\">\n  <h1>¡Animado!</h1>\n</div>\n<style>\n@keyframes flotar { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }\n.card { animation: flotar 1.5s ease infinite; border: 3px solid #1a1523; padding: 20px; }\n</style>",
    mision: "Crea una animación con @keyframes y aplícala a .card o h1 usando 'animación @keyframes'.",
    codigoInicial: "<link rel=\"stylesheet\" href=\"estilos.css\" />\n<div class=\"card\">\n  <span class=\"estrella\">★</span>\n  <h1>Entrada Animada</h1>\n  <p>Los @keyframes dan vida propia a la interfaz.</p>\n</div>",
    bossCodigoRoto: "<div class=\"card\">\n  <span class=\"estrella\">★</span>\n  <h1>Entrada Animada</h1>\n  <p>Los @keyframes dan vida propia a la interfaz.</p>\n</div>",
    solucion: "<div class=\"card\">\n  <span class=\"estrella\">★</span>\n  <h1>Entrada Animada</h1>\n  <p>Los @keyframes dan vida propia a la interfaz.</p>\n</div>\n<style>\n@keyframes entrada { 0% { opacity: 0; transform: translateY(20px); } 100% { opacity: 1; transform: translateY(0); } }\n.card { animation: entrada 0.8s ease 1; background: white; border: 4px solid #1a1523; border-radius: 16px; padding: 24px; }\n</style>",
    labLibre: ["bw_css_keyframes", "bw_css_animate", "bw_css_rule", "bw_css_card"],
    boss: "Reto Boss de Rocket: Crea dos animaciones distintas con @keyframes: una animación de entrada única (1 repetición) en .card con animation-fill-mode: forwards, y una animación continua (infinite) de flotar o girar en .estrella.",
    bossChecklist: [
      "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)",
      "Al menos 2 bloques/reglas @keyframes",
      "Animación de entrada en .card",
      "Animación continua (infinite) en .estrella",
      "animation-fill-mode o animation-delay configurado"
    ],
    pistas: [
      "Usa dos bloques 'animación @keyframes': uno con nombre 'entrada' en .card (repetición 1) y otro 'brillo' en .estrella (infinite).",
      "En 'regla selector' añade animation-fill-mode: forwards a .card."
    ],
    quiz: [
      { q: "¿Qué regla CSS define los pasos intermedios (0%, 50%, 100%) de una animación?", opciones: ["@keyframes", "@media", "@import"], correcta: 0 },
      { q: "¿Para qué sirve `animation-fill-mode: forwards`?", opciones: ["Mantiene los estilos del último fotograma cuando termina la animación", "Hace la animación más rápida", "Repite la animación al revés"], correcta: 0 },
      { q: "¿Qué media query detecta si el usuario prefiere reducir animaciones en su sistema?", opciones: ["@media (prefers-reduced-motion: reduce)", "@media (no-animation)", "@media (max-motion: 0)"], correcta: 0 },
      { q: "¿Qué diferencia clave tiene `@keyframes` + `animation` frente a `transition`?", opciones: ["`animation` puede ejecutarse sola al cargar, tener múltiples etapas (0%, 50%, 100%) y repetirse `infinite`", "`transition` no necesita cambio de estado", "`@keyframes` solo funciona en textos"], correcta: 0 },
      { q: "¿Qué valor de `animation-iteration-count` hace que la animación se repita sin parar?", opciones: ["`infinite`", "`forever`", "`loop`"], correcta: 0 }
    ]
  },
  {
    id: "css-24",
    curso: "css",
    orden: 24,
    modulo: 5,
    moduloTitulo: "Módulo 5 · CSS Avanzado y Profesional",
    titulo: "Variables, funciones y buenas prácticas",
    dificultad: "Dificil",
    xp: 55,
    concepto: "Variables CSS (--nombre) en :root, var(), funciones calc(), min(), max(), clamp() y código mantenible.",
    intro: {
      parrafos: [
        "Las variables CSS (propiedades personalizadas) se declaran con doble guion dentro de :root { --primario: #FF6B35; } y se reutilizan en cualquier parte con var(--primario).",
        "Las funciones matemáticas modernas elevan tu CSS: calc(100% - 2rem) mezcla unidades distintas, mientras que clamp(1.2rem, 3vw, 2.5rem) crea tamaños fluidos con mínimo, ideal y máximo en una sola línea.",
        "Organizar las variables arriba en :root, usar nombres semánticos de clase y evitar !important innecesarios hace que tu hoja de estilos sea profesional y fácil de mantener.",
        "En un flujo profesional trabajamos con dos archivos separados: en la pestaña 'index.html' vive la estructura HTML con el bloque <link rel=\"stylesheet\" href=\"estilos.css\">, y en la pestaña 'estilos.css' construyes tus reglas CSS en una hoja limpia e independiente."
      ],
      tips: [
        "Declarar colores en :root permite cambiar todo el tema del sitio modificando una sola línea.",
        "clamp(min, preferido, max) sustituye muchas media queries de tipografía.",
        "Usa 'variable CSS' para declarar tus tokens en :root y 'regla selector' para aplicarlos con var(--...)."
      ]
    },
    pasos: [
      "Declara al menos dos variables CSS en :root usando 'variable CSS'.",
      "Úsalas en .card o h1 mediante var(--nombre)."
    ],
    ejemplo: "<div class=\"card\">\n  <h1>Tokens CSS</h1>\n  <p>Tipografía fluida con clamp().</p>\n</div>\n<style>\n:root { --primario: #FF6B35; --fondo: #FFF8EC; }\nh1 { color: var(--primario); font-size: clamp(1.4rem, 4vw, 2.5rem); }\n</style>",
    mision: "Declara variables CSS personalizadas en :root y aplícalas con var() en tus selectores.",
    codigoInicial: "<link rel=\"stylesheet\" href=\"estilos.css\" />\n<div class=\"card\">\n  <h1>Sistema de Diseño</h1>\n  <p>Centraliza colores y tamaños con variables CSS.</p>\n  <button class=\"btn\">Continuar</button>\n</div>",
    bossCodigoRoto: "<div class=\"card\">\n  <h1>Sistema de Diseño</h1>\n  <p>Centraliza colores y tamaños con variables CSS.</p>\n  <button class=\"btn\">Continuar</button>\n</div>",
    solucion: "<div class=\"card\">\n  <h1>Sistema de Diseño</h1>\n  <p>Centraliza colores y tamaños con variables CSS.</p>\n  <button class=\"btn\">Continuar</button>\n</div>\n<style>\n:root { --primario: #ff6b35; --tinta: #1a1523; }\n.btn { background: var(--primario); color: white; }\nh1 { font-size: clamp(1.4rem, 3vw, 2.4rem); }\n</style>",
    labLibre: ["bw_css_var", "bw_css_dark", "bw_css_rule", "bw_css_card"],
    boss: "Reto Boss de Rocket: Construye un mini sistema de diseño con al menos 2 variables en :root (--primario y --fondo o --tinta), aplícalas usando var() en dos selectores distintos y usa la función clamp() o calc() en el tamaño de h1 o .card.",
    bossChecklist: [
      "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)",
      "Mínimo 2 variables CSS declaradas en :root",
      "Uso de var(--...) en al menos 2 reglas",
      "Función fluida clamp() o calc() aplicada",
      "Comentarios o estructura organizada"
    ],
    pistas: [
      "Usa 'variable CSS' dos veces (ej. --primario y --superficie).",
      "En 'regla selector' escribe selector: h1 , propiedad: font-size , valor: clamp(1.5rem, 3.5vw, 2.6rem)."
    ],
    quiz: [
      { q: "¿Cómo se declara y se lee una variable CSS personalizada?", opciones: ["Se declara `--color: red;` (en `:root`) y se lee con `var(--color)`", "Se declara `$color: red;` y se lee con `$color`", "Se declara `var color = red;`"], correcta: 0 },
      { q: "¿Qué hace `font-size: clamp(1rem, 3vw, 2rem)`?", opciones: ["Escala la fuente de forma fluida sin bajar de 1rem ni pasar de 2rem", "Fija la fuente siempre en 3px", "Aplica negrita automática"], correcta: 0 },
      { q: "¿Qué permite la función `calc(100% - 32px)`?", opciones: ["Realizar operaciones matemáticas combinando unidades distintas", "Calcular cuántas etiquetas hay en el HTML", "Centrar textos verticalmente"], correcta: 0 },
      { q: "¿Por qué se suelen declarar las variables CSS dentro del selector `:root`?", opciones: ["Porque `:root` representa la raíz del documento (`<html>`) y hace que las variables estén disponibles globalmente", "Porque las variables no funcionan en ningún otro selector", "Porque `:root` oculta el código CSS"], correcta: 0 },
      { q: "En `clamp(1.2rem, 3vw, 2.5rem)`, ¿qué representa cada uno de los 3 valores?", opciones: ["Tamaño mínimo (`1.2rem`), valor fluido ideal (`3vw`) y tamaño máximo (`2.5rem`)", "Margen izquierdo, central y derecho", "Móvil, tablet y reloj inteligente"], correcta: 0 }
    ]
  },
  {
    id: "css-25",
    curso: "css",
    orden: 25,
    modulo: 5,
    moduloTitulo: "Módulo 5 · CSS Avanzado y Profesional",
    titulo: "Proyecto Final: Interfaz Web Completa",
    dificultad: "Boss",
    xp: 120,
    concepto: "Integración total: variables CSS, Flexbox, CSS Grid, Responsive @media, pseudoclases, transiciones y animaciones.",
    intro: {
      parrafos: [
        "¡Llegaste al proyecto final del Mundo CSS! Aquí unirás todo lo aprendido en los 5 módulos para diseñar una interfaz web completa, moderna y responsive usando únicamente HTML y CSS.",
        "Combinarás una barra de navegación sticky con Flexbox, una galería o catálogo de tarjetas con CSS Grid, imágenes adaptables con object-fit, variables CSS en :root, interacciones con :hover + transition y una animación @keyframes.",
        "Recuerda que puedes editar o enriquecer el HTML en la pestaña 'index' y organizar toda la hoja de estilos en 'estilos' antes de guardar tu proyecto final en Tu biblioteca.",
        "En un flujo profesional trabajamos con dos archivos separados: en la pestaña 'index.html' vive la estructura HTML con el bloque <link rel=\"stylesheet\" href=\"estilos.css\">, y en la pestaña 'estilos.css' construyes tus reglas CSS en una hoja limpia e independiente."
      ],
      tips: [
        "Empieza definiendo tus variables en :root y el box-sizing: border-box.",
        "Usa Flexbox para la barra superior (nav) y Grid para las tarjetas (.grid).",
        "No olvides agregar @media (max-width: 768px) para que en móvil pase a 1 columna."
      ]
    },
    pasos: [
      "Define variables en :root y estiliza nav con Flexbox y sticky.",
      "Organiza las tarjetas de .grid en columnas y estiliza .card + img.",
      "Añade :hover + transition, una animación @keyframes y @media móvil."
    ],
    ejemplo: "<nav class=\"top\"><strong>Mi Tienda</strong><a href=\"#\">Catálogo</a></nav>\n<section class=\"grid\">\n  <article class=\"card\"><h2>Producto</h2><p>Diseño Pro</p></article>\n</section>\n<style>\n:root { --accent: #FF6B35; }\n.top { display: flex; justify-content: space-between; align-items: center; padding: 12px; }\n.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }\n.card { background: white; border: 3px solid #1a1523; border-radius: 16px; padding: 16px; transition: transform .2s; }\n.card:hover { transform: scale(1.04); }\n</style>",
    mision: "Construye la base de tu interfaz final con variables CSS, navegación Flexbox, cuadrícula Grid y tarjetas estilizadas.",
    codigoInicial: "<link rel=\"stylesheet\" href=\"estilos.css\" />\n<header>\n  <nav class=\"topbar\">\n    <strong>BLOCKSTUDIO</strong>\n    <div class=\"links\">\n      <a href=\"#inicio\">Inicio</a>\n      <a href=\"#proyectos\">Proyectos</a>\n    </div>\n  </nav>\n</header>\n<main>\n  <section class=\"hero\">\n    <h1>Diseño Web Profesional con CSS</h1>\n    <p>Interfaz moderna con Flexbox, Grid, variables y animaciones.</p>\n    <button class=\"cta\">Explorar</button>\n  </section>\n  <section class=\"grid\">\n    <article class=\"card\">\n      <img src=\"https://picsum.photos/seed/p1/600/350\" alt=\"Proyecto 1\" />\n      <h2>Perfil Personal</h2>\n      <p>Colores, tipografía y sombras.</p>\n    </article>\n    <article class=\"card\">\n      <img src=\"https://picsum.photos/seed/p2/600/350\" alt=\"Proyecto 2\" />\n      <h2>Dashboard</h2>\n      <p>Box model y posicionamiento.</p>\n    </article>\n    <article class=\"card\">\n      <img src=\"https://picsum.photos/seed/p3/600/350\" alt=\"Proyecto 3\" />\n      <h2>Tienda Online</h2>\n      <p>Grid adaptable y responsive.</p>\n    </article>\n  </section>\n</main>",
    bossCodigoRoto: "<header>\n  <nav class=\"topbar\">\n    <strong>BLOCKSTUDIO</strong>\n    <div class=\"links\">\n      <a href=\"#inicio\">Inicio</a>\n      <a href=\"#proyectos\">Proyectos</a>\n    </div>\n  </nav>\n</header>\n<main>\n  <section class=\"hero\">\n    <h1>Diseño Web Profesional con CSS</h1>\n    <p>Interfaz moderna con Flexbox, Grid, variables y animaciones.</p>\n    <button class=\"cta\">Explorar</button>\n  </section>\n  <section class=\"grid\">\n    <article class=\"card\">\n      <img src=\"https://picsum.photos/seed/p1/600/350\" alt=\"Proyecto 1\" />\n      <h2>Perfil Personal</h2>\n      <p>Colores, tipografía y sombras.</p>\n    </article>\n    <article class=\"card\">\n      <img src=\"https://picsum.photos/seed/p2/600/350\" alt=\"Proyecto 2\" />\n      <h2>Dashboard</h2>\n      <p>Box model y posicionamiento.</p>\n    </article>\n    <article class=\"card\">\n      <img src=\"https://picsum.photos/seed/p3/600/350\" alt=\"Proyecto 3\" />\n      <h2>Tienda Online</h2>\n      <p>Grid adaptable y responsive.</p>\n    </article>\n  </section>\n</main>",
    solucion: "<header>\n  <nav class=\"topbar\">\n    <strong>BLOCKSTUDIO</strong>\n    <div class=\"links\">\n      <a href=\"#inicio\">Inicio</a>\n      <a href=\"#proyectos\">Proyectos</a>\n    </div>\n  </nav>\n</header>\n<main>\n  <section class=\"hero\">\n    <h1>Diseño Web Profesional con CSS</h1>\n    <p>Interfaz moderna con Flexbox, Grid, variables y animaciones.</p>\n    <button class=\"cta\">Explorar</button>\n  </section>\n  <section class=\"grid\">\n    <article class=\"card\">\n      <img src=\"https://picsum.photos/seed/p1/600/350\" alt=\"Proyecto 1\" />\n      <h2>Perfil Personal</h2>\n      <p>Colores, tipografía y sombras.</p>\n    </article>\n    <article class=\"card\">\n      <img src=\"https://picsum.photos/seed/p2/600/350\" alt=\"Proyecto 2\" />\n      <h2>Dashboard</h2>\n      <p>Box model y posicionamiento.</p>\n    </article>\n    <article class=\"card\">\n      <img src=\"https://picsum.photos/seed/p3/600/350\" alt=\"Proyecto 3\" />\n      <h2>Tienda Online</h2>\n      <p>Grid adaptable y responsive.</p>\n    </article>\n  </section>\n</main>\n<style>\n:root { --primario: #ff6b35; }\n.topbar { display: flex; flex-direction: row; justify-content: space-between; align-items: center; gap: 12px; position: sticky; top: 0px; z-index: 10; }\n.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }\n.card { background: white; border: 4px solid #1a1523; border-radius: 16px; padding: 24px; box-shadow: 6px 6px 0 #1a1523; transition: all .2s ease; }\n.card:hover { transform: scale(1.05); }\nimg { max-width: 100%; height: auto; object-fit: cover; aspect-ratio: 16 / 9; }\n@keyframes entrada { 0% { opacity: 0; transform: translateY(20px); } 100% { opacity: 1; transform: translateY(0); } }\n.hero { animation: entrada 0.8s ease 1; }\n@media (max-width: 768px) { .grid { grid-template-columns: 1fr; } }\n</style>",
    labLibre: ["bw_css_var", "bw_css_flex2", "bw_css_grid", "bw_css_card", "bw_css_media", "bw_css_pseudo", "bw_css_transition", "bw_css_keyframes", "bw_css_img_fit", "bw_css_sticky"],
    boss: "Reto Boss Final del Mundo CSS: Completa tu interfaz profesional integrando variables CSS (:root + var()), barra Flexbox sticky, galería CSS Grid, tarjetas .card con :hover + transition, imágenes adaptables, una animación @keyframes y regla @media móvil.",
    bossChecklist: [
      "Enlazar estilos.css en index.html (<link href=\"estilos.css\">)",
      "Variables CSS en :root",
      "Navegación con Flexbox y sticky",
      "Catálogo en CSS Grid + tarjetas .card",
      "Imágenes adaptables (object-fit / aspect-ratio)",
      "Interacción :hover + transition",
      "Animación @keyframes y @media móvil"
    ],
    pistas: [
      "Revisa cada módulo: :root (variables), .topbar (flex + sticky), .grid (grid), .card (tarjeta + transition + :hover), img (imagen adaptable), .hero (@keyframes) y @media 768px.",
      "Guarda tu proyecto al terminar para desbloquear el Mundo JavaScript."
    ],
    quiz: [
      { q: "¿Qué combinación es ideal para una barra de navegación arriba y un catálogo de tarjetas abajo?", opciones: ["Flexbox para la barra de navegación y CSS Grid para la rejilla de tarjetas", "Tablas HTML para ambos", "position: fixed para todas las tarjetas"], correcta: 0 },
      { q: "¿Por qué centralizar colores en `:root` mejora un proyecto completo?", opciones: ["Permite mantener coherencia visual y cambiar el tema desde un único lugar", "Reduce el peso del archivo HTML", "Evita tener que usar selectores de clase"], correcta: 0 },
      { q: "¿Cuál combinación garantiza que la web funcione bien en móviles y escritorios?", opciones: ["Unidades relativas, imágenes con max-width: 100% y reglas @media", "Anchos fijos de 1200px en todas las cajas", "Ocultar todo el contenido con display: none"], correcta: 0 },
      { q: "En un proyecto profesional con `index.html` y `estilos.css`, ¿cuál es el flujo correcto de trabajo?", opciones: ["Estructurar contenido semántico en `index.html`, enlazar `estilos.css` con `<link>` y organizar variables, layout y responsive en `estilos.css`", "Poner todos los estilos dentro de etiquetas `<p>` sin clases", "Usar solo selectores `#id` con `!important` en todas las líneas"], correcta: 0 },
      { q: "¿Qué combinación de propiedades hemos integrado en este proyecto final?", opciones: ["Variables en `:root`, Flexbox en navegación, CSS Grid en catálogo, `object-fit` en imágenes, `:hover` + `transition`, `@keyframes` y `@media`", "Únicamente `color` y `font-size`", "Tablas HTML antiguas sin responsive"], correcta: 0 }
    ]
  }
];
