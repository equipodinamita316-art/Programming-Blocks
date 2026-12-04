import { TOOLBOX } from "./toolbox";
import type { CursoSlug } from "../store";

type ToolboxCategory = { kind: string; name?: string; colour?: string; contents: unknown[] };
type Toolbox = { kind: string; contents: ToolboxCategory[] };

function allCategories(): ToolboxCategory[] {
  return TOOLBOX.contents as ToolboxCategory[];
}

export const HTML_TYPES = [
  "bw_h", "bw_p", "bw_comment", "bw_text_format", "bw_a", "bw_img", "bw_button",
  "bw_input", "bw_input_valid", "bw_textarea", "bw_select", "bw_checkbox",
  "bw_list", "bw_list_wrap", "bw_li", "bw_table", "bw_table_pro", "bw_form",
  "bw_fieldset", "bw_video", "bw_details", "bw_counter_html",
  "bw_img_asset", "bw_video_asset", "bw_sem", "bw_figure", "bw_time", "bw_address",
  "bw_div", "bw_span", "bw_a11y", "bw_br", "bw_hr", "bw_audio", "bw_iframe",
  "bw_head", "bw_link_css", "bw_progress",
  "bw_nav_links", "bw_hero", "bw_card_box",
];

export const CSS_TYPES = [
  "bw_css_color", "bw_css_font", "bw_css_box", "bw_css_card", "bw_css_flex",
  "bw_css_grid3", "bw_css_shadow", "bw_css_gradient", "bw_css_badge",
  "bw_css_hover", "bw_css_center", "bw_css_animate", "bw_css_responsive", "bw_css_dark",
  "bw_css_flex2", "bw_css_grid", "bw_css_transition", "bw_css_transform", "bw_css_media",
  "bw_css_sticky",
  "bw_css_wrap", "bw_css_nth", "bw_css_radial",
  "bw_css_comment", "bw_css_rule", "bw_css_typography", "bw_css_text_deco",
  "bw_css_bg", "bw_css_border", "bw_css_text_shadow", "bw_css_box_model",
  "bw_css_size", "bw_css_display", "bw_css_position", "bw_css_overflow",
  "bw_css_img_fit", "bw_css_pseudo", "bw_css_keyframes", "bw_css_var",
  "bw_css_theme", "bw_css_glass", "bw_css_raw",
];

export const JS_TYPES = [
  "bw_js_var", "bw_js_counter", "bw_js_text", "bw_js_click", "bw_js_if",
  "bw_js_greet", "bw_js_list", "bw_js_validate", "bw_js_save", "bw_js_fetch",
  "bw_js_log", "bw_js_level", "bw_js_win", "bw_js_timer",
  "bw_js_ifelse", "bw_js_repeat", "bw_js_func", "bw_js_call", "bw_js_onclick", "bw_js_settimeout",
  "bw_js_obj",
  "bw_js_arr", "bw_js_push", "bw_js_filter", "bw_js_class", "bw_js_qs",
  "bw_js_comment", "bw_js_const", "bw_js_op", "bw_js_typeof", "bw_js_switch",
  "bw_js_while", "bw_js_func_ret", "bw_js_dom_create", "bw_js_event",
  "bw_js_storage", "bw_js_try", "bw_js_json", "bw_js_async", "bw_js_code",
  "bw_js_html", "bw_js_val",
];

export const ALLOW: Record<CursoSlug, Set<string>> = {
  html: new Set(HTML_TYPES),
  css: new Set([...HTML_TYPES, ...CSS_TYPES]),
  js: new Set([...HTML_TYPES, ...CSS_TYPES, ...JS_TYPES]),
};

export const ALLOW_FAMILY: Record<"html" | "css" | "js", Set<string>> = {
  html: new Set(HTML_TYPES),
  css: new Set(CSS_TYPES),
  js: new Set(JS_TYPES),
};

// Bloques protagonistas por lección (aparecen arriba del todo en la categoría "★ Lección")
export const LESSON_BLOCKS: Record<string, string[]> = {
  "html-1": ["bw_h", "bw_p"],
  "html-2": ["bw_head", "bw_h", "bw_p"],
  "html-3": ["bw_div", "bw_h", "bw_p", "bw_hr", "bw_br"],
  "html-4": ["bw_head", "bw_comment", "bw_div", "bw_h", "bw_p", "bw_br", "bw_hr"],
  "html-5": ["bw_h", "bw_comment", "bw_text_format", "bw_p"],
  "html-6": ["bw_a", "bw_h", "bw_p", "bw_hr"],
  "html-7": ["bw_img", "bw_img_asset", "bw_div", "bw_h", "bw_a"],
  "html-8": ["bw_head", "bw_h", "bw_text_format", "bw_img", "bw_list_wrap", "bw_li", "bw_list", "bw_a"],
  "html-9": ["bw_h", "bw_div", "bw_audio", "bw_video", "bw_video_asset", "bw_iframe", "bw_p"],
  "html-10": ["bw_div", "bw_span", "bw_h", "bw_p", "bw_text_format", "bw_hr"],
  "html-11": ["bw_sem", "bw_h", "bw_p", "bw_a", "bw_list"],
  "html-12": ["bw_sem", "bw_figure", "bw_time", "bw_details", "bw_address", "bw_h", "bw_p", "bw_text_format"],
  "html-13": ["bw_sem", "bw_table_pro", "bw_table", "bw_figure", "bw_time", "bw_address", "bw_h"],
  "html-14": ["bw_sem", "bw_form", "bw_input", "bw_h", "bw_p"],
  "html-15": ["bw_form", "bw_input", "bw_checkbox", "bw_h"],
  "html-16": ["bw_form", "bw_fieldset", "bw_select", "bw_textarea", "bw_checkbox", "bw_button", "bw_h"],
  "html-17": ["bw_sem", "bw_form", "bw_fieldset", "bw_input", "bw_input_valid", "bw_select", "bw_textarea", "bw_checkbox"],
  "html-18": ["bw_head", "bw_link_css", "bw_sem", "bw_figure", "bw_time", "bw_address", "bw_h", "bw_p"],
  "html-19": ["bw_sem", "bw_a11y", "bw_h", "bw_img", "bw_table", "bw_form", "bw_fieldset", "bw_input"],
  "html-20": ["bw_head", "bw_link_css", "bw_sem", "bw_h", "bw_comment", "bw_text_format", "bw_a", "bw_figure", "bw_video", "bw_list", "bw_table_pro", "bw_form", "bw_fieldset", "bw_input", "bw_select", "bw_textarea", "bw_time", "bw_address"],
  // CSS (25 lecciones · 5 módulos — incluyen bw_link_css para enlazar estilos.css desde index.html)
  "css-1": ["bw_link_css", "bw_css_color", "bw_css_font", "bw_css_center"],
  "css-2": ["bw_link_css", "bw_css_comment", "bw_css_rule", "bw_css_color", "bw_css_font"],
  "css-3": ["bw_link_css", "bw_css_color", "bw_css_font", "bw_css_box", "bw_css_rule"],
  "css-4": ["bw_link_css", "bw_css_rule", "bw_css_color", "bw_css_font", "bw_css_box"],
  "css-5": ["bw_link_css", "bw_css_rule", "bw_css_color", "bw_css_font"],
  "css-6": ["bw_link_css", "bw_css_color", "bw_css_rule", "bw_css_gradient", "bw_css_bg"],
  "css-7": ["bw_link_css", "bw_css_typography", "bw_css_font", "bw_css_text_deco", "bw_css_center"],
  "css-8": ["bw_link_css", "bw_css_bg", "bw_css_gradient", "bw_css_radial", "bw_css_color"],
  "css-9": ["bw_link_css", "bw_css_border", "bw_css_shadow", "bw_css_text_shadow", "bw_css_card"],
  "css-10": ["bw_link_css", "bw_css_box_model", "bw_css_font", "bw_css_size", "bw_css_rule"],
  "css-11": ["bw_link_css", "bw_css_box_model", "bw_css_border", "bw_css_box", "bw_css_rule"],
  "css-12": ["bw_link_css", "bw_css_size", "bw_css_box_model", "bw_css_border", "bw_css_rule"],
  "css-13": ["bw_link_css", "bw_css_display", "bw_css_box_model", "bw_css_size", "bw_css_color"],
  "css-14": ["bw_link_css", "bw_css_position", "bw_css_sticky", "bw_css_badge", "bw_css_size"],
  "css-15": ["bw_link_css", "bw_css_overflow", "bw_css_position", "bw_css_size", "bw_css_display"],
  "css-16": ["bw_link_css", "bw_css_flex2", "bw_css_flex", "bw_css_wrap", "bw_css_card"],
  "css-17": ["bw_link_css", "bw_css_grid", "bw_css_grid3", "bw_css_rule", "bw_css_card"],
  "css-18": ["bw_link_css", "bw_css_media", "bw_css_responsive", "bw_css_grid", "bw_css_flex2"],
  "css-19": ["bw_link_css", "bw_css_img_fit", "bw_css_size", "bw_css_border", "bw_css_grid"],
  "css-20": ["bw_link_css", "bw_css_pseudo", "bw_css_hover", "bw_css_nth", "bw_css_border"],
  "css-21": ["bw_link_css", "bw_css_transition", "bw_css_pseudo", "bw_css_hover", "bw_css_card"],
  "css-22": ["bw_link_css", "bw_css_transform", "bw_css_transition", "bw_css_pseudo", "bw_css_card"],
  "css-23": ["bw_link_css", "bw_css_keyframes", "bw_css_animate", "bw_css_transform", "bw_css_card"],
  "css-24": ["bw_link_css", "bw_css_var", "bw_css_dark", "bw_css_rule", "bw_css_font"],
  "css-25": ["bw_link_css", "bw_css_var", "bw_css_flex2", "bw_css_grid", "bw_css_card", "bw_css_media", "bw_css_pseudo", "bw_css_transition", "bw_css_keyframes", "bw_css_img_fit", "bw_css_sticky"],
  // JavaScript (30 lecciones · 6 módulos)
  "js-1": ["bw_js_log", "bw_js_text", "bw_js_click"],
  "js-2": ["bw_js_comment", "bw_js_var", "bw_js_log"],
  "js-3": ["bw_js_var", "bw_js_const", "bw_js_log"],
  "js-4": ["bw_js_var", "bw_js_const", "bw_js_typeof", "bw_js_log"],
  "js-5": ["bw_js_var", "bw_js_op", "bw_js_log", "bw_js_code"],
  "js-6": ["bw_js_log", "bw_js_var", "bw_js_code", "bw_js_greet"],
  "js-7": ["bw_js_var", "bw_js_ifelse", "bw_js_log", "bw_js_code"],
  "js-8": ["bw_js_var", "bw_js_switch", "bw_js_log", "bw_js_code"],
  "js-9": ["bw_js_repeat", "bw_js_while", "bw_js_var", "bw_js_log"],
  "js-10": ["bw_js_while", "bw_js_repeat", "bw_js_ifelse", "bw_js_code", "bw_js_log"],
  "js-11": ["bw_js_func_ret", "bw_js_func", "bw_js_call", "bw_js_log"],
  "js-12": ["bw_js_func_ret", "bw_js_const", "bw_js_code", "bw_js_log"],
  "js-13": ["bw_js_arr", "bw_js_log", "bw_js_code"],
  "js-14": ["bw_js_arr", "bw_js_push", "bw_js_filter", "bw_js_log", "bw_js_code"],
  "js-15": ["bw_js_obj", "bw_js_arr", "bw_js_log", "bw_js_code"],
  "js-16": ["bw_js_text", "bw_js_qs", "bw_js_log"],
  "js-17": ["bw_js_qs", "bw_js_text", "bw_js_code", "bw_js_log"],
  "js-18": ["bw_js_text", "bw_js_qs", "bw_js_code"],
  "js-19": ["bw_js_class", "bw_js_onclick", "bw_js_code"],
  "js-20": ["bw_js_dom_create", "bw_js_onclick", "bw_js_code"],
  "js-21": ["bw_js_event", "bw_js_onclick", "bw_js_text", "bw_js_class"],
  "js-22": ["bw_js_event", "bw_js_validate", "bw_js_ifelse", "bw_js_text", "bw_js_code"],
  "js-23": ["bw_js_event", "bw_js_code", "bw_js_class", "bw_js_log"],
  "js-24": ["bw_js_settimeout", "bw_js_timer", "bw_js_code", "bw_js_log"],
  "js-25": ["bw_js_storage", "bw_js_json", "bw_js_save", "bw_js_log"],
  "js-26": ["bw_js_var", "bw_js_const", "bw_js_func_ret", "bw_js_code", "bw_js_log"],
  "js-27": ["bw_js_try", "bw_js_log", "bw_js_code"],
  "js-28": ["bw_js_obj", "bw_js_json", "bw_js_log", "bw_js_code"],
  "js-29": ["bw_js_async", "bw_js_fetch", "bw_js_try", "bw_js_log", "bw_js_dom_create"],
  "js-30": ["bw_js_const", "bw_js_func_ret", "bw_js_event", "bw_js_dom_create", "bw_js_storage", "bw_js_json", "bw_js_async", "bw_js_code"],
};

function buildHtmlCategories(lessonId?: string): ToolboxCategory[] {
  const all = allCategories();
  const baseHtml = all[0];
  const featured = lessonId ? LESSON_BLOCKS[lessonId] : undefined;
  const htmlFeatured = featured?.filter((t) => !t.startsWith("bw_css_") && !t.startsWith("bw_js_"));
  if (!htmlFeatured || htmlFeatured.length === 0) return [baseHtml];
  return [
    {
      kind: "category",
      name: "★ Lección",
      colour: "16",
      contents: htmlFeatured.map((type) => ({ kind: "block", type })),
    },
    {
      ...baseHtml,
      name: "Todos HTML",
    },
  ];
}

function buildCssCategories(lessonId?: string): ToolboxCategory[] {
  const all = allCategories();
  const baseCss = all[1];
  const featured = lessonId ? LESSON_BLOCKS[lessonId] : undefined;
  const cssFeatured = featured?.filter((t) => t.startsWith("bw_css_"));
  if (!cssFeatured || cssFeatured.length === 0) return [baseCss];
  return [
    {
      kind: "category",
      name: "★ Lección",
      colour: "210",
      contents: cssFeatured.map((type) => ({ kind: "block", type })),
    },
    {
      ...baseCss,
      name: "Todos CSS",
    },
  ];
}

function buildJsCategories(lessonId?: string): ToolboxCategory[] {
  const all = allCategories();
  const baseJs = all[2];
  const featured = lessonId ? LESSON_BLOCKS[lessonId] : undefined;
  const jsFeatured = featured?.filter((t) => t.startsWith("bw_js_"));
  if (!jsFeatured || jsFeatured.length === 0) return [baseJs];
  return [
    {
      kind: "category",
      name: "★ Lección",
      colour: "50",
      contents: jsFeatured.map((type) => ({ kind: "block", type })),
    },
    {
      ...baseJs,
      name: "Todos JS",
    },
  ];
}

export function getToolboxForCurso(curso: CursoSlug, lessonId?: string): Toolbox {
  const cats: ToolboxCategory[] = [...buildHtmlCategories(lessonId)];
  // HTML siempre (es la base)
  if (curso === "css" || curso === "js") cats.push(...buildCssCategories(lessonId));
  if (curso === "js") cats.push(...buildJsCategories(lessonId));
  return { kind: "categoryToolbox", contents: cats };
}

// Toolbox visible por pestaña del MiniEditor (solo cambia lo mostrado, no lo permitido).
export type Family = "html" | "css" | "js";

export function getDisplayToolbox(
  curso: CursoSlug,
  family: Family | null,
  lessonId?: string,
): Toolbox {
  if (!family) return getToolboxForCurso(curso, lessonId);
  const pick =
    family === "html"
      ? buildHtmlCategories(lessonId)
      : family === "css"
        ? buildCssCategories(lessonId)
        : buildJsCategories(lessonId);
  // Si el curso no incluye esa familia, muestra la completa del curso (no vacía).
  const hasCss = curso === "css" || curso === "js";
  const hasJs = curso === "js";
  if (family === "css" && !hasCss) return getToolboxForCurso(curso, lessonId);
  if (family === "js" && !hasJs) return getToolboxForCurso(curso, lessonId);
  return { kind: "categoryToolbox", contents: pick };
}

// Toolbox visible sin curso (Playground): subcategorías temáticas por familia para proyectos completos.
function cat(name: string, colour: string, types: string[]): ToolboxCategory {
  return {
    kind: "category",
    name,
    colour,
    contents: types.map((type) => ({ kind: "block", type })),
  };
}

export function getDisplayToolboxAny(family: Family | null): Toolbox {
  const all = allCategories();
  if (!family) return { kind: "categoryToolbox", contents: all };
  if (family === "html") {
    return {
      kind: "categoryToolbox",
      contents: [
        cat("Secciones Pro", "16", [
          "bw_head", "bw_link_css", "bw_nav_links", "bw_hero", "bw_card_box",
          "bw_sem", "bw_div", "bw_span", "bw_details", "bw_hr", "bw_br",
        ]),
        cat("Texto y Listas", "16", [
          "bw_h", "bw_p", "bw_text_format", "bw_a", "bw_list", "bw_list_wrap",
          "bw_li", "bw_time", "bw_address", "bw_comment",
        ]),
        cat("Forms y Tablas", "16", [
          "bw_form", "bw_fieldset", "bw_input", "bw_input_valid", "bw_select",
          "bw_textarea", "bw_checkbox", "bw_button", "bw_table", "bw_table_pro",
          "bw_progress", "bw_counter_html", "bw_a11y",
        ]),
        cat("Multimedia", "16", [
          "bw_img", "bw_img_asset", "bw_figure", "bw_video", "bw_video_asset",
          "bw_audio", "bw_iframe",
        ]),
        { ...all[0], name: "Todos HTML" },
      ],
    };
  }
  if (family === "css") {
    return {
      kind: "categoryToolbox",
      contents: [
        cat("Tema y Fondos", "210", [
          "bw_css_theme", "bw_css_color", "bw_css_bg", "bw_css_gradient",
          "bw_css_radial", "bw_css_dark", "bw_css_var",
        ]),
        cat("Flex & Grid", "210", [
          "bw_css_flex", "bw_css_flex2", "bw_css_wrap", "bw_css_grid",
          "bw_css_grid3", "bw_css_center", "bw_css_display", "bw_css_position",
          "bw_css_sticky", "bw_css_media", "bw_css_responsive",
        ]),
        cat("Cajas y Tarjetas", "210", [
          "bw_css_card", "bw_css_glass", "bw_css_box", "bw_css_box_model",
          "bw_css_size", "bw_css_border", "bw_css_shadow", "bw_css_badge",
          "bw_css_overflow", "bw_css_img_fit",
        ]),
        cat("Texto y Efectos", "210", [
          "bw_css_font", "bw_css_typography", "bw_css_text_deco",
          "bw_css_text_shadow", "bw_css_hover", "bw_css_pseudo", "bw_css_nth",
          "bw_css_transition", "bw_css_transform", "bw_css_animate",
          "bw_css_keyframes", "bw_css_rule", "bw_css_raw", "bw_css_comment",
        ]),
        { ...all[1], name: "Todos CSS" },
      ],
    };
  }
  return {
    kind: "categoryToolbox",
    contents: [
      cat("DOM y Eventos", "50", [
        "bw_js_onclick", "bw_js_event", "bw_js_text", "bw_js_html", "bw_js_val",
        "bw_js_qs", "bw_js_class", "bw_js_dom_create", "bw_js_click",
        "bw_js_greet", "bw_js_validate",
      ]),
      cat("Variables y Lógica", "50", [
        "bw_js_var", "bw_js_const", "bw_js_op", "bw_js_if", "bw_js_ifelse",
        "bw_js_switch", "bw_js_while", "bw_js_repeat", "bw_js_typeof",
      ]),
      cat("Funciones y Listas", "50", [
        "bw_js_func", "bw_js_func_ret", "bw_js_call", "bw_js_arr",
        "bw_js_push", "bw_js_filter", "bw_js_obj", "bw_js_list",
      ]),
      cat("Storage, API y Código", "50", [
        "bw_js_storage", "bw_js_json", "bw_js_async", "bw_js_fetch",
        "bw_js_try", "bw_js_settimeout", "bw_js_timer", "bw_js_counter",
        "bw_js_save", "bw_js_level", "bw_js_win", "bw_js_log",
        "bw_js_code", "bw_js_comment",
      ]),
      { ...all[2], name: "Todos JS" },
    ],
  };
}

export function findForbidden(curso: CursoSlug, types: string[]): string[] {
  const allow = ALLOW[curso];
  return [...new Set(types.filter((t) => !allow.has(t)))];
}

export const MIN_BLOCKS = { Facil: 2, Media: 3, Dificil: 4, Boss: 5 } as const;
