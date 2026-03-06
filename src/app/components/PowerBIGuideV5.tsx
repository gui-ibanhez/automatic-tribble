import { useState } from "react";
import {
  Copy, Check, ChevronRight, Code2, Zap, BookOpen,
  AlertTriangle, BarChart2, Map, Table2, Layers,
  Database, Settings, MousePointer, Info,
} from "lucide-react";
import { copyToClipboard } from "../utils/copyToClipboard";

/* ══════════════════════════════════════════════════════ */
const C = {
  deepPurple:  "#660099",
  hotPink:     "#EB3C7D",
  crimson:     "#CC3D70",
  amber:       "#FFB84C",
  orange:      "#FF9900",
  sageGreen:   "#B2D682",
  limeGreen:   "#82D400",
  purpleChart: "#78009F",
  lavender:    "#B675CB",
  charcoal:    "#595959",
  eggplant:    "#380054",
};

/* ── Helpers ── */
function CopyBtn({ text, label = "Copiar" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => { copyToClipboard(text); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
      style={{
        display: "flex", alignItems: "center", gap: 5,
        padding: "4px 12px", borderRadius: 7, cursor: "pointer",
        backgroundColor: copied ? "#82D40022" : "#ffffff14",
        border: `1px solid ${copied ? "#82D400" : "#ffffff25"}`,
        color: copied ? "#82D400" : "#ccc",
        fontSize: "0.68rem", fontWeight: 700, flexShrink: 0,
      }}
    >
      {copied ? <Check size={11}/> : <Copy size={11}/>}
      {copied ? "Copiado!" : label}
    </button>
  );
}

function CodeBlock({ code, lang = "dax", title }: { code: string; lang?: string; title?: string }) {
  return (
    <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid #ffffff18" }}>
      {title && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 14px", backgroundColor: "#ffffff10" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <Code2 size={12} color={C.lavender}/>
            <span style={{ color: C.lavender, fontSize: "0.7rem", fontWeight: 700 }}>{title}</span>
            <span style={{ padding: "1px 7px", borderRadius: 99, backgroundColor: C.purpleChart + "40", color: C.lavender, fontSize: "0.58rem", fontWeight: 700, textTransform: "uppercase" as const }}>{lang}</span>
          </div>
          <CopyBtn text={code}/>
        </div>
      )}
      <pre style={{ backgroundColor: "#080318", color: "#e0d5f5", fontSize: "0.72rem", lineHeight: 1.75, margin: 0, padding: "14px 18px", fontFamily: "monospace", whiteSpace: "pre-wrap" as const, wordBreak: "break-word" as const, overflowX: "auto" as const }}>
        {code}
      </pre>
    </div>
  );
}

function Section({ n, title, icon, color, badge, defaultOpen = false, children }: {
  n: number; title: string; icon: React.ReactNode; color: string;
  badge?: string; defaultOpen?: boolean; children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={{ borderRadius: 16, overflow: "hidden", border: `1px solid ${open ? color + "50" : "#ffffff14"}`, backgroundColor: "#ffffff07" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{ width: "100%", display: "flex", alignItems: "center", gap: 14, padding: "14px 18px", textAlign: "left", cursor: "pointer", backgroundColor: "transparent", border: "none" }}
      >
        <div style={{ width: 32, height: 32, borderRadius: "50%", backgroundColor: color, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: "0.85rem", fontWeight: 800, flexShrink: 0 }}>{n}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flex: 1 }}>
          <span style={{ color }}>{icon}</span>
          <span style={{ color: "#fff", fontWeight: 700, fontSize: "0.88rem" }}>{title}</span>
          {badge && (
            <span style={{ padding: "2px 8px", borderRadius: 99, backgroundColor: color + "30", color, fontSize: "0.58rem", fontWeight: 800, textTransform: "uppercase" as const, letterSpacing: "0.07em" }}>{badge}</span>
          )}
        </div>
        <ChevronRight size={15} color="#555" style={{ transform: open ? "rotate(90deg)" : "none", transition: "transform .2s", flexShrink: 0 }}/>
      </button>
      {open && (
        <div style={{ padding: "0 18px 18px", borderTop: "1px solid #ffffff10" }}>
          <div style={{ paddingTop: 16, display: "flex", flexDirection: "column", gap: 14 }}>{children}</div>
        </div>
      )}
    </div>
  );
}

function InfoBox({ color, icon, children }: { color: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "12px 14px", borderRadius: 10, backgroundColor: color + "15", border: `1px solid ${color}35` }}>
      <span style={{ color, flexShrink: 0, marginTop: 1 }}>{icon}</span>
      <div style={{ color: "#ddd", fontSize: "0.78rem", lineHeight: 1.65 }}>{children}</div>
    </div>
  );
}

function Step({ n, text, color }: { n: string; text: string; color?: string }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
      <span style={{ width: 20, height: 20, borderRadius: "50%", backgroundColor: color || C.purpleChart, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: "0.6rem", fontWeight: 800, flexShrink: 0, marginTop: 1 }}>{n}</span>
      <p style={{ color: "#ddd", fontSize: "0.78rem", lineHeight: 1.55, margin: 0 }}>{text}</p>
    </div>
  );
}

function Pill({ label, color }: { label: string; color: string }) {
  return (
    <span style={{ padding: "3px 10px", borderRadius: 99, backgroundColor: color + "25", border: `1px solid ${color}50`, color, fontSize: "0.7rem", fontWeight: 700 }}>{label}</span>
  );
}

/* ══════════════════════════════════════════════════════
   BLOCOS DO LAYOUT V5 (diagrama)
══════════════════════════════════════════════════════ */
const LAYOUT_BLOCKS = [
  { label: "Banner de Alerta", color: C.crimson,      icon: "🔴", visual: "HTML Content",              tip: "Medida DAX → HTML com IF() por critério" },
  { label: "KPI Cards (×6)",   color: C.purpleChart,  icon: "📊", visual: "Cartão nativo (×6)",         tip: "Medidas simples: % Ocp, Lojas Críticas, Vol..." },
  { label: "Cards Regionais",  color: C.orange,       icon: "🗺", visual: "HTML Content ou Matrix",     tip: "Matriz com barra distribuição empilhada" },
  { label: "Top Alertas",      color: C.hotPink,      icon: "⚠️", visual: "Tabela nativa + Fmt Cond.",  tip: "Filtro TopN por % Ocp + cores DAX" },
  { label: "Mapa de Calor",    color: C.amber,        icon: "🌡", visual: "Matriz (Regional × Hora)",   tip: "Cor de fundo via medida DAX de ocupação" },
  { label: "Gráfico de Pico",  color: C.sageGreen,    icon: "📈", visual: "Gráfico de Colunas nativo",  tip: "Eixo X = Intervalo, Valor = % Ocp médio" },
];

/* ══════════════════════════════════════════════════════
   MEDIDAS DAX
══════════════════════════════════════════════════════ */
const DAX_MODELO = `// ─────────────────────────────────────────────────────────
// MODELO DE DADOS RECOMENDADO — V5 EXECUTIVA
// ─────────────────────────────────────────────────────────
//
// Tabelas necessárias:
//
//  dim_regional        (id_regional, nome_regional, uf)
//  dim_loja            (id_loja, nome_loja, id_regional)
//  dim_intervalo       (intervalo HH:MM, ordem_intervalo)
//  fOcupacao           (data, id_loja, intervalo, taxa_ocp, vol, tma_seg, tme_seg, abn_pct)
//
// Relacionamentos:
//   fOcupacao[id_loja]      → dim_loja[id_loja]       (N:1)
//   fOcupacao[intervalo]    → dim_intervalo[intervalo] (N:1)
//   dim_loja[id_regional]   → dim_regional[id_regional](N:1)
//
// Filtros de página:
//   data, tipo_dia, dia_semana (via slicers)`;

const DAX_OCP_GERAL = `// KPI: % Ocupação Geral (média ponderada por loja)
[% Ocp Geral] =
AVERAGEX(
    VALUES(dim_loja[id_loja]),
    CALCULATE(AVERAGE(fOcupacao[taxa_ocp]))
)`;

const DAX_LOJAS_CRITICAS = `// KPI: Qtd de lojas com % Ocp ≥ 100%
[Lojas Críticas] =
CALCULATE(
    DISTINCTCOUNT(fOcupacao[id_loja]),
    fOcupacao[taxa_ocp] >= 1    // taxa_ocp em decimal (1 = 100%)
)

// KPI: Qtd de lojas em atenção (80–99%)
[Lojas Atenção] =
CALCULATE(
    DISTINCTCOUNT(fOcupacao[id_loja]),
    fOcupacao[taxa_ocp] >= 0.8,
    fOcupacao[taxa_ocp] < 1
)

// KPI: Regionais com % Ocp médio ≥ 100%
[Regionais Críticas] =
COUNTROWS(
    FILTER(
        VALUES(dim_regional[id_regional]),
        CALCULATE(AVERAGE(fOcupacao[taxa_ocp])) >= 1
    )
)`;

const DAX_COR_OCP = `// Medida auxiliar de cor — use em Formatação Condicional
// Aplique em: Cor de fundo ou Cor da fonte → Campo de valor
[Cor Ocupação] =
VAR _v = AVERAGE(fOcupacao[taxa_ocp]) * 100  // converte p/ %
RETURN
    SWITCH(
        TRUE(),
        ISBLANK(_v),  "#D1D1D1",   // sem dado
        _v = 0,       "#82D400",   // 0%   → Lime
        _v <= 40,     "#B2D682",   // 1–40% → Sage
        _v <= 60,     "#FFB84C",   // 41–60% → Amber
        _v <= 80,     "#FF9900",   // 61–80% → Orange
        _v < 100,     "#EB3C7D",   // 81–99% → HotPink
                      "#CC3D70"    // ≥100% → Crimson
    )`;

const DAX_HEATMAP = `// Cor de fundo para a Matriz (Mapa de Calor Regional × Intervalo)
// Coloque na célula de valores → Formatação Condicional → Cor de fundo
[Cor Fundo Matriz] =
VAR _v = AVERAGE(fOcupacao[taxa_ocp]) * 100
RETURN
    SWITCH(
        TRUE(),
        ISBLANK(_v),  "#F5F4F8",   // vazio → bg neutro
        _v = 0,       "#82D40040", // 0%   → verde translúcido
        _v <= 40,     "#B2D68290",
        _v <= 60,     "#FFB84CB0",
        _v <= 80,     "#FF9900C0",
        _v < 100,     "#EB3C7DD0",
                      "#CC3D70"    // sólido quando crítico
    )

// Valor exibido nas células do mapa de calor
[Ocp Formatada] =
VAR _v = AVERAGE(fOcupacao[taxa_ocp]) * 100
RETURN
    IF(ISBLANK(_v), BLANK(), FORMAT(_v, "0") & "%")`;

const DAX_TOPN = `// Tabela de Top Alertas: use uma tabela nativa com filtro TopN
// Colunas: dim_loja[id_loja], dim_regional[nome_regional],
//          [% Ocp Loja], [% Abn Loja], [Vol Loja], [TMA Loja]

// Medida % Ocp por loja (contexto = 1 loja, todos os intervalos do dia)
[% Ocp Loja] =
AVERAGE(fOcupacao[taxa_ocp]) * 100

// Configurar o filtro TopN:
// Painel Filtros → Loja → Filtro de N superior
//   Mostrar: 10 primeiros por [% Ocp Loja]

// Formatação Condicional da coluna % Ocp:
//   Cor da fonte → Campo de valor → [Cor Ocupação]

// Cor de fundo da linha inteira (aplique na col id_loja):
[Cor Linha Alerta] =
VAR _v = [% Ocp Loja]
RETURN
    IF(_v >= 100, "#CC3D7010",
    IF(_v >= 80,  "#EB3C7D08",
                  "#FFFFFF"))`;

const DAX_BANNER = `// Medida HTML para o Banner de Alertas no topo
// Visual: HTML Content
[Banner Alertas HTML] =

VAR _criticas  = [Regionais Críticas]
VAR _lCrit     = [Lojas Críticas]
VAR _lAten     = [Lojas Atenção]
VAR _temAlerta = _criticas > 0 || _lCrit > 0

VAR _piorReg =
    TOPN(1,
        ADDCOLUMNS(VALUES(dim_regional[nome_regional]),
            "__ocp", CALCULATE(AVERAGE(fOcupacao[taxa_ocp]))),
        [__ocp], DESC)

VAR _piorNome  = MAXX(_piorReg, dim_regional[nome_regional])
VAR _piorValor = FORMAT(MAXX(_piorReg, [__ocp]) * 100, "0.0")

VAR _html_alerta = "
<div style='background:linear-gradient(135deg,#CC3D70,#EB3C7D);
     padding:8px 18px;display:flex;align-items:center;gap:12px;
     font-family:Segoe UI,sans-serif;border-bottom:2px solid #CC3D70;'>
  <span style='color:#fff;font-size:16px;'>⚡</span>
  <span style='color:#fff;font-weight:900;font-size:13px;'>⚠ ALERTA EXECUTIVO</span>
  <span style='color:rgba(255,255,255,.85);font-size:12px;font-weight:600;'>
    " & _criticas & " regional(is) acima de 100% ·
    " & _lCrit & " lojas críticas ·
    " & _lAten & " em atenção ·
    Pior: " & _piorNome & " (" & _piorValor & "%)
  </span>
</div>"

VAR _html_ok = "
<div style='background:#F0FFF4;padding:8px 18px;
     font-family:Segoe UI,sans-serif;border-bottom:1px solid #B2D682;'>
  <span style='color:#82D400;font-weight:800;font-size:12px;'>✔ Operação dentro dos limites — nenhuma regional crítica</span>
</div>"

RETURN IF(_temAlerta, _html_alerta, _html_ok)`;

const DAX_CARD_REGIONAL = `// HTML de um card regional completo (iterar por regional via CONCATENATEX)
// Visual: HTML Content — 1 medida que gera todos os cards em grid

[Cards Regionais HTML] =

VAR _css = "
<style>
  body{margin:0;font-family:Segoe UI,Arial,sans-serif;background:#F5F4F8;}
  .grid{display:flex;flex-wrap:wrap;gap:10px;padding:12px;}
  .card{background:#fff;border-radius:12px;padding:12px 14px 10px 16px;
        flex:1;min-width:240px;position:relative;overflow:hidden;
        box-shadow:0 1px 8px rgba(102,0,153,.06);}
  .stripe{position:absolute;top:0;left:0;width:4px;height:100%;border-radius:2px 0 0 2px;}
  .reg-name{font-weight:900;font-size:13px;color:#380054;}
  .reg-uf{font-size:9px;font-weight:700;color:#78009F;background:#78009F15;
           padding:1px 7px;border-radius:99px;margin-top:2px;display:inline-block;}
  .ocp-val{font-size:28px;font-weight:900;line-height:1;}
  .trend{font-size:10px;font-weight:700;}
  .dist-bar{height:7px;border-radius:99px;overflow:hidden;display:flex;margin:8px 0 5px;}
  .metric{flex:1;text-align:center;font-size:10px;font-weight:700;color:#595959;}
  .metric-lbl{font-size:7px;color:#A6A6A6;text-transform:uppercase;letter-spacing:.07em;}
  .divider{border-top:1px solid rgba(102,0,153,.06);margin-top:8px;padding-top:7px;display:flex;}
</style>"

VAR _cards =
CONCATENATEX(
  ADDCOLUMNS(
    VALUES(dim_regional[id_regional]),
    "__nome",      CALCULATE(MAX(dim_regional[nome_regional])),
    "__uf",        CALCULATE(MAX(dim_regional[uf])),
    "__nlojas",    CALCULATE(DISTINCTCOUNT(fOcupacao[id_loja])),
    "__ocp",       CALCULATE(AVERAGE(fOcupacao[taxa_ocp])) * 100,
    "__vol",       CALCULATE(SUM(fOcupacao[vol])),
    "__criticas",  CALCULATE(DISTINCTCOUNT(fOcupacao[id_loja]), fOcupacao[taxa_ocp] >= 1),
    "__atencao",   CALCULATE(DISTINCTCOUNT(fOcupacao[id_loja]), fOcupacao[taxa_ocp] >= 0.8, fOcupacao[taxa_ocp] < 1)
  ),
  VAR _o    = [__ocp]
  VAR _cor  = SWITCH(TRUE(), _o=0,"#82D400", _o<=40,"#B2D682", _o<=60,"#FFB84C", _o<=80,"#FF9900", _o<100,"#EB3C7D", "#CC3D70")
  VAR _crit = [__criticas]
  VAR _aten = [__atencao]
  VAR _n    = [__nlojas]
  VAR _warn = IF(_o >= 100, " ⚠️", "")
  RETURN
  "<div class='card'>
    <div class='stripe' style='background:" & _cor & "'></div>
    <div style='display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px'>
      <div>
        <div class='reg-name'>" & [__nome] & _warn & "</div>
        <span class='reg-uf'>" & [__uf] & " · " & _n & " lojas</span>
      </div>
      <div style='text-align:right'>
        <div class='ocp-val' style='color:" & _cor & "'>" & FORMAT(_o, "0") & "%</div>
      </div>
    </div>
    <div class='dist-bar'>
      <div style='flex:" & FORMAT(_crit, "0") & ";background:#CC3D70;min-width:" & IF(_crit>0,"3","0") & "px'></div>
      <div style='flex:" & FORMAT(_aten, "0") & ";background:#EB3C7D;min-width:" & IF(_aten>0,"3","0") & "px'></div>
      <div style='flex:" & FORMAT(_n - _crit - _aten, "0") & ";background:#B2D68260;min-width:3px'></div>
    </div>
    <div class='divider'>
      <div class='metric'><div class='metric-lbl'>Vol</div>" & FORMAT([__vol],"#,0") & "</div>
      <div class='metric'><div class='metric-lbl'>Críticas</div><span style='color:#CC3D70;font-weight:900'>" & FORMAT(_crit,"0") & "</span></div>
      <div class='metric'><div class='metric-lbl'>Atenção</div><span style='color:#EB3C7D;font-weight:900'>" & FORMAT(_aten,"0") & "</span></div>
    </div>
  </div>",
  ""
)

RETURN _css & "<div class='grid'>" & _cards & "</div>"`;

/* ══════════════════════════════════════════════════════
   ABA: CHECKLIST
══════════════════════════════════════════════════════ */
const CHECKLIST = [
  { cat: "Modelo de Dados",  items: ["Tabela dim_regional criada e relacionada", "Campo taxa_ocp em decimal (0–1.x)", "dim_intervalo com campo de ordenação numérica", "Relacionamentos todos N:1 confirmados"] },
  { cat: "Medidas Base",     items: ["[% Ocp Geral]", "[Lojas Críticas]", "[Lojas Atenção]", "[Regionais Críticas]", "[Cor Ocupação]", "[Cor Fundo Matriz]", "[Ocp Formatada]"] },
  { cat: "Visuais na Tela",  items: ["HTML Content instalado (AppSource)", "Banner de alertas (1 HTML Content, 100% largura, ~40px altura)", "6 Cartões KPI em linha", "HTML Content para cards regionais (altura ~300px)", "Tabela de alertas com TopN=10", "Matriz Regional × Intervalo com formatação condicional", "Gráfico de colunas Evolução do Dia"] },
  { cat: "Filtros de Página",items: ["Slicer Data (único)", "Slicer Tipo de Dia", "Slicer Regional (multi)", "Botão Limpar filtros"] },
];

/* ══════════════════════════════════════════════════════
   MAIN
══════════════════════════════════════════════════════ */
type Tab = "arquitetura" | "medidas" | "visuais" | "checklist";

export function PowerBIGuideV5() {
  const [tab, setTab] = useState<Tab>("arquitetura");

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#080318", fontFamily: "Segoe UI, Arial, sans-serif" }}>

      {/* ── Header ── */}
      <div style={{ background: `linear-gradient(135deg, #1E0A40, ${C.eggplant} 55%, ${C.purpleChart}80)`, borderBottom: `2px solid ${C.purpleChart}` }}>
        <div style={{ maxWidth: 980, margin: "0 auto", padding: "20px 24px 0" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, flexWrap: "wrap", marginBottom: 20 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 6 }}>
                <BookOpen size={13} color={C.lavender}/>
                <span style={{ color: C.lavender, fontSize: "0.63rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>Guia de Implementação · Power BI</span>
              </div>
              <h1 style={{ color: "#fff", fontWeight: 800, fontSize: "1.5rem", lineHeight: 1.2, letterSpacing: "-0.3px", margin: 0 }}>
                Visão Executiva v5<br/>
                <span style={{ color: C.lavender }}>288 lojas · 8 regionais</span>
              </h1>
              <p style={{ color: "#888", fontSize: "0.78rem", marginTop: 6, lineHeight: 1.5 }}>
                Banner de alertas · KPI cards · Cards regionais · Mapa de calor · Top alertas · Evolução do dia
              </p>
            </div>
            {/* layout diagram */}
            <div style={{ display: "flex", flexDirection: "column", gap: 4, flexShrink: 0 }}>
              <span style={{ color: "#555", fontSize: "0.58rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 2 }}>Layout da Página</span>
              {[
                { w: "100%", label: "🔴 Banner de Alertas", c: C.crimson },
                { w: "100%", label: "📊 KPI Cards (×6)", c: C.purpleChart },
                { w: "100%", label: "🗺 Cards Regionais (8)", c: C.orange },
                { w: "100%", label: "⚠️ Top Alertas | 🌡 Mapa de Calor", c: C.hotPink },
                { w: "100%", label: "📈 Evolução do Dia", c: C.sageGreen },
              ].map((b, i) => (
                <div key={i} style={{ width: 260, padding: "4px 10px", borderRadius: 6, backgroundColor: b.c + "22", border: `1px solid ${b.c}50`, color: b.c, fontSize: "0.65rem", fontWeight: 700 }}>
                  {b.label}
                </div>
              ))}
            </div>
          </div>

          {/* Tabs */}
          <div style={{ display: "flex", gap: 2, borderBottom: "1px solid #ffffff10", marginTop: 4 }}>
            {([
              { key: "arquitetura", label: "Arquitetura & Dados", icon: <Database size={12}/> },
              { key: "medidas",     label: "Medidas DAX",          icon: <Code2 size={12}/> },
              { key: "visuais",     label: "Visuais & Config.",    icon: <Layers size={12}/> },
              { key: "checklist",   label: "Checklist",            icon: <Settings size={12}/> },
            ] as { key: Tab; label: string; icon: React.ReactNode }[]).map(t => (
              <button key={t.key} onClick={() => setTab(t.key)} style={{
                display: "flex", alignItems: "center", gap: 6,
                padding: "10px 14px", backgroundColor: "transparent", border: "none", cursor: "pointer",
                color: tab === t.key ? C.lavender : "#555",
                fontWeight: 700, fontSize: "0.75rem",
                borderBottom: tab === t.key ? `2px solid ${C.deepPurple}` : "2px solid transparent",
                marginBottom: -1,
              }}>
                {t.icon} {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Content ── */}
      <div style={{ maxWidth: 980, margin: "0 auto", padding: "20px 24px", display: "flex", flexDirection: "column", gap: 10 }}>

        {/* ══════ ABA 1: ARQUITETURA ══════ */}
        {tab === "arquitetura" && (
          <>
            {/* Blocos do layout */}
            <div style={{ padding: "14px 16px", borderRadius: 14, backgroundColor: "#ffffff07", border: "1px solid #ffffff12" }}>
              <p style={{ color: C.lavender, fontSize: "0.72rem", fontWeight: 800, marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.07em" }}>
                Blocos do Dashboard e Visual Recomendado
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px,1fr))", gap: 8 }}>
                {LAYOUT_BLOCKS.map((b, i) => (
                  <div key={i} style={{ padding: "10px 14px", borderRadius: 10, backgroundColor: b.color + "12", border: `1px solid ${b.color}35`, display: "flex", flexDirection: "column", gap: 4 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                      <span style={{ fontSize: "1rem" }}>{b.icon}</span>
                      <span style={{ color: b.color, fontWeight: 800, fontSize: "0.78rem" }}>{b.label}</span>
                    </div>
                    <span style={{ padding: "2px 8px", borderRadius: 99, backgroundColor: b.color + "25", color: b.color, fontSize: "0.6rem", fontWeight: 700, alignSelf: "flex-start" }}>{b.visual}</span>
                    <p style={{ color: "#aaa", fontSize: "0.68rem", margin: 0, lineHeight: 1.4 }}>{b.tip}</p>
                  </div>
                ))}
              </div>
            </div>

            <Section n={1} title="Modelo de Dados — tabelas e relacionamentos" icon={<Database size={15}/>} color={C.purpleChart} defaultOpen badge="Obrigatório">
              <InfoBox color={C.purpleChart} icon={<Info size={14}/>}>
                O modelo estrela abaixo é o mínimo necessário para todas as medidas funcionarem com o contexto de filtro correto. Os nomes das colunas são sugestões — adapte ao seu modelo existente.
              </InfoBox>
              <CodeBlock code={DAX_MODELO} lang="info" title="Estrutura de tabelas recomendada"/>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {[
                  { title: "fOcupacao (fato)",  rows: ["data", "id_loja (FK)", "intervalo (FK)", "taxa_ocp (decimal 0–1.x)", "vol (inteiro)", "tma_seg", "tme_seg", "abn_pct"] },
                  { title: "dim_regional",       rows: ["id_regional (PK)", "nome_regional", "uf", "(outras dimensões)"] },
                  { title: "dim_loja",           rows: ["id_loja (PK)", "nome_loja", "id_regional (FK)", "capacidade_max"] },
                  { title: "dim_intervalo",       rows: ["intervalo HH:MM (PK)", "ordem (0,1,2…)", "hora (para agrupamento)"] },
                ].map(t => (
                  <div key={t.title} style={{ padding: "10px 12px", borderRadius: 10, backgroundColor: "#ffffff08", border: "1px solid #ffffff12" }}>
                    <p style={{ color: C.lavender, fontSize: "0.7rem", fontWeight: 800, margin: "0 0 6px" }}>{t.title}</p>
                    {t.rows.map(r => (
                      <p key={r} style={{ color: "#999", fontSize: "0.68rem", margin: "2px 0", fontFamily: "monospace" }}>· {r}</p>
                    ))}
                  </div>
                ))}
              </div>
            </Section>

            <Section n={2} title="Pré-requisitos — visuais do AppSource" icon={<Layers size={15}/>} color={C.lavender}>
              <InfoBox color={C.amber} icon={<Zap size={14}/>}>
                Você precisa instalar <strong>HTML Content</strong> (gratuito, Pitch) para renderizar o Banner de Alertas e os Cards Regionais com layout flexível.
              </InfoBox>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <Step n="1" text='Power BI Desktop → Inserir → Mais visuais → AppSource' color={C.lavender}/>
                <Step n="2" text='Pesquise "HTML Content" (publisher: Pitch) → Adicionar' color={C.lavender}/>
                <Step n="3" text='Opcionalmente instale "HTML Viewer" de Santhosh como alternativa leve' color={C.lavender}/>
                <Step n="4" text='Para o gráfico de barras e a matriz, use visuais NATIVOS do Power BI (não requer instalação)' color={C.lavender}/>
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {["📦 HTML Content · Pitch (recomendado)", "📦 HTML Viewer · Santhosh", "📦 Charticulator (avançado)"].map(v => (
                  <Pill key={v} label={v} color={C.lavender}/>
                ))}
              </div>
            </Section>
          </>
        )}

        {/* ══════ ABA 2: MEDIDAS ══════ */}
        {tab === "medidas" && (
          <>
            <InfoBox color={C.amber} icon={<Zap size={14}/>}>
              Crie todas as medidas abaixo em uma tabela de medidas dedicada (ex: <strong>_Medidas</strong>). As medidas de cor devem retornar hex string e ser usadas via <strong>Formatação Condicional → Campo de valor</strong>.
            </InfoBox>

            <Section n={1} title="KPI Cards Globais" icon={<BarChart2 size={15}/>} color={C.purpleChart} defaultOpen badge="6 medidas">
              <InfoBox color={C.purpleChart} icon={<Info size={14}/>}>
                Use <strong>Cartões nativos</strong> do Power BI (visual Cartão ou Novo cartão). Coloque 6 em linha com larguras iguais. As medidas abaixo alimentam cada cartão.
              </InfoBox>
              <CodeBlock code={DAX_OCP_GERAL} lang="dax" title="[% Ocp Geral] — média ponderada por loja"/>
              <CodeBlock code={DAX_LOJAS_CRITICAS} lang="dax" title="[Lojas Críticas] · [Lojas Atenção] · [Regionais Críticas]"/>
            </Section>

            <Section n={2} title="Mapa de Calor — Cor de Fundo da Matriz" icon={<Map size={15}/>} color={C.amber} badge="Matriz nativa">
              <InfoBox color={C.amber} icon={<MousePointer size={14}/>}>
                Na <strong>Matriz</strong> do Power BI: Linhas = dim_regional[nome_regional], Colunas = dim_intervalo[intervalo] (ordenado por [ordem]), Valores = [Ocp Formatada]. Aplique <strong>[Cor Fundo Matriz]</strong> na Formatação Condicional → Cor de fundo das células.
              </InfoBox>
              <CodeBlock code={DAX_HEATMAP} lang="dax" title="[Cor Fundo Matriz] · [Ocp Formatada]"/>
              <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                <Step n="1" text="Insira visual Matriz → Linhas: nome_regional · Colunas: intervalo (ordenado por 'ordem') · Valores: [Ocp Formatada]" color={C.amber}/>
                <Step n="2" text="Formatar visual → Formatação condicional das células → Cor de fundo → Campo de valor → [Cor Fundo Matriz]" color={C.amber}/>
                <Step n="3" text="Desative os totais de linha e coluna no painel de formatação" color={C.amber}/>
                <Step n="4" text="Ajuste o tamanho da fonte da célula para 9pt e centralize o texto" color={C.amber}/>
              </div>
            </Section>

            <Section n={3} title="Tabela de Top Alertas" icon={<AlertTriangle size={15}/>} color={C.crimson} badge="Tabela nativa">
              <CodeBlock code={DAX_TOPN} lang="dax" title="[% Ocp Loja] · [Cor Linha Alerta] — tabela de alertas"/>
              <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                <Step n="1" text="Insira visual Tabela → Colunas: id_loja, nome_regional, [% Ocp Loja], [% Abn Loja], [Vol Loja], [TMA Loja]" color={C.crimson}/>
                <Step n="2" text="Painel Filtros (neste visual) → id_loja → Tipo: N superiores → 10 por [% Ocp Loja]" color={C.crimson}/>
                <Step n="3" text="Formatação condicional da coluna % Ocp Loja → Cor da fonte → Campo de valor → [Cor Ocupação]" color={C.crimson}/>
                <Step n="4" text="Formatação condicional da coluna id_loja → Cor de fundo → Campo de valor → [Cor Linha Alerta]" color={C.crimson}/>
              </div>
            </Section>

            <Section n={4} title="Banner de Alertas (HTML)" icon={<AlertTriangle size={15}/>} color={C.hotPink} badge="HTML Content">
              <InfoBox color={C.hotPink} icon={<Info size={14}/>}>
                Arraste um visual <strong>HTML Content</strong> no topo da página (largura total, altura ~50px). Coloque a medida abaixo no campo HTML. O banner muda automaticamente entre vermelho (alerta) e verde (tudo OK) com base nos filtros aplicados.
              </InfoBox>
              <CodeBlock code={DAX_BANNER} lang="dax" title="[Banner Alertas HTML] — cole no campo HTML do visual"/>
            </Section>

            <Section n={5} title="Cards Regionais (HTML)" icon={<Map size={15}/>} color={C.orange} badge="HTML Content">
              <InfoBox color={C.orange} icon={<Info size={14}/>}>
                Esta medida usa <strong>CONCATENATEX</strong> para gerar todos os cards regionais em um único HTML com CSS flexbox. É dinâmica: reage aos filtros de data e regional.
              </InfoBox>
              <CodeBlock code={DAX_CARD_REGIONAL} lang="dax" title="[Cards Regionais HTML] — gera todos os cards com CONCATENATEX"/>
              <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                <Step n="1" text="Insira HTML Content → arraste a medida [Cards Regionais HTML] para o campo HTML" color={C.orange}/>
                <Step n="2" text="Ajuste a altura do visual para ~320px (scroll automático se houver muitas regionais)" color={C.orange}/>
                <Step n="3" text="Ative 'Scroll' nas propriedades do HTML Content se os cards ficarem cortados" color={C.orange}/>
              </div>
            </Section>
          </>
        )}

        {/* ══════ ABA 3: VISUAIS ══════ */}
        {tab === "visuais" && (
          <>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {[
                {
                  icon: "🔴", title: "Banner de Alertas",
                  visual: "HTML Content", color: C.crimson,
                  config: ["Largura: 100% da página", "Altura: ~50px", "Campo HTML: [Banner Alertas HTML]", "Sem título, sem borda", "Z-index: fixo no topo"],
                },
                {
                  icon: "📊", title: "KPI Cards (×6)",
                  visual: "Cartão nativo", color: C.purpleChart,
                  config: ["Layout: 6 cartões em linha horizontal", "Medidas: % Ocp, Reg. Críticas, Lojas Críticas, Lojas Atenção, Volume, % Abn", "Ative rótulo de categoria", "Cor do valor: via formatação condicional"],
                },
                {
                  icon: "🗺", title: "Cards Regionais",
                  visual: "HTML Content", color: C.orange,
                  config: ["Largura: 100%", "Altura: 280–350px (8 cards × ~130px / flex wrap)", "Campo HTML: [Cards Regionais HTML]", "Ative scroll vertical nas propriedades"],
                },
                {
                  icon: "⚠️", title: "Tabela Top Alertas",
                  visual: "Tabela nativa", color: C.hotPink,
                  config: ["TopN = 10 por [% Ocp Loja]", "Colunas: CN, Regional, % Ocp, % Abn, Vol, TMA", "Cor da fonte % Ocp → [Cor Ocupação]", "Cor fundo linha → [Cor Linha Alerta]"],
                },
                {
                  icon: "🌡", title: "Mapa de Calor Regional",
                  visual: "Matriz nativa", color: C.amber,
                  config: ["Linhas: dim_regional[nome_regional]", "Colunas: dim_intervalo[intervalo] (ordenado)", "Valores: [Ocp Formatada]", "Cor fundo células → [Cor Fundo Matriz]", "Desative totais de linha e coluna"],
                },
                {
                  icon: "📈", title: "Evolução do Dia",
                  visual: "Gráfico de Colunas nativo", color: C.sageGreen,
                  config: ["Eixo X: dim_intervalo[intervalo]", "Eixo Y: [% Ocp Geral]", "Formatação condicional de cor das barras → [Cor Ocupação]", "Desative a linha de grade Y"],
                },
              ].map(b => (
                <div key={b.title} style={{ padding: "14px 16px", borderRadius: 12, backgroundColor: b.color + "12", border: `1px solid ${b.color}35` }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                    <span style={{ fontSize: "1.1rem" }}>{b.icon}</span>
                    <span style={{ color: b.color, fontWeight: 800, fontSize: "0.82rem" }}>{b.title}</span>
                    <span style={{ padding: "1px 7px", borderRadius: 99, backgroundColor: b.color + "25", color: b.color, fontSize: "0.58rem", fontWeight: 700 }}>{b.visual}</span>
                  </div>
                  <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 4 }}>
                    {b.config.map(c => (
                      <li key={c} style={{ color: "#ccc", fontSize: "0.72rem", display: "flex", alignItems: "flex-start", gap: 6 }}>
                        <span style={{ color: b.color, flexShrink: 0, marginTop: 2 }}>›</span>{c}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <Section n={1} title="Filtros e Slicers da Página" icon={<Settings size={15}/>} color={C.lavender}>
              <InfoBox color={C.lavender} icon={<Info size={14}/>}>
                Coloque os slicers em um painel lateral ou no topo. Use <strong>Sincronização de slicers</strong> (Exibir → Sincronizar slicers) para que os filtros afetem todos os visuais da página.
              </InfoBox>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {[
                  { s: "Data",       d: "Seleção única — período do dia a analisar", style: "Lista ou Drop-down" },
                  { s: "Regional",   d: "Multi-seleção — exibe só regionais escolhidas", style: "Lista ou Segmentação" },
                  { s: "Tipo Dia",   d: "Dia útil / Sábado / Domingo / Feriado", style: "Botões" },
                  { s: "Intervalo",  d: "Para focar num horário específico no mapa", style: "Entre (range)" },
                ].map(sl => (
                  <div key={sl.s} style={{ padding: "10px 12px", borderRadius: 8, backgroundColor: "#ffffff08", border: "1px solid #ffffff12" }}>
                    <p style={{ color: C.lavender, fontWeight: 800, fontSize: "0.75rem", margin: "0 0 3px" }}>Slicer: {sl.s}</p>
                    <p style={{ color: "#aaa", fontSize: "0.68rem", margin: "0 0 3px" }}>{sl.d}</p>
                    <span style={{ color: C.purpleChart, fontSize: "0.62rem", fontWeight: 700 }}>Estilo sugerido: {sl.style}</span>
                  </div>
                ))}
              </div>
            </Section>

            <Section n={2} title="Ordem de Z / Camadas na tela" icon={<Layers size={15}/>} color={C.grayLight ?? "#D1D1D1"}>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {[
                  { z: "1º (fundo)", label: "Fundo / retângulo de cor da página" },
                  { z: "2º", label: "Banner de Alertas (HTML Content — topo fixo)" },
                  { z: "3º", label: "Slicers de filtro" },
                  { z: "4º", label: "KPI Cards (×6)" },
                  { z: "5º", label: "Cards Regionais HTML" },
                  { z: "6º", label: "Tabela Top Alertas | Matriz Mapa de Calor (lado a lado)" },
                  { z: "7º (frente)", label: "Gráfico de Evolução do Dia" },
                ].map(r => (
                  <div key={r.z} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ padding: "2px 8px", borderRadius: 6, backgroundColor: "#ffffff10", color: "#888", fontSize: "0.62rem", fontWeight: 700, flexShrink: 0, minWidth: 80, textAlign: "center" }}>{r.z}</span>
                    <span style={{ color: "#ccc", fontSize: "0.75rem" }}>{r.label}</span>
                  </div>
                ))}
              </div>
            </Section>

            <Section n={3} title="Tema e Cores da Página" icon={<Zap size={15}/>} color={C.amber}>
              <InfoBox color={C.amber} icon={<Info size={14}/>}>
                Aplique o tema Vivo via <strong>Exibir → Temas → Personalizar tema atual</strong>. Configure a cor de fundo da página e as cores de série.
              </InfoBox>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 4 }}>
                {[
                  { label: "Fundo da página", hex: "#F5F4F8" },
                  { label: "Cabeçalho visual", hex: "#78009F" },
                  { label: "Texto primário",   hex: "#380054" },
                  { label: "Texto secundário", hex: "#595959" },
                  { label: "Separador",        hex: "#d9c2ea" },
                  { label: "Destaque",         hex: "#660099" },
                ].map(c => (
                  <div key={c.label} style={{ display: "flex", alignItems: "center", gap: 7, padding: "6px 10px", borderRadius: 8, backgroundColor: "#ffffff08", border: "1px solid #ffffff12" }}>
                    <div style={{ width: 20, height: 20, borderRadius: 4, backgroundColor: c.hex, border: "1px solid #ffffff20", flexShrink: 0 }}/>
                    <div>
                      <p style={{ color: "#eee", fontSize: "0.65rem", fontWeight: 700, margin: 0 }}>{c.label}</p>
                      <p style={{ color: "#666", fontSize: "0.6rem", fontFamily: "monospace", margin: 0 }}>{c.hex}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Section>
          </>
        )}

        {/* ══════ ABA 4: CHECKLIST ══════ */}
        {tab === "checklist" && (
          <>
            <InfoBox color={C.limeGreen} icon={<Zap size={14}/>}>
              Use este checklist para garantir que todos os componentes da v5 estão implementados corretamente antes de publicar no Power BI Service.
            </InfoBox>
            {CHECKLIST.map((group, gi) => (
              <div key={gi} style={{ padding: "14px 16px", borderRadius: 14, backgroundColor: "#ffffff07", border: "1px solid #ffffff12" }}>
                <p style={{ color: C.lavender, fontWeight: 800, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 10 }}>
                  {["📐","⚗️","🖼","🎛"][gi]} {group.cat}
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {group.items.map((item, i) => (
                    <CheckItem key={i} text={item}/>
                  ))}
                </div>
              </div>
            ))}
            <div style={{ padding: "16px", borderRadius: 14, background: `linear-gradient(135deg, ${C.deepPurple}20, ${C.purpleChart}15)`, border: `1px solid ${C.deepPurple}40` }}>
              <p style={{ color: C.amber, fontWeight: 800, fontSize: "0.85rem", marginBottom: 10 }}>⚡ Dicas de Performance</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  "Use DirectQuery somente se necessário — Import Mode é mais rápido para este volume de dados.",
                  "Crie uma tabela de medidas separada (_Medidas) para organizar todas as medidas DAX.",
                  "Evite CONCATENATEX com muitos itens sem limitar o contexto — use TOPN internamente se necessário.",
                  "O visual HTML Content não suporta interação nativa (drill-through). Use Bookmarks para navegação.",
                  "Publique no Power BI Service e agende atualização automática antes de apresentar ao executivo.",
                ].map((tip, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                    <span style={{ color: C.amber, fontSize: "0.75rem", flexShrink: 0, marginTop: 1 }}>›</span>
                    <p style={{ color: "#ccc", fontSize: "0.75rem", lineHeight: 1.5, margin: 0 }}>{tip}</p>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

      </div>
    </div>
  );
}

/* ── CheckItem interativo ── */
function CheckItem({ text }: { text: string }) {
  const [checked, setChecked] = useState(false);
  return (
    <button
      onClick={() => setChecked(!checked)}
      style={{
        display: "flex", alignItems: "center", gap: 10,
        background: "none", border: "none", cursor: "pointer",
        textAlign: "left", padding: "5px 6px", borderRadius: 7,
        backgroundColor: checked ? "#82D40010" : "transparent",
        transition: "background .15s",
      }}
    >
      <div style={{
        width: 16, height: 16, borderRadius: 4, flexShrink: 0,
        border: `1.5px solid ${checked ? "#82D400" : "#ffffff25"}`,
        backgroundColor: checked ? "#82D40030" : "transparent",
        display: "flex", alignItems: "center", justifyContent: "center",
        transition: "all .15s",
      }}>
        {checked && <Check size={10} color="#82D400"/>}
      </div>
      <span style={{ color: checked ? "#82D400" : "#ccc", fontSize: "0.75rem", fontWeight: checked ? 700 : 400, textDecoration: checked ? "line-through" : "none", opacity: checked ? 0.7 : 1 }}>
        {text}
      </span>
    </button>
  );
}
