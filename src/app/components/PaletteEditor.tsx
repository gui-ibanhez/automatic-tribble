import { useState } from "react";
import { Copy, Check, Paintbrush } from "lucide-react";
import { copyToClipboard } from "../utils/copyToClipboard";

// ══════════════════════════════════════════════════════════════════════
//  AS 15 CORES OFICIAIS DA PALETA VIVO
// ══════════════════════════════════════════════════════════════════════

// PALETA VIVO — 10 cores
const PALETA_VIVO = [
  { id: "deepPurple",  hex: "#660099", label: "Roxo Vivo",    usage: "Header, botões primários, brand" },
  { id: "hotPink",     hex: "#EB3C7D", label: "Rosa Quente",  usage: "Alertas, destaques, % Abn" },
  { id: "violet",      hex: "#BD4AFF", label: "Violeta",      usage: "Subtítulos, badges, ring de foco" },
  { id: "eggplant",   hex: "#380054", label: "Berinjela",    usage: "Thead tabela, texto intervalo" },
  { id: "babyPink",   hex: "#FF96B2", label: "Rosa Bebê",    usage: "Cabeçalhos de colunas de loja" },
  { id: "crimson",     hex: "#CC3D70", label: "Framboesa",    usage: "Borda crítica, 90–94% ocupação" },
  { id: "amber",       hex: "#FFB84C", label: "Âmbar",        usage: "41–79% ocupação, avisos" },
  { id: "orange",      hex: "#FF9900", label: "Laranja",      usage: "80–84% ocupação, atenção" },
  { id: "sageGreen",  hex: "#B2D682", label: "Verde Sálvia", usage: "1–40% ocupação, baixo" },
  { id: "limeGreen",  hex: "#82D400", label: "Verde Lima",   usage: "0% ocupação (livre)" },
];

// PALETA GRÁFICOS — 4 cores
const PALETA_GRAFICOS = [
  { id: "grayLight",   hex: "#D1D1D1", label: "Cinza Claro",    usage: "Séries neutras, fundo gráfico" },
  { id: "grayMid",     hex: "#A6A6A6", label: "Cinza Médio",    usage: "Eixos, grades, séries secundárias" },
  { id: "purpleChart", hex: "#78009F", label: "Roxo Gráfico",   usage: "Série alternativa roxa" },
  { id: "lavender",    hex: "#B675CB", label: "Lavanda",         usage: "Série lilás, rótulos suaves" },
];

// COR DA FONTE — 1 cor
const COR_FONTE = { id: "charcoal", hex: "#595959", label: "Carvão", usage: "Texto padrão, rótulos, dados" };

// Todas as 15 juntas
const ALL_15 = [...PALETA_VIVO, ...PALETA_GRAFICOS, COR_FONTE];

// Mapa id → hex (state)
type PaletteMap = Record<string, string>;

function initMap(): PaletteMap {
  return Object.fromEntries(ALL_15.map(c => [c.id, c.hex]));
}

// ── Escala de ocupação baseada nas 15 cores ────────────────────────────
const OCP_SCALE = [
  { range: "0%",      key: "limeGreen",  label: "Livre" },
  { range: "1–40%",   key: "sageGreen",  label: "Baixo" },
  { range: "41–79%",  key: "amber",      label: "Médio" },
  { range: "80–84%",  key: "orange",     label: "Alto" },
  { range: "85–89%",  key: "hotPink",    label: "Atenção" },
  { range: "90–94%",  key: "crimson",    label: "Crítico" },
  { range: "95–97%",  key: "deepPurple", label: "Extremo" },
  { range: "98–100%", key: "eggplant",   label: "Máximo" },
];

// ── Helpers ───────────────────────────────────────────────────────────
function luminance(hex: string) {
  const r = parseInt(hex.slice(1,3),16);
  const g = parseInt(hex.slice(3,5),16);
  const b = parseInt(hex.slice(5,7),16);
  return 0.299*r + 0.587*g + 0.114*b;
}
function textOn(hex: string) { return luminance(hex) > 160 ? "#111" : "#fff"; }

// ── Swatch com color picker inline ───────────────────────────────────
function Swatch({ id, hex, label, usage, onChange }: {
  id: string; hex: string; label: string; usage: string;
  onChange: (id: string, val: string) => void;
}) {
  const txt = textOn(hex);
  const isDirty = hex !== ALL_15.find(c => c.id === id)?.hex;
  return (
    <label
      className="relative cursor-pointer flex items-center gap-0 rounded-xl overflow-hidden transition-all select-none"
      style={{ border: `2px solid ${isDirty ? hex : "transparent"}`, boxShadow: isDirty ? `0 0 12px ${hex}55` : "none" }}
    >
      {/* Color block */}
      <div style={{ backgroundColor: hex, minWidth: 110, padding: "14px 12px", flexShrink: 0 }}>
        <div style={{ color: txt, fontFamily: "monospace", fontWeight: 800, fontSize: "0.78rem" }}>{hex.toUpperCase()}</div>
        <div style={{ color: txt + "aa", fontSize: "0.62rem", marginTop: 2 }}>{label}</div>
      </div>
      {/* Usage label */}
      <div style={{ backgroundColor: hex + "18", borderLeft: `2px solid ${hex}30`, padding: "10px 12px", flex: 1, minWidth: 0 }}>
        <p style={{ color: "#ccc", fontSize: "0.65rem", lineHeight: 1.4 }}>{usage}</p>
      </div>
      {/* Hidden picker */}
      <input
        type="color"
        value={hex}
        onChange={e => onChange(id, e.target.value)}
        className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
      />
    </label>
  );
}

// ── Section heading ───────────────────────────────────────────────────
function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <p style={{ color: "#595959", fontSize: "0.6rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 8 }}>
      {children}
    </p>
  );
}

// ── Main ─────────────────────────────────────────────────────────────
export function PaletteEditor() {
  const [palette, setPalette] = useState<PaletteMap>(initMap);
  const [copied, setCopied] = useState<string | null>(null);

  const update = (id: string, val: string) =>
    setPalette(prev => ({ ...prev, [id]: val }));

  const reset = () => setPalette(initMap());

  function cp(text: string, id: string) {
    copyToClipboard(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2500);
  }

  // Generated JS object
  const jsConst = [
    "// ── Paleta Vivo — 15 cores oficiais ──────────────────────────────────",
    "const C = {",
    "  // PALETA VIVO",
    ...PALETA_VIVO.map(c => `  ${c.id.padEnd(12)}: "${palette[c.id]}",   // ${c.label}`),
    "  // PALETA GRÁFICOS",
    ...PALETA_GRAFICOS.map(c => `  ${c.id.padEnd(12)}: "${palette[c.id]}",   // ${c.label}`),
    "  // COR DA FONTE",
    `  ${COR_FONTE.id.padEnd(12)}: "${palette[COR_FONTE.id]}",   // ${COR_FONTE.label}`,
    "};",
  ].join("\n");

  // Generated CSS vars
  const cssVars = [
    "/* ── Paleta Vivo — cole em :root { } no theme.css ── */",
    "",
    "/* PALETA VIVO */",
    ...PALETA_VIVO.map(c => `  --vivo-${c.id}: ${palette[c.id]};`),
    "",
    "/* PALETA GRÁFICOS */",
    ...PALETA_GRAFICOS.map(c => `  --vivo-${c.id}: ${palette[c.id]};`),
    "",
    "/* COR DA FONTE */",
    `  --vivo-${COR_FONTE.id}: ${palette[COR_FONTE.id]};`,
    "",
    "/* Tokens do tema */",
    `  --primary:           ${palette["deepPurple"]};`,
    `  --primary-foreground: #ffffff;`,
    `  --secondary:         ${palette["violet"]}22;`,
    `  --secondary-foreground: ${palette["eggplant"]};`,
    `  --muted:             ${palette["violet"]}12;`,
    `  --muted-foreground:  ${palette["charcoal"]};`,
    `  --destructive:       ${palette["crimson"]};`,
    `  --border:            ${palette["deepPurple"]}25;`,
    `  --ring:              ${palette["violet"]};`,
    `  --chart-1:           ${palette["deepPurple"]};`,
    `  --chart-2:           ${palette["purpleChart"]};`,
    `  --chart-3:           ${palette["lavender"]};`,
    `  --chart-4:           ${palette["hotPink"]};`,
    `  --chart-5:           ${palette["orange"]};`,
  ].join("\n");

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#080318" }}>

      {/* ── Header ── */}
      <div style={{ background: `linear-gradient(135deg, #1E0A40, #380054 60%, #660099)`, borderBottom: "2px solid #660099" }}>
        <div className="max-w-4xl mx-auto px-6 py-5">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <p style={{ color: "#B675CB", fontSize: "0.6rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 6 }}>
                Identidade Visual
              </p>
              <h1 style={{ color: "#fff", fontWeight: 900, fontSize: "1.6rem", letterSpacing: "-0.5px", lineHeight: 1.15 }}>
                PALETA VIVO
              </h1>
              <p style={{ color: "#888", fontSize: "0.76rem", marginTop: 4 }}>
                15 cores oficiais · clique em qualquer cor para editar
              </p>
            </div>
            <div className="flex gap-2 flex-wrap">
              <button onClick={reset}
                className="flex items-center gap-2 px-3 py-2 rounded-lg transition-all"
                style={{ backgroundColor: "#ffffff0c", border: "1px solid #ffffff18", color: "#777", fontSize: "0.72rem", fontWeight: 700 }}
              >
                Resetar
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-6 space-y-8">

        {/* ── LIVE PREVIEW ── */}
        <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid #ffffff10" }}>
          <div className="flex items-center gap-2 px-4 py-2.5" style={{ backgroundColor: "#ffffff08", borderBottom: "1px solid #ffffff08" }}>
            <Paintbrush size={12} color={palette["lavender"]}/>
            <span style={{ color: palette["lavender"], fontWeight: 700, fontSize: "0.68rem" }}>Preview ao vivo</span>
          </div>
          <div style={{ backgroundColor: "#ffffff", padding: "20px 24px" }}>
            {/* Color strip */}
            <div className="flex gap-2 flex-wrap mb-4">
              <button style={{ backgroundColor: palette["deepPurple"], color: "#fff", border: "none", borderRadius: 10, padding: "8px 16px", fontWeight: 700, fontSize: "0.75rem", cursor: "default" }}>
                Botão Primário
              </button>
              <button style={{ backgroundColor: "#fff", color: palette["deepPurple"], border: `1.5px solid ${palette["deepPurple"]}`, borderRadius: 10, padding: "8px 16px", fontWeight: 700, fontSize: "0.75rem", cursor: "default" }}>
                Outline
              </button>
              <button style={{ backgroundColor: palette["crimson"], color: "#fff", border: "none", borderRadius: 10, padding: "8px 16px", fontWeight: 700, fontSize: "0.75rem", cursor: "default" }}>
                Crítico
              </button>
              <span style={{ backgroundColor: palette["violet"] + "22", color: palette["violet"], borderRadius: 99, padding: "6px 12px", fontSize: "0.68rem", fontWeight: 700 }}>
                Badge
              </span>
              <span style={{ color: palette["charcoal"], fontSize: "0.75rem", display: "flex", alignItems: "center" }}>
                Texto padrão — {palette["charcoal"]}
              </span>
            </div>

            {/* Chart color dots */}
            <div className="flex items-center gap-2">
              <span style={{ color: "#aaa", fontSize: "0.62rem", fontWeight: 700, marginRight: 4 }}>GRÁFICOS:</span>
              {["deepPurple","purpleChart","lavender","hotPink","orange","amber","sageGreen","limeGreen"].map(id => (
                <div key={id} style={{ width: 26, height: 26, borderRadius: 8, backgroundColor: palette[id] }} title={id}/>
              ))}
            </div>
          </div>
        </div>

        {/* ── PALETA VIVO — 10 cores ── */}
        <div>
          <SectionTitle>Paleta Vivo — 10 cores</SectionTitle>
          <div className="space-y-1.5">
            {PALETA_VIVO.map(c => (
              <Swatch key={c.id} id={c.id} hex={palette[c.id]} label={c.label} usage={c.usage} onChange={update} />
            ))}
          </div>
        </div>

        {/* ── PALETA GRÁFICOS + FONTE ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <SectionTitle>Paleta Gráficos — 4 cores</SectionTitle>
            <div className="space-y-1.5">
              {PALETA_GRAFICOS.map(c => (
                <Swatch key={c.id} id={c.id} hex={palette[c.id]} label={c.label} usage={c.usage} onChange={update} />
              ))}
            </div>
          </div>
          <div>
            <SectionTitle>Cor da Fonte — 1 cor</SectionTitle>
            <Swatch id={COR_FONTE.id} hex={palette[COR_FONTE.id]} label={COR_FONTE.label} usage={COR_FONTE.usage} onChange={update} />

            {/* ── OCCUPATION SCALE ── */}
            <div className="mt-6">
              <SectionTitle>Escala de ocupação</SectionTitle>
              <div className="flex rounded-xl overflow-hidden" style={{ border: "1px solid #ffffff08" }}>
                {OCP_SCALE.map(s => (
                  <div key={s.range} style={{ flex: 1, backgroundColor: palette[s.key], padding: "10px 2px", textAlign: "center" }}>
                    <p style={{ color: textOn(palette[s.key]), fontSize: "0.52rem", fontWeight: 800, lineHeight: 1.3 }}>{s.range}</p>
                    <p style={{ color: textOn(palette[s.key]) + "99", fontSize: "0.46rem", marginTop: 1 }}>{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── ALL 15 SWATCHES — compact grid ── */}
        <div>
          <SectionTitle>As 15 cores — visão geral</SectionTitle>
          <div className="grid grid-cols-5 gap-2">
            {ALL_15.map(c => {
              const hex = palette[c.id];
              const txt = textOn(hex);
              return (
                <label key={c.id} className="relative cursor-pointer rounded-xl overflow-hidden" style={{ aspectRatio: "1 / 0.9" }}>
                  <div style={{ backgroundColor: hex, height: "100%", padding: "10px 8px", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
                    <p style={{ color: txt, fontWeight: 800, fontSize: "0.58rem", fontFamily: "monospace" }}>{hex.toUpperCase()}</p>
                    <p style={{ color: txt + "bb", fontSize: "0.52rem", marginTop: 1 }}>{c.label}</p>
                  </div>
                  <input type="color" value={hex} onChange={e => update(c.id, e.target.value)} className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"/>
                </label>
              );
            })}
          </div>
        </div>

        {/* ── EXPORTS ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* JS const */}
          <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid #ffffff12" }}>
            <div className="flex items-center justify-between px-4 py-2.5" style={{ backgroundColor: "#ffffff08", borderBottom: "1px solid #ffffff08" }}>
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: "#ff5f57" }}/>
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: "#febc2e" }}/>
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: "#28c840" }}/>
                </div>
                <span style={{ color: "#B675CB", fontFamily: "monospace", fontSize: "0.68rem", fontWeight: 700 }}>const C = {"{ }"}</span>
                <span style={{ backgroundColor: "#BD4AFF22", color: "#B675CB", fontSize: "0.55rem", fontWeight: 800, padding: "1px 6px", borderRadius: 99 }}>JS</span>
              </div>
              <button onClick={() => cp(jsConst, "js")}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg transition-all"
                style={{ backgroundColor: copied === "js" ? "#82D40022" : "#ffffff10", border: `1px solid ${copied === "js" ? "#82D400" : "#ffffff18"}`, color: copied === "js" ? "#82D400" : "#888", fontSize: "0.65rem", fontWeight: 700 }}
              >
                {copied === "js" ? <Check size={10}/> : <Copy size={10}/>}
                {copied === "js" ? "Copiado!" : "Copiar JS"}
              </button>
            </div>
            <pre style={{ backgroundColor: "#030110", color: "#e0d5f5", fontSize: "0.65rem", lineHeight: 1.9, margin: 0, padding: "14px 16px", fontFamily: "monospace", whiteSpace: "pre-wrap", maxHeight: 320, overflowY: "auto" }}>
              {jsConst}
            </pre>
          </div>

          {/* CSS vars */}
          <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid #ffffff12" }}>
            <div className="flex items-center justify-between px-4 py-2.5" style={{ backgroundColor: "#ffffff08", borderBottom: "1px solid #ffffff08" }}>
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: "#ff5f57" }}/>
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: "#febc2e" }}/>
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: "#28c840" }}/>
                </div>
                <span style={{ color: "#B675CB", fontFamily: "monospace", fontSize: "0.68rem", fontWeight: 700 }}>theme.css</span>
                <span style={{ backgroundColor: "#BD4AFF22", color: "#B675CB", fontSize: "0.55rem", fontWeight: 800, padding: "1px 6px", borderRadius: 99 }}>CSS</span>
              </div>
              <button onClick={() => cp(cssVars, "css")}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg transition-all"
                style={{ backgroundColor: copied === "css" ? "#82D40022" : "#ffffff10", border: `1px solid ${copied === "css" ? "#82D400" : "#ffffff18"}`, color: copied === "css" ? "#82D400" : "#888", fontSize: "0.65rem", fontWeight: 700 }}
              >
                {copied === "css" ? <Check size={10}/> : <Copy size={10}/>}
                {copied === "css" ? "Copiado!" : "Copiar CSS"}
              </button>
            </div>
            <pre style={{ backgroundColor: "#030110", color: "#e0d5f5", fontSize: "0.65rem", lineHeight: 1.9, margin: 0, padding: "14px 16px", fontFamily: "monospace", whiteSpace: "pre-wrap", maxHeight: 320, overflowY: "auto" }}>
              {cssVars}
            </pre>
          </div>
        </div>

        {/* tip */}
        <div className="flex items-start gap-3 p-4 rounded-xl mb-4" style={{ backgroundColor: "#FFB84C10", border: "1px solid #FFB84C25" }}>
          <span style={{ fontSize: "1rem" }}>💡</span>
          <p style={{ color: "#aaa", fontSize: "0.73rem", lineHeight: 1.6 }}>
            <strong style={{ color: "#FFB84C" }}>Como usar:</strong> clique em qualquer swatch para abrir o color picker e ajustar a cor. Depois copie o bloco <strong style={{ color: "#B675CB" }}>JS</strong> para colar no início dos seus componentes como <code style={{ color: "#BD4AFF" }}>const C = {"{ }"}</code>, ou copie o bloco <strong style={{ color: "#B675CB" }}>CSS</strong> para colar dentro de <code style={{ color: "#BD4AFF" }}>:root {"{ }"}</code> no <code style={{ color: "#BD4AFF" }}>theme.css</code>.
          </p>
        </div>

      </div>
    </div>
  );
}
