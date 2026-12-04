import type { Leccion } from "./cursos";

export const JS_LECCIONES: Leccion[] = [
  // ==================== MÓDULO 1. FUNDAMENTOS DE JAVASCRIPT ====================
  {
    id: "js-1",
    curso: "js",
    orden: 1,
    modulo: 1,
    moduloTitulo: "Módulo 1 · Fundamentos de JavaScript",
    titulo: "Introducción a JavaScript",
    dificultad: "Facil",
    xp: 25,
    concepto: "JavaScript da lógica, cálculo e interactividad a HTML y CSS en el navegador.",
    intro: {
      parrafos: [
        "Ya dominas la estructura con HTML y el diseño visual con CSS. JavaScript (JS) es el lenguaje de programación que da vida, lógica e interactividad a tus páginas dentro del navegador.",
        "Con JavaScript puedes calcular resultados, responder a clics y teclas, mostrar mensajes en la consola (console.log) y actualizar cualquier texto o elemento de la página al instante.",
        "En Blockweb tienes la pestaña 'logica.js' con su propia Consola JS aislada: arma tus instrucciones con bloques, observa el código generado y pulsa 'Ejecutar'."
      ],
      tips: [
        "Abre la pestaña 'logica.js' para programar con los bloques amarillos de JavaScript.",
        "Pulsa 'Ejecutar' en la Consola JS inferior para ver lo que imprime console.log().",
        "HTML = estructura, CSS = diseño visual, JS = comportamiento y lógica."
      ]
    },
    pasos: [
      "En 'logica.js', arrastra el bloque 'depurar ver' (console.log) y escribe un saludo.",
      "Pulsa 'Ejecutar' en la Consola JS para comprobar la salida."
    ],
    ejemplo: "<h1 id=\"titulo\">Cargando...</h1>\n<script>\nconsole.log(\"¡Hola JavaScript!\");\ndocument.getElementById(\"titulo\").textContent = \"¡Página viva con JS!\";\n</script>",
    mision: "Imprime un mensaje en la consola usando 'depurar ver' (console.log) y cámbiale el texto al título #titulo.",
    codigoInicial: "<h1 id=\"titulo\">Página estática</h1>\n<button id=\"magia\">Probar JS</button>",
    solucion: "<h1 id=\"titulo\">Página estática</h1>\n<button id=\"magia\">Probar JS</button>\n<script>\nconsole.log(\"Hola JavaScript\");\ndocument.getElementById(\"titulo\").textContent = \"¡Hola JS!\";\n</script>",
    labLibre: ["bw_js_log", "bw_js_text", "bw_js_click"],
    boss: "Reto Boss de Rocket: Imprime al menos 2 mensajes en consola con console.log(), cambia el texto inicial del título #titulo con JS y haz que al hacer clic en #magia el botón celebre un mensaje.",
    bossChecklist: [
      "Mínimo 2 console.log() en consola",
      "Cambiar texto de #titulo con textContent",
      "Interacción al hacer clic en #magia"
    ],
    pistas: [
      "Usa dos bloques 'depurar ver' (console.log) con distintos mensajes.",
      "Usa 'cambiar texto id' para #titulo y 'al click en' para #magia."
    ],
    quiz: [
      { q: "¿Cuál es el rol de JavaScript frente a HTML y CSS?", opciones: ["Agregar lógica, cálculos e interactividad en el navegador", "Definir únicamente colores y bordes", "Reemplazar por completo las etiquetas HTML"], correcta: 0 },
      { q: "¿Qué función muestra mensajes o valores en la consola de aprendizaje?", opciones: ["console.log()", "print.css()", "html.show()"], correcta: 0 },
      { q: "¿Qué propiedad del DOM cambia el texto visible dentro de un elemento HTML?", opciones: ["textContent", "fontColor", "borderText"], correcta: 0 },
      { q: "¿Dónde se ejecuta JavaScript del lado del cliente?", opciones: ["Directamente en el navegador web del usuario", "Únicamente en Photoshop", "Solo dentro de archivos .css"], correcta: 0 },
      { q: "¿Qué etiqueta HTML permite incluir o enlazar código JavaScript?", opciones: ["<script>", "<style>", "<logic>"], correcta: 0 }
    ]
  },
  {
    id: "js-2",
    curso: "js",
    orden: 2,
    modulo: 1,
    moduloTitulo: "Módulo 1 · Fundamentos de JavaScript",
    titulo: "Sintaxis y estructura",
    dificultad: "Facil",
    xp: 25,
    concepto: "Instrucciones ordenadas, punto y coma (;), comentarios (//) y bloques de código { }.",
    intro: {
      parrafos: [
        "Un programa en JavaScript es una lista de instrucciones ejecutadas de arriba hacia abajo. Cada instrucción suele terminar con punto y coma (;) para marcar claramente dónde acaba.",
        "Puedes documentar tu código con comentarios de una línea (// nota) o multilínea (/* nota */); el motor de JavaScript los ignora por completo.",
        "Un error de sintaxis (como olvidar cerrar comillas o llaves { }) detiene la ejecución antes de empezar. La Consola JS te avisará exactamente qué ocurrió."
      ],
      tips: [
        "Los comentarios en JS usan // (a diferencia de /* */ en CSS o <!-- --> en HTML).",
        "El orden importa: declara una variable arriba antes de imprimirla abajo.",
        "Usa el bloque 'comentario JS //' para explicar qué hace tu programa."
      ]
    },
    pasos: [
      "Coloca un bloque 'comentario JS //' explicando tu programa.",
      "Declara una variable abajo e imprímela en consola con console.log()."
    ],
    ejemplo: "<script>\n// Mi primer programa ordenado\nlet curso = \"JavaScript\";\nconsole.log(curso);\n</script>",
    mision: "Documenta tu script con un comentario //, declara una variable y muéstrala con console.log().",
    codigoInicial: "<p id=\"estado\">Listo para programar</p>",
    solucion: "<p id=\"estado\">Listo para programar</p>\n<script>\n// Programa estructurado\nlet tema = \"Sintaxis\";\nconsole.log(tema);\n</script>",
    labLibre: ["bw_js_comment", "bw_js_var", "bw_js_log"],
    boss: "Reto Boss de Rocket: Escribe un programa limpio con al menos 2 comentarios // documentando secciones, 2 variables declaradas en orden y 2 salidas en console.log() verificadas en la Consola JS.",
    bossChecklist: [
      "Mínimo 2 comentarios // en JS",
      "Al menos 2 variables declaradas arriba",
      "Al menos 2 console.log() abajo"
    ],
    pistas: [
      "Coloca los bloques en secuencia de arriba hacia abajo.",
      "En 'depurar ver' escribe el nombre exacto de tu variable sin comillas para imprimir su valor."
    ],
    quiz: [
      { q: "¿Cómo se escribe un comentario de una sola línea en JavaScript?", opciones: ["// comentario", "<!-- comentario -->", "# comentario"], correcta: 0 },
      { q: "¿En qué orden ejecuta JavaScript las instrucciones de un script normal?", opciones: ["Secuencialmente de arriba hacia abajo", "De abajo hacia arriba", "En orden alfabético"], correcta: 0 },
      { q: "¿Qué carácter delimita un bloque de código en funciones o condicionales?", opciones: ["Llaves { }", "Corchetes [ ]", "Comillas \" \""], correcta: 0 },
      { q: "¿Qué ocurre si hay un error de sintaxis en tu archivo JS?", opciones: ["El navegador detiene la ejecución y reporta el SyntaxError en consola", "JS adivina automáticamente qué querías escribir", "Se borra el archivo HTML"], correcta: 0 },
      { q: "¿Para qué sirve el punto y coma `;` al final de una instrucción?", opciones: ["Separa claramente el final de una sentencia", "Convierte un texto en comentario", "Multiplica por 10 el valor"], correcta: 0 }
    ]
  },
  {
    id: "js-3",
    curso: "js",
    orden: 3,
    modulo: 1,
    moduloTitulo: "Módulo 1 · Fundamentos de JavaScript",
    titulo: "Variables y constantes",
    dificultad: "Facil",
    xp: 30,
    concepto: "let (reasignable) frente a const (constante), declaración, asignación y nombres válidos.",
    intro: {
      parrafos: [
        "Una variable es una caja con nombre en la memoria donde guardas un dato para usarlo o cambiarlo más tarde. Se declara con let (por ejemplo: let puntos = 0;).",
        "Cuando un valor no debe cambiar nunca (como el nombre del juego o una tasa fija), usa const (por ejemplo: const juego = \"Blockweb\";). Intentar reasignar una const produce un error.",
        "Reglas de nombres: usa camelCase (ej. puntajeMaximo), sin espacios ni empezar por número, y distingue mayúsculas de minúsculas."
      ],
      tips: [
        "Prefiere const por defecto y usa let solo cuando el valor vaya a cambiar.",
        "Evita nombres con espacios o acentos en tus variables.",
        "Prueba imprimir tus variables y constantes en la Consola JS."
      ]
    },
    pasos: [
      "Declara una constante con 'constante const' (ej. nombreJuego).",
      "Declara una variable con 'variable' (let) y muéstralas con console.log()."
    ],
    ejemplo: "<script>\nconst juego = \"BlockQuest\";\nlet vidas = 3;\nvidas = 2;\nconsole.log(juego);\nconsole.log(vidas);\n</script>",
    mision: "Declara una constante con const, una variable con let e imprime ambas en consola.",
    codigoInicial: "<p>Revisa la Consola JS para ver tus variables.</p>",
    solucion: "<p>Revisa la Consola JS para ver tus variables.</p>\n<script>\nconst juego = \"Blockweb\";\nlet puntos = 10;\nconsole.log(juego);\nconsole.log(puntos);\n</script>",
    labLibre: ["bw_js_var", "bw_js_const", "bw_js_log"],
    boss: "Reto Boss de Rocket: Crea una ficha de jugador con 2 constantes const (ej. alias y plataforma), 2 variables let (ej. nivel y monedas), reasigna el valor de una variable let con 'instrucción JS' e imprime los datos en consola.",
    bossChecklist: [
      "Mínimo 2 constantes const",
      "Mínimo 2 variables let",
      "Reasignación de una variable let",
      "Impresión en console.log()"
    ],
    pistas: [
      "Usa 'constante const' dos veces y 'variable' dos veces.",
      "Con 'instrucción JS' escribe por ejemplo: monedas = 50;"
    ],
    quiz: [
      { q: "¿Cuál es la diferencia principal entre `let` y `const`?", opciones: ["`let` permite reasignar su valor después; `const` no permite reasignación", "`const` solo guarda números y `let` solo textos", "No existe ninguna diferencia"], correcta: 0 },
      { q: "¿Cuál de estos nombres de variable es INVÁLIDO en JavaScript?", opciones: ["`1puntos` (empieza con número)", "`puntos_totales`", "`puntajeMaximo`"], correcta: 0 },
      { q: "¿Qué ocurre si intentas hacer `const pi = 3.14; pi = 3.15;`?", opciones: ["Lanza un TypeError porque una constante no puede reasignarse", "Cambia el valor silenciosamente a 3.15", "Convierte `pi` en un string"], correcta: 0 },
      { q: "¿Qué convención de escritura se recomienda para nombres compuestos en JS?", opciones: ["camelCase (ej. `nombreUsuario`)", "kebab-case (`nombre-usuario`)", "Con espacios (`nombre usuario`)"], correcta: 0 },
      { q: "¿Cuándo conviene usar `const`?", opciones: ["Siempre que el valor de referencia no necesite reasignarse", "Únicamente dentro de ciclos for", "Nunca, es obsoleta"], correcta: 0 }
    ]
  },
  {
    id: "js-4",
    curso: "js",
    orden: 4,
    modulo: 1,
    moduloTitulo: "Módulo 1 · Fundamentos de JavaScript",
    titulo: "Tipos de datos",
    dificultad: "Facil",
    xp: 35,
    concepto: "String (texto), Number (número), Boolean (true/false), Undefined, Null y el operador typeof.",
    intro: {
      parrafos: [
        "JavaScript distingue varios tipos de datos primitivos: String para texto entre comillas (\"Hola\"), Number para enteros o decimales (42, 3.5) sin comillas, y Boolean para verdadero o falso (true / false).",
        "También existen undefined (variable declarada sin valor aún) y null (ausencia intencional de valor).",
        "El operador typeof te dice exactamente de qué tipo es cualquier variable o valor en tiempo de ejecución."
      ],
      tips: [
        "\"10\" entre comillas es String (texto); 10 sin comillas es Number.",
        "true y false van siempre en minúsculas y sin comillas.",
        "Usa el bloque 'ver tipo (typeof) de' para inspeccionar tus variables en la Consola JS."
      ]
    },
    pasos: [
      "Crea una variable String, una Number y una Boolean.",
      "Usa 'ver tipo (typeof) de' sobre al menos una de ellas y ejecuta en consola."
    ],
    ejemplo: "<script>\nlet nombre = \"Alex\";\nlet edad = 16;\nlet activo = true;\nconsole.log(typeof nombre);\nconsole.log(typeof edad);\nconsole.log(typeof activo);\n</script>",
    mision: "Crea variables de tipo String, Number y Boolean, e inspecciona su tipo con typeof.",
    codigoInicial: "<p>Inspecciona los tipos de datos con typeof en la consola.</p>",
    solucion: "<p>Inspecciona los tipos de datos con typeof en la consola.</p>\n<script>\nlet nombre = \"Alex\";\nlet edad = 16;\nlet activo = true;\nconsole.log(typeof nombre);\nconsole.log(typeof edad);\nconsole.log(typeof activo);\n</script>",
    labLibre: ["bw_js_var", "bw_js_const", "bw_js_typeof", "bw_js_log"],
    boss: "Reto Boss de Rocket: Declara variables cubriendo los 5 tipos primitivos (String, Number, Boolean, null y undefined) e imprime con typeof al menos 3 de ellas en la Consola JS.",
    bossChecklist: [
      "Variables String, Number y Boolean",
      "Declaración con null y undefined",
      "Mínimo 3 comprobaciones con typeof"
    ],
    pistas: [
      "Para undefined usa 'instrucción JS' con: let pendiente; y para null: let vacio = null;.",
      "Usa tres bloques 'ver tipo (typeof) de' apuntando a tus variables."
    ],
    quiz: [
      { q: "¿Qué devuelve `console.log(typeof \"25\")`?", opciones: ["`\"string\"`", "`\"number\"`", "`\"boolean\"`"], correcta: 0 },
      { q: "¿Qué tipo de dato representa un valor lógico verdadero o falso (`true` / `false`)?", opciones: ["Boolean", "String", "Undefined"], correcta: 0 },
      { q: "¿Qué diferencia hay entre `undefined` y `null`?", opciones: ["`undefined` indica que no se asignó valor aún; `null` es una ausencia intencional asignada por el programador", "Son dos tipos de números", "`null` solo existe en HTML"], correcta: 0 },
      { q: "¿Qué devuelve `typeof true`?", opciones: ["`\"boolean\"`", "`\"string\"`", "`\"true\"`"], correcta: 0 },
      { q: "¿Cuál de estos es un `Number` válido en JS?", opciones: ["`3.14`", "`\"3.14\"`", "`true`"], correcta: 0 }
    ]
  },
  {
    id: "js-5",
    curso: "js",
    orden: 5,
    modulo: 1,
    moduloTitulo: "Módulo 1 · Fundamentos de JavaScript · Proyecto Calculadora",
    titulo: "Operadores y Calculadora básica",
    dificultad: "Media",
    xp: 45,
    concepto: "Operadores aritméticos (+, -, *, /, %), asignación, igualdad estricta (===), lógicos (&&, ||, !) e incremento.",
    intro: {
      parrafos: [
        "Los operadores permiten calcular y comparar valores: aritméticos (+, -, *, /, % residuo), asignación (=, +=, -=) e incremento/decremento (++, --).",
        "Para comparar usa siempre igualdad estricta (===) y desigualdad estricta (!==) porque comparan valor Y tipo (evitando sorpresas como \"5\" == 5).",
        "Los operadores lógicos (&& AND, || OR, ! NOT) combinan condiciones. En el proyecto de este módulo armarás una calculadora básica con variables y operadores."
      ],
      tips: [
        "Usa === en vez de == para evitar errores por conversión automática de tipos.",
        "El operador % (módulo) devuelve el residuo de una división (ej. 10 % 2 === 0).",
        "Usa el bloque 'operación' para calcular sumas, restas, multiplicaciones y comparaciones."
      ]
    },
    pasos: [
      "Crea dos variables numéricas (a y b).",
      "Calcula un resultado con 'operación' (ej. suma = a + b) e imprímelo en consola."
    ],
    ejemplo: "<script>\nlet a = 12;\nlet b = 4;\nlet suma = a + b;\nlet mult = a * b;\nconsole.log(suma);\nconsole.log(mult);\n</script>",
    mision: "Construye una operación aritmética con 'operación' usando dos variables numéricas e imprime el resultado.",
    codigoInicial: "<h2 id=\"calc\">Calculadora JS</h2>\n<p>Revisa los cálculos en la Consola JS.</p>",
    solucion: "<h2 id=\"calc\">Calculadora JS</h2>\n<p>Revisa los cálculos en la Consola JS.</p>\n<script>\nlet a = 15;\nlet b = 3;\nlet suma = a + b;\nlet mult = a * b;\nconsole.log(suma);\nconsole.log(mult);\n</script>",
    labLibre: ["bw_js_var", "bw_js_op", "bw_js_log", "bw_js_code"],
    boss: "Proyecto Módulo 1 (Boss): Crea una calculadora básica con 2 variables numéricas, al menos 3 operaciones aritméticas (+, *, / o %), 1 comparación estricta (===) o lógica (&&), e imprime todos los resultados en consola.",
    bossChecklist: [
      "2 variables numéricas declaradas",
      "Mínimo 3 operaciones aritméticas",
      "Uso de igualdad estricta (===) o lógica (&&/||)",
      "Resultados impresos con console.log()"
    ],
    pistas: [
      "Usa tres bloques 'operación' para suma (+), producto (*) y módulo (%).",
      "Añade otro bloque 'operación' con === o &&."
    ],
    quiz: [
      { q: "¿Qué devuelve `5 === \"5\"` en JavaScript?", opciones: ["`false`, porque compara valor Y tipo (Number vs String)", "`true`", "`NaN`"], correcta: 0 },
      { q: "¿Qué calcula el operador `%` (módulo)?", opciones: ["El residuo de una división entera", "El porcentaje multiplicado por 100", "La potencia del número"], correcta: 0 },
      { q: "¿Cuándo devuelve `true` el operador lógico `&&` (AND)?", opciones: ["Únicamente cuando AMBAS condiciones son verdaderas", "Cuando al menos una es verdadera", "Siempre que el primer valor sea 0"], correcta: 0 },
      { q: "¿Qué hace `puntos++`?", opciones: ["Incrementa el valor de `puntos` en 1", "Duplica el valor de `puntos`", "Convierte `puntos` en texto"], correcta: 0 },
      { q: "¿Cuál es el resultado de `10 + \"5\"` en JS?", opciones: ["`\"105\"` (concatenación como String)", "`15`", "`Error`"], correcta: 0 }
    ]
  },

  // ==================== MÓDULO 2. LÓGICA Y CONTROL DE FLUJO ====================
  {
    id: "js-6",
    curso: "js",
    orden: 6,
    modulo: 2,
    moduloTitulo: "Módulo 2 · Lógica y control de flujo",
    titulo: "Entrada y salida de datos",
    dificultad: "Facil",
    xp: 35,
    concepto: "console.log(), alert(), inputs del DOM, y conversión explícita con Number() y String().",
    intro: {
      parrafos: [
        "Para interactuar con el usuario necesitamos recibir entradas (inputs HTML, prompt()) y mostrar salidas (console.log(), alert() o texto en el DOM).",
        "Todo dato que viene de un input o prompt() llega como texto (String). Si quieres sumar números, debes convertirlo primero con Number(valor).",
        "De forma inversa, String(numero) convierte un número en texto cuando necesites unirlo o medir su longitud."
      ],
      tips: [
        "Si un input tiene \"20\" y haces \"20\" + 5 sin Number(), obtendrás \"205\" en lugar de 25.",
        "En la web moderna es mejor leer inputs del HTML que usar prompt(), aunque conocer ambos es clave.",
        "Usa el bloque 'saludar input' o 'instrucción JS' con Number() para practicar conversiones."
      ]
    },
    pasos: [
      "Declara un texto numérico (ej. \"25\") y conviértelo con Number().",
      "Imprime el resultado convertido en la Consola JS."
    ],
    ejemplo: "<script>\nlet entrada = \"25\";\nlet numero = Number(entrada) + 5;\nconsole.log(numero);\n</script>",
    mision: "Convierte una entrada de texto a número con Number() e imprime la suma en console.log().",
    codigoInicial: "<input id=\"nom\" placeholder=\"Tu nombre\" />\n<button id=\"b\">Saludar</button>\n<h2 id=\"t\">Esperando...</h2>",
    solucion: "<input id=\"nom\" placeholder=\"Tu nombre\" />\n<button id=\"b\">Saludar</button>\n<h2 id=\"t\">Esperando...</h2>\n<script>\nlet textoNum = \"10\";\nlet total = Number(textoNum) + 5;\nconsole.log(total);\n</script>",
    labLibre: ["bw_js_var", "bw_js_code", "bw_js_log", "bw_js_greet"],
    boss: "Reto Boss de Rocket: Conecta el formulario con 'saludar input' (#nom, #t, #b), realiza una conversión explícita con Number() y otra con String(), e imprime el resultado en console.log().",
    bossChecklist: [
      "Uso de Number() para convertir entrada a número",
      "Uso de String() para convertir a texto",
      "Interacción conectada con #nom, #b y #t",
      "Salida verificada con console.log()"
    ],
    pistas: [
      "En 'instrucción JS' escribe: let num = Number(\"40\") + 2; y let txt = String(num);",
      "Usa 'saludar input' para conectar #nom, #t y #b."
    ],
    quiz: [
      { q: "¿De qué tipo de dato devuelve siempre `prompt()` o el `.value` de un `<input>`?", opciones: ["String (texto)", "Number", "Boolean"], correcta: 0 },
      { q: "¿Cómo conviertes `\"42\"` a número para poder hacer operaciones matemáticas reales?", opciones: ["`Number(\"42\")`", "`String(\"42\")`", "`Boolean(\"42\")`"], correcta: 0 },
      { q: "¿Qué imprime `console.log(Number(\"10\") + 5)`?", opciones: ["`15`", "`\"105\"`", "`undefined`"], correcta: 0 },
      { q: "¿Qué función convierte un número como `100` en el texto `\"100\"`?", opciones: ["`String(100)`", "`Number(100)`", "`Text(100)`"], correcta: 0 },
      { q: "¿Por qué en interfaces web reales se prefieren `<input>` del DOM sobre `prompt()`?", opciones: ["No bloquean el navegador y se pueden validar y diseñar con CSS", "Porque `prompt()` no acepta texto", "Porque `<input>` no necesita HTML"], correcta: 0 }
    ]
  },
  {
    id: "js-7",
    curso: "js",
    orden: 7,
    modulo: 2,
    moduloTitulo: "Módulo 2 · Lógica y control de flujo",
    titulo: "Condicionales (if / else if / else)",
    dificultad: "Media",
    xp: 40,
    concepto: "Toma de decisiones con if, else if, else y condiciones anidadas.",
    intro: {
      parrafos: [
        "Los condicionales permiten que tu programa tome distintos caminos según si una condición es verdadera (true) o falsa (false).",
        "Con if (condicion) { ... } else { ... } ejecutas un bloque u otro. Si necesitas evaluar múltiples rangos seguidos (por ejemplo notas A, B o C), encadena else if.",
        "También puedes anidar un if dentro de otro if cuando una segunda comprobación depende de que la primera se haya cumplido."
      ],
      tips: [
        "Coloca siempre la condición más específica o alta primero cuando uses else if.",
        "Usa operadores de comparación (>=, <=, ===) dentro de los paréntesis.",
        "Con el bloque 'si... hacer... si no' puedes armar condicionales anidados visualmente."
      ]
    },
    pasos: [
      "Crea una variable (ej. edad o puntos).",
      "Añade un bloque 'si... hacer... si no' y muestra un mensaje en cada rama."
    ],
    ejemplo: "<script>\nlet nota = 85;\nif (nota >= 90) {\n  console.log(\"Excelente\");\n} else if (nota >= 70) {\n  console.log(\"Aprobado\");\n} else {\n  console.log(\"A repasar\");\n}\n</script>",
    mision: "Evalúa una variable numérica con un condicional if / else e imprime el resultado en consola.",
    codigoInicial: "<p id=\"res\">Evaluando...</p>",
    solucion: "<p id=\"res\">Evaluando...</p>\n<script>\nlet puntos = 12;\nif (puntos >= 10) {\n  console.log(\"¡Aprobado!\");\n} else {\n  console.log(\"Sigue intentando\");\n}\n</script>",
    labLibre: ["bw_js_var", "bw_js_ifelse", "bw_js_log", "bw_js_code"],
    boss: "Reto Boss de Rocket: Implementa una lógica con múltiples caminos usando if, else if y else (o condicionales anidados), comparando con >= y ===, e imprimiendo el veredicto en consola y en #res.",
    bossChecklist: [
      "Variable evaluada con if / else",
      "Rama else if o condicional anidado",
      "Comparación con >= y ===",
      "Salida en console.log() y en #res"
    ],
    pistas: [
      "Puedes anidar otro bloque 'si... hacer... si no' dentro de la rama 'si no' para formar un else if.",
      "Añade 'cambiar texto id' para actualizar #res."
    ],
    quiz: [
      { q: "En una cadena `if / else if / else`, ¿cuándo se ejecuta el bloque `else`?", opciones: ["Únicamente cuando todas las condiciones anteriores fueron falsas", "Siempre al final aunque el `if` sea verdadero", "Solo si hay un error"], correcta: 0 },
      { q: "¿Cuál operador verifica que dos valores sean mayores o iguales?", opciones: ["`>=`", "`=>`", "`=<`"], correcta: 0 },
      { q: "Si `let x = 95`, ¿qué imprime `if (x >= 70) { log('Bien'); } else if (x >= 90) { log('Excelente'); }`?", opciones: ["`Bien`, porque fue la primera condición verdadera que encontró", "`Excelente`", "Ambos"], correcta: 0 },
      { q: "¿Qué es un condicional anidado?", opciones: ["Un `if` colocado dentro de otro `if` o `else`", "Un `if` sin llaves", "Un `if` que se repite infinitamente"], correcta: 0 },
      { q: "¿Qué valor lógico debe devolver la expresión dentro de `if (...)`?", opciones: ["`true` o `false` (booleano)", "Siempre un String", "Un array"], correcta: 0 }
    ]
  },
  {
    id: "js-8",
    curso: "js",
    orden: 8,
    modulo: 2,
    moduloTitulo: "Módulo 2 · Lógica y control de flujo",
    titulo: "Switch y operador ternario",
    dificultad: "Media",
    xp: 40,
    concepto: "switch, case, break, default y el operador ternario (condicion ? a : b).",
    intro: {
      parrafos: [
        "Cuando comparas una misma variable contra varios valores exactos posibles (como opciones de un menú o días de la semana), switch resulta mucho más limpio que muchos else if.",
        "Cada case termina con break; para que no siga ejecutando los casos de abajo, y default maneja cualquier valor que no coincidió.",
        "Para decisiones cortas de una sola línea existe el operador ternario: let estado = edad >= 18 ? \"Mayor\" : \"Menor\";."
      ],
      tips: [
        "No olvides break; al final de cada case dentro de switch.",
        "Usa switch para múltiples valores exactos y el ternario (? :) para asignaciones simples.",
        "El bloque 'switch' ya incluye case, break y default listos."
      ]
    },
    pasos: [
      "Crea una variable (ej. nivel = 1).",
      "Evalúala con el bloque 'switch' añadiendo acciones en caso 1 y en default."
    ],
    ejemplo: "<script>\nlet nivel = 1;\nswitch (nivel) {\n  case 1:\n    console.log(\"Principiante\");\n    break;\n  default:\n    console.log(\"Avanzado\");\n}\nlet acceso = nivel >= 1 ? \"Permitido\" : \"Denegado\";\nconsole.log(acceso);\n</script>",
    mision: "Evalúa una variable con el bloque switch (con case, break y default) e imprime el resultado.",
    codigoInicial: "<p id=\"rol\">Eligiendo rol...</p>",
    solucion: "<p id=\"rol\">Eligiendo rol...</p>\n<script>\nlet opcion = 1;\nswitch (opcion) {\n  case 1:\n    console.log(\"Guerrero\");\n    break;\n  default:\n    console.log(\"Mago\");\n}\n</script>",
    labLibre: ["bw_js_var", "bw_js_switch", "bw_js_log", "bw_js_code"],
    boss: "Reto Boss de Rocket: Construye un selector con switch (incluyendo case, break y default) y combina un operador ternario (? :) guardado en una variable para imprimir ambos resultados en consola.",
    bossChecklist: [
      "Estructura switch con case y break",
      "Rama default configurada",
      "Operador ternario (? :) usado",
      "Resultados impresos en consola"
    ],
    pistas: [
      "Usa 'instrucción JS' para el ternario: let msg = puntos >= 10 ? \"Pro\" : \"Novato\";",
      "Imprime msg con 'depurar ver'."
    ],
    quiz: [
      { q: "¿Qué ocurre si olvidas escribir `break;` al final de un `case` en un `switch`?", opciones: ["La ejecución continúa hacia el siguiente `case` (fall-through)", "El navegador lanza un error de sintaxis", "Salta directamente al `default`"], correcta: 0 },
      { q: "¿Cuál es la sintaxis correcta del operador ternario?", opciones: ["`condicion ? valorSiTrue : valorSiFalse`", "`condicion : valor1 ? valor2`", "`if ? condicion : else`"], correcta: 0 },
      { q: "¿Para qué sirve la cláusula `default:` en un `switch`?", opciones: ["Se ejecuta si ningún `case` coincidió con la expresión", "Se ejecuta siempre primero", "Reinicia la variable evaluada"], correcta: 0 },
      { q: "¿Cuándo conviene usar `switch` en lugar de `if / else if`?", opciones: ["Al comparar una misma expresión contra múltiples valores exactos", "Cuando hay rangos como `edad > 18 && edad < 65`", "Para repetir código 10 veces"], correcta: 0 },
      { q: "Si `let x = 5`, ¿qué devuelve `x > 3 ? \"Sí\" : \"No\"`?", opciones: ["`\"Sí\"`", "`\"No\"`", "`true`"], correcta: 0 }
    ]
  },
  {
    id: "js-9",
    curso: "js",
    orden: 9,
    modulo: 2,
    moduloTitulo: "Módulo 2 · Lógica y control de flujo",
    titulo: "Ciclos (for, while y do while)",
    dificultad: "Media",
    xp: 45,
    concepto: "Repetición controlada con for, while, do while y contadores.",
    intro: {
      parrafos: [
        "Los ciclos (bucles) evitan repetir la misma línea decenas de veces. Cuando sabes exactamente cuántas repeticiones quieres (por ejemplo 5 veces), usa for.",
        "Cuando no sabes cuántas vueltas tomará pero conoces la condición para seguir (ej. mientras intentos > 0), usa while.",
        "La variante do { ... } while (condicion) garantiza que el bloque se ejecute al menos una vez antes de comprobar la condición."
      ],
      tips: [
        "Todo ciclo necesita una condición de salida y actualizar su contador para no volverse infinito.",
        "Usa 'repetir N veces' para ciclos for y 'mientras (...) repetir' para while.",
        "Cuidado: si usas while, incrementa o decrementa tu variable dentro del ciclo."
      ]
    },
    pasos: [
      "Usa 'repetir N veces' para imprimir 3 o más mensajes en consola.",
      "Prueba también un ciclo while con un contador."
    ],
    ejemplo: "<script>\nfor (let i = 0; i < 3; i++) {\n  console.log(\"Vuelta \" + i);\n}\nlet c = 1;\nwhile (c <= 2) {\n  console.log(\"While \" + c);\n  c++;\n}\n</script>",
    mision: "Ejecuta un ciclo for usando 'repetir N veces' que imprima mensajes en console.log().",
    codigoInicial: "<p>Prueba tus ciclos en la Consola JS.</p>",
    solucion: "<p>Prueba tus ciclos en la Consola JS.</p>\n<script>\nfor (let i = 0; i < 4; i++) {\n  console.log(\"Paso\");\n}\n</script>",
    labLibre: ["bw_js_repeat", "bw_js_while", "bw_js_var", "bw_js_log", "bw_js_code"],
    boss: "Reto Boss de Rocket: Combina un ciclo for ('repetir N veces') y un ciclo while ('mientras' con contador que se actualiza dentro para no trabarse), acumulando una suma total e imprimiéndola en consola.",
    bossChecklist: [
      "Ciclo for implementado",
      "Ciclo while con actualización de contador",
      "Acumulador o contador que cambia en cada vuelta",
      "Salida en console.log()"
    ],
    pistas: [
      "Declara let c = 0; arriba, pon condición c < 3 en 'mientras', y dentro pon 'instrucción JS' c++;.",
      "La Consola JS tiene límite de seguridad de 4s si olvidas actualizar el contador."
    ],
    quiz: [
      { q: "¿Qué diferencia tiene `do { ... } while (cond)` frente a `while (cond) { ... }`?", opciones: ["`do...while` ejecuta el bloque al menos 1 vez antes de evaluar la condición", "`do...while` nunca termina", "`while` solo funciona con arrays"], correcta: 0 },
      { q: "¿Cuáles son las 3 partes de un ciclo `for (let i = 0; i < 5; i++)`?", opciones: ["Inicialización, condición de continuación y actualización del contador", "Selector, propiedad y valor", "Try, catch y finally"], correcta: 0 },
      { q: "¿Cuántas veces se ejecuta `for (let i = 0; i < 4; i++)`?", opciones: ["4 veces (i = 0, 1, 2, 3)", "5 veces", "3 veces"], correcta: 0 },
      { q: "¿Cuándo conviene usar `while` en vez de `for`?", opciones: ["Cuando no sabes de antemano cuántas iteraciones hará el ciclo, solo la condición de parada", "Cuando solo quieres imprimir una línea", "Para declarar constantes"], correcta: 0 },
      { q: "¿Qué provoca un ciclo infinito?", opciones: ["Que la condición nunca se vuelva falsa (por ejemplo olvidar `i++`)", "Usar `console.log()` dentro del ciclo", "Usar `let` en el contador"], correcta: 0 }
    ]
  },
  {
    id: "js-10",
    curso: "js",
    orden: 10,
    modulo: 2,
    moduloTitulo: "Módulo 2 · Lógica y control de flujo · Proyecto Adivinanza",
    titulo: "Control de ciclos y Juego de Adivinanza",
    dificultad: "Dificil",
    xp: 55,
    concepto: "break (salir del ciclo), continue (saltar vuelta) y prevención de ciclos infinitos.",
    intro: {
      parrafos: [
        "Dentro de un ciclo puedes tomar el control fino con dos palabras clave: break detiene y sale inmediatamente del ciclo; continue salta únicamente la vuelta actual y pasa a la siguiente.",
        "Esto es muy útil en búsquedas o juegos: si el jugador adivina el número secreto antes de agotar sus intentos, haces break para celebrar la victoria sin seguir dando vueltas.",
        "En este proyecto de módulo construirás la lógica de un juego de adivinanza con número secreto, límite de intentos, pistas (mayor/menor) y puntuación."
      ],
      tips: [
        "break rompe el ciclo por completo; continue solo salta al siguiente incremento.",
        "Evita ciclos infinitos asegurando siempre una condición de salida o break.",
        "Combina 'mientras' o 'repetir' con 'si... si no' y 'instrucción JS' para break/continue."
      ]
    },
    pasos: [
      "Crea un ciclo con una condición if dentro.",
      "Usa break o continue para controlar el flujo e imprime las pistas."
    ],
    ejemplo: "<script>\nlet secreto = 7;\nfor (let intento = 5; intento <= 9; intento++) {\n  if (intento === secreto) {\n    console.log(\"¡Adivinaste en \" + intento + \"!\");\n    break;\n  }\n  console.log(\"Pista: no es \" + intento);\n}\n</script>",
    mision: "Usa un ciclo con condicional if y break o continue para detener o saltar vueltas en la Consola JS.",
    codigoInicial: "<h2 id=\"estado\">Adivina el número secreto</h2>\n<p>Simula los intentos en la Consola JS.</p>",
    solucion: "<h2 id=\"estado\">Adivina el número secreto</h2>\n<p>Simula los intentos en la Consola JS.</p>\n<script>\nlet secreto = 3;\nfor (let i = 1; i <= 5; i++) {\n  if (i === secreto) {\n    console.log(\"¡Ganaste!\");\n    break;\n  }\n  console.log(\"Intento fallido\");\n}\n</script>",
    labLibre: ["bw_js_repeat", "bw_js_while", "bw_js_ifelse", "bw_js_code", "bw_js_log"],
    boss: "Proyecto Módulo 2 (Boss): Programa el juego de adivinanza completo con número secreto, variable de puntos/intentos, un ciclo que dé pistas (mayor/menor), uso de break al acertar y continue en algún paso, mostrando la puntuación final.",
    bossChecklist: [
      "Número secreto y variable de puntos/intentos",
      "Ciclo con condicional de pistas (mayor/menor)",
      "Uso de break al encontrar el secreto",
      "Uso de continue y salida final en consola"
    ],
    pistas: [
      "Usa 'instrucción JS' dentro de un 'si' para escribir break; o continue;.",
      "Actualiza una variable puntos y muéstrala al final con console.log(puntos)."
    ],
    quiz: [
      { q: "¿Qué hace la instrucción `break;` dentro de un ciclo `for` o `while`?", opciones: ["Termina el ciclo inmediatamente y continúa con el código después del ciclo", "Reinicia el contador a 0", "Salta solo la iteración actual"], correcta: 0 },
      { q: "¿Qué hace `continue;` dentro de un ciclo?", opciones: ["Salta el resto de la vuelta actual y pasa directamente a la siguiente iteración", "Detiene todo el programa", "Cierra la pestaña"], correcta: 0 },
      { q: "En un juego de adivinanza con 5 intentos, ¿qué debes hacer si acierta en el intento 2?", opciones: ["Ejecutar `break;` para no seguir pidiendo los 3 intentos restantes", "Usar `continue;`", "Dejar un `while(true)` sin salida"], correcta: 0 },
      { q: "¿Qué pasa si pones `continue;` ANTES de incrementar el contador `i++` en un `while`?", opciones: ["Creas un ciclo infinito porque `i` nunca cambia", "Se acelera el ciclo", "No pasa nada"], correcta: 0 },
      { q: "¿Cuál es una buena práctica para evitar ciclos infinitos en `while`?", opciones: ["Actualizar siempre la variable de condición y tener un límite máximo de intentos", "Quitar las llaves", "Usar `const` para el contador"], correcta: 0 }
    ]
  },

  // ==================== MÓDULO 3. FUNCIONES Y ESTRUCTURAS DE DATOS ====================
  {
    id: "js-11",
    curso: "js",
    orden: 11,
    modulo: 3,
    moduloTitulo: "Módulo 3 · Funciones y estructuras de datos",
    titulo: "Funciones (parámetros y return)",
    dificultad: "Media",
    xp: 45,
    concepto: "Declaración de función, llamada, parámetros, argumentos y valor de retorno con return.",
    intro: {
      parrafos: [
        "Una función es un bloque de código reutilizable con un nombre propio. En lugar de copiar y pegar cálculos, defines la función una vez y la llamas cuantas veces necesites.",
        "Las funciones pueden recibir datos de entrada llamados parámetros (ej. function sumar(a, b)) y al llamarlas les pasas los valores reales llamados argumentos (sumar(5, 3)).",
        "Con return devuelves el resultado calculado hacia quien llamó la función; si una función solo hace console.log() sin return, devuelve undefined."
      ],
      tips: [
        "return termina la ejecución de la función y entrega el resultado.",
        "Diferencia clave: los parámetros van en la definición; los argumentos en la llamada.",
        "Usa el bloque 'función (parámetros) retornar' para crear funciones matemáticas o lógicas limpias."
      ]
    },
    pasos: [
      "Crea una función con parámetros y return usando 'función () retornar'.",
      "Llámala pasando argumentos e imprime el resultado en consola."
    ],
    ejemplo: "<script>\nfunction calcularArea(base, altura) {\n  return base * altura;\n}\nconsole.log(calcularArea(5, 4));\n</script>",
    mision: "Define una función con al menos un parámetro y return, llámala y muestra su resultado.",
    codigoInicial: "<p>Define y llama funciones en la Consola JS.</p>",
    solucion: "<p>Define y llama funciones en la Consola JS.</p>\n<script>\nfunction doble(n) {\n  return n * 2;\n}\nconsole.log(doble(7));\n</script>",
    labLibre: ["bw_js_func_ret", "bw_js_func", "bw_js_call", "bw_js_log", "bw_js_code"],
    boss: "Reto Boss de Rocket: Crea 2 funciones reutilizables con parámetros y return (ej. calcularTotal(precio, cant) y aplicarDescuento(total)), llámalas encadenando sus argumentos e imprime el resultado final en consola.",
    bossChecklist: [
      "Mínimo 2 funciones declaradas",
      "Uso de parámetros en ambas",
      "Uso de return devolviendo valores",
      "Llamadas con argumentos y console.log()"
    ],
    pistas: [
      "Usa dos bloques 'función () retornar' con nombres distintos.",
      "Con 'depurar ver' puedes imprimir: calcularTotal(100, 2)."
    ],
    quiz: [
      { q: "¿Qué devuelve una función si no tiene ninguna sentencia `return`?", opciones: ["`undefined`", "`0`", "`null`"], correcta: 0 },
      { q: "¿Cuál es la diferencia entre parámetro y argumento?", opciones: ["El parámetro es la variable en la definición; el argumento es el valor real que pasas al llamarla", "Son exactamente sinónimos", "El argumento va antes de `function`"], correcta: 0 },
      { q: "¿Qué ocurre con las líneas que escribas DENTRO de una función después de `return resultado;`?", opciones: ["No se ejecutan porque `return` finaliza inmediatamente la función", "Se ejecutan primero", "Se repiten en bucle"], correcta: 0 },
      { q: "Si `function f(a, b) { return a + b; }`, ¿qué devuelve `f(3, 4)`?", opciones: ["`7`", "`\"ab\"`", "`undefined`"], correcta: 0 },
      { q: "¿Por qué conviene dividir el código en funciones?", opciones: ["Permite reutilizar lógica, evitar duplicados y organizar mejor el programa", "Hace que el HTML cargue imágenes más rápido", "Elimina la necesidad de variables"], correcta: 0 }
    ]
  },
  {
    id: "js-12",
    curso: "js",
    orden: 12,
    modulo: 3,
    moduloTitulo: "Módulo 3 · Funciones y estructuras de datos",
    titulo: "Tipos de funciones y Arrow Functions",
    dificultad: "Media",
    xp: 45,
    concepto: "Function declaration, function expression, arrow functions (=>), anónimas y parámetros predeterminados.",
    intro: {
      parrafos: [
        "En JavaScript existen varias formas de crear funciones: declaración clásica (function saludar() {}), expresión guardada en una constante (const saludar = function() {}) y funciones flecha o Arrow Functions (const sumar = (a, b) => a + b;).",
        "Las Arrow Functions (=>) son más cortas y muy usadas en métodos de arrays, eventos y callbacks; si tienen una sola expresión, el return puede ser implícito.",
        "También puedes dar valores predeterminados a los parámetros (ej. function saludar(nombre = \"Invitado\")) por si alguien llama a la función sin argumentos."
      ],
      tips: [
        "Una función sin nombre propio se llama función anónima.",
        "Las arrow functions se escriben con => entre los parámetros y el cuerpo.",
        "Usa 'instrucción JS' para practicar arrow functions y parámetros por defecto."
      ]
    },
    pasos: [
      "Escribe una Arrow Function (=>) guardada en const.",
      "Llámala desde console.log() para ver su resultado."
    ],
    ejemplo: "<script>\nconst saludar = (nombre = \"Viajero\") => \"Hola \" + nombre;\nconsole.log(saludar());\nconsole.log(saludar(\"Bloqui\"));\n</script>",
    mision: "Crea una función flecha (=>) con al menos un parámetro y ejecútala en la Consola JS.",
    codigoInicial: "<p>Practica Arrow Functions y parámetros predeterminados.</p>",
    solucion: "<p>Practica Arrow Functions y parámetros predeterminados.</p>\n<script>\nconst multiplicar = (a, b = 2) => a * b;\nconsole.log(multiplicar(5));\n</script>",
    labLibre: ["bw_js_code", "bw_js_func_ret", "bw_js_log", "bw_js_const"],
    boss: "Reto Boss de Rocket: Combina en un mismo script una function declaration clásica, una function expression anónima en const y una arrow function (=>) con parámetro predeterminado (= valor), ejecutando las tres en consola.",
    bossChecklist: [
      "Function declaration clásica",
      "Function expression o anónima en const",
      "Arrow function (=>)",
      "Parámetro predeterminado (= valor)",
      "Todas ejecutadas e impresas"
    ],
    pistas: [
      "Arrow function ejemplo: const cuadrado = (n = 4) => n * n;",
      "Function expression ejemplo: const restar = function(a, b) { return a - b; };"
    ],
    quiz: [
      { q: "¿Cuál es la sintaxis correcta de una Arrow Function (función flecha) que duplica `x`?", opciones: ["`const doble = (x) => x * 2;`", "`const doble = function => (x) { x * 2 }`", "`arrow doble(x) = x * 2;`"], correcta: 0 },
      { q: "¿Para qué sirven los parámetros predeterminados como `function(nivel = 1)`?", opciones: ["Asignan un valor por defecto si no se pasa ese argumento al llamar la función", "Hacen que el parámetro no pueda cambiar nunca", "Convierten el número en array"], correcta: 0 },
      { q: "¿Qué es una función anónima?", opciones: ["Una función definida sin nombre propio (muy común en expresiones o callbacks)", "Una función que no tiene código", "Una función oculta con CSS"], correcta: 0 },
      { q: "¿Qué diferencia tiene una `function expression` (`const f = function(){}`) frente a una declaración clásica?", opciones: ["Se guarda en una variable y no se eleva (hoisting) igual que la declaración clásica", "No puede recibir parámetros", "No puede usar `return`"], correcta: 0 },
      { q: "Si `const greet = (n = \"JS\") => \"Hola \" + n;`, ¿qué devuelve `greet()`?", opciones: ["`\"Hola JS\"`", "`\"Hola undefined\"`", "`Error`"], correcta: 0 }
    ]
  },
  {
    id: "js-13",
    curso: "js",
    orden: 13,
    modulo: 3,
    moduloTitulo: "Módulo 3 · Funciones y estructuras de datos",
    titulo: "Arrays (arreglos e índices)",
    dificultad: "Media",
    xp: 45,
    concepto: "Crear arrays [...], índices desde 0, consultar/modificar elementos y propiedad .length.",
    intro: {
      parrafos: [
        "Un array es una lista ordenada que guarda múltiples valores bajo un solo nombre, entre corchetes: let frutas = [\"Manzana\", \"Pera\", \"Uva\"];.",
        "Cada posición tiene un número llamado índice que SIEMPRE empieza en 0: frutas[0] es \"Manzana\", frutas[1] es \"Pera\".",
        "La propiedad .length te indica cuántos elementos hay en el array (el último elemento siempre está en lista[lista.length - 1]). También puedes modificar una posición haciendo lista[0] = \"Kiwi\";."
      ],
      tips: [
        "El primer elemento de todo array está en el índice [0], no en [1].",
        "Usa el bloque 'lista con items' para crear tu array rápidamente.",
        "Consulta elementos o .length con 'depurar ver' (ej. inventario[0] o inventario.length)."
      ]
    },
    pasos: [
      "Crea un array usando 'lista con items'.",
      "Imprime el primer elemento ([0]) y su longitud (.length) en consola."
    ],
    ejemplo: "<script>\nlet equipo = [\"Buba\", \"Beny\", \"Bloqui\"];\nconsole.log(equipo[0]);\nconsole.log(equipo.length);\n</script>",
    mision: "Crea un array con al menos 3 elementos e imprime un índice y su propiedad .length.",
    codigoInicial: "<p>Explora arrays e índices en la Consola JS.</p>",
    solucion: "<p>Explora arrays e índices en la Consola JS.</p>\n<script>\nlet equipo = [\"Buba\", \"Beny\", \"Bloqui\"];\nconsole.log(equipo[0]);\nconsole.log(equipo.length);\n</script>",
    labLibre: ["bw_js_arr", "bw_js_log", "bw_js_code", "bw_js_repeat"],
    boss: "Reto Boss de Rocket: Crea un array de 4 elementos, modifica directamente el elemento en el índice [1], imprime el último elemento calculándolo con .length - 1, y recórrelo completo con un ciclo for.",
    bossChecklist: [
      "Array creado con al menos 4 elementos",
      "Modificación directa por índice (ej. lista[1] = ...)",
      "Lectura con .length",
      "Recorrido con ciclo for imprimiendo cada elemento"
    ],
    pistas: [
      "Usa 'instrucción JS' para modificar: inventario[1] = \"arco\";",
      "Dentro de un for puedes usar 'instrucción JS': console.log(inventario[i]);"
    ],
    quiz: [
      { q: "En `let colores = [\"rojo\", \"azul\", \"verde\"]`, ¿qué devuelve `colores[1]`?", opciones: ["`\"azul\"` (porque los índices empiezan en 0)", "`\"rojo\"`", "`\"verde\"`"], correcta: 0 },
      { q: "¿Cómo obtienes la cantidad total de elementos de un array `items`?", opciones: ["`items.length`", "`items.size()`", "`items.count`"], correcta: 0 },
      { q: "¿Qué índice tiene siempre el ÚLTIMO elemento de un array `arr`?", opciones: ["`arr.length - 1`", "`arr.length`", "`arr.length + 1`"], correcta: 0 },
      { q: "¿Qué pasa si consultas un índice que no existe, como `colores[10]`?", opciones: ["Devuelve `undefined`", "Borra el array", "Devuelve el primer elemento"], correcta: 0 },
      { q: "¿Se pueden modificar elementos individuales de un array declarado con `const`?", opciones: ["Sí (`arr[0] = 'x'`), porque `const` protege la referencia pero no congela el contenido", "No, da error siempre", "Solo si son números"], correcta: 0 }
    ]
  },
  {
    id: "js-14",
    curso: "js",
    orden: 14,
    modulo: 3,
    moduloTitulo: "Módulo 3 · Funciones y estructuras de datos",
    titulo: "Métodos de arrays",
    dificultad: "Media",
    xp: 50,
    concepto: "push(), pop(), shift(), unshift(), slice(), splice(), includes() e indexOf().",
    intro: {
      parrafos: [
        "Los arrays incluyen métodos listos para agregar o quitar elementos: push() añade al final y pop() quita el último; unshift() añade al inicio y shift() quita el primero.",
        "Para buscar dentro de un array tienes includes(valor) (devuelve true o false) e indexOf(valor) (devuelve su índice o -1 si no existe).",
        "Para extraer o recortar porciones existen slice(inicio, fin) (no modifica el original) y splice(inicio, cantidad) (sí modifica el array original)."
      ],
      tips: [
        "push() y pop() trabajan al final del array; unshift() y shift() al principio.",
        "includes() es ideal dentro de un if para comprobar si un usuario ya tiene un ítem.",
        "Usa 'añadir a la lista' (push) y 'filtrar lista' o 'instrucción JS' para probar otros métodos."
      ]
    },
    pasos: [
      "Crea un array y añade un elemento nuevo con push().",
      "Comprueba con includes() o indexOf() e imprime el resultado."
    ],
    ejemplo: "<script>\nlet mochila = [\"mapa\", \"llave\"];\nmochila.push(\"linterna\");\nconsole.log(mochila.includes(\"llave\"));\nconsole.log(mochila);\n</script>",
    mision: "Usa push() para agregar un elemento a un array y verifica otro con includes() o filter().",
    codigoInicial: "<p>Manipula tu inventario usando métodos de arrays.</p>",
    solucion: "<p>Manipula tu inventario usando métodos de arrays.</p>\n<script>\nlet lista = [\"uno\", \"dos\"];\nlista.push(\"tres\");\nconsole.log(lista.includes(\"dos\"));\n</script>",
    labLibre: ["bw_js_arr", "bw_js_push", "bw_js_filter", "bw_js_code", "bw_js_log"],
    boss: "Reto Boss de Rocket: Gestiona una cola/lista dinámica usando al menos 4 métodos distintos: push() para agregar, pop() o shift() para quitar, includes() o indexOf() para buscar y slice() o splice() para extraer/modificar.",
    bossChecklist: [
      "push() aplicado",
      "pop() o shift() aplicado",
      "Búsqueda con includes() o indexOf()",
      "Corte con slice() o splice()",
      "Estado final impreso en consola"
    ],
    pistas: [
      "Usa 'añadir a la lista' para push() y 'instrucción JS' para pop(), includes() y slice().",
      "Imprime el array final con console.log(nombreLista)."
    ],
    quiz: [
      { q: "¿Qué método agrega un elemento al FINAL de un array?", opciones: ["`push()`", "`shift()`", "`pop()`"], correcta: 0 },
      { q: "¿Qué devuelve `[\"a\", \"b\", \"c\"].indexOf(\"z\")` cuando el valor no existe?", opciones: ["`-1`", "`0`", "`false`"], correcta: 0 },
      { q: "¿Cuál es la diferencia entre `slice()` y `splice()`?", opciones: ["`slice()` devuelve una copia sin alterar el array original; `splice()` sí modifica el array original", "`splice()` solo sirve para textos", "Son exactamente iguales"], correcta: 0 },
      { q: "¿Qué método elimina y devuelve el PRIMER elemento de un array?", opciones: ["`shift()`", "`pop()`", "`unshift()`"], correcta: 0 },
      { q: "¿Qué tipo de valor devuelve `arr.includes(\"oro\")`?", opciones: ["Un booleano (`true` o `false`)", "Un número con la posición", "Un nuevo array"], correcta: 0 }
    ]
  },
  {
    id: "js-15",
    curso: "js",
    orden: 15,
    modulo: 3,
    moduloTitulo: "Módulo 3 · Funciones y estructuras de datos · Proyecto Tareas",
    titulo: "Objetos y Lista de Tareas",
    dificultad: "Dificil",
    xp: 55,
    concepto: "Objetos { clave: valor }, acceso por punto y corchetes, métodos, arrays de objetos y proyecto tareas.",
    intro: {
      parrafos: [
        "Mientras un array guarda una lista por posiciones numéricas, un objeto agrupa datos relacionados usando pares clave: valor entre llaves { nombre: \"Bloqui\", nivel: 5 }.",
        "Puedes leer o modificar propiedades con punto (heroe.nivel) o con corchetes (heroe[\"nivel\"]), e incluso agregar nuevas propiedades en cualquier momento.",
        "Cuando combinas arrays de objetos (por ejemplo [{ titulo: \"Estudiar\", hecha: false }]) con funciones, puedes construir una lista de tareas completa en consola."
      ],
      tips: [
        "Los objetos pueden guardar también funciones internas llamadas métodos.",
        "Usa el bloque 'personaje datos' para crear objetos al instante.",
        "En el proyecto de este módulo combinarás funciones, arrays y objetos para administrar tareas."
      ]
    },
    pasos: [
      "Crea un objeto con 'personaje datos' o 'instrucción JS'.",
      "Lee o modifica una de sus propiedades e imprímela en consola."
    ],
    ejemplo: "<script>\nconst heroe = { nombre: \"Bloqui\", nivel: 1 };\nheroe.nivel = 2;\nconsole.log(heroe.nombre);\nconsole.log(heroe.nivel);\n</script>",
    mision: "Crea un objeto con propiedades, lee una propiedad con punto (.) e imprímela en consola.",
    codigoInicial: "<h2 id=\"tareas\">Gestor de Tareas (Consola)</h2>\n<p>Organiza objetos dentro de arrays.</p>",
    solucion: "<h2 id=\"tareas\">Gestor de Tareas (Consola)</h2>\n<p>Organiza objetos dentro de arrays.</p>\n<script>\nconst tarea = { titulo: \"Aprender JS\", hecha: false };\nconsole.log(tarea.titulo);\n</script>",
    labLibre: ["bw_js_obj", "bw_js_func_ret", "bw_js_arr", "bw_js_code", "bw_js_log"],
    boss: "Proyecto Módulo 3 (Boss): Crea un gestor de lista de tareas en consola usando un array de objetos ([{ titulo, hecha }]), una función para agregar tarea, otra para completar o listar tareas, e imprime la lista organizada en consola.",
    bossChecklist: [
      "Array con objetos de tareas ({ titulo, hecha })",
      "Función para agregar tarea al array",
      "Modificación de propiedad de un objeto",
      "Listado impreso en consola"
    ],
    pistas: [
      "Ejemplo: const tareas = [{ titulo: \"HTML\", hecha: true }];",
      "Crea una función agregarTarea(t) que haga tareas.push({ titulo: t, hecha: false });"
    ],
    quiz: [
      { q: "¿Cómo accedes a la propiedad `edad` del objeto `const user = { nombre: \"Ana\", edad: 18 }`?", opciones: ["`user.edad` o `user[\"edad\"]`", "`user[0]`", "`user->edad`"], correcta: 0 },
      { q: "¿Cómo se llama una función guardada como propiedad dentro de un objeto?", opciones: ["Método", "Selector", "Atributo CSS"], correcta: 0 },
      { q: "¿Qué ocurre si haces `heroe.puntos = 100` en un objeto que no tenía la propiedad `puntos`?", opciones: ["JavaScript agrega automáticamente la nueva propiedad `puntos` al objeto", "Lanza un error siempre", "Borra el objeto"], correcta: 0 },
      { q: "En `const lista = [{ id: 1, texto: \"Leer\" }, { id: 2, texto: \"Probar\" }]`, ¿cómo obtienes `\"Probar\"`?", opciones: ["`lista[1].texto`", "`lista.texto[2]`", "`lista[2].texto`"], correcta: 0 },
      { q: "¿Cuándo conviene usar un Objeto en vez de un Array simple?", opciones: ["Cuando quieres describir una entidad con propiedades nombradas (nombre, precio, stock)", "Cuando solo necesitas un número del 1 al 10", "Nunca"], correcta: 0 }
    ]
  },

  // ==================== MÓDULO 4. JAVASCRIPT Y EL DOM ====================
  {
    id: "js-16",
    curso: "js",
    orden: 16,
    modulo: 4,
    moduloTitulo: "Módulo 4 · JavaScript y el DOM",
    titulo: "Introducción al DOM",
    dificultad: "Media",
    xp: 45,
    concepto: "Qué es el DOM (Document Object Model), árbol de nodos y conexión entre JS y HTML.",
    intro: {
      parrafos: [
        "Cuando el navegador carga tu HTML, construye en memoria un árbol de objetos llamado DOM (Document Object Model), donde document es la raíz y cada etiqueta (<h1>, <p>, <button>) es un nodo manipulable.",
        "JavaScript usa el objeto global document para leer y transformar ese árbol en vivo, sin tener que recargar la página.",
        "A partir de esta etapa usarás bloques + la Consola + la vista previa (botón del ojo) para ver tus cambios directamente sobre la página web."
      ],
      tips: [
        "document representa toda la página cargada en el navegador.",
        "Pulsa el botón del ojo en la barra del editor para ver cómo el DOM cambia en vivo.",
        "Asegúrate de que el id que buscas en JS exista en tu pestaña index.html."
      ]
    },
    pasos: [
      "Revisa los elementos HTML de index.html (#titulo y #desc).",
      "Usa 'cambiar texto id' o document para modificar #titulo desde logica.js."
    ],
    ejemplo: "<h1 id=\"titulo\">Antes</h1>\n<script>\nconsole.log(document.title);\ndocument.getElementById(\"titulo\").textContent = \"Modificado por el DOM\";\n</script>",
    mision: "Accede al objeto document para cambiar el contenido de #titulo e imprime algo del DOM en consola.",
    codigoInicial: "<h1 id=\"titulo\">Título original</h1>\n<p id=\"desc\">Párrafo original</p>",
    solucion: "<h1 id=\"titulo\">Título original</h1>\n<p id=\"desc\">Párrafo original</p>\n<script>\nconsole.log(document.body.tagName);\ndocument.getElementById(\"titulo\").textContent = \"¡DOM conectado!\";\n</script>",
    labLibre: ["bw_js_text", "bw_js_qs", "bw_js_log", "bw_js_code"],
    boss: "Reto Boss de Rocket: Inspecciona el árbol DOM imprimiendo document.title o document.body.children.length en consola y actualiza al menos 2 elementos distintos (#titulo y #desc) desde logica.js.",
    bossChecklist: [
      "Lectura de propiedad del objeto document en consola",
      "Actualización de #titulo desde JS",
      "Actualización de #desc desde JS"
    ],
    pistas: [
      "En 'depurar ver' escribe document.title o document.body.children.length.",
      "Usa dos bloques 'cambiar texto id' para #titulo y #desc."
    ],
    quiz: [
      { q: "¿Qué significan las siglas DOM?", opciones: ["Document Object Model", "Data Order Manager", "Dynamic Output Mode"], correcta: 0 },
      { q: "¿Cuál es el objeto raíz que usa JavaScript para acceder a la página HTML?", opciones: ["`document`", "`stylesheet`", "`htmlRoot`"], correcta: 0 },
      { q: "¿Cómo representa el DOM a las etiquetas HTML anidadas?", opciones: ["Como un árbol jerárquico de nodos (padres e hijos)", "Como una sola línea de texto plano", "Como una hoja CSS"], correcta: 0 },
      { q: "¿Qué ocurre en la página cuando JS modifica un nodo del DOM?", opciones: ["El navegador actualiza la vista al instante sin recargar la página", "Se descarga de nuevo el archivo HTML", "Solo cambia cuando reinicias la computadora"], correcta: 0 },
      { q: "¿Por qué es importante que el script se ejecute cuando los elementos HTML ya existen?", opciones: ["Si el elemento aún no existe en el DOM, el selector devolverá `null`", "Para ahorrar batería", "Para activar Flexbox"], correcta: 0 }
    ]
  },
  {
    id: "js-17",
    curso: "js",
    orden: 17,
    modulo: 4,
    moduloTitulo: "Módulo 4 · JavaScript y el DOM",
    titulo: "Seleccionar elementos del DOM",
    dificultad: "Media",
    xp: 45,
    concepto: "getElementById(), querySelector() y querySelectorAll() para seleccionar por ID, clase o etiqueta.",
    intro: {
      parrafos: [
        "Antes de cambiar algo en la página debes seleccionarlo. getElementById(\"id\") busca directamente por su atributo id (el más rápido).",
        "querySelector(\"selector\") usa cualquier selector CSS (.tarjeta, #hero, nav a) y devuelve la PRIMERA coincidencia que encuentre.",
        "Si quieres trabajar con varios elementos a la vez (por ejemplo todas las tarjetas .item), usa querySelectorAll(\".item\"), que devuelve una lista (NodeList) que puedes recorrer con forEach."
      ],
      tips: [
        "En getElementById NO pongas #; en querySelector SÍ debes poner # para id o . para clase.",
        "querySelectorAll devuelve una lista incluso si solo hay 1 elemento.",
        "Usa 'selector CSS cambiar texto' (querySelector) y 'instrucción JS' para querySelectorAll."
      ]
    },
    pasos: [
      "Selecciona el elemento .nota con 'selector CSS cambiar texto' (querySelector).",
      "Cuenta cuántos .item hay usando querySelectorAll('.item').length."
    ],
    ejemplo: "<p class=\"nota\">Antes</p>\n<li class=\"item\">A</li>\n<li class=\"item\">B</li>\n<script>\ndocument.querySelector(\".nota\").textContent = \"Seleccionado por clase\";\nconsole.log(document.querySelectorAll(\".item\").length);\n</script>",
    mision: "Selecciona elementos usando querySelector() y comprueba cuántos hay con querySelectorAll().",
    codigoInicial: "<h2 id=\"cabecera\">Cabecera</h2>\n<p class=\"nota\">Nota inicial</p>\n<ul>\n  <li class=\"item\">Item 1</li>\n  <li class=\"item\">Item 2</li>\n  <li class=\"item\">Item 3</li>\n</ul>",
    solucion: "<h2 id=\"cabecera\">Cabecera</h2>\n<p class=\"nota\">Nota inicial</p>\n<ul>\n  <li class=\"item\">Item 1</li>\n  <li class=\"item\">Item 2</li>\n  <li class=\"item\">Item 3</li>\n</ul>\n<script>\ndocument.querySelector(\".nota\").textContent = \"¡Actualizado!\";\nconsole.log(document.querySelectorAll(\".item\").length);\n</script>",
    labLibre: ["bw_js_qs", "bw_js_text", "bw_js_code", "bw_js_log"],
    boss: "Reto Boss de Rocket: Usa los 3 métodos de selección en la misma página: getElementById(\"cabecera\"), querySelector(\".nota\") y querySelectorAll(\".item\") con forEach para modificar todos los ítems de la lista.",
    bossChecklist: [
      "Uso de getElementById()",
      "Uso de querySelector()",
      "Uso de querySelectorAll() con forEach",
      "Todos los .item modificados en pantalla"
    ],
    pistas: [
      "Con 'instrucción JS': document.querySelectorAll('.item').forEach((el, i) => el.textContent = 'Elemento ' + (i + 1));",
      "Usa 'cambiar texto id' para getElementById y 'selector CSS cambiar texto' para querySelector."
    ],
    quiz: [
      { q: "¿Cuál es el error en `document.getElementById(\"#titulo\")`?", opciones: ["`getElementById` no lleva `#`, debe escribirse `\"titulo\"`", "Debe llevar un punto `.titulo`", "No existe `getElementById`"], correcta: 0 },
      { q: "¿Qué devuelve `document.querySelector(\".card\")` si hay 5 tarjetas con clase `.card`?", opciones: ["Únicamente la primera tarjeta `.card` del documento", "Un array con las 5 tarjetas", "`undefined`"], correcta: 0 },
      { q: "¿Qué método devuelve TODOS los elementos que coinciden con un selector CSS?", opciones: ["`querySelectorAll()`", "`querySelector()`", "`getElementById()`"], correcta: 0 },
      { q: "¿Qué devuelve `querySelector()` cuando no encuentra ningún elemento?", opciones: ["`null`", "`[]`", "`0`"], correcta: 0 },
      { q: "¿Qué método puedes usar directamente sobre la lista que devuelve `querySelectorAll()`?", opciones: ["`.forEach()`", "`.push()`", "`.pop()`"], correcta: 0 }
    ]
  },
  {
    id: "js-18",
    curso: "js",
    orden: 18,
    modulo: 4,
    moduloTitulo: "Módulo 4 · JavaScript y el DOM",
    titulo: "Modificar contenido y atributos",
    dificultad: "Media",
    xp: 45,
    concepto: "textContent, innerHTML, value, getAttribute() y setAttribute() para textos, enlaces e imágenes.",
    intro: {
      parrafos: [
        "Para cambiar lo que muestra un elemento tienes dos opciones: textContent (inserta texto plano seguro, ideal casi siempre) e innerHTML (interpreta etiquetas HTML internas como <strong>).",
        "Para leer o escribir el texto de un campo de formulario (<input> o <textarea>) se usa la propiedad .value, no textContent.",
        "Para leer o cambiar atributos HTML como href en enlaces <a> o src/alt en imágenes <img>, usa getAttribute(\"href\") y setAttribute(\"src\", \"nueva.png\")."
      ],
      tips: [
        "Prefiere textContent si el texto viene del usuario para evitar inyección HTML (XSS).",
        "Usa .value para leer o limpiar un <input>.",
        "Usa setAttribute() para cambiar enlaces, imágenes o atributos data-* dinámicamente."
      ]
    },
    pasos: [
      "Cambia el texto de #estado con textContent.",
      "Cambia el atributo href de #enlace usando setAttribute()."
    ],
    ejemplo: "<a id=\"enlace\" href=\"https://example.com\">Ir</a>\n<script>\nconst a = document.getElementById(\"enlace\");\na.setAttribute(\"href\", \"https://developer.mozilla.org\");\na.textContent = \"Ir a MDN\";\n</script>",
    mision: "Modifica el contenido de un elemento y actualiza un atributo HTML con setAttribute().",
    codigoInicial: "<h2 id=\"titulo\">Perfil</h2>\n<div id=\"caja\">Sin formato</div>\n<a id=\"enlace\" href=\"https://example.com\">Enlace antiguo</a>",
    solucion: "<h2 id=\"titulo\">Perfil</h2>\n<div id=\"caja\">Sin formato</div>\n<a id=\"enlace\" href=\"https://example.com\">Enlace antiguo</a>\n<script>\ndocument.getElementById(\"titulo\").textContent = \"Perfil Actualizado\";\ndocument.getElementById(\"enlace\").setAttribute(\"href\", \"https://blockweb.dev\");\n</script>",
    labLibre: ["bw_js_text", "bw_js_qs", "bw_js_code"],
    boss: "Reto Boss de Rocket: Usa textContent en #titulo, innerHTML (incluyendo una etiqueta como <strong>) en #caja, lee un atributo con getAttribute() en consola y actualiza el href o target de #enlace con setAttribute().",
    bossChecklist: [
      "textContent aplicado en #titulo",
      "innerHTML con etiqueta HTML en #caja",
      "Lectura con getAttribute()",
      "Actualización con setAttribute()"
    ],
    pistas: [
      "En 'instrucción JS': document.getElementById('caja').innerHTML = '<strong>Listo</strong>';",
      "Y para atributos: console.log(document.getElementById('enlace').getAttribute('href'));"
    ],
    quiz: [
      { q: "¿Cuál es la diferencia entre `textContent` e `innerHTML`?", opciones: ["`textContent` inserta texto literal; `innerHTML` interpreta etiquetas HTML dentro de la cadena", "`innerHTML` solo funciona en `<input>`", "Son idénticos"], correcta: 0 },
      { q: "¿Qué propiedad lees para obtener lo que el usuario escribió en un `<input>`?", opciones: ["`input.value`", "`input.textContent`", "`input.innerHTML`"], correcta: 0 },
      { q: "¿Cómo cambias el atributo `src` de una imagen `img` desde JavaScript?", opciones: ["`img.setAttribute(\"src\", \"foto2.png\")`", "`img.textContent = \"foto2.png\"`", "`img.innerHTML = \"foto2.png\"`"], correcta: 0 },
      { q: "¿Por qué es más seguro usar `textContent` al mostrar texto escrito por usuarios?", opciones: ["Evita que se ejecute HTML o scripts maliciosos (XSS)", "Acelera las animaciones CSS", "No requiere seleccionar el elemento"], correcta: 0 },
      { q: "¿Qué devuelve `enlace.getAttribute(\"href\")`?", opciones: ["El valor actual del atributo `href` en el HTML", "El texto visible del enlace", "Siempre `true`"], correcta: 0 }
    ]
  },
  {
    id: "js-19",
    curso: "js",
    orden: 19,
    modulo: 4,
    moduloTitulo: "Módulo 4 · JavaScript y el DOM",
    titulo: "Modificar estilos y clases",
    dificultad: "Media",
    xp: 50,
    concepto: "Propiedad style y classList (add, remove, toggle, contains) para estados visuales dinámicos.",
    intro: {
      parrafos: [
        "JavaScript puede cambiar la apariencia de un elemento directamente mediante el.style.backgroundColor = \"#FFC700\" (usando camelCase en propiedades CSS con guion).",
        "Sin embargo, la práctica profesional es definir clases en CSS (como .activo o .oscuro) y prenderlas o apagarlas desde JS con classList.",
        "classList tiene cuatro métodos clave: add(\"clase\") añade, remove(\"clase\") quita, toggle(\"clase\") alterna (si está la quita, si no está la pone) y contains(\"clase\") comprueba si la tiene."
      ],
      tips: [
        "En element.style usa camelCase: backgroundColor en vez de background-color.",
        "classList.toggle() es ideal para menús desplegables, favoritos o modo oscuro.",
        "Usa el bloque 'clase en id acción' para trabajar con classList."
      ]
    },
    pasos: [
      "Usa 'al hacer clic en' sobre #btn.",
      "Dentro coloca 'clase en id acción' con toggle sobre #caja."
    ],
    ejemplo: "<div id=\"caja\">Caja</div>\n<button id=\"btn\">Alternar</button>\n<script>\ndocument.getElementById(\"btn\").onclick = () => {\n  document.getElementById(\"caja\").classList.toggle(\"activo\");\n};\n</script>",
    mision: "Alterna una clase CSS en #caja al hacer clic usando classList.toggle() o classList.add().",
    codigoInicial: "<div id=\"caja\" class=\"card\">Panel dinámico</div>\n<button id=\"btn\">Cambiar estado</button>",
    solucion: "<div id=\"caja\" class=\"card\">Panel dinámico</div>\n<button id=\"btn\">Cambiar estado</button>\n<script>\ndocument.getElementById(\"btn\").onclick = function() {\n  document.getElementById(\"caja\").classList.toggle(\"activo\");\n};\n</script>",
    labLibre: ["bw_js_class", "bw_js_onclick", "bw_js_code"],
    boss: "Reto Boss de Rocket: Combina estilos directos (.style.color o .style.backgroundColor) con al menos 2 operaciones de classList (add/remove/toggle) y verifica con classList.contains() en consola al hacer clic en #btn.",
    bossChecklist: [
      "Uso de classList.toggle() o add()/remove()",
      "Modificación directa con .style",
      "Comprobación con classList.contains()",
      "Conectado a un clic en #btn"
    ],
    pistas: [
      "En 'instrucción JS' dentro del clic: const el = document.getElementById('caja'); el.style.backgroundColor = '#FFC700'; console.log(el.classList.contains('activo'));",
      "Usa también el bloque 'clase en id acción'."
    ],
    quiz: [
      { q: "¿Qué hace `elemento.classList.toggle(\"activo\")`?", opciones: ["Si la clase `activo` existe la quita; si no existe la agrega", "Borra todas las clases del elemento", "Cambia el `id` del elemento"], correcta: 0 },
      { q: "¿Cómo se escribe la propiedad CSS `background-color` al modificarla con `.style` en JS?", opciones: ["`el.style.backgroundColor` (camelCase)", "`el.style.background-color`", "`el.style.bg_color`"], correcta: 0 },
      { q: "¿Qué devuelve `el.classList.contains(\"oculta\")`?", opciones: ["`true` o `false` según si tiene esa clase", "El número de clases", "El código CSS de la clase"], correcta: 0 },
      { q: "¿Por qué suele preferirse `classList` sobre modificar muchas propiedades en `.style`?", opciones: ["Mantiene el diseño en CSS y el código JS mucho más limpio y mantenible", "Porque `.style` no funciona con colores", "Porque `classList` no necesita CSS"], correcta: 0 },
      { q: "¿Qué método quita una clase específica sin afectar a las demás clases del elemento?", opciones: ["`classList.remove(\"nombre\")`", "`className = \"\"`", "`style.display = \"none\"`"], correcta: 0 }
    ]
  },
  {
    id: "js-20",
    curso: "js",
    orden: 20,
    modulo: 4,
    moduloTitulo: "Módulo 4 · JavaScript y el DOM · Proyecto Tarjetas",
    titulo: "Crear y eliminar elementos dinámicos",
    dificultad: "Dificil",
    xp: 60,
    concepto: "document.createElement(), append() / appendChild() y remove() para construir interfaces vivas.",
    intro: {
      parrafos: [
        "No todo el HTML tiene que existir desde el principio. JavaScript puede fabricar nuevas etiquetas al vuelo con document.createElement(\"div\").",
        "Una vez creado el elemento, configuras su texto o clases (el.textContent = \"...\") y lo insertas en un contenedor existente del DOM usando append() o appendChild().",
        "Para eliminar un elemento existente de la página basta con llamar a elemento.remove() (o padre.removeChild(hijo))."
      ],
      tips: [
        "Crear un elemento con createElement() no lo muestra hasta que lo insertas con append/appendChild.",
        "Usa el bloque 'crear <tag> texto dentro de' para fabricar elementos al instante.",
        "En este proyecto de módulo construirás un tablero donde puedes agregar y borrar tarjetas dinámicamente."
      ]
    },
    pasos: [
      "Usa 'al hacer clic en' #agregar.",
      "Dentro coloca 'crear <p/li> texto dentro de #contenedor'."
    ],
    ejemplo: "<div id=\"contenedor\"></div>\n<button id=\"agregar\">Añadir tarjeta</button>\n<script>\ndocument.getElementById(\"agregar\").onclick = () => {\n  const p = document.createElement(\"p\");\n  p.textContent = \"Nueva tarjeta\";\n  document.getElementById(\"contenedor\").appendChild(p);\n};\n</script>",
    mision: "Crea un nuevo elemento en el DOM usando createElement() y appendChild() dentro de #contenedor.",
    codigoInicial: "<button id=\"agregar\">+ Nueva tarjeta</button>\n<button id=\"borrar\">Eliminar última</button>\n<div id=\"contenedor\"></div>",
    solucion: "<button id=\"agregar\">+ Nueva tarjeta</button>\n<button id=\"borrar\">Eliminar última</button>\n<div id=\"contenedor\"></div>\n<script>\ndocument.getElementById(\"agregar\").onclick = function() {\n  const el = document.createElement(\"div\");\n  el.textContent = \"Tarjeta dinámica\";\n  document.getElementById(\"contenedor\").appendChild(el);\n};\n</script>",
    labLibre: ["bw_js_dom_create", "bw_js_onclick", "bw_js_code", "bw_js_class"],
    boss: "Proyecto Módulo 4 (Boss): Implementa la página interactiva de tarjetas: botón #agregar que crea tarjetas con createElement() + appendChild()/append() dentro de #contenedor, y botón #borrar que elimina una tarjeta del DOM usando .remove().",
    bossChecklist: [
      "Creación dinámica con createElement()",
      "Inserción con appendChild() o append()",
      "Botón #agregar funcional",
      "Botón #borrar usando .remove() en un elemento"
    ],
    pistas: [
      "Para #borrar usa 'al hacer clic en' borrar y dentro 'instrucción JS': document.querySelector('#contenedor > *')?.remove();",
      "Prueba pulsar '+ Nueva tarjeta' y 'Eliminar última' en la vista previa (ojo)."
    ],
    quiz: [
      { q: "¿Qué devuelve `document.createElement(\"li\")`?", opciones: ["Un nuevo nodo `<li>` en memoria listo para configurar e insertar en el DOM", "Lo inserta automáticamente al final del `<body>`", "Un string con texto HTML"], correcta: 0 },
      { q: "¿Qué métodos insertan un nodo recién creado dentro de un elemento padre?", opciones: ["`appendChild()` o `append()`", "`createElement()`", "`querySelector()`"], correcta: 0 },
      { q: "¿Cómo eliminas directamente un elemento `tarjeta` del DOM moderno?", opciones: ["`tarjeta.remove()`", "`tarjeta.delete()`", "`tarjeta.display = \"none\"`"], correcta: 0 },
      { q: "¿Cuál ventaja tiene `append()` frente a `appendChild()`?", opciones: ["`append()` permite insertar múltiples nodos y strings de texto a la vez", "`appendChild()` borra los hijos anteriores", "No hay diferencia"], correcta: 0 },
      { q: "Si creas `const p = document.createElement('p')` pero olvidas usar `appendChild`, ¿qué ves en pantalla?", opciones: ["Nada, porque el nodo sigue solo en memoria fuera del árbol DOM", "Aparece arriba del `<h1>`", "Da error de sintaxis"], correcta: 0 }
    ]
  },

  // ==================== MÓDULO 5. EVENTOS, FORMULARIOS Y FUNCIONALIDADES ====================
  {
    id: "js-21",
    curso: "js",
    orden: 21,
    modulo: 5,
    moduloTitulo: "Módulo 5 · Eventos, formularios y funcionalidades",
    titulo: "Eventos con addEventListener",
    dificultad: "Media",
    xp: 50,
    concepto: "addEventListener(), eventos de clic, teclado (keydown), mouseover e información del evento.",
    intro: {
      parrafos: [
        "Los eventos son avisos que dispara el navegador cuando algo sucede: el usuario hace clic (click), presiona una tecla (keydown), pasa el ratón (mouseover) o termina de cargar la página.",
        "La forma profesional de escuchar eventos es elemento.addEventListener(\"click\", funcion). A diferencia de onclick, permite conectar múltiples escuchadores sin sobrescribirse.",
        "Cada manejador recibe un objeto evento (e) con detalles útiles, como e.key para saber qué tecla se presionó o e.target para saber qué elemento recibió la acción."
      ],
      tips: [
        "addEventListener permite añadir varios listeners al mismo botón sin borrar los anteriores.",
        "En eventos de teclado (keydown o input), e.key o e.target.value te dan lo que escribió el usuario.",
        "Usa el bloque 'addEventListener en ... evento ...' para conectar tus acciones."
      ]
    },
    pasos: [
      "Usa 'addEventListener en #btn evento click'.",
      "Actualiza el texto de #salida al dispararse el evento."
    ],
    ejemplo: "<button id=\"btn\">Tócame</button>\n<p id=\"salida\">Esperando evento...</p>\n<script>\ndocument.getElementById(\"btn\").addEventListener(\"click\", () => {\n  document.getElementById(\"salida\").textContent = \"¡Evento click capturado!\";\n});\n</script>",
    mision: "Conecta un listener usando addEventListener() en #btn para responder al evento click.",
    codigoInicial: "<button id=\"btn\">Disparar evento</button>\n<input id=\"campo\" placeholder=\"Presiona una tecla\" />\n<p id=\"salida\">Sin eventos aún</p>",
    solucion: "<button id=\"btn\">Disparar evento</button>\n<input id=\"campo\" placeholder=\"Presiona una tecla\" />\n<p id=\"salida\">Sin eventos aún</p>\n<script>\ndocument.getElementById(\"btn\").addEventListener(\"click\", function() {\n  document.getElementById(\"salida\").textContent = \"¡Clic detectado!\";\n});\n</script>",
    labLibre: ["bw_js_event", "bw_js_text", "bw_js_class", "bw_js_code"],
    boss: "Reto Boss de Rocket: Conecta al menos 2 tipos distintos de addEventListener: un evento click en #btn que actualice #salida, y un evento keydown o input en #campo que lea e.key o e.target.value y lo muestre en pantalla o consola.",
    bossChecklist: [
      "addEventListener('click', ...) en #btn",
      "Segundo addEventListener ('keydown' o 'input') en #campo",
      "Lectura del objeto evento (e.key o e.target)",
      "Actualización visible en #salida"
    ],
    pistas: [
      "Usa dos bloques 'addEventListener': uno para #btn (click) y otro para #campo (keydown o input).",
      "Dentro del segundo usa 'instrucción JS': document.getElementById('salida').textContent = e.key || e.target.value;"
    ],
    quiz: [
      { q: "¿Qué ventaja tiene `addEventListener(\"click\", fn)` sobre `btn.onclick = fn`?", opciones: ["Permite registrar múltiples funciones en el mismo evento sin sobrescribir las anteriores", "No necesita seleccionar el elemento", "Solo funciona en imágenes"], correcta: 0 },
      { q: "¿Qué evento se dispara al presionar una tecla en un campo o documento?", opciones: ["`keydown`", "`mouseover`", "`submit`"], correcta: 0 },
      { q: "Dentro de un manejador `function(e)`, ¿qué propiedad indica qué tecla se presionó en `keydown`?", opciones: ["`e.key`", "`e.click`", "`e.value`"], correcta: 0 },
      { q: "¿Qué evento se dispara cuando el cursor entra sobre un elemento?", opciones: ["`mouseover` (o `mouseenter`)", "`keydown`", "`blur`"], correcta: 0 },
      { q: "¿Qué es `e.target` en un evento?", opciones: ["La referencia exacta al elemento HTML que originó el evento", "La dirección URL de la página", "El tiempo que tardó el script"], correcta: 0 }
    ]
  },
  {
    id: "js-22",
    curso: "js",
    orden: 22,
    modulo: 5,
    moduloTitulo: "Módulo 5 · Eventos, formularios y funcionalidades · Proyecto Form",
    titulo: "Formularios con JavaScript",
    dificultad: "Media",
    xp: 50,
    concepto: "Evento submit, e.preventDefault(), lectura de campos, validación y mensajes de error.",
    intro: {
      parrafos: [
        "Cuando envías un <form>, el navegador intenta recargar la página por defecto. En aplicaciones modernas interceptamos el evento submit y llamamos a e.preventDefault() para procesarlo con JS sin recargar.",
        "Después leemos el .value de cada campo (aplicando .trim() para quitar espacios vacíos) y comprobamos reglas como que no esté vacío o que el correo contenga @.",
        "Si hay un fallo, mostramos un mensaje de error claro en el DOM sin perder lo que el usuario ya escribió."
      ],
      tips: [
        "Sin e.preventDefault(), la página se recarga y se pierden todas las variables JS.",
        "El bloque 'addEventListener' con evento submit añade e.preventDefault() automáticamente.",
        "Usa .trim() para evitar que alguien envíe un campo lleno de puros espacios."
      ]
    },
    pasos: [
      "Escucha el evento submit en #f usando 'addEventListener' o 'validar form'.",
      "Valida los datos y muestra el resultado en #err."
    ],
    ejemplo: "<form id=\"f\"><input id=\"e\" placeholder=\"Email\"><button>Enviar</button></form>\n<p id=\"err\"></p>\n<script>\ndocument.getElementById(\"f\").addEventListener(\"submit\", (e) => {\n  e.preventDefault();\n  const v = document.getElementById(\"e\").value.trim();\n  document.getElementById(\"err\").textContent = v.includes(\"@\") ? \"¡Válido!\" : \"Correo inválido\";\n});\n</script>",
    mision: "Intercepta el envío del formulario #f con preventDefault(), valida un campo y muestra el mensaje en #err.",
    codigoInicial: "<form id=\"f\">\n  <input id=\"e\" placeholder=\"Tu correo\" />\n  <input id=\"p\" type=\"password\" placeholder=\"Clave (mín 4)\" />\n  <button type=\"submit\">Registrar</button>\n</form>\n<p id=\"err\"></p>",
    solucion: "<form id=\"f\">\n  <input id=\"e\" placeholder=\"Tu correo\" />\n  <input id=\"p\" type=\"password\" placeholder=\"Clave (mín 4)\" />\n  <button type=\"submit\">Registrar</button>\n</form>\n<p id=\"err\"></p>\n<script>\ndocument.getElementById(\"f\").onsubmit = e => {\n  e.preventDefault();\n  const em = document.getElementById(\"e\").value;\n  document.getElementById(\"err\").textContent = em.includes(\"@\") ? \"¡Correcto!\" : \"Email inválido\";\n};\n</script>",
    labLibre: ["bw_js_event", "bw_js_validate", "bw_js_ifelse", "bw_js_code"],
    boss: "Proyecto Módulo 5A (Boss): Crea un formulario inteligente completo que capture submit con e.preventDefault(), valide tanto el correo (#e debe incluir '@') como la longitud de la contraseña (#p >= 4 caracteres), y muestre mensajes distintos de error o éxito en #err.",
    bossChecklist: [
      "Evento submit con e.preventDefault()",
      "Validación del campo correo (#e)",
      "Validación de longitud en contraseña (#p)",
      "Mensajes dinámicos de error/éxito en #err"
    ],
    pistas: [
      "Usa 'addEventListener' en #f con evento submit (ya incluye e.preventDefault()).",
      "Dentro verifica con 'instrucción JS' o 'si... si no' que p.value.length >= 4 y e.value.includes('@')."
    ],
    quiz: [
      { q: "¿Qué ocurre si NO llamas a `e.preventDefault()` al manejar el evento `submit` de un formulario?", opciones: ["El navegador recarga o redirige la página y reinicia el JavaScript", "El botón deja de funcionar", "Se borra el CSS"], correcta: 0 },
      { q: "¿En qué elemento HTML debes escuchar el evento `submit`?", opciones: ["En el elemento `<form>`", "En el `<input>` de texto", "En el `<title>`"], correcta: 0 },
      { q: "¿Para qué sirve `.trim()` al validar `input.value.trim()`?", opciones: ["Elimina espacios en blanco al inicio y al final del texto", "Convierte el texto a mayúsculas", "Comprueba si incluye arroba"], correcta: 0 },
      { q: "¿Cómo compruebas en JS que una contraseña `pass` tenga al menos 6 caracteres?", opciones: ["`pass.length >= 6`", "`pass.size() >= 6`", "`pass >= 6`"], correcta: 0 },
      { q: "¿Por qué validamos en JavaScript además de usar `required` en HTML?", opciones: ["Para dar mensajes de error personalizados, validar reglas complejas y evitar recargas", "Porque `required` no existe en HTML5", "Para ocultar el formulario"], correcta: 0 }
    ]
  },
  {
    id: "js-23",
    curso: "js",
    orden: 23,
    modulo: 5,
    moduloTitulo: "Módulo 5 · Eventos, formularios y funcionalidades",
    titulo: "Eventos avanzados (Propagación y Delegación)",
    dificultad: "Dificil",
    xp: 55,
    concepto: "Bubbling, capturing, stopPropagation(), delegación de eventos en el padre y CustomEvent.",
    intro: {
      parrafos: [
        "Cuando haces clic en un botón dentro de un <div>, el evento primero baja (capturing) y luego sube desde el hijo hacia sus padres (bubbling). Por eso un clic en un hijo también dispara listeners del padre, a menos que llames a e.stopPropagation().",
        "La delegación de eventos aprovecha este burbujeo: en vez de poner 100 listeners en 100 botones de una lista, pones UN solo listener en el contenedor padre <ul> y revisas e.target.",
        "Además puedes crear tus propios eventos de negocio con new CustomEvent(\"mi-evento\", { detail: ... }) y dispararlos con dispatchEvent()."
      ],
      tips: [
        "La delegación de eventos funciona incluso para elementos creados dinámicamente después.",
        "e.target.matches('li') o e.target.closest('button') te confirman qué hijo fue tocado.",
        "Usa 'addEventListener' en el padre #lista para delegar clics de todos sus hijos."
      ]
    },
    pasos: [
      "Coloca un addEventListener('click', ...) en el padre #lista.",
      "Detecta el hijo tocado con e.target e imprímelo o cámbiale una clase."
    ],
    ejemplo: "<ul id=\"lista\"><li>Uno</li><li>Dos</li></ul>\n<script>\ndocument.getElementById(\"lista\").addEventListener(\"click\", (e) => {\n  if (e.target.tagName === \"LI\") console.log(e.target.textContent);\n});\n</script>",
    mision: "Implementa delegación de eventos escuchando en el padre #lista y comprobando e.target.",
    codigoInicial: "<ul id=\"lista\">\n  <li class=\"op\">Opción A</li>\n  <li class=\"op\">Opción B</li>\n  <li class=\"op\">Opción C</li>\n</ul>\n<p id=\"elegido\">Haz clic en una opción</p>",
    solucion: "<ul id=\"lista\">\n  <li class=\"op\">Opción A</li>\n  <li class=\"op\">Opción B</li>\n  <li class=\"op\">Opción C</li>\n</ul>\n<p id=\"elegido\">Haz clic en una opción</p>\n<script>\ndocument.getElementById(\"lista\").addEventListener(\"click\", function(e) {\n  if (e.target.matches(\".op\")) document.getElementById(\"elegido\").textContent = e.target.textContent;\n});\n</script>",
    labLibre: ["bw_js_event", "bw_js_code", "bw_js_class", "bw_js_log"],
    boss: "Reto Boss de Rocket: Implementa delegación de eventos en #lista comprobando e.target.matches('.op') (o tagName), detén la propagación si es necesario o dispara un CustomEvent con dispatchEvent() que actualice #elegido y registre en consola.",
    bossChecklist: [
      "Listener único en el contenedor padre #lista",
      "Comprobación de e.target (.matches o tagName)",
      "Uso de CustomEvent + dispatchEvent o stopPropagation()",
      "Actualización de #elegido y log en consola"
    ],
    pistas: [
      "Ejemplo CustomEvent: window.dispatchEvent(new CustomEvent('elegido', { detail: e.target.textContent }));",
      "Con delegación un solo listener en #lista maneja todos los <li>."
    ],
    quiz: [
      { q: "¿Qué es el `bubbling` (burbujeo) de eventos?", opciones: ["El evento sube desde el elemento hijo donde ocurrió hacia sus elementos padres", "El evento borra el DOM", "El evento solo ocurre en CSS"], correcta: 0 },
      { q: "¿En qué consiste la delegación de eventos?", opciones: ["Colocar un solo listener en un contenedor padre y detectar el hijo exacto mediante `e.target`", "Poner un listener duplicado en cada etiqueta", "Desactivar todos los clics"], correcta: 0 },
      { q: "¿Qué método impide que un evento siga subiendo hacia sus padres?", opciones: ["`e.stopPropagation()`", "`e.preventDefault()`", "`e.remove()`"], correcta: 0 },
      { q: "¿Por qué la delegación de eventos funciona con elementos creados con `createElement()` después de cargar la página?", opciones: ["Porque el listener vive en el padre que ya existía y captura el burbujeo de nuevos hijos", "Porque `createElement` copia los listeners del `<body>`", "No funciona con elementos nuevos"], correcta: 0 },
      { q: "¿Cómo se dispara manualmente un evento personalizado `miEvento`?", opciones: ["`elemento.dispatchEvent(new CustomEvent(\"miEvento\"))`", "`elemento.sendEvent(\"miEvento\")`", "`window.alert(\"miEvento\")`"], correcta: 0 }
    ]
  },
  {
    id: "js-24",
    curso: "js",
    orden: 24,
    modulo: 5,
    moduloTitulo: "Módulo 5 · Eventos, formularios y funcionalidades",
    titulo: "Tiempo, fechas y temporizadores",
    dificultad: "Media",
    xp: 50,
    concepto: "Objeto Date, obtener fecha/hora actual, setTimeout(), setInterval(), clearTimeout() y clearInterval().",
    intro: {
      parrafos: [
        "Para trabajar con fechas y horas JavaScript ofrece new Date(), con métodos como getFullYear(), getHours(), getMinutes() y toLocaleTimeString().",
        "Para programar código en el futuro usamos temporizadores: setTimeout(fn, ms) ejecuta la función UNA sola vez tras esperar ms milisegundos (1000 ms = 1 segundo).",
        "setInterval(fn, ms) repite la función cada ms milisegundos (ideal para relojes o cuentas regresivas), y se detiene llamando a clearInterval(id)."
      ],
      tips: [
        "1000 milisegundos equivalen a 1 segundo.",
        "Guarda siempre el id que devuelve setInterval() para poder detenerlo con clearInterval(id).",
        "Usa 'después de ms' (setTimeout) y 'temporizador seg' o 'instrucción JS' para Date/setInterval."
      ]
    },
    pasos: [
      "Obtén la fecha actual con new Date() e imprímela.",
      "Programa una acción retardada usando 'después de ms' (setTimeout)."
    ],
    ejemplo: "<p id=\"reloj\">Cargando hora...</p>\n<script>\nconst ahora = new Date();\nconsole.log(ahora.toLocaleTimeString());\nsetTimeout(() => { console.log(\"¡Pasó 1 segundo!\"); }, 1000);\n</script>",
    mision: "Muestra la fecha u hora usando new Date() y programa un mensaje con setTimeout().",
    codigoInicial: "<h2 id=\"reloj\">Hora actual</h2>\n<button id=\"parar\">Detener</button>",
    solucion: "<h2 id=\"reloj\">Hora actual</h2>\n<button id=\"parar\">Detener</button>\n<script>\nconsole.log(new Date().getFullYear());\nsetTimeout(function() {\n  console.log(\"Listo\");\n}, 1000);\n</script>",
    labLibre: ["bw_js_settimeout", "bw_js_timer", "bw_js_code", "bw_js_log"],
    boss: "Reto Boss de Rocket: Construye un reloj/temporizador vivo: muestra la fecha u hora con new Date() en #reloj, usa setTimeout() para un aviso retardado, y un setInterval() que se pueda detener con clearInterval() al hacer clic en #parar.",
    bossChecklist: [
      "Uso de new Date() para fecha u hora",
      "Temporizador único con setTimeout()",
      "Intervalo repetitivo con setInterval()",
      "Detención limpia con clearInterval()"
    ],
    pistas: [
      "Ejemplo: const id = setInterval(() => { document.getElementById('reloj').textContent = new Date().toLocaleTimeString(); }, 1000);",
      "En el clic de #parar llama a clearInterval(id);"
    ],
    quiz: [
      { q: "¿Cuál es la diferencia entre `setTimeout()` y `setInterval()`?", opciones: ["`setTimeout` ejecuta una sola vez tras la espera; `setInterval` repite cada cierto tiempo", "`setInterval` solo sirve para fechas", "No existe diferencia"], correcta: 0 },
      { q: "¿A cuántos segundos equivalen `2500` milisegundos?", opciones: ["2.5 segundos", "25 segundos", "250 segundos"], correcta: 0 },
      { q: "¿Qué método detiene un intervalo iniciado con `const id = setInterval(...)`?", opciones: ["`clearInterval(id)`", "`stopInterval(id)`", "`breakInterval(id)`"], correcta: 0 },
      { q: "¿Cómo creas un objeto con la fecha y hora exacta del instante actual?", opciones: ["`new Date()`", "`Date.now().year()`", "`new Time()`"], correcta: 0 },
      { q: "¿Qué devuelve `new Date().getFullYear()`?", opciones: ["El año actual con 4 dígitos (ej. 2026)", "El número de mes", "Los milisegundos"], correcta: 0 }
    ]
  },
  {
    id: "js-25",
    curso: "js",
    orden: 25,
    modulo: 5,
    moduloTitulo: "Módulo 5 · Eventos, formularios y funcionalidades · Proyecto Notas",
    titulo: "Almacenamiento local (localStorage)",
    dificultad: "Dificil",
    xp: 60,
    concepto: "localStorage, sessionStorage, setItem(), getItem(), removeItem() y persistencia con JSON.",
    intro: {
      parrafos: [
        "Las variables normales desaparecen al recargar la página. Para guardar información en el navegador usamos Web Storage: localStorage (persiste aunque cierres la pestaña) y sessionStorage (dura solo mientras la pestaña siga abierta).",
        "Ambos funcionan como diccionarios clave-valor con setItem(\"clave\", \"valor\"), getItem(\"clave\") y removeItem(\"clave\").",
        "Como Storage solo guarda texto (String), cuando quieres guardar objetos o arrays de notas primero los conviertes con JSON.stringify() y al leerlos los recuperas con JSON.parse()."
      ],
      tips: [
        "Siempre envuelve llamadas a localStorage en try/catch por si el entorno restringe el almacenamiento.",
        "Para guardar un array o objeto usa JSON.stringify(datos) antes de setItem().",
        "Usa el bloque 'localStorage guardar/leer/borrar' para practicar persistencia."
      ]
    },
    pasos: [
      "Guarda una clave con 'localStorage guardar (setItem)'.",
      "Léela abajo con 'localStorage leer (getItem)' y verifica en consola."
    ],
    ejemplo: "<script>\ntry {\n  localStorage.setItem(\"nota\", \"Comprar pan\");\n  console.log(localStorage.getItem(\"nota\"));\n} catch (e) {}\n</script>",
    mision: "Guarda un dato en localStorage con setItem() y recupéralo con getItem().",
    codigoInicial: "<input id=\"nota\" placeholder=\"Escribe una nota\" />\n<button id=\"guardar\">Guardar nota</button>\n<ul id=\"notas\"></ul>",
    solucion: "<input id=\"nota\" placeholder=\"Escribe una nota\" />\n<button id=\"guardar\">Guardar nota</button>\n<ul id=\"notas\"></ul>\n<script>\nlocalStorage.setItem(\"nota\", \"Primera nota\");\nconsole.log(localStorage.getItem(\"nota\"));\n</script>",
    labLibre: ["bw_js_storage", "bw_js_json", "bw_js_save", "bw_js_code", "bw_js_log"],
    boss: "Proyecto Módulo 5B (Boss): Construye la base de la App de Notas persistente: guarda un array/objeto de notas convertido con JSON.stringify() en localStorage.setItem(), recupéralo con getItem() + JSON.parse(), e incluye una opción de removeItem() o eliminación.",
    bossChecklist: [
      "Uso de localStorage.setItem() y getItem()",
      "Conversión con JSON.stringify() y JSON.parse()",
      "Manejo de eliminación con removeItem() o filtro",
      "Interacción conectada a #nota / #guardar"
    ],
    pistas: [
      "Usa el bloque 'JSON a texto (stringify)' y luego 'localStorage guardar'.",
      "Recuerda que las pruebas de sandbox pueden bloquear localStorage si no hay origen; el bloque 'intentar (try)' lo protege."
    ],
    quiz: [
      { q: "¿Cuál es la diferencia entre `localStorage` y `sessionStorage`?", opciones: ["`localStorage` persiste al cerrar el navegador; `sessionStorage` se borra al cerrar la pestaña", "`sessionStorage` guarda en la base de datos del servidor", "`localStorage` solo guarda números"], correcta: 0 },
      { q: "¿Qué tipo de dato puede almacenar directamente `localStorage.setItem(clave, valor)`?", opciones: ["Únicamente cadenas de texto (String)", "Objetos y funciones binarias directamente", "Solo booleanos"], correcta: 0 },
      { q: "¿Qué par de funciones usas para guardar y luego recuperar un array en `localStorage`?", opciones: ["`JSON.stringify()` al guardar y `JSON.parse()` al leer", "`Number()` y `String()`", "`push()` y `pop()`"], correcta: 0 },
      { q: "¿Qué devuelve `localStorage.getItem(\"noExiste\")`?", opciones: ["`null`", "`0`", "`Error`"], correcta: 0 },
      { q: "¿Qué método elimina una clave específica de `localStorage`?", opciones: ["`localStorage.removeItem(\"clave\")`", "`localStorage.delete(\"clave\")`", "`localStorage.pop(\"clave\")`"], correcta: 0 }
    ]
  },

  // ==================== MÓDULO 6. JAVASCRIPT AVANZADO Y PROYECTOS ====================
  {
    id: "js-26",
    curso: "js",
    orden: 26,
    modulo: 6,
    moduloTitulo: "Módulo 6 · JavaScript avanzado y proyectos",
    titulo: "Scope, Hoisting y Closures",
    dificultad: "Dificil",
    xp: 55,
    concepto: "Scope global, local y de bloque, diferencias let/const/var, hoisting e introducción a closures.",
    intro: {
      parrafos: [
        "El Scope (alcance) determina desde dónde es visible una variable. Una variable global vive fuera de funciones; una local solo existe dentro de su función; y let/const además tienen scope de bloque { } (como dentro de un if o for).",
        "A diferencia de let y const, la vieja palabra var ignora los bloques { } y sufre hoisting (se eleva al inicio como undefined), provocando bugs difíciles de rastrear.",
        "Un Closure ocurre cuando una función interna recuerda las variables de la función externa que la creó, incluso después de que la externa haya terminado (muy usado para contadores privados)."
      ],
      tips: [
        "Evita var en código moderno; usa siempre const y let por su scope de bloque seguro.",
        "Una función dentro de otra función crea un closure sobre las variables del padre.",
        "Prueba declarar variables dentro y fuera de una función para observar su alcance en la Consola JS."
      ]
    },
    pasos: [
      "Declara una variable global arriba y una variable local dentro de una función.",
      "Crea un closure o comprueba el alcance imprimiendo en consola."
    ],
    ejemplo: "<script>\nconst global = \"Visible en todo\";\nfunction crearContador() {\n  let cuenta = 0;\n  return function() { cuenta++; return cuenta; };\n}\nconst inc = crearContador();\nconsole.log(inc());\nconsole.log(inc());\n</script>",
    mision: "Demuestra la diferencia entre scope global y scope local/bloque declarando variables en ambos niveles.",
    codigoInicial: "<p>Explora Scope y Closures en la Consola JS.</p>",
    solucion: "<p>Explora Scope y Closures en la Consola JS.</p>\n<script>\nconst app = \"Blockweb\";\nfunction test() {\n  let local = 10;\n  console.log(app);\n  console.log(local);\n}\ntest();\n</script>",
    labLibre: ["bw_js_var", "bw_js_const", "bw_js_func_ret", "bw_js_code", "bw_js_log"],
    boss: "Reto Boss de Rocket: Implementa una variable global, una variable de bloque (dentro de un if) y un closure (una función externa que retorna una función interna que recuerda y modifica una variable privada con let), ejecutándola 2 veces en consola.",
    bossChecklist: [
      "Variable en scope global",
      "Variable con scope de bloque (let/const dentro de { })",
      "Función que retorna otra función (closure)",
      "Ejecución en consola demostrando que recuerda el estado"
    ],
    pistas: [
      "Usa 'función () retornar' o 'instrucción JS' para crear el closure del ejemplo: function crear() { let n = 0; return () => ++n; }",
      "Guarda el resultado en const sumar = crear(); y llama sumar() dos veces."
    ],
    quiz: [
      { q: "¿Cuál es la diferencia de scope entre `var` y `let` dentro de un bloque `if (true) { ... }`?", opciones: ["`let` solo existe dentro del bloque `{ }`; `var` se escapa hacia toda la función o ámbito global", "`var` es más restrictiva que `let`", "No hay diferencia"], correcta: 0 },
      { q: "¿Qué es un `closure` en JavaScript?", opciones: ["Una función que recuerda el alcance léxico (variables) de la función donde fue creada", "Un error de llaves sin cerrar", "Una etiqueta HTML cerrada"], correcta: 0 },
      { q: "¿Qué es el `hoisting`?", opciones: ["El comportamiento por el que declaraciones de funciones y `var` se registran antes de ejecutar línea por línea", "Subir archivos por FTP", "Animar un elemento hacia arriba"], correcta: 0 },
      { q: "Si declaras `let secreto = 42` dentro de `function x() {}`, ¿puedes leer `secreto` fuera de `x`?", opciones: ["No, lanza `ReferenceError` porque su scope es local a la función", "Sí, siempre", "Sí, pero vale `0`"], correcta: 0 },
      { q: "¿Por qué conviene evitar variables globales innecesarias?", opciones: ["Pueden ser sobrescritas por accidente desde cualquier parte del programa", "Ocupan espacio en CSS", "Impiden usar `console.log()`"], correcta: 0 }
    ]
  },
  {
    id: "js-27",
    curso: "js",
    orden: 27,
    modulo: 6,
    moduloTitulo: "Módulo 6 · JavaScript avanzado y proyectos",
    titulo: "Errores y depuración (try / catch / throw)",
    dificultad: "Media",
    xp: 50,
    concepto: "Errores de sintaxis, ejecución y lógicos; bloques try, catch, finally, throw y debugging.",
    intro: {
      parrafos: [
        "En programación encontramos tres tipos de fallos: errores de sintaxis (escritura inválida), errores de ejecución o runtime (como llamar a algo null) y errores lógicos (el código corre sin fallar, pero calcula algo equivocado).",
        "Para que un error de ejecución no rompa toda tu aplicación, envuelve el código riesgoso en try { ... } catch (error) { ... }. Si algo falla, entra al catch y puedes mostrar un aviso amigable.",
        "También puedes lanzar tus propios errores validados con throw new Error(\"Mensaje\"), y usar finally { ... } para código que deba ejecutarse siempre (haya o no error)."
      ],
      tips: [
        "error.message contiene la descripción legible del fallo dentro del catch.",
        "Usa console.log() o breakpoints para inspeccionar variables paso a paso cuando haya un error lógico.",
        "El bloque 'intentar (try) si hay error (catch)' protege operaciones delicadas."
      ]
    },
    pasos: [
      "Coloca el bloque 'intentar (try) si hay error (catch)'.",
      "Provoca o valida un error con throw y muéstralo limpiamente en el catch."
    ],
    ejemplo: "<script>\ntry {\n  throw new Error(\"Dato inválido\");\n} catch (error) {\n  console.log(\"Atrapado: \" + error.message);\n} finally {\n  console.log(\"Limpieza terminada\");\n}\n</script>",
    mision: "Maneja un posible fallo usando el bloque try / catch e imprime el mensaje en consola.",
    codigoInicial: "<p id=\"estado\">Listo para depurar</p>",
    solucion: "<p id=\"estado\">Listo para depurar</p>\n<script>\ntry {\n  JSON.parse(\"texto roto\");\n} catch (error) {\n  console.log(error.message);\n}\n</script>",
    labLibre: ["bw_js_try", "bw_js_code", "bw_js_log"],
    boss: "Reto Boss de Rocket: Crea una función validarEdad(n) que lance throw new Error(...) si n < 0, llámala dentro de un bloque try / catch / finally, captura error.message en consola y muestra un aviso amigable en #estado.",
    bossChecklist: [
      "Bloque try / catch implementado",
      "Error personalizado lanzado con throw new Error()",
      "Bloque finally ejecutado",
      "Mensaje capturado en consola y en #estado"
    ],
    pistas: [
      "Usa 'intentar (try) si hay error (catch)' y dentro de try pon 'instrucción JS': throw new Error('Edad negativa');",
      "En el catch actualiza #estado con error.message."
    ],
    quiz: [
      { q: "¿Cuándo se ejecuta el código dentro del bloque `catch (error)`?", opciones: ["Únicamente cuando ocurre una excepción o error dentro del bloque `try`", "Siempre, haya error o no", "Antes del bloque `try`"], correcta: 0 },
      { q: "¿Qué bloque se ejecuta SIEMPRE al final de un `try / catch`, ocurra un error o no?", opciones: ["`finally`", "`throw`", "`default`"], correcta: 0 },
      { q: "¿Cómo lanzas manualmente un error personalizado en JavaScript?", opciones: ["`throw new Error(\"Mensaje\")`", "`catch(\"Mensaje\")`", "`return error(\"Mensaje\")`"], correcta: 0 },
      { q: "¿Qué es un error lógico?", opciones: ["El código no lanza excepciones de sintaxis ni runtime, pero produce un resultado incorrecto", "Falta cerrar una llave", "No se cargó el archivo CSS"], correcta: 0 },
      { q: "¿Qué propiedad del objeto `error` contiene el texto descriptivo del fallo?", opciones: ["`error.message`", "`error.value`", "`error.textContent`"], correcta: 0 }
    ]
  },
  {
    id: "js-28",
    curso: "js",
    orden: 28,
    modulo: 6,
    moduloTitulo: "Módulo 6 · JavaScript avanzado y proyectos",
    titulo: "JSON (datos estructurados)",
    dificultad: "Media",
    xp: 50,
    concepto: "Formato JSON, objetos y arrays JSON, JSON.stringify() y JSON.parse().",
    intro: {
      parrafos: [
        "JSON (JavaScript Object Notation) es el formato universal de texto que usan las aplicaciones y APIs para intercambiar datos estructurados.",
        "Se parece mucho a los objetos y arrays de JavaScript, pero con dos reglas estrictas: es una cadena de texto y todas las claves y strings van obligatoriamente entre comillas dobles \" \".",
        "JavaScript incluye dos métodos clave: JSON.stringify(objeto) convierte un objeto o array en texto JSON; y JSON.parse(textoJson) reconstruye el objeto o array real en memoria."
      ],
      tips: [
        "JSON.parse() puede fallar si el texto está mal formado: protégelo siempre con try/catch.",
        "JSON no admite funciones ni comentarios dentro del texto.",
        "Usa el bloque 'JSON a texto/a objeto' para convertir datos."
      ]
    },
    pasos: [
      "Crea un objeto con 'personaje datos'.",
      "Conviértelo a texto usando 'JSON a texto (stringify)' e imprímelo."
    ],
    ejemplo: "<script>\nconst perfil = { nombre: \"Bloqui\", puntos: 90 };\nconst texto = JSON.stringify(perfil);\nconsole.log(texto);\nconst copia = JSON.parse(texto);\nconsole.log(copia.nombre);\n</script>",
    mision: "Convierte un objeto JS a texto JSON con JSON.stringify() y vuélvelo a convertir con JSON.parse().",
    codigoInicial: "<pre id=\"salida\">Esperando JSON...</pre>",
    solucion: "<pre id=\"salida\">Esperando JSON...</pre>\n<script>\nconst heroe = { nombre: \"Bloqui\", poder: 10 };\nconst txt = JSON.stringify(heroe);\nconst obj = JSON.parse(txt);\nconsole.log(txt);\nconsole.log(obj.nombre);\n</script>",
    labLibre: ["bw_js_obj", "bw_js_json", "bw_js_try", "bw_js_log", "bw_js_code"],
    boss: "Reto Boss de Rocket: Crea un array de objetos en JS, serialízalo a texto con JSON.stringify(), guárdalo o pásalo por JSON.parse() dentro de un try/catch seguro, y pinta un dato del objeto reconstruido en #salida y en consola.",
    bossChecklist: [
      "Objeto o array de objetos creado",
      "Serialización con JSON.stringify()",
      "Reconstrucción con JSON.parse() dentro de try/catch",
      "Dato mostrado en #salida y consola"
    ],
    pistas: [
      "Usa dos bloques 'JSON': primero 'a texto (stringify)' y luego 'a objeto (parse)'.",
      "Envuelve el JSON.parse() en 'intentar (try) si hay error (catch)'."
    ],
    quiz: [
      { q: "¿Qué hace `JSON.stringify(objeto)`?", opciones: ["Convierte un objeto o array de JavaScript en una cadena de texto JSON", "Convierte texto JSON en un objeto", "Envía una petición HTTP"], correcta: 0 },
      { q: "¿Qué hace `JSON.parse(texto)`?", opciones: ["Convierte una cadena JSON válida en un objeto o array manipulable en JS", "Imprime bonito en HTML", "Elimina las comillas de un string"], correcta: 0 },
      { q: "¿Cuál de estos es un JSON válido?", opciones: ["`{\"nombre\": \"Ana\", \"activo\": true}`", "`{nombre: 'Ana', activo: true}`", "`{\"fn\": function(){}}`"], correcta: 0 },
      { q: "¿Qué ocurre si pasas texto inválido a `JSON.parse(\"{mal}\")`?", opciones: ["Lanza un SyntaxError (por eso conviene protegerlo con `try/catch`)", "Devuelve `{}` vacío", "Lo corrige solo"], correcta: 0 },
      { q: "¿Para qué se usa principalmente JSON en el desarrollo web?", opciones: ["Para intercambiar datos con APIs y guardar estructuras en `localStorage`", "Para dar estilos de color en CSS", "Para reemplazar el `<head>`"], correcta: 0 }
    ]
  },
  {
    id: "js-29",
    curso: "js",
    orden: 29,
    modulo: 6,
    moduloTitulo: "Módulo 6 · JavaScript avanzado y proyectos · Proyecto Buscador API",
    titulo: "Programación asíncrona y APIs (async / await / fetch)",
    dificultad: "Dificil",
    xp: 65,
    concepto: "Código asíncrono, Promesas (.then/.catch), async/await, fetch() y manejo de errores de red.",
    intro: {
      parrafos: [
        "Pedir datos a un servidor por internet tarda milisegundos o segundos; si JavaScript se quedara congelado esperando, la página se trabaría. Por eso las peticiones de red son asíncronas y devuelven una Promesa.",
        "Con fetch(url) pides datos a una API. Aunque se puede usar .then() y .catch(), la sintaxis moderna más clara es crear una función async y esperar cada paso con await.",
        "Un flujo completo con async/await incluye: const res = await fetch(url); const datos = await res.json(); envuelto en try/catch por si falla la conexión."
      ],
      tips: [
        "await solo puede usarse dentro de una función marcada como async.",
        "Siempre verifica res.ok o usa try/catch para manejar caídas de red.",
        "Usa el bloque 'async/await fetch' para consumir una API real (como PokeAPI) y pintar los datos."
      ]
    },
    pasos: [
      "Usa 'async/await fetch' apuntando a una API (ej. https://pokeapi.co/api/v2/pokemon/pikachu).",
      "Dentro del bloque imprime datos.name en consola o en el DOM."
    ],
    ejemplo: "<div id=\"resultado\">Buscando...</div>\n<script>\nasync function cargar() {\n  try {\n    const r = await fetch(\"https://pokeapi.co/api/v2/pokemon/pikachu\");\n    const d = await r.json();\n    document.getElementById(\"resultado\").textContent = d.name;\n  } catch (e) { console.error(e); }\n}\ncargar();\n</script>",
    mision: "Realiza una petición asíncrona con async/await + fetch() y convierte la respuesta con .json().",
    codigoInicial: "<input id=\"buscar\" value=\"pikachu\" />\n<button id=\"go\">Buscar Pokémon</button>\n<div id=\"out\">Esperando búsqueda...</div>",
    solucion: "<input id=\"buscar\" value=\"pikachu\" />\n<button id=\"go\">Buscar Pokémon</button>\n<div id=\"out\">Esperando búsqueda...</div>\n<script>\n(async function(){\n  try {\n    const res = await fetch(\"https://pokeapi.co/api/v2/pokemon/pikachu\");\n    const datos = await res.json();\n    console.log(datos.name);\n  } catch (err) { console.error(err); }\n})();\n</script>",
    labLibre: ["bw_js_async", "bw_js_fetch", "bw_js_try", "bw_js_dom_create", "bw_js_code", "bw_js_log"],
    boss: "Proyecto Módulo 6A (Boss): Crea un buscador interactivo conectado al botón #go y al input #buscar: al hacer clic ejecuta una función async con fetch() + await, comprueba errores con try/catch y pinta los resultados de la API en #out.",
    bossChecklist: [
      "Función asíncrona con async / await",
      "Llamada fetch() con .json()",
      "Manejo de errores con try / catch",
      "Conectado al botón #go y pintado en #out"
    ],
    pistas: [
      "Usa 'al hacer clic en' go y dentro 'async/await fetch' o 'instrucción JS' con fetch('https://pokeapi.co/api/v2/pokemon/' + document.getElementById('buscar').value).",
      "Actualiza #out con el nombre o peso recibido de la API."
    ],
    quiz: [
      { q: "¿Qué devuelve inmediatamente una llamada a `fetch(url)`?", opciones: ["Una Promesa (`Promise`) que se resolverá cuando responda el servidor", "El HTML completo como String síncrono", "Un error siempre"], correcta: 0 },
      { q: "¿Dónde es válido utilizar la palabra clave `await`?", opciones: ["Dentro de una función declarada con `async` (o módulo ES)", "En cualquier función normal sin `async`", "Dentro de una hoja CSS"], correcta: 0 },
      { q: "¿Por qué hacemos `const data = await res.json()` después de `await fetch(...)`?", opciones: ["Para leer y parsear el cuerpo de la respuesta HTTP a un objeto JS (otra operación asíncrona)", "Para convertir JS en HTML", "Para cancelar la petición"], correcta: 0 },
      { q: "¿Cómo manejas errores de red al usar `async / await`?", opciones: ["Envolviendo los `await` dentro de un bloque `try { ... } catch (err) { ... }`", "Usando `if (fetch === false)`", "Con `break;`"], correcta: 0 },
      { q: "¿Qué métodos pertenecen al encadenamiento clásico de Promesas antes de `async/await`?", opciones: ["`.then()` y `.catch()`", "`.push()` y `.pop()`", "`.add()` y `.remove()`"], correcta: 0 }
    ]
  },
  {
    id: "js-30",
    curso: "js",
    orden: 30,
    modulo: 6,
    moduloTitulo: "Módulo 6 · JavaScript avanzado y proyectos · Proyecto Final",
    titulo: "Módulos (export/import) y Proyecto Final",
    dificultad: "Boss",
    xp: 120,
    concepto: "Módulos ES (export / import), arquitectura de código e integración total: HTML + CSS + JS + Storage + API.",
    intro: {
      parrafos: [
        "En aplicaciones reales no metes miles de líneas en un solo archivo. Los módulos ES dividen el código en archivos con responsabilidades claras: exportas funciones o datos con export y los reutilizas en otro archivo con import.",
        "¡Has llegado al Proyecto Final del Mundo JavaScript! Aquí integrarás los tres lenguajes (index.html + estilos.css + logica.js) en una mini aplicación web completa.",
        "Tu proyecto final combinará estructura semántica en HTML, diseño en CSS, interactividad con eventos del DOM, persistencia en localStorage con JSON y consumo asíncrono de una API con async/await y fetch()."
      ],
      tips: [
        "En módulos reales, <script type=\"module\" src=\"app.js\"> habilita import y export.",
        "Organiza tu app en funciones pequeñas y claras (guardar, pintar, buscar).",
        "Al terminar, guarda tu proyecto final en Tu biblioteca para habilitar el Examen Final."
      ]
    },
    pasos: [
      "En logica.js define tus constantes/funciones de ayuda y un comentario sobre módulos export/import.",
      "Conecta eventos del DOM, persistencia localStorage + JSON, y una petición fetch() asíncrona."
    ],
    ejemplo: "<h1 id=\"app\">App Final</h1>\n<button id=\"cargar\">Cargar dato</button>\n<div id=\"lista\"></div>\n<script>\n// En módulos reales: export function crearTarjeta(txt) { ... }\nfunction crearTarjeta(txt) {\n  const d = document.createElement(\"div\");\n  d.textContent = txt;\n  return d;\n}\ndocument.getElementById(\"cargar\").addEventListener(\"click\", async () => {\n  const res = await fetch(\"https://pokeapi.co/api/v2/pokemon/ditto\");\n  const d = await res.json();\n  document.getElementById(\"lista\").appendChild(crearTarjeta(d.name));\n});\n</script>",
    mision: "Construye la base modular de tu aplicación integrando funciones, eventos, manipulación del DOM y almacenamiento o API.",
    codigoInicial: "<header class=\"top\">\n  <h1>Mi App Web Completa</h1>\n</header>\n<main class=\"panel\">\n  <form id=\"form\">\n    <input id=\"entrada\" placeholder=\"Escribe un ítem o Pokémon\" />\n    <button id=\"add\" type=\"submit\">Agregar / Guardar</button>\n  </form>\n  <button id=\"apiBtn\">Traer de API</button>\n  <div id=\"tablero\"></div>\n</main>",
    solucion: "<header class=\"top\">\n  <h1>Mi App Web Completa</h1>\n</header>\n<main class=\"panel\">\n  <form id=\"form\">\n    <input id=\"entrada\" placeholder=\"Escribe un ítem o Pokémon\" />\n    <button id=\"add\" type=\"submit\">Agregar / Guardar</button>\n  </form>\n  <button id=\"apiBtn\">Traer de API</button>\n  <div id=\"tablero\"></div>\n</main>\n<script>\nconst KEY = \"bw-final-app\";\nfunction renderItem(txt) {\n  const d = document.createElement(\"div\");\n  d.textContent = txt;\n  document.getElementById(\"tablero\").appendChild(d);\n}\ndocument.getElementById(\"form\").addEventListener(\"submit\", function(e) {\n  e.preventDefault();\n  const v = document.getElementById(\"entrada\").value.trim();\n  if (!v) return;\n  renderItem(v);\n  try { localStorage.setItem(KEY, JSON.stringify([v])); } catch {}\n});\ndocument.getElementById(\"apiBtn\").addEventListener(\"click\", async function() {\n  try {\n    const r = await fetch(\"https://pokeapi.co/api/v2/pokemon/pikachu\");\n    const d = await r.json();\n    renderItem(\"API: \" + d.name);\n  } catch (err) { console.error(err); }\n});\n</script>",
    labLibre: ["bw_js_const", "bw_js_func_ret", "bw_js_event", "bw_js_dom_create", "bw_js_storage", "bw_js_json", "bw_js_async", "bw_js_code"],
    boss: "Proyecto Final de Graduación JS (Boss): Integra en logica.js una arquitectura limpia con constantes y funciones reutilizables, captura del formulario #form (preventDefault), creación dinámica en #tablero (createElement + appendChild), persistencia en localStorage con JSON y petición asíncrona con async/await + fetch() + try/catch en #apiBtn.",
    bossChecklist: [
      "Constantes y funciones modulares reutilizables",
      "Evento submit en #form con preventDefault()",
      "Creación dinámica en el DOM (#tablero)",
      "Almacenamiento persistente (localStorage + JSON)",
      "Consumo de API con async/await + fetch() + try/catch"
    ],
    pistas: [
      "Combina todos los bloques aprendidos: 'constante', 'función () retornar', 'addEventListener' (submit y click), 'crear <div/p>', 'localStorage', 'JSON' y 'async/await fetch'.",
      "Al completar y guardar este proyecto final podrás presentar el Examen Final."
    ],
    quiz: [
      { q: "¿Qué palabras clave permiten compartir funciones entre distintos archivos JavaScript?", opciones: ["`export` para exponer y `import` para traer", "`share` y `get`", "`link` y `script`"], correcta: 0 },
      { q: "¿Qué atributo necesita `<script>` en HTML para soportar `import` y `export` de módulos ES?", opciones: ["`type=\"module\"`", "`rel=\"stylesheet\"`", "`async=\"module\"`"], correcta: 0 },
      { q: "¿Por qué dividimos una aplicación grande en múltiples módulos?", opciones: ["Para reutilizar código, aislar responsabilidades y facilitar el mantenimiento", "Porque JS no permite más de 10 líneas por archivo", "Para desactivar el DOM"], correcta: 0 },
      { q: "En una app completa, ¿qué combinación garantiza que los datos no se pierdan al recargar?", opciones: ["`JSON.stringify()` + `localStorage.setItem()` y `JSON.parse()` al iniciar", "Solo variables `let`", "Solo comentarios `//`"], correcta: 0 },
      { q: "¿Cuál es el flujo completo de una app web moderna con HTML, CSS y JS?", opciones: ["HTML estructura el contenido, CSS diseña la interfaz responsive y JS gestiona eventos, DOM, almacenamiento y APIs", "CSS maneja las APIs y HTML maneja los ciclos", "JS reemplaza al navegador"], correcta: 0 }
    ]
  }
];
