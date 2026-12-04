import { BLOCK_DEFS } from "./blocks";

export type BlockSnapshot = {
  id: string;
  type: string;
  fields: Record<string, string>;
  emptyStatements: string[];
};

export type PlaygroundDiagnostic = {
  id: string;
  file: "index.html" | "estilos.css" | "logica.js";
  tab: "index" | "estilos" | "logica" | "codigo";
  blockLabel: string;
  reason: string;
};

const BLOCK_LABEL_MAP: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  for (const def of BLOCK_DEFS) {
    const t = String(def.type || "");
    const rawMsg = String(def.message0 || t)
      .replace(/^%1\s*/, "")
      .replace(/%\d+/g, "…")
      .replace(/\s+/g, " ")
      .trim();
    map[t] = rawMsg || t;
  }
  return map;
})();

export function getBlockLabel(type: string): string {
  return BLOCK_LABEL_MAP[type] || type;
}

const CSS_SELECTOR_BLOCKS = new Set([
  "bw_css_color",
  "bw_css_font",
  "bw_css_box",
  "bw_css_card",
  "bw_css_flex",
  "bw_css_flex2",
  "bw_css_grid",
  "bw_css_hover",
  "bw_css_transition",
  "bw_css_transform",
  "bw_css_sticky",
  "bw_css_wrap",
  "bw_css_nth",
  "bw_css_rule",
  "bw_css_typography",
  "bw_css_text_deco",
  "bw_css_bg",
  "bw_css_border",
  "bw_css_text_shadow",
  "bw_css_box_model",
  "bw_css_size",
  "bw_css_display",
  "bw_css_position",
  "bw_css_overflow",
  "bw_css_img_fit",
  "bw_css_pseudo",
  "bw_css_glass",
]);

function checkJsSyntax(code: string): string | null {
  if (!code.trim()) return null;
  try {
    new Function(code);
    return null;
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Error de sintaxis";
    if (/Unexpected end of input/i.test(msg)) {
      return "Falta cerrar un paréntesis ), llave } o comilla.";
    }
    if (/Unexpected token/i.test(msg)) {
      const m = msg.match(/Unexpected token ['"]?([^'"]+)['"]?/i);
      return m
        ? `Símbolo inesperado «${m[1]}» en la instrucción.`
        : "Hay un símbolo o palabra mal escrita en la expresión.";
    }
    if (/Invalid or unexpected token/i.test(msg)) {
      return "Hay una comilla sin cerrar o un carácter inválido.";
    }
    if (/ is not defined/i.test(msg)) {
      return msg;
    }
    return `Sintaxis inválida (${msg}).`;
  }
}

function checkHtmlSyntax(html: string): PlaygroundDiagnostic[] {
  const out: PlaygroundDiagnostic[] = [];
  if (!html.trim()) return out;

  const voidTags = new Set([
    "area", "base", "br", "col", "embed", "hr", "img", "input",
    "link", "meta", "param", "source", "track", "wbr", "!doctype",
  ]);

  const stack: string[] = [];
  const tagRe = /<\/?([a-zA-Z][a-zA-Z0-9-]*)\b[^>]*>/g;
  let m: RegExpExecArray | null;
  while ((m = tagRe.exec(html)) !== null) {
    const full = m[0];
    const tag = m[1].toLowerCase();
    if (voidTags.has(tag) || full.endsWith("/>")) continue;
    const isClose = full.startsWith("</");
    if (!isClose) {
      stack.push(tag);
    } else {
      const last = stack[stack.length - 1];
      if (last === tag) {
        stack.pop();
      } else {
        out.push({
          id: `html-close-${tag}-${m.index}`,
          file: "index.html",
          tab: "codigo",
          blockLabel: `Etiqueta </${tag}>`,
          reason: last
            ? `Se encontró </${tag}> pero antes faltó cerrar <${last}>.`
            : `Hay una etiqueta de cierre </${tag}> sin su etiqueta de apertura <${tag}>.`,
        });
        break;
      }
    }
  }
  if (stack.length > 0) {
    const unclosed = stack[stack.length - 1];
    out.push({
      id: `html-unclosed-${unclosed}`,
      file: "index.html",
      tab: "codigo",
      blockLabel: `Etiqueta <${unclosed}>`,
      reason: `La etiqueta <${unclosed}> quedó abierta; falta escribir </${unclosed}>.`,
    });
  }
  return out;
}

function checkCssSyntax(css: string): PlaygroundDiagnostic[] {
  const out: PlaygroundDiagnostic[] = [];
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, "");
  if (!clean.trim()) return out;

  const opens = (clean.match(/\{/g) || []).length;
  const closes = (clean.match(/\}/g) || []).length;
  if (opens !== closes) {
    out.push({
      id: "css-braces",
      file: "estilos.css",
      tab: "codigo",
      blockLabel: "Sintaxis CSS { }",
      reason:
        opens > closes
          ? `Falta cerrar ${opens - closes} llave(s) «}» en tu hoja CSS.`
          : `Sobran ${closes - opens} llave(s) de cierre «}» en tu hoja CSS.`,
    });
  }
  return out;
}

export function analyzePlaygroundDiagnostics(input: {
  htmlBlocks: BlockSnapshot[];
  cssBlocks: BlockSnapshot[];
  jsBlocks: BlockSnapshot[];
  html: string;
  css: string;
  js: string;
  enCodigo: boolean;
}): PlaygroundDiagnostic[] {
  const issues: PlaygroundDiagnostic[] = [];

  if (input.enCodigo) {
    issues.push(...checkHtmlSyntax(input.html));
    issues.push(...checkCssSyntax(input.css));
    const jsErr = checkJsSyntax(input.js);
    if (jsErr) {
      issues.push({
        id: "js-syntax-manual",
        file: "logica.js",
        tab: "codigo",
        blockLabel: "Sintaxis JavaScript",
        reason: jsErr,
      });
    }
    return issues.slice(0, 8);
  }

  // 1. Revisar bloques de index.html
  for (const b of input.htmlBlocks) {
    const label = getBlockLabel(b.type);
    const f = b.fields;
    if (b.type === "bw_a" && !f.URL?.trim()) {
      issues.push({
        id: `${b.id}-url`,
        file: "index.html",
        tab: "index",
        blockLabel: label,
        reason: "Falta escribir la dirección URL del enlace (href).",
      });
    } else if (b.type === "bw_img") {
      if (!f.SRC?.trim()) {
        issues.push({
          id: `${b.id}-src`,
          file: "index.html",
          tab: "index",
          blockLabel: label,
          reason: "Falta la dirección (src) de la imagen.",
        });
      } else if (!f.ALT?.trim()) {
        issues.push({
          id: `${b.id}-alt`,
          file: "index.html",
          tab: "index",
          blockLabel: label,
          reason: "Falta el texto alternativo (alt) que describe la imagen.",
        });
      }
    } else if (
      (b.type === "bw_img_asset" || b.type === "bw_video_asset") &&
      (!f.ID?.trim() || f.ID.trim() === "pega-el-id")
    ) {
      issues.push({
        id: `${b.id}-asset`,
        file: "index.html",
        tab: "index",
        blockLabel: label,
        reason: "Falta pegar el ID de tu archivo subido desde el botón Archivos.",
      });
    } else if (b.type === "bw_link_css" && !f.HREF?.trim()) {
      issues.push({
        id: `${b.id}-href`,
        file: "index.html",
        tab: "index",
        blockLabel: label,
        reason: "Escribe «estilos.css» para enlazar tu hoja de estilos.",
      });
    } else if (
      (b.type === "bw_input" || b.type === "bw_input_valid") &&
      !f.NAME?.trim() &&
      !f.PH?.trim()
    ) {
      issues.push({
        id: `${b.id}-input`,
        file: "index.html",
        tab: "index",
        blockLabel: label,
        reason: "Completa el nombre o texto guía del campo de formulario.",
      });
    } else if (
      (b.type === "bw_audio" || b.type === "bw_video" || b.type === "bw_iframe") &&
      !f.SRC?.trim()
    ) {
      issues.push({
        id: `${b.id}-media-src`,
        file: "index.html",
        tab: "index",
        blockLabel: label,
        reason: "Falta la dirección URL (src) del recurso multimedia.",
      });
    }

    if (b.emptyStatements.length > 0) {
      issues.push({
        id: `${b.id}-empty-html`,
        file: "index.html",
        tab: "index",
        blockLabel: label,
        reason: "Este bloque contenedor está vacío; encaja otros bloques dentro de su hueco.",
      });
    }
  }

  // 2. Revisar bloques de estilos.css
  for (const b of input.cssBlocks) {
    const label = getBlockLabel(b.type);
    const f = b.fields;
    if (CSS_SELECTOR_BLOCKS.has(b.type) && !f.SEL?.trim()) {
      issues.push({
        id: `${b.id}-sel`,
        file: "estilos.css",
        tab: "estilos",
        blockLabel: label,
        reason: "Falta el selector CSS (ej. body, h1, .card o #hero).",
      });
    } else if (
      (b.type === "bw_css_rule" || b.type === "bw_css_pseudo") &&
      (!f.PROP?.trim() || !f.VAL?.trim())
    ) {
      issues.push({
        id: `${b.id}-propval`,
        file: "estilos.css",
        tab: "estilos",
        blockLabel: label,
        reason: "Falta escribir la propiedad CSS o su valor.",
      });
    } else if (b.type === "bw_css_var" && (!f.NAME?.trim() || !f.VAL?.trim())) {
      issues.push({
        id: `${b.id}-var`,
        file: "estilos.css",
        tab: "estilos",
        blockLabel: label,
        reason: "Define el nombre de la variable (ej. --color) y su valor.",
      });
    } else if (b.type === "bw_css_media" && !f.W?.trim()) {
      issues.push({
        id: `${b.id}-media-w`,
        file: "estilos.css",
        tab: "estilos",
        blockLabel: label,
        reason: "Indica el ancho máximo en píxeles (ej. 768).",
      });
    } else if (b.type === "bw_css_raw" && !f.CSS?.trim()) {
      issues.push({
        id: `${b.id}-raw-css`,
        file: "estilos.css",
        tab: "estilos",
        blockLabel: label,
        reason: "El bloque de código CSS libre está vacío.",
      });
    }

    if (b.emptyStatements.length > 0) {
      issues.push({
        id: `${b.id}-empty-css`,
        file: "estilos.css",
        tab: "estilos",
        blockLabel: label,
        reason: "Falta meter reglas CSS dentro de este bloque.",
      });
    }
  }

  // recolectar ids presentes en index.html para validar referencias desde JS
  const htmlIds = new Set<string>();
  const idMatches = input.html.matchAll(/\bid="([^"]+)"/g);
  for (const m of idMatches) {
    if (m[1]) htmlIds.add(m[1]);
  }

  // 3. Revisar bloques de logica.js
  for (const b of input.jsBlocks) {
    const label = getBlockLabel(b.type);
    const f = b.fields;

    if (b.type === "bw_js_var" || b.type === "bw_js_const") {
      const name = f.NAME?.trim() || "";
      const val = f.VAL?.trim() || "";
      if (!name || !val) {
        issues.push({
          id: `${b.id}-var`,
          file: "logica.js",
          tab: "logica",
          blockLabel: label,
          reason: "Falta el nombre de la variable/constante o su valor inicial.",
        });
      } else if (/^\d/.test(name)) {
        issues.push({
          id: `${b.id}-varname`,
          file: "logica.js",
          tab: "logica",
          blockLabel: label,
          reason: `El nombre «${name}» no puede empezar con un número.`,
        });
      }
    } else if (b.type === "bw_js_op" && (!f.OUT?.trim() || !f.A?.trim() || !f.B?.trim())) {
      issues.push({
        id: `${b.id}-op`,
        file: "logica.js",
        tab: "logica",
        blockLabel: label,
        reason: "Completa la variable destino y los dos valores de la operación.",
      });
    } else if (
      (b.type === "bw_js_text" ||
        b.type === "bw_js_onclick" ||
        b.type === "bw_js_class" ||
        b.type === "bw_js_html" ||
        b.type === "bw_js_val") &&
      !f.ID?.trim()
    ) {
      issues.push({
        id: `${b.id}-dom-id`,
        file: "logica.js",
        tab: "logica",
        blockLabel: label,
        reason: "Falta escribir el id del elemento HTML al que quieres conectar.",
      });
    } else if (
      (b.type === "bw_js_text" ||
        b.type === "bw_js_onclick" ||
        b.type === "bw_js_class" ||
        b.type === "bw_js_html" ||
        b.type === "bw_js_val") &&
      f.ID?.trim() &&
      input.htmlBlocks.length > 0 &&
      !htmlIds.has(f.ID.trim().replace(/^#/, ""))
    ) {
      const cleanId = f.ID.trim().replace(/^#/, "");
      issues.push({
        id: `${b.id}-missing-id`,
        file: "logica.js",
        tab: "logica",
        blockLabel: label,
        reason: `Apunta al id «${cleanId}», pero ningún elemento en index.html tiene id="${cleanId}".`,
      });
    } else if (
      (b.type === "bw_js_qs" || b.type === "bw_js_event") &&
      !f.SEL?.trim()
    ) {
      issues.push({
        id: `${b.id}-sel`,
        file: "logica.js",
        tab: "logica",
        blockLabel: label,
        reason: "Falta escribir el selector CSS (ej. #miBoton o .item).",
      });
    } else if (b.type === "bw_js_dom_create" && !f.PARENT?.trim()) {
      issues.push({
        id: `${b.id}-parent`,
        file: "logica.js",
        tab: "logica",
        blockLabel: label,
        reason: "Indica el contenedor destino (ej. #lista o body).",
      });
    } else if (b.type === "bw_js_code") {
      const code = f.CODE?.trim() || "";
      if (!code) {
        issues.push({
          id: `${b.id}-empty-code`,
          file: "logica.js",
          tab: "logica",
          blockLabel: label,
          reason: "El bloque de instrucción JS está vacío.",
        });
      } else {
        const syn = checkJsSyntax(code);
        if (syn) {
          issues.push({
            id: `${b.id}-code-syn`,
            file: "logica.js",
            tab: "logica",
            blockLabel: label,
            reason: syn,
          });
        }
      }
    }

    if (b.emptyStatements.length > 0 && b.type !== "bw_js_try") {
      issues.push({
        id: `${b.id}-empty-js`,
        file: "logica.js",
        tab: "logica",
        blockLabel: label,
        reason: "Falta colocar bloques de acción dentro de este bloque.",
      });
    }
  }

  // 4. Verificar sintaxis global del JS generado por si algún campo rompió una expresión
  const globalJsErr = checkJsSyntax(input.js);
  if (globalJsErr && !issues.some((i) => i.id.endsWith("-code-syn"))) {
    issues.push({
      id: "js-global-syntax",
      file: "logica.js",
      tab: "logica",
      blockLabel: "Expresión en logica.js",
      reason: globalJsErr,
    });
  }

  return issues.slice(0, 8);
}
