import { useState } from "react";
import {
  Copy, Check, ChevronRight,
  Code2, Palette, Table2, Zap, BookOpen,
  Download, MousePointer, Settings, Eye, AlertCircle, Layers, Map,
} from "lucide-react";
import { copyToClipboard } from "../utils/copyToClipboard";
import { GuideNavBar } from "./shared/GuideNavBar";
import { VivoThemeDownload } from "./shared/VivoThemeDownload";

/* ── Paleta Vivo oficial (alinhada com V6/V7) ── */
const C = {
  deepPurple:  "#660099",
  purpleChart: "#78009F",
  eggplant:    "#380054",
  hotPink:     "#EB3C7D",
  crimson:     "#CC3D70",
  amber:       "#FFB84C",
  orange:      "#FF9900",
  sage:        "#B2D682",
  limeGreen:   "#82D400",
  lavender:    "#B675CB",
  charcoal:    "#595959",
  midnight:    "#1E0A40",
};

/* ── Copy button ── */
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

/* ── Code block ── */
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

/* ── Section ── */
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

/* ── Info box ── */
function InfoBox({ color, icon, children }: { color: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "12px 14px", borderRadius: 10, backgroundColor: color + "15", border: `1px solid ${color}35` }}>
      <span style={{ color, flexShrink: 0, marginTop: 1 }}>{icon}</span>
      <div style={{ color: "#ddd", fontSize: "0.78rem", lineHeight: 1.65 }}>{children}</div>
    </div>
  );
}

/* ── Step pill ── */
function StepPill({ n, text, color }: { n: string; text: string; color?: string }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
      <span style={{ width: 20, height: 20, borderRadius: "50%", backgroundColor: color || C.purpleChart, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: "0.6rem", fontWeight: 800, flexShrink: 0, marginTop: 1 }}>{n}</span>
      <p style={{ color: "#ddd", fontSize: "0.78rem", lineHeight: 1.55, margin: 0 }}>{text}</p>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   DAX — escala 6 níveis Vivo
══════════════════════════════════════════════════════ */
const DAX_COR_CELULA = `// ─────────────────────────────────────────────
// MEDIDA: Cor dinâmica — 6 níveis Vivo Oficial
// Aplique em: Formatação Condicional → Cor da fonte
//             ou Cor do plano de fundo
// ─────────────────────────────────────────────
[Cor Ocupação] =
VAR _v = SELECTEDVALUE(fTabela[TaxaOcupacao])
RETURN
    SWITCH(
        TRUE(),
        ISBLANK(_v),  "#A6A6A6",   // sem dado  → cinza
        _v  = 0,      "#82D400",   // 0%         → Lime (Livre)
        _v <= 40,     "#B2D682",   // 1–40%      → Sage (Baixa)
        _v <= 60,     "#FFB84C",   // 41–60%     → Amber (Moderada)
        _v <= 80,     "#FF9900",   // 61–80%     → Orange (Ideal)
        _v < 100,     "#EB3C7D",   // 81–99%     → HotPink (Atenção)
                      "#CC3D70"    // ≥ 100%     → Crimson (Crítico)
    )`;

const DAX_COR_LINHA = `// ─────────────────────────────────────────────
// MEDIDA: Cor de fundo da linha crítica
// Aplique em: Formatação Condicional → Cor do plano
//             de fundo da coluna "Intervalo"
// ─────────────────────────────────────────────
[Cor Linha Crítica] =
VAR _media = AVERAGE(fTabela[TaxaOcupacao])
RETURN
    SWITCH(
        TRUE(),
        _media >= 100, "#FFE8F0",   // Crítico    → rosa escuro
        _media >= 80,  "#FFF0F5",   // Atenção    → rosa suave
        "#FFFFFF"                    // normal     → branco
    )`;

const DAX_ICONE = `// ─────────────────────────────────────────────
// MEDIDA: Ícone de status textual (6 níveis)
// ─────────────────────────────────────────────
[Ícone Status] =
VAR _v = SELECTEDVALUE(fTabela[TaxaOcupacao])
RETURN
    SWITCH(
        TRUE(),
        ISBLANK(_v), "—",
        _v  = 0,     "● Livre",
        _v <= 40,    "◔ Baixa",
        _v <= 60,    "◑ Moderada",
        _v <= 80,    "◕ Ideal",
        _v < 100,    "▲ Atenção",
                     "■ Crítico"
    )`;

const DAX_BARRA = `// ─────────────────────────────────────────────
// MEDIDA: Barra Unicode (▓▓▓░░ — sem HTML)
// ─────────────────────────────────────────────
[Barra Ocupação] =
VAR _v    = SELECTEDVALUE(fTabela[TaxaOcupacao])
VAR _fill = ROUND(MIN(_v, 100) / 10, 0)
VAR _empty = 10 - _fill
RETURN
    IF(
        NOT ISBLANK(_v),
        REPT("█", _fill) & REPT("░", _empty) & " " & FORMAT(_v,"0") & "%",
        "—"
    )`;

const HTML_MEDIDA_COMPLETA = `// ─────────────────────────────────────────────────────────
// MEDIDA HTML: Tabela completa — paleta 6 níveis Vivo
// Visual: HTML Content (AppSource — gratuito, Pitch)
// ─────────────────────────────────────────────────────────
[Tabela HTML Dinâmica] =

VAR _ocpTotal  = [% Ocp Total]

VAR _cor =
    SWITCH(
        TRUE(),
        ISBLANK(_ocpTotal), "#A6A6A6",
        _ocpTotal  = 0,     "#82D400",
        _ocpTotal <= 40,    "#B2D682",
        _ocpTotal <= 60,    "#FFB84C",
        _ocpTotal <= 80,    "#FF9900",
        _ocpTotal < 100,    "#EB3C7D",
                            "#CC3D70"
    )

VAR _isCritico = _ocpTotal >= 80
VAR _classeRow = IF(_isCritico, "critico", "normal")

VAR _css = "
<style>
  * { box-sizing: border-box; font-family: 'Segoe UI', sans-serif; }
  body { margin: 0; background: #F5F4F8; }
  table  { border-collapse: collapse; width: 100%; font-size: 12px; }
  thead tr { background: #380054; }
  thead th {
    padding: 9px 12px; text-align: center;
    color: #B675CB; font-size: 10px;
    text-transform: uppercase; letter-spacing: .6px;
  }
  thead th.col-intervalo { text-align: left; border-right: 2px solid #660099; }
  tbody tr          { background: #fff; border-bottom: 1px solid #EBE6F4; }
  tbody tr.critico  { background: #FFF0F5 !important;
                      border-left: 3px solid #EB3C7D; }
  tbody tr.normal   { border-left: 3px solid transparent; }
  td { padding: 5px 10px; text-align: center; }
  td.col-intervalo  {
    text-align: left; font-weight: 700;
    color: #380054; font-family: monospace;
    border-right: 2px solid #EBE6F4;
  }
  .ocp-val  { font-weight: 700; font-size: 13px; }
  .bar-wrap { height: 4px; border-radius: 99px;
              background: #eee; width: 48px;
              margin: 3px auto 0; overflow: hidden; }
  .bar-fill { height: 100%; border-radius: 99px; }
  .dot { width: 7px; height: 7px; border-radius: 50%;
         display: inline-block; margin-right: 5px; }
  .badge-critico {
    background: #EB3C7D; color: #fff;
    font-size: 8px; font-weight: 800;
    padding: 1px 5px; border-radius: 4px; margin-left: 5px;
  }
</style>"

VAR _thead = "
<thead><tr>
  <th class='col-intervalo'>INTERVALO</th>
  <th>157634</th><th>98499</th><th>92099</th>
  <th>113004</th><th>65078</th><th>153546</th>
  <th class='col-summary'>% Ocp Total</th>
  <th>% Abn</th><th>TMA</th><th>TME</th>
</tr></thead>"

VAR _intervalo = SELECTEDVALUE(fTabela[Intervalo])
VAR _pct       = FORMAT(_ocpTotal, "0.0")
VAR _barW      = FORMAT(MIN(_ocpTotal, 100), "0")

VAR _linha = "
<tr class='" & _classeRow & "'>
  <td class='col-intervalo'>
    <span class='dot' style='background:" & _cor & "'></span>"
    & _intervalo
    & IF(_isCritico, "<span class='badge-critico'>CRÍTICO</span>", "")
    & "
  </td>
  <td class='col-summary'>
    <span class='ocp-val' style='color:" & _cor & "'>" & _pct & "%</span>
    <div class='bar-wrap'>
      <div class='bar-fill' style='width:" & _barW & "%;background:" & _cor & "'></div>
    </div>
  </td>
</tr>"

RETURN _css & "<table>" & _thead & "<tbody>" & _linha & "</tbody></table>"`;

const HTML_LEGENDA = `<!-- Legenda 6 níveis Vivo — cole em um visual HTML separado -->
<style>
  body { font-family:'Segoe UI',sans-serif; margin:0; padding:8px 12px; background:#F5F4F8; }
  .legend { display:flex; flex-wrap:wrap; gap:10px; align-items:center; }
  .item   { display:flex; align-items:center; gap:6px; font-size:11px; color:#595959; }
  .dot    { width:10px; height:10px; border-radius:50%; flex-shrink:0; }
</style>
<div class="legend">
  <div class="item"><div class="dot" style="background:#82D400"></div> 0% — Livre</div>
  <div class="item"><div class="dot" style="background:#B2D682"></div> 1–40% — Baixa</div>
  <div class="item"><div class="dot" style="background:#FFB84C"></div> 41–60% — Moderada</div>
  <div class="item"><div class="dot" style="background:#FF9900"></div> 61–80% — Ideal</div>
  <div class="item"><div class="dot" style="background:#EB3C7D"></div> 81–99% — Atenção</div>
  <div class="item"><div class="dot" style="background:#CC3D70"></div> ≥100% — Crítico</div>
</div>`;

/* ── Escala 6 níveis Vivo ── */
const colorScale = [
  { range: "0%",      color: "#82D400", label: "Lime — Livre"      },
  { range: "1–40%",   color: "#B2D682", label: "Sage — Baixa"      },
  { range: "41–60%",  color: "#FFB84C", label: "Amber — Moderada"  },
  { range: "61–80%",  color: "#FF9900", label: "Orange — Ideal"    },
  { range: "81–99%",  color: "#EB3C7D", label: "HotPink — Atenção" },
  { range: "≥ 100%",  color: "#CC3D70", label: "Crimson — Crítico" },
];

const simRows = [
  { interval: "10:30", ocp: 18.7, abn: "0.0%", tma: "00:12" },
  { interval: "11:15", ocp: 40.0, abn: null,    tma: null    },
  { interval: "12:30", ocp: 72.3, abn: null,    tma: null    },
  { interval: "12:45", ocp: 85.0, abn: "0.0%",  tma: "00:02" },
  { interval: "13:30", ocp: 103,  abn: "4.5%",  tma: "00:54" },
];

function simColor(v: number) {
  if (v === 0)   return "#82D400";
  if (v <= 40)   return "#B2D682";
  if (v <= 60)   return "#FFB84C";
  if (v <= 80)   return "#FF9900";
  if (v < 100)   return "#EB3C7D";
  return "#CC3D70";
}

type Tab = "guia" | "preview" | "cores" | "tema";

export function PowerBIGuide({ onNavigate }: { onNavigate?: (v: string) => void }) {
  const [tab, setTab] = useState<Tab>("guia");

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#080318", fontFamily: "Segoe UI, Arial, sans-serif" }}>

      {/* ── Header — padrão V6/V7 ── */}
      <div style={{ background: `linear-gradient(135deg, ${C.midnight}, ${C.eggplant} 55%, ${C.purpleChart}80)`, borderBottom: `2px solid ${C.deepPurple}` }}>
        <div style={{ maxWidth: 980, margin: "0 auto", padding: "20px 24px 0" }}>

          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, flexWrap: "wrap" as const, marginBottom: 16 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 6 }}>
                <BookOpen size={13} color={C.lavender}/>
                <span style={{ color: C.lavender, fontSize: "0.63rem", fontWeight: 700, textTransform: "uppercase" as const, letterSpacing: "0.1em" }}>
                  Guia de Implementação · Power BI
                </span>
              </div>
              <h1 style={{ color: "#fff", fontWeight: 800, fontSize: "1.5rem", lineHeight: 1.2, letterSpacing: "-0.3px", margin: 0 }}>
                Visão Detalhada v4<br/>
                <span style={{ color: C.lavender }}>Intervalos por CN · HTML + DAX · 6 níveis Vivo</span>
              </h1>
              <p style={{ color: "#888", fontSize: "0.78rem", lineHeight: 1.5, margin: "6px 0 0" }}>
                Tabela 15min × loja · cores dinâmicas · paleta oficial Vivo
              </p>
              <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" as const }}>
                {[
                  { label: "🔍 V4 Detalhado — este guia", color: C.lavender  },
                  { label: "288 lojas · 12 CNs",           color: C.deepPurple },
                  { label: "Escala 6 níveis Vivo",         color: C.hotPink   },
                ].map(p => (
                  <span key={p.label} style={{ padding: "3px 10px", borderRadius: 99, backgroundColor: p.color + "25", border: `1px solid ${p.color}50`, color: p.color, fontSize: "0.7rem", fontWeight: 700 }}>
                    {p.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Paleta strip */}
            <div style={{ flexShrink: 0 }}>
              <p style={{ color: "#555", fontSize: "0.58rem", fontWeight: 700, textTransform: "uppercase" as const, letterSpacing: "0.07em", marginBottom: 6 }}>
                Escala 6 níveis Vivo
              </p>
              <div style={{ display: "flex", borderRadius: 8, overflow: "hidden", border: "1px solid rgba(255,255,255,.15)" }}>
                {colorScale.map(c => (
                  <div key={c.range} title={`${c.range} → ${c.label}`} style={{ width: 42, height: 38, backgroundColor: c.color, display: "flex", alignItems: "flex-end", padding: "2px 5px" }}>
                    <span style={{ color: "rgba(255,255,255,.75)", fontSize: "0.46rem", fontWeight: 800, lineHeight: 1 }}>{c.range}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 3 }}>
                <span style={{ color: "#555", fontSize: "0.54rem" }}>Livre</span>
                <span style={{ color: "#555", fontSize: "0.54rem" }}>Crítico</span>
              </div>
            </div>
          </div>

          {/* GuideNavBar */}
          {onNavigate && (
            <GuideNavBar current="guide" onNavigate={v => onNavigate(v)}/>
          )}

          {/* Tabs */}
          <div style={{ display: "flex", gap: 2, borderBottom: "1px solid #ffffff10", marginTop: 12 }}>
            {([
              { key: "guia",    label: "Passo a Passo",    icon: <BookOpen size={12}/> },
              { key: "preview", label: "Preview Simulado", icon: <Eye size={12}/> },
              { key: "cores",   label: "Escala de Cores",  icon: <Palette size={12}/> },
              { key: "tema",    label: "Tema PBI (.json)",  icon: <Download size={12}/> },
            ] as { key: Tab; label: string; icon: React.ReactNode }[]).map(t => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                style={{
                  display: "flex", alignItems: "center", gap: 6,
                  padding: "10px 14px", backgroundColor: "transparent",
                  border: "none", cursor: "pointer",
                  color: tab === t.key ? C.lavender : "#555",
                  fontWeight: 700, fontSize: "0.75rem",
                  borderBottom: tab === t.key ? `2px solid ${C.deepPurple}` : "2px solid transparent",
                  marginBottom: -1,
                }}
              >
                {t.icon} {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ─── Content ─── */}
      <div style={{ maxWidth: 980, margin: "0 auto", padding: "20px 24px", display: "flex", flexDirection: "column", gap: 10 }}>

        {/* ══════ GUIA ══════ */}
        {tab === "guia" && (
          <>
            {/* Ecosystem context */}
            <div style={{ padding: "14px 16px", borderRadius: 12, backgroundColor: C.deepPurple + "15", border: `1px solid ${C.deepPurple}35`, display: "flex", alignItems: "flex-start", gap: 12 }}>
              <Map size={16} color={C.lavender} style={{ flexShrink: 0, marginTop: 2 }}/>
              <div>
                <p style={{ margin: "0 0 4px", color: C.lavender, fontWeight: 800, fontSize: "0.78rem" }}>
                  Onde o V4 se encaixa no ecossistema
                </p>
                <p style={{ margin: 0, color: "#aaa", fontSize: "0.73rem", lineHeight: 1.6 }}>
                  <strong style={{ color: "#ddd" }}>V4 Detalhado</strong> é a camada operacional granular — mostra cada intervalo de 15min × cada loja (CN). Use em conjunto com o{" "}
                  <strong style={{ color: "#ddd" }}>V6 Executivo</strong> (visão em tempo real para diretores) e o{" "}
                  <strong style={{ color: "#ddd" }}>V7 Gestão</strong> (acompanhamento mensal com forecast) para cobrir todas as necessidades de análise.
                </p>
                <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" as const }}>
                  {[
                    { icon: "🔍", label: "V4 Detalhado", desc: "Granular · 15min × CN",    active: true  },
                    { icon: "⚡", label: "V6 Executivo", desc: "Real-time · Diretores",     active: false },
                    { icon: "📋", label: "V7 Gestão",    desc: "Mensal · Forecast · Times", active: false },
                  ].map(v => (
                    <div key={v.label} style={{ display: "flex", alignItems: "center", gap: 7, padding: "6px 11px", borderRadius: 8, backgroundColor: v.active ? C.deepPurple + "35" : "rgba(255,255,255,.05)", border: `1px solid ${v.active ? C.deepPurple : "rgba(255,255,255,.1)"}` }}>
                      <span style={{ fontSize: "1rem" }}>{v.icon}</span>
                      <div>
                        <p style={{ margin: 0, color: v.active ? "#fff" : "rgba(255,255,255,.5)", fontSize: "0.65rem", fontWeight: 800 }}>{v.label} {v.active && "★"}</p>
                        <p style={{ margin: 0, color: "rgba(255,255,255,.3)", fontSize: "0.55rem" }}>{v.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 1 */}
            <Section n={1} title="Instale o visual HTML Content (AppSource)" icon={<Download size={15}/>} color={C.lavender} defaultOpen>
              <InfoBox color={C.amber} icon={<Zap size={14}/>}>
                O visual <strong>HTML Content</strong> (publicado por Pitch) permite renderizar HTML/CSS puro dentro do Power BI. É gratuito e está disponível no AppSource.
              </InfoBox>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <StepPill n="1" text="No Power BI Desktop → Inserir → Mais visuais → AppSource" color={C.lavender}/>
                <StepPill n="2" text='Pesquise por "HTML Content" e clique em Adicionar' color={C.lavender}/>
                <StepPill n="3" text="O visual aparecerá no painel de Visualizações com ícone <HTML>" color={C.lavender}/>
                <StepPill n="4" text="Arraste-o para a tela e redimensione conforme o layout do dashboard" color={C.lavender}/>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap" as const, gap: 8, marginTop: 4 }}>
                {["HTML Content · Pitch", "HTML Viewer · Santhosh", "Deneb (Vega-Lite) · avançado"].map(v => (
                  <span key={v} style={{ padding: "4px 12px", borderRadius: 7, backgroundColor: C.deepPurple + "35", border: `1px solid ${C.deepPurple}60`, color: C.lavender, fontSize: "0.73rem", fontWeight: 600 }}>
                    📦 {v}
                  </span>
                ))}
              </div>
            </Section>

            {/* Step 2 */}
            <Section n={2} title="Medidas DAX — escala 6 níveis Vivo oficial" icon={<Code2 size={15}/>} color={C.deepPurple} defaultOpen badge="Paleta Vivo">
              <InfoBox color={C.deepPurple} icon={<AlertCircle size={14}/>}>
                Estas medidas retornam o <strong>hex correto</strong> para cada nível de ocupação usando a{" "}
                <strong>escala oficial Vivo de 6 níveis</strong>. Aplique via Formatação Condicional → Campo de valor.
              </InfoBox>
              <CodeBlock code={DAX_COR_CELULA} lang="dax" title="[Cor Ocupação] — 6 níveis Vivo" />
              <CodeBlock code={DAX_COR_LINHA}  lang="dax" title="[Cor Linha Crítica] — fundo rosé para atenção e crítico" />
              <CodeBlock code={DAX_ICONE}      lang="dax" title="[Ícone Status] — rótulo textual por nível" />
            </Section>

            {/* Step 3 */}
            <Section n={3} title="Formatação Condicional na tabela nativa" icon={<Settings size={15}/>} color={C.amber}>
              <InfoBox color={C.amber} icon={<MousePointer size={14}/>}>
                Se você usa a <strong>Tabela nativa</strong> do Power BI (sem o HTML visual), siga estes passos para colorir as células com as medidas acima.
              </InfoBox>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <StepPill n="1" text="Clique com o botão direito na coluna % Ocp → Formatação condicional → Cor da fonte" color={C.amber}/>
                <StepPill n="2" text='Selecione "Campo de valor" e escolha a medida [Cor Ocupação]' color={C.amber}/>
                <StepPill n="3" text="Repita para Cor do plano de fundo com [Cor Linha Crítica] na coluna Intervalo" color={C.amber}/>
                <StepPill n="4" text="Para barra de progresso: adicione [Barra Ocupação] como coluna extra" color={C.amber}/>
              </div>
              <CodeBlock code={DAX_BARRA} lang="dax" title="[Barra Ocupação] — barra Unicode opcional (▓▓▓░░)"/>
              {/* tabela de mapeamento */}
              <div style={{ borderRadius: 10, overflow: "hidden", border: "1px solid rgba(255,255,255,.12)" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.72rem" }}>
                  <thead>
                    <tr style={{ backgroundColor: "rgba(255,255,255,.08)" }}>
                      {["Nível", "Faixa", "Cor Hex", "Swatch", "Rótulo"].map(h => (
                        <th key={h} style={{ padding: "8px 12px", color: C.lavender, fontWeight: 700, textAlign: "left" as const, borderBottom: "1px solid rgba(255,255,255,.1)" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {colorScale.map((c, i) => (
                      <tr key={c.range} style={{ borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                        <td style={{ padding: "7px 12px", color: "#888", fontWeight: 700, fontSize: "0.65rem" }}>Nível {i + 1}</td>
                        <td style={{ padding: "7px 12px", color: "#eee", fontFamily: "monospace", fontWeight: 600 }}>{c.range}</td>
                        <td style={{ padding: "7px 12px", color: c.color, fontFamily: "monospace", fontWeight: 700 }}>{c.color}</td>
                        <td style={{ padding: "7px 12px" }}>
                          <div style={{ width: 32, height: 18, borderRadius: 4, backgroundColor: c.color, border: "1px solid rgba(255,255,255,.2)" }}/>
                        </td>
                        <td style={{ padding: "7px 12px", color: c.color, fontWeight: 700 }}>{c.label}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Section>

            {/* Step 4 */}
            <Section n={4} title="HTML Visual completo (replica exatamente o dashboard)" icon={<Table2 size={15}/>} color={C.crimson}>
              <InfoBox color={C.crimson} icon={<Layers size={14}/>}>
                Esta abordagem <strong>replica exatamente</strong> o visual do dashboard — barra de progresso nas células, ponto colorido nas linhas críticas, badge CRÍTICO e escala de 6 níveis Vivo. A medida DAX retorna HTML completo.
              </InfoBox>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <StepPill n="1" text="Arraste o visual HTML Content para a tela do Power BI" color={C.crimson}/>
                <StepPill n="2" text="Crie a medida com o código abaixo e ajuste os nomes das colunas do seu modelo" color={C.crimson}/>
                <StepPill n="3" text='Arraste a medida para o campo "HTML" no painel de campos do visual' color={C.crimson}/>
                <StepPill n="4" text="Adicione um segundo visual HTML separado para a legenda de cores no rodapé" color={C.crimson}/>
              </div>
              <CodeBlock code={HTML_MEDIDA_COMPLETA} lang="dax"  title="[Tabela HTML Dinâmica] — cole no editor de medidas"/>
              <CodeBlock code={HTML_LEGENDA}          lang="html" title="Legenda 6 níveis Vivo — visual HTML separado"/>
            </Section>

            {/* Tip */}
            <div style={{ borderRadius: 14, padding: "16px 18px", backgroundColor: C.deepPurple + "15", border: `1px solid ${C.deepPurple}40` }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                <Zap size={18} color={C.amber} style={{ flexShrink: 0, marginTop: 2 }}/>
                <div>
                  <p style={{ color: C.amber, fontWeight: 800, fontSize: "0.85rem", margin: "0 0 8px" }}>Qual abordagem usar?</p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    {[
                      { icon: "🟢", text: "Tabela simples com cores → Formatação Condicional nativa (Passo 3) — mais fácil, sem código" },
                      { icon: "🟡", text: "Tabela com barra de progresso → Medida [Barra Ocupação] com Unicode (Passo 3)" },
                      { icon: "🔴", text: "Dashboard exatamente igual ao protótipo → HTML Content + medida DAX HTML (Passo 4)" },
                    ].map(t => (
                      <div key={t.icon} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                        <span style={{ fontSize: "0.9rem", flexShrink: 0 }}>{t.icon}</span>
                        <p style={{ color: "#ccc", fontSize: "0.78rem", lineHeight: 1.5, margin: 0 }}>{t.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* ══════ PREVIEW ══════ */}
        {tab === "preview" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <p style={{ color: "#666", fontSize: "0.8rem" }}>
              Simulação de como o HTML visual aparecerá no Power BI com a escala de 6 níveis Vivo.
            </p>
            <div style={{ borderRadius: 16, overflow: "hidden", border: "1px solid rgba(255,255,255,.15)" }}>
              {/* window chrome */}
              <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 14px", backgroundColor: "#1a1128" }}>
                {["#ff5f57","#febc2e","#28c840"].map(col => (
                  <div key={col} style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: col }}/>
                ))}
                <span style={{ color: "#444", fontSize: "0.68rem", marginLeft: 8 }}>Power BI Desktop — Visual HTML Content</span>
              </div>
              {/* canvas */}
              <div style={{ backgroundColor: "#F5F4F8", padding: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 14px", borderRadius: 10, marginBottom: 12, background: "linear-gradient(135deg, #380054, #660099 70%, #78009F)" }}>
                  <span style={{ color: "#fff", fontWeight: 700, fontSize: "0.83rem" }}>Capacidade e Atendimento por Intervalo</span>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginLeft: "auto", flexWrap: "wrap" as const }}>
                    {colorScale.map(c => (
                      <div key={c.range} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                        <div style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: c.color }}/>
                        <span style={{ color: "rgba(255,255,255,.6)", fontSize: "0.58rem" }}>{c.range}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ borderRadius: 10, overflow: "hidden", border: "1px solid #EBE6F4" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.78rem" }}>
                    <thead>
                      <tr style={{ backgroundColor: "#380054" }}>
                        {["INTERVALO", "157634", "98499", "92099", "113004", "% Ocp Total", "% Abn", "TMA"].map(h => (
                          <th key={h} style={{ padding: "7px 10px", color: "#B675CB", fontSize: "0.62rem", fontWeight: 800, textAlign: "center" as const, letterSpacing: "0.04em" }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {simRows.map(row => {
                        const col = simColor(row.ocp);
                        const isCrit = row.ocp >= 80;
                        return (
                          <tr key={row.interval} style={{ backgroundColor: isCrit ? "#FFF0F5" : "#fff", borderBottom: "1px solid #EBE6F4", borderLeft: `3px solid ${isCrit ? col : "transparent"}` }}>
                            <td style={{ padding: "6px 10px", fontWeight: 700, color: "#380054", fontFamily: "monospace", fontSize: "0.72rem" }}>
                              {isCrit && <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", backgroundColor: col, marginRight: 5, verticalAlign: "middle" }}/>}
                              {row.interval}
                              {row.ocp >= 100 && <span style={{ marginLeft: 5, padding: "1px 4px", borderRadius: 3, backgroundColor: "#EB3C7D", color: "#fff", fontSize: "0.55rem", fontWeight: 800 }}>CRÍTICO</span>}
                            </td>
                            {[0,1,2,3].map(i => (
                              <td key={i} style={{ padding: "6px 10px", textAlign: "center" as const }}>
                                <span style={{ color: "#ccc", fontSize: "0.65rem" }}>—</span>
                              </td>
                            ))}
                            <td style={{ padding: "6px 10px", textAlign: "center" as const }}>
                              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
                                <span style={{ color: col, fontWeight: 800, fontSize: "0.78rem" }}>{row.ocp.toFixed(1)}%</span>
                                <div style={{ width: 40, height: 4, borderRadius: 99, backgroundColor: col + "25", overflow: "hidden" }}>
                                  <div style={{ height: "100%", width: `${Math.min(row.ocp, 100)}%`, backgroundColor: col, borderRadius: 99 }}/>
                                </div>
                              </div>
                            </td>
                            <td style={{ padding: "6px 10px", textAlign: "center" as const, color: row.abn ? "#EB3C7D" : "#ccc", fontWeight: 700, fontSize: "0.72rem" }}>{row.abn ?? "—"}</td>
                            <td style={{ padding: "6px 10px", textAlign: "center" as const, color: row.tma ? "#78009F" : "#ccc", fontFamily: "monospace", fontWeight: 700, fontSize: "0.72rem" }}>{row.tma ?? "—"}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ══════ CORES ══════ */}
        {tab === "cores" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ padding: "14px 16px", borderRadius: 12, backgroundColor: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.1)" }}>
              <p style={{ color: C.lavender, fontWeight: 800, fontSize: "0.75rem", margin: "0 0 12px", textTransform: "uppercase" as const, letterSpacing: "0.07em" }}>
                Escala Oficial Vivo · 6 Níveis de Ocupação
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
                {colorScale.map((c, i) => (
                  <div key={c.range} style={{ borderRadius: 10, overflow: "hidden", border: "1px solid rgba(255,255,255,.1)" }}>
                    <div style={{ height: 70, backgroundColor: c.color, display: "flex", alignItems: "flex-end", padding: "6px 10px" }}>
                      <span style={{ color: "rgba(255,255,255,.9)", fontSize: "0.7rem", fontWeight: 700 }}>Nível {i + 1}</span>
                    </div>
                    <div style={{ padding: "8px 10px", backgroundColor: "rgba(255,255,255,.06)" }}>
                      <p style={{ margin: 0, color: "#fff", fontWeight: 800, fontSize: "0.78rem" }}>{c.range}</p>
                      <p style={{ margin: 0, color: c.color, fontFamily: "monospace", fontSize: "0.68rem", fontWeight: 700 }}>{c.color}</p>
                      <p style={{ margin: 0, color: "#888", fontSize: "0.65rem", marginTop: 2 }}>{c.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ══════ TEMA JSON ══════ */}
        {tab === "tema" && (
          <VivoThemeDownload/>
        )}

      </div>
    </div>
  );
}
