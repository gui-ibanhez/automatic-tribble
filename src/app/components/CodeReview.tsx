import { useState } from "react";
import {
  Copy, Check, AlertTriangle, CheckCircle2,
  ArrowRight, Code2, Palette, Zap, Info
} from "lucide-react";
import { copyToClipboard } from "../utils/copyToClipboard";

const C = {
  deepPurple: "#6B1FA2",
  violet:     "#9B59B6",
  eggplant:   "#2A0852",
  crimson:    "#B5154F",
  limeGreen:  "#7DC800",
  amber:      "#FFC107",
  orange:     "#FF8800",
  charcoal:   "#666666",
  lavender:   "#C8A0D8",
  midnight:   "#1E0A40",
  sageGreen:  "#90C88A",
};

function CopyBtn({ text }: { text: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      onClick={() => { copyToClipboard(text); setOk(true); setTimeout(() => setOk(false), 2000); }}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all flex-shrink-0"
      style={{ backgroundColor: ok ? C.limeGreen + "22" : "#ffffff14", border: `1px solid ${ok ? C.limeGreen : "#ffffff25"}`, color: ok ? C.limeGreen : "#ccc", fontSize: "0.68rem", fontWeight: 700 }}
    >
      {ok ? <Check size={11}/> : <Copy size={11}/>}
      {ok ? "Copiado!" : "Copiar"}
    </button>
  );
}

function CodeBlock({ code, title, lang = "dax" }: { code: string; title?: string; lang?: string }) {
  return (
    <div className="rounded-xl overflow-hidden" style={{ border: "1px solid #ffffff18" }}>
      {title && (
        <div className="flex items-center justify-between px-4 py-2.5" style={{ backgroundColor: "#ffffff0e" }}>
          <div className="flex items-center gap-2">
            <Code2 size={12} color={C.lavender}/>
            <span style={{ color: C.lavender, fontSize: "0.7rem", fontWeight: 700 }}>{title}</span>
            <span className="px-2 py-0.5 rounded-full" style={{ backgroundColor: C.violet+"30", color: C.lavender, fontSize: "0.58rem", fontWeight: 700 }}>{lang.toUpperCase()}</span>
          </div>
          <CopyBtn text={code}/>
        </div>
      )}
      <pre style={{ backgroundColor: "#060215", color: "#e0d5f5", fontSize: "0.72rem", lineHeight: 1.8, margin: 0, padding: "16px 18px", fontFamily: "'Fira Code', monospace", whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
        {code}
      </pre>
    </div>
  );
}

// ── Issues found ──────────────────────────────────────────────────────
const issues = [
  {
    id: 1,
    type: "error",
    title: "Lógica de cores invertida",
    where: "Linhas 99–103 e 137–142 (VAR TotalCor e VAR CorOcup)",
    current: `TotalNum >= 0.90, "oc-blue",   // ❌ 90%+ fica AZUL
TotalNum >= 0.80, "oc-green",  // ❌ 80%+ fica VERDE
TotalNum >= 0.70, "oc-yellow", // ❌ 70% amarelo (threshold errado)
TotalNum >= 0.50, "oc-orange", // ❌ 50% laranja (threshold errado)
"oc-red"                       // ❌ padrão fica vermelho (inclusive 0%)`,
    fix: `TotalNum = 0,         "oc-lime",      // ✅ 0%       → Lime Green
TotalNum <= 0.40,     "oc-sage",      // ✅ 1–40%    → Sage Green
TotalNum <= 0.79,     "oc-amber",     // ✅ 41–79%   → Amber
TotalNum <= 0.84,     "oc-orange",    // ✅ 80–84%   → Orange
TotalNum <= 0.89,     "oc-deeporange",// ✅ 85–89%   → Deep Orange
TotalNum <= 0.94,     "oc-crimson",   // ✅ 90–94%   → Crimson
TotalNum <= 0.97,     "oc-darkred",   // ✅ 95–97%   → Dark Red
                      "oc-extreme"    // ✅ 98–100%  → Vermelho Extremo`,
  },
  {
    id: 2,
    type: "error",
    title: "Classes CSS com cores erradas (não usam a paleta)",
    where: "Linhas 68–72 (bloco CSS)",
    current: `.oc-green  { background: #32D296; }  /* ❌ não é da paleta */
.oc-blue   { background: #1E88E5; }  /* ❌ não é da paleta */
.oc-yellow { background: #FFC107; }  /* ✅ ok */
.oc-orange { background: #FB8C00; }  /* ⚠️ parecido, mas diferente */
.oc-red    { background: #E53935; }  /* ❌ não é da paleta */`,
    fix: `.oc-lime       { background: #7DC800; color: #fff; }
.oc-sage       { background: #90C88A; color: #fff; }
.oc-amber      { background: #FFC107; color: #333; }
.oc-orange     { background: #FF8800; color: #fff; }
.oc-deeporange { background: #D84315; color: #fff; }
.oc-crimson    { background: #B5154F; color: #fff; }
.oc-darkred    { background: #8B0000; color: #fff; }
.oc-extreme    { background: #4A0000; color: #fff; }`,
  },
  {
    id: 3,
    type: "warning",
    title: "Falta destaque de linha crítica (tr.critico)",
    where: "CSS e VAR Linha (linha 116)",
    current: `/* CSS atual — sem estilo de linha crítica */
tr { background: #ffffff; }

/* Linha HTML atual — sem indicador */
"<tr><td><b>" & Horario & "</b></td>"`,
    fix: `/* CSS novo */
tr.critico { background: #FFF0F3 !important; border-left: 3px solid #B5154F; }
tr.normal  { border-left: 3px solid transparent; }

/* Linha HTML nova — com dot vermelho e badge */
VAR IsCritico = TotalNum >= 0.80
VAR ClasseLinha = IF(IsCritico, "critico", "normal")
VAR DotCor = IF(IsCritico, "#B5154F", "transparent")

"<tr class='" & ClasseLinha & "'>" &
"<td><span style='display:inline-block;width:7px;height:7px;" &
"border-radius:50%;background:" & DotCor & ";margin-right:5px'></span>" &
"<b>" & Horario & "</b>" &
IF(IsCritico,"<span style='background:#B5154F;color:#fff;font-size:9px;" &
"padding:1px 4px;border-radius:3px;margin-left:4px'>CRÍTICO</span>","") &
"</td>"`,
  },
  {
    id: 4,
    type: "info",
    title: "Cor do texto das células não acompanha a barra",
    where: "VAR ValorTxt / linhas de retorno de célula",
    current: `/* O texto só mostra o valor, sem cor */
VAR ValorTxt = FORMAT(ValorNum, "0%")
RETURN "<td>" & ValorTxt & "<br>..."`,
    fix: `/* Adicionar style de cor no span do texto */
VAR ValorTxt = FORMAT(ValorNum, "0%")
VAR CorTexto = /* mesma lógica de CorOcup */

RETURN "<td>" &
  "<span style='color:" & CorTexto & ";font-weight:700'>" & ValorTxt & "</span>" &
  "<br><div class='bar-container'>..."`,
  },
];

const issueColors = {
  error:   { bg: "#B5154F15", border: "#B5154F40", icon: <AlertTriangle size={14}/>, color: "#B5154F", label: "Corrigir" },
  warning: { bg: "#FF880015", border: "#FF880040", icon: <AlertTriangle size={14}/>, color: "#FF8800", label: "Melhorar" },
  info:    { bg: "#9B59B615", border: "#9B59B640", icon: <Info size={14}/>,           color: "#9B59B6", label: "Opcional" },
};

// ── Full corrected DAX ────────────────────────────────────────────────
const CORRECTED_DAX = `Tabela_HTML = 
VAR Matriculas =
    VALUES('f_fte_equipe_intervalo'[matricula])

/* -----------------------------------------
   INTERVALOS
----------------------------------------- */
VAR Intervalos =
    FILTER(
        VALUES('dim_intervalo'[time]),
        NOT ISBLANK(
            CALCULATE(
                [% taxa_ocupação_matriz],
                REMOVEFILTERS('f_fte_equipe_intervalo'[matricula])
            )
        )
        ||
        NOT ISBLANK(
            CALCULATE(
                [% abn matriz],
                REMOVEFILTERS('f_fte_equipe_intervalo'[matricula])
            )
        )
    )

/* -----------------------------------------
   CSS — PALETA CORRIGIDA + LINHA CRÍTICA
----------------------------------------- */
VAR CSS =
"
<style>
table {
    font-family: 'Segoe UI', Arial, sans-serif;
    font-size: 11px;
    border-collapse: collapse;
    width: 100%;
}
th {
    background: #2A0852;
    color: #C8A0D8;
    padding: 8px 4px;
    text-align: center;
    font-weight: 700;
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: .4px;
    border-bottom: 2px solid #6B1FA2;
}
th.col-intervalo { text-align: left; padding-left: 10px; }

td {
    padding: 4px 3px;
    text-align: center;
    border-bottom: 1px solid #F5F0FA;
}
td.col-intervalo {
    text-align: left;
    padding-left: 8px;
    font-weight: 700;
    color: #2A0852;
    font-family: monospace;
    border-right: 2px solid #EDE8F5;
    white-space: nowrap;
}

/* Linha normal x crítica */
tr.normal  { background: #ffffff; border-left: 3px solid transparent; }
tr.critico { background: #FFF0F3; border-left: 3px solid #B5154F; }

/* Dot indicador no intervalo */
.dot {
    display: inline-block;
    width: 7px; height: 7px;
    border-radius: 50%;
    margin-right: 5px;
    vertical-align: middle;
}

/* Badge crítico */
.badge-critico {
    background: #B5154F; color: #fff;
    font-size: 8px; font-weight: 800;
    padding: 1px 4px; border-radius: 3px;
    margin-left: 4px; vertical-align: middle;
}

/* Barra de progresso */
.bar-container {
    width: 100%;
    height: 5px;
    background: #eeeeee;
    border-radius: 4px;
    margin-top: 2px;
    overflow: hidden;
}
.bar { height: 100%; border-radius: 4px; }

/* ── PALETA DE CORES CORRIGIDA ───────────── */
/* 0%       → Lime Green  */
.oc-lime       { background: #7DC800; }
/* 1–40%    → Sage Green  */
.oc-sage       { background: #90C88A; }
/* 41–79%   → Amber       */
.oc-amber      { background: #FFC107; }
/* 80–84%   → Orange      */
.oc-orange     { background: #FF8800; }
/* 85–89%   → Deep Orange */
.oc-deeporange { background: #D84315; }
/* 90–94%   → Crimson     */
.oc-crimson    { background: #B5154F; }
/* 95–97%   → Dark Red    */
.oc-darkred    { background: #8B0000; }
/* 98–100%  → Extremo     */
.oc-extreme    { background: #4A0000; }

/* Texto colorido nas células */
.txt-lime       { color: #7DC800; font-weight: 700; }
.txt-sage       { color: #4a7a45; font-weight: 700; }
.txt-amber      { color: #a07800; font-weight: 700; }
.txt-orange     { color: #FF8800; font-weight: 700; }
.txt-deeporange { color: #D84315; font-weight: 700; }
.txt-crimson    { color: #B5154F; font-weight: 700; }
.txt-darkred    { color: #8B0000; font-weight: 700; }
.txt-extreme    { color: #4A0000; font-weight: 700; }

.side-total { font-weight: 700; border-left: 2px solid #EDE8F5; }
.side-abn   { font-weight: 600; color: #666; }
</style>
"

/* -----------------------------------------
   CORPO
----------------------------------------- */
VAR Corpo =
    CONCATENATEX(
        Intervalos,
        VAR Horario = [time]

        /* TOTAL OCUPAÇÃO */
        VAR TotalNum =
            CALCULATE(
                [% taxa_ocupação_matriz],
                REMOVEFILTERS('f_fte_equipe_intervalo'[matricula]),
                'dim_intervalo'[time] = Horario
            )

        /* ── COR CORRIGIDA — escala progressiva ── */
        VAR TotalCor =
            SWITCH(
                TRUE(),
                TotalNum = 0,        "oc-lime",
                TotalNum <= 0.40,    "oc-sage",
                TotalNum <= 0.79,    "oc-amber",
                TotalNum <= 0.84,    "oc-orange",
                TotalNum <= 0.89,    "oc-deeporange",
                TotalNum <= 0.94,    "oc-crimson",
                TotalNum <= 0.97,    "oc-darkred",
                                     "oc-extreme"
            )
        VAR TotalTxtCor =
            SUBSTITUTE(TotalCor, "oc-", "txt-")

        /* % ABN */
        VAR AbnNum =
            CALCULATE(
                [% abn matriz],
                REMOVEFILTERS('f_fte_equipe_intervalo'[matricula]),
                'dim_intervalo'[time] = Horario
            )

        /* ── DESTAQUE DE LINHA CRÍTICA ── */
        VAR IsCritico  = TotalNum >= 0.80
        VAR ClasseLinha = IF(IsCritico, "critico", "normal")
        VAR DotCor      = IF(IsCritico, "#B5154F", "transparent")

        /* Linha HTML */
        VAR Linha =
            "<tr class='" & ClasseLinha & "'>" &

            /* Coluna Intervalo com dot + badge */
            "<td class='col-intervalo'>" &
                "<span class='dot' style='background:" & DotCor & "'></span>" &
                "<b>" & Horario & "</b>" &
                IF(IsCritico,
                    "<span class='badge-critico'>CRÍTICO</span>",
                    ""
                ) &
            "</td>" &

            /* Colunas Matrículas */
            CONCATENATEX(
                Matriculas,
                VAR Mat = [matricula]

                VAR ValorNum =
                    CALCULATE(
                        [% taxa_ocupação_matriz],
                        'f_fte_equipe_intervalo'[matricula] = Mat,
                        'dim_intervalo'[time] = Horario
                    )

                VAR ValorTxt = FORMAT(ValorNum, "0%")

                /* ── COR CORRIGIDA ── */
                VAR CorOcup =
                    SWITCH(
                        TRUE(),
                        ISBLANK(ValorNum),   "",
                        ValorNum = 0,        "oc-lime",
                        ValorNum <= 0.40,    "oc-sage",
                        ValorNum <= 0.79,    "oc-amber",
                        ValorNum <= 0.84,    "oc-orange",
                        ValorNum <= 0.89,    "oc-deeporange",
                        ValorNum <= 0.94,    "oc-crimson",
                        ValorNum <= 0.97,    "oc-darkred",
                                             "oc-extreme"
                    )
                VAR CorTxt = SUBSTITUTE(CorOcup, "oc-", "txt-")

                RETURN
                    IF(
                        ISBLANK(ValorNum),
                        "<td></td>",
                        "<td>" &
                            "<span class='" & CorTxt & "'>" & ValorTxt & "</span><br>" &
                            "<div class='bar-container'>" &
                                "<div class='bar " & CorOcup & "' style='width:" &
                                    FORMAT(ValorNum * 100, "0") & "%'></div>" &
                            "</div>" &
                        "</td>"
                    ),
                ""
            )

            /* Total Ocupação */
            & "<td class='side-total'>" &
                "<span class='" & TotalTxtCor & "'>" &
                    FORMAT(TotalNum, "0.0%") &
                "</span><br>" &
                "<div class='bar-container'>" &
                    "<div class='bar " & TotalCor & "' style='width:" &
                        FORMAT(TotalNum * 100, "0") & "%'></div>" &
                "</div>" &
            "</td>"

            /* % ABN */
            & "<td class='side-abn'>" &
                FORMAT(AbnNum, "0.0%") &
            "</td>"

            /* OFE */
            & "<td>" &
                FORMAT(
                    CALCULATE([ofe], 'dim_intervalo'[time] = Horario),
                    "0"
                ) &
            "</td>"

            /* TMA */
            & "<td>" &
                FORMAT(
                    CALCULATE([tma (hh:mm)], 'dim_intervalo'[time] = Horario),
                    "00\\:00"
                ) &
            "</td>"

            /* TME */
            & "<td>" &
                FORMAT(
                    CALCULATE([tme (hh:mm)], 'dim_intervalo'[time] = Horario),
                    "00\\:00"
                ) &
            "</td></tr>",
        ""
    )

/* -----------------------------------------
   CABEÇALHO
----------------------------------------- */
VAR Cabecalho =
"
<tr>
    <th class='col-intervalo'>Intervalo</th>" &
    CONCATENATEX(Matriculas, "<th>" & [matricula] & "</th>", "") &
"
    <th>% Ocp Total</th>
    <th>% Abn</th>
    <th>Ofe</th>
    <th>TMA</th>
    <th>TME</th>
</tr>
"

/* -----------------------------------------
   RETORNO FINAL
----------------------------------------- */
RETURN
CSS & "<table>" & Cabecalho & Corpo & "</table>"`;

// ── Diff view of color scale ──────────────────────────────────────────
const colorsBefore = [
  { range: "≥ 90%", class: "oc-blue",   hex: "#1E88E5", label: "Azul",          textColor: "#fff" },
  { range: "≥ 80%", class: "oc-green",  hex: "#32D296", label: "Verde turquesa", textColor: "#fff" },
  { range: "≥ 70%", class: "oc-yellow", hex: "#FFC107", label: "Amarelo",        textColor: "#333" },
  { range: "≥ 50%", class: "oc-orange", hex: "#FB8C00", label: "Laranja",        textColor: "#fff" },
  { range: "demais",class: "oc-red",    hex: "#E53935", label: "Vermelho",       textColor: "#fff" },
];

const colorsAfter = [
  { range: "= 0%",    class: "oc-lime",       hex: "#7DC800", label: "Lime Green",   textColor: "#fff" },
  { range: "1–40%",   class: "oc-sage",       hex: "#90C88A", label: "Sage Green",   textColor: "#fff" },
  { range: "41–79%",  class: "oc-amber",      hex: "#FFC107", label: "Amber",        textColor: "#333" },
  { range: "80–84%",  class: "oc-orange",     hex: "#FF8800", label: "Orange",       textColor: "#fff" },
  { range: "85–89%",  class: "oc-deeporange", hex: "#D84315", label: "Deep Orange",  textColor: "#fff" },
  { range: "90–94%",  class: "oc-crimson",    hex: "#B5154F", label: "Crimson",      textColor: "#fff" },
  { range: "95–97%",  class: "oc-darkred",    hex: "#8B0000", label: "Dark Red",     textColor: "#fff" },
  { range: "98–100%", class: "oc-extreme",    hex: "#4A0000", label: "Extremo",      textColor: "#fff" },
];

type Tab = "analise" | "codigo";

export function CodeReview() {
  const [tab, setTab] = useState<Tab>("analise");

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#080318" }}>

      {/* Header */}
      <div style={{ background: `linear-gradient(135deg, ${C.midnight}, ${C.eggplant} 60%)`, borderBottom: `2px solid ${C.deepPurple}` }}>
        <div className="max-w-5xl mx-auto px-6 py-5">
          <div className="flex items-start gap-4 justify-between flex-wrap">
            <div>
              <p style={{ color: C.lavender, fontSize: "0.62rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6 }}>
                Revisão de Código · Tabela_HTML
              </p>
              <h1 style={{ color: "#fff", fontWeight: 800, fontSize: "1.5rem", letterSpacing: "-0.4px", lineHeight: 1.2 }}>
                Seu código tem<br/>
                <span style={{ color: C.amber }}>2 erros + 2 melhorias</span>
              </h1>
              <p style={{ color: "#777", fontSize: "0.78rem", marginTop: 5 }}>
                Nenhuma nova medida necessária — só ajustar a medida existente
              </p>
            </div>

            {/* Summary badges */}
            <div className="flex flex-col gap-2">
              {[
                { icon: <AlertTriangle size={13}/>, label: "2 erros críticos",   color: C.crimson },
                { icon: <AlertTriangle size={13}/>, label: "1 melhoria visual",  color: C.orange  },
                { icon: <Info size={13}/>,           label: "1 sugestão opcional",color: C.violet  },
                { icon: <CheckCircle2 size={13}/>,   label: "Estrutura 100% ok", color: C.limeGreen },
              ].map((b) => (
                <div key={b.label} className="flex items-center gap-2">
                  <span style={{ color: b.color }}>{b.icon}</span>
                  <span style={{ color: "#bbb", fontSize: "0.73rem", fontWeight: 600 }}>{b.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mt-5 border-b" style={{ borderColor: "#ffffff10" }}>
            {([
              { key: "analise", label: "Análise do Código" },
              { key: "codigo",  label: "Código Corrigido (copiar e colar)" },
            ] as { key: Tab; label: string }[]).map((t) => (
              <button key={t.key} onClick={() => setTab(t.key)}
                className="px-4 py-2.5 transition-all"
                style={{ color: tab === t.key ? C.lavender : "#555", fontWeight: 700, fontSize: "0.77rem", borderBottom: tab === t.key ? `2px solid ${C.deepPurple}` : "2px solid transparent", marginBottom: -1, backgroundColor: "transparent" }}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-6 space-y-5">

        {/* ══ ANALISE TAB ══ */}
        {tab === "analise" && (
          <>
            {/* Issues */}
            {issues.map((issue) => {
              const s = issueColors[issue.type as keyof typeof issueColors];
              return (
                <div key={issue.id} className="rounded-2xl overflow-hidden" style={{ backgroundColor: s.bg, border: `1px solid ${s.border}` }}>
                  <div className="flex items-center gap-3 px-5 py-3.5">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: s.color + "25", color: s.color }}>
                      {s.icon}
                    </div>
                    <div className="flex items-center gap-2 flex-1">
                      <span className="px-2 py-0.5 rounded-md text-white" style={{ backgroundColor: s.color, fontSize: "0.6rem", fontWeight: 800 }}>{s.label}</span>
                      <span style={{ color: "#fff", fontWeight: 700, fontSize: "0.88rem" }}>{issue.title}</span>
                    </div>
                    <span style={{ color: "#555", fontSize: "0.67rem", fontFamily: "monospace" }}>{issue.where}</span>
                  </div>

                  <div className="px-5 pb-5 grid grid-cols-1 md:grid-cols-2 gap-3">
                    {/* Before */}
                    <div>
                      <p className="flex items-center gap-1.5 mb-2" style={{ color: C.crimson, fontSize: "0.68rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                        <AlertTriangle size={11}/> Código atual (com problema)
                      </p>
                      <pre style={{ backgroundColor: "#0a0010", color: "#ffaaaa", fontSize: "0.68rem", lineHeight: 1.7, margin: 0, padding: "12px 14px", borderRadius: 10, fontFamily: "monospace", whiteSpace: "pre-wrap", border: "1px solid #B5154F30" }}>
                        {issue.current}
                      </pre>
                    </div>
                    {/* After */}
                    <div>
                      <p className="flex items-center gap-1.5 mb-2" style={{ color: C.limeGreen, fontSize: "0.68rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                        <CheckCircle2 size={11}/> Como deve ficar
                      </p>
                      <pre style={{ backgroundColor: "#0a1200", color: "#aaffaa", fontSize: "0.68rem", lineHeight: 1.7, margin: 0, padding: "12px 14px", borderRadius: 10, fontFamily: "monospace", whiteSpace: "pre-wrap", border: "1px solid #7DC80030" }}>
                        {issue.fix}
                      </pre>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Color comparison */}
            <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid #ffffff15", backgroundColor: "#ffffff07" }}>
              <div className="px-5 py-4 border-b" style={{ borderColor: "#ffffff10" }}>
                <div className="flex items-center gap-2">
                  <Palette size={15} color={C.lavender}/>
                  <span style={{ color: "#fff", fontWeight: 700, fontSize: "0.88rem" }}>Comparativo visual das cores</span>
                </div>
              </div>
              <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Before */}
                <div>
                  <p className="flex items-center gap-2 mb-3" style={{ color: C.crimson, fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase" }}>
                    <AlertTriangle size={12}/> Antes — cores erradas
                  </p>
                  <div className="space-y-2">
                    {colorsBefore.map((c) => (
                      <div key={c.class} className="flex items-center gap-3">
                        <code style={{ color: "#666", fontSize: "0.62rem", width: 52, textAlign: "right" }}>{c.range}</code>
                        <div className="w-8 h-7 rounded-lg flex-shrink-0" style={{ backgroundColor: c.hex }}/>
                        <span style={{ color: "#bbb", fontSize: "0.72rem" }}>{c.label}</span>
                        <code style={{ color: "#444", fontSize: "0.6rem", marginLeft: "auto" }}>{c.hex}</code>
                      </div>
                    ))}
                  </div>
                </div>
                {/* After */}
                <div>
                  <p className="flex items-center gap-2 mb-3" style={{ color: C.limeGreen, fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase" }}>
                    <CheckCircle2 size={12}/> Depois — paleta correta + escala progressiva
                  </p>
                  <div className="space-y-2">
                    {colorsAfter.map((c) => (
                      <div key={c.class} className="flex items-center gap-3">
                        <code style={{ color: "#666", fontSize: "0.62rem", width: 52, textAlign: "right" }}>{c.range}</code>
                        <div className="w-8 h-7 rounded-lg flex-shrink-0" style={{ backgroundColor: c.hex }}/>
                        <span style={{ color: "#bbb", fontSize: "0.72rem" }}>{c.label}</span>
                        <code style={{ color: "#444", fontSize: "0.6rem", marginLeft: "auto" }}>{c.hex}</code>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Arrow */}
              <div className="px-5 pb-5">
                <div className="flex items-center gap-3 p-4 rounded-xl" style={{ backgroundColor: C.limeGreen + "12", border: `1px solid ${C.limeGreen}30` }}>
                  <CheckCircle2 size={16} color={C.limeGreen}/>
                  <p style={{ color: "#ccc", fontSize: "0.78rem", lineHeight: 1.55 }}>
                    <strong style={{ color: C.limeGreen }}>Nenhuma nova medida criada.</strong> Todas as mudanças são dentro da medida <code style={{ color: C.lavender }}>Tabela_HTML</code> existente — apenas atualizar o bloco <code style={{ color: C.lavender }}>VAR CSS</code>, os <code style={{ color: C.lavender }}>SWITCH</code> de cor e adicionar as variáveis <code style={{ color: C.lavender }}>IsCritico</code> e <code style={{ color: C.lavender }}>ClasseLinha</code>.
                  </p>
                </div>
              </div>
            </div>

            {/* What stays the same */}
            <div className="rounded-2xl p-5" style={{ backgroundColor: "#ffffff07", border: "1px solid #ffffff12" }}>
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle2 size={15} color={C.limeGreen}/>
                <span style={{ color: "#fff", fontWeight: 700, fontSize: "0.85rem" }}>O que NÃO precisa mudar (está correto)</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  "VAR Matriculas — ok",
                  "VAR Intervalos com FILTER — ok",
                  "CONCATENATEX externo (linhas) — ok",
                  "CONCATENATEX interno (matrículas) — ok",
                  "VAR TotalNum com REMOVEFILTERS — ok",
                  "VAR AbnNum com REMOVEFILTERS — ok",
                  "Colunas OFE, TMA, TME — ok",
                  "VAR Cabecalho com CONCATENATEX — ok",
                  "RETURN final CSS & table — ok",
                  "Referências às medidas [ofe], [tma (hh:mm)], [tme (hh:mm)] — ok",
                ].map((t) => (
                  <div key={t} className="flex items-center gap-2">
                    <CheckCircle2 size={11} color={C.limeGreen}/>
                    <span style={{ color: "#888", fontSize: "0.73rem" }}>{t}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 py-2">
              <ArrowRight size={16} color={C.violet}/>
              <span style={{ color: C.lavender, fontWeight: 700, fontSize: "0.82rem" }}>
                Veja a aba "Código Corrigido" para copiar e colar direto no Power BI
              </span>
              <button onClick={() => setTab("codigo")}
                className="px-4 py-2 rounded-xl transition-all"
                style={{ backgroundColor: C.deepPurple, color: "#fff", fontWeight: 700, fontSize: "0.78rem" }}>
                Ver código →
              </button>
            </div>
          </>
        )}

        {/* ══ CODIGO TAB ══ */}
        {tab === "codigo" && (
          <>
            <div className="flex items-start gap-3 p-4 rounded-xl" style={{ backgroundColor: C.limeGreen + "12", border: `1px solid ${C.limeGreen}30` }}>
              <Zap size={16} color={C.limeGreen} className="flex-shrink-0 mt-0.5"/>
              <div>
                <p style={{ color: C.limeGreen, fontWeight: 800, fontSize: "0.82rem", marginBottom: 3 }}>
                  Substitua o conteúdo da medida Tabela_HTML pelo código abaixo
                </p>
                <p style={{ color: "#aaa", fontSize: "0.76rem", lineHeight: 1.55 }}>
                  Apenas copie tudo, abra o editor de medidas no Power BI Desktop, selecione todo o texto atual (<kbd style={{ backgroundColor: "#ffffff15", padding: "1px 5px", borderRadius: 4, color: "#ccc" }}>Ctrl+A</kbd>) e cole (<kbd style={{ backgroundColor: "#ffffff15", padding: "1px 5px", borderRadius: 4, color: "#ccc" }}>Ctrl+V</kbd>). As referências às suas tabelas e medidas foram mantidas intactas.
                </p>
              </div>
            </div>

            <CodeBlock code={CORRECTED_DAX} title="Tabela_HTML — versão corrigida completa" lang="dax"/>

            {/* Change summary */}
            <div className="rounded-2xl p-5" style={{ backgroundColor: "#ffffff07", border: "1px solid #ffffff12" }}>
              <p style={{ color: C.lavender, fontWeight: 700, fontSize: "0.8rem", marginBottom: 12 }}>Resumo das mudanças aplicadas</p>
              <div className="space-y-2.5">
                {[
                  { icon: "🎨", text: "CSS: header roxo escuro (#2A0852) com texto lavanda, bordas roxas — igual ao dashboard" },
                  { icon: "🟢", text: "Adicionado caso especial ValorNum = 0 → oc-lime (#7DC800), que faltava no código original" },
                  { icon: "📊", text: "SWITCH corrigido: thresholds agora em ordem crescente (0 → 0.40 → 0.79 → 0.84 → 0.89 → 0.94 → 0.97 → 100%)" },
                  { icon: "🔴", text: "VAR IsCritico adicionado: quando TotalNum ≥ 0.80, a linha recebe class='critico' (fundo rosé + borda vermelha)" },
                  { icon: "⚫", text: "Dot colorido no intervalo: bolinha vermelha (#B5154F) aparece antes do horário nas linhas críticas" },
                  { icon: "🏷️", text: "Badge 'CRÍTICO' em vermelho aparece ao lado do horário nas linhas com ocupação ≥ 80%" },
                  { icon: "✍️", text: "Texto das células agora usa classes .txt-* coloridas (mesma cor da barra), substituindo o preto padrão" },
                  { icon: "📐", text: "Escala progressiva: quanto maior a ocupação acima de 80%, mais escuro o vermelho (até #4A0000)" },
                ].map((c) => (
                  <div key={c.text} className="flex items-start gap-3">
                    <span style={{ fontSize: "1rem", lineHeight: 1.3 }}>{c.icon}</span>
                    <p style={{ color: "#ccc", fontSize: "0.76rem", lineHeight: 1.55 }}>{c.text}</p>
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