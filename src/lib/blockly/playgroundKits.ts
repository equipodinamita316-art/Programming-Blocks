export type PlaygroundKit = {
  id: string;
  nombre: string;
  desc: string;
  badge: string;
  htmlXml: string;
  cssXml: string;
  jsXml: string;
};

export const PLAYGROUND_KITS: PlaygroundKit[] = [
  {
    id: "landing-gamer",
    nombre: "Landing Web Completa",
    desc: "Navbar, Hero interactivo, tarjetas y contador de visitas en JS.",
    badge: "HTML + CSS + JS",
    htmlXml: `<xml xmlns="https://developers.google.com/blockly/xml">
      <block type="bw_link_css" x="20" y="20">
        <field name="HREF">estilos.css</field>
        <next>
          <block type="bw_nav_links">
            <field name="BRAND">BlockStudio</field>
            <field name="LINKS">Inicio:#inicio,Juegos:#juegos,Comunidad:#comunidad</field>
            <next>
              <block type="bw_hero">
                <field name="TITLE">Crea tu mundo con bloques</field>
                <field name="SUB">combina HTML, CSS y JavaScript como un profesional</field>
                <field name="CTA">¡Sumar energía!</field>
                <field name="BTN_ID">btnHero</field>
                <next>
                  <block type="bw_card_box">
                    <field name="CLS">card</field>
                    <field name="ID">panel</field>
                    <statement name="CHILDREN">
                      <block type="bw_h">
                        <field name="LEVEL">h2</field>
                        <field name="TEXT">Estado de la misión</field>
                        <field name="ID">estado</field>
                        <next>
                          <block type="bw_p">
                            <field name="TEXT">Haz clic en el botón del Hero para activar la lógica JavaScript.</field>
                            <field name="ID">info</field>
                          </block>
                        </next>
                      </block>
                    </statement>
                  </block>
                </next>
              </block>
            </next>
          </block>
        </next>
      </block>
    </xml>`,
    cssXml: `<xml xmlns="https://developers.google.com/blockly/xml">
      <block type="bw_css_theme" x="20" y="20">
        <field name="BG">#fff8ec</field>
        <field name="COLOR">#1a1523</field>
        <field name="FONT">system-ui, sans-serif</field>
        <next>
          <block type="bw_css_flex">
            <field name="SEL">.navbar</field>
            <field name="JUST">space-between</field>
            <field name="GAP">16</field>
            <next>
              <block type="bw_css_card">
                <field name="SEL">.hero</field>
                <next>
                  <block type="bw_css_card">
                    <field name="SEL">.card</field>
                  </block>
                </next>
              </block>
            </next>
          </block>
        </next>
      </block>
    </xml>`,
    jsXml: `<xml xmlns="https://developers.google.com/blockly/xml">
      <block type="bw_js_var" x="20" y="20">
        <field name="NAME">energia</field>
        <field name="VAL">100</field>
        <next>
          <block type="bw_js_onclick">
            <field name="ID">btnHero</field>
            <statement name="DO">
              <block type="bw_js_text">
                <field name="ID">estado</field>
                <field name="TEXT">¡Energía al máximo: 999 XP!</field>
                <next>
                  <block type="bw_js_log">
                    <field name="WHAT">"Botón Hero activado"</field>
                  </block>
                </next>
              </block>
            </statement>
          </block>
        </next>
      </block>
    </xml>`,
  },
  {
    id: "app-tareas",
    nombre: "App Lista de Tareas",
    desc: "Input interactivo que crea elementos en el DOM al hacer clic.",
    badge: "DOM + Eventos",
    htmlXml: `<xml xmlns="https://developers.google.com/blockly/xml">
      <block type="bw_link_css" x="20" y="20">
        <field name="HREF">estilos.css</field>
        <next>
          <block type="bw_card_box">
            <field name="CLS">card</field>
            <field name="ID">app</field>
            <statement name="CHILDREN">
              <block type="bw_h">
                <field name="LEVEL">h1</field>
                <field name="TEXT">Mis Misiones del Día</field>
                <field name="ID">titulo</field>
                <next>
                  <block type="bw_button">
                    <field name="TEXT">Añadir nueva misión</field>
                    <field name="ID">btnAdd</field>
                    <next>
                      <block type="bw_div">
                        <field name="ID">lista</field>
                        <statement name="CHILDREN">
                          <block type="bw_p">
                            <field name="TEXT">• Completar proyecto en Playground</field>
                            <field name="ID">item1</field>
                          </block>
                        </statement>
                      </block>
                    </next>
                  </block>
                </next>
              </block>
            </statement>
          </block>
        </next>
      </block>
    </xml>`,
    cssXml: `<xml xmlns="https://developers.google.com/blockly/xml">
      <block type="bw_css_theme" x="20" y="20">
        <field name="BG">#fff8ec</field>
        <field name="COLOR">#1a1523</field>
        <field name="FONT">system-ui, sans-serif</field>
        <next>
          <block type="bw_css_card">
            <field name="SEL">.card</field>
          </block>
        </next>
      </block>
    </xml>`,
    jsXml: `<xml xmlns="https://developers.google.com/blockly/xml">
      <block type="bw_js_onclick" x="20" y="20">
        <field name="ID">btnAdd</field>
        <statement name="DO">
          <block type="bw_js_dom_create">
            <field name="TAG">p</field>
            <field name="TEXT">• Nueva misión desbloqueada</field>
            <field name="PARENT">#lista</field>
            <next>
              <block type="bw_js_log">
                <field name="WHAT">"Misión agregada a #lista"</field>
              </block>
            </next>
          </block>
        </statement>
      </block>
    </xml>`,
  },
  {
    id: "lienzo-limpio",
    nombre: "Lienzo en Blanco",
    desc: "Empieza desde cero con las 3 hojas listas para tus propios bloques.",
    badge: "Desde cero",
    htmlXml: `<xml xmlns="https://developers.google.com/blockly/xml">
      <block type="bw_link_css" x="20" y="20">
        <field name="HREF">estilos.css</field>
        <next>
          <block type="bw_h">
            <field name="LEVEL">h1</field>
            <field name="TEXT">Mi nuevo proyecto</field>
            <field name="ID">titulo</field>
          </block>
        </next>
      </block>
    </xml>`,
    cssXml: `<xml xmlns="https://developers.google.com/blockly/xml"></xml>`,
    jsXml: `<xml xmlns="https://developers.google.com/blockly/xml"></xml>`,
  },
];
