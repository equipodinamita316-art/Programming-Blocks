import type { Leccion } from "./cursos";

export const HTML_LECCIONES: Leccion[] = [
  // =====================================================================
  // MÓDULO 1: FUNDAMENTOS DE HTML
  // =====================================================================
  {
    id: "html-1",
    curso: "html",
    orden: 1,
    modulo: 1,
    moduloTitulo: "Módulo 1 · Fundamentos de HTML",
    titulo: "Introducción a HTML",
    dificultad: "Facil",
    xp: 50,
    mision:
      "Crea tu primer mensaje en HTML usando el bloque 'título <h1..h6>' en nivel h1 y un bloque 'párrafo <p>' contando qué te gustaría construir en la web.",
    concepto:
      "HTML es el lenguaje de marcado que define la estructura y el significado del contenido web; el navegador lo interpreta de arriba hacia abajo.",
    dialogo: [
      {
        pose: "wave",
        texto:
          "¡Hola! Soy Buba y te doy la bienvenida al Módulo 1. Todas las páginas web que visitas a diario —desde buscadores hasta tiendas y juegos web— tienen una base en común: están construidas con HTML.",
        codigo: "<h1>¡Bienvenido a la Web!</h1>\n<p>Toda página comienza con una estructura HTML.</p>",
        nota: "El navegador lee las etiquetas <h1> y <p> y las transforma en un título grande y un párrafo.",
      },
      {
        pose: "think",
        texto:
          "HTML significa HyperText Markup Language (Lenguaje de Marcado de Hipertexto). Se llama 'lenguaje de marcado' porque usa etiquetas para marcar qué papel cumple cada texto: qué es un título, qué es un párrafo o qué es una imagen.",
        codigo: "<h1>Título principal</h1>\n<p>Este bloque es un párrafo de texto normal.</p>",
        nota: "Sin etiquetas, el navegador mostraría todo el texto corrido sin saber cuál es el título.",
      },
      {
        pose: "cheer",
        texto:
          "¿Cómo funciona el navegador web (Chrome, Firefox, Safari)? Cuando abres una página, el navegador lee el documento HTML de arriba hacia abajo, oculta las etiquetas < > y dibuja en pantalla el contenido estructurado.",
        codigo: "<h1>1. Se lee primero</h1>\n<p>2. Se dibuja justo debajo del título.</p>",
        nota: "El orden en que apilas tus bloques es exactamente el orden en que aparecen en la página.",
      },
      {
        pose: "celebrate",
        texto:
          "En el desarrollo web trabajan tres lenguajes en equipo: HTML define la estructura y el contenido, CSS define el diseño visual (colores y posiciones), y JavaScript programa la lógica e interactividad. ¡Hoy dominarás la estructura!",
        codigo: "<h1>Estructura pura en HTML</h1>\n<p>Lista para tu primera misión con bloques.</p>",
        nota: "En la categoría '★ Lección' tienes listos los bloques título y párrafo.",
      },
    ],
    ejemplo: "<h1>¡Hola, futuro creador!</h1>\n<p>HTML construye la estructura de toda la web.</p>",
    codigoInicial: "<h1>Mi primera misión</h1>",
    solucion: "<h1>¡Hola, futuro creador!</h1>\n<p>Voy a construir mi propio sitio web en HTML.</p>",
    labLibre: [],
    boss: "Reto Boss de Rocket: Construye una Ficha de Proyecto Completa con al menos 6 bloques: 1 título principal <h1>, al menos 2 subtítulos <h2> de sección y al menos 3 párrafos <p> desarrollando tu proyecto.",
    bossCodigoRoto: "<p>Amplía este borrador hasta tener al menos 6 bloques (1 h1, 2 h2 y 3 p)</p>",
    bossChecklist: [
      "Un título principal <h1> con el nombre del proyecto",
      "Al menos 2 subtítulos <h2> dividiendo secciones",
      "Al menos 3 párrafos <p> explicativos",
      "Mínimo 6 bloques HTML en total",
    ],
    pistas: [
      "En la Misión solo necesitas 1 título <h1> y 1 párrafo <p>.",
      "En el Boss añade 2 bloques 'título <h1..h6>' en nivel h2 y al menos 3 bloques 'párrafo <p>'.",
    ],
    quiz: [
      {
        q: "¿Por qué se dice que HTML es un lenguaje de marcado y no un lenguaje de programación lógica?",
        opciones: [
          "Porque estructura y etiqueta el significado del contenido en lugar de ejecutar algoritmos o cálculos",
          "Porque solo funciona cuando está acompañado de un archivo JavaScript",
          "Porque únicamente sirve para cambiar tipografías y colores de fondo",
        ],
        correcta: 0,
      },
      {
        q: "¿Qué hace exactamente el navegador web al recibir un documento HTML?",
        opciones: [
          "Interpreta las etiquetas de arriba hacia abajo para construir y mostrar visualmente la estructura sin mostrar las etiquetas",
          "Imprime literalmente las etiquetas <h1> y <p> en la pantalla del usuario",
          "Ejecuta las etiquetas de abajo hacia arriba ignorando los párrafos",
        ],
        correcta: 0,
      },
      {
        q: "Si quieres definir qué textos son encabezados y párrafos, aplicarles colores y luego hacer que un botón sume puntos, ¿qué orden de tecnologías corresponde a cada tarea?",
        opciones: [
          "HTML para encabezados y párrafos, CSS para colores y JavaScript para sumar puntos",
          "CSS para encabezados, HTML para colores y JavaScript para párrafos",
          "HTML para sumar puntos, JavaScript para encabezados y CSS para colores",
        ],
        correcta: 0,
      },
    ],
  },
  {
    id: "html-2",
    curso: "html",
    orden: 2,
    modulo: 1,
    moduloTitulo: "Módulo 1 · Fundamentos de HTML",
    titulo: "Anatomía de un documento HTML",
    dificultad: "Facil",
    xp: 60,
    mision:
      "Configura el <head> con el título de la pestaña usando el bloque 'head <head>', y añade un <h1> y un <p> para el <body> de tu documento.",
    concepto:
      "Un documento HTML completo inicia con <!DOCTYPE html> y un elemento raíz <html> dividido en <head> (metadatos y <title>) y <body> (contenido visible).",
    dialogo: [
      {
        pose: "wave",
        texto:
          "¡Excelente inicio! Ahora veamos la anatomía real de un archivo HTML profesional (como index.html). Todo documento HTML5 inicia con la declaración <!DOCTYPE html> en la primera línea.",
        codigo: "<!DOCTYPE html>\n<html>\n  <head>\n    <title>Mi primera web</title>\n  </head>\n  <body>\n    <h1>¡Hola!</h1>\n  </body>\n</html>",
        nota: "<!DOCTYPE html> le indica al navegador que debe usar el estándar moderno HTML5.",
      },
      {
        pose: "think",
        texto:
          "Debajo de <!DOCTYPE html>, la etiqueta raíz <html> envuelve todo el documento. Dentro de <html> siempre existen dos secciones hermanas: <head> arriba y <body> abajo.",
        codigo: "<title>Academia BlockWeb</title>\n<h1>Esto sí se ve en la página</h1>\n<p>Todo lo visible vive dentro de body.</p>",
        nota: "El texto de <title> no aparece dentro de la hoja blanca, sino en la pestaña superior del navegador.",
      },
      {
        pose: "cheer",
        texto:
          "En <head> colocamos la información técnica para el navegador y los buscadores (como <title> y la codificación). En <body> colocamos todos los títulos, párrafos, imágenes y botones que el visitante verá.",
        codigo: "<title>Perfil de Creador</title>\n<h1>Bienvenido a mi sitio</h1>\n<p>Configurado con head y body.</p>",
        nota: "En BlockWeb, el bloque 'head <head>' genera el <title> y metadatos del documento.",
      },
    ],
    ejemplo: "<title>Cuartel de Buba</title>\n<h1>Anatomía HTML</h1>\n<p>El título de la pestaña vive en el head y este texto en el body.</p>",
    codigoInicial: "<h1>Mi archivo index.html</h1>",
    solucion: "<title>Mi primera web</title>\n<h1>Anatomía lista</h1>\n<p>Este contenido vive dentro del body.</p>",
    labLibre: [],
    boss: "Reto Boss de Rocket: Estructura un documento HTML completo con 'head <head>' (<title> y meta description), un encabezado principal <h1>, dos subtítulos <h2> ('Sección Head' y 'Sección Body') y al menos dos párrafos <p>.",
    bossCodigoRoto: "<h1>Documento incompleto: añade head, 2 subtítulos h2 y 2 párrafos</h1>",
    bossChecklist: [
      "Bloque 'head <head>' con <title> y meta description",
      "Encabezado principal <h1> en el cuerpo",
      "Al menos 2 subtítulos <h2>",
      "Al menos 2 párrafos <p> explicativos",
    ],
    pistas: [
      "En la Misión basta con 'head <head>', un <h1> y un <p>.",
      "En el Boss añade además dos bloques 'título <h1..h6>' en nivel h2 y un segundo 'párrafo <p>'.",
    ],
    quiz: [
      {
        q: "¿Qué ocurre si omites <!DOCTYPE html> al principio de un documento HTML?",
        opciones: [
          "El navegador puede entrar en 'modo antiguo' (quirks mode) e interpretar el documento con reglas viejas e inconsistentes",
          "El navegador borra automáticamente todo el contenido dentro de <body>",
          "Las etiquetas <h1> dejan de mostrarse en pantalla",
        ],
        correcta: 0,
      },
      {
        q: "¿Cuál es la diferencia fundamental entre <head> y <body>?",
        opciones: [
          "<head> contiene metadatos y el <title> de la pestaña que no se pintan en el lienzo, mientras que <body> contiene todo el contenido visible de la página",
          "<head> es para el encabezado visual con el logotipo de la web y <body> es solo para el texto pequeño",
          "<title> se coloca dentro de <body> y <h1> se coloca dentro de <head>",
        ],
        correcta: 0,
      },
      {
        q: "¿Cuál es la jerarquía de anidamiento correcta en la estructura base de un archivo HTML?",
        opciones: [
          "<html> contiene como hijos directos a <head> y <body>, y <title> va dentro de <head>",
          "<body> contiene a <html> y dentro de <title> se coloca <head>",
          "<head> contiene a <body> y ambos van fuera de <html>",
        ],
        correcta: 0,
      },
    ],
  },
  {
    id: "html-3",
    curso: "html",
    orden: 3,
    modulo: 1,
    moduloTitulo: "Módulo 1 · Fundamentos de HTML",
    titulo: "Etiquetas, elementos y atributos",
    dificultad: "Facil",
    xp: 60,
    mision:
      "Practica el anidamiento básico: coloca un 'contenedor <div>' con un id válido, mete un párrafo <p> y añade un elemento vacío (<hr> o <br>).",
    concepto:
      "Un elemento HTML se compone de etiqueta de apertura, contenido y etiqueta de cierre (salvo los elementos vacíos como <br> y <hr>); los atributos añaden propiedades en la apertura.",
    dialogo: [
      {
        pose: "wave",
        texto:
          "En HTML es clave distinguir entre etiqueta y elemento: <p> es la etiqueta de apertura y </p> es la de cierre (con diagonal /). Todo el conjunto desde que abre hasta que cierra (<p>Hola</p>) es el ELEMENTO.",
        codigo: "<div id=\"ficha\">\n  <h2>Título dentro del div</h2>\n  <p id=\"texto-uno\">Párrafo con su propio atributo id.</p>\n  <hr>\n</div>",
        nota: "Observa cómo <h2>, <p> y <hr> viven dentro de <div id=\"ficha\">...</div>.",
      },
      {
        pose: "think",
        texto:
          "No todos los elementos tienen contenido adentro: los ELEMENTOS VACÍOS (como <br> para saltar de línea o <hr> para dibujar una línea separadora) cumplen su función por sí solos y NO llevan etiqueta de cierre.",
        codigo: "<p>Primera línea<br>Segunda línea</p>\n<hr>\n<p>Nueva sección debajo de la línea.</p>",
        nota: "Jamás se escribe </br> ni </hr>; son elementos vacíos.",
      },
      {
        pose: "cheer",
        texto:
          "Los ATRIBUTOS dan configuración extra a un elemento y siempre se escriben dentro de la etiqueta de apertura con el formato nombre=\"valor\". Atributos globales como id sirven para identificar de forma única un elemento (empezando con letra y sin espacios).",
        codigo: "<div id=\"panel-central\">\n  <h2>Anidamiento limpio</h2>\n  <p id=\"nota\">Último en abrir, primero en cerrar.</p>\n</div>",
        nota: "Anidar es meter elementos dentro de otros respetando el orden de cierre.",
      },
    ],
    ejemplo: "<div id=\"caja-pro\">\n  <h2>Atributos y anidamiento</h2>\n  <p id=\"saludo\">Este párrafo tiene un atributo id.</p>\n  <hr>\n</div>",
    codigoInicial: "<p id=\"inicio\">Anida este párrafo dentro de un contenedor div</p>",
    solucion: "<div id=\"principal\">\n  <h2>Mi caja</h2>\n  <p id=\"desc\">Texto anidado</p>\n  <hr>\n</div>",
    labLibre: [],
    boss: "Reto Boss de Rocket: Construye un sistema de doble tarjeta con al menos 2 bloques 'contenedor <div>' (con id válido), encabezados <h1> y <h2>, al menos 2 párrafos <p> (uno con su propio atributo id) y ambos elementos vacíos (<br> y <hr>).",
    bossCodigoRoto: "<p>Párrafo suelto sin contenedor div ni separadores</p>",
    bossChecklist: [
      "Al menos 2 bloques 'contenedor <div>' con atributo id válido",
      "Un título <h1> y un subtítulo <h2>",
      "Al menos 2 párrafos <p> (al menos uno con atributo id propio)",
      "Ambos elementos vacíos: <br> y <hr>",
    ],
    pistas: [
      "En la Misión solo necesitas 1 'contenedor <div>', 1 '<p>' y 1 '<hr>' o '<br>'.",
      "En el Boss usa 2 bloques 'contenedor <div>', añade tanto <h1> como <h2>, escribe un id (ej: 'bio') en al menos un 'párrafo <p>', e incluye tanto <br> como <hr>.",
    ],
    quiz: [
      {
        q: "¿Cuál de los siguientes fragmentos tiene un error de anidamiento en HTML?",
        opciones: [
          "<div><p>Texto dentro</div></p>",
          "<div><h2>Título</h2><p>Texto</p></div>",
          "<div><p>Texto</p><hr></div>",
        ],
        correcta: 0,
      },
      {
        q: "¿Por qué etiquetas como <br>, <hr> o <img> se llaman 'elementos vacíos'?",
        opciones: [
          "Porque no envuelven texto ni otros elementos hijos, por lo que no llevan etiqueta de cierre",
          "Porque no producen ningún efecto visible en la página web",
          "Porque es obligatorio dejar sus atributos vacíos",
        ],
        correcta: 0,
      },
      {
        q: "¿Cuál de estas declaraciones de atributo global id sigue las buenas prácticas y reglas de HTML?",
        opciones: [
          "<div id=\"seccion-principal\">Contenido</div>",
          "<div \"seccion-principal\"=id>Contenido</div>",
          "<div>Contenido</div id=\"seccion principal\">",
        ],
        correcta: 0,
      },
    ],
  },
  {
    id: "html-4",
    curso: "html",
    orden: 4,
    modulo: 1,
    moduloTitulo: "Módulo 1 · Fundamentos de HTML",
    titulo: "Encabezados, párrafos y comentarios",
    dificultad: "Boss",
    xp: 120,
    mision:
      "Practica la jerarquía básica: añade un comentario <!-- -->, un título <h1>, un subtítulo <h2> y un párrafo <p>.",
    concepto:
      "Los encabezados <h1> a <h6> forman el índice jerárquico del documento (no se eligen por tamaño visual), <p> agrupa párrafos y <!-- --> añade comentarios internos.",
    dialogo: [
      {
        pose: "wave",
        texto:
          "¡Llegamos al cierre del Módulo 1! Para organizar el texto de una página como un libro bien estructurado, HTML ofrece 6 niveles de encabezados: desde <h1> (el tema principal de toda la página) hasta <h6>.",
        codigo: "<h1>1. Título del Libro (h1)</h1>\n<h2>1.1 Capítulo principal (h2)</h2>\n<h3>1.1.1 Subtema del capítulo (h3)</h3>\n<p>Texto explicativo del subtema.</p>",
        nota: "Usa solo un <h1> principal por página y baja en orden (h1 -> h2 -> h3) sin saltarte niveles.",
      },
      {
        pose: "think",
        texto:
          "Un error de principiante es elegir <h3> o <h4> solo porque se ven más pequeños. ¡Nunca hagas eso! Los motores de búsqueda y lectores de pantalla usan <h1>..<h6> como el índice oficial de tu documento.",
        codigo: "<!-- Sección de biografía -->\n<h2>Sobre mí</h2>\n<p>Soy constructor web.<br>Desde 2026.</p>\n<hr>",
        nota: "<!-- ... --> es un comentario: queda guardado en tu código pero el visitante jamás lo ve en la página.",
      },
      {
        pose: "celebrate",
        texto:
          "En el Boss Final de esta lección realizarás la Evaluación del Módulo 1: construir tu Página Personal Básica completa combinando <head>, comentarios, jerarquía h1-h2-h3, párrafos, <br> y <hr>.",
        codigo: "<title>Página de Alex</title>\n<!-- Creado en el Módulo 1 -->\n<h1>Alex Creador</h1>\n<h2>Pasatiempos</h2>\n<p>Programar en HTML.</p>\n<hr>\n<h3>Meta actual</h3>\n<p>Terminar los 5 módulos.</p>",
        nota: "¡Revisa los bloques de '★ Lección' para armar tu página en segundos!",
      },
    ],
    ejemplo: "<!-- Encabezado principal -->\n<h1>Diario de Buba</h1>\n<h2>Sobre mí</h2>\n<p>Construyo páginas web.<br>Paso a paso.</p>\n<hr>\n<h3>Nivel 1</h3>\n<p>¡Módulo 1 casi listo!</p>",
    codigoInicial: "<h1>Mi página personal</h1>\n<p>Presentación inicial</p>",
    solucion: "<title>Página de Alex</title>\n<!-- Página personal -->\n<h1>Alex Gamer</h1>\n<h2>Sobre mí</h2>\n<p>Me gusta diseñar.</p>\n<br>\n<hr>\n<h3>Mis metas</h3>\n<p>Crear mi propio sitio.</p>",
    labLibre: [],
    boss: "EVALUACIÓN MÓDULO 1 — Construye una Biografía Estructurada en 4 Niveles: bloque 'head <head>' con <title>, al menos 2 comentarios <!-- -->, jerarquía completa <h1>, <h2>, <h3> y <h4>, un 'contenedor <div>' con al menos 2 párrafos <p>, más <br> y <hr>.",
    bossCodigoRoto: "<h3>Subtítulo suelto sin h1 ni head</h3>\n<p>Completa la evaluación del Módulo 1</p>",
    bossChecklist: [
      "Configuración <head> con <title> de pestaña",
      "Al menos 2 comentarios HTML <!-- -->",
      "Jerarquía de 4 niveles: <h1>, <h2>, <h3> y <h4>",
      "Contenedor <div> y al menos 2 párrafos <p>",
      "Salto de línea <br> y separador <hr>",
    ],
    pistas: [
      "En la Misión solo necesitas 1 comentario, un <h1>, un <h2> y un <p>.",
      "En el Boss de Módulo 1 añade 'head <head>', 2 comentarios, 4 niveles de título (h1, h2, h3, h4), un 'contenedor <div>', 2 párrafos, <br> y <hr>.",
    ],
    quiz: [
      {
        q: "¿Por qué es incorrecto pasar directamente de un <h1> a un <h4> sin usar <h2> ni <h3>?",
        opciones: [
          "Porque rompe la jerarquía lógica del documento que usan los lectores de pantalla y buscadores para entender el índice del contenido",
          "Porque el navegador bloquea la página y muestra una pantalla de error si falta un <h2>",
          "Porque <h4> solo puede colocarse dentro de la etiqueta <head>",
        ],
        correcta: 0,
      },
      {
        q: "¿Cuál es la diferencia de uso entre <p>, <br> y <hr>?",
        opciones: [
          "<p> define un párrafo completo, <br> hace un salto de línea dentro de un bloque y <hr> representa un cambio temático con una línea divisoria",
          "<br> crea párrafos nuevos, <hr> pone el texto en negrita y <p> dibuja una línea horizontal",
          "Las tres etiquetas son idénticas y pueden intercambiarse libremente",
        ],
        correcta: 0,
      },
      {
        q: "Si escribes <!-- <h1>Secreto</h1> --> en tu código HTML, ¿qué verá el usuario en la página?",
        opciones: [
          "No verá nada en la página renderizada, porque todo lo que está entre <!-- y --> es un comentario ignorado en la vista",
          "Verá el título 'Secreto' en tamaño gigante rodeado de flechas",
          "Verá el texto en la pestaña superior del navegador",
        ],
        correcta: 0,
      },
    ],
  },

  // =====================================================================
  // MÓDULO 2: CONTENIDO Y ELEMENTOS HTML
  // =====================================================================
  {
    id: "html-5",
    curso: "html",
    orden: 5,
    modulo: 2,
    moduloTitulo: "Módulo 2 · Contenido y Elementos HTML",
    titulo: "Formato de texto",
    dificultad: "Facil",
    xp: 70,
    mision:
      "Crea un aviso usando dos bloques 'formato <...>': uno con <strong> (importancia) y otro con <em> (énfasis).",
    concepto:
      "HTML distingue entre etiquetas con valor semántico (<strong>, <em>, <mark>, <del>, <ins>) y etiquetas puramente visuales (<b>, <i>), además de <sub>, <sup> y <small>.",
    dialogo: [
      {
        pose: "wave",
        texto:
          "¡Bienvenido al Módulo 2! En HTML existen dos formas de poner negrita o cursiva, y no significan lo mismo: <b> e <i> son solo estilo visual, mientras que <strong> indica gran importancia y <em> indica énfasis en la pronunciación.",
        codigo: "<p><strong>¡Precaución!</strong> No toques el cable.</p>\n<p><em>Realmente</em> necesitas probar este juego.</p>",
        nota: "Un lector de pantalla cambia el tono de voz al leer <strong> y <em>.",
      },
      {
        pose: "think",
        texto:
          "Cuando quieres resaltar un dato clave como con un marcador amarillo usas <mark>. Si un precio o dato cambió, tachas el anterior con <del> (eliminado) y subrayas el nuevo con <ins> (insertado).",
        codigo: "<p><mark>Oferta:</mark> Antes <del>$100</del>, ahora <ins>$50</ins></p>\n<p><small>*Válido hasta agotar existencias.</small></p>",
        nota: "<small> se usa para aclaraciones o notas legales en letra pequeña.",
      },
      {
        pose: "cheer",
        texto:
          "Por último, para fórmulas químicas como H₂O usamos subíndice <sub>, y para potencias matemáticas como 10² o notas al pie usamos superíndice <sup>.",
        codigo: "<p>Fórmula del agua: H<sub>2</sub>O</p>\n<p>Energía al cuadrado: E = mc<sup>2</sup></p>",
        nota: "Con el bloque 'formato <...>' puedes elegir cualquiera de las 10 etiquetas de formato.",
      },
    ],
    ejemplo: "<p><strong>Importante:</strong> aprende HTML con <em>entusiasmo</em>.</p>\n<p><mark>Recuerda:</mark> el agua es H<sub>2</sub>O y el nivel 10<sup>2</sup> es 100.</p>\n<p><del>Difícil</del> <ins>¡Divertido!</ins> <small>(versión 2.0)</small></p>",
    codigoInicial: "<h1>Guía de formatos</h1>",
    solucion: "<h1>Notas de ciencia</h1>\n<p><strong>Aviso importante</strong></p>\n<p><em>Lee con atención</em></p>\n<p><mark>Dato resaltado</mark></p>\n<p><sub>Subíndice</sub></p>",
    labLibre: [],
    boss: "Reto Boss de Rocket: Diseña una Nota Científica y de Oferta Editorial que incluya: un título <h1>, un comentario <!-- -->, importancia y énfasis (<strong> y <em>), edición de precio (<del>, <ins> y <mark>), fórmula con <sub> o <sup>, y nota legal con <small>.",
    bossCodigoRoto: "<h1>Ficha sin formatos</h1>\n<p>Agrega tus etiquetas de formato aquí</p>",
    bossChecklist: [
      "Título <h1> y comentario HTML <!-- -->",
      "Importancia <strong> y énfasis <em>",
      "Edición y resaltado: <del>, <ins> y <mark>",
      "Fórmula (<sub> o <sup>) y letra pequeña <small>",
    ],
    pistas: [
      "En la Misión solo necesitas 2 bloques 'formato <...>' (strong y em).",
      "En el Boss añade además un comentario, un <h1> y bloques 'formato <...>' con del, ins, mark, sub/sup y small.",
    ],
    quiz: [
      {
        q: "¿Por qué se recomienda usar <strong> y <em> en lugar de <b> e <i> cuando queremos destacar palabras importantes?",
        opciones: [
          "Porque <strong> y <em> aportan significado semántico de importancia y énfasis que las tecnologías de asistencia y buscadores sí interpretan",
          "Porque <b> e <i> ya fueron eliminadas de HTML5 y provocan un error en el navegador",
          "Porque <strong> cambia automáticamente el color de la letra a rojo",
        ],
        correcta: 0,
      },
      {
        q: "En una tienda en línea quieres mostrar que un producto bajó de precio tachando el precio viejo y marcando el precio nuevo recién agregado. ¿Qué par de etiquetas semánticas corresponde?",
        opciones: [
          "<del> para el precio eliminado y <ins> para el precio insertado",
          "<sub> para el precio bajo y <sup> para el precio alto",
          "<small> para el precio viejo y <i> para el precio nuevo",
        ],
        correcta: 0,
      },
      {
        q: "¿Qué combinación de etiquetas produce correctamente la fórmula química CO₂ y la potencia X³?",
        opciones: [
          "CO<sub>2</sub> y X<sup>3</sup>",
          "CO<sup>2</sup> y X<sub>3</sub>",
          "CO<small>2</small> y X<mark>3</mark>",
        ],
        correcta: 0,
      },
    ],
  },
  {
    id: "html-6",
    curso: "html",
    orden: 6,
    modulo: 2,
    moduloTitulo: "Módulo 2 · Contenido y Elementos HTML",
    titulo: "Enlaces y navegación",
    dificultad: "Facil",
    xp: 70,
    mision:
      "Crea dos enlaces con el bloque 'enlace <a>': uno externo (https://) y uno interno a una sección (#contacto).",
    concepto:
      "El elemento <a> crea hipervínculos mediante el atributo href (URLs absolutas, rutas relativas, anclas #id, mailto: y tel:) y controla dónde abren con target.",
    dialogo: [
      {
        pose: "wave",
        texto:
          "¡Los enlaces son el corazón de la web! Con la etiqueta <a> (anchor) y su atributo href puedes llevar al usuario a otro sitio web, a otro archivo de tu proyecto o a una sección de la misma página.",
        codigo: "<a href=\"https://developer.mozilla.org\" target=\"_blank\">Documentación MDN (nueva pestaña)</a>",
        nota: "target=\"_blank\" abre el destino en una pestaña nueva para que el usuario no cierre tu página.",
      },
      {
        pose: "think",
        texto:
          "¿Cuál es la diferencia entre ruta absoluta y ruta relativa? Una ruta absoluta incluye el dominio completo (https://sitio.com/juegos.html) para ir a sitios externos. Una ruta relativa (como contacto.html o img/logo.png) apunta a un archivo dentro de tu propia carpeta.",
        codigo: "<a href=\"#meta-final\">Saltar a la sección Meta</a>\n<h2 id=\"meta-final\">Meta del proyecto</h2>\n<p>Llegaste aquí gracias al enlace interno #meta-final.</p>",
        nota: "Para saltar dentro de la misma página, el href lleva # seguido del id exacto del elemento destino.",
      },
      {
        pose: "cheer",
        texto:
          "Además, href acepta esquemas especiales: mailto:correo@dominio.com abre la aplicación de correo electrónico, y tel:+525512345678 inicia una llamada en teléfonos móviles.",
        codigo: "<a href=\"mailto:hola@blockweb.dev\">Enviar correo</a> |\n<a href=\"tel:+525512345678\">Llamar por teléfono</a>",
        nota: "Usa el bloque 'enlace <a>' cambiando el texto, el href y el target.",
      },
    ],
    ejemplo: "<nav>\n  <a href=\"#seccion-info\">Ir a Info</a> |\n  <a href=\"https://es.wikipedia.org\" target=\"_blank\">Wikipedia (nueva pestaña)</a> |\n  <a href=\"mailto:buba@blockweb.dev\">Escribir a Buba</a>\n</nav>\n<h2 id=\"seccion-info\">Sección de información</h2>\n<p>¡Saltaste aquí usando #seccion-info!</p>",
    codigoInicial: "<h1>Mi menú de navegación</h1>",
    solucion: "<h1>Mis enlaces</h1>\n<a href=\"https://es.wikipedia.org\" target=\"_blank\">Ir a Wikipedia</a>\n<a href=\"#pie\">Ir al pie</a>\n<h2 id=\"pie\">Pie de sección</h2>\n<a href=\"mailto:hola@blockweb.dev\">Enviar correo</a>\n<a href=\"tel:+525512345678\">Llamar</a>",
    labLibre: [],
    boss: "Reto Boss de Rocket: Construye un Directorio de Navegación Completo: al menos 2 enlaces externos https:// con target='_blank', 1 enlace interno (#id) conectado a un título que tenga ese atributo id, 1 enlace mailto:, 1 enlace tel: y una línea <hr>.",
    bossCodigoRoto: "<a href=\"#\">Enlace incompleto</a>",
    bossChecklist: [
      "Al menos 2 enlaces externos https:// con target=\"_blank\"",
      "Enlace interno #id y un título con ese atributo id",
      "Enlace de correo mailto:",
      "Enlace telefónico tel: y separador <hr>",
    ],
    pistas: [
      "En la Misión solo necesitas 1 enlace https:// y 1 enlace #id.",
      "En el Boss pon 2 enlaces con target '_blank', ponle un id a tu 'título <h1..h6>' (ej. id='pie') para conectar tu href='#pie', y añade enlaces mailto:, tel: y un <hr>.",
    ],
    quiz: [
      {
        q: "Si tienes un título <h2 id=\"precios\">Tarifas</h2> en tu página, ¿cómo debes escribir el enlace para que al hacer clic la pantalla baje hasta ese título?",
        opciones: [
          "<a href=\"#precios\">Ver tarifas</a>",
          "<a href=\"precios.html\">Ver tarifas</a>",
          "<a id=\"#precios\">Ver tarifas</a>",
        ],
        correcta: 0,
      },
      {
        q: "¿Cuál es la diferencia entre una ruta absoluta y una ruta relativa en el atributo href?",
        opciones: [
          "La ruta absoluta incluye el protocolo y dominio completo (https://...), mientras que la relativa parte desde la ubicación actual del archivo dentro del mismo sitio",
          "La ruta relativa siempre se abre en una pestaña nueva y la absoluta en la misma pestaña",
          "Las rutas absolutas solo sirven para correos electrónicos (mailto:)",
        ],
        correcta: 0,
      },
      {
        q: "¿Qué combinación de atributos necesitas en un enlace <a> para que abra un sitio externo en una pestaña nueva del navegador?",
        opciones: [
          "href=\"https://...\" y target=\"_blank\"",
          "src=\"https://...\" y target=\"_self\"",
          "href=\"#blank\" y target=\"new\"",
        ],
        correcta: 0,
      },
    ],
  },
  {
    id: "html-7",
    curso: "html",
    orden: 7,
    modulo: 2,
    moduloTitulo: "Módulo 2 · Contenido y Elementos HTML",
    titulo: "Imágenes en HTML",
    dificultad: "Media",
    xp: 80,
    mision:
      "Inserta una imagen con el bloque 'imagen <img>' definiendo su src, un texto alternativo alt descriptivo y sus dimensiones width y height.",
    concepto:
      "El elemento vacío <img> incrusta imágenes mediante src, exige alt para accesibilidad y resiliencia ante fallos de red, y usa width/height para evitar saltos de diseño.",
    dialogo: [
      {
        pose: "wave",
        texto:
          "Para mostrar fotografías, ilustraciones o logotipos usamos el elemento vacío <img>. A diferencia de <a> que usa href, <img> utiliza el atributo src (source = fuente) para cargar la imagen.",
        codigo: "<img src=\"https://placehold.co/320x160/FF6B35/ffffff?text=Banner+HTML\" alt=\"Banner naranja con el texto Banner HTML\" width=\"320\" height=\"160\" />",
        nota: "<img> no tiene etiqueta de cierre. Sus atributos principales son src, alt, width y height.",
      },
      {
        pose: "think",
        texto:
          "El atributo alt (texto alternativo) cumple dos funciones vitales: 1) Es leído en voz alta por los lectores de pantalla para personas con discapacidad visual; 2) Se muestra en pantalla si la imagen falla al cargar.",
        codigo: "<img src=\"ruta-rota.jpg\" alt=\"Mapa del tesoro del nivel 7\" width=\"260\" height=\"120\" />",
        nota: "Mira cómo cuando una imagen no carga, el navegador muestra el texto de alt para que no se pierda el sentido.",
      },
      {
        pose: "cheer",
        texto:
          "Definir width (ancho) y height (alto) es una gran práctica profesional: le dice al navegador cuánto espacio reservar antes de que termine de descargarse la imagen, evitando que el texto salte bruscamente.",
        codigo: "<h2>Imagen con espacio reservado</h2>\n<img src=\"https://placehold.co/280x140/2563EB/ffffff?text=300x150\" alt=\"Cartel azul de ejemplo\" width=\"280\" height=\"140\" />",
        nota: "También puedes subir tus propias fotos en el botón 'Archivos' del editor y usar 'imagen mía <img>'.",
      },
    ],
    ejemplo: "<h2>Galería de Buba</h2>\n<img src=\"https://placehold.co/320x160/FF6B35/1a1523?text=Obra+HTML\" alt=\"Cartel naranja de obra HTML\" width=\"320\" height=\"160\" />",
    codigoInicial: "<h1>Mi galería</h1>",
    solucion: "<h1>Mi galería</h1>\n<img src=\"https://placehold.co/320x180\" alt=\"Paisaje pixel art\" width=\"320\" height=\"180\" />\n<img src=\"https://placehold.co/240x140\" alt=\"Segundo cuadro\" width=\"240\" height=\"140\" />",
    labLibre: [],
    boss: "Reto Boss de Rocket: Construye una Galería Comparativa Accesible dentro de un 'contenedor <div>' con título <h1>, subtítulo <h2>, al menos 3 imágenes <img> (con alt, width y height definidos) y un enlace <a> de créditos.",
    bossCodigoRoto: "<img src=\"https://placehold.co/200x100\" alt=\"\" />",
    bossChecklist: [
      "Al menos 3 imágenes <img> en la galería",
      "Atributo alt y dimensiones width/height definidas",
      "Contenedor <div> con encabezado <h1> y subtítulo <h2>",
      "Enlace <a> de fuente o créditos",
    ],
    pistas: [
      "En la Misión solo necesitas 1 imagen <img> con su alt, width y height.",
      "En el Boss coloca 3 imágenes, envuélvelas con un 'contenedor <div>', añade <h1>, <h2> y un 'enlace <a>'.",
    ],
    quiz: [
      {
        q: "¿Por qué escribir alt=\"imagen\" o alt=\"foto123.jpg\" se considera una mala práctica de accesibilidad?",
        opciones: [
          "Porque no describe el contenido ni la función de la imagen a quien escucha la página con un lector de pantalla",
          "Porque el atributo alt solo acepta números enteros",
          "Porque hace que la imagen pese el doble al descargarse",
        ],
        correcta: 0,
      },
      {
        q: "¿Qué ventaja técnica aporta especificar los atributos width y height en una etiqueta <img>?",
        opciones: [
          "El navegador conoce la proporción y reserva el espacio antes de descargar la imagen, evitando que el diseño salte al cargar",
          "Obliga a que la imagen se convierta en formato vectorial SVG",
          "Sustituye al atributo src cuando la imagen es local",
        ],
        correcta: 0,
      },
      {
        q: "¿Cuál es la diferencia entre los atributos src y href en HTML?",
        opciones: [
          "src incrusta un recurso dentro del documento actual (como <img>, <video> o <audio>), mientras que href crea un enlace hacia otro destino (como en <a>)",
          "href solo funciona con imágenes y src solo funciona con enlaces de texto",
          "Ambos son sinónimos y pueden usarse indistintamente en <img> y <a>",
        ],
        correcta: 0,
      },
    ],
  },
  {
    id: "html-8",
    curso: "html",
    orden: 8,
    modulo: 2,
    moduloTitulo: "Módulo 2 · Contenido y Elementos HTML",
    titulo: "Listas en HTML",
    dificultad: "Boss",
    xp: 120,
    mision:
      "Crea una lista desordenada (<ul>) y una lista ordenada (<ol>) con elementos <li> usando 'lista <ul/ol>' o 'lista contenedora'.",
    concepto:
      "<ul> agrupa ítems sin orden secuencial, <ol> numera pasos en secuencia (aceptando start), <li> define cada elemento y las sublistas se anidan dentro de un <li>.",
    dialogo: [
      {
        pose: "wave",
        texto:
          "Para organizar colecciones de elementos usamos listas. Si el orden no cambia el significado (como una lista de compras), usamos <ul> (Unordered List). Si es una secuencia de pasos o un ranking, usamos <ol> (Ordered List).",
        codigo: "<ul>\n  <li>Casco espacial</li>\n  <li>Botas gravitacionales</li>\n</ul>\n<ol start=\"1\">\n  <li>Encender motores</li>\n  <li>Despegar</li>\n</ol>",
        nota: "Tanto en <ul> como en <ol>, cada ítem individual debe ir dentro de <li> (List Item).",
      },
      {
        pose: "think",
        texto:
          "¿Cómo se hace una lista anidada (una lista dentro de otra)? La regla de oro de HTML es que la sublista <ul> u <ol> se coloca DENTRO del elemento <li> padre, nunca suelta directamente entre dos <li>.",
        codigo: "<ol>\n  <li>Módulo 2\n    <ul>\n      <li>Enlaces</li>\n      <li>Imágenes</li>\n      <li>Listas</li>\n    </ul>\n  </li>\n  <li>Módulo 3</li>\n</ol>",
        nota: "Con los bloques 'lista contenedora' e 'item <li>' puedes anidar sublistas fácilmente.",
      },
      {
        pose: "celebrate",
        texto:
          "¡En el Boss Final de esta lección completarás la Evaluación del Módulo 2! Construirás una Página Informativa completa que integre título <h1>, formato de texto, enlace externo _blank, imagen con alt y ambas listas (<ol> y <ul>).",
        codigo: "<h1>Guía de Exploración</h1>\n<p><strong>Regla clave:</strong> lleva siempre tu mapa.</p>\n<a href=\"https://es.wikipedia.org\" target=\"_blank\">Ver enciclopedia</a>\n<br>\n<img src=\"https://placehold.co/240x100\" alt=\"Mapa estelar\" width=\"240\" height=\"100\" />",
        nota: "En la Misión solo necesitas crear tus dos listas (<ul> y <ol>); en el Boss unirás todo el Módulo 2.",
      },
    ],
    ejemplo: "<h2>Top herramientas</h2>\n<ol>\n  <li>HTML\n    <ul>\n      <li>Títulos</li>\n      <li>Imágenes</li>\n    </ul>\n  </li>\n  <li>Navegador web</li>\n</ol>",
    codigoInicial: "<h1>Mis listas</h1>",
    solucion: "<h1>Guía del Módulo 2</h1>\n<p><strong>Equipamiento</strong></p>\n<a href=\"https://es.wikipedia.org\" target=\"_blank\">Más info</a>\n<img src=\"https://placehold.co/280x140\" alt=\"Equipo de viaje\" width=\"280\" height=\"140\" />\n<ul>\n  <li>Brújula</li>\n  <li>Mapa</li>\n</ul>\n<ol>\n  <li>Paso 1</li>\n  <li>Paso 2</li>\n</ol>",
    labLibre: [],
    boss: "EVALUACIÓN MÓDULO 2 — Construye una Guía Maestra con Listas Anidadas: bloque 'head <head>', título <h1>, formato semántico (<strong>/<mark>), imagen con alt, enlace externo con target='_blank', una 'lista contenedora <ol>' con atributo start definido y una lista <ul> (mínimo 4 elementos <li> en total).",
    bossCodigoRoto: "<ul><li>Completa la evaluación del Módulo 2</li></ul>",
    bossChecklist: [
      "<head>, título <h1> y formato semántico (<strong>/<mark>)",
      "Imagen <img> con alt y enlace externo con target=\"_blank\"",
      "Lista ordenada <ol> con atributo start definido (ej: start=\"1\")",
      "Lista <ul> y al menos 4 elementos <li> en total",
    ],
    pistas: [
      "Para la Misión basta con poner una lista <ul> y una lista <ol>.",
      "En el Boss usa 'lista contenedora <ol>' escribiendo un número en start (ej: 1), añade una lista <ul> (puedes anidar una dentro de un 'item <li>'), e incluye 'head <head>', <h1>, 'formato <...>', 'imagen <img>' y 'enlace <a>' (_blank).",
    ],
    quiz: [
      {
        q: "¿En cuál de estos casos es semánticamente más apropiado usar <ol> en lugar de <ul>?",
        opciones: [
          "En las instrucciones paso a paso de una receta donde el orden de ejecución es obligatorio",
          "En los enlaces del menú de navegación de un sitio web",
          "En la lista de características generales de una mochila",
        ],
        correcta: 0,
      },
      {
        q: "¿Cuál es la forma válida en HTML de anidar una sublista dentro de una lista?",
        opciones: [
          "Colocar la etiqueta <ul> u <ol> secundaria dentro del elemento <li> al que pertenece",
          "Colocar un <p> directamente como hijo de <ul> entre dos <li>",
          "Escribir <li start=\"2\"> sin usar ninguna etiqueta <ul> ni <ol>",
        ],
        correcta: 0,
      },
      {
        q: "¿Para qué sirve el atributo start=\"5\" en una etiqueta <ol>?",
        opciones: [
          "Hace que la numeración de la lista ordenada comience en el número 5 en lugar de 1",
          "Limita la lista a un máximo de 5 elementos <li>",
          "Repite la lista 5 veces en la pantalla",
        ],
        correcta: 0,
      },
    ],
  },
  {
    id: "html-9",
    curso: "html",
    orden: 9,
    modulo: 2,
    moduloTitulo: "Módulo 2 · Contenido y Elementos HTML",
    titulo: "Multimedia en HTML",
    dificultad: "Media",
    xp: 80,
    mision:
      "Crea tu primera cabina multimedia añadiendo un reproductor 'audio <audio>' y un reproductor 'video <video>'.",
    concepto:
      "<audio> y <video> reproducen medios nativos usando controls, poster, muted y loop (además de <source> y <track>), mientras que <iframe> incrusta páginas o reproductores externos.",
    dialogo: [
      {
        pose: "wave",
        texto:
          "HTML5 permite reproducir sonido y video de forma nativa con <audio> y <video>. Para que el usuario pueda dar play, pausar o ajustar el volumen, es indispensable incluir el atributo booleano controls.",
        codigo: "<audio controls loop src=\"https://www.w3schools.com/html/horse.mp3\"></audio>",
        nota: "Los atributos booleanos como controls, loop o muted se activan con solo estar presentes.",
      },
      {
        pose: "think",
        texto:
          "En <video> puedes definir poster=\"url\" para mostrar una imagen de portada antes de que el usuario pulse play, muted para silenciar el audio y loop para que se repita. Dentro también pueden usarse <source> (varios formatos como MP4/WebM) y <track> (subtítulos).",
        codigo: "<video controls width=\"300\" poster=\"https://placehold.co/300x170/1a1523/FFC700?text=Portada+Video\" muted loop src=\"https://www.w3schools.com/html/mov_bbb.mp4\"></video>",
        nota: "Los navegadores modernos bloquean autoplay con sonido; por eso los videos de fondo siempre llevan muted.",
      },
      {
        pose: "cheer",
        texto:
          "Cuando necesitas incrustar un recurso interactivo alojado en otra plataforma (como un reproductor de YouTube o un mapa interactivo), utilizas la etiqueta <iframe> indicando su src, width y height.",
        codigo: "<iframe width=\"300\" height=\"170\" src=\"https://www.openstreetmap.org/export/embed.html\" title=\"Mapa\"></iframe>",
        nota: "Usa los bloques 'audio <audio>', 'video <video>' e 'iframe <iframe>' en tu misión.",
      },
    ],
    ejemplo: "<h2>Zona Multimedia</h2>\n<audio controls src=\"https://www.w3schools.com/html/horse.mp3\"></audio>\n<br>\n<video controls width=\"300\" poster=\"https://placehold.co/300x170/FF6B35/ffffff?text=Play\" src=\"https://www.w3schools.com/html/mov_bbb.mp4\"></video>",
    codigoInicial: "<h1>Cine HTML</h1>",
    solucion: "<h1>Cine HTML</h1>\n<audio controls loop src=\"https://www.w3schools.com/html/horse.mp3\"></audio>\n<video controls width=\"300\" poster=\"https://placehold.co/300x170\" muted src=\"https://www.w3schools.com/html/mov_bbb.mp4\"></video>\n<iframe width=\"300\" height=\"170\" src=\"https://www.youtube.com/embed/dQw4w9WgXcQ\" title=\"video\"></iframe>",
    labLibre: [],
    boss: "Reto Boss de Rocket: Construye un Estudio de Transmisión Completo con título <h1>, contenedor <div>, un <audio> con loop activado, un <video> con poster y muted activado, un <iframe> externo y un párrafo <p> descriptivo.",
    bossCodigoRoto: "<video src=\"https://www.w3schools.com/html/mov_bbb.mp4\"></video>",
    bossChecklist: [
      "Título <h1> y contenedor <div> del estudio",
      "Audio <audio> con controls y casilla loop activada",
      "Video <video> con poster y casilla muted activada",
      "Iframe <iframe> externo y párrafo <p> descriptivo",
    ],
    pistas: [
      "En la Misión solo necesitas arrastrar 1 'audio <audio>' y 1 'video <video>'.",
      "En el Boss añade además un título <h1>, un 'contenedor <div>', un 'iframe <iframe>', un 'párrafo <p>' y verifica que loop (en audio) y muted + poster (en video) estén activos.",
    ],
    quiz: [
      {
        q: "¿Qué sucede si colocas una etiqueta <audio src=\"cancion.mp3\"></audio> sin el atributo controls ni autoplay?",
        opciones: [
          "El reproductor no muestra controles visibles en la página y el usuario no tiene botones para iniciar el sonido",
          "El navegador reproduce la canción al doble de velocidad automáticamente",
          "El archivo de audio se descarga como una imagen",
        ],
        correcta: 0,
      },
      {
        q: "¿Cuál es la función de las etiquetas <source> y <track> cuando se anidan dentro de un elemento <video>?",
        opciones: [
          "<source> ofrece archivos alternativos en distintos formatos (como MP4 o WebM) y <track> añade pistas de subtítulos o leyendas accesibles",
          "<source> define la imagen de portada y <track> cambia el tamaño del reproductor",
          "Ambas sirven únicamente para incrustar mapas de otros sitios web",
        ],
        correcta: 0,
      },
      {
        q: "¿Por qué los navegadores modernos suelen exigir el atributo muted cuando un <video> tiene autoplay?",
        opciones: [
          "Para evitar que las páginas reproduzcan sonido sorpresivo sin permiso del usuario al abrir una pestaña",
          "Porque el formato MP4 no soporta pistas de audio en HTML5",
          "Porque autoplay borra el atributo controls si no está presente muted",
        ],
        correcta: 0,
      },
    ],
  },

  // =====================================================================
  // MÓDULO 3: ORGANIZACIÓN Y ESTRUCTURA SEMÁNTICA
  // =====================================================================
  {
    id: "html-10",
    curso: "html",
    orden: 10,
    modulo: 3,
    moduloTitulo: "Módulo 3 · Organización y Estructura Semántica",
    titulo: "Contenedores HTML: div y span",
    dificultad: "Media",
    xp: 80,
    mision:
      "Practica la diferencia entre bloque y en línea colocando un 'contenedor <div>' y un bloque 'en línea <span>'.",
    concepto:
      "<div> es un contenedor genérico de bloque (inicia en línea nueva y ocupa todo el ancho disponible), mientras que <span> es un contenedor genérico en línea.",
    dialogo: [
      {
        pose: "wave",
        texto:
          "¡Bienvenido al Módulo 3! En HTML los elementos se comportan de dos formas en la pantalla: como elementos de BLOQUE (empiezan en un renglón nuevo y ocupan todo el ancho) o como elementos EN LÍNEA (fluyen dentro del mismo renglón).",
        codigo: "<div id=\"caja-uno\">\n  <h2>Bloque 1 (div)</h2>\n</div>\n<div id=\"caja-dos\">\n  <h2>Bloque 2 (div)</h2>\n</div>",
        nota: "Cada <div> empuja al siguiente hacia abajo porque es un contenedor de bloque.",
      },
      {
        pose: "think",
        texto:
          "Cuando necesitas agrupar varios títulos, párrafos o imágenes en una caja contenedora usas <div>. En cambio, cuando solo quieres envolver o identificar una palabra o dato corto sin romper el renglón, usas <span>.",
        codigo: "<div id=\"perfil\">\n  <h2>Jugador: Alex</h2>\n  <span id=\"rango\">Rango: Maestro HTML</span>\n</div>",
        nota: "<span> solo mide lo que mide su texto adentro.",
      },
      {
        pose: "cheer",
        texto:
          "También puedes anidar un <div> dentro de otro <div> padre (por ejemplo, un tablero que contiene dos tarjetas hijas), cuidando siempre que cada id sea único en toda la página.",
        codigo: "<div id=\"tablero\">\n  <div id=\"zona-a\"><span id=\"pts-a\">100 pts</span></div>\n  <div id=\"zona-b\"><span id=\"pts-b\">200 pts</span></div>\n</div>",
        nota: "Usa 'contenedor <div>' y 'en línea <span>' desde '★ Lección'.",
      },
    ],
    ejemplo: "<div id=\"caja-principal\">\n  <h2>Panel de jugador</h2>\n  <div id=\"subcaja\">\n    <p>Rango actual:</p>\n    <span id=\"rango\">Constructor HTML</span>\n  </div>\n</div>",
    codigoInicial: "<p>Agrupa tu contenido en contenedores div y span</p>",
    solucion: "<div id=\"tablero\">\n  <div id=\"perfil\">\n    <h2>Buba</h2>\n    <span id=\"rol\">Obrero HTML</span>\n  </div>\n  <div id=\"stats\">\n    <p>Nivel 10</p>\n    <span id=\"xp\">800 XP</span>\n  </div>\n</div>",
    labLibre: [],
    boss: "Reto Boss de Rocket: Construye un Tablero de 3 Tarjetas Anidadas usando al menos 4 bloques 'contenedor <div>' (1 contenedor padre y 3 tarjetas hijas), al menos 3 etiquetas 'en línea <span>', títulos <h2>, párrafos <p>, formato <strong>/<mark> y un separador <hr>.",
    bossCodigoRoto: "<div id=\"caja\"><span>Amplía este tablero a 4 divs y 3 spans</span></div>",
    bossChecklist: [
      "Al menos 4 contenedores <div> (1 padre y 3 tarjetas)",
      "Al menos 3 elementos <span> en línea",
      "Encabezados <h2>, párrafos <p> y separador <hr>",
      "Texto resaltado con <strong> o <mark>",
    ],
    pistas: [
      "En la Misión solo necesitas 1 'contenedor <div>' y 1 'en línea <span>'.",
      "En el Boss usa 4 bloques 'contenedor <div>', 3 bloques 'en línea <span>', títulos h2, párrafos <p>, un 'formato <...>' y una línea <hr>.",
    ],
    quiz: [
      {
        q: "¿Cuál es la diferencia técnica entre un elemento de bloque como <div> y un elemento en línea como <span>?",
        opciones: [
          "<div> inicia en una nueva línea y ocupa todo el ancho disponible, mientras que <span> solo ocupa el espacio de su contenido sin romper la línea",
          "<span> crea un salto de página automático y <div> solo puede contener números",
          "<div> es una etiqueta semántica para menús y <span> es exclusiva para imágenes",
        ],
        correcta: 0,
      },
      {
        q: "Si colocas dos elementos <div id=\"caja\">Uno</div> y <div id=\"caja\">Dos</div> en el mismo documento HTML, ¿qué regla estás violando?",
        opciones: [
          "La unicidad del atributo id: no puede haber dos elementos con el mismo valor de id en un mismo documento",
          "La regla que prohíbe poner más de un <div> por página web",
          "La regla que obliga a que <div> sea un elemento vacío sin cierre",
        ],
        correcta: 0,
      },
      {
        q: "¿Cuándo es apropiado utilizar un contenedor <div> en lugar de una etiqueta semántica?",
        opciones: [
          "Cuando necesitas agrupar elementos con fines de diseño o estructura genérica y ninguna etiqueta semántica describe esa agrupación",
          "Siempre que quieras escribir el título principal de la página en lugar de <h1>",
          "Para sustituir la etiqueta <head> al inicio del documento",
        ],
        correcta: 0,
      },
    ],
  },
  {
    id: "html-11",
    curso: "html",
    orden: 11,
    modulo: 3,
    moduloTitulo: "Módulo 3 · Organización y Estructura Semántica",
    titulo: "HTML semántico",
    dificultad: "Media",
    xp: 90,
    mision:
      "Construye el esqueleto básico de una página usando tres bloques 'sección <...>': <header>, <main> y <footer>, con un título <h1>.",
    concepto:
      "La semántica HTML utiliza etiquetas con significado propio (<header>, <nav>, <main>, <section>, <footer>) en lugar de contenedores genéricos <div>.",
    dialogo: [
      {
        pose: "wave",
        texto:
          "Si armas toda tu web solo con <div>, el navegador ve puras cajas mudas sin saber cuál es el menú y cuál es el contenido principal. ¡El HTML semántico usa etiquetas cuyo nombre dice exactamente qué función cumplen!",
        codigo: "<header>\n  <h1>Portal Espacial</h1>\n</header>\n<nav>\n  <a href=\"#misiones\">Misiones</a>\n</nav>",
        nota: "<header> representa la cabecera introductoria y <nav> agrupa los enlaces de navegación principal.",
      },
      {
        pose: "think",
        texto:
          "El corazón de la página va en <main> (solo debe haber un <main> visible por documento). Dentro de <main>, dividimos los temas en bloques <section>, cada uno con su propio encabezado <h2>.",
        codigo: "<main>\n  <section>\n    <h2>Exploración Lunar</h2>\n    <p>Detalles de la misión.</p>\n  </section>\n</main>\n<footer>\n  <p>© 2026 Agencia Web</p>\n</footer>",
        nota: "<footer> cierra la página o sección con información de derechos, autoría o enlaces finales.",
      },
    ],
    ejemplo: "<header><h1>Portal Espacial</h1></header>\n<nav><a href=\"#misiones\">Misiones</a></nav>\n<main>\n  <section id=\"misiones\"><h2>Próximo lanzamiento</h2><p>Rumbo a Marte.</p></section>\n</main>\n<footer><p>Hecho con HTML semántico</p></footer>",
    codigoInicial: "<header><h1>Mi sitio semántico</h1></header>",
    solucion: "<header><h1>Mi Web</h1></header>\n<nav><a href=\"#inicio\">Inicio</a></nav>\n<main><section><h2>Contenido</h2><p>Texto principal</p></section></main>\n<footer><p>Pie de página</p></footer>",
    labLibre: [],
    boss: "Reto Boss de Rocket: Construye una Arquitectura Semántica de 6 Regiones: <header>, <nav> (con al menos 2 enlaces <a>), <main> (con al menos 2 secciones <section> que incluyan <h1>, <h2>, <p> y una lista <ul>/<ol>) y <footer>.",
    bossCodigoRoto: "<div><h1>Transforma este div en arquitectura semántica completa</h1></div>",
    bossChecklist: [
      "Las 4 regiones: <header>, <nav>, <main> y <footer>",
      "Al menos 2 enlaces <a> dentro de <nav>",
      "Al menos 2 secciones <section> dentro de <main>",
      "Encabezados <h1>, <h2>, párrafo <p> y una lista (<ul> u <ol>)",
    ],
    pistas: [
      "En la Misión solo necesitas <header>, <main>, <footer> y un <h1>.",
      "En el Boss añade <nav> con 2 enlaces <a>, mete 2 bloques 'sección <section>' dentro de <main>, e incluye <h1>, <h2>, <p> y una 'lista <ul/ol>'.",
    ],
    quiz: [
      {
        q: "¿Qué beneficio real aporta usar <header>, <nav>, <main> y <footer> frente a usar únicamente <div id=\"header\">, <div id=\"nav\">...?",
        opciones: [
          "Permite a los lectores de pantalla saltar directamente al contenido principal o al menú, y ayuda a los buscadores a indexar mejor la jerarquía del sitio",
          "Hace que el archivo HTML no necesite etiquetas de cierre",
          "Aplica automáticamente una plantilla de colores sin usar CSS",
        ],
        correcta: 0,
      },
      {
        q: "¿Cuál es la diferencia entre las etiquetas <head> y <header>?",
        opciones: [
          "<head> contiene metadatos invisibles para el navegador, mientras que <header> es un contenedor visible para el encabezado o introducción de la página",
          "<header> va antes de <html> y <head> va dentro de <body>",
          "Son dos nombres distintos para la misma etiqueta",
        ],
        correcta: 0,
      },
      {
        q: "Según el estándar HTML, ¿qué regla aplica sobre el elemento <main> en un documento?",
        opciones: [
          "Solo debe existir un elemento <main> visible por página y debe contener el contenido central único de ese documento",
          "Debe colocarse un <main> dentro de cada enlace <a> del menú",
          "<main> solo sirve para envolver las etiquetas <meta> y <title>",
        ],
        correcta: 0,
      },
    ],
  },
  {
    id: "html-12",
    curso: "html",
    orden: 12,
    modulo: 3,
    moduloTitulo: "Módulo 3 · Organización y Estructura Semántica",
    titulo: "Elementos semánticos adicionales",
    dificultad: "Boss",
    xp: 120,
    mision:
      "Crea un artículo <article> que contenga una 'figura <figure>' (imagen con <figcaption>) y una 'fecha <time>'.",
    concepto:
      "<article> encierra contenido autónomo, <aside> contenido complementario, <figure>/<figcaption> ilustraciones con leyenda, <details>/<summary> acordeones nativos, <time> fechas y <address> contacto.",
    dialogo: [
      {
        pose: "wave",
        texto:
          "Además de las grandes zonas de la página, HTML5 tiene etiquetas semánticas especializadas. <article> se usa para cualquier pieza que tenga sentido por sí sola (una noticia, un post de blog, un comentario), mientras que <aside> es para contenido lateral o secundario relacionado.",
        codigo: "<article>\n  <h2>Nuevo cohete reutilizable</h2>\n  <p>Aterrizó con éxito.</p>\n</article>\n<aside>\n  <p>Nota relacionada: clima espacial.</p>\n</aside>",
        nota: "Si puedes tomar ese bloque y publicarlo solo en otro sitio sin que pierda sentido, es un <article>.",
      },
      {
        pose: "think",
        texto:
          "Cuando una imagen necesita un pie de foto explicativo, los unimos dentro de <figure> con <figcaption>. Y si quieres crear un bloque interactivo que se abra y cierre al hacer clic sin una sola línea de JavaScript, usas <details> con <summary>.",
        codigo: "<figure>\n  <img src=\"https://placehold.co/260x120\" alt=\"Prototipo lunar\" />\n  <figcaption>Figura 1: Prototipo en pruebas.</figcaption>\n</figure>\n<details>\n  <summary>Ver datos técnicos</summary>\n  <p>Peso: 12 toneladas.</p>\n</details>",
        nota: "¡Haz clic en 'Ver datos técnicos' en la vista previa para ver cómo <details> se despliega solo!",
      },
      {
        pose: "cheer",
        texto:
          "Finalmente, <time datetime=\"2026-11-13\"> permite que buscadores y calendarios entiendan fechas exactas, y <address> indica la información de contacto del autor del artículo o documento.",
        codigo: "<p><time datetime=\"2026-11-13\">13 de noviembre de 2026</time></p>\n<address>Por Redacción BlockWeb · prensa@blockweb.dev</address>",
        nota: "Todos estos bloques te esperan listos en '★ Lección'.",
      },
    ],
    ejemplo: "<article>\n  <h2>Nuevo récord mundial</h2>\n  <p><time datetime=\"2026-11-13\">13 de noviembre</time></p>\n  <figure>\n    <img src=\"https://placehold.co/300x140\" alt=\"Trofeo\" />\n    <figcaption>Trofeo del torneo 2026</figcaption>\n  </figure>\n  <details><summary>Ver detalles</summary><p>Se lograron 9,999 puntos.</p></details>\n  <address>Por Buba · redaccion@blockweb.dev</address>\n</article>",
    codigoInicial: "<article><h2>Titular de la noticia</h2></article>",
    solucion: "<main><article><h2>Noticia</h2><p><time datetime=\"2026-11-13\">Hoy</time></p><figure><img src=\"https://placehold.co/300x150\" alt=\"Foto\" /><figcaption>Pie</figcaption></figure><details><summary>Más</summary><p>Detalle</p></details><address>Autor</address></article><aside><p>Relacionado</p></aside></main>",
    labLibre: [],
    boss: "Reto Boss de Rocket: Publica un Reportaje Editorial Completo con <header>, <main>, <article>, <aside> y <footer>, que incluya una <figure> con <figcaption>, al menos 2 bloques interactivos <details>/<summary>, fecha <time>, autor <address> y formato <strong> o <mark>.",
    bossCodigoRoto: "<div><h2>Noticia sin etiquetas semánticas</h2></div>",
    bossChecklist: [
      "Regiones <header>, <main>, <article>, <aside> y <footer>",
      "<figure> con <img> y <figcaption>",
      "Al menos 2 bloques desplegables <details>/<summary>",
      "Fecha <time>, autor <address> y formato <strong>/<mark>",
    ],
    pistas: [
      "En la Misión solo necesitas <article>, 'figura <figure>' y 'fecha <time>'.",
      "En el Boss construye las 5 regiones (<header>, <main>, <article>, <aside>, <footer>), pon 2 bloques 'desplegable <details>', 'figura <figure>', 'fecha <time>', 'autor <address>' y 'formato <...>'.",
    ],
    quiz: [
      {
        q: "¿Cuándo debes elegir <article> en lugar de <section>?",
        opciones: [
          "Cuando el contenido es independiente y autocontenido (como una noticia, entrada de blog o ficha que podría distribuirse por separado)",
          "Únicamente cuando el bloque contiene enlaces de navegación",
          "Cuando quieres que el texto aparezca oculto hasta hacer clic",
        ],
        correcta: 0,
      },
      {
        q: "¿Para qué sirve el atributo datetime dentro de la etiqueta <time datetime=\"2026-11-13\">13 de noviembre</time>?",
        opciones: [
          "Entrega la fecha u hora en un formato estándar legible por máquinas (buscadores y calendarios) aunque el texto visible esté escrito en lenguaje natural",
          "Cambia automáticamente la hora del reloj de la computadora del usuario",
          "Convierte el texto en un cronómetro regresivo",
        ],
        correcta: 0,
      },
      {
        q: "¿Qué función cumple la etiqueta <summary> dentro de un elemento <details>?",
        opciones: [
          "Define el título o encabezado visible en el que el usuario hace clic para abrir o cerrar el contenido desplegable",
          "Genera un pie de foto debajo de una imagen dentro de <figure>",
          "Muestra la dirección postal del autor del sitio web",
        ],
        correcta: 0,
      },
    ],
  },
  {
    id: "html-13",
    curso: "html",
    orden: 13,
    modulo: 3,
    moduloTitulo: "Módulo 3 · Organización y Estructura Semántica",
    titulo: "Tablas HTML",
    dificultad: "Boss",
    xp: 120,
    mision:
      "Crea tu primera tabla con <caption>, <thead> y <tbody> acompañada de un título <h1>.",
    concepto:
      "<table> organiza datos tabulares en filas (<tr>), celdas de encabezado (<th>) y celdas de datos (<td>), agrupadas semánticamente en <thead>, <tbody> y <tfoot>.",
    dialogo: [
      {
        pose: "wave",
        texto:
          "Las tablas en HTML existen para mostrar datos en filas y columnas (estadísticas, horarios, comparativas de precios). Todo vive dentro de <table> y su título descriptivo se coloca en <caption>.",
        codigo: "<table>\n  <caption>Clasificación</caption>\n  <thead>\n    <tr><th scope=\"col\">Equipo</th><th scope=\"col\">Puntos</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>Halcones</td><td>42</td></tr>\n  </tbody>\n</table>",
        nota: "<tr> crea una fila (Table Row), <th> una celda de encabezado (Table Header) y <td> un dato (Table Data).",
      },
      {
        pose: "think",
        texto:
          "Para que una tabla sea profesional y accesible, dividimos sus filas en tres bloques: <thead> (encabezados de columna), <tbody> (filas de datos) y <tfoot> (fila final de totales o resumen). Además, scope=\"col\" en <th> indica a los lectores de pantalla que ese encabezado nombra a toda la columna.",
        codigo: "<table>\n  <caption>Resumen</caption>\n  <thead><tr><th scope=\"col\">Mes</th><th scope=\"col\">Ventas</th></tr></thead>\n  <tbody>\n    <tr><td>Enero</td><td>120</td></tr>\n    <tr><th colspan=\"2\">Meta superada</th></tr>\n  </tbody>\n  <tfoot><tr><td colspan=\"2\">Total: 120</td></tr></tfoot>\n</table>",
        nota: "colspan=\"2\" fusiona 2 columnas horizontalmente; rowspan fusiona filas verticalmente.",
      },
      {
        pose: "celebrate",
        texto:
          "¡En el Boss Final de esta lección completarás la Evaluación del Módulo 3! Construirás una Página de Noticias semántica (<header>, <main>, <article>, <footer>) acompañada de tu tabla de resultados.",
        codigo: "<header><h1>Diario Deportivo</h1></header>\n<main>\n  <article><h2>Final del Torneo</h2></article>\n</main>\n<footer><p>Edición 2026</p></footer>",
        nota: "En la Misión basta con usar 'tabla pro <table>'; en el Boss la integrarás en una página semántica.",
      },
    ],
    ejemplo: "<table>\n  <caption>Tabla de posiciones</caption>\n  <thead><tr><th scope=\"col\">Equipo</th><th scope=\"col\">Puntos</th></tr></thead>\n  <tbody>\n    <tr><td>Tigres HTML</td><td>98</td></tr>\n    <tr><th colspan=\"2\">Clasificados</th></tr>\n  </tbody>\n  <tfoot><tr><td colspan=\"2\">Temporada 2026</td></tr></tfoot>\n</table>",
    codigoInicial: "<h1>Resultados del Torneo</h1>",
    solucion: "<header><h1>Noticias del Torneo</h1></header>\n<main><article><h2>Resultados</h2><table><caption>Marcador</caption><thead><tr><th scope=\"col\">Nombre</th><th scope=\"col\">Puntos</th></tr></thead><tbody><tr><td>Alex</td><td>100</td></tr><tr><th colspan=\"2\">Final</th></tr></tbody><tfoot><tr><td colspan=\"2\">Fin</td></tr></tfoot></table></article></main>\n<footer><p>Pie</p></footer>",
    labLibre: [],
    boss: "EVALUACIÓN MÓDULO 3 — Construye un Portal de Estadísticas completo con <header>, <main>, <article>, <aside> y <footer>, una 'tabla pro <table>' (con <caption>, <thead>, <tbody>, colspan y <tfoot>), una segunda tabla (o <figure> comparativa), más <time> y <address>.",
    bossCodigoRoto: "<table><tr><td>Tabla sin thead, caption ni estructura semántica</td></tr></table>",
    bossChecklist: [
      "Maqueta semántica (<header>, <main>, <article>, <aside>, <footer>)",
      "Tabla pro con <caption>, <thead>, <tbody>, colspan y <tfoot>",
      "Una segunda tabla <table> o una <figure> comparativa",
      "Fecha del reporte <time> y autor <address>",
    ],
    pistas: [
      "En la Misión solo necesitas un título <h1> y una tabla.",
      "En el Boss arma las 5 regiones (<header>, <main>, <article>, <aside>, <footer>), añade 'tabla pro <table>', otra 'tabla <table>' (o 'figura <figure>'), 'fecha <time>' y 'autor <address>'.",
    ],
    quiz: [
      {
        q: "¿Cuál es la diferencia entre las celdas <th> y <td> dentro de una fila <tr>?",
        opciones: [
          "<th> define una celda de encabezado (de columna o fila) con valor semántico, mientras que <td> contiene una celda de dato regular",
          "<th> crea una fila completa y <td> crea una tabla nueva",
          "<td> solo puede usarse dentro de <thead> y <th> solo dentro de <tfoot>",
        ],
        correcta: 0,
      },
      {
        q: "¿Cuál es la diferencia entre los atributos colspan=\"3\" y rowspan=\"3\" en una celda de tabla?",
        opciones: [
          "colspan hace que la celda se extienda horizontalmente ocupando 3 columnas, mientras que rowspan la extiende verticalmente ocupando 3 filas",
          "colspan divide la tabla en 3 tablas pequeñas y rowspan borra 3 filas",
          "Ambos hacen exactamente lo mismo pero en distintos navegadores",
        ],
        correcta: 0,
      },
      {
        q: "¿Por qué nunca se deben usar tablas <table> para maquetar el diseño general de una página web (como menús y barras laterales)?",
        opciones: [
          "Porque las tablas tienen semántica exclusiva para datos tabulares; usarlas para maquetar confunde a los lectores de pantalla y rompe la adaptabilidad móvil",
          "Porque las etiquetas <table> no permiten colocar texto adentro",
          "Porque un documento HTML solo soporta un máximo de 4 celdas",
        ],
        correcta: 0,
      },
    ],
  },

  // =====================================================================
  // MÓDULO 4: FORMULARIOS Y ELEMENTOS INTERACTIVOS
  // =====================================================================
  {
    id: "html-14",
    curso: "html",
    orden: 14,
    modulo: 4,
    moduloTitulo: "Módulo 4 · Formularios y Elementos Interactivos",
    titulo: "Introducción a los formularios",
    dificultad: "Media",
    xp: 90,
    mision:
      "Crea un formulario usando el bloque 'formulario <form>' con su atributo action, método POST o GET, y mete un bloque 'campo <input>' dentro.",
    concepto:
      "El elemento <form> recolecta datos interactivos del usuario y los envía a la ruta indicada en action utilizando el método HTTP definido en method (GET o POST).",
    dialogo: [
      {
        pose: "wave",
        texto:
          "¡Bienvenido al Módulo 4! Los formularios permiten que el usuario interactúe enviando información: búsquedas, inicios de sesión, registros o comentarios. Todo formulario se envuelve en la etiqueta <form>.",
        codigo: "<form id=\"buscador\" action=\"/buscar\" method=\"GET\">\n  <label for=\"tema\">Buscar curso:</label>\n  <input id=\"tema\" name=\"tema\" type=\"text\" placeholder=\"Ej: HTML\" />\n  <button type=\"submit\">Buscar</button>\n</form>",
        nota: "action=\"/buscar\" indica a qué dirección del servidor se enviarán los datos cuando se pulse el botón submit.",
      },
      {
        pose: "think",
        texto:
          "El atributo method define cómo viajan los datos: con GET los datos se pegan en la URL (ej: /buscar?tema=HTML), ideal para buscadores y filtros. Con POST los datos viajan ocultos en el cuerpo de la petición, indispensable para contraseñas, registros o envíos privados.",
        codigo: "<form id=\"acceso\" action=\"/login\" method=\"POST\">\n  <label for=\"clave\">Contraseña:</label>\n  <input id=\"clave\" name=\"clave\" type=\"password\" required />\n  <button type=\"submit\">Entrar</button>\n</form>",
        nota: "Jamás uses method=\"GET\" para enviar contraseñas o datos sensibles, porque quedarían expuestos en la barra de direcciones.",
      },
    ],
    ejemplo: "<form id=\"buscador\" action=\"/buscar\" method=\"GET\">\n  <label for=\"q\">Buscar tema:</label>\n  <input id=\"q\" name=\"q\" type=\"text\" placeholder=\"Ej: tablas\" />\n  <button type=\"submit\">Buscar</button>\n</form>",
    codigoInicial: "<h1>Mi primer formulario</h1>",
    solucion: "<form id=\"buscador\" action=\"/buscar\" method=\"GET\">\n  <label for=\"q\">Buscar</label>\n  <input id=\"q\" name=\"q\" type=\"text\" required />\n  <button type=\"submit\">Buscar</button>\n</form>\n<form id=\"contacto\" action=\"/guardar\" method=\"POST\">\n  <label for=\"nombre\">Nombre</label>\n  <input id=\"nombre\" name=\"nombre\" type=\"text\" required />\n  <button type=\"submit\">Enviar</button>\n</form>",
    labLibre: [],
    boss: "Reto Boss de Rocket: Construye dentro de <header> y <main> (con un título <h1>) dos formularios distintos en la misma página: un buscador con method='GET' y un formulario de envío con method='POST' (ambos con action definido), sumando al menos 3 campos <input> en total.",
    bossCodigoRoto: "<input id=\"suelto\" type=\"text\" placeholder=\"Campo fuera de form\" />",
    bossChecklist: [
      "Secciones <header> y <main> con título <h1>",
      "2 formularios <form> separados (uno GET y otro POST)",
      "Atributo action definido en ambos formularios",
      "Al menos 3 campos <input> con <label for>",
    ],
    pistas: [
      "En la Misión necesitas 1 'formulario <form>' con un 'campo <input>' dentro.",
      "En el Boss añade <header>, <main>, <h1> y pon 2 bloques 'formulario <form>' (uno en GET y otro en POST) con al menos 3 bloques 'campo <input>' repartidos adentro.",
    ],
    quiz: [
      {
        q: "¿Qué ocurre cuando un formulario con action=\"/catalogo\" y method=\"GET\" se envía con un campo name=\"categoria\" y valor \"juegos\"?",
        opciones: [
          "El navegador navega a /catalogo?categoria=juegos mostrando los pares nombre=valor en la URL",
          "Los datos se cifran y se ocultan sin modificar la URL",
          "El formulario borra todos los archivos del servidor",
        ],
        correcta: 0,
      },
      {
        q: "¿Por qué un formulario de registro o inicio de sesión debe usar siempre method=\"POST\" en lugar de method=\"GET\"?",
        opciones: [
          "Porque POST envía los datos en el cuerpo de la petición HTTP sin exponer contraseñas ni datos privados en la URL ni en el historial del navegador",
          "Porque el método GET no permite usar etiquetas <label>",
          "Porque POST funciona sin necesidad de tener un botón de envío",
        ],
        correcta: 0,
      },
      {
        q: "¿Qué hace un <button type=\"submit\"> cuando está colocado dentro de un elemento <form>?",
        opciones: [
          "Dispara la validación del formulario y envía los datos hacia la ruta definida en el atributo action",
          "Borra todos los campos escritos por el usuario sin enviarlos",
          "Abre una pestaña nueva en blanco",
        ],
        correcta: 0,
      },
    ],
  },
  {
    id: "html-15",
    curso: "html",
    orden: 15,
    modulo: 4,
    moduloTitulo: "Módulo 4 · Formularios y Elementos Interactivos",
    titulo: "Campos de entrada (input y label)",
    dificultad: "Media",
    xp: 90,
    mision:
      "Crea un formulario <form> y mete dentro al menos 2 bloques 'campo <input>' (por ejemplo text y email).",
    concepto:
      "El elemento <input> adapta su interfaz y teclado móvil según su atributo type, usa name como clave de envío y se vincula a <label> mediante for=\"id\".",
    dialogo: [
      {
        pose: "wave",
        texto:
          "El elemento <input> cambia por completo según su atributo type: text (texto), password (oculta caracteres), email (valida formato de correo @), number (solo números), date (selector de fecha), time, tel, url, range (barra deslizante), file, checkbox o radio.",
        codigo: "<label for=\"correo\">Correo electrónico:</label>\n<input id=\"correo\" name=\"correo\" type=\"email\" placeholder=\"ejemplo@correo.com\" required />",
        nota: "En celulares, type=\"email\" muestra la tecla @ y type=\"tel\" abre el teclado numérico automáticamente.",
      },
      {
        pose: "think",
        texto:
          "Es fundamental no confundir id, name y placeholder: id conecta el campo con <label for=\"id\">; name es el nombre de la variable que recibe el servidor al enviar; y placeholder es solo una pista gris temporal que desaparece al escribir.",
        codigo: "<label for=\"nacimiento\">Fecha de nacimiento:</label>\n<input id=\"nacimiento\" name=\"fecha_nac\" type=\"date\" />\n<br>\n<label for=\"energia\">Nivel de energía:</label>\n<input id=\"energia\" name=\"energia\" type=\"range\" />",
        nota: "Importante: el placeholder NUNCA reemplaza a la etiqueta <label>, porque al empezar a escribir el placeholder desaparece.",
      },
    ],
    ejemplo: "<form id=\"ficha\" method=\"POST\">\n  <label for=\"u\">Usuario</label>\n  <input id=\"u\" name=\"u\" type=\"text\" placeholder=\"Alex\" required />\n  <label for=\"c\">Clave</label>\n  <input id=\"c\" name=\"c\" type=\"password\" required />\n  <label for=\"f\">Fecha</label>\n  <input id=\"f\" name=\"f\" type=\"date\" />\n  <label for=\"r\">Volumen</label>\n  <input id=\"r\" name=\"r\" type=\"range\" />\n  <button type=\"submit\">Listo</button>\n</form>",
    codigoInicial: "<form id=\"f\" action=\"/enviar\" method=\"POST\"></form>",
    solucion: "<form id=\"f\" action=\"/enviar\" method=\"POST\">\n  <label for=\"n\">Nombre</label><input id=\"n\" name=\"n\" type=\"text\" required />\n  <label for=\"e\">Email</label><input id=\"e\" name=\"e\" type=\"email\" required />\n  <label for=\"p\">Clave</label><input id=\"p\" name=\"p\" type=\"password\" required />\n  <label for=\"d\">Fecha</label><input id=\"d\" name=\"d\" type=\"date\" />\n  <label for=\"t\">Teléfono</label><input id=\"t\" name=\"t\" type=\"tel\" />\n  <button type=\"submit\">Enviar</button>\n</form>",
    labLibre: [],
    boss: "Reto Boss de Rocket: Construye una Ficha de Inscripción Multitipo dentro de <form> con al menos 6 campos <input> que cubran: type='text', type='email', type='password', un campo numérico (number o range), uno de fecha/hora (date o time) y un sexto control a tu elección.",
    bossCodigoRoto: "<form id=\"f\" action=\"/enviar\" method=\"POST\"><input id=\"c1\" type=\"text\" /></form>",
    bossChecklist: [
      "Formulario <form> con <label for> y atributo name",
      "Campos type=\"text\", type=\"email\" y type=\"password\"",
      "Un campo numérico (number/range) y uno de fecha/hora (date/time)",
      "Mínimo 6 campos <input> en total",
    ],
    pistas: [
      "En la Misión solo necesitas 2 bloques 'campo <input>' dentro del formulario.",
      "En el Boss añade 6 campos <input> cambiando el desplegable 'type' para incluir text, email, password, number (o range), date (o time) y uno más.",
    ],
    quiz: [
      {
        q: "¿Qué sucede si un elemento <input> dentro de un formulario NO tiene el atributo name?",
        opciones: [
          "Su valor no se incluye en los datos enviados al servidor cuando se procesa el formulario",
          "El usuario no puede hacer clic ni escribir dentro del campo",
          "El navegador convierte automáticamente el input en un botón",
        ],
        correcta: 0,
      },
      {
        q: "¿Por qué usar únicamente placeholder=\"Tu correo\" sin una etiqueta <label> es un error de usabilidad y accesibilidad?",
        opciones: [
          "Porque el placeholder desaparece en cuanto el usuario escribe y muchos lectores de pantalla no lo consideran un sustituto válido del <label>",
          "Porque el atributo placeholder solo funciona en campos type=\"password\"",
          "Porque placeholder envía el texto de ejemplo como contraseña al servidor",
        ],
        correcta: 0,
      },
      {
        q: "¿Qué ventaja ofrece vinculación explícita <label for=\"telefono\">Teléfono</label> con <input id=\"telefono\" type=\"tel\">?",
        opciones: [
          "Al hacer clic o tocar sobre el texto 'Teléfono', el navegador enfoca automáticamente el campo de entrada y los lectores de pantalla anuncian su etiqueta",
          "Obliga a que el teléfono tenga exactamente 10 dígitos sin usar pattern",
          "Oculta el campo de entrada hasta que se envíe el formulario",
        ],
        correcta: 0,
      },
    ],
  },
  {
    id: "html-16",
    curso: "html",
    orden: 16,
    modulo: 4,
    moduloTitulo: "Módulo 4 · Formularios y Elementos Interactivos",
    titulo: "Controles de formularios",
    dificultad: "Dificil",
    xp: 100,
    mision:
      "Agrupa controles usando un bloque 'grupo <fieldset>' (con su <legend>), un 'desplegable <select>' y un 'área <textarea>'.",
    concepto:
      "<fieldset> y <legend> agrupan controles relacionados semánticamente; <select> y <option> (con <optgroup>) crean menús desplegables y <textarea> permite texto multilínea.",
    dialogo: [
      {
        pose: "wave",
        texto:
          "Cuando un formulario pide varios tipos de datos (por ejemplo, datos personales por un lado y preferencias por otro), los agrupamos con <fieldset>. Su primer hijo es <legend>, que coloca el título del grupo justo en el marco.",
        codigo: "<fieldset>\n  <legend>Configuración del personaje</legend>\n  <label for=\"clase\">Elige tu rol:</label>\n  <select id=\"clase\">\n    <option>Arquero</option>\n    <option>Mago</option>\n  </select>\n</fieldset>",
        nota: "Los lectores de pantalla leen el <legend> antes de cada control del <fieldset> para dar contexto.",
      },
      {
        pose: "think",
        texto:
          "Para elegir entre muchas opciones usamos <select> con etiquetas <option> adentro (y <optgroup label=\"Categoría\"> si queremos agrupar opciones por secciones). Y para mensajes largos de varios renglones usamos <textarea rows=\"3\"></textarea>.",
        codigo: "<fieldset>\n  <legend>Comentarios</legend>\n  <label for=\"bio\">Tu historia:</label>\n  <textarea id=\"bio\" rows=\"3\" placeholder=\"Escribe varios renglones...\"></textarea>\n</fieldset>",
        nota: "A diferencia de <input>, <textarea> sí tiene etiqueta de cierre </textarea>.",
      },
    ],
    ejemplo: "<form id=\"clan\" method=\"POST\">\n  <fieldset>\n    <legend>Ingreso al clan</legend>\n    <label for=\"pais\">Región</label>\n    <select id=\"pais\"><option>América</option><option>Europa</option></select>\n    <label for=\"msg\">¿Por qué quieres unirte?</label>\n    <textarea id=\"msg\" rows=\"3\" placeholder=\"Cuéntanos...\"></textarea>\n  </fieldset>\n  <button type=\"submit\">Enviar solicitud</button>\n</form>",
    codigoInicial: "<form id=\"f\" action=\"/enviar\" method=\"POST\"></form>",
    solucion: "<form id=\"f\" action=\"/enviar\" method=\"POST\">\n  <fieldset><legend>Datos</legend><label for=\"lvl\">Nivel</label><select id=\"lvl\"><option>Novato</option><option>Pro</option></select></fieldset>\n  <fieldset><legend>Mensaje</legend><label for=\"bio\">Bio</label><textarea id=\"bio\" rows=\"3\"></textarea><label><input id=\"acepto\" type=\"checkbox\" required /> Acepto</label></fieldset>\n  <button type=\"submit\">Enviar</button>\n</form>",
    labLibre: [],
    boss: "Reto Boss de Rocket: Construye una Encuesta Compleja con título <h1> y un <form> dividido en al menos 2 bloques 'grupo <fieldset>' (cada uno con su <legend>), al menos 2 listas desplegables <select>, un <textarea> y una 'casilla <checkbox>'.",
    bossCodigoRoto: "<form id=\"f\" action=\"/enviar\" method=\"POST\"><textarea id=\"bio\"></textarea></form>",
    bossChecklist: [
      "Título <h1> y contenedor <form>",
      "Al menos 2 grupos <fieldset> con su <legend>",
      "Al menos 2 desplegables <select> con opciones <option>",
      "Área <textarea> y casilla <checkbox>",
    ],
    pistas: [
      "En la Misión usa 1 'grupo <fieldset>', 1 'desplegable <select>' y 1 'área <textarea>'.",
      "En el Boss añade un título <h1>, un <form>, un segundo 'grupo <fieldset>', un segundo 'desplegable <select>' y una 'casilla <checkbox>'.",
    ],
    quiz: [
      {
        q: "¿Por qué <textarea> tiene etiqueta de apertura y cierre (<textarea>...</textarea>) mientras que <input> es un elemento vacío?",
        opciones: [
          "Porque <textarea> fue diseñado para contener bloques de texto de múltiples líneas en su interior, mientras que <input> es un control de una sola línea cuyo valor va en un atributo",
          "Porque <textarea> puede contener imágenes <img> y tablas <table> adentro",
          "Porque <input> no funciona dentro de <fieldset>",
        ],
        correcta: 0,
      },
      {
        q: "¿Cuál es la relación entre <select>, <optgroup> y <option>?",
        opciones: [
          "<select> crea el menú desplegable, <optgroup> agrupa opciones bajo un subtítulo no seleccionable y <option> define cada ítem elegible",
          "<option> envuelve a <select> y <optgroup> envía el formulario",
          "Las tres etiquetas crean casillas de verificación independientes",
        ],
        correcta: 0,
      },
      {
        q: "¿Qué función cumple la etiqueta <legend> cuando se coloca como primer hijo de <fieldset>?",
        opciones: [
          "Proporciona un título descriptivo para el grupo de campos que anuncia el contexto a usuarios y tecnologías de asistencia",
          "Sirve como pie de foto para imágenes",
          "Valida automáticamente que todos los campos del grupo sean numéricos",
        ],
        correcta: 0,
      },
    ],
  },
  {
    id: "html-17",
    curso: "html",
    orden: 17,
    modulo: 4,
    moduloTitulo: "Módulo 4 · Formularios y Elementos Interactivos",
    titulo: "Validaciones HTML",
    dificultad: "Boss",
    xp: 140,
    mision:
      "Crea un formulario <form> con un bloque 'campo validado <input>' que tenga configurados sus límites min, max y la casilla required.",
    concepto:
      "HTML ofrece validación nativa en el cliente mediante required, min, max, minlength, maxlength, step y pattern (expresiones regulares), complementada siempre por validación en el servidor.",
    dialogo: [
      {
        pose: "wave",
        texto:
          "Antes de enviar datos al servidor, HTML puede verificar automáticamente que el usuario haya llenado los campos correctamente. El atributo más importante es required, que impide enviar el formulario si el campo está vacío.",
        codigo: "<form action=\"/registro\" method=\"POST\">\n  <label for=\"edad\">Edad (entre 10 y 99):</label>\n  <input id=\"edad\" type=\"number\" min=\"10\" max=\"99\" required />\n  <button type=\"submit\">Probar validación</button>\n</form>",
        nota: "Para números y fechas usamos min y max (valor mínimo y máximo). Para textos usamos minlength y maxlength (cantidad de caracteres).",
      },
      {
        pose: "think",
        texto:
          "Cuando necesitas un formato muy específico (como un código postal de 5 números o un código de 3 letras), usas pattern=\"[A-Za-z]{3}\". Y con step=\"5\" en campos numéricos indicas que el número suba de 5 en 5.",
        codigo: "<label for=\"codigo\">Código de 3 letras:</label>\n<input id=\"codigo\" type=\"text\" pattern=\"[A-Za-z]{3}\" placeholder=\"ABC\" required />",
        nota: "Recuerda una regla profesional: la validación HTML mejora la experiencia del usuario, pero el servidor siempre debe volver a validar por seguridad.",
      },
      {
        pose: "celebrate",
        texto:
          "¡En el Boss Final completarás la Evaluación del Módulo 4! Construirás un Sistema de Registro completo dentro de <form method=\"POST\"> y <fieldset>, con email y password obligatorios, campo validado con min/max, <select>, <textarea> y casilla de términos obligatoria.",
        codigo: "<form id=\"reg\" action=\"/registro\" method=\"POST\">\n  <fieldset>\n    <legend>Crear cuenta</legend>\n    <label for=\"correo\">Correo</label>\n    <input id=\"correo\" name=\"correo\" type=\"email\" required />\n  </fieldset>\n</form>",
        nota: "En la Misión solo necesitas un formulario con un 'campo validado <input>'; en el Boss armarás el sistema de registro completo.",
      },
    ],
    ejemplo: "<form id=\"registro\" method=\"POST\">\n  <label for=\"edad\">Edad (entre 10 y 99)</label>\n  <input id=\"edad\" type=\"number\" min=\"10\" max=\"99\" required />\n  <label for=\"cod\">Código (3 letras)</label>\n  <input id=\"cod\" type=\"text\" pattern=\"[A-Za-z]{3}\" required />\n  <button type=\"submit\">Validar</button>\n</form>",
    codigoInicial: "<form id=\"reg\" action=\"/registro\" method=\"POST\"></form>",
    solucion: "<form id=\"reg\" action=\"/registro\" method=\"POST\">\n  <fieldset><legend>Registro</legend><label for=\"mail\">Email</label><input id=\"mail\" name=\"mail\" type=\"email\" required /><label for=\"pass\">Clave</label><input id=\"pass\" name=\"pass\" type=\"password\" required /><label for=\"edad\">Edad</label><input id=\"edad\" type=\"number\" min=\"8\" max=\"99\" required /><label for=\"rol\">Rol</label><select id=\"rol\"><option>Jugador</option><option>Creador</option></select><label for=\"bio\">Bio</label><textarea id=\"bio\" rows=\"3\"></textarea><label><input id=\"ok\" type=\"checkbox\" required /> Acepto</label></fieldset>\n  <button type=\"submit\">Registrarme</button>\n</form>",
    labLibre: [],
    boss: "EVALUACIÓN MÓDULO 4 — Construye dentro de <main> un Sistema de Registro Blindado con <form method='POST'> y 2 grupos <fieldset>: campos email y password obligatorios, 1 'campo validado <input>' numérico (con min y max), 1 'campo validado <input>' con expresión regular pattern (ej: [A-Za-z0-9]{4,10}), un <select>, un <textarea> y una casilla <checkbox>.",
    bossCodigoRoto: "<form id=\"reg\" action=\"/registro\" method=\"POST\"><input id=\"c1\" type=\"text\" /></form>",
    bossChecklist: [
      "<main> con <form method=\"POST\"> y 2 grupos <fieldset>",
      "Campos obligatorios type=\"email\" y type=\"password\"",
      "Campo validado numérico con min y max",
      "Campo validado con expresión regular pattern (ej: [A-Za-z]{3})",
      "<select>, <textarea> y casilla <checkbox>",
    ],
    pistas: [
      "En la Misión solo necesitas un <form> con 1 'campo validado <input>'.",
      "En el Boss envuelve en <main>, pon 2 'grupo <fieldset>' dentro de tu <form method='POST'>, 2 'campo <input>' (email y password), 2 'campo validado <input>' (uno con min/max y otro escribiendo un patrón como [A-Za-z]{3} en pattern), más <select>, <textarea> y <checkbox>.",
    ],
    quiz: [
      {
        q: "¿Cuál es la diferencia exacta entre usar min=\"8\" / max=\"20\" y usar minlength=\"8\" / maxlength=\"20\"?",
        opciones: [
          "min y max limitan el valor numérico o de fecha (del número 8 al 20), mientras que minlength y maxlength limitan la cantidad de caracteres de un texto (de 8 a 20 letras)",
          "minlength solo funciona en números y min solo funciona en contraseñas",
          "Son exactamente iguales en todos los tipos de <input>",
        ],
        correcta: 0,
      },
      {
        q: "¿Para qué sirve el atributo pattern en un elemento <input>?",
        opciones: [
          "Evalúa que el texto ingresado coincida con una expresión regular específica (por ejemplo, exactamente 3 letras o un código postal) antes de permitir el envío",
          "Pinta un diseño de cuadros en el fondo del formulario",
          "Autocompleta la contraseña del usuario sin validarla",
        ],
        correcta: 0,
      },
      {
        q: "Si ya pusiste required, type=\"email\" y min/max en tu HTML, ¿por qué el servidor igualmente debe validar los datos al recibirlos?",
        opciones: [
          "Porque las validaciones HTML ocurren en el navegador del usuario y alguien malintencionado puede modificar el HTML con el inspector o enviar peticiones directas al servidor",
          "Porque el atributo required se desactiva automáticamente después de 5 minutos",
          "Porque los navegadores de escritorio no soportan el atributo required",
        ],
        correcta: 0,
      },
    ],
  },

  // =====================================================================
  // MÓDULO 5: HTML PROFESIONAL
  // =====================================================================
  {
    id: "html-18",
    curso: "html",
    orden: 18,
    modulo: 5,
    moduloTitulo: "Módulo 5 · HTML Profesional",
    titulo: "Metadatos y configuración del documento",
    dificultad: "Dificil",
    xp: 110,
    mision:
      "Configura la cabecera básica con el bloque 'head <head>' (UTF-8, viewport, <title> y description) y añade un título <h1>.",
    concepto:
      "Los metadatos en <head> definen la codificación (<meta charset='UTF-8'>), el escalado móvil (viewport), el resumen SEO (description) y el icono de pestaña (<link rel='icon'>).",
    dialogo: [
      {
        pose: "wave",
        texto:
          "¡Bienvenido al Módulo 5: HTML Profesional! Cuando publicas un sitio web real, los motores de búsqueda (como Google) y los teléfonos móviles leen primero el <head> para saber cómo mostrar tu página.",
        codigo: "<meta charset=\"UTF-8\" />\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n<title>Estudio Creativo BlockWeb</title>",
        nota: "UTF-8 asegura que se vean bien las tildes y la 'ñ'; viewport adapta el ancho de la página a la pantalla de celulares.",
      },
      {
        pose: "think",
        texto:
          "Para el posicionamiento en buscadores (SEO), las dos etiquetas clave son <title> (el título azul que sale en los resultados de búsqueda) y <meta name=\"description\" content=\"...\"> (el párrafo resumen debajo del título). En cambio, <meta name=\"keywords\"> hoy en día es ignorada por casi todos los buscadores debido al abuso histórico de spam.",
        codigo: "<title>Curso de HTML desde Cero</title>\n<meta name=\"description\" content=\"Aprende a estructurar sitios web semánticos y accesibles.\" />\n<link rel=\"icon\" href=\"favicon.png\" />",
        nota: "<link rel=\"icon\" href=\"...\"> define el favicon: el pequeño icono que aparece junto al título en la pestaña del navegador.",
      },
    ],
    ejemplo: "<meta charset=\"UTF-8\" />\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n<title>Mi Portafolio Pro</title>\n<meta name=\"description\" content=\"Proyectos creados en HTML\" />\n<meta name=\"keywords\" content=\"html, portafolio, web\" />\n<link rel=\"icon\" href=\"https://placehold.co/32x32\" />\n<h1>Documento configurado</h1>\n<p>¡Listo para buscadores y móviles!</p>",
    codigoInicial: "<h1>Página sin metadatos</h1>",
    solucion: "<meta charset=\"UTF-8\" />\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n<title>Mi Sitio Pro</title>\n<meta name=\"description\" content=\"Web hecha con HTML profesional\" />\n<meta name=\"keywords\" content=\"html, web\" />\n<link rel=\"icon\" href=\"https://placehold.co/32x32\" />\n<header><h1>Inicio</h1></header>\n<main><p>Contenido</p></main>",
    labLibre: [],
    boss: "Reto Boss de Rocket: Configura un Documento SEO Profesional con 'head <head>' completo (UTF-8, viewport, <title>, description, keywords y favicon), arquitectura semántica (<header>, <nav>, <main>, <article>, <footer>), e incluye una <figure>, una fecha <time> y un <address>.",
    bossCodigoRoto: "<h1>Falta toda la configuración del head y la estructura semántica</h1>",
    bossChecklist: [
      "UTF-8, viewport, <title>, description y keywords en <head>",
      "Favicon (<link rel=\"icon\">) configurado",
      "Arquitectura <header>, <nav>, <main>, <article> y <footer>",
      "Figura <figure>, fecha <time> y autor <address>",
    ],
    pistas: [
      "En la Misión solo necesitas 'head <head>' y un título <h1>.",
      "En el Boss añade las 5 regiones (<header>, <nav>, <main>, <article>, <footer>) junto con 'figura <figure>', 'fecha <time>' y 'autor <address>'.",
    ],
    quiz: [
      {
        q: "¿Qué ocurre en un teléfono móvil cuando una página web NO incluye <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">?",
        opciones: [
          "El navegador móvil simula una pantalla de escritorio ancha (~980px) y encoge toda la página haciendo que el texto se vea diminuto",
          "El teléfono bloquea la carga de todas las imágenes <img>",
          "La página solo muestra el contenido de <head> y oculta el <body>",
        ],
        correcta: 0,
      },
      {
        q: "En una búsqueda de Google, ¿de qué etiquetas HTML suelen tomarse el título principal del resultado y el resumen descriptivo que aparece debajo?",
        opciones: [
          "De la etiqueta <title> y de <meta name=\"description\"> ubicadas dentro de <head>",
          "De la etiqueta <footer> y del atributo alt de la última imagen",
          "Exclusivamente de <meta name=\"keywords\"> y de los comentarios <!-- -->",
        ],
        correcta: 0,
      },
      {
        q: "¿Por qué <meta name=\"keywords\"> perdió relevancia en los motores de búsqueda modernos?",
        opciones: [
          "Porque muchos sitios llenaban ese atributo con palabras engañosas que no correspondían al contenido real, por lo que los buscadores dejaron de usarla como factor de ranking",
          "Porque fue reemplazada por la etiqueta <br>",
          "Porque solo aceptaba palabras en inglés sin acentos",
        ],
        correcta: 0,
      },
    ],
  },
  {
    id: "html-19",
    curso: "html",
    orden: 19,
    modulo: 5,
    moduloTitulo: "Módulo 5 · HTML Profesional",
    titulo: "Accesibilidad y buenas prácticas HTML",
    dificultad: "Dificil",
    xp: 120,
    mision:
      "Practica la accesibilidad básica colocando una 'caja accesible <div>' (con class, title y aria-label) y una 'imagen <img>' con alt.",
    concepto:
      "La accesibilidad web (a11y) garantiza el acceso universal combinando HTML semántico, jerarquía de encabezados, atributos alt, labels en formularios y atributos ARIA.",
    dialogo: [
      {
        pose: "wave",
        texto:
          "La accesibilidad web significa que todas las personas —incluidas quienes navegan con lectores de pantalla, teclados especiales o baja visión— puedan comprender y usar tu sitio web sin barreras.",
        codigo: "<div id=\"aviso\" class=\"panel-destacado\" title=\"Información clave\" aria-label=\"Panel de bienvenida accesible\">\n  <h1>Web para todas las personas</h1>\n  <img src=\"https://placehold.co/280x120\" alt=\"Icono universal de accesibilidad web\" />\n</div>",
        nota: "aria-label le da un nombre claro al contenedor cuando un lector de pantalla entra en él.",
      },
      {
        pose: "think",
        texto:
          "Además de ARIA, existen atributos globales que limpian y organizan tu código: id identifica a un elemento único, class agrupa varios elementos del mismo tipo, title muestra información extra, lang define el idioma (ej: lang=\"es\") y hidden oculta elementos que aún no son relevantes.",
        codigo: "<main>\n  <h1>Guía de Buenas Prácticas</h1>\n  <h2>Formulario accesible</h2>\n  <form action=\"/ok\" method=\"POST\">\n    <label for=\"correo\">Tu correo:</label>\n    <input id=\"correo\" name=\"correo\" type=\"email\" required />\n  </form>\n</main>",
        nota: "Regla de oro de ARIA: primero usa la etiqueta HTML semántica correcta (<button>, <nav>, <main>) y usa aria-label como refuerzo.",
      },
    ],
    ejemplo: "<main>\n  <div id=\"panel-a11y\" class=\"tarjeta\" title=\"Ayuda\" aria-label=\"Guía accesible\">\n    <h1>Web para todos</h1>\n    <h2>Buenas prácticas</h2>\n    <img src=\"https://placehold.co/280x140\" alt=\"Ejemplo de etiqueta accesible\" />\n  </div>\n</main>",
    codigoInicial: "<div><h3>Corrige esta estructura con h1, caja accesible e imagen con alt</h3></div>",
    solucion: "<main><div id=\"caja\" class=\"tarjeta\" title=\"Info\" aria-label=\"Contenido accesible\"><h1>Web Accesible</h1><h2>Contacto</h2><img src=\"https://placehold.co/300x150\" alt=\"Imagen accesible\" /><form id=\"f\" action=\"/enviar\" method=\"POST\"><label for=\"c\">Correo</label><input id=\"c\" name=\"c\" type=\"email\" required /><button type=\"submit\">Enviar</button></form></div></main>",
    labLibre: [],
    boss: "Reto Boss de Rocket: Supera la Auditoría WAI-ARIA Completa: estructura <header>, <nav>, <main> y <footer>, al menos 2 bloques 'caja accesible <div>' (con class, title y aria-label), jerarquía de 3 niveles (<h1>, <h2> y <h3>), una imagen con alt, una tabla con <th scope='col'> y un formulario con <fieldset>, <legend> y <label for>.",
    bossCodigoRoto: "<img src=\"https://placehold.co/200x100\" alt=\"\" />\n<h3>Salto de encabezado sin h1 ni main</h3>",
    bossChecklist: [
      "Regiones semánticas <header>, <nav>, <main> y <footer>",
      "Al menos 2 bloques 'caja accesible <div>' con aria-label",
      "Jerarquía estricta de 3 niveles: <h1>, <h2> y <h3>",
      "Imagen con alt descriptivo y tabla accesible con <th scope=\"col\">",
      "Formulario accesible con <fieldset>, <legend> y <label for>",
    ],
    pistas: [
      "En la Misión solo necesitas 1 'caja accesible <div>' y 1 'imagen <img>' con alt.",
      "En el Boss construye <header>, <nav>, <main>, <footer>, 2 'caja accesible <div>', títulos h1-h2-h3, 'imagen <img>', 'tabla <table>' y un 'formulario <form>' con 'grupo <fieldset>' y 'campo <input>'.",
    ],
    quiz: [
      {
        q: "¿Cuál es la diferencia de propósito entre los atributos globales id y class en HTML?",
        opciones: [
          "id identifica de manera única a un solo elemento en todo el documento, mientras que class puede repetirse en múltiples elementos que comparten categoría o estilo",
          "class solo se usa en imágenes y id solo se usa en párrafos",
          "id sirve para poner texto alternativo y class sirve para abrir enlaces en otra pestaña",
        ],
        correcta: 0,
      },
      {
        q: "¿Cuál es la primera regla del uso de atributos ARIA (como aria-label) en HTML profesional?",
        opciones: [
          "Usar siempre primero los elementos HTML nativos y semánticos adecuados (<button>, <nav>, <label>) y añadir ARIA cuando el elemento necesite contexto adicional para tecnologías de asistencia",
          "Reemplazar todas las etiquetas <h1>, <p> y <form> por etiquetas <span> con aria-label",
          "Colocar aria-label únicamente dentro de la etiqueta <head>",
        ],
        correcta: 0,
      },
      {
        q: "Al auditar el código HTML de una página, ¿cuál de estas situaciones representa un fallo directo de accesibilidad?",
        opciones: [
          "Controles <input> sin <label> asociado, imágenes informativas sin atributo alt y saltos desordenados de <h1> a <h4>",
          "Usar <main> para el contenido central y <footer> para el pie de página",
          "Incluir comentarios <!-- --> para documentar las secciones del código",
        ],
        correcta: 0,
      },
    ],
  },
  {
    id: "html-20",
    curso: "html",
    orden: 20,
    modulo: 5,
    moduloTitulo: "Módulo 5 · HTML Profesional",
    titulo: "Proyecto Final: Sitio Web Completo HTML",
    dificultad: "Boss",
    xp: 250,
    mision:
      "Arma el esqueleto inicial de tu Proyecto Final con el bloque 'head <head>', las 4 regiones (<header>, <nav>, <main> y <footer>) y un título principal <h1>.",
    concepto:
      "Proyecto integrador final del curso HTML: combina configuración de documento, arquitectura semántica, navegación, multimedia, listas, datos tabulares y formularios accesibles.",
    dialogo: [
      {
        pose: "celebrate",
        texto:
          "¡Felicidades! Has llegado a la Lección 20: el Proyecto Final del curso HTML desde Cero. Hoy vas a construir y publicar un Sitio Web Completo aplicando las 5 áreas que dominaste en los módulos anteriores.",
        codigo: "<meta charset=\"UTF-8\" />\n<title>Mi Gran Sitio HTML</title>\n<header>\n  <h1>Academia Estelar</h1>\n</header>\n<nav>\n  <a href=\"#cursos\">Cursos</a> | <a href=\"#inscripcion\">Inscripción</a>\n</nav>",
        nota: "Paso 1 y 2: configura el <head> y crea el <header> junto con el menú <nav> de enlaces internos.",
      },
      {
        pose: "cheer",
        texto:
          "Dentro de <main>, organiza tu contenido con una imagen (con su alt), una lista (<ul> u <ol>), una tabla de datos (<table>) y un formulario <form> con campos obligatorios. Finalmente, cierra con <footer> y tus datos de autor en <address>.",
        codigo: "<main>\n  <section id=\"cursos\">\n    <h2>Programa</h2>\n    <img src=\"https://placehold.co/280x120\" alt=\"Campus virtual\" />\n    <ul><li>Módulo 1 a 5</li></ul>\n  </section>\n</main>\n<footer>\n  <address>Creado 100% con HTML</address>\n</footer>",
        nota: "Todos los bloques clave están listos en '★ Lección' para que armes tu obra maestra.",
      },
    ],
    ejemplo: "<meta charset=\"UTF-8\" />\n<title>Sitio Web Completo</title>\n<header><h1>Estudio HTML</h1></header>\n<nav><a href=\"#tabla\">Tabla</a> | <a href=\"#registro\">Registro</a></nav>\n<main>\n  <section id=\"tabla\"><h2>Contenido</h2><p><strong>100% HTML</strong> bien estructurado.</p></section>\n</main>\n<footer><address>Hecho por mí</address></footer>",
    codigoInicial: "<header><h1>Mi Gran Sitio HTML</h1></header>",
    solucion: "<meta charset=\"UTF-8\" />\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n<title>Mi Sitio Completo</title>\n<meta name=\"description\" content=\"Proyecto final HTML\" />\n<header><h1>Mi Sitio HTML</h1></header>\n<nav><a href=\"#datos\">Datos</a><a href=\"#registro\">Registro</a></nav>\n<main><section id=\"datos\"><h2>Galería y Logros</h2><img src=\"https://placehold.co/300x150\" alt=\"Mi proyecto\" /><ul><li>HTML5</li></ul><table><caption>Logros</caption><thead><tr><th scope=\"col\">Módulo</th><th scope=\"col\">Estado</th></tr></thead><tbody><tr><td>1-5</td><td>100%</td></tr></tbody></table></section><section id=\"registro\"><h2>Contacto</h2><form id=\"f\" action=\"/enviar\" method=\"POST\"><label for=\"mail\">Email</label><input id=\"mail\" name=\"mail\" type=\"email\" required /><button type=\"submit\">Enviar</button></form></section></main>\n<footer><address>Por mí</address></footer>",
    labLibre: [],
    boss: "GRAN EVALUACIÓN FINAL HTML — Construye y publica tu Sitio Web Completo integrando los 5 módulos: 1) <head> completo con favicon; 2) las 7 regiones semánticas (<header>, <nav> con <a>, <main>, <section>, <article>, <aside>, <footer>); 3) jerarquía <h1>-<h2>-<h3>, comentario <!-- --> y formatos (<strong>/<mark>); 4) <figure> con <img> + <video> o <audio>; 5) lista (<ul>/<ol>) + 'tabla pro <table>' (con colspan y tfoot); 6) <form> con <fieldset>, <input required>, <select>, <textarea> + <address> y <time>.",
    bossCodigoRoto: "<header><h1>Completa tu Gran Proyecto Final de HTML</h1></header>",
    bossChecklist: [
      "Cabecera <head> completa (title, description, keywords, favicon, viewport)",
      "Las 7 regiones: <header>, <nav> (con <a>), <main>, <section>, <article>, <aside>, <footer>",
      "Jerarquía <h1>-<h2>-<h3>, comentario <!-- --> y formato (<strong>/<mark>)",
      "Multimedia: <figure> (con <img> y <figcaption>) + <video> o <audio>",
      "Datos: una lista (<ul>/<ol>) y una 'tabla pro <table>' (con colspan y tfoot)",
      "Formulario con <fieldset>, <input required>, <select>, <textarea> + <address> y <time>",
    ],
    pistas: [
      "En la Misión solo armas el esqueleto (<head>, <header>, <nav>, <main>, <footer> y <h1>).",
      "En el Gran Boss Final integra todos los bloques de '★ Lección' siguiendo los 6 objetivos paso a paso.",
    ],
    quiz: [
      {
        q: "Al planificar la arquitectura completa de un sitio web en HTML5, ¿cuál de las siguientes estructuras respeta tanto la semántica como la accesibilidad?",
        opciones: [
          "Configurar <head> (charset, viewport, title, description) y estructurar <body> con <header>, <nav>, un único <main> con secciones/artículos y <footer>",
          "Colocar <main> dentro de <head>, usar tablas <table> para el menú de navegación y omitir los atributos alt",
          "Envolver todo el sitio únicamente con etiquetas <span> y usar <h6> para el título principal",
        ],
        correcta: 0,
      },
      {
        q: "En un sitio web informativo que incluye una tabla de horarios y un formulario de inscripción, ¿qué elementos garantizan que ambos sean accesibles para lectores de pantalla?",
        opciones: [
          "Usar <caption> y <th scope=\"col\"> en la tabla, y vincular cada <input> con su <label for=\"id\"> dentro de <fieldset>/<legend> en el formulario",
          "Usar únicamente placeholders en el formulario y celdas <td> sin encabezados en la tabla",
          "Poner el mismo atributo id en todas las celdas de la tabla y en todos los inputs del formulario",
        ],
        correcta: 0,
      },
      {
        q: "Antes de publicar tu sitio web HTML en producción, ¿cuál de estas listas de verificación técnica es la correcta?",
        opciones: [
          "IDs únicos sin espacios, imágenes con alt descriptivo, jerarquía de encabezados sin saltos (h1->h2->h3), formularios con method/action adecuados y metadatos UTF-8 + viewport",
          "Eliminar todas las etiquetas de cierre, enviar contraseñas por método GET y dejar el elemento <title> vacío",
          "Sustituir todos los enlaces <a href> por etiquetas <img src> y borrar el <!DOCTYPE html>",
        ],
        correcta: 0,
      },
    ],
  },
];
