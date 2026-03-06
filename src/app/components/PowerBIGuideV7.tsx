import { useState } from "react";
import {
  Copy, Check, ChevronRight, Code2, BookOpen,
  Zap, Info, Settings, Layers, BarChart2, TrendingUp,
  MousePointer, AlertTriangle, Database, Users, Target, Download,
} from "lucide-react";
import { copyToClipboard } from "../utils/copyToClipboard";
import { GuideNavBar } from "./shared/GuideNavBar";
import { VivoThemeDownload } from "./shared/VivoThemeDownload";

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

/* ── helpers idênticos ao V5/V6 ── */
function CopyBtn({ text }: { text: string }) {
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
      {copied ? "Copiado!" : "Copiar"}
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
        style={{ width: "100%", display: "flex", alignItems: "center", gap: 14, padding: "14px 18px", textAlign: "left" as const, cursor: "pointer", backgroundColor: "transparent", border: "none" }}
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

function Step({ n, text, color, sub }: { n: string; text: string; color?: string; sub?: string }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
      <span style={{ width: 20, height: 20, borderRadius: "50%", backgroundColor: color || C.purpleChart, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: "0.6rem", fontWeight: 800, flexShrink: 0, marginTop: 1 }}>{n}</span>
      <div>
        <p style={{ color: "#ddd", fontSize: "0.78rem", lineHeight: 1.55, margin: 0 }}>{text}</p>
        {sub && <p style={{ color: "#777", fontSize: "0.68rem", lineHeight: 1.4, margin: "3px 0 0", fontStyle: "italic" }}>{sub}</p>}
      </div>
    </div>
  );
}

function Pill({ label, color }: { label: string; color: string }) {
  return (
    <span style={{ padding: "3px 10px", borderRadius: 99, backgroundColor: color + "25", border: `1px solid ${color}50`, color, fontSize: "0.7rem", fontWeight: 700 }}>{label}</span>
  );
}

function NativeTag() {
  return <span style={{ padding: "2px 7px", borderRadius: 99, backgroundColor: C.limeGreen + "25", border: `1px solid ${C.limeGreen}50`, color: C.limeGreen, fontSize: "0.56rem", fontWeight: 800, textTransform: "uppercase" as const, letterSpacing: "0.05em" }}>✅ 100% nativo</span>;
}

function DaxTag() {
  return <span style={{ padding: "2px 7px", borderRadius: 99, backgroundColor: C.amber + "25", border: `1px solid ${C.amber}50`, color: C.amber, fontSize: "0.56rem", fontWeight: 800, textTransform: "uppercase" as const, letterSpacing: "0.05em" }}>⚡ mín. DAX</span>;
}

/* ══════════════════════════════════════════════════════
   BLOCOS DO LAYOUT
══════════════════════════════════════════════════════ */
const LAYOUT_BLOCKS = [
  { label: "KPI Cards (×6)",       color: C.purpleChart, icon: "📊", visual: "Novo Cartão nativo",              tag: "native",  tip: "% Abn, SLA, TME, TMA, FTE Médio, % Ocp — sem DAX com medida simples" },
  { label: "Fluxo + Forecast",     color: C.deepPurple,  icon: "📈", visual: "Gráfico de Colunas nativo",      tag: "native",  tip: "Linha de Análise → Previsão → AutoML 2 períodos para o forecast" },
  { label: "SLA com Abandono",     color: C.lavender,    icon: "🎯", visual: "Gráfico de Linhas nativo",       tag: "native",  tip: "SLA5/10/15 + % Abandono — Parâmetro de Campo para escolher a linha" },
  { label: "TME vs TMA",           color: C.hotPink,     icon: "⏱", visual: "Gráfico de Área nativo",         tag: "native",  tip: "Duas séries de área empilhadas; eixo sec. = % Abandono" },
  { label: "FTE + % Ocupação",     color: C.orange,      icon: "👥", visual: "Combo Colunas + Linha nativo",   tag: "native",  tip: "Colunas Agrupadas (FTE min/med/max) + Linha (% Ocp ou Aderência)" },
  { label: "Eixo Dinâmico",        color: C.amber,       icon: "🔀", visual: "Parâmetro de Campo (Field Param)", tag: "dax", tip: "Permite ao usuário trocar o eixo Y dos gráficos sem criar múltiplos visuais" },
];

/* ══════════════════════════════════════════════════════
   DAX MÍNIMO (só o necessário)
══════════════════════════════════════════════════════ */
const DAX_MEDIDAS_BASE = `// ─────────────────────────────────────────────────────
// MEDIDAS BASE — V7 GESTÃO MENSAL
// Todas simples, sem CONCATENATEX nem HTML
// ─────────────────────────────────────────────────────

// Abandono médio por regional
[% Abandono] =
AVERAGEX(
    VALUES(dim_regional[id_regional]),
    CALCULATE(AVERAGE(fRegional[abn_pct]))
)

// SLA (% atendidos dentro do tempo X)
// Substitua fRegional[sla10_pct] pelo campo real do seu modelo
[SLA 10min] = AVERAGE(fRegional[sla10_pct])
[SLA 5min]  = AVERAGE(fRegional[sla5_pct])
[SLA 15min] = AVERAGE(fRegional[sla15_pct])

// TMA e TME em minutos (para o eixo Y do gráfico)
[TMA min] =
AVERAGEX(
    VALUES(dim_regional[id_regional]),
    CALCULATE(AVERAGE(fRegional[tma_seg]))
) / 60

[TME min] =
AVERAGEX(
    VALUES(dim_regional[id_regional]),
    CALCULATE(AVERAGE(fRegional[tme_seg]))
) / 60

// FTE: mín, médio, máx por mês
[FTE Mínimo] = MIN(fRegional[fte])
[FTE Médio]  = AVERAGE(fRegional[fte])
[FTE Máximo] = MAX(fRegional[fte])

// Taxa de Ocupação (por loja)
[% Ocp Geral] =
AVERAGEX(
    VALUES(dim_loja[id_loja]),
    CALCULATE(AVERAGE(fOcupacao[taxa_ocp]))
) * 100`;

const DAX_FORECAST_NOTA = `// ── FORECAST: USE A LINHA DE ANÁLISE DO PBI ──────────
// Não precisa de DAX!
//
// 1. Clique no gráfico de Fluxo
// 2. Painel de análise (ícone lupa/gráfico lateral)
// 3. "Previsão" → Unidades: Meses → Períodos: 2
//    → Intervalo de confiança: 95%
// 4. O Power BI usa AutoML internamente (ETS / ARIMA)
//
// ⚠ Limitação: só funciona com eixo X do tipo Data/Hora
//   → Certifique-se que dim_calendario[Data] está no eixo X
//   → A tabela de dados deve ter TODAS as datas sem gaps`;

const DAX_CAMPO_PARAMS = `// ── PARÂMETRO DE CAMPO — eixo dinâmico nos gráficos ──
// Modelagem → Novo Parâmetro → Campo
//
// Nome: Métrica Secundária
// Campos para incluir:
//   [% Abandono]     → rótulo "% Abandono"
//   [SLA 10min]      → rótulo "SLA 10min"
//   [TMA min]        → rótulo "TMA (min)"
//   [TME min]        → rótulo "TME (min)"
//   [% Ocp Geral]    → rótulo "% Ocupação"
//
// O Power BI cria automaticamente:
//   → Tabela  "Métrica Secundária"
//   → Medida  [Métrica Secundária]
//   → Slicer  com os rótulos (já estilizado como botão)
//
// Use [Métrica Secundária] como valor no eixo secundário
// de qualquer gráfico — o usuário escolhe a linha!`;

const DAX_SLA_TOGGLE = `// ── PARÂMETRO DE CAMPO — toggle entre SLA 5/10/15 ──
// Modelagem → Novo Parâmetro → Campo
//
// Nome: Linha SLA
// Campos:
//   [SLA 5min]  → "SLA 5min"
//   [SLA 10min] → "SLA 10min"
//   [SLA 15min] → "SLA 15min"
//
// No gráfico de Linhas:
//   Eixo X = dim_calendario[Mês] (ou [Data] agrupado)
//   Valores = [Linha SLA]   ← medida do parâmetro
//
// Slicer com tToggle de modo (Todas / 5min / 10min / 15min):
//   Tipo: Bloco → permite multi-seleção → exibe várias linhas`;

const DAX_COR_CONDICIONAL = `// ── COR CONDICIONAL NOS KPI CARDS ───────────────────
// Cartão → Formatar → Rótulo de chamada
//    → Cor da fonte → Formatação condicional → Regras

// Regras para % Abandono (meta ≤8%):
// ≤ 8  → cor #82D400 (Lime — dentro da meta)
// > 8  → cor #EB3C7D (HotPink — fora da meta)

// Regras para SLA 10min (meta ≥80%):
// ≥ 80 → cor #82D400
// < 80 → cor #FFB84C

// Regras para % Ocupação (meta ≤80%):
// ≤ 80 → cor #82D400
// > 80 → cor #FF9900
// > 100→ cor #CC3D70`;

/* ══════════════════════════════════════════════════════
   CHECKLIST
══════════════════════════════════════════════════════ */
const CHECKLIST = [
  {
    cat: "Modelo de Dados",
    items: [
      "Tabela dim_calendario com campo Data do tipo Data/Hora (sem gaps)",
      "fRegional com: vol, abn_pct, sla5_pct, sla10_pct, sla15_pct, tma_seg, tme_seg, fte",
      "fOcupacao com taxa_ocp em decimal (0 a 1.x)",
      "Relacionamentos N:1 confirmados",
    ],
  },
  {
    cat: "Parâmetros de Campo (sem DAX adicional)",
    items: [
      "Parâmetro 'Métrica Secundária' criado (% Abn, SLA, TMA, TME, % Ocp)",
      "Parâmetro 'Linha SLA' criado (SLA 5min, 10min, 15min)",
      "Slicers dos parâmetros estilizados como botões (Estilo → Bloco)",
    ],
  },
  {
    cat: "Medidas DAX Mínimas",
    items: [
      "[% Abandono]",
      "[SLA 5min], [SLA 10min], [SLA 15min]",
      "[TMA min], [TME min]",
      "[FTE Mínimo], [FTE Médio], [FTE Máximo]",
      "[% Ocp Geral]",
    ],
  },
  {
    cat: "Visuais Nativos (1920 × 1080px)",
    items: [
      "6 Novo Cartão KPI em linha — Formatação condicional por Regras",
      "Gráfico de Colunas + Linha Análise Previsão 2 meses ativada",
      "Gráfico de Linhas (SLA) com Parâmetro de Campo no valor",
      "Gráfico de Área (TME vs TMA) com 2 séries empilhadas",
      "Gráfico de Colunas Agrupadas (FTE) + Linha % Ocp no eixo sec.",
      "Slicers: Data · Regional · Tipo de Dia · Métrica Secundária",
    ],
  },
  {
    cat: "Tema Visual (arquivo JSON)",
    items: [
      "Fonte padrão: Segoe UI",
      "Cor primária: #660099 (roxo Vivo)",
      "Paleta de dados: #660099 · #B675CB · #EB3C7D · #FF9900 · #FFB84C · #82D400",
      "Fundo de página: #F5F4F8",
      "Fundo de visual: #FFFFFF",
    ],
  },
];

/* ══════════════════════════════════════════════════════
   MAIN
══════════════════════════════════════════════════════ */
type Tab = "arquitetura" | "visuais" | "dax" | "checklist" | "tema";

export function PowerBIGuideV7({ onNavigate }: { onNavigate?: (v: string) => void }) {
  const [tab, setTab] = useState<Tab>("arquitetura");
  const [checks, setChecks] = useState<Record<string, boolean>>({});

  const toggle = (key: string) => setChecks(p => ({ ...p, [key]: !p[key] }));
  const totalItems = CHECKLIST.flatMap(c => c.items).length;
  const doneItems  = Object.values(checks).filter(Boolean).length;

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#080318", fontFamily: "Segoe UI, Arial, sans-serif" }}>

      {/* ── Header ── */}
      <div style={{ background: `linear-gradient(135deg, #1E0A40, ${C.eggplant} 55%, ${C.purpleChart}80)`, borderBottom: `2px solid ${C.purpleChart}` }}>
        <div style={{ maxWidth: 980, margin: "0 auto", padding: "20px 24px 0" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, flexWrap: "wrap" as const, marginBottom: 20 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 6 }}>
                <BookOpen size={13} color={C.lavender}/>
                <span style={{ color: C.lavender, fontSize: "0.63rem", fontWeight: 700, textTransform: "uppercase" as const, letterSpacing: "0.1em" }}>Guia de Implementação · Power BI</span>
              </div>
              <h1 style={{ color: "#fff", fontWeight: 800, fontSize: "1.5rem", lineHeight: 1.2, letterSpacing: "-0.3px", margin: 0 }}>
                Visão de Gestão Mensal v7<br/>
                <span style={{ color: C.lavender }}>Máximo nativo · Mínimo DAX</span>
              </h1>
              <p style={{ color: "#888", fontSize: "0.78rem", marginTop: 6, lineHeight: 1.5, margin: "6px 0 0" }}>
                Fluxo + Forecast · SLA · TME/TMA · FTE · Parâmetros de Campo · Cores condicionais
              </p>
              <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" as const }}>
                <NativeTag/>
                <DaxTag/>
                <Pill label="📅 Revisão Mensal com times" color={C.lavender}/>
                <Pill label="🔗 Parte do ecossistema V4 · V6 · V7" color={C.orange}/>
              </div>
            </div>

            {/* Layout diagram */}
            <div style={{ display: "flex", flexDirection: "column", gap: 4, flexShrink: 0 }}>
              <span style={{ color: "#555", fontSize: "0.58rem", fontWeight: 700, textTransform: "uppercase" as const, letterSpacing: "0.07em", marginBottom: 2 }}>Layout · 1920×1080</span>
              {[
                { label: "📊 6 KPI Cards",                  c: C.purpleChart, h: 8  },
                { label: "📈 Fluxo + Forecast  |  🎯 SLA",  c: C.deepPurple,  h: 14 },
                { label: "⏱ TME vs TMA         |  👥 FTE",  c: C.hotPink,     h: 14 },
                { label: "🔀 Slicers + Eixo Dinâmico",       c: C.amber,       h: 10 },
              ].map((b, i) => (
                <div key={i} style={{ width: 280, padding: "5px 12px", borderRadius: 7, backgroundColor: b.c + "22", border: `1px solid ${b.c}50`, color: b.c, fontSize: "0.65rem", fontWeight: 700 }}>
                  {b.label}
                </div>
              ))}
            </div>
          </div>

          {/* GuideNavBar */}
          {onNavigate && (
            <GuideNavBar current="guidev7" onNavigate={v => onNavigate(v)}/>
          )}

          {/* Tabs */}
          <div style={{ display: "flex", gap: 2, borderBottom: "1px solid #ffffff10", marginTop: 4 }}>
            {([
              { key: "arquitetura", label: "Arquitetura & Dados", icon: <Database size={12}/> },
              { key: "visuais",     label: "Visuais Nativos",      icon: <Layers size={12}/> },
              { key: "dax",         label: "DAX Mínimo",           icon: <Code2 size={12}/> },
              { key: "checklist",   label: "Checklist",            icon: <Settings size={12}/> },
              { key: "tema",        label: "Tema PBI (.json)",      icon: <Download size={12}/> },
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
            {/* mapa de blocos */}
            <div style={{ padding: "14px 16px", borderRadius: 14, backgroundColor: "#ffffff07", border: "1px solid #ffffff12" }}>
              <p style={{ color: C.lavender, fontSize: "0.72rem", fontWeight: 800, marginBottom: 12, textTransform: "uppercase" as const, letterSpacing: "0.07em" }}>
                Blocos do Dashboard e abordagem recomendada
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(270px,1fr))", gap: 8 }}>
                {LAYOUT_BLOCKS.map((b, i) => (
                  <div key={i} style={{ padding: "10px 14px", borderRadius: 10, backgroundColor: b.color + "12", border: `1px solid ${b.color}35`, display: "flex", flexDirection: "column", gap: 6 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                      <span style={{ fontSize: "1rem" }}>{b.icon}</span>
                      <span style={{ color: b.color, fontWeight: 800, fontSize: "0.78rem" }}>{b.label}</span>
                    </div>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" as const }}>
                      <span style={{ padding: "2px 8px", borderRadius: 99, backgroundColor: b.color + "25", color: b.color, fontSize: "0.6rem", fontWeight: 700 }}>{b.visual}</span>
                      {b.tag === "native" ? <NativeTag/> : <DaxTag/>}
                    </div>
                    <p style={{ color: "#aaa", fontSize: "0.68rem", margin: 0, lineHeight: 1.4 }}>{b.tip}</p>
                  </div>
                ))}
              </div>
            </div>

            <Section n={1} title="Modelo de Dados — o que precisa existir" icon={<Database size={15}/>} color={C.purpleChart} defaultOpen badge="Essencial">
              <InfoBox color={C.amber} icon={<AlertTriangle size={14}/>}>
                Para o Forecast automático funcionar, o eixo X <strong>obrigatoriamente deve ser uma coluna de Data ou Data/Hora</strong> (não texto). Use <strong>dim_calendario[Data]</strong> agrupado por Mês no eixo X.
              </InfoBox>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {[
                  { title: "fRegional (principal)",  rows: ["data (Data/Hora — FK)", "id_regional (FK)", "vol (fluxo mensal)", "abn_pct", "sla5_pct · sla10_pct · sla15_pct", "tma_seg · tme_seg", "fte"] },
                  { title: "fOcupacao (por loja)",   rows: ["data (FK)", "id_loja (FK)", "taxa_ocp (decimal 0–1.x)"] },
                  { title: "dim_calendario",          rows: ["Data (PK — tipo Data)", "Mês · Ano · Trimestre", "Nome do Mês (para eixo X formatado)", "Tipo de Dia (Útil/Feriado)"] },
                  { title: "dim_regional",            rows: ["id_regional (PK)", "nome_regional", "uf"] },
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

            <Section n={2} title="Parâmetros de Campo — o recurso-chave da V7" icon={<TrendingUp size={15}/>} color={C.lavender} badge="Sem DAX extra">
              <InfoBox color={C.lavender} icon={<Info size={14}/>}>
                <strong>Parâmetros de Campo</strong> (Field Parameters) permitem que o usuário troque o eixo Y do gráfico em tempo real, sem criar múltiplos visuais. O Power BI cria automaticamente a tabela, a medida e o slicer.
              </InfoBox>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <Step n="1" text="Modelagem → Novo Parâmetro → Campo" color={C.lavender}/>
                <Step n="2" text='Nomeie: "Métrica Secundária"' color={C.lavender}/>
                <Step n="3" text='Adicione as medidas: [% Abandono], [SLA 10min], [TMA min], [TME min], [% Ocp Geral]' color={C.lavender}/>
                <Step n="4" text="Clique OK — o PBI cria a tabela e o slicer automaticamente" color={C.lavender}/>
                <Step n="5" text='Formate o Slicer gerado: Formatar → Seleção → "Botão" → Estilo → Bloco' color={C.lavender} sub="Isso cria botões clicáveis sem nenhum código adicional"/>
                <Step n="6" text='Repita o processo para o toggle de SLA: "Linha SLA" com [SLA 5min], [SLA 10min], [SLA 15min]' color={C.lavender}/>
              </div>
              <InfoBox color={C.limeGreen} icon={<Zap size={14}/>}>
                Com 2 parâmetros criados, o usuário pode trocar a <strong>métrica do eixo secundário</strong> em qualquer gráfico E escolher <strong>qual linha de SLA exibir</strong> — substituindo os Bookmarks e os botões manuais.
              </InfoBox>
            </Section>

            <Section n={3} title="Forecast automático — sem DAX!" icon={<TrendingUp size={15}/>} color={C.orange} badge="100% Nativo">
              <InfoBox color={C.orange} icon={<Zap size={14}/>}>
                O Power BI tem previsão por <strong>AutoML nativo</strong> (algoritmo ETS). Você não escreve nenhuma linha de DAX — é um botão no painel de análise.
              </InfoBox>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <Step n="1" text="Use um Gráfico de Linhas (ou Colunas + Linha) com eixo X = dim_calendario[Data] agrupado por Mês" color={C.orange}/>
                <Step n="2" text="Clique no visual → painel lateral → ícone de lupa/análise (Analytics pane)" color={C.orange}/>
                <Step n="3" text='Expanda "Previsão" → Unidades de previsão: Meses → Períodos à frente: 2' color={C.orange}/>
                <Step n="4" text="Intervalo de confiança: 95% — exibe a área sombreada de incerteza" color={C.orange}/>
                <Step n="5" text="Sazonalidade: deixe em Automático (o PBI detecta o ciclo mensal)" color={C.orange} sub="⚠ Requer mínimo de 12 meses de dados para boa precisão"/>
                <Step n="6" text="Estilize a linha de forecast: cor #FFB84C (amber Vivo), espessura 2pt, tracejada" color={C.orange}/>
              </div>
            </Section>
          </>
        )}

        {/* ══════ ABA 2: VISUAIS NATIVOS ══════ */}
        {tab === "visuais" && (
          <>
            <InfoBox color={C.limeGreen} icon={<Zap size={14}/>}>
              <strong>Todos os visuais abaixo são 100% nativos</strong> do Power BI Desktop — sem AppSource, sem HTML Content, sem instalação extra. O objetivo é maximizar compatibilidade e minimizar manutenção.
            </InfoBox>

            <Section n={1} title="6 KPI Cards — Novo Cartão com Formatação Condicional" icon={<BarChart2 size={15}/>} color={C.purpleChart} defaultOpen badge="100% Nativo">
              <InfoBox color={C.purpleChart} icon={<Info size={14}/>}>
                Use o <strong>Novo visual Cartão</strong> (não o legado). Formatação condicional por <strong>Regras</strong> (não por campo de medida) — mais fácil de configurar e entender.
              </InfoBox>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <Step n="1" text="Insira 6 Cartões (Novo Cartão) em linha. Dimensões: ~280 × 90px cada, Y=56px" color={C.purpleChart}/>
                <Step n="2" text="Cada cartão recebe 1 medida: % Abandono · SLA 10min · TME min · TMA min · FTE Médio · % Ocp Geral" color={C.purpleChart}/>
                <Step n="3" text="Formatar → Rótulo de chamada → Formatação condicional → Cor da fonte → Regras" color={C.purpleChart}/>
                <Step n="4" text="% Abandono: ≤8 → #82D400 · >8 → #EB3C7D" color={C.purpleChart}/>
                <Step n="5" text="SLA 10min: ≥80 → #82D400 · <80 → #FFB84C" color={C.purpleChart}/>
                <Step n="6" text="% Ocp Geral: ≤80 → #82D400 · >80 → #FF9900 · >100 → #CC3D70" color={C.purpleChart}/>
                <Step n="7" text="Desative bordas. Ative borda superior via Formatar → Borda → Superior → cor do KPI" color={C.purpleChart}/>
              </div>
            </Section>

            <Section n={2} title="Fluxo de Demanda + Forecast" icon={<TrendingUp size={15}/>} color={C.deepPurple} badge="Gráfico de Linhas Nativo">
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <Step n="1" text='Inserir → Gráfico de Colunas Agrupadas e Linha. Dimensões: ~920 × 380px · X=0 · Y=150' color={C.deepPurple}/>
                <Step n="2" text="Eixo X = dim_calendario[Data] agrupado por Mês. Eixo Y colunas = vol (Senhas Retiradas). Linha = vol também (ou % Abandono via parâmetro)" color={C.deepPurple}/>
                <Step n="3" text="Formatar → Cores dos dados → Confirme paleta Vivo: #660099 (retiradas) · #B675CB (atendidas) · #EB3C7D (abandonadas)" color={C.deepPurple}/>
                <Step n="4" text='Painel Análise (Analytics) → Previsão → 2 meses à frente · 95% IC · Sazonalidade Automática' color={C.deepPurple}/>
                <Step n="5" text="Linha de previsão: cor #FFB84C · Intervalo: cor #FFB84C transparência 70%" color={C.deepPurple}/>
                <Step n="6" text="Adicione Linha de Referência horizontal: valor = meta vol ou média histórica" color={C.deepPurple}/>
              </div>
            </Section>

            <Section n={3} title="SLA com Abandono — Parâmetro de Campo" icon={<Target size={15}/>} color={C.lavender} badge="Gráfico de Linhas Nativo">
              <InfoBox color={C.lavender} icon={<MousePointer size={14}/>}>
                O slicer de parâmetro <strong>"Linha SLA"</strong> já criado na aba Arquitetura controla qual linha aparece neste gráfico. O usuário pode selecionar múltiplas (SLA 5 + 10 + 15) ou apenas uma.
              </InfoBox>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <Step n="1" text='Inserir → Gráfico de Linhas. Dimensões: ~920 × 380px · X=920 · Y=150' color={C.lavender}/>
                <Step n="2" text="Eixo X = dim_calendario[Data] (Mês). Valores = [Linha SLA] (medida do parâmetro)" color={C.lavender}/>
                <Step n="3" text="Eixo Y secundário = [% Abandono]. Formatar: linha tracejada, cor #CC3D70" color={C.lavender}/>
                <Step n="4" text="Linha de Referência constante: 80% (meta SLA 10min) · cor #78009F · tracejada" color={C.lavender}/>
                <Step n="5" text="Linha de Referência constante: 8% no eixo secundário (meta Abandono) · cor #CC3D70" color={C.lavender}/>
                <Step n="6" text="Conecte o slicer 'Linha SLA' a este visual para o toggle funcionar" color={C.lavender}/>
              </div>
            </Section>

            <Section n={4} title="TME vs TMA — Gráfico de Área" icon={<BarChart2 size={15}/>} color={C.hotPink} badge="Área Empilhada Nativa">
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <Step n="1" text='Inserir → Gráfico de Área. Dimensões: ~920 × 320px · X=0 · Y=540' color={C.hotPink}/>
                <Step n="2" text="Eixo X = dim_calendario[Data] (Mês). Valores = [TME min] + [TMA min]" color={C.hotPink}/>
                <Step n="3" text="Formatar → Séries: TME = #78009F (roxo) · TMA = #EB3C7D (hotPink). Transparência da área: 70%" color={C.hotPink}/>
                <Step n="4" text="Eixo Y secundário = [Métrica Secundária] (parâmetro de campo) — o slicer controla" color={C.hotPink}/>
                <Step n="5" text="Linha de Ref.: valor = meta TMA da empresa · cor #380054 · tracejada" color={C.hotPink}/>
                <Step n="6" text="Marcadores ativados: tamanho 5pt. Tooltip: adicione [% Abandono] como campo" color={C.hotPink}/>
              </div>
            </Section>

            <Section n={5} title="FTE & Taxa de Ocupação — Colunas + Linha" icon={<Users size={15}/>} color={C.orange} badge="Combo Nativo">
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <Step n="1" text='Inserir → Gráfico de Colunas Agrupadas e Linha. Dimensões: ~920 × 320px · X=920 · Y=540' color={C.orange}/>
                <Step n="2" text="Colunas = [FTE Mínimo] · [FTE Médio] · [FTE Máximo]. Cores: lavender · purpleMd · hotPink" color={C.orange}/>
                <Step n="3" text="Linha (eixo sec.) = [Métrica Secundária] (parâmetro). O slicer global controla qual métrica aparece." color={C.orange}/>
                <Step n="4" text="Linha de Ref. no eixo secundário: 80% (meta Ocp) · cor #FF9900 · tracejada" color={C.orange}/>
                <Step n="5" text="Formatar → rótulos de dados nas colunas: tamanho 9pt, cor branca" color={C.orange}/>
              </div>
            </Section>

            <Section n={6} title="Slicers e Filtros" icon={<Settings size={15}/>} color={C.amber} badge="100% Nativo">
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <Step n="1" text='Slicer "Data": campo dim_calendario[Data]. Tipo: Entre. Posição: Y=860 · X=0 · Largura=240' color={C.amber}/>
                <Step n="2" text='Slicer "Regional": campo dim_regional[nome_regional]. Tipo: Lista. Multi-seleção ativada.' color={C.amber}/>
                <Step n="3" text='Slicer "Tipo de Dia": campo dim_calendario[Tipo_Dia]. Estilo: Bloco.' color={C.amber}/>
                <Step n="4" text='Slicer "Métrica Secundária": gerado pelo parâmetro. Estilo: Bloco. Posição: Y=860 · direita.' color={C.amber}/>
                <Step n="5" text='Botão "Limpar filtros": Inserir → Botão → Limpar filtros. Visibilidade condicional ativada.' color={C.amber}/>
              </div>
            </Section>
          </>
        )}

        {/* ══════ ABA 3: DAX MÍNIMO ══════ */}
        {tab === "dax" && (
          <>
            <InfoBox color={C.limeGreen} icon={<Zap size={14}/>}>
              <strong>A filosofia do V7 é: máximo nativo, mínimo DAX.</strong> As medidas abaixo são simples e necessárias apenas porque o modelo raw não entrega os valores prontos. Parâmetros de campo, forecast e formatação condicional por regras <strong>não precisam de medidas extras</strong>.
            </InfoBox>

            <Section n={1} title="Medidas Base — todas simples" icon={<Code2 size={15}/>} color={C.purpleChart} defaultOpen badge="5 min pra criar">
              <CodeBlock code={DAX_MEDIDAS_BASE} lang="dax" title="Medidas Base V7 — copie todas de uma vez"/>
            </Section>

            <Section n={2} title="Forecast — como ativar sem DAX" icon={<TrendingUp size={15}/>} color={C.orange} badge="0 linhas de DAX">
              <InfoBox color={C.orange} icon={<Info size={14}/>}>
                O forecast usa o algoritmo ETS nativo do Power BI. Basta ativar no painel de Análise. O comentário abaixo é um lembrete de configuração, não precisa ser colado em nenhum lugar.
              </InfoBox>
              <CodeBlock code={DAX_FORECAST_NOTA} lang="config" title="Como ativar o Forecast nativo"/>
            </Section>

            <Section n={3} title="Parâmetro de Campo — Eixo Dinâmico" icon={<TrendingUp size={15}/>} color={C.lavender} badge="Gerado automaticamente">
              <InfoBox color={C.lavender} icon={<Info size={14}/>}>
                O Power BI gera o DAX automaticamente quando você cria um Parâmetro de Campo. O código abaixo é apenas uma referência para entender o que foi criado e como configurar.
              </InfoBox>
              <CodeBlock code={DAX_CAMPO_PARAMS} lang="config" title="Parâmetro 'Métrica Secundária' — referência"/>
              <CodeBlock code={DAX_SLA_TOGGLE} lang="config" title="Parâmetro 'Linha SLA' — toggle de SLA"/>
            </Section>

            <Section n={4} title="Formatação Condicional dos KPI Cards — por Regras" icon={<Layers size={15}/>} color={C.amber} badge="Sem DAX">
              <InfoBox color={C.amber} icon={<MousePointer size={14}/>}>
                Use <strong>Formatação Condicional por Regras</strong> (não por medida), pois é mais fácil de manter e não requer criar medidas de cor em DAX.
              </InfoBox>
              <CodeBlock code={DAX_COR_CONDICIONAL} lang="config" title="Regras de cor para os 6 KPI Cards"/>
            </Section>
          </>
        )}

        {/* ══════ ABA 4: CHECKLIST ══════ */}
        {tab === "checklist" && (
          <>
            {/* progresso */}
            <div style={{ padding: "14px 16px", borderRadius: 14, backgroundColor: "#ffffff07", border: "1px solid #ffffff12" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ color: C.lavender, fontSize: "0.72rem", fontWeight: 800, textTransform: "uppercase" as const, letterSpacing: "0.07em" }}>Progresso</span>
                <span style={{ color: doneItems === totalItems ? C.limeGreen : "#fff", fontWeight: 900, fontSize: "0.85rem" }}>{doneItems} / {totalItems}</span>
              </div>
              <div style={{ height: 8, borderRadius: 99, backgroundColor: "#ffffff10", overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${(doneItems / totalItems) * 100}%`, backgroundColor: doneItems === totalItems ? C.limeGreen : C.purpleChart, borderRadius: 99, transition: "width .3s" }}/>
              </div>
            </div>

            {CHECKLIST.map((group) => (
              <div key={group.cat} style={{ borderRadius: 14, overflow: "hidden", border: "1px solid #ffffff12", backgroundColor: "#ffffff07" }}>
                <div style={{ padding: "12px 16px", borderBottom: "1px solid #ffffff10" }}>
                  <span style={{ color: C.lavender, fontSize: "0.75rem", fontWeight: 800 }}>{group.cat}</span>
                </div>
                <div style={{ padding: "8px 0" }}>
                  {group.items.map((item) => {
                    const key = `${group.cat}::${item}`;
                    const done = checks[key];
                    return (
                      <button
                        key={key}
                        onClick={() => toggle(key)}
                        style={{
                          width: "100%", display: "flex", alignItems: "center", gap: 12,
                          padding: "9px 16px", backgroundColor: "transparent", border: "none",
                          cursor: "pointer", textAlign: "left" as const,
                        }}
                      >
                        <div style={{
                          width: 18, height: 18, borderRadius: 5, flexShrink: 0,
                          backgroundColor: done ? C.limeGreen : "transparent",
                          border: `2px solid ${done ? C.limeGreen : "#444"}`,
                          display: "flex", alignItems: "center", justifyContent: "center",
                        }}>
                          {done && <Check size={11} color="#fff"/>}
                        </div>
                        <span style={{ color: done ? "#555" : "#ddd", fontSize: "0.78rem", textDecoration: done ? "line-through" : "none" }}>
                          {item}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            {doneItems === totalItems && (
              <div style={{ padding: "16px", borderRadius: 14, backgroundColor: C.limeGreen + "15", border: `1px solid ${C.limeGreen}40`, textAlign: "center" as const }}>
                <div style={{ fontSize: "1.5rem", marginBottom: 6 }}>🎉</div>
                <div style={{ color: C.limeGreen, fontWeight: 900, fontSize: "0.88rem" }}>Dashboard V7 Gestão Mensal pronto para a revisão com o time!</div>
              </div>
            )}
          </>
        )}

        {/* ══════ ABA 5: TEMA PBI (.json) ══════ */}
        {tab === "tema" && (
          <>
            <InfoBox color={C.limeGreen} icon={<Zap size={14}/>}>
              <strong>Exporte o tema do Power BI para garantir consistência visual</strong> em todos os dashboards. O arquivo JSON abaixo pode ser importado diretamente no Power BI Desktop.
            </InfoBox>

            <Section n={1} title="Tema PBI (.json) — exporte para usar em outros dashboards" icon={<Download size={15}/>} color={C.amber} defaultOpen badge="100% Nativo">
              <InfoBox color={C.amber} icon={<Info size={14}/>}>
                O tema do Power BI é uma configuração que define cores, fontes e estilos para todos os visuais. O arquivo JSON abaixo pode ser importado diretamente no Power BI Desktop para aplicar o mesmo estilo em outros dashboards.
              </InfoBox>
              <VivoThemeDownload/>
            </Section>
          </>
        )}
      </div>
    </div>
  );
}