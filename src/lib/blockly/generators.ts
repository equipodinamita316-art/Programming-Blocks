// Generadores: bloques -> HTML/CSS/JS string
// Recursivo: recorre cadenas (nextConnection) y baja por cuerpos (input_statement),
// de modo que los bloques contenedores anidan contenido real.
import type { Block } from "blockly";

function f(block: Block, name: string, fallback = ""): string {
  try {
    return (block.getFieldValue(name) as string | null) ?? fallback;
  } catch {
    return fallback;
  }
}

type Frag = { html: string; css: string; js: string };

const empty = (): Frag => ({ html: "", css: "", js: "" });
const merge = (a: Frag, b: Frag): Frag => ({
  html: a.html + b.html,
  css: a.css + b.css,
  js: a.js + b.js,
});

// Código de un cuerpo (input_statement) como fragmento.
function inner(b: Block, input: string): Frag {
  const child = b.getInputTargetBlock(input);
  return child ? chainFrag(child) : empty();
}

// Cadena de hermanos (este bloque + los siguientes), SIN subir al padre.
function chainFrag(b: Block | null): Frag {
  let out = empty();
  let cur: Block | null = b;
  let guard = 0;
  while (cur && guard++ < 5000) {
    out = merge(out, blockFrag(cur));
    cur = cur.getNextBlock();
  }
  return out;
}

function blockFrag(b: Block): Frag {
  const t = b.type;
  switch (t) {
    // ===== HTML =====
    case "bw_h": {
      const lvl = f(b, "LEVEL", "h1");
      return { ...empty(), html: `<${lvl}${idAttr(f(b, "ID"))}>${escapeHtml(f(b, "TEXT", "Título"))}</${lvl}>\n` };
    }
    case "bw_p": return { ...empty(), html: `<p${idAttr(f(b, "ID"))}>${escapeHtml(f(b, "TEXT", "Texto"))}</p>\n` };
    case "bw_comment": return { ...empty(), html: `<!-- ${escapeHtml(f(b, "TEXT", "Nota"))} -->\n` };
    case "bw_text_format": {
      const allowedTags = ["strong", "em", "b", "i", "mark", "small", "del", "ins", "sub", "sup"];
      const tag = allowedTags.includes(f(b, "TAG", "strong")) ? f(b, "TAG", "strong") : "strong";
      return { ...empty(), html: `<p><${tag}>${escapeHtml(f(b, "TEXT", "Texto"))}</${tag}></p>\n` };
    }
    case "bw_a": {
      const target = f(b, "TARGET", "_self");
      const targetAttr = target === "_blank" ? ` target="_blank" rel="noopener"` : "";
      return { ...empty(), html: `<a href="${f(b, "URL", "#")}"${targetAttr}>${escapeHtml(f(b, "TEXT", "Link"))}</a>\n` };
    }
    case "bw_img": {
      const w = f(b, "W", "").trim();
      const h = f(b, "H", "").trim();
      const wAttr = w ? ` width="${escapeHtml(w)}"` : "";
      const hAttr = h ? ` height="${escapeHtml(h)}"` : "";
      return { ...empty(), html: `<img src="${f(b, "URL", "")}" alt="${escapeHtml(f(b, "ALT", ""))}"${wAttr}${hAttr} />\n` };
    }
    case "bw_button": return { ...empty(), html: `<button id="${f(b, "ID", "magia")}">${escapeHtml(f(b, "TEXT", "Click"))}</button>\n` };
    case "bw_input": {
      const id = f(b, "ID", "x");
      const name = f(b, "NAME", "").trim() || id;
      const type = f(b, "TYPE", "text");
      const req = f(b, "REQUIRED", "TRUE") === "TRUE" ? " required" : "";
      const ph = f(b, "PH", "");
      const phAttr = ph && type !== "checkbox" && type !== "radio" && type !== "hidden" ? ` placeholder="${escapeHtml(ph)}"` : "";
      return { ...empty(), html: `<label for="${id}">${escapeHtml(f(b, "LABEL", "Campo"))}</label>\n<input id="${id}" name="${escapeHtml(name)}" type="${type}"${req}${phAttr} />\n` };
    }
    case "bw_input_valid": {
      const id = f(b, "ID", "edad");
      const type = f(b, "TYPE", "number");
      const min = f(b, "MIN", "").trim();
      const max = f(b, "MAX", "").trim();
      const pat = f(b, "PAT", "").trim();
      const req = f(b, "REQUIRED", "TRUE") === "TRUE" ? " required" : "";
      const isNum = type === "number" || type === "range";
      const minAttr = min ? (isNum ? ` min="${escapeHtml(min)}"` : ` minlength="${escapeHtml(min)}"`) : "";
      const maxAttr = max ? (isNum ? ` max="${escapeHtml(max)}"` : ` maxlength="${escapeHtml(max)}"`) : "";
      const patAttr = pat ? ` pattern="${escapeHtml(pat)}"` : "";
      return { ...empty(), html: `<label for="${id}">${escapeHtml(f(b, "LABEL", "Edad"))}</label>\n<input id="${id}" type="${type}"${minAttr}${maxAttr}${patAttr}${req} />\n` };
    }
    case "bw_textarea": {
      const id = f(b, "ID", "bio");
      const rows = f(b, "ROWS", "3");
      return { ...empty(), html: `<label for="${id}">${escapeHtml(f(b, "LABEL", "Tu mensaje"))}</label>\n<textarea id="${id}" rows="${rows}" placeholder="${escapeHtml(f(b, "PH", ""))}"></textarea>\n` };
    }
    case "bw_select": {
      const id = f(b, "ID", "lvl");
      const opts = f(b, "OPTS", "").split(",").map((s: string) => s.trim()).filter(Boolean);
      return { ...empty(), html: `<label for="${id}">${escapeHtml(f(b, "LABEL", "Elige"))}</label>\n<select id="${id}">${opts.map((o: string) => `<option>${escapeHtml(o)}</option>`).join("")}</select>\n` };
    }
    case "bw_checkbox": {
      const id = f(b, "ID", "acepto");
      const req = f(b, "REQUIRED", "TRUE") === "TRUE" ? " required" : "";
      return { ...empty(), html: `<label><input id="${id}" type="checkbox"${req} /> ${escapeHtml(f(b, "LABEL", "Acepto"))}</label>\n` };
    }
    case "bw_list": {
      const items = f(b, "ITEMS", "").split(",").map((s: string) => s.trim()).filter(Boolean);
      const kind = f(b, "KIND", "ul");
      return { ...empty(), html: `<${kind}>${items.map((i: string) => `<li>${escapeHtml(i)}</li>`).join("")}</${kind}>\n` };
    }
    case "bw_list_wrap": {
      const kind = f(b, "KIND", "ul") === "ol" ? "ol" : "ul";
      const start = f(b, "START", "").trim();
      const startAttr = kind === "ol" && start ? ` start="${escapeHtml(start)}"` : "";
      const body = inner(b, "DO");
      return { ...body, html: `<${kind}${startAttr}>\n${body.html}</${kind}>\n` };
    }
    case "bw_li": {
      const body = inner(b, "DO");
      return { ...body, html: `<li>${escapeHtml(f(b, "TEXT", "Elemento"))}${body.html ? `\n${body.html}` : ""}</li>\n` };
    }
    case "bw_table": {
      const rows = f(b, "ROWS", "").split(",").map((s: string) => s.trim()).filter(Boolean);
      const body = rows.map((r: string) => {
        const [n, p] = r.split(":");
        return `<tr><td>${escapeHtml(n || "")}</td><td>${escapeHtml(p || "")}</td></tr>`;
      }).join("");
      return { ...empty(), html: `<table><caption>${escapeHtml(f(b, "CAP", ""))}</caption><thead><tr><th scope="col">Nombre</th><th scope="col">Puntos</th></tr></thead><tbody>${body}</tbody></table>\n` };
    }
    case "bw_table_pro": {
      const cols = f(b, "COLS", "").split(",").map((s: string) => s.trim()).filter(Boolean);
      const headers = cols.length ? cols : ["Nombre", "Puntos"];
      const rows = f(b, "ROWS", "").split(",").map((s: string) => s.trim()).filter(Boolean).map((r: string) => {
        const cells = r.split(":");
        return `<tr>${headers.map((_: string, i: number) => `<td>${escapeHtml(cells[i] || "")}</td>`).join("")}</tr>`;
      }).join("");
      const span = f(b, "SPAN", "").trim();
      const foot = f(b, "FOOT", "").trim();
      const spanRow = span ? `<tr><th colspan="${headers.length}">${escapeHtml(span)}</th></tr>` : "";
      const footHtml = foot ? `<tfoot><tr><td colspan="${headers.length}">${escapeHtml(foot)}</td></tr></tfoot>` : "";
      return { ...empty(), html: `<table><caption>${escapeHtml(f(b, "CAP", ""))}</caption><thead><tr>${headers.map((h: string) => `<th scope="col">${escapeHtml(h)}</th>`).join("")}</tr></thead><tbody>${rows}${spanRow}</tbody>${footHtml}</table>\n` };
    }
    case "bw_form": {
      const body = inner(b, "DO");
      const action = f(b, "ACTION", "").trim();
      const method = f(b, "METHOD", "POST");
      const actionAttr = action ? ` action="${escapeHtml(action)}"` : "";
      return { ...body, html: `<form id="${f(b, "ID", "f")}"${actionAttr} method="${method}">\n${body.html}<button type="submit">${escapeHtml(f(b, "BTN", "Enviar"))}</button>\n</form>\n` };
    }
    case "bw_fieldset": {
      const body = inner(b, "DO");
      return { ...body, html: `<fieldset>\n<legend>${escapeHtml(f(b, "LEGEND", "Datos"))}</legend>\n${body.html}</fieldset>\n` };
    }
    case "bw_video": {
      const poster = f(b, "POSTER", "").trim();
      const p = poster ? ` poster="${escapeHtml(poster)}"` : "";
      const muted = f(b, "MUTED", "FALSE") === "TRUE" ? " muted" : "";
      const loop = f(b, "LOOP", "FALSE") === "TRUE" ? " loop" : "";
      return { ...empty(), html: `<video controls width="300" src="${f(b, "URL", "")}"${p}${muted}${loop}></video>\n` };
    }
    case "bw_details": return { ...empty(), html: `<details><summary>${escapeHtml(f(b, "SUM", "Ver"))}</summary><p>${escapeHtml(f(b, "TEXT", ""))}</p></details>\n` };
    case "bw_counter_html": return { ...empty(), html: `<h2>Puntos: <span id="${f(b, "SPAN", "n")}">0</span></h2><button id="${f(b, "BTN", "btn")}">+1</button>\n` };
    case "bw_sem": {
      const tag = ["header", "nav", "main", "section", "article", "footer", "aside"].includes(f(b, "TAG", "section")) ? f(b, "TAG", "section") : "section";
      const body = inner(b, "DO");
      return { ...body, html: `<${tag}>\n${body.html}</${tag}>\n` };
    }
    case "bw_figure": {
      return { ...empty(), html: `<figure>\n<img src="${f(b, "URL", "")}" alt="${escapeHtml(f(b, "ALT", ""))}" />\n<figcaption>${escapeHtml(f(b, "CAP", ""))}</figcaption>\n</figure>\n` };
    }
    case "bw_time": return { ...empty(), html: `<p><time datetime="${escapeHtml(f(b, "DT", ""))}">${escapeHtml(f(b, "TEXT", ""))}</time></p>\n` };
    case "bw_address": return { ...empty(), html: `<address>${escapeHtml(f(b, "TEXT", ""))}</address>\n` };
    case "bw_div": {
      const body = inner(b, "DO");
      return { ...body, html: `<div${idAttr(f(b, "ID"))}>\n${body.html}</div>\n` };
    }
    case "bw_span": return { ...empty(), html: `<span${idAttr(f(b, "ID"))}>${escapeHtml(f(b, "TEXT", ""))}</span>\n` };
    case "bw_a11y": {
      const body = inner(b, "DO");
      const id = f(b, "ID", "").trim();
      const cls = f(b, "CLASS", "").trim();
      const title = f(b, "TITLE", "").trim();
      const aria = f(b, "ARIA", "").trim();
      const attrs = [
        id ? ` id="${escapeHtml(id)}"` : "",
        cls ? ` class="${escapeHtml(cls)}"` : "",
        title ? ` title="${escapeHtml(title)}"` : "",
        aria ? ` aria-label="${escapeHtml(aria)}"` : "",
      ].join("");
      return { ...body, html: `<div${attrs}>\n${body.html}</div>\n` };
    }
    case "bw_br": return { ...empty(), html: "<br>\n" };
    case "bw_hr": return { ...empty(), html: "<hr>\n" };
    case "bw_audio": {
      const loop = f(b, "LOOP", "FALSE") === "TRUE" ? " loop" : "";
      return { ...empty(), html: `<audio controls src="${f(b, "URL", "")}"${loop}></audio>\n` };
    }
    case "bw_iframe": {
      const w = f(b, "W", "300");
      const h = f(b, "H", "170");
      return { ...empty(), html: `<iframe width="${w}" height="${h}" src="${f(b, "URL", "")}" title="video incrustado" loading="lazy" allowfullscreen></iframe>\n` };
    }
    case "bw_head": {
      const title = f(b, "TITLE", "").trim();
      const desc = f(b, "DESC", "").trim();
      const icon = f(b, "ICON", "").trim();
      const kw = f(b, "KW", "").trim();
      const og = f(b, "OG", "").trim();
      const vp = f(b, "VP", "TRUE") !== "FALSE";
      const link = icon ? `<link rel="icon" href="${escapeHtml(icon)}" />\n` : "";
      const kwTag = kw ? `<meta name="keywords" content="${escapeHtml(kw)}" />\n` : "";
      const ogTag = og ? `<meta property="og:title" content="${escapeHtml(og)}" />\n` : "";
      const vpTag = vp ? `<meta name="viewport" content="width=device-width, initial-scale=1.0" />\n` : "";
      const titleTag = title ? `<title>${escapeHtml(title)}</title>\n` : "";
      const descTag = desc ? `<meta name="description" content="${escapeHtml(desc)}" />\n` : "";
      return { ...empty(), html: `<meta charset="UTF-8" />\n${vpTag}${titleTag}${descTag}${kwTag}${ogTag}${link}` };
    }
    case "bw_link_css": {
      const href = f(b, "HREF", "").trim();
      if (!href) return empty();
      return { ...empty(), html: `<link rel="stylesheet" href="${escapeHtml(href)}" />\n` };
    }
    case "bw_progress": return { ...empty(), html: `<progress value="${f(b, "VAL", "70")}" max="${f(b, "MAX", "100")}"></progress>\n` };
    case "bw_img_asset": return { ...empty(), html: `<img data-asset="${escapeHtml(f(b, "ASSET", ""))}" src="${resolveAsset(f(b, "ASSET", ""))}" alt="${escapeHtml(f(b, "ALT", "mi foto"))}" />\n` };
    case "bw_video_asset": return { ...empty(), html: `<video controls width="300" data-asset="${escapeHtml(f(b, "ASSET", ""))}" src="${resolveAsset(f(b, "ASSET", ""))}"></video>\n` };

    // ===== CSS (exigen selector/propiedad escritos por el alumno) =====
    case "bw_css_color": {
      const sel = f(b, "SEL", "").trim();
      if (!sel) return empty();
      return { ...empty(), css: `${sel}{color:${f(b, "C", "#ff6b35")};background:${f(b, "BG", "#1a1523")};padding:12px;border-radius:12px;}\n` };
    }
    case "bw_css_font": {
      const sel = f(b, "SEL", "").trim();
      if (!sel) return empty();
      return { ...empty(), css: `${sel}{font-size:${f(b, "SIZE", "32")}px;}\n` };
    }
    case "bw_css_box": {
      const sel = f(b, "SEL", "").trim();
      if (!sel) return empty();
      return { ...empty(), css: `${sel}{padding:${f(b, "PAD", "16")}px;border:3px solid #1a1523;border-radius:${f(b, "RAD", "12")}px;background:white;}\n` };
    }
    case "bw_css_flex": return { ...empty(), css: `body{display:flex;flex-direction:column;align-items:center;gap:12px;padding:24px;}\n` };
    case "bw_css_flex2": {
      const sel = f(b, "SEL", "").trim();
      if (!sel) return empty();
      return { ...empty(), css: `${sel}{display:flex;flex-direction:${f(b, "DIR", "row")};justify-content:${f(b, "JUST", "center")};align-items:${f(b, "ALIGN", "center")};gap:${f(b, "GAP", "12")}px;}\n` };
    }
    case "bw_css_grid3": return { ...empty(), css: `.grid,.galeria,#inv{display:grid;grid-template-columns:repeat(3,1fr);gap:${f(b, "GAP", "12")}px;}\n` };
    case "bw_css_grid": {
      const sel = f(b, "SEL", "").trim();
      if (!sel) return empty();
      return { ...empty(), css: `${sel}{display:grid;grid-template-columns:repeat(${f(b, "COLS", "3")},1fr);gap:${f(b, "GAP", "12")}px;}\n` };
    }
    case "bw_css_shadow": return { ...empty(), css: `div,button,.card{box-shadow:4px 4px 0 #1a1523;}\n` };
    case "bw_css_gradient": return { ...empty(), css: `body{background:linear-gradient(135deg,${f(b, "C1", "#ff6b35")},${f(b, "C2", "#a855f7")});color:white;}\n` };
    case "bw_css_badge": return { ...empty(), css: `.badge{position:absolute;top:-12px;right:-12px;background:#FF6B35;color:white;padding:4px 10px;border-radius:999px;border:2px solid #1a1523;}.card{position:relative;}\n` };
    case "bw_css_responsive": return { ...empty(), css: `@media(max-width:768px){.grid,.galeria{grid-template-columns:1fr !important;}body{padding:12px;}}\n` };
    case "bw_css_animate": return { ...empty(), css: `@keyframes salto{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}.bloqui,button{animation:salto 1.2s infinite;}\n` };
    case "bw_css_hover": {
      const sel = f(b, "SEL", "").trim();
      if (!sel) return empty();
      return { ...empty(), css: `${sel}{transition:transform .2s;}${sel}:hover{transform:scale(1.05);}\n` };
    }
    case "bw_css_center": return { ...empty(), css: `body{text-align:center;}\n` };
    case "bw_css_dark": return { ...empty(), css: `:root{--bg:#FFF8EC;--tx:#1a1523;}.dark{--bg:#12101a;--tx:#FFF8EC;}body{background:var(--bg);color:var(--tx);}\n` };
    case "bw_css_card": {
      const sel = f(b, "SEL", "").trim();
      if (!sel) return empty();
      return { ...empty(), css: `${sel}{background:white;border:4px solid #1a1523;border-radius:16px;padding:24px;box-shadow:6px 6px 0 #1a1523;}\n` };
    }
    case "bw_css_transition": {
      const sel = f(b, "SEL", "").trim();
      if (!sel) return empty();
      return { ...empty(), css: `${sel}{transition:${f(b, "PROP", "all")} ${f(b, "TIME", ".2s")} ease;}\n` };
    }
    case "bw_css_transform": {
      const sel = f(b, "SEL", "").trim();
      if (!sel) return empty();
      return { ...empty(), css: `${sel}{transform:${f(b, "HOW", "scale(1.05)")};}\n` };
    }
    case "bw_css_media": {
      const w = f(b, "W", "").trim();
      if (!w) return empty();
      const body = inner(b, "DO");
      return { ...body, css: `@media(max-width:${w}px){\n${body.css}}\n` };
    }
    case "bw_css_sticky": {
      const sel = f(b, "SEL", "").trim();
      if (!sel) return empty();
      return { ...empty(), css: `${sel}{position:sticky;top:${f(b, "TOP", "0")}px;z-index:10;}\n` };
    }
    case "bw_css_wrap": {
      const sel = f(b, "SEL", "").trim();
      if (!sel) return empty();
      return { ...empty(), css: `${sel}{display:flex;flex-wrap:${f(b, "MODE", "wrap")};gap:12px;}\n` };
    }
    case "bw_css_nth": {
      const sel = f(b, "SEL", "").trim();
      if (!sel) return empty();
      return { ...empty(), css: `${sel}:nth-child(${f(b, "N", "odd")}){background:${f(b, "BG", "#FFC700")};}\n` };
    }
    case "bw_css_radial": return { ...empty(), css: `body{background:radial-gradient(circle,${f(b, "C1", "#FFC700")},${f(b, "C2", "#FF6B35")});}\n` };
    case "bw_css_comment": {
      const txt = f(b, "TEXT", "").trim();
      if (!txt) return empty();
      return { ...empty(), css: `/* ${txt.replace(/\*\//g, "")} */\n` };
    }
    case "bw_css_rule": {
      const sel = f(b, "SEL", "").trim();
      const prop = f(b, "PROP", "").trim();
      const val = f(b, "VAL", "").trim();
      if (!sel || !prop || !val) return empty();
      return { ...empty(), css: `${sel}{${prop}:${val};}\n` };
    }
    case "bw_css_typography": {
      const sel = f(b, "SEL", "").trim();
      if (!sel) return empty();
      return { ...empty(), css: `${sel}{font-family:${f(b, "FONT", "system-ui, sans-serif")};font-weight:${f(b, "WEIGHT", "400")};font-style:${f(b, "STYLE", "normal")};text-align:${f(b, "ALIGN", "left")};line-height:1.6;}\n` };
    }
    case "bw_css_text_deco": {
      const sel = f(b, "SEL", "").trim();
      if (!sel) return empty();
      return { ...empty(), css: `${sel}{text-decoration:${f(b, "DECO", "none")};text-transform:${f(b, "TRANS", "none")};letter-spacing:${f(b, "SPACE", "0px")};}\n` };
    }
    case "bw_css_bg": {
      const sel = f(b, "SEL", "").trim();
      const raw = f(b, "IMG", "").trim();
      if (!sel || !raw) return empty();
      const imgVal = raw.startsWith("http") || raw.startsWith("data:") ? `url("${raw}")` : raw;
      return { ...empty(), css: `${sel}{background-image:${imgVal};background-size:${f(b, "SIZE", "cover")};background-position:${f(b, "POS", "center")};background-repeat:${f(b, "REP", "no-repeat")};}\n` };
    }
    case "bw_css_border": {
      const sel = f(b, "SEL", "").trim();
      if (!sel) return empty();
      return { ...empty(), css: `${sel}{border:${f(b, "W", "3px")} ${f(b, "STYLE", "solid")} ${f(b, "C", "#1a1523")};border-radius:${f(b, "RAD", "12px")};}\n` };
    }
    case "bw_css_text_shadow": {
      const sel = f(b, "SEL", "").trim();
      if (!sel) return empty();
      const out = f(b, "OUT", "none");
      const outCss = out !== "none" ? `outline:${out};outline-offset:4px;` : "";
      return { ...empty(), css: `${sel}{text-shadow:3px 3px 0 ${f(b, "C", "#FF6B35")};${outCss}}\n` };
    }
    case "bw_css_box_model": {
      const sel = f(b, "SEL", "").trim();
      if (!sel) return empty();
      const mar = f(b, "MAR", "").trim();
      const pad = f(b, "PAD", "").trim();
      const marCss = mar ? `margin:${mar};` : "";
      const padCss = pad ? `padding:${pad};` : "";
      return { ...empty(), css: `${sel}{${marCss}${padCss}box-sizing:${f(b, "BOX", "border-box")};}\n` };
    }
    case "bw_css_size": {
      const sel = f(b, "SEL", "").trim();
      if (!sel) return empty();
      const w = f(b, "W", "").trim();
      const h = f(b, "H", "").trim();
      const mw = f(b, "MAXW", "").trim();
      if (!w && !h && !mw) return empty();
      return { ...empty(), css: `${sel}{${w ? `width:${w};` : ""}${h ? `height:${h};` : ""}${mw ? `max-width:${mw};` : ""}}\n` };
    }
    case "bw_css_display": {
      const sel = f(b, "SEL", "").trim();
      if (!sel) return empty();
      return { ...empty(), css: `${sel}{display:${f(b, "MODE", "block")};}\n` };
    }
    case "bw_css_position": {
      const sel = f(b, "SEL", "").trim();
      if (!sel) return empty();
      const top = f(b, "TOP", "").trim();
      const left = f(b, "LEFT", "").trim();
      const z = f(b, "Z", "").trim();
      return { ...empty(), css: `${sel}{position:${f(b, "POS", "relative")};${top ? `top:${top};` : ""}${left ? `left:${left};` : ""}${z ? `z-index:${z};` : ""}}\n` };
    }
    case "bw_css_overflow": {
      const sel = f(b, "SEL", "").trim();
      if (!sel) return empty();
      return { ...empty(), css: `${sel}{overflow:${f(b, "OV", "auto")};visibility:${f(b, "VIS", "visible")};}\n` };
    }
    case "bw_css_img_fit": {
      const sel = f(b, "SEL", "").trim();
      if (!sel) return empty();
      return { ...empty(), css: `${sel}{max-width:100%;height:auto;object-fit:${f(b, "FIT", "cover")};aspect-ratio:${f(b, "RATIO", "16 / 9")};}\n` };
    }
    case "bw_css_pseudo": {
      const sel = f(b, "SEL", "").trim();
      const prop = f(b, "PROP", "").trim();
      const val = f(b, "VAL", "").trim();
      if (!sel || !prop || !val) return empty();
      const ps = f(b, "PSEUDO", ":hover");
      const extra = (ps === "::before" || ps === "::after") ? 'content:"★ ";' : "";
      return { ...empty(), css: `${sel}${ps}{${extra}${prop}:${val};}\n` };
    }
    case "bw_css_keyframes": {
      const rawName = f(b, "NAME", "").trim();
      const sel = f(b, "SEL", "").trim();
      if (!rawName || !sel) return empty();
      const name = sanitizeId(rawName);
      const fx = f(b, "FX", "float");
      const frames =
        fx === "pulse"
          ? "0%,100%{transform:scale(1)}50%{transform:scale(1.06)}"
          : fx === "slide"
            ? "0%{opacity:0;transform:translateY(20px)}100%{opacity:1;transform:translateY(0)}"
            : fx === "spin"
              ? "0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}"
              : "0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}";
      return { ...empty(), css: `@keyframes ${name}{${frames}}\n${sel}{animation:${name} ${f(b, "DUR", "1.5s")} ease ${f(b, "ITER", "infinite")};}\n` };
    }
    case "bw_css_var": {
      const rawName = f(b, "NAME", "").trim();
      const val = f(b, "VAL", "").trim();
      if (!rawName || !val) return empty();
      return { ...empty(), css: `:root{--${sanitizeId(rawName)}:${val};}\n` };
    }

    // ===== JS =====
    case "bw_js_var": {
      const val = f(b, "VAL", "0");
      const lit = /^-?\d+(?:\.\d+)?$/.test(val) || /^(?:true|false|null)$/.test(val)
        ? val
        : JSON.stringify(val);
      return { ...empty(), js: `let ${sanitizeId(f(b, "NAME", "x"))} = ${lit};\n` };
    }
    case "bw_js_counter": return { ...empty(), js: `(function(){window._p=window._p||0;const b=document.getElementById('${f(b, "BTN", "btn")}'),s=document.getElementById('${f(b, "SPAN", "n")}');if(s)s.textContent=window._p;if(b)b.onclick=()=>{window._p++;if(s)s.textContent=window._p;window.dispatchEvent(new CustomEvent('bw-puntos',{detail:window._p}));};})();\n` };
    case "bw_js_text": return { ...empty(), js: `document.getElementById('${f(b, "ID", "x")}').textContent=${JSON.stringify(f(b, "TEXT", ""))};\n` };
    case "bw_js_click": return { ...empty(), js: `document.getElementById('${f(b, "ID", "magia")}').onclick=function(){this.textContent=${JSON.stringify(f(b, "MSG", "¡Lo lograste!"))};};\n` };
    case "bw_js_if": return { ...empty(), js: `(function(){const N=${Number(f(b, "N", "10"))||10},MSG=${JSON.stringify(f(b, "MSG", "win"))};const check=()=>{if((window._p||0)>=N){if(!document.getElementById('bw-win-msg')){document.body.insertAdjacentHTML('beforeend','<p id="bw-win-msg">'+MSG+'</p>');}}};window.addEventListener('bw-puntos',check);check();})();\n` };
    case "bw_js_greet": return { ...empty(), js: `document.getElementById('${f(b, "BTN", "b")}').onclick=()=>{const v=document.getElementById('${f(b, "INP", "nom")}').value||'crack';document.getElementById('${f(b, "T", "t")}').textContent='Hola '+v+'!';};\n` };
    case "bw_js_list": return { ...empty(), js: `(function(){const items=${JSON.stringify(f(b, "ITEMS", "").split(",").map((s: string) => s.trim()))};document.getElementById('${f(b, "DIV", "inv")}').innerHTML=items.map(i=>'<div>'+i+'</div>').join('');})();\n` };
    case "bw_js_validate": return { ...empty(), js: `document.getElementById('${f(b, "F", "f")}').onsubmit=e=>{e.preventDefault();const em=document.getElementById('${f(b, "E", "e")}').value;if(!em.includes('@')){document.getElementById('${f(b, "ERR", "err")}').textContent='Email inválido';return;}document.getElementById('${f(b, "ERR", "err")}').textContent='¡Registro correcto!';};\n` };
    case "bw_js_save": return { ...empty(), js: `(function(){let best=Number(localStorage.getItem('bw-best')||0);const s=document.getElementById('${f(b, "SPAN", "r")}');if(s)s.textContent=best;document.getElementById('${f(b, "BTN", "j")}').onclick=()=>{best++;localStorage.setItem('bw-best',best);if(s)s.textContent=best;};})();\n` };
    case "bw_js_fetch": return { ...empty(), js: `document.getElementById('${f(b, "BTN", "go")}').onclick=async()=>{const o=document.getElementById('${f(b, "OUT", "out")}');o.textContent='Cargando...';try{const r=await fetch('https://pokeapi.co/api/v2/pokemon/pikachu');const d=await r.json();o.textContent='¡'+d.name+'!';}catch{o.textContent='Sin internet, intenta de nuevo';}};\n` };
    case "bw_js_log": {
      const raw = f(b, "WHAT", "").trim();
      if (!raw) return empty();
      const isExpr =
        /^["'`]/.test(raw) ||
        /^[a-zA-Z_$][\w$.[\]()]*$/.test(raw) ||
        /^typeof\s+/.test(raw) ||
        /[+\-*/%]/.test(raw);
      return { ...empty(), js: `console.log(${isExpr ? raw : JSON.stringify(raw)});\n` };
    }
    case "bw_js_level": return { ...empty(), js: `(function(){const show=()=>{const n=document.getElementById('${f(b, "N", "n")}');const v=n?Number(n.textContent||0):(window._p||0);if(v>=10){const m=document.getElementById('${f(b, "MSG", "msg")}');if(m)m.textContent='¡Nivel pro!';}};window.addEventListener('bw-puntos',show);show();})();\n` };
    case "bw_js_win": return { ...empty(), js: `(function(){const N=${Number(f(b, "N", "20"))||20};const win=()=>{if((window._p||0)>=N&&!document.getElementById('bw-win')){document.body.insertAdjacentHTML('beforeend','<p id="bw-win">¡GANASTE!</p>');}};window.addEventListener('bw-puntos',win);win();})();\n` };
    case "bw_js_timer": return { ...empty(), js: `setTimeout(()=>alert(${JSON.stringify(f(b, "MSG", "¡Tiempo!"))}),${(Number(f(b, "SEC", "30"))||30)*1000});\n` };
    case "bw_js_ifelse": {
      const cond = f(b, "COND", "window._p>=5");
      const then = inner(b, "DO").js;
      const els = inner(b, "ELSE").js;
      const body = els
        ? `if(${cond}){\n${then}} else {\n${els}}\n`
        : `if(${cond}){\n${then}}\n`;
      return { ...empty(), js: body };
    }
    case "bw_js_repeat": {
      const body = inner(b, "DO").js;
      return { ...empty(), js: `for(let i=0;i<${Number(f(b, "N", "3")) || 3};i++){\n${body}}\n` };
    }
    case "bw_js_func": {
      const body = inner(b, "DO").js;
      return { ...empty(), js: `function ${sanitizeId(f(b, "NAME", "miFuncion"))}(){\n${body}}\n` };
    }
    case "bw_js_call": return { ...empty(), js: `${sanitizeId(f(b, "NAME", "miFuncion"))}();\n` };
    case "bw_js_onclick": {
      const body = inner(b, "DO").js;
      return { ...empty(), js: `document.getElementById('${f(b, "ID", "btn")}').onclick=function(){\n${body}};\n` };
    }
    case "bw_js_settimeout": {
      const body = inner(b, "DO").js;
      return { ...empty(), js: `setTimeout(function(){\n${body}}, ${Number(f(b, "MS", "1000")) || 1000});\n` };
    }
    case "bw_js_obj": return { ...empty(), js: `const ${sanitizeId(f(b, "NAME", "heroe"))} = {${f(b, "PROPS", "nombre:'Bloqui',poder:10")}};\n` };
    case "bw_js_arr": {
      const items = f(b, "ITEMS", "").split(",").map((s: string) => s.trim()).filter(Boolean);
      return { ...empty(), js: `let ${sanitizeId(f(b, "NAME", "lista"))} = [${items.map((i: string) => JSON.stringify(i)).join(",")}];\n` };
    }
    case "bw_js_push": return { ...empty(), js: `${sanitizeId(f(b, "ARR", "lista"))}.push(${JSON.stringify(f(b, "VAL", ""))});\n` };
    case "bw_js_filter": {
      const arr = sanitizeId(f(b, "ARR", "lista"));
      return { ...empty(), js: `${arr} = ${arr}.filter(x => x !== ${JSON.stringify(f(b, "VAL", ""))});\n` };
    }
    case "bw_js_class": {
      const action = ["add", "remove", "toggle"].includes(f(b, "ACTION", "add")) ? f(b, "ACTION", "add") : "add";
      return { ...empty(), js: `document.getElementById('${f(b, "ID", "btn")}').classList.${action}(${JSON.stringify(f(b, "CLASE", "activo"))});\n` };
    }
    case "bw_js_qs": {
      const sel = f(b, "SEL", "").trim();
      if (!sel) return empty();
      return { ...empty(), js: `(function(){const el=document.querySelector(${JSON.stringify(sel)});if(el)el.textContent=${JSON.stringify(f(b, "TEXT", ""))};})();\n` };
    }
    case "bw_js_comment": {
      const txt = f(b, "TEXT", "").trim();
      if (!txt) return empty();
      return { ...empty(), js: `// ${txt}\n` };
    }
    case "bw_js_const": {
      const name = f(b, "NAME", "").trim();
      const val = f(b, "VAL", "").trim();
      if (!name || !val) return empty();
      const lit = /^-?\d+(?:\.\d+)?$/.test(val) || /^(?:true|false|null)$/.test(val)
        ? val
        : JSON.stringify(val);
      return { ...empty(), js: `const ${sanitizeId(name)} = ${lit};\n` };
    }
    case "bw_js_op": {
      const out = f(b, "OUT", "").trim();
      const a = f(b, "A", "").trim();
      const op = f(b, "OP", "+");
      const bb = f(b, "B", "").trim();
      if (!out || !a || !bb) return empty();
      return { ...empty(), js: `let ${sanitizeId(out)} = ${a} ${op} ${bb};\n` };
    }
    case "bw_js_typeof": {
      const v = f(b, "VAL", "").trim();
      if (!v) return empty();
      return { ...empty(), js: `console.log(typeof ${v});\n` };
    }
    case "bw_js_switch": {
      const expr = f(b, "EXPR", "").trim();
      const c1 = f(b, "CASE1", "1").trim();
      if (!expr) return empty();
      const lit = /^-?\d+(?:\.\d+)?$/.test(c1) ? c1 : JSON.stringify(c1);
      const d1 = inner(b, "DO1").js;
      const df = inner(b, "DEF").js;
      return { ...empty(), js: `switch (${expr}) {\n  case ${lit}:\n${d1}    break;\n  default:\n${df}}\n` };
    }
    case "bw_js_while": {
      const cond = f(b, "COND", "").trim();
      if (!cond) return empty();
      const body = inner(b, "DO").js;
      return { ...empty(), js: `while (${cond}) {\n${body}}\n` };
    }
    case "bw_js_func_ret": {
      const name = f(b, "NAME", "").trim();
      if (!name) return empty();
      const params = f(b, "PARAMS", "").trim();
      const body = inner(b, "DO").js;
      const ret = f(b, "RET", "").trim();
      return { ...empty(), js: `function ${sanitizeId(name)}(${params}) {\n${body}${ret ? `  return ${ret};\n` : ""}}\n` };
    }
    case "bw_js_dom_create": {
      const parent = f(b, "PARENT", "").trim();
      const text = f(b, "TEXT", "").trim();
      if (!parent) return empty();
      const tag = f(b, "TAG", "p");
      return { ...empty(), js: `(function(){const p=document.querySelector(${JSON.stringify(parent)})||document.getElementById(${JSON.stringify(parent.replace(/^#/, ""))});if(p){const el=document.createElement(${JSON.stringify(tag)});el.textContent=${JSON.stringify(text)};p.appendChild(el);}})();\n` };
    }
    case "bw_js_event": {
      const sel = f(b, "SEL", "").trim();
      if (!sel) return empty();
      const evt = f(b, "EVT", "click");
      const body = inner(b, "DO").js;
      const prev = evt === "submit" ? "  e.preventDefault();\n" : "";
      return { ...empty(), js: `(function(){const el=document.querySelector(${JSON.stringify(sel)})||document.getElementById(${JSON.stringify(sel.replace(/^#/, ""))});if(el){el.addEventListener(${JSON.stringify(evt)}, function(e){\n${prev}${body}});}})();\n` };
    }
    case "bw_js_storage": {
      const key = f(b, "KEY", "").trim();
      if (!key) return empty();
      const act = f(b, "ACT", "set");
      const val = f(b, "VAL", "").trim();
      if (act === "get") return { ...empty(), js: `console.log(localStorage.getItem(${JSON.stringify(key)}));\n` };
      if (act === "remove") return { ...empty(), js: `localStorage.removeItem(${JSON.stringify(key)});\n` };
      return { ...empty(), js: `localStorage.setItem(${JSON.stringify(key)}, ${JSON.stringify(val)});\n` };
    }
    case "bw_js_try": {
      const t = inner(b, "TRY").js;
      const c = inner(b, "CATCH").js;
      return { ...empty(), js: `try {\n${t}} catch (error) {\n${c || "  console.error(error.message);\n"}}\n` };
    }
    case "bw_js_json": {
      const v = f(b, "VAR", "").trim();
      const src = f(b, "SRC", "").trim();
      if (!v || !src) return empty();
      const mode = f(b, "MODE", "stringify");
      const fn = mode === "parse" ? "JSON.parse" : "JSON.stringify";
      return { ...empty(), js: `const ${sanitizeId(v)} = ${fn}(${src});\n` };
    }
    case "bw_js_async": {
      const url = f(b, "URL", "").trim();
      const v = f(b, "VAR", "datos").trim() || "datos";
      if (!url) return empty();
      const body = inner(b, "DO").js;
      return { ...empty(), js: `(async function(){\n  try {\n    const res = await fetch(${JSON.stringify(url)});\n    const ${sanitizeId(v)} = await res.json();\n${body}  } catch (err) {\n    console.error(err);\n  }\n})();\n` };
    }
    case "bw_js_code": {
      const code = f(b, "CODE", "").trim();
      if (!code) return empty();
      return { ...empty(), js: `${code}${code.endsWith(";") || code.endsWith("}") ? "" : ";"}\n` };
    }
    case "bw_nav_links": {
      const brand = escapeHtml(f(b, "BRAND", "MiSitio"));
      const raw = f(b, "LINKS", "Inicio:#inicio");
      const items = raw
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .map((pair) => {
          const [txt, href] = pair.split(":").map((x) => x.trim());
          return `<a href="${escapeHtml(href || "#")}">${escapeHtml(txt || "Enlace")}</a>`;
        })
        .join(" ");
      return { ...empty(), html: `<nav class="navbar"><strong>${brand}</strong><div class="nav-links">${items}</div></nav>\n` };
    }
    case "bw_hero": {
      const title = escapeHtml(f(b, "TITLE", "Bienvenido"));
      const sub = escapeHtml(f(b, "SUB", ""));
      const cta = escapeHtml(f(b, "CTA", "Explorar"));
      const btnId = idAttr(f(b, "BTN_ID", "btnHero"));
      return {
        ...empty(),
        html: `<header class="hero"><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ""}${cta ? `<button${btnId} type="button">${cta}</button>` : ""}</header>\n`,
      };
    }
    case "bw_card_box": {
      const cls = f(b, "CLS", "").trim();
      const clsAttr = cls ? ` class="${escapeHtml(cls)}"` : "";
      const id = idAttr(f(b, "ID", ""));
      const ch = inner(b, "CHILDREN");
      return { ...ch, html: `<article${clsAttr}${id}>\n${ch.html}</article>\n` };
    }
    case "bw_css_theme": {
      const bg = f(b, "BG", "#fff8ec").trim() || "#fff8ec";
      const col = f(b, "COLOR", "#1a1523").trim() || "#1a1523";
      const font = f(b, "FONT", "system-ui, sans-serif");
      return { ...empty(), css: `body{background:${bg};color:${col};font-family:${font};margin:0;padding:20px;}\n` };
    }
    case "bw_css_glass": {
      const sel = f(b, "SEL", "").trim();
      if (!sel) return empty();
      const blur = f(b, "BLUR", "12");
      return {
        ...empty(),
        css: `${sel}{background:rgba(255,255,255,0.75);backdrop-filter:blur(${blur}px);-webkit-backdrop-filter:blur(${blur}px);border:1px solid rgba(255,255,255,0.4);border-radius:16px;padding:16px;}\n`,
      };
    }
    case "bw_css_raw": {
      const raw = f(b, "CSS", "").trim();
      if (!raw) return empty();
      return { ...empty(), css: `${raw}\n` };
    }
    case "bw_js_html": {
      const id = f(b, "ID", "").trim();
      const html = f(b, "HTML", "");
      if (!id) return empty();
      return {
        ...empty(),
        js: `(function(){const el=document.getElementById(${JSON.stringify(id)});if(el)el.innerHTML=${JSON.stringify(html)};})();\n`,
      };
    }
    case "bw_js_val": {
      const id = f(b, "ID", "").trim();
      const v = sanitizeId(f(b, "VAR", "valor").trim() || "valor");
      if (!id) return empty();
      return {
        ...empty(),
        js: `const ${v} = (document.getElementById(${JSON.stringify(id)})?.value ?? "");\n`,
      };
    }
    default:
      return empty();
  }
}

// Genera el código a partir de los bloques raíz (top blocks) del workspace.
export function generateFromBlocks(topBlocks: Block[]): { html: string; css: string; js: string } {
  let out = empty();
  for (const b of topBlocks) {
    out = merge(out, chainFrag(b));
  }
  return { html: out.html, css: out.css, js: out.js };
}

function escapeHtml(s: string): string {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Atributo id opcional: vacío => sin atributo.
function idAttr(raw: string): string {
  const id = String(raw || "").trim();
  return id ? ` id="${escapeHtml(id)}"` : "";
}

function sanitizeId(s: string): string {
  return String(s).replace(/[^a-zA-Z0-9_]/g, "_").slice(0, 30) || "x";
}

// Resuelve assetId -> data URL (cargan en iframes sandbox opacos; los blob: están
// prohibidos ahí). Sin romper SSR. Ver primeDataUrls() en lib/assets.
function resolveAsset(id: string): string {
  try {
    const g = globalThis as unknown as { __bw_urls?: Record<string, string> };
    const map = g.__bw_urls;
    if (map && map[id]) return map[id];
  } catch {}
  return "";
}

// Reemplaza data-asset con URLs frescas (llamar tras generar, con cachedUrls())
export function hydrateAssets(html: string, urls: Record<string, string>): string {
  let out = html;
  for (const [id, url] of Object.entries(urls)) {
    out = out.split(`data-asset="${id}" src=""`).join(`data-asset="${id}" src="${url}"`);
    out = out.split(`data-asset="${id}"`).join(`data-asset="${id}"`);
    // si el src quedó vacío pero tenemos url, inyéctalo
    out = out.replace(new RegExp(`data-asset="${escapeReg(id)}" src=""`, "g"), `data-asset="${id}" src="${url}"`);
  }
  return out;
}

function escapeReg(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Hoja base BLOCKWEB: da aspecto decente sin ensuciar el HTML generado con estilos inline.
const BASE_CSS = `*{box-sizing:border-box}
body{font-family:system-ui,-apple-system,'Segoe UI',sans-serif;margin:0;padding:16px;background:#fff8ec;color:#1a1523;line-height:1.5}
h1,h2,h3{line-height:1.15}
img,video,iframe{max-width:100%;border-radius:12px}
button{padding:12px 20px;border-radius:12px;border:3px solid #1a1523;background:#FFC700;font-weight:800;color:#1a1523;cursor:pointer;font:inherit}
input,select,textarea,label{padding:8px;border-radius:8px;border:2px solid #1a1523;font:inherit}
label{display:inline-flex;gap:6px;align-items:center}
table{border-collapse:collapse}
th,td{border:2px solid #1a1523;padding:6px 10px}
a{color:#2563EB}`;

export function combineSrcDoc(html: string, css: string, js: string): string {
  // Los bloques de <head> (título/meta) se generan dentro del flujo; los subimos
  // al <head> real para que sean válidos y Google los lea.
  const headTags = (html.match(/<title[\s\S]*?<\/title>|<meta\b[^>]*>|<link\b[^>]*>/gi) || []).join("\n");
  const bodyHtml = html.replace(/<title[\s\S]*?<\/title>|<meta\b[^>]*>|<link\b[^>]*>/gi, "");
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${headTags}<style>${BASE_CSS}\n${css}</style></head><body>${bodyHtml || "<p style='opacity:.6'>Arrastra bloques</p>"}<script>${js}<\/script></body></html>`;
}
