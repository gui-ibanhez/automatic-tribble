import { useState } from "react";
import {
  Copy, Check, ChevronRight, Code2, BookOpen,
  AlertTriangle, BarChart2, Layers, Database,
  Settings, Info, Zap, Table2, MousePointer, Download,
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

/* ══════════════════════════════════════════════════════
   HELPERS — mesmos do V5
══════════════════════════════════════════════════════ */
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
   BLOCOS DO LAYOUT V6
══════════════════════════════════════════════════════ */
const LAYOUT_BLOCKS = [
  { label: "Header",             color: C.eggplant,    icon: "🟣", visual: "Formas + Caixa de texto",          tip: "Retângulo gradiente + medida de status pill + NOW()" },
  { label: "KPI Cards (×6)",     color: C.purpleChart, icon: "📊", visual: "Novo Cartão nativo (×6)",           tip: "% Ocp, Reg. Críticas, Lojas Críticas, Lojas Atenção, TMA, Abandono" },
  { label: "Ranking Regionais",  color: C.orange,      icon: "🏆", visual: "Tabela nativa + Barras de Dados",   tip: "% OCP, Fluxo, TMA, Abandono, Tendência vs D-1" },
  { label: "Top / Bottom Lojas", color: C.hotPink,     icon: "⚠️", visual: "Tabela nativa + Slicer toggle",      tip: "tToggle desconectada + RANKX condicional — sem Bookmarks" },
  { label: "Escadinha (15min)",  color: C.amber,       icon: "📈", visual: "HTML Content ★ Recomendado",        tip: "1 medida DAX gera todas as barras coloridas + AGORA" },
];

/* ══════════════════════════════════════════════════════
   DAX — MODELO
══════════════════════════════════════════════════════ */
const DAX_MODELO = `// ─────────────────────────────────────────────────────
// MODELO DE DADOS — V6 DIRETORES
// ─────────────────────────────────────────────────────
//
// Tabelas necessárias:
//
//  dim_regional   (id_regional, nome_regional, uf)
//  dim_loja       (id_loja, nome_loja, id_regional)
//  dim_intervalo  (intervalo HH:MM, ordem_intervalo)
//  fOcupacao      (data, id_loja, intervalo,
//                  taxa_ocp, vol, tma_seg, abn_pct)
//  fRegional      (data, id_regional,
//                  vol, tma_seg, abn_pct)
//
// ⚠ Nota: TMA, ABN e Fluxo existem APENAS por regional,
//   não por loja (CN). Use fRegional para esses campos.
//
// Relacionamentos (todos N:1):
//   fOcupacao[id_loja]       → dim_loja[id_loja]
//   fOcupacao[intervalo]     → dim_intervalo[intervalo]
//   dim_loja[id_regional]    → dim_regional[id_regional]
//   fRegional[id_regional]   → dim_regional[id_regional]`;

/* ══════════════════════════════════════════════════════
   DAX — KPI CARDS
══════════════════════════════════════════════════════ */
const DAX_KPIS = `// ── KPI 1: % Ocupação Geral ──────────────────────────
[% Ocp Geral] =
AVERAGEX(
    VALUES(dim_loja[id_loja]),
    CALCULATE(AVERAGE(fOcupacao[taxa_ocp]))
) * 100

// ── KPI 2: Regionais Críticas ─────────────────────────
[Regionais Críticas] =
COUNTROWS(
    FILTER(
        VALUES(dim_regional[id_regional]),
        CALCULATE(AVERAGE(fOcupacao[taxa_ocp])) >= 1
    )
)

// ── KPI 3 e 4: Lojas Críticas e em Atenção ────────────
[Lojas Críticas] =
CALCULATE(
    DISTINCTCOUNT(fOcupacao[id_loja]),
    fOcupacao[taxa_ocp] >= 1
)

[Lojas Atenção] =
CALCULATE(
    DISTINCTCOUNT(fOcupacao[id_loja]),
    fOcupacao[taxa_ocp] >= 0.8,
    fOcupacao[taxa_ocp] < 1
)

// ── KPI 5: TMA Médio (dados de fRegional) ─────────────
[TMA Médio] =
AVERAGEX(
    VALUES(dim_regional[id_regional]),
    CALCULATE(AVERAGE(fRegional[tma_seg]))
)

// ── KPI 6: % Abandono Médio ───────────────────────────
[% Abandono] =
AVERAGEX(
    VALUES(dim_regional[id_regional]),
    CALCULATE(AVERAGE(fRegional[abn_pct]))
)`;

/* ══════════════════════════════════════════════════════
   DAX — COR (usada em todos os visuais)
══════════════════════════════════════════════════════ */
const DAX_COR = `// Medida de cor — use em Formatação Condicional
// em TODOS os visuais: cartões, tabelas, ranking
[Cor Ocupação] =
VAR _v = AVERAGE(fOcupacao[taxa_ocp]) * 100
RETURN
    SWITCH(
        TRUE(),
        ISBLANK(_v),  "#D1D1D1",   // sem dado
        _v = 0,       "#82D400",   // 0%    → Livre
        _v <= 40,     "#B2D682",   // 1–40% → Baixa
        _v <= 60,     "#FFB84C",   // 41–60% → Moderada
        _v <= 80,     "#FF9900",   // 61–80% → Ideal
        _v < 100,     "#EB3C7D",   // 81–99% → Atenção
                      "#CC3D70"   // ≥100%  → Crítico
    )`;

/* ══════════════════════════════════════════════════════
   DAX — RANKING REGIONAIS
══════════════════════════════════════════════════════ */
const DAX_RANKING = `// ── % Ocp por Regional ───────────────────────────────
[% Ocp Regional] =
CALCULATE(
    AVERAGEX(
        VALUES(dim_loja[id_loja]),
        CALCULATE(AVERAGE(fOcupacao[taxa_ocp]))
    )
) * 100

// ── TMA formatado MM:SS (vem de fRegional) ────────────
[TMA Formatado] =
VAR _s = CALCULATE(AVERAGE(fRegional[tma_seg]))
VAR _m = INT(_s / 60)
VAR _sec = MOD(INT(_s), 60)
RETURN FORMAT(_m, "00") & ":" & FORMAT(_sec, "00")

// ── Fluxo / Volume (vem de fRegional) ────────────────
[Fluxo Regional] =
CALCULATE(SUM(fRegional[vol]))

// ── Tendência vs D-1 ──────────────────────────────────
[Tendência vs D1] =
VAR _hoje  = [% Ocp Regional]
VAR _ontem = CALCULATE(
    [% Ocp Regional],
    DATEADD('dim_calendario'[Data], -1, DAY)
)
VAR _delta = _hoje - _ontem
RETURN
    IF(
        ISBLANK(_ontem), "—",
        IF(_delta > 0,
            "▲ " & FORMAT(_delta, "+0.0") & "pp",
            "▼ " & FORMAT(ABS(_delta), "0.0") & "pp"
        )
    )`;

/* ══════════════════════════════════════════════════════
   DAX — TOP / BOTTOM LOJAS (tabela desconectada + RANKX)
══════════════════════════════════════════════════════ */
const DAX_TOPBOT_TABLE = `// ── PASSO 1: tabela desconectada (crie via "Inserir Dados")
// Modelagem → Inserir Dados → 2 linhas:
//
//   Modo       | Ordem
//   -----------|------
//   ▲ Piores   |  1
//   ▼ Melhores |  2
//
// Nomeie a tabela: tToggle
// Não crie relacionamento com nenhuma outra tabela`;

const DAX_TOPBOT = `// ── PASSO 2: medidas DAX ─────────────────────────────

// % OCP por loja individual
[% Ocp Loja] =
CALCULATE(AVERAGE(fOcupacao[taxa_ocp])) * 100

// Rank dinâmico — muda direção conforme o slicer
[Rank Toggle] =
VAR _modo = SELECTEDVALUE(tToggle[Modo], "▲ Piores")
RETURN
    IF(
        _modo = "▲ Piores",
        RANKX(ALL(dim_loja[id_loja]), [% Ocp Loja],, DESC, Dense),
        RANKX(ALL(dim_loja[id_loja]), [% Ocp Loja],, ASC,  Dense)
    )

// Cor de linha (formatação condicional da tabela)
[Cor Linha Loja] =
VAR _v = [% Ocp Loja]
RETURN
    IF(_v >= 100, "#CC3D7012",
    IF(_v >= 80,  "#EB3C7D08",
                  "#FFFFFF"))

// ── PASSO 3: filtro visual ────────────────────────────
// No painel de Filtros da tabela de lojas:
//   Campo: [Rank Toggle]
//   Tipo de filtro: É menor que ou igual a
//   Valor: 8
// → exibe sempre as 8 piores OU as 8 melhores
//   dependendo do que está selecionado no slicer`;

/* ══════════════════════════════════════════════════════
   DAX — ESCADINHA HTML CONTENT (principal)
══════════════════════════════════════════════════════ */
const DAX_ESCADINHA = `// ─────────────────────────────────────────────────────
// ESCADINHA HTML — Visual HTML Content
// Gera barras coloridas por nível + marcador AGORA
// ─────────────────────────────────────────────────────
[Escadinha HTML] =

VAR maxOcp =
    MAXX(ALL(dim_intervalo[intervalo]), [% Ocp Intervalo])

-- ── CSS ──────────────────────────────────────────────
VAR _css = "
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:Segoe UI,Arial,sans-serif;background:#fff;height:100%}
  .wrap{
    display:flex;align-items:flex-end;
    height:calc(100% - 28px);
    padding:28px 10px 0;gap:3px;position:relative;
  }
  .col{flex:1;display:flex;flex-direction:column;align-items:center;height:100%;gap:2px}
  .pct{font-size:8px;font-weight:700;line-height:1;white-space:nowrap}
  .bar-area{flex:1;width:100%;display:flex;flex-direction:column;justify-content:flex-end}
  .bar{width:85%;margin:0 auto;border-radius:3px 3px 0 0;min-height:3px;opacity:.85}
  .col.now .bar{opacity:1;outline:2px solid #380054;outline-offset:1px}
  .hora{font-size:7.5px;color:#B0B0B0;font-weight:500;white-space:nowrap;padding-bottom:2px}
  .hora.now{color:#380054;font-weight:900}
  .ref{position:absolute;left:10px;right:10px;pointer-events:none}
  .ref span{position:absolute;right:0;font-size:7px;font-weight:800;background:#fff;padding:0 2px}
  .badge{
    position:absolute;font-size:7px;font-weight:900;
    color:#fff;background:#380054;border-radius:3px;
    padding:1px 4px;white-space:nowrap;
    transform:translateX(-50%);pointer-events:none;
  }
</style>"

-- ── Linhas de referência 80% e 100% ─────────────────
VAR _p100 = INT(DIVIDE(100, maxOcp, 0) * 100)
VAR _p80  = INT(DIVIDE(80,  maxOcp, 0) * 100)
VAR _refs =
    "<div class='ref' style='bottom:calc(" & _p100 &
    "% + 22px);border-top:1.5px dashed #CC3D7060'>" &
        "<span style='color:#CC3D70;top:-9px'>100%</span>" &
    "</div>" &
    "<div class='ref' style='bottom:calc(" & _p80 &
    "% + 22px);border-top:1px dashed #EB3C7D50'>" &
        "<span style='color:#EB3C7D;top:-8px'>80%</span>" &
    "</div>"

-- ── Barras: 1 div por intervalo ──────────────────────
VAR _barras =
    CONCATENATEX(
        SUMMARIZE(
            dim_intervalo,
            dim_intervalo[intervalo],
            dim_intervalo[ordem_intervalo]
        ),
        VAR _v    = [% Ocp Intervalo]
        VAR _hPct = INT(DIVIDE(_v, maxOcp, 0) * 100)
        VAR _cor  =
            SWITCH(TRUE(),
                _v = 0,    "#82D400",
                _v <= 40,  "#B2D682",
                _v <= 60,  "#FFB84C",
                _v <= 80,  "#FF9900",
                _v < 100,  "#EB3C7D",
                           "#CC3D70"
            )
        VAR _iv     = dim_intervalo[intervalo]
        VAR _isNow  = ( _iv = FORMAT(NOW(), "HH:MM") )
        VAR _nowCls = IF(_isNow, " now", "")
        VAR _badge  = IF(_isNow,
            "<div class='badge' style='bottom:calc(" &
            _hPct & "% + 38px);left:50%'>AGORA</div>",
            "")
        RETURN
            _badge &
            "<div class='col" & _nowCls & "'>" &
                "<span class='pct' style='color:" & _cor & "'>" &
                    FORMAT(_v, "0") & "%" &
                "</span>" &
                "<div class='bar-area'>" &
                    "<div class='bar' style='height:" & _hPct &
                    "%;background:" & _cor & "'></div>" &
                "</div>" &
                "<span class='hora" & _nowCls & "'>" & _iv & "</span>" &
            "</div>",
        dim_intervalo[ordem_intervalo], ASC
    )

-- ── Resultado ────────────────────────────────────────
RETURN
    _css &
    "<body><div class='wrap'>" & _refs & _barras & "</div></body>"`;

/* ══════════════════════════════════════════════════════
   DAX — % OCP POR INTERVALO (necessária para escadinha)
══════════════════════════════════════════════════════ */
const DAX_OCP_INTERVALO = `// Medida base: % OCP no contexto de 1 intervalo
// (o CONCATENATEX vai iterar e cada célula vira 1 barra)
[% Ocp Intervalo] =
CALCULATE(
    AVERAGEX(
        VALUES(dim_loja[id_loja]),
        CALCULATE(AVERAGE(fOcupacao[taxa_ocp]))
    )
) * 100`;

/* ══════════════════════════════════════════════════════
   CHECKLIST
══════════════════════════════════════════════════════ */
const CHECKLIST = [
  {
    cat: "Modelo de Dados",
    items: [
      "Tabela dim_regional criada e relacionada",
      "Tabela dim_loja com FK para dim_regional",
      "Tabela dim_intervalo com campo ordem_intervalo (0, 1, 2…)",
      "taxa_ocp em decimal (0 a 1.x, não em %)",
      "fRegional separada com TMA, ABN e Fluxo por regional",
      "Todos os relacionamentos N:1 confirmados",
    ],
  },
  {
    cat: "Medidas Base",
    items: [
      "[% Ocp Geral]",
      "[Regionais Críticas]",
      "[Lojas Críticas] e [Lojas Atenção]",
      "[TMA Médio] e [% Abandono]",
      "[Cor Ocupação] — usada em todos os visuais",
      "[% Ocp Regional], [TMA Formatado], [Tendência vs D1]",
      "[% Ocp Loja]",
      "[% Ocp Intervalo]",
      "[Escadinha HTML]",
    ],
  },
  {
    cat: "Visuais na Tela (1920 × 1080 px)",
    items: [
      "HTML Content instalado (AppSource — gratuito, Nova Silva)",
      "Header: retângulo gradiente + caixa de texto com status",
      "6 Cartões KPI em linha (novo visual Cartão)",
      "Ranking: Tabela nativa com barra de dados em % OCP",
      "Top/Bottom: tToggle criada + Slicer bloco + filtro [Rank Toggle] ≤ 8",
      "Escadinha: HTML Content 1920 × 240px com medida [Escadinha HTML]",
    ],
  },
  {
    cat: "Filtros e Interações",
    items: [
      "Slicer de Data (único, calendário)",
      "Slicer de Regional (multi-seleção)",
      "Slicer tToggle[Modo] estilizado como botões (Estilo → Bloco)",
      "Medida [Rank Toggle] criada e filtro visual configurado (≤ 8)",
      "Formatação condicional aplicada nos 6 KPI cards",
      "Formatação condicional na tabela de ranking (cor da fonte)",
    ],
  },
];

/* ══════════════════════════════════════════════════════
   MAIN
══════════════════════════════════════════════════════ */
type Tab = "arquitetura" | "medidas" | "visuais" | "checklist" | "tema";

export function PowerBIGuideV6({ onNavigate }: { onNavigate?: (v: string) => void }) {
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
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, flexWrap: "wrap" as const, marginBottom: 16 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 6 }}>
                <BookOpen size={13} color={C.lavender}/>
                <span style={{ color: C.lavender, fontSize: "0.63rem", fontWeight: 700, textTransform: "uppercase" as const, letterSpacing: "0.1em" }}>Guia de Implementação · Power BI</span>
              </div>
              <h1 style={{ color: "#fff", fontWeight: 800, fontSize: "1.5rem", lineHeight: 1.2, letterSpacing: "-0.3px", margin: 0 }}>
                Visão Diretores v6<br/>
                <span style={{ color: C.lavender }}>288 lojas · 8 regionais · HTML Content</span>
              </h1>
              <p style={{ color: "#888", fontSize: "0.78rem", marginTop: 6, lineHeight: 1.5, margin: "6px 0 0" }}>
                Header · 6 KPIs · Ranking Regionais · Top/Bottom Lojas · Escadinha 15min
              </p>
              <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" as const }}>
                {[
                  { label: "⚡ V6 Executivo — este guia", color: C.deepPurple },
                  { label: "288 lojas · 8 regionais",      color: C.lavender  },
                  { label: "HTML Content · Escadinha",     color: C.hotPink   },
                ].map(p => (
                  <span key={p.label} style={{ padding: "3px 10px", borderRadius: 99, backgroundColor: p.color + "25", border: `1px solid ${p.color}50`, color: p.color, fontSize: "0.7rem", fontWeight: 700 }}>{p.label}</span>
                ))}
              </div>
            </div>

            {/* diagrama de layout */}
            <div style={{ display: "flex", flexDirection: "column", gap: 4, flexShrink: 0 }}>
              <span style={{ color: "#555", fontSize: "0.58rem", fontWeight: 700, textTransform: "uppercase" as const, letterSpacing: "0.07em", marginBottom: 2 }}>Layout da Página · 1920×1080</span>
              {[
                { label: "🟣 Header",                   c: C.eggplant    },
                { label: "📊 KPI Cards (×6)",           c: C.purpleChart },
                { label: "🏆 Ranking  |  ⚠️ Top/Bot",  c: C.orange      },
                { label: "📈 Escadinha HTML Content",   c: C.amber       },
              ].map((b, i) => (
                <div key={i} style={{ width: 280, padding: "5px 12px", borderRadius: 7, backgroundColor: b.c + "22", border: `1px solid ${b.c}50`, color: b.c, fontSize: "0.65rem", fontWeight: 700 }}>
                  {b.label}
                </div>
              ))}
            </div>
          </div>

          {/* GuideNavBar */}
          {onNavigate && (
            <GuideNavBar current="guidev6" onNavigate={v => onNavigate(v)}/>
          )}

          {/* Tabs */}
          <div style={{ display: "flex", gap: 2, borderBottom: "1px solid #ffffff10", marginTop: 12 }}>
            {([
              { key: "arquitetura", label: "Arquitetura & Dados", icon: <Database size={12}/> },
              { key: "medidas",     label: "Medidas DAX",          icon: <Code2 size={12}/> },
              { key: "visuais",     label: "Visuais & Config.",    icon: <Layers size={12}/> },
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
                Cada bloco e o visual recomendado
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(270px,1fr))", gap: 8 }}>
                {LAYOUT_BLOCKS.map((b, i) => (
                  <div key={i} style={{ padding: "10px 14px", borderRadius: 10, backgroundColor: b.color + "12", border: `1px solid ${b.color}35`, display: "flex", flexDirection: "column", gap: 4 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                      <span style={{ fontSize: "1rem" }}>{b.icon}</span>
                      <span style={{ color: b.color, fontWeight: 800, fontSize: "0.78rem" }}>{b.label}</span>
                    </div>
                    <span style={{ padding: "2px 8px", borderRadius: 99, backgroundColor: b.color + "25", color: b.color, fontSize: "0.6rem", fontWeight: 700, alignSelf: "flex-start" as const }}>{b.visual}</span>
                    <p style={{ color: "#aaa", fontSize: "0.68rem", margin: 0, lineHeight: 1.4 }}>{b.tip}</p>
                  </div>
                ))}
              </div>
            </div>

            <Section n={1} title="Modelo de Dados — tabelas e relacionamentos" icon={<Database size={15}/>} color={C.purpleChart} defaultOpen badge="Obrigatório">
              <InfoBox color={C.amber} icon={<AlertTriangle size={14}/>}>
                <strong>Atenção:</strong> TMA, Abandono e Fluxo existem <strong>apenas por regional</strong>, não por loja (CN). Separe em uma tabela <code>fRegional</code> para evitar fanout nos cálculos.
              </InfoBox>
              <CodeBlock code={DAX_MODELO} lang="info" title="Estrutura de tabelas recomendada"/>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {[
                  { title: "fOcupacao (fato por loja)",  rows: ["data", "id_loja (FK)", "intervalo (FK)", "taxa_ocp — decimal (0 a 1.x)", "vol"] },
                  { title: "fRegional (fato por regional)", rows: ["data", "id_regional (FK)", "vol (fluxo)", "tma_seg", "abn_pct"] },
                  { title: "dim_loja",           rows: ["id_loja (PK)", "nome_loja", "id_regional (FK)"] },
                  { title: "dim_intervalo",      rows: ["intervalo HH:MM (PK)", "ordem_intervalo (0, 1, 2…)"] },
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

            <Section n={2} title="Pré-requisitos — visual do AppSource" icon={<Layers size={15}/>} color={C.lavender} badge="1 instalação">
              <InfoBox color={C.limeGreen} icon={<Zap size={14}/>}>
                O único visual extra necessário é o <strong>HTML Content</strong> (gratuito) — e ele já serve tanto para o banner de alertas quanto para a escadinha. Todos os outros blocos usam visuais <strong>100% nativos</strong>.
              </InfoBox>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <Step n="1" text='Power BI Desktop → Inserir → Mais visuais → AppSource' color={C.lavender}/>
                <Step n="2" text='Pesquise "HTML Content" (publisher: Nova Silva) → Adicionar' color={C.lavender}/>
                <Step n="3" text='O visual aparece na faixa de visuais do relatório — use-o para a Escadinha' color={C.lavender}/>
                <Step n="4" text='Header, KPIs, Ranking e Top/Bot Lojas: visuais nativos, sem instalação' color={C.lavender}/>
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" as const }}>
                <Pill label="📦 HTML Content · Nova Silva (AppSource)" color={C.lavender}/>
                <Pill label="✅ Restante: 100% nativo" color={C.limeGreen}/>
              </div>
            </Section>
          </>
        )}

        {/* ══════ ABA 2: MEDIDAS ══════ */}
        {tab === "medidas" && (
          <>
            <InfoBox color={C.amber} icon={<Zap size={14}/>}>
              Crie todas as medidas em uma tabela dedicada (ex: <strong>_Medidas</strong>). A medida <strong>[Cor Ocupação]</strong> é a mais importante — ela alimenta a formatação condicional em todos os visuais.
            </InfoBox>

            <Section n={1} title="6 KPI Cards — medidas base" icon={<BarChart2 size={15}/>} color={C.purpleChart} defaultOpen badge="6 medidas">
              <InfoBox color={C.purpleChart} icon={<Info size={14}/>}>
                Use o novo visual <strong>Cartão</strong> (não o legado). Coloque 6 em linha. Aplique <strong>[Cor Ocupação]</strong> via Formatação Condicional → Cor do valor em cada cartão.
              </InfoBox>
              <CodeBlock code={DAX_KPIS} lang="dax" title="KPIs Globais"/>
            </Section>

            <Section n={2} title="Cor de Ocupação — usada em todos os visuais" icon={<Layers size={15}/>} color={C.orange} badge="Fundamental">
              <InfoBox color={C.orange} icon={<MousePointer size={14}/>}>
                Esta é a medida mais reutilizada do modelo. Aplique-a em <strong>Formatação Condicional → Campo de valor</strong> nos cartões, na tabela de ranking, na tabela de lojas e onde mais precisar colorir por nível.
              </InfoBox>
              <CodeBlock code={DAX_COR} lang="dax" title="[Cor Ocupação] — paleta Vivo 6 níveis"/>
            </Section>

            <Section n={3} title="Ranking de Regionais" icon={<Table2 size={15}/>} color={C.amber} badge="Tabela nativa">
              <InfoBox color={C.amber} icon={<Info size={14}/>}>
                Colunas: Regional, % OCP, Fluxo, TMA, Abandono, Tendência vs D-1. A coluna <strong>% OCP</strong> recebe <strong>Barra de Dados</strong> em Formatação Condicional. As demais recebem <strong>Cor da Fonte</strong> pela [Cor Ocupação].
              </InfoBox>
              <CodeBlock code={DAX_RANKING} lang="dax" title="Medidas do Ranking Regional"/>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <Step n="1" text="Insira visual Tabela → adicione as colunas: nome_regional, [% Ocp Regional], [Fluxo Regional], [TMA Formatado], [% Abandono], [Tendência vs D1]" color={C.amber}/>
                <Step n="2" text="Coluna [% Ocp Regional] → Formatação Condicional → Barra de Dados → cor positiva = #660099" color={C.amber}/>
                <Step n="3" text="Colunas de valor → Formatação Condicional → Cor da Fonte → Campo de valor → [Cor Ocupação]" color={C.amber}/>
                <Step n="4" text="Ordene por [% Ocp Regional] DESC e fixe a ordenação no painel de formatação" color={C.amber}/>
              </div>
            </Section>

            <Section n={4} title="Top / Bottom Lojas — Tabela + Slicer toggle" icon={<AlertTriangle size={15}/>} color={C.hotPink} badge="Nativo + DAX">
              <InfoBox color={C.hotPink} icon={<MousePointer size={14}/>}>
                Sem Bookmarks. O toggle funciona com uma <strong>tabela desconectada (tToggle)</strong> como slicer e a medida <strong>[Rank Toggle]</strong> com RANKX condicional — o filtro visual faz o resto. Mais limpo, sem estado para gerenciar.
              </InfoBox>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <Step n="1" text='Modelagem → Inserir Dados → crie tToggle com 2 linhas: "▲ Piores" e "▼ Melhores". Não relacione com nenhuma tabela.' color={C.hotPink}/>
                <Step n="2" text='Insira Slicer → campo: tToggle[Modo]. Formatar como botões (Estilo → Bloco). Dimensione ~820 × 40px acima da tabela.' color={C.hotPink}/>
                <Step n="3" text='Insira Tabela: nome_loja, nome_regional, [% Ocp Loja]. Dimensões: ~820 × 490px · X=1100 · Y=200.' color={C.hotPink}/>
                <Step n="4" text='Painel de Filtros da tabela → adicione [Rank Toggle] → Filtro de visualização → "é menor que ou igual a" → 8.' color={C.hotPink}/>
                <Step n="5" text='Agora o slicer controla tudo: "▲ Piores" mostra top 8 por DESC, "▼ Melhores" mostra top 8 por ASC.' color={C.hotPink}/>
                <Step n="6" text='Formatação condicional da tabela → Cor da fonte → [Cor Ocupação]. Cor de fundo linha → [Cor Linha Loja].' color={C.hotPink}/>
              </div>
              <InfoBox color={C.amber} icon={<Info size={14}/>}>
                <strong>Por que não Parâmetros de Campo?</strong> Parâmetros de Campo trocam <em>qual campo exibir</em> no eixo, não a direção do ranking. Para toggle Top/Bottom o correto é RANKX condicional via tabela desconectada — é simples, nativo e não precisa de nenhum visual extra.
              </InfoBox>
            </Section>

            <Section n={5} title="Escadinha — medidas para o HTML Content" icon={<BarChart2 size={15}/>} color={C.limeGreen} badge="HTML Content">
              <InfoBox color={C.limeGreen} icon={<Zap size={14}/>}>
                Crie <strong>[% Ocp Intervalo]</strong> primeiro — ela é o contexto de cada barra. Depois crie <strong>[Escadinha HTML]</strong> que usa o CONCATENATEX para montar todo o gráfico.
              </InfoBox>
              <CodeBlock code={DAX_OCP_INTERVALO} lang="dax" title="[% Ocp Intervalo] — base de cada barra"/>
              <CodeBlock code={DAX_ESCADINHA} lang="dax" title="[Escadinha HTML] — cole no HTML Content"/>
            </Section>
          </>
        )}

        {/* ══════ ABA 3: VISUAIS ══════ */}
        {tab === "visuais" && (
          <>
            <InfoBox color={C.purpleChart} icon={<Info size={14}/>}>
              Tamanho de página recomendado: <strong>1920 × 1080 px</strong>. Defina em: Formatar Página → Tamanho da Página → Personalizado. Zoom: <strong>Ajustar à página</strong>.
            </InfoBox>

            <Section n={1} title="Header — Formas + Caixa de texto" icon={<Layers size={15}/>} color={C.eggplant} badge="100% Nativo">
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <Step n="1" text="Inserir → Formas → Retângulo. Dimensionar: 1920 × 56px, X=0, Y=0" color={C.eggplant}/>
                <Step n="2" text="Formatar → Cor de preenchimento → Gradiente: #380054 → #78009F (ângulo 135°)" color={C.eggplant}/>
                <Step n="3" text="Inserir → Caixa de texto → escreva 'VIVO · Visão Diretores'. Fonte: Segoe UI, 14pt, branco, negrito" color={C.eggplant}/>
                <Step n="4" text="Para o status pill: segundo retângulo arredondado + caixa de texto com medida [Status Geral] (SWITCH por % Ocp)" color={C.eggplant}/>
                <Step n="5" text="Timestamp: cartão KPI oculto ou caixa de texto com medida FORMAT(NOW(), 'HH:MM · DD/MM')" color={C.eggplant}/>
              </div>
            </Section>

            <Section n={2} title="6 KPI Cards — Novo Cartão nativo" icon={<BarChart2 size={15}/>} color={C.purpleChart} badge="100% Nativo">
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <Step n="1" text="Inserir → Visuais → Cartão (novo). Adicione 1 medida KPI por cartão" color={C.purpleChart}/>
                <Step n="2" text="Copie e cole o cartão 5 vezes → coloque em linha, espaçamento uniforme" color={C.purpleChart}/>
                <Step n="3" text="Em cada cartão: Formatar → Rótulo de chamada → Formatação condicional → Cor da fonte → Campo de valor → [Cor Ocupação]" color={C.purpleChart}/>
                <Step n="4" text="Desative bordas e fundo dos cartões para visual mais limpo" color={C.purpleChart}/>
                <Step n="5" text="Dimensões sugeridas: cada cartão ~290 × 90px · Y=64px (embaixo do header)" color={C.purpleChart}/>
              </div>
            </Section>

            <Section n={3} title="Ranking de Regionais — Tabela nativa" icon={<Table2 size={15}/>} color={C.orange} badge="100% Nativo">
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <Step n="1" text="Inserir → Tabela. Dimensões: ~1080 × 530px · X=0 · Y=160" color={C.orange}/>
                <Step n="2" text="Campos: nome_regional, [% Ocp Regional], [Fluxo Regional], [TMA Formatado], [% Abandono], [Tendência vs D1]" color={C.orange}/>
                <Step n="3" text="Formatar → Formatação condicional em [% Ocp Regional] → Barras de dados → cor #660099" color={C.orange}/>
                <Step n="4" text="Nas colunas numéricas → Cor da fonte → Campo de valor → [Cor Ocupação]" color={C.orange}/>
                <Step n="5" text="Desative totais. Ordene por [% Ocp Regional] DESC. Fonte 10–11pt, Segoe UI" color={C.orange}/>
              </div>
            </Section>

            <Section n={4} title="Top / Bottom Lojas — Tabela + Slicer toggle" icon={<AlertTriangle size={15}/>} color={C.hotPink} badge="Nativo + DAX">
              <InfoBox color={C.hotPink} icon={<MousePointer size={14}/>}>
                Sem Bookmarks. O toggle funciona com uma <strong>tabela desconectada (tToggle)</strong> como slicer e a medida <strong>[Rank Toggle]</strong> com RANKX condicional — o filtro visual faz o resto. Mais limpo, sem estado para gerenciar.
              </InfoBox>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <Step n="1" text='Modelagem → Inserir Dados → crie tToggle com 2 linhas: "▲ Piores" e "▼ Melhores". Não relacione com nenhuma tabela.' color={C.hotPink}/>
                <Step n="2" text='Insira Slicer → campo: tToggle[Modo]. Formatar como botões (Estilo → Bloco). Dimensione ~820 × 40px acima da tabela.' color={C.hotPink}/>
                <Step n="3" text='Insira Tabela: nome_loja, nome_regional, [% Ocp Loja]. Dimensões: ~820 × 490px · X=1100 · Y=200.' color={C.hotPink}/>
                <Step n="4" text='Painel de Filtros da tabela → adicione [Rank Toggle] → Filtro de visualização → "é menor que ou igual a" → 8.' color={C.hotPink}/>
                <Step n="5" text='Agora o slicer controla tudo: "▲ Piores" mostra top 8 por DESC, "▼ Melhores" mostra top 8 por ASC.' color={C.hotPink}/>
                <Step n="6" text='Formatação condicional da tabela → Cor da fonte → [Cor Ocupação]. Cor de fundo linha → [Cor Linha Loja].' color={C.hotPink}/>
              </div>
              <InfoBox color={C.amber} icon={<Info size={14}/>}>
                <strong>Por que não Parâmetros de Campo?</strong> Parâmetros de Campo trocam <em>qual campo exibir</em> no eixo, não a direção do ranking. Para toggle Top/Bottom o correto é RANKX condicional via tabela desconectada — é simples, nativo e não precisa de nenhum visual extra.
              </InfoBox>
            </Section>

            <Section n={5} title="Escadinha — HTML Content" icon={<BarChart2 size={15}/>} color={C.amber} defaultOpen badge="⭐ Principal">
              <InfoBox color={C.limeGreen} icon={<Zap size={14}/>}>
                Esta é a abordagem mais simples e mais fiel ao visual original. O HTML Content renderiza a medida <strong>[Escadinha HTML]</strong> que você já tem — barras coloridas, rótulos, linhas de referência 80%/100% e marcador AGORA são gerados inteiramente pelo DAX.
              </InfoBox>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <Step n="1" text='Insira o visual HTML Content (instalado no AppSource). Dimensões: 1920 × 240px · X=0 · Y=840' color={C.amber}/>
                <Step n="2" text='Arraste a medida [Escadinha HTML] para o campo "Valores" do visual' color={C.amber}/>
                <Step n="3" text="Formatar → desative título, bordas e fundo → visual fica em tela cheia sem moldura" color={C.amber}/>
                <Step n="4" text="Conecte o slicer de Data à página — o FORMAT(NOW()) dentro do DAX atualiza o marcador AGORA automaticamente" color={C.amber}/>
                <Step n="5" text="Para ajustar altura das barras, altere 'height:calc(100% - 28px)' no CSS da medida DAX" color={C.amber}/>
              </div>
              <InfoBox color={C.charcoal} icon={<Info size={14}/>}>
                <strong>Por que não Colunas Empilhadas ou Deneb?</strong> Colunas Empilhadas exige 6 medidas duplicadas e o eixo Y pode exibir a soma errada. Deneb requer aprender Vega-Lite (JSON spec). O HTML Content já está instalado no projeto e você domina o padrão do <code>capacity-report.html</code> — é a mesma lógica.
              </InfoBox>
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
                <div style={{ color: C.limeGreen, fontWeight: 900, fontSize: "0.88rem" }}>Dashboard V6 pronto para publicação!</div>
              </div>
            )}
          </>
        )}

        {/* ══════ ABA 5: TEMA PBI (.json) ══════ */}
        {tab === "tema" && (
          <>
            <InfoBox color={C.limeGreen} icon={<Zap size={14}/>}>
              O tema PBI (.json) é uma maneira rápida de aplicar a paleta de cores e estilos do Vivo em seu relatório. Ele inclui cores para cartões, tabelas, slicers e mais.
            </InfoBox>

            <Section n={1} title="Baixar o Tema PBI (.json)" icon={<Download size={15}/>} color={C.deepPurple} defaultOpen badge="1 arquivo">
              <InfoBox color={C.deepPurple} icon={<Info size={14}/>}>
                Clique no botão abaixo para baixar o arquivo <strong>vivo-theme.json</strong>. Depois, importe-o no Power BI Desktop para aplicar o tema.
              </InfoBox>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <Step n="1" text="Clique no botão 'Baixar Tema PBI (.json)'" color={C.deepPurple}/>
                <Step n="2" text="Salve o arquivo em seu computador" color={C.deepPurple}/>
                <Step n="3" text="No Power BI Desktop: Arquivo → Importar Tema → selecione o arquivo .json" color={C.deepPurple}/>
                <Step n="4" text="O tema será aplicado automaticamente ao seu relatório" color={C.deepPurple}/>
              </div>
              <div style={{ display: "flex", justifyContent: "center", marginTop: 16 }}>
                <VivoThemeDownload/>
              </div>
            </Section>
          </>
        )}

      </div>
    </div>
  );
}